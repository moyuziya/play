(function (root) {
  'use strict';

  var STORAGE_KEY = 'yumo_midnight_hotpot_v1';
  var ENGINE_VERSION = '2.0.0';
  var MAX_SUBSTEP = 0.05;
  var CLASH_RADIUS = 0.17;
  var GRAB_RADIUS = 0.25;
  var HITSTOP_CLASH_SEC = 0.085;
  var CLASH_COOLDOWN_SEC = 5.5;
  var FEVER_DURATION_SEC = 8.0;
  var DEFAULT_MATCH_SEC = 75.0;
  var ENDLESS_MAX_STRIKES = 5;
  var ENDLESS_WAVE_SEC = 25.0;
  var MERCY_NIGHTS = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
  var MERCY_SERVE_NIGHTS = [20, 40, 80, 90, 100];
  var MERCY_LEAVE_NIGHTS = [10, 30, 50, 60, 70];

  var STORY_MILESTONE_RIVALS = {
    1: 1,
    5: 1,
    15: 3,
    35: 6,
    55: 9,
    70: 5,
    75: 10,
    85: 8,
    90: 11,
    95: 12,
    100: 12
  };

  var CELL_COORDS = [
    { idx: 0, row: 0, col: 0, zone: 'corner', cx: -0.62, cy: -0.62, baseHeat: 0.55, cover: 0.55, rivalFocus: 0.45 },
    { idx: 1, row: 0, col: 1, zone: 'cross',  cx:  0.00, cy: -0.62, baseHeat: 1.00, cover: 0.10, rivalFocus: 1.00 },
    { idx: 2, row: 0, col: 2, zone: 'corner', cx:  0.62, cy: -0.62, baseHeat: 0.55, cover: 0.55, rivalFocus: 0.45 },
    { idx: 3, row: 1, col: 0, zone: 'cross',  cx: -0.62, cy:  0.00, baseHeat: 1.00, cover: 0.10, rivalFocus: 1.00 },
    { idx: 4, row: 1, col: 1, zone: 'center', cx:  0.00, cy:  0.00, baseHeat: 1.60, cover: 0.00, rivalFocus: 1.45 },
    { idx: 5, row: 1, col: 2, zone: 'cross',  cx:  0.62, cy:  0.00, baseHeat: 1.00, cover: 0.10, rivalFocus: 1.00 },
    { idx: 6, row: 2, col: 0, zone: 'corner', cx: -0.62, cy:  0.62, baseHeat: 0.55, cover: 0.55, rivalFocus: 0.45 },
    { idx: 7, row: 2, col: 1, zone: 'cross',  cx:  0.00, cy:  0.62, baseHeat: 1.00, cover: 0.10, rivalFocus: 1.00 },
    { idx: 8, row: 2, col: 2, zone: 'corner', cx:  0.62, cy:  0.62, baseHeat: 0.55, cover: 0.55, rivalFocus: 0.45 }
  ];

  var QUADRANT_CELLS = [
    [0, 1, 3, 4],
    [1, 2, 4, 5],
    [3, 4, 6, 7],
    [4, 5, 7, 8]
  ];

  var NEIGHBOR_CELLS = {
    0: [1, 3],
    1: [0, 2, 4],
    2: [1, 5],
    3: [0, 4, 6],
    4: [1, 3, 5, 7],
    5: [2, 4, 8],
    6: [3, 7],
    7: [4, 6, 8],
    8: [5, 7]
  };

  var _overrideLocale = null;

  function clamp(v, lo, hi) {
    if (v !== v) { return lo; }
    if (v < lo) { return lo; }
    if (v > hi) { return hi; }
    return v;
  }

  function safeNum(v, fallback) {
    if (typeof v !== 'number' || v !== v || !isFinite(v)) {
      return fallback;
    }
    return v;
  }

  function dist2D(x1, y1, x2, y2) {
    var dx = x1 - x2;
    var dy = y1 - y2;
    return Math.sqrt(dx * dx + dy * dy);
  }

  function hasOwn(obj, key) {
    return Object.prototype.hasOwnProperty.call(obj, key);
  }

  function shallowCopy(obj) {
    var out = {};
    var k;
    if (!obj) { return out; }
    for (k in obj) {
      if (hasOwn(obj, k)) {
        out[k] = obj[k];
      }
    }
    return out;
  }

  function deepClone(obj) {
    if (obj === null || typeof obj !== 'object') {
      return obj;
    }
    if (Object.prototype.toString.call(obj) === '[object Array]') {
      var arr = [];
      var i;
      for (i = 0; i < obj.length; i += 1) {
        arr.push(deepClone(obj[i]));
      }
      return arr;
    }
    var copy = {};
    var k;
    for (k in obj) {
      if (hasOwn(obj, k)) {
        copy[k] = deepClone(obj[k]);
      }
    }
    return copy;
  }

  function arrContains(arr, val) {
    var i;
    if (!arr) { return false; }
    for (i = 0; i < arr.length; i += 1) {
      if (arr[i] === val) { return true; }
    }
    return false;
  }

  function arrPushUnique(arr, val) {
    if (!arrContains(arr, val)) {
      arr.push(val);
    }
  }

  function countKeys(obj) {
    var n = 0;
    var k;
    if (!obj) { return 0; }
    for (k in obj) {
      if (hasOwn(obj, k) && obj[k]) {
        n += 1;
      }
    }
    return n;
  }

  function findById(list, id) {
    var i;
    if (!list) { return null; }
    for (i = 0; i < list.length; i += 1) {
      if (list[i] && list[i].id === id) {
        return list[i];
      }
    }
    return null;
  }

  // Deterministic 32-bit FNV-1a hash
  function hashString(str) {
    var s = String(str || '');
    var h = 2166136261 >>> 0;
    var i;
    for (i = 0; i < s.length; i += 1) {
      h ^= s.charCodeAt(i);
      h = Math.imul ? Math.imul(h, 16777619) : ((h * 16777619) >>> 0);
    }
    return h >>> 0;
  }

  // Deterministic Mulberry32 PRNG
  function createRng(seed) {
    var a = (seed >>> 0) || 1;
    function next() {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul ? Math.imul(t ^ (t >>> 15), t | 1) : (((t ^ (t >>> 15)) * (t | 1)) >>> 0);
      t ^= t + (Math.imul ? Math.imul(t ^ (t >>> 7), t | 61) : (((t ^ (t >>> 7)) * (t | 61)) >>> 0));
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    return {
      next: next,
      range: function (lo, hi) {
        return lo + next() * (hi - lo);
      },
      int: function (lo, hi) {
        return lo + Math.floor(next() * (hi - lo + 1));
      },
      pick: function (arr) {
        if (!arr || !arr.length) { return null; }
        return arr[Math.floor(next() * arr.length)];
      },
      getState: function () {
        return a >>> 0;
      },
      setState: function (s) {
        a = (s >>> 0) || 1;
      }
    };
  }

  function getLocale(explicitLocale) {
    if (explicitLocale) { return explicitLocale; }
    if (_overrideLocale) { return _overrideLocale; }
    if (root && root.HOTPOT_LOCALE) { return root.HOTPOT_LOCALE; }
    return {
      lang: 'en',
      ui: { hud: {}, states: {}, mercy: {}, zones: {} },
      SKILLS: [],
      SAUCES: [],
      BROTHS: [],
      CHOPSTICKS: [],
      INGREDIENTS: [],
      RIVALS: [],
      DECORS: [],
      DAILY_MODIFIERS: [],
      POSTER_VERDICTS: [],
      NIGHT_ACTS: [],
      ACT_NIGHT_BANTERS: [],
      NIGHT_STORIES: {},
      MURAL_REUNION: { totalPieces: 10 },
      ACHIEVEMENTS: []
    };
  }

  function setLocale(localeObj) {
    _overrideLocale = localeObj || null;
  }

  // UTC+8 calendar date string YYYY-MM-DD
  function getUtc8DateString(nowMs) {
    var ms = typeof nowMs === 'number' ? nowMs : Date.now();
    var shifted = new Date(ms + 8 * 3600 * 1000);
    var y = shifted.getUTCFullYear();
    var m = shifted.getUTCMonth() + 1;
    var d = shifted.getUTCDate();
    var mm = m < 10 ? '0' + m : '' + m;
    var dd = d < 10 ? '0' + d : '' + d;
    return y + '-' + mm + '-' + dd;
  }

  function parseDateKeyUtcDays(dateStr) {
    if (typeof dateStr !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
      return null;
    }
    var parts = dateStr.split('-');
    var y = parseInt(parts[0], 10);
    var m = parseInt(parts[1], 10);
    var d = parseInt(parts[2], 10);
    if (!isFinite(y) || !isFinite(m) || !isFinite(d)) { return null; }
    return Math.floor(Date.UTC(y, m - 1, d) / 86400000);
  }

  function getDailyPotConfig(dateOrMs, explicitLocale) {
    var loc = getLocale(explicitLocale);
    var dateKey = typeof dateOrMs === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(dateOrMs)
      ? dateOrMs
      : getUtc8DateString(typeof dateOrMs === 'number' ? dateOrMs : undefined);
    var seed = hashString('yumo-midnight-hotpot-utc8-daily-' + dateKey);
    var rng = createRng(seed);

    var broths = loc.BROTHS && loc.BROTHS.length ? loc.BROTHS : [{ id: 'sichuan_red' }];
    var mods = loc.DAILY_MODIFIERS && loc.DAILY_MODIFIERS.length ? loc.DAILY_MODIFIERS : [{ id: 'dm_center_inferno', paramKey: 'centerHeat', paramVal: 2.0 }];
    var rivals = loc.RIVALS && loc.RIVALS.length ? loc.RIVALS : [{ id: 4 }];
    var ingredients = loc.INGREDIENTS && loc.INGREDIENTS.length ? loc.INGREDIENTS : [{ id: 'fresh_tripe' }];

    var broth = broths[rng.int(0, broths.length - 1)];
    var modifier = mods[rng.int(0, mods.length - 1)];
    var rMin = rivals.length >= 10 ? 2 : 0;
    var rMax = rivals.length >= 10 ? 9 : rivals.length - 1;
    var rival = rivals[rng.int(rMin, rMax)];

    var featured = [];
    var guard = 0;
    while (featured.length < 6 && featured.length < ingredients.length && guard < 80) {
      guard += 1;
      var pickIng = ingredients[rng.int(0, ingredients.length - 1)];
      if (pickIng && !arrContains(featured, pickIng.id)) {
        featured.push(pickIng.id);
      }
    }

    return {
      dateKey: dateKey,
      seed: seed,
      brothId: broth.id,
      broth: broth,
      modifier: modifier,
      rivalId: rival.id,
      rival: rival,
      featuredIngredients: featured
    };
  }

  function evaluatePosterVerdict(score, opts, explicitLocale) {
    var loc = getLocale(explicitLocale);
    var verdicts = loc.POSTER_VERDICTS || [];
    var cleanScore = Math.max(0, Math.floor(safeNum(score, 0)));
    var options = opts || {};

    function findTier(t) {
      var i;
      for (i = 0; i < verdicts.length; i += 1) {
        if (verdicts[i] && verdicts[i].tier === t) {
          return verdicts[i];
        }
      }
      return { tier: t, minScore: 0, title: t, stamp: t, quote: '', badgeColor: '#6E7A8A' };
    }

    // Strict honesty rule: 0 score MUST always resolve to ZERO verdict, never S+ or MERCY
    if (cleanScore <= 0) {
      return shallowCopy(findTier('ZERO'));
    }

    var best = findTier('D');
    var i;
    for (i = 0; i < verdicts.length; i += 1) {
      var v = verdicts[i];
      if (!v || v.tier === 'ZERO' || v.tier === 'MERCY') { continue; }
      if (cleanScore >= v.minScore && v.minScore >= best.minScore) {
        best = v;
      }
    }

    if (options.mercyDone && options.preferMercy) {
      var mercyV = shallowCopy(findTier('MERCY'));
      mercyV.scoreTier = best.tier;
      return mercyV;
    }

    var result = shallowCopy(best);
    result.scoreTier = best.tier;
    return result;
  }

  function getCellAt(x, y) {
    var col = x < -0.31 ? 0 : (x > 0.31 ? 2 : 1);
    var row = y < -0.31 ? 0 : (y > 0.31 ? 2 : 1);
    return row * 3 + col;
  }

  function getNightAct(night, explicitLocale) {
    var loc = getLocale(explicitLocale);
    var acts = loc.NIGHT_ACTS || [];
    var n = clamp(Math.floor(safeNum(night, 1)), 1, 100);
    var i;
    for (i = 0; i < acts.length; i += 1) {
      if (n >= acts[i].rangeStart && n <= acts[i].rangeEnd) {
        return acts[i];
      }
    }
    return acts[0] || { act: 1, rangeStart: 1, rangeEnd: 10, brothFocus: 'sichuan_red' };
  }

  function resolveNightGuest(night, explicitLocale) {
    var loc = getLocale(explicitLocale);
    var n = clamp(Math.floor(safeNum(night, 1)), 1, 100);
    var stories = loc.NIGHT_STORIES || {};
    var st = stories[n] || stories[String(n)] || null;
    if (st) {
      return {
        night: n,
        isMilestone: true,
        guestName: st.guestName || '',
        guestRole: st.guestRole || '',
        portraitKey: st.portraitKey || 'diner_warm',
        introLine: st.introLine || '',
        climaxLine: st.climaxLine || '',
        finishLine: st.finishLine || '',
        orderFood: st.orderFood || null,
        mercyChoice: st.mercyChoice || null
      };
    }
    var actIdx = clamp(Math.floor((n - 1) / 10), 0, 9);
    var banters = loc.ACT_NIGHT_BANTERS || [];
    var pool = (banters[actIdx] && banters[actIdx].length) ? banters[actIdx] : (banters[0] || []);
    if (pool && pool.length) {
      var pick = pool[(n - 1) % pool.length];
      return {
        night: n,
        isMilestone: false,
        guestName: pick.guestName || '',
        guestRole: pick.guestRole || '',
        portraitKey: pick.portraitKey || 'diner_warm',
        introLine: pick.introLine || '',
        climaxLine: '',
        finishLine: pick.finishLine || '',
        orderFood: null,
        mercyChoice: null
      };
    }
    return {
      night: n,
      isMilestone: false,
      guestName: 'Regular',
      guestRole: '',
      portraitKey: 'diner_warm',
      introLine: '',
      climaxLine: '',
      finishLine: '',
      orderFood: null,
      mercyChoice: null
    };
  }

  function isMercyNight(night) {
    return arrContains(MERCY_NIGHTS, Math.floor(safeNum(night, 0)));
  }

  function getMercyActionType(night) {
    var n = Math.floor(safeNum(night, 0));
    if (arrContains(MERCY_SERVE_NIGHTS, n)) { return 'serve'; }
    if (arrContains(MERCY_LEAVE_NIGHTS, n)) { return 'leave'; }
    return null;
  }

  // =========================================================================
  // Persistent Meta-Save & Economy (HotpotSave)
  // =========================================================================

  function createDefaultSave() {
    return {
      version: 2,
      coins: 0,
      totalScore: 0,
      bestScore: 0,
      highestCombo: 0,
      bestRankCleared: 0,
      defeatedRivals: {},
      storyNight: 1,
      maxNightCleared: 0,
      nightStars: {},
      warmthPoints: 0,
      mercyChoices: {},
      unlockedBroths: ['sichuan_red'],
      unlockedChopsticks: ['bamboo_starter'],
      equippedBroth: 'sichuan_red',
      equippedChopstick: 'bamboo_starter',
      equippedSauce: 'oil',
      unlockedDecors: [],
      activeDecors: [],
      discoveredIngredients: {},
      achievements: {},
      dailyBest: {},
      saucesWonMap: {},
      dailyStreak: 0,
      lastCheckInDate: '',
      endlessBest: 0,
      endlessBestWave: 0,
      stats: {
        totalSteals: 0,
        totalRobbed: 0,
        totalClashesWon: 0,
        totalClashesLost: 0,
        totalCrispy: 0,
        goldCrispyTotal: 0,
        cornerCrispyTotal: 0,
        totalMatches: 0,
        totalOnlineWins: 0,
        pvpMatches: 0,
        slipperyStreakBest: 0,
        feverInMatchBest: 0,
        cleanHighMatchCount: 0,
        ladleMaxHaul: 0,
        plumSaves: 0,
        chiliStuns: 0,
        garlicInterrupts: 0,
        centerStreakBest: 0
      }
    };
  }

  function normalizeSave(raw) {
    var base = createDefaultSave();
    if (!raw || typeof raw !== 'object') {
      return base;
    }
    base.version = 2;
    base.coins = Math.max(0, Math.floor(safeNum(raw.coins, 0)));
    base.totalScore = Math.max(0, Math.floor(safeNum(raw.totalScore, 0)));
    base.bestScore = Math.max(0, Math.floor(safeNum(raw.bestScore, 0)));
    base.highestCombo = Math.max(0, Math.floor(safeNum(raw.highestCombo, 0)));
    base.bestRankCleared = clamp(Math.floor(safeNum(raw.bestRankCleared, 0)), 0, 12);
    base.storyNight = clamp(Math.floor(safeNum(raw.storyNight, 1)), 1, 100);
    base.maxNightCleared = clamp(Math.floor(safeNum(raw.maxNightCleared, 0)), 0, 100);
    base.warmthPoints = Math.max(0, Math.floor(safeNum(raw.warmthPoints, 0)));
    base.dailyStreak = Math.max(0, Math.floor(safeNum(raw.dailyStreak, 0)));
    base.lastCheckInDate = (typeof raw.lastCheckInDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw.lastCheckInDate))
      ? raw.lastCheckInDate
      : '';
    base.endlessBest = Math.max(0, Math.floor(safeNum(raw.endlessBest, 0)));
    base.endlessBestWave = Math.max(0, Math.floor(safeNum(raw.endlessBestWave, 0)));

    if (raw.defeatedRivals && typeof raw.defeatedRivals === 'object') {
      base.defeatedRivals = shallowCopy(raw.defeatedRivals);
    }
    if (raw.nightStars && typeof raw.nightStars === 'object') {
      base.nightStars = shallowCopy(raw.nightStars);
    }
    if (raw.mercyChoices && typeof raw.mercyChoices === 'object') {
      base.mercyChoices = shallowCopy(raw.mercyChoices);
    }
    if (raw.unlockedBroths && raw.unlockedBroths.length) {
      base.unlockedBroths = raw.unlockedBroths.slice(0);
    }
    arrPushUnique(base.unlockedBroths, 'sichuan_red');

    if (raw.unlockedChopsticks && raw.unlockedChopsticks.length) {
      base.unlockedChopsticks = raw.unlockedChopsticks.slice(0);
    }
    arrPushUnique(base.unlockedChopsticks, 'bamboo_starter');

    base.equippedBroth = typeof raw.equippedBroth === 'string' && arrContains(base.unlockedBroths, raw.equippedBroth)
      ? raw.equippedBroth
      : 'sichuan_red';
    base.equippedChopstick = typeof raw.equippedChopstick === 'string' && arrContains(base.unlockedChopsticks, raw.equippedChopstick)
      ? raw.equippedChopstick
      : 'bamboo_starter';
    base.equippedSauce = (raw.equippedSauce === 'oil' || raw.equippedSauce === 'sesame' || raw.equippedSauce === 'shacha' || raw.equippedSauce === 'dry')
      ? raw.equippedSauce
      : 'oil';

    if (raw.unlockedDecors && raw.unlockedDecors.length) {
      base.unlockedDecors = raw.unlockedDecors.slice(0);
    }
    // Strip any locked decors from activeDecors
    if (raw.activeDecors && raw.activeDecors.length) {
      var di;
      for (di = 0; di < raw.activeDecors.length; di += 1) {
        if (arrContains(base.unlockedDecors, raw.activeDecors[di])) {
          arrPushUnique(base.activeDecors, raw.activeDecors[di]);
        }
      }
    }
    if (raw.discoveredIngredients && typeof raw.discoveredIngredients === 'object') {
      base.discoveredIngredients = deepClone(raw.discoveredIngredients);
    }
    if (raw.achievements && typeof raw.achievements === 'object') {
      base.achievements = deepClone(raw.achievements);
    }
    if (raw.dailyBest && typeof raw.dailyBest === 'object') {
      base.dailyBest = deepClone(raw.dailyBest);
    }
    if (raw.saucesWonMap && typeof raw.saucesWonMap === 'object') {
      base.saucesWonMap = shallowCopy(raw.saucesWonMap);
    }
    if (raw.stats && typeof raw.stats === 'object') {
      var k;
      for (k in base.stats) {
        if (hasOwn(base.stats, k)) {
          base.stats[k] = Math.max(0, Math.floor(safeNum(raw.stats[k], 0)));
        }
      }
    }
    return base;
  }

  function safeReadStorage() {
    try {
      if (typeof localStorage !== 'undefined' && localStorage && typeof localStorage.getItem === 'function') {
        var txt = localStorage.getItem(STORAGE_KEY);
        if (txt) {
          return normalizeSave(JSON.parse(txt));
        }
      }
    } catch (e) {
      // Restricted storage fallback
    }
    return createDefaultSave();
  }

  function safeWriteStorage(saveData) {
    var normalized = normalizeSave(saveData);
    try {
      if (typeof localStorage !== 'undefined' && localStorage && typeof localStorage.setItem === 'function') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
      }
    } catch (e) {
      // Ignore quota/sandbox storage errors
    }
    return normalized;
  }

  function exportCloud(saveData) {
    return normalizeSave(saveData);
  }

  function importCloud(currentSave, incomingSave) {
    var a = normalizeSave(currentSave);
    var b = normalizeSave(incomingSave);
    var merged = createDefaultSave();
    var k;
    var i;

    merged.coins = Math.max(a.coins, b.coins);
    merged.totalScore = Math.max(a.totalScore, b.totalScore);
    merged.bestScore = Math.max(a.bestScore, b.bestScore);
    merged.highestCombo = Math.max(a.highestCombo, b.highestCombo);
    merged.bestRankCleared = Math.max(a.bestRankCleared, b.bestRankCleared);
    merged.storyNight = Math.max(a.storyNight, b.storyNight);
    merged.maxNightCleared = Math.max(a.maxNightCleared, b.maxNightCleared);
    merged.warmthPoints = Math.max(a.warmthPoints, b.warmthPoints);
    merged.endlessBest = Math.max(a.endlessBest, b.endlessBest);
    merged.endlessBestWave = Math.max(a.endlessBestWave, b.endlessBestWave);
    merged.dailyStreak = Math.max(a.dailyStreak, b.dailyStreak);
    merged.lastCheckInDate = (a.lastCheckInDate >= b.lastCheckInDate) ? a.lastCheckInDate : b.lastCheckInDate;

    merged.defeatedRivals = shallowCopy(a.defeatedRivals);
    for (k in b.defeatedRivals) {
      if (hasOwn(b.defeatedRivals, k) && b.defeatedRivals[k]) {
        merged.defeatedRivals[k] = true;
      }
    }

    merged.nightStars = shallowCopy(a.nightStars);
    for (k in b.nightStars) {
      if (hasOwn(b.nightStars, k)) {
        merged.nightStars[k] = Math.max(safeNum(merged.nightStars[k], 0), safeNum(b.nightStars[k], 0));
      }
    }

    merged.mercyChoices = shallowCopy(a.mercyChoices);
    for (k in b.mercyChoices) {
      if (hasOwn(b.mercyChoices, k) && b.mercyChoices[k]) {
        merged.mercyChoices[k] = true;
      }
    }

    merged.unlockedBroths = a.unlockedBroths.slice(0);
    for (i = 0; i < b.unlockedBroths.length; i += 1) {
      arrPushUnique(merged.unlockedBroths, b.unlockedBroths[i]);
    }
    merged.unlockedChopsticks = a.unlockedChopsticks.slice(0);
    for (i = 0; i < b.unlockedChopsticks.length; i += 1) {
      arrPushUnique(merged.unlockedChopsticks, b.unlockedChopsticks[i]);
    }
    merged.unlockedDecors = a.unlockedDecors.slice(0);
    for (i = 0; i < b.unlockedDecors.length; i += 1) {
      arrPushUnique(merged.unlockedDecors, b.unlockedDecors[i]);
    }
    merged.activeDecors = [];
    for (i = 0; i < a.activeDecors.length; i += 1) {
      if (arrContains(merged.unlockedDecors, a.activeDecors[i])) {
        arrPushUnique(merged.activeDecors, a.activeDecors[i]);
      }
    }
    for (i = 0; i < b.activeDecors.length; i += 1) {
      if (arrContains(merged.unlockedDecors, b.activeDecors[i])) {
        arrPushUnique(merged.activeDecors, b.activeDecors[i]);
      }
    }

    var aIsUntouched = (safeNum(a.stats.totalMatches, 0) === 0 && a.maxNightCleared === 0 && a.coins === 0);
    var bHasDeeperProgress = (safeNum(b.stats.totalMatches, 0) > safeNum(a.stats.totalMatches, 0) || b.maxNightCleared > a.maxNightCleared);
    if (aIsUntouched || bHasDeeperProgress) {
      merged.equippedBroth = arrContains(merged.unlockedBroths, b.equippedBroth) ? b.equippedBroth : a.equippedBroth;
      merged.equippedChopstick = arrContains(merged.unlockedChopsticks, b.equippedChopstick) ? b.equippedChopstick : a.equippedChopstick;
      merged.equippedSauce = b.equippedSauce || a.equippedSauce || 'oil';
    } else {
      merged.equippedBroth = arrContains(merged.unlockedBroths, a.equippedBroth) ? a.equippedBroth : b.equippedBroth;
      merged.equippedChopstick = arrContains(merged.unlockedChopsticks, a.equippedChopstick) ? a.equippedChopstick : b.equippedChopstick;
      merged.equippedSauce = a.equippedSauce || b.equippedSauce || 'oil';
    }

    merged.discoveredIngredients = deepClone(a.discoveredIngredients);
    for (k in b.discoveredIngredients) {
      if (hasOwn(b.discoveredIngredients, k)) {
        var ai = merged.discoveredIngredients[k];
        var bi = b.discoveredIngredients[k];
        if (!ai) {
          merged.discoveredIngredients[k] = deepClone(bi);
        } else {
          ai.count = Math.max(safeNum(ai.count, 0), safeNum(bi.count, 0));
          ai.bestCrispy = Math.max(safeNum(ai.bestCrispy, 0), safeNum(bi.bestCrispy, 0));
          ai.perfectCount = Math.max(safeNum(ai.perfectCount, 0), safeNum(bi.perfectCount, 0));
        }
      }
    }

    merged.achievements = deepClone(a.achievements);
    for (k in b.achievements) {
      if (hasOwn(b.achievements, k) && b.achievements[k] && b.achievements[k].unlocked) {
        merged.achievements[k] = deepClone(b.achievements[k]);
      }
    }

    merged.dailyBest = deepClone(a.dailyBest);
    for (k in b.dailyBest) {
      if (hasOwn(b.dailyBest, k)) {
        var ad = merged.dailyBest[k];
        var bd = b.dailyBest[k];
        if (!ad || safeNum(bd.score, 0) > safeNum(ad.score, 0)) {
          merged.dailyBest[k] = deepClone(bd);
        }
      }
    }

    merged.saucesWonMap = shallowCopy(a.saucesWonMap);
    for (k in b.saucesWonMap) {
      if (hasOwn(b.saucesWonMap, k) && b.saucesWonMap[k]) {
        merged.saucesWonMap[k] = true;
      }
    }

    for (k in merged.stats) {
      if (hasOwn(merged.stats, k)) {
        merged.stats[k] = Math.max(safeNum(a.stats[k], 0), safeNum(b.stats[k], 0));
      }
    }

    merged.warmthPoints = Math.max(merged.warmthPoints, countKeys(merged.mercyChoices));
    return merged;
  }

  function claimDailyStreak(saveData, utc8DateStr) {
    if (!saveData || typeof saveData !== 'object') {
      return { ok: false, reason: 'invalid_save' };
    }
    var today = (typeof utc8DateStr === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(utc8DateStr))
      ? utc8DateStr
      : getUtc8DateString();
    var prevDate = (typeof saveData.lastCheckInDate === 'string') ? saveData.lastCheckInDate : '';

    if (prevDate === today) {
      return {
        ok: true,
        alreadyClaimed: true,
        streak: Math.max(1, Math.floor(safeNum(saveData.dailyStreak, 1))),
        coinsAwarded: 0,
        chest: null,
        date: today
      };
    }

    var prevDays = parseDateKeyUtcDays(prevDate);
    var curDays = parseDateKeyUtcDays(today);
    if (prevDays !== null && curDays !== null && (curDays - prevDays) === 1) {
      saveData.dailyStreak = Math.max(0, Math.floor(safeNum(saveData.dailyStreak, 0))) + 1;
    } else if (prevDays !== null && curDays !== null && curDays < prevDays) {
      // Clock skew guard: never double-claim backward dates
      return {
        ok: true,
        alreadyClaimed: true,
        streak: Math.max(1, Math.floor(safeNum(saveData.dailyStreak, 1))),
        coinsAwarded: 0,
        chest: null,
        date: prevDate
      };
    } else {
      saveData.dailyStreak = 1;
    }
    saveData.lastCheckInDate = today;

    var streak = saveData.dailyStreak;
    var coinsAwarded = 0;
    var chest = null;
    if (streak % 7 === 0) {
      coinsAwarded = 500;
      chest = 'day7';
    } else if (streak % 7 === 2) {
      coinsAwarded = 150;
      chest = 'day2';
    }
    saveData.coins = Math.max(0, safeNum(saveData.coins, 0) + coinsAwarded);

    return {
      ok: true,
      alreadyClaimed: false,
      streak: streak,
      coinsAwarded: coinsAwarded,
      chest: chest,
      date: today
    };
  }

  // Cleanly scales all 20 decors (raw tip sum 160 -> 120% max) with 0 wasted cap overflow
  function getDecorTipBonusPct(saveData, explicitLocale) {
    var loc = getLocale(explicitLocale);
    var decors = loc.DECORS || [];
    var owned = (saveData && saveData.unlockedDecors) ? saveData.unlockedDecors : [];
    var rawMax = 0;
    var total = 0;
    var i;
    for (i = 0; i < decors.length; i += 1) {
      rawMax += safeNum(decors[i] && decors[i].tipBonusPct, 0);
    }
    for (i = 0; i < owned.length; i += 1) {
      var d = findById(decors, owned[i]);
      if (d) {
        total += safeNum(d.tipBonusPct, 0);
      }
    }
    var scale = rawMax > 0 ? (120 / rawMax) : 0.75;
    return clamp(Math.round(total * scale), 0, 120);
  }

  function getActiveDecorVisuals(saveData, explicitLocale) {
    var loc = getLocale(explicitLocale);
    var decors = loc.DECORS || [];
    var unlocked = (saveData && saveData.unlockedDecors) ? saveData.unlockedDecors : [];
    var active = (saveData && saveData.activeDecors) ? saveData.activeDecors : [];
    var out = [];
    var i;
    for (i = 0; i < active.length; i += 1) {
      var id = active[i];
      if (!arrContains(unlocked, id)) { continue; }
      var d = findById(decors, id);
      if (d) {
        out.push({
          id: d.id,
          category: d.category || 'wall',
          name: d.name || d.id,
          moodBonus: safeNum(d.moodBonus, 0),
          festiveTag: d.festiveTag || 'evergreen'
        });
      }
    }
    return out;
  }

  function getActiveDecorMoodBonus(saveData, explicitLocale) {
    var list = getActiveDecorVisuals(saveData, explicitLocale);
    var sum = 0;
    var i;
    for (i = 0; i < list.length; i += 1) {
      sum += safeNum(list[i].moodBonus, 0);
    }
    return sum;
  }

  function getMuralStatus(saveData, explicitLocale) {
    var loc = getLocale(explicitLocale);
    var stories = loc.NIGHT_STORIES || {};
    var totalPieces = (loc.MURAL_REUNION && loc.MURAL_REUNION.totalPieces) ? loc.MURAL_REUNION.totalPieces : MERCY_NIGHTS.length;
    var choices = (saveData && saveData.mercyChoices) ? saveData.mercyChoices : {};
    var pieces = [];
    var done = 0;
    var i;
    for (i = 0; i < MERCY_NIGHTS.length; i += 1) {
      var n = MERCY_NIGHTS[i];
      var unlocked = Boolean(choices[n] || choices[String(n)]);
      if (unlocked) { done += 1; }
      var st = stories[n] || stories[String(n)];
      pieces.push({
        night: n,
        unlocked: unlocked,
        guestName: st ? st.guestName : ('Night ' + n),
        muralPiece: (st && st.mercyChoice) ? st.mercyChoice.muralPiece : ''
      });
    }
    return {
      done: done,
      total: totalPieces,
      complete: done >= totalPieces,
      warmthPoints: saveData ? safeNum(saveData.warmthPoints, done) : done,
      pieces: pieces
    };
  }

  function getAchievementMetricValue(saveData, targetKey) {
    var s = saveData || createDefaultSave();
    var st = s.stats || {};
    switch (targetKey) {
      case 'crispyCount': return safeNum(st.totalCrispy, 0);
      case 'maxCombo': return safeNum(s.highestCombo, 0);
      case 'goldCrispyTotal': return safeNum(st.goldCrispyTotal, 0);
      case 'slipperyStreak': return safeNum(st.slipperyStreakBest, 0);
      case 'feverInMatch': return safeNum(st.feverInMatchBest, 0);
      case 'cleanHighMatch': return safeNum(st.cleanHighMatchCount, 0);
      case 'clashWins': return safeNum(st.totalClashesWon, 0);
      case 'ladleMaxHaul': return safeNum(st.ladleMaxHaul, 0);
      case 'plumSaves': return safeNum(st.plumSaves, 0);
      case 'chiliStuns': return safeNum(st.chiliStuns, 0);
      case 'garlicInterrupts': return safeNum(st.garlicInterrupts, 0);
      case 'centerStreak': return safeNum(st.centerStreakBest, 0);
      case 'pvpMatches': return safeNum(st.pvpMatches, 0);
      case 'ingredientsUnlocked': return countKeys(s.discoveredIngredients);
      case 'brothsUnlocked': return s.unlockedBroths ? s.unlockedBroths.length : 0;
      case 'chopsticksUnlocked': return s.unlockedChopsticks ? s.unlockedChopsticks.length : 0;
      case 'decorsOwned': return s.unlockedDecors ? s.unlockedDecors.length : 0;
      case 'hasLnyPot': return arrContains(s.unlockedDecors, 'lny_reunion_pot') ? 1 : 0;
      case 'saucesWon': return countKeys(s.saucesWonMap);
      case 'mercyNight10': return (s.mercyChoices && (s.mercyChoices[10] || s.mercyChoices['10'])) ? 1 : 0;
      case 'mercyNight30': return (s.mercyChoices && (s.mercyChoices[30] || s.mercyChoices['30'])) ? 1 : 0;
      case 'mercyCount': return countKeys(s.mercyChoices);
      case 'cornerCrispyTotal': return safeNum(st.cornerCrispyTotal, 0);
      case 'maxNight': return safeNum(s.maxNightCleared, 0);
      case 'rivalsDefeated': return Math.max(countKeys(s.defeatedRivals), safeNum(s.bestRankCleared, 0));
      case 'dailyClears': return countKeys(s.dailyBest);
      case 'bestScore': return safeNum(s.bestScore, 0);
      default: return 0;
    }
  }

  function evaluateAchievements(saveData, explicitLocale, onUnlockCb) {
    var loc = getLocale(explicitLocale);
    var list = loc.ACHIEVEMENTS || [];
    var newlyUnlocked = [];
    var i;
    if (!saveData.achievements) {
      saveData.achievements = {};
    }
    for (i = 0; i < list.length; i += 1) {
      var ach = list[i];
      if (!ach || !ach.id) { continue; }
      if (saveData.achievements[ach.id] && saveData.achievements[ach.id].unlocked) {
        continue;
      }
      var curVal = getAchievementMetricValue(saveData, ach.targetKey);
      if (curVal >= ach.targetVal) {
        saveData.achievements[ach.id] = {
          unlocked: true,
          claimed: true,
          unlockedAt: Date.now()
        };
        saveData.coins = Math.max(0, safeNum(saveData.coins, 0) + safeNum(ach.rewardCoins, 0));
        newlyUnlocked.push(ach);
        if (typeof onUnlockCb === 'function') {
          onUnlockCb(ach);
        }
      }
    }
    return newlyUnlocked;
  }

  function buyBroth(saveData, brothId, explicitLocale) {
    var loc = getLocale(explicitLocale);
    var broth = findById(loc.BROTHS, brothId);
    if (!broth) { return { ok: false, reason: 'not_found' }; }
    if (arrContains(saveData.unlockedBroths, brothId)) {
      saveData.equippedBroth = brothId;
      return { ok: true, alreadyOwned: true, broth: broth };
    }
    var reqNight = Math.max(1, Math.floor(safeNum(broth.unlockNight, 1)));
    if (safeNum(saveData.maxNightCleared, 0) + 1 < reqNight) {
      return { ok: false, reason: 'night_locked', reqNight: reqNight };
    }
    var cost = Math.max(0, safeNum(broth.cost, 0));
    if (saveData.coins < cost) {
      return { ok: false, reason: 'insufficient_coins', needed: cost };
    }
    saveData.coins -= cost;
    arrPushUnique(saveData.unlockedBroths, brothId);
    saveData.equippedBroth = brothId;
    var newly = evaluateAchievements(saveData, loc);
    return { ok: true, broth: broth, newAchievements: newly };
  }

  function equipBroth(saveData, brothId) {
    if (!arrContains(saveData.unlockedBroths, brothId)) {
      return { ok: false, reason: 'locked' };
    }
    saveData.equippedBroth = brothId;
    return { ok: true, equippedBroth: brothId };
  }

  function buyChopstick(saveData, chopstickId, explicitLocale) {
    var loc = getLocale(explicitLocale);
    var chop = findById(loc.CHOPSTICKS, chopstickId);
    if (!chop) { return { ok: false, reason: 'not_found' }; }
    if (arrContains(saveData.unlockedChopsticks, chopstickId)) {
      saveData.equippedChopstick = chopstickId;
      return { ok: true, alreadyOwned: true, chopstick: chop };
    }
    var reqNight = Math.max(1, Math.floor(safeNum(chop.unlockNight, 1)));
    if (safeNum(saveData.maxNightCleared, 0) + 1 < reqNight) {
      return { ok: false, reason: 'night_locked', reqNight: reqNight };
    }
    var cost = Math.max(0, safeNum(chop.cost, 0));
    if (saveData.coins < cost) {
      return { ok: false, reason: 'insufficient_coins', needed: cost };
    }
    saveData.coins -= cost;
    arrPushUnique(saveData.unlockedChopsticks, chopstickId);
    saveData.equippedChopstick = chopstickId;
    var newly = evaluateAchievements(saveData, loc);
    return { ok: true, chopstick: chop, newAchievements: newly };
  }

  function equipChopstick(saveData, chopstickId) {
    if (!arrContains(saveData.unlockedChopsticks, chopstickId)) {
      return { ok: false, reason: 'locked' };
    }
    saveData.equippedChopstick = chopstickId;
    return { ok: true, equippedChopstick: chopstickId };
  }

  function equipSauce(saveData, sauceId, explicitLocale) {
    var loc = getLocale(explicitLocale);
    var sauce = findById(loc.SAUCES, sauceId);
    if (!sauce) { return { ok: false, reason: 'not_found' }; }
    saveData.equippedSauce = sauceId;
    return { ok: true, sauce: sauce };
  }

  function buyDecor(saveData, decorId, explicitLocale) {
    var loc = getLocale(explicitLocale);
    var decor = findById(loc.DECORS, decorId);
    if (!decor) { return { ok: false, reason: 'not_found' }; }
    if (arrContains(saveData.unlockedDecors, decorId)) {
      arrPushUnique(saveData.activeDecors, decorId);
      return { ok: true, alreadyOwned: true, decor: decor };
    }
    var reqNight = Math.max(1, Math.floor(safeNum(decor.unlockNight, 1)));
    if (safeNum(saveData.maxNightCleared, 0) + 1 < reqNight) {
      return { ok: false, reason: 'night_locked', reqNight: reqNight };
    }
    var cost = Math.max(0, safeNum(decor.cost, 0));
    if (saveData.coins < cost) {
      return { ok: false, reason: 'insufficient_coins', needed: cost };
    }
    saveData.coins -= cost;
    arrPushUnique(saveData.unlockedDecors, decorId);
    arrPushUnique(saveData.activeDecors, decorId);
    var newly = evaluateAchievements(saveData, loc);
    return { ok: true, decor: decor, newAchievements: newly };
  }

  function toggleDecor(saveData, decorId) {
    if (!arrContains(saveData.unlockedDecors, decorId)) {
      return { ok: false, reason: 'locked' };
    }
    var idx = -1;
    var i;
    for (i = 0; i < saveData.activeDecors.length; i += 1) {
      if (saveData.activeDecors[i] === decorId) {
        idx = i;
        break;
      }
    }
    if (idx !== -1) {
      saveData.activeDecors.splice(idx, 1);
      return { ok: true, active: false };
    }
    saveData.activeDecors.push(decorId);
    return { ok: true, active: true };
  }

  // =========================================================================
  // Rival AI Personality Profiles (12 distinct mechanical archetypes)
  // =========================================================================

  function buildRivalAiProfile(rival) {
    var id = rival ? clamp(safeNum(rival.id, 1), 1, 12) : 1;
    var tier = (id - 1) / 11; // 0.0 -> 1.0
    var style = (rival && rival.aiStyle) ? rival.aiStyle : 'cautious_learner';

    var profile = {
      id: id,
      tier: tier,
      style: style,
      favoredFood: (rival && rival.favoredFood) ? rival.favoredFood : 'fresh_tripe',
      decisionInterval: 0.88 - tier * 0.48,   // 0.88s down to 0.40s
      stealAggro: 0.25 + tier * 0.52,         // 0.25 -> 0.77
      cornerPreference: 0.22,
      centerPreference: 0.35,
      cornerHarvestWeight: 1.0,
      centerHarvestWeight: 1.0,
      favoredCategory: null,
      slipperyFocus: false,
      blindAccuracy: false,
      adaptiveMode: false,
      skillInterval: 16.5 - tier * 6.5,       // 16.5s -> 10.0s
      clashPushRate: 0.24 + tier * 0.24,      // 0.24 -> 0.48 (smooth, zero binary cliff)
      gripBonus: 1.00 + tier * 0.30,
      targetMinProgress: 0.84,
      preferredSkills: ['ladle_scoop', 'plum_splash', 'chili_boil', 'garlic_stuff']
    };

    if (style === 'cautious_learner') {
      profile.stealAggro = 0.20;
      profile.decisionInterval = 0.96;
      profile.skillInterval = 20.0;
    } else if (style === 'corner_hoarder') {
      profile.cornerPreference = 0.86;
      profile.centerPreference = 0.05;
      profile.cornerHarvestWeight = 5.8;
      profile.centerHarvestWeight = 0.18;
      profile.preferredSkills = ['plum_splash', 'ladle_scoop'];
    } else if (style === 'meat_rusher' || style === 'meat_hunter') {
      profile.centerPreference = 0.56;
      profile.stealAggro += 0.10;
      profile.favoredCategory = 'marbled_meat';
      profile.preferredSkills = ['garlic_stuff', 'ladle_scoop', 'plum_splash'];
    } else if (style === 'center_brawler' || style === 'garlic_troll') {
      profile.centerPreference = 0.74;
      profile.centerHarvestWeight = 2.0;
      profile.stealAggro += 0.16;
      profile.preferredSkills = ['garlic_stuff', 'garlic_stuff', 'chili_boil'];
    } else if (style === 'agile_sniper' || style === 'plum_prankster') {
      profile.decisionInterval *= 0.82;
      profile.stealAggro += 0.16;
      profile.targetMinProgress = 0.86;
      profile.favoredCategory = 'bouncy_balls';
      profile.preferredSkills = ['plum_splash', 'plum_splash', 'ladle_scoop'];
    } else if (style === 'timing_perfectionist') {
      profile.targetMinProgress = 0.94;
      profile.favoredCategory = 'crispy_offal';
      profile.preferredSkills = ['plum_splash', 'plum_splash', 'garlic_stuff'];
    } else if (style === 'slippery_specialist') {
      profile.gripBonus += 0.35;
      profile.slipperyFocus = true;
      profile.preferredSkills = ['ladle_scoop', 'garlic_stuff'];
    } else if (style === 'precision_timer') {
      profile.targetMinProgress = 0.93;
      profile.favoredCategory = 'marbled_meat';
      profile.decisionInterval *= 0.84;
      profile.preferredSkills = ['plum_splash', 'garlic_stuff'];
    } else if (style === 'ladle_sweeper') {
      profile.skillInterval *= 0.72;
      profile.preferredSkills = ['ladle_scoop', 'ladle_scoop', 'plum_splash'];
    } else if (style === 'chili_aggressor' || style === 'chili_queen') {
      profile.centerPreference = 0.72;
      profile.blindAccuracy = true;
      profile.skillInterval *= 0.82;
      profile.preferredSkills = ['chili_boil', 'chili_boil', 'chili_boil', 'garlic_stuff'];
    } else if (style === 'adaptive_master') {
      profile.stealAggro += 0.14;
      profile.decisionInterval *= 0.84;
      profile.adaptiveMode = true;
      profile.preferredSkills = ['plum_splash', 'garlic_stuff', 'ladle_scoop'];
    } else if (style === 'grandmaster_allround' || style === 'grandmaster') {
      profile.stealAggro = 0.84;
      profile.decisionInterval = 0.36;
      profile.cornerPreference = 0.36;
      profile.centerPreference = 0.44;
      profile.targetMinProgress = 0.90;
      profile.gripBonus = 1.45;
      profile.blindAccuracy = true;
      profile.adaptiveMode = true;
      profile.skillInterval = 9.2;
      profile.preferredSkills = ['ladle_scoop', 'garlic_stuff', 'chili_boil', 'plum_splash'];
    }

    return profile;
  }

  function ensureSaveInPlace(target) {
    var norm = normalizeSave(target);
    if (!target || typeof target !== 'object') {
      return norm;
    }
    var k;
    for (k in norm) {
      if (hasOwn(norm, k)) {
        target[k] = norm[k];
      }
    }
    return target;
  }

  // =========================================================================
  // Core Simulation Engine (`createEngine`)
  // =========================================================================

  function createEngine(options) {
    var opts = options || {};
    var loc = getLocale(opts.locale);
    var onEventCb = typeof opts.onEvent === 'function' ? opts.onEvent : null;
    var saveRef = opts.save ? ensureSaveInPlace(opts.save) : createDefaultSave();

    var state = null;
    var rng = null;
    var nextItemUid = 1;
    var nextPacketSeq = 1;

    function emit(type, payload) {
      if (onEventCb) {
        onEventCb(type, payload || {});
      }
    }

    function getBrothDef(brothId) {
      var b = findById(loc.BROTHS, brothId);
      if (b) { return b; }
      if (loc.BROTHS && loc.BROTHS.length) { return loc.BROTHS[0]; }
      return {
        id: 'sichuan_red',
        heatProfile: { center: 1.60, cross: 1.00, corner: 0.55, boilRate: 1.10, crispyBonus: 1.12 }
      };
    }

    function getChopstickDef(chopId) {
      var c = findById(loc.CHOPSTICKS, chopId);
      if (c) { return c; }
      if (loc.CHOPSTICKS && loc.CHOPSTICKS.length) { return loc.CHOPSTICKS[0]; }
      return { id: 'bamboo_starter', gripBonus: 1.0, clashPower: 1, reachBonus: 1.0, crispyWindowBonus: 1.0 };
    }

    function getSauceDef(sauceId) {
      var s = findById(loc.SAUCES, sauceId);
      if (s) { return s; }
      if (loc.SAUCES && loc.SAUCES.length) { return loc.SAUCES[0]; }
      return { id: 'oil' };
    }

    function getSkillDef(skillId) {
      var sk = findById(loc.SKILLS, skillId);
      if (sk) { return sk; }
      return { id: skillId, cooldownSec: 15, durationSec: 3.0 };
    }

    function getIngredientDef(ingId) {
      var ing = findById(loc.INGREDIENTS, ingId);
      if (ing) { return ing; }
      if (loc.INGREDIENTS && loc.INGREDIENTS.length) { return loc.INGREDIENTS[0]; }
      return {
        id: 'fresh_tripe',
        category: 'crispy_offal',
        spriteKey: 'tripe_raw',
        cookedSpriteKey: 'tripe_crispy',
        idealSec: 7.5,
        toleranceSec: 1.1,
        slipperiness: 0.2,
        baseScore: 140,
        unlockNight: 1
      };
    }

    function getRivalDef(rivalId) {
      var list = loc.RIVALS || [];
      var i;
      for (i = 0; i < list.length; i += 1) {
        if (list[i] && list[i].id === rivalId) {
          return list[i];
        }
      }
      return list[0] || { id: 1, aiStyle: 'cautious_learner', favoredFood: 'marbled_beef', rewardCoins: 180 };
    }

    function getDailyParam(key, fallback) {
      if (state && state.dailyModifier && state.dailyModifier.paramKey === key) {
        return state.dailyModifier.paramVal;
      }
      return fallback;
    }

    function getSauceBuffMult() {
      return getDailyParam('sauceBuffMult', 1.0);
    }

    function createStick(side, chopId) {
      var homeY = side === 'player' ? 0.78 : -0.78;
      return {
        side: side,
        x: 0,
        y: homeY,
        targetX: 0,
        targetY: homeY,
        tipX: 0,
        tipY: homeY,
        vx: 0,
        vy: 0,
        zLift: 0,
        grabbing: false,
        heldUid: null,
        stunTimer: 0,
        garlicStunTimer: 0,
        garlicTrapActive: false,
        chiliSneezeTimer: 0,
        plumSlowTimer: 0,
        clashTimer: 0,
        dipVel: 0,
        lastDipDir: 0,
        dipAccum: 0,
        telegraphUid: null,
        telegraphX: 0,
        telegraphY: 0,
        telegraphTimer: 0,
        telegraphMaxTimer: 0.50,
        chopstickId: chopId || 'bamboo_starter'
      };
    }

    function createCells(broth) {
      var hp = (broth && broth.heatProfile) ? broth.heatProfile : { center: 1.60, cross: 1.00, corner: 0.55, boilRate: 1.10 };
      var cells = [];
      var i;
      for (i = 0; i < 9; i += 1) {
        var meta = CELL_COORDS[i];
        var zoneHeat = meta.zone === 'center' ? hp.center : (meta.zone === 'cross' ? hp.cross : hp.corner);
        cells.push({
          idx: i,
          row: meta.row,
          col: meta.col,
          zone: meta.zone,
          cx: meta.cx,
          cy: meta.cy,
          baseHeatMult: zoneHeat,
          effectiveHeat: zoneHeat,
          stealCover: meta.cover,
          rivalFocus: meta.rivalFocus,
          plumFrostTimer: 0,
          chiliSurgeTimer: 0,
          bubbleIntensity: zoneHeat * safeNum(hp.boilRate, 1.0),
          oilSplash: 0,
          mercyReserved: false
        });
      }
      return cells;
    }

    function getUnlockedIngredientPool(mode, night) {
      var all = loc.INGREDIENTS || [];
      if (mode === 'sandbox' || mode === 'daily' || mode === 'online_1v1' || mode === 'local_2p') {
        return all.slice(0);
      }
      var maxUnlock;
      if (mode === 'story') {
        maxUnlock = Math.max(night, 1);
      } else if (mode === 'endless') {
        maxUnlock = Math.max(20, safeNum(saveRef.maxNightCleared, 0) + 12);
      } else {
        maxUnlock = Math.max(10, (state ? state.rivalId : 1) * 8);
      }
      var pool = [];
      var i;
      for (i = 0; i < all.length; i += 1) {
        if (safeNum(all[i].unlockNight, 1) <= maxUnlock) {
          pool.push(all[i]);
        }
      }
      return pool.length ? pool : all.slice(0, 6);
    }

    function pickWeightedIngredient(pool) {
      if (!pool || !pool.length) {
        return getIngredientDef('fresh_tripe');
      }
      var offalW = getDailyParam('offalWeight', 1.0);
      var meatW = getDailyParam('meatWeight', 1.0);
      var totalW = 0;
      var weights = [];
      var i;
      for (i = 0; i < pool.length; i += 1) {
        var w = 1.0;
        if (pool[i].category === 'crispy_offal') { w *= offalW; }
        if (pool[i].category === 'marbled_meat') { w *= meatW; }
        if (state && state.dailyConfig && arrContains(state.dailyConfig.featuredIngredients, pool[i].id)) {
          w *= 1.6;
        }
        weights.push(w);
        totalW += w;
      }
      var r = rng.next() * totalW;
      var acc = 0;
      for (i = 0; i < pool.length; i += 1) {
        acc += weights[i];
        if (r <= acc) {
          return pool[i];
        }
      }
      return pool[pool.length - 1];
    }

    function fillTray(trayArr, pool) {
      var targetLen = 4;
      var uniqPool = (pool && pool.length) ? pool.length : 0;
      var attempts = 0;
      while (trayArr.length < targetLen) {
        var ing = pickWeightedIngredient(pool);
        if (uniqPool >= targetLen && arrContains(trayArr, ing.id) && attempts < 40) {
          attempts += 1;
          continue;
        }
        attempts = 0;
        trayArr.push(ing.id);
      }
    }

    function buildStoryOrders(night, storyData, pool) {
      var orders = [];
      var count = night <= 5 ? 3 : (night <= 35 ? 4 : 5);
      var i;
      if (storyData && storyData.orderFood) {
        var heroIng = getIngredientDef(storyData.orderFood);
        orders.push({
          uid: 1,
          ingredientId: heroIng.id,
          category: heroIng.category,
          required: 1,
          completed: 0,
          done: false,
          isHero: true
        });
      }
      while (orders.length < count) {
        var pick = pickWeightedIngredient(pool);
        orders.push({
          uid: orders.length + 1,
          ingredientId: pick.id,
          category: pick.category,
          required: 1,
          completed: 0,
          done: false,
          isHero: false
        });
      }
      for (i = 0; i < orders.length; i += 1) {
        orders[i].uid = i + 1;
      }
      return orders;
    }

    function computeItemWindows(item, side) {
      var broth = getBrothDef(state.brothId);
      var stick = side === 'rival' ? state.rivalStick : state.playerStick;
      var chop = getChopstickDef(stick ? stick.chopstickId : 'bamboo_starter');
      var sauceId = side === 'rival' ? state.rivalSauceId : state.playerSauceId;
      var sauceMult = getSauceBuffMult();

      // Widened golden perfect window (~1.15s effective for center fresh_tripe)
      var baseHalf = clamp(0.15 + (item.toleranceSec / Math.max(1, item.idealSec)) * 0.42, 0.17, 0.27);
      var dipMult = 1.0 + Math.min(item.dipCount, 7) * (0.15 / 7);
      if (item.dipCount >= 3) {
        dipMult += 0.03;
      }
      var brothWin = broth.id === 'canton_gold' ? 1.22 : 1.0;
      var sauceWin = 1.0;
      if (sauceId === 'oil' && item.cellIdx === 4) {
        sauceWin = 1.0 + 0.10 * sauceMult;
      }
      var feverWin = state.feverTimer > 0 ? 1.35 : 1.0;
      var dailyWin = getDailyParam('windowMult', 1.0);
      var chopWin = safeNum(chop.crispyWindowBonus, 1.0);

      var totalMult = dipMult * brothWin * sauceWin * feverWin * dailyWin * chopWin;
      var winHalf = clamp(baseHalf * totalMult, 0.15, 0.36);
      var peakHalf = clamp(0.118 * (1 + (totalMult - 1) * 0.40), 0.11, 0.185);
      var winLow = 1.0 - winHalf;
      var winHigh = 1.0 + winHalf;
      var overcookAt = Math.max(1.36, winHigh + 0.03);

      return {
        winLow: winLow,
        winHigh: winHigh,
        peakLow: 1.0 - peakHalf,
        peakHigh: 1.0 + peakHalf,
        overcookAt: overcookAt
      };
    }

    function refreshItemState(item) {
      var side = item.owner === 'rival' ? 'rival' : 'player';
      var w = computeItemWindows(item, side);
      item.progress = item.cookSec / Math.max(0.5, item.idealSec);
      item.isPerfect = false;

      if (item.progress < 0.45) {
        item.state = 'raw';
        item.quality = 'raw';
      } else if (item.progress < w.winLow) {
        item.state = 'simmering';
        item.quality = 'simmering';
      } else if (item.progress <= w.overcookAt) {
        item.state = 'crispy';
        if (item.progress >= w.peakLow && item.progress <= w.peakHigh) {
          item.isPerfect = true;
          item.quality = 'perfect_crispy';
        } else {
          item.quality = 'crispy';
        }
      } else {
        item.state = 'overcooked';
        item.quality = item.progress > 1.65 ? 'burnt' : 'overcooked';
      }
      return item.state;
    }

    function spawnItem(ingredientId, cellIdx, owner, customPos) {
      var ing = getIngredientDef(ingredientId);
      var idx = clamp(Math.floor(safeNum(cellIdx, 4)), 0, 8);
      var cell = state.cells[idx];
      var jx = customPos ? clamp(safeNum(customPos.x, cell.cx), -0.92, 0.92) : clamp(cell.cx + rng.range(-0.14, 0.14), -0.92, 0.92);
      var jy = customPos ? clamp(safeNum(customPos.y, cell.cy), -0.92, 0.92) : clamp(cell.cy + rng.range(-0.14, 0.14), -0.92, 0.92);

      var item = {
        uid: nextItemUid,
        ingredientId: ing.id,
        category: ing.category || 'crispy_offal',
        spriteKey: ing.spriteKey || 'tripe_raw',
        cookedSpriteKey: ing.cookedSpriteKey || ing.spriteKey || 'tripe_crispy',
        cellIdx: idx,
        x: jx,
        y: jy,
        vx: rng.range(-0.04, 0.04),
        vy: rng.range(-0.04, 0.04),
        cookSec: 0,
        idealSec: safeNum(ing.idealSec, 7.5),
        toleranceSec: safeNum(ing.toleranceSec, 1.1),
        slipperiness: clamp(safeNum(ing.slipperiness, 0.2), 0.05, 0.90),
        baseScore: safeNum(ing.baseScore, 140),
        progress: 0,
        state: 'raw',
        quality: 'raw',
        isPerfect: false,
        owner: owner || 'shared',
        dipCount: 0,
        dipBoostTimer: 0,
        heldBy: null,
        wobblePhase: rng.range(0, Math.PI * 2),
        plumFrozen: false,
        mercyTarget: false,
        burntTimer: 0
      };
      nextItemUid += 1;

      state.items.push(item);
      cell.oilSplash = Math.min(1.0, cell.oilSplash + 0.65);

      emit('drop', { side: owner || 'shared', item: item, cellIdx: idx });
      return item;
    }

    function findItemByUid(uid) {
      var i;
      if (!state || uid === null || uid === undefined) { return null; }
      for (i = 0; i < state.items.length; i += 1) {
        if (state.items[i].uid === uid) {
          return state.items[i];
        }
      }
      return null;
    }

    function removeItemByUid(uid) {
      var i;
      for (i = 0; i < state.items.length; i += 1) {
        if (state.items[i].uid === uid) {
          var removed = state.items.splice(i, 1)[0];
          if (state.playerStick.heldUid === uid) {
            state.playerStick.heldUid = null;
            state.playerStick.grabbing = false;
          }
          if (state.rivalStick.heldUid === uid) {
            state.rivalStick.heldUid = null;
            state.rivalStick.grabbing = false;
          }
          if (state.rivalStick.telegraphUid === uid) {
            state.rivalStick.telegraphUid = null;
            state.rivalStick.telegraphTimer = 0;
          }
          return removed;
        }
      }
      return null;
    }

    function addBoilAndFever(side, boilGain, feverGain) {
      var mult = getDailyParam('feverGainMult', 1.0);
      var broth = getBrothDef(state.brothId);
      if (broth.id === 'northeast_brass') {
        mult *= 1.20;
      }
      var sauceId = side === 'rival' ? state.rivalSauceId : state.playerSauceId;
      if (sauceId === 'dry') {
        mult *= (1.0 + 0.15 * getSauceBuffMult());
      }
      var bGain = boilGain * mult;
      var fGain = (feverGain !== undefined ? feverGain : boilGain * 0.48) * mult;

      if (side === 'player') {
        state.boilMeter = clamp(state.boilMeter + bGain, 0, 100);
        if (state.feverTimer <= 0) {
          state.feverMeter = clamp(state.feverMeter + fGain, 0, 100);
          if (state.feverMeter >= 100) {
            var moodBonus = getActiveDecorMoodBonus(saveRef, loc);
            var feverDur = FEVER_DURATION_SEC + clamp(moodBonus / 181, 0, 1) * 0.8;
            state.feverMeter = 0;
            state.feverTimer = feverDur;
            state.matchStats.feverTriggers += 1;
            emit('fever_start', { side: 'player', duration: feverDur });
          }
        }
      } else {
        state.rivalBoilMeter = clamp(state.rivalBoilMeter + bGain, 0, 100);
      }
    }

    function registerEndlessStrike(reason) {
      if (!state || state.mode !== 'endless' || state.phase !== 'playing') { return; }
      state.endlessStrikes += 1;
      var livesLeft = Math.max(0, state.endlessMaxStrikes - state.endlessStrikes);
      emit('endless_strike', {
        strikes: state.endlessStrikes,
        maxStrikes: state.endlessMaxStrikes,
        livesLeft: livesLeft,
        reason: reason || 'lost_dish'
      });
      if (state.endlessStrikes >= state.endlessMaxStrikes) {
        finishMatch('endless_over');
      }
    }

    function start(overrideOpts) {
      var cfg = overrideOpts ? shallowCopy(overrideOpts) : {};
      if (cfg.save) {
        saveRef = ensureSaveInPlace(cfg.save);
      }
      var mode = cfg.mode || opts.mode || 'brawl';
      var night = clamp(Math.floor(safeNum(cfg.night !== undefined ? cfg.night : opts.night, saveRef.storyNight || 1)), 1, 100);
      var rivalId = clamp(Math.floor(safeNum(cfg.rivalId !== undefined ? cfg.rivalId : opts.rivalId, 1)), 1, 12);

      var dailyConfig = null;
      var seedVal = safeNum(cfg.seed !== undefined ? cfg.seed : opts.seed, 0);
      var brothId = cfg.brothId || opts.brothId || saveRef.equippedBroth || 'sichuan_red';
      var chopstickId = cfg.chopstickId || opts.chopstickId || saveRef.equippedChopstick || 'bamboo_starter';
      var sauceId = cfg.sauceId || opts.sauceId || saveRef.equippedSauce || 'oil';
      var rivalSauceId = cfg.rivalSauceId || opts.rivalSauceId || 'sesame';
      var recommendedBrothId = null;

      if (mode === 'daily') {
        dailyConfig = getDailyPotConfig(cfg.dailyDate || opts.dailyDate, loc);
        seedVal = dailyConfig.seed;
        brothId = dailyConfig.brothId;
        rivalId = dailyConfig.rivalId;
      } else if (mode === 'story') {
        var actInfo = getNightAct(night, loc);
        recommendedBrothId = actInfo && actInfo.brothFocus ? actInfo.brothFocus : null;
        // Respect player's equipped broth choice (do NOT silently override!)
        if (hasOwn(STORY_MILESTONE_RIVALS, String(night))) {
          rivalId = STORY_MILESTONE_RIVALS[String(night)];
        } else {
          var storyActIdx = clamp(Math.floor((night - 1) / 10), 0, 9);
          rivalId = clamp(storyActIdx + 1, 1, 10);
        }
        if (!seedVal) {
          seedVal = hashString('yumo-story-night-' + night);
        }
      } else if (mode === 'endless') {
        rivalId = clamp(Math.floor(safeNum(cfg.rivalId !== undefined ? cfg.rivalId : opts.rivalId, 1)), 1, 12);
        if (!seedVal) {
          seedVal = hashString('yumo-endless-' + Date.now());
        }
      } else if (!seedVal) {
        seedVal = hashString('yumo-match-' + mode + '-' + rivalId + '-' + Date.now());
      }

      rng = createRng(seedVal);
      nextItemUid = 1;
      nextPacketSeq = 1;

      var broth = getBrothDef(brothId);
      var rival = getRivalDef(rivalId);
      var storyData = mode === 'story' && loc.NIGHT_STORIES ? (loc.NIGHT_STORIES[night] || loc.NIGHT_STORIES[String(night)] || null) : null;
      var nightGuest = mode === 'story' ? resolveNightGuest(night, loc) : null;
      var timeLimit = (mode === 'sandbox' || mode === 'endless') ? 0 : safeNum(cfg.timeLimit !== undefined ? cfg.timeLimit : opts.timeLimit, DEFAULT_MATCH_SEC);
      var endlessMaxStrikes = clamp(Math.floor(safeNum(cfg.endlessMaxStrikes, ENDLESS_MAX_STRIKES)), 1, 10);

      state = {
        version: ENGINE_VERSION,
        mode: mode,
        phase: 'playing', // 'playing' | 'paused' | 'ended'
        seed: seedVal,
        elapsed: 0,
        timeLimit: timeLimit,
        timeLeft: timeLimit,
        hitstopTimer: 0,
        clashCooldownTimer: 0,

        night: night,
        nightAct: mode === 'story' ? getNightAct(night, loc) : null,
        storyData: storyData,
        nightGuest: nightGuest,
        recommendedBrothId: recommendedBrothId,
        orders: [],
        mercyPrompted: false,
        mercyResolved: false,
        mercyChoiceDecision: null,
        mercyItemUid: null,
        mercyActionType: mode === 'story' ? getMercyActionType(night) : null,

        endlessWave: 1,
        endlessWaveTimer: ENDLESS_WAVE_SEC,
        endlessStrikes: 0,
        endlessMaxStrikes: endlessMaxStrikes,
        endlessHeatScale: 1.0,

        dailyConfig: dailyConfig,
        dailyDateKey: dailyConfig ? dailyConfig.dateKey : null,
        dailyModifier: dailyConfig ? dailyConfig.modifier : null,

        brothId: broth.id,
        playerSauceId: sauceId,
        rivalSauceId: rivalSauceId,
        rivalId: rival.id,
        rival: rival,
        rivalAi: buildRivalAiProfile(rival),
        rivalAiEnabled: (mode === 'brawl' || mode === 'daily' || mode === 'story' || mode === 'endless'),
        isHost: cfg.isHost !== undefined ? Boolean(cfg.isHost) : (opts.isHost !== undefined ? Boolean(opts.isHost) : true),

        cells: createCells(broth),
        items: [],
        playerStick: createStick('player', chopstickId),
        rivalStick: createStick('rival', mode === 'local_2p' || mode === 'online_1v1' ? (cfg.rivalChopstickId || 'red_lacquer_long') : 'red_lacquer_long'),

        playerTray: [],
        rivalTray: [],
        ingredientPool: [],

        score: 0,
        rivalScore: 0,
        combo: 0,
        maxCombo: 0,
        rivalCombo: 0,
        rivalMaxCombo: 0,
        sesameShieldUsed: false,
        tomyumChainCount: 0,

        boilMeter: mode === 'sandbox' ? 100 : 30,
        rivalBoilMeter: 20,
        feverMeter: 0,
        feverTimer: 0,

        chiliCloudTimer: 0,
        chiliCloudOwner: null,
        cornerRevealTimer: 0,

        skillCooldowns: {
          ladle_scoop: 0,
          plum_splash: 0,
          chili_boil: 0,
          garlic_stuff: 0
        },
        rivalSkillCooldowns: {
          ladle_scoop: 3,
          plum_splash: 4,
          chili_boil: 5,
          garlic_stuff: 6
        },

        clash: {
          active: false,
          itemUid: null,
          x: 0,
          y: 0,
          tug: 0.5,
          timer: 0,
          maxTimer: 1.6,
          playerTaps: 0,
          rivalTaps: 0,
          initiator: null
        },

        aiClock: {
          decisionTimer: 0.65,
          skillTimer: 8.5,
          dropTimer: 1.4,
          chaseUid: null,
          lastPlayerZones: [],
          lastPlayerCategories: []
        },

        spawnTimer: 1.2,
        matchResult: null,
        matchStats: {
          crispyCount: 0,
          goldCrispyCount: 0,
          overcookedCount: 0,
          burntCount: 0,
          steals: 0,
          robbed: 0,
          clashesWon: 0,
          clashesLost: 0,
          clashesSplit: 0,
          feverTriggers: 0,
          slipperyStreak: 0,
          slipperyStreakBest: 0,
          centerStreak: 0,
          centerStreakBest: 0,
          cornerCrispyCount: 0,
          ladleMaxHaul: 0,
          plumSaves: 0,
          chiliStuns: 0,
          garlicInterrupts: 0,
          dipsCount: 0
        },
        rivalMatchStats: {
          crispyCount: 0,
          goldCrispyCount: 0,
          overcookedCount: 0,
          burntCount: 0,
          steals: 0,
          robbed: 0,
          clashesWon: 0,
          clashesLost: 0,
          clashesSplit: 0,
          maxCombo: 0
        }
      };

      state.ingredientPool = getUnlockedIngredientPool(mode, night);
      fillTray(state.playerTray, state.ingredientPool);
      fillTray(state.rivalTray, state.ingredientPool);

      if (mode === 'story') {
        state.orders = buildStoryOrders(night, storyData, state.ingredientPool);
      }

      if (!cfg.skipStarterItems) {
        spawnItem('fresh_tripe', 4, 'player', { x: -0.05, y: 0.04 });
        var rivalStartCell = (state.rivalAi && state.rivalAi.cornerPreference >= 0.70) ? 2 : 1;
        spawnItem(rival.favoredFood || 'marbled_beef', rivalStartCell, state.rivalAiEnabled || mode === 'local_2p' || mode === 'online_1v1' ? 'rival' : 'shared');
        spawnItem('lotus_root', 0, 'player');
      }

      emit('match_start', {
        mode: mode,
        brothId: state.brothId,
        rival: rival,
        night: night,
        nightGuest: nightGuest,
        dailyModifier: state.dailyModifier
      });

      return state;
    }

    function updateCells(dt) {
      var globalHeat = getDailyParam('globalHeatMult', 1.0);
      if (state.mode === 'endless') {
        globalHeat *= state.endlessHeatScale;
      }
      var dailyCenterHeat = getDailyParam('centerHeat', 0);
      var broth = getBrothDef(state.brothId);
      var boilRate = safeNum(broth.heatProfile && broth.heatProfile.boilRate, 1.0);
      var i;

      for (i = 0; i < 9; i += 1) {
        var c = state.cells[i];
        if (c.plumFrostTimer > 0) {
          c.plumFrostTimer = Math.max(0, c.plumFrostTimer - dt);
        }
        if (c.chiliSurgeTimer > 0) {
          c.chiliSurgeTimer = Math.max(0, c.chiliSurgeTimer - dt);
        }
        if (c.oilSplash > 0) {
          c.oilSplash = Math.max(0, c.oilSplash - dt * 1.8);
        }

        var h = c.baseHeatMult * globalHeat;
        if (i === 4 && dailyCenterHeat > 0) {
          h = dailyCenterHeat * globalHeat;
        }
        if (c.chiliSurgeTimer > 0) {
          h = Math.max(h, 2.40);
        }
        if (c.plumFrostTimer > 0) {
          h *= 0.30;
        }
        c.effectiveHeat = h;
        c.bubbleIntensity = clamp(h * boilRate * (state.feverTimer > 0 ? 1.35 : 1.0), 0.15, 2.5);
      }
    }

    function updateItems(dt) {
      var i;
      var toRemove = [];
      var triggerNaturalMercyLeave = false;

      for (i = 0; i < state.items.length; i += 1) {
        var item = state.items[i];
        var cell = state.cells[item.cellIdx];

        item.wobblePhase += dt * (2.2 + cell.bubbleIntensity * 1.6);

        if (item.dipBoostTimer > 0) {
          item.dipBoostTimer = Math.max(0, item.dipBoostTimer - dt);
        }

        if (item.heldBy) {
          var holder = item.heldBy === 'player' ? state.playerStick : state.rivalStick;
          item.x = clamp(holder.tipX, -0.92, 0.92);
          item.y = clamp(holder.tipY, -0.92, 0.92);
          item.cellIdx = getCellAt(item.x, item.y);
          cell = state.cells[item.cellIdx];
        } else {
          var dx = cell.cx - item.x;
          var dy = cell.cy - item.y;
          item.vx += (dx * 3.8 + Math.cos(item.wobblePhase) * 0.08 * cell.bubbleIntensity) * dt;
          item.vy += (dy * 3.8 + Math.sin(item.wobblePhase * 1.13) * 0.08 * cell.bubbleIntensity) * dt;
          item.vx *= Math.max(0, 1 - dt * 4.5);
          item.vy *= Math.max(0, 1 - dt * 4.5);
          item.x = clamp(item.x + item.vx * dt, -0.92, 0.92);
          item.y = clamp(item.y + item.vy * dt, -0.92, 0.92);
          item.cellIdx = getCellAt(item.x, item.y);
          cell = state.cells[item.cellIdx];
        }

        var clashLocked = state.clash.active && state.clash.itemUid === item.uid;
        if (!clashLocked) {
          var dipSpeed = (item.dipBoostTimer > 0 || item.dipCount > 0) ? 1.22 : 1.0;
          if (item.mercyTarget && !state.mercyResolved) {
            if (state.mercyActionType === 'leave') {
              // Ripens gently past crispy (~7-9s) when left untouched -> natural warmth!
              item.cookSec += dt * Math.max(0.45, cell.effectiveHeat) * 0.60;
              if (item.cookSec / Math.max(0.5, item.idealSec) >= 1.36) {
                triggerNaturalMercyLeave = true;
              }
            } else {
              // Serve-type mercy item stays glowing crispy ready for lift-to-serve or button
              if (item.progress >= 0.96) {
                item.cookSec = item.idealSec * 0.98;
              } else {
                item.cookSec += dt * cell.effectiveHeat * dipSpeed;
              }
            }
          } else {
            item.cookSec += dt * cell.effectiveHeat * dipSpeed;
          }
        }

        var prevState = item.state;
        refreshItemState(item);

        if (prevState !== 'crispy' && item.state === 'crispy') {
          emit('crispy_ready', {
            uid: item.uid,
            cellIdx: item.cellIdx,
            side: item.owner,
            ingredientId: item.ingredientId,
            x: item.x,
            y: item.y
          });
        }

        if (prevState !== 'overcooked' && item.state === 'overcooked' && !item.mercyTarget) {
          emit('overcook', { item: item, cellIdx: item.cellIdx });
        }

        if (item.quality === 'burnt') {
          item.burntTimer += dt;
          if (item.burntTimer >= 1.2 && !item.mercyTarget) {
            toRemove.push(item.uid);
          }
        }
      }

      if (triggerNaturalMercyLeave && !state.mercyResolved) {
        resolveMercyChoice('leave', { viaNaturalLeave: true });
      }

      for (i = 0; i < toRemove.length; i += 1) {
        var burntItem = removeItemByUid(toRemove[i]);
        if (burntItem && burntItem.owner === 'player') {
          state.matchStats.burntCount += 1;
          state.combo = 0;
          state.matchStats.centerStreak = 0;
          emit('burnt', { item: burntItem });
          registerEndlessStrike('burnt');
        } else if (burntItem && burntItem.owner === 'rival') {
          state.rivalMatchStats.burntCount += 1;
        }
      }
    }

    function updateStick(stick, dt) {
      if (stick.stunTimer > 0) {
        stick.stunTimer = Math.max(0, stick.stunTimer - dt);
      }
      if (stick.garlicStunTimer > 0) {
        stick.garlicStunTimer = Math.max(0, stick.garlicStunTimer - dt);
      }
      if (stick.chiliSneezeTimer > 0) {
        stick.chiliSneezeTimer = Math.max(0, stick.chiliSneezeTimer - dt);
      }
      if (stick.plumSlowTimer > 0) {
        stick.plumSlowTimer = Math.max(0, stick.plumSlowTimer - dt);
      }
      if (stick.clashTimer > 0) {
        stick.clashTimer = Math.max(0, stick.clashTimer - dt);
      }

      var stunned = (stick.stunTimer > 0 || stick.garlicStunTimer > 0 || stick.chiliSneezeTimer > 0);
      if (stunned) {
        if (stick.heldUid !== null) {
          var dropped = findItemByUid(stick.heldUid);
          if (dropped) {
            dropped.heldBy = null;
          }
          stick.heldUid = null;
          stick.grabbing = false;
        }
        if (stick.telegraphUid !== null) {
          stick.telegraphUid = null;
          stick.telegraphTimer = 0;
        }
      }

      var chop = getChopstickDef(stick.chopstickId);
      var speedScale = safeNum(chop.reachBonus, 1.0);
      var cellIdx = getCellAt(stick.tipX, stick.tipY);
      if (stick.plumSlowTimer > 0 || (state.cells[cellIdx] && state.cells[cellIdx].plumFrostTimer > 0 && stick.side === 'rival')) {
        speedScale *= 0.40;
      }

      var stiffness = 220 * speedScale;
      var damping = 24;
      var ax = (stick.targetX - stick.x) * stiffness - stick.vx * damping;
      var ay = (stick.targetY - stick.y) * stiffness - stick.vy * damping;

      if (stunned) {
        ax *= 0.25;
        ay *= 0.25;
      }

      stick.vx = clamp(stick.vx + ax * dt, -10, 10);
      stick.vy = clamp(stick.vy + ay * dt, -10, 10);
      stick.x = clamp(stick.x + stick.vx * dt, -1.25, 1.25);
      stick.y = clamp(stick.y + stick.vy * dt, -1.25, 1.25);
      stick.tipX = stick.x;
      stick.tipY = stick.y;

      stick.zLift = Math.max(0, stick.zLift - dt * 4.2);

      // Automatic 7-Up 8-Down dip detection while holding an item
      if (stick.heldUid !== null && !stunned) {
        var dir = stick.vy > 0.35 ? 1 : (stick.vy < -0.35 ? -1 : 0);
        if (dir !== 0 && stick.lastDipDir !== 0 && dir !== stick.lastDipDir) {
          stick.dipAccum += 1;
          if (stick.dipAccum >= 1) {
            stick.dipAccum = 0;
            dipItem(stick.side, stick.heldUid);
          }
        }
        if (dir !== 0) {
          stick.lastDipDir = dir;
        }
        stick.dipVel = Math.abs(stick.vy);
      } else {
        stick.dipVel = 0;
      }
    }

    function computeScoreForHarvest(side, item, extraMult) {
      var broth = getBrothDef(state.brothId);
      var sauceId = side === 'rival' ? state.rivalSauceId : state.playerSauceId;
      var sauceMult = getSauceBuffMult();
      var cell = state.cells[item.cellIdx];

      // Calibrated score curve:
      // Novice (~12-16 bites): 700-1,400 (C/B)
      // Skilled (~22-30 bites + 1 Fever): 2,000-3,400 (A/S)
      // Mastery (~36+ bites + 2 Fevers + clashes): 4,200+ (SS)
      var qualityMult = 0.03;
      if (item.quality === 'perfect_crispy') {
        qualityMult = 0.25;
      } else if (item.quality === 'crispy') {
        qualityMult = 0.175;
      } else if (item.quality === 'simmering') {
        qualityMult = 0.085;
      } else if (item.quality === 'overcooked') {
        qualityMult = 0.045;
      } else if (item.quality === 'burnt') {
        qualityMult = 0.0;
      }

      var zoneMult = 1.0;
      if (cell.zone === 'center' && (item.quality === 'crispy' || item.quality === 'perfect_crispy')) {
        zoneMult = 1.16;
        if (getDailyParam('centerHeat', 0) > 0 && item.quality === 'perfect_crispy') {
          zoneMult *= 1.22;
        }
      } else if (cell.zone === 'corner' && (item.quality === 'crispy' || item.quality === 'perfect_crispy')) {
        zoneMult = getDailyParam('cornerScoreMult', 1.0);
      }

      var catMult = 1.0;
      // Broth progression: sichuan_red (0) < canton_gold (2400) < northeast_brass (3600) < tomyum_amber (4800)
      if (broth.id === 'sichuan_red') {
        if (item.category === 'crispy_offal') { catMult *= 1.12; }
      } else if (broth.id === 'canton_gold') {
        catMult *= 1.05;
      } else if (broth.id === 'northeast_brass') {
        catMult *= 1.09;
        if (item.category === 'marbled_meat') { catMult *= 1.18; }
      } else if (broth.id === 'tomyum_amber') {
        catMult *= 1.18; // Endgame amber zest clearly beats canton_gold & northeast_brass
        if (item.category === 'bouncy_balls' || item.category === 'midnight_specials') {
          catMult *= 1.25;
        }
      }

      // Sauce faction synergies (balanced 4-way)
      if (sauceId === 'oil') {
        if (item.category === 'crispy_offal') { catMult *= (1.0 + 0.15 * sauceMult); }
        if (cell.zone === 'center' && (item.quality === 'crispy' || item.quality === 'perfect_crispy')) {
          catMult *= (1.0 + 0.08 * sauceMult);
        }
      } else if (sauceId === 'sesame') {
        if (item.category === 'marbled_meat') { catMult *= (1.0 + 0.15 * sauceMult); }
      } else if (sauceId === 'shacha') {
        if (item.category === 'bouncy_balls' || item.category === 'simmer_veggies') {
          catMult *= (1.0 + 0.16 * sauceMult);
        }
      }

      if (item.category === 'crispy_offal' && getDailyParam('offalWeight', 1.0) > 1.0) {
        catMult *= 1.22;
      }
      if (item.slipperiness >= 0.40 && getDailyParam('slipMod', 1.0) > 1.0) {
        catMult *= 1.35;
      }

      var blindMult = (state.chiliCloudTimer > 0 && state.chiliCloudOwner === side) ? 1.35 : 1.0;
      var feverMult = (side === 'player' && state.feverTimer > 0) ? 2.0 : 1.0;
      var comboVal = side === 'player' ? state.combo : state.rivalCombo;
      var comboMult = 1.0 + Math.min(comboVal, 12) * 0.025;

      var total = Math.round(item.baseScore * qualityMult * zoneMult * catMult * blindMult * feverMult * comboMult * safeNum(extraMult, 1.0));
      return Math.max(0, total);
    }

    function checkStoryOrderCompletion(item) {
      if (state.mode !== 'story' || !state.orders || !state.orders.length) {
        return;
      }
      if (item.quality !== 'crispy' && item.quality !== 'perfect_crispy') {
        return;
      }
      var i;
      for (i = 0; i < state.orders.length; i += 1) {
        var ord = state.orders[i];
        if (!ord.done && (ord.ingredientId === item.ingredientId || (!ord.isHero && ord.category === item.category))) {
          ord.completed += 1;
          if (ord.completed >= ord.required) {
            ord.done = true;
            emit('order_complete', { order: ord, item: item });
          }
          break;
        }
      }
    }

    function harvestItem(side, itemUid, harvestOpts) {
      if (!state || state.phase !== 'playing') { return { ok: false, reason: 'not_playing' }; }
      var hOpts = harvestOpts || {};
      var item = findItemByUid(itemUid);
      if (!item) { return { ok: false, reason: 'not_found' }; }

      var stick = side === 'rival' ? state.rivalStick : state.playerStick;
      if (!hOpts.bypassStun && (stick.stunTimer > 0 || stick.garlicStunTimer > 0 || stick.chiliSneezeTimer > 0)) {
        return { ok: false, reason: 'stunned' };
      }

      // Mercy item natural in-pot handling!
      if (item.mercyTarget && side === 'player' && !state.mercyResolved) {
        if (state.mercyActionType === 'serve') {
          // Serve-type Mercy (e.g. Night 40 wide_noodle for Old Zhao): lifting serves the diner!
          var mServe = resolveMercyChoice('leave', { viaServe: true });
          return {
            ok: true,
            item: item,
            quality: 'perfect_crispy',
            score: mServe.bonusScore || 180,
            mercyServed: true,
            warmthPoints: mServe.warmthPoints
          };
        }
        // Leave-type Mercy (e.g. Night 10 lotus): taking it resolves as 'take' AND emits mercy_resolved!
        state.mercyResolved = true;
        state.mercyChoiceDecision = 'take';
        emit('mercy_resolved', { decision: 'take', night: state.night });
      }

      refreshItemState(item);
      removeItemByUid(item.uid);

      var cell = state.cells[item.cellIdx];
      cell.oilSplash = Math.min(1.0, cell.oilSplash + 0.8);

      var isSteal = (side === 'player' && item.owner === 'rival' && item.progress >= 0.65);
      var isRobbed = (side === 'rival' && item.owner === 'player' && item.progress >= 0.65);
      var bonusMult = safeNum(hOpts.extraMult, 1.0);
      if (isSteal) {
        bonusMult *= 1.22;
      }

      var gained = computeScoreForHarvest(side, item, bonusMult);
      var isGood = (item.quality === 'crispy' || item.quality === 'perfect_crispy');
      var allowMeta = (state.mode !== 'sandbox');

      // Check soggy garlic bowl trap on scorer!
      var garlicTriggered = false;
      if (stick.garlicTrapActive) {
        stick.garlicTrapActive = false;
        stick.garlicStunTimer = 1.4;
        gained = Math.max(0, gained - 40);
        garlicTriggered = true;
        if (side === 'rival') {
          state.matchStats.garlicInterrupts += 1;
          if (allowMeta) { saveRef.stats.garlicInterrupts += 1; }
        }
        emit('garlic_trap_trigger', { victim: side, penalty: 40, stunSec: 1.4 });
      }

      if (side === 'player') {
        state.score += gained;
        // Track recent player habits for Adaptive Master AI
        if (state.aiClock) {
          state.aiClock.lastPlayerZones.push(cell.zone);
          if (state.aiClock.lastPlayerZones.length > 3) { state.aiClock.lastPlayerZones.shift(); }
          state.aiClock.lastPlayerCategories.push(item.category);
          if (state.aiClock.lastPlayerCategories.length > 3) { state.aiClock.lastPlayerCategories.shift(); }
        }

        if (isGood || isSteal) {
          state.combo += 1;
          if (state.combo > state.maxCombo) { state.maxCombo = state.combo; }
          if (isGood) {
            state.matchStats.crispyCount += 1;
            if (allowMeta) { saveRef.stats.totalCrispy += 1; }

            // Tom Yum Amber Citrus Zest Chain passive: every 3rd crispy lift shaves 2.0s off skill CDs + 8 boil
            if (state.brothId === 'tomyum_amber') {
              state.tomyumChainCount += 1;
              if (state.tomyumChainCount >= 3) {
                state.tomyumChainCount = 0;
                var skKey;
                for (skKey in state.skillCooldowns) {
                  if (hasOwn(state.skillCooldowns, skKey) && state.skillCooldowns[skKey] > 0) {
                    state.skillCooldowns[skKey] = Math.max(0, state.skillCooldowns[skKey] - 2.0);
                  }
                }
                state.boilMeter = clamp(state.boilMeter + 8, 0, 100);
              }
            }

            if (item.quality === 'perfect_crispy') {
              state.matchStats.goldCrispyCount += 1;
              if (allowMeta) { saveRef.stats.goldCrispyTotal += 1; }
              addBoilAndFever('player', 14 + Math.min(state.combo, 8) * 1.0, 3.8 + Math.min(state.combo, 8) * 0.25);
            } else {
              addBoilAndFever('player', 9 + Math.min(state.combo, 8) * 0.6, 2.5 + Math.min(state.combo, 8) * 0.16);
            }
            if (item.cellIdx === 4) {
              state.matchStats.centerStreak += 1;
              if (state.matchStats.centerStreak > state.matchStats.centerStreakBest) {
                state.matchStats.centerStreakBest = state.matchStats.centerStreak;
              }
            }
            if (cell.zone === 'corner') {
              state.matchStats.cornerCrispyCount += 1;
              if (allowMeta) { saveRef.stats.cornerCrispyTotal += 1; }
            }
            if (item.slipperiness >= 0.40) {
              state.matchStats.slipperyStreak += 1;
              if (state.matchStats.slipperyStreak > state.matchStats.slipperyStreakBest) {
                state.matchStats.slipperyStreakBest = state.matchStats.slipperyStreak;
              }
            }
            if (item.plumFrozen) {
              state.matchStats.plumSaves += 1;
              if (allowMeta) { saveRef.stats.plumSaves += 1; }
            }
          } else {
            addBoilAndFever('player', 9, 4.5);
          }
        } else {
          // Sesame Sauce Thick Coat Combo Shield: first miss per match preserves combo
          if (state.playerSauceId === 'sesame' && !state.sesameShieldUsed && state.combo > 0) {
            state.sesameShieldUsed = true;
          } else {
            state.combo = 0;
            state.matchStats.centerStreak = 0;
          }
          if (item.slipperiness >= 0.40) {
            state.matchStats.slipperyStreak = 0;
          }
          if (item.quality === 'overcooked' || item.quality === 'burnt') {
            state.matchStats.overcookedCount += 1;
            registerEndlessStrike('overcooked');
          }
        }

        // Codex discovery: ONLY in non-sandbox modes on crispy/perfect harvest!
        if (allowMeta && isGood) {
          var rec = saveRef.discoveredIngredients[item.ingredientId];
          if (!rec) {
            rec = { count: 0, bestCrispy: 0, perfectCount: 0 };
            saveRef.discoveredIngredients[item.ingredientId] = rec;
          }
          rec.count += 1;
          var rating = item.quality === 'perfect_crispy' ? 3 : 2;
          if (rating > rec.bestCrispy) { rec.bestCrispy = rating; }
          if (item.quality === 'perfect_crispy') { rec.perfectCount += 1; }
        }

        checkStoryOrderCompletion(item);
      } else {
        state.rivalScore += gained;
        if (isGood) {
          state.rivalCombo += 1;
          if (state.rivalCombo > state.rivalMaxCombo) {
            state.rivalMaxCombo = state.rivalCombo;
            state.rivalMatchStats.maxCombo = state.rivalMaxCombo;
          }
          state.rivalMatchStats.crispyCount += 1;
          if (item.quality === 'perfect_crispy') {
            state.rivalMatchStats.goldCrispyCount += 1;
          }
          addBoilAndFever('rival', 11, 5.0);
        } else {
          state.rivalCombo = 0;
          if (item.quality === 'overcooked' || item.quality === 'burnt') {
            state.rivalMatchStats.overcookedCount += 1;
          }
        }
      }

      if (item.quality === 'perfect_crispy') {
        emit('perfect', { side: side, item: item, score: gained, combo: side === 'player' ? state.combo : state.rivalCombo });
      } else if (item.quality === 'crispy') {
        emit('crispy', { side: side, item: item, score: gained, combo: side === 'player' ? state.combo : state.rivalCombo });
      } else if (item.quality === 'overcooked' || item.quality === 'burnt') {
        emit('overcook', { side: side, item: item, score: gained, harvested: true });
      } else {
        emit('raw_lift', { side: side, item: item, score: gained });
      }

      if (isSteal) {
        state.matchStats.steals += 1;
        state.rivalMatchStats.robbed += 1;
        if (allowMeta) { saveRef.stats.totalSteals += 1; }
        emit('steal', {
          side: 'player',
          item: item,
          score: gained,
          rivalLine: state.rival ? state.rival.robbedLine : ''
        });
      } else if (isRobbed) {
        state.matchStats.robbed += 1;
        state.rivalMatchStats.steals += 1;
        if (allowMeta) { saveRef.stats.totalRobbed += 1; }
        if (item.cellIdx === 4) {
          state.matchStats.centerStreak = 0;
        }
        emit('robbed', {
          side: 'rival',
          item: item,
          score: gained,
          rivalLine: state.rival ? state.rival.stealTaunt : ''
        });
        registerEndlessStrike('robbed');
      }

      if (side === 'player' && allowMeta) {
        syncLiveStatsToSave();
        evaluateAchievements(saveRef, loc, function (ach) {
          emit('achievement', { achievement: ach });
        });
      }

      return {
        ok: true,
        item: item,
        quality: item.quality,
        score: gained,
        isSteal: isSteal,
        isRobbed: isRobbed,
        garlicTriggered: garlicTriggered
      };
    }

    function dipItem(side, itemUid) {
      if (!state || state.phase !== 'playing') { return { ok: false }; }
      var item = findItemByUid(itemUid);
      if (!item) { return { ok: false }; }
      var stick = side === 'rival' ? state.rivalStick : state.playerStick;
      item.dipCount = Math.min(8, item.dipCount + 1);
      item.dipBoostTimer = 0.85;
      stick.zLift = 1.0;
      if (side === 'player') {
        state.matchStats.dipsCount += 1;
      }
      refreshItemState(item);
      emit('dip', {
        side: side,
        item: item,
        dipCount: item.dipCount,
        rhythmLocked: item.dipCount >= 3
      });
      return { ok: true, dipCount: item.dipCount, state: item.state };
    }

    function triggerClash(item, initiatorSide) {
      if (!state || state.clash.active || !item || state.clashCooldownTimer > 0) { return false; }
      state.hitstopTimer = HITSTOP_CLASH_SEC;
      state.rivalStick.telegraphUid = null;
      state.rivalStick.telegraphTimer = 0;
      state.clash = {
        active: true,
        itemUid: item.uid,
        x: item.x,
        y: item.y,
        tug: 0.50,
        timer: 1.60,
        maxTimer: 1.60,
        playerTaps: 0,
        rivalTaps: 0,
        initiator: initiatorSide || 'player'
      };
      state.playerStick.clashTimer = 1.60;
      state.rivalStick.clashTimer = 1.60;
      state.playerStick.targetX = item.x;
      state.playerStick.targetY = item.y + 0.06;
      state.rivalStick.targetX = item.x;
      state.rivalStick.targetY = item.y - 0.06;
      emit('clash_start', {
        item: item,
        x: item.x,
        y: item.y,
        rivalLine: state.rival ? state.rival.clashLine : ''
      });
      return true;
    }

    function resolveClash() {
      var cl = state.clash;
      if (!cl.active) { return; }
      var item = findItemByUid(cl.itemUid);
      cl.active = false;
      state.clashCooldownTimer = CLASH_COOLDOWN_SEC;
      state.playerStick.clashTimer = 0;
      state.rivalStick.clashTimer = 0;

      if (!item) { return; }

      var allowMeta = (state.mode !== 'sandbox');
      var clashBonusMult = getDailyParam('clashBonusMult', 1.0);
      var winner = 'split';
      if (cl.tug > 0.52) {
        winner = 'player';
      } else if (cl.tug < 0.48) {
        winner = 'rival';
      }

      if (winner === 'player') {
        state.hitstopTimer = 0.065;
        state.rivalStick.stunTimer = 1.2;
        state.rivalStick.vx = (rng.next() < 0.5 ? -1 : 1) * 4.5;
        state.rivalStick.vy = -5.0;
        state.matchStats.clashesWon += 1;
        state.rivalMatchStats.clashesLost += 1;
        if (allowMeta) { saveRef.stats.totalClashesWon += 1; }
        addBoilAndFever('player', clashBonusMult > 1 ? 24 : 16, clashBonusMult > 1 ? 12 : 7);

        var resP = harvestItem('player', item.uid, {
          extraMult: 1.45 * clashBonusMult,
          bypassStun: true
        });
        emit('clash_win', {
          item: item,
          score: resP.score || 0,
          tug: cl.tug,
          x: cl.x,
          y: cl.y
        });
      } else if (winner === 'rival') {
        state.hitstopTimer = 0.055;
        state.playerStick.stunTimer = 0.85;
        state.playerStick.vx = (rng.next() < 0.5 ? -1 : 1) * 4.0;
        state.playerStick.vy = 4.5;
        state.matchStats.clashesLost += 1;
        state.rivalMatchStats.clashesWon += 1;
        if (allowMeta) { saveRef.stats.totalClashesLost += 1; }

        var resR = harvestItem('rival', item.uid, {
          extraMult: 1.30,
          bypassStun: true
        });
        emit('clash_lose', {
          item: item,
          score: resR.score || 0,
          tug: cl.tug,
          x: cl.x,
          y: cl.y
        });
      } else {
        state.matchStats.clashesSplit += 1;
        state.rivalMatchStats.clashesSplit += 1;
        var halfScore = Math.round(computeScoreForHarvest('player', item, 0.75));
        removeItemByUid(item.uid);
        state.score += halfScore;
        state.rivalScore += halfScore;
        emit('clash_split', { item: item, score: halfScore, x: cl.x, y: cl.y });
      }
    }

    function tapClash(side) {
      if (!state || state.phase !== 'playing' || !state.clash.active) {
        return { ok: false, reason: (!state || state.phase !== 'playing') ? 'not_playing' : 'no_clash' };
      }
      var item = findItemByUid(state.clash.itemUid);
      var slip = item ? item.slipperiness : 0.2;
      var stick = side === 'rival' ? state.rivalStick : state.playerStick;
      var chop = getChopstickDef(stick.chopstickId);
      var sauceId = side === 'rival' ? state.rivalSauceId : state.playerSauceId;
      var saucePower = sauceId === 'dry' ? (1.0 + 0.18 * getSauceBuffMult()) : 1.0;
      var dipMomentum = stick.dipVel > 0.2 ? 1.08 : 1.0;
      var edgeEase = 1.0 - Math.abs(state.clash.tug - 0.5) * 0.20;
      // Gentle chopstick scaling (0.008/tier) avoids 2-tap instant-win & 4.5 vs 6.5 taps/s cliff
      var delta = (0.105 + 0.008 * safeNum(chop.clashPower, 1)) * saucePower * dipMomentum * edgeEase * (1.0 - 0.12 * slip);

      if (side === 'player') {
        state.clash.tug = clamp(state.clash.tug + delta, 0, 1);
        state.clash.playerTaps += 1;
      } else {
        state.clash.tug = clamp(state.clash.tug - delta, 0, 1);
        state.clash.rivalTaps += 1;
      }

      emit('clash_tap', { side: side, tug: state.clash.tug });

      if (state.clash.tug >= 1.0 || state.clash.tug <= 0.0) {
        resolveClash();
      }
      return { ok: true, tug: state.clash.tug, active: state.clash.active };
    }

    function updateClash(dt) {
      var cl = state.clash;
      if (!cl.active) { return; }
      cl.timer = Math.max(0, cl.timer - dt);

      var decay = 0.03;
      if (state.rivalAiEnabled) {
        var angerMod = state.rivalScore < state.score ? 1.08 : 0.96;
        // Rhythmic human-like push cadence rather than flat mechanical wall
        var cadence = 0.88 + 0.24 * Math.sin(state.elapsed * 9.5);
        cl.tug = clamp(cl.tug - (state.rivalAi.clashPushRate * angerMod * cadence + decay) * dt, 0, 1);
      } else {
        cl.tug = clamp(cl.tug + (0.5 - cl.tug) * 0.15 * dt, 0, 1);
      }

      if (cl.tug >= 1.0 || cl.tug <= 0.0 || cl.timer <= 0) {
        resolveClash();
      }
    }

    function findNearestItem(x, y, maxRadius) {
      var best = null;
      var bestMetric = maxRadius + 1;
      var i;
      for (i = 0; i < state.items.length; i += 1) {
        var it = state.items[i];
        var d = dist2D(x, y, it.x, it.y);
        if (d < maxRadius) {
          // Prioritize crispy/perfect items when crowded inside the same cell
          var prioBias = (it.state === 'crispy' ? 0.12 : 0) + (it.isPerfect ? 0.04 : 0);
          var metric = d - prioBias;
          if (metric < bestMetric) {
            bestMetric = metric;
            best = it;
          }
        }
      }
      return best;
    }

    function rollSlipperiness(side, item) {
      var stick = side === 'rival' ? state.rivalStick : state.playerStick;
      var chop = getChopstickDef(stick.chopstickId);
      var grip = side === 'rival' && state.rivalAiEnabled ? state.rivalAi.gripBonus : safeNum(chop.gripBonus, 1.0);
      var broth = getBrothDef(state.brothId);
      var sauceId = side === 'rival' ? state.rivalSauceId : state.playerSauceId;
      var slipMod = getDailyParam('slipMod', 1.0);

      var effSlip = item.slipperiness * slipMod;
      if (broth.id === 'tomyum_amber') { effSlip *= 0.70; }
      if (sauceId === 'sesame') { effSlip *= Math.max(0.4, 1.0 - 0.18 * getSauceBuffMult()); }
      if (item.dipCount >= 3) { effSlip *= 0.65; }

      var slipChance = clamp((effSlip - 0.34) / grip, 0, 0.38);
      if (slipChance <= 0) { return false; }
      return rng.next() < slipChance;
    }

    function grabOrDip(side, x, y) {
      if (!state || state.phase !== 'playing') { return { ok: false, reason: 'not_playing' }; }
      if (state.clash.active) {
        return tapClash(side);
      }

      var stick = side === 'rival' ? state.rivalStick : state.playerStick;
      var other = side === 'rival' ? state.playerStick : state.rivalStick;

      if (stick.stunTimer > 0 || stick.garlicStunTimer > 0 || stick.chiliSneezeTimer > 0) {
        return { ok: false, reason: 'stunned' };
      }

      stick.targetX = clamp(safeNum(x, stick.x), -1.1, 1.1);
      stick.targetY = clamp(safeNum(y, stick.y), -1.1, 1.1);
      stick.grabbing = true;

      var chop = getChopstickDef(stick.chopstickId);
      var radius = GRAB_RADIUS * safeNum(chop.reachBonus, 1.0);
      var item = findNearestItem(stick.targetX, stick.targetY, radius);
      if (!item) {
        return { ok: false, reason: 'miss' };
      }

      // Check Chopstick Clash collision (including intercepting an active rival telegraph!)
      var otherDist = dist2D(other.tipX, other.tipY, item.x, item.y);
      var otherStunned = (other.stunTimer > 0 || other.garlicStunTimer > 0 || other.chiliSneezeTimer > 0);
      var telegraphIntercept = (side === 'player' && other.telegraphUid === item.uid && other.telegraphTimer > 0 && other.telegraphTimer <= 0.35);
      if (!otherStunned && state.mode !== 'sandbox' && state.clashCooldownTimer <= 0 &&
          (other.heldUid === item.uid || otherDist <= CLASH_RADIUS || telegraphIntercept)) {
        triggerClash(item, side);
        return { ok: true, action: 'clash', item: item };
      }

      refreshItemState(item);

      var wantsHarvest = (item.state === 'crispy' || item.state === 'overcooked' || item.mercyTarget || (item.owner !== side && item.progress >= 0.65));
      if (wantsHarvest && !item.mercyTarget && rollSlipperiness(side, item)) {
        item.vx += rng.range(-0.6, 0.6);
        item.vy += rng.range(-0.6, 0.6);
        if (side === 'player') {
          state.matchStats.slipperyStreak = 0;
        }
        emit('slip', { side: side, item: item });
        return { ok: false, reason: 'slipped', item: item };
      }

      if (wantsHarvest) {
        var hRes = harvestItem(side, item.uid);
        return { ok: hRes.ok, action: 'harvest', result: hRes };
      }

      stick.heldUid = item.uid;
      item.heldBy = side;
      var dRes = dipItem(side, item.uid);
      return { ok: true, action: 'dip', item: item, dipCount: dRes.dipCount };
    }

    function setStickTarget(side, x, y, isDown) {
      if (!state || state.phase !== 'playing') { return; }
      var stick = side === 'rival' ? state.rivalStick : state.playerStick;
      stick.targetX = clamp(safeNum(x, stick.x), -1.15, 1.15);
      stick.targetY = clamp(safeNum(y, stick.y), -1.15, 1.15);
      if (typeof isDown === 'boolean') {
        stick.grabbing = isDown;
        if (!isDown) {
          releaseStick(side);
        }
      }
    }

    function releaseStick(side) {
      if (!state) { return { ok: false }; }
      var stick = side === 'rival' ? state.rivalStick : state.playerStick;
      stick.grabbing = false;
      if (stick.heldUid === null) {
        return { ok: true, action: 'idle' };
      }
      var item = findItemByUid(stick.heldUid);
      stick.heldUid = null;
      if (!item) {
        return { ok: true, action: 'empty' };
      }
      item.heldBy = null;
      refreshItemState(item);

      if (item.state === 'crispy' || item.state === 'overcooked') {
        var res = harvestItem(side, item.uid);
        return { ok: res.ok, action: 'harvest', result: res };
      }
      var newCell = getCellAt(item.x, item.y);
      item.cellIdx = newCell;
      state.cells[newCell].oilSplash = Math.min(1.0, state.cells[newCell].oilSplash + 0.45);
      return { ok: true, action: 'reposition', cellIdx: newCell, item: item };
    }

    function dropIngredient(side, ingredientId, cellIdxOrPos) {
      if (!state || state.phase !== 'playing') { return { ok: false, reason: 'not_playing' }; }
      if (state.items.length >= 16) {
        emit('pot_full', { side: side, count: state.items.length, cap: 16 });
        return { ok: false, reason: 'pot_full' };
      }

      var cellIdx = 4;
      var customPos = null;
      if (typeof cellIdxOrPos === 'number') {
        cellIdx = clamp(Math.floor(cellIdxOrPos), 0, 8);
      } else if (cellIdxOrPos && typeof cellIdxOrPos === 'object') {
        cellIdx = getCellAt(safeNum(cellIdxOrPos.x, 0), safeNum(cellIdxOrPos.y, 0));
        customPos = { x: cellIdxOrPos.x, y: cellIdxOrPos.y };
      }

      // Avoid double-spawning stacked items on title/init (sandbox elapsed===0)
      if (state.mode === 'sandbox' && state.elapsed === 0 && ingredientId && !customPos) {
        var dIdx;
        for (dIdx = 0; dIdx < state.items.length; dIdx += 1) {
          var ex = state.items[dIdx];
          if (ex.cellIdx === cellIdx && ex.ingredientId === ingredientId && ex.cookSec === 0) {
            return { ok: true, item: ex, cellIdx: cellIdx, deduplicated: true };
          }
        }
      }

      var tray = side === 'rival' ? state.rivalTray : state.playerTray;
      var chosenId = ingredientId;
      if (!chosenId) {
        chosenId = tray.length ? tray.shift() : 'fresh_tripe';
        fillTray(tray, state.ingredientPool);
      } else {
        var tIdx = tray.indexOf(chosenId);
        if (tIdx !== -1) {
          tray.splice(tIdx, 1);
          fillTray(tray, state.ingredientPool);
        }
      }

      var item = spawnItem(chosenId, cellIdx, side, customPos);
      return { ok: true, item: item, cellIdx: cellIdx };
    }

    // =========================================================================
    // 4 Table-Prank Skills (Stun-Guarded, Smart-Targeted & Symmetric)
    // =========================================================================

    function useSkill(side, skillId, targetCellIdx) {
      if (!state || state.phase !== 'playing') { return { ok: false, reason: 'not_playing' }; }
      var casterStick = side === 'rival' ? state.rivalStick : state.playerStick;
      if (casterStick.stunTimer > 0 || casterStick.garlicStunTimer > 0 || casterStick.chiliSneezeTimer > 0) {
        return { ok: false, reason: 'stunned' };
      }

      var cds = side === 'rival' ? state.rivalSkillCooldowns : state.skillCooldowns;
      if (!hasOwn(cds, skillId)) { return { ok: false, reason: 'unknown_skill' }; }
      if (cds[skillId] > 0) { return { ok: false, reason: 'cooldown', remaining: cds[skillId] }; }

      var meter = side === 'rival' ? state.rivalBoilMeter : state.boilMeter;
      var cost = (side === 'player' && state.feverTimer > 0) ? 0 : (state.mode === 'sandbox' ? 0 : 20);
      if (meter < cost) {
        return { ok: false, reason: 'insufficient_boil', needed: cost, current: meter };
      }

      var skDef = getSkillDef(skillId);
      var cdMult = getDailyParam('skillCdMult', 1.0);
      if (skillId === 'ladle_scoop') {
        cdMult *= getDailyParam('ladleCdMult', 1.0);
      }

      if (side === 'rival') {
        state.rivalBoilMeter = Math.max(0, state.rivalBoilMeter - cost);
      } else {
        state.boilMeter = Math.max(0, state.boilMeter - cost);
      }
      cds[skillId] = Math.max(3, safeNum(skDef.cooldownSec, 15) * cdMult);

      var opponent = side === 'rival' ? 'player' : 'rival';
      var oppStick = side === 'rival' ? state.playerStick : state.rivalStick;
      var allowMeta = (state.mode !== 'sandbox');
      var resultDetail = { skillId: skillId, side: side };
      var i;

      if (skillId === 'ladle_scoop') {
        if (oppStick.heldUid !== null) {
          var broken = findItemByUid(oppStick.heldUid);
          if (broken) { broken.heldBy = null; }
          oppStick.heldUid = null;
          oppStick.grabbing = false;
        }
        oppStick.stunTimer = Math.max(oppStick.stunTimer, 0.75);
        oppStick.telegraphUid = null;
        oppStick.telegraphTimer = 0;
        state.cornerRevealTimer = 5.0;

        // Smart targeting: when targetCellIdx is undefined/null, pick 2x2 quadrant with MOST opponent items (covers all 9 cells & 4 corners)
        var bestQuad = QUADRANT_CELLS[0];
        if (typeof targetCellIdx === 'number') {
          var tc = clamp(Math.floor(targetCellIdx), 0, 8);
          for (i = 0; i < QUADRANT_CELLS.length; i += 1) {
            if (arrContains(QUADRANT_CELLS[i], tc)) {
              bestQuad = QUADRANT_CELLS[i];
              break;
            }
          }
        } else {
          var maxQuadScore = -1;
          for (i = 0; i < QUADRANT_CELLS.length; i += 1) {
            var q = QUADRANT_CELLS[i];
            var oppCnt = 0;
            var readyCnt = 0;
            var j;
            for (j = 0; j < state.items.length; j += 1) {
              var qit = state.items[j];
              if (qit.mercyTarget) { continue; }
              if (arrContains(q, qit.cellIdx)) {
                if (qit.owner === opponent) { oppCnt += 1; }
                if (qit.progress >= 0.72) { readyCnt += 1; }
              }
            }
            var qScore = oppCnt * 10 + readyCnt * 2;
            if (qScore > maxQuadScore) {
              maxQuadScore = qScore;
              bestQuad = q;
            }
          }
        }

        var toHarvest = [];
        var scattered = 0;
        for (i = 0; i < state.items.length; i += 1) {
          var it = state.items[i];
          if (it.mercyTarget) { continue; }
          if (arrContains(bestQuad, it.cellIdx) && (it.state === 'crispy' || it.quality === 'perfect_crispy')) {
            toHarvest.push(it.uid);
          } else if (it.owner === opponent) {
            var newIdx = rng.int(0, 8);
            it.cellIdx = newIdx;
            it.x = state.cells[newIdx].cx + rng.range(-0.12, 0.12);
            it.y = state.cells[newIdx].cy + rng.range(-0.12, 0.12);
            it.vx = rng.range(-0.9, 0.9);
            it.vy = rng.range(-0.9, 0.9);
            scattered += 1;
          }
        }

        var haulCount = toHarvest.length;
        var slamMult = (haulCount >= 3 && getDailyParam('ladleCdMult', 1.0) < 1.0) ? 1.5 : 1.0;
        for (i = 0; i < toHarvest.length; i += 1) {
          harvestItem(side, toHarvest[i], { extraMult: slamMult, bypassStun: true });
        }

        if (side === 'player' && haulCount > state.matchStats.ladleMaxHaul) {
          state.matchStats.ladleMaxHaul = haulCount;
          if (allowMeta && haulCount > saveRef.stats.ladleMaxHaul) {
            saveRef.stats.ladleMaxHaul = haulCount;
          }
        }
        resultDetail.quadrant = bestQuad;
        resultDetail.harvested = haulCount;
        resultDetail.scattered = scattered;

      } else if (skillId === 'plum_splash') {
        // Smart targeting: when undefined/null, target opponent's hottest actively-cooking cell!
        var splashIdx = 4;
        if (typeof targetCellIdx === 'number') {
          splashIdx = clamp(Math.floor(targetCellIdx), 0, 8);
        } else {
          var bestOppScore = -1;
          var bestSaveIdx = -1;
          var bestSaveProg = 0;
          for (i = 0; i < state.items.length; i += 1) {
            var pit = state.items[i];
            if (pit.mercyTarget || pit.quality === 'burnt') { continue; }
            if (pit.owner === opponent) {
              var oppHeat = state.cells[pit.cellIdx].effectiveHeat;
              var pScore = oppHeat * 2.5 + pit.progress * 3.0;
              if (pScore > bestOppScore) {
                bestOppScore = pScore;
                splashIdx = pit.cellIdx;
              }
            } else if (pit.owner === side && pit.progress >= 0.85 && pit.progress > bestSaveProg) {
              bestSaveProg = pit.progress;
              bestSaveIdx = pit.cellIdx;
            }
          }
          if (bestOppScore < 0 && bestSaveIdx !== -1) {
            splashIdx = bestSaveIdx;
          }
        }

        var frostDur = 4.0;
        state.cells[splashIdx].plumFrostTimer = Math.max(state.cells[splashIdx].plumFrostTimer, frostDur);
        state.cells[splashIdx].oilSplash = 1.0;
        oppStick.plumSlowTimer = Math.max(oppStick.plumSlowTimer, frostDur);

        if (getDailyParam('plumBoost', 1.0) > 1.0) {
          var nbrs = NEIGHBOR_CELLS[splashIdx] || [];
          for (i = 0; i < nbrs.length; i += 1) {
            state.cells[nbrs[i]].plumFrostTimer = Math.max(state.cells[nbrs[i]].plumFrostTimer, 2.0);
          }
        }

        var cooledCount = 0;
        for (i = 0; i < state.items.length; i += 1) {
          var sit = state.items[i];
          if (sit.cellIdx === splashIdx) {
            if (sit.owner === opponent) {
              sit.cookSec = Math.max(0.1 * sit.idealSec, sit.cookSec * 0.55);
              refreshItemState(sit);
              cooledCount += 1;
            } else if (sit.owner === side && sit.progress >= 0.85) {
              sit.plumFrozen = true;
            }
          }
        }
        resultDetail.cellIdx = splashIdx;
        resultDetail.cooledCount = cooledCount;

      } else if (skillId === 'chili_boil') {
        state.chiliCloudTimer = 3.5;
        state.chiliCloudOwner = side;
        var hotCells = [1, 3, 4, 5, 7];
        for (i = 0; i < hotCells.length; i += 1) {
          state.cells[hotCells[i]].chiliSurgeTimer = Math.max(state.cells[hotCells[i]].chiliSurgeTimer, 4.0);
          state.cells[hotCells[i]].oilSplash = 1.0;
        }
        oppStick.chiliSneezeTimer = Math.max(oppStick.chiliSneezeTimer, 1.4);
        oppStick.telegraphUid = null;
        oppStick.telegraphTimer = 0;
        if (side === 'player') {
          state.matchStats.chiliStuns += 1;
          if (allowMeta) { saveRef.stats.chiliStuns += 1; }
        }
        resultDetail.duration = 3.5;
        resultDetail.stunSec = 1.4;

      } else if (skillId === 'garlic_stuff') {
        // Fully symmetric for BOTH player and rival (including Clash interrupt & 1.4s stun)
        var interrupted = false;
        if (oppStick.heldUid !== null || state.clash.active) {
          if (oppStick.heldUid !== null) {
            var stolenIt = findItemByUid(oppStick.heldUid);
            if (stolenIt) { stolenIt.heldBy = null; }
            oppStick.heldUid = null;
            oppStick.grabbing = false;
          }
          oppStick.garlicStunTimer = Math.max(oppStick.garlicStunTimer, 1.4);
          oppStick.telegraphUid = null;
          oppStick.telegraphTimer = 0;
          interrupted = true;
          if (side === 'player') {
            state.matchStats.garlicInterrupts += 1;
            if (allowMeta) { saveRef.stats.garlicInterrupts += 1; }
          }
          if (state.clash.active) {
            state.clash.tug = (side === 'player') ? 1.0 : 0.0;
            resolveClash();
          }
        }
        oppStick.garlicTrapActive = true;
        resultDetail.interrupted = interrupted;
        resultDetail.trapArmed = true;
      }

      emit('skill', resultDetail);
      if (side === 'player' && allowMeta) {
        syncLiveStatsToSave();
        evaluateAchievements(saveRef, loc, function (ach) {
          emit('achievement', { achievement: ach });
        });
      }
      return { ok: true, detail: resultDetail };
    }

    // =========================================================================
    // Rival AI Decision Loop (0.50s Telegraph Windup & True 12-Rival Archetypes)
    // =========================================================================

    function getCornerStealConcealment(cell) {
      var cover = cell.stealCover;
      if (cell.zone === 'corner') {
        if (state.brothId === 'sichuan_red') { cover += 0.15; }
        if (state.playerSauceId === 'shacha') { cover += 0.15 * getSauceBuffMult(); }
        if (state.cornerRevealTimer > 0) { cover *= 0.20; }
      }
      return clamp(cover, 0, 0.85);
    }

    function pickRivalDropIngredient(ai) {
      var i;
      if (ai.favoredCategory && rng.next() < 0.65) {
        var catMatches = [];
        for (i = 0; i < state.ingredientPool.length; i += 1) {
          if (state.ingredientPool[i].category === ai.favoredCategory) {
            catMatches.push(state.ingredientPool[i].id);
          }
        }
        if (catMatches.length) { return rng.pick(catMatches); }
      }
      if (ai.slipperyFocus && rng.next() < 0.65) {
        var slipMatches = [];
        for (i = 0; i < state.ingredientPool.length; i += 1) {
          if (safeNum(state.ingredientPool[i].slipperiness, 0) >= 0.40) {
            slipMatches.push(state.ingredientPool[i].id);
          }
        }
        if (slipMatches.length) { return rng.pick(slipMatches); }
      }
      if (rng.next() < 0.50) {
        return ai.favoredFood;
      }
      return null;
    }

    function updateRivalAi(dt) {
      if (!state.rivalAiEnabled || state.phase !== 'playing') { return; }
      var ai = state.rivalAi;
      var stick = state.rivalStick;

      if (stick.stunTimer > 0 || stick.garlicStunTimer > 0 || stick.chiliSneezeTimer > 0 || state.clash.active) {
        stick.telegraphUid = null;
        stick.telegraphTimer = 0;
        return;
      }

      var speedFactor = state.feverTimer > 0 ? 0.70 : 1.0;
      state.aiClock.decisionTimer -= dt * speedFactor;
      state.aiClock.dropTimer -= dt * speedFactor;
      state.aiClock.skillTimer -= dt * speedFactor;

      var chiliBlind = (state.chiliCloudTimer > 0 && state.chiliCloudOwner === 'player');

      // 1. Active 0.45-0.55s Telegraph Windup countdown -> execute lunge on expiry!
      if (stick.telegraphUid !== null) {
        var tItem = findItemByUid(stick.telegraphUid);
        if (!tItem || tItem.mercyTarget || tItem.quality === 'burnt') {
          stick.telegraphUid = null;
          stick.telegraphTimer = 0;
        } else {
          stick.telegraphX = tItem.x;
          stick.telegraphY = tItem.y;
          // Pull chopsticks back slightly during windup anticipation
          stick.targetX = clamp(tItem.x, -1.0, 1.0);
          stick.targetY = clamp(tItem.y - 0.14, -1.0, 1.0);
          stick.telegraphTimer -= dt;
          if (stick.telegraphTimer <= 0) {
            var aimJitter = (chiliBlind && !ai.blindAccuracy) ? (rng.next() < 0.65 ? 0.52 : 0.08) : 0.04;
            var lx = clamp(tItem.x + rng.range(-aimJitter, aimJitter), -1.0, 1.0);
            var ly = clamp(tItem.y + rng.range(-aimJitter, aimJitter), -1.0, 1.0);
            stick.telegraphUid = null;
            stick.telegraphTimer = 0;
            grabOrDip('rival', lx, ly);
          }
          return;
        }
      }

      // 2. Drop rival ingredients periodically matching archetype preference
      if (state.aiClock.dropTimer <= 0) {
        state.aiClock.dropTimer = 3.0 - ai.tier * 1.0;
        var rivalCount = 0;
        var i;
        for (i = 0; i < state.items.length; i += 1) {
          if (state.items[i].owner === 'rival') { rivalCount += 1; }
        }
        if (rivalCount < 3 && state.items.length < 11) {
          var pickCell = 4;
          var rRoll = rng.next();
          if (rRoll < ai.cornerPreference) {
            pickCell = rng.pick([0, 2, 6, 8]);
          } else if (rRoll < ai.cornerPreference + ai.centerPreference) {
            pickCell = 4;
          } else {
            pickCell = rng.pick([1, 3, 5, 7]);
          }
          var ingToDrop = pickRivalDropIngredient(ai);
          dropIngredient('rival', ingToDrop, pickCell);
        }
      }

      // 3. Cast rival table-prank skills matching archetype
      if (state.aiClock.skillTimer <= 0) {
        state.aiClock.skillTimer = ai.skillInterval * rng.range(0.85, 1.15);
        var skChoice = rng.pick(ai.preferredSkills);
        if (ai.adaptiveMode && state.combo >= 4 && state.rivalSkillCooldowns.garlic_stuff <= 0) {
          skChoice = 'garlic_stuff';
        }
        if (skChoice && state.rivalBoilMeter >= 20 && state.rivalSkillCooldowns[skChoice] <= 0) {
          // Pass undefined so plum_splash hits player's hottest cell & ladle picks best quadrant!
          useSkill('rival', skChoice);
        }
      }

      // 4. Fast arrival check on already-chased target (eliminates sleepy idle waits)
      if (state.aiClock.chaseUid !== null) {
        var chased = findItemByUid(state.aiClock.chaseUid);
        if (!chased || chased.mercyTarget || chased.quality === 'burnt') {
          state.aiClock.chaseUid = null;
        } else if (chased.progress >= ai.targetMinProgress) {
          var windupC = clamp(0.55 - ai.tier * 0.10, 0.45, 0.55);
          stick.telegraphUid = chased.uid;
          stick.telegraphX = chased.x;
          stick.telegraphY = chased.y;
          stick.telegraphTimer = windupC;
          stick.telegraphMaxTimer = windupC;
          state.aiClock.chaseUid = null;
          emit('rival_telegraph', {
            uid: chased.uid,
            cellIdx: chased.cellIdx,
            x: chased.x,
            y: chased.y,
            duration: windupC
          });
          return;
        }
      }

      if (state.aiClock.decisionTimer > 0) {
        return;
      }
      state.aiClock.decisionTimer = ai.decisionInterval * rng.range(0.85, 1.15);

      // Adaptive mode detects player's dominant zone & category
      var adaptZone = null;
      var adaptCat = null;
      if (ai.adaptiveMode && state.aiClock.lastPlayerZones.length >= 2) {
        adaptZone = state.aiClock.lastPlayerZones[state.aiClock.lastPlayerZones.length - 1];
        adaptCat = state.aiClock.lastPlayerCategories[state.aiClock.lastPlayerCategories.length - 1];
      }

      // 5. Scan pot for best target with true 12-Rival archetype scoring
      var bestItem = null;
      var bestScore = -1;
      var hasCornerCandidate = false;
      var idx;
      if (ai.cornerHarvestWeight > 3.0) {
        for (idx = 0; idx < state.items.length; idx += 1) {
          var ci = state.items[idx];
          if (!ci.mercyTarget && ci.quality !== 'burnt' && state.cells[ci.cellIdx].zone === 'corner' && ci.progress >= 0.60) {
            hasCornerCandidate = true;
            break;
          }
        }
      }
      for (idx = 0; idx < state.items.length; idx += 1) {
        var it = state.items[idx];
        if (it.mercyTarget || it.quality === 'burnt') { continue; }
        if (it.progress < ai.targetMinProgress - 0.16) { continue; }

        var cell = state.cells[it.cellIdx];
        if (ai.cornerHarvestWeight > 3.0 && cell.zone !== 'corner') {
          if (hasCornerCandidate || rng.next() > 0.28) {
            continue;
          }
        }
        var val = it.progress >= 0.82 && it.progress <= 1.28 ? 2.2 : 0.9;

        // Archetype zone preference (corner_hoarder flips focus to corners!)
        if (cell.zone === 'corner') {
          val *= (ai.cornerHarvestWeight > 1.0 ? ai.cornerHarvestWeight : cell.rivalFocus);
        } else if (cell.zone === 'center') {
          val *= cell.rivalFocus * ai.centerHarvestWeight;
        } else {
          val *= cell.rivalFocus;
        }

        if (it.ingredientId === ai.favoredFood) { val *= 1.55; }
        if (ai.favoredCategory && it.category === ai.favoredCategory) { val *= 2.4; }
        if (ai.slipperyFocus && it.slipperiness >= 0.38) { val *= 2.5; }
        if (adaptZone && cell.zone === adaptZone) { val *= 1.65; }
        if (adaptCat && it.category === adaptCat) { val *= 1.55; }

        if (it.owner === 'player') {
          var cover = getCornerStealConcealment(cell);
          if (ai.cornerHarvestWeight > 2.0 && cell.zone === 'corner') {
            cover *= 0.35; // Corner hoarder spots corner stashes!
          }
          if (rng.next() < cover) {
            continue;
          }
          if (rng.next() > ai.stealAggro) {
            continue;
          }
          val *= 1.30;
        } else if (it.owner === 'rival' && ai.cornerHarvestWeight > 2.0 && cell.zone === 'corner') {
          val *= 1.65; // Strongly harvests own corner-planted items
        }

        if (val > bestScore) {
          bestScore = val;
          bestItem = it;
        }
      }

      if (bestItem) {
        stick.targetX = clamp(bestItem.x, -1.0, 1.0);
        stick.targetY = clamp(bestItem.y, -1.0, 1.0);
        state.aiClock.chaseUid = bestItem.uid;

        if (bestItem.progress >= ai.targetMinProgress) {
          var windup = clamp(0.55 - ai.tier * 0.10, 0.45, 0.55);
          stick.telegraphUid = bestItem.uid;
          stick.telegraphX = bestItem.x;
          stick.telegraphY = bestItem.y;
          stick.telegraphTimer = windup;
          stick.telegraphMaxTimer = windup;
          state.aiClock.chaseUid = null;
          emit('rival_telegraph', {
            uid: bestItem.uid,
            cellIdx: bestItem.cellIdx,
            x: bestItem.x,
            y: bestItem.y,
            duration: windup
          });
        }
      } else {
        if (ai.cornerPreference > 0.6) {
          var cCell = state.cells[rng.pick([0, 2, 6, 8])];
          stick.targetX = cCell.cx;
          stick.targetY = cCell.cy;
        } else {
          stick.targetX = rng.range(-0.45, 0.45);
          stick.targetY = rng.range(-0.55, 0.15);
        }
      }
    }

    // =========================================================================
    // Story Mode Mercy Choice ("Leave It Warm" / "Serve To Diner")
    // =========================================================================

    function maybeTriggerMercyChoice() {
      if (state.mode !== 'story' || state.mercyPrompted) { return; }
      if (!state.storyData || !state.storyData.mercyChoice) { return; }

      var ordersDone = 0;
      var i;
      for (i = 0; i < state.orders.length; i += 1) {
        if (state.orders[i].done) { ordersDone += 1; }
      }
      var enoughOrders = state.orders.length > 0 && (ordersDone >= Math.ceil(state.orders.length * 0.5));
      if (state.timeLeft <= 18 || enoughOrders) {
        state.mercyPrompted = true;
        var mc = state.storyData.mercyChoice;
        var mercyCell = 2; // NE warm corner cell
        state.cells[mercyCell].mercyReserved = true;
        var item = spawnItem(mc.foodId || 'lotus_root', mercyCell, 'player');
        item.cookSec = item.idealSec * 0.96;
        item.mercyTarget = true;
        refreshItemState(item);
        state.mercyItemUid = item.uid;
        emit('mercy_prompt', {
          night: state.night,
          mercyChoice: mc,
          actionType: state.mercyActionType,
          item: item,
          cellIdx: mercyCell
        });
      }
    }

    function resolveMercyChoice(decision, resolveOpts) {
      if (!state || state.mode !== 'story' || !state.storyData || !state.storyData.mercyChoice) {
        return { ok: false, reason: 'no_mercy_on_night' };
      }
      if (state.mercyResolved) {
        return { ok: false, reason: 'already_resolved', decision: state.mercyChoiceDecision };
      }

      var rOpts = resolveOpts || {};
      var mc = state.storyData.mercyChoice;
      state.mercyPrompted = true;
      state.mercyResolved = true;
      state.mercyChoiceDecision = decision === 'leave' ? 'leave' : 'take';

      if (state.mercyChoiceDecision === 'leave') {
        if (state.mercyItemUid !== null) {
          removeItemByUid(state.mercyItemUid);
        }
        var alreadyHad = Boolean(saveRef.mercyChoices[state.night] || saveRef.mercyChoices[String(state.night)]);
        saveRef.mercyChoices[String(state.night)] = true;
        var warmthGain = safeNum(mc.warmthReward, 1);
        if (!alreadyHad) {
          saveRef.warmthPoints = Math.max(countKeys(saveRef.mercyChoices), saveRef.warmthPoints + warmthGain);
        }
        var brothWarmBonus = state.brothId === 'canton_gold' ? 220 : 160;
        state.score += brothWarmBonus;

        syncLiveStatsToSave();
        evaluateAchievements(saveRef, loc, function (ach) {
          emit('achievement', { achievement: ach });
        });

        emit('mercy_resolved', {
          decision: 'leave',
          viaServe: Boolean(rOpts.viaServe),
          viaNaturalLeave: Boolean(rOpts.viaNaturalLeave),
          night: state.night,
          warmReaction: mc.warmReaction,
          muralPiece: mc.muralPiece,
          warmthPoints: saveRef.warmthPoints,
          mural: getMuralStatus(saveRef, loc)
        });
        return { ok: true, decision: 'leave', bonusScore: brothWarmBonus, warmthPoints: saveRef.warmthPoints };
      }

      if (state.mercyItemUid !== null && findItemByUid(state.mercyItemUid)) {
        harvestItem('player', state.mercyItemUid, { extraMult: 1.4, bypassStun: true });
      } else {
        state.score += 220;
      }
      emit('mercy_resolved', { decision: 'take', night: state.night });
      return { ok: true, decision: 'take' };
    }

    // =========================================================================
    // Match Progression, Stepping & Settlement
    // =========================================================================

    function syncLiveStatsToSave() {
      if (state.mode === 'sandbox') { return; }
      if (state.maxCombo > saveRef.highestCombo) {
        saveRef.highestCombo = state.maxCombo;
      }
      if (state.score > saveRef.bestScore) {
        saveRef.bestScore = state.score;
      }
      if (state.matchStats.slipperyStreakBest > saveRef.stats.slipperyStreakBest) {
        saveRef.stats.slipperyStreakBest = state.matchStats.slipperyStreakBest;
      }
      if (state.matchStats.feverTriggers > saveRef.stats.feverInMatchBest) {
        saveRef.stats.feverInMatchBest = state.matchStats.feverTriggers;
      }
      if (state.matchStats.centerStreakBest > saveRef.stats.centerStreakBest) {
        saveRef.stats.centerStreakBest = state.matchStats.centerStreakBest;
      }
      if (state.matchStats.ladleMaxHaul > saveRef.stats.ladleMaxHaul) {
        saveRef.stats.ladleMaxHaul = state.matchStats.ladleMaxHaul;
      }
    }

    function finishMatch(reason) {
      if (!state || state.phase === 'ended') {
        return state ? state.matchResult : null;
      }

      // Natural in-pot kindness fallback: if mercy item was left safely untouched until time ran out!
      if (state.mode === 'story' && state.mercyPrompted && !state.mercyResolved &&
          state.mercyItemUid !== null && findItemByUid(state.mercyItemUid)) {
        resolveMercyChoice('leave', { viaNaturalLeave: true });
      }

      state.phase = 'ended';
      state.clash.active = false;
      state.feverTimer = 0;
      state.chiliCloudTimer = 0;
      state.chiliCloudOwner = null;
      state.rivalStick.telegraphUid = null;
      state.rivalStick.telegraphTimer = 0;

      var won = false;
      var isTie = false;
      var winnerSide = 'none';
      var stars = 0;
      var ordersDone = 0;
      var i;

      if (state.mode === 'story') {
        for (i = 0; i < state.orders.length; i += 1) {
          if (state.orders[i].done) { ordersDone += 1; }
        }
        var orderRatio = state.orders.length ? (ordersDone / state.orders.length) : 1;
        var scoreTarget = 580 + state.night * 14;
        // Require >= 1 completed order for victory (never free 1-star win at 0 orders from Mercy alone!)
        if (state.score > 0 && ordersDone >= 1 && (orderRatio >= 0.5 || state.score >= scoreTarget * 0.65)) {
          stars = 1;
        }
        if (state.score >= scoreTarget && orderRatio >= 0.75) {
          stars = 2;
        }
        if (state.score >= scoreTarget * 1.35 && (orderRatio >= 1.0 || (ordersDone >= 1 && state.mercyChoiceDecision === 'leave'))) {
          stars = 3;
        }
        won = stars >= 1;
        winnerSide = won ? 'player' : 'none';
      } else if (state.mode === 'sandbox') {
        won = state.score > 0;
        winnerSide = won ? 'player' : 'none';
      } else if (state.mode === 'endless') {
        won = state.score >= 1000;
        stars = state.score >= 4200 ? 3 : (state.score >= 2000 ? 2 : (won ? 1 : 0));
        winnerSide = won ? 'player' : 'none';
      } else {
        // Competitive modes (brawl, daily, local_2p, online_1v1): fair tie handling!
        if (state.score === state.rivalScore && state.score > 0) {
          isTie = true;
          won = false;
          winnerSide = 'tie';
        } else if (state.score > state.rivalScore && state.score > 0) {
          won = true;
          winnerSide = 'player';
        } else if (state.rivalScore > state.score) {
          won = false;
          winnerSide = 'rival';
        }
        stars = won ? (state.score >= 2900 ? 3 : (state.score >= 1500 ? 2 : 1)) : 0;
      }

      // Calibrated coin payout curve:
      // score === 0 -> 0 coins
      // loss with 1..50 score -> 35..60 consolation coins
      // novice (700-1400) -> 150-250 coins
      // skilled (2000-3400) -> 280-400 coins
      // mastery (4200+) -> 420-560 before decor tip, soft-capped at 680
      var coinsEarned = 0;
      var dailyFirstClearBonus = 0;
      var newlyUnlocked = [];

      if (state.mode !== 'sandbox') {
        if (state.score <= 0) {
          coinsEarned = 0;
        } else if (!won && state.score <= 50) {
          coinsEarned = clamp(35 + Math.floor(state.score * 0.5), 35, 60);
        } else {
          var baseClear = won ? 115 : 44;
          var scoreCoins = Math.floor(state.score / 22.4);
          var masteryBonus = state.score >= 4200 ? clamp(28 + Math.floor((state.score - 4200) / 65), 28, 64) : 0;
          var rivalBonus = state.rival ? clamp(Math.floor(safeNum(state.rival.rewardCoins, 180) * 0.08), 14, 36) : 16;
          var isFirstClear = false;
          if (state.mode === 'brawl' && won && !saveRef.defeatedRivals[String(state.rivalId)]) {
            isFirstClear = true;
          } else if (state.mode === 'story' && won && !saveRef.nightStars[String(state.night)]) {
            isFirstClear = true;
          }
          var firstClearBonus = isFirstClear ? 12 : 0;
          var decorTipPct = getDecorTipBonusPct(saveRef, loc);
          var dailyCoinMult = getDailyParam('coinMult', 1.0);
          var baseCoins = clamp(baseClear + scoreCoins + masteryBonus + rivalBonus + firstClearBonus, won ? 120 : 65, 560);
          // Apply decor tip bonus cleanly and soft-cap final payout at 680
          var decorBoost = 1 + decorTipPct / 1100;
          var scaled = baseCoins * decorBoost * dailyCoinMult;
          if (scaled > 560) {
            scaled = 560 + (scaled - 560) * 0.55;
          }
          coinsEarned = clamp(Math.round(scaled), won ? 120 : 65, 680);
        }

        if (state.mode === 'daily' && state.dailyDateKey && state.score > 0) {
          var prevDaily = saveRef.dailyBest[state.dailyDateKey];
          if (!prevDaily) {
            dailyFirstClearBonus = 80;
          }
          if (!prevDaily || state.score > safeNum(prevDaily.score, 0)) {
            saveRef.dailyBest[state.dailyDateKey] = {
              score: state.score,
              sauce: state.playerSauceId,
              broth: state.brothId,
              clearedAt: Date.now()
            };
          }
        }

        saveRef.coins += (coinsEarned + dailyFirstClearBonus);
        saveRef.totalScore += state.score;
        saveRef.stats.totalMatches += 1;

        if (state.mode === 'endless') {
          if (state.score > saveRef.endlessBest) {
            saveRef.endlessBest = state.score;
          }
          var finishedWave = Math.max(0, Math.floor(safeNum(state.endlessWave, 0)));
          if (finishedWave > safeNum(saveRef.endlessBestWave, 0)) {
            saveRef.endlessBestWave = finishedWave;
          }
        }

        if (state.mode === 'online_1v1' || state.mode === 'local_2p') {
          saveRef.stats.pvpMatches += 1;
          if (state.mode === 'online_1v1' && won) {
            saveRef.stats.totalOnlineWins += 1;
          }
        }

        if (won) {
          saveRef.saucesWonMap[state.playerSauceId] = true;
          if (state.mode === 'brawl') {
            saveRef.defeatedRivals[String(state.rivalId)] = true;
            if (state.rivalId > saveRef.bestRankCleared) {
              saveRef.bestRankCleared = state.rivalId;
            }
          } else if (state.mode === 'story') {
            var prevS = safeNum(saveRef.nightStars[String(state.night)], 0);
            if (stars > prevS) {
              saveRef.nightStars[String(state.night)] = stars;
            }
            if (state.night > saveRef.maxNightCleared) {
              saveRef.maxNightCleared = state.night;
            }
            if (state.night >= saveRef.storyNight && saveRef.storyNight < 100) {
              saveRef.storyNight = Math.min(100, state.night + 1);
            }
          }
        }

        if (state.score >= 1800 && state.matchStats.overcookedCount === 0 && state.matchStats.burntCount === 0) {
          saveRef.stats.cleanHighMatchCount += 1;
        }

        syncLiveStatsToSave();
        newlyUnlocked = evaluateAchievements(saveRef, loc, function (ach) {
          emit('achievement', { achievement: ach });
        });
      }

      var verdict = evaluatePosterVerdict(state.score, {
        mercyDone: state.mercyChoiceDecision === 'leave',
        preferMercy: state.mercyChoiceDecision === 'leave'
      }, loc);

      state.matchResult = {
        reason: reason || 'time_up',
        mode: state.mode,
        won: won,
        isTie: isTie,
        winnerSide: winnerSide,
        score: state.score,
        rivalScore: state.rivalScore,
        stars: stars,
        maxCombo: state.maxCombo,
        coinsEarned: coinsEarned,
        dailyFirstClearBonus: dailyFirstClearBonus,
        totalCoinsAwarded: coinsEarned + dailyFirstClearBonus,
        verdict: verdict,
        sauceId: state.playerSauceId,
        brothId: state.brothId,
        night: state.night,
        nightGuest: state.nightGuest,
        rivalId: state.rivalId,
        ordersDone: ordersDone,
        ordersTotal: state.orders.length,
        mercyDecision: state.mercyChoiceDecision,
        dailyDateKey: state.dailyDateKey,
        endlessWave: state.endlessWave,
        endlessStrikes: state.endlessStrikes,
        endlessBest: saveRef.endlessBest,
        endlessBestWave: saveRef.endlessBestWave,
        newAchievements: newlyUnlocked,
        stats: shallowCopy(state.matchStats),
        mural: getMuralStatus(saveRef, loc)
      };

      emit('match_end', state.matchResult);
      return state.matchResult;
    }

    function substep(dt) {
      if (state.hitstopTimer > 0) {
        state.hitstopTimer = Math.max(0, state.hitstopTimer - dt);
        return;
      }

      state.elapsed += dt;

      if (state.clashCooldownTimer > 0) {
        state.clashCooldownTimer = Math.max(0, state.clashCooldownTimer - dt);
      }

      var sk;
      for (sk in state.skillCooldowns) {
        if (hasOwn(state.skillCooldowns, sk) && state.skillCooldowns[sk] > 0) {
          state.skillCooldowns[sk] = Math.max(0, state.skillCooldowns[sk] - dt);
        }
      }
      for (sk in state.rivalSkillCooldowns) {
        if (hasOwn(state.rivalSkillCooldowns, sk) && state.rivalSkillCooldowns[sk] > 0) {
          state.rivalSkillCooldowns[sk] = Math.max(0, state.rivalSkillCooldowns[sk] - dt);
        }
      }

      if (state.feverTimer > 0) {
        state.feverTimer = Math.max(0, state.feverTimer - dt);
        if (state.feverTimer === 0) {
          emit('fever_end', { side: 'player' });
        }
      }

      if (state.chiliCloudTimer > 0) {
        state.chiliCloudTimer = Math.max(0, state.chiliCloudTimer - dt);
        if (state.chiliCloudTimer === 0) {
          state.chiliCloudOwner = null;
        }
      }

      if (state.cornerRevealTimer > 0) {
        state.cornerRevealTimer = Math.max(0, state.cornerRevealTimer - dt);
      }

      // Endless mode escalating waves (every 25s)
      if (state.mode === 'endless') {
        state.endlessWaveTimer -= dt;
        if (state.endlessWaveTimer <= 0) {
          state.endlessWave += 1;
          state.endlessWaveTimer = ENDLESS_WAVE_SEC;
          state.endlessHeatScale = clamp(1.0 + (state.endlessWave - 1) * 0.08, 1.0, 1.85);
          var nextRivalId = ((state.endlessWave - 1) % 12) + 1;
          state.rivalId = nextRivalId;
          state.rival = getRivalDef(nextRivalId);
          state.rivalAi = buildRivalAiProfile(state.rival);
          emit('endless_wave', {
            wave: state.endlessWave,
            rival: state.rival,
            heatScale: state.endlessHeatScale
          });
        }
      }

      state.boilMeter = clamp(state.boilMeter + dt * 2.0, 0, 100);
      state.rivalBoilMeter = clamp(state.rivalBoilMeter + dt * 1.6, 0, 100);

      updateCells(dt);
      updateStick(state.playerStick, dt);
      updateStick(state.rivalStick, dt);
      updateItems(dt);
      updateClash(dt);
      updateRivalAi(dt);

      if (state.phase !== 'playing') { return; }

      state.spawnTimer -= dt;
      if (state.spawnTimer <= 0) {
        state.spawnTimer = state.mode === 'sandbox' ? 4.0 : 2.6;
        if (state.items.length < 5) {
          var ing = pickWeightedIngredient(state.ingredientPool);
          var cellIdx = rng.int(0, 8);
          spawnItem(ing.id, cellIdx, 'shared');
        }
      }

      maybeTriggerMercyChoice();

      if (state.timeLimit > 0) {
        state.timeLeft = Math.max(0, state.timeLeft - dt);
        if (state.timeLeft <= 0) {
          finishMatch('time_up');
        }
      }
    }

    function step(dt) {
      if (!state || state.phase !== 'playing') { return state; }
      var remaining = clamp(safeNum(dt, 0), 0, 0.5);
      while (remaining > 0.00001 && state.phase === 'playing') {
        var slice = remaining > MAX_SUBSTEP ? MAX_SUBSTEP : remaining;
        substep(slice);
        remaining -= slice;
      }
      return state;
    }

    function pause() {
      if (state && state.phase === 'playing') {
        state.phase = 'paused';
      }
    }

    function resume() {
      if (state && state.phase === 'paused') {
        state.phase = 'playing';
      }
    }

    function swapSandboxLoadout(cfg) {
      if (!state || state.mode !== 'sandbox' || !cfg) { return { ok: false }; }
      if (cfg.brothId) {
        var b = getBrothDef(cfg.brothId);
        state.brothId = b.id;
        var freshCells = createCells(b);
        var i;
        for (i = 0; i < 9; i += 1) {
          state.cells[i].baseHeatMult = freshCells[i].baseHeatMult;
          state.cells[i].effectiveHeat = freshCells[i].effectiveHeat;
        }
      }
      if (cfg.chopstickId) {
        state.playerStick.chopstickId = getChopstickDef(cfg.chopstickId).id;
      }
      if (cfg.sauceId) {
        state.playerSauceId = getSauceDef(cfg.sauceId).id;
      }
      return { ok: true, brothId: state.brothId, chopstickId: state.playerStick.chopstickId, sauceId: state.playerSauceId };
    }

    // =========================================================================
    // Online 1v1 Headless Sync Protocol & Host Disconnect AI Takeover
    // =========================================================================

    function convertOnlineToAiBrawl(takeoverOpts) {
      if (!state || state.phase === 'ended') {
        return { ok: false, reason: 'already_ended' };
      }
      var tOpts = takeoverOpts || {};
      var targetRivalId = tOpts.rivalId !== undefined
        ? clamp(Math.floor(safeNum(tOpts.rivalId, state.rivalId || 4)), 1, 12)
        : clamp(safeNum(state.rivalId, 4), 1, 12);
      state.mode = 'brawl';
      state.isHost = true;
      state.rivalAiEnabled = true;
      state.rivalId = targetRivalId;
      state.rival = getRivalDef(targetRivalId);
      state.rivalAi = buildRivalAiProfile(state.rival);
      if (state.timeLimit <= 0) {
        state.timeLimit = DEFAULT_MATCH_SEC;
        state.timeLeft = DEFAULT_MATCH_SEC;
      }
      state.clash.active = false;
      state.rivalStick.telegraphUid = null;
      state.rivalStick.telegraphTimer = 0;
      state.aiClock.decisionTimer = 0.4;
      state.aiClock.dropTimer = 1.4;
      state.aiClock.skillTimer = 6.0;
      if (state.phase === 'paused') {
        state.phase = 'playing';
      }
      emit('ai_takeover', {
        mode: state.mode,
        rival: state.rival,
        timeLeft: state.timeLeft,
        score: state.score,
        rivalScore: state.rivalScore
      });
      return {
        ok: true,
        mode: state.mode,
        rival: state.rival,
        timeLeft: state.timeLeft
      };
    }

    function applyRemoteInput(msg) {
      if (!state || !msg || typeof msg !== 'object') { return { ok: false }; }
      var side = msg.side === 'player' ? 'player' : 'rival';
      var shouldMirrorCell = (side === 'rival' && msg.mirrorCell !== false);
      var shouldMirrorCoords = (side === 'rival' && msg.mirrorCoords === true);
      var t = msg.type;
      if (t === 'move') {
        var mx = shouldMirrorCoords ? -safeNum(msg.x, 0) : safeNum(msg.x, 0);
        var my = shouldMirrorCoords ? -safeNum(msg.y, 0) : safeNum(msg.y, 0);
        setStickTarget(side, mx, my, msg.isDown);
        return { ok: true };
      }
      if (t === 'drop') {
        var dropTarget;
        if (typeof msg.cellIdx === 'number') {
          var rawCell = clamp(Math.floor(msg.cellIdx), 0, 8);
          dropTarget = shouldMirrorCell ? (8 - rawCell) : rawCell;
        } else {
          var dx = safeNum(msg.x, 0);
          var dy = safeNum(msg.y, 0);
          dropTarget = shouldMirrorCell ? { x: -dx, y: -dy } : { x: dx, y: dy };
        }
        return dropIngredient(side, msg.ingredientId, dropTarget);
      }
      if (t === 'grab') {
        var gx = shouldMirrorCoords ? -safeNum(msg.x, 0) : safeNum(msg.x, 0);
        var gy = shouldMirrorCoords ? -safeNum(msg.y, 0) : safeNum(msg.y, 0);
        return grabOrDip(side, gx, gy);
      }
      if (t === 'dip') {
        return dipItem(side, msg.itemUid);
      }
      if (t === 'harvest') {
        return harvestItem(side, msg.itemUid);
      }
      if (t === 'release') {
        return releaseStick(side);
      }
      if (t === 'clash_tap') {
        return tapClash(side);
      }
      if (t === 'skill') {
        var sCell = msg.targetCellIdx;
        if (typeof sCell === 'number' && shouldMirrorCell) {
          sCell = 8 - clamp(Math.floor(sCell), 0, 8);
        }
        return useSkill(side, msg.skillId, sCell);
      }
      return { ok: false, reason: 'unknown_msg_type' };
    }

    function roundCooldownMap(cdMap) {
      var out = {};
      var k;
      for (k in cdMap) {
        if (hasOwn(cdMap, k)) {
          out[k] = Math.round(safeNum(cdMap[k], 0) * 100) / 100;
        }
      }
      return out;
    }

    function getSyncPacket() {
      if (!state) { return null; }
      var itemsOut = [];
      var i;
      for (i = 0; i < state.items.length; i += 1) {
        var it = state.items[i];
        itemsOut.push({
          uid: it.uid,
          ingredientId: it.ingredientId,
          cellIdx: it.cellIdx,
          x: Math.round(it.x * 1000) / 1000,
          y: Math.round(it.y * 1000) / 1000,
          cookSec: Math.round(it.cookSec * 1000) / 1000,
          owner: it.owner,
          dipCount: it.dipCount,
          heldBy: it.heldBy
        });
      }
      var cellsOut = [];
      for (i = 0; i < 9; i += 1) {
        cellsOut.push({
          p: Math.round(state.cells[i].plumFrostTimer * 100) / 100,
          c: Math.round(state.cells[i].chiliSurgeTimer * 100) / 100
        });
      }
      var pkt = {
        seq: nextPacketSeq,
        phase: state.phase,
        elapsed: Math.round(state.elapsed * 1000) / 1000,
        timeLeft: Math.round(state.timeLeft * 1000) / 1000,
        brothId: state.brothId,
        playerSauceId: state.playerSauceId,
        rivalSauceId: state.rivalSauceId,
        score: state.score,
        rivalScore: state.rivalScore,
        combo: state.combo,
        rivalCombo: state.rivalCombo,
        boilMeter: Math.round(state.boilMeter * 10) / 10,
        rivalBoilMeter: Math.round(state.rivalBoilMeter * 10) / 10,
        feverTimer: Math.round(state.feverTimer * 100) / 100,
        chiliCloudTimer: Math.round(state.chiliCloudTimer * 100) / 100,
        chiliCloudOwner: state.chiliCloudOwner,
        playerTray: state.playerTray.slice(0),
        rivalTray: state.rivalTray.slice(0),
        skillCooldowns: roundCooldownMap(state.skillCooldowns),
        rivalSkillCooldowns: roundCooldownMap(state.rivalSkillCooldowns),
        guestStats: {
          crispy: state.rivalMatchStats.crispyCount,
          goldCrispy: state.rivalMatchStats.goldCrispyCount,
          steals: state.rivalMatchStats.steals,
          clashesWon: state.rivalMatchStats.clashesWon,
          maxCombo: state.rivalMatchStats.maxCombo
        },
        hostStats: {
          crispy: state.matchStats.crispyCount,
          goldCrispy: state.matchStats.goldCrispyCount,
          steals: state.matchStats.steals,
          clashesWon: state.matchStats.clashesWon,
          maxCombo: state.maxCombo
        },
        playerStick: {
          x: Math.round(state.playerStick.x * 1000) / 1000,
          y: Math.round(state.playerStick.y * 1000) / 1000,
          grabbing: state.playerStick.grabbing,
          heldUid: state.playerStick.heldUid,
          stunTimer: Math.round(state.playerStick.stunTimer * 100) / 100,
          garlicStunTimer: Math.round(state.playerStick.garlicStunTimer * 100) / 100,
          garlicTrapActive: state.playerStick.garlicTrapActive
        },
        rivalStick: {
          x: Math.round(state.rivalStick.x * 1000) / 1000,
          y: Math.round(state.rivalStick.y * 1000) / 1000,
          grabbing: state.rivalStick.grabbing,
          heldUid: state.rivalStick.heldUid,
          stunTimer: Math.round(state.rivalStick.stunTimer * 100) / 100,
          garlicStunTimer: Math.round(state.rivalStick.garlicStunTimer * 100) / 100,
          garlicTrapActive: state.rivalStick.garlicTrapActive
        },
        clash: shallowCopy(state.clash),
        cells: cellsOut,
        items: itemsOut
      };
      nextPacketSeq += 1;
      return pkt;
    }

    function arraysEqual(a, b) {
      if (!a || !b || a.length !== b.length) { return false; }
      var i;
      for (i = 0; i < a.length; i += 1) {
        if (a[i] !== b[i]) { return false; }
      }
      return true;
    }

    function applySyncSnapshot(snap, syncOpts) {
      if (!state || !snap || typeof snap !== 'object') { return false; }
      var mirror = Boolean(syncOpts && syncOpts.mirror);
      var i;

      var prevPhase = state.phase;
      var incomingEnded = (snap.phase === 'ended');
      state.phase = incomingEnded ? prevPhase : (snap.phase || state.phase);
      state.elapsed = safeNum(snap.elapsed, state.elapsed);
      state.timeLeft = safeNum(snap.timeLeft, state.timeLeft);
      state.feverTimer = safeNum(snap.feverTimer, 0);
      state.chiliCloudTimer = safeNum(snap.chiliCloudTimer, 0);
      if (snap.chiliCloudOwner === 'player' || snap.chiliCloudOwner === 'rival') {
        state.chiliCloudOwner = mirror ? (snap.chiliCloudOwner === 'player' ? 'rival' : 'player') : snap.chiliCloudOwner;
      } else {
        state.chiliCloudOwner = null;
      }

      // Sync authoritative brothId so Guest renders the exact same pot broth!
      if (snap.brothId && snap.brothId !== state.brothId) {
        var bDef = getBrothDef(snap.brothId);
        state.brothId = bDef.id;
        var freshCells = createCells(bDef);
        for (i = 0; i < 9; i += 1) {
          state.cells[i].baseHeatMult = freshCells[i].baseHeatMult;
          state.cells[i].effectiveHeat = freshCells[i].effectiveHeat;
        }
      }

      if (mirror) {
        state.score = safeNum(snap.rivalScore, 0);
        state.rivalScore = safeNum(snap.score, 0);
        state.combo = safeNum(snap.rivalCombo, 0);
        state.rivalCombo = safeNum(snap.combo, 0);
        state.boilMeter = safeNum(snap.rivalBoilMeter, 0);
        state.rivalBoilMeter = safeNum(snap.boilMeter, 0);
        if (snap.rivalSauceId) { state.playerSauceId = snap.rivalSauceId; }
        if (snap.playerSauceId) { state.rivalSauceId = snap.playerSauceId; }
      } else {
        state.score = safeNum(snap.score, 0);
        state.rivalScore = safeNum(snap.rivalScore, 0);
        state.combo = safeNum(snap.combo, 0);
        state.rivalCombo = safeNum(snap.rivalCombo, 0);
        state.boilMeter = safeNum(snap.boilMeter, 0);
        state.rivalBoilMeter = safeNum(snap.rivalBoilMeter, 0);
        if (snap.playerSauceId) { state.playerSauceId = snap.playerSauceId; }
        if (snap.rivalSauceId) { state.rivalSauceId = snap.rivalSauceId; }
      }

      // Sync trays & emit tray_sync when changed
      var nextPlayerTray = mirror ? snap.rivalTray : snap.playerTray;
      var nextRivalTray = mirror ? snap.playerTray : snap.rivalTray;
      var trayChanged = false;
      if (nextPlayerTray && nextPlayerTray.length) {
        if (!arraysEqual(state.playerTray, nextPlayerTray)) {
          state.playerTray = nextPlayerTray.slice(0);
          trayChanged = true;
        }
      }
      if (nextRivalTray && nextRivalTray.length) {
        state.rivalTray = nextRivalTray.slice(0);
      }
      if (trayChanged) {
        emit('tray_sync', { playerTray: state.playerTray.slice(0), rivalTray: state.rivalTray.slice(0) });
      }

      // Sync skill cooldowns
      var pCdSrc = mirror ? snap.rivalSkillCooldowns : snap.skillCooldowns;
      var rCdSrc = mirror ? snap.skillCooldowns : snap.rivalSkillCooldowns;
      var k;
      if (pCdSrc) {
        for (k in state.skillCooldowns) {
          if (hasOwn(state.skillCooldowns, k) && hasOwn(pCdSrc, k)) {
            state.skillCooldowns[k] = safeNum(pCdSrc[k], 0);
          }
        }
      }
      if (rCdSrc) {
        for (k in state.rivalSkillCooldowns) {
          if (hasOwn(state.rivalSkillCooldowns, k) && hasOwn(rCdSrc, k)) {
            state.rivalSkillCooldowns[k] = safeNum(rCdSrc[k], 0);
          }
        }
      }

      // Sync Guest/Host live match stats for accurate End-of-Match Poster
      var myStatsSrc = mirror ? snap.guestStats : snap.hostStats;
      if (myStatsSrc && typeof myStatsSrc === 'object') {
        state.matchStats.crispyCount = Math.max(0, Math.floor(safeNum(myStatsSrc.crispy, state.matchStats.crispyCount)));
        state.matchStats.goldCrispyCount = Math.max(0, Math.floor(safeNum(myStatsSrc.goldCrispy, state.matchStats.goldCrispyCount)));
        state.matchStats.steals = Math.max(0, Math.floor(safeNum(myStatsSrc.steals, state.matchStats.steals)));
        state.matchStats.clashesWon = Math.max(0, Math.floor(safeNum(myStatsSrc.clashesWon, state.matchStats.clashesWon)));
        state.maxCombo = Math.max(state.maxCombo, Math.floor(safeNum(myStatsSrc.maxCombo, 0)));
      }

      var pSrc = mirror ? snap.rivalStick : snap.playerStick;
      var rSrc = mirror ? snap.playerStick : snap.rivalStick;
      if (pSrc) {
        state.playerStick.x = mirror ? -safeNum(pSrc.x, 0) : safeNum(pSrc.x, 0);
        state.playerStick.y = mirror ? -safeNum(pSrc.y, 0) : safeNum(pSrc.y, 0);
        state.playerStick.tipX = state.playerStick.x;
        state.playerStick.tipY = state.playerStick.y;
        state.playerStick.targetX = state.playerStick.x;
        state.playerStick.targetY = state.playerStick.y;
        state.playerStick.grabbing = Boolean(pSrc.grabbing);
        state.playerStick.heldUid = pSrc.heldUid !== undefined ? pSrc.heldUid : null;
        state.playerStick.stunTimer = safeNum(pSrc.stunTimer, 0);
        state.playerStick.garlicStunTimer = safeNum(pSrc.garlicStunTimer, 0);
        state.playerStick.garlicTrapActive = Boolean(pSrc.garlicTrapActive);
      }
      if (rSrc) {
        state.rivalStick.x = mirror ? -safeNum(rSrc.x, 0) : safeNum(rSrc.x, 0);
        state.rivalStick.y = mirror ? -safeNum(rSrc.y, 0) : safeNum(rSrc.y, 0);
        state.rivalStick.tipX = state.rivalStick.x;
        state.rivalStick.tipY = state.rivalStick.y;
        state.rivalStick.targetX = state.rivalStick.x;
        state.rivalStick.targetY = state.rivalStick.y;
        state.rivalStick.grabbing = Boolean(rSrc.grabbing);
        state.rivalStick.heldUid = rSrc.heldUid !== undefined ? rSrc.heldUid : null;
        state.rivalStick.stunTimer = safeNum(rSrc.stunTimer, 0);
        state.rivalStick.garlicStunTimer = safeNum(rSrc.garlicStunTimer, 0);
        state.rivalStick.garlicTrapActive = Boolean(rSrc.garlicTrapActive);
      }

      if (snap.cells && snap.cells.length === 9) {
        for (i = 0; i < 9; i += 1) {
          var dstIdx = mirror ? (8 - i) : i;
          state.cells[dstIdx].plumFrostTimer = safeNum(snap.cells[i].p, 0);
          state.cells[dstIdx].chiliSurgeTimer = safeNum(snap.cells[i].c, 0);
        }
      }

      if (snap.clash) {
        state.clash = shallowCopy(snap.clash);
        if (mirror) {
          state.clash.tug = clamp(1.0 - safeNum(snap.clash.tug, 0.5), 0, 1);
          state.clash.x = -safeNum(snap.clash.x, 0);
          state.clash.y = -safeNum(snap.clash.y, 0);
        }
      }

      if (snap.items && snap.items.length !== undefined) {
        var rebuilt = [];
        for (i = 0; i < snap.items.length; i += 1) {
          var si = snap.items[i];
          var ing = getIngredientDef(si.ingredientId);
          var owner = si.owner;
          var heldBy = si.heldBy;
          if (mirror) {
            owner = owner === 'player' ? 'rival' : (owner === 'rival' ? 'player' : 'shared');
            heldBy = heldBy === 'player' ? 'rival' : (heldBy === 'rival' ? 'player' : null);
          }
          var itemObj = {
            uid: si.uid,
            ingredientId: ing.id,
            category: ing.category || 'crispy_offal',
            spriteKey: ing.spriteKey || 'tripe_raw',
            cookedSpriteKey: ing.cookedSpriteKey || ing.spriteKey || 'tripe_crispy',
            cellIdx: mirror ? (8 - clamp(si.cellIdx, 0, 8)) : clamp(si.cellIdx, 0, 8),
            x: mirror ? -safeNum(si.x, 0) : safeNum(si.x, 0),
            y: mirror ? -safeNum(si.y, 0) : safeNum(si.y, 0),
            vx: 0,
            vy: 0,
            cookSec: safeNum(si.cookSec, 0),
            idealSec: safeNum(ing.idealSec, 7.5),
            toleranceSec: safeNum(ing.toleranceSec, 1.1),
            slipperiness: clamp(safeNum(ing.slipperiness, 0.2), 0.05, 0.90),
            baseScore: safeNum(ing.baseScore, 140),
            progress: 0,
            state: 'raw',
            quality: 'raw',
            isPerfect: false,
            owner: owner,
            dipCount: safeNum(si.dipCount, 0),
            dipBoostTimer: 0,
            heldBy: heldBy,
            wobblePhase: (si.uid * 1.37) % (Math.PI * 2),
            plumFrozen: false,
            mercyTarget: false,
            burntTimer: 0
          };
          refreshItemState(itemObj);
          rebuilt.push(itemObj);
          if (si.uid >= nextItemUid) { nextItemUid = si.uid + 1; }
        }
        state.items = rebuilt;
      }

      updateCells(0);
      if (incomingEnded && prevPhase !== 'ended') {
        finishMatch('online_sync');
      }
      return true;
    }

    function getRenderSnapshot() {
      if (!state) { return null; }
      var decorVisuals = getActiveDecorVisuals(saveRef, loc);
      var decorIds = [];
      var i;
      for (i = 0; i < decorVisuals.length; i += 1) {
        decorIds.push(decorVisuals[i].id);
      }
      return {
        mode: state.mode,
        phase: state.phase,
        elapsed: state.elapsed,
        timeLeft: state.timeLeft,
        timeLimit: state.timeLimit,
        brothId: state.brothId,
        recommendedBrothId: state.recommendedBrothId,
        playerSauceId: state.playerSauceId,
        rivalSauceId: state.rivalSauceId,
        score: state.score,
        rivalScore: state.rivalScore,
        combo: state.combo,
        rivalCombo: state.rivalCombo,
        boilMeter: state.boilMeter,
        rivalBoilMeter: state.rivalBoilMeter,
        feverMeter: state.feverMeter,
        feverTimer: state.feverTimer,
        chiliCloudTimer: state.chiliCloudTimer,
        night: state.night,
        nightGuest: state.nightGuest,
        rival: state.rival,
        dailyModifier: state.dailyModifier,
        cells: state.cells,
        items: state.items,
        playerStick: state.playerStick,
        rivalStick: state.rivalStick,
        playerTray: state.playerTray,
        rivalTray: state.rivalTray,
        skillCooldowns: state.skillCooldowns,
        rivalSkillCooldowns: state.rivalSkillCooldowns,
        clash: state.clash,
        clashCooldownTimer: state.clashCooldownTimer,
        orders: state.orders,
        mercyPrompted: state.mercyPrompted,
        mercyResolved: state.mercyResolved,
        mercyChoiceDecision: state.mercyChoiceDecision,
        mercyItemUid: state.mercyItemUid,
        mercyActionType: state.mercyActionType,
        activeDecorIds: decorIds,
        activeDecorVisuals: decorVisuals,
        cozyMood: getActiveDecorMoodBonus(saveRef, loc),
        endlessWave: state.endlessWave,
        endlessStrikes: state.endlessStrikes,
        endlessMaxStrikes: state.endlessMaxStrikes,
        endlessLives: Math.max(0, state.endlessMaxStrikes - state.endlessStrikes),
        endlessHeatScale: state.endlessHeatScale,
        endlessBest: saveRef.endlessBest,
        endlessBestWave: saveRef.endlessBestWave,
        dailyStreak: saveRef.dailyStreak,
        lastCheckInDate: saveRef.lastCheckInDate
      };
    }

    start(opts);

    return {
      start: start,
      step: step,
      pause: pause,
      resume: resume,
      finishMatch: finishMatch,
      setStickTarget: setStickTarget,
      dropIngredient: dropIngredient,
      grabOrDip: grabOrDip,
      dipItem: dipItem,
      harvestItem: harvestItem,
      releaseStick: releaseStick,
      tapClash: tapClash,
      useSkill: useSkill,
      resolveMercyChoice: resolveMercyChoice,
      swapSandboxLoadout: swapSandboxLoadout,
      convertOnlineToAiBrawl: convertOnlineToAiBrawl,
      applyRemoteInput: applyRemoteInput,
      getSyncPacket: getSyncPacket,
      applySyncSnapshot: applySyncSnapshot,
      getCellAt: getCellAt,
      getState: function () { return state; },
      getSave: function () { return saveRef; },
      getRenderSnapshot: getRenderSnapshot,
      getMatchResult: function () { return state ? state.matchResult : null; }
    };
  }

  var HotpotSim = {
    VERSION: ENGINE_VERSION,
    STORAGE_KEY: STORAGE_KEY,
    CELL_COORDS: CELL_COORDS,
    MERCY_NIGHTS: MERCY_NIGHTS,
    MERCY_SERVE_NIGHTS: MERCY_SERVE_NIGHTS,
    MERCY_LEAVE_NIGHTS: MERCY_LEAVE_NIGHTS,
    createRng: createRng,
    hashString: hashString,
    getUtc8DateString: getUtc8DateString,
    getDailyPotConfig: getDailyPotConfig,
    evaluatePosterVerdict: evaluatePosterVerdict,
    getCellAt: getCellAt,
    getNightAct: getNightAct,
    resolveNightGuest: resolveNightGuest,
    isMercyNight: isMercyNight,
    getMercyActionType: getMercyActionType,
    getLocale: getLocale,
    setLocale: setLocale,
    createEngine: createEngine,
    Save: {
      createDefault: createDefaultSave,
      normalize: normalizeSave,
      load: safeReadStorage,
      save: safeWriteStorage,
      reset: function () {
        var fresh = createDefaultSave();
        return safeWriteStorage(fresh);
      },
      exportCloud: exportCloud,
      importCloud: importCloud,
      claimDailyStreak: claimDailyStreak,
      buyBroth: buyBroth,
      equipBroth: equipBroth,
      buyChopstick: buyChopstick,
      equipChopstick: equipChopstick,
      equipSauce: equipSauce,
      buyDecor: buyDecor,
      toggleDecor: toggleDecor,
      getDecorTipBonusPct: getDecorTipBonusPct,
      getActiveDecorVisuals: getActiveDecorVisuals,
      getActiveDecorMoodBonus: getActiveDecorMoodBonus,
      getMuralStatus: getMuralStatus,
      getAchievementMetricValue: getAchievementMetricValue,
      evaluateAchievements: evaluateAchievements
    }
  };

  root.HotpotSim = HotpotSim;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = HotpotSim;
  }
})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));
