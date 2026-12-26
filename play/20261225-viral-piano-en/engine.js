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
    haptic: function () {},
    isLeaderboardReady: function () { return Promise.resolve(false); },
    isRewardReady: function () { return Promise.resolve(false); },
    isNativeShareReady: function () { return Promise.resolve(false); },
    enableCloseRetention: function () {},
    submitScore: function () { return Promise.resolve({ ok: false }); },
    loadLeaderboard: function () { return Promise.resolve({ ok: false }); },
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

  var btnSongPill = document.getElementById('btn-song-pill');
  var btnMute = document.getElementById('btn-mute');
  var iconSoundOn = document.getElementById('icon-sound-on');
  var iconSoundOff = document.getElementById('icon-sound-off');
  var btnShuffle = document.getElementById('btn-shuffle');
  var btnSongbook = document.getElementById('btn-songbook');
  var dotSongbook = document.getElementById('dot-songbook');
  var btnLoop = document.getElementById('btn-loop');
  var btnMode = document.getElementById('btn-mode');
  var btnSpeed = document.getElementById('btn-speed');
  var btnTimbre = document.getElementById('btn-timbre');
  var btnStart = document.getElementById('btn-start');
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
  var btnRcRank = document.getElementById('btn-rc-rank');
  var btnRcReward = document.getElementById('btn-rc-reward');
  var btnRcReplay = document.getElementById('btn-rc-replay');
  var btnRcStudio = document.getElementById('btn-rc-studio');
  var dotRcStudio = document.getElementById('dot-rc-studio');
  var btnRcRandom = document.getElementById('btn-rc-random');

  var modalRank = document.getElementById('modal-rank');
  var rankTitle = document.getElementById('rank-title');
  var btnRankClose = document.getElementById('btn-rank-close');
  var rankMine = document.getElementById('rank-mine');
  var rankList = document.getElementById('rank-list');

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

  function saveMeta() {
    try {
      if (global.localStorage) global.localStorage.setItem(STORAGE_KEY, JSON.stringify(meta));
    } catch (e) {}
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
      if (meta.unlockedTimbres[tid]) out.push(tid);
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
    loopEnabled: false,
    mode: 'rhythm', // 'rhythm' | 'wait'
    speedIdx: 1,    // 0: 0.75x, 1: 1.0x, 2: 1.25x, 3: ghost 1.15x
    songBeat: -4,
    introPlayed: {},
    backingPlayed: {},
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
    xhsShareAvailable: false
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
      if (SFX.playSongPreview && state.song) {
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
    if (keepMedley && state.song.introChords) {
      var startRel = (state.song.leadBeats || 4) + state.songBeat;
      for (var ic = 0; ic < state.song.introChords.length; ic++) {
        if (state.song.introChords[ic].beat < startRel) state.introPlayed[ic] = true;
      }
    }
    state.backingPlayed = {};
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
    syncToolbarText();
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
    if (shareTextBox) shareTextBox.classList.add('is-hidden');
    if (btnRcShare) btnRcShare.textContent = state.xhsShareAvailable ? (LOC.shareCardBtn || LOC.shareBtn) : LOC.shareBtn;
    if (btnRcRank) btnRcRank.textContent = LOC.rankBtn;
    if (btnRcReward) btnRcReward.textContent = LOC.rewardBtn;
    if (btnRcStudio && btnRcStudio.childNodes[0]) btnRcStudio.childNodes[0].nodeValue = LOC.songbookBtn;
    btnRcReplay.textContent = isCN() ? '再冲串烧' : 'Retry Medley';
    btnRcRandom.textContent = LOC.nextRandomBtn;
    modalSongbook.classList.add('is-hidden');
    if (modalRank) modalRank.classList.add('is-hidden');
    modalResult.classList.remove('is-hidden');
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
        if (meta.lastDailyDayNum !== todayNum) {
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
    if (shareTextBox) shareTextBox.classList.add('is-hidden');
    if (btnRcShare) btnRcShare.textContent = state.xhsShareAvailable ? (LOC.shareCardBtn || LOC.shareBtn) : LOC.shareBtn;
    if (btnRcRank) btnRcRank.textContent = LOC.rankBtn;
    if (btnRcReward) btnRcReward.textContent = LOC.rewardBtn;
    if (btnRcStudio && btnRcStudio.childNodes[0]) btnRcStudio.childNodes[0].nodeValue = LOC.songbookBtn;
    btnRcReplay.textContent = LOC.replayBtn;
    btnRcRandom.textContent = LOC.nextRandomBtn;

    modalSongbook.classList.add('is-hidden');
    if (modalRank) modalRank.classList.add('is-hidden');
    modalResult.classList.remove('is-hidden');

    if (state.xhsRankAvailable && passedFloor && isFinite(acc)) {
      var isFullCombo = state.missCount === 0 && state.strayCount === 0 && state.earlyHoldCount === 0;
      var lbScore = calcVirtuosoScore(acc, spd, state.song.diff || 1, isFullCombo, ghost);
      B.submitScore(1, lbScore).then(function (res) {
        if (res && res.hidden && btnRcRank) {
          state.xhsRankAvailable = false;
          btnRcRank.classList.add('is-hidden');
        }
      });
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
          SFX.playBackingChord(chI.notes, chI.dur / beatsPerSec, 0.80, offI);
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
          SFX.playBackingChord(chB.notes, chB.dur / beatsPerSec, 0.72, offB);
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
      ctx.save();
      var cw = Math.min(w - 24, 248);
      roundRect(w * 0.5 - cw * 0.5, 8, cw, 42, 13);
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
      ctx.fillText(leadHead, w * 0.5, 20);
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 17px -apple-system, sans-serif';
      ctx.fillText(String(Math.max(1, remainBeats)), w * 0.5, 38);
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
      roundRect(w * 0.5 - hw * 0.5, 7, hw, 23, 11.5);
      ctx.fillStyle = pillBg;
      ctx.fill();
      ctx.strokeStyle = pillBorder;
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = pillColor;
      ctx.fillText(pillText, w * 0.5, 18.5);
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

  global.addEventListener('blur', function () { clearAllPressedKeys(false); });
  global.addEventListener('keydown', function (ev) {
    if (ev.repeat || isModalOpen()) return;
    var k = (ev.key || '').toLowerCase();
    var midi = keyByKb[k];
    if (midi !== undefined && state.kbHeld[k] === undefined) {
      state.kbHeld[k] = midi;
      holdKeyMidi(midi);
      pressKey(midi, false);
    }
  });
  global.addEventListener('keyup', function (ev) {
    var k = (ev.key || '').toLowerCase();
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
    if (btnMedley) btnMedley.textContent = LOC.medleyBtn;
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
  btnReadyShuffle.addEventListener('click', function () { SFX.unlock(); shuffleSong(false); });
  btnStart.addEventListener('click', function () { startPerformance(false); });
  if (btnMedley) btnMedley.addEventListener('click', startMedley);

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

  if (btnRcShare) {
    btnRcShare.addEventListener('click', function () {
      if (state.xhsShareAvailable) {
        B.triggerNativeShare().then(function (res) {
          if (!res || !res.ok) {
            if (shareTextBox) {
              shareTextBox.value = state.lastShareText;
              shareTextBox.classList.remove('is-hidden');
              try { shareTextBox.focus(); shareTextBox.select(); } catch (e) {}
            }
            btnRcShare.textContent = LOC.copiedBtn;
          }
        });
        return;
      }
      if (shareTextBox) {
        shareTextBox.value = state.lastShareText;
        shareTextBox.classList.remove('is-hidden');
        try { shareTextBox.focus(); shareTextBox.select(); } catch (e) {}
      }
      btnRcShare.textContent = LOC.copiedBtn;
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

  B.isLeaderboardReady().then(function (ok) {
    state.xhsRankAvailable = !!ok;
    if (ok && btnRcRank) btnRcRank.classList.remove('is-hidden');
  });
  B.isRewardReady().then(function (ok) {
    state.xhsRewardAvailable = !!ok;
    if (ok && btnRcReward) btnRcReward.classList.remove('is-hidden');
    if (ok) B.enableCloseRetention();
  });
  B.isNativeShareReady().then(function (ok) {
    state.xhsShareAvailable = !!ok;
    if (ok && btnRcShare) btnRcShare.textContent = LOC.shareCardBtn || LOC.shareBtn;
  });

  function onHideBackground() {
    clearAllPressedKeys(true);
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
      if (document.hidden) onHideBackground();
      else onShowForeground();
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
        audioStats: SFX.getDebugStats ? SFX.getDebugStats() : null
      };
    },
    _debug: {
      meta: meta,
      state: state,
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
})(window);
