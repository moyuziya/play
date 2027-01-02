/* Bladefall Xianxia Procedural Audio + Adaptive Chinese Pentatonic Guzheng/Taiko BGM Engine (v5.0.0)
 * Pure Web Audio (0 KB audio assets), 65ms lookahead BGM scheduler (no raw setInterval audio jitter),
 * ramp-to-zero stop envelopes, 45ms master fade before background suspend, persisted mute flag,
 * gentle Start Hub ambient guzheng loop & dedicated Fever-ready sword-chorus cue.
 * Pure ES5 — Chrome 61+ / iOS 14+ safe.
 */
(function (global) {
  'use strict';

  var MUTE_STORAGE_KEY = 'yumo_bladefall_muted';
  var LOOKAHEAD_SEC = 0.065;
  var SCHEDULE_AHEAD_SEC = 0.14;
  var SCHEDULER_TICK_MS = 25;
  var SFX_PAD_SEC = 0.014;
  var MASTER_VOL = 0.66;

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
  var bgSuspendTimer = null;
  var lastSlashMs = 0;
  var lastGemMs = 0;
  var lastThunderMs = 0;
  var lastFrostMs = 0;
  var lastBellMs = 0;
  var lastParryCueMs = 0;
  var lastFeverCueMs = 0;

  var bgmMode = 'off';
  var bgmTimer = null;
  var bgmStep = 0;
  var nextNoteTime = 0;

  // 32-step (2-bar A/B) D-minor pentatonic sequences for richer, less repetitive loops
  var CALM_SEQ = [
    293.66, 0, 349.23, 0, 440.00, 0, 392.00, 349.23,
    293.66, 0, 523.25, 0, 440.00, 0, 392.00, 0,
    349.23, 0, 440.00, 0, 523.25, 0, 587.33, 523.25,
    440.00, 0, 392.00, 0, 349.23, 0, 293.66, 0
  ];
  var BATTLE_SEQ = [
    293.66, 440.00, 392.00, 349.23, 440.00, 523.25, 440.00, 392.00,
    587.33, 523.25, 440.00, 392.00, 349.23, 392.00, 440.00, 293.66,
    349.23, 523.25, 440.00, 392.00, 523.25, 587.33, 523.25, 440.00,
    698.46, 587.33, 523.25, 440.00, 392.00, 440.00, 349.23, 293.66
  ];
  var BOSS_SEQ = [
    293.66, 587.33, 523.25, 440.00, 698.46, 587.33, 523.25, 440.00,
    587.33, 698.46, 880.00, 698.46, 587.33, 523.25, 440.00, 349.23,
    440.00, 698.46, 587.33, 523.25, 783.99, 698.46, 587.33, 523.25,
    880.00, 783.99, 698.46, 587.33, 523.25, 440.00, 392.00, 349.23
  ];
  var BASS_ROOTS = [73.42, 73.42, 87.31, 98.00]; // D2, D2, F2, G2

  try {
    if (global.localStorage) {
      muted = global.localStorage.getItem(MUTE_STORAGE_KEY) === '1';
    }
  } catch (e) {}

  function persistMute(m) {
    try {
      if (global.localStorage) global.localStorage.setItem(MUTE_STORAGE_KEY, m ? '1' : '0');
    } catch (e) {}
  }

  function isDocHidden() {
    return typeof document !== 'undefined' && !!document.hidden;
  }

  function safeResume(c) {
    if (!c || isDocHidden() || muted || c.state === 'running' || c.state === 'closed') return;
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

  function restoreMasterGain(c) {
    if (!master || !c) return;
    try {
      master.gain.cancelScheduledValues(c.currentTime);
      master.gain.setTargetAtTime(MASTER_VOL, c.currentTime, 0.018);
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
      master.gain.value = MASTER_VOL;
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
        for (var i = 0; i < len; i++) {
          var fadeEnd = i > len * 0.85 ? ((len - i) / (len * 0.15)) : 1;
          ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.34)) * Math.max(0, fadeEnd);
        }
      } catch (e) {}
    }
    safeResume(ctx);
    restoreMasterGain(ctx);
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

  function applyEnvelopeAndStop(osc, g, startT, peak, atkSec, decayDurSec) {
    var stopT = startT + decayDurSec + 0.012;
    g.gain.setValueAtTime(0.0001, startT);
    g.gain.linearRampToValueAtTime(peak, startT + atkSec);
    g.gain.exponentialRampToValueAtTime(0.0008, startT + decayDurSec);
    g.gain.linearRampToValueAtTime(0.0, stopT - 0.002);
    osc.start(startT);
    osc.stop(stopT);
  }

  function getStepDurSec(mode) {
    if (mode === 'calm') return 0.38;
    if (mode === 'battle') return 0.235;
    if (mode === 'fever') return 0.175;
    return 0.195;
  }

  function scheduleBgmNote(t, stepIdx) {
    if (muted || bgmMode === 'off' || isDocHidden() || !ctx || ctx.state !== 'running') return;
    if (activeVoices >= MAX_VOICES - HI_RESERVE) return;

    var mode = bgmMode;
    var seq = mode === 'calm' ? CALM_SEQ : (mode === 'battle' ? BATTLE_SEQ : BOSS_SEQ);
    var freq = seq[stepIdx % seq.length];
    var barIdx = Math.floor((stepIdx % 32) / 8);
    var stepMod = stepIdx % 8;

    // Plucked guzheng / sword-zither lead
    if (freq > 0) {
      var o = ctx.createOscillator();
      var flt = ctx.createBiquadFilter();
      var g = ctx.createGain();
      o.type = mode === 'calm' ? 'triangle' : 'sawtooth';
      o.frequency.setValueAtTime(mode === 'fever' ? freq * 1.25 : freq, t);
      flt.type = 'lowpass';
      if (mode === 'calm') {
        // Gentle resonant plucked guzheng tone
        flt.frequency.setValueAtTime(2200, t);
        flt.frequency.exponentialRampToValueAtTime(520, t + 0.56);
        o.connect(flt); flt.connect(g); g.connect(bgmGain);
        bindClean(o, [o, flt, g]);
        applyEnvelopeAndStop(o, g, t, 0.13, 0.006, 0.62);
      } else {
        flt.frequency.setValueAtTime(2100, t);
        flt.frequency.exponentialRampToValueAtTime(420, t + 0.26);
        o.connect(flt); flt.connect(g); g.connect(bgmGain);
        bindClean(o, [o, flt, g]);
        applyEnvelopeAndStop(o, g, t, 0.12, 0.008, 0.25);
      }
    }

    // Soft ambient low drone anchor on bar starts for Xianxia depth
    if (stepMod === 0 && activeVoices < MAX_VOICES - HI_RESERVE) {
      var bass = ctx.createOscillator();
      var bflt = ctx.createBiquadFilter();
      var bg = ctx.createGain();
      bass.type = 'sine';
      bass.frequency.setValueAtTime(BASS_ROOTS[barIdx % BASS_ROOTS.length] * (mode === 'fever' ? 1.122 : 1), t);
      bflt.type = 'lowpass';
      bflt.frequency.setValueAtTime(mode === 'calm' ? 320 : 420, t);
      bass.connect(bflt); bflt.connect(bg); bg.connect(bgmGain);
      bindClean(bass, [bass, bflt, bg]);
      applyEnvelopeAndStop(bass, bg, t, mode === 'calm' ? 0.16 : 0.14, 0.04, mode === 'calm' ? 1.45 : 0.72);
    }

    // Taiko percussion pulse for combat intensity
    var hitDrum = (mode === 'battle' && (stepMod === 0 || stepMod === 4)) ||
                  ((mode === 'boss' || mode === 'fever') && (stepMod === 0 || stepMod === 2 || stepMod === 4 || stepMod === 6 || stepMod === 7));
    if (hitDrum && activeVoices < MAX_VOICES - HI_RESERVE) {
      var d = ctx.createOscillator();
      var dg = ctx.createGain();
      d.type = 'sine';
      var accent = stepMod === 0;
      d.frequency.setValueAtTime(accent ? 118 : 92, t);
      d.frequency.exponentialRampToValueAtTime(42, t + 0.13);
      d.connect(dg); dg.connect(bgmGain);
      bindClean(d, [d, dg]);
      applyEnvelopeAndStop(d, dg, t, accent ? 0.30 : 0.18, 0.005, 0.14);
    }
  }

  function runBgmScheduler() {
    if (muted || bgmMode === 'off' || isDocHidden() || !ctx || ctx.state !== 'running') return;
    var minStart = ctx.currentTime + LOOKAHEAD_SEC;
    if (nextNoteTime < minStart - 0.01) nextNoteTime = minStart;
    var horizon = ctx.currentTime + SCHEDULE_AHEAD_SEC;
    var stepDur = getStepDurSec(bgmMode);
    var safety = 0;
    while (nextNoteTime < horizon && safety < 6) {
      scheduleBgmNote(nextNoteTime, bgmStep);
      bgmStep++;
      nextNoteTime += stepDur;
      safety++;
    }
  }

  function stopBgmTimer() {
    if (bgmTimer) { clearInterval(bgmTimer); bgmTimer = null; }
  }

  function restartBgmTimer() {
    stopBgmTimer();
    if (muted || bgmMode === 'off' || isDocHidden() || !ctx) return;
    nextNoteTime = ctx.currentTime + LOOKAHEAD_SEC;
    if (bgmGain) {
      try {
        bgmGain.gain.cancelScheduledValues(ctx.currentTime);
        bgmGain.gain.setTargetAtTime(bgmMode === 'calm' ? 0.22 : (bgmMode === 'fever' ? 0.28 : 0.24), ctx.currentTime, 0.06);
      } catch (e) {}
    }
    bgmTimer = setInterval(runBgmScheduler, SCHEDULER_TICK_MS);
    runBgmScheduler();
  }

  function setBgmMode(mode) {
    var target = mode || 'off';
    if (bgmMode === target) return;
    bgmMode = target;
    restartBgmTimer();
  }

  function doSuspendNow() {
    if (ctx && typeof ctx.suspend === 'function' && ctx.state === 'running') {
      try {
        var sp = ctx.suspend();
        if (sp && typeof sp.catch === 'function') sp.catch(function () {});
      } catch (e) {}
    }
  }

  function suspendForBackground(immediate) {
    if (muteTimer) { clearTimeout(muteTimer); muteTimer = null; }
    if (bgSuspendTimer) { clearTimeout(bgSuspendTimer); bgSuspendTimer = null; }
    stopBgmTimer();
    if (!ctx || ctx.state !== 'running') return;
    if (immediate) {
      if (master) {
        try {
          master.gain.cancelScheduledValues(ctx.currentTime);
          master.gain.setValueAtTime(0.0001, ctx.currentTime);
        } catch (e) {}
      }
      doSuspendNow();
      return;
    }
    if (master) {
      try {
        var now = ctx.currentTime;
        master.gain.cancelScheduledValues(now);
        master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), now);
        master.gain.linearRampToValueAtTime(0.0, now + 0.042);
      } catch (e) {}
      bgSuspendTimer = setTimeout(function () {
        bgSuspendTimer = null;
        if (isDocHidden() || muted) doSuspendNow();
        else if (ctx) restoreMasterGain(ctx);
      }, 45);
    } else {
      doSuspendNow();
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
      document.removeEventListener('pointerdown', onFirstGesture, true);
      document.removeEventListener('keydown', onFirstGesture, true);
      document.removeEventListener('click', onFirstGesture, true);
    }
  }

  if (typeof document !== 'undefined' && document.addEventListener) {
    document.addEventListener('touchstart', onFirstGesture, true);
    document.addEventListener('touchend', onFirstGesture, true);
    document.addEventListener('pointerdown', onFirstGesture, true);
    document.addEventListener('keydown', onFirstGesture, true);
    document.addEventListener('click', onFirstGesture, true);
    document.addEventListener('visibilitychange', function () {
      if (isDocHidden()) suspendForBackground(false);
      else if (!muted && ctx) {
        if (bgSuspendTimer) { clearTimeout(bgSuspendTimer); bgSuspendTimer = null; }
        safeResume(ctx);
        restoreMasterGain(ctx);
        restartBgmTimer();
      }
    });
  }
  if (typeof global.addEventListener === 'function') {
    global.addEventListener('pagehide', function () { suspendForBackground(true); });
    global.addEventListener('pageshow', function () {
      if (!muted && !isDocHidden() && ctx) {
        if (bgSuspendTimer) { clearTimeout(bgSuspendTimer); bgSuspendTimer = null; }
        safeResume(ctx);
        restoreMasterGain(ctx);
        restartBgmTimer();
      }
    });
  }

  function playSwordSlash(isCrit, combo) {
    var nowMs = Date.now();
    if (nowMs - lastSlashMs < 45) return;
    lastSlashMs = nowMs;
    var c = ensureCtx();
    if (!c || c.state !== 'running' || activeVoices >= MAX_VOICES - HI_RESERVE) return;
    var now = c.currentTime + SFX_PAD_SEC;
    var comboBoost = 1 + Math.min(40, combo || 0) * 0.0065;
    var jitter = (0.93 + Math.random() * 0.14) * comboBoost;
    var o = c.createOscillator();
    var g = c.createGain();
    o.type = isCrit ? 'triangle' : 'sine';
    o.frequency.setValueAtTime((isCrit ? 1480 : 980) * jitter, now);
    o.frequency.exponentialRampToValueAtTime((isCrit ? 420 : 280) * jitter, now + 0.08);
    o.connect(g); g.connect(master);
    bindClean(o, [o, g]);
    applyEnvelopeAndStop(o, g, now, isCrit ? 0.15 : 0.085, 0.004, 0.085);
  }

  function playParryCue() {
    var nowMs = Date.now();
    if (nowMs - lastParryCueMs < 240) return;
    lastParryCueMs = nowMs;
    var c = ensureCtx();
    if (!c || c.state !== 'running' || activeVoices >= MAX_VOICES) return;
    var now = c.currentTime + SFX_PAD_SEC;
    var o = c.createOscillator();
    var g = c.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(1567.98, now);
    o.frequency.exponentialRampToValueAtTime(2093.0, now + 0.09);
    o.connect(g); g.connect(master);
    bindClean(o, [o, g]);
    applyEnvelopeAndStop(o, g, now, 0.14, 0.004, 0.13);
  }

  // Dedicated warm ascending sword-chorus arpeggio for Myriad Blades Fever Ready
  function playFeverReady() {
    var nowMs = Date.now();
    if (nowMs - lastFeverCueMs < 350) return;
    lastFeverCueMs = nowMs;
    var c = ensureCtx();
    if (!c || c.state !== 'running') return;
    var notes = [587.33, 739.99, 880.00, 1174.66];
    var base = c.currentTime + SFX_PAD_SEC;
    for (var i = 0; i < notes.length; i++) {
      if (activeVoices >= MAX_VOICES) break;
      var t = base + i * 0.055;
      var o = c.createOscillator();
      var g = c.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(notes[i], t);
      o.frequency.exponentialRampToValueAtTime(notes[i] * 1.015, t + 0.28);
      o.connect(g); g.connect(master);
      bindClean(o, [o, g]);
      applyEnvelopeAndStop(o, g, t, 0.135, 0.008, 0.28);
    }
  }

  function playPoiseBreak() {
    var c = ensureCtx();
    if (!c || c.state !== 'running') return;
    var now = c.currentTime + SFX_PAD_SEC;
    if (activeVoices < MAX_VOICES) {
      var d = c.createOscillator();
      var dg = c.createGain();
      d.type = 'sine';
      d.frequency.setValueAtTime(150, now);
      d.frequency.exponentialRampToValueAtTime(36, now + 0.32);
      d.connect(dg); dg.connect(master);
      bindClean(d, [d, dg]);
      applyEnvelopeAndStop(d, dg, now, 0.32, 0.005, 0.33);
    }
    var notes = [587.33, 880, 1174.66, 1760];
    for (var i = 0; i < notes.length; i++) {
      if (activeVoices >= MAX_VOICES) break;
      var t = now + i * 0.038;
      var o = c.createOscillator();
      var g = c.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(notes[i], t);
      o.connect(g); g.connect(master);
      bindClean(o, [o, g]);
      applyEnvelopeAndStop(o, g, t, 0.16, 0.006, 0.33);
    }
  }

  function playComboChime(tier) {
    var c = ensureCtx();
    if (!c || c.state !== 'running') return;
    var base = c.currentTime + SFX_PAD_SEC;
    var root = tier >= 3 ? 880 : (tier >= 2 ? 698.46 : 587.33);
    var notes = [root, root * 1.189, root * 1.5];
    for (var i = 0; i < notes.length; i++) {
      if (activeVoices >= MAX_VOICES) break;
      var t = base + i * 0.05;
      var o = c.createOscillator();
      var g = c.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(notes[i], t);
      o.connect(g); g.connect(master);
      bindClean(o, [o, g]);
      applyEnvelopeAndStop(o, g, t, 0.13, 0.005, 0.23);
    }
  }

  function playJarBreak() {
    var c = ensureCtx();
    if (!c || c.state !== 'running' || activeVoices >= MAX_VOICES) return;
    var now = c.currentTime + SFX_PAD_SEC;
    var notes = [1174.66, 1567.98, 2093.0];
    for (var i = 0; i < notes.length; i++) {
      if (activeVoices >= MAX_VOICES) break;
      var t = now + i * 0.028;
      var o = c.createOscillator();
      var g = c.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(notes[i], t);
      o.frequency.exponentialRampToValueAtTime(notes[i] * 0.72, t + 0.09);
      o.connect(g); g.connect(master);
      bindClean(o, [o, g]);
      applyEnvelopeAndStop(o, g, t, 0.11, 0.004, 0.095);
    }
  }

  function playReroll() {
    var c = ensureCtx();
    if (!c || c.state !== 'running' || activeVoices >= MAX_VOICES) return;
    var now = c.currentTime + SFX_PAD_SEC;
    var o = c.createOscillator();
    var g = c.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(523.25, now);
    o.frequency.exponentialRampToValueAtTime(1046.5, now + 0.11);
    o.connect(g); g.connect(master);
    bindClean(o, [o, g]);
    applyEnvelopeAndStop(o, g, now, 0.12, 0.005, 0.12);
  }

  function playThunder() {
    var nowMs = Date.now();
    if (nowMs - lastThunderMs < 90) return;
    lastThunderMs = nowMs;
    var c = ensureCtx();
    if (!c || c.state !== 'running' || activeVoices >= MAX_VOICES || !noiseBuf) return;
    var now = c.currentTime + SFX_PAD_SEC;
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
    g.gain.linearRampToValueAtTime(0.0, now + 0.155);
    src.connect(flt); flt.connect(g); g.connect(master);
    bindClean(src, [src, flt, g]);
    src.start(now);
    src.stop(now + 0.158);
  }

  function playFrostShatter() {
    var nowMs = Date.now();
    if (nowMs - lastFrostMs < 110) return;
    lastFrostMs = nowMs;
    var c = ensureCtx();
    if (!c || c.state !== 'running' || activeVoices >= MAX_VOICES - HI_RESERVE) return;
    var now = c.currentTime + SFX_PAD_SEC;
    var o = c.createOscillator();
    var g = c.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(1760, now);
    o.frequency.exponentialRampToValueAtTime(2637, now + 0.11);
    o.connect(g); g.connect(master);
    bindClean(o, [o, g]);
    applyEnvelopeAndStop(o, g, now, 0.11, 0.004, 0.13);
  }

  function playSoulBell() {
    var nowMs = Date.now();
    if (nowMs - lastBellMs < 240) return;
    lastBellMs = nowMs;
    var c = ensureCtx();
    if (!c || c.state !== 'running' || activeVoices >= MAX_VOICES) return;
    var now = c.currentTime + SFX_PAD_SEC;
    var o = c.createOscillator();
    var g = c.createGain();
    o.type = 'triangle';
    o.frequency.setValueAtTime(220, now);
    o.frequency.exponentialRampToValueAtTime(196, now + 0.42);
    o.connect(g); g.connect(master);
    bindClean(o, [o, g]);
    applyEnvelopeAndStop(o, g, now, 0.22, 0.004, 0.43);
  }

  function playDash(isParry) {
    var c = ensureCtx();
    if (!c || c.state !== 'running' || activeVoices >= MAX_VOICES) return;
    var now = c.currentTime + SFX_PAD_SEC;
    var o = c.createOscillator();
    var g = c.createGain();
    o.type = 'triangle';
    o.frequency.setValueAtTime(isParry ? 660 : 420, now);
    o.frequency.exponentialRampToValueAtTime(isParry ? 1760 : 980, now + 0.14);
    o.connect(g); g.connect(master);
    bindClean(o, [o, g]);
    applyEnvelopeAndStop(o, g, now, isParry ? 0.25 : 0.14, 0.005, 0.15);
  }

  function playCrescentWave() {
    var c = ensureCtx();
    if (!c || c.state !== 'running' || activeVoices >= MAX_VOICES) return;
    var now = c.currentTime + SFX_PAD_SEC;
    var notes = [587.33, 880, 1174.66];
    for (var i = 0; i < notes.length; i++) {
      if (activeVoices >= MAX_VOICES) break;
      var t = now + i * 0.03;
      var o = c.createOscillator();
      var g = c.createGain();
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(notes[i], t);
      o.frequency.exponentialRampToValueAtTime(notes[i] * 0.48, t + 0.24);
      o.connect(g); g.connect(master);
      bindClean(o, [o, g]);
      applyEnvelopeAndStop(o, g, t, 0.14, 0.005, 0.24);
    }
  }

  function playFeverUnleash() {
    var c = ensureCtx();
    if (!c || c.state !== 'running') return;
    var notes = [293.66, 440, 587.33, 880, 1174.66];
    var base = c.currentTime + SFX_PAD_SEC;
    for (var i = 0; i < notes.length; i++) {
      if (activeVoices >= MAX_VOICES) break;
      var t = base + i * 0.045;
      var o = c.createOscillator();
      var g = c.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(notes[i], t);
      o.connect(g); g.connect(master);
      bindClean(o, [o, g]);
      applyEnvelopeAndStop(o, g, t, 0.18, 0.008, 0.37);
    }
  }

  function playChestJackpot() {
    var c = ensureCtx();
    if (!c || c.state !== 'running') return;
    var notes = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98];
    var base = c.currentTime + SFX_PAD_SEC;
    for (var i = 0; i < notes.length; i++) {
      if (activeVoices >= MAX_VOICES) break;
      var t = base + i * 0.06;
      var o = c.createOscillator();
      var g = c.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(notes[i], t);
      o.connect(g); g.connect(master);
      bindClean(o, [o, g]);
      applyEnvelopeAndStop(o, g, t, 0.17, 0.005, 0.33);
    }
  }

  function playGemPickup() {
    var nowMs = Date.now();
    if (nowMs - lastGemMs < 35) return;
    lastGemMs = nowMs;
    var c = ensureCtx();
    if (!c || c.state !== 'running' || activeVoices >= MAX_VOICES - HI_RESERVE) return;
    var now = c.currentTime + SFX_PAD_SEC;
    var o = c.createOscillator();
    var g = c.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(1046 + Math.random() * 240, now);
    o.connect(g); g.connect(master);
    bindClean(o, [o, g]);
    applyEnvelopeAndStop(o, g, now, 0.055, 0.004, 0.055);
  }

  function playLevelUp(isEvo) {
    var c = ensureCtx();
    if (!c || c.state !== 'running') return;
    var notes = isEvo ? [523, 659, 784, 1046, 1318] : [523, 659, 784, 1046];
    var base = c.currentTime + SFX_PAD_SEC;
    for (var i = 0; i < notes.length; i++) {
      if (activeVoices >= MAX_VOICES) break;
      var t = base + i * 0.055;
      var o = c.createOscillator();
      var g = c.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(notes[i], t);
      o.connect(g); g.connect(master);
      bindClean(o, [o, g]);
      applyEnvelopeAndStop(o, g, t, 0.14, 0.006, 0.23);
    }
  }

  function playHitSelf() {
    var c = ensureCtx();
    if (!c || c.state !== 'running' || activeVoices >= MAX_VOICES) return;
    var now = c.currentTime + SFX_PAD_SEC;
    var o = c.createOscillator();
    var g = c.createGain();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(140, now);
    o.frequency.exponentialRampToValueAtTime(48, now + 0.12);
    o.connect(g); g.connect(master);
    bindClean(o, [o, g]);
    applyEnvelopeAndStop(o, g, now, 0.16, 0.004, 0.12);
  }

  global.BLADEFALL_SFX = {
    unlock: ensureCtx,
    setBgmMode: setBgmMode,
    suspendForBackground: suspendForBackground,
    setMuted: function (m) {
      muted = !!m;
      persistMute(muted);
      if (muteTimer) { clearTimeout(muteTimer); muteTimer = null; }
      if (muted) {
        stopBgmTimer();
        if (master && ctx && ctx.state === 'running') {
          try {
            var now = ctx.currentTime;
            master.gain.cancelScheduledValues(now);
            master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), now);
            master.gain.linearRampToValueAtTime(0.0, now + 0.042);
          } catch (e) {}
          muteTimer = setTimeout(function () {
            muteTimer = null;
            if (muted) doSuspendNow();
          }, 48);
        } else {
          doSuspendNow();
        }
      } else {
        var c = ensureCtx();
        if (master && c) restoreMasterGain(c);
        restartBgmTimer();
      }
    },
    isMuted: function () { return muted; },
    playSwordSlash: playSwordSlash,
    playParryCue: playParryCue,
    playFeverReady: playFeverReady,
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
