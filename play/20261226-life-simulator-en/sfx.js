/* Defy Fate: 3 Draws to Legend - Procedural Guqin & Fate-Card Audio Engine (Pure ES5)
 * - DynamicsCompressorNode master limiter, MAX_VOICES = 20, strict onended disconnect
 * - Strict mute lock: muted ctx never re-resumes on subsequent taps; bgmTimer stops cleanly on mute/hide/pagehide
 * - iOS 65ms lookahead scheduling + smooth release fade-out to eliminate pops/clicks
 */
(function (global) {
  'use strict';

  var AudioCtx = global.AudioContext || global.webkitAudioContext;
  var isIos = !!(global.navigator && /iPad|iPhone|iPod/.test(global.navigator.userAgent || ''));
  var LOOKAHEAD = isIos ? 0.065 : 0.012;
  var ctx = null;
  var masterGain = null;
  var compNode = null;
  var noiseBuf = null;
  var muted = false;
  var primed = false;
  var activeVoices = 0;
  var MAX_VOICES = 20;
  var bgmTimer = null;
  var bgmStep = 0;
  var bgmWanted = false;
  var muteSuspendTimer = null;

  var BGM_NOTES = [
    261.63, 329.63, 392.00, 493.88, 523.25, 392.00, 329.63, 293.66,
    220.00, 261.63, 329.63, 440.00, 392.00, 329.63, 293.66, 246.94,
    174.61, 220.00, 261.63, 349.23, 329.63, 261.63, 220.00, 196.00,
    196.00, 246.94, 293.66, 392.00, 440.00, 392.00, 329.63, 293.66
  ];

  function buildNoiseBuffer(c) {
    var len = Math.floor(c.sampleRate * 0.25);
    var buf = c.createBuffer(1, len, c.sampleRate);
    var data = buf.getChannelData(0);
    for (var i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.35));
    }
    return buf;
  }

  function primeOnce() {
    if (primed || muted || !ctx || ctx.state !== 'running') return;
    primed = true;
    try {
      var sb = ctx.createBuffer(1, 1, ctx.sampleRate);
      var ss = ctx.createBufferSource();
      ss.buffer = sb;
      ss.connect(ctx.destination);
      ss.start(0);
      ss.onended = function () { try { ss.disconnect(); } catch (e) {} };
    } catch (e) {}
  }

  function ensureCtx() {
    if (muted || !AudioCtx || (global.document && global.document.hidden)) return null;
    if (!ctx) {
      try {
        ctx = new AudioCtx();
        masterGain = ctx.createGain();
        masterGain.gain.value = 0.78;
        if (typeof ctx.createDynamicsCompressor === 'function') {
          compNode = ctx.createDynamicsCompressor();
          compNode.threshold.value = -14;
          compNode.knee.value = 18;
          compNode.ratio.value = 6;
          compNode.attack.value = 0.004;
          compNode.release.value = 0.14;
          masterGain.connect(compNode);
          compNode.connect(ctx.destination);
        } else {
          masterGain.connect(ctx.destination);
        }
        noiseBuf = buildNoiseBuffer(ctx);
      } catch (e) {
        ctx = null;
        return null;
      }
    }
    if (ctx.state === 'suspended' || ctx.state === 'interrupted') {
      try {
        var rp = ctx.resume();
        if (rp && typeof rp.then === 'function') {
          rp.then(primeOnce).catch(function () {});
        }
      } catch (e2) {}
    } else if (ctx.state === 'running') {
      primeOnce();
    }
    return ctx;
  }

  function bindClean(src, nodes) {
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
  }

  function playTone(freq, delay, dur, type, vol, lpFreq) {
    if (muted || activeVoices >= MAX_VOICES) return;
    var c = ensureCtx();
    if (!c || !masterGain) return;
    var safeDur = Math.max(0.05, dur || 0.14);
    var t0 = c.currentTime + LOOKAHEAD + Math.max(0, delay || 0);
    var osc = c.createOscillator();
    var gain = c.createGain();
    var nodes = [osc, gain];
    osc.type = type || 'triangle';
    osc.frequency.setValueAtTime(freq, t0);

    if (lpFreq && typeof c.createBiquadFilter === 'function') {
      var filt = c.createBiquadFilter();
      filt.type = 'lowpass';
      filt.frequency.setValueAtTime(lpFreq, t0);
      osc.connect(filt);
      filt.connect(gain);
      nodes.push(filt);
    } else {
      osc.connect(gain);
    }
    gain.connect(masterGain);

    var peak = Math.max(0.002, Math.min(0.45, vol || 0.14));
    var attack = Math.min(0.014, safeDur * 0.2);
    var releaseStart = t0 + Math.max(attack + 0.01, safeDur * 0.72);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(peak, t0 + attack);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0005, peak * 0.22), releaseStart);
    gain.gain.linearRampToValueAtTime(0.0001, t0 + safeDur + 0.025);

    bindClean(osc, nodes);
    osc.start(t0);
    osc.stop(t0 + safeDur + 0.04);
  }

  function playParchmentFlick(vol) {
    if (muted || activeVoices >= MAX_VOICES) return;
    var c = ensureCtx();
    if (!c || !masterGain || !noiseBuf) return;
    var t0 = c.currentTime + LOOKAHEAD;
    var src = c.createBufferSource();
    src.buffer = noiseBuf;
    var bp = c.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(2100 + Math.random() * 500, t0);
    bp.Q.value = 1.6;
    var g = c.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(vol || 0.14, t0 + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0005, t0 + 0.072);
    g.gain.linearRampToValueAtTime(0.0001, t0 + 0.095);
    src.connect(bp);
    bp.connect(g);
    g.connect(masterGain);
    bindClean(src, [src, bp, g]);
    src.start(t0);
    src.stop(t0 + 0.11);
  }

  function playCardFlip() {
    playParchmentFlick(0.15);
    playTone(587.33 * (0.98 + Math.random() * 0.04), 0.01, 0.14, 'triangle', 0.08, 2200);
  }

  function playTalentPick(rarity) {
    playParchmentFlick(0.12);
    if (rarity === 'ssr') {
      playTone(523.25, 0.00, 0.42, 'triangle', 0.16, 3600);
      playTone(659.25, 0.05, 0.44, 'triangle', 0.15, 3600);
      playTone(783.99, 0.10, 0.50, 'sine', 0.16, 4200);
      playTone(1046.50, 0.16, 0.62, 'sine', 0.14, 4800);
    } else if (rarity === 'epic') {
      playTone(440.00, 0.00, 0.30, 'triangle', 0.14, 2800);
      playTone(554.37, 0.05, 0.34, 'triangle', 0.13, 3200);
      playTone(659.25, 0.11, 0.40, 'sine', 0.13, 3600);
    } else if (rarity === 'rare') {
      playTone(392.00, 0.00, 0.24, 'triangle', 0.12, 2400);
      playTone(523.25, 0.05, 0.28, 'sine', 0.11, 2800);
    } else {
      playTone(349.23, 0.00, 0.16, 'triangle', 0.10, 2000);
    }
  }

  function playPointTick(up) {
    var f = up ? 660 : 440;
    playTone(f * (0.98 + Math.random() * 0.04), 0, 0.07, 'sine', 0.09, 2400);
  }

  function playYearTick(milestone) {
    if (milestone) {
      playTone(523.25, 0, 0.26, 'sine', 0.09, 2600);
      playTone(783.99, 0.05, 0.30, 'sine', 0.08, 3000);
    } else {
      var scale = [392.0, 440.0, 523.25, 587.33, 659.25];
      var f = scale[Math.floor(Math.random() * scale.length)];
      playTone(f, 0, 0.11, 'sine', 0.045, 1800);
    }
  }

  function playChoicePop() {
    playParchmentFlick(0.16);
    playTone(220.0, 0.00, 0.34, 'triangle', 0.15, 1200);
    playTone(329.63, 0.04, 0.38, 'sine', 0.12, 2200);
    playTone(493.88, 0.09, 0.42, 'sine', 0.10, 2800);
  }

  function playEventOutcome(kind) {
    if (kind === 'secret') {
      playTone(392.00, 0.00, 0.55, 'sine', 0.14, 3400);
      playTone(587.33, 0.07, 0.55, 'sine', 0.14, 3800);
      playTone(783.99, 0.14, 0.65, 'triangle', 0.14, 4200);
      playTone(1174.66, 0.22, 0.85, 'sine', 0.12, 5000);
    } else if (kind === 'epic' || kind === 'good') {
      playTone(440.00, 0.00, 0.26, 'triangle', 0.12, 2800);
      playTone(587.33, 0.06, 0.32, 'sine', 0.12, 3200);
      if (kind === 'epic') playTone(880.00, 0.13, 0.45, 'sine', 0.12, 3800);
    } else if (kind === 'bad') {
      playTone(196.00, 0.00, 0.32, 'sawtooth', 0.09, 640);
      playTone(164.81, 0.09, 0.38, 'triangle', 0.12, 520);
    } else {
      playTone(392.00, 0.00, 0.16, 'sine', 0.08, 2200);
    }
  }

  function playEndingFanfare(tier) {
    var chord = (tier === 'SSR' || tier === 'S')
      ? [261.63, 329.63, 392.00, 493.88, 523.25, 659.25]
      : (tier === 'A' || tier === 'B')
        ? [220.00, 261.63, 329.63, 392.00, 523.25]
        : [196.00, 233.08, 293.66, 392.00];
    for (var i = 0; i < chord.length; i++) {
      playTone(chord[i], i * 0.085, 0.95, i % 2 === 0 ? 'triangle' : 'sine', 0.12, 3200);
    }
  }

  function playEchoChime() {
    playParchmentFlick(0.11);
    var notes = [523.25, 659.25, 783.99, 1046.50, 1318.51];
    for (var i = 0; i < notes.length; i++) {
      playTone(notes[i], i * 0.055, 0.62, i % 2 === 0 ? 'sine' : 'triangle', 0.12, 4600);
    }
  }

  function playDuelFanfare() {
    playParchmentFlick(0.16);
    var notes = [293.66, 440.00, 587.33, 739.99, 880.00];
    for (var i = 0; i < notes.length; i++) {
      playTone(notes[i], i * 0.07, 0.78, i === 0 ? 'triangle' : 'sine', 0.13, 3800);
    }
  }

  function startBgmLoop() {
    if (muted || (global.document && global.document.hidden) || bgmTimer) return;
    bgmTimer = setInterval(function () {
      if (muted || (global.document && global.document.hidden) || !ctx || ctx.state !== 'running') return;
      var note = BGM_NOTES[bgmStep % BGM_NOTES.length];
      bgmStep += 1;
      playTone(note, 0, 0.92, 'sine', 0.030, 1600);
      if (bgmStep % 4 === 1) {
        playTone(note * 0.5, 0, 1.35, 'triangle', 0.022, 900);
      }
    }, 640);
  }

  function stopBgmLoop() {
    if (bgmTimer) {
      clearInterval(bgmTimer);
      bgmTimer = null;
    }
  }

  function startBgm() {
    bgmWanted = true;
    startBgmLoop();
  }

  function stopBgm() {
    bgmWanted = false;
    stopBgmLoop();
  }

  function setMuted(flag) {
    muted = !!flag;
    if (muteSuspendTimer) {
      clearTimeout(muteSuspendTimer);
      muteSuspendTimer = null;
    }
    if (muted) {
      stopBgmLoop();
      if (ctx && masterGain) {
        var now = ctx.currentTime;
        try {
          masterGain.gain.cancelScheduledValues(now);
          masterGain.gain.setValueAtTime(masterGain.gain.value, now);
          masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.055);
        } catch (e) {}
        muteSuspendTimer = setTimeout(function () {
          muteSuspendTimer = null;
          if (muted && ctx && ctx.state === 'running') {
            try { var sp = ctx.suspend(); if (sp && sp.catch) sp.catch(function () {}); } catch (e2) {}
          }
        }, 68);
      }
    } else {
      var c = ensureCtx();
      if (c && masterGain) {
        var now2 = c.currentTime;
        try {
          masterGain.gain.cancelScheduledValues(now2);
          masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now2);
          masterGain.gain.linearRampToValueAtTime(0.78, now2 + 0.05);
        } catch (e3) {}
      }
      if (bgmWanted) startBgmLoop();
    }
  }

  function suspend() {
    stopBgmLoop();
    if (ctx && ctx.state === 'running') {
      try { var sp = ctx.suspend(); if (sp && sp.catch) sp.catch(function () {}); } catch (e) {}
    }
  }

  function resumeIfAllowed() {
    if (muted || (global.document && global.document.hidden)) return;
    ensureCtx();
    if (bgmWanted) startBgmLoop();
  }

  function unlock() {
    if (muted) return;
    ensureCtx();
    startBgm();
  }

  function onFirstGesture(ev) {
    if (muted) return;
    if (ev && ev.target && ev.target.closest && ev.target.closest('#btn-mute')) return;
    ensureCtx();
    if (!bgmWanted) startBgm();
  }

  if (global.document) {
    global.document.addEventListener('pointerdown', onFirstGesture, true);
    global.document.addEventListener('touchstart', onFirstGesture, true);
    global.document.addEventListener('keydown', onFirstGesture, true);
    global.document.addEventListener('visibilitychange', function () {
      if (global.document.hidden) suspend();
      else resumeIfAllowed();
    });
  }
  global.addEventListener('pagehide', suspend);
  global.addEventListener('pageshow', resumeIfAllowed);

  global.LifeSFX = {
    unlock: unlock,
    setMuted: setMuted,
    isMuted: function () { return muted; },
    suspend: suspend,
    startBgm: startBgm,
    stopBgm: stopBgm,
    playCardFlip: playCardFlip,
    playTalentPick: playTalentPick,
    playPointTick: playPointTick,
    playYearTick: playYearTick,
    playChoicePop: playChoicePop,
    playEventOutcome: playEventOutcome,
    playEndingFanfare: playEndingFanfare,
    playEchoChime: playEchoChime,
    playDuelFanfare: playDuelFanfare
  };
})(window);
