/* Aqua Rings: Collector v4.2 (L4) - Pure ES5, strict DOM node builders, safeInt + allowlist save,
 * - Real Toroidal Hydro-Vortex Field + Tap-Cadence Pressure Differentiation (soft tap vs rapid surge)
 * - 5 Worlds / 30 Underwater Diorama Stages (90★), 7 Shells (incl. Spring Festival Koi Pond + Calendar Auto-Swap),
 *   5 Ring Sets, Lv.0-5 Hydro Jet Upgrades, 3-Heart Endless Ladder, Daily 30s Streak, 20 Bounties
 * - Face-to-Face 2P Split-Tank Water-Jet Brawl (Lane Peg Knock-Offs + Vortex Churn + Tappable Foam Blast + Verdict Card)
 * - Rank #1 Async Champion Boss Arena + 7-Game Shared Pass Sync
 * - DPR<=2, RAF pause on hidden/pagehide, modal physics freeze, and ZERO per-frame gradient allocations!
 */
(function () {
  'use strict';

  var L = window.AQUA_LOCALE;
  var CAMP = window.AQUA_CAMPAIGN || { SEASONAL_SCHEDULE: {}, WORLDS: [], ALL_STAGES: [], STAGE_MAP: {}, SHELLS: [], RING_SETS: [], JET_UPGRADES: [], BOUNTIES: [], RANKS: [], MAX_STARS: 90 };
  var SFX = window.AquaSFX;
  var B = window.YumoBridge || {
    isFeedRail: function () { return false; },
    isLeaderboardReady: function () { return Promise.resolve(false); },
    isRewardReady: function () { return Promise.resolve(false); },
    enableCloseRetention: function () {},
    submitScore: function () { return Promise.resolve({ ok: false }); },
    loadLeaderboard: function () { return Promise.resolve({ ok: false }); },
    getTopChampion: function () { return Promise.resolve({ ok: false }); },
    checkAuthorFollow: function () { return Promise.resolve({ ok: false, hasBonus: false }); },
    syncSharedPass: function () { return Promise.resolve({ ok: false }); },
    triggerReward: function () { return Promise.resolve({ ok: false }); },
    triggerNativeShare: function () { return Promise.resolve({ ok: false }); },
    isNativeShareReady: function () { return Promise.resolve(false); },
    haptic: function () {}
  };

  var GAME_SLUG = '20261225-aqua-rings';
  var STORAGE_KEY = 'yumo_aqua_collector_v3_' + (L && L.lang === 'en' ? 'en' : 'cn');
  var MAX_BUBBLES = 104;
  var MAX_RIPPLES = 14;
  var MAX_FLOAT_POPS = 14;
  var lastTimerText = '';
  var lastTimerUrgent = null;

  function getRingColor(rs, idx, isGold) {
    if (!rs || !rs.colors || rs.colors.length === 0) return '#ff5e78';
    var nonGoldLen = Math.max(1, rs.colors.length - 1);
    return isGold ? rs.colors[rs.colors.length - 1] : rs.colors[idx % nonGoldLen];
  }
  function pushBubble(b) {
    if (state.bubbles.length >= MAX_BUBBLES) state.bubbles.shift();
    state.bubbles.push(b);
  }
  function pushRipple(rp) {
    if (state.ripples.length >= MAX_RIPPLES) state.ripples.shift();
    state.ripples.push(rp);
  }
  function pushFloatPop(fp) {
    if (state.floatPops.length >= MAX_FLOAT_POPS) state.floatPops.shift();
    state.floatPops.push(fp);
  }

  var canvas = document.getElementById('gameCanvas');
  var ctx = canvas.getContext('2d');
  var canvasWrap = document.getElementById('canvasWrap');

  var elRankKicker = document.getElementById('rankKicker');
  var elTitle = document.getElementById('gameTitle');
  var elRingPill = document.getElementById('ringPill');
  var elEndlessHearts = document.getElementById('endlessHearts');
  var elVaultBtn = document.getElementById('vaultBtn');
  var elDotVault = document.getElementById('dotVault');
  var elJetBtn = document.getElementById('jetBtn');
  var elMuteBtn = document.getElementById('muteBtn');
  var elIconOn = document.getElementById('iconSoundOn');
  var elIconOff = document.getElementById('iconSoundOff');
  var elDailyHookStrip = document.getElementById('dailyHookStrip');

  var elPvpTopBar = document.getElementById('pvpTopBar');
  var elPvpP2Score = document.getElementById('pvpP2Score');
  var elPvpTimer = document.getElementById('pvpTimer');
  var elPvpP1Score = document.getElementById('pvpP1Score');
  var elPvpExitBtn = document.getElementById('pvpExitBtn');
  var elPvpP2Deck = document.getElementById('pvpP2Deck');
  var elP2LeftBtn = document.getElementById('p2LeftBtn');
  var elP2RightBtn = document.getElementById('p2RightBtn');
  var elP2LeftLbl = document.getElementById('p2LeftLbl');
  var elP2RightLbl = document.getElementById('p2RightLbl');
  var elP2SabBtn = document.getElementById('p2SabBtn');
  var elP2SabLbl = document.getElementById('p2SabLbl');
  var elP1SabBtn = document.getElementById('p1SabBtn');
  var elP1SabLbl = document.getElementById('p1SabLbl');

  var elShellName = document.getElementById('shellName');
  var elTimerBadge = document.getElementById('timerBadge');
  var elModeDailyBtn = document.getElementById('modeDailyBtn');
  var elModeEndlessBtn = document.getElementById('modeEndlessBtn');
  var elModeBossBtn = document.getElementById('modeBossBtn');
  var elModePvpBtn = document.getElementById('modePvpBtn');
  var elBossBanner = document.getElementById('bossBanner');
  var elBossNameTag = document.getElementById('bossNameTag');
  var elBossTargetTag = document.getElementById('bossTargetTag');
  var elBossRaceFill = document.getElementById('bossRaceFill');
  var elComboToast = document.getElementById('comboToast');
  var elHazardBadge = document.getElementById('hazardBadge');
  var elTapCoach = document.getElementById('tapCoach');
  var elUiToast = document.getElementById('uiToast');

  var elPumpLeft = document.getElementById('pumpLeftBtn');
  var elPumpRight = document.getElementById('pumpRightBtn');
  var elPumpLeftLbl = document.getElementById('pumpLeftLabel');
  var elPumpRightLbl = document.getElementById('pumpRightLabel');
  var elShellCycle = document.getElementById('shellCycleBtn');
  var elLiveRingBar = document.getElementById('liveRingBar');
  var elCashOutBtn = document.getElementById('cashOutBtn');
  var elQuickReset = document.getElementById('quickResetBtn');

  var elVaultModal = document.getElementById('vaultModal');
  var elVaultTitle = document.getElementById('vaultTitle');
  var elVaultSub = document.getElementById('vaultSub');
  var elVaultCloseBtn = document.getElementById('vaultCloseBtn');
  var elTabStages = document.getElementById('tabVaultStages');
  var elTabGear = document.getElementById('tabVaultGear');
  var elTabBounties = document.getElementById('tabVaultBounties');
  var elDotTabBounties = document.getElementById('dotTabBounties');
  var elVaultSubRow = document.getElementById('vaultSubRow');
  var elVaultList = document.getElementById('vaultList');

  var elResult = document.getElementById('resultOverlay');
  var elResSeries = document.getElementById('resSeries');
  var elResShellPill = document.getElementById('resShellPill');
  var elResBrand = document.getElementById('resBrand');
  var elResSub = document.getElementById('resSub');
  var elResMainLabel = document.getElementById('resMainLabel');
  var elResMainVal = document.getElementById('resMainVal');
  var elResBeatLine = document.getElementById('resBeatLine');
  var elResStamp = document.getElementById('resStamp');
  var elResPbBadge = document.getElementById('resPbBadge');
  var elResCoinsBanner = document.getElementById('resCoinsBanner');
  var elResTally = document.getElementById('resRingTally');
  var elResStats = document.getElementById('resStats');
  var elResVerdict = document.getElementById('resVerdict');
  var elResDare = document.getElementById('resDare');
  var elShareTextBox = document.getElementById('shareTextBox');
  var elCopyResultBtn = document.getElementById('copyResultBtn');
  var elRankOpenBtn = document.getElementById('rankOpenBtn');
  var elRewardBtn = document.getElementById('rewardBtn');
  var elReplayBtn = document.getElementById('replayBtn');
  var elResVaultBtn = document.getElementById('resVaultBtn');
  var elDotResVault = document.getElementById('dotResVault');
  var elSwitchShellBtn = document.getElementById('switchShellBtn');

  var elRankModal = document.getElementById('rankModal');
  var elRankTitle = document.getElementById('rankTitle');
  var elRankCloseBtn = document.getElementById('rankCloseBtn');
  var elRankMine = document.getElementById('rankMine');
  var elRankList = document.getElementById('rankList');

  // Preload all 6 Bespoke Underwater Studio Diorama WebP Textures (incl. Spring Festival Koi Pond!)
  var TANK_IMGS = {};
  (function () {
    var keys = ['xmas', 'koi', 'purple', 'coral', 'abyss', 'palace'];
    for (var i = 0; i < keys.length; i++) {
      (function (k) {
        var img = new Image();
        var rec = { img: img, ready: false };
        img.onload = function () { rec.ready = true; };
        img.src = './tank-' + k + '.webp';
        TANK_IMGS[k] = rec;
      })(keys[i]);
    }
  })();

  function clearEl(el) {
    while (el && el.firstChild) el.removeChild(el.firstChild);
  }
  function mkEl(tag, cls, txt) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt !== undefined && txt !== null) n.textContent = String(txt);
    return n;
  }
  function hasOwn(o, k) {
    return !!(o && Object.prototype.hasOwnProperty.call(o, k));
  }
  function safeInt(v, fallback, minV, maxV) {
    if (v === null || v === undefined || typeof v === 'boolean' || typeof v === 'object') return fallback;
    if (typeof v === 'string' && v.replace(/^\s+|\s+$/g, '') === '') return fallback;
    var n = Number(v);
    if (!isFinite(n)) return fallback;
    n = Math.floor(n);
    if (typeof minV === 'number' && n < minV) return minV;
    if (typeof maxV === 'number' && n > maxV) return maxV;
    return n;
  }
  function sanitizeBoolMap(obj, allow) {
    var out = {};
    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return out;
    for (var k in obj) {
      if (hasOwn(obj, k) && hasOwn(allow, k) && allow[k] === true && obj[k] === true) out[k] = true;
    }
    return out;
  }
  function getLocalDayNum() {
    var d = new Date();
    return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
  }
  function getTodayKey() {
    var d = new Date();
    var m = String(d.getMonth() + 1);
    var day = String(d.getDate());
    if (m.length < 2) m = '0' + m;
    if (day.length < 2) day = '0' + day;
    return d.getFullYear() + '.' + m + '.' + day;
  }
  function getTodayIso() {
    var d = new Date();
    var m = String(d.getMonth() + 1);
    var day = String(d.getDate());
    if (m.length < 2) m = '0' + m;
    if (day.length < 2) day = '0' + day;
    return d.getFullYear() + '-' + m + '-' + day;
  }
  function getQueryParam(name) {
    var q = window.location.search.replace(/^\?/, '');
    if (!q) return '';
    var pairs = q.split('&');
    for (var i = 0; i < pairs.length; i++) {
      var kv = pairs[i].split('=');
      if (kv[0] === name) return decodeURIComponent(kv[1] || '');
    }
    return '';
  }

  // Seasonal Calendar Auto-Rotation (Xmas 2027 -> Jan 6 Winter Evergreen -> Jan 30 Spring Festival Koi Pond!)
  function resolveSeasonalPack() {
    var override = getQueryParam('season');
    var sch = CAMP.SEASONAL_SCHEDULE || {};
    var xmasId = sch.xmasShell || 'snowglobe';
    var everId = sch.evergreenShell || 'retro99';
    var cnyId = sch.cnyShell || 'cny_koi';
    if (override === 'cny' || override === 'koi') return { id: '2027_lunar_new_year', shellId: cnyId, ringId: 'cny_jade_gold' };
    if (override === 'winter' || override === 'evergreen') return { id: '2027_winter_evergreen', shellId: everId, ringId: 'jelly_classic' };
    if (override === 'xmas') return { id: '2026_xmas_2027_nye', shellId: xmasId, ringId: 'jelly_classic' };

    var today = getTodayIso();
    var xmasRetire = sch.xmasRetire || '2027-01-06';
    var cnyStart = sch.cnyStart || '2027-01-30';
    var cnyRetire = sch.cnyRetire || '2027-02-22';
    if (today >= cnyStart && today < cnyRetire) {
      return { id: '2027_lunar_new_year', shellId: cnyId, ringId: 'cny_jade_gold' };
    }
    if (today >= xmasRetire) {
      return { id: '2027_winter_evergreen', shellId: everId, ringId: 'jelly_classic' };
    }
    return { id: '2026_xmas_2027_nye', shellId: xmasId, ringId: 'jelly_classic' };
  }

  var activeSeason = resolveSeasonalPack();

  function imul32(a, b) {
    if (typeof Math.imul === 'function') return Math.imul(a, b);
    return ((a & 0xffff) * b + ((((a >>> 16) * b) & 0xffff) << 16)) | 0;
  }
  function hashSeedStr(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = imul32(h, 16777619);
    }
    return (h >>> 0) || 1337;
  }
  function makePrng(seedNum) {
    var a = seedNum >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = imul32(a ^ (a >>> 15), 1 | a);
      t = (t + imul32(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function defaultMeta() {
    return {
      coins: 60,
      jetLevel: 0,
      equippedShell: activeSeason.shellId,
      equippedRings: activeSeason.ringId,
      lastSeasonApplied: activeSeason.id,
      unlockedShells: { snowglobe: true, cny_koi: true, retro99: true, deskcup: true },
      unlockedRings: { jelly_classic: true, cny_jade_gold: true },
      stages: {},
      claimedBounties: {},
      totalRingsHooked: 0,
      totalCombos: 0,
      totalGolds: 0,
      bestEndless: 0,
      dailyWins: 0,
      dailyStreak: 0,
      bestDailyStreak: 0,
      lastDailyDayNum: 0,
      bestTime: 0,
      pvpMatches: 0,
      bossWins: 0
    };
  }

  var seasonRotatedOnLoad = false;

  function loadMeta() {
    var def = defaultMeta();
    var validShells = {}, validRings = {}, validStages = {}, validBounties = {};
    var paidShells = {}, paidRings = {};
    for (var i = 0; i < CAMP.SHELLS.length; i++) {
      validShells[CAMP.SHELLS[i].id] = true;
      if (CAMP.SHELLS[i].cost > 0) paidShells[CAMP.SHELLS[i].id] = true;
    }
    for (var j = 0; j < CAMP.RING_SETS.length; j++) {
      validRings[CAMP.RING_SETS[j].id] = true;
      if (CAMP.RING_SETS[j].cost > 0) paidRings[CAMP.RING_SETS[j].id] = true;
    }
    for (var k = 0; k < CAMP.ALL_STAGES.length; k++) validStages[CAMP.ALL_STAGES[k].id] = true;
    for (var b = 0; b < CAMP.BOUNTIES.length; b++) validBounties[CAMP.BOUNTIES[b].id] = true;

    try {
      var raw = window.localStorage && window.localStorage.getItem(STORAGE_KEY);
      if (!raw && window.localStorage) {
        var oldBest = parseFloat(window.localStorage.getItem('yumo_aquarings_best') || '0');
        if (isFinite(oldBest) && oldBest > 0.5 && oldBest <= 30) def.bestTime = Math.round(oldBest * 100) / 100;
        return def;
      }
      if (!raw) return def;
      var p = JSON.parse(raw);
      if (!p || typeof p !== 'object' || Array.isArray(p)) return def;

      def.coins = safeInt(p.coins, 60, 0, 9999999);
      def.jetLevel = safeInt(p.jetLevel, 0, 0, CAMP.JET_UPGRADES.length);
      def.unlockedShells = sanitizeBoolMap(p.unlockedShells, validShells);
      def.unlockedShells.snowglobe = true; def.unlockedShells.cny_koi = true; def.unlockedShells.retro99 = true; def.unlockedShells.deskcup = true;
      def.unlockedRings = sanitizeBoolMap(p.unlockedRings, validRings);
      def.unlockedRings.jelly_classic = true; def.unlockedRings.cny_jade_gold = true;

      def.equippedShell = (typeof p.equippedShell === 'string' && hasOwn(validShells, p.equippedShell) && def.unlockedShells[p.equippedShell]) ? p.equippedShell : activeSeason.shellId;
      def.equippedRings = (typeof p.equippedRings === 'string' && hasOwn(validRings, p.equippedRings) && def.unlockedRings[p.equippedRings]) ? p.equippedRings : activeSeason.ringId;

      var prevSeason = (typeof p.lastSeasonApplied === 'string' && p.lastSeasonApplied) ? p.lastSeasonApplied : '2026_xmas_2027_nye';
      var hasExplicitSeason = !!getQueryParam('season');

      // Automatically rotate seasonal shell when crossing holiday threshold (or explicit ?season= preview)
      if (hasExplicitSeason || prevSeason !== activeSeason.id) {
        if (hasExplicitSeason || !hasOwn(paidShells, def.equippedShell)) {
          def.equippedShell = activeSeason.shellId;
        }
        if (activeSeason.id === '2027_lunar_new_year') {
          if (hasExplicitSeason || !hasOwn(paidRings, def.equippedRings)) def.equippedRings = 'cny_jade_gold';
        } else if (prevSeason === '2027_lunar_new_year' && def.equippedRings === 'cny_jade_gold') {
          def.equippedRings = 'jelly_classic';
        }
        def.lastSeasonApplied = activeSeason.id;
        seasonRotatedOnLoad = !hasExplicitSeason;
      } else {
        def.lastSeasonApplied = activeSeason.id;
      }

      def.claimedBounties = sanitizeBoolMap(p.claimedBounties, validBounties);
      def.totalRingsHooked = safeInt(p.totalRingsHooked, 0, 0, 999999);
      def.totalCombos = safeInt(p.totalCombos, 0, 0, 999999);
      def.totalGolds = safeInt(p.totalGolds, 0, 0, 999999);
      def.bestEndless = safeInt(p.bestEndless, 0, 0, 9999);
      def.dailyWins = safeInt(p.dailyWins, 0, 0, 9999);
      def.dailyStreak = safeInt(p.dailyStreak, 0, 0, 9999);
      def.bestDailyStreak = Math.max(def.dailyStreak, safeInt(p.bestDailyStreak, 0, 0, 9999));
      def.lastDailyDayNum = safeInt(p.lastDailyDayNum, 0, 0, 999999);
      def.pvpMatches = safeInt(p.pvpMatches, 0, 0, 99999);
      def.bossWins = safeInt(p.bossWins, 0, 0, 99999);
      var bt = (typeof p.bestTime === 'number' || (typeof p.bestTime === 'string' && p.bestTime.replace(/^\s+|\s+$/g, '') !== '')) ? Number(p.bestTime) : 0;
      if (isFinite(bt) && bt > 0.5 && bt <= 30) def.bestTime = Math.round(bt * 100) / 100;

      if (p.stages && typeof p.stages === 'object' && !Array.isArray(p.stages)) {
        for (var sk in p.stages) {
          if (!hasOwn(p.stages, sk) || !hasOwn(validStages, sk)) continue;
          var se = p.stages[sk];
          if (!se || typeof se !== 'object' || Array.isArray(se)) continue;
          if (typeof se.stars !== 'number' || !isFinite(se.stars) || se.stars < 1 || se.stars > 3) continue;
          var bsec = Number(se.bestTime);
          if (!isFinite(bsec) || bsec <= 0) bsec = 30;
          def.stages[sk] = { stars: Math.floor(se.stars), bestTime: Math.max(0.5, Math.min(60, Math.round(bsec * 100) / 100)) };
        }
      }
    } catch (e) {}
    return def;
  }

  var meta = loadMeta();
  function saveMeta() {
    try { if (window.localStorage) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(meta)); } catch (e) {}
  }
  if (seasonRotatedOnLoad) saveMeta();

  function getTotalStars() {
    var sum = 0;
    for (var k in meta.stages) {
      if (Object.prototype.hasOwnProperty.call(meta.stages, k)) sum += safeInt(meta.stages[k].stars, 0, 0, 3);
    }
    return sum;
  }
  function getStagesClearedCount() {
    var c = 0;
    for (var k in meta.stages) {
      if (Object.prototype.hasOwnProperty.call(meta.stages, k) && meta.stages[k].stars >= 1) c++;
    }
    return c;
  }
  function getUnlockedCollectiblesCount() {
    var c = meta.jetLevel;
    for (var i = 0; i < CAMP.SHELLS.length; i++) if (CAMP.SHELLS[i].cost > 0 && meta.unlockedShells[CAMP.SHELLS[i].id]) c++;
    for (var j = 0; j < CAMP.RING_SETS.length; j++) if (CAMP.RING_SETS[j].cost > 0 && meta.unlockedRings[CAMP.RING_SETS[j].id]) c++;
    return c;
  }
  function getDiverRank() {
    var st = getTotalStars();
    var rk = CAMP.RANKS[0] ? CAMP.RANKS[0].name : '';
    for (var i = 0; i < CAMP.RANKS.length; i++) if (st >= CAMP.RANKS[i].minStars) rk = CAMP.RANKS[i].name;
    return rk;
  }
  function getActiveDailyStreak() {
    var today = getLocalDayNum();
    if (meta.lastDailyDayNum === today || meta.lastDailyDayNum === today - 1) return meta.dailyStreak;
    return 0;
  }
  function getBountyProgress(b) {
    if (b.stat === 'stagesCleared') return getStagesClearedCount();
    if (b.stat === 'totalStars') return getTotalStars();
    if (b.stat === 'totalRingsHooked') return meta.totalRingsHooked;
    if (b.stat === 'totalCombos') return meta.totalCombos;
    if (b.stat === 'totalGolds') return meta.totalGolds;
    if (b.stat === 'bestEndless') return meta.bestEndless;
    if (b.stat === 'dailyWins') return meta.dailyWins;
    if (b.stat === 'dailyStreak') return Math.max(meta.bestDailyStreak || 0, getActiveDailyStreak());
    if (b.stat === 'unlockedCollectibles') return getUnlockedCollectiblesCount();
    if (b.stat === 'pvpMatches') return meta.pvpMatches || 0;
    if (b.stat === 'bossWins') return meta.bossWins || 0;
    return 0;
  }
  function countClaimableBounties() {
    var c = 0;
    for (var i = 0; i < CAMP.BOUNTIES.length; i++) {
      var b = CAMP.BOUNTIES[i];
      if (!meta.claimedBounties[b.id] && getBountyProgress(b) >= b.target) c++;
    }
    return c;
  }
  function hasAffordableUpgrade() {
    if (meta.jetLevel < CAMP.JET_UPGRADES.length && meta.coins >= CAMP.JET_UPGRADES[meta.jetLevel].cost) return true;
    for (var i = 0; i < CAMP.SHELLS.length; i++) if (!meta.unlockedShells[CAMP.SHELLS[i].id] && meta.coins >= CAMP.SHELLS[i].cost) return true;
    for (var j = 0; j < CAMP.RING_SETS.length; j++) if (!meta.unlockedRings[CAMP.RING_SETS[j].id] && meta.coins >= CAMP.RING_SETS[j].cost) return true;
    return false;
  }
  function getShellObj(id) {
    var sid = id || state.activeShellId || meta.equippedShell;
    for (var i = 0; i < CAMP.SHELLS.length; i++) if (CAMP.SHELLS[i].id === sid) return CAMP.SHELLS[i];
    return CAMP.SHELLS[0];
  }
  function getRingSetObj(id) {
    var rid = id || meta.equippedRings;
    for (var i = 0; i < CAMP.RING_SETS.length; i++) if (CAMP.RING_SETS[i].id === rid) return CAMP.RING_SETS[i];
    return CAMP.RING_SETS[0];
  }

  var W = 500;
  var H = 620;
  var arenaH = H;
  var MAX_SPEED = 740;
  var viewTransform = { scale: 1, ox: 0, oy: 0, cw: 500, ch: 620, dpr: 2, cssW: 0, cssH: 0, isPvp: false };
  var pumpTimers = { left: null, right: null, p2_left: null, p2_right: null };
  var lastPumpMsByChan = {};
  var rapidChargeByChan = {};
  var uiToastTimer = null;
  var pvpExitArmed = false;
  var pvpExitArmTimer = null;

  var state = {
    runMode: 'daily',         // 'daily' | 'stage' | 'endless' | 'pvp' | 'boss'
    activeStageId: 's01',
    activeShellId: meta.equippedShell,
    vaultTab: 'stages',       // 'stages' | 'gear' | 'bounties'
    vaultGearSub: 'shells',   // 'shells' | 'rings' | 'jets'
    vaultWorldIdx: 0,
    phase: 'ready',           // 'ready' | 'playing' | 'finished'
    clearedRun: false,
    reportSettled: false,
    settledResult: null,
    pendingFinishTimer: 0,
    duration: 30.0,
    timeLeft: 30.0,
    elapsed: 0,
    bonusSec: 0,
    totalRings: 8,
    stageCurrent: 0,
    stageMoveAmp: 0,
    bumpers: [],
    goldHooked: false,
    lastHookAt: -10,
    doubleCombos: 0,
    runRingsHooked: 0,
    runGolds: 0,
    pumps: 0,
    endlessHearts: 3,
    endlessWaves: 0,
    endlessWaveIdx: 0,
    toastTimer: null,
    lastShareText: '',
    // Persistent toroidal vortex circulation energy cells
    leftJetGlow: 0,
    rightJetGlow: 0,
    p2LeftJetGlow: 0,
    p2RightJetGlow: 0,
    vortexL: 0,
    vortexR: 0,
    vortexP2L: 0,
    vortexP2R: 0,
    // 2P Water-Jet Sabotage state
    p1Score: 0,
    p2Score: 0,
    p1SabCharge: 0,
    p2SabCharge: 0,
    p1SabWaveTimer: 0,        // P1's sabotage wave hitting P2's upper tank
    p2SabWaveTimer: 0,        // P2's sabotage wave hitting P1's lower tank
    p1SabCooldown: 0,
    p2SabCooldown: 0,
    pvpStealsP1: 0,
    pvpStealsP2: 0,
    pvpSabsUsed: 0,
    pvpOvertime: false,
    pvpWinner: 0,             // 1 | 2 | 0 (draw)
    pvpBetText: '',
    lastStealP1At: -10,
    lastStealP2At: -10,
    stealBeams: [],
    // Rank #1 Async Champion Boss state
    bossProfile: { name: L.bossDefaultName, score: 2200, targetSec: 22.0, source: 'default' },
    bossFollowBonus: false,
    bossWaveCooldown: 4.6,
    bossTelegraphTimer: 0,
    bossWaveActiveTimer: 0,
    bossWaveDir: 1,
    // Spring Festival Koi Pond living entities
    koiList: [],
    blessingLantern: null,
    blessingCooldown: 7.0,
    lanternPearlsRun: 0,
    // Interactive tappable Foam Blast bubbles (2P Brawl + #1 Boss)
    soapBlinds: [],
    shakeTime: 0,
    slowMoTime: 0,
    floatPops: [],
    pegs: [],
    rings: [],
    bubbles: [],
    ripples: [],
    snowflakes: [],
    ambientTime: 0,
    xhsRankAvailable: false,
    xhsRewardAvailable: false,
    xhsShareAvailable: false
  };

  function isModalOpen() {
    var vOpen = elVaultModal && !elVaultModal.classList.contains('hidden');
    var rOpen = elRankModal && !elRankModal.classList.contains('hidden');
    return !!(vOpen || rOpen);
  }
  function isOverlayOpen() {
    var resOpen = elResult && !elResult.classList.contains('hidden');
    return isModalOpen() || !!resOpen;
  }

  function hideUiToast() {
    if (uiToastTimer) { clearTimeout(uiToastTimer); uiToastTimer = null; }
    if (elUiToast) elUiToast.classList.remove('is-show');
    if (elTapCoach) elTapCoach.classList.remove('toast-paused');
  }
  function showUiToast(msg) {
    if (!elUiToast || !msg) return;
    elUiToast.textContent = msg;
    elUiToast.classList.add('is-show');
    if (elTapCoach) elTapCoach.classList.add('toast-paused');
    if (uiToastTimer) clearTimeout(uiToastTimer);
    uiToastTimer = setTimeout(function () { hideUiToast(); }, 1850);
  }
  function showComboToast(txt, isGold) {
    elComboToast.textContent = txt;
    elComboToast.className = 'combo-toast' + (isGold ? ' gold' : '');
    if (state.toastTimer) clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(function () {
      elComboToast.classList.add('hidden');
      state.toastTimer = null;
    }, 1050);
  }

  function roundedRectPath(c, x, y, w, h, r) {
    var rad = Math.min(r, w * 0.5, h * 0.5);
    c.beginPath();
    c.moveTo(x + rad, y);
    c.lineTo(x + w - rad, y);
    c.quadraticCurveTo(x + w, y, x + w, y + rad);
    c.lineTo(x + w, y + h - rad);
    c.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    c.lineTo(x + rad, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - rad);
    c.lineTo(x, y + rad);
    c.quadraticCurveTo(x, y, x + rad, y);
    c.closePath();
  }

  // ==================== PRE-CACHED GRADIENT REGISTRY (0 PER-FRAME ALLOCATIONS!) ====================
  var GRAD_CACHE = {
    fullWater: null, fullWaterKey: '',
    tankWater: null, tankWaterKey: '',
    causticRay: null,
    deckGrad: null, deckGradH: 0,
    topDeckGrad: null,
    jetLeft: null,
    jetRight: null,
    jetP2: null,
    snowDrift: null, snowDriftH: 0,
    iceCube: null,
    bobaPearl: null,
    bumper: null,
    soapBubble: null,
    blessingLantern: null,
    lanternTipBloom: null,
    glassHighlight: null,
    koiWhite: null,
    koiGold: null,
    koiRedSpot: null,
    pvpSabTop: null, pvpSabTopH: 0,
    pvpSabBot: null, pvpSabBotH: 0,
    bossNozzleGlow: null,
    pegBase: {},
    pegShaft: {},
    pegTip: {},
    bubbleNormal: null,
    bubbleRainbow: null
  };

  function getFullWaterGrad(sh) {
    var key = sh.id + '_' + viewTransform.ch;
    if (GRAD_CACHE.fullWater && GRAD_CACHE.fullWaterKey === key) return GRAD_CACHE.fullWater;
    var g = ctx.createLinearGradient(0, 0, 0, viewTransform.ch);
    g.addColorStop(0, sh.waterTop);
    g.addColorStop(0.55, sh.waterMid);
    g.addColorStop(1, sh.waterBot);
    GRAD_CACHE.fullWater = g;
    GRAD_CACHE.fullWaterKey = key;
    return g;
  }

  function getTankWaterGrad(sh, topY) {
    var key = sh.id + '_' + Math.round(topY) + '_' + arenaH;
    if (GRAD_CACHE.tankWater && GRAD_CACHE.tankWaterKey === key) return GRAD_CACHE.tankWater;
    var g = ctx.createLinearGradient(0, topY, 0, arenaH);
    g.addColorStop(0, sh.waterTop);
    g.addColorStop(0.55, sh.waterMid);
    g.addColorStop(1, sh.waterBot);
    GRAD_CACHE.tankWater = g;
    GRAD_CACHE.tankWaterKey = key;
    return g;
  }

  function getCausticRayGrad() {
    if (!GRAD_CACHE.causticRay) {
      var g = ctx.createLinearGradient(0, 0, 48, 440);
      g.addColorStop(0, 'rgba(255, 255, 255, 0.13)');
      g.addColorStop(1, 'rgba(255, 255, 255, 0)');
      GRAD_CACHE.causticRay = g;
    }
    return GRAD_CACHE.causticRay;
  }

  function getDeckGrad() {
    if (!GRAD_CACHE.deckGrad || GRAD_CACHE.deckGradH !== arenaH) {
      var g = ctx.createLinearGradient(0, arenaH - 44, 0, arenaH + 120);
      g.addColorStop(0, 'rgba(14, 24, 50, 0.74)');
      g.addColorStop(0.32, 'rgba(6, 11, 26, 0.94)');
      g.addColorStop(1, 'rgba(5, 9, 22, 0.98)');
      GRAD_CACHE.deckGrad = g;
      GRAD_CACHE.deckGradH = arenaH;
    }
    return GRAD_CACHE.deckGrad;
  }

  function getTopDeckGrad() {
    if (!GRAD_CACHE.topDeckGrad) {
      var g = ctx.createLinearGradient(0, -120, 0, 44);
      g.addColorStop(0, 'rgba(26, 7, 18, 0.98)');
      g.addColorStop(0.68, 'rgba(34, 10, 24, 0.94)');
      g.addColorStop(1, 'rgba(54, 14, 34, 0.72)');
      GRAD_CACHE.topDeckGrad = g;
    }
    return GRAD_CACHE.topDeckGrad;
  }

  function getJetPlumeGrad(side) {
    if (side === 'p2') {
      if (!GRAD_CACHE.jetP2) {
        var gp = ctx.createLinearGradient(0, 0, 0, 220);
        gp.addColorStop(0, 'rgba(251, 113, 133, 0.80)');
        gp.addColorStop(0.5, 'rgba(251, 113, 133, 0.30)');
        gp.addColorStop(1, 'rgba(251, 113, 133, 0)');
        GRAD_CACHE.jetP2 = gp;
      }
      return GRAD_CACHE.jetP2;
    }
    if (side === 'left') {
      if (!GRAD_CACHE.jetLeft) {
        var g = ctx.createLinearGradient(0, 0, 0, -286);
        g.addColorStop(0, 'rgba(255, 128, 152, 0.78)');
        g.addColorStop(0.5, 'rgba(255, 128, 152, 0.30)');
        g.addColorStop(1, 'rgba(255, 128, 152, 0)');
        GRAD_CACHE.jetLeft = g;
      }
      return GRAD_CACHE.jetLeft;
    }
    if (!GRAD_CACHE.jetRight) {
      var g2 = ctx.createLinearGradient(0, 0, 0, -286);
      g2.addColorStop(0, 'rgba(86, 214, 255, 0.78)');
      g2.addColorStop(0.5, 'rgba(86, 214, 255, 0.30)');
      g2.addColorStop(1, 'rgba(86, 214, 255, 0)');
      GRAD_CACHE.jetRight = g2;
    }
    return GRAD_CACHE.jetRight;
  }

  function getSnowDriftGrad() {
    if (!GRAD_CACHE.snowDrift || GRAD_CACHE.snowDriftH !== arenaH) {
      var g = ctx.createLinearGradient(0, arenaH - 96, 0, arenaH);
      g.addColorStop(0, 'rgba(235, 248, 255, 0.40)');
      g.addColorStop(1, 'rgba(182, 214, 245, 0.14)');
      GRAD_CACHE.snowDrift = g;
      GRAD_CACHE.snowDriftH = arenaH;
    }
    return GRAD_CACHE.snowDrift;
  }

  function getLanternTipBloomGrad() {
    if (!GRAD_CACHE.lanternTipBloom) {
      var g = ctx.createRadialGradient(0, 0, 0.12, 0, 0, 1.0);
      g.addColorStop(0, 'rgba(254, 249, 195, 0.82)');
      g.addColorStop(0.45, 'rgba(251, 191, 36, 0.42)');
      g.addColorStop(1, 'rgba(239, 68, 68, 0)');
      GRAD_CACHE.lanternTipBloom = g;
    }
    return GRAD_CACHE.lanternTipBloom;
  }

  function getGlassHighlightGrad() {
    if (!GRAD_CACHE.glassHighlight) {
      var g = ctx.createLinearGradient(0, 0, 20, 0);
      g.addColorStop(0, 'rgba(255, 255, 255, 0)');
      g.addColorStop(0.42, 'rgba(255, 255, 255, 0.11)');
      g.addColorStop(1, 'rgba(255, 255, 255, 0)');
      GRAD_CACHE.glassHighlight = g;
    }
    return GRAD_CACHE.glassHighlight;
  }

  function getKoiBodyGrad(kind) {
    if (kind === 'gold') {
      if (!GRAD_CACHE.koiGold) {
        var gg = ctx.createLinearGradient(0, -12, 0, 12);
        gg.addColorStop(0, '#fef08a');
        gg.addColorStop(0.48, '#f59e0b');
        gg.addColorStop(1, '#b45309');
        GRAD_CACHE.koiGold = gg;
      }
      return GRAD_CACHE.koiGold;
    }
    if (!GRAD_CACHE.koiWhite) {
      var gw = ctx.createLinearGradient(0, -12, 0, 12);
      gw.addColorStop(0, '#ffffff');
      gw.addColorStop(0.55, '#fff1e6');
      gw.addColorStop(1, '#cbd5e1');
      GRAD_CACHE.koiWhite = gw;
    }
    return GRAD_CACHE.koiWhite;
  }

  function getKoiRedSpotGrad() {
    if (!GRAD_CACHE.koiRedSpot) {
      var gr = ctx.createRadialGradient(0, -2, 1, 0, 0, 9);
      gr.addColorStop(0, '#ff6b57');
      gr.addColorStop(0.65, '#dc2626');
      gr.addColorStop(1, '#991b1b');
      GRAD_CACHE.koiRedSpot = gr;
    }
    return GRAD_CACHE.koiRedSpot;
  }

  function getPvpSabGlowGrad(isTop) {
    if (isTop) {
      if (!GRAD_CACHE.pvpSabTop || GRAD_CACHE.pvpSabTopH !== arenaH) {
        var g1 = ctx.createLinearGradient(0, 42, 0, arenaH * 0.52);
        g1.addColorStop(0, 'rgba(250, 204, 21, 0.24)');
        g1.addColorStop(0.65, 'rgba(250, 204, 21, 0.10)');
        g1.addColorStop(1, 'rgba(250, 204, 21, 0)');
        GRAD_CACHE.pvpSabTop = g1;
        GRAD_CACHE.pvpSabTopH = arenaH;
      }
      return GRAD_CACHE.pvpSabTop;
    }
    if (!GRAD_CACHE.pvpSabBot || GRAD_CACHE.pvpSabBotH !== arenaH) {
      var g2 = ctx.createLinearGradient(0, arenaH - 42, 0, arenaH * 0.48);
      g2.addColorStop(0, 'rgba(244, 63, 94, 0.24)');
      g2.addColorStop(0.65, 'rgba(244, 63, 94, 0.10)');
      g2.addColorStop(1, 'rgba(244, 63, 94, 0)');
      GRAD_CACHE.pvpSabBot = g2;
      GRAD_CACHE.pvpSabBotH = arenaH;
    }
    return GRAD_CACHE.pvpSabBot;
  }

  function getBossNozzleGlowGrad() {
    if (!GRAD_CACHE.bossNozzleGlow) {
      var g = ctx.createRadialGradient(0, 0, 0.08, 0, 0, 1.0);
      g.addColorStop(0, 'rgba(254, 240, 138, 0.92)');
      g.addColorStop(0.45, 'rgba(192, 132, 252, 0.58)');
      g.addColorStop(1, 'rgba(147, 51, 234, 0)');
      GRAD_CACHE.bossNozzleGlow = g;
    }
    return GRAD_CACHE.bossNozzleGlow;
  }

  function getIceCubeGrad() {
    if (!GRAD_CACHE.iceCube) {
      var g = ctx.createLinearGradient(-26, -22, 26, 22);
      g.addColorStop(0, 'rgba(248, 255, 255, 0.44)');
      g.addColorStop(0.55, 'rgba(196, 242, 245, 0.22)');
      g.addColorStop(1, 'rgba(104, 184, 190, 0.18)');
      GRAD_CACHE.iceCube = g;
    }
    return GRAD_CACHE.iceCube;
  }

  function getBobaPearlGrad() {
    if (!GRAD_CACHE.bobaPearl) {
      var g = ctx.createRadialGradient(-5, -5, 2, 0, 0, 17);
      g.addColorStop(0, '#75482e');
      g.addColorStop(0.55, '#2b160c');
      g.addColorStop(1, '#120905');
      GRAD_CACHE.bobaPearl = g;
    }
    return GRAD_CACHE.bobaPearl;
  }

  function getBumperGrad() {
    if (!GRAD_CACHE.bumper) {
      var g = ctx.createRadialGradient(-0.32, -0.32, 0.08, 0, 0, 1.0);
      g.addColorStop(0, '#fff7d6');
      g.addColorStop(0.38, '#5eead4');
      g.addColorStop(0.82, '#0f766e');
      g.addColorStop(1, '#082f49');
      GRAD_CACHE.bumper = g;
    }
    return GRAD_CACHE.bumper;
  }

  function getSoapBubbleGrad() {
    if (!GRAD_CACHE.soapBubble) {
      var g = ctx.createRadialGradient(-0.32, -0.32, 0.06, 0, 0, 1.0);
      g.addColorStop(0, 'rgba(255, 255, 255, 0.94)');
      g.addColorStop(0.35, 'rgba(244, 114, 182, 0.72)');
      g.addColorStop(0.72, 'rgba(56, 189, 248, 0.78)');
      g.addColorStop(1, 'rgba(250, 204, 21, 0.86)');
      GRAD_CACHE.soapBubble = g;
    }
    return GRAD_CACHE.soapBubble;
  }

  function getBlessingLanternGrad() {
    if (!GRAD_CACHE.blessingLantern) {
      var g = ctx.createRadialGradient(0, 0, 0.1, 0, 0, 1.0);
      g.addColorStop(0, 'rgba(254, 240, 138, 0.96)');
      g.addColorStop(0.45, 'rgba(239, 68, 68, 0.76)');
      g.addColorStop(1, 'rgba(245, 158, 11, 0)');
      GRAD_CACHE.blessingLantern = g;
    }
    return GRAD_CACHE.blessingLantern;
  }

  function getPegGrads(sh, isPrimary, overrideKey) {
    var key = overrideKey || (sh.id + (isPrimary ? '_A' : '_B'));
    if (!GRAD_CACHE.pegBase[key]) {
      var colLight = isPrimary ? sh.pegA : sh.pegB;
      var colDark = isPrimary ? sh.pegADark : sh.pegBDark;
      if (overrideKey === 'pvp_blue') { colLight = '#38bdf8'; colDark = '#1d4ed8'; }
      else if (overrideKey === 'pvp_red') { colLight = '#fb7185'; colDark = '#be123c'; }

      var bg = ctx.createRadialGradient(-8, -4, 2, 0, 0, 36);
      bg.addColorStop(0, '#ffffff');
      bg.addColorStop(0.28, colLight);
      bg.addColorStop(1, colDark);
      GRAD_CACHE.pegBase[key] = bg;

      var sg = ctx.createLinearGradient(-10, 0, 10, 0);
      sg.addColorStop(0, colDark);
      sg.addColorStop(0.32, colLight);
      sg.addColorStop(0.55, '#ffffff');
      sg.addColorStop(0.8, colLight);
      sg.addColorStop(1, colDark);
      GRAD_CACHE.pegShaft[key] = sg;

      var tg = ctx.createRadialGradient(-2.5, -3, 1, 0, 0, 8);
      tg.addColorStop(0, '#ffffff');
      tg.addColorStop(0.55, isPrimary ? '#ffdce0' : '#fff2b3');
      tg.addColorStop(1, colLight);
      GRAD_CACHE.pegTip[key] = tg;
    }
    return { base: GRAD_CACHE.pegBase[key], shaft: GRAD_CACHE.pegShaft[key], tip: GRAD_CACHE.pegTip[key] };
  }

  function getBubbleGrad(isRainbow, idx) {
    if (!GRAD_CACHE.bubbleNormal) {
      var g = ctx.createRadialGradient(-0.35, -0.35, 0.1, 0, 0, 1.0);
      g.addColorStop(0, 'rgba(255, 255, 255, 0.76)');
      g.addColorStop(0.55, 'rgba(180, 238, 255, 0.25)');
      g.addColorStop(1, 'rgba(255, 255, 255, 0.05)');
      GRAD_CACHE.bubbleNormal = g;

      var cols = ['#ff7a90', '#ffe066', '#74f2ce', '#74d4ff', '#d49eff'];
      GRAD_CACHE.bubbleRainbow = [];
      for (var i = 0; i < cols.length; i++) {
        var gr = ctx.createRadialGradient(-0.35, -0.35, 0.1, 0, 0, 1.0);
        gr.addColorStop(0, 'rgba(255, 255, 255, 0.82)');
        gr.addColorStop(0.55, cols[i]);
        gr.addColorStop(1, 'rgba(255, 255, 255, 0.06)');
        GRAD_CACHE.bubbleRainbow.push(gr);
      }
    }
    return isRainbow ? GRAD_CACHE.bubbleRainbow[idx % GRAD_CACHE.bubbleRainbow.length] : GRAD_CACHE.bubbleNormal;
  }

  function syncPvpPegGeometry() {
    if (state.runMode !== 'pvp' || !state.pegs || state.pegs.length < 4) return;
    var shaftLen = Math.round(arenaH * 0.25);
    for (var i = 0; i < state.pegs.length; i++) {
      var pg = state.pegs[i];
      if (pg.inverted) {
        pg.baseY = 46;
        pg.topY = 46 + shaftLen;
      } else {
        pg.baseY = arenaH - 46;
        pg.topY = arenaH - 46 - shaftLen;
      }
    }
  }

  // Self-healing WebView Canvas Sync (DPR clamped <= 2, flush full-height 2P tank)
  function syncCanvasSize() {
    if (!canvasWrap) return;
    var rect = canvasWrap.getBoundingClientRect();
    var cssW = Math.round(rect ? rect.width : 0);
    var cssH = Math.round(rect ? rect.height : 0);
    if (cssW <= 8 || cssH <= 8) return;
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    var cw = Math.round(cssW * dpr);
    var ch = Math.round(cssH * dpr);
    var isPvp = (state.runMode === 'pvp');
    if (canvas.width !== cw || canvas.height !== ch || viewTransform.cssW !== cssW || viewTransform.cssH !== cssH || viewTransform.isPvp !== isPvp) {
      canvas.width = cw;
      canvas.height = ch;
      if (isPvp) {
        var sPvp = cw / W;
        var rawH = Math.round(ch / Math.max(0.1, sPvp));
        var nextArenaH = Math.max(520, Math.min(820, rawH));
        if (ch / nextArenaH < sPvp) sPvp = Math.min(cw / W, ch / nextArenaH);
        arenaH = nextArenaH;
        viewTransform.scale = sPvp;
        viewTransform.ox = (cw - W * sPvp) * 0.5;
        viewTransform.oy = (ch - arenaH * sPvp) * 0.5;
        syncPvpPegGeometry();
      } else {
        arenaH = H;
        var s = Math.min(cw / W, ch / H);
        viewTransform.scale = s;
        viewTransform.ox = (cw - W * s) * 0.5;
        viewTransform.oy = ch - H * s;
      }
      viewTransform.cw = cw;
      viewTransform.ch = ch;
      viewTransform.dpr = dpr;
      viewTransform.cssW = cssW;
      viewTransform.cssH = cssH;
      viewTransform.isPvp = isPvp;
      GRAD_CACHE.fullWater = null;
      GRAD_CACHE.tankWater = null;
    }
  }

  if (typeof window.ResizeObserver === 'function') {
    var ro = new window.ResizeObserver(function () { syncCanvasSize(); renderFrame(0); });
    ro.observe(canvasWrap);
  }
  window.addEventListener('resize', function () { syncCanvasSize(); renderFrame(0); });
  window.addEventListener('orientationchange', function () { setTimeout(function () { syncCanvasSize(); renderFrame(0); }, 120); });

  function getTopY() {
    if (state.runMode === 'pvp') return 0;
    return -Math.max(0, viewTransform.oy / Math.max(0.1, viewTransform.scale));
  }

  function updateBodyClasses() {
    var sh = getShellObj();
    var bl = document.body.classList;
    if (bl) {
      for (var i = 0; i < CAMP.SHELLS.length; i++) {
        bl.remove('theme-' + CAMP.SHELLS[i].id);
      }
      bl.add('theme-' + sh.id);
      bl.toggle('lang-en', !!(L && L.lang === 'en'));
      bl.toggle('feed-rail-safe', !!B.isFeedRail());
      bl.toggle('video-mode', getQueryParam('video_mode') === '1');
      bl.toggle('mode-pvp', state.runMode === 'pvp');
      bl.toggle('result-open', state.phase === 'finished');
    }
    if (SFX && typeof SFX.setScaleMode === 'function') {
      SFX.setScaleMode(sh.scaleMode || 'kalimba');
    }
  }

  function initAmbientSnow() {
    state.snowflakes = [];
    var topY = getTopY();
    var span = Math.max(H - 80, H - topY - 80);
    for (var i = 0; i < 34; i++) {
      state.snowflakes.push({
        x: (i * 53 + 27) % W,
        y: topY + ((i * 71 + 19) % span),
        r: 1.5 + (i % 4) * 0.65,
        vy: 14 + (i % 5) * 4.5,
        phase: i * 0.7
      });
    }
  }

  function initKoiList() {
    state.koiList = [
      { x: 146, y: 204, vx: 38, vy: 8, angle: 0.15, baseSpeed: 38, spook: 0, phase: 0, kind: 'kohaku', size: 1.05 },
      { x: 256, y: 388, vx: -34, vy: -6, angle: Math.PI - 0.12, baseSpeed: 34, spook: 0, phase: 2.3, kind: 'gold', size: 0.94 }
    ];
  }

  function spookKoiNear(nx, ny, strength) {
    if (getShellObj().id !== 'cny_koi') return;
    for (var i = 0; i < state.koiList.length; i++) {
      var k = state.koiList[i];
      var dx = k.x - nx;
      var dy = k.y - ny;
      var d = Math.sqrt(dx * dx + dy * dy) || 1;
      if (d < 290) {
        k.spook = Math.min(1.4, k.spook + (strength || 0.75));
        k.vx += (dx / d) * 68;
        k.vy += (dy / d) * 44;
        for (var sp = 0; sp < 3; sp++) {
          pushBubble({
            x: k.x + (Math.random() - 0.5) * 16,
            y: k.y + (Math.random() - 0.5) * 12,
            vx: (Math.random() - 0.5) * 38,
            vy: -(65 + Math.random() * 55),
            r: 2.2 + Math.random() * 2.4,
            life: 0.65 + Math.random() * 0.35,
            rainbow: true
          });
        }
      }
    }
  }

  function syncMetaHud() {
    var st = getTotalStars();
    if (elRankKicker) elRankKicker.textContent = L.rankKickerFmt(getDiverRank(), st, CAMP.MAX_STARS, meta.coins);
    if (elVaultSub) elVaultSub.textContent = L.rankKickerFmt(getDiverRank(), st, CAMP.MAX_STARS, meta.coins);
    var today = getLocalDayNum();
    var done = meta.lastDailyDayNum === today;
    var streak = getActiveDailyStreak();
    if (elDailyHookStrip) {
      elDailyHookStrip.textContent = done ? L.dailyHookDoneFmt(streak) : L.dailyHookOpenFmt(streak);
      elDailyHookStrip.classList.toggle('is-done', done);
    }
    var cb = countClaimableBounties();
    var hasDot = cb > 0 || hasAffordableUpgrade();
    if (elDotVault) elDotVault.classList.toggle('hidden', !hasDot);
    if (elDotTabBounties) elDotTabBounties.classList.toggle('hidden', cb === 0);
    if (elDotResVault) elDotResVault.classList.toggle('hidden', !hasDot);
  }

  function renderHeartsHud() {
    if (!elEndlessHearts) return;
    if (state.runMode !== 'endless') {
      elEndlessHearts.classList.add('hidden');
      if (elCashOutBtn) elCashOutBtn.classList.add('hidden');
      return;
    }
    var hs = '';
    for (var i = 0; i < 3; i++) hs += (i < state.endlessHearts ? '♥' : '♡');
    elEndlessHearts.textContent = hs;
    elEndlessHearts.classList.remove('hidden');
    if (elCashOutBtn) {
      elCashOutBtn.textContent = L.cashOutBtn;
      elCashOutBtn.classList.toggle('hidden', !(state.endlessHearts > 0 && !state.reportSettled));
    }
  }

  function countHooked() {
    var c = 0;
    for (var i = 0; i < state.rings.length; i++) if (state.rings[i].hookedPeg >= 0) c++;
    return c;
  }

  function recomputePvpScores() {
    var p1 = 0, p2 = 0;
    for (var i = 0; i < state.rings.length; i++) {
      var r = state.rings[i];
      if (r.hookedPeg >= 0 && state.pegs[r.hookedPeg]) {
        var pts = r.isGold ? 2 : 1;
        if (state.pegs[r.hookedPeg].owner === 1) p1 += pts;
        else if (state.pegs[r.hookedPeg].owner === 2) p2 += pts;
      }
    }
    state.p1Score = p1;
    state.p2Score = p2;
  }

  function disarmPvpExit() {
    pvpExitArmed = false;
    if (pvpExitArmTimer) { clearTimeout(pvpExitArmTimer); pvpExitArmTimer = null; }
    if (elPvpExitBtn) {
      elPvpExitBtn.textContent = L.pvp.exitBtn;
      elPvpExitBtn.classList.remove('is-armed');
    }
  }

  function syncBossRaceHud() {
    if (state.runMode !== 'boss') return;
    var prog = Math.max(0, Math.min(1, state.elapsed / Math.max(1, state.bossProfile.targetSec)));
    var ghostDone = Math.min(state.totalRings, Math.floor(prog * state.totalRings));
    if (elBossNameTag) elBossNameTag.textContent = L.bossBannerNameFmt(state.bossProfile.name, ghostDone, state.totalRings);
    if (elBossTargetTag) elBossTargetTag.textContent = L.bossTargetFmt(state.duration.toFixed(1));
    if (elBossRaceFill) elBossRaceFill.style.width = Math.round(prog * 100) + '%';
  }

  function syncPvpHud() {
    var isPvp = state.runMode === 'pvp';
    if (elPvpTopBar) elPvpTopBar.classList.toggle('hidden', !isPvp);
    if (elPvpP2Deck) elPvpP2Deck.classList.toggle('hidden', !isPvp);
    if (elP1SabBtn) elP1SabBtn.classList.toggle('hidden', !isPvp);
    if (!isPvp) {
      disarmPvpExit();
      if (elPumpLeftLbl) elPumpLeftLbl.textContent = L.pumpLeft;
      if (elPumpRightLbl) elPumpRightLbl.textContent = L.pumpRight;
      return;
    }
    recomputePvpScores();
    if (elPvpP2Score) elPvpP2Score.textContent = L.pvp.p2Tag + ' ' + state.p2Score;
    if (elPvpP1Score) elPvpP1Score.textContent = L.pvp.p1Tag + ' ' + state.p1Score;
    if (elPvpExitBtn && !pvpExitArmed) elPvpExitBtn.textContent = L.pvp.exitBtn;
    if (elPumpLeftLbl) elPumpLeftLbl.textContent = L.pvp.p1Left;
    if (elPumpRightLbl) elPumpRightLbl.textContent = L.pvp.p1Right;
    if (elP2LeftLbl) elP2LeftLbl.textContent = L.pvp.p2Left;
    if (elP2RightLbl) elP2RightLbl.textContent = L.pvp.p2Right;

    var p1Pct = Math.min(100, Math.floor(state.p1SabCharge));
    var p2Pct = Math.min(100, Math.floor(state.p2SabCharge));
    if (elP1SabLbl) elP1SabLbl.textContent = L.pvp.sabChargeFmt(p1Pct);
    if (elP2SabLbl) elP2SabLbl.textContent = L.pvp.sabChargeFmt(p2Pct);
    if (elP1SabBtn) {
      elP1SabBtn.disabled = p1Pct < 100 || state.phase === 'finished';
      elP1SabBtn.classList.toggle('is-ready', p1Pct >= 100 && state.phase !== 'finished');
    }
    if (elP2SabBtn) {
      elP2SabBtn.disabled = p2Pct < 100 || state.phase === 'finished';
      elP2SabBtn.classList.toggle('is-ready', p2Pct >= 100 && state.phase !== 'finished');
    }
  }

  function syncLiveRingBar() {
    if (!elLiveRingBar) return;
    if (elLiveRingBar.childNodes.length !== state.rings.length) {
      clearEl(elLiveRingBar);
      for (var i = 0; i < state.rings.length; i++) {
        elLiveRingBar.appendChild(mkEl('span', 'live-ring-pip'));
      }
    }
    for (var j = 0; j < state.rings.length; j++) {
      var el = elLiveRingBar.childNodes[j];
      var r = state.rings[j];
      el.style.borderColor = r.color;
      el.className = 'live-ring-pip' + (r.hookedPeg >= 0 ? ' on' : '');
    }
  }

  function syncTimerHud() {
    if (state.runMode === 'pvp') {
      if (elPvpTimer) {
        var pt = state.pvpOvertime ? 'OT!' : (Math.max(0, state.timeLeft).toFixed(1) + 's');
        elPvpTimer.textContent = pt;
        elPvpTimer.className = 'pvp-timer' + ((state.timeLeft <= 10.0 || state.pvpOvertime) ? ' urgent' : '');
      }
      return;
    }
    if (!elTimerBadge || state.phase === 'finished') return;
    var txt = Math.max(0, state.timeLeft).toFixed(2) + 's';
    var urgent = (state.timeLeft <= 7.0 && state.phase === 'playing');
    if (txt !== lastTimerText) {
      elTimerBadge.textContent = txt;
      lastTimerText = txt;
    }
    if (urgent !== lastTimerUrgent) {
      elTimerBadge.className = 'timer-badge' + (urgent ? ' urgent' : '');
      lastTimerUrgent = urgent;
    }
    if (state.runMode === 'boss') syncBossRaceHud();
  }

  function syncHud() {
    var sh = getShellObj();
    var hooked = countHooked();
    if (state.runMode === 'stage') {
      var stObj = CAMP.STAGE_MAP[state.activeStageId] || CAMP.ALL_STAGES[0];
      elShellName.textContent = L.stageHdrFmt(stObj.num, stObj.name);
    } else if (state.runMode === 'endless') {
      elShellName.textContent = L.endlessWaveHdrFmt(state.endlessWaveIdx + 1, sh.short);
    } else if (state.runMode === 'boss') {
      elShellName.textContent = L.bossHdrShort + ' · ' + state.bossProfile.name;
    } else {
      elShellName.textContent = L.dailyHdrFmt(sh.short);
    }
    elShellCycle.textContent = L.shellPrefix + sh.short;
    elRingPill.textContent = hooked + ' / ' + state.totalRings;
    if (state.phase === 'finished') {
      var finTxt = state.runMode === 'endless'
        ? (L.settledBadge || L.clearedBadge)
        : (state.clearedRun ? L.clearedBadge : L.timeUpBadge);
      elTimerBadge.textContent = finTxt;
      elTimerBadge.className = 'timer-badge ' + (state.clearedRun ? 'cleared' : 'urgent');
      lastTimerText = finTxt;
      lastTimerUrgent = null;
    } else {
      lastTimerText = '';
      lastTimerUrgent = null;
      syncTimerHud();
    }
    if (elModeDailyBtn) {
      elModeDailyBtn.textContent = L.modeDailyBtn;
      elModeDailyBtn.className = 'meta-btn' + (state.runMode === 'daily' ? ' daily-on' : '');
    }
    if (elModeEndlessBtn) {
      elModeEndlessBtn.textContent = L.modeEndlessBtn;
      elModeEndlessBtn.className = 'meta-btn endless-btn' + (state.runMode === 'endless' ? ' is-active' : '');
    }
    if (elModeBossBtn) {
      elModeBossBtn.textContent = L.modeBossBtn;
      elModeBossBtn.className = 'meta-btn boss-btn' + (state.runMode === 'boss' ? ' is-active' : '');
    }
    if (elModePvpBtn) {
      elModePvpBtn.textContent = L.modePvpBtn;
    }
    if (elBossBanner) {
      var showBoss = state.runMode === 'boss';
      elBossBanner.classList.toggle('hidden', !showBoss);
      if (canvasWrap) canvasWrap.classList.toggle('has-boss', showBoss);
      if (showBoss) syncBossRaceHud();
    }
    if (elVaultBtn && elVaultBtn.childNodes[0]) elVaultBtn.childNodes[0].nodeValue = L.vaultBtn;
    if (elJetBtn) elJetBtn.textContent = L.jetBtn + (meta.jetLevel > 0 ? (' Lv.' + meta.jetLevel) : '');
    renderHeartsHud();
    syncPvpHud();
    syncLiveRingBar();
  }

  function buildBoardEntities(cfg, rng) {
    var rand = rng || Math.random;
    state.totalRings = cfg.rings || 8;
    state.duration = cfg.time || 30.0;
    state.timeLeft = state.duration;
    state.elapsed = 0;
    state.bonusSec = 0;
    state.stageCurrent = cfg.current || 0;
    state.stageMoveAmp = cfg.moveAmp || 0;
    state.bumpers = (cfg.bumpers || []).slice();
    state.goldHooked = false;
    state.lastHookAt = -10;
    state.pendingFinishTimer = 0;
    state.leftJetGlow = 0;
    state.rightJetGlow = 0;
    state.p2LeftJetGlow = 0;
    state.p2RightJetGlow = 0;
    state.vortexL = 0;
    state.vortexR = 0;
    state.vortexP2L = 0;
    state.vortexP2R = 0;
    state.p1Score = 0;
    state.p2Score = 0;
    state.p1SabCharge = 0;
    state.p2SabCharge = 0;
    state.p1SabWaveTimer = 0;
    state.p2SabWaveTimer = 0;
    state.p1SabCooldown = 0;
    state.p2SabCooldown = 0;
    state.pvpStealsP1 = 0;
    state.pvpStealsP2 = 0;
    state.pvpSabsUsed = 0;
    state.pvpOvertime = false;
    state.pvpWinner = 0;
    state.lastStealP1At = -10;
    state.lastStealP2At = -10;
    state.stealBeams = [];
    state.soapBlinds = [];
    state.blessingLantern = null;
    state.blessingCooldown = 6.5;
    state.lanternPearlsRun = 0;
    state.bossWaveCooldown = 4.4;
    state.bossTelegraphTimer = 0;
    state.bossWaveActiveTimer = 0;
    state.shakeTime = 0;
    state.slowMoTime = 0;
    state.floatPops = [];
    state.bubbles = [];
    state.ripples = [];
    lastPumpMsByChan = {};
    rapidChargeByChan = {};

    updateBodyClasses();
    syncCanvasSize();

    if (state.runMode === 'pvp') {
      var shaftLen = Math.round(arenaH * 0.25);
      state.pegs = [
        { id: 0, owner: 1, inverted: false, baseX: 158, x: 158, topY: arenaH - 46 - shaftLen, baseY: arenaH - 46, hooked: [] },
        { id: 1, owner: 1, inverted: false, baseX: 342, x: 342, topY: arenaH - 46 - shaftLen, baseY: arenaH - 46, hooked: [] },
        { id: 2, owner: 2, inverted: true,  baseX: 158, x: 158, topY: 46 + shaftLen,          baseY: 46,          hooked: [] },
        { id: 3, owner: 2, inverted: true,  baseX: 342, x: 342, topY: 46 + shaftLen,          baseY: 46,          hooked: [] }
      ];
    } else {
      var pegSpecs = cfg.pegs || [{ x: 168, y: 278 }, { x: 332, y: 306 }];
      state.pegs = [];
      for (var p = 0; p < pegSpecs.length; p++) {
        var jx = cfg.jitter ? Math.floor((rand() - 0.5) * 18) : 0;
        var jy = cfg.jitter ? Math.floor((rand() - 0.5) * 20) : 0;
        var bx = Math.max(96, Math.min(W - 96, pegSpecs[p].x + jx));
        state.pegs.push({
          id: p,
          owner: 1,
          inverted: false,
          baseX: bx,
          x: bx,
          topY: Math.max(220, Math.min(340, pegSpecs[p].y + jy)),
          baseY: H - 44,
          hooked: []
        });
      }
    }

    var rs = getRingSetObj();
    state.rings = [];
    if (state.runMode === 'pvp') {
      // Exact symmetric 9-ring spawn: 4 on P1 floor + 4 mirror on P2 ceiling (all peg-clear) + 1 Gold Crown at exact neutral center!
      var midY = arenaH * 0.5;
      var pvpSpecs = [
        [74,  arenaH - 68, false],
        [222, arenaH - 68, false],
        [278, arenaH - 68, false],
        [426, arenaH - 68, false],
        [74,  68,          false],
        [222, 68,          false],
        [278, 68,          false],
        [426, 68,          false],
        [W * 0.5, midY,    true]
      ];
      state.totalRings = pvpSpecs.length;
      for (var pi = 0; pi < pvpSpecs.length; pi++) {
        var isG = pvpSpecs[pi][2];
        state.rings.push({
          id: pi,
          x: pvpSpecs[pi][0],
          y: pvpSpecs[pi][1],
          vx: 0,
          vy: 0,
          rot: (pi % 2 === 0 ? -0.14 : 0.14),
          vrot: 0,
          wobble: 0,
          radius: 23,
          color: getRingColor(rs, pi, isG),
          isGold: isG,
          hookedPeg: -1,
          slotIndex: -1,
          lockTimer: 0
        });
      }
    } else {
      // Build peg-clear floor pockets so ZERO rings spawn intersecting peg shafts on frame 0!
      var pockets = [];
      for (var px = 52; px <= W - 52; px += 12) {
        var okPeg = true;
        for (var pk = 0; pk < state.pegs.length; pk++) {
          if (Math.abs(px - state.pegs[pk].x) < 38) { okPeg = false; break; }
        }
        if (okPeg) pockets.push(px);
      }
      for (var i = 0; i < state.totalRings; i++) {
        var pIdx = Math.min(pockets.length - 1, Math.floor(((i + 0.5) / state.totalRings) * pockets.length));
        var rx = pockets.length > 0 ? pockets[pIdx] : (56 + ((i + 0.5) / state.totalRings) * (W - 112));
        var ry = arenaH - 58 - (i % 3) * 12;
        state.rings.push({
          id: i,
          x: Math.max(46, Math.min(W - 46, rx)),
          y: Math.max(66, Math.min(arenaH - 56, ry)),
          vx: 0,
          vy: 0,
          rot: (i % 2 === 0 ? -0.18 : 0.18),
          vrot: 0,
          wobble: 0,
          radius: 23,
          color: getRingColor(rs, i, i === state.totalRings - 1),
          isGold: i === state.totalRings - 1,
          hookedPeg: -1,
          slotIndex: -1,
          lockTimer: 0
        });
      }
    }

    var hLabels = [];
    if (Math.abs(state.stageCurrent) >= 20) hLabels.push(L.hazardCurrent);
    if (state.stageMoveAmp > 0) hLabels.push(L.hazardMoving);
    if (state.bumpers.length > 0) hLabels.push(L.hazardBumper);
    if (elHazardBadge) {
      if (hLabels.length > 0 && state.runMode !== 'pvp' && state.runMode !== 'boss') {
        elHazardBadge.textContent = hLabels.join(' · ');
        elHazardBadge.classList.remove('hidden');
        if (canvasWrap) canvasWrap.classList.add('has-hazard');
      } else {
        elHazardBadge.classList.add('hidden');
        if (canvasWrap) canvasWrap.classList.remove('has-hazard');
      }
    }

    syncHud();
    syncMetaHud();
    if (state.runMode === 'pvp') {
      elTapCoach.textContent = L.pvp.coach;
    } else if (state.runMode === 'boss') {
      elTapCoach.textContent = L.bossCoachFmt(state.bossProfile.name, state.totalRings);
    } else {
      elTapCoach.textContent = L.coachFmt(state.totalRings, state.duration);
    }
    elTapCoach.classList.remove('hidden');
    elComboToast.classList.add('hidden');
    elResult.classList.add('hidden');
  }

  function resetFullRunMeta() {
    SFX.cancelPending();
    if (state.toastTimer) { clearTimeout(state.toastTimer); state.toastTimer = null; }
    state.phase = 'ready';
    state.clearedRun = false;
    state.reportSettled = false;
    state.settledResult = null;
    state.doubleCombos = 0;
    state.runRingsHooked = 0;
    state.runGolds = 0;
    state.pumps = 0;
    if (elVaultModal) elVaultModal.classList.add('hidden');
    if (elShareTextBox) elShareTextBox.classList.add('hidden');
  }

  function startDailyRun(deterministic) {
    state.runMode = 'daily';
    state.activeShellId = meta.equippedShell;
    resetFullRunMeta();
    var rng = makePrng(hashSeedStr('yumo-aqua-daily-' + getTodayKey()));
    var presets = [
      [{ x: 168, y: 274 }, { x: 332, y: 312 }],
      [{ x: 148, y: 296 }, { x: 352, y: 268 }],
      [{ x: 184, y: 264 }, { x: 316, y: 264 }]
    ];
    var pick = deterministic ? presets[0] : presets[Math.floor(rng() * presets.length)];
    var dailyCur = deterministic ? 0 : (rng() > 0.5 ? 16 : -16);
    buildBoardEntities({ rings: 8, time: 30.0, current: dailyCur, moveAmp: 0, bumpers: [], pegs: pick, jitter: !deterministic }, rng);
  }

  function startStageRun(stageId) {
    var st = CAMP.STAGE_MAP[stageId] || CAMP.ALL_STAGES[0];
    if (!st) return;
    state.runMode = 'stage';
    state.activeStageId = st.id;
    state.activeShellId = st.shellId;
    resetFullRunMeta();
    buildBoardEntities(st, null);
    showUiToast(L.stageToastFmt(st.num, st.name));
  }

  function buildEndlessWave(waveIdx) {
    var worldOrder = ['snowglobe', 'cny_koi', 'retro99', 'coral_reef', 'abyss_glow', 'golden_palace'];
    state.activeShellId = worldOrder[waveIdx % worldOrder.length];
    var rings = Math.min(11, 7 + Math.floor(waveIdx / 2));
    var timeLim = Math.max(18, 25 - Math.floor(waveIdx * 0.6));
    var cur = (waveIdx >= 1) ? ((waveIdx % 2 === 0 ? 1 : -1) * Math.min(58, 18 + waveIdx * 6)) : 0;
    var moveAmp = (waveIdx >= 2) ? Math.min(44, 16 + waveIdx * 4) : 0;
    var bumpers = (waveIdx >= 3) ? [{ x: 250, y: 214, r: 22 }] : [];
    var pegs = (waveIdx % 3 === 2)
      ? [{ x: 128, y: 296 }, { x: 250, y: 264 }, { x: 372, y: 296 }]
      : [{ x: 162, y: 278 }, { x: 338, y: 292 }];
    state.endlessWaveIdx = waveIdx;
    state.phase = 'ready';
    buildBoardEntities({ rings: rings, time: timeLim, current: cur, moveAmp: moveAmp, bumpers: bumpers, pegs: pegs, jitter: true }, null);
  }

  function startEndlessRun() {
    state.runMode = 'endless';
    state.endlessHearts = 3;
    state.endlessWaves = 0;
    state.endlessWaveIdx = 0;
    resetFullRunMeta();
    buildEndlessWave(0);
    showUiToast(L.endlessToast);
  }

  function startPvpRun() {
    state.runMode = 'pvp';
    state.activeShellId = meta.equippedShell;
    disarmPvpExit();
    resetFullRunMeta();
    buildBoardEntities({ rings: 9, time: 45.0, current: 0, moveAmp: 0, bumpers: [] }, null);
    renderFrame(0);
  }

  function refreshChampionProfile(onDone) {
    B.getTopChampion(1).then(function (res) {
      if (res && res.ok && res.nickname) {
        var sc = Number(res.score || 0);
        var tSec = (sc >= 1000) ? Math.max(16.0, Math.min(26.0, 30.0 - (sc - 1000) / 100.0 + 3.5)) : 22.0;
        state.bossProfile = {
          name: String(res.nickname).slice(0, 14),
          score: sc || 2200,
          targetSec: Math.round(tSec * 10) / 10,
          source: res.source || 'live'
        };
      }
      if (typeof onDone === 'function') onDone();
    }, function () {
      if (typeof onDone === 'function') onDone();
    });
  }

  function startBossRun() {
    state.runMode = 'boss';
    state.activeShellId = meta.equippedShell;
    resetFullRunMeta();
    var targetLim = state.bossProfile.targetSec || 22.0;
    if (state.bossFollowBonus) targetLim += 1.5;
    buildBoardEntities({
      rings: 9,
      time: targetLim,
      current: 26,
      moveAmp: 16,
      bumpers: [],
      pegs: [{ x: 162, y: 280 }, { x: 338, y: 280 }],
      jitter: false
    }, null);
    if (state.bossFollowBonus) {
      showUiToast(L.bossFollowBonusToast);
    }
    refreshChampionProfile(function () {
      if (state.runMode === 'boss') {
        if (state.phase === 'ready') {
          state.duration = (state.bossProfile.targetSec || 22.0) + (state.bossFollowBonus ? 1.5 : 0);
          state.timeLeft = state.duration;
        }
        syncHud();
      }
    });
    renderFrame(0);
  }

  function pulsePumpVisual(side) {
    var btn = side === 'left' ? elPumpLeft : (side === 'right' ? elPumpRight : (side === 'p2_left' ? elP2LeftBtn : elP2RightBtn));
    if (!btn) return;
    btn.classList.add('pressed');
    if (pumpTimers[side]) clearTimeout(pumpTimers[side]);
    pumpTimers[side] = setTimeout(function () {
      btn.classList.remove('pressed');
      pumpTimers[side] = null;
    }, 95);
  }

  function findNearestPegX(rx, ownerFilter) {
    var bestX = W * 0.5;
    var bestD = 99999;
    for (var i = 0; i < state.pegs.length; i++) {
      if (ownerFilter && state.pegs[i].owner !== ownerFilter) continue;
      var d = Math.abs(state.pegs[i].x - rx);
      if (d < bestD) { bestD = d; bestX = state.pegs[i].x; }
    }
    return bestX;
  }

  function spawnSoapBlinds(targetHalf, count) {
    // targetHalf: 'top' (for P2), 'bottom' (for P1), 'full' (for Boss)
    var n = count || 5;
    for (var i = 0; i < n; i++) {
      var bx = 74 + ((i + 0.5) / n) * (W - 148) + (Math.random() - 0.5) * 36;
      var by = targetHalf === 'top'
        ? (95 + Math.random() * Math.max(110, arenaH * 0.25))
        : (targetHalf === 'bottom' ? (arenaH - 95 - Math.random() * Math.max(110, arenaH * 0.25)) : (160 + Math.random() * 250));
      state.soapBlinds.push({
        x: Math.max(58, Math.min(W - 58, bx)),
        y: Math.max(70, Math.min(arenaH - 80, by)),
        r: 36 + Math.random() * 14,
        vx: (Math.random() - 0.5) * 28,
        vy: (Math.random() - 0.5) * 22,
        life: 2.9,
        maxLife: 2.9,
        phase: Math.random() * 6.28
      });
    }
    if (state.soapBlinds.length > 12) state.soapBlinds.splice(0, state.soapBlinds.length - 12);
  }

  function popSoapAt(tankX, tankY) {
    for (var i = state.soapBlinds.length - 1; i >= 0; i--) {
      var sb = state.soapBlinds[i];
      var dx = tankX - sb.x;
      var dy = tankY - sb.y;
      if (dx * dx + dy * dy <= (sb.r + 22) * (sb.r + 22)) {
        state.soapBlinds.splice(i, 1);
        SFX.playSoapPop();
        B.haptic('light');
        for (var k = 0; k < 8; k++) {
          pushBubble({
            x: sb.x + (Math.random() - 0.5) * 24,
            y: sb.y + (Math.random() - 0.5) * 24,
            vx: (Math.random() - 0.5) * 140,
            vy: (Math.random() - 0.5) * 140,
            r: 3 + Math.random() * 3.5,
            life: 0.48,
            rainbow: true
          });
        }
        return true;
      }
    }
    return false;
  }

  function knockOffUnlockingRings(attackerOwner, blastStrength, laneNozX) {
    var knocked = 0;
    var isLaneShot = typeof laneNozX === 'number';
    if (isLaneShot) {
      var lastAt = attackerOwner === 1 ? state.lastStealP1At : state.lastStealP2At;
      if (state.elapsed - lastAt < 1.4) return 0;
    }
    for (var i = 0; i < state.rings.length; i++) {
      var r = state.rings[i];
      if (r.hookedPeg < 0 || r.lockTimer <= 0) continue;
      var pg = state.pegs[r.hookedPeg];
      if (!pg || pg.owner === attackerOwner) continue;
      if (isLaneShot && Math.abs(laneNozX - pg.x) > 95) continue;
      // Pop rival ring right off the peg tip before it locks!
      var idxInPeg = pg.hooked.indexOf(r.id);
      if (idxInPeg >= 0) pg.hooked.splice(idxInPeg, 1);
      for (var s = 0; s < pg.hooked.length; s++) {
        for (var k = 0; k < state.rings.length; k++) {
          if (state.rings[k].id === pg.hooked[s]) state.rings[k].slotIndex = s;
        }
      }
      r.hookedPeg = -1;
      r.slotIndex = -1;
      r.lockTimer = 0;
      r.y = pg.inverted ? (pg.topY + 28) : (pg.topY - 28);
      r.vy = pg.inverted ? (230 * blastStrength) : (-230 * blastStrength);
      r.vx = (Math.random() > 0.5 ? 1 : -1) * (145 + Math.random() * 85);
      r.vrot = (Math.random() > 0.5 ? 1 : -1) * 7.2;
      knocked += 1;
      if (attackerOwner === 1) { state.pvpStealsP1 += 1; state.lastStealP1At = state.elapsed; }
      else { state.pvpStealsP2 += 1; state.lastStealP2At = state.elapsed; }
      state.stealBeams.push({
        x: pg.x,
        fromY: attackerOwner === 1 ? (arenaH - 36) : 36,
        toY: pg.topY,
        color: attackerOwner === 1 ? '#38bdf8' : '#fb7185',
        life: 0.45,
        maxLife: 0.45
      });
      SFX.playRingSteal();
      B.haptic('heavy');
      pushFloatPop({ x: pg.x, y: pg.topY, text: L.pvp.stealPop, color: '#fde047', life: 1.15 });
      showUiToast(L.pvp.stealToast(attackerOwner === 1 ? L.pvp.p1Tag : L.pvp.p2Tag));
      if (isLaneShot) break;
    }
    if (knocked > 0) syncPvpHud();
    return knocked;
  }

  function triggerSabotage(playerNum) {
    if (state.runMode !== 'pvp' || state.phase === 'finished' || isModalOpen()) return;
    if (state.phase === 'ready') {
      state.phase = 'playing';
      elTapCoach.classList.add('hidden');
      hideUiToast();
    }
    if (playerNum === 1 && (state.p1SabCharge < 100 || state.p1SabWaveTimer > 0 || state.p1SabCooldown > 0)) return;
    if (playerNum === 2 && (state.p2SabCharge < 100 || state.p2SabWaveTimer > 0 || state.p2SabCooldown > 0)) return;

    if (playerNum === 1) {
      state.p1SabCharge = 0;
      state.p1SabWaveTimer = 1.75;
      state.p1SabCooldown = 5.5;
      spawnSoapBlinds('top', 6);
    } else {
      state.p2SabCharge = 0;
      state.p2SabWaveTimer = 1.75;
      state.p2SabCooldown = 5.5;
      spawnSoapBlinds('bottom', 6);
    }
    state.pvpSabsUsed += 1;
    state.shakeTime = 0.22;
    SFX.playSabotageWave();
    B.haptic('heavy');
    knockOffUnlockingRings(playerNum, 1.35, null);

    // Scatter opponent-half loose rings immediately!
    for (var i = 0; i < state.rings.length; i++) {
      var r = state.rings[i];
      if (r.hookedPeg >= 0) continue;
      var inOppHalf = (playerNum === 1) ? (r.y < arenaH * 0.56) : (r.y > arenaH * 0.44);
      if (inOppHalf) {
        r.vx = (Math.random() > 0.5 ? 1 : -1) * (220 + Math.random() * 130);
        r.vy = (playerNum === 1 ? 165 : -165);
        r.vrot += (Math.random() > 0.5 ? 6 : -6);
      }
    }
    showUiToast(L.pvp.sabToast(playerNum === 1 ? L.pvp.p1Tag : L.pvp.p2Tag));
    syncPvpHud();
  }

  function isP2DeckRotated() {
    if (!elPvpP2Deck || typeof window.getComputedStyle !== 'function') return true;
    var tr = window.getComputedStyle(elPvpP2Deck).transform;
    return !!(tr && tr !== 'none');
  }

  function fireJet(side) {
    if (isModalOpen()) return;
    SFX.unlock();
    if (state.phase === 'finished' || (state.pendingFinishTimer > 0 && state.runMode !== 'pvp')) return;
    var justStarted = false;
    if (state.phase === 'ready') {
      state.phase = 'playing';
      justStarted = true;
      elTapCoach.classList.add('hidden');
      hideUiToast();
    }

    var isP2 = (side === 'p2_left' || side === 'p2_right');
    if (isP2 && state.runMode !== 'pvp') return;
    state.pumps += 1;

    // Tap-Cadence Pressure Differentiation using simulation elapsed seconds (consistent across live play & headless sim!)
    var nowSec = state.elapsed;
    var hasPrev = hasOwn(lastPumpMsByChan, side);
    var dtTap = hasPrev ? (nowSec - lastPumpMsByChan[side]) : 9.9;
    lastPumpMsByChan[side] = nowSec;
    var prevCharge = rapidChargeByChan[side] || 0;
    var charge = (hasPrev && dtTap >= 0 && dtTap <= 0.26) ? Math.min(1.0, prevCharge + 0.34) : Math.max(0, prevCharge - 0.55);
    rapidChargeByChan[side] = charge;
    var isPvp = (state.runMode === 'pvp');
    var pressureMul = (!hasPrev || dtTap > 0.26) ? (isPvp ? 0.92 : 0.94) : (isPvp ? (1.00 + charge * 0.18) : (1.04 + charge * 0.24));

    var sh = getShellObj();
    var effJetLv = (state.runMode === 'daily' || isPvp) ? 0 : meta.jetLevel;
    SFX.playWaterJet(side, sh.pitchMul, effJetLv, false, side, pressureMul);
    B.haptic('light');
    pulsePumpVisual(side);

    // Align P2 nozzle X dynamically with whether #pvpP2Deck is rotated 180deg (mobile tabletop) or upright (desktop & mobile landscape)!
    var nozX, nozY, dirY, swirlSign;
    if (!isP2) {
      nozX = (side === 'left') ? 96 : (W - 96);
      nozY = arenaH - 34;
      dirY = -1;
      swirlSign = (side === 'left') ? 1 : -1;
      if (side === 'left') { state.leftJetGlow = 1.0; state.vortexL = Math.min(2.2, state.vortexL + 0.72 * pressureMul); }
      else { state.rightJetGlow = 1.0; state.vortexR = Math.min(2.2, state.vortexR + 0.72 * pressureMul); }
    } else {
      var p2Rotated = isP2DeckRotated();
      nozX = (side === 'p2_left') ? (p2Rotated ? (W - 96) : 96) : (p2Rotated ? 96 : (W - 96));
      nozY = 34;
      dirY = 1;
      swirlSign = (nozX < W * 0.5) ? 1 : -1;
      // Route glow & vortex cell strictly by physical nozzle side (W-96 = p2LeftJetGlow/vortexP2L, 96 = p2RightJetGlow/vortexP2R)
      if (nozX > W * 0.5) { state.p2LeftJetGlow = 1.0; state.vortexP2L = Math.min(2.2, state.vortexP2L + 0.72 * pressureMul); }
      else { state.p2RightJetGlow = 1.0; state.vortexP2R = Math.min(2.2, state.vortexP2R + 0.72 * pressureMul); }
    }

    spookKoiNear(nozX, nozY, 0.55 * pressureMul);
    pushRipple({ x: nozX, y: isP2 ? 46 : (arenaH - 46), r: 10, life: 1.0 });

    var bubCount = Math.round((14 + effJetLv * 2) * (0.85 + 0.35 * pressureMul));
    for (var b = 0; b < bubCount; b++) {
      pushBubble({
        x: nozX + (Math.random() - 0.5) * 48,
        y: nozY + dirY * (6 + Math.random() * 58),
        vx: swirlSign * 45 + (Math.random() - 0.5) * 95,
        vy: dirY * (isPvp ? (175 + Math.random() * 190) : (230 + Math.random() * 250)) * pressureMul,
        r: 2.5 + Math.random() * 5.0,
        life: 0.62 + Math.random() * 0.52,
        rainbow: sh.id === 'cny_koi' && (b % 5 === 0)
      });
    }

    if (isPvp) {
      if (!isP2) {
        if (state.p1SabWaveTimer <= 0 && state.p1SabCooldown <= 0) state.p1SabCharge = Math.min(100, state.p1SabCharge + 4.5);
      } else {
        if (state.p2SabWaveTimer <= 0 && state.p2SabCooldown <= 0) state.p2SabCharge = Math.min(100, state.p2SabCharge + 4.5);
      }
      // Lane-aligned max-surge jet knocks off ONLY the opposite-lane wobbling rival ring (with 1.4s cooldown)!
      if (charge >= 0.72) {
        knockOffUnlockingRings(isP2 ? 2 : 1, 1.05, nozX);
      }
    }

    var liftMul = (1 + effJetLv * 0.055) * pressureMul;
    var funnelGain = isPvp ? 72 : ((effJetLv * 18) + (pressureMul < 0.98 ? 26 : 0));
    var reach = isPvp ? Math.round(arenaH * 0.58) : 460;
    var midY = arenaH * 0.5;
    var ownPegTopY = (isPvp && state.pegs.length >= 4) ? (isP2 ? state.pegs[2].topY : state.pegs[0].topY) : 274;

    for (var i = 0; i < state.rings.length; i++) {
      var r = state.rings[i];
      if (r.hookedPeg >= 0) {
        var pg = state.pegs[r.hookedPeg];
        var isTop = pg && r.slotIndex === pg.hooked.length - 1;
        r.wobble = swirlSign * (isTop ? 0.24 : 0.10);
        continue;
      }
      // In 2P mode, regular jets act strictly on your own half (center Gold Crown Ring is contested via symmetric vortex tug-of-war!)
      if (isPvp) {
        if (r.isGold && Math.abs(r.y - midY) < 34) continue;
        var inMyDomain = isP2 ? (r.y < midY) : (r.y > midY);
        if (!inMyDomain) continue;
      }
      var dx = r.x - nozX;
      var dy = r.y - nozY;
      var dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < reach) {
        var falloff = Math.pow(1 - dist / reach, 1.15);
        var travelDenom = isPvp ? (arenaH * 0.48) : H;
        var travelProg = Math.max(0, Math.min(1, Math.abs(r.y - nozY) / travelDenom));
        var pastTip = isPvp ? (isP2 ? (r.y > ownPegTopY - 10) : (r.y < ownPegTopY + 10)) : (travelProg > 0.24);
        var highDome = isPvp ? (isP2 ? (r.y > ownPegTopY + 24) : (r.y < ownPegTopY - 24)) : false;
        var swirlIn = swirlSign * (isPvp ? (pastTip ? 132 : 34) : (84 + 146 * travelProg));
        var rawLift = dirY * (isPvp ? (250 + 185 * falloff) : (395 + 290 * falloff)) * liftMul;
        // Once a 2P ring is already floating above your peg tip, the jet curls it inward instead of pinning it to the midline forever!
        var lift = highDome ? (rawLift * 0.14) : rawLift;
        var funnel = 0;
        if (funnelGain > 0 && pastTip) {
          var targetPegX = findNearestPegX(r.x, isP2 ? 2 : 1);
          funnel = Math.max(-1, Math.min(1, (targetPegX - r.x) / 80)) * funnelGain * (0.5 + 0.5 * falloff);
        }
        r.vy = Math.max(-MAX_SPEED, Math.min(MAX_SPEED, r.vy + lift * (0.44 + 0.56 * falloff)));
        r.vx = Math.max(-MAX_SPEED, Math.min(MAX_SPEED, r.vx + (swirlIn + dx * 0.16 + funnel) * (highDome ? 0.65 : falloff) + (Math.random() - 0.5) * 26));
        r.vrot += swirlSign * 4.0 * falloff;
      }
    }
    if (isPvp) syncPvpHud();
    else if (justStarted) syncHud();
    else syncTimerHud();
  }

  function estimateBeatPct(cleared, rings, total, used) {
    if (!cleared) return Math.max(10, Math.min(62, Math.round((rings / Math.max(1, total)) * 60)));
    if (used <= 10.0) return 99;
    if (used <= 13.5) return 95;
    if (used <= 17.5) return 87;
    if (used <= 22.0) return 75;
    return 64;
  }

  function encodeRankScore(cleared, rings, used) {
    if (cleared) return Math.round(1000 + Math.max(0, 30.0 - used) * 100);
    return rings * 100;
  }

  function refreshResultCard() {
    var rings = countHooked();
    var cleared = state.clearedRun;
    var isEndless = state.runMode === 'endless';
    var isPvp = state.runMode === 'pvp';
    var isBoss = state.runMode === 'boss';
    var used = cleared ? Math.max(1.0, state.elapsed - state.bonusSec) : state.duration;
    var timeRemain = Math.max(0, state.duration + state.bonusSec - state.elapsed);

    var sr = state.settledResult;
    if (!state.reportSettled || !sr) {
      var earnedCoins = 0, dailyBonus = 0, chestBonus = 0, starsGained = 0, stageStars = 0;
      var passedFloor = isPvp
        ? true
        : (isBoss ? cleared : (isEndless ? (state.endlessWaves >= 1) : (state.runMode === 'stage' ? cleared : (cleared || rings >= 3))));
      var rewardReason = 'ok';
      var isNewPb = false;
      var isNewEndlessPb = false;

      if (!passedFloor) {
        rewardReason = isBoss ? 'boss_fail' : (isEndless ? 'endless_zero' : (state.runMode === 'stage' ? 'stage_fail' : 'min_rings'));
      } else {
        meta.totalRingsHooked += state.runRingsHooked;
        meta.totalCombos += state.doubleCombos;
        meta.totalGolds += state.runGolds;

        if (isPvp) {
          meta.pvpMatches = (meta.pvpMatches || 0) + 1;
          earnedCoins = Math.min(125, 45 + (state.pvpStealsP1 + state.pvpStealsP2) * 8);
        } else if (isBoss) {
          meta.bossWins = (meta.bossWins || 0) + 1;
          earnedCoins = 120 + Math.round(timeRemain * 4);
        } else if (isEndless) {
          earnedCoins = Math.min(340, state.endlessWaves * 46);
          if (state.endlessWaves > meta.bestEndless) {
            isNewEndlessPb = true;
            meta.bestEndless = state.endlessWaves;
          }
        } else if (state.runMode === 'stage') {
          var stObj = CAMP.STAGE_MAP[state.activeStageId] || CAMP.ALL_STAGES[0];
          var wNum = Math.floor(stObj.index / 6) + 1;
          stageStars = (timeRemain >= stObj.star3 && state.goldHooked) ? 3 : (timeRemain >= stObj.star2 ? 2 : 1);
          earnedCoins = 12 + wNum * 4 + stageStars * 6;
          var prev = meta.stages[stObj.id];
          var prevSt = prev ? prev.stars : 0;
          if (!prev) earnedCoins += 30;
          if (stageStars > prevSt) {
            starsGained = stageStars - prevSt;
            earnedCoins += starsGained * 22;
            meta.stages[stObj.id] = { stars: stageStars, bestTime: Math.min(prev ? prev.bestTime : 99, Math.round(used * 100) / 100) };
          } else if (prev && used < prev.bestTime) {
            meta.stages[stObj.id].bestTime = Math.round(used * 100) / 100;
          }
        } else {
          earnedCoins = cleared ? (32 + Math.round(timeRemain * 1.4)) : Math.min(20, rings * 2);
          if (cleared) {
            var todayNum = getLocalDayNum();
            if (meta.lastDailyDayNum !== todayNum) {
              var nextStreak = (meta.lastDailyDayNum === todayNum - 1) ? (meta.dailyStreak + 1) : 1;
              meta.dailyStreak = nextStreak;
              if (nextStreak > (meta.bestDailyStreak || 0)) meta.bestDailyStreak = nextStreak;
              meta.lastDailyDayNum = todayNum;
              meta.dailyWins += 1;
              dailyBonus = 90 + nextStreak * 20;
              chestBonus = nextStreak % 7 === 0 ? 420 : (nextStreak % 3 === 0 ? 180 : 0);
              earnedCoins += dailyBonus + chestBonus;
            }
            if (meta.bestTime === 0 || used < meta.bestTime) {
              isNewPb = true;
              meta.bestTime = Math.round(used * 100) / 100;
            }
          }
        }
        meta.coins += earnedCoins;
      }

      if (isPvp) {
        var loserTag = state.pvpWinner === 1 ? L.pvp.p2Tag : L.pvp.p1Tag;
        var winnerTag = state.pvpWinner === 1 ? L.pvp.p1Tag : L.pvp.p2Tag;
        var bets = (state.pvpWinner === 0)
          ? [L.pvp.drawBet]
          : (typeof L.pvp.betsFmt === 'function' ? L.pvp.betsFmt(loserTag, winnerTag) : [L.pvp.drawBet]);
        state.pvpBetText = bets[Math.floor(Math.random() * Math.max(1, bets.length))] || '';
      }

      sr = {
        earnedCoins: earnedCoins, dailyBonus: dailyBonus, chestBonus: chestBonus,
        starsGained: starsGained, stageStars: stageStars, rewardReason: rewardReason,
        isNewPb: isNewPb, isNewEndlessPb: isNewEndlessPb, passedFloor: passedFloor, used: used
      };
      state.settledResult = sr;
      state.reportSettled = true;
      saveMeta();
      syncMetaHud();

      // Sync 7-Game Shared Pass strictly on floor-verified completions!
      if (passedFloor) {
        var passScore = isPvp ? (Math.max(state.p1Score, state.p2Score) * 200) : (isEndless ? (state.endlessWaves * 300) : encodeRankScore(cleared, rings, used));
        try { B.syncSharedPass(GAME_SLUG, passScore); } catch (e) {}
      }

      if (state.xhsRankAvailable && (state.runMode === 'daily' || state.runMode === 'boss') && passedFloor) {
        var lbBoard = state.runMode === 'boss' ? 2 : 1;
        var lbScore = encodeRankScore(cleared, rings, used);
        var noteStr = cleared ? (used.toFixed(2) + 's') : (rings + '/' + state.totalRings);
        B.submitScore(lbBoard, lbScore, noteStr).then(function (res) {
          if (res && res.hidden && lbBoard === 1 && elRankOpenBtn) {
            state.xhsRankAvailable = false;
            elRankOpenBtn.classList.add('hidden');
          }
        });
      }
    }

    var sh = getShellObj();
    if (elResShellPill) elResShellPill.textContent = sh.name;

    if (isPvp) {
      recomputePvpScores();
      var totalSteals = state.pvpStealsP1 + state.pvpStealsP2;
      var scoreDiff = Math.abs(state.p1Score - state.p2Score);
      var winHeadline = state.pvpWinner === 1 ? L.pvp.winBlueHeadline
        : (state.pvpWinner === 2 ? L.pvp.winRedHeadline : L.pvp.drawHeadline);
      var winBeat = state.pvpWinner === 1 ? L.pvp.winBlueBeat(scoreDiff)
        : (state.pvpWinner === 2 ? L.pvp.winRedBeat(scoreDiff) : L.pvp.drawBeat);
      var pvpStamp = totalSteals >= 2 ? L.pvp.stampSabotage : L.pvp.stampDuel;
      var countUnit = (L.result.countUnit !== undefined) ? L.result.countUnit : L.result.pumpsUnit;
      if (elResSeries) elResSeries.textContent = L.result.seriesPvp();
      elResBrand.textContent = L.result.brandPvp;
      elResSub.textContent = L.result.sub;
      elResMainLabel.textContent = L.result.pvpLabel;
      elResMainVal.textContent = state.p1Score + ' : ' + state.p2Score;
      if (elResBeatLine) elResBeatLine.textContent = winBeat;
      elResStamp.textContent = pvpStamp;
      elResStamp.className = 'result-stamp gold';
      if (elResPbBadge) elResPbBadge.classList.add('hidden');
      if (elResCoinsBanner) {
        elResCoinsBanner.textContent = L.coinsEarnedFmt(sr.earnedCoins, meta.coins, 0, 0, 0, 'ok');
        elResCoinsBanner.classList.remove('hidden');
      }
      if (elResTally) {
        clearEl(elResTally);
        for (var t2 = 0; t2 < state.rings.length; t2++) {
          var r2 = state.rings[t2];
          var ownCls = ' missed';
          if (r2.hookedPeg >= 0 && state.pegs[r2.hookedPeg]) {
            ownCls = state.pegs[r2.hookedPeg].owner === 1 ? ' p1-owned' : ' p2-owned';
          }
          var d2 = mkEl('span', 'tally-ring' + ownCls + (r2.isGold ? ' is-gold-pip' : ''));
          if (ownCls === ' missed') d2.style.borderColor = r2.color;
          elResTally.appendChild(d2);
        }
      }
      clearEl(elResStats);
      var pRows = [
        [L.pvp.p1Tag + ' vs ' + L.pvp.p2Tag, state.p1Score + ' : ' + state.p2Score, true],
        [L.result.statPvpSteals, totalSteals + countUnit, totalSteals > 0],
        [L.result.statPvpSabs, state.pvpSabsUsed + countUnit, state.pvpSabsUsed > 0],
        [L.result.statPumps, state.pumps + L.result.pumpsUnit, false]
      ];
      for (var pk = 0; pk < pRows.length; pk++) {
        var pr = mkEl('div', 'stat-row' + (pRows[pk][2] ? ' gold-row' : ''));
        pr.appendChild(mkEl('span', '', pRows[pk][0]));
        pr.appendChild(mkEl('span', '', pRows[pk][1]));
        elResStats.appendChild(pr);
      }
      elResVerdict.textContent = winHeadline;
      elResDare.textContent = state.pvpBetText;
      elReplayBtn.textContent = L.result.replayBtn;
      elSwitchShellBtn.textContent = L.pvp.exitBtn;
      if (elResVaultBtn && elResVaultBtn.childNodes[0]) elResVaultBtn.childNodes[0].nodeValue = L.result.vaultBtn;
      if (elCopyResultBtn) elCopyResultBtn.textContent = state.xhsShareAvailable ? (L.shareCardBtn || L.copyPvpBtn) : L.copyPvpBtn;
      state.lastShareText = L.result.makePvpShareText(winHeadline, state.p1Score, state.p2Score, totalSteals, state.pvpBetText);
      return;
    }

    var v = isBoss
      ? (cleared
          ? { stamp: L.bossWinStamp, gold: true, text: L.bossWinToast, dare: L.bossWinDare(state.bossProfile.name, sr.used.toFixed(2)) }
          : { stamp: L.bossLoseStamp, gold: false, text: L.bossLoseVerdict(state.bossProfile.name, Math.max(1, state.totalRings - rings)), dare: L.bossLoseDare(state.bossProfile.name, rings, state.totalRings) })
      : L.result.verdict(cleared, rings, state.totalRings, sr.used, state.pumps, isEndless, state.endlessWaves);

    if (elResSeries) {
      if (isBoss) elResSeries.textContent = L.result.seriesBoss(state.bossProfile.name);
      else if (isEndless) elResSeries.textContent = L.result.seriesEndless(state.endlessWaves, meta.bestEndless);
      else if (state.runMode === 'stage') {
        var stR = CAMP.STAGE_MAP[state.activeStageId] || CAMP.ALL_STAGES[0];
        var stStr = (sr.stageStars >= 1 ? '★' : '☆') + (sr.stageStars >= 2 ? '★' : '☆') + (sr.stageStars >= 3 ? '★' : '☆');
        elResSeries.textContent = L.result.seriesStage(stR.num, stStr);
      } else elResSeries.textContent = L.result.seriesDaily(getTodayKey());
    }
    elResBrand.textContent = isBoss ? L.result.brandBoss : (isEndless ? L.result.brandEndless : L.result.brand);
    elResSub.textContent = L.result.sub;
    elResMainLabel.textContent = isEndless ? L.result.endlessLabel : (cleared ? L.result.clearedLabel : L.result.partialLabel);
    elResMainVal.textContent = isEndless
      ? (state.endlessWaves + ((state.endlessWaves === 1 && L.waveUnitSingle) ? L.waveUnitSingle : L.waveUnit))
      : (cleared ? (sr.used.toFixed(2) + 's') : (rings + ' / ' + state.totalRings));
    if (elResBeatLine) {
      elResBeatLine.textContent = isEndless
        ? (L.result.statRings + L.colon + state.runRingsHooked)
        : L.result.beatFmt(estimateBeatPct(cleared, rings, state.totalRings, sr.used));
    }
    elResStamp.textContent = v.stamp;
    elResStamp.className = 'result-stamp' + (v.gold ? ' gold' : '');

    if (elResPbBadge) {
      if (isEndless && meta.bestEndless > 0) {
        elResPbBadge.textContent = sr.isNewEndlessPb ? L.pbEndlessNewFmt(meta.bestEndless) : L.pbEndlessKeepFmt(meta.bestEndless);
        elResPbBadge.classList.remove('hidden');
      } else if (sr.isNewPb) {
        elResPbBadge.textContent = L.pbNewFmt(meta.bestTime.toFixed(2));
        elResPbBadge.classList.remove('hidden');
      } else {
        elResPbBadge.classList.add('hidden');
      }
    }
    if (elResCoinsBanner) {
      elResCoinsBanner.textContent = L.coinsEarnedFmt(sr.earnedCoins, meta.coins, sr.dailyBonus, sr.chestBonus, sr.starsGained, sr.rewardReason);
      elResCoinsBanner.classList.remove('hidden');
    }

    if (elResTally) {
      clearEl(elResTally);
      if (isEndless) {
        var rsEnd = getRingSetObj();
        var showDots = Math.max(5, Math.min(10, state.runRingsHooked || 5));
        for (var te = 0; te < showDots; te++) {
          var dEnd = mkEl('span', 'tally-ring' + (te < state.runRingsHooked ? '' : ' missed'));
          dEnd.style.borderColor = getRingColor(rsEnd, te, te === showDots - 1 && state.runGolds > 0);
          elResTally.appendChild(dEnd);
        }
      } else {
        for (var t = 0; t < state.rings.length; t++) {
          var dot = mkEl('span', 'tally-ring' + (state.rings[t].hookedPeg >= 0 ? '' : ' missed'));
          dot.style.borderColor = state.rings[t].color;
          elResTally.appendChild(dot);
        }
      }
    }

    clearEl(elResStats);
    var goldHitFlag = isEndless ? (state.runGolds > 0) : state.goldHooked;
    var jetDisp = state.runMode === 'daily' ? L.result.dailyFairJet : ('Lv.' + meta.jetLevel + ' / 5');
    var goldLbl = isEndless ? L.result.statGoldEndless : L.result.statGold;
    var goldVal = goldHitFlag ? (isEndless ? L.result.goldHitEndless : L.result.goldHit) : L.result.goldMiss;
    var rows = [
      [L.result.statRings, (isEndless ? state.runRingsHooked : (rings + ' / ' + state.totalRings)), false],
      [L.result.statPumps, state.pumps + L.result.pumpsUnit, false],
      [isBoss ? L.result.statBossTarget : L.result.statPace, isBoss ? (state.duration.toFixed(1) + 's') : jetDisp, (state.runMode !== 'daily' && meta.jetLevel > 0)],
      [goldLbl, goldVal, goldHitFlag]
    ];
    for (var k = 0; k < rows.length; k++) {
      var row = mkEl('div', 'stat-row' + (rows[k][2] ? ' gold-row' : ''));
      row.appendChild(mkEl('span', '', rows[k][0]));
      row.appendChild(mkEl('span', '', rows[k][1]));
      elResStats.appendChild(row);
    }

    elResVerdict.textContent = v.text;
    elResDare.textContent = v.dare;
    var hasNextStage = state.runMode === 'stage' && cleared && CAMP.STAGE_MAP[state.activeStageId] && (CAMP.STAGE_MAP[state.activeStageId].index + 1 < CAMP.ALL_STAGES.length);
    elReplayBtn.textContent = hasNextStage ? L.result.nextStageBtn : L.result.replayBtn;
    elSwitchShellBtn.textContent = L.result.switchShellBtn;
    if (elResVaultBtn && elResVaultBtn.childNodes[0]) elResVaultBtn.childNodes[0].nodeValue = L.result.vaultBtn;
    if (elShareTextBox) elShareTextBox.classList.add('hidden');
    if (elCopyResultBtn) {
      elCopyResultBtn.textContent = state.xhsShareAvailable
        ? (L.shareCardBtn || L.copyBtn)
        : (isEndless ? (L.copyEndlessBtn || L.copyBtn) : (cleared ? L.copyHighBtn : L.copyBtn));
    }
    if (elRankOpenBtn) elRankOpenBtn.textContent = L.rankBtn;
    if (elRewardBtn) elRewardBtn.textContent = L.rewardBtn;

    var modeLabel = isEndless ? L.modeEndlessBtn : (state.runMode === 'stage' ? elShellName.textContent : sh.name);
    state.lastShareText = isBoss
      ? L.result.makeBossShareText(cleared, state.bossProfile.name, sr.used, rings, state.totalRings)
      : L.result.makeShareText(cleared, rings, state.totalRings, sr.used, state.pumps, v.stamp, modeLabel, isEndless, state.endlessWaves, state.runRingsHooked);
  }

  function finishRun(cleared) {
    if (state.phase === 'finished') return;

    if (state.runMode === 'pvp') {
      recomputePvpScores();
      state.pvpWinner = state.p1Score > state.p2Score ? 1 : (state.p2Score > state.p1Score ? 2 : 0);
      cleared = true;
    } else if (state.runMode === 'endless' && state.endlessHearts > 0) {
      if (cleared) {
        state.endlessWaves += 1;
        var healed = false;
        if (state.goldHooked && state.endlessHearts < 3) {
          state.endlessHearts += 1;
          healed = true;
          renderHeartsHud();
        }
        SFX.playFanfare(true);
        B.haptic('heavy');
        showUiToast(L.endlessWaveClearToast(state.endlessWaves, healed));
        buildEndlessWave(state.endlessWaveIdx + 1);
        return;
      } else {
        state.endlessHearts = Math.max(0, state.endlessHearts - 1);
        renderHeartsHud();
        if (state.endlessHearts > 0) {
          SFX.playFanfare(false);
          B.haptic('medium');
          showUiToast(L.endlessWaveFailToast(state.endlessHearts));
          buildEndlessWave(state.endlessWaveIdx);
          return;
        }
      }
    }

    state.phase = 'finished';
    state.clearedRun = !!cleared;
    state.pendingFinishTimer = 0;
    hideUiToast();
    updateBodyClasses();
    SFX.playFanfare(cleared);
    B.haptic(cleared ? 'heavy' : 'medium');
    syncHud();
    refreshResultCard();
    elResult.classList.remove('hidden');
  }

  function clampRingBoundsAndObstacles(r) {
    var isPvp = (state.runMode === 'pvp');
    var ceilingY = isPvp ? 58 : (getTopY() + 38);
    var floorY = isPvp ? (arenaH - 58) : (arenaH - 56);
    if (r.x < 42) { r.x = 42; r.vx = Math.abs(r.vx) * 0.62; }
    if (r.x > W - 42) { r.x = W - 42; r.vx = -Math.abs(r.vx) * 0.62; }
    if (r.y < ceilingY) {
      r.y = ceilingY;
      r.vy = Math.abs(r.vy) * (isPvp ? 0.26 : 0.48);
      if (isPvp) r.vx *= 0.86;
    }
    if (r.y > floorY) {
      r.y = floorY;
      r.vy = -Math.abs(r.vy) * (isPvp ? 0.26 : 0.25);
      r.vx *= 0.86;
    }
    // Zero-clipping peg shaft collision (full outer ring radius 29px + 6px peg half-width = 35px!)
    for (var p = 0; p < state.pegs.length; p++) {
      var pg = state.pegs[p];
      var distX = Math.abs(r.x - pg.x);
      var hitShaft = pg.inverted ? (r.y < pg.topY - 12) : (r.y > pg.topY + 12);
      if (hitShaft && distX < 35) {
        var sideSign = r.x < pg.x ? -1 : (r.x > pg.x ? 1 : ((r.id % 2 === 0) ? -1 : 1));
        r.x = pg.x + sideSign * 35;
        r.vx = sideSign * Math.max(28, Math.abs(r.vx) * 0.52);
      }
    }
    // 3D Coral/Pearl Bumper circular deflection
    for (var m = 0; m < state.bumpers.length; m++) {
      var bm = state.bumpers[m];
      var bdx = r.x - bm.x;
      var bdy = r.y - bm.y;
      var bdist = Math.sqrt(bdx * bdx + bdy * bdy) || 0.1;
      var minD = bm.r + r.radius * 0.72;
      if (bdist < minD) {
        var nx = bdx / bdist;
        var ny = bdy / bdist;
        r.x = bm.x + nx * minD;
        r.y = bm.y + ny * minD;
        var vn = r.vx * nx + r.vy * ny;
        if (vn < 0) {
          r.vx -= 1.65 * vn * nx;
          r.vy -= 1.65 * vn * ny;
        }
      }
    }
  }

  function applyToroidalVortex(r, energy, nozX, nozY, dirY, swirlSign, effDt) {
    if (energy <= 0.03) return;
    var isPvp = (state.runMode === 'pvp');
    var midY = arenaH * 0.5;
    if (isPvp) {
      var inSide = dirY > 0 ? (r.y <= midY + 24) : (r.y >= midY - 24);
      if (!inSide) return;
    }
    var maxReach = isPvp ? Math.round(arenaH * 0.56) : 440;
    var dx = r.x - nozX;
    var dy = r.y - nozY;
    var dist = Math.sqrt(dx * dx + dy * dy);
    if (dist > maxReach) return;
    var k = energy * Math.max(0, 1 - dist / maxReach);
    // Prioritize upper dome curl strictly ABOVE own peg tip so rings lift cleanly past the tip, then curl inward to drop onto the peg!
    var nearNozzleCol = Math.abs(dx) < 120;
    var atDome;
    if (isPvp && state.pegs.length >= 4) {
      atDome = dirY < 0
        ? (r.y < state.pegs[0].topY - 8 && r.y > midY - 12)
        : (r.y > state.pegs[2].topY + 8 && r.y < midY + 12);
    } else {
      atDome = dirY < 0 ? (r.y < arenaH * 0.44) : (r.y > arenaH * 0.56);
    }
    if (atDome) {
      r.vx += swirlSign * (isPvp ? 175 : 172) * k * effDt;
      r.vy -= dirY * (isPvp ? 110 : 36) * k * effDt;
      if (isPvp) {
        var nearPx = findNearestPegX(r.x, dirY > 0 ? 2 : 1);
        r.vx += Math.max(-1, Math.min(1, (nearPx - r.x) / 65)) * 135 * k * effDt;
      }
    } else if (nearNozzleCol) {
      r.vy += dirY * (isPvp ? 175 : 196) * k * effDt;
      r.vx += swirlSign * (isPvp ? 24 : 56) * k * effDt;
    } else {
      r.vx += swirlSign * 42 * k * effDt;
    }
  }

  function stepPhysics(dt) {
    if (isOverlayOpen()) return;
    var effDt = dt;
    if (state.slowMoTime > 0) {
      state.slowMoTime = Math.max(0, state.slowMoTime - dt);
      effDt = dt * 0.28;
    }
    if (state.pendingFinishTimer > 0) {
      state.pendingFinishTimer -= dt;
      if (state.pendingFinishTimer <= 0 && state.phase === 'playing') {
        if (state.runMode === 'pvp') {
          recomputePvpScores();
          if (state.p1Score >= 5 || state.p2Score >= 5 || state.pvpOvertime) {
            finishRun(true);
            return;
          }
        } else {
          finishRun(true);
          return;
        }
      }
    }

    state.ambientTime += effDt;
    state.leftJetGlow = Math.max(0, state.leftJetGlow - dt * 3.8);
    state.rightJetGlow = Math.max(0, state.rightJetGlow - dt * 3.8);
    state.p2LeftJetGlow = Math.max(0, state.p2LeftJetGlow - dt * 3.8);
    state.p2RightJetGlow = Math.max(0, state.p2RightJetGlow - dt * 3.8);
    var vDecay = Math.exp(-effDt * 2.2);
    state.vortexL *= vDecay;
    state.vortexR *= vDecay;
    state.vortexP2L *= vDecay;
    state.vortexP2R *= vDecay;
    state.p1SabWaveTimer = Math.max(0, state.p1SabWaveTimer - dt);
    state.p2SabWaveTimer = Math.max(0, state.p2SabWaveTimer - dt);
    state.p1SabCooldown = Math.max(0, state.p1SabCooldown - dt);
    state.p2SabCooldown = Math.max(0, state.p2SabCooldown - dt);
    state.shakeTime = Math.max(0, state.shakeTime - dt);

    // Living Koi Fish swimming AI with smooth wall steering (zero harsh 180-deg snaps!)
    var sh = getShellObj();
    if (sh.id === 'cny_koi') {
      for (var ki = 0; ki < state.koiList.length; ki++) {
        var k = state.koiList[ki];
        k.spook = Math.max(0, k.spook - effDt * 0.85);
        k.phase += effDt * (4.4 + k.spook * 8.5);
        var spd = k.baseSpeed * (1 + k.spook * 1.9);
        var steerX = Math.cos(state.ambientTime * 0.42 + ki * 2.1) * 14;
        var steerY = Math.sin(state.ambientTime * 0.58 + ki * 1.7) * 10;
        if (k.x < 96) steerX += (96 - k.x) * 1.6;
        if (k.x > W - 96) steerX -= (k.x - (W - 96)) * 1.6;
        if (k.y < 168) steerY += (168 - k.y) * 1.4;
        if (k.y > arenaH - 168) steerY -= (k.y - (arenaH - 168)) * 1.4;
        k.vx += (steerX - k.vx * 0.25) * effDt;
        k.vy += (steerY - k.vy * 0.35) * effDt;
        var curSpd = Math.sqrt(k.vx * k.vx + k.vy * k.vy) || 1;
        k.vx = (k.vx / curSpd) * spd;
        k.vy = (k.vy / curSpd) * spd * 0.45;
        k.x = Math.max(44, Math.min(W - 44, k.x + k.vx * effDt));
        k.y = Math.max(120, Math.min(arenaH - 120, k.y + k.vy * effDt));
        var targetAngle = Math.atan2(k.vy, k.vx);
        var dAng = targetAngle - k.angle;
        while (dAng > Math.PI) dAng -= Math.PI * 2;
        while (dAng < -Math.PI) dAng += Math.PI * 2;
        k.angle += dAng * Math.min(1, effDt * 5.2);
      }

      // Floating Golden Blessing Lantern mini-event (solo modes only, capped <= 15 pearls/run!)
      if (state.phase === 'playing' && state.runMode !== 'pvp' && state.lanternPearlsRun < 15) {
        if (!state.blessingLantern) {
          state.blessingCooldown -= effDt;
          if (state.blessingCooldown <= 0) {
            var fromLeft = Math.random() > 0.5;
            state.blessingLantern = {
              x: fromLeft ? -24 : (W + 24),
              y: 120 + Math.random() * 45,
              vx: fromLeft ? 48 : -48,
              bobPhase: Math.random() * 6.28
            };
          }
        } else {
          var bl = state.blessingLantern;
          bl.x += bl.vx * effDt;
          bl.bobPhase += effDt * 2.6;
          if (bl.x < -40 || bl.x > W + 40) {
            state.blessingLantern = null;
            state.blessingCooldown = 8.0;
          } else {
            for (var bri = 0; bri < state.rings.length; bri++) {
              var br = state.rings[bri];
              if (br.hookedPeg >= 0) continue;
              var bdx = br.x - bl.x;
              var bdy = br.y - (bl.y + Math.sin(bl.bobPhase) * 8);
              if (bdx * bdx + bdy * bdy < 36 * 36) {
                var grant = Math.min(5, 15 - state.lanternPearlsRun);
                if (grant > 0) {
                  state.lanternPearlsRun += grant;
                  meta.coins += grant;
                  saveMeta();
                  syncMetaHud();
                }
                SFX.playLanternBless();
                B.haptic('medium');
                pushFloatPop({ x: bl.x, y: bl.y - 10, text: L.lanternBlessPop, color: '#fde047', life: 1.25 });
                showUiToast(L.lanternBlessToast);
                for (var gsp = 0; gsp < 14; gsp++) {
                  pushBubble({
                    x: bl.x + (Math.random() - 0.5) * 26,
                    y: bl.y + (Math.random() - 0.5) * 26,
                    vx: (Math.random() - 0.5) * 160,
                    vy: -(70 + Math.random() * 140),
                    r: 3 + Math.random() * 3.5,
                    life: 0.78,
                    rainbow: true
                  });
                }
                state.blessingLantern = null;
                state.blessingCooldown = 9.0;
                break;
              }
            }
          }
        }
      }
    }

    // #1 Champion Boss Counter-Wave AI
    if (state.runMode === 'boss' && state.phase === 'playing' && state.pendingFinishTimer <= 0) {
      if (state.bossWaveActiveTimer > 0) {
        state.bossWaveActiveTimer = Math.max(0, state.bossWaveActiveTimer - dt);
      } else if (state.bossTelegraphTimer > 0) {
        state.bossTelegraphTimer -= dt;
        if (state.bossTelegraphTimer <= 0) {
          state.bossWaveActiveTimer = 1.45;
          state.bossWaveCooldown = 4.8;
          state.bossWaveDir = -state.bossWaveDir;
          SFX.playSabotageWave();
          B.haptic('medium');
          spawnSoapBlinds('full', 3);
          showUiToast(L.bossWaveToast(state.bossProfile.name));
          for (var bwi = 0; bwi < state.rings.length; bwi++) {
            if (state.rings[bwi].hookedPeg < 0) {
              state.rings[bwi].vx += state.bossWaveDir * 175;
              state.rings[bwi].vy -= 90;
            }
          }
        }
      } else {
        state.bossWaveCooldown -= dt;
        if (state.bossWaveCooldown <= 0) {
          state.bossTelegraphTimer = 0.65;
        }
      }
    }

    // Interactive Foam Blast bubbles drift & decay
    for (var sbi = state.soapBlinds.length - 1; sbi >= 0; sbi--) {
      var sb = state.soapBlinds[sbi];
      sb.life -= dt;
      sb.x += sb.vx * dt;
      sb.y += (sb.vy + Math.sin(state.ambientTime * 3.2 + sb.phase) * 12) * dt;
      if (sb.life <= 0) state.soapBlinds.splice(sbi, 1);
    }

    // Oscillating Moving Pegs (guaranteed >= 106px center-to-center separation)
    if (state.stageMoveAmp > 0 && state.pegs.length > 0 && state.runMode !== 'pvp') {
      if (state.pegs.length >= 3) {
        var minBx = W, maxBx = 0;
        for (var m0 = 0; m0 < state.pegs.length; m0++) {
          if (state.pegs[m0].baseX < minBx) minBx = state.pegs[m0].baseX;
          if (state.pegs[m0].baseX > maxBx) maxBx = state.pegs[m0].baseX;
        }
        var safeAmp3 = Math.min(state.stageMoveAmp, Math.max(8, Math.min(minBx - 76, (W - 76) - maxBx)));
        var syncShift = Math.sin(state.ambientTime * 1.35) * safeAmp3;
        for (var mp3 = 0; mp3 < state.pegs.length; mp3++) {
          state.pegs[mp3].x = state.pegs[mp3].baseX + syncShift;
        }
      } else {
        var safeAmp2 = state.stageMoveAmp;
        if (state.pegs.length === 2) {
          var gap2 = Math.abs(state.pegs[1].baseX - state.pegs[0].baseX);
          safeAmp2 = Math.min(safeAmp2, Math.max(8, (gap2 - 106) * 0.5));
        }
        for (var mp = 0; mp < state.pegs.length; mp++) {
          var mpg = state.pegs[mp];
          var shift = Math.sin(state.ambientTime * 1.35 + mp * 1.8) * safeAmp2;
          mpg.x = Math.max(76, Math.min(W - 76, mpg.baseX + shift));
        }
      }
    }

    for (var fp = state.floatPops.length - 1; fp >= 0; fp--) {
      state.floatPops[fp].y -= 52 * dt;
      state.floatPops[fp].life -= dt * 1.15;
      if (state.floatPops[fp].life <= 0) state.floatPops.splice(fp, 1);
    }

    for (var sbk = state.stealBeams.length - 1; sbk >= 0; sbk--) {
      state.stealBeams[sbk].life -= dt;
      if (state.stealBeams[sbk].life <= 0) state.stealBeams.splice(sbk, 1);
    }

    var topY = getTopY();
    var bossSurge = (state.bossWaveActiveTimer > 0) ? (state.bossWaveDir * 95) : 0;
    var curDrift = state.stageCurrent * (0.72 + 0.28 * Math.sin(state.ambientTime * 1.15)) + bossSurge;
    var isKoiMotes = (sh.id === 'cny_koi');
    for (var sf = 0; sf < state.snowflakes.length; sf++) {
      var fl = state.snowflakes[sf];
      if (isKoiMotes) {
        fl.y -= fl.vy * 0.72 * effDt;
        fl.x += (Math.sin(state.ambientTime * 1.6 + fl.phase) * 18 + curDrift * 0.45) * effDt;
        if (fl.y < topY + 10) { fl.y = arenaH - 30; fl.x = (fl.x + 137) % W; }
      } else {
        fl.y += fl.vy * effDt;
        fl.x += (Math.sin(state.ambientTime * 1.4 + fl.phase) * 14 + curDrift * 0.55) * effDt;
        if (fl.y > arenaH - 24) { fl.y = topY + 12; fl.x = (fl.x + 137) % W; }
      }
      if (fl.x < 0) fl.x += W;
      if (fl.x > W) fl.x -= W;
    }

    for (var rp = state.ripples.length - 1; rp >= 0; rp--) {
      state.ripples[rp].r += 160 * effDt;
      state.ripples[rp].life -= effDt * 2.4;
      if (state.ripples[rp].life <= 0) state.ripples.splice(rp, 1);
    }

    for (var bi = state.bubbles.length - 1; bi >= 0; bi--) {
      var b = state.bubbles[bi];
      b.x += (b.vx + curDrift * 0.45) * effDt;
      b.y += b.vy * effDt;
      b.vx *= Math.pow(0.28, effDt);
      if (state.runMode !== 'pvp') b.vy -= 48 * effDt;
      b.life -= effDt;
      if (b.life <= 0 || b.y < topY + 10 || b.y > arenaH - 10) state.bubbles.splice(bi, 1);
    }

    if (state.phase === 'playing' && state.pendingFinishTimer <= 0) {
      state.elapsed += dt;
      if (!state.pvpOvertime) {
        state.timeLeft = Math.max(0, state.duration + state.bonusSec - state.elapsed);
      }
    }

    var rsObj = getRingSetObj();
    var isPvp = state.runMode === 'pvp';
    for (var i = 0; i < state.rings.length; i++) {
      var r = state.rings[i];
      if (r.hookedPeg >= 0) {
        var peg = state.pegs[r.hookedPeg];
        if (r.lockTimer > 0) r.lockTimer = Math.max(0, r.lockTimer - dt);
        var targetY = peg.inverted ? (peg.baseY + 15 + r.slotIndex * 14) : (peg.baseY - 15 - r.slotIndex * 14);
        r.x += (peg.x - r.x) * Math.min(1, effDt * 18);
        r.y += (targetY - r.y) * Math.min(1, effDt * 11);
        r.wobble *= Math.pow(0.05, effDt);
        r.rot += (r.wobble - r.rot) * Math.min(1, effDt * 14);
        continue;
      }

      // Smooth bipolar half-tank gravity + midline hydro-dome pressure cushion + Gold Crown tug-of-war!
      if (isPvp) {
        var midY = arenaH * 0.5;
        var dyMid = r.y - midY;
        var gravFactor = Math.max(-1, Math.min(1, dyMid / 20));
        r.vy += gravFactor * 255 * effDt;
        // Center Gold Crown Ring tug-of-war: stronger vortex pulls the 2-pt gold ring into your half!
        if (r.isGold && Math.abs(dyMid) < 48) {
          var p1Pull = state.vortexL + state.vortexR;
          var p2Pull = state.vortexP2L + state.vortexP2R;
          var pullDiff = p1Pull - p2Pull;
          if (Math.abs(pullDiff) > 0.04) {
            r.vy += pullDiff * 145 * effDt;
          } else if (p1Pull > 0.15 && p2Pull > 0.15) {
            // Equal contested pumps create exciting center turbulence that tips fairly either way!
            r.vy += (Math.random() - 0.5) * 260 * effDt;
          }
        }
        // Hydro-dome midline pressure cushion keeps regular jets arching onto YOUR pegs instead of feeding AFK rivals!
        if (dyMid > 0 && dyMid < 78 && r.vy < 0) {
          var damp1 = 1 - dyMid / 78;
          r.vy += 380 * damp1 * effDt;
          if (dyMid < 20 && r.vy < -20 && state.p2SabWaveTimer <= 0 && Math.abs(r.vy) < 480) {
            r.vy = Math.abs(r.vy) * 0.30;
          }
        } else if (dyMid < 0 && dyMid > -78 && r.vy > 0) {
          var damp2 = 1 - (-dyMid) / 78;
          r.vy -= 380 * damp2 * effDt;
          if (dyMid > -20 && r.vy > 20 && state.p1SabWaveTimer <= 0 && Math.abs(r.vy) < 480) {
            r.vy = -Math.abs(r.vy) * 0.30;
          }
        }
        if (state.p1SabWaveTimer > 0 && r.y < arenaH * 0.54) {
          r.vx += Math.sin(state.ambientTime * 11 + r.id) * 165 * effDt;
          r.vy += 45 * effDt;
        }
        if (state.p2SabWaveTimer > 0 && r.y > arenaH * 0.46) {
          r.vx += Math.sin(state.ambientTime * 11 + r.id) * 165 * effDt;
          r.vy -= 45 * effDt;
        }
      } else {
        r.vy += 192 * effDt;
      }

      // Continuous Toroidal Hydro-Vortex Circulation Cells!
      applyToroidalVortex(r, state.vortexL, 96, arenaH - 34, -1, 1, effDt);
      applyToroidalVortex(r, state.vortexR, W - 96, arenaH - 34, -1, -1, effDt);
      if (isPvp) {
        applyToroidalVortex(r, state.vortexP2L, W - 96, 34, 1, -1, effDt);
        applyToroidalVortex(r, state.vortexP2R, 96, 34, 1, 1, effDt);
      }

      r.vx *= Math.pow(0.45, effDt);
      r.vy *= Math.pow(0.32, effDt);
      var driftSeed = isPvp ? (r.id % 4) : r.id;
      r.vx += (Math.sin(state.ambientTime * 2.1 + driftSeed) * 12 + curDrift * 0.85) * effDt;
      r.vx = Math.max(-MAX_SPEED, Math.min(MAX_SPEED, r.vx));
      r.vy = Math.max(-MAX_SPEED, Math.min(MAX_SPEED, r.vy));

      var prevY = r.y;
      r.x += r.vx * effDt;
      r.y += r.vy * effDt;
      r.rot += r.vrot * effDt;
      r.vrot *= Math.pow(0.22, effDt);

      clampRingBoundsAndObstacles(r);

      if (state.phase === 'playing' && (state.pendingFinishTimer <= 0 || isPvp)) {
        for (var p = 0; p < state.pegs.length; p++) {
          var pg = state.pegs[p];
          // Strict "First to 5" cap: once a player hits 5+, freeze extra hooks on their pegs during finish beat
          if (isPvp && ((pg.owner === 1 && state.p1Score >= 5) || (pg.owner === 2 && state.p2Score >= 5))) continue;
          var distX = Math.abs(r.x - pg.x);
          var caught = pg.inverted
            ? (r.vy < -8 && distX < 24 && prevY >= pg.topY - 14 && r.y <= pg.topY + 8 && r.y >= pg.topY - 36)
            : (r.vy > 8 && distX < 24 && prevY <= pg.topY + 14 && r.y >= pg.topY - 8 && r.y <= pg.topY + 36);
          if (caught) {
            r.hookedPeg = p;
            r.slotIndex = pg.hooked.length;
            r.lockTimer = isPvp ? 0.48 : 0;
            pg.hooked.push(r.id);
            r.vx = 0;
            r.vy = 0;
            state.runRingsHooked += 1;

            spookKoiNear(pg.x, pg.topY, 0.9);
            var totalHooked = countHooked();
            var isCombo = (state.elapsed - state.lastHookAt) <= 2.5 && totalHooked > 1;
            state.lastHookAt = state.elapsed;
            if (isCombo) state.doubleCombos += 1;

            if (isPvp) {
              if (pg.owner === 1) {
                if (state.p1SabWaveTimer <= 0 && state.p1SabCooldown <= 0) state.p1SabCharge = Math.min(100, state.p1SabCharge + 20);
              } else {
                if (state.p2SabWaveTimer <= 0 && state.p2SabCooldown <= 0) state.p2SabCharge = Math.min(100, state.p2SabCharge + 20);
              }
              if (r.isGold) state.runGolds += 1;
              recomputePvpScores();
              pushFloatPop({ x: pg.x, y: pg.topY + (pg.inverted ? 24 : -24), text: r.isGold ? L.pvp.goldScorePop : L.pvp.scorePop, color: r.isGold ? '#fde047' : (pg.owner === 1 ? '#7dd3fc' : '#fda4af'), life: 1.05 });
              SFX.playRingHook(totalHooked, r.isGold, isCombo, rsObj.pitchMul, sh.scaleMode === 'pentatonic');
              B.haptic('medium');
              if (state.pvpOvertime || state.p1Score >= 5 || state.p2Score >= 5 || totalHooked >= state.totalRings) {
                state.pendingFinishTimer = 0.48;
              }
              syncPvpHud();
            } else {
              if (r.isGold) {
                var goldAdd = state.runMode === 'endless' ? 1.5 : 1.0;
                state.bonusSec += goldAdd;
                state.goldHooked = true;
                state.runGolds += 1;
                state.timeLeft = Math.max(0, state.duration + state.bonusSec - state.elapsed);
                pushFloatPop({ x: pg.x, y: pg.topY - 22, text: state.runMode === 'endless' ? '+1.5s' : '-1.00s', color: '#ffe066', life: 1.0 });
              } else if (isCombo) {
                pushFloatPop({ x: pg.x, y: pg.topY - 22, text: L.comboPop || 'COMBO!', color: '#80ffd4', life: 1.0 });
              }
              state.shakeTime = totalHooked >= state.totalRings ? 0.16 : 0.08;
              SFX.playRingHook(totalHooked, r.isGold, isCombo, rsObj.pitchMul, sh.scaleMode === 'pentatonic');
              B.haptic(totalHooked >= state.totalRings ? 'heavy' : 'medium');
              showComboToast(L.ringToast(totalHooked, state.totalRings, r.isGold, isCombo, state.runMode === 'endless'), r.isGold || totalHooked >= state.totalRings);
              if (totalHooked >= state.totalRings) {
                state.slowMoTime = 0.18;
                state.pendingFinishTimer = 0.24;
              }
              syncHud();
            }

            var burstCount = totalHooked >= state.totalRings ? 32 : (isCombo ? 18 : 11);
            for (var sp = 0; sp < burstCount; sp++) {
              pushBubble({
                x: pg.x + (Math.random() - 0.5) * 34,
                y: pg.topY + (Math.random() - 0.5) * 18,
                vx: (Math.random() - 0.5) * 200,
                vy: (pg.inverted ? 1 : -1) * (95 + Math.random() * 180),
                r: 3 + Math.random() * 4.8,
                life: 0.75 + Math.random() * 0.4,
                rainbow: totalHooked >= state.totalRings || isCombo || r.isGold
              });
            }
            break;
          }
        }
      }
    }

    // Ring-to-ring buoyancy separation + re-clamp
    for (var a = 0; a < state.rings.length; a++) {
      var ra = state.rings[a];
      if (ra.hookedPeg >= 0) continue;
      for (var b2 = a + 1; b2 < state.rings.length; b2++) {
        var rb = state.rings[b2];
        if (rb.hookedPeg >= 0) continue;
        var ddx = rb.x - ra.x;
        var ddy = rb.y - ra.y;
        var dd = Math.sqrt(ddx * ddx + ddy * ddy) || 0.1;
        var minD = 33;
        if (dd < minD) {
          var push = (minD - dd) * 0.5;
          var ux = ddx / dd;
          var uy = ddy / dd;
          ra.x -= ux * push; ra.y -= uy * push;
          rb.x += ux * push; rb.y += uy * push;
          clampRingBoundsAndObstacles(ra);
          clampRingBoundsAndObstacles(rb);
        }
      }
    }

    if (state.phase === 'playing' && state.pendingFinishTimer <= 0) {
      if (isPvp) {
        if (state.timeLeft <= 0 && !state.pvpOvertime) {
          recomputePvpScores();
          if (state.p1Score === state.p2Score) {
            state.pvpOvertime = true;
            showUiToast(L.pvp.otToast);
          } else {
            finishRun(true);
            return;
          }
        }
        syncTimerHud();
      } else {
        if (countHooked() >= state.totalRings) finishRun(true);
        else if (state.timeLeft <= 0) finishRun(false);
        else syncTimerHud();
      }
    }
  }

  function drawKoiFish() {
    ctx.save();
    for (var i = 0; i < state.koiList.length; i++) {
      var k = state.koiList[i];
      var wag = Math.sin(k.phase) * 0.28;
      ctx.save();
      ctx.translate(k.x, k.y);
      ctx.rotate(k.angle);
      ctx.scale(k.size, k.size);

      // Soft underwater cast shadow
      ctx.save();
      ctx.translate(4, 10);
      ctx.globalAlpha = 0.22;
      ctx.fillStyle = '#03121c';
      ctx.beginPath();
      ctx.ellipse(-2, 0, 26, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.globalAlpha = 0.66;

      // Flowing translucent veil tail fin
      ctx.fillStyle = k.kind === 'gold' ? 'rgba(253, 224, 71, 0.76)' : 'rgba(255, 244, 242, 0.80)';
      ctx.beginPath();
      ctx.moveTo(-22, 0);
      ctx.quadraticCurveTo(-36, -15 + wag * 28, -46, -11 + wag * 34);
      ctx.quadraticCurveTo(-34, wag * 18, -46, 11 + wag * 34);
      ctx.quadraticCurveTo(-36, 15 + wag * 28, -22, 0);
      ctx.closePath();
      ctx.fill();

      // Side pectoral fins
      ctx.fillStyle = k.kind === 'gold' ? 'rgba(251, 191, 36, 0.60)' : 'rgba(255, 255, 255, 0.58)';
      ctx.beginPath(); ctx.ellipse(5, -12, 11, 4.8, -0.55 + wag * 0.4, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(5, 12, 11, 4.8, 0.55 - wag * 0.4, 0, Math.PI * 2); ctx.fill();

      // Delicate golden barbels (koi whiskers)
      ctx.strokeStyle = k.kind === 'gold' ? 'rgba(254, 240, 138, 0.72)' : 'rgba(255, 237, 213, 0.68)';
      ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(22, -3); ctx.quadraticCurveTo(28, -7, 31, -5); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(22, 3); ctx.quadraticCurveTo(28, 7, 31, 5); ctx.stroke();

      // Articulated S-curve tapered koi body with dorsal-to-belly pre-cached painterly shading
      ctx.fillStyle = getKoiBodyGrad(k.kind);
      ctx.beginPath();
      ctx.moveTo(25, 0);
      ctx.quadraticCurveTo(15, -12.5 + wag * 3, -4, -9.2 + wag * 6);
      ctx.quadraticCurveTo(-18, -5 + wag * 10, -24, wag * 12);
      ctx.quadraticCurveTo(-18, 5 + wag * 10, -4, 9.2 + wag * 6);
      ctx.quadraticCurveTo(15, 12.5 + wag * 3, 25, 0);
      ctx.closePath();
      ctx.fill();

      // Kohaku crimson dorsal markings or luminous Gold highlight ridge
      if (k.kind === 'kohaku') {
        ctx.save();
        ctx.translate(11, -1 + wag * 2);
        ctx.fillStyle = getKoiRedSpotGrad();
        ctx.beginPath(); ctx.ellipse(0, 0, 7.6, 5.2, 0.12, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        ctx.save();
        ctx.translate(-5, 1.2 + wag * 5);
        ctx.fillStyle = getKoiRedSpotGrad();
        ctx.beginPath(); ctx.ellipse(0, 0, 6.2, 4.6, -0.22, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        ctx.save();
        ctx.translate(18.5, 0);
        ctx.fillStyle = getKoiRedSpotGrad();
        ctx.beginPath(); ctx.ellipse(0, 0, 3.6, 3.2, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      } else {
        ctx.fillStyle = 'rgba(254, 249, 195, 0.86)';
        ctx.beginPath(); ctx.ellipse(6, -1.5 + wag * 2, 12, 3.8, 0, 0, Math.PI * 2); ctx.fill();
      }

      // Translucent rippling dorsal ridge fin
      ctx.strokeStyle = k.kind === 'gold' ? 'rgba(254, 240, 138, 0.72)' : 'rgba(255, 255, 255, 0.74)';
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(8, wag * 2);
      ctx.quadraticCurveTo(-4, wag * 8, -17, wag * 11);
      ctx.stroke();

      // Crisp dark koi eyes + bright white catchlights
      ctx.fillStyle = '#0f172a';
      ctx.beginPath(); ctx.arc(17.5, -5.6, 1.85, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(17.5, 5.6, 1.85, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(18.2, -6.0, 0.7, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(18.2, 5.2, 0.7, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  function drawBlessingLantern() {
    var bl = state.blessingLantern;
    if (!bl) return;
    var by = bl.y + Math.sin(bl.bobPhase) * 8;
    var sway = Math.sin(bl.bobPhase * 1.4) * 3.5;
    ctx.save();
    ctx.translate(bl.x, by);
    // Warm golden halo (pre-cached unit gradient!)
    ctx.save();
    ctx.scale(38, 38);
    ctx.fillStyle = getBlessingLanternGrad();
    ctx.beginPath(); ctx.arc(0, 0, 1, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    // Ribbed crimson-gold silk palace lantern body
    ctx.fillStyle = '#dc2626';
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(0, 0, 15, 12.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Inner warm glow core + vertical silk ribs
    ctx.fillStyle = 'rgba(254, 240, 138, 0.52)';
    ctx.beginPath(); ctx.ellipse(0, 0, 7.5, 9.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(254, 240, 138, 0.62)';
    ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.ellipse(0, 0, 6.5, 12, 0, 0, Math.PI * 2); ctx.stroke();
    // Top & bottom lotus gold finial caps + swaying silk tassel
    ctx.fillStyle = '#facc15';
    roundedRectPath(ctx, -6.5, -15, 13, 3.6, 1.5); ctx.fill();
    roundedRectPath(ctx, -5.5, 11.4, 11, 3.4, 1.5); ctx.fill();
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(0, 14.5); ctx.quadraticCurveTo(sway * 0.6, 20, sway, 25); ctx.stroke();
    ctx.fillStyle = '#ef4444';
    ctx.beginPath(); ctx.arc(sway, 25.5, 2.2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function drawTankBackground(sh) {
    var shellId = sh.id;
    var topY = getTopY();
    var sc = Math.max(0.1, viewTransform.scale);
    var visLeft = -viewTransform.ox / sc - 2;
    var visTop = -viewTransform.oy / sc - 2;
    var visW = viewTransform.cw / sc + 4;
    var visH = viewTransform.ch / sc + 4;
    var visBot = visTop + visH;

    ctx.fillStyle = getTankWaterGrad(sh, visTop);
    ctx.fillRect(visLeft, visTop, visW, visH);

    // Masterpiece Underwater Studio Diorama Backdrop (exact full-bleed across portrait, 2P & landscape!)
    var texRec = TANK_IMGS[sh.img || 'xmas'];
    if (shellId !== 'deskcup' && texRec && texRec.ready && texRec.img.naturalWidth > 0) {
      var bx = visLeft, by = visTop, bw = visW, bh = visH;
      var asc = Math.max(bw / texRec.img.naturalWidth, bh / texRec.img.naturalHeight);
      var adw = texRec.img.naturalWidth * asc;
      var adh = texRec.img.naturalHeight * asc;
      // Anchor Koi Pond above the molded bottom deck in BOTH solo and 2P so twin lanterns stay 100% unclipped!
      var yAnchor = (shellId === 'cny_koi')
        ? Math.min(by, (arenaH - 36) - adh)
        : (by + (bh - adh) * 0.58);
      if (yAnchor > by) yAnchor = by;
      ctx.save();
      ctx.beginPath(); ctx.rect(bx, by, bw, bh); ctx.clip();
      ctx.globalAlpha = 0.88;
      ctx.drawImage(texRec.img, bx + (bw - adw) * 0.5, yAnchor, adw, adh);
      ctx.globalAlpha = 1;
      ctx.fillStyle = 'rgba(6, 18, 42, 0.11)';
      ctx.fillRect(bx, by, bw, bh);
      ctx.restore();
    }

    // Animated caustic water shafts
    ctx.save();
    for (var ray = 0; ray < 4; ray++) {
      var rx = 55 + ray * 118 + Math.sin(state.ambientTime * 0.8 + ray) * 14;
      ctx.save();
      ctx.translate(rx, topY - 10);
      ctx.fillStyle = getCausticRayGrad();
      ctx.beginPath();
      ctx.moveTo(-22, 0); ctx.lineTo(28, 0); ctx.lineTo(74, 440); ctx.lineTo(12, 440);
      ctx.closePath(); ctx.fill();
      ctx.restore();
    }
    ctx.restore();

    // Shell signature visual touches
    ctx.save();
    if (shellId === 'snowglobe') {
      if (state.runMode !== 'pvp' && state.runMode !== 'boss') {
        ctx.fillStyle = 'rgba(255, 232, 152, 0.24)';
        ctx.font = '900 68px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('2027', W * 0.5, topY + 128);
      }
      ctx.fillStyle = getSnowDriftGrad();
      ctx.beginPath();
      ctx.moveTo(visLeft, arenaH + 10); ctx.lineTo(visLeft, arenaH - 68);
      ctx.quadraticCurveTo(W * 0.28, arenaH - 94, W * 0.52, arenaH - 68);
      ctx.quadraticCurveTo(W * 0.78, arenaH - 48, visLeft + visW, arenaH - 72);
      ctx.lineTo(visLeft + visW, arenaH + 10); ctx.closePath(); ctx.fill();
    } else if (shellId === 'cny_koi') {
      drawKoiFish();
      drawBlessingLantern();
    } else if (shellId === 'retro99') {
      ctx.strokeStyle = 'rgba(186, 154, 255, 0.16)';
      ctx.lineWidth = 2;
      for (var cl = 0; cl < 5; cl++) {
        var cy = topY + 84 + cl * 96;
        ctx.beginPath(); ctx.moveTo(visLeft, cy); ctx.lineTo(76 + cl * 12, cy); ctx.lineTo(100 + cl * 12, cy + 24); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(visLeft + visW, cy + 18); ctx.lineTo(W - 82, cy + 18); ctx.lineTo(W - 106, cy - 8); ctx.stroke();
      }
      if (state.runMode !== 'pvp' && state.runMode !== 'boss') {
        ctx.fillStyle = 'rgba(255, 224, 102, 0.34)';
        ctx.font = '900 42px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText("AQUA '99", W - 32, topY + 74);
      }
    } else if (shellId === 'deskcup') {
      ctx.strokeStyle = 'rgba(255, 245, 230, 0.26)';
      ctx.lineWidth = 36;
      ctx.beginPath(); ctx.moveTo(W * 0.65, topY - 20); ctx.lineTo(W * 0.44, arenaH - 40); ctx.stroke();
      var cubes = [[84, topY + 66, -0.18], [174, topY + 84, 0.14], [344, topY + 72, -0.12], [418, topY + 90, 0.2]];
      for (var ic = 0; ic < cubes.length; ic++) {
        ctx.save();
        ctx.translate(cubes[ic][0], cubes[ic][1]);
        ctx.rotate(cubes[ic][2] + Math.sin(state.ambientTime * 1.6 + ic) * 0.05);
        roundedRectPath(ctx, -27, -23, 54, 46, 10);
        ctx.fillStyle = getIceCubeGrad();
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.58)'; ctx.lineWidth = 2; ctx.stroke();
        ctx.restore();
      }
      var pearls = [[48, arenaH - 54], [90, arenaH - 48], [134, arenaH - 54], [218, arenaH - 48], [262, arenaH - 52], [386, arenaH - 50], [428, arenaH - 54], [464, arenaH - 48]];
      for (var bp = 0; bp < pearls.length; bp++) {
        ctx.save();
        ctx.translate(pearls[bp][0], pearls[bp][1]);
        ctx.fillStyle = getBobaPearlGrad();
        ctx.beginPath(); ctx.arc(0, 0, 16, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(255, 248, 234, 0.62)';
        ctx.beginPath(); ctx.arc(-5, -5, 4, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
    }
    ctx.restore();

    // 2P Bipolar Midline Current Divider + Soft Feathered Sabotage Zone Glow (zero hard-edge split!)
    if (state.runMode === 'pvp') {
      ctx.save();
      ctx.setLineDash([10, 8]);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.30)';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(16, arenaH * 0.5); ctx.lineTo(W - 16, arenaH * 0.5); ctx.stroke();
      ctx.setLineDash([]);
      if (state.p1SabWaveTimer > 0) {
        ctx.fillStyle = getPvpSabGlowGrad(true);
        ctx.fillRect(visLeft, 42, visW, arenaH * 0.5 - 42);
      }
      if (state.p2SabWaveTimer > 0) {
        ctx.fillStyle = getPvpSabGlowGrad(false);
        ctx.fillRect(visLeft, arenaH * 0.5, visW, arenaH * 0.5 - 42);
      }
      ctx.restore();
    }

    // #1 Boss Telegraph Warning Glow + Active Side-Wall Counter-Nozzle Surge Visual!
    if (state.runMode === 'boss') {
      if (state.bossTelegraphTimer > 0) {
        var tp = 0.14 + 0.12 * Math.sin(state.ambientTime * 22);
        ctx.fillStyle = 'rgba(192, 132, 252, ' + tp.toFixed(2) + ')';
        ctx.fillRect(visLeft, topY, visW, arenaH - topY);
      }
      if (state.bossWaveActiveTimer > 0) {
        var bNozX = state.bossWaveDir > 0 ? 18 : (W - 18);
        ctx.save();
        ctx.translate(bNozX, 260);
        ctx.scale(72, 150);
        ctx.fillStyle = getBossNozzleGlowGrad();
        ctx.beginPath(); ctx.arc(0, 0, 1, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
    }

    // Organic curved luminous underwater current ribbons (replaces hairline arrows!)
    if (Math.abs(state.stageCurrent) >= 20 || state.bossWaveActiveTimer > 0) {
      var curVal = state.bossWaveActiveTimer > 0 ? (state.bossWaveDir * 80) : state.stageCurrent;
      var dir = curVal > 0 ? 1 : -1;
      var isBossWave = state.bossWaveActiveTimer > 0;
      ctx.save();
      ctx.lineCap = 'round';
      for (var st = 0; st < 4; st++) {
        var sy = 135 + st * 92;
        var sx = ((state.ambientTime * curVal * 2.2 + st * 135) % (W + 140) + (W + 140)) % (W + 140) - 70;
        ctx.strokeStyle = isBossWave ? 'rgba(233, 213, 255, 0.44)' : 'rgba(186, 248, 255, 0.28)';
        ctx.lineWidth = isBossWave ? 4.2 : 3.2;
        ctx.beginPath();
        ctx.moveTo(sx - dir * 42, sy + Math.sin(state.ambientTime * 4 + st) * 5);
        ctx.bezierCurveTo(
          sx - dir * 16, sy - 8,
          sx + dir * 10, sy + 8,
          sx + dir * 34, sy
        );
        ctx.stroke();
        ctx.fillStyle = isBossWave ? 'rgba(254, 240, 138, 0.72)' : 'rgba(224, 252, 255, 0.56)';
        ctx.beginPath(); ctx.arc(sx + dir * 35, sy, isBossWave ? 3.2 : 2.3, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(sx - dir * 18, sy - 4, 1.5, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    // Cross-tank 2P lane-aligned surge steal beams!
    for (var sbi2 = 0; sbi2 < state.stealBeams.length; sbi2++) {
      var bm2 = state.stealBeams[sbi2];
      var ba = Math.max(0, bm2.life / bm2.maxLife);
      ctx.save();
      ctx.globalAlpha = ba * 0.85;
      ctx.strokeStyle = bm2.color;
      ctx.lineWidth = 14 * ba;
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(bm2.x, bm2.fromY); ctx.lineTo(bm2.x, bm2.toY); ctx.stroke();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 4 * ba;
      ctx.beginPath(); ctx.moveTo(bm2.x, bm2.fromY); ctx.lineTo(bm2.x, bm2.toY); ctx.stroke();
      ctx.restore();
    }

    // Floating shimmer motes (warm golden sparkles in Koi shell!)
    ctx.fillStyle = (shellId === 'cny_koi') ? 'rgba(254, 240, 138, 0.52)' : 'rgba(255, 255, 255, 0.36)';
    for (var sf = 0; sf < state.snowflakes.length; sf++) {
      var fl = state.snowflakes[sf];
      ctx.beginPath(); ctx.arc(fl.x, fl.y, fl.r, 0, Math.PI * 2); ctx.fill();
    }

    // 3D Sculpted Coral/Pearl Bumpers
    for (var bmIdx = 0; bmIdx < state.bumpers.length; bmIdx++) {
      var bm = state.bumpers[bmIdx];
      ctx.save();
      ctx.translate(bm.x, bm.y);
      ctx.fillStyle = 'rgba(0, 0, 0, 0.34)';
      ctx.beginPath(); ctx.arc(3, 6, bm.r, 0, Math.PI * 2); ctx.fill();
      ctx.save();
      ctx.scale(bm.r, bm.r);
      ctx.fillStyle = getBumperGrad();
      ctx.beginPath(); ctx.arc(0, 0, 1, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(0, 0, bm.r, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }

    // Flush bottom molded nozzle deck (extends seamlessly to bottom & side edges on ALL viewports!)
    ctx.fillStyle = getDeckGrad();
    ctx.fillRect(visLeft, arenaH - 42, visW, Math.max(54, visBot - (arenaH - 42) + 4));
    ctx.strokeStyle = 'rgba(180, 224, 255, 0.28)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(visLeft, arenaH - 42); ctx.lineTo(visLeft + visW, arenaH - 42); ctx.stroke();

    // Top molded P2 nozzle deck in 2P mode (flush to top glass rim - ZERO gap!)
    if (state.runMode === 'pvp') {
      ctx.fillStyle = getTopDeckGrad();
      ctx.fillRect(visLeft, visTop, visW, Math.max(54, 42 - visTop + 2));
      ctx.strokeStyle = 'rgba(251, 113, 133, 0.42)';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(visLeft, 42); ctx.lineTo(visLeft + visW, 42); ctx.stroke();
    }

    // Glowing 5-dot crystal nozzles + luminous plumes!
    var nozzles = [
      { side: 'left', x: 96, y: arenaH - 22, glow: state.leftJetGlow, rim: state.runMode === 'pvp' ? '#38bdf8' : '#ff7a90', inv: false },
      { side: 'right', x: W - 96, y: arenaH - 22, glow: state.rightJetGlow, rim: '#66d9ff', inv: false }
    ];
    if (state.runMode === 'pvp') {
      nozzles.push({ side: 'p2', x: W - 96, y: 22, glow: state.p2LeftJetGlow, rim: '#fb7185', inv: true });
      nozzles.push({ side: 'p2', x: 96, y: 22, glow: state.p2RightJetGlow, rim: '#fb7185', inv: true });
    }
    for (var n = 0; n < nozzles.length; n++) {
      var nz = nozzles[n];
      ctx.save();
      ctx.fillStyle = nz.inv ? '#2e0d1d' : '#0d1c40';
      ctx.strokeStyle = nz.rim;
      ctx.lineWidth = 2.5;
      roundedRectPath(ctx, nz.x - 34, nz.y - 10, 68, 20, 10);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = nz.rim;
      ctx.globalAlpha = 0.85;
      for (var s = -2; s <= 2; s++) {
        ctx.beginPath(); ctx.arc(nz.x + s * 10, nz.y, 2.3, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();

      if (nz.glow > 0.02) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, nz.glow));
        ctx.translate(nz.x, nz.inv ? 34 : (arenaH - 34));
        ctx.fillStyle = getJetPlumeGrad(nz.side);
        ctx.beginPath();
        if (nz.inv) {
          ctx.moveTo(-20, 0); ctx.lineTo(20, 0); ctx.lineTo(66, 220); ctx.lineTo(-66, 220);
        } else {
          ctx.moveTo(-20, 0); ctx.lineTo(20, 0); ctx.lineTo(74, -286); ctx.lineTo(-74, -286);
        }
        ctx.closePath(); ctx.fill();
        ctx.restore();
      }
    }

    for (var rp = 0; rp < state.ripples.length; rp++) {
      var rip = state.ripples[rp];
      ctx.save();
      ctx.globalAlpha = Math.max(0, rip.life * 0.55);
      ctx.strokeStyle = '#d9f6ff'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.ellipse(rip.x, rip.y, rip.r, rip.r * 0.35, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }
  }

  function drawPegs(sh) {
    for (var i = 0; i < state.pegs.length; i++) {
      var pg = state.pegs[i];
      var pw = 16;
      var ovKey = (state.runMode === 'pvp') ? (pg.owner === 1 ? 'pvp_blue' : 'pvp_red') : '';
      var grads = getPegGrads(sh, i % 2 === 0, ovKey);
      ctx.save();

      // 3D beveled base flange
      ctx.save();
      ctx.translate(pg.x, pg.baseY);
      ctx.fillStyle = grads.base;
      ctx.beginPath(); ctx.ellipse(0, 0, 34, 11, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)'; ctx.lineWidth = 1.8; ctx.stroke();
      ctx.restore();

      // 3D cylindrical shaded tapered peg shaft (supports upright + inverted 2P pegs!)
      ctx.save();
      ctx.translate(pg.x, 0);
      ctx.fillStyle = grads.shaft;
      ctx.beginPath();
      if (pg.inverted) {
        ctx.moveTo(-pw * 0.52, pg.baseY);
        ctx.lineTo(-pw * 0.38, pg.topY - 6);
        ctx.quadraticCurveTo(0, pg.topY + 6, pw * 0.38, pg.topY - 6);
        ctx.lineTo(pw * 0.52, pg.baseY);
      } else {
        ctx.moveTo(-pw * 0.52, pg.baseY);
        ctx.lineTo(-pw * 0.38, pg.topY + 6);
        ctx.quadraticCurveTo(0, pg.topY - 6, pw * 0.38, pg.topY + 6);
        ctx.lineTo(pw * 0.52, pg.baseY);
      }
      ctx.closePath();
      ctx.fill();

      if (sh.id === 'snowglobe' && i === 0 && !pg.inverted) {
        ctx.save();
        ctx.clip();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.88)';
        ctx.lineWidth = 7;
        for (var sy = pg.topY; sy < pg.baseY + 20; sy += 22) {
          ctx.beginPath(); ctx.moveTo(-16, sy); ctx.lineTo(16, sy - 10); ctx.stroke();
        }
        ctx.restore();
      }
      ctx.restore();

      // Glossy 3D spherical tip bead (or miniature ribbed glowing silk lantern in Koi Pond shell!)
      ctx.save();
      ctx.translate(pg.x, pg.inverted ? (pg.topY - 2) : (pg.topY + 2));
      if (sh.id === 'cny_koi' && state.runMode !== 'pvp') {
        ctx.save();
        ctx.scale(20, 20);
        ctx.fillStyle = getLanternTipBloomGrad();
        ctx.beginPath(); ctx.arc(0, 0, 1, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        ctx.fillStyle = grads.tip;
        ctx.beginPath(); ctx.ellipse(0, 0, 8.8, 7.2, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(254, 240, 138, 0.85)'; ctx.lineWidth = 1.4; ctx.stroke();
        ctx.strokeStyle = 'rgba(254, 240, 138, 0.45)'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.ellipse(0, 0, 4.0, 6.8, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#facc15';
        ctx.fillRect(-3.8, -8.8, 7.6, 2.2);
        ctx.fillRect(-3.2, 6.6, 6.4, 2.0);
      } else {
        ctx.fillStyle = grads.tip;
        ctx.beginPath(); ctx.arc(0, 0, 7.2, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
      ctx.restore();
    }
  }

  function drawRing(r, passMode, isFinalSpotlight, rimAlpha) {
    ctx.save();
    ctx.translate(r.x, r.y);
    ctx.rotate(r.rot);

    var ry = r.hookedPeg >= 0 ? 11 : 16.5;
    var rx = r.radius;
    var aStart = passMode === 'back' ? Math.PI : 0;
    var aEnd = passMode === 'back' ? Math.PI * 2 : (passMode === 'front' ? Math.PI : Math.PI * 2);

    // 2P unlocking warning halo (signals opponent can still blast it off!)
    if (r.lockTimer > 0 && passMode === 'front') {
      ctx.strokeStyle = 'rgba(254, 240, 138, 0.85)';
      ctx.lineWidth = 15;
      ctx.beginPath(); ctx.ellipse(0, 0, rx + 3, ry + 3, 0, 0, Math.PI * 2); ctx.stroke();
    }

    if (isFinalSpotlight && passMode === 'full') {
      var pulse = 0.55 + 0.35 * Math.sin(state.ambientTime * 7.5);
      ctx.strokeStyle = 'rgba(255, 224, 102, ' + pulse.toFixed(2) + ')';
      ctx.lineWidth = 17;
      ctx.beginPath(); ctx.ellipse(0, 0, rx + 2, ry + 2, 0, 0, Math.PI * 2); ctx.stroke();
    }

    if (passMode !== 'front') {
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.34)';
      ctx.lineWidth = 12;
      ctx.beginPath(); ctx.ellipse(2, 5, rx, ry, 0, aStart, aEnd); ctx.stroke();
    }

    ctx.strokeStyle = 'rgba(12, 18, 36, 0.42)';
    ctx.lineWidth = 12.5;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, aStart, aEnd); ctx.stroke();

    ctx.strokeStyle = r.color;
    ctx.lineWidth = 10;
    ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, aStart, aEnd); ctx.stroke();

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.36)';
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.ellipse(0, -0.5, rx, ry, 0, aStart, aEnd); ctx.stroke();

    ctx.strokeStyle = r.isGold ? '#ffffff' : ('rgba(255, 255, 255, ' + (rimAlpha || 0.85) + ')');
    ctx.lineWidth = 2.6;
    if (passMode === 'back') {
      ctx.beginPath(); ctx.ellipse(0, -2, rx - 1, Math.max(4, ry - 2), 0, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
    } else if (passMode === 'front') {
      ctx.beginPath(); ctx.ellipse(0, 1.4, rx - 1, Math.max(4, ry - 2), 0, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.ellipse(0, -1.8, rx - 1, Math.max(4, ry - 2), 0, Math.PI * 1.12, Math.PI * 1.88); ctx.stroke();
    }

    if (r.isGold && passMode !== 'back') {
      ctx.fillStyle = '#fffce0';
      ctx.beginPath(); ctx.arc(rx * 0.72, ry * 0.2, 4.5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  function drawBubbles() {
    for (var i = 0; i < state.bubbles.length; i++) {
      var b = state.bubbles[i];
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(0.82, b.life * 0.85));
      ctx.translate(b.x, b.y);
      ctx.scale(b.r, b.r);
      ctx.fillStyle = getBubbleGrad(b.rainbow, i);
      ctx.beginPath(); ctx.arc(0, 0, 1, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = b.rainbow ? 'rgba(255,255,255,0.68)' : 'rgba(214, 245, 255, 0.55)';
      ctx.lineWidth = 1.1 / Math.max(1, b.r);
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawSoapBlinds() {
    for (var i = 0; i < state.soapBlinds.length; i++) {
      var sb = state.soapBlinds[i];
      ctx.save();
      ctx.globalAlpha = Math.max(0.25, Math.min(0.88, sb.life / sb.maxLife + 0.22));
      ctx.translate(sb.x, sb.y);
      ctx.save();
      ctx.scale(sb.r, sb.r);
      ctx.fillStyle = getSoapBubbleGrad();
      ctx.beginPath(); ctx.arc(0, 0, 1, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.70)';
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(0, 0, sb.r, 0, Math.PI * 2); ctx.stroke();
      ctx.rotate((sb.phase % 0.9) - 0.45);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.68)';
      ctx.beginPath(); ctx.ellipse(-sb.r * 0.34, -sb.r * 0.32, sb.r * 0.22, sb.r * 0.11, -0.6, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
  }

  function drawFloatPops() {
    for (var i = 0; i < state.floatPops.length; i++) {
      var p = state.floatPops[i];
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
      ctx.font = '900 22px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.textAlign = 'center';
      ctx.lineWidth = 4;
      ctx.strokeStyle = 'rgba(10, 18, 38, 0.85)';
      ctx.strokeText(p.text, p.x, p.y);
      ctx.fillStyle = p.color;
      ctx.fillText(p.text, p.x, p.y);
      ctx.restore();
    }
  }

  function renderFrame(dt) {
    if (canvasWrap && (canvasWrap.clientWidth !== viewTransform.cssW || canvasWrap.clientHeight !== viewTransform.cssH || canvas.width < 16)) {
      syncCanvasSize();
    }
    if (canvas.width < 16 || canvas.height < 16) return;
    if (dt > 0) stepPhysics(dt);

    var sh = getShellObj();
    var rs = getRingSetObj();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = getFullWaterGrad(sh);
    ctx.fillRect(0, 0, viewTransform.cw, viewTransform.ch);

    ctx.save();
    ctx.translate(viewTransform.ox, viewTransform.oy);
    ctx.scale(viewTransform.scale, viewTransform.scale);

    if (state.shakeTime > 0) {
      ctx.translate((Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8);
    }

    drawTankBackground(sh);

    var hookedTotal = countHooked();
    var isFinalRing = state.runMode !== 'pvp' && hookedTotal === state.totalRings - 1 && state.phase === 'playing';

    for (var i = 0; i < state.rings.length; i++) {
      if (state.rings[i].hookedPeg >= 0) drawRing(state.rings[i], 'back', false, rs.rimAlpha);
    }
    drawPegs(sh);
    for (var j = 0; j < state.rings.length; j++) {
      if (state.rings[j].hookedPeg >= 0) drawRing(state.rings[j], 'front', false, rs.rimAlpha);
    }
    for (var k = 0; k < state.rings.length; k++) {
      if (state.rings[k].hookedPeg < 0) drawRing(state.rings[k], 'full', isFinalRing, rs.rimAlpha);
    }

    drawBubbles();
    drawSoapBlinds();
    drawFloatPops();

    var glassTopY = (state.runMode === 'pvp') ? 48 : (getTopY() + 14);
    var glassH = Math.max(0, (arenaH - 48) - glassTopY);
    if (glassH > 12) {
      var glassLeftX = (-viewTransform.ox / Math.max(0.1, viewTransform.scale)) + 12;
      ctx.save();
      ctx.translate(glassLeftX, 0);
      ctx.fillStyle = getGlassHighlightGrad();
      ctx.fillRect(0, glassTopY, 20, glassH);
      ctx.restore();
    }
    ctx.restore();
  }

  // ==================== 3-TAB DEEP-SEA COLLECTOR VAULT MODAL ====================
  function renderVaultModal() {
    if (!elVaultModal) return;
    var st = getTotalStars();
    var doneCnt = getStagesClearedCount();
    if (elVaultTitle) elVaultTitle.textContent = L.vaultTitle;
    if (elVaultSub) elVaultSub.textContent = L.rankKickerFmt(getDiverRank(), st, CAMP.MAX_STARS, meta.coins);
    elTabStages.textContent = L.vaultTabs.stages;
    elTabGear.textContent = L.vaultTabs.gear;
    if (elTabBounties.childNodes[0]) elTabBounties.childNodes[0].nodeValue = L.vaultTabs.bounties;

    elTabStages.classList.toggle('is-active', state.vaultTab === 'stages');
    elTabGear.classList.toggle('is-active', state.vaultTab === 'gear');
    elTabBounties.classList.toggle('is-active', state.vaultTab === 'bounties');
    syncMetaHud();

    var isStages = state.vaultTab === 'stages';
    var isGear = state.vaultTab === 'gear';
    elVaultSubRow.classList.toggle('hidden', !(isStages || isGear));
    clearEl(elVaultSubRow);
    clearEl(elVaultList);

    if (isStages) {
      for (var wi = 0; wi < CAMP.WORLDS.length; wi++) {
        (function (idx, wObj) {
          var btn = mkEl('button', 'vault-sub-btn' + (state.vaultWorldIdx === idx ? ' is-active' : ''), wObj.shortName);
          btn.type = 'button';
          btn.addEventListener('click', function () { SFX.playUiTick(); state.vaultWorldIdx = idx; renderVaultModal(); });
          elVaultSubRow.appendChild(btn);
        })(wi, CAMP.WORLDS[wi]);
      }

      elVaultList.appendChild(mkEl('div', 'vl-prog-bar', L.vaultProgressFmt(st, CAMP.MAX_STARS, doneCnt, CAMP.ALL_STAGES.length)));

      // 2P Face-to-Face Water-Jet Sabotage Hero Card
      var pCard = mkEl('div', 'vl-endless-card vl-pvp-card');
      var pInf = mkEl('div', 'vl-row-info');
      pInf.appendChild(mkEl('div', 'vl-endless-title', L.pvpBannerTitle));
      pInf.appendChild(mkEl('div', 'vl-endless-sub', L.pvpBannerSub));
      var pBtn = mkEl('button', 'vl-act-btn is-ready', L.pvpGoBtn);
      pBtn.type = 'button';
      pBtn.addEventListener('click', function () { SFX.playUiTick(); startPvpRun(); });
      pCard.appendChild(pInf); pCard.appendChild(pBtn);
      elVaultList.appendChild(pCard);

      // Rank #1 Champion Async Boss Hero Card
      var bCard = mkEl('div', 'vl-endless-card vl-boss-card');
      var bInf = mkEl('div', 'vl-row-info');
      bInf.appendChild(mkEl('div', 'vl-endless-title', L.bossBannerTitle));
      bInf.appendChild(mkEl('div', 'vl-endless-sub', L.bossBannerSubFmt(state.bossProfile.name, state.bossProfile.targetSec.toFixed(1))));
      var bBtn = mkEl('button', 'vl-act-btn is-ready', L.bossGoBtn);
      bBtn.type = 'button';
      bBtn.addEventListener('click', function () { SFX.playUiTick(); startBossRun(); });
      bCard.appendChild(bInf); bCard.appendChild(bBtn);
      elVaultList.appendChild(bCard);

      // Endless Ladder Hero Card
      var eCard = mkEl('div', 'vl-endless-card');
      var eInf = mkEl('div', 'vl-row-info');
      eInf.appendChild(mkEl('div', 'vl-endless-title', L.endlessBannerTitle));
      eInf.appendChild(mkEl('div', 'vl-endless-sub', L.endlessBannerSub));
      var eBtn = mkEl('button', 'vl-act-btn is-ready', L.endlessGoBtn);
      eBtn.type = 'button';
      eBtn.addEventListener('click', function () { SFX.playUiTick(); startEndlessRun(); });
      eCard.appendChild(eInf); eCard.appendChild(eBtn);
      elVaultList.appendChild(eCard);

      var activeW = CAMP.WORLDS[state.vaultWorldIdx] || CAMP.WORLDS[0];
      elVaultList.appendChild(mkEl('div', 'vl-sec-title', activeW.name + ' · ' + activeW.tag));
      for (var si = 0; si < activeW.stages.length; si++) {
        (function (stObj) {
          var rec = meta.stages[stObj.id];
          var stN = rec ? rec.stars : 0;
          var starStr = (stN >= 1 ? '★' : '☆') + (stN >= 2 ? '★' : '☆') + (stN >= 3 ? '★' : '☆');
          var feats = [stObj.rings + L.stageRingUnit, stObj.time + 's', '3★≤' + Math.max(1, stObj.time - stObj.star3) + 's'];
          if (Math.abs(stObj.current) >= 20) feats.push(L.hazardCurrent);
          if (stObj.moveAmp > 0) feats.push(L.hazardMoving);
          if (stObj.bumpers.length > 0) feats.push(L.hazardBumper);
          if (rec) feats.push(rec.bestTime.toFixed(2) + 's');
          var row = mkEl('div', 'vl-row' + (state.runMode === 'stage' && state.activeStageId === stObj.id ? ' is-active' : ''));
          var inf = mkEl('div', 'vl-row-info');
          inf.appendChild(mkEl('div', 'vl-row-name', '#' + stObj.num + ' ' + stObj.name));
          inf.appendChild(mkEl('div', 'vl-row-desc', feats.join(' · ')));
          var goBtn = mkEl('button', 'vl-act-btn is-ready', L.vaultPlayPrefix + starStr);
          goBtn.type = 'button';
          goBtn.addEventListener('click', function () { SFX.playUiTick(); startStageRun(stObj.id); });
          row.appendChild(inf); row.appendChild(goBtn);
          elVaultList.appendChild(row);
        })(activeW.stages[si]);
      }
    } else if (isGear) {
      var subs = [
        ['shells', L.vaultGearShellsTab],
        ['rings', L.vaultGearRingsTab],
        ['jets', L.vaultGearJetTab]
      ];
      for (var sb = 0; sb < subs.length; sb++) {
        (function (key, lbl) {
          var b = mkEl('button', 'vault-sub-btn' + (state.vaultGearSub === key ? ' is-active' : ''), lbl);
          b.type = 'button';
          b.addEventListener('click', function () { SFX.playUiTick(); state.vaultGearSub = key; renderVaultModal(); });
          elVaultSubRow.appendChild(b);
        })(subs[sb][0], subs[sb][1]);
      }

      var today = getLocalDayNum();
      var done = meta.lastDailyDayNum === today;
      var streak = getActiveDailyStreak();
      elVaultList.appendChild(mkEl('div', 'daily-hook-strip' + (done ? ' is-done' : ''), done ? L.dailyHookDoneFmt(streak) : L.dailyHookOpenFmt(streak)));

      if (state.vaultGearSub === 'shells') {
        elVaultList.appendChild(mkEl('div', 'vl-sec-title', L.vaultSecShells));
        for (var shI = 0; shI < CAMP.SHELLS.length; shI++) {
          (function (sh) {
            var owned = !!meta.unlockedShells[sh.id];
            var eq = meta.equippedShell === sh.id;
            var canBuy = !owned && meta.coins >= sh.cost;
            var row = mkEl('div', 'vl-row' + (eq ? ' is-active' : ''));
            var inf = mkEl('div', 'vl-row-info');
            inf.appendChild(mkEl('div', 'vl-row-name', sh.name));
            inf.appendChild(mkEl('div', 'vl-row-desc', sh.desc));
            var sw = mkEl('div', 'vl-swatch'); sw.style.background = sh.sw; inf.appendChild(sw);

            var pair = mkEl('div', 'vl-btn-pair');
            var aud = mkEl('button', 'vl-aud-btn', L.vaultAudition);
            aud.type = 'button';
            aud.addEventListener('click', function () {
              if (SFX.isMuted()) { SFX.setMuted(false); syncMuteIcons(); }
              SFX.previewTone(sh.pitchMul, sh.scaleMode === 'pentatonic');
            });
            pair.appendChild(aud);

            var lbl = eq ? L.vaultOwned : (owned ? L.vaultEquip : L.vaultUnlockFmt(sh.cost));
            var act = mkEl('button', 'vl-act-btn' + (eq ? ' is-done' : (owned || canBuy ? ' is-ready' : '')), lbl);
            act.type = 'button';
            act.disabled = eq || (!owned && !canBuy);
            act.addEventListener('click', function () {
              if (!meta.unlockedShells[sh.id]) {
                if (meta.coins < sh.cost) return;
                meta.coins -= sh.cost;
                meta.unlockedShells[sh.id] = true;
              }
              meta.equippedShell = sh.id;
              state.activeShellId = sh.id;
              saveMeta();
              updateBodyClasses();
              syncHud();
              SFX.previewTone(sh.pitchMul, sh.scaleMode === 'pentatonic');
              renderVaultModal();
              renderFrame(0);
            });
            pair.appendChild(act);
            row.appendChild(inf); row.appendChild(pair);
            elVaultList.appendChild(row);
          })(CAMP.SHELLS[shI]);
        }
      } else if (state.vaultGearSub === 'rings') {
        elVaultList.appendChild(mkEl('div', 'vl-sec-title', L.vaultSecRings));
        for (var rI = 0; rI < CAMP.RING_SETS.length; rI++) {
          (function (rs) {
            var owned = !!meta.unlockedRings[rs.id];
            var eq = meta.equippedRings === rs.id;
            var canBuy = !owned && meta.coins >= rs.cost;
            var row = mkEl('div', 'vl-row' + (eq ? ' is-active' : ''));
            var inf = mkEl('div', 'vl-row-info');
            inf.appendChild(mkEl('div', 'vl-row-name', rs.name));
            inf.appendChild(mkEl('div', 'vl-row-desc', rs.desc));
            var sw = mkEl('div', 'vl-swatch'); sw.style.background = rs.sw; inf.appendChild(sw);

            var pair = mkEl('div', 'vl-btn-pair');
            var aud = mkEl('button', 'vl-aud-btn', L.vaultAudition);
            aud.type = 'button';
            aud.addEventListener('click', function () {
              if (SFX.isMuted()) { SFX.setMuted(false); syncMuteIcons(); }
              SFX.playRingHook(4, true, false, rs.pitchMul, !!rs.isFestive);
            });
            pair.appendChild(aud);

            var lbl = eq ? L.vaultOwned : (owned ? L.vaultEquip : L.vaultUnlockFmt(rs.cost));
            var act = mkEl('button', 'vl-act-btn' + (eq ? ' is-done' : (owned || canBuy ? ' is-ready' : '')), lbl);
            act.type = 'button';
            act.disabled = eq || (!owned && !canBuy);
            act.addEventListener('click', function () {
              if (!meta.unlockedRings[rs.id]) {
                if (meta.coins < rs.cost) return;
                meta.coins -= rs.cost;
                meta.unlockedRings[rs.id] = true;
              }
              meta.equippedRings = rs.id;
              for (var ri2 = 0; ri2 < state.rings.length; ri2++) {
                state.rings[ri2].color = getRingColor(rs, ri2, state.rings[ri2].isGold);
              }
              saveMeta();
              syncLiveRingBar();
              SFX.playRingHook(6, true, false, rs.pitchMul, !!rs.isFestive);
              renderVaultModal();
              renderFrame(0);
            });
            pair.appendChild(act);
            row.appendChild(inf); row.appendChild(pair);
            elVaultList.appendChild(row);
          })(CAMP.RING_SETS[rI]);
        }
      } else {
        elVaultList.appendChild(mkEl('div', 'vl-sec-title', L.vaultSecJet));
        for (var jI = 0; jI < CAMP.JET_UPGRADES.length; jI++) {
          (function (ju) {
            var isDone = meta.jetLevel >= ju.lv;
            var isNext = meta.jetLevel === ju.lv - 1;
            var canBuy = isNext && meta.coins >= ju.cost;
            var row = mkEl('div', 'vl-row' + (isNext ? ' is-active' : ''));
            var inf = mkEl('div', 'vl-row-info');
            inf.appendChild(mkEl('div', 'vl-row-name', ju.name));
            inf.appendChild(mkEl('div', 'vl-row-desc', ju.desc));
            var lbl = isDone ? (ju.lv === CAMP.JET_UPGRADES.length ? L.vaultMaxed : (L.vaultUpgraded || L.vaultMaxed)) : L.vaultUpgradeFmt(ju.cost);
            var act = mkEl('button', 'vl-act-btn' + (isDone ? ' is-done' : (canBuy ? ' is-ready' : '')), lbl);
            act.type = 'button';
            act.disabled = !canBuy;
            act.addEventListener('click', function () {
              if (meta.jetLevel !== ju.lv - 1 || meta.coins < ju.cost) return;
              meta.coins -= ju.cost;
              meta.jetLevel = ju.lv;
              saveMeta();
              SFX.playUpgrade();
              syncHud();
              renderVaultModal();
              showUiToast(L.jetUpgradedToast(meta.jetLevel));
            });
            row.appendChild(inf); row.appendChild(act);
            elVaultList.appendChild(row);
          })(CAMP.JET_UPGRADES[jI]);
        }
      }
    } else {
      var sorted = CAMP.BOUNTIES.slice().sort(function (a, b) {
        var ac = !!meta.claimedBounties[a.id];
        var bc = !!meta.claimedBounties[b.id];
        var ar = !ac && getBountyProgress(a) >= a.target;
        var br = !bc && getBountyProgress(b) >= b.target;
        return (ar ? 0 : (ac ? 2 : 1)) - (br ? 0 : (bc ? 2 : 1));
      });
      for (var k = 0; k < sorted.length; k++) {
        (function (bt) {
          var prog = Math.min(bt.target, getBountyProgress(bt));
          var claimed = !!meta.claimedBounties[bt.id];
          var ready = !claimed && prog >= bt.target;
          var row = mkEl('div', 'vl-row' + (ready ? ' is-active' : ''));
          var inf = mkEl('div', 'vl-row-info');
          inf.appendChild(mkEl('div', 'vl-row-name', bt.name));
          inf.appendChild(mkEl('div', 'vl-row-desc', bt.desc));
          inf.appendChild(mkEl('div', 'vl-row-prog', prog + ' / ' + bt.target));
          var lbl = claimed ? L.vaultClaimed : (ready ? L.vaultClaimFmt(bt.coins) : L.vaultLockedFmt(bt.coins));
          var act = mkEl('button', 'vl-act-btn' + (ready ? ' is-ready' : (claimed ? ' is-done' : '')), lbl);
          act.type = 'button';
          act.disabled = !ready;
          if (ready) {
            act.addEventListener('click', function () {
              if (meta.claimedBounties[bt.id]) return;
              meta.claimedBounties[bt.id] = true;
              meta.coins += bt.coins;
              saveMeta();
              SFX.playUpgrade();
              renderVaultModal();
            });
          }
          row.appendChild(inf); row.appendChild(act);
          elVaultList.appendChild(row);
        })(sorted[k]);
      }
    }
  }

  function openVaultModal(tabName, gearSub) {
    if (tabName) state.vaultTab = tabName;
    if (gearSub) state.vaultGearSub = gearSub;
    hideUiToast();
    renderVaultModal();
    elVaultModal.classList.remove('hidden');
  }

  function openRankModal() {
    if (!elRankModal) return;
    SFX.playUiTick();
    hideUiToast();
    elRankTitle.textContent = L.rankTitle;
    elRankMine.textContent = L.rankMyPrefix + L.rankLoading;
    clearEl(elRankList);
    elRankList.appendChild(mkEl('div', 'rank-empty', L.rankLoading));
    elRankModal.classList.remove('hidden');

    B.loadLeaderboard(1, 'week').then(function (res) {
      if (!res || !res.ok) {
        if (res && res.hidden) {
          state.xhsRankAvailable = false;
          if (elRankOpenBtn) elRankOpenBtn.classList.add('hidden');
          elRankModal.classList.add('hidden');
          return;
        }
        elRankMine.textContent = L.rankMyPrefix + L.rankPending;
        clearEl(elRankList);
        elRankList.appendChild(mkEl('div', 'rank-empty', L.rankRetry));
        return;
      }
      var mine = res.mine || {};
      var mineTxt = L.rankNotPart;
      if (mine.status === 'EXACT' || (typeof mine.rank === 'number' && mine.rank > 0)) {
        mineTxt = '#' + mine.rank + (mine.score ? (' (' + L.formatRankScore(mine.score) + ')') : '');
      } else if (mine.status === 'PENDING') mineTxt = L.rankPending;
      else if (mine.status === 'OVER_LIMIT') mineTxt = L.rankOverLimit;
      else if (mine.status === 'NO_SCORE') mineTxt = L.rankNoScore;
      elRankMine.textContent = L.rankMyPrefix + mineTxt;

      clearEl(elRankList);
      if (!res.list || res.list.length === 0) {
        elRankList.appendChild(mkEl('div', 'rank-empty', L.rankEmpty));
        return;
      }
      var maxRows = Math.min(20, res.list.length);
      for (var i = 0; i < maxRows; i++) {
        var it = res.list[i] || {};
        var row = mkEl('div', 'rank-row');
        row.appendChild(mkEl('span', '', '#' + (it.rank || (i + 1)) + ' ' + (it.nickname || L.rankAnon)));
        row.appendChild(mkEl('span', '', L.formatRankScore(it.score)));
        elRankList.appendChild(row);
      }
    });
  }

  function syncMuteIcons() {
    var m = SFX.isMuted();
    elIconOn.classList.toggle('hidden', m);
    elIconOff.classList.toggle('hidden', !m);
  }

  function bindPumpButton(btn, side) {
    if (!btn) return;
    btn.addEventListener('contextmenu', function (ev) { if (ev && ev.preventDefault) ev.preventDefault(); });
    if (typeof window.PointerEvent === 'function') {
      btn.addEventListener('pointerdown', function (ev) {
        if (ev.pointerType === 'mouse' && typeof ev.button === 'number' && ev.button !== 0) return;
        ev.preventDefault();
        fireJet(side);
      });
    } else {
      var lastTouchMs = 0;
      btn.addEventListener('touchstart', function (ev) {
        ev.preventDefault();
        lastTouchMs = performance.now();
        var cnt = (ev.changedTouches && ev.changedTouches.length) || 1;
        for (var i = 0; i < cnt; i++) fireJet(side);
      }, { passive: false });
      btn.addEventListener('mousedown', function (ev) {
        if ((typeof ev.button === 'number' && ev.button !== 0) || performance.now() - lastTouchMs < 500) return;
        ev.preventDefault();
        fireJet(side);
      });
    }
  }

  bindPumpButton(elPumpLeft, 'left');
  bindPumpButton(elPumpRight, 'right');
  bindPumpButton(elP2LeftBtn, 'p2_left');
  bindPumpButton(elP2RightBtn, 'p2_right');

  function bindActionButton(btn, fn) {
    if (!btn) return;
    btn.addEventListener('contextmenu', function (ev) { if (ev && ev.preventDefault) ev.preventDefault(); });
    if (typeof window.PointerEvent === 'function') {
      btn.addEventListener('pointerdown', function (ev) {
        if (ev.pointerType === 'mouse' && typeof ev.button === 'number' && ev.button !== 0) return;
        ev.preventDefault();
        fn();
      });
    } else {
      var lastTouchMs = 0;
      btn.addEventListener('touchstart', function (ev) {
        ev.preventDefault();
        lastTouchMs = performance.now();
        fn();
      }, { passive: false });
      btn.addEventListener('mousedown', function (ev) {
        if ((typeof ev.button === 'number' && ev.button !== 0) || performance.now() - lastTouchMs < 500) return;
        ev.preventDefault();
        fn();
      });
    }
  }

  bindActionButton(elP1SabBtn, function () { triggerSabotage(1); });
  bindActionButton(elP2SabBtn, function () { triggerSabotage(2); });

  var tankTarget = canvasWrap || canvas;
  tankTarget.addEventListener('contextmenu', function (ev) { if (ev && ev.preventDefault) ev.preventDefault(); });
  tankTarget.addEventListener('gesturestart', function (ev) { if (ev && ev.preventDefault) ev.preventDefault(); });

  function handleTankInput(clientX, clientY) {
    var rect = tankTarget.getBoundingClientRect();
    if (!rect || rect.width <= 0 || rect.height <= 0) return;
    // Check tappable Foam Blast bubbles first!
    if (state.soapBlinds.length > 0 && typeof clientY === 'number') {
      var dpr = viewTransform.dpr || 2;
      var cx = (clientX - rect.left) * dpr;
      var cy = (clientY - rect.top) * dpr;
      var tx = (cx - viewTransform.ox) / Math.max(0.1, viewTransform.scale);
      var ty = (cy - viewTransform.oy) / Math.max(0.1, viewTransform.scale);
      if (popSoapAt(tx, ty)) return;
    }
    if (state.runMode === 'pvp' && typeof clientY === 'number') {
      var isTopHalf = (clientY - rect.top) < rect.height * 0.5;
      var isLeftSide = (clientX - rect.left) < rect.width * 0.5;
      if (isTopHalf) {
        var rotP2 = isP2DeckRotated();
        fireJet(isLeftSide ? (rotP2 ? 'p2_right' : 'p2_left') : (rotP2 ? 'p2_left' : 'p2_right'));
      } else {
        fireJet(isLeftSide ? 'left' : 'right');
      }
      return;
    }
    var side = (clientX - rect.left) < rect.width * 0.5 ? 'left' : 'right';
    fireJet(side);
  }

  if (typeof window.PointerEvent === 'function') {
    tankTarget.addEventListener('pointerdown', function (ev) {
      if (isModalOpen()) return;
      if (ev.pointerType === 'mouse' && typeof ev.button === 'number' && ev.button !== 0) return;
      ev.preventDefault();
      handleTankInput(ev.clientX, ev.clientY);
    });
  } else {
    var lastCanvasTouchMs = 0;
    tankTarget.addEventListener('touchstart', function (ev) {
      if (isModalOpen()) return;
      ev.preventDefault();
      lastCanvasTouchMs = performance.now();
      if (ev.changedTouches && ev.changedTouches.length > 0) {
        for (var i = 0; i < ev.changedTouches.length; i++) {
          handleTankInput(ev.changedTouches[i].clientX, ev.changedTouches[i].clientY);
        }
      }
    }, { passive: false });
    tankTarget.addEventListener('mousedown', function (ev) {
      if (isModalOpen() || (typeof ev.button === 'number' && ev.button !== 0) || performance.now() - lastCanvasTouchMs < 500) return;
      ev.preventDefault();
      handleTankInput(ev.clientX, ev.clientY);
    });
  }

  function cycleUnlockedShell() {
    SFX.unlock();
    SFX.playUiTick();
    if (state.runMode === 'pvp' && state.phase === 'finished') {
      startDailyRun(false);
      renderFrame(0);
      return;
    }
    var unlocked = [];
    for (var i = 0; i < CAMP.SHELLS.length; i++) {
      if (meta.unlockedShells[CAMP.SHELLS[i].id]) unlocked.push(CAMP.SHELLS[i].id);
    }
    if (unlocked.length <= 1) return;
    var curIdx = unlocked.indexOf(state.activeShellId);
    var nextId = unlocked[(curIdx + 1) % unlocked.length];
    meta.equippedShell = nextId;
    state.activeShellId = nextId;
    saveMeta();
    updateBodyClasses();
    syncHud();
    if (state.phase === 'finished') refreshResultCard();
    renderFrame(0);
  }

  if (elShellCycle) elShellCycle.addEventListener('click', cycleUnlockedShell);
  if (elSwitchShellBtn) elSwitchShellBtn.addEventListener('click', cycleUnlockedShell);

  if (elModeDailyBtn) {
    elModeDailyBtn.addEventListener('click', function () {
      SFX.unlock(); SFX.playUiTick();
      startDailyRun(false);
      showUiToast(L.dailyToast);
    });
  }
  if (elModeEndlessBtn) {
    elModeEndlessBtn.addEventListener('click', function () {
      SFX.unlock(); SFX.playUiTick();
      startEndlessRun();
    });
  }
  if (elModeBossBtn) {
    elModeBossBtn.addEventListener('click', function () {
      SFX.unlock(); SFX.playUiTick();
      startBossRun();
    });
  }
  if (elModePvpBtn) {
    elModePvpBtn.addEventListener('click', function () {
      SFX.unlock(); SFX.playUiTick();
      startPvpRun();
    });
  }
  if (elPvpExitBtn) {
    elPvpExitBtn.addEventListener('click', function () {
      SFX.unlock(); SFX.playUiTick();
      if (!pvpExitArmed) {
        pvpExitArmed = true;
        elPvpExitBtn.textContent = L.pvp.exitConfirmBtn;
        elPvpExitBtn.classList.add('is-armed');
        showUiToast(L.pvp.exitConfirmToast);
        if (pvpExitArmTimer) clearTimeout(pvpExitArmTimer);
        pvpExitArmTimer = setTimeout(function () { disarmPvpExit(); }, 2500);
        return;
      }
      disarmPvpExit();
      startDailyRun(false);
      renderFrame(0);
    });
  }
  if (elCashOutBtn) {
    elCashOutBtn.addEventListener('click', function () {
      if (state.runMode === 'endless' && state.endlessHearts > 0 && !state.reportSettled) {
        state.endlessHearts = 0;
        renderHeartsHud();
        finishRun(state.endlessWaves >= 1);
      }
    });
  }

  if (elQuickReset) {
    elQuickReset.addEventListener('click', function () {
      SFX.unlock(); SFX.playUiTick();
      if (state.runMode === 'endless') startEndlessRun();
      else if (state.runMode === 'pvp') startPvpRun();
      else if (state.runMode === 'boss') startBossRun();
      else if (state.runMode === 'stage') startStageRun(state.activeStageId);
      else startDailyRun(false);
      renderFrame(0);
    });
  }

  if (elReplayBtn) {
    elReplayBtn.addEventListener('click', function () {
      SFX.unlock(); SFX.playUiTick();
      if (state.runMode === 'endless') startEndlessRun();
      else if (state.runMode === 'pvp') startPvpRun();
      else if (state.runMode === 'boss') startBossRun();
      else if (state.runMode === 'stage') {
        var curS = CAMP.STAGE_MAP[state.activeStageId];
        if (state.clearedRun && curS && curS.index + 1 < CAMP.ALL_STAGES.length) {
          startStageRun(CAMP.ALL_STAGES[curS.index + 1].id);
        } else {
          startStageRun(state.activeStageId);
        }
      } else {
        startDailyRun(false);
      }
      renderFrame(0);
    });
  }

  if (elVaultBtn) elVaultBtn.addEventListener('click', function () { SFX.unlock(); SFX.playUiTick(); openVaultModal(countClaimableBounties() > 0 ? 'bounties' : 'stages'); });
  if (elJetBtn) elJetBtn.addEventListener('click', function () { SFX.unlock(); SFX.playUiTick(); openVaultModal('gear', 'jets'); });
  if (elResVaultBtn) {
    elResVaultBtn.addEventListener('click', function () {
      SFX.playUiTick();
      elResult.classList.add('hidden');
      openVaultModal(countClaimableBounties() > 0 ? 'bounties' : 'gear', 'jets');
    });
  }
  if (elVaultCloseBtn) {
    elVaultCloseBtn.addEventListener('click', function () {
      SFX.playUiTick();
      elVaultModal.classList.add('hidden');
      if (state.phase === 'finished' || state.reportSettled) {
        refreshResultCard();
        elResult.classList.remove('hidden');
      }
    });
  }
  if (elTabStages) elTabStages.addEventListener('click', function () { SFX.playUiTick(); state.vaultTab = 'stages'; renderVaultModal(); });
  if (elTabGear) elTabGear.addEventListener('click', function () { SFX.playUiTick(); state.vaultTab = 'gear'; renderVaultModal(); });
  if (elTabBounties) elTabBounties.addEventListener('click', function () { SFX.playUiTick(); state.vaultTab = 'bounties'; renderVaultModal(); });

  if (elCopyResultBtn) {
    elCopyResultBtn.addEventListener('click', function () {
      SFX.playUiTick();
      if (state.xhsShareAvailable) {
        B.triggerNativeShare().then(function (res) {
          if (!res || !res.ok) {
            if (elShareTextBox) { elShareTextBox.value = state.lastShareText; elShareTextBox.classList.remove('hidden'); try { elShareTextBox.focus(); elShareTextBox.select(); } catch (e) {} }
            elCopyResultBtn.textContent = L.copiedBtn;
          }
        });
        return;
      }
      if (elShareTextBox) { elShareTextBox.value = state.lastShareText; elShareTextBox.classList.remove('hidden'); try { elShareTextBox.focus(); elShareTextBox.select(); } catch (e) {} }
      elCopyResultBtn.textContent = L.copiedBtn;
    });
  }
  if (elRankOpenBtn) elRankOpenBtn.addEventListener('click', openRankModal);
  if (elRankCloseBtn && elRankModal) elRankCloseBtn.addEventListener('click', function () { SFX.playUiTick(); elRankModal.classList.add('hidden'); });
  if (elRewardBtn) {
    elRewardBtn.addEventListener('click', function () {
      SFX.playUiTick();
      B.triggerReward().then(function (res) { if (res && res.ok) elRewardBtn.textContent = L.rewardDone; });
    });
  }

  elMuteBtn.addEventListener('click', function () {
    SFX.setMuted(!SFX.isMuted());
    syncMuteIcons();
    if (!SFX.isMuted()) SFX.playUiTick();
  });

  window.addEventListener('keydown', function (ev) {
    if (ev.repeat || isModalOpen()) return;
    if (state.runMode === 'pvp') {
      var rotKey = isP2DeckRotated();
      if (ev.key === 'a' || ev.key === 'A') fireJet('left');
      else if (ev.key === 'd' || ev.key === 'D') fireJet('right');
      else if (ev.key === 's' || ev.key === 'S') triggerSabotage(1);
      else if (ev.key === 'ArrowLeft') fireJet(rotKey ? 'p2_right' : 'p2_left');
      else if (ev.key === 'ArrowRight') fireJet(rotKey ? 'p2_left' : 'p2_right');
      else if (ev.key === 'ArrowDown') triggerSabotage(2);
      return;
    }
    if (ev.key === 'ArrowLeft' || ev.key === 'a' || ev.key === 'A') fireJet('left');
    else if (ev.key === 'ArrowRight' || ev.key === 'd' || ev.key === 'D') fireJet('right');
  });

  B.isLeaderboardReady().then(function (ok) { state.xhsRankAvailable = !!ok; if (ok && elRankOpenBtn) elRankOpenBtn.classList.remove('hidden'); });
  B.isRewardReady().then(function (ok) { state.xhsRewardAvailable = !!ok; if (ok && elRewardBtn) elRewardBtn.classList.remove('hidden'); if (ok) B.enableCloseRetention(); });
  B.isNativeShareReady().then(function (ok) { state.xhsShareAvailable = !!ok; if (ok && elCopyResultBtn) elCopyResultBtn.textContent = L.shareCardBtn || L.copyBtn; });
  B.checkAuthorFollow().then(function (st) {
    if (st && st.ok && st.hasBonus) state.bossFollowBonus = true;
  }, function () {});
  refreshChampionProfile();

  // Deterministic QA API for E2E, 2P Sabotage, Koi Pond & Physics Verification
  window.__AQUA_QA = {
    getState: function () {
      return {
        stageCount: CAMP.ALL_STAGES.length,
        shellCount: CAMP.SHELLS.length,
        ringSetCount: CAMP.RING_SETS.length,
        jetMax: CAMP.JET_UPGRADES.length,
        bountyCount: CAMP.BOUNTIES.length,
        seasonId: activeSeason.id,
        seasonShell: activeSeason.shellId,
        runMode: state.runMode,
        stageId: state.activeStageId,
        shellId: state.activeShellId,
        ringsId: meta.equippedRings,
        jetLevel: meta.jetLevel,
        phase: state.phase,
        hooked: countHooked(),
        totalRings: state.totalRings,
        timeLeft: state.timeLeft,
        coins: meta.coins,
        totalStars: getTotalStars(),
        endlessHearts: state.endlessHearts,
        endlessWaves: state.endlessWaves,
        p1Score: state.p1Score,
        p2Score: state.p2Score,
        p1SabCharge: state.p1SabCharge,
        p2SabCharge: state.p2SabCharge,
        pvpSteals: state.pvpStealsP1 + state.pvpStealsP2,
        soapCount: state.soapBlinds.length,
        koiCount: state.koiList.length,
        bossName: state.bossProfile.name,
        dpr: viewTransform.dpr,
        canvasW: canvas.width,
        canvasH: canvas.height,
        resultVisible: !!(elResult && !elResult.classList.contains('hidden')),
        peg0X: state.pegs[0] ? state.pegs[0].x : 0
      };
    },
    fireJet: fireJet,
    triggerSabotage: triggerSabotage,
    chargeSabotage: function (pNum) {
      if (pNum === 1) state.p1SabCharge = 100;
      else state.p2SabCharge = 100;
      syncPvpHud();
    },
    hookNextRing: function (asGold, pegIdxOverride) {
      if (state.phase === 'ready') { state.phase = 'playing'; elTapCoach.classList.add('hidden'); }
      for (var i = 0; i < state.rings.length; i++) {
        var r = state.rings[i];
        if (r.hookedPeg >= 0) continue;
        if (asGold && !r.isGold) continue;
        var pg = state.pegs[(typeof pegIdxOverride === 'number' ? pegIdxOverride : (i % state.pegs.length))];
        r.x = pg.x;
        r.y = pg.inverted ? (pg.topY + 6) : (pg.topY - 6);
        r.vx = 0;
        r.vy = pg.inverted ? -140 : 140;
        stepPhysics(0.06);
        renderFrame(0);
        return true;
      }
      return false;
    },
    clearCurrentRun: function (elapsedSec) {
      if (state.phase === 'ready') { state.phase = 'playing'; elTapCoach.classList.add('hidden'); }
      if (state.pumps < 12) state.pumps += 18;
      state.elapsed = elapsedSec || 11.5;
      for (var i = 0; i < state.rings.length; i++) {
        var r = state.rings[i];
        if (r.hookedPeg >= 0) continue;
        var pg = state.pegs[i % state.pegs.length];
        r.x = pg.x;
        r.y = pg.inverted ? (pg.topY + 6) : (pg.topY - 6);
        r.vx = 0;
        r.vy = pg.inverted ? -140 : 140;
        stepPhysics(0.06);
      }
      state.pendingFinishTimer = 0.001;
      stepPhysics(0.02);
      renderFrame(0);
    },
    forceTimeout: function () {
      if (state.phase === 'ready') { state.phase = 'playing'; elTapCoach.classList.add('hidden'); }
      state.elapsed = state.duration + state.bonusSec + 1;
      state.timeLeft = 0;
      stepPhysics(0.02);
      renderFrame(0);
    },
    startDaily: startDailyRun,
    startStage: startStageRun,
    startEndless: startEndlessRun,
    startPvp: startPvpRun,
    startBoss: startBossRun,
    openVault: openVaultModal,
    setShell: function (id) { meta.unlockedShells[id] = true; meta.equippedShell = id; state.activeShellId = id; saveMeta(); updateBodyClasses(); syncHud(); renderFrame(0); },
    setRings: function (id) {
      meta.unlockedRings[id] = true; meta.equippedRings = id;
      var rs = getRingSetObj(id);
      for (var i = 0; i < state.rings.length; i++) state.rings[i].color = getRingColor(rs, i, state.rings[i].isGold);
      saveMeta(); syncLiveRingBar(); renderFrame(0);
    },
    _debug: { meta: meta, state: state, stepPhysics: stepPhysics, finishRun: finishRun }
  };

  elTitle.textContent = L.title;
  elPumpLeftLbl.textContent = L.pumpLeft;
  elPumpRightLbl.textContent = L.pumpRight;
  syncCanvasSize();
  initAmbientSnow();
  initKoiList();
  syncMetaHud();

  var qaMode = getQueryParam('qa_state');
  if (qaMode === 'pvp') {
    startPvpRun();
  } else if (qaMode === 'boss') {
    startBossRun();
  } else if (qaMode === 'koi') {
    meta.equippedShell = 'cny_koi';
    meta.equippedRings = 'cny_jade_gold';
    startDailyRun(true);
  } else {
    startDailyRun(!!qaMode);
  }

  var rafId = null;
  var lastTs = performance.now();

  function tick(now) {
    if (document.hidden) {
      rafId = null;
      return;
    }
    var dt = Math.min(0.05, Math.max(0, (now - lastTs) / 1000));
    lastTs = now;
    renderFrame(dt);
    rafId = window.requestAnimationFrame(tick);
  }
  function startLoop() {
    if (getQueryParam('qa_state') || rafId !== null || document.hidden) return;
    lastTs = performance.now();
    rafId = window.requestAnimationFrame(tick);
  }
  function stopLoop() {
    if (rafId !== null) { window.cancelAnimationFrame(rafId); rafId = null; }
  }

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stopLoop();
    else { syncCanvasSize(); startLoop(); }
  });
  window.addEventListener('pagehide', stopLoop);
  window.addEventListener('pageshow', function () { syncCanvasSize(); startLoop(); });

  if (!getQueryParam('qa_state')) startLoop();
  else renderFrame(0);
})();
