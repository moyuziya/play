/* Sausage Zero Tolerance Audio Director Engine (window.ZGAudio)
 * Pure ES5 classic script (Chrome 61+ / iOS Safari 12+ offline safe).
 * Primary playback: pooled HTMLAudioElement loading 13 local 44.1kHz MP3 assets (./assets/audio/*.mp3).
 * Secondary safety net: lightweight WebAudio tactile micro-fallback (65ms lookahead / 30ms fade-out)
 * when an audio file is unavailable or throttled before decode.
 * Mandatory visibilitychange + pagehide background pause/resume guards.
 */
(function (root) {
  'use strict';

  var DEFAULT_BASE = './assets/audio/';

  var BGM_MAP = {
    kitchen: 'bgm_kitchen.mp3',
    bgm_kitchen: 'bgm_kitchen.mp3',
    museum: 'bgm_museum.mp3',
    bgm_museum: 'bgm_museum.mp3'
  };

  var SFX_CONFIG = {
    opera_win:   { file: 'sfx_opera_win.mp3',   pool: 2, gain: 0.95, cooldown: 250, duckBgm: 3200 },
    pan_whip:    { file: 'sfx_pan_whip.mp3',    pool: 3, gain: 0.78, cooldown: 55,  duckBgm: 0 },
    slap_wet:    { file: 'sfx_slap_wet.mp3',    pool: 4, gain: 0.85, cooldown: 40,  duckBgm: 0 },
    brick_clack: { file: 'sfx_brick_clack.mp3', pool: 4, gain: 0.78, cooldown: 40,  duckBgm: 0 },
    chopstick:   { file: 'sfx_chopstick.mp3',   pool: 3, gain: 0.72, cooldown: 60,  duckBgm: 0 },
    near_miss:   { file: 'sfx_near_miss.mp3',   pool: 2, gain: 0.90, cooldown: 220, duckBgm: 650 },
    burnt_pop:   { file: 'sfx_burnt_pop.mp3',   pool: 2, gain: 0.88, cooldown: 140, duckBgm: 0 },
    bonk_comic:  { file: 'sfx_bonk_comic.mp3',  pool: 3, gain: 0.88, cooldown: 95,  duckBgm: 0 },
    ui_tap:      { file: 'sfx_ui_tap.mp3',      pool: 4, gain: 0.65, cooldown: 35,  duckBgm: 0 },
    star_chime:  { file: 'sfx_star_chime.mp3',  pool: 2, gain: 0.86, cooldown: 160, duckBgm: 450 }
  };

  var SFX_ALIASES = {
    sfx_opera_win: 'opera_win',
    victory: 'opera_win',
    sfx_pan_whip: 'pan_whip',
    sfx_slap_wet: 'slap_wet',
    impact: 'slap_wet',
    slap: 'slap_wet',
    sfx_brick_clack: 'brick_clack',
    clack: 'brick_clack',
    sfx_chopstick: 'chopstick',
    respawn: 'chopstick',
    sfx_near_miss: 'near_miss',
    sfx_burnt_pop: 'burnt_pop',
    hazard_pop: 'burnt_pop',
    sfx_bonk_comic: 'bonk_comic',
    target_bonk: 'bonk_comic',
    bonk: 'bonk_comic',
    sfx_ui_tap: 'ui_tap',
    click: 'ui_tap',
    tap: 'ui_tap',
    sfx_star_chime: 'star_chime',
    chime: 'star_chime',
    star: 'star_chime'
  };

  var SIZZLE_FILE = 'sfx_sizzle.mp3';

  var BGM_BASE_VOL = 0.44;
  var SIZZLE_MAX_VOL = 0.42;
  var SFX_MASTER_VOL = 0.88;
  var FADE_STEP_MS = 45;
  var MAX_FALLBACK_VOICES = 10;
  var FALLBACK_LOOKAHEAD = 0.065;
  var FALLBACK_FADEOUT = 0.030;

  var basePath = DEFAULT_BASE;
  var initialized = false;
  var unlocked = false;
  var muted = false;
  var suspended = false;
  var listenersBound = false;

  var bgmPool = {};
  var sfxPools = {};
  var sizzleEl = null;
  var sizzleFailed = false;

  var desiredBgm = null;
  var currentBgmKey = null;
  var bgmFadeTimer = null;
  var bgmDuckFactor = 1.0;
  var bgmDuckTimer = null;
  var bgmRestoreTimer = null;

  var sizzleTarget = 0;
  var sizzleCurrent = 0;
  var sizzleRampTimer = null;

  var lastPlayedAt = {};
  var failedCount = 0;
  var loadedCount = 0;

  // Lightweight WebAudio micro-fallback state
  var waCtx = null;
  var waMaster = null;
  var waLimiter = null;
  var waNoiseBuf = null;
  var waVoices = 0;
  var waPrimed = false;

  // MP3 asset availability: standalone web/host builds ship ./assets/audio/*.mp3 and set the flag.
  // Offline light packages ship no audio files, so we must never request them (zero 404 noise).
  var hasMp3 = false;

  // Procedural (no-file) engine state used when hasMp3 is false
  var procBgmTimer = null;
  var procBgmKey = null;
  var procBgmStep = 0;
  var procBgmGain = null;
  var procSizzleSrc = null;
  var procSizzleGain = null;
  var procSizzleFilter = null;
  var procNoiseLoop = null;

  function clamp(v, lo, hi) {
    if (typeof v !== 'number' || isNaN(v)) return lo;
    return v < lo ? lo : (v > hi ? hi : v);
  }

  function isDocHidden() {
    return typeof document !== 'undefined' && !!document.hidden;
  }

  function canMakeAudioElement() {
    return typeof Audio === 'function' || (typeof document !== 'undefined' && typeof document.createElement === 'function');
  }

  function safePlayElement(el, onFail) {
    if (!el || typeof el.play !== 'function') {
      if (onFail) onFail(null);
      return;
    }
    try {
      var res = el.play();
      if (res && typeof res.then === 'function') {
        res.then(function () {}, function (err) {
          if (onFail) onFail(err);
        });
      }
    } catch (e) {
      if (onFail) onFail(e);
    }
  }

  function safePauseElement(el) {
    if (!el || typeof el.pause !== 'function') return;
    try {
      el.pause();
    } catch (e) {}
  }

  function setNoPreservePitch(el) {
    try {
      if ('preservesPitch' in el) el.preservesPitch = false;
      if ('mozPreservesPitch' in el) el.mozPreservesPitch = false;
      if ('webkitPreservesPitch' in el) el.webkitPreservesPitch = false;
    } catch (e) {}
  }

  function detectMp3Assets() {
    try {
      if (root.ZG_HAS_MP3_ASSETS === true) return true;
      if (typeof document !== 'undefined') {
        var b = document.body;
        if (b && typeof b.getAttribute === 'function' && b.getAttribute('data-zg-mp3') === '1') return true;
        var h = document.documentElement;
        if (h && typeof h.getAttribute === 'function' && h.getAttribute('data-zg-mp3') === '1') return true;
      }
    } catch (e) {}
    return false;
  }

  function createElementEntry(relFile, loop) {
    var entry = {
      el: null,
      file: relFile,
      ready: false,
      failed: false
    };
    if (!hasMp3) {
      entry.failed = true;
      return entry;
    }
    if (!canMakeAudioElement()) {
      entry.failed = true;
      return entry;
    }
    try {
      var el = typeof Audio === 'function' ? new Audio() : document.createElement('audio');
      el.preload = 'auto';
      el.loop = !!loop;
      setNoPreservePitch(el);
      if (typeof el.addEventListener === 'function') {
        el.addEventListener('canplaythrough', function () {
          if (!entry.ready) {
            entry.ready = true;
            loadedCount++;
          }
        });
        el.addEventListener('loadeddata', function () {
          if (!entry.ready) {
            entry.ready = true;
            loadedCount++;
          }
        });
        el.addEventListener('error', function () {
          if (!entry.failed) {
            entry.failed = true;
            failedCount++;
          }
        });
      }
      el.src = basePath + relFile;
      if (typeof el.load === 'function') {
        try { el.load(); } catch (e) {}
      }
      entry.el = el;
    } catch (err) {
      entry.failed = true;
      failedCount++;
    }
    return entry;
  }

  // ---------------------------------------------------------------------------
  // Lightweight WebAudio Tactile Micro-Fallback (65ms lookahead, 30ms fade-out)
  // ---------------------------------------------------------------------------
  function ensureFallbackCtx() {
    if (muted || suspended || isDocHidden()) return null;
    if (!waCtx) {
      var AC = root.AudioContext || root.webkitAudioContext;
      if (!AC) return null;
      try {
        waCtx = new AC();
        waMaster = waCtx.createGain();
        waMaster.gain.value = 0.42;
        if (typeof waCtx.createDynamicsCompressor === 'function') {
          waLimiter = waCtx.createDynamicsCompressor();
          waLimiter.threshold.value = -10;
          waLimiter.ratio.value = 8;
          waMaster.connect(waLimiter);
          waLimiter.connect(waCtx.destination);
        } else {
          waMaster.connect(waCtx.destination);
        }
        var len = Math.floor(waCtx.sampleRate * 0.18);
        waNoiseBuf = waCtx.createBuffer(1, len, waCtx.sampleRate);
        var ch = waNoiseBuf.getChannelData(0);
        for (var i = 0; i < len; i++) {
          ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.45));
        }
      } catch (e) {
        waCtx = null;
        return null;
      }
    }
    if (waCtx.state === 'suspended' && typeof waCtx.resume === 'function') {
      try {
        var rp = waCtx.resume();
        if (rp && typeof rp.then === 'function') rp.then(function () { primeFallback(); }, function () {});
      } catch (e) {}
    } else if (waCtx.state === 'running') {
      primeFallback();
    }
    return waCtx;
  }

  function primeFallback() {
    if (waPrimed || !waCtx || waCtx.state !== 'running' || isDocHidden()) return;
    waPrimed = true;
    try {
      var b = waCtx.createBuffer(1, 1, 22050);
      var s = waCtx.createBufferSource();
      s.buffer = b;
      s.connect(waCtx.destination);
      s.start(0);
    } catch (e) {}
  }

  function trackFallbackVoice(node, disconnectList) {
    waVoices++;
    node.onended = function () {
      waVoices = waVoices > 0 ? waVoices - 1 : 0;
      for (var i = 0; i < disconnectList.length; i++) {
        try { disconnectList[i].disconnect(); } catch (e) {}
      }
    };
  }

  function playFallbackTick(key, vol, pitchRate) {
    var c = ensureFallbackCtx();
    if (!c || c.state !== 'running' || waVoices >= MAX_FALLBACK_VOICES) return;
    var rate = clamp(pitchRate || 1.0, 0.65, 1.65);
    var v = clamp((vol === undefined ? 1.0 : vol) * 0.34, 0.02, 0.55);
    // Use 65ms lookahead for musical fanfare/chime scheduling, immediate 6ms for tactile percussive hits
    var isMusical = (key === 'opera_win' || key === 'star_chime' || key === 'near_miss');
    var t0 = c.currentTime + (isMusical ? FALLBACK_LOOKAHEAD : 0.006);

    if (key === 'opera_win' || key === 'star_chime') {
      var notes = key === 'opera_win' ? [261.63, 329.63, 392.0, 523.25] : [587.33, 880.0, 1174.66];
      var stepDur = key === 'opera_win' ? 0.14 : 0.08;
      var holdDur = key === 'opera_win' ? 0.42 : 0.22;
      for (var n = 0; n < notes.length; n++) {
        if (waVoices >= MAX_FALLBACK_VOICES) break;
        var st = t0 + n * stepDur;
        var osc = c.createOscillator();
        var g = c.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(notes[n] * rate, st);
        g.gain.setValueAtTime(0.0001, st);
        g.gain.linearRampToValueAtTime(v * 0.65, st + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, st + holdDur + FALLBACK_FADEOUT);
        osc.connect(g);
        g.connect(waMaster);
        trackFallbackVoice(osc, [osc, g]);
        osc.start(st);
        osc.stop(st + holdDur + FALLBACK_FADEOUT + 0.01);
      }
      return;
    }

    // Crisp tactile micro-tick / thud / whoosh with mandatory 30ms fade-out
    var o = c.createOscillator();
    var gn = c.createGain();
    var fStart = 320;
    var fEnd = 120;
    var bodyDur = 0.065;
    if (key === 'ui_tap' || key === 'chopstick') {
      fStart = 680; fEnd = 240; bodyDur = 0.038;
    } else if (key === 'brick_clack') {
      fStart = 420; fEnd = 140; bodyDur = 0.055;
    } else if (key === 'slap_wet') {
      fStart = 210; fEnd = 78; bodyDur = 0.085;
    } else if (key === 'bonk_comic') {
      fStart = 340; fEnd = 520; bodyDur = 0.11;
    } else if (key === 'near_miss') {
      fStart = 540; fEnd = 415; bodyDur = 0.16;
    } else if (key === 'pan_whip' || key === 'burnt_pop') {
      fStart = 280; fEnd = 92; bodyDur = 0.095;
    }
    o.type = key === 'bonk_comic' ? 'sine' : 'triangle';
    o.frequency.setValueAtTime(fStart * rate, t0);
    o.frequency.exponentialRampToValueAtTime(Math.max(40, fEnd * rate), t0 + bodyDur);
    gn.gain.setValueAtTime(0.0001, t0);
    gn.gain.linearRampToValueAtTime(v, t0 + 0.005);
    gn.gain.setValueAtTime(v * 0.5, t0 + bodyDur);
    gn.gain.exponentialRampToValueAtTime(0.0001, t0 + bodyDur + FALLBACK_FADEOUT);
    o.connect(gn);
    gn.connect(waMaster);
    trackFallbackVoice(o, [o, gn]);
    o.start(t0);
    o.stop(t0 + bodyDur + FALLBACK_FADEOUT + 0.01);

    if ((key === 'pan_whip' || key === 'burnt_pop' || key === 'slap_wet') && waNoiseBuf && waVoices < MAX_FALLBACK_VOICES) {
      var ns = c.createBufferSource();
      var flt = c.createBiquadFilter();
      var ng = c.createGain();
      ns.buffer = waNoiseBuf;
      flt.type = 'bandpass';
      flt.frequency.setValueAtTime(key === 'slap_wet' ? 1100 : 2100, t0);
      ng.gain.setValueAtTime(0.0001, t0);
      ng.gain.linearRampToValueAtTime(v * 0.45, t0 + 0.005);
      ng.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.07 + FALLBACK_FADEOUT);
      ns.connect(flt);
      flt.connect(ng);
      ng.connect(waMaster);
      trackFallbackVoice(ns, [ns, flt, ng]);
      ns.start(t0);
      ns.stop(t0 + 0.075 + FALLBACK_FADEOUT);
    }
  }

  // ---------------------------------------------------------------------------
  // BGM Mixing, Crossfade & Victory Ducking
  // ---------------------------------------------------------------------------
  function resolveBgmKey(name) {
    if (!name) return 'kitchen';
    var k = String(name).toLowerCase();
    if (k === 'bgm_kitchen' || k === 'kitchen') return 'kitchen';
    if (k === 'bgm_museum' || k === 'museum') return 'museum';
    return 'kitchen';
  }

  function resolveSfxKey(name) {
    if (!name) return null;
    var k = String(name).toLowerCase();
    if (SFX_CONFIG[k]) return k;
    if (SFX_ALIASES[k]) return SFX_ALIASES[k];
    return null;
  }

  // ---------------------------------------------------------------------------
  // Procedural no-file engine (XHS offline package): WebAudio pluck BGM + noise sizzle.
  // NOTE: this is runtime DSP synthesis, NOT recorded audio; disclosed as such in AUDIO_PROVENANCE.json.
  // Set window.ZG_PROCEDURAL_BGM = false to keep XHS BGM silent.
  // ---------------------------------------------------------------------------
  var PROC_PATTERNS = {
    kitchen: {
      stepMs: 235, wave: 'triangle',
      bass: [98.0, 0, 130.81, 0, 110.0, 0, 146.83, 0, 98.0, 0, 130.81, 0, 110.0, 0, 123.47, 0],
      mel: [392.0, 0, 493.88, 587.33, 0, 523.25, 440.0, 0, 392.0, 0, 349.23, 392.0, 0, 329.63, 293.66, 0]
    },
    museum: {
      stepMs: 260, wave: 'sine',
      bass: [73.42, 0, 0, 87.31, 0, 0, 98.0, 0, 0, 87.31, 0, 0, 73.42, 0, 0, 110.0, 0, 0],
      mel: [587.33, 0, 698.46, 0, 880.0, 0, 783.99, 0, 698.46, 0, 587.33, 0, 659.25, 0, 523.25, 0, 587.33, 0]
    }
  };

  function procNoteAt(c, freq, when, dur, vol, type, dest) {
    if (!freq || waVoices >= MAX_FALLBACK_VOICES) return;
    var o = c.createOscillator();
    var g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, when);
    g.gain.setValueAtTime(0.0001, when);
    g.gain.linearRampToValueAtTime(vol, when + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, when + dur + FALLBACK_FADEOUT);
    o.connect(g);
    g.connect(dest);
    trackFallbackVoice(o, [o, g]);
    o.start(when);
    o.stop(when + dur + FALLBACK_FADEOUT + 0.01);
  }

  function procBgmTick() {
    if (muted || suspended || isDocHidden() || !procBgmKey) return;
    var c = waCtx;
    if (!c || c.state !== 'running' || !procBgmGain) return;
    var pat = PROC_PATTERNS[procBgmKey];
    if (!pat) return;
    var when = c.currentTime + FALLBACK_LOOKAHEAD;
    var i = procBgmStep % pat.mel.length;
    var j = procBgmStep % pat.bass.length;
    procBgmStep++;
    procNoteAt(c, pat.bass[j], when, 0.30, 0.22, 'sine', procBgmGain);
    procNoteAt(c, pat.mel[i], when, 0.26, 0.15, pat.wave, procBgmGain);
    try { procBgmGain.gain.value = clamp(0.55 * bgmDuckFactor, 0, 1); } catch (e) {}
  }

  function procBgmStart(key) {
    if (root.ZG_PROCEDURAL_BGM === false) return;
    if (procBgmTimer && procBgmKey === key) return;
    var c = ensureFallbackCtx();
    if (!c) return;
    if (!procBgmGain) {
      try {
        procBgmGain = c.createGain();
        procBgmGain.gain.value = 0.55;
        procBgmGain.connect(waMaster);
      } catch (e) { procBgmGain = null; return; }
    }
    if (procBgmTimer) { clearInterval(procBgmTimer); procBgmTimer = null; }
    procBgmKey = key;
    procBgmStep = 0;
    currentBgmKey = key;
    procBgmTimer = setInterval(procBgmTick, (PROC_PATTERNS[key] || PROC_PATTERNS.kitchen).stepMs);
  }

  function procBgmStop() {
    if (procBgmTimer) { clearInterval(procBgmTimer); procBgmTimer = null; }
    procBgmKey = null;
  }

  function procSizzleStop() {
    if (procSizzleSrc) {
      try { procSizzleSrc.stop(); } catch (e) {}
      try { procSizzleSrc.disconnect(); } catch (e2) {}
      procSizzleSrc = null;
    }
  }

  function stepProcSizzle() {
    if (muted || suspended || isDocHidden() || !unlocked || sizzleTarget <= 0.015) {
      procSizzleStop();
      sizzleCurrent = 0;
      return;
    }
    var c = ensureFallbackCtx();
    if (!c || c.state !== 'running') return;
    if (!procSizzleSrc) {
      try {
        if (!procNoiseLoop) {
          var len = Math.floor(c.sampleRate * 1.2);
          procNoiseLoop = c.createBuffer(1, len, c.sampleRate);
          var d = procNoiseLoop.getChannelData(0);
          for (var i = 0; i < len; i++) {
            var pop = (Math.random() < 0.0009) ? (Math.random() * 2 - 1) * 1.6 : 0;
            d[i] = (Math.random() * 2 - 1) * 0.55 + pop;
          }
        }
        procSizzleSrc = c.createBufferSource();
        procSizzleSrc.buffer = procNoiseLoop;
        procSizzleSrc.loop = true;
        procSizzleFilter = c.createBiquadFilter();
        procSizzleFilter.type = 'highpass';
        procSizzleFilter.frequency.value = 3200;
        procSizzleGain = c.createGain();
        procSizzleGain.gain.value = 0.0001;
        procSizzleSrc.connect(procSizzleFilter);
        procSizzleFilter.connect(procSizzleGain);
        procSizzleGain.connect(waMaster);
        procSizzleSrc.start(0);
      } catch (e) {
        procSizzleSrc = null;
        return;
      }
    }
    try {
      sizzleCurrent = sizzleTarget;
      procSizzleGain.gain.setTargetAtTime(clamp(sizzleTarget * 0.30, 0.0001, 0.45), c.currentTime, 0.06);
    } catch (e) {}
  }

  function procStopAll() {
    procBgmStop();
    procSizzleStop();
  }

  function applyBgmVolume() {
    if (!hasMp3) {
      if (procBgmGain) {
        try { procBgmGain.gain.value = (muted || suspended || isDocHidden()) ? 0 : clamp(0.55 * bgmDuckFactor, 0, 1); } catch (e) {}
      }
      return;
    }
    if (!currentBgmKey || !bgmPool[currentBgmKey]) return;
    var entry = bgmPool[currentBgmKey];
    if (!entry.el || entry.failed) return;
    var target = (muted || suspended || isDocHidden()) ? 0 : clamp(BGM_BASE_VOL * bgmDuckFactor, 0, 1);
    try {
      entry.el.volume = target;
    } catch (e) {}
  }

  function clearDuckTimers() {
    if (bgmDuckTimer) {
      clearTimeout(bgmDuckTimer);
      bgmDuckTimer = null;
    }
    if (bgmRestoreTimer) {
      clearInterval(bgmRestoreTimer);
      bgmRestoreTimer = null;
    }
  }

  function duckBgmTemporarily(ms) {
    if (!ms || ms <= 0) return;
    clearDuckTimers();
    bgmDuckFactor = 0.20;
    applyBgmVolume();
    bgmDuckTimer = setTimeout(function () {
      bgmDuckTimer = null;
      var step = 0;
      var steps = 10;
      bgmRestoreTimer = setInterval(function () {
        step++;
        bgmDuckFactor = 0.20 + (0.80 * (step / steps));
        applyBgmVolume();
        if (step >= steps) {
          bgmDuckFactor = 1.0;
          applyBgmVolume();
          clearInterval(bgmRestoreTimer);
          bgmRestoreTimer = null;
        }
      }, 55);
    }, ms);
  }

  function startBgmNow(key) {
    if (muted || suspended || isDocHidden() || !unlocked) return;
    if (!hasMp3) {
      procBgmStart(key);
      return;
    }
    var nextEntry = bgmPool[key];
    if (!nextEntry || !nextEntry.el || nextEntry.failed) return;

    if (bgmFadeTimer) {
      clearInterval(bgmFadeTimer);
      bgmFadeTimer = null;
    }

    var prevKey = currentBgmKey;
    var prevEntry = (prevKey && prevKey !== key) ? bgmPool[prevKey] : null;
    currentBgmKey = key;

    var targetVol = clamp(BGM_BASE_VOL * bgmDuckFactor, 0, 1);
    if (!prevEntry || !prevEntry.el) {
      try {
        nextEntry.el.loop = true;
        if (nextEntry.el.paused) {
          nextEntry.el.volume = 0.02;
          safePlayElement(nextEntry.el, function () {});
        }
      } catch (e) {}
      var s0 = 0;
      bgmFadeTimer = setInterval(function () {
        s0++;
        if (muted || suspended || isDocHidden() || currentBgmKey !== key) {
          clearInterval(bgmFadeTimer);
          bgmFadeTimer = null;
          return;
        }
        var t = Math.min(1, s0 / 8);
        try { nextEntry.el.volume = clamp(BGM_BASE_VOL * bgmDuckFactor * t, 0, 1); } catch (e) {}
        if (t >= 1) {
          clearInterval(bgmFadeTimer);
          bgmFadeTimer = null;
        }
      }, FADE_STEP_MS);
      return;
    }

    // Smooth crossfade between kitchen & museum loops
    var prevStartVol = 0.25;
    try { prevStartVol = prevEntry.el.volume; } catch (e) {}
    try {
      nextEntry.el.loop = true;
      nextEntry.el.currentTime = 0;
      nextEntry.el.volume = 0.01;
      safePlayElement(nextEntry.el, function () {});
    } catch (e) {}

    var step = 0;
    var totalSteps = 12;
    bgmFadeTimer = setInterval(function () {
      step++;
      if (muted || suspended || isDocHidden() || currentBgmKey !== key) {
        clearInterval(bgmFadeTimer);
        bgmFadeTimer = null;
        return;
      }
      var p = Math.min(1, step / totalSteps);
      try {
        nextEntry.el.volume = clamp(targetVol * p, 0, 1);
        prevEntry.el.volume = clamp(prevStartVol * (1 - p), 0, 1);
      } catch (e) {}
      if (p >= 1) {
        safePauseElement(prevEntry.el);
        try { prevEntry.el.currentTime = 0; } catch (e) {}
        clearInterval(bgmFadeTimer);
        bgmFadeTimer = null;
      }
    }, FADE_STEP_MS);
  }

  // ---------------------------------------------------------------------------
  // Continuous Dynamic Sizzle Loop
  // ---------------------------------------------------------------------------
  function stepSizzleRamp() {
    if (!hasMp3 || !sizzleEl || sizzleFailed) {
      stepProcSizzle();
      return;
    }
    if (muted || suspended || isDocHidden() || !unlocked || !sizzleEl || sizzleFailed) {
      if (sizzleEl) safePauseElement(sizzleEl);
      sizzleCurrent = 0;
      if (sizzleRampTimer) {
        clearInterval(sizzleRampTimer);
        sizzleRampTimer = null;
      }
      return;
    }
    var diff = sizzleTarget - sizzleCurrent;
    if (Math.abs(diff) < 0.02) {
      sizzleCurrent = sizzleTarget;
    } else {
      sizzleCurrent += diff * 0.30;
    }
    if (sizzleCurrent <= 0.015) {
      sizzleCurrent = 0;
      safePauseElement(sizzleEl);
      if (sizzleTarget <= 0.015 && sizzleRampTimer) {
        clearInterval(sizzleRampTimer);
        sizzleRampTimer = null;
      }
      return;
    }
    try {
      sizzleEl.loop = true;
      sizzleEl.volume = clamp(sizzleCurrent * SIZZLE_MAX_VOL, 0, 1);
      sizzleEl.playbackRate = clamp(0.94 + sizzleCurrent * 0.20, 0.85, 1.25);
      if (sizzleEl.paused) {
        safePlayElement(sizzleEl, function () {});
      }
    } catch (e) {}
    if (Math.abs(sizzleTarget - sizzleCurrent) < 0.01 && sizzleRampTimer) {
      clearInterval(sizzleRampTimer);
      sizzleRampTimer = null;
    }
  }

  // ---------------------------------------------------------------------------
  // Lifecycle & Gesture Unlock Wiring
  // ---------------------------------------------------------------------------
  function onFirstUserGesture() {
    unlock();
    if (unlocked && typeof document !== 'undefined' && document.removeEventListener) {
      document.removeEventListener('pointerdown', onFirstUserGesture, true);
      document.removeEventListener('touchstart', onFirstUserGesture, true);
      document.removeEventListener('mousedown', onFirstUserGesture, true);
      document.removeEventListener('keydown', onFirstUserGesture, true);
    }
  }

  function bindGlobalListeners() {
    if (listenersBound) return;
    listenersBound = true;
    if (typeof document !== 'undefined' && document.addEventListener) {
      document.addEventListener('pointerdown', onFirstUserGesture, true);
      document.addEventListener('touchstart', onFirstUserGesture, true);
      document.addEventListener('mousedown', onFirstUserGesture, true);
      document.addEventListener('keydown', onFirstUserGesture, true);
      document.addEventListener('visibilitychange', function () {
        if (document.hidden) {
          suspend();
        } else {
          resume();
        }
      });
    }
    if (typeof root.addEventListener === 'function') {
      root.addEventListener('pagehide', function () {
        suspend();
      });
      root.addEventListener('pageshow', function () {
        if (!isDocHidden()) {
          resume();
        }
      });
      root.addEventListener('beforeunload', function () {
        suspend();
      });
    }
  }

  // ---------------------------------------------------------------------------
  // Public API
  // ---------------------------------------------------------------------------
  function init(options) {
    if (options && typeof options.basePath === 'string' && options.basePath) {
      basePath = options.basePath;
      if (basePath.charAt(basePath.length - 1) !== '/') basePath += '/';
    }
    bindGlobalListeners();
    if (initialized) return ZGAudio;
    initialized = true;
    hasMp3 = detectMp3Assets();

    // Build BGM elements
    bgmPool.kitchen = createElementEntry(BGM_MAP.kitchen, true);
    bgmPool.museum = createElementEntry(BGM_MAP.museum, true);

    // Build looping sizzle element
    var siz = createElementEntry(SIZZLE_FILE, true);
    sizzleEl = siz.el;
    sizzleFailed = siz.failed;
    if (sizzleEl && typeof sizzleEl.addEventListener === 'function') {
      sizzleEl.addEventListener('error', function () {
        sizzleFailed = true;
      });
    }

    // Build pooled SFX banks
    var keys = Object.keys(SFX_CONFIG);
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      var cfg = SFX_CONFIG[k];
      var entries = [];
      for (var p = 0; p < cfg.pool; p++) {
        entries.push(createElementEntry(cfg.file, false));
      }
      sfxPools[k] = {
        entries: entries,
        cursor: 0
      };
    }

    return ZGAudio;
  }

  function unlock() {
    if (!initialized) init();
    if (isDocHidden()) return false;
    unlocked = true;

    // Prime WebAudio context if already allocated or needed
    if (!muted && !suspended) {
      ensureFallbackCtx();
    }

    // Start queued BGM immediately upon gesture unlock
    if (desiredBgm && !muted && !suspended) {
      startBgmNow(desiredBgm);
    }
    if (sizzleTarget > 0.015 && !muted && !suspended) {
      stepSizzleRamp();
    }
    return true;
  }

  function setMuted(flag) {
    var next = !!flag;
    if (muted === next) return;
    muted = next;
    if (muted) {
      procStopAll();
      clearDuckTimers();
      bgmDuckFactor = 1.0;
      if (bgmFadeTimer) { clearInterval(bgmFadeTimer); bgmFadeTimer = null; }
      if (sizzleRampTimer) { clearInterval(sizzleRampTimer); sizzleRampTimer = null; }
      var bk = Object.keys(bgmPool);
      for (var i = 0; i < bk.length; i++) {
        if (bgmPool[bk[i]] && bgmPool[bk[i]].el) safePauseElement(bgmPool[bk[i]].el);
      }
      if (sizzleEl) safePauseElement(sizzleEl);
      var sk = Object.keys(sfxPools);
      for (var j = 0; j < sk.length; j++) {
        var list = sfxPools[sk[j]].entries;
        for (var m = 0; m < list.length; m++) {
          if (list[m] && list[m].el) safePauseElement(list[m].el);
        }
      }
      if (waCtx && typeof waCtx.suspend === 'function' && waCtx.state === 'running') {
        try {
          var sp = waCtx.suspend();
          if (sp && typeof sp.catch === 'function') sp.catch(function () {});
        } catch (e) {}
      }
    } else if (!suspended && !isDocHidden()) {
      ensureFallbackCtx();
      if (unlocked && desiredBgm) {
        startBgmNow(desiredBgm);
      }
      if (unlocked && sizzleTarget > 0.015) {
        if (!sizzleRampTimer) sizzleRampTimer = setInterval(stepSizzleRamp, FADE_STEP_MS);
        stepSizzleRamp();
      }
    }
  }

  function isMuted() {
    return muted;
  }

  function playBgm(trackName) {
    if (!initialized) init();
    var key = resolveBgmKey(trackName);
    desiredBgm = key;
    if (muted || suspended || isDocHidden() || !unlocked) return;
    if (currentBgmKey === key && bgmPool[key] && bgmPool[key].el && !bgmPool[key].el.paused) {
      applyBgmVolume();
      return;
    }
    startBgmNow(key);
  }

  function stopBgm() {
    desiredBgm = null;
    procBgmStop();
    clearDuckTimers();
    bgmDuckFactor = 1.0;
    if (bgmFadeTimer) {
      clearInterval(bgmFadeTimer);
      bgmFadeTimer = null;
    }
    var bk = Object.keys(bgmPool);
    for (var i = 0; i < bk.length; i++) {
      var entry = bgmPool[bk[i]];
      if (entry && entry.el) {
        safePauseElement(entry.el);
        try { entry.el.currentTime = 0; } catch (e) {}
      }
    }
    currentBgmKey = null;
  }

  function setSizzle(intensity0to1) {
    if (!initialized) init();
    sizzleTarget = clamp(intensity0to1, 0, 1);
    if (!hasMp3 || !sizzleEl || sizzleFailed) {
      stepProcSizzle();
      return;
    }
    if (muted || suspended || isDocHidden() || !unlocked) {
      if (sizzleEl) safePauseElement(sizzleEl);
      return;
    }
    if (!sizzleRampTimer) {
      sizzleRampTimer = setInterval(stepSizzleRamp, FADE_STEP_MS);
    }
    stepSizzleRamp();
  }

  function playSfx(name, volume, pitchRate) {
    if (!initialized) init();
    if (!unlocked || muted || suspended || isDocHidden()) return;
    var key = resolveSfxKey(name);
    if (!key) return;

    var cfg = SFX_CONFIG[key];
    var nowMs = Date.now();
    if (lastPlayedAt[key] && (nowMs - lastPlayedAt[key]) < cfg.cooldown) {
      return;
    }
    lastPlayedAt[key] = nowMs;

    var vol = clamp(volume === undefined ? 1.0 : volume, 0, 1);
    var rate = clamp(pitchRate === undefined ? 1.0 : pitchRate, 0.65, 1.65);

    if (cfg.duckBgm > 0) {
      duckBgmTemporarily(cfg.duckBgm);
    }

    var bank = sfxPools[key];
    var chosen = null;
    if (bank && bank.entries.length > 0) {
      var len = bank.entries.length;
      for (var n = 0; n < len; n++) {
        var idx = (bank.cursor + n) % len;
        var cand = bank.entries[idx];
        if (cand && cand.el && !cand.failed) {
          chosen = cand;
          bank.cursor = (idx + 1) % len;
          break;
        }
      }
    }

    if (chosen && chosen.el) {
      var el = chosen.el;
      try {
        el.volume = clamp(vol * cfg.gain * SFX_MASTER_VOL, 0, 1);
        el.playbackRate = rate;
        setNoPreservePitch(el);
        try { el.currentTime = 0; } catch (e) {}
        safePlayElement(el, function (err) {
          if (err && (err.name === 'AbortError' || err.name === 'NotAllowedError')) return;
          // Graceful fallback if asset failed to decode or was stripped
          playFallbackTick(key, vol * cfg.gain, rate);
        });
        return;
      } catch (err) {}
    }

    // Fallback tactile tick only if MP3 bank failed/unavailable
    playFallbackTick(key, vol * cfg.gain, rate);
  }

  function suspend() {
    if (suspended) return;
    suspended = true;
    procStopAll();
    clearDuckTimers();
    bgmDuckFactor = 1.0;
    if (bgmFadeTimer) { clearInterval(bgmFadeTimer); bgmFadeTimer = null; }
    if (sizzleRampTimer) { clearInterval(sizzleRampTimer); sizzleRampTimer = null; }
    var bk = Object.keys(bgmPool);
    for (var i = 0; i < bk.length; i++) {
      if (bgmPool[bk[i]] && bgmPool[bk[i]].el) safePauseElement(bgmPool[bk[i]].el);
    }
    if (sizzleEl) safePauseElement(sizzleEl);
    var sk = Object.keys(sfxPools);
    for (var j = 0; j < sk.length; j++) {
      var list = sfxPools[sk[j]].entries;
      for (var m = 0; m < list.length; m++) {
        if (list[m] && list[m].el) safePauseElement(list[m].el);
      }
    }
    if (waCtx && typeof waCtx.suspend === 'function' && waCtx.state === 'running') {
      try {
        var sp = waCtx.suspend();
        if (sp && typeof sp.catch === 'function') sp.catch(function () {});
      } catch (e) {}
    }
  }

  function resume() {
    if (!suspended) return;
    suspended = false;
    if (muted || isDocHidden()) return;
    if (waCtx && waCtx.state === 'suspended' && typeof waCtx.resume === 'function') {
      try {
        var rp = waCtx.resume();
        if (rp && typeof rp.then === 'function') rp.then(function () {}, function () {});
      } catch (e) {}
    }
    if (unlocked && desiredBgm) {
      startBgmNow(desiredBgm);
    }
    if (unlocked && sizzleTarget > 0.015) {
      if (!sizzleRampTimer) sizzleRampTimer = setInterval(stepSizzleRamp, FADE_STEP_MS);
      stepSizzleRamp();
    }
  }

  function getState() {
    return {
      initialized: initialized,
      unlocked: unlocked,
      muted: muted,
      suspended: suspended,
      currentBgm: currentBgmKey,
      desiredBgm: desiredBgm,
      sizzleTarget: sizzleTarget,
      hasMp3: hasMp3,
      assetsLoaded: loadedCount,
      assetsFailed: failedCount
    };
  }

  var ZGAudio = {
    init: init,
    unlock: unlock,
    setMuted: setMuted,
    isMuted: isMuted,
    playBgm: playBgm,
    stopBgm: stopBgm,
    setSizzle: setSizzle,
    playSfx: playSfx,
    suspend: suspend,
    resume: resume,
    getState: getState,
    ASSETS: [
      'bgm_kitchen.mp3',
      'bgm_museum.mp3',
      'sfx_opera_win.mp3',
      'sfx_sizzle.mp3',
      'sfx_pan_whip.mp3',
      'sfx_slap_wet.mp3',
      'sfx_brick_clack.mp3',
      'sfx_chopstick.mp3',
      'sfx_near_miss.mp3',
      'sfx_burnt_pop.mp3',
      'sfx_bonk_comic.mp3',
      'sfx_ui_tap.mp3',
      'sfx_star_chime.mp3'
    ]
  };

  root.ZGAudio = ZGAudio;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = ZGAudio;
  }
})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));
