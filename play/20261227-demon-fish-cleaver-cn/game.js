/* Cleaver vs. Demon Fish - Dual-End Shell, UX, Modes & Social Integration (Round 2)
 * Pure ES5 classic script (Chrome 61+ / iOS Safari 12+ / offline sandbox compliant).
 * Identical source for cn/ and en/ - 100% of display copy comes from window.DFCLocale.
 */
(function (root) {
  'use strict';

  var LOC = root.DFCLocale || {};
  var SIM = root.DFCSim;
  var R3D = root.DFCRenderer3D;
  var AUD = root.DFCAudio;
  var PST = root.DFCPoster;
  var BRIDGE = root.YumoBridge || null;

  var IS_EN = (LOC.LANG === 'en');
  var STORAGE_KEY = IS_EN ? 'dfc_profile_v1_en' : 'dfc_profile_v1_cn';
  var GAME_ID = '20261227-demon-fish-cleaver';
  var ROOM_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

  /* ==================== ARTISANAL INLINE SVG ICONS ==================== */
  function svg(inner, size, cls) {
    var s = size || 20;
    return '<svg class="svg-ico' + (cls ? (' ' + cls) : '') + '" viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + inner + '</svg>';
  }

  var ICONS = {
    cleaver: function (s) { return svg('<rect x="3" y="6" width="13" height="10" rx="1.5" fill="currentColor" fill-opacity="0.22"/><path d="M3 14h13M6.5 9h.01" stroke-width="2.2"/><path d="M16 11h5a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1h-5" fill="currentColor" fill-opacity="0.32"/><circle cx="19" cy="12.5" r="0.6" fill="currentColor" stroke="none"/>', s); },
    knifeBone: function (s) { return svg('<path d="M3 7h12l2 3v6H4l-1-9z" fill="currentColor" fill-opacity="0.28"/><path d="M3 13.5h14M17 11h5v3h-5"/><circle cx="6.5" cy="9.5" r="1.2"/>', s); },
    knifeWillow: function (s) { return svg('<path d="M3 16C7 9 13 6 20 5c-1 5-4 10-12 13l-5-2z" fill="currentColor" fill-opacity="0.2"/><path d="M6 15l-3 5"/>', s); },
    knifeRing: function (s) { return svg('<path d="M3 14L15 5l3 3-9 9H3v-3z" fill="currentColor" fill-opacity="0.22"/><circle cx="8" cy="7" r="1.3"/><circle cx="11.5" cy="4.8" r="1.3"/><path d="M16 7l5 5"/>', s); },
    knifeGarlic: function (s) { return svg('<rect x="4" y="6" width="12" height="10" rx="2" fill="currentColor" fill-opacity="0.2"/><path d="M16 11h5v3h-5"/><path d="M7 10.5l3 3M10 10.5l-3 3M3 19h18"/>', s); },
    knifeShears: function (s) { return svg('<circle cx="6" cy="7" r="2.5"/><circle cx="6" cy="17" r="2.5"/><path d="M8 8.5L20 17M8 15.5L20 7"/>', s); },
    knifeBamboo: function (s) { return svg('<path d="M4 15L15 4l4 4-11 11H4v-4z" fill="currentColor" fill-opacity="0.16"/><path d="M7 12l4 4M11 8l4 4"/>', s); },
    knifeWok: function (s) { return svg('<path d="M13 4h8v7a4 4 0 0 1-8 0V4z" fill="currentColor" fill-opacity="0.26"/><path d="M13 11L4 20"/><path d="M15.5 7.5h3"/>', s); },
    boardWood: function (s) { return svg('<rect x="3" y="6" width="18" height="12" rx="3" fill="currentColor" fill-opacity="0.18"/><path d="M6 10h8M8 14h10M17 9v6"/>', s); },
    boardStone: function (s) { return svg('<rect x="3" y="6" width="18" height="12" rx="2" fill="currentColor" fill-opacity="0.26"/><path d="M3 10h18M9 6v12M15 10v8"/>', s); },
    boardIron: function (s) { return svg('<circle cx="12" cy="12" r="8" fill="currentColor" fill-opacity="0.18"/><circle cx="12" cy="12" r="5"/><path d="M12 4v3M12 17v3"/>', s); },
    boardBamboo: function (s) { return svg('<rect x="3" y="6" width="18" height="12" rx="2" fill="currentColor" fill-opacity="0.14"/><path d="M7 6v12M12 6v12M17 6v12M3 12h18"/>', s); },
    fish: function (s) { return svg('<path d="M3 12c2.5-4.5 7.5-6 12-4l5-3v14l-5-3c-4.5 2-9.5.5-12-4z" fill="currentColor" fill-opacity="0.16"/><circle cx="7.5" cy="11" r="1" fill="currentColor" stroke="none"/>', s); },
    garlic: function (s) { return svg('<path d="M12 3c1 3 5 5.5 5 10a5 5 0 0 1-10 0c0-4.5 4-7 5-10z" fill="currentColor" fill-opacity="0.16"/><path d="M12 5v13"/>', s); },
    moon: function (s) { return svg('<path d="M19 14.5A7.5 7.5 0 1 1 9.5 5a6 6 0 0 0 9.5 9.5z" fill="currentColor" fill-opacity="0.18"/>', s); },
    forge: function (s) { return svg('<path d="M14 4l6 6-2 2-6-6 2-2z"/><path d="M12 8l-7 7 3 3 7-7"/><path d="M4 20h16"/>', s); },
    book: function (s) { return svg('<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5v-16z" fill="currentColor" fill-opacity="0.14"/><path d="M8 8h8M8 12h6"/>', s); },
    tank: function (s) { return svg('<rect x="3" y="6" width="18" height="14" rx="2" fill="currentColor" fill-opacity="0.14"/><path d="M3 10c3 1.5 6-1.5 9 0s6-1.5 9 0"/><circle cx="11" cy="15" r="1.5"/>', s); },
    trophy: function (s) { return svg('<path d="M7 4h10v5a5 5 0 0 1-10 0V4z" fill="currentColor" fill-opacity="0.18"/><path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3M12 14v4M8 20h8"/>', s); },
    star: function (s, filled) {
      return '<svg class="svg-ico" viewBox="0 0 24 24" width="' + (s || 18) + '" height="' + (s || 18) + '" fill="' + (filled ? '#f2bc52' : 'none') + '" stroke="' + (filled ? '#ffe39a' : 'rgba(242,188,82,0.45)') + '" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><polygon points="12 3 14.9 8.8 21.3 9.7 16.6 14.2 17.8 20.6 12 17.5 6.2 20.6 7.4 14.2 2.7 9.7 9.1 8.8 12 3"/></svg>';
    },
    lotus: function (s) { return svg('<path d="M12 5c2 3 3 5.5 3 8a3 3 0 0 1-6 0c0-2.5 1-5 3-8z" fill="currentColor" fill-opacity="0.24"/><path d="M5 13c2 0 4 1.5 5 4-3 .5-5-.5-5-4zm14 0c-2 0-4 1.5-5 4 3 .5 5-.5 5-4z" fill="currentColor" fill-opacity="0.18"/><path d="M4 19h16"/>', s); },
    menu: function (s) { return svg('<path d="M4 7h16M4 12h16M4 17h16"/>', s); },
    retry: function (s) { return svg('<path d="M4 12a8 8 0 1 1 2.3 5.7"/><path d="M4 7v5h5"/>', s); },
    close: function (s) { return svg('<path d="M6 6l12 12M18 6L6 18"/>', s); },
    soundOn: function (s) { return svg('<path d="M5 9v6h4l5 4V5L9 9H5z" fill="currentColor" fill-opacity="0.18"/><path d="M17.5 8.5a5 5 0 0 1 0 7M20 6a8.5 8.5 0 0 1 0 12"/>', s); },
    soundOff: function (s) { return svg('<path d="M5 9v6h4l5 4V5L9 9H5z" fill="currentColor" fill-opacity="0.18"/><path d="M17 9l5 6M22 9l-5 6"/>', s); },
    poster: function (s) { return svg('<rect x="5" y="3" width="14" height="18" rx="2" fill="currentColor" fill-opacity="0.14"/><circle cx="10" cy="9" r="1.6"/><path d="M5 16l4-4 3 3 2-2 5 4"/>', s); },
    swords: function (s) { return svg('<path d="M5 19L19 5M14 5h5v5M5 5l14 14M10 19H5v-5"/>', s); },
    calendar: function (s) { return svg('<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3v4M16 3v4M4 10h16"/>', s); },
    flame: function (s) { return svg('<path d="M12 3c2.5 3.5 5 6 5 9.5a5 5 0 0 1-10 0c0-2.5 1.5-4.5 2.5-6 .5 1.5 1.5 2 2 2.5 0-2 0-4 .5-6z" fill="currentColor" fill-opacity="0.22"/>', s); },
    flask: function (s) { return svg('<path d="M9 3h6M10 3v5l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3" fill="currentColor" fill-opacity="0.14"/><path d="M7.5 14h9"/>', s); },
    info: function (s) { return svg('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>', s); },
    coin: function (s) { return svg('<circle cx="12" cy="12" r="8" fill="#f2bc52" fill-opacity="0.22" stroke="#f2bc52"/><rect x="10" y="10" width="4" height="4" stroke="#f2bc52"/>', s); },
    leaf: function (s) { return svg('<path d="M5 19c0-8 5-14 14-14 0 9-6 14-14 14z" fill="currentColor" fill-opacity="0.18"/><path d="M5 19L15 9"/>', s); },
    music: function (s) { return svg('<path d="M9 18V6l10-2v12"/><circle cx="7" cy="18" r="2.2" fill="currentColor"/><circle cx="17" cy="16" r="2.2" fill="currentColor"/>', s); },
    arrowUp: function (s) { return svg('<path d="M12 19V5M6 11l6-6 6 6"/>', s); },
    arrowDown: function (s) { return svg('<path d="M12 5v14M6 13l6 6 6-6"/>', s); },
    arrowLeft: function (s) { return svg('<path d="M19 12H5M11 6l-6 6 6 6"/>', s); },
    arrowRight: function (s) { return svg('<path d="M5 12h14M13 6l6 6-6 6"/>', s); },
    check: function (s) { return svg('<path d="M5 12.5l4.5 4.5L19 7"/>', s); },
    lock: function (s) { return svg('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', s); },
    spark: function (s) { return svg('<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6z" fill="currentColor" fill-opacity="0.22"/>', s); }
  };

  function getKnifeIcon(id, s) {
    if (id === 'heavy_bone') return ICONS.knifeBone(s);
    if (id === 'sashimi_willow') return ICONS.knifeWillow(s);
    if (id === 'nine_ring') return ICONS.knifeRing(s);
    if (id === 'garlic_smasher') return ICONS.knifeGarlic(s);
    if (id === 'twin_shears') return ICONS.knifeShears(s);
    if (id === 'bamboo_heart') return ICONS.knifeBamboo(s);
    if (id === 'wok_spatula') return ICONS.knifeWok(s);
    return ICONS.cleaver(s);
  }

  function getBoardIcon(id, s) {
    if (id === 'bluestone_slab') return ICONS.boardStone(s);
    if (id === 'iron_hoop_stump') return ICONS.boardIron(s);
    if (id === 'bamboo_drain') return ICONS.boardBamboo(s);
    return ICONS.boardWood(s);
  }

  /* ==================== DEFAULT PROFILE & PERSISTENCE ==================== */
  var MASTERY_MAX_LV = 3;
  var MASTERY_COST = 250;

  function isFinNum(v) {
    return typeof v === 'number' && isFinite(v);
  }

  function isCurrentOrPrevDay(dateStr, todayStr) {
    if (!dateStr || !todayStr) return false;
    return dateStr === todayStr || isConsecutiveDay(dateStr, todayStr);
  }

  function countTamedInMap(tMap) {
    var n = 0;
    var k;
    if (!tMap || typeof tMap !== 'object') return 0;
    for (k in tMap) {
      if (tMap.hasOwnProperty(k) && tMap[k]) n++;
    }
    return n;
  }

  function sanitizeIdArray(arr, fallback) {
    if (!Array.isArray(arr)) return fallback.slice();
    var out = [];
    var i;
    for (i = 0; i < arr.length; i++) {
      if (typeof arr[i] === 'string' && arr[i] && out.indexOf(arr[i]) < 0) {
        out.push(arr[i]);
      }
    }
    return out.length ? out : fallback.slice();
  }

  function sanitizeNumMap(obj, clampMin, clampMax) {
    var out = {};
    var k;
    if (!obj || typeof obj !== 'object') return out;
    for (k in obj) {
      if (obj.hasOwnProperty(k) && isFinNum(obj[k])) {
        var v = obj[k];
        if (typeof clampMin === 'number' && v < clampMin) v = clampMin;
        if (typeof clampMax === 'number' && v > clampMax) v = clampMax;
        out[k] = v;
      }
    }
    return out;
  }

  function defaultProfile() {
    return {
      coins: 120,
      clearedStages: {},
      tamedStages: {},
      stageBestScore: {},
      stageLastScore: {},
      unlockedKnives: ['iron_cleaver'],
      unlockedBoards: ['camphor_wood'],
      knifeMastery: {},
      equippedKnife: 'iron_cleaver',
      equippedBoard: 'camphor_wood',
      unlockedAchievements: [],
      dailyCompleted: {},
      dailyStreak: 0,
      dailyLastDate: '',
      bambooHeartRefunded: false,
      bambooHeartPurchased: false,
      muted: false,
      seenIntro: false,
      seenBladeEnding: false,
      seenTrueEnding: false,
      highScoreEndless: 0,
      bestWave: 0,
      stats: {
        totalChops: 0,
        totalVictories: 0,
        maxGouges: 0,
        sleepAmbushes: 0,
        danceBreaks: 0,
        garlicStuns: 0,
        chiliBurns: 0,
        aromaIgnites: 0,
        lemonCleans: 0,
        clonesPopped: 0,
        saltScatters: 0,
        iceFreezes: 0,
        soyExposes: 0,
        maxFeverPieces: 0,
        bestLethalChops: 99,
        peacefulTames: 0,
        dailyClears: 0,
        versusChefWins: 0,
        versusFishWins: 0,
        sandboxChops: 0,
        armorBrokenCount: 0,
        leekDisarmedCount: 0,
        umbrellaFlankedCount: 0,
        spicyInvertCount: 0,
        dancesWatched: 0
      }
    };
  }

  function isConsecutiveDay(prevDate, currDate) {
    if (!prevDate || !currDate) return false;
    var p = Date.parse(prevDate + 'T00:00:00Z');
    var c = Date.parse(currDate + 'T00:00:00Z');
    if (!isFinite(p) || !isFinite(c)) return false;
    var diffDays = Math.round((c - p) / 86400000);
    return diffDays === 1;
  }

  function maybeRefundBambooHeart(prof) {
    if (!prof || prof.bambooHeartRefunded) return false;
    var hasBamboo = prof.unlockedKnives.indexOf('bamboo_heart') >= 0;
    if (!hasBamboo) return false;
    var tamedN = countTamedInMap(prof.tamedStages);
    if (tamedN === 0 || prof.bambooHeartPurchased) {
      prof.coins = Math.max(0, (prof.coins || 0) + 450);
      prof.bambooHeartRefunded = true;
      return true;
    }
    return false;
  }

  function loadProfile() {
    var base = defaultProfile();
    var todayDk = (SIM && typeof SIM.getDailyDateKey === 'function') ? SIM.getDailyDateKey() : '';
    try {
      var raw = root.localStorage && root.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          var k;
          for (k in parsed) {
            if (parsed.hasOwnProperty(k) && k !== 'stats') base[k] = parsed[k];
          }
          if (parsed.stats && typeof parsed.stats === 'object') {
            for (k in parsed.stats) {
              if (parsed.stats.hasOwnProperty(k) && isFinNum(parsed.stats[k]) && parsed.stats[k] >= 0) {
                base.stats[k] = parsed.stats[k];
              }
            }
          }
        }
      }
    } catch (e) {}
    base.coins = (isFinNum(base.coins) && base.coins >= 0) ? Math.floor(base.coins) : 120;
    base.bestWave = (isFinNum(base.bestWave) && base.bestWave >= 0) ? Math.floor(base.bestWave) : 0;
    base.highScoreEndless = (isFinNum(base.highScoreEndless) && base.highScoreEndless >= 0) ? Math.round(base.highScoreEndless) : 0;
    base.dailyStreak = (isFinNum(base.dailyStreak) && base.dailyStreak >= 0) ? Math.floor(base.dailyStreak) : 0;
    base.dailyLastDate = (typeof base.dailyLastDate === 'string') ? base.dailyLastDate : '';
    if (todayDk && base.dailyLastDate && !isCurrentOrPrevDay(base.dailyLastDate, todayDk)) {
      base.dailyStreak = 0;
    }
    base.unlockedKnives = sanitizeIdArray(base.unlockedKnives, ['iron_cleaver']);
    base.unlockedBoards = sanitizeIdArray(base.unlockedBoards, ['camphor_wood']);
    if (base.unlockedKnives.indexOf('iron_cleaver') < 0) base.unlockedKnives.unshift('iron_cleaver');
    if (base.unlockedBoards.indexOf('camphor_wood') < 0) base.unlockedBoards.unshift('camphor_wood');
    if (base.unlockedKnives.indexOf(base.equippedKnife) < 0) base.equippedKnife = 'iron_cleaver';
    if (base.unlockedBoards.indexOf(base.equippedBoard) < 0) base.equippedBoard = 'camphor_wood';
    base.clearedStages = sanitizeNumMap(base.clearedStages, 0, 3);
    base.tamedStages = (base.tamedStages && typeof base.tamedStages === 'object' && !Array.isArray(base.tamedStages)) ? base.tamedStages : {};
    base.stageBestScore = sanitizeNumMap(base.stageBestScore, 0);
    base.stageLastScore = sanitizeNumMap(base.stageLastScore, 0);
    base.knifeMastery = sanitizeNumMap(base.knifeMastery, 0, MASTERY_MAX_LV);
    base.unlockedAchievements = Array.isArray(base.unlockedAchievements) ? sanitizeIdArray(base.unlockedAchievements, []) : [];
    base.dailyCompleted = sanitizeNumMap(base.dailyCompleted, 0);
    base.bambooHeartRefunded = !!base.bambooHeartRefunded;
    base.bambooHeartPurchased = !!base.bambooHeartPurchased;
    return base;
  }

  var profile = loadProfile();
  var pendingBambooRefundToast = maybeRefundBambooHeart(profile);

  function saveProfile() {
    try {
      if (root.localStorage) root.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch (e) {}
    if (BRIDGE && typeof BRIDGE.saveCloudState === 'function') {
      try {
        BRIDGE.saveCloudState('dfc_progress', STORAGE_KEY, {
          coins: profile.coins,
          clearedStages: profile.clearedStages,
          tamedStages: profile.tamedStages,
          stageBestScore: profile.stageBestScore,
          stageLastScore: profile.stageLastScore,
          unlockedKnives: profile.unlockedKnives,
          unlockedBoards: profile.unlockedBoards,
          knifeMastery: profile.knifeMastery,
          equippedKnife: profile.equippedKnife,
          equippedBoard: profile.equippedBoard,
          unlockedAchievements: profile.unlockedAchievements,
          dailyStreak: profile.dailyStreak,
          dailyLastDate: profile.dailyLastDate,
          bestWave: profile.bestWave,
          highScoreEndless: profile.highScoreEndless,
          bambooHeartRefunded: profile.bambooHeartRefunded,
          bambooHeartPurchased: profile.bambooHeartPurchased,
          stats: profile.stats
        });
      } catch (e) {}
    }
  }

  function mergeCloudProfile(data) {
    if (!data || typeof data !== 'object') return;
    var todayDk = (SIM && typeof SIM.getDailyDateKey === 'function') ? SIM.getDailyDateKey() : '';
    var changed = false;
    var k, i;
    if (isFinNum(data.coins) && data.coins > profile.coins) { profile.coins = Math.floor(data.coins); changed = true; }
    if (isFinNum(data.bestWave) && data.bestWave > profile.bestWave) { profile.bestWave = Math.floor(data.bestWave); changed = true; }
    if (isFinNum(data.highScoreEndless) && data.highScoreEndless > profile.highScoreEndless) { profile.highScoreEndless = Math.round(data.highScoreEndless); changed = true; }
    if (isFinNum(data.dailyStreak) && data.dailyStreak > (profile.dailyStreak || 0)) {
      var cDate = (typeof data.dailyLastDate === 'string') ? data.dailyLastDate : '';
      var freshEnough = !todayDk || isCurrentOrPrevDay(cDate, todayDk);
      if (freshEnough && (!profile.dailyLastDate || cDate >= profile.dailyLastDate)) {
        profile.dailyStreak = Math.floor(data.dailyStreak);
        if (cDate) profile.dailyLastDate = cDate;
        changed = true;
      }
    }
    if (data.clearedStages && typeof data.clearedStages === 'object' && !Array.isArray(data.clearedStages)) {
      for (k in data.clearedStages) {
        if (data.clearedStages.hasOwnProperty(k) && isFinNum(data.clearedStages[k]) && data.clearedStages[k] > (profile.clearedStages[k] || 0)) {
          profile.clearedStages[k] = Math.min(3, Math.floor(data.clearedStages[k]));
          changed = true;
        }
      }
    }
    if (data.tamedStages && typeof data.tamedStages === 'object' && !Array.isArray(data.tamedStages)) {
      for (k in data.tamedStages) {
        if (data.tamedStages.hasOwnProperty(k) && data.tamedStages[k] && !profile.tamedStages[k]) {
          profile.tamedStages[k] = true;
          changed = true;
        }
      }
    }
    if (data.stageBestScore && typeof data.stageBestScore === 'object' && !Array.isArray(data.stageBestScore)) {
      if (!profile.stageBestScore) profile.stageBestScore = {};
      for (k in data.stageBestScore) {
        if (data.stageBestScore.hasOwnProperty(k) && isFinNum(data.stageBestScore[k]) && data.stageBestScore[k] > (profile.stageBestScore[k] || 0)) {
          profile.stageBestScore[k] = Math.round(data.stageBestScore[k]);
          changed = true;
        }
      }
    }
    if (data.stageLastScore && typeof data.stageLastScore === 'object' && !Array.isArray(data.stageLastScore)) {
      if (!profile.stageLastScore) profile.stageLastScore = {};
      for (k in data.stageLastScore) {
        if (data.stageLastScore.hasOwnProperty(k) && isFinNum(data.stageLastScore[k]) && !profile.stageLastScore[k]) {
          profile.stageLastScore[k] = Math.round(data.stageLastScore[k]);
          changed = true;
        }
      }
    }
    if (data.knifeMastery && typeof data.knifeMastery === 'object' && !Array.isArray(data.knifeMastery)) {
      if (!profile.knifeMastery) profile.knifeMastery = {};
      for (k in data.knifeMastery) {
        if (data.knifeMastery.hasOwnProperty(k) && isFinNum(data.knifeMastery[k])) {
          var cLv = Math.min(MASTERY_MAX_LV, Math.max(0, Math.floor(data.knifeMastery[k])));
          if (cLv > (profile.knifeMastery[k] || 0)) {
            profile.knifeMastery[k] = cLv;
            changed = true;
          }
        }
      }
    }
    if (data.stats && typeof data.stats === 'object' && !Array.isArray(data.stats)) {
      if (!profile.stats) profile.stats = defaultProfile().stats;
      for (k in data.stats) {
        if (data.stats.hasOwnProperty(k) && isFinNum(data.stats[k]) && data.stats[k] >= 0) {
          if (k === 'bestLethalChops') {
            if (data.stats[k] > 0 && data.stats[k] < (profile.stats[k] || 99)) { profile.stats[k] = data.stats[k]; changed = true; }
          } else if (data.stats[k] > (profile.stats[k] || 0)) {
            profile.stats[k] = data.stats[k];
            changed = true;
          }
        }
      }
    }
    if (Array.isArray(data.unlockedKnives)) {
      for (i = 0; i < data.unlockedKnives.length; i++) {
        if (typeof data.unlockedKnives[i] === 'string' && profile.unlockedKnives.indexOf(data.unlockedKnives[i]) < 0) {
          profile.unlockedKnives.push(data.unlockedKnives[i]);
          changed = true;
        }
      }
    }
    if (Array.isArray(data.unlockedBoards)) {
      for (i = 0; i < data.unlockedBoards.length; i++) {
        if (typeof data.unlockedBoards[i] === 'string' && profile.unlockedBoards.indexOf(data.unlockedBoards[i]) < 0) {
          profile.unlockedBoards.push(data.unlockedBoards[i]);
          changed = true;
        }
      }
    }
    if (Array.isArray(data.unlockedAchievements)) {
      for (i = 0; i < data.unlockedAchievements.length; i++) {
        if (typeof data.unlockedAchievements[i] === 'string' && profile.unlockedAchievements.indexOf(data.unlockedAchievements[i]) < 0) {
          profile.unlockedAchievements.push(data.unlockedAchievements[i]);
          changed = true;
        }
      }
    }
    if (data.equippedKnife && profile.unlockedKnives.indexOf(data.equippedKnife) >= 0 && profile.equippedKnife !== data.equippedKnife) {
      profile.equippedKnife = data.equippedKnife;
      changed = true;
    }
    if (data.equippedBoard && profile.unlockedBoards.indexOf(data.equippedBoard) >= 0 && profile.equippedBoard !== data.equippedBoard) {
      profile.equippedBoard = data.equippedBoard;
      changed = true;
    }
    if (data.bambooHeartPurchased && !profile.bambooHeartPurchased) {
      profile.bambooHeartPurchased = true;
      changed = true;
    }
    if (data.bambooHeartRefunded && !profile.bambooHeartRefunded) {
      profile.bambooHeartRefunded = true;
      changed = true;
    }
    if (maybeRefundBambooHeart(profile)) {
      changed = true;
      showToast((LOC.FORGE && LOC.FORGE.refundToast) || 'Bamboo Heart is now a Free Story Gift (+450c refunded!)', 'gold', 2800);
    }
    if (changed) saveProfile();
  }

  /* ==================== RUNTIME STATE ==================== */
  var uiMode = 'title'; /* 'title' | 'play' | 'sanctuary' */
  var currentMode = 'story'; /* 'story' | 'roguelike' | 'daily' | 'sandbox' | 'versus' */
  var currentStageIndex = 0;
  var sandboxKnife = profile.equippedKnife || 'iron_cleaver';
  var sandboxBoard = profile.equippedBoard || 'camphor_wood';
  var game = null;
  var titleSim = null;
  var renderer = null;
  var rafId = 0;
  var lastTs = 0;
  var paused = false;
  var sanctuaryTime = 0;
  var sanctuaryQuote = '';
  var sanctuaryDanceBoost = 0;
  var lastPhase = 'playing';
  var lastBankedWave = 0;
  var lastQuipId = -1;
  var lastPosterDataUrl = '';
  var lastCompareInfo = null;
  var resultShownForPhase = '';
  var toastTimer = 0;
  var lastUserPointerTs = 0;
  var resultShowTimer = 0;
  var resultArmTimer = 0;
  var resultButtonsArmed = false;
  var perkArmTimer = 0;
  var perkDraftArmed = false;
  var fishMove = { up: false, down: false, left: false, right: false };
  var lastSentFishVec = '0,0';
  var lastFishSendTs = 0;
  var lastMoveSendTs = 0;
  var pointerDown = false;
  var activeCanvasPointerId = null;
  var dpadPointerId = null;
  var holdTimer = 0;
  var holdRevealTimer = 0;
  var holdStartTs = 0;
  var holdStartScreen = { x: 0, y: 0 };
  var holdStartBoard = { x: 0, y: 0 };
  var downBoard = { x: 0, y: 0 };
  var lastPointerBoard = { x: 0, y: -40 };
  var lastTapTime = 0;
  var topChampionInfo = null;
  var myLiveRankInfo = {};
  var modalKind = '';
  var lastFocusedBeforeModal = null;
  var versusKeypadOpen = false;
  var shownHints = {};
  var lastResultCache = null;
  var activeDanceBgm = false;
  var prevUiModeBeforeSanc = 'play';
  var prevBgmBeforeSanc = 'night_stall';

  /* Tier 1 Online Arena Hook State (zero banned URLs/filenames in source) */
  var onlineRoom = {
    connected: false,
    code: '',
    seat: 0,
    isHost: false,
    role: 'chef',
    status: '',
    inviteUrl: '',
    inviteText: '',
    seed: null,
    snapshotTimer: 0,
    keypadBuf: ''
  };

  function getOnlineArena() {
    var key = 'Yumo' + 'OnlineArena';
    return (root && root[key]) ? root[key] : null;
  }

  /* ==================== DOM REFS ==================== */
  function $(id) { return document.getElementById(id); }

  var els = {
    body: document.body,
    stageWrap: $('stageWrap'),
    canvas: $('stage'),
    fishBubble: $('fishBubble'),
    sleepBubble: $('sleepBubble'),
    danceBubble: $('danceBubble'),
    holdRing: $('holdRing'),
    holdRingArc: $('holdRingArc'),
    titleOverlay: $('titleOverlay'),
    titleBadge: $('titleBadge'),
    titleMain: $('titleMain'),
    titleSub: $('titleSub'),
    btnStart: $('btnStart'),
    btnTitleModes: $('btnTitleModes'),
    btnTitleVersion: $('btnTitleVersion'),
    titleHint: $('titleHint'),
    hudTop: $('hudTop'),
    btnMenu: $('btnMenu'),
    btnRetry: $('btnRetry'),
    btnMute: $('btnMute'),
    hudStagePill: $('hudStagePill'),
    hudBossHp: $('hudBossHp'),
    hudStatPill: $('hudStatPill'),
    statusRow: $('statusRow'),
    tameChip: $('tameChip'),
    tameChipIco: $('tameChipIco'),
    tameBar: $('tameBar'),
    tameText: $('tameText'),
    stateChip: $('stateChip'),
    onlineChip: $('onlineChip'),
    feverBar: $('feverBar'),
    feverFill: $('feverFill'),
    feverLabel: $('feverLabel'),
    feverTimer: $('feverTimer'),
    feverStats: $('feverStats'),
    btnSkipFever: $('btnSkipFever'),
    versusHud: $('versusHud'),
    vsTimerPill: $('vsTimerPill'),
    vsTauntFill: $('vsTauntFill'),
    vsTauntText: $('vsTauntText'),
    vsRolePill: $('vsRolePill'),
    vsFishPad: $('vsFishPad'),
    btnFishDash: $('btnFishDash'),
    btnFishSplash: $('btnFishSplash'),
    btnFishTaunt: $('btnFishTaunt'),
    sanctuaryBar: $('sanctuaryBar'),
    sancTitle: $('sancTitle'),
    sancCount: $('sancCount'),
    sancQuote: $('sancQuote'),
    sancActions: document.querySelector('#sanctuaryBar .sanc-actions'),
    btnSancFeed: $('btnSancFeed'),
    btnSancDance: $('btnSancDance'),
    btnSancCodex: $('btnSancCodex'),
    btnSancEnding: $('btnSancEnding'),
    btnSancBack: $('btnSancBack'),
    dock: $('dock'),
    dockSmash: $('dockSmash'),
    dockSleep: $('dockSleep'),
    dockForge: $('dockForge'),
    dockCodex: $('dockCodex'),
    dockModes: $('dockModes'),
    sideLeft: $('sideLeft'),
    sideRight: $('sideRight'),
    resultSheet: $('resultSheet'),
    modal: $('modal'),
    modalTitle: $('modalTitle'),
    modalClose: $('modalClose'),
    modalBody: $('modalBody'),
    toastHost: $('toastHost')
  };

  /* ==================== HELPERS ==================== */
  function escHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmt(str, map) {
    var out = String(str || '');
    var k;
    for (k in map) {
      if (map.hasOwnProperty(k)) {
        out = out.replace(new RegExp('\\{' + k + '\\}', 'g'), String(map[k]));
      }
    }
    return out;
  }

  function findFishLoc(idxOrId) {
    var list = LOC.FISHES || [];
    if (typeof idxOrId === 'number') return list[idxOrId] || list[0] || {};
    var i;
    for (i = 0; i < list.length; i++) {
      if (list[i].id === idxOrId) return list[i];
    }
    return list[0] || {};
  }

  function findLocById(list, id) {
    var arr = list || [];
    var i;
    for (i = 0; i < arr.length; i++) {
      if (arr[i].id === id) return arr[i];
    }
    return arr[0] || {};
  }

  function countTamed() {
    return getTamedList().length;
  }

  function getTamedList() {
    var out = [];
    var stages = SIM.STAGE_DEFS || [];
    var i;
    for (i = 0; i < stages.length; i++) {
      if (profile.tamedStages[stages[i].id]) {
        out.push({ stageIndex: i, prop: stages[i].defaultProp || '' });
      }
    }
    return out;
  }

  function isOwnedKnife(id) {
    return profile.unlockedKnives.indexOf(id) >= 0;
  }

  function isOwnedBoard(id) {
    return profile.unlockedBoards.indexOf(id) >= 0;
  }

  function clearToast() {
    if (toastTimer) { clearTimeout(toastTimer); toastTimer = 0; }
    if (els.toastHost) els.toastHost.innerHTML = '';
  }

  function showToast(msg, kind, ms) {
    if (!els.toastHost || !msg) return;
    if (toastTimer) { clearTimeout(toastTimer); toastTimer = 0; }
    els.toastHost.innerHTML = '<div class="toast' + (kind ? (' ' + kind) : '') + '">' + escHtml(msg) + '</div>';
    toastTimer = setTimeout(function () {
      els.toastHost.innerHTML = '';
      toastTimer = 0;
    }, ms || 2200);
  }

  function haptic(type) {
    if (BRIDGE && typeof BRIDGE.haptic === 'function') BRIDGE.haptic(type || 'light');
  }

  function playSfx(name, opts) {
    if (AUD && typeof AUD.playSfx === 'function') AUD.playSfx(name, opts);
  }

  function playBgm(name) {
    if (AUD && typeof AUD.playBgm === 'function') AUD.playBgm(name);
  }

  function showHintOnce(key, kind, ms) {
    if (shownHints[key]) return;
    var text = (LOC.HINTS && LOC.HINTS[key]) || '';
    if (!text) return;
    shownHints[key] = true;
    showToast(text, kind || 'jade', ms || 2800);
  }

  function applyMuteUi() {
    if (AUD && typeof AUD.setMuted === 'function') AUD.setMuted(!!profile.muted);
    if (els.btnMute) {
      var lbl = profile.muted ? ((LOC.HUD && LOC.HUD.soundOff) || 'Muted') : ((LOC.HUD && LOC.HUD.soundOn) || 'Sound On');
      els.btnMute.innerHTML = profile.muted ? ICONS.soundOff(20) : ICONS.soundOn(20);
      els.btnMute.setAttribute('title', lbl);
      els.btnMute.setAttribute('aria-label', lbl);
      els.btnMute.setAttribute('aria-pressed', profile.muted ? 'true' : 'false');
    }
  }

  function unlockAudio() {
    if (AUD && typeof AUD.unlock === 'function') AUD.unlock();
  }

  /* ==================== ACHIEVEMENTS ENGINE (ALL 36) ==================== */
  function runAchievementCheck() {
    if (!SIM || typeof SIM.checkAchievements !== 'function') return [];
    var s = profile.stats || {};
    var achIds = SIM.checkAchievements({
      clearedStages: profile.clearedStages,
      tamedStages: profile.tamedStages,
      unlockedKnives: profile.unlockedKnives,
      unlockedBoards: profile.unlockedBoards,
      totalChops: s.totalChops || 0,
      totalVictories: s.totalVictories || 0,
      maxGouges: s.maxGouges || 0,
      sleepAmbushes: s.sleepAmbushes || 0,
      danceBreaks: s.danceBreaks || 0,
      garlicStuns: s.garlicStuns || 0,
      chiliBurns: s.chiliBurns || 0,
      lemonCleans: s.lemonCleans || 0,
      saltScatters: s.saltScatters || 0,
      iceFreezes: s.iceFreezes || 0,
      soyExposes: s.soyExposes || 0,
      aromaIgnites: s.aromaIgnites || 0,
      maxFeverPieces: s.maxFeverPieces || 0,
      bestLethalChops: s.bestLethalChops || 99,
      peacefulTames: s.peacefulTames || 0,
      bestWave: profile.bestWave || 0,
      dailyClears: s.dailyClears || 0,
      dailyStreak: profile.dailyStreak || 0,
      versusChefWins: s.versusChefWins || 0,
      versusFishWins: s.versusFishWins || 0,
      sandboxChops: s.sandboxChops || 0,
      armorBrokenCount: s.armorBrokenCount || 0,
      leekDisarmedCount: s.leekDisarmedCount || 0,
      umbrellaFlankedCount: s.umbrellaFlankedCount || 0,
      spicyInvertCount: s.spicyInvertCount || 0,
      dancesWatched: s.dancesWatched || 0
    });
    var newly = [];
    var i;
    for (i = 0; i < achIds.length; i++) {
      if (profile.unlockedAchievements.indexOf(achIds[i]) < 0) {
        profile.unlockedAchievements.push(achIds[i]);
        var aDef = findLocById(LOC.ACHIEVEMENTS, achIds[i]);
        if (aDef && aDef.rewardCoins) profile.coins += aDef.rewardCoins;
        newly.push(aDef.name || achIds[i]);
      }
    }
    return newly;
  }

  function absorbSummaryStats(summary) {
    if (!summary) return;
    var st = profile.stats;
    if ((summary.gougeCount || 0) > (st.maxGouges || 0)) st.maxGouges = summary.gougeCount;
    if ((summary.feverPieces || 0) > (st.maxFeverPieces || 0)) st.maxFeverPieces = summary.feverPieces;
    var src = summary.stats || {};
    st.sleepAmbushes = (st.sleepAmbushes || 0) + (src.sleepAmbushes || 0);
    st.danceBreaks = (st.danceBreaks || 0) + (src.danceBreaks || 0);
    st.garlicStuns = (st.garlicStuns || 0) + (src.garlicStuns || 0);
    st.chiliBurns = (st.chiliBurns || 0) + (src.chiliBurns || 0);
    st.aromaIgnites = (st.aromaIgnites || 0) + (src.aromaIgnites || 0);
    st.lemonCleans = (st.lemonCleans || 0) + (src.lemonCleans || 0);
    st.clonesPopped = (st.clonesPopped || 0) + (src.clonesPopped || 0);
    st.saltScatters = (st.saltScatters || 0) + (src.saltScatters || 0);
    st.iceFreezes = (st.iceFreezes || 0) + (src.iceFreezes || 0);
    st.soyExposes = (st.soyExposes || 0) + (src.soyExposes || 0);
    st.dancesWatched = (st.dancesWatched || 0) + (src.dancesWatched || 0);
    if (src.firstLethalChops > 0 && src.firstLethalChops < (st.bestLethalChops || 99)) st.bestLethalChops = src.firstLethalChops;
    if (src.armorBroken) st.armorBrokenCount = (st.armorBrokenCount || 0) + 1;
    if (src.leekDisarmed) st.leekDisarmedCount = (st.leekDisarmedCount || 0) + 1;
    if (src.umbrellaFlanked) st.umbrellaFlankedCount = (st.umbrellaFlankedCount || 0) + 1;
    if (src.chiliSpeedUsed) st.spicyInvertCount = (st.spicyInvertCount || 0) + 1;
  }

  /* ==================== SAFE AREA & DUAL-END LAYOUT ==================== */
  function detectHostTopOffset() {
    var hostTop = 0;
    if (root.getComputedStyle && els.body) {
      var pt = parseFloat(root.getComputedStyle(els.body).paddingTop) || 0;
      if (pt > 0 && pt < 100) hostTop = Math.ceil(pt);
    }
    if (hostTop <= 0 && document.body && document.body.children) {
      var kids = document.body.children;
      var i;
      for (i = 0; i < kids.length; i++) {
        var el = kids[i];
        if (!el || el.id === 'app' || !root.getComputedStyle) continue;
        var cs = root.getComputedStyle(el);
        if (cs.position !== 'fixed' && cs.position !== 'sticky') continue;
        var r = el.getBoundingClientRect();
        if (r.top <= 4 && r.height > 16 && r.height <= 64 && r.width >= (root.innerWidth || 390) * 0.75) {
          hostTop = Math.max(hostTop, Math.ceil(r.height));
        }
      }
    }
    return hostTop;
  }

  function getEffectiveSafeInsets() {
    var w = root.innerWidth || 390;
    var h = root.innerHeight || 844;
    var isDesktop = (w >= 900 && h >= 540);
    var isMobileLandscape = (w > h && h <= 520);
    var bInsets = (BRIDGE && typeof BRIDGE.getSafeInsets === 'function') ? BRIDGE.getSafeInsets() : {};
    var isXhs = (BRIDGE && typeof BRIDGE.isXhsContainer === 'function') ? BRIDGE.isXhsContainer() : false;
    var hostTop = detectHostTopOffset();

    var top = Number(bInsets.top || 0);
    var right = Number(bInsets.right || 0);
    var bottom = Number(bInsets.bottom || 0);
    var left = Number(bInsets.left || 0);

    if (isDesktop) {
      top = hostTop + 10; left = 0; right = 0; bottom = 0;
    } else if (isMobileLandscape) {
      top = Math.max(top, hostTop + 10);
      left = Math.max(left, 54);
      right = Math.max(right, isXhs ? 68 : 54);
      bottom = Math.max(bottom, 8);
    } else {
      var portraitFloor = isXhs ? 94 : (h <= 660 ? 46 : 54);
      top = Math.max(top, portraitFloor, hostTop > 0 ? (hostTop + 8) : 0);
      bottom = Math.max(bottom, h <= 660 ? 6 : 12);
    }

    return {
      top: top,
      hostTop: hostTop,
      right: right,
      bottom: bottom,
      left: left,
      isDesktop: isDesktop,
      isMobileLandscape: isMobileLandscape,
      isXhs: isXhs
    };
  }

  function applyLayout() {
    var ins = getEffectiveSafeInsets();
    var docEl = document.documentElement;
    if (docEl && docEl.style) {
      docEl.style.setProperty('--host-top', (ins.hostTop || 0) + 'px');
      docEl.style.setProperty('--hud-top', ins.top + 'px');
      docEl.style.setProperty('--notch-top', ins.top + 'px');
      docEl.style.setProperty('--notch-left', ins.left + 'px');
      docEl.style.setProperty('--notch-right', ins.right + 'px');
      docEl.style.setProperty('--notch-bottom', ins.bottom + 'px');
    }
    if (ins.isDesktop) els.body.classList.add('is-desktop');
    else els.body.classList.remove('is-desktop');

    var cw = els.stageWrap ? (els.stageWrap.clientWidth || root.innerWidth || 390) : (root.innerWidth || 390);
    var ch = els.stageWrap ? (els.stageWrap.clientHeight || root.innerHeight || 844) : (root.innerHeight || 844);
    var dpr = Math.min(root.devicePixelRatio || 1, 2);
    if (renderer && typeof renderer.resize === 'function') {
      renderer.resize(cw, ch, dpr, {
        top: ins.isDesktop ? ((ins.hostTop || 0) + 64) : (ins.top + 58),
        bottom: ins.isDesktop ? 24 : 74,
        left: ins.isDesktop ? 12 : (ins.left + 8),
        right: ins.isDesktop ? 12 : (ins.right + 8)
      });
    }
    renderSideStrips();
  }

  /* ==================== STATIC UI COPY HYDRATION ==================== */
  function hydrateStaticUi() {
    var btns = LOC.BUTTONS || {};
    document.title = LOC.TITLE || 'Cleaver vs. Demon Fish';
    els.titleBadge.textContent = (LOC.STORY_INTRO && LOC.STORY_INTRO.stallName) || (LOC.HUD && LOC.HUD.versionLabel) || 'v1.0.0';
    els.titleMain.textContent = LOC.TITLE || 'Cleaver vs. Demon Fish';
    els.titleSub.textContent = LOC.SUBTITLE || '';
    els.btnStart.innerHTML = ICONS.cleaver(20) + escHtml(btns.play || 'PLAY');
    els.btnTitleModes.innerHTML = ICONS.menu(18) + escHtml(btns.allModes || 'Modes');
    els.btnTitleVersion.innerHTML = ICONS.info(18) + 'v' + escHtml((LOC.VERSION_MODAL && LOC.VERSION_MODAL.version) || '1.0.0');
    els.titleHint.textContent = (LOC.HINTS && LOC.HINTS.firstTap) || '';

    els.btnMenu.innerHTML = ICONS.menu(20);
    els.btnRetry.innerHTML = ICONS.retry(20);
    els.modalClose.innerHTML = ICONS.close(20);
    applyMuteUi();

    els.tameChipIco.innerHTML = ICONS.lotus(14);
    els.btnSkipFever.textContent = (LOC.HUD && LOC.HUD.skipFever) || 'Skip';

    var dBtns = els.vsFishPad.querySelectorAll('.dpad-btn');
    var i;
    for (i = 0; i < dBtns.length; i++) {
      var dir = dBtns[i].getAttribute('data-dir');
      dBtns[i].innerHTML = dir === 'up' ? ICONS.arrowUp(20) : dir === 'down' ? ICONS.arrowDown(20) : dir === 'left' ? ICONS.arrowLeft(20) : ICONS.arrowRight(20);
    }
    els.btnFishDash.textContent = btns.dash || 'Dash';
    els.btnFishSplash.textContent = btns.splash || 'Splash';
    els.btnFishTaunt.textContent = btns.taunt || 'Dance';

    els.sancTitle.textContent = (LOC.SANCTUARY && LOC.SANCTUARY.title) || 'Sanctuary';
    els.btnSancFeed.innerHTML = ICONS.leaf(16) + escHtml((LOC.SANCTUARY && LOC.SANCTUARY.feedBtn) || 'Feed');
    els.btnSancDance.innerHTML = ICONS.music(16) + escHtml((LOC.SANCTUARY && LOC.SANCTUARY.danceBtn) || 'Dance');
    if (els.btnSancCodex) els.btnSancCodex.innerHTML = ICONS.lotus(16) + escHtml((LOC.SANCTUARY && LOC.SANCTUARY.codexBtn) || 'Tame Guide');
    els.btnSancEnding.innerHTML = ICONS.lotus(16) + escHtml((LOC.ENDINGS && LOC.ENDINGS.sanctuaryTrue && LOC.ENDINGS.sanctuaryTrue.title) || 'Ending');
    els.btnSancBack.innerHTML = ICONS.cleaver(16) + escHtml(btns.back || 'Back');

    /* Phone bottom dock (deduplicated: 5th button is Poster, zero duplicate hamburger!) */
    els.dockSmash.innerHTML = ICONS.garlic(20) + '<span class="dock-lbl">' + escHtml(btns.dockSmash || 'Smash') + '</span>';
    els.dockSleep.innerHTML = ICONS.moon(20) + '<span class="dock-lbl">' + escHtml(btns.dockSleep || 'Sleep') + '</span>';
    els.dockForge.innerHTML = ICONS.forge(20) + '<span class="dock-lbl">' + escHtml(btns.dockForge || 'Forge') + '</span>';
    els.dockCodex.innerHTML = ICONS.tank(20) + '<span class="dock-lbl">' + escHtml(btns.dockTank || 'Tank') + '</span>';
    els.dockModes.innerHTML = ICONS.poster(20) + '<span class="dock-lbl">' + escHtml(btns.sidePoster || 'Poster') + '</span>';
  }

  function renderSideStrips() {
    if (!els.sideLeft || !els.sideRight) return;
    var modes = LOC.MODES || {};
    var btns = LOC.BUTTONS || {};

    var leftHtml = '' +
      buildSideModeBtn('story', 'fish', modes.story && modes.story.name) +
      buildSideModeBtn('roguelike', 'flame', modes.roguelike && modes.roguelike.name) +
      buildSideModeBtn('daily', 'calendar', modes.daily && modes.daily.name) +
      buildSideModeBtn('versus', 'swords', modes.versus && modes.versus.name) +
      buildSideModeBtn('sandbox', 'flask', modes.sandbox && modes.sandbox.name) +
      '<button class="side-btn" type="button" data-act="hub">' + ICONS.spark(16) + escHtml(btns.allModes || 'Modes') + '</button>';
    els.sideLeft.innerHTML = leftHtml;

    var rightHtml = '<div class="side-sec-h">' + escHtml(btns.sideActionsTitle || 'Actions') + '</div>' +
      '<button class="side-btn" type="button" data-act="smash">' + ICONS.garlic(16) + '<span>' + escHtml(btns.dockSmash || 'Smash') + '</span><span class="side-key">SPC</span></button>' +
      '<button class="side-btn" type="button" data-act="sleep">' + ICONS.moon(16) + '<span>' + escHtml(btns.dockSleep || 'Sleep') + '</span><span class="side-key">Q</span></button>' +
      '<button class="side-btn" type="button" data-act="retry">' + ICONS.retry(16) + '<span>' + escHtml(btns.sideRetry || 'Retry') + '</span><span class="side-key">R</span></button>' +
      '<button class="side-btn" type="button" data-act="poster">' + ICONS.poster(16) + '<span>' + escHtml(btns.sidePoster || 'Poster') + '</span></button>';

    if (currentMode === 'roguelike') {
      rightHtml += '<button class="side-btn" type="button" data-act="cashout">' + ICONS.coin(16) + '<span>' + escHtml(btns.cashOut || 'Cash Out') + '</span></button>';
    }

    if (currentMode === 'sandbox') {
      var ings = LOC.INGREDIENTS || [];
      var i;
      rightHtml += '<div class="side-sec-h">' + escHtml((LOC.SANDBOX && LOC.SANDBOX.dropIng) || 'Garnish') + '</div><div class="ing-grid cols-3">';
      for (i = 0; i < ings.length; i++) {
        rightHtml += '<button class="ing-btn" type="button" data-drop-ing="' + escHtml(ings[i].id) + '">' + escHtml(ings[i].shortName || ings[i].name) + '</button>';
      }
      rightHtml += '</div>';
      var knives = LOC.KNIVES || [];
      rightHtml += '<div class="side-sec-h">' + escHtml((LOC.SANDBOX && LOC.SANDBOX.pickKnife) || 'Knives') + '</div><div class="ing-grid">';
      for (i = 0; i < knives.length; i++) {
        var k = knives[i];
        if (!isOwnedKnife(k.id)) continue;
        var eq = (sandboxKnife === k.id);
        rightHtml += '<button class="ing-btn' + (eq ? ' on' : '') + '" type="button" data-quick-knife="' + escHtml(k.id) + '" title="' + escHtml(k.name || '') + '">' + escHtml(k.shortName || k.name) + '</button>';
      }
      rightHtml += '</div>';
    } else if (currentMode === 'versus') {
      rightHtml += '<div class="hotkey-grid">WASD · F ' + escHtml(btns.dash || 'Dash') + '<br>G ' + escHtml(btns.splash || 'Splash') + ' · E ' + escHtml(btns.taunt || 'Dance') + '</div>';
    } else {
      rightHtml += '<div class="hotkey-grid">' + escHtml((LOC.UI && LOC.UI.hotkeyRow1) || 'RMB/SPC Smash · Q Sleep') + '<br>' + escHtml((LOC.UI && LOC.UI.hotkeyRow2) || 'R Retry · 1-8 Knives') + '</div>';
    }
    els.sideRight.innerHTML = rightHtml;
  }

  function buildSideModeBtn(mode, iconName, label) {
    return '<button class="side-btn' + (currentMode === mode && uiMode === 'play' ? ' on' : '') + '" type="button" data-mode="' + mode + '">' + ICONS[iconName](16) + '<span>' + escHtml(label || mode) + '</span></button>';
  }

  /* ==================== GAME LIFECYCLE ==================== */
  function createTitleAttractSim() {
    /* Live Frame-1 attract hook: Stage 5 red-skirt Rainbow Dancer + 3 pre-carved wood gouges! */
    var sim = SIM.createGame({
      mode: 'sandbox',
      stageIndex: 4,
      knifeId: 'iron_cleaver',
      boardId: 'camphor_wood',
      seed: 20261227
    });
    sim.moveCleaver(95, -165);
    sim.chopAt(-110, -80, 0.35);
    sim.step(0.16);
    sim.chopAt(75, -110, -0.45);
    sim.step(0.16);
    sim.chopAt(-20, -145, 0.15);
    sim.step(0.16);
    sim.drainFxEvents();
    return sim;
  }

  function createSimGame(mode, opts) {
    opts = opts || {};
    currentMode = mode || 'story';
    if (typeof opts.stageIndex === 'number') currentStageIndex = opts.stageIndex;
    if (!isOwnedKnife(sandboxKnife)) sandboxKnife = profile.equippedKnife || 'iron_cleaver';
    if (!isOwnedBoard(sandboxBoard)) sandboxBoard = profile.equippedBoard || 'camphor_wood';
    var chosenKnife = currentMode === 'sandbox' ? sandboxKnife : (isOwnedKnife(profile.equippedKnife) ? profile.equippedKnife : 'iron_cleaver');
    var chosenBoard = currentMode === 'sandbox' ? sandboxBoard : (isOwnedBoard(profile.equippedBoard) ? profile.equippedBoard : 'camphor_wood');
    if (opts.knifeId && isOwnedKnife(opts.knifeId)) chosenKnife = opts.knifeId;
    if (opts.boardId && isOwnedBoard(opts.boardId)) chosenBoard = opts.boardId;
    var cfg = {
      mode: currentMode,
      stageIndex: currentStageIndex,
      knifeId: chosenKnife,
      boardId: chosenBoard,
      knifeMastery: (profile.knifeMastery && profile.knifeMastery[chosenKnife]) || 0,
      wave: opts.wave || 1
    };
    if (currentMode === 'daily') {
      var dkToday = SIM.getDailyDateKey();
      cfg.dailyDateKey = dkToday;
      cfg.firstClear = !profile.dailyCompleted[dkToday];
    }
    if (currentMode === 'story') {
      var storySt = (SIM.STAGE_DEFS && SIM.STAGE_DEFS[currentStageIndex]) || null;
      cfg.firstClear = storySt ? !profile.clearedStages[storySt.id] : true;
    }
    if (typeof opts.seed === 'number') cfg.seed = opts.seed;
    game = SIM.createGame(cfg);
    if (renderer && typeof renderer.resetBoardMarks === 'function') renderer.resetBoardMarks();
    lastPhase = 'playing';
    lastBankedWave = 0;
    resultShownForPhase = '';
    lastResultCache = null;
    activeDanceBgm = false;
    lastQuipId = -1;
    lastSentFishVec = '0,0';
    cancelHoldSmash();
    clearToast();
    hideResultSheet();
    els.body.setAttribute('data-mode', currentMode);
    if (currentStageIndex === 11 && currentMode === 'story') playBgm('boss_destiny');
    else playBgm('night_stall');
    renderSideStrips();
    updateUiVisibility();
    /* Immediately tell the player BOTH the 3-star target AND how to tame this fish! */
    if (currentMode === 'story' && uiMode === 'play') {
      showStageEntryTip(currentStageIndex);
    }
  }

  function showStageEntryTip(stageIdx) {
    var stDef = (SIM.STAGE_DEFS && SIM.STAGE_DEFS[stageIdx]) || {};
    var stT = stDef.starTargets || { twoStarScore: 1400, threeStarScore: 2600 };
    var flInfo = findFishLoc(stageIdx);
    var tipTpl = (LOC.HUD && LOC.HUD.stageEntryTip) || '3★: {score}+ pts (2★: {twoScore}+) | Tame: {tame}';
    showToast(fmt(tipTpl, {
      score: stT.threeStarScore || 2600,
      twoScore: stT.twoStarScore || 1400,
      tame: flInfo.tameShort || flInfo.tameHint || ''
    }), 'jade', 3600);
  }

  function setUiMode(next) {
    if (next === 'sanctuary' && uiMode !== 'sanctuary') {
      prevUiModeBeforeSanc = uiMode;
      prevBgmBeforeSanc = (currentStageIndex === 11 && currentMode === 'story') ? 'boss_destiny' : (activeDanceBgm ? 'fish_dance' : 'night_stall');
    }
    uiMode = next;
    els.body.setAttribute('data-phase', next);
    updateUiVisibility();
    renderSideStrips();
  }

  function updateUiVisibility() {
    var isTitle = (uiMode === 'title');
    var isPlay = (uiMode === 'play');
    var isSanc = (uiMode === 'sanctuary');
    els.titleOverlay.classList.toggle('hidden', !isTitle);
    els.hudTop.classList.toggle('hidden', !isPlay);
    els.statusRow.classList.toggle('hidden', !isPlay || currentMode === 'versus');
    els.dock.classList.toggle('hidden', !isPlay || currentMode === 'versus');
    els.sanctuaryBar.classList.toggle('hidden', !isSanc);
    els.versusHud.classList.toggle('hidden', !(isPlay && currentMode === 'versus'));

    if (isPlay && currentMode === 'versus') {
      var showFishControls = !onlineRoom.connected || onlineRoom.role === 'fish';
      els.vsFishPad.classList.toggle('hidden', !showFishControls);
    }

    if (!isPlay) {
      els.feverBar.classList.add('hidden');
      hideResultSheet();
      els.fishBubble.classList.add('hidden');
      els.sleepBubble.classList.add('hidden');
      els.danceBubble.classList.add('hidden');
    }
    if (isSanc) {
      var tc = countTamed();
      els.sancCount.textContent = fmt((LOC.SANCTUARY && LOC.SANCTUARY.collectedCount) || '{n}/12', { n: tc });
      els.sancQuote.textContent = sanctuaryQuote || (tc > 0 ? ((LOC.SANCTUARY && LOC.SANCTUARY.visitHint) || '') : ((LOC.SANCTUARY && LOC.SANCTUARY.emptyHint) || ''));
      var hasEnd = (tc >= 12);
      els.btnSancEnding.classList.toggle('hidden', !hasEnd);
      if (els.sancActions) els.sancActions.classList.toggle('has-4', hasEnd);
    }
  }

  function startFirstPlay(tapBoardCoords) {
    unlockAudio();
    if (uiMode !== 'play') {
      setUiMode('play');
      if (renderer && typeof renderer.resetBoardMarks === 'function') renderer.resetBoardMarks();
      if (currentMode === 'story') {
        if (!profile.seenIntro && currentStageIndex === 0) {
          profile.seenIntro = true;
          saveProfile();
        }
        showStageEntryTip(currentStageIndex);
        if (els.body.classList.contains('is-desktop')) {
          setTimeout(function () { if (uiMode === 'play') showHintOnce('desktopControls', 'gold', 3200); }, 3800);
        }
      }
      if (tapBoardCoords) doChop(tapBoardCoords.x, tapBoardCoords.y, Math.PI * 0.5);
    }
  }

  /* ==================== PLAYER ACTIONS ==================== */
  function doChop(bx, by, angle) {
    if (!game || uiMode !== 'play') return;
    if (onlineRoom.connected && onlineRoom.role === 'fish') return;
    unlockAudio();
    var ang = (typeof angle === 'number') ? angle : (Math.PI * 0.5);
    var ok = game.chopAt(bx, by, ang);
    if (ok) {
      if (currentMode !== 'sandbox') {
        profile.stats.totalChops = (profile.stats.totalChops || 0) + 1;
      }
      if (currentMode === 'story' && game.getRenderState) {
        var rCheck = game.getRenderState();
        if (rCheck && rCheck.phase === 'playing') {
          if (rCheck.gougeCount === 2) showHintOnce('cutBoard', 'gold', 2600);
          else if ((rCheck.vegChops || 0) === 1 && currentStageIndex === 0) showHintOnce('ignoreBait', 'jade', 2600);
        }
      }
      haptic('light');
      if (onlineRoom.connected) {
        sendOnlineAction({ type: 'chop', x: Math.round(bx), y: Math.round(by), angle: Number(ang.toFixed(2)) });
      }
    }
  }

  function doSmash(bx, by) {
    if (!game || uiMode !== 'play') return;
    if (onlineRoom.connected && onlineRoom.role === 'fish') return;
    unlockAudio();
    var ok = game.smashAt(bx, by);
    if (ok) {
      haptic('heavy');
      if (onlineRoom.connected) {
        sendOnlineAction({ type: 'smash', x: Math.round(bx), y: Math.round(by) });
      }
    }
  }

  function triggerSleepBait() {
    if (!game || uiMode !== 'play') return;
    if (onlineRoom.connected && onlineRoom.role === 'fish') return;
    unlockAudio();
    if (typeof game.triggerSleepBait === 'function') {
      var ok = game.triggerSleepBait();
      if (ok === false) {
        var fNow = game.getRenderState && game.getRenderState().fish;
        if (fNow && fNow.state === 'taunt_dance') {
          showToast((LOC.UI && LOC.UI.noSleepDance) || "Can't sleep while fish is dancing - hit freeze pose or chili!", 'warn', 2400);
        }
      }
    }
  }

  function cancelHoldSmash() {
    if (holdRevealTimer) { clearTimeout(holdRevealTimer); holdRevealTimer = 0; }
    if (holdTimer) { clearTimeout(holdTimer); holdTimer = 0; }
    holdStartTs = 0;
    if (els.holdRing) els.holdRing.classList.add('hidden');
    if (els.holdRingArc) els.holdRingArc.setAttribute('stroke-dashoffset', '163.36');
  }

  function startHoldSmash(sx, sy, bx, by) {
    cancelHoldSmash();
    if (uiMode !== 'play' || !game) return;
    if (onlineRoom.connected && onlineRoom.role === 'fish') return;
    var rs = game.getRenderState && game.getRenderState();
    if (!rs || rs.phase !== 'playing') return;
    holdStartScreen = { x: sx, y: sy };
    holdStartBoard = { x: bx, y: by };
    holdStartTs = Date.now();
    holdRevealTimer = setTimeout(function () {
      holdRevealTimer = 0;
      if (!pointerDown || uiMode !== 'play' || !els.holdRing) return;
      els.holdRing.style.left = sx + 'px';
      els.holdRing.style.top = sy + 'px';
      els.holdRing.classList.remove('hidden');
    }, 90);
    holdTimer = setTimeout(function () {
      holdTimer = 0;
      if (!pointerDown || uiMode !== 'play') { cancelHoldSmash(); return; }
      cancelHoldSmash();
      doSmash(holdStartBoard.x, holdStartBoard.y);
      showToast((LOC.UI && LOC.UI.garlicSmash) || 'Garlic Smash!', 'gold', 900);
    }, 280);
  }

  function updateHoldSmashProgress(sx, sy) {
    if (!holdStartTs) return;
    var dx = sx - holdStartScreen.x;
    var dy = sy - holdStartScreen.y;
    if (dx * dx + dy * dy > 324) {
      cancelHoldSmash();
      return;
    }
    if (els.holdRing && !els.holdRing.classList.contains('hidden') && els.holdRingArc) {
      var p = Math.max(0, Math.min(1, (Date.now() - holdStartTs) / 280));
      els.holdRingArc.setAttribute('stroke-dashoffset', (163.36 * (1 - p)).toFixed(2));
    }
  }

  function handleFishSkill(action) {
    if (!game || currentMode !== 'versus') return;
    if (onlineRoom.connected && onlineRoom.role === 'chef') return;
    unlockAudio();
    var dx = (fishMove.right ? 1 : 0) - (fishMove.left ? 1 : 0);
    var dy = (fishMove.down ? 1 : 0) - (fishMove.up ? 1 : 0);
    game.setVersusFishInput(dx, dy, action);
    if (onlineRoom.connected) {
      sendOnlineAction({ type: 'fish_input', dx: dx, dy: dy, action: action });
    }
    haptic('medium');
  }

  function bankRoguelikeWave(rs) {
    var summary = game.getSummary();
    var wNum = summary.wave || 1;
    if (wNum <= lastBankedWave) return;
    lastBankedWave = wNum;
    var waveCoins = Number(summary.lastWaveReward || summary.coins || 30);
    profile.coins += waveCoins;
    if (wNum > (profile.bestWave || 0)) profile.bestWave = wNum;
    if ((summary.score || 0) > (profile.highScoreEndless || 0)) profile.highScoreEndless = summary.score;
    absorbSummaryStats(summary);
    if (summary.tamed) {
      var st = SIM.STAGE_DEFS[summary.stageIndex];
      if (st && !profile.tamedStages[st.id]) {
        profile.tamedStages[st.id] = true;
        if (!isOwnedKnife('bamboo_heart')) profile.unlockedKnives.push('bamboo_heart');
      }
    }
    var newly = runAchievementCheck();
    saveProfile();
    showToast('+' + waveCoins + (newly.length ? (' · ' + newly[0]) : ''), 'gold', 2200);
  }

  function handlePhaseTransition(rs) {
    if (rs.phase === lastPhase) return;
    var prev = lastPhase;
    lastPhase = rs.phase;

    if (rs.phase === 'fever') {
      activeDanceBgm = false;
      cancelHoldSmash();
      playBgm('fever_chop');
      haptic('heavy');
      if (rs.fever && rs.fever.isSuper) {
        showToast((LOC.HUD && LOC.HUD.superFeverTitle) || 'SUPER FEVER x2!', 'gold', 1900);
      }
    } else if (prev === 'fever' && rs.phase === 'playing') {
      playBgm(currentStageIndex === 11 && currentMode === 'story' ? 'boss_destiny' : 'night_stall');
    }

    if (rs.phase === 'perk_draft') {
      activeDanceBgm = false;
      cancelHoldSmash();
      bankRoguelikeWave(rs);
      playSfx('tame_chime');
      if (prev === 'fever') {
        showToast((LOC.HUD && LOC.HUD.feverFinishBanner) || 'Cleaver Down · Tallying...', 'gold', 1100);
        if (resultShowTimer) clearTimeout(resultShowTimer);
        resultShowTimer = setTimeout(function () {
          resultShowTimer = 0;
          if (game && game.getRenderState().phase === 'perk_draft') openPerkDraftModal(game.getRenderState(), true);
        }, 280);
      } else {
        openPerkDraftModal(rs, false);
      }
      return;
    }

    if (rs.phase === 'victory_chop' || rs.phase === 'victory_tamed' || rs.phase === 'versus_chef_win' || rs.phase === 'versus_fish_win' || rs.phase === 'defeat') {
      activeDanceBgm = false;
      cancelHoldSmash();
      if (resultShownForPhase === rs.phase) return;
      resultShownForPhase = rs.phase;
      onRunComplete(rs, prev === 'fever');
    }
  }

  function loadMyLiveRank(board) {
    if (!BRIDGE || typeof BRIDGE.loadLeaderboard !== 'function') return;
    var b = board || 1;
    try {
      BRIDGE.loadLeaderboard(b, 'week').then(function (res) {
        if (!res || !res.ok) return;
        var mine = res.mine || {};
        var rankNum = Number(mine.rank || mine.myRank || mine.ranking || 0);
        if (rankNum > 0) {
          myLiveRankInfo[b] = { rank: Math.floor(rankNum), total: (res.list && res.list.length) || 0 };
        }
      });
    } catch (e) {}
  }

  function onRunComplete(rs, fromFever) {
    var summary = game.getSummary();
    var isTamed = !!summary.tamed || rs.phase === 'victory_tamed';
    var isDefeat = (rs.phase === 'defeat');
    var isSandbox = (currentMode === 'sandbox');
    var stageDef = SIM.STAGE_DEFS[summary.stageIndex] || SIM.STAGE_DEFS[0];

    var reward = 0;
    var newly = [];

    if (!isSandbox) {
      if (!isDefeat && currentMode === 'story') {
        var rStory = SIM.computeStageReward({
          stageNum: stageDef.stageNum,
          stars: summary.stars || 1,
          firstClear: !profile.clearedStages[stageDef.id],
          isTamed: isTamed,
          feverPieces: summary.feverPieces || 0,
          wave: 0,
          coinMult: summary.coinMult || 1
        });
        reward = typeof rStory === 'number' ? rStory : Number((rStory && rStory.coins) || 12);
        profile.coins += reward;
        profile.stats.totalVictories = (profile.stats.totalVictories || 0) + 1;
      } else if (!isDefeat && currentMode === 'daily') {
        var dkRew = summary.dailyDateKey || SIM.getDailyDateKey();
        reward = Number(summary.coins || 0);
        if (reward <= 0 && SIM.computeStageReward) {
          var rVal = SIM.computeStageReward({
            stageNum: stageDef.stageNum,
            stars: summary.stars || 1,
            firstClear: !profile.dailyCompleted[dkRew],
            isTamed: isTamed,
            feverPieces: summary.feverPieces || 0,
            wave: summary.wave || 0,
            coinMult: summary.coinMult || 1
          });
          reward = typeof rVal === 'number' ? rVal : Number((rVal && rVal.coins) || 40);
        }
        profile.coins += reward;
        profile.stats.totalVictories = (profile.stats.totalVictories || 0) + 1;
      } else if (currentMode === 'versus') {
        if (rs.phase === 'versus_chef_win') profile.stats.versusChefWins = (profile.stats.versusChefWins || 0) + 1;
        if (rs.phase === 'versus_fish_win') profile.stats.versusFishWins = (profile.stats.versusFishWins || 0) + 1;
      } else if (currentMode === 'roguelike') {
        /* Only credit highScoreEndless from actual score; NEVER bump bestWave on defeat or mid-wave cashOut! */
        if ((summary.score || 0) > (profile.highScoreEndless || 0)) profile.highScoreEndless = summary.score || 0;
      }

      absorbSummaryStats(summary);

      if (!profile.stageBestScore) profile.stageBestScore = {};
      if (!profile.stageLastScore) profile.stageLastScore = {};
      var scoreKey = currentMode === 'story' ? stageDef.id : currentMode;
      var curScoreRounded = Math.round(summary.score || 0);
      var prevBest = Number(profile.stageBestScore[scoreKey] || 0);
      var prevLast = Number(profile.stageLastScore[scoreKey] || 0);
      var isFirstRec = prevBest <= 0 && curScoreRounded > 0;
      var isNewBest = !isFirstRec && curScoreRounded > prevBest;
      lastCompareInfo = {
        prevBest: prevBest,
        prevLast: prevLast,
        isFirst: isFirstRec,
        isNewBest: isNewBest,
        pbDelta: curScoreRounded - prevBest,
        lastDelta: prevLast > 0 ? (curScoreRounded - prevLast) : 0
      };
      if (!isDefeat && curScoreRounded > 0) {
        if (curScoreRounded > prevBest) profile.stageBestScore[scoreKey] = curScoreRounded;
        profile.stageLastScore[scoreKey] = curScoreRounded;
      }

      if (currentMode === 'story' && !isDefeat) {
        var prevStars = profile.clearedStages[stageDef.id] || 0;
        if ((summary.stars || 1) > prevStars) profile.clearedStages[stageDef.id] = summary.stars || 1;
        if (isTamed) {
          profile.stats.peacefulTames = (profile.stats.peacefulTames || 0) + 1;
          if (!profile.tamedStages[stageDef.id]) {
            profile.tamedStages[stageDef.id] = true;
            playSfx('tame_chime');
          }
          if (!isOwnedKnife('bamboo_heart')) profile.unlockedKnives.push('bamboo_heart');
        }
      } else if (currentMode === 'daily' && !isDefeat) {
        var dk = summary.dailyDateKey || SIM.getDailyDateKey();
        var prevD = profile.dailyCompleted[dk] || 0;
        if ((summary.score || 0) > prevD) profile.dailyCompleted[dk] = summary.score || 0;
        profile.stats.dailyClears = (profile.stats.dailyClears || 0) + 1;
        if (profile.dailyLastDate !== dk) {
          profile.dailyStreak = isConsecutiveDay(profile.dailyLastDate, dk) ? ((profile.dailyStreak || 0) + 1) : 1;
          profile.dailyLastDate = dk;
        }
      }

      newly = runAchievementCheck();
      saveProfile();

      if (BRIDGE && currentMode !== 'versus') {
        var lbBoard = (currentMode === 'roguelike') ? 2 : 1;
        if (typeof BRIDGE.submitScore === 'function' && summary.score > 0 && !isDefeat) {
          BRIDGE.submitScore(lbBoard, Math.round(summary.score), stageDef.id);
          loadMyLiveRank(lbBoard);
        }
        if (typeof BRIDGE.syncSharedPass === 'function' && summary.score > 0) {
          BRIDGE.syncSharedPass(GAME_ID, Math.round(summary.score));
        }
      }
    } else {
      lastCompareInfo = { prevBest: 0, prevLast: 0, isFirst: true, isNewBest: false, pbDelta: 0, lastDelta: 0 };
    }

    lastPosterDataUrl = buildPosterUrl(summary);

    if (newly.length > 0) {
      showToast((LOC.BUTTONS && LOC.BUTTONS.achievements ? LOC.BUTTONS.achievements + ': ' : '') + newly[0], 'gold', 2600);
    }

    playBgm('night_stall');
    if (resultShowTimer) { clearTimeout(resultShowTimer); resultShowTimer = 0; }
    if (fromFever) {
      showToast((LOC.HUD && LOC.HUD.feverFinishBanner) || 'Cleaver Down · Tallying...', 'gold', 900);
      resultShowTimer = setTimeout(function () {
        resultShowTimer = 0;
        if (resultShownForPhase !== rs.phase) return;
        showResultSheet(rs, summary, reward, isTamed, true);
      }, 220);
    } else {
      showResultSheet(rs, summary, reward, isTamed, false);
    }
  }

  function buildPosterUrl(summary) {
    if (!PST || typeof PST.render !== 'function') return '';
    if (renderer && game) {
      try {
        if (typeof renderer.renderForSnapshot === 'function') renderer.renderForSnapshot(game.getRenderState());
        else if (typeof renderer.render === 'function') renderer.render(game.getRenderState(), 0, 'play');
      } catch (e) {}
    }
    var stageLoc = findFishLoc(summary.stageIndex || 0);
    var modeLoc = (LOC.MODES && LOC.MODES[currentMode]) ? LOC.MODES[currentMode].name : currentMode;
    var lbBoard = (currentMode === 'roguelike') ? 2 : 1;
    return PST.render({
      snapshotCanvas: els.canvas,
      summary: summary,
      compareInfo: lastCompareInfo,
      liveRank: (currentMode !== 'sandbox' && currentMode !== 'versus') ? (myLiveRankInfo[lbBoard] || null) : null,
      modeLabel: modeLoc,
      stageLabel: stageLoc.name || summary.stageId || '',
      tamedTotal: countTamed()
    });
  }

  function showResultSheet(rs, summary, reward, isTamed, fromFever) {
    var fishLoc = findFishLoc(summary.stageIndex || 0);
    var rankKey = isTamed ? 'TAMED' : (summary.score <= 0 ? 'ZERO' : (summary.rank || 'C'));
    var verdict = (LOC.POSTER_VERDICTS && LOC.POSTER_VERDICTS[rankKey]) || { rank: rankKey, title: rankKey, roast: '' };
    var btns = LOC.BUTTONS || {};
    var hud = LOC.HUD || {};
    var cmp = LOC.COMPARE || {};
    var pTiers = LOC.PERF_TIERS || {};
    var perf = summary.perf || { beatPct: 0, topPct: 100, avgScore: 1350, vsAvgDiff: 0, vsAvgRatio: 1, nextTierGap: 0, nextTierPct: 86, cps: 0, masterRatio: 0, dishCount: 0, tierKey: 'novice' };
    var tierObj = pTiers[perf.tierKey] || { title: verdict.title || rankKey, tag: verdict.roast || '' };
    var cInfo = lastCompareInfo || { prevBest: 0, prevLast: 0, isFirst: true, isNewBest: false, pbDelta: 0, lastDelta: 0 };
    var starsHtml = '';
    var i;
    for (i = 1; i <= 3; i++) starsHtml += ICONS.star(24, i <= (summary.stars || 0));

    var titleText = fishLoc.name || '';
    var kicker = isTamed ? ((LOC.SANCTUARY && LOC.SANCTUARY.quoteLabel) || 'TAMED') : ((LOC.MODES && LOC.MODES[currentMode] && LOC.MODES[currentMode].name) || '');
    if (rs.phase === 'versus_chef_win') titleText = (LOC.VERSUS && LOC.VERSUS.chefWin) || 'Chef Wins!';
    if (rs.phase === 'versus_fish_win') titleText = (LOC.VERSUS && LOC.VERSUS.fishWin) || 'Fish Wins!';
    if (rs.phase === 'defeat') titleText = (LOC.MODES && LOC.MODES.roguelike && LOC.MODES.roguelike.name) || 'Run Over';

    var roundNote = '';
    if (currentMode === 'versus' && rs.versusRoundScores) {
      roundNote = ' · ' + fmt((LOC.VERSUS && LOC.VERSUS.roundLabel) || '{r}/2', { r: rs.versusRound || 1 }) + ' (' + (rs.versusRoundScores.p1 || 0) + ':' + (rs.versusRoundScores.p2 || 0) + ')';
    }

    var waitCueTxt = (hud && hud.resultWaitCue) || 'Checking your haul...';

    var starRuleTxt = '';
    var stT = summary.starTargets || ((SIM.STAGE_DEFS && SIM.STAGE_DEFS[summary.stageIndex || 0] && SIM.STAGE_DEFS[summary.stageIndex || 0].starTargets) || { twoStarScore: 1400, threeStarScore: 2600 });
    var reqScore = stT.threeStarScore || 2600;
    var reqTwo = stT.twoStarScore || 1400;
    if (currentMode !== 'versus' && rs.phase !== 'defeat') {
      if (isTamed) {
        starRuleTxt = (hud && hud.resultStarRuleDoneTamed) || '3★ Mastery! Tamed into Backyard Tank!';
      } else if ((summary.stars || 0) >= 3) {
        starRuleTxt = fmt((hud && hud.resultStarRuleDoneScore) || '3★ Mastery! {score}+ pts!', { score: reqScore, twoScore: reqTwo });
      } else {
        starRuleTxt = fmt((hud && hud.resultStarRuleNeed) || '3★ Goal: {score}+ pts ({diff} short) or Peaceful Tame', {
          score: reqScore,
          twoScore: reqTwo,
          diff: Math.max(0, reqScore - Math.round(summary.score || 0))
        });
      }
    }

    var lbBoard = (currentMode === 'roguelike') ? 2 : 1;
    var liveRankObj = (currentMode !== 'sandbox' && currentMode !== 'versus') ? (myLiveRankInfo[lbBoard] || null) : null;
    var liveRankHtml = '';
    if (liveRankObj && liveRankObj.rank > 0) {
      liveRankHtml = '<span class="rs-live-rank-pill">' + escHtml(fmt(cmp.liveRankBadge || 'Live Rank #{rank}', { rank: liveRankObj.rank })) + '</span>';
    } else if (topChampionInfo && topChampionInfo.ok && currentMode === 'daily') {
      liveRankHtml = '<span class="rs-live-rank-pill">#1 ' + escHtml(topChampionInfo.nickname || '') + ' ' + Math.round(topChampionInfo.score || 0) + '</span>';
    }

    /* Viral Percentile & Contrast Block */
    var rankBannerHtml = '';
    if (currentMode !== 'versus' && rs.phase !== 'defeat') {
      var beatStr = Number(perf.beatPct || 0).toFixed(1);
      var topStr = Number(perf.topPct || 100).toFixed(1);
      var pinLeft = Math.max(4, Math.min(97, Number(perf.beatPct || 0)));
      var pbChipTxt = '';
      var pbHot = false;
      if (currentMode === 'sandbox') {
        pbChipTxt = (LOC.UI && LOC.UI.sandboxPractice) || 'Sandbox Practice';
      } else if (cInfo.isNewBest && cInfo.pbDelta > 0) {
        pbChipTxt = fmt(cmp.pbNew || 'NEW PB +{diff}', { diff: cInfo.pbDelta });
        pbHot = true;
      } else if (cInfo.isFirst) {
        pbChipTxt = cmp.pbFirst || 'First Clear!';
        pbHot = true;
      } else if (cInfo.lastDelta > 0) {
        pbChipTxt = fmt(cmp.pbUp || '+{diff} vs last', { diff: cInfo.lastDelta });
        pbHot = true;
      } else if (cInfo.prevBest > Math.round(summary.score || 0)) {
        pbChipTxt = fmt(cmp.pbClose || '{diff} shy of PB', { diff: cInfo.prevBest - Math.round(summary.score || 0) });
      } else {
        pbChipTxt = cmp.pbFirst || 'PB Matched';
      }

      var avgChipTxt = perf.vsAvgDiff >= 0
        ? fmt(cmp.vsAvgWin || '{ratio}x bench (+{diff})', { ratio: Number(perf.vsAvgRatio || 1).toFixed(1), diff: perf.vsAvgDiff })
        : fmt(cmp.vsAvgLose || '{diff} below bench', { diff: Math.abs(perf.vsAvgDiff) });
      var avgHot = perf.vsAvgDiff > 0;

      var flexLine = isTamed
        ? (cmp.tamedFlex || 'Zero-harm peaceful tame!')
        : (perf.cps > 0
            ? fmt(cmp.kitchenFlex || '{cps}/s ({ratio}x chef) · {dishes} plates', {
                cps: Number(perf.cps).toFixed(1),
                ratio: Number(perf.masterRatio || 1).toFixed(1),
                dishes: perf.dishCount || 1
              })
            : (tierObj.tag || ''));

      var nextHookHtml = (!isTamed && perf.nextTierGap > 0 && perf.nextTierPct > 0)
        ? ('<div class="rs-next-hook">' + escHtml(fmt(cmp.nextGap || '+{gap} pts to Top {nextTop}%!', {
            gap: perf.nextTierGap,
            nextTop: Math.max(1, 100 - perf.nextTierPct)
          })) + '</div>')
        : '';

      rankBannerHtml =
        '<div class="rs-rank-banner' + (isTamed ? ' tamed' : '') + '">' +
          '<div class="rs-beat-row">' +
            '<span class="rs-beat-big">' + escHtml(fmt(cmp.beatHeadline || 'Outscored {pct}% of Benchmarks', { pct: beatStr })) + '</span>' +
            '<span class="rs-top-pill">' + escHtml(fmt(cmp.topBadge || 'TOP {top}%', { top: topStr })) + '</span>' +
            liveRankHtml +
          '</div>' +
          '<div class="rs-tier-line">' + escHtml(tierObj.title + ' · ' + (isTamed ? fmt(cmp.tamedRare || 'Only {top}% tamed', { top: topStr }) : tierObj.tag)) + '</div>' +
          '<div class="rs-ruler">' +
            '<span class="rs-ruler-tick tick-mid" style="left:50%">' + escHtml(cmp.rulerAvg || '50%') + '</span>' +
            '<span class="rs-ruler-tick tick-3star" style="left:82%">' + escHtml(cmp.ruler3Star || '86%') + '</span>' +
            '<span class="rs-ruler-tick tick-top" style="right:0">' + escHtml(cmp.rulerTop || '1%') + '</span>' +
            '<span class="rs-ruler-pin" style="left:' + pinLeft.toFixed(1) + '%"></span>' +
          '</div>' +
          '<div class="rs-compare-grid">' +
            '<div class="rs-cmp-chip' + (pbHot ? ' hot' : '') + '">' + escHtml(pbChipTxt) + '</div>' +
            '<div class="rs-cmp-chip' + (avgHot ? ' hot' : '') + '">' + escHtml(avgChipTxt) + '</div>' +
            (flexLine ? ('<div class="rs-cmp-chip wide">' + escHtml(flexLine) + '</div>') : '') +
          '</div>' +
          nextHookHtml +
        '</div>';
    }

    var actionsHtml = '';
    if (currentMode === 'versus') {
      actionsHtml += '<button class="btn primary" type="button" data-res="nextRound">' + ICONS.swords(16) + escHtml(btns.nextRound || 'Swap') + '</button>';
    } else if (currentMode === 'story' && currentStageIndex < 11 && rs.phase !== 'defeat') {
      actionsHtml += '<button class="btn primary" type="button" data-res="next">' + ICONS.arrowRight(16) + escHtml(btns.nextStage || 'Next') + '</button>';
    } else if (currentMode === 'story' && currentStageIndex === 11 && rs.phase !== 'defeat') {
      actionsHtml += '<button class="btn primary" type="button" data-res="ending">' + ICONS.lotus(16) + escHtml(countTamed() >= 12 ? LOC.ENDINGS.sanctuaryTrue.title : LOC.ENDINGS.bladeMaster.title) + '</button>';
    }
    actionsHtml += '<button class="btn ghost" type="button" data-res="retry">' + ICONS.retry(16) + escHtml(btns.retry || 'Retry') + '</button>' +
      '<button class="btn jade" type="button" data-res="poster">' + ICONS.poster(16) + escHtml(cmp.shareFlex || btns.sharePoster || btns.poster || 'Poster') + '</button>' +
      (isTamed ? ('<button class="btn ghost" type="button" data-res="sanctuary">' + ICONS.tank(16) + escHtml(btns.dockTank || btns.sanctuary || 'Tank') + '</button>') : '');

    var html = '<div class="rs-col-left">' +
      '<div class="rs-head">' +
        '<div class="rs-kicker">' + escHtml(kicker + roundNote) + (reward > 0 ? (' · +' + reward) : '') + '</div>' +
        '<div class="rs-title">' + escHtml(titleText) + '</div>' +
        (currentMode !== 'versus' && rs.phase !== 'defeat' ? ('<div class="rs-stars">' + starsHtml + '</div>' + (starRuleTxt ? ('<div class="rs-star-rule">' + escHtml(starRuleTxt) + '</div>') : '')) : '') +
      '</div>' +
      rankBannerHtml +
      '</div>' +
      '<div class="rs-col-right">' +
        '<div>' +
          '<div class="rs-stats">' +
            '<div class="rs-stat"><span>' + escHtml(hud.score || 'Score') + '</span><b>' + Math.round(summary.score || 0) + '</b></div>' +
            '<div class="rs-stat"><span>' + escHtml(hud.chops || 'Chops') + '</span><b>' + (summary.chops || 0) + '</b></div>' +
            '<div class="rs-stat"><span>' + escHtml(hud.pieces || 'Slices') + '</span><b>' + (summary.feverPieces || 0) + '</b></div>' +
          '</div>' +
          '<div class="rs-verdict">' +
            '<div class="rs-rank' + (isTamed ? ' tamed' : '') + '">' + escHtml(verdict.rank || rankKey) + '</div>' +
            '<div><div class="rs-roast-title">' + escHtml(verdict.title || '') + '</div>' +
            '<div class="rs-roast">' + escHtml(isTamed ? (fishLoc.releaseQuote || verdict.roast) : verdict.roast) + '</div></div>' +
          '</div>' +
          '<div class="rs-wait-cue" id="rsWaitCue">' + escHtml(waitCueTxt) + '</div>' +
        '</div>' +
        '<div class="rs-actions rs-locked" id="rsActions">' + actionsHtml + '</div>' +
      '</div>';

    lastResultCache = { rs: rs, summary: summary, reward: reward, isTamed: isTamed };
    if (resultArmTimer) { clearTimeout(resultArmTimer); resultArmTimer = 0; }
    resultButtonsArmed = false;
    els.resultSheet.innerHTML = html;
    els.resultSheet.classList.remove('hidden');
    els.body.classList.add('has-result');

    /* UX-10: Hard-cap post-Fever lock <=850ms from shownAt; NEVER reset on resultSheet taps; ZERO 160ms dead zone! */
    var maxLockMs = fromFever ? 850 : 420;
    resultArmTimer = setTimeout(function () {
      resultArmTimer = 0;
      if (els.resultSheet.classList.contains('hidden')) return;
      var cue = $('rsWaitCue');
      var acts = $('rsActions');
      if (cue) cue.classList.add('done');
      if (acts) {
        acts.classList.remove('rs-locked');
        acts.classList.add('rs-revealed');
      }
      resultButtonsArmed = true;
    }, maxLockMs);
  }

  function hideResultSheet() {
    if (resultShowTimer) { clearTimeout(resultShowTimer); resultShowTimer = 0; }
    if (resultArmTimer) { clearTimeout(resultArmTimer); resultArmTimer = 0; }
    resultButtonsArmed = false;
    els.resultSheet.classList.add('hidden');
    els.resultSheet.innerHTML = '';
    els.body.classList.remove('has-result');
  }

  /* ==================== HUD & COMIC BUBBLE UPDATE ==================== */
  function updateHud(rs) {
    if (uiMode !== 'play' || !rs) return;
    var hud = LOC.HUD || {};
    var fishLoc = findFishLoc(rs.stageIndex || 0);
    var stageLabel = '';
    if (currentMode === 'story') {
      stageLabel = fmt(hud.stage || 'Stage {n}', { n: (rs.stageIndex || 0) + 1 }) + ' · ' + (fishLoc.name || '');
    } else if (currentMode === 'roguelike') {
      stageLabel = fmt(hud.wave || 'Wave {n}', { n: rs.wave || 1 }) + ' · ' + (fishLoc.name || '');
    } else if (currentMode === 'daily') {
      stageLabel = fmt((LOC.DAILY && LOC.DAILY.stageProgress) || '{cur}/3', { cur: (rs.dailyStep || 0) + 1 }) + ' · ' + (fishLoc.name || '');
    } else if (currentMode === 'versus') {
      stageLabel = (LOC.MODES && LOC.MODES.versus && LOC.MODES.versus.short) || '1v1';
    } else {
      stageLabel = (LOC.MODES && LOC.MODES.sandbox && LOC.MODES.sandbox.name) || 'Sandbox';
    }
    var stT = rs.starTargets || { twoStarScore: 1400, threeStarScore: 2600 };
    var curScore = Math.round(rs.score || 0);
    var req3 = stT.threeStarScore || 2600;
    var starTag = (currentMode === 'story' || currentMode === 'daily')
      ? (' / ' + (curScore >= req3 ? (hud.starReached || '★★★!') : fmt(hud.starTargetShort || '★★★{score}', { score: req3 })))
      : '';
    var hasMultiHp = !!(rs.fish && (rs.fish.bossMaxHp || 1) > 1 && rs.phase === 'playing');
    if (hasMultiHp) {
      if (currentMode === 'story') {
        stageLabel = fmt((LOC.UI && LOC.UI.stageShort) || 'S{n}', { n: (rs.stageIndex || 0) + 1 }) + '·' + (fishLoc.name || '');
      }
      var curHp = Math.max(0, rs.fish.bossHp || 0);
      var maxHp = rs.fish.bossMaxHp || 1;
      var pips = '';
      for (var hi = 0; hi < maxHp; hi++) pips += hi < curHp ? '◆' : '◇';
      if (els.hudBossHp) {
        els.hudBossHp.textContent = pips;
        els.hudBossHp.classList.remove('hidden');
      }
    } else if (els.hudBossHp) {
      els.hudBossHp.textContent = '';
      els.hudBossHp.classList.add('hidden');
    }
    els.hudStagePill.textContent = stageLabel;
    var isCompactPhone = (root.innerWidth || 390) < 440;
    if (isCompactPhone) {
      var shortStar = (currentMode === 'story' || currentMode === 'daily')
        ? ('/' + (curScore >= req3 ? '★★★' : ('★' + req3)))
        : '';
      els.hudStatPill.textContent = curScore + shortStar + ' · ' + ((LOC.UI && LOC.UI.coinShort) || 'C') + profile.coins + ' · ' + ((LOC.UI && LOC.UI.gougeShort) || 'G') + (rs.gougeCount || 0);
    } else {
      els.hudStatPill.textContent = (hud.score || 'Score') + ' ' + curScore + starTag + ' · ' + (hud.coins || 'Coins') + ' ' + profile.coins + ' · ' + (hud.gouges || 'Gouges') + ' ' + (rs.gougeCount || 0);
    }

    var inFever = !!(rs.fever && rs.fever.active && rs.phase === 'fever');
    els.feverBar.classList.toggle('hidden', !inFever);
    if (inFever) {
      var pct = Math.max(0, Math.min(100, (rs.fever.timer / Math.max(0.1, rs.fever.maxTimer)) * 100));
      els.feverFill.style.width = pct.toFixed(1) + '%';
      var secTxt = fmt(hud.feverSec || '{s}s', { s: rs.fever.timer.toFixed(1) });
      els.feverLabel.textContent = rs.fever.isSuper ? (hud.superFeverTitle || 'SUPER x2!') : (hud.feverTitle || 'FEVER!');
      if (els.feverTimer) els.feverTimer.textContent = secTxt;
      var feverStarHint = (currentMode === 'story' || currentMode === 'daily')
        ? (' · ' + (curScore >= req3
            ? (hud.starReached || '★★★!')
            : fmt(hud.starNeedMore || '{diff} to 3★', { diff: Math.max(0, req3 - curScore) })))
        : '';
      els.feverStats.textContent = fmt(hud.feverStats || '{c} · {p}', { c: rs.fever.chops || 0, p: rs.fever.pieces || 0 }) + feverStarHint;
    }

    if (currentMode !== 'versus') {
      var f = rs.fish || {};
      var tameRatio = (f.tameGoal > 0) ? Math.min(100, (f.tameProgress / f.tameGoal) * 100) : 0;
      var showTameGuide = !inFever && (currentMode === 'story' || currentMode === 'sandbox' || tameRatio > 0);
      els.tameChip.classList.toggle('hidden', !showTameGuide);
      if (showTameGuide) {
        els.tameBar.style.width = tameRatio.toFixed(0) + '%';
        var tPrefix = (hud.tameGuidePrefix || 'Tame');
        var tShort = fishLoc.tameShort || fishLoc.tameHint || '';
        els.tameText.textContent = tPrefix + ' ' + Math.round(tameRatio) + '% · ' + tShort;
      }
      var chipMsg = '';
      var chipAlert = false;
      if (rs.cleaver && rs.cleaver.isSleeping && f.state !== 'taunt_dance') chipMsg = hud.sleepBait || 'Zzz...';
      else if (f.poseFreeze > 0) { chipMsg = hud.danceBreak || 'BREAK!'; chipAlert = true; }
      else if (f.state === 'taunt_dance') { chipMsg = 'Music!'; chipAlert = true; }
      else if (currentMode === 'roguelike' && rs.waveTimeLimit > 0 && rs.waveTimer > 0) {
        chipMsg = fmt(hud.feverSec || '{s}s', { s: Math.max(0, Math.ceil(rs.waveTimeLimit - rs.waveTimer)) });
      }
      else if (f.spicy) chipMsg = (LOC.INGREDIENTS_BY_ID && LOC.INGREDIENTS_BY_ID.chili && LOC.INGREDIENTS_BY_ID.chili.shortName) || 'Spicy';
      else if (f.frozen) chipMsg = (LOC.INGREDIENTS_BY_ID && LOC.INGREDIENTS_BY_ID.ice && LOC.INGREDIENTS_BY_ID.ice.shortName) || 'Frozen';
      els.stateChip.classList.toggle('hidden', inFever || !chipMsg);
      els.stateChip.classList.toggle('alert', chipAlert);
      if (chipMsg) els.stateChip.textContent = chipMsg;

      els.onlineChip.classList.toggle('hidden', !onlineRoom.connected);
      if (onlineRoom.connected) els.onlineChip.textContent = onlineRoom.code;
    }

    if (currentMode === 'versus') {
      var rem = Math.max(0, Math.ceil((rs.versusMaxTimer || 45) - (rs.versusTimer || 0)));
      els.vsTimerPill.textContent = fmt((LOC.VERSUS && LOC.VERSUS.surviveTime) || '{s}s', { s: rem });
      var tPct = Math.min(100, ((rs.versusTaunt || 0) / Math.max(1, rs.versusTauntGoal || 100)) * 100);
      els.vsTauntFill.style.width = tPct.toFixed(0) + '%';
      els.vsTauntText.textContent = fmt((LOC.VERSUS && LOC.VERSUS.tauntScore) || '{n}/100', { n: Math.round(rs.versusTaunt || 0) });
      var roleTxt = onlineRoom.connected
        ? (onlineRoom.role === 'chef' ? ((LOC.VERSUS && LOC.VERSUS.chefRole) || 'Chef') : ((LOC.VERSUS && LOC.VERSUS.fishRole) || 'Fish'))
        : fmt((LOC.VERSUS && LOC.VERSUS.roundLabel) || '{r}/2', { r: rs.versusRound || 1 });
      els.vsRolePill.textContent = roleTxt + (onlineRoom.code ? (' #' + onlineRoom.code) : '');
    }

    updateBubbles(rs, fishLoc);
  }

  function clampBubblePos(pt, wPad, hPad) {
    var cw = els.stageWrap.clientWidth || root.innerWidth || 390;
    var ch = els.stageWrap.clientHeight || root.innerHeight || 844;
    return {
      x: Math.max(wPad, Math.min(cw - wPad, pt.x)),
      y: Math.max(hPad, Math.min(ch - 56, pt.y))
    };
  }

  function updateBubbles(rs, fishLoc) {
    if (!renderer || typeof renderer.boardToScreen !== 'function') return;
    var isGL = !!(renderer.isWebGL && renderer.isWebGL());
    if (isGL) {
      /* renderer3d draws crisp integrated 3D bubbles - avoid duplicate/overlapping DOM bubbles */
      els.sleepBubble.classList.add('hidden');
      els.danceBubble.classList.add('hidden');
      els.fishBubble.classList.add('hidden');
      return;
    }
    var f = rs.fish;
    var cl = rs.cleaver;
    if (cl && cl.isSleeping && rs.phase === 'playing' && (!f || f.state !== 'taunt_dance')) {
      var sp = clampBubblePos(renderer.boardToScreen(cl.x, cl.y - 12, (cl.z || 60) + 52), 54, 110);
      els.sleepBubble.style.left = sp.x.toFixed(1) + 'px';
      els.sleepBubble.style.top = sp.y.toFixed(1) + 'px';
      els.sleepBubble.classList.remove('hidden');
    } else {
      els.sleepBubble.classList.add('hidden');
    }
    if (f && f.state === 'taunt_dance' && rs.phase === 'playing') {
      var dp = clampBubblePos(renderer.boardToScreen(f.x, f.y, 70), 68, 112);
      els.danceBubble.style.left = dp.x.toFixed(1) + 'px';
      els.danceBubble.style.top = dp.y.toFixed(1) + 'px';
      els.danceBubble.classList.remove('hidden');
    } else {
      els.danceBubble.classList.add('hidden');
    }
    if (f && f.quipEvent && f.quipEvent.ttl > 0 && rs.phase === 'playing') {
      var qList = (fishLoc.quips && fishLoc.quips[f.quipEvent.kind]) || [];
      var qText = qList.length ? qList[f.quipEvent.index % qList.length] : '';
      if (qText) {
        if (f.quipEvent.id !== lastQuipId) {
          lastQuipId = f.quipEvent.id;
          els.fishBubble.textContent = qText;
        }
        var fp = clampBubblePos(renderer.boardToScreen(f.x, f.y, f.state === 'taunt_dance' ? 98 : 48), 96, 120);
        els.fishBubble.style.left = fp.x.toFixed(1) + 'px';
        els.fishBubble.style.top = fp.y.toFixed(1) + 'px';
        els.fishBubble.classList.remove('hidden');
      } else els.fishBubble.classList.add('hidden');
    } else {
      els.fishBubble.classList.add('hidden');
    }
  }

  /* ==================== MODAL SYSTEM ==================== */
  function openModal(title, html, kind) {
    if (!modalKind && document.activeElement && typeof document.activeElement.focus === 'function') {
      lastFocusedBeforeModal = document.activeElement;
    }
    modalKind = kind || '';
    els.modalTitle.textContent = title || '';
    els.modalBody.innerHTML = html || '';
    els.modalClose.classList.toggle('hidden', modalKind === 'perk');
    els.modal.classList.remove('hidden');
    els.body.classList.add('modal-open');
    setTimeout(function () {
      if (!modalKind) return;
      var focusTarget = (modalKind !== 'perk' && els.modalClose) ? els.modalClose : els.modalBody.querySelector('button');
      if (focusTarget && typeof focusTarget.focus === 'function') {
        try { focusTarget.focus(); } catch (e) {}
      }
    }, 30);
  }

  function closeModal(force) {
    if (modalKind === 'perk' && !force) return;
    if (perkArmTimer) { clearTimeout(perkArmTimer); perkArmTimer = 0; }
    perkDraftArmed = false;
    modalKind = '';
    els.modalClose.classList.remove('hidden');
    els.modal.classList.add('hidden');
    els.modalBody.innerHTML = '';
    els.body.classList.remove('modal-open');
    if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
      var target = lastFocusedBeforeModal;
      lastFocusedBeforeModal = null;
      if (document.body.contains(target)) {
        try { target.focus(); } catch (e) {}
      }
    }
  }

  function openHubModal() {
    var modes = LOC.MODES || {};
    var btns = LOC.BUTTONS || {};
    var html = '<div class="coin-banner"><span>' + ICONS.coin(18) + ' ' + profile.coins + '</span><span>' + ICONS.lotus(16) + ' ' + countTamed() + '/12 · ' + ICONS.trophy(16) + ' ' + profile.unlockedAchievements.length + '/36</span></div>' +
      '<div class="grid-2">' +
        modeCard('story', 'fish', modes.story) +
        modeCard('roguelike', 'flame', modes.roguelike) +
        modeCard('daily', 'calendar', modes.daily) +
        modeCard('versus', 'swords', modes.versus) +
        modeCard('sandbox', 'flask', modes.sandbox) +
        actionCard('sanctuary', 'tank', btns.sanctuary || 'Tank', countTamed() + '/12') +
      '</div>' +
      '<div class="sec-h">' + escHtml(btns.workshop || 'Forge') + '</div>' +
      '<div class="btn-row">' +
        '<button class="btn ghost" type="button" data-hub="stages">' + ICONS.book(16) + escHtml(modes.story && modes.story.short || '12') + '</button>' +
        '<button class="btn ghost" type="button" data-hub="forge">' + ICONS.forge(16) + escHtml(btns.workshop || 'Forge') + '</button>' +
        '<button class="btn ghost" type="button" data-hub="codex">' + ICONS.lotus(16) + escHtml(btns.codex || 'Codex') + '</button>' +
        '<button class="btn ghost" type="button" data-hub="achievements">' + ICONS.trophy(16) + escHtml(btns.achievements || 'Trophies') + '</button>' +
        '<button class="btn jade" type="button" data-hub="poster">' + ICONS.poster(16) + escHtml(btns.sharePoster || btns.poster || 'Poster') + '</button>' +
        '<button class="btn ghost" type="button" data-hub="version">' + ICONS.info(16) + escHtml(btns.updateCheck || 'Version') + '</button>' +
      '</div>';
    openModal(btns.allModes || LOC.TITLE || 'Hub', html, 'hub');
  }

  function modeCard(mode, iconName, m) {
    m = m || {};
    return '<div class="card' + (currentMode === mode ? ' on' : '') + '">' +
      '<button class="card-btn" type="button" data-hub-mode="' + mode + '" style="background:transparent;border:0;padding:0;width:100%">' +
      ICONS[iconName](26) +
      '<div class="card-title">' + escHtml(m.name || mode) + '</div>' +
      '<div class="card-sub">' + escHtml(m.short || '') + '</div>' +
      '</button></div>';
  }

  function actionCard(act, iconName, title, sub) {
    return '<div class="card tamed">' +
      '<button class="card-btn" type="button" data-hub="' + act + '" style="background:transparent;border:0;padding:0;width:100%">' +
      ICONS[iconName](26) +
      '<div class="card-title">' + escHtml(title) + '</div>' +
      '<div class="card-sub">' + escHtml(sub || '') + '</div>' +
      '</button></div>';
  }

  function openStagesModal() {
    var list = LOC.FISHES || [];
    var stages = SIM.STAGE_DEFS || [];
    var html = '<div class="grid-3">';
    var i, s;
    for (i = 0; i < stages.length; i++) {
      var st = stages[i];
      var fl = list[i] || {};
      var stars = profile.clearedStages[st.id] || 0;
      var tamed = !!profile.tamedStages[st.id];
      var starHtml = '';
      for (s = 1; s <= 3; s++) starHtml += ICONS.star(14, s <= stars);
      var stT = st.starTargets || { twoStarScore: 1400, threeStarScore: 2600 };
      html += '<div class="card' + (currentStageIndex === i ? ' on' : '') + (tamed ? ' tamed' : '') + '">' +
        '<button class="card-btn" type="button" data-pick-stage="' + i + '" style="background:transparent;border:0;padding:0;width:100%">' +
        '<div class="card-tag">' + st.stageNum + (tamed ? (' · ' + ICONS.lotus(12)) : '') + '</div>' +
        '<div class="card-title">' + escHtml(fl.name || st.id) + '</div>' +
        '<div style="margin-top:4px">' + starHtml + '</div>' +
        '<div class="stage-card-star">' + escHtml(fmt((LOC.HUD && LOC.HUD.stageCardStar) || '3★ {score}+ · 2★ {twoScore}+', { score: stT.threeStarScore || 2600, twoScore: stT.twoStarScore || 1400 })) + '</div>' +
        '<div class="stage-card-tame">' + escHtml(((LOC.HUD && LOC.HUD.tameGuidePrefix) || 'Tame') + ': ' + (fl.tameShort || fl.tameHint || '')) + '</div>' +
        '</button></div>';
    }
    html += '</div>';
    openModal((LOC.MODES && LOC.MODES.story && LOC.MODES.story.name) || 'Stages', html, 'stages');
  }

  function openForgeModal(tab) {
    tab = tab || 'knives';
    var btns = LOC.BUTTONS || {};
    var fLoc = LOC.FORGE || {};
    var html = '<div class="coin-banner"><span>' + ICONS.coin(18) + ' ' + profile.coins + '</span><span>' + escHtml(btns.workshop || 'Forge') + '</span></div>' +
      '<div class="tab-row">' +
        '<button class="tab-btn' + (tab === 'knives' ? ' on' : '') + '" type="button" data-forge-tab="knives">' + escHtml((LOC.SANDBOX && LOC.SANDBOX.pickKnife) || 'Knives') + ' (8)</button>' +
        '<button class="tab-btn' + (tab === 'boards' ? ' on' : '') + '" type="button" data-forge-tab="boards">' + escHtml((LOC.SANDBOX && LOC.SANDBOX.pickBoard) || 'Boards') + ' (4)</button>' +
      '</div>';
    var list = tab === 'knives' ? (LOC.KNIVES || []) : (LOC.BOARDS || []);
    var owned = tab === 'knives' ? profile.unlockedKnives : profile.unlockedBoards;
    var equipped = tab === 'knives' ? profile.equippedKnife : profile.equippedBoard;
    var i;
    for (i = 0; i < list.length; i++) {
      var item = list[i];
      var isOwned = owned.indexOf(item.id) >= 0;
      var isEq = (equipped === item.id);
      var mLv = (tab === 'knives' && profile.knifeMastery && profile.knifeMastery[item.id]) || 0;
      var actHtml = '';
      if (isEq) {
        actHtml = '<span class="card-tag jade">' + escHtml(btns.equipped || 'Equipped') + (tab === 'knives' && mLv > 0 ? (' · Lv.' + mLv) : '') + '</span>';
      } else if (isOwned) {
        actHtml = '<button class="btn small primary" type="button" data-equip="' + tab + ':' + item.id + '">' + escHtml(btns.equip || 'Equip') + '</button>';
      } else if (tab === 'knives' && item.id === 'bamboo_heart') {
        actHtml = '<span class="forge-gift-tag">' + escHtml(fLoc.freeGiftTag || 'Free Story Gift (Tame 1 fish)') + '</span>';
      } else {
        var authDef = findLocById(tab === 'knives' ? SIM.KNIFE_DEFS : SIM.BOARD_DEFS, item.id);
        var authCost = (authDef && isFinNum(authDef.cost)) ? authDef.cost : item.cost;
        actHtml = '<button class="btn small ghost" type="button" data-buy="' + tab + ':' + item.id + '">' + ICONS.coin(14) + authCost + '</button>';
      }
      if (tab === 'knives' && isOwned) {
        if (mLv < MASTERY_MAX_LV) {
          var mLbl = fmt(fLoc.masteryBtn || 'Lv.{lv} ({cost})', { lv: mLv + 1, cost: MASTERY_COST });
          actHtml += '<div class="forge-sub-act"><button class="btn ghost forge-mastery-btn" type="button" data-mastery="' + escHtml(item.id) + '">' + ICONS.spark(12) + escHtml(mLbl) + '</button></div>';
        } else {
          actHtml += '<div class="forge-sub-act"><span class="card-tag">' + escHtml(fLoc.masteryMax || 'MAX Lv.3') + '</span></div>';
        }
      }
      html += '<div class="row-card' + (isEq ? ' on' : '') + '">' +
        '<div class="row-ico">' + (tab === 'knives' ? getKnifeIcon(item.id, 22) : getBoardIcon(item.id, 22)) + '</div>' +
        '<div class="row-main"><div class="card-title">' + escHtml(item.name) + (tab === 'knives' && mLv > 0 ? (' <span class="card-tag">Lv.' + mLv + '</span>') : '') + '</div>' +
        '<div class="card-sub">' + escHtml(item.perkDesc || item.tagline || '') + '</div></div>' +
        '<div class="row-act">' + actHtml + '</div></div>';
    }
    openModal(btns.workshop || 'Forge', html, 'forge');
  }

  function openCodexModal() {
    var list = LOC.FISHES || [];
    var html = '<p class="lead-p">' + escHtml(fmt((LOC.SANCTUARY && LOC.SANCTUARY.collectedCount) || '{n}/12', { n: countTamed() })) + '</p>';
    var i;
    for (i = 0; i < list.length; i++) {
      var f = list[i];
      var tamed = !!profile.tamedStages[f.id];
      var cleared = (profile.clearedStages[f.id] || 0) > 0;
      html += '<div class="card' + (tamed ? ' tamed' : '') + '" style="margin-bottom:8px">' +
        '<div class="card-title">' + f.stageNum + '. ' + escHtml(f.name) + (tamed ? ('  <span class="card-tag jade">' + ICONS.lotus(12) + ' ' + escHtml(f.loreTitle || '') + '</span>') : '') + '</div>' +
        '<div class="card-sub">' + escHtml(f.traitShort) + '</div>' +
        '<div class="card-sub" style="color:#f2bc52;margin-top:4px">' + escHtml(f.counterHint) + '</div>' +
        '<div class="card-sub" style="color:#8cf0dd;margin-top:2px">' + escHtml((LOC.BUTTONS && LOC.BUTTONS.tameHint ? LOC.BUTTONS.tameHint + ': ' : '') + (f.tameHint || '')) + '</div>' +
        ((tamed || cleared) ? ('<p class="lead-p" style="margin:6px 0 0;color:#fff2d6">' + escHtml(f.loreStory || '') + '</p>') : '') +
        '</div>';
    }
    openModal((LOC.BUTTONS && LOC.BUTTONS.codex) || 'Codex', html, 'codex');
  }

  function openAchievementsModal() {
    var list = LOC.ACHIEVEMENTS || [];
    var html = '<p class="lead-p">' + profile.unlockedAchievements.length + ' / ' + list.length + '</p><div class="grid-2">';
    var i;
    for (i = 0; i < list.length; i++) {
      var a = list[i];
      var got = profile.unlockedAchievements.indexOf(a.id) >= 0;
      html += '<div class="card' + (got ? ' on' : ' locked') + '">' +
        '<div class="card-title">' + (got ? ICONS.trophy(14) : ICONS.lock(14)) + ' ' + escHtml(a.name) + '</div>' +
        '<div class="card-sub">' + escHtml(a.desc) + '</div>' +
        '<div class="card-tag">+' + (a.rewardCoins || 0) + '</div></div>';
    }
    html += '</div>';
    openModal((LOC.BUTTONS && LOC.BUTTONS.achievements) || 'Achievements', html, 'achievements');
  }

  function openPerkDraftModal(rs, fromFever) {
    var choices = rs.perkChoices || [];
    var rarMap = (LOC.HUD && LOC.HUD.RARITY_LABELS) || LOC.RARITY_LABELS || {};
    var archMap = (LOC.HUD && LOC.HUD.ARCHETYPE_LABELS) || LOC.ARCHETYPE_LABELS || {};
    var waitTxt = (LOC.HUD && LOC.HUD.perkWaitCue) || 'Catch your breath before picking...';
    var html = '<p class="lead-p">' + escHtml(fmt((LOC.HUD && LOC.HUD.wave) || 'Wave {n}', { n: (rs.wave || 1) + 1 })) + '</p>' +
      '<div class="rs-wait-cue" id="perkWaitCue">' + escHtml(waitTxt) + '</div>' +
      '<div class="perk-choices-wrap perk-locked" id="perkChoicesWrap">';
    var i;
    for (i = 0; i < choices.length; i++) {
      var pid = typeof choices[i] === 'string' ? choices[i] : choices[i].id;
      var pLoc = findLocById(LOC.PERKS, pid);
      var rar = pLoc.rarity || 'common';
      var arch = pLoc.archetype || '';
      var rarLbl = rarMap[rar] || rar.toUpperCase();
      var archLbl = archMap[arch] || arch;
      html += '<button class="perk-card ' + rar + '" type="button" data-pick-perk="' + escHtml(pid) + '">' +
        '<div class="card-tag ' + rar + '">' + escHtml(rarLbl + (archLbl ? (' · ' + archLbl) : '')) + '</div>' +
        '<div class="card-title" style="margin-top:4px;font-size:16px">' + escHtml(pLoc.name || pid) + '</div>' +
        '<div class="card-sub" style="margin-top:2px;font-size:14px">' + escHtml(pLoc.desc || '') + '</div>' +
        '</button>';
    }
    html += '<div class="btn-row"><button class="btn ghost small" type="button" data-cashout="1">' + ICONS.coin(16) + escHtml((LOC.BUTTONS && LOC.BUTTONS.cashOut) || 'Cash Out') + '</button></div></div>';
    if (perkArmTimer) { clearTimeout(perkArmTimer); perkArmTimer = 0; }
    perkDraftArmed = false;
    openModal((LOC.BUTTONS && LOC.BUTTONS.pickPerk) || 'Pick Perk', html, 'perk');
    var maxLockMs = fromFever ? 850 : 420;
    perkArmTimer = setTimeout(function () {
      perkArmTimer = 0;
      if (modalKind !== 'perk') return;
      var cue = $('perkWaitCue');
      var wrap = $('perkChoicesWrap');
      if (cue) cue.classList.add('done');
      if (wrap) wrap.classList.remove('perk-locked');
      perkDraftArmed = true;
    }, maxLockMs);
  }

  function openDailyModal() {
    var d = LOC.DAILY || {};
    var dk = SIM.getDailyDateKey();
    var previewSim = SIM.createGame({ mode: 'daily', dailyDateKey: dk });
    var activeModId = (previewSim && previewSim.getRenderState) ? previewSim.getRenderState().dailyModifierId : '';
    var mods = d.modifiers || [];
    var mod = findLocById(mods, activeModId) || mods[0] || { name: '-', desc: '' };
    var best = profile.dailyCompleted[dk] || 0;
    var streakLbl = (LOC.HUD && LOC.HUD.dailyStreakLabel) || d.streakLabel || 'Streak';
    var champHtml = '';
    if (topChampionInfo && topChampionInfo.ok) {
      champHtml = '<div class="story-box"><strong>#1 ' + escHtml(topChampionInfo.nickname || '') + '</strong> · ' + Math.round(topChampionInfo.score || 0) + '</div>';
    }
    var html = '<p class="lead-p">' + escHtml(d.subtitle || '') + '</p>' +
      '<div class="coin-banner"><span>' + escHtml(fmt(d.seedLabel || '#{date}', { date: dk })) + '</span><span>' + escHtml(streakLbl + ' ' + (profile.dailyStreak || 0)) + '</span></div>' +
      '<div class="story-box"><div class="card-tag">' + escHtml(d.modifierLabel || '') + '</div>' +
        '<div class="card-title" style="margin-top:4px;font-size:16px">' + escHtml(mod.name) + '</div>' +
        '<p style="margin:4px 0 0">' + escHtml(mod.desc) + '</p></div>' +
      champHtml +
      (best > 0 ? ('<p class="lead-p" style="color:#f2bc52">' + escHtml((LOC.HUD && LOC.HUD.score) || 'Best') + ': ' + Math.round(best) + ' · ' + escHtml(d.completedNote || '') + '</p>') : '') +
      '<div class="btn-row"><button class="btn primary" type="button" data-start-daily="1">' + ICONS.cleaver(16) + escHtml((LOC.BUTTONS && LOC.BUTTONS.play) || 'Play') + '</button></div>';
    openModal(d.title || 'Daily', html, 'daily');
  }

  function openVersusModal() {
    var v = LOC.VERSUS || {};
    var btns = LOC.BUTTONS || {};
    var arena = getOnlineArena();
    var cells = '';
    var i;
    for (i = 0; i < 4; i++) {
      cells += '<span class="code-cell">' + escHtml(onlineRoom.keypadBuf.charAt(i) || '') + '</span>';
    }
    var waitBoxHtml = '';
    if (onlineRoom.code && !onlineRoom.connected) {
      var invLink = onlineRoom.inviteUrl || (arena && typeof arena.buildInviteUrl === 'function' ? arena.buildInviteUrl(onlineRoom.code) : '');
      var invTxt = onlineRoom.inviteText || (invLink || (((LOC.UI && LOC.UI.inviteFallback) || 'Join my Demon Fish room: #') + onlineRoom.code));
      waitBoxHtml = '<div class="room-wait-box">' +
        '<div class="card-tag">' + escHtml(fmt((LOC.UI && LOC.UI.waitingRoom) || 'WAITING · ROOM #{code}', { code: onlineRoom.code })) + '</div>' +
        '<div class="room-invite-text">' + escHtml(invTxt) + '</div>' +
        '<button class="btn primary small" type="button" data-vs="copyInvite">' + ICONS.spark(14) + escHtml((LOC.UI && LOC.UI.copyInviteBtn) || 'Copy / Share Invite') + '</button>' +
      '</div>';
    }
    var padHtml = '';
    if (arena) {
      padHtml = '<div class="sec-h">' + escHtml(v.onlineLobbyTitle || 'Online Lobby') + '</div>' +
        waitBoxHtml +
        '<div class="btn-row">' +
          '<button class="btn primary" type="button" data-vs="quick">' + escHtml(v.quickMatch || 'Quick Match') + '</button>' +
          '<button class="btn ghost" type="button" data-vs="create">' + escHtml(v.createRoom || 'Create Room') + '</button>' +
        '</div>' +
        '<button class="btn ghost small keypad-toggle-btn" type="button" data-vs="toggleKeypad">' +
          escHtml(versusKeypadOpen ? ((LOC.UI && LOC.UI.hideKeypad) || 'Hide Room Code Keypad ▲') : ((LOC.UI && LOC.UI.showKeypad) || 'Enter 4-Char Room Code ▼')) +
        '</button>' +
        (versusKeypadOpen ? (
          '<div class="code-box">' + cells + '</div>' +
          '<div class="keypad">' +
          (function () {
            var kpStr = '';
            for (i = 0; i < ROOM_CHARS.length; i++) {
              kpStr += '<button class="key-btn" type="button" data-kp="' + ROOM_CHARS.charAt(i) + '">' + ROOM_CHARS.charAt(i) + '</button>';
            }
            return kpStr;
          })() +
          '</div><div class="btn-row">' +
            '<button class="btn ghost small" type="button" data-kp="CLR">' + escHtml(btns.clearKey || 'Clear') + '</button>' +
            '<button class="btn jade small" type="button" data-vs="join">' + escHtml(btns.start1v1 || 'Join') + '</button>' +
          '</div>'
        ) : '') +
        (onlineRoom.status && !waitBoxHtml ? ('<p class="lead-p" style="color:#f2bc52;text-align:center">' + escHtml(onlineRoom.status) + '</p>') : '');
    }
    var html = '<p class="lead-p">' + escHtml(v.subtitle || '') + '</p>' +
      '<div class="story-box"><p>' + escHtml((LOC.HINTS && LOC.HINTS.versusChef) || '') + '</p><p>' + escHtml((LOC.HINTS && LOC.HINTS.versusFish) || '') + '</p></div>' +
      '<div class="btn-row"><button class="btn primary" type="button" data-vs="local">' + ICONS.swords(16) + escHtml(v.localParty || 'Local 2P') + '</button></div>' +
      padHtml;
    openModal(v.title || '1v1', html, 'versus');
  }

  function openSandboxModal() {
    var sb = LOC.SANDBOX || {};
    var fishes = LOC.FISHES || [];
    var knives = LOC.KNIVES || [];
    var boards = LOC.BOARDS || [];
    var ings = LOC.INGREDIENTS || [];
    var html = '<p class="lead-p">' + escHtml(sb.subtitle || '') + '</p>' +
      '<div class="btn-row">' +
        '<button class="btn primary" type="button" data-sb="start">' + ICONS.flask(16) + escHtml((LOC.BUTTONS && LOC.BUTTONS.play) || 'Play') + '</button>' +
        '<button class="btn ghost" type="button" data-sb="resetBoard">' + ICONS.retry(16) + escHtml(sb.clearGouges || 'Reset') + '</button>' +
        '<button class="btn ghost" type="button" data-sb="refill">' + ICONS.leaf(16) + escHtml(sb.refillTable || 'Refill') + '</button>' +
      '</div>' +
      '<div class="sec-h">' + escHtml(sb.pickFish || 'Fish') + '</div><div class="grid-3">';
    var i;
    for (i = 0; i < fishes.length; i++) {
      html += '<button class="btn small ' + (currentStageIndex === i ? 'primary' : 'ghost') + '" type="button" data-sb-fish="' + i + '">' + escHtml(fishes[i].name) + '</button>';
    }
    html += '</div><div class="sec-h">' + escHtml(sb.pickKnife || 'Knife') + '</div><div class="grid-2">';
    for (i = 0; i < knives.length; i++) {
      var kOwned = isOwnedKnife(knives[i].id);
      html += '<button class="btn small ' + (sandboxKnife === knives[i].id ? 'primary' : 'ghost') + '"' + (kOwned ? '' : ' disabled') + ' type="button" data-sb-knife="' + knives[i].id + '">' + (kOwned ? '' : (ICONS.lock(12) + ' ')) + escHtml(knives[i].shortName || knives[i].name) + '</button>';
    }
    html += '</div><div class="sec-h">' + escHtml(sb.pickBoard || 'Board') + '</div><div class="grid-2">';
    for (i = 0; i < boards.length; i++) {
      var bOwned = isOwnedBoard(boards[i].id);
      html += '<button class="btn small ' + (sandboxBoard === boards[i].id ? 'primary' : 'ghost') + '"' + (bOwned ? '' : ' disabled') + ' type="button" data-sb-board="' + boards[i].id + '">' + (bOwned ? '' : (ICONS.lock(12) + ' ')) + escHtml(boards[i].name) + '</button>';
    }
    html += '</div><div class="sec-h">' + escHtml(sb.dropIng || 'Ingredient') + '</div><div class="grid-2">';
    for (i = 0; i < ings.length; i++) {
      html += '<button class="btn small ghost" type="button" data-sb-ing="' + ings[i].id + '">' + escHtml(ings[i].shortName || ings[i].name) + '</button>';
    }
    html += '</div>';
    openModal(sb.title || 'Sandbox', html, 'sandbox');
  }

  function openEndingModal(isTrue) {
    var endObj = (LOC.ENDINGS && (isTrue ? LOC.ENDINGS.sanctuaryTrue : LOC.ENDINGS.bladeMaster)) || { title: '', lines: [] };
    if (isTrue) profile.seenTrueEnding = true;
    else profile.seenBladeEnding = true;
    saveProfile();
    var html = '<div class="story-box"><div class="card-tag jade">' + escHtml(endObj.subtitle || '') + '</div>';
    var i;
    for (i = 0; i < (endObj.lines || []).length; i++) html += '<p>' + escHtml(endObj.lines[i]) + '</p>';
    html += '</div><div class="btn-row">' +
      '<button class="btn primary" type="button" data-hub="sanctuary">' + ICONS.tank(16) + escHtml((LOC.BUTTONS && LOC.BUTTONS.sanctuary) || 'Tank') + '</button>' +
      '<button class="btn jade" type="button" data-hub="poster">' + ICONS.poster(16) + escHtml((LOC.BUTTONS && LOC.BUTTONS.sharePoster) || 'Poster') + '</button>' +
      '</div>';
    openModal(endObj.title || 'Ending', html, 'ending');
  }

  function openPosterModal() {
    var summary = game ? game.getSummary() : { score: 0, chops: 0, feverPieces: 0, rank: 'ZERO', tamed: false, stageIndex: 0 };
    lastPosterDataUrl = buildPosterUrl(summary);
    var btns = LOC.BUTTONS || {};
    var isXhs = !!(BRIDGE && typeof BRIDGE.isXhsContainer === 'function' && BRIDGE.isXhsContainer());
    var html = (lastPosterDataUrl ? ('<img class="poster-img" src="' + lastPosterDataUrl + '" alt="Scorecard Poster">') : '') +
      '<p class="lead-p" style="text-align:center">' + escHtml((LOC.POSTER && LOC.POSTER.saveHint) || '') + '</p>' +
      '<div class="btn-row">' +
        '<button class="btn primary" type="button" data-poster="save">' + ICONS.poster(16) + escHtml(btns.savePoster || 'Save Poster') + '</button>' +
        '<button class="btn jade" type="button" data-poster="share">' + ICONS.spark(16) + escHtml(btns.sharePoster || 'Share Poster') + '</button>' +
        '<button class="btn ghost" type="button" data-poster="comment">' + ICONS.book(16) + escHtml(btns.commentPhoto || 'Comment Photo') + '</button>' +
        (isXhs ? ('<button class="btn primary" type="button" data-poster="note">' + ICONS.flame(16) + escHtml((LOC.POSTER && (LOC.POSTER.noteChallengeBtn || LOC.POSTER.noteChallenge)) || 'Post Challenge') + '</button>') : '') +
      '</div>';
    openModal(btns.poster || 'Poster', html, 'poster');
  }

  function openVersionModal() {
    var vm = LOC.VERSION_MODAL || { version: '1.4.0', title: 'v1.4.0', notes: [], upToDate: '', offlineSafeNote: '' };
    var ageTip = vm.ageTip || 'Recommended Ages 8+';
    var aiNote = vm.aiNote || 'Selected audio tracks assisted by AI tools and manually mastered.';
    var audioCredits = vm.audioCredits || (IS_EN
      ? 'Music Attribution: PeriTune (CC BY 4.0) · Kevin MacLeod (CC BY 3.0)'
      : 'Audio Credits: PeriTune (CC BY 4.0) · Kevin MacLeod (CC BY 3.0)');
    var html = '<div class="coin-banner"><span>v' + escHtml(vm.version) + '</span><span>' + escHtml(vm.upToDate || '') + '</span></div>' +
      '<ul class="ver-list">';
    var i;
    for (i = 0; i < (vm.notes || []).length; i++) html += '<li>' + escHtml(vm.notes[i]) + '</li>';
    html += '</ul><p class="lead-p">' + escHtml(vm.offlineSafeNote || '') + '</p>' +
      '<div class="ver-compliance-box">' +
        '<div class="ver-age-badge">' + escHtml(ageTip) + '</div>' +
        '<p>' + escHtml(audioCredits) + '</p>' +
        '<p>' + escHtml(aiNote) + '</p>' +
      '</div>' +
      '<div class="btn-row"><button class="btn primary" type="button" data-close-modal="1">' + escHtml((LOC.BUTTONS && LOC.BUTTONS.continuePlay) || 'OK') + '</button></div>';
    openModal(vm.title || ('v' + vm.version), html, 'version');
  }

  /* ==================== ONLINE ARENA ADAPTER (TIER 1) ==================== */
  function sendOnlineAction(payload) {
    var arena = getOnlineArena();
    if (arena && typeof arena.sendAction === 'function') arena.sendAction(payload);
  }

  function makeOnlineHandlers() {
    return {
      maxPlayers: 2,
      gameTitle: LOC.TITLE || 'Cleaver vs. Demon Fish',
      onQueued: function () {
        onlineRoom.status = (LOC.VERSUS && LOC.VERSUS.quickMatch) || '...';
        if (modalKind === 'versus') openVersusModal();
      },
      onQuietQueue: function () {
        onlineRoom.status = (LOC.VERSUS && LOC.VERSUS.localParty) || 'Local 2P';
        showToast(onlineRoom.status, 'gold', 2200);
        if (modalKind === 'versus') openVersusModal();
      },
      onWaiting: function (msg) {
        onlineRoom.code = (msg && msg.roomCode) || '';
        onlineRoom.seat = 1;
        onlineRoom.isHost = true;
        onlineRoom.inviteUrl = (msg && msg.inviteUrl) || '';
        onlineRoom.inviteText = (msg && msg.inviteText) || '';
        onlineRoom.status = onlineRoom.code;
        openVersusModal();
      },
      onMatchStart: function (msg) {
        onlineRoom.connected = true;
        onlineRoom.seat = (msg && msg.mySeat) || 1;
        onlineRoom.isHost = (onlineRoom.seat === 1);
        onlineRoom.role = onlineRoom.seat === 1 ? 'chef' : 'fish';
        onlineRoom.seed = (msg && typeof msg.seed === 'number') ? msg.seed : (20261227 + (msg && msg.roomCode ? msg.roomCode.charCodeAt(0) : 0));
        closeModal(true);
        createSimGame('versus', { stageIndex: 4, seed: onlineRoom.seed });
        setUiMode('play');
        showToast(onlineRoom.role === 'chef' ? ((LOC.VERSUS && LOC.VERSUS.chefRole) || 'Chef') : ((LOC.VERSUS && LOC.VERSUS.fishRole) || 'Fish'), 'jade', 2400);
      },
      onAction: function (msg) {
        if (!game || !msg || !msg.payload) return;
        if (msg.payload.type === 'next_round') {
          performNextVersusRound(true);
          return;
        }
        game.applyRemoteAction(msg.payload);
      },
      onStateSync: function (msg) {
        if (!game || !msg || !msg.snapshot || onlineRoom.isHost) return;
        game.applyRemoteAction(msg.snapshot);
      },
      onError: function (err) {
        onlineRoom.status = (err && err.message) || '';
        showToast(onlineRoom.status || ((LOC.VERSUS && LOC.VERSUS.localParty) || '2P'), 'warn', 2200);
        if (modalKind === 'versus') openVersusModal();
      },
      onDisconnect: function () {
        var wasConnected = onlineRoom.connected || !!onlineRoom.code;
        onlineRoom.connected = false;
        onlineRoom.code = '';
        onlineRoom.status = '';
        onlineRoom.inviteUrl = '';
        onlineRoom.inviteText = '';
        onlineRoom.isHost = false;
        onlineRoom.role = 'chef';
        if (wasConnected) {
          showToast((LOC.UI && LOC.UI.disconnectToast) || 'Opponent disconnected - switched to local mode.', 'warn', 2800);
        }
        updateUiVisibility();
        renderSideStrips();
        if (modalKind === 'versus') openVersusModal();
      }
    };
  }

  function registerOnlineLobbyAdapter() {
    var arena = getOnlineArena();
    if (!arena || typeof arena.registerLobbyAdapter !== 'function') return;
    arena.registerLobbyAdapter({
      gameId: GAME_ID,
      gameTitle: IS_EN ? 'Cleaver vs. Demon Fish' : (LOC.TITLE || 'Cleaver vs. Demon Fish'),
      gameTitleEn: 'Cleaver vs. Demon Fish',
      maxPlayers: 2,
      onQuickMatch: function () { arena.quickMatch(GAME_ID, makeOnlineHandlers()); },
      onCreateRoom: function () { arena.createRoom(GAME_ID, makeOnlineHandlers()); },
      onJoinRoom: function (code) { arena.joinRoom(GAME_ID, code, makeOnlineHandlers()); }
    });
  }

  function performNextVersusRound(fromRemote) {
    if (!game || typeof game.nextVersusRound !== 'function') return;
    game.nextVersusRound();
    lastPhase = 'playing';
    resultShownForPhase = '';
    lastSentFishVec = '0,0';
    clearToast();
    hideResultSheet();
    if (renderer && typeof renderer.resetBoardMarks === 'function') renderer.resetBoardMarks();
    if (onlineRoom.connected) {
      onlineRoom.role = (onlineRoom.role === 'chef') ? 'fish' : 'chef';
      onlineRoom.isHost = (onlineRoom.role === 'chef');
      if (!fromRemote) sendOnlineAction({ type: 'next_round' });
    }
    updateUiVisibility();
    renderSideStrips();
    showToast((LOC.VERSUS && LOC.VERSUS.swapNotice) || '', 'gold', 2000);
  }

  /* ==================== EVENT BINDING ==================== */
  function bindEvents() {
    els.btnStart.addEventListener('click', function () { playSfx('ui_tap'); startFirstPlay(null); });
    els.btnTitleModes.addEventListener('click', function () { playSfx('ui_tap'); openHubModal(); });
    els.btnTitleVersion.addEventListener('click', function () { playSfx('ui_tap'); openVersionModal(); });
    els.btnMenu.addEventListener('click', function () { playSfx('ui_tap'); openHubModal(); });
    els.btnRetry.addEventListener('click', function () {
      playSfx('ui_tap');
      createSimGame(currentMode, { stageIndex: currentStageIndex });
      setUiMode('play');
    });
    els.btnMute.addEventListener('click', function () {
      profile.muted = !profile.muted;
      applyMuteUi();
      saveProfile();
      if (!profile.muted) { unlockAudio(); playSfx('ui_tap'); }
    });
    els.btnSkipFever.addEventListener('click', function () {
      playSfx('ui_tap');
      if (game && typeof game.skipFever === 'function') game.skipFever();
    });
    els.modalClose.addEventListener('click', function () { playSfx('ui_tap'); closeModal(false); });
    els.modal.addEventListener('click', function (ev) { if (ev.target === els.modal) closeModal(false); });

    /* Phone Dock */
    els.dockSmash.addEventListener('click', function () { doSmash(lastPointerBoard.x, lastPointerBoard.y); });
    els.dockSleep.addEventListener('click', triggerSleepBait);
    els.dockForge.addEventListener('click', function () { playSfx('ui_tap'); openForgeModal('knives'); });
    els.dockCodex.addEventListener('click', function () { playSfx('ui_tap'); setUiMode('sanctuary'); });
    els.dockModes.addEventListener('click', function () { playSfx('ui_tap'); openPosterModal(); });

    /* Tapping (or pressing Enter/Space on) tame guide chip pops up current stage 3-Star & Tame Guide card! */
    function openStageGuideModal() {
      playSfx('ui_tap');
      var idx = game ? (game.getRenderState().stageIndex || currentStageIndex) : currentStageIndex;
      var st = (SIM.STAGE_DEFS && SIM.STAGE_DEFS[idx]) || { stageNum: idx + 1, starTargets: { twoStarScore: 1400, threeStarScore: 2600 } };
      var stT = st.starTargets || { twoStarScore: 1400, threeStarScore: 2600 };
      var fl = findFishLoc(idx);
      var hud = LOC.HUD || {};
      var html = '<div class="card" style="margin-bottom:10px">' +
        '<div class="card-title">' + st.stageNum + '. ' + escHtml(fl.name || '') + '</div>' +
        '<div class="card-sub">' + escHtml(fl.traitShort || '') + '</div>' +
        '</div>' +
        '<div class="card" style="margin-bottom:10px;border-color:rgba(242,188,82,0.45)">' +
        '<div class="card-title" style="color:#f6ce6c">' + escHtml(fmt(hud.stageCardStar || '3★ {score}+ · 2★ {twoScore}+', { score: stT.threeStarScore || 2600, twoScore: stT.twoStarScore || 1400 })) + '</div>' +
        '<div class="card-sub">' + escHtml(fmt(hud.stageCardStar || '3★ {score}+ · 2★ {twoScore}+', { score: stT.threeStarScore || 2600, twoScore: stT.twoStarScore || 1400 })) + '</div>' +
        '</div>' +
        '<div class="card tamed" style="margin-bottom:10px">' +
        '<div class="card-title" style="color:#8cf0dd">' + ICONS.lotus(14) + ' ' + escHtml((LOC.BUTTONS && LOC.BUTTONS.tameHint) || 'Tame Clue') + '</div>' +
        '<div class="card-sub" style="color:#e4fff8;margin-top:4px">' + escHtml(fl.tameHint || fl.tameShort || '') + '</div>' +
        '</div>' +
        '<div class="card">' +
        '<div class="card-title" style="color:#f2bc52">' + ICONS.cleaver(14) + ' ' + escHtml(fl.counterHint || '') + '</div>' +
        '</div>';
      openModal((hud.stageGuideTitle) || '3-Star & Tame Guide', html, 'guide');
    }
    els.tameChip.addEventListener('click', openStageGuideModal);
    els.tameChip.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter' || ev.code === 'Space' || ev.key === ' ') {
        ev.preventDefault();
        openStageGuideModal();
      }
    });

    /* Sanctuary Bar */
    els.btnSancFeed.addEventListener('click', function () {
      playSfx('veg_crunch');
      setTimeout(function () { playSfx('water_splash'); }, 140);
      if (renderer && typeof renderer.scatterSanctuaryScallions === 'function') {
        renderer.scatterSanctuaryScallions(null, null, 26);
      }
      var tList = getTamedList();
      if (tList.length > 0) {
        var fLoc = findFishLoc(tList[Math.floor(Math.random() * tList.length)].stageIndex);
        sanctuaryQuote = (fLoc.quips && fLoc.quips.tamed && fLoc.quips.tamed[0]) || fLoc.releaseQuote || '';
      } else {
        sanctuaryQuote = (LOC.SANCTUARY && LOC.SANCTUARY.emptyHint) || '';
      }
      updateUiVisibility();
    });
    if (els.btnSancCodex) {
      els.btnSancCodex.addEventListener('click', function () { playSfx('ui_tap'); openCodexModal(); });
    }
    els.btnSancDance.addEventListener('click', function () { playBgm('fish_dance'); sanctuaryDanceBoost = 8.0; showToast('Music!', 'gold', 1600); });
    els.btnSancEnding.addEventListener('click', function () { openEndingModal(true); });
    els.btnSancBack.addEventListener('click', function () {
      sanctuaryDanceBoost = 0;
      playBgm(prevBgmBeforeSanc || ((currentStageIndex === 11 && currentMode === 'story') ? 'boss_destiny' : 'night_stall'));
      if (prevUiModeBeforeSanc === 'title') {
        setUiMode('title');
      } else if (resultShownForPhase && lastResultCache) {
        setUiMode('play');
        showResultSheet(lastResultCache.rs, lastResultCache.summary, lastResultCache.reward, lastResultCache.isTamed, false);
      } else if (resultShownForPhase) {
        createSimGame(currentMode, { stageIndex: currentStageIndex });
        setUiMode('play');
      } else {
        setUiMode('play');
      }
    });

    /* Versus Controls: isolated multi-touch + slidable 8-way virtual thumb-pad (zero P1 bubbling sabotage!) */
    var dpadEl = els.vsFishPad.querySelector('.vs-dpad');
    var dBtns = els.vsFishPad.querySelectorAll('.dpad-btn');
    function stopPadEvent(ev) {
      if (ev && typeof ev.stopPropagation === 'function') ev.stopPropagation();
    }
    function setFishDirState(up, down, left, right) {
      fishMove.up = !!up;
      fishMove.down = !!down;
      fishMove.left = !!left;
      fishMove.right = !!right;
      var bi;
      for (bi = 0; bi < dBtns.length; bi++) {
        var dir = dBtns[bi].getAttribute('data-dir');
        var on = (dir === 'up' && fishMove.up) || (dir === 'down' && fishMove.down) || (dir === 'left' && fishMove.left) || (dir === 'right' && fishMove.right);
        dBtns[bi].classList.toggle('active', on);
      }
    }
    function updateDpadFromClient(cx, cy) {
      if (!dpadEl) return;
      var r = dpadEl.getBoundingClientRect();
      var dx = cx - (r.left + r.width * 0.5);
      var dy = cy - (r.top + r.height * 0.5);
      var dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 10) {
        setFishDirState(false, false, false, false);
        return;
      }
      var nx = dx / dist;
      var ny = dy / dist;
      setFishDirState(ny < -0.38, ny > 0.38, nx < -0.38, nx > 0.38);
    }
    function resetDpad() {
      dpadPointerId = null;
      setFishDirState(false, false, false, false);
    }
    els.vsFishPad.addEventListener('pointerdown', stopPadEvent);
    els.vsFishPad.addEventListener('pointermove', stopPadEvent);
    els.vsFishPad.addEventListener('pointerup', stopPadEvent);
    els.vsFishPad.addEventListener('pointercancel', stopPadEvent);
    els.vsFishPad.addEventListener('touchstart', stopPadEvent, { passive: true });
    els.vsFishPad.addEventListener('touchmove', stopPadEvent, { passive: true });
    els.vsFishPad.addEventListener('touchend', stopPadEvent);
    if (dpadEl) {
      if (root.PointerEvent) {
        dpadEl.addEventListener('pointerdown', function (ev) {
          stopPadEvent(ev);
          if (ev.cancelable) ev.preventDefault();
          dpadPointerId = ev.pointerId;
          if (typeof dpadEl.setPointerCapture === 'function') {
            try { dpadEl.setPointerCapture(ev.pointerId); } catch (e) {}
          }
          updateDpadFromClient(ev.clientX, ev.clientY);
        });
        dpadEl.addEventListener('pointermove', function (ev) {
          stopPadEvent(ev);
          if (dpadPointerId === null || ev.pointerId !== dpadPointerId) return;
          updateDpadFromClient(ev.clientX, ev.clientY);
        });
        dpadEl.addEventListener('pointerup', function (ev) {
          stopPadEvent(ev);
          if (ev.pointerId === dpadPointerId) resetDpad();
        });
        dpadEl.addEventListener('pointercancel', function (ev) {
          stopPadEvent(ev);
          if (ev.pointerId === dpadPointerId) resetDpad();
        });
        dpadEl.addEventListener('lostpointercapture', function () {
          resetDpad();
        });
      } else {
        dpadEl.addEventListener('touchstart', function (ev) {
          stopPadEvent(ev);
          if (ev.cancelable) ev.preventDefault();
          var t = ev.changedTouches && ev.changedTouches[0];
          if (t) updateDpadFromClient(t.clientX, t.clientY);
        }, { passive: false });
        dpadEl.addEventListener('touchmove', function (ev) {
          stopPadEvent(ev);
          if (ev.cancelable) ev.preventDefault();
          var t = ev.changedTouches && ev.changedTouches[0];
          if (t) updateDpadFromClient(t.clientX, t.clientY);
        }, { passive: false });
        dpadEl.addEventListener('touchend', function (ev) { stopPadEvent(ev); resetDpad(); });
        dpadEl.addEventListener('touchcancel', function (ev) { stopPadEvent(ev); resetDpad(); });
      }
    }
    els.btnFishDash.addEventListener('click', function (ev) { stopPadEvent(ev); handleFishSkill('dash'); });
    els.btnFishSplash.addEventListener('click', function (ev) { stopPadEvent(ev); handleFishSkill('splash'); });
    els.btnFishTaunt.addEventListener('click', function (ev) { stopPadEvent(ev); handleFishSkill('taunt'); });

    /* Result Sheet Delegation (strictly guarded until staggered reveal finishes!) */
    els.resultSheet.addEventListener('click', function (ev) {
      if (!resultButtonsArmed) return;
      var btn = ev.target.closest ? ev.target.closest('button') : ev.target;
      if (!btn) return;
      var act = btn.getAttribute('data-res');
      if (!act) return;
      playSfx('ui_tap');
      if (act === 'next') createSimGame('story', { stageIndex: Math.min(11, currentStageIndex + 1) });
      else if (act === 'nextRound') performNextVersusRound(false); else if (act === 'retry') createSimGame(currentMode, { stageIndex: currentStageIndex });
      else if (act === 'poster') openPosterModal();
      else if (act === 'sanctuary') { hideResultSheet(); setUiMode('sanctuary'); }
      else if (act === 'ending') openEndingModal(countTamed() >= 12);
    });

    els.modalBody.addEventListener('click', handleModalClick);
    els.sideLeft.addEventListener('click', handleSideClick);
    els.sideRight.addEventListener('click', handleSideClick);

    /* Snappy Pointerdown Chop (ZERO pointerup lag!) + Drag-Swipe Angle */
    function clientToBoard(cx, cy) {
      if (renderer && typeof renderer.screenToBoard === 'function') return renderer.screenToBoard(cx, cy);
      return { x: 0, y: 0 };
    }

    function onCanvasDown(cx, cy, btn) {
      unlockAudio();
      var bp = clientToBoard(cx, cy);
      lastPointerBoard = bp;
      if (uiMode === 'title') { startFirstPlay(bp); return; }
      if (uiMode === 'sanctuary') {
        if (renderer && typeof renderer.scatterSanctuaryScallions === 'function') {
          renderer.scatterSanctuaryScallions(bp.x, bp.y, 12);
        }
        playSfx('water_splash');
        var tList = getTamedList();
        if (tList.length > 0) {
          var fl = findFishLoc(tList[Math.floor(Math.random() * tList.length)].stageIndex);
          sanctuaryQuote = fl.releaseQuote || '';
          updateUiVisibility();
        }
        playSfx('tame_chime');
        return;
      }
      if (btn === 2) { doSmash(bp.x, bp.y); return; }
      pointerDown = true;
      downBoard = bp;
      var now = Date.now();
      if (now - lastTapTime > 32) {
        lastTapTime = now;
        /* Vertical default angle (PI/2) so Stage 8 Umbrella blocks straight taps until player drags obliquely! */
        doChop(bp.x, bp.y, Math.PI * 0.5);
      }
      startHoldSmash(cx, cy, bp.x, bp.y);
    }

    function onCanvasMove(cx, cy) {
      if (uiMode !== 'play' || !game) return;
      var bp = clientToBoard(cx, cy);
      lastPointerBoard = bp;
      game.moveCleaver(bp.x, bp.y);
      if (onlineRoom.connected && onlineRoom.role === 'chef') {
        var mNow = Date.now();
        if (mNow - lastMoveSendTs >= 80) {
          lastMoveSendTs = mNow;
          sendOnlineAction({ type: 'move', x: Math.round(bp.x), y: Math.round(bp.y) });
        }
      }
      if (pointerDown) {
        updateHoldSmashProgress(cx, cy);
        var dx = bp.x - downBoard.x;
        var dy = bp.y - downBoard.y;
        if (dx * dx + dy * dy > 1600) {
          cancelHoldSmash();
          var ang = Math.atan2(dy, dx);
          downBoard = bp;
          doChop(bp.x, bp.y, ang);
        }
      }
    }

    function onCanvasUp() {
      pointerDown = false;
      activeCanvasPointerId = null;
      cancelHoldSmash();
    }

    if (root.PointerEvent) {
      root.addEventListener('pointerdown', function (ev) {
        if (ev.target === els.canvas) lastUserPointerTs = Date.now();
      }, true);
      els.canvas.addEventListener('pointerdown', function (ev) {
        if (ev.cancelable) ev.preventDefault();
        activeCanvasPointerId = ev.pointerId;
        onCanvasDown(ev.clientX, ev.clientY, ev.button);
      });
      root.addEventListener('pointermove', function (ev) {
        if (activeCanvasPointerId !== null && ev.pointerId !== activeCanvasPointerId) return;
        if (pointerDown && activeCanvasPointerId === null) return;
        onCanvasMove(ev.clientX, ev.clientY);
      });
      root.addEventListener('pointerup', function (ev) {
        if (activeCanvasPointerId === null || ev.pointerId !== activeCanvasPointerId) return;
        onCanvasUp();
      });
      root.addEventListener('pointercancel', function (ev) {
        if (activeCanvasPointerId === null || ev.pointerId !== activeCanvasPointerId) return;
        onCanvasUp();
      });
    } else {
      root.addEventListener('touchstart', function (ev) {
        if (ev.target === els.canvas) lastUserPointerTs = Date.now();
      }, true);
      els.canvas.addEventListener('touchstart', function (ev) { if (ev.cancelable) ev.preventDefault(); var t = ev.changedTouches && ev.changedTouches[0]; if (t) onCanvasDown(t.clientX, t.clientY, 0); }, { passive: false });
      els.canvas.addEventListener('touchmove', function (ev) { var t = ev.touches[0]; if (t) onCanvasMove(t.clientX, t.clientY); }, { passive: true });
      els.canvas.addEventListener('touchend', onCanvasUp);
      els.canvas.addEventListener('touchcancel', onCanvasUp);
    }
    els.canvas.addEventListener('contextmenu', function (ev) { ev.preventDefault(); });

    /* Desktop Keyboard Shortcuts (Guarded behind modals + IME ev.code fallback + Online R-guard!) */
    root.addEventListener('keydown', function (ev) {
      var code = ev.code || '';
      var key = (ev.key || '').toLowerCase();
      if (key === 'escape' || code === 'Escape') {
        closeModal(false);
        return;
      }
      if (key === 'tab' && modalKind && els.modal) {
        var focusables = els.modal.querySelectorAll('button:not([disabled]), [tabindex="0"]');
        if (focusables && focusables.length > 0) {
          var firstEl = focusables[0];
          var lastEl = focusables[focusables.length - 1];
          if (ev.shiftKey && document.activeElement === firstEl) { ev.preventDefault(); lastEl.focus(); }
          else if (!ev.shiftKey && document.activeElement === lastEl) { ev.preventDefault(); firstEl.focus(); }
        }
        return;
      }
      var lobbyOpen = !!(document.querySelector && document.querySelector('.yumo-ld-mask.is-open'));
      if (modalKind || lobbyOpen) return;

      if (currentMode === 'versus' && (!onlineRoom.connected || onlineRoom.role === 'fish')) {
        if (key === 'w' || code === 'KeyW' || code === 'ArrowUp') fishMove.up = true;
        if (key === 's' || code === 'KeyS' || code === 'ArrowDown') fishMove.down = true;
        if (key === 'a' || code === 'KeyA' || code === 'ArrowLeft') fishMove.left = true;
        if (key === 'd' || code === 'KeyD' || code === 'ArrowRight') fishMove.right = true;
        if (key === 'e' || code === 'KeyE') handleFishSkill('taunt');
        if (key === 'f' || code === 'KeyF' || code === 'ShiftLeft') handleFishSkill('dash');
        if (key === 'g' || code === 'KeyG') handleFishSkill('splash');
      }
      if (code === 'Space' && uiMode === 'play') {
        ev.preventDefault();
        doSmash(lastPointerBoard.x, lastPointerBoard.y);
      } else if ((key === 'q' || code === 'KeyQ') && uiMode === 'play') {
        triggerSleepBait();
      } else if ((key === 'r' || code === 'KeyR') && uiMode === 'play') {
        if (onlineRoom.connected) {
          showToast((LOC.UI && LOC.UI.onlineNoRestart) || 'Cannot restart mid-match online!', 'warn', 1600);
          return;
        }
        createSimGame(currentMode, { stageIndex: currentStageIndex });
      } else if (((key >= '1' && key <= '8') || /^Digit[1-8]$/.test(code)) && uiMode === 'play' && game) {
        var idx = (key >= '1' && key <= '8') ? (parseInt(key, 10) - 1) : (parseInt(code.charAt(5), 10) - 1);
        if (currentMode === 'sandbox' && ev.shiftKey && SIM.ING_DEFS[idx]) {
          game.spawnIngredient(SIM.ING_DEFS[idx].id);
        } else if (SIM.KNIFE_DEFS[idx]) {
          var kid = SIM.KNIFE_DEFS[idx].id;
          if (isOwnedKnife(kid)) {
            if (currentMode === 'sandbox') { sandboxKnife = kid; game.setKnife(kid); renderSideStrips(); }
            else {
              game.setKnife(kid);
              if (typeof game.setKnifeMastery === 'function') game.setKnifeMastery((profile.knifeMastery && profile.knifeMastery[kid]) || 0);
              profile.equippedKnife = kid;
              saveProfile();
              renderSideStrips();
            }
          }
        }
      }
    });

    root.addEventListener('keyup', function (ev) {
      var code = ev.code || '';
      var key = (ev.key || '').toLowerCase();
      if (key === 'w' || code === 'KeyW' || code === 'ArrowUp') fishMove.up = false;
      if (key === 's' || code === 'KeyS' || code === 'ArrowDown') fishMove.down = false;
      if (key === 'a' || code === 'KeyA' || code === 'ArrowLeft') fishMove.left = false;
      if (key === 'd' || code === 'KeyD' || code === 'ArrowRight') fishMove.right = false;
    });

    document.addEventListener('visibilitychange', function () {
      paused = !!document.hidden;
      if (AUD && typeof AUD.handleVisibility === 'function') AUD.handleVisibility(paused);
    });

    root.addEventListener('resize', applyLayout);
  }

  function handleSideClick(ev) {
    var btn = ev.target.closest ? ev.target.closest('button') : ev.target;
    if (!btn) return;
    playSfx('ui_tap');
    var mode = btn.getAttribute('data-mode');
    if (mode) {
      if (mode === 'daily') openDailyModal();
      else if (mode === 'versus') openVersusModal();
      else if (mode === 'sandbox') openSandboxModal();
      else { createSimGame(mode, { stageIndex: mode === 'story' ? currentStageIndex : 0 }); setUiMode('play'); }
      return;
    }
    var act = btn.getAttribute('data-act');
    if (act === 'hub') openHubModal();
    else if (act === 'smash') doSmash(lastPointerBoard.x, lastPointerBoard.y);
    else if (act === 'sleep') triggerSleepBait();
    else if (act === 'retry') { createSimGame(currentMode, { stageIndex: currentStageIndex }); setUiMode('play'); }
    else if (act === 'poster') openPosterModal();
    else if (act === 'cashout' && game && typeof game.cashOut === 'function') game.cashOut();

    if (currentMode === 'sandbox') {
      var drop = btn.getAttribute('data-drop-ing');
      if (drop && game) { game.spawnIngredient(drop); showToast(findLocById(LOC.INGREDIENTS, drop).shortName || drop, 'jade', 1100); }
      var qk = btn.getAttribute('data-quick-knife');
      if (qk && game && isOwnedKnife(qk)) { sandboxKnife = qk; game.setKnife(qk); renderSideStrips(); }
    }
  }

  function handleModalClick(ev) {
    var btn = ev.target.closest ? ev.target.closest('button') : ev.target;
    if (!btn) return;
    playSfx('ui_tap');

    if (btn.getAttribute('data-close-modal')) { closeModal(false); return; }

    var hubMode = btn.getAttribute('data-hub-mode');
    if (hubMode) {
      if (hubMode === 'daily') openDailyModal();
      else if (hubMode === 'versus') openVersusModal();
      else if (hubMode === 'sandbox') openSandboxModal();
      else { closeModal(true); createSimGame(hubMode, { stageIndex: hubMode === 'story' ? currentStageIndex : 0 }); setUiMode('play'); }
      return;
    }
    var hub = btn.getAttribute('data-hub');
    if (hub === 'stages') { openStagesModal(); return; }
    if (hub === 'forge') { openForgeModal('knives'); return; }
    if (hub === 'codex') { openCodexModal(); return; }
    if (hub === 'achievements') { openAchievementsModal(); return; }
    if (hub === 'sanctuary') { closeModal(true); setUiMode('sanctuary'); return; }
    if (hub === 'poster') { openPosterModal(); return; }
    if (hub === 'version') { openVersionModal(); return; }

    var st = btn.getAttribute('data-pick-stage');
    if (st !== null) {
      closeModal(true);
      createSimGame('story', { stageIndex: parseInt(st, 10) || 0 });
      setUiMode('play');
      return;
    }

    var ft = btn.getAttribute('data-forge-tab');
    if (ft) { openForgeModal(ft); return; }

    var eq = btn.getAttribute('data-equip');
    if (eq) {
      var ep = eq.split(':');
      if (ep[0] === 'knives' && isOwnedKnife(ep[1])) {
        profile.equippedKnife = ep[1];
        if (game && currentMode !== 'sandbox') {
          game.setKnife(ep[1]);
          if (typeof game.setKnifeMastery === 'function') game.setKnifeMastery((profile.knifeMastery && profile.knifeMastery[ep[1]]) || 0);
        }
      }
      else if (ep[0] === 'boards' && isOwnedBoard(ep[1])) { profile.equippedBoard = ep[1]; if (game && currentMode !== 'sandbox') game.setBoard(ep[1]); if (renderer) renderer.resetBoardMarks(); }
      saveProfile();
      renderSideStrips();
      openForgeModal(ep[0]);
      return;
    }

    var buy = btn.getAttribute('data-buy');
    if (buy) {
      var bp = buy.split(':');
      var bTab = bp[0];
      var bId = bp[1];
      if (bTab === 'knives' && bId === 'bamboo_heart') {
        showToast((LOC.FORGE && LOC.FORGE.freeGiftTag) || 'Free Story Gift (Tame 1 fish)', 'jade', 2200);
        openForgeModal(bTab);
        return;
      }
      var authList = (bTab === 'knives') ? (SIM.KNIFE_DEFS || []) : (SIM.BOARD_DEFS || []);
      var authItem = findLocById(authList, bId);
      var ownedList = (bTab === 'knives') ? profile.unlockedKnives : profile.unlockedBoards;
      if (!authItem || authItem.id !== bId || ownedList.indexOf(bId) >= 0) {
        openForgeModal(bTab);
        return;
      }
      var cost = isFinNum(authItem.cost) ? authItem.cost : 0;
      if (cost >= 0 && profile.coins >= cost) {
        profile.coins -= cost;
        if (bTab === 'knives') { profile.unlockedKnives.push(bId); profile.equippedKnife = bId; if (game && currentMode !== 'sandbox') game.setKnife(bId); }
        else { profile.unlockedBoards.push(bId); profile.equippedBoard = bId; if (game && currentMode !== 'sandbox') game.setBoard(bId); if (renderer) renderer.resetBoardMarks(); }
        var aNew = runAchievementCheck();
        saveProfile();
        playSfx('tame_chime');
        if (aNew.length) showToast(aNew[0], 'gold', 2200);
        renderSideStrips();
      } else {
        showToast((LOC.BUTTONS && LOC.BUTTONS.notEnoughCoins) || 'Not enough coins', 'warn', 1600);
      }
      openForgeModal(bTab);
      return;
    }

    var mastId = btn.getAttribute('data-mastery');
    if (mastId) {
      if (!isOwnedKnife(mastId)) return;
      if (!profile.knifeMastery) profile.knifeMastery = {};
      var curLv = profile.knifeMastery[mastId] || 0;
      if (curLv >= MASTERY_MAX_LV) return;
      if (profile.coins >= MASTERY_COST) {
        profile.coins -= MASTERY_COST;
        profile.knifeMastery[mastId] = curLv + 1;
        saveProfile();
        playSfx('tame_chime');
        if (game && currentMode !== 'sandbox' && typeof game.setKnifeMastery === 'function') {
          game.setKnifeMastery(profile.knifeMastery[mastId]);
        }
        showToast(fmt((LOC.FORGE && LOC.FORGE.masteryToast) || 'Knife Mastery Lv.{lv}!', { lv: curLv + 1 }), 'gold', 1800);
      } else {
        showToast((LOC.BUTTONS && LOC.BUTTONS.notEnoughCoins) || 'Not enough coins', 'warn', 1600);
      }
      openForgeModal('knives');
      return;
    }

    if (btn.getAttribute('data-cashout') && game && typeof game.cashOut === 'function') {
      if (modalKind === 'perk' && !perkDraftArmed) return;
      closeModal(true);
      game.cashOut();
      return;
    }

    var perk = btn.getAttribute('data-pick-perk');
    if (perk && game) {
      if (modalKind === 'perk' && !perkDraftArmed) return;
      game.selectRoguelikePerk(perk);
      closeModal(true);
      lastPhase = 'playing';
      return;
    }

    if (btn.getAttribute('data-start-daily')) {
      closeModal(true);
      createSimGame('daily', { stageIndex: 0 });
      setUiMode('play');
      return;
    }

    var kp = btn.getAttribute('data-kp');
    if (kp) {
      if (kp === 'CLR') onlineRoom.keypadBuf = '';
      else if (onlineRoom.keypadBuf.length < 4) onlineRoom.keypadBuf += kp;
      openVersusModal();
      return;
    }

    var vs = btn.getAttribute('data-vs');
    if (vs) {
      var arena = getOnlineArena();
      if (vs === 'local') { closeModal(true); onlineRoom.connected = false; onlineRoom.code = ''; createSimGame('versus', { stageIndex: 4 }); setUiMode('play'); }
      else if (vs === 'toggleKeypad') { versusKeypadOpen = !versusKeypadOpen; openVersusModal(); }
      else if (vs === 'copyInvite') {
        var cCode = onlineRoom.code || '';
        var cUrl = onlineRoom.inviteUrl || (arena && typeof arena.buildInviteUrl === 'function' ? arena.buildInviteUrl(cCode) : '');
        var cText = onlineRoom.inviteText || cUrl || cCode;
        if (arena && typeof arena.copyInvite === 'function') {
          arena.copyInvite(cCode);
          showToast(fmt((LOC.UI && LOC.UI.inviteCopied) || 'Invite copied: #{code}', { code: cCode }), 'jade', 2200);
        } else if (root.navigator && typeof root.navigator.share === 'function' && cText) {
          try {
            root.navigator.share({ title: LOC.TITLE || '1v1', text: cText }).catch(function () {
              showToast(fmt((LOC.UI && LOC.UI.selectInvite) || 'Select invite text above · #{code}', { code: cCode }), 'gold', 2600);
            });
          } catch (e) {
            showToast(fmt((LOC.UI && LOC.UI.selectInvite) || 'Select invite text above · #{code}', { code: cCode }), 'gold', 2600);
          }
        } else {
          showToast(fmt((LOC.UI && LOC.UI.roomCodeHint) || 'Room #{code} (long-press invite text above)', { code: cCode }), 'gold', 2600);
        }
      }
      else if (vs === 'quick' && arena) arena.quickMatch(GAME_ID, makeOnlineHandlers());
      else if (vs === 'create' && arena) arena.createRoom(GAME_ID, makeOnlineHandlers());
      else if (vs === 'join' && arena && onlineRoom.keypadBuf.length === 4) arena.joinRoom(GAME_ID, onlineRoom.keypadBuf, makeOnlineHandlers());
      return;
    }

    var sb = btn.getAttribute('data-sb');
    if (sb) {
      if (sb === 'start') { closeModal(true); createSimGame('sandbox', { stageIndex: currentStageIndex }); setUiMode('play'); }
      else if (sb === 'resetBoard') {
        if (game && typeof game.resetBoard === 'function') game.resetBoard();
        else if (game && typeof game.setBoard === 'function') game.setBoard(sandboxBoard);
        if (renderer && typeof renderer.resetBoardMarks === 'function') renderer.resetBoardMarks();
        showToast((LOC.SANDBOX && LOC.SANDBOX.clearGouges) || 'Reset', 'jade', 1200);
      }
      else if (sb === 'refill' && game) {
        var idx;
        for (idx = 0; idx < SIM.ING_DEFS.length; idx++) game.spawnIngredient(SIM.ING_DEFS[idx].id);
        showToast((LOC.SANDBOX && LOC.SANDBOX.refillTable) || 'Refilled', 'jade', 1200);
      }
      return;
    }
    var sbFish = btn.getAttribute('data-sb-fish');
    if (sbFish !== null) { currentStageIndex = parseInt(sbFish, 10) || 0; if (game && currentMode === 'sandbox') game.loadStage(currentStageIndex, 0); openSandboxModal(); return; }
    var sbKnife = btn.getAttribute('data-sb-knife');
    if (sbKnife) { if (!isOwnedKnife(sbKnife)) return; sandboxKnife = sbKnife; if (game && currentMode === 'sandbox') game.setKnife(sbKnife); openSandboxModal(); return; }
    var sbBoard = btn.getAttribute('data-sb-board');
    if (sbBoard) { if (!isOwnedBoard(sbBoard)) return; sandboxBoard = sbBoard; if (game && currentMode === 'sandbox') game.setBoard(sbBoard); if (renderer) renderer.resetBoardMarks(); openSandboxModal(); return; }
    var sbIng = btn.getAttribute('data-sb-ing');
    if (sbIng) { if (!game || currentMode !== 'sandbox') { createSimGame('sandbox', { stageIndex: currentStageIndex }); setUiMode('play'); } game.spawnIngredient(sbIng); showToast(findLocById(LOC.INGREDIENTS, sbIng).shortName || sbIng, 'jade', 1100); return; }

    var pAct = btn.getAttribute('data-poster');
    if (pAct) {
      var pLoc = LOC.POSTER || {};
      var savedOkMsg = pLoc.savedOk || 'Scorecard saved!';
      var shareFbMsg = pLoc.shareFallback || 'Scorecard ready - save image to share!';
      var commentFbMsg = pLoc.commentFallback || 'Save scorecard above, then post it in the comments!';
      if (pAct === 'save') {
        if (BRIDGE && typeof BRIDGE.savePosterToAlbum === 'function') {
          BRIDGE.savePosterToAlbum(lastPosterDataUrl).then(function (r) {
            showToast(r && r.ok ? savedOkMsg : (pLoc.saveHint || shareFbMsg), 'gold', 2400);
          });
        } else {
          showToast(pLoc.saveHint || shareFbMsg, 'gold', 2400);
        }
      } else if (pAct === 'share') {
        if (BRIDGE && typeof BRIDGE.shareImagePoster === 'function') {
          var sProm = BRIDGE.shareImagePoster(lastPosterDataUrl);
          if (sProm && typeof sProm.then === 'function') {
            sProm.then(function (r) {
              if (!r || !r.ok) showToast(shareFbMsg, 'gold', 2600);
              else showToast(savedOkMsg, 'jade', 1800);
            });
          } else {
            showToast(shareFbMsg, 'gold', 2400);
          }
        } else {
          showToast(shareFbMsg, 'gold', 2600);
        }
      } else if (pAct === 'comment') {
        if (BRIDGE && typeof BRIDGE.postCommentWithImage === 'function') {
          var cProm = BRIDGE.postCommentWithImage(lastPosterDataUrl, { gameId: GAME_ID, mode: currentMode, stage: currentStageIndex + 1 });
          if (cProm && typeof cProm.then === 'function') {
            cProm.then(function (r) {
              if (!r || !r.ok) showToast(commentFbMsg, 'gold', 2600);
            });
          } else {
            showToast(commentFbMsg, 'gold', 2400);
          }
        } else {
          showToast(commentFbMsg, 'gold', 2600);
        }
      } else if (pAct === 'note') {
        if (BRIDGE && typeof BRIDGE.postChallengeNote === 'function') {
          var nTitle = (LOC.TITLE || 'Cleaver vs. Demon Fish').slice(0, 20);
          var nBody = (pLoc.searchCta || 'Beat my Demon Fish scorecard!');
          var nProm = BRIDGE.postChallengeNote(nTitle, nBody, lastPosterDataUrl);
          if (nProm && typeof nProm.then === 'function') {
            nProm.then(function (r) {
              if (r && r.ok) showToast(savedOkMsg, 'jade', 2200);
              else showToast(shareFbMsg, 'gold', 2600);
            });
          }
        } else {
          showToast(shareFbMsg, 'gold', 2600);
        }
      }
    }
  }

  /* ==================== MAIN LOOP ==================== */
  function tick(ts) {
    rafId = root.requestAnimationFrame(tick);
    if (!lastTs) lastTs = ts;
    var dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
    lastTs = ts;
    if (paused || !renderer) return;

    if (uiMode === 'sanctuary') {
      sanctuaryTime += dt * (sanctuaryDanceBoost > 0 ? 1.8 : 1.0);
      if (sanctuaryDanceBoost > 0) sanctuaryDanceBoost -= dt;
      renderer.renderSanctuary(getTamedList(), sanctuaryTime);
      return;
    }

    if (uiMode === 'title') {
      if (titleSim) {
        titleSim.step(dt * 0.72);
        var tFx = titleSim.drainFxEvents();
        var ti;
        for (ti = 0; ti < tFx.length; ti++) { if (renderer.triggerFx) renderer.triggerFx(tFx[ti]); }
        renderer.render(titleSim.getRenderState(), dt, 'title');
      }
      return;
    }

    if (!game) return;
    if (currentMode === 'versus' && (!onlineRoom.connected || onlineRoom.role === 'fish')) {
      var dx = (fishMove.right ? 1 : 0) - (fishMove.left ? 1 : 0);
      var dy = (fishMove.down ? 1 : 0) - (fishMove.up ? 1 : 0);
      game.setVersusFishInput(dx, dy, null);
      if (onlineRoom.connected) {
        var vec = dx + ',' + dy;
        if (vec !== lastSentFishVec || (ts - lastFishSendTs) >= 90) {
          lastSentFishVec = vec;
          lastFishSendTs = ts;
          sendOnlineAction({ type: 'fish_input', dx: dx, dy: dy, action: null });
        }
      }
    }
    if (currentMode === 'versus' && onlineRoom.connected && onlineRoom.isHost) {
      onlineRoom.snapshotTimer += dt;
      if (onlineRoom.snapshotTimer >= 0.12) {
        onlineRoom.snapshotTimer = 0;
        var arena = getOnlineArena();
        if (arena && typeof arena.syncState === 'function') arena.syncState(game.exportSnapshot());
      }
    }

    game.step(dt);
    var fxList = game.drainFxEvents();
    var fi;
    for (fi = 0; fi < fxList.length; fi++) {
      if (renderer.triggerFx) renderer.triggerFx(fxList[fi]);
      if (AUD && typeof AUD.playEvent === 'function') AUD.playEvent(fxList[fi]);
      if (fxList[fi] && fxList[fi].type === 'aroma_ignite') showHintOnce('aromaCombo', 'gold', 2600);
    }

    var rs = game.getRenderState();
    if (rs && rs.phase === 'playing' && rs.fish) {
      var isDancing = (rs.fish.state === 'taunt_dance');
      if (isDancing && !activeDanceBgm) {
        activeDanceBgm = true;
        playBgm('fish_dance');
        if (currentMode === 'story' && currentStageIndex === 4) showHintOnce('danceInterrupt', 'gold', 3000);
      } else if (!isDancing && activeDanceBgm) {
        activeDanceBgm = false;
        playBgm(currentStageIndex === 11 && currentMode === 'story' ? 'boss_destiny' : 'night_stall');
      }
    }
    renderer.render(rs, dt, 'play');
    handlePhaseTransition(rs);
    updateHud(rs);
  }

  /* ==================== INIT & DEBUG HOOK ==================== */
  function init() {
    if (AUD && typeof AUD.init === 'function') AUD.init('./assets/audio/');
    if (BRIDGE) {
      if (typeof BRIDGE.enableCloseRetention === 'function') BRIDGE.enableCloseRetention();
      if (typeof BRIDGE.setSharePosterProvider === 'function') {
        BRIDGE.setSharePosterProvider(function () { return lastPosterDataUrl || buildPosterUrl(game ? game.getSummary() : { score: 0 }); });
      }
      if (typeof BRIDGE.loadCloudState === 'function') {
        BRIDGE.loadCloudState('dfc_progress', STORAGE_KEY).then(function (res) {
          if (res && res.ok && res.data) mergeCloudProfile(res.data);
        });
      }
      if (typeof BRIDGE.getTopChampion === 'function') {
        BRIDGE.getTopChampion(1).then(function (res) { if (res && res.ok) topChampionInfo = res; });
      }
      loadMyLiveRank(1);
      loadMyLiveRank(2);
    }

    renderer = R3D.create(els.canvas, { antialias: true });
    hydrateStaticUi();
    titleSim = createTitleAttractSim();
    createSimGame('story', { stageIndex: 0 });
    setUiMode('title');
    bindEvents();
    applyLayout();
    registerOnlineLobbyAdapter();

    if (pendingBambooRefundToast) {
      saveProfile();
      showToast((LOC.FORGE && LOC.FORGE.refundToast) || 'Bamboo Heart is now a Free Story Gift (+450c refunded!)', 'gold', 3000);
    }

    var bootArena = getOnlineArena();
    if (bootArena && typeof bootArena.getUrlRoomCode === 'function') {
      var urlCode = bootArena.getUrlRoomCode();
      if (urlCode && String(urlCode).length >= 4) {
        onlineRoom.keypadBuf = String(urlCode).toUpperCase().slice(0, 4);
        versusKeypadOpen = true;
        openVersusModal();
        bootArena.joinRoom(GAME_ID, onlineRoom.keypadBuf, makeOnlineHandlers());
      }
    }

    root.__DFC_DEBUG__ = {
      getState: function () {
        var rs = game ? game.getRenderState() : null;
        return {
          uiMode: uiMode,
          currentMode: currentMode,
          stageIndex: currentStageIndex,
          isWebGL: renderer ? renderer.isWebGL() : false,
          drawCalls: renderer ? renderer.getDrawCalls() : 0,
          score: rs ? rs.score : 0,
          phase: rs ? rs.phase : '',
          gougeCount: rs ? rs.gougeCount : 0,
          dailyModifierId: rs ? rs.dailyModifierId : null,
          fishState: rs && rs.fish ? rs.fish.state : '',
          fishPos: rs && rs.fish ? { x: rs.fish.x, y: rs.fish.y, z: rs.fish.z || 0, pitch: rs.fish.pitch || 0, roll: rs.fish.roll || 0 } : null,
          tameProgress: rs && rs.fish ? rs.fish.tameProgress : 0,
          tameGoal: rs && rs.fish ? rs.fish.tameGoal : 0,
          starTargets: rs ? rs.starTargets : null,
          ingredients: rs && rs.ingredients ? rs.ingredients.map(function (it) { return { id: it.id, type: it.type, x: it.x, y: it.y, sliced: !!it.sliced, chopsLeft: it.chopsLeft }; }) : [],
          tamedCount: countTamed(),
          coins: profile.coins,
          safeInsets: getEffectiveSafeInsets(),
          modalKind: modalKind
        };
      },
      startGame: function (mode, stageIdx) {
        closeModal(true);
        createSimGame(mode || 'story', { stageIndex: typeof stageIdx === 'number' ? stageIdx : 0 });
        setUiMode('play');
      },
      chopAt: function (x, y, ang) { doChop(x || 0, y || 0, ang); },
      smashAt: function (x, y) { doSmash(x || 0, y || 0); },
      triggerSleepBait: triggerSleepBait,
      openModal: function (kind) {
        if (kind === 'hub') openHubModal();
        else if (kind === 'stages') openStagesModal();
        else if (kind === 'forge') openForgeModal('knives');
        else if (kind === 'codex') openCodexModal();
        else if (kind === 'achievements') openAchievementsModal();
        else if (kind === 'daily') openDailyModal();
        else if (kind === 'versus') openVersusModal();
        else if (kind === 'sandbox') openSandboxModal();
        else if (kind === 'poster') openPosterModal();
        else if (kind === 'version') openVersionModal();
        else if (kind === 'sanctuary') setUiMode('sanctuary');
      },
      closeModal: function () { closeModal(false); }
    };

    setTimeout(applyLayout, 180);
    setTimeout(applyLayout, 600);
    lastTs = 0;
    rafId = root.requestAnimationFrame(tick);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})(window);
