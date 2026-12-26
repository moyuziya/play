/* 50/50 Cut: Grand Chef v3.1 (L4) - Pure ES5, strict DOM builders, safeInt + allowlist save,
 * 30 Gourmet Dishes (90★ Chef Atelier), 6 Sculpted Blades, 6 Studio Boards, 3-Heart Endless Ladder,
 * Rotating Turntable & Locked Silver-Cloche Blackout Cuts, Daily 5 Streak + Day-3/7 Chests, 18 Bounties!
 */
(function () {
  'use strict';

  var L = window.SPLIT_LOCALE;
  var SEASONS_MOD = window.SPLIT_SEASONS || null;
  var CAMP = window.SPLIT_CAMPAIGN || { CHAPTERS: [], ALL_DISHES: [], DISH_MAP: {}, BLADES: [], BOARDS: [], BOUNTIES: [], RANKS: [], MAX_STARS: 90 };
  var SFX = window.SplitSFX;
  var B = window.YumoBridge || {
    isFeedRail: function () { return false; },
    isLeaderboardReady: function () { return Promise.resolve(false); },
    isRewardReady: function () { return Promise.resolve(false); },
    enableCloseRetention: function () {},
    submitScore: function () { return Promise.resolve({ ok: false }); },
    loadLeaderboard: function () { return Promise.resolve({ ok: false }); },
    getTopChampion: function () { return Promise.resolve({ ok: false }); },
    syncSharedPass: function () { return Promise.resolve({ ok: false }); },
    triggerReward: function () { return Promise.resolve({ ok: false }); },
    triggerNativeShare: function () { return Promise.resolve({ ok: false }); },
    isNativeShareReady: function () { return Promise.resolve(false); },
    haptic: function () {}
  };

  var STORAGE_KEY = 'yumo_split_chef_v3_' + (L && L.lang === 'en' ? 'en' : 'cn');

  var canvas = document.getElementById('gameCanvas');
  var ctx = canvas.getContext('2d');
  var canvasWrap = document.getElementById('canvasWrap');
  var miniCanvas = document.getElementById('miniProofCanvas');
  var miniCtx = miniCanvas ? miniCanvas.getContext('2d') : null;

  var elRankKicker = document.getElementById('rankKicker');
  var elTitle = document.getElementById('gameTitle');
  var elRoundPill = document.getElementById('roundPill');
  var elEndlessHearts = document.getElementById('endlessHearts');
  var elAtelierBtn = document.getElementById('atelierBtn');
  var elDotAtelier = document.getElementById('dotAtelier');
  var elBladeBtn = document.getElementById('bladeBtn');
  var elMuteBtn = document.getElementById('muteBtn');
  var elIconOn = document.getElementById('iconSoundOn');
  var elIconOff = document.getElementById('iconSoundOff');
  var elDailyHookStrip = document.getElementById('dailyHookStrip');

  var elItemName = document.getElementById('itemName');
  var elDeckDailyBtn = document.getElementById('deckDailyBtn');
  var elDeckEndlessBtn = document.getElementById('deckEndlessBtn');
  var elDeckDuelBtn = document.getElementById('deckDuelBtn');
  var elBlindBanner = document.getElementById('blindBanner');
  var elSpinBadge = document.getElementById('spinBadge');
  var elDuelCenterBanner = document.getElementById('duelCenterBanner');
  var elWhiffToast = document.getElementById('whiffToast');
  var elTapCoach = document.getElementById('tapCoach');

  var elDuelTopBar = document.getElementById('duelTopBar');
  var elDuelBottomBar = document.getElementById('duelBottomBar');
  var elDuelP2Name = document.getElementById('duelP2Name');
  var elDuelP2Dots = document.getElementById('duelP2Dots');
  var elDuelP2Stat = document.getElementById('duelP2Stat');
  var elDuelP2Alert = document.getElementById('duelP2Alert');
  var elDuelP2SliceBtn = document.getElementById('duelP2SliceBtn');
  var elDuelExitTopBtn = document.getElementById('duelExitTopBtn');
  var elDuelP1Name = document.getElementById('duelP1Name');
  var elDuelP1Dots = document.getElementById('duelP1Dots');
  var elDuelP1Stat = document.getElementById('duelP1Stat');
  var elDuelP1Alert = document.getElementById('duelP1Alert');
  var elDuelP1SliceBtn = document.getElementById('duelP1SliceBtn');
  var elDuelExitBotBtn = document.getElementById('duelExitBotBtn');
  var elRelayBadge = document.getElementById('relayBadge');

  var elDuelModal = document.getElementById('duelModal');
  var elDuelModalTitle = document.getElementById('duelModalTitle');
  var elDuelModalSub = document.getElementById('duelModalSub');
  var elDuelModalCloseBtn = document.getElementById('duelModalCloseBtn');
  var elPickDuelFaceBtn = document.getElementById('pickDuelFaceBtn');
  var elPickDuelFaceTitle = document.getElementById('pickDuelFaceTitle');
  var elPickDuelFaceDesc = document.getElementById('pickDuelFaceDesc');
  var elPickDuelRelayBtn = document.getElementById('pickDuelRelayBtn');
  var elPickDuelRelayTitle = document.getElementById('pickDuelRelayTitle');
  var elPickDuelRelayDesc = document.getElementById('pickDuelRelayDesc');
  var elDuelWagerLabel = document.getElementById('duelWagerLabel');
  var elDuelWagerRow = document.getElementById('duelWagerRow');
  var elDuelStartBtn = document.getElementById('duelStartBtn');

  var elRelayHandoffOverlay = document.getElementById('relayHandoffOverlay');
  var elRelayHandoffTitle = document.getElementById('relayHandoffTitle');
  var elRelayHandoffSub = document.getElementById('relayHandoffSub');
  var elRelayGoP2Btn = document.getElementById('relayGoP2Btn');

  var elYouReadout = document.getElementById('youReadout');
  var elThemReadout = document.getElementById('themReadout');
  var elDeltaBadge = document.getElementById('deltaBadge');
  var elMeterFill = document.getElementById('meterFillYou');
  var elRoundRoast = document.getElementById('roundRoast');
  var elCashOutBtn = document.getElementById('cashOutBtn');
  var elNextBtn = document.getElementById('nextBtn');

  var elTargetCycle = document.getElementById('targetCycleBtn');
  var elThemeCycle = document.getElementById('themeCycleBtn');
  var elModeToggle = document.getElementById('modeToggleBtn');
  var elQuickReset = document.getElementById('quickResetBtn');

  var elAtelierModal = document.getElementById('atelierModal');
  var elAtelierTitle = document.getElementById('atelierTitle');
  var elAtelierSub = document.getElementById('atelierSub');
  var elAtelierCloseBtn = document.getElementById('atelierCloseBtn');
  var elTabMenu = document.getElementById('tabAtelierMenu');
  var elTabGear = document.getElementById('tabAtelierGear');
  var elTabBounties = document.getElementById('tabAtelierBounties');
  var elDotTabBounties = document.getElementById('dotTabBounties');
  var elAtelierSubRow = document.getElementById('atelierSubRow');
  var elAtelierList = document.getElementById('atelierList');

  var elReceipt = document.getElementById('receiptOverlay');
  var elReceiptBrand = document.getElementById('receiptBrand');
  var elReceiptSub = document.getElementById('receiptSub');
  var elReceiptAvgLabel = document.getElementById('receiptAvgLabel');
  var elReceiptAvgVal = document.getElementById('receiptAvgVal');
  var elReceiptBeatLine = document.getElementById('receiptBeatLine');
  var elReceiptStamp = document.getElementById('receiptStamp');
  var elRcPbBadge = document.getElementById('rcPbBadge');
  var elRcChampBanner = document.getElementById('rcChampBanner');
  var elRcCoinsBanner = document.getElementById('rcCoinsBanner');
  var elReceiptRows = document.getElementById('receiptRows');
  var elReceiptVerdict = document.getElementById('receiptVerdict');
  var elReceiptDare = document.getElementById('receiptDare');
  var elShareTextBox = document.getElementById('shareTextBox');
  var elCopyResultBtn = document.getElementById('copyResultBtn');
  var elRankOpenBtn = document.getElementById('rankOpenBtn');
  var elRewardBtn = document.getElementById('rewardBtn');
  var elReplayBtn = document.getElementById('replayBtn');
  var elRcAtelierBtn = document.getElementById('rcAtelierBtn');
  var elDotRcAtelier = document.getElementById('dotRcAtelier');
  var elSwitchThemeBtn = document.getElementById('switchThemeBtn');

  var elRankModal = document.getElementById('rankModal');
  var elRankTitle = document.getElementById('rankTitle');
  var elRankCloseBtn = document.getElementById('rankCloseBtn');
  var elRankMine = document.getElementById('rankMine');
  var elRankList = document.getElementById('rankList');
  var elUiToast = document.getElementById('uiToast');

  // Preload all 4 Studio Cutting Board WebP Textures
  var BOARD_IMGS = {};
  (function () {
    var keys = ['walnut', 'hinoki', 'marble', 'slate'];
    for (var i = 0; i < keys.length; i++) {
      (function (k) {
        var img = new Image();
        var rec = { img: img, ready: false };
        img.onload = function () { rec.ready = true; if (typeof renderFrame === 'function') renderFrame(0); };
        img.src = './' + k + '-board.webp';
        BOARD_IMGS[k] = rec;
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
  function safeInt(v, fallback, minV, maxV) {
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
      if (Object.prototype.hasOwnProperty.call(obj, k) && allow[k] && obj[k] === true) out[k] = true;
    }
    return out;
  }
  function getLocalDayNum() {
    var d = new Date();
    return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
  }

  function defaultMeta() {
    var defBoard = (SEASONS_MOD && SEASONS_MOD.ACTIVE && SEASONS_MOD.ACTIVE.defaultBoard) || 'walnut';
    return {
      coins: 60,
      equippedBlade: 'santoku',
      equippedBoard: defBoard,
      customBoardChosen: false,
      unlockedBlades: { santoku: true },
      unlockedBoards: { walnut: true, hinoki: true, marble: true, slate: defBoard === 'slate' },
      dishes: {},
      archivedDishes: {},
      claimedBounties: {},
      surgicalCuts: 0,
      crownCuts: 0,
      blindMasters: 0,
      bestEndless: 0,
      dailyWins: 0,
      dailyStreak: 0,
      bestDailyStreak: 0,
      lastDailyDayNum: 0,
      bestScore: 0,
      duelPlayed: 0,
      duelCoinsDayNum: 0,
      duelCoinsToday: 0
    };
  }

  function loadMeta() {
    var def = defaultMeta();
    var validBlades = {}, validBoards = {}, validDishes = {}, validBounties = {}, allKnownDishes = {};
    for (var i = 0; i < CAMP.BLADES.length; i++) validBlades[CAMP.BLADES[i].id] = true;
    for (var j = 0; j < CAMP.BOARDS.length; j++) validBoards[CAMP.BOARDS[j].id] = true;
    for (var k = 0; k < CAMP.ALL_DISHES.length; k++) {
      validDishes[CAMP.ALL_DISHES[k].id] = true;
      allKnownDishes[CAMP.ALL_DISHES[k].id] = true;
    }
    if (SEASONS_MOD && SEASONS_MOD.ALL_KNOWN_DISH_IDS) {
      for (var sk in SEASONS_MOD.ALL_KNOWN_DISH_IDS) {
        if (Object.prototype.hasOwnProperty.call(SEASONS_MOD.ALL_KNOWN_DISH_IDS, sk)) allKnownDishes[sk] = true;
      }
    }
    for (var b = 0; b < CAMP.BOUNTIES.length; b++) validBounties[CAMP.BOUNTIES[b].id] = true;

    try {
      var raw = window.localStorage && window.localStorage.getItem(STORAGE_KEY);
      if (!raw && window.localStorage) {
        var oldBest = parseFloat(window.localStorage.getItem('yumo_split5050_best') || '0');
        if (isFinite(oldBest) && oldBest > 0 && oldBest <= 100) def.bestScore = Math.round(oldBest * 100) / 100;
        return def;
      }
      if (!raw) return def;
      var p = JSON.parse(raw);
      if (!p || typeof p !== 'object' || Array.isArray(p)) return def;

      def.coins = safeInt(p.coins, 60, 0, 9999999);
      def.unlockedBlades = sanitizeBoolMap(p.unlockedBlades, validBlades);
      def.unlockedBlades.santoku = true;
      def.unlockedBoards = sanitizeBoolMap(p.unlockedBoards, validBoards);
      def.unlockedBoards.walnut = true; def.unlockedBoards.hinoki = true; def.unlockedBoards.marble = true;
      var activeDefBoard = (SEASONS_MOD && SEASONS_MOD.ACTIVE && SEASONS_MOD.ACTIVE.defaultBoard) || 'walnut';
      if (activeDefBoard === 'slate') def.unlockedBoards.slate = true;
      def.customBoardChosen = !!p.customBoardChosen;

      def.equippedBlade = (typeof p.equippedBlade === 'string' && validBlades[p.equippedBlade] && def.unlockedBlades[p.equippedBlade]) ? p.equippedBlade : 'santoku';
      def.equippedBoard = (def.customBoardChosen && typeof p.equippedBoard === 'string' && validBoards[p.equippedBoard] && def.unlockedBoards[p.equippedBoard]) ? p.equippedBoard : activeDefBoard;

      def.claimedBounties = sanitizeBoolMap(p.claimedBounties, validBounties);
      def.surgicalCuts = safeInt(p.surgicalCuts, 0, 0, 999999);
      def.crownCuts = safeInt(p.crownCuts, 0, 0, 999999);
      def.blindMasters = safeInt(p.blindMasters, 0, 0, 999999);
      def.bestEndless = safeInt(p.bestEndless, 0, 0, 9999);
      def.dailyWins = safeInt(p.dailyWins, 0, 0, 99999);
      def.dailyStreak = safeInt(p.dailyStreak, 0, 0, 9999);
      def.bestDailyStreak = Math.max(def.dailyStreak, safeInt(p.bestDailyStreak, 0, 0, 9999));
      def.lastDailyDayNum = safeInt(p.lastDailyDayNum, 0, 0, 999999);
      def.duelPlayed = safeInt(p.duelPlayed, 0, 0, 99999);
      def.duelCoinsDayNum = safeInt(p.duelCoinsDayNum, 0, 0, 999999);
      def.duelCoinsToday = safeInt(p.duelCoinsToday, 0, 0, 99);
      var bs = Number(p.bestScore);
      if (isFinite(bs) && bs >= 0 && bs <= 100) def.bestScore = Math.round(bs * 100) / 100;

      function ingestDishMap(src) {
        if (!src || typeof src !== 'object' || Array.isArray(src)) return;
        for (var dk in src) {
          if (!Object.prototype.hasOwnProperty.call(src, dk) || !allKnownDishes[dk]) continue;
          var de = src[dk];
          if (!de || typeof de !== 'object' || Array.isArray(de)) continue;
          if (typeof de.stars !== 'number' || !isFinite(de.stars) || de.stars < 1 || de.stars > 3) continue;
          var ba = Number(de.bestAcc);
          if (!isFinite(ba)) ba = 0;
          var clean = { stars: Math.floor(de.stars), bestAcc: Math.max(0, Math.min(100, Math.round(ba * 100) / 100)), crown: !!de.crown };
          if (validDishes[dk]) {
            var ex = def.dishes[dk];
            def.dishes[dk] = {
              stars: ex ? Math.max(ex.stars, clean.stars) : clean.stars,
              bestAcc: ex ? Math.max(ex.bestAcc, clean.bestAcc) : clean.bestAcc,
              crown: !!(clean.crown || (ex && ex.crown))
            };
          } else {
            var aex = def.archivedDishes[dk];
            def.archivedDishes[dk] = {
              stars: aex ? Math.max(aex.stars, clean.stars) : clean.stars,
              bestAcc: aex ? Math.max(aex.bestAcc, clean.bestAcc) : clean.bestAcc,
              crown: !!(clean.crown || (aex && aex.crown))
            };
          }
        }
      }
      ingestDishMap(p.archivedDishes);
      ingestDishMap(p.dishes);
    } catch (e) {}
    return def;
  }

  var meta = loadMeta();

  function saveMeta() {
    try {
      if (window.localStorage) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(meta));
    } catch (e) {}
  }

  function getTotalStars() {
    var sum = 0;
    for (var k in meta.dishes) {
      if (Object.prototype.hasOwnProperty.call(meta.dishes, k)) sum += safeInt(meta.dishes[k].stars, 0, 0, 3);
    }
    return sum;
  }
  function getDishesClearedCount() {
    var cnt = 0;
    for (var k in meta.dishes) {
      if (Object.prototype.hasOwnProperty.call(meta.dishes, k) && meta.dishes[k].stars >= 1) cnt++;
    }
    return cnt;
  }
  function getUnlockedPremiumGearCount() {
    var cnt = 0;
    var freeSeasonBoard = (SEASONS_MOD && SEASONS_MOD.ACTIVE && SEASONS_MOD.ACTIVE.defaultBoard) || 'walnut';
    for (var i = 0; i < CAMP.BLADES.length; i++) if (CAMP.BLADES[i].cost > 0 && meta.unlockedBlades[CAMP.BLADES[i].id]) cnt++;
    for (var j = 0; j < CAMP.BOARDS.length; j++) if (CAMP.BOARDS[j].cost > 0 && CAMP.BOARDS[j].id !== freeSeasonBoard && meta.unlockedBoards[CAMP.BOARDS[j].id]) cnt++;
    return cnt;
  }
  function getArchivedStars() {
    var sum = 0;
    if (!meta.archivedDishes) return 0;
    for (var k in meta.archivedDishes) {
      if (Object.prototype.hasOwnProperty.call(meta.archivedDishes, k) && !meta.dishes[k]) {
        sum += safeInt(meta.archivedDishes[k].stars, 0, 0, 3);
      }
    }
    return sum;
  }
  function getArchivedClearedCount() {
    var cnt = 0;
    if (!meta.archivedDishes) return 0;
    for (var k in meta.archivedDishes) {
      if (Object.prototype.hasOwnProperty.call(meta.archivedDishes, k) && !meta.dishes[k] && meta.archivedDishes[k].stars >= 1) cnt++;
    }
    return cnt;
  }
  function getCumulativeStars() { return getTotalStars() + getArchivedStars(); }
  function getCumulativeClearedCount() { return getDishesClearedCount() + getArchivedClearedCount(); }
  function getChefRank() {
    var st = getCumulativeStars();
    var rk = CAMP.RANKS[0] ? CAMP.RANKS[0].name : '';
    for (var i = 0; i < CAMP.RANKS.length; i++) {
      if (st >= CAMP.RANKS[i].minStars) rk = CAMP.RANKS[i].name;
    }
    return rk;
  }
  function getActiveDailyStreak() {
    var today = getLocalDayNum();
    if (meta.lastDailyDayNum === today || meta.lastDailyDayNum === today - 1) return meta.dailyStreak;
    return 0;
  }
  function getBountyProgress(b) {
    if (b.stat === 'dishesCleared') return getCumulativeClearedCount();
    if (b.stat === 'totalStars') return getCumulativeStars();
    if (b.stat === 'surgicalCuts') return meta.surgicalCuts;
    if (b.stat === 'crownCuts') return meta.crownCuts || 0;
    if (b.stat === 'blindMasters') return meta.blindMasters;
    if (b.stat === 'bestEndless') return meta.bestEndless;
    if (b.stat === 'duelPlayed') return meta.duelPlayed || 0;
    if (b.stat === 'dailyWins') return meta.dailyWins;
    if (b.stat === 'dailyStreak') return Math.max(meta.bestDailyStreak || 0, getActiveDailyStreak());
    if (b.stat === 'unlockedGear') return getUnlockedPremiumGearCount();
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
  function hasAffordableGear() {
    for (var i = 0; i < CAMP.BLADES.length; i++) if (!meta.unlockedBlades[CAMP.BLADES[i].id] && meta.coins >= CAMP.BLADES[i].cost) return true;
    for (var j = 0; j < CAMP.BOARDS.length; j++) if (!meta.unlockedBoards[CAMP.BOARDS[j].id] && meta.coins >= CAMP.BOARDS[j].cost) return true;
    return false;
  }
  function getBladeObj(id) {
    var targetId = id || meta.equippedBlade;
    for (var i = 0; i < CAMP.BLADES.length; i++) if (CAMP.BLADES[i].id === targetId) return CAMP.BLADES[i];
    return CAMP.BLADES[0];
  }
  function getBoardObj(id) {
    var targetId = id || meta.equippedBoard;
    for (var i = 0; i < CAMP.BOARDS.length; i++) if (CAMP.BOARDS[i].id === targetId) return CAMP.BOARDS[i];
    return CAMP.BOARDS[0];
  }

  var toastTimer = null;
  function hideToast() {
    if (toastTimer) { clearTimeout(toastTimer); toastTimer = null; }
    if (elUiToast) elUiToast.classList.remove('is-show');
    if (elTapCoach) elTapCoach.classList.remove('toast-paused');
  }
  function showToast(msg) {
    if (!elUiToast || !msg) return;
    elUiToast.textContent = msg;
    elUiToast.classList.add('is-show');
    if (elTapCoach) elTapCoach.classList.add('toast-paused');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { hideToast(); }, 1700);
  }

  function isModalOpen() {
    var aOpen = elAtelierModal && !elAtelierModal.classList.contains('hidden');
    var rOpen = elRankModal && !elRankModal.classList.contains('hidden');
    var dOpen = elDuelModal && !elDuelModal.classList.contains('hidden');
    var hOpen = elRelayHandoffOverlay && !elRelayHandoffOverlay.classList.contains('hidden');
    return !!(aOpen || rOpen || dOpen || hOpen);
  }
  function isOverlayOpen() {
    var rcOpen = elReceipt && !elReceipt.classList.contains('hidden');
    return isModalOpen() || !!rcOpen;
  }
  function isClocheLocked() {
    return state.phase === 'aim' && state.isBlindRound && state.blindElapsed < 1.48;
  }

  function syncMetaHud() {
    var st = getTotalStars();
    var honor = getArchivedStars();
    if (elRankKicker) elRankKicker.textContent = L.rankKickerFmt(getChefRank(), st, CAMP.MAX_STARS, meta.coins, honor);
    if (elAtelierSub) elAtelierSub.textContent = L.rankKickerFmt(getChefRank(), st, CAMP.MAX_STARS, meta.coins, honor);
    var today = getLocalDayNum();
    var done = meta.lastDailyDayNum === today;
    var streak = getActiveDailyStreak();
    if (elDailyHookStrip) {
      elDailyHookStrip.textContent = done ? L.dailyHookDoneFmt(streak) : L.dailyHookOpenFmt(streak);
      elDailyHookStrip.classList.toggle('is-done', done);
    }
    var cb = countClaimableBounties();
    var hasDot = cb > 0 || hasAffordableGear();
    if (elDotAtelier) elDotAtelier.classList.toggle('hidden', !hasDot);
    if (elDotTabBounties) elDotTabBounties.classList.toggle('hidden', cb === 0);
    if (elDotRcAtelier) elDotRcAtelier.classList.toggle('hidden', !hasDot);
  }

  var W = 560;
  var H = 560;
  var viewTransform = { scale: 1, ox: 0, oy: 0, cw: 560, ch: 560, dpr: 2, cssW: 0, cssH: 0 };

  var THEME_POOLS = {
    bakery: (SEASONS_MOD && SEASONS_MOD.ACTIVE && SEASONS_MOD.ACTIVE.pool) ? SEASONS_MOD.ACTIVE.pool : {
      regular: [
        'yule_log', 'gingerbread', 'pine_cookie', 'santa_boot',
        'snowman_mochi', 'reindeer_cake', 'nye_clock',
        'champagne_bottle', 'firework_cake', 'gift_parcel', 'gold_bell'
      ],
      hTrap: ['pine_cookie', 'santa_boot', 'champagne_bottle', 'gold_bell'],
      blind: ['blind_star', 'blind_crescent', 'blind_bell_badge'],
      showcase: ['yule_log', 'santa_boot', 'champagne_bottle', 'firework_cake', 'blind_star']
    },
    izakaya: {
      regular: ['salmon', 'tamago', 'wagyu', 'toro', 'taiyaki', 'ebi_fry'],
      hTrap: ['toro', 'ebi_fry'],
      blind: ['blind_yokan', 'blind_onigiri'],
      showcase: ['salmon', 'tamago', 'wagyu', 'toro', 'blind_yokan']
    },
    soap: {
      regular: ['berry_soap', 'mint_soap', 'cloud_soap', 'rainbow_soap', 'honey_soap', 'geode_soap'],
      hTrap: ['rainbow_soap', 'geode_soap'],
      blind: ['blind_nebula', 'blind_heart'],
      showcase: ['berry_soap', 'mint_soap', 'cloud_soap', 'rainbow_soap', 'blind_nebula']
    }
  };

  var state = {
    theme: 'bakery',
    targetIdx: 0,
    mode: 'tap',
    runMode: 'daily',         // 'daily' | 'dish' | 'endless' | 'random'
    activeDishId: 'yule_log',
    customSeed: '',
    atelierTab: 'menu',       // 'menu' | 'gear' | 'bounties'
    atelierGearSub: 'blades', // 'blades' | 'boards'
    atelierChapterIdx: 0,
    round: 0,
    roundSliced: false,
    runDeck: ['yule_log', 'santa_boot', 'champagne_bottle', 'firework_cake', 'blind_star'],
    lastOpenerByTheme: {},
    phase: 'aim',
    hasEverSliced: false,
    reportSettled: false,
    settledReceipt: null,
    runSurgicalCuts: 0,
    runCrownCuts: 0,
    runBlindMasters: 0,
    runUsedDrag: false,
    endlessHearts: 3,
    endlessCleared: 0,
    endlessUsed: {},
    dishRot: 0,
    dishRotSpeed: 0,
    blindOffsetX: 0,
    isBlindRound: false,
    isHorizRound: false,
    roundSlant: 6,
    bladePhase: 0.25,
    bladeSpeed: 1.12,
    blindElapsed: 0,
    lastBlindTickStep: 0,
    lastBlindBannerTxt: '',
    clocheOpenAnim: 0,
    activePointerId: null,
    dragStart: null,
    dragEnd: null,
    currentPoly: [],
    pieceA: [],
    pieceB: [],
    cutP1: null,
    cutP2: null,
    idealP1: null,
    idealP2: null,
    cutNormal: { x: 1, y: 0 },
    sideASign: 1,
    badgePosA: { x: 200, y: 280 },
    badgePosB: { x: 360, y: 280 },
    lastRoundBadge: '',
    lastRoundCls: 'perfect',
    sepAnim: 0,
    slashSweepAnim: 0,
    slashFlash: 0,
    goldFlash: 0,
    slowMoTime: 0,
    shakeTime: 0,
    hitStopPending: false,
    hitStop: 0,
    slicedAt: 0,
    whiffTimer: null,
    lastShareText: '',
    displayYou: 50,
    targetYou: 50,
    lastRenderedMeter: '',
    particles: [],
    roundsLog: [],
    xhsRankAvailable: false,
    xhsRewardAvailable: false,
    xhsShareAvailable: false,
    topChampion: null,
    duel: {
      kind: 'face',
      wagerIdx: 0,
      deck: [],
      roundIdx: 0,
      p1Wins: 0,
      p2Wins: 0,
      countdown: 0,
      p1Phase: -0.95,
      p2Phase: 1.05,
      p1Speed: 1.24,
      p2Speed: 1.24,
      p1Cut: null,
      p2Cut: null,
      surgeTarget: 0,
      stallTimer: 0,
      lastAlertStr: '',
      roundWinner: 0,
      history: [],
      relayStage: 1,
      relayLockedMode: 'tap',
      relayP1Logs: [],
      relayP2Logs: []
    }
  };

  function getTodayKey() {
    var d = new Date();
    var m = String(d.getMonth() + 1);
    var day = String(d.getDate());
    if (m.length < 2) m = '0' + m;
    if (day.length < 2) day = '0' + day;
    return d.getFullYear() + '.' + m + '.' + day;
  }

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

  function updateBodyClasses() {
    var bl = document.body && document.body.classList;
    if (bl) {
      bl.remove('theme-bakery', 'theme-izakaya', 'theme-soap', 'season-xmas', 'season-winter', 'season-cny');
      bl.add('theme-' + state.theme);
      var sCss = (SEASONS_MOD && SEASONS_MOD.ACTIVE && SEASONS_MOD.ACTIVE.cssClass) || 'season-xmas';
      bl.add(sCss);
      bl.toggle('lang-en', !!(L && L.lang === 'en'));
      bl.toggle('feed-rail-safe', !!B.isFeedRail());
      bl.toggle('video-mode', getQueryParam('video_mode') === '1');
      bl.toggle('receipt-open', state.phase === 'receipt');
      bl.toggle('duel-face-active', state.runMode === 'duel_face' && state.phase !== 'receipt');
    }
    var faceShow = (state.runMode === 'duel_face' && state.phase !== 'receipt');
    if (elDuelTopBar) elDuelTopBar.classList.toggle('hidden', !faceShow);
    if (elDuelBottomBar) elDuelBottomBar.classList.toggle('hidden', !faceShow);
    if (faceShow) setTimeout(function () { syncCanvasSize(); renderFrame(0); }, 16);
  }

  function shuffleCopy(arr, rng) {
    var out = arr.slice();
    var rand = rng || Math.random;
    for (var i = out.length - 1; i > 0; i--) {
      var j = Math.floor(rand() * (i + 1));
      var tmp = out[i]; out[i] = out[j]; out[j] = tmp;
    }
    return out;
  }

  function dealRunDeck(themeId, useShowcase) {
    var pool = THEME_POOLS[themeId] || THEME_POOLS.bakery;
    if (useShowcase) {
      state.runDeck = pool.showcase.slice();
      return;
    }
    var rng = null;
    if (state.runMode === 'daily') {
      var seedTag = state.customSeed || getTodayKey();
      rng = makePrng(hashSeedStr('yumo-split-' + seedTag + '-' + themeId));
    }
    var hPool = shuffleCopy(pool.hTrap, rng);
    var r4Item = hPool[0];
    var remaining = [];
    for (var i = 0; i < pool.regular.length; i++) {
      if (pool.regular[i] !== r4Item) remaining.push(pool.regular[i]);
    }
    remaining = shuffleCopy(remaining, rng);
    if (!rng) {
      var prevOpener = state.lastOpenerByTheme[themeId];
      if (prevOpener && remaining.length > 1 && remaining[0] === prevOpener) {
        var swapIdx = 1 + Math.floor(Math.random() * (remaining.length - 1));
        var t = remaining[0]; remaining[0] = remaining[swapIdx]; remaining[swapIdx] = t;
      }
    }
    var blindPool = shuffleCopy(pool.blind, rng);
    state.runDeck = [remaining[0], remaining[1], remaining[2], r4Item, blindPool[0]];
    state.lastOpenerByTheme[themeId] = state.runDeck[0];
  }

  function getCurrentItemId() {
    return state.runDeck[state.round] || 'yule_log';
  }

  function getItemTitle(itemId) {
    return (L.itemNames && L.itemNames[itemId]) || itemId;
  }

  function getItemShortTitle(itemId) {
    return (L.shortItemNames && L.shortItemNames[itemId]) || getItemTitle(itemId);
  }

  function getEndlessTolerance(cutIdx) {
    if (cutIdx < 3) return 6.0;
    if (cutIdx < 6) return 4.5;
    if (cutIdx < 10) return 3.2;
    if (cutIdx < 15) return 2.2;
    return 1.5;
  }

  function pickEndlessDish(cutIdx) {
    var pool = [];
    for (var i = 0; i < CAMP.ALL_DISHES.length; i++) {
      var d = CAMP.ALL_DISHES[i];
      if (!state.endlessUsed[d.id] && (cutIdx >= 4 || !d.blind)) pool.push(d);
    }
    if (pool.length === 0) {
      state.endlessUsed = {};
      pool = CAMP.ALL_DISHES.slice();
    }
    var chosen = pool[Math.floor(Math.random() * pool.length)];
    state.endlessUsed[chosen.id] = true;
    return chosen;
  }

  // Pre-cached CanvasGradients & derived culinary colors (ZERO per-frame gradient allocations!)
  var GRAD_CACHE = {
    counter: null,
    counterW: 0,
    counterH: 0,
    counterTheme: '',
    boardBg: {},
    boardSpot: null,
    foodTop: {},
    foodSide: {},
    foodSheen: null,
    bladeSteel: {},
    clocheDome: null,
    clocheKnob: null
  };

  function darkenHex(hex, mul) {
    if (!hex || hex.charAt(0) !== '#' || hex.length < 7) return '#2a1a12';
    var r = Math.max(0, Math.min(255, Math.round(parseInt(hex.slice(1, 3), 16) * mul)));
    var g = Math.max(0, Math.min(255, Math.round(parseInt(hex.slice(3, 5), 16) * mul)));
    var b = Math.max(0, Math.min(255, Math.round(parseInt(hex.slice(5, 7), 16) * mul)));
    return 'rgb(' + r + ',' + g + ',' + b + ')';
  }
  function lightenHex(hex, amt) {
    if (!hex || hex.charAt(0) !== '#' || hex.length < 7) return '#ffffff';
    var r = Math.min(255, Math.round(parseInt(hex.slice(1, 3), 16) + (255 - parseInt(hex.slice(1, 3), 16)) * amt));
    var g = Math.min(255, Math.round(parseInt(hex.slice(3, 5), 16) + (255 - parseInt(hex.slice(3, 5), 16)) * amt));
    var b = Math.min(255, Math.round(parseInt(hex.slice(5, 7), 16) + (255 - parseInt(hex.slice(5, 7), 16)) * amt));
    return 'rgb(' + r + ',' + g + ',' + b + ')';
  }

  function getCounterGrad() {
    var th = state.theme || 'bakery';
    if (GRAD_CACHE.counter && GRAD_CACHE.counterW === viewTransform.cw && GRAD_CACHE.counterH === viewTransform.ch && GRAD_CACHE.counterTheme === th) {
      return GRAD_CACHE.counter;
    }
    var g = ctx.createRadialGradient(
      viewTransform.cw * 0.5, viewTransform.ch * 0.46, Math.min(viewTransform.cw, viewTransform.ch) * 0.12,
      viewTransform.cw * 0.5, viewTransform.ch * 0.5, Math.max(viewTransform.cw, viewTransform.ch) * 0.72
    );
    if (th === 'izakaya') {
      g.addColorStop(0, '#2a221d');
      g.addColorStop(0.58, '#1a1513');
      g.addColorStop(1, '#0d0b0a');
    } else if (th === 'soap') {
      g.addColorStop(0, '#272343');
      g.addColorStop(0.58, '#18152b');
      g.addColorStop(1, '#0c0a18');
    } else {
      g.addColorStop(0, '#362319');
      g.addColorStop(0.58, '#21150f');
      g.addColorStop(1, '#110b08');
    }
    GRAD_CACHE.counter = g;
    GRAD_CACHE.counterW = viewTransform.cw;
    GRAD_CACHE.counterH = viewTransform.ch;
    GRAD_CACHE.counterTheme = th;
    return g;
  }

  function getBoardGrad(themeKey) {
    if (!GRAD_CACHE.boardBg[themeKey]) {
      var tf = BOARDS[themeKey] || BOARDS.bakery;
      var g = ctx.createLinearGradient(0, 0, W, H);
      g.addColorStop(0, tf.bg1);
      g.addColorStop(1, tf.bg2);
      GRAD_CACHE.boardBg[themeKey] = g;
    }
    return GRAD_CACHE.boardBg[themeKey];
  }

  function getBoardSpotGrad() {
    if (!GRAD_CACHE.boardSpot) {
      var sp = ctx.createRadialGradient(W * 0.5, H * 0.44, 30, W * 0.5, H * 0.5, W * 0.58);
      sp.addColorStop(0, 'rgba(255, 240, 200, 0.13)');
      sp.addColorStop(0.62, 'rgba(0, 0, 0, 0)');
      sp.addColorStop(1, 'rgba(0, 0, 0, 0.30)');
      GRAD_CACHE.boardSpot = sp;
    }
    return GRAD_CACHE.boardSpot;
  }

  function getFoodTopGrad(itemId, ip) {
    if (!GRAD_CACHE.foodTop[itemId]) {
      var g = ctx.createLinearGradient(-165, -165, 165, 165);
      g.addColorStop(0, lightenHex(ip.c2, 0.18));
      g.addColorStop(0.45, ip.c2);
      g.addColorStop(1, ip.c1);
      GRAD_CACHE.foodTop[itemId] = g;
    }
    return GRAD_CACHE.foodTop[itemId];
  }

  function getFoodSideColors(itemId, ip) {
    if (!GRAD_CACHE.foodSide[itemId]) {
      GRAD_CACHE.foodSide[itemId] = {
        deep: darkenHex(ip.c1, 0.52),
        mid: darkenHex(ip.c1, 0.72),
        edge: darkenHex(ip.c1, 0.40)
      };
    }
    return GRAD_CACHE.foodSide[itemId];
  }

  function getFoodSheenGrad() {
    if (!GRAD_CACHE.foodSheen) {
      var sh = ctx.createLinearGradient(-160, -160, 85, 70);
      sh.addColorStop(0, 'rgba(255, 255, 255, 0.30)');
      sh.addColorStop(0.48, 'rgba(255, 250, 240, 0.08)');
      sh.addColorStop(1, 'rgba(255, 255, 255, 0)');
      GRAD_CACHE.foodSheen = sh;
    }
    return GRAD_CACHE.foodSheen;
  }

  function getBladeSteelGrad(bl) {
    if (!GRAD_CACHE.bladeSteel[bl.id]) {
      var g = ctx.createLinearGradient(0, -13, 72, 13);
      g.addColorStop(0, bl.blade1);
      g.addColorStop(0.52, bl.edge);
      g.addColorStop(1, bl.blade2);
      GRAD_CACHE.bladeSteel[bl.id] = g;
    }
    return GRAD_CACHE.bladeSteel[bl.id];
  }

  function getClocheDomeGrad() {
    if (!GRAD_CACHE.clocheDome) {
      var g = ctx.createLinearGradient(-180, -190, 180, 0);
      g.addColorStop(0, '#cfd8e6');
      g.addColorStop(0.28, '#f8fbff');
      g.addColorStop(0.54, '#8e9bb0');
      g.addColorStop(0.82, '#515d72');
      g.addColorStop(1, '#a7b4c9');
      GRAD_CACHE.clocheDome = g;
    }
    return GRAD_CACHE.clocheDome;
  }

  function getClocheKnobGrad() {
    if (!GRAD_CACHE.clocheKnob) {
      var g = ctx.createRadialGradient(-5, -208, 4, 0, -202, 24);
      g.addColorStop(0, '#fff8d6');
      g.addColorStop(0.55, '#f2bf49');
      g.addColorStop(1, '#9a6612');
      GRAD_CACHE.clocheKnob = g;
    }
    return GRAD_CACHE.clocheKnob;
  }

  // Self-healing WebView Canvas Sync (fixes mobile feed -> full-screen blank canvas permanently!)
  function syncCanvasSize() {
    if (!canvasWrap) return;
    var rect = canvasWrap.getBoundingClientRect();
    var cssW = Math.round(rect ? rect.width : 0);
    var cssH = Math.round(rect ? rect.height : 0);
    if (cssW <= 8 || cssH <= 8) return;
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    var cw = Math.round(cssW * dpr);
    var ch = Math.round(cssH * dpr);
    if (canvas.width !== cw || canvas.height !== ch || viewTransform.cssW !== cssW || viewTransform.cssH !== cssH) {
      canvas.width = cw;
      canvas.height = ch;
      var s = Math.min(cw / W, ch / H);
      viewTransform.scale = s;
      viewTransform.ox = (cw - W * s) * 0.5;
      viewTransform.oy = (ch - H * s) * 0.5;
      viewTransform.cw = cw;
      viewTransform.ch = ch;
      viewTransform.dpr = dpr;
      viewTransform.cssW = cssW;
      viewTransform.cssH = cssH;
      GRAD_CACHE.counter = null;
    }
  }

  if (typeof window.ResizeObserver === 'function') {
    var ro = new window.ResizeObserver(function () { syncCanvasSize(); renderFrame(0); });
    ro.observe(canvasWrap);
  }
  window.addEventListener('resize', function () { syncCanvasSize(); renderFrame(0); });
  window.addEventListener('orientationchange', function () { setTimeout(function () { syncCanvasSize(); renderFrame(0); }, 120); });

  var BOARDS = {
    bakery:  { bg1: '#a87043', bg2: '#7d4b27', plankAlt: 'rgba(58, 30, 12, 0.14)', grain: 'rgba(48, 24, 10, 0.18)', border: '#4c2912', rivet: '#ecc673' },
    izakaya: { bg1: '#ead4ad', bg2: '#cfb07e', plankAlt: 'rgba(148, 104, 56, 0.10)', grain: 'rgba(130, 88, 44, 0.15)', border: '#7e582f', rivet: '#3a342e' },
    soap:    { bg1: '#3c3663', bg2: '#262244', plankAlt: 'rgba(180, 214, 255, 0.06)', grain: 'rgba(195, 226, 255, 0.09)', border: '#685ea0', rivet: '#bce4ff' }
  };

  // 30 Bespoke Authentic Item Silhouettes (normalized around W/2, H/2)
  var ITEM_SHAPES = {
    // --- Theme 1: Xmas & 2027 NYE (14 items) ---
    yule_log: [
      [-168, -46], [-134, -70], [-10, -72], [52, -92], [108, -82],
      [124, -48], [168, -42], [176, 12], [160, 62], [72, 70],
      [-45, 68], [-146, 72], [-174, 40], [-178, -8]
    ],
    gingerbread: [
      [-16, -162], [32, -158], [58, -124], [48, -86], [148, -62],
      [166, -24], [142, 4], [76, -8], [88, 56], [134, 146],
      [82, 168], [26, 98], [-8, 96], [-56, 164], [-108, 142],
      [-68, 54], [-72, -10], [-148, 12], [-168, -22], [-136, -64],
      [-56, -88], [-64, -130]
    ],
    pine_cookie: [
      [0, -168], [54, -90], [30, -82], [106, -4], [72, 6],
      [162, 98], [138, 134], [26, 134], [26, 166], [-26, 166],
      [-26, 134], [-138, 134], [-162, 98], [-72, 6], [-106, -4],
      [-30, -82], [-54, -90]
    ],
    santa_boot: [
      [-74, -158], [56, -158], [64, -98], [46, -92], [52, 8],
      [148, 30], [170, 82], [144, 142], [44, 156], [-88, 150],
      [-112, 98], [-90, 28], [-64, -94], [-84, -102]
    ],
    snowman_mochi: [
      [-40, -166], [42, -160], [46, -120], [72, -114], [44, -96],
      [62, -52], [46, -12], [96, 18], [126, 76], [156, 126],
      [110, 158], [-118, 156], [-144, 118], [-102, 54], [-62, -6],
      [-72, -56], [-48, -96], [-72, -112], [-44, -120]
    ],
    reindeer_cake: [
      [-126, -152], [-86, -158], [-64, -96], [-44, -138], [-18, -124],
      [-28, -74], [32, -74], [52, -148], [84, -142], [72, -96],
      [134, -134], [144, -100], [88, -50], [122, 18], [104, 112],
      [34, 156], [-46, 154], [-118, 104], [-126, 12], [-82, -54]
    ],
    nye_clock: [
      [-44, -158], [44, -158], [44, -124], [96, -106], [144, -54],
      [158, 22], [134, 102], [72, 152], [-18, 160], [-104, 134],
      [-154, 68], [-152, -24], [-112, -96], [-44, -124]
    ],
    champagne_bottle: [
      [-28, -168], [28, -168], [32, -94], [52, -46], [96, 10],
      [104, 148], [76, 164], [-76, 164], [-104, 148], [-96, 10],
      [-52, -46], [-32, -94]
    ],
    firework_cake: [
      [-10, -168], [38, -108], [116, -138], [84, -68], [154, -46],
      [120, 12], [146, 134], [96, 154], [-108, 154], [-152, 126],
      [-124, 10], [-162, -52], [-84, -74], [-104, -138], [-44, -106]
    ],
    gift_parcel: [
      [-132, -88], [-64, -92], [-22, -156], [30, -112], [88, -156],
      [126, -98], [146, -78], [142, 136], [-136, 140]
    ],
    gold_bell: [
      [-24, -166], [0, -172], [24, -166], [42, -142], [68, -112], [94, -68],
      [114, -14], [134, 46], [156, 98], [160, 124], [136, 138], [34, 138],
      [26, 158], [12, 168], [-12, 168], [-26, 158], [-34, 138], [-136, 138],
      [-160, 124], [-156, 98], [-134, 46], [-114, -14], [-94, -68], [-68, -112],
      [-42, -142]
    ],
    blind_star: [
      [-12, -162], [40, -60], [156, -46], [76, 26], [112, 144],
      [0, 86], [-104, 148], [-82, 30], [-162, -40], [-54, -64]
    ],
    blind_crescent: [
      [26, -162], [-66, -142], [-138, -74], [-158, 16], [-122, 106],
      [-44, 156], [58, 158], [136, 114], [148, 76], [74, 96],
      [-4, 72], [-46, 8], [-32, -68], [24, -116], [96, -118]
    ],
    blind_bell_badge: [
      [-24, -160], [28, -158], [62, -118], [108, -48], [132, 48],
      [160, 118], [114, 148], [-118, 148], [-160, 114], [-128, 38],
      [-102, -58], [-58, -124]
    ],

    // --- Theme 2: Midnight Izakaya (8 items) ---
    salmon: [
      [-170, -64], [-40, -86], [118, -68], [174, -20], [166, 48],
      [84, 78], [-68, 86], [-164, 52], [-178, -6]
    ],
    tamago: [
      [-152, -88], [136, -104], [164, -54], [154, 84],
      [92, 108], [-146, 96], [-168, 42]
    ],
    wagyu: [
      [-162, -48], [-118, -112], [-12, -124], [104, -102], [166, -34],
      [158, 52], [96, 110], [-18, 118], [-118, 88], [-168, 22]
    ],
    toro: [
      [-74, -142], [68, -142], [116, -20], [168, 122],
      [128, 144], [-136, 144], [-168, 116], [-118, -18]
    ],
    taiyaki: [
      [-168, 4], [-122, -78], [-38, -112], [44, -92], [94, -44],
      [164, -94], [176, -22], [148, 8], [176, 48], [154, 106],
      [86, 52], [32, 104], [-58, 110], [-136, 74]
    ],
    ebi_fry: [
      [-74, -158], [46, -152], [118, -94], [128, -16], [76, 56],
      [148, 108], [118, 158], [32, 142], [-22, 92], [-76, 124],
      [-136, 86], [-138, 10], [-98, -76]
    ],
    blind_yokan: [
      [-134, -118], [108, -138], [156, -44], [136, 116],
      [-102, 136], [-158, 46]
    ],
    blind_onigiri: [
      [0, -156], [76, -86], [156, 76], [138, 138],
      [-138, 138], [-156, 76], [-76, -86]
    ],

    // --- Theme 3: Soap ASMR (8 items) ---
    berry_soap: [
      [-162, -74], [-96, -98], [-22, -78], [58, -104], [158, -72],
      [166, 78], [140, 96], [-142, 96], [-168, 74]
    ],
    mint_soap: [
      [-88, -142], [74, -148], [164, -34], [134, 118],
      [-26, 152], [-154, 72], [-162, -52]
    ],
    cloud_soap: [
      [-166, 46], [-142, -56], [-72, -116], [28, -124], [122, -82],
      [168, -6], [152, 74], [76, 108], [-44, 82], [-118, 104]
    ],
    rainbow_soap: [
      [-44, -154], [44, -154], [72, -64], [112, -64], [136, 32],
      [164, 32], [164, 138], [-164, 138], [-164, 32], [-136, 32],
      [-112, -64], [-72, -64]
    ],
    honey_soap: [
      [-86, -150], [74, -144], [158, -48], [150, 62], [78, 148],
      [-68, 154], [-156, 76], [-162, -46]
    ],
    geode_soap: [
      [-32, -162], [68, -138], [156, -42], [164, 58], [116, 144],
      [-104, 148], [-164, 68], [-142, -54], [-86, -126]
    ],
    blind_nebula: [
      [0, -162], [48, -62], [158, -42], [82, 32], [108, 146],
      [0, 94], [-108, 146], [-82, 32], [-158, -42], [-48, -62]
    ],
    blind_heart: [
      [0, -96], [62, -156], [144, -122], [162, -32], [106, 62],
      [0, 160], [-106, 62], [-162, -32], [-144, -122], [-62, -156]
    ]
  };

  var ITEM_PALETTES = {
    yule_log: { c1: "#5e3018", c2: "#8a4d2c", rim: "#fff5e6", cut: "#f2d3a8", crumbs: ["#fff6ea", "#7a4122", "#d64538", "#ffd166"] },
    gingerbread: { c1: "#b96e35", c2: "#d89252", rim: "#fff9ef", cut: "#e8b47c", crumbs: ["#fff9ef", "#d89252", "#d64538", "#50a862"] },
    pine_cookie: { c1: "#216e3f", c2: "#399658", rim: "#f5fff6", cut: "#e3c08d", crumbs: ["#ffffff", "#399658", "#e84a3c", "#ffd166"] },
    santa_boot: { c1: "#b9252c", c2: "#e54542", rim: "#fff7f2", cut: "#f7d4c0", crumbs: ["#ffffff", "#e54542", "#ffd166", "#ffe8d6"] },
    snowman_mochi: { c1: "#d8ecf8", c2: "#ffffff", rim: "#ffffff", cut: "#ffe6ee", crumbs: ["#ffffff", "#9dd7f5", "#ff7847", "#d9363e"] },
    reindeer_cake: { c1: "#7d4522", c2: "#b06d3c", rim: "#fff3e0", cut: "#e8c096", crumbs: ["#b06d3c", "#fff3e0", "#df362d", "#ffd166"] },
    nye_clock: { c1: "#c78b22", c2: "#f5cb5c", rim: "#fffbe6", cut: "#fce4ad", crumbs: ["#f5cb5c", "#ffffff", "#25304a", "#ff8c52"] },
    champagne_bottle: { c1: "#1a5638", c2: "#2f8254", rim: "#fff4cc", cut: "#fae596", crumbs: ["#ffe37a", "#ffffff", "#2f8254", "#ffcf4d"] },
    firework_cake: { c1: "#263366", c2: "#4458a8", rim: "#fff7d6", cut: "#ffe29a", crumbs: ["#ffd166", "#ff6b8b", "#7ce8ff", "#ffffff"] },
    gift_parcel: { c1: "#c82d3e", c2: "#ee5253", rim: "#fff9e6", cut: "#f7d9a8", crumbs: ["#ffd166", "#ee5253", "#ffffff", "#ff9f43"] },
    gold_bell: { c1: "#b87a14", c2: "#f7ca48", rim: "#fff9e0", cut: "#ffe799", crumbs: ["#f7ca48", "#fff9e0", "#e84a3c", "#ffffff"] },
    blind_star: { c1: "#d69834", c2: "#f5cb69", rim: "#fff9e6", cut: "#f7dfb0", crumbs: ["#fff9e6", "#ffd166", "#d69834", "#ff8c52"] },
    blind_crescent: { c1: "#c9961e", c2: "#ffe066", rim: "#fffdf0", cut: "#fff0b3", crumbs: ["#ffe066", "#ffffff", "#7ad7ff", "#f5a623"] },
    blind_bell_badge: { c1: "#b83028", c2: "#ea5b4c", rim: "#fff6e0", cut: "#ffe099", crumbs: ["#ffd166", "#ea5b4c", "#ffffff", "#ffae42"] },

    salmon: { c1: "#ee6e44", c2: "#ff9b75", rim: "#fff2ea", cut: "#ff8c66", crumbs: ["#ffbaa0", "#ee6e44", "#ffffff", "#74c28f"] },
    tamago: { c1: "#e8a825", c2: "#ffd966", rim: "#fff9e0", cut: "#ffe68c", crumbs: ["#ffd966", "#fff4c2", "#c97e1c", "#ffffff"] },
    wagyu: { c1: "#8f1d28", c2: "#c73842", rim: "#ffe8ea", cut: "#b52b36", crumbs: ["#ffe3e6", "#c73842", "#ffffff", "#f5a6a6"] },
    toro: { c1: "#d95b72", c2: "#ff99ac", rim: "#fff0f4", cut: "#f27990", crumbs: ["#ffc7d2", "#d95b72", "#ffffff", "#ffe6eb"] },
    taiyaki: { c1: "#b86b24", c2: "#e8a54c", rim: "#fff4d9", cut: "#612c24", crumbs: ["#e8a54c", "#612c24", "#fff4d9", "#c97a26"] },
    ebi_fry: { c1: "#cc7a20", c2: "#f2b44b", rim: "#fff6dc", cut: "#ffd9c9", crumbs: ["#f2b44b", "#ffe5a8", "#e54542", "#ffffff"] },
    blind_yokan: { c1: "#2f7344", c2: "#5aa665", rim: "#eafae9", cut: "#4c9458", crumbs: ["#72c47c", "#eafae9", "#ffd166", "#5e2a28"] },
    blind_onigiri: { c1: "#ece6d8", c2: "#ffffff", rim: "#fffef8", cut: "#ff9878", crumbs: ["#ffffff", "#2c2e33", "#ff9878", "#d6ccb8"] },

    berry_soap: { c1: "#f07eb8", c2: "#ffbddf", rim: "#ffffff", cut: "#ffd9ec", crumbs: ["#ffbddf", "#ffffff", "#f07eb8", "#ffe48f"] },
    mint_soap: { c1: "#45c4b0", c2: "#9cf2e6", rim: "#ffffff", cut: "#c9fbf4", crumbs: ["#9cf2e6", "#ffffff", "#45c4b0", "#b8e6ff"] },
    cloud_soap: { c1: "#589ee8", c2: "#b5dcff", rim: "#ffffff", cut: "#d9eeff", crumbs: ["#b5dcff", "#ffffff", "#589ee8", "#ffe0f0"] },
    rainbow_soap: { c1: "#f598c4", c2: "#98dcff", rim: "#ffffff", cut: "#ffeeb8", crumbs: ["#ff9ec8", "#98dcff", "#ffe58f", "#a6f0c6"] },
    honey_soap: { c1: "#d98218", c2: "#ffd15c", rim: "#fff8db", cut: "#ffe694", crumbs: ["#ffd15c", "#fff8db", "#d98218", "#ffffff"] },
    geode_soap: { c1: "#6b42c4", c2: "#c299ff", rim: "#f5ecff", cut: "#e3d1ff", crumbs: ["#c299ff", "#ffffff", "#7be0ff", "#ff9ee0"] },
    blind_nebula: { c1: "#8a63e8", c2: "#63d2ff", rim: "#ffffff", cut: "#c9b8ff", crumbs: ["#b8a2ff", "#63d2ff", "#ffffff", "#ff9ee0"] },
    blind_heart: { c1: "#f06292", c2: "#ffb3cc", rim: "#ffffff", cut: "#ffd6e6", crumbs: ["#ffb3cc", "#ffffff", "#f06292", "#ffe58f"] }
  };

  if (SEASONS_MOD && SEASONS_MOD.EXTRA_SHAPES) {
    for (var esk in SEASONS_MOD.EXTRA_SHAPES) {
      if (Object.prototype.hasOwnProperty.call(SEASONS_MOD.EXTRA_SHAPES, esk)) ITEM_SHAPES[esk] = SEASONS_MOD.EXTRA_SHAPES[esk];
    }
  }
  if (SEASONS_MOD && SEASONS_MOD.EXTRA_PALETTES) {
    for (var epk in SEASONS_MOD.EXTRA_PALETTES) {
      if (Object.prototype.hasOwnProperty.call(SEASONS_MOD.EXTRA_PALETTES, epk)) ITEM_PALETTES[epk] = SEASONS_MOD.EXTRA_PALETTES[epk];
    }
  }

  function buildItemPoly(itemId, rotRad) {
    var cx = W * 0.5 + (state.isBlindRound ? (state.blindOffsetX || 0) : 0);
    var cy = H * 0.5;
    var pts = ITEM_SHAPES[itemId] || ITEM_SHAPES.yule_log;
    var ang = rotRad || 0;
    var cs = Math.cos(ang);
    var sn = Math.sin(ang);
    var out = [];
    for (var i = 0; i < pts.length; i++) {
      var px = pts[i][0];
      var py = pts[i][1];
      out.push({
        x: cx + px * cs - py * sn,
        y: cy + px * sn + py * cs
      });
    }
    return out;
  }

  function getItemPalette(itemId) {
    return ITEM_PALETTES[itemId] || ITEM_PALETTES.yule_log;
  }

  function polygonArea(poly) {
    if (!poly || poly.length < 3) return 0;
    var sum = 0;
    for (var i = 0; i < poly.length; i++) {
      var a = poly[i];
      var b = poly[(i + 1) % poly.length];
      sum += (a.x * b.y - b.x * a.y);
    }
    return Math.abs(sum) * 0.5;
  }

  function clipPolygonHalfPlane(poly, p1, p2, side) {
    var out = [];
    if (!poly || poly.length < 3) return out;
    var dx = p2.x - p1.x;
    var dy = p2.y - p1.y;
    if (dx * dx + dy * dy < 1e-6) return out;

    function signedDist(pt) {
      return ((pt.x - p1.x) * dy - (pt.y - p1.y) * dx) * side;
    }

    for (var i = 0; i < poly.length; i++) {
      var curr = poly[i];
      var prev = poly[(i + poly.length - 1) % poly.length];
      var dc = signedDist(curr);
      var dp = signedDist(prev);
      var currIn = dc >= 0;
      var prevIn = dp >= 0;
      if (currIn !== prevIn) {
        var denom = dp - dc;
        if (Math.abs(denom) > 1e-6) {
          var t = dp / denom;
          out.push({
            x: prev.x + t * (curr.x - prev.x),
            y: prev.y + t * (curr.y - prev.y)
          });
        }
      }
      if (currIn) out.push(curr);
    }
    return out;
  }

  function pointInPolygon(pt, poly) {
    var inside = false;
    for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      var xi = poly[i].x, yi = poly[i].y;
      var xj = poly[j].x, yj = poly[j].y;
      var intersect = ((yi > pt.y) !== (yj > pt.y)) &&
        (pt.x < (xj - xi) * (pt.y - yi) / ((yj - yi) || 1e-9) + xi);
      if (intersect) inside = !inside;
    }
    return inside;
  }

  function distPointToSeg(p, a, b) {
    var dx = b.x - a.x;
    var dy = b.y - a.y;
    var len2 = dx * dx + dy * dy;
    if (len2 < 1e-6) return Math.hypot(p.x - a.x, p.y - a.y);
    var t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / len2));
    return Math.hypot(p.x - (a.x + t * dx), p.y - (a.y + t * dy));
  }

  function findInteriorAnchor(poly) {
    if (!poly || poly.length < 3) return { x: W * 0.5, y: H * 0.5 };
    var minX = 9999, maxX = -9999, minY = 9999, maxY = -9999;
    var sx = 0, sy = 0;
    for (var i = 0; i < poly.length; i++) {
      var p = poly[i];
      sx += p.x; sy += p.y;
      if (p.x < minX) minX = p.x;
      if (p.x > maxX) maxX = p.x;
      if (p.y < minY) minY = p.y;
      if (p.y > maxY) maxY = p.y;
    }
    var avg = { x: sx / poly.length, y: sy / poly.length };
    if (pointInPolygon(avg, poly)) {
      return {
        x: Math.max(92, Math.min(W - 92, avg.x)),
        y: Math.max(82, Math.min(H - 82, avg.y))
      };
    }
    var bestPt = avg;
    var bestDist = -1;
    var steps = 9;
    for (var gx = 1; gx < steps; gx++) {
      for (var gy = 1; gy < steps; gy++) {
        var cand = {
          x: minX + (maxX - minX) * (gx / steps),
          y: minY + (maxY - minY) * (gy / steps)
        };
        if (pointInPolygon(cand, poly)) {
          var dMin = 9999;
          for (var e = 0; e < poly.length; e++) {
            var a = poly[e];
            var b = poly[(e + 1) % poly.length];
            var d = distPointToSeg(cand, a, b);
            if (d < dMin) dMin = d;
          }
          if (dMin > bestDist) {
            bestDist = dMin;
            bestPt = cand;
          }
        }
      }
    }
    return {
      x: Math.max(92, Math.min(W - 92, bestPt.x)),
      y: Math.max(82, Math.min(H - 82, bestPt.y))
    };
  }

  function computeIdeal50Line(poly, p1, p2) {
    var total = polygonArea(poly);
    if (total < 10) return null;
    var dx = p2.x - p1.x;
    var dy = p2.y - p1.y;
    var len = Math.sqrt(dx * dx + dy * dy) || 1;
    var nx = -dy / len;
    var ny = dx / len;
    function areaAt(off) {
      return polygonArea(clipPolygonHalfPlane(
        poly,
        { x: p1.x + nx * off, y: p1.y + ny * off },
        { x: p2.x + nx * off, y: p2.y + ny * off },
        1
      ));
    }
    var lo = -220;
    var hi = 220;
    var increasing = areaAt(hi) > areaAt(lo);
    for (var iter = 0; iter < 18; iter++) {
      var mid = (lo + hi) * 0.5;
      var a = areaAt(mid);
      if (increasing ? (a < total * 0.5) : (a > total * 0.5)) lo = mid;
      else hi = mid;
    }
    var best = (lo + hi) * 0.5;
    return {
      p1: { x: p1.x + nx * best, y: p1.y + ny * best },
      p2: { x: p2.x + nx * best, y: p2.y + ny * best }
    };
  }

  function getAutoBladeLine() {
    var osc = Math.sin(state.bladePhase);
    if (state.isHorizRound) {
      var y = H * 0.5 + osc * 124;
      var tilt = Math.cos(state.bladePhase * 0.5) * 10;
      return { p1: { x: 64, y: y - tilt }, p2: { x: W - 64, y: y + tilt } };
    }
    var shift = osc * (state.isBlindRound ? 116 : 136);
    var slant = state.roundSlant || 6;
    return { p1: { x: W * 0.5 + shift - slant, y: 64 }, p2: { x: W * 0.5 + shift + slant, y: H - 64 } };
  }

  function spawnParticles(p1, p2, isPerfect) {
    var ip = getItemPalette(getCurrentItemId());
    state.particles = [];
    var sdx = p2.x - p1.x;
    var sdy = p2.y - p1.y;
    var slen = Math.sqrt(sdx * sdx + sdy * sdy) || 1;
    var tx = sdx / slen;
    var ty = sdy / slen;
    var nx = -ty;
    var ny = tx;
    var count = isPerfect ? 52 : 34;
    for (var i = 0; i < count; i++) {
      var t = 0.14 + Math.random() * 0.72;
      var px = p1.x + sdx * t + (Math.random() - 0.5) * 14;
      var py = p1.y + sdy * t + (Math.random() - 0.5) * 14;
      var alongBlade = i < Math.floor(count * 0.55);
      var vx, vy;
      if (alongBlade) {
        var dir = (i % 2 === 0 ? 1 : -1) * (2.6 + Math.random() * 5.6);
        var spread = (Math.random() - 0.5) * 2.8;
        vx = tx * dir + nx * spread;
        vy = ty * dir + ny * spread - 0.8;
      } else {
        var side = (i % 2 === 0 ? 1 : -1) * (2.2 + Math.random() * 5.2);
        vx = nx * side + (Math.random() - 0.5) * 2.2;
        vy = ny * side - 1.8 - Math.random() * 1.4;
      }
      state.particles.push({
        x: px,
        y: py,
        vx: vx,
        vy: vy,
        size: state.theme === "soap" ? (4.5 + Math.random() * 6.5) : (state.theme === "izakaya" ? (2.6 + Math.random() * 4.4) : (3 + Math.random() * 5.4)),
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 0.28,
        life: 1.0,
        color: isPerfect && i % 3 === 0 ? "#ffe066" : ip.crumbs[i % ip.crumbs.length],
        square: state.theme === "soap" || (isPerfect && i % 2 === 0)
      });
    }
  }

  function getTargetObj() {
    return L.targets[state.targetIdx] || L.targets[0];
  }

  function getThemeObj() {
    for (var i = 0; i < L.themes.length; i++) {
      if (L.themes[i].id === state.theme) return L.themes[i];
    }
    return L.themes[0];
  }

  function triggerWhiff() {
    SFX.playWhiff();
    state.shakeTime = 0.14;
    elWhiffToast.textContent = L.whiffText;
    elWhiffToast.classList.remove("hidden");
    if (state.whiffTimer) clearTimeout(state.whiffTimer);
    state.whiffTimer = setTimeout(function () {
      elWhiffToast.classList.add("hidden");
      state.whiffTimer = null;
    }, 850);
  }

  function executeSlice(p1, p2) {
    if (state.phase !== "aim" || state.roundSliced) return;
    if (isClocheLocked()) {
      showToast(L.blindEarlyToast);
      SFX.playUiTick();
      return;
    }
    if (!p1 || !p2) return;
    var segDx = p2.x - p1.x;
    var segDy = p2.y - p1.y;
    if (!isFinite(segDx) || !isFinite(segDy) || (segDx * segDx + segDy * segDy) < 16) {
      triggerWhiff();
      return;
    }
    var itemId = getCurrentItemId();
    // Snapshot exact rotated polygon at slice moment so area math is 0.01% exact!
    if (state.dishRot !== 0) {
      state.currentPoly = buildItemPoly(itemId, state.dishRot);
    }
    var totalArea = polygonArea(state.currentPoly);
    if (totalArea < 10) return;

    var polyPos = clipPolygonHalfPlane(state.currentPoly, p1, p2, 1);
    var polyNeg = clipPolygonHalfPlane(state.currentPoly, p1, p2, -1);
    var areaPos = polygonArea(polyPos);
    var areaNeg = polygonArea(polyNeg);

    if (areaPos < totalArea * 0.015 || areaNeg < totalArea * 0.015) {
      triggerWhiff();
      return;
    }

    var anchorPos = findInteriorAnchor(polyPos);
    var anchorNeg = findInteriorAnchor(polyNeg);
    var isHorizontal = Math.abs(p2.x - p1.x) > Math.abs(p2.y - p1.y);
    var swap = isHorizontal ? (anchorPos.y > anchorNeg.y) : (anchorPos.x > anchorNeg.x);

    var polyA = swap ? polyNeg : polyPos;
    var polyB = swap ? polyPos : polyNeg;
    var areaA = swap ? areaNeg : areaPos;
    var areaB = swap ? areaPos : areaNeg;
    var anchorA = swap ? anchorNeg : anchorPos;
    var anchorB = swap ? anchorPos : anchorNeg;
    var sideASign = swap ? -1 : 1;

    var youPct = (areaA / (areaA + areaB)) * 100;
    var themPct = 100 - youPct;
    var errPct = Math.abs(youPct - 50);
    var accuracy = Math.max(0, 100 - errPct * 2);

    var len = Math.sqrt(segDx * segDx + segDy * segDy) || 1;
    var nx = -segDy / len;
    var ny = segDx / len;
    var dot = (anchorA.x - anchorB.x) * nx + (anchorA.y - anchorB.y) * ny;
    if (dot < 0) { nx = -nx; ny = -ny; }

    var ideal = computeIdeal50Line(state.currentPoly, p1, p2);

    state.pieceA = polyA;
    state.pieceB = polyB;
    state.cutP1 = { x: p1.x, y: p1.y };
    state.cutP2 = { x: p2.x, y: p2.y };
    state.idealP1 = ideal ? ideal.p1 : null;
    state.idealP2 = ideal ? ideal.p2 : null;
    state.cutNormal = { x: nx, y: ny };
    state.sideASign = sideASign;
    state.badgePosA = anchorA;
    state.badgePosB = anchorB;
    state.phase = 'sliced';
    state.roundSliced = true;
    state.hasEverSliced = true;
    state.slicedAt = performance.now();
    state.sepAnim = 0;
    state.slashSweepAnim = 1.0;
    state.slashFlash = 1.0;
    state.shakeTime = 0.16;
    state.hitStopPending = true;
    state.hitStop = 0;
    state.targetYou = youPct;
    state.displayYou = 50;
    state.lastRenderedMeter = '';

    var fb = L.roundFeedback(youPct, themPct, getTargetObj().id);
    if (fb.surgical) state.runSurgicalCuts += 1;
    if (fb.crown) state.runCrownCuts += 1;
    if (state.isBlindRound && state.blindElapsed >= 1.48 && errPct <= 3.0) state.runBlindMasters += 1;

    if (state.runMode === 'endless') {
      var tol = getEndlessTolerance(state.endlessCleared);
      if (errPct <= tol) {
        state.endlessCleared += 1;
        if (fb.surgical && state.endlessHearts < 3) state.endlessHearts += 1;
      } else {
        state.endlessHearts = Math.max(0, state.endlessHearts - 1);
      }
      renderHeartsHud();
    }

    state.lastRoundBadge = fb.badge;
    state.lastRoundCls = fb.cls;
    state.goldFlash = fb.surgical ? 1.0 : 0;
    state.slowMoTime = fb.surgical ? 0.16 : 0;
    state.clocheOpenAnim = state.isBlindRound ? 1.0 : 0;
    if (fb.surgical) state.shakeTime = 0.24;

    var bladeObj = getBladeObj();
    spawnParticles(p1, p2, fb.cls === 'perfect');
    SFX.playSlice(state.theme, state.round, bladeObj.pitchMul);
    SFX.playVerdict(fb.cls, !!fb.surgical);
    B.haptic(fb.surgical ? 'heavy' : 'medium');

    var recEntry = {
      round: state.round,
      itemId: itemId,
      itemName: getItemTitle(itemId),
      shortName: getItemShortTitle(itemId),
      youPct: youPct,
      themPct: themPct,
      errPct: errPct,
      accuracy: accuracy,
      basePoly: state.currentPoly,
      cutP1: { x: p1.x, y: p1.y },
      cutP2: { x: p2.x, y: p2.y },
      sideASign: sideASign,
      pieceA: polyA,
      pieceB: polyB,
      normal: { x: nx, y: ny }
    };
    state.roundsLog.push(recEntry);

    elTapCoach.classList.add('hidden');
    elBlindBanner.classList.add('hidden');
    hideToast();
    if (elSpinBadge) elSpinBadge.classList.add('hidden');

    if (state.runMode === 'duel_relay' && state.duel.relayStage === 1) {
      elDeltaBadge.className = 'delta-badge ' + fb.cls;
      elDeltaBadge.textContent = L.ui.sealedBadge;
      elRoundRoast.textContent = L.duel.relayGradeHidden(fb.cls);
      elYouReadout.textContent = L.duel.p1Name + ' ??.??%';
      elThemReadout.textContent = L.duel.p2Name + ' --';
      elMeterFill.style.width = '50%';
    } else {
      elDeltaBadge.className = 'delta-badge ' + fb.cls;
      elDeltaBadge.textContent = fb.badge;
      elRoundRoast.textContent = fb.text;
    }

    var isEnd = isCurrentRunComplete();
    if (elCashOutBtn) {
      elCashOutBtn.textContent = L.cashOutBtn;
      elCashOutBtn.classList.toggle('hidden', !(state.runMode === 'endless' && state.endlessHearts > 0 && !state.reportSettled));
    }
    if (state.runMode === 'duel_relay' && state.duel.relayStage === 1 && state.round >= 2) {
      elNextBtn.textContent = L.ui.passToBlueBtn;
    } else if (state.runMode === 'duel_relay' && state.duel.relayStage === 2 && state.round >= 2) {
      elNextBtn.textContent = L.duel.showIouBtn;
    } else {
      elNextBtn.textContent = isEnd ? L.finishBtn : L.nextRoundBtn;
    }
    elNextBtn.classList.remove('hidden');
  }

  function isCurrentRunComplete() {
    if (state.reportSettled) return true;
    if (state.runMode === 'endless') return state.endlessHearts <= 0;
    if (state.runMode === 'dish') return state.roundsLog.length >= 1;
    if (state.runMode === 'duel_face') return state.duel.p1Wins >= 2 || state.duel.p2Wins >= 2 || state.duel.history.length >= 3;
    if (state.runMode === 'duel_relay') return state.duel.relayStage === 2 && state.roundsLog.length >= 3;
    return state.round >= 4;
  }

  function renderHeartsHud() {
    if (!elEndlessHearts) return;
    if (state.runMode !== 'endless') {
      elEndlessHearts.classList.add('hidden');
      return;
    }
    var hs = '';
    for (var i = 0; i < 3; i++) hs += (i < state.endlessHearts ? '♥' : '♡');
    elEndlessHearts.textContent = hs;
    elEndlessHearts.classList.remove('hidden');
  }

  function startRound(idx) {
    SFX.cancelPending();
    if (state.whiffTimer) { clearTimeout(state.whiffTimer); state.whiffTimer = null; }
    elWhiffToast.classList.add('hidden');
    state.round = idx;
    state.roundSliced = false;
    state.phase = 'aim';
    updateBodyClasses();
    var itemId = getCurrentItemId();
    var dishCfg = CAMP.DISH_MAP[itemId] || { speed: 1.15, slant: 6, horiz: false, rot: 0, blind: false };

    var bladeSpeedMul = (getBladeObj().speedMul || 1.0);
    state.dishRot = 0;
    if (state.runMode === 'dish') {
      state.isBlindRound = !!dishCfg.blind;
      state.isHorizRound = !!dishCfg.horiz;
      state.roundSlant = dishCfg.slant || 6;
      state.dishRotSpeed = dishCfg.rot || 0;
      state.bladeSpeed = (dishCfg.speed || 1.25) * bladeSpeedMul;
    } else if (state.runMode === 'endless') {
      state.isBlindRound = !!dishCfg.blind || (state.endlessCleared >= 5 && state.endlessCleared % 4 === 3);
      state.isHorizRound = !!dishCfg.horiz;
      state.roundSlant = dishCfg.slant || ((idx % 2 === 0) ? 18 : -18);
      state.dishRotSpeed = (!state.isBlindRound && state.endlessCleared >= 5) ? (dishCfg.rot || 0.24) : 0;
      state.bladeSpeed = Math.min(2.1, (1.18 + state.endlessCleared * 0.06) * bladeSpeedMul);
    } else if (state.runMode === 'duel_face' || state.runMode === 'duel_relay') {
      state.isBlindRound = false;
      state.isHorizRound = !!dishCfg.horiz;
      state.roundSlant = dishCfg.slant || (idx === 1 ? -14 : 8);
      state.dishRotSpeed = (state.runMode === 'duel_face' && idx === 2 && !state.isHorizRound) ? 0.22 : 0;
      state.bladeSpeed = 1.24 + idx * 0.14;
    } else {
      state.isBlindRound = (idx === 4);
      state.isHorizRound = (idx === 3);
      state.roundSlant = idx === 4 ? 42 : (idx === 2 ? 26 : (idx === 1 ? -14 : 6));
      state.dishRotSpeed = (idx === 2) ? (dishCfg.rot || 0.18) : 0;
      state.bladeSpeed = (1.15 + idx * 0.20) * bladeSpeedMul;
    }

    // Off-center horizontal jitter on blind cloche rounds kills cloche-knob center ruler cheese!
    if (state.isBlindRound) {
      var bSeed = hashSeedStr('blind-' + itemId + '-' + idx + '-' + (state.customSeed || getTodayKey()));
      var bNorm = ((bSeed % 1000) / 1000) * 2 - 1;
      state.blindOffsetX = Math.round((bNorm >= 0 ? 1 : -1) * (12 + Math.abs(bNorm) * 18));
    } else {
      state.blindOffsetX = 0;
    }

    state.currentPoly = buildItemPoly(itemId, 0);
    state.pieceA = []; state.pieceB = [];
    state.cutP1 = null; state.cutP2 = null;
    state.idealP1 = null; state.idealP2 = null;
    state.dragStart = null; state.dragEnd = null;
    state.activePointerId = null;
    state.sepAnim = 0; state.slashSweepAnim = 0; state.slashFlash = 0; state.goldFlash = 0;
    state.slowMoTime = 0; state.shakeTime = 0;
    state.hitStopPending = false; state.hitStop = 0;
    state.particles = [];
    state.blindElapsed = 0; state.lastBlindTickStep = 0; state.lastBlindBannerTxt = ''; state.clocheOpenAnim = 0;
    state.bladePhase = -1.05 + idx * 0.36;
    state.displayYou = 50; state.targetYou = 50; state.lastRenderedMeter = '';

    if (state.runMode === 'endless') {
      elRoundPill.textContent = '#' + (idx + 1);
    } else if (state.runMode === 'dish') {
      elRoundPill.textContent = L.ui.dishPill;
    } else if (state.runMode === 'duel_relay') {
      var whoTag = state.duel.relayStage === 1 ? L.duel.p1Name : L.duel.p2Name;
      elRoundPill.textContent = whoTag + ' ' + (idx + 1) + '/3';
    } else if (state.runMode === 'duel_face') {
      elRoundPill.textContent = 'PK ' + (idx + 1) + '/3';
    } else {
      elRoundPill.textContent = (idx + 1) + ' / 5';
    }
    renderHeartsHud();
    elItemName.textContent = state.runMode === 'duel_face'
      ? ('R' + (idx + 1) + ' · ' + getItemTitle(itemId) + (window.innerWidth >= 521 ? (' · ' + L.ui.desktopDuelKeys) : ''))
      : getItemTitle(itemId);

    if (elDuelCenterBanner) elDuelCenterBanner.classList.add('hidden');

    if (state.runMode === 'duel_face') {
      state.duel.countdown = getQueryParam('qa_state') ? 0 : 0.78;
      state.duel.p1Phase = -0.95 + idx * 0.25;
      state.duel.p2Phase = 1.05 - idx * 0.25;
      state.duel.p1Speed = 1.24 + idx * 0.14;
      state.duel.p2Speed = 1.24 + idx * 0.14;
      state.duel.p1Cut = null;
      state.duel.p2Cut = null;
      state.duel.surgeTarget = 0;
      state.duel.stallTimer = 0;
      state.duel.lastAlertStr = '';
      state.duel.roundWinner = 0;
      elTapCoach.classList.add('hidden');
      syncDuelFaceHud();
    } else if (!state.hasEverSliced || idx === 0) {
      elTapCoach.textContent = state.mode === 'tap' ? L.tapCoachTap : L.tapCoachDrag;
      elTapCoach.classList.remove('hidden');
    } else {
      elTapCoach.classList.add('hidden');
    }

    if (state.isBlindRound) {
      elBlindBanner.textContent = L.blindRevealPrefix + '1.5s' + (L.blindWaitSuffix || '');
      elBlindBanner.classList.remove('hidden');
      if (elSpinBadge) elSpinBadge.classList.add('hidden');
    } else {
      elBlindBanner.classList.add('hidden');
      if (elSpinBadge) {
        elSpinBadge.textContent = L.spinHint;
        elSpinBadge.classList.toggle('hidden', state.dishRotSpeed === 0);
      }
    }

    elYouReadout.textContent = state.runMode === 'duel_relay' ? ((state.duel.relayStage === 1 ? L.duel.p1Name : L.duel.p2Name) + ' 50.00%') : (L.youLabel + ' 50.00%');
    elThemReadout.textContent = state.runMode === 'duel_relay' ? (L.ui.rivalLabel + ' --') : (getTargetObj().short + ' 50.00%');
    elDeltaBadge.className = 'delta-badge';
    elDeltaBadge.textContent = state.runMode === 'endless' ? L.endlessTolFmt(getEndlessTolerance(state.endlessCleared)) : L.waitBadge;
    elMeterFill.style.width = '50%';
    elRoundRoast.textContent = state.runMode === 'duel_relay'
      ? (state.duel.relayStage === 1 ? L.duel.relayP1Turn(idx + 1, 3) : L.duel.relayP2Turn(idx + 1, 3))
      : (state.runMode === 'endless' ? L.endlessBannerSub : (state.runMode === 'dish' ? L.dishRoast : L.defaultRoast));
    if (elCashOutBtn) elCashOutBtn.classList.add('hidden');
    elNextBtn.classList.add('hidden');
    elReceipt.classList.add('hidden');
    syncDockLabels();
    syncMetaHud();
    if (viewTransform && viewTransform.scale > 0) renderFrame(0);
  }

  function getCompletedRounds() {
    return state.roundsLog.slice();
  }

  function estimateBeatPct(avgAcc) {
    if (avgAcc >= 99.0) return 99;
    if (avgAcc >= 97.5) return 96;
    if (avgAcc >= 95.5) return 89;
    if (avgAcc >= 93.0) return 78;
    if (avgAcc >= 89.0) return 61;
    if (avgAcc >= 84.0) return 42;
    return Math.max(8, Math.round(avgAcc * 0.45));
  }

  function formatRankPct(raw) {
    var n = Number(raw || 0);
    if (!isFinite(n)) return '0.00%';
    return (n > 100 ? (n / 100) : n).toFixed(2) + '%';
  }

  function refreshDuelReceipt() {
    var hist = state.duel.history || [];
    if (hist.length === 0) return 0;
    var p1W = 0, p2W = 0, p1Sum = 0, p2Sum = 0;
    var bestDecisive = hist[0];
    var bestGap = -1;
    for (var i = 0; i < hist.length; i++) {
      var h = hist[i];
      if (h.winner === 1) p1W++;
      else if (h.winner === 2) p2W++;
      p1Sum += h.p1Cut.accuracy;
      p2Sum += h.p2Cut.accuracy;
      var gap = Math.abs(h.p1Cut.errPct - h.p2Cut.errPct);
      if (gap >= bestGap) { bestGap = gap; bestDecisive = h; }
    }
    var p1Avg = p1Sum / hist.length;
    var p2Avg = p2Sum / hist.length;
    var matchWinner = p1W > p2W ? 1 : (p2W > p1W ? 2 : (p1Avg > p2Avg + 0.005 ? 1 : (p2Avg > p1Avg + 0.005 ? 2 : 0)));

    if (!state.reportSettled) {
      meta.duelPlayed = (meta.duelPlayed || 0) + 1;
      var todayD = getLocalDayNum();
      if (meta.duelCoinsDayNum !== todayD) { meta.duelCoinsDayNum = todayD; meta.duelCoinsToday = 0; }
      var duelEarned = 0;
      var duelCoinReason = 'ok';
      if (Math.max(p1Avg, p2Avg) < 70) {
        duelCoinReason = 'low';
      } else if (meta.duelCoinsToday >= 3) {
        duelCoinReason = 'cap';
      } else {
        duelEarned = Math.round(30 * (getBladeObj().coinMul || 1.0));
        meta.coins += duelEarned;
        meta.duelCoinsToday += 1;
      }
      state.reportSettled = true;
      state.settledReceipt = { duelCoins: duelEarned, duelCoinReason: duelCoinReason };
      saveMeta();
      syncMetaHud();
      if (typeof B.syncSharedPass === 'function' && Math.max(p1Avg, p2Avg) >= 70) {
        B.syncSharedPass('20261225-split-5050', Math.round(Math.max(p1Avg, p2Avg) * 100));
      }
    }

    var dsr = state.settledReceipt || { duelCoins: 0, duelCoinReason: 'ok' };
    var wager = (L.duel.wagers && L.duel.wagers[state.duel.wagerIdx]) || { label: '', stampSuffix: '' };
    var winName = matchWinner === 1 ? L.duel.p1Name : L.duel.p2Name;
    var loseName = matchWinner === 1 ? L.duel.p2Name : L.duel.p1Name;
    var winAvg = matchWinner === 1 ? p1Avg : p2Avg;
    var loseAvg = matchWinner === 1 ? p2Avg : p1Avg;
    var scoreStr = L.duel.p1Name + ' ' + p1W + ' : ' + p2W + ' ' + L.duel.p2Name;

    elReceiptBrand.textContent = L.duel.iouBrand;
    elReceiptSub.textContent = state.duel.kind === 'face' ? L.duel.iouSubFace : L.duel.iouSubRelay;
    elReceiptAvgLabel.textContent = L.duel.iouScoreLabel;
    elReceiptAvgVal.textContent = scoreStr;
    if (elReceiptBeatLine) {
      elReceiptBeatLine.textContent = L.duel.p1Name + ' ' + p1Avg.toFixed(2) + '% vs ' + L.duel.p2Name + ' ' + p2Avg.toFixed(2) + '%';
    }
    if (matchWinner === 0) {
      elReceiptStamp.textContent = L.duel.iouTieStamp;
      elReceiptStamp.className = 'receipt-stamp gold';
      elReceiptVerdict.textContent = L.duel.iouTieVerdictFmt(p1Avg);
      elReceiptDare.textContent = L.duel.iouTieVerdictFmt(p1Avg);
    } else {
      elReceiptStamp.textContent = loseName + (L.lang === 'en' ? ' ' : '') + wager.stampSuffix;
      elReceiptStamp.className = 'receipt-stamp';
      elReceiptVerdict.textContent = L.duel.iouWinVerdictFmt(winName, loseName, winAvg, loseAvg, wager.label);
      elReceiptDare.textContent = L.duel.iouDareFmt(loseName, wager.label);
    }
    if (elRcPbBadge) elRcPbBadge.classList.add('hidden');
    if (elRcChampBanner) elRcChampBanner.classList.add('hidden');
    if (elDotRcAtelier) elDotRcAtelier.classList.add('hidden');
    if (elRcCoinsBanner) {
      if (dsr.duelCoinReason === 'low') elRcCoinsBanner.textContent = L.duel.duelLowCoinsFmt(meta.coins);
      else if (dsr.duelCoinReason === 'cap') elRcCoinsBanner.textContent = L.duel.duelCapCoinsFmt(meta.coins);
      else elRcCoinsBanner.textContent = L.duel.coinsTipFmt(dsr.duelCoins, meta.coins);
      elRcCoinsBanner.classList.remove('hidden');
    }

    clearEl(elReceiptRows);
    for (var r = 0; r < hist.length; r++) {
      var hr = hist[r];
      var row = document.createElement('div');
      row.className = 'receipt-item-row' + (hr.winner === 1 ? ' warn' : (hr.winner === 2 ? ' best' : ''));
      row.appendChild(mkEl('span', '', 'R' + (r + 1) + ' ' + hr.shortName));
      var p1Txt = hr.p1Cut.timedOut ? L.duel.timeoutForfeit : (L.duel.p1Name + '±' + hr.p1Cut.errPct.toFixed(1) + '%');
      var p2Txt = hr.p2Cut.timedOut ? L.duel.timeoutForfeit : (L.duel.p2Name + '±' + hr.p2Cut.errPct.toFixed(1) + '%');
      row.appendChild(mkEl('span', '', p1Txt + '/' + p2Txt));
      elReceiptRows.appendChild(row);
    }

    elSwitchThemeBtn.textContent = L.duel.switchWagerBtn;
    if (elRcAtelierBtn && elRcAtelierBtn.childNodes[0]) elRcAtelierBtn.childNodes[0].nodeValue = L.duel.backSoloBtn;
    elReplayBtn.textContent = L.duel.rematchBtn;
    if (elShareTextBox) elShareTextBox.classList.add('hidden');
    if (elCopyResultBtn) elCopyResultBtn.textContent = state.xhsShareAvailable ? (L.shareCardBtn || L.duel.iouCopyBtn) : L.duel.iouCopyBtn;
    state.lastShareText = matchWinner === 0
      ? L.duel.iouTieVerdictFmt(p1Avg)
      : L.duel.iouShareFmt(winName, loseName, scoreStr, wager.label);

    renderMiniProofDuel(bestDecisive);
    return Math.max(p1Avg, p2Avg);
  }

  function refreshReceiptContent() {
    if (state.runMode === 'duel_face' || state.runMode === 'duel_relay') {
      return refreshDuelReceipt();
    }
    var completed = getCompletedRounds();
    if (completed.length === 0) return 0;

    var totalAcc = 0, totalYou = 0;
    var bestRec = completed[0], worstRec = completed[0];
    var maxGreedy = 50;
    for (var i = 0; i < completed.length; i++) {
      var r = completed[i];
      totalAcc += r.accuracy;
      totalYou += r.youPct;
      if (Math.abs(r.youPct - 50) < Math.abs(bestRec.youPct - 50)) bestRec = r;
      if (Math.abs(r.youPct - 50) > Math.abs(worstRec.youPct - 50)) worstRec = r;
      if (r.youPct > maxGreedy) maxGreedy = r.youPct;
    }

    var avgAcc = totalAcc / completed.length;
    var avgYou = totalYou / completed.length;

    // One-time economy & progress settlement (re-entrancy lock kills Receipt->Atelier->Receipt farm!)
    var sr = state.settledReceipt;
    if (!state.reportSettled || !sr) {
      var earnedCoins = 0, dailyBonus = 0, chestBonus = 0, starsGained = 0;
      var dishFirstErr = (state.runMode === 'dish' && completed[0]) ? Math.abs(completed[0].youPct - 50) : 99;
      var passedFloor = state.runMode === 'endless'
        ? (state.endlessCleared >= 1)
        : (state.runMode === 'dish' ? (dishFirstErr <= 5.5) : (avgAcc >= 70));
      var rewardReason = 'ok';
      var isNewPb = false;
      var isNewEndlessPb = false;

      if (!passedFloor) {
        rewardReason = state.runMode === 'endless' ? 'endless_zero' : (state.runMode === 'dish' ? 'dish_zero' : 'low_acc');
      } else {
        if (state.runSurgicalCuts > 0) meta.surgicalCuts += state.runSurgicalCuts;
        if (state.runCrownCuts > 0) meta.crownCuts = (meta.crownCuts || 0) + state.runCrownCuts;
        if (state.runBlindMasters > 0) meta.blindMasters += state.runBlindMasters;

        if (state.runMode === 'endless') {
          earnedCoins = Math.min(320, state.endlessCleared * 20);
          if (state.endlessCleared > meta.bestEndless) {
            isNewEndlessPb = true;
            meta.bestEndless = state.endlessCleared;
          }
        } else if (state.runMode === 'dish') {
          var dishRec = completed[0];
          var err = dishRec ? Math.abs(dishRec.youPct - 50) : 99;
          var newSt = err <= 1.2 ? 3 : (err <= 2.6 ? 2 : (err <= 5.5 ? 1 : 0));
          earnedCoins = 6 + Math.round(avgAcc * 0.08);
          if (newSt >= 1) {
            var prevD = meta.dishes[dishRec.itemId];
            var prevSt = prevD ? prevD.stars : 0;
            var hitCrown = !!(prevD && prevD.crown) || err <= 0.30;
            if (!prevD) earnedCoins += 28;
            if (newSt > prevSt) {
              starsGained = newSt - prevSt;
              earnedCoins += starsGained * 22;
              meta.dishes[dishRec.itemId] = { stars: newSt, bestAcc: Math.max(prevD ? prevD.bestAcc : 0, Math.round(avgAcc * 100) / 100), crown: hitCrown };
            } else if (prevD) {
              if (avgAcc > prevD.bestAcc) meta.dishes[dishRec.itemId].bestAcc = Math.round(avgAcc * 100) / 100;
              if (hitCrown) meta.dishes[dishRec.itemId].crown = true;
            }
          }
        } else {
          // 5-Cut Daily or Random run also updates per-dish mastery stars cleanly!
          earnedCoins = 28 + Math.round(avgAcc * 0.35);
          for (var m = 0; m < completed.length; m++) {
            var cr = completed[m];
            var ce = Math.abs(cr.youPct - 50);
            var cs = ce <= 1.2 ? 3 : (ce <= 2.6 ? 2 : (ce <= 5.5 ? 1 : 0));
            if (cs >= 1) {
              var pd = meta.dishes[cr.itemId];
              var pst = pd ? pd.stars : 0;
              var cCrown = !!(pd && pd.crown) || ce <= 0.30;
              if (cs > pst) {
                starsGained += (cs - pst);
                earnedCoins += (cs - pst) * 16;
                meta.dishes[cr.itemId] = { stars: cs, bestAcc: Math.max(pd ? pd.bestAcc : 0, Math.round(cr.accuracy * 100) / 100), crown: cCrown };
              } else if (pd) {
                if (cr.accuracy > pd.bestAcc) meta.dishes[cr.itemId].bestAcc = Math.round(cr.accuracy * 100) / 100;
                if (cCrown) meta.dishes[cr.itemId].crown = true;
              }
            }
          }
          if (state.runMode === 'daily') {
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
          }
          if (avgAcc > meta.bestScore) {
            isNewPb = true;
            meta.bestScore = Math.round(avgAcc * 100) / 100;
          }
        }
        var bMul = getBladeObj().coinMul || 1.0;
        if (earnedCoins > 0 && bMul > 1.0) earnedCoins = Math.round(earnedCoins * bMul);
        meta.coins += earnedCoins;
      }

      sr = {
        earnedCoins: earnedCoins, dailyBonus: dailyBonus, chestBonus: chestBonus,
        starsGained: starsGained, rewardReason: rewardReason,
        isNewPb: isNewPb, isNewEndlessPb: isNewEndlessPb, passedFloor: passedFloor
      };
      state.settledReceipt = sr;
      state.reportSettled = true;
      saveMeta();
      syncMetaHud();

      if (passedFloor && (state.runMode === 'daily' || state.runMode === 'random') && avgAcc >= 70 && !state.runUsedDrag) {
        var scoreInt = Math.round(avgAcc * 100);
        var vPreview = L.finalVerdict(avgAcc, avgYou, maxGreedy, getTargetObj().id);
        var scoreNote = avgAcc.toFixed(2) + '% · ' + vPreview.stamp;
        if (state.xhsRankAvailable) {
          B.submitScore(1, scoreInt, scoreNote).then(function (res) {
            if (res && res.hidden && elRankOpenBtn) {
              state.xhsRankAvailable = false;
              elRankOpenBtn.classList.add('hidden');
            } else if (typeof B.getTopChampion === 'function') {
              B.getTopChampion(1).then(function (ch) { if (ch && ch.ok) state.topChampion = ch; });
            }
          });
        }
        if (typeof B.syncSharedPass === 'function') {
          B.syncSharedPass('20261225-split-5050', scoreInt);
        }
      }
    }

    var targetId = getTargetObj().id;
    var dayStr = state.customSeed || getTodayKey();
    var v = L.finalVerdict(avgAcc, avgYou, maxGreedy, targetId);
    elReceiptBrand.textContent = state.runMode === 'endless' ? L.endlessTitle : L.receipt.brand;
    elReceiptSub.textContent = state.runMode === 'endless'
      ? L.endlessSubFmt(state.endlessCleared, meta.bestEndless)
      : (state.runMode === 'dish' ? L.receipt.subDish(getItemTitle(state.activeDishId)) : (state.runMode === 'daily' ? L.receipt.subDaily(dayStr) : L.receipt.subRandom));
    elReceiptAvgLabel.textContent = state.runMode === 'endless' ? L.endlessStatLabel : L.receipt.avgLabel;
    elReceiptAvgVal.textContent = state.runMode === 'endless' ? (state.endlessCleared + L.ui.cutsUnit) : (avgAcc.toFixed(2) + '%');
    if (elReceiptBeatLine) {
      elReceiptBeatLine.textContent = state.runMode === 'endless'
        ? (L.receipt.avgLabel + ': ' + avgAcc.toFixed(2) + '%')
        : L.beatFmt(estimateBeatPct(avgAcc));
    }
    elReceiptStamp.textContent = v.stamp;
    elReceiptStamp.className = 'receipt-stamp' + (v.gold ? ' gold' : '');

    if (elRcPbBadge) {
      if (state.runMode === 'endless' && meta.bestEndless > 0) {
        elRcPbBadge.textContent = sr.isNewEndlessPb ? L.pbEndlessNewFmt(meta.bestEndless) : L.pbEndlessKeepFmt(meta.bestEndless);
        elRcPbBadge.classList.remove('hidden');
      } else if (sr.isNewPb) {
        elRcPbBadge.textContent = L.pbNewFmt(meta.bestScore.toFixed(2));
        elRcPbBadge.classList.remove('hidden');
      } else {
        elRcPbBadge.classList.add('hidden');
      }
    }
    if (elRcChampBanner) {
      var isFiveCutRankRun = (state.runMode === 'daily' || state.runMode === 'random') && !state.runUsedDrag;
      if (isFiveCutRankRun && state.topChampion && state.topChampion.ok) {
        var cRaw = Number(state.topChampion.score);
        if (isFinite(cRaw) && cRaw > 0) {
          var cPct = cRaw > 100 ? (cRaw / 100) : cRaw;
          if (avgAcc > cPct) {
            elRcChampBanner.textContent = L.champBeatBanner + ' (' + cPct.toFixed(2) + '%)';
            elRcChampBanner.className = 'rc-champ-banner is-beat';
          } else {
            elRcChampBanner.textContent = L.champPrefix + (state.topChampion.nickname || L.rankAnon) + ' · ' + cPct.toFixed(2) + '%';
            elRcChampBanner.className = 'rc-champ-banner';
          }
        } else {
          elRcChampBanner.className = 'rc-champ-banner hidden';
        }
      } else if (isFiveCutRankRun) {
        var parPct = 98.50;
        elRcChampBanner.textContent = avgAcc >= parPct ? L.masterParBeatFmt(parPct) : L.masterParFmt(parPct);
        elRcChampBanner.className = 'rc-champ-banner' + (avgAcc >= parPct ? ' is-beat' : '');
      } else {
        elRcChampBanner.className = 'rc-champ-banner hidden';
      }
    }
    if (elRcCoinsBanner) {
      elRcCoinsBanner.textContent = L.coinsEarnedFmt(sr.earnedCoins, meta.coins, sr.dailyBonus, sr.chestBonus, sr.starsGained, sr.rewardReason);
      elRcCoinsBanner.classList.remove('hidden');
    }

    clearEl(elReceiptRows);
    var rowStart = state.runMode === 'endless' ? Math.max(0, completed.length - 5) : 0;
    if (state.runMode === 'endless' && completed.length > 5 && L.endlessRowsHintFmt) {
      elReceiptRows.appendChild(mkEl('div', 'receipt-rows-hint', L.endlessRowsHintFmt(5, state.endlessCleared)));
    }
    for (var k = rowStart; k < completed.length; k++) {
      var rec = completed[k];
      var row = document.createElement('div');
      var isBest = rec === bestRec;
      var isWorst = rec === worstRec && Math.abs(rec.youPct - 50) > 3;
      row.className = 'receipt-item-row' + (isWorst ? ' warn' : (isBest ? ' best' : ''));
      var cutNum = typeof rec.round === 'number' ? (rec.round + 1) : (k + 1);
      row.appendChild(mkEl('span', '', '#' + cutNum + ' ' + (rec.shortName || rec.itemName)));
      row.appendChild(mkEl('span', '', rec.youPct.toFixed(2) + '%'));
      elReceiptRows.appendChild(row);
    }

    elReceiptVerdict.textContent = v.text;
    elReceiptDare.textContent = L.receipt.makeDare(avgAcc, maxGreedy, targetId);
    elReplayBtn.textContent = L.receipt.replayBtn;
    elSwitchThemeBtn.textContent = L.receipt.switchThemeBtn;
    if (elRcAtelierBtn && elRcAtelierBtn.childNodes[0]) elRcAtelierBtn.childNodes[0].nodeValue = L.receipt.atelierBtn;
    if (elShareTextBox) elShareTextBox.classList.add('hidden');
    if (elCopyResultBtn) {
      elCopyResultBtn.textContent = state.xhsShareAvailable
        ? (L.shareCardBtn || L.copyBtn)
        : (avgAcc >= 93 ? L.copyHighBtn : L.copyBtn);
    }
    if (elRankOpenBtn) elRankOpenBtn.textContent = L.rankBtn;
    if (elRewardBtn) elRewardBtn.textContent = L.rewardBtn;

    var modeTag = state.runMode === 'endless'
      ? L.deckEndlessLabel
      : (state.runMode === 'daily'
        ? (L.deckDailyLabel + '(' + dayStr + ')')
        : (state.runMode === 'dish' ? getItemTitle(state.activeDishId) : getThemeObj().label));
    state.lastShareText = L.receipt.makeShareText(avgAcc, v.stamp, maxGreedy, worstRec.shortName || worstRec.itemName, modeTag);

    renderMiniProof(worstRec);
    return avgAcc;
  }

  function showReceipt() {
    state.phase = 'receipt';
    hideToast();
    updateBodyClasses();
    SFX.playStamp();
    B.haptic('medium');
    elNextBtn.classList.add('hidden');
    if (elCashOutBtn) elCashOutBtn.classList.add('hidden');

    var completed = getCompletedRounds();
    if (completed.length > 0) {
      var lastR = completed[completed.length - 1];
      state.displayYou = lastR.youPct;
      state.targetYou = lastR.youPct;
      elYouReadout.textContent = L.youLabel + ' ' + lastR.youPct.toFixed(2) + '%';
      elThemReadout.textContent = getTargetObj().short + ' ' + lastR.themPct.toFixed(2) + '%';
      elMeterFill.style.width = lastR.youPct.toFixed(2) + '%';
    }

    refreshReceiptContent();
    elReceipt.classList.remove('hidden');
  }

  function renderMiniProof(rec) {
    if (!miniCtx || !rec) return;
    var size = 152;
    if (miniCanvas.width !== size || miniCanvas.height !== size) {
      miniCanvas.width = size;
      miniCanvas.height = size;
    }
    miniCtx.clearRect(0, 0, size, size);
    miniCtx.fillStyle = "#231914";
    miniCtx.fillRect(0, 0, size, size);

    var scale = 0.26;
    var ox = size * 0.5 - W * 0.5 * scale;
    var oy = size * 0.5 - H * 0.5 * scale;
    var base = rec.basePoly || rec.pieceA;

    function drawClippedMini(dx, dy, sideSign, fill) {
      if (!base || base.length < 3 || !rec.cutP1 || !rec.cutP2) return;
      miniCtx.save();
      var p1x = ox + rec.cutP1.x * scale + dx;
      var p1y = oy + rec.cutP1.y * scale + dy;
      var p2x = ox + rec.cutP2.x * scale + dx;
      var p2y = oy + rec.cutP2.y * scale + dy;
      var ddx = p2x - p1x;
      var ddy = p2y - p1y;
      var len = Math.sqrt(ddx * ddx + ddy * ddy) || 1;
      var ux = ddx / len;
      var uy = ddy / len;
      var nx = (ddy / len) * sideSign;
      var ny = (-ddx / len) * sideSign;
      var big = 400;
      miniCtx.beginPath();
      miniCtx.moveTo(p1x - ux * big, p1y - uy * big);
      miniCtx.lineTo(p2x + ux * big, p2y + uy * big);
      miniCtx.lineTo(p2x + ux * big + nx * big, p2y + uy * big + ny * big);
      miniCtx.lineTo(p1x - ux * big + nx * big, p1y - uy * big + ny * big);
      miniCtx.closePath();
      miniCtx.clip();

      miniCtx.beginPath();
      for (var i = 0; i < base.length; i++) {
        var px = ox + base[i].x * scale + dx;
        var py = oy + base[i].y * scale + dy;
        if (i === 0) miniCtx.moveTo(px, py);
        else miniCtx.lineTo(px, py);
      }
      miniCtx.closePath();
      miniCtx.fillStyle = fill;
      miniCtx.fill();
      miniCtx.strokeStyle = "#fff5e6";
      miniCtx.lineWidth = 2;
      miniCtx.stroke();
      miniCtx.restore();
    }

    drawClippedMini(rec.normal.x * 7, rec.normal.y * 7, rec.sideASign || 1, "#ffad47");
    drawClippedMini(-rec.normal.x * 7, -rec.normal.y * 7, -(rec.sideASign || 1), "#76b9f0");
  }

  function renderMiniProofDuel(rec) {
    if (!miniCtx || !rec) return;
    var size = 152;
    if (miniCanvas.width !== size || miniCanvas.height !== size) {
      miniCanvas.width = size;
      miniCanvas.height = size;
    }
    miniCtx.clearRect(0, 0, size, size);
    miniCtx.fillStyle = "#231914";
    miniCtx.fillRect(0, 0, size, size);
    var scale = 0.26;
    var ox = size * 0.5 - W * 0.5 * scale;
    var oy = size * 0.5 - H * 0.5 * scale;
    var base = rec.basePoly;
    if (base && base.length >= 3) {
      miniCtx.beginPath();
      for (var i = 0; i < base.length; i++) {
        var px = ox + base[i].x * scale;
        var py = oy + base[i].y * scale;
        if (i === 0) miniCtx.moveTo(px, py); else miniCtx.lineTo(px, py);
      }
      miniCtx.closePath();
      miniCtx.fillStyle = "#e6b87a";
      miniCtx.fill();
      miniCtx.strokeStyle = "#fff5e6";
      miniCtx.lineWidth = 2;
      miniCtx.stroke();
    }
    function drawMiniLine(a, b, col, dash) {
      if (!a || !b) return;
      miniCtx.save();
      miniCtx.strokeStyle = col;
      miniCtx.lineWidth = 3;
      if (dash) miniCtx.setLineDash(dash);
      miniCtx.beginPath();
      miniCtx.moveTo(ox + a.x * scale, oy + a.y * scale);
      miniCtx.lineTo(ox + b.x * scale, oy + b.y * scale);
      miniCtx.stroke();
      miniCtx.restore();
    }
    if (rec.idealP1 && rec.idealP2) drawMiniLine(rec.idealP1, rec.idealP2, "rgba(116,255,176,0.8)", [4, 4]);
    if (rec.p1Cut && !rec.p1Cut.timedOut) drawMiniLine(rec.p1Cut.p1, rec.p1Cut.p2, "#ff5c5c", null);
    if (rec.p2Cut && !rec.p2Cut.timedOut) drawMiniLine(rec.p2Cut.p1, rec.p2Cut.p2, "#5cb4ff", null);
  }

  function updateBestBadge() {
    syncMetaHud();
  }

  function drawRoundedRect(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.lineTo(x + w - r, y);
    c.quadraticCurveTo(x + w, y, x + w, y + r);
    c.lineTo(x + w, y + h - r);
    c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    c.lineTo(x + r, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - r);
    c.lineTo(x, y + r);
    c.quadraticCurveTo(x, y, x + r, y);
    c.closePath();
  }

  function drawCounterBackdrop() {
    ctx.fillStyle = getCounterGrad();
    ctx.fillRect(0, 0, viewTransform.cw, viewTransform.ch);
    // Subtle dark brushed studio counter grain bands (zero gradient alloc!)
    ctx.fillStyle = 'rgba(255, 226, 178, 0.025)';
    var step = Math.max(18, Math.round(viewTransform.ch / 28));
    for (var y = 0; y < viewTransform.ch; y += step * 2) {
      ctx.fillRect(0, y, viewTransform.cw, 2);
    }
  }

  function drawBoard() {
    var bObj = getBoardObj();
    var themeFallback = BOARDS[state.theme] || BOARDS.bakery;
    // Soft ambient shadow anchoring cutting board onto the studio counter
    ctx.save();
    drawRoundedRect(ctx, 14, 18, W - 24, H - 20, 30);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.48)';
    ctx.fill();
    ctx.restore();

    drawRoundedRect(ctx, 12, 12, W - 24, H - 24, 28);
    ctx.fillStyle = getBoardGrad(state.theme);
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = bObj.border || themeFallback.border;
    ctx.stroke();

    ctx.save();
    drawRoundedRect(ctx, 16, 16, W - 32, H - 32, 24);
    ctx.clip();

    var texRec = BOARD_IMGS[bObj.img || 'walnut'];
    if (texRec && texRec.ready && texRec.img.naturalWidth > 0) {
      ctx.drawImage(texRec.img, 16, 16, W - 32, H - 32);
      if (bObj.tint) {
        ctx.fillStyle = bObj.tint;
        ctx.fillRect(16, 16, W - 32, H - 32);
      }
    } else {
      var plankH = 74;
      for (var py = 16; py < H - 16; py += plankH * 2) {
        ctx.fillStyle = themeFallback.plankAlt;
        ctx.fillRect(16, py, W - 32, plankH);
      }
    }

    // Subtle turntable ring when rotating dish is active
    if (state.dishRotSpeed !== 0) {
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 226, 150, 0.36)';
      ctx.lineWidth = 2.5;
      ctx.setLineDash([8, 8]);
      ctx.beginPath();
      ctx.arc(W * 0.5, H * 0.5, 196, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    drawRoundedRect(ctx, 28, 28, W - 56, H - 56, 18);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = getBoardSpotGrad();
    ctx.fillRect(16, 16, W - 32, H - 32);

    // Subtle seasonal ambient motes on the cutting board (snow-sugar / winter frost / CNY gold leaf dust!)
    var ambKind = (SEASONS_MOD && SEASONS_MOD.ACTIVE && SEASONS_MOD.ACTIVE.ambientKind) || 'snow';
    if (state.theme === 'bakery') {
      ctx.save();
      var motes = [[78,92,3.2],[468,118,2.6],[94,442,2.8],[482,424,3.4],[290,56,2.2],[432,262,2.4],[116,286,2.5]];
      ctx.fillStyle = ambKind === 'gold' ? 'rgba(255, 214, 102, 0.34)' : (ambKind === 'sugar' ? 'rgba(255, 248, 232, 0.32)' : 'rgba(255, 255, 255, 0.28)');
      for (var mi = 0; mi < motes.length; mi++) {
        ctx.beginPath();
        ctx.arc(motes[mi][0], motes[mi][1], motes[mi][2], 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Subtle etched knife-score scar left on cutting board after slicing!
    if (state.phase === 'sliced' && state.cutP1 && state.cutP2 && state.runMode !== 'duel_face') {
      ctx.save();
      ctx.strokeStyle = 'rgba(22, 10, 4, 0.42)';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(state.cutP1.x, state.cutP1.y);
      ctx.lineTo(state.cutP2.x, state.cutP2.y);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255, 232, 192, 0.16)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(state.cutP1.x + 1.5, state.cutP1.y + 1.5);
      ctx.lineTo(state.cutP2.x + 1.5, state.cutP2.y + 1.5);
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();

    var rivetCol = bObj.rivet || themeFallback.rivet;
    var corners = [[38, 38], [W - 38, 38], [38, H - 38], [W - 38, H - 38]];
    for (var i = 0; i < corners.length; i++) {
      ctx.beginPath();
      ctx.arc(corners[i][0], corners[i][1], 6, 0, Math.PI * 2);
      ctx.fillStyle = rivetCol;
      ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,0.38)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(corners[i][0] - 1.8, corners[i][1] - 1.8, 1.8, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,0.65)';
      ctx.fill();
    }
  }

  function traceSmoothPoly(poly, ox, oy) {
    var n = poly.length;
    if (n < 3) return;
    ctx.beginPath();
    for (var i = 0; i < n; i++) {
      var prev = poly[(i - 1 + n) % n];
      var curr = poly[i];
      var next = poly[(i + 1) % n];
      var v1x = prev.x - curr.x;
      var v1y = prev.y - curr.y;
      var v2x = next.x - curr.x;
      var v2y = next.y - curr.y;
      var l1 = Math.sqrt(v1x * v1x + v1y * v1y) || 1;
      var l2 = Math.sqrt(v2x * v2x + v2y * v2y) || 1;
      var r = Math.min(11, l1 * 0.24, l2 * 0.24);
      var sx = curr.x + (v1x / l1) * r + ox;
      var sy = curr.y + (v1y / l1) * r + oy;
      var ex = curr.x + (v2x / l2) * r + ox;
      var ey = curr.y + (v2y / l2) * r + oy;
      if (i === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
      ctx.quadraticCurveTo(curr.x + ox, curr.y + oy, ex, ey);
    }
    ctx.closePath();
  }

  function drawSparkleStar(x, y, r, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, y - r);
    ctx.lineTo(x + r * 0.28, y - r * 0.28);
    ctx.lineTo(x + r, y);
    ctx.lineTo(x + r * 0.28, y + r * 0.28);
    ctx.lineTo(x, y + r);
    ctx.lineTo(x - r * 0.28, y + r * 0.28);
    ctx.lineTo(x - r, y);
    ctx.lineTo(x - r * 0.28, y - r * 0.28);
    ctx.closePath();
    ctx.fill();
  }

  // Handcrafted Canvas2D art details for ALL items (including Winter Bakery & Lunar New Year packs!)
  function paintItemArtDetails(itemId, ox, oy) {
    var bOff = state.isBlindRound ? (state.blindOffsetX || 0) : 0;
    var cx = W * 0.5 + ox + bOff;
    var cy = H * 0.5 + oy;

    if (SEASONS_MOD && typeof SEASONS_MOD.paintExtraArt === 'function' && SEASONS_MOD.paintExtraArt(ctx, itemId, cx, cy, drawSparkleStar, drawRoundedRect)) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.fillStyle = getFoodSheenGrad();
      ctx.fillRect(-200, -200, 400, 400);
      ctx.restore();
      return;
    }

    if (itemId === "yule_log") {
      // Rich cocoa bark ridges + snowy ganache frost glaze + Swiss-roll cream spiral + holly & dusted sugar
      ctx.strokeStyle = "rgba(38, 16, 6, 0.50)";
      ctx.lineWidth = 4.5;
      for (var y = -54; y <= 54; y += 18) {
        ctx.beginPath();
        ctx.moveTo(cx - 168, cy + y);
        ctx.bezierCurveTo(cx - 52, cy + y + 11, cx + 52, cy + y - 9, cx + 168, cy + y + 4);
        ctx.stroke();
      }
      ctx.strokeStyle = "rgba(182, 118, 72, 0.34)";
      ctx.lineWidth = 2;
      for (var yh = -46; yh <= 46; yh += 18) {
        ctx.beginPath();
        ctx.moveTo(cx - 156, cy + yh);
        ctx.bezierCurveTo(cx - 48, cy + yh + 8, cx + 48, cy + yh - 7, cx + 156, cy + yh + 2);
        ctx.stroke();
      }
      // Thick piped snow frosting ribbon across top ridge
      ctx.strokeStyle = "rgba(255, 250, 242, 0.92)";
      ctx.lineWidth = 12;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(cx - 135, cy - 52);
      ctx.quadraticCurveTo(cx - 60, cy - 26, cx + 10, cy - 58);
      ctx.quadraticCurveTo(cx + 80, cy - 28, cx + 148, cy - 42);
      ctx.stroke();
      // Left-end Swiss roll chocolate-cream spiral
      ctx.fillStyle = "#4d2712";
      ctx.beginPath(); ctx.ellipse(cx - 136, cy + 4, 29, 34, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#fff5e4";
      ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(cx - 136, cy + 4, 22, 0, Math.PI * 1.72); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx - 136, cy + 4, 11, 0.4, Math.PI * 1.85); ctx.stroke();
      // Glossy holly leaves + bright berries with specular dots
      ctx.fillStyle = "#1f7a3f";
      ctx.beginPath(); ctx.ellipse(cx + 22, cy - 18, 20, 10, -0.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(cx + 48, cy - 12, 20, 10, 0.42, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "rgba(182, 245, 198, 0.55)";
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(cx + 12, cy - 24); ctx.lineTo(cx + 30, cy - 12); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + 38, cy - 16); ctx.lineTo(cx + 58, cy - 8); ctx.stroke();
      var b1 = [[32, -8], [42, -2], [28, 4]];
      for (var i1 = 0; i1 < b1.length; i1++) {
        ctx.beginPath(); ctx.arc(cx + b1[i1][0], cy + b1[i1][1], 7.5, 0, Math.PI * 2);
        ctx.fillStyle = "#df362d"; ctx.fill();
        ctx.beginPath(); ctx.arc(cx + b1[i1][0] - 2.2, cy + b1[i1][1] - 2.2, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,255,255,0.75)"; ctx.fill();
      }
      // Powdered sugar snow flecks
      var sug = [[-92, -34], [-62, 18], [-18, -22], [14, 34], [82, -16], [116, 22], [68, 42], [-44, 46]];
      ctx.fillStyle = "rgba(255, 252, 246, 0.72)";
      for (var sd = 0; sd < sug.length; sd++) {
        ctx.beginPath(); ctx.arc(cx + sug[sd][0], cy + sug[sd][1], 2.3, 0, Math.PI * 2); ctx.fill();
      }
    } else if (itemId === "gingerbread") {
      ctx.fillStyle = "#fffaf2";
      ctx.beginPath(); ctx.arc(cx - 18, cy - 126, 8, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(cx + 18, cy - 122, 8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#2c1910";
      ctx.beginPath(); ctx.arc(cx - 17, cy - 126, 4, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(cx + 19, cy - 122, 4, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#fffaf2";
      ctx.lineWidth = 5;
      ctx.lineCap = "round";
      ctx.beginPath(); ctx.arc(cx + 1, cy - 108, 18, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
      ctx.fillStyle = "#e03e36";
      ctx.beginPath(); ctx.moveTo(cx, cy - 72); ctx.lineTo(cx - 22, cy - 82); ctx.lineTo(cx - 22, cy - 60); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(cx, cy - 72); ctx.lineTo(cx + 22, cy - 82); ctx.lineTo(cx + 22, cy - 60); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#48b062";
      ctx.beginPath(); ctx.arc(cx + 2, cy - 28, 10, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ffd166";
      ctx.beginPath(); ctx.arc(cx + 4, cy + 12, 10, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "rgba(255, 250, 240, 0.85)";
      ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(cx - 128, cy - 52); ctx.lineTo(cx - 118, cy - 4); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + 124, cy - 54); ctx.lineTo(cx + 114, cy - 6); ctx.stroke();
    } else if (itemId === "pine_cookie") {
      ctx.strokeStyle = "rgba(255, 255, 255, 0.88)";
      ctx.lineWidth = 8;
      ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(cx - 52, cy - 44); ctx.quadraticCurveTo(cx, cy - 18, cx + 62, cy - 36); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 98, cy + 44); ctx.quadraticCurveTo(cx, cy + 76, cx + 108, cy + 52); ctx.stroke();
      ctx.fillStyle = "#7a4722";
      ctx.fillRect(cx - 26, cy + 132, 52, 36);
      var orns = [[-16, -78, "#ffd166"], [24, -42, "#e84a3c"], [-36, 12, "#ff87a2"], [34, 24, "#ffd166"], [-68, 92, "#e84a3c"], [8, 98, "#7ad7ff"], [76, 94, "#ffd166"]];
      for (var oi = 0; oi < orns.length; oi++) {
        ctx.beginPath(); ctx.arc(cx + orns[oi][0], cy + orns[oi][1], 9, 0, Math.PI * 2);
        ctx.fillStyle = orns[oi][2]; ctx.fill();
      }
    } else if (itemId === "santa_boot") {
      // Fluffy white fur cuff + gold buckle belt + candy stripes + snow toe cap
      ctx.fillStyle = "#fff9f4";
      drawRoundedRect(ctx, cx - 90, cy - 166, 160, 74, 24);
      ctx.fill();
      ctx.fillStyle = "#2b1d17";
      ctx.fillRect(cx - 86, cy - 10, 146, 26);
      ctx.strokeStyle = "#ffd166";
      ctx.lineWidth = 6;
      ctx.strokeRect(cx - 24, cy - 14, 38, 34);
      ctx.fillStyle = "rgba(255, 244, 232, 0.85)";
      ctx.beginPath(); ctx.arc(cx + 124, cy + 92, 42, 0, Math.PI * 2); ctx.fill();
      drawSparkleStar(cx - 26, cy + 68, 14, "#ffd166");
      drawSparkleStar(cx + 26, cy + 94, 11, "#fff6dc");
    } else if (itemId === "snowman_mochi") {
      // Top hat + red scarf + carrot nose + rosy cheeks
      ctx.fillStyle = "#242a3a";
      ctx.fillRect(cx - 46, cy - 170, 94, 52);
      ctx.fillRect(cx - 76, cy - 122, 152, 16);
      ctx.fillStyle = "#e03e36";
      ctx.fillRect(cx - 46, cy - 134, 94, 14);
      ctx.fillStyle = "#22262e";
      ctx.beginPath(); ctx.arc(cx - 18, cy - 66, 6, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(cx + 18, cy - 62, 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ff7828";
      ctx.beginPath(); ctx.moveTo(cx + 2, cy - 52); ctx.lineTo(cx + 42, cy - 44); ctx.lineTo(cx + 2, cy - 38); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#e03e36";
      drawRoundedRect(ctx, cx - 64, cy - 18, 128, 28, 12); ctx.fill();
      ctx.fillRect(cx + 22, cy - 4, 24, 62);
      ctx.fillStyle = "#2b303c";
      ctx.beginPath(); ctx.arc(cx - 4, cy + 52, 8, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(cx - 2, cy + 92, 8, 0, Math.PI * 2); ctx.fill();
    } else if (itemId === "reindeer_cake") {
      // Dark cocoa antlers + cute eyes + glowing red Rudolph nose + gold collar
      ctx.fillStyle = "#4d2712";
      ctx.fillRect(cx - 140, cy - 166, 290, 96);
      ctx.fillStyle = "#f2d6b3";
      ctx.beginPath(); ctx.ellipse(cx, cy + 44, 68, 52, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#2a170e";
      ctx.beginPath(); ctx.arc(cx - 38, cy - 12, 9, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(cx + 38, cy - 12, 9, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(cx - 41, cy - 15, 3, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(cx + 35, cy - 15, 3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#e6322e";
      ctx.beginPath(); ctx.arc(cx, cy + 28, 22, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.65)";
      ctx.beginPath(); ctx.arc(cx - 7, cy + 21, 6, 0, Math.PI * 2); ctx.fill();
    } else if (itemId === "nye_clock") {
      // Ornate Midnight Countdown Clock at 11:55 + "2027" gold badge
      ctx.fillStyle = "#fff9eb";
      ctx.beginPath(); ctx.arc(cx, cy + 16, 114, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#8a5a12";
      ctx.lineWidth = 6;
      ctx.beginPath(); ctx.arc(cx, cy + 16, 114, 0, Math.PI * 2); ctx.stroke();
      for (var h = 0; h < 12; h++) {
        var ang = (h / 12) * Math.PI * 2 - Math.PI * 0.5;
        ctx.strokeStyle = h % 3 === 0 ? "#c82d3e" : "#4a3820";
        ctx.lineWidth = h % 3 === 0 ? 5 : 3;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(ang) * 86, cy + 16 + Math.sin(ang) * 86);
        ctx.lineTo(cx + Math.cos(ang) * 102, cy + 16 + Math.sin(ang) * 102);
        ctx.stroke();
      }
      // Clock hands pointing at 11:55 (countdown!)
      ctx.strokeStyle = "#1f2433";
      ctx.lineCap = "round";
      ctx.lineWidth = 7;
      ctx.beginPath(); ctx.moveTo(cx, cy + 16); ctx.lineTo(cx - 22, cy - 36); ctx.stroke();
      ctx.strokeStyle = "#d63031";
      ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(cx, cy + 16); ctx.lineTo(cx - 42, cy - 64); ctx.stroke();
      ctx.fillStyle = "#c82d3e";
      ctx.beginPath(); ctx.arc(cx, cy + 16, 9, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#b87a14";
      ctx.font = "900 24px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("2027", cx, cy + 78);
    } else if (itemId === "champagne_bottle") {
      // Gold foil neck + cream NYE 2027 label + fizzy sparkles
      ctx.fillStyle = "#f2c94c";
      ctx.fillRect(cx - 42, cy - 174, 84, 118);
      ctx.fillStyle = "#b88214";
      ctx.fillRect(cx - 42, cy - 144, 84, 14);
      ctx.fillStyle = "#fff8e8";
      drawRoundedRect(ctx, cx - 72, cy + 12, 144, 96, 12); ctx.fill();
      ctx.strokeStyle = "#d49c2a";
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.fillStyle = "#1c3326";
      ctx.font = "900 32px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("2027", cx, cy + 62);
      ctx.fillStyle = "#c82d3e";
      ctx.font = "800 15px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.fillText("HAPPY NEW YEAR", cx, cy + 88);
      drawSparkleStar(cx - 46, cy - 18, 12, "#ffe57f");
      drawSparkleStar(cx + 52, cy - 10, 10, "#ffffff");
    } else if (itemId === "firework_cake") {
      // Midnight sky starburst rays + gold 2027 plaque + frosted cake base
      var rays = [[-64, -92], [58, -96], [-96, -34], [94, -26], [0, -118], [-48, -46], [52, -48]];
      ctx.strokeStyle = "#ffd166";
      ctx.lineWidth = 5;
      ctx.lineCap = "round";
      for (var ri = 0; ri < rays.length; ri++) {
        ctx.beginPath();
        ctx.moveTo(cx, cy - 58);
        ctx.lineTo(cx + rays[ri][0], cy + rays[ri][1]);
        ctx.stroke();
      }
      drawSparkleStar(cx - 64, cy - 92, 14, "#ff7aa2");
      drawSparkleStar(cx + 60, cy - 94, 14, "#7ce8ff");
      drawSparkleStar(cx, cy - 118, 16, "#ffe066");
      ctx.fillStyle = "#fff5e4";
      ctx.fillRect(cx - 160, cy + 28, 320, 26);
      ctx.fillStyle = "#c82d3e";
      ctx.fillRect(cx - 160, cy + 82, 320, 22);
      ctx.fillStyle = "#ffd166";
      drawRoundedRect(ctx, cx - 58, cy + 44, 116, 44, 10); ctx.fill();
      ctx.fillStyle = "#2b1d17";
      ctx.font = "900 28px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("2027", cx, cy + 76);
    } else if (itemId === "gift_parcel") {
      // Crisp gold cross-ribbon + bow highlight + festive tags
      ctx.fillStyle = "#ffd166";
      ctx.fillRect(cx - 22, cy - 160, 44, 310);
      ctx.fillRect(cx - 150, cy + 4, 300, 36);
      ctx.fillStyle = "#fff4cc";
      ctx.beginPath(); ctx.arc(cx, cy - 92, 18, 0, Math.PI * 2); ctx.fill();
      drawSparkleStar(cx - 72, cy - 38, 14, "#fff6d6");
      drawSparkleStar(cx + 76, cy + 78, 14, "#fff6d6");
    } else if (itemId === "gold_bell") {
      // Sculpted bronze-gold holiday temple bell: embossed curved bands, glossy metallic sheen, layered silk bow & clapper
      ctx.fillStyle = "rgba(130, 74, 8, 0.34)";
      ctx.beginPath(); ctx.ellipse(cx + 38, cy + 8, 56, 108, -0.18, 0, Math.PI * 2); ctx.fill();
      // Embossed decorative cast-bronze rim bands
      ctx.strokeStyle = "rgba(136, 76, 8, 0.56)";
      ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(cx - 104, cy - 28); ctx.quadraticCurveTo(cx, cy - 8, cx + 104, cy - 28); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 138, cy + 72); ctx.quadraticCurveTo(cx, cy + 94, cx + 138, cy + 72); ctx.stroke();
      ctx.strokeStyle = "rgba(255, 246, 198, 0.62)";
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(cx - 102, cy - 22); ctx.quadraticCurveTo(cx, cy - 2, cx + 102, cy - 22); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 134, cy + 78); ctx.quadraticCurveTo(cx, cy + 100, cx + 134, cy + 78); ctx.stroke();
      // Curved bronze bell mouth interior + sculpted clapper sphere
      ctx.fillStyle = "#7a4408";
      ctx.beginPath(); ctx.ellipse(cx, cy + 124, 146, 22, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#c9851e";
      ctx.beginPath(); ctx.arc(cx, cy + 148, 22, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255, 248, 206, 0.72)";
      ctx.beginPath(); ctx.arc(cx - 7, cy + 142, 6.5, 0, Math.PI * 2); ctx.fill();
      // Layered crimson silk bow + flowing ribbon tails + holly sprig
      ctx.fillStyle = "#9e1c20";
      ctx.beginPath(); ctx.moveTo(cx - 12, cy - 96); ctx.lineTo(cx - 46, cy - 42); ctx.lineTo(cx - 24, cy - 44); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(cx + 12, cy - 96); ctx.lineTo(cx + 46, cy - 42); ctx.lineTo(cx + 24, cy - 44); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#d9322c";
      ctx.beginPath(); ctx.ellipse(cx - 34, cy - 104, 34, 17, -0.32, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(cx + 34, cy - 104, 34, 17, 0.32, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ffd66b";
      ctx.beginPath(); ctx.arc(cx, cy - 104, 13, 0, Math.PI * 2); ctx.fill();
      // Specular metallic highlight ridge along left bell curve
      ctx.fillStyle = "rgba(255, 252, 224, 0.56)";
      ctx.beginPath(); ctx.ellipse(cx - 52, cy + 12, 16, 74, 0.28, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255, 255, 245, 0.78)";
      ctx.beginPath(); ctx.ellipse(cx - 60, cy - 14, 6, 36, 0.28, 0, Math.PI * 2); ctx.fill();
      drawSparkleStar(cx + 46, cy + 16, 16, "#fffbe0");
    } else if (itemId === "blind_star") {
      ctx.strokeStyle = "rgba(255, 250, 236, 0.82)";
      ctx.lineWidth = 6;
      ctx.beginPath(); ctx.arc(cx, cy + 4, 46, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = "#e03e36";
      ctx.beginPath(); ctx.arc(cx, cy + 4, 14, 0, Math.PI * 2); ctx.fill();
    } else if (itemId === "blind_crescent") {
      drawSparkleStar(cx - 78, cy - 28, 16, "#ffffff");
      drawSparkleStar(cx - 54, cy + 68, 12, "#fff3b0");
      drawSparkleStar(cx + 22, cy + 124, 14, "#ffffff");
    } else if (itemId === "blind_bell_badge") {
      ctx.fillStyle = "#ffd166";
      ctx.font = "900 42px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("2027", cx, cy + 44);
      drawSparkleStar(cx, cy - 52, 18, "#fff7cc");
    } else if (itemId === "salmon") {
      // Silky sashimi flesh striations + translucent fat ribbons + glossy glaze
      ctx.strokeStyle = "rgba(255, 248, 244, 0.84)";
      ctx.lineWidth = 6.5;
      for (var s = -200; s < 220; s += 26) {
        ctx.beginPath();
        ctx.moveTo(cx + s, cy - 98);
        ctx.bezierCurveTo(cx + s + 26, cy - 26, cx + s - 16, cy + 28, cx + s + 18, cy + 98);
        ctx.stroke();
      }
      ctx.strokeStyle = "rgba(255, 255, 255, 0.48)";
      ctx.lineWidth = 2.2;
      for (var sg = -186; sg < 205; sg += 26) {
        ctx.beginPath();
        ctx.moveTo(cx + sg + 6, cy - 92);
        ctx.bezierCurveTo(cx + sg + 30, cy - 22, cx + sg - 10, cy + 24, cx + sg + 20, cy + 92);
        ctx.stroke();
      }
      ctx.fillStyle = "rgba(255, 255, 255, 0.24)";
      ctx.beginPath(); ctx.ellipse(cx - 48, cy - 34, 88, 18, -0.18, 0, Math.PI * 2); ctx.fill();
    } else if (itemId === "tamago") {
      ctx.strokeStyle = "rgba(186, 114, 18, 0.48)";
      ctx.lineWidth = 5;
      for (var ly = -64; ly <= 74; ly += 26) {
        ctx.beginPath();
        ctx.moveTo(cx - 162, cy + ly);
        ctx.quadraticCurveTo(cx, cy + ly + 8, cx + 162, cy + ly - 4);
        ctx.stroke();
      }
      ctx.fillStyle = "rgba(156, 80, 12, 0.34)";
      ctx.fillRect(cx - 172, cy - 112, 344, 34);
      ctx.fillStyle = "rgba(255, 252, 224, 0.28)";
      ctx.beginPath(); ctx.ellipse(cx - 42, cy - 24, 96, 18, -0.06, 0, Math.PI * 2); ctx.fill();
    } else if (itemId === "wagyu") {
      // Authentic A5 Wagyu: seared caramel crust + organic jagged branching snowflake marbling + Maldon salt + rosemary
      ctx.strokeStyle = "rgba(52, 12, 14, 0.42)";
      ctx.lineWidth = 14;
      ctx.strokeRect(cx - 160, cy - 122, 320, 244);
      // Organic branching marbling trunks (jagged biological paths, never smooth geometric arcs!)
      var trunks = [
        [[-148,-46],[-112,-34],[-76,-48],[-38,-24],[-6,-36],[34,-18],[78,-34],[124,-22],[152,-38]],
        [[-144,18],[-98,6],[-64,28],[-22,12],[18,32],[58,14],[102,30],[146,12]],
        [[-108,74],[-72,58],[-34,82],[12,62],[54,78],[96,56],[132,74]],
        [[-78,-108],[-64,-68],[-82,-24],[-58,20],[-74,64],[-60,104]],
        [[42,-104],[28,-62],[48,-16],[26,32],[46,72],[34,108]]
      ];
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = "rgba(255, 236, 234, 0.72)";
      ctx.lineWidth = 3.2;
      for (var ti = 0; ti < trunks.length; ti++) {
        var pts = trunks[ti];
        ctx.beginPath();
        ctx.moveTo(cx + pts[0][0], cy + pts[0][1]);
        for (var pi = 1; pi < pts.length; pi++) ctx.lineTo(cx + pts[pi][0], cy + pts[pi][1]);
        ctx.stroke();
      }
      // Fine branching intramuscular fat capillaries
      var twigs = [
        [[-112,-34],[-100,-12],[-84,-6]], [[-76,-48],[-56,-72],[-38,-68]],
        [[-38,-24],[-18,-4],[-4,-8]], [[34,-18],[52,-44],[70,-48]],
        [[78,-34],[94,-10],[114,-4]], [[-64,28],[-46,48],[-28,44]],
        [[18,32],[4,52],[-12,56]], [[58,14],[76,38],[94,42]],
        [[-98,6],[-122,26],[-134,42]], [[102,30],[118,52],[130,48]],
        [[-22,12],[-36,-10],[-28,-22]], [[28,-62],[8,-76],[-8,-68]]
      ];
      ctx.strokeStyle = "rgba(255, 242, 240, 0.52)";
      ctx.lineWidth = 1.6;
      for (var tw = 0; tw < twigs.length; tw++) {
        var tp = twigs[tw];
        ctx.beginPath();
        ctx.moveTo(cx + tp[0][0], cy + tp[0][1]);
        for (var tj = 1; tj < tp.length; tj++) ctx.lineTo(cx + tp[tj][0], cy + tp[tj][1]);
        ctx.stroke();
      }
      // Subtle roasted fat flecks + flaky sea salt crystals
      var flecks = [[-88,-16],[-44,-44],[10,-50],[66,-12],[-14,34],[78,-58],[-106,44],[42,44],[116,-14],[-50,62]];
      ctx.fillStyle = "rgba(255, 238, 236, 0.45)";
      for (var fl = 0; fl < flecks.length; fl++) {
        ctx.beginPath(); ctx.ellipse(cx + flecks[fl][0], cy + flecks[fl][1], 5, 2.5, fl * 0.7, 0, Math.PI * 2); ctx.fill();
      }
      var salts = [[-68,-28],[24,-22],[-10,40],[72,22],[-40,14]];
      ctx.fillStyle = "rgba(255, 255, 255, 0.88)";
      for (var sf = 0; sf < salts.length; sf++) {
        ctx.fillRect(cx + salts[sf][0], cy + salts[sf][1], 4.5, 4.5);
      }
      ctx.fillStyle = "rgba(255, 255, 255, 0.20)";
      ctx.beginPath(); ctx.ellipse(cx - 46, cy - 42, 74, 16, -0.22, 0, Math.PI * 2); ctx.fill();
    } else if (itemId === "toro") {
      ctx.strokeStyle = "rgba(255, 240, 244, 0.78)";
      ctx.lineWidth = 4.5;
      for (var ty = -126; ty <= 136; ty += 22) {
        ctx.beginPath();
        ctx.moveTo(cx - 172, cy + ty);
        ctx.quadraticCurveTo(cx, cy + ty - 14, cx + 172, cy + ty + 6);
        ctx.stroke();
      }
      ctx.fillStyle = "rgba(255, 255, 255, 0.24)";
      ctx.beginPath(); ctx.ellipse(cx - 34, cy - 36, 86, 18, -0.14, 0, Math.PI * 2); ctx.fill();
    } else if (itemId === "taiyaki") {
      // Cute fish eye + waffle scales
      ctx.fillStyle = "#3a1e10";
      ctx.beginPath(); ctx.arc(cx - 96, cy - 16, 11, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#fff6e6";
      ctx.beginPath(); ctx.arc(cx - 99, cy - 19, 3.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "rgba(110, 56, 14, 0.45)";
      ctx.lineWidth = 4;
      for (var sx = -46; sx <= 58; sx += 30) {
        for (var sy = -54; sy <= 54; sy += 34) {
          ctx.beginPath(); ctx.arc(cx + sx, cy + sy, 14, -Math.PI * 0.45, Math.PI * 0.45); ctx.stroke();
        }
      }
    } else if (itemId === "ebi_fry") {
      // Red crispy shrimp tail + panko golden flakes
      ctx.fillStyle = "#e03e36";
      ctx.beginPath();
      ctx.moveTo(cx + 42, cy + 48);
      ctx.lineTo(cx + 158, cy + 106);
      ctx.lineTo(cx + 116, cy + 168);
      ctx.lineTo(cx + 22, cy + 144);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "rgba(255, 244, 198, 0.65)";
      var crumbs = [[-44, -94], [18, -104], [62, -52], [-66, -12], [14, -10], [-82, 54], [-18, 48]];
      for (var ci = 0; ci < crumbs.length; ci++) {
        ctx.beginPath(); ctx.arc(cx + crumbs[ci][0], cy + crumbs[ci][1], 7, 0, Math.PI * 2); ctx.fill();
      }
    } else if (itemId === "blind_yokan") {
      var beans = [[-60, -40], [32, -55], [-20, 18], [68, 28], [-78, 56], [12, 74]];
      for (var mb = 0; mb < beans.length; mb++) {
        ctx.fillStyle = "rgba(92, 34, 38, 0.72)";
        ctx.beginPath(); ctx.ellipse(cx + beans[mb][0], cy + beans[mb][1], 11, 7, 0.4, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = "#ffe066";
      ctx.fillRect(cx - 8, cy - 12, 14, 10);
      ctx.fillRect(cx + 12, cy - 22, 8, 8);
    } else if (itemId === "blind_onigiri") {
      // Crisp nori seaweed wrap at bottom + roasted sesame dots
      ctx.fillStyle = "#222925";
      ctx.fillRect(cx - 82, cy + 28, 164, 124);
      ctx.fillStyle = "#3a352c";
      var ses = [[-36, -42], [22, -58], [-12, -16], [42, -8], [-58, 14], [14, 10]];
      for (var si = 0; si < ses.length; si++) {
        ctx.beginPath(); ctx.ellipse(cx + ses[si][0], cy + ses[si][1], 4, 2.5, 0.5, 0, Math.PI * 2); ctx.fill();
      }
    } else {
      // Soap ASMR family (8 unique bars)
      if (itemId === "rainbow_soap") {
        var bands = ["#ff8fc0", "#ffd178", "#98ebba", "#88d4ff", "#c49eff"];
        for (var rb = 0; rb < bands.length; rb++) {
          ctx.fillStyle = bands[rb];
          ctx.fillRect(cx - 180, cy - 160 + rb * 62, 360, 62);
        }
      } else if (itemId === "honey_soap") {
        ctx.strokeStyle = "rgba(156, 84, 8, 0.35)";
        ctx.lineWidth = 3;
        for (var hx = -120; hx <= 120; hx += 48) {
          for (var hy = -110; hy <= 110; hy += 44) {
            ctx.beginPath();
            ctx.arc(cx + hx + ((hy / 44) % 2 ? 22 : 0), cy + hy, 18, 0, Math.PI * 2);
            ctx.stroke();
          }
        }
      } else if (itemId === "geode_soap") {
        var rings = [110, 82, 54, 28];
        var cols = ["rgba(255,255,255,0.45)", "rgba(130,224,255,0.45)", "rgba(255,158,224,0.5)", "rgba(255,255,255,0.85)"];
        for (var gr = 0; gr < rings.length; gr++) {
          ctx.strokeStyle = cols[gr];
          ctx.lineWidth = 7;
          ctx.beginPath(); ctx.arc(cx + 6, cy + 8, rings[gr], 0, Math.PI * 2); ctx.stroke();
        }
      }
      ctx.strokeStyle = "rgba(255, 255, 255, 0.44)";
      ctx.lineWidth = 2.5;
      for (var gx = -170; gx <= 170; gx += 34) {
        ctx.beginPath(); ctx.moveTo(cx + gx, cy - 170); ctx.lineTo(cx + gx, cy + 170); ctx.stroke();
      }
      for (var gy = -170; gy <= 170; gy += 34) {
        ctx.beginPath(); ctx.moveTo(cx - 170, cy + gy); ctx.lineTo(cx + 170, cy + gy); ctx.stroke();
      }
      drawSparkleStar(cx - 54, cy - 44, 10, "rgba(255,255,255,0.86)");
      drawSparkleStar(cx + 48, cy - 22, 9, "rgba(255,255,255,0.86)");
      drawSparkleStar(cx + 8, cy + 46, 10, "rgba(255,255,255,0.86)");
    }

    // Pre-cached top-left studio culinary sheen (zero per-frame gradient allocation!)
    ctx.save();
    ctx.translate(cx, cy);
    ctx.fillStyle = getFoodSheenGrad();
    ctx.fillRect(-200, -200, 400, 400);
    ctx.restore();
  }

  function drawClippedFoodHalf(poly, ox, oy, clipLineP1, clipLineP2, clipSide) {
    var itemId = getCurrentItemId();
    var ip = getItemPalette(itemId);
    var sideCols = getFoodSideColors(itemId, ip);
    ctx.save();

    if (clipLineP1 && clipLineP2) {
      var dx = clipLineP2.x - clipLineP1.x;
      var dy = clipLineP2.y - clipLineP1.y;
      var len = Math.sqrt(dx * dx + dy * dy) || 1;
      var ux = dx / len;
      var uy = dy / len;
      var nx = (dy / len) * clipSide;
      var ny = (-dx / len) * clipSide;
      var big = 1400;
      var a1 = { x: clipLineP1.x + ox - ux * big, y: clipLineP1.y + oy - uy * big };
      var a2 = { x: clipLineP2.x + ox + ux * big, y: clipLineP2.y + oy + uy * big };
      var a3 = { x: a2.x + nx * big, y: a2.y + ny * big };
      var a4 = { x: a1.x + nx * big, y: a1.y + ny * big };
      ctx.beginPath();
      ctx.moveTo(a1.x, a1.y);
      ctx.lineTo(a2.x, a2.y);
      ctx.lineTo(a3.x, a3.y);
      ctx.lineTo(a4.x, a4.y);
      ctx.closePath();
      ctx.clip();
    }

    // 2-Pass diffused studio ambient occlusion contact shadow
    ctx.save();
    traceSmoothPoly(poly, ox + 11, oy + 19);
    ctx.fillStyle = 'rgba(12, 6, 2, 0.22)';
    ctx.fill();
    traceSmoothPoly(poly, ox + 6, oy + 13);
    ctx.fillStyle = 'rgba(14, 7, 3, 0.34)';
    ctx.fill();
    ctx.restore();

    // Multi-step 3D extruded culinary thickness wall (kills flat sticker look!)
    ctx.save();
    traceSmoothPoly(poly, ox + 2.5, oy + 9.5);
    ctx.fillStyle = sideCols.deep;
    ctx.fill();
    traceSmoothPoly(poly, ox + 1.5, oy + 6.5);
    ctx.fillStyle = sideCols.mid;
    ctx.fill();
    traceSmoothPoly(poly, ox + 0.8, oy + 3.5);
    ctx.fillStyle = ip.c1;
    ctx.fill();
    ctx.restore();

    // Sculpted top culinary surface + painterly interior details (tracks blindOffsetX accurately!)
    var bOff = state.isBlindRound ? (state.blindOffsetX || 0) : 0;
    ctx.save();
    traceSmoothPoly(poly, ox, oy);
    ctx.save();
    ctx.translate(W * 0.5 + ox + bOff, H * 0.5 + oy);
    ctx.fillStyle = getFoodTopGrad(itemId, ip);
    ctx.fill();
    ctx.restore();
    ctx.clip();

    if (state.dishRot !== 0) {
      ctx.save();
      ctx.translate(W * 0.5 + ox + bOff, H * 0.5 + oy);
      ctx.rotate(state.dishRot);
      ctx.translate(-W * 0.5 - ox - bOff, -H * 0.5 - oy);
      paintItemArtDetails(itemId, ox, oy);
      ctx.restore();
    } else {
      paintItemArtDetails(itemId, ox, oy);
    }

    // Tactile one-time cached organic surface grain overlay (kills flat digital sticker feel!)
    var grainPat = getFoodGrainPattern();
    if (grainPat) {
      ctx.save();
      ctx.globalAlpha = state.theme === 'soap' ? 0.08 : 0.15;
      ctx.fillStyle = grainPat;
      ctx.fillRect(ox, oy, W, H);
      ctx.restore();
    }

    // Material-aware textured cut cross-section along the blade plane
    if (clipLineP1 && clipLineP2) {
      ctx.beginPath();
      ctx.moveTo(clipLineP1.x + ox, clipLineP1.y + oy);
      ctx.lineTo(clipLineP2.x + ox, clipLineP2.y + oy);
      ctx.strokeStyle = sideCols.deep;
      ctx.lineWidth = 22;
      ctx.stroke();
      ctx.strokeStyle = ip.cut;
      ctx.lineWidth = 15;
      ctx.stroke();
      // Flaky pastry / marbled meat / sparkling soap interior texture dots along seam
      var cdx = clipLineP2.x - clipLineP1.x;
      var cdy = clipLineP2.y - clipLineP1.y;
      ctx.fillStyle = state.theme === 'soap' ? 'rgba(255,255,255,0.68)' : (state.theme === 'izakaya' ? 'rgba(255,244,240,0.62)' : 'rgba(138,76,28,0.28)');
      for (var cs = 0.12; cs <= 0.88; cs += 0.095) {
        var cxp = clipLineP1.x + ox + cdx * cs;
        var cyp = clipLineP1.y + oy + cdy * cs;
        ctx.beginPath();
        ctx.arc(cxp, cyp, state.theme === 'soap' ? 2.4 : 2.8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.strokeStyle = 'rgba(255, 250, 238, 0.78)';
      ctx.lineWidth = 2.8;
      ctx.stroke();
    }
    ctx.restore();

    // Delicate inner culinary bevel highlight + sculpted natural edge contour
    traceSmoothPoly(poly, ox, oy);
    ctx.strokeStyle = 'rgba(255, 250, 236, 0.52)';
    ctx.lineWidth = 3.2;
    ctx.lineJoin = 'round';
    ctx.stroke();
    ctx.strokeStyle = sideCols.edge;
    ctx.lineWidth = 1.8;
    ctx.stroke();

    ctx.restore();
  }

  function drawBladeLine(p1, p2, isGliding) {
    var bl = getBladeObj();
    ctx.save();
    // Clip guide line inside cutting board rect so it never bleeds outside
    drawRoundedRect(ctx, 16, 16, W - 32, H - 32, 24);
    ctx.clip();

    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.strokeStyle = isGliding ? bl.guide : '#ffffff';
    ctx.lineWidth = isGliding ? 3.5 : 4.5;
    ctx.setLineDash([11, 8]);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    ctx.save();
    var ang = Math.atan2(p2.y - p1.y, p2.x - p1.x);
    var ux = Math.cos(ang);
    var uy = Math.sin(ang);
    var bx = p1.x + ux * 28;
    var by = p1.y + uy * 28;

    ctx.translate(bx, by);
    ctx.rotate(ang);
    // Soft cast drop shadow under sculpted forged blade
    ctx.fillStyle = 'rgba(0,0,0,0.40)';
    ctx.beginPath();
    ctx.moveTo(-34, -4); ctx.lineTo(54, -5); ctx.lineTo(76, 4); ctx.lineTo(52, 14); ctx.lineTo(-34, 13);
    ctx.closePath(); ctx.fill();

    // Sculpted tapered Japanese/Chef knife profile (pre-cached metallic steel gradient!)
    ctx.beginPath();
    ctx.moveTo(0, -12);
    ctx.lineTo(48, -10);
    ctx.quadraticCurveTo(64, -7, 74, 0);
    ctx.quadraticCurveTo(62, 9, 44, 10);
    ctx.lineTo(0, 12);
    ctx.closePath();
    ctx.fillStyle = getBladeSteelGrad(bl);
    ctx.fill();
    ctx.strokeStyle = '#1d1612';
    ctx.lineWidth = 1.8;
    ctx.stroke();

    // Signature blade craftsmanship details per legendary blade
    if (bl.id === 'damascus') {
      ctx.strokeStyle = 'rgba(186, 230, 253, 0.55)';
      ctx.lineWidth = 1.2;
      for (var dw = 6; dw <= 52; dw += 9) {
        ctx.beginPath();
        ctx.moveTo(dw, -9);
        ctx.quadraticCurveTo(dw + 4, 0, dw - 1, 9);
        ctx.stroke();
      }
    } else if (bl.id === 'obsidian_yanagi') {
      ctx.strokeStyle = 'rgba(251, 113, 133, 0.78)';
      ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.moveTo(6, -4); ctx.lineTo(58, -2); ctx.stroke();
    } else if (bl.id === 'gold_pastry' || bl.id === 'jade_cleaver') {
      drawSparkleStar(38, -2, 6, bl.edge);
    } else if (bl.id === 'sakura_ceramic') {
      ctx.fillStyle = 'rgba(244, 114, 182, 0.65)';
      ctx.beginPath(); ctx.arc(24, 0, 3.2, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(38, -1, 2.2, 0, Math.PI * 2); ctx.fill();
    } else {
      // Classic santoku kurouchi dimple marks
      ctx.fillStyle = 'rgba(71, 85, 105, 0.35)';
      for (var dm = 10; dm <= 46; dm += 9) {
        ctx.beginPath(); ctx.arc(dm, -4, 2.1, 0, Math.PI * 2); ctx.fill();
      }
    }

    // Gleaming honed cutting bevel
    ctx.beginPath(); ctx.moveTo(3, 8); ctx.quadraticCurveTo(46, 8, 69, 0.5);
    ctx.strokeStyle = bl.edge; ctx.lineWidth = 2.4; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(4, -9); ctx.lineTo(50, -7.5);
    ctx.strokeStyle = 'rgba(255,255,255,0.58)'; ctx.lineWidth = 1.4; ctx.stroke();

    // Sculpted metallic bolster collar
    ctx.fillStyle = bl.bolster;
    drawRoundedRect(ctx, -6, -10, 8, 20, 2);
    ctx.fill();
    ctx.strokeStyle = '#1f1814'; ctx.lineWidth = 1.2; ctx.stroke();

    // Ergonomic contoured wood/stone grip + twin brass/steel rivets
    drawRoundedRect(ctx, -38, -8.5, 33, 17, 6);
    ctx.fillStyle = bl.handle;
    ctx.fill();
    ctx.strokeStyle = bl.bolster;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.fillStyle = bl.bolster;
    ctx.beginPath(); ctx.arc(-28, 0, 2.4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(-16, 0, 2.4, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function drawParticles() {
    for (var i = 0; i < state.particles.length; i++) {
      var p = state.particles[i];
      if (p.life <= 0) continue;
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      if (p.square) {
        ctx.fillRect(-p.size * 0.5, -p.size * 0.5, p.size, p.size);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function drawSilverCloche(dropProgress, liftAnim) {
    // Gleaming metallic French dome cloche (replaces confusing "disappearing food" in Round 5!)
    var cx = W * 0.5;
    var baseY = H * 0.5 + 156 - (1 - dropProgress) * 260 - liftAnim * 210;
    var alpha = Math.max(0, Math.min(1, dropProgress * (1 - liftAnim * 0.95)));
    if (alpha <= 0.02) return;

    ctx.save();
    ctx.globalAlpha = alpha;

    // Dramatic dining-room dim spotlight while cloche is seated
    if (dropProgress > 0.45 && liftAnim < 0.25) {
      ctx.fillStyle = "rgba(10, 7, 14, " + (0.48 * dropProgress * (1 - liftAnim * 4)).toFixed(2) + ")";
      drawRoundedRect(ctx, 16, 16, W - 32, H - 32, 24);
      ctx.fill();
    }

    // Contact shadow on cutting board + dome & finial using pre-cached local gradients!
    ctx.save();
    ctx.translate(cx, baseY);

    ctx.fillStyle = 'rgba(0, 0, 0, 0.44)';
    ctx.beginPath();
    ctx.ellipse(0, 12, 188, 28, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(0, -8, 178, Math.PI, 0, false);
    ctx.lineTo(188, 6);
    ctx.quadraticCurveTo(0, 26, -188, 6);
    ctx.closePath();
    ctx.fillStyle = getClocheDomeGrad();
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Specular highlight ribbon on left dome curve
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, -8, 146, Math.PI * 1.14, Math.PI * 1.38);
    ctx.stroke();

    // Golden finial handle knob on top
    ctx.fillStyle = getClocheKnobGrad();
    ctx.beginPath();
    ctx.arc(0, -202, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 248, 210, 0.85)';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Subtle embossed "?" emblem on dome center
    ctx.fillStyle = 'rgba(255, 232, 152, 0.88)';
    ctx.font = '900 44px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('?', 0, -66);
    ctx.restore();
    ctx.restore();
  }

  var FOOD_GRAIN_PAT = null;
  function getFoodGrainPattern() {
    if (FOOD_GRAIN_PAT !== null) return FOOD_GRAIN_PAT;
    try {
      var off = document.createElement('canvas');
      off.width = 48;
      off.height = 48;
      var oc = off.getContext('2d');
      var seed = 4219;
      for (var gy = 0; gy < 48; gy += 3) {
        for (var gx = 0; gx < 48; gx += 3) {
          seed = (seed * 1664525 + 1013904223) >>> 0;
          var r = (seed >>> 24) & 255;
          if (r > 185) { oc.fillStyle = 'rgba(255,252,240,0.42)'; oc.fillRect(gx, gy, 2, 2); }
          else if (r < 68) { oc.fillStyle = 'rgba(42,22,8,0.34)'; oc.fillRect(gx, gy, 2, 2); }
        }
      }
      FOOD_GRAIN_PAT = ctx.createPattern(off, 'repeat') || false;
    } catch (e) {
      FOOD_GRAIN_PAT = false;
    }
    return FOOD_GRAIN_PAT;
  }

  function drawCornerPills() {
    var yPct = state.displayYou.toFixed(2) + "%";
    var tPct = (100 - state.displayYou).toFixed(2) + "%";
    drawCompactPill(134, H - 56, L.youLabel + " " + yPct, "#ffbf5c");
    drawCompactPill(W - 134, H - 56, getTargetObj().short + " " + tPct, "#86c8ff");
    // Top-right slanted stamp (dynamically measured via ctx.measureText so EN never overflows!)
    if (state.lastRoundBadge) {
      ctx.save();
      ctx.font = "900 15px -apple-system, BlinkMacSystemFont, sans-serif";
      var stW = Math.max(150, Math.min(236, Math.ceil(ctx.measureText(state.lastRoundBadge).width) + 28));
      ctx.translate(W - stW * 0.5 - 26, 52);
      ctx.rotate(-0.07);
      var col = state.lastRoundCls === "perfect" ? "#7cffb2" : (state.lastRoundCls === "close" ? "#ffe082" : "#ff8f8f");
      drawRoundedRect(ctx, -stW * 0.5, -19, stW, 38, 10);
      ctx.fillStyle = "rgba(18, 13, 10, 0.90)";
      ctx.fill();
      ctx.strokeStyle = col;
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.fillStyle = col;
      ctx.textAlign = "center";
      ctx.fillText(state.lastRoundBadge, 0, 5.5);
      ctx.restore();
    }
  }

  function drawCompactPill(cx, cy, txt, accent) {
    ctx.save();
    ctx.font = "900 15px -apple-system, BlinkMacSystemFont, sans-serif";
    var tw = Math.ceil(ctx.measureText(String(txt)).width);
    var pw = Math.max(142, Math.min(W - 96, tw + 26));
    var clampedX = Math.max(pw * 0.5 + 52, Math.min(W - pw * 0.5 - 52, cx));
    drawRoundedRect(ctx, clampedX - pw * 0.5, cy - 19, pw, 38, 19);
    ctx.fillStyle = "rgba(16, 12, 10, 0.92)";
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.fillText(String(txt), clampedX, cy + 5);
    ctx.restore();
  }

  function getDuelBladeLine(playerNum) {
    var ph = playerNum === 1 ? state.duel.p1Phase : state.duel.p2Phase;
    var osc = Math.sin(ph);
    if (state.isHorizRound) {
      var y = H * 0.5 + osc * 124;
      var tilt = Math.cos(ph * 0.5) * 8;
      return { p1: { x: 64, y: y - tilt }, p2: { x: W - 64, y: y + tilt } };
    }
    var shift = osc * 134;
    var slant = (playerNum === 1 ? 1 : -1) * (Math.abs(state.roundSlant || 10));
    return { p1: { x: W * 0.5 + shift - slant, y: 64 }, p2: { x: W * 0.5 + shift + slant, y: H - 64 } };
  }

  function drawDuelLine(p1, p2, col, glow, isCompare, playerNum) {
    if (!p1 || !p2) return;
    ctx.save();
    drawRoundedRect(ctx, 16, 16, W - 32, H - 32, 24);
    ctx.clip();
    // Refined culinary chef guide line (no glaring neon laser beams!)
    ctx.strokeStyle = glow;
    ctx.lineWidth = isCompare ? 6 : 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();

    ctx.strokeStyle = col;
    ctx.lineWidth = isCompare ? 3.2 : 2.6;
    if (!isCompare) ctx.setLineDash([10, 7]);
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();
    ctx.setLineDash([]);

    // Full forged-steel chef knife matching solo drawBladeLine craftsmanship!
    if (!isCompare && (playerNum === 1 || playerNum === 2)) {
      var dx = p2.x - p1.x;
      var dy = p2.y - p1.y;
      var ang = Math.atan2(dy, dx);
      var anchor = playerNum === 2 ? p1 : p2;
      var rot = playerNum === 2 ? ang : (ang + Math.PI);
      var handleCol = playerNum === 1 ? '#7f1d1d' : '#1e3a5f';
      var bolsterCol = playerNum === 1 ? '#e8c072' : '#cbd5e1';
      ctx.save();
      ctx.translate(anchor.x, anchor.y);
      ctx.rotate(rot);
      // Cast drop shadow
      ctx.fillStyle = 'rgba(0,0,0,0.38)';
      ctx.beginPath();
      ctx.moveTo(-30, -3); ctx.lineTo(44, -4); ctx.lineTo(62, 4); ctx.lineTo(42, 12); ctx.lineTo(-30, 11);
      ctx.closePath(); ctx.fill();
      // Tapered forged steel blade
      ctx.beginPath();
      ctx.moveTo(0, -10);
      ctx.lineTo(40, -8.5);
      ctx.quadraticCurveTo(54, -5.5, 62, 0);
      ctx.quadraticCurveTo(52, 7.5, 38, 8.5);
      ctx.lineTo(0, 10);
      ctx.closePath();
      ctx.fillStyle = getBladeSteelGrad(getBladeObj());
      ctx.fill();
      ctx.strokeStyle = '#1d1612';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      // Honed specular edge
      ctx.beginPath(); ctx.moveTo(3, 6.5); ctx.quadraticCurveTo(38, 6.5, 57, 0.5);
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.stroke();
      // Satin bolster + lacquered wood handle + brass rivets
      ctx.fillStyle = bolsterCol;
      drawRoundedRect(ctx, -5, -9, 7, 18, 2); ctx.fill();
      ctx.fillStyle = handleCol;
      drawRoundedRect(ctx, -33, -7.5, 29, 15, 5); ctx.fill();
      ctx.strokeStyle = bolsterCol; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = bolsterCol;
      ctx.beginPath(); ctx.arc(-24, 0, 2, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(-14, 0, 2, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  function setDuelMirroredAlert(txt, isUrgent) {
    var key = (txt || '') + '|' + (isUrgent ? '1' : '0');
    if (state.duel.lastAlertStr === key) return;
    state.duel.lastAlertStr = key;
    var show = !!txt;
    if (elDuelP1Alert) {
      elDuelP1Alert.textContent = txt || '';
      elDuelP1Alert.className = 'duel-alert-strip' + (isUrgent ? ' is-urgent' : '') + (show ? '' : ' hidden');
    }
    if (elDuelP2Alert) {
      elDuelP2Alert.textContent = txt || '';
      elDuelP2Alert.className = 'duel-alert-strip' + (isUrgent ? ' is-urgent' : '') + (show ? '' : ' hidden');
    }
  }

  function renderFrame(dt) {
    // Self-heal WebView canvas layout on every frame (fixes mobile feed -> full-screen blank board!)
    if (canvasWrap && (canvasWrap.clientWidth !== viewTransform.cssW || canvasWrap.clientHeight !== viewTransform.cssH || canvas.width < 16)) {
      syncCanvasSize();
    }
    if (canvas.width < 16 || canvas.height < 16) return;

    var overlayPaused = isOverlayOpen();
    if (overlayPaused && dt > 0) return;

    if (state.hitStop > 0) {
      state.hitStop -= dt;
      return;
    }

    var effDt = dt;
    if (state.slowMoTime > 0) {
      state.slowMoTime = Math.max(0, state.slowMoTime - dt);
      effDt = dt * 0.35;
    }

    var scaleDt = effDt * 60;

    if (state.runMode === 'duel_face' && state.phase === 'aim' && !overlayPaused) {
      if (state.duel.countdown > 0) {
        state.duel.countdown = Math.max(0, state.duel.countdown - effDt);
        var stepN = Math.max(1, Math.min(3, Math.ceil(state.duel.countdown / 0.26)));
        setDuelMirroredAlert(L.duel.readyCountdown(stepN), false);
        if (state.duel.countdown <= 0) {
          setDuelMirroredAlert(L.duel.faceGoHint, false);
        }
      } else {
        if (!state.duel.p1Cut) state.duel.p1Phase += effDt * state.duel.p1Speed;
        if (!state.duel.p2Cut) state.duel.p2Phase += effDt * state.duel.p2Speed;
        if (state.dishRotSpeed !== 0 && !state.duel.p1Cut && !state.duel.p2Cut) {
          state.dishRot += effDt * state.dishRotSpeed;
          state.currentPoly = buildItemPoly(getCurrentItemId(), state.dishRot);
        }
        if ((state.duel.p1Cut && !state.duel.p2Cut) || (!state.duel.p1Cut && state.duel.p2Cut)) {
          state.duel.stallTimer = Math.max(0, state.duel.stallTimer - effDt);
          var whoWaits = state.duel.p1Cut ? L.duel.p2Name : L.duel.p1Name;
          var surgePrefix = state.duel.surgeTarget ? (L.duel.surgeTag + ' · ') : '';
          setDuelMirroredAlert(surgePrefix + whoWaits + ' ' + L.duel.shotClockFmt(state.duel.stallTimer), state.duel.stallTimer <= 1.2);
          if (state.duel.stallTimer <= 0) {
            duelFaceTriggerCut(state.duel.p1Cut ? 2 : 1, true);
          }
        }
      }
      state.slashFlash = Math.max(0, state.slashFlash - effDt * 3.8);
      state.goldFlash = Math.max(0, state.goldFlash - dt * 2.4);
      state.shakeTime = Math.max(0, state.shakeTime - dt);
    } else if (state.phase === 'aim' && !overlayPaused) {
      if (!isClocheLocked()) {
        state.bladePhase += effDt * state.bladeSpeed;
      }
      if (state.dishRotSpeed !== 0) {
        state.dishRot += effDt * state.dishRotSpeed;
        state.currentPoly = buildItemPoly(getCurrentItemId(), state.dishRot);
      }
      if (state.isBlindRound) {
        state.blindElapsed += effDt;
        var rem = Math.max(0, 1.48 - state.blindElapsed);
        if (state.blindElapsed >= 0.5 && state.lastBlindTickStep < 1) {
          state.lastBlindTickStep = 1;
          SFX.playBlindTick(false);
        } else if (state.blindElapsed >= 1.0 && state.lastBlindTickStep < 2) {
          state.lastBlindTickStep = 2;
          SFX.playBlindTick(false);
        } else if (state.blindElapsed >= 1.48 && state.lastBlindTickStep < 3) {
          state.lastBlindTickStep = 3;
          SFX.playBlindTick(true);
        }
        var bTxt = rem > 0 ? (L.blindRevealPrefix + rem.toFixed(1) + 's' + (L.blindWaitSuffix || '')) : L.blindHiddenText;
        if (bTxt !== state.lastBlindBannerTxt) {
          state.lastBlindBannerTxt = bTxt;
          elBlindBanner.textContent = bTxt;
        }
      }
    } else if (state.phase === 'sliced' && !overlayPaused) {
      if (!state.hitStopPending) {
        state.sepAnim = Math.min(1, state.sepAnim + effDt * 4.6);
        state.slashSweepAnim = Math.max(0, state.slashSweepAnim - effDt * 7.8);
        state.slashFlash = Math.max(0, state.slashFlash - effDt * 3.4);
        state.goldFlash = Math.max(0, state.goldFlash - dt * 2.4);
        if (state.clocheOpenAnim > 0) {
          state.clocheOpenAnim = Math.max(0, state.clocheOpenAnim - dt * 3.2);
        }
        state.shakeTime = Math.max(0, state.shakeTime - dt);
        if (Math.abs(state.targetYou - state.displayYou) < 0.005) {
          state.displayYou = state.targetYou;
        } else {
          state.displayYou += (state.targetYou - state.displayYou) * Math.min(1, effDt * 12);
        }
      }
      if (!(state.runMode === 'duel_relay' && state.duel.relayStage === 1) && state.runMode !== 'duel_face') {
        var yStr = state.displayYou.toFixed(2) + "%";
        if (yStr !== state.lastRenderedMeter) {
          state.lastRenderedMeter = yStr;
          var tStr = (100 - state.displayYou).toFixed(2) + "%";
          elYouReadout.textContent = (state.runMode === 'duel_relay' ? L.duel.p2Name : L.youLabel) + " " + yStr;
          elThemReadout.textContent = (state.runMode === 'duel_relay' ? L.ui.rivalLabel : getTargetObj().short) + " " + tStr;
          elMeterFill.style.width = yStr;
        }
      }
    }

    for (var i = 0; i < state.particles.length; i++) {
      var p = state.particles[i];
      if (!p.settled) {
        p.x += p.vx * scaleDt;
        p.y += p.vy * scaleDt;
        p.vx *= Math.pow(0.96, scaleDt);
        p.vy += 0.22 * scaleDt;
        p.rot += p.vrot * scaleDt;
        p.life -= effDt * 1.35;
        if (p.life <= 0.36 && p.x > 36 && p.x < W - 36 && p.y > 36 && p.y < H - 36) {
          p.settled = true;
          p.vx = 0; p.vy = 0; p.vrot = 0;
          p.life = 0.58;
        }
      } else {
        p.life -= effDt * 0.14;
      }
    }

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    drawCounterBackdrop();
    ctx.save();
    ctx.translate(viewTransform.ox, viewTransform.oy);
    ctx.scale(viewTransform.scale, viewTransform.scale);

    if (state.shakeTime > 0) {
      var amp = state.shakeTime * 34;
      ctx.translate((Math.random() - 0.5) * amp, (Math.random() - 0.5) * amp);
    }

    drawBoard();

    if (state.runMode === 'duel_face') {
      if (state.phase === 'aim') {
        drawClippedFoodHalf(state.currentPoly, 0, 0, null, null, 1);
        // Hide first mover's geometric line until BOTH cut (kills second-mover ruler exploit!)
        if (!state.duel.p1Cut) {
          var l1 = getDuelBladeLine(1);
          drawDuelLine(l1.p1, l1.p2, '#e86858', state.duel.surgeTarget === 1 ? 'rgba(246,213,139,0.52)' : 'rgba(180,56,48,0.28)', false, 1);
        } else {
          drawCompactPill(150, H - 78, L.duel.p1Name + ' · ' + L.duel.sealedOnBoard, '#e89880');
        }
        if (!state.duel.p2Cut) {
          var l2 = getDuelBladeLine(2);
          drawDuelLine(l2.p1, l2.p2, '#78b4e8', state.duel.surgeTarget === 2 ? 'rgba(246,213,139,0.52)' : 'rgba(44,95,138,0.28)', false, 2);
        } else {
          ctx.save();
          ctx.translate(W - 150, 78);
          ctx.rotate(Math.PI);
          ctx.translate(-(W - 150), -78);
          drawCompactPill(W - 150, 78, L.duel.p2Name + ' · ' + L.duel.sealedOnBoard, '#8cc4f0');
          ctx.restore();
        }
      } else {
        // Keep dish intact in place so BOTH Red & Blue cut lines align to the exact pixel!
        drawClippedFoodHalf(state.currentPoly, 0, 0, null, null, 1);
        if (state.idealP1 && state.idealP2) {
          ctx.save();
          drawRoundedRect(ctx, 16, 16, W - 32, H - 32, 24);
          ctx.clip();
          ctx.strokeStyle = 'rgba(116, 255, 176, 0.78)';
          ctx.lineWidth = 2.4;
          ctx.setLineDash([7, 7]);
          ctx.beginPath(); ctx.moveTo(state.idealP1.x, state.idealP1.y); ctx.lineTo(state.idealP2.x, state.idealP2.y); ctx.stroke();
          ctx.setLineDash([]);
          ctx.restore();
        }
        if (state.duel.p1Cut && !state.duel.p1Cut.timedOut) {
          drawDuelLine(state.duel.p1Cut.p1, state.duel.p1Cut.p2, '#f87171', 'rgba(220,56,48,0.36)', true, 1);
        }
        if (state.duel.p2Cut && !state.duel.p2Cut.timedOut) {
          drawDuelLine(state.duel.p2Cut.p1, state.duel.p2Cut.p2, '#60a5fa', 'rgba(44,120,210,0.36)', true, 2);
        }
        if (state.duel.p1Cut) {
          var p1Lbl = state.duel.p1Cut.timedOut
            ? (L.duel.p1Name + ' ' + L.duel.timeoutForfeit)
            : (L.duel.p1Name + ' ' + state.duel.p1Cut.youPct.toFixed(2) + '% (±' + state.duel.p1Cut.errPct.toFixed(2) + '%)');
          drawCompactPill(W * 0.5, H - 78, p1Lbl, '#e89880');
        }
        if (state.duel.p2Cut) {
          var p2Lbl = state.duel.p2Cut.timedOut
            ? (L.duel.p2Name + ' ' + L.duel.timeoutForfeit)
            : (L.duel.p2Name + ' ' + state.duel.p2Cut.youPct.toFixed(2) + '% (±' + state.duel.p2Cut.errPct.toFixed(2) + '%)');
          ctx.save();
          ctx.translate(W * 0.5, 78);
          ctx.rotate(Math.PI);
          ctx.translate(-W * 0.5, -78);
          drawCompactPill(W * 0.5, 78, p2Lbl, '#8cc4f0');
          ctx.restore();
        }
      }
      if (state.slashFlash > 0 && state.cutP1 && state.cutP2) {
        ctx.save();
        drawRoundedRect(ctx, 16, 16, W - 32, H - 32, 24);
        ctx.clip();
        ctx.globalAlpha = Math.max(0, Math.min(1, state.slashFlash));
        ctx.beginPath(); ctx.moveTo(state.cutP1.x, state.cutP1.y); ctx.lineTo(state.cutP2.x, state.cutP2.y);
        ctx.strokeStyle = '#fffce8'; ctx.lineWidth = 12 * state.slashFlash; ctx.lineCap = 'round'; ctx.stroke();
        ctx.restore();
      }
      if (state.goldFlash > 0.02) {
        ctx.save();
        drawRoundedRect(ctx, 16, 16, W - 32, H - 32, 24);
        ctx.strokeStyle = "rgba(246, 213, 139, " + (state.goldFlash * 0.9).toFixed(2) + ")";
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.restore();
      }
      drawParticles();
      ctx.restore();
      if (state.hitStopPending) { state.hitStopPending = false; state.hitStop = 0.036; }
      return;
    }

    if (state.phase === 'aim') {
      var clocheDrop = 0;
      if (state.isBlindRound && state.blindElapsed > 1.05) {
        clocheDrop = Math.min(1, (state.blindElapsed - 1.05) / 0.42);
      }
      if (clocheDrop < 0.96) {
        drawClippedFoodHalf(state.currentPoly, 0, 0, null, null, 1);
      }
      if (clocheDrop > 0.01) {
        drawSilverCloche(clocheDrop, 0);
      }

      if (!isClocheLocked()) {
        if (state.mode === 'tap') {
          var line = getAutoBladeLine();
          drawBladeLine(line.p1, line.p2, true);
        } else if (state.dragStart && state.dragEnd) {
          drawBladeLine(state.dragStart, state.dragEnd, false);
        }
      }
    } else {
      // True smooth harmonic damped spring + micro cut-impact squash!
      var sepT = Math.min(1, state.sepAnim);
      var damp = 1 - Math.exp(-8.5 * sepT) * Math.cos(9.8 * sepT);
      var dist = damp * 24;
      var tiltA = Math.min(1.12, damp) * 0.052 * (state.cutNormal.x >= 0 ? 1 : -1);
      var tiltB = -tiltA;
      var sq = Math.exp(-14 * sepT) * 0.045;
      var sxA = 1 + sq;
      var syA = 1 - sq;

      ctx.save();
      ctx.translate(W * 0.5, H * 0.5);
      ctx.rotate(tiltA);
      ctx.scale(sxA, syA);
      ctx.translate(-W * 0.5, -H * 0.5);
      drawClippedFoodHalf(
        state.currentPoly,
        state.cutNormal.x * dist,
        state.cutNormal.y * dist,
        state.cutP1,
        state.cutP2,
        state.sideASign
      );
      ctx.restore();

      ctx.save();
      ctx.translate(W * 0.5, H * 0.5);
      ctx.rotate(tiltB);
      ctx.scale(sxA, syA);
      ctx.translate(-W * 0.5, -H * 0.5);
      drawClippedFoodHalf(
        state.currentPoly,
        -state.cutNormal.x * dist,
        -state.cutNormal.y * dist,
        state.cutP1,
        state.cutP2,
        -state.sideASign
      );
      ctx.restore();

      if (state.clocheOpenAnim > 0.02) {
        drawSilverCloche(1, 1 - state.clocheOpenAnim);
      }

      if (state.idealP1 && state.idealP2 && state.sepAnim > 0.24 && !(state.runMode === 'duel_relay' && state.duel.relayStage === 1)) {
        ctx.save();
        drawRoundedRect(ctx, 16, 16, W - 32, H - 32, 24);
        ctx.clip();
        ctx.strokeStyle = 'rgba(116, 255, 176, 0.28)';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(state.idealP1.x, state.idealP1.y);
        ctx.lineTo(state.idealP2.x, state.idealP2.y);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(130, 255, 184, 0.92)';
        ctx.lineWidth = 2.5;
        ctx.setLineDash([7, 7]);
        ctx.beginPath();
        ctx.moveTo(state.idealP1.x, state.idealP1.y);
        ctx.lineTo(state.idealP2.x, state.idealP2.y);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = 'rgba(14, 38, 24, 0.94)';
        var lx = Math.max(60, Math.min(W - 60, state.idealP1.x));
        var ly = Math.max(26, Math.min(H - 86, state.idealP1.y - 12));
        if (Math.abs(state.idealP2.x - state.idealP1.x) > Math.abs(state.idealP2.y - state.idealP1.y)) {
          lx = W - 64;
          ly = Math.max(26, Math.min(H - 86, state.idealP2.y - 11));
        } else {
          ly = 24;
        }
        drawRoundedRect(ctx, lx - 36, ly, 72, 22, 6);
        ctx.fill();
        ctx.fillStyle = '#82ffb8';
        ctx.font = '800 12px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('50.00%', lx, ly + 15);
        ctx.restore();
      }

      // 130ms animated chef knife lunge & metallic smear across the cut line!
      if (state.slashSweepAnim > 0.02 && state.cutP1 && state.cutP2) {
        var swProg = 1 - state.slashSweepAnim;
        var swX = state.cutP1.x + (state.cutP2.x - state.cutP1.x) * swProg;
        var swY = state.cutP1.y + (state.cutP2.y - state.cutP1.y) * swProg;
        var swAng = Math.atan2(state.cutP2.y - state.cutP1.y, state.cutP2.x - state.cutP1.x);
        ctx.save();
        drawRoundedRect(ctx, 16, 16, W - 32, H - 32, 24);
        ctx.clip();
        ctx.globalAlpha = Math.min(1, state.slashSweepAnim * 1.4);
        ctx.translate(swX, swY);
        ctx.rotate(swAng);
        ctx.fillStyle = getBladeSteelGrad(getBladeObj());
        ctx.beginPath();
        ctx.moveTo(-64, -8); ctx.lineTo(18, -4); ctx.lineTo(36, 0); ctx.lineTo(18, 6); ctx.lineTo(-64, 8);
        ctx.closePath(); ctx.fill();
        ctx.restore();
      }

      if (state.slashFlash > 0 && state.cutP1 && state.cutP2) {
        var blFlash = getBladeObj();
        ctx.save();
        drawRoundedRect(ctx, 16, 16, W - 32, H - 32, 24);
        ctx.clip();
        ctx.globalAlpha = Math.max(0, Math.min(1, state.slashFlash));
        ctx.beginPath();
        ctx.moveTo(state.cutP1.x, state.cutP1.y);
        ctx.lineTo(state.cutP2.x, state.cutP2.y);
        ctx.strokeStyle = blFlash.flash || '#fffce8';
        ctx.lineWidth = 14 * state.slashFlash;
        ctx.lineCap = 'round';
        ctx.stroke();
        ctx.restore();
      }

      if (state.goldFlash > 0.02) {
        ctx.save();
        drawRoundedRect(ctx, 16, 16, W - 32, H - 32, 24);
        ctx.strokeStyle = "rgba(255, 224, 102, " + (state.goldFlash * 0.9).toFixed(2) + ")";
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.restore();
      }

      if (state.sepAnim > 0.22 && !(state.runMode === 'duel_relay' && state.duel.relayStage === 1)) {
        drawCornerPills();
      }
    }

    drawParticles();
    ctx.restore();

    if (state.hitStopPending) {
      state.hitStopPending = false;
      state.hitStop = 0.036;
    }
  }

  function drawSideBadge(x, y, label, pct, accent) {
    var bx = Math.max(78, Math.min(W - 78, x));
    var by = Math.max(66, Math.min(H - 66, y));
    ctx.save();
    drawRoundedRect(ctx, bx - 54, by - 31, 108, 60, 14);
    ctx.fillStyle = "rgba(18, 13, 10, 0.88)";
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.textAlign = "center";
    ctx.fillStyle = accent;
    ctx.font = "800 14px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillText(label, bx, by - 9);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 21px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillText(pct, bx, by + 18);
    ctx.restore();
  }

  function getClientPoint(ev) {
    if (ev && ev.changedTouches && ev.changedTouches.length > 0) {
      return { x: ev.changedTouches[0].clientX, y: ev.changedTouches[0].clientY, id: ev.changedTouches[0].identifier };
    }
    if (ev && ev.touches && ev.touches.length > 0) {
      return { x: ev.touches[0].clientX, y: ev.touches[0].clientY, id: ev.touches[0].identifier };
    }
    return { x: ev.clientX, y: ev.clientY, id: typeof ev.pointerId === "number" ? ev.pointerId : 0 };
  }

  function getCanvasPointFromClient(cx, cy) {
    var rect = canvas.getBoundingClientRect();
    if (!rect || rect.width <= 0 || rect.height <= 0 || viewTransform.scale <= 0) return null;
    var px = (cx - rect.left) * (canvas.width / rect.width);
    var py = (cy - rect.top) * (canvas.height / rect.height);
    var lx = (px - viewTransform.ox) / viewTransform.scale;
    var ly = (py - viewTransform.oy) / viewTransform.scale;
    if (!isFinite(lx) || !isFinite(ly)) return null;
    return {
      x: Math.max(12, Math.min(W - 12, lx)),
      y: Math.max(12, Math.min(H - 12, ly))
    };
  }

  var lastTouchMs = 0;
  function handleBoardDown(ev) {
    if (isModalOpen()) return;
    if (ev && (ev.pointerType === 'mouse' || ev.type === 'mousedown') && typeof ev.button === 'number' && ev.button !== 0) return;
    if (ev && ev.type === 'touchstart') lastTouchMs = performance.now();
    if (ev && ev.type === 'mousedown' && performance.now() - lastTouchMs < 500) return;
    if (ev && typeof ev.preventDefault === 'function') ev.preventDefault();
    SFX.unlock();
    if (state.phase === 'receipt') return;
    if (state.runMode === 'duel_face') {
      if (state.phase === 'sliced') {
        if (performance.now() - state.slicedAt < 420) return;
        advanceRound();
        return;
      }
      var dcp = getClientPoint(ev);
      var dpt = getCanvasPointFromClient(dcp.x, dcp.y);
      if (dpt) duelFaceTriggerCut(dpt.y < H * 0.5 ? 2 : 1, false);
      return;
    }
    if (state.phase === 'sliced') {
      if (performance.now() - state.slicedAt < 420) return;
      advanceRound();
      return;
    }
    if (isClocheLocked()) {
      showToast(L.blindEarlyToast);
      SFX.playUiTick();
      return;
    }
    if (state.mode === 'tap') {
      var line = getAutoBladeLine();
      executeSlice(line.p1, line.p2);
    } else {
      if (state.activePointerId !== null) return;
      var cp = getClientPoint(ev);
      var pt = getCanvasPointFromClient(cp.x, cp.y);
      if (!pt) return;
      state.activePointerId = cp.id;
      state.dragStart = pt;
      state.dragEnd = pt;
      if (typeof ev.pointerId === 'number' && boardTarget && typeof boardTarget.setPointerCapture === 'function') {
        try { boardTarget.setPointerCapture(ev.pointerId); } catch (e) {}
      }
    }
  }

  function handleBoardMove(ev) {
    if (state.mode !== 'drag' || state.phase !== 'aim' || isModalOpen()) return;
    if (state.activePointerId === null) return;
    var cp = getClientPoint(ev);
    if (cp.id !== state.activePointerId) return;
    if (ev && typeof ev.preventDefault === 'function') ev.preventDefault();
    var pt = getCanvasPointFromClient(cp.x, cp.y);
    if (pt) state.dragEnd = pt;
  }

  function finishDrag(ev, cancelled) {
    if (state.activePointerId === null) return;
    if (ev) {
      var cp = getClientPoint(ev);
      if (cp.id !== state.activePointerId) return;
    }
    var pid = state.activePointerId;
    var startPt = state.dragStart;
    var endPt = state.dragEnd;
    state.activePointerId = null;
    state.dragStart = null;
    state.dragEnd = null;
    if (typeof pid === 'number' && boardTarget && typeof boardTarget.releasePointerCapture === 'function') {
      try { boardTarget.releasePointerCapture(pid); } catch (e) {}
    }
    if (cancelled || isModalOpen() || state.mode !== 'drag' || state.phase !== 'aim' || !startPt || !endPt) return;
    if (isClocheLocked()) {
      showToast(L.blindEarlyToast);
      SFX.playUiTick();
      return;
    }
    var dx = endPt.x - startPt.x;
    var dy = endPt.y - startPt.y;
    var len = Math.sqrt(dx * dx + dy * dy);
    if (!isFinite(len) || len < 32) {
      triggerWhiff();
      return;
    }
    if (state.isHorizRound && Math.abs(dy) > Math.abs(dx) * 1.15) {
      SFX.playWhiff();
      showToast(L.ui.horizDragToast);
      return;
    }
    state.runUsedDrag = true;
    var ux = dx / len;
    var uy = dy / len;
    executeSlice(
      { x: startPt.x - ux * 600, y: startPt.y - uy * 600 },
      { x: endPt.x + ux * 600, y: endPt.y + uy * 600 }
    );
  }

  function resetRunState() {
    state.reportSettled = false;
    state.settledReceipt = null;
    state.runSurgicalCuts = 0;
    state.runCrownCuts = 0;
    state.runBlindMasters = 0;
    state.runUsedDrag = false;
    state.roundsLog = [];
    elReceipt.classList.add('hidden');
    if (elAtelierModal) elAtelierModal.classList.add('hidden');
    if (elDuelModal) elDuelModal.classList.add('hidden');
    if (elRelayHandoffOverlay) elRelayHandoffOverlay.classList.add('hidden');
    if (elShareTextBox) elShareTextBox.classList.add('hidden');
  }

  function makeDuelDeck() {
    var pool = THEME_POOLS[state.theme] || THEME_POOLS.bakery;
    var regs = shuffleCopy(pool.regular);
    var hTraps = shuffleCopy(pool.hTrap);
    var d1 = regs[0];
    var d2 = regs[1] === d1 ? regs[2] : regs[1];
    var d3 = hTraps[0] || regs[2];
    if (d3 === d1 || d3 === d2) d3 = regs[3] || regs[2];
    return [d1, d2, d3];
  }

  function syncDuelFaceHud() {
    if (!elDuelP1Dots || !elDuelP2Dots) return;
    elDuelP1Name.textContent = L.duel.p1Name;
    elDuelP2Name.textContent = L.duel.p2Name;
    elDuelP1Dots.textContent = (state.duel.p1Wins >= 1 ? '● ' : '○ ') + (state.duel.p1Wins >= 2 ? '●' : '○');
    elDuelP2Dots.textContent = (state.duel.p2Wins >= 1 ? '● ' : '○ ') + (state.duel.p2Wins >= 2 ? '●' : '○');
    if (elDuelExitTopBtn) elDuelExitTopBtn.textContent = L.ui.exitShort;
    if (elDuelExitBotBtn) elDuelExitBotBtn.textContent = L.ui.exitShort;

    if (state.phase === 'aim') {
      elDuelP1SliceBtn.textContent = state.duel.p1Cut ? L.duel.lockedTag : L.duel.cutBtnP1;
      elDuelP2SliceBtn.textContent = state.duel.p2Cut ? L.duel.lockedTag : L.duel.cutBtnP2;
      elDuelP1SliceBtn.className = 'duel-slice-btn is-p1' + (state.duel.p1Cut ? ' is-locked' : '') + (state.duel.surgeTarget === 1 ? ' is-surged' : '');
      elDuelP2SliceBtn.className = 'duel-slice-btn is-p2' + (state.duel.p2Cut ? ' is-locked' : '') + (state.duel.surgeTarget === 2 ? ' is-surged' : '');
      // Hide exact first-mover error% until BOTH players cut (fair competitive blind!)
      elDuelP1Stat.textContent = state.duel.p1Cut ? L.duel.sealedOnBoard : (state.duel.surgeTarget === 1 ? '+35%!' : L.waitBadge);
      elDuelP2Stat.textContent = state.duel.p2Cut ? L.duel.sealedOnBoard : (state.duel.surgeTarget === 2 ? '+35%!' : L.waitBadge);
    } else if (state.phase === 'sliced') {
      elDuelP1Stat.textContent = state.duel.p1Cut
        ? (state.duel.p1Cut.timedOut ? L.duel.timeoutForfeit : (state.duel.p1Cut.youPct.toFixed(2) + '% (±' + state.duel.p1Cut.errPct.toFixed(2) + '%)'))
        : '--';
      elDuelP2Stat.textContent = state.duel.p2Cut
        ? (state.duel.p2Cut.timedOut ? L.duel.timeoutForfeit : (state.duel.p2Cut.youPct.toFixed(2) + '% (±' + state.duel.p2Cut.errPct.toFixed(2) + '%)'))
        : '--';
      var w = state.duel.roundWinner;
      var nextTail = isCurrentRunComplete() ? L.duel.showIouBtn : L.duel.nextRoundBtn;
      elDuelP1SliceBtn.textContent = (w === 1 ? L.duel.roundBtnWin : (w === 2 ? L.duel.roundBtnLose : L.duel.roundBtnTie)) + ' · ' + nextTail;
      elDuelP2SliceBtn.textContent = (w === 2 ? L.duel.roundBtnWin : (w === 1 ? L.duel.roundBtnLose : L.duel.roundBtnTie)) + ' · ' + nextTail;
      elDuelP1SliceBtn.className = 'duel-slice-btn is-p1' + (w === 1 ? ' is-surged' : ' is-locked');
      elDuelP2SliceBtn.className = 'duel-slice-btn is-p2' + (w === 2 ? ' is-surged' : ' is-locked');
    }
  }

  function evaluateCutLine(poly, p1, p2) {
    var totalArea = polygonArea(poly);
    if (totalArea < 10) return null;
    var polyPos = clipPolygonHalfPlane(poly, p1, p2, 1);
    var polyNeg = clipPolygonHalfPlane(poly, p1, p2, -1);
    var areaPos = polygonArea(polyPos);
    var areaNeg = polygonArea(polyNeg);
    if (areaPos < totalArea * 0.01 || areaNeg < totalArea * 0.01) {
      return { p1: p1, p2: p2, youPct: 0, errPct: 50, accuracy: 0, sideASign: 1 };
    }
    var anchorPos = findInteriorAnchor(polyPos);
    var anchorNeg = findInteriorAnchor(polyNeg);
    var isHorizontal = Math.abs(p2.x - p1.x) > Math.abs(p2.y - p1.y);
    var swap = isHorizontal ? (anchorPos.y > anchorNeg.y) : (anchorPos.x > anchorNeg.x);
    var areaA = swap ? areaNeg : areaPos;
    var areaB = swap ? areaPos : areaNeg;
    var youPct = (areaA / (areaA + areaB)) * 100;
    var errPct = Math.abs(youPct - 50);
    var accuracy = Math.max(0, 100 - errPct * 2);
    return { p1: { x: p1.x, y: p1.y }, p2: { x: p2.x, y: p2.y }, youPct: youPct, errPct: errPct, accuracy: accuracy, sideASign: swap ? -1 : 1 };
  }

  function duelFaceTriggerCut(playerNum, isTimeoutForfeit) {
    if (state.runMode !== 'duel_face' || isModalOpen()) return;
    if (state.phase === 'sliced' && !isTimeoutForfeit) {
      if (performance.now() - state.slicedAt >= 420) advanceRound();
      return;
    }
    if (state.phase !== 'aim') return;
    if (!isTimeoutForfeit && state.duel.countdown > 0) return;
    if (playerNum === 1 && state.duel.p1Cut) return;
    if (playerNum === 2 && state.duel.p2Cut) return;

    var ln = getDuelBladeLine(playerNum);
    var res = isTimeoutForfeit
      ? { p1: ln.p1, p2: ln.p2, youPct: 0, errPct: 50, accuracy: 0, sideASign: 1, timedOut: true }
      : evaluateCutLine(state.currentPoly, ln.p1, ln.p2);
    if (!res) return;

    if (playerNum === 1) state.duel.p1Cut = res;
    else state.duel.p2Cut = res;

    var bladeObj = getBladeObj();
    if (res.timedOut) {
      SFX.playWhiff();
    } else {
      SFX.playSlice(state.theme, state.round, bladeObj.pitchMul * (playerNum === 2 ? 1.08 : 0.96));
    }
    B.haptic(res.errPct <= 2.5 ? 'heavy' : 'medium');

    // First-mover sealed juice (zero position leak!) + surgical surge (+35% rival speed when <= 2.5%!) + visible 2.8s shot-clock
    var otherDone = playerNum === 1 ? !!state.duel.p2Cut : !!state.duel.p1Cut;
    if (!otherDone) {
      state.duel.stallTimer = 2.8;
      state.cutP1 = null;
      state.cutP2 = null;
      state.slashFlash = 0;
      state.shakeTime = 0.12;
      // Burst neutral seal spark along the player's own board edge (never along hidden cut coordinates!)
      var sealY = playerNum === 1 ? H - 78 : 78;
      spawnParticles({ x: W * 0.34, y: sealY }, { x: W * 0.66, y: sealY }, res.errPct <= 2.5);
      if (res.errPct <= 2.5) {
        if (playerNum === 1) { state.duel.p2Speed *= 1.35; state.duel.surgeTarget = 2; }
        else { state.duel.p1Speed *= 1.35; state.duel.surgeTarget = 1; }
        state.goldFlash = 0.85;
      }
      var whoWaits = playerNum === 1 ? L.duel.p2Name : L.duel.p1Name;
      var sfxTag = state.duel.surgeTarget ? (L.duel.surgeTag + ' · ') : '';
      setDuelMirroredAlert(sfxTag + whoWaits + ' ' + L.duel.shotClockFmt(state.duel.stallTimer), false);
      syncDuelFaceHud();
      return;
    }

    // Both players cut -> resolve round!
    var c1 = state.duel.p1Cut;
    var c2 = state.duel.p2Cut;
    var winner = 0;
    if (c1.errPct + 0.005 < c2.errPct) { winner = 1; state.duel.p1Wins += 1; }
    else if (c2.errPct + 0.005 < c1.errPct) { winner = 2; state.duel.p2Wins += 1; }
    state.duel.roundWinner = winner;

    var winCut = winner === 2 ? c2 : c1;
    var segDx = winCut.p2.x - winCut.p1.x;
    var segDy = winCut.p2.y - winCut.p1.y;
    var slen = Math.sqrt(segDx * segDx + segDy * segDy) || 1;
    state.cutP1 = winCut.p1;
    state.cutP2 = winCut.p2;
    state.cutNormal = { x: -segDy / slen, y: segDx / slen };
    state.sideASign = winCut.sideASign || 1;
    var ideal = computeIdeal50Line(state.currentPoly, winCut.p1, winCut.p2);
    state.idealP1 = ideal ? ideal.p1 : null;
    state.idealP2 = ideal ? ideal.p2 : null;

    state.phase = 'sliced';
    state.roundSliced = true;
    state.slicedAt = performance.now();
    state.sepAnim = 0;
    state.slashFlash = 1.0;
    state.hitStopPending = true;
    state.hitStop = 0;
    state.shakeTime = 0.18;
    state.goldFlash = Math.min(c1.errPct, c2.errPct) <= 1.2 ? 1.0 : 0.45;
    spawnParticles(winCut.p1, winCut.p2, Math.min(c1.errPct, c2.errPct) <= 2.0);
    SFX.playVerdict(Math.min(c1.errPct, c2.errPct) <= 2.4 ? 'perfect' : 'close', Math.min(c1.errPct, c2.errPct) <= 1.0);

    var itemId = getCurrentItemId();
    state.duel.history.push({
      itemId: itemId,
      itemName: getItemTitle(itemId),
      shortName: getItemShortTitle(itemId),
      basePoly: state.currentPoly,
      p1Cut: c1,
      p2Cut: c2,
      winner: winner,
      idealP1: state.idealP1,
      idealP2: state.idealP2
    });

    var winMsg = winner === 0
      ? L.duel.roundTieText
      : L.duel.roundWinFmt(winner === 1 ? L.duel.p1Name : L.duel.p2Name, Math.abs(c1.errPct - c2.errPct));
    setDuelMirroredAlert(winMsg, false);
    syncDuelFaceHud();
  }

  function renderDuelSetupModal() {
    if (!elDuelModal) return;
    if (elDuelModalTitle) elDuelModalTitle.textContent = L.duel.modalTitle;
    if (elDuelModalSub) elDuelModalSub.textContent = L.duel.modalSub;
    if (elPickDuelFaceTitle) elPickDuelFaceTitle.textContent = L.duel.modeFaceTitle;
    if (elPickDuelFaceDesc) elPickDuelFaceDesc.textContent = L.duel.modeFaceDesc;
    if (elPickDuelRelayTitle) elPickDuelRelayTitle.textContent = L.duel.modeRelayTitle;
    if (elPickDuelRelayDesc) elPickDuelRelayDesc.textContent = L.duel.modeRelayDesc;
    if (elPickDuelFaceBtn) elPickDuelFaceBtn.classList.toggle('is-active', state.duel.kind === 'face');
    if (elPickDuelRelayBtn) elPickDuelRelayBtn.classList.toggle('is-active', state.duel.kind === 'relay');
    if (elDuelWagerLabel) elDuelWagerLabel.textContent = L.duel.wagerLabel;
    if (elDuelStartBtn) elDuelStartBtn.textContent = L.duel.startBtn;
    if (elDuelWagerRow && L.duel.wagers) {
      clearEl(elDuelWagerRow);
      for (var wi = 0; wi < L.duel.wagers.length; wi++) {
        (function (idx, wg) {
          var b = mkEl('button', 'duel-wager-pill' + (state.duel.wagerIdx === idx ? ' is-active' : ''), wg.label);
          b.type = 'button';
          b.addEventListener('click', function () {
            SFX.playUiTick();
            state.duel.wagerIdx = idx;
            renderDuelSetupModal();
          });
          elDuelWagerRow.appendChild(b);
        })(wi, L.duel.wagers[wi]);
      }
    }
  }

  function openDuelModal() {
    hideToast();
    renderDuelSetupModal();
    if (elDuelModal) elDuelModal.classList.remove('hidden');
  }

  function startDuelFaceRun() {
    state.runMode = 'duel_face';
    state.duel.kind = 'face';
    state.duel.p1Wins = 0;
    state.duel.p2Wins = 0;
    state.duel.history = [];
    state.duel.deck = makeDuelDeck();
    resetRunState();
    state.runDeck = state.duel.deck.slice();
    startRound(0);
  }

  function startDuelRelayRun() {
    state.runMode = 'duel_relay';
    state.duel.kind = 'relay';
    state.duel.p1Wins = 0;
    state.duel.p2Wins = 0;
    state.duel.history = [];
    state.duel.relayStage = 1;
    state.duel.relayLockedMode = state.mode;
    state.duel.relayP1Logs = [];
    state.duel.relayP2Logs = [];
    state.duel.deck = makeDuelDeck();
    resetRunState();
    state.runDeck = state.duel.deck.slice();
    startRound(0);
  }

  function exitDuelToSolo() {
    SFX.playUiTick();
    startDailyRun(state.theme, false);
  }

  function startDailyRun(themeId, useShowcase) {
    state.runMode = 'daily';
    if (themeId) state.theme = themeId;
    resetRunState();
    dealRunDeck(state.theme, !!useShowcase);
    startRound(0);
  }

  function startRandomRun(themeId) {
    state.runMode = 'random';
    if (themeId) state.theme = themeId;
    resetRunState();
    dealRunDeck(state.theme, false);
    startRound(0);
  }

  function startDishRun(dishId) {
    var d = CAMP.DISH_MAP[dishId] || CAMP.ALL_DISHES[0];
    if (!d) return;
    state.runMode = 'dish';
    state.activeDishId = d.id;
    state.theme = d.theme;
    resetRunState();
    state.runDeck = [d.id];
    startRound(0);
    showToast(L.dishToastFmt(getItemTitle(d.id)));
  }

  function startEndlessRun() {
    state.runMode = 'endless';
    state.endlessHearts = 3;
    state.endlessCleared = 0;
    state.endlessUsed = {};
    resetRunState();
    var firstDish = pickEndlessDish(0);
    state.theme = firstDish.theme;
    state.runDeck = [firstDish.id];
    startRound(0);
    showToast(L.endlessToast);
  }

  function advanceRound() {
    SFX.playUiTick();
    if (state.runMode === 'duel_relay' && state.duel.relayStage === 1 && state.round >= 2) {
      state.duel.relayP1Logs = state.roundsLog.slice();
      if (elRelayBadge && L.duel.relayBadge) elRelayBadge.textContent = L.duel.relayBadge;
      if (elRelayHandoffTitle) elRelayHandoffTitle.textContent = L.duel.relayHandoffTitle;
      if (elRelayHandoffSub) elRelayHandoffSub.textContent = L.duel.relayHandoffSub;
      if (elRelayGoP2Btn) elRelayGoP2Btn.textContent = L.duel.relayHandoffBtn;
      if (elRelayHandoffOverlay) elRelayHandoffOverlay.classList.remove('hidden');
      return;
    }
    if (state.runMode === 'duel_relay' && state.duel.relayStage === 2 && state.round >= 2) {
      state.duel.relayP2Logs = state.roundsLog.slice();
      state.duel.history = [];
      state.duel.p1Wins = 0;
      state.duel.p2Wins = 0;
      var cnt = Math.min(state.duel.relayP1Logs.length, state.duel.relayP2Logs.length);
      for (var ri = 0; ri < cnt; ri++) {
        var r1 = state.duel.relayP1Logs[ri];
        var r2 = state.duel.relayP2Logs[ri];
        var win = 0;
        if (r1.errPct + 0.005 < r2.errPct) { win = 1; state.duel.p1Wins++; }
        else if (r2.errPct + 0.005 < r1.errPct) { win = 2; state.duel.p2Wins++; }
        var idl = computeIdeal50Line(r1.basePoly, r1.cutP1, r1.cutP2);
        state.duel.history.push({
          itemId: r1.itemId,
          itemName: r1.itemName,
          shortName: r1.shortName,
          basePoly: r1.basePoly,
          p1Cut: { p1: r1.cutP1, p2: r1.cutP2, youPct: r1.youPct, errPct: r1.errPct, accuracy: r1.accuracy },
          p2Cut: { p1: r2.cutP1, p2: r2.cutP2, youPct: r2.youPct, errPct: r2.errPct, accuracy: r2.accuracy },
          winner: win,
          idealP1: idl ? idl.p1 : null,
          idealP2: idl ? idl.p2 : null
        });
      }
      showReceipt();
      return;
    }
    if (state.reportSettled || isCurrentRunComplete()) {
      showReceipt();
      return;
    }
    if (state.runMode === 'endless') {
      var nextD = pickEndlessDish(state.endlessCleared);
      state.theme = nextD.theme;
      state.runDeck.push(nextD.id);
      startRound(state.runDeck.length - 1);
      return;
    }
    startRound(state.round + 1);
  }

  function syncDockLabels() {
    elTargetCycle.textContent = L.targetPrefix + getTargetObj().short;
    elThemeCycle.textContent = L.themePrefix + getThemeObj().label;
    elModeToggle.textContent = state.mode === 'tap' ? L.modeTapShort : L.modeDragShort;
    elModeToggle.className = 'dock-btn' + (state.mode === 'drag' ? ' mode-active' : '');
    if (elDeckDailyBtn) {
      elDeckDailyBtn.textContent = L.deckDailyLabel;
      elDeckDailyBtn.className = 'meta-btn' + (state.runMode === 'daily' ? ' daily-on' : '');
    }
    if (elDeckEndlessBtn) {
      elDeckEndlessBtn.textContent = L.deckEndlessLabel;
      elDeckEndlessBtn.className = 'meta-btn endless-btn' + (state.runMode === 'endless' ? ' is-active' : '');
    }
    if (elDeckDuelBtn) {
      elDeckDuelBtn.textContent = L.deckDuelLabel;
      elDeckDuelBtn.className = 'meta-btn duel-btn' + ((state.runMode === 'duel_face' || state.runMode === 'duel_relay') ? ' is-active' : '');
    }
    if (elAtelierBtn && elAtelierBtn.childNodes[0]) elAtelierBtn.childNodes[0].nodeValue = L.atelierBtn;
    if (elBladeBtn) elBladeBtn.textContent = L.bladeBtnPrefix;
  }

  function setTheme(themeId, useShowcase) {
    state.theme = themeId;
    if (state.runMode !== 'daily') state.runMode = 'random';
    resetRunState();
    dealRunDeck(themeId, !!useShowcase);
    startRound(0);
  }

  function cycleTarget() {
    if (state.runMode === 'duel_relay' || state.runMode === 'duel_face') return;
    SFX.unlock();
    SFX.playUiTick();
    state.targetIdx = (state.targetIdx + 1) % L.targets.length;
    syncDockLabels();
    if (state.phase === 'aim') {
      elThemReadout.textContent = getTargetObj().short + ' 50.00%';
    } else if (state.phase === 'sliced') {
      elThemReadout.textContent = getTargetObj().short + ' ' + (100 - state.targetYou).toFixed(2) + '%';
      var fb = L.roundFeedback(state.targetYou, 100 - state.targetYou, getTargetObj().id);
      elRoundRoast.textContent = fb.text;
    } else if (state.phase === 'receipt') {
      refreshReceiptContent();
    }
  }

  function cycleTheme() {
    SFX.unlock();
    SFX.playUiTick();
    var idx = 0;
    for (var i = 0; i < L.themes.length; i++) {
      if (L.themes[i].id === state.theme) { idx = (i + 1) % L.themes.length; break; }
    }
    var nextTh = L.themes[idx].id;
    state.runMode = 'daily';
    startDailyRun(nextTh, false);
  }

  // ==================== 3-TAB GRAND CHEF ATELIER MODAL ====================
  function renderAtelierModal() {
    if (!elAtelierModal) return;
    var st = getTotalStars();
    var doneCnt = getDishesClearedCount();
    if (elAtelierTitle) elAtelierTitle.textContent = L.atelierTitle;
    if (elAtelierSub) elAtelierSub.textContent = L.rankKickerFmt(getChefRank(), st, CAMP.MAX_STARS, meta.coins);
    elTabMenu.textContent = L.atelierTabs.menu;
    elTabGear.textContent = L.atelierTabs.gear;
    if (elTabBounties.childNodes[0]) elTabBounties.childNodes[0].nodeValue = L.atelierTabs.bounties;

    elTabMenu.classList.toggle('is-active', state.atelierTab === 'menu');
    elTabGear.classList.toggle('is-active', state.atelierTab === 'gear');
    elTabBounties.classList.toggle('is-active', state.atelierTab === 'bounties');
    syncMetaHud();

    var isMenu = state.atelierTab === 'menu';
    var isGear = state.atelierTab === 'gear';
    elAtelierSubRow.classList.toggle('hidden', !(isMenu || isGear));
    clearEl(elAtelierSubRow);
    clearEl(elAtelierList);

    if (isMenu) {
      for (var ci = 0; ci < CAMP.CHAPTERS.length; ci++) {
        (function (cIdx, chObj) {
          var shortCh = chObj.name.indexOf('·') >= 0 ? chObj.name.split('·')[1].trim() : chObj.name;
          var btn = mkEl('button', 'atelier-sub-btn' + (state.atelierChapterIdx === cIdx ? ' is-active' : ''), shortCh);
          btn.type = 'button';
          btn.addEventListener('click', function () {
            SFX.playUiTick();
            state.atelierChapterIdx = cIdx;
            renderAtelierModal();
          });
          elAtelierSubRow.appendChild(btn);
        })(ci, CAMP.CHAPTERS[ci]);
      }

      var archSt = getArchivedStars();
      var progStr = L.atelierProgressFmt(st, CAMP.MAX_STARS, doneCnt, CAMP.ALL_DISHES.length) + (archSt > 0 && L.honorStarsFmt ? L.honorStarsFmt(archSt) : '');
      elAtelierList.appendChild(mkEl('div', 'at-prog-bar', progStr));

      // Endless Ladder Hero Card
      var eCard = mkEl('div', 'at-endless-card');
      var eInf = mkEl('div', 'at-row-info');
      eInf.appendChild(mkEl('div', 'at-endless-title', L.endlessBannerTitle));
      eInf.appendChild(mkEl('div', 'at-endless-sub', L.endlessBannerSub));
      var eBtn = mkEl('button', 'at-act-btn is-ready', L.endlessGoBtn);
      eBtn.type = 'button';
      eBtn.addEventListener('click', function () { SFX.playUiTick(); startEndlessRun(); });
      eCard.appendChild(eInf); eCard.appendChild(eBtn);
      elAtelierList.appendChild(eCard);

      var activeCh = CAMP.CHAPTERS[state.atelierChapterIdx] || CAMP.CHAPTERS[0];
      elAtelierList.appendChild(mkEl('div', 'at-sec-title', activeCh.name + ' · ' + activeCh.tag));
      for (var di = 0; di < activeCh.dishes.length; di++) {
        (function (dishObj) {
          var rec = meta.dishes[dishObj.id];
          var stN = rec ? rec.stars : 0;
          var starStr = (stN >= 1 ? '★' : '☆') + (stN >= 2 ? '★' : '☆') + (stN >= 3 ? '★' : '☆');
          var badges = [];
          if (dishObj.blind) badges.push(L.ui.badgeBlind);
          if (dishObj.rot) badges.push(L.ui.badgeSpin);
          if (dishObj.horiz) badges.push(L.ui.badgeHoriz);
          var descTxt = (badges.length ? badges.join(' · ') : L.ui.badgeClassic) + (rec ? (' · ' + rec.bestAcc.toFixed(1) + '%' + (rec.crown ? L.ui.crownSuffix : '')) : '');
          var row = mkEl('div', 'at-row' + (state.runMode === 'dish' && state.activeDishId === dishObj.id ? ' is-active' : ''));
          var inf = mkEl('div', 'at-row-info');
          inf.appendChild(mkEl('div', 'at-row-name', getItemTitle(dishObj.id)));
          inf.appendChild(mkEl('div', 'at-row-desc', descTxt));
          var goBtn = mkEl('button', 'at-act-btn is-ready', L.atelierPlayPrefix + starStr);
          goBtn.type = 'button';
          goBtn.addEventListener('click', function () { SFX.playUiTick(); startDishRun(dishObj.id); });
          row.appendChild(inf); row.appendChild(goBtn);
          elAtelierList.appendChild(row);
        })(activeCh.dishes[di]);
      }
    } else if (isGear) {
      var bTab = mkEl('button', 'atelier-sub-btn' + (state.atelierGearSub === 'blades' ? ' is-active' : ''), L.atelierGearBladesTab);
      bTab.type = 'button';
      bTab.addEventListener('click', function () { SFX.playUiTick(); state.atelierGearSub = 'blades'; renderAtelierModal(); });
      var brdTab = mkEl('button', 'atelier-sub-btn' + (state.atelierGearSub === 'boards' ? ' is-active' : ''), L.atelierGearBoardsTab);
      brdTab.type = 'button';
      brdTab.addEventListener('click', function () { SFX.playUiTick(); state.atelierGearSub = 'boards'; renderAtelierModal(); });
      elAtelierSubRow.appendChild(bTab); elAtelierSubRow.appendChild(brdTab);

      var today = getLocalDayNum();
      var done = meta.lastDailyDayNum === today;
      var streak = getActiveDailyStreak();
      elAtelierList.appendChild(mkEl('div', 'daily-hook-strip' + (done ? ' is-done' : ''), done ? L.dailyHookDoneFmt(streak) : L.dailyHookOpenFmt(streak)));

      if (state.atelierGearSub === 'blades') {
        elAtelierList.appendChild(mkEl('div', 'at-sec-title', L.atelierSecBlades));
        for (var bi = 0; bi < CAMP.BLADES.length; bi++) {
          (function (bl) {
            var owned = !!meta.unlockedBlades[bl.id];
            var eq = meta.equippedBlade === bl.id;
            var canBuy = !owned && meta.coins >= bl.cost;
            var row = mkEl('div', 'at-row' + (eq ? ' is-active' : ''));
            var inf = mkEl('div', 'at-row-info');
            inf.appendChild(mkEl('div', 'at-row-name', bl.name));
            inf.appendChild(mkEl('div', 'at-row-desc', bl.desc));
            var sw = mkEl('div', 'at-swatch'); sw.style.background = bl.sw; inf.appendChild(sw);

            var pair = mkEl('div', 'at-btn-pair');
            var aud = mkEl('button', 'at-aud-btn', L.atelierAudition);
            aud.type = 'button';
            aud.addEventListener('click', function () {
              // Strictly acoustic audition - NEVER mutates meta.equippedBlade!
              if (SFX.isMuted()) { SFX.setMuted(false); syncMuteIcons(); }
              SFX.auditionBlade(bl.pitchMul);
            });
            pair.appendChild(aud);

            var lbl = eq ? L.atelierOwned : (owned ? L.atelierEquip : L.atelierUnlockFmt(bl.cost));
            var act = mkEl('button', 'at-act-btn' + (eq ? ' is-done' : (owned || canBuy ? ' is-ready' : '')), lbl);
            act.type = 'button';
            act.disabled = eq || (!owned && !canBuy);
            act.addEventListener('click', function () {
              if (!owned) {
                if (meta.coins < bl.cost) return;
                meta.coins -= bl.cost;
                meta.unlockedBlades[bl.id] = true;
              }
              meta.equippedBlade = bl.id;
              saveMeta();
              SFX.auditionBlade(bl.pitchMul);
              renderAtelierModal();
              renderFrame(0);
            });
            pair.appendChild(act);
            row.appendChild(inf); row.appendChild(pair);
            elAtelierList.appendChild(row);
          })(CAMP.BLADES[bi]);
        }
      } else {
        elAtelierList.appendChild(mkEl('div', 'at-sec-title', L.atelierSecBoards));
        for (var bo = 0; bo < CAMP.BOARDS.length; bo++) {
          (function (bd) {
            var owned = !!meta.unlockedBoards[bd.id];
            var eq = meta.equippedBoard === bd.id;
            var canBuy = !owned && meta.coins >= bd.cost;
            var row = mkEl('div', 'at-row' + (eq ? ' is-active' : ''));
            var inf = mkEl('div', 'at-row-info');
            inf.appendChild(mkEl('div', 'at-row-name', bd.name));
            inf.appendChild(mkEl('div', 'at-row-desc', bd.desc));
            var sw = mkEl('div', 'at-swatch'); sw.style.background = bd.sw; inf.appendChild(sw);

            var lbl = eq ? L.atelierOwned : (owned ? L.atelierEquip : L.atelierUnlockFmt(bd.cost));
            var act = mkEl('button', 'at-act-btn' + (eq ? ' is-done' : (owned || canBuy ? ' is-ready' : '')), lbl);
            act.type = 'button';
            act.disabled = eq || (!owned && !canBuy);
            act.addEventListener('click', function () {
              if (!owned) {
                if (meta.coins < bd.cost) return;
                meta.coins -= bd.cost;
                meta.unlockedBoards[bd.id] = true;
              }
              meta.equippedBoard = bd.id;
              meta.customBoardChosen = true;
              saveMeta();
              SFX.playUiTick();
              renderAtelierModal();
              renderFrame(0);
            });
            row.appendChild(inf); row.appendChild(act);
            elAtelierList.appendChild(row);
          })(CAMP.BOARDS[bo]);
        }
      }
    } else {
      // Sorted Bounties: Claimable ALWAYS at the VERY TOP!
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
          var row = mkEl('div', 'at-row' + (ready ? ' is-active' : ''));
          var inf = mkEl('div', 'at-row-info');
          inf.appendChild(mkEl('div', 'at-row-name', bt.name));
          inf.appendChild(mkEl('div', 'at-row-desc', bt.desc));
          inf.appendChild(mkEl('div', 'at-row-prog', prog + ' / ' + bt.target));
          var lbl = claimed ? L.atelierClaimed : (ready ? L.atelierClaimFmt(bt.coins) : L.atelierLockedFmt(bt.coins));
          var act = mkEl('button', 'at-act-btn' + (ready ? ' is-ready' : (claimed ? ' is-done' : '')), lbl);
          act.type = 'button';
          act.disabled = !ready;
          if (ready) {
            act.addEventListener('click', function () {
              meta.claimedBounties[bt.id] = true;
              meta.coins += bt.coins;
              saveMeta();
              SFX.playVerdict('perfect', true);
              renderAtelierModal();
            });
          }
          row.appendChild(inf); row.appendChild(act);
          elAtelierList.appendChild(row);
        })(sorted[k]);
      }
    }
  }

  function openAtelierModal(tabName, gearSub) {
    if (tabName) state.atelierTab = tabName;
    if (gearSub) state.atelierGearSub = gearSub;
    hideToast();
    renderAtelierModal();
    elAtelierModal.classList.remove('hidden');
  }

  function openRankModal() {
    if (!elRankModal) return;
    SFX.playUiTick();
    hideToast();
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
      if (mine.status === 'EXACT') mineTxt = '#' + mine.rank + ' (' + formatRankPct(mine.score) + ')';
      else if (mine.status === 'PENDING') mineTxt = L.rankPending;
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
        row.appendChild(mkEl('span', '', formatRankPct(it.score)));
        elRankList.appendChild(row);
      }
    });
  }

  function syncMuteIcons() {
    var m = SFX.isMuted();
    elIconOn.classList.toggle('hidden', m);
    elIconOff.classList.toggle('hidden', !m);
  }

  // Bind directly on canvasWrap so tapping/swiping ANYWHERE on the board slices identically in Feed & Full-Screen!
  var boardTarget = canvasWrap || canvas;
  boardTarget.addEventListener('contextmenu', function (ev) { if (ev && ev.preventDefault) ev.preventDefault(); });
  boardTarget.addEventListener('gesturestart', function (ev) { if (ev && ev.preventDefault) ev.preventDefault(); });
  if (typeof window.PointerEvent === 'function') {
    boardTarget.addEventListener('pointerdown', handleBoardDown);
    boardTarget.addEventListener('pointermove', handleBoardMove);
    boardTarget.addEventListener('pointerup', function (ev) { finishDrag(ev, false); });
    boardTarget.addEventListener('pointercancel', function (ev) { finishDrag(ev, true); });
    window.addEventListener('pointerup', function (ev) { finishDrag(ev, false); });
    window.addEventListener('pointercancel', function (ev) { finishDrag(ev, true); });
  } else {
    boardTarget.addEventListener('touchstart', handleBoardDown, { passive: false });
    boardTarget.addEventListener('touchmove', handleBoardMove, { passive: false });
    boardTarget.addEventListener('touchend', function (ev) { finishDrag(ev, false); });
    boardTarget.addEventListener('touchcancel', function (ev) { finishDrag(ev, true); });
    boardTarget.addEventListener('mousedown', handleBoardDown);
    window.addEventListener('mousemove', handleBoardMove);
    window.addEventListener('mouseup', function (ev) { finishDrag(ev, false); });
  }
  window.addEventListener('blur', function () { finishDrag(null, true); });

  elNextBtn.addEventListener('click', advanceRound);
  if (elCashOutBtn) {
    elCashOutBtn.addEventListener('click', function () {
      if (state.runMode === 'endless' && state.endlessHearts > 0 && !state.reportSettled) {
        state.endlessHearts = 0;
        renderHeartsHud();
        showReceipt();
      }
    });
  }
  elTargetCycle.addEventListener('click', cycleTarget);
  elThemeCycle.addEventListener('click', cycleTheme);

  if (elDeckDailyBtn) {
    elDeckDailyBtn.addEventListener('click', function () {
      SFX.unlock(); SFX.playUiTick();
      startDailyRun(state.theme, false);
      showToast(L.dailyToast);
    });
  }
  if (elDeckEndlessBtn) {
    elDeckEndlessBtn.addEventListener('click', function () {
      SFX.unlock(); SFX.playUiTick();
      startEndlessRun();
    });
  }
  if (elDeckDuelBtn) {
    elDeckDuelBtn.addEventListener('click', function () {
      SFX.unlock(); SFX.playUiTick();
      openDuelModal();
    });
  }
  if (elDuelModalCloseBtn) {
    elDuelModalCloseBtn.addEventListener('click', function () {
      SFX.playUiTick();
      if (elDuelModal) elDuelModal.classList.add('hidden');
    });
  }
  if (elPickDuelFaceBtn) {
    elPickDuelFaceBtn.addEventListener('click', function () {
      SFX.playUiTick();
      state.duel.kind = 'face';
      renderDuelSetupModal();
    });
  }
  if (elPickDuelRelayBtn) {
    elPickDuelRelayBtn.addEventListener('click', function () {
      SFX.playUiTick();
      state.duel.kind = 'relay';
      renderDuelSetupModal();
    });
  }
  if (elDuelStartBtn) {
    elDuelStartBtn.addEventListener('click', function () {
      SFX.unlock(); SFX.playUiTick();
      if (state.duel.kind === 'relay') startDuelRelayRun();
      else startDuelFaceRun();
    });
  }
  if (elDuelP1SliceBtn) {
    elDuelP1SliceBtn.addEventListener('pointerdown', function (ev) {
      if (ev && ev.preventDefault) ev.preventDefault();
      SFX.unlock();
      duelFaceTriggerCut(1, false);
    });
    elDuelP1SliceBtn.addEventListener('click', function (ev) {
      if (ev && ev.detail > 0) return;
      SFX.unlock();
      duelFaceTriggerCut(1, false);
    });
  }
  if (elDuelP2SliceBtn) {
    elDuelP2SliceBtn.addEventListener('pointerdown', function (ev) {
      if (ev && ev.preventDefault) ev.preventDefault();
      SFX.unlock();
      duelFaceTriggerCut(2, false);
    });
    elDuelP2SliceBtn.addEventListener('click', function (ev) {
      if (ev && ev.detail > 0) return;
      SFX.unlock();
      duelFaceTriggerCut(2, false);
    });
  }
  if (elDuelExitTopBtn) elDuelExitTopBtn.addEventListener('click', exitDuelToSolo);
  if (elDuelExitBotBtn) elDuelExitBotBtn.addEventListener('click', exitDuelToSolo);
  if (elRelayGoP2Btn) {
    elRelayGoP2Btn.addEventListener('click', function () {
      SFX.unlock(); SFX.playUiTick();
      if (elRelayHandoffOverlay) elRelayHandoffOverlay.classList.add('hidden');
      state.duel.relayStage = 2;
      state.mode = state.duel.relayLockedMode || 'tap';
      state.roundsLog = [];
      state.runDeck = state.duel.deck.slice();
      startRound(0);
    });
  }
  window.addEventListener('keydown', function (ev) {
    if (state.runMode !== 'duel_face' || isOverlayOpen()) return;
    if (ev.code === 'KeyW' || ev.code === 'ArrowUp') {
      ev.preventDefault(); SFX.unlock();
      if (state.phase === 'sliced') { if (performance.now() - state.slicedAt >= 420) advanceRound(); }
      else duelFaceTriggerCut(2, false);
    } else if (ev.code === 'Space' || ev.code === 'ArrowDown' || ev.code === 'Enter') {
      ev.preventDefault(); SFX.unlock();
      if (state.phase === 'sliced') { if (performance.now() - state.slicedAt >= 420) advanceRound(); }
      else duelFaceTriggerCut(1, false);
    }
  });

  if (elAtelierBtn) elAtelierBtn.addEventListener('click', function () { SFX.unlock(); SFX.playUiTick(); openAtelierModal(countClaimableBounties() > 0 ? 'bounties' : 'menu'); });
  if (elBladeBtn) elBladeBtn.addEventListener('click', function () { SFX.unlock(); SFX.playUiTick(); openAtelierModal('gear', 'blades'); });
  if (elAtelierCloseBtn) {
    elAtelierCloseBtn.addEventListener('click', function () {
      SFX.playUiTick();
      elAtelierModal.classList.add('hidden');
      // Prevent Receipt -> Atelier -> Close softlock!
      if (state.phase === 'receipt' || state.reportSettled) {
        refreshReceiptContent();
        elReceipt.classList.remove('hidden');
      }
    });
  }
  if (elTabMenu) elTabMenu.addEventListener('click', function () { SFX.playUiTick(); state.atelierTab = 'menu'; renderAtelierModal(); });
  if (elTabGear) elTabGear.addEventListener('click', function () { SFX.playUiTick(); state.atelierTab = 'gear'; renderAtelierModal(); });
  if (elTabBounties) elTabBounties.addEventListener('click', function () { SFX.playUiTick(); state.atelierTab = 'bounties'; renderAtelierModal(); });

  elModeToggle.addEventListener('click', function () {
    if (state.runMode === 'duel_relay' && (state.duel.relayStage === 2 || state.roundsLog.length > 0)) return;
    SFX.unlock(); SFX.playUiTick();
    state.activePointerId = null; state.dragStart = null; state.dragEnd = null;
    state.mode = state.mode === 'tap' ? 'drag' : 'tap';
    if (state.runMode === 'duel_relay' && state.duel.relayStage === 1) state.duel.relayLockedMode = state.mode;
    syncDockLabels();
    if (state.phase === 'aim') {
      elTapCoach.textContent = state.mode === 'tap' ? L.tapCoachTap : L.tapCoachDrag;
      elTapCoach.classList.remove('hidden');
    }
  });

  elQuickReset.addEventListener('click', function () {
    SFX.unlock(); SFX.playUiTick();
    if (state.runMode === 'endless') startEndlessRun();
    else if (state.runMode === 'dish') startDishRun(state.activeDishId);
    else if (state.runMode === 'duel_face') startDuelFaceRun();
    else if (state.runMode === 'duel_relay') startDuelRelayRun();
    else if (state.runMode === 'daily') startDailyRun(state.theme, false);
    else startRandomRun(state.theme);
  });

  elReplayBtn.addEventListener('click', function () {
    SFX.unlock(); SFX.playUiTick();
    if (state.runMode === 'endless') startEndlessRun();
    else if (state.runMode === 'dish') startDishRun(state.activeDishId);
    else if (state.runMode === 'duel_face') startDuelFaceRun();
    else if (state.runMode === 'duel_relay') startDuelRelayRun();
    else startRandomRun(state.theme);
  });
  if (elRcAtelierBtn) {
    elRcAtelierBtn.addEventListener('click', function () {
      SFX.playUiTick();
      if (state.runMode === 'duel_face' || state.runMode === 'duel_relay') {
        exitDuelToSolo();
        return;
      }
      elReceipt.classList.add('hidden');
      openAtelierModal(countClaimableBounties() > 0 ? 'bounties' : 'gear', 'blades');
    });
  }
  elSwitchThemeBtn.addEventListener('click', function () {
    if (state.runMode === 'duel_face' || state.runMode === 'duel_relay') {
      SFX.playUiTick();
      state.duel.wagerIdx = (state.duel.wagerIdx + 1) % ((L.duel.wagers && L.duel.wagers.length) || 1);
      refreshDuelReceipt();
      return;
    }
    cycleTheme();
  });

  if (elCopyResultBtn) {
    elCopyResultBtn.addEventListener('click', function () {
      SFX.playUiTick();
      if (state.xhsShareAvailable) {
        B.triggerNativeShare().then(function (res) {
          if (!res || !res.ok) {
            if (elShareTextBox) {
              elShareTextBox.value = state.lastShareText;
              elShareTextBox.classList.remove('hidden');
              try { elShareTextBox.focus(); elShareTextBox.select(); } catch (e) {}
            }
            elCopyResultBtn.textContent = L.copiedBtn;
          }
        });
        return;
      }
      if (elShareTextBox) {
        elShareTextBox.value = state.lastShareText;
        elShareTextBox.classList.remove('hidden');
        try { elShareTextBox.focus(); elShareTextBox.select(); } catch (e) {}
      }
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

  B.isLeaderboardReady().then(function (ok) {
    state.xhsRankAvailable = !!ok;
    if (ok && elRankOpenBtn) elRankOpenBtn.classList.remove('hidden');
  });
  B.isRewardReady().then(function (ok) {
    state.xhsRewardAvailable = !!ok;
    if (ok && elRewardBtn) elRewardBtn.classList.remove('hidden');
    if (ok) B.enableCloseRetention();
  });
  B.isNativeShareReady().then(function (ok) {
    state.xhsShareAvailable = !!ok;
    if (ok && elCopyResultBtn) elCopyResultBtn.textContent = L.shareCardBtn || L.copyBtn;
  });
  if (typeof B.getTopChampion === 'function') {
    B.getTopChampion(1).then(function (champ) {
      if (champ && champ.ok) state.topChampion = champ;
    });
  }

  var urlSeed = getQueryParam('seed');
  if (urlSeed) { state.customSeed = urlSeed.slice(0, 16); state.runMode = 'daily'; }

  elMuteBtn.addEventListener('click', function () {
    SFX.setMuted(!SFX.isMuted());
    syncMuteIcons();
    if (!SFX.isMuted()) SFX.playUiTick();
  });

  // Deterministic QA API
  window.__SPLIT_QA = {
    getState: function () {
      return {
        dishCount: CAMP.ALL_DISHES.length,
        seasonId: SEASONS_MOD ? SEASONS_MOD.ACTIVE_ID : '2026_xmas_2027_nye',
        archivedStars: getArchivedStars(),
        duelWins: [state.duel.p1Wins, state.duel.p2Wins],
        bladeCount: CAMP.BLADES.length,
        boardCount: CAMP.BOARDS.length,
        bountyCount: CAMP.BOUNTIES.length,
        runMode: state.runMode,
        phase: state.phase,
        round: state.round,
        item: getCurrentItemId(),
        blade: meta.equippedBlade,
        board: meta.equippedBoard,
        coins: meta.coins,
        totalStars: getTotalStars(),
        endlessHearts: state.endlessHearts,
        endlessCleared: state.endlessCleared,
        canvasW: canvas.width,
        canvasH: canvas.height,
        dpr: viewTransform.dpr,
        roundsLogLen: state.roundsLog.length,
        isClocheLocked: isClocheLocked(),
        bladePhase: state.bladePhase,
        dishRot: state.dishRot,
        blindElapsed: state.blindElapsed,
        receiptVisible: !!(elReceipt && !elReceipt.classList.contains('hidden'))
      };
    },
    setBlindElapsed: function (sec) {
      state.blindElapsed = sec;
      renderFrame(0);
    },
    sliceAtPhase: function (ph) {
      state.bladePhase = ph;
      var ln = getAutoBladeLine();
      executeSlice(ln.p1, ln.p2);
      state.hitStopPending = false; state.hitStop = 0; state.sepAnim = 1;
      state.displayYou = state.targetYou;
      renderFrame(0);
    },
    sliceIdeal: function () {
      var ln = getAutoBladeLine();
      var ideal = computeIdeal50Line(state.currentPoly, ln.p1, ln.p2);
      if (ideal) executeSlice(ideal.p1, ideal.p2);
      else executeSlice(ln.p1, ln.p2);
      state.hitStopPending = false; state.hitStop = 0; state.sepAnim = 1;
      state.displayYou = state.targetYou;
      renderFrame(0);
    },
    sliceOffset: function (pxOff) {
      var ln = getAutoBladeLine();
      var ideal = computeIdeal50Line(state.currentPoly, ln.p1, ln.p2) || ln;
      executeSlice(
        { x: ideal.p1.x + pxOff, y: ideal.p1.y + (state.isHorizRound ? pxOff : 0) },
        { x: ideal.p2.x + pxOff, y: ideal.p2.y + (state.isHorizRound ? pxOff : 0) }
      );
      state.hitStopPending = false; state.hitStop = 0; state.sepAnim = 1;
      state.displayYou = state.targetYou;
      renderFrame(0);
    },
    advance: advanceRound,
    startDaily: startDailyRun,
    startDish: startDishRun,
    startEndless: startEndlessRun,
    startDuelFace: startDuelFaceRun,
    startDuelRelay: startDuelRelayRun,
    duelSlice: function (playerNum, ph, isTimeout) {
      state.duel.countdown = 0;
      if (typeof ph === 'number') {
        if (playerNum === 1) state.duel.p1Phase = ph;
        else state.duel.p2Phase = ph;
      }
      duelFaceTriggerCut(playerNum, !!isTimeout);
      state.hitStopPending = false; state.hitStop = 0; state.sepAnim = 1;
      renderFrame(0);
    },
    openDuelModal: openDuelModal,
    openAtelier: openAtelierModal,
    setBlade: function (id) { meta.unlockedBlades[id] = true; meta.equippedBlade = id; saveMeta(); renderFrame(0); },
    setBoard: function (id) { meta.unlockedBoards[id] = true; meta.equippedBoard = id; saveMeta(); renderFrame(0); },
    _debug: { meta: meta, state: state, showReceipt: showReceipt }
  };

  var qaState = getQueryParam('qa_state');
  elTitle.textContent = L.title;
  syncCanvasSize();
  syncMetaHud();
  syncDockLabels();
  startDailyRun('bakery', !!qaState);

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
    if (qaState || rafId !== null || document.hidden) return;
    lastTs = performance.now();
    rafId = window.requestAnimationFrame(tick);
  }

  function stopLoop() {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stopLoop();
    else { syncCanvasSize(); startLoop(); }
  });
  window.addEventListener('pagehide', stopLoop);
  window.addEventListener('pageshow', function () { syncCanvasSize(); startLoop(); });

  if (!qaState) {
    startLoop();
  } else {
    renderFrame(0);
  }
})();
