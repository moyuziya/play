/* Arcane Gomoku: Grandmaster Trial (L4 v3.1 — 12 Grandmaster Trials, 50-Stage Endgame Tower & Luxury Workshop)
 * Pure ES5 (Chrome 61+ / iOS Safari 12+), DPR <= 2, pre-baked luxury wood/jade/obsidian boards + 3D stone sets,
 * 2-ply alpha-beta AI with Double Surge & safe Convert, 5 active Skill Seals, 50 verified Endgames (20 Classic + 30 Skill).
 */
(function (global) {
  'use strict';

  var L = global.GOMOKU_LOCALE;
  var D = global.GOMOKU_DATA || { ACADEMIES: [], SKILL_SEALS: [], BOARD_SKINS: [], STONE_SKINS: [], BOUNTIES: [] };
  var CHAPTERS = global.GOMOKU_CHAPTERS || [];
  var PUZZLES = global.GOMOKU_PUZZLES || [];
  var SFX = global.GOMOKU_SFX;
  var B = global.YumoBridge || {
    isFeedRail: function () { return false; },
    getSafeInsets: function () { return { top: 0, right: 0, bottom: 0, left: 0, isXhs: false }; },
    haptic: function () {},
    isLeaderboardReady: function () { return Promise.resolve(false); },
    isRewardReady: function () { return Promise.resolve(false); },
    isNativeShareReady: function () { return Promise.resolve(false); },
    enableCloseRetention: function () {},
    setSharePosterProvider: function () {},
    submitScore: function () { return Promise.resolve({ ok: false }); },
    loadLeaderboard: function () { return Promise.resolve({ ok: false }); },
    getTopChampion: function () { return Promise.resolve({ ok: false }); },
    checkAuthorFollow: function () { return Promise.resolve({ ok: false, supported: false, hasBonus: false }); },
    syncSharedPass: function () { return Promise.resolve({ ok: false }); },
    loadCloudState: function () { return Promise.resolve({ ok: false }); },
    saveCloudState: function () { return Promise.resolve({ ok: false }); },
    postCommentWithImage: function () { return Promise.resolve({ ok: false, unsupported: true }); },
    postChallengeNote: function () { return Promise.resolve({ ok: false, unsupported: true }); },
    shareImagePoster: function () { return Promise.resolve({ ok: false, unsupported: true }); },
    savePosterToAlbum: function () { return Promise.resolve({ ok: false, unsupported: true }); },
    triggerReward: function () { return Promise.resolve({ ok: false }); },
    triggerNativeShare: function () { return Promise.resolve({ ok: false }); }
  };

  if (B.isFeedRail && B.isFeedRail()) {
    document.body.className = (document.body.className ? document.body.className + ' ' : '') + 'feed-rail-safe';
  }
  function syncHostEnvClasses() {
    if (!document || !document.body || !document.body.classList) return;
    var hasHub = !!(document.querySelector && document.querySelector('.yumo-hub-bar'));
    if (hasHub) {
      document.body.classList.add('has-hub-bar');
      document.body.classList.remove('yumo-xhs-env');
    } else {
      document.body.classList.remove('has-hub-bar');
      var inXhs = !!(global.xhs && global.xhs.miniTool) || !!(B.getSafeInsets && B.getSafeInsets().isXhs);
      if (inXhs) document.body.classList.add('yumo-xhs-env');
      else document.body.classList.remove('yumo-xhs-env');
    }
  }
  syncHostEnvClasses();

  var N = 13; // 13x13 crisp mobile-friendly tournament grid (cell ~28px on 390px phone!)
  var EMPTY = 0;
  var BLACK = 1;
  var WHITE = 2;
  var SEALED = 3;
  var MAX_PARTICLES = 56;
  var DIRS = [[0, 1], [1, 0], [1, 1], [1, -1]];

  var canvas = document.getElementById('board-canvas');
  var ctx = canvas.getContext('2d');
  var boardWrap = document.getElementById('board-wrap');

  var badgeP1 = document.getElementById('badge-p1');
  var badgeP2 = document.getElementById('badge-p2');
  var elP1Name = document.getElementById('p1-name');
  var elP1Qi = document.getElementById('p1-qi');
  var elP1Orbs = document.getElementById('p1-orbs');
  var elP2Name = document.getElementById('p2-name');
  var elP2Qi = document.getElementById('p2-qi');
  var elP2Orbs = document.getElementById('p2-orbs');
  var elRankPill = document.getElementById('ui-rank-pill');
  var elSealPill = document.getElementById('ui-seal-pill');
  var elTurn = document.getElementById('ui-turn');
  var elCallout = document.getElementById('ui-callout');
  var elSkillBanner = document.getElementById('ui-skill-banner');
  var rivalCanvas = document.getElementById('rival-canvas');
  var rivalCtx = rivalCanvas ? rivalCanvas.getContext('2d') : null;
  var elRivalName = document.getElementById('rival-name');
  var elRivalTag = document.getElementById('rival-tag');
  var pillDaily = document.getElementById('pill-daily');
  var dotDaily = document.getElementById('dot-daily');
  var pillDeck = document.getElementById('pill-deck');
  var pzInlineBar = document.getElementById('pz-inline-bar');
  var btnPziPrev = document.getElementById('btn-pzi-prev');
  var btnPziList = document.getElementById('btn-pzi-list');
  var btnPziHint = document.getElementById('btn-pzi-hint');
  var btnPziReset = document.getElementById('btn-pzi-reset');
  var btnPziNext = document.getElementById('btn-pzi-next');
  var elConfirmChip = document.getElementById('confirm-chip');
  var btnCcOk = document.getElementById('btn-cc-ok');
  var btnCcCancel = document.getElementById('btn-cc-cancel');
  var btnGauntletGo = document.getElementById('btn-gauntlet-go');
  var btnDuelGauntlet = document.getElementById('btn-duel-gauntlet');
  var btnDuelConfirm = document.getElementById('btn-duel-confirm');
  var elHallStickyFoot = document.getElementById('hall-sticky-foot');
  var elChopSkinGrid = document.getElementById('chop-skin-grid');
  var elResRivalBox = document.getElementById('res-rival-box');
  var elResRivalImg = document.getElementById('res-rival-img');
  var elResRivalName = document.getElementById('res-rival-name');
  var elResRivalQuote = document.getElementById('res-rival-quote');
  var elResSupportBox = document.getElementById('res-support-box');
  var elResSupportTxt = document.getElementById('res-support-txt');
  var btnResSupport = document.getElementById('btn-res-support');
  var rtabB1 = document.getElementById('rtab-b1');
  var rtabB2 = document.getElementById('rtab-b2');
  var elChampTitle = document.getElementById('hall-champ-title');
  var elFollowTag = document.getElementById('hall-follow-tag');
  var btnChampGo = document.getElementById('btn-champ-go');
  var elMomLabel = document.getElementById('mom-label');
  var elMomTrack = document.getElementById('mom-track');
  var elMomBlack = document.getElementById('mom-black');
  var elMomWhite = document.getElementById('mom-white');
  var elDotBlack = document.querySelector('.stone-dot.black');
  var elDotWhite = document.querySelector('.stone-dot.white');

  var tabSkill = document.getElementById('tab-skill');
  var tabPuzzle = document.getElementById('tab-puzzle');
  var tabHall = document.getElementById('tab-hall');
  var dotHall = document.getElementById('dot-hall');
  var tabClassic = document.getElementById('tab-classic');
  var elTabletopStage = document.getElementById('tabletop-stage');
  var btnTabletop = document.getElementById('btn-tabletop');
  var btnEmote = document.getElementById('btn-emote');
  var elEmoteBubble = document.getElementById('ui-emote-bubble');
  var btnMute = document.getElementById('btn-mute');
  var iconSndOn = document.getElementById('icon-snd-on');
  var iconSndOff = document.getElementById('icon-snd-off');

  var skillDock = document.getElementById('skill-dock');
  var skBlow = document.getElementById('sk-blow');
  var skSeal = document.getElementById('sk-seal');
  var skFlip = document.getElementById('sk-flip');
  var skDouble = document.getElementById('sk-double');
  var skEye = document.getElementById('sk-eye');
  var slotBtns = [skBlow, skSeal, skFlip, skDouble];
  var slotNameEls = [
    document.getElementById('sk-blow-name'),
    document.getElementById('sk-seal-name'),
    document.getElementById('sk-flip-name'),
    document.getElementById('sk-double-name')
  ];
  var slotCostEls = [
    document.getElementById('sk-blow-cost'),
    document.getElementById('sk-seal-cost'),
    document.getElementById('sk-flip-cost'),
    document.getElementById('sk-double-cost')
  ];
  var ACTIVE_SKILL_IDS = ['blow', 'seal', 'flip', 'double', 'shift', 'ward', 'swap', 'rewind'];
  var CLASSIC_DECK = ['blow', 'seal', 'flip', 'double'];

  var elDeckHead = document.getElementById('deck-head');
  var elDeckSub = document.getElementById('deck-sub');
  var elDeckPresets = document.getElementById('deck-presets');
  var elDeckGrid = document.getElementById('deck-grid');

  var modalDuel = document.getElementById('modal-duel');
  var btnDuelClose = document.getElementById('btn-duel-close');
  var elDuelToast = document.getElementById('duel-toast');
  var btnDuelTabletop = document.getElementById('btn-duel-tabletop');
  var btnGoPvpSkill = document.getElementById('btn-go-pvp-skill');
  var btnGoPvpPure = document.getElementById('btn-go-pvp-pure');
  var btnGoClassicAI = document.getElementById('btn-go-classic-ai');
  var elOnlinePanel = document.getElementById('online-panel');
  var btnOnlineQuickmatch = document.getElementById('btn-online-quickmatch');
  var btnOnlineNick = document.getElementById('btn-online-nick');
  var btnOnlineCodeToggle = document.getElementById('btn-online-code-toggle');
  var elOnlineKeypad = document.getElementById('online-keypad');
  var btnOnlineCreate = document.getElementById('btn-online-create');
  var btnOnlineJoin = document.getElementById('btn-online-join');
  var elOnlineStatusBox = document.getElementById('online-status-box');
  var elOnlineStatusTxt = document.getElementById('online-status-txt');
  var elOnlineInviteBox = document.getElementById('online-invite-box');
  var btnOnlineLeave = document.getElementById('btn-online-leave');
  var elDailySyncCard = document.getElementById('daily-sync-card');
  var elDuelPresetRow = document.getElementById('duel-preset-row');
  var btnDailySyncGo = document.getElementById('btn-daily-sync-go');
  var btnTowerPickGo = document.getElementById('btn-tower-pick-go');

  var modalEmote = document.getElementById('modal-emote');
  var btnEmoteClose = document.getElementById('btn-emote-close');
  var elEmoteGrid = document.getElementById('emote-grid');

  var puzzleDock = document.getElementById('puzzle-dock');
  var btnPzPrev = document.getElementById('btn-pz-prev');
  var btnPzList = document.getElementById('btn-pz-list');
  var btnPzHint = document.getElementById('btn-pz-hint');
  var btnPzReset = document.getElementById('btn-pz-reset');
  var btnPzNext = document.getElementById('btn-pz-next');

  var classicDock = document.getElementById('classic-dock');
  var btnPvpToggle = document.getElementById('btn-pvp-toggle');
  var btnDiff = document.getElementById('btn-diff');
  var btnUndo = document.getElementById('btn-undo');
  var btnRestart = document.getElementById('btn-restart');

  var reviewDock = document.getElementById('review-dock');
  var btnRevReport = document.getElementById('btn-rev-report');
  var btnRevAgain = document.getElementById('btn-rev-again');

  // Grandmaster Hall & 50-Stage Tower DOM
  var modalHall = document.getElementById('modal-hall');
  var btnHallClose = document.getElementById('btn-hall-close');
  var elHallBadge = document.getElementById('hall-badge');
  var elHallTitle = document.getElementById('hall-title');
  var elHallSub = document.getElementById('hall-sub');
  var elHallToast = document.getElementById('hall-toast');
  var elDotSeals = document.getElementById('dot-seals');
  var elDotSkins = document.getElementById('dot-skins');
  var elDotBounties = document.getElementById('dot-bounties');
  var elDailyTag = document.getElementById('hall-daily-tag');
  var elDailyStreak = document.getElementById('hall-daily-streak');
  var elDailyRew = document.getElementById('hall-daily-rew');
  var elDailyTitle = document.getElementById('hall-daily-title');
  var btnDailyGo = document.getElementById('btn-daily-go');
  var elAcademyGrid = document.getElementById('academy-grid');
  var elHallTierRow = document.getElementById('hall-tier-row');
  var elAcThumb = document.getElementById('ac-thumb');
  var elAcName = document.getElementById('ac-name');
  var elAcLore = document.getElementById('ac-lore');
  var elAcHint = document.getElementById('ac-hint');
  var btnHallFight = document.getElementById('btn-hall-fight');
  var elSealList = document.getElementById('seal-list');
  var elBoardSkinGrid = document.getElementById('board-skin-grid');
  var elStoneSkinGrid = document.getElementById('stone-skin-grid');
  var elBountyList = document.getElementById('bounty-list');
  var modalTower = document.getElementById('modal-tower');
  var btnTowerClose = document.getElementById('btn-tower-close');
  var elTowerTitle = document.getElementById('tower-title');
  var elTowerSub = document.getElementById('tower-sub');
  var elTowerChapters = document.getElementById('tower-chapters');
  var elTowerGrid = document.getElementById('tower-grid');

  var modalResult = document.getElementById('modal-result');
  var elResBadge = document.getElementById('res-badge');
  var elResTitle = document.getElementById('res-title');
  var elResStamp = document.getElementById('res-stamp');
  var elResUnlock = document.getElementById('res-unlock');
  var elResScoreK = document.getElementById('res-score-k');
  var elResScoreV = document.getElementById('res-score-v');
  var elResBeat = document.getElementById('res-beat');
  var elResStats = document.getElementById('res-stats');
  var elResHook = document.getElementById('res-hook');
  var elResDare = document.getElementById('res-dare');
  var elShareBox = document.getElementById('share-box');
  var elPosterPreview = document.getElementById('poster-preview');
  var elResViralRow = document.getElementById('res-viral-row');
  var btnPostComment = document.getElementById('btn-post-comment');
  var btnPostNote = document.getElementById('btn-post-note');
  var btnShare = document.getElementById('btn-share');
  var btnSavePoster = document.getElementById('btn-save-poster');
  var btnRank = document.getElementById('btn-rank');
  var btnReward = document.getElementById('btn-reward');
  var elResFollowTip = document.getElementById('res-follow-tip');
  var btnResAgain = document.getElementById('btn-res-again');
  var btnResClose = document.getElementById('btn-res-close');

  var modalRank = document.getElementById('modal-rank');
  var elRankTitle = document.getElementById('rank-title');
  var elRankMine = document.getElementById('rank-mine');
  var elRankList = document.getElementById('rank-list');
  var btnRankClose = document.getElementById('btn-rank-close');

  function isCN() { return L && L.lang === 'cn'; }
  function tName(o) { return isCN() ? o.name_cn : o.name_en; }
  function tShort(o) { return isCN() ? (o.short_cn || o.name_cn) : (o.short_en || o.name_en); }
  function tDesc(o) { return isCN() ? o.desc_cn : o.desc_en; }

  function getLocalDayNum() {
    var d = new Date(Date.now() + 8 * 3600000);
    return Math.floor(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) / 86400000);
  }

  function safeInt(val, defVal, minV, maxV) {
    var n = Number(val);
    if (!isFinite(n)) return defVal;
    n = Math.floor(n);
    if (typeof minV === 'number' && n < minV) n = minV;
    if (typeof maxV === 'number' && n > maxV) n = maxV;
    return n;
  }

  function sanitizeBoolMap(obj) {
    var out = {};
    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return out;
    for (var k in obj) {
      if (Object.prototype.hasOwnProperty.call(obj, k) && obj[k] === true) out[k] = true;
    }
    return out;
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

  function sanitizeDeck(arr) {
    var out = [];
    var seen = {};
    if (Array.isArray(arr)) {
      for (var i = 0; i < arr.length; i++) {
        var id = arr[i];
        if (ACTIVE_SKILL_IDS.indexOf(id) !== -1 && !seen[id]) {
          seen[id] = true;
          out.push(id);
          if (out.length === 4) break;
        }
      }
    }
    for (var j = 0; j < CLASSIC_DECK.length && out.length < 4; j++) {
      if (!seen[CLASSIC_DECK[j]]) {
        seen[CLASSIC_DECK[j]] = true;
        out.push(CLASSIC_DECK[j]);
      }
    }
    return out;
  }

  function defaultCareer() {
    return {
      elo: 1000, onlineElo: 1000, onlineEloDayNum: 0, onlineEloToday: 0,
      seals: 80, sealsEarned: 80, sealsSpent: 0,
      streak: 0, bestStreak: 0, wins: 0, losses: 0, matchesPlayed: 0, totalSkills: 0,
      academyStars: { ac_scholar: 0, ac_blaze: 0, ac_frost: 0, ac_god: 0 },
      skillSeals: { blow: 1, seal: 1, flip: 1, double: 1, shift: 1, ward: 1, swap: 1, rewind: 1, eye: 1 },
      equippedDeck: CLASSIC_DECK.slice(),
      tabletopFlip: false, confirmTap: false,
      deckEdits: 0, wardCounters: 0, newSkills: 0, pvpMatches: 0, bestGauntletWave: 0,
      ownedBoards: { hinoki: true },
      ownedStones: { classic: true },
      ownedChops: { vermilion_classic: true },
      boardSkin: 'hinoki',
      stoneSkin: 'classic',
      chopSkin: 'vermilion_classic',
      solvedPuzzles: {},
      claimedBounties: {},
      dailyWins: 0, dailyStreak: 0, lastDailyDayNum: 0, lastBossDayNum: 0
    };
  }

  function loadCareer() {
    var def = defaultCareer();
    try {
      var raw = global.localStorage && global.localStorage.getItem('yumo_arcane_gomoku_v3');
      if (!raw && global.localStorage) {
        var oldRaw = global.localStorage.getItem('yumo_arcane_gomoku_v1');
        if (oldRaw) {
          var o = JSON.parse(oldRaw);
          if (o && typeof o === 'object' && !Array.isArray(o)) {
            def.elo = safeInt(o.elo, 1000, 800, 3000);
            def.onlineElo = def.elo;
            def.streak = safeInt(o.streak, 0, 0, 999);
            def.bestStreak = def.streak;
            def.wins = safeInt(o.wins, 0, 0, 99999);
            def.matchesPlayed = def.wins;
            def.solvedPuzzles = sanitizeBoolMap(o.solvedPuzzles);
          }
        }
        return def;
      }
      if (raw) {
        var p = JSON.parse(raw);
        if (p && typeof p === 'object' && !Array.isArray(p)) {
          def.elo = safeInt(p.elo, 1000, 800, 3000);
          def.onlineElo = safeInt(p.onlineElo, def.elo, 800, 3000);
          def.onlineEloDayNum = safeInt(p.onlineEloDayNum, 0, 0, 999999);
          def.onlineEloToday = safeInt(p.onlineEloToday, 0, 0, 9999);
          def.seals = safeInt(p.seals, 80, 0, 9999999);
          def.sealsSpent = safeInt(p.sealsSpent, 0, 0, 9999999);
          def.sealsEarned = safeInt(p.sealsEarned, def.seals + def.sealsSpent, 0, 9999999);
          def.seals = Math.max(0, def.sealsEarned - def.sealsSpent);
          def.streak = safeInt(p.streak, 0, 0, 999);
          def.bestStreak = safeInt(p.bestStreak, def.streak, 0, 999);
          def.wins = safeInt(p.wins, 0, 0, 99999);
          def.losses = safeInt(p.losses, 0, 0, 99999);
          def.matchesPlayed = safeInt(p.matchesPlayed, def.wins + def.losses, 0, 999999);
          def.totalSkills = safeInt(p.totalSkills, 0, 0, 999999);
          def.bestGauntletWave = safeInt(p.bestGauntletWave, 0, 0, 999);
          def.dailyWins = safeInt(p.dailyWins, 0, 0, 99999);
          def.dailyStreak = safeInt(p.dailyStreak, 0, 0, 9999);
          def.lastDailyDayNum = safeInt(p.lastDailyDayNum, 0, 0, 999999);
          def.lastBossDayNum = safeInt(p.lastBossDayNum, 0, 0, 999999);
          if (p.academyStars && typeof p.academyStars === 'object' && !Array.isArray(p.academyStars)) {
            for (var ak in def.academyStars) {
              if (Object.prototype.hasOwnProperty.call(p.academyStars, ak)) {
                def.academyStars[ak] = safeInt(p.academyStars[ak], 0, 0, 3);
              }
            }
          }
          if (p.skillSeals && typeof p.skillSeals === 'object' && !Array.isArray(p.skillSeals)) {
            for (var sk in def.skillSeals) {
              if (Object.prototype.hasOwnProperty.call(p.skillSeals, sk)) {
                def.skillSeals[sk] = safeInt(p.skillSeals[sk], 1, 1, 5);
              }
            }
          }
          def.ownedBoards = sanitizeBoolMap(p.ownedBoards); def.ownedBoards.hinoki = true;
          def.ownedStones = sanitizeBoolMap(p.ownedStones); def.ownedStones.classic = true;
          def.ownedChops = sanitizeBoolMap(p.ownedChops); def.ownedChops.vermilion_classic = true;
          def.boardSkin = (typeof p.boardSkin === 'string' && def.ownedBoards[p.boardSkin]) ? p.boardSkin : 'hinoki';
          def.stoneSkin = (typeof p.stoneSkin === 'string' && def.ownedStones[p.stoneSkin]) ? p.stoneSkin : 'classic';
          def.chopSkin = (typeof p.chopSkin === 'string' && def.ownedChops[p.chopSkin]) ? p.chopSkin : 'vermilion_classic';
          def.solvedPuzzles = sanitizeBoolMap(p.solvedPuzzles);
          def.claimedBounties = sanitizeBoolMap(p.claimedBounties);
          def.equippedDeck = sanitizeDeck(p.equippedDeck);
          def.tabletopFlip = !!p.tabletopFlip;
          def.confirmTap = !!p.confirmTap;
          def.deckEdits = safeInt(p.deckEdits, 0, 0, 9999);
          def.wardCounters = safeInt(p.wardCounters, 0, 0, 9999);
          def.newSkills = safeInt(p.newSkills, 0, 0, 99999);
          def.pvpMatches = safeInt(p.pvpMatches, 0, 0, 99999);
        }
      }
    } catch (e) {}
    return def;
  }

  var cloudSaveTimer = null;

  function addSeals(amount) {
    var add = safeInt(amount, 0, 0, 999999);
    if (add <= 0) return;
    career.sealsEarned = (career.sealsEarned || (career.seals + (career.sealsSpent || 0))) + add;
    career.seals = Math.max(0, career.sealsEarned - (career.sealsSpent || 0));
  }

  function spendSeals(amount) {
    var cost = safeInt(amount, 0, 0, 999999);
    if (cost <= 0) return true;
    if ((career.seals || 0) < cost) return false;
    career.sealsEarned = career.sealsEarned || (career.seals + (career.sealsSpent || 0));
    career.sealsSpent = (career.sealsSpent || 0) + cost;
    career.seals = Math.max(0, career.sealsEarned - career.sealsSpent);
    return true;
  }

  function mergeCareerData(localC, remoteC) {
    if (!remoteC || typeof remoteC !== 'object' || Array.isArray(remoteC)) return false;
    var changed = false;
    var prevDeckEdits = localC.deckEdits || 0;
    var numMaxKeys = ['elo', 'onlineElo', 'bestStreak', 'wins', 'losses', 'matchesPlayed', 'totalSkills', 'bestGauntletWave', 'dailyWins', 'dailyStreak', 'lastDailyDayNum', 'lastBossDayNum', 'deckEdits', 'wardCounters', 'newSkills', 'pvpMatches'];
    for (var i = 0; i < numMaxKeys.length; i++) {
      var k = numMaxKeys[i];
      var rv = safeInt(remoteC[k], 0, 0, 9999999);
      if (rv > (localC[k] || 0)) { localC[k] = rv; changed = true; }
    }
    // Spend-safe monotonic Seals merge (seals = max(0, max(sealsEarned) - max(sealsSpent)))!
    var hasRemoteLedger = (typeof remoteC.sealsEarned === 'number' || typeof remoteC.sealsSpent === 'number');
    var locEarned = safeInt(localC.sealsEarned, localC.seals + (localC.sealsSpent || 0), 0, 9999999);
    var locSpent = safeInt(localC.sealsSpent, 0, 0, 9999999);
    if (hasRemoteLedger) {
      var remEarned = safeInt(remoteC.sealsEarned, 0, 0, 9999999);
      var remSpent = safeInt(remoteC.sealsSpent, 0, 0, 9999999);
      if (remEarned > locEarned) { locEarned = remEarned; changed = true; }
      if (remSpent > locSpent) { locSpent = remSpent; changed = true; }
      localC.sealsEarned = locEarned;
      localC.sealsSpent = locSpent;
      var nextSeals = Math.max(0, locEarned - locSpent);
      if (nextSeals !== localC.seals) { localC.seals = nextSeals; changed = true; }
    } else if (locSpent === 0) {
      var legacySeals = safeInt(remoteC.seals, 0, 0, 9999999);
      if (legacySeals > localC.seals) {
        localC.sealsEarned = legacySeals;
        localC.seals = legacySeals;
        changed = true;
      }
    }
    if (remoteC.academyStars && typeof remoteC.academyStars === 'object') {
      for (var ak in localC.academyStars) {
        if (Object.prototype.hasOwnProperty.call(localC.academyStars, ak)) {
          var asv = safeInt(remoteC.academyStars[ak], 0, 0, 3);
          if (asv > localC.academyStars[ak]) { localC.academyStars[ak] = asv; changed = true; }
        }
      }
    }
    if (remoteC.skillSeals && typeof remoteC.skillSeals === 'object') {
      for (var sk in localC.skillSeals) {
        if (Object.prototype.hasOwnProperty.call(localC.skillSeals, sk)) {
          var ssv = safeInt(remoteC.skillSeals[sk], 1, 1, 5);
          if (ssv > localC.skillSeals[sk]) { localC.skillSeals[sk] = ssv; changed = true; }
        }
      }
    }
    var mapKeys = ['solvedPuzzles', 'ownedBoards', 'ownedStones', 'ownedChops', 'claimedBounties'];
    for (var mi = 0; mi < mapKeys.length; mi++) {
      var mk = mapKeys[mi];
      if (!localC[mk]) localC[mk] = {};
      var rmap = sanitizeBoolMap(remoteC[mk]);
      for (var rk in rmap) {
        if (Object.prototype.hasOwnProperty.call(rmap, rk) && !localC[mk][rk]) {
          localC[mk][rk] = true;
          changed = true;
        }
      }
    }
    if (Array.isArray(remoteC.equippedDeck) && remoteC.equippedDeck.length === 4 && safeInt(remoteC.deckEdits, 0, 0, 9999) > prevDeckEdits) {
      localC.equippedDeck = sanitizeDeck(remoteC.equippedDeck);
      changed = true;
    }
    return changed;
  }

  function flushCloudNow() {
    if (cloudSaveTimer) { clearTimeout(cloudSaveTimer); cloudSaveTimer = null; }
    try {
      if (global.localStorage) global.localStorage.setItem('yumo_arcane_gomoku_v3', JSON.stringify(career));
    } catch (e) {}
    if (B.saveCloudState) {
      try { B.saveCloudState('arcane_gomoku', 'career_v4', career); } catch (e) {}
    }
  }

  function saveCareer(c, skipCloud) {
    try {
      if (global.localStorage) global.localStorage.setItem('yumo_arcane_gomoku_v3', JSON.stringify(c));
    } catch (e) {}
    if (!skipCloud && B.saveCloudState) {
      if (cloudSaveTimer) clearTimeout(cloudSaveTimer);
      cloudSaveTimer = setTimeout(function () {
        cloudSaveTimer = null;
        try { B.saveCloudState('arcane_gomoku', 'career_v4', c); } catch (e) {}
      }, 3200);
    }
  }

  function syncCloudCareerOnBoot() {
    if (!B.loadCloudState) return;
    B.loadCloudState('arcane_gomoku', 'career_v4').then(function (res) {
      if (!res || !res.ok || !res.data) return;
      if (mergeCareerData(career, res.data)) {
        saveCareer(career, true);
        if (state && state.size > 0) bakeBoardAndStones();
        syncUI();
        draw();
      }
    });
  }

  function getRankTitle(elo) {
    var list = L.ranks || [{ min: 0, name: '1-Dan' }];
    var out = list[0].name;
    for (var i = 0; i < list.length; i++) {
      if (elo >= list[i].min) out = list[i].name;
    }
    return out;
  }

  var career = loadCareer();

  function getTotalStars() {
    var s = 0;
    for (var i = 0; i < D.ACADEMIES.length; i++) s += (career.academyStars[D.ACADEMIES[i].id] || 0);
    return s;
  }

  function isAcademyUnlocked(idx) {
    if (idx === 0) return true;
    var prev = D.ACADEMIES[idx - 1];
    return !!(prev && (career.academyStars[prev.id] || 0) >= 1);
  }

  function getMaxTierForAcademy(acId) {
    return Math.min(3, (career.academyStars[acId] || 0) + 1);
  }

  function getBoardSkinObj() {
    for (var i = 0; i < D.BOARD_SKINS.length; i++) {
      if (D.BOARD_SKINS[i].id === career.boardSkin) return D.BOARD_SKINS[i];
    }
    return D.BOARD_SKINS[0];
  }

  function getStoneSkinObj() {
    for (var i = 0; i < D.STONE_SKINS.length; i++) {
      if (D.STONE_SKINS[i].id === career.stoneSkin) return D.STONE_SKINS[i];
    }
    return D.STONE_SKINS[0];
  }

  var DEFAULT_PRESTIGE_CHOPS = [
    { id: 'vermilion_classic', cost: 0, glyph_cn: '破局', glyph_en: 'SEAL', bg: '#b91c1c', border: '#e0b865', ink: '#fffbeb',
      name_cn: '朱砂初印', name_en: 'Vermilion Chop', desc_cn: '墨羽入门朱砂印，铭刻首战荣耀', desc_en: 'Classic crimson wax seal.' },
    { id: 'imperial_dragon', cost: 1500, glyph_cn: '龙渊', glyph_en: 'WYRM', bg: '#7f1d1d', border: '#fde047', ink: '#fef08a',
      name_cn: '鎏金龙渊玺', name_en: 'Gilded Dragon Chop', desc_cn: '御赐暗金龙纹重印，战书与棋盘角标皆显尊荣', desc_en: 'Gold-rimmed sovereign chop for board & posters.' },
    { id: 'celestial_jade', cost: 2600, glyph_cn: '天元', glyph_en: 'APEX', bg: '#134e4a', border: '#e0b865', ink: '#fffbeb',
      name_cn: '天元寒玉玺', name_en: 'Celestial Jade Chop', desc_cn: '昆仑古玉精雕方印，唯九段国手可佩', desc_en: 'Carved jade chop marking Grandmaster mastery.' },
    { id: 'obsidian_crown', cost: 4000, glyph_cn: '无双', glyph_en: 'GOD', bg: '#111827', border: '#e0b865', ink: '#e0b865',
      name_cn: '玄曜无双印', name_en: 'Obsidian Sovereign', desc_cn: '黑曜金缮镇殿宝玺，棋圣至高收藏', desc_en: 'Peak volcanic gold-inlaid prestige seal.' }
  ];

  function getPrestigeChopsList() {
    if (D && Array.isArray(D.PRESTIGE_CHOPS) && D.PRESTIGE_CHOPS.length) return D.PRESTIGE_CHOPS;
    return DEFAULT_PRESTIGE_CHOPS;
  }

  function getPrestigeChopObj() {
    var list = getPrestigeChopsList();
    if (!career.chopSkin || career.chopSkin === 'vermilion_classic') {
      return { id: 'vermilion_classic', cost: 0, glyph_cn: '破局', glyph_en: 'SEAL', bg: '#b91c1c', border: '#e0b865', ink: '#fffbeb', color: '#b91c1c', glyph: '印' };
    }
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === career.chopSkin && (list[i].cost === 0 || (career.ownedChops && career.ownedChops[list[i].id]))) {
        return list[i];
      }
    }
    return { id: 'vermilion_classic', cost: 0, glyph_cn: '破局', glyph_en: 'SEAL', bg: '#b91c1c', border: '#e0b865', ink: '#fffbeb', color: '#b91c1c', glyph: '印' };
  }

  function getMaxQiCap() {
    if (state && (state.mode === 'skill' || state.mode === 'boss_rank1' || state.mode === 'gauntlet') && (career.skillSeals.seal || 1) >= 5) return 6;
    return 5;
  }

  function isOnlineMode() {
    return state.mode === 'online_skill';
  }

  function isGhostOnline() {
    return !!(isOnlineMode() && state.online && state.online.isGhost);
  }

  function isAnyPvp() {
    return state.mode === 'pvp' || state.mode === 'pvp_skill';
  }

  function isAiSkillMode() {
    return state.mode === 'skill' || state.mode === 'boss_rank1' || state.mode === 'gauntlet';
  }

  function isTabletopFlipped() {
    return isAnyPvp() && !!state.tabletopFlip && state.turn === WHITE && !state.ended && !!state.visualFlipped;
  }

  function activeHumanColor() {
    if (isOnlineMode() && state.online) return state.online.myColor;
    return state.mode === 'pvp_skill' ? state.turn : BLACK;
  }

  function getActiveDeck() {
    if (state.mode === 'puzzle') {
      var pz = PUZZLES[state.puzzleIdx];
      if (pz && Array.isArray(pz.puzzleDeck) && pz.puzzleDeck.length >= 1) return sanitizeDeck(pz.puzzleDeck);
      return CLASSIC_DECK;
    }
    return sanitizeDeck(career.equippedDeck);
  }

  function getSkillSpec(skId) {
    for (var i = 0; i < D.SKILL_SEALS.length; i++) {
      if (D.SKILL_SEALS[i].id === skId) return D.SKILL_SEALS[i];
    }
    return null;
  }

  function getMaxRewinds(col) {
    if (isAiSkillMode() && col === BLACK && (career.skillSeals.rewind || 1) >= 5) return 2;
    return 1;
  }

  function isAdjacentEmpty(b, r0, c0, r1, c1) {
    var dr = Math.abs(r0 - r1);
    var dc = Math.abs(c0 - c1);
    if (dr > 1 || dc > 1 || (dr === 0 && dc === 0)) return false;
    if (r1 < 0 || r1 >= N || c1 < 0 || c1 >= N) return false;
    return b[r1][c1] === EMPTY && !isCrater(r1, c1);
  }

  function hasAdjacentEmpty(b, r, c) {
    for (var dr = -1; dr <= 1; dr++) {
      for (var dc = -1; dc <= 1; dc++) {
        if (dr === 0 && dc === 0) continue;
        var nr = r + dr, nc = c + dc;
        if (nr >= 0 && nr < N && nc >= 0 && nc < N && b[nr][nc] === EMPTY && !isCrater(nr, nc)) return true;
      }
    }
    return false;
  }

  function hasShiftableStone(b, col) {
    for (var r = 0; r < N; r++) {
      for (var c = 0; c < N; c++) {
        if (b[r][c] === col && hasAdjacentEmpty(b, r, c)) return true;
      }
    }
    return false;
  }

  function hasEmptyNonCrater(b) {
    for (var r = 0; r < N; r++) {
      for (var c = 0; c < N; c++) {
        if (b[r][c] === EMPTY && !isCrater(r, c)) return true;
      }
    }
    return false;
  }

  function enemyOf(c) {
    return c === BLACK ? WHITE : BLACK;
  }

  function getPlayerQi(c) {
    return c === BLACK ? state.p1Qi : state.p2Qi;
  }

  function setPlayerQi(c, v) {
    if (c === BLACK) state.p1Qi = v;
    else state.p2Qi = v;
  }

  function getQiCapFor(c) {
    return c === BLACK ? getMaxQiCap() : 5;
  }

  function getSurgeCost() {
    return 4;
  }

  function getDailyEndgameInfo() {
    var dayNum = getLocalDayNum();
    var pzIdx = PUZZLES.length ? ((dayNum * 7 + 3) % PUZZLES.length) : 0;
    var doneToday = career.lastDailyDayNum === dayNum;
    var activeStreak = (career.lastDailyDayNum === dayNum || career.lastDailyDayNum === dayNum - 1) ? career.dailyStreak : 0;
    return { dayNum: dayNum, pzIdx: pzIdx, puzzle: PUZZLES[pzIdx] || PUZZLES[0], doneToday: doneToday, streak: activeStreak };
  }

  function getTotalSealLv() {
    var sum = 0;
    for (var i = 0; i < D.SKILL_SEALS.length; i++) sum += (career.skillSeals[D.SKILL_SEALS[i].id] || 1);
    return sum;
  }

  function getOwnedSkinsCount() {
    return Object.keys(career.ownedBoards || {}).length + Object.keys(career.ownedStones || {}).length;
  }

  function hasAffordableSkin() {
    for (var i = 0; i < D.BOARD_SKINS.length; i++) {
      if (!career.ownedBoards[D.BOARD_SKINS[i].id] && career.seals >= D.BOARD_SKINS[i].cost) return true;
    }
    for (var j = 0; j < D.STONE_SKINS.length; j++) {
      if (!career.ownedStones[D.STONE_SKINS[j].id] && career.seals >= D.STONE_SKINS[j].cost) return true;
    }
    var chops = getPrestigeChopsList();
    for (var c = 0; c < chops.length; c++) {
      if ((!career.ownedChops || !career.ownedChops[chops[c].id]) && career.seals >= chops[c].cost) return true;
    }
    return false;
  }

  function getBountyProgress(b) {
    var st = b.stat;
    if (st === 'ac1') return career.academyStars.ac_scholar || 0;
    if (st === 'ac2') return career.academyStars.ac_blaze || 0;
    if (st === 'ac3') return career.academyStars.ac_frost || 0;
    if (st === 'ac4') return career.academyStars.ac_god || 0;
    if (st === 'totalStars') return getTotalStars();
    if (st === 'solvedCount') return Object.keys(career.solvedPuzzles || {}).length;
    if (st === 'elo') return career.elo;
    if (st === 'totalSkills') return career.totalSkills;
    if (st === 'bestStreak') return career.bestStreak;
    if (st === 'dailyWins') return career.dailyWins;
    if (st === 'totalSealLv') return getTotalSealLv();
    if (st === 'ownedSkins') return getOwnedSkinsCount();
    if (st === 'deckEdits') return career.deckEdits || 0;
    if (st === 'wardCounters') return career.wardCounters || 0;
    if (st === 'newSkills') return career.newSkills || 0;
    if (st === 'pvpMatches') return career.pvpMatches || 0;
    return 0;
  }

  function countClaimableBounties() {
    var n = 0;
    for (var i = 0; i < D.BOUNTIES.length; i++) {
      var b = D.BOUNTIES[i];
      if (!career.claimedBounties[b.id] && getBountyProgress(b) >= b.target) n++;
    }
    return n;
  }

  function hasAffordableSeal() {
    for (var i = 0; i < D.SKILL_SEALS.length; i++) {
      var s = D.SKILL_SEALS[i];
      var lv = career.skillSeals[s.id] || 1;
      if (lv < s.maxLv && career.seals >= (s.baseCost + (lv - 1) * s.stepCost)) return true;
    }
    return false;
  }

  function hasAffordableSkin() {
    for (var i = 0; i < D.BOARD_SKINS.length; i++) {
      if (!career.ownedBoards[D.BOARD_SKINS[i].id] && career.seals >= D.BOARD_SKINS[i].cost) return true;
    }
    for (var j = 0; j < D.STONE_SKINS.length; j++) {
      if (!career.ownedStones[D.STONE_SKINS[j].id] && career.seals >= D.STONE_SKINS[j].cost) return true;
    }
    return false;
  }

  var state = {
    size: 360,
    pad: 22,
    cell: 26,
    bossChamp: { nickname: (L.bossDefaultName || '墨羽榜一·无双棋圣'), score: 1880, scoreNote: '' },
    hasFollowPerk: false,
    followBonusApplied: false,
    dpr: 1,
    canvasRect: null,
    boardBgCanvas: null,
    stoneSprites: null,
    rafId: null,
    lastFrameMs: 0,
    lastTouchMs: 0,
    elapsed: 0,
    mode: 'skill', // 'skill' | 'puzzle' | 'classic' | 'pvp'
    academyIdx: 0,
    trialTierIdx: 0,
    hallAcIdx: 0,
    hallTierIdx: 0,
    puzzleSkillsRun: 0,
    dailyMode: false,
    hallTab: 'campaign',
    towerChapterIdx: 0,
    freeEyeLeft: 0,
    nextTrialAcIdx: null,
    nextTrialTierIdx: null,
    diff: 2,
    puzzleIdx: 0,
    board: [],
    turn: BLACK,
    ended: false,
    winner: 0,
    winLine: null,
    lastMove: null,
    history: [], // snapshots for Undo
    usedUndo: false,
    craterCell: null, // 1-turn swirling dust crater after Sandstorm Gust!
    moveCount: 0,
    p1Moves: 0,
    p2Moves: 0,
    p1Qi: 1,
    p2Qi: 2,
    p1SkillUsedTurn: false,
    skillsUsedTotal: 0,
    armedSkill: null, // 'blow' | 'seal' | 'flip' | 'shift' | 'ward' | 'swap' | null
    skillOriginCell: null, // 1st selected stone for 2-step skills (shift / swap)
    wardedCells: { 1: null, 2: null }, // active Counter Ward per player (clears at start of owner's next turn)
    rewindStack: [], // turn-start snapshots for Time Rewind (3Q)
    rewindUsed: { 1: 0, 2: 0 },
    tabletopFlip: !!career.tabletopFlip,
    visualFlipped: false,
    flipLockUntil: 0,
    flipTimer: null,
    onlineTransport: null,
    online: null,
    emoteTimer: null,
    doubleMoveLeft: 0,
    hintCell: null,
    aiDelay: -1,
    aiPendingStone: false,
    hitstop: 0,
    bannerTimer: null,
    aimCell: null,
    aimPointerId: null,
    aimPointerType: 'mouse',
    hoverCell: null,
    pendingConfirmCell: null,
    gauntletWave: 1,
    rankBoardId: 1,
    userMovesThisMatch: 0,
    milestoneSupportReason: '',
    particles: [],
    flyingStones: [], // animated stone blown off board!
    rings: [],
    dropAnims: [], // stone spring-drop animation!
    fxEffects: [], // full-board cinematic skill VFX (gust/sealSlam/yinYang/surgeAura)!
    threatCell: null, // pulsing 4-in-a-row danger square!
    rivalMood: 'calm',
    rivalQuip: '',
    lastRivalKey: '',
    momentumPct: 50,
    shake: 0,
    lastShareText: '',
    lastSkillUsed: '',
    lastSkillByColor: { 1: '', 2: '' },
    lastResultSummary: null,
    onlineNickIdx: 0,
    onlineJoinCode: '',
    duelPresetIdx: 0,
    xhsRankAvailable: false,
    xhsRewardAvailable: false,
    xhsShareAvailable: false
  };

  function emptyBoard() {
    var b = [];
    for (var r = 0; r < N; r++) {
      var row = [];
      for (var c = 0; c < N; c++) row.push(EMPTY);
      b.push(row);
    }
    return b;
  }

  function cloneBoard(b) {
    var out = [];
    for (var r = 0; r < N; r++) out.push(b[r].slice());
    return out;
  }

  // Masterpiece Studio Assets: Photorealistic Hinoki Wood + 4 Hand-Painted Grandmaster Portraits
  var hinokiImg = new Image();
  var hinokiImgReady = false;
  hinokiImg.onload = function () {
    hinokiImgReady = true;
    if (state && state.size > 0) bakeBoardAndStones();
  };
  hinokiImg.src = './hinoki-board.webp';

  var MASTER_ART_FILES = {
    scholar: './master-scholar.webp',
    blaze: './master-blaze.webp',
    frost: './master-frost.webp',
    god: './master-god.webp'
  };
  var masterImgs = {};
  (function preloadMasters() {
    var ids = ['scholar', 'blaze', 'frost', 'god'];
    for (var mi = 0; mi < ids.length; mi++) {
      (function (id) {
        var im = new Image();
        im.onload = function () {
          masterImgs[id] = im;
          if (state && typeof getCurrentRival === 'function' && getCurrentRival().id === id) {
            state.lastRivalKey = '';
            drawRivalPortrait(id, state.rivalMood);
          }
        };
        im.src = MASTER_ART_FILES[id];
      })(ids[mi]);
    }
  })();

  // ==================== ONE-SHOT HINOKI BOARD & 3D STONE BAKERY ====================
  function bakeBoardAndStones() {
    var sz = state.size;
    var pad = state.pad;
    var cell = state.cell;
    var dpr = state.dpr;

    var bSkin = getBoardSkinObj();
    var sSkin = getStoneSkinObj();

    // 1. Pre-baked Luxury Board Canvas (Hinoki / Rosewood / Kunlun Jade / Obsidian Gold!)
    var bc = document.createElement('canvas');
    bc.width = Math.round(sz * dpr);
    bc.height = Math.round(sz * dpr);
    var g = bc.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);

    var wg = g.createLinearGradient(0, 0, sz, sz);
    wg.addColorStop(0, bSkin.baseA || '#e3b874');
    wg.addColorStop(1, bSkin.baseB || '#b68342');
    g.fillStyle = wg;
    g.fillRect(0, 0, sz, sz);

    if (hinokiImgReady && hinokiImg.naturalWidth > 0) {
      if (bSkin.id === 'obsidian') {
        // Obsidian lacquer board: deep slate veil kills muddy brown wood bleed!
        g.globalAlpha = 0.22;
        g.drawImage(hinokiImg, 0, 0, sz, sz);
        g.globalAlpha = 1;
        g.fillStyle = 'rgba(11, 14, 22, 0.88)';
        g.fillRect(0, 0, sz, sz);
      } else {
        g.drawImage(hinokiImg, 0, 0, sz, sz);
        if (bSkin.blendOverlay) {
          g.fillStyle = bSkin.blendOverlay;
          g.fillRect(0, 0, sz, sz);
        }
      }
      var lv = g.createRadialGradient(sz * 0.5, sz * 0.42, sz * 0.12, sz * 0.5, sz * 0.5, sz * 0.68);
      lv.addColorStop(0, bSkin.tintA || 'rgba(255, 244, 212, 0.12)');
      lv.addColorStop(1, bSkin.tintB || 'rgba(58, 28, 6, 0.22)');
      g.fillStyle = lv;
      g.fillRect(0, 0, sz, sz);
    } else if (bSkin.id === 'obsidian') {
      g.fillStyle = 'rgba(11, 14, 22, 0.94)';
      g.fillRect(0, 0, sz, sz);
    }

    // Carved lacquer outer bevel & ornate corner clasps!
    g.strokeStyle = bSkin.id === 'obsidian' ? '#2b2114' : (bSkin.borderCol || '#5c3412');
    g.lineWidth = 4.5;
    g.strokeRect(2, 2, sz - 4, sz - 4);
    g.strokeStyle = bSkin.id === 'obsidian' ? 'rgba(232, 197, 114, 0.35)' : 'rgba(255, 240, 196, 0.35)';
    g.lineWidth = 1.2;
    g.strokeRect(6, 6, sz - 12, sz - 12);
    g.strokeStyle = bSkin.id === 'obsidian' ? '#e8c572' : (bSkin.claspCol || '#e0b865');
    g.lineWidth = 2.2;
    var cl = 14;
    g.beginPath();
    g.moveTo(4, 4 + cl); g.lineTo(4, 4); g.lineTo(4 + cl, 4);
    g.moveTo(sz - 4 - cl, 4); g.lineTo(sz - 4, 4); g.lineTo(sz - 4, 4 + cl);
    g.moveTo(4, sz - 4 - cl); g.lineTo(4, sz - 4); g.lineTo(4 + cl, sz - 4);
    g.moveTo(sz - 4 - cl, sz - 4); g.lineTo(sz - 4, sz - 4); g.lineTo(sz - 4, sz - 4 - cl);
    g.stroke();

    // 13x13 Tournament Grid Lines
    g.strokeStyle = bSkin.id === 'obsidian' ? 'rgba(232, 197, 114, 0.68)' : (bSkin.lineCol || 'rgba(48, 28, 12, 0.78)');
    for (var i = 0; i < N; i++) {
      var pos = pad + i * cell;
      g.lineWidth = (i === 0 || i === N - 1) ? 1.8 : 1.0;
      g.beginPath(); g.moveTo(pad, pos); g.lineTo(pad + (N - 1) * cell, pos); g.stroke();
      g.beginPath(); g.moveTo(pos, pad); g.lineTo(pos, pad + (N - 1) * cell); g.stroke();
    }

    // 5 Traditional Star Points (天元 & 四星)
    var stars = [[3, 3], [3, 9], [6, 6], [9, 3], [9, 9]];
    g.fillStyle = bSkin.id === 'obsidian' ? '#e8c572' : (bSkin.starCol || '#3b210d');
    for (var s = 0; s < stars.length; s++) {
      g.beginPath();
      g.arc(pad + stars[s][1] * cell, pad + stars[s][0] * cell, Math.max(2.6, cell * 0.12), 0, Math.PI * 2);
      g.fill();
    }

    // Subtle equipped Prestige Chop mark in bottom-right lacquer corner
    var chop = getPrestigeChopObj();
    if (chop && chop.id !== 'vermilion_classic') {
      var cmSz = Math.max(12, Math.round(pad * 0.54));
      var chopTxt = String((isCN() ? (chop.glyph_cn || chop.glyph) : (chop.glyph_en || chop.glyph)) || '印').slice(0, 2);
      g.save();
      g.globalAlpha = 0.88;
      g.fillStyle = chop.bg || chop.color || '#7f1d1d';
      g.fillRect(sz - cmSz - 8, sz - cmSz - 6, cmSz, cmSz);
      g.strokeStyle = chop.border || '#e0b865';
      g.lineWidth = 1.1;
      g.strokeRect(sz - cmSz - 8, sz - cmSz - 6, cmSz, cmSz);
      g.fillStyle = chop.ink || '#fef08a';
      g.font = '900 ' + Math.max(8, Math.floor(cmSz * 0.5)) + 'px "Songti SC", "STSong", serif';
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(chopTxt, sz - cmSz * 0.5 - 8, sz - cmSz * 0.5 - 6);
      g.restore();
    }
    state.boardBgCanvas = bc;

    // 2. Pre-baked 3D Specular Stones (Dark-Board >=3.5:1 Contrast Rim!) & Cinnabar Wax Seal Stamp
    var stR = Math.max(8, Math.floor(cell * 0.44));
    var stSz = Math.ceil((stR + 4) * 2);
    var isDarkBoard = (bSkin.id === 'obsidian' || bSkin.id === 'jade' || bSkin.id === 'rosewood');

    function bakeStone(kind) {
      var sc = document.createElement('canvas');
      sc.width = Math.round(stSz * dpr);
      sc.height = Math.round(stSz * dpr);
      var sg = sc.getContext('2d');
      sg.setTransform(dpr, 0, 0, dpr, 0, 0);
      var cx = stSz * 0.5;
      var cy = stSz * 0.5;

      sg.fillStyle = isDarkBoard ? 'rgba(0, 0, 0, 0.52)' : 'rgba(24, 12, 4, 0.42)';
      sg.beginPath(); sg.arc(cx + 1.6, cy + 2.2, stR, 0, Math.PI * 2); sg.fill();

      if (kind === BLACK) {
        var bg = sg.createRadialGradient(cx - stR * 0.34, cy - stR * 0.34, stR * 0.1, cx, cy, stR);
        bg.addColorStop(0, sSkin.b0 || '#64748b');
        bg.addColorStop(0.35, sSkin.b1 || '#1e293b');
        bg.addColorStop(1, sSkin.b2 || '#020617');
        sg.fillStyle = bg;
        sg.beginPath(); sg.arc(cx, cy, stR, 0, Math.PI * 2); sg.fill();
        sg.fillStyle = isDarkBoard ? 'rgba(255,255,255,0.38)' : 'rgba(255,255,255,0.28)';
        sg.beginPath(); sg.ellipse(cx - stR * 0.32, cy - stR * 0.34, stR * 0.24, stR * 0.13, -0.6, 0, Math.PI * 2); sg.fill();
        // Luminance-adaptive 1.5px crisp rim so black/dark stones ALWAYS hit >=3.5:1 contrast on dark boards!
        if (isDarkBoard) {
          sg.strokeStyle = bSkin.id === 'jade' ? 'rgba(214, 226, 245, 0.78)' : '#e8c572';
          sg.lineWidth = 1.5;
          sg.beginPath(); sg.arc(cx, cy, stR - 0.75, 0, Math.PI * 2); sg.stroke();
        } else if (sSkin.id === 'cosmos_gold') {
          sg.strokeStyle = 'rgba(224, 184, 101, 0.78)'; sg.lineWidth = 1.2;
          sg.beginPath(); sg.arc(cx, cy, stR - 0.6, 0, Math.PI * 2); sg.stroke();
        }
      } else if (kind === WHITE) {
        var wg2 = sg.createRadialGradient(cx - stR * 0.32, cy - stR * 0.32, stR * 0.12, cx, cy, stR);
        wg2.addColorStop(0, sSkin.w0 || '#ffffff');
        wg2.addColorStop(0.62, sSkin.w1 || '#f5efe2');
        wg2.addColorStop(1, sSkin.w2 || '#bfb29c');
        sg.fillStyle = wg2;
        sg.beginPath(); sg.arc(cx, cy, stR, 0, Math.PI * 2); sg.fill();
        sg.strokeStyle = isDarkBoard ? 'rgba(15, 23, 42, 0.62)' : (sSkin.wRing || 'rgba(92, 68, 46, 0.42)');
        sg.lineWidth = isDarkBoard ? 1.3 : 1.0;
        sg.stroke();
      } else {
        // Authentic Cinnabar Wax Seal Stamp (`封` inside textured crimson seal ring!)
        var waxR = stR * 0.96;
        var waxG = sg.createRadialGradient(cx - waxR * 0.25, cy - waxR * 0.28, waxR * 0.1, cx, cy, waxR);
        waxG.addColorStop(0, '#e04f46');
        waxG.addColorStop(0.58, '#b82822');
        waxG.addColorStop(1, '#6f1411');
        sg.fillStyle = waxG;
        sg.beginPath();
        for (var wp = 0; wp < 16; wp++) {
          var wa = (wp / 16) * Math.PI * 2;
          var wr = waxR * (wp % 2 === 0 ? 1.0 : 0.91);
          var wx = cx + Math.cos(wa) * wr;
          var wy = cy + Math.sin(wa) * wr;
          if (wp === 0) sg.moveTo(wx, wy); else sg.lineTo(wx, wy);
        }
        sg.closePath();
        sg.fill();
        sg.strokeStyle = '#e0b865';
        sg.lineWidth = 1.4;
        sg.beginPath(); sg.arc(cx, cy, waxR * 0.78, 0, Math.PI * 2); sg.stroke();
        sg.strokeStyle = 'rgba(255, 235, 190, 0.35)';
        sg.lineWidth = 0.8;
        sg.beginPath(); sg.arc(cx, cy, waxR * 0.66, 0, Math.PI * 2); sg.stroke();
        sg.fillStyle = '#fef0c7';
        sg.font = '900 ' + Math.round(stR * 0.98) + 'px "Songti SC", "STSong", "Noto Serif SC", Georgia, serif';
        sg.textAlign = 'center';
        sg.textBaseline = 'middle';
        sg.fillText('封', cx, cy + 0.6);
      }
      return { canvas: sc, half: stSz * 0.5, r: stR };
    }

    state.stoneSprites = {
      1: bakeStone(BLACK),
      2: bakeStone(WHITE),
      3: bakeStone(SEALED)
    };
    if (elDotBlack) {
      elDotBlack.style.background = 'radial-gradient(circle at 32% 28%, ' + (sSkin.b0 || '#64748b') + ' 0%, ' + (sSkin.b1 || '#1e293b') + ' 48%, ' + (sSkin.b2 || '#020617') + ' 100%)';
    }
    if (elDotWhite) {
      elDotWhite.style.background = 'radial-gradient(circle at 32% 28%, ' + (sSkin.w0 || '#ffffff') + ' 0%, ' + (sSkin.w1 || '#f5efe2') + ' 62%, ' + (sSkin.w2 || '#bfb29c') + ' 100%)';
    }
  }

  function refreshCanvasRect() {
    state.canvasRect = canvas.getBoundingClientRect();
  }

  function resize() {
    syncHostEnvClasses();
    var rect = boardWrap.getBoundingClientRect();
    var appEl = document.querySelector('.app-shell');
    var padV = 16;
    if (appEl && global.getComputedStyle) {
      var cs = global.getComputedStyle(appEl);
      padV = (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0);
    }
    var usedH = 0;
    var topIds = ['.top-bar', '.mode-strip', '.rival-stage'];
    for (var ti = 0; ti < topIds.length; ti++) {
      var el = document.querySelector(topIds[ti]);
      if (el && el.offsetHeight) usedH += el.offsetHeight + 5;
    }
    var dockIds = ['skill-dock', 'puzzle-dock', 'classic-dock', 'review-dock'];
    for (var di = 0; di < dockIds.length; di++) {
      var dEl = document.getElementById(dockIds[di]);
      if (dEl && !dEl.classList.contains('is-hidden') && dEl.offsetHeight) usedH += dEl.offsetHeight + 6;
    }
    var hubOffset = (document.body.classList.contains('has-hub-bar') ? 46 : 0);
    var vpH = (global.innerHeight || 640) - hubOffset;
    var strictAvailH = vpH - padV - usedH - 8;
    var wrapW = rect.width || 350;
    var wrapH = rect.height || 350;
    var maxDesk = (global.innerWidth || 390) >= 900 ? 540 : 460;
    var avail = Math.min(wrapW, wrapH, strictAvailH > 160 ? strictAvailH : wrapH, maxDesk);
    var size = Math.max(180, Math.floor(avail - 4));
    var dpr = Math.min(2, global.devicePixelRatio || 1);
    state.size = size;
    state.dpr = dpr;
    state.pad = Math.round(size * 0.064);
    state.cell = (size - state.pad * 2) / (N - 1);
    canvas.style.width = size + 'px';
    canvas.style.height = size + 'px';
    canvas.width = Math.round(size * dpr);
    canvas.height = Math.round(size * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    bakeBoardAndStones();
    refreshCanvasRect();
  }

  function cellXY(r, c) {
    return { x: state.pad + c * state.cell, y: state.pad + r * state.cell };
  }

  function showSkillBanner(txt, durMs) {
    elSkillBanner.textContent = txt;
    elSkillBanner.classList.remove('is-hidden');
    if (state.bannerTimer) clearTimeout(state.bannerTimer);
    state.bannerTimer = setTimeout(function () {
      elSkillBanner.classList.add('is-hidden');
    }, durMs || 1100);
  }

  function spawnParticles(x, y, color, count) {
    for (var i = 0; i < count; i++) {
      if (state.particles.length >= MAX_PARTICLES) state.particles.shift();
      var a = Math.random() * Math.PI * 2;
      var spd = 45 + Math.random() * 145;
      state.particles.push({
        x: x, y: y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd,
        r: 2 + Math.random() * 2.8, color: color, life: 0.45 + Math.random() * 0.25, maxLife: 0.7
      });
    }
  }

  function spawnRing(x, y, color, maxR) {
    state.rings.push({ x: x, y: y, r: 6, maxR: maxR || 38, color: color, life: 0.38, maxLife: 0.38 });
  }

  // ==================== 5-IN-A-ROW CHECK & REAL TACTICAL GOMOKU AI ====================
  function checkWinFrom(b, r, c, color) {
    for (var d = 0; d < 4; d++) {
      var dr = DIRS[d][0];
      var dc = DIRS[d][1];
      var line = [[r, c]];
      for (var s = 1; s <= 4; s++) {
        var nr = r + dr * s, nc = c + dc * s;
        if (nr < 0 || nr >= N || nc < 0 || nc >= N || b[nr][nc] !== color) break;
        line.push([nr, nc]);
      }
      for (var s2 = 1; s2 <= 4; s2++) {
        var nr2 = r - dr * s2, nc2 = c - dc * s2;
        if (nr2 < 0 || nr2 >= N || nc2 < 0 || nc2 >= N || b[nr2][nc2] !== color) break;
        line.unshift([nr2, nc2]);
      }
      if (line.length >= 5) return line.slice(0, 5);
    }
    return null;
  }

  function isBoardFull(b) {
    for (var r = 0; r < N; r++) {
      for (var c = 0; c < N; c++) {
        if (b[r][c] === EMPTY) return false;
      }
    }
    return true;
  }

  function isCrater(r, c) {
    return !!(state.craterCell && state.craterCell[0] === r && state.craterCell[1] === c);
  }

  function evalPointForColor(b, r, c, color) {
    var total = 0;
    var open3 = 0;
    var fourThreat = 0;
    for (var d = 0; d < 4; d++) {
      var dr = DIRS[d][0];
      var dc = DIRS[d][1];
      // 1. Measure maximum usable span along this axis (own stones + EMPTY; stops at enemy, SEALED, or edge)
      var span = 1;
      for (var sp = 1; sp <= 4; sp++) {
        var sr = r + dr * sp, sc = c + dc * sp;
        if (sr < 0 || sr >= N || sc < 0 || sc >= N) break;
        var sv = b[sr][sc];
        if (sv !== color && sv !== EMPTY) break;
        span++;
      }
      for (var sm = 1; sm <= 4; sm++) {
        var sr2 = r - dr * sm, sc2 = c - dc * sm;
        if (sr2 < 0 || sr2 >= N || sc2 < 0 || sc2 >= N) break;
        var sv2 = b[sr2][sc2];
        if (sv2 !== color && sv2 !== EMPTY) break;
        span++;
      }
      if (span < 5) continue; // Impossible to ever make 5-in-a-row on this axis (Sealed dead-end)!

      // 2. Count contiguous run + open ends + 1-gap jump extensions (B _ B B / B B _ B)
      var cnt = 1;
      var openA = false;
      var openB = false;
      var jumpA = 0;
      var jumpB = 0;
      var step = 1;
      while (step <= 5) {
        var nr = r + dr * step, nc = c + dc * step;
        if (nr < 0 || nr >= N || nc < 0 || nc >= N) break;
        if (b[nr][nc] === color) { cnt++; step++; }
        else {
          if (b[nr][nc] === EMPTY) {
            openA = true;
            var jStep = step + 1;
            while (jStep <= 5) {
              var jr = r + dr * jStep, jc = c + dc * jStep;
              if (jr < 0 || jr >= N || jc < 0 || jc >= N || b[jr][jc] !== color) break;
              jumpA++; jStep++;
            }
          }
          break;
        }
      }
      step = 1;
      while (step <= 5) {
        var nr2 = r - dr * step, nc2 = c - dc * step;
        if (nr2 < 0 || nr2 >= N || nc2 < 0 || nc2 >= N) break;
        if (b[nr2][nc2] === color) { cnt++; step++; }
        else {
          if (b[nr2][nc2] === EMPTY) {
            openB = true;
            var jStep2 = step + 1;
            while (jStep2 <= 5) {
              var jr2 = r - dr * jStep2, jc2 = c - dc * jStep2;
              if (jr2 < 0 || jr2 >= N || jc2 < 0 || jc2 >= N || b[jr2][jc2] !== color) break;
              jumpB++; jStep2++;
            }
          }
          break;
        }
      }
      var opens = (openA ? 1 : 0) + (openB ? 1 : 0);
      var maxJump = cnt + Math.max(jumpA, jumpB);
      if (cnt >= 5) return 150000;
      if (cnt === 4) {
        if (opens === 2) { total += 22000; fourThreat++; }
        else if (opens === 1) { total += 3600; fourThreat++; }
      } else if (maxJump >= 4) {
        total += 3100;
        fourThreat++;
      } else if (cnt === 3) {
        if (opens === 2) { total += 2800; open3++; }
        else if (opens === 1) total += 420;
      } else if (maxJump === 3 && opens === 2) {
        total += 1950;
        open3++;
      } else if (cnt === 2) {
        if (opens === 2) total += 340;
        else if (opens === 1) total += 70;
      } else if (cnt === 1 && opens === 2) {
        total += 18;
      }
    }
    if (fourThreat >= 2) total += 16000;
    if (fourThreat >= 1 && open3 >= 1) total += 14000;
    if (open3 >= 2) total += 9500;
    return total;
  }

  function findBestMove(b, myColor, diffLevel) {
    var oppColor = myColor === BLACK ? WHITE : BLACK;
    var hasAny = false;
    var cands = [];
    for (var r = 0; r < N; r++) {
      for (var c = 0; c < N; c++) {
        if (b[r][c] !== EMPTY) { hasAny = true; continue; }
        if (isCrater(r, c)) continue;
        // Only inspect cells within Manhattan radius 2 of any existing stone
        var near = false;
        for (var dr = -2; dr <= 2 && !near; dr++) {
          for (var dc = -2; dc <= 2; dc++) {
            var nr = r + dr, nc = c + dc;
            if (nr >= 0 && nr < N && nc >= 0 && nc < N && (b[nr][nc] === BLACK || b[nr][nc] === WHITE)) {
              near = true; break;
            }
          }
        }
        if (!near) continue;
        var atk = evalPointForColor(b, r, c, myColor);
        var def = evalPointForColor(b, r, c, oppColor);
        var center = (6 - Math.abs(r - 6)) + (6 - Math.abs(c - 6));
        var score = atk * 1.08 + def * 1.02 + center * 3;
        if (atk >= 150000) score = 999999;
        else if (def >= 150000) score = 500000;
        cands.push({ r: r, c: c, score: score, atk: atk, def: def });
      }
    }
    if (!hasAny) return { r: 6, c: 6, score: 100 };
    if (cands.length === 0) {
      for (var rr = 0; rr < N; rr++) {
        for (var cc = 0; cc < N; cc++) {
          if (b[rr][cc] === EMPTY && !isCrater(rr, cc)) return { r: rr, c: cc, score: 0, atk: 0, def: 0 };
        }
      }
      return null;
    }
    cands.sort(function (a, b2) { return b2.score - a.score; });

    // Immediate O(1) tactical cutoffs: instant 5-in-a-row win or mandatory block!
    if (cands[0].atk >= 150000 || cands[0].def >= 150000) return cands[0];

    // True 2-Ply Alpha-Beta Tactical Lookahead on Master difficulty (<8ms!)
    if (diffLevel === 2 && cands.length > 1) {
      var topK = Math.min(8, cands.length);
      var bestCand = cands[0];
      var bestNet = -99999999;
      for (var ci = 0; ci < topK; ci++) {
        var cd = cands[ci];
        b[cd.r][cd.c] = myColor;
        // Estimate opponent's strongest immediate counter-attack on top neighborhood candidates
        var oppMax = 0;
        var myFollowMax = 0;
        for (var oj = 0; oj < Math.min(14, cands.length); oj++) {
          var oc = cands[oj];
          if (oc.r === cd.r && oc.c === cd.c) continue;
          var oa = evalPointForColor(b, oc.r, oc.c, oppColor);
          if (oa > oppMax) oppMax = oa;
          var ma = evalPointForColor(b, oc.r, oc.c, myColor);
          if (ma > myFollowMax) myFollowMax = ma;
        }
        b[cd.r][cd.c] = EMPTY;
        var net = cd.score + myFollowMax * 0.18 - oppMax * 0.72;
        if (oppMax >= 150000) net -= 400000; // Never walk into opponent's winning 5-in-a-row!
        if (net > bestNet) {
          bestNet = net;
          bestCand = cd;
        }
      }
      return bestCand;
    }

    if (diffLevel === 0 && cands.length > 3 && cands[0].score < 400000) {
      return cands[Math.floor(Math.random() * Math.min(4, cands.length))];
    }
    if (diffLevel === 1 && cands.length > 2 && cands[0].score < 400000) {
      return cands[Math.floor(Math.random() * 2)];
    }
    return cands[0];
  }

  // ==================== ILLUSTRATED INK-WASH RIVAL PORTRAIT & MOMENTUM ====================
  function getCurrentRival() {
    var list = L.rivals || [{ id: 'scholar', minElo: 0, name: 'Master AI', title: '1-Dan', pref: 'balanced', greet: L.calloutSkill }];
    if (state && state.mode === 'boss_rank1') {
      var ch = state.bossChamp || { nickname: L.bossDefaultName || '全服榜一', score: 1880 };
      return {
        id: 'god',
        minElo: 1800,
        name: ch.nickname,
        title: (isCN() ? '榜一擂主 · ' : '#1 Boss · ') + ch.score,
        pref: 'flip',
        greet: L.calloutBossRank1Fmt ? L.calloutBossRank1Fmt(ch.nickname, ch.score) : L.calloutSkill
      };
    }
    if (state && state.mode === 'gauntlet') {
      var gWave = state.gauntletWave || 1;
      var gRival = list[(gWave - 1) % list.length];
      return {
        id: gRival.id,
        minElo: 0,
        name: gRival.name,
        title: (isCN() ? ('无尽第' + gWave + '波') : ('Wave ' + gWave)),
        pref: gRival.pref,
        greet: isCN() ? ('无尽宗师连战第 ' + gWave + ' 波！敢接我这一局吗？') : ('Endless Gauntlet Wave ' + gWave + '! Ready to clash?')
      };
    }
    if (state && state.mode === 'skill' && D.ACADEMIES.length) {
      var ac = D.ACADEMIES[state.academyIdx] || D.ACADEMIES[0];
      for (var ai = 0; ai < list.length; ai++) {
        if (list[ai].id === ac.rivalId) return list[ai];
      }
    }
    var picked = list[0];
    for (var i = 0; i < list.length; i++) {
      if (career.elo >= list[i].minElo) picked = list[i];
    }
    return picked;
  }

  function refreshChampionInfo() {
    if (B.getTopChampion) {
      B.getTopChampion(1).then(function (c) {
        if (c && c.ok && c.nickname) {
          state.bossChamp = {
            nickname: String(c.nickname).slice(0, 14),
            score: Number(c.score || 1880),
            scoreNote: c.scoreNote || ''
          };
          if (elChampTitle) {
            elChampTitle.textContent = (isCN() ? '当前榜一：' : 'Reigning #1: ') + state.bossChamp.nickname + ' (' + state.bossChamp.score + (isCN() ? '分)' : ' Elo)');
          }
          if (state.mode === 'boss_rank1') syncUI();
        }
      });
    }
    if (B.checkAuthorFollow) {
      B.checkAuthorFollow().then(function (st) {
        var active = !!(st && st.supported && st.hasBonus);
        state.hasFollowPerk = active;
        if (elFollowTag) {
          if (active) {
            elFollowTag.textContent = isCN() ? '老粉彩蛋已激活' : 'Supporter Egg Active';
            elFollowTag.classList.remove('is-hidden');
          } else {
            elFollowTag.classList.add('is-hidden');
          }
        }
      });
    }
  }

  function getActiveTrialSpec() {
    var ac = D.ACADEMIES[state.academyIdx] || D.ACADEMIES[0];
    var tier = (ac && ac.tiers && ac.tiers[state.trialTierIdx]) || { tier: 1, name_cn: '初试', name_en: 'Tier I', diff: 2, aiStartQi: 2, skillAggro: 0.65, seals: 55, eloGain: 28 };
    return { ac: ac, tier: tier };
  }

  function pickQuip(key) {
    var arr = L.quips && L.quips[key];
    if (!arr || !arr.length) return '';
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function setRivalState(mood, quip) {
    state.rivalMood = mood || 'calm';
    if (quip) state.rivalQuip = quip;
    drawRivalPortrait(getCurrentRival().id, state.rivalMood);
  }

  function drawRivalPortrait(rivalId, mood) {
    if (!rivalCtx) return;
    if (isAnyPvp() || isOnlineMode()) {
      var pvKey = 'pvp_' + state.turn + '_' + state.mode;
      if (state.lastRivalKey === pvKey) return;
      state.lastRivalKey = pvKey;
      var pg = rivalCtx;
      pg.clearRect(0, 0, 112, 112);
      var bg = pg.createRadialGradient(56, 56, 8, 56, 56, 62);
      bg.addColorStop(0, isOnlineMode() ? '#11332c' : '#2a1d13');
      bg.addColorStop(1, '#100a07');
      pg.fillStyle = bg;
      pg.fillRect(0, 0, 112, 112);
      pg.strokeStyle = isOnlineMode() ? '#34d399' : (state.turn === BLACK ? '#fde047' : '#e2e8f0');
      pg.lineWidth = 2.6;
      pg.beginPath(); pg.arc(56, 46, 38, 0, Math.PI * 2); pg.stroke();
      var bs = pg.createRadialGradient(36, 36, 3, 41, 41, 19);
      bs.addColorStop(0, '#64748b'); bs.addColorStop(0.5, '#1e293b'); bs.addColorStop(1, '#020617');
      pg.fillStyle = bs; pg.beginPath(); pg.arc(41, 41, 18, 0, Math.PI * 2); pg.fill();
      pg.strokeStyle = state.turn === BLACK ? '#fde047' : 'rgba(255,255,255,0.28)';
      pg.lineWidth = state.turn === BLACK ? 2.4 : 1.2; pg.stroke();
      var ws = pg.createRadialGradient(66, 48, 3, 71, 53, 19);
      ws.addColorStop(0, '#ffffff'); ws.addColorStop(0.65, '#f1eadc'); ws.addColorStop(1, '#b8ab94');
      pg.fillStyle = ws; pg.beginPath(); pg.arc(71, 53, 18, 0, Math.PI * 2); pg.fill();
      pg.strokeStyle = state.turn === WHITE ? '#fde047' : 'rgba(255,255,255,0.65)';
      pg.lineWidth = state.turn === WHITE ? 2.4 : 1.2; pg.stroke();
      pg.fillStyle = 'rgba(10, 7, 5, 0.92)';
      pg.fillRect(14, 86, 84, 21);
      pg.strokeStyle = isOnlineMode() ? 'rgba(52, 211, 153, 0.75)' : 'rgba(253, 224, 71, 0.65)';
      pg.lineWidth = 1.4;
      pg.strokeRect(14, 86, 84, 21);
      pg.fillStyle = isOnlineMode() ? '#6ee7b7' : '#fde68a';
      pg.font = 'bold 12px sans-serif';
      pg.textAlign = 'center';
      pg.textBaseline = 'middle';
      pg.fillText(isOnlineMode() ? 'LIVE 1v1' : '2P VS', 56, 97);
      return;
    }
    var mImg = masterImgs[rivalId];
    var hasArt = !!(mImg && mImg.complete && mImg.naturalWidth > 0);
    var key = rivalId + '_' + mood + '_' + state.mode + '_' + (hasArt ? '1' : '0');
    if (state.lastRivalKey === key) return;
    state.lastRivalKey = key;

    var g = rivalCtx;
    g.clearRect(0, 0, 112, 112);

    if (hasArt) {
      g.drawImage(mImg, 0, 0, 112, 112);

      // Subtle cinematic bottom rim shading + dynamic mood aura lighting
      var botShade = g.createLinearGradient(0, 74, 0, 112);
      botShade.addColorStop(0, 'rgba(6, 10, 14, 0)');
      botShade.addColorStop(1, 'rgba(6, 10, 14, 0.42)');
      g.fillStyle = botShade;
      g.fillRect(0, 74, 112, 38);

      var rimCol = 'rgba(245, 208, 108, 0.55)';
      if (mood === 'rage') {
        var rg = g.createRadialGradient(56, 56, 26, 56, 56, 64);
        rg.addColorStop(0, 'rgba(220, 38, 38, 0)');
        rg.addColorStop(1, 'rgba(220, 38, 38, 0.46)');
        g.fillStyle = rg;
        g.fillRect(0, 0, 112, 112);
        rimCol = 'rgba(248, 113, 113, 0.92)';
        // Crisp anime anger-vein pop in upper-right corner
        g.strokeStyle = '#ef4444';
        g.lineWidth = 2.8;
        g.lineCap = 'round';
        g.beginPath();
        g.moveTo(86, 14); g.lineTo(91, 19); g.lineTo(86, 24);
        g.moveTo(98, 14); g.lineTo(93, 19); g.lineTo(98, 24);
        g.stroke();
      } else if (mood === 'shock') {
        var sg = g.createRadialGradient(56, 56, 24, 56, 56, 64);
        sg.addColorStop(0, 'rgba(56, 189, 248, 0)');
        sg.addColorStop(1, 'rgba(56, 189, 248, 0.42)');
        g.fillStyle = sg;
        g.fillRect(0, 0, 112, 112);
        rimCol = 'rgba(125, 211, 252, 0.95)';
        // Stylized anime sweat-drop in upper-right corner
        g.fillStyle = '#38bdf8';
        g.strokeStyle = '#e0f2fe';
        g.lineWidth = 1.6;
        g.beginPath();
        g.moveTo(92, 12);
        g.quadraticCurveTo(100, 24, 92, 30);
        g.quadraticCurveTo(84, 24, 92, 12);
        g.fill();
        g.stroke();
      } else if (mood === 'smug') {
        rimCol = 'rgba(253, 224, 71, 0.92)';
      } else if (mood === 'alert') {
        rimCol = 'rgba(52, 211, 153, 0.85)';
      }
      g.strokeStyle = rimCol;
      g.lineWidth = 4;
      g.strokeRect(2, 2, 108, 108);
      return;
    }

    var pal = {
      scholar: { bg1: '#123834', bg2: '#081b1a', robe: '#10b981', trim: '#fde047', hair: '#1e293b' },
      blaze:   { bg1: '#451212', bg2: '#1a0707', robe: '#dc2626', trim: '#fbbf24', hair: '#1c1917' },
      frost:   { bg1: '#0e3044', bg2: '#071420', robe: '#38bdf8', trim: '#e0f2fe', hair: '#334155' },
      god:     { bg1: '#422c0b', bg2: '#170f05', robe: '#f59e0b', trim: '#fef08a', hair: '#f1f5f9' }
    }[rivalId] || { bg1: '#1e293b', bg2: '#0f172a', robe: '#10b981', trim: '#fde047', hair: '#1e293b' };

    // Ink-wash radial halo backdrop
    var bg = g.createRadialGradient(56, 48, 8, 56, 56, 62);
    bg.addColorStop(0, pal.bg1);
    bg.addColorStop(1, pal.bg2);
    g.fillStyle = bg;
    g.fillRect(0, 0, 112, 112);

    // Golden moon / Daoist ink ring behind head
    g.strokeStyle = mood === 'rage' ? 'rgba(239,68,68,0.65)' : (mood === 'shock' ? 'rgba(253,224,71,0.8)' : 'rgba(253,224,71,0.34)');
    g.lineWidth = 2.4;
    g.beginPath(); g.arc(56, 52, 42, 0, Math.PI * 2); g.stroke();

    // Flowing Hanfu shoulders & crossed lapel
    g.fillStyle = pal.robe;
    g.beginPath();
    g.moveTo(16, 112);
    g.quadraticCurveTo(26, 76, 56, 74);
    g.quadraticCurveTo(86, 76, 96, 112);
    g.closePath();
    g.fill();
    g.strokeStyle = pal.trim; g.lineWidth = 3;
    g.beginPath(); g.moveTo(40, 78); g.lineTo(58, 112); g.moveTo(72, 78); g.lineTo(52, 108); g.stroke();

    // Head & warm skin tone
    g.fillStyle = '#f5d0b5';
    g.beginPath(); g.arc(56, 52, 23, 0, Math.PI * 2); g.fill();
    g.strokeStyle = 'rgba(60,30,15,0.45)'; g.lineWidth = 1.6; g.stroke();

    // Hair & Iconic Headgear per Rival!
    g.fillStyle = pal.hair;
    g.beginPath(); g.arc(56, 46, 24, Math.PI * 1.05, Math.PI * 1.95); g.fill();
    if (rivalId === 'scholar') {
      g.fillStyle = '#064e3b'; g.fillRect(42, 16, 28, 12);
      g.fillStyle = '#fde047'; g.fillRect(42, 25, 28, 3);
    } else if (rivalId === 'blaze') {
      g.fillStyle = '#ef4444'; g.fillRect(32, 34, 48, 7);
      g.fillStyle = '#fde047'; g.beginPath(); g.arc(56, 37.5, 4, 0, Math.PI * 2); g.fill();
    } else if (rivalId === 'frost') {
      g.fillStyle = '#0284c7';
      g.beginPath(); g.moveTo(46, 28); g.lineTo(56, 10); g.lineTo(66, 28); g.closePath(); g.fill();
      g.strokeStyle = '#e0f2fe'; g.lineWidth = 1.6; g.stroke();
    } else if (rivalId === 'god') {
      // Flowing Silver Grandmaster Beard + Golden Hairpin!
      g.fillStyle = '#f8fafc';
      g.beginPath(); g.moveTo(41, 63); g.quadraticCurveTo(56, 94, 71, 63); g.quadraticCurveTo(56, 72, 41, 63); g.fill();
      g.fillStyle = '#fde047'; g.fillRect(44, 15, 24, 11);
    }

    // Expressive Mood Eyes & Brows (calm | alert | smug | rage | shock)
    g.strokeStyle = '#1e1b18';
    g.fillStyle = '#1e1b18';
    g.lineWidth = 2.4;
    g.lineCap = 'round';
    if (mood === 'shock') {
      // Wide shocked eyes + sweat drop + open O mouth!
      g.fillStyle = '#ffffff';
      g.beginPath(); g.arc(46, 51, 5.5, 0, Math.PI * 2); g.arc(66, 51, 5.5, 0, Math.PI * 2); g.fill();
      g.stroke();
      g.fillStyle = '#0f172a';
      g.beginPath(); g.arc(46, 51, 2.2, 0, Math.PI * 2); g.arc(66, 51, 2.2, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#38bdf8';
      g.beginPath(); g.moveTo(84, 34); g.quadraticCurveTo(89, 44, 84, 48); g.quadraticCurveTo(79, 44, 84, 34); g.fill();
      g.fillStyle = '#991b1b';
      g.beginPath(); g.ellipse(56, 65, 5, 6, 0, 0, Math.PI * 2); g.fill();
    } else if (mood === 'rage') {
      // Sharp angled angry brows + blazing eyes + red anger vein!
      g.beginPath(); g.moveTo(39, 43); g.lineTo(52, 48); g.moveTo(73, 43); g.lineTo(60, 48); g.stroke();
      g.fillStyle = '#dc2626';
      g.beginPath(); g.arc(46, 52, 3.2, 0, Math.PI * 2); g.arc(66, 52, 3.2, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#ef4444'; g.lineWidth = 2.2;
      g.beginPath(); g.moveTo(80, 28); g.lineTo(84, 32); g.lineTo(80, 36); g.moveTo(88, 28); g.lineTo(84, 32); g.lineTo(88, 36); g.stroke();
      g.strokeStyle = '#7f1d1d';
      g.beginPath(); g.arc(56, 67, 6, Math.PI * 1.15, Math.PI * 1.85); g.stroke();
    } else if (mood === 'smug') {
      // Confident half-lidded eyes + cocky smirk
      g.beginPath(); g.moveTo(40, 46); g.lineTo(52, 46); g.moveTo(60, 45); g.lineTo(72, 44); g.stroke();
      g.beginPath(); g.arc(46, 52, 2.8, 0, Math.PI * 2); g.arc(66, 52, 2.8, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.moveTo(49, 63); g.quadraticCurveTo(59, 67, 65, 60); g.stroke();
    } else if (mood === 'alert') {
      // Focused intense brows
      g.beginPath(); g.moveTo(40, 44); g.lineTo(51, 46); g.moveTo(72, 44); g.lineTo(61, 46); g.stroke();
      g.beginPath(); g.arc(46, 52, 3.2, 0, Math.PI * 2); g.arc(66, 52, 3.2, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.moveTo(50, 64); g.lineTo(62, 64); g.stroke();
    } else {
      // Serene calm master expression
      g.beginPath(); g.moveTo(40, 45); g.quadraticCurveTo(46, 42, 52, 45); g.moveTo(60, 45); g.quadraticCurveTo(66, 42, 72, 45); g.stroke();
      g.beginPath(); g.arc(46, 52, 2.8, 0, Math.PI * 2); g.arc(66, 52, 2.8, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.moveTo(50, 63); g.quadraticCurveTo(56, 66, 62, 63); g.stroke();
    }
  }

  function renderQiOrbs(container, count, cap) {
    if (!container) return;
    var maxN = cap || 5;
    container.innerHTML = '';
    for (var i = 0; i < maxN; i++) {
      var dot = document.createElement('span');
      dot.className = 'qi-orb' + (i < count ? ' is-on' : '');
      container.appendChild(dot);
    }
  }

  function isPuzzleSkillMode() {
    if (state.mode !== 'puzzle') return false;
    var pz = PUZZLES[state.puzzleIdx];
    return !!(pz && pz.skillPuzzle);
  }

  function updateBoardMomentumAndThreats() {
    var bestB = 0;
    var bestW = 0;
    var threatSpot = null;
    for (var r = 0; r < N; r++) {
      for (var c = 0; c < N; c++) {
        if (state.board[r][c] !== EMPTY) continue;
        var near = false;
        for (var dr = -1; dr <= 1 && !near; dr++) {
          for (var dc = -1; dc <= 1; dc++) {
            var nr = r + dr, nc = c + dc;
            if (nr >= 0 && nr < N && nc >= 0 && nc < N && (state.board[nr][nc] === BLACK || state.board[nr][nc] === WHITE)) {
              near = true; break;
            }
          }
        }
        if (!near) continue;
        var ba = evalPointForColor(state.board, r, c, BLACK);
        var wa = evalPointForColor(state.board, r, c, WHITE);
        if (ba > bestB) { bestB = ba; if (ba >= 150000) threatSpot = { r: r, c: c, color: BLACK }; }
        if (wa > bestW) { bestW = wa; if (wa >= 150000) threatSpot = { r: r, c: c, color: WHITE }; }
      }
    }
    state.threatCell = threatSpot;
    var diff = Math.log(bestB + 50) - Math.log(bestW + 50);
    state.momentumPct = Math.max(15, Math.min(85, Math.round(50 + diff * 9)));
    if (elMomBlack) elMomBlack.style.width = state.momentumPct + '%';
    if (elMomWhite) elMomWhite.style.width = (100 - state.momentumPct) + '%';
    if (elMomLabel) {
      if (state.momentumPct >= 58) elMomLabel.textContent = L.momBlack + ' ' + state.momentumPct + '%';
      else if (state.momentumPct <= 42) elMomLabel.textContent = L.momWhite + ' ' + (100 - state.momentumPct) + '%';
      else elMomLabel.textContent = L.momEven;
    }
    SFX.setBgmMode((threatSpot || bestB >= 2800 || bestW >= 2800) ? 'tense' : 'zen');
    return { bestB: bestB, bestW: bestW, threatSpot: threatSpot };
  }

  function spawnFx(obj) {
    if (state.fxEffects.length >= 8) state.fxEffects.shift();
    state.fxEffects.push(obj);
  }

  function findStrongestEnemyStone(b, targetColor) {
    var best = null;
    var bestScore = -1;
    for (var r = 0; r < N; r++) {
      for (var c = 0; c < N; c++) {
        if (b[r][c] !== targetColor) continue;
        b[r][c] = EMPTY;
        var val = evalPointForColor(b, r, c, targetColor);
        b[r][c] = targetColor;
        if (val > bestScore) { bestScore = val; best = { r: r, c: c, score: val }; }
      }
    }
    return best;
  }

  function countColorStones(b, color) {
    var n = 0;
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) if (b[r][c] === color) n++;
    return n;
  }

  // ==================== UI & MODE MANAGEMENT ====================
  function syncStaticLocale() {
    tabSkill.textContent = L.modeSkill;
    tabPuzzle.textContent = L.modePuzzle;
    if (tabHall && tabHall.childNodes[0]) tabHall.childNodes[0].nodeValue = L.modeHall;
    tabClassic.textContent = L.modeClassic;
    document.getElementById('sk-blow-name').textContent = L.skBlow;
    document.getElementById('sk-blow-cost').textContent = L.skBlowSub;
    document.getElementById('sk-seal-name').textContent = L.skSeal;
    document.getElementById('sk-seal-cost').textContent = L.skSealSub;
    document.getElementById('sk-flip-name').textContent = L.skFlip;
    document.getElementById('sk-flip-cost').textContent = L.skFlipSub;
    document.getElementById('sk-double-name').textContent = L.skDouble;
    document.getElementById('sk-eye-name').textContent = L.skEye;
    btnPzPrev.textContent = L.pzPrev;
    if (btnPzList) btnPzList.textContent = L.pzListBtn;
    btnPzHint.textContent = L.pzHint;
    btnPzReset.textContent = L.pzReset;
    btnPzNext.textContent = L.pzNext;
    btnUndo.textContent = L.undoBtn;
    btnRestart.textContent = L.restartBtn;
    btnRevReport.textContent = L.revReportBtn;
    btnRevAgain.textContent = L.againBtn;
    if (btnPziPrev) btnPziPrev.textContent = isCN() ? '上关' : 'Prev';
    if (btnPziList) btnPziList.textContent = isCN() ? '选关' : 'List';
    if (btnPziHint) btnPziHint.textContent = isCN() ? '天眼' : 'Hint';
    if (btnPziReset) btnPziReset.textContent = isCN() ? '重摆' : 'Reset';
    if (btnPziNext) btnPziNext.textContent = isCN() ? '下关' : 'Next';
    if (btnCcOk) btnCcOk.textContent = isCN() ? '确认落子' : 'Confirm';
    if (btnCcCancel) btnCcCancel.textContent = isCN() ? '取消' : 'Cancel';
    if (btnHallClose) btnHallClose.textContent = L.closeBtn;
    if (btnTowerClose) btnTowerClose.textContent = L.closeBtn;
  }

  function showEmoteBubble(txt) {
    if (!elEmoteBubble || !txt) return;
    elEmoteBubble.textContent = txt;
    elEmoteBubble.classList.remove('is-hidden');
    if (state.emoteTimer) clearTimeout(state.emoteTimer);
    state.emoteTimer = setTimeout(function () {
      elEmoteBubble.classList.add('is-hidden');
    }, 2400);
  }

  function pushRewindSnap() {
    if (state.mode === 'puzzle') {
      var pzNow = PUZZLES[state.puzzleIdx];
      if (!pzNow || !pzNow.rewindPrev) return;
    }
    if (state.rewindStack.length >= 14) state.rewindStack.shift();
    state.rewindStack.push({
      board: cloneBoard(state.board),
      p1Qi: state.p1Qi,
      p2Qi: state.p2Qi,
      p1Moves: state.p1Moves,
      p2Moves: state.p2Moves,
      moveCount: state.moveCount,
      lastMove: state.lastMove ? [state.lastMove[0], state.lastMove[1]] : null,
      craterCell: state.craterCell ? [state.craterCell[0], state.craterCell[1]] : null,
      wardedCells: {
        1: state.wardedCells[1] ? [state.wardedCells[1][0], state.wardedCells[1][1]] : null,
        2: state.wardedCells[2] ? [state.wardedCells[2][0], state.wardedCells[2][1]] : null
      }
    });
  }

  function canCastSkill(cost, needsEnemy) {
    var allowSkill = isAiSkillMode() || state.mode === 'pvp_skill' || isOnlineMode() || isPuzzleSkillMode();
    if (!allowSkill || state.ended || state.aiDelay >= 0) return false;
    var actCol = activeHumanColor();
    if (isOnlineMode()) {
      if (!state.online || !state.online.connected || state.turn !== state.online.myColor) return false;
    } else if (state.mode !== 'pvp_skill' && state.turn !== BLACK) {
      return false;
    }
    if (state.p1SkillUsedTurn || state.doubleMoveLeft > 0) return false;
    if (getPlayerQi(actCol) < cost) return false;
    if (needsEnemy && countColorStones(state.board, enemyOf(actCol)) === 0) return false;
    return true;
  }

  function canCastSpecificSkill(skId) {
    var actCol = activeHumanColor();
    var foeCol = enemyOf(actCol);
    if (skId === 'blow') return canCastSkill(2, true);
    if (skId === 'seal') return canCastSkill(2, false) && hasEmptyNonCrater(state.board);
    if (skId === 'flip') return canCastSkill(3, true);
    if (skId === 'double') return canCastSkill(getSurgeCost(), false);
    if (skId === 'shift') return canCastSkill(2, false) && hasShiftableStone(state.board, actCol);
    if (skId === 'ward') return canCastSkill(2, false) && countColorStones(state.board, actCol) > 0;
    if (skId === 'swap') return canCastSkill(3, true) && countColorStones(state.board, actCol) > 0 && countColorStones(state.board, foeCol) > 0;
    if (skId === 'rewind') {
      if (state.mode === 'puzzle') {
        var pzRw = PUZZLES[state.puzzleIdx];
        if (!pzRw || !pzRw.rewindPrev) return false;
      }
      var used = state.rewindUsed[actCol] || 0;
      return canCastSkill(3, false) && state.rewindStack.length >= 3 && used < getMaxRewinds(actCol);
    }
    if (skId === 'eye') {
      if (state.moveCount === 0) return false;
      var eyeCost = (isAiSkillMode() && state.freeEyeLeft > 0) ? 0 : 1;
      return canCastSkill(eyeCost, false);
    }
    return false;
  }

  function isValidCoord(v) {
    return typeof v === 'number' && isFinite(v) && Math.floor(v) === v && v >= 0 && v < N;
  }

  function getSkillQiCost(skId) {
    if (skId === 'flip' || skId === 'swap' || skId === 'rewind') return 3;
    if (skId === 'double') return getSurgeCost();
    return 2;
  }

  function shortDisplayName(fullName, isSelf) {
    var narrow = (global.innerWidth || 390) <= 430;
    if (!isCN() && narrow) {
      if (isSelf) return 'You';
      if (/Ink Scholar|Scholar/i.test(fullName)) return 'Scholar';
      if (/Blaze/i.test(fullName)) return 'Blaze';
      if (/Frost/i.test(fullName)) return 'Frost';
      if (/Celestial|Sovereign/i.test(fullName)) return 'Sovereign';
      if (/Champion|Boss/i.test(fullName)) return '#1 Boss';
      return String(fullName || '').slice(0, 9);
    }
    return fullName;
  }

  function checkAndTriggerWard(targetR, targetC, attackerCol, costPaid) {
    var defCol = enemyOf(attackerCol);
    var w = state.wardedCells[defCol];
    if (!w || w[0] !== targetR || w[1] !== targetC) return false;
    state.wardedCells[defCol] = null;
    setPlayerQi(attackerCol, Math.max(0, getPlayerQi(attackerCol) - costPaid));
    var defIsHumanAiMode = isAiSkillMode() && defCol === BLACK;
    var stealQi = (defIsHumanAiMode && (career.skillSeals.ward || 1) >= 4) ? 3 : 2;
    var defCap = (state.mode === 'pvp_skill' || isOnlineMode()) ? 5 : getQiCapFor(defCol);
    setPlayerQi(defCol, Math.min(defCap, getPlayerQi(defCol) + stealQi));
    if (defIsHumanAiMode || isAnyPvp() || (isOnlineMode() && state.online && defCol === state.online.myColor)) {
      career.wardCounters = (career.wardCounters || 0) + 1;
      if (defIsHumanAiMode) {
        var bonusSeals = ((career.skillSeals.ward || 1) - 1) * 15;
        if (bonusSeals > 0) career.seals += bonusSeals;
      }
      saveCareer(career);
    }
    var pos = cellXY(targetR, targetC);
    state.shake = 0.26;
    state.hitstop = 0.05;
    spawnFx({ kind: 'wardReflect', x: pos.x, y: pos.y, life: 0.6, maxLife: 0.6 });
    spawnRing(pos.x, pos.y, '#e0b865', 48);
    spawnParticles(pos.x, pos.y, '#fef08a', 24);
    SFX.playSkill('wardReflect');
    B.haptic('heavy');
    if (defIsHumanAiMode || state.mode === 'puzzle') setRivalState('shock', pickQuip('playerSkillWardReflect'));
    else if (isAiSkillMode() && attackerCol === BLACK) setRivalState('smug', pickQuip('aiSkillCast'));
    showSkillBanner(L.bannerWardReflectFmt ? L.bannerWardReflectFmt(stealQi) : ('COUNTER WARD +' + stealQi + 'Q!'), 1350);
    return true;
  }

  function getSkillLabelName(skId) {
    if (skId === 'blow') return L.skBlow;
    if (skId === 'seal') return L.skSeal;
    if (skId === 'flip') return L.skFlip;
    if (skId === 'double') return L.skDouble;
    if (skId === 'shift') return (L && L.skShift) || '移形换影';
    if (skId === 'ward') return (L && L.skWard) || '斗转星移';
    if (skId === 'swap') return (L && L.skSwap) || '阴阳乾坤';
    if (skId === 'rewind') return (L && L.skRewind) || '时光倒流';
    return L.skEye;
  }

  function getSkillGlyph(skId) {
    var map = { blow: '风', seal: '封', flip: '转', double: '连', shift: '移', ward: '盾', swap: '换', rewind: '回', eye: '眼' };
    return map[skId] || '印';
  }

  function getSkillLabelSub(skId) {
    var actCol = activeHumanColor();
    if (skId === 'blow') return isCN() ? '2气 吹子' : '2Q Blow';
    if (skId === 'seal') return isCN() ? '2气 封格' : '2Q Lock';
    if (skId === 'flip') return isCN() ? '3气 反子' : '3Q Flip';
    if (skId === 'double') return isCN() ? (getSurgeCost() + '气 连二') : (getSurgeCost() + 'Q x2');
    if (skId === 'shift') return isCN() ? '2气 移子' : '2Q Step';
    if (skId === 'ward') return isCN() ? '2气 护盾' : '2Q Ward';
    if (skId === 'swap') return isCN() ? '3气 换子' : '3Q Swap';
    if (skId === 'rewind') {
      var left = Math.max(0, getMaxRewinds(actCol) - (state.rewindUsed[actCol] || 0));
      return left > 0 ? (isCN() ? ('3气 剩' + left) : ('3Q x' + left)) : (isCN() ? '已用尽' : 'Used');
    }
    var freeN = isAiSkillMode() ? state.freeEyeLeft : 0;
    return freeN > 0 ? (isCN() ? ('免×' + freeN) : ('Free×' + freeN)) : (isCN() ? '1气 杀招' : '1Q Best');
  }

  function penalizeAbandonIfRanked() {
    if (state.ended || (state.userMovesThisMatch || 0) < 4) return;
    var isRanked = isAiSkillMode() || (state.mode === 'classic' && state.diff === 2 && !state.usedUndo);
    if (!isRanked) return;
    career.streak = 0;
    career.elo = Math.max(800, career.elo - 6);
    saveCareer(career);
  }

  function syncUI() {
    var isSkill = isAiSkillMode();
    var isBoss = state.mode === 'boss_rank1';
    var isPuzzle = state.mode === 'puzzle';
    var isPvpSkill = state.mode === 'pvp_skill';
    var isPvpPure = state.mode === 'pvp';
    var isPvp = isAnyPvp();
    var isOnline = isOnlineMode();

    tabSkill.classList[isSkill ? 'add' : 'remove']('is-active');
    tabPuzzle.classList[isPuzzle ? 'add' : 'remove']('is-active');
    tabClassic.classList[(state.mode === 'classic' || isPvp || isOnline) ? 'add' : 'remove']('is-active');
    if (dotHall) {
      var playedOnce = (career.matchesPlayed || 0) > 0 || (career.wins || 0) > 0 || (career.losses || 0) > 0 || Object.keys(career.solvedPuzzles || {}).length > 0;
      var anyAction = playedOnce && (countClaimableBounties() > 0 || hasAffordableSeal() || hasAffordableSkin());
      dotHall.classList[anyAction ? 'remove' : 'add']('is-hidden');
    }
    if (pillDaily) {
      pillDaily.textContent = (L && L.hudDailyPill) || (isCN() ? '今日天局' : 'Daily');
      if (dotDaily) {
        var dDoneNow = getDailyEndgameInfo().doneToday;
        dotDaily.classList[dDoneNow ? 'add' : 'remove']('is-hidden');
        pillDaily.appendChild(dotDaily);
      }
    }
    if (pillDeck) {
      pillDeck.textContent = (L && L.hudDeckPill) || (isCN() ? '8选4换招' : 'Deck 4/8');
    }
    if (iconSndOn && iconSndOff) {
      var isM = SFX.isMuted();
      iconSndOn.classList[isM ? 'add' : 'remove']('is-hidden');
      iconSndOff.classList[isM ? 'remove' : 'add']('is-hidden');
    }

    if (elTabletopStage) {
      elTabletopStage.classList[isTabletopFlipped() ? 'add' : 'remove']('is-flipped');
    }
    var modalList = [modalHall, modalTower, modalResult, modalRank, modalDuel, modalEmote];
    for (var mli = 0; mli < modalList.length; mli++) {
      if (modalList[mli]) modalList[mli].classList[isTabletopFlipped() ? 'add' : 'remove']('is-flipped-modal');
    }
    if (btnTabletop) {
      btnTabletop.classList[isPvp ? 'remove' : 'add']('is-hidden');
      btnTabletop.classList[state.tabletopFlip ? 'add' : 'remove']('is-active');
    }
    if (btnEmote) {
      btnEmote.classList[isOnline ? 'remove' : 'add']('is-hidden');
    }

    var showReviewDock = state.ended;
    var showSkillInPuzzle = isPuzzleSkillMode();
    var compactSkillPz = showSkillInPuzzle && !showReviewDock && ((global.innerWidth || 390) <= 420 || (global.innerHeight || 844) <= 700);
    if (document && document.body && document.body.classList) {
      document.body.classList[compactSkillPz ? 'add' : 'remove']('is-skill-puzzle-compact');
    }
    if (pzInlineBar) pzInlineBar.classList[compactSkillPz ? 'remove' : 'add']('is-hidden');
    skillDock.classList[((isSkill || isPvpSkill || isOnline || showSkillInPuzzle) && !showReviewDock) ? 'remove' : 'add']('is-hidden');
    puzzleDock.classList[(isPuzzle && !showReviewDock && !compactSkillPz) ? 'remove' : 'add']('is-hidden');
    classicDock.classList[((state.mode === 'classic' || isPvpPure) && !showReviewDock) ? 'remove' : 'add']('is-hidden');
    reviewDock.classList[showReviewDock ? 'remove' : 'add']('is-hidden');
    if (showReviewDock) {
      btnRevAgain.textContent = (state.mode === 'gauntlet' && state.winner === BLACK)
        ? (isCN() ? ('下一波 · 第' + ((state.gauntletWave || 1) + 1) + '波 →') : ('Next Wave ' + ((state.gauntletWave || 1) + 1) + ' →'))
        : ((isPuzzle && state.winner === BLACK && !state.dailyMode) ? L.nextPuzzleBtn : (state.nextTrialAcIdx !== null ? L.nextTrialBtn : L.againBtn));
    }
    if (elConfirmChip) {
      elConfirmChip.classList[(state.pendingConfirmCell && !state.ended) ? 'remove' : 'add']('is-hidden');
    }

    if (btnPvpToggle) btnPvpToggle.textContent = isPvpPure ? (L.modeTogglePvpSkill || L.modeToggleClassic) : L.modeTogglePvp;
    btnDiff.classList[isPvp ? 'add' : 'remove']('is-hidden');
    btnDiff.textContent = L.diffPrefix + L.diffs[state.diff];
    btnUndo.disabled = !state.history.length || state.ended || state.aiDelay >= 0;

    var curRival = getCurrentRival();
    var trialSpec = getActiveTrialSpec();
    var qiCap = getMaxQiCap();
    if (isOnline && state.online) {
      var myIsBlack = state.online.myColor === BLACK;
      elP1Name.textContent = myIsBlack ? shortDisplayName(L.p1You, true) : shortDisplayName(state.online.opponentName || L.p1Black, false);
      elP2Name.textContent = !myIsBlack ? shortDisplayName(L.p1You.replace('黑棋', '白棋').replace('Black', 'White'), true) : shortDisplayName(state.online.opponentName || L.p2White, false);
    } else {
      elP1Name.textContent = isPvpSkill ? (isCN() ? '黑方P1' : 'P1') : (isPvpPure ? (isCN() ? '黑棋方' : 'Black') : shortDisplayName(L.p1You, true));
      elP2Name.textContent = isPvpSkill ? (isCN() ? '白方P2' : 'P2') : (isPvpPure ? (isCN() ? '白棋方' : 'White') : (isBoss ? (L.p2BossShort || '#1 Boss') : (isSkill ? shortDisplayName(curRival.name, false) : (isCN() ? '棋圣 AI' : 'Master'))));
    }
    var showQi = isSkill || isPvpSkill || isOnline || showSkillInPuzzle;
    elP1Qi.textContent = showQi ? L.qiFmt(state.p1Qi, (isPvpSkill || isOnline) ? 5 : qiCap) : (isCN() ? '先手黑' : 'First');
    elP2Qi.textContent = (isSkill || isPvpSkill || isOnline) ? L.qiFmt(state.p2Qi, 5) : (isCN() ? '后手白' : 'Second');
    if (elP1Orbs) {
      elP1Orbs.classList[showQi ? 'remove' : 'add']('is-hidden');
      if (showQi) renderQiOrbs(elP1Orbs, state.p1Qi, (isPvpSkill || isOnline) ? 5 : qiCap);
    }
    if (elP2Orbs) {
      elP2Orbs.classList[(isSkill || isPvpSkill || isOnline) ? 'remove' : 'add']('is-hidden');
      if (isSkill || isPvpSkill || isOnline) renderQiOrbs(elP2Orbs, state.p2Qi, 5);
    }
    elRankPill.textContent = getRankTitle(career.elo) + ' · ' + career.elo;
    if (elSealPill) elSealPill.textContent = L.sealsPillFmt(career.seals);

    // Sync Rival Stage header
    if (elRivalName && elRivalTag) {
      if (isPuzzle) {
        var pzHead = PUZZLES[state.puzzleIdx] || PUZZLES[0];
        var leftMoves = Math.max(0, (pzHead.maxMoves || 3) - state.p1Moves);
        elRivalName.textContent = (state.dailyMode ? (L.hallDailyTag + ' · ') : ((state.puzzleIdx + 1) + '/' + PUZZLES.length + ' ')) + (isCN() ? pzHead.title_cn : pzHead.title_en);
        elRivalTag.textContent = (state.ended && state.winner === BLACK)
          ? (L.pzSolvedTag || 'SOLVED')
          : ((pzHead.skillPuzzle ? L.pzSkillTag : L.pzPureTag) + '·' + L.pzBudgetFmt(leftMoves));
        if (elMomLabel) elMomLabel.classList.add('is-hidden');
      } else if (isOnline && state.online) {
        var remS = typeof state.online.turnLeftSec === 'number' ? state.online.turnLeftSec : 20;
        elRivalName.textContent = state.online.isGhost
          ? (L.onlineGhostReadyFmt ? L.onlineGhostReadyFmt(state.online.opponentName || 'Master') : ('Quick Match · ' + (state.online.opponentName || 'Master')))
          : L.onlineReadyFmt(state.online.roomCode, state.online.opponentName || 'Friend');
        elRivalTag.textContent = state.online.reconnectSec > 0
          ? L.onlineReconnFmt(Math.ceil(state.online.reconnectSec))
          : L.onlineTimerFmt(Math.max(0, Math.ceil(remS)));
        if (elMomLabel) elMomLabel.classList.remove('is-hidden');
      } else if (isPvpSkill) {
        elRivalName.textContent = isCN() ? '双人同屏 · 技能乱斗' : '2P Arcane Brawl';
        elRivalTag.textContent = (state.turn === BLACK ? (isCN() ? '黑方回合' : 'P1 Turn') : (isCN() ? '白方回合' : 'P2 Turn')) + (state.tabletopFlip ? (isCN() ? ' · 翻转' : ' · Flip') : '');
        if (elMomLabel) elMomLabel.classList.remove('is-hidden');
      } else if (isPvpPure) {
        elRivalName.textContent = isCN() ? '双人同屏对弈' : '2P Pass & Play';
        elRivalTag.textContent = isCN() ? (state.tabletopFlip ? '纯棋·翻转' : '纯棋') : (state.tabletopFlip ? 'Pure · Flip' : 'Pure');
        if (elMomLabel) elMomLabel.classList.remove('is-hidden');
      } else if (isBoss) {
        elRivalName.textContent = curRival.name;
        elRivalTag.textContent = curRival.title;
        if (elMomLabel) elMomLabel.classList.remove('is-hidden');
      } else if (isSkill && trialSpec.ac) {
        elRivalName.textContent = curRival.name + ' · ' + tName(trialSpec.tier);
        elRivalTag.textContent = tShort(trialSpec.ac);
        if (elMomLabel) elMomLabel.classList.remove('is-hidden');
      } else {
        elRivalName.textContent = curRival.name;
        elRivalTag.textContent = curRival.title;
        if (elMomLabel) elMomLabel.classList.remove('is-hidden');
      }
    }
    drawRivalPortrait(curRival.id, state.rivalMood);

    badgeP1.classList[!state.ended && state.turn === BLACK ? 'add' : 'remove']('is-turn');
    badgeP2.classList[!state.ended && state.turn === WHITE ? 'add' : 'remove']('is-turn');

    if (state.ended) {
      var myWinOnline = isOnline && state.online && state.winner === state.online.myColor;
      elTurn.textContent = isOnline
        ? (state.winner === 0 ? L.drawStamp : (myWinOnline ? L.winStamp : L.loseStamp))
        : (state.winner === BLACK ? L.winStamp : (state.winner === WHITE ? (isPvp ? L.winStamp : L.loseStamp) : L.drawStamp));
    } else if (state.doubleMoveLeft > 0) {
      elTurn.textContent = L.turnDouble;
    } else if (isOnline && state.online) {
      var curTurnSec = typeof state.online.turnLeftSec === 'number' ? state.online.turnLeftSec : 20;
      var secTxt = ' (' + Math.max(0, Math.ceil(curTurnSec)) + 's)';
      elTurn.textContent = (state.turn === state.online.myColor ? L.onlineYourTurn : L.onlineOppTurn) + secTxt;
    } else if (state.turn === WHITE && !isPvp) {
      elTurn.textContent = L.turnAI;
    } else {
      elTurn.textContent = state.turn === BLACK ? L.turnBlack : L.turnWhite;
    }

    // Dynamic 8-Choose-4 Deck Skill Dock (slots 0..3) + Fixed Slot 5 Oracle!
    // Replace silent disabled buttons with clickable .is-charging state + live Qi progress bar + seal glyph!
    var actColBar = activeHumanColor();
    var actQiNow = getPlayerQi(actColBar);
    var deck = getActiveDeck();
    for (var dsi = 0; dsi < 4; dsi++) {
      var skId = deck[dsi];
      var sBtn = slotBtns[dsi];
      if (!sBtn) continue;
      sBtn.setAttribute('data-skill', skId);
      sBtn.disabled = false;
      var glyphEl = sBtn.querySelector('.sk-seal-glyph');
      if (glyphEl) glyphEl.textContent = getSkillGlyph(skId);
      if (slotNameEls[dsi]) slotNameEls[dsi].textContent = getSkillLabelName(skId);
      if (slotCostEls[dsi]) slotCostEls[dsi].textContent = getSkillLabelSub(skId);
      var readyNow = canCastSpecificSkill(skId);
      sBtn.classList[readyNow ? 'add' : 'remove']('is-ready');
      sBtn.classList[!readyNow ? 'add' : 'remove']('is-charging');
      sBtn.classList[state.armedSkill === skId ? 'add' : 'remove']('is-armed');
      var fillEl = sBtn.querySelector('.sk-qi-fill');
      if (fillEl) {
        var reqQ = getSkillQiCost(skId);
        fillEl.style.width = Math.min(100, Math.round((actQiNow / reqQ) * 100)) + '%';
      }
    }

    var elEyeCost = document.getElementById('sk-eye-cost');
    if (elEyeCost) elEyeCost.textContent = getSkillLabelSub('eye');
    if (skEye) {
      skEye.classList[isPuzzle ? 'add' : 'remove']('is-hidden');
      skEye.disabled = false;
      var eyeReady = !isPuzzle && canCastSpecificSkill('eye');
      skEye.classList[eyeReady ? 'add' : 'remove']('is-ready');
      skEye.classList[!eyeReady ? 'add' : 'remove']('is-charging');
      var eFill = skEye.querySelector('.sk-qi-fill');
      if (eFill) {
        var eReq = (isAiSkillMode() && state.freeEyeLeft > 0) ? 0 : 1;
        eFill.style.width = (state.moveCount === 0 ? 0 : (eReq === 0 ? 100 : Math.min(100, actQiNow * 100))) + '%';
      }
    }
    if (elMomTrack) elMomTrack.classList[isPuzzle ? 'add' : 'remove']('is-hidden');

    if (state.armedSkill === 'blow') {
      elCallout.textContent = L.calloutArmedBlow;
      elCallout.classList.add('is-armed');
    } else if (state.armedSkill === 'seal') {
      elCallout.textContent = L.calloutArmedSeal;
      elCallout.classList.add('is-armed');
    } else if (state.armedSkill === 'flip') {
      elCallout.textContent = L.calloutArmedFlip;
      elCallout.classList.add('is-armed');
    } else if (state.armedSkill === 'shift') {
      elCallout.textContent = state.skillOriginCell ? L.calloutArmedShift2 : L.calloutArmedShift1;
      elCallout.classList.add('is-armed');
    } else if (state.armedSkill === 'ward') {
      elCallout.textContent = L.calloutArmedWard;
      elCallout.classList.add('is-armed');
    } else if (state.armedSkill === 'swap') {
      elCallout.textContent = state.skillOriginCell ? L.calloutArmedSwap2 : L.calloutArmedSwap1;
      elCallout.classList.add('is-armed');
    } else {
      elCallout.classList.remove('is-armed');
      if (state.ended) {
        elCallout.textContent = L.calloutReview;
      } else if (state.hintCell && (isSkill || isPvpSkill || isOnline)) {
        elCallout.textContent = L.calloutEye;
      } else if (isPuzzle) {
        var pz = PUZZLES[state.puzzleIdx] || PUZZLES[0];
        elCallout.textContent = (pz.skillPuzzle && (isCN() ? pz.tip_cn : pz.tip_en))
          || (state.dailyMode ? L.dailyBannerFmt(isCN() ? pz.title_cn : pz.title_en) : L.pzBannerFmt(state.puzzleIdx + 1, PUZZLES.length, isCN() ? pz.title_cn : pz.title_en));
      } else if (isOnline && state.online) {
        elCallout.textContent = state.rivalQuip || (state.turn === state.online.myColor ? L.onlineYourTurn : L.onlineOppTurn);
      } else if (isPvpSkill) {
        elCallout.textContent = L.calloutPvpSkill || L.calloutPvp;
      } else if (isSkill) {
        elCallout.textContent = state.rivalQuip || curRival.greet || L.calloutSkill;
      } else if (isPvpPure) {
        elCallout.textContent = L.calloutPvp;
      } else if (state.usedUndo) {
        elCallout.textContent = L.calloutUndoUnranked;
      } else {
        elCallout.textContent = state.rivalQuip || L.calloutClassic;
      }
    }
  }

  function startMatch(modeName, isDaily) {
    var prevMode = state.mode;
    if (career.equippedDeck.length < 4) {
      career.equippedDeck = sanitizeDeck(career.equippedDeck);
      saveCareer(career);
    }
    if (modeName) state.mode = modeName;
    if (prevMode === 'online_skill' && state.mode !== 'online_skill') {
      if (state.onlineTransport && typeof state.onlineTransport.leaveRoom === 'function') {
        state.onlineTransport.leaveRoom();
      }
      if (elOnlineStatusBox) elOnlineStatusBox.classList.add('is-hidden');
      state.online = null;
    }
    state.dailyMode = !!isDaily;
    state.nextTrialAcIdx = null;
    state.nextTrialTierIdx = null;
    state.followBonusApplied = false;
    if (state.flipTimer) { clearTimeout(state.flipTimer); state.flipTimer = null; }
    state.visualFlipped = false;
    state.flipLockUntil = 0;
    state.aiPendingStone = false;
    state.hitstop = 0;
    state.pendingConfirmCell = null;
    state.userMovesThisMatch = 0;
    state.milestoneSupportReason = '';
    if (state.bannerTimer) { clearTimeout(state.bannerTimer); state.bannerTimer = null; }
    state.board = emptyBoard();
    state.turn = BLACK;
    state.ended = false;
    state.winner = 0;
    state.winLine = null;
    state.lastMove = null;
    state.history = [];
    state.usedUndo = false;
    state.craterCell = null;
    state.moveCount = 0;
    state.p1Moves = 0;
    state.p2Moves = 0;
    state.lastSkillUsed = '';
    state.lastSkillByColor = { 1: '', 2: '' };
    state.lastResultSummary = null;

    var trialSpec = getActiveTrialSpec();
    var sealLv = career.skillSeals.seal || 1;
    var eyeLv = career.skillSeals.eye || 1;
    if (state.mode === 'pvp_skill' || state.mode === 'online_skill') {
      state.p1Qi = 1;
      state.p2Qi = 2;
    } else if (state.mode === 'boss_rank1') {
      state.p1Qi = sealLv >= 2 ? 2 : 1;
      state.p2Qi = 3;
    } else if (state.mode === 'gauntlet') {
      state.p1Qi = 2;
      state.p2Qi = Math.min(5, 2 + Math.floor((state.gauntletWave || 1) / 2));
    } else {
      state.p1Qi = (state.mode === 'skill' && sealLv >= 2) ? 2 : 1;
      state.p2Qi = (state.mode === 'skill' && trialSpec.tier) ? trialSpec.tier.aiStartQi : 2;
    }
    state.freeEyeLeft = isAiSkillMode() ? (eyeLv >= 5 ? 3 : (eyeLv >= 4 ? 2 : (eyeLv >= 2 ? 1 : 0))) : 0;

    // Synchronous verified supporter easter egg (strictly capped: starting Qi <= 2, excess converts to +1 Free Oracle!)
    if (isAiSkillMode() && state.hasFollowPerk) {
      state.followBonusApplied = true;
      if (state.p1Qi < 2) state.p1Qi += 1;
      else state.freeEyeLeft += 1;
    }

    state.p1SkillUsedTurn = false;
    state.skillsUsedTotal = 0;
    state.puzzleSkillsRun = 0;
    state.armedSkill = null;
    state.skillOriginCell = null;
    state.wardedCells = { 1: null, 2: null };
    state.rewindStack = [];
    state.rewindUsed = { 1: 0, 2: 0 };
    state.doubleMoveLeft = 0;
    state.hintCell = null;
    state.aiDelay = -1;
    state.aimCell = null;
    state.aimPointerId = null;
    state.hoverCell = null;
    state.flyingStones = [];
    state.rings = [];
    state.dropAnims = [];
    state.fxEffects = [];
    state.threatCell = null;
    state.rivalMood = 'calm';
    state.rivalQuip = state.mode === 'online_skill'
      ? (isCN() ? '好友实时联机已连通！20秒快棋，每两手聚 1 气，点右上图标可发江湖传音！' : 'Live 1v1 connected! 20s clock, +1 Qi every 2 moves. Tap the chat icon to taunt!')
      : (getCurrentRival().greet || '');
    state.lastRivalKey = '';
    modalResult.classList.add('is-hidden');
    if (modalHall) modalHall.classList.add('is-hidden');
    if (modalTower) modalTower.classList.add('is-hidden');
    if (modalRank) modalRank.classList.add('is-hidden');
    if (modalDuel) modalDuel.classList.add('is-hidden');
    if (modalEmote) modalEmote.classList.add('is-hidden');
    elSkillBanner.classList.add('is-hidden');
    if (elEmoteBubble) elEmoteBubble.classList.add('is-hidden');
    if (state.mode !== 'online_skill') state.online = null;

    if (state.mode === 'boss_rank1') {
      state.board[3][3] = SEALED;
      state.board[9][9] = SEALED;
      refreshChampionInfo();
    } else if (state.mode === 'gauntlet') {
      var gw = state.gauntletWave || 1;
      if (gw >= 2) { state.board[4][4] = SEALED; state.board[8][8] = SEALED; }
      if (gw >= 4) { state.board[4][8] = SEALED; state.board[8][4] = SEALED; }
    } else if (state.mode === 'skill' && trialSpec.ac && trialSpec.ac.presetStones && trialSpec.ac.presetStones.length) {
      for (var psi = 0; psi < trialSpec.ac.presetStones.length; psi++) {
        var ps = trialSpec.ac.presetStones[psi];
        state.board[ps[0]][ps[1]] = ps[2];
      }
    } else if (state.mode === 'skill' && state.academyIdx === 0 && state.trialTierIdx === 0) {
      // 0-15s FTUE: lively 4-stone opening skirmish + p1Qi=2 so Gust & Seal glow playable at t=0s!
      state.board[6][6] = BLACK;
      state.board[6][5] = WHITE;
      state.board[5][6] = BLACK;
      state.board[5][5] = WHITE;
      state.p1Qi = Math.max(state.p1Qi, 2);
      state.p1Moves = 2;
      state.p2Moves = 2;
      state.moveCount = 4;
      state.lastMove = [5, 5];
    } else if (state.mode === 'puzzle') {
      if (state.dailyMode) {
        var dInf = getDailyEndgameInfo();
        state.puzzleIdx = dInf.pzIdx;
      }
      var pz = PUZZLES[state.puzzleIdx] || PUZZLES[0];
      if (pz.skillPuzzle) state.p1Qi = pz.startQi || 3;
      for (var i = 0; i < pz.stones.length; i++) {
        var st = pz.stones[i];
        state.board[st[0]][st[1]] = st[2];
      }
      if (pz.rewindPrev && Array.isArray(pz.rewindPrev)) {
        // Seed 3 snapshots for Time Rewind puzzles (pops 2 to land on rewindPrev!)
        var prevB = emptyBoard();
        for (var rpi = 0; rpi < pz.rewindPrev.length; rpi++) {
          var rp = pz.rewindPrev[rpi];
          if (rp && isValidCoord(rp[0]) && isValidCoord(rp[1])) prevB[rp[0]][rp[1]] = rp[2];
        }
        var snapPrev = {
          board: prevB, p1Qi: Math.min(5, (pz.startQi || 3)), p2Qi: 2,
          p1Moves: 0, p2Moves: 0, moveCount: 0, lastMove: null, craterCell: null,
          wardedCells: { 1: null, 2: null }
        };
        var snapCur = {
          board: cloneBoard(state.board), p1Qi: state.p1Qi, p2Qi: 2,
          p1Moves: 0, p2Moves: 0, moveCount: 2, lastMove: null, craterCell: null,
          wardedCells: { 1: null, 2: null }
        };
        state.rewindStack = [snapPrev, snapCur, snapCur];
      }
    }

    if (state.followBonusApplied && L.followBonusToast) {
      state.rivalQuip = L.followBonusToast;
    }

    if (!(state.mode === 'puzzle' && state.rewindStack.length >= 3)) {
      pushRewindSnap();
    }
    updateBoardMomentumAndThreats();
    syncUI();
    resize();
  }

  function pushUndoSnapshot() {
    if (state.history.length > 40) state.history.shift();
    state.history.push({
      board: cloneBoard(state.board),
      turn: state.turn,
      lastMove: state.lastMove ? [state.lastMove[0], state.lastMove[1]] : null,
      moveCount: state.moveCount
    });
  }

  function finishMatch(winnerColor) {
    if (state.ended) return;
    state.ended = true;
    state.winner = winnerColor;
    state.aiDelay = -1;
    state.armedSkill = null;
    state.doubleMoveLeft = 0;
    state.aimCell = null;
    state.history = []; // lock undo after match end so ranked ELO cannot be re-farmed

    var isPvp = isAnyPvp();
    var isOnline = isOnlineMode();
    var isBoss = state.mode === 'boss_rank1';
    var isGauntlet = state.mode === 'gauntlet';
    var isPuzzle = state.mode === 'puzzle';
    var playerWon = isOnline && state.online ? (winnerColor === state.online.myColor) : (winnerColor === BLACK);
    state.hitstop = 0.06;
    SFX.playVictory(isPvp ? true : playerWon);
    SFX.setBgmMode('zen');
    B.haptic(playerWon ? 'heavy' : 'medium');
    career.matchesPlayed = (career.matchesPlayed || 0) + 1;
    if (!playerWon && !isPvp && winnerColor === WHITE) career.losses = (career.losses || 0) + 1;
    if (!isPvp && !isOnline) {
      setRivalState(playerWon ? 'shock' : (winnerColor === WHITE ? 'smug' : 'calm'), pickQuip(playerWon ? 'playerWin' : 'aiWin'));
    }
    if (isPvp || isOnline) {
      career.pvpMatches = (career.pvpMatches || 0) + 1;
    }

    // Update ELO, Online ELO (anti-farm capped), Chess Seals, Academy Stars, Gauntlet & Daily Streak
    var rankedMatch = isAiSkillMode() || (state.mode === 'classic' && state.diff === 2 && !state.usedUndo);
    var trialSpec = getActiveTrialSpec();
    var sealHarvestMult = 1 + ((career.skillSeals.flip || 1) - 1) * 0.14;
    var sealsEarned = 0;
    var unlockMsg = '';
    var repeatClear = false;
    var eloCapHit = 0;
    var onlineEloDelta = 0;
    var milestoneReason = '';
    state.nextTrialAcIdx = null;
    state.nextTrialTierIdx = null;

    if (isOnline) {
      var oDay = getLocalDayNum();
      if (career.onlineEloDayNum !== oDay) {
        career.onlineEloDayNum = oDay;
        career.onlineEloToday = 0;
      }
      var curOElo = career.onlineElo || 1000;
      if (playerWon) {
        var availCap = Math.max(0, 88 - (career.onlineEloToday || 0));
        onlineEloDelta = Math.min(22, availCap);
        career.onlineElo = Math.min(3000, curOElo + onlineEloDelta);
        career.onlineEloToday = (career.onlineEloToday || 0) + onlineEloDelta;
        sealsEarned = 45;
      } else if (winnerColor === 0) {
        sealsEarned = 25;
      } else {
        onlineEloDelta = -Math.min(10, Math.max(0, curOElo - 800));
        career.onlineElo = Math.max(800, curOElo + onlineEloDelta);
        sealsEarned = 15;
      }
      addSeals(sealsEarned);
      saveCareer(career);
      if (state.xhsRankAvailable && playerWon && B.submitScore) {
        var oNote = getRankTitle(career.onlineElo) + ' · ' + state.moveCount + (isCN() ? '手' : 'm');
        B.submitScore(2, Math.min(999999, career.onlineElo), oNote);
      }
    } else if (isGauntlet) {
      var gWave = state.gauntletWave || 1;
      if (playerWon) {
        career.wins += 1;
        career.streak += 1;
        if (career.streak > career.bestStreak) career.bestStreak = career.streak;
        if (gWave > (career.bestGauntletWave || 0)) career.bestGauntletWave = gWave;
        sealsEarned = Math.round((40 + gWave * 30) * sealHarvestMult);
        unlockMsg = isCN() ? ('连战告捷！已破第 ' + gWave + ' 波宗师，下波赏金 +' + (40 + (gWave + 1) * 30) + ' 印！') : ('Wave ' + gWave + ' cleared! Next wave bounty increased!');
      } else {
        career.streak = 0;
        sealsEarned = Math.max(15, gWave * 10);
      }
      addSeals(sealsEarned);
      saveCareer(career);
    } else if (rankedMatch) {
      if (playerWon) {
        var bossDayNow = getLocalDayNum();
        var bossFirstToday = isBoss && career.lastBossDayNum !== bossDayNow;
        var streakElo = Math.min(18, career.streak * 3) + (((career.skillSeals.double || 1) - 1) * 2);
        var baseElo = isBoss ? (bossFirstToday ? 55 : 24) : ((state.mode === 'skill' && trialSpec.tier) ? trialSpec.tier.eloGain : 28);
        var capElo = isBoss
          ? Math.min(3000, 1400 + getTotalStars() * 140)
          : ((state.mode === 'skill' && trialSpec.tier && trialSpec.tier.eloCap) ? trialSpec.tier.eloCap : 3000);
        if (career.elo < capElo) {
          career.elo = Math.min(capElo, career.elo + baseElo + streakElo);
        } else {
          eloCapHit = capElo;
        }
        career.streak += 1;
        if (career.streak > career.bestStreak) career.bestStreak = career.streak;
        career.wins += 1;
        if (bossFirstToday) career.lastBossDayNum = bossDayNow;
        var baseSeals = isBoss ? (bossFirstToday ? 120 : 48) : ((state.mode === 'skill' && trialSpec.tier) ? trialSpec.tier.seals : 40);
        sealsEarned = Math.round(baseSeals * sealHarvestMult);
        if (isBoss) milestoneReason = 'boss_dethrone';

        if (state.mode === 'skill' && trialSpec.ac && trialSpec.tier) {
          var prevSt = career.academyStars[trialSpec.ac.id] || 0;
          if (trialSpec.tier.tier > prevSt) {
            career.academyStars[trialSpec.ac.id] = trialSpec.tier.tier;
            if (prevSt < 3 && trialSpec.tier.tier === 3 && !milestoneReason) milestoneReason = 'first_3star';
            if (prevSt === 0 && trialSpec.ac.idx < D.ACADEMIES.length - 1) {
              var nextAc = D.ACADEMIES[trialSpec.ac.idx + 1];
              unlockMsg = L.unlockHallFmt(tName(nextAc));
              state.nextTrialAcIdx = nextAc.idx;
              state.nextTrialTierIdx = 0;
            } else if (trialSpec.tier.tier < 3) {
              state.nextTrialAcIdx = trialSpec.ac.idx;
              state.nextTrialTierIdx = trialSpec.tier.tier;
            }
          } else if (trialSpec.tier.tier < 3 && trialSpec.tier.tier <= prevSt) {
            state.nextTrialAcIdx = trialSpec.ac.idx;
            state.nextTrialTierIdx = trialSpec.tier.tier;
          } else if (trialSpec.ac.idx < D.ACADEMIES.length - 1 && isAcademyUnlocked(trialSpec.ac.idx + 1)) {
            state.nextTrialAcIdx = trialSpec.ac.idx + 1;
            state.nextTrialTierIdx = 0;
          }
        }
      } else if (winnerColor === WHITE) {
        career.elo = Math.max(800, career.elo - 12);
        career.streak = 0;
        sealsEarned = 15;
      } else {
        sealsEarned = 22;
      }
      addSeals(sealsEarned);
      saveCareer(career);
    } else if (isPuzzle && playerWon) {
      var pz = PUZZLES[state.puzzleIdx];
      if (state.dailyMode) {
        var dayNum = getLocalDayNum();
        if (career.lastDailyDayNum !== dayNum) {
          var nextSt = (career.lastDailyDayNum === dayNum - 1) ? (career.dailyStreak + 1) : 1;
          career.dailyStreak = nextSt;
          career.lastDailyDayNum = dayNum;
          career.dailyWins += 1;
          if (nextSt === 3 || (nextSt > 0 && nextSt % 7 === 0)) milestoneReason = 'daily_streak';
          var streakChest = nextSt * 30 + (nextSt % 7 === 0 ? 350 : (nextSt % 3 === 0 ? 150 : 0));
          sealsEarned = Math.round((110 + streakChest) * sealHarvestMult);
          career.elo = Math.min(3000, career.elo + 22);
          if (state.puzzleSkillsRun > 0) career.totalSkills += state.puzzleSkillsRun;
        } else {
          sealsEarned = 0;
          repeatClear = true;
        }
        addSeals(sealsEarned);
        saveCareer(career);
      } else if (pz) {
        if (!career.solvedPuzzles[pz.id]) {
          career.solvedPuzzles[pz.id] = true;
          career.elo = Math.min(3000, career.elo + 15);
          sealsEarned = Math.round((35 + (pz.ch || 0) * 12) * sealHarvestMult);
          if (state.puzzleSkillsRun > 0) career.totalSkills += state.puzzleSkillsRun;
        } else {
          sealsEarned = 0;
          repeatClear = true;
        }
        addSeals(sealsEarned);
        saveCareer(career);
      }
      showSkillBanner(L.pzWin, 1600);
    } else if (isPuzzle && !playerWon) {
      showSkillBanner(L.pzFail, 1800);
    } else {
      saveCareer(career);
    }

    state.milestoneSupportReason = milestoneReason;
    syncUI();
    resize();

    var rankName = getRankTitle(isOnline ? (career.onlineElo || career.elo) : career.elo);
    var displayElo = isOnline ? (career.onlineElo || career.elo) : career.elo;
    var solvedCnt = Object.keys(career.solvedPuzzles || {}).length;
    var beatPct = Math.max(18, Math.min(99, Math.round(40 + (displayElo - 950) * 0.08)));
    var curRivalEnd = getCurrentRival();
    var rivalShortEnd = (trialSpec && trialSpec.ac && state.mode === 'skill') ? (isCN() ? trialSpec.ac.master_cn.split(' · ')[0] : shortDisplayName(curRivalEnd.name, false)) : curRivalEnd.name;
    var heroTag = (L && L.heroTagFmt)
      ? L.heroTagFmt(state.moveCount, state.skillsUsedTotal, playerWon ? rivalShortEnd : '')
      : (isCN() ? ('首战破阵 · ' + state.moveCount + '手' + state.skillsUsedTotal + '神技绝杀') : ('Clutch KO · ' + state.moveCount + 'm · ' + state.skillsUsedTotal + ' Skills'));
    var showBeatLine = beatPct >= 65;

    elResBadge.textContent = L.badge;
    if (isPvp) {
      elResTitle.textContent = winnerColor === BLACK ? L.pvpBlackWin : (winnerColor === WHITE ? L.pvpWhiteWin : L.drawTitle);
      elResStamp.textContent = winnerColor === 0 ? L.drawStamp : L.winStamp;
    } else if (isBoss && playerWon) {
      elResTitle.textContent = L.bossWinTitle || L.winTitle;
      elResStamp.textContent = L.bossWinStamp || rankName;
    } else if (isGauntlet && playerWon) {
      elResTitle.textContent = isCN() ? ('无尽第 ' + (state.gauntletWave || 1) + ' 波 · 大获全胜！') : ('Gauntlet Wave ' + (state.gauntletWave || 1) + ' Cleared!');
      elResStamp.textContent = isCN() ? ('连破' + (state.gauntletWave || 1) + '波') : ('W' + (state.gauntletWave || 1));
    } else if (winnerColor === 0) {
      elResTitle.textContent = L.drawTitle;
      elResStamp.textContent = L.drawStamp;
    } else {
      elResTitle.textContent = playerWon ? L.winTitle : L.loseTitle;
      elResStamp.textContent = playerWon ? rankName : L.loseStamp;
    }

    if (elResUnlock) {
      var onlineEloNote = (isOnline && onlineEloDelta !== 0)
        ? (onlineEloDelta > 0 && L && L.onlineEloGainFmt ? L.onlineEloGainFmt(onlineEloDelta, displayElo) : (isCN() ? ('联机段位 ' + (onlineEloDelta > 0 ? '+' : '') + onlineEloDelta + '（当前 ' + displayElo + '）') : ('Online Elo ' + (onlineEloDelta > 0 ? '+' : '') + onlineEloDelta + ' (' + displayElo + ')')))
        : '';
      var bannerMsg = unlockMsg || onlineEloNote || (eloCapHit ? L.eloCapNoteFmt(eloCapHit) : (repeatClear ? L.pzRepeatNote : ''));
      if (bannerMsg) { elResUnlock.textContent = bannerMsg; elResUnlock.classList.remove('is-hidden'); }
      else elResUnlock.classList.add('is-hidden');
    }

    elResScoreK.textContent = isOnline ? (isCN() ? '联机段位积分' : 'Online 1v1 Elo') : L.scoreLabel;
    elResScoreV.textContent = String(displayElo);
    elResBeat.textContent = showBeatLine ? L.beatFmt(beatPct) : heroTag;

    // Defeated Grandmaster portrait & "破防" meltdown quote!
    var meltdownQuote = '';
    if (!isPvp && !isOnline && playerWon) {
      var acObj = (trialSpec && trialSpec.ac) || D.ACADEMIES[0];
      if (state.mode === 'skill' && acObj) meltdownQuote = isCN() ? (acObj.meltdown_cn || '') : (acObj.meltdown_en || '');
      if (!meltdownQuote) meltdownQuote = pickQuip('playerWin');
      if (elResRivalBox && elResRivalImg && elResRivalName && elResRivalQuote) {
        elResRivalImg.src = MASTER_ART_FILES[curRivalEnd.id] || './master-scholar.webp';
        elResRivalName.textContent = curRivalEnd.name + (isCN() ? ' · 破防' : ' · Cracked');
        elResRivalQuote.textContent = meltdownQuote;
        elResRivalBox.classList.remove('is-hidden');
      }
    } else if (elResRivalBox) {
      elResRivalBox.classList.add('is-hidden');
    }

    // Milestone emotional-peak creator support card - 100% voluntary, zero reward gating!
    if (elResSupportBox) {
      if (playerWon && milestoneReason && state.xhsRewardAvailable) {
        if (elResSupportTxt) {
          elResSupportTxt.textContent = (L && L.milestoneTipPrompt) || (isCN() ? '青衫书生抱拳：阁下棋艺通神，可愿请墨羽喝盏热茶？' : 'The Scholar bows: Your mastery shines! Care to buy Inkfeather a tea?');
        }
        elResSupportBox.classList.remove('is-hidden');
      } else {
        elResSupportBox.classList.add('is-hidden');
      }
    }

    var hallLabel = isOnline && state.online
      ? ((isCN() ? '实时联机 · ' : 'Live 1v1 · ') + (state.online.opponentName || 'Friend'))
      : (isGauntlet
        ? (isCN() ? ('无尽第' + (state.gauntletWave || 1) + '波') : ('Gauntlet W' + (state.gauntletWave || 1)))
        : (isBoss
          ? ((isCN() ? '榜一攻擂 · ' : '#1 Boss · ') + state.bossChamp.nickname)
          : ((state.mode === 'skill' && trialSpec.ac) ? (tShort(trialSpec.ac) + ' · ' + tName(trialSpec.tier)) : (state.dailyMode ? L.hallDailyTag : (isPuzzle ? L.modePuzzle : (state.mode === 'pvp_skill' ? (isCN() ? '双人技能乱斗' : '2P Arcane Brawl') : (isPvp ? (isCN() ? '双人同屏' : '2P Match') : L.modeClassic)))))));
    elResStats.innerHTML = '';
    var rows = [
      [L.statMatch, hallLabel],
      [L.statMoves, state.moveCount + ' / ' + state.skillsUsedTotal],
      [L.statSeals, '+' + sealsEarned + ' (' + career.seals + ')'],
      [L.statProgress, getTotalStars() + '/12★ · ' + solvedCnt + '/' + PUZZLES.length]
    ];
    for (var i = 0; i < rows.length; i++) {
      var row = document.createElement('div');
      row.className = 'res-stat-row';
      var s1 = document.createElement('span'); s1.textContent = rows[i][0];
      var s2 = document.createElement('span'); s2.textContent = rows[i][1];
      row.appendChild(s1); row.appendChild(s2);
      elResStats.appendChild(row);
    }

    if (elResHook) {
      var cB = countClaimableBounties();
      var dInf2 = getDailyEndgameInfo();
      var hk = '';
      if (cB > 0) hk = L.hookClaimFmt(cB);
      else if (hasAffordableSeal() || hasAffordableSkin()) hk = L.hookSealFmt(career.seals);
      else if (!dInf2.doneToday) hk = L.hookDailyFmt;
      else hk = L.hookTowerFmt(solvedCnt);
      elResHook.textContent = hk;
      elResHook.classList.remove('is-hidden');
    }

    var dare;
    if (winnerColor === 0) {
      dare = L.dareDraw(state.moveCount, career.elo);
    } else if (isOnline && state.online && L.dareOnlineWin) {
      dare = playerWon
        ? L.dareOnlineWin(state.online.opponentName || 'Friend', state.moveCount, state.skillsUsedTotal)
        : L.dareOnlineLose(state.online.opponentName || 'Friend', state.moveCount, state.skillsUsedTotal);
    } else if (state.mode === 'pvp_skill' && L.darePvpSkill) {
      dare = L.darePvpSkill(winnerColor === BLACK ? L.pvpBlackWin : L.pvpWhiteWin, state.moveCount, state.skillsUsedTotal);
    } else if (isPvp) {
      dare = L.darePvp(winnerColor === BLACK ? L.pvpBlackWin : L.pvpWhiteWin, state.moveCount);
    } else if (isBoss && playerWon && L.dareBossWin) {
      dare = L.dareBossWin(state.bossChamp.nickname, state.moveCount, state.skillsUsedTotal, career.elo);
    } else if (isPuzzle && playerWon) {
      var pzObj = PUZZLES[state.puzzleIdx] || PUZZLES[0];
      dare = L.darePuzzle(isCN() ? pzObj.title_cn : pzObj.title_en, state.moveCount, solvedCnt, PUZZLES.length, career.elo);
    } else if (isPuzzle && !playerWon) {
      var pzFailObj = PUZZLES[state.puzzleIdx] || PUZZLES[0];
      dare = (L.darePuzzleFail ? L.darePuzzleFail(isCN() ? pzFailObj.title_cn : pzFailObj.title_en, career.elo) : L.dareLose(state.moveCount, career.elo));
    } else if (playerWon) {
      dare = L.dareWin(state.moveCount, state.skillsUsedTotal, rankName, career.elo, hallLabel);
    } else {
      dare = L.dareLose(state.moveCount, career.elo);
    }

    elResDare.textContent = dare;
    state.lastShareText = L.sharePrefix + dare;
    var winSkillKey = (state.lastSkillByColor && winnerColor && state.lastSkillByColor[winnerColor])
      ? state.lastSkillByColor[winnerColor]
      : (isOnline && state.online ? (state.lastSkillByColor && state.lastSkillByColor[state.online.myColor]) : state.lastSkillUsed);
    state.lastResultSummary = {
      headline: elResTitle.textContent,
      stamp: elResStamp.textContent,
      hallLabel: hallLabel,
      elo: displayElo,
      rankName: rankName,
      beatPct: beatPct,
      showBeatPct: showBeatLine,
      heroTag: heroTag,
      rivalId: (!isPvp && !isOnline) ? curRivalEnd.id : '',
      rivalName: (!isPvp && !isOnline) ? rivalShortEnd : '',
      meltdownQuote: meltdownQuote,
      moves: state.moveCount,
      skills: state.skillsUsedTotal,
      decisiveSkill: winSkillKey ? getSkillLabelName(winSkillKey) : '',
      stars: getTotalStars(),
      solved: solvedCnt,
      totalPuzzles: PUZZLES.length,
      playerWon: !!(playerWon || isPvp),
      isBossWin: !!(isBoss && playerWon),
      isPvp: !!isPvp,
      isOnline: !!isOnline,
      dare: dare
    };
    elShareBox.classList.add('is-hidden');
    if (elPosterPreview) elPosterPreview.classList.add('is-hidden');
    btnShare.textContent = state.xhsShareAvailable ? (L.shareCardBtn || L.shareBtn) : L.shareBtn;
    if (btnSavePoster) btnSavePoster.textContent = L.savePosterBtn || 'Save Poster';
    if (btnPostComment) btnPostComment.textContent = L.postCommentBtn || 'Comment Poster';
    if (btnPostNote) btnPostNote.textContent = L.postNoteBtn || 'Post Note';
    var inXhsHost = !!(global.xhs && global.xhs.miniTool) || !!(B.getSafeInsets && B.getSafeInsets().isXhs);
    if (elResViralRow) elResViralRow.classList[inXhsHost ? 'remove' : 'add']('is-hidden');
    if (btnPostComment) btnPostComment.classList[inXhsHost ? 'remove' : 'add']('is-hidden');
    if (btnPostNote) btnPostNote.classList[inXhsHost ? 'remove' : 'add']('is-hidden');
    if (elResFollowTip) {
      if (inXhsHost && L.followTipXhs) {
        elResFollowTip.textContent = L.followTipXhs;
        elResFollowTip.classList.remove('is-hidden');
      } else {
        elResFollowTip.classList.add('is-hidden');
      }
    }
    btnRank.textContent = L.rankBtn;
    btnReward.textContent = L.rewardBtn;
    btnResAgain.disabled = false;
    btnResAgain.textContent = (isOnline && state.online && (state.online.oppLeft || !state.online.connected))
      ? (L.onlineBackLobbyBtn || L.againBtn)
      : ((isGauntlet && playerWon)
        ? (isCN() ? ('下一波 · 第' + ((state.gauntletWave || 1) + 1) + '波 →') : ('Next Wave ' + ((state.gauntletWave || 1) + 1) + ' →'))
        : ((isPuzzle && playerWon && !state.dailyMode) ? L.nextPuzzleBtn : (state.nextTrialAcIdx !== null ? L.nextTrialBtn : L.againBtn)));
    btnRevAgain.textContent = btnResAgain.textContent;
    btnResClose.textContent = L.reviewBtn;

    modalResult.classList.remove('is-hidden');

    if ((rankedMatch || isPuzzle || isBoss || state.dailyMode) && playerWon && B.syncSharedPass) {
      B.syncSharedPass('20261225-l4-arcane-gomoku', career.elo);
    }

    if (state.xhsRankAvailable && rankedMatch && playerWon) {
      var scoreNote = isBoss
        ? ((isCN() ? '击溃榜一·' : 'Dethroned #1 · ') + state.moveCount + (isCN() ? '手' : 'm'))
        : (rankName + ' · ' + state.moveCount + (isCN() ? '手' : 'm'));
      B.submitScore(1, Math.min(999999, career.elo), scoreNote).then(function (res) {
        if (res && res.hidden && btnRank) {
          state.xhsRankAvailable = false;
          btnRank.classList.add('is-hidden');
        }
      });
    }
  }

  function placeStone(r, c, color, fromRemote) {
    if (!isValidCoord(r) || !isValidCoord(c)) return false;
    if (state.ended || state.board[r][c] !== EMPTY) return false;
    if (fromRemote && color !== state.turn) return false;
    if (isCrater(r, c)) {
      if (color === BLACK || state.mode === 'pvp_skill' || isOnlineMode()) {
        SFX.playSkill('seal');
        elCallout.textContent = L.calloutCrater;
        elCallout.classList.add('is-armed');
      }
      return false;
    }
    if (isOnlineMode() && !fromRemote && state.onlineTransport && state.online && !state.online.isGhost) {
      if (!state.online.connected || state.turn !== state.online.myColor) return false;
      state.onlineTransport.sendAction({ type: 'place', r: r, c: c, color: color });
    }
    if ((state.mode === 'classic' && color === BLACK) || state.mode === 'pvp') {
      pushUndoSnapshot();
    }
    state.board[r][c] = color;
    state.lastMove = [r, c];
    state.moveCount += 1;
    if (!fromRemote && color === activeHumanColor()) state.userMovesThisMatch = (state.userMovesThisMatch || 0) + 1;
    state.hintCell = null;
    state.pendingConfirmCell = null;

    var pos = cellXY(r, c);
    SFX.playStonePlace(color === BLACK);
    B.haptic('light');
    state.dropAnims.push({ r: r, c: c, t: 0, dur: 0.18 });
    spawnRing(pos.x, pos.y, color === BLACK ? '#fde047' : '#e2e8f0', 22);
    spawnParticles(pos.x, pos.y, color === BLACK ? '#fde68a' : '#ffffff', 6);

    // Fair per-player Qi recharge: each side regains +1 Qi every 2 stones THEY place!
    var qiRechargeMode = isAiSkillMode() || state.mode === 'pvp_skill' || isOnlineMode();
    if (color === BLACK) {
      state.p1Moves += 1;
      if (qiRechargeMode && state.p1Moves % 2 === 0) {
        state.p1Qi = Math.min((state.mode === 'pvp_skill' || isOnlineMode()) ? 5 : getMaxQiCap(), state.p1Qi + 1);
      }
    } else {
      state.p2Moves += 1;
      if (qiRechargeMode && state.p2Moves % 2 === 0) {
        state.p2Qi = Math.min(5, state.p2Qi + 1);
      }
    }

    var wl = checkWinFrom(state.board, r, c, color);
    if (wl) {
      state.winLine = wl;
      finishMatch(color);
      return true;
    }
    if (isBoardFull(state.board)) {
      finishMatch(0);
      return true;
    }

    // In Puzzle mode, enforce exact mate move budget so wrong lines fail cleanly!
    if (state.mode === 'puzzle' && color === BLACK) {
      var pzLimit = (PUZZLES[state.puzzleIdx] && PUZZLES[state.puzzleIdx].maxMoves) || 3;
      if (state.p1Moves >= pzLimit) {
        finishMatch(WHITE);
        showSkillBanner(L.pzOutOfMoves, 1900);
        return true;
      }
    }

    var mom = updateBoardMomentumAndThreats();
    if (!isAnyPvp() && !isOnlineMode()) {
      if (color === BLACK && mom.bestB >= 2800) setRivalState('alert', pickQuip('playerThreat'));
      else if (color === WHITE && mom.bestW >= 3500) setRivalState('smug', pickQuip('aiThreat'));
    }

    // Handle Double Move Surge (works for BOTH Black and White in 2P & Online!)
    if (state.doubleMoveLeft > 0) {
      state.doubleMoveLeft -= 1;
      syncUI();
      return true;
    }

    state.craterCell = null; // 1-turn sandstorm crater clears on turn handover!
    state.turn = color === BLACK ? WHITE : BLACK;
    state.wardedCells[state.turn] = null; // Owner's ward expires cleanly when their turn returns!
    if (state.turn === BLACK || state.mode === 'pvp_skill' || isOnlineMode()) state.p1SkillUsedTurn = false;
    if (isOnlineMode() && state.online) {
      state.online.turnLeftSec = 20;
      state.online.turnDeadlineMs = Date.now() + 20000;
    }
    if (isAnyPvp() && state.tabletopFlip && !state.ended) {
      state.flipLockUntil = Date.now() + 560;
      if (state.flipTimer) clearTimeout(state.flipTimer);
      var targetFlip = (state.turn === WHITE);
      state.flipTimer = setTimeout(function () {
        state.flipTimer = null;
        state.visualFlipped = targetFlip;
        syncUI();
      }, 220);
    }
    pushRewindSnap();

    if (state.turn === WHITE && !isAnyPvp() && (!isOnlineMode() || isGhostOnline())) {
      state.aiPendingStone = false;
      state.aiDelay = isGhostOnline() ? (0.68 + Math.random() * 0.65) : 0.42;
    }
    syncUI();
    return true;
  }

  function applySkillAction(actCol, sk, params, fromRemote) {
    if (state.ended) return false;
    if (actCol !== BLACK && actCol !== WHITE) return false;
    if (!params || typeof params !== 'object') params = {};
    if (fromRemote) {
      if (isOnlineMode() && (!state.online || actCol !== enemyOf(state.online.myColor))) return false;
      if (actCol !== state.turn || state.p1SkillUsedTurn || state.doubleMoveLeft > 0) return false;
      var remCost = getSkillQiCost(sk);
      if (ACTIVE_SKILL_IDS.indexOf(sk) === -1) return false;
      if (getPlayerQi(actCol) < remCost) return false;
      if (sk === 'rewind' && (state.rewindStack.length < 3 || (state.rewindUsed[actCol] || 0) >= getMaxRewinds(actCol))) return false;
    }
    var foeCol = enemyOf(actCol);
    var castPrefix = (state.mode === 'pvp_skill' || isOnlineMode()) ? (actCol === BLACK ? (L.p1CastPrefix || '') : (L.p2CastPrefix || '')) : '';
    var isNewSk = (sk === 'shift' || sk === 'ward' || sk === 'swap' || sk === 'rewind');
    var recordCareerSkill = function () {
      state.skillsUsedTotal += 1;
      if (!state.lastSkillByColor) state.lastSkillByColor = { 1: '', 2: '' };
      state.lastSkillByColor[actCol] = sk;
      if (!isOnlineMode() || !fromRemote) state.lastSkillUsed = sk;
      if (isAiSkillMode()) {
        career.totalSkills += 1;
        if (isNewSk) career.newSkills = (career.newSkills || 0) + 1;
        saveCareer(career);
      } else if (state.mode === 'puzzle') {
        state.puzzleSkillsRun += 1;
      } else if (isOnlineMode() && isNewSk && !fromRemote) {
        // Never increment newSkills bounty inside local 2P pvp_skill!
        career.newSkills = (career.newSkills || 0) + 1;
        saveCareer(career);
      }
    };
    var emitOnline = function () {
      if (isOnlineMode() && !fromRemote && state.onlineTransport && state.online && !state.online.isGhost) {
        state.onlineTransport.sendAction({ type: 'skill', skill: sk, color: actCol, params: params || {} });
      }
    };

    if (sk === 'blow') {
      var br = params.r, bc = params.c;
      if (!isValidCoord(br) || !isValidCoord(bc)) return false;
      if (!fromRemote && !canCastSkill(2, true)) return false;
      if (state.board[br][bc] !== foeCol) return false;
      emitOnline();
      state.armedSkill = null; state.skillOriginCell = null; state.hintCell = null;
      state.p1SkillUsedTurn = true;
      recordCareerSkill();
      if (checkAndTriggerWard(br, bc, actCol, 2)) {
        updateBoardMomentumAndThreats(); syncUI(); return true;
      }
      var bPos = cellXY(br, bc);
      state.board[br][bc] = EMPTY;
      state.craterCell = [br, bc];
      setPlayerQi(actCol, Math.max(0, getPlayerQi(actCol) - 2));
      var blowRefundChance = ((career.skillSeals.blow || 1) - 1) * 0.15;
      if (isAiSkillMode() && !fromRemote && blowRefundChance > 0 && Math.random() < blowRefundChance) {
        state.p1Qi = Math.min(getMaxQiCap(), state.p1Qi + 1);
        showSkillBanner(L.calloutQiRefund, 1200);
      } else {
        showSkillBanner(castPrefix + L.bannerBlow, 1000);
      }
      state.shake = 0.22;
      state.hitstop = 0.05;
      state.flyingStones.push({ x: bPos.x, y: bPos.y, vx: 260, vy: -320, color: foeCol, life: 0.45 });
      spawnFx({ kind: 'gust', life: 0.45, maxLife: 0.45 });
      spawnParticles(bPos.x, bPos.y, '#e0b865', 18);
      if (!isAnyPvp() && !isOnlineMode()) setRivalState('rage', pickQuip('playerSkillBlow'));
      SFX.playSkill('blow'); B.haptic('heavy');
      updateBoardMomentumAndThreats(); syncUI(); return true;
    }

    if (sk === 'seal') {
      var sr = params.r, sc = params.c;
      if (!isValidCoord(sr) || !isValidCoord(sc)) return false;
      if (!fromRemote && !canCastSkill(2, false)) return false;
      if (state.board[sr][sc] !== EMPTY || isCrater(sr, sc)) return false;
      emitOnline();
      var sPos = cellXY(sr, sc);
      state.board[sr][sc] = SEALED;
      setPlayerQi(actCol, Math.max(0, getPlayerQi(actCol) - 2));
      state.p1SkillUsedTurn = true;
      recordCareerSkill();
      var sealLvNow = career.skillSeals.seal || 1;
      var sealRefundChance = sealLvNow >= 4 ? 0.50 : (sealLvNow >= 3 ? 0.25 : 0);
      if (isAiSkillMode() && !fromRemote && sealRefundChance > 0 && Math.random() < sealRefundChance) {
        state.p1Qi = Math.min(getMaxQiCap(), state.p1Qi + 1);
        showSkillBanner(L.calloutQiRefund, 1200);
      } else {
        showSkillBanner(castPrefix + L.bannerSeal, 1000);
      }
      state.armedSkill = null; state.skillOriginCell = null; state.hintCell = null;
      state.shake = 0.22;
      spawnFx({ kind: 'sealSlam', x: sPos.x, y: sPos.y, life: 0.42, maxLife: 0.42 });
      spawnRing(sPos.x, sPos.y, '#c83e37', 38);
      spawnParticles(sPos.x, sPos.y, '#e0b865', 16);
      if (!isAnyPvp() && !isOnlineMode()) setRivalState('alert', pickQuip('playerSkillSeal'));
      SFX.playSkill('seal'); B.haptic('medium');
      if (isBoardFull(state.board)) { finishMatch(0); return true; }
      updateBoardMomentumAndThreats(); syncUI(); return true;
    }

    if (sk === 'flip') {
      var fr = params.r, fc = params.c;
      if (!isValidCoord(fr) || !isValidCoord(fc)) return false;
      if (!fromRemote && !canCastSkill(3, true)) return false;
      if (state.board[fr][fc] !== foeCol) return false;
      emitOnline();
      state.armedSkill = null; state.skillOriginCell = null; state.hintCell = null;
      state.p1SkillUsedTurn = true;
      recordCareerSkill();
      if (checkAndTriggerWard(fr, fc, actCol, 3)) {
        updateBoardMomentumAndThreats(); syncUI(); return true;
      }
      var fPos = cellXY(fr, fc);
      state.board[fr][fc] = actCol;
      state.lastMove = [fr, fc];
      setPlayerQi(actCol, Math.max(0, getPlayerQi(actCol) - 3));
      state.moveCount += 1;
      if (actCol === BLACK) {
        state.p1Moves += 1;
        if ((isAiSkillMode() || state.mode === 'pvp_skill' || isOnlineMode()) && state.p1Moves % 2 === 0) state.p1Qi = Math.min((state.mode === 'pvp_skill' || isOnlineMode()) ? 5 : getMaxQiCap(), state.p1Qi + 1);
      } else {
        state.p2Moves += 1;
        if ((state.mode === 'pvp_skill' || isOnlineMode()) && state.p2Moves % 2 === 0) state.p2Qi = Math.min(5, state.p2Qi + 1);
      }
      state.craterCell = null;
      state.shake = 0.24;
      state.hitstop = 0.05;
      state.dropAnims.push({ r: fr, c: fc, t: 0, dur: 0.22 });
      spawnFx({ kind: 'yinYang', x: fPos.x, y: fPos.y, life: 0.55, maxLife: 0.55 });
      spawnRing(fPos.x, fPos.y, '#c084fc', 44);
      spawnParticles(fPos.x, fPos.y, '#e0b865', 20);
      if (!isAnyPvp() && !isOnlineMode()) setRivalState('rage', pickQuip('playerSkillFlip'));
      SFX.playSkill('flip'); B.haptic('heavy');
      showSkillBanner(castPrefix + L.bannerFlip, 1100);

      var wl = checkWinFrom(state.board, fr, fc, actCol);
      if (wl) { state.winLine = wl; finishMatch(actCol); return true; }
      if (state.mode === 'puzzle') {
        var pzLim = (PUZZLES[state.puzzleIdx] && PUZZLES[state.puzzleIdx].maxMoves) || 3;
        if (state.p1Moves >= pzLim) { finishMatch(WHITE); showSkillBanner(L.pzOutOfMoves, 1900); return true; }
      }
      updateBoardMomentumAndThreats();
      state.turn = foeCol;
      state.wardedCells[state.turn] = null;
      if (state.mode === 'pvp_skill' || isOnlineMode()) state.p1SkillUsedTurn = false;
      if (isOnlineMode() && state.online) {
        state.online.turnLeftSec = 20;
        state.online.turnDeadlineMs = Date.now() + 20000;
      }
      pushRewindSnap();
      if (!isAnyPvp() && (!isOnlineMode() || isGhostOnline())) {
        state.aiPendingStone = false;
        state.aiDelay = isGhostOnline() ? (0.68 + Math.random() * 0.65) : 0.48;
      }
      syncUI(); return true;
    }

    if (sk === 'double') {
      var sCost = getSurgeCost();
      if (!fromRemote && !canCastSkill(sCost, false)) return false;
      emitOnline();
      setPlayerQi(actCol, Math.max(0, getPlayerQi(actCol) - sCost));
      state.p1SkillUsedTurn = true;
      recordCareerSkill();
      if (isAiSkillMode() && !fromRemote) {
        var dblLv = career.skillSeals.double || 1;
        var dblRefund = dblLv >= 5 ? 2 : (dblLv >= 4 ? 1 : 0);
        if (dblRefund > 0) state.p1Qi = Math.min(getMaxQiCap(), state.p1Qi + dblRefund);
      }
      state.armedSkill = null; state.skillOriginCell = null; state.hintCell = null;
      state.doubleMoveLeft = 1;
      spawnFx({ kind: 'surgeAura', life: 0.65, maxLife: 0.65 });
      if (!isAnyPvp() && !isOnlineMode()) setRivalState('rage', pickQuip('playerSkillDouble'));
      SFX.playSkill('double'); B.haptic('heavy');
      showSkillBanner(castPrefix + L.bannerDouble, 1100);
      syncUI(); return true;
    }

    if (sk === 'shift') {
      var r0 = params.r0, c0 = params.c0, r1 = params.r1, c1 = params.c1;
      if (!isValidCoord(r0) || !isValidCoord(c0) || !isValidCoord(r1) || !isValidCoord(c1)) return false;
      if (!fromRemote && !canCastSkill(2, false)) return false;
      if (state.board[r0][c0] !== actCol || !isAdjacentEmpty(state.board, r0, c0, r1, c1)) return false;
      emitOnline();
      state.board[r0][c0] = EMPTY;
      state.board[r1][c1] = actCol;
      if (state.wardedCells[actCol] && state.wardedCells[actCol][0] === r0 && state.wardedCells[actCol][1] === c0) {
        state.wardedCells[actCol] = [r1, c1];
      }
      state.lastMove = [r1, c1];
      setPlayerQi(actCol, Math.max(0, getPlayerQi(actCol) - 2));
      state.p1SkillUsedTurn = true;
      recordCareerSkill();
      var shiftRef = ((career.skillSeals.shift || 1) - 1) * 0.15;
      if (isAiSkillMode() && !fromRemote && shiftRef > 0 && Math.random() < shiftRef) {
        state.p1Qi = Math.min(getMaxQiCap(), state.p1Qi + 1);
        showSkillBanner(L.calloutQiRefund, 1200);
      } else {
        showSkillBanner(castPrefix + (L.bannerShift || 'PHANTOM STEP!'), 1050);
      }
      state.armedSkill = null; state.skillOriginCell = null; state.hintCell = null;
      var pFrom = cellXY(r0, c0), pTo = cellXY(r1, c1);
      state.dropAnims.push({ r: r1, c: c1, t: 0, dur: 0.2 });
      spawnFx({ kind: 'shiftTrail', x0: pFrom.x, y0: pFrom.y, x1: pTo.x, y1: pTo.y, life: 0.45, maxLife: 0.45 });
      spawnRing(pTo.x, pTo.y, '#e0b865', 36);
      spawnParticles(pTo.x, pTo.y, '#fef08a', 16);
      if (!isAnyPvp() && !isOnlineMode()) setRivalState('alert', pickQuip('playerSkillShift'));
      SFX.playSkill('shift'); B.haptic('medium');
      var wlSh = checkWinFrom(state.board, r1, c1, actCol);
      if (wlSh) { state.winLine = wlSh; finishMatch(actCol); return true; }
      updateBoardMomentumAndThreats(); syncUI(); return true;
    }

    if (sk === 'ward') {
      var wr = params.r, wc = params.c;
      if (!isValidCoord(wr) || !isValidCoord(wc)) return false;
      if (!fromRemote && !canCastSkill(2, false)) return false;
      if (state.board[wr][wc] !== actCol) return false;
      emitOnline();
      state.wardedCells[actCol] = [wr, wc];
      setPlayerQi(actCol, Math.max(0, getPlayerQi(actCol) - 2));
      state.p1SkillUsedTurn = true;
      recordCareerSkill();
      state.armedSkill = null; state.skillOriginCell = null; state.hintCell = null;
      var wPos = cellXY(wr, wc);
      spawnFx({ kind: 'wardCast', x: wPos.x, y: wPos.y, life: 0.5, maxLife: 0.5 });
      spawnRing(wPos.x, wPos.y, '#e0b865', 40);
      spawnParticles(wPos.x, wPos.y, '#fef08a', 14);
      if (!isAnyPvp() && !isOnlineMode()) setRivalState('alert', pickQuip('playerSkillWard'));
      SFX.playSkill('ward'); B.haptic('medium');
      showSkillBanner(castPrefix + (L.bannerWard || 'COUNTER WARD!'), 1100);
      syncUI(); return true;
    }

    if (sk === 'swap') {
      var swR0 = params.r0, swC0 = params.c0, swR1 = params.r1, swC1 = params.c1;
      if (!isValidCoord(swR0) || !isValidCoord(swC0) || !isValidCoord(swR1) || !isValidCoord(swC1)) return false;
      if (!fromRemote && !canCastSkill(3, true)) return false;
      if (state.board[swR0][swC0] !== actCol || state.board[swR1][swC1] !== foeCol) return false;
      emitOnline();
      state.armedSkill = null; state.skillOriginCell = null; state.hintCell = null;
      state.p1SkillUsedTurn = true;
      recordCareerSkill();
      if (checkAndTriggerWard(swR1, swC1, actCol, 3)) {
        updateBoardMomentumAndThreats(); syncUI(); return true;
      }
      state.board[swR0][swC0] = foeCol;
      state.board[swR1][swC1] = actCol;
      // BLD-05 fix: move own ward cleanly with caster's swapped stone (never leave it on enemy stone!)
      if (state.wardedCells[actCol] && state.wardedCells[actCol][0] === swR0 && state.wardedCells[actCol][1] === swC0) {
        state.wardedCells[actCol] = [swR1, swC1];
      }
      state.lastMove = [swR1, swC1];
      setPlayerQi(actCol, Math.max(0, getPlayerQi(actCol) - 3));
      var swapRef = ((career.skillSeals.swap || 1) - 1) * 0.12;
      if (isAiSkillMode() && !fromRemote && swapRef > 0 && Math.random() < swapRef) {
        state.p1Qi = Math.min(getMaxQiCap(), state.p1Qi + 1);
      }
      state.moveCount += 1;
      if (actCol === BLACK) {
        state.p1Moves += 1;
        if ((isAiSkillMode() || state.mode === 'pvp_skill' || isOnlineMode()) && state.p1Moves % 2 === 0) state.p1Qi = Math.min((state.mode === 'pvp_skill' || isOnlineMode()) ? 5 : getMaxQiCap(), state.p1Qi + 1);
      } else {
        state.p2Moves += 1;
        if ((state.mode === 'pvp_skill' || isOnlineMode()) && state.p2Moves % 2 === 0) state.p2Qi = Math.min(5, state.p2Qi + 1);
      }
      state.craterCell = null;
      state.shake = 0.25;
      state.hitstop = 0.05;
      var sp0 = cellXY(swR0, swC0), sp1 = cellXY(swR1, swC1);
      state.dropAnims.push({ r: swR0, c: swC0, t: 0, dur: 0.22 });
      state.dropAnims.push({ r: swR1, c: swC1, t: 0, dur: 0.22 });
      spawnFx({ kind: 'yinYang', x: sp1.x, y: sp1.y, life: 0.55, maxLife: 0.55 });
      spawnFx({ kind: 'shiftTrail', x0: sp0.x, y0: sp0.y, x1: sp1.x, y1: sp1.y, life: 0.5, maxLife: 0.5 });
      spawnRing(sp0.x, sp0.y, '#c084fc', 38);
      spawnRing(sp1.x, sp1.y, '#e0b865', 42);
      spawnParticles(sp1.x, sp1.y, '#fef08a', 18);
      if (!isAnyPvp() && !isOnlineMode()) setRivalState('rage', pickQuip('playerSkillSwap'));
      SFX.playSkill('swap'); B.haptic('heavy');
      showSkillBanner(castPrefix + (L.bannerSwap || 'YIN-YANG SWAP!'), 1150);

      var wlSwA = checkWinFrom(state.board, swR1, swC1, actCol);
      if (wlSwA) { state.winLine = wlSwA; finishMatch(actCol); return true; }
      var wlSwB = checkWinFrom(state.board, swR0, swC0, foeCol);
      if (wlSwB) { state.winLine = wlSwB; finishMatch(foeCol); return true; }
      updateBoardMomentumAndThreats();
      state.turn = foeCol;
      state.wardedCells[state.turn] = null;
      if (state.mode === 'pvp_skill' || isOnlineMode()) state.p1SkillUsedTurn = false;
      if (isOnlineMode() && state.online) {
        state.online.turnLeftSec = 20;
        state.online.turnDeadlineMs = Date.now() + 20000;
      }
      pushRewindSnap();
      if (!isAnyPvp() && (!isOnlineMode() || isGhostOnline())) {
        state.aiPendingStone = false;
        state.aiDelay = isGhostOnline() ? (0.68 + Math.random() * 0.65) : 0.48;
      }
      syncUI(); return true;
    }

    if (sk === 'rewind') {
      if (!fromRemote && !canCastSpecificSkill('rewind')) return false;
      if (state.rewindStack.length < 3) return false;
      emitOnline();
      state.rewindStack.pop();
      state.rewindStack.pop();
      var snap = state.rewindStack[state.rewindStack.length - 1];
      if (!snap) return false;
      state.board = cloneBoard(snap.board);
      // Restore BOTH players' Qi from rewind snapshot (deduct caster's 3Q cost cleanly)!
      if (typeof snap.p1Qi === 'number') state.p1Qi = Math.min(getQiCapFor(BLACK), Math.max(0, snap.p1Qi));
      if (typeof snap.p2Qi === 'number') state.p2Qi = Math.min(getQiCapFor(WHITE), Math.max(0, snap.p2Qi));
      state.p1Moves = snap.p1Moves;
      state.p2Moves = snap.p2Moves;
      state.moveCount = snap.moveCount;
      state.lastMove = snap.lastMove ? snap.lastMove.slice() : null;
      state.craterCell = snap.craterCell ? snap.craterCell.slice() : null;
      state.wardedCells = {
        1: snap.wardedCells && snap.wardedCells[1] ? snap.wardedCells[1].slice() : null,
        2: snap.wardedCells && snap.wardedCells[2] ? snap.wardedCells[2].slice() : null
      };
      setPlayerQi(actCol, Math.max(0, getPlayerQi(actCol) - 3));
      if (isAiSkillMode() && !fromRemote && (career.skillSeals.rewind || 1) >= 3) {
        state.p1Qi = Math.min(getMaxQiCap(), state.p1Qi + 1);
      }
      state.rewindUsed[actCol] = (state.rewindUsed[actCol] || 0) + 1;
      state.p1SkillUsedTurn = true;
      recordCareerSkill();
      state.armedSkill = null; state.skillOriginCell = null; state.hintCell = null;
      state.shake = 0.24;
      state.hitstop = 0.05;
      spawnFx({ kind: 'timeRewind', life: 0.65, maxLife: 0.65 });
      if (!isAnyPvp() && !isOnlineMode()) setRivalState('rage', pickQuip('playerSkillRewind'));
      SFX.playSkill('rewind'); B.haptic('heavy');
      showSkillBanner(castPrefix + (L.bannerRewind || 'TIME REWIND!'), 1200);
      updateBoardMomentumAndThreats(); syncUI(); return true;
    }

    return false;
  }

  function executePlayerSkillOnCell(r, c) {
    var sk = state.armedSkill;
    if (!sk) return false;
    var actCol = activeHumanColor();
    var foeCol = enemyOf(actCol);

    if (sk === 'blow' || sk === 'seal' || sk === 'flip' || sk === 'ward') {
      return applySkillAction(actCol, sk, { r: r, c: c }, false);
    }

    if (sk === 'shift') {
      if (!state.skillOriginCell) {
        if (state.board[r][c] === actCol && hasAdjacentEmpty(state.board, r, c)) {
          state.skillOriginCell = [r, c];
          SFX.playStonePlace(actCol === BLACK);
          syncUI();
          return true;
        }
        return false;
      }
      var or0 = state.skillOriginCell[0], oc0 = state.skillOriginCell[1];
      if (r === or0 && c === oc0) { state.skillOriginCell = null; syncUI(); return true; }
      if (state.board[r][c] === actCol && hasAdjacentEmpty(state.board, r, c)) {
        state.skillOriginCell = [r, c];
        syncUI();
        return true;
      }
      if (isAdjacentEmpty(state.board, or0, oc0, r, c)) {
        return applySkillAction(actCol, 'shift', { r0: or0, c0: oc0, r1: r, c1: c }, false);
      }
      return false;
    }

    if (sk === 'swap') {
      if (!state.skillOriginCell) {
        if (state.board[r][c] === actCol) {
          state.skillOriginCell = [r, c];
          SFX.playStonePlace(actCol === BLACK);
          syncUI();
          return true;
        }
        return false;
      }
      var sr0 = state.skillOriginCell[0], sc0 = state.skillOriginCell[1];
      if (r === sr0 && c === sc0) { state.skillOriginCell = null; syncUI(); return true; }
      if (state.board[r][c] === actCol) { state.skillOriginCell = [r, c]; syncUI(); return true; }
      if (state.board[r][c] === foeCol) {
        return applySkillAction(actCol, 'swap', { r0: sr0, c0: sc0, r1: r, c1: c }, false);
      }
      return false;
    }
    return false;
  }

  function findAISurgePair(b) {
    // Find a 2-stone White placement (w1, w2) that creates an immediate 5-in-a-row win!
    var cands = [];
    for (var r = 0; r < N; r++) {
      for (var c = 0; c < N; c++) {
        if (b[r][c] !== EMPTY || isCrater(r, c)) continue;
        var v = evalPointForColor(b, r, c, WHITE);
        if (v >= 2800) cands.push({ r: r, c: c, v: v });
      }
    }
    cands.sort(function (a, b2) { return b2.v - a.v; });
    var lim = Math.min(10, cands.length);
    for (var i = 0; i < lim; i++) {
      var a = cands[i];
      b[a.r][a.c] = WHITE;
      for (var r2 = Math.max(0, a.r - 4); r2 <= Math.min(N - 1, a.r + 4); r2++) {
        for (var c2 = Math.max(0, a.c - 4); c2 <= Math.min(N - 1, a.c + 4); c2++) {
          if (b[r2][c2] !== EMPTY || isCrater(r2, c2)) continue;
          if (evalPointForColor(b, r2, c2, WHITE) >= 150000) {
            b[a.r][a.c] = EMPTY;
            return [a, { r: r2, c: c2 }];
          }
        }
      }
      b[a.r][a.c] = EMPTY;
    }
    return null;
  }

  function hasImmediateWinFor(b, color) {
    for (var r = 0; r < N; r++) {
      for (var c = 0; c < N; c++) {
        if (b[r][c] !== EMPTY) continue;
        if (evalPointForColor(b, r, c, color) >= 150000) return true;
      }
    }
    return false;
  }

  function runAITurn() {
    if (state.ended || state.turn !== WHITE) return;
    var isGhost = isGhostOnline();
    var trialSpec = getActiveTrialSpec();
    var isBossOrSkill = isAiSkillMode() || isGhost;
    var diffLvl = state.mode === 'classic' ? state.diff : (isGhost ? 2 : (state.mode === 'gauntlet' ? 2 : ((state.mode === 'skill' && trialSpec.tier) ? trialSpec.tier.diff : 2)));
    var aggro = isGhost ? 0.82 : (state.mode === 'boss_rank1' ? 0.90 : (state.mode === 'gauntlet' ? Math.min(1, 0.72 + (state.gauntletWave || 1) * 0.08) : ((state.mode === 'skill' && trialSpec.tier) ? trialSpec.tier.skillAggro : 0.70)));

    // Beat 2 of 2-beat cadence: drop the follow-up stone cleanly 550ms after AI skill cast!
    if (state.aiPendingStone) {
      state.aiPendingStone = false;
      var mvBeat2 = findBestMove(state.board, WHITE, diffLvl);
      if (mvBeat2) placeStone(mvBeat2.r, mvBeat2.c, WHITE, isGhost);
      else finishMatch(0);
      return;
    }

    // #21 Contract: Ward puzzle aiSkillBait triggers reflection VFX & steals +2 Qi before White's move!
    if (state.mode === 'puzzle') {
      var pzBait = PUZZLES[state.puzzleIdx];
      if (pzBait && pzBait.aiSkillBait && state.wardedCells[BLACK]) {
        var bInfo = pzBait.aiSkillBait;
        if (isValidCoord(bInfo.r) && isValidCoord(bInfo.c) && checkAndTriggerWard(bInfo.r, bInfo.c, WHITE, bInfo.skill === 'flip' ? 3 : 2)) {
          updateBoardMomentumAndThreats();
          syncUI();
          state.aiPendingStone = true;
          state.aiDelay = 0.55;
          return;
        }
      }
    }

    // 1. Tier-3 Grandmasters, Gauntlet, #1 Champion Boss & Quickmatch Ghosts execute Double Surge (4Q) when forced mate exists!
    if (isBossOrSkill && state.p2Qi >= 4 && state.moveCount >= 6 && (isGhost || state.mode === 'boss_rank1' || state.mode === 'gauntlet' || (trialSpec.tier && trialSpec.tier.tier >= 3))) {
      var aiWinNow = findBestMove(state.board, WHITE, 2);
      if (!aiWinNow || aiWinNow.atk < 150000) {
        var pair = findAISurgePair(state.board);
        if (pair) {
          state.p2Qi -= 4;
          state.hitstop = 0.05;
          spawnFx({ kind: 'surgeAura', life: 0.65, maxLife: 0.65 });
          if (!isGhost) setRivalState('smug', pickQuip('aiSkillCast'));
          SFX.playSkill('double');
          showSkillBanner(L.bannerAIDouble, 1100);
          var pA = pair[0], pB = pair[1];
          state.board[pA.r][pA.c] = WHITE;
          state.moveCount += 1; state.p2Moves += 1;
          var xyA = cellXY(pA.r, pA.c);
          state.dropAnims.push({ r: pA.r, c: pA.c, t: 0, dur: 0.18 });
          spawnRing(xyA.x, xyA.y, '#e2e8f0', 22);
          placeStone(pB.r, pB.c, WHITE, isGhost);
          return;
        }
      }
    }

    // 2. 2-Beat AI Combat Cadence: Beat 1 casts skill with burst VFX + 50ms hitstop -> Beat 2 (550ms later) drops stone!
    if (isBossOrSkill && state.p2Qi >= 2 && state.moveCount >= 4 && Math.random() < aggro) {
      var playerBest = findBestMove(state.board, BLACK, 2);
      var aiBest = findBestMove(state.board, WHITE, 2);
      var rivalPref = getCurrentRival().pref;
      if (aiBest && aiBest.atk < 150000 && playerBest && playerBest.atk >= 2600) {
        var flipThreshold = rivalPref === 'flip' ? 3600 : 14000;
        var flipProb = rivalPref === 'flip' ? 0.78 : 0.30;
        var blowProb = rivalPref === 'blow' ? 0.80 : (rivalPref === 'seal' ? 0.32 : 0.62);
        var triedFlip = false;
        if (state.p2Qi >= 3 && playerBest.atk >= flipThreshold && Math.random() < flipProb) {
          var keyFlip = findStrongestEnemyStone(state.board, BLACK);
          if (keyFlip) {
            if (checkAndTriggerWard(keyFlip.r, keyFlip.c, WHITE, 3)) {
              state.aiPendingStone = true; state.aiDelay = 0.55; syncUI(); return;
            } else {
              state.board[keyFlip.r][keyFlip.c] = WHITE;
              var flipWins = checkWinFrom(state.board, keyFlip.r, keyFlip.c, WHITE);
              var blackStillMates = !flipWins && hasImmediateWinFor(state.board, BLACK);
              if (!blackStillMates) {
                triedFlip = true;
                state.lastMove = [keyFlip.r, keyFlip.c];
                state.p2Qi -= 3;
                state.moveCount += 1;
                state.p2Moves += 1;
                if (state.p2Moves % 2 === 0) state.p2Qi = Math.min(5, state.p2Qi + 1);
                var fp = cellXY(keyFlip.r, keyFlip.c);
                spawnFx({ kind: 'yinYang', x: fp.x, y: fp.y, life: 0.55, maxLife: 0.55 });
                spawnRing(fp.x, fp.y, '#c084fc', 42);
                spawnParticles(fp.x, fp.y, '#e2e8f0', 18);
                state.shake = 0.22;
                state.hitstop = 0.05;
                setRivalState('smug', pickQuip('aiSkillCast'));
                SFX.playSkill('flip');
                showSkillBanner(L.bannerAIFlip, 1000);
                if (flipWins) { state.winLine = flipWins; finishMatch(WHITE); return; }
                state.craterCell = null;
                state.turn = BLACK;
                state.wardedCells[BLACK] = null;
                state.p1SkillUsedTurn = false;
                if (isGhost && state.online) {
                  state.online.turnLeftSec = 20;
                  state.online.turnDeadlineMs = Date.now() + 20000;
                }
                pushRewindSnap();
                updateBoardMomentumAndThreats();
                syncUI();
                return;
              } else {
                state.board[keyFlip.r][keyFlip.c] = BLACK;
              }
            }
          }
        }
        if (!triedFlip && Math.random() < blowProb) {
          var keyBlack = findStrongestEnemyStone(state.board, BLACK);
          if (keyBlack) {
            if (!checkAndTriggerWard(keyBlack.r, keyBlack.c, WHITE, 2)) {
              state.board[keyBlack.r][keyBlack.c] = EMPTY;
              state.craterCell = [keyBlack.r, keyBlack.c];
              state.p2Qi -= 2;
              var kp = cellXY(keyBlack.r, keyBlack.c);
              state.flyingStones.push({ x: kp.x, y: kp.y, vx: -250, vy: -300, color: BLACK, life: 0.45 });
              spawnFx({ kind: 'gust', life: 0.45, maxLife: 0.45 });
              spawnRing(kp.x, kp.y, '#e0b865', 42);
              spawnParticles(kp.x, kp.y, '#c83e37', 16);
              state.shake = 0.20;
              state.hitstop = 0.05;
              setRivalState('smug', pickQuip('aiSkillCast'));
              SFX.playSkill('blow');
              showSkillBanner(L.bannerAIBlow, 1000);
            }
            updateBoardMomentumAndThreats();
            state.aiPendingStone = true; state.aiDelay = 0.55; syncUI(); return;
          }
        } else if (!triedFlip && (rivalPref === 'seal' || rivalPref === 'flip') && !state.wardedCells[WHITE] && Math.random() < 0.28) {
          var keyWhite = findStrongestEnemyStone(state.board, WHITE);
          if (keyWhite) {
            state.wardedCells[WHITE] = [keyWhite.r, keyWhite.c];
            state.p2Qi -= 2;
            var wp2 = cellXY(keyWhite.r, keyWhite.c);
            spawnFx({ kind: 'wardCast', x: wp2.x, y: wp2.y, life: 0.5, maxLife: 0.5 });
            spawnRing(wp2.x, wp2.y, '#e0b865', 38);
            state.hitstop = 0.05;
            setRivalState('smug', pickQuip('aiSkillCast'));
            SFX.playSkill('ward');
            showSkillBanner(L.bannerAIWard || 'MASTER SET: COUNTER WARD!', 1000);
            state.aiPendingStone = true; state.aiDelay = 0.55; syncUI(); return;
          }
        } else if (!triedFlip && state.board[playerBest.r][playerBest.c] === EMPTY && !isCrater(playerBest.r, playerBest.c)) {
          state.board[playerBest.r][playerBest.c] = SEALED;
          state.p2Qi -= 2;
          var sp = cellXY(playerBest.r, playerBest.c);
          spawnFx({ kind: 'sealSlam', x: sp.x, y: sp.y, life: 0.42, maxLife: 0.42 });
          spawnRing(sp.x, sp.y, '#c83e37', 38);
          state.hitstop = 0.05;
          setRivalState('smug', pickQuip('aiSkillCast'));
          SFX.playSkill('seal');
          showSkillBanner(L.bannerAISeal, 1000);
          if (isBoardFull(state.board)) { finishMatch(0); return; }
          updateBoardMomentumAndThreats();
          state.aiPendingStone = true; state.aiDelay = 0.55; syncUI(); return;
        }
      }
    }

    if (isGhost && state.moveCount >= 4 && Math.random() < 0.16 && L.emotes && L.emotes.length) {
      var gEm = L.emotes[Math.floor(Math.random() * L.emotes.length)];
      showEmoteBubble((state.online.opponentName || 'VS') + (isCN() ? '：' : ': ') + gEm);
    }

    var mv = findBestMove(state.board, WHITE, diffLvl);
    if (mv) placeStone(mv.r, mv.c, WHITE, isGhost);
    else finishMatch(0);
  }

  function update(dt) {
    state.elapsed += dt;
    if (state.hitstop > 0) {
      state.hitstop = Math.max(0, state.hitstop - dt);
      return;
    }
    state.shake = Math.max(0, state.shake - dt);

    if (state.aiDelay >= 0) {
      state.aiDelay -= dt;
      if (state.aiDelay <= 0) {
        state.aiDelay = -1;
        runAITurn();
      }
    }

    if (isOnlineMode() && !state.ended && state.online && state.online.connected) {
      if (!state.online.turnDeadlineMs) state.online.turnDeadlineMs = Date.now() + (state.online.turnLeftSec || 20) * 1000;
      var prevSec = Math.ceil(typeof state.online.turnLeftSec === 'number' ? state.online.turnLeftSec : 20);
      var realLeft = Math.max(0, (state.online.turnDeadlineMs - Date.now()) / 1000);
      state.online.turnLeftSec = realLeft;
      var nextSec = Math.ceil(realLeft);
      if (nextSec !== prevSec) {
        if (elRivalTag && !(state.online.reconnectSec > 0)) elRivalTag.textContent = L.onlineTimerFmt(nextSec);
        if (elTurn) elTurn.textContent = (state.turn === state.online.myColor ? L.onlineYourTurn : L.onlineOppTurn) + ' (' + nextSec + 's)';
      }
      if (state.online.turnLeftSec <= 0 && state.turn === state.online.myColor) {
        state.online.turnLeftSec = 20;
        state.online.turnDeadlineMs = Date.now() + 20000;
        var autoMv = findBestMove(state.board, state.online.myColor, 1);
        if (autoMv) placeStone(autoMv.r, autoMv.c, state.online.myColor, false);
      }
    } else if (isOnlineMode() && !state.ended && state.online && state.online.reconnectSec > 0) {
      var pRec = Math.ceil(state.online.reconnectSec);
      state.online.reconnectSec = Math.max(0, state.online.reconnectSec - dt);
      var nRec = Math.ceil(state.online.reconnectSec);
      if (nRec !== pRec && elRivalTag) elRivalTag.textContent = L.onlineReconnFmt(nRec);
    }

    for (var i = state.particles.length - 1; i >= 0; i--) {
      var p = state.particles[i];
      p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt;
      if (p.life <= 0) state.particles.splice(i, 1);
    }
    for (var f = state.flyingStones.length - 1; f >= 0; f--) {
      var fs = state.flyingStones[f];
      fs.x += fs.vx * dt; fs.y += fs.vy * dt; fs.life -= dt;
      if (fs.life <= 0) state.flyingStones.splice(f, 1);
    }
    for (var r = state.rings.length - 1; r >= 0; r--) {
      var rg = state.rings[r];
      rg.life -= dt;
      rg.r = rg.maxR * (1 - rg.life / rg.maxLife);
      if (rg.life <= 0) state.rings.splice(r, 1);
    }
    for (var da = state.dropAnims.length - 1; da >= 0; da--) {
      state.dropAnims[da].t += dt;
      if (state.dropAnims[da].t >= state.dropAnims[da].dur) state.dropAnims.splice(da, 1);
    }
    for (var fx = state.fxEffects.length - 1; fx >= 0; fx--) {
      state.fxEffects[fx].life -= dt;
      if (state.fxEffects[fx].life <= 0) state.fxEffects.splice(fx, 1);
    }
  }

  function draw() {
    var sz = state.size;
    var sx = state.shake > 0 ? (Math.random() - 0.5) * 7 : 0;
    var sy = state.shake > 0 ? (Math.random() - 0.5) * 7 : 0;

    ctx.save();
    ctx.clearRect(0, 0, sz, sz);
    ctx.translate(sx, sy);

    // 1. Pre-baked Hinoki Woodblock Board
    if (state.boardBgCanvas) {
      ctx.drawImage(state.boardBgCanvas, 0, 0, sz, sz);
    }

    // 2. Highlight valid skill targets for ALL 8 active skills (1-step & 2-step!)
    if (state.armedSkill) {
      var actColH = activeHumanColor();
      var foeColH = enemyOf(actColH);
      var pulse = 0.55 + Math.sin(state.elapsed * 8) * 0.35;
      if (state.armedSkill === 'blow' || state.armedSkill === 'flip') {
        ctx.strokeStyle = state.armedSkill === 'blow' ? 'rgba(253,224,71,' + pulse.toFixed(2) + ')' : 'rgba(192,132,252,' + pulse.toFixed(2) + ')';
        ctx.lineWidth = 2.4;
        for (var hr = 0; hr < N; hr++) {
          for (var hc = 0; hc < N; hc++) {
            if (state.board[hr][hc] === foeColH) {
              var hp = cellXY(hr, hc);
              ctx.beginPath(); ctx.arc(hp.x, hp.y, state.cell * 0.48, 0, Math.PI * 2); ctx.stroke();
            }
          }
        }
      } else if (state.armedSkill === 'ward') {
        ctx.strokeStyle = 'rgba(253,224,71,' + pulse.toFixed(2) + ')';
        ctx.lineWidth = 2.4;
        for (var wrh = 0; wrh < N; wrh++) {
          for (var wch = 0; wch < N; wch++) {
            if (state.board[wrh][wch] === actColH) {
              var wpH = cellXY(wrh, wch);
              ctx.beginPath(); ctx.arc(wpH.x, wpH.y, state.cell * 0.48, 0, Math.PI * 2); ctx.stroke();
            }
          }
        }
      } else if (state.armedSkill === 'shift') {
        if (!state.skillOriginCell) {
          ctx.strokeStyle = 'rgba(56,189,248,' + pulse.toFixed(2) + ')';
          ctx.lineWidth = 2.4;
          for (var shr = 0; shr < N; shr++) {
            for (var shc = 0; shc < N; shc++) {
              if (state.board[shr][shc] === actColH && hasAdjacentEmpty(state.board, shr, shc)) {
                var shP = cellXY(shr, shc);
                ctx.beginPath(); ctx.arc(shP.x, shP.y, state.cell * 0.48, 0, Math.PI * 2); ctx.stroke();
              }
            }
          }
        } else {
          var soR = state.skillOriginCell[0], soC = state.skillOriginCell[1];
          var soP = cellXY(soR, soC);
          ctx.strokeStyle = '#38bdf8';
          ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(soP.x, soP.y, state.cell * 0.52, 0, Math.PI * 2); ctx.stroke();
          ctx.strokeStyle = 'rgba(125,211,252,' + pulse.toFixed(2) + ')';
          ctx.fillStyle = 'rgba(56,189,248,0.22)';
          ctx.lineWidth = 2;
          for (var sdr = -1; sdr <= 1; sdr++) {
            for (var sdc = -1; sdc <= 1; sdc++) {
              var nrS = soR + sdr, ncS = soC + sdc;
              if (isAdjacentEmpty(state.board, soR, soC, nrS, ncS)) {
                var nSP = cellXY(nrS, ncS);
                ctx.beginPath(); ctx.arc(nSP.x, nSP.y, state.cell * 0.36, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
              }
            }
          }
        }
      } else if (state.armedSkill === 'seal') {
        // Highlight valid empty target cells near stones (or all open cells if sparse) for Seal!
        ctx.fillStyle = 'rgba(200, 62, 55, ' + (0.28 + pulse * 0.34).toFixed(2) + ')';
        ctx.strokeStyle = 'rgba(224, 184, 101, ' + pulse.toFixed(2) + ')';
        ctx.lineWidth = 1.4;
        for (var slr = 0; slr < N; slr++) {
          for (var slc = 0; slc < N; slc++) {
            if (state.board[slr][slc] !== EMPTY || isCrater(slr, slc)) continue;
            var nearSt = state.moveCount === 0;
            if (!nearSt) {
              for (var sdr2 = -2; sdr2 <= 2 && !nearSt; sdr2++) {
                for (var sdc2 = -2; sdc2 <= 2; sdc2++) {
                  var nr2 = slr + sdr2, nc2 = slc + sdc2;
                  if (nr2 >= 0 && nr2 < N && nc2 >= 0 && nc2 < N && (state.board[nr2][nc2] === BLACK || state.board[nr2][nc2] === WHITE)) { nearSt = true; break; }
                }
              }
            }
            if (!nearSt) continue;
            var slP = cellXY(slr, slc);
            ctx.beginPath(); ctx.arc(slP.x, slP.y, state.cell * 0.22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          }
        }
      } else if (state.armedSkill === 'swap') {
        if (!state.skillOriginCell) {
          ctx.strokeStyle = 'rgba(253,224,71,' + pulse.toFixed(2) + ')';
          ctx.lineWidth = 2.4;
          for (var swr = 0; swr < N; swr++) {
            for (var swc = 0; swc < N; swc++) {
              if (state.board[swr][swc] === actColH) {
                var swP = cellXY(swr, swc);
                ctx.beginPath(); ctx.arc(swP.x, swP.y, state.cell * 0.48, 0, Math.PI * 2); ctx.stroke();
              }
            }
          }
        } else {
          var swOP = cellXY(state.skillOriginCell[0], state.skillOriginCell[1]);
          ctx.strokeStyle = '#fde047';
          ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(swOP.x, swOP.y, state.cell * 0.52, 0, Math.PI * 2); ctx.stroke();
          ctx.strokeStyle = 'rgba(192,132,252,' + pulse.toFixed(2) + ')';
          ctx.lineWidth = 2.4;
          for (var swr2 = 0; swr2 < N; swr2++) {
            for (var swc2 = 0; swc2 < N; swc2++) {
              if (state.board[swr2][swc2] === foeColH) {
                var swP2 = cellXY(swr2, swc2);
                ctx.beginPath(); ctx.arc(swP2.x, swP2.y, state.cell * 0.48, 0, Math.PI * 2); ctx.stroke();
              }
            }
          }
        }
      }
    }

    // 3. Draw Placed 3D Stones & Jade Seals (with micro spring-drop bounce!)
    for (var r = 0; r < N; r++) {
      for (var c = 0; c < N; c++) {
        var val = state.board[r][c];
        if (val === EMPTY) continue;
        var sp = state.stoneSprites[val];
        var pt = cellXY(r, c);
        var sc = 1;
        for (var di = 0; di < state.dropAnims.length; di++) {
          var dan = state.dropAnims[di];
          if (dan.r === r && dan.c === c) {
            var pNorm = dan.t / dan.dur;
            sc = pNorm < 0.65 ? (1.38 - pNorm * 0.68) : (0.94 + (pNorm - 0.65) * 0.17);
            break;
          }
        }
        var halfS = sp.half * sc;
        ctx.drawImage(sp.canvas, pt.x - halfS, pt.y - halfS, halfS * 2, halfS * 2);
      }
    }

    // 3.2. Active Golden Lotus Counter-Wards (rotating octagonal protective seals!)
    for (var wcKey = 1; wcKey <= 2; wcKey++) {
      var wCell = state.wardedCells[wcKey];
      if (!wCell || state.board[wCell[0]][wCell[1]] !== wcKey) continue;
      var wPt = cellXY(wCell[0], wCell[1]);
      var wRad = state.cell * 0.50;
      ctx.save();
      ctx.translate(wPt.x, wPt.y);
      ctx.rotate(state.elapsed * (wcKey === BLACK ? 1.8 : -1.8));
      ctx.strokeStyle = wcKey === BLACK ? 'rgba(253, 224, 71, 0.92)' : 'rgba(167, 243, 208, 0.92)';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (var oct = 0; oct < 8; oct++) {
        var oa = (oct / 8) * Math.PI * 2;
        var ox = Math.cos(oa) * wRad;
        var oy = Math.sin(oa) * wRad;
        if (oct === 0) ctx.moveTo(ox, oy); else ctx.lineTo(ox, oy);
      }
      ctx.closePath();
      ctx.stroke();
      ctx.restore();
    }

    // 3.5. Shape-Coded Colorblind-Safe Threat Rings (Enemy = Crimson Diamond '!' / Player = Golden Double Ring!)
    if (state.threatCell && !state.ended && !(state.mode === 'puzzle' && state.hintCell)) {
      var tp = cellXY(state.threatCell.r, state.threatCell.c);
      var tPulse = 0.55 + Math.sin(state.elapsed * 10) * 0.35;
      var tr = state.cell * 0.48;
      var isEnemyThreat = state.threatCell.color !== activeHumanColor();
      ctx.save();
      if (isEnemyThreat) {
        ctx.strokeStyle = 'rgba(220, 38, 38, ' + tPulse.toFixed(2) + ')';
        ctx.fillStyle = 'rgba(200, 62, 55, 0.24)';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(tp.x, tp.y - tr); ctx.lineTo(tp.x + tr, tp.y);
        ctx.lineTo(tp.x, tp.y + tr); ctx.lineTo(tp.x - tr, tp.y);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#fef08a';
        ctx.font = '900 ' + Math.max(10, Math.round(state.cell * 0.46)) + 'px sans-serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('!', tp.x, tp.y + 0.5);
      } else {
        ctx.strokeStyle = 'rgba(224, 184, 101, ' + tPulse.toFixed(2) + ')';
        ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.arc(tp.x, tp.y, tr, 0, Math.PI * 2); ctx.stroke();
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(tp.x, tp.y, tr * 0.66, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.restore();
    }

    // 4. Last-Move Indicator Dot (with dark outer ring so it pops even on cosmos_gold!)
    if (state.lastMove) {
      var lp = cellXY(state.lastMove[0], state.lastMove[1]);
      var lc = state.board[state.lastMove[0]][state.lastMove[1]];
      if (lc === BLACK || lc === WHITE) {
        var ldR = Math.max(3, state.cell * 0.14);
        ctx.fillStyle = lc === BLACK ? '#fde047' : '#c83e37';
        ctx.strokeStyle = lc === BLACK ? '#090705' : '#fffbeb';
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(lp.x, lp.y, ldR, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
    }

    // 4.5. 1-Turn Swirling Sandstorm Crater after Sandstorm Gust!
    if (state.craterCell) {
      var cp = cellXY(state.craterCell[0], state.craterCell[1]);
      var cr = state.cell * 0.44;
      ctx.save();
      ctx.translate(cp.x, cp.y);
      ctx.rotate(state.elapsed * 5.2);
      ctx.strokeStyle = 'rgba(217, 119, 6, 0.85)';
      ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(0, 0, cr, 0, Math.PI * 1.45); ctx.stroke();
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.78)';
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(0, 0, cr * 0.62, Math.PI, Math.PI * 2.35); ctx.stroke();
      ctx.restore();
    }

    // 5. Oracle / Puzzle Hint Pulsing Golden Crosshair
    if (state.hintCell) {
      var hp2 = cellXY(state.hintCell[0], state.hintCell[1]);
      var hr2 = state.cell * (0.42 + Math.sin(state.elapsed * 8) * 0.08);
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(hp2.x, hp2.y, hr2, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(hp2.x - hr2 - 4, hp2.y); ctx.lineTo(hp2.x + hr2 + 4, hp2.y);
      ctx.moveTo(hp2.x, hp2.y - hr2 - 4); ctx.lineTo(hp2.x, hp2.y + hr2 + 4);
      ctx.stroke();
    }

    // 6. Desktop Hover Ghost Stone + Pending 2-Tap Confirm Ring + Touch-Hold Aiming Reticle & Precision Loupe!
    if (state.hoverCell && !state.aimCell && !state.armedSkill && !state.ended && canHumanInteract()) {
      var hv = state.hoverCell;
      if (state.board[hv[0]][hv[1]] === EMPTY && !isCrater(hv[0], hv[1])) {
        var hPt = cellXY(hv[0], hv[1]);
        ctx.save();
        ctx.globalAlpha = 0.46;
        ctx.fillStyle = state.turn === BLACK ? '#1e293b' : '#f5efe2';
        ctx.strokeStyle = '#e0b865';
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(hPt.x, hPt.y, state.cell * 0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.restore();
      }
    }

    if (state.pendingConfirmCell && !state.ended) {
      var pcPt = cellXY(state.pendingConfirmCell[0], state.pendingConfirmCell[1]);
      ctx.save();
      ctx.strokeStyle = '#e0b865';
      ctx.lineWidth = 2.6;
      ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.arc(pcPt.x, pcPt.y, state.cell * 0.52, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = state.turn === BLACK ? 'rgba(15, 23, 42, 0.52)' : 'rgba(255, 255, 255, 0.62)';
      ctx.beginPath(); ctx.arc(pcPt.x, pcPt.y, state.cell * 0.38, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    if (state.aimCell && !state.ended) {
      var ap = cellXY(state.aimCell[0], state.aimCell[1]);
      var aimCol = state.armedSkill ? '#c83e37' : '#e0b865';
      ctx.strokeStyle = state.armedSkill ? 'rgba(200,62,55,0.42)' : 'rgba(224,184,101,0.42)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(state.pad, ap.y); ctx.lineTo(state.pad + (N - 1) * state.cell, ap.y);
      ctx.moveTo(ap.x, state.pad); ctx.lineTo(ap.x, state.pad + (N - 1) * state.cell);
      ctx.stroke();
      ctx.strokeStyle = aimCol;
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(ap.x, ap.y, state.cell * 0.52, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = state.turn === BLACK ? 'rgba(15, 23, 42, 0.38)' : 'rgba(255, 255, 255, 0.48)';
      if (!state.armedSkill && state.board[state.aimCell[0]][state.aimCell[1]] === EMPTY && !isCrater(state.aimCell[0], state.aimCell[1])) {
        ctx.beginPath(); ctx.arc(ap.x, ap.y, state.cell * 0.4, 0, Math.PI * 2); ctx.fill();
      }

      // Mobile Touch Precision Loupe (~44px above finger so thumb NEVER hides target intersection!)
      if (state.aimPointerType === 'touch') {
        var loupeR = 38;
        var lx = Math.max(loupeR + 6, Math.min(sz - loupeR - 6, ap.x));
        var ly = ap.y - 44 - loupeR * 0.55;
        if (ly < loupeR + 6) ly = Math.min(sz - loupeR - 6, ap.y + 44 + loupeR * 0.55);
        var zoom = 1.9;
        var bSk = getBoardSkinObj();
        ctx.save();
        ctx.beginPath(); ctx.arc(lx, ly, loupeR, 0, Math.PI * 2); ctx.clip();
        ctx.fillStyle = bSk.baseA || '#d4a662';
        ctx.fillRect(lx - loupeR, ly - loupeR, loupeR * 2, loupeR * 2);
        if (state.boardBgCanvas) {
          ctx.translate(lx, ly);
          ctx.scale(zoom, zoom);
          ctx.drawImage(state.boardBgCanvas, -ap.x, -ap.y, sz, sz);
          for (var lr = Math.max(0, state.aimCell[0] - 2); lr <= Math.min(N - 1, state.aimCell[0] + 2); lr++) {
            for (var lc2 = Math.max(0, state.aimCell[1] - 2); lc2 <= Math.min(N - 1, state.aimCell[1] + 2); lc2++) {
              var lv = state.board[lr][lc2];
              if (lv === EMPTY) continue;
              var lsp = state.stoneSprites[lv];
              var lpt = cellXY(lr, lc2);
              ctx.drawImage(lsp.canvas, lpt.x - lsp.half - ap.x, lpt.y - lsp.half - ap.y, lsp.half * 2, lsp.half * 2);
            }
          }
        }
        ctx.restore();
        ctx.save();
        ctx.strokeStyle = aimCol;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(lx - 14, ly); ctx.lineTo(lx + 14, ly);
        ctx.moveTo(lx, ly - 14); ctx.lineTo(lx, ly + 14);
        ctx.stroke();
        if (!state.armedSkill && state.board[state.aimCell[0]][state.aimCell[1]] === EMPTY) {
          ctx.fillStyle = state.turn === BLACK ? 'rgba(15,23,42,0.72)' : 'rgba(255,250,240,0.82)';
          ctx.strokeStyle = '#e0b865';
          ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.arc(lx, ly, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }
        ctx.strokeStyle = '#e0b865';
        ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.arc(lx, ly, loupeR, 0, Math.PI * 2); ctx.stroke();
        var colLetter = 'ABCDEFGHIJKLM'.charAt(state.aimCell[1]);
        var coordTxt = colLetter + (N - state.aimCell[0]);
        ctx.fillStyle = 'rgba(20, 14, 10, 0.9)';
        ctx.fillRect(lx - 20, ly + loupeR - 14, 40, 14);
        ctx.fillStyle = '#f4d58a';
        ctx.font = '900 10px sans-serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(coordTxt, lx, ly + loupeR - 7);
        ctx.restore();
      }
    }

    // 7. Winning 5-in-a-Row Golden Lightning Link
    if (state.winLine && state.winLine.length >= 5) {
      var pStart = cellXY(state.winLine[0][0], state.winLine[0][1]);
      var pEnd = cellXY(state.winLine[state.winLine.length - 1][0], state.winLine[state.winLine.length - 1][1]);
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 4.5;
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(pStart.x, pStart.y); ctx.lineTo(pEnd.x, pEnd.y); ctx.stroke();
      for (var w = 0; w < state.winLine.length; w++) {
        var wp = cellXY(state.winLine[w][0], state.winLine[w][1]);
        ctx.strokeStyle = '#fffbeb';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(wp.x, wp.y, state.cell * 0.46, 0, Math.PI * 2); ctx.stroke();
      }
    }

    // 7.5. Cinematic Full-Board Skill VFX (Sandstorm Ribbons / Seal Slam / Taiji Yin-Yang / Surge Aura!)
    for (var fxi = 0; fxi < state.fxEffects.length; fxi++) {
      var fxo = state.fxEffects[fxi];
      var fProg = 1 - (fxo.life / fxo.maxLife);
      ctx.save();
      if (fxo.kind === 'gust') {
        ctx.globalAlpha = Math.max(0, 1 - fProg) * 0.72;
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 3.5;
        for (var gw = 0; gw < 5; gw++) {
          var gy = sz * (0.14 + gw * 0.18);
          var gxOff = -sz * 0.3 + fProg * sz * 1.4;
          ctx.beginPath();
          ctx.moveTo(gxOff - 90, gy);
          ctx.quadraticCurveTo(gxOff, gy - 18, gxOff + 95, gy + 8);
          ctx.stroke();
        }
      } else if (fxo.kind === 'sealSlam') {
        var slamScale = 2.4 - fProg * 1.4;
        ctx.globalAlpha = Math.max(0, 1 - fProg * 0.85);
        ctx.translate(fxo.x, fxo.y);
        ctx.scale(slamScale, slamScale);
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 3;
        ctx.strokeRect(-16, -16, 32, 32);
        ctx.fillStyle = '#fde047';
        ctx.font = '900 18px -apple-system, sans-serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(isCN() ? '封' : 'X', 0, 1);
      } else if (fxo.kind === 'yinYang') {
        var yr = state.cell * (0.55 + fProg * 0.7);
        ctx.globalAlpha = Math.max(0, 1 - fProg);
        ctx.translate(fxo.x, fxo.y);
        ctx.rotate(fProg * Math.PI * 3.5);
        ctx.strokeStyle = '#c084fc';
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(0, 0, yr, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = '#fde047';
        ctx.beginPath(); ctx.arc(0, -yr * 0.5, yr * 0.5, -Math.PI * 0.5, Math.PI * 0.5); ctx.stroke();
        ctx.beginPath(); ctx.arc(0, yr * 0.5, yr * 0.5, Math.PI * 0.5, Math.PI * 1.5); ctx.stroke();
      } else if (fxo.kind === 'surgeAura') {
        ctx.globalAlpha = Math.max(0, 1 - fProg) * 0.8;
        ctx.strokeStyle = '#34d399';
        ctx.lineWidth = 7;
        ctx.strokeRect(4, 4, sz - 8, sz - 8);
      } else if (fxo.kind === 'shiftTrail') {
        ctx.globalAlpha = Math.max(0, 1 - fProg) * 0.9;
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(fxo.x0, fxo.y0);
        ctx.lineTo(fxo.x1, fxo.y1);
        ctx.stroke();
      } else if (fxo.kind === 'wardCast' || fxo.kind === 'wardReflect') {
        var wrF = state.cell * (fxo.kind === 'wardReflect' ? (0.6 + fProg * 2.2) : (1.5 - fProg * 0.9));
        ctx.globalAlpha = Math.max(0, 1 - fProg);
        ctx.translate(fxo.x, fxo.y);
        ctx.rotate(fProg * Math.PI * 2.5);
        ctx.strokeStyle = fxo.kind === 'wardReflect' ? '#fde047' : '#34d399';
        ctx.lineWidth = fxo.kind === 'wardReflect' ? 4 : 2.6;
        ctx.beginPath();
        for (var oi = 0; oi < 8; oi++) {
          var oAng = (oi / 8) * Math.PI * 2;
          if (oi === 0) ctx.moveTo(Math.cos(oAng) * wrF, Math.sin(oAng) * wrF);
          else ctx.lineTo(Math.cos(oAng) * wrF, Math.sin(oAng) * wrF);
        }
        ctx.closePath(); ctx.stroke();
      } else if (fxo.kind === 'timeRewind') {
        ctx.globalAlpha = Math.max(0, 1 - fProg) * 0.85;
        ctx.translate(sz * 0.5, sz * 0.5);
        ctx.rotate(-fProg * Math.PI * 3);
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.arc(0, 0, sz * (0.44 - fProg * 0.25), 0, Math.PI * 1.55); ctx.stroke();
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(0, 0, sz * (0.28 - fProg * 0.14), Math.PI, Math.PI * 2.45); ctx.stroke();
      }
      ctx.restore();
    }

    // 8. Flying Blown Stones + Expanding Shockwave Rings + Particles
    for (var fs = 0; fs < state.flyingStones.length; fs++) {
      var fst = state.flyingStones[fs];
      var fsp = state.stoneSprites[fst.color];
      ctx.save();
      ctx.globalAlpha = Math.max(0, fst.life * 2.2);
      ctx.drawImage(fsp.canvas, fst.x - fsp.half, fst.y - fsp.half, fsp.half * 2, fsp.half * 2);
      ctx.restore();
    }
    for (var ri = 0; ri < state.rings.length; ri++) {
      var rg = state.rings[ri];
      ctx.save();
      ctx.globalAlpha = Math.max(0, rg.life / rg.maxLife);
      ctx.strokeStyle = rg.color;
      ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(rg.x, rg.y, rg.r, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }
    for (var pi = 0; pi < state.particles.length; pi++) {
      var pt = state.particles[pi];
      ctx.save();
      ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
      ctx.fillStyle = pt.color;
      ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  function loop(nowMs) {
    state.rafId = null;
    if (!state.lastFrameMs) state.lastFrameMs = nowMs;
    var dt = Math.min(0.05, Math.max(0.001, (nowMs - state.lastFrameMs) / 1000));
    state.lastFrameMs = nowMs;
    update(dt);
    draw();
    state.rafId = global.requestAnimationFrame(loop);
  }

  function startLoop() {
    if (state.rafId !== null) return;
    state.lastFrameMs = 0;
    state.rafId = global.requestAnimationFrame(loop);
  }

  function stopLoop() {
    if (state.rafId !== null) {
      global.cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }
  }

  function clientToCell(cx, cy) {
    var rect = state.canvasRect || canvas.getBoundingClientRect();
    if (!rect || rect.width <= 0 || rect.height <= 0) return null;
    var x = (cx - rect.left) * (state.size / rect.width);
    var y = (cy - rect.top) * (state.size / rect.height);
    if (isTabletopFlipped()) {
      x = state.size - x;
      y = state.size - y;
    }
    var c = Math.round((x - state.pad) / state.cell);
    var r = Math.round((y - state.pad) / state.cell);
    if (r < 0 || r >= N || c < 0 || c >= N) return null;
    return [r, c];
  }

  function isAnyModalOpen() {
    var list = [modalHall, modalTower, modalResult, modalRank, modalDuel, modalEmote];
    for (var i = 0; i < list.length; i++) {
      if (list[i] && !list[i].classList.contains('is-hidden')) return true;
    }
    return false;
  }

  function clearAim() {
    state.aimPointerId = null;
    state.aimCell = null;
  }

  function canHumanInteract() {
    if (state.ended || state.aiDelay >= 0 || isAnyModalOpen()) return false;
    if (state.flipLockUntil && Date.now() < state.flipLockUntil) return false;
    if (isOnlineMode()) return !!(state.online && state.online.connected && state.turn === state.online.myColor);
    if (!isAnyPvp() && state.turn !== BLACK) return false;
    return true;
  }

  function onBoardDown(id, cx, cy, pType) {
    if (!canHumanInteract() || state.aimPointerId !== null) return;
    SFX.unlock();
    refreshCanvasRect();
    var cell = clientToCell(cx, cy);
    if (!cell) return;
    state.aimPointerId = id;
    state.aimPointerType = pType || 'mouse';
    state.aimCell = cell;
  }

  function onBoardMove(id, cx, cy) {
    if (state.aimPointerId !== id) return;
    state.aimCell = clientToCell(cx, cy);
  }

  function onBoardUp(id) {
    if (state.aimPointerId !== id) return;
    var target = state.aimCell;
    var wasTouch = state.aimPointerType === 'touch';
    state.aimPointerId = null;
    state.aimCell = null;
    if (!target || !canHumanInteract()) return;
    if (state.armedSkill) {
      var okSkill = executePlayerSkillOnCell(target[0], target[1]);
      if (!okSkill) {
        showSkillBanner(isCN() ? '未选中有效目标 · 再点技能键取消' : 'Invalid target · tap skill to cancel', 1100);
      }
      return;
    }
    if (career.confirmTap && wasTouch && state.board[target[0]][target[1]] === EMPTY && !isCrater(target[0], target[1])) {
      if (state.pendingConfirmCell && state.pendingConfirmCell[0] === target[0] && state.pendingConfirmCell[1] === target[1]) {
        state.pendingConfirmCell = null;
        placeStone(target[0], target[1], state.turn);
      } else {
        state.pendingConfirmCell = [target[0], target[1]];
        syncUI();
      }
      return;
    }
    state.pendingConfirmCell = null;
    placeStone(target[0], target[1], state.turn);
  }

  canvas.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  canvas.addEventListener('gesturestart', function (e) { e.preventDefault(); });

  if (global.PointerEvent) {
    canvas.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      e.preventDefault();
      var pid = (typeof e.pointerId === 'number') ? e.pointerId : 0;
      try { canvas.setPointerCapture(pid); } catch (er) {}
      onBoardDown('p_' + pid, e.clientX, e.clientY, e.pointerType || 'mouse');
    });
    canvas.addEventListener('pointerleave', function () {
      state.hoverCell = null;
    });
    global.addEventListener('pointermove', function (e) {
      var pid = (typeof e.pointerId === 'number') ? e.pointerId : 0;
      if (state.aimPointerId !== null) {
        onBoardMove('p_' + pid, e.clientX, e.clientY);
      } else if (e.pointerType === 'mouse' && !isAnyModalOpen()) {
        refreshCanvasRect();
        var r = state.canvasRect;
        if (r && e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) {
          state.hoverCell = clientToCell(e.clientX, e.clientY);
        } else {
          state.hoverCell = null;
        }
      }
    });
    global.addEventListener('pointerup', function (e) {
      var pid = (typeof e.pointerId === 'number') ? e.pointerId : 0;
      onBoardUp('p_' + pid);
    });
    global.addEventListener('pointercancel', function (e) {
      if (!e || typeof e.pointerId !== 'number' || e.pointerId === 0 || state.aimPointerId === 'p_' + e.pointerId) {
        state.aimPointerId = null;
        state.aimCell = null;
      }
    });
    canvas.addEventListener('lostpointercapture', function () {
      state.aimPointerId = null;
      state.aimCell = null;
    });
  } else {
    canvas.addEventListener('touchstart', function (e) {
      state.lastTouchMs = Date.now();
      e.preventDefault();
      for (var i = 0; i < e.changedTouches.length; i++) {
        onBoardDown('t_' + e.changedTouches[i].identifier, e.changedTouches[i].clientX, e.changedTouches[i].clientY, 'touch');
      }
    }, false);
    canvas.addEventListener('touchmove', function (e) {
      state.lastTouchMs = Date.now();
      e.preventDefault();
      for (var i = 0; i < e.changedTouches.length; i++) {
        onBoardMove('t_' + e.changedTouches[i].identifier, e.changedTouches[i].clientX, e.changedTouches[i].clientY);
      }
    }, false);
    canvas.addEventListener('touchend', function (e) {
      state.lastTouchMs = Date.now();
      for (var i = 0; i < e.changedTouches.length; i++) onBoardUp('t_' + e.changedTouches[i].identifier);
    }, false);
    canvas.addEventListener('touchcancel', function () { state.aimPointerId = null; state.aimCell = null; }, false);
    canvas.addEventListener('mousedown', function (e) {
      if (Date.now() - state.lastTouchMs < 500 || e.button !== 0) return;
      onBoardDown('m_0', e.clientX, e.clientY, 'mouse');
    });
    global.addEventListener('mousemove', function (e) { onBoardMove('m_0', e.clientX, e.clientY); });
    global.addEventListener('mouseup', function () { onBoardUp('m_0'); });
  }

  // ==================== GRANDMASTER HALL & 50-STAGE TOWER MODALS ====================
  function showHallToast(msg) {
    if (!elHallToast) return;
    elHallToast.textContent = msg;
    elHallToast.classList.remove('is-hidden');
  }

  function switchHallTab(tabName) {
    state.hallTab = tabName;
    if (elHallToast) elHallToast.classList.add('is-hidden');
    var tabs = document.querySelectorAll('.hall-tab');
    for (var i = 0; i < tabs.length; i++) {
      var t = tabs[i].getAttribute('data-htab');
      tabs[i].classList[t === tabName ? 'add' : 'remove']('is-active');
    }
    var panes = ['campaign', 'seals', 'skins', 'bounties'];
    for (var j = 0; j < panes.length; j++) {
      var pEl = document.getElementById('hpane-' + panes[j]);
      if (pEl) pEl.classList[panes[j] === tabName ? 'remove' : 'add']('is-hidden');
    }
    renderHallModal();
  }

  function renderHallModal() {
    if (!modalHall) return;
    var solvedCnt = Object.keys(career.solvedPuzzles || {}).length;
    if (elHallBadge) elHallBadge.textContent = L.badge + ' · ' + L.sealsPillFmt(career.seals);
    if (elHallTitle) elHallTitle.textContent = L.hallTitle;
    if (elHallSub) elHallSub.textContent = L.hallSubFmt(getTotalStars(), solvedCnt, career.elo);

    var htc = document.getElementById('htab-campaign'); if (htc) htc.childNodes[0].nodeValue = L.hallTabCampaign;
    var hts = document.getElementById('htab-seals'); if (hts) hts.childNodes[0].nodeValue = L.hallTabSeals;
    var htk = document.getElementById('htab-skins'); if (htk) htk.childNodes[0].nodeValue = L.hallTabSkins;
    var htb = document.getElementById('htab-bounties'); if (htb) htb.childNodes[0].nodeValue = L.hallTabBounties;

    if (elDotSeals) elDotSeals.classList[hasAffordableSeal() ? 'remove' : 'add']('is-hidden');
    if (elDotSkins) elDotSkins.classList[hasAffordableSkin() ? 'remove' : 'add']('is-hidden');
    if (elDotBounties) elDotBounties.classList[countClaimableBounties() > 0 ? 'remove' : 'add']('is-hidden');

    // TAB A: Daily Rated Endgame + 4 Academies x 3 Tiers (uses isolated hallAcIdx/hallTierIdx preview state!)
    var dInf = getDailyEndgameInfo();
    if (elDailyTag) elDailyTag.textContent = L.hallDailyTag;
    if (elDailyStreak) elDailyStreak.textContent = L.hallDailyStreakFmt(dInf.streak);
    var nextDayN = dInf.streak + 1;
    var nextChest = (nextDayN % 7 === 0) ? 350 : ((nextDayN % 3 === 0) ? 150 : 0);
    if (elDailyRew) elDailyRew.textContent = dInf.doneToday ? L.hallDailyDone : L.hallDailyRewFmt(110 + nextDayN * 30 + nextChest, nextChest);
    if (elDailyTitle && dInf.puzzle) elDailyTitle.textContent = (isCN() ? dInf.puzzle.title_cn : dInf.puzzle.title_en);
    if (btnDailyGo) btnDailyGo.textContent = L.hallDailyGoBtn;

    if (!isAcademyUnlocked(state.hallAcIdx)) state.hallAcIdx = 0;
    var curAc = D.ACADEMIES[state.hallAcIdx] || D.ACADEMIES[0];
    var maxT = getMaxTierForAcademy(curAc.id) - 1;
    if (state.hallTierIdx > maxT) state.hallTierIdx = maxT;

    if (elAcademyGrid) {
      elAcademyGrid.innerHTML = '';
      for (var ai = 0; ai < D.ACADEMIES.length; ai++) {
        (function (idx, ac) {
          var unl = isAcademyUnlocked(idx);
          var stars = career.academyStars[ac.id] || 0;
          var btn = document.createElement('button'); btn.type = 'button';
          btn.className = 'ac-chip' + (state.hallAcIdx === idx ? ' is-active' : '') + (!unl ? ' is-locked' : '');
          var nm = document.createElement('div'); nm.className = 'ac-chip-name'; nm.textContent = tShort(ac);
          var st = document.createElement('div'); st.className = 'ac-chip-stars';
          st.textContent = !unl ? L.hallLocked : ((stars >= 1 ? '★' : '☆') + (stars >= 2 ? '★' : '☆') + (stars >= 3 ? '★' : '☆'));
          btn.appendChild(nm); btn.appendChild(st);
          btn.addEventListener('click', function () {
            SFX.unlock();
            if (!unl) { showHallToast(L.hallLockToast); return; }
            state.hallAcIdx = idx;
            state.hallTierIdx = Math.min(2, career.academyStars[ac.id] || 0);
            renderHallModal();
          });
          elAcademyGrid.appendChild(btn);
        })(ai, D.ACADEMIES[ai]);
      }
    }

    if (elHallTierRow) {
      elHallTierRow.innerHTML = '';
      var maxAllowedT = getMaxTierForAcademy(curAc.id);
      for (var ti = 0; ti < curAc.tiers.length; ti++) {
        (function (tIdx, tObj) {
          var tUnl = (tIdx + 1) <= maxAllowedT;
          var tb = document.createElement('button'); tb.type = 'button';
          tb.className = 'htier-btn' + (state.hallTierIdx === tIdx ? ' is-active' : '') + (!tUnl ? ' is-locked' : '');
          tb.textContent = tName(tObj) + ((career.academyStars[curAc.id] || 0) > tIdx ? '★' : '');
          tb.addEventListener('click', function () {
            SFX.unlock();
            if (!tUnl) { showHallToast(L.hallTierLockToast); return; }
            state.hallTierIdx = tIdx; renderHallModal();
          });
          elHallTierRow.appendChild(tb);
        })(ti, curAc.tiers[ti]);
      }
    }

    var acStarsNow = career.academyStars[curAc.id] || 0;
    var arenaRuleTxt = isCN() ? curAc.arenaRule_cn : curAc.arenaRule_en;
    var progHintTxt = (acStarsNow >= 1 && acStarsNow < 3 && curAc.idx < D.ACADEMIES.length - 1)
      ? L.hallClearedHint
      : (isCN() ? curAc.unlockHint_cn : curAc.unlockHint_en);
    if (elAcThumb) elAcThumb.src = curAc.portrait;
    if (elAcName) elAcName.textContent = tName(curAc) + ' · ' + (isCN() ? curAc.master_cn : curAc.master_en);
    if (elAcLore) elAcLore.textContent = (isCN() ? curAc.lore_cn : curAc.lore_en) + ' · ' + arenaRuleTxt;
    if (elAcHint) elAcHint.textContent = progHintTxt;
    if (btnGauntletGo) {
      var bestW = career.bestGauntletWave || 0;
      btnGauntletGo.textContent = isCN()
        ? ('无尽宗师连战（最高 ' + bestW + ' 连胜）')
        : ('Endless Gauntlet (Best ' + bestW + ' Streak)');
    }
    if (elHallStickyFoot) {
      elHallStickyFoot.classList[state.hallTab === 'campaign' ? 'remove' : 'add']('is-hidden');
    }
    if (btnHallFight) btnHallFight.textContent = L.hallFightBtn + ' · ' + tShort(curAc) + (isCN() ? ('（' + tName(curAc.tiers[state.hallTierIdx]) + '）') : (' (' + tName(curAc.tiers[state.hallTierIdx]) + ')'));

    // TAB B: 8-Choose-4 Secret Manual Deck Builder + 9 Refineable Skill Seals
    if (elDeckHead) elDeckHead.textContent = L.deckHeadFmt ? L.deckHeadFmt(career.equippedDeck.length) : ('Deck ' + career.equippedDeck.length + '/4');
    if (elDeckSub) elDeckSub.textContent = state.onlineTransport ? (L.deckSub || '') : (L.deckSubOffline || L.deckSub || '');
    if (elDeckPresets && D.DECK_PRESETS) {
      elDeckPresets.innerHTML = '';
      for (var dpi = 0; dpi < D.DECK_PRESETS.length; dpi++) {
        (function (pr) {
          var pb = document.createElement('button'); pb.type = 'button';
          pb.className = 'deck-preset-btn';
          pb.textContent = tName(pr);
          pb.addEventListener('click', function () {
            SFX.unlock(); SFX.playRewardChime();
            career.equippedDeck = sanitizeDeck(pr.skills);
            career.deckEdits = (career.deckEdits || 0) + 1;
            saveCareer(career);
            state.armedSkill = null; state.skillOriginCell = null;
            showHallToast(L.deckPresetToastFmt ? L.deckPresetToastFmt(tName(pr)) : tName(pr));
            syncUI(); renderHallModal();
          });
          elDeckPresets.appendChild(pb);
        })(D.DECK_PRESETS[dpi]);
      }
    }
    if (elDeckGrid) {
      elDeckGrid.innerHTML = '';
      for (var dgi = 0; dgi < ACTIVE_SKILL_IDS.length; dgi++) {
        (function (skId) {
          var spec = getSkillSpec(skId);
          var selIdx = career.equippedDeck.indexOf(skId);
          var isSel = selIdx !== -1;
          var chip = document.createElement('button'); chip.type = 'button';
          chip.className = 'deck-chip' + (isSel ? ' is-selected' : '');
          var cn = document.createElement('span'); cn.className = 'deck-chip-name';
          cn.textContent = (isSel ? '✓' : '') + (spec ? (isCN() ? spec.short_cn : spec.short_en) : skId);
          var cc = document.createElement('span'); cc.className = 'deck-chip-cost';
          cc.textContent = spec ? (spec.cost + (isCN() ? '气' : 'Q')) : '';
          chip.appendChild(cn); chip.appendChild(cc);
          chip.addEventListener('click', function () {
            SFX.unlock();
            var idxNow = career.equippedDeck.indexOf(skId);
            if (idxNow !== -1) {
              if (career.equippedDeck.length <= 1) return;
              career.equippedDeck.splice(idxNow, 1);
            } else {
              if (career.equippedDeck.length >= 4) {
                showHallToast(L.deckFullToast || 'Deck full (4/4)!');
                return;
              }
              career.equippedDeck.push(skId);
            }
            if (career.equippedDeck.length === 4) {
              career.deckEdits = (career.deckEdits || 0) + 1;
              saveCareer(career);
              state.armedSkill = null; state.skillOriginCell = null;
            }
            syncUI(); renderHallModal();
          });
          elDeckGrid.appendChild(chip);
        })(ACTIVE_SKILL_IDS[dgi]);
      }
    }

    if (elSealList) {
      elSealList.innerHTML = '';
      for (var si = 0; si < D.SKILL_SEALS.length; si++) {
        (function (spec) {
          var lv = career.skillSeals[spec.id] || 1;
          var isMax = lv >= spec.maxLv;
          var cost = spec.baseCost + (lv - 1) * spec.stepCost;
          var canAff = !isMax && career.seals >= cost;
          var row = document.createElement('div'); row.className = 'seal-row';
          var inf = document.createElement('div'); inf.className = 'seal-info';
          var sn = document.createElement('div'); sn.className = 'seal-name'; sn.textContent = tName(spec) + ' Lv.' + lv + '/' + spec.maxLv;
          var sd = document.createElement('div'); sd.className = 'seal-desc'; sd.textContent = tDesc(spec);
          inf.appendChild(sn); inf.appendChild(sd);
          var btn = document.createElement('button'); btn.type = 'button';
          btn.className = 'seal-btn' + (canAff ? ' is-ready' : '');
          btn.disabled = isMax || !canAff;
          btn.textContent = isMax ? L.hallSealMax : L.hallSealUpgradeFmt(cost);
          btn.addEventListener('click', function () {
            if (isMax || !spendSeals(cost)) { showHallToast(L.hallLackSeals); return; }
            SFX.unlock(); SFX.playRewardChime();
            career.skillSeals[spec.id] = lv + 1;
            flushCloudNow(); syncUI(); renderHallModal();
          });
          row.appendChild(inf); row.appendChild(btn); elSealList.appendChild(row);
        })(D.SKILL_SEALS[si]);
      }
    }

    // TAB C: 4 Luxury Boards + 4 Collectible Stone Sets
    var sbHead = document.getElementById('skin-board-head'); if (sbHead) sbHead.textContent = L.hallSkinBoardHead;
    var ssHead = document.getElementById('skin-stone-head'); if (ssHead) ssHead.textContent = L.hallSkinStoneHead;
    if (elBoardSkinGrid) {
      elBoardSkinGrid.innerHTML = '';
      for (var bi = 0; bi < D.BOARD_SKINS.length; bi++) {
        (function (sk) {
          var owned = !!career.ownedBoards[sk.id];
          var eq = career.boardSkin === sk.id;
          var card = document.createElement('div'); card.className = 'skin-card' + (eq ? ' is-equipped' : '');
          var sw = document.createElement('div'); sw.className = 'skin-swatch';
          sw.style.background = 'linear-gradient(135deg,' + sk.baseA + ',' + sk.baseB + ')';
          var nm = document.createElement('div'); nm.className = 'skin-name'; nm.textContent = tName(sk);
          var ds = document.createElement('div'); ds.className = 'skin-desc'; ds.textContent = tDesc(sk);
          var btn = document.createElement('button'); btn.type = 'button';
          btn.className = 'skin-btn' + (eq ? ' is-eq' : (!owned && career.seals >= sk.cost ? ' is-buy' : ''));
          btn.textContent = eq ? L.hallSkinEquipped : (owned ? L.hallSkinEquip : L.hallSkinBuyFmt(sk.cost));
          btn.addEventListener('click', function () {
            SFX.unlock();
            if (eq) return;
            if (!owned) {
              if (!spendSeals(sk.cost)) { showHallToast(L.hallLackSeals); return; }
              career.ownedBoards[sk.id] = true; SFX.playRewardChime();
            }
            career.boardSkin = sk.id; flushCloudNow();
            bakeBoardAndStones(); syncUI(); renderHallModal(); draw();
          });
          card.appendChild(sw); card.appendChild(nm); card.appendChild(ds); card.appendChild(btn);
          elBoardSkinGrid.appendChild(card);
        })(D.BOARD_SKINS[bi]);
      }
    }
    if (elStoneSkinGrid) {
      elStoneSkinGrid.innerHTML = '';
      for (var sti = 0; sti < D.STONE_SKINS.length; sti++) {
        (function (sk) {
          var owned = !!career.ownedStones[sk.id];
          var eq = career.stoneSkin === sk.id;
          var card = document.createElement('div'); card.className = 'skin-card' + (eq ? ' is-equipped' : '');
          var sw = document.createElement('div'); sw.className = 'skin-swatch';
          sw.style.background = 'linear-gradient(90deg,' + sk.b1 + ' 0%,' + sk.b0 + ' 48%,' + sk.w1 + ' 52%,' + sk.w2 + ' 100%)';
          var nm = document.createElement('div'); nm.className = 'skin-name'; nm.textContent = tName(sk);
          var ds = document.createElement('div'); ds.className = 'skin-desc'; ds.textContent = tDesc(sk);
          var btn = document.createElement('button'); btn.type = 'button';
          btn.className = 'skin-btn' + (eq ? ' is-eq' : (!owned && career.seals >= sk.cost ? ' is-buy' : ''));
          btn.textContent = eq ? L.hallSkinEquipped : (owned ? L.hallSkinEquip : L.hallSkinBuyFmt(sk.cost));
          btn.addEventListener('click', function () {
            SFX.unlock();
            if (eq) return;
            if (!owned) {
              if (!spendSeals(sk.cost)) { showHallToast(L.hallLackSeals); return; }
              career.ownedStones[sk.id] = true; SFX.playRewardChime();
            }
            career.stoneSkin = sk.id; flushCloudNow();
            bakeBoardAndStones(); syncUI(); renderHallModal(); draw();
          });
          card.appendChild(sw); card.appendChild(nm); card.appendChild(ds); card.appendChild(btn);
          elStoneSkinGrid.appendChild(card);
        })(D.STONE_SKINS[sti]);
      }
    }
    var scHead = document.getElementById('skin-chop-head');
    if (scHead) scHead.textContent = (L && L.hallChopHead) || (isCN() ? '传世御玺 · 破局私印' : 'Prestige Imperial Chops');
    if (elChopSkinGrid) {
      elChopSkinGrid.innerHTML = '';
      var chopsList = getPrestigeChopsList();
      if (!career.ownedChops) career.ownedChops = { vermilion_classic: true };
      for (var chi = 0; chi < chopsList.length; chi++) {
        (function (ch) {
          var ownedC = !!career.ownedChops[ch.id] || ch.cost === 0;
          var eqC = career.chopSkin === ch.id;
          var card = document.createElement('div'); card.className = 'skin-card' + (eqC ? ' is-equipped' : '');
          var sw = document.createElement('div'); sw.className = 'skin-swatch';
          sw.style.background = ch.bg || ch.color || '#b91c1c';
          sw.style.borderColor = ch.border || '#e0b865';
          sw.style.color = ch.ink || '#fef08a';
          sw.style.display = 'flex'; sw.style.alignItems = 'center'; sw.style.justifyContent = 'center';
          sw.style.fontSize = '11px'; sw.style.fontWeight = '900';
          sw.textContent = isCN() ? (ch.glyph_cn || ch.glyph || '印') : (ch.glyph_en || ch.glyph || 'SEAL');
          var nm = document.createElement('div'); nm.className = 'skin-name'; nm.textContent = tName(ch);
          var ds = document.createElement('div'); ds.className = 'skin-desc'; ds.textContent = tDesc(ch);
          var btn = document.createElement('button'); btn.type = 'button';
          btn.className = 'skin-btn' + (eqC ? ' is-eq' : (!ownedC && career.seals >= ch.cost ? ' is-buy' : ''));
          btn.textContent = eqC
            ? ((L && L.hallChopEquipped) || L.hallSkinEquipped)
            : (ownedC ? ((L && L.hallChopEquip) || L.hallSkinEquip) : ((L && L.hallChopBuyFmt) ? L.hallChopBuyFmt(ch.cost) : L.hallSkinBuyFmt(ch.cost)));
          btn.addEventListener('click', function () {
            SFX.unlock();
            if (eqC) return;
            if (!ownedC) {
              if (!spendSeals(ch.cost)) { showHallToast(L.hallLackSeals); return; }
              career.ownedChops[ch.id] = true; SFX.playRewardChime();
            }
            career.chopSkin = ch.id; flushCloudNow();
            bakeBoardAndStones(); syncUI(); renderHallModal(); draw();
          });
          card.appendChild(sw); card.appendChild(nm); card.appendChild(ds); card.appendChild(btn);
          elChopSkinGrid.appendChild(card);
        })(chopsList[chi]);
      }
    }

    // TAB D: 18 Claimable Bounties
    var bHead = document.getElementById('bounty-head'); if (bHead) bHead.textContent = L.hallBountyHead;
    if (elBountyList) {
      elBountyList.innerHTML = '';
      for (var ci = 0; ci < D.BOUNTIES.length; ci++) {
        (function (b) {
          var prog = Math.min(b.target, getBountyProgress(b));
          var claimed = !!career.claimedBounties[b.id];
          var ready = !claimed && prog >= b.target;
          var row = document.createElement('div'); row.className = 'bounty-row';
          var inf = document.createElement('div'); inf.className = 'bounty-info';
          var bn = document.createElement('div'); bn.className = 'bounty-name'; bn.textContent = tName(b);
          var bd = document.createElement('div'); bd.className = 'bounty-desc'; bd.textContent = tDesc(b);
          var bp = document.createElement('div'); bp.className = 'bounty-prog'; bp.textContent = prog + ' / ' + b.target;
          inf.appendChild(bn); inf.appendChild(bd); inf.appendChild(bp);
          var btn = document.createElement('button'); btn.type = 'button';
          btn.className = 'bounty-btn' + (ready ? ' is-ready' : (claimed ? ' is-done' : ''));
          btn.disabled = !ready;
          btn.textContent = claimed ? L.hallBountyClaimed : (ready ? L.hallBountyClaimFmt(b.seals) : L.hallBountyLockedFmt(b.seals));
          if (ready) {
            btn.addEventListener('click', function () {
              SFX.unlock(); SFX.playRewardChime();
              career.claimedBounties[b.id] = true;
              addSeals(b.seals);
              flushCloudNow(); syncUI(); renderHallModal();
            });
          }
          row.appendChild(inf); row.appendChild(btn); elBountyList.appendChild(row);
        })(D.BOUNTIES[ci]);
      }
    }
  }

  function renderTowerModal() {
    if (!modalTower) return;
    var solvedCnt = Object.keys(career.solvedPuzzles || {}).length;
    if (elTowerTitle) elTowerTitle.textContent = isCN() ? '五十重残局天梯塔' : '50-Stage Endgame Tower';
    if (elTowerSub) elTowerSub.textContent = isCN()
      ? ('已破 ' + solvedCnt + ' / ' + PUZZLES.length + ' 重（1-20 纯棋绝杀 · 21-50 神仙技能破阵）')
      : ('Cleared ' + solvedCnt + ' / ' + PUZZLES.length + ' Stages (1-20 Classic · 21-50 Arcane Skills)');

    if (elTowerChapters) {
      elTowerChapters.innerHTML = '';
      for (var ci = 0; ci < CHAPTERS.length; ci++) {
        (function (chIdx, ch) {
          var b = document.createElement('button'); b.type = 'button';
          b.className = 'tch-btn' + (state.towerChapterIdx === chIdx ? ' is-active' : '');
          b.textContent = tName(ch);
          b.addEventListener('click', function () { state.towerChapterIdx = chIdx; renderTowerModal(); });
          elTowerChapters.appendChild(b);
        })(ci, CHAPTERS[ci]);
      }
    }

    if (elTowerGrid) {
      elTowerGrid.innerHTML = '';
      var chObj = CHAPTERS[state.towerChapterIdx] || CHAPTERS[0];
      var s0 = chObj ? chObj.start : 0;
      var s1 = chObj ? chObj.end : Math.min(9, PUZZLES.length - 1);
      for (var pi = s0; pi <= s1 && pi < PUZZLES.length; pi++) {
        (function (idx, pz) {
          var solved = !!career.solvedPuzzles[pz.id];
          var b = document.createElement('button'); b.type = 'button';
          b.className = 'tpz-btn' + (solved ? ' is-solved' : '') + (state.puzzleIdx === idx ? ' is-cur' : '');
          b.textContent = (idx + 1) + (solved ? '✓' : '');
          b.addEventListener('click', function () {
            SFX.unlock();
            state.puzzleIdx = idx;
            modalTower.classList.add('is-hidden');
            startMatch('puzzle', false);
          });
          elTowerGrid.appendChild(b);
        })(pi, PUZZLES[pi]);
      }
    }
  }

  function openHallModal(tabName) {
    clearAim();
    state.hallAcIdx = state.academyIdx;
    state.hallTierIdx = state.trialTierIdx;
    if (tabName) switchHallTab(tabName);
    else renderHallModal();
    if (modalHall) modalHall.classList.remove('is-hidden');
  }

  // Tabs & Skill Buttons
  tabSkill.addEventListener('click', function () {
    SFX.unlock();
    if (state.mode === 'skill' && !state.ended && state.moveCount > 0) {
      openHallModal('campaign');
      return;
    }
    penalizeAbandonIfRanked();
    startMatch('skill', false);
  });
  tabPuzzle.addEventListener('click', function () { SFX.unlock(); penalizeAbandonIfRanked(); startMatch('puzzle', false); });
  if (tabHall) tabHall.addEventListener('click', function () { SFX.unlock(); openHallModal(state.hallTab || 'campaign'); });
  tabClassic.addEventListener('click', function () {
    SFX.unlock();
    openDuelModal();
  });
  if (btnChampGo) {
    btnChampGo.addEventListener('click', function () {
      SFX.unlock();
      penalizeAbandonIfRanked();
      startMatch('boss_rank1', false);
    });
  }

  if (btnHallClose) btnHallClose.addEventListener('click', function () {
    if (career.equippedDeck.length < 4) {
      career.equippedDeck = sanitizeDeck(career.equippedDeck);
      saveCareer(career);
      syncUI();
    }
    modalHall.classList.add('is-hidden');
  });
  if (btnTowerClose) btnTowerClose.addEventListener('click', function () { modalTower.classList.add('is-hidden'); });
  if (btnHallFight) btnHallFight.addEventListener('click', function () {
    SFX.unlock();
    penalizeAbandonIfRanked();
    state.academyIdx = state.hallAcIdx;
    state.trialTierIdx = state.hallTierIdx;
    startMatch('skill', false);
  });
  if (btnDailyGo) btnDailyGo.addEventListener('click', function () { SFX.unlock(); penalizeAbandonIfRanked(); startMatch('puzzle', true); });
  if (pillDaily) pillDaily.addEventListener('click', function () { SFX.unlock(); penalizeAbandonIfRanked(); startMatch('puzzle', true); });
  if (pillDeck) pillDeck.addEventListener('click', function () { SFX.unlock(); openHallModal('seals'); });
  if (btnGauntletGo) btnGauntletGo.addEventListener('click', function () {
    SFX.unlock(); penalizeAbandonIfRanked(); state.gauntletWave = 1; startMatch('gauntlet', false);
  });
  if (btnDuelGauntlet) btnDuelGauntlet.addEventListener('click', function () {
    SFX.unlock(); penalizeAbandonIfRanked(); state.gauntletWave = 1; startMatch('gauntlet', false);
  });
  if (btnDuelConfirm) btnDuelConfirm.addEventListener('click', function () {
    SFX.unlock();
    career.confirmTap = !career.confirmTap;
    state.pendingConfirmCell = null;
    saveCareer(career);
    renderDuelModal();
    syncUI();
  });
  if (btnCcOk) btnCcOk.addEventListener('click', function () {
    if (!state.pendingConfirmCell || state.ended) return;
    var pc = state.pendingConfirmCell;
    state.pendingConfirmCell = null;
    placeStone(pc[0], pc[1], state.turn);
  });
  if (btnCcCancel) btnCcCancel.addEventListener('click', function () {
    state.pendingConfirmCell = null;
    syncUI();
  });
  if (btnResSupport) btnResSupport.addEventListener('click', function () {
    if (B.triggerReward) B.triggerReward().then(function (r) { if (r && r.ok) btnResSupport.textContent = L.rewardDone || 'Thank you!'; });
  });
  var hallTabBtns = document.querySelectorAll('.hall-tab');
  for (var hbi = 0; hbi < hallTabBtns.length; hbi++) {
    (function (el) { el.addEventListener('click', function () { SFX.unlock(); switchHallTab(el.getAttribute('data-htab')); }); })(hallTabBtns[hbi]);
  }

  function pulseChargingBtn(btnEl, msg) {
    if (btnEl) {
      btnEl.classList.remove('is-pulse');
      void btnEl.offsetWidth;
      btnEl.classList.add('is-pulse');
    }
    showSkillBanner(msg, 1150);
    B.haptic('light');
  }

  function onSkillSlotClick(slotIdx) {
    var deck = getActiveDeck();
    var sk = deck[slotIdx];
    var btnEl = slotBtns[slotIdx];
    if (!sk) return;
    SFX.unlock();
    clearAim();
    if (!canCastSpecificSkill(sk)) {
      var actQi = getPlayerQi(activeHumanColor());
      var reqQ = getSkillQiCost(sk);
      var diffQ = Math.max(0, reqQ - actQi);
      var msg = diffQ > 0
        ? ((L && L.chargingSkillFmt) ? L.chargingSkillFmt(getSkillLabelName(sk), diffQ) : (isCN() ? ('还需再聚 ' + diffQ + ' 气（每2手+1气）') : ('Need ' + diffQ + ' more Qi (+1Q / 2 moves)')))
        : (state.p1SkillUsedTurn
          ? (isCN() ? '本回合已施展过神技，下回合再用！' : '1 skill per turn · ready next turn!')
          : (isCN() ? '当前棋面尚无合法目标' : 'No valid target on board yet'));
      pulseChargingBtn(btnEl, msg);
      return;
    }
    if (sk === 'double' || sk === 'rewind') {
      applySkillAction(activeHumanColor(), sk, {}, false);
      return;
    }
    if (state.armedSkill === sk) {
      state.armedSkill = null;
      state.skillOriginCell = null;
    } else {
      state.armedSkill = sk;
      state.skillOriginCell = null;
    }
    syncUI();
  }
  for (var slIdx = 0; slIdx < slotBtns.length; slIdx++) {
    (function (idx) {
      if (slotBtns[idx]) slotBtns[idx].addEventListener('click', function () { onSkillSlotClick(idx); });
    })(slIdx);
  }

  skEye.addEventListener('click', function () {
    if (!isAiSkillMode() && state.mode !== 'pvp_skill' && !isOnlineMode()) return;
    SFX.unlock();
    clearAim();
    if (state.moveCount === 0) {
      pulseChargingBtn(skEye, isCN() ? '先落一子再开天眼！' : 'Place a stone first for Oracle!');
      return;
    }
    if (!canCastSpecificSkill('eye')) {
      var actQiE = getPlayerQi(activeHumanColor());
      var msgE = actQiE < 1
        ? ((L && L.chargingSkillFmt) ? L.chargingSkillFmt(getSkillLabelName('eye'), 1) : (isCN() ? '还需再聚 1 气' : 'Need 1 more Qi'))
        : (isCN() ? '本回合已施展过神技' : '1 skill per turn');
      pulseChargingBtn(skEye, msgE);
      return;
    }
    var actCol = activeHumanColor();
    var eCost = (isAiSkillMode() && state.freeEyeLeft > 0) ? 0 : 1;
    if (eCost === 0) state.freeEyeLeft -= 1;
    else setPlayerQi(actCol, Math.max(0, getPlayerQi(actCol) - 1));
    if (!isAiSkillMode() || (career.skillSeals.eye || 1) < 3) state.p1SkillUsedTurn = true;
    state.skillsUsedTotal += 1;
    if (isAiSkillMode()) { career.totalSkills += 1; saveCareer(career); }
    state.armedSkill = null;
    state.skillOriginCell = null;
    var best = findBestMove(state.board, actCol, 2);
    if (best) {
      state.hintCell = [best.r, best.c];
      SFX.playSkill('oracle');
      B.haptic('light');
    }
    syncUI();
  });

  // ==================== v4.4 ZERO-CODE GLOBAL DAILY SYNC & DUEL / ONLINE / EMOTE MODALS ====================
  function showDuelToast(msg) {
    if (!elDuelToast) return;
    elDuelToast.textContent = msg;
    elDuelToast.classList.remove('is-hidden');
  }

  var ROOM_KEYPAD_CHARS = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  var DUEL_PRESET_BOARDS = [
    {
      turn: BLACK, p1Qi: 3, p2Qi: 2,
      stones: [[4,6,2],[5,6,2],[6,6,2],[7,6,2],[6,4,1],[6,5,1],[6,7,1],[6,8,1],[5,5,2],[7,7,1],[8,5,2]]
    },
    {
      turn: BLACK, p1Qi: 2, p2Qi: 2,
      stones: [[4,4,3],[8,8,3],[6,6,1],[6,7,2],[5,6,1],[7,7,2],[7,6,1],[5,7,2]]
    },
    {
      turn: BLACK, p1Qi: 3, p2Qi: 3,
      stones: [[5,5,1],[5,6,1],[5,7,1],[6,5,2],[6,6,2],[6,7,2],[7,5,1],[7,6,2],[4,7,2],[8,5,1]]
    }
  ];

  function getSelectedOnlineNick() {
    var list = L.onlineNicks || ['Ink Blade'];
    return list[state.onlineNickIdx % list.length] || getRankTitle(career.elo);
  }

  function renderOnlineKeypad() {
    if (!elOnlineKeypad) return;
    elOnlineKeypad.innerHTML = '';
    for (var ki = 0; ki < ROOM_KEYPAD_CHARS.length; ki++) {
      (function (ch) {
        var kb = document.createElement('button');
        kb.type = 'button';
        kb.className = 'kp-btn';
        kb.textContent = ch;
        kb.addEventListener('click', function () {
          if (state.onlineJoinCode.length < 4) {
            state.onlineJoinCode += ch;
            renderDuelModal();
          }
        });
        elOnlineKeypad.appendChild(kb);
      })(ROOM_KEYPAD_CHARS.charAt(ki));
    }
    var delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'kp-btn kp-act';
    delBtn.textContent = '←';
    delBtn.addEventListener('click', function () {
      state.onlineJoinCode = state.onlineJoinCode.slice(0, -1);
      renderDuelModal();
    });
    var clrBtn = document.createElement('button');
    clrBtn.type = 'button';
    clrBtn.className = 'kp-btn kp-act';
    clrBtn.textContent = isCN() ? '清' : 'CLR';
    clrBtn.addEventListener('click', function () {
      state.onlineJoinCode = '';
      renderDuelModal();
    });
    elOnlineKeypad.appendChild(delBtn);
    elOnlineKeypad.appendChild(clrBtn);
  }

  function loadDuelPreset(presetIdx) {
    var spec = DUEL_PRESET_BOARDS[presetIdx % DUEL_PRESET_BOARDS.length];
    if (!spec) return;
    penalizeAbandonIfRanked();
    startMatch('pvp_skill', false);
    state.board = emptyBoard();
    var mCnt = 0;
    for (var i = 0; i < spec.stones.length; i++) {
      var s = spec.stones[i];
      state.board[s[0]][s[1]] = s[2];
      if (s[2] === BLACK || s[2] === WHITE) mCnt++;
    }
    state.turn = spec.turn;
    state.p1Qi = spec.p1Qi;
    state.p2Qi = spec.p2Qi;
    state.moveCount = mCnt;
    state.rewindStack = [];
    pushRewindSnap();
    updateBoardMomentumAndThreats();
    syncUI();
    draw();
    var pInfo = (L.duelPresets && L.duelPresets[presetIdx % L.duelPresets.length]) || { name: '2P Clash' };
    showSkillBanner(pInfo.name + '!', 1200);
  }

  function renderDuelModal() {
    if (!modalDuel) return;
    var hasOnline = !!state.onlineTransport;
    var dt = document.getElementById('duel-title');
    if (dt) dt.textContent = hasOnline ? (L.duelTitle || '') : (L.duelTitleOffline || L.duelTitle || '');
    var ds = document.getElementById('duel-sub');
    if (ds) ds.textContent = hasOnline ? (L.duelSub || '') : (L.duelSubOffline || L.duelSub || '');
    var dlh = document.getElementById('duel-local-head'); if (dlh && L.duelLocalHead) dlh.textContent = L.duelLocalHead;
    if (btnDuelTabletop) {
      btnDuelTabletop.textContent = state.tabletopFlip ? (L.tabletopOn || 'Flip ON') : (L.tabletopOff || 'Flip OFF');
      btnDuelTabletop.classList[state.tabletopFlip ? 'add' : 'remove']('is-on');
    }
    if (btnDuelConfirm) {
      btnDuelConfirm.textContent = career.confirmTap
        ? ((L && L.confirmTapOn) || (isCN() ? '防误触落子确认：已开启' : '2-Tap Confirm: ON'))
        : ((L && L.confirmTapOff) || (isCN() ? '防误触落子确认：关闭（点击开启）' : '2-Tap Confirm: OFF'));
      btnDuelConfirm.classList[career.confirmTap ? 'add' : 'remove']('is-on');
    }
    if (btnDuelGauntlet) {
      btnDuelGauntlet.textContent = isCN()
        ? ('无尽宗师连战（最高 ' + (career.bestGauntletWave || 0) + ' 连胜）')
        : ('Endless Gauntlet (Best ' + (career.bestGauntletWave || 0) + ')');
    }
    if (btnGoPvpSkill && L.btnGoPvpSkill) btnGoPvpSkill.textContent = L.btnGoPvpSkill;
    if (btnGoPvpPure && L.btnGoPvpPure) btnGoPvpPure.textContent = L.btnGoPvpPure;
    if (btnGoClassicAI && L.btnGoClassicAI) btnGoClassicAI.textContent = L.btnGoClassicAI;
    if (btnDuelClose) btnDuelClose.textContent = L.closeBtn;
    var oh = document.getElementById('online-head'); if (oh && L.onlineHead) oh.textContent = L.onlineHead;
    if (btnOnlineQuickmatch && L.onlineQuickBtn) btnOnlineQuickmatch.textContent = L.onlineQuickBtn;
    if (btnOnlineNick) btnOnlineNick.textContent = L.onlineNickFmt ? L.onlineNickFmt(getSelectedOnlineNick()) : getSelectedOnlineNick();
    if (btnOnlineCodeToggle) btnOnlineCodeToggle.textContent = L.onlineCodeSlotFmt ? L.onlineCodeSlotFmt(state.onlineJoinCode) : state.onlineJoinCode;
    if (btnOnlineCreate && L.onlineCreateBtn) btnOnlineCreate.textContent = L.onlineCreateBtn;
    if (btnOnlineJoin && L.onlineJoinBtn) btnOnlineJoin.textContent = L.onlineJoinBtn;
    if (btnOnlineLeave && L.onlineLeaveBtn) btnOnlineLeave.textContent = L.onlineLeaveBtn;
    var dsh = document.getElementById('daily-sync-head'); if (dsh && L.dailySyncHead) dsh.textContent = L.dailySyncHead;
    if (elDailySyncCard) {
      var dInf = getDailyEndgameInfo();
      var dPz = PUZZLES[dInf.pzIdx] || PUZZLES[0];
      var dTitle = dPz ? (isCN() ? dPz.title_cn : dPz.title_en) : '';
      elDailySyncCard.textContent = L.dailySyncInfoFmt
        ? L.dailySyncInfoFmt(dInf.pzIdx + 1, dTitle)
        : ('#' + (dInf.pzIdx + 1) + ' ' + dTitle);
    }
    if (btnDailySyncGo && L.dailySyncGoBtn) btnDailySyncGo.textContent = L.dailySyncGoBtn;
    if (btnTowerPickGo && L.towerPickBtn) btnTowerPickGo.textContent = L.towerPickBtn;
    if (elOnlinePanel) {
      elOnlinePanel.classList[state.onlineTransport ? 'remove' : 'add']('is-hidden');
    }
    if (elDuelPresetRow && L.duelPresets) {
      elDuelPresetRow.innerHTML = '';
      for (var pi = 0; pi < L.duelPresets.length; pi++) {
        (function (idx, item) {
          var pb = document.createElement('button');
          pb.type = 'button';
          pb.className = 'duel-preset-btn';
          pb.textContent = item.name;
          pb.addEventListener('click', function () {
            SFX.unlock();
            modalDuel.classList.add('is-hidden');
            loadDuelPreset(idx);
          });
          elDuelPresetRow.appendChild(pb);
        })(pi, L.duelPresets[pi]);
      }
    }
  }

  function openDuelModal() {
    clearAim();
    if (elDuelToast) elDuelToast.classList.add('is-hidden');
    if (elOnlineKeypad && !elOnlineKeypad.childNodes.length) renderOnlineKeypad();
    renderDuelModal();
    if (modalDuel) modalDuel.classList.remove('is-hidden');
  }

  if (btnDuelClose) btnDuelClose.addEventListener('click', function () { modalDuel.classList.add('is-hidden'); });
  if (btnTabletop) {
    btnTabletop.addEventListener('click', function () {
      SFX.unlock();
      state.tabletopFlip = !state.tabletopFlip;
      career.tabletopFlip = state.tabletopFlip;
      saveCareer(career);
      showSkillBanner(state.tabletopFlip ? (L.tabletopShortOn || 'Flip ON') : (L.tabletopShortOff || 'Flip OFF'), 900);
      syncUI();
    });
  }
  if (btnDuelTabletop) {
    btnDuelTabletop.addEventListener('click', function () {
      SFX.unlock();
      state.tabletopFlip = !state.tabletopFlip;
      career.tabletopFlip = state.tabletopFlip;
      saveCareer(career);
      renderDuelModal();
      syncUI();
    });
  }
  if (btnGoPvpSkill) btnGoPvpSkill.addEventListener('click', function () { SFX.unlock(); penalizeAbandonIfRanked(); startMatch('pvp_skill', false); });
  if (btnGoPvpPure) btnGoPvpPure.addEventListener('click', function () { SFX.unlock(); penalizeAbandonIfRanked(); startMatch('pvp', false); });
  if (btnGoClassicAI) btnGoClassicAI.addEventListener('click', function () { SFX.unlock(); penalizeAbandonIfRanked(); startMatch('classic', false); });

  if (btnDailySyncGo) {
    btnDailySyncGo.addEventListener('click', function () {
      SFX.unlock();
      penalizeAbandonIfRanked();
      if (modalDuel) modalDuel.classList.add('is-hidden');
      startMatch('puzzle', true);
    });
  }
  if (btnTowerPickGo) {
    btnTowerPickGo.addEventListener('click', function () {
      SFX.unlock();
      if (modalDuel) modalDuel.classList.add('is-hidden');
      renderTowerModal();
      if (modalTower) modalTower.classList.remove('is-hidden');
    });
  }

  if (btnOnlineQuickmatch) {
    btnOnlineQuickmatch.addEventListener('click', function () {
      if (!state.onlineTransport || typeof state.onlineTransport.quickMatch !== 'function') return;
      SFX.unlock();
      if (elOnlineInviteBox) elOnlineInviteBox.classList.add('is-hidden');
      state.onlineTransport.quickMatch({ nickname: getSelectedOnlineNick(), elo: career.elo, deck: getActiveDeck() });
    });
  }
  if (btnOnlineNick) {
    btnOnlineNick.addEventListener('click', function () {
      SFX.unlock();
      state.onlineNickIdx = (state.onlineNickIdx + 1) % ((L.onlineNicks && L.onlineNicks.length) || 1);
      renderDuelModal();
    });
  }
  if (btnOnlineCodeToggle) {
    btnOnlineCodeToggle.addEventListener('click', function () {
      SFX.unlock();
      if (elOnlineKeypad) {
        if (!elOnlineKeypad.childNodes.length) renderOnlineKeypad();
        elOnlineKeypad.classList.toggle('is-hidden');
      }
    });
  }
  if (btnOnlineCreate) {
    btnOnlineCreate.addEventListener('click', function () {
      if (!state.onlineTransport || typeof state.onlineTransport.createRoom !== 'function') return;
      SFX.unlock();
      state.onlineTransport.createRoom({ nickname: getSelectedOnlineNick(), elo: career.elo, deck: getActiveDeck() });
    });
  }
  if (btnOnlineJoin) {
    btnOnlineJoin.addEventListener('click', function () {
      if (!state.onlineTransport || typeof state.onlineTransport.joinRoom !== 'function') return;
      SFX.unlock();
      var roomCode = String(state.onlineJoinCode || '').toUpperCase();
      if (roomCode.length < 4) {
        if (elOnlineKeypad) elOnlineKeypad.classList.remove('is-hidden');
        showDuelToast(L.onlineRoomPh || 'Enter 4-char room code');
        return;
      }
      state.onlineTransport.joinRoom(roomCode, { nickname: getSelectedOnlineNick(), elo: career.elo, deck: getActiveDeck() });
    });
  }
  if (btnOnlineLeave) {
    btnOnlineLeave.addEventListener('click', function () {
      SFX.unlock();
      if (state.onlineTransport && typeof state.onlineTransport.leaveRoom === 'function') state.onlineTransport.leaveRoom();
      if (elOnlineStatusBox) elOnlineStatusBox.classList.add('is-hidden');
      if (isOnlineMode()) startMatch('skill', false);
    });
  }

  function openEmoteModal() {
    if (!modalEmote || !elEmoteGrid) return;
    clearAim();
    var et = document.getElementById('emote-title'); if (et && L.emoteTitle) et.textContent = L.emoteTitle;
    if (btnEmoteClose) btnEmoteClose.textContent = L.closeBtn;
    elEmoteGrid.innerHTML = '';
    var list = L.emotes || ['Nice move!', 'Rematch!'];
    for (var ei = 0; ei < list.length; ei++) {
      (function (idx, txt) {
        var eb = document.createElement('button'); eb.type = 'button';
        eb.className = 'emote-btn';
        eb.textContent = txt;
        eb.addEventListener('click', function () {
          SFX.unlock(); SFX.playRewardChime();
          modalEmote.classList.add('is-hidden');
          showEmoteBubble((isCN() ? '我：' : 'Me: ') + txt);
          if (isOnlineMode() && state.onlineTransport && typeof state.onlineTransport.sendAction === 'function') {
            if (isGhostOnline()) {
              setTimeout(function () {
                if (isGhostOnline() && !state.ended && L.emotes && L.emotes.length) {
                  var rep = L.emotes[(idx + 1) % L.emotes.length];
                  showEmoteBubble((state.online.opponentName || 'VS') + (isCN() ? '：' : ': ') + rep);
                }
              }, 850);
            } else {
              state.onlineTransport.sendAction({ type: 'emote', idx: idx, text: txt });
            }
          }
        });
        elEmoteGrid.appendChild(eb);
      })(ei, list[ei]);
    }
    modalEmote.classList.remove('is-hidden');
  }
  if (btnEmote) btnEmote.addEventListener('click', openEmoteModal);
  if (btnEmoteClose) btnEmoteClose.addEventListener('click', function () { modalEmote.classList.add('is-hidden'); });

  // Puzzle Tower Controls
  btnPzPrev.addEventListener('click', function () {
    SFX.unlock();
    state.puzzleIdx = (state.puzzleIdx - 1 + PUZZLES.length) % PUZZLES.length;
    startMatch('puzzle', false);
  });
  if (btnPzList) {
    btnPzList.addEventListener('click', function () {
      SFX.unlock();
      clearAim();
      state.towerChapterIdx = Math.floor(state.puzzleIdx / 10);
      renderTowerModal();
      modalTower.classList.remove('is-hidden');
    });
  }
  btnPzNext.addEventListener('click', function () {
    SFX.unlock();
    state.puzzleIdx = (state.puzzleIdx + 1) % PUZZLES.length;
    startMatch('puzzle', false);
  });
  btnPzReset.addEventListener('click', function () { SFX.unlock(); startMatch('puzzle', state.dailyMode); });
  if (btnPziPrev) btnPziPrev.addEventListener('click', function () { btnPzPrev.click(); });
  if (btnPziList) btnPziList.addEventListener('click', function () { if (btnPzList) btnPzList.click(); });
  if (btnPziHint) btnPziHint.addEventListener('click', function () { btnPzHint.click(); });
  if (btnPziReset) btnPziReset.addEventListener('click', function () { btnPzReset.click(); });
  if (btnPziNext) btnPziNext.addEventListener('click', function () { btnPzNext.click(); });

  btnPzHint.addEventListener('click', function () {
    if (state.ended || state.aiDelay >= 0) return;
    SFX.unlock();
    var pz = PUZZLES[state.puzzleIdx];
    var best = null;
    if (pz && pz.comboPlace && pz.comboTarget) {
      if (state.skillsUsedTotal === 0 && pz.hint) best = { r: pz.hint[0], c: pz.hint[1] };
      else if (state.p1Moves === 0 && state.board[pz.comboPlace[0]][pz.comboPlace[1]] === EMPTY) best = { r: pz.comboPlace[0], c: pz.comboPlace[1] };
      else if (state.board[pz.comboTarget[0]][pz.comboTarget[1]] === WHITE) best = { r: pz.comboTarget[0], c: pz.comboTarget[1] };
    }
    if (!best) {
      best = (state.moveCount === 0 && state.skillsUsedTotal === 0 && pz && pz.hint) ? { r: pz.hint[0], c: pz.hint[1] } : findBestMove(state.board, BLACK, 2);
    }
    if (best) {
      state.hintCell = [best.r, best.c];
      SFX.playSkill('oracle');
      B.haptic('light');
    }
  });

  // Classic / 2P Controls
  if (btnPvpToggle) {
    btnPvpToggle.addEventListener('click', function () {
      SFX.unlock(); penalizeAbandonIfRanked();
      startMatch(state.mode === 'pvp' ? 'pvp_skill' : 'pvp', false);
    });
  }
  btnDiff.addEventListener('click', function () {
    SFX.unlock();
    penalizeAbandonIfRanked();
    state.diff = (state.diff + 1) % 3;
    startMatch('classic', false);
  });
  btnUndo.addEventListener('click', function () {
    if (!state.history.length || state.ended || state.aiDelay >= 0) return;
    SFX.unlock();
    var snap = state.history.pop();
    state.board = snap.board;
    state.turn = snap.turn;
    state.lastMove = snap.lastMove;
    state.moveCount = snap.moveCount;
    state.hintCell = null;
    state.aimCell = null;
    state.aimPointerId = null;
    state.usedUndo = true;
    updateBoardMomentumAndThreats();
    syncUI();
  });
  btnRestart.addEventListener('click', function () { SFX.unlock(); penalizeAbandonIfRanked(); startMatch(state.mode, false); });

  function launchNextAction() {
    if (isOnlineMode() && state.online) {
      if (state.online.isGhost) {
        state.online.turnLeftSec = 20;
        state.online.connected = true;
        state.online.oppLeft = false;
        btnResAgain.disabled = false;
        startMatch('online_skill', false);
        syncUI(); draw();
        return;
      }
      if (state.online.oppLeft || !state.online.connected || !state.onlineTransport) {
        modalResult.classList.add('is-hidden');
        openDuelModal();
        return;
      }
      if (typeof state.onlineTransport.requestRematch === 'function') {
        state.onlineTransport.requestRematch();
        if (elResUnlock) {
          elResUnlock.textContent = L.onlineRematchSent || 'Rematch requested...';
          elResUnlock.classList.remove('is-hidden');
        }
        btnResAgain.textContent = L.onlineRematchWaitBtn || 'Waiting...';
        btnResAgain.disabled = true;
        btnRevAgain.textContent = btnResAgain.textContent;
        showEmoteBubble(L.onlineRematchSent || 'Rematch requested...');
      }
      return;
    }
    if (state.mode === 'gauntlet' && state.winner === BLACK) {
      state.gauntletWave = (state.gauntletWave || 1) + 1;
      startMatch('gauntlet', false);
    } else if (state.mode === 'puzzle' && state.winner === BLACK && !state.dailyMode) {
      state.puzzleIdx = (state.puzzleIdx + 1) % PUZZLES.length;
      startMatch('puzzle', false);
    } else if (state.mode === 'skill' && state.nextTrialAcIdx !== null) {
      state.academyIdx = state.nextTrialAcIdx;
      state.trialTierIdx = state.nextTrialTierIdx || 0;
      startMatch('skill', false);
    } else {
      startMatch(state.mode, state.dailyMode);
    }
  }

  btnRevReport.addEventListener('click', function () {
    if (state.ended) modalResult.classList.remove('is-hidden');
  });
  btnRevAgain.addEventListener('click', launchNextAction);
  btnResAgain.addEventListener('click', launchNextAction);
  btnResClose.addEventListener('click', function () { modalResult.classList.add('is-hidden'); });

  btnMute.addEventListener('click', function () {
    var m = !SFX.isMuted();
    SFX.setMuted(m);
    if (m) { iconSndOn.classList.add('is-hidden'); iconSndOff.classList.remove('is-hidden'); }
    else { iconSndOff.classList.add('is-hidden'); iconSndOn.classList.remove('is-hidden'); }
  });

  function buildBattlePosterDataUrl() {
    try {
      var W = 720, H = 960;
      var pc = document.createElement('canvas');
      pc.width = W;
      pc.height = H;
      var g = pc.getContext('2d');
      var sum = state.lastResultSummary || {
        headline: L.winTitle,
        stamp: getRankTitle(career.elo),
        hallLabel: L.modeSkill,
        elo: career.elo,
        rankName: getRankTitle(career.elo),
        beatPct: 88,
        moves: state.moveCount || 15,
        skills: state.skillsUsedTotal || 2,
        decisiveSkill: state.lastSkillUsed ? getSkillLabelName(state.lastSkillUsed) : '',
        stars: getTotalStars(),
        solved: Object.keys(career.solvedPuzzles || {}).length,
        totalPuzzles: PUZZLES.length,
        playerWon: true,
        isBossWin: false,
        isPvp: false,
        dare: L.posterDareWin
      };

      // Deep dark-walnut ink lacquer gradient backdrop
      var bg = g.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, '#2a160c');
      bg.addColorStop(0.45, '#190d07');
      bg.addColorStop(1, '#110804');
      g.fillStyle = bg;
      g.fillRect(0, 0, W, H);

      // Subtle gilded outer & inner frames
      g.strokeStyle = 'rgba(244, 201, 106, 0.72)';
      g.lineWidth = 4;
      g.strokeRect(18, 18, W - 36, H - 36);
      g.strokeStyle = 'rgba(244, 201, 106, 0.28)';
      g.lineWidth = 1.5;
      g.strokeRect(28, 28, W - 56, H - 56);

      // Top studio emblem
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = '#f4c96a';
      g.font = '800 22px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
      g.fillText(L.posterHeader || 'YU MO · ARCANE GOMOKU', W / 2, 64);

      // Headline (Boss Dethroned / 2P Brawl Winner / Grandmaster Victory — zero hard char slicing!)
      g.fillStyle = '#fffbeb';
      g.font = '900 ' + (isCN() ? 33 : 28) + 'px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
      g.fillText(String(sum.headline || ''), W / 2, 114, W - 88);

      // Subtitle Arena & Decisive Skill Pill (never contradicts skills count!)
      var skLabel = sum.decisiveSkill
        ? (L.posterSkillFmt ? L.posterSkillFmt(sum.decisiveSkill) : sum.decisiveSkill)
        : (sum.skills > 0 ? (L.posterArcaneSkill || L.posterPureSkill) : (L.posterPureSkill || 'Checkmate'));
      g.fillStyle = 'rgba(185, 28, 28, 0.85)';
      g.fillRect(W / 2 - 210, 144, 420, 38);
      g.strokeStyle = '#fde047';
      g.lineWidth = 2;
      g.strokeRect(W / 2 - 210, 144, 420, 38);
      g.fillStyle = '#fef9c3';
      g.font = '900 19px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
      g.fillText(skLabel, W / 2, 163, 396);

      // Final Live 13x13 Board Snapshot (High-res centered square frame)
      var bx = 95, by = 202, bs = 530;
      g.fillStyle = '#4a2810';
      g.fillRect(bx - 10, by - 10, bs + 20, bs + 20);
      g.strokeStyle = '#f4c96a';
      g.lineWidth = 3;
      g.strokeRect(bx - 10, by - 10, bs + 20, bs + 20);
      if (canvas && canvas.width > 0 && canvas.height > 0) {
        g.drawImage(canvas, bx, by, bs, bs);
      }

      // Tilted Vermilion/Prestige Chop Seal on lower-right of board
      var chopP = getPrestigeChopObj();
      g.save();
      g.translate(bx + bs - 68, by + bs - 56);
      g.rotate(-0.14);
      g.fillStyle = sum.playerWon ? (chopP.bg || chopP.color || '#b91c1c') : '#475569';
      g.fillRect(-62, -32, 124, 64);
      g.strokeStyle = chopP.border || '#e0b865';
      g.lineWidth = 3;
      g.strokeRect(-62, -32, 124, 64);
      g.strokeStyle = 'rgba(254, 240, 138, 0.45)';
      g.lineWidth = 1.5;
      g.strokeRect(-55, -25, 110, 50);
      g.fillStyle = chopP.ink || '#fef9c3';
      g.font = '900 ' + (isCN() ? 21 : 17) + 'px "Songti SC", "STSong", "Noto Serif SC", Georgia, serif';
      g.fillText(String(sum.stamp || (isCN() ? '棋圣胜' : 'Victory')), 0, 1, 102);
      g.restore();

      // Score & Progress Band (Hide <65% percentile -> show heroic tag + defeated Grandmaster meltdown quote!)
      g.fillStyle = 'rgba(255, 245, 224, 0.08)';
      g.fillRect(48, 750, W - 96, 108);
      g.strokeStyle = 'rgba(224, 184, 101, 0.5)';
      g.lineWidth = 1.5;
      g.strokeRect(48, 750, W - 96, 108);

      g.fillStyle = '#f4d58a';
      g.font = '900 ' + (isCN() ? 24 : 20) + 'px "Songti SC", "STSong", "Noto Serif SC", Georgia, serif';
      var showPct = (typeof sum.showBeatPct === 'boolean') ? sum.showBeatPct : (sum.beatPct >= 65);
      var line1 = showPct
        ? (sum.rankName + ' · ' + sum.elo + (isCN() ? '分（超越 ' + sum.beatPct + '% 棋手）' : (' Elo (Top ' + Math.max(1, 100 - sum.beatPct) + '%)')))
        : (sum.heroTag || (sum.rankName + ' · ' + sum.elo + (isCN() ? '分' : ' Elo')));
      g.fillText(line1, W / 2, 778, W - 120);

      g.fillStyle = '#e5cfb0';
      g.font = '700 ' + (isCN() ? 17 : 15) + 'px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
      var line2 = isCN()
        ? (sum.hallLabel + ' · ' + sum.moves + '手/' + sum.skills + '神技 · 宗师' + sum.stars + '/12★ · 残局' + sum.solved + '/' + sum.totalPuzzles)
        : (sum.hallLabel + ' · ' + sum.moves + 'm/' + sum.skills + ' skills · ' + sum.stars + '/12★ · ' + sum.solved + '/' + sum.totalPuzzles);
      g.fillText(line2, W / 2, 810, W - 120);

      if (sum.meltdownQuote && sum.playerWon && !sum.isPvp && !sum.isOnline) {
        var rImg = sum.rivalId ? masterImgs[sum.rivalId] : null;
        if (rImg && rImg.complete && rImg.naturalWidth > 0) {
          g.save();
          g.beginPath(); g.arc(82, 836, 16, 0, Math.PI * 2); g.clip();
          g.drawImage(rImg, 66, 820, 32, 32);
          g.restore();
          g.strokeStyle = '#e0b865'; g.lineWidth = 1.4;
          g.beginPath(); g.arc(82, 836, 16, 0, Math.PI * 2); g.stroke();
        }
        g.fillStyle = '#fde6d8';
        g.font = '800 ' + (isCN() ? 16 : 14) + 'px "Songti SC", "STSong", serif';
        var qDisp = (sum.rivalName ? (sum.rivalName + (isCN() ? '破防：「' : ': "')) : '"') + sum.meltdownQuote + (isCN() ? '」' : '"');
        g.fillText(qDisp, W / 2 + 12, 838, W - 170);
      }

      // Bottom Provocative Challenge Footer
      g.fillStyle = '#e0b865';
      g.font = '900 ' + (isCN() ? 22 : 19) + 'px "Songti SC", "STSong", "Noto Serif SC", Georgia, serif';
      var footerDare = sum.playerWon
        ? (L.posterDareWin || '')
        : ((sum.isOnline || sum.isPvp) ? (L.posterDareLoseOnline || L.posterDareLose || '') : (L.posterDareLose || ''));
      g.fillText(footerDare, W / 2, 898, W - 88);

      return pc.toDataURL('image/jpeg', 0.86);
    } catch (e) {
      return '';
    }
  }

  if (B.setSharePosterProvider) {
    B.setSharePosterProvider(buildBattlePosterDataUrl);
  }

  function revealShareTextFallback(msg) {
    elShareBox.textContent = state.lastShareText;
    elShareBox.classList.remove('is-hidden');
    btnShare.textContent = msg || L.copiedBtn;
  }

  btnShare.addEventListener('click', function () {
    var poster = buildBattlePosterDataUrl();
    if (state.xhsShareAvailable && B.shareImagePoster) {
      B.shareImagePoster(poster).then(function (res) {
        if (!res || !res.ok) revealShareTextFallback(L.copiedBtn);
      });
      return;
    }
    if (state.xhsShareAvailable) {
      B.triggerNativeShare().then(function (res) {
        if (!res || !res.ok) revealShareTextFallback(L.copiedBtn);
      });
      return;
    }
    revealShareTextFallback(L.copiedBtn);
  });

  if (btnSavePoster) {
    var handleSavePosterDone = function (res, poster) {
      if (res && res.ok) {
        btnSavePoster.textContent = L.savePosterDone || 'Saved!';
      } else {
        var imgUrl = (res && res.dataUrl) || poster || buildBattlePosterDataUrl();
        if (elPosterPreview && imgUrl) {
          elPosterPreview.src = imgUrl;
          elPosterPreview.classList.remove('is-hidden');
        }
        btnSavePoster.textContent = isCN() ? '长按上方海报保存' : 'Long-press Poster';
      }
    };
    if (B.bindSavePosterClick) {
      B.bindSavePosterClick(btnSavePoster, buildBattlePosterDataUrl, function (res) {
        handleSavePosterDone(res, res && res.dataUrl);
      });
    } else {
      btnSavePoster.addEventListener('click', function () {
        var poster = buildBattlePosterDataUrl();
        if (B.savePosterToAlbum) {
          B.savePosterToAlbum(poster, 'arcane-gomoku-decree.jpg').then(function (res) {
            handleSavePosterDone(res, poster);
          });
        } else {
          handleSavePosterDone({ ok: false, dataUrl: poster }, poster);
        }
      });
    }
  }

  if (btnPostComment) {
    btnPostComment.addEventListener('click', function () {
      var poster = buildBattlePosterDataUrl();
      var sum = state.lastResultSummary || {};
      if (B.postCommentWithImage) {
        B.postCommentWithImage(poster, {
          game: 'arcane_gomoku',
          elo: career.elo,
          moves: state.moveCount,
          skills: state.skillsUsedTotal,
          finisher: sum.decisiveSkill || ''
        }).then(function (res) {
          if (res && res.ok) btnPostComment.textContent = L.postCommentDone || 'Posted!';
          else {
            if (elPosterPreview && poster) {
              elPosterPreview.src = poster;
              elPosterPreview.classList.remove('is-hidden');
            }
            revealShareTextFallback(L.copiedBtn);
          }
        });
      }
    });
  }

  if (btnPostNote) {
    btnPostNote.addEventListener('click', function () {
      var poster = buildBattlePosterDataUrl();
      var sum = state.lastResultSummary || {};
      var title = L.postNoteTitleFmt
        ? L.postNoteTitleFmt(state.moveCount || 15, sum.decisiveSkill || '')
        : (isCN() ? '技能五子棋绝杀破局！' : 'Arcane Gomoku KO!');
      if (B.postChallengeNote) {
        B.postChallengeNote(title.slice(0, 20), state.lastShareText, poster).then(function (res) {
          if (res && res.ok) btnPostNote.textContent = L.postNoteDone || 'Note Ready!';
          else revealShareTextFallback(L.copiedBtn);
        });
      }
    });
  }

  function openRankModal(boardId) {
    clearAim();
    if (boardId === 1 || boardId === 2) state.rankBoardId = boardId;
    var activeBoard = state.rankBoardId || 1;
    if (rtabB1) {
      rtabB1.textContent = isCN() ? '天梯总榜' : 'Overall Ladder';
      rtabB1.classList[activeBoard === 1 ? 'add' : 'remove']('is-active');
    }
    if (rtabB2) {
      rtabB2.textContent = isCN() ? '联机段位榜' : 'Online 1v1 Elo';
      rtabB2.classList[activeBoard === 2 ? 'add' : 'remove']('is-active');
    }
    elRankTitle.textContent = activeBoard === 2 ? (isCN() ? '技能五子棋 · 联机段位榜' : 'Arcane Gomoku · Online Elo') : L.rankTitle;
    elRankMine.textContent = L.rankMyPrefix + L.rankLoading;
    elRankList.innerHTML = '';
    var ld = document.createElement('div'); ld.className = 'rank-empty'; ld.textContent = L.rankLoading;
    elRankList.appendChild(ld);
    modalRank.classList.remove('is-hidden');

    B.loadLeaderboard(activeBoard, 'week').then(function (res) {
      if (!res || !res.ok) {
        if (res && res.hidden) { state.xhsRankAvailable = false; btnRank.classList.add('is-hidden'); modalRank.classList.add('is-hidden'); return; }
        elRankMine.textContent = L.rankMyPrefix + L.rankPending;
        elRankList.innerHTML = '';
        var ed = document.createElement('div'); ed.className = 'rank-empty'; ed.textContent = L.rankRetry;
        elRankList.appendChild(ed);
        return;
      }
      var mine = res.mine || {};
      var mTxt = L.rankNotPart;
      if (mine.status === 'EXACT') mTxt = '#' + mine.rank + ' (' + mine.score + ')';
      else if (mine.status === 'OVER_LIMIT') mTxt = L.rankOverLimit;
      else if (mine.status === 'NO_SCORE') mTxt = L.rankNoScore;
      else if (mine.status === 'PENDING') mTxt = L.rankPending;
      elRankMine.textContent = L.rankMyPrefix + mTxt;
      elRankList.innerHTML = '';
      if (!res.list || !res.list.length) {
        var emp = document.createElement('div'); emp.className = 'rank-empty'; emp.textContent = L.rankEmpty;
        elRankList.appendChild(emp);
        return;
      }
      for (var i = 0; i < Math.min(100, res.list.length); i++) {
        (function (it, idx) {
          var row = document.createElement('div'); row.className = 'rank-row';
          var left = document.createElement('div'); left.className = 'rank-left';
          if (it.avatar && typeof it.avatar === 'string' && it.avatar.length > 8 && it.avatar.indexOf('javascript:') !== 0) {
            var av = document.createElement('img'); av.className = 'rank-avatar'; av.src = it.avatar; av.alt = '';
            left.appendChild(av);
          }
          var nm = document.createElement('span'); nm.className = 'rank-name';
          nm.textContent = '#' + (it.rank || (idx + 1)) + ' ' + (it.nickname || L.rankAnon);
          left.appendChild(nm);

          var right = document.createElement('div'); right.className = 'rank-right';
          var sc = document.createElement('span'); sc.className = 'rank-score'; sc.textContent = String(it.score || 0);
          right.appendChild(sc);

          var chal = document.createElement('button'); chal.type = 'button'; chal.className = 'rank-chal-btn';
          chal.textContent = isCN() ? '攻擂' : 'Duel';
          chal.addEventListener('click', function () {
            SFX.unlock();
            state.bossChamp = {
              nickname: String(it.nickname || L.rankAnon).slice(0, 14),
              score: Number(it.score || 1500),
              scoreNote: it.scoreNote || ''
            };
            modalRank.classList.add('is-hidden');
            startMatch('boss_rank1', false);
          });
          right.appendChild(chal);

          row.appendChild(left); row.appendChild(right);
          elRankList.appendChild(row);
        })(res.list[i] || {}, i);
      }
    });
  }

  if (rtabB1) rtabB1.addEventListener('click', function () { openRankModal(1); });
  if (rtabB2) rtabB2.addEventListener('click', function () { openRankModal(2); });

  btnRank.addEventListener('click', function () { openRankModal(1); });
  btnRankClose.addEventListener('click', function () { modalRank.classList.add('is-hidden'); });
  btnReward.addEventListener('click', function () {
    B.triggerReward().then(function (res) { if (res && res.ok) btnReward.textContent = L.rewardDone; });
  });

  // Backdrop click dismiss for all 6 modals + global Escape keydown handler (INPUT-TOUCH-DEADLOCK-GUARD-01 safe!)
  function closeTopmostModal() {
    var order = [modalEmote, modalRank, modalTower, modalDuel, modalHall, modalResult];
    for (var mi = 0; mi < order.length; mi++) {
      var m = order[mi];
      if (m && !m.classList.contains('is-hidden')) {
        if (m === modalHall && career.equippedDeck.length < 4) {
          career.equippedDeck = sanitizeDeck(career.equippedDeck);
          saveCareer(career);
          syncUI();
        }
        m.classList.add('is-hidden');
        return true;
      }
    }
    return false;
  }
  var allModalMasks = [modalHall, modalTower, modalResult, modalRank, modalDuel, modalEmote];
  for (var bdi = 0; bdi < allModalMasks.length; bdi++) {
    (function (maskEl) {
      if (!maskEl) return;
      maskEl.addEventListener('click', function (ev) {
        if (ev.target === maskEl) {
          if (maskEl === modalHall && career.equippedDeck.length < 4) {
            career.equippedDeck = sanitizeDeck(career.equippedDeck);
            saveCareer(career);
            syncUI();
          }
          maskEl.classList.add('is-hidden');
        }
      });
    })(allModalMasks[bdi]);
  }
  if (typeof document !== 'undefined' && document.addEventListener) {
    document.addEventListener('keydown', function (e) {
      if (e && (e.code === 'Escape' || e.key === 'Escape')) {
        if (closeTopmostModal()) {
          e.preventDefault();
          return;
        }
        if (state.armedSkill || state.pendingConfirmCell) {
          state.armedSkill = null;
          state.skillOriginCell = null;
          state.pendingConfirmCell = null;
          syncUI();
          e.preventDefault();
        }
      }
    });
  }

  if (B.enableCloseRetention) B.enableCloseRetention();
  B.isLeaderboardReady().then(function (ok) { state.xhsRankAvailable = !!ok; if (ok) btnRank.classList.remove('is-hidden'); });
  B.isRewardReady().then(function (ok) { state.xhsRewardAvailable = !!ok; if (ok) { btnReward.classList.remove('is-hidden'); B.enableCloseRetention(); } });
  B.isNativeShareReady().then(function (ok) { state.xhsShareAvailable = !!ok; if (ok) btnShare.textContent = L.shareCardBtn || L.shareBtn; });

  function onBgHide() {
    state.aimPointerId = null;
    state.aimCell = null;
    stopLoop();
  }
  function onBgShow() {
    if (typeof document !== 'undefined' && document.hidden) return;
    if (isOnlineMode() && state.online && state.online.turnDeadlineMs) {
      state.online.turnLeftSec = Math.max(0, (state.online.turnDeadlineMs - Date.now()) / 1000);
    }
    refreshCanvasRect();
    startLoop();
  }
  if (typeof document !== 'undefined' && document.addEventListener) {
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) onBgHide();
      else onBgShow();
    });
  }
  global.addEventListener('pagehide', onBgHide);
  global.addEventListener('pageshow', onBgShow);
  global.addEventListener('blur', function () { state.aimPointerId = null; state.aimCell = null; state.hoverCell = null; });
  global.addEventListener('resize', resize);
  global.addEventListener('orientationchange', function () { setTimeout(resize, 120); });
  global.addEventListener('load', function () { syncHostEnvClasses(); resize(); });

  // Pure-Offline Engine Bridge for Optional Host Online Transport (zero network APIs in offline builds!)
  global.__ARCANE_GOMOKU_ENGINE = {
    registerOnlineTransport: function (transport) {
      state.onlineTransport = transport;
      if (elOnlinePanel) elOnlinePanel.classList.remove('is-hidden');
      renderDuelModal();
    },
    onOnlineStatus: function (info) {
      if (!info) return;
      if (info.status === 'searching') {
        if (elOnlineStatusBox) elOnlineStatusBox.classList.remove('is-hidden');
        if (elOnlineStatusTxt) elOnlineStatusTxt.textContent = L.onlineSearchingFmt ? L.onlineSearchingFmt(info.message) : (info.message || 'Matching...');
        if (elOnlineInviteBox) elOnlineInviteBox.classList.add('is-hidden');
      } else if (info.status === 'waiting' && info.roomCode) {
        if (elOnlineStatusBox) elOnlineStatusBox.classList.remove('is-hidden');
        if (elOnlineStatusTxt) elOnlineStatusTxt.textContent = L.onlineWaitFmt ? L.onlineWaitFmt(info.roomCode) : ('Room ' + info.roomCode);
        if (elOnlineInviteBox) {
          elOnlineInviteBox.textContent = (info.inviteText || (L.onlineInviteFmt ? L.onlineInviteFmt(info.roomCode) : info.roomCode));
          elOnlineInviteBox.classList.remove('is-hidden');
        }
      } else if (info.status === 'error') {
        showDuelToast(L.onlineErrFmt ? L.onlineErrFmt(info.message || '') : String(info.message || 'Error'));
      } else if (info.status === 'disconnected') {
        var dMsg = L.onlineErrFmt ? L.onlineErrFmt(info.message || '') : String(info.message || 'Disconnected');
        showDuelToast(dMsg);
        if (isOnlineMode() && state.online) {
          state.online.connected = false;
          state.online.oppLeft = true;
          if (!state.ended) showSkillBanner(dMsg, 1800);
          else {
            btnResAgain.disabled = false;
            btnResAgain.textContent = L.onlineBackLobbyBtn || L.againBtn;
            btnRevAgain.textContent = btnResAgain.textContent;
          }
          syncUI();
        }
      } else if (info.status === 'reconnecting' && state.online) {
        state.online.connected = false;
        state.online.reconnectSec = Number(info.seconds || 30);
        syncUI();
      } else if (info.status === 'reconnected' && state.online) {
        state.online.connected = true;
        state.online.reconnectSec = 0;
        syncUI();
      } else if (info.status === 'opponent_left') {
        if (isOnlineMode() && state.online) {
          state.online.connected = false;
          state.online.oppLeft = true;
          if (!state.ended) {
            showSkillBanner(L.onlineOppLeft || 'Opponent Left!', 1600);
            finishMatch(state.online.myColor);
          } else {
            if (elResUnlock) {
              elResUnlock.textContent = L.onlineOppLeft || 'Opponent left.';
              elResUnlock.classList.remove('is-hidden');
            }
            btnResAgain.disabled = false;
            btnResAgain.textContent = L.onlineBackLobbyBtn || L.againBtn;
            btnRevAgain.textContent = btnResAgain.textContent;
          }
        }
      }
    },
    startOnlineMatch: function (opts) {
      if (!opts) return;
      var tSecInit = Number(opts.turnSeconds || 20);
      state.online = {
        roomCode: String(opts.roomCode || '0000'),
        myColor: opts.myColor === WHITE ? WHITE : BLACK,
        opponentName: String(opts.opponentName || (isCN() ? '江湖好友' : 'Friend')).slice(0, 18),
        turnLeftSec: tSecInit,
        turnDeadlineMs: Date.now() + tSecInit * 1000,
        connected: true,
        oppLeft: false,
        reconnectSec: 0,
        isGhost: !!opts.isGhost
      };
      startMatch('online_skill', false);
      if (elOnlineStatusBox) elOnlineStatusBox.classList.remove('is-hidden');
      if (elOnlineStatusTxt) {
        elOnlineStatusTxt.textContent = state.online.isGhost
          ? (L.onlineGhostReadyFmt ? L.onlineGhostReadyFmt(state.online.opponentName) : ('Quick Match · ' + state.online.opponentName))
          : L.onlineReadyFmt(state.online.roomCode, state.online.opponentName);
      }
      syncUI(); draw();
    },
    startGhostQuickMatch: function (opts) {
      if (!opts) return;
      state.online = {
        roomCode: String(opts.roomCode || 'QM01'),
        myColor: BLACK,
        opponentName: String(opts.opponentName || (isCN() ? '寒江孤弈 (1200)' : 'Jade Master (1200)')).slice(0, 18),
        oppElo: Number(opts.oppElo || 1150) || 1150,
        turnLeftSec: 20,
        turnDeadlineMs: Date.now() + 20000,
        connected: true,
        oppLeft: false,
        reconnectSec: 0,
        isGhost: true
      };
      startMatch('online_skill', false);
      if (elOnlineStatusBox) elOnlineStatusBox.classList.add('is-hidden');
      if (modalDuel) modalDuel.classList.add('is-hidden');
      showSkillBanner(L.onlineGhostReadyFmt ? L.onlineGhostReadyFmt(state.online.opponentName) : ('Quick Match · ' + state.online.opponentName), 1500);
      syncUI(); draw();
    },
    applyRemoteAction: function (action) {
      if (!action || !isOnlineMode() || !state.online) return;
      if (action.type === 'place') {
        placeStone(action.r, action.c, action.color, true);
      } else if (action.type === 'skill') {
        applySkillAction(action.color, action.skill, action.params || {}, true);
      } else if (action.type === 'emote') {
        var emList = L.emotes || [];
        var emTxt = (typeof action.idx === 'number' && emList[action.idx]) ? emList[action.idx] : String(action.text || '');
        if (emTxt) showEmoteBubble((state.online.opponentName || 'VS') + (isCN() ? '：' : ': ') + emTxt);
      } else if (action.type === 'rematch_offer') {
        if (elResUnlock) {
          elResUnlock.textContent = L.onlineRematchGot || 'Opponent wants rematch!';
          elResUnlock.classList.remove('is-hidden');
        }
        btnResAgain.disabled = false;
        btnResAgain.textContent = L.onlineRematchAcceptBtn || L.againBtn;
        btnRevAgain.textContent = btnResAgain.textContent;
        showEmoteBubble(L.onlineRematchGot || 'Opponent wants rematch!');
      } else if (action.type === 'rematch_start') {
        state.online.myColor = action.myColor === WHITE ? WHITE : BLACK;
        state.online.turnLeftSec = 20;
        state.online.turnDeadlineMs = Date.now() + 20000;
        state.online.connected = true;
        state.online.oppLeft = false;
        btnResAgain.disabled = false;
        startMatch('online_skill', false);
        syncUI(); draw();
      }
    },
    openDuelModal: openDuelModal,
    prefillJoinCode: function (code) {
      state.onlineJoinCode = String(code || '').toUpperCase().replace(/[^A-Z2-9]/g, '').slice(0, 4);
      openDuelModal();
    },
    buildPoster: buildBattlePosterDataUrl,
    getLocalProfile: function () {
      return { nickname: getSelectedOnlineNick(), elo: career.elo, deck: getActiveDeck() };
    }
  };

  global.__GOMOKU_QA = {
    showDuelDemo: function (acIdx, boardId, stoneId) {
      if (typeof acIdx === 'number') state.academyIdx = Math.max(0, Math.min(3, acIdx));
      if (boardId) { career.ownedBoards[boardId] = true; career.boardSkin = boardId; }
      if (stoneId) { career.ownedStones[stoneId] = true; career.stoneSkin = stoneId; }
      bakeBoardAndStones();
      startMatch('skill', false);
      var sample = [
        [6,6,1],[6,7,2],[5,6,1],[7,7,2],[7,6,1],[5,7,2],[4,5,1],[8,7,2],[6,5,1],[6,8,2],[5,5,1],[5,8,3]
      ];
      for (var i = 0; i < sample.length; i++) state.board[sample[i][0]][sample[i][1]] = sample[i][2];
      state.lastMove = [5, 5];
      state.moveCount = 12;
      state.p1Qi = 4;
      state.p2Qi = 3;
      state.armedSkill = 'blow';
      syncUI(); draw();
    },
    showPuzzleDemo: function (idx) {
      state.puzzleIdx = typeof idx === 'number' ? idx : 20;
      startMatch('puzzle', false);
      state.hintCell = PUZZLES[state.puzzleIdx].hint.slice();
      syncUI(); draw();
    },
    showHallDemo: function (tabName) {
      career.seals = Math.max(career.seals, 420);
      career.academyStars.ac_scholar = Math.max(career.academyStars.ac_scholar, 2);
      career.academyStars.ac_blaze = Math.max(career.academyStars.ac_blaze, 1);
      career.solvedPuzzles.pz_01 = true; career.solvedPuzzles.pz_02 = true;
      career.solvedPuzzles.pz_03 = true; career.solvedPuzzles.pz_04 = true; career.solvedPuzzles.pz_05 = true;
      openHallModal(tabName || 'campaign');
      syncUI(); draw();
    },
    showDuelModalDemo: function () {
      openDuelModal();
      syncUI(); draw();
    },
    openDuelModal: openDuelModal,
    setDeck: function (skills) {
      career.equippedDeck = sanitizeDeck(skills);
      saveCareer(career);
      syncUI(); draw();
    },
    setTabletopFlip: function (on) {
      state.tabletopFlip = !!on;
      career.tabletopFlip = state.tabletopFlip;
      saveCareer(career);
      syncUI(); draw();
    },
    placeAt: function (r, c) { return placeStone(r, c, state.turn, false); },
    castAt: function (sk, params) { return applySkillAction(activeHumanColor(), sk, params || {}, false); },
    showTowerDemo: function () {
      career.solvedPuzzles.pz_01 = true; career.solvedPuzzles.pz_02 = true; career.solvedPuzzles.pz_21 = true;
      state.towerChapterIdx = 2;
      renderTowerModal();
      modalTower.classList.remove('is-hidden');
    },
    showWinDemo: function () {
      startMatch('skill', false);
      var sample = [[6,4,1],[6,5,1],[6,6,1],[6,7,1],[6,8,1],[5,5,2],[5,6,2],[5,7,2],[7,5,2],[7,6,2],[4,6,3]];
      for (var i = 0; i < sample.length; i++) state.board[sample[i][0]][sample[i][1]] = sample[i][2];
      state.winLine = [[6,4],[6,5],[6,6],[6,7],[6,8]];
      state.moveCount = 19;
      state.skillsUsedTotal = 3;
      state.lastSkillUsed = 'blow';
      state.lastSkillByColor = { 1: 'blow', 2: '' };
      finishMatch(BLACK);
      draw();
    },
    getState: function () {
      var loadedMasters = Object.keys(masterImgs).length;
      return {
        mode: state.mode, turn: state.turn, elo: career.elo, seals: career.seals,
        p1Qi: state.p1Qi, p2Qi: state.p2Qi, deck: getActiveDeck(),
        wardedCells: state.wardedCells, tabletopFlip: state.tabletopFlip,
        tabletopFlippedNow: isTabletopFlipped(), online: state.online,
        bossChamp: state.bossChamp, puzzlesTotal: PUZZLES.length,
        hinokiReady: hinokiImgReady, loadedMasters: loadedMasters, rafRunning: state.rafId !== null
      };
    }
  };

  resize();
  syncStaticLocale();
  refreshChampionInfo();
  syncCloudCareerOnBoot();
  startMatch('skill', false);
  var qa = getQueryParam('qa_state');
  if (qa === 'duel') global.__GOMOKU_QA.showDuelDemo(0);
  else if (qa === 'pvp_skill') { startMatch('pvp_skill', false); draw(); }
  else if (qa === 'pvp_flip') { state.tabletopFlip = true; startMatch('pvp_skill', false); placeStone(6, 6, BLACK, false); draw(); }
  else if (qa === 'duel_modal') { global.__GOMOKU_QA.showDuelModalDemo(); }
  else if (qa === 'boss_rank1') { startMatch('boss_rank1', false); draw(); }
  else if (qa === 'duel_obsidian') global.__GOMOKU_QA.showDuelDemo(3, 'obsidian', 'cosmos_gold');
  else if (qa === 'duel_jade') global.__GOMOKU_QA.showDuelDemo(2, 'jade', 'jade_pearl');
  else if (qa === 'puzzle') global.__GOMOKU_QA.showPuzzleDemo(20);
  else if (qa === 'puzzle_50') global.__GOMOKU_QA.showPuzzleDemo(49);
  else if (qa === 'hall') global.__GOMOKU_QA.showHallDemo('campaign');
  else if (qa === 'seals') global.__GOMOKU_QA.showHallDemo('seals');
  else if (qa === 'skins') global.__GOMOKU_QA.showHallDemo('skins');
  else if (qa === 'bounties') global.__GOMOKU_QA.showHallDemo('bounties');
  else if (qa === 'tower') global.__GOMOKU_QA.showTowerDemo();
  else if (qa === 'result') global.__GOMOKU_QA.showWinDemo();
  else draw();

  startLoop();
})(window);
