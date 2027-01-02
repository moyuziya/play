/* Arcane Gomoku Tactile Woodblock Audio + Lookahead Zen Pentatonic BGM (v5.0)
 * Pure Web Audio (0 KB external assets, 100% XHS-safe), localStorage mute persistence,
 * 65ms anti-pop gain ramp before suspend(), distinct SFX for all 9 skills including oracle/shift/swap/ward/rewind.
 */
(function (global) {
  'use strict';

  var MUTE_STORAGE_KEY = 'yumo_arcane_gomoku_muted_v1';
  var ctx = null;
  var master = null;
  var bgmGain = null;
  var limiter = null;
  var muted = false;
  var bgmEnabled = true;
  var activeVoices = 0;
  var MAX_VOICES = 16;
  var HI_RESERVE = 5;
  var noiseBuf = null;
  var primed = false;
  var muteTimer = null;
  var bgSuspendTimer = null;

  var bgmMode = 'zen';
  var bgmTimer = null;
  var bgmStep = 0;
  var nextBgmTime = 0;
  var ZEN_SEQ   = [392.00, 0, 440.00, 0, 493.88, 0, 587.33, 0, 659.25, 0, 587.33, 0, 493.88, 0, 440.00, 0];
  var ZEN_BASS  = [196.00, 0, 0, 0, 196.00, 0, 0, 0, 220.00, 0, 0, 0, 146.83, 0, 0, 0];
  var TENSE_SEQ = [293.66, 349.23, 440.00, 392.00, 523.25, 440.00, 392.00, 349.23];

  try {
    if (global.localStorage && global.localStorage.getItem(MUTE_STORAGE_KEY) === '1') {
      muted = true;
    }
  } catch (e) {}

  function persistMuted(m) {
    try {
      if (global.localStorage) global.localStorage.setItem(MUTE_STORAGE_KEY, m ? '1' : '0');
    } catch (e) {}
  }

  function isDocHidden() {
    return typeof document !== 'undefined' && !!document.hidden;
  }

  function safeResume(c) {
    if (!c || muted || isDocHidden() || c.state === 'running' || c.state === 'closed') return;
    try {
      var p = c.resume();
      if (p && typeof p.then === 'function') p.then(function () { primeIos(c); }, function () {});
    } catch (e) {}
  }

  function primeIos(c) {
    if (primed || !c || isDocHidden() || c.state !== 'running') return;
    primed = true;
    try {
      var buf = c.createBuffer(1, 1, 22050);
      var src = c.createBufferSource();
      src.buffer = buf;
      src.connect(c.destination);
      src.start(0);
    } catch (e) {}
  }

  function restoreMasterGain(c) {
    if (!master || !c) return;
    try {
      master.gain.cancelScheduledValues(c.currentTime);
      master.gain.setTargetAtTime(0.72, c.currentTime, 0.018);
    } catch (e) {}
  }

  function ensureCtx() {
    if (muted || isDocHidden()) return null;
    if (bgSuspendTimer) { clearTimeout(bgSuspendTimer); bgSuspendTimer = null; }
    if (!ctx) {
      var AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.72;
      bgmGain = ctx.createGain();
      bgmGain.gain.value = bgmEnabled ? 0.14 : 0.0001;
      bgmGain.connect(master);
      if (typeof ctx.createDynamicsCompressor === 'function') {
        limiter = ctx.createDynamicsCompressor();
        limiter.threshold.value = -10;
        limiter.ratio.value = 8;
        master.connect(limiter);
        limiter.connect(ctx.destination);
      } else {
        master.connect(ctx.destination);
      }
      try {
        var len = Math.floor(ctx.sampleRate * 0.36);
        noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
        var ch = noiseBuf.getChannelData(0);
        for (var i = 0; i < len; i++) ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.45));
      } catch (e) {}
    }
    restoreMasterGain(ctx);
    safeResume(ctx);
    primeIos(ctx);
    if (!bgmTimer && bgmEnabled && bgmMode !== 'off') restartBgmScheduler();
    return ctx;
  }

  function bindClean(src, nodes) {
    activeVoices++;
    src.onended = function () {
      activeVoices = Math.max(0, activeVoices - 1);
      for (var i = 0; i < nodes.length; i++) {
        try { nodes[i].disconnect(); } catch (e) {}
      }
    };
  }

  function scheduleBgmNote(t, mode, stepIdx) {
    if (!ctx || muted || !bgmEnabled || mode === 'off' || activeVoices >= MAX_VOICES - HI_RESERVE) return;
    var seq = mode === 'tense' ? TENSE_SEQ : ZEN_SEQ;
    var freq = seq[stepIdx % seq.length];
    var stepMod = stepIdx % 4;

    if (freq > 0) {
      var o = ctx.createOscillator();
      var flt = ctx.createBiquadFilter();
      var g = ctx.createGain();
      o.type = mode === 'tense' ? 'sawtooth' : 'triangle';
      o.frequency.setValueAtTime(freq, t);
      flt.type = 'lowpass';
      flt.frequency.setValueAtTime(mode === 'tense' ? 1480 : 1080, t);
      flt.frequency.exponentialRampToValueAtTime(320, t + 0.55);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(mode === 'tense' ? 0.12 : 0.11, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t + (mode === 'tense' ? 0.28 : 0.72));
      o.connect(flt); flt.connect(g); g.connect(bgmGain);
      bindClean(o, [o, flt, g]);
      o.start(t); o.stop(t + (mode === 'tense' ? 0.31 : 0.76));
    }

    if (mode === 'zen') {
      var bf = ZEN_BASS[stepIdx % ZEN_BASS.length];
      if (bf > 0 && activeVoices < MAX_VOICES - HI_RESERVE) {
        var b = ctx.createOscillator();
        var bg = ctx.createGain();
        b.type = 'sine';
        b.frequency.setValueAtTime(bf, t);
        bg.gain.setValueAtTime(0.0001, t);
        bg.gain.linearRampToValueAtTime(0.09, t + 0.06);
        bg.gain.exponentialRampToValueAtTime(0.0001, t + 1.45);
        b.connect(bg); bg.connect(bgmGain);
        bindClean(b, [b, bg]);
        b.start(t); b.stop(t + 1.5);
      }
    } else if ((stepMod === 0 || stepMod === 2) && activeVoices < MAX_VOICES - HI_RESERVE) {
      var d = ctx.createOscillator();
      var dg = ctx.createGain();
      d.type = 'sine';
      d.frequency.setValueAtTime(stepMod === 0 ? 108 : 84, t);
      d.frequency.exponentialRampToValueAtTime(42, t + 0.14);
      dg.gain.setValueAtTime(0.0001, t);
      dg.gain.linearRampToValueAtTime(stepMod === 0 ? 0.26 : 0.16, t + 0.006);
      dg.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
      d.connect(dg); dg.connect(bgmGain);
      bindClean(d, [d, dg]);
      d.start(t); d.stop(t + 0.17);
    }
  }

  function bgmSchedulerTick() {
    bgmTimer = null;
    if (muted || !bgmEnabled || bgmMode === 'off' || isDocHidden() || !ctx) return;
    if (ctx.state === 'running') {
      var stepDur = bgmMode === 'tense' ? 0.26 : 0.48;
      if (nextBgmTime < ctx.currentTime) nextBgmTime = ctx.currentTime + 0.04;
      while (nextBgmTime < ctx.currentTime + 0.18) {
        scheduleBgmNote(nextBgmTime, bgmMode, bgmStep);
        bgmStep++;
        nextBgmTime += stepDur;
      }
    }
    bgmTimer = setTimeout(bgmSchedulerTick, 110);
  }

  function restartBgmScheduler() {
    if (bgmTimer) { clearTimeout(bgmTimer); bgmTimer = null; }
    if (muted || !bgmEnabled || bgmMode === 'off' || isDocHidden() || !ctx) return;
    nextBgmTime = ctx.currentTime + 0.05;
    bgmSchedulerTick();
  }

  function setBgmMode(mode) {
    var next = mode || 'off';
    if (bgmMode === next) return;
    bgmMode = next;
    restartBgmScheduler();
  }

  function setBgmEnabled(on) {
    bgmEnabled = !!on;
    if (bgmGain && ctx) {
      try {
        bgmGain.gain.cancelScheduledValues(ctx.currentTime);
        bgmGain.gain.setTargetAtTime(bgmEnabled ? 0.14 : 0.0001, ctx.currentTime, 0.03);
      } catch (e) {}
    }
    if (bgmEnabled) restartBgmScheduler();
    else if (bgmTimer) { clearTimeout(bgmTimer); bgmTimer = null; }
  }

  function immediateSuspend() {
    if (ctx && typeof ctx.suspend === 'function' && ctx.state === 'running') {
      try {
        var sp = ctx.suspend();
        if (sp && typeof sp.catch === 'function') sp.catch(function () {});
      } catch (e) {}
    }
  }

  function suspendForBackground() {
    if (muteTimer) { clearTimeout(muteTimer); muteTimer = null; }
    if (bgSuspendTimer) { clearTimeout(bgSuspendTimer); bgSuspendTimer = null; }
    if (bgmTimer) { clearTimeout(bgmTimer); bgmTimer = null; }
    if (master && ctx && ctx.state === 'running') {
      try {
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.015);
      } catch (e) {}
      bgSuspendTimer = setTimeout(function () {
        bgSuspendTimer = null;
        if (muted || isDocHidden()) immediateSuspend();
      }, 65);
    } else {
      immediateSuspend();
    }
  }

  function onFirstGesture() {
    if (!muted && !isDocHidden()) ensureCtx();
    if (ctx && ctx.state === 'running' && typeof document !== 'undefined' && document.removeEventListener) {
      document.removeEventListener('touchstart', onFirstGesture, true);
      document.removeEventListener('touchend', onFirstGesture, true);
      document.removeEventListener('click', onFirstGesture, true);
    }
  }

  if (typeof document !== 'undefined' && document.addEventListener) {
    document.addEventListener('touchstart', onFirstGesture, true);
    document.addEventListener('touchend', onFirstGesture, true);
    document.addEventListener('click', onFirstGesture, true);
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) suspendForBackground();
      else if (!muted && ctx) {
        if (bgSuspendTimer) { clearTimeout(bgSuspendTimer); bgSuspendTimer = null; }
        restoreMasterGain(ctx);
        safeResume(ctx);
        restartBgmScheduler();
      }
    });
  }
  if (typeof global.addEventListener === 'function') {
    global.addEventListener('pagehide', suspendForBackground);
    global.addEventListener('pageshow', function () {
      if (!muted && !isDocHidden() && ctx) {
        if (bgSuspendTimer) { clearTimeout(bgSuspendTimer); bgSuspendTimer = null; }
        restoreMasterGain(ctx);
        safeResume(ctx);
        restartBgmScheduler();
      }
    });
  }

  function playStonePlace(isBlack) {
    var c = ensureCtx();
    if (!c || c.state !== 'running' || activeVoices >= MAX_VOICES) return;
    var now = c.currentTime;
    var o = c.createOscillator();
    var g = c.createGain();
    o.type = 'triangle';
    o.frequency.setValueAtTime(isBlack ? 290 : 340, now);
    o.frequency.exponentialRampToValueAtTime(95, now + 0.055);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.24, now + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.068);
    o.connect(g); g.connect(master);
    bindClean(o, [o, g]);
    o.start(now); o.stop(now + 0.072);

    var o2 = c.createOscillator();
    var g2 = c.createGain();
    o2.type = 'sine';
    o2.frequency.setValueAtTime(isBlack ? 1850 : 2150, now);
    o2.frequency.exponentialRampToValueAtTime(820, now + 0.022);
    g2.gain.setValueAtTime(0.0001, now);
    g2.gain.linearRampToValueAtTime(0.14, now + 0.004);
    g2.gain.exponentialRampToValueAtTime(0.0001, now + 0.026);
    o2.connect(g2); g2.connect(master);
    bindClean(o2, [o2, g2]);
    o2.start(now); o2.stop(now + 0.03);
  }

  function playToneBurst(c, startTime, freq, endFreq, type, vol, dur) {
    if (activeVoices >= MAX_VOICES) return;
    var o = c.createOscillator();
    var g = c.createGain();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(freq, startTime);
    if (endFreq && endFreq !== freq) o.frequency.exponentialRampToValueAtTime(endFreq, startTime + dur);
    g.gain.setValueAtTime(0.0001, startTime);
    g.gain.linearRampToValueAtTime(vol, startTime + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);
    o.connect(g); g.connect(master);
    bindClean(o, [o, g]);
    o.start(startTime); o.stop(startTime + dur + 0.015);
  }

  function playSkill(kind) {
    var c = ensureCtx();
    if (!c || c.state !== 'running') return;
    var now = c.currentTime;

    if (kind === 'blow' && noiseBuf && activeVoices < MAX_VOICES) {
      var src = c.createBufferSource();
      var flt = c.createBiquadFilter();
      var g = c.createGain();
      src.buffer = noiseBuf;
      flt.type = 'bandpass';
      flt.frequency.setValueAtTime(480, now);
      flt.frequency.exponentialRampToValueAtTime(2400, now + 0.24);
      flt.Q.value = 1.4;
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.32, now + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
      src.connect(flt); flt.connect(g); g.connect(master);
      bindClean(src, [src, flt, g]);
      src.start(now);
      return;
    }

    if (kind === 'oracle' || kind === 'eye') {
      // Crystal bell triad chime!
      playToneBurst(c, now, 1046.5, 1046.5, 'sine', 0.14, 0.42);
      playToneBurst(c, now + 0.045, 1318.51, 1318.51, 'sine', 0.11, 0.45);
      playToneBurst(c, now + 0.095, 1567.98, 1567.98, 'triangle', 0.09, 0.50);
      return;
    }

    if (kind === 'shift') {
      // Wind-step silk whoosh + rising flick
      if (noiseBuf && activeVoices < MAX_VOICES) {
        var sSrc = c.createBufferSource();
        var sFlt = c.createBiquadFilter();
        var sG = c.createGain();
        sSrc.buffer = noiseBuf;
        sFlt.type = 'bandpass';
        sFlt.frequency.setValueAtTime(900, now);
        sFlt.frequency.exponentialRampToValueAtTime(3200, now + 0.18);
        sFlt.Q.value = 2.6;
        sG.gain.setValueAtTime(0.0001, now);
        sG.gain.linearRampToValueAtTime(0.22, now + 0.012);
        sG.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
        sSrc.connect(sFlt); sFlt.connect(sG); sG.connect(master);
        bindClean(sSrc, [sSrc, sFlt, sG]);
        sSrc.start(now);
      }
      playToneBurst(c, now + 0.02, 330, 740, 'triangle', 0.14, 0.18);
      return;
    }

    if (kind === 'swap') {
      // Yin-Yang harmonic crossover flip
      playToneBurst(c, now, 392.00, 783.99, 'triangle', 0.14, 0.22);
      playToneBurst(c, now + 0.02, 783.99, 392.00, 'sine', 0.13, 0.22);
      playToneBurst(c, now + 0.14, 587.33, 880.00, 'sine', 0.12, 0.26);
      return;
    }

    if (kind === 'ward') {
      // Resonant jade shield bell chime
      playToneBurst(c, now, 523.25, 523.25, 'sine', 0.16, 0.44);
      playToneBurst(c, now + 0.015, 783.99, 783.99, 'triangle', 0.11, 0.38);
      playToneBurst(c, now + 0.06, 1046.50, 1046.50, 'sine', 0.09, 0.48);
      return;
    }

    if (kind === 'rewind') {
      // Reverse harp arpeggio
      var rNotes = [1174.66, 987.77, 783.99, 659.25, 523.25];
      for (var rwi = 0; rwi < rNotes.length; rwi++) {
        if (activeVoices >= MAX_VOICES) break;
        var rt0 = now + rwi * 0.06;
        var ro = c.createOscillator();
        var rg = c.createGain();
        ro.type = 'sine';
        ro.frequency.setValueAtTime(rNotes[rwi], rt0);
        rg.gain.setValueAtTime(0.0001, rt0);
        rg.gain.linearRampToValueAtTime(0.14, rt0 + 0.09);
        rg.gain.exponentialRampToValueAtTime(0.0001, rt0 + 0.26);
        ro.connect(rg); rg.connect(master);
        bindClean(ro, [ro, rg]);
        ro.start(rt0); ro.stop(rt0 + 0.27);
      }
      return;
    }

    if (kind === 'wardReflect') {
      var rSeq = [392, 587.33, 880, 1174.66];
      for (var ri = 0; ri < rSeq.length; ri++) {
        playToneBurst(c, now + ri * 0.045, rSeq[ri], rSeq[ri], 'triangle', 0.20, 0.28);
      }
      return;
    }

    if (kind === 'seal') {
      playToneBurst(c, now, 185, 82, 'sawtooth', 0.18, 0.20);
      playToneBurst(c, now + 0.03, 120, 58, 'sine', 0.22, 0.26);
      return;
    }

    var seq = kind === 'flip' ? [440, 660, 990] : [523, 784, 1046, 1318];
    for (var i = 0; i < seq.length; i++) {
      playToneBurst(c, now + i * 0.055, seq[i], seq[i], 'triangle', 0.16, 0.22);
    }
  }

  function playRewardChime() {
    var c = ensureCtx();
    if (!c || c.state !== 'running') return;
    var notes = [587.33, 783.99, 1046.5];
    var base = c.currentTime;
    for (var i = 0; i < notes.length; i++) {
      playToneBurst(c, base + i * 0.055, notes[i], notes[i], 'triangle', 0.15, 0.24);
    }
  }

  function playVictory(won) {
    var c = ensureCtx();
    if (!c || c.state !== 'running') return;
    var notes = won ? [523, 659, 784, 1046, 1318] : [392, 349, 311, 261];
    var base = c.currentTime;
    for (var i = 0; i < notes.length; i++) {
      playToneBurst(c, base + i * 0.075, notes[i], notes[i], 'triangle', won ? 0.18 : 0.15, 0.36);
    }
  }

  global.GOMOKU_SFX = {
    unlock: ensureCtx,
    setBgmMode: setBgmMode,
    setBgmEnabled: setBgmEnabled,
    suspendForBackground: suspendForBackground,
    setMuted: function (m) {
      muted = !!m;
      persistMuted(muted);
      if (muteTimer) { clearTimeout(muteTimer); muteTimer = null; }
      if (bgSuspendTimer) { clearTimeout(bgSuspendTimer); bgSuspendTimer = null; }
      if (muted) {
        if (bgmTimer) { clearTimeout(bgmTimer); bgmTimer = null; }
        if (master && ctx && ctx.state === 'running') {
          try {
            master.gain.cancelScheduledValues(ctx.currentTime);
            master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.015);
          } catch (e) {}
          muteTimer = setTimeout(function () { muteTimer = null; if (muted) immediateSuspend(); }, 65);
        } else {
          immediateSuspend();
        }
      } else {
        ensureCtx();
      }
    },
    isMuted: function () { return muted; },
    playStonePlace: playStonePlace,
    playSkill: playSkill,
    playRewardChime: playRewardChime,
    playVictory: playVictory
  };
})(window);
