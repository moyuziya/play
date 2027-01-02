/* Studio WebAudio ASMR Slicing & Adaptive Kitchen Ambient Engine v5.0
 * - iOS 65ms pre-schedule lookahead for BGM & multi-note arpeggios; 10ms interactive + 5ms attack ramp
 * - Smooth fade-out suspend & fade-in resume guarded against rapid toggle races
 * - Safe localStorage mute persistence (split5050_muted_v1)
 * - 3 theme BGM scales (bakery, izakaya, soap), adaptive tension, cloche, surge, forge & tiered blade timbres
 * - Pure Chrome 61+ ES5, zero Han chars
 */
window.SplitSFX = (function () {
  'use strict';

  var MUTE_KEY = 'split5050_muted_v1';
  var isIOS = (typeof navigator !== 'undefined') && (
    /iP(hone|ad|od)/i.test(navigator.userAgent || '') ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  );
  var SCHED_LOOKAHEAD = isIOS ? 0.065 : 0.015;
  var INTERACTIVE_LOOKAHEAD = 0.010;
  var ATTACK_RAMP = 0.005;
  var MASTER_PEAK = 0.88;

  var ctx = null;
  var masterOut = null;
  var masterGain = null;
  var noiseCache = null;
  var muted = loadSavedMute();
  var primed = false;
  var activeVoices = 0;
  var MAX_VOICES = 20;
  var pendingTimers = [];
  var muteSuspendTimer = null;
  var bgmTimer = null;
  var bgmStep = 0;
  var suspendSeq = 0;
  var currentTheme = 'bakery';
  var tensionLevel = 0;

  var THEME_BGM = {
    bakery: {
      notes: [261.63, 329.63, 392.00, 493.88, 440.00, 392.00, 329.63, 293.66],
      wave: 'sine',
      bassWave: 'triangle',
      lpf: 1250,
      dur: 0.56,
      peak: 0.026,
      bassEvery: 3,
      interval: 860
    },
    izakaya: {
      notes: [293.66, 329.63, 349.23, 440.00, 466.16, 440.00, 349.23, 329.63],
      wave: 'triangle',
      bassWave: 'sine',
      lpf: 980,
      dur: 0.48,
      peak: 0.024,
      bassEvery: 4,
      interval: 920
    },
    soap: {
      notes: [523.25, 659.25, 783.99, 987.77, 1046.50, 783.99, 659.25, 587.33],
      wave: 'sine',
      bassWave: 'sine',
      lpf: 2400,
      dur: 0.62,
      peak: 0.019,
      bassEvery: 4,
      interval: 880
    }
  };

  function loadSavedMute() {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        return window.localStorage.getItem(MUTE_KEY) === '1';
      }
    } catch (e) {}
    return false;
  }

  function saveMute(flag) {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(MUTE_KEY, flag ? '1' : '0');
      }
    } catch (e) {}
  }

  function safePromise(p) {
    if (p && typeof p.catch === 'function') p.catch(function () {});
  }

  function getThemeCfg() {
    return THEME_BGM[currentTheme] || THEME_BGM.bakery;
  }

  function getBgmIntervalMs() {
    var base = getThemeCfg().interval;
    var factor = 1 - Math.min(1, Math.max(0, tensionLevel)) * 0.42;
    return Math.max(420, Math.round(base * factor));
  }

  function ensureGraph() {
    if (ctx && ctx.state !== 'closed') return ctx;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try {
      ctx = new AC();
      masterGain = ctx.createGain();
      masterGain.gain.value = muted ? 0.0001 : MASTER_PEAK;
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

  function rampMasterTo(c, targetVal, durSec) {
    if (!masterGain || !c || c.state === 'closed') return;
    try {
      var now = c.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
      masterGain.gain.linearRampToValueAtTime(Math.max(0.0001, targetVal), now + (durSec || 0.04));
    } catch (e) {}
  }

  function clearPendingSuspend() {
    suspendSeq += 1;
    if (muteSuspendTimer) {
      clearTimeout(muteSuspendTimer);
      muteSuspendTimer = null;
    }
  }

  function tickBgm() {
    if (muted || (typeof document !== 'undefined' && document.hidden)) return;
    if (!ctx || ctx.state !== 'running' || activeVoices >= MAX_VOICES - 4) return;
    var cfg = getThemeCfg();
    var freq = cfg.notes[bgmStep % cfg.notes.length];
    var step = bgmStep;
    bgmStep++;
    var durScale = 1 - tensionLevel * 0.25;
    playOscScheduled(freq, freq * (currentTheme === 'soap' ? 1.001 : 1.003), cfg.dur * durScale, cfg.wave, cfg.peak, SCHED_LOOKAHEAD, cfg.lpf);
    if (currentTheme === 'soap' && step % 2 === 0) {
      playOscScheduled(freq * 1.5, freq * 1.5, 0.36 * durScale, 'sine', 0.009, SCHED_LOOKAHEAD + 0.015, 3200);
    }
    if (step % cfg.bassEvery === 0) {
      var bassFreq = currentTheme === 'soap' ? freq * 0.25 : freq * 0.5;
      playOscScheduled(bassFreq, bassFreq, 0.72 * durScale, cfg.bassWave, 0.02 + tensionLevel * 0.012, SCHED_LOOKAHEAD + 0.02, 640);
    }
    if (tensionLevel >= 0.5 && step % 2 === 1) {
      playOscScheduled(112, 66, 0.14, 'triangle', 0.026 * tensionLevel, SCHED_LOOKAHEAD, 380);
    }
  }

  function startBgmLoop() {
    if (bgmTimer || muted || (typeof document !== 'undefined' && document.hidden)) return;
    bgmTimer = setInterval(tickBgm, getBgmIntervalMs());
  }

  function stopBgmLoop() {
    if (bgmTimer) {
      clearInterval(bgmTimer);
      bgmTimer = null;
    }
  }

  function restartBgmLoop() {
    if (bgmTimer) {
      stopBgmLoop();
      startBgmLoop();
    }
  }

  function resumeNow() {
    if (muted || (typeof document !== 'undefined' && document.hidden)) return null;
    clearPendingSuspend();
    var c = ensureGraph();
    if (!c) return null;
    if (c.state === 'suspended' || c.state === 'interrupted') {
      try {
        var rp = c.resume();
        if (rp && typeof rp.then === 'function') {
          rp.then(function () {
            if (!muted && !(typeof document !== 'undefined' && document.hidden) && c.state === 'running') {
              primeOnce(c);
              rampMasterTo(c, MASTER_PEAK, 0.04);
              startBgmLoop();
            }
          }).catch(function () {});
        }
      } catch (e) {}
    } else if (c.state === 'running') {
      primeOnce(c);
      if (masterGain && masterGain.gain.value < MASTER_PEAK - 0.04) {
        rampMasterTo(c, MASTER_PEAK, 0.04);
      }
      startBgmLoop();
    }
    return c;
  }

  function ensureCtx() {
    return resumeNow();
  }

  function readyCtx() {
    if (muted || (typeof document !== 'undefined' && document.hidden)) return null;
    var c = ensureCtx();
    if (!c || c.state !== 'running') return null;
    return c;
  }

  function getNoiseBuffer(c) {
    if (noiseCache && noiseCache.sampleRate === c.sampleRate) return noiseCache;
    var len = Math.max(1, Math.floor(c.sampleRate * 0.35));
    var buf = c.createBuffer(1, len, c.sampleRate);
    var data = buf.getChannelData(0);
    for (var i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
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

  function scheduleTimer(fn, ms) {
    var id = setTimeout(function () {
      for (var i = 0; i < pendingTimers.length; i++) {
        if (pendingTimers[i] === id) { pendingTimers.splice(i, 1); break; }
      }
      if (!muted && !(typeof document !== 'undefined' && document.hidden)) fn();
    }, ms);
    pendingTimers.push(id);
  }

  function cancelPending() {
    for (var i = 0; i < pendingTimers.length; i++) clearTimeout(pendingTimers[i]);
    pendingTimers = [];
  }

  function playOscInternal(freq, freqEnd, dur, type, gainPeak, startOffset, lpfFreq) {
    var c = readyCtx();
    if (!c || activeVoices >= MAX_VOICES) return;
    var t0 = c.currentTime + Math.max(0.004, startOffset || INTERACTIVE_LOOKAHEAD);
    var osc = c.createOscillator();
    var g = c.createGain();
    var nodes = [osc, g];
    if (!trackVoice(osc, nodes)) return;
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(Math.max(30, freq), t0);
    if (freqEnd) osc.frequency.exponentialRampToValueAtTime(Math.max(30, freqEnd), t0 + dur);
    var atk = Math.min(ATTACK_RAMP, dur * 0.25);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(gainPeak || 0.13, t0 + atk);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + Math.max(atk + 0.005, dur));
    if (lpfFreq) {
      var flt = c.createBiquadFilter();
      flt.type = 'lowpass';
      flt.frequency.value = lpfFreq;
      nodes.push(flt);
      osc.connect(flt);
      flt.connect(g);
    } else {
      osc.connect(g);
    }
    g.connect(masterOut || c.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.025);
  }

  function playOsc(freq, freqEnd, dur, type, gainPeak, delay, lpfFreq) {
    playOscInternal(freq, freqEnd, dur, type, gainPeak, INTERACTIVE_LOOKAHEAD + (delay || 0), lpfFreq);
  }

  function playOscScheduled(freq, freqEnd, dur, type, gainPeak, offset, lpfFreq) {
    playOscInternal(freq, freqEnd, dur, type, gainPeak, offset, lpfFreq);
  }

  function playNoiseBurst(dur, fStart, fEnd, qVal, gainPeak, delay) {
    var c = readyCtx();
    if (!c || activeVoices >= MAX_VOICES) return;
    var t0 = c.currentTime + INTERACTIVE_LOOKAHEAD + (delay || 0);
    var src = c.createBufferSource();
    src.buffer = getNoiseBuffer(c);
    var bp = c.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(Math.max(80, fStart), t0);
    if (fEnd) bp.frequency.exponentialRampToValueAtTime(Math.max(80, fEnd), t0 + dur * 0.85);
    bp.Q.value = qVal || 2.0;
    var g = c.createGain();
    var atk = Math.min(ATTACK_RAMP, dur * 0.25);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(gainPeak || 0.18, t0 + atk);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + Math.max(atk + 0.005, dur));
    if (!trackVoice(src, [src, bp, g])) return;
    src.connect(bp);
    bp.connect(g);
    g.connect(masterOut || c.destination);
    src.start(t0, 0, Math.min(dur + 0.025, src.buffer.duration));
  }

  function playSlice(theme, roundIdx, bladePitch) {
    ensureCtx();
    var bp = bladePitch || 1.0;
    var pitchMul = (1 + (roundIdx || 0) * 0.03) * bp;
    playNoiseBurst(0.12, 1600 * pitchMul, 5400 * pitchMul, 2.5, 0.18, 0);
    // Richer blade tier timbral differentiation
    if (bp >= 1.15) {
      // Ceramic / Gilded / Heirloom: crystalline ring
      playOsc(2180 * bp, 1340 * bp, 0.11, 'sine', 0.065, 0.006);
      playOsc(3120 * bp, 2240 * bp, 0.075, 'triangle', 0.032, 0.01);
    } else if (bp >= 1.04) {
      // Damascus / Jade / Celestial: dual-harmonic forged sing
      playOsc(1680 * bp, 1040 * bp, 0.095, 'triangle', 0.055, 0.008);
      playOsc(2420 * bp, 1780 * bp, 0.06, 'sine', 0.028, 0.014);
    } else if (bp <= 0.95) {
      // Obsidian / Meteorite: deep resonant sub-edge
      playOsc(118 * bp, 46, 0.14, 'triangle', 0.18, 0.018, 420);
      playNoiseBurst(0.13, 960 * bp, 320 * bp, 1.8, 0.12, 0.012);
    }
    if (theme === 'soap') {
      for (var k = 0; k < 6; k++) {
        playOsc((1420 + k * 210 + Math.random() * 180) * pitchMul, (1120 + k * 140) * pitchMul, 0.028, 'triangle', 0.095, 0.016 + k * 0.014);
      }
    } else if (theme === 'izakaya') {
      playOsc(168 * bp, 58, 0.11, 'sine', 0.22, 0.032);
    } else {
      playNoiseBurst(0.14, 1280 * pitchMul, 620 * pitchMul, 1.4, 0.2, 0.02);
      playOsc(134 * bp, 52, 0.11, 'triangle', 0.2, 0.036);
    }
  }

  function auditionBlade(bladePitch) {
    ensureCtx();
    var p = bladePitch || 1.0;
    playNoiseBurst(0.11, 1800 * p, 5800 * p, 2.8, 0.16, 0);
    playOsc(1480 * p, 920 * p, 0.095, 'triangle', 0.09, 0.014);
    if (p >= 1.15) playOsc(2640 * p, 1860 * p, 0.085, 'sine', 0.05, 0.02);
    else if (p <= 0.95) playOsc(124 * p, 52, 0.12, 'triangle', 0.17, 0.02);
    playOsc(210 * p, 72, 0.09, 'sine', 0.16, 0.032);
  }

  function playVerdict(quality, isSurgical) {
    cancelPending();
    if (muted) return;
    scheduleTimer(function () {
      if (isSurgical) {
        var crit = [587.33, 739.99, 880.0, 1174.66, 1479.98];
        for (var j = 0; j < crit.length; j++) {
          playOscScheduled(crit[j], crit[j] * 1.006, 0.34, 'triangle', 0.14, SCHED_LOOKAHEAD + j * 0.048);
        }
      } else if (quality === 'perfect') {
        var notes = [587.33, 739.99, 880.0, 1174.66];
        for (var i = 0; i < notes.length; i++) {
          playOscScheduled(notes[i], notes[i] * 1.004, 0.26, 'sine', 0.13, SCHED_LOOKAHEAD + i * 0.052);
        }
      } else if (quality === 'close') {
        playOscScheduled(523.25, 523.25, 0.11, 'triangle', 0.12, SCHED_LOOKAHEAD);
        playOscScheduled(659.25, 659.25, 0.18, 'triangle', 0.12, SCHED_LOOKAHEAD + 0.08);
      } else {
        playOscScheduled(320, 175, 0.26, 'sawtooth', 0.1, SCHED_LOOKAHEAD, 820);
      }
    }, 135);
  }

  function playCloche(isOpen) {
    ensureCtx();
    if (isOpen) {
      playNoiseBurst(0.16, 920, 3600, 3.2, 0.11, 0);
      playOsc(740, 1320, 0.22, 'sine', 0.09, 0.012);
      playOsc(1480, 1975, 0.16, 'triangle', 0.045, 0.028);
    } else {
      playNoiseBurst(0.14, 2400, 680, 2.4, 0.12, 0);
      playOsc(620, 240, 0.24, 'triangle', 0.12, 0.01);
      playOsc(118, 54, 0.12, 'sine', 0.19, 0.055);
    }
  }

  function playSurge() {
    ensureCtx();
    playNoiseBurst(0.12, 1200, 4800, 2.2, 0.16, 0);
    playOscScheduled(392.00, 783.99, 0.22, 'sawtooth', 0.085, SCHED_LOOKAHEAD, 1800);
    playOscScheduled(587.33, 1174.66, 0.24, 'triangle', 0.095, SCHED_LOOKAHEAD + 0.045, 2400);
  }

  function playForge() {
    ensureCtx();
    // Crisp blacksmith anvil chime + warm hammer thud + ascending shimmer
    playOsc(146, 62, 0.12, 'triangle', 0.22, 0);
    playNoiseBurst(0.08, 2800, 5600, 3.5, 0.15, 0.005);
    playOscScheduled(1046.50, 1042.00, 0.44, 'sine', 0.12, SCHED_LOOKAHEAD, 3600);
    playOscScheduled(1567.98, 1558.00, 0.36, 'triangle', 0.075, SCHED_LOOKAHEAD + 0.015, 4200);
    playOscScheduled(2349.32, 2320.00, 0.28, 'sine', 0.05, SCHED_LOOKAHEAD + 0.055, 5000);
  }

  function playBlindTick(isClose) {
    ensureCtx();
    if (isClose) playOsc(420, 180, 0.12, 'triangle', 0.16, 0);
    else playOsc(880, 660, 0.04, 'sine', 0.07, 0);
  }

  function playWhiff() {
    ensureCtx();
    playOsc(155, 75, 0.09, 'sine', 0.18, 0);
  }

  function playStamp() {
    ensureCtx();
    playOsc(160, 58, 0.14, 'triangle', 0.24, 0);
    playNoiseBurst(0.06, 900, 420, 1.8, 0.14, 0.01);
  }

  function playUiTick() {
    ensureCtx();
    playOsc(760, 620, 0.035, 'sine', 0.07, 0);
  }

  function setTheme(themeId) {
    var next = (themeId && THEME_BGM[themeId]) ? themeId : 'bakery';
    if (next === currentTheme) return;
    currentTheme = next;
    bgmStep = 0;
    restartBgmLoop();
  }

  function setTension(level) {
    var v = typeof level === 'boolean' ? (level ? 0.75 : 0) : Number(level);
    if (isNaN(v)) v = 0;
    v = Math.max(0, Math.min(1, v));
    if (Math.abs(v - tensionLevel) < 0.05) return;
    tensionLevel = v;
    restartBgmLoop();
  }

  function suspendNow() {
    cancelPending();
    stopBgmLoop();
    clearPendingSuspend();
    var token = suspendSeq;
    if (ctx && ctx.state === 'running' && masterGain) {
      rampMasterTo(ctx, 0.0001, 0.035);
      muteSuspendTimer = setTimeout(function () {
        if (token !== suspendSeq) return;
        if (ctx && ctx.state === 'running') {
          try { safePromise(ctx.suspend()); } catch (e) {}
        }
      }, 45);
    } else if (ctx && ctx.state === 'running') {
      try { safePromise(ctx.suspend()); } catch (e) {}
    }
  }

  function setMuted(flag) {
    muted = !!flag;
    saveMute(muted);
    if (muted) {
      cancelPending();
      stopBgmLoop();
      clearPendingSuspend();
      var token = suspendSeq;
      if (ctx && ctx.state !== 'closed' && masterGain) {
        rampMasterTo(ctx, 0.0001, 0.035);
      }
      muteSuspendTimer = setTimeout(function () {
        if (token !== suspendSeq) return;
        if (muted && ctx && ctx.state === 'running') {
          try { safePromise(ctx.suspend()); } catch (e) {}
        }
      }, 45);
    } else {
      resumeNow();
    }
  }

  function toggleMute() {
    setMuted(!muted);
    return muted;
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
      if (!muted && !(typeof document !== 'undefined' && document.hidden)) resumeNow();
    });
    window.addEventListener('pagehide', suspendNow);
  }
  if (typeof document !== 'undefined' && document.addEventListener) {
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) suspendNow();
      else if (!muted) resumeNow();
    });
  }

  return {
    unlock: ensureCtx,
    resume: resumeNow,
    suspend: suspendNow,
    playSlice: playSlice,
    auditionBlade: auditionBlade,
    playVerdict: playVerdict,
    playCloche: playCloche,
    playSurge: playSurge,
    playForge: playForge,
    playBlindTick: playBlindTick,
    playWhiff: playWhiff,
    playStamp: playStamp,
    playUiTick: playUiTick,
    setTheme: setTheme,
    setTension: setTension,
    cancelPending: cancelPending,
    setMuted: setMuted,
    toggleMute: toggleMute,
    isMuted: function () { return muted; }
  };
})();
