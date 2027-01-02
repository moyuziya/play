(function (global) {
  'use strict';

  // Custom Lab Acoustics: 12 Mechanical Switches x 3 Plate Materials (FR4 / Brass / PC) = 36 Acoustic Combos
  // Split Key-Down (bottom-out) & Key-Up (top-out rebound) physics, big-key stabilizer thock,
  // subtle combo harmonic lift, DynamicsCompressor limiter, MAX_VOICES cap, zero external audio.
  var SWITCH_PROFILES = [
    { id: '01', key: 'pebble',   bodyHz: 155, bodyQ: 3.4, clickHz: 2150, clickGain: 0.22, noiseHz: 1600, noiseQ: 2.2, thockGain: 0.44, decay: 0.055, dblClick: false, pingHz: 0 },
    { id: '02', key: 'red_abs',  bodyHz: 215, bodyQ: 2.8, clickHz: 2900, clickGain: 0.24, noiseHz: 2600, noiseQ: 1.8, thockGain: 0.36, decay: 0.045, dblClick: false, pingHz: 0 },
    { id: '03', key: 'blk_pbt',  bodyHz: 132, bodyQ: 3.8, clickHz: 1750, clickGain: 0.16, noiseHz: 1300, noiseQ: 2.6, thockGain: 0.46, decay: 0.062, dblClick: false, pingHz: 0 },
    { id: '04', key: 'brn_pbt',  bodyHz: 178, bodyQ: 3.0, clickHz: 2600, clickGain: 0.28, noiseHz: 2200, noiseQ: 2.4, thockGain: 0.38, decay: 0.050, dblClick: false, pingHz: 0 },
    { id: '05', key: 'blu_clk',  bodyHz: 235, bodyQ: 2.4, clickHz: 4400, clickGain: 0.40, noiseHz: 4200, noiseQ: 3.2, thockGain: 0.28, decay: 0.042, dblClick: true,  pingHz: 0 },
    { id: '06', key: 'crys_pur', bodyHz: 258, bodyQ: 4.2, clickHz: 3350, clickGain: 0.26, noiseHz: 2950, noiseQ: 2.9, thockGain: 0.40, decay: 0.052, dblClick: false, pingHz: 0 },
    { id: '07', key: 'ec_dome',  bodyHz: 118, bodyQ: 4.5, clickHz: 1250, clickGain: 0.12, noiseHz: 950,  noiseQ: 3.0, thockGain: 0.48, decay: 0.068, dblClick: false, pingHz: 0 },
    { id: '08', key: 'stab_big', bodyHz: 140, bodyQ: 4.8, clickHz: 1850, clickGain: 0.20, noiseHz: 1450, noiseQ: 2.5, thockGain: 0.50, decay: 0.072, dblClick: false, pingHz: 0 },
    { id: '09', key: 'tac_pop',  bodyHz: 196, bodyQ: 4.4, clickHz: 2480, clickGain: 0.34, noiseHz: 2050, noiseQ: 3.4, thockGain: 0.46, decay: 0.056, dblClick: true,  pingHz: 0 },
    { id: '10', key: 'vel_crm',  bodyHz: 126, bodyQ: 5.0, clickHz: 1520, clickGain: 0.15, noiseHz: 1180, noiseQ: 2.8, thockGain: 0.52, decay: 0.070, dblClick: false, pingHz: 0 },
    { id: '11', key: 'vin_spr',  bodyHz: 205, bodyQ: 3.2, clickHz: 4850, clickGain: 0.42, noiseHz: 3900, noiseQ: 3.6, thockGain: 0.34, decay: 0.050, dblClick: true,  pingHz: 1620 },
    { id: '12', key: 'cer_rain', bodyHz: 310, bodyQ: 5.2, clickHz: 3680, clickGain: 0.30, noiseHz: 2700, noiseQ: 4.0, thockGain: 0.44, decay: 0.060, dblClick: false, pingHz: 920 }
  ];

  // Acoustic modifiers for 3 custom keyboard plate materials
  var PLATE_MODS = {
    fr4:   { bodyMul: 1.00, clickMul: 1.00, noiseMul: 1.00, decayMul: 1.00, thockMul: 1.00, snapMul: 1.00, upMul: 1.00, ringHz: 0 },
    brass: { bodyMul: 1.14, clickMul: 1.24, noiseMul: 1.28, decayMul: 0.86, thockMul: 0.94, snapMul: 1.24, upMul: 1.18, ringHz: 2850 },
    pc:    { bodyMul: 0.84, clickMul: 0.78, noiseMul: 0.72, decayMul: 1.20, thockMul: 1.16, snapMul: 0.76, upMul: 0.82, ringHz: 0 }
  };

  var MAX_VOICES = 24;
  var activeVoices = 0;
  var ctx = null;
  var masterGain = null;
  var limiter = null;
  var noiseBuf = null;
  var primed = false;
  var muted = false;
  var currentIdx = 0;
  var currentPlate = 'fr4';
  var muteSuspendTimer = null;
  var resumeInFlight = false;
  var suspendedQueuedCount = 0;

  function safePromise(p) {
    if (p && typeof p.catch === 'function') p.catch(function () {});
  }

  function ensureGraph() {
    if (!ctx) {
      var AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return null;
      try { ctx = new AC(); } catch (e) { return null; }
      masterGain = ctx.createGain();
      masterGain.gain.value = muted ? 0.0001 : 0.9;
      if (typeof ctx.createDynamicsCompressor === 'function') {
        limiter = ctx.createDynamicsCompressor();
        limiter.threshold.value = -10;
        limiter.knee.value = 12;
        limiter.ratio.value = 8;
        limiter.attack.value = 0.002;
        limiter.release.value = 0.08;
        masterGain.connect(limiter);
        limiter.connect(ctx.destination);
      } else {
        masterGain.connect(ctx.destination);
      }
      var len = Math.floor(ctx.sampleRate * 0.08);
      noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
      var ch = noiseBuf.getChannelData(0);
      for (var i = 0; i < len; i++) {
        ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.012));
      }
    }
    return ctx;
  }

  function primeOnce(ac) {
    if (primed || !ac || ac.state !== 'running') return;
    try {
      var b = ac.createBuffer(1, 1, ac.sampleRate);
      var s = ac.createBufferSource();
      s.buffer = b;
      s.connect(masterGain);
      s.onended = function () { try { s.disconnect(); } catch (e) {} };
      s.start(0);
      primed = true;
    } catch (e) {}
  }

  function ensureActiveCtx() {
    if (muted || (typeof document !== 'undefined' && document.hidden)) return null;
    var ac = ensureGraph();
    if (!ac) return null;
    if (muteSuspendTimer) {
      clearTimeout(muteSuspendTimer);
      muteSuspendTimer = null;
    }
    if (ac.state === 'suspended' || ac.state === 'interrupted') {
      if (!resumeInFlight) {
        resumeInFlight = true;
        try {
          var rp = ac.resume();
          if (rp && typeof rp.then === 'function') {
            rp.then(function () {
              resumeInFlight = false;
              suspendedQueuedCount = 0;
              primeOnce(ac);
            }).catch(function () {
              resumeInFlight = false;
            });
          } else {
            resumeInFlight = false;
          }
        } catch (e) {
          resumeInFlight = false;
        }
      }
      // Allow at most 1 voice to schedule during initial iOS/Safari unlock so first tap plays,
      // while blocking burst pileup at t=0 if AudioContext stays suspended!
      if (suspendedQueuedCount >= 1) return null;
      suspendedQueuedCount += 1;
    } else if (ac.state === 'running') {
      resumeInFlight = false;
      suspendedQueuedCount = 0;
      primeOnce(ac);
    }
    if (masterGain && ac.state !== 'closed' && masterGain.gain.value < 0.05) {
      try {
        masterGain.gain.cancelScheduledValues(ac.currentTime);
        masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), ac.currentTime);
        masterGain.gain.linearRampToValueAtTime(0.9, ac.currentTime + 0.025);
      } catch (e) {}
    }
    return ac;
  }

  function hasOwn(obj, key) {
    return !!(obj && typeof key === 'string' && Object.prototype.hasOwnProperty.call(obj, key));
  }

  function safeStart(sourceNode, when, stopAt, nodesToDisconnect) {
    var cleaned = false;
    sourceNode.onended = function () {
      if (cleaned) return;
      cleaned = true;
      activeVoices = Math.max(0, activeVoices - 1);
      for (var i = 0; i < nodesToDisconnect.length; i++) {
        try { nodesToDisconnect[i].disconnect(); } catch (e) {}
      }
    };
    try {
      activeVoices++;
      sourceNode.start(when);
      sourceNode.stop(stopAt);
    } catch (e) {
      if (!cleaned) {
        cleaned = true;
        activeVoices = Math.max(0, activeVoices - 1);
        for (var j = 0; j < nodesToDisconnect.length; j++) {
          try { nodesToDisconnect[j].disconnect(); } catch (err) {}
        }
      }
    }
  }

  function getPlateMod() {
    return hasOwn(PLATE_MODS, currentPlate) ? PLATE_MODS[currentPlate] : PLATE_MODS.fr4;
  }

  function scheduleDownAt(ac, p, pm, when, pitchJitter, isLargeKey, combo) {
    if (!ac || activeVoices >= MAX_VOICES) return;
    var comboBoost = (typeof combo === 'number' && combo >= 3) ? Math.min(0.08, (combo - 2) * 0.015) : 0;
    var j = 1 + ((pitchJitter || 0) * 0.055) + ((Math.random() - 0.5) * 0.028) + comboBoost;
    var bigMul = isLargeKey ? 0.80 : 1.0;
    var decay = p.decay * pm.decayMul * (isLargeKey ? 1.18 : 1.0);

    // Layer 1: Sculpted PBT/Ceramic housing bottom-out thock
    var osc = ac.createOscillator();
    var bodyFilt = ac.createBiquadFilter();
    var bodyGain = ac.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(p.bodyHz * pm.bodyMul * 1.65 * j * bigMul, when);
    osc.frequency.exponentialRampToValueAtTime(Math.max(44, p.bodyHz * pm.bodyMul * 0.52 * j * bigMul), when + decay);
    bodyFilt.type = 'lowpass';
    bodyFilt.frequency.setValueAtTime(p.bodyHz * pm.bodyMul * (2.6 + p.bodyQ * 0.35), when);
    bodyFilt.Q.setValueAtTime(Math.min(6.5, p.bodyQ * 0.62), when);
    bodyGain.gain.setValueAtTime(0.0008, when);
    bodyGain.gain.linearRampToValueAtTime(Math.min(0.62, p.thockGain * pm.thockMul * (isLargeKey ? 1.15 : 1.0)), when + 0.003);
    bodyGain.gain.exponentialRampToValueAtTime(0.0008, when + decay + 0.016);
    osc.connect(bodyFilt);
    bodyFilt.connect(bodyGain);
    bodyGain.connect(masterGain);
    safeStart(osc, when, when + decay + 0.026, [osc, bodyFilt, bodyGain]);

    // Layer 1B: Dedicated stabilizer cavity boom for large keys (Backspace/Shift)
    if (isLargeKey && activeVoices < MAX_VOICES) {
      var stabOsc = ac.createOscillator();
      var stabGain = ac.createGain();
      stabOsc.type = 'sine';
      stabOsc.frequency.setValueAtTime(108 * pm.bodyMul, when);
      stabOsc.frequency.exponentialRampToValueAtTime(58, when + 0.068);
      stabGain.gain.setValueAtTime(0.0008, when);
      stabGain.gain.linearRampToValueAtTime(0.20 * pm.thockMul, when + 0.004);
      stabGain.gain.exponentialRampToValueAtTime(0.0008, when + 0.072);
      stabOsc.connect(stabGain);
      stabGain.connect(masterGain);
      safeStart(stabOsc, when, when + 0.08, [stabOsc, stabGain]);
    }

    // Layer 2: Filtered tactile stem impact noise burst
    if (noiseBuf && activeVoices < MAX_VOICES) {
      var src = ac.createBufferSource();
      src.buffer = noiseBuf;
      var filt = ac.createBiquadFilter();
      filt.type = 'bandpass';
      filt.frequency.setValueAtTime(p.noiseHz * pm.noiseMul * j * bigMul, when);
      filt.Q.setValueAtTime(p.noiseQ, when);
      var nGain = ac.createGain();
      nGain.gain.setValueAtTime(0.0008, when);
      nGain.gain.linearRampToValueAtTime(Math.min(0.55, p.clickGain * 1.22 * pm.snapMul), when + 0.002);
      nGain.gain.exponentialRampToValueAtTime(0.0008, when + 0.032);
      src.connect(filt);
      filt.connect(nGain);
      nGain.connect(masterGain);
      safeStart(src, when, when + 0.04, [src, filt, nGain]);
    }

    // Layer 3: Crisp click-jacket snap + optional Brass plate harmonic ping
    if (activeVoices < MAX_VOICES) {
      var snap = ac.createOscillator();
      var snapGain = ac.createGain();
      snap.type = p.dblClick ? 'square' : 'sine';
      snap.frequency.setValueAtTime(p.clickHz * pm.clickMul * j, when);
      snap.frequency.exponentialRampToValueAtTime(p.clickHz * pm.clickMul * 0.42 * j, when + 0.014);
      snapGain.gain.setValueAtTime(0.0008, when);
      snapGain.gain.linearRampToValueAtTime(Math.min(0.32, p.clickGain * 0.38 * pm.snapMul), when + 0.002);
      snapGain.gain.exponentialRampToValueAtTime(0.0008, when + 0.016);
      snap.connect(snapGain);
      snapGain.connect(masterGain);
      safeStart(snap, when, when + 0.02, [snap, snapGain]);
    }

    // Layer 3B: Switch spring/ceramic ping OR Brass plate shimmer OR Combo sparkle
    var extraPingHz = p.pingHz || pm.ringHz || (comboBoost > 0 ? (p.bodyHz * 4.2) : 0);
    if (extraPingHz > 0 && activeVoices < MAX_VOICES) {
      var pingOsc = ac.createOscillator();
      var pingGain = ac.createGain();
      pingOsc.type = 'sine';
      pingOsc.frequency.setValueAtTime(extraPingHz * j, when + 0.006);
      pingGain.gain.setValueAtTime(0.0001, when + 0.006);
      var pingVol = p.pingHz ? 0.085 : (pm.ringHz ? 0.045 : 0.032);
      var pingDur = p.pingHz ? 0.072 : 0.038;
      pingGain.gain.linearRampToValueAtTime(pingVol, when + 0.010);
      pingGain.gain.exponentialRampToValueAtTime(0.0008, when + 0.010 + pingDur);
      pingOsc.connect(pingGain);
      pingGain.connect(masterGain);
      safeStart(pingOsc, when + 0.006, when + 0.016 + pingDur, [pingOsc, pingGain]);
    }
  }

  function scheduleUpAt(ac, p, pm, when, pitchJitter, isLargeKey, holdMs) {
    if (!ac || activeVoices >= MAX_VOICES) return;
    var j = 1 + ((pitchJitter || 0) * 0.05) + ((Math.random() - 0.5) * 0.025);
    var bigMul = isLargeKey ? 0.86 : 1.0;
    var slowHold = (typeof holdMs === 'number' && holdMs > 120) ? 1.15 : 1.0;

    // Layer 4: Authentic top-out housing cap rebound click
    var upOsc = ac.createOscillator();
    var upGain = ac.createGain();
    upOsc.type = p.dblClick ? 'triangle' : 'sine';
    var upFreq = (p.dblClick ? p.clickHz * 1.12 : p.bodyHz * 2.55) * pm.upMul * j * bigMul;
    upOsc.frequency.setValueAtTime(upFreq, when);
    upOsc.frequency.exponentialRampToValueAtTime(Math.max(120, upFreq * 0.58), when + 0.020);
    upGain.gain.setValueAtTime(0.0001, when);
    upGain.gain.linearRampToValueAtTime(Math.min(0.14, (p.dblClick ? 0.11 : 0.065) * pm.upMul * slowHold), when + 0.002);
    upGain.gain.exponentialRampToValueAtTime(0.0008, when + 0.022);
    upOsc.connect(upGain);
    upGain.connect(masterGain);
    safeStart(upOsc, when, when + 0.028, [upOsc, upGain]);

    // Subtle stem top-out tick noise
    if (noiseBuf && activeVoices < MAX_VOICES) {
      var src = ac.createBufferSource();
      src.buffer = noiseBuf;
      var filt = ac.createBiquadFilter();
      filt.type = 'highpass';
      filt.frequency.setValueAtTime(2200 * pm.upMul, when);
      var ng = ac.createGain();
      ng.gain.setValueAtTime(0.0001, when);
      ng.gain.linearRampToValueAtTime(0.055 * pm.snapMul, when + 0.0015);
      ng.gain.exponentialRampToValueAtTime(0.0008, when + 0.014);
      src.connect(filt);
      filt.connect(ng);
      ng.connect(masterGain);
      safeStart(src, when, when + 0.018, [src, filt, ng]);
    }
  }

  function playKeyDown(colNorm, isLargeKey, combo) {
    var ac = ensureActiveCtx();
    if (!ac) return;
    var p = SWITCH_PROFILES[currentIdx] || SWITCH_PROFILES[0];
    var pm = getPlateMod();
    var jitter = (typeof colNorm === 'number') ? (colNorm - 0.5) * 1.6 : (Math.random() - 0.5);
    scheduleDownAt(ac, p, pm, ac.currentTime, jitter, !!isLargeKey, combo || 0);
  }

  function playKeyUp(colNorm, isLargeKey, holdMs) {
    var ac = ensureActiveCtx();
    if (!ac) return;
    var p = SWITCH_PROFILES[currentIdx] || SWITCH_PROFILES[0];
    var pm = getPlateMod();
    var jitter = (typeof colNorm === 'number') ? (colNorm - 0.5) * 1.5 : (Math.random() - 0.5);
    scheduleUpAt(ac, p, pm, ac.currentTime, jitter, !!isLargeKey, holdMs || 60);
  }

  function playKey(colNorm, isLargeKey, combo) {
    var ac = ensureActiveCtx();
    if (!ac) return;
    var p = SWITCH_PROFILES[currentIdx] || SWITCH_PROFILES[0];
    var pm = getPlateMod();
    var jitter = (typeof colNorm === 'number') ? (colNorm - 0.5) * 1.6 : (Math.random() - 0.5);
    var t0 = ac.currentTime;
    scheduleDownAt(ac, p, pm, t0, jitter, !!isLargeKey, combo || 0);
    scheduleUpAt(ac, p, pm, t0 + 0.040, jitter, !!isLargeKey, 40);
  }

  function previewSwitch(idx) {
    var safeIdx = Math.max(0, Math.min(SWITCH_PROFILES.length - 1, idx));
    var ac = ensureActiveCtx();
    if (!ac) return;
    var p = SWITCH_PROFILES[safeIdx] || SWITCH_PROFILES[0];
    var pm = getPlateMod();
    var t0 = ac.currentTime + 0.005;
    scheduleDownAt(ac, p, pm, t0, -0.35, false, 0);
    scheduleUpAt(ac, p, pm, t0 + 0.042, -0.35, false, 42);
    scheduleDownAt(ac, p, pm, t0 + 0.105, 0.25, false, 0);
    scheduleUpAt(ac, p, pm, t0 + 0.147, 0.25, false, 42);
    scheduleDownAt(ac, p, pm, t0 + 0.215, -0.10, true, 0);
    scheduleUpAt(ac, p, pm, t0 + 0.262, -0.10, true, 47);
  }

  function playReveal(tier) {
    var ac = ensureActiveCtx();
    if (!ac) return;
    var now = ac.currentTime;
    var seq = tier === 'perfect' ? [523.25, 659.25, 783.99, 1046.5]
            : tier === 'good'    ? [440, 554.37, 659.25]
            : tier === 'win'     ? [523.25, 659.25, 783.99, 987.77, 1046.5]
            : [311.13, 277.18, 220];
    for (var i = 0; i < seq.length; i++) {
      if (activeVoices >= MAX_VOICES) break;
      var t = now + i * 0.060;
      var o = ac.createOscillator();
      var g = ac.createGain();
      o.type = tier === 'bad' ? 'sawtooth' : 'triangle';
      o.frequency.setValueAtTime(seq[i], t);
      g.gain.setValueAtTime(0.0008, t);
      g.gain.linearRampToValueAtTime(tier === 'bad' ? 0.075 : 0.13, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0008, t + 0.22);
      o.connect(g);
      g.connect(masterGain);
      safeStart(o, t, t + 0.24, [o, g]);
    }
  }

  function playSkill(kind) {
    var ac = ensureActiveCtx();
    if (!ac || activeVoices >= MAX_VOICES - 2) return;
    var now = ac.currentTime;
    var seq = kind === 'attack' ? [880, 620, 1240]
      : (kind === 'shield' ? [523, 784, 1046]
      : (kind === 'blocked' ? [660, 990]
      : [587, 880]));
    var type = kind === 'attack' ? 'sawtooth' : 'triangle';
    var peak = kind === 'attack' ? 0.085 : 0.11;
    for (var i = 0; i < seq.length; i++) {
      if (activeVoices >= MAX_VOICES) break;
      var t = now + i * 0.052;
      var o = ac.createOscillator();
      var g = ac.createGain();
      o.type = type;
      o.frequency.setValueAtTime(seq[i], t);
      g.gain.setValueAtTime(0.0008, t);
      g.gain.linearRampToValueAtTime(peak, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0008, t + 0.18);
      o.connect(g);
      g.connect(masterGain);
      safeStart(o, t, t + 0.20, [o, g]);
    }
  }

  function setMuted(flag) {
    muted = !!flag;
    if (muteSuspendTimer) {
      clearTimeout(muteSuspendTimer);
      muteSuspendTimer = null;
    }
    if (!ctx || ctx.state === 'closed') return;
    var now = ctx.currentTime;
    if (muted) {
      if (masterGain) {
        try {
          masterGain.gain.cancelScheduledValues(now);
          masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
          masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.048);
        } catch (e) {}
      }
      muteSuspendTimer = setTimeout(function () {
        if (muted && ctx && ctx.state === 'running') {
          try { safePromise(ctx.suspend()); } catch (e) {}
        }
      }, 55);
    } else {
      var ac = ensureActiveCtx();
      if (ac && masterGain && ac.state !== 'closed') {
        try {
          var t = ac.currentTime;
          masterGain.gain.cancelScheduledValues(t);
          masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), t);
          masterGain.gain.linearRampToValueAtTime(0.9, t + 0.025);
        } catch (e) {}
      }
    }
  }

  function suspendNow() {
    if (muteSuspendTimer) {
      clearTimeout(muteSuspendTimer);
      muteSuspendTimer = null;
    }
    resumeInFlight = false;
    suspendedQueuedCount = 0;
    if (ctx && ctx.state === 'running') {
      try { safePromise(ctx.suspend()); } catch (e) {}
    }
  }

  function isMuteTarget(target) {
    var el = target;
    while (el && el !== document) {
      if (el.id === 'btn-mute' || el.id === 'btn-modal-mute' || el.id === 'btn-land-mute' || el.id === 'btn-duel-mute') return true;
      el = el.parentNode;
    }
    return false;
  }

  function onFirstGesture(ev) {
    if (muted || (typeof document !== 'undefined' && document.hidden) || (ev && isMuteTarget(ev.target))) return;
    ensureActiveCtx();
  }
  if (typeof global.addEventListener === 'function') {
    global.addEventListener('pointerdown', onFirstGesture, true);
    global.addEventListener('touchstart', onFirstGesture, true);
    global.addEventListener('keydown', onFirstGesture, true);
  }

  global.BLIND_SFX = {
    profiles: SWITCH_PROFILES,
    plates: PLATE_MODS,
    playKey: playKey,
    playKeyDown: playKeyDown,
    playKeyUp: playKeyUp,
    previewSwitch: previewSwitch,
    playReveal: playReveal,
    playSkill: playSkill,
    setProfile: function (idx) {
      currentIdx = Math.max(0, Math.min(SWITCH_PROFILES.length - 1, idx));
    },
    getProfile: function () { return currentIdx; },
    setPlate: function (plateId) {
      currentPlate = hasOwn(PLATE_MODS, plateId) ? plateId : 'fr4';
    },
    getPlate: function () { return currentPlate; },
    setMuted: setMuted,
    isMuted: function () { return muted; },
    suspend: suspendNow
  };
})(window);
