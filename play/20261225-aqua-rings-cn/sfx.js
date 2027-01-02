/* Studio Web Audio Underwater Hydro-Jet, Bubble, Pentatonic Koi Chime & 2P Sabotage Engine v5.2
 * - Persists mute state in localStorage ('aqua_rings_muted_v1') across reloads
 * - Temporary Vault sound audition without clobbering global mute preference
 * - 65ms gentle linearRampToValueAtTime fade-out before ctx.suspend() on visibilitychange/pagehide
 * - Per-channel jet throttling (4-nozzle 2P simultaneous mashing NEVER drops audio!)
 * - Authentic Chinese Pentatonic GuZheng/Bianzhong scale mode for Lunar Koi Pond shell
 * - Seamless WebView audio recovery: handles BOTH 'suspended' AND 'interrupted' cleanly! Pure ES5
 */
window.AquaSFX = (function () {
  'use strict';

  var MUTE_STORAGE_KEY = 'aqua_rings_muted_v1';
  var ctx = null;
  var masterOut = null;
  var masterGain = null;
  var noiseCache = null;
  var muted = false;
  var auditionUntilMs = 0;
  var auditionSuspendTimer = null;
  var primed = false;
  var activeVoices = 0;
  var MAX_VOICES = 24;
  var HIGH_PRIO_RESERVE = 5;
  var lastJetMsByChan = {};
  var pendingTimers = [];
  var muteSuspendTimer = null;
  var bgmTimer = null;
  var bgmStep = 0;
  var scaleMode = 'kalimba'; // 'kalimba' | 'pentatonic'

  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      muted = window.localStorage.getItem(MUTE_STORAGE_KEY) === '1';
    }
  } catch (e) {}

  // Nostalgic underwater celesta/kalimba arpeggio
  var BGM_NOTES_KALIMBA = [329.63, 392.00, 493.88, 587.33, 523.25, 493.88, 392.00, 329.63];
  // Festive Lunar Koi Pond pentatonic GuZheng/chime arpeggio (C-D-E-G-A)
  var BGM_NOTES_PENTA = [523.25, 587.33, 659.25, 783.99, 880.00, 783.99, 659.25, 587.33];
  var PENTA_HOOK_SCALE = [523.25, 587.33, 659.25, 783.99, 880.00, 1046.50, 1174.66, 1318.51, 1567.98];

  function nowMsClock() {
    return (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
  }

  function isAuditioning() {
    return muted && nowMsClock() < auditionUntilMs;
  }

  function safePromise(p) {
    if (p && typeof p.catch === 'function') p.catch(function () {});
  }

  function ensureGraph() {
    if (ctx && ctx.state !== 'closed') return ctx;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try {
      ctx = new AC();
      masterGain = ctx.createGain();
      masterGain.gain.value = (muted && !isAuditioning()) ? 0.0001 : 0.88;
      if (typeof ctx.createDynamicsCompressor === 'function') {
        var comp = ctx.createDynamicsCompressor();
        comp.threshold.value = -14;
        comp.knee.value = 18;
        comp.ratio.value = 6;
        comp.attack.value = 0.003;
        comp.release.value = 0.12;
        comp.connect(masterGain);
        masterGain.connect(ctx.destination);
        masterOut = comp;
      } else {
        masterGain.connect(ctx.destination);
        masterOut = masterGain;
      }
      return ctx;
    } catch (e) {
      return null;
    }
  }

  function primeOnce(c) {
    if (primed || !c || c.state !== 'running') return;
    try {
      var sb = c.createBuffer(1, 1, 22050);
      var ss = c.createBufferSource();
      ss.buffer = sb;
      ss.connect(masterOut || c.destination);
      ss.onended = function () { try { ss.disconnect(); } catch (e) {} };
      ss.start(0);
      primed = true;
    } catch (e) {}
  }

  function startBgmLoop() {
    if (bgmTimer || muted || (typeof document !== 'undefined' && document.hidden)) return;
    bgmTimer = setInterval(function () {
      if (muted || (typeof document !== 'undefined' && document.hidden)) return;
      if (!ctx || ctx.state !== 'running' || activeVoices >= MAX_VOICES - 5) return;
      var notes = scaleMode === 'pentatonic' ? BGM_NOTES_PENTA : BGM_NOTES_KALIMBA;
      var freq = notes[bgmStep % notes.length];
      bgmStep++;
      if (scaleMode === 'pentatonic') {
        playTone(freq, freq * 1.002, 0.72, 'triangle', 0.024, 0);
        playTone(freq * 2.0, freq * 2.0, 0.32, 'sine', 0.009, 0.01);
        if (bgmStep % 4 === 1) {
          playTone(freq * 0.5, freq * 0.5, 0.95, 'sine', 0.022, 0.02);
        }
      } else {
        playTone(freq, freq * 1.003, 0.62, 'sine', 0.026, 0);
        if (bgmStep % 4 === 1) {
          playTone(freq * 0.5, freq * 0.5, 0.88, 'triangle', 0.020, 0.02);
        }
      }
    }, 900);
  }

  function stopBgmLoop() {
    if (bgmTimer) {
      clearInterval(bgmTimer);
      bgmTimer = null;
    }
  }

  function ensureCtx(allowAudition) {
    var hiddenNow = (typeof document !== 'undefined' && document.hidden);
    if (hiddenNow) return null;
    var auditionOk = !!(allowAudition || isAuditioning());
    if (muted && !auditionOk) return null;
    var c = ensureGraph();
    if (!c) return null;
    if (muteSuspendTimer) {
      clearTimeout(muteSuspendTimer);
      muteSuspendTimer = null;
    }
    if (c.state === 'suspended' || c.state === 'interrupted') {
      try {
        var rp = c.resume();
        if (rp && typeof rp.then === 'function') {
          rp.then(function () {
            primeOnce(c);
            if (!muted) startBgmLoop();
          }).catch(function () {});
        }
      } catch (e) {}
    } else if (c.state === 'running') {
      primeOnce(c);
      if (!muted) startBgmLoop();
    }
    if (masterGain && c.state !== 'closed' && masterGain.gain.value < 0.05) {
      try {
        var now = c.currentTime;
        masterGain.gain.cancelScheduledValues(now);
        masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
        masterGain.gain.linearRampToValueAtTime(0.88, now + 0.025);
      } catch (e) {}
    }
    return c;
  }

  function readyCtx(allowAudition) {
    var c = ensureCtx(allowAudition);
    if (!c || c.state === 'closed') return null;
    return c;
  }

  function beginTemporaryAudition(durationMs) {
    if (!muted) return true;
    auditionUntilMs = nowMsClock() + (durationMs || 680);
    if (auditionSuspendTimer) clearTimeout(auditionSuspendTimer);
    ensureCtx(true);
    auditionSuspendTimer = setTimeout(function () {
      auditionSuspendTimer = null;
      if (muted && nowMsClock() >= auditionUntilMs) {
        fadeAndSuspend(65);
      }
    }, (durationMs || 680) + 20);
    return true;
  }

  function fadeAndSuspend(delayMs) {
    var ms = typeof delayMs === 'number' ? delayMs : 65;
    if (muteSuspendTimer) {
      clearTimeout(muteSuspendTimer);
      muteSuspendTimer = null;
    }
    if (ctx && ctx.state !== 'closed' && masterGain) {
      try {
        var now = ctx.currentTime;
        var rampSec = Math.max(0.03, (ms - 10) / 1000);
        masterGain.gain.cancelScheduledValues(now);
        masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
        masterGain.gain.linearRampToValueAtTime(0.0001, now + rampSec);
      } catch (e) {}
    }
    muteSuspendTimer = setTimeout(function () {
      muteSuspendTimer = null;
      var shouldSuspend = muted || (typeof document !== 'undefined' && document.hidden);
      if (shouldSuspend && !isAuditioning() && ctx && ctx.state === 'running' && typeof ctx.suspend === 'function') {
        try { safePromise(ctx.suspend()); } catch (e) {}
      }
    }, ms);
  }

  function getNoiseBuffer(c) {
    if (noiseCache && noiseCache.sampleRate === c.sampleRate) return noiseCache;
    var len = Math.max(1, Math.floor(c.sampleRate * 0.16));
    var buf = c.createBuffer(1, len, c.sampleRate);
    var data = buf.getChannelData(0);
    for (var i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.48));
    }
    noiseCache = buf;
    return buf;
  }

  function trackVoice(src, nodes) {
    if (activeVoices >= MAX_VOICES) return false;
    activeVoices += 1;
    var cleaned = false;
    src.onended = function () {
      if (cleaned) return;
      cleaned = true;
      activeVoices = Math.max(0, activeVoices - 1);
      for (var i = 0; i < nodes.length; i++) {
        try { nodes[i].disconnect(); } catch (e) {}
      }
    };
    return true;
  }

  function cancelPending() {
    for (var i = 0; i < pendingTimers.length; i++) clearTimeout(pendingTimers[i]);
    pendingTimers = [];
  }

  function playTone(freq, freqEnd, dur, type, gainPeak, delay, lowPriority) {
    var c = readyCtx();
    var cap = lowPriority ? (MAX_VOICES - HIGH_PRIO_RESERVE) : MAX_VOICES;
    if (!c || activeVoices >= cap) return;
    var t0 = c.currentTime + (delay || 0);
    var osc = c.createOscillator();
    var g = c.createGain();
    if (!trackVoice(osc, [osc, g])) return;
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    if (freqEnd) osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(gainPeak || 0.14, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(masterOut || c.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  function setScaleMode(mode) {
    scaleMode = (mode === 'pentatonic') ? 'pentatonic' : 'kalimba';
  }

  // Per-channel throttle so 2P 4-nozzle simultaneous mashing stays crispy!
  function playWaterJet(side, pitchMul, jetLv, forceBypassThrottle, channelKey, pressureRatio) {
    var c = readyCtx();
    if (!c) return;
    var nowMs = nowMsClock();
    var chan = channelKey || side || 'left';
    var prevMs = lastJetMsByChan[chan] || 0;
    if (!forceBypassThrottle && nowMs - prevMs < 32) return;
    lastJetMsByChan[chan] = nowMs;

    var pm = pitchMul || 1.0;
    var pr = (typeof pressureRatio === 'number' && isFinite(pressureRatio)) ? pressureRatio : 1.0;
    var lvBoost = (1 + (jetLv || 0) * 0.04) * (0.9 + 0.18 * pr);
    if (activeVoices < MAX_VOICES - HIGH_PRIO_RESERVE) {
      var t0 = c.currentTime;
      var src = c.createBufferSource();
      src.buffer = getNoiseBuffer(c);
      var flt = c.createBiquadFilter();
      flt.type = 'bandpass';
      var baseHz = (side === 'left' || side === 'p2_left') ? 420 : 510;
      if (side === 'p2_left' || side === 'p2_right') baseHz *= 1.16;
      flt.frequency.setValueAtTime(baseHz * pm, t0);
      flt.frequency.exponentialRampToValueAtTime(1280 * pm * lvBoost, t0 + 0.09);
      flt.Q.value = 2.4;
      var g = c.createGain();
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(Math.min(0.20, 0.13 + 0.04 * pr), t0 + 0.005);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.115);
      if (trackVoice(src, [src, flt, g])) {
        src.connect(flt);
        flt.connect(g);
        g.connect(masterOut || c.destination);
        src.start(t0, 0, 0.13);
      }
    }
    var toneLo = (side === 'left' ? 290 : (side === 'right' ? 340 : (side === 'p2_left' ? 380 : 430))) * pm;
    var toneHi = (side === 'left' ? 640 : (side === 'right' ? 720 : (side === 'p2_left' ? 790 : 860))) * pm * lvBoost;
    playTone(toneLo, toneHi, 0.075, 'sine', 0.095, 0.012, true);
  }

  function previewTone(pitchMul, isPentatonic, isAudition) {
    if (isAudition) beginTemporaryAudition(680);
    else ensureCtx();
    var p = pitchMul || 1.0;
    playWaterJet('right', p, 2, true, 'preview', 1.0);
    if (isPentatonic) {
      playTone(523.25 * p, 526 * p, 0.20, 'triangle', 0.14, 0.03);
      playTone(659.25 * p, 662 * p, 0.22, 'sine', 0.12, 0.08);
      playTone(783.99 * p, 788 * p, 0.26, 'triangle', 0.11, 0.13);
      playTone(1046.5 * p, 1052 * p, 0.30, 'sine', 0.10, 0.18);
    } else {
      playTone(587.33 * p, 698.46 * p, 0.14, 'triangle', 0.13, 0.04);
      playTone(880.0 * p, 932.33 * p, 0.16, 'sine', 0.10, 0.08);
    }
  }

  function playRingHook(ringCount, isGold, isCombo, ringPitchMul, forcePentatonic, isAudition) {
    if (isAudition) beginTemporaryAudition(620);
    else ensureCtx();
    var pm = ringPitchMul || 1.0;
    var usePenta = forcePentatonic || scaleMode === 'pentatonic';
    if (usePenta) {
      var idx = Math.max(0, Math.min(PENTA_HOOK_SCALE.length - 1, (ringCount - 1) % PENTA_HOOK_SCALE.length));
      var baseP = PENTA_HOOK_SCALE[idx] * pm;
      playTone(baseP, baseP * 1.005, 0.20, 'triangle', 0.17, 0);
      playTone(baseP * 1.5, baseP * 1.505, 0.24, 'sine', 0.11, 0.045);
      if (isGold || isCombo) {
        playTone(baseP * 2.0, baseP * 2.01, 0.30, 'sine', 0.13, 0.09);
      }
      return;
    }
    var base = 523.25 * Math.pow(1.055, Math.min(10, ringCount)) * pm;
    playTone(base, base * 1.10, 0.13, 'triangle', 0.17, 0);
    playTone(base * 1.5, base * 1.52, 0.16, 'sine', 0.12, 0.045);
    if (isGold || isCombo) {
      playTone(base * 2.0, base * 2.04, 0.22, 'sine', 0.14, 0.09);
    }
  }

  function playLanternBless() {
    ensureCtx();
    playTone(783.99, 788, 0.18, 'triangle', 0.14, 0);
    playTone(1046.5, 1052, 0.22, 'sine', 0.13, 0.055);
    playTone(1318.5, 1325, 0.28, 'sine', 0.11, 0.11);
  }

  function playSabotageWave() {
    var c = readyCtx();
    if (!c) return;
    if (activeVoices < MAX_VOICES - 2) {
      var t0 = c.currentTime;
      var src = c.createBufferSource();
      src.buffer = getNoiseBuffer(c);
      var flt = c.createBiquadFilter();
      flt.type = 'bandpass';
      flt.frequency.setValueAtTime(220, t0);
      flt.frequency.exponentialRampToValueAtTime(1600, t0 + 0.14);
      flt.Q.value = 1.6;
      var g = c.createGain();
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(0.24, t0 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.16);
      if (trackVoice(src, [src, flt, g])) {
        src.connect(flt);
        flt.connect(g);
        g.connect(masterOut || c.destination);
        src.start(t0, 0, 0.16);
      }
    }
    playTone(220, 660, 0.18, 'sawtooth', 0.09, 0);
    playTone(540, 260, 0.20, 'triangle', 0.12, 0.07);
  }

  function playSoapPop() {
    ensureCtx();
    playTone(460, 1180, 0.065, 'sine', 0.13, 0);
  }

  function playRingSteal() {
    ensureCtx();
    playTone(680, 340, 0.11, 'triangle', 0.16, 0);
    playTone(420, 960, 0.14, 'sine', 0.14, 0.07);
  }

  function playFanfare(cleared) {
    ensureCtx();
    cancelPending();
    var notes = cleared
      ? (scaleMode === 'pentatonic' ? [523.25, 659.25, 783.99, 880.00, 1046.50, 1318.51] : [523.25, 659.25, 783.99, 1046.5, 1318.5])
      : [440, 392, 349.23];
    for (var i = 0; i < notes.length; i++) {
      playTone(notes[i], notes[i] * 1.01, 0.24, 'triangle', 0.15, i * 0.075);
    }
  }

  function playUpgrade() {
    ensureCtx();
    playTone(440, 587.33, 0.11, 'triangle', 0.14, 0);
    playTone(659.25, 880, 0.16, 'sine', 0.14, 0.07);
    playTone(1046.5, 1174.66, 0.22, 'sine', 0.12, 0.14);
  }

  function playUiTick() {
    ensureCtx();
    playTone(720, 960, 0.042, 'sine', 0.08, 0);
  }

  function setMuted(flag) {
    muted = !!flag;
    auditionUntilMs = 0;
    if (auditionSuspendTimer) {
      clearTimeout(auditionSuspendTimer);
      auditionSuspendTimer = null;
    }
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(MUTE_STORAGE_KEY, muted ? '1' : '0');
      }
    } catch (e) {}
    if (muted) {
      cancelPending();
      stopBgmLoop();
      fadeAndSuspend(65);
    } else {
      var c = ensureCtx();
      if (c && masterGain && c.state !== 'closed') {
        try {
          var t = c.currentTime;
          masterGain.gain.cancelScheduledValues(t);
          masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), t);
          masterGain.gain.linearRampToValueAtTime(0.88, t + 0.025);
        } catch (e) {}
      }
      startBgmLoop();
    }
  }

  function suspendQuietly() {
    auditionUntilMs = 0;
    if (auditionSuspendTimer) {
      clearTimeout(auditionSuspendTimer);
      auditionSuspendTimer = null;
    }
    cancelPending();
    stopBgmLoop();
    if (ctx && ctx.state === 'running') {
      fadeAndSuspend(65);
    }
  }

  function isMuteTarget(target) {
    var el = target;
    while (el && el !== document) {
      if (el.id === 'muteBtn') return true;
      el = el.parentNode;
    }
    return false;
  }

  function onGesture(ev) {
    if (muted || (typeof document !== 'undefined' && document.hidden) || (ev && isMuteTarget(ev.target))) return;
    ensureCtx();
  }

  if (typeof window !== 'undefined' && window.addEventListener) {
    window.addEventListener('pointerdown', onGesture, true);
    window.addEventListener('touchstart', onGesture, true);
    window.addEventListener('pageshow', function () {
      if (!muted && !(typeof document !== 'undefined' && document.hidden)) ensureCtx();
    });
    window.addEventListener('pagehide', suspendQuietly);
  }
  if (typeof document !== 'undefined' && document.addEventListener) {
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) suspendQuietly();
      else if (!muted) ensureCtx();
    });
  }

  return {
    unlock: ensureCtx,
    isMuted: function () { return muted; },
    setMuted: setMuted,
    setScaleMode: setScaleMode,
    cancelPending: cancelPending,
    suspend: suspendQuietly,
    playWaterJet: playWaterJet,
    previewTone: previewTone,
    playRingHook: playRingHook,
    playLanternBless: playLanternBless,
    playSabotageWave: playSabotageWave,
    playSoapPop: playSoapPop,
    playRingSteal: playRingSteal,
    playFanfare: playFanfare,
    playUpgrade: playUpgrade,
    playUiTick: playUiTick
  };
})();
