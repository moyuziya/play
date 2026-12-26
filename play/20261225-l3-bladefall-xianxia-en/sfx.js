/* Bladefall Xianxia Procedural Audio + Adaptive Chinese Pentatonic Guqin/Taiko BGM Engine (v3.3)
 * Pure Web Audio (0 KB audio assets), strict voice cap + high-priority reserve, iOS interrupted recovery,
 * strict document.hidden background guards & 4ms anti-click attack ramps on every SFX!
 */
(function (global) {
  'use strict';

  var ctx = null;
  var master = null;
  var bgmGain = null;
  var limiter = null;
  var muted = false;
  var activeVoices = 0;
  var MAX_VOICES = 18;
  var HI_RESERVE = 6;
  var noiseBuf = null;
  var primed = false;
  var muteTimer = null;
  var lastSlashMs = 0;
  var lastGemMs = 0;
  var lastThunderMs = 0;
  var lastFrostMs = 0;
  var lastBellMs = 0;
  var lastParryCueMs = 0;

  var bgmMode = 'off';
  var bgmTimer = null;
  var bgmStep = 0;
  var CALM_SEQ   = [293.66, 0, 349.23, 0, 440.00, 0, 392.00, 349.23, 293.66, 0, 523.25, 0, 440.00, 0, 392.00, 0];
  var BATTLE_SEQ = [293.66, 440.00, 392.00, 349.23, 440.00, 523.25, 440.00, 392.00, 587.33, 523.25, 440.00, 392.00, 349.23, 392.00, 440.00, 293.66];
  var BOSS_SEQ   = [293.66, 587.33, 523.25, 440.00, 698.46, 587.33, 523.25, 440.00, 587.33, 698.46, 880.00, 698.46, 587.33, 523.25, 440.00, 349.23];

  function isDocHidden() {
    return typeof document !== 'undefined' && !!document.hidden;
  }

  function safeResume(c) {
    if (!c || isDocHidden() || c.state === 'running' || c.state === 'closed') return;
    try {
      var p = c.resume();
      if (p && typeof p.then === 'function') {
        p.then(function () { primeIos(c); }, function () {});
      }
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
      master.gain.value = 0.66;
      bgmGain = ctx.createGain();
      bgmGain.gain.value = 0.24;
      bgmGain.connect(master);
      if (typeof ctx.createDynamicsCompressor === 'function') {
        limiter = ctx.createDynamicsCompressor();
        limiter.threshold.value = -12;
        limiter.ratio.value = 8;
        master.connect(limiter);
        limiter.connect(ctx.destination);
      } else {
        master.connect(ctx.destination);
      }
      try {
        var len = Math.floor(ctx.sampleRate * 0.16);
        noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
        var ch = noiseBuf.getChannelData(0);
        for (var i = 0; i < len; i++) ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.35));
      } catch (e) {}
    }
    safeResume(ctx);
    primeIos(ctx);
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
    var seq = bgmMode === 'calm' ? CALM_SEQ : (bgmMode === 'battle' ? BATTLE_SEQ : BOSS_SEQ);
    var freq = seq[bgmStep % seq.length];
    var stepMod = bgmStep % 8;
    bgmStep++;

    if (freq > 0) {
      var o = ctx.createOscillator();
      var flt = ctx.createBiquadFilter();
      var g = ctx.createGain();
      o.type = bgmMode === 'calm' ? 'triangle' : 'sawtooth';
      o.frequency.setValueAtTime(bgmMode === 'fever' ? freq * 1.25 : freq, now);
      flt.type = 'lowpass';
      flt.frequency.setValueAtTime(bgmMode === 'calm' ? 1400 : 2100, now);
      flt.frequency.exponentialRampToValueAtTime(420, now + 0.28);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(bgmMode === 'calm' ? 0.16 : 0.13, now + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0008, now + (bgmMode === 'calm' ? 0.42 : 0.26));
      o.connect(flt); flt.connect(g); g.connect(bgmGain);
      bindClean(o, [o, flt, g]);
      o.start(now); o.stop(now + (bgmMode === 'calm' ? 0.44 : 0.28));
    }

    var hitDrum = (bgmMode === 'battle' && (stepMod === 0 || stepMod === 4)) ||
                  ((bgmMode === 'boss' || bgmMode === 'fever') && (stepMod === 0 || stepMod === 2 || stepMod === 4 || stepMod === 6 || stepMod === 7));
    if (hitDrum && activeVoices < MAX_VOICES - HI_RESERVE) {
      var d = ctx.createOscillator();
      var dg = ctx.createGain();
      d.type = 'sine';
      var accent = stepMod === 0;
      d.frequency.setValueAtTime(accent ? 118 : 92, now);
      d.frequency.exponentialRampToValueAtTime(42, now + 0.13);
      dg.gain.setValueAtTime(0.0001, now);
      dg.gain.linearRampToValueAtTime(accent ? 0.34 : 0.20, now + 0.005);
      dg.gain.exponentialRampToValueAtTime(0.0008, now + 0.15);
      d.connect(dg); dg.connect(bgmGain);
      bindClean(d, [d, dg]);
      d.start(now); d.stop(now + 0.16);
    }
  }

  function restartBgmTimer() {
    if (bgmTimer) { clearInterval(bgmTimer); bgmTimer = null; }
    if (muted || bgmMode === 'off' || isDocHidden() || !ctx) return;
    var stepMs = bgmMode === 'calm' ? 390 : (bgmMode === 'battle' ? 235 : (bgmMode === 'fever' ? 175 : 195));
    bgmTimer = setInterval(playBgmStep, stepMs);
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
    if (!muted && !isDocHidden()) {
      ensureCtx();
      if (bgmMode !== 'off' && !bgmTimer) restartBgmTimer();
    }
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
      if (isDocHidden()) suspendForBackground();
      else if (!muted && ctx) { safeResume(ctx); restartBgmTimer(); }
    });
  }
  if (typeof global.addEventListener === 'function') {
    global.addEventListener('pagehide', suspendForBackground);
    global.addEventListener('pageshow', function () {
      if (!muted && !isDocHidden() && ctx) { safeResume(ctx); restartBgmTimer(); }
    });
  }

  function playSwordSlash(isCrit, combo) {
    var nowMs = Date.now();
    if (nowMs - lastSlashMs < 45) return;
    lastSlashMs = nowMs;
    var c = ensureCtx();
    if (!c || c.state !== 'running' || activeVoices >= MAX_VOICES - HI_RESERVE) return;
    var now = c.currentTime;
    var comboBoost = 1 + Math.min(40, combo || 0) * 0.0065;
    var jitter = (0.93 + Math.random() * 0.14) * comboBoost;
    var o = c.createOscillator();
    var g = c.createGain();
    o.type = isCrit ? 'triangle' : 'sine';
    o.frequency.setValueAtTime((isCrit ? 1480 : 980) * jitter, now);
    o.frequency.exponentialRampToValueAtTime((isCrit ? 420 : 280) * jitter, now + 0.08);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(isCrit ? 0.15 : 0.085, now + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0008, now + 0.09);
    o.connect(g); g.connect(master);
    bindClean(o, [o, g]);
    o.start(now); o.stop(now + 0.095);
  }

  function playParryCue() {
    var nowMs = Date.now();
    if (nowMs - lastParryCueMs < 240) return;
    lastParryCueMs = nowMs;
    var c = ensureCtx();
    if (!c || c.state !== 'running' || activeVoices >= MAX_VOICES) return;
    var now = c.currentTime;
    var o = c.createOscillator();
    var g = c.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(1567.98, now);
    o.frequency.exponentialRampToValueAtTime(2093.0, now + 0.09);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.14, now + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0008, now + 0.14);
    o.connect(g); g.connect(master);
    bindClean(o, [o, g]);
    o.start(now); o.stop(now + 0.15);
  }

  function playPoiseBreak() {
    var c = ensureCtx();
    if (!c || c.state !== 'running') return;
    var now = c.currentTime;
    if (activeVoices < MAX_VOICES) {
      var d = c.createOscillator();
      var dg = c.createGain();
      d.type = 'sine';
      d.frequency.setValueAtTime(150, now);
      d.frequency.exponentialRampToValueAtTime(36, now + 0.32);
      dg.gain.setValueAtTime(0.0001, now);
      dg.gain.linearRampToValueAtTime(0.32, now + 0.005);
      dg.gain.exponentialRampToValueAtTime(0.0008, now + 0.34);
      d.connect(dg); dg.connect(master);
      bindClean(d, [d, dg]);
      d.start(now); d.stop(now + 0.35);
    }
    var notes = [587.33, 880, 1174.66, 1760];
    for (var i = 0; i < notes.length; i++) {
      if (activeVoices >= MAX_VOICES) break;
      var t = now + i * 0.038;
      var o = c.createOscillator();
      var g = c.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(notes[i], t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.16, t + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0008, t + 0.34);
      o.connect(g); g.connect(master);
      bindClean(o, [o, g]);
      o.start(t); o.stop(t + 0.36);
    }
  }

  function playComboChime(tier) {
    var c = ensureCtx();
    if (!c || c.state !== 'running') return;
    var base = c.currentTime;
    var root = tier >= 3 ? 880 : (tier >= 2 ? 698.46 : 587.33);
    var notes = [root, root * 1.189, root * 1.5];
    for (var i = 0; i < notes.length; i++) {
      if (activeVoices >= MAX_VOICES) break;
      var t = base + i * 0.05;
      var o = c.createOscillator();
      var g = c.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(notes[i], t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.13, t + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0008, t + 0.24);
      o.connect(g); g.connect(master);
      bindClean(o, [o, g]);
      o.start(t); o.stop(t + 0.25);
    }
  }

  function playJarBreak() {
    var c = ensureCtx();
    if (!c || c.state !== 'running' || activeVoices >= MAX_VOICES) return;
    var now = c.currentTime;
    var notes = [1174.66, 1567.98, 2093.0];
    for (var i = 0; i < notes.length; i++) {
      if (activeVoices >= MAX_VOICES) break;
      var t = now + i * 0.028;
      var o = c.createOscillator();
      var g = c.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(notes[i], t);
      o.frequency.exponentialRampToValueAtTime(notes[i] * 0.72, t + 0.09);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.11, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0008, t + 0.10);
      o.connect(g); g.connect(master);
      bindClean(o, [o, g]);
      o.start(t); o.stop(t + 0.11);
    }
  }

  function playReroll() {
    var c = ensureCtx();
    if (!c || c.state !== 'running' || activeVoices >= MAX_VOICES) return;
    var now = c.currentTime;
    var o = c.createOscillator();
    var g = c.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(523.25, now);
    o.frequency.exponentialRampToValueAtTime(1046.5, now + 0.11);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.12, now + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0008, now + 0.13);
    o.connect(g); g.connect(master);
    bindClean(o, [o, g]);
    o.start(now); o.stop(now + 0.14);
  }

  function playThunder() {
    var nowMs = Date.now();
    if (nowMs - lastThunderMs < 90) return;
    lastThunderMs = nowMs;
    var c = ensureCtx();
    if (!c || c.state !== 'running' || activeVoices >= MAX_VOICES || !noiseBuf) return;
    var now = c.currentTime;
    var src = c.createBufferSource();
    var flt = c.createBiquadFilter();
    var g = c.createGain();
    src.buffer = noiseBuf;
    flt.type = 'bandpass';
    flt.frequency.setValueAtTime(720, now);
    flt.frequency.exponentialRampToValueAtTime(140, now + 0.14);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.24, now + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0008, now + 0.14);
    src.connect(flt); flt.connect(g); g.connect(master);
    bindClean(src, [src, flt, g]);
    src.start(now);
  }

  function playFrostShatter() {
    var nowMs = Date.now();
    if (nowMs - lastFrostMs < 110) return;
    lastFrostMs = nowMs;
    var c = ensureCtx();
    if (!c || c.state !== 'running' || activeVoices >= MAX_VOICES - HI_RESERVE) return;
    var now = c.currentTime;
    var o = c.createOscillator();
    var g = c.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(1760, now);
    o.frequency.exponentialRampToValueAtTime(2637, now + 0.11);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.11, now + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0008, now + 0.14);
    o.connect(g); g.connect(master);
    bindClean(o, [o, g]);
    o.start(now); o.stop(now + 0.15);
  }

  function playSoulBell() {
    var nowMs = Date.now();
    if (nowMs - lastBellMs < 240) return;
    lastBellMs = nowMs;
    var c = ensureCtx();
    if (!c || c.state !== 'running' || activeVoices >= MAX_VOICES) return;
    var now = c.currentTime;
    var o = c.createOscillator();
    var g = c.createGain();
    o.type = 'triangle';
    o.frequency.setValueAtTime(220, now);
    o.frequency.exponentialRampToValueAtTime(196, now + 0.42);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.22, now + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0008, now + 0.44);
    o.connect(g); g.connect(master);
    bindClean(o, [o, g]);
    o.start(now); o.stop(now + 0.46);
  }

  function playDash(isParry) {
    var c = ensureCtx();
    if (!c || c.state !== 'running' || activeVoices >= MAX_VOICES) return;
    var now = c.currentTime;
    var o = c.createOscillator();
    var g = c.createGain();
    o.type = 'triangle';
    o.frequency.setValueAtTime(isParry ? 660 : 420, now);
    o.frequency.exponentialRampToValueAtTime(isParry ? 1760 : 980, now + 0.14);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(isParry ? 0.25 : 0.14, now + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0008, now + 0.16);
    o.connect(g); g.connect(master);
    bindClean(o, [o, g]);
    o.start(now); o.stop(now + 0.17);
  }

  function playCrescentWave() {
    var c = ensureCtx();
    if (!c || c.state !== 'running' || activeVoices >= MAX_VOICES) return;
    var now = c.currentTime;
    var notes = [587.33, 880, 1174.66];
    for (var i = 0; i < notes.length; i++) {
      if (activeVoices >= MAX_VOICES) break;
      var t = now + i * 0.03;
      var o = c.createOscillator();
      var g = c.createGain();
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(notes[i], t);
      o.frequency.exponentialRampToValueAtTime(notes[i] * 0.48, t + 0.24);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.14, t + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0008, t + 0.25);
      o.connect(g); g.connect(master);
      bindClean(o, [o, g]);
      o.start(t); o.stop(t + 0.26);
    }
  }

  function playFeverUnleash() {
    var c = ensureCtx();
    if (!c || c.state !== 'running') return;
    var notes = [293.66, 440, 587.33, 880, 1174.66];
    var base = c.currentTime;
    for (var i = 0; i < notes.length; i++) {
      if (activeVoices >= MAX_VOICES) break;
      var t = base + i * 0.045;
      var o = c.createOscillator();
      var g = c.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(notes[i], t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.18, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0008, t + 0.38);
      o.connect(g); g.connect(master);
      bindClean(o, [o, g]);
      o.start(t); o.stop(t + 0.40);
    }
  }

  function playChestJackpot() {
    var c = ensureCtx();
    if (!c || c.state !== 'running') return;
    var notes = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98];
    var base = c.currentTime;
    for (var i = 0; i < notes.length; i++) {
      if (activeVoices >= MAX_VOICES) break;
      var t = base + i * 0.06;
      var o = c.createOscillator();
      var g = c.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(notes[i], t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.17, t + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0008, t + 0.34);
      o.connect(g); g.connect(master);
      bindClean(o, [o, g]);
      o.start(t); o.stop(t + 0.36);
    }
  }

  function playGemPickup() {
    var nowMs = Date.now();
    if (nowMs - lastGemMs < 35) return;
    lastGemMs = nowMs;
    var c = ensureCtx();
    if (!c || c.state !== 'running' || activeVoices >= MAX_VOICES - HI_RESERVE) return;
    var now = c.currentTime;
    var o = c.createOscillator();
    var g = c.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(1046 + Math.random() * 240, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.055, now + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0008, now + 0.06);
    o.connect(g); g.connect(master);
    bindClean(o, [o, g]);
    o.start(now); o.stop(now + 0.065);
  }

  function playLevelUp(isEvo) {
    var c = ensureCtx();
    if (!c || c.state !== 'running') return;
    var notes = isEvo ? [523, 659, 784, 1046, 1318] : [523, 659, 784, 1046];
    var base = c.currentTime;
    for (var i = 0; i < notes.length; i++) {
      if (activeVoices >= MAX_VOICES) break;
      var t = base + i * 0.055;
      var o = c.createOscillator();
      var g = c.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(notes[i], t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.14, t + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0008, t + 0.24);
      o.connect(g); g.connect(master);
      bindClean(o, [o, g]);
      o.start(t); o.stop(t + 0.25);
    }
  }

  function playHitSelf() {
    var c = ensureCtx();
    if (!c || c.state !== 'running' || activeVoices >= MAX_VOICES) return;
    var now = c.currentTime;
    var o = c.createOscillator();
    var g = c.createGain();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(140, now);
    o.frequency.exponentialRampToValueAtTime(48, now + 0.12);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.16, now + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0008, now + 0.13);
    o.connect(g); g.connect(master);
    bindClean(o, [o, g]);
    o.start(now); o.stop(now + 0.14);
  }

  global.BLADEFALL_SFX = {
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
          muteTimer = setTimeout(function () {
            muteTimer = null;
            if (muted) suspendForBackground();
          }, 48);
        } else {
          suspendForBackground();
        }
      } else {
        var c = ensureCtx();
        if (master && c) {
          try {
            master.gain.cancelScheduledValues(c.currentTime);
            master.gain.setTargetAtTime(0.66, c.currentTime, 0.02);
          } catch (e) {}
        }
        restartBgmTimer();
      }
    },
    isMuted: function () { return muted; },
    playSwordSlash: playSwordSlash,
    playParryCue: playParryCue,
    playPoiseBreak: playPoiseBreak,
    playComboChime: playComboChime,
    playJarBreak: playJarBreak,
    playReroll: playReroll,
    playThunder: playThunder,
    playFrostShatter: playFrostShatter,
    playSoulBell: playSoulBell,
    playDash: playDash,
    playCrescentWave: playCrescentWave,
    playFeverUnleash: playFeverUnleash,
    playChestJackpot: playChestJackpot,
    playGemPickup: playGemPickup,
    playLevelUp: playLevelUp,
    playHitSelf: playHitSelf
  };
})(window);
