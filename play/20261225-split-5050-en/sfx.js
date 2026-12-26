/* Studio WebAudio ASMR Slicing & Cozy Kitchen Ambient Engine v4.3
 * - Recovers cleanly from BOTH 'suspended' AND 'interrupted' on mobile full-screen transition!
 * - Capture-phase #muteBtn exemption, document.hidden guard, smooth 25ms unmute ramp, zero-leak blade audition
 */
window.SplitSFX = (function () {
  'use strict';

  var ctx = null;
  var masterOut = null;
  var masterGain = null;
  var noiseCache = null;
  var muted = false;
  var primed = false;
  var activeVoices = 0;
  var MAX_VOICES = 20;
  var pendingTimers = [];
  var muteSuspendTimer = null;
  var bgmTimer = null;
  var bgmStep = 0;

  // Cozy warm kitchen pentatonic Rhodes/marimba arpeggio (gentle, non-fatiguing)
  var BGM_NOTES = [261.63, 329.63, 392.00, 493.88, 440.00, 392.00, 329.63, 293.66];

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
      masterGain.gain.value = muted ? 0.0001 : 0.88;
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
      if (!ctx || ctx.state !== 'running' || activeVoices >= MAX_VOICES - 4) return;
      var freq = BGM_NOTES[bgmStep % BGM_NOTES.length];
      bgmStep++;
      // Play soft warm marimba chord note every 900ms
      playOsc(freq, freq * 1.002, 0.55, 'sine', 0.028, 0, 1200);
      if (bgmStep % 4 === 1) {
        playOsc(freq * 0.5, freq * 0.5, 0.85, 'triangle', 0.022, 0.02, 680);
      }
    }, 900);
  }

  function stopBgmLoop() {
    if (bgmTimer) {
      clearInterval(bgmTimer);
      bgmTimer = null;
    }
  }

  function ensureCtx() {
    if (muted || (typeof document !== 'undefined' && document.hidden)) return null;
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
          rp.then(function () { primeOnce(c); startBgmLoop(); }).catch(function () {});
        }
      } catch (e) {}
    } else if (c.state === 'running') {
      primeOnce(c);
      startBgmLoop();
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

  function readyCtx() {
    var c = ensureCtx();
    if (!c || c.state === 'closed') return null;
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

  function playOsc(freq, freqEnd, dur, type, gainPeak, delay, lpfFreq) {
    var c = readyCtx();
    if (!c || activeVoices >= MAX_VOICES) return;
    var t0 = c.currentTime + (delay || 0);
    var osc = c.createOscillator();
    var g = c.createGain();
    var nodes = [osc, g];
    if (!trackVoice(osc, nodes)) return;
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    if (freqEnd) osc.frequency.exponentialRampToValueAtTime(Math.max(30, freqEnd), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(gainPeak || 0.13, t0 + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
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
    osc.stop(t0 + dur + 0.02);
  }

  function playNoiseBurst(dur, fStart, fEnd, qVal, gainPeak, delay) {
    var c = readyCtx();
    if (!c || activeVoices >= MAX_VOICES) return;
    var t0 = c.currentTime + (delay || 0);
    var src = c.createBufferSource();
    src.buffer = getNoiseBuffer(c);
    var bp = c.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(fStart, t0);
    if (fEnd) bp.frequency.exponentialRampToValueAtTime(Math.max(80, fEnd), t0 + dur * 0.85);
    bp.Q.value = qVal || 2.0;
    var g = c.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(gainPeak || 0.18, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    if (!trackVoice(src, [src, bp, g])) return;
    src.connect(bp);
    bp.connect(g);
    g.connect(masterOut || c.destination);
    src.start(t0, 0, Math.min(dur + 0.02, src.buffer.duration));
  }

  function playSlice(theme, roundIdx, bladePitch) {
    ensureCtx();
    var pitchMul = (1 + (roundIdx || 0) * 0.03) * (bladePitch || 1.0);
    playNoiseBurst(0.12, 1600 * pitchMul, 5400 * pitchMul, 2.5, 0.18, 0);
    if (bladePitch && bladePitch > 1.08) {
      playOsc(1960 * bladePitch, 1180 * bladePitch, 0.08, 'sine', 0.06, 0.008);
    }
    if (theme === 'soap') {
      for (var k = 0; k < 6; k++) {
        playOsc((1420 + k * 210 + Math.random() * 180) * pitchMul, (1120 + k * 140) * pitchMul, 0.026, 'triangle', 0.1, 0.016 + k * 0.014);
      }
    } else if (theme === 'izakaya') {
      playOsc(168 * (bladePitch || 1), 58, 0.11, 'sine', 0.22, 0.032);
    } else {
      playNoiseBurst(0.14, 1280 * pitchMul, 620 * pitchMul, 1.4, 0.2, 0.02);
      playOsc(134 * (bladePitch || 1), 52, 0.11, 'triangle', 0.2, 0.036);
    }
  }

  function auditionBlade(bladePitch) {
    ensureCtx();
    var p = bladePitch || 1.0;
    playNoiseBurst(0.11, 1800 * p, 5800 * p, 2.8, 0.16, 0);
    playOsc(1480 * p, 920 * p, 0.09, 'triangle', 0.09, 0.015);
    playOsc(210 * p, 72, 0.09, 'sine', 0.16, 0.032);
  }

  function playVerdict(quality, isSurgical) {
    cancelPending();
    if (muted) return;
    scheduleTimer(function () {
      if (isSurgical) {
        var crit = [587.33, 739.99, 880.0, 1174.66, 1479.98];
        for (var j = 0; j < crit.length; j++) {
          playOsc(crit[j], crit[j] * 1.006, 0.34, 'triangle', 0.14, j * 0.048);
        }
      } else if (quality === 'perfect') {
        var notes = [587.33, 739.99, 880.0, 1174.66];
        for (var i = 0; i < notes.length; i++) {
          playOsc(notes[i], notes[i] * 1.004, 0.26, 'sine', 0.13, i * 0.052);
        }
      } else if (quality === 'close') {
        playOsc(523.25, 523.25, 0.11, 'triangle', 0.12, 0);
        playOsc(659.25, 659.25, 0.18, 'triangle', 0.12, 0.08);
      } else {
        playOsc(320, 175, 0.26, 'sawtooth', 0.1, 0, 820);
      }
    }, 135);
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

  function setMuted(flag) {
    muted = !!flag;
    if (muteSuspendTimer) {
      clearTimeout(muteSuspendTimer);
      muteSuspendTimer = null;
    }
    if (muted) {
      cancelPending();
      stopBgmLoop();
      if (ctx && ctx.state !== 'closed' && masterGain) {
        try {
          var now = ctx.currentTime;
          masterGain.gain.cancelScheduledValues(now);
          masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
          masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.045);
        } catch (e) {}
      }
      muteSuspendTimer = setTimeout(function () {
        if (muted && ctx && ctx.state === 'running') {
          try { safePromise(ctx.suspend()); } catch (e) {}
        }
      }, 55);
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

  function suspendNow() {
    cancelPending();
    stopBgmLoop();
    if (muteSuspendTimer) {
      clearTimeout(muteSuspendTimer);
      muteSuspendTimer = null;
    }
    if (ctx && ctx.state === 'running') {
      try { safePromise(ctx.suspend()); } catch (e) {}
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
    window.addEventListener('pagehide', suspendNow);
  }
  if (typeof document !== 'undefined' && document.addEventListener) {
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) suspendNow();
      else if (!muted) ensureCtx();
    });
  }

  return {
    unlock: ensureCtx,
    playSlice: playSlice,
    auditionBlade: auditionBlade,
    playVerdict: playVerdict,
    playBlindTick: playBlindTick,
    playWhiff: playWhiff,
    playStamp: playStamp,
    playUiTick: playUiTick,
    cancelPending: cancelPending,
    suspend: suspendNow,
    setMuted: setMuted,
    isMuted: function () { return muted; }
  };
})();
