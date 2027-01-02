/* Viral Piano Rush v8.0 (L4) - Grand Tour Full-Band Edition (Pure ES5)
 * - 40 Harmonically Verified Songs x 3 Mastery Charts (Beat 1.0x / Turbo 1.25x / Ghost Pro Fade) = 120 Charts / 360 Stars!
 * - Full-Band Real-Time 8th-Note Accompaniment (Drums, Bass, Flowing Arpeggio, Velvet Pad, Hall Reverb, 5 Song Styles)
 * - True Polyphonic Key-Hold Sustain & Felt Damper + Mobile Hold Anti-Jitter Lock + 5 Concert Timbres & 4 Live Stages
 * - Endless Medley Marathon (3 Hearts, Escalating Tempo, Persistent Cross-Track Combo!), 20 Claimable Bounties & safeInt Save!
 */
(function (global) {
  'use strict';

  var LOC = global.PIANO_LOCALE;
  var KEYS = global.PIANO_KEYS;
  var SONGS = global.PIANO_SONGS;
  var STUDIO = global.PIANO_STUDIO || { TIMBRES: [], STAGES: [], CHARTS: [], BOUNTIES: [], RANKS: [] };
  var SFX = global.PIANO_SFX;
  var B = global.YumoBridge || global.XHS_BRIDGE || {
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
    checkAuthorFollow: function () { return Promise.resolve({ ok: false, hasBonus: false }); },
    syncSharedPass: function () { return Promise.resolve({ ok: false }); },
    setSharePosterProvider: function () {},
    postCommentWithImage: function () { return Promise.resolve({ ok: false }); },
    postChallengeNote: function () { return Promise.resolve({ ok: false }); },
    savePosterToAlbum: function () { return Promise.resolve({ ok: false }); },
    shareImagePoster: function () { return Promise.resolve({ ok: false }); },
    loadCloudState: function () { return Promise.resolve({ ok: false }); },
    saveCloudState: function () { return Promise.resolve({ ok: false }); },
    triggerReward: function () { return Promise.resolve({ ok: false }); },
    triggerNativeShare: function () { return Promise.resolve({ ok: false }); }
  };

  if (B.isFeedRail && B.isFeedRail()) {
    document.body.className = (document.body.className ? document.body.className + ' ' : '') + 'feed-rail-safe';
  }

  var MAX_PARTICLES = 68;
  var MAX_RIPPLES = 18;
  var PERFECT_WINDOW_SEC = 0.095;
  var GREAT_WINDOW_SEC = 0.175;
  var GOOD_WINDOW_SEC = 0.26;
  var HOLD_MIN_BEATS = 1.25;
  var RELEASE_GRACE_SEC = 0.21;
  var STORAGE_KEY = 'yumo_piano_studio_v7_' + (LOC && LOC.lang === 'en' ? 'en' : 'cn');
  var LEGACY_KEY = 'yumo_viral_piano_best';
  var MAX_STARS_TOTAL = SONGS.length * 3 * 3; // 40 * 3 charts * 3 stars = 360

  // 4 Studio Concert Hall Stage Backdrops (local preloaded assets only)
  var stageImgs = {};
  var stageImgReady = {};
  (function preloadStages() {
    var list = STUDIO.STAGES && STUDIO.STAGES.length ? STUDIO.STAGES : [{ id: 'vienna', img: './piano-stage.webp' }];
    for (var i = 0; i < list.length; i++) {
      (function (stObj) {
        var im = new Image();
        im.onload = function () { stageImgReady[stObj.id] = true; };
        im.src = stObj.img || './piano-stage.webp';
        stageImgs[stObj.id] = im;
      })(list[i]);
    }
  })();

  var canvas = document.getElementById('piano-canvas');
  var ctx = canvas.getContext('2d');
  var stageFrame = document.getElementById('stage-frame');

  // UI DOM refs
  var uiSongName = document.getElementById('ui-song-name');
  var btnDaily = document.getElementById('btn-daily');
  var uiAcc = document.getElementById('ui-acc');
  var uiLoopToast = document.getElementById('ui-loop-toast');
  var uiReady = document.getElementById('ui-ready');
  var uiRankPill = document.getElementById('ui-rank-pill');
  var uiCoinPill = document.getElementById('ui-coin-pill');
  var uiReadyTag = document.getElementById('ui-ready-tag');
  var uiReadyTitle = document.getElementById('ui-ready-title');
  var uiReadyVibe = document.getElementById('ui-ready-vibe');
  var uiDailyHook = document.getElementById('ui-daily-hook');
  var uiChampionBar = document.getElementById('ui-champion-bar');

  var btnSongPill = document.getElementById('btn-song-pill');
  var btnMute = document.getElementById('btn-mute');
  var iconSoundOn = document.getElementById('icon-sound-on');
  var iconSoundOff = document.getElementById('icon-sound-off');
  var btnShuffle = document.getElementById('btn-shuffle');
  var btnSongbook = document.getElementById('btn-songbook');
  var dotSongbook = document.getElementById('dot-songbook');
  var btnGuide = document.getElementById('btn-guide');
  var btnLoop = document.getElementById('btn-loop');
  var btnMode = document.getElementById('btn-mode');
  var btnSpeed = document.getElementById('btn-speed');
  var btnTimbre = document.getElementById('btn-timbre');
  var btnStart = document.getElementById('btn-start');
  var btnPreview = document.getElementById('btn-preview');
  var btnMedley = document.getElementById('btn-medley');
  var btnReadyShuffle = document.getElementById('btn-ready-shuffle');

  var modalSongbook = document.getElementById('modal-songbook');
  var sbTitle = document.getElementById('sb-title');
  var sbSub = document.getElementById('sb-sub');
  var sbToast = document.getElementById('sb-toast');
  var sbProgress = document.getElementById('sb-progress');
  var sbChartRow = document.getElementById('sb-chart-row');
  var btnSbClose = document.getElementById('btn-sb-close');
  var tabSbSongs = document.getElementById('tab-sb-songs');
  var tabSbStudio = document.getElementById('tab-sb-studio');
  var tabSbBounties = document.getElementById('tab-sb-bounties');
  var dotTabBounties = document.getElementById('dot-tab-bounties');
  var sbCats = document.getElementById('sb-cats');
  var sbList = document.getElementById('sb-list');

  var modalResult = document.getElementById('modal-result');
  var rcSeries = document.getElementById('rc-series');
  var rcTitle = document.getElementById('rc-title');
  var rcSub = document.getElementById('rc-sub');
  var rcStamp = document.getElementById('rc-stamp');
  var rcSong = document.getElementById('rc-song');
  var rcRank = document.getElementById('rc-rank');
  var rcBeat = document.getElementById('rc-beat');
  var rcChampionGap = document.getElementById('rc-champion-gap');
  var rcCoinsBanner = document.getElementById('rc-coins-banner');
  var rcBreakdown = document.getElementById('rc-breakdown');
  var rcKAcc = document.getElementById('rc-k-acc');
  var rcVAcc = document.getElementById('rc-v-acc');
  var rcKPerf = document.getElementById('rc-k-perf');
  var rcVPerf = document.getElementById('rc-v-perf');
  var rcKCombo = document.getElementById('rc-k-combo');
  var rcVCombo = document.getElementById('rc-v-combo');
  var rcKMode = document.getElementById('rc-k-mode');
  var rcVMode = document.getElementById('rc-v-mode');
  var rcVerdict = document.getElementById('rc-verdict');
  var rcDare = document.getElementById('rc-dare');
  var shareTextBox = document.getElementById('share-text-box');
  var btnRcShare = document.getElementById('btn-rc-share');
  var btnRcSave = document.getElementById('btn-rc-save');
  var btnRcRank = document.getElementById('btn-rc-rank');
  var btnRcReward = document.getElementById('btn-rc-reward');
  var rcXhsRow = document.getElementById('rc-xhs-row');
  var btnRcComment = document.getElementById('btn-rc-comment');
  var btnRcNote = document.getElementById('btn-rc-note');
  var rcFollowTip = document.getElementById('rc-follow-tip');
  var btnRcReplay = document.getElementById('btn-rc-replay');
  var btnRcStudio = document.getElementById('btn-rc-studio');
  var dotRcStudio = document.getElementById('dot-rc-studio');
  var btnRcRandom = document.getElementById('btn-rc-random');

  var modalRank = document.getElementById('modal-rank');
  var rankTitle = document.getElementById('rank-title');
  var btnRankClose = document.getElementById('btn-rank-close');
  var rankMine = document.getElementById('rank-mine');
  var rankList = document.getElementById('rank-list');

  // Online 1v1 Duel & Zero-Code Track Duel DOM refs (pure button controls)
  var btnDuelEntry = document.getElementById('btn-duel');
  var uiDuelHud = document.getElementById('ui-duel-hud');
  var duelMeName = document.getElementById('duel-me-name');
  var duelMeStat = document.getElementById('duel-me-stat');
  var duelDelta = document.getElementById('duel-delta');
  var duelBarMe = document.getElementById('duel-bar-me');
  var duelBarOp = document.getElementById('duel-bar-op');
  var duelOpName = document.getElementById('duel-op-name');
  var duelOpStat = document.getElementById('duel-op-stat');
  var duelEmotePop = document.getElementById('duel-emote-pop');
  var rcDuelBox = document.getElementById('rc-duel-box');
  var rcCodeBox = document.getElementById('rc-code-box');
  var rcDuelActions = document.getElementById('rc-duel-actions');
  var btnRcRematch = document.getElementById('btn-rc-rematch');

  var modalDuel = document.getElementById('modal-duel');
  var duelModalSub = document.getElementById('duel-modal-sub');
  var duelTabs = document.getElementById('duel-tabs');
  var btnDuelClose = document.getElementById('btn-duel-close');
  var tabDuelLive = document.getElementById('tab-duel-live');
  var tabDuelCode = document.getElementById('tab-duel-code');
  var panelDuelLive = document.getElementById('panel-duel-live');
  var panelDuelCode = document.getElementById('panel-duel-code');
  var duelStatus = document.getElementById('duel-status');
  var duelEntryRow = document.getElementById('duel-entry-row');
  var duelMatchingRow = document.getElementById('duel-matching-row');
  var btnDuelCancelMatch = document.getElementById('btn-duel-cancel-match');
  var btnDuelQuick = document.getElementById('btn-duel-quick');
  var btnDuelCreate = document.getElementById('btn-duel-create');
  var btnDuelJoinMode = document.getElementById('btn-duel-join-mode');
  var duelRoomBox = document.getElementById('duel-room-box');
  var duelRoomCodeEl = document.getElementById('duel-room-code');
  var duelPlayersEl = document.getElementById('duel-players');
  var duelInviteText = document.getElementById('duel-invite-text');
  var duelHostPicker = document.getElementById('duel-host-picker');
  var btnDuelSongPrev = document.getElementById('btn-duel-song-prev');
  var btnDuelSongNext = document.getElementById('btn-duel-song-next');
  var duelSongLabel = document.getElementById('duel-song-label');
  var btnDuelSpeed = document.getElementById('btn-duel-speed');
  var btnDuelGo = document.getElementById('btn-duel-go');
  var btnDuelInviteShare = document.getElementById('btn-duel-invite-share');
  var btnDuelLeave = document.getElementById('btn-duel-leave');
  var duelRoomPadWrap = document.getElementById('duel-room-pad-wrap');
  var duelRoomSlots = document.getElementById('duel-room-slots');
  var duelRoomKeypad = document.getElementById('duel-room-keypad');
  var btnRoomBksp = document.getElementById('btn-room-bksp');
  var btnRoomClear = document.getElementById('btn-room-clear');
  var btnRoomConfirm = document.getElementById('btn-room-confirm');
  var duelMyCodeBox = document.getElementById('duel-my-code-box');
  var btnTrackDaily = document.getElementById('btn-track-daily');
  var btnTrackPrev = document.getElementById('btn-track-prev');
  var duelTrackLabel = document.getElementById('duel-track-label');
  var btnTrackNext = document.getElementById('btn-track-next');
  var btnTrackSpeed = document.getElementById('btn-track-speed');
  var duelCodePreview = document.getElementById('duel-code-preview');
  var btnCodeGo = document.getElementById('btn-code-go');

  var BASE32_KEYS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  var duel = {
    mode: 'none', // none | online | bot | track
    roomCode: '',
    isHost: false,
    inRoom: false,
    searching: false,
    opJoined: false,
    opName: '',
    opScore: 0,
    opAcc: 100,
    opCombo: 0,
    opDone: false,
    opRank: 'S',
    opPerfect: 0,
    myDone: false,
    myScore: 0,
    myAcc: 100,
    myCombo: 0,
    myRank: 'S',
    myPerfect: 0,
    pickSongIdx: 0,
    pickSpeedIdx: 1,
    trackSongIdx: 0,
    trackSpeedIdx: 1,
    trackTarget: null,
    inviteText: '',
    roomInput: '',
    lastSyncMs: 0,
    botTargetAcc: 93.5,
    botPeakScore: 1120,
    botSeed: 7,
    botMatchTimer: null,
    waitTimer: null,
    emoteTimer: null
  };

  // 4 speed/chart profiles: 0.75x warm-up, 1.0x standard, 1.25x turbo, 1.15x Ghost Pro fade!
  var SPEED_MODES = [
    { id: 'slow',   speed: 0.75, ghost: false, label: '0.75x' },
    { id: 'normal', speed: 1.0,  ghost: false, label: '1.0x' },
    { id: 'turbo',  speed: 1.25, ghost: false, label: '1.25x' },
    { id: 'ghost',  speed: 1.15, ghost: true,  label: LOC.modeGhost || 'Ghost' }
  ];

  var whiteKeys = [];
  var blackKeys = [];
  var keyByMidi = {};
  var keyByKb = {};

  for (var ki = 0; ki < KEYS.length; ki++) {
    var kd = KEYS[ki];
    keyByMidi[kd.midi] = kd;
    keyByKb[kd.kb.toLowerCase()] = kd.midi;
    if (kd.sharp) blackKeys.push(kd);
    else whiteKeys.push(kd);
  }

  function isCN() { return LOC && LOC.lang === 'cn'; }
  function songTitle(s) { return isCN() ? s.title_cn : s.title_en; }
  function songTag(s) { return isCN() ? s.tag_cn : s.tag_en; }
  function songVibe(s) { return isCN() ? s.vibe_cn : s.vibe_en; }
  function locName(obj) { return isCN() ? obj.name_cn : obj.name_en; }
  function locDesc(obj) { return isCN() ? obj.desc_cn : obj.desc_en; }

  function clearEl(el) {
    while (el && el.firstChild) el.removeChild(el.firstChild);
  }

  function mkEl(tag, cls, txt) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt !== undefined && txt !== null) n.textContent = String(txt);
    return n;
  }

  function safeInt(val, defVal, minV, maxV) {
    var n = Number(val);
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
      if (Object.prototype.hasOwnProperty.call(obj, k) && obj[k] === true) {
        if (!allowMap || allowMap[k]) out[k] = true;
      }
    }
    return out;
  }

  function getLocalDayNum() {
    return Math.floor((Date.now() + 8 * 3600 * 1000) / 86400000);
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

  if (getQueryParam('video_mode') === '1') {
    document.body.className = (document.body.className ? document.body.className + ' ' : '') + 'video-mode';
  }

  // ==================== PERSISTENT STUDIO META SAVE (STRICT SAFEINT) ====================
  function defaultMeta() {
    return {
      coins: 60,
      unlockedTimbres: { grand: true, musicbox: true, synth: true },
      unlockedStages: { vienna: true },
      equippedTimbre: 'grand',
      equippedStage: 'vienna',
      charts: {},       // "songId:chartId" -> { stars: 1..3, rank: 'S+', acc: 98.4 }
      clearedSongs: {}, // songId -> true
      spSongs: {},      // songId -> true
      ghostSongs: {},   // songId -> true
      claimedBounties: {},
      bestCombo: 0,
      bestMarathon: 0,
      dailyWins: 0,
      dailyStreak: 0,
      bestDailyStreak: 0,
      lastDailyDayNum: 0
    };
  }

  function rankOrderValue(r) {
    if (r === 'S+') return 4;
    if (r === 'S') return 3;
    if (r === 'A') return 2;
    if (r === 'B') return 1;
    return 0;
  }

  function loadMeta() {
    var def = defaultMeta();
    var validSids = {};
    for (var vi = 0; vi < SONGS.length; vi++) validSids[SONGS[vi].id] = true;
    var validTimbres = {};
    for (var vt = 0; vt < STUDIO.TIMBRES.length; vt++) validTimbres[STUDIO.TIMBRES[vt].id] = true;
    var validStages = {};
    for (var vs = 0; vs < STUDIO.STAGES.length; vs++) validStages[STUDIO.STAGES[vs].id] = true;
    var validBounties = {};
    for (var vb = 0; vb < STUDIO.BOUNTIES.length; vb++) validBounties[STUDIO.BOUNTIES[vb].id] = true;
    try {
      var raw = global.localStorage && global.localStorage.getItem(STORAGE_KEY);
      if (!raw && global.localStorage) {
        var oldRaw = global.localStorage.getItem(LEGACY_KEY);
        if (oldRaw) {
          var om = JSON.parse(oldRaw);
          if (om && typeof om === 'object' && !Array.isArray(om)) {
            for (var sid in om) {
              if (!Object.prototype.hasOwnProperty.call(om, sid) || !validSids[sid]) continue;
              var entry = om[sid];
              if (!entry || typeof entry !== 'object' || Array.isArray(entry)) continue;
              var rk = String(entry.rank || 'B');
              if (rk !== 'S+' && rk !== 'S' && rk !== 'A' && rk !== 'B') continue;
              var ac = Number(entry.acc || 0);
              if (!isFinite(ac)) ac = 0;
              var st = rk === 'S+' ? 3 : (rk === 'S' ? 2 : 1);
              def.charts[sid + ':normal'] = { stars: st, rank: rk, acc: Math.max(0, Math.min(100, Math.round(ac * 10) / 10)) };
              def.clearedSongs[sid] = true;
              if (rk === 'S+') def.spSongs[sid] = true;
              def.coins += 30;
            }
          }
        }
        return def;
      }
      if (!raw) return def;
      var p = JSON.parse(raw);
      if (!p || typeof p !== 'object' || Array.isArray(p)) return def;
      def.coins = safeInt(p.coins, 60, 0, 9999999);
      def.unlockedTimbres = sanitizeBoolMap(p.unlockedTimbres, validTimbres);
      def.unlockedTimbres.grand = true;
      def.unlockedTimbres.musicbox = true;
      def.unlockedTimbres.synth = true;
      def.unlockedStages = sanitizeBoolMap(p.unlockedStages, validStages);
      def.unlockedStages.vienna = true;
      def.equippedTimbre = (typeof p.equippedTimbre === 'string' && validTimbres[p.equippedTimbre] && def.unlockedTimbres[p.equippedTimbre]) ? p.equippedTimbre : 'grand';
      def.equippedStage = (typeof p.equippedStage === 'string' && validStages[p.equippedStage] && def.unlockedStages[p.equippedStage]) ? p.equippedStage : 'vienna';
      def.clearedSongs = sanitizeBoolMap(p.clearedSongs, validSids);
      def.spSongs = sanitizeBoolMap(p.spSongs, validSids);
      def.ghostSongs = sanitizeBoolMap(p.ghostSongs, validSids);
      def.claimedBounties = sanitizeBoolMap(p.claimedBounties, validBounties);
      def.bestCombo = safeInt(p.bestCombo, 0, 0, 99999);
      def.bestMarathon = safeInt(p.bestMarathon, 0, 0, 9999);
      def.dailyWins = safeInt(p.dailyWins, 0, 0, 99999);
      def.dailyStreak = safeInt(p.dailyStreak, 0, 0, 9999);
      def.bestDailyStreak = Math.max(def.dailyStreak, safeInt(p.bestDailyStreak, 0, 0, 9999));
      def.lastDailyDayNum = safeInt(p.lastDailyDayNum, 0, 0, 999999);
      if (p.charts && typeof p.charts === 'object' && !Array.isArray(p.charts)) {
        for (var ck in p.charts) {
          if (!Object.prototype.hasOwnProperty.call(p.charts, ck)) continue;
          var partsCk = ck.split(':');
          if (partsCk.length !== 2 || !validSids[partsCk[0]] || (partsCk[1] !== 'normal' && partsCk[1] !== 'turbo' && partsCk[1] !== 'ghost')) continue;
          var ce = p.charts[ck];
          if (!ce || typeof ce !== 'object' || Array.isArray(ce)) continue;
          if (typeof ce.stars !== 'number' || !isFinite(ce.stars) || ce.stars < 1 || ce.stars > 3) continue;
          var cst = Math.floor(ce.stars);
          var cac = Number(ce.acc);
          if (!isFinite(cac)) cac = 0;
          if (ce.rank !== 'S+' && ce.rank !== 'S' && ce.rank !== 'A' && ce.rank !== 'B') continue;
          def.charts[ck] = { stars: cst, rank: ce.rank, acc: Math.max(0, Math.min(100, Math.round(cac * 10) / 10)) };
        }
      }
    } catch (e) {}
    return def;
  }

  var cloudInitialLoaded = false;
  setTimeout(function () { cloudInitialLoaded = true; }, 2000);

  function saveMeta() {
    try {
      if (global.localStorage) global.localStorage.setItem(STORAGE_KEY, JSON.stringify(meta));
    } catch (e) {}
    if (cloudInitialLoaded && B && typeof B.saveCloudState === 'function') {
      try {
        B.saveCloudState('piano_studio', 'main', {
          coins: meta.coins,
          unlockedTimbres: meta.unlockedTimbres,
          unlockedStages: meta.unlockedStages,
          equippedTimbre: meta.equippedTimbre,
          equippedStage: meta.equippedStage,
          charts: meta.charts,
          clearedSongs: meta.clearedSongs,
          spSongs: meta.spSongs,
          ghostSongs: meta.ghostSongs,
          claimedBounties: meta.claimedBounties,
          bestCombo: meta.bestCombo,
          bestMarathon: meta.bestMarathon,
          dailyWins: meta.dailyWins,
          dailyStreak: meta.dailyStreak,
          bestDailyStreak: meta.bestDailyStreak,
          lastDailyDayNum: meta.lastDailyDayNum
        });
      } catch (e2) {}
    }
  }

  function mergeCloudMeta(remote) {
    if (!remote || typeof remote !== 'object' || Array.isArray(remote)) return false;
    var changed = false;
    var validSids = {};
    for (var vi = 0; vi < SONGS.length; vi++) validSids[SONGS[vi].id] = true;
    var validTimbres = {};
    for (var vt = 0; vt < STUDIO.TIMBRES.length; vt++) validTimbres[STUDIO.TIMBRES[vt].id] = true;
    var validStages = {};
    for (var vs = 0; vs < STUDIO.STAGES.length; vs++) validStages[STUDIO.STAGES[vs].id] = true;
    var validBounties = {};
    for (var vb = 0; vb < STUDIO.BOUNTIES.length; vb++) validBounties[STUDIO.BOUNTIES[vb].id] = true;

    var rCoins = safeInt(remote.coins, 0, 0, 9999999);
    if (rCoins > meta.coins) { meta.coins = rCoins; changed = true; }
    var rCombo = safeInt(remote.bestCombo, 0, 0, 99999);
    if (rCombo > meta.bestCombo) { meta.bestCombo = rCombo; changed = true; }
    var rMar = safeInt(remote.bestMarathon, 0, 0, 9999);
    if (rMar > meta.bestMarathon) { meta.bestMarathon = rMar; changed = true; }
    var rDW = safeInt(remote.dailyWins, 0, 0, 99999);
    if (rDW > meta.dailyWins) { meta.dailyWins = rDW; changed = true; }
    var rDay = safeInt(remote.lastDailyDayNum, 0, 0, 999999);
    var rSt = safeInt(remote.dailyStreak, 0, 0, 9999);
    if (rDay > meta.lastDailyDayNum || (rDay === meta.lastDailyDayNum && rSt > meta.dailyStreak)) {
      meta.lastDailyDayNum = rDay;
      meta.dailyStreak = rSt;
      changed = true;
    }
    var rBestSt = safeInt(remote.bestDailyStreak, 0, 0, 9999);
    if (rBestSt > (meta.bestDailyStreak || 0)) { meta.bestDailyStreak = rBestSt; changed = true; }

    var mergeMap = function (src, dst, allow) {
      if (!src || typeof src !== 'object') return;
      for (var k in src) {
        if (Object.prototype.hasOwnProperty.call(src, k) && src[k] && allow[k] && !dst[k]) {
          dst[k] = true;
          changed = true;
        }
      }
    };
    mergeMap(remote.unlockedTimbres, meta.unlockedTimbres, validTimbres);
    mergeMap(remote.unlockedStages, meta.unlockedStages, validStages);
    mergeMap(remote.clearedSongs, meta.clearedSongs, validSids);
    mergeMap(remote.spSongs, meta.spSongs, validSids);
    mergeMap(remote.ghostSongs, meta.ghostSongs, validSids);
    mergeMap(remote.claimedBounties, meta.claimedBounties, validBounties);

    if (remote.charts && typeof remote.charts === 'object' && !Array.isArray(remote.charts)) {
      for (var ck in remote.charts) {
        if (!Object.prototype.hasOwnProperty.call(remote.charts, ck)) continue;
        var parts = ck.split(':');
        if (parts.length !== 2 || !validSids[parts[0]] || (parts[1] !== 'normal' && parts[1] !== 'turbo' && parts[1] !== 'ghost')) continue;
        var ce = remote.charts[ck];
        if (!ce || typeof ce !== 'object') continue;
        var cst = safeInt(ce.stars, 0, 0, 3);
        var cac = Number(ce.acc || 0);
        if (!isFinite(cac)) cac = 0;
        if (cst < 1 || (ce.rank !== 'S+' && ce.rank !== 'S' && ce.rank !== 'A' && ce.rank !== 'B')) continue;
        var cur = meta.charts[ck];
        if (!cur || cst > cur.stars || rankOrderValue(ce.rank) > rankOrderValue(cur.rank) || cac > cur.acc) {
          meta.charts[ck] = {
            stars: cur ? Math.max(cur.stars, cst) : cst,
            rank: (cur && rankOrderValue(cur.rank) > rankOrderValue(ce.rank)) ? cur.rank : ce.rank,
            acc: Math.max(cur ? cur.acc : 0, Math.min(100, Math.round(cac * 10) / 10))
          };
          changed = true;
        }
      }
    }
    if (changed) {
      try { if (global.localStorage) global.localStorage.setItem(STORAGE_KEY, JSON.stringify(meta)); } catch (e3) {}
    }
    return changed;
  }

  var meta = loadMeta();

  function getTotalStars() {
    var sum = 0;
    for (var k in meta.charts) {
      if (Object.prototype.hasOwnProperty.call(meta.charts, k)) {
        sum += safeInt(meta.charts[k].stars, 0, 0, 3);
      }
    }
    return sum;
  }

  function getChartRecord(songId, chartId) {
    return meta.charts[songId + ':' + chartId] || null;
  }

  function getVirtuosoRankName() {
    var st = getTotalStars();
    var ranks = STUDIO.RANKS || [{ minStars: 0, name_cn: '琴房新秀', name_en: 'Studio Rookie' }];
    var out = ranks[0];
    for (var i = 0; i < ranks.length; i++) {
      if (st >= ranks[i].minStars) out = ranks[i];
    }
    return locName(out);
  }

  function getUnlockedPremiumGearCount() {
    var cnt = 0;
    for (var i = 0; i < STUDIO.TIMBRES.length; i++) {
      if (STUDIO.TIMBRES[i].cost > 0 && meta.unlockedTimbres[STUDIO.TIMBRES[i].id]) cnt += 1;
    }
    for (var j = 0; j < STUDIO.STAGES.length; j++) {
      if (STUDIO.STAGES[j].cost > 0 && meta.unlockedStages[STUDIO.STAGES[j].id]) cnt += 1;
    }
    return cnt;
  }

  function getActiveDailyStreak() {
    var today = getLocalDayNum();
    return (meta.lastDailyDayNum === today || meta.lastDailyDayNum === today - 1) ? meta.dailyStreak : 0;
  }

  function getBountyProgress(b) {
    var st = b.stat;
    if (st === 'songsCleared') return Object.keys(meta.clearedSongs).length;
    if (st === 'spSongs') return Object.keys(meta.spSongs).length;
    if (st === 'totalStars') return getTotalStars();
    if (st === 'ghostClears') return Object.keys(meta.ghostSongs).length;
    if (st === 'bestMarathon') return meta.bestMarathon;
    if (st === 'dailyWins') return meta.dailyWins;
    if (st === 'dailyStreak') return Math.max(meta.bestDailyStreak || 0, meta.dailyStreak || 0);
    if (st === 'bestCombo') return meta.bestCombo;
    if (st === 'unlockedGear') return getUnlockedPremiumGearCount();
    return 0;
  }

  function countClaimableBounties() {
    var n = 0;
    for (var i = 0; i < STUDIO.BOUNTIES.length; i++) {
      var b = STUDIO.BOUNTIES[i];
      if (!meta.claimedBounties[b.id] && getBountyProgress(b) >= b.target) n += 1;
    }
    return n;
  }

  function hasAffordableGear() {
    for (var i = 0; i < STUDIO.TIMBRES.length; i++) {
      var t = STUDIO.TIMBRES[i];
      if (t.cost > 0 && !meta.unlockedTimbres[t.id] && meta.coins >= t.cost) return true;
    }
    for (var j = 0; j < STUDIO.STAGES.length; j++) {
      var s = STUDIO.STAGES[j];
      if (s.cost > 0 && !meta.unlockedStages[s.id] && meta.coins >= s.cost) return true;
    }
    return false;
  }

  function getStageTheme() {
    var list = STUDIO.STAGES || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === meta.equippedStage) return list[i];
    }
    return list[0] || {
      id: 'vienna', bgA: '#0c0e20', bgB: '#1c1836', scrim: 'rgba(10, 12, 26, 0.38)',
      rail: '#fde047', beamW: 'rgba(250, 208, 102, 0.44)', beamB: 'rgba(125, 211, 252, 0.44)', noteCol: '#f59e0b'
    };
  }

  function getUnlockedTimbreIds() {
    var out = [];
    for (var i = 0; i < STUDIO.TIMBRES.length; i++) {
      var tid = STUDIO.TIMBRES[i].id;
      if (meta.unlockedTimbres[tid] || (state.supporterAura && tid === 'guzheng')) out.push(tid);
    }
    return out.length ? out : ['grand'];
  }

  // Daily Pick rotation across ALL 40 tracks (pinned to Track #0 on launch day 2026-12-26!)
  function getDailySongIdx() {
    var dayNum = getLocalDayNum();
    var offset = (dayNum - 20813) * 7;
    return ((offset % SONGS.length) + SONGS.length) % SONGS.length;
  }

  function resolveSongStyle(song) {
    if (!song) return 'pop';
    if (song.style) return song.style;
    var id = song.id || '';
    if (/bafang|dazhan|midu|kemu3|shexiang|luoshengmen|xuanni|turkish|hungarian|fortune_trap|mountain_phonk|neon_rashomon/.test(id)) return 'phonk';
    if (/bishangguan|jiuwanzi|xixiang|chiling|lantingxu|qinghuaci|tashanhe|wanjiang|jasmine|painted_mural|crimson_ink|west_chamber/.test(id)) return 'guofeng';
    if (/qimeidi|ode_rock|storm_rhapsody|mountain_king|vivaldi_winter|vivaldi_spring/.test(id)) return 'rock';
    if (/jiahe|bushi_xue|pingguoxiang|ruoyueliang|nuoyan|bahuiyi|zuihouyiye|ruguo_aiwangle|aicuo|yequ|qingtian|mohewuting|gaobai|haidi|nocturne|greensleeves|starlight_waltz|fur_elise|moonlight|moonlit|gymnopedie|clair|liebestraum|midnight_station|winter_snow/.test(id)) return 'ballad';
    if (song.cat === 'heal' || song.cat === 'festive') return 'ballad';
    if (song.bpm >= 112) return 'phonk';
    return 'pop';
  }

  function getActiveBackingChordObj(song, beat) {
    if (!song) return { beat: 0, notes: [48, 52, 55, 60], dur: 4 };
    if (beat < 0 && song.introChords && song.introChords.length) {
      var rel = beat + (song.leadBeats || 4);
      var pickI = song.introChords[0];
      for (var ic = 0; ic < song.introChords.length; ic++) {
        if (rel >= song.introChords[ic].beat - 0.001) pickI = song.introChords[ic];
      }
      return { beat: pickI.beat - (song.leadBeats || 4), notes: pickI.notes, dur: pickI.dur || 2 };
    }
    if (song.backing && song.backing.length) {
      // Respect 1-beat pickups (e.g. auld_lang_2027 / chopin_nocturne where backing[0].beat === 1):
      if (beat < song.backing[0].beat - 0.001) return null;
      var pickB = song.backing[0];
      for (var bc = 0; bc < song.backing.length; bc++) {
        if (beat >= song.backing[bc].beat - 0.001) pickB = song.backing[bc];
      }
      return pickB;
    }
    return { beat: 0, notes: [48, 52, 55, 60], dur: 4 };
  }

  function getActiveBackingChord(song, beat) {
    var obj = getActiveBackingChordObj(song, beat);
    return obj ? obj.notes : (song && song.backing && song.backing[0] ? song.backing[0].notes : [48, 52, 55, 60]);
  }

  function estimateBeatPct(acc) {
    if (acc >= 98) return 99;
    if (acc >= 94) return 95;
    if (acc >= 88) return 86;
    if (acc >= 80) return 72;
    if (acc >= 70) return 54;
    return Math.max(15, Math.round(acc * 0.65));
  }

  function calcVirtuosoScore(acc, speed, diff, isFullCombo, isGhost) {
    var spdMult = isGhost ? 1.24 : (speed >= 1.2 ? 1.18 : 1.0);
    var diffMult = diff === 3 ? 1.18 : (diff === 2 ? 1.08 : 1.0);
    var fcBonus = isFullCombo ? 60 : 0;
    return Math.round(10 * acc * spdMult * diffMult + fcBonus);
  }

  function evalRhythmVerdict(acc, speed, missCount, strayCount, earlyHoldCount) {
    if (speed < 0.95) {
      if (acc >= 72) return LOC.verdicts.a;
      return LOC.verdicts.b;
    }
    if (acc >= 94 && missCount <= 1 && strayCount <= 2 && (earlyHoldCount || 0) <= 1) return LOC.verdicts.sp;
    if (acc >= 86) return LOC.verdicts.s;
    if (acc >= 72) return LOC.verdicts.a;
    return LOC.verdicts.b;
  }

  var DAILY_SONG_IDX = getDailySongIdx();

  var state = {
    w: 390,
    h: 540,
    dpr: 1,
    hitY: 360,
    kbH: 180,
    keyRects: {},
    canvasRect: null,
    grads: {},
    rafId: null,
    songIdx: 0,
    song: SONGS[0],
    notes: [],
    phase: 'ready', // 'ready' | 'playing' | 'result'
    paused: false,
    resumeGrace: 0,
    guideEnabled: true,
    loopEnabled: false,
    mode: 'rhythm', // 'rhythm' | 'wait'
    speedIdx: 1,    // 0: 0.75x, 1: 1.0x, 2: 1.25x, 3: ghost 1.15x
    songBeat: -4,
    introPlayed: {},
    backingPlayed: {},
    guidePlayed: {},
    teaserPlayed: {},
    waitHintPlayed: {},
    guideNotesPlayed: 0,
    lastPulseBeat: -99,
    lastHalfBeat: -999,
    bandStepsPlayed: 0,
    waitingOnNote: false,
    waitingHoldResume: false,
    lapCount: 1,
    combo: 0,
    maxCombo: 0,
    perfectCount: 0,
    greatCount: 0,
    goodCount: 0,
    missCount: 0,
    strayCount: 0,
    earlyHoldCount: 0,
    hitScoreSum: 0,
    judgedCount: 0,
    pressedMap: {},
    pointerKeys: {},
    kbHeld: {},
    keyFlash: {},
    laneBeam: {},
    particles: [],
    ripples: [],
    judgePop: null,
    feverGlow: 0,
    hitRailGlow: 0,
    pulsePhase: 0,
    studioTab: 'songs', // 'songs' | 'studio' | 'bounties'
    studioChartId: 'normal', // 'normal' | 'turbo' | 'ghost'
    activeCat: 'all',
    toastTimer: null,
    lastFrameMs: 0,
    lastTouchMs: 0,
    lastShareText: '',
    // Endless Medley Marathon state
    medleyActive: false,
    medleyHearts: 3,
    medleyCleared: 0,
    medleySpeed: 1.0,
    medleyOrder: [],
    medleyPos: 0,
    medleyCoinsEarned: 0,
    medleyMaxCombo: 0,
    // Last settlement reward readout
    lastCoinsEarned: 0,
    lastDailyBonus: 0,
    lastChestBonus: 0,
    lastStarsGained: 0,
    lastNoReward: false,
    xhsRankAvailable: false,
    xhsRewardAvailable: false,
    xhsShareAvailable: false,
    isXhsEnv: !!(B && typeof B.isXhsContainer === 'function' && B.isXhsContainer()),
    supporterAura: false,
    champion: null,
    lastPosterMeta: null
  };

  function currentSpeedProfile() {
    return SPEED_MODES[state.speedIdx] || SPEED_MODES[1];
  }

  function currentSpeed() {
    if (state.medleyActive) return state.medleySpeed;
    return currentSpeedProfile().speed;
  }

  function isGhostMode() {
    return !state.medleyActive && state.mode === 'rhythm' && !!currentSpeedProfile().ghost;
  }

  function currentChartId() {
    var prof = currentSpeedProfile();
    if (prof.id === 'turbo') return 'turbo';
    if (prof.id === 'ghost') return 'ghost';
    return 'normal';
  }

  function isModalOpen() {
    return !modalSongbook.classList.contains('is-hidden') ||
      !modalResult.classList.contains('is-hidden') ||
      (modalDuel && !modalDuel.classList.contains('is-hidden')) ||
      (modalRank && !modalRank.classList.contains('is-hidden'));
  }

  function syncStudioHud() {
    var st = getTotalStars();
    var rk = getVirtuosoRankName();
    if (uiRankPill && LOC.rankPillFmt) uiRankPill.textContent = LOC.rankPillFmt(rk, st, MAX_STARS_TOTAL);
    if (uiCoinPill && LOC.coinFmt) uiCoinPill.textContent = LOC.coinFmt(meta.coins);
    if (uiDailyHook) {
      var today = getLocalDayNum();
      var doneToday = meta.lastDailyDayNum === today;
      var streak = getActiveDailyStreak();
      uiDailyHook.textContent = doneToday
        ? (LOC.dailyHookDoneFmt ? LOC.dailyHookDoneFmt(streak) : '')
        : (LOC.dailyHookOpenFmt ? LOC.dailyHookOpenFmt(streak) : '');
      uiDailyHook.classList.toggle('is-done', doneToday);
    }
    var hasBounty = countClaimableBounties() > 0;
    var hasDot = hasBounty || hasAffordableGear();
    if (dotSongbook) dotSongbook.classList.toggle('is-hidden', !hasDot);
    if (dotTabBounties) dotTabBounties.classList.toggle('is-hidden', !hasBounty);
    if (dotRcStudio) dotRcStudio.classList.toggle('is-hidden', !hasDot);
    if (uiChampionBar) {
      if (state.champion && state.champion.score > 0 && LOC.championBarFmt) {
        var chLine = LOC.championBarFmt(state.champion.nickname, Math.round(state.champion.score));
        if (state.supporterAura && LOC.supporterAuraNote) chLine = chLine.replace(/[！!]\s*$/, '') + ' · ' + LOC.supporterAuraNote;
        uiChampionBar.textContent = chLine;
        uiChampionBar.classList.toggle('is-aura', !!state.supporterAura);
        uiChampionBar.classList.remove('is-hidden');
      } else if (state.supporterAura && LOC.supporterAuraNote) {
        uiChampionBar.textContent = LOC.supporterAuraNote;
        uiChampionBar.classList.add('is-aura');
        uiChampionBar.classList.remove('is-hidden');
      } else {
        uiChampionBar.classList.add('is-hidden');
      }
    }
    syncHostFloatingBadge();
  }

  function syncHostFloatingBadge() {
    try {
      var kids = document.body ? document.body.children : [];
      for (var i = 0; i < kids.length; i++) {
        var el = kids[i];
        if (!el || el.tagName !== 'BUTTON') continue;
        var st = el.style;
        if (st && st.position === 'fixed' && (st.top === '24%' || el.getAttribute('data-stage-docked') === '1')) {
          el.setAttribute('data-stage-docked', '1');
          var rReady = uiReady && !uiReady.classList.contains('is-hidden') ? uiReady.getBoundingClientRect() : null;
          var vh = global.innerHeight || 844;
          var dockTop = (rReady && rReady.bottom > 0) ? Math.min(Math.round(rReady.bottom + 12), Math.round(vh * 0.64)) : Math.round(vh * 0.61);
          st.top = dockTop + 'px';
          st.right = '10px';
          var inPlay = state.phase === 'playing';
          st.opacity = inPlay ? '0.18' : '1';
          st.pointerEvents = inPlay ? 'none' : 'auto';
        }
      }
    } catch (e) {}
  }

  function clearAllPressedKeys(fromPause) {
    if (SFX && SFX.releaseAllHeldNotes) SFX.releaseAllHeldNotes();
    for (var i = 0; i < state.notes.length; i++) {
      var n = state.notes[i];
      if (n.state === 'holding') {
        if (state.mode === 'wait') {
          n.waitPaused = true;
          state.waitingOnNote = true;
          state.waitingHoldResume = true;
        } else if (state.phase === 'playing') {
          if (fromPause) {
            var effD = Math.max(0.25, n.endBeat - n.holdStartBeat);
            var hFrac = Math.max(0, (state.songBeat - n.holdStartBeat) / effD);
            if (hFrac >= 0.72) {
              completeHoldSuccess(n, true);
            } else {
              resolveHoldRelease(n);
            }
          } else {
            resolveHoldRelease(n);
          }
        }
      }
    }
    state.pressedMap = {};
    state.pointerKeys = {};
    state.kbHeld = {};
  }

  function holdKeyMidi(midi) {
    state.pressedMap[midi] = (state.pressedMap[midi] || 0) + 1;
  }

  function findActiveHoldingNote(midi) {
    for (var i = 0; i < state.notes.length; i++) {
      var n = state.notes[i];
      if (n.state === 'holding' && (midi === undefined || n.midi === midi)) return n;
    }
    return null;
  }

  function findPausedHoldingNote(midi) {
    for (var i = 0; i < state.notes.length; i++) {
      var n = state.notes[i];
      if (n.state === 'holding' && n.waitPaused && (midi === undefined || n.midi === midi)) return n;
    }
    return null;
  }

  function creditHeadGrade(grade) {
    if (grade === 'perfect') state.perfectCount += 1;
    else if (grade === 'great') state.greatCount += 1;
    else state.goodCount += 1;
  }

  function completeHoldSuccess(note, silent) {
    note.state = 'hit';
    note.waitPaused = false;
    state.waitingHoldResume = false;
    creditHeadGrade(note.headGrade || 'perfect');
    triggerJudge(LOC.judges.holdPerfect || LOC.judges.perfect, '#fde047', note.headWeight || 1.0, true);
    if (!silent) {
      if (SFX && SFX.playHoldComplete) SFX.playHoldComplete(note.midi);
      B.haptic('light');
      var kr = state.keyRects[note.midi];
      if (kr) spawnParticles(kr.x + kr.w * 0.5, state.hitY - 4, '#fde047', 12);
      state.keyFlash[note.midi] = { color: '#fde047', alpha: 1.0 };
      state.laneBeam[note.midi] = 1.0;
    }
  }

  function resolveHoldRelease(note) {
    var beatsPerSec = (state.song.bpm / 60) * currentSpeed();
    var kr = state.keyRects[note.midi];

    if (state.mode === 'wait') {
      var effDurW = Math.max(0.25, note.endBeat - note.beat);
      var waitFrac = (state.songBeat - note.beat) / effDurW;
      if (waitFrac >= 0.72) {
        completeHoldSuccess(note, false);
      } else {
        note.waitPaused = true;
        state.waitingOnNote = true;
        state.waitingHoldResume = true;
      }
      return;
    }

    var effDur = Math.max(0.25, note.endBeat - note.beat);
    var releaseGraceBeats = RELEASE_GRACE_SEC * beatsPerSec;
    var remainingBeats = note.endBeat - state.songBeat;
    var heldBeats = Math.max(0, state.songBeat - note.holdStartBeat);
    var heldFrac = Math.min(1, heldBeats / effDur);

    if (remainingBeats <= releaseGraceBeats || heldFrac >= 0.80) {
      completeHoldSuccess(note, false);
      return;
    }

    note.state = 'hit';
    if (heldFrac >= 0.48) {
      state.goodCount += 1;
      triggerJudge(LOC.judges.holdGood || LOC.judges.good, '#4ade80', Math.min(note.headWeight || 0.85, 0.78), true);
      if (kr) spawnParticles(kr.x + kr.w * 0.5, state.hitY - 4, '#4ade80', 7);
      state.keyFlash[note.midi] = { color: '#4ade80', alpha: 0.85 };
    } else {
      state.earlyHoldCount += 1;
      var earlyWeight = heldFrac < 0.22 ? 0.25 : 0.42;
      var keepCombo = heldFrac >= 0.30;
      triggerJudge(LOC.judges.holdEarly || 'EARLY', '#fb923c', earlyWeight, keepCombo);
      state.keyFlash[note.midi] = { color: '#fb923c', alpha: 0.82 };
    }
  }

  function releaseKeyMidi(midi) {
    if (midi == null) return;
    var cur = state.pressedMap[midi] || 0;
    if (cur <= 1) {
      delete state.pressedMap[midi];
      if (SFX && SFX.releaseHeldNote) SFX.releaseHeldNote(midi);
      if (state.phase === 'playing' && !state.paused) {
        var hn = findActiveHoldingNote(midi);
        if (hn) resolveHoldRelease(hn);
      }
    } else {
      state.pressedMap[midi] = cur - 1;
    }
  }

  function currentAccuracy() {
    var denom = state.judgedCount + state.strayCount * 0.4;
    if (denom <= 0) return 100.0;
    var pct = (state.hitScoreSum / denom) * 100;
    return Math.max(0, Math.min(100, pct));
  }

  function cloneSongNotes(song) {
    var src = song.melody.notes;
    var out = [];
    for (var i = 0; i < src.length; i++) {
      var dur = src[i].dur;
      var beat = src[i].beat;
      var isHold = dur >= HOLD_MIN_BEATS;
      var endBeat = Math.round((beat + dur) * 1000) / 1000;
      if (isHold) {
        for (var j = i + 1; j < src.length; j++) {
          if (src[j].beat > endBeat + 0.08) break;
          if (src[j].midi === src[i].midi && (src[j].beat - endBeat) <= 0.06) {
            endBeat = Math.round((Math.max(beat + 0.75, endBeat - 0.25)) * 1000) / 1000;
            break;
          }
        }
      }
      out.push({
        idx: i,
        midi: src[i].midi,
        beat: beat,
        dur: dur,
        endBeat: endBeat,
        isHold: isHold,
        state: 'pending',
        headGrade: 'perfect',
        headWeight: 1.0,
        holdStartBeat: beat,
        waitPaused: false,
        sparkTimer: 0
      });
    }
    return out;
  }

  function rebuildStaticCache() {
    var w = state.w;
    var hitY = state.hitY;
    var kbH = state.kbH;
    var wkw = w / whiteKeys.length;
    var bkw = wkw * 0.64;
    var bkh = kbH * 0.60;
    var st = getStageTheme();

    var rects = {};
    for (var i = 0; i < KEYS.length; i++) {
      var k = KEYS[i];
      if (!k.sharp) {
        rects[k.midi] = { x: k.whiteIdx * wkw, y: hitY, w: wkw, h: kbH };
      } else {
        var cx = (k.whiteIdx + 0.35) * wkw;
        rects[k.midi] = { x: cx - bkw * 0.5, y: hitY, w: bkw, h: bkh };
      }
    }
    state.keyRects = rects;

    var g = {};
    g.bg = ctx.createLinearGradient(0, 0, 0, hitY);
    g.bg.addColorStop(0, st.bgA || '#0c0e20');
    g.bg.addColorStop(1, st.bgB || '#1c1836');

    g.fever = ctx.createRadialGradient(w * 0.5, hitY * 0.85, 20, w * 0.5, hitY * 0.6, w * 0.72);
    g.fever.addColorStop(0, st.beamW || 'rgba(247, 201, 92, 0.24)');
    g.fever.addColorStop(1, 'rgba(247, 201, 92, 0)');

    g.beamWhite = ctx.createLinearGradient(0, hitY, 0, hitY * 0.22);
    g.beamWhite.addColorStop(0, st.beamW || 'rgba(250, 208, 102, 0.44)');
    g.beamWhite.addColorStop(1, 'rgba(250, 208, 102, 0)');

    g.beamBlack = ctx.createLinearGradient(0, hitY, 0, hitY * 0.22);
    g.beamBlack.addColorStop(0, st.beamB || 'rgba(125, 211, 252, 0.44)');
    g.beamBlack.addColorStop(1, 'rgba(125, 211, 252, 0)');

    g.railGlow = ctx.createLinearGradient(0, hitY - 16, 0, hitY + 4);
    g.railGlow.addColorStop(0, 'rgba(255, 220, 120, 0)');
    g.railGlow.addColorStop(1, st.beamW || 'rgba(255, 220, 120, 0.52)');

    g.ghostVeil = ctx.createLinearGradient(0, hitY * 0.58, 0, hitY);
    g.ghostVeil.addColorStop(0, 'rgba(139, 92, 246, 0)');
    g.ghostVeil.addColorStop(1, 'rgba(88, 28, 135, 0.34)');

    g.whiteIdle = ctx.createLinearGradient(0, hitY, 0, hitY + kbH);
    g.whiteIdle.addColorStop(0, '#fcfaf4');
    g.whiteIdle.addColorStop(0.84, '#f1eadc');
    g.whiteIdle.addColorStop(1, '#dcd2c0');

    g.whiteTarget = ctx.createLinearGradient(0, hitY, 0, hitY + kbH);
    g.whiteTarget.addColorStop(0, '#fffbf0');
    g.whiteTarget.addColorStop(0.62, '#fff2cc');
    g.whiteTarget.addColorStop(1, '#fce09b');

    g.whitePressed = ctx.createLinearGradient(0, hitY, 0, hitY + kbH);
    g.whitePressed.addColorStop(0, '#f8e6be');
    g.whitePressed.addColorStop(1, '#f3ca6b');

    g.whiteHolding = ctx.createLinearGradient(0, hitY, 0, hitY + kbH);
    g.whiteHolding.addColorStop(0, '#fef08a');
    g.whiteHolding.addColorStop(0.65, '#facc15');
    g.whiteHolding.addColorStop(1, '#ea8c22');

    g.blackIdle = ctx.createLinearGradient(0, hitY, 0, hitY + bkh);
    g.blackIdle.addColorStop(0, '#34364a');
    g.blackIdle.addColorStop(0.75, '#191b28');
    g.blackIdle.addColorStop(1, '#0d0e17');

    g.blackTarget = ctx.createLinearGradient(0, hitY, 0, hitY + bkh);
    g.blackTarget.addColorStop(0, '#6366f1');
    g.blackTarget.addColorStop(1, '#312e81');

    g.blackPressed = ctx.createLinearGradient(0, hitY, 0, hitY + bkh);
    g.blackPressed.addColorStop(0, '#38bdf8');
    g.blackPressed.addColorStop(1, '#1d4ed8');

    g.topFade = ctx.createLinearGradient(0, 0, 0, 44);
    g.topFade.addColorStop(0, 'rgba(8, 10, 22, 0.92)');
    g.topFade.addColorStop(0.68, 'rgba(8, 10, 22, 0.56)');
    g.topFade.addColorStop(1, 'rgba(8, 10, 22, 0)');

    state.grads = g;
  }

  function refreshCanvasRect() {
    state.canvasRect = canvas.getBoundingClientRect();
  }

  function resize() {
    var rect = stageFrame.getBoundingClientRect();
    var w = Math.max(240, Math.floor(rect.width || 300));
    var h = Math.max(300, Math.floor(rect.height || 460));
    var dpr = Math.min(2, global.devicePixelRatio || 1);
    state.w = w;
    state.h = h;
    state.dpr = dpr;
    state.kbH = Math.max(138, Math.min(194, Math.round(h * 0.34)));
    state.hitY = h - state.kbH;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    rebuildStaticCache();
    refreshCanvasRect();
  }

  function hasActiveTargetNote(midi) {
    if (state.phase !== 'playing' || state.paused || !state.song) return false;
    var beatsPerSec = (state.song.bpm / 60) * currentSpeed();
    for (var i = 0; i < state.notes.length; i++) {
      var n = state.notes[i];
      if (n.midi !== midi) continue;
      if (n.state === 'holding') return true;
      if (n.state === 'pending') {
        var diffSec = Math.abs(n.beat - state.songBeat) / beatsPerSec;
        if (diffSec <= GOOD_WINDOW_SEC * 1.15) return true;
      }
    }
    return false;
  }

  function hitTestKeyboard(x, y) {
    if (y < state.hitY - 28 || y > state.h) return null;
    var wkw = state.w / whiteKeys.length;
    var blackPad = y >= state.hitY ? Math.min(1.5, wkw * 0.04) : 0;
    var hitBlack = null;
    var nearBlackSeam = false;
    for (var bi = 0; bi < blackKeys.length; bi++) {
      var bk = blackKeys[bi];
      var br = state.keyRects[bk.midi];
      if (x >= br.x - blackPad && x <= br.x + br.w + blackPad && y >= state.hitY - 24 && y <= br.y + br.h + 4) {
        hitBlack = bk.midi;
        nearBlackSeam = (x <= br.x + 3.5 || x >= br.x + br.w - 3.5 || y >= br.y + br.h - 4);
        break;
      }
    }
    var hitWhite = null;
    for (var wi = 0; wi < whiteKeys.length; wi++) {
      var wk = whiteKeys[wi];
      var wr = state.keyRects[wk.midi];
      if (x >= wr.x && x <= wr.x + wr.w) { hitWhite = wk.midi; break; }
    }
    if (hitBlack !== null) {
      // Smart Target-Priority Seam Assist: near a black/white border, prefer whichever key has an active target note!
      if (nearBlackSeam && hitWhite !== null && state.mode === 'rhythm' && state.phase === 'playing') {
        if (hasActiveTargetNote(hitWhite) && !hasActiveTargetNote(hitBlack)) return hitWhite;
      }
      return hitBlack;
    }
    return hitWhite;
  }

  function roundRect(x, y, w, h, r) {
    var rr = Math.min(r, w * 0.5, h * 0.5);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.lineTo(x + w - rr, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
    ctx.lineTo(x + w, y + h - rr);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
    ctx.lineTo(x + rr, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
    ctx.lineTo(x, y + rr);
    ctx.quadraticCurveTo(x, y, x + rr, y);
    ctx.closePath();
  }

  function loadSong(idx, autoStart, keepMedley) {
    SFX.cancelPending();
    if (SFX.stopAllVoices) SFX.stopAllVoices(false);
    else {
      if (SFX.releaseAllHeldNotes) SFX.releaseAllHeldNotes();
      if (SFX.stopBackingVoices) SFX.stopBackingVoices();
    }
    state.pressedMap = {};
    state.pointerKeys = {};
    state.kbHeld = {};
    if (!keepMedley) state.medleyActive = false;

    state.songIdx = ((idx % SONGS.length) + SONGS.length) % SONGS.length;
    state.song = SONGS[state.songIdx];
    state.notes = cloneSongNotes(state.song);
    state.songBeat = -(state.song.leadBeats || 4);
    state.paused = false;
    state.resumeGrace = 0;
    state.introPlayed = {};
    state.backingPlayed = {};
    state.guidePlayed = {};
    state.teaserPlayed = {};
    state.waitHintPlayed = {};
    state.lastPulseBeat = -99;
    state.lastHalfBeat = -999;
    state.waitingOnNote = false;
    state.waitingHoldResume = false;
    state.lapCount = 1;
    if (!keepMedley) {
      state.combo = 0;
      state.maxCombo = 0;
    }
    state.perfectCount = 0;
    state.greatCount = 0;
    state.goodCount = 0;
    state.missCount = 0;
    state.strayCount = 0;
    state.earlyHoldCount = 0;
    state.hitScoreSum = 0;
    state.judgedCount = 0;
    state.judgePop = null;
    state.particles = [];
    state.ripples = [];
    if (!keepMedley) state.feverGlow = 0;
    state.hitRailGlow = 0;

    modalResult.classList.add('is-hidden');
    modalSongbook.classList.add('is-hidden');
    if (modalRank) modalRank.classList.add('is-hidden');

    var isDaily = !state.medleyActive && state.songIdx === DAILY_SONG_IDX;
    uiSongName.textContent = songTitle(state.song);
    if (btnDaily) {
      btnDaily.textContent = LOC.dailyChip;
      btnDaily.classList.toggle('is-active', isDaily);
    }
    uiReadyTag.textContent = (isDaily ? LOC.dailyBadge + ' · ' : '') + songTag(state.song) + ' · ' + LOC.diffLabels[state.song.diff];
    uiReadyTitle.textContent = songTitle(state.song);
    uiReadyVibe.textContent = songVibe(state.song);
    uiAcc.textContent = '100.0%';
    syncStudioHud();

    if (autoStart) {
      startPerformance(keepMedley);
    } else {
      state.phase = 'ready';
      uiReady.classList.remove('is-hidden');
      // Passive preview: never instantiates AudioContext before user gesture!
      if (SFX.playSongMelodyPreview && state.song) {
        SFX.playSongMelodyPreview(state.song, resolveSongStyle(state.song), currentSpeed(), false);
      } else if (SFX.playSongPreview && state.song) {
        var previewChord = getActiveBackingChord(state.song, 0);
        SFX.playSongPreview(previewChord, resolveSongStyle(state.song));
      }
    }
  }

  function startPerformance(keepMedley) {
    SFX.unlock();
    SFX.cancelPending();
    if (SFX.stopAllVoices) SFX.stopAllVoices(false);
    else {
      if (SFX.releaseAllHeldNotes) SFX.releaseAllHeldNotes();
      if (SFX.stopBackingVoices) SFX.stopBackingVoices();
    }
    state.pressedMap = {};
    state.pointerKeys = {};
    state.kbHeld = {};
    if (!keepMedley) state.medleyActive = false;

    state.notes = cloneSongNotes(state.song);
    state.songBeat = keepMedley ? -2 : -(state.song.leadBeats || 4);
    state.paused = false;
    state.resumeGrace = 0;
    state.introPlayed = {};
    var perfLead = state.song.leadBeats || 4;
    if (keepMedley && state.song.introChords) {
      var startRel = perfLead + state.songBeat;
      for (var ic = 0; ic < state.song.introChords.length; ic++) {
        if (state.song.introChords[ic].beat < startRel) state.introPlayed[ic] = true;
      }
    }
    state.backingPlayed = {};
    state.guidePlayed = {};
    state.teaserPlayed = {};
    // On shortened -2 beat Medley transitions, skip lead-in teaser so past notes never fire simultaneously at t=0!
    if (state.songBeat > -(perfLead - 0.5)) {
      for (var tiSkip = 0; tiSkip < state.notes.length; tiSkip++) state.teaserPlayed[tiSkip] = true;
    }
    state.waitHintPlayed = {};
    state.guideNotesPlayed = 0;
    state.lastPulseBeat = -99;
    state.lastHalfBeat = Math.floor(state.songBeat * 2) - 1;
    state.bandStepsPlayed = 0;
    state.waitingOnNote = false;
    state.waitingHoldResume = false;
    state.lapCount = 1;
    if (!keepMedley) {
      state.combo = 0;
      state.maxCombo = 0;
      state.feverGlow = 0;
    }
    state.perfectCount = 0;
    state.greatCount = 0;
    state.goodCount = 0;
    state.missCount = 0;
    state.strayCount = 0;
    state.earlyHoldCount = 0;
    state.hitScoreSum = 0;
    state.judgedCount = 0;
    state.judgePop = null;
    state.phase = 'playing';
    uiAcc.textContent = '100.0%';
    uiReady.classList.add('is-hidden');
    modalResult.classList.add('is-hidden');
    modalSongbook.classList.add('is-hidden');
    if (modalDuel) modalDuel.classList.add('is-hidden');
    if (duel.mode !== 'none' && !keepMedley) {
      resetDuelRunStats();
      showDuelHud(true);
    } else {
      if (keepMedley) exitDuelSession(false);
      showDuelHud(false);
    }
    syncToolbarText();
    syncHostFloatingBadge();
  }

  function startMedley() {
    SFX.unlock();
    var order = [];
    for (var i = 0; i < SONGS.length; i++) order.push(i);
    for (var j = order.length - 1; j > 0; j--) {
      var r = Math.floor(Math.random() * (j + 1));
      var tmp = order[j]; order[j] = order[r]; order[r] = tmp;
    }
    state.medleyActive = true;
    state.medleyHearts = 3;
    state.medleyCleared = 0;
    state.medleySpeed = 1.0;
    state.medleyOrder = order;
    state.medleyPos = 0;
    state.medleyCoinsEarned = 0;
    state.medleyMaxCombo = 0;
    state.mode = 'rhythm';
    state.loopEnabled = false;
    state.speedIdx = 1;
    state.combo = 0;
    state.maxCombo = 0;
    loadSong(order[0], true, true);
  }

  function shuffleSong(autoStart) {
    state.medleyActive = false;
    if (SONGS.length <= 1) { loadSong(0, autoStart); return; }
    var next = state.songIdx;
    var guard = 0;
    while (next === state.songIdx && guard < 12) {
      next = Math.floor(Math.random() * SONGS.length);
      guard++;
    }
    loadSong(next, autoStart);
  }

  function showToast(msg) {
    uiLoopToast.textContent = msg;
    uiLoopToast.classList.add('is-show');
    if (state.toastTimer) clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(function () {
      uiLoopToast.classList.remove('is-show');
    }, 2200);
  }

  function applyChartMastery(songId, chartId, rank, acc) {
    var stars = rank === 'S+' ? 3 : (rank === 'S' ? 2 : 1);
    var key = songId + ':' + chartId;
    var prev = meta.charts[key];
    var prevStars = prev ? safeInt(prev.stars, 0, 0, 3) : 0;
    var starsGained = Math.max(0, stars - prevStars);
    var roundedAcc = Math.round(acc * 10) / 10;
    if (!prev || stars > prevStars || rankOrderValue(rank) > rankOrderValue(prev.rank) ||
        (rankOrderValue(rank) === rankOrderValue(prev.rank) && roundedAcc > prev.acc)) {
      meta.charts[key] = { stars: Math.max(stars, prevStars), rank: (prev && rankOrderValue(prev.rank) > rankOrderValue(rank)) ? prev.rank : rank, acc: Math.max(roundedAcc, prev ? prev.acc : 0) };
    }
    var wasNewSong = !meta.clearedSongs[songId];
    meta.clearedSongs[songId] = true;
    if (rank === 'S+') meta.spSongs[songId] = true;
    if (chartId === 'ghost') meta.ghostSongs[songId] = true;
    return { starsGained: starsGained, wasNewSong: wasNewSong };
  }

  function restartLoopLap() {
    SFX.cancelPending();
    if (SFX.stopAllVoices) SFX.stopAllVoices(false);
    else {
      if (SFX.releaseAllHeldNotes) SFX.releaseAllHeldNotes();
      if (SFX.stopBackingVoices) SFX.stopBackingVoices();
    }
    state.pressedMap = {};
    state.pointerKeys = {};
    state.kbHeld = {};
    var acc = currentAccuracy();
    var spd = currentSpeed();
    var newBestRank = '';
    if (state.mode === 'rhythm' && spd >= 0.95 && acc >= 60) {
      var lapVerdict = evalRhythmVerdict(acc, spd, state.missCount, state.strayCount, state.earlyHoldCount);
      var prevBest = getChartRecord(state.song.id, currentChartId());
      applyChartMastery(state.song.id, currentChartId(), lapVerdict.rank, acc);
      if (state.maxCombo > meta.bestCombo) meta.bestCombo = state.maxCombo;
      meta.coins += 15;
      saveMeta();
      syncStudioHud();
      if (!prevBest || rankOrderValue(lapVerdict.rank) > rankOrderValue(prevBest.rank)) {
        newBestRank = lapVerdict.rank;
      }
    }
    state.lapCount += 1;
    var tpl = newBestRank ? (LOC.loopBestToast || LOC.loopToast) : LOC.loopToast;
    showToast(tpl.replace('{acc}', acc.toFixed(1)).replace('{lap}', String(state.lapCount)).replace('{rank}', newBestRank || ''));
    state.notes = cloneSongNotes(state.song);
    var lead = state.song.leadBeats || 4;
    state.songBeat = -2;
    state.introPlayed = {};
    var introList = state.song.introChords || [];
    var startRel = lead + state.songBeat;
    for (var i = 0; i < introList.length; i++) {
      if (introList[i].beat < startRel) state.introPlayed[i] = true;
    }
    state.backingPlayed = {};
    state.guidePlayed = {};
    state.teaserPlayed = {};
    // Shortened -2 beat Loop+ lap transition skips lead-in teaser (prevents simultaneous cluster blast!)
    for (var tiLoop = 0; tiLoop < state.notes.length; tiLoop++) state.teaserPlayed[tiLoop] = true;
    state.waitHintPlayed = {};
    state.lastPulseBeat = -99;
    state.lastHalfBeat = Math.floor(state.songBeat * 2) - 1;
    state.waitingOnNote = false;
    state.waitingHoldResume = false;
    state.perfectCount = 0;
    state.greatCount = 0;
    state.goodCount = 0;
    state.missCount = 0;
    state.strayCount = 0;
    state.earlyHoldCount = 0;
    state.hitScoreSum = 0;
    state.judgedCount = 0;
    state.judgePop = null;
    uiAcc.textContent = '100.0%';
  }

  function advanceMedleySong() {
    var acc = currentAccuracy();
    if (acc < 60) {
      finishMedley(false);
      return;
    }
    state.medleyCleared += 1;
    if (state.medleyCleared > meta.bestMarathon) meta.bestMarathon = state.medleyCleared;
    if (state.maxCombo > meta.bestCombo) meta.bestCombo = state.maxCombo;
    if (state.maxCombo > state.medleyMaxCombo) state.medleyMaxCombo = state.maxCombo;

    var v = evalRhythmVerdict(acc, state.medleySpeed, state.missCount, state.strayCount, state.earlyHoldCount);
    var mChart = state.medleySpeed >= 1.24 ? 'turbo' : 'normal';
    applyChartMastery(state.song.id, mChart, v.rank, acc);
    var songCoins = Math.min(120, 45 + state.medleyCleared * 10);
    state.medleyCoinsEarned += songCoins;
    meta.coins += songCoins;
    saveMeta();
    syncStudioHud();

    state.medleyHearts = Math.min(3, state.medleyHearts + 1);
    state.medleySpeed = Math.min(1.25, Math.round((1.0 + state.medleyCleared * 0.05) * 100) / 100);
    state.medleyPos = (state.medleyPos + 1) % state.medleyOrder.length;
    syncToolbarText();
    showToast((LOC.medleyNextToast || 'Medley #{n} Clear! {spd}')
      .replace('{n}', String(state.medleyCleared))
      .replace('{spd}', state.medleySpeed.toFixed(2) + 'x'));
    loadSong(state.medleyOrder[state.medleyPos], true, true);
  }

  function finishMedley(completed) {
    if (state.phase === 'result') return;
    SFX.cancelPending();
    if (SFX.stopAllVoices) SFX.stopAllVoices(false);
    else {
      if (SFX.releaseAllHeldNotes) SFX.releaseAllHeldNotes();
      if (SFX.stopBackingVoices) SFX.stopBackingVoices();
    }
    state.pressedMap = {};
    state.pointerKeys = {};
    state.kbHeld = {};
    state.phase = 'result';
    state.paused = false;

    if (state.maxCombo > meta.bestCombo) meta.bestCombo = state.maxCombo;
    if (state.maxCombo > state.medleyMaxCombo) state.medleyMaxCombo = state.maxCombo;
    if (state.medleyCleared > meta.bestMarathon) meta.bestMarathon = state.medleyCleared;
    saveMeta();
    syncStudioHud();

    var acc = currentAccuracy();
    var isGold = state.medleyCleared >= 3;
    SFX.playFanfare(isGold);

    rcSeries.textContent = LOC.seriesLabel;
    rcTitle.textContent = LOC.medleyFailTitle || 'MEDLEY MARATHON';
    rcSub.textContent = (LOC.medleyFailSub || '{n} cleared').replace('{n}', String(state.medleyCleared)).replace('{combo}', String(state.medleyMaxCombo));
    rcStamp.textContent = state.medleyCleared >= 8 ? (isCN() ? '串烧之王' : 'MARATHON KING') : (isGold ? (isCN() ? '连弹达人' : 'MEDLEY PRO') : (isCN() ? '再接再厉' : 'ENCORE'));
    rcStamp.classList.toggle('is-gold', isGold);
    rcSong.textContent = (isCN() ? '无尽串烧 · 连过 ' : 'Medley · Cleared ') + state.medleyCleared + (isCN() ? ' 首' : ' Songs');
    rcRank.textContent = state.medleyCleared >= 8 ? 'S+' : (state.medleyCleared >= 3 ? 'S' : (state.medleyCleared >= 1 ? 'A' : 'B'));
    rcBeat.textContent = state.medleyCleared === 0
      ? (LOC.medleyZeroBeat || LOC.failBeat)
      : LOC.beatFmt(estimateBeatPct(Math.min(99, 65 + state.medleyCleared * 5)));
    if (rcCoinsBanner) {
      rcCoinsBanner.textContent = LOC.coinsEarnedFmt(state.medleyCoinsEarned, meta.coins, 0, 0, 0, state.medleyCoinsEarned === 0);
      rcCoinsBanner.classList.remove('is-hidden');
    }
    rcBreakdown.textContent = (isCN() ? '串烧过关 ' : 'CLEARED ') + state.medleyCleared + ' · MAX COMBO ' + state.medleyMaxCombo + ' · ♥ ' + state.medleyHearts + '/3';
    rcKAcc.textContent = LOC.statAcc;
    rcVAcc.textContent = acc.toFixed(1) + '%';
    rcKPerf.textContent = isCN() ? '连弹曲数' : 'Tracks Cleared';
    rcVPerf.textContent = String(state.medleyCleared);
    rcKCombo.textContent = LOC.statCombo;
    rcVCombo.textContent = String(state.medleyMaxCombo);
    rcKMode.textContent = LOC.statMode;
    rcVMode.textContent = (LOC.medleyBtn || 'Medley') + ' ' + state.medleySpeed.toFixed(2) + 'x';
    rcVerdict.textContent = isGold
      ? (isCN() ? '连弹手感炸裂！跨曲连击越弹越上头，继续冲击8曲串烧之王！' : 'Unstoppable medley flow! Push toward an 8-track Marathon Sovereign run!')
      : (isCN() ? '串烧热身完毕！记住每过一首都会回满1颗心，再冲一波高连击！' : 'Good medley warm-up! Clearing each song restores +1 Heart, go again!');
    var dareStr = isCN()
      ? ('我在《热歌秒弹琴》无尽串烧连克 ' + state.medleyCleared + ' 首、最高 ' + state.medleyMaxCombo + ' 连击！你敢来接龙吗？')
      : ('Cleared ' + state.medleyCleared + ' songs in a row (' + state.medleyMaxCombo + ' max combo) on Viral Piano Medley! Can you beat it?');
    rcDare.textContent = dareStr;
    state.lastShareText = (LOC.sharePrefix || '') + dareStr;
    var medleyScore = state.medleyCleared * 1800 + state.medleyMaxCombo * 25;
    var medleyChampGap = formatChampionGap(medleyScore);
    if (rcChampionGap) {
      if (medleyChampGap && state.medleyCleared > 0) {
        rcChampionGap.textContent = medleyChampGap.text;
        rcChampionGap.classList.toggle('is-crowned', !!medleyChampGap.crowned);
        rcChampionGap.classList.remove('is-hidden');
      } else {
        rcChampionGap.classList.add('is-hidden');
      }
    }
    if (rcCodeBox) { rcCodeBox.textContent = ''; rcCodeBox.classList.add('is-hidden'); }
    if (rcDuelBox) { rcDuelBox.textContent = ''; rcDuelBox.classList.add('is-hidden'); }
    if (rcDuelActions) rcDuelActions.classList.add('is-hidden');
    state.lastPosterMeta = {
      song: (isCN() ? '无尽串烧 · 连过 ' + state.medleyCleared + ' 首' : 'Medley · ' + state.medleyCleared + ' Tracks'),
      shortSong: isCN() ? ('无尽串烧' + state.medleyCleared + '首') : ('Medley ' + state.medleyCleared),
      rank: rcRank.textContent,
      stamp: rcStamp.textContent,
      acc: acc.toFixed(1),
      perfectText: String(state.medleyCleared) + (isCN() ? ' 首' : ' Songs'),
      combo: state.medleyMaxCombo,
      mode: rcVMode.textContent,
      beatText: rcBeat.textContent,
      championText: medleyChampGap ? medleyChampGap.text : '',
      dare: dareStr,
      score: medleyScore,
      stars: getTotalStars()
    };
    resetResultGrowthButtons();
    if (btnRcStudio && btnRcStudio.childNodes[0]) btnRcStudio.childNodes[0].nodeValue = LOC.songbookBtn;
    btnRcReplay.textContent = isCN() ? '再冲串烧' : 'Retry Medley';
    btnRcRandom.textContent = LOC.nextRandomBtn;
    modalSongbook.classList.add('is-hidden');
    if (modalRank) modalRank.classList.add('is-hidden');
    modalResult.classList.remove('is-hidden');

    if (state.medleyCleared >= 1) {
      var mNote = (isCN() ? '无尽串烧 ' : 'Medley ') + state.medleyCleared + (isCN() ? '首 · ' : 'x · ') + state.medleyMaxCombo + 'C';
      if (state.xhsRankAvailable) {
        B.submitScore(1, medleyScore, mNote).then(function (res) {
          if (res && res.ok) refreshTopChampion();
        });
      }
      if (B && typeof B.syncSharedPass === 'function') {
        B.syncSharedPass('20261225-viral-piano', medleyScore);
      }
    }
  }

  function finishSong() {
    if (state.phase === 'result') return;
    if (state.medleyActive) {
      advanceMedleySong();
      return;
    }
    SFX.cancelPending();
    if (SFX.stopAllVoices) SFX.stopAllVoices(false);
    else {
      if (SFX.releaseAllHeldNotes) SFX.releaseAllHeldNotes();
      if (SFX.stopBackingVoices) SFX.stopBackingVoices();
    }
    state.pressedMap = {};
    state.pointerKeys = {};
    state.kbHeld = {};
    state.phase = 'result';
    state.paused = false;

    var acc = currentAccuracy();
    var spd = currentSpeed();
    var ghost = isGhostMode();
    var isWait = state.mode === 'wait';
    var isSlow = !isWait && spd < 0.95;
    var passedFloor = !isWait && !isSlow && acc >= 60;
    var v = isWait
      ? (LOC.verdicts.practice || LOC.verdicts.a)
      : evalRhythmVerdict(acc, spd, state.missCount, state.strayCount, state.earlyHoldCount);

    var earned = 0;
    var dailyBonus = 0;
    var chestBonus = 0;
    var starsGained = 0;
    if (passedFloor) {
      var resM = applyChartMastery(state.song.id, currentChartId(), v.rank, acc);
      starsGained = resM.starsGained;
      if (state.maxCombo > meta.bestCombo) meta.bestCombo = state.maxCombo;

      var baseCoins = 20 + Math.round(acc * 0.35) + (state.song.diff || 1) * 5 + (ghost ? 15 : 0);
      earned = baseCoins + (resM.wasNewSong ? 40 : 0) + starsGained * 25;

      if (state.songIdx === DAILY_SONG_IDX) {
        var todayNum = getLocalDayNum();
        if (meta.lastDailyDayNum < todayNum) {
          var nextStreak = (meta.lastDailyDayNum === todayNum - 1) ? (meta.dailyStreak + 1) : 1;
          meta.dailyStreak = nextStreak;
          if (nextStreak > (meta.bestDailyStreak || 0)) meta.bestDailyStreak = nextStreak;
          meta.lastDailyDayNum = todayNum;
          meta.dailyWins += 1;
          dailyBonus = 90 + nextStreak * 20;
          chestBonus = nextStreak % 7 === 0 ? 420 : (nextStreak % 3 === 0 ? 180 : 0);
          earned += dailyBonus + chestBonus;
        }
      }
      meta.coins += earned;
      saveMeta();
    }
    state.lastCoinsEarned = earned;
    state.lastDailyBonus = dailyBonus;
    state.lastChestBonus = chestBonus;
    state.lastStarsGained = starsGained;
    state.lastNoReward = !passedFloor;
    syncStudioHud();
    SFX.playFanfare(!!v.gold && passedFloor);

    var shortSong = songTitle(state.song).split(' · ')[0];
    var dareFilled = v.dare.replace('{song}', shortSong).replace('{acc}', acc.toFixed(1));
    var sharePrefix = state.songIdx === DAILY_SONG_IDX ? (LOC.shareDailyPrefix || '') : (LOC.sharePrefix || '');

    if (rcSeries) rcSeries.textContent = LOC.seriesLabel;
    rcTitle.textContent = LOC.scoreTitle;
    rcSub.textContent = LOC.scoreSub;
    rcStamp.textContent = v.stamp;
    rcStamp.classList.toggle('is-gold', !!v.gold && passedFloor);
    rcSong.textContent = songTitle(state.song);
    rcRank.textContent = v.rank;
    if (rcBeat) {
      if (isWait) rcBeat.textContent = LOC.practiceBeat;
      else if (isSlow) rcBeat.textContent = LOC.slowBeat;
      else if (!passedFloor) rcBeat.textContent = LOC.failBeat;
      else rcBeat.textContent = LOC.beatFmt(estimateBeatPct(acc));
    }
    if (rcCoinsBanner && LOC.coinsEarnedFmt) {
      rcCoinsBanner.textContent = LOC.coinsEarnedFmt(earned, meta.coins, dailyBonus, chestBonus, starsGained, !passedFloor);
      rcCoinsBanner.classList.remove('is-hidden');
    }
    if (rcBreakdown) {
      var earlyTag = isCN() ? '松早' : 'EARLY';
      rcBreakdown.textContent = 'PERF ' + state.perfectCount +
        ' · GREAT ' + state.greatCount +
        ' · GOOD ' + state.goodCount +
        ' · ' + earlyTag + ' ' + state.earlyHoldCount +
        ' · MISS ' + state.missCount +
        ' · ' + (LOC.strayLabel || 'OFF') + ' ' + state.strayCount;
    }
    rcKAcc.textContent = LOC.statAcc;
    rcVAcc.textContent = isWait ? '100%' : (acc.toFixed(1) + '%');
    rcKPerf.textContent = LOC.statPerfect;
    var safePerf = Math.min(state.perfectCount, state.notes.length);
    rcVPerf.textContent = String(safePerf) + ' / ' + String(state.notes.length);
    rcKCombo.textContent = LOC.statCombo;
    rcVCombo.textContent = String(state.maxCombo);
    rcKMode.textContent = LOC.statMode;
    rcVMode.textContent = isWait
      ? LOC.modeWait
      : (ghost ? (LOC.modeGhost + ' 1.15x') : (LOC.modeRhythm + ' ' + currentSpeedProfile().label));
    rcVerdict.textContent = v.text;
    rcDare.textContent = dareFilled;
    state.lastShareText = sharePrefix + dareFilled;

    var isFullCombo = state.missCount === 0 && state.strayCount === 0 && state.earlyHoldCount === 0;
    var lbScore = passedFloor && isFinite(acc)
      ? calcVirtuosoScore(acc, spd, state.song.diff || 1, isFullCombo, ghost)
      : 0;
    var champGap = passedFloor ? formatChampionGap(lbScore) : null;
    if (rcChampionGap) {
      if (champGap) {
        rcChampionGap.textContent = champGap.text;
        rcChampionGap.classList.toggle('is-crowned', !!champGap.crowned);
        rcChampionGap.classList.remove('is-hidden');
      } else {
        rcChampionGap.classList.add('is-hidden');
      }
    }

    // Zero-code UTC+8 Daily Hit & Fixed Track Number badge for cross-city poster PK
    var trackNumStr = (state.songIdx + 1 < 10 ? '0' : '') + String(state.songIdx + 1);
    var isDailyTrack = (state.songIdx === DAILY_SONG_IDX);
    var trackBadge = '';
    if (passedFloor && lbScore > 0) {
      trackBadge = LOC.posterTrackFmt
        ? LOC.posterTrackFmt(trackNumStr, rcVMode.textContent, isDailyTrack)
        : ((isCN() ? '殿堂曲号 · 第' : 'CONCERT TRACK #') + trackNumStr + ' · ' + rcVMode.textContent);
    }
    if (rcCodeBox) {
      if (trackBadge) {
        rcCodeBox.textContent = trackBadge + (isCN() ? '（晒图邀好友同曲比拼）' : ' (Share to Duel)');
        rcCodeBox.classList.remove('is-hidden');
      } else {
        rcCodeBox.textContent = '';
        rcCodeBox.classList.add('is-hidden');
      }
    }

    // Settle Online 1v1 Duel or Zero-Code Track Duel if active
    var duelSummary = null;
    showDuelHud(false);
    if (duel.mode !== 'none') {
      duel.myDone = true;
      duel.myScore = lbScore;
      duel.myAcc = isWait ? 100 : acc;
      duel.myCombo = state.maxCombo;
      duel.myRank = v.rank;
      duel.myPerfect = safePerf;
      if (duel.mode === 'online' && global.YumoOnlineArena) {
        global.YumoOnlineArena.sendAction({
          kind: 'finish',
          score: lbScore,
          acc: Math.round(acc * 10) / 10,
          combo: state.maxCombo,
          perfect: safePerf,
          rank: v.rank
        });
      } else if (duel.mode === 'bot') {
        duel.opDone = true;
        duel.opScore = Math.max(200, Math.round(duel.botPeakScore));
        duel.opAcc = Math.round(duel.botTargetAcc * 10) / 10;
        duel.opCombo = Math.max(8, Math.round(state.notes.length * (duel.botTargetAcc / 100) * 0.88));
      } else if (duel.mode === 'track' && duel.trackTarget) {
        duel.opDone = true;
        duel.opScore = duel.trackTarget.score;
        duel.opAcc = duel.trackTarget.acc;
        duel.opCombo = duel.trackTarget.combo;
      }
      duelSummary = computeDuelSummary();
      renderDuelResultBanner(duelSummary);
      if (duel.mode === 'online' && !duel.opDone) {
        if (duel.waitTimer) clearTimeout(duel.waitTimer);
        duel.waitTimer = setTimeout(function () {
          if (duel.mode === 'online' && !duel.opDone) {
            duel.opDone = true;
            var settled = computeDuelSummary();
            renderDuelResultBanner(settled);
            if (state.lastPosterMeta) state.lastPosterMeta.duel = settled;
          }
        }, 2800);
      }
    } else {
      if (rcDuelBox) { rcDuelBox.textContent = ''; rcDuelBox.classList.add('is-hidden'); }
      if (rcDuelActions) rcDuelActions.classList.add('is-hidden');
    }

    state.lastPosterMeta = {
      song: songTitle(state.song),
      shortSong: shortSong,
      rank: v.rank,
      stamp: duelSummary && duelSummary.outcome === 'win' ? (isCN() ? '斗琴胜出' : 'DUEL WINNER') : v.stamp,
      acc: isWait ? '100.0' : acc.toFixed(1),
      perfectText: String(safePerf) + ' / ' + String(state.notes.length),
      combo: state.maxCombo,
      mode: rcVMode.textContent,
      beatText: rcBeat ? rcBeat.textContent : '',
      championText: champGap ? champGap.text : '',
      dare: dareFilled,
      score: lbScore,
      stars: getTotalStars(),
      trackBadge: trackBadge,
      duel: duelSummary
    };
    resetResultGrowthButtons();
    if (btnRcStudio && btnRcStudio.childNodes[0]) btnRcStudio.childNodes[0].nodeValue = LOC.songbookBtn;
    btnRcReplay.textContent = LOC.replayBtn;
    btnRcRandom.textContent = LOC.nextRandomBtn;

    modalSongbook.classList.add('is-hidden');
    if (modalRank) modalRank.classList.add('is-hidden');
    if (modalDuel) modalDuel.classList.add('is-hidden');
    modalResult.classList.remove('is-hidden');
    syncHostFloatingBadge();

    if (passedFloor && lbScore > 0) {
      var sNote = shortSong + ' · ' + acc.toFixed(1) + '% ' + v.rank + ' · ' + state.maxCombo + 'C';
      if (state.xhsRankAvailable) {
        B.submitScore(1, lbScore, sNote).then(function (res) {
          if (res && res.hidden && btnRcRank) {
            state.xhsRankAvailable = false;
            btnRcRank.classList.add('is-hidden');
          } else if (res && res.ok) {
            refreshTopChampion();
          }
        });
      }
      if (B && typeof B.syncSharedPass === 'function') {
        B.syncSharedPass('20261225-viral-piano', lbScore);
      }
    }
  }

  function spawnParticles(x, y, color, count) {
    var glyphs = ['♪', '♫', '✦', ''];
    if (state.ripples.length >= MAX_RIPPLES) state.ripples.shift();
    state.ripples.push({ x: x, y: y, r: 8, color: color, life: 1.0 });
    for (var i = 0; i < count; i++) {
      if (state.particles.length >= MAX_PARTICLES) state.particles.shift();
      var ang = -Math.PI * (0.15 + Math.random() * 0.7);
      var spd = 1.6 + Math.random() * 3.8;
      state.particles.push({
        x: x + (Math.random() - 0.5) * 18,
        y: y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 1.0,
        size: 2.5 + Math.random() * 3.5,
        life: 1,
        color: color,
        glyph: i % 3 === 0 ? glyphs[i % glyphs.length] : ''
      });
    }
  }

  function triggerJudge(label, color, weight, isHit) {
    state.judgedCount += 1;
    state.hitScoreSum += weight;
    if (isHit) {
      state.combo += 1;
      if (state.combo > state.maxCombo) state.maxCombo = state.combo;
      if (state.medleyActive && state.combo > state.medleyMaxCombo) state.medleyMaxCombo = state.combo;
      state.hitRailGlow = 1.0;
      if (state.combo >= 8) state.feverGlow = Math.min(1, state.feverGlow + 0.14);
    } else {
      state.combo = 0;
      if (weight === 0) {
        state.missCount += 1;
        if (state.medleyActive) {
          state.medleyHearts = Math.max(0, state.medleyHearts - 1);
          if (state.medleyHearts <= 0) {
            uiAcc.textContent = currentAccuracy().toFixed(1) + '%';
            finishMedley(false);
            return;
          }
        }
      }
      state.feverGlow = Math.max(0, state.feverGlow - 0.35);
    }
    uiAcc.textContent = currentAccuracy().toFixed(1) + '%';
    state.judgePop = { text: label, color: color, life: 1.0 };
  }

  function findNextPendingNote() {
    for (var i = 0; i < state.notes.length; i++) {
      if (state.notes[i].state === 'pending') return state.notes[i];
    }
    return null;
  }

  function hasUnfinishedNotes() {
    for (var i = 0; i < state.notes.length; i++) {
      if (state.notes[i].state === 'pending' || state.notes[i].state === 'holding') return true;
    }
    return false;
  }

  function pressKey(midi, isSlide) {
    if (isModalOpen()) return;
    SFX.unlock();
    var kd = keyByMidi[midi];
    if (!kd) return;
    var kr = state.keyRects[midi];
    if (!kr) return;
    var beatsPerSec = (state.song.bpm / 60) * currentSpeed();

    if (state.phase !== 'playing') {
      SFX.startHeldNote(midi, 0.90, 4.2);
      state.keyFlash[midi] = { color: '#f7c95c', alpha: 1.0 };
      state.laneBeam[midi] = 0.85;
      spawnParticles(kr.x + kr.w * 0.5, state.hitY - 4, '#f7c95c', 6);
      return;
    }
    if (state.paused) return;

    if (state.mode === 'wait') {
      var matchedPaused = findPausedHoldingNote(midi);
      var anyPausedHold = matchedPaused || findPausedHoldingNote();
      if (anyPausedHold) {
        if (matchedPaused) {
          matchedPaused.waitPaused = false;
          // Resume any sibling simultaneous paused holds so 1-finger/mouse Wait Mode can never soft-lock!
          for (var rp = 0; rp < state.notes.length; rp++) {
            var pn = state.notes[rp];
            if (pn.state === 'holding' && pn.waitPaused && Math.abs(pn.beat - matchedPaused.beat) <= 0.03) {
              pn.waitPaused = false;
            }
          }
          state.waitingOnNote = false;
          state.waitingHoldResume = false;
          var remSec = Math.max(1.2, (matchedPaused.endBeat - state.songBeat) / beatsPerSec + 1.0);
          SFX.startHeldNote(midi, 0.94, remSec);
          state.keyFlash[midi] = { color: '#fde047', alpha: 0.95 };
          state.laneBeam[midi] = 0.95;
          return;
        }
      }

      var nextN = findNextPendingNote();
      var waitHit = null;
      if (nextN && Math.abs(nextN.beat - state.songBeat) <= 1.2) {
        for (var wi = 0; wi < state.notes.length; wi++) {
          var wn = state.notes[wi];
          if (wn.state !== 'pending') continue;
          if (Math.abs(wn.beat - nextN.beat) <= 0.03 && wn.midi === midi) {
            waitHit = wn;
            break;
          }
        }
      }
      if (waitHit) {
        var maxHoldW = Math.max(1.4, waitHit.dur / beatsPerSec + 1.2);
        SFX.startHeldNote(midi, 0.96, maxHoldW);
        state.waitingOnNote = false;
        state.waitingHoldResume = false;
        // Sympathetically credit companion simultaneous chord notes in Wait Mode (1-finger & mouse friendly, zero soft-lock!)
        for (var cw = 0; cw < state.notes.length; cw++) {
          var sib = state.notes[cw];
          if (sib === waitHit || sib.state !== 'pending') continue;
          if (Math.abs(sib.beat - waitHit.beat) <= 0.03) {
            sib.state = 'hit';
            state.perfectCount += 1;
            state.judgedCount += 1;
            state.hitScoreSum += 1.0;
            SFX.playNote(sib.midi, 0.78, Math.max(0.55, sib.dur / beatsPerSec), true);
            state.keyFlash[sib.midi] = { color: '#fde047', alpha: 0.95 };
            state.laneBeam[sib.midi] = 0.9;
          }
        }
        if (waitHit.isHold) {
          waitHit.state = 'holding';
          waitHit.headGrade = 'perfect';
          waitHit.headWeight = 1.0;
          waitHit.holdStartBeat = state.songBeat;
          waitHit.waitPaused = false;
          state.hitRailGlow = 1.0;
          state.keyFlash[midi] = { color: '#fde047', alpha: 1.0 };
          state.laneBeam[midi] = 1.0;
          spawnParticles(kr.x + kr.w * 0.5, state.hitY - 4, '#fde047', 8);
        } else {
          waitHit.state = 'hit';
          state.perfectCount += 1;
          triggerJudge(LOC.judges.perfect, '#fde047', 1.0, true);
          state.keyFlash[midi] = { color: '#fde047', alpha: 1.0 };
          state.laneBeam[midi] = 1.0;
          spawnParticles(kr.x + kr.w * 0.5, state.hitY - 4, '#fde047', 10);
        }
      } else if (anyPausedHold && !isSlide) {
        SFX.startHeldNote(midi, 0.52, 1.2);
        state.keyFlash[midi] = { color: '#94a3b8', alpha: 0.45 };
      } else if (!isSlide) {
        SFX.startHeldNote(midi, 0.56, 1.5);
        state.keyFlash[midi] = { color: '#94a3b8', alpha: 0.5 };
      }
      return;
    }

    if (isSlide && state.songBeat >= -0.20) return;

    var bestNote = null;
    var bestDiffSec = 999;
    for (var i = 0; i < state.notes.length; i++) {
      var n = state.notes[i];
      if (n.state !== 'pending' || n.midi !== midi) continue;
      var diffSec = Math.abs(n.beat - state.songBeat) / beatsPerSec;
      if (diffSec <= GOOD_WINDOW_SEC) {
        bestNote = n;
        bestDiffSec = diffSec;
        break;
      }
    }

    if (bestNote) {
      var grade = 'good';
      var weight = 0.65;
      var col = '#38bdf8';
      if (bestDiffSec <= PERFECT_WINDOW_SEC) { grade = 'perfect'; weight = 1.0; col = '#fde047'; }
      else if (bestDiffSec <= GREAT_WINDOW_SEC) { grade = 'great'; weight = 0.85; col = '#4ade80'; }

      var maxHoldSec = Math.max(1.5, bestNote.dur / beatsPerSec + 1.0);
      SFX.startHeldNote(midi, 0.98, maxHoldSec);

      if (bestNote.isHold) {
        bestNote.state = 'holding';
        bestNote.headGrade = grade;
        bestNote.headWeight = weight;
        bestNote.holdStartBeat = Math.max(bestNote.beat, state.songBeat);
        bestNote.sparkTimer = 0;
        state.hitRailGlow = 1.0;
        state.keyFlash[midi] = { color: col, alpha: 1.0 };
        state.laneBeam[midi] = 1.0;
        if (grade === 'perfect') B.haptic('light');
        spawnParticles(kr.x + kr.w * 0.5, state.hitY - 4, col, 9);
      } else {
        bestNote.state = 'hit';
        creditHeadGrade(grade);
        triggerJudge(LOC.judges[grade], col, weight, true);
        if (grade === 'perfect') B.haptic('light');
        state.keyFlash[midi] = { color: col, alpha: 1.0 };
        state.laneBeam[midi] = 1.0;
        spawnParticles(kr.x + kr.w * 0.5, state.hitY - 4, col, 10);
      }
      return;
    }

    if (state.songBeat >= -0.20) {
      state.strayCount += 1;
      state.combo = 0;
      state.feverGlow = Math.max(0, state.feverGlow - 0.18);
      uiAcc.textContent = currentAccuracy().toFixed(1) + '%';
      SFX.playMissThud(midi);
      state.keyFlash[midi] = { color: '#fb7185', alpha: 0.65 };
      state.judgePop = { text: LOC.judges.stray || 'MISS', color: '#fb7185', life: 0.78 };
    } else {
      SFX.startHeldNote(midi, 0.72, 2.2);
      state.keyFlash[midi] = { color: '#7dd3fc', alpha: 0.65 };
      state.laneBeam[midi] = 0.55;
    }
  }

  function update(dt) {
    state.pulsePhase += dt * 7.5;
    state.hitRailGlow = Math.max(0, state.hitRailGlow - dt * 3.6);
    if (state.judgePop) {
      state.judgePop.life -= dt * 1.9;
      if (state.judgePop.life <= 0) state.judgePop = null;
    }
    for (var km in state.keyFlash) {
      if (!Object.prototype.hasOwnProperty.call(state.keyFlash, km)) continue;
      state.keyFlash[km].alpha -= dt * 3.4;
      if (state.keyFlash[km].alpha <= 0) delete state.keyFlash[km];
    }
    for (var lm in state.laneBeam) {
      if (!Object.prototype.hasOwnProperty.call(state.laneBeam, lm)) continue;
      state.laneBeam[lm] -= dt * 2.8;
      if (state.laneBeam[lm] <= 0) delete state.laneBeam[lm];
    }
    for (var pi = state.particles.length - 1; pi >= 0; pi--) {
      var p = state.particles[pi];
      p.x += p.vx * dt * 55;
      p.y += p.vy * dt * 55;
      p.vy += 7.2 * dt;
      p.life -= dt * 1.8;
      if (p.life <= 0) state.particles.splice(pi, 1);
    }
    for (var ri = state.ripples.length - 1; ri >= 0; ri--) {
      var rp = state.ripples[ri];
      rp.r += dt * 115;
      rp.life -= dt * 3.2;
      if (rp.life <= 0) state.ripples.splice(ri, 1);
    }

    if (state.phase !== 'playing' || state.paused) return;
    if (state.resumeGrace > 0) {
      state.resumeGrace = Math.max(0, state.resumeGrace - dt);
      return;
    }

    var beatsPerSec = (state.song.bpm / 60) * currentSpeed();
    var nextBeat = state.songBeat + dt * beatsPerSec;

    if (state.mode === 'wait') {
      var activeWaitHold = findPausedHoldingNote();
      if (activeWaitHold) {
        nextBeat = state.songBeat;
        state.waitingOnNote = true;
        state.waitingHoldResume = true;
      } else {
        var nextN = findNextPendingNote();
        if (nextN && nextN.beat <= nextBeat) {
          nextBeat = state.songBeat <= nextN.beat ? nextN.beat : state.songBeat;
          state.waitingOnNote = true;
        } else {
          state.waitingOnNote = false;
        }
      }
    } else {
      state.waitingOnNote = false;
      state.waitingHoldResume = false;
    }

    state.songBeat = nextBeat;
    if (duel.mode !== 'none') updateDuelLiveTick();

    for (var hi = 0; hi < state.notes.length; hi++) {
      var hn = state.notes[hi];
      if (hn.state !== 'holding') continue;
      if (state.mode === 'wait' && hn.waitPaused) continue;
      if ((state.pressedMap[hn.midi] || 0) <= 0) {
        resolveHoldRelease(hn);
        continue;
      }
      state.laneBeam[hn.midi] = Math.max(state.laneBeam[hn.midi] || 0, 0.88);
      state.hitRailGlow = Math.max(state.hitRailGlow, 0.72);
      hn.sparkTimer += dt;
      if (hn.sparkTimer >= 0.095) {
        hn.sparkTimer = 0;
        var hkr = state.keyRects[hn.midi];
        if (hkr) {
          var sparkCol = keyByMidi[hn.midi] && keyByMidi[hn.midi].sharp ? '#7dd3fc' : '#fde047';
          spawnParticles(hkr.x + hkr.w * 0.5, state.hitY - 4, sparkCol, 2);
        }
      }
      if (state.songBeat >= hn.endBeat - 0.04) {
        completeHoldSuccess(hn);
      }
    }

    var isFestiveBell = state.song.id === 'jingle_jazz' || state.song.id === 'auld_lang_2027' || state.song.id === 'bushi_xue' || state.song.id === 'winter_snow_wish';
    var lead = state.song.leadBeats || 4;
    var songStyle = resolveSongStyle(state.song);
    var beatDurSec = 1 / beatsPerSec;
    var comboTier = state.combo >= 18 ? 2 : (state.combo >= 8 ? 1 : 0);
    // Hardware AudioContext Lookahead Scheduler (65ms window eliminates 16-50ms rAF frame jitter!)
    var lookAheadSec = 0.065;
    var lookAheadBeat = state.songBeat + (state.waitingOnNote ? 0 : lookAheadSec * beatsPerSec);

    if (!state.waitingOnNote) {
      var maxHalfBeat = Math.floor(lookAheadBeat * 2);
      var totalHalfBeats = Math.ceil(state.song.melody.totalBeats * 2);
      if (maxHalfBeat >= totalHalfBeats) maxHalfBeat = totalHalfBeats - 1;
      while (state.lastHalfBeat < maxHalfBeat) {
        state.lastHalfBeat += 1;
        var hb = state.lastHalfBeat;
        var stepBeat = hb * 0.5;
        var exactOffsetSec = Math.max(0, (stepBeat - state.songBeat) / beatsPerSec);
        var chordObj = getActiveBackingChordObj(state.song, stepBeat);
        if (!chordObj) continue; // Respect pickup beat before first backing chord (zero premature kick!)
        state.bandStepsPlayed += 1;
        var relSteps = Math.max(0, Math.round((stepBeat - chordObj.beat) * 2));
        // Lock groove meter strictly to actual chord bar duration (3-beat chords -> 3/4 waltz, else 4/4 phase-locked to chord!)
        var effStyle = (hb >= 0 && Math.abs((chordObj.dur || 4) - 3) < 0.05) ? 'waltz' : songStyle;
        var barSteps = effStyle === 'waltz' ? 6 : 8;
        var stepInBar = relSteps % barSteps;
        if (SFX.playBandStep) {
          SFX.playBandStep(stepInBar, chordObj.notes, beatDurSec, effStyle, comboTier, hb < 0, exactOffsetSec);
        } else if (hb % 2 === 0) {
          SFX.playBeatPulse(stepInBar === 0, isFestiveBell);
        }
        if (isFestiveBell && stepInBar % 4 === 0) {
          SFX.playBeatPulse(stepInBar === 0, true);
        }
      }
    }

    if (lookAheadBeat < 0 && state.song.introChords) {
      var introLookRel = lookAheadBeat + lead;
      for (var ic = 0; ic < state.song.introChords.length; ic++) {
        if (state.introPlayed[ic]) continue;
        var chI = state.song.introChords[ic];
        if (introLookRel >= chI.beat) {
          state.introPlayed[ic] = true;
          var offI = Math.max(0, ((chI.beat - lead) - state.songBeat) / beatsPerSec);
          SFX.playBackingChord(chI.notes, chI.dur / beatsPerSec, 0.72, offI);
        }
      }
    }

    // Play recognizable opening chorus motif teaser during the 3-second lead-in!
    if (state.guideEnabled && lookAheadBeat < 0 && SFX.playGuideMelodyNote) {
      var teaserRel = lookAheadBeat + lead;
      var teaserLimit = Math.max(2.0, lead - 0.35);
      for (var ti = 0; ti < state.notes.length; ti++) {
        var tn = state.notes[ti];
        if (tn.beat >= teaserLimit) break;
        if (state.teaserPlayed[ti]) continue;
        if (teaserRel >= tn.beat) {
          state.teaserPlayed[ti] = true;
          var offT = Math.max(0, ((tn.beat - lead) - state.songBeat) / beatsPerSec);
          var durT = Math.max(0.18, Math.min(1.6, tn.dur / beatsPerSec));
          SFX.playGuideMelodyNote(tn.midi, durT, songStyle, 0.76, offT, true);
          state.guideNotesPlayed += 1;
        }
      }
    }

    if (lookAheadBeat >= 0 && state.song.backing) {
      for (var bc = 0; bc < state.song.backing.length; bc++) {
        if (state.backingPlayed[bc]) continue;
        var chB = state.song.backing[bc];
        if (lookAheadBeat >= chB.beat) {
          state.backingPlayed[bc] = true;
          var offB = Math.max(0, (chB.beat - state.songBeat) / beatsPerSec);
          SFX.playBackingChord(chB.notes, chB.dur / beatsPerSec, 0.66, offB);
        }
      }
    }

    // Singing Melody Guide Track: keeps the real song melody singing loud & clear from beat 0 to end!
    if (state.guideEnabled && SFX.playGuideMelodyNote) {
      if (state.mode === 'rhythm' && lookAheadBeat >= 0) {
        for (var gi = 0; gi < state.notes.length; gi++) {
          if (state.guidePlayed[gi]) continue;
          var gn = state.notes[gi];
          if (lookAheadBeat >= gn.beat) {
            state.guidePlayed[gi] = true;
            var offG = Math.max(0, (gn.beat - state.songBeat) / beatsPerSec);
            var durG = Math.max(0.18, Math.min(3.2, gn.dur / beatsPerSec));
            // Blend gracefully underneath if player already struck this key cleanly; sing clearly otherwise!
            var gVel = (gn.state === 'hit' || gn.state === 'holding') ? 0.54 : 0.92;
            SFX.playGuideMelodyNote(gn.midi, durG, songStyle, gVel, offG, false);
            state.guideNotesPlayed += 1;
          }
        }
      } else if (state.mode === 'wait' && state.waitingOnNote && !state.waitingHoldResume) {
        for (var wi = 0; wi < state.notes.length; wi++) {
          if (state.notes[wi].state === 'pending') {
            if (!state.waitHintPlayed[wi]) {
              state.waitHintPlayed[wi] = true;
              var wn = state.notes[wi];
              var wDur = Math.max(0.24, Math.min(1.6, wn.dur / beatsPerSec));
              SFX.playGuideMelodyNote(wn.midi, wDur, songStyle, 0.72, 0, true);
              state.guideNotesPlayed += 1;
            }
            break;
          }
        }
      }
    }

    if (state.mode === 'rhythm') {
      var missBeatDelta = GOOD_WINDOW_SEC * beatsPerSec;
      for (var mi = 0; mi < state.notes.length; mi++) {
        var mn = state.notes[mi];
        if (mn.state === 'pending' && state.songBeat - mn.beat > missBeatDelta) {
          mn.state = 'missed';
          SFX.playMissThud(mn.midi);
          triggerJudge(LOC.judges.miss, '#fb7185', 0.0, false);
          if (state.phase !== 'playing') return;
        }
      }
    }

    if (!hasUnfinishedNotes() && state.songBeat >= state.song.melody.totalBeats + 0.9) {
      if (state.medleyActive) advanceMedleySong();
      else if (state.loopEnabled) restartLoopLap();
      else finishSong();
    }
  }

  function drawNoteSymbol(kd, cx, cy, fontSize, color, isOnKey) {
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 ' + fontSize + 'px -apple-system, sans-serif';
    if (!isCN()) { ctx.fillText(kd.pitch, cx, cy); return; }
    var yOffset = kd.hi ? 2 : 0;
    ctx.fillText(kd.jp, cx, cy + yOffset);
    if (kd.hi) {
      var dotR = Math.max(1.5, fontSize * 0.14);
      var dotX = kd.sharp ? cx - fontSize * 0.22 : cx;
      var dotY = cy - fontSize * 0.56 + (isOnKey ? 1 : 0);
      ctx.beginPath();
      ctx.arc(dotX, dotY, dotR, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Pre-allocated per-frame lookup maps (ZERO per-frame {} GC churn!)
  var _holdingSet = {};
  var _lookAheadSet = {};
  var _nextPreviewSet = {};
  function clearMap(obj) {
    for (var k in obj) {
      if (Object.prototype.hasOwnProperty.call(obj, k)) delete obj[k];
    }
  }

  function draw() {
    var w = state.w;
    var h = state.h;
    var hitY = state.hitY;
    var grads = state.grads;
    var st = getStageTheme();
    var ghostOn = isGhostMode();

    ctx.fillStyle = grads.bg || '#131630';
    ctx.fillRect(0, 0, w, h);

    var activeImg = stageImgReady[st.id] ? stageImgs[st.id] : (stageImgReady.vienna ? stageImgs.vienna : null);
    if (activeImg && activeImg.naturalWidth > 0 && hitY > 40) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, w, hitY);
      ctx.clip();
      var iw = activeImg.naturalWidth;
      var ih = activeImg.naturalHeight;
      var sc = Math.max(w / iw, hitY / ih);
      var dw = iw * sc;
      var dh = ih * sc;
      ctx.globalAlpha = 0.90;
      ctx.drawImage(activeImg, (w - dw) * 0.5, 0, dw, dh);
      ctx.globalAlpha = 1;
      ctx.fillStyle = st.scrim || 'rgba(10, 12, 26, 0.36)';
      ctx.fillRect(0, 0, w, hitY);
      // Stage-specific ambient atmosphere (zero per-frame allocations!)
      var amb = st.ambient || 'gold';
      var tAmb = state.pulsePhase * 0.14;
      for (var am = 0; am < 14; am++) {
        var fracX = ((am * 0.173 + Math.sin(tAmb * 0.7 + am * 1.9) * 0.04) % 1 + 1) % 1;
        var fracY = amb === 'sakura'
          ? (((am * 0.137 + tAmb * (0.09 + (am % 3) * 0.03)) % 1 + 1) % 1)
          : (((am * 0.137 - tAmb * (0.05 + (am % 3) * 0.02)) % 1 + 1) % 1);
        var ax = fracX * w;
        var ay = fracY * (hitY * 0.88);
        var tw = 0.35 + 0.55 * (0.5 + 0.5 * Math.sin(tAmb * 3.1 + am * 2.3));
        if (amb === 'sakura') {
          ctx.save();
          ctx.translate(ax, ay);
          ctx.rotate(tAmb * 1.2 + am);
          ctx.globalAlpha = 0.52 * tw;
          ctx.fillStyle = am % 2 === 0 ? '#fecdd3' : '#fb7185';
          ctx.beginPath();
          ctx.ellipse(0, 0, 2.4, 4.8, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else if (amb === 'cyber') {
          ctx.globalAlpha = 0.42 * tw;
          ctx.fillStyle = am % 2 === 0 ? '#38bdf8' : '#e879f9';
          ctx.fillRect(ax, ay, 2, 9 + (am % 3) * 4);
        } else if (amb === 'cosmos') {
          ctx.globalAlpha = 0.72 * tw;
          ctx.fillStyle = am % 3 === 0 ? '#fde047' : '#6ee7b7';
          ctx.beginPath();
          ctx.arc(ax, ay, 1.3 + (am % 3) * 0.7, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.globalAlpha = 0.38 * tw;
          ctx.fillStyle = '#fde68a';
          ctx.beginPath();
          ctx.arc(ax, ay, 1.4 + (am % 2) * 0.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      // Verified supporter silent hall chandelier aura (zero solicitation, activated strictly by verified host follow/action)
      if (state.supporterAura) {
        var auraPulse = 0.55 + 0.45 * Math.sin(tAmb * 2.2);
        ctx.globalAlpha = 0.14 * auraPulse;
        ctx.fillStyle = '#fde047';
        ctx.beginPath();
        ctx.moveTo(w * 0.18, 0);
        ctx.lineTo(w * 0.34, 0);
        ctx.lineTo(w * 0.56, hitY);
        ctx.lineTo(w * 0.04, hitY);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(w * 0.66, 0);
        ctx.lineTo(w * 0.82, 0);
        ctx.lineTo(w * 0.96, hitY);
        ctx.lineTo(w * 0.44, hitY);
        ctx.closePath();
        ctx.fill();
        ctx.globalAlpha = 0.68 * auraPulse;
        for (var sp = 0; sp < 6; sp++) {
          var sx = ((sp * 0.165 + 0.08 + Math.sin(tAmb + sp * 1.4) * 0.03) % 1) * w;
          var sy = ((sp * 0.14 + 0.06 + Math.cos(tAmb * 0.9 + sp) * 0.04) % 0.6) * hitY;
          ctx.beginPath();
          ctx.arc(sx, sy, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }
      ctx.restore();
    }

    if (state.feverGlow > 0.02 && grads.fever) {
      ctx.save();
      ctx.globalAlpha = state.feverGlow;
      ctx.fillStyle = grads.fever;
      ctx.fillRect(0, 0, w, hitY);
      ctx.restore();
    }

    var wkw = w / whiteKeys.length;
    for (var li = 0; li < whiteKeys.length; li++) {
      var lx = li * wkw;
      ctx.fillStyle = li % 2 === 0 ? 'rgba(255, 255, 255, 0.015)' : 'rgba(255, 255, 255, 0.032)';
      ctx.fillRect(lx, 0, wkw, hitY);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(lx, 0); ctx.lineTo(lx, hitY); ctx.stroke();
    }
    for (var bi = 0; bi < blackKeys.length; bi++) {
      var br = state.keyRects[blackKeys[bi].midi];
      ctx.fillStyle = 'rgba(7, 8, 18, 0.34)';
      ctx.fillRect(br.x, 0, br.w, hitY);
    }

    for (var bm in state.laneBeam) {
      if (!Object.prototype.hasOwnProperty.call(state.laneBeam, bm)) continue;
      var alpha = state.laneBeam[bm];
      var bkd = keyByMidi[Number(bm)];
      if (!bkd) continue;
      var bkr = state.keyRects[bkd.midi];
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = bkd.sharp ? grads.beamBlack : grads.beamWhite;
      ctx.fillRect(bkr.x, hitY * 0.22, bkr.w, hitY * 0.78);
      ctx.restore();
    }

    var pxPerBeat = Math.max(66, Math.min(104, hitY / 4.2));
    var minBeatVis = Math.floor(state.songBeat - 1);
    var maxBeatVis = Math.ceil(state.songBeat + hitY / pxPerBeat + 1);
    for (var gb = minBeatVis; gb <= maxBeatVis; gb++) {
      var gy = hitY - (gb - state.songBeat) * pxPerBeat;
      if (gy < 0 || gy > hitY) continue;
      ctx.strokeStyle = gb % 4 === 0 ? 'rgba(247, 201, 92, 0.20)' : 'rgba(255, 255, 255, 0.05)';
      ctx.lineWidth = gb % 4 === 0 ? 1.5 : 1;
      ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
    }

    // Ghost Pro Veil indicator band (cached gradient, ZERO per-frame allocations!)
    if (ghostOn && state.phase === 'playing' && grads.ghostVeil) {
      var veilTop = hitY * 0.58;
      ctx.fillStyle = grads.ghostVeil;
      ctx.fillRect(0, veilTop, w, hitY - veilTop);
    }

    if (state.combo >= 2 && state.phase === 'playing') {
      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = state.combo >= 12 ? 'rgba(253, 224, 71, 0.22)' : 'rgba(255, 244, 214, 0.16)';
      ctx.font = '900 54px -apple-system, sans-serif';
      ctx.fillText(String(state.combo), w * 0.5, hitY * 0.46);
      ctx.fillStyle = 'rgba(253, 230, 168, 0.24)';
      ctx.font = '800 12px -apple-system, sans-serif';
      ctx.fillText('COMBO', w * 0.5, hitY * 0.46 + 34);
      ctx.restore();
    }

    clearMap(_holdingSet);
    var holdingSet = _holdingSet;
    var anyHolding = false;
    for (var hsi = 0; hsi < state.notes.length; hsi++) {
      if (state.notes[hsi].state === 'holding') {
        holdingSet[state.notes[hsi].midi] = state.notes[hsi];
        anyHolding = true;
      }
    }

    var nextNote = findNextPendingNote();
    clearMap(_lookAheadSet);
    clearMap(_nextPreviewSet);
    var lookAheadSet = _lookAheadSet;
    var nextPreviewSet = _nextPreviewSet;
    // Suppress keyboard look-ahead spoilers during Ghost Pro so players truly read early & play by ear!
    if (!ghostOn && state.phase === 'playing' && nextNote && (nextNote.beat - state.songBeat) <= 2.4) {
      var firstBeat = nextNote.beat;
      var secondBeat = null;
      for (var la = nextNote.idx; la < state.notes.length; la++) {
        var ln = state.notes[la];
        if (ln.state !== 'pending') continue;
        if (Math.abs(ln.beat - firstBeat) <= 0.03) lookAheadSet[ln.midi] = true;
        else {
          if (secondBeat === null && (ln.beat - firstBeat) <= 2.0) secondBeat = ln.beat;
          if (secondBeat !== null && Math.abs(ln.beat - secondBeat) <= 0.03) nextPreviewSet[ln.midi] = true;
          else if (secondBeat !== null) break;
        }
      }
    }

    if (state.phase !== 'ready') {
      var pulse = 0.5 + 0.5 * Math.sin(state.pulsePhase);
      for (var ni = 0; ni < state.notes.length; ni++) {
        var note = state.notes[ni];
        if (note.state === 'hit') continue;

        var isHolding = note.state === 'holding';
        var rawBottom = hitY - (note.beat - state.songBeat) * pxPerBeat;
        var yTop = hitY - (note.endBeat - state.songBeat) * pxPerBeat;
        var yBottom = isHolding ? hitY : rawBottom;
        if (!note.isHold) {
          var tapH = Math.max(24, Math.min(34, note.dur * pxPerBeat - 4));
          yTop = yBottom - tapH;
        }
        if (yBottom < -24 || yTop > hitY + 24) continue;

        var nkd = keyByMidi[note.midi];
        if (!nkd) continue;
        var nkr = state.keyRects[note.midi];
        var pad = nkd.sharp ? 1 : 2.5;
        var nx = nkr.x + pad;
        var nw = Math.max(15, nkr.w - pad * 2);
        var isNext = isHolding || (nextNote && nextNote.idx === note.idx);
        var isMissed = note.state === 'missed';

        ctx.save();
        if (isMissed) {
          ctx.globalAlpha = 0.25;
        } else if (ghostOn && !isHolding) {
          var distFrac = Math.max(0, Math.min(1, (hitY - yBottom) / Math.max(1, hitY)));
          if (distFrac < 0.42) ctx.globalAlpha = Math.max(0.08, distFrac / 0.42);
        }

        if (note.isHold) {
          var capTop = Math.min(yBottom - 22, yTop + 5);
          var barH = Math.max(22, yBottom - capTop);
          var cx = nx + nw * 0.5;
          var ribbonW = Math.max(10, nw * 0.68);
          var ribbonX = cx - ribbonW * 0.5;

          if (isHolding) {
            ctx.shadowColor = nkd.sharp ? 'rgba(56, 189, 248, 0.95)' : 'rgba(253, 224, 71, 0.95)';
            ctx.shadowBlur = 14 + pulse * 6;
          } else if (isNext && !isMissed) {
            ctx.shadowColor = nkd.sharp ? 'rgba(96, 165, 250, 0.8)' : 'rgba(250, 204, 102, 0.85)';
            ctx.shadowBlur = 10;
          }

          roundRect(ribbonX, capTop, ribbonW, barH, 6);
          ctx.fillStyle = isHolding
            ? (nkd.sharp ? 'rgba(56, 189, 248, 0.70)' : 'rgba(253, 224, 71, 0.72)')
            : (nkd.sharp ? 'rgba(99, 102, 241, 0.46)' : (st.holdRibbon || 'rgba(245, 158, 11, 0.44)'));
          ctx.fill();

          ctx.shadowBlur = 0;
          var spineW = Math.max(3, ribbonW * 0.28);
          roundRect(cx - spineW * 0.5, capTop + 5, spineW, Math.max(6, barH - 14), 2);
          ctx.fillStyle = isHolding ? '#ffffff' : (nkd.sharp ? 'rgba(186, 230, 253, 0.85)' : 'rgba(254, 243, 199, 0.88)');
          ctx.fill();

          roundRect(ribbonX, capTop, ribbonW, barH, 6);
          ctx.strokeStyle = isHolding ? '#ffffff' : (nkd.sharp ? 'rgba(125, 211, 252, 0.85)' : (st.holdEdge || 'rgba(253, 224, 71, 0.84)'));
          ctx.lineWidth = isHolding ? 2 : 1.3;
          ctx.stroke();

          ctx.fillStyle = isHolding ? '#ffffff' : (nkd.sharp ? '#bae6fd' : (st.rail || '#fef08a'));
          var capSz = isHolding ? (6.2 + pulse * 1.8) : 5;
          ctx.beginPath();
          ctx.moveTo(cx, capTop - capSz + 2); ctx.lineTo(cx + capSz, capTop + 2);
          ctx.lineTo(cx, capTop + capSz + 2); ctx.lineTo(cx - capSz, capTop + 2);
          ctx.closePath(); ctx.fill();

          var headH = Math.min(26, barH);
          var headY = yBottom - headH;
          roundRect(nx, headY, nw, headH, 7);
          ctx.fillStyle = isHolding ? (nkd.sharp ? '#38bdf8' : '#fde047') : (nkd.sharp ? (st.sharpBase || '#4f46e5') : (st.noteBase || '#e58e26'));
          ctx.fill();
          roundRect(nx + 1, headY + 1, nw - 2, Math.max(9, headH * 0.54), 6);
          ctx.fillStyle = isHolding ? '#ffffff' : (nkd.sharp ? (st.sharpTop || '#818cf8') : (st.noteTop || '#fad066'));
          ctx.fill();
          roundRect(nx, headY, nw, headH, 7);
          ctx.strokeStyle = isNext ? '#ffffff' : 'rgba(255, 255, 255, 0.72)';
          ctx.lineWidth = isNext ? 2 : 1.2;
          ctx.stroke();

          if (!isHolding && note.dur >= 1.4 && barH >= 56 && ribbonW >= 24 && !nkd.sharp) {
            var lblTxt = LOC.holdLabel || 'HOLD';
            var lblY = capTop + Math.min(24, barH * 0.34);
            var pillW = Math.min(ribbonW - 2, Math.max(20, nw * 0.72));
            roundRect(cx - pillW * 0.5, lblY - 6.5, pillW, 13, 4);
            ctx.fillStyle = 'rgba(10, 12, 26, 0.72)';
            ctx.fill();
            ctx.fillStyle = '#fef9c3';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.font = '800 8px -apple-system, sans-serif';
            ctx.fillText(lblTxt, cx, lblY + 0.5);
          }

          drawNoteSymbol(nkd, cx, yBottom - headH * 0.48, nkd.sharp ? 9 : 11, (isHolding || !nkd.sharp) ? '#261408' : '#ffffff', false);
        } else {
          var sBarH = Math.max(24, yBottom - yTop);
          if (isNext && !isMissed) {
            ctx.shadowColor = nkd.sharp ? 'rgba(96, 165, 250, 0.9)' : 'rgba(250, 204, 102, 0.95)';
            ctx.shadowBlur = 11;
          }
          roundRect(nx, yTop, nw, sBarH, 7);
          ctx.fillStyle = nkd.sharp ? (st.sharpBase || '#4f46e5') : (st.noteBase || '#e58e26');
          ctx.fill();
          ctx.shadowBlur = 0;
          roundRect(nx + 1, yTop + 1, nw - 2, Math.max(10, sBarH * 0.56), 6);
          ctx.fillStyle = nkd.sharp ? (st.sharpTop || '#7c8cf8') : (st.noteTop || '#f8ca57');
          ctx.fill();
          roundRect(nx + 2, yTop + 2, nw - 4, Math.min(7, sBarH * 0.30), 4);
          ctx.fillStyle = 'rgba(255, 255, 255, 0.34)';
          ctx.fill();
          roundRect(nx, yTop, nw, sBarH, 7);
          ctx.strokeStyle = isNext ? '#ffffff' : (nkd.sharp ? 'rgba(224, 242, 254, 0.72)' : 'rgba(255, 248, 224, 0.72)');
          ctx.lineWidth = isNext ? 2 : 1.1;
          ctx.stroke();
          drawNoteSymbol(nkd, nx + nw * 0.5, yBottom - sBarH * 0.48, nkd.sharp ? 9 : 11, nkd.sharp ? '#ffffff' : '#261408', false);
        }
        ctx.restore();
      }
    }

    // Golden / Stage-Themed Hit Rail
    ctx.fillStyle = '#4a0e17';
    ctx.fillRect(0, hitY - 5, w, 7);
    ctx.fillStyle = st.rail || '#fde047';
    ctx.fillRect(0, hitY - 3, w, 3);
    if (state.hitRailGlow > 0.05 && grads.railGlow) {
      ctx.save();
      ctx.globalAlpha = state.hitRailGlow;
      ctx.fillStyle = grads.railGlow;
      ctx.fillRect(0, hitY - 16, w, 20);
      ctx.restore();
    }

    // Active Hold Twin Sonic Resonance Rings (drawn post-rail for crisp unclipped concentric geometry!)
    if (anyHolding && state.phase === 'playing') {
      var ringPulse = 0.5 + 0.5 * Math.sin(state.pulsePhase);
      for (var hrm in holdingSet) {
        if (!Object.prototype.hasOwnProperty.call(holdingSet, hrm)) continue;
        var hkd = keyByMidi[Number(hrm)];
        var hkr = state.keyRects[Number(hrm)];
        if (!hkd || !hkr) continue;
        var hcx = hkr.x + hkr.w * 0.5;
        ctx.save();
        ctx.strokeStyle = hkd.sharp ? '#7dd3fc' : '#fef08a';
        ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.arc(hcx, hitY - 2, 10 + ringPulse * 6, 0, Math.PI * 2); ctx.stroke();
        ctx.globalAlpha = 0.45 * (1 - ringPulse * 0.5);
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(hcx, hitY - 2, 18 + ringPulse * 9, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      }
    }

    // Top canopy scrim masks incoming notes smoothly beneath the top status pill (zero HUD collision!)
    if (state.phase === 'playing' && grads.topFade) {
      ctx.fillStyle = grads.topFade;
      ctx.fillRect(0, 0, w, 44);
    }

    // Progress bar
    var prog = Math.max(0, Math.min(1, state.songBeat / Math.max(1, state.song.melody.totalBeats)));
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.fillRect(0, 0, w, 3.5);
    ctx.fillStyle = st.noteCol || state.song.accent || '#f7c95c';
    ctx.fillRect(0, 0, w * prog, 3.5);

    // Unified Single-Row Top Status Pill (Medley Hearts integrated cleanly into top y=8 bar - ZERO lane overlap!)
    if (state.phase === 'playing' && state.songBeat < 0) {
      var remainBeats = Math.ceil(-state.songBeat);
      var leadY = (uiDuelHud && !uiDuelHud.classList.contains('is-hidden')) ? 54 : 8;
      ctx.save();
      var cw = Math.min(w - 24, 248);
      roundRect(w * 0.5 - cw * 0.5, leadY, cw, 42, 13);
      ctx.fillStyle = 'rgba(12, 14, 30, 0.90)';
      ctx.fill();
      ctx.strokeStyle = state.medleyActive ? '#fb7185' : (st.rail || 'rgba(247, 201, 92, 0.65)');
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = state.medleyActive ? '#ffe4e6' : '#fde6a8';
      ctx.font = '700 10px -apple-system, sans-serif';
      var leadHead = LOC.leadInLabel;
      if (state.medleyActive) {
        var hIntro = '';
        for (var mhi = 0; mhi < 3; mhi++) hIntro += mhi < state.medleyHearts ? '♥' : '♡';
        leadHead = hIntro + ' · #' + (state.medleyCleared + 1) + ' · ' + state.medleySpeed.toFixed(2) + 'x';
      }
      ctx.fillText(leadHead, w * 0.5, leadY + 12);
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 17px -apple-system, sans-serif';
      ctx.fillText(String(Math.max(1, remainBeats)), w * 0.5, leadY + 30);
      ctx.restore();
    } else if (state.phase === 'playing') {
      ctx.save();
      var pillText = state.mode === 'wait'
        ? (state.waitingHoldResume ? (LOC.waitHoldHint || LOC.waitHint) : LOC.waitHint)
        : (ghostOn ? (LOC.ghostHint || LOC.rhythmHint) : LOC.rhythmHint);
      var pillColor = ghostOn ? '#e9d5ff' : 'rgba(255, 236, 206, 0.88)';
      var pillBorder = ghostOn ? 'rgba(192, 132, 252, 0.55)' : 'rgba(247, 201, 92, 0.28)';
      var pillBg = 'rgba(10, 12, 26, 0.88)';
      if (state.medleyActive) {
        var mHearts = '';
        for (var mh = 0; mh < 3; mh++) mHearts += mh < state.medleyHearts ? '♥' : '♡';
        var mPrefix = mHearts + ' #' + (state.medleyCleared + 1) + ' · ' + state.medleySpeed.toFixed(2) + 'x';
        pillBg = 'rgba(64, 12, 30, 0.92)';
        pillBorder = '#fb7185';
        pillColor = '#ffe4e6';
        if (anyHolding && !state.waitingHoldResume) {
          pillText = mPrefix + ' · ' + (LOC.holdingHint || 'HOLD') + (state.combo >= 2 ? ' · ' + state.combo : '');
          pillColor = '#fde047'; pillBorder = '#fde047';
        } else if (state.judgePop) {
          pillText = mPrefix + ' · ' + state.judgePop.text + (state.combo >= 2 ? ' · ' + state.combo : '');
          pillColor = state.judgePop.color; pillBorder = state.judgePop.color;
        } else if (state.combo >= 2) {
          pillText = mPrefix + ' · ' + state.combo + ' COMBO';
        } else {
          pillText = mPrefix;
        }
      } else if (anyHolding && !state.waitingHoldResume) {
        pillText = (LOC.holdingHint || 'SUSTAINING') + (state.combo >= 2 ? '  ·  ' + state.combo + ' COMBO' : '');
        pillColor = '#fde047';
        pillBorder = '#fde047';
      } else if (state.waitingHoldResume) {
        pillColor = '#fb923c'; pillBorder = '#fb923c';
      } else if (state.judgePop) {
        pillText = state.judgePop.text + (state.combo >= 2 ? '  ·  ' + state.combo + ' COMBO' : '');
        pillColor = state.judgePop.color; pillBorder = state.judgePop.color;
      } else if (state.songBeat >= 0 && state.songBeat < 0.7) {
        pillText = LOC.leadInGo; pillColor = '#fde047'; pillBorder = '#fde047';
      } else if (state.combo >= 2) {
        pillText = state.combo + ' COMBO'; pillColor = '#fde6a8'; pillBorder = 'rgba(247, 201, 92, 0.45)';
      }
      ctx.font = '800 10.5px -apple-system, sans-serif';
      var hw = Math.min(w - 16, ctx.measureText(pillText).width + 22);
      var pillTop = (uiDuelHud && !uiDuelHud.classList.contains('is-hidden')) ? 54 : 7;
      roundRect(w * 0.5 - hw * 0.5, pillTop, hw, 23, 11.5);
      ctx.fillStyle = pillBg;
      ctx.fill();
      ctx.strokeStyle = pillBorder;
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = pillColor;
      ctx.fillText(pillText, w * 0.5, pillTop + 11.5);
      ctx.restore();
    }

    // Physical 3D White Keys
    for (var wi = 0; wi < whiteKeys.length; wi++) {
      var wk = whiteKeys[wi];
      var wr = state.keyRects[wk.midi];
      var pressed = (state.pressedMap[wk.midi] || 0) > 0;
      var flash = state.keyFlash[wk.midi];
      var isHoldingKey = !!holdingSet[wk.midi];
      var isTarget = isHoldingKey || !!lookAheadSet[wk.midi];
      var isNextPreview = !isTarget && !!nextPreviewSet[wk.midi];
      var dep = pressed ? 4 : 0;

      roundRect(wr.x + 1, wr.y + dep, wr.w - 2, wr.h - 3 - dep, 6);
      ctx.fillStyle = isHoldingKey ? grads.whiteHolding : (pressed ? grads.whitePressed : (isTarget ? grads.whiteTarget : grads.whiteIdle));
      ctx.fill();
      if (flash) {
        ctx.save(); ctx.globalAlpha = flash.alpha * 0.42; ctx.fillStyle = flash.color; ctx.fill(); ctx.restore();
      }
      ctx.strokeStyle = isHoldingKey ? '#fde047' : (isTarget ? '#f59e0b' : 'rgba(40, 32, 24, 0.35)');
      ctx.lineWidth = isHoldingKey ? 2.2 : (isTarget ? 1.8 : 1);
      ctx.stroke();
      ctx.fillStyle = pressed || isHoldingKey ? '#d9a441' : '#bfb39e';
      ctx.fillRect(wr.x + 2, wr.y + wr.h - 7, wr.w - 4, 4);

      if (isHoldingKey) {
        ctx.fillStyle = '#92400e';
        ctx.beginPath(); ctx.arc(wr.x + wr.w * 0.5, wr.y + wr.h - 49, 5.4, 0, Math.PI * 2); ctx.fill();
      } else if (isTarget) {
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath(); ctx.arc(wr.x + wr.w * 0.5, wr.y + wr.h - 49, 4.8, 0, Math.PI * 2); ctx.fill();
      } else if (isNextPreview) {
        ctx.strokeStyle = 'rgba(245, 158, 11, 0.58)'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(wr.x + wr.w * 0.5, wr.y + wr.h - 49, 4.0, 0, Math.PI * 2); ctx.stroke();
      }
      drawNoteSymbol(wk, wr.x + wr.w * 0.5, wr.y + wr.h - 26, 11, pressed || isTarget ? '#5c2d0c' : '#3a2c22', true);
      ctx.fillStyle = 'rgba(72, 58, 46, 0.55)';
      ctx.font = '600 8px -apple-system, sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(w >= 460 ? (wk.name + ' · ' + wk.kb) : wk.name, wr.x + wr.w * 0.5, wr.y + wr.h - 12);
    }

    // Physical 3D Black Keys
    for (var bki = 0; bki < blackKeys.length; bki++) {
      var bk = blackKeys[bki];
      var bkr2 = state.keyRects[bk.midi];
      var bPressed = (state.pressedMap[bk.midi] || 0) > 0;
      var bFlash = state.keyFlash[bk.midi];
      var bHolding = !!holdingSet[bk.midi];
      var bTarget = bHolding || !!lookAheadSet[bk.midi];
      var bNextPreview = !bTarget && !!nextPreviewSet[bk.midi];
      var bDep = bPressed ? 3 : 0;

      ctx.fillStyle = 'rgba(0, 0, 0, 0.36)';
      roundRect(bkr2.x + 2, bkr2.y + 4, bkr2.w, bkr2.h, 5); ctx.fill();
      roundRect(bkr2.x, bkr2.y + bDep, bkr2.w, bkr2.h - bDep, 5);
      ctx.fillStyle = (bPressed || bHolding) ? grads.blackPressed : (bTarget ? grads.blackTarget : grads.blackIdle);
      ctx.fill();
      if (bFlash) {
        ctx.save(); ctx.globalAlpha = bFlash.alpha * 0.46; ctx.fillStyle = bFlash.color; ctx.fill(); ctx.restore();
      }
      ctx.strokeStyle = bHolding ? '#ffffff' : (bTarget ? '#7dd3fc' : 'rgba(255, 255, 255, 0.14)');
      ctx.lineWidth = bHolding ? 2.0 : (bTarget ? 1.6 : 1);
      ctx.stroke();
      roundRect(bkr2.x + 3, bkr2.y + 4 + bDep, bkr2.w - 6, bkr2.h * 0.65, 3);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.07)'; ctx.fill();

      if (bTarget) {
        ctx.fillStyle = bHolding ? '#ffffff' : '#7dd3fc';
        ctx.beginPath(); ctx.arc(bkr2.x + bkr2.w * 0.5, bkr2.y + bkr2.h - 26, 3.8, 0, Math.PI * 2); ctx.fill();
      } else if (bNextPreview) {
        ctx.strokeStyle = 'rgba(125, 211, 252, 0.6)'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(bkr2.x + bkr2.w * 0.5, bkr2.y + bkr2.h - 26, 3.2, 0, Math.PI * 2); ctx.stroke();
      }
      drawNoteSymbol(bk, bkr2.x + bkr2.w * 0.5, bkr2.y + bkr2.h - 11, 8, bTarget || bPressed ? '#ffffff' : 'rgba(226, 232, 240, 0.78)', true);
      if (w >= 460) {
        ctx.fillStyle = 'rgba(226, 232, 240, 0.48)';
        ctx.font = '700 8px -apple-system, sans-serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(bk.kb, bkr2.x + bkr2.w * 0.5, bkr2.y + 13);
      }
    }

    // Ripples & Particles
    for (var rpi = 0; rpi < state.ripples.length; rpi++) {
      var rr = state.ripples[rpi];
      ctx.save(); ctx.globalAlpha = Math.max(0, rr.life * 0.65); ctx.strokeStyle = rr.color; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(rr.x, rr.y, rr.r, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
    }
    for (var pti = 0; pti < state.particles.length; pti++) {
      var pt = state.particles[pti];
      ctx.save(); ctx.globalAlpha = Math.max(0, pt.life); ctx.fillStyle = pt.color;
      if (pt.glyph) {
        ctx.font = '700 13px -apple-system, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(pt.glyph, pt.x, pt.y);
      } else {
        ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }
  }

  function loop(nowMs) {
    state.rafId = null;
    if (typeof document !== 'undefined' && document.hidden) return;
    if (!state.lastFrameMs) state.lastFrameMs = nowMs;
    var dt = Math.min(0.05, Math.max(0.001, (nowMs - state.lastFrameMs) / 1000));
    state.lastFrameMs = nowMs;
    update(dt);
    draw();
    state.rafId = global.requestAnimationFrame(loop);
  }

  function startLoop() {
    if (typeof document !== 'undefined' && document.hidden) return;
    if (state.rafId !== null) return;
    state.lastFrameMs = 0;
    state.rafId = global.requestAnimationFrame(loop);
  }

  function stopLoop() {
    if (state.rafId !== null) { global.cancelAnimationFrame(state.rafId); state.rafId = null; }
  }

  // ==================== POINTER & KEYBOARD INPUT ====================
  function clientToCanvas(clientX, clientY) {
    var rect = state.canvasRect || canvas.getBoundingClientRect();
    if (!rect || rect.width <= 0 || rect.height <= 0) return null;
    return { x: (clientX - rect.left) * (state.w / rect.width), y: (clientY - rect.top) * (state.h / rect.height) };
  }

  function handlePointerStart(id, clientX, clientY) {
    if (isModalOpen()) return;
    var pt = clientToCanvas(clientX, clientY);
    if (!pt) return;
    var midi = hitTestKeyboard(pt.x, pt.y);
    if (midi !== null) {
      if (state.pointerKeys[id] != null) releaseKeyMidi(state.pointerKeys[id]);
      state.pointerKeys[id] = midi;
      holdKeyMidi(midi);
      pressKey(midi, false);
    }
  }

  function handlePointerMove(id, clientX, clientY) {
    if (!Object.prototype.hasOwnProperty.call(state.pointerKeys, id) || isModalOpen()) return;
    var pt = clientToCanvas(clientX, clientY);
    if (!pt) return;
    var prev = state.pointerKeys[id];
    // Hold-Key Anti-Jitter Lock: small finger micro-wobble on mobile never drops an active long hold!
    if (prev != null && state.phase === 'playing' && !state.paused) {
      var activeHold = findActiveHoldingNote(prev);
      var prevRect = state.keyRects[prev];
      if (activeHold && prevRect) {
        var marginX = prevRect.w * 0.38;
        if (pt.x >= prevRect.x - marginX && pt.x <= prevRect.x + prevRect.w + marginX && pt.y >= prevRect.y - 34) {
          return;
        }
      }
    }
    var midi = hitTestKeyboard(pt.x, pt.y);
    if (midi !== prev) {
      if (prev != null) releaseKeyMidi(prev);
      state.pointerKeys[id] = midi;
      if (midi !== null) { holdKeyMidi(midi); pressKey(midi, true); }
    }
  }

  function handlePointerEnd(id) {
    if (Object.prototype.hasOwnProperty.call(state.pointerKeys, id)) {
      if (state.pointerKeys[id] != null) releaseKeyMidi(state.pointerKeys[id]);
      delete state.pointerKeys[id];
    }
  }

  canvas.addEventListener('contextmenu', function (ev) { ev.preventDefault(); });
  canvas.addEventListener('gesturestart', function (ev) { ev.preventDefault(); });

  if (global.PointerEvent) {
    canvas.addEventListener('pointerdown', function (ev) {
      if (ev.pointerType === 'mouse' && ev.button !== 0) return;
      ev.preventDefault();
      try { canvas.setPointerCapture(ev.pointerId); } catch (e) {}
      handlePointerStart('p_' + ev.pointerId, ev.clientX, ev.clientY);
    });
    canvas.addEventListener('pointermove', function (ev) {
      if (Object.prototype.hasOwnProperty.call(state.pointerKeys, 'p_' + ev.pointerId)) {
        ev.preventDefault();
        handlePointerMove('p_' + ev.pointerId, ev.clientX, ev.clientY);
      }
    });
    canvas.addEventListener('pointerup', function (ev) { handlePointerEnd('p_' + ev.pointerId); });
    canvas.addEventListener('pointercancel', function (ev) { handlePointerEnd('p_' + ev.pointerId); });
    canvas.addEventListener('lostpointercapture', function (ev) { handlePointerEnd('p_' + ev.pointerId); });
    global.addEventListener('pointerup', function (ev) { handlePointerEnd('p_' + ev.pointerId); });
    global.addEventListener('pointercancel', function (ev) { handlePointerEnd('p_' + ev.pointerId); });
  } else {
    canvas.addEventListener('touchstart', function (ev) {
      state.lastTouchMs = Date.now(); ev.preventDefault();
      for (var i = 0; i < ev.changedTouches.length; i++) handlePointerStart('t_' + ev.changedTouches[i].identifier, ev.changedTouches[i].clientX, ev.changedTouches[i].clientY);
    }, false);
    canvas.addEventListener('touchmove', function (ev) {
      state.lastTouchMs = Date.now(); ev.preventDefault();
      for (var i = 0; i < ev.changedTouches.length; i++) handlePointerMove('t_' + ev.changedTouches[i].identifier, ev.changedTouches[i].clientX, ev.changedTouches[i].clientY);
    }, false);
    var endTouch = function (ev) {
      state.lastTouchMs = Date.now();
      for (var i = 0; i < ev.changedTouches.length; i++) handlePointerEnd('t_' + ev.changedTouches[i].identifier);
    };
    canvas.addEventListener('touchend', endTouch, false);
    canvas.addEventListener('touchcancel', endTouch, false);
    canvas.addEventListener('mousedown', function (ev) {
      if (Date.now() - state.lastTouchMs < 500) return;
      ev.preventDefault(); handlePointerStart('m_0', ev.clientX, ev.clientY);
    });
    global.addEventListener('mousemove', function (ev) {
      if (Object.prototype.hasOwnProperty.call(state.pointerKeys, 'm_0')) handlePointerMove('m_0', ev.clientX, ev.clientY);
    });
    global.addEventListener('mouseup', function () { handlePointerEnd('m_0'); });
  }

  var CODE_TO_CHAR = {
    Semicolon: ';', Comma: ',', Period: '.', Slash: '/', Quote: "'",
    BracketLeft: '[', BracketRight: ']', Minus: '-', Equal: '=', Space: ' '
  };

  function resolveKbKey(ev) {
    if (!ev) return '';
    var code = ev.code ? String(ev.code) : '';
    if (code) {
      if (code.indexOf('Key') === 0 && code.length === 4) return code.charAt(3).toLowerCase();
      if (code.indexOf('Digit') === 0 && code.length === 6) return code.charAt(5);
      if (Object.prototype.hasOwnProperty.call(CODE_TO_CHAR, code)) return CODE_TO_CHAR[code];
    }
    return ev.key ? String(ev.key).toLowerCase() : '';
  }

  global.addEventListener('blur', function () { clearAllPressedKeys(false); });
  global.addEventListener('keydown', function (ev) {
    if (ev.repeat || ev.ctrlKey || ev.metaKey || ev.altKey || isModalOpen()) return;
    var k = resolveKbKey(ev);
    var midi = keyByKb[k];
    if (midi !== undefined && state.kbHeld[k] === undefined) {
      state.kbHeld[k] = midi;
      holdKeyMidi(midi);
      pressKey(midi, false);
    }
  });
  global.addEventListener('keyup', function (ev) {
    var k = resolveKbKey(ev);
    if (state.kbHeld[k] !== undefined) {
      releaseKeyMidi(state.kbHeld[k]);
      delete state.kbHeld[k];
    }
  });

  // ==================== 3-TAB CONCERT STUDIO MODAL ====================
  function showSbToast(msg) {
    if (!sbToast) return;
    sbToast.textContent = msg;
    sbToast.classList.remove('is-hidden');
  }

  function renderStudioModal() {
    var totalSt = getTotalStars();
    var spCount = Object.keys(meta.spSongs).length;
    sbTitle.textContent = LOC.songbookTitle;
    if (sbSub) sbSub.textContent = LOC.rankPillFmt(getVirtuosoRankName(), totalSt, MAX_STARS_TOTAL) + ' · ' + LOC.coinFmt(meta.coins);
    btnSbClose.textContent = LOC.closeText;
    if (tabSbSongs) { tabSbSongs.textContent = LOC.studioTabs.songs; tabSbSongs.classList.toggle('is-active', state.studioTab === 'songs'); }
    if (tabSbStudio) { tabSbStudio.textContent = LOC.studioTabs.studio; tabSbStudio.classList.toggle('is-active', state.studioTab === 'studio'); }
    if (tabSbBounties && tabSbBounties.childNodes[0]) {
      tabSbBounties.childNodes[0].nodeValue = LOC.studioTabs.bounties;
      tabSbBounties.classList.toggle('is-active', state.studioTab === 'bounties');
    }
    syncStudioHud();

    var isSongs = state.studioTab === 'songs';
    if (sbProgress) {
      sbProgress.textContent = LOC.sbProgressFmt(spCount, SONGS.length, totalSt, MAX_STARS_TOTAL);
      sbProgress.classList.toggle('is-hidden', !isSongs);
    }
    if (sbChartRow) sbChartRow.classList.toggle('is-hidden', !isSongs);
    if (sbCats) sbCats.classList.toggle('is-hidden', !isSongs);
    clearEl(sbList);

    if (isSongs) {
      // 3 Mastery Chart Modes (Beat 1.0x / Turbo 1.25x / Ghost Pro)
      clearEl(sbChartRow);
      for (var chI = 0; chI < STUDIO.CHARTS.length; chI++) {
        (function (ch) {
          var cb = mkEl('button', 'sb-chart-btn' + (state.studioChartId === ch.id ? ' is-active' : ''), locName(ch));
          cb.type = 'button';
          cb.addEventListener('click', function () {
            state.studioChartId = ch.id;
            renderStudioModal();
          });
          sbChartRow.appendChild(cb);
        })(STUDIO.CHARTS[chI]);
      }

      // Categories
      var catOrder = [];
      for (var ck in LOC.cats) {
        if (Object.prototype.hasOwnProperty.call(LOC.cats, ck)) catOrder.push(ck);
      }
      if (catOrder.indexOf(state.activeCat) < 0) state.activeCat = 'all';
      clearEl(sbCats);
      for (var ci = 0; ci < catOrder.length; ci++) {
        (function (cid) {
          var b = mkEl('button', 'sb-cat' + (state.activeCat === cid ? ' is-active' : ''), LOC.cats[cid]);
          b.type = 'button';
          b.addEventListener('click', function () { state.activeCat = cid; renderStudioModal(); });
          sbCats.appendChild(b);
        })(catOrder[ci]);
      }

      // Medley Marathon Banner at top of Songbook!
      var mCard = mkEl('div', 'medley-banner-card');
      var mInf = mkEl('div', 'medley-banner-info');
      mInf.appendChild(mkEl('div', 'medley-banner-title', LOC.medleyCardTitle));
      mInf.appendChild(mkEl('div', 'medley-banner-sub', LOC.medleyCardSub));
      var mBtn = mkEl('button', 'studio-btn is-ready', LOC.medleyGoBtn);
      mBtn.type = 'button';
      mBtn.addEventListener('click', startMedley);
      mCard.appendChild(mInf); mCard.appendChild(mBtn);
      sbList.appendChild(mCard);

      // 40 Songs List with per-chart Stars!
      for (var si = 0; si < SONGS.length; si++) {
        var s = SONGS[si];
        if (state.activeCat !== 'all' && s.cat !== state.activeCat) continue;
        (function (songObj, idx) {
          var row = mkEl('div', 'sb-item' + (idx === state.songIdx ? ' is-current' : ''));
          var main = mkEl('div', 'sb-item-main');
          main.appendChild(mkEl('div', 'sb-item-name', songTitle(songObj)));
          main.appendChild(mkEl('div', 'sb-item-meta', songTag(songObj) + ' · ' + songObj.bpm + ' BPM'));

          var right = mkEl('div', 'sb-item-right');
          if (idx === DAILY_SONG_IDX) right.appendChild(mkEl('span', 'sb-daily-dot', LOC.dailyBadge));
          var rec = getChartRecord(songObj.id, state.studioChartId);
          var stN = rec ? rec.stars : 0;
          var starStr = (stN >= 1 ? '★' : '☆') + (stN >= 2 ? '★' : '☆') + (stN >= 3 ? '★' : '☆');
          right.appendChild(mkEl('span', 'sb-stars', starStr));
          if (rec) right.appendChild(mkEl('span', 'sb-rank', rec.rank));
          right.appendChild(mkEl('span', 'sb-diff', LOC.diffLabels[songObj.diff]));

          row.appendChild(main); row.appendChild(right);
          row.addEventListener('click', function () {
            state.mode = 'rhythm';
            state.speedIdx = state.studioChartId === 'turbo' ? 2 : (state.studioChartId === 'ghost' ? 3 : 1);
            syncToolbarText();
            loadSong(idx, true, false);
          });
          sbList.appendChild(row);
        })(s, si);
      }
    } else if (state.studioTab === 'studio') {
      // Daily Hook card inside Studio
      var todayS = getLocalDayNum();
      var doneS = meta.lastDailyDayNum === todayS;
      var stS = getActiveDailyStreak();
      sbList.appendChild(mkEl('div', 'daily-hook-bar' + (doneS ? ' is-done' : ''), doneS ? LOC.dailyHookDoneFmt(stS) : LOC.dailyHookOpenFmt(stS)));

      sbList.appendChild(mkEl('div', 'studio-sec-title', LOC.studioSecTimbres));
      for (var ti = 0; ti < STUDIO.TIMBRES.length; ti++) {
        (function (tm) {
          var owned = !!meta.unlockedTimbres[tm.id];
          var eq = meta.equippedTimbre === tm.id;
          var canBuy = !owned && meta.coins >= tm.cost;
          var row = mkEl('div', 'studio-row' + (eq ? ' is-equipped' : ''));
          var inf = mkEl('div', 'studio-info');
          inf.appendChild(mkEl('div', 'studio-name', locName(tm)));
          inf.appendChild(mkEl('div', 'studio-desc', locDesc(tm)));
          var lbl = eq ? LOC.studioOwned : (owned ? LOC.studioEquip : LOC.studioUnlockFmt(tm.cost));
          var btn = mkEl('button', 'studio-btn' + (eq ? ' is-done' : (owned || canBuy ? ' is-ready' : '')), lbl);
          btn.type = 'button';
          btn.disabled = eq || (!owned && !canBuy);
          btn.addEventListener('click', function () {
            SFX.unlock();
            if (!owned) {
              if (meta.coins < tm.cost) { showSbToast(LOC.studioLackCoins); return; }
              meta.coins -= tm.cost;
              meta.unlockedTimbres[tm.id] = true;
            }
            meta.equippedTimbre = tm.id;
            SFX.setTimbre(tm.id);
            SFX.playNote(72, 0.82, 0.65, true);
            saveMeta();
            syncToolbarText();
            renderStudioModal();
          });
          row.appendChild(inf); row.appendChild(btn);
          sbList.appendChild(row);
        })(STUDIO.TIMBRES[ti]);
      }

      sbList.appendChild(mkEl('div', 'studio-sec-title', LOC.studioSecStages));
      for (var sti = 0; sti < STUDIO.STAGES.length; sti++) {
        (function (sg) {
          var owned = !!meta.unlockedStages[sg.id];
          var eq = meta.equippedStage === sg.id;
          var canBuy = !owned && meta.coins >= sg.cost;
          var row = mkEl('div', 'studio-row' + (eq ? ' is-equipped' : ''));
          var inf = mkEl('div', 'studio-info');
          inf.appendChild(mkEl('div', 'studio-name', locName(sg)));
          inf.appendChild(mkEl('div', 'studio-desc', locDesc(sg)));
          var sw = mkEl('div', 'studio-swatch');
          sw.style.background = 'linear-gradient(90deg, ' + (sg.bgA || '#0c0e20') + ' 0%, ' + (sg.noteCol || '#f59e0b') + ' 55%, ' + (sg.rail || '#fde047') + ' 100%)';
          inf.appendChild(sw);
          var lbl = eq ? LOC.studioOwned : (owned ? LOC.studioEquip : LOC.studioUnlockFmt(sg.cost));
          var btn = mkEl('button', 'studio-btn' + (eq ? ' is-done' : (owned || canBuy ? ' is-ready' : '')), lbl);
          btn.type = 'button';
          btn.disabled = eq || (!owned && !canBuy);
          btn.addEventListener('click', function () {
            SFX.unlock();
            if (!owned) {
              if (meta.coins < sg.cost) { showSbToast(LOC.studioLackCoins); return; }
              meta.coins -= sg.cost;
              meta.unlockedStages[sg.id] = true;
            }
            meta.equippedStage = sg.id;
            saveMeta();
            rebuildStaticCache();
            draw();
            SFX.playNote(76, 0.78, 0.55, true);
            renderStudioModal();
          });
          row.appendChild(inf); row.appendChild(btn);
          sbList.appendChild(row);
        })(STUDIO.STAGES[sti]);
      }
    } else {
      // 20 Claimable Bounties Tab
      for (var bi = 0; bi < STUDIO.BOUNTIES.length; bi++) {
        (function (b) {
          var prog = Math.min(b.target, getBountyProgress(b));
          var claimed = !!meta.claimedBounties[b.id];
          var ready = !claimed && prog >= b.target;
          var row = mkEl('div', 'studio-row');
          var inf = mkEl('div', 'studio-info');
          inf.appendChild(mkEl('div', 'studio-name', locName(b)));
          inf.appendChild(mkEl('div', 'studio-desc', locDesc(b)));
          inf.appendChild(mkEl('div', 'studio-prog', prog + ' / ' + b.target));
          var lbl = claimed ? LOC.studioClaimed : (ready ? LOC.studioClaimFmt(b.notes) : LOC.studioLockedFmt(b.notes));
          var btn = mkEl('button', 'studio-btn' + (ready ? ' is-ready' : (claimed ? ' is-done' : '')), lbl);
          btn.type = 'button';
          btn.disabled = !ready;
          if (ready) {
            btn.addEventListener('click', function () {
              SFX.unlock();
              SFX.playFanfare(true);
              meta.claimedBounties[b.id] = true;
              meta.coins += b.notes;
              saveMeta();
              renderStudioModal();
            });
          }
          row.appendChild(inf); row.appendChild(btn);
          sbList.appendChild(row);
        })(STUDIO.BOUNTIES[bi]);
      }
    }
  }

  function openSongbook(tabName) {
    SFX.unlock();
    if (tabName) state.studioTab = tabName;
    if (sbToast) sbToast.classList.add('is-hidden');
    SFX.cancelPending();
    if (SFX.stopAllVoices) SFX.stopAllVoices(false);
    else if (SFX.stopBackingVoices) SFX.stopBackingVoices(false);
    if (state.phase === 'playing') {
      clearAllPressedKeys(true);
      state.paused = true;
    } else {
      clearAllPressedKeys(false);
    }
    renderStudioModal();
    modalSongbook.classList.remove('is-hidden');
  }

  function closeSongbook() {
    modalSongbook.classList.add('is-hidden');
    if (state.phase === 'playing') {
      state.paused = false;
      state.resumeGrace = 0.45;
      state.lastFrameMs = 0;
    }
  }

  function syncToolbarText() {
    btnShuffle.textContent = LOC.shuffleBtn;
    if (btnSongbook && btnSongbook.childNodes[0]) btnSongbook.childNodes[0].nodeValue = LOC.songbookBtn;
    if (btnGuide) {
      btnGuide.textContent = state.guideEnabled ? (LOC.guideOn || 'Melody') : (LOC.guideOff || 'Band');
      btnGuide.classList.toggle('is-active', state.guideEnabled);
    }
    btnLoop.textContent = state.loopEnabled ? LOC.loopOn : LOC.loopOff;
    btnLoop.classList.toggle('is-active', state.loopEnabled);

    btnMode.textContent = state.mode === 'wait' ? LOC.modeWait : LOC.modeRhythm;
    btnMode.classList.toggle('is-active', state.mode === 'wait');
    btnMode.classList.toggle('is-blue', state.mode !== 'wait');

    var prof = currentSpeedProfile();
    btnSpeed.textContent = state.medleyActive ? (state.medleySpeed.toFixed(2) + 'x') : prof.label;
    btnSpeed.classList.toggle('is-ghost', !state.medleyActive && !!prof.ghost);
    btnTimbre.textContent = LOC.timbres[meta.equippedTimbre] || LOC.timbres.grand;
    btnStart.textContent = LOC.startBtn;
    if (btnPreview) btnPreview.textContent = LOC.previewBtn || 'Listen';
    if (btnMedley) btnMedley.textContent = LOC.medleyShortBtn || LOC.medleyBtn;
    btnReadyShuffle.textContent = LOC.openSongbookBtn;
    syncStudioHud();
  }

  btnMute.addEventListener('click', function () {
    var next = !SFX.isMuted();
    SFX.setMuted(next);
    iconSoundOn.classList.toggle('is-hidden', next);
    iconSoundOff.classList.toggle('is-hidden', !next);
  });

  btnSongPill.addEventListener('click', function () { openSongbook('songs'); });
  btnSongbook.addEventListener('click', function () { openSongbook(countClaimableBounties() > 0 ? 'bounties' : 'songs'); });
  btnSbClose.addEventListener('click', closeSongbook);
  if (tabSbSongs) tabSbSongs.addEventListener('click', function () { state.studioTab = 'songs'; renderStudioModal(); });
  if (tabSbStudio) tabSbStudio.addEventListener('click', function () { state.studioTab = 'studio'; renderStudioModal(); });
  if (tabSbBounties) tabSbBounties.addEventListener('click', function () { state.studioTab = 'bounties'; renderStudioModal(); });

  btnShuffle.addEventListener('click', function () { SFX.unlock(); shuffleSong(true); });
  btnReadyShuffle.addEventListener('click', function () {
    shuffleSong(false);
    if (SFX.playSongMelodyPreview && state.song) {
      SFX.playSongMelodyPreview(state.song, resolveSongStyle(state.song), currentSpeed(), true);
    }
  });
  btnStart.addEventListener('click', function () { startPerformance(false); });
  if (btnPreview) {
    btnPreview.addEventListener('click', function () {
      if (SFX.playSongMelodyPreview && state.song) {
        var res = SFX.playSongMelodyPreview(state.song, resolveSongStyle(state.song), currentSpeed(), true);
        if (res > 0) showToast(LOC.previewToast || 'Playing melody preview...');
      }
    });
  }
  if (btnMedley) btnMedley.addEventListener('click', startMedley);

  if (btnGuide) {
    btnGuide.addEventListener('click', function () {
      SFX.unlock();
      state.guideEnabled = !state.guideEnabled;
      if (!state.guideEnabled) {
        if (state.phase === 'ready') SFX.cancelPending();
        if (SFX.stopGuideVoices) SFX.stopGuideVoices(false);
      }
      syncToolbarText();
    });
  }

  btnLoop.addEventListener('click', function () {
    SFX.unlock();
    var wasMedley = state.medleyActive;
    state.medleyActive = false;
    state.loopEnabled = !state.loopEnabled;
    syncToolbarText();
    if (wasMedley && state.phase === 'playing') startPerformance(false);
  });

  btnMode.addEventListener('click', function () {
    SFX.unlock();
    state.medleyActive = false;
    state.mode = state.mode === 'rhythm' ? 'wait' : 'rhythm';
    syncToolbarText();
    if (state.phase === 'playing') startPerformance(false);
  });

  btnSpeed.addEventListener('click', function () {
    SFX.unlock();
    state.medleyActive = false;
    state.speedIdx = (state.speedIdx + 1) % SPEED_MODES.length;
    var p = currentSpeedProfile();
    if (p.id === 'normal' || p.id === 'turbo' || p.id === 'ghost') state.studioChartId = p.id;
    syncToolbarText();
    if (state.phase === 'playing') startPerformance(false);
  });

  btnTimbre.addEventListener('click', function () {
    SFX.unlock();
    var unlocked = getUnlockedTimbreIds();
    var idx = unlocked.indexOf(meta.equippedTimbre);
    var nextId = unlocked[(idx + 1) % unlocked.length];
    meta.equippedTimbre = nextId;
    SFX.setTimbre(nextId);
    saveMeta();
    syncToolbarText();
    SFX.playNote(72, 0.78, 0.58, true);
  });

  btnRcReplay.addEventListener('click', function () {
    if (state.medleyActive) startMedley();
    else startPerformance(false);
  });
  if (btnRcStudio) {
    btnRcStudio.addEventListener('click', function () {
      modalResult.classList.add('is-hidden');
      openSongbook(countClaimableBounties() > 0 ? 'bounties' : 'studio');
    });
  }
  btnRcRandom.addEventListener('click', function () { shuffleSong(true); });
  if (btnDaily) {
    btnDaily.addEventListener('click', function () {
      SFX.unlock();
      state.medleyActive = false;
      state.mode = 'rhythm';
      if (state.speedIdx === 0) state.speedIdx = 1;
      syncToolbarText();
      loadSong(DAILY_SONG_IDX, true, false);
    });
  }

  function formatChampionGap(myScore) {
    if (!state.champion || !(state.champion.score > 0)) return null;
    var diff = Math.round(myScore - state.champion.score);
    var name = state.champion.nickname || LOC.rankAnon || 'Player #1';
    if (diff >= 0 && LOC.championBeatFmt) {
      return { crowned: true, text: LOC.championBeatFmt(name, diff) };
    }
    if (LOC.championGapFmt) {
      return { crowned: false, text: LOC.championGapFmt(name, Math.abs(diff)) };
    }
    return null;
  }

  function refreshTopChampion() {
    if (!B || typeof B.getTopChampion !== 'function') return;
    B.getTopChampion(1).then(function (c) {
      if (c && c.ok && c.score > 0) {
        state.champion = {
          nickname: c.nickname || LOC.rankAnon || 'Player #1',
          score: Number(c.score || 0),
          scoreNote: c.scoreNote || ''
        };
        syncStudioHud();
      }
    });
  }

  function drawPosterRoundRect(pctx, x, y, w, h, r) {
    var rad = Math.min(r, w * 0.5, h * 0.5);
    pctx.beginPath();
    pctx.moveTo(x + rad, y);
    pctx.arcTo(x + w, y, x + w, y + h, rad);
    pctx.arcTo(x + w, y + h, x, y + h, rad);
    pctx.arcTo(x, y + h, x, y, rad);
    pctx.arcTo(x, y, x + w, y, rad);
    pctx.closePath();
  }

  // Collectible 720x960 (exact 3:4 portrait) Concert Hall Ticket Stub & Peak Identification Poster
  function buildPerformancePosterDataUrl() {
    try {
      var pc = document.createElement('canvas');
      pc.width = 720;
      pc.height = 960;
      var pctx = pc.getContext('2d');
      if (!pctx) return '';

      var st = getStageTheme();
      var hasRun = !!state.lastPosterMeta;
      var totalStars = getTotalStars();
      var fullSong = hasRun ? String(state.lastPosterMeta.song || '') : songTitle(state.song);
      var songParts = fullSong.split(' · ');
      var mainSong = songParts[0] || fullSong;
      var subSong = songParts[1] || '';
      var info = hasRun ? state.lastPosterMeta : {
        song: fullSong,
        shortSong: mainSong,
        rank: isCN() ? '待开演' : 'LIVE',
        stamp: isCN() ? '殿堂巡演邀请函' : 'CONCERT PASS',
        acc: '--',
        perfectText: String(SONGS.length) + (isCN() ? '首热歌' : ' Songs'),
        combo: 0,
        mode: (LOC.modeRhythm || 'Beat') + ' ' + currentSpeedProfile().label,
        beatText: (state.champion && state.champion.score > 0 && LOC.championBarFmt)
          ? LOC.championBarFmt(state.champion.nickname, Math.round(state.champion.score))
          : (isCN() ? '全乐队 8 分音符伴奏 · 按住琴键真实延音' : 'Live Backing Band · True Hold-Key Sustain'),
        championText: '',
        score: 0,
        stars: totalStars
      };

      var ff = '-apple-system, BlinkMacSystemFont, "PingFang SC", "Helvetica Neue", sans-serif';
      var dObj = new Date(Date.now() + 8 * 3600 * 1000);
      var mNum = dObj.getUTCMonth() + 1;
      var dNum = dObj.getUTCDate();
      var dateCode = dObj.getUTCFullYear() + '.' + (mNum < 10 ? '0' : '') + mNum + '.' + (dNum < 10 ? '0' : '') + dNum;
      var hallTag = (st && (isCN() ? st.name_cn : st.name_en)) || (isCN() ? '维也纳金色大厅' : 'Vienna Gold Hall');

      // 1) Rich theatrical concert hall backdrop (stage photo clearly visible + warm chandelier glow)
      var bgGrad = pctx.createLinearGradient(0, 0, 0, 960);
      bgGrad.addColorStop(0, st.bgA || '#140f24');
      bgGrad.addColorStop(0.55, '#1b142d');
      bgGrad.addColorStop(1, '#0e0b1a');
      pctx.fillStyle = bgGrad;
      pctx.fillRect(0, 0, 720, 960);

      var stageImg = stageImgReady[st.id] ? stageImgs[st.id] : (stageImgReady.vienna ? stageImgs.vienna : null);
      if (stageImg && stageImg.naturalWidth > 0) {
        var sc = Math.max(720 / stageImg.naturalWidth, 560 / stageImg.naturalHeight);
        var dw = stageImg.naturalWidth * sc;
        var dh = stageImg.naturalHeight * sc;
        pctx.globalAlpha = 0.72;
        pctx.drawImage(stageImg, (720 - dw) * 0.5, 0, dw, dh);
        pctx.globalAlpha = 1;
      }

      // Warm chandelier spotlight bloom + smooth top/bottom theatrical vignette
      var spot = pctx.createRadialGradient(360, 190, 20, 360, 220, 420);
      spot.addColorStop(0, 'rgba(254, 240, 138, 0.24)');
      spot.addColorStop(0.5, 'rgba(245, 158, 11, 0.08)');
      spot.addColorStop(1, 'rgba(10, 8, 20, 0.78)');
      pctx.fillStyle = spot;
      pctx.fillRect(0, 0, 720, 960);

      var vig = pctx.createLinearGradient(0, 0, 0, 960);
      vig.addColorStop(0, 'rgba(12, 10, 24, 0.52)');
      vig.addColorStop(0.34, 'rgba(12, 10, 24, 0.22)');
      vig.addColorStop(0.58, 'rgba(12, 10, 24, 0.76)');
      vig.addColorStop(1, 'rgba(10, 8, 20, 0.94)');
      pctx.fillStyle = vig;
      pctx.fillRect(0, 0, 720, 960);

      // 2) Collectible gilded concert ticket frame with twin side stub notches
      pctx.save();
      drawPosterRoundRect(pctx, 28, 28, 664, 904, 30);
      pctx.strokeStyle = 'rgba(253, 224, 71, 0.80)';
      pctx.lineWidth = 3.5;
      pctx.stroke();
      drawPosterRoundRect(pctx, 40, 40, 640, 880, 22);
      pctx.strokeStyle = 'rgba(253, 224, 71, 0.30)';
      pctx.lineWidth = 1.5;
      pctx.stroke();

      // Ticket stub notches + gilded dashed perforation at y=672
      var perfY = 672;
      pctx.beginPath();
      pctx.setLineDash([10, 8]);
      pctx.moveTo(58, perfY);
      pctx.lineTo(662, perfY);
      pctx.strokeStyle = 'rgba(253, 224, 71, 0.42)';
      pctx.lineWidth = 2;
      pctx.stroke();
      pctx.setLineDash([]);

      pctx.fillStyle = '#0c0918';
      pctx.beginPath(); pctx.arc(28, perfY, 20, 0, Math.PI * 2); pctx.fill();
      pctx.beginPath(); pctx.arc(692, perfY, 20, 0, Math.PI * 2); pctx.fill();
      pctx.strokeStyle = 'rgba(253, 224, 71, 0.75)';
      pctx.lineWidth = 3;
      pctx.beginPath(); pctx.arc(28, perfY, 20, -Math.PI * 0.5, Math.PI * 0.5); pctx.stroke();
      pctx.beginPath(); pctx.arc(692, perfY, 20, Math.PI * 0.5, Math.PI * 1.5); pctx.stroke();
      pctx.restore();

      pctx.textAlign = 'center';
      pctx.textBaseline = 'middle';

      // Top concert tour header strip (date + hall + seat code)
      pctx.fillStyle = 'rgba(254, 243, 199, 0.82)';
      pctx.font = '700 18px ' + ff;
      pctx.fillText(hallTag + '  ·  ' + dateCode + '  ·  NO.' + String(1000 + ((totalStars * 17 + state.songIdx * 29) % 8999)), 360, 66, 600);

      // Brand ribbon pill
      var isDuelPoster = !!(hasRun && info.duel && info.duel.opName);
      drawPosterRoundRect(pctx, 172, 88, 376, 38, 19);
      pctx.fillStyle = isDuelPoster ? 'rgba(56, 189, 248, 0.24)' : 'rgba(245, 158, 11, 0.24)';
      pctx.fill();
      pctx.strokeStyle = isDuelPoster ? 'rgba(125, 211, 252, 0.80)' : 'rgba(253, 224, 71, 0.72)';
      pctx.lineWidth = 1.8;
      pctx.stroke();
      pctx.fillStyle = isDuelPoster ? '#e0f2fe' : '#fef08a';
      pctx.font = '800 20px ' + ff;
      pctx.fillText(isDuelPoster ? (LOC.posterDuelBrand || (isCN() ? '热歌秒弹琴 · 双人斗琴战报' : 'VIRAL PIANO · 1V1 DUEL TICKET')) : (LOC.posterBrand || (isCN() ? '热歌秒弹琴 · 殿堂演奏鉴定' : 'VIRAL PIANO · CONCERT SCORECARD')), 360, 107);

      // Song title (auto-fitted full string, zero awkward truncation!)
      pctx.fillStyle = '#ffffff';
      var titleSize = mainSong.length > 14 ? 36 : 44;
      pctx.font = '900 ' + titleSize + 'px ' + ff;
      pctx.fillText(mainSong, 360, 168, 600);

      if (subSong) {
        pctx.fillStyle = '#fde68a';
        pctx.font = '700 22px ' + ff;
        pctx.fillText(subSong + '  ·  ' + info.mode + '  ·  ' + (LOC.timbres[meta.equippedTimbre] || ''), 360, 210, 600);
      } else {
        pctx.fillStyle = '#fde68a';
        pctx.font = '700 22px ' + ff;
        pctx.fillText(info.mode + '  ·  ' + (LOC.timbres[meta.equippedTimbre] || '') + '  ·  ★ ' + info.stars + '/' + MAX_STARS_TOTAL, 360, 210, 600);
      }

      // 3) Foil-gold metallic medallion seal
      var medY = 326;
      var outerGlow = pctx.createRadialGradient(360, medY, 45, 360, medY, 126);
      outerGlow.addColorStop(0, 'rgba(253, 224, 71, 0.34)');
      outerGlow.addColorStop(0.65, 'rgba(245, 158, 11, 0.10)');
      outerGlow.addColorStop(1, 'rgba(245, 158, 11, 0)');
      pctx.fillStyle = outerGlow;
      pctx.beginPath(); pctx.arc(360, medY, 126, 0, Math.PI * 2); pctx.fill();

      var medFill = pctx.createRadialGradient(334, medY - 30, 12, 360, medY, 92);
      medFill.addColorStop(0, hasRun ? '#3b2b0a' : '#241c3c');
      medFill.addColorStop(1, hasRun ? '#1b1206' : '#120e24');
      pctx.beginPath();
      pctx.arc(360, medY, 88, 0, Math.PI * 2);
      pctx.fillStyle = medFill;
      pctx.fill();

      var ringGrad = pctx.createLinearGradient(272, medY - 88, 448, medY + 88);
      ringGrad.addColorStop(0, '#fef08a');
      ringGrad.addColorStop(0.5, '#f59e0b');
      ringGrad.addColorStop(1, '#fde047');
      pctx.strokeStyle = ringGrad;
      pctx.lineWidth = 5;
      pctx.stroke();

      pctx.beginPath();
      pctx.arc(360, medY, 76, 0, Math.PI * 2);
      pctx.strokeStyle = 'rgba(254, 240, 138, 0.35)';
      pctx.lineWidth = 1.5;
      pctx.stroke();

      pctx.fillStyle = '#fef08a';
      pctx.font = hasRun ? ('900 88px ' + ff) : ('900 42px ' + ff);
      pctx.fillText(String(info.rank || ''), 360, hasRun ? (medY - 4) : medY, 148);

      // Embossed gilded seal banner below medallion
      drawPosterRoundRect(pctx, 240, 424, 240, 40, 20);
      var stampGrad = pctx.createLinearGradient(240, 424, 480, 464);
      stampGrad.addColorStop(0, '#fef08a');
      stampGrad.addColorStop(0.5, '#f59e0b');
      stampGrad.addColorStop(1, '#fbbf24');
      pctx.fillStyle = stampGrad;
      pctx.fill();
      pctx.fillStyle = '#1d1004';
      pctx.font = '900 22px ' + ff;
      pctx.fillText(String(info.stamp || ''), 360, 444, 218);

      // 4) Warm ivory-champagne editorial ticket stats strip (no flat developer dashboard boxes)
      drawPosterRoundRect(pctx, 64, 486, 592, 162, 20);
      var cardGrad = pctx.createLinearGradient(64, 486, 64, 648);
      cardGrad.addColorStop(0, 'rgba(255, 251, 235, 0.96)');
      cardGrad.addColorStop(1, 'rgba(254, 243, 199, 0.92)');
      pctx.fillStyle = cardGrad;
      pctx.fill();
      pctx.strokeStyle = 'rgba(217, 119, 6, 0.55)';
      pctx.lineWidth = 2;
      pctx.stroke();

      var stats = isDuelPoster ? [
        { k: (LOC.duelMe || '我方') + ' · ' + info.acc + '%', v: String(info.duel.meScore) + (LOC.rankPtsSuffix || '') },
        { k: info.duel.opName + ' · ' + info.duel.opAcc + '%', v: String(info.duel.opScore) + (LOC.rankPtsSuffix || '') },
        { k: LOC.statCombo || 'Max Combo', v: String(info.combo) + 'x vs ' + String(info.duel.opCombo) + 'x' },
        { k: isCN() ? '对决结果' : 'Result', v: info.duel.shortOutcome || info.rank }
      ] : (hasRun ? [
        { k: LOC.statAcc || 'Accuracy', v: info.acc + '%' },
        { k: LOC.statCombo || 'Max Combo', v: String(info.combo) + 'x' },
        { k: LOC.statPerfect || 'Perfect', v: info.perfectText },
        { k: isCN() ? '殿堂积分' : 'Score', v: info.score > 0 ? String(info.score) : ('★ ' + info.stars) }
      ] : [
        { k: isCN() ? '爆款曲库' : 'Songs', v: String(SONGS.length) + (isCN() ? '首' : '') },
        { k: isCN() ? '三档谱面' : 'Charts', v: String(SONGS.length * 3) + (isCN() ? '套' : '') },
        { k: isCN() ? '生涯星级' : 'Stars', v: '★ ' + info.stars + '/' + MAX_STARS_TOTAL },
        { k: isCN() ? '演奏乐器' : 'Timbres', v: '5' + (isCN() ? '款延音' : ' Voices') }
      ]);

      // Subtle crosshair divider inside ivory ticket card
      pctx.strokeStyle = 'rgba(146, 64, 14, 0.16)';
      pctx.lineWidth = 1.5;
      pctx.beginPath(); pctx.moveTo(360, 502); pctx.lineTo(360, 632); pctx.stroke();
      pctx.beginPath(); pctx.moveTo(86, 567); pctx.lineTo(634, 567); pctx.stroke();

      for (var si = 0; si < 4; si++) {
        var col = si % 2;
        var row = Math.floor(si / 2);
        var cxStat = 212 + col * 296;
        var cyStat = 528 + row * 80;
        pctx.fillStyle = 'rgba(120, 53, 15, 0.72)';
        pctx.font = '700 18px ' + ff;
        pctx.fillText(stats[si].k, cxStat, cyStat - 14);
        pctx.fillStyle = '#1f1208';
        pctx.font = '900 28px ' + ff;
        pctx.fillText(stats[si].v, cxStat, cyStat + 16, 260);
      }

      // 5) Lower ticket stub: Zero-Code UTC+8 Daily/Track Stamp OR Champion/Beat callout + grand piano silhouette
      var trackLine = (hasRun && info.trackBadge) ? String(info.trackBadge) : '';
      var bannerTxt = trackLine || info.championText || info.beatText || '';
      if (bannerTxt) {
        if (trackLine) {
          drawPosterRoundRect(pctx, 96, 688, 528, 44, 22);
          pctx.fillStyle = 'rgba(245, 158, 11, 0.24)';
          pctx.fill();
          pctx.strokeStyle = 'rgba(253, 224, 71, 0.78)';
          pctx.lineWidth = 2;
          pctx.stroke();
        }
        pctx.fillStyle = '#fef08a';
        pctx.font = '900 22px ' + ff;
        pctx.fillText(bannerTxt, 360, 710, 580);
      }

      // Continuous sculpted grand piano strip with subtle warm note spotlights from actual song notes
      var pkX = 72;
      var pkY = 746;
      var pkW = 576;
      var pkH = 104;
      var wk = pkW / 10;
      var activeWhite = {};
      if (state.song && state.song.melody && state.song.melody.length) {
        var whiteMap = { C4: 0, D4: 1, E4: 2, F4: 3, G4: 4, A4: 5, B4: 6, C5: 7, D5: 8, E5: 9 };
        for (var ni = 0; ni < Math.min(6, state.song.melody.length); ni++) {
          var tok = Array.isArray(state.song.melody[ni]) ? state.song.melody[ni][0] : null;
          var keyName = Array.isArray(tok) ? tok[0] : tok;
          var wi = whiteMap[keyName];
          if (typeof wi === 'number') activeWhite[wi] = true;
        }
      }
      // Piano mahogany casing bar
      drawPosterRoundRect(pctx, pkX - 6, pkY - 10, pkW + 12, pkH + 16, 12);
      pctx.fillStyle = '#29150b';
      pctx.fill();
      pctx.strokeStyle = 'rgba(253, 224, 71, 0.55)';
      pctx.lineWidth = 2;
      pctx.stroke();

      for (var ki = 0; ki < 10; ki++) {
        var kx = pkX + ki * wk;
        var lit = !!activeWhite[ki];
        var kg = pctx.createLinearGradient(kx, pkY, kx, pkY + pkH);
        if (lit) {
          kg.addColorStop(0, '#fef08a');
          kg.addColorStop(1, '#f59e0b');
        } else {
          kg.addColorStop(0, '#ffffff');
          kg.addColorStop(1, '#e7e0d2');
        }
        pctx.fillStyle = kg;
        pctx.fillRect(kx, pkY, wk - 1.5, pkH);
        pctx.strokeStyle = 'rgba(30, 20, 14, 0.28)';
        pctx.lineWidth = 1;
        pctx.strokeRect(kx, pkY, wk - 1.5, pkH);
      }
      var bkPos = [0, 1, 3, 4, 5, 7, 8];
      for (var bi = 0; bi < bkPos.length; bi++) {
        var bx = pkX + (bkPos[bi] + 1) * wk - wk * 0.30;
        var bgk = pctx.createLinearGradient(bx, pkY, bx, pkY + pkH * 0.60);
        bgk.addColorStop(0, '#334155');
        bgk.addColorStop(1, '#0f172a');
        pctx.fillStyle = bgk;
        drawPosterRoundRect(pctx, bx, pkY, wk * 0.60, pkH * 0.60, 4);
        pctx.fill();
      }

      pctx.fillStyle = 'rgba(254, 243, 199, 0.84)';
      pctx.font = '800 20px ' + ff;
      pctx.fillText(LOC.posterFooter || '40首爆火热歌 · 全乐队伴奏 · 长按真实延音', 360, 888, 610);

      return pc.toDataURL('image/png');
    } catch (e) {
      return '';
    }
  }

  function resetResultGrowthButtons() {
    if (shareTextBox) shareTextBox.classList.add('is-hidden');
    if (btnRcShare) btnRcShare.textContent = state.xhsShareAvailable ? (LOC.shareCardBtn || LOC.shareBtn) : LOC.shareBtn;
    if (btnRcSave) btnRcSave.textContent = LOC.savePosterBtn || (isCN() ? '存图' : 'Save');
    if (btnRcRank) btnRcRank.textContent = LOC.rankBtn;
    if (btnRcReward) btnRcReward.textContent = LOC.rewardBtn;
    if (btnRcComment) btnRcComment.textContent = LOC.commentImageBtn || (isCN() ? '带图评论盖楼' : 'Post Image Reply');
    if (btnRcNote) btnRcNote.textContent = LOC.postNoteBtn || (isCN() ? '发战绩挑战笔记' : 'Post Challenge');
    if (rcFollowTip && LOC.followTipText) rcFollowTip.textContent = LOC.followTipText;
    if (rcXhsRow) rcXhsRow.classList.toggle('is-hidden', !state.isXhsEnv);
    if (rcFollowTip) rcFollowTip.classList.toggle('is-hidden', !state.isXhsEnv);
  }

  if (B && typeof B.setSharePosterProvider === 'function') {
    B.setSharePosterProvider(buildPerformancePosterDataUrl);
  }

  if (btnRcShare) {
    btnRcShare.addEventListener('click', function () {
      var posterUrl = buildPerformancePosterDataUrl();
      var doFallback = function () {
        if (shareTextBox) {
          var badgeTail = (state.lastPosterMeta && state.lastPosterMeta.trackBadge)
            ? (' [' + state.lastPosterMeta.trackBadge + ']')
            : '';
          shareTextBox.textContent = state.lastShareText + badgeTail;
          shareTextBox.classList.remove('is-hidden');
        }
        btnRcShare.textContent = LOC.copiedBtn;
      };
      if (B && typeof B.shareImagePoster === 'function' && (state.xhsShareAvailable || posterUrl)) {
        B.shareImagePoster(posterUrl).then(function (res) {
          if (!res || !res.ok) doFallback();
        });
        return;
      }
      doFallback();
    });
  }

  if (btnRcSave) {
    if (B && typeof B.bindSavePosterClick === 'function') {
      B.bindSavePosterClick(btnRcSave, buildPerformancePosterDataUrl, function (res) {
        if (res && res.ok) btnRcSave.textContent = LOC.savedPosterBtn || (isCN() ? '已存相册' : 'Saved!');
        else btnRcSave.textContent = isCN() ? '截屏保存海报' : 'Screenshot to Save';
      });
    } else {
      btnRcSave.addEventListener('click', function () {
        btnRcSave.textContent = isCN() ? '截屏保存海报' : 'Screenshot to Save';
      });
    }
  }

  if (btnRcComment) {
    btnRcComment.addEventListener('click', function () {
      var posterUrl = buildPerformancePosterDataUrl();
      var pm = state.lastPosterMeta || {};
      if (B && typeof B.postCommentWithImage === 'function') {
        B.postCommentWithImage(posterUrl, {
          song: pm.shortSong || '',
          rank: pm.rank || '',
          acc: pm.acc || '',
          combo: pm.combo || 0
        }).then(function (res) {
          if (res && res.ok) btnRcComment.textContent = LOC.commentDoneBtn || (isCN() ? '已带图盖楼' : 'Posted!');
          else btnRcComment.textContent = isCN() ? '截屏去评论晒图' : 'Screenshot to Reply';
        });
      }
    });
  }

  if (btnRcNote) {
    btnRcNote.addEventListener('click', function () {
      var posterUrl = buildPerformancePosterDataUrl();
      var pm = state.lastPosterMeta || {};
      var noteTitle = LOC.noteTitleFmt
        ? LOC.noteTitleFmt(pm.shortSong || songTitle(state.song), pm.acc || '100', pm.rank || 'S+')
        : String(pm.shortSong || '').slice(0, 20);
      var noteBody = LOC.noteBodyFmt
        ? LOC.noteBodyFmt(pm.shortSong || songTitle(state.song), pm.acc || '100', pm.rank || 'S+', pm.combo || 0, pm.mode || '')
        : (state.lastShareText || '');
      if (B && typeof B.postChallengeNote === 'function') {
        B.postChallengeNote(noteTitle.slice(0, 20), noteBody, posterUrl).then(function (res) {
          if (res && res.ok) btnRcNote.textContent = LOC.noteDoneBtn || (isCN() ? '已发挑战笔记' : 'Posted!');
          else btnRcNote.textContent = isCN() ? '截屏发挑战笔记' : 'Screenshot to Post';
        });
      }
    });
  }

  function openRankModal() {
    if (!modalRank) return;
    rankTitle.textContent = LOC.rankTitle;
    rankMine.textContent = LOC.rankMyPrefix + LOC.rankLoading;
    clearEl(rankList);
    rankList.appendChild(mkEl('div', 'rank-empty', LOC.rankLoading));
    modalRank.classList.remove('is-hidden');

    B.loadLeaderboard(1, 'week').then(function (res) {
      if (!res || !res.ok) {
        if (res && res.hidden) {
          state.xhsRankAvailable = false;
          if (btnRcRank) btnRcRank.classList.add('is-hidden');
          modalRank.classList.add('is-hidden');
          return;
        }
        rankMine.textContent = LOC.rankMyPrefix + (LOC.rankPending || 'Pending');
        clearEl(rankList);
        rankList.appendChild(mkEl('div', 'rank-empty', LOC.rankRetry));
        return;
      }
      var ptsSuffix = LOC.rankPtsSuffix || ' pts';
      var mine = res.mine || {};
      var mineTxt = LOC.rankNotPart;
      if (mine.status === 'EXACT') mineTxt = '#' + mine.rank + ' (' + Math.round(Number(mine.score || 0)) + ptsSuffix + ')';
      else if (mine.status === 'OVER_LIMIT') mineTxt = LOC.rankOverLimit;
      else if (mine.status === 'PENDING') mineTxt = LOC.rankPending;
      else if (mine.status === 'NO_SCORE') mineTxt = LOC.rankNoScore;
      rankMine.textContent = LOC.rankMyPrefix + mineTxt;

      clearEl(rankList);
      if (!res.list || res.list.length === 0) {
        rankList.appendChild(mkEl('div', 'rank-empty', LOC.rankEmpty));
        return;
      }
      var maxRows = Math.min(20, res.list.length);
      for (var i = 0; i < maxRows; i++) {
        var it = res.list[i] || {};
        var row = mkEl('div', 'rank-row');
        row.appendChild(mkEl('span', '', '#' + (it.rank || (i + 1)) + ' ' + (it.nickname || LOC.rankAnon)));
        row.appendChild(mkEl('span', '', Math.round(Number(it.score || 0)) + ptsSuffix));
        rankList.appendChild(row);
      }
    });
  }

  if (btnRcRank) btnRcRank.addEventListener('click', openRankModal);
  if (btnRankClose && modalRank) btnRankClose.addEventListener('click', function () { modalRank.classList.add('is-hidden'); });
  if (btnRcReward) {
    btnRcReward.addEventListener('click', function () {
      B.triggerReward().then(function (res) { if (res && res.ok) btnRcReward.textContent = LOC.rewardDone; });
    });
  }

  if (B && typeof B.enableCloseRetention === 'function') B.enableCloseRetention();
  B.isLeaderboardReady().then(function (ok) {
    state.xhsRankAvailable = !!ok;
    if (ok && btnRcRank) btnRcRank.classList.remove('is-hidden');
    if (ok) refreshTopChampion();
  });
  B.isRewardReady().then(function (ok) {
    state.xhsRewardAvailable = !!ok;
    if (ok && btnRcReward) btnRcReward.classList.remove('is-hidden');
  });
  B.isNativeShareReady().then(function (ok) {
    state.xhsShareAvailable = !!ok;
    if (ok && btnRcShare) btnRcShare.textContent = LOC.shareCardBtn || LOC.shareBtn;
  });
  if (B && typeof B.checkAuthorFollow === 'function') {
    B.checkAuthorFollow().then(function (st) {
      if (st && st.ok && st.hasBonus) {
        state.supporterAura = true;
        syncStudioHud();
      }
    });
  }
  if (B && typeof B.loadCloudState === 'function') {
    B.loadCloudState('piano_studio', 'main').then(function (res) {
      cloudInitialLoaded = true;
      if (res && res.ok && res.data && mergeCloudMeta(res.data)) {
        SFX.setTimbre(meta.equippedTimbre);
        rebuildStaticCache();
        syncToolbarText();
      }
    }, function () {
      cloudInitialLoaded = true;
    });
  } else {
    cloudInitialLoaded = true;
  }

  /* ==================== ONLINE 1V1 DUEL + ZERO-CODE UTC+8 TRACK DUEL ==================== */
  function isOnlineArenaAvailable() {
    return !!(global.YumoOnlineArena && typeof global.YumoOnlineArena.isAvailable === 'function' && global.YumoOnlineArena.isAvailable());
  }

  function formatTrackNumber(idx) {
    var n = Math.max(1, Math.min(SONGS.length, Math.floor(idx || 0) + 1));
    return (n < 10 ? '0' : '') + String(n);
  }

  function computeTrackDuelTarget(sIdx, spIdx) {
    var safeIdx = Math.max(0, Math.min(SONGS.length - 1, Math.floor(sIdx || 0)));
    var safeSp = Math.max(1, Math.min(3, Math.floor(spIdx || 1)));
    var sObj = SONGS[safeIdx] || SONGS[0];
    var spObj = SPEED_MODES[safeSp] || SPEED_MODES[1];
    var dayNum = getLocalDayNum();
    var names = LOC.duelBotNames || ['Velvet Keys'];
    var seed = (dayNum * 13 + safeIdx * 7 + safeSp * 5) & 0x7fffffff;
    var opName = names[seed % names.length];
    var accVal = Math.round((90.5 + ((seed % 75) / 10)) * 10) / 10;
    var targetScore = calcVirtuosoScore(accVal, spObj.speed, sObj.diff || 1, accVal >= 96, spObj.ghost);
    if (safeIdx === DAILY_SONG_IDX && state.champion && state.champion.score > 0) {
      opName = state.champion.nickname || opName;
      targetScore = Math.max(targetScore, Math.round(state.champion.score));
      accVal = Math.min(99.6, Math.max(92.0, accVal));
    }
    var noteCnt = (sObj.melody && sObj.melody.length) ? sObj.melody.length : 32;
    return {
      songIdx: safeIdx,
      speedIdx: safeSp,
      numStr: formatTrackNumber(safeIdx),
      opName: opName,
      acc: accVal,
      combo: Math.max(10, Math.round(noteCnt * (accVal / 100) * 0.85)),
      score: targetScore
    };
  }

  function syncTrackDuelUI() {
    var sObj = SONGS[duel.trackSongIdx] || SONGS[0];
    var spObj = SPEED_MODES[duel.trackSpeedIdx] || SPEED_MODES[1];
    var numStr = formatTrackNumber(duel.trackSongIdx);
    var shortName = songTitle(sObj).split(' · ')[0];
    if (duelTrackLabel) duelTrackLabel.textContent = '#' + numStr + ' ' + songTitle(sObj);
    if (btnTrackSpeed) btnTrackSpeed.textContent = spObj.label;
    duel.trackTarget = computeTrackDuelTarget(duel.trackSongIdx, duel.trackSpeedIdx);
    if (duelCodePreview && duel.trackTarget) {
      duelCodePreview.classList.remove('is-error');
      duelCodePreview.classList.add('is-valid');
      duelCodePreview.textContent = LOC.duelTrackTargetFmt
        ? LOC.duelTrackTargetFmt(numStr, shortName, spObj.label, duel.trackTarget.opName, duel.trackTarget.score)
        : ('#' + numStr + ' ' + shortName + ' (' + spObj.label + ') vs ' + duel.trackTarget.opName + ' (' + duel.trackTarget.score + ')');
    }
  }

  function showDuelHud(show) {
    if (!uiDuelHud) return;
    uiDuelHud.classList.toggle('is-hidden', !show);
    if (show) {
      if (duelMeName) duelMeName.textContent = LOC.duelMe || (isCN() ? '我方' : 'You');
      if (duelOpName) duelOpName.textContent = duel.opName || (isCN() ? '对手' : 'Rival');
      renderDuelHudBars();
    }
  }

  function showDuelEmoteToast(emoteId, fromOp) {
    if (!duelEmotePop) return;
    var map = LOC.duelEmotes || { clap: 'Clean!', fire: 'Blazing!', taunt: 'Bring it!', gg: 'Respect!' };
    var label = map[emoteId] || map.clap;
    var sep = isCN() ? '：' : ': ';
    duelEmotePop.textContent = (fromOp ? ((duel.opName || '') + sep) : ((LOC.duelMe || 'You') + sep)) + label;
    duelEmotePop.classList.remove('is-hidden');
    if (duel.emoteTimer) clearTimeout(duel.emoteTimer);
    duel.emoteTimer = setTimeout(function () {
      if (duelEmotePop) duelEmotePop.classList.add('is-hidden');
    }, 2000);
  }

  function resetDuelRunStats() {
    duel.myDone = false;
    duel.opDone = false;
    duel.myScore = 0;
    duel.myAcc = 100;
    duel.myCombo = 0;
    duel.opScore = 0;
    duel.opAcc = 100;
    duel.opCombo = 0;
    duel.lastSyncMs = 0;
    if (duel.waitTimer) { clearTimeout(duel.waitTimer); duel.waitTimer = null; }
    if (btnRcRematch) btnRcRematch.textContent = LOC.duelRematchBtn || (isCN() ? '再来一局斗琴' : 'Rematch 1v1');
  }

  function calcLiveDuelScore() {
    if (state.judgedCount <= 0) return 0;
    var acc = currentAccuracy();
    var prog = Math.min(1, state.judgedCount / Math.max(1, state.notes.length));
    var spd = currentSpeed();
    var ghost = isGhostMode();
    var fullPot = calcVirtuosoScore(acc, spd, state.song.diff || 1, state.missCount === 0 && state.strayCount === 0, ghost);
    return Math.round(fullPot * prog);
  }

  function renderDuelHudBars() {
    if (!uiDuelHud || uiDuelHud.classList.contains('is-hidden')) return;
    var unitC = isCN() ? '连' : 'x';
    if (duelMeStat) duelMeStat.textContent = duel.myAcc.toFixed(1) + '% · ' + duel.myCombo + unitC + ' · ' + duel.myScore;
    if (duelOpStat) duelOpStat.textContent = duel.opAcc.toFixed(1) + '% · ' + duel.opCombo + unitC + ' · ' + duel.opScore;
    var diff = duel.myScore - duel.opScore;
    if (duelDelta) {
      if (Math.abs(diff) < 15) duelDelta.textContent = LOC.duelEven || 'EVEN';
      else if (diff > 0) duelDelta.textContent = LOC.duelLeadFmt ? LOC.duelLeadFmt(diff) : ('+' + diff);
      else duelDelta.textContent = LOC.duelTrailFmt ? LOC.duelTrailFmt(Math.abs(diff)) : ('-' + Math.abs(diff));
    }
    var sum = Math.max(1, duel.myScore + duel.opScore);
    var mePct = (duel.myScore === 0 && duel.opScore === 0) ? 50 : Math.max(14, Math.min(86, Math.round((duel.myScore / sum) * 100)));
    if (duelBarMe) duelBarMe.style.width = mePct + '%';
    if (duelBarOp) duelBarOp.style.width = (100 - mePct) + '%';
  }

  function updateDuelLiveTick() {
    var totalBeats = Math.max(4, state.song.totalBeats || 24);
    var prog = Math.max(0, Math.min(1, state.songBeat / totalBeats));
    duel.myAcc = currentAccuracy();
    duel.myCombo = state.combo;
    duel.myScore = calcLiveDuelScore();

    if (duel.mode === 'bot' && prog > 0) {
      var wave = Math.sin(prog * 14 + duel.botSeed) * 1.4;
      duel.opAcc = Math.max(76, Math.min(99.6, duel.botTargetAcc + wave));
      duel.opScore = Math.round(duel.botPeakScore * prog);
      duel.opCombo = Math.max(0, Math.round(state.notes.length * prog * 0.72));
    } else if (duel.mode === 'track' && duel.trackTarget && prog > 0) {
      duel.opAcc = duel.trackTarget.acc;
      duel.opScore = Math.round(duel.trackTarget.score * prog);
      duel.opCombo = Math.min(duel.trackTarget.combo, Math.round(duel.trackTarget.combo * prog));
    } else if (duel.mode === 'online' && global.YumoOnlineArena) {
      var now = Date.now();
      if (now - duel.lastSyncMs >= 350) {
        duel.lastSyncMs = now;
        global.YumoOnlineArena.sendAction({
          kind: 'progress',
          score: duel.myScore,
          acc: Math.round(duel.myAcc * 10) / 10,
          combo: duel.myCombo,
          progress: Math.round(prog * 100)
        });
      }
    }
    renderDuelHudBars();
  }

  function computeDuelSummary() {
    var diff = duel.myScore - duel.opScore;
    var waiting = (duel.mode === 'online' && !duel.opDone);
    var outcome = waiting ? 'wait' : (diff > 0 ? 'win' : (diff === 0 ? 'draw' : 'lose'));
    var text = '';
    var shortOut = '';
    if (waiting) {
      text = LOC.duelWaitOpponent || 'Waiting for opponent...';
      shortOut = isCN() ? '等待结算' : 'WAITING';
    } else if (duel.mode === 'track') {
      if (diff >= 0) {
        text = (LOC.duelCodeWin || 'Track Duel Victory!') + ' (+' + diff + ')';
        shortOut = isCN() ? '反杀胜出' : 'CONQUERED';
      } else {
        text = LOC.duelCodeLoseFmt ? LOC.duelCodeLoseFmt(Math.abs(diff)) : ('Short by ' + Math.abs(diff));
        shortOut = isCN() ? '惜败' : 'SHORT';
      }
    } else {
      if (outcome === 'win') { text = (LOC.duelWin || 'VICTORY!') + ' (+' + diff + ')'; shortOut = isCN() ? '胜出' : 'WIN'; }
      else if (outcome === 'draw') { text = LOC.duelDraw || 'DRAW'; shortOut = isCN() ? '平局' : 'DRAW'; }
      else { text = (LOC.duelLose || 'DEFEAT') + ' (-' + Math.abs(diff) + ')'; shortOut = isCN() ? '惜败' : 'LOSS'; }
    }
    return {
      mode: duel.mode,
      meName: LOC.duelMe || (isCN() ? '我方' : 'You'),
      opName: duel.opName || (isCN() ? '对手' : 'Rival'),
      meScore: duel.myScore,
      opScore: duel.opScore,
      meAcc: duel.myAcc.toFixed(1),
      opAcc: Number(duel.opAcc || 0).toFixed(1),
      meCombo: duel.myCombo,
      opCombo: duel.opCombo,
      outcome: outcome,
      shortOutcome: shortOut,
      outcomeText: text
    };
  }

  function renderDuelResultBanner(summary) {
    if (!rcDuelBox || !summary) return;
    rcDuelBox.textContent = summary.outcomeText + ' · ' + summary.meName + ' ' + summary.meScore + ' (' + summary.meAcc + '%) VS ' + summary.opName + ' ' + summary.opScore + ' (' + summary.opAcc + '%)';
    rcDuelBox.classList.toggle('is-win', summary.outcome === 'win');
    rcDuelBox.classList.toggle('is-lose', summary.outcome === 'lose');
    rcDuelBox.classList.remove('is-hidden');
    if (btnRcRematch) btnRcRematch.textContent = LOC.duelRematchBtn || (isCN() ? '再来一局斗琴' : 'Rematch 1v1');
    if (rcDuelActions) {
      rcDuelActions.classList.toggle('is-hidden', duel.mode !== 'online' && duel.mode !== 'bot');
    }
  }

  function cancelQuickMatchSearch(leaveSocket) {
    if (duel.botMatchTimer) { clearTimeout(duel.botMatchTimer); duel.botMatchTimer = null; }
    duel.searching = false;
    if (duelMatchingRow) duelMatchingRow.classList.add('is-hidden');
    if (!duel.inRoom && duelEntryRow) duelEntryRow.classList.remove('is-hidden');
    if (leaveSocket && global.YumoOnlineArena && typeof global.YumoOnlineArena.leave === 'function') {
      global.YumoOnlineArena.leave();
    }
  }

  function exitDuelSession(leaveSocket) {
    cancelQuickMatchSearch(false);
    if (duel.waitTimer) { clearTimeout(duel.waitTimer); duel.waitTimer = null; }
    if (leaveSocket && global.YumoOnlineArena && typeof global.YumoOnlineArena.leave === 'function') {
      global.YumoOnlineArena.leave();
    }
    duel.mode = 'none';
    duel.inRoom = false;
    duel.opJoined = false;
    duel.roomCode = '';
    showDuelHud(false);
    if (duelRoomBox) duelRoomBox.classList.add('is-hidden');
    if (duelMatchingRow) duelMatchingRow.classList.add('is-hidden');
    if (duelEntryRow) duelEntryRow.classList.remove('is-hidden');
  }

  function syncDuelLobbySongLabel() {
    var s = SONGS[duel.pickSongIdx] || SONGS[0];
    if (duelSongLabel) duelSongLabel.textContent = songTitle(s);
    var sp = SPEED_MODES[duel.pickSpeedIdx] || SPEED_MODES[1];
    if (btnDuelSpeed) btnDuelSpeed.textContent = sp.label;
  }

  function launchDuelRun(songIdx, speedIdx, modeType, opName) {
    if (duel.botMatchTimer) { clearTimeout(duel.botMatchTimer); duel.botMatchTimer = null; }
    duel.searching = false;
    if (duelMatchingRow) duelMatchingRow.classList.add('is-hidden');
    duel.mode = modeType;
    duel.opName = opName || duel.opName || (isCN() ? '殿堂琴手' : 'Virtuoso');
    state.mode = 'rhythm';
    state.loopEnabled = false;
    state.medleyActive = false;
    state.speedIdx = Math.max(1, Math.min(3, speedIdx || 1));
    state.studioChartId = SPEED_MODES[state.speedIdx].id;
    var sIdx = Math.max(0, Math.min(SONGS.length - 1, songIdx || 0));
    loadSong(sIdx, false, false);
    if (modeType === 'bot') {
      duel.botTargetAcc = 89.2 + Math.random() * 8.2;
      duel.botSeed = Math.floor(Math.random() * 100);
      var spObj = SPEED_MODES[state.speedIdx];
      duel.botPeakScore = calcVirtuosoScore(duel.botTargetAcc, spObj.speed, state.song.diff || 1, duel.botTargetAcc >= 96, spObj.ghost);
    }
    if (modalDuel) modalDuel.classList.add('is-hidden');
    startPerformance(false);
  }

  function startBotBackfillDuel() {
    if (!duel.searching) return;
    duel.searching = false;
    if (duelMatchingRow) duelMatchingRow.classList.add('is-hidden');
    if (global.YumoOnlineArena && typeof global.YumoOnlineArena.leave === 'function') {
      global.YumoOnlineArena.leave();
    }
    var names = LOC.duelBotNames || ['Velvet Keys'];
    var picked = names[Math.floor(Math.random() * names.length)];
    if (duelStatus) duelStatus.textContent = LOC.duelBotMatchedFmt ? LOC.duelBotMatchedFmt(picked) : picked;
    if (duel.botMatchTimer) clearTimeout(duel.botMatchTimer);
    duel.botMatchTimer = setTimeout(function () {
      duel.botMatchTimer = null;
      if (modalDuel && modalDuel.classList.contains('is-hidden')) return;
      launchDuelRun(duel.pickSongIdx, duel.pickSpeedIdx, 'bot', picked);
    }, 450);
  }

  function buildOnlineArenaHandlers() {
    return {
      maxPlayers: 2,
      autoStart: false,
      gameTitle: LOC.appTitle,
      elo: 1000 + getTotalStars() * 3,
      onQueued: function () {
        if (!duel.searching) return;
        if (duelStatus) duelStatus.textContent = LOC.duelQuickStatus || 'Matching...';
      },
      onQuietQueue: function () {
        startBotBackfillDuel();
      },
      onFallback: function (info) {
        if (duel.searching) {
          startBotBackfillDuel();
          return;
        }
        duel.inRoom = false;
        duel.opJoined = false;
        if (duelRoomBox) duelRoomBox.classList.add('is-hidden');
        if (duelMatchingRow) duelMatchingRow.classList.add('is-hidden');
        if (duelEntryRow) duelEntryRow.classList.remove('is-hidden');
        if (duelStatus) {
          duelStatus.textContent = (info && info.message)
            ? info.message
            : (isCN() ? '在线连接超时，已支持切「同曲号打擂」或重试秒匹' : 'Online timeout. Retry Quick Match or play Track Duel.');
        }
      },
      onWaiting: function (msg) {
        duel.searching = false;
        duel.inRoom = true;
        duel.isHost = true;
        duel.opJoined = false;
        duel.roomCode = (msg && msg.roomCode) || duel.roomCode;
        duel.inviteText = (msg && msg.inviteText) || '';
        if (duelRoomCodeEl) duelRoomCodeEl.textContent = duel.roomCode;
        if (duelInviteText) duelInviteText.textContent = duel.inviteText;
        if (duelPlayersEl) duelPlayersEl.textContent = (LOC.duelMe || 'You') + ' (1/2)';
        if (duelStatus) duelStatus.textContent = LOC.duelRoomWaitFmt ? LOC.duelRoomWaitFmt(duel.roomCode) : duel.roomCode;
        if (duelEntryRow) duelEntryRow.classList.add('is-hidden');
        if (duelMatchingRow) duelMatchingRow.classList.add('is-hidden');
        if (duelRoomPadWrap) duelRoomPadWrap.classList.add('is-hidden');
        if (duelRoomBox) duelRoomBox.classList.remove('is-hidden');
        if (duelHostPicker) duelHostPicker.classList.remove('is-hidden');
        if (btnDuelGo) btnDuelGo.classList.remove('is-hidden');
        syncDuelLobbySongLabel();
      },
      onRoomJoined: function (msg) {
        duel.searching = false;
        duel.inRoom = true;
        duel.isHost = false;
        duel.opJoined = true;
        duel.roomCode = (msg && msg.roomCode) || duel.roomCode;
        var pls = (msg && msg.players) || [];
        var op = pls.length > 0 ? pls[0] : null;
        duel.opName = (op && op.nick) ? op.nick : (isCN() ? '房主琴手' : 'Host Pianist');
        if (duelRoomCodeEl) duelRoomCodeEl.textContent = duel.roomCode;
        if (duelInviteText) duelInviteText.textContent = '';
        if (duelPlayersEl) duelPlayersEl.textContent = (LOC.duelMe || 'You') + ' VS ' + duel.opName + ' (2/2)';
        if (duelStatus) duelStatus.textContent = LOC.duelRoomJoinedFmt ? LOC.duelRoomJoinedFmt(duel.roomCode) : duel.roomCode;
        if (duelEntryRow) duelEntryRow.classList.add('is-hidden');
        if (duelMatchingRow) duelMatchingRow.classList.add('is-hidden');
        if (duelRoomPadWrap) duelRoomPadWrap.classList.add('is-hidden');
        if (duelRoomBox) duelRoomBox.classList.remove('is-hidden');
        if (duelHostPicker) duelHostPicker.classList.add('is-hidden');
        if (btnDuelGo) btnDuelGo.classList.add('is-hidden');
      },
      onPlayerJoined: function (msg) {
        duel.opJoined = true;
        duel.opName = (msg && (msg.nick || (msg.player && msg.player.nick))) || (isCN() ? '在线对手' : 'Online Rival');
        if (duelPlayersEl) duelPlayersEl.textContent = (LOC.duelMe || 'You') + ' VS ' + duel.opName + ' (2/2)';
        if (duelStatus) duelStatus.textContent = LOC.duelRoomReady || 'Ready!';
        if (duel.isHost && global.YumoOnlineArena) {
          global.YumoOnlineArena.sendAction({ kind: 'pick_song', songIdx: duel.pickSongIdx, speedIdx: duel.pickSpeedIdx });
        }
      },
      onMatchStart: function (msg) {
        duel.searching = false;
        if (duel.botMatchTimer) { clearTimeout(duel.botMatchTimer); duel.botMatchTimer = null; }
        if (duelMatchingRow) duelMatchingRow.classList.add('is-hidden');
        var metaNow = (global.YumoOnlineArena && typeof global.YumoOnlineArena.getMeta === 'function')
          ? global.YumoOnlineArena.getMeta()
          : {};
        var mySeat = (msg && typeof msg.mySeat === 'number') ? msg.mySeat : (metaNow.seat || 0);
        var pls = (msg && msg.players) || [];
        for (var i = 0; i < pls.length; i++) {
          if (pls[i].seat !== mySeat) {
            duel.opName = pls[i].nick || duel.opName;
            break;
          }
        }
        duel.isHost = (msg && typeof msg.hostSeat === 'number' && mySeat)
          ? (msg.hostSeat === mySeat)
          : !!metaNow.isHost;
        // Single-source launch: Host broadcasts chosen song + launches; Guest launches once on receiving start_duel
        if (duel.isHost && global.YumoOnlineArena) {
          global.YumoOnlineArena.sendAction({ kind: 'start_duel', songIdx: duel.pickSongIdx, speedIdx: duel.pickSpeedIdx });
          launchDuelRun(duel.pickSongIdx, duel.pickSpeedIdx, 'online', duel.opName);
        }
      },
      onAction: function (msg) {
        var p = msg && msg.payload ? msg.payload : null;
        if (!p) return;
        if (p.kind === 'pick_song') {
          duel.pickSongIdx = Math.max(0, Math.min(SONGS.length - 1, Number(p.songIdx) || 0));
          duel.pickSpeedIdx = Math.max(1, Math.min(3, Number(p.speedIdx) || 1));
          syncDuelLobbySongLabel();
        } else if (p.kind === 'start_duel') {
          duel.pickSongIdx = Math.max(0, Math.min(SONGS.length - 1, Number(p.songIdx) || 0));
          duel.pickSpeedIdx = Math.max(1, Math.min(3, Number(p.speedIdx) || 1));
          launchDuelRun(duel.pickSongIdx, duel.pickSpeedIdx, 'online', duel.opName);
        } else if (p.kind === 'progress') {
          duel.opScore = Math.max(0, Math.round(Number(p.score) || 0));
          duel.opAcc = Math.max(0, Math.min(100, Number(p.acc) || 0));
          duel.opCombo = Math.max(0, Math.floor(Number(p.combo) || 0));
          renderDuelHudBars();
        } else if (p.kind === 'finish') {
          duel.opScore = Math.max(0, Math.round(Number(p.score) || 0));
          duel.opAcc = Math.max(0, Math.min(100, Number(p.acc) || 0));
          duel.opCombo = Math.max(0, Math.floor(Number(p.combo) || 0));
          duel.opRank = p.rank || 'S';
          duel.opDone = true;
          renderDuelHudBars();
          if (duel.myDone) {
            if (duel.waitTimer) { clearTimeout(duel.waitTimer); duel.waitTimer = null; }
            var settled = computeDuelSummary();
            renderDuelResultBanner(settled);
            if (state.lastPosterMeta) state.lastPosterMeta.duel = settled;
          }
        }
      },
      onEmote: function (msg) {
        if (!msg || !msg.emoteId) return;
        var mySeat = (global.YumoOnlineArena && typeof global.YumoOnlineArena.getMeta === 'function')
          ? global.YumoOnlineArena.getMeta().seat
          : 0;
        if (mySeat && msg.fromSeat && msg.fromSeat === mySeat) return;
        showDuelEmoteToast(msg.emoteId, true);
      },
      onRematchOffer: function () {
        showToast(LOC.duelRematchOffer || 'Rematch requested!');
        if (btnRcRematch) btnRcRematch.textContent = isCN() ? '接受再来一局！' : 'Accept Rematch!';
      },
      onRematchStart: function () {
        // Single-source rematch launch: Host sends start_duel + launches; Guest launches once on start_duel
        if (duel.isHost && global.YumoOnlineArena) {
          global.YumoOnlineArena.sendAction({ kind: 'start_duel', songIdx: duel.pickSongIdx, speedIdx: duel.pickSpeedIdx });
          launchDuelRun(duel.pickSongIdx, duel.pickSpeedIdx, 'online', duel.opName);
        }
      },
      onPlayerLeft: function (msg) {
        duel.opJoined = false;
        var metaNow = (global.YumoOnlineArena && typeof global.YumoOnlineArena.getMeta === 'function')
          ? global.YumoOnlineArena.getMeta()
          : {};
        var promoted = !!metaNow.isHost || !!(msg && metaNow.seat && msg.hostSeat === metaNow.seat);
        if (promoted) {
          duel.isHost = true;
          if (duelHostPicker) duelHostPicker.classList.remove('is-hidden');
          if (btnDuelGo) btnDuelGo.classList.remove('is-hidden');
          syncDuelLobbySongLabel();
        }
        if (duelPlayersEl) duelPlayersEl.textContent = (LOC.duelMe || 'You') + ' (1/2)';
        if (duelStatus) {
          duelStatus.textContent = promoted
            ? (isCN() ? '对手已离开，你已成为房主，可等新好友进房或直接开弹' : 'Rival left. You are now Host. Wait or start now!')
            : (isCN() ? '对手已离开房间' : 'Opponent left room');
        }
        showToast(isCN() ? '对手已离开房间' : 'Opponent left room');
      },
      onDisconnect: function (info) {
        duel.searching = false;
        if (duelMatchingRow) duelMatchingRow.classList.add('is-hidden');
        if (duelStatus) duelStatus.textContent = (info && info.message) ? info.message : (isCN() ? '联机已断开' : 'Disconnected');
      },
      onError: function (err) {
        duel.searching = false;
        if (duelMatchingRow) duelMatchingRow.classList.add('is-hidden');
        if (!duel.inRoom && duelEntryRow) duelEntryRow.classList.remove('is-hidden');
        if (duelStatus) duelStatus.textContent = (err && err.message) ? err.message : (isCN() ? '房间操作失败' : 'Room error');
      }
    };
  }

  function renderRoomSlots() {
    if (!duelRoomSlots) return;
    var out = [];
    for (var i = 0; i < 4; i++) out.push(duel.roomInput.charAt(i) || '_');
    duelRoomSlots.textContent = out.join(' ');
  }

  function buildTapKeypad(container, onChar) {
    if (!container || container.childNodes.length > 0) return;
    for (var i = 0; i < BASE32_KEYS.length; i++) {
      (function (ch) {
        var wrap = document.createElement('div');
        wrap.className = 'duel-key';
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'duel-key-btn';
        b.textContent = ch;
        b.addEventListener('click', function () { onChar(ch); });
        wrap.appendChild(b);
        container.appendChild(wrap);
      })(BASE32_KEYS.charAt(i));
    }
  }

  function switchDuelTab(tab) {
    var onlineOk = isOnlineArenaAvailable();
    if (!onlineOk) tab = 'code';
    if (duelTabs) duelTabs.classList.toggle('is-hidden', !onlineOk);
    if (duelModalSub && !onlineOk && LOC.duelSubOffline) {
      duelModalSub.textContent = LOC.duelSubOffline;
    }
    if (tabDuelLive) {
      tabDuelLive.classList.toggle('is-hidden', !onlineOk);
      tabDuelLive.classList.toggle('is-active', tab === 'live');
    }
    if (tabDuelCode) tabDuelCode.classList.toggle('is-active', tab === 'code');
    if (panelDuelLive) panelDuelLive.classList.toggle('is-hidden', tab !== 'live');
    if (panelDuelCode) panelDuelCode.classList.toggle('is-hidden', tab !== 'code');
    if (tab === 'code') {
      syncTrackDuelUI();
    }
  }

  function openDuelModal(defaultTab) {
    if (!modalDuel) return;
    SFX.cancelPending();
    if (SFX.stopBackingVoices) SFX.stopBackingVoices(false);
    clearAllPressedKeys(false);
    duel.pickSongIdx = state.songIdx;
    duel.pickSpeedIdx = Math.max(1, Math.min(3, state.speedIdx || 1));
    duel.trackSongIdx = state.songIdx;
    duel.trackSpeedIdx = Math.max(1, Math.min(3, state.speedIdx || 1));
    syncDuelLobbySongLabel();
    syncTrackDuelUI();
    if (isOnlineArenaAvailable()) {
      buildTapKeypad(duelRoomKeypad, function (ch) {
        if (duel.roomInput.length < 4) { duel.roomInput += ch; renderRoomSlots(); }
      });
      renderRoomSlots();
    }
    switchDuelTab(defaultTab || (isOnlineArenaAvailable() ? 'live' : 'code'));
    modalSongbook.classList.add('is-hidden');
    modalResult.classList.add('is-hidden');
    if (modalRank) modalRank.classList.add('is-hidden');
    modalDuel.classList.remove('is-hidden');
    syncHostFloatingBadge();
  }

  if (btnDuelEntry) {
    btnDuelEntry.textContent = isOnlineArenaAvailable()
      ? (LOC.duelBtnOnline || (isCN() ? '1v1斗琴' : '1v1 Duel'))
      : (LOC.duelBtnCode || (isCN() ? '同曲打擂' : 'Track PK'));
    btnDuelEntry.addEventListener('click', function () {
      SFX.unlock();
      openDuelModal(isOnlineArenaAvailable() ? 'live' : 'code');
    });
  }
  if (btnDuelClose) btnDuelClose.addEventListener('click', function () {
    if (duel.searching) cancelQuickMatchSearch(true);
    else if (duel.inRoom && state.phase !== 'playing') exitDuelSession(true);
    if (modalDuel) modalDuel.classList.add('is-hidden');
    syncHostFloatingBadge();
  });
  if (tabDuelLive) tabDuelLive.addEventListener('click', function () { switchDuelTab('live'); });
  if (tabDuelCode) tabDuelCode.addEventListener('click', function () { switchDuelTab('code'); });

  if (btnDuelQuick) {
    btnDuelQuick.addEventListener('click', function () {
      SFX.unlock();
      if (!isOnlineArenaAvailable()) { switchDuelTab('code'); return; }
      duel.searching = true;
      if (duelRoomPadWrap) duelRoomPadWrap.classList.add('is-hidden');
      if (duelEntryRow) duelEntryRow.classList.add('is-hidden');
      if (duelMatchingRow) duelMatchingRow.classList.remove('is-hidden');
      if (duelStatus) duelStatus.textContent = LOC.duelQuickStatus || 'Matching...';
      global.YumoOnlineArena.quickMatch('viral-piano', buildOnlineArenaHandlers());
    });
  }
  if (btnDuelCancelMatch) {
    btnDuelCancelMatch.addEventListener('click', function () {
      cancelQuickMatchSearch(true);
      if (duelStatus) duelStatus.textContent = isCN() ? '已取消匹配，可重新秒匹或建房约战' : 'Match cancelled. Ready to queue or create room.';
    });
  }
  if (btnDuelCreate) {
    btnDuelCreate.addEventListener('click', function () {
      SFX.unlock();
      if (!isOnlineArenaAvailable()) { switchDuelTab('code'); return; }
      cancelQuickMatchSearch(false);
      duel.roomCode = global.YumoOnlineArena.createRoom('viral-piano', buildOnlineArenaHandlers());
    });
  }
  if (btnDuelJoinMode) {
    btnDuelJoinMode.addEventListener('click', function () {
      cancelQuickMatchSearch(false);
      duel.roomInput = '';
      renderRoomSlots();
      if (duelRoomPadWrap) duelRoomPadWrap.classList.remove('is-hidden');
    });
  }
  if (btnRoomBksp) btnRoomBksp.addEventListener('click', function () { duel.roomInput = duel.roomInput.slice(0, -1); renderRoomSlots(); });
  if (btnRoomClear) btnRoomClear.addEventListener('click', function () { duel.roomInput = ''; renderRoomSlots(); });
  if (btnRoomConfirm) {
    btnRoomConfirm.addEventListener('click', function () {
      if (duel.roomInput.length < 4) {
        if (duelStatus) duelStatus.textContent = isCN() ? '请点满 4 位房间号' : 'Tap all 4 room chars';
        return;
      }
      if (isOnlineArenaAvailable()) {
        global.YumoOnlineArena.joinRoom('viral-piano', duel.roomInput, buildOnlineArenaHandlers());
      }
    });
  }
  if (btnDuelSongPrev) {
    btnDuelSongPrev.addEventListener('click', function () {
      duel.pickSongIdx = (duel.pickSongIdx - 1 + SONGS.length) % SONGS.length;
      syncDuelLobbySongLabel();
      if (duel.isHost && global.YumoOnlineArena) {
        global.YumoOnlineArena.sendAction({ kind: 'pick_song', songIdx: duel.pickSongIdx, speedIdx: duel.pickSpeedIdx });
      }
    });
  }
  if (btnDuelSongNext) {
    btnDuelSongNext.addEventListener('click', function () {
      duel.pickSongIdx = (duel.pickSongIdx + 1) % SONGS.length;
      syncDuelLobbySongLabel();
      if (duel.isHost && global.YumoOnlineArena) {
        global.YumoOnlineArena.sendAction({ kind: 'pick_song', songIdx: duel.pickSongIdx, speedIdx: duel.pickSpeedIdx });
      }
    });
  }
  if (btnDuelSpeed) {
    btnDuelSpeed.addEventListener('click', function () {
      duel.pickSpeedIdx = duel.pickSpeedIdx >= 3 ? 1 : (duel.pickSpeedIdx + 1);
      syncDuelLobbySongLabel();
      if (duel.isHost && global.YumoOnlineArena) {
        global.YumoOnlineArena.sendAction({ kind: 'pick_song', songIdx: duel.pickSongIdx, speedIdx: duel.pickSpeedIdx });
      }
    });
  }
  if (btnDuelGo) {
    btnDuelGo.addEventListener('click', function () {
      SFX.unlock();
      if (!duel.opJoined) {
        if (global.YumoOnlineArena && typeof global.YumoOnlineArena.leave === 'function') {
          global.YumoOnlineArena.leave();
        }
        duel.inRoom = false;
        var names = LOC.duelBotNames || ['Velvet Keys'];
        var picked = names[Math.floor(Math.random() * names.length)];
        launchDuelRun(duel.pickSongIdx, duel.pickSpeedIdx, 'bot', picked);
        return;
      }
      // Single-source start: request match_start from server; onMatchStart sends start_duel and launches once
      if (global.YumoOnlineArena) {
        global.YumoOnlineArena.startMatch();
      }
    });
  }
  if (btnDuelInviteShare) {
    btnDuelInviteShare.addEventListener('click', function () {
      if (B && typeof B.triggerNativeShare === 'function') B.triggerNativeShare();
      showToast(isCN() ? '长按上方邀请口令发给好友即刻进房！' : 'Long-press invite link above to share!');
    });
  }
  if (btnDuelLeave) btnDuelLeave.addEventListener('click', function () { exitDuelSession(true); });

  if (btnTrackDaily) {
    btnTrackDaily.addEventListener('click', function () {
      SFX.unlock();
      duel.trackSongIdx = DAILY_SONG_IDX;
      syncTrackDuelUI();
      if (duel.trackTarget) {
        launchDuelRun(duel.trackTarget.songIdx, duel.trackTarget.speedIdx, 'track', duel.trackTarget.opName);
      }
    });
  }
  if (btnTrackPrev) {
    btnTrackPrev.addEventListener('click', function () {
      duel.trackSongIdx = (duel.trackSongIdx - 1 + SONGS.length) % SONGS.length;
      syncTrackDuelUI();
    });
  }
  if (btnTrackNext) {
    btnTrackNext.addEventListener('click', function () {
      duel.trackSongIdx = (duel.trackSongIdx + 1) % SONGS.length;
      syncTrackDuelUI();
    });
  }
  if (btnTrackSpeed) {
    btnTrackSpeed.addEventListener('click', function () {
      duel.trackSpeedIdx = duel.trackSpeedIdx >= 3 ? 1 : (duel.trackSpeedIdx + 1);
      syncTrackDuelUI();
    });
  }
  if (btnCodeGo) {
    btnCodeGo.addEventListener('click', function () {
      SFX.unlock();
      syncTrackDuelUI();
      if (duel.trackTarget) {
        launchDuelRun(duel.trackTarget.songIdx, duel.trackTarget.speedIdx, 'track', duel.trackTarget.opName);
      }
    });
  }

  if (btnRcRematch) {
    btnRcRematch.addEventListener('click', function () {
      SFX.unlock();
      if (duel.mode === 'bot') {
        launchDuelRun(state.songIdx, state.speedIdx, 'bot', duel.opName);
      } else if (duel.mode === 'online' && global.YumoOnlineArena) {
        global.YumoOnlineArena.requestRematch();
        btnRcRematch.textContent = LOC.duelRematchSent || 'Rematch sent...';
      }
    });
  }
  var emoteNodes = document.querySelectorAll('[data-duel-emote]');
  for (var ei = 0; ei < emoteNodes.length; ei++) {
    (function (btn) {
      btn.addEventListener('click', function () {
        var em = btn.getAttribute('data-duel-emote') || 'clap';
        if ((duel.mode === 'online' || duel.inRoom) && global.YumoOnlineArena) {
          global.YumoOnlineArena.sendEmote(em);
        }
        showDuelEmoteToast(em, false);
      });
    })(emoteNodes[ei]);
  }
  if (btnRcRandom) {
    btnRcRandom.addEventListener('click', function () {
      if (duel.mode !== 'none') exitDuelSession(true);
    }, true);
  }
  if (btnRcReplay) {
    btnRcReplay.addEventListener('click', function () {
      if (duel.mode === 'online') exitDuelSession(true);
    }, true);
  }

  function onHideBackground() {
    clearAllPressedKeys(false);
    if (state.phase === 'playing') state.paused = true;
    SFX.cancelPending();
    if (SFX.stopAllVoices) SFX.stopAllVoices(true);
    else if (SFX.stopBackingVoices) SFX.stopBackingVoices(true);
    stopLoop();
  }

  function onShowForeground() {
    refreshCanvasRect();
    if (state.phase === 'playing' && !isModalOpen()) {
      state.paused = false;
      state.resumeGrace = 0.6;
    }
    startLoop();
  }

  if (typeof document !== 'undefined' && document.addEventListener) {
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        clearAllPressedKeys(false);
        onHideBackground();
      } else {
        onShowForeground();
      }
    });
  }
  global.addEventListener('pagehide', onHideBackground);
  global.addEventListener('pageshow', onShowForeground);
  global.addEventListener('scroll', refreshCanvasRect, true);

  // Clean QA hooks for headless verification
  global.__PIANO_QA = {
    loadSong: function (idx, autoStart) { loadSong(idx, autoStart, false); },
    startMedley: startMedley,
    setGhostMode: function () { state.mode = 'rhythm'; state.speedIdx = 3; state.studioChartId = 'ghost'; syncToolbarText(); },
    startActiveHoldDemo: function () {
      startPerformance(false);
      var holdN = null;
      for (var i = 0; i < state.notes.length; i++) {
        if (state.notes[i].isHold) { holdN = state.notes[i]; break; }
        state.notes[i].state = 'hit';
      }
      if (holdN) {
        state.songBeat = holdN.beat + 0.02;
        holdKeyMidi(holdN.midi);
        pressKey(holdN.midi, false);
        state.songBeat = holdN.beat + Math.min(0.45, holdN.dur * 0.35);
        state.combo = 14;
        draw();
        return { midi: holdN.midi, state: holdN.state, dur: holdN.dur };
      }
      return null;
    },
    openStudioDemo: function (tabName) {
      meta.coins = Math.max(meta.coins, 420);
      meta.clearedSongs[SONGS[0].id] = true;
      meta.spSongs[SONGS[0].id] = true;
      meta.charts[SONGS[0].id + ':normal'] = { stars: 3, rank: 'S+', acc: 98.4 };
      meta.bestMarathon = Math.max(meta.bestMarathon, 3);
      openSongbook(tabName || 'songs');
    },
    showResultDemo: function () {
      startPerformance(false);
      state.songBeat = state.song.melody.totalBeats + 1;
      for (var i = 0; i < state.notes.length; i++) state.notes[i].state = 'hit';
      var perf = Math.max(1, state.notes.length - 1);
      state.perfectCount = perf;
      state.greatCount = state.notes.length - perf;
      state.judgedCount = state.notes.length;
      state.hitScoreSum = state.notes.length - 0.15;
      state.maxCombo = state.notes.length;
      state.missCount = 0;
      state.strayCount = 0;
      finishSong();
    },
    getState: function () {
      return {
        songCount: SONGS.length,
        timbreCount: STUDIO.TIMBRES.length,
        stageCount: STUDIO.STAGES.length,
        bountyCount: STUDIO.BOUNTIES.length,
        totalStars: getTotalStars(),
        maxStars: MAX_STARS_TOTAL,
        coins: meta.coins,
        equippedTimbre: meta.equippedTimbre,
        equippedStage: meta.equippedStage,
        phase: state.phase,
        medleyActive: state.medleyActive,
        medleyHearts: state.medleyHearts,
        medleyCleared: state.medleyCleared,
        ghost: isGhostMode(),
        acc: currentAccuracy(),
        combo: state.combo,
        bandStepsPlayed: state.bandStepsPlayed,
        guideEnabled: state.guideEnabled,
        guideNotesPlayed: state.guideNotesPlayed,
        supporterAura: state.supporterAura,
        champion: state.champion,
        posterPreviewLen: buildPerformancePosterDataUrl().length,
        audioStats: SFX.getDebugStats ? SFX.getDebugStats() : null
      };
    },
    _debug: {
      meta: meta,
      state: state,
      duel: duel,
      computeTrackDuelTarget: computeTrackDuelTarget,
      syncTrackDuelUI: syncTrackDuelUI,
      cancelQuickMatchSearch: cancelQuickMatchSearch,
      buildOnlineArenaHandlers: buildOnlineArenaHandlers,
      openDuelModal: openDuelModal,
      launchDuelRun: launchDuelRun,
      finishSong: finishSong,
      advanceMedleySong: advanceMedleySong,
      finishMedley: finishMedley,
      getUnlockedPremiumGearCount: getUnlockedPremiumGearCount,
      getTotalStars: getTotalStars,
      getBountyProgress: getBountyProgress
    }
  };

  if (typeof global.ResizeObserver === 'function') {
    var ro = new global.ResizeObserver(function () { resize(); draw(); });
    ro.observe(stageFrame);
  }
  global.addEventListener('resize', resize);
  global.addEventListener('orientationchange', function () { setTimeout(resize, 120); });

  SFX.setTimbre(meta.equippedTimbre);
  resize();
  syncToolbarText();
  var qaSong = getQueryParam('qa_song');
  var startIdx = DAILY_SONG_IDX;
  if (qaSong) {
    for (var qi = 0; qi < SONGS.length; qi++) {
      if (SONGS[qi].id === qaSong) { startIdx = qi; break; }
    }
  }
  loadSong(startIdx, false, false);
  var qaStage = getQueryParam('qa_stage');
  if (qaStage && (qaStage === 'vienna' || qaStage === 'cyber' || qaStage === 'sakura' || qaStage === 'cosmos')) {
    meta.unlockedStages[qaStage] = true;
    meta.equippedStage = qaStage;
    rebuildStaticCache();
  }
  var qaState = getQueryParam('qa_state');
  if (qaState === 'playing') { startPerformance(false); state.songBeat = 1.6; draw(); }
  else if (qaState === 'ghost') {
    global.__PIANO_QA.setGhostMode();
    startPerformance(false);
    state.songBeat = 2.6;
    for (var gi = 0; gi < state.notes.length; gi++) {
      if (state.notes[gi].beat < state.songBeat - 0.1) { state.notes[gi].state = 'hit'; state.perfectCount++; state.judgedCount++; state.hitScoreSum += 1; }
    }
    state.combo = 12; state.maxCombo = 12; uiAcc.textContent = '100.0%';
    state.paused = true;
    draw();
  }
  else if (qaState === 'medley') {
    startMedley();
    state.medleyCleared = 2; state.medleySpeed = 1.10; state.medleyHearts = 3;
    syncToolbarText();
    state.songBeat = 2.0;
    for (var mqi = 0; mqi < state.notes.length; mqi++) {
      if (state.notes[mqi].beat < state.songBeat - 0.1) { state.notes[mqi].state = 'hit'; state.perfectCount++; state.judgedCount++; state.hitScoreSum += 1; }
    }
    state.combo = 24; state.maxCombo = 24; state.medleyMaxCombo = 24; uiAcc.textContent = '100.0%';
    state.paused = true;
    draw();
  }
  else if (qaState === 'holding') { global.__PIANO_QA.startActiveHoldDemo(); state.paused = true; draw(); }
  else if (qaState === 'result') { global.__PIANO_QA.showResultDemo(); }
  else if (qaState === 'studio_songs') { global.__PIANO_QA.openStudioDemo('songs'); }
  else if (qaState === 'studio_gear') { global.__PIANO_QA.openStudioDemo('studio'); }
  else if (qaState === 'studio_bounties') { global.__PIANO_QA.openStudioDemo('bounties'); }
  startLoop();
  syncHostFloatingBadge();
  setTimeout(syncHostFloatingBadge, 150);
  setTimeout(syncHostFloatingBadge, 600);
  if (isOnlineArenaAvailable()) {
    var urlRoom = global.YumoOnlineArena.getUrlRoomCode();
    if (urlRoom) {
      openDuelModal('live');
      duel.roomInput = urlRoom;
      renderRoomSlots();
      global.YumoOnlineArena.joinRoom('viral-piano', urlRoom, buildOnlineArenaHandlers());
    }
  }
})(window);
