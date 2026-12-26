/* Arcane Gomoku Tactile Woodblock Audio + Procedural Zen Guqin / Tension Taiko BGM (v3.0)
 * Pure Web Audio (0 KB external assets), strict document.hidden guards, 4ms anti-click ramps, iOS resume recovery.
 */
(function (global) {
  'use strict';

  var ctx = null;
  var master = null;
  var bgmGain = null;
  var limiter = null;
  var muted = false;
  var activeVoices = 0;
  var MAX_VOICES = 16;
  var HI_RESERVE = 5;
  var noiseBuf = null;
  var primed = false;
  var muteTimer = null;

  var bgmMode = 'zen';
  var bgmTimer = null;
  var bgmStep = 0;
  var ZEN_SEQ   = [392.00, 0, 440.00, 0, 493.88, 0, 587.33, 0, 659.25, 0, 587.33, 0, 493.88, 0, 440.00, 0];
  var TENSE_SEQ = [293.66, 349.23, 440.00, 392.00, 523.25, 440.00, 392.00, 349.23];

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

  function ensureCtx() {
    if (muted || isDocHidden()) return null;
    if (!ctx) {
      var AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.72;
      bgmGain = ctx.createGain();
      bgmGain.gain.value = 0.16;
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
        var len = Math.floor(ctx.sampleRate * 0.24);
        noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
        var ch = noiseBuf.getChannelData(0);
        for (var i = 0; i < len; i++) ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.4));
      } catch (e) {}
    }
    safeResume(ctx);
    primeIos(ctx);
    if (!bgmTimer && bgmMode !== 'off') restartBgmTimer();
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

  function playBgmStep() {
    if (muted || bgmMode === 'off' || isDocHidden()) return;
    if (!ctx || ctx.state !== 'running' || activeVoices >= MAX_VOICES - HI_RESERVE) return;
    var now = ctx.currentTime;
    var seq = bgmMode === 'tense' ? TENSE_SEQ : ZEN_SEQ;
    var freq = seq[bgmStep % seq.length];
    var stepMod = bgmStep % 4;
    bgmStep++;

    if (freq > 0) {
      var o = ctx.createOscillator();
      var flt = ctx.createBiquadFilter();
      var g = ctx.createGain();
      o.type = bgmMode === 'tense' ? 'sawtooth' : 'triangle';
      o.frequency.setValueAtTime(freq, now);
      flt.type = 'lowpass';
      flt.frequency.setValueAtTime(bgmMode === 'tense' ? 1600 : 1150, now);
      flt.frequency.exponentialRampToValueAtTime(340, now + 0.45);
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(bgmMode === 'tense' ? 0.14 : 0.13, now + 0.01);
      g.gain.exponentialRampToValueAtTime(0.001, now + (bgmMode === 'tense' ? 0.30 : 0.62));
      o.connect(flt); flt.connect(g); g.connect(bgmGain);
      bindClean(o, [o, flt, g]);
      o.start(now); o.stop(now + (bgmMode === 'tense' ? 0.32 : 0.65));
    }
    if (bgmMode === 'tense' && (stepMod === 0 || stepMod === 2) && activeVoices < MAX_VOICES - HI_RESERVE) {
      var d = ctx.createOscillator();
      var dg = ctx.createGain();
      d.type = 'sine';
      d.frequency.setValueAtTime(stepMod === 0 ? 108 : 84, now);
      d.frequency.exponentialRampToValueAtTime(42, now + 0.14);
      dg.gain.setValueAtTime(0.001, now);
      dg.gain.linearRampToValueAtTime(stepMod === 0 ? 0.30 : 0.18, now + 0.006);
      dg.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      d.connect(dg); dg.connect(bgmGain);
      bindClean(d, [d, dg]);
      d.start(now); d.stop(now + 0.17);
    }
  }

  function restartBgmTimer() {
    if (bgmTimer) { clearInterval(bgmTimer); bgmTimer = null; }
    if (muted || bgmMode === 'off' || isDocHidden() || !ctx) return;
    bgmTimer = setInterval(playBgmStep, bgmMode === 'tense' ? 255 : 460);
  }

  function setBgmMode(mode) {
    if (bgmMode === mode) return;
    bgmMode = mode || 'off';
    restartBgmTimer();
  }

  function suspendForBackground() {
    if (muteTimer) { clearTimeout(muteTimer); muteTimer = null; }
    if (bgmTimer) { clearInterval(bgmTimer); bgmTimer = null; }
    if (ctx && typeof ctx.suspend === 'function' && ctx.state === 'running') {
      try {
        var sp = ctx.suspend();
        if (sp && typeof sp.catch === 'function') sp.catch(function () {});
      } catch (e) {}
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
      else if (!muted && ctx) { safeResume(ctx); restartBgmTimer(); }
    });
  }
  if (typeof global.addEventListener === 'function') {
    global.addEventListener('pagehide', suspendForBackground);
    global.addEventListener('pageshow', function () { if (!muted && !isDocHidden() && ctx) { safeResume(ctx); restartBgmTimer(); } });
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
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.24, now + 0.004);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.068);
    o.connect(g); g.connect(master);
    bindClean(o, [o, g]);
    o.start(now); o.stop(now + 0.072);

    var o2 = c.createOscillator();
    var g2 = c.createGain();
    o2.type = 'sine';
    o2.frequency.setValueAtTime(isBlack ? 1850 : 2150, now);
    o2.frequency.exponentialRampToValueAtTime(820, now + 0.022);
    g2.gain.setValueAtTime(0.001, now);
    g2.gain.linearRampToValueAtTime(0.14, now + 0.004);
    g2.gain.exponentialRampToValueAtTime(0.001, now + 0.026);
    o2.connect(g2); g2.connect(master);
    bindClean(o2, [o2, g2]);
    o2.start(now); o2.stop(now + 0.03);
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
      flt.frequency.exponentialRampToValueAtTime(2400, now + 0.22);
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.34, now + 0.008);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      src.connect(flt); flt.connect(g); g.connect(master);
      bindClean(src, [src, flt, g]);
      src.start(now);
      return;
    }
    if (kind === 'wardReflect') {
      var rSeq = [392, 587.33, 880, 1174.66];
      for (var ri = 0; ri < rSeq.length; ri++) {
        if (activeVoices >= MAX_VOICES) break;
        var rt = now + ri * 0.045;
        var ro = c.createOscillator();
        var rg = c.createGain();
        ro.type = 'triangle';
        ro.frequency.setValueAtTime(rSeq[ri], rt);
        rg.gain.setValueAtTime(0.001, rt);
        rg.gain.linearRampToValueAtTime(0.22, rt + 0.004);
        rg.gain.exponentialRampToValueAtTime(0.001, rt + 0.28);
        ro.connect(rg); rg.connect(master);
        bindClean(ro, [ro, rg]);
        ro.start(rt); ro.stop(rt + 0.29);
      }
      return;
    }
    var seq = kind === 'seal' ? [185, 110]
      : (kind === 'flip' ? [440, 660, 990]
      : (kind === 'shift' ? [330, 494, 740]
      : (kind === 'ward' ? [523.25, 659.25, 1046.5]
      : (kind === 'swap' ? [392, 587.33, 493.88, 783.99]
      : (kind === 'rewind' ? [880, 659.25, 493.88, 349.23]
      : [523, 784, 1046, 1318])))));
    for (var i = 0; i < seq.length; i++) {
      if (activeVoices >= MAX_VOICES) break;
      var t = now + i * 0.055;
      var o = c.createOscillator();
      var og = c.createGain();
      o.type = (kind === 'seal' || kind === 'rewind') ? 'sawtooth' : 'triangle';
      o.frequency.setValueAtTime(seq[i], t);
      og.gain.setValueAtTime(0.001, t);
      og.gain.linearRampToValueAtTime(0.17, t + 0.004);
      og.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
      o.connect(og); og.connect(master);
      bindClean(o, [o, og]);
      o.start(t); o.stop(t + 0.23);
    }
  }

  function playRewardChime() {
    var c = ensureCtx();
    if (!c || c.state !== 'running') return;
    var notes = [587.33, 783.99, 1046.5];
    var base = c.currentTime;
    for (var i = 0; i < notes.length; i++) {
      if (activeVoices >= MAX_VOICES) break;
      var t = base + i * 0.055;
      var o = c.createOscillator();
      var g = c.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(notes[i], t);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.15, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
      o.connect(g); g.connect(master);
      bindClean(o, [o, g]);
      o.start(t); o.stop(t + 0.25);
    }
  }

  function playVictory(won) {
    var c = ensureCtx();
    if (!c || c.state !== 'running') return;
    var notes = won ? [523, 659, 784, 1046, 1318] : [392, 349, 311, 261];
    var base = c.currentTime;
    for (var i = 0; i < notes.length; i++) {
      if (activeVoices >= MAX_VOICES) break;
      var t = base + i * 0.075;
      var o = c.createOscillator();
      var g = c.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(notes[i], t);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.16, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.34);
      o.connect(g); g.connect(master);
      bindClean(o, [o, g]);
      o.start(t); o.stop(t + 0.35);
    }
  }

  global.GOMOKU_SFX = {
    unlock: ensureCtx,
    setBgmMode: setBgmMode,
    suspendForBackground: suspendForBackground,
    setMuted: function (m) {
      muted = !!m;
      if (muteTimer) { clearTimeout(muteTimer); muteTimer = null; }
      if (muted) {
        if (bgmTimer) { clearInterval(bgmTimer); bgmTimer = null; }
        if (master && ctx && ctx.state === 'running') {
          try { master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.012); } catch (e) {}
          muteTimer = setTimeout(function () { muteTimer = null; if (muted) suspendForBackground(); }, 48);
        } else suspendForBackground();
      } else {
        var c = ensureCtx();
        if (master && c) {
          try {
            master.gain.cancelScheduledValues(c.currentTime);
            master.gain.setTargetAtTime(0.72, c.currentTime, 0.02);
          } catch (e) {}
        }
        restartBgmTimer();
      }
    },
    isMuted: function () { return muted; },
    playStonePlace: playStonePlace,
    playSkill: playSkill,
    playRewardChime: playRewardChime,
    playVictory: playVictory
  };
})(window);
