/* Viral Piano Rush v8.1 - Full-Band Studio Accompaniment & True Key-Hold Sustain Engine (Pure Chrome 61+ ES5)
 * - Dual-Bus Architecture: dedicated Lead Bus + Backing Band Bus + Studio Hall Reverb + Master Limiter
 * - 6-Style Real-Time 8th-Note Backing Band (pop / phonk / guofeng / ballad / rock / waltz):
 *   Studio Drums & Percussion + Warm Root-5th Sub-Bass + Ascending Voicing Arpeggio Comping + Velvet Pad + Combo Sparkle
 * - 5 Expressive Hold-Sustain Timbres across BOTH startHeldNote() and playNote() previews
 * - iOS 12 WebKit Pop-Free Damper (rec.peak clamping), Zero-Leak stopAllVoices(), Zero Background Ghost Burst
 */
(function (global) {
  'use strict';

  var ctx = null;
  var muted = false;
  var masterGain = null;
  var leadBus = null;
  var guideBus = null;
  var backingBus = null;
  var hallSend = null;
  var limiter = null;
  var timbre = 'grand'; // 'grand' | 'musicbox' | 'synth' | 'guzheng' | 'organ'
  var pendingTimers = [];
  var muteSuspendTimer = null;
  var leadVoiceList = [];
  var guideVoiceList = [];
  var bgVoiceList = [];
  var heldVoices = {}; // midi -> { env, filter, stopOscs, startedAt, released, rec }
  var MAX_LEAD_VOICES = 14;
  var MAX_GUIDE_VOICES = 8;
  var MAX_BG_VOICES = 28;
  var guideNotesPlayed = 0;
  var previewNotesPlayed = 0;
  var previewReqId = 0;
  var primed = false;
  var hammerNoiseBuf = null;
  var snareNoiseBuf = null;
  var hatNoiseBuf = null;

  function isDocHidden() {
    return typeof document !== 'undefined' && !!document.hidden;
  }

  function safeResume(c) {
    if (!c || c.state === 'running' || c.state === 'closed' || muted || isDocHidden()) return;
    try {
      var p = c.resume();
      if (p && typeof p.then === 'function') {
        p.then(function () {
          primeIosBuffer(c);
        }, function () {});
      }
    } catch (e) {}
  }

  function primeIosBuffer(c) {
    if (primed || !c || c.state !== 'running') return;
    primed = true;
    try {
      var buf = c.createBuffer(1, 1, 22050);
      var src = c.createBufferSource();
      src.buffer = buf;
      src.connect(c.destination);
      src.start(0);
    } catch (e) {}
  }

  function buildNoiseBuffers(c) {
    if (!c) return;
    try {
      if (!hammerNoiseBuf) {
        var hLen = Math.floor(c.sampleRate * 0.032);
        var hb = c.createBuffer(1, hLen, c.sampleRate);
        var hc = hb.getChannelData(0);
        for (var i = 0; i < hLen; i++) {
          hc[i] = (Math.random() * 2 - 1) * Math.exp(-i / (hLen * 0.24));
        }
        hammerNoiseBuf = hb;
      }
      if (!snareNoiseBuf) {
        var sLen = Math.floor(c.sampleRate * 0.16);
        var sb = c.createBuffer(1, sLen, c.sampleRate);
        var sc = sb.getChannelData(0);
        for (var j = 0; j < sLen; j++) {
          sc[j] = (Math.random() * 2 - 1) * Math.exp(-j / (sLen * 0.28));
        }
        snareNoiseBuf = sb;
      }
      if (!hatNoiseBuf) {
        var tLen = Math.floor(c.sampleRate * 0.065);
        var tb = c.createBuffer(1, tLen, c.sampleRate);
        var tc = tb.getChannelData(0);
        for (var k = 0; k < tLen; k++) {
          tc[k] = (Math.random() * 2 - 1) * Math.exp(-k / (tLen * 0.22));
        }
        hatNoiseBuf = tb;
      }
    } catch (e) {}
  }

  function setupHallReverb(c, targetNode) {
    try {
      var send = c.createGain();
      send.gain.value = 0.25;
      var d1 = c.createDelay(0.5);
      var d2 = c.createDelay(0.5);
      d1.delayTime.value = 0.088;
      d2.delayTime.value = 0.157;
      var lp1 = c.createBiquadFilter();
      var lp2 = c.createBiquadFilter();
      lp1.type = 'lowpass';
      lp1.frequency.value = 2400;
      lp2.type = 'lowpass';
      lp2.frequency.value = 1850;
      var fb1 = c.createGain();
      var fb2 = c.createGain();
      fb1.gain.value = 0.22;
      fb2.gain.value = 0.19;
      var wetOut = c.createGain();
      wetOut.gain.value = 0.56;

      send.connect(d1);
      d1.connect(lp1);
      lp1.connect(fb1);
      fb1.connect(d2);

      send.connect(d2);
      d2.connect(lp2);
      lp2.connect(fb2);
      fb2.connect(d1);

      // True stereo dual-tap routing via ChannelMergerNode(2) with graceful mono fallback
      if (typeof c.createChannelMerger === 'function') {
        var merger = c.createChannelMerger(2);
        lp1.connect(merger, 0, 0);
        lp2.connect(merger, 0, 1);
        merger.connect(wetOut);
      } else {
        lp1.connect(wetOut);
        lp2.connect(wetOut);
      }

      wetOut.connect(targetNode);
      return send;
    } catch (e) {
      return null;
    }
  }

  function ensureCtx() {
    if (muted || isDocHidden()) return null;
    if (!ctx) {
      var AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      masterGain = ctx.createGain();
      masterGain.gain.value = 0.84;

      if (typeof ctx.createDynamicsCompressor === 'function') {
        limiter = ctx.createDynamicsCompressor();
        limiter.threshold.value = -9;
        limiter.knee.value = 10;
        limiter.ratio.value = 6;
        limiter.attack.value = 0.004;
        limiter.release.value = 0.13;
        masterGain.connect(limiter);
        limiter.connect(ctx.destination);
      } else {
        masterGain.connect(ctx.destination);
      }

      hallSend = setupHallReverb(ctx, masterGain);

      leadBus = ctx.createGain();
      leadBus.gain.value = 0.98;
      leadBus.connect(masterGain);
      if (hallSend) {
        var leadHall = ctx.createGain();
        leadHall.gain.value = 0.24;
        leadBus.connect(leadHall);
        leadHall.connect(hallSend);
      }

      guideBus = ctx.createGain();
      guideBus.gain.value = 0.94;
      guideBus.connect(masterGain);
      if (hallSend) {
        var guideHall = ctx.createGain();
        guideHall.gain.value = 0.30;
        guideBus.connect(guideHall);
        guideHall.connect(hallSend);
      }

      backingBus = ctx.createGain();
      backingBus.gain.value = 0.72;
      backingBus.connect(masterGain);
      if (hallSend) {
        var bgHall = ctx.createGain();
        bgHall.gain.value = 0.26;
        backingBus.connect(bgHall);
        bgHall.connect(hallSend);
      }

      buildNoiseBuffers(ctx);
    }
    safeResume(ctx);
    primeIosBuffer(ctx);
    return ctx;
  }

  function cancelPending() {
    previewReqId += 1;
    for (var i = 0; i < pendingTimers.length; i++) {
      clearTimeout(pendingTimers[i]);
    }
    pendingTimers = [];
  }

  function scheduleTimer(fn, delayMs) {
    var id = setTimeout(function () {
      for (var i = pendingTimers.length - 1; i >= 0; i--) {
        if (pendingTimers[i] === id) {
          pendingTimers.splice(i, 1);
          break;
        }
      }
      fn();
    }, delayMs);
    pendingTimers.push(id);
    return id;
  }

  function cancelTimer(id) {
    if (!id) return;
    clearTimeout(id);
    for (var i = pendingTimers.length - 1; i >= 0; i--) {
      if (pendingTimers[i] === id) {
        pendingTimers.splice(i, 1);
        break;
      }
    }
  }

  function removeVoiceRecord(rec) {
    var list = rec.pool === 'guide' ? guideVoiceList : (rec.isLead ? leadVoiceList : bgVoiceList);
    for (var k = list.length - 1; k >= 0; k--) {
      if (list[k] === rec) {
        list.splice(k, 1);
        break;
      }
    }
    if (rec.capTimer) {
      cancelTimer(rec.capTimer);
      rec.capTimer = null;
    }
    if (rec.midi !== undefined && heldVoices[rec.midi] && heldVoices[rec.midi].rec === rec) {
      delete heldVoices[rec.midi];
    }
  }

  function disconnectVoiceNodes(rec) {
    if (rec.disconnected) return;
    rec.disconnected = true;
    for (var i = 0; i < rec.nodes.length; i++) {
      try { rec.nodes[i].disconnect(); } catch (e) {}
    }
  }

  // Strictly pop-free iOS 12+ damper (rec.peak clamped so g.value never spikes to 1.0!) + single-stop safety
  function stopVoiceGracefully(rec, dampStart, dampTail, immediateDisconnect) {
    if (!ctx) {
      removeVoiceRecord(rec);
      disconnectVoiceNodes(rec);
      return;
    }
    var now = ctx.currentTime;
    var startT = Math.max(now, dampStart || now);
    var tail = dampTail || 0.12;
    if (rec.capTimer) {
      cancelTimer(rec.capTimer);
      rec.capTimer = null;
    }

    if (immediateDisconnect) {
      try {
        if (rec.env && rec.env.gain) {
          rec.env.gain.cancelScheduledValues(now);
          rec.env.gain.setValueAtTime(0.0001, now);
        }
      } catch (e) {}
      if (!rec.stopped) {
        rec.stopped = true;
        for (var k = 0; k < rec.stopOscs.length; k++) {
          try { rec.stopOscs[k].stop(now + 0.005); } catch (e) {}
        }
      }
      removeVoiceRecord(rec);
      disconnectVoiceNodes(rec);
      return;
    }

    try {
      if (rec.env && rec.env.gain) {
        var g = rec.env.gain;
        if (typeof g.cancelAndHoldAtTime === 'function') {
          g.cancelAndHoldAtTime(startT);
        } else {
          var capPeak = typeof rec.peak === 'number' && rec.peak > 0 ? rec.peak : 0.22;
          var curVal = Math.min(capPeak, Math.max(0.0005, g.value || 0.08));
          g.cancelScheduledValues(startT);
          g.setValueAtTime(curVal, startT);
        }
        g.setTargetAtTime(0.0001, startT, tail * 0.24);
      }
    } catch (e) {}

    if (rec.hasFixedStop) {
      removeVoiceRecord(rec);
      scheduleTimer(function () { disconnectVoiceNodes(rec); }, Math.ceil((startT - now + tail + 0.05) * 1000));
      return;
    }

    if (!rec.stopped) {
      rec.stopped = true;
      var stopAt = startT + tail + 0.04;
      for (var i = 0; i < rec.stopOscs.length; i++) {
        try { rec.stopOscs[i].stop(stopAt); } catch (e) {}
      }
    }
  }

  function playSoftDamperClick(c, when) {
    if (!hammerNoiseBuf || !leadBus || bgVoiceList.length >= MAX_BG_VOICES - 2) return;
    try {
      var src = c.createBufferSource();
      var filt = c.createBiquadFilter();
      var g = c.createGain();
      g.gain.value = 0.0001;
      src.buffer = hammerNoiseBuf;
      filt.type = 'lowpass';
      filt.frequency.setValueAtTime(520, when);
      g.gain.setValueAtTime(0.015, when);
      g.gain.exponentialRampToValueAtTime(0.0004, when + 0.025);
      src.connect(filt);
      filt.connect(g);
      g.connect(leadBus);
      registerVoice(src, [src, filt, g], g, [src], false, true, undefined, 0.015);
      src.start(when);
    } catch (e) {}
  }

  function releaseHeldNote(midi) {
    var hv = heldVoices[midi];
    if (!hv || hv.released) return;
    hv.released = true;
    delete heldVoices[midi];
    if (!ctx) return;
    var now = ctx.currentTime;
    var dampStart = Math.max(now, hv.startedAt + 0.09);
    var heldDur = now - hv.startedAt;
    var dampTail = timbre === 'musicbox' ? 0.165 : (timbre === 'organ' ? 0.095 : 0.13);
    stopVoiceGracefully(hv.rec, dampStart, dampTail, false);
    if (heldDur >= 0.28 && (timbre === 'grand' || timbre === 'synth')) {
      playSoftDamperClick(ctx, dampStart);
    }
  }

  function releaseAllHeldNotes() {
    for (var k in heldVoices) {
      if (Object.prototype.hasOwnProperty.call(heldVoices, k)) {
        releaseHeldNote(Number(k));
      }
    }
    heldVoices = {};
  }

  function stopGuideVoices(immediateDisconnect) {
    var now = ctx ? ctx.currentTime : 0;
    while (guideVoiceList.length > 0) {
      var v = guideVoiceList.pop();
      stopVoiceGracefully(v, now, 0.055, !!immediateDisconnect);
    }
  }

  function stopBackingVoices(immediateDisconnect) {
    var now = ctx ? ctx.currentTime : 0;
    stopGuideVoices(!!immediateDisconnect);
    while (bgVoiceList.length > 0) {
      var v = bgVoiceList.pop();
      stopVoiceGracefully(v, now, 0.055, !!immediateDisconnect);
    }
  }

  function stopAllLeadVoices(immediateDisconnect) {
    var now = ctx ? ctx.currentTime : 0;
    for (var k in heldVoices) {
      if (Object.prototype.hasOwnProperty.call(heldVoices, k)) {
        heldVoices[k].released = true;
      }
    }
    heldVoices = {};
    while (leadVoiceList.length > 0) {
      var v = leadVoiceList.pop();
      stopVoiceGracefully(v, now, 0.06, !!immediateDisconnect);
    }
  }

  function stopAllVoices(immediateDisconnect) {
    stopAllLeadVoices(!!immediateDisconnect);
    stopBackingVoices(!!immediateDisconnect);
  }

  function suspendForBackground() {
    // Cancel pending timers FIRST, then synchronously disconnect all voices so tab-return NEVER plays ghost bursts!
    cancelPending();
    stopAllVoices(true);
    if (muteSuspendTimer) {
      clearTimeout(muteSuspendTimer);
      muteSuspendTimer = null;
    }
    if (ctx && typeof ctx.suspend === 'function' && ctx.state === 'running') {
      try {
        var sp = ctx.suspend();
        if (sp && typeof sp.catch === 'function') sp.catch(function () {});
      } catch (e) {}
    }
  }

  function onFirstGesture(ev) {
    if (ev && ev.target && ev.target.closest && ev.target.closest('#btn-mute')) return;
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
      else if (!muted && ctx) safeResume(ctx);
    });
  }
  if (typeof global.addEventListener === 'function') {
    global.addEventListener('pagehide', suspendForBackground);
    global.addEventListener('pageshow', function () {
      if (!muted && ctx && !isDocHidden()) safeResume(ctx);
    });
  }

  function midiToFreq(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  function setTimbre(next) {
    if (next === 'grand' || next === 'musicbox' || next === 'synth' || next === 'guzheng' || next === 'organ') {
      timbre = next;
    }
  }

  function getTimbre() {
    return timbre;
  }

  function setMuted(m) {
    muted = !!m;
    if (muteSuspendTimer) {
      clearTimeout(muteSuspendTimer);
      muteSuspendTimer = null;
    }
    if (muted) {
      cancelPending();
      if (masterGain && ctx && ctx.state === 'running') {
        try { masterGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.01); } catch (e) {}
        muteSuspendTimer = setTimeout(function () {
          muteSuspendTimer = null;
          if (muted) suspendForBackground();
        }, 42);
      } else {
        suspendForBackground();
      }
    } else {
      var c = ensureCtx();
      if (masterGain && c) {
        try {
          masterGain.gain.cancelScheduledValues(c.currentTime);
          masterGain.gain.setTargetAtTime(0.84, c.currentTime, 0.02);
        } catch (e) {}
      }
    }
  }

  function isMuted() {
    return muted;
  }

  function stealOldestVoice(poolOrLead) {
    var list = poolOrLead === 'guide' ? guideVoiceList : (poolOrLead ? leadVoiceList : bgVoiceList);
    if (!list.length || !ctx) return false;
    var v = list.shift();
    if (v.midi !== undefined && heldVoices[v.midi] && heldVoices[v.midi].rec === v) {
      heldVoices[v.midi].released = true;
      delete heldVoices[v.midi];
    }
    stopVoiceGracefully(v, ctx.currentTime, 0.024, false);
    return true;
  }

  function registerVoice(primaryOsc, nodes, envNode, stopOscs, isLead, hasFixedStop, midiOpt, peakVal, poolOpt) {
    var rec = {
      isLead: !!isLead,
      pool: poolOpt || (isLead ? 'lead' : 'bg'),
      env: envNode,
      stopOscs: stopOscs || [primaryOsc],
      nodes: nodes || [],
      hasFixedStop: !!hasFixedStop,
      stopped: !!hasFixedStop,
      disconnected: false,
      capTimer: null,
      midi: midiOpt,
      peak: typeof peakVal === 'number' && peakVal > 0 ? peakVal : 0.22
    };
    if (rec.pool === 'guide') guideVoiceList.push(rec);
    else if (rec.isLead) leadVoiceList.push(rec);
    else bgVoiceList.push(rec);
    primaryOsc.onended = function () {
      removeVoiceRecord(rec);
      disconnectVoiceNodes(rec);
    };
    return rec;
  }

  function createZeroGain(c) {
    var g = c.createGain();
    g.gain.value = 0.0001;
    return g;
  }

  // ==================== EXPRESSIVE HOLD-SUSTAIN LEAD ENGINE ====================
  function startHeldNote(midi, velocity, maxHoldSec) {
    var c = ensureCtx();
    if (!c || !leadBus) return;
    if (heldVoices[midi]) releaseHeldNote(midi);

    while (leadVoiceList.length >= MAX_LEAD_VOICES) {
      stealOldestVoice(true);
    }

    var now = c.currentTime;
    var vel = typeof velocity === 'number' ? velocity : 0.94;
    var holdCap = Math.max(1.1, Math.min(5.2, maxHoldSec || 4.2));
    var freq = midiToFreq(midi);

    var env = createZeroGain(c);
    var filter = c.createBiquadFilter();
    filter.type = 'lowpass';

    var peak = 0.34 * vel;
    env.gain.setValueAtTime(0.0001, now);

    var stopOscs = [];
    var nodes = [];
    var primaryOsc = null;
    var peakUsed = peak;

    if (timbre === 'musicbox') {
      peakUsed = peak * 1.06;
      filter.frequency.setValueAtTime(6200, now);
      filter.frequency.exponentialRampToValueAtTime(2100, now + holdCap);
      env.gain.linearRampToValueAtTime(peakUsed, now + 0.003);
      env.gain.exponentialRampToValueAtTime(peak * 0.56, now + 0.50);
      env.gain.exponentialRampToValueAtTime(peak * 0.18, now + holdCap * 0.85);
      env.gain.exponentialRampToValueAtTime(0.0012, now + holdCap);

      var m1 = c.createOscillator();
      var m2 = c.createOscillator();
      var m3 = c.createOscillator();
      var mg2 = c.createGain();
      var mg3 = c.createGain();
      m1.type = 'sine';
      m1.frequency.setValueAtTime(freq, now);
      m2.type = 'sine';
      m2.frequency.setValueAtTime(freq * 2.756, now);
      mg2.gain.setValueAtTime(0.24, now);
      mg2.gain.exponentialRampToValueAtTime(0.003, now + Math.min(1.5, holdCap * 0.58));
      m3.type = 'sine';
      m3.frequency.setValueAtTime(freq * 2, now);
      mg3.gain.setValueAtTime(0.14, now);

      m1.connect(filter);
      m2.connect(mg2);
      mg2.connect(filter);
      m3.connect(mg3);
      mg3.connect(filter);
      filter.connect(env);
      env.connect(leadBus);

      primaryOsc = m1;
      stopOscs = [m1, m2, m3];
      nodes = [m1, m2, m3, mg2, mg3, filter, env];
      m1.start(now);
      m2.start(now);
      m3.start(now);
    } else if (timbre === 'synth') {
      peakUsed = peak * 0.96;
      filter.frequency.setValueAtTime(3800, now);
      filter.frequency.exponentialRampToValueAtTime(1450, now + holdCap * 0.88);
      env.gain.linearRampToValueAtTime(peakUsed, now + 0.008);
      env.gain.exponentialRampToValueAtTime(peak * 0.74, now + 0.30);
      env.gain.exponentialRampToValueAtTime(peak * 0.44, now + holdCap * 0.88);
      env.gain.exponentialRampToValueAtTime(0.0012, now + holdCap);

      var s1 = c.createOscillator();
      var s2 = c.createOscillator();
      var s3 = c.createOscillator();
      var sg2 = c.createGain();
      var sg3 = c.createGain();
      s1.type = 'triangle';
      s2.type = 'sawtooth';
      s3.type = 'sine';
      s1.frequency.setValueAtTime(freq, now);
      s2.frequency.setValueAtTime(freq * 1.0035, now);
      s3.frequency.setValueAtTime(freq * 2, now);
      sg2.gain.setValueAtTime(0.26, now);
      sg3.gain.setValueAtTime(0.24, now);
      sg3.gain.exponentialRampToValueAtTime(0.08, now + holdCap * 0.82);

      s1.connect(filter);
      s2.connect(sg2);
      sg2.connect(filter);
      s3.connect(sg3);
      sg3.connect(filter);
      filter.connect(env);
      env.connect(leadBus);

      primaryOsc = s1;
      stopOscs = [s1, s2, s3];
      nodes = [s1, s2, s3, sg2, sg3, filter, env];
      s1.start(now);
      s2.start(now);
      s3.start(now);
    } else if (timbre === 'guzheng') {
      peakUsed = peak * 1.12;
      filter.frequency.setValueAtTime(6400, now);
      filter.frequency.exponentialRampToValueAtTime(1650, now + Math.min(2.2, holdCap * 0.78));
      filter.Q.value = 1.6;
      env.gain.linearRampToValueAtTime(peakUsed, now + 0.004);
      env.gain.exponentialRampToValueAtTime(peak * 0.66, now + 0.24);
      env.gain.exponentialRampToValueAtTime(peak * 0.34, now + Math.min(2.6, holdCap * 0.82));
      env.gain.exponentialRampToValueAtTime(0.0012, now + holdCap);

      var gz1 = c.createOscillator();
      var gz2 = c.createOscillator();
      var gzg2 = c.createGain();
      var vibOsc = c.createOscillator();
      var vibGain = c.createGain();
      gz1.type = 'sawtooth';
      gz1.frequency.setValueAtTime(freq * 1.009, now);
      gz1.frequency.exponentialRampToValueAtTime(freq, now + 0.034);
      gz2.type = 'triangle';
      gz2.frequency.setValueAtTime(freq * 2, now);
      gzg2.gain.setValueAtTime(0.26, now);
      gzg2.gain.exponentialRampToValueAtTime(0.06, now + Math.min(1.6, holdCap * 0.6));

      vibOsc.type = 'sine';
      vibOsc.frequency.setValueAtTime(4.9, now);
      vibGain.gain.setValueAtTime(0.0001, now);
      vibGain.gain.setValueAtTime(0.0001, now + 0.16);
      vibGain.gain.linearRampToValueAtTime(freq * 0.0042, now + 0.48);
      vibOsc.connect(vibGain);
      vibGain.connect(gz1.frequency);

      gz1.connect(filter);
      gz2.connect(gzg2);
      gzg2.connect(filter);
      filter.connect(env);
      env.connect(leadBus);

      primaryOsc = gz1;
      stopOscs = [gz1, gz2, vibOsc];
      nodes = [gz1, gz2, gzg2, vibOsc, vibGain, filter, env];
      gz1.start(now);
      gz2.start(now);
      vibOsc.start(now);
    } else if (timbre === 'organ') {
      peakUsed = peak * 0.88;
      filter.frequency.setValueAtTime(3400, now);
      env.gain.linearRampToValueAtTime(peakUsed, now + 0.011);
      env.gain.linearRampToValueAtTime(peak * 0.84, now + 0.06);
      env.gain.linearRampToValueAtTime(peak * 0.80, now + holdCap * 0.94);
      env.gain.exponentialRampToValueAtTime(0.001, now + holdCap);

      var og1 = c.createOscillator();
      var og2 = c.createOscillator();
      var og3 = c.createOscillator();
      var ogg2 = c.createGain();
      var ogg3 = c.createGain();
      var rotOsc = c.createOscillator();
      var rotGain = c.createGain();
      og1.type = 'sine';
      og1.frequency.setValueAtTime(freq, now);
      og2.type = 'sine';
      og2.frequency.setValueAtTime(freq * 2, now);
      ogg2.gain.setValueAtTime(0.42, now);
      og3.type = 'triangle';
      og3.frequency.setValueAtTime(freq * 3, now);
      ogg3.gain.setValueAtTime(0.18, now);

      rotOsc.type = 'sine';
      rotOsc.frequency.setValueAtTime(5.6, now);
      rotGain.gain.setValueAtTime(freq * 0.0026, now);
      rotOsc.connect(rotGain);
      rotGain.connect(og1.frequency);

      og1.connect(filter);
      og2.connect(ogg2);
      ogg2.connect(filter);
      og3.connect(ogg3);
      ogg3.connect(filter);
      filter.connect(env);
      env.connect(leadBus);

      primaryOsc = og1;
      stopOscs = [og1, og2, og3, rotOsc];
      nodes = [og1, og2, og3, ogg2, ogg3, rotOsc, rotGain, filter, env];
      og1.start(now);
      og2.start(now);
      og3.start(now);
      rotOsc.start(now);
    } else {
      peakUsed = peak * 1.04;
      filter.frequency.setValueAtTime(5200, now);
      filter.frequency.exponentialRampToValueAtTime(1680, now + holdCap * 0.85);
      env.gain.linearRampToValueAtTime(peakUsed, now + 0.004);
      env.gain.exponentialRampToValueAtTime(peak * 0.72, now + 0.24);
      env.gain.exponentialRampToValueAtTime(peak * 0.44, now + holdCap * 0.76);
      env.gain.exponentialRampToValueAtTime(0.0012, now + holdCap);

      var p1 = c.createOscillator();
      var p1b = c.createOscillator();
      var p2 = c.createOscillator();
      var p3 = c.createOscillator();
      var pg1b = c.createGain();
      var pg2 = c.createGain();
      var pg3 = c.createGain();

      p1.type = 'triangle';
      p1.frequency.setValueAtTime(freq, now);
      p1b.type = 'triangle';
      p1b.frequency.setValueAtTime(freq * 1.0017, now);
      pg1b.gain.setValueAtTime(0.42, now);

      p2.type = 'sine';
      p2.frequency.setValueAtTime(freq * 2, now);
      pg2.gain.setValueAtTime(0.34, now);
      pg2.gain.exponentialRampToValueAtTime(0.11, now + holdCap * 0.82);

      p3.type = 'sine';
      p3.frequency.setValueAtTime(freq * 3, now);
      pg3.gain.setValueAtTime(0.15, now);
      pg3.gain.exponentialRampToValueAtTime(0.015, now + Math.min(1.4, holdCap * 0.5));

      p1.connect(filter);
      p1b.connect(pg1b);
      pg1b.connect(filter);
      p2.connect(pg2);
      pg2.connect(filter);
      p3.connect(pg3);
      pg3.connect(filter);
      filter.connect(env);
      env.connect(leadBus);

      primaryOsc = p1;
      stopOscs = [p1, p1b, p2, p3];
      nodes = [p1, p1b, p2, p3, pg1b, pg2, pg3, filter, env];

      if (hammerNoiseBuf && leadVoiceList.length < MAX_LEAD_VOICES - 1) {
        var hSrc = c.createBufferSource();
        var hFilt = c.createBiquadFilter();
        var hGain = createZeroGain(c);
        hSrc.buffer = hammerNoiseBuf;
        hFilt.type = 'bandpass';
        hFilt.frequency.setValueAtTime(2100, now);
        hGain.gain.setValueAtTime(0.052 * vel, now);
        hGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.026);
        hSrc.connect(hFilt);
        hFilt.connect(hGain);
        hGain.connect(leadBus);
        hSrc.start(now);
        nodes.push(hSrc, hFilt, hGain);
      }

      p1.start(now);
      p1b.start(now);
      p2.start(now);
      p3.start(now);
    }

    var rec = registerVoice(primaryOsc, nodes, env, stopOscs, true, false, midi, peakUsed);
    var hvObj = {
      env: env,
      filter: filter,
      stopOscs: stopOscs,
      startedAt: now,
      released: false,
      rec: rec
    };
    heldVoices[midi] = hvObj;
    rec.capTimer = scheduleTimer(function () {
      rec.capTimer = null;
      if (heldVoices[midi] === hvObj) {
        releaseHeldNote(midi);
      } else if (!rec.stopped) {
        stopVoiceGracefully(rec, ctx ? ctx.currentTime : 0, 0.08, false);
      }
    }, Math.round(holdCap * 1000));
  }

  // Fixed-duration note supporting ALL 5 timbres accurately (previews, fanfare, accompaniment)
  function playNote(midi, velocity, durSec, isLead, startOffsetSec) {
    var c = ensureCtx();
    if (!c || !leadBus || !backingBus) return;
    if (!isLead && c.state !== 'running') return;

    if (isLead) {
      while (leadVoiceList.length >= MAX_LEAD_VOICES) stealOldestVoice(true);
    } else {
      while (bgVoiceList.length >= MAX_BG_VOICES) stealOldestVoice(false);
    }

    var now = c.currentTime + (startOffsetSec > 0 ? startOffsetSec : 0);
    var vel = typeof velocity === 'number' ? velocity : 0.84;
    var dur = Math.max(0.16, Math.min(3.4, durSec || 0.72));
    var freq = midiToFreq(midi);
    var bus = isLead ? leadBus : backingBus;

    var env = createZeroGain(c);
    var filter = c.createBiquadFilter();
    filter.type = 'lowpass';

    var peak = (isLead ? 0.31 : 0.165) * vel;
    env.gain.setValueAtTime(0.0001, now);

    if (isLead && timbre === 'musicbox') {
      filter.frequency.setValueAtTime(5600, now);
      filter.frequency.exponentialRampToValueAtTime(1800, now + dur);
      env.gain.linearRampToValueAtTime(peak * 1.04, now + 0.003);
      env.gain.exponentialRampToValueAtTime(0.0006, now + dur * 1.3);
      var o1 = c.createOscillator();
      var o2 = c.createOscillator();
      var g2 = c.createGain();
      o1.type = 'sine';
      o1.frequency.setValueAtTime(freq, now);
      o2.type = 'sine';
      o2.frequency.setValueAtTime(freq * 2.756, now);
      g2.gain.setValueAtTime(0.24, now);
      g2.gain.exponentialRampToValueAtTime(0.001, now + dur * 0.45);
      o1.connect(filter);
      o2.connect(g2);
      g2.connect(filter);
      filter.connect(env);
      env.connect(bus);
      registerVoice(o1, [o1, o2, g2, filter, env], env, [o1, o2], isLead, true, undefined, peak * 1.04);
      o1.start(now);
      o2.start(now);
      o1.stop(now + dur * 1.35);
      o2.stop(now + dur * 0.55);
      return;
    }

    if (isLead && timbre === 'synth') {
      filter.frequency.setValueAtTime(3600, now);
      filter.frequency.exponentialRampToValueAtTime(1250, now + dur);
      env.gain.linearRampToValueAtTime(peak * 0.94, now + 0.008);
      env.gain.exponentialRampToValueAtTime(peak * 0.52, now + dur * 0.5);
      env.gain.exponentialRampToValueAtTime(0.0008, now + dur * 1.18);
      var sn1 = c.createOscillator();
      var sn2 = c.createOscillator();
      var sn3 = c.createOscillator();
      var sng2 = c.createGain();
      var sng3 = c.createGain();
      sn1.type = 'triangle';
      sn2.type = 'sawtooth';
      sn3.type = 'sine';
      sn1.frequency.setValueAtTime(freq, now);
      sn2.frequency.setValueAtTime(freq * 1.0035, now);
      sn3.frequency.setValueAtTime(freq * 2, now);
      sng2.gain.setValueAtTime(0.26, now);
      sng3.gain.setValueAtTime(0.22, now);
      sn1.connect(filter);
      sn2.connect(sng2);
      sng2.connect(filter);
      sn3.connect(sng3);
      sng3.connect(filter);
      filter.connect(env);
      env.connect(bus);
      registerVoice(sn1, [sn1, sn2, sn3, sng2, sng3, filter, env], env, [sn1, sn2, sn3], isLead, true, undefined, peak * 0.94);
      sn1.start(now);
      sn2.start(now);
      sn3.start(now);
      sn1.stop(now + dur * 1.22);
      sn2.stop(now + dur * 1.22);
      sn3.stop(now + dur * 1.22);
      return;
    }

    if (isLead && timbre === 'guzheng') {
      filter.frequency.setValueAtTime(5800, now);
      filter.frequency.exponentialRampToValueAtTime(1100, now + dur);
      filter.Q.value = 1.5;
      env.gain.linearRampToValueAtTime(peak * 1.08, now + 0.004);
      env.gain.exponentialRampToValueAtTime(peak * 0.45, now + Math.min(0.24, dur * 0.38));
      env.gain.exponentialRampToValueAtTime(0.0008, now + dur * 1.2);
      var gzo1 = c.createOscillator();
      var gzo2 = c.createOscillator();
      var gzog2 = c.createGain();
      gzo1.type = 'sawtooth';
      gzo1.frequency.setValueAtTime(freq * 1.007, now);
      gzo1.frequency.exponentialRampToValueAtTime(freq, now + 0.028);
      gzo2.type = 'triangle';
      gzo2.frequency.setValueAtTime(freq * 2, now);
      gzog2.gain.setValueAtTime(0.24, now);
      gzog2.gain.exponentialRampToValueAtTime(0.01, now + dur * 0.65);
      gzo1.connect(filter);
      gzo2.connect(gzog2);
      gzog2.connect(filter);
      filter.connect(env);
      env.connect(bus);
      registerVoice(gzo1, [gzo1, gzo2, gzog2, filter, env], env, [gzo1, gzo2], isLead, true, undefined, peak * 1.08);
      gzo1.start(now);
      gzo2.start(now);
      gzo1.stop(now + dur * 1.24);
      gzo2.stop(now + dur * 0.72);
      return;
    }

    if (isLead && timbre === 'organ') {
      filter.frequency.setValueAtTime(3200, now);
      env.gain.linearRampToValueAtTime(peak * 0.86, now + 0.012);
      env.gain.linearRampToValueAtTime(peak * 0.80, now + dur * 0.85);
      env.gain.exponentialRampToValueAtTime(0.0008, now + dur * 1.08);
      var ogo1 = c.createOscillator();
      var ogo2 = c.createOscillator();
      var ogo3 = c.createOscillator();
      var ogog2 = c.createGain();
      var ogog3 = c.createGain();
      var rot = c.createOscillator();
      var rotG = c.createGain();
      ogo1.type = 'sine';
      ogo1.frequency.setValueAtTime(freq, now);
      ogo2.type = 'sine';
      ogo2.frequency.setValueAtTime(freq * 2, now);
      ogog2.gain.setValueAtTime(0.40, now);
      ogo3.type = 'triangle';
      ogo3.frequency.setValueAtTime(freq * 3, now);
      ogog3.gain.setValueAtTime(0.17, now);
      rot.type = 'sine';
      rot.frequency.setValueAtTime(5.6, now);
      rotG.gain.setValueAtTime(freq * 0.0024, now);
      rot.connect(rotG);
      rotG.connect(ogo1.frequency);

      ogo1.connect(filter);
      ogo2.connect(ogog2);
      ogog2.connect(filter);
      ogo3.connect(ogog3);
      ogog3.connect(filter);
      filter.connect(env);
      env.connect(bus);
      registerVoice(ogo1, [ogo1, ogo2, ogo3, ogog2, ogog3, rot, rotG, filter, env], env, [ogo1, ogo2, ogo3, rot], isLead, true, undefined, peak * 0.86);
      ogo1.start(now);
      ogo2.start(now);
      ogo3.start(now);
      rot.start(now);
      ogo1.stop(now + dur * 1.12);
      ogo2.stop(now + dur * 1.12);
      ogo3.stop(now + dur * 1.12);
      rot.stop(now + dur * 1.12);
      return;
    }

    filter.frequency.setValueAtTime(isLead ? 4800 : 2350, now);
    filter.frequency.exponentialRampToValueAtTime(isLead ? 1150 : 860, now + dur * 0.9);
    env.gain.linearRampToValueAtTime(peak, now + 0.005);
    env.gain.exponentialRampToValueAtTime(peak * 0.56, now + Math.min(0.26, dur * 0.42));
    env.gain.exponentialRampToValueAtTime(0.0008, now + dur * 1.22);

    var p1 = c.createOscillator();
    var p2 = c.createOscillator();
    var g2p = c.createGain();
    p1.type = 'triangle';
    p1.frequency.setValueAtTime(freq, now);
    p2.type = 'sine';
    p2.frequency.setValueAtTime(freq * 2, now);
    g2p.gain.setValueAtTime(isLead ? 0.34 : 0.22, now);
    g2p.gain.exponentialRampToValueAtTime(0.04, now + dur);

    p1.connect(filter);
    p2.connect(g2p);
    g2p.connect(filter);
    filter.connect(env);
    env.connect(bus);

    registerVoice(p1, [p1, p2, g2p, filter, env], env, [p1, p2], isLead, true, undefined, peak);
    p1.start(now);
    p2.start(now);
    p1.stop(now + dur * 1.25);
    p2.stop(now + dur * 1.25);
  }

  // ==================== SINGING MELODY GUIDE SYNTH (UNMISTAKABLE SONG VOCAL LEAD) ====================
  function playGuideMelodyNote(midi, durSec, style, velocity, startOffsetSec, isTeaser) {
    var c = ensureCtx();
    if (!c || !guideBus || c.state !== 'running') return;
    while (guideVoiceList.length >= MAX_GUIDE_VOICES) stealOldestVoice('guide');

    var now = c.currentTime + (startOffsetSec > 0 ? Math.min(0.18, startOffsetSec) : 0);
    var dur = Math.max(0.16, Math.min(3.4, durSec || 0.55));
    var vel = typeof velocity === 'number' ? velocity : 0.88;
    var freq = midiToFreq(midi);
    var peak = (isTeaser ? 0.19 : 0.28) * vel;

    var env = createZeroGain(c);
    var lp = c.createBiquadFilter();
    lp.type = 'lowpass';
    lp.Q.value = isTeaser ? 0.7 : 1.15;
    lp.frequency.setValueAtTime(isTeaser ? 2100 : (style === 'guofeng' ? 3200 : 2750), now);
    lp.frequency.exponentialRampToValueAtTime(isTeaser ? 1200 : 1650, now + dur * 0.92);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(peak, now + 0.015);
    env.gain.exponentialRampToValueAtTime(peak * 0.78, now + Math.min(0.16, dur * 0.35));
    env.gain.linearRampToValueAtTime(peak * 0.64, now + dur * 0.86);
    env.gain.exponentialRampToValueAtTime(0.0007, now + dur + 0.09);

    var o1 = c.createOscillator();
    var o1b = c.createOscillator();
    var o2 = c.createOscillator();
    var g1b = c.createGain();
    var g2 = c.createGain();

    o1.type = style === 'phonk' ? 'sawtooth' : 'triangle';
    o1.frequency.setValueAtTime(freq, now);
    o1b.type = 'sine';
    o1b.frequency.setValueAtTime(freq * 1.0022, now);
    g1b.gain.setValueAtTime(0.46, now);

    o2.type = 'sine';
    o2.frequency.setValueAtTime(freq * 2, now);
    g2.gain.setValueAtTime(isTeaser ? 0.18 : (style === 'guofeng' ? 0.28 : 0.24), now);
    g2.gain.exponentialRampToValueAtTime(0.06, now + dur);

    o1.connect(lp);
    o1b.connect(g1b);
    g1b.connect(lp);
    o2.connect(g2);
    g2.connect(lp);
    lp.connect(env);
    env.connect(guideBus);

    var stopOscs = [o1, o1b, o2];
    var nodes = [o1, o1b, o2, g1b, g2, lp, env];

    // Gentle delayed vibrato on sustained vocal holds (>= 0.42s) for expressive singing feel
    if (dur >= 0.42) {
      var vib = c.createOscillator();
      var vibG = c.createGain();
      vib.type = 'sine';
      vib.frequency.setValueAtTime(5.1, now);
      vibG.gain.setValueAtTime(0.0001, now);
      vibG.gain.setValueAtTime(0.0001, now + 0.14);
      vibG.gain.linearRampToValueAtTime(freq * 0.0044, now + Math.min(0.42, dur * 0.65));
      vib.connect(vibG);
      vibG.connect(o1.frequency);
      vibG.connect(o1b.frequency);
      stopOscs.push(vib);
      nodes.push(vib, vibG);
      vib.start(now);
      vib.stop(now + dur + 0.12);
    }

    registerVoice(o1, nodes, env, stopOscs, false, true, undefined, peak, 'guide');
    o1.start(now);
    o1b.start(now);
    o2.start(now);
    o1.stop(now + dur + 0.12);
    o1b.stop(now + dur + 0.12);
    o2.stop(now + dur + 0.12);
    guideNotesPlayed += 1;
  }

  // ==================== FULL-BAND REAL-TIME ACCOMPANIMENT SYNTH ====================
  function buildAscendingVoicing(chordNotes) {
    // Strictly keep accompaniment in lower-mid bed C3..E4 (MIDI 48..64) so C4..E5 song melody shines cleanly!
    var src = (chordNotes && chordNotes.length) ? chordNotes : [48, 52, 55];
    var list = [];
    for (var i = 0; i < src.length; i++) {
      var v = src[i];
      while (v < 48) v += 12;
      while (v > 64) v -= 12;
      if (list.indexOf(v) < 0) list.push(v);
    }
    list.sort(function (a, b) { return a - b; });
    var base0 = list[0] || 48;
    var c0 = list[0] || base0;
    var c1 = list[1] || Math.min(64, base0 + 4);
    var c2 = list[2] || Math.min(64, base0 + 7);
    var c3 = list[3] || Math.min(64, c0 + 12);
    if (c3 <= c2) c3 = Math.min(64, c1 + 5);
    return [c0, c1, c2, c3, base0];
  }

  function playKick(c, now, vol, is808) {
    if (bgVoiceList.length >= MAX_BG_VOICES) stealOldestVoice(false);
    var osc = c.createOscillator();
    var g = createZeroGain(c);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(is808 ? 148 : 132, now);
    osc.frequency.exponentialRampToValueAtTime(is808 ? 42 : 48, now + (is808 ? 0.14 : 0.085));
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(vol, now + 0.003);
    g.gain.exponentialRampToValueAtTime(0.001, now + (is808 ? 0.23 : 0.15));
    osc.connect(g);
    g.connect(backingBus);
    registerVoice(osc, [osc, g], g, [osc], false, true, undefined, vol);
    osc.start(now);
    osc.stop(now + (is808 ? 0.25 : 0.17));
  }

  function playSnareClap(c, now, vol, mode) {
    if (!snareNoiseBuf) return;
    if (bgVoiceList.length >= MAX_BG_VOICES - 1) stealOldestVoice(false);
    var src = c.createBufferSource();
    var filt = c.createBiquadFilter();
    var g = createZeroGain(c);
    src.buffer = snareNoiseBuf;
    filt.type = 'bandpass';
    filt.frequency.setValueAtTime(mode === 'wood' ? 1450 : (mode === 'rim' ? 1900 : 1650), now);
    filt.Q.value = mode === 'wood' ? 3.2 : 1.1;
    var dur = mode === 'rim' || mode === 'wood' ? 0.062 : 0.135;
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(vol, now + 0.003);
    g.gain.exponentialRampToValueAtTime(0.0008, now + dur);
    src.connect(filt);
    filt.connect(g);
    g.connect(backingBus);
    registerVoice(src, [src, filt, g], g, [src], false, true, undefined, vol);
    src.start(now);

    if (mode !== 'rim') {
      var body = c.createOscillator();
      var bg = createZeroGain(c);
      var bVol = vol * (mode === 'wood' ? 0.70 : 0.44);
      body.type = 'triangle';
      body.frequency.setValueAtTime(mode === 'wood' ? 680 : 210, now);
      body.frequency.exponentialRampToValueAtTime(mode === 'wood' ? 520 : 120, now + 0.052);
      bg.gain.setValueAtTime(bVol, now);
      bg.gain.exponentialRampToValueAtTime(0.0008, now + 0.068);
      body.connect(bg);
      bg.connect(backingBus);
      registerVoice(body, [body, bg], bg, [body], false, true, undefined, bVol);
      body.start(now);
      body.stop(now + 0.075);
    }
  }

  function playHiHat(c, now, vol, isOpen) {
    if (!hatNoiseBuf) return;
    if (bgVoiceList.length >= MAX_BG_VOICES) stealOldestVoice(false);
    var src = c.createBufferSource();
    var hp = c.createBiquadFilter();
    var g = createZeroGain(c);
    src.buffer = hatNoiseBuf;
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(isOpen ? 5800 : 7200, now);
    var dur = isOpen ? 0.060 : 0.034;
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(vol, now + 0.002);
    g.gain.exponentialRampToValueAtTime(0.0005, now + dur);
    src.connect(hp);
    hp.connect(g);
    g.connect(backingBus);
    registerVoice(src, [src, hp, g], g, [src], false, true, undefined, vol);
    src.start(now);
  }

  function playBassNote(c, now, rootMidi, durSec, vol, isPhonk) {
    if (bgVoiceList.length >= MAX_BG_VOICES) stealOldestVoice(false);
    var bassMidi = rootMidi - 12;
    while (bassMidi > 48) bassMidi -= 12;
    while (bassMidi < 36) bassMidi += 12;
    var freq = midiToFreq(bassMidi);

    var osc1 = c.createOscillator();
    var osc2 = c.createOscillator();
    var g2 = c.createGain();
    var lp = c.createBiquadFilter();
    var env = createZeroGain(c);

    osc1.type = 'sine';
    osc2.type = 'triangle';
    if (isPhonk) {
      osc1.frequency.setValueAtTime(freq * 1.03, now);
      osc1.frequency.exponentialRampToValueAtTime(freq, now + 0.048);
      osc2.frequency.setValueAtTime(freq * 2, now);
    } else {
      osc1.frequency.setValueAtTime(freq, now);
      osc2.frequency.setValueAtTime(freq, now);
    }
    g2.gain.setValueAtTime(isPhonk ? 0.28 : 0.36, now);
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(isPhonk ? 520 : 390, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(vol, now + 0.008);
    env.gain.exponentialRampToValueAtTime(vol * 0.55, now + Math.min(0.22, durSec * 0.5));
    env.gain.exponentialRampToValueAtTime(0.0008, now + durSec);

    osc1.connect(lp);
    osc2.connect(g2);
    g2.connect(lp);
    lp.connect(env);
    env.connect(backingBus);

    registerVoice(osc1, [osc1, osc2, g2, lp, env], env, [osc1, osc2], false, true, undefined, vol);
    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + durSec + 0.03);
    osc2.stop(now + durSec + 0.03);
  }

  function playCompNote(c, now, midi, durSec, vol, style) {
    if (bgVoiceList.length >= MAX_BG_VOICES) stealOldestVoice(false);
    var freq = midiToFreq(midi);
    var osc = c.createOscillator();
    var lp = c.createBiquadFilter();
    var env = createZeroGain(c);

    if (style === 'guofeng') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq * 1.005, now);
      osc.frequency.exponentialRampToValueAtTime(freq, now + 0.022);
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(2800, now);
      lp.frequency.exponentialRampToValueAtTime(850, now + durSec);
    } else if (style === 'phonk') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(2200, now);
      lp.frequency.exponentialRampToValueAtTime(700, now + durSec);
    } else {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(2500, now);
      lp.frequency.exponentialRampToValueAtTime(920, now + durSec);
    }

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(vol, now + 0.006);
    env.gain.exponentialRampToValueAtTime(vol * 0.42, now + Math.min(0.18, durSec * 0.45));
    env.gain.exponentialRampToValueAtTime(0.0007, now + durSec);

    osc.connect(lp);
    lp.connect(env);
    env.connect(backingBus);

    registerVoice(osc, [osc, lp, env], env, [osc], false, true, undefined, vol);
    osc.start(now);
    osc.stop(now + durSec + 0.03);
  }

  function playPadChord(midiList, durSec, intensity, startOffsetSec) {
    var c = ensureCtx();
    if (!c || !backingBus || c.state !== 'running' || !midiList || !midiList.length) return;
    var now = c.currentTime + (startOffsetSec > 0 ? Math.min(0.12, startOffsetSec) : 0);
    var dur = Math.max(0.75, Math.min(4.6, durSec || 2.2));
    var vol = (typeof intensity === 'number' ? intensity : 0.70) * 0.068;
    var v = buildAscendingVoicing(midiList);
    var padNotes = [v[0], v[2]]; // Lean 2-voice warm open fifth/triad pad prevents bg voice bloat!

    for (var i = 0; i < padNotes.length; i++) {
      if (bgVoiceList.length >= MAX_BG_VOICES) stealOldestVoice(false);
      var freq = midiToFreq(padNotes[i]);
      var o1 = c.createOscillator();
      var o2 = c.createOscillator();
      var lp = c.createBiquadFilter();
      var env = createZeroGain(c);
      o1.type = 'triangle';
      o2.type = 'sine';
      o1.frequency.setValueAtTime(freq, now);
      o2.frequency.setValueAtTime(freq * 1.003, now);
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(1200, now);
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(vol, now + Math.min(0.20, dur * 0.25));
      env.gain.linearRampToValueAtTime(vol * 0.80, now + dur * 0.76);
      env.gain.exponentialRampToValueAtTime(0.0006, now + dur * 1.02);

      o1.connect(lp);
      o2.connect(lp);
      lp.connect(env);
      env.connect(backingBus);
      registerVoice(o1, [o1, o2, lp, env], env, [o1, o2], false, true, undefined, vol);
      o1.start(now);
      o2.start(now);
      o1.stop(now + dur * 1.06);
      o2.stop(now + dur * 1.06);
    }
  }

  // Real-time 8th-note (0.5-beat) full-band studio accompaniment driver!
  function playBandStep(stepInBar, chordNotes, beatDurSec, style, comboTier, isLeadIn, startOffsetSec) {
    var c = ensureCtx();
    if (!c || !backingBus || c.state !== 'running') return;
    var now = c.currentTime + (startOffsetSec > 0 ? Math.min(0.12, startOffsetSec) : 0);
    var st = style || 'pop';
    var bd = Math.max(0.28, Math.min(1.1, beatDurSec || 0.62));
    var voicing = buildAscendingVoicing(chordNotes);
    var c0 = voicing[0];
    var c1 = voicing[1];
    var c2 = voicing[2];
    var c3 = voicing[3];
    var rawRoot = voicing[4];
    var fifthBass = rawRoot + 7;

    if (st === 'waltz') {
      // Graceful 3/4 waltz pulse (6 half-beat steps per bar: Oom-pah-pah!)
      var ws = ((stepInBar % 6) + 6) % 6;
      if (ws === 0) {
        playKick(c, now, 0.16, false);
        playBassNote(c, now, rawRoot, bd * 1.2, 0.22, false);
      } else if (ws === 2 || ws === 4) {
        playCompNote(c, now, c1, bd * 0.72, 0.115, 'ballad');
        playCompNote(c, now, c2, bd * 0.72, 0.10, 'ballad');
      } else {
        playCompNote(c, now, ws === 1 ? c0 : c3, bd * 0.6, 0.075, 'ballad');
      }
      return;
    }

    var s = ((stepInBar % 8) + 8) % 8;

    // 1. Drums & Percussion Groove
    if (isLeadIn) {
      if (s === 0 || s === 4) playKick(c, now, 0.24, st === 'phonk');
      if (s === 2) playSnareClap(c, now, 0.14, st === 'guofeng' ? 'wood' : 'rim');
      if (s === 6) playSnareClap(c, now, 0.19, st === 'guofeng' ? 'wood' : 'pop');
      if (s === 7) playSnareClap(c, now, 0.24, st === 'guofeng' ? 'wood' : 'pop');
      if (s % 2 === 1) playHiHat(c, now, 0.055, s === 7);
    } else if (st === 'phonk') {
      if (s === 0 || s === 3 || s === 4) playKick(c, now, s === 0 ? 0.30 : 0.24, true);
      if (s === 2 || s === 6) playSnareClap(c, now, 0.21, 'pop');
      playHiHat(c, now, (s % 2 === 0) ? 0.075 : 0.052, s === 6 && comboTier >= 2);
    } else if (st === 'guofeng') {
      if (s === 0 || s === 4) playKick(c, now, s === 0 ? 0.27 : 0.19, false);
      if (s === 2 || s === 6) playSnareClap(c, now, 0.16, 'wood');
      if (s % 2 === 1) playHiHat(c, now, 0.042, false);
    } else if (st === 'ballad') {
      if (s === 0 || s === 4) playKick(c, now, s === 0 ? 0.19 : 0.13, false);
      if (s === 2 || s === 6) playSnareClap(c, now, 0.11, 'rim');
      if (s % 2 === 1) playHiHat(c, now, 0.036, false);
    } else if (st === 'rock') {
      if (s === 0 || s === 3 || s === 4 || s === 5) playKick(c, now, s === 0 ? 0.28 : 0.21, false);
      if (s === 2 || s === 6) playSnareClap(c, now, 0.22, 'pop');
      playHiHat(c, now, (s % 2 === 0) ? 0.072 : 0.048, s === 6);
    } else {
      if (s === 0 || s === 4 || s === 5) playKick(c, now, s === 0 ? 0.26 : 0.19, false);
      if (s === 2 || s === 6) playSnareClap(c, now, 0.18, 'pop');
      playHiHat(c, now, (s % 2 === 0) ? 0.062 : 0.042, s === 6 && comboTier >= 2);
    }

    // 2. Warm Root-Fifth Bassline Groove
    if (st === 'rock') {
      playBassNote(c, now, (s === 4 || s === 5) ? fifthBass : rawRoot, bd * 0.48, (s % 2 === 0) ? 0.22 : 0.16, false);
    } else if (st === 'phonk') {
      if (s === 0 || s === 3 || s === 4 || s === 6) {
        playBassNote(c, now, s === 6 ? fifthBass : rawRoot, bd * (s === 0 ? 1.25 : 0.68), s === 0 ? 0.28 : 0.21, true);
      }
    } else if (st === 'ballad' || st === 'guofeng') {
      if (s === 0 || s === 4) {
        playBassNote(c, now, s === 4 ? fifthBass : rawRoot, bd * 1.75, s === 0 ? 0.24 : 0.18, false);
      }
    } else {
      if (s === 0 || s === 3 || s === 4 || s === 7) {
        playBassNote(c, now, s === 4 ? fifthBass : rawRoot, bd * (s === 0 ? 1.3 : 0.68), s === 0 ? 0.25 : 0.18, false);
      }
    }

    // 3. Flowing Left-Hand Ascending Voicing Arpeggio Comping (clean lower-mid volume so melody leads!)
    var arpSeq;
    if (st === 'ballad') {
      arpSeq = [c0, c1, c2, c3, c2, c1, c2, c1];
      playCompNote(c, now, arpSeq[s], bd * 0.92, s === 0 ? 0.095 : 0.070, 'ballad');
    } else if (st === 'guofeng') {
      arpSeq = [c0, c2, c1, c3, c0, c1, c2, c3];
      playCompNote(c, now, arpSeq[s], bd * 0.86, s === 0 || s === 4 ? 0.098 : 0.072, 'guofeng');
    } else if (st === 'phonk') {
      if (s === 0 || s === 3 || s === 4 || s === 6) {
        playCompNote(c, now, c1, bd * 0.58, 0.088, 'phonk');
        playCompNote(c, now, c2, bd * 0.58, 0.074, 'phonk');
      } else if (s === 1 || s === 5) {
        playCompNote(c, now, c3, bd * 0.40, 0.056, 'phonk');
      }
    } else if (st === 'rock') {
      if (s % 2 === 0) {
        playCompNote(c, now, c1, bd * 0.56, 0.092, 'rock');
        playCompNote(c, now, c2, bd * 0.56, 0.076, 'rock');
      } else {
        playCompNote(c, now, c3, bd * 0.40, 0.056, 'rock');
      }
    } else {
      arpSeq = [c0, c1, c2, c3, c1, c2, c3, c2];
      playCompNote(c, now, arpSeq[s], bd * 0.84, (s === 0 || s === 4) ? 0.095 : 0.068, 'pop');
      if (s === 0 || s === 4) {
        playCompNote(c, now, c2, bd * 0.76, 0.062, 'pop');
      }
    }

    // 4. Combo Fever Shimmer Layer (subtle upper sparkle when player chains 8+ / 18+ combo!)
    if (!isLeadIn && comboTier >= 1) {
      if (s === 0 || s === 4 || (comboTier >= 2 && (s === 2 || s === 6))) {
        var topMidi = (s === 0 || s === 2 ? c2 : c3) + 12;
        if (topMidi > 84) topMidi -= 12;
        playCompNote(c, now, topMidi, bd * 0.74, comboTier >= 2 ? 0.044 : 0.032, 'ballad');
      }
    }
  }

  function playBackingChord(midiList, durSec, intensity, startOffsetSec) {
    var c = ensureCtx();
    if (!c || !backingBus || c.state !== 'running' || !midiList || !midiList.length) return;
    var off = startOffsetSec > 0 ? Math.min(0.12, startOffsetSec) : 0;
    playPadChord(midiList, durSec, (typeof intensity === 'number' ? intensity : 0.70) * 0.82, off);
    var v = buildAscendingVoicing(midiList);
    var vol = (typeof intensity === 'number' ? intensity : 0.72) * 0.56;
    playNote(v[0], vol * 0.88, Math.max(0.65, durSec * 0.80), false, off);
    playNote(v[2], vol * 0.62, Math.max(0.65, durSec * 0.80), false, off + 0.02);
  }

  function playSongPreview(midiList, style) {
    if (muted || isDocHidden() || !ctx || ctx.state !== 'running' || !midiList || !midiList.length) return;
    var v = buildAscendingVoicing(midiList);
    playPadChord(midiList, 1.35, 0.62);
    for (var i = 0; i < 4; i++) {
      playNote(v[i], 0.50, 0.78, false, i * 0.065);
    }
    if (style === 'phonk' || style === 'rock') {
      playKick(ctx, ctx.currentTime, 0.14, style === 'phonk');
    }
  }

  // Play the song's REAL opening chorus hook (~2 bars / 8 beats) with warm backing chords!
  // allowUnlock=false (passive boot/switch): zero pre-gesture AudioContext instantiation!
  // allowUnlock=true (explicit #btn-preview tap): unlocks & awaits async resume() cleanly on first tap!
  function playSongMelodyPreview(song, style, speedMult, allowUnlock) {
    if (muted || isDocHidden() || !song || !song.melody || !song.melody.notes) return 0;
    var c = allowUnlock ? ensureCtx() : ctx;
    if (!c || !guideBus) return 0;

    cancelPending();
    stopBackingVoices(false);
    var myReqId = previewReqId;

    function runPreview() {
      if (muted || isDocHidden() || !ctx || ctx.state !== 'running' || previewReqId !== myReqId) return 0;
      var bpm = (song.bpm || 92) * (speedMult || 1.0);
      var beatSec = 60 / Math.max(50, Math.min(180, bpm));
      var maxBeat = 8.0;
      var notes = song.melody.notes;
      var backing = song.backing || [];
      var scheduled = 0;

      for (var bi = 0; bi < backing.length; bi++) {
        var ch = backing[bi];
        if (ch.beat >= maxBeat) break;
        (function (chordObj) {
          scheduleTimer(function () {
            if (muted || isDocHidden() || previewReqId !== myReqId) return;
            playPadChord(chordObj.notes, Math.min(3.0, (chordObj.dur || 4) * beatSec), 0.62, 0);
          }, Math.round(chordObj.beat * beatSec * 1000));
        })(ch);
      }

      for (var ni = 0; ni < notes.length; ni++) {
        var n = notes[ni];
        if (n.beat >= maxBeat) break;
        scheduled += 1;
        (function (noteObj) {
          var delayMs = Math.round(noteObj.beat * beatSec * 1000);
          var durS = Math.max(0.18, Math.min(2.2, (noteObj.dur || 0.5) * beatSec));
          if (delayMs <= 4) {
            playGuideMelodyNote(noteObj.midi, durS, style, 0.92, 0, false);
            previewNotesPlayed += 1;
          } else {
            scheduleTimer(function () {
              if (muted || isDocHidden() || previewReqId !== myReqId) return;
              playGuideMelodyNote(noteObj.midi, durS, style, 0.92, 0, false);
              previewNotesPlayed += 1;
            }, delayMs);
          }
        })(n);
      }
      return scheduled;
    }

    if (c.state === 'running') {
      return runPreview();
    }
    if (!allowUnlock) return 0;

    try {
      var rp = c.resume();
      if (rp && typeof rp.then === 'function') {
        rp.then(function () {
          primeIosBuffer(c);
          runPreview();
        }, function () {});
      }
    } catch (e) {}
    return 1;
  }

  function playHoldComplete(midi) {
    var c = ensureCtx();
    if (!c || !leadBus || c.state !== 'running' || bgVoiceList.length >= MAX_BG_VOICES - 1) return;
    var now = c.currentTime;
    var osc = c.createOscillator();
    var g = createZeroGain(c);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(midiToFreq(midi + 12), now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.068, now + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0006, now + 0.26);
    osc.connect(g);
    g.connect(leadBus);
    registerVoice(osc, [osc, g], g, [osc], false, true, undefined, 0.068);
    osc.start(now);
    osc.stop(now + 0.28);
  }

  function playBeatPulse(isDownbeat, isFestiveBell) {
    var c = ensureCtx();
    if (!c || !backingBus || c.state !== 'running') return;
    var now = c.currentTime;
    playKick(c, now, isDownbeat ? 0.22 : 0.14, false);
    if (isFestiveBell && bgVoiceList.length < MAX_BG_VOICES - 1) {
      var bell = c.createOscillator();
      var bg = createZeroGain(c);
      bell.type = 'sine';
      bell.frequency.setValueAtTime(isDownbeat ? 3136 : 2637, now);
      bg.gain.setValueAtTime(0.024, now);
      bg.gain.exponentialRampToValueAtTime(0.0005, now + 0.08);
      bell.connect(bg);
      bg.connect(backingBus);
      registerVoice(bell, [bell, bg], bg, [bell], false, true, undefined, 0.024);
      bell.start(now);
      bell.stop(now + 0.09);
    }
  }

  function playMissThud(midi) {
    var c = ensureCtx();
    if (!c || !leadBus || c.state !== 'running') return;
    var now = c.currentTime;
    var osc = c.createOscillator();
    var g = createZeroGain(c);
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.exponentialRampToValueAtTime(92, now + 0.065);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.052, now + 0.003);
    g.gain.exponentialRampToValueAtTime(0.0008, now + 0.085);
    osc.connect(g);
    g.connect(leadBus);
    registerVoice(osc, [osc, g], g, [osc], false, true, undefined, 0.052);
    osc.start(now);
    osc.stop(now + 0.095);
  }

  function playFanfare(isGold) {
    if (muted || isDocHidden()) return;
    var notes = isGold ? [60, 64, 67, 72, 76] : [60, 64, 67, 72];
    playPadChord([48, 52, 55, 60], 1.7, 0.70);
    for (var i = 0; i < notes.length; i++) {
      playNote(notes[i], 0.80, 1.25, true, i * 0.072);
    }
  }

  function getDebugStats() {
    return {
      hasCtx: !!ctx,
      state: ctx ? ctx.state : 'uninitialized',
      muted: muted,
      timbre: timbre,
      leadVoices: leadVoiceList.length,
      guideVoices: guideVoiceList.length,
      bgVoices: bgVoiceList.length,
      heldCount: Object.keys(heldVoices).length,
      guideNotesPlayed: guideNotesPlayed,
      previewNotesPlayed: previewNotesPlayed,
      hasHallReverb: !!hallSend,
      stereoHallReverb: typeof (ctx && ctx.createChannelMerger) === 'function',
      hasBandEngine: true,
      hasMelodyGuide: true,
      ios12PeakClamp: true
    };
  }

  global.PIANO_SFX = {
    unlock: ensureCtx,
    cancelPending: cancelPending,
    stopGuideVoices: stopGuideVoices,
    stopBackingVoices: stopBackingVoices,
    stopAllLeadVoices: stopAllLeadVoices,
    stopAllVoices: stopAllVoices,
    suspendForBackground: suspendForBackground,
    startHeldNote: startHeldNote,
    releaseHeldNote: releaseHeldNote,
    releaseAllHeldNotes: releaseAllHeldNotes,
    playHoldComplete: playHoldComplete,
    playNote: playNote,
    playGuideMelodyNote: playGuideMelodyNote,
    playBackingChord: playBackingChord,
    playPadChord: playPadChord,
    playBandStep: playBandStep,
    playSongPreview: playSongPreview,
    playSongMelodyPreview: playSongMelodyPreview,
    playBeatPulse: playBeatPulse,
    playMissThud: playMissThud,
    playFanfare: playFanfare,
    setTimbre: setTimbre,
    getTimbre: getTimbre,
    setMuted: setMuted,
    isMuted: isMuted,
    getDebugStats: getDebugStats
  };
})(window);
