/* Blind Keycaps: Custom Lab v4.2 (L4) - Pure ES5, strict DOM builders, safeInt + allowlist save,
 * 11 Chapters (330 Prompts / 66 Mastery Stars across QWERTY & T9), 12 Themes, 12 Switches x 3 Plates (36 Acoustics),
 * Split Key-Down/Key-Up Physics, 2P Face-to-Face T9 Split & Pass-and-Play Relay Duels,
 * #1 Champion Shadow Rival + Shared Pass Sync, Free ASMR Sound Test Sandbox, Endless Survival, 20 Bounties!
 */
(function (global) {
  'use strict';

  var LOC = global.BLIND_LOCALE;
  var WORDS = global.BLIND_WORDS || [];
  var LAB = global.BLIND_LAB || { CHAPTERS: [], THEMES: [], SWITCHES: [], PLATES: [], BOUNTIES: [], RANKS: [], MAX_STARS: 66 };
  var SFX = global.BLIND_SFX;
  var B = global.YumoBridge || global.XhsBridge || {
    isFeedRail: function () { return false; },
    haptic: function () {},
    isLeaderboardReady: function () { return Promise.resolve(false); },
    isRewardReady: function () { return Promise.resolve(false); },
    isNativeShareReady: function () { return Promise.resolve(false); },
    enableCloseRetention: function () {},
    submitScore: function () { return Promise.resolve({ ok: false }); },
    loadLeaderboard: function () { return Promise.resolve({ ok: false }); },
    getTopChampion: function () { return Promise.resolve({ ok: false }); },
    syncSharedPass: function () { return Promise.resolve({ ok: false }); },
    triggerReward: function () { return Promise.resolve({ ok: false }); },
    triggerNativeShare: function () { return Promise.resolve({ ok: false }); }
  };

  var STORAGE_KEY = 'yumo_blind_lab_v3_' + (LOC && LOC.lang === 'en' ? 'en' : 'cn');
  var ROUND_SIZE = 5;

  // Authentic 10u Staggered Mobile QWERTY Layout
  var QWERTY_ROWS = [
    ['Q','W','E','R','T','Y','U','I','O','P'],
    ['A','S','D','F','G','H','J','K','L'],
    ['SHIFT','Z','X','C','V','B','N','M','BKSP']
  ];
  var QWERTY_POS = {};
  (function () {
    var offsets = [0, 0.5, 1.5];
    for (var r = 0; r < QWERTY_ROWS.length; r++) {
      var li = 0;
      for (var c = 0; c < QWERTY_ROWS[r].length; c++) {
        var ch = QWERTY_ROWS[r][c];
        if (ch !== 'SHIFT' && ch !== 'BKSP') {
          QWERTY_POS[ch] = { r: r, c: li + offsets[r] };
          li++;
        }
      }
    }
  })();

  // Authentic 3x3 T9 Keypad Mapping
  var NINE_ROWS = [
    [{ k: '1', sub: '@/' },  { k: '2', sub: 'ABC' },  { k: '3', sub: 'DEF' }],
    [{ k: '4', sub: 'GHI' }, { k: '5', sub: 'JKL' },  { k: '6', sub: 'MNO' }],
    [{ k: '7', sub: 'PQRS' },{ k: '8', sub: 'TUV' },  { k: '9', sub: 'WXYZ' }]
  ];
  var NINE_POS = {};
  var LETTER_TO_T9 = {};
  (function () {
    for (var r = 0; r < NINE_ROWS.length; r++) {
      for (var c = 0; c < NINE_ROWS[r].length; c++) {
        var cell = NINE_ROWS[r][c];
        NINE_POS[cell.k] = { r: r, c: c };
        for (var j = 0; j < cell.sub.length; j++) {
          var ch = cell.sub.charAt(j);
          if (ch >= 'A' && ch <= 'Z') LETTER_TO_T9[ch] = cell.k;
        }
      }
    }
  })();

  function hasOwn(obj, key) {
    return !!(obj && typeof key === 'string' && Object.prototype.hasOwnProperty.call(obj, key));
  }

  function clearEl(el) { while (el && el.firstChild) el.removeChild(el.firstChild); }
  function mkEl(tag, cls, txt) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt !== undefined && txt !== null) n.textContent = String(txt);
    return n;
  }
  function mkSvgIcon(w, h, paths, opacity) {
    var svgRef = document.querySelector('svg');
    var ns = (svgRef && svgRef.namespaceURI) ? svgRef.namespaceURI : ('ht' + 'tp://www.w3.org/2000/svg');
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('width', String(w));
    svg.setAttribute('height', String(h));
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2.2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    if (opacity) svg.style.opacity = String(opacity);
    for (var i = 0; i < paths.length; i++) {
      var p = paths[i];
      var el = document.createElementNS(ns, p.tag);
      for (var ak in p.attrs) {
        if (Object.prototype.hasOwnProperty.call(p.attrs, ak)) el.setAttribute(ak, p.attrs[ak]);
      }
      svg.appendChild(el);
    }
    return svg;
  }

  function safeInt(v, defVal, minV, maxV) {
    var n = Number(v);
    if (!isFinite(n)) return defVal;
    n = Math.floor(n);
    if (typeof minV === 'number' && n < minV) n = minV;
    if (typeof maxV === 'number' && n > maxV) n = maxV;
    return n;
  }

  function sanitizeBoolMap(obj, allowMap) {
    var out = {};
    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return out;
    for (var k in obj) {
      if (hasOwn(obj, k) && obj[k] === true && (!allowMap || hasOwn(allowMap, k))) {
        out[k] = true;
      }
    }
    return out;
  }

  function getLocalDayNum() {
    var d = new Date();
    return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
  }

  function getQueryParam(name) {
    var q = (global.location && global.location.search ? global.location.search : '').replace(/^\?/, '');
    if (!q) return '';
    var parts = q.split('&');
    for (var i = 0; i < parts.length; i++) {
      var kv = parts[i].split('=');
      if (kv[0] === name) {
        try { return decodeURIComponent(kv[1] || ''); } catch (e) { return kv[1] || ''; }
      }
    }
    return '';
  }

  function pinyinToT9(pinyin) {
    var out = '';
    var s = String(pinyin || '').toUpperCase();
    for (var i = 0; i < s.length; i++) {
      var mapped = LETTER_TO_T9[s.charAt(i)];
      if (mapped) out += mapped;
    }
    return out;
  }

  function keyDistance(a, b, mode) {
    if (a === b) return { d: 0, dx: 0, dy: 0, cls: 'hit' };
    var pos = mode === '9' ? NINE_POS : QWERTY_POS;
    var pa = pos[a], pb = pos[b];
    if (!pa || !pb) return { d: 9, dx: 0, dy: 0, cls: 'far' };
    var dx = pa.c - pb.c;
    var dy = pa.r - pb.r;
    var dist = Math.sqrt(dx * dx + dy * dy);
    var nearThresh = mode === '9' ? 1.45 : 1.38;
    return { d: dist, dx: dx, dy: dy, cls: dist <= nearThresh ? 'near' : 'far' };
  }

  function imul32(a, b) {
    if (typeof Math.imul === 'function') return Math.imul(a, b);
    return ((a & 0xffff) * b + ((((a >>> 16) * b) & 0xffff) << 16)) | 0;
  }

  function getDailySeed() {
    var d = new Date();
    return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
  }

  function pickDailyDeck() {
    var seed = getDailySeed();
    var indices = [];
    for (var i = 0; i < WORDS.length; i++) indices.push(i);
    var x = (imul32(seed, 1664525) + 1013904223) >>> 0;
    for (var k = indices.length - 1; k > 0; k--) {
      x = (imul32(x, 1664525) + 1013904223) >>> 0;
      var j = x % (k + 1);
      var tmp = indices[k]; indices[k] = indices[j]; indices[j] = tmp;
    }
    var out = [];
    if (seed === 20261226 && WORDS.length > 0) {
      out.push(WORDS[0]);
      for (var m = 0; m < indices.length && out.length < 5; m++) {
        if (indices[m] !== 0) out.push(WORDS[indices[m]]);
      }
      return out;
    }
    for (var n = 0; n < indices.length && out.length < 5; n++) out.push(WORDS[indices[n]]);
    return out;
  }

  function pickChapterDeck(chapterId, excludeId) {
    var pool = [];
    for (var i = 0; i < WORDS.length; i++) {
      if (WORDS[i].pack === chapterId) pool.push(WORDS[i]);
    }
    if (pool.length === 0) pool = WORDS.slice();
    for (var k = pool.length - 1; k > 0; k--) {
      var j = Math.floor(Math.random() * (k + 1));
      var tmp = pool[k]; pool[k] = pool[j]; pool[j] = tmp;
    }
    if (excludeId && pool.length > 1 && pool[0].id === excludeId) {
      var sw = pool[0]; pool[0] = pool[1]; pool[1] = sw;
    }
    return pool.slice(0, ROUND_SIZE);
  }

  function pickDuelDeck() {
    // Prioritize 2027 viral slang + meme + office classics for maximum comedy!
    var hotPool = [];
    for (var i = 0; i < WORDS.length; i++) {
      var pk = WORDS[i].pack;
      if (pk === 'ch11_viral27' || pk === 'ch02_meme' || pk === 'ch01_office') hotPool.push(WORDS[i]);
    }
    if (hotPool.length < ROUND_SIZE) hotPool = WORDS.slice();
    for (var k = hotPool.length - 1; k > 0; k--) {
      var j = Math.floor(Math.random() * (k + 1));
      var tmp = hotPool[k]; hotPool[k] = hotPool[j]; hotPool[j] = tmp;
    }
    return hotPool.slice(0, ROUND_SIZE);
  }

  function pickEndlessWord(stepIdx, usedMap) {
    var maxDiff = stepIdx < 4 ? 1 : (stepIdx < 9 ? 2 : 3);
    var minDiff = stepIdx >= 12 ? 2 : 1;
    var pool = [];
    for (var i = 0; i < WORDS.length; i++) {
      var ch = LAB.CHAPTERS[WORDS[i].chapterIdx];
      var df = ch ? ch.diff : 1;
      if (df >= minDiff && df <= maxDiff && !usedMap[WORDS[i].id]) pool.push(WORDS[i]);
    }
    if (pool.length === 0) {
      for (var j = 0; j < WORDS.length; j++) {
        if (!usedMap[WORDS[j].id]) pool.push(WORDS[j]);
      }
    }
    if (pool.length === 0) pool = WORDS;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  // ==================== PERSISTENT LAB META SAVE (STRICT ALLOWLIST + SAFEINT) ====================
  function defaultMeta() {
    var swUnlocked = {};
    for (var i = 0; i < LAB.SWITCHES.length; i++) {
      if (LAB.SWITCHES[i].cost === 0) swUnlocked[LAB.SWITCHES[i].id] = true;
    }
    return {
      caps: 60,
      unlockedThemes: { ivory: true, graphite: true, glacier: true, festive: true },
      unlockedSwitches: swUnlocked,
      equippedTheme: 'ivory',
      equippedSwitchIdx: 0,
      equippedPlate: 'fr4',
      chapters: {},
      claimedBounties: {},
      perfectWords: 0,
      bestEndless: 0,
      bestSpeedX10: 0,
      dailyWins: 0,
      dailyStreak: 0,
      bestDailyStreak: 0,
      lastDailyDayNum: 0,
      duelsPlayed: 0,
      duelRewardDayNum: 0,
      duelRewardCountToday: 0,
      sandboxTaps: 0,
      keyStats: {},
      pb26: 0,
      pb9: 0
    };
  }

  function loadMeta() {
    var def = defaultMeta();
    var validThemes = {};
    for (var vt = 0; vt < LAB.THEMES.length; vt++) validThemes[LAB.THEMES[vt].id] = true;
    var validSwitches = {};
    for (var vs = 0; vs < LAB.SWITCHES.length; vs++) validSwitches[LAB.SWITCHES[vs].id] = true;
    var validPlates = {};
    for (var vp = 0; vp < LAB.PLATES.length; vp++) validPlates[LAB.PLATES[vp].id] = true;
    var validChapters = {};
    for (var vc = 0; vc < LAB.CHAPTERS.length; vc++) validChapters[LAB.CHAPTERS[vc].id] = true;
    var validBounties = {};
    for (var vb = 0; vb < LAB.BOUNTIES.length; vb++) validBounties[LAB.BOUNTIES[vb].id] = true;

    try {
      var raw = global.localStorage && global.localStorage.getItem(STORAGE_KEY);
      if (!raw && global.localStorage) {
        var oldTh = global.localStorage.getItem('yumo_blind_theme');
        if (oldTh && hasOwn(def.unlockedThemes, oldTh)) def.equippedTheme = oldTh;
        var oldSw = safeInt(global.localStorage.getItem('yumo_blind_sw'), 0, 0, 7);
        def.equippedSwitchIdx = oldSw;
        var oldPb26 = Number(global.localStorage.getItem('yumo_blind_pb_26') || 0);
        if (isFinite(oldPb26) && oldPb26 > 0 && oldPb26 <= 100) def.pb26 = Math.round(oldPb26 * 10) / 10;
        var oldPb9 = Number(global.localStorage.getItem('yumo_blind_pb_9') || 0);
        if (isFinite(oldPb9) && oldPb9 > 0 && oldPb9 <= 100) def.pb9 = Math.round(oldPb9 * 10) / 10;
        return def;
      }
      if (!raw) return def;
      var p = JSON.parse(raw);
      if (!p || typeof p !== 'object' || Array.isArray(p)) return def;

      def.caps = safeInt(p.caps, 60, 0, 9999999);
      def.unlockedThemes = sanitizeBoolMap(p.unlockedThemes, validThemes);
      def.unlockedThemes.ivory = true; def.unlockedThemes.graphite = true;
      def.unlockedThemes.glacier = true; def.unlockedThemes.festive = true;

      def.unlockedSwitches = sanitizeBoolMap(p.unlockedSwitches, validSwitches);
      for (var si = 0; si < LAB.SWITCHES.length; si++) {
        if (LAB.SWITCHES[si].cost === 0) def.unlockedSwitches[LAB.SWITCHES[si].id] = true;
      }

      def.equippedTheme = (typeof p.equippedTheme === 'string' && hasOwn(validThemes, p.equippedTheme) && hasOwn(def.unlockedThemes, p.equippedTheme)) ? p.equippedTheme : 'ivory';
      var swIdx = safeInt(p.equippedSwitchIdx, 0, 0, LAB.SWITCHES.length - 1);
      if (LAB.SWITCHES[swIdx] && hasOwn(def.unlockedSwitches, LAB.SWITCHES[swIdx].id)) def.equippedSwitchIdx = swIdx;
      def.equippedPlate = (typeof p.equippedPlate === 'string' && hasOwn(validPlates, p.equippedPlate)) ? p.equippedPlate : 'fr4';

      def.claimedBounties = sanitizeBoolMap(p.claimedBounties, validBounties);
      def.perfectWords = safeInt(p.perfectWords, 0, 0, 999999);
      def.bestEndless = safeInt(p.bestEndless, 0, 0, 9999);
      def.bestSpeedX10 = safeInt(p.bestSpeedX10, 0, 0, 120);
      def.dailyWins = safeInt(p.dailyWins, 0, 0, 99999);
      def.dailyStreak = safeInt(p.dailyStreak, 0, 0, 9999);
      def.bestDailyStreak = Math.max(def.dailyStreak, safeInt(p.bestDailyStreak, 0, 0, 9999));
      def.lastDailyDayNum = safeInt(p.lastDailyDayNum, 0, 0, 999999);
      def.duelsPlayed = safeInt(p.duelsPlayed, 0, 0, 99999);
      def.duelRewardDayNum = safeInt(p.duelRewardDayNum, 0, 0, 999999);
      def.duelRewardCountToday = safeInt(p.duelRewardCountToday, 0, 0, 99);
      def.sandboxTaps = safeInt(p.sandboxTaps, 0, 0, 9999999);
      var pb26 = Number(p.pb26);
      if (isFinite(pb26) && pb26 >= 0 && pb26 <= 100) def.pb26 = Math.round(pb26 * 10) / 10;
      var pb9 = Number(p.pb9);
      if (isFinite(pb9) && pb9 >= 0 && pb9 <= 100) def.pb9 = Math.round(pb9 * 10) / 10;

      if (p.keyStats && typeof p.keyStats === 'object' && !Array.isArray(p.keyStats)) {
        for (var ks in p.keyStats) {
          if (!hasOwn(p.keyStats, ks) || !/^[A-Z]$/.test(ks)) continue;
          var ke = p.keyStats[ks];
          if (!ke || typeof ke !== 'object' || Array.isArray(ke)) continue;
          def.keyStats[ks] = { h: safeInt(ke.h, 0, 0, 999999), m: safeInt(ke.m, 0, 0, 999999) };
        }
      }

      if (p.chapters && typeof p.chapters === 'object' && !Array.isArray(p.chapters)) {
        for (var ck in p.chapters) {
          if (!hasOwn(p.chapters, ck)) continue;
          var parts = ck.split(':');
          if (parts.length !== 2 || !hasOwn(validChapters, parts[0]) || (parts[1] !== '26' && parts[1] !== '9')) continue;
          var ce = p.chapters[ck];
          if (!ce || typeof ce !== 'object' || Array.isArray(ce)) continue;
          if (typeof ce.stars !== 'number' || !isFinite(ce.stars) || ce.stars < 1 || ce.stars > 3) continue;
          var bAcc = Number(ce.bestAcc);
          if (!isFinite(bAcc)) bAcc = 0;
          def.chapters[ck] = { stars: Math.floor(ce.stars), bestAcc: Math.max(0, Math.min(100, Math.round(bAcc * 10) / 10)) };
        }
      }
    } catch (e) {}
    return def;
  }

  function saveMeta() {
    try {
      if (global.localStorage) global.localStorage.setItem(STORAGE_KEY, JSON.stringify(meta));
    } catch (e) {}
  }

  var meta = loadMeta();

  function getTotalStars() {
    var sum = 0;
    for (var k in meta.chapters) {
      if (Object.prototype.hasOwnProperty.call(meta.chapters, k)) sum += safeInt(meta.chapters[k].stars, 0, 0, 3);
    }
    return sum;
  }

  function getChaptersClearedCount(modeFilter) {
    var seen = {};
    for (var k in meta.chapters) {
      if (!Object.prototype.hasOwnProperty.call(meta.chapters, k)) continue;
      var parts = k.split(':');
      if (modeFilter && parts[1] !== modeFilter) continue;
      if (meta.chapters[k].stars >= 1) seen[parts[0]] = true;
    }
    return Object.keys(seen).length;
  }

  function getViral27Cleared() {
    var a = meta.chapters['ch11_viral27:26'];
    var b = meta.chapters['ch11_viral27:9'];
    return ((a && a.stars >= 1) || (b && b.stars >= 1)) ? 1 : 0;
  }

  function getUnlockedPremiumGearCount() {
    var cnt = 0;
    for (var i = 0; i < LAB.THEMES.length; i++) {
      if (LAB.THEMES[i].cost > 0 && meta.unlockedThemes[LAB.THEMES[i].id]) cnt++;
    }
    for (var j = 0; j < LAB.SWITCHES.length; j++) {
      if (LAB.SWITCHES[j].cost > 0 && meta.unlockedSwitches[LAB.SWITCHES[j].id]) cnt++;
    }
    return cnt;
  }

  function getRankName() {
    var st = getTotalStars();
    var out = LAB.RANKS[0] || { name: 'Rookie' };
    for (var i = 0; i < LAB.RANKS.length; i++) {
      if (st >= LAB.RANKS[i].minStars) out = LAB.RANKS[i];
    }
    return out.name;
  }

  function getActiveDailyStreak() {
    var today = getLocalDayNum();
    return (meta.lastDailyDayNum === today || meta.lastDailyDayNum === today - 1) ? meta.dailyStreak : 0;
  }

  function getPlateObj(id) {
    for (var i = 0; i < LAB.PLATES.length; i++) {
      if (LAB.PLATES[i].id === id) return LAB.PLATES[i];
    }
    return LAB.PLATES[0] || { id: 'fr4', name: 'FR4', desc: '' };
  }

  function getThemeObj(id) {
    for (var i = 0; i < LAB.THEMES.length; i++) {
      if (LAB.THEMES[i].id === id) return LAB.THEMES[i];
    }
    return LAB.THEMES[0] || { id: 'ivory', name: 'Ivory' };
  }

  function getBountyProgress(b) {
    var s = b.stat;
    if (s === 'chaptersCleared') return getChaptersClearedCount(null);
    if (s === 'viral27Cleared') return getViral27Cleared();
    if (s === 'duelsPlayed') return meta.duelsPlayed;
    if (s === 't9Cleared') return getChaptersClearedCount('9');
    if (s === 'totalStars') return getTotalStars();
    if (s === 'perfectWords') return meta.perfectWords;
    if (s === 'bestEndless') return meta.bestEndless;
    if (s === 'dailyWins') return meta.dailyWins;
    if (s === 'dailyStreak') return Math.max(meta.bestDailyStreak || 0, meta.dailyStreak || 0);
    if (s === 'bestSpeedX10') return meta.bestSpeedX10;
    if (s === 'unlockedGear') return getUnlockedPremiumGearCount();
    return 0;
  }

  function countClaimableBounties() {
    var n = 0;
    for (var i = 0; i < LAB.BOUNTIES.length; i++) {
      var b = LAB.BOUNTIES[i];
      if (!meta.claimedBounties[b.id] && getBountyProgress(b) >= b.target) n++;
    }
    return n;
  }

  function hasAffordableGear() {
    for (var i = 0; i < LAB.THEMES.length; i++) {
      if (LAB.THEMES[i].cost > 0 && !meta.unlockedThemes[LAB.THEMES[i].id] && meta.caps >= LAB.THEMES[i].cost) return true;
    }
    for (var j = 0; j < LAB.SWITCHES.length; j++) {
      if (LAB.SWITCHES[j].cost > 0 && !meta.unlockedSwitches[LAB.SWITCHES[j].id] && meta.caps >= LAB.SWITCHES[j].cost) return true;
    }
    return false;
  }

  // DOM References
  var appShell = document.getElementById('app-shell');
  var heroStage = document.getElementById('hero-stage');
  var heroPulseTimer = null;
  var waveTimer = null;
  var uiRankKicker = document.getElementById('ui-rank-kicker');
  var elAppTitle = document.getElementById('ui-app-title');
  var elAppSub = document.getElementById('ui-app-sub');
  var uiDailyHook = document.getElementById('ui-daily-hook');
  var btnDaily = document.getElementById('btn-daily');
  var btnMute = document.getElementById('btn-mute');
  var iconSoundOn = document.getElementById('icon-sound-on');
  var iconSoundOff = document.getElementById('icon-sound-off');
  var lblScore = document.getElementById('lbl-score');
  var lblRound = document.getElementById('lbl-round');
  var uiScore = document.getElementById('ui-score');
  var uiRound = document.getElementById('ui-round');
  var uiHearts = document.getElementById('ui-hearts');
  var uiCombo = document.getElementById('ui-combo');
  var btnLab = document.getElementById('btn-lab');
  var dotLab = document.getElementById('dot-lab');
  var btnSound = document.getElementById('btn-sound');
  var btnModeTop = document.getElementById('btn-mode-top');
  var btnLandDuel = document.getElementById('btn-land-duel');
  var btnLandMute = document.getElementById('btn-land-mute');
  var packStrip = document.getElementById('pack-strip');
  var uiBossBar = document.getElementById('ui-boss-bar');
  var uiBossFill = document.getElementById('ui-boss-fill');
  var uiBossText = document.getElementById('ui-boss-text');
  var uiModBadge = document.getElementById('ui-mod-badge');
  var uiRelayTag = document.getElementById('ui-relay-tag');
  var uiWord = document.getElementById('ui-word');
  var uiDelta = document.getElementById('ui-delta');
  var uiWaveBox = document.getElementById('ui-wave-box');
  var uiSlots = document.getElementById('ui-slots');
  var uiMeta = document.getElementById('ui-meta');
  var uiGearPill = document.getElementById('ui-gear-pill');
  var uiRoast = document.getElementById('ui-roast');
  var deskPanelTitle = document.getElementById('desk-panel-title');
  var deskPanelSub = document.getElementById('desk-panel-sub');
  var deskRigCard = document.getElementById('desk-rig-card');
  var deskHmWrap = document.getElementById('desk-hm-wrap');
  var deskQuickWrap = document.getElementById('desk-quick-wrap');
  var rcPosterCanvas = document.getElementById('rc-poster-canvas');
  var keyboardTray = document.getElementById('keyboard-tray');
  var kbdRows = document.getElementById('kbd-rows');
  var lgHit = document.getElementById('lg-hit');
  var lgNear = document.getElementById('lg-near');
  var lgFar = document.getElementById('lg-far');
  var lgMiss = document.getElementById('lg-miss');
  var lgHoming = document.getElementById('lg-homing');
  var btnNineBksp = document.getElementById('btn-nine-bksp');
  var btnLeftAction = document.getElementById('btn-left-action');
  var btnRightAction = document.getElementById('btn-right-action');
  var themeRow = document.getElementById('theme-row');

  // 2P Duel Arena & Modals
  var duelArena = document.getElementById('duel-arena');
  var d1Lbl = document.getElementById('d1-lbl');
  var d2Lbl = document.getElementById('d2-lbl');
  var d1Score = document.getElementById('d1-score');
  var d2Score = document.getElementById('d2-score');
  var d1Word = document.getElementById('d1-word');
  var d2Word = document.getElementById('d2-word');
  var d1Slots = document.getElementById('d1-slots');
  var d2Slots = document.getElementById('d2-slots');
  var d1Status = document.getElementById('d1-status');
  var d2Status = document.getElementById('d2-status');
  var d1Pad = document.getElementById('d1-pad');
  var d2Pad = document.getElementById('d2-pad');
  var d1Bksp = document.getElementById('d1-bksp');
  var d2Bksp = document.getElementById('d2-bksp');
  var btnDuelExit = document.getElementById('btn-duel-exit');
  var btnDuelMute = document.getElementById('btn-duel-mute');
  var duelRoundPill = document.getElementById('duel-round-pill');
  var duelTimerPill = document.getElementById('duel-timer-pill');
  var btnDuelNext = document.getElementById('btn-duel-next');

  var modalDuelPick = document.getElementById('modal-duel-pick');
  var duelPickTitle = document.getElementById('duel-pick-title');
  var duelPickSub = document.getElementById('duel-pick-sub');
  var duelPickList = document.getElementById('duel-pick-list');
  var btnDuelPickClose = document.getElementById('btn-duel-pick-close');

  var modalDuelHandoff = document.getElementById('modal-duel-handoff');
  var handoffTitle = document.getElementById('handoff-title');
  var handoffSub = document.getElementById('handoff-sub');
  var btnHandoffGo = document.getElementById('btn-handoff-go');

  var modalDuelReport = document.getElementById('modal-duel-report');
  var drSeries = document.getElementById('dr-series');
  var drTitle = document.getElementById('dr-title');
  var drSub = document.getElementById('dr-sub');
  var drPenalty = document.getElementById('dr-penalty');
  var drWinner = document.getElementById('dr-winner');
  var drCapsBanner = document.getElementById('dr-caps-banner');
  var drP1Col = document.getElementById('dr-p1-col');
  var drP2Col = document.getElementById('dr-p2-col');
  var drP1Name = document.getElementById('dr-p1-name');
  var drP2Name = document.getElementById('dr-p2-name');
  var drP1Acc = document.getElementById('dr-p1-acc');
  var drP2Acc = document.getElementById('dr-p2-acc');
  var drP1Meta = document.getElementById('dr-p1-meta');
  var drP2Meta = document.getElementById('dr-p2-meta');
  var drP1Worst = document.getElementById('dr-p1-worst');
  var drP2Worst = document.getElementById('dr-p2-worst');
  var drHistory = document.getElementById('dr-history');
  var drShareBox = document.getElementById('dr-share-box');
  var btnDrShare = document.getElementById('btn-dr-share');
  var btnDrSolo = document.getElementById('btn-dr-solo');
  var btnDrRematch = document.getElementById('btn-dr-rematch');

  // Lab, Solo Receipt & Rank Modals
  var modalLab = document.getElementById('modal-lab');
  var labTitle = document.getElementById('lab-title');
  var labSub = document.getElementById('lab-sub');
  var btnLabClose = document.getElementById('btn-lab-close');
  var tabLabChapters = document.getElementById('tab-lab-chapters');
  var tabLabGear = document.getElementById('tab-lab-gear');
  var tabLabBounties = document.getElementById('tab-lab-bounties');
  var dotTabBounties = document.getElementById('dot-tab-bounties');
  var labToast = document.getElementById('lab-toast');
  var labModeRow = document.getElementById('lab-mode-row');
  var labList = document.getElementById('lab-list');

  var modalReport = document.getElementById('modal-report');
  var rcSeries = document.getElementById('rc-series');
  var rcTitle = document.getElementById('rc-title');
  var rcSub = document.getElementById('rc-sub');
  var rcStamp = document.getElementById('rc-stamp');
  var rcAcc = document.getElementById('rc-acc');
  var rcRank = document.getElementById('rc-rank');
  var rcPb = document.getElementById('rc-pb');
  var rcBossBadge = document.getElementById('rc-boss-badge');
  var rcCapsBanner = document.getElementById('rc-caps-banner');
  var rcKScore = document.getElementById('rc-k-score');
  var rcVScore = document.getElementById('rc-v-score');
  var rcKSpeed = document.getElementById('rc-k-speed');
  var rcVSpeed = document.getElementById('rc-v-speed');
  var rcKPerf = document.getElementById('rc-k-perf');
  var rcVPerf = document.getElementById('rc-v-perf');
  var rcDrift = document.getElementById('rc-drift');
  var rcWorstCard = document.getElementById('rc-worst-card');
  var rcHistory = document.getElementById('rc-history');
  var shareBox = document.getElementById('share-box');
  var btnRcShare = document.getElementById('btn-rc-share');
  var btnRcRank = document.getElementById('btn-rc-rank');
  var btnRcReward = document.getElementById('btn-rc-reward');
  var btnRcFlip = document.getElementById('btn-rc-flip');
  var btnRcLab = document.getElementById('btn-rc-lab');
  var dotRcLab = document.getElementById('dot-rc-lab');
  var btnRcReplay = document.getElementById('btn-rc-replay');

  var modalRank = document.getElementById('modal-rank');
  var rankTitle = document.getElementById('rank-title');
  var rankMine = document.getElementById('rank-mine');
  var rankList = document.getElementById('rank-list');
  var btnRankClose = document.getElementById('btn-rank-close');
  var uiToast = document.getElementById('ui-toast');

  var state = {
    mode: '26',            // '26' | '9'
    runType: 'daily',      // 'daily' | 'chapter' | 'endless' | 'sandbox' | 'duel_relay' | 'duel_split'
    chapterId: 'ch01_office',
    labTab: 'chapters',
    labGearSub: 'themes',
    labModeView: '26',
    deck: [],
    wordIdx: 0,
    typed: [],
    revealed: false,
    reportSettled: false,
    settledReceipt: null,
    usedPhysicalKbd: false,
    runPerfectWords: 0,
    hiddenAtTs: 0,
    score: 0,
    combo: 0,
    maxCombo: 0,
    endlessHearts: 3,
    endlessCleared: 0,
    endlessUsed: {},
    wordStartTs: 0,
    totalKeyTimeMs: 0,
    totalKeysTyped: 0,
    totalKeysActuallyTyped: 0,
    totalHits: 0,
    totalNears: 0,
    totalFars: 0,
    driftDxSum: 0,
    driftCount: 0,
    history: [],
    sandboxLastKey: '',
    boss: null,            // { nickname, score, scoreNote, source }
    relayTurn: 1,          // 1 | 2
    relayP1Snap: null,
    duelReportSettled: false,
    lastDuelKind: 'split', // 'split' | 'relay26' | 'relay9'
    activeMod: '',         // '' | 'nobksp' | 'blitz' | 'flash' | 'master'
    blitzLeftSec: 0,
    blitzTimer: null,
    flashTimer: null,
    duelShareText: '',
    lastShareText: '',
    xhsRankAvailable: false,
    xhsRewardAvailable: false,
    xhsShareAvailable: false,
    toastTimer: null,
    labToastTimer: null,
    lastTouchMs: 0
  };

  var duelSplit = {
    active: false,
    deck: [],
    wordIdx: 0,
    revealed: false,
    firstFinisher: 0,
    countdownSec: 0,
    countdownTimer: null,
    autoNextTimer: null,
    p1: null,
    p2: null
  };

  var keyElMap = {};
  var keyDownTsMap = {};
  var typingSlotEls = [];
  var builtSlotKey = '';

  function showToast(msg) {
    if (!uiToast) return;
    uiToast.textContent = msg;
    uiToast.classList.add('is-show');
    if (state.toastTimer) clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(function () { uiToast.classList.remove('is-show'); }, 1800);
  }

  function showLabToast(msg) {
    if (!labToast) return;
    labToast.textContent = msg;
    labToast.classList.remove('is-hidden');
    if (state.labToastTimer) clearTimeout(state.labToastTimer);
    state.labToastTimer = setTimeout(function () { labToast.classList.add('is-hidden'); }, 2200);
  }

  function currentItem() { return state.deck[state.wordIdx] || WORDS[0]; }
  function currentTargetSeq() {
    var it = currentItem();
    return state.mode === '9' ? pinyinToT9(it.pinyin) : String(it.pinyin || '').toUpperCase();
  }
  function sizeClassForLen(len) {
    if (len >= 13) return 'is-ultra';
    if (len >= 10) return 'is-compact';
    return '';
  }

  function clearWordModTimers() {
    if (state.blitzTimer) { clearInterval(state.blitzTimer); state.blitzTimer = null; }
    if (state.flashTimer) { clearTimeout(state.flashTimer); state.flashTimer = null; }
    if (uiWord) uiWord.classList.remove('is-flashed');
  }

  function resolveActiveModifier() {
    if (state.runType === 'chapter') {
      for (var i = 0; i < LAB.CHAPTERS.length; i++) {
        if (LAB.CHAPTERS[i].id === state.chapterId) return LAB.CHAPTERS[i].mod || '';
      }
    } else if (state.runType === 'endless') {
      if (state.endlessCleared >= 9) return 'master';
      if (state.endlessCleared >= 4) return 'flash';
    }
    return '';
  }

  function syncModBadge() {
    if (!uiModBadge) return;
    var mod = state.activeMod;
    if (!mod || state.runType === 'sandbox' || state.runType === 'duel_relay' || state.runType === 'duel_split') {
      uiModBadge.classList.add('is-hidden');
      uiModBadge.classList.remove('is-urgent');
      return;
    }
    uiModBadge.classList.remove('is-hidden');
    if (mod === 'nobksp') {
      uiModBadge.textContent = LOC.modNobkspBadge;
      uiModBadge.classList.remove('is-urgent');
    } else if (mod === 'flash') {
      uiModBadge.textContent = LOC.modFlashBadge;
      uiModBadge.classList.remove('is-urgent');
    } else if (mod === 'blitz') {
      uiModBadge.textContent = LOC.modBlitzBadgeFmt(state.blitzLeftSec);
      uiModBadge.classList.toggle('is-urgent', state.blitzLeftSec <= 4);
    } else if (mod === 'master') {
      uiModBadge.textContent = LOC.modMasterBadgeFmt(state.blitzLeftSec);
      uiModBadge.classList.toggle('is-urgent', state.blitzLeftSec <= 4);
    }
  }

  function armWordModifiers() {
    clearWordModTimers();
    state.activeMod = resolveActiveModifier();
    var mod = state.activeMod;
    if (mod === 'blitz' || mod === 'master') {
      state.blitzLeftSec = 12;
      syncModBadge();
      state.blitzTimer = setInterval(function () {
        if (document.hidden || state.revealed || isModalOpen() || duelSplit.active) return;
        state.blitzLeftSec -= 1;
        syncModBadge();
        if (state.blitzLeftSec <= 0) {
          clearWordModTimers();
          if (!state.revealed) finalizeCurrentWord();
        }
      }, 1000);
    } else if (mod === 'flash') {
      syncModBadge();
      var armFlash = function () {
        state.flashTimer = setTimeout(function () {
          if (state.revealed) return;
          if (document.hidden || isModalOpen() || duelSplit.active) {
            armFlash();
            return;
          }
          if (uiWord) uiWord.classList.add('is-flashed');
        }, 2200);
      };
      armFlash();
    } else {
      syncModBadge();
    }
  }

  function clearDuelTimers() {
    if (duelSplit.countdownTimer) { clearInterval(duelSplit.countdownTimer); duelSplit.countdownTimer = null; }
    if (duelSplit.autoNextTimer) { clearTimeout(duelSplit.autoNextTimer); duelSplit.autoNextTimer = null; }
  }

  function computeLbScore(accRound, speedCapped, rawScore, mode) {
    var modeMul = mode === '26' ? 1.15 : 1.0;
    var speedBonus = Math.min(800, Math.round(speedCapped * 110));
    return Math.min(999999, Math.round((accRound * 100 + speedBonus + Math.min(1080, rawScore * 8)) * modeMul));
  }

  function syncBossStrip() {
    if (!uiBossBar || !uiBossText || !uiBossFill) return;
    var showBoss = !!(state.boss && (state.runType === 'daily' || state.runType === 'chapter'));
    uiBossBar.classList.toggle('is-hidden', !showBoss);
    if (!showBoss) return;
    uiBossText.textContent = LOC.bossBarFmt(state.boss.nickname, state.boss.score, state.boss.scoreNote);
    var livePower = 0;
    if (state.totalKeysTyped > 0) {
      var accNow = (state.totalHits / state.totalKeysTyped) * 100;
      var spdNow = (state.totalKeyTimeMs > 0 && state.totalKeysActuallyTyped > 0) ? Math.min(12.0, state.totalKeysActuallyTyped / (state.totalKeyTimeMs / 1000)) : 0;
      var doneWords = Math.max(1, state.wordIdx + (state.revealed ? 1 : 0));
      var projScore = Math.round((state.score / doneWords) * ROUND_SIZE);
      livePower = computeLbScore(accNow, spdNow, projScore, state.mode);
    }
    var pct = state.boss.score > 0 ? Math.min(100, Math.round((livePower / state.boss.score) * 100)) : 0;
    uiBossFill.style.width = pct + '%';
  }

  function syncMetaHud() {
    var st = getTotalStars();
    var rk = getRankName();
    if (uiRankKicker) {
      uiRankKicker.textContent = LOC.rankPillFmt(rk, st, LAB.MAX_STARS) + ' · ' + LOC.capsFmt(meta.caps);
    }
    if (uiDailyHook) {
      var today = getLocalDayNum();
      var done = meta.lastDailyDayNum === today;
      var streak = getActiveDailyStreak();
      uiDailyHook.textContent = done ? LOC.dailyHookDoneFmt(streak) : LOC.dailyHookOpenFmt(streak);
      uiDailyHook.classList.toggle('is-done', done);
    }
    var hasB = countClaimableBounties() > 0;
    var hasDot = hasB || hasAffordableGear();
    if (dotLab) dotLab.classList.toggle('is-hidden', !hasDot);
    if (dotTabBounties) dotTabBounties.classList.toggle('is-hidden', !hasB);
    if (dotRcLab) dotRcLab.classList.toggle('is-hidden', !hasDot);
  }

  function buildHeatmapEl() {
    var hmCard = mkEl('div', 'hm-card');
    var totalHmKeys = 0, weakKey = '', weakAcc = 101;
    for (var hk in meta.keyStats) {
      if (!hasOwn(meta.keyStats, hk)) continue;
      var hs = meta.keyStats[hk];
      var ht = (hs.h || 0) + (hs.m || 0);
      if (ht > 0) {
        totalHmKeys += ht;
        var ha = Math.round(((hs.h || 0) / ht) * 100);
        if (ha < 100 && ha < weakAcc) { weakAcc = ha; weakKey = hk; }
      }
    }
    hmCard.appendChild(mkEl('div', 'hm-title', totalHmKeys > 0 ? LOC.heatmapTitleFmt(weakKey, weakAcc, totalHmKeys) : LOC.heatmapEmpty));
    var hmRowsEl = mkEl('div', 'hm-rows');
    var hmLetters = [['Q','W','E','R','T','Y','U','I','O','P'], ['A','S','D','F','G','H','J','K','L'], ['Z','X','C','V','B','N','M']];
    for (var hr = 0; hr < hmLetters.length; hr++) {
      var rEl = mkEl('div', 'hm-row');
      for (var hc = 0; hc < hmLetters[hr].length; hc++) {
        var chK = hmLetters[hr][hc];
        var ksObj = hasOwn(meta.keyStats, chK) ? meta.keyStats[chK] : null;
        var clsK = 'hm-key';
        if (ksObj && (ksObj.h + ksObj.m) > 0) {
          var kAcc = (ksObj.h / (ksObj.h + ksObj.m)) * 100;
          clsK += kAcc >= 85 ? ' is-good' : (kAcc >= 65 ? ' is-mid' : ' is-weak');
        }
        rEl.appendChild(mkEl('span', clsK, chK));
      }
      hmRowsEl.appendChild(rEl);
    }
    hmCard.appendChild(hmRowsEl);
    return hmCard;
  }

  function renderDesktopStudioPanel() {
    if (!deskRigCard || !deskHmWrap || !deskQuickWrap) return;
    if (deskPanelTitle) deskPanelTitle.textContent = LOC.deskPanelTitle;
    if (deskPanelSub) deskPanelSub.textContent = LOC.deskPanelSub;
    var th = getThemeObj(meta.equippedTheme);
    var sw = LAB.SWITCHES[meta.equippedSwitchIdx] || LAB.SWITCHES[0];
    var pl = getPlateObj(meta.equippedPlate);

    if (uiGearPill) {
      uiGearPill.textContent = th.name + ' · ' + sw.name + ' · ' + pl.name;
    }

    clearEl(deskRigCard);
    var l1 = mkEl('div', 'desk-rig-line');
    l1.appendChild(document.createTextNode((LOC.lang === 'en' ? 'Keycaps: ' : '键帽：')));
    l1.appendChild(mkEl('strong', '', th.name));
    var l2 = mkEl('div', 'desk-rig-line');
    l2.appendChild(document.createTextNode((LOC.lang === 'en' ? 'Switch: ' : '轴体：')));
    l2.appendChild(mkEl('strong', '', sw.name));
    var l3 = mkEl('div', 'desk-rig-line');
    l3.appendChild(document.createTextNode((LOC.lang === 'en' ? 'Plate: ' : '定位板：')));
    l3.appendChild(mkEl('strong', '', pl.name + ' (' + pl.desc + ')'));
    deskRigCard.appendChild(l1);
    deskRigCard.appendChild(l2);
    deskRigCard.appendChild(l3);

    var rBtns = mkEl('div', 'desk-rig-btns');
    var bAud = mkEl('button', 'ctrl-btn is-gold-outline', LOC.deskAuditionBtn);
    bAud.type = 'button';
    bAud.addEventListener('click', function () {
      if (SFX.isMuted()) { SFX.setMuted(false); syncMuteUI(); }
      SFX.previewSwitch(meta.equippedSwitchIdx);
    });
    var bPl = mkEl('button', 'ctrl-btn', LOC.sandboxLeftBtn);
    bPl.type = 'button';
    bPl.addEventListener('click', function () { cyclePlate(); });
    rBtns.appendChild(bAud);
    rBtns.appendChild(bPl);
    deskRigCard.appendChild(rBtns);

    clearEl(deskHmWrap);
    deskHmWrap.appendChild(buildHeatmapEl());

    clearEl(deskQuickWrap);
    deskQuickWrap.appendChild(mkEl('div', 'desk-quick-title', LOC.deskQuickTitle));
    var qGrid = mkEl('div', 'desk-quick-grid');
    var qDuel = mkEl('button', 'ctrl-btn is-primary', LOC.duelModalTitle);
    qDuel.type = 'button';
    qDuel.addEventListener('click', function () { openDuelPicker(); });
    var qHot = mkEl('button', 'ctrl-btn', LOC.hotBtn + ' · ' + (LOC.lang === 'en' ? 'Ch.11 Master Trial' : '第11章大魔王'));
    qHot.type = 'button';
    qHot.addEventListener('click', function () { startChapterRun('ch11_viral27'); });
    var qSb = mkEl('button', 'ctrl-btn', LOC.sandboxTitle);
    qSb.type = 'button';
    qSb.addEventListener('click', function () { startSandboxMode(); });
    qGrid.appendChild(qDuel);
    qGrid.appendChild(qHot);
    qGrid.appendChild(qSb);
    deskQuickWrap.appendChild(qGrid);
  }

  function drawReceiptPoster(opts) {
    if (!rcPosterCanvas || typeof rcPosterCanvas.getContext !== 'function') return;
    var ctx = rcPosterCanvas.getContext('2d');
    if (!ctx) return;
    var W = 750, H = 960;
    rcPosterCanvas.width = W;
    rcPosterCanvas.height = H;
    var grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#162235');
    grad.addColorStop(1, '#080c14');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(240, 201, 122, 0.55)';
    ctx.lineWidth = 4;
    ctx.strokeRect(24, 24, W - 48, H - 48);

    ctx.fillStyle = '#f0c97a';
    ctx.font = 'bold 26px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    ctx.fillText(opts.series || LOC.seriesLabel, 56, 86);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 46px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    ctx.fillText(opts.title || LOC.reportTitle, 56, 150);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '24px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    ctx.fillText(opts.sub || LOC.reportSub, 56, 194);

    // Big Metric Card
    ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
    ctx.fillRect(56, 228, W - 112, 160);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 84px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillText(opts.heroLeft || '', 84, 336);
    ctx.fillStyle = '#f0c97a';
    ctx.textAlign = 'right';
    ctx.font = 'bold 64px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillText(opts.heroRight || '', W - 84, 332);
    ctx.textAlign = 'left';

    // Stamp / Highlight line
    ctx.fillStyle = 'rgba(239, 68, 68, 0.18)';
    ctx.fillRect(56, 412, W - 112, 74);
    ctx.fillStyle = '#fecaca';
    ctx.font = 'bold 26px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    ctx.fillText(String(opts.highlight || '').slice(0, 34), 76, 458);

    // History rows
    var rows = opts.rows || [];
    for (var i = 0; i < Math.min(5, rows.length); i++) {
      var y = 524 + i * 68;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.045)';
      ctx.fillRect(56, y, W - 112, 54);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 26px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
      ctx.fillText(rows[i].left || '', 78, y + 36);
      ctx.fillStyle = '#fde6ad';
      ctx.textAlign = 'right';
      ctx.fillText(rows[i].right || '', W - 78, y + 36);
      ctx.textAlign = 'left';
    }

    ctx.fillStyle = '#94a3b8';
    ctx.font = '22px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    ctx.fillText(opts.footer || '', 56, H - 56);
  }

  function applyTheme(themeId) {
    if (!hasOwn(meta.unlockedThemes, themeId)) themeId = 'ivory';
    meta.equippedTheme = themeId;
    for (var i = 0; i < LAB.THEMES.length; i++) {
      document.body.classList.remove('theme-' + LAB.THEMES[i].id);
    }
    document.body.classList.add('theme-' + themeId);
    saveMeta();
    renderQuickThemeRow();
    renderDesktopStudioPanel();
    if (state.runType === 'sandbox') renderPrompt(-1);
  }

  function applyPlateVisual(plateId) {
    var pid = (plateId === 'brass' || plateId === 'pc' || plateId === 'fr4') ? plateId : 'fr4';
    document.body.classList.remove('plate-fr4', 'plate-brass', 'plate-pc');
    document.body.classList.add('plate-' + pid);
    if (SFX.setPlate) SFX.setPlate(pid);
  }

  function renderQuickThemeRow() {
    clearEl(themeRow);
    var list = [];
    for (var i = 0; i < LAB.THEMES.length; i++) {
      if (LAB.THEMES[i].id === meta.equippedTheme) { list.push(LAB.THEMES[i]); break; }
    }
    for (var j = 0; j < LAB.THEMES.length && list.length < 4; j++) {
      if (meta.unlockedThemes[LAB.THEMES[j].id] && LAB.THEMES[j].id !== meta.equippedTheme) list.push(LAB.THEMES[j]);
    }
    for (var k = 0; k < list.length; k++) {
      (function (th) {
        var b = mkEl('button', 'theme-btn' + (meta.equippedTheme === th.id ? ' is-active' : ''));
        b.type = 'button';
        var sw = mkEl('i', 'swatch');
        sw.style.background = th.sw;
        b.appendChild(sw);
        b.appendChild(mkEl('span', '', th.name));
        b.addEventListener('click', function () {
          applyTheme(th.id);
          SFX.playKey(0.5, true);
        });
        themeRow.appendChild(b);
      })(list[k]);
    }
  }

  function syncSwitchUI() {
    var sw = LAB.SWITCHES[meta.equippedSwitchIdx] || LAB.SWITCHES[0];
    SFX.setProfile(meta.equippedSwitchIdx);
    applyPlateVisual(meta.equippedPlate || 'fr4');
    btnSound.textContent = LOC.soundPrefix + ' ' + sw.id;
    renderDesktopStudioPanel();
  }

  function syncMuteUI() {
    var m = SFX.isMuted();
    iconSoundOn.classList.toggle('is-hidden', m);
    iconSoundOff.classList.toggle('is-hidden', !m);
    if (btnLandMute) btnLandMute.textContent = m ? LOC.muteOn : LOC.muteOff;
    if (btnDuelMute) btnDuelMute.textContent = m ? '✕' : (LOC.lang === 'en' ? 'SFX' : '音');
  }

  function renderQuickPackStrip() {
    clearEl(packStrip);

    // 1. 2P Blind Duel pill
    var duelBtn = mkEl('button', 'pack-chip is-duel' + ((state.runType === 'duel_relay' || state.runType === 'duel_split') ? ' is-active' : ''), LOC.duelBtn);
    duelBtn.type = 'button';
    duelBtn.addEventListener('click', function () { openDuelPicker(); });
    packStrip.appendChild(duelBtn);

    // 2. Free ASMR Sound Test Sandbox pill (toggles label to Exit Test when active!)
    var isSb = state.runType === 'sandbox';
    var sbBtn = mkEl('button', 'pack-chip is-sandbox' + (isSb ? ' is-active' : ''), isSb ? LOC.sandboxExitBtn : LOC.sandboxBtn);
    sbBtn.type = 'button';
    sbBtn.addEventListener('click', function () {
      if (state.runType === 'sandbox') { saveMeta(); startDailyRun(); }
      else startSandboxMode();
    });
    packStrip.appendChild(sbBtn);

    // 3. 2027 Viral Hot Pack (Ch.11)
    var hotBtn = mkEl('button', 'pack-chip is-hot' + (state.runType === 'chapter' && state.chapterId === 'ch11_viral27' ? ' is-active' : ''), LOC.hotBtn);
    hotBtn.type = 'button';
    hotBtn.addEventListener('click', function () { startChapterRun('ch11_viral27'); });
    packStrip.appendChild(hotBtn);

    // 4. Endless Survival
    var endBtn = mkEl('button', 'pack-chip is-endless' + (state.runType === 'endless' ? ' is-active' : ''), LOC.endlessBtn);
    endBtn.type = 'button';
    endBtn.addEventListener('click', function () { startEndlessRun(); });
    packStrip.appendChild(endBtn);

    // 5. Iconic quick chapters
    var quickIdx = [0, 1, 2, 6, 9];
    for (var i = 0; i < quickIdx.length; i++) {
      var ch = LAB.CHAPTERS[quickIdx[i]];
      if (!ch) continue;
      (function (chObj) {
        var shortLabel = chObj.name.indexOf('·') >= 0 ? chObj.name.split('·')[1].trim() : chObj.name;
        var b = mkEl('button', 'pack-chip' + (state.runType === 'chapter' && state.chapterId === chObj.id ? ' is-active' : ''), shortLabel);
        b.type = 'button';
        b.addEventListener('click', function () { startChapterRun(chObj.id); });
        packStrip.appendChild(b);
      })(ch);
    }
    btnDaily.classList.toggle('is-active', state.runType === 'daily');
  }

  function syncStaticLocale() {
    if (LOC.lang === 'en') document.body.classList.add('lang-en');
    elAppTitle.textContent = LOC.appTitle;
    elAppSub.textContent = LOC.appSub;
    btnDaily.textContent = LOC.dailyBtn;
    if (btnLab && btnLab.childNodes[0]) btnLab.childNodes[0].nodeValue = LOC.labBtn;
    lblScore.textContent = LOC.scoreLabel;
    lblRound.textContent = LOC.roundLabel;
    lgHit.textContent = LOC.legendHit;
    lgNear.textContent = LOC.legendNear;
    lgFar.textContent = LOC.legendFar;
    if (lgMiss) lgMiss.textContent = LOC.legendMiss;
    btnNineBksp.textContent = '⌫ ' + LOC.bkspLabel;
    labTitle.textContent = LOC.labTitle;
    btnLabClose.textContent = LOC.closeText;
    rcSeries.textContent = LOC.seriesLabel;
    rcTitle.textContent = LOC.reportTitle;
    rcSub.textContent = LOC.reportSub;
    rcKScore.textContent = LOC.statScore;
    rcKSpeed.textContent = LOC.statSpeed;
    rcKPerf.textContent = LOC.statPerfect;
    btnRcShare.textContent = LOC.shareBtn;
    btnRcRank.textContent = LOC.rankBtn;
    btnRcReward.textContent = LOC.rewardBtn;
    if (btnRcLab && btnRcLab.childNodes[0]) btnRcLab.childNodes[0].nodeValue = LOC.labBtn;
    btnRcReplay.textContent = LOC.replayBtn;
    rankTitle.textContent = LOC.rankTitle;
    btnRankClose.textContent = LOC.closeText;
    if (d1Lbl) d1Lbl.textContent = LOC.duelP1Label;
    if (d2Lbl) d2Lbl.textContent = LOC.duelP2Label;
    if (btnDuelExit) btnDuelExit.textContent = LOC.duelExitBtn;
    if (btnDuelNext) btnDuelNext.textContent = LOC.duelNextBtn;
    if (duelPickTitle) duelPickTitle.textContent = LOC.duelModalTitle;
    if (duelPickSub) duelPickSub.textContent = LOC.duelModalSub;
    if (btnDuelPickClose) btnDuelPickClose.textContent = LOC.closeText;
    if (handoffTitle) handoffTitle.textContent = LOC.duelHandoffTitle;
    if (handoffSub) handoffSub.textContent = LOC.duelHandoffSub;
    if (btnHandoffGo) btnHandoffGo.textContent = LOC.duelHandoffBtn;
    if (drTitle) drTitle.textContent = LOC.duelReceiptTitle;
    if (drSeries) drSeries.textContent = LOC.seriesLabel;
    if (btnLandDuel) btnLandDuel.textContent = LOC.duelBtn;
    if (btnDrRematch) btnDrRematch.textContent = LOC.duelRematchBtn;
    if (btnDrSolo) btnDrSolo.textContent = LOC.duelBackSoloBtn;
    if (drP1Name) drP1Name.textContent = LOC.duelP1Label;
    if (drP2Name) drP2Name.textContent = LOC.duelP2Label;
  }

  function buildKeyboard() {
    clearEl(kbdRows);
    keyElMap = {};
    keyDownTsMap = {};
    var isNine = state.mode === '9';
    kbdRows.classList.toggle('is-nine', isNine);
    btnNineBksp.classList.toggle('is-hidden', !isNine);
    lgHoming.textContent = isNine ? LOC.legendHoming9 : LOC.legendHoming26;
    btnModeTop.textContent = isNine ? LOC.mode9 : LOC.mode26;

    if (!isNine) {
      for (var r = 0; r < QWERTY_ROWS.length; r++) {
        var rowDiv = mkEl('div', 'kbd-row' + (r === 1 ? ' row-mid' : ''));
        var row = QWERTY_ROWS[r];
        for (var c = 0; c < row.length; c++) {
          (function (keyChar, colIdx, rowLen) {
            var btn = mkEl('button', 'keycap');
            btn.type = 'button';
            btn.setAttribute('data-key', keyChar);
            if (keyChar === 'F' || keyChar === 'J') btn.classList.add('is-homing');
            if (keyChar === 'SHIFT') {
              btn.classList.add('is-shift');
              btn.setAttribute('aria-label', 'Shift');
              btn.appendChild(mkSvgIcon(14, 14, [{ tag: 'path', attrs: { d: 'M12 4l8 9h-5v7H9v-7H4l8-9z' } }], 0.42));
            } else if (keyChar === 'BKSP') {
              btn.classList.add('is-backspace');
              btn.setAttribute('aria-label', LOC.bkspLabel);
              btn.appendChild(mkSvgIcon(17, 17, [
                { tag: 'path', attrs: { d: 'M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z' } },
                { tag: 'line', attrs: { x1: '18', y1: '9', x2: '12', y2: '15' } },
                { tag: 'line', attrs: { x1: '12', y1: '9', x2: '18', y2: '15' } }
              ]));
            } else {
              btn.appendChild(mkEl('span', 'keycap-ghost', keyChar));
            }
            bindKeyInteraction(btn, keyChar, colIdx / Math.max(1, rowLen - 1), keyChar === 'BKSP' || keyChar === 'SHIFT');
            keyElMap[keyChar] = btn;
            rowDiv.appendChild(btn);
          })(row[c], c, row.length);
        }
        kbdRows.appendChild(rowDiv);
      }
    } else {
      for (var nr = 0; nr < NINE_ROWS.length; nr++) {
        var nRowDiv = mkEl('div', 'kbd-row');
        for (var nc = 0; nc < NINE_ROWS[nr].length; nc++) {
          (function (cell, colIdx) {
            var btn = mkEl('button', 'keycap' + (cell.k === '5' ? ' is-homing' : ''));
            btn.type = 'button';
            btn.setAttribute('data-key', cell.k);
            var ghost = mkEl('span', 'keycap-ghost');
            ghost.appendChild(document.createTextNode(cell.k));
            ghost.appendChild(mkEl('span', 'keycap-ghost-sub', cell.sub));
            btn.appendChild(ghost);
            bindKeyInteraction(btn, cell.k, colIdx / 2, false);
            keyElMap[cell.k] = btn;
            nRowDiv.appendChild(btn);
          })(NINE_ROWS[nr][nc], nc);
        }
        kbdRows.appendChild(nRowDiv);
      }
    }
  }

  function releaseAllPressed() {
    for (var k in keyElMap) {
      if (hasOwn(keyElMap, k)) {
        keyElMap[k].classList.remove('is-pressed');
        keyDownTsMap[k] = 0;
      }
    }
    var duelEls = document.querySelectorAll('.duel-key.is-pressed, .duel-bksp-btn.is-pressed');
    for (var i = 0; i < duelEls.length; i++) {
      duelEls[i].classList.remove('is-pressed');
    }
  }

  function bindKeyInteraction(btn, keyChar, colNorm, isLarge) {
    var fireDown = function () {
      btn.classList.add('is-pressed');
      keyDownTsMap[keyChar] = Date.now();
      if (SFX.playKeyDown) SFX.playKeyDown(colNorm, isLarge, state.combo);
      else SFX.playKey(colNorm, isLarge);
      B.haptic('light');
      if (keyChar === 'SHIFT') {
        if (state.runType === 'sandbox') handleSandboxTap('SHIFT');
        return;
      }
      handleKeyPress(keyChar, colNorm, isLarge, false, true);
    };
    var fireUp = function () {
      if (!btn.classList.contains('is-pressed')) return;
      btn.classList.remove('is-pressed');
      var downAt = keyDownTsMap[keyChar] || 0;
      keyDownTsMap[keyChar] = 0;
      if (downAt > 0 && SFX.playKeyUp) {
        SFX.playKeyUp(colNorm, isLarge, Date.now() - downAt);
      }
    };
    if (global.PointerEvent) {
      btn.addEventListener('pointerdown', function (ev) {
        if (ev.pointerType === 'mouse' && ev.button !== 0) return;
        if (ev.preventDefault) ev.preventDefault();
        fireDown();
      });
      btn.addEventListener('pointerup', fireUp);
      btn.addEventListener('pointerleave', fireUp);
      btn.addEventListener('pointercancel', fireUp);
    } else {
      btn.addEventListener('touchstart', function (ev) {
        state.lastTouchMs = Date.now();
        if (ev.preventDefault) ev.preventDefault();
        fireDown();
      }, { passive: false });
      btn.addEventListener('touchend', fireUp);
      btn.addEventListener('touchcancel', fireUp);
      btn.addEventListener('mousedown', function (ev) {
        if (ev.button !== 0) return;
        if (Date.now() - state.lastTouchMs < 480) return;
        if (ev.preventDefault) ev.preventDefault();
        fireDown();
      });
      btn.addEventListener('mouseup', fireUp);
      btn.addEventListener('mouseleave', fireUp);
    }
  }

  function flashKeyEl(keyChar) {
    var el = keyElMap[keyChar];
    if (!el) return;
    el.classList.add('is-pressed');
    setTimeout(function () { el.classList.remove('is-pressed'); }, 95);
  }

  function clearKeyboardMarks() {
    keyboardTray.classList.remove('is-revealed');
    for (var k in keyElMap) {
      if (Object.prototype.hasOwnProperty.call(keyElMap, k)) {
        keyElMap[k].classList.remove('mark-hit', 'mark-near', 'mark-far', 'mark-target');
      }
    }
  }

  function ensureTypingSlots(targetLen) {
    var key = state.mode + ':' + currentItem().id + ':' + targetLen + ':' + state.wordIdx + ':' + state.runType + ':' + state.relayTurn;
    if (builtSlotKey === key && typingSlotEls.length === targetLen) return;
    builtSlotKey = key;
    typingSlotEls = [];
    clearEl(uiSlots);
    var sz = sizeClassForLen(targetLen);
    var row = mkEl('div', 'slot-row');
    for (var i = 0; i < targetLen; i++) {
      var box = mkEl('span', 'slot-box' + (sz ? ' ' + sz : ''));
      row.appendChild(box);
      typingSlotEls.push(box);
    }
    uiSlots.appendChild(row);
  }

  function pulseWaveBox() {
    if (!uiWaveBox) return;
    uiWaveBox.classList.add('is-hit');
    if (waveTimer) clearTimeout(waveTimer);
    waveTimer = setTimeout(function () { uiWaveBox.classList.remove('is-hit'); }, 135);
  }

  function handleSandboxTap(keyChar) {
    state.sandboxLastKey = keyChar === 'BKSP' ? '⌫' : keyChar;
    meta.sandboxTaps += 1;
    if (meta.sandboxTaps % 10 === 0) saveMeta();
    pulseWaveBox();
    if (heroStage) {
      heroStage.classList.add('is-pulse');
      if (heroPulseTimer) clearTimeout(heroPulseTimer);
      heroPulseTimer = setTimeout(function () { heroStage.classList.remove('is-pulse'); }, 120);
    }
    renderPrompt(-1);
  }

  function renderPrompt(justFilledIdx) {
    syncBossStrip();
    syncModBadge();
    document.body.classList.toggle('is-sandbox-mode', state.runType === 'sandbox');

    // Free ASMR Sound Test Sandbox Mode
    if (state.runType === 'sandbox') {
      lblScore.textContent = LOC.tapsLabel;
      lblRound.textContent = LOC.modeLabel;
      uiRelayTag.classList.add('is-hidden');
      uiDelta.classList.add('is-hidden');
      uiRoast.classList.add('is-hidden');
      uiHearts.classList.add('is-hidden');
      uiCombo.classList.add('is-hidden');
      clearKeyboardMarks();
      clearEl(uiSlots);
      builtSlotKey = '';
      typingSlotEls = [];
      uiWaveBox.classList.remove('is-hidden');
      uiWord.textContent = state.sandboxLastKey || LOC.sandboxReadyWord;
      uiScore.textContent = String(meta.sandboxTaps);
      uiRound.textContent = 'ASMR';
      var swObj = LAB.SWITCHES[meta.equippedSwitchIdx] || LAB.SWITCHES[0];
      var thObj = getThemeObj(meta.equippedTheme);
      var plObj = getPlateObj(meta.equippedPlate);
      uiMeta.textContent = LOC.sandboxMetaFmt(thObj.name, swObj.name, plObj.name, meta.sandboxTaps);
      btnLeftAction.textContent = LOC.sandboxLeftBtn + ' (' + plObj.name.split(' ')[0] + ')';
      btnRightAction.textContent = LOC.sandboxRightBtn;
      btnRightAction.classList.add('is-primary');
      return;
    }

    lblScore.textContent = LOC.scoreLabel;
    lblRound.textContent = LOC.roundLabel;
    uiWaveBox.classList.add('is-hidden');
    if (state.runType === 'duel_relay') {
      var turnWho = state.relayTurn === 1 ? LOC.duelP1Label : LOC.duelP2Label;
      uiRelayTag.textContent = LOC.duelRelayBannerFmt(turnWho);
      uiRelayTag.classList.remove('is-hidden');
    } else {
      uiRelayTag.classList.add('is-hidden');
    }

    var item = currentItem();
    var target = currentTargetSeq();
    var sz = sizeClassForLen(target.length);

    uiWord.textContent = item.word;
    uiScore.textContent = String(state.score);
    if (state.runType === 'endless') {
      uiRound.textContent = '#' + (state.endlessCleared + 1);
      var hStr = '';
      for (var hh = 0; hh < 3; hh++) hStr += hh < state.endlessHearts ? '♥' : '♡';
      uiHearts.textContent = hStr;
      uiHearts.classList.remove('is-hidden');
    } else {
      uiRound.textContent = Math.min(state.wordIdx + 1, ROUND_SIZE) + '/' + ROUND_SIZE;
      uiHearts.classList.add('is-hidden');
    }

    if (state.combo >= 2) {
      uiCombo.textContent = (LOC.lang === 'en' ? 'x' : '连') + state.combo;
      uiCombo.classList.remove('is-hidden');
    } else {
      uiCombo.classList.add('is-hidden');
    }

    if (!state.revealed) {
      uiDelta.classList.add('is-hidden');
      uiRoast.classList.add('is-hidden');
      clearKeyboardMarks();
      ensureTypingSlots(target.length);
      for (var i = 0; i < typingSlotEls.length; i++) {
        var bx = typingSlotEls[i];
        var filled = i < state.typed.length;
        bx.classList.toggle('is-filled', filled);
        bx.classList.toggle('is-cursor', i === state.typed.length);
        bx.classList.remove('is-just-filled');
        if (filled && i === justFilledIdx) bx.classList.add('is-just-filled');
      }
      uiMeta.textContent = state.mode === '9'
        ? LOC.meta9Fmt(state.typed.length, target.length)
        : LOC.meta26Fmt(state.typed.length, target.length);

      btnLeftAction.textContent = state.runType === 'endless'
        ? LOC.endlessRetryBtn
        : ((state.runType === 'daily' || state.runType === 'duel_relay') ? LOC.dailyLockBtn : LOC.changeWordBtn);
      btnRightAction.textContent = state.runType === 'duel_relay'
        ? LOC.duelExitBtn
        : (state.mode === '9' ? LOC.switchTo26 : LOC.switchTo9);
      btnRightAction.classList.remove('is-primary');
    } else {
      builtSlotKey = '';
      typingSlotEls = [];
      clearEl(uiSlots);

      var hitCount = 0, nearCount = 0, dxSum = 0, missCount = 0;
      var keyMarkPriority = {};
      function setMark(k, prio) {
        if (!k || !keyElMap[k]) return;
        if (!keyMarkPriority[k] || prio > keyMarkPriority[k]) keyMarkPriority[k] = prio;
      }

      var pairGrid = mkEl('div', 'slot-pair-grid' + (sz === 'is-ultra' ? ' is-ultra-grid' : ''));
      var legendCol = mkEl('div', 'slot-legend-col');
      legendCol.appendChild(mkEl('span', 'slot-row-label' + (sz ? ' ' + sz : ''), LOC.typedRowLabel));
      legendCol.appendChild(mkEl('span', 'slot-row-label' + (sz ? ' ' + sz : ''), LOC.correctRowLabel));
      pairGrid.appendChild(legendCol);

      clearKeyboardMarks();
      for (var j = 0; j < target.length; j++) {
        var tk = state.typed[j] || '?';
        var ck = target.charAt(j);
        var ev = keyDistance(tk, ck, state.mode);
        if (ev.cls === 'hit') { hitCount++; setMark(tk, 2); }
        else if (ev.cls === 'near') { nearCount++; dxSum += ev.dx; missCount++; setMark(tk, 3); setMark(ck, 1); }
        else { dxSum += ev.dx; missCount++; setMark(tk, 4); setMark(ck, 1); }

        var col = mkEl('div', 'slot-col');
        var bT = mkEl('span', 'slot-box' + (sz ? ' ' + sz : '') + ' is-' + ev.cls, tk);
        bT.style.animationDelay = (j * 24) + 'ms';
        var bC = mkEl('span', 'slot-box is-target' + (sz ? ' ' + sz : ''), ck);
        col.appendChild(bT);
        col.appendChild(bC);
        pairGrid.appendChild(col);
      }

      for (var mk in keyMarkPriority) {
        if (Object.prototype.hasOwnProperty.call(keyMarkPriority, mk)) {
          var pr = keyMarkPriority[mk];
          keyElMap[mk].classList.add(pr === 4 ? 'mark-far' : pr === 3 ? 'mark-near' : pr === 2 ? 'mark-hit' : 'mark-target');
        }
      }
      keyboardTray.classList.add('is-revealed');
      uiSlots.appendChild(pairGrid);

      var accPct = Math.round((hitCount / target.length) * 100);
      uiMeta.textContent = state.mode === '9' ? item.pinyin : (LOC.lang === 'en'
        ? ('Accuracy: ' + accPct + '% · Exact ' + hitCount + '/' + target.length + ' · 1-Off ' + nearCount)
        : ('本词命中 ' + hitCount + '/' + target.length + ' · 偏一键 ' + nearCount + ' 次'));

      var avgDx = missCount > 0 ? (dxSum / missCount) : 0;
      var roast = LOC.roastChaos;
      if (hitCount === target.length) roast = LOC.roastPerfect;
      else if (hitCount + nearCount === target.length) roast = LOC.roastAlmost;
      else if (accPct >= 75) roast = LOC.roastSharp;
      else if (avgDx > 0.55) roast = LOC.roastDriftR;
      else if (avgDx < -0.55) roast = LOC.roastDriftL;
      else if (accPct >= 60) roast = LOC.roastSharp;
      uiRoast.textContent = roast;
      uiRoast.classList.remove('is-hidden');

      var isEnd = state.reportSettled || (state.runType === 'endless' && state.endlessHearts <= 0) || (state.runType !== 'endless' && state.wordIdx + 1 >= ROUND_SIZE);
      if (state.runType === 'endless' && state.endlessHearts > 0 && !state.reportSettled) {
        btnLeftAction.textContent = LOC.endlessCashOutBtn;
      } else if (state.runType === 'duel_relay') {
        btnLeftAction.textContent = LOC.duelExitBtn;
      } else {
        btnLeftAction.textContent = state.mode === '9' ? LOC.switchMode26 : LOC.switchMode9;
      }
      if (state.runType === 'duel_relay' && isEnd) {
        btnRightAction.textContent = state.relayTurn === 1 ? LOC.duelToHandoffBtn : LOC.viewReportBtn;
      } else {
        btnRightAction.textContent = isEnd ? LOC.viewReportBtn : LOC.nextWordBtn;
      }
      btnRightAction.classList.add('is-primary');
    }
  }

  function handleKeyPress(keyChar, colNorm, isLarge, fromPhysical, skipSfx) {
    if (isModalOpen() || duelSplit.active) return;
    if (!skipSfx) {
      SFX.playKey(colNorm, isLarge, state.combo);
      B.haptic('light');
    }
    if (state.runType === 'sandbox') {
      handleSandboxTap(keyChar);
      return;
    }
    if (state.revealed) return;
    if (heroStage) {
      heroStage.classList.add('is-pulse');
      if (heroPulseTimer) clearTimeout(heroPulseTimer);
      heroPulseTimer = setTimeout(function () { heroStage.classList.remove('is-pulse'); }, 120);
    }
    if (keyChar === 'BKSP') {
      if (state.activeMod === 'nobksp' || state.activeMod === 'master') {
        showToast(LOC.nobkspToast);
        return;
      }
      if (state.typed.length > 0) { state.typed.pop(); renderPrompt(-1); }
      return;
    }
    var target = currentTargetSeq();
    if (state.typed.length >= target.length) return;
    if (fromPhysical) state.usedPhysicalKbd = true;
    if (state.typed.length === 0) state.wordStartTs = Date.now();
    var idx = state.typed.length;
    state.typed.push(keyChar);
    renderPrompt(idx);
    if (state.typed.length === target.length) finalizeCurrentWord();
  }

  function finalizeCurrentWord() {
    clearWordModTimers();
    var item = currentItem();
    var target = currentTargetSeq();
    var typedLen = state.typed.length;
    if (typedLen > 0 && state.wordStartTs > 0) {
      var elapsedMs = Math.max(250, Date.now() - state.wordStartTs);
      state.totalKeyTimeMs += elapsedMs;
      state.totalKeysActuallyTyped += typedLen;
    }
    state.totalKeysTyped += target.length;
    state.wordStartTs = 0;

    var hits = 0, nears = 0, fars = 0;
    for (var i = 0; i < target.length; i++) {
      var tk = state.typed[i];
      var ck = target.charAt(i);
      var ev = tk ? keyDistance(tk, ck, state.mode) : { d: 9, dx: 0, dy: 0, cls: 'far' };
      if (ev.cls === 'hit') hits++;
      else if (ev.cls === 'near') { nears++; state.driftDxSum += ev.dx; state.driftCount++; }
      else { fars++; state.driftDxSum += ev.dx; state.driftCount++; }
      // Record persistent 26-Key Lifetime Finger Accuracy Heatmap!
      if (state.mode === '26' && state.runType !== 'duel_relay' && /^[A-Z]$/.test(ck)) {
        if (!hasOwn(meta.keyStats, ck)) meta.keyStats[ck] = { h: 0, m: 0 };
        if (ev.cls === 'hit') meta.keyStats[ck].h += 1;
        else meta.keyStats[ck].m += 1;
      }
    }
    state.totalHits += hits;
    state.totalNears += nears;
    state.totalFars += fars;

    var acc = (hits / target.length) * 100;
    var softAcc = ((hits + nears * 0.45) / target.length) * 100;
    var delta = 0, tier = 'bad';
    if (hits === target.length) {
      state.combo++;
      if (state.combo > state.maxCombo) state.maxCombo = state.combo;
      delta = 20 + Math.min(10, (state.combo - 1) * 5);
      tier = 'perfect';
      state.runPerfectWords += 1;
    } else if (softAcc >= 68) {
      state.combo = 0; delta = 10; tier = 'good';
    } else {
      state.combo = 0; delta = -5; tier = 'bad';
    }
    state.score = Math.max(0, state.score + delta);
    state.revealed = true;

    if (state.runType === 'endless') {
      if (acc >= 70) {
        state.endlessCleared += 1;
        if (hits === target.length && state.endlessHearts < 3) state.endlessHearts += 1;
      } else {
        state.endlessHearts = Math.max(0, state.endlessHearts - 1);
      }
    }

    state.history.push({
      word: item.word, target: target, typed: state.typed.join(''),
      acc: Math.round(acc), hits: hits, total: target.length
    });
    if (state.history.length > 5) state.history.shift();

    syncMetaHud();
    renderDesktopStudioPanel();

    uiDelta.classList.remove('is-hidden', 'is-good', 'is-mid', 'is-bad');
    if (tier === 'perfect') { uiDelta.textContent = LOC.deltaPerfect(delta); uiDelta.classList.add('is-good'); }
    else if (tier === 'good') { uiDelta.textContent = LOC.deltaGood(delta); uiDelta.classList.add('is-mid'); }
    else { uiDelta.textContent = LOC.deltaBad(delta); uiDelta.classList.add('is-bad'); }

    SFX.playReveal(tier);
    B.haptic(tier === 'perfect' ? 'heavy' : 'medium');
    renderPrompt(-1);
  }

  function nextWordOrReport() {
    if (!state.revealed) return;
    if (state.runType === 'duel_relay') {
      if (state.wordIdx + 1 >= ROUND_SIZE) {
        var snap = {
          score: state.score,
          hits: state.totalHits,
          total: state.totalKeysTyped,
          timeMs: state.totalKeyTimeMs,
          history: state.history.slice()
        };
        if (state.relayTurn === 1) {
          state.relayP1Snap = snap;
          // Clear dimmed solo board behind Handoff modal so P2 cannot peek P1 score/typos
          uiScore.textContent = '0';
          clearEl(uiSlots);
          uiRoast.classList.add('is-hidden');
          uiDelta.classList.add('is-hidden');
          modalDuelHandoff.classList.remove('is-hidden');
        } else {
          state.revealed = false;
          openDuelReportModal(state.relayP1Snap, snap, state.mode === '9' ? LOC.duelRelay9Title : LOC.duelRelay26Title);
        }
        return;
      }
      state.wordIdx++;
      state.typed = [];
      state.wordStartTs = 0;
      state.revealed = false;
      renderPrompt(-1);
      return;
    }

    if (state.reportSettled) {
      openReportModal();
      return;
    }
    if (state.runType === 'endless') {
      if (state.endlessHearts <= 0) {
        openReportModal();
        return;
      }
      var nextW = pickEndlessWord(state.endlessCleared, state.endlessUsed);
      state.endlessUsed[nextW.id] = true;
      state.deck.push(nextW);
      state.wordIdx = state.deck.length - 1;
      state.typed = [];
      state.wordStartTs = 0;
      state.revealed = false;
      armWordModifiers();
      renderPrompt(-1);
      return;
    }
    if (state.wordIdx + 1 >= ROUND_SIZE) {
      openReportModal();
    } else {
      state.wordIdx++;
      state.typed = [];
      state.wordStartTs = 0;
      state.revealed = false;
      armWordModifiers();
      renderPrompt(-1);
    }
  }

  function skipOrRetryWord() {
    if (state.runType === 'endless') {
      startEndlessRun();
      return;
    }
    if (state.runType === 'daily' || state.runType === 'duel_relay') {
      state.typed = []; state.wordStartTs = 0; state.revealed = false;
      armWordModifiers();
      renderPrompt(-1); return;
    }
    var usedIds = {};
    for (var d = 0; d < state.deck.length; d++) if (state.deck[d]) usedIds[state.deck[d].id] = true;
    var pool = [];
    for (var i = 0; i < WORDS.length; i++) {
      if (WORDS[i].pack === state.chapterId && !usedIds[WORDS[i].id]) pool.push(WORDS[i]);
    }
    if (pool.length > 0) state.deck[state.wordIdx] = pool[Math.floor(Math.random() * pool.length)];
    state.typed = []; state.wordStartTs = 0; state.revealed = false; builtSlotKey = '';
    armWordModifiers();
    renderPrompt(-1);
  }

  function exitDuelArenaToSolo() {
    clearDuelTimers();
    duelSplit.active = false;
    duelTimerPill.classList.add('is-hidden');
    duelArena.classList.add('is-hidden');
    appShell.classList.remove('is-hidden');
    modalDuelPick.classList.add('is-hidden');
    modalDuelHandoff.classList.add('is-hidden');
    modalDuelReport.classList.add('is-hidden');
  }

  function resetRunMetrics() {
    clearWordModTimers();
    exitDuelArenaToSolo();
    state.wordIdx = 0; state.typed = []; state.revealed = false;
    state.reportSettled = false; state.settledReceipt = null; state.duelReportSettled = false;
    state.usedPhysicalKbd = false; state.runPerfectWords = 0; state.hiddenAtTs = 0;
    state.score = 0; state.combo = 0; state.maxCombo = 0;
    state.wordStartTs = 0;
    state.totalKeyTimeMs = 0; state.totalKeysTyped = 0; state.totalKeysActuallyTyped = 0;
    state.totalHits = 0; state.totalNears = 0; state.totalFars = 0;
    state.driftDxSum = 0; state.driftCount = 0; state.history = [];
    builtSlotKey = '';
    modalReport.classList.add('is-hidden');
    modalLab.classList.add('is-hidden');
    shareBox.classList.add('is-hidden');
    if (uiToast) uiToast.classList.remove('is-show');
  }

  function startDailyRun() {
    if (state.runType === 'sandbox') saveMeta();
    state.runType = 'daily';
    state.deck = pickDailyDeck();
    resetRunMetrics();
    armWordModifiers();
    renderQuickPackStrip();
    renderPrompt(-1);
  }

  function startChapterRun(chapterId, modeOverride) {
    if (state.runType === 'sandbox') saveMeta();
    if (modeOverride && (modeOverride === '26' || modeOverride === '9') && modeOverride !== state.mode) {
      state.mode = modeOverride;
      buildKeyboard();
    }
    state.runType = 'chapter';
    state.chapterId = chapterId;
    state.deck = pickChapterDeck(chapterId, null);
    resetRunMetrics();
    armWordModifiers();
    renderQuickPackStrip();
    renderPrompt(-1);
    for (var i = 0; i < LAB.CHAPTERS.length; i++) {
      if (LAB.CHAPTERS[i].id === chapterId) { showToast(LOC.chapterToastFmt(LAB.CHAPTERS[i].name)); break; }
    }
  }

  function startEndlessRun() {
    if (state.runType === 'sandbox') saveMeta();
    state.runType = 'endless';
    state.endlessHearts = 3;
    state.endlessCleared = 0;
    state.endlessUsed = {};
    var w0 = pickEndlessWord(0, state.endlessUsed);
    state.endlessUsed[w0.id] = true;
    state.deck = [w0];
    resetRunMetrics();
    armWordModifiers();
    renderQuickPackStrip();
    renderPrompt(-1);
    showToast(LOC.endlessToast);
  }

  function startSandboxMode() {
    state.runType = 'sandbox';
    state.sandboxLastKey = '';
    resetRunMetrics();
    renderQuickPackStrip();
    renderPrompt(-1);
    showToast(LOC.sandboxToast);
  }

  function cyclePlate() {
    var cur = meta.equippedPlate || 'fr4';
    var nextIdx = 0;
    for (var i = 0; i < LAB.PLATES.length; i++) {
      if (LAB.PLATES[i].id === cur) { nextIdx = (i + 1) % LAB.PLATES.length; break; }
    }
    var pl = LAB.PLATES[nextIdx] || LAB.PLATES[0];
    meta.equippedPlate = pl.id;
    saveMeta();
    syncSwitchUI();
    SFX.previewSwitch(meta.equippedSwitchIdx);
    showToast(LOC.plateToastFmt(pl.name));
    if (state.runType === 'sandbox') renderPrompt(-1);
  }

  function cycleUnlockedSwitch() {
    var ownedIdxs = [];
    for (var i = 0; i < LAB.SWITCHES.length; i++) {
      if (meta.unlockedSwitches[LAB.SWITCHES[i].id]) ownedIdxs.push(i);
    }
    if (ownedIdxs.length === 0) ownedIdxs.push(0);
    var pos = ownedIdxs.indexOf(meta.equippedSwitchIdx);
    var nextIdx = ownedIdxs[(pos + 1) % ownedIdxs.length];
    meta.equippedSwitchIdx = nextIdx;
    saveMeta();
    syncSwitchUI();
    SFX.previewSwitch(nextIdx);
    showToast(LAB.SWITCHES[nextIdx].name);
    if (state.runType === 'sandbox') renderPrompt(-1);
  }

  function toggleKeyboardMode() {
    state.mode = state.mode === '26' ? '9' : '26';
    buildKeyboard();
    if (state.runType === 'sandbox') {
      renderPrompt(-1);
    } else if (state.runType === 'duel_relay') {
      startDuelRelay(state.mode);
    } else if (state.runType === 'endless') startEndlessRun();
    else if (state.runType === 'chapter') startChapterRun(state.chapterId);
    else startDailyRun();
    SFX.playKey(0.5, true);
  }

  // ==================== 2P BLIND TYPING DUEL (SPLIT 9-KEY + RELAY 26/9) ====================
  function openDuelPicker() {
    clearEl(duelPickList);
    var opts = [
      { kind: 'split',   title: LOC.duelSplitTitle,   desc: LOC.duelSplitDesc },
      { kind: 'relay26', title: LOC.duelRelay26Title, desc: LOC.duelRelay26Desc },
      { kind: 'relay9',  title: LOC.duelRelay9Title,  desc: LOC.duelRelay9Desc }
    ];
    for (var i = 0; i < opts.length; i++) {
      (function (opt) {
        var row = mkEl('div', 'lab-row' + (opt.kind === 'split' ? ' is-active' : ''));
        var inf = mkEl('div', 'lab-row-info');
        inf.appendChild(mkEl('div', 'lab-row-name', opt.title));
        inf.appendChild(mkEl('div', 'lab-row-desc', opt.desc));
        var btn = mkEl('button', 'lab-action-btn is-ready', LOC.duelGoBtn);
        btn.type = 'button';
        btn.addEventListener('click', function () {
          modalDuelPick.classList.add('is-hidden');
          if (opt.kind === 'split') startDuelSplit();
          else if (opt.kind === 'relay26') startDuelRelay('26');
          else startDuelRelay('9');
        });
        row.appendChild(inf); row.appendChild(btn);
        duelPickList.appendChild(row);
      })(opts[i]);
    }
    modalDuelPick.classList.remove('is-hidden');
  }

  function startDuelRelay(modeKey) {
    state.lastDuelKind = modeKey === '9' ? 'relay9' : 'relay26';
    if (state.mode !== modeKey) {
      state.mode = modeKey;
      buildKeyboard();
    }
    state.runType = 'duel_relay';
    state.relayTurn = 1;
    state.relayP1Snap = null;
    state.deck = pickDuelDeck();
    resetRunMetrics();
    renderQuickPackStrip();
    renderPrompt(-1);
  }

  function createDuelPlayerState() {
    return { typed: [], done: false, startTs: 0, finishTs: 0, score: 0, hits: 0, total: 0, keysTyped: 0, timeMs: 0, history: [] };
  }

  function bindDuelTouchBtn(btn, onDownCb, onUpCb) {
    var lastTouch = 0;
    if (global.PointerEvent) {
      btn.addEventListener('pointerdown', function (ev) {
        if (ev.pointerType === 'mouse' && ev.button !== 0) return;
        if (ev.preventDefault) ev.preventDefault();
        onDownCb();
      });
      btn.addEventListener('pointerup', onUpCb);
      btn.addEventListener('pointerleave', onUpCb);
      btn.addEventListener('pointercancel', onUpCb);
    } else {
      btn.addEventListener('touchstart', function (ev) {
        lastTouch = Date.now();
        if (ev.preventDefault) ev.preventDefault();
        onDownCb();
      }, { passive: false });
      btn.addEventListener('touchend', onUpCb);
      btn.addEventListener('touchcancel', onUpCb);
      btn.addEventListener('mousedown', function (ev) {
        if (ev.button !== 0 || Date.now() - lastTouch < 480) return;
        if (ev.preventDefault) ev.preventDefault();
        onDownCb();
      });
      btn.addEventListener('mouseup', onUpCb);
      btn.addEventListener('mouseleave', onUpCb);
    }
  }

  function buildDuelPad(container, playerNum) {
    clearEl(container);
    for (var r = 0; r < NINE_ROWS.length; r++) {
      var rowDiv = mkEl('div', 'duel-pad-row');
      for (var c = 0; c < NINE_ROWS[r].length; c++) {
        (function (cell, colIdx) {
          var btn = mkEl('button', 'duel-key' + (cell.k === '5' ? ' is-homing' : ''));
          btn.type = 'button';
          btn.setAttribute('aria-label', 'P' + playerNum + ' ' + cell.k);
          var downAt = 0;
          bindDuelTouchBtn(btn, function () {
            var ps = playerNum === 1 ? duelSplit.p1 : duelSplit.p2;
            if (!duelSplit.active || duelSplit.revealed || !ps || ps.done) return;
            btn.classList.add('is-pressed');
            downAt = Date.now();
            if (SFX.playKeyDown) SFX.playKeyDown(colIdx / 2, false, 0);
            else SFX.playKey(colIdx / 2, false);
            B.haptic('light');
            handleDuelSplitKey(playerNum, cell.k);
          }, function () {
            if (!btn.classList.contains('is-pressed')) return;
            btn.classList.remove('is-pressed');
            if (downAt > 0 && SFX.playKeyUp) SFX.playKeyUp(colIdx / 2, false, Date.now() - downAt);
            downAt = 0;
          });
          rowDiv.appendChild(btn);
        })(NINE_ROWS[r][c], c);
      }
      container.appendChild(rowDiv);
    }
  }

  function startDuelSplit() {
    clearWordModTimers();
    clearDuelTimers();
    state.lastDuelKind = 'split';
    state.runType = 'duel_split';
    state.duelReportSettled = false;
    duelTimerPill.classList.add('is-hidden');
    modalLab.classList.add('is-hidden');
    modalReport.classList.add('is-hidden');
    modalDuelPick.classList.add('is-hidden');
    modalDuelReport.classList.add('is-hidden');
    duelSplit.active = true;
    duelSplit.deck = pickDuelDeck();
    duelSplit.wordIdx = 0;
    duelSplit.revealed = false;
    duelSplit.firstFinisher = 0;
    duelSplit.p1 = createDuelPlayerState();
    duelSplit.p2 = createDuelPlayerState();
    buildDuelPad(d1Pad, 1);
    buildDuelPad(d2Pad, 2);
    appShell.classList.add('is-hidden');
    duelArena.classList.remove('is-hidden');
    renderDuelSplit();
  }

  function duelTargetSeq() {
    var it = duelSplit.deck[duelSplit.wordIdx] || WORDS[0];
    return pinyinToT9(it.pinyin);
  }

  function renderDuelHalfSlots(slotsEl, statusEl, ps, target, revealed) {
    clearEl(slotsEl);
    for (var i = 0; i < target.length; i++) {
      var box = mkEl('span', 'duel-slot');
      if (revealed) {
        var tk = ps.typed[i] || '-';
        var ck = target.charAt(i);
        var ev = tk === '-' ? { cls: 'far' } : keyDistance(tk, ck, '9');
        box.classList.add('is-' + ev.cls);
        box.textContent = tk;
      } else if (i < ps.typed.length) {
        box.classList.add('is-filled');
      }
      slotsEl.appendChild(box);
    }
    if (!revealed) {
      statusEl.textContent = ps.done ? LOC.duelWaitOther : (ps.typed.length + '/' + target.length);
    } else {
      var lastH = ps.history[ps.history.length - 1];
      statusEl.textContent = lastH ? LOC.duelDoneFmt(lastH.acc, lastH.pts || 0) : '';
    }
  }

  function renderDuelSplit() {
    var it = duelSplit.deck[duelSplit.wordIdx] || WORDS[0];
    var target = duelTargetSeq();
    d1Word.textContent = it.word;
    d2Word.textContent = it.word;
    d1Score.textContent = String(duelSplit.p1.score);
    d2Score.textContent = String(duelSplit.p2.score);
    duelRoundPill.textContent = LOC.duelRoundFmt(duelSplit.wordIdx + 1, ROUND_SIZE);
    btnDuelNext.classList.toggle('is-invisible', !duelSplit.revealed);
    renderDuelHalfSlots(d1Slots, d1Status, duelSplit.p1, target, duelSplit.revealed);
    renderDuelHalfSlots(d2Slots, d2Status, duelSplit.p2, target, duelSplit.revealed);
  }

  function scoreDuelWord(ps, item, target, isFirstFast) {
    var hits = 0, nears = 0;
    for (var i = 0; i < target.length; i++) {
      var tk = ps.typed[i];
      if (!tk) continue;
      var ev = keyDistance(tk, target.charAt(i), '9');
      if (ev.cls === 'hit') hits++;
      else if (ev.cls === 'near') nears++;
    }
    var typedLen = ps.typed.length;
    var elapsed = (ps.startTs > 0 && typedLen > 0) ? Math.max(300, (ps.finishTs || Date.now()) - ps.startTs) : 0;
    ps.hits += hits;
    ps.total += target.length;
    ps.keysTyped += typedLen;
    ps.timeMs += elapsed;
    var acc = Math.round((hits / target.length) * 100);
    var pts = Math.round((hits / target.length) * 20) + Math.round((nears / target.length) * 6);
    if (isFirstFast && acc >= 70) pts += 5;
    ps.score += pts;
    ps.history.push({
      word: item.word, target: target, typed: ps.typed.join('') || '---',
      acc: acc, hits: hits, total: target.length, pts: pts
    });
  }

  function settleDuelSplitRound() {
    if (!duelSplit.active || duelSplit.revealed) return;
    clearDuelTimers();
    duelTimerPill.classList.add('is-hidden');
    duelSplit.revealed = true;
    var item = duelSplit.deck[duelSplit.wordIdx] || WORDS[0];
    var target = duelTargetSeq();
    scoreDuelWord(duelSplit.p1, item, target, duelSplit.firstFinisher === 1);
    scoreDuelWord(duelSplit.p2, item, target, duelSplit.firstFinisher === 2);
    SFX.playReveal('good');
    B.haptic('medium');
    renderDuelSplit();
    duelSplit.autoNextTimer = setTimeout(function () {
      advanceDuelSplitRound();
    }, 1850);
  }

  function advanceDuelSplitRound() {
    if (!duelSplit.active || !duelSplit.revealed) return;
    clearDuelTimers();
    if (duelSplit.wordIdx + 1 >= ROUND_SIZE) {
      duelSplit.active = false;
      openDuelReportModal(duelSplit.p1, duelSplit.p2, LOC.duelSplitTitle);
      return;
    }
    duelSplit.wordIdx += 1;
    duelSplit.revealed = false;
    duelSplit.firstFinisher = 0;
    duelSplit.p1.typed = []; duelSplit.p1.done = false; duelSplit.p1.startTs = 0; duelSplit.p1.finishTs = 0;
    duelSplit.p2.typed = []; duelSplit.p2.done = false; duelSplit.p2.startTs = 0; duelSplit.p2.finishTs = 0;
    duelTimerPill.classList.add('is-hidden');
    renderDuelSplit();
  }

  function handleDuelSplitKey(playerNum, keyChar) {
    if (!duelSplit.active || duelSplit.revealed) return;
    var ps = playerNum === 1 ? duelSplit.p1 : duelSplit.p2;
    if (ps.done) return;
    if (keyChar === 'BKSP') {
      if (ps.typed.length > 0) { ps.typed.pop(); renderDuelSplit(); }
      return;
    }
    var target = duelTargetSeq();
    if (ps.typed.length >= target.length) return;
    if (ps.typed.length === 0) ps.startTs = Date.now();
    ps.typed.push(keyChar);
    if (ps.typed.length >= target.length) {
      ps.done = true;
      ps.finishTs = Date.now();
      if (!duelSplit.firstFinisher) {
        duelSplit.firstFinisher = playerNum;
        if (!(duelSplit.p1.done && duelSplit.p2.done)) {
          duelSplit.countdownSec = 5;
          duelTimerPill.textContent = duelSplit.countdownSec + 's';
          duelTimerPill.classList.remove('is-hidden');
          duelSplit.countdownTimer = setInterval(function () {
            if (document.hidden) return;
            duelSplit.countdownSec -= 1;
            if (duelSplit.countdownSec <= 0) {
              settleDuelSplitRound();
            } else {
              duelTimerPill.textContent = duelSplit.countdownSec + 's';
            }
          }, 1000);
        }
      }
      if (duelSplit.p1.done && duelSplit.p2.done) {
        settleDuelSplitRound();
        return;
      }
    }
    renderDuelSplit();
  }

  function worstEntryOf(hist) {
    var worst = (hist && hist[0]) ? hist[0] : { word: '-', typed: '-', acc: 100, hits: 0, total: 0 };
    if (!hist) return worst;
    for (var i = 0; i < hist.length; i++) {
      if (hist[i].acc <= worst.acc) worst = hist[i];
    }
    return worst;
  }

  function formatDuelWorstText(w, isT9Mode) {
    if (!w || w.word === '-') return '';
    if (isT9Mode) {
      var hitPart = (typeof w.hits === 'number' && w.total > 0) ? (' (' + w.hits + '/' + w.total + ')') : '';
      return w.word + ' · ' + w.acc + '%' + hitPart;
    }
    return w.word + ' -> ' + w.typed + ' (' + w.acc + '%)';
  }

  function openDuelReportModal(p1Snap, p2Snap, modeLabel) {
    clearDuelTimers();
    var p1Acc = p1Snap.total > 0 ? Math.round((p1Snap.hits / p1Snap.total) * 1000) / 10 : 0;
    var p2Acc = p2Snap.total > 0 ? Math.round((p2Snap.hits / p2Snap.total) * 1000) / 10 : 0;
    var p1Num = typeof p1Snap.keysTyped === 'number' ? p1Snap.keysTyped : p1Snap.total;
    var p2Num = typeof p2Snap.keysTyped === 'number' ? p2Snap.keysTyped : p2Snap.total;
    var p1Spd = (p1Num > 0 && p1Snap.timeMs > 0) ? Math.min(12, p1Num / (p1Snap.timeMs / 1000)).toFixed(1) : '0.0';
    var p2Spd = (p2Num > 0 && p2Snap.timeMs > 0) ? Math.min(12, p2Num / (p2Snap.timeMs / 1000)).toFixed(1) : '0.0';
    var p1Worst = worstEntryOf(p1Snap.history);
    var p2Worst = worstEntryOf(p2Snap.history);

    // Anti-farm guarded reward settlement (require >=60% accuracy & max 3 rewarded duels/day)
    var duelEarned = 0;
    var todayNum = getLocalDayNum();
    if (meta.duelRewardDayNum !== todayNum) {
      meta.duelRewardDayNum = todayNum;
      meta.duelRewardCountToday = 0;
    }
    if (!state.duelReportSettled) {
      state.duelReportSettled = true;
      var validDuel = Math.max(p1Acc, p2Acc) >= 60;
      if (validDuel) {
        meta.duelsPlayed += 1;
        if (meta.duelRewardCountToday < 3) {
          duelEarned = 40;
          meta.caps += duelEarned;
          meta.duelRewardCountToday += 1;
        }
        saveMeta();
        syncMetaHud();
      }
    }
    var leftToday = Math.max(0, 3 - meta.duelRewardCountToday);

    var winCode = 0;
    if (p1Snap.score > p2Snap.score) winCode = 1;
    else if (p2Snap.score > p1Snap.score) winCode = 2;
    else if (p1Acc > p2Acc) winCode = 1;
    else if (p2Acc > p1Acc) winCode = 2;

    var winText = winCode === 1 ? LOC.duelWin1 : (winCode === 2 ? LOC.duelWin2 : LOC.duelDraw);
    var penText = winCode === 1 ? LOC.duelPenaltyP1 : (winCode === 2 ? LOC.duelPenaltyP2 : LOC.duelPenaltyDraw);
    var isT9Duel = (state.lastDuelKind === 'split' || state.lastDuelKind === 'relay9');

    drSub.textContent = LOC.duelReceiptSubFmt(modeLabel);
    drWinner.textContent = winText;
    drPenalty.textContent = penText;
    if (drCapsBanner) {
      drCapsBanner.textContent = LOC.duelCapsEarnedFmt(duelEarned, meta.caps, leftToday);
      drCapsBanner.classList.remove('is-hidden');
    }
    drP1Col.classList.toggle('is-winner', winCode === 1);
    drP2Col.classList.toggle('is-winner', winCode === 2);
    drP1Acc.textContent = p1Acc.toFixed(1) + '%';
    drP2Acc.textContent = p2Acc.toFixed(1) + '%';
    drP1Meta.textContent = p1Snap.score + (LOC.lang === 'en' ? ' pts · ' : '分 · ') + p1Spd + (LOC.lang === 'en' ? ' k/s' : '键/s');
    drP2Meta.textContent = p2Snap.score + (LOC.lang === 'en' ? ' pts · ' : '分 · ') + p2Spd + (LOC.lang === 'en' ? ' k/s' : '键/s');
    drP1Worst.textContent = formatDuelWorstText(p1Worst, isT9Duel);
    drP2Worst.textContent = formatDuelWorstText(p2Worst, isT9Duel);

    clearEl(drHistory);
    var rows = Math.max(p1Snap.history.length, p2Snap.history.length);
    for (var i = 0; i < rows; i++) {
      var h1 = p1Snap.history[i] || { word: '-', acc: 0 };
      var h2 = p2Snap.history[i] || { word: '-', acc: 0 };
      var row = mkEl('div', 'rc-item');
      row.appendChild(mkEl('span', 'dr-hist-word', h1.word));
      row.appendChild(mkEl('span', 'dr-hist-p ' + (h1.acc >= h2.acc ? 'is-hit' : 'is-near'), LOC.duelP1Label + ' ' + h1.acc + '%'));
      row.appendChild(mkEl('span', 'dr-hist-p ' + (h2.acc >= h1.acc ? 'is-hit' : 'is-near'), LOC.duelP2Label + ' ' + h2.acc + '%'));
      drHistory.appendChild(row);
    }

    state.duelShareText = LOC.duelShareFmt(winText, p1Acc.toFixed(1), p2Acc.toFixed(1), p1Worst, p2Worst, penText);
    var posterRows = [];
    for (var ri = 0; ri < rows; ri++) {
      var rh1 = p1Snap.history[ri] || { word: '-', acc: 0 };
      var rh2 = p2Snap.history[ri] || { word: '-', acc: 0 };
      posterRows.push({ left: rh1.word, right: LOC.duelP1Label + ' ' + rh1.acc + '%  vs  ' + LOC.duelP2Label + ' ' + rh2.acc + '%' });
    }
    drawReceiptPoster({
      series: drSeries ? drSeries.textContent : LOC.seriesLabel,
      title: LOC.duelReceiptTitle,
      sub: LOC.duelReceiptSubFmt(modeLabel),
      heroLeft: winText,
      heroRight: penText,
      highlight: LOC.duelP1Label + ' ' + p1Acc.toFixed(1) + '%  vs  ' + LOC.duelP2Label + ' ' + p2Acc.toFixed(1) + '%',
      rows: posterRows,
      footer: LOC.appTitle + ' · ' + LOC.appSub
    });
    drShareBox.classList.add('is-hidden');
    btnDrShare.textContent = state.xhsShareAvailable ? LOC.shareCardBtn : LOC.duelShareBtn;
    SFX.playReveal('win');
    modalDuelReport.classList.remove('is-hidden');
  }

  // ==================== SOLO / ENDLESS RECEIPT MODAL ====================
  function openReportModal() {
    var acc = state.totalKeysTyped > 0 ? (state.totalHits / state.totalKeysTyped) * 100 : 0;
    var accRound = Math.round(acc * 10) / 10;
    var speed = (state.totalKeysActuallyTyped > 0 && state.totalKeyTimeMs > 0) ? (state.totalKeysActuallyTyped / (state.totalKeyTimeMs / 1000)) : 0;
    var speedCapped = Math.min(12.0, speed);
    var speedTxt = (Math.round(speedCapped * 10) / 10).toFixed(1);

    var perfWords = 0;
    var worst = state.history[0] || { word: currentItem().word, typed: currentTargetSeq(), acc: 100 };
    for (var i = 0; i < state.history.length; i++) {
      if (state.history[i].hits === state.history[i].total) perfWords++;
      if (state.history[i].acc <= worst.acc) worst = state.history[i];
    }

    var stampObj = LOC.stamps[LOC.stamps.length - 1];
    for (var s = 0; s < LOC.stamps.length; s++) {
      if (accRound >= LOC.stamps[s].min) { stampObj = LOC.stamps[s]; break; }
    }

    var lbScore = computeLbScore(accRound, speedCapped, state.score, state.mode);
    var sr = state.settledReceipt;
    if (!state.reportSettled || !sr) {
      var earnedCaps = 0, dailyBonus = 0, chestBonus = 0, starsGained = 0;
      var passedFloor = state.runType === 'endless' ? (state.endlessCleared >= 1) : (accRound >= 60);
      var rewardReason = 'ok';
      var isNewPb = false;
      var isNewEndlessPb = false;
      var beatBoss = false;
      var bossGap = 0;

      if (!passedFloor) {
        rewardReason = state.runType === 'endless' ? 'endless_zero' : 'low_acc';
      } else {
        if (state.usedPhysicalKbd) rewardReason = 'phys_kbd';
        if (state.runPerfectWords > 0) meta.perfectWords += state.runPerfectWords;
        if (!state.usedPhysicalKbd) {
          var spX10 = Math.round(speedCapped * 10);
          if (accRound >= 85 && spX10 > meta.bestSpeedX10) meta.bestSpeedX10 = spX10;
        }

        if (state.runType === 'endless') {
          earnedCaps = Math.min(300, state.endlessCleared * 18);
          if (state.endlessCleared > meta.bestEndless) {
            isNewEndlessPb = true;
            meta.bestEndless = state.endlessCleared;
          }
        } else {
          var newStars = accRound >= 92 ? 3 : (accRound >= 78 ? 2 : 1);
          earnedCaps = 24 + Math.round(accRound * 0.35);
          if (state.runType === 'chapter') {
            var ck = state.chapterId + ':' + state.mode;
            var prevRec = meta.chapters[ck];
            var prevSt = prevRec ? prevRec.stars : 0;
            if (!prevRec) earnedCaps += 35;
            if (newStars > prevSt) {
              starsGained = newStars - prevSt;
              earnedCaps += starsGained * 25;
              meta.chapters[ck] = { stars: newStars, bestAcc: Math.max(prevRec ? prevRec.bestAcc : 0, accRound) };
            } else if (prevRec && accRound > prevRec.bestAcc) {
              meta.chapters[ck].bestAcc = accRound;
            }
          } else if (state.runType === 'daily') {
            var todayNum = getLocalDayNum();
            if (meta.lastDailyDayNum !== todayNum) {
              var nextStreak = (meta.lastDailyDayNum === todayNum - 1) ? (meta.dailyStreak + 1) : 1;
              meta.dailyStreak = nextStreak;
              if (nextStreak > (meta.bestDailyStreak || 0)) meta.bestDailyStreak = nextStreak;
              meta.lastDailyDayNum = todayNum;
              meta.dailyWins += 1;
              dailyBonus = 90 + nextStreak * 20;
              chestBonus = nextStreak % 7 === 0 ? 420 : (nextStreak % 3 === 0 ? 180 : 0);
              earnedCaps += dailyBonus + chestBonus;
            }
          }
        }
        meta.caps += earnedCaps;
      }

      var bestPb = state.mode === '26' ? meta.pb26 : meta.pb9;
      if (!state.usedPhysicalKbd && state.runType !== 'endless' && passedFloor && accRound > bestPb) {
        isNewPb = true;
        bestPb = accRound;
        if (state.mode === '26') meta.pb26 = accRound;
        else meta.pb9 = accRound;
      }

      var prevBossScore = state.boss ? state.boss.score : 0;
      var swObjForNote = LAB.SWITCHES[meta.equippedSwitchIdx] || LAB.SWITCHES[0];
      var shortSwNote = swObjForNote.name.replace(/^\d+\s*/, '');
      var shortModeNote = state.mode === '9' ? (LOC.lang === 'en' ? 'T9' : '9键') : (LOC.lang === 'en' ? 'QWERTY' : '26键');
      var runScoreNote = LOC.scoreNoteFmt(shortModeNote, accRound.toFixed(1), speedTxt, shortSwNote);

      if (state.boss && !state.usedPhysicalKbd && passedFloor && state.runType !== 'endless') {
        if (lbScore > state.boss.score) {
          beatBoss = true;
          state.boss.score = lbScore;
          state.boss.nickname = LOC.myNewBossName;
          state.boss.scoreNote = runScoreNote;
          SFX.playReveal('win');
        } else {
          bossGap = Math.max(1, state.boss.score - lbScore);
        }
      }

      sr = {
        earnedCaps: earnedCaps, dailyBonus: dailyBonus, chestBonus: chestBonus,
        starsGained: starsGained, rewardReason: rewardReason,
        isNewPb: isNewPb, bestPb: bestPb, isNewEndlessPb: isNewEndlessPb,
        passedFloor: passedFloor, beatBoss: beatBoss, bossGap: bossGap,
        myPower: lbScore, bossScoreRef: prevBossScore
      };
      state.settledReceipt = sr;
      state.reportSettled = true;
      saveMeta();
      syncMetaHud();

      if (B.syncSharedPass && passedFloor) {
        B.syncSharedPass('20261226-blind-typing', Math.round(accRound));
      }

      // Weekly leaderboard: strictly touch-only, 5-word runs only (blocks 1-word Endless sniping!)
      if (state.xhsRankAvailable && !state.usedPhysicalKbd && state.runType !== 'endless' && passedFloor && accRound >= 60) {
        B.submitScore(1, lbScore, runScoreNote).then(function (res) {
          if (res && res.hidden) {
            state.xhsRankAvailable = false;
            btnRcRank.classList.add('is-hidden');
          }
        });
      }
    }

    shareBox.classList.add('is-hidden');
    if (uiToast) uiToast.classList.remove('is-show');
    rcTitle.textContent = state.runType === 'endless' ? LOC.endlessTitle : LOC.reportTitle;
    rcSub.textContent = state.runType === 'endless'
      ? LOC.endlessSubFmt(state.endlessCleared, meta.bestEndless)
      : LOC.reportSub;
    rcAcc.textContent = accRound.toFixed(1) + '%';
    rcRank.textContent = stampObj.rank;
    rcStamp.textContent = stampObj.label;
    rcVScore.textContent = String(state.score);
    rcVSpeed.textContent = speedTxt;
    rcKPerf.textContent = state.runType === 'endless' ? LOC.statEndlessCleared : LOC.statPerfect;
    rcVPerf.textContent = state.runType === 'endless'
      ? String(state.endlessCleared)
      : (Math.min(perfWords, ROUND_SIZE) + '/' + ROUND_SIZE);

    if (rcPb) {
      if (state.usedPhysicalKbd) {
        rcPb.textContent = LOC.physKbdNote;
        rcPb.classList.remove('is-hidden');
      } else if (state.runType === 'endless') {
        if (meta.bestEndless > 0) {
          rcPb.textContent = sr.isNewEndlessPb ? LOC.pbEndlessNewFmt(meta.bestEndless) : LOC.pbEndlessKeepFmt(meta.bestEndless);
          rcPb.classList.remove('is-hidden');
        } else {
          rcPb.classList.add('is-hidden');
        }
      } else if (sr.bestPb > 0) {
        rcPb.textContent = sr.isNewPb ? LOC.pbNewFmt(sr.bestPb.toFixed(1)) : LOC.pbKeepFmt(sr.bestPb.toFixed(1));
        rcPb.classList.remove('is-hidden');
      } else {
        rcPb.classList.add('is-hidden');
      }
    }

    if (rcBossBadge) {
      if (sr.beatBoss) {
        rcBossBadge.textContent = LOC.bossBeatBannerFmt(sr.myPower, sr.bossScoreRef);
        rcBossBadge.classList.remove('is-hidden');
      } else if (sr.bossGap > 0) {
        rcBossBadge.textContent = LOC.bossTrailFmt(sr.myPower, sr.bossScoreRef);
        rcBossBadge.classList.remove('is-hidden');
      } else {
        rcBossBadge.classList.add('is-hidden');
      }
    }

    if (rcCapsBanner) {
      rcCapsBanner.textContent = LOC.capsEarnedFmt(sr.earnedCaps, meta.caps, sr.dailyBonus, sr.chestBonus, sr.starsGained, sr.rewardReason);
      rcCapsBanner.classList.remove('is-hidden');
    }

    var avgDx = state.driftCount > 0 ? (state.driftDxSum / state.driftCount) : 0;
    if (state.runType === 'endless' && state.endlessCleared === 0) rcDrift.textContent = LOC.endlessZeroBeat;
    else if (accRound >= 98) rcDrift.textContent = LOC.driftPerfect;
    else if (avgDx > 0.35) rcDrift.textContent = LOC.driftRight.replace('{v}', Math.abs(avgDx).toFixed(1));
    else if (avgDx < -0.35) rcDrift.textContent = LOC.driftLeft.replace('{v}', Math.abs(avgDx).toFixed(1));
    else rcDrift.textContent = LOC.driftCenter;

    var isFlawless = worst.acc === 100 && accRound === 100;
    if (rcWorstCard) {
      if (state.history.length > 0) {
        rcWorstCard.textContent = isFlawless ? LOC.worstFlawlessText : LOC.worstBlunderFmt(worst.word, worst.typed, worst.acc);
        rcWorstCard.classList.toggle('is-flawless', isFlawless);
        rcWorstCard.classList.remove('is-hidden');
      } else {
        rcWorstCard.classList.add('is-hidden');
      }
    }

    clearEl(rcHistory);
    for (var h = 0; h < state.history.length; h++) {
      var it = state.history[h];
      var row = mkEl('div', 'rc-item');
      row.appendChild(mkEl('span', 'rc-item-w', it.word));
      row.appendChild(mkEl('span', 'rc-item-typed', it.typed));
      row.appendChild(mkEl('span', 'rc-item-acc ' + (it.acc === 100 ? 'is-hit' : (it.acc >= 70 ? 'is-near' : 'is-far')), it.acc + '%'));
      rcHistory.appendChild(row);
    }

    var modeName = state.mode === '9' ? (LOC.lang === 'en' ? 'T9 9-Key' : '9键九宫格') : (LOC.lang === 'en' ? '26-Key QWERTY' : '26键全拼');
    state.lastShareText = LOC.shareFmt(modeName, accRound.toFixed(1), stampObj.rank + ' ' + stampObj.label, worst.word, worst.typed, isFlawless);
    var soloPosterRows = [];
    for (var sp = 0; sp < state.history.length; sp++) {
      var sh = state.history[sp];
      soloPosterRows.push({ left: sh.word, right: sh.typed + '  ' + sh.acc + '%' });
    }
    drawReceiptPoster({
      series: LOC.seriesLabel,
      title: rcTitle.textContent,
      sub: rcSub.textContent,
      heroLeft: accRound.toFixed(1) + '%',
      heroRight: stampObj.rank + ' ' + stampObj.label,
      highlight: isFlawless ? LOC.worstFlawlessText : LOC.worstBlunderFmt(worst.word, worst.typed, worst.acc),
      rows: soloPosterRows,
      footer: modeName + ' · ' + speedTxt + (LOC.lang === 'en' ? ' k/s' : ' 键/秒')
    });
    renderDesktopStudioPanel();
    btnRcShare.textContent = state.xhsShareAvailable
      ? LOC.shareCardBtn
      : (isFlawless ? LOC.sharePerfBtn : (accRound >= 88 ? LOC.shareHighBtn : LOC.shareBtn));
    btnRcRank.textContent = LOC.rankBtn;
    btnRcReward.textContent = LOC.rewardBtn;
    btnRcFlip.textContent = LOC.flipModeReplay(state.mode === '26');
    modalReport.classList.remove('is-hidden');
  }

  // ==================== 3-TAB CUSTOM KEYCAP LAB MODAL ====================
  function renderLabModal() {
    var st = getTotalStars();
    var chDone = getChaptersClearedCount(null);
    labSub.textContent = LOC.rankPillFmt(getRankName(), st, LAB.MAX_STARS) + ' · ' + LOC.capsFmt(meta.caps);
    tabLabChapters.textContent = LOC.labTabs.chapters;
    tabLabGear.textContent = LOC.labTabs.gear;
    if (tabLabBounties.childNodes[0]) tabLabBounties.childNodes[0].nodeValue = LOC.labTabs.bounties;
    tabLabChapters.classList.toggle('is-active', state.labTab === 'chapters');
    tabLabGear.classList.toggle('is-active', state.labTab === 'gear');
    tabLabBounties.classList.toggle('is-active', state.labTab === 'bounties');
    syncMetaHud();

    var isCh = state.labTab === 'chapters';
    var isGear = state.labTab === 'gear';
    labModeRow.classList.toggle('is-hidden', !(isCh || isGear));
    clearEl(labList);

    if (isCh) {
      clearEl(labModeRow);
      var m26 = mkEl('button', 'lab-mode-btn' + (state.labModeView === '26' ? ' is-active' : ''), LOC.labMode26Tab);
      m26.type = 'button';
      m26.addEventListener('click', function () { state.labModeView = '26'; renderLabModal(); });
      var m9 = mkEl('button', 'lab-mode-btn' + (state.labModeView === '9' ? ' is-active' : ''), LOC.labMode9Tab);
      m9.type = 'button';
      m9.addEventListener('click', function () { state.labModeView = '9'; renderLabModal(); });
      labModeRow.appendChild(m26); labModeRow.appendChild(m9);

      labList.appendChild(mkEl('div', 'lab-progress-bar', LOC.labProgressFmt(st, LAB.MAX_STARS, chDone, LAB.CHAPTERS.length)));
      labList.appendChild(buildHeatmapEl());

      // Endless Survival Banner
      var eCard = mkEl('div', 'endless-card');
      var eInf = mkEl('div', 'endless-info');
      eInf.appendChild(mkEl('div', 'endless-title', LOC.endlessBannerTitle));
      eInf.appendChild(mkEl('div', 'endless-sub', LOC.endlessBannerSub));
      var eBtn = mkEl('button', 'lab-action-btn is-ready', LOC.endlessGoBtn);
      eBtn.type = 'button';
      eBtn.addEventListener('click', function () {
        if (state.labModeView !== state.mode) { state.mode = state.labModeView; buildKeyboard(); }
        startEndlessRun();
      });
      eCard.appendChild(eInf); eCard.appendChild(eBtn);
      labList.appendChild(eCard);

      for (var ci = 0; ci < LAB.CHAPTERS.length; ci++) {
        (function (ch) {
          var rec = meta.chapters[ch.id + ':' + state.labModeView];
          var stN = rec ? rec.stars : 0;
          var starStr = (stN >= 1 ? '★' : '☆') + (stN >= 2 ? '★' : '☆') + (stN >= 3 ? '★' : '☆');
          var row = mkEl('div', 'lab-row' + ((state.runType === 'chapter' && state.chapterId === ch.id && state.labModeView === state.mode) || ch.isHot ? ' is-active' : ''));
          var inf = mkEl('div', 'lab-row-info');
          inf.appendChild(mkEl('div', 'lab-row-name', ch.name));
          inf.appendChild(mkEl('div', 'lab-row-desc', ch.tag + ' · 30' + (LOC.lang === 'en' ? ' words' : '词') + (rec ? (' · ' + rec.bestAcc.toFixed(1) + '%') : '')));
          var rightBtn = mkEl('button', 'lab-action-btn is-ready', LOC.labChapterGoPrefix + starStr);
          rightBtn.type = 'button';
          rightBtn.addEventListener('click', function () { startChapterRun(ch.id, state.labModeView); });
          row.appendChild(inf); row.appendChild(rightBtn);
          labList.appendChild(row);
        })(LAB.CHAPTERS[ci]);
      }
    } else if (isGear) {
      clearEl(labModeRow);
      var gTh = mkEl('button', 'lab-mode-btn' + (state.labGearSub === 'themes' ? ' is-active' : ''), LOC.labGearThemesTab);
      gTh.type = 'button';
      gTh.addEventListener('click', function () { state.labGearSub = 'themes'; renderLabModal(); });
      var gSw = mkEl('button', 'lab-mode-btn' + (state.labGearSub === 'switches' ? ' is-active' : ''), LOC.labGearSwitchesTab);
      gSw.type = 'button';
      gSw.addEventListener('click', function () { state.labGearSub = 'switches'; renderLabModal(); });
      labModeRow.appendChild(gTh); labModeRow.appendChild(gSw);

      var today = getLocalDayNum();
      var done = meta.lastDailyDayNum === today;
      var streak = getActiveDailyStreak();
      labList.appendChild(mkEl('div', 'daily-hook-strip' + (done ? ' is-done' : ''), done ? LOC.dailyHookDoneFmt(streak) : LOC.dailyHookOpenFmt(streak)));

      if (state.labGearSub === 'themes') {
        labList.appendChild(mkEl('div', 'lab-sec-title', LOC.labSecThemes));
        for (var ti = 0; ti < LAB.THEMES.length; ti++) {
          (function (th) {
            var owned = !!meta.unlockedThemes[th.id];
            var eq = meta.equippedTheme === th.id;
            var canBuy = !owned && meta.caps >= th.cost;
            var row = mkEl('div', 'lab-row' + (eq ? ' is-active' : ''));
            var inf = mkEl('div', 'lab-row-info');
            inf.appendChild(mkEl('div', 'lab-row-name', th.name));
            inf.appendChild(mkEl('div', 'lab-row-desc', th.desc));
            var swBar = mkEl('div', 'lab-swatch-bar');
            swBar.style.background = th.sw;
            inf.appendChild(swBar);
            var lbl = eq ? LOC.labOwned : (owned ? LOC.labEquip : LOC.labUnlockFmt(th.cost));
            var btn = mkEl('button', 'lab-action-btn' + (eq ? ' is-done' : (owned || canBuy ? ' is-ready' : '')), lbl);
            btn.type = 'button';
            btn.disabled = eq || (!owned && !canBuy);
            btn.addEventListener('click', function () {
              if (!owned) {
                if (meta.caps < th.cost) { showLabToast(LOC.labLackCaps); return; }
                meta.caps -= th.cost;
                meta.unlockedThemes[th.id] = true;
              }
              applyTheme(th.id);
              SFX.playKey(0.5, true);
              renderLabModal();
            });
            row.appendChild(inf); row.appendChild(btn);
            labList.appendChild(row);
          })(LAB.THEMES[ti]);
        }
      } else {
        // Plate Material Selector (3 Plates x 12 Switches = 36 Acoustic Combos)
        labList.appendChild(mkEl('div', 'lab-sec-title', LOC.labSecPlates));
        var plateRow = mkEl('div', 'plate-row');
        for (var pi = 0; pi < LAB.PLATES.length; pi++) {
          (function (pl) {
            var pBtn = mkEl('button', 'plate-btn' + ((meta.equippedPlate || 'fr4') === pl.id ? ' is-active' : ''), pl.name);
            pBtn.type = 'button';
            pBtn.addEventListener('click', function () {
              if (SFX.isMuted()) { SFX.setMuted(false); syncMuteUI(); }
              meta.equippedPlate = pl.id;
              saveMeta();
              syncSwitchUI();
              SFX.previewSwitch(meta.equippedSwitchIdx);
              showLabToast(LOC.plateToastFmt(pl.name + ' · ' + pl.desc));
              if (state.runType === 'sandbox') renderPrompt(-1);
              renderLabModal();
            });
            plateRow.appendChild(pBtn);
          })(LAB.PLATES[pi]);
        }
        labList.appendChild(plateRow);

        labList.appendChild(mkEl('div', 'lab-sec-title', LOC.labSecSwitches));
        for (var si = 0; si < LAB.SWITCHES.length; si++) {
          (function (idx, sw) {
            var owned = !!meta.unlockedSwitches[sw.id];
            var eq = meta.equippedSwitchIdx === idx;
            var canBuy = !owned && meta.caps >= sw.cost;
            var row = mkEl('div', 'lab-row' + (eq ? ' is-active' : ''));
            var inf = mkEl('div', 'lab-row-info');
            inf.appendChild(mkEl('div', 'lab-row-name', sw.name));
            inf.appendChild(mkEl('div', 'lab-row-desc', sw.desc));
            var lbl = eq ? LOC.labOwned : (owned ? LOC.labEquip : LOC.labUnlockFmt(sw.cost));
            var btn = mkEl('button', 'lab-action-btn' + (eq ? ' is-done' : (owned || canBuy ? ' is-ready' : '')), lbl);
            btn.type = 'button';
            btn.disabled = eq || (!owned && !canBuy);
            btn.addEventListener('click', function () {
              if (SFX.isMuted()) { SFX.setMuted(false); syncMuteUI(); }
              if (!owned) {
                if (meta.caps < sw.cost) { showLabToast(LOC.labLackCaps); return; }
                meta.caps -= sw.cost;
                meta.unlockedSwitches[sw.id] = true;
              }
              meta.equippedSwitchIdx = idx;
              saveMeta();
              syncSwitchUI();
              SFX.previewSwitch(idx);
              if (state.runType === 'sandbox') renderPrompt(-1);
              renderLabModal();
            });
            var btnPair = mkEl('div', 'lab-btn-pair');
            var audBtn = mkEl('button', 'lab-audition-btn', LOC.lang === 'en' ? 'Hear' : '试听');
            audBtn.type = 'button';
            audBtn.addEventListener('click', function () {
              if (SFX.isMuted()) { SFX.setMuted(false); syncMuteUI(); }
              SFX.previewSwitch(idx);
            });
            btnPair.appendChild(audBtn);
            btnPair.appendChild(btn);
            row.appendChild(inf); row.appendChild(btnPair);
            labList.appendChild(row);
          })(si, LAB.SWITCHES[si]);
        }
      }
    } else {
      var sortedBounties = LAB.BOUNTIES.slice().sort(function (a, b) {
        var ac = !!meta.claimedBounties[a.id];
        var bc = !!meta.claimedBounties[b.id];
        var ar = !ac && getBountyProgress(a) >= a.target;
        var br = !bc && getBountyProgress(b) >= b.target;
        var ra = ar ? 0 : (ac ? 2 : 1);
        var rb = br ? 0 : (bc ? 2 : 1);
        return ra - rb;
      });
      for (var bi = 0; bi < sortedBounties.length; bi++) {
        (function (b) {
          var prog = Math.min(b.target, getBountyProgress(b));
          var claimed = !!meta.claimedBounties[b.id];
          var ready = !claimed && prog >= b.target;
          var row = mkEl('div', 'lab-row' + (ready ? ' is-active' : ''));
          var inf = mkEl('div', 'lab-row-info');
          inf.appendChild(mkEl('div', 'lab-row-name', b.name));
          inf.appendChild(mkEl('div', 'lab-row-desc', b.desc));
          var pText = b.stat === 'bestSpeedX10' ? ((prog / 10).toFixed(1) + ' / ' + (b.target / 10).toFixed(1)) : (prog + ' / ' + b.target);
          inf.appendChild(mkEl('div', 'lab-row-prog', pText));
          var lbl = claimed ? LOC.labClaimed : (ready ? LOC.labClaimFmt(b.caps) : LOC.labLockedFmt(b.caps));
          var btn = mkEl('button', 'lab-action-btn' + (ready ? ' is-ready' : (claimed ? ' is-done' : '')), lbl);
          btn.type = 'button';
          btn.disabled = !ready;
          if (ready) {
            btn.addEventListener('click', function () {
              meta.claimedBounties[b.id] = true;
              meta.caps += b.caps;
              saveMeta();
              SFX.playReveal('perfect');
              renderLabModal();
            });
          }
          row.appendChild(inf); row.appendChild(btn);
          labList.appendChild(row);
        })(sortedBounties[bi]);
      }
    }
  }

  function openLabModal(tabName) {
    if (tabName) state.labTab = tabName;
    state.labModeView = state.mode;
    if (uiToast) uiToast.classList.remove('is-show');
    if (labToast) labToast.classList.add('is-hidden');
    renderLabModal();
    modalLab.classList.remove('is-hidden');
  }

  function openRankModal() {
    rankMine.textContent = LOC.rankMyPrefix + LOC.rankLoading;
    clearEl(rankList);
    rankList.appendChild(mkEl('div', 'rank-empty', LOC.rankLoading));
    modalRank.classList.remove('is-hidden');

    B.loadLeaderboard(1, 'week').then(function (res) {
      if (!res || !res.ok) {
        if (res && res.hidden) {
          state.xhsRankAvailable = false;
          btnRcRank.classList.add('is-hidden');
          modalRank.classList.add('is-hidden');
          return;
        }
        rankMine.textContent = LOC.rankMyPrefix + (LOC.rankPending || LOC.rankNoScore);
        clearEl(rankList);
        rankList.appendChild(mkEl('div', 'rank-empty', LOC.rankRetry || LOC.rankEmpty));
        return;
      }
      var mine = res.mine || {};
      var mineTxt = LOC.rankNotPart;
      if (mine.status === 'EXACT' || (!mine.status && Number(mine.rank || 0) > 0)) {
        mineTxt = '#' + mine.rank + ' (' + Math.round(Number(mine.score || 0)) + LOC.rankPtsSuffix + ')';
      } else if (mine.status === 'PENDING') mineTxt = LOC.rankPending;
      else if (mine.status === 'OVER_LIMIT') mineTxt = LOC.rankOverLimit;
      else if (mine.status === 'NO_SCORE') mineTxt = LOC.rankNoScore;
      rankMine.textContent = LOC.rankMyPrefix + mineTxt;

      clearEl(rankList);
      if (!res.list || res.list.length === 0) {
        rankList.appendChild(mkEl('div', 'rank-empty', LOC.rankEmpty));
        return;
      }
      var maxRows = Math.min(20, res.list.length);
      for (var i = 0; i < maxRows; i++) {
        var item = res.list[i] || {};
        var row = mkEl('div', 'rank-row');
        row.appendChild(mkEl('span', '', '#' + (item.rank || (i + 1)) + ' ' + (item.nickname || LOC.rankAnon)));
        row.appendChild(mkEl('span', '', Math.round(Number(item.score || 0)) + LOC.rankPtsSuffix));
        rankList.appendChild(row);
      }
    });
  }

  function isModalOpen() {
    return !modalLab.classList.contains('is-hidden')
      || !modalReport.classList.contains('is-hidden')
      || !modalRank.classList.contains('is-hidden')
      || !modalDuelPick.classList.contains('is-hidden')
      || !modalDuelHandoff.classList.contains('is-hidden')
      || !modalDuelReport.classList.contains('is-hidden');
  }

  function showManualShareBox() {
    shareBox.value = state.lastShareText;
    shareBox.classList.remove('is-hidden');
    try { shareBox.focus(); shareBox.select(); } catch (e) {}
    btnRcShare.textContent = LOC.copiedBtn;
  }

  // Event Bindings
  btnDaily.addEventListener('click', function () {
    startDailyRun();
    SFX.playKey(0.5, true);
    showToast(LOC.dailyToast);
  });
  btnMute.addEventListener('click', function () { SFX.setMuted(!SFX.isMuted()); syncMuteUI(); });
  if (btnLandMute) btnLandMute.addEventListener('click', function () { SFX.setMuted(!SFX.isMuted()); syncMuteUI(); });
  if (btnLandDuel) btnLandDuel.addEventListener('click', function () { openDuelPicker(); });
  if (btnDuelMute) btnDuelMute.addEventListener('click', function () { SFX.setMuted(!SFX.isMuted()); syncMuteUI(); });
  btnLab.addEventListener('click', function () { openLabModal(countClaimableBounties() > 0 ? 'bounties' : 'chapters'); });
  btnSound.addEventListener('click', function () { state.labGearSub = 'switches'; openLabModal('gear'); });
  btnLabClose.addEventListener('click', function () { modalLab.classList.add('is-hidden'); });
  tabLabChapters.addEventListener('click', function () { state.labTab = 'chapters'; renderLabModal(); });
  tabLabGear.addEventListener('click', function () { state.labTab = 'gear'; renderLabModal(); });
  tabLabBounties.addEventListener('click', function () { state.labTab = 'bounties'; renderLabModal(); });
  btnModeTop.addEventListener('click', toggleKeyboardMode);
  btnNineBksp.addEventListener('click', function () { handleKeyPress('BKSP', 0.9, true, false, false); });

  btnDuelPickClose.addEventListener('click', function () { modalDuelPick.classList.add('is-hidden'); });
  btnDuelExit.addEventListener('click', function () { startDailyRun(); });
  btnDuelNext.addEventListener('click', function () { advanceDuelSplitRound(); });
  bindDuelTouchBtn(d1Bksp, function () {
    if (!duelSplit.active || duelSplit.revealed || !duelSplit.p1 || duelSplit.p1.done) return;
    d1Bksp.classList.add('is-pressed');
    if (SFX.playKeyDown) SFX.playKeyDown(0.9, true, 0);
    handleDuelSplitKey(1, 'BKSP');
  }, function () {
    if (!d1Bksp.classList.contains('is-pressed')) return;
    d1Bksp.classList.remove('is-pressed');
    if (SFX.playKeyUp) SFX.playKeyUp(0.9, true, 45);
  });
  bindDuelTouchBtn(d2Bksp, function () {
    if (!duelSplit.active || duelSplit.revealed || !duelSplit.p2 || duelSplit.p2.done) return;
    d2Bksp.classList.add('is-pressed');
    if (SFX.playKeyDown) SFX.playKeyDown(0.9, true, 0);
    handleDuelSplitKey(2, 'BKSP');
  }, function () {
    if (!d2Bksp.classList.contains('is-pressed')) return;
    d2Bksp.classList.remove('is-pressed');
    if (SFX.playKeyUp) SFX.playKeyUp(0.9, true, 45);
  });

  btnHandoffGo.addEventListener('click', function () {
    modalDuelHandoff.classList.add('is-hidden');
    state.relayTurn = 2;
    state.wordIdx = 0; state.typed = []; state.revealed = false;
    state.score = 0; state.combo = 0; state.maxCombo = 0;
    state.wordStartTs = 0;
    state.totalKeyTimeMs = 0; state.totalKeysTyped = 0; state.totalKeysActuallyTyped = 0;
    state.totalHits = 0; state.totalNears = 0; state.totalFars = 0;
    state.driftDxSum = 0; state.driftCount = 0; state.history = [];
    builtSlotKey = '';
    SFX.playKey(0.5, true);
    renderPrompt(-1);
  });

  btnDrSolo.addEventListener('click', function () { startDailyRun(); });
  btnDrRematch.addEventListener('click', function () {
    modalDuelReport.classList.add('is-hidden');
    if (state.lastDuelKind === 'split') startDuelSplit();
    else if (state.lastDuelKind === 'relay9') startDuelRelay('9');
    else startDuelRelay('26');
  });
  btnDrShare.addEventListener('click', function () {
    if (state.xhsShareAvailable) {
      B.triggerNativeShare(LOC.duelReceiptTitle, state.duelShareText).then(function (r) {
        if (r && r.ok) btnDrShare.textContent = LOC.sharedNativeDone || LOC.copiedBtn;
        else {
          drShareBox.value = state.duelShareText;
          drShareBox.classList.remove('is-hidden');
          try { drShareBox.focus(); drShareBox.select(); } catch (e) {}
          btnDrShare.textContent = LOC.copiedBtn;
        }
      });
      return;
    }
    drShareBox.value = state.duelShareText;
    drShareBox.classList.remove('is-hidden');
    try { drShareBox.focus(); drShareBox.select(); } catch (e) {}
    btnDrShare.textContent = LOC.copiedBtn;
  });

  btnLeftAction.addEventListener('click', function () {
    if (state.runType === 'sandbox') {
      cyclePlate();
      return;
    }
    if (state.revealed) {
      if (state.runType === 'endless' && state.endlessHearts > 0 && !state.reportSettled) {
        state.endlessHearts = 0;
        openReportModal();
        renderPrompt(-1);
        SFX.playKey(0.5, true);
      } else if (state.runType === 'duel_relay') {
        startDailyRun();
      } else {
        toggleKeyboardMode();
      }
    } else { skipOrRetryWord(); SFX.playKey(0.2, false); }
  });

  btnRightAction.addEventListener('click', function () {
    if (state.runType === 'sandbox') {
      cycleUnlockedSwitch();
      return;
    }
    if (state.revealed) {
      nextWordOrReport();
      SFX.playKey(0.7, true);
    } else if (state.runType === 'duel_relay') {
      startDailyRun();
    } else {
      openDuelPicker();
    }
  });

  btnRcReplay.addEventListener('click', function () {
    if (state.runType === 'endless') startEndlessRun();
    else if (state.runType === 'chapter') startChapterRun(state.chapterId);
    else startDailyRun();
  });
  btnRcFlip.addEventListener('click', toggleKeyboardMode);
  btnRcLab.addEventListener('click', function () {
    modalReport.classList.add('is-hidden');
    openLabModal(countClaimableBounties() > 0 ? 'bounties' : 'gear');
  });
  btnRcShare.addEventListener('click', function () {
    if (state.xhsShareAvailable) {
      B.triggerNativeShare(LOC.appTitle, state.lastShareText).then(function (r) {
        if (r && r.ok) btnRcShare.textContent = LOC.sharedNativeDone || LOC.copiedBtn;
        else showManualShareBox();
      });
      return;
    }
    showManualShareBox();
  });
  btnRcRank.addEventListener('click', openRankModal);
  btnRankClose.addEventListener('click', function () { modalRank.classList.add('is-hidden'); });
  btnRcReward.addEventListener('click', function () {
    B.triggerReward().then(function (res) { if (res && res.ok) btnRcReward.textContent = LOC.rewardDone; });
  });

  // Hardware Keyboard Support with Split Key-Down / Key-Up Physics
  global.addEventListener('keydown', function (ev) {
    if (ev.metaKey || ev.ctrlKey || ev.altKey || ev.repeat) return;
    if (duelSplit.active) return;
    if (isModalOpen()) {
      if (ev.key === 'Escape') {
        modalLab.classList.add('is-hidden');
        modalRank.classList.add('is-hidden');
        modalDuelPick.classList.add('is-hidden');
      }
      return;
    }
    var k = ev.key;
    if (state.revealed && state.runType !== 'sandbox') {
      if (k === 'Enter' || k === ' ') { ev.preventDefault(); nextWordOrReport(); }
      return;
    }
    if (k === 'Backspace') {
      ev.preventDefault();
      if (keyElMap.BKSP) keyElMap.BKSP.classList.add('is-pressed');
      keyDownTsMap.BKSP = Date.now();
      if (SFX.playKeyDown) SFX.playKeyDown(0.9, true, state.combo);
      handleKeyPress('BKSP', 0.9, true, true, true);
      return;
    }
    if (state.mode === '26' && k && k.length === 1) {
      var up = k.toUpperCase();
      if (up >= 'A' && up <= 'Z') {
        ev.preventDefault();
        var pos = QWERTY_POS[up];
        var cn = pos ? pos.c / 9 : 0.5;
        if (keyElMap[up]) keyElMap[up].classList.add('is-pressed');
        keyDownTsMap[up] = Date.now();
        if (SFX.playKeyDown) SFX.playKeyDown(cn, false, state.combo);
        handleKeyPress(up, cn, false, true, true);
      }
    } else if (state.mode === '9' && k && k.length === 1) {
      if (k >= '1' && k <= '9') {
        ev.preventDefault();
        var npos = NINE_POS[k];
        var ncn = npos ? npos.c / 2 : 0.5;
        if (keyElMap[k]) keyElMap[k].classList.add('is-pressed');
        keyDownTsMap[k] = Date.now();
        if (SFX.playKeyDown) SFX.playKeyDown(ncn, false, state.combo);
        handleKeyPress(k, ncn, false, true, true);
      }
    }
  });

  global.addEventListener('keyup', function (ev) {
    if (duelSplit.active) return;
    var k = ev.key;
    var keyId = k === 'Backspace' ? 'BKSP' : (k && k.length === 1 ? k.toUpperCase() : '');
    if (keyId && keyElMap[keyId] && keyElMap[keyId].classList.contains('is-pressed')) {
      keyElMap[keyId].classList.remove('is-pressed');
      var downAt = keyDownTsMap[keyId] || 0;
      keyDownTsMap[keyId] = 0;
      if (downAt > 0 && SFX.playKeyUp) {
        var isLarge = keyId === 'BKSP';
        var colN = isLarge ? 0.9 : 0.5;
        SFX.playKeyUp(colN, isLarge, Date.now() - downAt);
      }
    }
  });

  if (typeof document !== 'undefined' && document.addEventListener) {
    document.addEventListener('contextmenu', function (ev) {
      if (ev.target && ev.target.tagName === 'TEXTAREA') return;
      ev.preventDefault();
    });
    document.addEventListener('gesturestart', function (ev) { ev.preventDefault(); });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        if (!state.hiddenAtTs) state.hiddenAtTs = Date.now();
        releaseAllPressed();
        saveMeta();
        if (SFX && SFX.suspend) SFX.suspend();
      } else if (state.hiddenAtTs > 0) {
        var deltaMs = Math.max(0, Date.now() - state.hiddenAtTs);
        if (state.wordStartTs > 0 && !state.revealed) state.wordStartTs += deltaMs;
        if (duelSplit.active && !duelSplit.revealed) {
          if (duelSplit.p1 && duelSplit.p1.startTs > 0 && !duelSplit.p1.done) duelSplit.p1.startTs += deltaMs;
          if (duelSplit.p2 && duelSplit.p2.startTs > 0 && !duelSplit.p2.done) duelSplit.p2.startTs += deltaMs;
        }
        state.hiddenAtTs = 0;
      }
    });
  }
  global.addEventListener('blur', releaseAllPressed);
  global.addEventListener('pagehide', function () { releaseAllPressed(); clearWordModTimers(); clearDuelTimers(); saveMeta(); if (SFX && SFX.suspend) SFX.suspend(); });

  if (B.isFeedRail && B.isFeedRail()) document.body.classList.add('feed-rail-safe');
  B.isLeaderboardReady().then(function (ok) { state.xhsRankAvailable = !!ok; if (ok) btnRcRank.classList.remove('is-hidden'); });
  B.isRewardReady().then(function (ok) { state.xhsRewardAvailable = !!ok; if (ok) { btnRcReward.classList.remove('is-hidden'); B.enableCloseRetention(); } });
  B.isNativeShareReady().then(function (ok) { state.xhsShareAvailable = !!ok; if (ok) btnRcShare.textContent = LOC.shareCardBtn; });
  if (B.getTopChampion) {
    B.getTopChampion(1).then(function (champ) {
      if (champ && champ.ok && champ.score > 0) {
        state.boss = {
          nickname: champ.nickname,
          score: Math.round(champ.score),
          scoreNote: champ.scoreNote || '',
          source: champ.source || 'live'
        };
        syncBossStrip();
      }
    });
  }

  // Clean QA hooks
  global.__BLIND_QA = {
    setMode: function (m) { state.mode = m === '9' ? '9' : '26'; buildKeyboard(); renderPrompt(-1); },
    setTheme: function (th) { meta.unlockedThemes[th] = true; applyTheme(th); },
    setPlate: function (pl) { meta.equippedPlate = pl; syncSwitchUI(); renderPrompt(-1); },
    openLab: function (tab) {
      meta.caps = Math.max(meta.caps, 420);
      meta.chapters['ch01_office:26'] = { stars: 3, bestAcc: 98.4 };
      meta.bestEndless = Math.max(meta.bestEndless, 6);
      meta.perfectWords = Math.max(meta.perfectWords, 8);
      openLabModal(tab || 'chapters');
    },
    startEndless: startEndlessRun,
    startChapter: startChapterRun,
    startSandbox: startSandboxMode,
    startDuelSplit: startDuelSplit,
    startDuelRelay: startDuelRelay,
    openDuelPicker: openDuelPicker,
    pressChar: function (ch) { flashKeyEl(ch); handleKeyPress(ch, 0.5, false, false, false); },
    nextWord: nextWordOrReport,
    showDuelDemoResult: function () {
      state.lastDuelKind = 'split';
      state.duelReportSettled = false;
      var p1 = LOC.lang === 'en' ? {
        score: 95, hits: 40, total: 42, keysTyped: 42, timeMs: 8900,
        history: [
          { word: 'DELULU MODE', typed: '3358586633', acc: 100, hits: 10, total: 10 },
          { word: 'BRAIN ROT',   typed: '27246768',   acc: 100, hits: 8,  total: 8  },
          { word: 'GIRL MATH',   typed: '44756285',   acc: 88,  hits: 7,  total: 8  },
          { word: 'COOKED FR',   typed: '26653337',   acc: 100, hits: 8,  total: 8  },
          { word: 'WE SO BACK',  typed: '93762226',   acc: 88,  hits: 7,  total: 8  }
        ]
      } : {
        score: 95, hits: 58, total: 62, keysTyped: 62, timeMs: 13200,
        history: [
          { word: '已老实了', typed: '9452674453',     acc: 100, hits: 10, total: 10 },
          { word: '班味太重', typed: '22693482494665', acc: 93,  hits: 13, total: 14 },
          { word: '草台班子', typed: '22682422694',    acc: 100, hits: 11, total: 11 },
          { word: '松弛感满', typed: '7664244426625',  acc: 92,  hits: 12, total: 13 },
          { word: '纯爱战神', typed: '24862494267425', acc: 86,  hits: 12, total: 14 }
        ]
      };
      var p2 = LOC.lang === 'en' ? {
        score: 72, hits: 32, total: 42, keysTyped: 42, timeMs: 10500,
        history: [
          { word: 'DELULU MODE', typed: '3358585533', acc: 80, hits: 8,  total: 10 },
          { word: 'BRAIN ROT',   typed: '27245769',   acc: 75, hits: 6,  total: 8  },
          { word: 'GIRL MATH',   typed: '44756294',   acc: 88, hits: 7,  total: 8  },
          { word: 'COOKED FR',   typed: '26553237',   acc: 63, hits: 5,  total: 8  },
          { word: 'WE SO BACK',  typed: '93752226',   acc: 75, hits: 6,  total: 8  }
        ]
      } : {
        score: 72, hits: 48, total: 62, keysTyped: 62, timeMs: 15500,
        history: [
          { word: '已老实了', typed: '9452684452',     acc: 80, hits: 8,  total: 10 },
          { word: '班味太重', typed: '22693482494554', acc: 79, hits: 11, total: 14 },
          { word: '草台班子', typed: '22682522684',    acc: 82, hits: 9,  total: 11 },
          { word: '松弛感满', typed: '7665244425626',  acc: 62, hits: 8,  total: 13 },
          { word: '纯爱战神', typed: '24862494267425', acc: 86, hits: 12, total: 14 }
        ]
      };
      openDuelReportModal(p1, p2, LOC.duelSplitTitle);
    },
    showReportDemo: function () {
      state.mode = '26'; state.runType = 'daily'; state.usedPhysicalKbd = false;
      state.reportSettled = false; state.settledReceipt = null;
      buildKeyboard();
      if (LOC.lang === 'en') {
        state.history = [
          { word: 'DELULU MODE',  target: 'DELULUMODE',   typed: 'DELIKUMOSW',   acc: 60,  hits: 6,  total: 10 },
          { word: 'COFFEE FIRST', target: 'COFFEEFIRST',  typed: 'COFFEEFIRST',  acc: 100, hits: 11, total: 11 },
          { word: 'BRAIN ROT',    target: 'BRAINROT',     typed: 'BRAINROT',     acc: 100, hits: 8,  total: 8  },
          { word: 'PLOT TWIST',   target: 'PLOTTWIST',    typed: 'PLOTTWOSY',    acc: 78,  hits: 7,  total: 9  },
          { word: 'TOUCH GRASS',  target: 'TOUCHGRASS',   typed: 'TOUCHGRASS',   acc: 100, hits: 10, total: 10 }
        ];
        state.totalKeysTyped = 48; state.totalHits = 42;
      } else {
        state.history = [
          { word: '已老实了', target: 'YILAOSHILE',     typed: 'YIKSPDJILE',     acc: 50,  hits: 5,  total: 10 },
          { word: '班味太重', target: 'BANWEITAIZHONG', typed: 'BANWEITAIZHONG', acc: 100, hits: 14, total: 14 },
          { word: '圣诞快乐', target: 'SHENGDANKUAILE', typed: 'SHENGDANKUAILE', acc: 100, hits: 14, total: 14 },
          { word: '发工资了', target: 'FAGONGZILE',     typed: 'FAGONGZOLW',     acc: 80,  hits: 8,  total: 10 },
          { word: '草台班子', target: 'CAOTAIBANZI',    typed: 'CAOTAIBANZI',    acc: 100, hits: 11, total: 11 }
        ];
        state.totalKeysTyped = 59; state.totalHits = 52;
      }
      state.totalKeyTimeMs = 11400; state.totalKeysActuallyTyped = state.totalKeysTyped; state.score = 85; state.driftDxSum = 1.9; state.driftCount = 4;
      openReportModal();
    },
    getState: function () {
      return {
        wordCount: WORDS.length, chapterCount: LAB.CHAPTERS.length,
        themeCount: LAB.THEMES.length, switchCount: LAB.SWITCHES.length,
        plateCount: LAB.PLATES.length, bountyCount: LAB.BOUNTIES.length,
        mode: state.mode, runType: state.runType, theme: meta.equippedTheme,
        plate: meta.equippedPlate, caps: meta.caps, totalStars: getTotalStars(),
        word: currentItem().word, target: currentTargetSeq(),
        revealed: state.revealed, score: state.score, duelActive: duelSplit.active
      };
    },
    _debug: { meta: meta, state: state, duelSplit: duelSplit, openReportModal: openReportModal, getTotalStars: getTotalStars, getBountyProgress: getBountyProgress, getUnlockedPremiumGearCount: getUnlockedPremiumGearCount }
  };

  syncStaticLocale();
  applyTheme(meta.equippedTheme);
  syncSwitchUI();
  syncMuteUI();
  syncMetaHud();
  buildKeyboard();
  startDailyRun();

  var qaTheme = getQueryParam('qa_theme');
  if (qaTheme) { meta.unlockedThemes[qaTheme] = true; applyTheme(qaTheme); }
  var qaMode = getQueryParam('qa_mode');
  if (qaMode === '9') { state.mode = '9'; buildKeyboard(); renderPrompt(-1); }
  var qaState = getQueryParam('qa_state');
  if (qaState === 'reveal') {
    var tgt = currentTargetSeq();
    for (var ri = 0; ri < tgt.length; ri++) {
      var chR = ri === 2 ? (state.mode === '9' ? '6' : 'K') : tgt.charAt(ri);
      handleKeyPress(chR, 0.5, false, false, true);
    }
  } else if (qaState === 'endless') {
    startEndlessRun();
    state.endlessCleared = 4; state.combo = 4; state.score = 95;
    renderPrompt(-1);
  } else if (qaState === 'sandbox') {
    startSandboxMode();
    handleSandboxTap('G');
  } else if (qaState === 'boss') {
    state.boss = {
      nickname: LOC.lang === 'en' ? 'CrownTypist' : '墨羽榜一·无刻键神',
      score: 11200,
      scoreNote: LOC.lang === 'en' ? 'QWERTY 96.4% · 4.8k/s' : '26键 96.4% · 4.8键/s · 石子轴',
      source: 'preview'
    };
    syncBossStrip();
  } else if (qaState === 'duel_pick') {
    openDuelPicker();
  } else if (qaState === 'duel_split') {
    startDuelSplit();
    handleDuelSplitKey(1, '9'); handleDuelSplitKey(1, '4'); handleDuelSplitKey(1, '5');
    handleDuelSplitKey(2, '9'); handleDuelSplitKey(2, '4');
  } else if (qaState === 'duel_result') {
    global.__BLIND_QA.showDuelDemoResult();
  } else if (qaState === 'lab_chapters') { global.__BLIND_QA.openLab('chapters'); }
  else if (qaState === 'lab_gear') { state.labGearSub = 'switches'; global.__BLIND_QA.openLab('gear'); }
  else if (qaState === 'lab_bounties') { global.__BLIND_QA.openLab('bounties'); }
  else if (qaState === 'result') {
    state.boss = {
      nickname: LOC.lang === 'en' ? 'CrownTypist' : '墨羽榜一·无刻键神',
      score: 10200,
      scoreNote: LOC.lang === 'en' ? 'QWERTY 91.0%' : '26键 91.0%',
      source: 'preview'
    };
    global.__BLIND_QA.showReportDemo();
  }
})(window);
