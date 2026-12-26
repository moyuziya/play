/* Defy Fate v4.3 (逆天改命：开局三抽定百年) — Pure ES5 Dynasty Narrative, Seasonal, Echo, Poster & 2P Duel Engine
 * - Chrome 61+ / iOS 12+ safe, zero external URLs, zero LLM em-dashes, strict safeInt save sanitization
 * - 60 Fate Card Talents, 26 Crossroads (incl. auto-retiring Seasonal Tracks), 113+ Events (with 3-Act Causal Echoes), 44 Endings
 * - Multi-Generation Dynasty: 6 Ancestral Heirlooms (Lv.0-5), Visual Lineage Tree Wall, Fate Dust, 18 Bounties, 2-Talent Reincarnation
 * - Museum-Grade 720x1080 Archival Poster & 2P Same-Seed Duel Showdown Poster + Full Host Growth Hooks (Shared Pass / #1 Champion / Supporter Seal)
 */
(function (global) {
  'use strict';

  var C = global.LIFE_CONTENT;
  var UI = C.UI;
  var DYN = C.DYNASTY || { HEIRLOOMS: [], BOUNTIES: [], RANKS: [], ui: {} };
  var SEAS = C.SEASONAL || { getActive: function () { return { id: 'evergreen', badge: '', banner: '', posterTag: '' }; } };
  var DUEL = C.DUEL || { glyphs: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'], ui: {} };
  var V42 = C.V42_UI || {};
  var POSTER = global.LifePoster || null;
  var SFX = global.LifeSFX;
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
    checkAuthorFollow: function () { return Promise.resolve({ ok: false, hasBonus: false }); },
    syncSharedPass: function () { return Promise.resolve({ ok: false }); },
    triggerReward: function () { return Promise.resolve({ ok: false }); },
    triggerNativeShare: function () { return Promise.resolve({ ok: false }); }
  };

  if (B.isFeedRail && B.isFeedRail()) {
    document.body.className = (document.body.className ? document.body.className + ' ' : '') + 'feed-rail-safe';
  }

  var GAME_SLUG = '20261226-life-simulator';
  var STAT_KEYS = ['charm', 'iq', 'vit', 'wealth', 'luck'];
  var STORAGE_KEY = 'yumo_life_archive_v3_' + C.lang;
  var LEGACY_KEY = 'yumo_life_archive_v1_' + C.lang;

  function imul32(a, b) {
    var aHi = (a >>> 16) & 0xffff;
    var aLo = a & 0xffff;
    var bHi = (b >>> 16) & 0xffff;
    var bLo = b & 0xffff;
    return ((aLo * bLo) + (((aHi * bLo + aLo * bHi) << 16) >>> 0)) | 0;
  }

  function makeRng(seedInt) {
    var s = (seedInt | 0) || 1234567;
    return function () {
      s = (s + 0x6D2B79F5) | 0;
      var t = imul32(s ^ (s >>> 15), 1 | s);
      t = (t + imul32(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function getTodaySeed() {
    var d = new Date();
    return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
  }

  function getLocalDayNum() {
    var d = new Date();
    return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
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

  function sanitizeStrList(arr, maxLen) {
    var out = [];
    if (!Array.isArray(arr)) return out;
    for (var i = 0; i < arr.length && out.length < maxLen; i++) {
      if (typeof arr[i] === 'string' && arr[i].length > 0 && arr[i].length <= 48) out.push(arr[i]);
    }
    return out;
  }

  function sanitizeLineage(arr) {
    var out = [];
    if (!Array.isArray(arr)) return out;
    for (var i = 0; i < arr.length && out.length < 30; i++) {
      var item = arr[i];
      if (!item || typeof item !== 'object') continue;
      out.push({
        gen: safeInt(item.gen, 1, 1, 99999),
        endingId: typeof item.endingId === 'string' ? item.endingId.slice(0, 48) : 'e_ordinary_spark',
        endingName: typeof item.endingName === 'string' ? item.endingName.slice(0, 48) : '',
        tier: typeof item.tier === 'string' ? item.tier.slice(0, 6) : 'B',
        stamp: typeof item.stamp === 'string' ? item.stamp.slice(0, 20) : '',
        age: safeInt(item.age, 70, 0, 200),
        score: safeInt(item.score, 0, 0, 999999),
        track: typeof item.track === 'string' ? item.track.slice(0, 24) : 'none',
        talents: sanitizeStrList(item.talents, 3),
        inherited: sanitizeStrList(item.inherited, 2)
      });
    }
    return out;
  }

  function defaultMeta() {
    return {
      endings: {},
      talents: {},
      claimedBounties: {},
      secretTracks: {},
      lineage: [],
      heirlooms: { chronicle: 0, abacus: 0, compass: 0, cauldron: 0, study: 0, casket: 0 },
      runs: 0,
      duelRuns: 0,
      bestScore: 0,
      dust: 60,
      dailyWins: 0,
      dailyStreak: 0,
      bestDailyStreak: 0,
      lastDailyDayNum: 0
    };
  }

  function loadMeta() {
    var def = defaultMeta();
    try {
      var raw = global.localStorage && global.localStorage.getItem(STORAGE_KEY);
      if (!raw && global.localStorage) {
        var oldRaw = global.localStorage.getItem(LEGACY_KEY);
        if (oldRaw) {
          var o = JSON.parse(oldRaw);
          if (o && typeof o === 'object' && !Array.isArray(o)) {
            def.endings = sanitizeBoolMap(o.endings);
            def.talents = sanitizeBoolMap(o.talents);
            def.runs = safeInt(o.runs, 0, 0, 99999);
            def.bestScore = safeInt(o.bestScore, 0, 0, 999999);
            def.dust = 60 + def.runs * 35;
          }
        }
        return def;
      }
      if (!raw) return def;
      var p = JSON.parse(raw);
      if (!p || typeof p !== 'object' || Array.isArray(p)) return def;
      def.endings = sanitizeBoolMap(p.endings);
      def.talents = sanitizeBoolMap(p.talents);
      def.claimedBounties = sanitizeBoolMap(p.claimedBounties);
      def.secretTracks = sanitizeBoolMap(p.secretTracks);
      def.lineage = sanitizeLineage(p.lineage);
      def.runs = safeInt(p.runs, 0, 0, 99999);
      def.duelRuns = safeInt(p.duelRuns, 0, 0, 99999);
      def.bestScore = safeInt(p.bestScore, 0, 0, 999999);
      def.dust = safeInt(p.dust, 60, 0, 9999999);
      def.dailyWins = safeInt(p.dailyWins, 0, 0, 99999);
      def.dailyStreak = safeInt(p.dailyStreak, 0, 0, 9999);
      def.bestDailyStreak = Math.max(def.dailyStreak, safeInt(p.bestDailyStreak, 0, 0, 9999));
      def.lastDailyDayNum = safeInt(p.lastDailyDayNum, 0, 0, 999999);
      if (p.heirlooms && typeof p.heirlooms === 'object' && !Array.isArray(p.heirlooms)) {
        for (var hk in def.heirlooms) {
          if (Object.prototype.hasOwnProperty.call(p.heirlooms, hk)) {
            def.heirlooms[hk] = safeInt(p.heirlooms[hk], 0, 0, 5);
          }
        }
      }
    } catch (e) {}
    return def;
  }

  function saveMeta(m) {
    try {
      if (global.localStorage) global.localStorage.setItem(STORAGE_KEY, JSON.stringify(m));
    } catch (e) {}
  }

  function getQueryParam(name) {
    var q = (global.location && global.location.search) || '';
    if (q.charAt(0) === '?') q = q.slice(1);
    var parts = q.split('&');
    for (var i = 0; i < parts.length; i++) {
      var kv = parts[i].split('=');
      if (kv[0] === name) {
        try { return decodeURIComponent(kv[1] || ''); } catch (e) { return kv[1] || ''; }
      }
    }
    return '';
  }

  function clearEl(el) {
    while (el && el.firstChild) el.removeChild(el.firstChild);
  }

  function mkEl(tag, cls, txt) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt !== undefined && txt !== null) n.textContent = String(txt);
    return n;
  }

  // ==================== DOM REFS ====================
  var elEraBg = document.getElementById('era-bg-img');
  var fxCanvas = document.getElementById('fx-canvas');
  var fxCtx = fxCanvas ? fxCanvas.getContext('2d') : null;
  var elSeries = document.getElementById('ui-series');
  var elEraName = document.getElementById('era-name');
  var elAgeBadge = document.getElementById('age-badge');
  var elEraSub = document.getElementById('era-sub');
  var elTrackPill = document.getElementById('track-pill');
  var elDynastyPill = document.getElementById('dynasty-pill');
  var elDustPill = document.getElementById('dust-pill');
  var elSeedPill = document.getElementById('seed-pill');

  var elStatsHud = document.getElementById('stats-hud');
  var elStatGrid = document.getElementById('stat-grid');
  var elMoodLabel = document.getElementById('mood-label');
  var elMoodFill = document.getElementById('mood-fill');
  var elMoodVal = document.getElementById('mood-val');

  var elMainBody = document.getElementById('main-body');
  var elViewSetup = document.getElementById('view-setup');
  var elViewLife = document.getElementById('view-life');
  var elSeasonBanner = document.getElementById('season-banner');
  var elChampionBanner = document.getElementById('champion-banner');
  var elSupporterBanner = document.getElementById('supporter-banner');
  var elDailyHook = document.getElementById('daily-hook-bar');
  var elHeritageBanner = document.getElementById('heritage-banner');

  var elDuelSetupPanel = document.getElementById('duel-setup-panel');
  var elDuelTurnBadge = document.getElementById('duel-turn-badge');
  var btnDuelRand = document.getElementById('btn-duel-rand');
  var elDuelP1Banner = document.getElementById('duel-p1-banner');
  var elDuelSeedHint = document.getElementById('duel-seed-hint');
  var duelDialBtns = [
    document.getElementById('duel-dial-0'),
    document.getElementById('duel-dial-1'),
    document.getElementById('duel-dial-2'),
    document.getElementById('duel-dial-3')
  ];

  var btnModeDaily = document.getElementById('btn-mode-daily');
  var btnModeFree = document.getElementById('btn-mode-free');
  var btnModeDuel = document.getElementById('btn-mode-duel');
  var btnCodex = document.getElementById('btn-codex');
  var dotCodex = document.getElementById('dot-codex');
  var btnMute = document.getElementById('btn-mute');
  var iconSndOn = document.getElementById('icon-snd-on');
  var iconSndOff = document.getElementById('icon-snd-off');

  var elStep1Title = document.getElementById('step1-title');
  var elStep1Hint = document.getElementById('step1-hint');
  var btnReroll = document.getElementById('btn-reroll');
  var btnAutoPick = document.getElementById('btn-auto-pick');
  var elTalentGrid = document.getElementById('talent-grid');

  var elStep2Title = document.getElementById('step2-title');
  var elStep2Hint = document.getElementById('step2-hint');
  var btnRandStats = document.getElementById('btn-rand-stats');
  var elAllocList = document.getElementById('alloc-list');

  var elActiveTalents = document.getElementById('active-talents-strip');
  var elTimeline = document.getElementById('timeline-feed');
  var elChoiceCard = document.getElementById('choice-card');
  var elChoiceBadge = document.getElementById('choice-badge');
  var elChoiceTitle = document.getElementById('choice-title');
  var elChoicePrompt = document.getElementById('choice-prompt');
  var elChoiceOptions = document.getElementById('choice-options');

  var elDockSetup = document.getElementById('dock-setup');
  var elDockLife = document.getElementById('dock-life');
  var elDockEnded = document.getElementById('dock-ended');
  var btnStartLife = document.getElementById('btn-start-life');
  var btnSpeed = document.getElementById('btn-speed');
  var btnNextYear = document.getElementById('btn-next-year');
  var btnJumpChoice = document.getElementById('btn-jump-choice');
  var btnOpenEnding = document.getElementById('btn-open-ending');

  var modalEnding = document.getElementById('modal-ending');
  var elEndSeries = document.getElementById('end-series');
  var elEndName = document.getElementById('end-name');
  var elEndAge = document.getElementById('end-age');
  var elEndStamp = document.getElementById('end-stamp');
  var elEndScoreK = document.getElementById('end-score-k');
  var elEndScoreV = document.getElementById('end-score-v');
  var elEndTier = document.getElementById('end-tier');
  var elEndBeat = document.getElementById('end-beat');
  var elEndEpitaph = document.getElementById('end-epitaph');
  var elEndDustBanner = document.getElementById('end-dust-banner');
  var elEndChampBar = document.getElementById('end-champ-bar');
  var elEndCurveTitle = document.getElementById('end-curve-title');
  var curveCanvas = document.getElementById('curve-canvas');
  var elEndHiTitle = document.getElementById('end-hi-title');
  var elEndHiList = document.getElementById('end-hi-list');
  var posterCanvas = document.getElementById('poster-canvas');
  var elPosterCardTitle = document.getElementById('poster-card-title');
  var elPosterCardHint = document.getElementById('poster-card-hint');
  var btnOpenPoster = document.getElementById('btn-open-poster');
  var elShareBox = document.getElementById('share-box');
  var btnShare = document.getElementById('btn-share');
  var btnRank = document.getElementById('btn-rank');
  var btnReward = document.getElementById('btn-reward');
  var btnEndClose = document.getElementById('btn-end-close');
  var btnReincarnate = document.getElementById('btn-reincarnate');
  var btnQuickRestart = document.getElementById('btn-quick-restart');

  var modalInherit = document.getElementById('modal-inherit');
  var elInheritTitle = document.getElementById('inherit-title');
  var elInheritList = document.getElementById('inherit-list');
  var btnInheritSkip = document.getElementById('btn-inherit-skip');

  var modalCodex = document.getElementById('modal-codex');
  var elCodexTitle = document.getElementById('codex-title');
  var elCodexSub = document.getElementById('codex-sub');
  var elCodexToast = document.getElementById('codex-toast');
  var btnCodexClose = document.getElementById('btn-codex-close');
  var tabCodexDynasty = document.getElementById('tab-codex-dynasty');
  var dotTabDynasty = document.getElementById('dot-tab-dynasty');
  var tabCodexLineage = document.getElementById('tab-codex-lineage');
  var tabCodexEndings = document.getElementById('tab-codex-endings');
  var tabCodexTalents = document.getElementById('tab-codex-talents');
  var elCodexList = document.getElementById('codex-list');

  var modalRank = document.getElementById('modal-rank');
  var elRankTitle = document.getElementById('rank-title');
  var btnRankClose = document.getElementById('btn-rank-close');
  var elRankMine = document.getElementById('rank-mine');
  var elRankList = document.getElementById('rank-list');

  var modalPoster = document.getElementById('modal-poster');
  var elPosterModalTitle = document.getElementById('poster-modal-title');
  var elPosterFullImg = document.getElementById('poster-full-img');
  var elPosterSaveHint = document.getElementById('poster-save-hint');
  var btnPosterClose = document.getElementById('btn-poster-close');

  var modalDuelHandoff = document.getElementById('modal-duel-handoff');
  var elHandoffTitle = document.getElementById('handoff-title');
  var elHandoffSub = document.getElementById('handoff-sub');
  var elHandoffTip = document.getElementById('handoff-tip');
  var btnHandoffStart = document.getElementById('btn-handoff-start');
  var btnHandoffAbort = document.getElementById('btn-handoff-abort');

  var modalDuelResult = document.getElementById('modal-duel-result');
  var elDuelResTitle = document.getElementById('duel-res-title');
  var elDuelResCode = document.getElementById('duel-res-code');
  var btnDuelClose = document.getElementById('btn-duel-close');
  var elDuelWinnerBar = document.getElementById('duel-winner-bar');
  var elDuelColP1 = document.getElementById('duel-col-p1');
  var elDuelColP2 = document.getElementById('duel-col-p2');
  var elDuelVerdictBox = document.getElementById('duel-verdict-box');
  var duelPosterCanvas = document.getElementById('duel-poster-canvas');
  var btnDuelPoster = document.getElementById('btn-duel-poster');
  var btnDuelRematch = document.getElementById('btn-duel-rematch');
  var btnDuelNewSeed = document.getElementById('btn-duel-newseed');

  // ==================== DYNASTY HELPERS ====================
  var meta = loadMeta();

  function getGenerationNum() {
    return meta.runs + 1;
  }

  function getDynastyRankName() {
    var gen = getGenerationNum();
    var ranks = DYN.RANKS || [{ minGen: 1, name: 'Gen 1' }];
    var out = ranks[0].name;
    for (var i = 0; i < ranks.length; i++) {
      if (gen >= ranks[i].minGen) out = ranks[i].name;
    }
    return out;
  }

  function getHeirloomLv(id) {
    return (meta.heirlooms && meta.heirlooms[id]) || 0;
  }

  function getTotalHeirloomLv() {
    var s = 0;
    for (var i = 0; i < DYN.HEIRLOOMS.length; i++) s += getHeirloomLv(DYN.HEIRLOOMS[i].id);
    return s;
  }

  function getMaxInheritSlots() {
    return getHeirloomLv('casket') >= 3 ? 2 : 1;
  }

  function isFairMode() {
    return state.mode === 'daily' || state.mode === 'duel';
  }

  function getBirthPointsBudget(fair) {
    return fair ? 20 : (20 + getHeirloomLv('chronicle'));
  }

  function getSsrUnlockedCount() {
    var cnt = 0;
    for (var i = 0; i < C.ENDINGS.length; i++) {
      if (C.ENDINGS[i].tier === 'SSR' && meta.endings[C.ENDINGS[i].id]) cnt++;
    }
    return cnt;
  }

  function getSecretTrackCount() {
    var tracks = ['xianxia', 'cosmos', 'symphony', 'archaeo'];
    var cnt = 0;
    for (var i = 0; i < tracks.length; i++) {
      if (meta.secretTracks && meta.secretTracks[tracks[i]]) cnt++;
    }
    return cnt;
  }

  function getActiveDailyStreak() {
    var today = getLocalDayNum();
    return (meta.lastDailyDayNum === today || meta.lastDailyDayNum === today - 1) ? meta.dailyStreak : 0;
  }

  function getBountyProgress(b) {
    var st = b.stat;
    if (st === 'runs') return meta.runs;
    if (st === 'endings') return Object.keys(meta.endings).length;
    if (st === 'talents') return Object.keys(meta.talents).length;
    if (st === 'ssrCount') return getSsrUnlockedCount();
    if (st === 'bestScore') return meta.bestScore;
    if (st === 'dailyWins') return meta.dailyWins;
    if (st === 'dailyStreak') return Math.max(meta.bestDailyStreak || 0, meta.dailyStreak || 0);
    if (st === 'heirloomLv') return getTotalHeirloomLv();
    return 0;
  }

  function countClaimableBounties() {
    var n = 0;
    for (var i = 0; i < DYN.BOUNTIES.length; i++) {
      var b = DYN.BOUNTIES[i];
      if (!meta.claimedBounties[b.id] && getBountyProgress(b) >= b.target) n++;
    }
    return n;
  }

  function hasAffordableHeirloom() {
    for (var i = 0; i < DYN.HEIRLOOMS.length; i++) {
      var h = DYN.HEIRLOOMS[i];
      var lv = getHeirloomLv(h.id);
      if (lv < h.maxLv && meta.dust >= (h.baseCost + lv * h.stepCost)) return true;
    }
    return false;
  }

  function syncDynastyHud() {
    if (elDynastyPill && DYN.ui.genFmt) {
      elDynastyPill.textContent = DYN.ui.genFmt(getGenerationNum(), getDynastyRankName());
    }
    if (elDustPill && DYN.ui.dustFmt) {
      elDustPill.textContent = DYN.ui.dustFmt(meta.dust);
    }
    var hasDot = countClaimableBounties() > 0 || hasAffordableHeirloom();
    if (dotCodex) dotCodex.classList.toggle('is-hidden', !hasDot);
    if (dotTabDynasty) dotTabDynasty.classList.toggle('is-hidden', !hasDot);
  }

  // ==================== 2P DUEL SEED HELPERS ====================
  function computeDuelSeedInt(dials) {
    var gLen = DUEL.glyphs.length || 8;
    var codeNum = (((dials[0] * gLen + dials[1]) * gLen + dials[2]) * gLen + dials[3]) + 17;
    return imul32(codeNum, 2654435761) ^ 0x51A7F31D;
  }

  function formatDuelCode(dials) {
    var sep = C.lang === 'en' ? '-' : '·';
    var parts = [];
    for (var i = 0; i < 4; i++) {
      parts.push(DUEL.glyphs[dials[i] % DUEL.glyphs.length]);
    }
    return parts.join(sep);
  }

  function randomizeDuelDials() {
    var gLen = DUEL.glyphs.length || 8;
    state.duelDials = [
      Math.floor(Math.random() * gLen),
      Math.floor(Math.random() * gLen),
      Math.floor(Math.random() * gLen),
      Math.floor(Math.random() * gLen)
    ];
  }

  // ==================== STATE ====================
  var state = {
    phase: 'setup', // 'setup' | 'playing' | 'choice' | 'ended'
    mode: 'daily',  // 'daily' | 'free' | 'duel'
    dailyMode: true,
    activeSeason: SEAS.getActive(getQueryParam('qa_season')),
    rng: makeRng(getTodaySeed()),
    inheritedTalentIds: [],
    pendingInheritIds: [],
    rerollsLeft: 0,
    draftPool: [],
    pickedIds: [],
    alloc: { charm: 4, iq: 4, vit: 4, wealth: 4, luck: 4 },
    pointsLeft: 0,

    // 2P Same-Seed Duel State
    duelDials: [2, 3, 4, 7],
    duelTurn: 1,
    duelP1Result: null,
    duelP2Result: null,
    lastPosterDataUrl: '',
    lastDuelPosterDataUrl: '',

    // Host Live Social State
    liveChampion: null,
    supporterBonus: false,

    // Live run state
    age: 0,
    stats: { charm: 4, iq: 4, vit: 4, wealth: 4, luck: 4 },
    mood: 70,
    track: 'none',
    flags: {},
    usedEvents: {},
    usedChoices: {},
    usedFillers: {},
    lastFillerKey: '',
    reviveUsed: false,
    usedReroll: false,
    eraFadeTimer: null,
    statsMounted: false,
    highlights: [],
    history: [],
    currentEraId: 'prologue',
    activeChoice: null,
    speedMode: 'manual',
    autoTimer: null,
    finalEnding: null,
    finalScore: 0,
    finishedGen: 1,
    finishedRankName: '',
    lastDustEarned: 0,
    lastDailyBonus: 0,
    lastDailyChest: 0,
    lastSpeedSkip: false,
    codexTab: 'dynasty',
    lbReady: false,
    rwReady: false,
    nativeShareReady: false
  };

  // ==================== ATMOSPHERIC FX CANVAS ====================
  var fxState = { w: 390, h: 164, dpr: 1, kind: 'motes', particles: [], rafId: null, lastMs: 0 };

  function initFxParticles() {
    fxState.particles = [];
    for (var i = 0; i < 24; i++) {
      fxState.particles.push({
        x: Math.random(), y: Math.random(), r: 1.2 + Math.random() * 2.4,
        vx: (Math.random() - 0.5) * 0.04, vy: 0.02 + Math.random() * 0.05, ph: Math.random() * Math.PI * 2
      });
    }
  }

  function resizeFxCanvas() {
    if (!fxCanvas || !fxCtx) return;
    var parent = fxCanvas.parentElement;
    var w = Math.max(240, (parent && parent.clientWidth) || 390);
    var h = Math.max(120, (parent && parent.clientHeight) || 164);
    var dpr = Math.min(2, global.devicePixelRatio || 1);
    fxState.w = w; fxState.h = h; fxState.dpr = dpr;
    fxCanvas.width = Math.round(w * dpr);
    fxCanvas.height = Math.round(h * dpr);
    fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function stepFx(nowMs) {
    fxState.rafId = null;
    if (!fxCtx || document.hidden) return;
    if (!fxState.lastMs) fxState.lastMs = nowMs;
    var dt = Math.min(0.05, Math.max(0.004, (nowMs - fxState.lastMs) / 1000));
    fxState.lastMs = nowMs;
    var w = fxState.w, h = fxState.h, k = fxState.kind;
    fxCtx.clearRect(0, 0, w, h);

    for (var i = 0; i < fxState.particles.length; i++) {
      var p = fxState.particles[i];
      p.ph += dt * 1.8;
      if (k === 'rain') { p.x -= 0.14 * dt; p.y += 0.85 * dt; }
      else if (k === 'petals') { p.x += (0.045 + Math.sin(p.ph) * 0.03) * dt; p.y += 0.12 * dt; }
      else if (k === 'fireflies' || k === 'gold') { p.x += Math.sin(p.ph) * 0.025 * dt; p.y -= 0.055 * dt; }
      else { p.x += (p.vx + Math.sin(p.ph) * 0.012) * dt; p.y -= 0.03 * dt; }
      if (p.y < -0.05) p.y = 1.05;
      if (p.y > 1.05) p.y = -0.05;
      if (p.x < -0.05) p.x = 1.05;
      if (p.x > 1.05) p.x = -0.05;

      var px = p.x * w, py = p.y * h;
      var pulse = 0.35 + 0.45 * (0.5 + 0.5 * Math.sin(p.ph));
      if (k === 'rain') {
        fxCtx.strokeStyle = 'rgba(186, 230, 253, 0.24)';
        fxCtx.lineWidth = 1;
        fxCtx.beginPath(); fxCtx.moveTo(px, py); fxCtx.lineTo(px - 3, py + 12); fxCtx.stroke();
      } else if (k === 'petals') {
        fxCtx.fillStyle = 'rgba(253, 186, 208, ' + (pulse * 0.8).toFixed(2) + ')';
        fxCtx.beginPath(); fxCtx.ellipse(px, py, p.r * 1.4, p.r * 0.7, p.ph, 0, Math.PI * 2); fxCtx.fill();
      } else if (k === 'fireflies') {
        fxCtx.fillStyle = 'rgba(253, 230, 138, ' + (pulse * 0.85).toFixed(2) + ')';
        fxCtx.beginPath(); fxCtx.arc(px, py, p.r, 0, Math.PI * 2); fxCtx.fill();
      } else {
        fxCtx.fillStyle = 'rgba(246, 213, 128, ' + (pulse * 0.65).toFixed(2) + ')';
        fxCtx.beginPath(); fxCtx.arc(px, py, p.r * 0.85, 0, Math.PI * 2); fxCtx.fill();
      }
    }
    fxState.rafId = global.requestAnimationFrame(stepFx);
  }

  function startFxLoop() {
    if (fxState.rafId !== null || document.hidden) return;
    fxState.lastMs = 0;
    fxState.rafId = global.requestAnimationFrame(stepFx);
  }

  function stopFxLoop() {
    if (fxState.rafId !== null) {
      global.cancelAnimationFrame(fxState.rafId);
      fxState.rafId = null;
    }
  }

  // ==================== HELPERS ====================
  function findTalent(id) {
    for (var i = 0; i < C.TALENTS.length; i++) {
      if (C.TALENTS[i].id === id) return C.TALENTS[i];
    }
    return null;
  }

  function getEraForAge(age) {
    for (var i = 0; i < C.ERAS.length; i++) {
      if (age >= C.ERAS[i].minAge && age <= C.ERAS[i].maxAge) return C.ERAS[i];
    }
    return C.ERAS[C.ERAS.length - 1];
  }

  function setEraBackdrop(eraId, imgSrc, title, sub, particleKind) {
    elEraName.textContent = title;
    elEraSub.textContent = sub;
    fxState.kind = particleKind || 'motes';
    if (state.currentEraId !== eraId) {
      state.currentEraId = eraId;
      if (state.eraFadeTimer) { clearTimeout(state.eraFadeTimer); state.eraFadeTimer = null; }
      elEraBg.classList.add('is-fading');
      state.eraFadeTimer = setTimeout(function () {
        state.eraFadeTimer = null;
        elEraBg.src = imgSrc;
        elEraBg.classList.remove('is-fading');
      }, 130);
    }
  }

  function formatFxShort(fx) {
    if (!fx) return '';
    var parts = [];
    var keys = ['charm', 'iq', 'vit', 'wealth', 'luck', 'mood'];
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      if (fx[k]) parts.push(UI.statNames[k] + (fx[k] > 0 ? '+' : '') + fx[k]);
    }
    return parts.join(' · ');
  }

  function applyStatDelta(fx, showBadges) {
    if (!fx) return;
    var applied = {};
    for (var i = 0; i < STAT_KEYS.length; i++) {
      var k = STAT_KEYS[i];
      if (fx[k]) {
        var delta = fx[k];
        if (k === 'wealth' && delta > 0 && state.flags.futureMem && state.age >= 22) {
          delta = Math.ceil(delta * 1.5);
        }
        if (k === 'luck' && delta > 0 && state.flags.sageHeart && state.age >= 20) {
          delta = Math.ceil(delta * 1.35);
        }
        state.stats[k] = Math.max(0, Math.min(70, state.stats[k] + delta));
        applied[k] = delta;
      }
    }
    if (fx.mood) {
      var md = fx.mood;
      if (md > 0 && state.flags.sageHeart) md = Math.ceil(md * 1.25);
      state.mood = Math.max(0, Math.min(100, state.mood + md));
      if (state.flags.phoenix && state.mood < 45 && fx.mood < 0) {
        state.mood = Math.min(100, state.mood + 10);
      }
    }
    renderLiveStats();
    if (showBadges) {
      for (var j = 0; j < STAT_KEYS.length; j++) {
        var sk = STAT_KEYS[j];
        if (applied[sk]) spawnStatBadge(sk, applied[sk]);
      }
    }
  }

  function spawnStatBadge(key, delta) {
    var chip = document.getElementById('stat-chip-' + key);
    if (!chip) return;
    var old = chip.querySelector('.stat-delta');
    if (old && old.parentNode) old.parentNode.removeChild(old);
    chip.appendChild(mkEl('span', 'stat-delta ' + (delta > 0 ? 'is-up' : 'is-down'), (delta > 0 ? '+' : '') + delta));
  }

  function renderLiveStats() {
    if (!state.statsMounted) {
      clearEl(elStatGrid);
      for (var i = 0; i < STAT_KEYS.length; i++) {
        var k = STAT_KEYS[i];
        var chip = mkEl('div', 'stat-chip');
        chip.id = 'stat-chip-' + k;
        chip.appendChild(mkEl('span', 'stat-k', UI.statNames[k]));
        var valEl = mkEl('span', 'stat-v', String(state.stats[k]));
        valEl.id = 'stat-val-' + k;
        chip.appendChild(valEl);
        elStatGrid.appendChild(chip);
      }
      state.statsMounted = true;
    } else {
      for (var j = 0; j < STAT_KEYS.length; j++) {
        var sk = STAT_KEYS[j];
        var vNode = document.getElementById('stat-val-' + sk);
        if (vNode) vNode.textContent = String(state.stats[sk]);
      }
    }
    elMoodLabel.textContent = UI.statNames.mood;
    elMoodVal.textContent = String(Math.round(state.mood));
    elMoodFill.style.width = Math.max(0, Math.min(100, state.mood)) + '%';
  }

  function syncTrackPill() {
    elTrackPill.textContent = UI.trackNames[state.track] || UI.trackNames.none;
    var isSec = (state.track === 'xianxia' || state.track === 'cosmos' || state.track === 'symphony' || state.track === 'archaeo');
    elTrackPill.classList.toggle('is-secret', isSec);
  }

  // ==================== LIVE CHAMPION & SUPPORTER BANNERS ====================
  function renderLiveSocialBanners() {
    if (elChampionBanner) {
      if (state.liveChampion && state.liveChampion.ok && V42.championSetupFmt) {
        elChampionBanner.textContent = V42.championSetupFmt(
          state.liveChampion.nickname,
          state.liveChampion.score,
          state.liveChampion.scoreNote
        );
        elChampionBanner.classList.remove('is-hidden');
      } else {
        elChampionBanner.classList.add('is-hidden');
      }
    }
    if (elSupporterBanner) {
      if (state.supporterBonus && state.mode === 'free' && V42.supporterSealText) {
        elSupporterBanner.textContent = V42.supporterSealText;
        elSupporterBanner.classList.remove('is-hidden');
      } else {
        elSupporterBanner.classList.add('is-hidden');
      }
    }
  }

  function updateEndingChampionBar() {
    if (!elEndChampBar) return;
    if (state.liveChampion && state.liveChampion.ok && state.finalEnding && V42.championBeatFmt) {
      var gap = state.liveChampion.score - state.finalScore;
      elEndChampBar.textContent = V42.championBeatFmt(state.liveChampion.nickname, gap);
      elEndChampBar.classList.remove('is-hidden');
    } else {
      elEndChampBar.classList.add('is-hidden');
    }
  }

  function refreshHostSocialStatus() {
    if (B.getTopChampion) {
      B.getTopChampion(1).then(function (c) {
        if (c && c.ok) {
          state.liveChampion = c;
          renderLiveSocialBanners();
          updateEndingChampionBar();
          if (modalEnding && !modalEnding.classList.contains('is-hidden')) {
            renderSingleEndingPoster();
          }
        }
      });
    }
    if (B.checkAuthorFollow) {
      B.checkAuthorFollow().then(function (st) {
        if (st && st.hasBonus) {
          state.supporterBonus = true;
          renderLiveSocialBanners();
        }
      });
    }
  }

  // ==================== PHASE 1: SETUP ====================
  function drawTalentDraft() {
    var pool = C.TALENTS.slice();
    var ssrs = [], epics = [], others = [];
    for (var i = 0; i < pool.length; i++) {
      if (state.inheritedTalentIds.indexOf(pool[i].id) >= 0) continue;
      if (pool[i].rarity === 'ssr') ssrs.push(pool[i]);
      else if (pool[i].rarity === 'epic') epics.push(pool[i]);
      else others.push(pool[i]);
    }
    function shuf(arr) {
      for (var j = arr.length - 1; j > 0; j--) {
        var r = Math.floor(state.rng() * (j + 1));
        var tmp = arr[j]; arr[j] = arr[r]; arr[r] = tmp;
      }
    }
    shuf(ssrs); shuf(epics); shuf(others);

    var draft = [];
    state.pickedIds = [];
    for (var ih = 0; ih < state.inheritedTalentIds.length; ih++) {
      var inh = findTalent(state.inheritedTalentIds[ih]);
      if (inh) {
        draft.push(inh);
        state.pickedIds.push(inh.id);
      }
    }
    var compLv = isFairMode() ? 0 : getHeirloomLv('compass');
    var ssrRoll = state.rng();
    var ssrCount = 1;
    if (compLv >= 5 && ssrRoll < 0.25) ssrCount = 3;
    else if (ssrRoll < (0.45 + compLv * 0.11)) ssrCount = 2;
    var epicCount = 3;
    for (var a = 0; a < ssrCount && a < ssrs.length && draft.length < 10; a++) draft.push(ssrs[a]);
    for (var b = 0; b < epicCount && b < epics.length && draft.length < 10; b++) draft.push(epics[b]);
    for (var c = 0; c < others.length && draft.length < 10; c++) draft.push(others[c]);

    var startIdx = state.inheritedTalentIds.length;
    for (var m = draft.length - 1; m > startIdx; m--) {
      var k = startIdx + Math.floor(state.rng() * (m - startIdx + 1));
      var t = draft[m]; draft[m] = draft[k]; draft[k] = t;
    }
    state.draftPool = draft;
    renderSetup();
  }

  function randomizeAlloc() {
    var budget = getBirthPointsBudget(isFairMode());
    var rem = budget;
    var vals = { charm: 0, iq: 0, vit: 0, wealth: 0, luck: 0 };
    for (var i = 0; i < STAT_KEYS.length; i++) {
      vals[STAT_KEYS[i]] = 2;
      rem -= 2;
    }
    var guard = 0;
    while (rem > 0 && guard < 200) {
      guard += 1;
      var key = STAT_KEYS[Math.floor(Math.random() * STAT_KEYS.length)];
      if (vals[key] < 10) { vals[key] += 1; rem -= 1; }
    }
    state.alloc = vals;
    state.pointsLeft = rem;
    renderAlloc();
  }

  function renderDuelSetupPanel() {
    if (!elDuelSetupPanel) return;
    var show = state.mode === 'duel';
    elDuelSetupPanel.classList.toggle('is-hidden', !show);
    if (!show) return;

    var locked = state.duelTurn === 2;
    if (elDuelTurnBadge) {
      elDuelTurnBadge.textContent = locked ? DUEL.ui.setupBadgeP2 : DUEL.ui.setupBadgeP1;
    }
    if (btnDuelRand) {
      btnDuelRand.textContent = DUEL.ui.btnRandSeed;
      btnDuelRand.disabled = locked;
    }
    if (elDuelSeedHint) elDuelSeedHint.textContent = DUEL.ui.seedLabel;

    for (var i = 0; i < 4; i++) {
      if (duelDialBtns[i]) {
        duelDialBtns[i].textContent = DUEL.glyphs[state.duelDials[i] % DUEL.glyphs.length];
        duelDialBtns[i].disabled = locked;
      }
    }

    if (elDuelP1Banner) {
      if (locked && state.duelP1Result) {
        elDuelP1Banner.textContent = DUEL.ui.p1DoneBanner
          .replace('{age}', String(state.duelP1Result.age))
          .replace('{score}', String(state.duelP1Result.score));
        elDuelP1Banner.classList.remove('is-hidden');
      } else {
        elDuelP1Banner.classList.add('is-hidden');
      }
    }
  }

  function computeDraftPower() {
    var power = 0;
    var hasSecret = false;
    for (var i = 0; i < state.pickedIds.length; i++) {
      var t = findTalent(state.pickedIds[i]);
      if (!t) continue;
      if (t.rarity === 'ssr') power += 3800;
      else if (t.rarity === 'epic') power += 2200;
      else if (t.rarity === 'rare') power += 1300;
      else power += 700;
      if (t.flag === 'canXianxia' || t.flag === 'canCosmos' || t.flag === 'canSymphony' || t.flag === 'canArchaeo') hasSecret = true;
    }
    if (hasSecret) power += 1500;
    return power;
  }

  function renderTalentGrid() {
    clearEl(elTalentGrid);
    for (var i = 0; i < state.draftPool.length; i++) {
      (function (t) {
        var selected = state.pickedIds.indexOf(t.id) >= 0;
        var isLockedHeritage = state.inheritedTalentIds.indexOf(t.id) >= 0;
        var btn = mkEl('button', 'talent-card is-' + t.rarity + (selected ? ' is-selected' : ''));
        btn.type = 'button';

        var top = mkEl('div', 'talent-top');
        top.appendChild(mkEl('span', 'talent-name', t.name));
        top.appendChild(mkEl('span', 'talent-badge is-' + t.rarity, UI.rarityLabels[t.rarity]));
        btn.appendChild(top);
        btn.appendChild(mkEl('div', 'talent-desc', t.desc));

        btn.addEventListener('click', function () {
          if (SFX) SFX.unlock();
          var idx = state.pickedIds.indexOf(t.id);
          if (idx >= 0) {
            if (isLockedHeritage) return;
            state.pickedIds.splice(idx, 1);
            if (SFX) SFX.playCardFlip();
          } else {
            if (state.pickedIds.length >= 3) {
              var dropIdx = -1;
              for (var p = 0; p < state.pickedIds.length; p++) {
                if (state.inheritedTalentIds.indexOf(state.pickedIds[p]) < 0) { dropIdx = p; break; }
              }
              if (dropIdx >= 0) state.pickedIds.splice(dropIdx, 1);
              else return;
            }
            state.pickedIds.push(t.id);
            if (SFX) SFX.playTalentPick(t.rarity);
            if (B.haptic) B.haptic(t.rarity === 'ssr' ? 'heavy' : 'light');
          }
          renderTalentGrid();
          syncStartButton();
        });
        elTalentGrid.appendChild(btn);
      })(state.draftPool[i]);
    }
    var dp = computeDraftPower();
    if (dp > 0) {
      var dpFmt = String(dp).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      var dpRank = C.lang === 'en'
        ? (dp >= 8800 ? 'Supreme Myth' : (dp >= 6200 ? 'Fate Defier' : (dp >= 3500 ? 'Prodigy' : 'Rising')))
        : (dp >= 8800 ? '天选神皇' : (dp >= 6200 ? '逆天改命' : (dp >= 3500 ? '天骄降世' : '初露锋芒')));
      elStep1Hint.textContent = C.lang === 'en'
        ? ('Locked ' + state.pickedIds.length + '/3 · Starting Power ' + dpFmt + ' (' + dpRank + ')')
        : ('已锁 ' + state.pickedIds.length + '/3 · 开局战力 ' + dpFmt + '（' + dpRank + '）');
    } else {
      elStep1Hint.textContent = UI.step1Hint.replace('{n}', String(state.pickedIds.length));
    }
    btnReroll.textContent = UI.btnReroll.replace('{n}', String(state.rerollsLeft));
    btnReroll.disabled = state.rerollsLeft <= 0 || isFairMode();
  }

  function renderAlloc() {
    var budget = getBirthPointsBudget(isFairMode());
    if (elStep2Title) {
      elStep2Title.textContent = C.lang === 'en'
        ? ('2. Stake ' + budget + ' Starting Stat Points')
        : ('二、豪掷 ' + budget + ' 点先天属性');
    }
    clearEl(elAllocList);
    for (var i = 0; i < STAT_KEYS.length; i++) {
      (function (k) {
        var row = mkEl('div', 'alloc-row');
        row.appendChild(mkEl('span', 'alloc-name', UI.statNames[k]));
        var barWrap = mkEl('div', 'alloc-bar-wrap');
        var fill = mkEl('div', 'alloc-bar-fill');
        fill.style.width = (state.alloc[k] * 10) + '%';
        barWrap.appendChild(fill);
        row.appendChild(barWrap);

        var ctrl = mkEl('div', 'alloc-ctrl');
        var bMinus = mkEl('button', 'step-btn', '−');
        bMinus.type = 'button';
        bMinus.addEventListener('click', function () {
          if (state.alloc[k] <= 0) return;
          state.alloc[k] -= 1;
          state.pointsLeft += 1;
          if (SFX) SFX.playPointTick(false);
          renderAlloc();
          syncStartButton();
        });
        var num = mkEl('span', 'alloc-num', String(state.alloc[k]));
        var bPlus = mkEl('button', 'step-btn', '+');
        bPlus.type = 'button';
        bPlus.addEventListener('click', function () {
          if (state.pointsLeft <= 0 || state.alloc[k] >= 10) return;
          state.alloc[k] += 1;
          state.pointsLeft -= 1;
          if (SFX) SFX.playPointTick(true);
          renderAlloc();
          syncStartButton();
        });
        ctrl.appendChild(bMinus); ctrl.appendChild(num); ctrl.appendChild(bPlus);
        row.appendChild(ctrl);
        elAllocList.appendChild(row);
      })(STAT_KEYS[i]);
    }
    elStep2Hint.textContent = UI.step2Hint.replace('{n}', String(state.pointsLeft));
  }

  function syncStartButton() {
    btnStartLife.disabled = !(state.pickedIds.length === 3 && state.pointsLeft === 0);
    if (state.mode === 'duel') {
      if (state.duelTurn === 1) {
        btnStartLife.textContent = C.lang === 'en' ? 'Start Player 1 Run →' : '玩家一（甲）霸气开局 →';
      } else {
        btnStartLife.textContent = C.lang === 'en' ? 'Start Player 2 Run →' : '玩家二（乙）后手反杀 →';
      }
    } else {
      btnStartLife.textContent = UI.btnStartLife;
    }
  }

  function renderDailyHookBar() {
    if (!elDailyHook) return;
    if (state.mode === 'duel') {
      elDailyHook.classList.add('is-hidden');
      return;
    }
    var todayNum = getLocalDayNum();
    var clearedToday = meta.lastDailyDayNum === todayNum;
    var stD = getActiveDailyStreak();
    var text = clearedToday
      ? (DYN.ui.dailyHookDoneFmt ? DYN.ui.dailyHookDoneFmt(stD) : '')
      : (DYN.ui.dailyHookOpenFmt ? DYN.ui.dailyHookOpenFmt(stD) : '');
    if (text) {
      elDailyHook.textContent = text;
      elDailyHook.classList.toggle('is-done', clearedToday);
      elDailyHook.classList.remove('is-hidden');
    } else {
      elDailyHook.classList.add('is-hidden');
    }
  }

  function renderSeasonBanner() {
    if (!elSeasonBanner) return;
    if (state.activeSeason && state.activeSeason.banner) {
      elSeasonBanner.textContent = state.activeSeason.banner;
      elSeasonBanner.classList.remove('is-hidden');
    } else {
      elSeasonBanner.classList.add('is-hidden');
    }
  }

  function renderSetup() {
    renderSeasonBanner();
    renderLiveSocialBanners();
    renderDailyHookBar();
    renderDuelSetupPanel();

    if (state.mode === 'free' && state.inheritedTalentIds.length > 0) {
      var names = [];
      for (var i = 0; i < state.inheritedTalentIds.length; i++) {
        var inh = findTalent(state.inheritedTalentIds[i]);
        if (inh) names.push(inh.name);
      }
      elHeritageBanner.textContent = UI.heritageHint.replace('{name}', names.join(' + '));
      elHeritageBanner.classList.remove('is-hidden');
    } else if (state.mode === 'daily' && getTotalHeirloomLv() > 0 && DYN.ui.dailyFairNote) {
      elHeritageBanner.textContent = DYN.ui.dailyFairNote;
      elHeritageBanner.classList.remove('is-hidden');
    } else {
      elHeritageBanner.classList.add('is-hidden');
    }

    btnModeDaily.classList.toggle('is-active', state.mode === 'daily');
    btnModeFree.classList.toggle('is-active', state.mode === 'free');
    if (btnModeDuel) btnModeDuel.classList.toggle('is-active', state.mode === 'duel');

    var stD = getActiveDailyStreak();
    if (state.mode === 'duel') {
      elSeedPill.textContent = (C.lang === 'en' ? ('P' + state.duelTurn + ' · ') : ('双人P' + state.duelTurn + ' · ')) + formatDuelCode(state.duelDials);
    } else if (state.mode === 'daily') {
      elSeedPill.textContent = (stD > 0 && DYN.ui.dailyStreakFmt) ? (UI.btnDaily + ' · ' + DYN.ui.dailyStreakFmt(stD)) : UI.btnDaily;
    } else {
      elSeedPill.textContent = (state.activeSeason && state.activeSeason.badge) ? state.activeSeason.badge : UI.btnFree;
    }
    syncDynastyHud();
    renderTalentGrid();
    renderAlloc();
    syncStartButton();
  }

  function resetToSetup(keepHeritage) {
    stopAutoTimer();
    state.dailyMode = (state.mode === 'daily');
    if (!keepHeritage || isFairMode()) state.inheritedTalentIds = [];
    state.phase = 'setup';
    state.rerollsLeft = isFairMode() ? 0 : (2 + getHeirloomLv('compass'));
    state.usedReroll = false;

    if (state.mode === 'daily') {
      state.rng = makeRng(getTodaySeed());
    } else if (state.mode === 'duel') {
      state.rng = makeRng(computeDuelSeedInt(state.duelDials));
    } else {
      state.rng = makeRng((Date.now() & 0x7fffffff) ^ Math.floor(Math.random() * 999999));
    }

    var budget = getBirthPointsBudget(isFairMode());
    state.alloc = { charm: 4, iq: 4, vit: 4, wealth: 4, luck: 4 };
    state.pointsLeft = Math.max(0, budget - 20);
    var extra = state.pointsLeft;
    var bi = 0;
    while (extra > 0) {
      var sk = STAT_KEYS[bi % STAT_KEYS.length];
      if (state.alloc[sk] < 10) { state.alloc[sk] += 1; extra -= 1; }
      bi += 1;
    }
    state.pointsLeft = 0;

    state.track = 'none';
    state.activeChoice = null;
    btnNextYear.disabled = false;
    btnJumpChoice.disabled = false;

    modalEnding.classList.add('is-hidden');
    modalInherit.classList.add('is-hidden');
    modalCodex.classList.add('is-hidden');
    modalRank.classList.add('is-hidden');
    if (modalPoster) modalPoster.classList.add('is-hidden');
    if (modalDuelHandoff) modalDuelHandoff.classList.add('is-hidden');
    if (modalDuelResult) modalDuelResult.classList.add('is-hidden');
    elViewSetup.classList.remove('is-hidden');
    elViewLife.classList.add('is-hidden');
    elStatsHud.classList.add('is-hidden');
    elAgeBadge.classList.add('is-hidden');
    elDockSetup.classList.remove('is-hidden');
    elDockLife.classList.add('is-hidden');
    elDockEnded.classList.add('is-hidden');

    setEraBackdrop('prologue', './stage-prologue.webp', UI.eraTitlePrologue, UI.eraSubPrologue, 'motes');
    syncTrackPill();
    drawTalentDraft();
    elMainBody.scrollTop = 0;
  }

  // ==================== PHASE 2: LIFE SIMULATION ====================
  function isOverlayOpen() {
    return (
      (modalCodex && !modalCodex.classList.contains('is-hidden')) ||
      (modalRank && !modalRank.classList.contains('is-hidden')) ||
      (modalEnding && !modalEnding.classList.contains('is-hidden')) ||
      (modalInherit && !modalInherit.classList.contains('is-hidden')) ||
      (modalPoster && !modalPoster.classList.contains('is-hidden')) ||
      (modalDuelHandoff && !modalDuelHandoff.classList.contains('is-hidden')) ||
      (modalDuelResult && !modalDuelResult.classList.contains('is-hidden'))
    );
  }

  function stopAutoTimer() {
    if (state.autoTimer) { clearTimeout(state.autoTimer); state.autoTimer = null; }
  }

  function scheduleAutoNext() {
    stopAutoTimer();
    if (state.phase !== 'playing' || state.speedMode === 'manual' || isOverlayOpen()) return;
    var delay = state.speedMode === 'x2' ? 320 : 740;
    state.autoTimer = setTimeout(function () {
      state.autoTimer = null;
      if (state.phase === 'playing' && !isOverlayOpen()) stepOneYear(false);
    }, delay);
  }

  function syncSpeedButton() {
    btnSpeed.textContent = UI.speedLabels[state.speedMode] || UI.speedLabels.manual;
    btnSpeed.classList.toggle('is-auto', state.speedMode !== 'manual');
  }

  function appendLog(age, text, fx, kind, recordHighlight, echoFrom) {
    var hasEcho = !!(echoFrom && echoFrom.label);
    var cls = 'log-item' + (kind && kind !== 'normal' ? ' is-' + kind : '') + (hasEcho ? ' is-echo' : '');
    var item = mkEl('div', cls);
    var head = mkEl('div', 'log-head');
    head.appendChild(mkEl('span', 'log-age', C.lang === 'en' ? ('Age ' + age) : (age + '岁')));
    var fxStr = formatFxShort(fx);
    if (fxStr) head.appendChild(mkEl('span', 'log-fx' + (kind === 'bad' ? ' is-neg' : ''), fxStr));
    item.appendChild(head);
    if (hasEcho) {
      item.appendChild(mkEl('div', 'log-echo-tag', (V42.echoBadgePrefix || 'Echo: ') + echoFrom.label));
    }
    item.appendChild(mkEl('div', 'log-text', text));
    elTimeline.appendChild(item);

    while (elTimeline.children.length > 80) elTimeline.removeChild(elTimeline.firstChild);

    if (hasEcho || recordHighlight === true || (recordHighlight !== false && (kind === 'secret' || kind === 'epic'))) {
      state.highlights.push({
        age: age,
        text: text,
        priority: hasEcho ? 4 : (kind === 'secret' ? 3 : 2),
        isEcho: hasEcho
      });
    }
    elMainBody.scrollTop = elMainBody.scrollHeight;
  }

  function startLife() {
    if (state.pickedIds.length !== 3 || state.pointsLeft !== 0) return;
    if (SFX) SFX.unlock();

    // Ensure deterministic worldline RNG for 2P Duel so P1 & P2 face identical base rolls!
    if (state.mode === 'duel') {
      state.rng = makeRng(computeDuelSeedInt(state.duelDials) ^ 0x2F6E2B1);
    }

    state.phase = 'playing';
    state.age = 0;
    var fair = isFairMode();
    var hlWealth = fair ? 0 : getHeirloomLv('abacus');
    var hlVit = fair ? 0 : getHeirloomLv('cauldron');
    var hlStudy = fair ? 0 : getHeirloomLv('study');
    var hlCharm = (hlStudy >= 5 ? 2 : (hlStudy >= 3 ? 1 : 0));
    var hlLuck = fair ? 0 : (getHeirloomLv('casket') + (state.supporterBonus ? 1 : 0));

    state.stats = {
      charm: state.alloc.charm + hlCharm,
      iq: state.alloc.iq + hlStudy,
      vit: state.alloc.vit + hlVit,
      wealth: state.alloc.wealth + hlWealth,
      luck: state.alloc.luck + hlLuck
    };
    state.mood = (!fair && state.supporterBonus) ? 75 : 70;
    state.track = 'none';
    state.flags = {};
    state.usedEvents = {};
    state.usedChoices = {};
    state.usedFillers = {};
    state.lastFillerKey = '';
    state.reviveUsed = false;
    state.highlights = [];
    state.history = [];
    state.activeChoice = null;
    state.speedMode = 'x1';
    btnNextYear.disabled = false;
    btnJumpChoice.disabled = false;

    clearEl(elActiveTalents);
    for (var i = 0; i < state.pickedIds.length; i++) {
      var t = findTalent(state.pickedIds[i]);
      if (!t) continue;
      meta.talents[t.id] = true;
      if (t.fx) applyStatDelta(t.fx, false);
      if (t.flag) state.flags[t.flag] = true;
      elActiveTalents.appendChild(mkEl('span', 'active-t-pill is-' + t.rarity, t.name));
    }
    saveMeta(meta);
    syncDynastyHud();

    clearEl(elTimeline);
    elChoiceCard.classList.add('is-hidden');
    elViewSetup.classList.add('is-hidden');
    elViewLife.classList.remove('is-hidden');
    elStatsHud.classList.remove('is-hidden');
    elAgeBadge.classList.remove('is-hidden');
    elDockSetup.classList.add('is-hidden');
    elDockLife.classList.remove('is-hidden');
    elDockEnded.classList.add('is-hidden');

    renderLiveStats();
    syncTrackPill();
    syncSpeedButton();

    var era0 = getEraForAge(0);
    setEraBackdrop(era0.id, era0.img, era0.name, era0.sub, era0.particle);
    elAgeBadge.textContent = C.lang === 'en' ? 'Age 0' : '0岁';

    var birthTxt = '';
    if (C.lang === 'en') {
      birthTxt = state.stats.wealth >= 10
        ? 'Born into a sunlit estate with brass heirlooms and limitless doors waiting to open.'
        : (state.stats.wealth >= 5
          ? 'Born on a warm autumn morning into a loving household humming with laughter and ambition.'
          : 'Born in a modest walk-up apartment with a tiny window facing the whole glittering skyline.');
    } else {
      birthTxt = state.stats.wealth >= 10
        ? '开局坐拥亿万家产与顶级底牌！别人拼尽一生的终点，不过是你横推百年的起点！'
        : (state.stats.wealth >= 5
          ? '生于安稳之家，胸中却早已燃起霸业之火。手握逆天命卡，这一世定要杀出一方传奇！'
          : '生于老街微末？无妨！三十年河东，三十年河西，今日便从这里逆天改命，直冲云霄！');
    }
    appendLog(0, birthTxt, null, 'good', false, null);
    state.history.push({ age: 0, wealth: state.stats.wealth, mood: state.mood });
    if (SFX) SFX.playCardFlip();
    scheduleAutoNext();
  }

  function findChoiceForAge(age) {
    for (var i = 0; i < C.CHOICES.length; i++) {
      var ch = C.CHOICES[i];
      if (state.usedChoices[ch.id]) continue;
      if (ch.age !== age) continue;
      if (ch.reqSeason && (!state.activeSeason || state.activeSeason.id !== ch.reqSeason)) continue;
      if (ch.reqTrack && state.track !== ch.reqTrack) continue;
      if (ch.reqTrackNot && state.track === ch.reqTrackNot) continue;
      if (ch.reqTrackNotList && ch.reqTrackNotList.indexOf(state.track) >= 0) continue;
      var bypassed = !!(ch.bypassIfFlag && state.flags[ch.bypassIfFlag]);
      if (!bypassed) {
        if (ch.minLuck && state.stats.luck < ch.minLuck) continue;
        if (ch.minIq && state.stats.iq < ch.minIq) continue;
        if (ch.minCharm && state.stats.charm < ch.minCharm) continue;
        if (ch.reqAnyFlag) {
          var hit = false;
          for (var f = 0; f < ch.reqAnyFlag.length; f++) {
            if (state.flags[ch.reqAnyFlag[f]]) { hit = true; break; }
          }
          if (!hit) continue;
        }
      }
      return ch;
    }
    return null;
  }

  function showChoice(ch) {
    stopAutoTimer();
    state.phase = 'choice';
    state.activeChoice = ch;
    state.usedChoices[ch.id] = true;

    elChoiceBadge.textContent = UI.choiceBadge.replace('{age}', String(state.age));
    elChoiceTitle.textContent = ch.title;
    elChoicePrompt.textContent = ch.prompt;
    clearEl(elChoiceOptions);

    for (var i = 0; i < ch.options.length; i++) {
      (function (opt) {
        var btn = mkEl('button', 'choice-opt-btn');
        btn.type = 'button';
        btn.appendChild(mkEl('span', 'choice-opt-label', opt.label));
        if (opt.hint) btn.appendChild(mkEl('span', 'choice-opt-hint', opt.hint));
        btn.addEventListener('click', function () { resolveChoice(opt); });
        elChoiceOptions.appendChild(btn);
      })(ch.options[i]);
    }

    elChoiceCard.classList.remove('is-hidden');
    btnNextYear.disabled = true;
    btnJumpChoice.disabled = true;
    if (SFX) SFX.playChoicePop();
    if (B.haptic) B.haptic('medium');
    setTimeout(function () {
      elMainBody.scrollTop = Math.max(0, elChoiceCard.offsetTop - 8);
    }, 16);
  }

  function resolveChoice(opt) {
    if (state.phase !== 'choice') return;
    elChoiceCard.classList.add('is-hidden');
    state.activeChoice = null;
    state.phase = 'playing';
    btnNextYear.disabled = false;
    btnJumpChoice.disabled = false;

    if (opt.setTrack) {
      state.track = opt.setTrack;
      syncTrackPill();
    }
    if (opt.setFlag) state.flags[opt.setFlag] = true;
    if (opt.fx) applyStatDelta(opt.fx, true);

    appendLog(state.age, opt.log, opt.fx, opt.kind || 'epic', true, null);
    state.history.push({ age: state.age, wealth: state.stats.wealth, mood: state.mood });
    if (SFX) SFX.playEventOutcome(opt.kind || 'epic');
    if (B.haptic) B.haptic(opt.kind === 'secret' ? 'heavy' : 'light');

    if (opt.setFlag === 'ascendedImmortal') {
      state.age = 152;
      elAgeBadge.textContent = C.lang === 'en' ? 'Age 152' : '152岁';
      finishLife();
      return;
    }
    if (opt.setFlag === 'starshipCaptain') {
      state.age = 72;
      elAgeBadge.textContent = C.lang === 'en' ? 'Age 72' : '72岁';
      finishLife();
      return;
    }
    scheduleAutoNext();
  }

  function pickYearlyEvent(age) {
    var eligible = [];
    for (var i = 0; i < C.EVENTS.length; i++) {
      var ev = C.EVENTS[i];
      var evKey = 'e_' + i;
      if (state.usedEvents[evKey]) continue;
      if (age < ev.min || age > ev.max) continue;
      if (ev.reqSeason && (!state.activeSeason || state.activeSeason.id !== ev.reqSeason)) continue;
      if (ev.reqTrack && state.track !== ev.reqTrack) continue;
      if (ev.reqFlag && !state.flags[ev.reqFlag]) continue;
      var w = ev.echoFrom ? 5 : ((ev.reqFlag || ev.reqTrack || ev.reqSeason) ? 3 : 1);
      for (var k = 0; k < w; k++) eligible.push({ ev: ev, key: evKey });
    }
    if (eligible.length > 0) {
      var pick = eligible[Math.floor(state.rng() * eligible.length)];
      state.usedEvents[pick.key] = true;
      if (pick.ev.kind === 'bad' && state.flags.koiLuck && state.rng() < 0.45) {
        return {
          text: C.lang === 'en'
            ? 'Golden Clover Aura triggered! A looming crisis flipped overnight into a surprise blessing.'
            : '【红运锦鲤护体】原本袭来的厄运在最后一秒神奇反转，不仅安然无恙还反赚一波好运！',
          fx: { luck: 2, mood: 8 },
          kind: 'epic'
        };
      }
      return pick.ev;
    }
    var fillers = [], trackFillers = [];
    for (var j = 0; j < C.FILLER_POOL.length; j++) {
      var fl = C.FILLER_POOL[j];
      var fk = 'f_' + j;
      if (age < fl.min || age > fl.max) continue;
      if (fl.reqTrack) {
        if (fl.reqTrack === state.track) trackFillers.push({ ev: fl, key: fk });
      } else fillers.push({ ev: fl, key: fk });
    }
    var pool = trackFillers.length > 0 ? trackFillers.concat(fillers) : fillers;
    if (!pool.length) return C.FILLER_POOL[C.FILLER_POOL.length - 1];
    var fresh = [];
    for (var u = 0; u < pool.length; u++) {
      if (!state.usedFillers[pool[u].key] && pool[u].key !== state.lastFillerKey) fresh.push(pool[u]);
    }
    if (!fresh.length) {
      for (var r = 0; r < pool.length; r++) {
        delete state.usedFillers[pool[r].key];
        if (pool[r].key !== state.lastFillerKey) fresh.push(pool[r]);
      }
    }
    var chosen = (fresh.length ? fresh : pool)[Math.floor(state.rng() * (fresh.length ? fresh.length : pool.length))];
    state.usedFillers[chosen.key] = true;
    state.lastFillerKey = chosen.key;
    return chosen.ev;
  }

  function checkNaturalDeath() {
    var age = state.age;
    var vit = state.stats.vit;

    if (vit <= 0 && age >= 18) {
      if (state.flags.hasRevive && !state.reviveUsed) {
        state.reviveUsed = true;
        state.stats.vit = 6;
        state.mood = Math.min(100, state.mood + 15);
        var revTxt = C.lang === 'en'
          ? 'The antique pocket watch ticked backward! A fatal health crisis reversed into a miraculous second chance.'
          : '【时空怀表发动】祖传怀表指针猛然倒转！一次致命危机奇迹般化险为夷，体质恢复如初！';
        appendLog(age, revTxt, { vit: 6, mood: 15 }, 'secret', true, null);
        if (SFX) SFX.playEventOutcome('secret');
        return false;
      }
      return true;
    }

    if (state.track === 'xianxia') {
      if (age >= 150) return true;
      if (age >= 120 && state.rng() < 0.08) return true;
      return false;
    }

    var hlLongevity = isFairMode() ? 0 : (getHeirloomLv('cauldron') * 2);
    var baseCap = 68 + Math.min(26, vit * 1.45) + (state.mood >= 80 ? 5 : 0) + (state.flags.ironBody ? 8 : 0) + (state.flags.runner ? 4 : 0) + hlLongevity;
    if (age >= Math.round(baseCap + 10)) return true;
    if (age >= Math.round(baseCap)) {
      var prob = 0.16 + (age - baseCap) * 0.09;
      if (state.rng() < prob) return true;
    }
    return false;
  }

  function stepOneYear(silentJump) {
    if (state.phase !== 'playing') return;
    state.age += 1;
    elAgeBadge.textContent = C.lang === 'en' ? ('Age ' + state.age) : (state.age + '岁');

    if (state.flags.dragonVein && state.age >= 35 && state.age % 5 === 0) {
      applyStatDelta({ wealth: 1, luck: 1 }, false);
    }

    var era = getEraForAge(state.age);
    if (state.currentEraId !== era.id) {
      setEraBackdrop(era.id, era.img, era.name, era.sub, era.particle);
    }

    var ch = findChoiceForAge(state.age);
    if (ch) { showChoice(ch); return; }

    var ev = pickYearlyEvent(state.age);
    if (ev.fx) applyStatDelta(ev.fx, !silentJump);
    appendLog(state.age, ev.text, ev.fx, ev.kind || 'normal', false, ev.echoFrom || null);
    state.history.push({ age: state.age, wealth: state.stats.wealth, mood: state.mood });

    if (!silentJump && SFX) {
      if (ev.echoFrom && SFX.playEchoChime) {
        SFX.playEchoChime();
        if (B.haptic) B.haptic('medium');
      } else if (ev.kind === 'secret' || ev.kind === 'epic' || ev.kind === 'bad') {
        SFX.playEventOutcome(ev.kind);
      } else {
        SFX.playYearTick(state.age % 10 === 0);
      }
    }

    if (checkNaturalDeath()) { finishLife(); return; }
    if (!silentJump) scheduleAutoNext();
  }

  function jumpToNextChoice() {
    if (state.phase !== 'playing') return;
    stopAutoTimer();
    var guard = 0;
    while (state.phase === 'playing' && guard < 120) {
      stepOneYear(true);
      guard += 1;
    }
    if (state.phase === 'playing') scheduleAutoNext();
  }

  // ==================== PHASE 3: 44-ENDING EVALUATION, POSTER & 2P DUEL ====================
  function computeRawStatScore() {
    var s = state.stats;
    return (s.charm + s.iq + s.vit + s.wealth + s.luck) * 95 + Math.min(95, state.age) * 28 + Math.round(state.mood * 18);
  }

  function evaluateEnding() {
    var f = state.flags;
    var s = state.stats;
    var age = state.age;
    var tr = state.track;

    function byId(id) {
      for (var i = 0; i < C.ENDINGS.length; i++) {
        if (C.ENDINGS[i].id === id) return C.ENDINGS[i];
      }
      return C.ENDINGS[C.ENDINGS.length - 1];
    }

    if (age < 45) return byId('e_koi_restart');

    // 10 Hidden Secret Track Climaxes
    if (f.ascendedImmortal) return byId('e_sword_sovereign');
    if (f.starshipCaptain) return byId('e_star_captain');
    if (f.symphonySaint) return byId('e_symphony_saint');
    if (f.relicGuardian) return byId('e_relic_guardian');
    if (f.cipherMaster) return byId('e_cipher_master');
    if (f.earthImmortal) return byId('e_earth_immortal');
    if (f.marsFounder) return byId('e_mars_founder');
    if (f.sectFounder) return byId('e_sect_founder');
    if (f.earthSavior) return byId('e_earth_savior');
    if (f.streetMaestro) return byId('e_street_maestro');

    // 4 Auto-Retiring Seasonal Collectible Endings (never hijack core 4 secret tracks!)
    if (f.nyeKeeper && state.mood >= 72) return byId('e_nye_keeper');
    if (f.lnyHeir && (s.charm >= 10 || s.luck >= 10)) return byId('e_lny_heir');

    // Multi-Generation Dynasty Supreme SSR
    if (getGenerationNum() >= 3 && (computeRawStatScore() + 2800) >= 16000 && !meta.endings.e_dynasty_supreme) {
      return byId('e_dynasty_supreme');
    }

    // Peak SSR Career & Wealth Legends
    if (tr === 'indie' && (f.masterpieceDone || f.finalMagnumOpus || f.stayedIndependent || f.indieSoul) && s.iq >= 15) return byId('e_indie_godfather');
    if (s.wealth >= 24 && (f.stayedIndependent || f.finalMagnumOpus || f.wealthClan)) return byId('e_century_mogul');

    // Seasonal S Endings
    if (f.nyeVoyager) return byId('e_nye_voyager');
    if (f.lnyFeast) return byId('e_lny_feast');

    // S-Tier Signature Endings
    if (f.gameComposer) return byId('e_game_composer');
    if (f.museumDean) return byId('e_museum_dean');
    if (f.adventureIcon) return byId('e_adventure_icon');
    if ((f.oceanVoyager || f.seaCaptain) && s.vit >= 10 && state.mood >= 72) return byId('e_ocean_captain');
    if ((f.marriedTrueLove || f.youthPromise || f.childhoodLove) && f.auroraDone) return byId('e_aurora_love');
    if (f.patronLegend || f.philanthropist) return byId('e_patron_saint');
    if (f.cashedOut && s.wealth >= 16) return byId('e_stealth_billionaire');
    if (tr === 'artist' && (s.charm >= 15 || f.filmEye)) return byId('e_cinema_legend');
    if (tr === 'hearth' && (f.chefBlood || (f.bistroOwner && state.mood >= 82))) return byId('e_michelin_hearth');

    // A-Tier Endings
    if (f.musicDean) return byId('e_music_dean');
    if (f.slackerZen && state.mood >= 82) return byId('e_slacker_immortal');
    if (f.catLord && age >= 65 && state.mood >= 76) return byId('e_cat_emperor');
    if (f.scholarClan && s.iq >= 12) return byId('e_scholar_clan');
    if (f.teaMaster && state.mood >= 76) return byId('e_tea_sage');
    if (f.inkMaster && s.charm >= 12) return byId('e_ink_legend');
    if (f.quantMind && s.wealth >= 14) return byId('e_quant_emperor');
    if (tr === 'indie' && s.iq >= 13 && s.wealth >= 12) return byId('e_tech_unicorn');
    if (f.wroteMemoir || f.sciFiAuthor) return byId('e_memoir_icon');
    if (age >= 98) return byId('e_centenarian');

    // B-Tier Endings
    if (f.bakerDawn && state.mood >= 70) return byId('e_dawn_baker');
    if (f.streetSage) return byId('e_street_sage');
    if (f.worldRoadtrip && state.mood >= 75) return byId('e_vivid_wanderer');
    if (f.heirloomNotes && age >= 65) return byId('e_heirloom_keeper');
    if (s.wealth >= 16) return byId('e_rich_heir');
    if (age >= 70 && state.mood >= 72) return byId('e_peaceful_hearth');
    return byId('e_ordinary_spark');
  }

  function computeLifeScore(ending) {
    var tierBonus = ending.tier === 'SSR' ? 2800 : (ending.tier === 'S' ? 1700 : (ending.tier === 'A' ? 950 : (ending.tier === 'B' ? 350 : 0)));
    var raw = computeRawStatScore() + tierBonus;
    return Math.min(999999, Math.round(raw));
  }

  function computeLeaderboardScore(score) {
    return state.mode === 'daily' ? score : Math.round(score * 0.8);
  }

  function collectTopHighlights(ending) {
    var sortedHi = state.highlights.slice().sort(function (a, b) {
      return (b.priority - a.priority) || (b.age - a.age);
    });
    var chosenHi = sortedHi.slice(0, 3).sort(function (a, b) { return a.age - b.age; });
    if (!chosenHi.length) {
      chosenHi.push({
        age: state.age,
        text: C.lang === 'en'
          ? ('Chapter closed early at Age ' + state.age + ': ' + ending.epitaph)
          : ('行至' + state.age + '岁提前落幕：' + ending.epitaph),
        isEcho: false
      });
    }
    return chosenHi;
  }

  function drawTrajectoryCurve() {
    if (!curveCanvas) return;
    var g = curveCanvas.getContext('2d');
    if (!g) return;
    var dpr = Math.min(2, global.devicePixelRatio || 1);
    var cssW = Math.max(180, curveCanvas.clientWidth || 280);
    var cssH = 86;
    curveCanvas.width = Math.round(cssW * dpr);
    curveCanvas.height = Math.round(cssH * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, cssW, cssH);

    var hist = state.history;
    if (!hist || hist.length < 2) return;
    var padL = 8, padR = 8, padT = 10, padB = 16;
    var pw = cssW - padL - padR, ph = cssH - padT - padB;

    g.strokeStyle = 'rgba(243, 206, 116, 0.14)';
    g.lineWidth = 1;
    for (var r = 0; r <= 2; r++) {
      var gy = padT + (ph * r) / 2;
      g.beginPath(); g.moveTo(padL, gy); g.lineTo(cssW - padR, gy); g.stroke();
    }

    var maxW = 12;
    for (var i = 0; i < hist.length; i++) if (hist[i].wealth > maxW) maxW = hist[i].wealth;

    function plotLine(getVal, maxVal, strokeCol, fillCol) {
      g.beginPath();
      for (var j = 0; j < hist.length; j++) {
        var x = padL + (j / (hist.length - 1)) * pw;
        var v = Math.max(0, Math.min(maxVal, getVal(hist[j])));
        var y = padT + ph - (v / maxVal) * ph;
        if (j === 0) g.moveTo(x, y); else g.lineTo(x, y);
      }
      g.strokeStyle = strokeCol; g.lineWidth = 2.2; g.stroke();
      if (fillCol) {
        g.lineTo(padL + pw, padT + ph); g.lineTo(padL, padT + ph); g.closePath();
        g.fillStyle = fillCol; g.fill();
      }
    }

    plotLine(function (h) { return h.mood; }, 110, '#34d399', 'rgba(52, 211, 153, 0.14)');
    plotLine(function (h) { return h.wealth; }, maxW * 1.14, '#f5ce74', 'rgba(245, 206, 116, 0.16)');

    g.font = '700 9px -apple-system, sans-serif';
    g.fillStyle = '#f5ce74'; g.fillText(UI.statNames.wealth, padL + 2, cssH - 4);
    g.fillStyle = '#34d399'; g.fillText(UI.statNames.mood, padL + 54, cssH - 4);
  }

  function renderSingleEndingPoster() {
    if (!POSTER || !posterCanvas || !state.finalEnding) return;
    // Ensure final era backdrop image is immediately assigned (bypassing 130ms fade timer!)
    var finalEra = getEraForAge(state.age);
    if (finalEra && elEraBg) {
      if (state.eraFadeTimer) { clearTimeout(state.eraFadeTimer); state.eraFadeTimer = null; }
      elEraBg.classList.remove('is-fading');
      if (elEraBg.getAttribute('src') !== finalEra.img) {
        elEraBg.onload = function () {
          elEraBg.onload = null;
          renderSingleEndingPoster();
          if (modalPoster && !modalPoster.classList.contains('is-hidden') && elPosterFullImg && state.lastPosterDataUrl) {
            elPosterFullImg.src = state.lastPosterDataUrl;
          }
        };
        elEraBg.src = finalEra.img;
        state.currentEraId = finalEra.id;
      } else if (!elEraBg.complete || elEraBg.naturalWidth === 0) {
        elEraBg.onload = function () {
          elEraBg.onload = null;
          renderSingleEndingPoster();
          if (modalPoster && !modalPoster.classList.contains('is-hidden') && elPosterFullImg && state.lastPosterDataUrl) {
            elPosterFullImg.src = state.lastPosterDataUrl;
          }
        };
      }
    }
    var ending = state.finalEnding;
    var score = state.finalScore;
    var beat = Math.min(99, Math.max(42, Math.round(40 + Math.min(59, (score / 24000) * 59))));
    var tals = [];
    for (var i = 0; i < state.pickedIds.length; i++) {
      var t = findTalent(state.pickedIds[i]);
      if (t) tals.push({ name: t.name, rarity: t.rarity });
    }
    var champLine = '';
    if (state.liveChampion && state.liveChampion.ok && V42.championBeatFmt) {
      var gap = Math.max(0, state.liveChampion.score - score);
      champLine = gap <= 0
        ? (C.lang === 'en' ? 'Surpassed Live #1!' : '已超越当前全服榜一！')
        : (C.lang === 'en' ? (gap + ' pts to #1') : ('距全服榜一差 ' + gap + ' 分'));
    }
    var gotEnd = Object.keys(meta.endings).length;
    var gotTal = Object.keys(meta.talents).length;
    var genShown = state.finishedGen || getGenerationNum();
    var rankShown = state.finishedRankName || getDynastyRankName();
    var payload = {
      lang: C.lang,
      series: UI.endingSeries,
      seasonTag: (state.activeSeason && state.activeSeason.posterTag) ? state.activeSeason.posterTag : '',
      dynastyLabel: DYN.ui.genFmt ? DYN.ui.genFmt(genShown, rankShown) : '',
      trackLabel: UI.trackNames[state.track] || UI.trackNames.none,
      endingName: ending.name,
      stamp: ending.stamp,
      tier: ending.tier,
      score: score,
      ageLabel: UI.endingAge.replace('{age}', String(state.age)),
      beatLabel: UI.endingBeat.replace('{pct}', String(beat)),
      champLine: champLine,
      epitaph: ending.epitaph,
      history: state.history,
      wealthLabel: UI.statNames.wealth,
      moodLabel: UI.statNames.mood,
      highlights: collectTopHighlights(ending),
      talents: tals,
      footerLeft: C.lang === 'en' ? 'Defy Fate: 3 Draws to Legend' : '《逆天改命：开局三抽定百年》',
      footerRight: C.lang === 'en'
        ? ('Endings ' + gotEnd + '/' + C.ENDINGS.length + ' · Cards ' + gotTal + '/' + C.TALENTS.length)
        : ('结局图鉴 ' + gotEnd + '/' + C.ENDINGS.length + ' · 神卡 ' + gotTal + '/' + C.TALENTS.length)
    };
    state.lastPosterDataUrl = POSTER.renderSinglePoster(posterCanvas, payload, elEraBg);
  }

  function snapshotDuelRun(ending, score) {
    var tNames = [];
    for (var i = 0; i < state.pickedIds.length; i++) {
      var t = findTalent(state.pickedIds[i]);
      if (t) tNames.push(t.name);
    }
    return {
      age: state.age,
      score: score,
      ending: ending,
      track: state.track,
      trackLabel: UI.trackNames[state.track] || UI.trackNames.none,
      talentNames: tNames,
      highlights: collectTopHighlights(ending)
    };
  }

  function finishLife() {
    if (state.phase === 'ended') return;
    stopAutoTimer();
    state.phase = 'ended';

    var ending = evaluateEnding();
    var score = computeLifeScore(ending);
    var lbScore = computeLeaderboardScore(score);
    var isNewEnding = !meta.endings[ending.id];
    state.finalEnding = ending;
    state.finalScore = score;

    if (state.track === 'xianxia' || state.track === 'cosmos' || state.track === 'symphony' || state.track === 'archaeo') {
      if (!meta.secretTracks) meta.secretTracks = {};
      meta.secretTracks[state.track] = true;
    }

    var endLog = C.lang === 'en'
      ? ('Your chapter closes peacefully at Age ' + state.age + ' · Unlocked Ending: [' + ending.name + ']')
      : ('享年 ' + state.age + ' 岁，岁月合卷 · 解锁传奇结局：【' + ending.name + '】');
    appendLog(state.age, endLog, null, ending.tier === 'SSR' ? 'secret' : 'epic', false, null);

    elDockLife.classList.add('is-hidden');
    elDockEnded.classList.remove('is-hidden');

    // 2P Duel Mode Flow
    if (state.mode === 'duel') {
      meta.endings[ending.id] = true;
      if (state.duelTurn === 1) {
        state.duelP1Result = snapshotDuelRun(ending, score);
        saveMeta(meta);
        if (SFX && SFX.playDuelFanfare) SFX.playDuelFanfare();
        if (B.haptic) B.haptic('heavy');
        openDuelHandoffModal();
        return;
      } else {
        state.duelP2Result = snapshotDuelRun(ending, score);
        meta.duelRuns = (meta.duelRuns || 0) + 1;
        var duelBest = Math.max(state.duelP1Result ? state.duelP1Result.score : 0, score);
        if (duelBest > meta.bestScore) meta.bestScore = duelBest;
        if (state.age >= 30) meta.dust += 60;
        saveMeta(meta);
        syncDynastyHud();
        if (B.syncSharedPass) B.syncSharedPass(GAME_SLUG, duelBest);
        if (SFX && SFX.playDuelFanfare) SFX.playDuelFanfare();
        if (B.haptic) B.haptic('heavy');
        openDuelResultModal();
        return;
      }
    }

    // Solo Mode Dynasty Rewards & Anti-Speedrun Gate
    var dustEarned = 0;
    var dailyBonus = 0;
    var chestBonus = 0;
    var isSpeedSkip = state.age < 30;
    if (isSpeedSkip) {
      dustEarned = isNewEnding ? 40 : 0;
    } else {
      var tierDust = ending.tier === 'SSR' ? 75 : (ending.tier === 'S' ? 50 : (ending.tier === 'A' ? 35 : (ending.tier === 'B' ? 22 : 12)));
      var baseDust = 15 + Math.min(45, Math.floor(state.age * 0.45)) + tierDust + (isNewEnding ? 40 : 0) + (state.flags.heirloomNotes ? 25 : 0);
      var abMult = 1 + getHeirloomLv('abacus') * 0.15;
      var mult = abMult * (state.flags.dynastyBlood ? 1.25 : 1);
      dustEarned = Math.round(baseDust * mult);

      if (state.mode === 'daily' && state.age >= 45) {
        var todayNum = getLocalDayNum();
        if (meta.lastDailyDayNum !== todayNum) {
          var nextStreak = (meta.lastDailyDayNum === todayNum - 1) ? (meta.dailyStreak + 1) : 1;
          meta.dailyStreak = nextStreak;
          if (nextStreak > (meta.bestDailyStreak || 0)) meta.bestDailyStreak = nextStreak;
          meta.lastDailyDayNum = todayNum;
          meta.dailyWins += 1;
          var streakAdd = nextStreak * 30;
          var milestone = nextStreak % 7 === 0 ? 350 : (nextStreak % 3 === 0 ? 150 : 0);
          dailyBonus = Math.round((80 + streakAdd) * abMult);
          chestBonus = milestone > 0 ? Math.round(milestone * abMult) : 0;
          dustEarned += dailyBonus + chestBonus;
        }
      }
    }
    state.lastDustEarned = dustEarned;
    state.lastDailyBonus = dailyBonus;
    state.lastDailyChest = chestBonus;
    state.lastSpeedSkip = isSpeedSkip && dustEarned === 0;

    var curGenBefore = getGenerationNum();
    var curRankBefore = getDynastyRankName();
    state.finishedGen = curGenBefore;
    state.finishedRankName = curRankBefore;
    // Immediately finalize era backdrop image so ending poster renders final era art with zero fade race
    var finalEraNow = getEraForAge(state.age);
    if (finalEraNow && elEraBg) {
      if (state.eraFadeTimer) { clearTimeout(state.eraFadeTimer); state.eraFadeTimer = null; }
      elEraBg.classList.remove('is-fading');
      elEraBg.src = finalEraNow.img;
      state.currentEraId = finalEraNow.id;
    }
    meta.endings[ending.id] = true;
    if (!isSpeedSkip) {
      meta.runs += 1;
      if (!Array.isArray(meta.lineage)) meta.lineage = [];
      meta.lineage.unshift({
        gen: curGenBefore,
        endingId: ending.id,
        endingName: ending.name,
        tier: ending.tier,
        stamp: ending.stamp,
        age: state.age,
        score: score,
        track: state.track,
        talents: state.pickedIds.slice(0, 3),
        inherited: state.inheritedTalentIds.slice(0, 2)
      });
      if (meta.lineage.length > 30) meta.lineage.length = 30;
    }
    meta.dust += dustEarned;
    if (score > meta.bestScore) meta.bestScore = score;
    saveMeta(meta);
    syncDynastyHud();

    if (SFX) SFX.playEndingFanfare(ending.tier);
    if (B.haptic) B.haptic('heavy');

    if (!isSpeedSkip) {
      // Sync 7-Game Bilibili Shared Pass (st_6a3z0ffvsthzn4br)
      if (B.syncSharedPass) {
        B.syncSharedPass(GAME_SLUG, score);
      }
      // Submit Leaderboard with rich scoreNote!
      if (state.lbReady) {
        var scoreNote = C.lang === 'en'
          ? ('Gen ' + curGenBefore + ' · ' + ending.stamp + ' (' + ending.tier + ')')
          : ('第' + curGenBefore + '代 · ' + ending.stamp + '(' + ending.tier + ')');
        B.submitScore(1, lbScore, scoreNote).then(function (r) {
          if (r && r.hidden) { state.lbReady = false; btnRank.classList.add('is-hidden'); }
          else if (r && r.ok) refreshHostSocialStatus();
        });
      }
    }

    openEndingModal();
  }

  function openEndingModal() {
    if (state.mode === 'duel') {
      if (state.duelTurn === 1 && state.duelP1Result) { openDuelHandoffModal(); return; }
      if (state.duelP1Result && state.duelP2Result) { openDuelResultModal(); return; }
    }
    if (!state.finalEnding) return;
    var ending = state.finalEnding;
    var score = state.finalScore;
    var beat = Math.min(99, Math.max(42, Math.round(40 + Math.min(59, (score / 24000) * 59))));

    elEndSeries.textContent = UI.endingSeries;
    elEndName.textContent = ending.name;
    elEndAge.textContent = UI.endingAge.replace('{age}', String(state.age));
    elEndStamp.textContent = ending.stamp;
    elEndStamp.classList.toggle('is-ssr', ending.tier === 'SSR');
    elEndScoreK.textContent = UI.endingScoreLabel;
    elEndScoreV.textContent = String(score).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    elEndTier.textContent = ending.tier;
    elEndBeat.textContent = UI.endingBeat.replace('{pct}', String(beat));
    elEndEpitaph.textContent = ending.epitaph;
    if (elEndDustBanner && DYN.ui.dustEarnedFmt) {
      elEndDustBanner.textContent = DYN.ui.dustEarnedFmt(
        state.lastDustEarned, meta.dust, state.lastDailyBonus, state.lastDailyChest, state.lastSpeedSkip
      );
      elEndDustBanner.classList.remove('is-hidden');
    }
    updateEndingChampionBar();

    elEndCurveTitle.textContent = UI.endingCurveTitle;
    elEndHiTitle.textContent = UI.endingHighlightsTitle;

    var maxInh = getMaxInheritSlots();
    btnReincarnate.textContent = C.lang === 'en'
      ? ('Reincarnate (Keep ' + maxInh + ')')
      : ('携' + maxInh + '神卡转世称霸');

    clearEl(elEndHiList);
    var chosenHi = collectTopHighlights(ending);
    for (var i = 0; i < chosenHi.length; i++) {
      var prefix = C.lang === 'en' ? ('Age ' + chosenHi[i].age + ': ') : (chosenHi[i].age + '岁：');
      elEndHiList.appendChild(mkEl('div', 'hi-row', prefix + chosenHi[i].text));
    }

    if (elPosterCardTitle && V42.posterCardTitle) elPosterCardTitle.textContent = V42.posterCardTitle;
    if (elPosterCardHint && V42.posterCardHint) elPosterCardHint.textContent = V42.posterCardHint;
    if (btnOpenPoster && V42.posterOpenBtn) btnOpenPoster.textContent = V42.posterOpenBtn;

    elShareBox.classList.add('is-hidden');
    btnShare.textContent = UI.btnShare;
    btnRank.classList.toggle('is-hidden', !state.lbReady);
    btnReward.classList.toggle('is-hidden', !state.rwReady);

    modalEnding.classList.remove('is-hidden');
    setTimeout(function () {
      drawTrajectoryCurve();
      renderSingleEndingPoster();
    }, 40);
  }

  function openPosterLightbox(dataUrl) {
    if (!modalPoster || !elPosterFullImg || !dataUrl) return;
    if (elPosterModalTitle && V42.posterModalTitle) elPosterModalTitle.textContent = V42.posterModalTitle;
    if (elPosterSaveHint && V42.posterSaveHint) elPosterSaveHint.textContent = V42.posterSaveHint;
    elPosterFullImg.src = dataUrl;
    modalPoster.classList.remove('is-hidden');
  }

  function openDuelHandoffModal() {
    if (!modalDuelHandoff || !state.duelP1Result) return;
    var p1 = state.duelP1Result;
    var code = formatDuelCode(state.duelDials);
    elHandoffTitle.textContent = DUEL.ui.handoffTitle;
    elHandoffSub.textContent = DUEL.ui.handoffSub
      .replace('{code}', code)
      .replace('{age}', String(p1.age))
      .replace('{tier}', p1.ending.tier)
      .replace('{score}', String(p1.score));
    elHandoffTip.textContent = DUEL.ui.handoffTip;
    btnHandoffStart.textContent = DUEL.ui.handoffBtn;
    btnHandoffAbort.textContent = DUEL.ui.handoffAbort;
    modalDuelHandoff.classList.remove('is-hidden');
  }

  function renderDuelCol(container, label, data, isWinner) {
    clearEl(container);
    container.className = 'duel-col' + (isWinner ? ' is-winner' : '');
    var head = mkEl('div', 'duel-col-head');
    head.appendChild(mkEl('span', 'duel-col-player', (isWinner ? '★ ' : '') + label));
    head.appendChild(mkEl('span', 'talent-badge is-' + (data.ending.tier === 'SSR' ? 'ssr' : (data.ending.tier === 'S' ? 'epic' : 'rare')), data.ending.tier));
    container.appendChild(head);
    container.appendChild(mkEl('div', 'duel-col-name', data.ending.name));
    container.appendChild(mkEl('div', 'duel-col-score', String(data.score).replace(/\B(?=(\d{3})+(?!\d))/g, ',')));
    container.appendChild(mkEl('div', 'duel-col-meta', (C.lang === 'en' ? ('Age ' + data.age) : (data.age + '岁')) + ' · ' + data.ending.stamp));
    container.appendChild(mkEl('div', 'duel-col-meta', data.trackLabel));
  }

  function openDuelResultModal() {
    if (!modalDuelResult || !state.duelP1Result || !state.duelP2Result) return;
    var p1 = state.duelP1Result;
    var p2 = state.duelP2Result;
    var code = formatDuelCode(state.duelDials);
    var verdict = DUEL.ui.buildVerdict ? DUEL.ui.buildVerdict(p1, p2) : '';

    elDuelResTitle.textContent = DUEL.ui.resultTitle;
    elDuelResCode.textContent = (C.lang === 'en' ? 'Fate Code: ' : '同命暗码：') + code;
    elDuelWinnerBar.textContent = p1.score > p2.score ? DUEL.ui.winP1 : (p2.score > p1.score ? DUEL.ui.winP2 : DUEL.ui.winTie);

    renderDuelCol(elDuelColP1, DUEL.ui.p1Label, p1, p1.score >= p2.score);
    renderDuelCol(elDuelColP2, DUEL.ui.p2Label, p2, p2.score >= p1.score);
    elDuelVerdictBox.textContent = verdict;

    modalDuelResult.classList.remove('is-hidden');
    if (POSTER && duelPosterCanvas) {
      setTimeout(function () {
        state.lastDuelPosterDataUrl = POSTER.renderDuelPoster(duelPosterCanvas, p1, p2, verdict, code, C.lang);
      }, 30);
    }
  }

  function buildShareText() {
    var e = state.finalEnding;
    var gotEnd = Object.keys(meta.endings).length;
    var genShown = state.finishedGen || getGenerationNum();
    if (C.lang === 'en') {
      return 'Defy Fate [Gen ' + genShown + ' · ' + e.tier + ' ' + e.stamp + '] Age ' + state.age + ' · Score ' + state.finalScore +
        ' · Unlocked "' + e.name + '" (' + gotEnd + '/' + C.ENDINGS.length + ' endings). "' + e.epitaph + '" Can you unlock all 4 secret tracks?';
    }
    return '《逆天改命：开局三抽定百年》第' + genShown + '代终局鉴证【' + e.tier + ' · ' + e.stamp + '】享年' + state.age + '岁 · 人生分' + state.finalScore +
      ' · 解锁「' + e.name + '」（已收集' + gotEnd + '/' + C.ENDINGS.length + '结局）！' + e.epitaph + ' 你能打出四大隐藏史诗支线吗？';
  }

  // ==================== 4-TAB DYNASTY CODEX (VAULT + LINEAGE WALL + ENDINGS + FATE CARDS) ====================
  function showCodexToast(msg) {
    if (!elCodexToast) return;
    elCodexToast.textContent = msg;
    elCodexToast.classList.remove('is-hidden');
  }

  function openCodex(initialTab) {
    stopAutoTimer();
    if (initialTab) state.codexTab = initialTab;
    if (elCodexToast) elCodexToast.classList.add('is-hidden');
    renderCodexModal();
    modalCodex.classList.remove('is-hidden');
  }

  function renderCodexModal() {
    var gotEnd = Object.keys(meta.endings).length;
    var gotTal = Object.keys(meta.talents).length;
    elCodexTitle.textContent = UI.codexTitle;
    if (elCodexSub) {
      elCodexSub.textContent = (DYN.ui.genFmt ? DYN.ui.genFmt(getGenerationNum(), getDynastyRankName()) : '') +
        ' · ' + (DYN.ui.dustFmt ? DYN.ui.dustFmt(meta.dust) : '') +
        ' · ' + gotEnd + '/' + C.ENDINGS.length + ' · ' + gotTal + '/' + C.TALENTS.length;
    }
    if (tabCodexDynasty && tabCodexDynasty.childNodes[0]) {
      tabCodexDynasty.childNodes[0].nodeValue = V42.tabDynastyShort || DYN.ui.tabDynasty || 'Vault';
    }
    if (tabCodexLineage) tabCodexLineage.textContent = V42.tabLineage || 'Lineage';
    tabCodexEndings.textContent = (V42.tabEndingsShort || 'Endings') + ' ' + gotEnd + '/' + C.ENDINGS.length;
    tabCodexTalents.textContent = (V42.tabTalentsShort || 'Fate Cards') + ' ' + gotTal + '/' + C.TALENTS.length;

    if (tabCodexDynasty) tabCodexDynasty.classList.toggle('is-active', state.codexTab === 'dynasty');
    if (tabCodexLineage) tabCodexLineage.classList.toggle('is-active', state.codexTab === 'lineage');
    tabCodexEndings.classList.toggle('is-active', state.codexTab === 'endings');
    tabCodexTalents.classList.toggle('is-active', state.codexTab === 'talents');
    syncDynastyHud();
    clearEl(elCodexList);

    if (state.codexTab === 'dynasty') {
      var todayNumC = getLocalDayNum();
      var doneTodayC = meta.lastDailyDayNum === todayNumC;
      var stC = getActiveDailyStreak();
      var dText = doneTodayC
        ? (DYN.ui.dailyHookDoneFmt ? DYN.ui.dailyHookDoneFmt(stC) : '')
        : (DYN.ui.dailyHookOpenFmt ? DYN.ui.dailyHookOpenFmt(stC) : '');
      if (dText) {
        elCodexList.appendChild(mkEl('div', 'daily-hook-bar' + (doneTodayC ? ' is-done' : ''), dText));
      }
      elCodexList.appendChild(mkEl('div', 'dynasty-sec-title', DYN.ui.heirloomHead || 'Ancestral Heirlooms'));
      for (var hi = 0; hi < DYN.HEIRLOOMS.length; hi++) {
        (function (h) {
          var lv = getHeirloomLv(h.id);
          var isMax = lv >= h.maxLv;
          var cost = h.baseCost + lv * h.stepCost;
          var canAff = !isMax && meta.dust >= cost;
          var row = mkEl('div', 'heirloom-row');
          var inf = mkEl('div', 'heirloom-info');
          inf.appendChild(mkEl('div', 'heirloom-name', h.name + ' Lv.' + lv + '/' + h.maxLv));
          inf.appendChild(mkEl('div', 'heirloom-desc', h.desc));
          var btn = mkEl('button', 'heirloom-btn' + (canAff ? ' is-ready' : ''), isMax ? DYN.ui.maxLabel : DYN.ui.upgradeFmt(cost));
          btn.type = 'button';
          btn.disabled = isMax || !canAff;
          btn.addEventListener('click', function () {
            if (isMax || meta.dust < cost) { showCodexToast(DYN.ui.lackDust); return; }
            if (SFX) { SFX.unlock(); SFX.playTalentPick('ssr'); }
            meta.dust -= cost;
            meta.heirlooms[h.id] = lv + 1;
            saveMeta(meta);
            syncDynastyHud();
            if (state.phase === 'setup') {
              if (!isFairMode()) {
                if (h.id === 'chronicle') state.pointsLeft += 1;
                if (h.id === 'compass') state.rerollsLeft += 1;
              }
              renderSetup();
            }
            renderCodexModal();
          });
          row.appendChild(inf); row.appendChild(btn);
          elCodexList.appendChild(row);
        })(DYN.HEIRLOOMS[hi]);
      }

      elCodexList.appendChild(mkEl('div', 'dynasty-sec-title', DYN.ui.bountyHead || 'Dynasty Bounties'));
      for (var bi = 0; bi < DYN.BOUNTIES.length; bi++) {
        (function (b) {
          var prog = Math.min(b.target, getBountyProgress(b));
          var claimed = !!meta.claimedBounties[b.id];
          var ready = !claimed && prog >= b.target;
          var row = mkEl('div', 'heirloom-row');
          var inf = mkEl('div', 'heirloom-info');
          inf.appendChild(mkEl('div', 'heirloom-name', b.name));
          inf.appendChild(mkEl('div', 'heirloom-desc', b.desc));
          inf.appendChild(mkEl('div', 'heirloom-prog', prog + ' / ' + b.target));
          var label = claimed
            ? DYN.ui.claimedLabel
            : (ready ? DYN.ui.claimFmt(b.dust) : (DYN.ui.claimLockedFmt ? DYN.ui.claimLockedFmt(b.dust) : ('+' + b.dust)));
          var btn = mkEl('button', 'heirloom-btn' + (ready ? ' is-ready' : (claimed ? ' is-done' : '')), label);
          btn.type = 'button';
          btn.disabled = !ready;
          if (ready) {
            btn.addEventListener('click', function () {
              if (SFX) { SFX.unlock(); SFX.playTalentPick('epic'); }
              meta.claimedBounties[b.id] = true;
              meta.dust += b.dust;
              saveMeta(meta);
              syncDynastyHud();
              renderCodexModal();
            });
          }
          row.appendChild(inf); row.appendChild(btn);
          elCodexList.appendChild(row);
        })(DYN.BOUNTIES[bi]);
      }
    } else if (state.codexTab === 'lineage') {
      if (V42.lineageSummaryFmt) {
        elCodexList.appendChild(mkEl('div', 'lineage-summary-bar', V42.lineageSummaryFmt(
          getGenerationNum(), getSecretTrackCount(), meta.bestScore
        )));
      }
      var lin = meta.lineage || [];
      if (!lin.length) {
        var emptyMsg = meta.runs > 0 && V42.lineageLegacyMigrate
          ? V42.lineageLegacyMigrate.replace('{gen}', String(getGenerationNum()))
          : (V42.lineageEmpty || 'No records yet.');
        elCodexList.appendChild(mkEl('div', 'codex-item-desc', emptyMsg));
      } else {
        var tree = mkEl('div', 'lineage-tree');
        tree.appendChild(mkEl('div', 'lineage-spine'));
        for (var li = 0; li < lin.length; li++) {
          var anc = lin[li];
          var node = mkEl('div', 'lineage-node' + (anc.tier === 'SSR' ? ' is-ssr' : ''));
          node.appendChild(mkEl('span', 'lineage-dot'));
          var ltop = mkEl('div', 'lineage-top');
          ltop.appendChild(mkEl('span', 'lineage-gen', (C.lang === 'en' ? ('Generation ' + anc.gen) : ('第 ' + anc.gen + ' 代先祖')) + ' · ' + anc.stamp));
          ltop.appendChild(mkEl('span', 'talent-badge is-' + (anc.tier === 'SSR' ? 'ssr' : (anc.tier === 'S' ? 'epic' : (anc.tier === 'A' ? 'rare' : 'common'))), anc.tier));
          node.appendChild(ltop);
          node.appendChild(mkEl('div', 'lineage-name', anc.endingName));
          var trLabel = UI.trackNames[anc.track] || UI.trackNames.none;
          node.appendChild(mkEl('div', 'lineage-meta',
            (C.lang === 'en' ? ('Age ' + anc.age) : ('享年 ' + anc.age + ' 岁')) +
            ' · ' + trLabel + ' · ' + String(anc.score).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (C.lang === 'en' ? ' pts' : ' 分')
          ));
          if (anc.inherited && anc.inherited.length > 0 && V42.lineageInheritFmt) {
            var iNames = [];
            for (var k = 0; k < anc.inherited.length; k++) {
              var foundT = findTalent(anc.inherited[k]);
              if (foundT) iNames.push(foundT.name);
            }
            if (iNames.length) node.appendChild(mkEl('div', 'lineage-inherit-link', V42.lineageInheritFmt(iNames.join(' + '))));
          }
          tree.appendChild(node);
        }
        elCodexList.appendChild(tree);
      }
    } else if (state.codexTab === 'endings') {
      for (var i = 0; i < C.ENDINGS.length; i++) {
        var e = C.ENDINGS[i];
        var unlocked = !!meta.endings[e.id];
        var card = mkEl('div', 'codex-item' + (unlocked ? '' : ' is-locked'));
        var top = mkEl('div', 'codex-item-top');
        var titleStr = unlocked ? e.name : ('??? · ' + e.stamp);
        if (e.seasonal && V42.seasonalBadgeEnd) titleStr = '[' + V42.seasonalBadgeEnd + '] ' + titleStr;
        top.appendChild(mkEl('span', 'codex-item-name', titleStr));
        top.appendChild(mkEl('span', 'talent-badge is-' + (e.tier === 'SSR' ? 'ssr' : (e.tier === 'S' ? 'epic' : (e.tier === 'A' ? 'rare' : 'common'))), e.tier));
        card.appendChild(top);
        card.appendChild(mkEl('div', 'codex-item-desc', unlocked ? e.epitaph : e.hint));
        elCodexList.appendChild(card);
      }
    } else {
      for (var j = 0; j < C.TALENTS.length; j++) {
        var t = C.TALENTS[j];
        var seen = !!meta.talents[t.id];
        var tcard = mkEl('div', 'codex-item' + (seen ? '' : ' is-locked'));
        var ttop = mkEl('div', 'codex-item-top');
        ttop.appendChild(mkEl('span', 'codex-item-name', seen ? t.name : '???'));
        ttop.appendChild(mkEl('span', 'talent-badge is-' + t.rarity, UI.rarityLabels[t.rarity]));
        tcard.appendChild(ttop);
        tcard.appendChild(mkEl('div', 'codex-item-desc', seen ? t.desc : UI.codexLocked));
        elCodexList.appendChild(tcard);
      }
    }
  }

  function renderInheritList() {
    var maxSlots = getMaxInheritSlots();
    elInheritTitle.textContent = maxSlots > 1 && DYN.ui.inheritMultiTitle
      ? DYN.ui.inheritMultiTitle(maxSlots)
      : UI.inheritTitle;
    btnInheritSkip.textContent = UI.inheritSkip;
    clearEl(elInheritList);

    for (var i = 0; i < state.pickedIds.length; i++) {
      (function (tid) {
        var t = findTalent(tid);
        if (!t) return;
        var sel = state.pendingInheritIds.indexOf(tid) >= 0;
        var b = mkEl('button', 'inherit-btn' + (sel ? ' is-selected' : ''));
        b.type = 'button';
        var top = mkEl('div', 'talent-top');
        top.appendChild(mkEl('span', 'talent-name', (sel ? '✓ ' : '') + t.name));
        top.appendChild(mkEl('span', 'talent-badge is-' + t.rarity, UI.rarityLabels[t.rarity]));
        b.appendChild(top);
        b.appendChild(mkEl('div', 'talent-desc', t.desc));
        b.addEventListener('click', function () {
          if (maxSlots === 1) {
            state.inheritedTalentIds = [tid];
            state.mode = 'free';
            if (SFX) SFX.playTalentPick(t.rarity);
            resetToSetup(true);
            return;
          }
          var idx = state.pendingInheritIds.indexOf(tid);
          if (idx >= 0) state.pendingInheritIds.splice(idx, 1);
          else {
            if (state.pendingInheritIds.length >= maxSlots) state.pendingInheritIds.shift();
            state.pendingInheritIds.push(tid);
          }
          if (SFX) SFX.playTalentPick(t.rarity);
          renderInheritList();
        });
        elInheritList.appendChild(b);
      })(state.pickedIds[i]);
    }

    if (maxSlots > 1) {
      var confirmBtn = mkEl('button', 'btn-primary-gold', DYN.ui.inheritConfirm || 'Confirm Reincarnation');
      confirmBtn.type = 'button';
      confirmBtn.style.marginTop = '6px';
      confirmBtn.disabled = state.pendingInheritIds.length === 0;
      confirmBtn.addEventListener('click', function () {
        state.inheritedTalentIds = state.pendingInheritIds.slice();
        state.mode = 'free';
        resetToSetup(true);
      });
      elInheritList.appendChild(confirmBtn);
    }
  }

  function openInheritModal() {
    modalEnding.classList.add('is-hidden');
    state.pendingInheritIds = [];
    renderInheritList();
    modalInherit.classList.remove('is-hidden');
  }

  function openRankModal() {
    stopAutoTimer();
    elRankTitle.textContent = UI.rankTitle;
    elRankMine.textContent = UI.rankMineLoading;
    clearEl(elRankList);
    modalRank.classList.remove('is-hidden');
    B.loadLeaderboard(1, 'week').then(function (res) {
      if (res && res.hidden) {
        state.lbReady = false;
        btnRank.classList.add('is-hidden');
        modalRank.classList.add('is-hidden');
        return;
      }
      if (!res || !res.ok) { elRankMine.textContent = UI.rankRetry; return; }
      var my = res.mine;
      if (my && my.status === 'EXACT' && my.rank > 0) {
        elRankMine.textContent = C.lang === 'en'
          ? ('My Rank: #' + my.rank + ' · ' + my.score)
          : ('我的名次：第 ' + my.rank + ' 名 · ' + my.score + ' 分');
      } else if (my && my.status === 'OVER_LIMIT') {
        elRankMine.textContent = C.lang === 'en'
          ? ('My Score: ' + my.score + ' (Outside Top 100)')
          : ('我的成绩：' + my.score + ' 分（未入前100名）');
      } else if (my && my.status === 'PENDING') {
        elRankMine.textContent = C.lang === 'en'
          ? ('Score submitted · Ranking updates shortly')
          : ('成绩已上报，名次统计中...');
      } else {
        elRankMine.textContent = UI.rankMineEmpty;
      }
      var list = res.list || [];
      if (!list.length) { elRankList.appendChild(mkEl('div', 'codex-item-desc', UI.rankEmpty)); return; }
      for (var i = 0; i < list.length; i++) {
        var row = mkEl('div', 'rank-row');
        row.appendChild(mkEl('span', 'rank-pos', '#' + (list[i].rank || (i + 1))));
        var nickStr = list[i].nickname || list[i].name || 'Player';
        if (list[i].scoreNote) nickStr += ' · ' + list[i].scoreNote;
        row.appendChild(mkEl('span', 'rank-nick', nickStr));
        row.appendChild(mkEl('span', 'rank-score', String(list[i].score || 0)));
        elRankList.appendChild(row);
      }
    });
  }

  // ==================== WIRE EVENTS & INIT ====================
  function bindStaticLabels() {
    elSeries.textContent = UI.series;
    if (btnCodex && btnCodex.childNodes[0]) btnCodex.childNodes[0].nodeValue = C.lang === 'en' ? 'Dynasty' : '封神族谱';
    btnModeDaily.textContent = UI.btnDaily;
    btnModeFree.textContent = C.lang === 'en' ? 'Defy & Reroll' : UI.btnFree;
    if (btnModeDuel && DUEL.ui.btnModeDuel) btnModeDuel.textContent = DUEL.ui.btnModeDuel;
    elStep1Title.textContent = UI.step1Title;
    btnAutoPick.textContent = UI.btnAutoPick;
    elStep2Title.textContent = UI.step2Title;
    btnRandStats.textContent = UI.btnRandStats;
    btnStartLife.textContent = UI.btnStartLife;
    btnNextYear.textContent = UI.btnNextYear;
    btnJumpChoice.textContent = UI.speedLabels.jump;
    btnOpenEnding.textContent = UI.btnViewEnding;
    btnReincarnate.textContent = UI.btnReincarnate;
    btnQuickRestart.textContent = UI.btnQuickRestart;
    btnCodexClose.textContent = UI.codexClose;
    btnRankClose.textContent = UI.rankClose;
  }

  btnModeDaily.addEventListener('click', function () {
    if (state.mode === 'daily') return;
    state.mode = 'daily';
    state.duelTurn = 1;
    state.duelP1Result = null;
    resetToSetup(false);
  });
  btnModeFree.addEventListener('click', function () {
    if (state.mode === 'free') return;
    state.mode = 'free';
    state.duelTurn = 1;
    state.duelP1Result = null;
    resetToSetup(true);
  });
  if (btnModeDuel) {
    btnModeDuel.addEventListener('click', function () {
      if (state.mode === 'duel') return;
      state.mode = 'duel';
      state.duelTurn = 1;
      state.duelP1Result = null;
      state.duelP2Result = null;
      resetToSetup(false);
    });
  }

  for (var di = 0; di < 4; di++) {
    (function (idx) {
      if (!duelDialBtns[idx]) return;
      duelDialBtns[idx].addEventListener('click', function () {
        if (state.mode !== 'duel' || state.duelTurn !== 1) return;
        if (SFX) { SFX.unlock(); SFX.playCardFlip(); }
        state.duelDials[idx] = (state.duelDials[idx] + 1) % DUEL.glyphs.length;
        state.rng = makeRng(computeDuelSeedInt(state.duelDials));
        drawTalentDraft();
      });
    })(di);
  }
  if (btnDuelRand) {
    btnDuelRand.addEventListener('click', function () {
      if (state.mode !== 'duel' || state.duelTurn !== 1) return;
      if (SFX) { SFX.unlock(); SFX.playCardFlip(); }
      randomizeDuelDials();
      state.rng = makeRng(computeDuelSeedInt(state.duelDials));
      drawTalentDraft();
    });
  }

  btnReroll.addEventListener('click', function () {
    if (state.rerollsLeft <= 0 || isFairMode()) return;
    state.rerollsLeft -= 1;
    state.usedReroll = true;
    if (SFX) SFX.playCardFlip();
    drawTalentDraft();
  });
  btnAutoPick.addEventListener('click', function () {
    if (SFX) SFX.unlock();
    var sorted = state.draftPool.slice().sort(function (a, b) {
      var rank = { ssr: 4, epic: 3, rare: 2, common: 1 };
      return (rank[b.rarity] || 0) - (rank[a.rarity] || 0);
    });
    state.pickedIds = state.inheritedTalentIds.slice();
    for (var i = 0; i < sorted.length && state.pickedIds.length < 3; i++) {
      if (state.pickedIds.indexOf(sorted[i].id) < 0) state.pickedIds.push(sorted[i].id);
    }
    if (SFX) SFX.playTalentPick('ssr');
    renderTalentGrid();
    syncStartButton();
  });
  btnRandStats.addEventListener('click', function () {
    if (SFX) SFX.playPointTick(true);
    randomizeAlloc();
    syncStartButton();
  });
  btnStartLife.addEventListener('click', startLife);

  btnSpeed.addEventListener('click', function () {
    if (state.speedMode === 'manual') state.speedMode = 'x1';
    else if (state.speedMode === 'x1') state.speedMode = 'x2';
    else state.speedMode = 'manual';
    syncSpeedButton();
    if (state.speedMode === 'manual') stopAutoTimer();
    else scheduleAutoNext();
  });
  btnNextYear.addEventListener('click', function () {
    if (state.phase !== 'playing') return;
    stopAutoTimer();
    stepOneYear(false);
  });
  btnJumpChoice.addEventListener('click', jumpToNextChoice);
  btnOpenEnding.addEventListener('click', openEndingModal);

  if (btnOpenPoster) {
    btnOpenPoster.addEventListener('click', function () {
      if (!state.lastPosterDataUrl) renderSingleEndingPoster();
      openPosterLightbox(state.lastPosterDataUrl);
    });
  }
  if (btnPosterClose) {
    btnPosterClose.addEventListener('click', function () {
      if (modalPoster) modalPoster.classList.add('is-hidden');
    });
  }

  if (btnHandoffStart) {
    btnHandoffStart.addEventListener('click', function () {
      if (modalDuelHandoff) modalDuelHandoff.classList.add('is-hidden');
      state.duelTurn = 2;
      resetToSetup(false);
    });
  }
  if (btnHandoffAbort) {
    btnHandoffAbort.addEventListener('click', function () {
      if (modalDuelHandoff) modalDuelHandoff.classList.add('is-hidden');
      state.mode = 'free';
      state.duelTurn = 1;
      state.duelP1Result = null;
      resetToSetup(false);
    });
  }
  if (btnDuelPoster) {
    btnDuelPoster.addEventListener('click', function () {
      openPosterLightbox(state.lastDuelPosterDataUrl);
    });
  }
  if (btnDuelRematch) {
    btnDuelRematch.addEventListener('click', function () {
      state.duelTurn = 1;
      state.duelP1Result = null;
      state.duelP2Result = null;
      resetToSetup(false);
    });
  }
  if (btnDuelNewSeed) {
    btnDuelNewSeed.addEventListener('click', function () {
      randomizeDuelDials();
      state.duelTurn = 1;
      state.duelP1Result = null;
      state.duelP2Result = null;
      resetToSetup(false);
    });
  }
  if (btnDuelClose) {
    btnDuelClose.addEventListener('click', function () {
      if (modalDuelResult) modalDuelResult.classList.add('is-hidden');
    });
  }

  btnShare.addEventListener('click', function () {
    var txt = buildShareText();
    if (state.nativeShareReady) {
      B.triggerNativeShare(txt).then(function (r) {
        if (!r || !r.ok) {
          elShareBox.value = txt; elShareBox.classList.remove('is-hidden');
          try { elShareBox.select(); } catch (e) {}
          btnShare.textContent = UI.btnCopied;
        }
      });
      return;
    }
    elShareBox.value = txt; elShareBox.classList.remove('is-hidden');
    try { elShareBox.select(); } catch (e) {}
    btnShare.textContent = UI.btnCopied;
  });

  btnRank.addEventListener('click', openRankModal);
  btnReward.addEventListener('click', function () {
    B.triggerReward().then(function (r) {
      if (r && r.ok) btnReward.textContent = C.lang === 'en' ? 'Thank You!' : '感谢赞赏';
    });
  });
  if (btnEndClose) btnEndClose.addEventListener('click', function () { modalEnding.classList.add('is-hidden'); });
  btnReincarnate.addEventListener('click', openInheritModal);
  btnQuickRestart.addEventListener('click', function () { resetToSetup(false); });
  btnInheritSkip.addEventListener('click', function () { resetToSetup(false); });

  btnCodex.addEventListener('click', function () { openCodex('dynasty'); });
  btnCodexClose.addEventListener('click', function () {
    modalCodex.classList.add('is-hidden');
    if (state.phase === 'playing' && state.speedMode !== 'manual' && !isOverlayOpen()) scheduleAutoNext();
  });
  if (tabCodexDynasty) tabCodexDynasty.addEventListener('click', function () { state.codexTab = 'dynasty'; renderCodexModal(); });
  if (tabCodexLineage) tabCodexLineage.addEventListener('click', function () { state.codexTab = 'lineage'; renderCodexModal(); });
  tabCodexEndings.addEventListener('click', function () { state.codexTab = 'endings'; renderCodexModal(); });
  tabCodexTalents.addEventListener('click', function () { state.codexTab = 'talents'; renderCodexModal(); });
  btnRankClose.addEventListener('click', function () {
    modalRank.classList.add('is-hidden');
    if (state.phase === 'playing' && state.speedMode !== 'manual' && !isOverlayOpen()) scheduleAutoNext();
  });

  btnMute.addEventListener('click', function () {
    if (!SFX) return;
    var next = !SFX.isMuted();
    SFX.setMuted(next);
    iconSndOn.classList.toggle('is-hidden', next);
    iconSndOff.classList.toggle('is-hidden', !next);
  });

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { stopAutoTimer(); stopFxLoop(); }
    else { startFxLoop(); if (state.phase === 'playing' && state.speedMode !== 'manual' && !isOverlayOpen()) scheduleAutoNext(); }
  });
  global.addEventListener('pagehide', function () { stopAutoTimer(); stopFxLoop(); });
  global.addEventListener('pageshow', function () {
    startFxLoop();
    if (state.phase === 'playing' && state.speedMode !== 'manual' && !isOverlayOpen()) scheduleAutoNext();
  });
  document.addEventListener('contextmenu', function (ev) {
    if (ev.target && (ev.target.tagName === 'TEXTAREA' || ev.target.tagName === 'IMG')) return;
    ev.preventDefault();
  });
  document.addEventListener('gesturestart', function (ev) { ev.preventDefault(); });
  global.addEventListener('resize', resizeFxCanvas);

  if (B.isLeaderboardReady) B.isLeaderboardReady().then(function (ok) { state.lbReady = !!ok; });
  if (B.isRewardReady) B.isRewardReady().then(function (ok) { state.rwReady = !!ok; if (ok && B.enableCloseRetention) B.enableCloseRetention(); });
  if (B.isNativeShareReady) B.isNativeShareReady().then(function (ok) { state.nativeShareReady = !!ok; });
  refreshHostSocialStatus();

  global.__LIFE_QA = {
    openChoiceDemo: function () {
      btnAutoPick.click(); startLife(); jumpToNextChoice();
    },
    openSeasonalDemo: function () {
      state.activeSeason = SEAS.getActive('nye27');
      state.mode = 'free';
      resetToSetup(false);
      btnAutoPick.click();
      startLife();
      var g = 0;
      while (state.phase !== 'ended' && g < 24) {
        g++;
        jumpToNextChoice();
        if (state.activeChoice && state.activeChoice.id === 'c_season_nye27') break;
        if (state.activeChoice) resolveChoice(state.activeChoice.options[0]);
      }
    },
    openSecretTrackDemo: function (talentId) {
      state.mode = 'free';
      resetToSetup(false);
      var t = findTalent(talentId);
      if (t) state.pickedIds = [t.id, C.TALENTS[0].id, C.TALENTS[1].id];
      startLife();
      var g = 0;
      while (state.phase !== 'ended' && g < 30) {
        g++;
        jumpToNextChoice();
        if (state.activeChoice && (state.activeChoice.id === 'c_secret_symphony' || state.activeChoice.id === 'c_secret_archaeo')) break;
        if (state.activeChoice) resolveChoice(state.activeChoice.options[0]);
      }
    },
    openEndingDemo: function () {
      btnAutoPick.click(); startLife();
      while (state.phase !== 'ended') {
        if (state.phase === 'choice' && state.activeChoice) resolveChoice(state.activeChoice.options[0]);
        else stepOneYear(true);
      }
    },
    openPosterDemo: function () {
      global.__LIFE_QA.openEndingDemo();
      renderSingleEndingPoster();
      openPosterLightbox(state.lastPosterDataUrl);
    },
    openDuelSetupDemo: function () {
      state.mode = 'duel';
      state.duelTurn = 1;
      resetToSetup(false);
    },
    openDuelResultDemo: function () {
      state.mode = 'duel';
      state.duelTurn = 1;
      resetToSetup(false);
      btnAutoPick.click(); startLife();
      while (state.phase !== 'ended') {
        if (state.phase === 'choice' && state.activeChoice) resolveChoice(state.activeChoice.options[0]);
        else stepOneYear(true);
      }
      if (modalDuelHandoff) modalDuelHandoff.classList.add('is-hidden');
      state.duelTurn = 2;
      resetToSetup(false);
      // P2 picks alternate strategy
      state.pickedIds = [state.draftPool[1].id, state.draftPool[3].id, state.draftPool[5].id];
      startLife();
      while (state.phase !== 'ended') {
        if (state.phase === 'choice' && state.activeChoice) {
          var opts = state.activeChoice.options;
          resolveChoice(opts[opts.length - 1]);
        } else stepOneYear(true);
      }
    },
    openCodexDemo: function (tabName) {
      meta.runs = Math.max(meta.runs, 4);
      meta.dust = Math.max(meta.dust, 260);
      meta.bestScore = Math.max(meta.bestScore, 16840);
      meta.secretTracks = { xianxia: true, symphony: true, archaeo: true };
      meta.endings.e_symphony_saint = true;
      meta.endings.e_sword_sovereign = true;
      meta.endings.e_relic_guardian = true;
      meta.endings.e_nye_keeper = true;
      meta.talents.symphony_ear = true;
      meta.talents.relic_compass = true;
      meta.heirlooms.chronicle = 2;
      meta.heirlooms.casket = 3;
      if (!meta.lineage || !meta.lineage.length) {
        meta.lineage = [
          { gen: 3, endingId: 'e_symphony_saint', endingName: C.lang === 'en' ? 'Golden Hall Virtuoso' : '金色大厅 · 世纪乐圣', tier: 'SSR', stamp: C.lang === 'en' ? 'VIRTUOSO' : '世纪乐圣', age: 88, score: 16840, track: 'symphony', talents: ['symphony_ear'], inherited: ['immortal_root'] },
          { gen: 2, endingId: 'e_sword_sovereign', endingName: C.lang === 'en' ? 'Eternal Sword Sovereign' : '万古剑尊 · 羽化飞升', tier: 'SSR', stamp: C.lang === 'en' ? 'ASCENDED' : '万古剑尊', age: 152, score: 15920, track: 'xianxia', talents: ['immortal_root'], inherited: ['relic_compass'] },
          { gen: 1, endingId: 'e_relic_guardian', endingName: C.lang === 'en' ? 'Guardian of Lost Worlds' : '失落文明守望者', tier: 'SSR', stamp: C.lang === 'en' ? 'GUARDIAN' : '文明守望', age: 92, score: 14210, track: 'archaeo', talents: ['relic_compass'], inherited: [] }
        ];
      }
      openCodex(tabName || 'lineage');
    },
    getCounts: function () {
      return {
        talents: C.TALENTS.length,
        choices: C.CHOICES.length,
        events: C.EVENTS.length,
        fillers: C.FILLER_POOL.length,
        endings: C.ENDINGS.length,
        heirlooms: DYN.HEIRLOOMS.length,
        bounties: DYN.BOUNTIES.length,
        season: state.activeSeason ? state.activeSeason.id : 'evergreen',
        dust: meta.dust,
        gen: getGenerationNum(),
        lineageLen: (meta.lineage || []).length,
        pointsLeft: state.pointsLeft,
        rerollsLeft: state.rerollsLeft,
        phase: state.phase,
        mode: state.mode
      };
    },
    _debug: {
      state: state,
      meta: meta,
      evaluateEnding: evaluateEnding,
      computeLifeScore: computeLifeScore,
      computeLeaderboardScore: computeLeaderboardScore,
      findChoiceForAge: findChoiceForAge,
      finishLife: finishLife,
      resetToSetup: resetToSetup,
      startLife: startLife,
      stepOneYear: stepOneYear,
      resolveChoice: resolveChoice,
      openCodex: openCodex
    }
  };

  bindStaticLabels();
  initFxParticles();
  resizeFxCanvas();
  startFxLoop();
  resetToSetup(false);

  var qa = getQueryParam('qa_state');
  if (qa === 'choice') global.__LIFE_QA.openChoiceDemo();
  else if (qa === 'seasonal') global.__LIFE_QA.openSeasonalDemo();
  else if (qa === 'symphony') global.__LIFE_QA.openSecretTrackDemo('symphony_ear');
  else if (qa === 'archaeo') global.__LIFE_QA.openSecretTrackDemo('relic_compass');
  else if (qa === 'ending') global.__LIFE_QA.openEndingDemo();
  else if (qa === 'poster') global.__LIFE_QA.openPosterDemo();
  else if (qa === 'duel_setup') global.__LIFE_QA.openDuelSetupDemo();
  else if (qa === 'duel_result') global.__LIFE_QA.openDuelResultDemo();
  else if (qa === 'lineage') global.__LIFE_QA.openCodexDemo('lineage');
  else if (qa === 'codex') global.__LIFE_QA.openCodexDemo('dynasty');
  else if (qa === 'codex_endings') global.__LIFE_QA.openCodexDemo('endings');
})(window);
