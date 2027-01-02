/* Blind Keycaps: Custom Lab (L4) - Pure ES5, strict DOM builders, safeInt + allowlist save,
 * 11 Chapters (330 Prompts / 66 Mastery Stars across QWERTY & T9), 12 Themes, 12 Switches x 3 Plates (36 Acoustics),
 * 5 Master Prestige Mods, 3-Tier Daily Supply Chests, 7-Day Check-In, Spatial Peek Tickets, Weak-Key Drill,
 * Split Key-Down/Key-Up Physics, 2P Face-to-Face T9 Split & Pass-and-Play Relay Duels, Online 1v1 Active Skill Arena!
 */
(function (global) {
  'use strict';

  var LOC = global.BLIND_LOCALE;
  var WORDS = global.BLIND_WORDS || [];
  var LAB = global.BLIND_LAB || { CHAPTERS: [], THEMES: [], SWITCHES: [], PLATES: [], BOUNTIES: [], RANKS: [], MAX_STARS: 66 };
  var SFX = global.BLIND_SFX;
  var B = global.YumoBridge || {
    isFeedRail: function () { return false; },
    isXhsContainer: function () { return false; },
    haptic: function () {},
    isLeaderboardReady: function () { return Promise.resolve(false); },
    isRewardReady: function () { return Promise.resolve(false); },
    isNativeShareReady: function () { return Promise.resolve(false); },
    enableCloseRetention: function () {},
    submitScore: function () { return Promise.resolve({ ok: false }); },
    loadLeaderboard: function () { return Promise.resolve({ ok: false }); },
    getTopChampion: function () { return Promise.resolve({ ok: false }); },
    checkAuthorFollow: function () { return Promise.resolve({ ok: false, supported: false, hasBonus: false }); },
    syncSharedPass: function () { return Promise.resolve({ ok: false }); },
    setSharePosterProvider: function () {},
    postCommentWithImage: function () { return Promise.resolve({ ok: false, unsupported: true }); },
    postChallengeNote: function () { return Promise.resolve({ ok: false, unsupported: true }); },
    savePosterToAlbum: function () { return Promise.resolve({ ok: false, unsupported: true }); },
    shareImagePoster: function () { return Promise.resolve({ ok: false, unsupported: true }); },
    loadCloudState: function () { return Promise.resolve({ ok: false, unsupported: true }); },
    saveCloudState: function () { return Promise.resolve({ ok: false, unsupported: true }); },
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

  function getUtc0Parts() {
    var d = new Date();
    var y = d.getUTCFullYear();
    var m = d.getUTCMonth() + 1;
    var day = d.getUTCDate();
    var mm = m < 10 ? ('0' + m) : String(m);
    var dd = day < 10 ? ('0' + day) : String(day);
    return {
      y: y, m: m, d: day,
      ymd: y * 10000 + m * 100 + day,
      dayNum: Math.floor(Date.UTC(y, m - 1, day) / 86400000),
      label: y + '-' + mm + '-' + dd,
      shortLabel: mm + '/' + dd
    };
  }

  function getUtc8Parts() {
    var d = new Date(Date.now() + 8 * 3600000);
    var y = d.getUTCFullYear();
    var m = d.getUTCMonth() + 1;
    var day = d.getUTCDate();
    var mm = m < 10 ? ('0' + m) : String(m);
    var dd = day < 10 ? ('0' + day) : String(day);
    return {
      y: y, m: m, d: day,
      ymd: y * 10000 + m * 100 + day,
      dayNum: Math.floor(Date.UTC(y, m - 1, day) / 86400000),
      label: y + '-' + mm + '-' + dd,
      shortLabel: mm + '/' + dd
    };
  }

  function getDailyDateParts() {
    return (LOC && LOC.lang === 'en') ? getUtc0Parts() : getUtc8Parts();
  }

  function getLocalDayNum() {
    return getDailyDateParts().dayNum;
  }

  function isChristmasSeason(parts) {
    return !!(parts && parts.m === 12 && parts.d >= 15 && parts.d <= 26);
  }

  function getDailyPool() {
    var parts = getDailyDateParts();
    if (isChristmasSeason(parts)) return WORDS;
    var out = [];
    for (var i = 0; i < WORDS.length; i++) {
      if (WORDS[i].seasonal !== 'xmas') out.push(WORDS[i]);
    }
    return out.length >= ROUND_SIZE ? out : WORDS;
  }

  function isOnlineCapable() {
    return !!getArena();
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
    // Accept both V and U for Chinese pinyin 'u-umlaut' words in 26-key mode (UX-06)
    if (mode !== '9' && LOC && LOC.lang !== 'en' && b === 'V' && a === 'U') {
      return { d: 0, dx: 0, dy: 0, cls: 'hit' };
    }
    var pos = mode === '9' ? NINE_POS : QWERTY_POS;
    var pa = pos[a], pb = pos[b];
    if (!pa || !pb) return { d: 9, dx: 0, dy: 0, cls: 'far' };
    var dx = pa.c - pb.c;
    var dy = pa.r - pb.r;
    var dist = Math.sqrt(dx * dx + dy * dy);
    var nearThresh = 1.45;
    return { d: dist, dx: dx, dy: dy, cls: dist <= nearThresh ? 'near' : 'far' };
  }

  function imul32(a, b) {
    if (typeof Math.imul === 'function') return Math.imul(a, b);
    return ((a & 0xffff) * b + ((((a >>> 16) * b) & 0xffff) << 16)) | 0;
  }

  function getDailySeed() {
    return getDailyDateParts().ymd;
  }

  function getDailySeed16() {
    return ((imul32(getDailyDateParts().ymd, 2654435761) >>> 0) % 65534) + 1;
  }

  function getChapterPoolIdx(chapterId) {
    for (var i = 0; i < LAB.CHAPTERS.length; i++) {
      if (LAB.CHAPTERS[i].id === chapterId) return i + 1;
    }
    return 0;
  }

  function getPoolByIdx(poolIdx) {
    var idx = Number(poolIdx) || 0;
    if (idx >= 1 && idx <= LAB.CHAPTERS.length) {
      var chId = LAB.CHAPTERS[idx - 1].id;
      var chPool = [];
      for (var i = 0; i < WORDS.length; i++) {
        if (WORDS[i].pack === chId) chPool.push(WORDS[i]);
      }
      if (chPool.length >= ROUND_SIZE) return chPool;
    }
    if (idx === 12) {
      var hotPool = [];
      for (var j = 0; j < WORDS.length; j++) {
        var pk = WORDS[j].pack;
        if (pk === 'ch11_viral27' || pk === 'ch02_meme' || pk === 'ch01_office') hotPool.push(WORDS[j]);
      }
      if (hotPool.length >= ROUND_SIZE) return hotPool;
    }
    return WORDS;
  }

  function pickSeededDeckFromPool(srcPool, seed16, count) {
    var base = (srcPool && srcPool.length > 0) ? srcPool : WORDS;
    var n = Math.max(1, Math.min(count || ROUND_SIZE, base.length));
    var s = (Number(seed16) || 1) >>> 0;
    if (s === 0) s = 1337;
    function rnd() {
      s = (imul32(s, 1664525) + 1013904223) >>> 0;
      return s / 4294967296;
    }
    var pool = base.slice();
    var out = [];
    for (var i = 0; i < n && pool.length > 0; i++) {
      var idx = Math.floor(rnd() * pool.length);
      out.push(pool.splice(idx, 1)[0]);
    }
    return out;
  }

  function pickDailyDeck() {
    return pickSeededDeckFromPool(getDailyPool(), getDailySeed16(), ROUND_SIZE);
  }

  function pickChapterDeck(chapterId, excludeId, seed16) {
    var pool = getPoolByIdx(getChapterPoolIdx(chapterId));
    var s = Number(seed16) || (Math.floor(Math.random() * 65534) + 1);
    var out = pickSeededDeckFromPool(pool, s, ROUND_SIZE);
    if (excludeId && out.length > 1 && out[0].id === excludeId) {
      var sw = out[0]; out[0] = out[1]; out[1] = sw;
    }
    return out;
  }

  function pickDuelDeck(seed16) {
    var s = Number(seed16) || (Math.floor(Math.random() * 65534) + 1);
    return pickSeededDeckFromPool(getPoolByIdx(12), s, ROUND_SIZE);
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
      unlockedPrestige: {},
      equippedTheme: 'ivory',
      equippedSwitchIdx: 0,
      equippedPlate: 'fr4',
      muted: false,
      peekTickets: 3,
      seenT9Hint: false,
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
      endlessCapDayNum: 0,
      endlessCapsToday: 0,
      supplyDayNum: 0,
      wordsToday: 0,
      claimedChestsToday: {},
      checkInCount: 0,
      lastCheckInDayNum: 0,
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
    var validPrestige = {};
    var prList = LAB.PRESTIGE || [];
    for (var vpr = 0; vpr < prList.length; vpr++) validPrestige[prList[vpr].id] = true;
    var validChapters = {};
    for (var vc = 0; vc < LAB.CHAPTERS.length; vc++) validChapters[LAB.CHAPTERS[vc].id] = true;
    var validBounties = {};
    for (var vb = 0; vb < LAB.BOUNTIES.length; vb++) validBounties[LAB.BOUNTIES[vb].id] = true;
    var validChests = { copper: true, silver: true, gold: true };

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
      def.unlockedPrestige = sanitizeBoolMap(p.unlockedPrestige, validPrestige);

      def.equippedTheme = (typeof p.equippedTheme === 'string' && hasOwn(validThemes, p.equippedTheme) && hasOwn(def.unlockedThemes, p.equippedTheme)) ? p.equippedTheme : 'ivory';
      var swIdx = safeInt(p.equippedSwitchIdx, 0, 0, LAB.SWITCHES.length - 1);
      if (LAB.SWITCHES[swIdx] && hasOwn(def.unlockedSwitches, LAB.SWITCHES[swIdx].id)) def.equippedSwitchIdx = swIdx;
      def.equippedPlate = (typeof p.equippedPlate === 'string' && hasOwn(validPlates, p.equippedPlate)) ? p.equippedPlate : 'fr4';
      def.muted = p.muted === true;
      def.peekTickets = safeInt(p.peekTickets, 3, 0, 999);
      def.seenT9Hint = p.seenT9Hint === true;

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
      def.endlessCapDayNum = safeInt(p.endlessCapDayNum, 0, 0, 999999);
      def.endlessCapsToday = safeInt(p.endlessCapsToday, 0, 0, 9999);
      def.supplyDayNum = safeInt(p.supplyDayNum, 0, 0, 999999);
      def.wordsToday = safeInt(p.wordsToday, 0, 0, 9999);
      def.claimedChestsToday = sanitizeBoolMap(p.claimedChestsToday, validChests);
      def.checkInCount = safeInt(p.checkInCount, 0, 0, 9999);
      def.lastCheckInDayNum = safeInt(p.lastCheckInDayNum, 0, 0, 999999);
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

  var CLOUD_COLLECTION = 'blind_lab';
  var CLOUD_KEY = (LOC && LOC.lang === 'en') ? 'en_v4' : 'cn_v4';
  var cloudSaveTimer = null;
  var cloudSyncReady = !B.loadCloudState;

  function scheduleCloudSave() {
    if (!B.saveCloudState || !cloudSyncReady) return;
    if (cloudSaveTimer) clearTimeout(cloudSaveTimer);
    cloudSaveTimer = setTimeout(function () {
      cloudSaveTimer = null;
      if (!cloudSyncReady) return;
      try {
        B.saveCloudState(CLOUD_COLLECTION, CLOUD_KEY, meta);
      } catch (e) {}
    }, 650);
  }

  function mergeCloudMeta(p) {
    if (!p || typeof p !== 'object' || Array.isArray(p)) return false;
    var validThemes = {}, validSwitches = {}, validChapters = {}, validBounties = {}, validPrestige = {};
    for (var vt = 0; vt < LAB.THEMES.length; vt++) validThemes[LAB.THEMES[vt].id] = true;
    for (var vs = 0; vs < LAB.SWITCHES.length; vs++) validSwitches[LAB.SWITCHES[vs].id] = true;
    for (var vc = 0; vc < LAB.CHAPTERS.length; vc++) validChapters[LAB.CHAPTERS[vc].id] = true;
    for (var vb = 0; vb < LAB.BOUNTIES.length; vb++) validBounties[LAB.BOUNTIES[vb].id] = true;
    var prList = LAB.PRESTIGE || [];
    for (var vpr = 0; vpr < prList.length; vpr++) validPrestige[prList[vpr].id] = true;
    var changed = false;

    var cCaps = safeInt(p.caps, 0, 0, 9999999);
    if (cCaps > meta.caps) { meta.caps = cCaps; changed = true; }
    var cThemes = sanitizeBoolMap(p.unlockedThemes, validThemes);
    for (var tk in cThemes) { if (hasOwn(cThemes, tk) && !meta.unlockedThemes[tk]) { meta.unlockedThemes[tk] = true; changed = true; } }
    var cSw = sanitizeBoolMap(p.unlockedSwitches, validSwitches);
    for (var sk in cSw) { if (hasOwn(cSw, sk) && !meta.unlockedSwitches[sk]) { meta.unlockedSwitches[sk] = true; changed = true; } }
    var cPr = sanitizeBoolMap(p.unlockedPrestige, validPrestige);
    for (var pk in cPr) { if (hasOwn(cPr, pk) && !meta.unlockedPrestige[pk]) { meta.unlockedPrestige[pk] = true; changed = true; } }
    var cBn = sanitizeBoolMap(p.claimedBounties, validBounties);
    for (var bk in cBn) { if (hasOwn(cBn, bk) && !meta.claimedBounties[bk]) { meta.claimedBounties[bk] = true; changed = true; } }

    var numMaxFields = ['perfectWords', 'bestEndless', 'bestSpeedX10', 'dailyWins', 'bestDailyStreak', 'duelsPlayed', 'sandboxTaps', 'peekTickets', 'checkInCount'];
    for (var nf = 0; nf < numMaxFields.length; nf++) {
      var fld = numMaxFields[nf];
      var cv = safeInt(p[fld], 0, 0, 9999999);
      if (cv > (meta[fld] || 0)) { meta[fld] = cv; changed = true; }
    }
    var cLastCheck = safeInt(p.lastCheckInDayNum, 0, 0, 999999);
    if (cLastCheck > (meta.lastCheckInDayNum || 0)) { meta.lastCheckInDayNum = cLastCheck; changed = true; }
    var cLastDay = safeInt(p.lastDailyDayNum, 0, 0, 999999);
    if (cLastDay > meta.lastDailyDayNum) {
      meta.lastDailyDayNum = cLastDay;
      meta.dailyStreak = Math.max(meta.dailyStreak, safeInt(p.dailyStreak, 0, 0, 9999));
      changed = true;
    } else if (cLastDay === meta.lastDailyDayNum) {
      var cs = safeInt(p.dailyStreak, 0, 0, 9999);
      if (cs > meta.dailyStreak) { meta.dailyStreak = cs; changed = true; }
    }
    var cPb26 = Number(p.pb26);
    if (isFinite(cPb26) && cPb26 > meta.pb26 && cPb26 <= 100) { meta.pb26 = Math.round(cPb26 * 10) / 10; changed = true; }
    var cPb9 = Number(p.pb9);
    if (isFinite(cPb9) && cPb9 > meta.pb9 && cPb9 <= 100) { meta.pb9 = Math.round(cPb9 * 10) / 10; changed = true; }

    if (p.chapters && typeof p.chapters === 'object' && !Array.isArray(p.chapters)) {
      for (var ck in p.chapters) {
        if (!hasOwn(p.chapters, ck)) continue;
        var parts = ck.split(':');
        if (parts.length !== 2 || !hasOwn(validChapters, parts[0]) || (parts[1] !== '26' && parts[1] !== '9')) continue;
        var ce = p.chapters[ck];
        if (!ce || typeof ce !== 'object' || Array.isArray(ce)) continue;
        var st = safeInt(ce.stars, 0, 0, 3);
        var ba = Number(ce.bestAcc);
        if (!isFinite(ba)) ba = 0;
        ba = Math.max(0, Math.min(100, Math.round(ba * 10) / 10));
        if (st >= 1) {
          var loc = meta.chapters[ck];
          if (!loc || st > loc.stars || ba > loc.bestAcc) {
            meta.chapters[ck] = { stars: Math.max(loc ? loc.stars : 0, st), bestAcc: Math.max(loc ? loc.bestAcc : 0, ba) };
            changed = true;
          }
        }
      }
    }
    if (p.keyStats && typeof p.keyStats === 'object' && !Array.isArray(p.keyStats)) {
      for (var ks in p.keyStats) {
        if (!hasOwn(p.keyStats, ks) || !/^[A-Z]$/.test(ks)) continue;
        var ke = p.keyStats[ks];
        if (!ke || typeof ke !== 'object' || Array.isArray(ke)) continue;
        var kh = safeInt(ke.h, 0, 0, 999999), km = safeInt(ke.m, 0, 0, 999999);
        var cur = meta.keyStats[ks];
        if (!cur || (kh + km) > (cur.h + cur.m)) {
          meta.keyStats[ks] = { h: kh, m: km };
          changed = true;
        }
      }
    }
    if (changed) {
      try { if (global.localStorage) global.localStorage.setItem(STORAGE_KEY, JSON.stringify(meta)); } catch (e) {}
    }
    return changed;
  }

  function saveMeta() {
    try {
      if (global.localStorage) global.localStorage.setItem(STORAGE_KEY, JSON.stringify(meta));
    } catch (e) {}
    scheduleCloudSave();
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

  function ensureSupplyDayFresh() {
    var today = getLocalDayNum();
    if (meta.supplyDayNum !== today) {
      meta.supplyDayNum = today;
      meta.wordsToday = 0;
      meta.claimedChestsToday = {};
    }
  }

  function countClaimableSupply() {
    ensureSupplyDayFresh();
    var cnt = 0;
    var today = getLocalDayNum();
    if (meta.lastCheckInDayNum !== today) cnt += 1;
    var chests = LOC.supplyChests || [];
    for (var i = 0; i < chests.length; i++) {
      var ch = chests[i];
      if (!meta.claimedChestsToday[ch.id] && (meta.wordsToday || 0) >= ch.target) cnt += 1;
    }
    return cnt;
  }

  function applyPrestigeVisuals() {
    var pr = meta.unlockedPrestige || {};
    document.body.classList.toggle('prestige-tungsten', !!pr.pr_tungsten);
    document.body.classList.toggle('prestige-artisan', !!pr.pr_artisan);
    document.body.classList.toggle('prestige-monolith', !!pr.pr_monolith);
  }

  function hasAffordableGear() {
    for (var i = 0; i < LAB.THEMES.length; i++) {
      if (LAB.THEMES[i].cost > 0 && !meta.unlockedThemes[LAB.THEMES[i].id] && meta.caps >= LAB.THEMES[i].cost) return true;
    }
    for (var j = 0; j < LAB.SWITCHES.length; j++) {
      if (LAB.SWITCHES[j].cost > 0 && !meta.unlockedSwitches[LAB.SWITCHES[j].id] && meta.caps >= LAB.SWITCHES[j].cost) return true;
    }
    var prList = LAB.PRESTIGE || [];
    for (var k = 0; k < prList.length; k++) {
      if (!meta.unlockedPrestige[prList[k].id] && meta.caps >= prList[k].cost) return true;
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
  var uiFtueHint = document.getElementById('ui-ftue-hint');
  var uiGearPill = document.getElementById('ui-gear-pill');
  var uiRoast = document.getElementById('ui-roast');
  var deskPanelTitle = document.getElementById('desk-panel-title');
  var deskPanelSub = document.getElementById('desk-panel-sub');
  var deskRigCard = document.getElementById('desk-rig-card');
  var deskHmWrap = document.getElementById('desk-hm-wrap');
  var deskQuickWrap = document.getElementById('desk-quick-wrap');
  var rcPosterCanvas = document.getElementById('rc-poster-canvas');
  var keyboardTray = document.getElementById('keyboard-tray');
  var kbdPlate = keyboardTray ? keyboardTray.querySelector('.kbd-plate') : null;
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
  var btnDrComment = document.getElementById('btn-dr-comment');
  var btnDrNote = document.getElementById('btn-dr-note');
  var btnDrShare = document.getElementById('btn-dr-share');
  var btnDrSave = document.getElementById('btn-dr-save');
  var btnDrSolo = document.getElementById('btn-dr-solo');
  var btnDrRematch = document.getElementById('btn-dr-rematch');

  // Lab, Solo Receipt & Rank Modals
  var modalLab = document.getElementById('modal-lab');
  var labTitle = document.getElementById('lab-title');
  var labSub = document.getElementById('lab-sub');
  var btnLabClose = document.getElementById('btn-lab-close');
  var tabLabChapters = document.getElementById('tab-lab-chapters');
  var tabLabGear = document.getElementById('tab-lab-gear');
  var tabLabSupply = document.getElementById('tab-lab-supply');
  var dotTabSupply = document.getElementById('dot-tab-supply');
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
  var btnRcComment = document.getElementById('btn-rc-comment');
  var btnRcNote = document.getElementById('btn-rc-note');
  var btnRcShare = document.getElementById('btn-rc-share');
  var btnRcSave = document.getElementById('btn-rc-save');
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

  // Tier-1 Online 1v1 Arena & Active Skill DOM Refs
  var uiOnlineHud = document.getElementById('ui-online-hud');
  var olRowMe = document.getElementById('ol-row-me');
  var olRowOpp = document.getElementById('ol-row-opp');
  var olHudMyLbl = document.getElementById('ol-hud-my-lbl');
  var olHudMyFill = document.getElementById('ol-hud-my-fill');
  var olHudMyBadge = document.getElementById('ol-hud-my-badge');
  var olHudMyStat = document.getElementById('ol-hud-my-stat');
  var olHudOppLbl = document.getElementById('ol-hud-opp-lbl');
  var olHudOppFill = document.getElementById('ol-hud-opp-fill');
  var olHudOppBadge = document.getElementById('ol-hud-opp-badge');
  var olHudOppStat = document.getElementById('ol-hud-opp-stat');
  var btnOlSkillAttack = document.getElementById('btn-ol-skill-attack');
  var olAtkFill = document.getElementById('ol-atk-fill');
  var olAtkTxt = document.getElementById('ol-atk-txt');
  var btnOlSkillShield = document.getElementById('btn-ol-skill-shield');
  var olShdFill = document.getElementById('ol-shd-fill');
  var olShdTxt = document.getElementById('ol-shd-txt');
  var uiOnlineRule = document.getElementById('ui-online-rule');
  var olHudOppEmote = document.getElementById('ol-hud-opp-emote');
  var uiOnlineAlert = document.getElementById('ui-online-alert');
  var uiOnlineEmotes = document.getElementById('ui-online-emotes');
  var uiBlackoutTag = document.getElementById('ui-blackout-tag');

  var modalOnline = document.getElementById('modal-online');
  var btnOlClose = document.getElementById('btn-ol-close');
  var olMode26 = document.getElementById('ol-mode-26');
  var olMode9 = document.getElementById('ol-mode-9');
  var btnOlQuick = document.getElementById('btn-ol-quick');
  var btnOlCreate = document.getElementById('btn-ol-create');
  var olStatusBox = document.getElementById('ol-status-box');
  var olRoomCodeEl = document.getElementById('ol-room-code');
  var olStatusText = document.getElementById('ol-status-text');
  var olInviteBox = document.getElementById('ol-invite-box');
  var btnOlShare = document.getElementById('btn-ol-share');
  var olJoinSlots = document.getElementById('ol-join-slots');
  var olJoinKeypad = document.getElementById('ol-join-keypad');
  var btnOlJoinClear = document.getElementById('btn-ol-join-clear');
  var btnOlJoinBksp = document.getElementById('btn-ol-join-bksp');
  var btnOlJoinGo = document.getElementById('btn-ol-join-go');

  var ARENA_GAME_ID = 'blind-typing';
  var BASE32_KEYS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  function getArena() {
    var a = global.YumoOnlineArena;
    return (a && typeof a.isAvailable === 'function' && a.isAvailable()) ? a : null;
  }

  var onlineState = {
    active: false,
    isBot: false,
    roomCode: '',
    seed: 1,
    mode: '26',
    inviteText: '',
    oppNick: '',
    oppDone: 0,
    oppAcc: 0,
    oppSpeed: 0,
    oppCombo: 0,
    oppScore: 0,
    oppHits: 0,
    oppTotal: 0,
    oppTimeMs: 0,
    oppFinished: false,
    oppHistory: [],
    myFinished: false,
    attacksSent: 0,
    attacksRecv: 0,
    shieldsUsed: 0,
    myEnergy: 0,
    oppEnergy: 0,
    myShieldUntil: 0,
    oppShieldUntil: 0,
    myBlackoutUntil: 0,
    oppBlackoutUntil: 0,
    botDelayUntil: 0,
    botStunnedWords: 0,
    botTimer: null,
    blackoutTimer: null,
    fxTimer: null,
    alertTimer: null,
    emoteTimer: null,
    finishTimer: null,
    finishCountdown: 0,
    rematchTimer: null,
    rematchCountdown: 0,
    joinBuf: ''
  };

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
    peekTimer: null,
    sandboxPreviewSwitchIdx: -1,
    pendingLeaveKey: '',
    pendingLeaveUntil: 0,
    weakDrillKeys: [],
    duelShareText: '',
    lastShareText: '',
    lastChallengeTitle: '',
    duelChallengeTitle: '',
    lastReceiptSnapshot: null,
    duelReceiptSnapshot: null,
    lastPosterDataUrl: '',
    supporterAura: false,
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
      var targetLen = currentTargetSeq().length || 10;
      state.blitzLeftSec = Math.max(10, Math.ceil(targetLen * 0.95));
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

  function currentRoundTotal() {
    if (state.runType === 'online_race') return 10;
    return ROUND_SIZE;
  }

  function hashStrToSeed16(str) {
    var h = 2166136261;
    var s = String(str || 'blind');
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul ? Math.imul(h, 16777619) : ((h * 16777619) >>> 0);
    }
    return ((h >>> 0) % 65534) + 1;
  }

  function pickSeededDeck(seed16, count, poolIdx) {
    return pickSeededDeckFromPool(getPoolByIdx(poolIdx || 0), seed16, count);
  }

  function syncBossStrip() {
    if (!uiBossBar) return;
    var showBoss = !!(state.boss && state.boss.score > 0 && state.runType !== 'sandbox' && state.runType !== 'duel_relay' && state.runType !== 'duel_split' && state.runType !== 'online_race');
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
    var hasS = countClaimableSupply() > 0;
    var hasDot = hasB || hasS || hasAffordableGear();
    if (dotLab) dotLab.classList.toggle('is-hidden', !hasDot);
    if (dotTabBounties) dotTabBounties.classList.toggle('is-hidden', !hasB);
    if (dotTabSupply) dotTabSupply.classList.toggle('is-hidden', !hasS);
    if (dotRcLab) dotRcLab.classList.toggle('is-hidden', !hasDot);
    syncPeekBadgeUI();
  }

  function syncPeekBadgeUI() {
    var shiftBtn = keyElMap && keyElMap.SHIFT;
    if (!shiftBtn) return;
    var b = shiftBtn.querySelector('.peek-badge');
    if (b) b.textContent = String(meta.peekTickets || 0);
  }

  function clearPeekPulse() {
    if (state.peekTimer) { clearTimeout(state.peekTimer); state.peekTimer = null; }
    for (var k in keyElMap) {
      if (hasOwn(keyElMap, k)) keyElMap[k].classList.remove('is-peek-target');
    }
  }

  function triggerSpatialPeek() {
    if (state.runType === 'sandbox') {
      handleSandboxTap('SHIFT');
      return;
    }
    if (state.mode !== '26' || state.revealed || isModalOpen() || duelSplit.active) {
      showToast(LOC.peekOnlyActiveToast);
      return;
    }
    var target = currentTargetSeq();
    var nextIdx = state.typed.length;
    if (nextIdx >= target.length) return;
    if ((meta.peekTickets || 0) <= 0) {
      showToast(LOC.peekEmptyToast);
      return;
    }
    var nextKey = target.charAt(nextIdx);
    var el = keyElMap[nextKey];
    if (!el) return;
    meta.peekTickets = Math.max(0, (meta.peekTickets || 0) - 1);
    saveMeta();
    syncPeekBadgeUI();
    clearPeekPulse();
    el.classList.add('is-peek-target');
    if (SFX.playSkill) SFX.playSkill('ready');
    showToast(LOC.peekUsedToastFmt(meta.peekTickets));
    state.peekTimer = setTimeout(function () {
      el.classList.remove('is-peek-target');
      state.peekTimer = null;
    }, 1200);
  }

  function getWeakestKeysList(maxCount) {
    var arr = [];
    for (var hk in meta.keyStats) {
      if (!hasOwn(meta.keyStats, hk)) continue;
      var hs = meta.keyStats[hk];
      var ht = (hs.h || 0) + (hs.m || 0);
      if (ht > 0) {
        arr.push({ k: hk, acc: (hs.h / ht) * 100, tot: ht });
      }
    }
    arr.sort(function (a, b) {
      if (a.acc !== b.acc) return a.acc - b.acc;
      return b.tot - a.tot;
    });
    var out = [];
    for (var i = 0; i < Math.min(maxCount || 5, arr.length); i++) {
      if (arr[i].acc < 100) out.push(arr[i].k);
    }
    if (out.length === 0) {
      for (var j = 0; j < Math.min(maxCount || 5, arr.length); j++) out.push(arr[j].k);
    }
    return out;
  }

  function startWeakKeyDrill() {
    var weakKeys = getWeakestKeysList(5);
    if (weakKeys.length === 0) weakKeys = ['Q', 'W', 'P', 'Z', 'M'];
    var weakMap = {};
    for (var i = 0; i < weakKeys.length; i++) weakMap[weakKeys[i]] = true;
    var scored = [];
    var pool = getDailyPool();
    for (var w = 0; w < pool.length; w++) {
      var py = String(pool[w].pinyin || '');
      var hits = 0;
      for (var c = 0; c < py.length; c++) {
        if (weakMap[py.charAt(c)]) hits++;
      }
      if (hits > 0) scored.push({ item: pool[w], score: hits + Math.random() * 0.6 });
    }
    scored.sort(function (a, b) { return b.score - a.score; });
    var deck = [];
    for (var d = 0; d < Math.min(ROUND_SIZE, scored.length); d++) deck.push(scored[d].item);
    while (deck.length < ROUND_SIZE) deck.push(pool[Math.floor(Math.random() * pool.length)]);
    if (state.mode !== '26') {
      state.mode = '26';
      buildKeyboard();
    }
    state.runType = 'weak_drill';
    state.weakDrillKeys = weakKeys;
    state.deck = deck;
    resetRunMetrics();
    armWordModifiers();
    renderQuickPackStrip();
    renderPrompt(-1);
    showToast(LOC.weakDrillToastFmt(weakKeys.join(' ')));
  }

  function buildHeatmapEl(showDrillBtn) {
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
    if (showDrillBtn !== false && totalHmKeys > 0) {
      var drillBtn = mkEl('button', 'hm-drill-btn', LOC.weakDrillBtn);
      drillBtn.type = 'button';
      drillBtn.addEventListener('click', function () {
        confirmLeaveActiveRun('weak_drill', function () {
          modalLab.classList.add('is-hidden');
          startWeakKeyDrill();
        });
      });
      hmCard.appendChild(drillBtn);
    }
    return hmCard;
  }

  function renderDesktopStudioPanel() {
    var th = getThemeObj(meta.equippedTheme);
    var activeSwIdx = (state.runType === 'sandbox' && state.sandboxPreviewSwitchIdx >= 0)
      ? state.sandboxPreviewSwitchIdx : meta.equippedSwitchIdx;
    var sw = LAB.SWITCHES[activeSwIdx] || LAB.SWITCHES[0];
    var pl = getPlateObj(meta.equippedPlate);

    if (uiGearPill) {
      uiGearPill.textContent = th.name + ' · ' + sw.name + ' · ' + pl.name + (state.supporterAura ? (' · ' + LOC.supporterAuraTag) : '');
    }
    if (global.innerWidth < 960) return;
    if (!deskRigCard || !deskHmWrap || !deskQuickWrap) return;
    if (deskPanelTitle) deskPanelTitle.textContent = LOC.deskPanelTitle;
    if (deskPanelSub) deskPanelSub.textContent = LOC.deskPanelSub;

    clearEl(deskRigCard);
    var l1 = mkEl('div', 'desk-rig-line');
    l1.appendChild(document.createTextNode(LOC.deskKeycapsLbl));
    l1.appendChild(mkEl('strong', '', th.name));
    var l2 = mkEl('div', 'desk-rig-line');
    l2.appendChild(document.createTextNode(LOC.deskSwitchLbl));
    l2.appendChild(mkEl('strong', '', sw.name));
    var l3 = mkEl('div', 'desk-rig-line');
    l3.appendChild(document.createTextNode(LOC.deskPlateLbl));
    l3.appendChild(mkEl('strong', '', pl.name + ' (' + pl.desc + ')'));
    deskRigCard.appendChild(l1);
    deskRigCard.appendChild(l2);
    deskRigCard.appendChild(l3);

    var rBtns = mkEl('div', 'desk-rig-btns');
    var bAud = mkEl('button', 'ctrl-btn is-gold-outline', LOC.deskAuditionBtn);
    bAud.type = 'button';
    bAud.addEventListener('click', function () {
      if (SFX.isMuted()) { SFX.setMuted(false); meta.muted = false; saveMeta(); syncMuteUI(); }
      SFX.previewSwitch(activeSwIdx);
    });
    var bPl = mkEl('button', 'ctrl-btn', LOC.sandboxLeftBtn);
    bPl.type = 'button';
    bPl.addEventListener('click', function () { cyclePlate(); });
    rBtns.appendChild(bAud);
    rBtns.appendChild(bPl);
    deskRigCard.appendChild(rBtns);

    clearEl(deskHmWrap);
    deskHmWrap.appendChild(buildHeatmapEl(true));

    clearEl(deskQuickWrap);
    deskQuickWrap.appendChild(mkEl('div', 'desk-quick-title', LOC.deskQuickTitle));
    var qGrid = mkEl('div', 'desk-quick-grid');
    if (isOnlineCapable()) {
      var qOl = mkEl('button', 'ctrl-btn is-primary', LOC.deskOnlineQuickLabel);
      qOl.type = 'button';
      qOl.addEventListener('click', function () {
        confirmLeaveActiveRun('desk_online', function () { openOnlineModal(); });
      });
      qGrid.appendChild(qOl);
    } else {
      var qEnd = mkEl('button', 'ctrl-btn is-primary', LOC.endlessBannerTitle);
      qEnd.type = 'button';
      qEnd.addEventListener('click', function () {
        confirmLeaveActiveRun('desk_endless', function () { startEndlessRun(); });
      });
      qGrid.appendChild(qEnd);
    }
    var qHot = mkEl('button', 'ctrl-btn', LOC.ch11QuickLabel);
    qHot.type = 'button';
    qHot.addEventListener('click', function () {
      confirmLeaveActiveRun('desk_ch11', function () { startChapterRun('ch11_viral27'); });
    });
    var qSb = mkEl('button', 'ctrl-btn', LOC.sandboxTitle);
    qSb.type = 'button';
    qSb.addEventListener('click', function () {
      confirmLeaveActiveRun('desk_sb', function () { startSandboxMode(); });
    });
    qGrid.appendChild(qHot);
    qGrid.appendChild(qSb);
    deskQuickWrap.appendChild(qGrid);
  }

  function drawPosterRoundRect(ctx, x, y, w, h, r) {
    var rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  function drawFittedPosterText(ctx, text, x, y, maxW, startSize, minSize, family) {
    var str = String(text || '');
    var sz = startSize;
    var fam = family || '-apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    while (sz > minSize) {
      ctx.font = 'bold ' + sz + 'px ' + fam;
      if (ctx.measureText(str).width <= maxW) break;
      sz -= 2;
    }
    ctx.font = 'bold ' + sz + 'px ' + fam;
    ctx.fillText(str, x, y, maxW);
  }

  function paintStudioSummaryPoster() {
    var stars = getTotalStars();
    var maxStars = LAB.CHAPTERS.length * 6;
    var bestAcc = Math.max(meta.pb26 || 0, meta.pb9 || 0);
    var summaryRows = [
      { left: LOC.pb26Label, right: (meta.pb26 || 0).toFixed(1) + '%' },
      { left: LOC.pb9Label, right: (meta.pb9 || 0).toFixed(1) + '%' },
      { left: LOC.endlessBestLabel, right: (meta.bestEndless || 0) + LOC.wordsUnit },
      { left: LOC.dailyStreakLabel, right: (meta.dailyStreak || 0) + LOC.daysUnit }
    ];
    drawReceiptPoster({
      posterMode: 'summary',
      series: LOC.seriesLabel,
      title: LOC.appTitle,
      sub: LOC.appSub,
      heroLeft: bestAcc > 0 ? (bestAcc.toFixed(1) + '%') : (stars + '/' + maxStars + '★'),
      heroRight: stars + '/' + maxStars + '★',
      highlight: LOC.studioArchiveHighlightFmt(meta.caps, getThemeObj(meta.equippedTheme).name),
      flawless: true,
      rows: summaryRows,
      codeLine: LOC.posterSearchCta,
      footer: LOC.appTitle + ' · ' + getThemeObj(meta.equippedTheme).name
    });
  }

  function drawRoomInvitePoster(roomCode, modeLbl) {
    if (!rcPosterCanvas || typeof rcPosterCanvas.getContext !== 'function') return '';
    var ctx = rcPosterCanvas.getContext('2d');
    if (!ctx) return '';
    var W = 750, H = 1000;
    rcPosterCanvas.width = W;
    rcPosterCanvas.height = H;
    var grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#17253a');
    grad.addColorStop(0.55, '#0d1524');
    grad.addColorStop(1, '#070b12');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(240, 201, 122, 0.65)';
    ctx.lineWidth = 4;
    drawPosterRoundRect(ctx, 20, 20, W - 40, H - 40, 22);
    ctx.stroke();

    ctx.fillStyle = '#f0c97a';
    ctx.textAlign = 'center';
    drawFittedPosterText(ctx, LOC.seriesLabel, W / 2, 108, W - 104, 24, 16);
    ctx.fillStyle = '#ffffff';
    drawFittedPosterText(ctx, LOC.onlineRoomPosterTitle, W / 2, 184, W - 104, 46, 28);
    ctx.fillStyle = '#94a3b8';
    drawFittedPosterText(ctx, LOC.onlineRoomPosterSub, W / 2, 234, W - 104, 22, 15);

    ctx.fillStyle = 'rgba(240, 201, 122, 0.14)';
    drawPosterRoundRect(ctx, 84, 300, W - 168, 220, 22);
    ctx.fill();
    ctx.strokeStyle = '#f0c97a';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = '#fde6ad';
    drawFittedPosterText(ctx, LOC.onlineRoomPosterCodeFmt(roomCode), W / 2, 372, W - 210, 28, 18);
    ctx.fillStyle = '#ffffff';
    drawFittedPosterText(ctx, String(roomCode || '----').split('').join(' '), W / 2, 476, W - 210, 96, 56);

    ctx.fillStyle = 'rgba(56, 189, 248, 0.16)';
    drawPosterRoundRect(ctx, 84, 570, W - 168, 86, 16);
    ctx.fill();
    ctx.fillStyle = '#bae6fd';
    drawFittedPosterText(ctx, modeLbl || LOC.mode26Full, W / 2, 624, W - 210, 28, 18);

    ctx.fillStyle = '#fde6ad';
    drawFittedPosterText(ctx, LOC.onlineRoomPosterCta, W / 2, 748, W - 112, 24, 16);
    ctx.fillStyle = '#94a3b8';
    drawFittedPosterText(ctx, LOC.appTitle + ' · ' + LOC.posterSearchCta, W / 2, H - 56, W - 112, 22, 16);
    ctx.textAlign = 'left';
    state.posterPainted = true;
    try {
      state.lastPosterDataUrl = rcPosterCanvas.toDataURL('image/jpeg', 0.88);
    } catch (e) {
      state.lastPosterDataUrl = '';
    }
    return state.lastPosterDataUrl;
  }

  function getReceiptPosterDataUrl() {
    if (!state.posterPainted) {
      paintStudioSummaryPoster();
    }
    if (state.lastPosterDataUrl && state.lastPosterDataUrl.indexOf('data:image/') === 0) {
      return state.lastPosterDataUrl;
    }
    if (rcPosterCanvas && typeof rcPosterCanvas.toDataURL === 'function') {
      try {
        var fresh = rcPosterCanvas.toDataURL('image/jpeg', 0.86);
        if (fresh && fresh.indexOf('data:image/') === 0) {
          state.lastPosterDataUrl = fresh;
          return fresh;
        }
      } catch (e) {}
    }
    return '';
  }

  var posterPreviewMask = null;
  function openPosterPreviewModal(dataUrl) {
    if (!dataUrl) return;
    if (!posterPreviewMask) {
      posterPreviewMask = mkEl('div', 'modal-mask is-hidden');
      posterPreviewMask.id = 'modal-poster-preview';
      var card = mkEl('div', 'modal-card poster-preview-card');
      var head = mkEl('div', 'modal-head');
      var title = mkEl('div', 'modal-title', LOC.posterPreviewTitle);
      var closeBtn = mkEl('button', 'ctrl-btn', LOC.closeText);
      closeBtn.type = 'button';
      closeBtn.addEventListener('click', function () { posterPreviewMask.classList.add('is-hidden'); });
      head.appendChild(title);
      head.appendChild(closeBtn);
      var img = document.createElement('img');
      img.className = 'poster-preview-img';
      img.alt = LOC.reportTitle || 'Poster';
      card.appendChild(head);
      card.appendChild(img);
      posterPreviewMask.appendChild(card);
      posterPreviewMask.addEventListener('click', function (ev) {
        if (ev.target === posterPreviewMask) posterPreviewMask.classList.add('is-hidden');
      });
      document.body.appendChild(posterPreviewMask);
    }
    var previewImg = posterPreviewMask.querySelector('img');
    if (previewImg) previewImg.src = dataUrl;
    posterPreviewMask.classList.remove('is-hidden');
  }

  function drawReceiptPoster(opts) {
    if (!rcPosterCanvas || typeof rcPosterCanvas.getContext !== 'function') return;
    var ctx = rcPosterCanvas.getContext('2d');
    if (!ctx) return;
    var W = 750, H = 1000;
    rcPosterCanvas.width = W;
    rcPosterCanvas.height = H;
    var grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#162235');
    grad.addColorStop(0.55, '#0d1524');
    grad.addColorStop(1, '#070b12');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // CNC brushed-brass double border & corner rivets (kept clear of bottom footer!)
    ctx.strokeStyle = 'rgba(240, 201, 122, 0.58)';
    ctx.lineWidth = 4;
    drawPosterRoundRect(ctx, 20, 20, W - 40, H - 40, 22);
    ctx.stroke();
    var rivets = [[34, 34], [W - 34, 34], [34, H - 34], [W - 34, H - 34]];
    ctx.fillStyle = 'rgba(240, 201, 122, 0.52)';
    for (var rv = 0; rv < rivets.length; rv++) {
      ctx.beginPath();
      ctx.arc(rivets[rv][0], rivets[rv][1], 4.5, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = '#f0c97a';
    drawFittedPosterText(ctx, opts.series || LOC.seriesLabel, 52, 74, W - 104, 24, 16);

    ctx.fillStyle = '#ffffff';
    drawFittedPosterText(ctx, opts.title || LOC.reportTitle, 52, 128, W - 104, 42, 26);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '22px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    ctx.fillText(opts.sub || LOC.reportSub, 52, 166, W - 104);

    // Big Metric Card (auto-fitted split halves so CN/EN Solo & Duel NEVER collide)
    ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
    drawPosterRoundRect(ctx, 52, 192, W - 104, 134, 16);
    ctx.fill();
    ctx.strokeStyle = 'rgba(240, 201, 122, 0.28)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'left';
    drawFittedPosterText(ctx, opts.heroLeft || '', 78, 282, 276, 72, 34);
    ctx.fillStyle = '#f0c97a';
    ctx.textAlign = 'right';
    drawFittedPosterText(ctx, opts.heroRight || '', W - 78, 278, 290, 50, 26);
    ctx.textAlign = 'left';

    // Stamp / Highlight Blunder Line (CENTER-ALIGNED per BS-04!)
    ctx.fillStyle = opts.flawless ? 'rgba(34, 197, 94, 0.22)' : 'rgba(239, 68, 68, 0.18)';
    drawPosterRoundRect(ctx, 52, 344, W - 104, 62, 12);
    ctx.fill();
    ctx.fillStyle = opts.flawless ? '#dcfce7' : '#fecaca';
    ctx.textAlign = 'center';
    drawFittedPosterText(ctx, String(opts.highlight || ''), W / 2, 383, W - 136, 24, 16);
    ctx.textAlign = 'left';

    // Center Visual Band: Rich 2P / 9-Key Comparison Card OR 26-Key Offset Heatmap (VC-07!)
    ctx.fillStyle = 'rgba(8, 13, 22, 0.88)';
    drawPosterRoundRect(ctx, 52, 424, W - 104, 198, 16);
    ctx.fill();
    ctx.strokeStyle = 'rgba(240, 201, 122, 0.34)';
    ctx.lineWidth = 2;
    ctx.stroke();

    var has26Stats = false;
    if (meta.keyStats) {
      for (var kchk in meta.keyStats) {
        if (hasOwn(meta.keyStats, kchk) && ((meta.keyStats[kchk].h || 0) + (meta.keyStats[kchk].m || 0)) > 0) {
          has26Stats = true; break;
        }
      }
    }
    var useDuelCompareBand = !!(opts.duelCompare && (opts.posterMode === 'duel2p' || opts.posterMode === 'online1v1' || !has26Stats));
    var use9KeyBand = !useDuelCompareBand && (opts.posterMode === 'solo9');

    if (useDuelCompareBand) {
      var dc = opts.duelCompare;
      ctx.fillStyle = '#fde6ad';
      ctx.font = 'bold 21px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
      ctx.fillText(LOC.poster2PCompareTitle, 74, 456);
      var barW = W - 268;
      var drawBarRow = function (ry, name, accVal, spdTxt, scoreVal, fillA, fillB) {
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 22px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(name, 74, ry);
        ctx.textAlign = 'right';
        ctx.fillStyle = '#fde6ad';
        ctx.fillText(accVal.toFixed(1) + '%  ·  ' + spdTxt + '  ·  ' + scoreVal + LOC.ptsUnit, W - 74, ry);
        ctx.textAlign = 'left';
        ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
        drawPosterRoundRect(ctx, 74, ry + 12, W - 148, 22, 11);
        ctx.fill();
        var fw = Math.max(24, Math.round(((Math.max(0, Math.min(100, accVal))) / 100) * (W - 148)));
        var bg = ctx.createLinearGradient(74, 0, 74 + fw, 0);
        bg.addColorStop(0, fillA); bg.addColorStop(1, fillB);
        ctx.fillStyle = bg;
        drawPosterRoundRect(ctx, 74, ry + 12, fw, 22, 11);
        ctx.fill();
      };
      drawBarRow(502, dc.p1Name, dc.p1Acc, dc.p1Spd, dc.p1Score, '#38bdf8', '#22c55e');
      drawBarRow(572, dc.p2Name, dc.p2Acc, dc.p2Spd, dc.p2Score, '#f472b6', '#f59e0b');
    } else if (use9KeyBand) {
      ctx.fillStyle = '#fde6ad';
      ctx.font = 'bold 21px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
      ctx.fillText(LOC.poster9KeyTitle, 74, 456);
      var k9W = 136, k9H = 38, k9Gap = 14;
      var start9X = Math.round((W - (k9W * 3 + k9Gap * 2)) / 2);
      for (var r9 = 0; r9 < NINE_ROWS.length; r9++) {
        for (var c9 = 0; c9 < NINE_ROWS[r9].length; c9++) {
          var cell9 = NINE_ROWS[r9][c9];
          var x9 = start9X + c9 * (k9W + k9Gap);
          var y9 = 472 + r9 * (k9H + 9);
          ctx.fillStyle = cell9.k === '5' ? 'rgba(240, 201, 122, 0.24)' : 'rgba(255, 255, 255, 0.08)';
          drawPosterRoundRect(ctx, x9, y9, k9W, k9H, 8);
          ctx.fill();
          ctx.strokeStyle = cell9.k === '5' ? '#f0c97a' : 'rgba(255, 255, 255, 0.22)';
          ctx.lineWidth = 1.8;
          ctx.stroke();
          ctx.fillStyle = '#ffffff';
          ctx.textAlign = 'center';
          ctx.font = 'bold 17px -apple-system, BlinkMacSystemFont, sans-serif';
          ctx.fillText(cell9.k + '  ' + cell9.sub, x9 + k9W / 2, y9 + 25);
        }
      }
      ctx.textAlign = 'left';
    } else {
      ctx.fillStyle = '#fde6ad';
      ctx.font = 'bold 20px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
      ctx.fillText(LOC.posterHeatmapLabel || '26-KEY HEATMAP', 74, 456);
      ctx.textAlign = 'right';
      ctx.font = 'bold 18px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
      var legendItems = [
        { label: LOC.posterLegendDrift, color: '#f87171' },
        { label: LOC.posterLegendMid, color: '#fbbf24' },
        { label: LOC.posterLegendHigh, color: '#4ade80' }
      ];
      var lx = W - 74;
      for (var li = 0; li < legendItems.length; li++) {
        ctx.fillStyle = legendItems[li].color;
        ctx.fillText(legendItems[li].label, lx, 455);
        lx -= ctx.measureText(legendItems[li].label).width + 14;
      }
      ctx.textAlign = 'left';

      var hmRows = [
        ['Q','W','E','R','T','Y','U','I','O','P'],
        ['A','S','D','F','G','H','J','K','L'],
        ['Z','X','C','V','B','N','M']
      ];
      var keyW = 54, keyH = 38, keyGap = 6;
      for (var hr = 0; hr < hmRows.length; hr++) {
        var hRow = hmRows[hr];
        var rowW = hRow.length * keyW + (hRow.length - 1) * keyGap;
        var rx0 = Math.round((W - rowW) / 2);
        var ry = 472 + hr * (keyH + 8);
        for (var hc = 0; hc < hRow.length; hc++) {
          var ch = hRow[hc];
          var st = meta.keyStats && meta.keyStats[ch];
          var tot = st ? (st.h + st.m) : 0;
          var kFill = 'rgba(255, 255, 255, 0.08)';
          var kStroke = 'rgba(255, 255, 255, 0.16)';
          var kInk = '#94a3b8';
          if (tot > 0) {
            var kAcc = (st.h / tot) * 100;
            if (kAcc >= 85) { kFill = 'rgba(34, 197, 94, 0.34)'; kStroke = '#4ade80'; kInk = '#dcfce7'; }
            else if (kAcc >= 65) { kFill = 'rgba(245, 158, 11, 0.34)'; kStroke = '#fbbf24'; kInk = '#fef3c7'; }
            else { kFill = 'rgba(239, 68, 68, 0.42)'; kStroke = '#f87171'; kInk = '#fee2e2'; }
          }
          var kx = rx0 + hc * (keyW + keyGap);
          ctx.fillStyle = kFill;
          drawPosterRoundRect(ctx, kx, ry, keyW, keyH, 8);
          ctx.fill();
          ctx.strokeStyle = kStroke;
          ctx.lineWidth = 1.8;
          ctx.stroke();
          ctx.fillStyle = kInk;
          ctx.textAlign = 'center';
          ctx.font = 'bold 18px -apple-system, BlinkMacSystemFont, sans-serif';
          ctx.fillText(ch, kx + keyW / 2, ry + 25);
          if (ch === 'F' || ch === 'J') {
            ctx.fillStyle = '#f0c97a';
            ctx.fillRect(kx + keyW / 2 - 8, ry + keyH - 6, 16, 3);
          }
        }
      }
      ctx.textAlign = 'left';
    }

    // History rows (5 compact rows, leaves clean breathing gap above bottom footer)
    var rows = opts.rows || [];
    for (var i = 0; i < Math.min(5, rows.length); i++) {
      var y = 634 + i * 50;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
      drawPosterRoundRect(ctx, 52, y, W - 104, 42, 10);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 22px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
      ctx.fillText(rows[i].left || '', 72, y + 28);
      ctx.fillStyle = '#fde6ad';
      ctx.textAlign = 'right';
      ctx.fillText(rows[i].right || '', W - 72, y + 28);
      ctx.textAlign = 'left';
    }

    if (opts.codeLine) {
      ctx.fillStyle = 'rgba(240, 201, 122, 0.16)';
      drawPosterRoundRect(ctx, 52, H - 104, W - 104, 44, 10);
      ctx.fill();
      ctx.strokeStyle = 'rgba(240, 201, 122, 0.5)';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.fillStyle = '#fde6ad';
      ctx.textAlign = 'center';
      drawFittedPosterText(ctx, opts.codeLine, W / 2, H - 75, W - 132, 22, 15);
      ctx.textAlign = 'left';
    }

    // Center-aligned footer clear of corner rivets!
    ctx.fillStyle = '#94a3b8';
    ctx.textAlign = 'center';
    drawFittedPosterText(ctx, opts.footer || '', W / 2, H - 34, W - 140, 20, 14);
    ctx.textAlign = 'left';
    state.posterPainted = true;
    try {
      state.lastPosterDataUrl = rcPosterCanvas.toDataURL('image/jpeg', 0.86);
    } catch (e) {
      state.lastPosterDataUrl = '';
    }
  }

  function applyTheme(themeId, skipSave) {
    if (!hasOwn(meta.unlockedThemes, themeId)) themeId = 'ivory';
    meta.equippedTheme = themeId;
    for (var i = 0; i < LAB.THEMES.length; i++) {
      document.body.classList.remove('theme-' + LAB.THEMES[i].id);
    }
    document.body.classList.add('theme-' + themeId);
    if (!skipSave) saveMeta();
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
    var activeIdx = (state.runType === 'sandbox' && state.sandboxPreviewSwitchIdx >= 0)
      ? state.sandboxPreviewSwitchIdx : meta.equippedSwitchIdx;
    var sw = LAB.SWITCHES[activeIdx] || LAB.SWITCHES[0];
    SFX.setProfile(activeIdx);
    applyPlateVisual(meta.equippedPlate || 'fr4');
    btnSound.textContent = LOC.soundPrefix ? (LOC.soundPrefix + ' ' + sw.id) : sw.name;
    renderDesktopStudioPanel();
  }

  function syncMuteUI() {
    var m = SFX.isMuted();
    iconSoundOn.classList.toggle('is-hidden', m);
    iconSoundOff.classList.toggle('is-hidden', !m);
    if (btnLandMute) btnLandMute.textContent = m ? LOC.muteOn : LOC.muteOff;
    if (btnDuelMute) btnDuelMute.textContent = m ? '×' : LOC.muteShort;
  }

  function confirmLeaveActiveRun(actionKey, proceedFn) {
    var now = Date.now();
    if (state.runType === 'online_race' && onlineState.active) {
      if (state.pendingLeaveKey === actionKey && now < state.pendingLeaveUntil) {
        state.pendingLeaveKey = '';
        state.pendingLeaveUntil = 0;
        stopOnlineRace(true);
        proceedFn();
        return;
      }
      state.pendingLeaveKey = actionKey;
      state.pendingLeaveUntil = now + 3500;
      showToast(LOC.onlineLeaveConfirm);
      return;
    }
    state.pendingLeaveKey = '';
    state.pendingLeaveUntil = 0;
    proceedFn();
  }

  function renderQuickPackStrip() {
    clearEl(packStrip);

    // 0. Online 1v1 Live Race (Web Hub & Host Arena) OR Daily Global Same-Seed (Offline Sandboxes, Zero Code)
    var hasOnline = isOnlineCapable();
    var topSocialBtn = mkEl('button', 'pack-chip is-online' + ((hasOnline ? (state.runType === 'online_race') : (state.runType === 'daily')) ? ' is-active' : ''), hasOnline ? LOC.onlineChip : LOC.dailyGlobalChip);
    topSocialBtn.type = 'button';
    topSocialBtn.addEventListener('click', function () {
      confirmLeaveActiveRun('pack_top', function () {
        if (hasOnline) openOnlineModal();
        else { startDailyRun(); showToast(LOC.dailyToast); }
      });
    });
    packStrip.appendChild(topSocialBtn);

    // 1. 2P Blind Duel pill
    var duelBtn = mkEl('button', 'pack-chip is-duel' + ((state.runType === 'duel_relay' || state.runType === 'duel_split') ? ' is-active' : ''), LOC.duelBtn);
    duelBtn.type = 'button';
    duelBtn.addEventListener('click', function () {
      confirmLeaveActiveRun('pack_duel', function () { openDuelPicker(); });
    });
    packStrip.appendChild(duelBtn);

    // 2. Free ASMR Sound Test Sandbox pill (toggles label to Exit Test when active!)
    var isSb = state.runType === 'sandbox';
    var sbBtn = mkEl('button', 'pack-chip is-sandbox' + (isSb ? ' is-active' : ''), isSb ? LOC.sandboxExitBtn : LOC.sandboxBtn);
    sbBtn.type = 'button';
    sbBtn.addEventListener('click', function () {
      confirmLeaveActiveRun('pack_sb', function () {
        if (state.runType === 'sandbox') { saveMeta(); startDailyRun(); }
        else startSandboxMode();
      });
    });
    packStrip.appendChild(sbBtn);

    // 3. 2027 Viral Hot Pack (Ch.11)
    var hotBtn = mkEl('button', 'pack-chip is-hot' + (state.runType === 'chapter' && state.chapterId === 'ch11_viral27' ? ' is-active' : ''), LOC.hotBtn);
    hotBtn.type = 'button';
    hotBtn.addEventListener('click', function () {
      confirmLeaveActiveRun('pack_hot', function () { startChapterRun('ch11_viral27'); });
    });
    packStrip.appendChild(hotBtn);

    // 4. Endless Survival
    var endBtn = mkEl('button', 'pack-chip is-endless' + (state.runType === 'endless' ? ' is-active' : ''), LOC.endlessBtn);
    endBtn.type = 'button';
    endBtn.addEventListener('click', function () {
      confirmLeaveActiveRun('pack_endless', function () { startEndlessRun(); });
    });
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
        b.addEventListener('click', function () {
          confirmLeaveActiveRun('pack_' + chObj.id, function () { startChapterRun(chObj.id); });
        });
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
    keyHoldCountMap = {};
    activePlatePointers = {};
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
            btn.setAttribute('data-col-norm', String(colIdx / Math.max(1, rowLen - 1)));
            btn.setAttribute('data-large', (keyChar === 'BKSP' || keyChar === 'SHIFT') ? '1' : '0');
            if (keyChar === 'F' || keyChar === 'J') btn.classList.add('is-homing');
            if (keyChar === 'SHIFT') {
              btn.classList.add('is-shift');
              btn.setAttribute('aria-label', LOC.peekBtnAria || 'Peek');
              btn.appendChild(mkSvgIcon(15, 15, [
                { tag: 'path', attrs: { d: 'M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z' } },
                { tag: 'circle', attrs: { cx: '12', cy: '12', r: '3' } }
              ], 0.78));
              btn.appendChild(mkEl('span', 'peek-badge', String(meta.peekTickets || 0)));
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
              btn.appendChild(mkEl('span', 'keycap-mark-sym', ''));
            }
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
            btn.setAttribute('data-col-norm', String(colIdx / 2));
            btn.setAttribute('data-large', '0');
            var ghost = mkEl('span', 'keycap-ghost');
            ghost.appendChild(document.createTextNode(cell.k));
            ghost.appendChild(mkEl('span', 'keycap-ghost-sub', cell.sub));
            btn.appendChild(ghost);
            btn.appendChild(mkEl('span', 'keycap-mark-sym', ''));
            keyElMap[cell.k] = btn;
            nRowDiv.appendChild(btn);
          })(NINE_ROWS[nr][nc], nc);
        }
        kbdRows.appendChild(nRowDiv);
      }
    }
  }

  var keyHoldCountMap = {};
  var activePlatePointers = {};
  var activeDuelPointers = {};
  var lastPlateDownMs = 0;
  var lastAdvanceMs = 0;

  function findClosestTargetEl(el, cls) {
    var cur = el;
    while (cur && cur.nodeType === 1) {
      if (cur.classList && cur.classList.contains(cls)) return cur;
      cur = cur.parentNode;
    }
    return null;
  }

  function findNearestKeyInContainer(container, selector, clientX, clientY, maxSnapPx) {
    if (!container || typeof clientX !== 'number' || typeof clientY !== 'number') return null;
    var nodes = container.querySelectorAll(selector);
    var best = null;
    var bestDistSq = (maxSnapPx || 28) * (maxSnapPx || 28);
    for (var i = 0; i < nodes.length; i++) {
      var r = nodes[i].getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) continue;
      var dx = clientX < r.left ? (r.left - clientX) : (clientX > r.right ? (clientX - r.right) : 0);
      var dy = clientY < r.top ? (r.top - clientY) : (clientY > r.bottom ? (clientY - r.bottom) : 0);
      var dSq = dx * dx + dy * dy;
      if (dSq === 0) return nodes[i];
      if (dSq < bestDistSq) {
        bestDistSq = dSq;
        best = nodes[i];
      }
    }
    return best;
  }

  function bindFastTap(el, handler) {
    if (!el) return;
    var lastPointerMs = 0;
    if (global.PointerEvent) {
      el.addEventListener('pointerdown', function (ev) {
        if (ev.pointerType === 'mouse' && ev.button !== 0) return;
        if (el.disabled) return;
        lastPointerMs = Date.now();
        if (ev.pointerType !== 'mouse' && ev.preventDefault) ev.preventDefault();
        handler(ev);
      });
      el.addEventListener('pointerup', function () { lastPointerMs = Date.now(); });
      el.addEventListener('pointercancel', function () { lastPointerMs = Date.now(); });
    } else {
      el.addEventListener('touchstart', function (ev) {
        if (el.disabled) return;
        lastPointerMs = Date.now();
        state.lastTouchMs = lastPointerMs;
        if (ev.preventDefault) ev.preventDefault();
        handler(ev);
      }, { passive: false });
      el.addEventListener('touchend', function () { lastPointerMs = Date.now(); });
      el.addEventListener('touchcancel', function () { lastPointerMs = Date.now(); });
    }
    el.addEventListener('click', function (ev) {
      if (el.disabled) return;
      if (Date.now() - lastPointerMs < 480) return;
      handler(ev);
    });
  }

  function releaseAllPressed() {
    for (var k in keyElMap) {
      if (hasOwn(keyElMap, k)) {
        keyElMap[k].classList.remove('is-pressed');
        keyDownTsMap[k] = 0;
      }
    }
    keyHoldCountMap = {};
    activePlatePointers = {};
    activeDuelPointers = {};
    var duelEls = document.querySelectorAll('.duel-key.is-pressed, .duel-bksp-btn.is-pressed, .nine-bksp-btn.is-pressed');
    for (var i = 0; i < duelEls.length; i++) {
      duelEls[i].classList.remove('is-pressed');
    }
  }

  function triggerMainKeycapDown(btn, pointerKey) {
    if (!btn) return;
    var keyChar = btn.getAttribute('data-key') || '';
    if (!keyChar) return;
    var colNorm = parseFloat(btn.getAttribute('data-col-norm') || '0.5');
    if (isNaN(colNorm)) colNorm = 0.5;
    var isLarge = btn.getAttribute('data-large') === '1';
    var now = Date.now();
    btn.classList.add('is-pressed');
    keyDownTsMap[keyChar] = now;
    if (pointerKey !== null && pointerKey !== undefined) {
      keyHoldCountMap[keyChar] = (keyHoldCountMap[keyChar] || 0) + 1;
      activePlatePointers[String(pointerKey)] = {
        btn: btn,
        keyChar: keyChar,
        colNorm: colNorm,
        isLarge: isLarge,
        downAt: now
      };
    }
    if (SFX.playKeyDown) SFX.playKeyDown(colNorm, isLarge, state.combo);
    else SFX.playKey(colNorm, isLarge);
    B.haptic('light');
    if (keyChar === 'SHIFT') {
      triggerSpatialPeek();
      return;
    }
    handleKeyPress(keyChar, colNorm, isLarge, false, true);
  }

  function releaseMainKeycapPointer(pointerKey) {
    var pid = String(pointerKey);
    var rec = activePlatePointers[pid];
    if (!rec) return;
    delete activePlatePointers[pid];
    lastPlateDownMs = Date.now();
    var rem = Math.max(0, (keyHoldCountMap[rec.keyChar] || 1) - 1);
    keyHoldCountMap[rec.keyChar] = rem;
    if (rem === 0) {
      rec.btn.classList.remove('is-pressed');
      keyDownTsMap[rec.keyChar] = 0;
    }
    if (rec.downAt > 0 && SFX.playKeyUp) {
      SFX.playKeyUp(rec.colNorm, rec.isLarge, Date.now() - rec.downAt);
    }
  }

  function initMainKeyboardPlateInput() {
    var plate = kbdPlate || kbdRows;
    if (!plate || plate.__yumoPlateBound) return;
    plate.__yumoPlateBound = true;
    var resolveKeycap = function (targetEl, clientX, clientY) {
      if (findClosestTargetEl(targetEl, 'blackout-tag')) return null;
      var direct = findClosestTargetEl(targetEl, 'keycap');
      if (direct && plate.contains(direct)) return direct;
      return findNearestKeyInContainer(plate, '.keycap', clientX, clientY, 10);
    };
    if (global.PointerEvent) {
      plate.addEventListener('pointerdown', function (ev) {
        if (ev.pointerType === 'mouse' && ev.button !== 0) return;
        var btn = resolveKeycap(ev.target, ev.clientX, ev.clientY);
        if (!btn) return;
        lastPlateDownMs = Date.now();
        if (ev.preventDefault) ev.preventDefault();
        triggerMainKeycapDown(btn, 'p:' + ev.pointerId);
      });
      global.addEventListener('pointerup', function (ev) {
        releaseMainKeycapPointer('p:' + ev.pointerId);
        releaseDuelPadPointer('p:' + ev.pointerId);
      });
      global.addEventListener('pointercancel', function (ev) {
        releaseMainKeycapPointer('p:' + ev.pointerId);
        releaseDuelPadPointer('p:' + ev.pointerId);
      });
      global.addEventListener('lostpointercapture', function (ev) {
        releaseMainKeycapPointer('p:' + ev.pointerId);
        releaseDuelPadPointer('p:' + ev.pointerId);
      });
    } else {
      plate.addEventListener('touchstart', function (ev) {
        state.lastTouchMs = Date.now();
        lastPlateDownMs = state.lastTouchMs;
        var list = ev.changedTouches || [];
        var handled = false;
        for (var i = 0; i < list.length; i++) {
          var t = list[i];
          var btn = resolveKeycap(t.target || ev.target, t.clientX, t.clientY);
          if (btn) {
            handled = true;
            triggerMainKeycapDown(btn, 't:' + t.identifier);
          }
        }
        if (handled && ev.preventDefault) ev.preventDefault();
      }, { passive: false });
      global.addEventListener('touchend', function (ev) {
        var list = ev.changedTouches || [];
        for (var i = 0; i < list.length; i++) {
          releaseMainKeycapPointer('t:' + list[i].identifier);
          releaseDuelPadPointer('t:' + list[i].identifier);
        }
      });
      global.addEventListener('touchcancel', function (ev) {
        var list = ev.changedTouches || [];
        for (var i = 0; i < list.length; i++) {
          releaseMainKeycapPointer('t:' + list[i].identifier);
          releaseDuelPadPointer('t:' + list[i].identifier);
        }
      });
      plate.addEventListener('mousedown', function (ev) {
        if (ev.button !== 0) return;
        if (Date.now() - state.lastTouchMs < 480) return;
        var btn = resolveKeycap(ev.target, ev.clientX, ev.clientY);
        if (!btn) return;
        lastPlateDownMs = Date.now();
        if (ev.preventDefault) ev.preventDefault();
        triggerMainKeycapDown(btn, 'm:0');
      });
      global.addEventListener('mouseup', function () {
        releaseMainKeycapPointer('m:0');
        releaseDuelPadPointer('m:0');
      });
    }
    // Programmatic click fallback (e.g. button.click() or keyboard activation without pointerdown)
    plate.addEventListener('click', function (ev) {
      if (Date.now() - lastPlateDownMs < 480) return;
      var btn = findClosestTargetEl(ev.target, 'keycap');
      if (!btn || !plate.contains(btn)) return;
      var kc = btn.getAttribute('data-key') || '';
      triggerMainKeycapDown(btn, null);
      setTimeout(function () {
        if (!kc || (keyHoldCountMap[kc] || 0) === 0) btn.classList.remove('is-pressed');
      }, 80);
    });
  }
  initMainKeyboardPlateInput();

  function flashKeyEl(keyChar) {
    var el = keyElMap[keyChar];
    if (!el) return;
    el.classList.add('is-pressed');
    setTimeout(function () { el.classList.remove('is-pressed'); }, 95);
  }

  function clearKeyboardMarks() {
    clearPeekPulse();
    keyboardTray.classList.remove('is-revealed');
    for (var k in keyElMap) {
      if (Object.prototype.hasOwnProperty.call(keyElMap, k)) {
        keyElMap[k].classList.remove('mark-hit', 'mark-near', 'mark-far', 'mark-target');
        var sym = keyElMap[k].querySelector('.keycap-mark-sym');
        if (sym) sym.textContent = '';
      }
    }
  }

  function getWordBreakMap(item, targetLen) {
    var breaks = {};
    if (!item || !item.word) return breaks;
    var wStr = String(item.word);
    if (wStr.indexOf(' ') >= 0) {
      var parts = wStr.split(/\s+/);
      var idx = 0;
      for (var i = 0; i < parts.length; i++) {
        var cleanLen = parts[i].replace(/[^A-Za-z]/g, '').length;
        if (i > 0 && idx > 0 && idx < targetLen) breaks[idx] = true;
        idx += cleanLen;
      }
    } else if (LOC.lang !== 'en' && targetLen >= 12 && targetLen <= 15) {
      breaks[Math.floor(targetLen / 2)] = true;
    }
    return breaks;
  }

  function applySlotDensityClasses(targetLen) {
    if (!uiSlots) return;
    uiSlots.classList.toggle('slots-dense', targetLen >= 13 && targetLen < 16);
    uiSlots.classList.toggle('slots-ultra', targetLen >= 16);
  }

  function ensureTypingSlots(targetLen) {
    applySlotDensityClasses(targetLen);
    var key = state.mode + ':' + currentItem().id + ':' + targetLen + ':' + state.wordIdx + ':' + state.runType + ':' + state.relayTurn;
    if (builtSlotKey === key && typingSlotEls.length === targetLen) return;
    builtSlotKey = key;
    typingSlotEls = [];
    clearEl(uiSlots);
    var sz = sizeClassForLen(targetLen);
    var breakMap = getWordBreakMap(currentItem(), targetLen);
    var row = mkEl('div', 'slot-row');
    for (var i = 0; i < targetLen; i++) {
      var box = mkEl('span', 'slot-box' + (sz ? ' ' + sz : '') + (breakMap[i] ? ' slot-word-gap' : ''));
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
      var activeSwIdx = state.sandboxPreviewSwitchIdx >= 0 ? state.sandboxPreviewSwitchIdx : meta.equippedSwitchIdx;
      var swObj = LAB.SWITCHES[activeSwIdx] || LAB.SWITCHES[0];
      var thObj = getThemeObj(meta.equippedTheme);
      var plObj = getPlateObj(meta.equippedPlate);
      var lockedTag = !meta.unlockedSwitches[swObj.id] ? (' [' + LOC.lockedPreviewTag + ']') : '';
      uiMeta.textContent = LOC.sandboxMetaFmt(thObj.name, swObj.name + lockedTag, plObj.name, meta.sandboxTaps);
      if (uiFtueHint) uiFtueHint.classList.add('is-hidden');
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

    if (uiOnlineHud) {
      var isOnlineNow = state.runType === 'online_race';
      uiOnlineHud.classList.toggle('is-hidden', !isOnlineNow);
      document.body.classList.toggle('in-online-race', isOnlineNow);
      if (isOnlineNow) renderOnlineHud();
    }

    var item = currentItem();
    var target = currentTargetSeq();
    var sz = sizeClassForLen(target.length);
    var roundTot = currentRoundTotal();

    uiWord.textContent = item.word;
    uiScore.textContent = String(state.score);
    if (state.runType === 'endless') {
      uiRound.textContent = '#' + (state.endlessCleared + 1);
      var hStr = '';
      for (var hh = 0; hh < 3; hh++) hStr += hh < state.endlessHearts ? '♥' : '♡';
      uiHearts.textContent = hStr;
      uiHearts.classList.remove('is-hidden');
    } else {
      uiRound.textContent = Math.min(state.wordIdx + 1, roundTot) + '/' + roundTot;
      uiHearts.classList.add('is-hidden');
    }

    if (state.combo >= 2) {
      uiCombo.textContent = LOC.comboPrefix + state.combo;
      uiCombo.classList.remove('is-hidden');
    } else {
      uiCombo.classList.add('is-hidden');
    }

    if (uiFtueHint) {
      var showT9Hint = state.mode === '9' && !meta.seenT9Hint && !state.revealed && state.runType !== 'online_race';
      uiFtueHint.textContent = LOC.t9FtueHint;
      uiFtueHint.classList.toggle('is-hidden', !showT9Hint);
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

      var isLockedWord = isSkipOrRetryLocked();
      btnLeftAction.textContent = state.runType === 'endless'
        ? LOC.endlessRetryBtn
        : (isLockedWord ? LOC.dailyLockBtn : LOC.changeWordBtn);
      btnLeftAction.disabled = isLockedWord && state.runType !== 'endless';
      btnRightAction.textContent = (state.runType === 'duel_relay' || state.runType === 'online_race')
        ? LOC.duelExitBtn
        : (state.mode === '9' ? LOC.switchTo26 : LOC.switchTo9);
      btnRightAction.classList.remove('is-primary');
    } else {
      btnLeftAction.disabled = false;
      builtSlotKey = '';
      typingSlotEls = [];
      clearEl(uiSlots);
      applySlotDensityClasses(target.length);

      var hitCount = 0, nearCount = 0, dxSum = 0, missCount = 0;
      var keyMarkPriority = {};
      function setMark(k, prio) {
        if (!k || !keyElMap[k]) return;
        if (!keyMarkPriority[k] || prio > keyMarkPriority[k]) keyMarkPriority[k] = prio;
      }

      var breakMapR = getWordBreakMap(item, target.length);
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

        var col = mkEl('div', 'slot-col' + (breakMapR[j] ? ' slot-word-gap' : ''));
        var bT = mkEl('span', 'slot-box' + (sz ? ' ' + sz : '') + ' is-' + ev.cls, tk);
        bT.appendChild(mkEl('i', 'slot-sym', ev.cls === 'hit' ? '✓' : (ev.cls === 'near' ? '~' : '×')));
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
          var symEl = keyElMap[mk].querySelector('.keycap-mark-sym');
          if (symEl) symEl.textContent = pr === 4 ? '×' : (pr === 3 ? '~' : (pr === 2 ? '✓' : '○'));
        }
      }
      keyboardTray.classList.add('is-revealed');
      uiSlots.appendChild(pairGrid);

      var accPct = Math.round((hitCount / target.length) * 100);
      uiMeta.textContent = state.mode === '9' ? item.pinyin : LOC.wordAccMetaFmt(hitCount, target.length, nearCount);

      var avgDx = missCount > 0 ? (dxSum / missCount) : 0;
      var roast = LOC.roastChaos;
      if (hitCount === target.length) roast = LOC.roastPerfect;
      else if (hitCount + nearCount === target.length) roast = LOC.roastAlmost;
      else if (accPct >= 80) roast = LOC.roastSharp;
      else if (missCount >= 3 && avgDx >= 0.65) roast = LOC.roastDriftR;
      else if (missCount >= 3 && avgDx <= -0.65) roast = LOC.roastDriftL;
      else if (accPct >= 60) roast = LOC.roastSharp;
      uiRoast.textContent = roast;
      uiRoast.classList.remove('is-hidden');

      var isEnd = state.reportSettled || (state.runType === 'endless' && state.endlessHearts <= 0) || (state.runType !== 'endless' && state.wordIdx + 1 >= currentRoundTotal());
      if (state.runType === 'endless' && state.endlessHearts > 0 && !state.reportSettled) {
        btnLeftAction.textContent = LOC.endlessCashOutBtn;
      } else if (state.runType === 'duel_relay' || state.runType === 'online_race') {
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
      var prevCleared = state.endlessCleared;
      if (acc >= 70) {
        state.endlessCleared += 1;
        if (hits === target.length && state.endlessHearts < 3) state.endlessHearts += 1;
        if (prevCleared === 3 && state.endlessCleared === 4) showToast(LOC.endlessWave4Banner);
        else if (prevCleared === 8 && state.endlessCleared === 9) showToast(LOC.endlessWave9Banner);
      } else {
        state.endlessHearts = Math.max(0, state.endlessHearts - 1);
      }
    }
    if (state.mode === '9' && !meta.seenT9Hint) {
      meta.seenT9Hint = true;
    }
    ensureSupplyDayFresh();
    meta.wordsToday = (meta.wordsToday || 0) + 1;
    saveMeta();

    state.history.push({
      word: item.word, target: target, typed: state.typed.join(''),
      acc: Math.round(acc), hits: hits, total: target.length
    });
    if (state.runType !== 'online_race' && state.history.length > 10) state.history.shift();

    if (state.runType === 'online_race' && onlineState.active) {
      onOnlineWordComplete(tier, Math.round(acc));
    }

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
    if (state.runType === 'online_race') {
      if (state.wordIdx + 1 >= currentRoundTotal()) {
        finishOnlineLocalSide();
        return;
      }
      state.wordIdx++;
      state.typed = [];
      state.wordStartTs = 0;
      state.revealed = false;
      renderPrompt(-1);
      return;
    }

    if (state.wordIdx + 1 >= currentRoundTotal()) {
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

  function isSkipOrRetryLocked() {
    if (state.runType === 'daily' || state.runType === 'duel_relay' || state.runType === 'online_race' || state.runType === 'weak_drill') return true;
    if (state.activeMod === 'nobksp' || state.activeMod === 'blitz' || state.activeMod === 'flash' || state.activeMod === 'master') return true;
    return false;
  }

  function skipOrRetryWord() {
    if (state.runType === 'endless') {
      startEndlessRun();
      return;
    }
    // Lock skip/retry in Trials (nobksp/blitz/flash/master), Daily, Duel & Online Race (UX-03)
    if (isSkipOrRetryLocked()) {
      showToast(LOC.retryLockedToast);
      return;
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
    if (state.runType !== 'online_race') stopOnlineRace(true);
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
    if (state.runType === 'sandbox') { state.sandboxPreviewSwitchIdx = -1; syncSwitchUI(); saveMeta(); }
    state.runType = 'daily';
    state.deck = pickDailyDeck();
    resetRunMetrics();
    armWordModifiers();
    renderQuickPackStrip();
    renderPrompt(-1);
  }

  function startChapterRun(chapterId, modeOverride) {
    if (state.runType === 'sandbox') { state.sandboxPreviewSwitchIdx = -1; syncSwitchUI(); saveMeta(); }
    if (modeOverride && (modeOverride === '26' || modeOverride === '9') && modeOverride !== state.mode) {
      state.mode = modeOverride;
      buildKeyboard();
    }
    state.runType = 'chapter';
    state.chapterId = chapterId;
    var cs = Math.floor(Math.random() * 65534) + 1;
    state.deck = pickChapterDeck(chapterId, null, cs);
    resetRunMetrics();
    armWordModifiers();
    renderQuickPackStrip();
    renderPrompt(-1);
    for (var i = 0; i < LAB.CHAPTERS.length; i++) {
      if (LAB.CHAPTERS[i].id === chapterId) { showToast(LOC.chapterToastFmt(LAB.CHAPTERS[i].name)); break; }
    }
  }

  function startEndlessRun() {
    if (state.runType === 'sandbox') { state.sandboxPreviewSwitchIdx = -1; syncSwitchUI(); saveMeta(); }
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
    state.sandboxPreviewSwitchIdx = meta.equippedSwitchIdx;
    resetRunMetrics();
    syncSwitchUI();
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
    var previewIdx = (state.runType === 'sandbox' && state.sandboxPreviewSwitchIdx >= 0) ? state.sandboxPreviewSwitchIdx : meta.equippedSwitchIdx;
    SFX.previewSwitch(previewIdx);
    showToast(LOC.plateToastFmt(pl.name));
    if (state.runType === 'sandbox') renderPrompt(-1);
  }

  function cycleUnlockedSwitch() {
    // Allow auditioning ALL 12 switches (including locked 09-12) in Sandbox (UX-13)
    if (state.runType === 'sandbox') {
      var curSb = state.sandboxPreviewSwitchIdx >= 0 ? state.sandboxPreviewSwitchIdx : meta.equippedSwitchIdx;
      var nextSb = (curSb + 1) % LAB.SWITCHES.length;
      state.sandboxPreviewSwitchIdx = nextSb;
      var swSb = LAB.SWITCHES[nextSb];
      if (meta.unlockedSwitches[swSb.id]) {
        meta.equippedSwitchIdx = nextSb;
        saveMeta();
      }
      syncSwitchUI();
      SFX.previewSwitch(nextSb);
      var lockSuffix = meta.unlockedSwitches[swSb.id] ? '' : (' (' + LOC.lockedPreviewTag + ')');
      showToast(swSb.name + lockSuffix);
      renderPrompt(-1);
      return;
    }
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
  }

  function toggleKeyboardMode(skipConfirm) {
    if (!skipConfirm) {
      if (state.runType === 'online_race' && onlineState.active) {
        confirmLeaveActiveRun('mode_toggle', function () { toggleKeyboardMode(true); });
        return;
      }
      var hasMidProgress = !state.reportSettled && state.runType !== 'sandbox' && (state.wordIdx > 0 || state.typed.length > 0 || state.endlessCleared > 0);
      if (hasMidProgress) {
        var now = Date.now();
        if (!(state.pendingLeaveKey === 'mode_toggle' && now < state.pendingLeaveUntil)) {
          state.pendingLeaveKey = 'mode_toggle';
          state.pendingLeaveUntil = now + 3500;
          showToast(LOC.modeSwitchConfirm);
          return;
        }
        state.pendingLeaveKey = '';
        state.pendingLeaveUntil = 0;
      }
    }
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

  // ==================== TIER-1 ONLINE 1V1 ARENA & ACTIVE SKILL ENGINE ====================
  function clearOnlineTimers() {
    if (onlineState.botTimer) { clearInterval(onlineState.botTimer); onlineState.botTimer = null; }
    if (onlineState.blackoutTimer) { clearTimeout(onlineState.blackoutTimer); onlineState.blackoutTimer = null; }
    if (onlineState.fxTimer) { clearInterval(onlineState.fxTimer); onlineState.fxTimer = null; }
    if (onlineState.alertTimer) { clearTimeout(onlineState.alertTimer); onlineState.alertTimer = null; }
    if (onlineState.emoteTimer) { clearTimeout(onlineState.emoteTimer); onlineState.emoteTimer = null; }
    if (onlineState.finishTimer) { clearInterval(onlineState.finishTimer); onlineState.finishTimer = null; }
    if (onlineState.rematchTimer) { clearInterval(onlineState.rematchTimer); onlineState.rematchTimer = null; }
    onlineState.rematchCountdown = 0;
    onlineState.myShieldUntil = 0;
    onlineState.oppShieldUntil = 0;
    onlineState.myBlackoutUntil = 0;
    onlineState.oppBlackoutUntil = 0;
    onlineState.botDelayUntil = 0;
    onlineState.botStunnedWords = 0;
    if (keyboardTray) {
      keyboardTray.classList.remove('is-blackout');
      keyboardTray.classList.remove('is-shielded');
    }
    if (uiBlackoutTag) uiBlackoutTag.classList.add('is-hidden');
  }

  function syncOnlineSubSlot() {
    var hasAlert = uiOnlineAlert && !uiOnlineAlert.classList.contains('is-hidden');
    var hasEmote = olHudOppEmote && !olHudOppEmote.classList.contains('is-hidden');
    if (uiOnlineRule) {
      if (LOC.onlineRuleHint) uiOnlineRule.textContent = LOC.onlineRuleHint;
      uiOnlineRule.classList.toggle('is-hidden', !!(hasAlert || hasEmote));
    }
  }

  function stopOnlineRace(leaveTransport) {
    clearOnlineTimers();
    onlineState.active = false;
    onlineState.isBot = false;
    onlineState.myFinished = false;
    onlineState.oppFinished = false;
    onlineState.myEnergy = 0;
    onlineState.oppEnergy = 0;
    if (uiOnlineHud) uiOnlineHud.classList.add('is-hidden');
    document.body.classList.remove('in-online-race');
    if (uiOnlineAlert) uiOnlineAlert.classList.add('is-hidden');
    if (olHudOppEmote) olHudOppEmote.classList.add('is-hidden');
    syncOnlineSubSlot();
    if (leaveTransport) {
      var a = getArena();
      if (a && typeof a.leave === 'function') { try { a.leave(); } catch (e) {} }
    }
  }

  function flashOnlineAlert(msg, isGood, ms) {
    if (!uiOnlineAlert) return;
    uiOnlineAlert.textContent = msg;
    uiOnlineAlert.classList.toggle('is-good', !!isGood);
    uiOnlineAlert.classList.remove('is-hidden');
    if (olHudOppEmote) olHudOppEmote.classList.add('is-hidden');
    syncOnlineSubSlot();
    if (onlineState.alertTimer) clearTimeout(onlineState.alertTimer);
    onlineState.alertTimer = setTimeout(function () {
      uiOnlineAlert.classList.add('is-hidden');
      syncOnlineSubSlot();
    }, ms || 2400);
  }

  function flashOppEmote(emoteId) {
    if (!olHudOppEmote) return;
    var map = LOC.onlineEmotes || {};
    olHudOppEmote.textContent = (onlineState.oppNick || LOC.onlineRival) + LOC.sepColon + (map[emoteId] || map.fire || '★');
    olHudOppEmote.classList.remove('is-hidden');
    if (uiOnlineAlert) uiOnlineAlert.classList.add('is-hidden');
    syncOnlineSubSlot();
    if (onlineState.emoteTimer) clearTimeout(onlineState.emoteTimer);
    onlineState.emoteTimer = setTimeout(function () {
      olHudOppEmote.classList.add('is-hidden');
      syncOnlineSubSlot();
    }, 2400);
  }

  function nudgeSkillBtn(btn) {
    if (!btn) return;
    btn.classList.remove('is-shake');
    void btn.offsetWidth;
    btn.classList.add('is-shake');
    setTimeout(function () { btn.classList.remove('is-shake'); }, 280);
  }

  function ensureOnlineFxTimer() {
    if (onlineState.fxTimer) return;
    onlineState.fxTimer = setInterval(function () {
      if (!onlineState.active) {
        clearInterval(onlineState.fxTimer);
        onlineState.fxTimer = null;
        return;
      }
      var now = Date.now();
      var anyActive = false;
      if (onlineState.myBlackoutUntil > 0) {
        if (now >= onlineState.myBlackoutUntil) {
          onlineState.myBlackoutUntil = 0;
          if (keyboardTray) keyboardTray.classList.remove('is-blackout');
          if (uiBlackoutTag) uiBlackoutTag.classList.add('is-hidden');
        } else {
          anyActive = true;
        }
      }
      if (onlineState.myShieldUntil > 0) {
        if (now >= onlineState.myShieldUntil) {
          onlineState.myShieldUntil = 0;
          if (keyboardTray) keyboardTray.classList.remove('is-shielded');
        } else {
          anyActive = true;
        }
      }
      if (onlineState.oppBlackoutUntil > 0) {
        if (now >= onlineState.oppBlackoutUntil) onlineState.oppBlackoutUntil = 0;
        else anyActive = true;
      }
      if (onlineState.oppShieldUntil > 0) {
        if (now >= onlineState.oppShieldUntil) onlineState.oppShieldUntil = 0;
        else anyActive = true;
      }
      renderOnlineHud();
      if (!anyActive) {
        clearInterval(onlineState.fxTimer);
        onlineState.fxTimer = null;
      }
    }, 250);
  }

  function addOnlineEnergy(delta) {
    var prev = onlineState.myEnergy;
    onlineState.myEnergy = Math.max(0, Math.min(100, prev + delta));
    if (prev < 100 && onlineState.myEnergy >= 100) {
      if (SFX.playSkill) SFX.playSkill('ready');
      flashOnlineAlert(LOC.onlineSkillEnergyReadyAlert, true, 2600);
    }
  }

  function castOnlineBlackout() {
    if (btnOlSkillAttack && typeof btnOlSkillAttack.blur === 'function') btnOlSkillAttack.blur();
    if (!onlineState.active || state.runType !== 'online_race') return;
    if (onlineState.myEnergy < 100) {
      nudgeSkillBtn(btnOlSkillAttack);
      SFX.playKey(0.15, false);
      flashOnlineAlert(LOC.onlineSkillNeedAtkFmt(100 - onlineState.myEnergy), false, 2200);
      return;
    }
    var durMs = 2200;
    var now = Date.now();
    onlineState.myEnergy = 0;
    onlineState.attacksSent += 1;
    onlineState.oppBlackoutUntil = now + durMs;
    if (onlineState.isBot) {
      onlineState.botDelayUntil = Math.max(onlineState.botDelayUntil || 0, now + 1800);
      onlineState.botStunnedWords = Math.min(2, (onlineState.botStunnedWords || 0) + 1);
    } else {
      var a = getArena();
      if (a) a.sendAction({ kind: 'attack', attack: 'blackout', durationMs: durMs, energy: onlineState.myEnergy, combo: state.combo });
    }
    if (SFX.playSkill) SFX.playSkill('attack');
    else SFX.playReveal('good');
    B.haptic('heavy');
    flashOnlineAlert(LOC.onlineAttackSent, true, 2400);
    ensureOnlineFxTimer();
    renderOnlineHud();
  }

  function castOnlineShield() {
    if (btnOlSkillShield && typeof btnOlSkillShield.blur === 'function') btnOlSkillShield.blur();
    if (!onlineState.active || state.runType !== 'online_race') return;
    var now = Date.now();
    var isBlackedOut = onlineState.myBlackoutUntil > now;
    if (!isBlackedOut && onlineState.myShieldUntil > now) {
      flashOnlineAlert(LOC.onlineSkillAlreadyShielded, true, 1800);
      return;
    }
    if (onlineState.myEnergy < 50) {
      nudgeSkillBtn(btnOlSkillShield);
      SFX.playKey(0.15, false);
      flashOnlineAlert(LOC.onlineSkillNeedShdFmt(50 - onlineState.myEnergy), false, 2200);
      return;
    }
    onlineState.myEnergy = Math.max(0, onlineState.myEnergy - 50);
    onlineState.shieldsUsed += 1;
    var a = getArena();
    if (isBlackedOut) {
      onlineState.myBlackoutUntil = 0;
      if (onlineState.blackoutTimer) { clearTimeout(onlineState.blackoutTimer); onlineState.blackoutTimer = null; }
      if (keyboardTray) {
        keyboardTray.classList.remove('is-blackout');
        keyboardTray.classList.add('is-shielded');
      }
      if (uiBlackoutTag) uiBlackoutTag.classList.add('is-hidden');
      onlineState.myShieldUntil = now + 2500;
      if (!onlineState.isBot && a) {
        a.sendAction({ kind: 'skill_event', event: 'cleansed', energy: onlineState.myEnergy, shieldMs: 2500 });
      }
      flashOnlineAlert(LOC.onlineShieldCleansed, true, 2400);
    } else {
      onlineState.myShieldUntil = now + 8000;
      if (keyboardTray) keyboardTray.classList.add('is-shielded');
      if (!onlineState.isBot && a) {
        a.sendAction({ kind: 'skill_event', event: 'shielded', energy: onlineState.myEnergy, shieldMs: 8000 });
      }
      flashOnlineAlert(LOC.onlineShieldRaised, true, 2400);
    }
    if (SFX.playSkill) SFX.playSkill('shield');
    else SFX.playReveal('good');
    B.haptic('medium');
    ensureOnlineFxTimer();
    renderOnlineHud();
  }

  function triggerBlackoutInterference(durationMs) {
    if (!keyboardTray) return;
    var now = Date.now();
    if (onlineState.myShieldUntil > now) {
      onlineState.myShieldUntil = 0;
      keyboardTray.classList.remove('is-shielded');
      if (SFX.playSkill) SFX.playSkill('blocked');
      else SFX.playReveal('good');
      B.haptic('medium');
      flashOnlineAlert(LOC.onlineShieldBlocked, true, 2400);
      if (!onlineState.isBot) {
        var a = getArena();
        if (a) a.sendAction({ kind: 'skill_event', event: 'blocked', energy: onlineState.myEnergy });
      }
      renderOnlineHud();
      return;
    }
    var dur = durationMs || 2200;
    onlineState.attacksRecv += 1;
    onlineState.myBlackoutUntil = now + dur;
    keyboardTray.classList.add('is-blackout');
    var hitMsg = onlineState.myEnergy >= 50 ? LOC.onlineAttackRecvCleanse : LOC.onlineAttackRecv;
    if (uiBlackoutTag) {
      uiBlackoutTag.textContent = hitMsg;
      uiBlackoutTag.classList.remove('is-hidden');
    }
    flashOnlineAlert(hitMsg, false, dur);
    SFX.playReveal('bad');
    B.haptic('heavy');
    if (onlineState.blackoutTimer) clearTimeout(onlineState.blackoutTimer);
    onlineState.blackoutTimer = setTimeout(function () {
      onlineState.myBlackoutUntil = 0;
      keyboardTray.classList.remove('is-blackout');
      if (uiBlackoutTag) uiBlackoutTag.classList.add('is-hidden');
      renderOnlineHud();
    }, dur);
    ensureOnlineFxTimer();
    renderOnlineHud();
  }

  function setOnlineBadge(el, text, cls) {
    if (!el) return;
    if (!text) {
      el.classList.add('is-hidden');
      el.classList.remove('is-charge', 'is-full', 'is-blackout', 'is-shield');
      return;
    }
    el.textContent = text;
    el.classList.remove('is-hidden', 'is-charge', 'is-full', 'is-blackout', 'is-shield');
    if (cls) el.classList.add(cls);
  }

  function renderOnlineHud() {
    if (!uiOnlineHud || state.runType !== 'online_race') return;
    var now = Date.now();
    var tot = 10;
    var myDone = state.history.length;
    var myAcc = state.totalKeysTyped > 0 ? Math.round((state.totalHits / state.totalKeysTyped) * 100) : 0;
    var mySpd = (state.totalKeysActuallyTyped > 0 && state.totalKeyTimeMs > 0)
      ? Math.min(12, state.totalKeysActuallyTyped / (state.totalKeyTimeMs / 1000)) : 0;
    var myBlackout = onlineState.myBlackoutUntil > now;
    var myShield = onlineState.myShieldUntil > now;
    var oppBlackout = onlineState.oppBlackoutUntil > now;
    var oppShield = onlineState.oppShieldUntil > now;

    if (olHudMyLbl) olHudMyLbl.textContent = LOC.onlineYou + ' ' + myDone + '/' + tot + (state.combo >= 2 ? (' ★' + state.combo) : '');
    if (olHudMyFill) {
      olHudMyFill.style.width = Math.min(100, Math.round((myDone / tot) * 100)) + '%';
      olHudMyFill.classList.toggle('is-hot', state.combo >= 2);
    }
    if (olHudMyStat) olHudMyStat.textContent = myAcc + '% · ' + mySpd.toFixed(1) + LOC.ksUnit;
    if (myBlackout) setOnlineBadge(olHudMyBadge, LOC.onlineBadgeBlackout, 'is-blackout');
    else if (myShield) setOnlineBadge(olHudMyBadge, LOC.onlineBadgeShield, 'is-shield');
    else if (onlineState.myEnergy >= 100) setOnlineBadge(olHudMyBadge, LOC.onlineBadgeFull, 'is-full');
    else if (onlineState.myEnergy > 0) setOnlineBadge(olHudMyBadge, LOC.onlineBadgeChargeFmt(onlineState.myEnergy), 'is-charge');
    else setOnlineBadge(olHudMyBadge, '', '');

    var oppName = onlineState.oppNick || LOC.onlineRival;
    if (olHudOppLbl) olHudOppLbl.textContent = oppName + ' ' + onlineState.oppDone + '/' + tot + (onlineState.oppCombo >= 2 ? (' ★' + onlineState.oppCombo) : '');
    if (olHudOppFill) {
      olHudOppFill.style.width = Math.min(100, Math.round((onlineState.oppDone / tot) * 100)) + '%';
      olHudOppFill.classList.toggle('is-hot', !oppBlackout && onlineState.oppCombo >= 2);
    }
    if (olRowOpp) olRowOpp.classList.toggle('is-opp-blackout', oppBlackout);
    if (olHudOppStat) olHudOppStat.textContent = Math.round(onlineState.oppAcc) + '% · ' + Number(onlineState.oppSpeed || 0).toFixed(1) + LOC.ksUnit;
    if (oppBlackout) setOnlineBadge(olHudOppBadge, LOC.onlineBadgeBlackout, 'is-blackout');
    else if (oppShield) setOnlineBadge(olHudOppBadge, LOC.onlineBadgeShield, 'is-shield');
    else if (onlineState.oppEnergy >= 100) setOnlineBadge(olHudOppBadge, LOC.onlineBadgeFull, 'is-full');
    else if (onlineState.oppEnergy > 0) setOnlineBadge(olHudOppBadge, LOC.onlineBadgeChargeFmt(onlineState.oppEnergy), 'is-charge');
    else setOnlineBadge(olHudOppBadge, '', '');

    // Update Active Skill Buttons (Crystal-Clear Charge & Ready Feedback)
    var myEn = onlineState.myEnergy;
    if (btnOlSkillAttack) {
      var atkReady = myEn >= 100;
      btnOlSkillAttack.classList.toggle('is-ready', atkReady);
      if (olAtkFill) olAtkFill.style.width = Math.min(100, myEn) + '%';
      if (olAtkTxt) olAtkTxt.textContent = atkReady ? LOC.onlineSkillAtkReady : LOC.onlineSkillAtkChargeFmt(myEn);
    }
    if (btnOlSkillShield) {
      var shdReady = myEn >= 50;
      var shdUrgent = myBlackout && shdReady;
      btnOlSkillShield.classList.toggle('is-urgent', shdUrgent);
      btnOlSkillShield.classList.toggle('is-active', !myBlackout && myShield);
      btnOlSkillShield.classList.toggle('is-ready', !shdUrgent && !myShield && shdReady);
      if (olShdFill) olShdFill.style.width = Math.min(100, Math.round((myEn / 50) * 100)) + '%';
      if (olShdTxt) {
        if (shdUrgent) olShdTxt.textContent = LOC.onlineSkillShdCleanse;
        else if (myShield && !myBlackout) {
          var secLeft = Math.max(1, Math.ceil((onlineState.myShieldUntil - now) / 1000));
          olShdTxt.textContent = LOC.onlineSkillShdActiveFmt(secLeft);
        } else if (shdReady) olShdTxt.textContent = LOC.onlineSkillShdReady;
        else olShdTxt.textContent = LOC.onlineSkillShdChargeFmt(myEn);
      }
    }
    if (uiBlackoutTag && myBlackout) {
      uiBlackoutTag.textContent = myEn >= 50 ? LOC.onlineAttackRecvCleanse : LOC.onlineAttackRecv;
    }
    syncOnlineSubSlot();
  }

  function buildOnlineSnap(isMe) {
    if (isMe) {
      return {
        score: state.score,
        hits: state.totalHits,
        total: state.totalKeysTyped,
        keysTyped: state.totalKeysActuallyTyped,
        timeMs: state.totalKeyTimeMs,
        history: state.history.slice(),
        attacks: onlineState.attacksSent
      };
    }
    var oTot = Math.max(0, safeInt(onlineState.oppTotal, 0, 0, 9999));
    return {
      score: Math.max(0, safeInt(onlineState.oppScore, 0, 0, 99999)),
      hits: Math.max(0, safeInt(onlineState.oppHits, 0, 0, oTot)),
      total: oTot,
      keysTyped: oTot,
      timeMs: oTot > 0 ? Math.max(1000, safeInt(onlineState.oppTimeMs, 1000, 1000, 600000)) : 0,
      history: onlineState.oppHistory.slice(),
      attacks: onlineState.attacksRecv
    };
  }

  function settleOnlineRaceReport() {
    if (!onlineState.active && state.duelReportSettled) return;
    var p1Snap = buildOnlineSnap(true);
    var p2Snap = buildOnlineSnap(false);
    var oppNick = onlineState.oppNick || LOC.onlineRival;
    var raceModeLbl = (onlineState.mode === '9' ? LOC.mode9Full : LOC.mode26Full) + ' · ' + LOC.onlineRaceReceiptTitle;
    var wasBot = onlineState.isBot;
    var prevRoom = onlineState.roomCode;
    clearOnlineTimers();
    onlineState.active = false;
    state.lastDuelKind = wasBot ? 'online_bot' : 'online_room';
    openDuelReportModal(p1Snap, p2Snap, raceModeLbl, {
      p1Name: LOC.onlineYou,
      p2Name: oppNick,
      isOnline: true,
      roomCode: prevRoom
    });
  }

  function armOnlineFinishCountdown() {
    if (onlineState.finishTimer) return;
    onlineState.finishCountdown = 10;
    flashOnlineAlert(LOC.onlineOppDoneFmt(onlineState.finishCountdown), false, 2000);
    onlineState.finishTimer = setInterval(function () {
      if (document.hidden || !onlineState.active) return;
      onlineState.finishCountdown -= 1;
      if (onlineState.finishCountdown <= 0) {
        clearInterval(onlineState.finishTimer);
        onlineState.finishTimer = null;
        settleOnlineRaceReport();
      } else {
        flashOnlineAlert(LOC.onlineOppDoneFmt(onlineState.finishCountdown), false, 1100);
      }
    }, 1000);
  }

  function onOnlineWordComplete(tier, wordAcc) {
    var done = state.history.length;
    var acc = state.totalKeysTyped > 0 ? Math.round((state.totalHits / state.totalKeysTyped) * 1000) / 10 : 0;
    var spd = (state.totalKeysActuallyTyped > 0 && state.totalKeyTimeMs > 0)
      ? Math.min(12, Math.round((state.totalKeysActuallyTyped / (state.totalKeyTimeMs / 1000)) * 10) / 10) : 0;
    var finished = done >= 10;
    // Balanced Symmetric Energy Curve (+60% Perfect / +35% Good / +15% Miss) (UX-04)
    var energyGain = tier === 'perfect' ? 60 : (tier === 'good' || wordAcc >= 68 ? 35 : 15);
    addOnlineEnergy(energyGain);
    var a = getArena();
    if (!onlineState.isBot && a) {
      a.sendAction({
        kind: 'progress',
        doneWords: done,
        acc: acc,
        speed: spd,
        score: state.score,
        hits: state.totalHits,
        total: state.totalKeysTyped,
        timeMs: state.totalKeyTimeMs,
        combo: state.combo,
        energy: onlineState.myEnergy,
        shieldMs: Math.max(0, onlineState.myShieldUntil - Date.now()),
        finished: finished,
        lastWord: state.history[state.history.length - 1] || null
      });
    }
    renderOnlineHud();
  }

  function finishOnlineLocalSide() {
    onlineState.myFinished = true;
    var a = getArena();
    if (!onlineState.isBot && a) {
      var acc = state.totalKeysTyped > 0 ? Math.round((state.totalHits / state.totalKeysTyped) * 1000) / 10 : 0;
      var spd = (state.totalKeysActuallyTyped > 0 && state.totalKeyTimeMs > 0)
        ? Math.min(12, Math.round((state.totalKeysActuallyTyped / (state.totalKeyTimeMs / 1000)) * 10) / 10) : 0;
      a.sendAction({
        kind: 'progress',
        doneWords: state.history.length,
        acc: acc,
        speed: spd,
        score: state.score,
        hits: state.totalHits,
        total: state.totalKeysTyped,
        timeMs: state.totalKeyTimeMs,
        combo: state.combo,
        energy: onlineState.myEnergy,
        finished: true,
        history: state.history.slice()
      });
    }
    if (onlineState.oppFinished || onlineState.isBot) {
      while (onlineState.isBot && onlineState.oppDone < 10) {
        stepOnlineBotWord(true);
      }
      settleOnlineRaceReport();
    } else {
      flashOnlineAlert(LOC.onlineWaitOpp, true, 5000);
      armOnlineFinishCountdown();
    }
  }

  function stepOnlineBotWord(silent) {
    if (!onlineState.active || !onlineState.isBot || onlineState.oppDone >= 10) return;
    var now = Date.now();
    if (!silent && onlineState.botDelayUntil > now) return;
    var item = state.deck[onlineState.oppDone] || WORDS[0];
    var tgt = state.mode === '9' ? pinyinToT9(item.pinyin) : item.pinyin;
    var len = Math.max(4, tgt.length);
    var stunned = !silent && onlineState.botStunnedWords > 0;
    if (stunned) onlineState.botStunnedWords -= 1;
    var roll = Math.random();
    var accPct = stunned
      ? Math.round(46 + Math.random() * 24)
      : (roll < 0.28 ? 100 : (roll < 0.78 ? Math.round(76 + Math.random() * 19) : Math.round(52 + Math.random() * 22)));
    var hits = Math.round((accPct / 100) * len);
    var wordMs = Math.round((len / (2.7 + Math.random() * 1.8)) * 1000) + (stunned ? 1400 : 0);
    onlineState.oppHits += hits;
    onlineState.oppTotal += len;
    onlineState.oppTimeMs += wordMs;
    onlineState.oppDone += 1;
    if (hits === len) {
      onlineState.oppCombo += 1;
      onlineState.oppScore += 20 + Math.min(10, (onlineState.oppCombo - 1) * 5);
    } else if (accPct >= 68) {
      onlineState.oppCombo = 0;
      onlineState.oppScore += 10;
    } else {
      onlineState.oppCombo = 0;
      onlineState.oppScore = Math.max(0, onlineState.oppScore - 5);
    }
    onlineState.oppAcc = Math.round((onlineState.oppHits / Math.max(1, onlineState.oppTotal)) * 1000) / 10;
    onlineState.oppSpeed = Math.min(12, Math.round((onlineState.oppTotal / Math.max(0.5, onlineState.oppTimeMs / 1000)) * 10) / 10);
    onlineState.oppHistory.push({ word: item.word, typed: tgt, acc: accPct, hits: hits, total: len });

    // Symmetric Bot Energy Charging (Same +60 / +35 / +15 Rule as Player!) (UX-04)
    var botGain = hits === len ? 60 : (accPct >= 68 ? 35 : 15);
    onlineState.oppEnergy = Math.min(100, (onlineState.oppEnergy || 0) + botGain);

    if (!silent) {
      if (onlineState.oppEnergy >= 100 && onlineState.oppDone >= 2 && !stunned && now >= onlineState.oppBlackoutUntil) {
        onlineState.oppEnergy = 0;
        triggerBlackoutInterference(2200);
      } else if (Math.random() < 0.2) {
        var ems = ['fire', 'boba', 'clap'];
        flashOppEmote(ems[Math.floor(Math.random() * ems.length)]);
      }
      renderOnlineHud();
    }
    if (onlineState.oppDone >= 10) {
      onlineState.oppFinished = true;
      if (onlineState.botTimer) { clearInterval(onlineState.botTimer); onlineState.botTimer = null; }
      if (!silent) {
        if (onlineState.myFinished) settleOnlineRaceReport();
        else armOnlineFinishCountdown();
      }
    }
  }

  function startOnlineRaceSession(seed16, oppNick, isBot, roomCode) {
    clearOnlineTimers();
    if (modalOnline) modalOnline.classList.add('is-hidden');
    if (modalDuelPick) modalDuelPick.classList.add('is-hidden');
    if (modalDuelReport) modalDuelReport.classList.add('is-hidden');
    if (state.mode !== onlineState.mode) {
      state.mode = onlineState.mode;
      buildKeyboard();
    }
    state.runType = 'online_race';
    onlineState.active = true;
    onlineState.isBot = !!isBot;
    onlineState.roomCode = roomCode || '';
    onlineState.seed = Math.max(1, Math.min(65535, Number(seed16) || 1));
    onlineState.oppNick = oppNick || LOC.onlineRival;
    onlineState.oppDone = 0; onlineState.oppAcc = 0; onlineState.oppSpeed = 0;
    onlineState.oppCombo = 0; onlineState.oppScore = 0; onlineState.oppHits = 0;
    onlineState.oppTotal = 0; onlineState.oppTimeMs = 0; onlineState.oppFinished = false;
    onlineState.oppHistory = []; onlineState.myFinished = false;
    onlineState.attacksSent = 0; onlineState.attacksRecv = 0; onlineState.shieldsUsed = 0;
    onlineState.myEnergy = 0; onlineState.oppEnergy = 0;
    state.deck = pickSeededDeck(onlineState.seed, 10, 0);
    resetRunMetrics();
    renderQuickPackStrip();
    renderPrompt(-1);
    showToast(isBot ? LOC.onlineBotMatched : LOC.onlineMatched);
    SFX.playReveal('good');
    if (isBot) {
      onlineState.botTimer = setInterval(function () {
        if (document.hidden || !onlineState.active) return;
        stepOnlineBotWord(false);
      }, 2900);
    }
  }

  function makeOnlineHandlers(roomCodeHint) {
    return {
      maxPlayers: 2,
      autoStart: true,
      gameTitle: LOC.appTitle,
      nickname: getRankName(),
      onQueued: function () {
        if (olStatusBox) olStatusBox.classList.remove('is-hidden');
        if (olRoomCodeEl) olRoomCodeEl.textContent = '···';
        if (olStatusText) olStatusText.textContent = LOC.onlineMatching;
        if (olInviteBox) olInviteBox.classList.add('is-hidden');
        if (btnOlShare) btnOlShare.classList.add('is-hidden');
      },
      onQuietQueue: function () {
        var nicks = LOC.onlineBotNicks || ['Pro'];
        var botNick = nicks[Math.floor(Math.random() * nicks.length)];
        var seed16 = Math.floor(Math.random() * 64000) + 100;
        startOnlineRaceSession(seed16, botNick, true, '');
      },
      onWaiting: function (msg) {
        var rc = (msg && msg.roomCode) || roomCodeHint || '----';
        onlineState.roomCode = rc;
        onlineState.inviteText = (msg && msg.inviteText) || rc;
        if (olStatusBox) olStatusBox.classList.remove('is-hidden');
        if (olRoomCodeEl) olRoomCodeEl.textContent = rc;
        if (olStatusText) olStatusText.textContent = LOC.onlineRoomWaiting;
        if (olInviteBox) {
          olInviteBox.textContent = onlineState.inviteText;
          olInviteBox.classList.remove('is-hidden');
        }
        if (btnOlShare) btnOlShare.classList.remove('is-hidden');
      },
      onRoomJoined: function (msg) {
        if (olStatusBox) olStatusBox.classList.remove('is-hidden');
        if (olRoomCodeEl) olRoomCodeEl.textContent = (msg && msg.roomCode) || roomCodeHint || '----';
        if (olStatusText) olStatusText.textContent = LOC.onlineRoomJoining;
      },
      onMatchStart: function (msg) {
        var rc = (msg && msg.roomCode) || roomCodeHint || onlineState.roomCode || 'LIVE';
        var seed16 = (msg && msg.seed) ? ((Number(msg.seed) % 65534) + 1) : hashStrToSeed16(rc);
        var oppNick = LOC.onlineRival;
        if (msg && Array.isArray(msg.players)) {
          for (var pi = 0; pi < msg.players.length; pi++) {
            if (msg.players[pi].seat !== msg.mySeat && msg.players[pi].nick) {
              oppNick = msg.players[pi].nick;
              break;
            }
          }
        }
        startOnlineRaceSession(seed16, oppNick, false, rc);
      },
      onRematchOffer: function () {
        showToast(LOC.onlineRematchOffer || LOC.onlineMatched);
      },
      onRematchStart: function (msg) {
        var seed16 = (msg && msg.seed) ? ((Number(msg.seed) % 65534) + 1) : (Math.floor(Math.random() * 64000) + 100);
        startOnlineRaceSession(seed16, onlineState.oppNick, false, onlineState.roomCode);
      },
      onFallback: function () {
        if (!onlineState.active) {
          var nicks = LOC.onlineBotNicks || ['Pro'];
          var botNick = nicks[Math.floor(Math.random() * nicks.length)];
          var seed16 = Math.floor(Math.random() * 64000) + 100;
          startOnlineRaceSession(seed16, botNick, true, '');
        }
      },
      onAction: function (msg) {
        var p = msg && msg.payload;
        if (!p || !onlineState.active) return;
        if (p.kind === 'attack' && p.attack === 'blackout') {
          var oEnA = Number(p.energy);
          onlineState.oppEnergy = isFinite(oEnA) ? Math.max(0, Math.min(100, Math.round(oEnA))) : 0;
          var safeDur = safeInt(p.durationMs, 2200, 800, 2600);
          triggerBlackoutInterference(safeDur);
          return;
        }
        if (p.kind === 'skill_event') {
          var oEnS = Number(p.energy);
          if (isFinite(oEnS)) onlineState.oppEnergy = Math.max(0, Math.min(100, Math.round(oEnS)));
          var safeShdMs = safeInt(p.shieldMs, 8000, 0, 10000);
          if (p.event === 'blocked') {
            onlineState.oppBlackoutUntil = 0;
            onlineState.oppShieldUntil = 0;
            flashOnlineAlert(LOC.onlineAttackBlockedByOpp, false, 2200);
          } else if (p.event === 'cleansed') {
            onlineState.oppBlackoutUntil = 0;
            onlineState.oppShieldUntil = Date.now() + safeInt(p.shieldMs, 2500, 0, 5000);
          } else if (p.event === 'shielded') {
            onlineState.oppShieldUntil = Date.now() + safeShdMs;
          }
          ensureOnlineFxTimer();
          renderOnlineHud();
          return;
        }
        if (p.kind === 'progress') {
          var safeDone = safeInt(p.doneWords, onlineState.oppDone, 0, 10);
          var safeAcc = Number(p.acc);
          var safeSpd = Number(p.speed);
          onlineState.oppDone = safeDone;
          onlineState.oppAcc = isFinite(safeAcc) ? Math.max(0, Math.min(100, safeAcc)) : 0;
          onlineState.oppSpeed = isFinite(safeSpd) ? Math.max(0, Math.min(15, safeSpd)) : 0;
          onlineState.oppScore = safeInt(p.score, 0, 0, 9999);
          onlineState.oppTotal = safeInt(p.total, 0, 0, 999);
          onlineState.oppHits = safeInt(p.hits, 0, 0, onlineState.oppTotal);
          onlineState.oppTimeMs = safeInt(p.timeMs, 0, 0, 600000);
          onlineState.oppCombo = safeInt(p.combo, 0, 0, 20);
          var oEnP = Number(p.energy);
          if (isFinite(oEnP)) onlineState.oppEnergy = Math.max(0, Math.min(100, Math.round(oEnP)));
          var oShdP = Number(p.shieldMs);
          if (isFinite(oShdP)) {
            var clampedShd = Math.max(0, Math.min(10000, Math.round(oShdP)));
            onlineState.oppShieldUntil = clampedShd > 0 ? (Date.now() + clampedShd) : 0;
            if (clampedShd > 0) ensureOnlineFxTimer();
          }
          if (Array.isArray(p.history)) {
            onlineState.oppHistory = p.history.slice(0, 10);
          } else if (p.lastWord && safeDone >= 1 && safeDone <= 10) {
            // Dedup oppHistory by doneWords index (CB-10)
            onlineState.oppHistory[safeDone - 1] = p.lastWord;
          }
          renderOnlineHud();
          if (p.finished && !onlineState.oppFinished) {
            onlineState.oppFinished = true;
            if (onlineState.myFinished) settleOnlineRaceReport();
            else armOnlineFinishCountdown();
          }
        }
      },
      onEmote: function (msg) {
        if (msg && msg.emoteId) flashOppEmote(msg.emoteId);
      },
      onPlayerLeft: function () {
        if (onlineState.active) {
          showToast(LOC.onlineDisconnect);
          onlineState.isBot = true;
          if (!onlineState.botTimer && onlineState.oppDone < 10) {
            onlineState.botTimer = setInterval(function () {
              if (document.hidden || !onlineState.active) return;
              stepOnlineBotWord(false);
            }, 2800);
          }
        }
      },
      onDisconnect: function () {
        if (onlineState.active) {
          showToast(LOC.onlineDisconnect);
          onlineState.isBot = true;
          if (!onlineState.botTimer && onlineState.oppDone < 10) {
            onlineState.botTimer = setInterval(function () {
              if (document.hidden || !onlineState.active) return;
              stepOnlineBotWord(false);
            }, 2800);
          }
        }
      },
      onError: function (err) {
        if (olStatusText) olStatusText.textContent = (err && err.message) || LOC.onlineDisconnect;
        showToast((err && err.message) || LOC.onlineDisconnect);
      }
    };
  }

  function renderCodeSlots(container, buf, maxLen, dashAt) {
    if (!container) return;
    clearEl(container);
    for (var i = 0; i < maxLen; i++) {
      if (dashAt && i === dashAt) container.appendChild(mkEl('span', 'code-sep', '-'));
      var ch = buf.charAt(i) || '';
      var cls = 'code-slot' + (ch ? ' is-filled' : (i === buf.length ? ' is-cur' : ''));
      container.appendChild(mkEl('span', cls, ch));
    }
  }

  function buildBase32Keypad(container, onKey) {
    if (!container || container.childNodes.length > 0) return;
    for (var i = 0; i < BASE32_KEYS.length; i++) {
      (function (ch) {
        var b = mkEl('button', 'kp-btn', ch);
        b.type = 'button';
        bindFastTap(b, function () {
          SFX.playKey(0.5, false);
          onKey(ch);
        });
        container.appendChild(b);
      })(BASE32_KEYS.charAt(i));
    }
  }

  function syncOnlineModalUI() {
    if (olMode26) olMode26.classList.toggle('is-gold', onlineState.mode === '26');
    if (olMode9) olMode9.classList.toggle('is-gold', onlineState.mode === '9');
    renderCodeSlots(olJoinSlots, onlineState.joinBuf, 4, 0);
    if (btnOlJoinGo) btnOlJoinGo.disabled = onlineState.joinBuf.length < 4;
  }

  function openOnlineModal(autoJoinCode) {
    if (!modalOnline) return;
    if (!getArena()) {
      startDailyRun();
      showToast(LOC.dailyToast);
      return;
    }
    onlineState.mode = state.mode === '9' ? '9' : '26';
    onlineState.joinBuf = autoJoinCode ? String(autoJoinCode).toUpperCase().slice(0, 4) : '';
    buildBase32Keypad(olJoinKeypad, function (ch) {
      if (onlineState.joinBuf.length < 4) {
        onlineState.joinBuf += ch;
        syncOnlineModalUI();
      }
    });
    if (olStatusBox) olStatusBox.classList.add('is-hidden');
    syncOnlineModalUI();
    modalDuelPick.classList.add('is-hidden');
    modalOnline.classList.remove('is-hidden');
    if (autoJoinCode && autoJoinCode.length >= 4) {
      var a = getArena();
      if (a) {
        if (olStatusBox) olStatusBox.classList.remove('is-hidden');
        if (olRoomCodeEl) olRoomCodeEl.textContent = onlineState.joinBuf;
        if (olStatusText) olStatusText.textContent = LOC.onlineRoomJoining;
        a.joinRoom(ARENA_GAME_ID, onlineState.joinBuf, makeOnlineHandlers(onlineState.joinBuf));
      }
    }
  }

  // ==================== 2P BLIND TYPING DUEL (ONLINE 1V1 + DAILY GLOBAL + SPLIT + RELAY) ====================
  function openDuelPicker() {
    clearEl(duelPickList);
    var opts = [];
    if (isOnlineCapable()) {
      opts.push({ kind: 'online_quick', title: LOC.onlineQuickTitle, desc: LOC.onlineQuickDesc, primary: true });
      opts.push({ kind: 'online_room',  title: LOC.onlineRoomTitle,  desc: LOC.onlineRoomDesc });
    }
    opts.push({ kind: 'daily_global', title: LOC.dailyGlobalTitle, desc: LOC.dailyGlobalDesc, primary: !isOnlineCapable() });
    opts.push({ kind: 'split',     title: LOC.duelSplitTitle,   desc: LOC.duelSplitDesc });
    opts.push({ kind: 'relay26',   title: LOC.duelRelay26Title, desc: LOC.duelRelay26Desc });
    opts.push({ kind: 'relay9',    title: LOC.duelRelay9Title,  desc: LOC.duelRelay9Desc });
    for (var i = 0; i < opts.length; i++) {
      (function (opt) {
        var row = mkEl('div', 'lab-row' + (opt.primary ? ' is-active' : ''));
        var inf = mkEl('div', 'lab-row-info');
        inf.appendChild(mkEl('div', 'lab-row-name', opt.title));
        inf.appendChild(mkEl('div', 'lab-row-desc', opt.desc));
        var btn = mkEl('button', 'lab-action-btn is-ready', LOC.duelGoBtn);
        btn.type = 'button';
        btn.addEventListener('click', function () {
          modalDuelPick.classList.add('is-hidden');
          if (opt.kind === 'online_quick') {
            openOnlineModal();
            var a = getArena();
            if (a) a.quickMatch(ARENA_GAME_ID, makeOnlineHandlers(''));
          } else if (opt.kind === 'online_room') {
            openOnlineModal();
          } else if (opt.kind === 'daily_global') {
            startDailyRun();
            showToast(LOC.dailyToast);
          } else if (opt.kind === 'split') startDuelSplit();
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
    state.deck = pickDuelDeck(Math.floor(Math.random() * 65534) + 1);
    resetRunMetrics();
    renderQuickPackStrip();
    renderPrompt(-1);
  }

  function createDuelPlayerState() {
    return { typed: [], done: false, startTs: 0, finishTs: 0, score: 0, hits: 0, total: 0, keysTyped: 0, timeMs: 0, history: [] };
  }

  function bindDuelTouchBtn(btn, onDownCb, onUpCb) {
    var lastTouch = 0;
    var lastPointerMs = 0;
    if (global.PointerEvent) {
      btn.addEventListener('pointerdown', function (ev) {
        if (ev.pointerType === 'mouse' && ev.button !== 0) return;
        if (btn.disabled) return;
        lastPointerMs = Date.now();
        if (ev.preventDefault) ev.preventDefault();
        onDownCb();
      });
      btn.addEventListener('pointerup', function () { lastPointerMs = Date.now(); onUpCb(); });
      btn.addEventListener('pointerleave', onUpCb);
      btn.addEventListener('pointercancel', function () { lastPointerMs = Date.now(); onUpCb(); });
    } else {
      btn.addEventListener('touchstart', function (ev) {
        if (btn.disabled) return;
        lastTouch = Date.now();
        lastPointerMs = lastTouch;
        if (ev.preventDefault) ev.preventDefault();
        onDownCb();
      }, { passive: false });
      btn.addEventListener('touchend', function () { lastPointerMs = Date.now(); onUpCb(); });
      btn.addEventListener('touchcancel', function () { lastPointerMs = Date.now(); onUpCb(); });
      btn.addEventListener('mousedown', function (ev) {
        if (btn.disabled || ev.button !== 0 || Date.now() - lastTouch < 480) return;
        lastPointerMs = Date.now();
        if (ev.preventDefault) ev.preventDefault();
        onDownCb();
      });
      btn.addEventListener('mouseup', function () { lastPointerMs = Date.now(); onUpCb(); });
      btn.addEventListener('mouseleave', onUpCb);
    }
    btn.addEventListener('click', function () {
      if (btn.disabled) return;
      if (Date.now() - lastPointerMs < 480) return;
      onDownCb();
      setTimeout(onUpCb, 80);
    });
  }

  function releaseDuelPadPointer(pointerKey) {
    var pid = String(pointerKey);
    var rec = activeDuelPointers[pid];
    if (!rec) return;
    delete activeDuelPointers[pid];
    if (rec.onRelease) rec.onRelease();
    rec.btn.classList.remove('is-pressed');
    if (rec.downAt > 0 && SFX.playKeyUp) {
      SFX.playKeyUp(rec.colNorm, false, Date.now() - rec.downAt);
    }
  }

  function triggerDuelKeyBtn(btn, playerNum, pointerKey, onRelease) {
    if (!btn) return;
    var k = btn.getAttribute('data-duel-key') || '';
    if (!k) return;
    var colNorm = parseFloat(btn.getAttribute('data-col-norm') || '0.5');
    if (isNaN(colNorm)) colNorm = 0.5;
    var ps = playerNum === 1 ? duelSplit.p1 : duelSplit.p2;
    if (!duelSplit.active || duelSplit.revealed || !ps || ps.done) return;
    var now = Date.now();
    btn.classList.add('is-pressed');
    if (pointerKey !== null && pointerKey !== undefined) {
      activeDuelPointers[String(pointerKey)] = { btn: btn, colNorm: colNorm, downAt: now, onRelease: onRelease };
    }
    if (SFX.playKeyDown) SFX.playKeyDown(colNorm, false, 0);
    else SFX.playKey(colNorm, false);
    B.haptic('light');
    handleDuelSplitKey(playerNum, k);
  }

  function bindDuelPadContainer(container, playerNum) {
    if (!container || container.__yumoDuelPadBound) return;
    container.__yumoDuelPadBound = true;
    var lastTouch = 0;
    var lastPointerMs = 0;
    var bumpRelease = function () { lastPointerMs = Date.now(); };
    var resolveDuelKey = function (targetEl, clientX, clientY) {
      var direct = findClosestTargetEl(targetEl, 'duel-key');
      if (direct && container.contains(direct)) return direct;
      return findNearestKeyInContainer(container, '.duel-key', clientX, clientY, 10);
    };
    if (global.PointerEvent) {
      container.addEventListener('pointerdown', function (ev) {
        if (ev.pointerType === 'mouse' && ev.button !== 0) return;
        var btn = resolveDuelKey(ev.target, ev.clientX, ev.clientY);
        if (!btn) return;
        lastPointerMs = Date.now();
        if (ev.preventDefault) ev.preventDefault();
        triggerDuelKeyBtn(btn, playerNum, 'p:' + ev.pointerId, bumpRelease);
      });
    } else {
      container.addEventListener('touchstart', function (ev) {
        lastTouch = Date.now();
        lastPointerMs = lastTouch;
        var list = ev.changedTouches || [];
        var handled = false;
        for (var i = 0; i < list.length; i++) {
          var t = list[i];
          var btn = resolveDuelKey(t.target || ev.target, t.clientX, t.clientY);
          if (btn) {
            handled = true;
            triggerDuelKeyBtn(btn, playerNum, 't:' + t.identifier, bumpRelease);
          }
        }
        if (handled && ev.preventDefault) ev.preventDefault();
      }, { passive: false });
      container.addEventListener('mousedown', function (ev) {
        if (ev.button !== 0 || Date.now() - lastTouch < 480) return;
        var btn = resolveDuelKey(ev.target, ev.clientX, ev.clientY);
        if (!btn) return;
        lastPointerMs = Date.now();
        if (ev.preventDefault) ev.preventDefault();
        triggerDuelKeyBtn(btn, playerNum, 'm:0', bumpRelease);
      });
    }
    container.addEventListener('click', function (ev) {
      if (Date.now() - lastPointerMs < 480) return;
      var btn = findClosestTargetEl(ev.target, 'duel-key');
      if (!btn || !container.contains(btn)) return;
      triggerDuelKeyBtn(btn, playerNum, null, null);
      setTimeout(function () { btn.classList.remove('is-pressed'); }, 80);
    });
  }

  function buildDuelPad(container, playerNum) {
    clearEl(container);
    bindDuelPadContainer(container, playerNum);
    for (var r = 0; r < NINE_ROWS.length; r++) {
      var rowDiv = mkEl('div', 'duel-pad-row');
      for (var c = 0; c < NINE_ROWS[r].length; c++) {
        (function (cell, colIdx) {
          var btn = mkEl('button', 'duel-key' + (cell.k === '5' ? ' is-homing' : ''));
          btn.type = 'button';
          btn.setAttribute('data-duel-key', cell.k);
          btn.setAttribute('data-col-norm', String(colIdx / 2));
          btn.setAttribute('aria-label', 'P' + playerNum + ' ' + cell.k);
          btn.appendChild(mkEl('span', 'duel-key-ghost', cell.k));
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
    duelSplit.deck = pickDuelDeck(Math.floor(Math.random() * 65534) + 1);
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

  function paintDuelPadMarks(padEl, ps, target, revealed) {
    if (!padEl) return;
    padEl.classList.toggle('is-revealed', !!revealed);
    var btns = padEl.querySelectorAll('.duel-key');
    var keyMap = {};
    for (var b = 0; b < btns.length; b++) {
      btns[b].classList.remove('mark-hit', 'mark-near', 'mark-far', 'mark-target');
      keyMap[btns[b].getAttribute('data-duel-key')] = btns[b];
    }
    if (!revealed || !ps) return;
    var prio = {};
    function markP(k, p) {
      if (!k || !keyMap[k]) return;
      if (!prio[k] || p > prio[k]) prio[k] = p;
    }
    for (var i = 0; i < target.length; i++) {
      var tk = ps.typed[i] || '';
      var ck = target.charAt(i);
      if (!tk) { markP(ck, 1); continue; }
      var ev = keyDistance(tk, ck, '9');
      if (ev.cls === 'hit') markP(tk, 2);
      else if (ev.cls === 'near') { markP(tk, 3); markP(ck, 1); }
      else { markP(tk, 4); markP(ck, 1); }
    }
    for (var k in prio) {
      if (hasOwn(prio, k)) {
        var pr = prio[k];
        keyMap[k].classList.add(pr === 4 ? 'mark-far' : pr === 3 ? 'mark-near' : pr === 2 ? 'mark-hit' : 'mark-target');
      }
    }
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
      statusEl.textContent = lastH ? (LOC.duelDoneFmt(lastH.acc, lastH.pts || 0) + ' · ' + target) : target;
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
    paintDuelPadMarks(d1Pad, duelSplit.p1, target, duelSplit.revealed);
    paintDuelPadMarks(d2Pad, duelSplit.p2, target, duelSplit.revealed);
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
    return w.word + ' → ' + w.typed + ' (' + w.acc + '%)';
  }

  function openDuelReportModal(p1Snap, p2Snap, modeLabel, extraOpts) {
    extraOpts = extraOpts || {};
    clearDuelTimers();
    var p1Acc = p1Snap.total > 0 ? Math.round((p1Snap.hits / p1Snap.total) * 1000) / 10 : 0;
    var p2Acc = p2Snap.total > 0 ? Math.round((p2Snap.hits / p2Snap.total) * 1000) / 10 : 0;
    var p1Num = typeof p1Snap.keysTyped === 'number' ? p1Snap.keysTyped : p1Snap.total;
    var p2Num = typeof p2Snap.keysTyped === 'number' ? p2Snap.keysTyped : p2Snap.total;
    var p1SpdNum = (p1Num > 0 && p1Snap.timeMs > 0) ? Math.min(12, p1Num / (p1Snap.timeMs / 1000)) : 0;
    var p2SpdNum = (p2Num > 0 && p2Snap.timeMs > 0) ? Math.min(12, p2Num / (p2Snap.timeMs / 1000)) : 0;
    var p1Spd = p1SpdNum.toFixed(1);
    var p2Spd = p2SpdNum.toFixed(1);
    var p1Wpm = Math.round(p1SpdNum * 12);
    var p2Wpm = Math.round(p2SpdNum * 12);
    var p1Offset = Math.max(0, Math.round((100 - p1Acc) * 10) / 10).toFixed(1);
    var p2Offset = Math.max(0, Math.round((100 - p2Acc) * 10) / 10).toFixed(1);
    var p1Worst = worstEntryOf(p1Snap.history);
    var p2Worst = worstEntryOf(p2Snap.history);
    var p1Tag = extraOpts.p1Name || LOC.duelP1Label;
    var p2Tag = extraOpts.p2Name || LOC.duelP2Label;

    // Anti-farm guarded reward settlement (skip persistence during dryRun QA demos!)
    var duelEarned = 0;
    var todayNum = getLocalDayNum();
    if (!extraOpts.dryRun) {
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
    }
    var leftToday = Math.max(0, 3 - meta.duelRewardCountToday);

    // Factor WPM / timeMs into Online 1v1 winner & tiebreak (UX-04)
    var p1FinalScore = extraOpts.isOnline ? (p1Snap.score + Math.round(p1Wpm * 0.4)) : p1Snap.score;
    var p2FinalScore = extraOpts.isOnline ? (p2Snap.score + Math.round(p2Wpm * 0.4)) : p2Snap.score;
    var winCode = 0;
    if (p1FinalScore > p2FinalScore) winCode = 1;
    else if (p2FinalScore > p1FinalScore) winCode = 2;
    else if (p1Acc > p2Acc) winCode = 1;
    else if (p2Acc > p1Acc) winCode = 2;
    else if (p1Wpm > p2Wpm) winCode = 1;
    else if (p2Wpm > p1Wpm) winCode = 2;
    else if (p1Snap.timeMs > 0 && p2Snap.timeMs > 0 && p1Snap.timeMs !== p2Snap.timeMs) {
      winCode = p1Snap.timeMs < p2Snap.timeMs ? 1 : 2;
    }

    var winText = extraOpts.isOnline
      ? (winCode === 1 ? LOC.onlineWinMe : (winCode === 2 ? LOC.onlineWinOpp : LOC.onlineDraw))
      : (winCode === 1 ? LOC.duelWin1 : (winCode === 2 ? LOC.duelWin2 : LOC.duelDraw));
    var penText = extraOpts.isOnline
      ? (winCode === 1 ? LOC.onlinePenaltyMe : (winCode === 2 ? LOC.onlinePenaltyOpp : LOC.duelPenaltyDraw))
      : (winCode === 1 ? LOC.duelPenaltyP1 : (winCode === 2 ? LOC.duelPenaltyP2 : LOC.duelPenaltyDraw));
    var isT9Duel = (state.lastDuelKind === 'split' || state.lastDuelKind === 'relay9' || (extraOpts.isOnline && onlineState.mode === '9'));

    if (drTitle) drTitle.textContent = extraOpts.isOnline ? LOC.onlineRaceReceiptTitle : LOC.duelReceiptTitle;
    if (drP1Name) drP1Name.textContent = p1Tag;
    if (drP2Name) drP2Name.textContent = p2Tag;
    drSub.textContent = extraOpts.isOnline
      ? LOC.onlineRaceSubFmt(modeLabel)
      : LOC.duelReceiptSubFmt(modeLabel);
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
    drP1Meta.textContent = extraOpts.isOnline
      ? (p1Wpm + ' WPM · ' + LOC.offsetRateLabel + p1Offset + '%' + (LOC.onlineReceiptAtkFmt ? (' · ' + LOC.onlineReceiptAtkFmt(p1Snap.attacks || 0)) : ''))
      : (p1Snap.score + LOC.ptsUnit + ' · ' + p1Spd + LOC.ksUnit);
    drP2Meta.textContent = extraOpts.isOnline
      ? (p2Wpm + ' WPM · ' + LOC.offsetRateLabel + p2Offset + '%' + (LOC.onlineReceiptAtkFmt ? (' · ' + LOC.onlineReceiptAtkFmt(p2Snap.attacks || 0)) : ''))
      : (p2Snap.score + LOC.ptsUnit + ' · ' + p2Spd + LOC.ksUnit);
    drP1Worst.textContent = formatDuelWorstText(p1Worst, isT9Duel);
    drP2Worst.textContent = formatDuelWorstText(p2Worst, isT9Duel);

    clearEl(drHistory);
    var rows = Math.max(p1Snap.history.length, p2Snap.history.length);
    for (var i = 0; i < rows; i++) {
      var h1 = p1Snap.history[i] || { word: '-', acc: 0 };
      var h2 = p2Snap.history[i] || { word: '-', acc: 0 };
      var row = mkEl('div', 'rc-item');
      row.appendChild(mkEl('span', 'dr-hist-word', h1.word));
      row.appendChild(mkEl('span', 'dr-hist-p ' + (h1.acc >= h2.acc ? 'is-hit' : 'is-near'), p1Tag + ' ' + h1.acc + '%'));
      row.appendChild(mkEl('span', 'dr-hist-p ' + (h2.acc >= h1.acc ? 'is-hit' : 'is-near'), p2Tag + ' ' + h2.acc + '%'));
      drHistory.appendChild(row);
    }

    // Mode-accurate bottom banner (NEVER stamp Daily Global on 2P Duel posters! VC-07)
    var duelPosterBanner = extraOpts.isOnline
      ? LOC.posterOnlineBannerFmt(p1Wpm)
      : LOC.posterDuelBannerFmt(modeLabel);
    state.duelShareText = LOC.duelShareFmt(winText, p1Acc.toFixed(1), p2Acc.toFixed(1), p1Worst, p2Worst, penText)
      + (' · ' + LOC.posterSearchCta);
    state.duelChallengeTitle = LOC.duelChallengeTitleFmt ? LOC.duelChallengeTitleFmt(penText) : LOC.duelReceiptTitle.slice(0, 20);
    state.duelReceiptSnapshot = { mode: modeLabel, p1Acc: Math.round(p1Acc * 10) / 10, p2Acc: Math.round(p2Acc * 10) / 10, penalty: penText };
    var posterRows = [];
    for (var ri = 0; ri < Math.min(5, rows); ri++) {
      var rh1 = p1Snap.history[ri] || { word: '-', acc: 0 };
      var rh2 = p2Snap.history[ri] || { word: '-', acc: 0 };
      posterRows.push({ left: rh1.word, right: p1Tag + ' ' + rh1.acc + '%  vs  ' + p2Tag + ' ' + rh2.acc + '%' });
    }
    drawReceiptPoster({
      posterMode: extraOpts.isOnline ? 'online1v1' : 'duel2p',
      duelCompare: {
        p1Name: p1Tag, p2Name: p2Tag,
        p1Acc: p1Acc, p2Acc: p2Acc,
        p1Spd: extraOpts.isOnline ? (p1Wpm + ' WPM') : (p1Spd + LOC.ksUnit),
        p2Spd: extraOpts.isOnline ? (p2Wpm + ' WPM') : (p2Spd + LOC.ksUnit),
        p1Score: p1FinalScore, p2Score: p2FinalScore
      },
      series: drSeries ? drSeries.textContent : LOC.seriesLabel,
      title: extraOpts.isOnline ? LOC.onlineRaceReceiptTitle : LOC.duelReceiptTitle,
      sub: drSub.textContent,
      heroLeft: winText,
      heroRight: penText,
      highlight: extraOpts.isOnline
        ? (p1Tag + ' ' + p1Wpm + 'WPM/' + LOC.offsetRateLabel + p1Offset + '%  vs  ' + p2Tag + ' ' + p2Wpm + 'WPM/' + LOC.offsetRateLabel + p2Offset + '%')
        : (p1Tag + ' ' + p1Acc.toFixed(1) + '%  vs  ' + p2Tag + ' ' + p2Acc.toFixed(1) + '%'),
      rows: posterRows,
      codeLine: duelPosterBanner,
      footer: LOC.appTitle + ' · ' + LOC.posterSearchCta
    });
    drShareBox.classList.add('is-hidden');
    btnDrShare.textContent = state.xhsShareAvailable ? LOC.shareCardBtn : LOC.duelShareBtn;
    if (btnDrComment) btnDrComment.textContent = LOC.commentPosterBtn;
    if (btnDrNote) btnDrNote.textContent = LOC.postDuelNoteBtn;
    if (btnDrSave) btnDrSave.textContent = LOC.saveDuelPosterBtn;
    SFX.playReveal('win');
    modalDuelReport.classList.remove('is-hidden');
  }

  // ==================== SOLO / ENDLESS RECEIPT MODAL ====================
  function openReportModal(opts) {
    opts = opts || {};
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
        if (!opts.dryRun) {
          if (state.runPerfectWords > 0) meta.perfectWords += state.runPerfectWords;
          // Allow PC physical keyboard runs to record bestSpeedX10 (bt_spd5 achievable on PC! UX-08)
          var spX10 = Math.round(speedCapped * 10);
          if (accRound >= 85 && spX10 > meta.bestSpeedX10) meta.bestSpeedX10 = spX10;
        }

        if (state.runType === 'endless') {
          var rawEndCaps = Math.min(300, state.endlessCleared * 18);
          var todayEnd = getLocalDayNum();
          if (!opts.dryRun) {
            if (meta.endlessCapDayNum !== todayEnd) {
              meta.endlessCapDayNum = todayEnd;
              meta.endlessCapsToday = 0;
            }
            var remEndCap = Math.max(0, 600 - (meta.endlessCapsToday || 0));
            earnedCaps = Math.min(rawEndCaps, remEndCap);
            meta.endlessCapsToday = (meta.endlessCapsToday || 0) + earnedCaps;
            if (earnedCaps === 0 && rawEndCaps > 0) rewardReason = 'endless_capped';
            if (state.endlessCleared > meta.bestEndless) {
              isNewEndlessPb = true;
              meta.bestEndless = state.endlessCleared;
            }
          } else {
            earnedCaps = rawEndCaps;
          }
        } else {
          var newStars = accRound >= 92 ? 3 : (accRound >= 78 ? 2 : 1);
          earnedCaps = 24 + Math.round(accRound * 0.35);
          if (state.runType === 'chapter' && !opts.dryRun) {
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
          } else if (state.runType === 'daily' && !opts.dryRun) {
            var todayNum = getLocalDayNum();
            if (meta.lastDailyDayNum !== todayNum) {
              var nextStreak = (meta.lastDailyDayNum === todayNum - 1) ? (meta.dailyStreak + 1) : 1;
              meta.dailyStreak = nextStreak;
              if (nextStreak > (meta.bestDailyStreak || 0)) meta.bestDailyStreak = nextStreak;
              meta.lastDailyDayNum = todayNum;
              meta.dailyWins += 1;
              // Repeatable 7-day daily streak bonus cycle (UX-05)
              var cycDay = ((nextStreak - 1) % 7) + 1;
              dailyBonus = 70 + cycDay * 15;
              chestBonus = nextStreak % 7 === 0 ? 420 : (nextStreak % 3 === 0 ? 180 : 0);
              earnedCaps += dailyBonus + chestBonus;
            }
          }
        }
        if (!opts.dryRun) meta.caps += earnedCaps;
      }

      // Allow PC physical keyboard runs to record local PB too (UX-08)
      var bestPb = state.mode === '26' ? meta.pb26 : meta.pb9;
      if (!opts.dryRun && state.runType !== 'endless' && passedFloor && accRound > bestPb) {
        isNewPb = true;
        bestPb = accRound;
        if (state.mode === '26') meta.pb26 = accRound;
        else meta.pb9 = accRound;
      }

      var prevBossScore = state.boss ? state.boss.score : 0;
      var swObjForNote = LAB.SWITCHES[meta.equippedSwitchIdx] || LAB.SWITCHES[0];
      var shortSwNote = swObjForNote.name.replace(/^\d+\s*/, '');
      var shortModeNote = state.mode === '9' ? LOC.mode9Short : LOC.mode26Short;
      var runScoreNote = LOC.scoreNoteFmt(shortModeNote, accRound.toFixed(1), speedTxt, shortSwNote);

      if (state.boss && !state.usedPhysicalKbd && passedFloor && state.runType !== 'endless') {
        if (lbScore > state.boss.score) {
          beatBoss = true;
          if (!opts.dryRun) {
            state.boss.score = lbScore;
            state.boss.nickname = LOC.myNewBossName;
            state.boss.scoreNote = runScoreNote;
          }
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
      if (!opts.dryRun) {
        saveMeta();
        syncMetaHud();

        if (B.syncSharedPass && passedFloor) {
          B.syncSharedPass('20261226-blind-typing', Math.round(accRound));
        }

        // Weekly leaderboard: 5-word runs OR Endless >= 5 words cleared (UX-11)
        var canSubmitLb = state.xhsRankAvailable && !state.usedPhysicalKbd && passedFloor && (
          (state.runType !== 'endless' && accRound >= 60) ||
          (state.runType === 'endless' && state.endlessCleared >= 5)
        );
        if (canSubmitLb) {
          var submitVal = state.runType === 'endless'
            ? Math.min(999999, lbScore + state.endlessCleared * 350) : lbScore;
          B.submitScore(1, submitVal, runScoreNote).then(function (res) {
            if (res && res.hidden) {
              state.xhsRankAvailable = false;
              btnRcRank.classList.add('is-hidden');
            }
          });
        }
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

    var modeName = state.mode === '9' ? LOC.mode9Full : LOC.mode26Full;
    var utcInfo = getDailyDateParts();
    var wpmVal = Math.round(speedCapped * 12);
    var stageLabel = '';
    if (state.runType === 'chapter') {
      for (var ci = 0; ci < LAB.CHAPTERS.length; ci++) {
        if (LAB.CHAPTERS[ci].id === state.chapterId) { stageLabel = LAB.CHAPTERS[ci].name; break; }
      }
    } else if (state.runType === 'weak_drill') {
      stageLabel = LOC.weakDrillTitle;
    } else if (state.runType === 'endless') {
      stageLabel = LOC.endlessBtn;
    }
    var offlineBanner = LOC.offlinePosterChallengeFmt(utcInfo.label, wpmVal, stageLabel);
    state.lastShareText = LOC.shareFmt(modeName, accRound.toFixed(1), stampObj.rank + ' ' + stampObj.label, worst.word, worst.typed, isFlawless)
      + (' · ' + (stageLabel || (LOC.dailyGlobalChip + ' ' + utcInfo.shortLabel)));
    state.lastChallengeTitle = LOC.challengeTitleFmt ? LOC.challengeTitleFmt(accRound.toFixed(1), isFlawless) : LOC.appTitle.slice(0, 20);
    state.lastReceiptSnapshot = { mode: state.mode, acc: accRound, wpm: wpmVal, rank: stampObj.rank, speed: speedTxt, worst: worst.word };
    var soloPosterRows = [];
    for (var sp = 0; sp < state.history.length; sp++) {
      var sh = state.history[sp];
      soloPosterRows.push({ left: sh.word, right: sh.typed + '  ' + sh.acc + '%' });
    }
    drawReceiptPoster({
      posterMode: state.mode === '9' ? 'solo9' : 'solo26',
      series: LOC.seriesLabel,
      title: rcTitle.textContent,
      sub: rcSub.textContent,
      heroLeft: accRound.toFixed(1) + '%',
      heroRight: stampObj.rank + ' ' + stampObj.label,
      highlight: isFlawless ? LOC.worstFlawlessText : LOC.worstBlunderFmt(worst.word, worst.typed, worst.acc),
      flawless: isFlawless,
      rows: soloPosterRows,
      codeLine: offlineBanner,
      footer: modeName + ' · ' + speedTxt + LOC.ksLongUnit + ' · ' + getThemeObj(meta.equippedTheme).name
    });
    renderDesktopStudioPanel();
    btnRcShare.textContent = state.xhsShareAvailable
      ? LOC.shareCardBtn
      : (isFlawless ? LOC.sharePerfBtn : (accRound >= 88 ? LOC.shareHighBtn : LOC.shareBtn));
    if (btnRcComment) btnRcComment.textContent = LOC.commentPosterBtn;
    if (btnRcNote) btnRcNote.textContent = LOC.postNoteBtn;
    if (btnRcSave) btnRcSave.textContent = LOC.savePosterBtn;
    btnRcRank.textContent = LOC.rankBtn;
    btnRcReward.textContent = LOC.rewardBtn;
    btnRcFlip.textContent = LOC.flipModeReplay(state.mode === '26');
    modalReport.classList.remove('is-hidden');
  }

  // ==================== 4-TAB CUSTOM KEYCAP LAB MODAL (CHAPTERS / GEAR+PRESTIGE / SUPPLY / BOUNTIES) ====================
  function renderLabModal() {
    var st = getTotalStars();
    var chDone = getChaptersClearedCount(null);
    labSub.textContent = LOC.rankPillFmt(getRankName(), st, LAB.MAX_STARS) + ' · ' + LOC.capsFmt(meta.caps);
    tabLabChapters.textContent = LOC.labTabs.chapters;
    tabLabGear.textContent = LOC.labTabs.gear;
    if (tabLabSupply && tabLabSupply.childNodes[0]) tabLabSupply.childNodes[0].nodeValue = LOC.labTabs.supply;
    if (tabLabBounties.childNodes[0]) tabLabBounties.childNodes[0].nodeValue = LOC.labTabs.bounties;
    tabLabChapters.classList.toggle('is-active', state.labTab === 'chapters');
    tabLabGear.classList.toggle('is-active', state.labTab === 'gear');
    if (tabLabSupply) tabLabSupply.classList.toggle('is-active', state.labTab === 'supply');
    tabLabBounties.classList.toggle('is-active', state.labTab === 'bounties');
    syncMetaHud();

    var isCh = state.labTab === 'chapters';
    var isGear = state.labTab === 'gear';
    var isSupply = state.labTab === 'supply';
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
      // Hide 26-key heatmap when viewing 9-key chapters (UX-12)
      if (state.labModeView === '26') {
        labList.appendChild(buildHeatmapEl(true));
      }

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
          inf.appendChild(mkEl('div', 'lab-row-desc', ch.tag + ' · 30' + LOC.wordsUnit + (rec ? (' · ' + rec.bestAcc.toFixed(1) + '%') : '')));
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
      var gPr = mkEl('button', 'lab-mode-btn' + (state.labGearSub === 'prestige' ? ' is-active' : ''), LOC.labGearPrestigeTab);
      gPr.type = 'button';
      gPr.addEventListener('click', function () { state.labGearSub = 'prestige'; renderLabModal(); });
      labModeRow.appendChild(gTh); labModeRow.appendChild(gSw); labModeRow.appendChild(gPr);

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
      } else if (state.labGearSub === 'prestige') {
        labList.appendChild(mkEl('div', 'lab-sec-title', LOC.labSecPrestige));
        var prList = LAB.PRESTIGE || [];
        for (var pri = 0; pri < prList.length; pri++) {
          (function (pr) {
            var owned = !!(meta.unlockedPrestige && meta.unlockedPrestige[pr.id]);
            var canBuy = !owned && meta.caps >= pr.cost;
            var row = mkEl('div', 'lab-row' + (owned ? ' is-active' : ''));
            var inf = mkEl('div', 'lab-row-info');
            inf.appendChild(mkEl('div', 'lab-row-name', pr.name));
            inf.appendChild(mkEl('div', 'lab-row-desc', pr.desc));
            var lbl = owned ? LOC.labOwned : LOC.labUnlockFmt(pr.cost);
            var btn = mkEl('button', 'lab-action-btn' + (owned ? ' is-done' : (canBuy ? ' is-ready' : '')), lbl);
            btn.type = 'button';
            btn.disabled = owned || !canBuy;
            btn.addEventListener('click', function () {
              if (meta.caps < pr.cost) { showLabToast(LOC.labLackCaps); return; }
              meta.caps -= pr.cost;
              if (!meta.unlockedPrestige) meta.unlockedPrestige = {};
              meta.unlockedPrestige[pr.id] = true;
              applyPrestigeVisuals();
              saveMeta();
              SFX.playReveal('perfect');
              renderLabModal();
            });
            row.appendChild(inf); row.appendChild(btn);
            labList.appendChild(row);
          })(prList[pri]);
        }
      } else {
        // Plate Material Selector (3 Plates x 12 Switches = 36 Acoustic Combos; NEVER auto-unmutes! CB-08)
        labList.appendChild(mkEl('div', 'lab-sec-title', LOC.labSecPlates));
        var plateRow = mkEl('div', 'plate-row');
        for (var pi = 0; pi < LAB.PLATES.length; pi++) {
          (function (pl) {
            var pBtn = mkEl('button', 'plate-btn' + ((meta.equippedPlate || 'fr4') === pl.id ? ' is-active' : ''), pl.name);
            pBtn.type = 'button';
            pBtn.addEventListener('click', function () {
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
            var supporterBonusSw = !!(state.supporterAura && (sw.id === '09' || sw.id === '10'));
            var owned = !!meta.unlockedSwitches[sw.id] || supporterBonusSw;
            var eq = meta.equippedSwitchIdx === idx;
            var canBuy = !owned && meta.caps >= sw.cost;
            var row = mkEl('div', 'lab-row' + (eq ? ' is-active' : ''));
            var inf = mkEl('div', 'lab-row-info');
            inf.appendChild(mkEl('div', 'lab-row-name', sw.name + (supporterBonusSw && !meta.unlockedSwitches[sw.id] ? (' · ' + LOC.supporterAuraTag) : '')));
            inf.appendChild(mkEl('div', 'lab-row-desc', sw.desc));
            var lbl = eq ? LOC.labOwned : (owned ? LOC.labEquip : LOC.labUnlockFmt(sw.cost));
            var btn = mkEl('button', 'lab-action-btn' + (eq ? ' is-done' : (owned || canBuy ? ' is-ready' : '')), lbl);
            btn.type = 'button';
            btn.disabled = eq || (!owned && !canBuy);
            btn.addEventListener('click', function () {
              if (!owned) {
                if (meta.caps < sw.cost) { showLabToast(LOC.labLackCaps); return; }
                meta.caps -= sw.cost;
                meta.unlockedSwitches[sw.id] = true;
              }
              meta.equippedSwitchIdx = idx;
              state.sandboxPreviewSwitchIdx = -1;
              if (!supporterBonusSw || meta.unlockedSwitches[sw.id]) saveMeta();
              syncSwitchUI();
              SFX.previewSwitch(idx);
              if (state.runType === 'sandbox') renderPrompt(-1);
              renderLabModal();
            });
            var btnPair = mkEl('div', 'lab-btn-pair');
            var audBtn = mkEl('button', 'lab-audition-btn', LOC.hearBtn);
            audBtn.type = 'button';
            audBtn.addEventListener('click', function () {
              // Explicit Audition button unmutes so user can hear switch! (CB-08)
              if (SFX.isMuted()) { SFX.setMuted(false); meta.muted = false; saveMeta(); syncMuteUI(); }
              SFX.previewSwitch(idx);
            });
            btnPair.appendChild(audBtn);
            btnPair.appendChild(btn);
            row.appendChild(inf); row.appendChild(btnPair);
            labList.appendChild(row);
          })(si, LAB.SWITCHES[si]);
        }
      }
    } else if (isSupply) {
      ensureSupplyDayFresh();
      var todaySup = getLocalDayNum();
      var checkedToday = meta.lastCheckInDayNum === todaySup;
      var curStep = (meta.checkInCount || 0) % 7;

      // Peek Tickets Section
      labList.appendChild(mkEl('div', 'lab-sec-title', LOC.supplyPeekTitle));
      var pkCard = mkEl('div', 'supply-peek-card');
      var pkInf = mkEl('div', 'lab-row-info');
      pkInf.appendChild(mkEl('div', 'lab-row-name', LOC.supplyPeekCountFmt(meta.peekTickets || 0)));
      pkInf.appendChild(mkEl('div', 'lab-row-desc', LOC.peekBtnAria));
      var pkBuyBtn = mkEl('button', 'lab-action-btn' + (meta.caps >= 60 ? ' is-ready' : ''), LOC.supplyPeekBuyFmt(60));
      pkBuyBtn.type = 'button';
      pkBuyBtn.disabled = meta.caps < 60;
      pkBuyBtn.addEventListener('click', function () {
        if (meta.caps < 60) { showLabToast(LOC.labLackCaps); return; }
        meta.caps -= 60;
        meta.peekTickets = Math.min(999, (meta.peekTickets || 0) + 1);
        saveMeta();
        SFX.playReveal('good');
        showLabToast(LOC.supplyPeekBoughtToast);
        renderLabModal();
      });
      pkCard.appendChild(pkInf); pkCard.appendChild(pkBuyBtn);
      labList.appendChild(pkCard);

      // 7-Day Check-In Calendar
      labList.appendChild(mkEl('div', 'lab-sec-title', LOC.supplyCheckInTitle));
      var calGrid = mkEl('div', 'supply-checkin-grid');
      var ciDays = LOC.supplyCheckInDays || [];
      for (var dIdx = 0; dIdx < ciDays.length; dIdx++) {
        (function (idx, item) {
          var isPast = checkedToday ? (idx < (curStep === 0 ? 7 : curStep)) : (idx < curStep);
          var isClaimable = !checkedToday && idx === curStep;
          var cell = mkEl('div', 'checkin-cell' + (idx === 6 ? ' is-day7' : '') + (isPast ? ' is-done' : '') + (isClaimable ? ' is-today' : ''));
          cell.appendChild(mkEl('div', 'checkin-day', LOC.supplyDayFmt(item.day)));
          cell.appendChild(mkEl('div', 'checkin-reward', '+' + item.caps + (item.peeks > 0 ? (' · ◎×' + item.peeks) : '')));
          cell.appendChild(mkEl('div', 'checkin-tag', isPast ? LOC.supplyCheckedBtn : (isClaimable ? LOC.supplyClaimBtn : '')));
          if (isClaimable) {
            cell.addEventListener('click', function () {
              meta.lastCheckInDayNum = todaySup;
              meta.checkInCount = (meta.checkInCount || 0) + 1;
              meta.caps += item.caps;
              if (item.peeks > 0) meta.peekTickets = Math.min(999, (meta.peekTickets || 0) + item.peeks);
              saveMeta();
              SFX.playReveal('perfect');
              showLabToast(LOC.supplyClaimedToastFmt(item.caps, item.peeks));
              renderLabModal();
            });
          }
          calGrid.appendChild(cell);
        })(dIdx, ciDays[dIdx]);
      }
      labList.appendChild(calGrid);

      // 3-Tier Daily Supply Chests
      labList.appendChild(mkEl('div', 'lab-sec-title', LOC.supplyChestsTitle));
      var chests = LOC.supplyChests || [];
      for (var chi = 0; chi < chests.length; chi++) {
        (function (ch) {
          var claimed = !!(meta.claimedChestsToday && meta.claimedChestsToday[ch.id]);
          var prog = Math.min(ch.target, meta.wordsToday || 0);
          var ready = !claimed && prog >= ch.target;
          var row = mkEl('div', 'lab-row' + (ready ? ' is-active' : ''));
          var inf = mkEl('div', 'lab-row-info');
          inf.appendChild(mkEl('div', 'lab-row-name', ch.name));
          inf.appendChild(mkEl('div', 'lab-row-desc', ch.desc + ' (+' + ch.caps + ' · ◎×' + ch.peeks + ')'));
          inf.appendChild(mkEl('div', 'lab-row-prog', LOC.supplyChestProgressFmt(prog, ch.target)));
          var lbl = claimed ? LOC.supplyChestClaimed : (ready ? LOC.supplyClaimBtn : (prog + '/' + ch.target));
          var btn = mkEl('button', 'lab-action-btn' + (ready ? ' is-ready' : (claimed ? ' is-done' : '')), lbl);
          btn.type = 'button';
          btn.disabled = !ready;
          if (ready) {
            btn.addEventListener('click', function () {
              if (!meta.claimedChestsToday) meta.claimedChestsToday = {};
              meta.claimedChestsToday[ch.id] = true;
              meta.caps += ch.caps;
              meta.peekTickets = Math.min(999, (meta.peekTickets || 0) + ch.peeks);
              saveMeta();
              SFX.playReveal('perfect');
              showLabToast(LOC.supplyClaimedToastFmt(ch.caps, ch.peeks));
              renderLabModal();
            });
          }
          row.appendChild(inf); row.appendChild(btn);
          labList.appendChild(row);
        })(chests[chi]);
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
      || !modalDuelReport.classList.contains('is-hidden')
      || (posterPreviewMask && !posterPreviewMask.classList.contains('is-hidden'))
      || (modalOnline && !modalOnline.classList.contains('is-hidden'));
  }

  function selectReadonlyBox(el, txt) {
    if (!el) return;
    el.textContent = String(txt || '');
    el.classList.remove('is-hidden');
    try {
      el.focus();
      if (global.getSelection && document.createRange) {
        var r = document.createRange();
        r.selectNodeContents(el);
        var sel = global.getSelection();
        sel.removeAllRanges();
        sel.addRange(r);
      }
    } catch (e) {}
  }

  function showManualShareBox() {
    selectReadonlyBox(shareBox, state.lastShareText);
    btnRcShare.textContent = LOC.copiedBtn;
  }

  function handleSavePosterAction(img, btnEl) {
    if (B.isXhsContainer && B.isXhsContainer() && B.savePosterToAlbum) {
      B.savePosterToAlbum(img).then(function (r) {
        if (r && r.ok) {
          if (btnEl) btnEl.textContent = LOC.savePosterDone;
          showToast(LOC.savePosterDone);
        } else if (r && r.dataUrl) {
          openPosterPreviewModal(r.dataUrl);
        } else {
          showToast(LOC.savePosterError);
        }
      });
      return;
    }
    if (state.xhsShareAvailable && B.shareImagePoster) {
      B.shareImagePoster(img).then(function (r) {
        if (r && r.ok) {
          if (btnEl) btnEl.textContent = LOC.savePosterDone;
          showToast(LOC.savePosterDone);
        } else {
          openPosterPreviewModal(img);
        }
      });
      return;
    }
    openPosterPreviewModal(img);
  }

  function toggleMuteAndSave() {
    SFX.setMuted(!SFX.isMuted());
    meta.muted = SFX.isMuted();
    saveMeta();
    syncMuteUI();
  }

  // Event Bindings
  btnDaily.addEventListener('click', function () {
    confirmLeaveActiveRun('btn_daily', function () {
      startDailyRun();
      SFX.playKey(0.5, true);
      showToast(LOC.dailyToast);
    });
  });
  if (uiDailyHook) {
    var onDailyHookActivate = function () {
      confirmLeaveActiveRun('daily_hook', function () {
        var today = getLocalDayNum();
        if (meta.lastDailyDayNum !== today) {
          startDailyRun();
          SFX.playKey(0.5, true);
          showToast(LOC.dailyToast);
        } else {
          openLabModal('supply');
        }
      });
    };
    uiDailyHook.addEventListener('click', onDailyHookActivate);
    uiDailyHook.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); onDailyHookActivate(); }
    });
  }
  btnMute.addEventListener('click', toggleMuteAndSave);
  if (btnLandMute) btnLandMute.addEventListener('click', toggleMuteAndSave);
  if (btnLandDuel) btnLandDuel.addEventListener('click', function () { confirmLeaveActiveRun('land_duel', openDuelPicker); });
  if (btnDuelMute) btnDuelMute.addEventListener('click', toggleMuteAndSave);
  btnLab.addEventListener('click', function () {
    confirmLeaveActiveRun('btn_lab', function () {
      var targetTab = countClaimableSupply() > 0 ? 'supply' : (countClaimableBounties() > 0 ? 'bounties' : 'chapters');
      openLabModal(targetTab);
    });
  });
  btnSound.addEventListener('click', function () {
    confirmLeaveActiveRun('btn_sound', function () {
      state.labGearSub = 'switches';
      openLabModal('gear');
    });
  });
  btnLabClose.addEventListener('click', function () { modalLab.classList.add('is-hidden'); });
  tabLabChapters.addEventListener('click', function () { state.labTab = 'chapters'; renderLabModal(); });
  tabLabGear.addEventListener('click', function () { state.labTab = 'gear'; renderLabModal(); });
  if (tabLabSupply) tabLabSupply.addEventListener('click', function () { state.labTab = 'supply'; renderLabModal(); });
  tabLabBounties.addEventListener('click', function () { state.labTab = 'bounties'; renderLabModal(); });
  bindFastTap(btnModeTop, function () { toggleKeyboardMode(false); });
  bindDuelTouchBtn(btnNineBksp, function () {
    if (isModalOpen() || duelSplit.active || (state.revealed && state.runType !== 'sandbox')) return;
    btnNineBksp.classList.add('is-pressed');
    if (SFX.playKeyDown) SFX.playKeyDown(0.9, true, state.combo);
    else SFX.playKey(0.9, true);
    B.haptic('light');
    handleKeyPress('BKSP', 0.9, true, false, true);
  }, function () {
    if (!btnNineBksp.classList.contains('is-pressed')) return;
    btnNineBksp.classList.remove('is-pressed');
    if (SFX.playKeyUp) SFX.playKeyUp(0.9, true, 45);
  });

  btnDuelPickClose.addEventListener('click', function () { modalDuelPick.classList.add('is-hidden'); });
  bindFastTap(btnDuelExit, function () { startDailyRun(); });
  bindFastTap(btnDuelNext, function () { advanceDuelSplitRound(); });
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

  bindFastTap(btnHandoffGo, function () {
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

  bindFastTap(btnDrSolo, function () { startDailyRun(); });
  bindFastTap(btnDrRematch, function () {
    modalDuelReport.classList.add('is-hidden');
    if (state.lastDuelKind === 'online_room') {
      var a = getArena();
      if (a && onlineState.roomCode) {
        // Show rematch waiting state inside #modal-online with 5s auto-fallback to quickMatch (BLIND-SPOT-03)
        if (modalOnline) modalOnline.classList.remove('is-hidden');
        if (olStatusBox) olStatusBox.classList.remove('is-hidden');
        if (olRoomCodeEl) olRoomCodeEl.textContent = onlineState.roomCode;
        if (olInviteBox) olInviteBox.classList.add('is-hidden');
        if (btnOlShare) btnOlShare.classList.add('is-hidden');
        onlineState.rematchCountdown = 5;
        if (olStatusText) olStatusText.textContent = LOC.onlineRematchWaitingFmt(onlineState.rematchCountdown);
        a.requestRematch();
        showToast(LOC.rematchRequestedToast);
        if (onlineState.rematchTimer) clearInterval(onlineState.rematchTimer);
        onlineState.rematchTimer = setInterval(function () {
          onlineState.rematchCountdown -= 1;
          if (onlineState.rematchCountdown <= 0) {
            clearInterval(onlineState.rematchTimer);
            onlineState.rematchTimer = null;
            if (!onlineState.active && modalOnline && !modalOnline.classList.contains('is-hidden')) {
              if (olStatusText) olStatusText.textContent = LOC.onlineRematchFallback;
              showToast(LOC.onlineRematchFallback);
              a.leave();
              a.quickMatch(ARENA_GAME_ID, makeOnlineHandlers(''));
            }
          } else if (olStatusText) {
            olStatusText.textContent = LOC.onlineRematchWaitingFmt(onlineState.rematchCountdown);
          }
        }, 1000);
      } else openOnlineModal();
    } else if (state.lastDuelKind === 'online_bot') {
      var nicks = LOC.onlineBotNicks || ['Pro'];
      startOnlineRaceSession(Math.floor(Math.random() * 64000) + 100, nicks[Math.floor(Math.random() * nicks.length)], true, '');
    } else if (state.lastDuelKind === 'split') startDuelSplit();
    else if (state.lastDuelKind === 'relay9') startDuelRelay('9');
    else startDuelRelay('26');
  });
  if (btnDrComment) {
    btnDrComment.addEventListener('click', function () {
      var img = getReceiptPosterDataUrl();
      B.postCommentWithImage(img, state.duelReceiptSnapshot).then(function (r) {
        if (r && r.ok) showToast(r.routed === false && r.savedToAlbum ? LOC.savePosterDone : LOC.commentPosterDone);
        else openPosterPreviewModal(img);
      });
    });
  }
  if (btnDrNote) {
    btnDrNote.addEventListener('click', function () {
      var img = getReceiptPosterDataUrl();
      var title = String(state.duelChallengeTitle || LOC.duelReceiptTitle).slice(0, 20);
      B.postChallengeNote(title, state.duelShareText, img).then(function (r) {
        if (r && r.ok) showToast(LOC.postNoteDone);
        else openPosterPreviewModal(img);
      });
    });
  }
  if (btnDrSave) {
    btnDrSave.addEventListener('click', function () {
      handleSavePosterAction(getReceiptPosterDataUrl(), btnDrSave);
    });
  }
  btnDrShare.addEventListener('click', function () {
    if (state.xhsShareAvailable) {
      var shareFn = B.shareImagePoster ? B.shareImagePoster(getReceiptPosterDataUrl()) : B.triggerNativeShare(LOC.duelReceiptTitle, state.duelShareText);
      shareFn.then(function (r) {
        if (r && r.ok) btnDrShare.textContent = LOC.sharedNativeDone || LOC.copiedBtn;
        else {
          selectReadonlyBox(drShareBox, state.duelShareText);
          btnDrShare.textContent = LOC.copiedBtn;
        }
      });
      return;
    }
    selectReadonlyBox(drShareBox, state.duelShareText);
    btnDrShare.textContent = LOC.copiedBtn;
  });

  // Online Modal, Emotes & Challenge Code Keypad Bindings
  function closeOnlineModalAndLeave() {
    if (onlineState.rematchTimer) { clearInterval(onlineState.rematchTimer); onlineState.rematchTimer = null; }
    if (modalOnline) modalOnline.classList.add('is-hidden');
    if (!onlineState.active) {
      var a = getArena();
      if (a) a.leave();
    }
  }
  if (btnOlClose) btnOlClose.addEventListener('click', closeOnlineModalAndLeave);
  if (olMode26) olMode26.addEventListener('click', function () { onlineState.mode = '26'; syncOnlineModalUI(); SFX.playKey(0.4, false); });
  if (olMode9) olMode9.addEventListener('click', function () { onlineState.mode = '9'; syncOnlineModalUI(); SFX.playKey(0.6, false); });
  if (btnOlQuick) btnOlQuick.addEventListener('click', function () {
    var a = getArena();
    if (!a) { startDailyRun(); return; }
    if (olStatusBox) olStatusBox.classList.remove('is-hidden');
    if (olRoomCodeEl) olRoomCodeEl.textContent = '···';
    if (olStatusText) olStatusText.textContent = LOC.onlineMatching;
    if (olInviteBox) olInviteBox.classList.add('is-hidden');
    if (btnOlShare) btnOlShare.classList.add('is-hidden');
    a.quickMatch(ARENA_GAME_ID, makeOnlineHandlers(''));
  });
  if (btnOlCreate) btnOlCreate.addEventListener('click', function () {
    var a = getArena();
    if (!a) { startDailyRun(); return; }
    var code = a.createRoom(ARENA_GAME_ID, makeOnlineHandlers(''));
    onlineState.roomCode = code;
    if (olStatusBox) olStatusBox.classList.remove('is-hidden');
    if (olRoomCodeEl) olRoomCodeEl.textContent = code;
    if (olStatusText) olStatusText.textContent = LOC.onlineRoomWaiting;
  });
  if (btnOlShare) btnOlShare.addEventListener('click', function () {
    selectReadonlyBox(olInviteBox, onlineState.inviteText || onlineState.roomCode);
    var roomPoster = drawRoomInvitePoster(onlineState.roomCode || '----', onlineState.mode === '9' ? LOC.mode9Full : LOC.mode26Full);
    if (state.xhsShareAvailable) {
      if (B.shareImagePoster && roomPoster) {
        B.shareImagePoster(roomPoster);
      } else if (B.triggerNativeShare) {
        B.triggerNativeShare(LOC.appTitle, onlineState.inviteText || onlineState.roomCode);
      }
    }
  });
  if (btnOlJoinClear) bindFastTap(btnOlJoinClear, function () { onlineState.joinBuf = ''; syncOnlineModalUI(); });
  if (btnOlJoinBksp) bindFastTap(btnOlJoinBksp, function () { onlineState.joinBuf = onlineState.joinBuf.slice(0, -1); syncOnlineModalUI(); });
  if (btnOlJoinGo) bindFastTap(btnOlJoinGo, function () {
    if (onlineState.joinBuf.length < 4) return;
    var a = getArena();
    if (!a) return;
    if (olStatusBox) olStatusBox.classList.remove('is-hidden');
    if (olRoomCodeEl) olRoomCodeEl.textContent = onlineState.joinBuf;
    if (olStatusText) olStatusText.textContent = LOC.onlineRoomJoining;
    a.joinRoom(ARENA_GAME_ID, onlineState.joinBuf, makeOnlineHandlers(onlineState.joinBuf));
  });
  if (btnOlSkillAttack) bindFastTap(btnOlSkillAttack, castOnlineBlackout);
  if (btnOlSkillShield) bindFastTap(btnOlSkillShield, castOnlineShield);
  if (uiOnlineEmotes) {
    bindFastTap(uiOnlineEmotes, function (ev) {
      var btn = findClosestTargetEl(ev && ev.target, 'ol-em-btn');
      var emId = btn ? btn.getAttribute('data-emote') : '';
      if (!emId || !onlineState.active) return;
      SFX.playKey(0.7, false);
      var a = getArena();
      if (!onlineState.isBot && a) a.sendEmote(emId);
      var map = LOC.onlineEmotes || {};
      flashOnlineAlert((LOC.onlineYou + LOC.sepColon + (map[emId] || emId)), true, 1600);
    });
  }
  bindFastTap(btnLeftAction, function () {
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
      } else if (state.runType === 'duel_relay' || state.runType === 'online_race') {
        startDailyRun();
      } else {
        toggleKeyboardMode();
      }
    } else { skipOrRetryWord(); SFX.playKey(0.2, false); }
  });

  bindFastTap(btnRightAction, function () {
    if (state.runType === 'sandbox') {
      cycleUnlockedSwitch();
      return;
    }
    if (state.revealed) {
      lastAdvanceMs = Date.now();
      nextWordOrReport();
      SFX.playKey(0.7, true);
    } else if (Date.now() - lastAdvanceMs < 260) {
      return;
    } else if (state.runType === 'duel_relay' || state.runType === 'online_race') {
      startDailyRun();
    } else {
      openDuelPicker();
    }
  });

  bindFastTap(btnRcReplay, function () {
    if (state.runType === 'endless') startEndlessRun();
    else if (state.runType === 'weak_drill') startWeakKeyDrill();
    else if (state.runType === 'chapter') startChapterRun(state.chapterId);
    else startDailyRun();
  });
  bindFastTap(btnRcFlip, function () { toggleKeyboardMode(true); });
  btnRcLab.addEventListener('click', function () {
    modalReport.classList.add('is-hidden');
    openLabModal(countClaimableBounties() > 0 ? 'bounties' : 'gear');
  });
  if (btnRcComment) {
    btnRcComment.addEventListener('click', function () {
      var img = getReceiptPosterDataUrl();
      B.postCommentWithImage(img, state.lastReceiptSnapshot).then(function (r) {
        if (r && r.ok) showToast(r.routed === false && r.savedToAlbum ? LOC.savePosterDone : LOC.commentPosterDone);
        else openPosterPreviewModal(img);
      });
    });
  }
  if (btnRcNote) {
    btnRcNote.addEventListener('click', function () {
      var img = getReceiptPosterDataUrl();
      var title = String(state.lastChallengeTitle || LOC.appTitle).slice(0, 20);
      B.postChallengeNote(title, state.lastShareText, img).then(function (r) {
        if (r && r.ok) showToast(LOC.postNoteDone);
        else openPosterPreviewModal(img);
      });
    });
  }
  if (btnRcSave) {
    btnRcSave.addEventListener('click', function () {
      handleSavePosterAction(getReceiptPosterDataUrl(), btnRcSave);
    });
  }
  btnRcShare.addEventListener('click', function () {
    if (state.xhsShareAvailable) {
      var shareFn = B.shareImagePoster ? B.shareImagePoster(getReceiptPosterDataUrl()) : B.triggerNativeShare(LOC.appTitle, state.lastShareText);
      shareFn.then(function (r) {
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

  function resolvePhysicalKey(ev) {
    var k = ev && ev.key ? ev.key : '';
    var c = ev && ev.code ? ev.code : '';
    if (k === 'Escape' || c === 'Escape') return 'Escape';
    if (k === 'Tab' || c === 'Tab') return 'Tab';
    if (k === 'Backspace' || c === 'Backspace') return 'Backspace';
    if (k === 'Enter' || c === 'Enter' || c === 'NumpadEnter') return 'Enter';
    if (k === ' ' || c === 'Space') return ' ';
    if (/^Key[A-Z]$/.test(c)) return c.charAt(3);
    if (/^Digit[1-9]$/.test(c)) return c.charAt(5);
    if (/^Numpad[1-9]$/.test(c)) return c.charAt(6);
    if (k && k.length === 1) {
      var up = k.toUpperCase();
      if ((up >= 'A' && up <= 'Z') || (k >= '1' && k <= '9')) return up;
    }
    return '';
  }

  // Hardware Keyboard Support with Split Key-Down / Key-Up Physics & IME e.code Fallback
  global.addEventListener('keydown', function (ev) {
    if (ev.metaKey || ev.ctrlKey || ev.altKey || ev.repeat) return;
    if (duelSplit.active) return;
    var k = resolvePhysicalKey(ev);
    if (isModalOpen()) {
      if (k === 'Escape') {
        modalLab.classList.add('is-hidden');
        modalRank.classList.add('is-hidden');
        modalDuelPick.classList.add('is-hidden');
        modalReport.classList.add('is-hidden');
        modalDuelReport.classList.add('is-hidden');
        if (posterPreviewMask) posterPreviewMask.classList.add('is-hidden');
        if (modalOnline && !modalOnline.classList.contains('is-hidden')) {
          closeOnlineModalAndLeave();
        }
      } else if (k === 'Enter') {
        if (!modalReport.classList.contains('is-hidden') && btnRcReplay) {
          ev.preventDefault();
          btnRcReplay.click();
        } else if (!modalDuelReport.classList.contains('is-hidden') && btnDrRematch) {
          ev.preventDefault();
          btnDrRematch.click();
        }
      }
      return;
    }
    if (k === 'Tab' && state.runType === 'online_race' && onlineState.active) {
      ev.preventDefault();
      var nowTab = Date.now();
      if (onlineState.myBlackoutUntil > nowTab && onlineState.myEnergy >= 50) castOnlineShield();
      else if (onlineState.myEnergy >= 100) castOnlineBlackout();
      else if (onlineState.myEnergy >= 50 && !(onlineState.myShieldUntil > nowTab)) castOnlineShield();
      else castOnlineBlackout();
      return;
    }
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
    if (state.mode === '26' && k && k.length === 1 && k >= 'A' && k <= 'Z') {
      ev.preventDefault();
      var pos = QWERTY_POS[k];
      var cn = pos ? pos.c / 9 : 0.5;
      if (keyElMap[k]) keyElMap[k].classList.add('is-pressed');
      keyDownTsMap[k] = Date.now();
      if (SFX.playKeyDown) SFX.playKeyDown(cn, false, state.combo);
      handleKeyPress(k, cn, false, true, true);
    } else if (state.mode === '9' && k && k.length === 1 && k >= '1' && k <= '9') {
      ev.preventDefault();
      var npos = NINE_POS[k];
      var ncn = npos ? npos.c / 2 : 0.5;
      if (keyElMap[k]) keyElMap[k].classList.add('is-pressed');
      keyDownTsMap[k] = Date.now();
      if (SFX.playKeyDown) SFX.playKeyDown(ncn, false, state.combo);
      handleKeyPress(k, ncn, false, true, true);
    }
  });

  global.addEventListener('keyup', function (ev) {
    if (duelSplit.active) return;
    var k = resolvePhysicalKey(ev);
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
      if (ev.target && ev.target.classList && (ev.target.classList.contains('share-box') || ev.target.classList.contains('rc-code-val') || ev.target.classList.contains('ol-room-big') || ev.target.classList.contains('poster-preview-img'))) return;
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
  global.addEventListener('pagehide', function () { releaseAllPressed(); clearWordModTimers(); clearDuelTimers(); stopOnlineRace(true); saveMeta(); if (SFX && SFX.suspend) SFX.suspend(); });

  function syncHubBarClass() {
    if (document.querySelector && document.querySelector('.yumo-hub-bar')) {
      document.body.classList.add('has-yumo-hub-bar');
    }
  }
  syncHubBarClass();
  setTimeout(syncHubBarClass, 120);
  setTimeout(syncHubBarClass, 600);

  if ((B.isFeedRail && B.isFeedRail()) || getQueryParam('safe') === 'dy' || getQueryParam('feed_safe') === '1') document.body.classList.add('feed-rail-safe');
  if (B.setSharePosterProvider) B.setSharePosterProvider(getReceiptPosterDataUrl);

  // Gate XHS comment/note buttons cleanly via B.isCommentReady?.() / B.isNoteReady?.() (DP-19)
  (function initXhsSocialButtons() {
    var applyReady = function (fn, els) {
      var res = null;
      if (typeof fn === 'function') {
        try { res = fn(); } catch (e) { res = false; }
      } else {
        res = !!(B.isXhsContainer && B.isXhsContainer());
      }
      var showIfOk = function (ok) {
        if (!ok) return;
        for (var i = 0; i < els.length; i++) if (els[i]) els[i].classList.remove('is-hidden');
      };
      if (res && typeof res.then === 'function') res.then(showIfOk).catch(function () {});
      else showIfOk(!!res);
    };
    applyReady(B.isCommentReady, [btnRcComment, btnDrComment]);
    applyReady(B.isNoteReady, [btnRcNote, btnDrNote]);
  })();

  // Exponential-backoff retry for XHS transient cloud load errors (e.g. 2002) without flipping cloudSyncReady (CB-05)
  if (B.loadCloudState) {
    var cloudRetryDelays = [1500, 3500, 7500];
    var attemptCloudLoad = function (attempt) {
      B.loadCloudState(CLOUD_COLLECTION, CLOUD_KEY).then(function (res) {
        if (res && res.ok) {
          cloudSyncReady = true;
          if (res.data && mergeCloudMeta(res.data)) {
            applyPrestigeVisuals();
            syncMetaHud();
            renderQuickThemeRow();
            syncSwitchUI();
          }
        } else if (res && (res.unsupported || res.hidden)) {
          cloudSyncReady = true;
        } else if (attempt < cloudRetryDelays.length) {
          setTimeout(function () { attemptCloudLoad(attempt + 1); }, cloudRetryDelays[attempt]);
        }
      }).catch(function () {
        if (attempt < cloudRetryDelays.length) {
          setTimeout(function () { attemptCloudLoad(attempt + 1); }, cloudRetryDelays[attempt]);
        }
      });
    };
    attemptCloudLoad(0);
  }
  if (B.checkAuthorFollow) {
    B.checkAuthorFollow().then(function (res) {
      if (res && res.ok && res.supported && res.hasBonus) {
        state.supporterAura = true;
        document.body.classList.add('supporter-aura');
        renderDesktopStudioPanel();
      }
    });
  }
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
    showDuelDemoResult: function (opts) {
      var isDry = !(opts && opts.dryRun === false);
      state.lastDuelKind = 'split';
      state.duelReportSettled = isDry;
      var p1 = {
        score: 95, hits: 40, total: 42, keysTyped: 42, timeMs: 8900,
        history: (LOC.demoDuelP1 || []).slice()
      };
      var p2 = {
        score: 72, hits: 32, total: 42, keysTyped: 42, timeMs: 10500,
        history: (LOC.demoDuelP2 || []).slice()
      };
      openDuelReportModal(p1, p2, LOC.duelSplitTitle, { dryRun: isDry });
    },
    showReportDemo: function (opts) {
      var isDry = !(opts && opts.dryRun === false);
      var prevKeyStats = isDry ? meta.keyStats : null;
      state.mode = '26'; state.runType = 'daily'; state.usedPhysicalKbd = false;
      state.reportSettled = false; state.settledReceipt = null;
      buildKeyboard();
      state.history = (LOC.demoReportHist || []).slice();
      state.totalKeysTyped = 52; state.totalHits = 45;
      state.totalKeyTimeMs = 11400; state.totalKeysActuallyTyped = state.totalKeysTyped; state.score = 85; state.driftDxSum = 1.9; state.driftCount = 4;
      // Seed realistic green/amber/red keyStats temporarily when dryRun
      meta.keyStats = {
        A: { h: 9, m: 1 }, N: { h: 8, m: 0 }, I: { h: 7, m: 1 }, E: { h: 6, m: 1 }, G: { h: 6, m: 0 },
        S: { h: 5, m: 2 }, O: { h: 4, m: 2 }, H: { h: 5, m: 2 }, L: { h: 3, m: 3 },
        K: { h: 1, m: 4 }, P: { h: 1, m: 3 }, W: { h: 2, m: 3 }, F: { h: 5, m: 0 }, J: { h: 4, m: 1 }
      };
      openReportModal({ dryRun: isDry });
      if (isDry && prevKeyStats) meta.keyStats = prevKeyStats;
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
    openOnlineModal: openOnlineModal,
    startBotOnlineRaceDemo: function () {
      var nicks = LOC.onlineBotNicks || ['Pro'];
      startOnlineRaceSession(12345, nicks[0], true, 'DEMO');
      triggerBlackoutInterference(1800);
    },
    _debug: { meta: meta, state: state, duelSplit: duelSplit, onlineState: onlineState, openReportModal: openReportModal, getTotalStars: getTotalStars, getBountyProgress: getBountyProgress, getUnlockedPremiumGearCount: getUnlockedPremiumGearCount }
  };

  SFX.setMuted(!!meta.muted);
  syncStaticLocale();
  applyPrestigeVisuals();
  applyTheme(meta.equippedTheme, true);
  syncSwitchUI();
  syncMuteUI();
  syncMetaHud();
  buildKeyboard();
  startDailyRun();

  // Auto-join ?room=XXXX live online race when YumoOnlineArena is injected (Web Hub / Host Arena)
  var bootArena = getArena();
  var bootRoom = bootArena && bootArena.getUrlRoomCode ? bootArena.getUrlRoomCode() : '';
  if (bootRoom && bootRoom.length >= 4 && !getQueryParam('qa_state')) {
    openOnlineModal(bootRoom);
  }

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
      nickname: LOC.demoBossName,
      score: 11200,
      scoreNote: LOC.demoBossNote,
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
      nickname: LOC.demoBossName,
      score: 10200,
      scoreNote: LOC.demoBossNote2,
      source: 'preview'
    };
    global.__BLIND_QA.showReportDemo();
  }
})(window);
