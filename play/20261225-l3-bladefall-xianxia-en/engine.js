/* Bladefall: Ten Thousand Realms (L3 v3.3 — Tier-4 Masterpiece Engine)
 * - 100% Real Studio Illustrated Sprites & Visible Biome Courtyard Framing (Snow/Bamboo/Lava/Thunder/Jade)
 * - Boss/Enemy-vs-Player Standoff Physics + 5 Complete Boss AI Kits (Lunge / Blink+Spears / Meteors+Flame Nova / Frost Waves+Snare / Thunder Dragon)
 * - Stylized Elemental Projectiles (Daoist Fire Talismans, Frost Blade Rain, Jade Bamboo Spears, Frost Crescents, Dragon Orbs)
 * - Zero-Alloc 60fps Hot Path (Pre-baked Halo Canvases, Reusable drawList, Cached Per-Run Gear/Sect Bonuses, Bounded Pools)
 * - True 10–15h Progression: 25 Ascension Stages, Rarity-Weighted Soul Shards Forge, 5-Floor Endless Abyss Checkpoints, Daily Epoch Rotation & Consecutive Streak!
 * - Pure ES5 — Chrome 61+ / iOS 12+ safe.
 */
(function (global) {
  'use strict';

  var L = global.BLADEFALL_LOCALE;
  var D = global.BLADEFALL_DATA;
  var SFX = global.BLADEFALL_SFX;
  var B = global.YumoBridge || {
    isFeedRail: function () { return false; },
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
    loadCloudMeta: function () { return Promise.resolve({ ok: false }); },
    saveCloudMeta: function () {},
    flushCloudSaveNow: function () {},
    triggerReward: function () { return Promise.resolve({ ok: false }); },
    triggerNativeShare: function () { return Promise.resolve({ ok: false }); }
  };

  if (B.isFeedRail && B.isFeedRail()) {
    document.body.className = (document.body.className ? document.body.className + ' ' : '') + 'feed-rail-safe';
  }

  var MAX_ENEMIES = 62;
  var MAX_PROJ = 110;
  var MAX_ENEMY_PROJ = 40;
  var MAX_GEMS = 80;
  var MAX_PARTICLES = 72;
  var MAX_BOLTS = 28;
  var MAX_FLOATS = 24;
  var MAX_FROST = 10;
  var MAX_SLASHES = 8;
  var MAX_WAVES = 8;
  var MAX_TELEGRAPHS = 12;
  var MAX_SNARES = 4;
  var MAX_INK_SLASHES = 14;
  var MAX_HOVER_BLADES = 16;

  var canvas = document.getElementById('arena-canvas');
  var ctx = canvas.getContext('2d');

  // HUD DOM
  var elHudTop = document.querySelector('.hud-top');
  var elHpFill = document.getElementById('hud-hp-fill');
  var elHpText = document.getElementById('hud-hp-text');
  var elXpFill = document.getElementById('hud-xp-fill');
  var elLv = document.getElementById('hud-lv');
  var elFeverWrap = document.querySelector('.fever-bar-wrap');
  var elFeverFill = document.getElementById('hud-fever-fill');
  var elFeverText = document.getElementById('hud-fever-text');
  var elComboPill = document.getElementById('hud-combo');
  var elAltarPill = document.getElementById('hud-altar');
  var elWave = document.getElementById('hud-wave');
  var elKills = document.getElementById('hud-kills');
  var elBossBar = document.getElementById('boss-bar');
  var elBossAvatar = document.getElementById('boss-avatar');
  var elBossName = document.getElementById('boss-name');
  var elBossPoiseTag = document.getElementById('boss-poise-tag');
  var elBossFill = document.getElementById('boss-fill');
  var elBossPoiseFill = document.getElementById('boss-poise-fill');
  var elBossPoiseText = document.getElementById('boss-poise-text');
  var elRelicStrip = document.getElementById('relic-strip');
  var elFeverBtn = document.getElementById('btn-fever');
  var elFeverBtnLabel = document.getElementById('fever-btn-label');
  var elFeverBtnSub = document.getElementById('fever-btn-sub');
  var elDashBtn = document.getElementById('btn-dash');
  var elDashLabel = document.getElementById('dash-label');
  var elDashCd = document.getElementById('dash-cd');
  var elBanner = document.getElementById('banner-toast');

  // Start Hub DOM
  var modalStart = document.getElementById('modal-start');
  var elStones = document.getElementById('ui-stones');
  var elOre = document.getElementById('ui-ore');
  var elCultRank = document.getElementById('ui-cult-rank');
  var elDotGear = document.getElementById('dot-gear');
  var elDotMeta = document.getElementById('dot-meta');
  var elDotCodex = document.getElementById('dot-codex');
  var elRealmStrip = document.getElementById('realm-strip');
  var elTierStrip = document.getElementById('tier-strip');
  var elRealmBossThumb = document.getElementById('realm-boss-thumb');
  var elRealmPrevTitle = document.getElementById('realm-preview-title');
  var elRealmPrevBoss = document.getElementById('realm-preview-boss');
  var elRealmPrevHint = document.getElementById('realm-preview-hint');
  var elDailyTag = document.getElementById('daily-tag');
  var elDailyStreak = document.getElementById('daily-streak');
  var elDailyReward = document.getElementById('daily-reward');
  var elDailyMod = document.getElementById('daily-mod');
  var elChampStrip = document.getElementById('champ-strip');
  var elChampBadge = document.getElementById('champ-badge');
  var elChampText = document.getElementById('champ-text');
  var elSupporterPill = document.getElementById('supporter-pill');
  var elSectHead = document.getElementById('sect-strip-head');
  var elSectRow = document.getElementById('sect-row');
  var btnForge1 = document.getElementById('btn-forge-1');
  var btnForge5 = document.getElementById('btn-forge-5');
  var elForgeToast = document.getElementById('forge-toast');
  var elGearGrid = document.getElementById('gear-grid');
  var elMetaBtns = document.getElementById('meta-btns');
  var elSubtabGoal = document.getElementById('subtab-goal');
  var elSubtabEvo = document.getElementById('subtab-evo');
  var elCodexPaneGoal = document.getElementById('codex-pane-goal');
  var elCodexPaneEvo = document.getElementById('codex-pane-evo');
  var elEvoRecipeList = document.getElementById('evo-recipe-list');
  var elCodexGoalList = document.getElementById('codex-goal-list');
  var btnStartRealm = document.getElementById('btn-start-realm');
  var btnStartDaily = document.getElementById('btn-start-daily');

  // Level-up / Chest / Result / Rank DOM
  var modalLevelup = document.getElementById('modal-levelup');
  var elLuBadge = document.getElementById('lu-badge');
  var elLuSub = document.getElementById('lu-sub');
  var elLuList = document.getElementById('lu-list');
  var btnReroll = document.getElementById('btn-reroll');
  var modalChest = document.getElementById('modal-chest');
  var elChestBadge = document.getElementById('chest-badge');
  var elChestSub = document.getElementById('chest-sub');
  var elChestList = document.getElementById('chest-list');
  var btnChestClaim = document.getElementById('btn-chest-claim');
  var modalResult = document.getElementById('modal-result');
  var elResSeries = document.getElementById('res-series');
  var elResTitle = document.getElementById('res-title');
  var elResStamp = document.getElementById('res-stamp');
  var elResUnlock = document.getElementById('res-unlock-banner');
  var elResScoreK = document.getElementById('res-score-k');
  var elResScoreV = document.getElementById('res-score-v');
  var elResBeat = document.getElementById('res-beat');
  var elResStats = document.getElementById('res-stats');
  var elResDps = document.getElementById('res-dps');
  var elResBuild = document.getElementById('res-build');
  var elResHook = document.getElementById('res-hook');
  var elResDare = document.getElementById('res-dare');
  var elShareBox = document.getElementById('share-box');
  var btnShare = document.getElementById('btn-share');
  var btnRank = document.getElementById('btn-rank');
  var btnReward = document.getElementById('btn-reward');
  var btnReplay = document.getElementById('btn-replay');
  var btnHome = document.getElementById('btn-home');
  var modalRank = document.getElementById('modal-rank');
  var elRankTitle = document.getElementById('rank-title');
  var elRankMine = document.getElementById('rank-mine');
  var elRankList = document.getElementById('rank-list');
  var btnRankClose = document.getElementById('btn-rank-close');
  var btnPause = document.getElementById('btn-pause');
  var btnMute = document.getElementById('btn-mute');
  var iconSndOn = document.getElementById('icon-snd-on');
  var iconSndOff = document.getElementById('icon-snd-off');

  function isCN() { return L && L.lang === 'cn'; }
  function tName(o) { return isCN() ? o.name_cn : o.name_en; }
  function tShort(o) { return isCN() ? (o.short_cn || o.name_cn) : (o.short_en || o.name_en); }
  function tDesc(o) { return isCN() ? o.desc_cn : o.desc_en; }
  function tUnit(o) { return isCN() ? o.unit_cn : o.unit_en; }
  function tLore(o) { return isCN() ? o.lore_cn : o.lore_en; }
  function tBossName(o) { return isCN() ? o.bossName_cn : o.bossName_en; }
  function tBossCry(o) { return isCN() ? o.bossCry_cn : o.bossCry_en; }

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

  function getLocalDayNum() {
    var d = new Date();
    return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
  }

  function makePrng(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s + 0x6D2B79F5) >>> 0;
      var t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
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

  // ==================== PERSISTENT SAVE (STRICT FINITE SANITIZATION) ====================
  function defaultMeta() {
    var gear = {};
    for (var gi = 0; gi < D.GEAR_SLOTS.length; gi++) {
      gear[D.GEAR_SLOTS[gi].id] = { rar: 0, lv: 0, copies: 0 };
    }
    var sectM = {};
    for (var si = 0; si < D.SECTS.length; si++) {
      sectM[D.SECTS[si].id] = { lv: 1, xp: 0 };
    }
    return {
      stones: 80, ore: 60,
      hp: 0, atk: 0, xp: 0, crit: 0, greed: 0, revive: 0,
      realmStars: { r1_jade: 0, r2_bamboo: 0, r3_lava: 0, r4_snow: 0, r5_thunder: 0 },
      gear: gear, forgePity: 0,
      sectMastery: sectM,
      evosSeen: {}, claimedGoals: {},
      totalKills: 0, totalParry: 0, bestCombo: 0, bestScore: 0, bestFloor: 0,
      dailyWins: 0, dailyStreak: 0, lastDailyDayNum: 0
    };
  }

  function loadMeta() {
    var def = defaultMeta();
    try {
      var raw = global.localStorage && global.localStorage.getItem('yumo_bladefall_meta_v3');
      if (!raw && global.localStorage) {
        var oldRaw = global.localStorage.getItem('yumo_bladefall_meta_v1');
        if (oldRaw) {
          var o = JSON.parse(oldRaw);
          if (o && typeof o === 'object' && !Array.isArray(o)) {
            def.stones = safeInt(o.stones, 80, 80, 9999999);
            def.hp = safeInt(o.hp, 0, 0, 10);
            def.atk = safeInt(o.atk, 0, 0, 10);
            def.xp = safeInt(o.xp, 0, 0, 10);
            def.crit = safeInt(o.crit, 0, 0, 10);
            def.bestScore = safeInt(o.bestScore, 0, 0, 9999999);
          }
        }
        return def;
      }
      if (raw) {
        var p = JSON.parse(raw);
        if (p && typeof p === 'object' && !Array.isArray(p)) {
          def.stones = safeInt(p.stones, 80, 0, 9999999);
          def.ore = safeInt(p.ore, 60, 0, 9999999);
          def.hp = safeInt(p.hp, 0, 0, 10);
          def.atk = safeInt(p.atk, 0, 0, 10);
          def.xp = safeInt(p.xp, 0, 0, 10);
          def.crit = safeInt(p.crit, 0, 0, 10);
          def.greed = safeInt(p.greed, 0, 0, 8);
          def.revive = safeInt(p.revive, 0, 0, 3);
          def.forgePity = safeInt(p.forgePity, 0, 0, 99);
          def.totalKills = safeInt(p.totalKills, 0, 0, 99999999);
          def.totalParry = safeInt(p.totalParry, 0, 0, 9999999);
          def.bestCombo = safeInt(p.bestCombo, 0, 0, 99999);
          def.bestScore = safeInt(p.bestScore, 0, 0, 9999999);
          def.bestFloor = safeInt(p.bestFloor, 0, 0, 100);
          def.dailyWins = safeInt(p.dailyWins, 0, 0, 99999);
          def.dailyStreak = safeInt(p.dailyStreak, 0, 0, 9999);
          def.lastDailyDayNum = safeInt(p.lastDailyDayNum, 0, 0, 999999);
          if (p.realmStars && typeof p.realmStars === 'object' && !Array.isArray(p.realmStars)) {
            for (var rk in def.realmStars) {
              if (Object.prototype.hasOwnProperty.call(p.realmStars, rk)) {
                def.realmStars[rk] = safeInt(p.realmStars[rk], 0, 0, 5);
              }
            }
          }
          if (p.gear && typeof p.gear === 'object' && !Array.isArray(p.gear)) {
            for (var gk in def.gear) {
              if (p.gear[gk] && typeof p.gear[gk] === 'object' && !Array.isArray(p.gear[gk])) {
                def.gear[gk] = {
                  rar: safeInt(p.gear[gk].rar, 0, 0, 5),
                  lv: safeInt(p.gear[gk].lv, 0, 0, 20),
                  copies: safeInt(p.gear[gk].copies, 0, 0, 99999)
                };
              }
            }
          }
          if (p.sectMastery && typeof p.sectMastery === 'object' && !Array.isArray(p.sectMastery)) {
            for (var sk in def.sectMastery) {
              if (p.sectMastery[sk] && typeof p.sectMastery[sk] === 'object' && !Array.isArray(p.sectMastery[sk])) {
                def.sectMastery[sk] = {
                  lv: safeInt(p.sectMastery[sk].lv, 1, 1, 10),
                  xp: safeInt(p.sectMastery[sk].xp, 0, 0, 999999)
                };
              }
            }
          }
          def.evosSeen = sanitizeBoolMap(p.evosSeen);
          def.claimedGoals = sanitizeBoolMap(p.claimedGoals);
        }
      }
    } catch (e) {}
    return def;
  }

  function saveMeta(m, skipCloud) {
    try {
      if (global.localStorage) global.localStorage.setItem('yumo_bladefall_meta_v3', JSON.stringify(m));
    } catch (e) {}
    if (!skipCloud && B.saveCloudMeta) {
      B.saveCloudMeta('bladefall_save', 'meta_v3', m);
    }
  }

  function mergeCloudMeta(remote) {
    if (!remote || typeof remote !== 'object' || Array.isArray(remote)) return false;
    var improved = false;
    var numKeys = ['stones', 'ore', 'hp', 'atk', 'xp', 'crit', 'greed', 'revive', 'totalKills', 'totalParry', 'bestCombo', 'bestScore', 'bestFloor', 'dailyWins'];
    var maxCaps = { stones: 9999999, ore: 9999999, hp: 10, atk: 10, xp: 10, crit: 10, greed: 8, revive: 3, totalKills: 99999999, totalParry: 9999999, bestCombo: 99999, bestScore: 9999999, bestFloor: 100, dailyWins: 99999 };
    for (var i = 0; i < numKeys.length; i++) {
      var k = numKeys[i];
      var rv = safeInt(remote[k], 0, 0, maxCaps[k]);
      if (rv > (meta[k] || 0)) { meta[k] = rv; improved = true; }
    }
    var rDay = safeInt(remote.lastDailyDayNum, 0, 0, 999999);
    var rStreak = safeInt(remote.dailyStreak, 0, 0, 9999);
    if (rDay > meta.lastDailyDayNum) {
      meta.lastDailyDayNum = rDay;
      meta.dailyStreak = rStreak;
      improved = true;
    } else if (rDay === meta.lastDailyDayNum && rStreak > meta.dailyStreak) {
      meta.dailyStreak = rStreak;
      improved = true;
    }
    if (remote.realmStars && typeof remote.realmStars === 'object') {
      for (var rk in meta.realmStars) {
        if (!Object.prototype.hasOwnProperty.call(meta.realmStars, rk)) continue;
        var rs = safeInt(remote.realmStars[rk], 0, 0, 5);
        if (rs > meta.realmStars[rk]) { meta.realmStars[rk] = rs; improved = true; }
      }
    }
    if (remote.gear && typeof remote.gear === 'object') {
      for (var gk in meta.gear) {
        if (!Object.prototype.hasOwnProperty.call(meta.gear, gk)) continue;
        var rg = remote.gear[gk];
        if (rg && typeof rg === 'object') {
          var rRar = safeInt(rg.rar, 0, 0, 5);
          var rLv = safeInt(rg.lv, 0, 0, 20);
          var rCop = safeInt(rg.copies, 0, 0, 99999);
          if (rRar > meta.gear[gk].rar) { meta.gear[gk].rar = rRar; improved = true; }
          if (rLv > meta.gear[gk].lv) { meta.gear[gk].lv = rLv; improved = true; }
          if (rCop > meta.gear[gk].copies) { meta.gear[gk].copies = rCop; improved = true; }
        }
      }
    }
    if (remote.sectMastery && typeof remote.sectMastery === 'object') {
      for (var sk in meta.sectMastery) {
        if (!Object.prototype.hasOwnProperty.call(meta.sectMastery, sk)) continue;
        var rsm = remote.sectMastery[sk];
        if (rsm && typeof rsm === 'object') {
          var sLv = safeInt(rsm.lv, 1, 1, 10);
          var sXp = safeInt(rsm.xp, 0, 0, 999999);
          if (sLv > meta.sectMastery[sk].lv || (sLv === meta.sectMastery[sk].lv && sXp > meta.sectMastery[sk].xp)) {
            meta.sectMastery[sk].lv = sLv;
            meta.sectMastery[sk].xp = sXp;
            improved = true;
          }
        }
      }
    }
    if (remote.evosSeen && typeof remote.evosSeen === 'object') {
      for (var ei = 0; ei < D.EVOLUTIONS.length; ei++) {
        var eid = D.EVOLUTIONS[ei].id;
        if (Object.prototype.hasOwnProperty.call(remote.evosSeen, eid) && remote.evosSeen[eid] === true && !meta.evosSeen[eid]) {
          meta.evosSeen[eid] = true; improved = true;
        }
      }
    }
    if (remote.claimedGoals && typeof remote.claimedGoals === 'object') {
      for (var ci = 0; ci < D.CODEX_GOALS.length; ci++) {
        var cid = D.CODEX_GOALS[ci].id;
        if (Object.prototype.hasOwnProperty.call(remote.claimedGoals, cid) && remote.claimedGoals[cid] === true && !meta.claimedGoals[cid]) {
          meta.claimedGoals[cid] = true; improved = true;
        }
      }
    }
    if (improved) saveMeta(meta, true);
    return improved;
  }

  var meta = loadMeta();

  // ==================== REAL STUDIO IMAGES + PRE-BAKED HALOS (ZERO PER-FRAME ALLOC!) ====================
  var IMG = {};
  var ASSET_MAP = {
    bg_r1: './arena-bg.webp', bg_r2: './realm-2-bamboo.webp', bg_r3: './realm-3-lava.webp',
    bg_r4: './realm-4-snow.webp', bg_r5: './realm-5-thunder.webp',
    hero: './hero-cultivator.webp', imp: './mob-imp.webp', wolf: './mob-wolf.webp',
    caster: './mob-caster.webp', golem: './mob-golem.webp',
    boss1: './boss-1-wolf.webp', boss2: './boss-2-bamboo.webp', boss3: './boss-3-flame.webp',
    boss4: './boss-4-frost.webp', boss5: './boss-5-dragon.webp',
    casket: './sprite-casket.webp', sword: './sprite-sword.webp',
    stele: './sprite-stele.webp', altar: './sprite-altar.webp', jar: './sprite-jar.webp'
  };

  var REALM_BG_KEYS = ['bg_r1', 'bg_r2', 'bg_r3', 'bg_r4', 'bg_r5'];
  var DASH_6_4 = [6, 4];
  var DASH_8_5 = [8, 5];
  var DASH_EMPTY = [];

  for (var ak in ASSET_MAP) {
    if (!Object.prototype.hasOwnProperty.call(ASSET_MAP, ak)) continue;
    (function (key, url) {
      var im = new Image(); im._ready = false;
      im.onload = function () { im._ready = true; };
      im.src = url;
      IMG[key] = im;
    })(ak, ASSET_MAP[ak]);
  }

  function imgReady(key) {
    var im = IMG[key];
    return !!(im && im._ready && im.naturalWidth > 0);
  }

  function realmBgKey(realmIdx) {
    return REALM_BG_KEYS[realmIdx % 5];
  }

  function makeRelicSvg(id, color, sz) {
    var col = color || '#fde047';
    var s = sz || 24;
    var inner = '';
    if (id === 'lotus_sword' || id === 'evo_thunder_blades') {
      inner = '<path d="M12 1.5L15.2 12.5L12 16L8.8 12.5Z" fill="' + col + '" stroke="#fef08a" stroke-width="1"/><path d="M12 3.5V14" stroke="#ecfdf5" stroke-width="1.2"/><path d="M6.5 14.5C9 13.2 15 13.2 17.5 14.5L15.5 16.5H8.5Z" fill="#d97706" stroke="#fde047" stroke-width="0.9"/><rect x="10.8" y="16.5" width="2.4" height="4.2" rx="0.8" fill="#78350f" stroke="#fde047" stroke-width="0.8"/><circle cx="12" cy="21.5" r="1.4" fill="#fde047"/>';
    } else if (id === 'sky_thunder') {
      inner = '<circle cx="12" cy="12" r="9.5" fill="rgba(168,85,247,0.22)" stroke="#c084fc" stroke-width="1.2"/><polygon points="13.5,2.5 6.5,13 11.5,13 9.8,21.5 17.8,10.2 12.8,10.2" fill="#fde047" stroke="' + col + '" stroke-width="1.2"/>';
    } else if (id === 'flame_talisman' || id === 'evo_phoenix_inferno') {
      inner = '<path d="M6.5 2.5H17.5V20.5L14.5 18.8L12 21L9.5 18.8L6.5 20.5Z" fill="#9a3412" stroke="#fde047" stroke-width="1.3"/><path d="M9.5 6H14.5M12 6V11M9.2 10.5H14.8" stroke="#fef08a" stroke-width="1.4" stroke-linecap="round"/><path d="M12 11.5C14 13.5 14.2 15.8 12 17.5C9.8 15.8 10 13.5 12 11.5Z" fill="' + col + '"/>';
    } else if (id === 'bagua_shield' || id === 'evo_taiji_flash') {
      inner = '<polygon points="12,1.8 19.2,4.8 22.2,12 19.2,19.2 12,22.2 4.8,19.2 1.8,12 4.8,4.8" fill="rgba(14,116,144,0.42)" stroke="#fde047" stroke-width="1.4"/><circle cx="12" cy="12" r="5.5" fill="#0f172a" stroke="' + col + '" stroke-width="1.4"/><path d="M12 6.5A5.5 5.5 0 0 1 12 17.5A2.75 2.75 0 0 1 12 12A2.75 2.75 0 0 0 12 6.5Z" fill="#e0f2fe"/><circle cx="12" cy="9.2" r="1" fill="#0f172a"/><circle cx="12" cy="14.8" r="1" fill="#e0f2fe"/>';
    } else if (id === 'spirit_magnet') {
      inner = '<path d="M12 2L19 9.5L16.5 19.5L12 22L7.5 19.5L5 9.5Z" fill="rgba(16,185,129,0.38)" stroke="#fde047" stroke-width="1.4"/><polygon points="12,5.5 15.8,11 12,17.5 8.2,11" fill="' + col + '" stroke="#fef08a" stroke-width="0.9"/>';
    } else if (id === 'wind_step') {
      inner = '<path d="M3 9.5C6 6 11 5.5 15 6.5C18 7.2 19.5 5.5 18 4.2M3.5 14.5C7.5 12.2 13 12 17.5 13.5C20 14.5 21 17 18.8 18.2M6 18.5C9.5 17.2 13.5 17.2 16 18.8" stroke="' + col + '" stroke-width="2.1" stroke-linecap="round" fill="none"/><path d="M5 11.2H14" stroke="#fef08a" stroke-width="1.4" stroke-linecap="round"/>';
    } else if (id === 'frost_rain' || id === 'evo_frost_domain') {
      inner = '<polygon points="12,2 14.2,9.5 21,7 15.5,12 21,17 14.2,14.5 12,22 9.8,14.5 3,17 8.5,12 3,7 9.8,9.5" fill="rgba(56,189,248,0.45)" stroke="#e0f2fe" stroke-width="1.2"/><circle cx="12" cy="12" r="2.6" fill="#fef08a"/>';
    } else if (id === 'jade_gourd') {
      inner = '<path d="M10 2.5H14L13.4 5.2H10.6Z" fill="#b45309" stroke="#fde047" stroke-width="0.9"/><circle cx="12" cy="8.2" r="3.4" fill="#047857" stroke="#6ee7b7" stroke-width="1.3"/><circle cx="12" cy="16" r="5.4" fill="#065f46" stroke="' + col + '" stroke-width="1.4"/><path d="M8.4 11.4H15.6" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/><circle cx="10.2" cy="14.5" r="1.1" fill="#a7f3d0"/>';
    } else if (id === 'blood_blade' || id === 'evo_blood_asura') {
      inner = '<path d="M19.5 3.5C12 4.2 6.5 10 5.5 18.5C10.5 17.5 15 13.8 18.5 8.5Z" fill="#9f1239" stroke="' + col + '" stroke-width="1.4"/><path d="M18 5.2C12.5 6.5 8.5 10.8 7.5 16.5" stroke="#fef08a" stroke-width="1.2" fill="none"/><path d="M4.2 19.8L8.5 15.5" stroke="#fde047" stroke-width="2.4" stroke-linecap="round"/>';
    } else {
      inner = '<path d="M10.5 3.5C10.5 2.2 13.5 2.2 13.5 3.5V5.2H10.5Z" fill="#fde047"/><path d="M12 5C8 5 6.2 8.2 6 13.5L4.5 17.8H19.5L18 13.5C17.8 8.2 16 5 12 5Z" fill="#92400e" stroke="#fde047" stroke-width="1.4"/><path d="M7.5 13.5H16.5M8.2 9.5H15.8" stroke="#fef08a" stroke-width="1.1"/><circle cx="12" cy="19.8" r="1.8" fill="#fde047"/>';
    }
    return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" aria-hidden="true">' + inner + '</svg>';
  }

  function bakeHaloCanvas(size, innerCol, midCol) {
    var c = document.createElement('canvas');
    c.width = size; c.height = size;
    var g = c.getContext('2d');
    var half = size * 0.5;
    var gr = g.createRadialGradient(half, half, half * 0.1, half, half, half);
    gr.addColorStop(0, innerCol);
    gr.addColorStop(0.55, midCol);
    gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, size, size);
    return c;
  }

  var HALO_HERO = bakeHaloCanvas(112, 'rgba(110, 231, 183, 0.30)', 'rgba(52, 211, 153, 0.12)');
  var HALO_BOSS = bakeHaloCanvas(216, 'rgba(253, 224, 71, 0.34)', 'rgba(251, 113, 133, 0.16)');
  var drawListBuf = [];
  function cmpEnemyY(a, b) { return a.y - b.y; }

  // ==================== PROGRESSION & STAT HELPERS ====================
  function getTotalStars() {
    var s = 0;
    for (var i = 0; i < 5; i++) s += (meta.realmStars[D.REALMS[i].id] || 0);
    return s;
  }

  function isRealmUnlocked(idx) {
    if (idx === 0) return true;
    if (idx >= 1 && idx <= 4) return (meta.realmStars[D.REALMS[idx - 1].id] || 0) >= 1;
    if (idx === 5) return (meta.realmStars.r5_thunder || 0) >= 1;
    return false;
  }

  function getUnlockedCampaignCount() {
    var n = 1;
    for (var i = 1; i < 5; i++) { if (isRealmUnlocked(i)) n = i + 1; }
    return n;
  }

  function getMaxTierForRealm(realmId) {
    return Math.min(5, (meta.realmStars[realmId] || 0) + 1);
  }

  function isSectUnlocked(sect) {
    if (!sect || sect.unlockType === 'free') return true;
    if (sect.unlockType === 'realm2') return (meta.realmStars.r2_bamboo || 0) >= 1;
    if (sect.unlockType === 'realm4') return (meta.realmStars.r4_snow || 0) >= 1 || meta.totalKills >= 500;
    return true;
  }

  function getEndlessCheckpointFloor() {
    var bf = meta.bestFloor || 0;
    if (bf < 5) return 1;
    return Math.min(96, Math.floor(bf / 5) * 5);
  }

  function getTodayDailyInfo() {
    var dayNum = getLocalDayNum();
    var unlocked = getUnlockedCampaignCount();
    var rIdx = dayNum % unlocked;
    var mIdx = (dayNum * 5 + 1) % D.DAILY_MODIFIERS.length;
    var doneToday = meta.lastDailyDayNum === dayNum;
    var activeStreak = (meta.lastDailyDayNum === dayNum || meta.lastDailyDayNum === dayNum - 1) ? meta.dailyStreak : 0;
    return {
      dayNum: dayNum,
      realm: D.REALMS[rIdx],
      mod: D.DAILY_MODIFIERS[mIdx],
      doneToday: doneToday,
      streak: activeStreak
    };
  }

  function getGearSlotValue(slotId) {
    var spec = null;
    for (var i = 0; i < D.GEAR_SLOTS.length; i++) {
      if (D.GEAR_SLOTS[i].id === slotId) { spec = D.GEAR_SLOTS[i]; break; }
    }
    var g = meta.gear[slotId] || { rar: 0, lv: 0, copies: 0 };
    var rarObj = D.GEAR_RARITIES[g.rar] || D.GEAR_RARITIES[0];
    return Math.round((spec.baseVal + g.lv * spec.stepVal) * rarObj.mult);
  }

  function computeGearTotals() {
    return {
      atkPct: getGearSlotValue('weapon'),
      hpFlat: getGearSlotValue('armor'),
      spdFlat: Math.min(90, getGearSlotValue('boots')),
      critPct: getGearSlotValue('pendant'),
      critDmgPct: getGearSlotValue('bracers'),
      yieldPct: getGearSlotValue('seal'),
      wepRar: (meta.gear.weapon && meta.gear.weapon.rar) || 0,
      armRar: (meta.gear.armor && meta.gear.armor.rar) || 0,
      booRar: (meta.gear.boots && meta.gear.boots.rar) || 0,
      penRar: (meta.gear.pendant && meta.gear.pendant.rar) || 0,
      braRar: (meta.gear.bracers && meta.gear.bracers.rar) || 0,
      seaRar: (meta.gear.seal && meta.gear.seal.rar) || 0
    };
  }

  function computeSectMasteryBonuses() {
    var q = ((meta.sectMastery.qingyun && meta.sectMastery.qingyun.lv) || 1) - 1;
    var z = ((meta.sectMastery.zixiao && meta.sectMastery.zixiao.lv) || 1) - 1;
    var x = ((meta.sectMastery.xuanji && meta.sectMastery.xuanji.lv) || 1) - 1;
    var t = ((meta.sectMastery.taixu && meta.sectMastery.taixu.lv) || 1) - 1;
    var b = ((meta.sectMastery.xuesha && meta.sectMastery.xuesha.lv) || 1) - 1;
    return { atkPct: q * 2, critPct: z * 1, xpPct: x * 3, hpFlat: t * 8, critDmgPct: b * 4 };
  }

  function getCultivationRank() {
    var pts = meta.hp + meta.atk + meta.xp + meta.crit + meta.greed + meta.revive * 3 + getTotalStars() * 2;
    for (var k in meta.gear) {
      if (Object.prototype.hasOwnProperty.call(meta.gear, k)) pts += meta.gear[k].rar * 3;
    }
    var chosen = D.CULTIVATION_RANKS[0];
    for (var i = 0; i < D.CULTIVATION_RANKS.length; i++) {
      if (pts >= D.CULTIVATION_RANKS[i].minPts) chosen = D.CULTIVATION_RANKS[i];
    }
    return isCN() ? chosen.cn : chosen.en;
  }

  function getGoalProgress(goal) {
    if (goal.stat === 'r1') return meta.realmStars.r1_jade >= 1 ? 1 : 0;
    if (goal.stat === 'r2') return meta.realmStars.r2_bamboo >= 1 ? 1 : 0;
    if (goal.stat === 'r3') return meta.realmStars.r3_lava >= 1 ? 1 : 0;
    if (goal.stat === 'r4') return meta.realmStars.r4_snow >= 1 ? 1 : 0;
    if (goal.stat === 'r5') return meta.realmStars.r5_thunder >= 1 ? 1 : 0;
    if (goal.stat === 'totalStars') return getTotalStars();
    if (goal.stat === 'dailyWins') return meta.dailyWins;
    if (goal.stat === 'totalKills') return meta.totalKills;
    if (goal.stat === 'bestCombo') return meta.bestCombo;
    if (goal.stat === 'totalParry') return meta.totalParry;
    if (goal.stat === 'bestFloor') return meta.bestFloor;
    if (goal.stat === 'maxGearRar') {
      var mx = 0;
      for (var k in meta.gear) { if (meta.gear[k].rar > mx) mx = meta.gear[k].rar; }
      return mx;
    }
    if (goal.stat === 'maxSectLv') {
      var ms = 1;
      for (var sk in meta.sectMastery) { if (meta.sectMastery[sk].lv > ms) ms = meta.sectMastery[sk].lv; }
      return ms;
    }
    if (goal.stat === 'evoCount') {
      var ec = 0;
      for (var ek in meta.evosSeen) { if (meta.evosSeen[ek]) ec++; }
      return ec;
    }
    return 0;
  }

  function countClaimableGoals() {
    var cnt = 0;
    for (var i = 0; i < D.CODEX_GOALS.length; i++) {
      var g = D.CODEX_GOALS[i];
      if (!meta.claimedGoals[g.id] && getGoalProgress(g) >= g.target) cnt++;
    }
    return cnt;
  }

  function hasGearActionReady() {
    if (meta.ore >= 50) return true;
    for (var i = 0; i < D.GEAR_SLOTS.length; i++) {
      var g = meta.gear[D.GEAR_SLOTS[i].id];
      var r = D.GEAR_RARITIES[g.rar];
      if (r && r.fuseNeed > 0 && g.copies >= r.fuseNeed) return true;
    }
    return false;
  }

  function hasAffordableMeridian() {
    for (var i = 0; i < D.META_UPGRADES.length; i++) {
      var u = D.META_UPGRADES[i];
      var lv = meta[u.id] || 0;
      if (lv < u.maxLv && meta.stones >= (u.baseCost + lv * u.stepCost)) return true;
    }
    return false;
  }

  // ==================== RUNTIME STATE ====================
  var nextEnemyId = 1;
  var ambientFlakes = [];
  for (var fi = 0; fi < 28; fi++) {
    ambientFlakes.push({
      x: ((fi * 73) % 440) - 220,
      y: ((fi * 127) % 720) - 360,
      vx: ((fi % 5) - 2) * 10,
      vy: 14 + (fi % 4) * 8,
      r: 2.0 + (fi % 3) * 1.1,
      alt: fi % 3 === 0
    });
  }

  var state = {
    w: 390, h: 844, dpr: 1, canvasRect: null,
    rafId: null, winDelay: -1, pendingLevelUps: 0, hudAcc: 0, lastTouchMs: 0, pausedByBg: false,
    phase: 'start', activeTab: 'realm', codexSub: 'goal',
    realmIdx: 0, tierIdx: 0, sectIdx: 0,
    dailyMode: false, dailyMod: null,
    activeRealm: D.REALMS[0], activeAsc: D.ASCENSIONS[0],
    gearTotals: computeGearTotals(),
    sectBonuses: computeSectMasteryBonuses(),
    abyssFloor: 1, abyssNextBossAt: 40, abyssBossAliveSec: 0, abyssFloorEnraged: false, abyssConquered100: false,
    rng: Math.random,
    elapsed: 0, enraged: false, enrageRingAcc: 0, bracerBladeCd: 0,
    kills: 0, parries: 0, parriesScored: 0, score: 0, runOreBonus: 0,
    shake: 0, hitStop: 0, cutFlash: 0, toastTimer: null,
    bossSpawned: false, miniBossSpawned: false, bossDefeated: false, bossRef: null,
    earlyWaveSpawned: false, jarAcc: 0, jars: [], sealPopup: null,
    endlessUseCheckpoint: true,
    fever: 0, feverReady: false, feverActive: 0, feverVolleyAcc: 0,
    combo: 0, maxCombo: 0, comboTimer: 0, comboTierReached: 0,
    rerollsLeft: 2, lastChoiceKeys: [],
    shrine: null, shrineSpawned: false, nextAbyssShrineAt: 32,
    steleStormTimer: 0, steleStormAcc: 0, altarTrialLeft: 0, altarTrialTimer: 0,
    topChamp: null, hasSupporterAura: false,
    dps: {}, chests: [], waves: [], frostZones: [], slashArcs: [], snareZones: [],
    inkSlashes: [], hoverBlades: [],
    lastFrameMs: 0, spawnAcc: 0, eliteAcc: 0,
    thunderAcc: 0, talismanAcc: 0, baguaAcc: 0, frostAcc: 0, gourdAcc: 0, bloodAcc: 0, bellAcc: 0,
    bloodHitCounter: 0,
    camX: 0, camY: 0,
    joy: { active: false, id: null, ox: 0, oy: 0, x: 0, y: 0, dx: 0, dy: 0 },
    keys: {},
    player: {
      x: 0, y: 0, vx: 0, vy: 0, hp: 100, maxHp: 100, xp: 0, xpNext: 32, lv: 1,
      invuln: 0, revivesLeft: 0, chillTimer: 0,
      dashTime: 0, dashCd: 0, dashMaxCd: 2.75, dashDx: 1, dashDy: 0,
      parryBuff: 0, facing: 0, faceSign: 1, orbitAngle: 0, moving: false
    },
    relics: {}, evos: {},
    enemies: [], proj: [], enemyProj: [], telegraphs: [], gems: [], particles: [], bolts: [], floats: [], afterimages: [],
    lastShareText: '', nextActionRealmIdx: null, nextActionTierIdx: null,
    xhsRankAvailable: false, xhsRewardAvailable: false, xhsShareAvailable: false
  };

  function setCombatHudVisible(show) {
    var fn = show ? 'remove' : 'add';
    if (elHudTop) elHudTop.classList[fn]('is-hidden');
    if (elRelicStrip) elRelicStrip.classList[fn]('is-hidden');
    if (elDashBtn) elDashBtn.classList[fn]('is-hidden');
    if (!show && elFeverBtn) elFeverBtn.classList.add('is-hidden');
    if (!show && elBossBar) elBossBar.classList.add('is-hidden');
  }

  function refreshCanvasRect() { state.canvasRect = canvas.getBoundingClientRect(); }

  function resize() {
    var parent = canvas.parentElement;
    var w = Math.max(260, Math.floor((parent && parent.clientWidth) || global.innerWidth || 390));
    var h = Math.max(400, Math.floor((parent && parent.clientHeight) || global.innerHeight || 700));
    var dpr = Math.min(2, global.devicePixelRatio || 1);
    state.w = w; state.h = h; state.dpr = dpr;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    refreshCanvasRect();
  }

  function showBanner(msg, durMs) {
    elBanner.textContent = msg;
    elBanner.classList.remove('is-hidden');
    if (state.toastTimer) clearTimeout(state.toastTimer);
    if (durMs > 0) {
      state.toastTimer = setTimeout(function () { elBanner.classList.add('is-hidden'); }, durMs);
    } else { state.toastTimer = null; }
  }

  function pushBolt(obj) { if (state.bolts.length >= MAX_BOLTS) state.bolts.shift(); state.bolts.push(obj); }
  function pushTelegraph(obj) { if (state.telegraphs.length >= MAX_TELEGRAPHS) state.telegraphs.shift(); state.telegraphs.push(obj); }
  function pushSlash(obj) { if (state.slashArcs.length >= MAX_SLASHES) state.slashArcs.shift(); state.slashArcs.push(obj); }
  function pushInkSlash(x, y, ang, len, color) {
    if (state.inkSlashes.length >= MAX_INK_SLASHES) state.inkSlashes.shift();
    state.inkSlashes.push({ x: x, y: y, ang: ang, len: len || 46, color: color || '#fde047', life: 0.22, maxLife: 0.22 });
  }
  function pushWave(obj) { if (state.waves.length >= MAX_WAVES) state.waves.shift(); state.waves.push(obj); }
  function pushSnare(obj) { if (state.snareZones.length >= MAX_SNARES) state.snareZones.shift(); state.snareZones.push(obj); }

  function spawnParticle(x, y, vx, vy, color, r, life) {
    if (state.particles.length >= MAX_PARTICLES) state.particles.shift();
    state.particles.push({ x: x, y: y, vx: vx, vy: vy, color: color, r: r, life: life, maxLife: life });
  }

  function spawnFloat(x, y, text, color, isCrit) {
    var fx = x + (Math.random() - 0.5) * 26;
    var fy = y;
    // De-stack overlapping damage floats cleanly so combat numbers stay legible!
    for (var fi = state.floats.length - 1; fi >= 0; fi--) {
      var prev = state.floats[fi];
      if (Math.abs(prev.x - fx) < 42 && Math.abs(prev.y - fy) < 16) {
        if (!isCrit && !prev.crit && prev.life > 0.62) return;
        fy -= 17;
      }
    }
    if (state.floats.length >= MAX_FLOATS) state.floats.shift();
    state.floats.push({ x: fx, y: fy, text: text, color: color, crit: !!isCrit, life: 0.72 });
  }

  function spawnGem(x, y, val) {
    if (val <= 0) return;
    if (state.gems.length >= MAX_GEMS) { state.gems[0].val += val; state.gems[0].big = true; return; }
    state.gems.push({ x: x, y: y, val: val, big: val >= 15 });
  }

  // ==================== ZERO-ALLOCATION COMBAT STAT COMPUTATION ====================
  function getAtkMult() {
    var sect = D.SECTS[state.sectIdx] || D.SECTS[0];
    var gt = state.gearTotals;
    var sm = state.sectBonuses;
    var m = sect.atkMult * (1 + meta.atk * 0.10 + (gt.atkPct + sm.atkPct) / 100);
    if (state.dailyMod && state.dailyMod.atkMult) m *= state.dailyMod.atkMult;
    if (state.player.parryBuff > 0) m *= 1.85;
    if (state.feverActive > 0) m *= 1.28;
    return m;
  }

  function getMoveSpeed() {
    var sect = D.SECTS[state.sectIdx] || D.SECTS[0];
    var gt = state.gearTotals;
    var ws = state.relics.wind_step || 0;
    var base = 156 + sect.spdBonus + gt.spdFlat + ws * 16;
    if (state.feverActive > 0) base *= 1.22;
    if (state.player.chillTimer > 0) base *= 0.65;
    return Math.min(340, base);
  }

  function getRawCritChance() {
    var sect = D.SECTS[state.sectIdx] || D.SECTS[0];
    var gt = state.gearTotals;
    var sm = state.sectBonuses;
    var mag = state.relics.spirit_magnet || 0;
    var c = 0.12 + (sect.critBonus || 0) + (meta.crit || 0) * 0.05 + (gt.critPct + sm.critPct) / 100 + mag * 0.08;
    if (state.dailyMod && state.dailyMod.critBonus) c += state.dailyMod.critBonus;
    if (state.player.parryBuff > 0) c += 0.55;
    if (state.feverActive > 0) c += 0.30;
    return c;
  }

  function getCritChance() { return Math.min(0.95, getRawCritChance()); }

  function getCritDamageMult() {
    var gt = state.gearTotals;
    var sm = state.sectBonuses;
    var bell = state.relics.soul_bell || 0;
    var overflow = Math.max(0, getRawCritChance() - 0.95);
    return 1.65 + (gt.critDmgPct + sm.critDmgPct) / 100 + bell * 0.25 + overflow * 1.5;
  }

  function getMagnetRadius() {
    var sect = D.SECTS[state.sectIdx] || D.SECTS[0];
    var gt = state.gearTotals;
    return 82 + (sect.magnetBonus || 0) + (state.relics.spirit_magnet || 0) * 46 + (gt.penRar >= 3 ? 35 : 0);
  }

  function nextXpRequirement(lv) { return Math.round(18 + lv * 14 + (lv > 6 ? (lv - 6) * 8 : 0)); }

  // ==================== HUB RENDERING (4 TABS + CODEX SUB-TABS) ====================
  function switchHubTab(tabName) {
    state.activeTab = tabName;
    var tabs = ['realm', 'gear', 'meta', 'codex'];
    for (var i = 0; i < tabs.length; i++) {
      var tn = tabs[i];
      var tb = document.getElementById('tab-' + tn);
      var pn = document.getElementById('pane-' + tn);
      if (tb) tb.classList[tn === tabName ? 'add' : 'remove']('is-active');
      if (pn) pn.classList[tn === tabName ? 'remove' : 'add']('is-hidden');
    }
  }

  function switchCodexSub(subName) {
    state.codexSub = subName;
    if (elSubtabGoal) elSubtabGoal.classList[subName === 'goal' ? 'add' : 'remove']('is-active');
    if (elSubtabEvo) elSubtabEvo.classList[subName === 'evo' ? 'add' : 'remove']('is-active');
    if (elCodexPaneGoal) elCodexPaneGoal.classList[subName === 'goal' ? 'remove' : 'add']('is-hidden');
    if (elCodexPaneEvo) elCodexPaneEvo.classList[subName === 'evo' ? 'remove' : 'add']('is-hidden');
  }

  function forgeGearCount(n, costOre) {
    if (meta.ore < costOre) {
      if (elForgeToast) { elForgeToast.textContent = L.forgeLackOre; elForgeToast.classList.remove('is-hidden'); }
      return;
    }
    SFX.unlock(); SFX.playChestJackpot();
    meta.ore -= costOre;

    // Check if ALL 6 slots already reached Immortal Red!
    var openSlots = [];
    for (var oi = 0; oi < D.GEAR_SLOTS.length; oi++) {
      if ((meta.gear[D.GEAR_SLOTS[oi].id].rar || 0) < 5) openSlots.push(D.GEAR_SLOTS[oi]);
    }
    if (openSlots.length === 0) {
      var refund = n * 45;
      meta.stones += refund;
      saveMeta(meta);
      if (elForgeToast) { elForgeToast.textContent = L.forgeMaxRefundFmt(refund); elForgeToast.classList.remove('is-hidden'); }
      renderStartScreen();
      return;
    }

    var countsByRar = [0, 0, 0, 0, 0, 0];
    var lastSingleMsg = '';
    for (var i = 0; i < n; i++) {
      meta.forgePity += 1;
      var slotSpec = openSlots[Math.floor(Math.random() * openSlots.length)];
      var rRoll = Math.random();
      var rar = 0;
      if (meta.forgePity >= 12) { rar = 3; meta.forgePity = 0; }
      else if (meta.forgePity % 5 === 0) { rar = rRoll < 0.25 ? 3 : 2; }
      else if (rRoll < 0.04) rar = 3;
      else if (rRoll < 0.22) rar = 2;
      else if (rRoll < 0.58) rar = 1;
      else rar = 0;

      countsByRar[rar] += 1;
      var cur = meta.gear[slotSpec.id];
      var rarObj = D.GEAR_RARITIES[rar];
      var shVal = rarObj.shardVal || 1;
      var upgraded = false;
      if (rar > cur.rar) {
        // Auto-equip higher rarity AND preserve all existing Soul Shards!
        cur.rar = rar;
        upgraded = true;
      } else {
        cur.copies += shVal;
      }
      lastSingleMsg = L.forgeResultFmt(tName(rarObj), tName(slotSpec), upgraded, shVal);
    }

    saveMeta(meta);
    if (elForgeToast) {
      if (n > 1) {
        var parts = [];
        for (var ri = 5; ri >= 0; ri--) {
          if (countsByRar[ri] > 0) parts.push(tName(D.GEAR_RARITIES[ri]) + '×' + countsByRar[ri]);
        }
        elForgeToast.textContent = L.forgeMultiSummaryFmt(parts.join(' · '));
      } else {
        elForgeToast.textContent = lastSingleMsg;
      }
      elForgeToast.classList.remove('is-hidden');
    }
    renderStartScreen();
  }

  function renderStartScreen() {
    setCombatHudVisible(false);
    document.getElementById('ui-series').textContent = L.series;
    document.getElementById('ui-title').textContent = L.title;
    document.getElementById('ui-sub').textContent = L.sub;
    document.getElementById('ui-meta-title').textContent = L.metaTitle;
    document.getElementById('tab-realm').childNodes[0].nodeValue = L.tabRealm;
    document.getElementById('tab-gear').childNodes[0].nodeValue = L.tabGear;
    document.getElementById('tab-meta').childNodes[0].nodeValue = L.tabMeta;
    document.getElementById('tab-codex').childNodes[0].nodeValue = L.tabCodex;
    if (elSubtabGoal) elSubtabGoal.textContent = L.codexSubGoal;
    if (elSubtabEvo) elSubtabEvo.textContent = L.codexSubEvo;
    document.getElementById('codex-evo-head').textContent = L.codexEvoHead;
    document.getElementById('codex-goal-head').textContent = L.codexGoalHead;

    elStones.textContent = L.stonesPrefix + meta.stones;
    elOre.textContent = L.orePrefix + meta.ore;
    elCultRank.textContent = L.rankBadgePrefix + getCultivationRank() + ' · ' + L.starsFmt(getTotalStars());

    var claimCnt = countClaimableGoals();
    if (elDotCodex) elDotCodex.classList[claimCnt > 0 ? 'remove' : 'add']('is-hidden');
    if (elDotGear) elDotGear.classList[hasGearActionReady() ? 'remove' : 'add']('is-hidden');
    if (elDotMeta) elDotMeta.classList[hasAffordableMeridian() ? 'remove' : 'add']('is-hidden');

    if (!isRealmUnlocked(state.realmIdx)) state.realmIdx = 0;
    var curRealm = D.REALMS[state.realmIdx] || D.REALMS[0];
    state.activeRealm = curRealm;
    if (curRealm.endless) { state.tierIdx = 0; }
    else {
      var maxT = getMaxTierForRealm(curRealm.id) - 1;
      if (state.tierIdx > maxT) state.tierIdx = maxT;
    }

    // 1. Realm Strip
    elRealmStrip.innerHTML = '';
    for (var ri = 0; ri < D.REALMS.length; ri++) {
      (function (idx, r) {
        var unlocked = isRealmUnlocked(idx);
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'realm-chip' + (state.realmIdx === idx ? ' is-active' : '') + (!unlocked ? ' is-locked' : '');
        var nm = document.createElement('div'); nm.className = 'realm-chip-name'; nm.textContent = tShort(r);
        var st = document.createElement('div'); st.className = 'realm-chip-stars';
        if (!unlocked) st.textContent = L.realmLocked;
        else if (r.endless) st.textContent = L.endlessStartFmt(getEndlessCheckpointFloor());
        else {
          var stars = meta.realmStars[r.id] || 0;
          var sStr = '';
          for (var si = 0; si < 5; si++) sStr += (si < stars ? '★' : '☆');
          st.textContent = sStr;
        }
        b.appendChild(nm); b.appendChild(st);
        b.addEventListener('click', function () {
          SFX.unlock();
          if (!unlocked) { showBanner(r.endless ? L.endlessLockTip : L.realmLockTip, 2200); return; }
          state.realmIdx = idx;
          state.tierIdx = r.endless ? 0 : Math.min(4, meta.realmStars[r.id] || 0);
          renderStartScreen(); draw();
        });
        elRealmStrip.appendChild(b);
      })(ri, D.REALMS[ri]);
    }

    // 2. Ascension Tier Strip (or Endless Checkpoint Toggle!)
    elTierStrip.innerHTML = '';
    if (curRealm.endless) {
      var ckFloor = getEndlessCheckpointFloor();
      if (ckFloor > 1) {
        elTierStrip.classList.remove('is-hidden');
        var bF1 = document.createElement('button');
        bF1.type = 'button';
        bF1.className = 'tier-btn' + (!state.endlessUseCheckpoint ? ' is-active' : '');
        bF1.textContent = L.endlessFloor1Btn;
        bF1.addEventListener('click', function () { SFX.unlock(); state.endlessUseCheckpoint = false; renderStartScreen(); });
        var bCk = document.createElement('button');
        bCk.type = 'button';
        bCk.className = 'tier-btn' + (state.endlessUseCheckpoint ? ' is-active' : '');
        bCk.textContent = L.endlessCkptBtnFmt(ckFloor);
        bCk.addEventListener('click', function () { SFX.unlock(); state.endlessUseCheckpoint = true; renderStartScreen(); });
        elTierStrip.appendChild(bF1); elTierStrip.appendChild(bCk);
      } else {
        elTierStrip.classList.add('is-hidden');
      }
    } else {
      elTierStrip.classList.remove('is-hidden');
      var maxAllowed = getMaxTierForRealm(curRealm.id);
      for (var ti = 0; ti < D.ASCENSIONS.length; ti++) {
        (function (tIdx, asc) {
          var tUnlocked = (tIdx + 1) <= maxAllowed;
          var tb = document.createElement('button');
          tb.type = 'button';
          tb.className = 'tier-btn' + (state.tierIdx === tIdx ? ' is-active' : '') + (!tUnlocked ? ' is-locked' : '');
          tb.textContent = tName(asc) + ((meta.realmStars[curRealm.id] || 0) > tIdx ? '★' : '');
          tb.addEventListener('click', function () {
            SFX.unlock();
            if (!tUnlocked) { showBanner(L.tierLockTip, 2000); return; }
            state.tierIdx = tIdx; renderStartScreen();
          });
          elTierStrip.appendChild(tb);
        })(ti, D.ASCENSIONS[ti]);
      }
    }

    // 3. Realm Preview Card
    if (elRealmBossThumb) elRealmBossThumb.src = curRealm.bossPortrait;
    elRealmPrevTitle.textContent = tName(curRealm) + ' · ' + tBossName(curRealm);
    elRealmPrevBoss.textContent = isCN() ? ('「' + tLore(curRealm) + '」') : ('"' + tLore(curRealm) + '"');
    elRealmPrevHint.textContent = isCN() ? curRealm.unlockHint_cn : curRealm.unlockHint_en;

    // 4. Daily Calamity Card (True Daily Epoch Rotation + Escalating Streak!)
    var dInfo = getTodayDailyInfo();
    elDailyTag.textContent = L.dailyTag + ' · ' + tShort(dInfo.realm);
    elDailyStreak.textContent = L.streakFmt(dInfo.streak);
    elDailyReward.textContent = dInfo.doneToday ? L.dailyDone : L.dailyRewardFmt(180);
    var modLine = isCN() ? ('【' + tName(dInfo.mod) + '】' + tDesc(dInfo.mod)) : ('[' + tName(dInfo.mod) + '] ' + tDesc(dInfo.mod));
    elDailyMod.textContent = modLine + ' · ' + L.streakBonusFmt(Math.max(1, dInfo.streak + (dInfo.doneToday ? 0 : 1)));

    if (elChampStrip && elChampBadge && elChampText) {
      if (state.topChamp && state.topChamp.nickname) {
        elChampBadge.textContent = L.champBadge;
        elChampText.textContent = L.champLineFmt(state.topChamp.nickname, state.topChamp.score);
        elChampStrip.classList.remove('is-hidden');
      } else {
        elChampStrip.classList.add('is-hidden');
      }
    }
    if (elSupporterPill) {
      if (state.hasSupporterAura) {
        elSupporterPill.textContent = L.supporterAuraText;
        elSupporterPill.classList.remove('is-hidden');
      } else {
        elSupporterPill.classList.add('is-hidden');
      }
    }

    // 5. 5-Sect Carousel (with visible 4th card peek + unlock count header!)
    var unlockedSects = 0;
    for (var uc = 0; uc < D.SECTS.length; uc++) { if (isSectUnlocked(D.SECTS[uc])) unlockedSects++; }
    if (elSectHead) elSectHead.textContent = L.sectStripHintFmt(unlockedSects, D.SECTS.length);

    elSectRow.innerHTML = '';
    for (var sIdx = 0; sIdx < D.SECTS.length; sIdx++) {
      (function (idx, s) {
        var sUnlocked = isSectUnlocked(s);
        var mast = meta.sectMastery[s.id] || { lv: 1, xp: 0 };
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'sect-btn' + (state.sectIdx === idx ? ' is-active' : '') + (!sUnlocked ? ' is-locked' : '');
        var nm = document.createElement('div'); nm.className = 'sect-name'; nm.textContent = tName(s);
        var ms = document.createElement('div'); ms.className = 'sect-mast';
        ms.textContent = sUnlocked ? (L.sectMasteryFmt(mast.lv) + ' · ' + (isCN() ? s.masteryBonus_cn : s.masteryBonus_en)) : (isCN() ? s.lockHint_cn : s.lockHint_en);
        var ds = document.createElement('div'); ds.className = 'sect-desc'; ds.textContent = tDesc(s);
        b.appendChild(nm); b.appendChild(ms); b.appendChild(ds);
        b.addEventListener('click', function () {
          SFX.unlock();
          if (!sUnlocked) { showBanner(L.sectLockToast(isCN() ? s.lockHint_cn : s.lockHint_en), 2200); return; }
          state.sectIdx = idx; renderStartScreen();
        });
        elSectRow.appendChild(b);
      })(sIdx, D.SECTS[sIdx]);
    }

    // 6. TAB 2: 6-Slot Soul Gear Forge Grid (Displays BOTH Sovereign & Immortal Red Perks!)
    if (btnForge1) btnForge1.textContent = L.forgeBtnFmt(50);
    if (btnForge5) btnForge5.textContent = L.forgeMultiBtnFmt(220);
    elGearGrid.innerHTML = '';
    for (var gi = 0; gi < D.GEAR_SLOTS.length; gi++) {
      (function (slot) {
        var g = meta.gear[slot.id] || { rar: 0, lv: 0, copies: 0 };
        var rarObj = D.GEAR_RARITIES[g.rar] || D.GEAR_RARITIES[0];
        var val = getGearSlotValue(slot.id);
        var enhCost = 30 + g.lv * 22;

        var card = document.createElement('div'); card.className = 'gear-card'; card.style.borderColor = rarObj.color;
        var top = document.createElement('div'); top.className = 'gear-card-top';
        var gn = document.createElement('span'); gn.className = 'gear-name'; gn.style.color = rarObj.color;
        gn.textContent = isCN() ? (tName(rarObj) + '·' + tName(slot)) : (tName(rarObj) + ' ' + tName(slot));
        var glv = document.createElement('span'); glv.className = 'gear-lv'; glv.textContent = '+' + g.lv;
        top.appendChild(gn); top.appendChild(glv);

        var st = document.createElement('div'); st.className = 'gear-stat';
        st.textContent = (isCN() ? slot.statLabel_cn : slot.statLabel_en) + ' +' + val + slot.unit;

        var pk3 = document.createElement('div');
        pk3.className = 'gear-perk' + (g.rar >= 3 ? ' is-on' : '');
        pk3.textContent = isCN() ? slot.perk3_cn : slot.perk3_en;

        var pk5 = document.createElement('div');
        pk5.className = 'gear-perk is-red' + (g.rar >= 5 ? ' is-on' : '');
        pk5.textContent = isCN() ? slot.perk5_cn : slot.perk5_en;

        var acts = document.createElement('div'); acts.className = 'gear-acts';
        var bEnh = document.createElement('button'); bEnh.type = 'button'; bEnh.className = 'gear-act-btn';
        bEnh.disabled = g.lv >= 20 || meta.stones < enhCost;
        bEnh.textContent = g.lv >= 20 ? (L.maxTag || 'MAX') : L.gearEnhanceFmt(enhCost);
        bEnh.addEventListener('click', function () {
          if (g.lv >= 20 || meta.stones < enhCost) return;
          SFX.unlock(); SFX.playLevelUp(false);
          meta.stones -= enhCost; g.lv += 1; saveMeta(meta); renderStartScreen();
        });

        var bFuse = document.createElement('button'); bFuse.type = 'button';
        var canFuse = rarObj.fuseNeed > 0 && g.copies >= rarObj.fuseNeed;
        bFuse.className = 'gear-act-btn' + (canFuse ? ' is-fuse' : '');
        bFuse.disabled = !canFuse;
        bFuse.textContent = rarObj.fuseNeed === 0 ? L.gearMaxed : L.gearFuseFmt(g.copies, rarObj.fuseNeed);
        bFuse.addEventListener('click', function () {
          if (!canFuse) return;
          SFX.unlock(); SFX.playChestJackpot();
          g.copies -= rarObj.fuseNeed;
          g.rar = Math.min(5, g.rar + 1);
          saveMeta(meta);
          if (elForgeToast) {
            elForgeToast.textContent = L.gearFuseSuccessFmt(tName(D.GEAR_RARITIES[g.rar]), tName(slot));
            elForgeToast.classList.remove('is-hidden');
          }
          renderStartScreen();
        });

        acts.appendChild(bEnh); acts.appendChild(bFuse);
        card.appendChild(top); card.appendChild(st); card.appendChild(pk3); card.appendChild(pk5); card.appendChild(acts);
        elGearGrid.appendChild(card);
      })(D.GEAR_SLOTS[gi]);
    }

    // 7. TAB 3: 6 Permanent Meridians
    elMetaBtns.innerHTML = '';
    for (var mi = 0; mi < D.META_UPGRADES.length; mi++) {
      (function (u) {
        var curLv = meta[u.id] || 0;
        var cost = u.baseCost + curLv * u.stepCost;
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'meta-btn';
        b.disabled = curLv >= u.maxLv || meta.stones < cost;
        b.textContent = tName(u) + ' Lv.' + curLv + '/' + u.maxLv + '\n' + tUnit(u) + ' · ' + (curLv >= u.maxLv ? (L.maxTag || 'MAX') : cost + (L.stoneUnit || ''));
        b.addEventListener('click', function () {
          if (curLv >= u.maxLv || meta.stones < cost) return;
          SFX.unlock(); SFX.playLevelUp(false);
          meta.stones -= cost; meta[u.id] = curLv + 1; saveMeta(meta); renderStartScreen();
        });
        elMetaBtns.appendChild(b);
      })(D.META_UPGRADES[mi]);
    }

    // 8. TAB 4: Ascension Codex (Sub-tabbed cleanly so ZERO rows are buried!)
    elEvoRecipeList.innerHTML = '';
    for (var ei = 0; ei < D.EVOLUTIONS.length; ei++) {
      var ev = D.EVOLUTIONS[ei];
      var seen = !!meta.evosSeen[ev.id];
      var er = document.createElement('div'); er.className = 'evo-recipe-row' + (seen ? ' is-seen' : '');
      var left = document.createElement('div');
      var en = document.createElement('div'); en.className = 'evo-rec-name'; en.textContent = tName(ev);
      var ep = document.createElement('div'); ep.className = 'evo-rec-pair';
      ep.textContent = tName(D.RELICS[ev.reqA]) + ' + ' + tName(D.RELICS[ev.reqB]);
      left.appendChild(en); left.appendChild(ep);
      var tg = document.createElement('span'); tg.className = 'evo-rec-tag';
      tg.textContent = seen ? L.codexDiscovered : L.codexUndiscovered;
      er.appendChild(left); er.appendChild(tg); elEvoRecipeList.appendChild(er);
    }

    elCodexGoalList.innerHTML = '';
    for (var ci = 0; ci < D.CODEX_GOALS.length; ci++) {
      (function (goal) {
        var prog = Math.min(goal.target, getGoalProgress(goal));
        var claimed = !!meta.claimedGoals[goal.id];
        var ready = !claimed && prog >= goal.target;
        var row = document.createElement('div'); row.className = 'goal-row';
        var info = document.createElement('div'); info.className = 'goal-info';
        var gn = document.createElement('div'); gn.className = 'goal-name'; gn.textContent = tName(goal);
        var gd = document.createElement('div'); gd.className = 'goal-desc'; gd.textContent = tDesc(goal);
        var gp = document.createElement('div'); gp.className = 'goal-prog'; gp.textContent = prog + ' / ' + goal.target;
        info.appendChild(gn); info.appendChild(gd); info.appendChild(gp);

        var btn = document.createElement('button'); btn.type = 'button';
        btn.className = 'goal-btn' + (ready ? ' is-ready' : (claimed ? ' is-done' : ''));
        btn.textContent = claimed ? L.codexClaimed : L.codexClaim(goal.reward, goal.ore);
        if (ready) {
          btn.addEventListener('click', function () {
            SFX.unlock(); SFX.playChestJackpot();
            meta.claimedGoals[goal.id] = true; meta.stones += goal.reward; meta.ore += (goal.ore || 0);
            saveMeta(meta); renderStartScreen();
          });
        }
        row.appendChild(info); row.appendChild(btn); elCodexGoalList.appendChild(row);
      })(D.CODEX_GOALS[ci]);
    }

    var ascName = curRealm.endless ? '' : tName(D.ASCENSIONS[state.tierIdx]);
    btnStartRealm.textContent = L.startRealmFmt(tShort(curRealm), ascName);
    btnStartDaily.textContent = L.dailyBtn;
  }

  // ==================== START RUN ====================
  function startRun(daily) {
    SFX.unlock();
    state.winDelay = -1; state.pendingLevelUps = 0; state.pausedByBg = false; state.hudAcc = 0;
    state.enraged = false; state.enrageRingAcc = 0; state.bracerBladeCd = 0;
    state.dailyMode = !!daily; state.dailyMod = null;

    if (daily) {
      var dInfo = getTodayDailyInfo();
      state.activeRealm = dInfo.realm;
      state.activeAsc = D.ASCENSIONS[0];
      state.dailyMod = dInfo.mod;
      state.rng = makePrng(dInfo.dayNum);
    } else {
      state.activeRealm = D.REALMS[state.realmIdx] || D.REALMS[0];
      state.activeAsc = state.activeRealm.endless ? D.ASCENSIONS[0] : (D.ASCENSIONS[state.tierIdx] || D.ASCENSIONS[0]);
      state.rng = Math.random;
    }

    // Cache Gear & Sect Mastery stats ONCE per run (ZERO per-hit / per-frame allocation!)
    state.gearTotals = computeGearTotals();
    state.sectBonuses = computeSectMasteryBonuses();

    state.abyssFloor = (state.activeRealm.endless && state.endlessUseCheckpoint) ? getEndlessCheckpointFloor() : 1;
    state.abyssNextBossAt = state.activeRealm.bossSec || 40;
    state.abyssBossAliveSec = 0; state.abyssFloorEnraged = false; state.abyssConquered100 = false;

    var sect = D.SECTS[state.sectIdx] || D.SECTS[0];
    var gt = state.gearTotals;
    var sm = state.sectBonuses;
    var maxHp = Math.round((105 + sect.hpBonus + meta.hp * 18 + gt.hpFlat + sm.hpFlat) * (state.dailyMod && state.dailyMod.hpMult ? state.dailyMod.hpMult : 1));

    state.elapsed = 0; state.kills = 0; state.parries = 0; state.parriesScored = 0; state.score = 0; state.runOreBonus = 0;
    state.shake = 0; state.hitStop = 0; state.cutFlash = 0;
    state.bossSpawned = false; state.miniBossSpawned = false; state.bossDefeated = false; state.bossRef = null;
    state.earlyWaveSpawned = false; state.jarAcc = 6; state.jars = []; state.sealPopup = null;
    state.fever = gt.penRar >= 5 ? 55 : 0; state.feverReady = false; state.feverActive = 0; state.feverVolleyAcc = 0;
    state.combo = 0; state.maxCombo = 0; state.comboTimer = 0; state.comboTierReached = 0;
    state.rerollsLeft = 2 + (meta.greed >= 4 ? 1 : 0); state.lastChoiceKeys = [];
    state.shrine = null; state.shrineSpawned = false; state.nextAbyssShrineAt = 32;
    state.steleStormTimer = 0; state.steleStormAcc = 0; state.altarTrialLeft = 0; state.altarTrialTimer = 0;
    state.dps = {}; state.chests = []; state.waves = []; state.frostZones = []; state.slashArcs = []; state.snareZones = [];
    state.inkSlashes = []; state.hoverBlades = [];
    state.spawnAcc = 0; state.eliteAcc = 0;
    state.thunderAcc = 0.6; state.talismanAcc = 0.4; state.baguaAcc = 0;
    state.frostAcc = 0.8; state.gourdAcc = 0; state.bloodAcc = 0.5; state.bellAcc = 1.2; state.bloodHitCounter = 0;
    state.camX = 0; state.camY = 0;
    state.joy.active = false; state.joy.dx = 0; state.joy.dy = 0;

    state.player = {
      x: 0, y: 0, vx: 0, vy: 0, hp: maxHp, maxHp: maxHp, xp: 0, xpNext: nextXpRequirement(1), lv: 1,
      invuln: 0.8, revivesLeft: meta.revive || 0, chillTimer: 0,
      dashTime: 0, dashCd: 0, dashMaxCd: 2.75, dashDx: 1, dashDy: 0,
      parryBuff: 0, facing: 0, faceSign: 1, orbitAngle: 0, moving: false
    };

    state.relics = {};
    state.relics[sect.startRelic] = 1;
    if (gt.wepRar >= 3 || state.hasSupporterAura) state.relics.lotus_sword = Math.max(state.relics.lotus_sword || 0, 1);
    if (state.dailyMod && state.dailyMod.bonusRelic) {
      state.relics[state.dailyMod.bonusRelic] = Math.max(state.relics[state.dailyMod.bonusRelic] || 0, state.dailyMod.bonusLv || 2);
    }
    state.evos = {};
    state.enemies = []; state.proj = []; state.enemyProj = []; state.telegraphs = [];
    state.gems = []; state.particles = []; state.bolts = []; state.floats = []; state.afterimages = [];

    for (var si = 0; si < 7; si++) spawnEnemy('imp', (si / 7) * Math.PI * 2, 160);
    // Start each run with 1 gleaming courtyard Spirit Jar ready to smash!
    state.jars.push({ x: -120, y: -110, r: 22 });

    elBanner.classList.add('is-hidden');
    modalStart.classList.add('is-hidden');
    modalLevelup.classList.add('is-hidden');
    if (modalChest) modalChest.classList.add('is-hidden');
    modalResult.classList.add('is-hidden');
    if (modalRank) modalRank.classList.add('is-hidden');
    setCombatHudVisible(true);
    state.phase = 'playing'; state.lastFrameMs = 0;
    SFX.setBgmMode('battle');
    syncRelicStrip(); syncHud();
  }

  function spawnEnemy(typeKey, fixedAng, fixedDist, bossRealmOverride, forceSpawn) {
    if (typeKey !== 'boss' && state.enemies.length >= MAX_ENEMIES) {
      if (!forceSpawn) return null;
      var evictIdx = -1;
      for (var evI = 0; evI < state.enemies.length; evI++) {
        var evE = state.enemies[evI];
        if (!evE.boss && !evE.miniBoss && !evE.elite && !evE.altarMark) { evictIdx = evI; break; }
      }
      if (evictIdx >= 0) state.enemies.splice(evictIdx, 1);
      else return null;
    }
    var spec = D.ENEMIES[typeKey] || D.ENEMIES.imp;
    var realm = bossRealmOverride || state.activeRealm;
    var asc = state.activeAsc;
    var ang = typeof fixedAng === 'number' ? fixedAng : state.rng() * Math.PI * 2;
    var dist = typeof fixedDist === 'number' ? fixedDist : (Math.max(state.w, state.h) * 0.56 + 44);
    var timeScale = 1 + Math.min(state.elapsed, 120) * 0.008;
    var modHp = (state.dailyMod && state.dailyMod.mobHpMult) ? state.dailyMod.mobHpMult : 1;
    var modSpd = (state.dailyMod && state.dailyMod.mobSpdMult) ? state.dailyMod.mobSpdMult : 1;

    var finalHp, finalDmg;
    if (state.activeRealm.endless) {
      // Strictly monotonic quadratic curve through Floor 100 (zero cliff, zero exponential overflow; F100 = ~200K HP!)
      var flr = state.abyssFloor;
      var f = flr - 1;
      if (typeKey === 'boss') {
        finalHp = Math.round(3200 + f * 520 + f * f * 14.8);
        finalDmg = Math.round(24 + f * 1.15);
      } else {
        finalHp = Math.round(spec.hp * (1.35 + f * 0.12 + f * f * 0.0022) * timeScale);
        finalDmg = Math.round(spec.dmg * (1 + f * 0.032));
      }
    } else {
      var baseHp = typeKey === 'boss' ? realm.bossHp : (spec.hp * realm.hpScale * timeScale);
      finalHp = Math.round(baseHp * asc.hpMult * modHp);
      finalDmg = Math.round((typeKey === 'boss' ? realm.bossDmg : spec.dmg) * asc.dmgMult);
    }

    var sx = state.player.x + Math.cos(ang) * dist;
    var sy = state.player.y + Math.sin(ang) * dist;
    var e = {
      id: nextEnemyId++, type: typeKey, x: sx, y: sy, vx: 0, vy: 0,
      r: spec.r, drawSize: spec.drawSize || 56, hp: finalHp, maxHp: finalHp,
      spd: spec.spd * modSpd, dmg: finalDmg, xp: spec.xp, color: spec.color, accent: spec.accent,
      ranged: !!spec.ranged, elite: !!spec.elite, miniBoss: !!spec.miniBoss, boss: !!spec.boss,
      bossPattern: typeKey === 'boss' ? realm.bossPattern : null,
      bossSprite: typeKey === 'boss' ? realm.bossSprite : null,
      bossPortrait: typeKey === 'boss' ? realm.bossPortrait : null,
      bossDisplayName: typeKey === 'boss' ? tBossName(realm) : '',
      bossCycle: 0, windup: 0,
      poise: typeKey === 'boss' ? 100 : 0,
      maxPoise: typeKey === 'boss' ? 100 : 0,
      staggerTimer: 0,
      isChampShadow: false,
      altarMark: false,
      hitFlash: 0, hitFlashCd: 0, chainCd: 0, chillTimer: 0, lungeTimer: 0, lungeDx: 0, lungeDy: 0,
      atkCd: typeKey === 'boss' ? 1.8 : (1.5 + state.rng() * 1.4),
      swordHitCd: 0
    };
    if (typeKey === 'boss' && state.activeRealm.endless && state.abyssFloor % 5 === 0 && state.topChamp && state.topChamp.nickname) {
      e.isChampShadow = true;
      e.bossDisplayName = L.champShadowBossFmt(state.topChamp.nickname);
    }
    state.enemies.push(e);
    return e;
  }

  function findPriorityTarget(fromX, fromY) {
    if (state.bossRef && state.bossRef.hp > 0) return state.bossRef;
    var best = null; var bestScore = -1;
    for (var i = 0; i < state.enemies.length; i++) {
      var en = state.enemies[i]; if (en.hp <= 0) continue;
      var dx = en.x - fromX; var dy = en.y - fromY;
      var d = Math.sqrt(dx * dx + dy * dy) + 30;
      var sc = (en.miniBoss ? 8000 : (en.elite ? 4000 : 1000)) / d;
      if (sc > bestScore) { bestScore = sc; best = en; }
    }
    return best;
  }

  function unleashMyriadBlades() {
    if (state.phase !== 'playing' || !state.feverReady || state.feverActive > 0 || state.winDelay >= 0 || state.bossDefeated) return;
    state.fever = 0; state.feverReady = false; state.feverActive = 5.5; state.feverVolleyAcc = 0;
    state.shake = 0.24; state.cutFlash = 0.28;
    pushBolt({ x1: state.player.x, y1: state.player.y, x2: state.player.x, y2: state.player.y, ringR: 165, color: '#fde047', life: 0.44 });
    // Stage 14 glowing swords in an open upper crescent behind the hero (zero hero-face clutter!)
    state.hoverBlades.length = 0;
    var hbCount = 14;
    for (var hi = 0; hi < hbCount; hi++) {
      var tFrac = hi / (hbCount - 1);
      var fanAng = -2.55 + tFrac * 1.96;
      var rad = (hi % 2 === 0) ? 74 : 94;
      state.hoverBlades.push({
        ox: Math.cos(fanAng) * rad,
        oy: Math.sin(fanAng) * rad - 4,
        delay: 0.16 + hi * 0.022,
        ang: fanAng
      });
    }
    showBanner(L.feverToast, 2000);
    SFX.playFeverUnleash();
    SFX.setBgmMode('fever');
    B.haptic('heavy');
    syncHud();
  }

  function chipBossPoise(boss, amount) {
    if (!boss || !boss.boss || boss.hp <= 0 || boss.staggerTimer > 0 || amount <= 0) return;
    boss.poise = Math.max(0, boss.poise - amount);
    if (boss.poise <= 0) {
      boss.staggerTimer = 3.5;
      boss.windup = 0; boss.lungeTimer = 0; boss.atkCd = 3.6;
      state.enemyProj = []; state.telegraphs = [];
      state.hitStop = 0.11; state.shake = 0.34; state.cutFlash = 0.32;
      state.sealPopup = { text: L.poiseBreakSeal || '破罡!', x: Math.min(148, boss.x + 86), y: Math.max(state.camY - state.h * 0.14, boss.y + 18), life: 1.15, maxLife: 1.15 };
      pushBolt({ x1: boss.x, y1: boss.y, x2: boss.x, y2: boss.y, ringR: 168, color: '#fde047', life: 0.46 });
      pushInkSlash(boss.x, boss.y, -0.58, 128, '#fde047');
      pushInkSlash(boss.x, boss.y, 0.62, 114, '#fb7185');
      var burst = Math.min(Math.round(boss.maxHp * 0.08), 520);
      damageEnemy(boss, burst, 0, 0, true, 'parry_wave');
      if (boss.hp > 0) showBanner(L.poiseBreakToast, 2400);
      SFX.playPoiseBreak();
      B.haptic('heavy');
    }
  }

  function spawnArenaShrine() {
    if (state.shrine || state.bossDefeated) return;
    var kind = state.rng() < 0.56 ? 'sword_stele' : 'blood_altar';
    var ang = state.rng() * Math.PI * 2;
    var sx = Math.max(-155, Math.min(155, state.player.x + Math.cos(ang) * 125));
    var sy = Math.max(-220, Math.min(220, state.player.y + Math.sin(ang) * 125));
    state.shrine = {
      kind: kind, x: sx, y: sy, r: 54,
      prog: 0, need: kind === 'sword_stele' ? 1.8 : 1.2,
      life: 24
    };
    showBanner(kind === 'sword_stele' ? L.shrineSteleSpawn : L.shrineAltarSpawn, 2400);
    SFX.playLevelUp(false);
  }

  function damageEnemy(e, rawDmg, kbX, kbY, suppressChain, srcKey) {
    if (!e || e.hp <= 0) return;
    var gt = state.gearTotals;
    var isCrit = state.rng() < getCritChance();
    var bossMult = (e.boss && gt.seaRar >= 3) ? 1.15 : 1.0;
    var staggerMult = (e.boss && e.staggerTimer > 0) ? 1.60 : 1.0;
    var dmg = Math.round(rawDmg * getAtkMult() * bossMult * staggerMult * (isCrit ? getCritDamageMult() : 1.0));
    e.hp -= dmg;
    var dk = srcKey || 'lotus_sword';
    state.dps[dk] = (state.dps[dk] || 0) + dmg;

    if (e.boss && e.hp > 0 && gt.wepRar >= 5 && (e.hp / e.maxHp) <= 0.10) {
      e.hp = 0;
      showBanner(L.executeToast, 2200);
      pushBolt({ x1: e.x, y1: e.y - 260, x2: e.x, y2: e.y, ringR: 130, color: '#fb7185', life: 0.4 });
    }

    // Immortal Bracer Perk: Deterministic 100% Crit Extra Sword with 0.30s internal cooldown!
    if (isCrit && gt.braRar >= 5 && !suppressChain && state.bracerBladeCd <= 0 && state.proj.length < MAX_PROJ) {
      state.bracerBladeCd = 0.30;
      var ca = Math.atan2(e.y - state.player.y, e.x - state.player.x);
      state.proj.push({
        x: state.player.x, y: state.player.y,
        vx: Math.cos(ca) * 430, vy: Math.sin(ca) * 430,
        dmg: 30, pierce: 2, hitMap: {}, evo: true, feverBlade: true, color: '#fde047', life: 0.85
      });
    }

    if (e.hitFlashCd <= 0) {
      e.hitFlash = e.boss ? 0.045 : 0.07;
      e.hitFlashCd = e.boss ? 0.18 : 0.10;
    }
    if (!e.boss && !e.miniBoss) { e.x += (kbX || 0); e.y += (kbY || 0); }
    if (isCrit || dk === 'parry_wave') {
      pushInkSlash(e.x, e.y, (state.rng() - 0.5) * 2.5, isCrit ? 52 : 40, isCrit ? '#fde047' : '#e2e8f0');
    }
    spawnFloat(e.x, e.y - e.r - 6, (isCrit ? (L.critPrefix || 'CRIT ') : '') + dmg, isCrit ? '#fde047' : '#ffffff', isCrit);
    SFX.playSwordSlash(isCrit, state.combo);
    for (var pi = 0; pi < (isCrit ? 4 : 2); pi++) {
      var a = state.rng() * Math.PI * 2;
      spawnParticle(e.x, e.y, Math.cos(a) * 95, Math.sin(a) * 95, isCrit ? '#fde047' : e.accent, isCrit ? 3.0 : 2.0, 0.30);
    }

    if (e.hp <= 0) {
      state.kills += 1; state.combo += 1;
      if (state.combo > state.maxCombo) state.maxCombo = state.combo;
      state.comboTimer = 2.8;

      if (L.comboMilestones) {
        var cTiers = [25, 50, 100, 200];
        for (var cti = 0; cti < cTiers.length; cti++) {
          var cm = cTiers[cti];
          if (state.combo >= cm && state.comboTierReached < cm && L.comboMilestones[cm]) {
            state.comboTierReached = cm;
            state.cutFlash = Math.max(state.cutFlash, 0.16);
            showBanner(L.comboMilestones[cm], 1700);
            SFX.playComboChime(cti + 1);
            break;
          }
        }
      }

      if (e.altarMark && state.altarTrialLeft > 0) {
        state.altarTrialLeft -= 1;
        if (state.altarTrialLeft <= 0) {
          state.altarTrialTimer = 0;
          state.player.hp = Math.min(state.player.maxHp, state.player.hp + Math.round(state.player.maxHp * 0.35));
          state.runOreBonus += 45;
          state.pendingLevelUps += 1;
          showBanner(L.shrineAltarWin, 2500);
          SFX.playChestJackpot();
          B.haptic('heavy');
        }
      }

      for (var ik = 0; ik < (e.boss ? 16 : (e.miniBoss ? 9 : 4)); ik++) {
        var ia = state.rng() * Math.PI * 2; var ispd = 70 + state.rng() * 145;
        spawnParticle(e.x, e.y, Math.cos(ia) * ispd, Math.sin(ia) * ispd, ik % 2 === 0 ? (e.boss ? '#fb7185' : '#6ee7b7') : (e.boss ? '#fde047' : '#fbbf24'), 2.2 + state.rng() * 2.0, 0.36);
      }

      if (state.feverActive <= 0 && !state.feverReady && !e.boss) {
        var fvGain = (e.miniBoss ? 34 : (e.elite ? 22 : 6.5)) * (gt.braRar >= 3 ? 1.25 : 1.0);
        state.fever = Math.min(100, state.fever + fvGain);
        if (state.fever >= 100) {
          state.feverReady = true;
          SFX.playParryCue();
          B.haptic('medium');
        }
      }

      var blockScore = state.enraged || state.abyssFloorEnraged;
      if (!blockScore || e.boss) {
        state.score += e.boss ? 4200 : (e.miniBoss ? 680 : (e.elite ? 320 : 45));
      }
      if (!e.boss) spawnGem(e.x, e.y, e.xp);
      if (state.evos.evo_phoenix_inferno && state.player.hp < state.player.maxHp) {
        state.player.hp = Math.min(state.player.maxHp, state.player.hp + 2);
      }

      if (e.boss) {
        if (e.isChampShadow && state.topChamp && state.topChamp.nickname) {
          state.runOreBonus += 60;
          showBanner(L.champShadowSlainToast(state.topChamp.nickname), 2800);
        }
        if (state.activeRealm.endless) {
          state.bossRef = null;
          state.abyssBossAliveSec = 0;
          state.abyssFloorEnraged = false;
          state.runOreBonus += 35 + state.abyssFloor * 10;
          if (state.abyssFloor >= 100) {
            state.abyssConquered100 = true;
            state.bossDefeated = true;
            state.player.hp = Math.max(1, state.player.hp);
            state.player.invuln = 99;
            state.winDelay = 0.68;
            B.haptic('heavy'); SFX.playLevelUp(true);
            return;
          }
          state.abyssFloor += 1;
          state.abyssNextBossAt = state.elapsed + 36;
          state.chests.push({ x: e.x, y: e.y });
          state.shake = 0.32;
          pushBolt({ x1: e.x, y1: e.y, x2: e.x, y2: e.y, ringR: 180, color: '#fde047', life: 0.48 });
          showBanner(L.endlessFloorFmt(state.abyssFloor) + ' · ' + L.chestDropToast, 2600);
          SFX.playLevelUp(true); SFX.setBgmMode('battle'); B.haptic('heavy');
        } else {
          state.bossDefeated = true;
          state.player.hp = Math.max(1, state.player.hp);
          state.enemyProj = []; state.telegraphs = []; state.snareZones = [];
          state.player.invuln = 99; state.pendingLevelUps = 0; state.winDelay = 0.68;
          state.shake = 0.42; state.hitStop = 0.12;
          pushBolt({ x1: e.x, y1: e.y, x2: e.x, y2: e.y, ringR: 195, color: '#fde047', life: 0.55 });
          B.haptic('heavy'); SFX.playLevelUp(true);
        }
      } else if (e.miniBoss && !state.bossDefeated) {
        state.runOreBonus += 24;
        state.chests.push({ x: e.x, y: e.y });
        state.shake = 0.22;
        pushBolt({ x1: e.x, y1: e.y, x2: e.x, y2: e.y, ringR: 115, color: '#fde047', life: 0.38 });
        showBanner(L.chestDropToast, 2600); SFX.playLevelUp(true); B.haptic('heavy');
      } else if (e.elite && !state.bossDefeated) {
        state.shake = 0.16; B.haptic('medium'); state.pendingLevelUps += 1;
      }
    }
  }

  function triggerChainLightning(originEnemy, chainDmg, maxJumps) {
    var curr = originEnemy;
    var hitSet = {}; hitSet[originEnemy.id] = true;
    for (var j = 0; j < maxJumps; j++) {
      var next = null; var bestD2 = 132 * 132;
      for (var i = 0; i < state.enemies.length; i++) {
        var cand = state.enemies[i];
        if (cand.hp <= 0 || hitSet[cand.id]) continue;
        var dx = cand.x - curr.x; var dy = cand.y - curr.y;
        var d2 = dx * dx + dy * dy;
        if (d2 < bestD2) { bestD2 = d2; next = cand; }
      }
      if (!next) break;
      hitSet[next.id] = true;
      pushBolt({ x1: curr.x, y1: curr.y, x2: next.x, y2: next.y, color: '#e879f9', life: 0.18 });
      damageEnemy(next, chainDmg, 0, 0, true, 'sky_thunder');
      curr = next;
    }
  }

  function hurtPlayer(rawDmg) {
    var p = state.player;
    if (p.invuln > 0 || state.bossDefeated) return;
    var gt = state.gearTotals;
    var dmgMit = Math.max(0.48, 1 - (state.relics.bagua_shield || 0) * 0.10 - (gt.armRar >= 3 ? 0.10 : 0));
    p.hp -= Math.max(1, Math.round(rawDmg * dmgMit));
    p.invuln = 0.65; state.shake = 0.18;
    SFX.playHitSelf(); B.haptic('medium');

    if (gt.armRar >= 5) {
      pushBolt({ x1: p.x, y1: p.y, x2: p.x, y2: p.y, ringR: 120, color: '#fde047', life: 0.30 });
      for (var i = 0; i < state.enemies.length; i++) {
        var e = state.enemies[i];
        var dx = e.x - p.x; var dy = e.y - p.y;
        var d = Math.sqrt(dx * dx + dy * dy) || 1;
        if (d <= 125) damageEnemy(e, 48, (dx / d) * 32, (dy / d) * 32, true, 'bagua_shield');
      }
      if (state.bossDefeated) return;
    }

    if (p.hp <= 0 && p.revivesLeft > 0) {
      p.revivesLeft -= 1; p.hp = Math.round(p.maxHp * 0.58); p.invuln = 2.4;
      state.enemyProj = []; state.telegraphs = []; state.snareZones = []; state.shake = 0.32;
      pushBolt({ x1: p.x, y1: p.y, x2: p.x, y2: p.y, ringR: 200, color: '#fde047', life: 0.50 });
      for (var ri = 0; ri < state.enemies.length; ri++) {
        var re = state.enemies[ri];
        var rdx = re.x - p.x; var rdy = re.y - p.y;
        var rd = Math.sqrt(rdx * rdx + rdy * rdy) || 1;
        if (!re.boss && rd < 210) { re.x += (rdx / rd) * 85; re.y += (rdy / rd) * 85; }
      }
      showBanner(L.reviveToast, 2600); SFX.playFeverUnleash(); B.haptic('heavy');
    }
  }

  function triggerDash() {
    if (state.phase !== 'playing' || state.winDelay >= 0 || state.bossDefeated) return;
    var p = state.player;
    if (p.dashCd > 0.05) return;
    SFX.unlock();
    var gt = state.gearTotals;
    var ws = state.relics.wind_step || 0;
    var cdMult = (gt.booRar >= 3 ? 0.85 : 1.0) * (state.dailyMod && state.dailyMod.dashCdMult ? state.dailyMod.dashCdMult : 1.0);
    p.dashMaxCd = Math.max(1.15, (2.75 - ws * 0.38) * cdMult);
    p.dashCd = p.dashMaxCd; p.dashTime = 0.24; p.invuln = Math.max(p.invuln, 0.42); p.chillTimer = 0;

    var dx = state.joy.active && (Math.abs(state.joy.dx) > 0.05 || Math.abs(state.joy.dy) > 0.05) ? state.joy.dx : Math.cos(p.facing);
    var dy = state.joy.active && (Math.abs(state.joy.dx) > 0.05 || Math.abs(state.joy.dy) > 0.05) ? state.joy.dy : Math.sin(p.facing);
    var mag = Math.sqrt(dx * dx + dy * dy) || 1;
    p.dashDx = dx / mag; p.dashDy = dy / mag;
    if (Math.abs(p.dashDx) > 0.1) p.faceSign = p.dashDx >= 0 ? 1 : -1;

    var parried = false;
    var reflectedCount = 0;
    var parryMult = (state.dailyMod && state.dailyMod.parryDmgMult) ? state.dailyMod.parryDmgMult : 1.0;

    for (var ti = 0; ti < state.telegraphs.length; ti++) {
      var tg = state.telegraphs[ti];
      if (tg.t / tg.dur < 0.36) continue;
      var ddx = p.x - tg.x; var ddy = p.y - tg.y;
      if (ddx * ddx + ddy * ddy <= (tg.r + 28) * (tg.r + 28)) { parried = true; break; }
    }
    var refTarget = findPriorityTarget(p.x, p.y);
    for (var ep = state.enemyProj.length - 1; ep >= 0; ep--) {
      var pr = state.enemyProj[ep];
      var pdx = p.x - pr.x; var pdy = p.y - pr.y;
      if (pdx * pdx + pdy * pdy <= 60 * 60) {
        state.enemyProj.splice(ep, 1);
        parried = true;
        if (reflectedCount < 6 && state.proj.length < MAX_PROJ) {
          reflectedCount++;
          var rAng = refTarget ? Math.atan2(refTarget.y - pr.y, refTarget.x - pr.x) : Math.atan2(-pr.vy, -pr.vx);
          state.proj.push({
            x: pr.x, y: pr.y, vx: Math.cos(rAng) * 490, vy: Math.sin(rAng) * 490,
            dmg: Math.round(78 * parryMult), pierce: 2, poiseDmg: 14, hitMap: {},
            evo: true, feverBlade: true, reflected: true, color: '#fde047', life: 1.05
          });
        }
      }
    }

    if (parried) {
      state.parries += 1;
      if (state.parriesScored < 10) { state.parriesScored += 1; state.score += 260; }
      p.dashCd = Math.max(0.55, p.dashCd * 0.5);
      p.parryBuff = 3.2; state.hitStop = 0.085; state.shake = 0.18; state.cutFlash = Math.max(state.cutFlash, 0.18);
      var wTarget = refTarget;
      var wAng = wTarget ? Math.atan2(wTarget.y - p.y, wTarget.x - p.x) : p.facing;
      pushWave({
        x: p.x, y: p.y, vx: Math.cos(wAng) * 450, vy: Math.sin(wAng) * 450,
        ang: wAng, r: 60, dmg: Math.round(130 * parryMult), poiseDmg: 22, hitMap: {}, life: 0.85
      });
      pushBolt({ x1: p.x, y1: p.y, x2: p.x, y2: p.y, ringR: 122, color: '#fde047', life: 0.30 });
      if (state.bossRef && state.bossRef.hp > 0) {
        chipBossPoise(state.bossRef, reflectedCount > 0 ? 22 : 30);
      }
      if (!state.bossRef || state.bossRef.staggerTimer <= 0) {
        showBanner(reflectedCount > 0 ? L.reflectParryToast : L.parryToast, 1900);
      }
      SFX.playCrescentWave(); B.haptic('heavy');
    } else { B.haptic('light'); }
    SFX.playDash(parried);

    // Taiji Flash & Immortal Boots stack cleanly (never overwrite each other!)
    var hasTaiji = !!state.evos.evo_taiji_flash;
    var hasRedBoots = gt.booRar >= 5;
    if (hasTaiji || hasRedBoots) {
      var novaR = (hasTaiji ? 126 : 96) + (hasTaiji && hasRedBoots ? 28 : 0);
      var novaDmg = (hasTaiji ? 76 : 58) + (hasTaiji && hasRedBoots ? 48 : 0);
      pushBolt({ x1: p.x, y1: p.y, x2: p.x, y2: p.y, ringR: novaR, color: hasTaiji ? '#38bdf8' : '#c084fc', life: 0.35 });
      for (var ei = 0; ei < state.enemies.length; ei++) {
        var en = state.enemies[ei];
        var ex = en.x - p.x; var ey = en.y - p.y;
        if (ex * ex + ey * ey <= novaR * novaR) damageEnemy(en, novaDmg, ex * 0.25, ey * 0.25, false, 'bagua_shield');
      }
    }
    syncHud();
  }

  // ==================== RELIC PICKER & CHEST JACKPOT ====================
  function isEvoAlreadyOwnedFor(relicId) {
    for (var i = 0; i < D.EVOLUTIONS.length; i++) {
      var ev = D.EVOLUTIONS[i];
      if ((ev.reqA === relicId || ev.reqB === relicId) && state.evos[ev.id]) return true;
    }
    return false;
  }

  function getAvailableChoices(excludeIds) {
    var ex = excludeIds || {};
    var evoReady = [];
    for (var ei = 0; ei < D.EVOLUTIONS.length; ei++) {
      var ev = D.EVOLUTIONS[ei];
      if (!state.evos[ev.id] && (state.relics[ev.reqA] || 0) >= ev.minLv && (state.relics[ev.reqB] || 0) >= ev.minLv) {
        evoReady.push({ kind: 'evo', obj: ev });
      }
    }
    var priority = []; var normal = []; var fallback = [];
    for (var rk in D.RELICS) {
      if (!Object.prototype.hasOwnProperty.call(D.RELICS, rk)) continue;
      var ro = D.RELICS[rk]; var lv = state.relics[rk] || 0;
      if (lv >= ro.maxLv) continue;
      var item = { kind: 'relic', obj: ro, nextLv: lv + 1 };
      if (ex[rk]) { fallback.push(item); continue; }
      var isPartner = ro.evoPartner && (state.relics[ro.evoPartner] || 0) >= 1 && !isEvoAlreadyOwnedFor(rk);
      if (lv === 1 || isPartner) priority.push(item); else normal.push(item);
    }
    function shuffle(arr) {
      for (var i = arr.length - 1; i > 0; i--) {
        var j = Math.floor(state.rng() * (i + 1)); var tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
      }
    }
    shuffle(priority); shuffle(normal); shuffle(fallback);
    var combined = priority.concat(normal).concat(fallback);
    var picks = [];
    if (evoReady.length > 0) picks.push(evoReady[0]);
    for (var k = 0; k < combined.length && picks.length < 3; k++) picks.push(combined[k]);
    return picks;
  }

  function applyRelicChoice(ch) {
    if (ch.kind === 'evo') {
      state.evos[ch.obj.id] = true; meta.evosSeen[ch.obj.id] = true; saveMeta(meta);
      showBanner(L.evoToast + tName(ch.obj), 2400); SFX.playLevelUp(true); B.haptic('heavy');
    } else {
      state.relics[ch.obj.id] = ch.nextLv;
      if (ch.obj.id === 'spirit_magnet') state.player.hp = Math.min(state.player.maxHp, state.player.hp + 20);
      else if (ch.obj.id === 'jade_gourd') { state.player.maxHp += 24; state.player.hp = Math.min(state.player.maxHp, state.player.hp + 24); }
    }
  }

  function openChestJackpot() {
    if (state.bossDefeated || state.phase === 'result' || !modalChest) return;
    state.phase = 'levelup'; state.joy.active = false;
    SFX.playChestJackpot(); B.haptic('heavy');

    var rolled = []; var pool = getAvailableChoices();
    for (var ri = 0; ri < Math.min(2, pool.length); ri++) { rolled.push(pool[ri]); applyRelicChoice(pool[ri]); }
    state.player.hp = Math.min(state.player.maxHp, state.player.hp + 35);
    meta.stones += 30; meta.ore += 25; saveMeta(meta);

    elChestBadge.textContent = L.chestBadge; elChestSub.textContent = L.chestSub; btnChestClaim.textContent = L.chestClaimBtn;
    elChestList.innerHTML = '';
    for (var i = 0; i < rolled.length; i++) {
      var r = rolled[i];
      var item = document.createElement('div'); item.className = 'chest-item' + (r.kind === 'evo' ? ' is-evo' : '');
      var hd = document.createElement('div'); hd.className = 'chest-item-head';
      var tt = document.createElement('span'); tt.className = 'chest-item-title'; tt.textContent = tName(r.obj);
      var lv = document.createElement('span'); lv.className = 'chest-item-lv'; lv.textContent = r.kind === 'evo' ? L.evoTag : ('Lv.' + r.nextLv);
      hd.appendChild(tt); hd.appendChild(lv);
      var ds = document.createElement('div'); ds.className = 'chest-item-desc'; ds.textContent = tDesc(r.obj);
      item.appendChild(hd); item.appendChild(ds); elChestList.appendChild(item);
    }
    var bonusEl = document.createElement('div'); bonusEl.className = 'chest-item';
    var bhd = document.createElement('div'); bhd.className = 'chest-item-head';
    var btt = document.createElement('span'); btt.className = 'chest-item-title'; btt.textContent = L.chestBonusStone;
    var blv = document.createElement('span'); blv.className = 'chest-item-lv'; blv.textContent = L.chestBonusTag;
    bhd.appendChild(btt); bhd.appendChild(blv);
    var bds = document.createElement('div'); bds.className = 'chest-item-desc'; bds.textContent = L.chestBonusStoneDesc;
    bonusEl.appendChild(bhd); bonusEl.appendChild(bds); elChestList.appendChild(bonusEl);

    syncRelicStrip(); syncHud(); modalChest.classList.remove('is-hidden');
  }

  function openLevelUp(excludeMap) {
    if (state.bossDefeated || state.phase === 'result') { state.pendingLevelUps = 0; return; }
    var choices = getAvailableChoices(excludeMap);
    if (choices.length === 0) {
      state.pendingLevelUps = 0;
      state.player.hp = Math.min(state.player.maxHp, state.player.hp + 25);
      modalLevelup.classList.add('is-hidden');
      state.phase = 'playing';
      state.lastFrameMs = 0;
      syncHud();
      return;
    }
    state.phase = 'levelup'; state.joy.active = false;
    state.lastChoiceKeys = [];
    for (var lk = 0; lk < choices.length; lk++) {
      if (choices[lk].kind === 'relic') state.lastChoiceKeys.push(choices[lk].obj.id);
    }
    syncRelicStrip(); syncHud();
    if (!excludeMap) SFX.playLevelUp(choices[0].kind === 'evo');
    elLuBadge.textContent = L.luBadge; elLuSub.textContent = L.luSub; elLuList.innerHTML = '';

    for (var i = 0; i < choices.length; i++) {
      (function (ch) {
        var partnerObj = (ch.kind === 'relic' && ch.obj.evoPartner && !isEvoAlreadyOwnedFor(ch.obj.id)) ? D.RELICS[ch.obj.evoPartner] : null;
        var hasPartner = !!(partnerObj && (state.relics[partnerObj.id] || 0) >= 1);
        var btn = document.createElement('button'); btn.type = 'button';
        btn.className = 'lu-card' + (ch.kind === 'evo' ? ' is-evo' : (hasPartner ? ' is-synergy' : ''));
        var row = document.createElement('div'); row.className = 'lu-card-row';
        var ico = document.createElement('div'); ico.className = 'lu-icon';
        ico.style.borderColor = ch.obj.color || '#fde047';
        ico.innerHTML = makeRelicSvg(ch.obj.id, ch.obj.color, 26);
        var body = document.createElement('div'); body.className = 'lu-body';
        var top = document.createElement('div'); top.className = 'lu-card-top';
        var nm = document.createElement('span'); nm.className = 'lu-card-name'; nm.textContent = tName(ch.obj);
        var lv = document.createElement('span'); lv.className = 'lu-card-lv';
        lv.textContent = ch.kind === 'evo' ? L.evoTag : (ch.nextLv > 1 ? ('Lv.' + (ch.nextLv - 1) + ' → Lv.' + ch.nextLv) : 'Lv.1');
        top.appendChild(nm); top.appendChild(lv);
        body.appendChild(top);
        if (hasPartner) {
          var syn = document.createElement('span'); syn.className = 'lu-synergy';
          syn.textContent = L.synergyPairFmt(tName(partnerObj));
          body.appendChild(syn);
        }
        var stepTxt = ch.kind === 'relic' ? (isCN() ? ch.obj.step_cn : ch.obj.step_en) : '';
        if (stepTxt) {
          var dl = document.createElement('div'); dl.className = 'lu-delta'; dl.textContent = stepTxt;
          body.appendChild(dl);
        }
        var ds = document.createElement('div'); ds.className = 'lu-card-desc'; ds.textContent = tDesc(ch.obj);
        body.appendChild(ds);
        row.appendChild(ico); row.appendChild(body);
        btn.appendChild(row);
        btn.addEventListener('click', function () {
          applyRelicChoice(ch); syncRelicStrip(); syncHud();
          if (state.pendingLevelUps > 0) { state.pendingLevelUps -= 1; openLevelUp(); }
          else { modalLevelup.classList.add('is-hidden'); state.phase = 'playing'; state.lastFrameMs = 0; }
        });
        elLuList.appendChild(btn);
      })(choices[i]);
    }
    if (btnReroll) {
      btnReroll.textContent = L.rerollBtnFmt(state.rerollsLeft);
      btnReroll.disabled = state.rerollsLeft <= 0;
    }
    modalLevelup.classList.remove('is-hidden');
  }

  // ==================== HUD SYNC ====================
  function syncRelicStrip() {
    elRelicStrip.innerHTML = '';
    for (var eid in state.evos) {
      if (!Object.prototype.hasOwnProperty.call(state.evos, eid) || !state.evos[eid]) continue;
      for (var ei = 0; ei < D.EVOLUTIONS.length; ei++) {
        if (D.EVOLUTIONS[ei].id === eid) {
          var evO = D.EVOLUTIONS[ei];
          var ep = document.createElement('span'); ep.className = 'relic-pill is-evo';
          var eic = document.createElement('span'); eic.className = 'relic-pill-ico'; eic.innerHTML = makeRelicSvg(evO.id, evO.color, 14);
          var etx = document.createElement('span'); etx.textContent = isCN() ? '绝世' : 'APEX';
          ep.appendChild(eic); ep.appendChild(etx);
          elRelicStrip.appendChild(ep);
        }
      }
    }
    for (var rid in state.relics) {
      if (!Object.prototype.hasOwnProperty.call(state.relics, rid) || !state.relics[rid]) continue;
      var ro = D.RELICS[rid]; if (!ro) continue;
      var sp = document.createElement('span'); sp.className = 'relic-pill';
      var ric = document.createElement('span'); ric.className = 'relic-pill-ico'; ric.innerHTML = makeRelicSvg(ro.id, ro.color, 14);
      var rtx = document.createElement('span'); rtx.textContent = 'Lv.' + state.relics[rid];
      sp.appendChild(ric); sp.appendChild(rtx);
      elRelicStrip.appendChild(sp);
    }
  }

  function syncHud() {
    var p = state.player;
    elHpFill.style.width = Math.max(0, Math.min(100, (p.hp / p.maxHp) * 100)).toFixed(1) + '%';
    elHpText.textContent = Math.max(0, Math.ceil(p.hp)) + ' / ' + p.maxHp;
    elXpFill.style.width = Math.max(0, Math.min(100, (p.xp / p.xpNext) * 100)).toFixed(1) + '%';
    var ti = Math.min(L.lvTitles.length - 1, Math.floor((p.lv - 1) / 2));
    elLv.textContent = L.lvTitles[ti] + ' Lv.' + p.lv;

    if (elFeverFill && elFeverText) {
      var fvPct = state.feverActive > 0 ? Math.min(100, (state.feverActive / 5.5) * 100) : (state.feverReady ? 100 : Math.min(100, state.fever));
      elFeverFill.style.width = fvPct.toFixed(1) + '%';
      elFeverText.textContent = state.feverActive > 0 ? L.feverActiveLabel : (state.feverReady ? L.feverArmedLabel : (L.feverReadyLabel + Math.floor(fvPct) + '%'));
      if (elFeverWrap) {
        elFeverWrap.classList[state.feverActive > 0 ? 'add' : 'remove']('is-fever');
        elFeverWrap.classList[state.feverReady ? 'add' : 'remove']('is-ready');
      }
    }
    if (elFeverBtn) {
      var showFBtn = state.phase === 'playing' && state.feverReady && state.feverActive <= 0 && state.winDelay < 0 && !state.bossDefeated;
      elFeverBtn.classList[showFBtn ? 'remove' : 'add']('is-hidden');
      if (elFeverBtnLabel) elFeverBtnLabel.textContent = L.feverBtnLabel;
      if (elFeverBtnSub) elFeverBtnSub.textContent = L.feverBtnSub;
    }
    if (elComboPill) {
      if (state.combo >= 3) { elComboPill.textContent = L.comboFmt(state.combo); elComboPill.classList.remove('is-hidden'); }
      else elComboPill.classList.add('is-hidden');
    }
    if (elAltarPill) {
      if (state.altarTrialLeft > 0 && state.altarTrialTimer > 0) {
        elAltarPill.textContent = L.altarHudFmt(state.altarTrialLeft, Math.ceil(state.altarTrialTimer));
        elAltarPill.classList.remove('is-hidden');
      } else {
        elAltarPill.classList.add('is-hidden');
      }
    }

    var sec = Math.floor(state.elapsed);
    var mm = Math.floor(sec / 60); var ss = sec % 60;
    var timeStr = (mm < 10 ? '0' : '') + mm + ':' + (ss < 10 ? '0' : '') + ss;
    if (state.activeRealm.endless) elWave.textContent = L.endlessFloorFmt(state.abyssFloor) + ' · ' + timeStr;
    else if (state.bossRef && state.bossRef.hp > 0 && state.elapsed >= state.activeRealm.dur) elWave.textContent = L.bossSlayPhase;
    else elWave.textContent = tShort(state.activeRealm) + ' · ' + timeStr;
    elKills.textContent = L.killsPrefix + state.kills;

    if (state.phase !== 'start' && state.phase !== 'result' && state.bossRef && state.bossRef.hp > 0) {
      var bRef = state.bossRef;
      var broken = bRef.staggerTimer > 0;
      elBossBar.classList.remove('is-hidden');
      elBossBar.classList[broken ? 'add' : 'remove']('is-broken');
      if (elBossAvatar && bRef.bossPortrait) elBossAvatar.src = bRef.bossPortrait;
      elBossName.textContent = bRef.bossDisplayName || tBossName(state.activeRealm);
      elBossFill.style.width = Math.max(0, (bRef.hp / bRef.maxHp) * 100).toFixed(1) + '%';
      if (elBossPoiseTag) elBossPoiseTag.textContent = broken ? L.bossBrokenLabel : L.bossPoiseLabel;
      var pPct = broken ? ((bRef.staggerTimer / 3.5) * 100) : ((bRef.poise / (bRef.maxPoise || 100)) * 100);
      if (elBossPoiseFill) elBossPoiseFill.style.width = Math.max(0, Math.min(100, pPct)).toFixed(1) + '%';
      if (elBossPoiseText) {
        elBossPoiseText.textContent = broken
          ? L.bossBrokenSecFmt(bRef.staggerTimer.toFixed(1))
          : L.bossPoisePctFmt(Math.round(Math.max(0, Math.min(100, pPct))));
      }
    } else {
      elBossBar.classList.add('is-hidden');
      elBossBar.classList.remove('is-broken');
    }

    elDashLabel.textContent = L.dashLabel;
    elDashBtn.classList.remove('is-fever-ready');
    if (p.dashCd <= 0.05) { elDashBtn.classList.remove('is-cd'); elDashCd.textContent = L.dashReady; }
    else { elDashBtn.classList.add('is-cd'); elDashCd.textContent = p.dashCd.toFixed(1) + 's'; }
  }

  // ==================== FINISH RUN (SINGLE-MULTIPLIER ECONOMY + STRICT DAILY ISOLATION) ====================
  function finishRun(won) {
    if (state.phase === 'result') return;
    state.phase = 'result';
    state.winDelay = -1; state.pendingLevelUps = 0; state.joy.active = false;
    modalLevelup.classList.add('is-hidden');
    if (modalChest) modalChest.classList.add('is-hidden');
    elBanner.classList.add('is-hidden');
    SFX.setBgmMode('off'); syncHud(); setCombatHudVisible(false);

    var realm = state.activeRealm;
    var asc = state.activeAsc;
    var gt = state.gearTotals;
    var dailyMult = (state.dailyMod && state.dailyMod.stoneMult) ? state.dailyMod.stoneMult : 1.0;

    var timeScore = Math.round(Math.min(state.elapsed, realm.endless ? 600 : realm.dur) * 44);
    var speedBonus = (won && !realm.endless) ? Math.max(0, Math.round((realm.dur + 8 - state.elapsed) * 95)) : 0;
    var baseScore = state.score + timeScore + speedBonus + (won ? 2400 : 0);
    var totalScore = Math.round(baseScore * (realm.endless ? (1 + state.abyssFloor * 0.15) : asc.rewardMult));
    state.score = totalScore;

    // Single linear rewardMult applied fairly to BOTH Spirit Jade & Forge Ore!
    var lootMult = (1 + meta.greed * 0.18 + gt.yieldPct / 100 + (gt.seaRar >= 5 ? 0.35 : 0)) * dailyMult;
    var oreLootMult = (1 + meta.greed * 0.14 + gt.yieldPct / 100 + (gt.seaRar >= 5 ? 0.35 : 0)) * dailyMult;
    var stonesEarned = Math.max(20, Math.round((baseScore / 135) * asc.rewardMult * lootMult));
    var oreEarned = Math.max(18, Math.round((24 + state.kills * 0.32 + state.runOreBonus + (won ? 48 : 0)) * asc.forgeMult * oreLootMult));

    var unlockMsg = '';
    state.nextActionRealmIdx = null; state.nextActionTierIdx = null;

    // Campaign progression strictly isolated from Daily Trial!
    if (won && !realm.endless && !state.dailyMode) {
      var prevStars = meta.realmStars[realm.id] || 0;
      var newTier = asc.tier;
      if (newTier > prevStars) {
        meta.realmStars[realm.id] = newTier;
        if (prevStars === 0) {
          stonesEarned += (realm.firstClearStones || 80);
          oreEarned += (realm.firstClearOre || 60);
          if (realm.idx < 4) {
            var nextR = D.REALMS[realm.idx + 1];
            var extraRew = realm.idx === 1 ? (isCN() ? '迎归隐藏宗门【太虚冰宗】' : 'Frost Void Sect unlocked')
                         : (realm.idx === 3 ? (isCN() ? '迎归隐藏宗门【血煞剑尊】' : 'Blood Asura Sect unlocked') : '');
            unlockMsg = L.nextRealmUnlockFmt(tName(nextR), extraRew);
            state.nextActionRealmIdx = realm.idx + 1; state.nextActionTierIdx = 0;
          } else {
            unlockMsg = L.nextRealmUnlockFmt(tName(D.REALMS[5]), '');
            state.nextActionRealmIdx = 5; state.nextActionTierIdx = 0;
          }
        } else if (newTier < 5) {
          unlockMsg = L.nextTierUnlockFmt(tShort(realm), tName(D.ASCENSIONS[newTier]));
          state.nextActionRealmIdx = realm.idx; state.nextActionTierIdx = newTier;
        }
      } else if (realm.idx < 4 && isRealmUnlocked(realm.idx + 1)) {
        state.nextActionRealmIdx = realm.idx + 1; state.nextActionTierIdx = 0;
      }
    }

    // Daily Calamity First-Clear + True Consecutive Streak + Escalating Milestone Chests!
    if (won && state.dailyMode) {
      var dayNum = getLocalDayNum();
      if (meta.lastDailyDayNum !== dayNum) {
        var nextStreak = (meta.lastDailyDayNum === dayNum - 1) ? (meta.dailyStreak + 1) : 1;
        meta.dailyStreak = nextStreak;
        meta.lastDailyDayNum = dayNum;
        meta.dailyWins += 1;
        var streakOre = nextStreak * 25 + (nextStreak % 7 === 0 ? 250 : (nextStreak % 3 === 0 ? 120 : 0));
        stonesEarned += 180;
        oreEarned += 120 + streakOre;
      }
    }

    var sectObj = D.SECTS[state.sectIdx] || D.SECTS[0];
    var sm = meta.sectMastery[sectObj.id] || { lv: 1, xp: 0 };
    sm.xp += (won ? 55 : 22) + Math.floor(state.kills / 12);
    while (sm.lv < 10 && sm.xp >= sm.lv * 60) { sm.xp -= sm.lv * 60; sm.lv += 1; }
    meta.sectMastery[sectObj.id] = sm;

    meta.stones += stonesEarned; meta.ore += oreEarned;
    meta.totalKills += state.kills; meta.totalParry += state.parries;
    if (state.maxCombo > meta.bestCombo) meta.bestCombo = state.maxCombo;
    if (totalScore > meta.bestScore) meta.bestScore = totalScore;
    if (realm.endless && state.abyssFloor > meta.bestFloor) meta.bestFloor = state.abyssFloor;
    saveMeta(meta);

    var beatPct = won ? Math.min(99, 86 + Math.min(13, Math.round(speedBonus / 240 + state.parries * 2)))
                      : Math.max(18, Math.min(84, Math.round((Math.min(state.elapsed, realm.dur) / Math.max(60, realm.dur)) * 82)));
    var sectName = tName(sectObj);
    var realmLabel = tShort(realm) + (realm.endless ? (' · ' + L.endlessFloorFmt(state.abyssFloor)) : (' · ' + tName(asc)));

    elResSeries.textContent = L.series;
    elResTitle.textContent = state.abyssConquered100 ? L.abyssClear100Title : (realm.endless ? L.endlessTitle : (won ? L.winTitle : L.loseTitle));
    elResStamp.textContent = state.abyssConquered100 ? L.abyssClear100Stamp : (realm.endless ? L.endlessStamp : (won ? L.winStamp : L.loseStamp));
    if (elResUnlock) {
      if (unlockMsg) { elResUnlock.textContent = unlockMsg; elResUnlock.classList.remove('is-hidden'); }
      else elResUnlock.classList.add('is-hidden');
    }
    elResScoreK.textContent = L.scoreLabel; elResScoreV.textContent = String(totalScore); elResBeat.textContent = L.beatFmt(beatPct);

    elResStats.innerHTML = '';
    var rows = [
      [L.statRealm, realmLabel],
      [realm.endless ? L.statFloor : L.statTime, realm.endless ? (L.endlessFloorFmt(state.abyssFloor) + ' (' + state.elapsed.toFixed(1) + 's)') : (state.elapsed.toFixed(1) + 's')],
      [L.statKills, state.kills + ' / ' + state.parries],
      [L.statCombo, 'x' + state.maxCombo],
      [L.statStones, '+' + stonesEarned + ' / +' + oreEarned]
    ];
    for (var i = 0; i < rows.length; i++) {
      var r = document.createElement('div'); r.className = 'res-stat-row';
      var s1 = document.createElement('span'); s1.textContent = rows[i][0];
      var s2 = document.createElement('span'); s2.textContent = rows[i][1];
      r.appendChild(s1); r.appendChild(s2); elResStats.appendChild(r);
    }

    if (elResDps) {
      var dpsList = []; var dpsTotal = 0;
      var dpsCols = {
        lotus_sword: '#34d399', sky_thunder: '#c084fc', flame_talisman: '#fb923c',
        bagua_shield: '#38bdf8', frost_rain: '#7dd3fc', blood_blade: '#fb7185',
        soul_bell: '#facc15', parry_wave: '#fde047', fever_blades: '#f43f5e'
      };
      for (var dk in state.dps) {
        if (Object.prototype.hasOwnProperty.call(state.dps, dk) && state.dps[dk] > 0) {
          dpsTotal += state.dps[dk]; dpsList.push({ k: dk, v: state.dps[dk] });
        }
      }
      dpsList.sort(function (a, b) { return b.v - a.v; });
      elResDps.innerHTML = '';
      if (dpsList.length > 0 && dpsTotal > 0) {
        var dh = document.createElement('div'); dh.className = 'dps-head'; dh.textContent = L.dpsTitle;
        elResDps.appendChild(dh);
        for (var di = 0; di < Math.min(4, dpsList.length); di++) {
          var itemD = dpsList[di];
          var pct = Math.max(2, Math.round((itemD.v / dpsTotal) * 100));
          var dr = document.createElement('div'); dr.className = 'dps-row';
          var topR = document.createElement('div'); topR.className = 'dps-row-top';
          var nSp = document.createElement('span'); nSp.textContent = (L.dpsNames && L.dpsNames[itemD.k]) || itemD.k;
          var vSp = document.createElement('span'); vSp.textContent = itemD.v + ' (' + pct + '%)';
          topR.appendChild(nSp); topR.appendChild(vSp);
          var trk = document.createElement('div'); trk.className = 'dps-bar-track';
          var fl = document.createElement('div'); fl.className = 'dps-bar-fill';
          fl.style.width = pct + '%'; fl.style.background = dpsCols[itemD.k] || '#34d399';
          trk.appendChild(fl); dr.appendChild(topR); dr.appendChild(trk); elResDps.appendChild(dr);
        }
        elResDps.classList.remove('is-hidden');
      } else elResDps.classList.add('is-hidden');
    }

    var buildNames = [sectName]; var firstEvoName = '';
    for (var eid in state.evos) {
      if (state.evos[eid]) {
        for (var ei = 0; ei < D.EVOLUTIONS.length; ei++) {
          if (D.EVOLUTIONS[ei].id === eid) {
            var enName = tName(D.EVOLUTIONS[ei]); if (!firstEvoName) firstEvoName = enName; buildNames.push(enName);
          }
        }
      }
    }
    for (var rid in state.relics) {
      if (state.relics[rid] && D.RELICS[rid]) buildNames.push(tName(D.RELICS[rid]) + (isCN() ? ('Lv.' + state.relics[rid]) : (' Lv.' + state.relics[rid])));
    }
    elResBuild.textContent = L.buildPrefix + buildNames.join(' · ');

    if (elResHook) {
      var claimable = countClaimableGoals();
      if (claimable > 0) elResHook.textContent = L.hookClaimFmt(claimable);
      else if (meta.ore >= 50) elResHook.textContent = L.hookForgeFmt(meta.ore);
      else if (meta.lastDailyDayNum !== getLocalDayNum()) elResHook.textContent = L.hookDailyFmt;
      else if (meta.realmStars.r5_thunder >= 1) elResHook.textContent = L.hookEndlessFmt;
      else {
        var nextUp = D.META_UPGRADES[0];
        elResHook.textContent = L.hookUpgradeFmt(tName(nextUp), nextUp.baseCost + (meta[nextUp.id] || 0) * nextUp.stepCost);
      }
    }

    var dare = won
      ? L.dareWin(totalScore, state.kills, sectName, firstEvoName, Math.round(state.elapsed), realmLabel)
      : L.dareLose(totalScore, state.kills, Math.floor(state.elapsed), realmLabel);
    elResDare.textContent = dare;
    state.lastShareText = (L.sharePrefix || '') + dare;
    elShareBox.classList.add('is-hidden');
    btnShare.textContent = state.xhsShareAvailable ? (L.shareCardBtn || L.shareBtn) : L.shareBtn;
    btnRank.textContent = L.rankBtn; btnReward.textContent = L.rewardBtn;
    btnReplay.textContent = state.nextActionRealmIdx !== null ? L.nextRealmBtnFmt(tShort(D.REALMS[state.nextActionRealmIdx])) : L.replayBtn;
    btnHome.textContent = L.homeBtn;

    modalResult.classList.remove('is-hidden');

    if (B.syncSharedPass && (won || state.kills >= 8)) {
      B.syncSharedPass('20261225-l3-bladefall-xianxia', Math.min(999999, Math.round(totalScore)));
    }

    if (state.xhsRankAvailable && isFinite(totalScore)) {
      var redCnt = 0;
      for (var rk2 in meta.gear) {
        if (Object.prototype.hasOwnProperty.call(meta.gear, rk2) && meta.gear[rk2].rar >= 5) redCnt++;
      }
      var scoreNote = sectName + ' · ' + realmLabel + (redCnt > 0 ? (' · ' + redCnt + (isCN() ? '红武' : ' Red')) : '');
      B.submitScore(1, Math.min(999999, Math.round(totalScore)), scoreNote).then(function (res) {
        if (res && res.hidden && btnRank) { state.xhsRankAvailable = false; btnRank.classList.add('is-hidden'); }
      });
    }
  }

  // ==================== UPDATE LOOP ====================
  function update(dt) {
    if (state.phase === 'start') {
      state.elapsed += dt;
      state.camX = 0; state.camY = 230;
      state.player.orbitAngle += dt * 2.1;
      return;
    }
    if (state.phase !== 'playing') return;
    if (state.hitStop > 0) { state.hitStop = Math.max(0, state.hitStop - dt); return; }

    if (state.winDelay >= 0) {
      state.winDelay -= dt; state.shake = Math.max(0, state.shake - dt * 0.5);
      if (state.bossRef && Math.random() < 0.65) {
        var ba = Math.random() * Math.PI * 2;
        spawnParticle(state.bossRef.x + (Math.random() - 0.5) * 44, state.bossRef.y + (Math.random() - 0.5) * 44, Math.cos(ba) * 165, Math.sin(ba) * 165, Math.random() < 0.5 ? '#fde047' : '#e11d48', 3.4, 0.45);
      }
      for (var wp = state.particles.length - 1; wp >= 0; wp--) {
        state.particles[wp].x += state.particles[wp].vx * dt; state.particles[wp].y += state.particles[wp].vy * dt; state.particles[wp].life -= dt;
        if (state.particles[wp].life <= 0) state.particles.splice(wp, 1);
      }
      for (var wb = state.bolts.length - 1; wb >= 0; wb--) { state.bolts[wb].life -= dt; if (state.bolts[wb].life <= 0) state.bolts.splice(wb, 1); }
      if (state.winDelay <= 0) finishRun(true);
      return;
    }

    var realm = state.activeRealm;
    state.elapsed += dt;
    state.shake = Math.max(0, state.shake - dt);
    state.cutFlash = Math.max(0, state.cutFlash - dt);
    state.bracerBladeCd = Math.max(0, state.bracerBladeCd - dt);
    if (state.comboTimer > 0) {
      state.comboTimer -= dt;
      if (state.comboTimer <= 0) { state.combo = 0; state.comboTierReached = 0; }
    }

    if (state.sealPopup) {
      state.sealPopup.life -= dt;
      if (state.sealPopup.life <= 0) state.sealPopup = null;
    }

    // Launch hovering Myriad Blades sequentially right at Boss / high-priority demons!
    for (var hbi = state.hoverBlades.length - 1; hbi >= 0; hbi--) {
      var hb = state.hoverBlades[hbi];
      hb.delay -= dt;
      var hbTarget = findPriorityTarget(state.player.x + hb.ox, state.player.y + hb.oy);
      if (hbTarget) hb.ang = Math.atan2(hbTarget.y - (state.player.y + hb.oy), hbTarget.x - (state.player.x + hb.ox));
      if (hb.delay <= 0) {
        if (state.proj.length >= MAX_PROJ) state.proj.shift();
        var bx = state.player.x + hb.ox; var by = state.player.y + hb.oy;
        state.proj.push({
          x: bx, y: by, vx: Math.cos(hb.ang) * 530, vy: Math.sin(hb.ang) * 530,
          dmg: 42, pierce: 2, poiseDmg: 4, hitMap: {}, evo: true, feverBlade: true, color: '#fde047', life: 0.95
        });
        state.hoverBlades.splice(hbi, 1);
      }
    }

    if (state.feverActive > 0) {
      state.feverActive -= dt; state.feverVolleyAcc += dt;
      if (state.feverVolleyAcc >= 0.40) {
        state.feverVolleyAcc = 0;
        var fSpin = state.elapsed * 2.1;
        var lockT = findPriorityTarget(state.player.x, state.player.y);
        for (var fbv = 0; fbv < 10; fbv++) {
          if (state.proj.length >= MAX_PROJ) state.proj.shift();
          var fa;
          if (lockT && fbv < 4) {
            fa = Math.atan2(lockT.y - state.player.y, lockT.x - state.player.x) + (fbv - 1.5) * 0.14;
          } else {
            fa = fSpin + (fbv / 10) * Math.PI * 2;
          }
          state.proj.push({
            x: state.player.x, y: state.player.y, vx: Math.cos(fa) * 455, vy: Math.sin(fa) * 455,
            dmg: 36, pierce: 2, hitMap: {}, evo: true, feverBlade: true, color: '#fde047', life: 0.92
          });
        }
        SFX.playSwordSlash(true, state.combo);
      }
      if (state.feverActive <= 0) {
        state.feverActive = 0;
        SFX.setBgmMode((state.bossRef && state.bossRef.hp > 0) ? 'boss' : 'battle');
      }
    }

    var p = state.player;
    p.invuln = Math.max(0, p.invuln - dt);
    p.dashCd = Math.max(0, p.dashCd - dt);
    p.parryBuff = Math.max(0, p.parryBuff - dt);
    p.chillTimer = Math.max(0, p.chillTimer - dt);

    // Check Boss 4 Glacial Snare Zones!
    for (var sni = state.snareZones.length - 1; sni >= 0; sni--) {
      var sn = state.snareZones[sni];
      sn.life -= dt;
      if (sn.life <= 0) { state.snareZones.splice(sni, 1); continue; }
      var sndx = p.x - sn.x; var sndy = p.y - sn.y;
      if (p.dashTime <= 0 && sndx * sndx + sndy * sndy <= sn.r * sn.r) {
        p.chillTimer = Math.max(p.chillTimer, 0.45);
      }
    }

    var ix = state.joy.active ? state.joy.dx : 0;
    var iy = state.joy.active ? state.joy.dy : 0;
    if (state.keys.arrowleft || state.keys.a) ix -= 1;
    if (state.keys.arrowright || state.keys.d) ix += 1;
    if (state.keys.arrowup || state.keys.w) iy -= 1;
    if (state.keys.arrowdown || state.keys.s) iy += 1;
    var im = Math.sqrt(ix * ix + iy * iy);
    p.moving = im > 0.05;
    if (p.moving) {
      ix /= im; iy /= im;
      p.facing = Math.atan2(iy, ix);
      if (Math.abs(ix) > 0.12) p.faceSign = ix >= 0 ? 1 : -1;
    }

    if (p.dashTime > 0) {
      p.dashTime -= dt;
      p.x += p.dashDx * 520 * dt; p.y += p.dashDy * 520 * dt;
      if (state.afterimages.length < 8) state.afterimages.push({ x: p.x, y: p.y, sign: p.faceSign, life: 0.28, parry: p.parryBuff > 0 });
      for (var de = 0; de < state.enemies.length; de++) {
        var den = state.enemies[de]; if (den.hp <= 0 || den.swordHitCd > 0) continue;
        var ddx = den.x - p.x; var ddy = den.y - p.y;
        if (ddx * ddx + ddy * ddy <= (den.r + 32) * (den.r + 32)) {
          den.swordHitCd = 0.22; damageEnemy(den, 46, p.dashDx * 14, p.dashDy * 14, false, 'parry_wave');
        }
      }
    } else {
      var spd = getMoveSpeed();
      p.x += ix * spd * dt; p.y += iy * spd * dt;
    }

    // Clamp player cleanly inside the illustrated courtyard & clamp camera strictly inside arena bounds (ZERO black void ever!)
    var bgW = Math.max(580, state.w + 90);
    var bgH = Math.max(1020, state.h + 140);
    var maxXBound = 228; var maxYBound = 415;
    if (p.x < -maxXBound) p.x = -maxXBound;
    if (p.x > maxXBound) p.x = maxXBound;
    if (p.y < -maxYBound) p.y = -maxYBound;
    if (p.y > maxYBound) p.y = maxYBound;

    var maxCamX = Math.max(0, bgW * 0.5 - state.w * 0.5 - 6);
    var maxCamY = Math.max(0, bgH * 0.5 - state.h * 0.5 - 6);
    var targetCamX = Math.max(-maxCamX, Math.min(maxCamX, p.x * 0.50));
    var targetCamY = Math.max(-maxCamY, Math.min(maxCamY, p.y * 0.65));
    state.camX += (targetCamX - state.camX) * Math.min(1, dt * 7);
    state.camY += (targetCamY - state.camY) * Math.min(1, dt * 7);
    if (state.camX < -maxCamX) state.camX = -maxCamX;
    if (state.camX > maxCamX) state.camX = maxCamX;
    if (state.camY < -maxCamY) state.camY = -maxCamY;
    if (state.camY > maxCamY) state.camY = maxCamY;

    // Early 3.5s Swarm Rush for instant 0-15s mowing thrill!
    if (!state.earlyWaveSpawned && state.elapsed >= 3.5 && !state.bossDefeated) {
      state.earlyWaveSpawned = true;
      for (var ew = 0; ew < 8; ew++) {
        spawnEnemy('imp', (ew / 8) * Math.PI * 2 + 0.25, 178);
      }
    }

    // Destructible Courtyard Spirit Jars (Magnet / Elixir / Ore!)
    state.jarAcc += dt;
    if (state.jarAcc >= 16 && state.jars.length < 2 && !state.bossDefeated) {
      state.jarAcc = 0;
      var jx = (state.rng() - 0.5) * 320;
      var jy = (state.rng() - 0.5) * 520;
      state.jars.push({ x: jx, y: jy, r: 22 });
    }
    for (var ji = state.jars.length - 1; ji >= 0; ji--) {
      var jr = state.jars[ji];
      var jHit = false;
      var jdx = p.x - jr.x; var jdy = p.y - jr.y;
      if (jdx * jdx + jdy * jdy <= (jr.r + 34) * (jr.r + 34)) jHit = true;
      if (!jHit) {
        for (var jp = 0; jp < state.proj.length; jp++) {
          var jpr = state.proj[jp];
          if ((jpr.x - jr.x) * (jpr.x - jr.x) + (jpr.y - jr.y) * (jpr.y - jr.y) <= (jr.r + 16) * (jr.r + 16)) { jHit = true; break; }
        }
      }
      if (jHit) {
        state.jars.splice(ji, 1);
        SFX.playJarBreak();
        B.haptic('light');
        for (var jk = 0; jk < 8; jk++) {
          var ja = (jk / 8) * Math.PI * 2;
          spawnParticle(jr.x, jr.y, Math.cos(ja) * 115, Math.sin(ja) * 115, jk % 2 === 0 ? '#34d399' : '#fde047', 2.8, 0.36);
        }
        var jRoll = state.rng();
        if (jRoll < 0.36 && state.gems.length > 0) {
          for (var jg = 0; jg < state.gems.length; jg++) { state.gems[jg].magnetPull = true; }
          showBanner(L.jarMagnetToast, 1800);
        } else if (jRoll < 0.68 && p.hp < p.maxHp) {
          var jHeal = Math.round(p.maxHp * 0.25);
          p.hp = Math.min(p.maxHp, p.hp + jHeal);
          spawnFloat(jr.x, jr.y - 16, '+' + jHeal + (L.healUnit || ' HP'), '#4ade80', false);
          showBanner(L.jarHealToast, 1800);
        } else {
          state.runOreBonus += 25;
          showBanner(L.jarOreToast, 1800);
        }
      }
    }

    // Mini-Boss Spawn
    var miniAt = (state.dailyMod && state.dailyMod.fastGolem) ? 18 : (realm.miniBossSec || 24);
    if (!state.miniBossSpawned && state.elapsed >= miniAt) {
      state.miniBossSpawned = true;
      spawnEnemy('golem', -Math.PI * 0.5, 195);
      showBanner(L.miniBossWarn, 2600); state.shake = 0.2; SFX.playThunder(); B.haptic('medium');
    }

    // Dynamic Field Event Shrine (Sword Stele / Blood Trial Altar — spawns strictly before Boss so Boss arena stays uncluttered!)
    if (!realm.endless && !state.shrineSpawned && !state.bossSpawned && state.elapsed >= 13.5 && !state.bossDefeated) {
      state.shrineSpawned = true;
      spawnArenaShrine();
    } else if (realm.endless && !state.shrine && !state.bossRef && state.elapsed >= state.nextAbyssShrineAt) {
      state.nextAbyssShrineAt = state.elapsed + 36;
      spawnArenaShrine();
    }
    if (state.shrine) {
      var sh = state.shrine;
      sh.life -= dt;
      var shDx = p.x - sh.x; var shDy = p.y - sh.y;
      if (shDx * shDx + shDy * shDy <= (sh.r + 14) * (sh.r + 14)) {
        sh.prog += dt;
        if (sh.prog >= sh.need) {
          if (sh.kind === 'sword_stele') {
            state.steleStormTimer = 12.0; state.steleStormAcc = 0;
            state.runOreBonus += 20;
            if (state.feverActive <= 0 && !state.feverReady) {
              state.fever = Math.min(100, state.fever + 25);
              if (state.fever >= 100) state.feverReady = true;
            }
            pushBolt({ x1: sh.x, y1: sh.y, x2: sh.x, y2: sh.y, ringR: 130, color: '#34d399', life: 0.42 });
            showBanner(L.shrineSteleDone, 2400); SFX.playChestJackpot(); B.haptic('heavy');
          } else {
            var spawnedTrial = 0;
            for (var ati = 0; ati < 5; ati++) {
              var aKind = ati === 0 ? 'elite' : 'wolf';
              var aEn = spawnEnemy(aKind, (ati / 5) * Math.PI * 2, 145, null, true);
              if (aEn) { aEn.altarMark = true; spawnedTrial++; }
            }
            state.altarTrialLeft = spawnedTrial;
            state.altarTrialTimer = spawnedTrial > 0 ? 18 : 0;
            pushBolt({ x1: sh.x, y1: sh.y, x2: sh.x, y2: sh.y, ringR: 140, color: '#fb7185', life: 0.42 });
            showBanner(L.shrineAltarTriggered, 2400); SFX.playThunder(); B.haptic('heavy');
          }
          state.shrine = null;
        }
      } else {
        sh.prog = Math.max(0, sh.prog - dt * 0.45);
      }
      if (state.shrine && sh.life <= 0) state.shrine = null;
    }
    if (state.altarTrialTimer > 0) {
      state.altarTrialTimer -= dt;
      if (state.altarTrialTimer <= 0) state.altarTrialLeft = 0;
    }
    if (state.steleStormTimer > 0) {
      state.steleStormTimer -= dt;
      state.steleStormAcc += dt;
      if (state.steleStormAcc >= 0.28 && state.enemies.length > 0) {
        state.steleStormAcc = 0;
        var stT = findPriorityTarget(p.x, p.y);
        if (stT && state.proj.length < MAX_PROJ) {
          var stA = Math.atan2(stT.y - p.y, stT.x - p.x);
          state.proj.push({
            x: p.x, y: p.y, vx: Math.cos(stA) * 440, vy: Math.sin(stA) * 440,
            dmg: 32, pierce: 2, hitMap: {}, evo: true, feverBlade: true, color: '#34d399', life: 0.9
          });
        }
      }
    }

    // Boss Spawn & Anti-Kite Enrage (Both Campaign AND Endless Abyss!)
    if (realm.endless) {
      if (!state.bossRef && state.elapsed >= state.abyssNextBossAt) {
        var cycleRealm = D.REALMS[(state.abyssFloor - 1) % 5];
        state.shrine = null;
        state.bossRef = spawnEnemy('boss', -Math.PI * 0.5, 200, cycleRealm);
        state.abyssBossAliveSec = 0; state.abyssFloorEnraged = false;
        showBanner(tBossCry(cycleRealm), 3200); state.shake = 0.25; SFX.playThunder();
        if (state.feverActive <= 0) SFX.setBgmMode('boss'); B.haptic('heavy');
      }
      if (state.bossRef && state.bossRef.hp > 0) {
        state.abyssBossAliveSec += dt;
        if (state.abyssBossAliveSec >= 55) {
          if (!state.abyssFloorEnraged) { state.abyssFloorEnraged = true; showBanner(L.enrageToast, 2600); }
          state.enrageRingAcc += dt;
          if (state.enrageRingAcc >= 3.2) {
            state.enrageRingAcc = 0;
            pushTelegraph({ x: p.x, y: p.y, r: 72, t: 0, dur: 0.92, dmg: Math.round(28 * (1 + state.abyssFloor * 0.08)), color: '#fb7185' });
          }
        }
      }
    } else {
      var bossAt = Math.max(24, (realm.bossSec || 48) - (state.dailyMod && state.dailyMod.bossEarly ? state.dailyMod.bossEarly : 0));
      if (!state.bossSpawned && state.elapsed >= bossAt) {
        state.bossSpawned = true;
        state.shrine = null;
        state.bossRef = spawnEnemy('boss', -Math.PI * 0.5, 200, realm);
        showBanner(tBossCry(realm), 3400); state.shake = 0.26; SFX.playThunder();
        if (state.feverActive <= 0) SFX.setBgmMode('boss'); B.haptic('heavy');
      }
      if (state.elapsed >= realm.dur && state.bossRef && state.bossRef.hp > 0) {
        if (!state.enraged) { state.enraged = true; showBanner(L.enrageToast, 2600); }
        state.enrageRingAcc += dt;
        if (state.enrageRingAcc >= 3.2) {
          state.enrageRingAcc = 0;
          pushTelegraph({ x: p.x, y: p.y, r: 74, t: 0, dur: 0.92, dmg: Math.round(24 * state.activeAsc.dmgMult), color: '#fb7185' });
        }
        if (state.elapsed >= realm.hardEnrageSec) { p.hp = 0; finishRun(false); return; }
      }
    }

    var spBlocked = state.enraged || state.abyssFloorEnraged;
    state.spawnAcc += dt;
    var spawnInterval = state.elapsed >= 55 ? 0.54 : (state.elapsed >= 24 ? 0.70 : 0.94);
    if (state.spawnAcc >= spawnInterval && !spBlocked) {
      state.spawnAcc = 0;
      var pool = realm.mobPool || ['imp', 'wolf', 'caster'];
      var kind = pool[Math.floor(state.rng() * pool.length)];
      if (state.elapsed < 12 && kind === 'caster') kind = 'imp';
      spawnEnemy(kind);
    }

    state.eliteAcc += dt;
    if (state.eliteAcc >= 24 && !state.bossDefeated && !spBlocked) { state.eliteAcc = 0; spawnEnemy('elite'); }

    // ---- 10 RELICS + 5 APEX COMBAT ENGINE ----
    var swordLv = state.relics.lotus_sword || 0;
    if (swordLv > 0) {
      var isEvoSword = !!state.evos.evo_thunder_blades;
      var swordCount = 1 + swordLv + (isEvoSword ? 2 : 0) + (state.gearTotals.wepRar >= 3 ? 1 : 0) + (state.hasSupporterAura ? 1 : 0);
      var orbitR = isEvoSword ? 100 : (76 + swordLv * 6);
      p.orbitAngle += dt * (isEvoSword ? 4.8 : (3.1 + swordLv * 0.25));
      for (var sw = 0; sw < swordCount; sw++) {
        var sa = p.orbitAngle + (sw / swordCount) * Math.PI * 2;
        var sx = p.x + Math.cos(sa) * orbitR; var sy = p.y + Math.sin(sa) * orbitR;
        for (var ei = 0; ei < state.enemies.length; ei++) {
          var en = state.enemies[ei]; if (en.hp <= 0 || en.swordHitCd > 0) continue;
          var dx = en.x - sx; var dy = en.y - sy;
          if (dx * dx + dy * dy <= (en.r + 20) * (en.r + 20)) {
            en.swordHitCd = isEvoSword ? 0.20 : 0.30;
            damageEnemy(en, (isEvoSword ? 38 : 24) + swordLv * 6, (en.x - p.x) * 0.08, (en.y - p.y) * 0.08, false, 'lotus_sword');
            if (isEvoSword && en.chainCd <= 0) { en.chainCd = 0.34; triggerChainLightning(en, 34, 2); }
          }
        }
      }
    }

    var thunLv = state.relics.sky_thunder || 0;
    if (thunLv > 0) {
      state.thunderAcc += dt;
      if (state.thunderAcc >= Math.max(0.70, 1.52 - thunLv * 0.22) && state.enemies.length > 0) {
        state.thunderAcc = 0;
        var strikes = 1 + Math.floor(thunLv / 2) + (state.evos.evo_thunder_blades ? 1 : 0);
        for (var st = 0; st < strikes; st++) {
          var target = null;
          if (st === 0) {
            if (state.bossRef && state.bossRef.hp > 0) target = state.bossRef;
            else { for (var fe = 0; fe < state.enemies.length; fe++) { if (state.enemies[fe].elite && state.enemies[fe].hp > 0) { target = state.enemies[fe]; break; } } }
          }
          if (!target) target = state.enemies[Math.floor(state.rng() * state.enemies.length)];
          if (!target || target.hp <= 0) continue;
          pushBolt({ x1: target.x + (state.rng() - 0.5) * 28, y1: target.y - 260, x2: target.x, y2: target.y, ringR: 54, color: '#c084fc', life: 0.24 });
          SFX.playThunder();
          var baseBoltDmg = 40 + thunLv * 13;
          for (var te = 0; te < state.enemies.length; te++) {
            var ten = state.enemies[te]; if (ten.hp <= 0) continue;
            var tdx = ten.x - target.x; var tdy = ten.y - target.y;
            if (tdx * tdx + tdy * tdy <= 58 * 58) damageEnemy(ten, baseBoltDmg, 0, 0, false, 'sky_thunder');
          }
          triggerChainLightning(target, Math.round(baseBoltDmg * 0.55), 2);
        }
      }
    }

    var talLv = state.relics.flame_talisman || 0;
    if (talLv > 0) {
      state.talismanAcc += dt;
      var isEvoTal = !!state.evos.evo_phoenix_inferno;
      if (state.talismanAcc >= Math.max(0.46, 1.12 - talLv * 0.14) && state.enemies.length > 0) {
        state.talismanAcc = 0;
        var nearest = null; var bestD2 = 9999999;
        for (var ne = 0; ne < state.enemies.length; ne++) {
          var ce = state.enemies[ne]; if (ce.hp <= 0) continue;
          var d2 = (ce.x - p.x) * (ce.x - p.x) + (ce.y - p.y) * (ce.y - p.y);
          if (d2 < bestD2) { bestD2 = d2; nearest = ce; }
        }
        if (nearest) {
          var baseAng = Math.atan2(nearest.y - p.y, nearest.x - p.x);
          var count = isEvoTal ? 3 : (talLv >= 3 ? 3 : 2);
          for (var c = 0; c < count; c++) {
            if (state.proj.length >= MAX_PROJ) state.proj.shift();
            var spread = (c - (count - 1) * 0.5) * 0.24;
            state.proj.push({
              x: p.x, y: p.y, vx: Math.cos(baseAng + spread) * 355, vy: Math.sin(baseAng + spread) * 355,
              dmg: (isEvoTal ? 46 : 26) + talLv * 7, pierce: isEvoTal ? 3 : (1 + Math.floor(talLv / 2)),
              hitMap: {}, evo: isEvoTal, color: isEvoTal ? '#fb7185' : '#fb923c', life: 1.55
            });
          }
        }
      }
    }

    var bagLv = state.relics.bagua_shield || 0;
    if (bagLv > 0) {
      state.baguaAcc += dt;
      var bagR = (state.evos.evo_taiji_flash ? 108 : 76) + bagLv * 10;
      if (state.baguaAcc >= 0.65) {
        state.baguaAcc = 0;
        for (var be = 0; be < state.enemies.length; be++) {
          var ben = state.enemies[be]; if (ben.hp <= 0) continue;
          var bdx = ben.x - p.x; var bdy = ben.y - p.y;
          var bd = Math.sqrt(bdx * bdx + bdy * bdy) || 1;
          if (bd <= bagR + ben.r) damageEnemy(ben, 16 + bagLv * 6, (bdx / bd) * 20, (bdy / bd) * 20, false, 'bagua_shield');
        }
      }
    }

    var frostLv = state.relics.frost_rain || 0;
    if (frostLv > 0) {
      state.frostAcc += dt;
      var isEvoFrost = !!state.evos.evo_frost_domain;
      if (state.frostAcc >= (isEvoFrost ? 1.05 : Math.max(1.25, 2.2 - frostLv * 0.22)) && state.enemies.length > 0) {
        state.frostAcc = 0;
        var fTarget = state.enemies[Math.floor(state.rng() * state.enemies.length)];
        if (fTarget && fTarget.hp > 0) {
          var fRad = isEvoFrost ? 96 : (58 + frostLv * 8);
          if (state.frostZones.length >= MAX_FROST) state.frostZones.shift();
          state.frostZones.push({ x: fTarget.x, y: fTarget.y, r: fRad, life: 0.72, maxLife: 0.72, evo: isEvoFrost });
          SFX.playFrostShatter();
          var fDmg = (isEvoFrost ? 58 : 30) + frostLv * 10;
          for (var fe2 = 0; fe2 < state.enemies.length; fe2++) {
            var fen = state.enemies[fe2]; if (fen.hp <= 0) continue;
            var fdx = fen.x - fTarget.x; var fdy = fen.y - fTarget.y;
            if (fdx * fdx + fdy * fdy <= (fRad + fen.r) * (fRad + fen.r)) {
              fen.chillTimer = isEvoFrost ? 3.2 : 2.2;
              damageEnemy(fen, fDmg, 0, 0, false, 'frost_rain');
            }
          }
        }
      }
    }

    var gourdLv = state.relics.jade_gourd || 0;
    if (gourdLv > 0) {
      state.gourdAcc += dt;
      if (state.gourdAcc >= 4.5) {
        state.gourdAcc = 0;
        var heal = 4 + gourdLv * 3;
        if (p.hp < p.maxHp) { p.hp = Math.min(p.maxHp, p.hp + heal); spawnFloat(p.x, p.y - 34, '+' + heal + (L.healUnit || ' HP'), '#4ade80', false); }
      }
    }

    var bloodLv = state.relics.blood_blade || 0;
    if (bloodLv > 0) {
      state.bloodAcc += dt;
      var isEvoBlood = !!state.evos.evo_blood_asura;
      if (state.bloodAcc >= (isEvoBlood ? 0.85 : Math.max(0.95, 1.65 - bloodLv * 0.16)) && state.enemies.length > 0) {
        state.bloodAcc = 0;
        var bNear = null; var bBest = 9999999;
        for (var bni = 0; bni < state.enemies.length; bni++) {
          var bne = state.enemies[bni]; if (bne.hp <= 0) continue;
          var bd2 = (bne.x - p.x) * (bne.x - p.x) + (bne.y - p.y) * (bne.y - p.y);
          if (bd2 < bBest) { bBest = bd2; bNear = bne; }
        }
        var bAng = bNear ? Math.atan2(bNear.y - p.y, bNear.x - p.x) : p.facing;
        var bRad = isEvoBlood ? 118 : (84 + bloodLv * 10);
        pushSlash({ x: p.x, y: p.y, ang: bAng, r: bRad, full: isEvoBlood, life: 0.28, maxLife: 0.28 });
        SFX.playSwordSlash(true);
        var bDmg = (isEvoBlood ? 56 : 32) + bloodLv * 9;
        for (var bli = 0; bli < state.enemies.length; bli++) {
          var ble = state.enemies[bli]; if (ble.hp <= 0) continue;
          var bdx2 = ble.x - p.x; var bdy2 = ble.y - p.y;
          var distB = Math.sqrt(bdx2 * bdx2 + bdy2 * bdy2);
          if (distB <= bRad + ble.r) {
            if (!isEvoBlood) {
              var eAng = Math.atan2(bdy2, bdx2); var da = eAng - bAng;
              while (da > Math.PI) da -= Math.PI * 2; while (da < -Math.PI) da += Math.PI * 2;
              if (Math.abs(da) > 1.25) continue;
            }
            damageEnemy(ble, bDmg, (bdx2 / (distB || 1)) * 12, (bdy2 / (distB || 1)) * 12, false, 'blood_blade');
            state.bloodHitCounter += 1;
            if (state.bloodHitCounter >= 4) { state.bloodHitCounter = 0; p.hp = Math.min(p.maxHp, p.hp + (isEvoBlood ? 4 : 2)); }
          }
        }
      }
    }

    var bellLv = state.relics.soul_bell || 0;
    if (bellLv > 0) {
      state.bellAcc += dt;
      if (state.bellAcc >= Math.max(2.0, 3.6 - bellLv * 0.45)) {
        state.bellAcc = 0;
        var bellR = 115 + bellLv * 18;
        pushBolt({ x1: p.x, y1: p.y, x2: p.x, y2: p.y, ringR: bellR, color: '#facc15', life: 0.36 });
        SFX.playSoulBell();
        for (var bi2 = 0; bi2 < state.enemies.length; bi2++) {
          var ben2 = state.enemies[bi2]; if (ben2.hp <= 0) continue;
          var bdx3 = ben2.x - p.x; var bdy3 = ben2.y - p.y;
          var bd3 = Math.sqrt(bdx3 * bdx3 + bdy3 * bdy3) || 1;
          if (bd3 <= bellR + ben2.r) damageEnemy(ben2, 24 + bellLv * 12, (bdx3 / bd3) * 38, (bdy3 / bd3) * 38, false, 'soul_bell');
        }
      }
    }

    // Update Projectiles & Waves
    for (var pi = state.proj.length - 1; pi >= 0; pi--) {
      var pr = state.proj[pi];
      var steerTarget = null; var sBest = 165 * 165;
      for (var stI = 0; stI < state.enemies.length; stI++) {
        var se = state.enemies[stI]; if (se.hp <= 0 || pr.hitMap[se.id]) continue;
        var sd2 = (se.x - pr.x) * (se.x - pr.x) + (se.y - pr.y) * (se.y - pr.y);
        if (sd2 < sBest) { sBest = sd2; steerTarget = se; }
      }
      if (steerTarget && !pr.feverBlade) {
        var curAng = Math.atan2(pr.vy, pr.vx);
        var wantAng = Math.atan2(steerTarget.y - pr.y, steerTarget.x - pr.x);
        var diffA = wantAng - curAng;
        while (diffA > Math.PI) diffA -= Math.PI * 2; while (diffA < -Math.PI) diffA += Math.PI * 2;
        var nextAng = curAng + Math.max(-3.2 * dt, Math.min(3.2 * dt, diffA));
        pr.vx = Math.cos(nextAng) * 355; pr.vy = Math.sin(nextAng) * 355;
      }
      pr.x += pr.vx * dt; pr.y += pr.vy * dt; pr.life -= dt;
      if (pr.life <= 0) { state.proj.splice(pi, 1); continue; }
      for (var ej = 0; ej < state.enemies.length; ej++) {
        var e2 = state.enemies[ej]; if (e2.hp <= 0 || pr.hitMap[e2.id]) continue;
        var pdx = e2.x - pr.x; var pdy = e2.y - pr.y;
        if (pdx * pdx + pdy * pdy <= (e2.r + 12) * (e2.r + 12)) {
          pr.hitMap[e2.id] = true;
          damageEnemy(e2, pr.dmg, pr.vx * 0.03, pr.vy * 0.03, false, pr.reflected ? 'parry_wave' : (pr.feverBlade ? 'fever_blades' : 'flame_talisman'));
          if (e2.boss && pr.poiseDmg) chipBossPoise(e2, pr.poiseDmg);
          if (!pr.feverBlade) {
            var splR = pr.evo ? 52 : 34;
            for (var spI = 0; spI < state.enemies.length; spI++) {
              var spe = state.enemies[spI]; if (spe.hp <= 0 || spe.id === e2.id) continue;
              var sdx = spe.x - e2.x; var sdy = spe.y - e2.y;
              if (sdx * sdx + sdy * sdy <= splR * splR) damageEnemy(spe, Math.round(pr.dmg * 0.48), 0, 0, false, 'flame_talisman');
            }
          }
          pr.pierce -= 1;
          if (pr.pierce <= 0) { state.proj.splice(pi, 1); break; }
        }
      }
    }

    for (var wi2 = state.waves.length - 1; wi2 >= 0; wi2--) {
      var wv = state.waves[wi2]; wv.x += wv.vx * dt; wv.y += wv.vy * dt; wv.life -= dt;
      if (wv.life <= 0) { state.waves.splice(wi2, 1); continue; }
      for (var we2 = 0; we2 < state.enemies.length; we2++) {
        var wen = state.enemies[we2]; if (wen.hp <= 0 || wv.hitMap[wen.id]) continue;
        var wdx = wen.x - wv.x; var wdy = wen.y - wv.y;
        if (wdx * wdx + wdy * wdy <= (wv.r + wen.r) * (wv.r + wen.r)) {
          wv.hitMap[wen.id] = true;
          damageEnemy(wen, wv.dmg, wv.vx * 0.06, wv.vy * 0.06, false, 'parry_wave');
          if (wen.boss && wv.poiseDmg) chipBossPoise(wen, wv.poiseDmg);
        }
      }
    }

    // Telegraphs
    for (var tg = state.telegraphs.length - 1; tg >= 0; tg--) {
      var ao = state.telegraphs[tg]; ao.t += dt;
      if (!ao.cueFired && (ao.t / ao.dur) >= 0.36) {
        ao.cueFired = true;
        SFX.playParryCue();
      }
      if (ao.t >= ao.dur) {
        pushBolt({ x1: ao.x, y1: ao.y - 240, x2: ao.x, y2: ao.y, ringR: ao.r, color: ao.color || '#fb7185', life: 0.28 });
        SFX.playThunder();
        var adx = p.x - ao.x; var ady = p.y - ao.y;
        if (adx * adx + ady * ady <= ao.r * ao.r) hurtPlayer(ao.dmg);
        if (ao.leaveSnare) pushSnare({ x: ao.x, y: ao.y, r: ao.r, life: 3.6, maxLife: 3.6 });
        state.telegraphs.splice(tg, 1);
      }
    }

    // Enemy Projectiles
    for (var epi = state.enemyProj.length - 1; epi >= 0; epi--) {
      var epr = state.enemyProj[epi]; epr.x += epr.vx * dt; epr.y += epr.vy * dt; epr.life -= dt;
      if (epr.life <= 0) { state.enemyProj.splice(epi, 1); continue; }
      var ex2 = p.x - epr.x; var ey2 = p.y - epr.y;
      var hitR2 = epr.kind === 'frost_crescent' ? 24 : 18;
      if (ex2 * ex2 + ey2 * ey2 <= hitR2 * hitR2) {
        if (epr.kind === 'frost_crescent') p.chillTimer = Math.max(p.chillTimer, 1.1);
        hurtPlayer(epr.dmg); state.enemyProj.splice(epi, 1);
      }
    }

    // Update Enemies + 5 COMPLETE BOSS AI PATTERNS + BOSS/PLAYER STANDOFF!
    for (var ek = state.enemies.length - 1; ek >= 0; ek--) {
      var em = state.enemies[ek];
      if (em.hp <= 0) { state.enemies.splice(ek, 1); continue; }
      em.hitFlash = Math.max(0, em.hitFlash - dt); em.hitFlashCd = Math.max(0, em.hitFlashCd - dt);
      em.swordHitCd = Math.max(0, em.swordHitCd - dt); em.chainCd = Math.max(0, em.chainCd - dt);
      em.chillTimer = Math.max(0, em.chillTimer - dt); em.windup = Math.max(0, em.windup - dt);

      var dxp = p.x - em.x; var dyp = p.y - em.y;
      var distp = Math.sqrt(dxp * dxp + dyp * dyp) || 1;
      var chillMult = em.chillTimer > 0 ? (state.evos.evo_frost_domain ? 0.42 : 0.62) : 1.0;

      if (em.boss && em.staggerTimer > 0) {
        em.staggerTimer -= dt;
        if (em.staggerTimer <= 0) {
          em.staggerTimer = 0;
          em.poise = em.maxPoise || 100;
        }
      } else if (em.lungeTimer > 0) {
        em.lungeTimer -= dt;
        em.x += em.lungeDx * 310 * dt; em.y += em.lungeDy * 310 * dt;
      } else {
        var moveSpd = em.spd * chillMult;
        if (em.boss) {
          if (em.hp < em.maxHp * 0.5) moveSpd *= 1.16;
          if (state.enraged || state.abyssFloorEnraged) moveSpd *= 1.28;
          // Ranged/Caster Bosses hover at tactical standoff (130-165px) instead of face-hugging!
          var isRangedBoss = (em.bossPattern === 'bamboo_spears' || em.bossPattern === 'frost_waves' || em.bossPattern === 'dragon_storm');
          var desiredDist = isRangedBoss ? 140 : 88;
          if (distp > desiredDist + 8) {
            em.x += (dxp / distp) * moveSpd * dt; em.y += (dyp / distp) * moveSpd * dt;
          } else if (distp < desiredDist - 12) {
            em.x -= (dxp / distp) * moveSpd * 0.55 * dt; em.y -= (dyp / distp) * moveSpd * 0.55 * dt;
          } else {
            // Smooth tactical strafing orbit!
            em.x += (-dyp / distp) * moveSpd * 0.65 * dt; em.y += (dxp / distp) * moveSpd * 0.65 * dt;
          }
        } else {
          em.x += (dxp / distp) * moveSpd * dt; em.y += (dyp / distp) * moveSpd * dt;
        }
      }

      // Clamp Boss inside illustrated courtyard AND strictly below top Boss HUD bar (including XHS capsule/notch inset) so Boss face is NEVER occluded!
      if (em.boss) {
        if (em.x < -215) em.x = -215; if (em.x > 215) em.x = 215;
        var topInsetB = (global.YumoBridge && global.YumoBridge.getSafeInsets) ? (global.YumoBridge.getSafeInsets().top || 0) : 0;
        var bossMinScreenY = Math.min(state.h * 0.40, topInsetB + 220);
        var bossMinY = Math.max(-385, state.camY - state.h * 0.5 + bossMinScreenY);
        if (em.y < bossMinY) em.y = bossMinY;
        if (em.y > 390) em.y = 390;
      }

      if (em.ranged) {
        em.atkCd -= dt;
        if (em.atkCd <= 0 && distp < 290 && state.enemyProj.length < MAX_ENEMY_PROJ) {
          em.atkCd = 2.6;
          state.enemyProj.push({ x: em.x, y: em.y, vx: (dxp / distp) * 165, vy: (dyp / distp) * 165, dmg: em.dmg, color: '#e879f9', kind: 'talisman_orb', life: 2.2 });
        }
      }

      if (em.boss && em.staggerTimer <= 0) {
        em.atkCd -= dt;
        if (em.atkCd <= 0.45 && em.atkCd > 0) em.windup = 0.45;
        var phase2 = em.hp < em.maxHp * 0.5;
        if (em.atkCd <= 0) {
          em.bossCycle += 1;
          var bAng = Math.atan2(dyp, dxp);
          if (em.bossPattern === 'wolf_lunge') {
            em.atkCd = phase2 ? 2.2 : 2.8;
            em.lungeTimer = 0.40; em.lungeDx = dxp / distp; em.lungeDy = dyp / distp;
            // Realm 1 Boss ALSO hurls 3 parryable Crimson Wolf-Claw waves so players reflect projectiles in the first 60s!
            for (var wc = -1; wc <= 1; wc++) {
              if (state.enemyProj.length < MAX_ENEMY_PROJ) {
                var wca = bAng + wc * 0.26;
                state.enemyProj.push({ x: em.x, y: em.y, vx: Math.cos(wca) * 195, vy: Math.sin(wca) * 195, dmg: Math.round(em.dmg * 0.72), color: '#fb7185', kind: 'wolf_claw', life: 2.3 });
              }
            }
            pushTelegraph({ x: p.x, y: p.y, r: 66, t: 0, dur: 1.05, dmg: em.dmg, color: '#fb7185' });
          } else if (em.bossPattern === 'bamboo_spears') {
            em.atkCd = phase2 ? 2.4 : 3.0;
            // REAL Phantom Blink Teleport every 2nd cycle!
            if (em.bossCycle % 2 === 0) {
              for (var bk = 0; bk < 8; bk++) {
                var ba2 = (bk / 8) * Math.PI * 2;
                spawnParticle(em.x, em.y, Math.cos(ba2) * 110, Math.sin(ba2) * 110, '#34d399', 3.4, 0.38);
              }
              var blinkAng = bAng + Math.PI + (state.rng() - 0.5) * 1.1;
              em.x = Math.max(-200, Math.min(200, p.x + Math.cos(blinkAng) * 175));
              em.y = Math.max(-360, Math.min(360, p.y + Math.sin(blinkAng) * 175));
              pushBolt({ x1: em.x, y1: em.y, x2: em.x, y2: em.y, ringR: 72, color: '#2dd4bf', life: 0.30 });
            }
            var nSp = phase2 ? 10 : 8;
            for (var sp = 0; sp < nSp; sp++) {
              if (state.enemyProj.length < MAX_ENEMY_PROJ) {
                var sa2 = bAng + (sp / nSp) * Math.PI * 2;
                state.enemyProj.push({ x: em.x, y: em.y, vx: Math.cos(sa2) * 178, vy: Math.sin(sa2) * 178, dmg: Math.round(em.dmg * 0.72), color: '#34d399', kind: 'bamboo_spear', life: 2.4 });
              }
            }
            pushTelegraph({ x: p.x, y: p.y, r: 58, t: 0, dur: 1.05, dmg: em.dmg, color: '#2dd4bf' });
          } else if (em.bossPattern === 'flame_meteors') {
            em.atkCd = phase2 ? 2.3 : 2.9;
            for (var mt = 0; mt < (phase2 ? 3 : 2); mt++) {
              pushTelegraph({ x: p.x + (state.rng() - 0.5) * 110, y: p.y + (state.rng() - 0.5) * 110, r: 68, t: 0, dur: 1.05 + mt * 0.15, dmg: em.dmg, color: '#fb923c' });
            }
            // REAL Expanding Caldera Flame Nova (8-way molten fireballs + shockwave)!
            pushBolt({ x1: em.x, y1: em.y, x2: em.x, y2: em.y, ringR: 150, color: '#fb923c', life: 0.36 });
            var novaCnt = phase2 ? 10 : 8;
            for (var fn = 0; fn < novaCnt; fn++) {
              if (state.enemyProj.length < MAX_ENEMY_PROJ) {
                var fna = bAng + (fn / novaCnt) * Math.PI * 2;
                state.enemyProj.push({ x: em.x, y: em.y, vx: Math.cos(fna) * 165, vy: Math.sin(fna) * 165, dmg: Math.round(em.dmg * 0.70), color: '#fb923c', kind: 'flame_nova', life: 2.3 });
              }
            }
          } else if (em.bossPattern === 'frost_waves') {
            em.atkCd = phase2 ? 2.2 : 2.8;
            for (var fw = -1; fw <= 1; fw++) {
              if (state.enemyProj.length < MAX_ENEMY_PROJ) {
                state.enemyProj.push({ x: em.x, y: em.y, vx: Math.cos(bAng + fw * 0.28) * 205, vy: Math.sin(bAng + fw * 0.28) * 205, dmg: Math.round(em.dmg * 0.8), color: '#38bdf8', kind: 'frost_crescent', life: 2.4 });
              }
            }
            // REAL Glacial Snare Zone left behind after frost ring!
            pushTelegraph({ x: p.x, y: p.y, r: 72, t: 0, dur: 1.0, dmg: em.dmg, color: '#7dd3fc', leaveSnare: true });
          } else {
            em.atkCd = phase2 ? 2.15 : 2.8;
            pushTelegraph({ x: p.x + (state.rng() - 0.5) * 38, y: p.y + (state.rng() - 0.5) * 38, r: 70, t: 0, dur: 1.05, dmg: em.dmg, color: '#c084fc' });
            var spreadN = phase2 ? 2 : 1;
            for (var fb = -spreadN; fb <= spreadN; fb++) {
              if (state.enemyProj.length < MAX_ENEMY_PROJ) {
                state.enemyProj.push({ x: em.x, y: em.y, vx: Math.cos(bAng + fb * 0.28) * 188, vy: Math.sin(bAng + fb * 0.28) * 188, dmg: Math.round(em.dmg * 0.72), color: '#e879f9', kind: 'dragon_orb', life: 2.5 });
              }
            }
          }
        }
      }

      // Physical Enemy/Boss-vs-Player Standoff & Chest Separation (ZERO wolves clipping over chests!)
      var minPlayerSep = em.boss ? (em.r + 36) : (em.r + 16);
      if (distp < minPlayerSep) {
        if (distp <= em.r + 16) hurtPlayer(em.dmg);
        var pushOut = (minPlayerSep - distp);
        em.x -= (dxp / distp) * pushOut;
        em.y -= (dyp / distp) * pushOut;
      }
      for (var csi = 0; csi < state.chests.length; csi++) {
        var chS = state.chests[csi];
        var csx = em.x - chS.x; var csy = em.y - chS.y;
        var csMin = em.r + 38;
        var csD2 = csx * csx + csy * csy;
        if (csD2 < csMin * csMin) {
          var csD = Math.sqrt(csD2) || 1;
          em.x = chS.x + (csx / csD) * csMin;
          em.y = chS.y + (csy / csD) * csMin;
        }
      }
    }

    // Soft-body Enemy-vs-Enemy Separation
    var enLen = state.enemies.length;
    for (var sA = 0; sA < enLen; sA++) {
      var eA = state.enemies[sA]; if (eA.hp <= 0) continue;
      for (var sB = sA + 1; sB < enLen; sB++) {
        var eB = state.enemies[sB]; if (eB.hp <= 0) continue;
        var sdx = eB.x - eA.x; var sdy = eB.y - eA.y;
        var minD = (eA.r + eB.r) * 1.15;
        var d2 = sdx * sdx + sdy * sdy;
        if (d2 > 0.01 && d2 < minD * minD) {
          var d = Math.sqrt(d2); var push = (minD - d) * 0.48;
          var nx = sdx / d; var ny = sdy / d;
          if (eA.boss && !eB.boss) { eB.x += nx * push * 1.8; eB.y += ny * push * 1.8; }
          else if (eB.boss && !eA.boss) { eA.x -= nx * push * 1.8; eA.y -= ny * push * 1.8; }
          else { eA.x -= nx * push; eA.y -= ny * push; eB.x += nx * push; eB.y += ny * push; }
        }
      }
    }

    // Update Gems & XP
    var magR = getMagnetRadius();
    var smXp = state.sectBonuses.xpPct;
    for (var gi = state.gems.length - 1; gi >= 0; gi--) {
      var gm = state.gems[gi];
      var gx = p.x - gm.x; var gy = p.y - gm.y;
      var gd = Math.sqrt(gx * gx + gy * gy) || 1;
      if (gd < magR || gm.magnetPull) { gm.x += (gx / gd) * (gm.magnetPull ? 560 : 390) * dt; gm.y += (gy / gd) * (gm.magnetPull ? 560 : 390) * dt; }
      if (gd < 24) {
        p.xp += Math.round(gm.val * (1 + meta.xp * 0.14 + smXp / 100));
        SFX.playGemPickup(); state.gems.splice(gi, 1);
        while (p.xp >= p.xpNext) { p.xp -= p.xpNext; p.lv += 1; p.xpNext = nextXpRequirement(p.lv); state.pendingLevelUps += 1; }
      }
    }

    // Decay VFX
    for (var v1 = state.particles.length - 1; v1 >= 0; v1--) {
      var pt = state.particles[v1]; pt.x += pt.vx * dt; pt.y += pt.vy * dt; pt.life -= dt;
      if (pt.life <= 0) state.particles.splice(v1, 1);
    }
    for (var v2 = state.bolts.length - 1; v2 >= 0; v2--) { state.bolts[v2].life -= dt; if (state.bolts[v2].life <= 0) state.bolts.splice(v2, 1); }
    for (var v3 = state.floats.length - 1; v3 >= 0; v3--) { state.floats[v3].y -= 36 * dt; state.floats[v3].life -= dt; if (state.floats[v3].life <= 0) state.floats.splice(v3, 1); }
    for (var v4 = state.afterimages.length - 1; v4 >= 0; v4--) { state.afterimages[v4].life -= dt; if (state.afterimages[v4].life <= 0) state.afterimages.splice(v4, 1); }
    for (var v5 = state.frostZones.length - 1; v5 >= 0; v5--) { state.frostZones[v5].life -= dt; if (state.frostZones[v5].life <= 0) state.frostZones.splice(v5, 1); }
    for (var v6 = state.slashArcs.length - 1; v6 >= 0; v6--) { state.slashArcs[v6].life -= dt; if (state.slashArcs[v6].life <= 0) state.slashArcs.splice(v6, 1); }
    for (var v7 = state.inkSlashes.length - 1; v7 >= 0; v7--) { state.inkSlashes[v7].life -= dt; if (state.inkSlashes[v7].life <= 0) state.inkSlashes.splice(v7, 1); }

    if (p.hp <= 0 && !state.bossDefeated) { p.hp = 0; syncHud(); finishRun(false); return; }

    for (var ci = state.chests.length - 1; ci >= 0; ci--) {
      var chObj = state.chests[ci];
      var cdx = p.x - chObj.x; var cdy = p.y - chObj.y;
      if (cdx * cdx + cdy * cdy <= 40 * 40) { state.chests.splice(ci, 1); openChestJackpot(); return; }
    }

    if (state.pendingLevelUps > 0 && !state.bossDefeated && state.winDelay < 0) {
      state.pendingLevelUps -= 1; openLevelUp(); return;
    }

    state.hudAcc += dt;
    if (state.hudAcc >= 0.08) { state.hudAcc = 0; syncHud(); }
  }

  // ==================== 100% ILLUSTRATED ZERO-ALLOC RENDERER ====================
  function draw() {
    var w = state.w; var h = state.h; var p = state.player;
    var sx = state.shake > 0 ? (Math.random() - 0.5) * 9 : 0;
    var sy = state.shake > 0 ? (Math.random() - 0.5) * 9 : 0;
    var realm = state.activeRealm || D.REALMS[0];
    var biomeIdx = realm.endless ? ((state.abyssFloor - 1) % 5) : realm.idx;
    var bgKey = realmBgKey(biomeIdx);

    ctx.fillStyle = '#060f14';
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    ctx.translate(w * 0.5 - state.camX + sx, h * 0.5 - state.camY + sy);

    var minX = state.camX - w * 0.65; var maxX = state.camX + w * 0.65;
    var minY = state.camY - h * 0.65; var maxY = state.camY + h * 0.65;

    // 1. Aspect-Locked Cover-Crop Courtyard Background (ZERO non-uniform oval stretching in landscape!)
    var drawBgW = Math.max(580, w + 90);
    var drawBgH = Math.max(1020, h + 140);
    if (imgReady(bgKey)) {
      var bgImg = IMG[bgKey];
      var bgScale = Math.max(drawBgW / bgImg.naturalWidth, drawBgH / bgImg.naturalHeight);
      var rw = bgImg.naturalWidth * bgScale;
      var rh = bgImg.naturalHeight * bgScale;
      ctx.drawImage(bgImg, -rw * 0.5, -rh * 0.5, rw, rh);
      ctx.fillStyle = (state.bossRef && state.bossRef.hp > 0) ? (realm.bossTint || 'rgba(34,8,18,0.34)') : (realm.tint || 'rgba(6,18,24,0.18)');
      ctx.fillRect(-rw * 0.5, -rh * 0.5, rw, rh);
    }

    // Subtle Antique-Gold Courtyard Corner Markers (replaces intrusive full green rectangle!)
    ctx.strokeStyle = 'rgba(253, 224, 71, 0.32)';
    ctx.lineWidth = 2;
    var bx1 = -236, bx2 = 236, by1 = -424, by2 = 424, bkL = 22;
    ctx.beginPath();
    ctx.moveTo(bx1, by1 + bkL); ctx.lineTo(bx1, by1); ctx.lineTo(bx1 + bkL, by1);
    ctx.moveTo(bx2 - bkL, by1); ctx.lineTo(bx2, by1); ctx.lineTo(bx2, by1 + bkL);
    ctx.moveTo(bx1, by2 - bkL); ctx.lineTo(bx1, by2); ctx.lineTo(bx1 + bkL, by2);
    ctx.moveTo(bx2 - bkL, by2); ctx.lineTo(bx2, by2); ctx.lineTo(bx2, by2 - bkL);
    ctx.stroke();

    // 2. Boss 4 Glacial Snare Zones
    for (var sni = 0; sni < state.snareZones.length; sni++) {
      var sn = state.snareZones[sni];
      ctx.save();
      ctx.globalAlpha = Math.min(0.65, sn.life / sn.maxLife + 0.15);
      ctx.fillStyle = 'rgba(56, 189, 248, 0.22)';
      ctx.beginPath(); ctx.arc(sn.x, sn.y, sn.r, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#7dd3fc'; ctx.lineWidth = 2.2;
      ctx.setLineDash(DASH_6_4); ctx.stroke(); ctx.setLineDash(DASH_EMPTY);
      ctx.restore();
    }

    // 3. Frost Sword Rain / Eternal Blizzard Zones (6-petal Crystalline Mandala + Translucent Frost Needles)
    for (var fz = 0; fz < state.frostZones.length; fz++) {
      var z = state.frostZones[fz];
      var zProg = 1 - (z.life / z.maxLife);
      var zAlpha = Math.max(0, z.life / z.maxLife);
      ctx.save();
      ctx.globalAlpha = zAlpha * 0.72;
      ctx.fillStyle = z.evo ? 'rgba(56, 189, 248, 0.22)' : 'rgba(125, 211, 252, 0.16)';
      ctx.beginPath(); ctx.arc(z.x, z.y, z.r, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#bae6fd'; ctx.lineWidth = 1.8; ctx.stroke();
      ctx.translate(z.x, z.y);
      ctx.rotate(state.elapsed * 0.9 + fz);
      ctx.strokeStyle = 'rgba(224, 242, 254, 0.65)'; ctx.lineWidth = 1.4;
      for (var fp2 = 0; fp2 < 6; fp2++) {
        var pa = (fp2 / 6) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(pa) * z.r * 0.22, Math.sin(pa) * z.r * 0.22);
        ctx.lineTo(Math.cos(pa) * z.r * 0.84, Math.sin(pa) * z.r * 0.84);
        ctx.stroke();
      }
      ctx.restore();
      ctx.save();
      ctx.globalAlpha = zAlpha * 0.85;
      var needleCnt = z.evo ? 5 : 3;
      ctx.strokeStyle = '#e0f2fe'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
      for (var fs = 0; fs < needleCnt; fs++) {
        var fAng = (fs / needleCnt) * Math.PI * 2 + 0.5;
        var fx = z.x + Math.cos(fAng) * z.r * 0.46;
        var fy = z.y + Math.sin(fAng) * z.r * 0.36 - (1 - zProg) * 52;
        ctx.beginPath(); ctx.moveTo(fx, fy - 14); ctx.lineTo(fx, fy + 10); ctx.stroke();
      }
      ctx.restore();
    }

    // 4. Hand-Painted Dynamic Field Shrine (sprite-stele.webp / sprite-altar.webp) & Boss Telegraphs
    if (state.shrine) {
      var shd = state.shrine;
      var isStele = shd.kind === 'sword_stele';
      var shCol = isStele ? '#34d399' : '#fb7185';
      var shFill = isStele ? 'rgba(16, 185, 129, 0.14)' : 'rgba(225, 29, 72, 0.16)';
      var shPct = Math.min(1, shd.prog / shd.need);
      ctx.save();
      ctx.fillStyle = shFill;
      ctx.beginPath(); ctx.arc(shd.x, shd.y, shd.r, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = shCol; ctx.lineWidth = 2.0;
      ctx.setLineDash(DASH_6_4);
      ctx.beginPath(); ctx.arc(shd.x, shd.y, shd.r, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash(DASH_EMPTY);
      if (shPct > 0.01) {
        ctx.strokeStyle = '#fde047'; ctx.lineWidth = 4.2;
        ctx.beginPath(); ctx.arc(shd.x, shd.y, shd.r - 4, -Math.PI * 0.5, -Math.PI * 0.5 + shPct * Math.PI * 2); ctx.stroke();
      }
      ctx.fillStyle = 'rgba(0,0,0,0.45)';
      ctx.beginPath(); ctx.ellipse(shd.x, shd.y + 24, 34, 14, 0, 0, Math.PI * 2); ctx.fill();
      var shKey = isStele ? 'stele' : 'altar';
      if (imgReady(shKey)) {
        var shBob = Math.sin(state.elapsed * 3.2) * 2.2;
        ctx.drawImage(IMG[shKey], shd.x - 42, shd.y - 50 + shBob, 84, 84);
      }
      ctx.restore();
    }

    // 4B. Hand-Painted Destructible Spirit Jars (sprite-jar.webp)
    for (var jdi = 0; jdi < state.jars.length; jdi++) {
      var jdo = state.jars[jdi];
      ctx.fillStyle = 'rgba(0,0,0,0.42)';
      ctx.beginPath(); ctx.ellipse(jdo.x, jdo.y + 18, 18, 8, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.45)'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.ellipse(jdo.x, jdo.y + 16, 22, 10, 0, 0, Math.PI * 2); ctx.stroke();
      if (imgReady('jar')) ctx.drawImage(IMG.jar, jdo.x - 24, jdo.y - 26, 48, 48);
    }

    for (var ti = 0; ti < state.telegraphs.length; ti++) {
      var tg = state.telegraphs[ti];
      var prog = Math.min(1, tg.t / tg.dur);
      ctx.save();
      ctx.globalAlpha = 0.14 + prog * 0.25;
      ctx.fillStyle = '#e11d48';
      ctx.beginPath(); ctx.arc(tg.x, tg.y, tg.r, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 0.92;
      ctx.strokeStyle = prog >= 0.36 ? '#fde047' : (tg.color || '#fb7185');
      ctx.lineWidth = prog >= 0.36 ? 2.6 : 1.8;
      ctx.beginPath(); ctx.arc(tg.x, tg.y, tg.r * prog, 0, Math.PI * 2); ctx.stroke();
      if (prog >= 0.36) {
        var gl = 10 + Math.sin(state.elapsed * 28) * 3;
        ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(tg.x - gl, tg.y); ctx.lineTo(tg.x + gl, tg.y);
        ctx.moveTo(tg.x, tg.y - gl); ctx.lineTo(tg.x, tg.y + gl);
        ctx.stroke();
      }
      ctx.restore();
    }

    // 5. Spirit XP Gems
    for (var gi = 0; gi < state.gems.length; gi++) {
      var gm = state.gems[gi];
      if (gm.x < minX || gm.x > maxX || gm.y < minY || gm.y > maxY) continue;
      ctx.fillStyle = gm.big ? '#fde047' : '#34d399';
      ctx.beginPath();
      ctx.moveTo(gm.x, gm.y - (gm.big ? 7 : 5));
      ctx.lineTo(gm.x + (gm.big ? 5.5 : 4), gm.y);
      ctx.lineTo(gm.x, gm.y + (gm.big ? 7 : 5));
      ctx.lineTo(gm.x - (gm.big ? 5.5 : 4), gm.y);
      ctx.closePath(); ctx.fill();
    }

    // 6. Illustrated Golden Sword Casket Chests
    for (var chi = 0; chi < state.chests.length; chi++) {
      var chd = state.chests[chi];
      var cbob = Math.sin(state.elapsed * 5.5) * 4;
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.82)'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(chd.x, chd.y + cbob, 28 + Math.sin(state.elapsed * 7) * 4, 0, Math.PI * 2); ctx.stroke();
      if (imgReady('casket')) ctx.drawImage(IMG.casket, chd.x - 30, chd.y + cbob - 30, 60, 60);
    }

    // 7. Bagua Shield Ring (Subtle translucent jade aura — zero harsh clutter!)
    if ((state.relics.bagua_shield || 0) > 0) {
      var bagR = (state.evos.evo_taiji_flash ? 108 : 76) + state.relics.bagua_shield * 10;
      ctx.strokeStyle = state.evos.evo_taiji_flash ? 'rgba(56, 189, 248, 0.36)' : 'rgba(56, 189, 248, 0.24)';
      ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(p.x, p.y, bagR, 0, Math.PI * 2); ctx.stroke();
    }

    // 8. Bloodthirst / Asura Slash Arcs
    for (var saI = 0; saI < state.slashArcs.length; saI++) {
      var sl = state.slashArcs[saI];
      ctx.save(); ctx.globalAlpha = Math.max(0, sl.life / sl.maxLife);
      ctx.strokeStyle = sl.full ? '#fde047' : '#fb7185'; ctx.lineWidth = sl.full ? 12 : 9; ctx.lineCap = 'round';
      ctx.beginPath();
      if (sl.full) ctx.arc(sl.x, sl.y, sl.r * 0.85, 0, Math.PI * 2);
      else ctx.arc(sl.x, sl.y, sl.r * 0.85, sl.ang - 1.15, sl.ang + 1.15);
      ctx.stroke();
      ctx.strokeStyle = '#fb7185'; ctx.lineWidth = 4;
      ctx.beginPath();
      if (sl.full) ctx.arc(sl.x, sl.y, sl.r * 0.62, 0, Math.PI * 2);
      else ctx.arc(sl.x, sl.y, sl.r * 0.78, sl.ang - 1.0, sl.ang + 1.0);
      ctx.stroke(); ctx.restore();
    }

    // 9. Illustrated Hero Dash Afterimages
    for (var ai = 0; ai < state.afterimages.length; ai++) {
      var af = state.afterimages[ai];
      if (imgReady('hero')) {
        ctx.save(); ctx.globalAlpha = Math.max(0, af.life * 1.15);
        ctx.translate(af.x, af.y); ctx.scale(af.sign || 1, 1);
        ctx.drawImage(IMG.hero, -42, -46, 84, 84); ctx.restore();
      }
    }

    // 10. REAL ILLUSTRATED DEMONS & 5 BOSSES (Zero-alloc drawListBuf Y-sort + Procedural Walk-Tilt & Windup Glow!)
    drawListBuf.length = 0;
    for (var di2 = 0; di2 < state.enemies.length; di2++) drawListBuf.push(state.enemies[di2]);
    drawListBuf.sort(cmpEnemyY);

    for (var ei = 0; ei < drawListBuf.length; ei++) {
      var en = drawListBuf[ei];
      if (!en.boss && (en.x < minX || en.x > maxX || en.y < minY || en.y > maxY)) continue;
      var bob = Math.sin(state.elapsed * 7.2 + en.id * 1.3) * 2.8;
      var tilt = Math.sin(state.elapsed * 7.2 + en.id * 1.3) * 0.055;
      var facePlayer = (p.x - en.x) >= 0 ? 1 : -1;

      if (en.boss) {
        var bossFade = state.winDelay >= 0 ? Math.max(0, state.winDelay / 0.68) : 1;
        var bKey = en.bossSprite || 'boss1';
        var bSz = bKey === 'boss5' ? 160 : 144;
        ctx.save();
        ctx.globalAlpha = bossFade;
        // Pre-baked Zero-Alloc Boss Back-Rim Halo!
        ctx.drawImage(HALO_BOSS, en.x - bSz * 0.62, en.y - bSz * 0.64, bSz * 1.24, bSz * 1.24);
        ctx.fillStyle = 'rgba(0,0,0,0.48)';
        ctx.beginPath(); ctx.ellipse(en.x, en.y + bSz * 0.34, bSz * 0.36, bSz * 0.16, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = en.windup > 0 ? '#fde047' : 'rgba(251, 113, 133, 0.78)';
        ctx.lineWidth = en.windup > 0 ? 4 : 3;
        ctx.beginPath(); ctx.ellipse(en.x, en.y + bSz * 0.30, bSz * 0.42 + Math.sin(state.elapsed * 6) * 4, bSz * 0.20, 0, 0, Math.PI * 2); ctx.stroke();

        ctx.translate(en.x + (en.staggerTimer > 0 ? Math.sin(state.elapsed * 38) * 3 : 0), en.y + bob);
        var bFlip = (bKey === 'boss1') ? ((p.x - en.x) <= 0 ? 1 : -1) : ((p.x - en.x) >= 0 ? 1 : -1);
        var bScale = en.staggerTimer > 0 ? 0.94 : (en.windup > 0 ? 1.05 : 1.0);
        ctx.rotate(en.staggerTimer > 0 ? -0.14 : (tilt * 0.55));
        ctx.scale(bFlip * bScale, bScale);
        if (imgReady(bKey)) ctx.drawImage(IMG[bKey], -bSz * 0.5, -bSz * 0.54, bSz, bSz);
        ctx.restore();

        if (en.staggerTimer > 0) {
          ctx.save();
          ctx.strokeStyle = '#fde047'; ctx.lineWidth = 3.0; ctx.setLineDash(DASH_8_5);
          ctx.beginPath(); ctx.arc(en.x, en.y + bob, en.r + 14 + Math.sin(state.elapsed * 14) * 3, 0, Math.PI * 2); ctx.stroke();
          ctx.setLineDash(DASH_EMPTY);
          ctx.restore();
        }

        if (en.hitFlash > 0) {
          ctx.save(); ctx.globalAlpha = 0.45 * bossFade; ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.arc(en.x, en.y + bob, en.r + 8, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
        }
      } else {
        var sz = en.drawSize || 56;
        ctx.fillStyle = 'rgba(0, 0, 0, 0.42)';
        ctx.beginPath(); ctx.ellipse(en.x, en.y + sz * 0.34, sz * 0.34, sz * 0.15, 0, 0, Math.PI * 2); ctx.fill();
        if (en.miniBoss || en.elite) {
          ctx.strokeStyle = en.miniBoss ? 'rgba(56, 189, 248, 0.8)' : 'rgba(250, 204, 21, 0.78)'; ctx.lineWidth = 2.4;
          ctx.beginPath(); ctx.ellipse(en.x, en.y + sz * 0.30, sz * 0.42, sz * 0.19, 0, 0, Math.PI * 2); ctx.stroke();
        }
        if (en.chillTimer > 0) {
          ctx.strokeStyle = 'rgba(125, 211, 252, 0.88)'; ctx.lineWidth = 2.2;
          ctx.beginPath(); ctx.arc(en.x, en.y + bob, en.r + 4, 0, Math.PI * 2); ctx.stroke();
        }
        if (en.altarMark) {
          ctx.strokeStyle = '#fb7185'; ctx.lineWidth = 2.4;
          ctx.beginPath(); ctx.ellipse(en.x, en.y + sz * 0.30, sz * 0.44, sz * 0.20, 0, 0, Math.PI * 2); ctx.stroke();
        }
        var sprKey = en.miniBoss || en.elite ? 'golem' : (en.type === 'wolf' ? 'wolf' : (en.ranged ? 'caster' : 'imp'));
        ctx.save();
        ctx.translate(en.x, en.y + bob);
        ctx.rotate(tilt);
        var hitSx = en.hitFlash > 0 ? 1.07 : 1.0;
        var hitSy = en.hitFlash > 0 ? 0.93 : 1.0;
        ctx.scale(facePlayer * hitSx, hitSy);
        if (imgReady(sprKey)) ctx.drawImage(IMG[sprKey], -sz * 0.5, -sz * 0.56, sz, sz);
        ctx.restore();

        if (en.hitFlash > 0) {
          ctx.save(); ctx.globalAlpha = 0.42; ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(en.x, en.y + bob, en.r * 0.95, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
        }
        if (en.hp < en.maxHp) {
          var bw = en.r * 1.9;
          ctx.fillStyle = 'rgba(0,0,0,0.7)'; ctx.fillRect(en.x - bw * 0.5, en.y - sz * 0.52 - 5, bw, 4);
          ctx.fillStyle = en.miniBoss ? '#38bdf8' : '#fb7185'; ctx.fillRect(en.x - bw * 0.5, en.y - sz * 0.52 - 5, bw * Math.max(0, en.hp / en.maxHp), 4);
        }
      }
    }

    // 11. REAL ILLUSTRATED HERO CULTIVATOR + Pre-Baked Halo + Walk-Tilt!
    var sect = D.SECTS[state.sectIdx] || D.SECTS[0];
    var hBob = Math.sin(state.elapsed * (p.moving ? 9.5 : 5.2)) * (p.moving ? 3.2 : 2.2);
    var hTilt = p.moving ? Math.sin(state.elapsed * 9.5) * 0.06 : 0;
    ctx.drawImage(HALO_HERO, p.x - 56, p.y - 56, 112, 112);
    ctx.fillStyle = 'rgba(0,0,0,0.48)';
    ctx.beginPath(); ctx.ellipse(p.x, p.y + 30, 28, 12, 0, 0, Math.PI * 2); ctx.fill();

    if (state.feverActive > 0) {
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.42)'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(p.x, p.y + 6, 42 + Math.sin(state.elapsed * 14) * 3, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.strokeStyle = p.chillTimer > 0 ? '#7dd3fc' : (p.parryBuff > 0 ? '#fde047' : sect.color);
    ctx.lineWidth = p.parryBuff > 0 ? 3.2 : 2.0;
    ctx.beginPath(); ctx.ellipse(p.x, p.y + 28, 30, 14, 0, 0, Math.PI * 2); ctx.stroke();

    ctx.save();
    if (p.invuln > 0 && state.phase === 'playing' && Math.floor(state.elapsed * 20) % 2 === 0) ctx.globalAlpha = 0.55;
    ctx.translate(p.x, p.y + hBob);
    ctx.rotate(hTilt);
    ctx.scale(p.faceSign || 1, 1);
    if (imgReady('hero')) ctx.drawImage(IMG.hero, -46, -50, 92, 92);
    ctx.restore();

    // 12. REAL ILLUSTRATED ORBITING SPIRIT SWORDS (`sprite-sword.webp`)
    var swLv = state.phase === 'start' ? 3 : (state.relics.lotus_sword || 0);
    if (swLv > 0) {
      var evoSw = state.phase !== 'start' && !!state.evos.evo_thunder_blades;
      var cnt = state.phase === 'start' ? 4 : (1 + swLv + (evoSw ? 2 : 0) + (state.gearTotals.wepRar >= 3 ? 1 : 0) + (state.hasSupporterAura ? 1 : 0));
      var orR = state.phase === 'start' ? 92 : (evoSw ? 100 : (76 + swLv * 6));
      for (var s = 0; s < cnt; s++) {
        var ang = p.orbitAngle + (s / cnt) * Math.PI * 2;
        var swx = p.x + Math.cos(ang) * orR; var swy = p.y + Math.sin(ang) * orR;
        ctx.strokeStyle = evoSw ? 'rgba(232, 121, 249, 0.52)' : 'rgba(52, 211, 153, 0.42)';
        ctx.lineWidth = evoSw ? 7 : 5;
        ctx.beginPath(); ctx.arc(p.x, p.y, orR, ang - 0.65, ang); ctx.stroke();
        ctx.save(); ctx.translate(swx, swy); ctx.rotate(ang + Math.PI);
        if (imgReady('sword')) ctx.drawImage(IMG.sword, -13, -30, 26, 60);
        ctx.restore();
      }
    }

    // 12B. Hovering Golden Myriad Blades (Clean open crescent fan behind hero — zero flat yellow discs!)
    if (state.hoverBlades.length > 0 && imgReady('sword')) {
      for (var hbd = 0; hbd < state.hoverBlades.length; hbd++) {
        var hbo = state.hoverBlades[hbd];
        ctx.save();
        ctx.translate(p.x + hbo.ox, p.y + hbo.oy);
        ctx.rotate(hbo.ang + Math.PI * 0.5);
        ctx.drawImage(IMG.sword, -10, -26, 20, 52);
        ctx.restore();
      }
    }

    // 13. STYLIZED ELEMENTAL PROJECTILES (Ink-Wash Spirit Fire Wisps, Bamboo Spears, Frost Crescents, Dragon Orbs!)
    for (var fp = 0; fp < state.proj.length; fp++) {
      var fpr = state.proj[fp];
      var fAng2 = Math.atan2(fpr.vy, fpr.vx);
      ctx.save(); ctx.translate(fpr.x, fpr.y);
      if (fpr.feverBlade && imgReady('sword')) {
        ctx.rotate(fAng2 + Math.PI * 0.5);
        ctx.drawImage(IMG.sword, -10, -24, 20, 48);
      } else {
        // Painterly Vermilion Spirit-Fire Comet Wisp (replaces flat polygonal arrow!)
        ctx.rotate(fAng2);
        ctx.fillStyle = fpr.evo ? 'rgba(244, 63, 94, 0.28)' : 'rgba(249, 115, 22, 0.28)';
        ctx.beginPath(); ctx.ellipse(-6, 0, 18, 6.5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = fpr.evo ? 'rgba(251, 113, 133, 0.78)' : 'rgba(251, 146, 60, 0.82)';
        ctx.beginPath(); ctx.ellipse(1, 0, 10, 4.2, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fef08a';
        ctx.beginPath(); ctx.ellipse(4, 0, 5.2, 2.2, 0, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    for (var wvI = 0; wvI < state.waves.length; wvI++) {
      var wvd = state.waves[wvI];
      ctx.save(); ctx.translate(wvd.x, wvd.y); ctx.rotate(wvd.ang);
      ctx.globalAlpha = Math.max(0.2, wvd.life * 1.4);
      ctx.strokeStyle = '#fde047'; ctx.lineWidth = 10; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(-20, 0, wvd.r, -0.88, 0.88); ctx.stroke();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.arc(-18, 0, wvd.r, -0.8, 0.8); ctx.stroke();
      ctx.restore();
    }

    for (var ep = 0; ep < state.enemyProj.length; ep++) {
      var epo = state.enemyProj[ep];
      var epAng = Math.atan2(epo.vy, epo.vx);
      ctx.save(); ctx.translate(epo.x, epo.y); ctx.rotate(epAng);
      if (epo.kind === 'wolf_claw') {
        // Curved Crimson Wolf-Claw Crescent Arc!
        ctx.strokeStyle = '#fb7185'; ctx.lineWidth = 5; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.arc(-6, 0, 15, -0.9, 0.9); ctx.stroke();
        ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(-5, 0, 15, -0.75, 0.75); ctx.stroke();
      } else if (epo.kind === 'bamboo_spear') {
        // Pointed Emerald Jade Bamboo Spear!
        ctx.fillStyle = '#34d399';
        ctx.beginPath(); ctx.moveTo(15, 0); ctx.lineTo(-10, -4); ctx.lineTo(-6, 0); ctx.lineTo(-10, 4); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#ecfdf5'; ctx.lineWidth = 1.2; ctx.stroke();
      } else if (epo.kind === 'frost_crescent') {
        // Wide Glowing Cyan Frost Crescent Wave!
        ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 6; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.arc(-8, 0, 18, -0.95, 0.95); ctx.stroke();
        ctx.strokeStyle = '#e0f2fe'; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.arc(-7, 0, 18, -0.85, 0.85); ctx.stroke();
      } else if (epo.kind === 'flame_nova') {
        // Blazing Molten Comet!
        ctx.fillStyle = '#f97316';
        ctx.beginPath(); ctx.moveTo(-16, 0); ctx.lineTo(2, -6); ctx.lineTo(10, 0); ctx.lineTo(2, 6); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#fef08a'; ctx.beginPath(); ctx.arc(3, 0, 3.5, 0, Math.PI * 2); ctx.fill();
      } else if (epo.kind === 'dragon_orb') {
        // Crackling Violet-Gold Dragon Thunder Orb!
        ctx.fillStyle = '#a855f7'; ctx.beginPath(); ctx.arc(0, 0, 9, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#fde047'; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(0, 0, 3.5, 0, Math.PI * 2); ctx.fill();
      } else {
        ctx.fillStyle = epo.color || '#fb7185'; ctx.beginPath(); ctx.arc(0, 0, 7, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(0, 0, 2.8, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    // 14. Thunder Bolts & Shockwaves
    for (var bi = 0; bi < state.bolts.length; bi++) {
      var bl = state.bolts[bi];
      ctx.save(); ctx.globalAlpha = Math.max(0, bl.life * 3.8);
      if (bl.x1 !== bl.x2 || bl.y1 !== bl.y2) {
        ctx.strokeStyle = bl.color; ctx.lineWidth = 3.8;
        ctx.beginPath(); ctx.moveTo(bl.x1, bl.y1);
        ctx.lineTo((bl.x1 + bl.x2) * 0.5 + 10, (bl.y1 + bl.y2) * 0.5);
        ctx.lineTo(bl.x2, bl.y2); ctx.stroke();
      }
      if (bl.ringR) {
        ctx.strokeStyle = bl.color; ctx.lineWidth = 3.2;
        ctx.beginPath(); ctx.arc(bl.x2, bl.y2, Math.max(4, bl.ringR * (1.2 - bl.life * 2)), 0, Math.PI * 2); ctx.stroke();
      }
      ctx.restore();
    }

    // 15. Per-Biome Ambient Atmosphere (Snowflakes+Plum Petals / Bamboo Leaves / Lava Embers / Thunder Sparks / Fireflies!)
    for (var afi = 0; afi < ambientFlakes.length; afi++) {
      var flk = ambientFlakes[afi];
      var fx2 = ((flk.x + state.elapsed * flk.vx + 240) % 480) - 240;
      var fy2 = biomeIdx === 2
        ? (420 - ((flk.y + state.elapsed * flk.vy * 1.4 + 420) % 840))
        : (((flk.y + state.elapsed * flk.vy + 420) % 840) - 420);
      if (biomeIdx === 3) {
        // Realm 4 Snowflakes & Crimson Plum Petals!
        ctx.fillStyle = flk.alt ? 'rgba(251, 113, 133, 0.72)' : 'rgba(224, 242, 254, 0.72)';
        ctx.beginPath(); ctx.arc(fx2, fy2, flk.r, 0, Math.PI * 2); ctx.fill();
      } else if (biomeIdx === 1) {
        // Realm 2 Drifting Emerald Bamboo Leaves!
        ctx.fillStyle = flk.alt ? 'rgba(110, 231, 183, 0.55)' : 'rgba(52, 211, 153, 0.48)';
        ctx.beginPath(); ctx.ellipse(fx2, fy2, flk.r * 2.1, flk.r * 0.7, state.elapsed + afi, 0, Math.PI * 2); ctx.fill();
      } else if (biomeIdx === 2) {
        // Realm 3 Rising Molten Lava Embers!
        ctx.fillStyle = flk.alt ? 'rgba(253, 224, 71, 0.72)' : 'rgba(251, 146, 60, 0.68)';
        ctx.beginPath(); ctx.arc(fx2, fy2, flk.r, 0, Math.PI * 2); ctx.fill();
      } else if (biomeIdx === 4) {
        // Realm 5 Purple-Gold Thunder Sparks!
        ctx.fillStyle = flk.alt ? 'rgba(253, 224, 71, 0.65)' : 'rgba(192, 132, 252, 0.65)';
        ctx.beginPath(); ctx.arc(fx2, fy2, flk.r, 0, Math.PI * 2); ctx.fill();
      } else {
        // Realm 1 Spirit Fireflies!
        ctx.fillStyle = flk.alt ? 'rgba(253, 224, 71, 0.45)' : 'rgba(110, 231, 183, 0.48)';
        ctx.beginPath(); ctx.arc(fx2, fy2, flk.r, 0, Math.PI * 2); ctx.fill();
      }
    }

    // 15B. Tapered Ink-Gold Calligraphic Hit Slashes!
    for (var isk = 0; isk < state.inkSlashes.length; isk++) {
      var slk = state.inkSlashes[isk];
      var slA = Math.max(0, slk.life / slk.maxLife);
      ctx.save();
      ctx.globalAlpha = slA;
      ctx.translate(slk.x, slk.y);
      ctx.rotate(slk.ang);
      ctx.fillStyle = '#070c12';
      ctx.beginPath();
      ctx.moveTo(-slk.len, 0); ctx.lineTo(0, -4.5 * slA); ctx.lineTo(slk.len, 0); ctx.lineTo(0, 4.5 * slA);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = slk.color;
      ctx.beginPath();
      ctx.moveTo(-slk.len * 0.88, 0); ctx.lineTo(0, -2.4 * slA); ctx.lineTo(slk.len * 0.88, 0); ctx.lineTo(0, 2.4 * slA);
      ctx.closePath(); ctx.fill();
      ctx.restore();
    }

    // 16. Particles, Shrine Top-Layer Label & Damage Floats
    for (var k = 0; k < state.particles.length; k++) {
      var prt = state.particles[k];
      if (prt.x < minX || prt.x > maxX || prt.y < minY || prt.y > maxY) continue;
      ctx.fillStyle = prt.color; ctx.globalAlpha = Math.max(0, prt.life / prt.maxLife);
      ctx.beginPath(); ctx.arc(prt.x, prt.y, prt.r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1; ctx.textAlign = 'center'; ctx.lineJoin = 'round';
    if (state.shrine) {
      var shTop = state.shrine;
      var shLblTop = shTop.kind === 'sword_stele' ? L.shrineSteleLabel : L.shrineAltarLabel;
      ctx.font = '900 11.5px -apple-system, sans-serif';
      ctx.strokeStyle = 'rgba(6, 12, 18, 0.96)'; ctx.lineWidth = 3.4;
      ctx.strokeText(shLblTop, shTop.x, shTop.y - shTop.r - 7);
      ctx.fillStyle = '#fef08a';
      ctx.fillText(shLblTop, shTop.x, shTop.y - shTop.r - 7);
    }
    for (var fl = 0; fl < state.floats.length; fl++) {
      var flt = state.floats[fl];
      ctx.globalAlpha = Math.max(0, flt.life * 1.4);
      ctx.font = flt.crit ? '900 14px -apple-system, sans-serif' : '800 11px -apple-system, sans-serif';
      ctx.strokeStyle = 'rgba(6, 12, 18, 0.94)'; ctx.lineWidth = flt.crit ? 3.2 : 2.4;
      ctx.strokeText(flt.text, flt.x, flt.y); ctx.fillStyle = flt.color; ctx.fillText(flt.text, flt.x, flt.y);
    }
    if (state.sealPopup) {
      var sp = state.sealPopup;
      var spA = Math.min(1, sp.life / (sp.maxLife * 0.4));
      ctx.save();
      ctx.globalAlpha = spA;
      ctx.translate(sp.x, sp.y - (1 - sp.life / sp.maxLife) * 10);
      ctx.rotate(-0.10);
      ctx.fillStyle = 'rgba(153, 27, 27, 0.92)';
      ctx.strokeStyle = '#fde047'; ctx.lineWidth = 2.2;
      ctx.fillRect(-46, -15, 92, 30);
      ctx.strokeRect(-46, -15, 92, 30);
      ctx.font = '900 14px -apple-system, sans-serif';
      ctx.fillStyle = '#fef08a';
      ctx.fillText(sp.text, 0, 5);
      ctx.restore();
    }
    ctx.globalAlpha = 1;
    ctx.restore();

    // Subtle Corner Radial Ink-Gold Speedlines (never crosses center sprites!)
    if (state.cutFlash > 0) {
      ctx.save();
      ctx.globalAlpha = Math.min(0.28, state.cutFlash * 0.9);
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 2.0;
      var cxS = w * 0.5; var cyS = h * 0.5;
      var rIn = Math.max(w, h) * 0.44; var rOut = Math.max(w, h) * 0.72;
      for (var spL = 0; spL < 10; spL++) {
        var saL = (spL / 10) * Math.PI * 2 + 0.18;
        ctx.beginPath();
        ctx.moveTo(cxS + Math.cos(saL) * rIn, cyS + Math.sin(saL) * rIn);
        ctx.lineTo(cxS + Math.cos(saL) * rOut, cyS + Math.sin(saL) * rOut);
        ctx.stroke();
      }
      ctx.restore();
    }

    if (state.joy.active) {
      ctx.strokeStyle = 'rgba(110, 231, 183, 0.48)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(state.joy.ox, state.joy.oy, 40, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = 'rgba(52, 211, 153, 0.74)';
      ctx.beginPath(); ctx.arc(state.joy.x, state.joy.y, 16, 0, Math.PI * 2); ctx.fill();
    }
  }

  function loop(nowMs) {
    state.rafId = null;
    if (!state.lastFrameMs) state.lastFrameMs = nowMs;
    var dt = Math.min(0.05, Math.max(0.001, (nowMs - state.lastFrameMs) / 1000));
    state.lastFrameMs = nowMs;
    update(dt); draw();
    state.rafId = global.requestAnimationFrame(loop);
  }

  function startLoop() { if (state.rafId !== null) return; state.lastFrameMs = 0; state.rafId = global.requestAnimationFrame(loop); }
  function stopLoop() { if (state.rafId !== null) { global.cancelAnimationFrame(state.rafId); state.rafId = null; } }

  function resumeFromPause() {
    state.phase = 'playing'; state.pausedByBg = false; state.lastFrameMs = 0;
    elBanner.classList.add('is-hidden');
    SFX.setBgmMode(state.feverActive > 0 ? 'fever' : ((state.bossRef && state.bossRef.hp > 0) ? 'boss' : 'battle'));
  }

  // ==================== INPUT & EVENTS ====================
  function joyDown(id, cx, cy) {
    if (state.phase === 'paused') { resumeFromPause(); return; }
    if (state.phase !== 'playing' || state.joy.active) return;
    SFX.unlock();
    var rect = state.canvasRect || canvas.getBoundingClientRect();
    var x = cx - rect.left; var y = cy - rect.top;
    state.joy.active = true; state.joy.id = id;
    state.joy.ox = x; state.joy.oy = y; state.joy.x = x; state.joy.y = y; state.joy.dx = 0; state.joy.dy = 0;
  }
  function joyMove(id, cx, cy) {
    if (!state.joy.active || state.joy.id !== id) return;
    var rect = state.canvasRect || canvas.getBoundingClientRect();
    var x = cx - rect.left; var y = cy - rect.top;
    var dx = x - state.joy.ox; var dy = y - state.joy.oy;
    var dist = Math.sqrt(dx * dx + dy * dy);
    if (dist > 40) { state.joy.x = state.joy.ox + (dx / dist) * 40; state.joy.y = state.joy.oy + (dy / dist) * 40; }
    else { state.joy.x = x; state.joy.y = y; }
    state.joy.dx = dist > 4 ? dx / Math.max(dist, 12) : 0; state.joy.dy = dist > 4 ? dy / Math.max(dist, 12) : 0;
  }
  function joyUp(id) {
    if (state.joy.active && state.joy.id === id) { state.joy.active = false; state.joy.id = null; state.joy.dx = 0; state.joy.dy = 0; }
  }

  canvas.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  canvas.addEventListener('gesturestart', function (e) { e.preventDefault(); });

  if (global.PointerEvent) {
    canvas.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      e.preventDefault(); try { canvas.setPointerCapture(e.pointerId); } catch (er) {}
      joyDown('p_' + e.pointerId, e.clientX, e.clientY);
    });
    global.addEventListener('pointermove', function (e) { joyMove('p_' + e.pointerId, e.clientX, e.clientY); });
    global.addEventListener('pointerup', function (e) { joyUp('p_' + e.pointerId); });
    global.addEventListener('pointercancel', function (e) { joyUp('p_' + e.pointerId); });
    elDashBtn.addEventListener('pointerdown', function (e) { e.preventDefault(); e.stopPropagation(); triggerDash(); });
    if (elFeverBtn) elFeverBtn.addEventListener('pointerdown', function (e) { e.preventDefault(); e.stopPropagation(); unleashMyriadBlades(); });
  } else {
    canvas.addEventListener('touchstart', function (e) {
      state.lastTouchMs = Date.now(); e.preventDefault();
      for (var i = 0; i < e.changedTouches.length; i++) joyDown('t_' + e.changedTouches[i].identifier, e.changedTouches[i].clientX, e.changedTouches[i].clientY);
    }, false);
    canvas.addEventListener('touchmove', function (e) {
      state.lastTouchMs = Date.now(); e.preventDefault();
      for (var i = 0; i < e.changedTouches.length; i++) joyMove('t_' + e.changedTouches[i].identifier, e.changedTouches[i].clientX, e.changedTouches[i].clientY);
    }, false);
    var endT = function (e) { state.lastTouchMs = Date.now(); for (var i = 0; i < e.changedTouches.length; i++) joyUp('t_' + e.changedTouches[i].identifier); };
    canvas.addEventListener('touchend', endT, false); canvas.addEventListener('touchcancel', endT, false);
    canvas.addEventListener('mousedown', function (e) { if (Date.now() - state.lastTouchMs < 500 || e.button !== 0) return; joyDown('m_0', e.clientX, e.clientY); });
    global.addEventListener('mousemove', function (e) { joyMove('m_0', e.clientX, e.clientY); });
    global.addEventListener('mouseup', function () { joyUp('m_0'); });
    elDashBtn.addEventListener('touchstart', function (e) { state.lastTouchMs = Date.now(); e.preventDefault(); e.stopPropagation(); triggerDash(); }, false);
    elDashBtn.addEventListener('mousedown', function (e) { if (Date.now() - state.lastTouchMs < 500) return; e.preventDefault(); e.stopPropagation(); triggerDash(); });
    if (elFeverBtn) {
      elFeverBtn.addEventListener('touchstart', function (e) { state.lastTouchMs = Date.now(); e.preventDefault(); e.stopPropagation(); unleashMyriadBlades(); }, false);
      elFeverBtn.addEventListener('mousedown', function (e) { if (Date.now() - state.lastTouchMs < 500) return; e.preventDefault(); e.stopPropagation(); unleashMyriadBlades(); });
    }
  }

  global.addEventListener('blur', function () { state.joy.active = false; state.joy.id = null; state.joy.dx = 0; state.joy.dy = 0; state.keys = {}; });
  global.addEventListener('keydown', function (e) {
    var lk = (e.key || '').toLowerCase(); state.keys[lk] = true;
    if (lk === ' ' || lk === 'shift') { if (state.phase === 'playing') e.preventDefault(); triggerDash(); }
    if (lk === 'e' || lk === 'q') { if (state.phase === 'playing' && state.feverReady) { e.preventDefault(); unleashMyriadBlades(); } }
  });
  global.addEventListener('keyup', function (e) { state.keys[(e.key || '').toLowerCase()] = false; });

  var hubTabEls = document.querySelectorAll('.hub-tab');
  for (var hti = 0; hti < hubTabEls.length; hti++) {
    (function (el) { el.addEventListener('click', function () { SFX.unlock(); switchHubTab(el.getAttribute('data-tab')); }); })(hubTabEls[hti]);
  }
  if (elSubtabGoal) elSubtabGoal.addEventListener('click', function () { SFX.unlock(); switchCodexSub('goal'); });
  if (elSubtabEvo) elSubtabEvo.addEventListener('click', function () { SFX.unlock(); switchCodexSub('evo'); });
  if (btnForge1) btnForge1.addEventListener('click', function () { forgeGearCount(1, 50); });
  if (btnForge5) btnForge5.addEventListener('click', function () { forgeGearCount(5, 220); });
  if (elFeverWrap) {
    elFeverWrap.addEventListener('click', function () {
      if (state.phase === 'playing' && state.feverReady) unleashMyriadBlades();
    });
  }
  if (btnReroll) {
    btnReroll.addEventListener('click', function () {
      if (state.phase !== 'levelup' || state.rerollsLeft <= 0) return;
      state.rerollsLeft -= 1;
      var ex = {};
      for (var i = 0; i < state.lastChoiceKeys.length; i++) ex[state.lastChoiceKeys[i]] = true;
      SFX.playReroll();
      openLevelUp(ex);
    });
  }

  btnStartRealm.addEventListener('click', function () { startRun(false); });
  btnStartDaily.addEventListener('click', function () { startRun(true); });
  btnReplay.addEventListener('click', function () {
    if (state.nextActionRealmIdx !== null) { state.realmIdx = state.nextActionRealmIdx; state.tierIdx = state.nextActionTierIdx || 0; startRun(false); }
    else startRun(state.dailyMode);
  });
  if (btnChestClaim) {
    btnChestClaim.addEventListener('click', function () {
      if (!modalChest || modalChest.classList.contains('is-hidden')) return;
      modalChest.classList.add('is-hidden');
      if (state.pendingLevelUps > 0) { state.pendingLevelUps -= 1; openLevelUp(); }
      else { state.phase = 'playing'; state.lastFrameMs = 0; }
    });
  }

  btnHome.addEventListener('click', function () {
    state.winDelay = -1; modalResult.classList.add('is-hidden');
    if (modalChest) modalChest.classList.add('is-hidden');
    state.phase = 'start'; state.camX = 0; state.camY = 230; state.player.x = 0; state.player.y = 0;
    state.enemies = []; state.proj = []; state.enemyProj = []; state.telegraphs = []; state.snareZones = [];
    state.gems = []; state.bolts = []; state.floats = []; state.particles = [];
    state.chests = []; state.waves = []; state.frostZones = []; state.slashArcs = [];
    state.inkSlashes = []; state.hoverBlades = []; state.jars = []; state.shrine = null;
    state.bossRef = null; state.sealPopup = null;
    state.fever = 0; state.feverReady = false; state.feverActive = 0;
    state.cutFlash = 0; state.steleStormTimer = 0; state.altarTrialLeft = 0; state.altarTrialTimer = 0;
    SFX.setBgmMode('calm'); renderStartScreen(); modalStart.classList.remove('is-hidden');
  });

  btnPause.addEventListener('click', function () {
    if (state.phase === 'playing') {
      state.phase = 'paused'; state.pausedByBg = false;
      state.joy.active = false; state.joy.id = null; state.joy.dx = 0; state.joy.dy = 0;
      SFX.setBgmMode('off'); showBanner(L.pausedBanner, 0);
    } else if (state.phase === 'paused') resumeFromPause();
  });
  btnMute.addEventListener('click', function () {
    var m = !SFX.isMuted(); SFX.setMuted(m);
    if (m) { iconSndOn.classList.add('is-hidden'); iconSndOff.classList.remove('is-hidden'); }
    else { iconSndOff.classList.add('is-hidden'); iconSndOn.classList.remove('is-hidden'); }
  });

  btnShare.addEventListener('click', function () {
    if (state.xhsShareAvailable) {
      B.triggerNativeShare().then(function (res) {
        if (!res || !res.ok) {
          elShareBox.value = state.lastShareText; elShareBox.classList.remove('is-hidden');
          try { elShareBox.focus(); elShareBox.select(); } catch (e) {}
          btnShare.textContent = L.copiedBtn;
        }
      });
      return;
    }
    elShareBox.value = state.lastShareText; elShareBox.classList.remove('is-hidden');
    try { elShareBox.focus(); elShareBox.select(); } catch (e) {}
    btnShare.textContent = L.copiedBtn;
  });

  function openRankModal() {
    elRankTitle.textContent = L.rankTitle; elRankMine.textContent = L.rankMyPrefix + L.rankLoading;
    elRankList.innerHTML = '';
    var ld = document.createElement('div'); ld.className = 'rank-empty'; ld.textContent = L.rankLoading;
    elRankList.appendChild(ld); modalRank.classList.remove('is-hidden');
    B.loadLeaderboard(1, 'week').then(function (res) {
      if (!res || !res.ok) {
        if (res && res.hidden) { state.xhsRankAvailable = false; btnRank.classList.add('is-hidden'); modalRank.classList.add('is-hidden'); return; }
        elRankMine.textContent = L.rankMyPrefix + L.rankPending;
        elRankList.innerHTML = '';
        var ed = document.createElement('div'); ed.className = 'rank-empty'; ed.textContent = L.rankRetry;
        elRankList.appendChild(ed); return;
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
        elRankList.appendChild(emp); return;
      }
      for (var i = 0; i < Math.min(20, res.list.length); i++) {
        var it = res.list[i] || {};
        var row = document.createElement('div'); row.className = 'rank-row';
        var s1 = document.createElement('span'); s1.textContent = '#' + (it.rank || (i + 1)) + ' ' + (it.nickname || L.rankAnon);
        var s2 = document.createElement('span'); s2.textContent = String(it.score || 0);
        row.appendChild(s1); row.appendChild(s2); elRankList.appendChild(row);
      }
    });
  }

  btnRank.addEventListener('click', openRankModal);
  btnRankClose.addEventListener('click', function () { modalRank.classList.add('is-hidden'); });
  btnReward.addEventListener('click', function () { B.triggerReward().then(function (res) { if (res && res.ok) btnReward.textContent = L.rewardDone; }); });

  B.isLeaderboardReady().then(function (ok) { state.xhsRankAvailable = !!ok; if (ok) btnRank.classList.remove('is-hidden'); });
  B.isRewardReady().then(function (ok) { state.xhsRewardAvailable = !!ok; if (ok) { btnReward.classList.remove('is-hidden'); B.enableCloseRetention(); } });
  B.isNativeShareReady().then(function (ok) { state.xhsShareAvailable = !!ok; if (ok) btnShare.textContent = L.shareCardBtn || L.shareBtn; });
  if (B.getTopChampion) {
    B.getTopChampion(1).then(function (c) {
      if (c && c.ok && c.nickname) {
        state.topChamp = { nickname: String(c.nickname).slice(0, 14), score: Number(c.score || 0), scoreNote: c.scoreNote || '' };
        if (state.phase === 'start') renderStartScreen();
      }
    });
  }
  if (B.checkAuthorFollow) {
    B.checkAuthorFollow().then(function (st) {
      if (st && st.supported && st.hasBonus) {
        state.hasSupporterAura = true;
        if (state.phase === 'start') renderStartScreen();
      }
    });
  }
  if (B.loadCloudMeta) {
    B.loadCloudMeta('bladefall_save', 'meta_v3').then(function (res) {
      if (res && res.ok && res.data && mergeCloudMeta(res.data)) {
        if (state.phase === 'start') {
          renderStartScreen();
          showBanner(L.cloudRestoredToast, 2200);
        }
      }
    });
  }

  function onBgHide() {
    if (B.flushCloudSaveNow) B.flushCloudSaveNow();
    if (state.phase === 'playing') { state.phase = 'paused'; state.pausedByBg = true; }
    state.joy.active = false; state.joy.id = null; state.keys = {}; stopLoop();
  }
  function onBgShow() {
    if (typeof document !== 'undefined' && document.hidden) return;
    refreshCanvasRect();
    if (state.phase === 'paused' && state.pausedByBg) { state.phase = 'playing'; state.pausedByBg = false; state.player.invuln = Math.max(state.player.invuln, 0.85); }
    startLoop();
  }
  if (typeof document !== 'undefined' && document.addEventListener) {
    document.addEventListener('visibilitychange', function () { if (document.hidden) onBgHide(); else onBgShow(); });
  }
  global.addEventListener('pagehide', onBgHide); global.addEventListener('pageshow', onBgShow);
  global.addEventListener('resize', resize); global.addEventListener('orientationchange', function () { setTimeout(resize, 120); });

  // ==================== QA VERIFICATION HOOKS (LOCALHOST / DEV ONLY — ZERO PROD CHEAT SURFACE!) ====================
  var isLocalQaHost = false;
  try {
    var hn = (global.location && global.location.hostname) || '';
    isLocalQaHost = (hn === '127.0.0.1' || hn === 'localhost');
  } catch (e) {}

  if (isLocalQaHost) {
    global.__L3_QA = {
      demoRealmBoss: function (rIdx) {
        var idx = Math.max(0, Math.min(4, Number(rIdx) || 0));
        state.realmIdx = idx; state.tierIdx = 0;
        startRun(false);
        state.enemies = []; state.jars = [];
        state.relics = { lotus_sword: 3, sky_thunder: 2, flame_talisman: 2, frost_rain: 2 };
        state.evos = { evo_thunder_blades: true };
        state.elapsed = 45.2; state.kills = 76; state.parries = 3; state.combo = 28; state.score = 6280;
        state.miniBossSpawned = true; state.bossSpawned = true; state.shrineSpawned = true; state.shrine = null;
        var rm = D.REALMS[idx];
        state.bossRef = spawnEnemy('boss', -Math.PI * 0.5, 118, rm);
        state.bossRef.hp = Math.round(state.bossRef.maxHp * 0.68);
        state.chests.push({ x: -125, y: 120 });
        pushTelegraph({ x: 95, y: 45, r: 54, t: 0.62, dur: 1.05, dmg: 22, color: rm.ringColor });
        state.frostZones.push({ x: -108, y: -52, r: 64, life: 0.45, maxLife: 0.72, evo: true });
        state.proj.push({ x: 48, y: -56, vx: 120, vy: -240, dmg: 30, pierce: 2, hitMap: {}, evo: false, color: '#fb923c', life: 1.2 });
        var sigKind = idx === 0 ? 'wolf_claw' : (idx === 1 ? 'bamboo_spear' : (idx === 2 ? 'flame_nova' : (idx === 3 ? 'frost_crescent' : 'dragon_orb')));
        for (var sp2 = -1; sp2 <= 1; sp2++) {
          var sa3 = Math.PI * 0.5 + sp2 * 0.45;
          state.enemyProj.push({ x: state.bossRef.x + Math.cos(sa3) * 58, y: state.bossRef.y + Math.sin(sa3) * 58, vx: Math.cos(sa3) * 140, vy: Math.sin(sa3) * 140, dmg: 16, color: rm.ringColor, kind: sigKind, life: 2.0 });
        }
        var flank = [['imp', -2.5, 165], ['wolf', -0.45, 168], ['caster', 0.58, 175], ['wolf', 2.05, 162]];
        for (var i = 0; i < flank.length; i++) {
          var flkE = spawnEnemy(flank[i][0], flank[i][1], flank[i][2]);
          if (flkE) { flkE.hp = 600; flkE.maxHp = 600; }
        }
        showBanner(tBossCry(rm), 0);
        syncRelicStrip(); syncHud(); draw();
      },
      openTab: function (tabName) {
        state.phase = 'start'; modalResult.classList.add('is-hidden'); modalStart.classList.remove('is-hidden');
        meta.stones = Math.max(meta.stones, 420); meta.ore = Math.max(meta.ore, 280);
        meta.realmStars.r1_jade = Math.max(meta.realmStars.r1_jade, 2);
        meta.realmStars.r2_bamboo = Math.max(meta.realmStars.r2_bamboo, 1);
        meta.gear.weapon.rar = Math.max(meta.gear.weapon.rar, 3); meta.gear.weapon.lv = Math.max(meta.gear.weapon.lv, 5);
        meta.gear.armor.rar = Math.max(meta.gear.armor.rar, 2); meta.gear.armor.copies = 32;
        meta.evosSeen.evo_thunder_blades = true; meta.totalKills = Math.max(meta.totalKills, 180);
        renderStartScreen(); switchHubTab(tabName || 'realm'); draw();
      },
      openLevelUpDemo: function () {
        startRun(false);
        state.elapsed = 32.5; state.kills = 42; state.player.lv = 5;
        state.relics = { lotus_sword: 1, flame_talisman: 1, frost_rain: 2 };
        openLevelUp(); draw();
      },
      demoPoiseBreak: function () {
        this.demoRealmBoss(4);
        state.fever = 100; state.feverReady = true;
        unleashMyriadBlades();
        chipBossPoise(state.bossRef, 100);
        syncHud(); draw();
      },
      demoShrine: function () {
        startRun(false);
        state.shrine = { kind: 'sword_stele', x: 65, y: -45, r: 54, prog: 1.1, need: 1.8, life: 18 };
        state.jars = [{ x: -105, y: 78, r: 22 }];
        syncHud(); draw();
      },
      testAbyssMaxSoftlock: function () {
        startRun(false);
        for (var rk in D.RELICS) { if (Object.prototype.hasOwnProperty.call(D.RELICS, rk)) state.relics[rk] = D.RELICS[rk].maxLv; }
        for (var ei = 0; ei < D.EVOLUTIONS.length; ei++) state.evos[D.EVOLUTIONS[ei].id] = true;
        state.pendingLevelUps = 2;
        openChestJackpot();
        btnChestClaim.click();
        return { phase: state.phase, chestHidden: modalChest.classList.contains('is-hidden'), luHidden: modalLevelup.classList.contains('is-hidden') };
      },
      testBloodAltarAtCap: function () {
        startRun(false);
        while (state.enemies.length < MAX_ENEMIES) spawnEnemy('imp');
        state.shrine = { kind: 'blood_altar', x: state.player.x, y: state.player.y, r: 54, prog: 1.15, need: 1.2, life: 15 };
        update(0.1);
        var marked = 0;
        for (var i = 0; i < state.enemies.length; i++) { if (state.enemies[i].altarMark) marked++; }
        return { enemiesCount: state.enemies.length, altarTrialLeft: state.altarTrialLeft, markedSpawned: marked };
      },
      showWinDemo: function (rIdx) {
        state.realmIdx = Math.max(0, Math.min(4, Number(rIdx) || 0)); state.tierIdx = 0;
        startRun(false);
        state.relics = { lotus_sword: 3, sky_thunder: 2, frost_rain: 2, blood_blade: 2 };
        state.evos = { evo_thunder_blades: true };
        state.dps = { lotus_sword: 4280, sky_thunder: 3120, frost_rain: 1840, parry_wave: 1260 };
        state.elapsed = 56.4; state.kills = 148; state.parries = 4; state.maxCombo = 54; state.score = 9420;
        finishRun(true); draw();
      },
      getState: function () {
        var loadedImgs = 0;
        for (var k in IMG) { if (imgReady(k)) loadedImgs++; }
        return { phase: state.phase, realm: state.activeRealm.id, enemies: state.enemies.length, kills: state.kills, hp: state.player.hp, score: state.score, rafRunning: state.rafId !== null, loadedImgs: loadedImgs, totalImgs: Object.keys(IMG).length };
      }
    };
  }

  resize(); renderStartScreen();
  var qa = isLocalQaHost ? getQueryParam('qa_state') : '';
  if (qa === 'boss') global.__L3_QA.demoRealmBoss(0);
  else if (qa === 'boss2') global.__L3_QA.demoRealmBoss(1);
  else if (qa === 'boss3') global.__L3_QA.demoRealmBoss(2);
  else if (qa === 'boss4') global.__L3_QA.demoRealmBoss(3);
  else if (qa === 'boss5') global.__L3_QA.demoRealmBoss(4);
  else if (qa === 'gear') global.__L3_QA.openTab('gear');
  else if (qa === 'codex') global.__L3_QA.openTab('codex');
  else if (qa === 'levelup') global.__L3_QA.openLevelUpDemo();
  else if (qa === 'poise') global.__L3_QA.demoPoiseBreak();
  else if (qa === 'shrine') global.__L3_QA.demoShrine();
  else if (qa === 'result') global.__L3_QA.showWinDemo(0);
  else draw();

  startLoop();
})(window);
