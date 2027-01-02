/* Cleaver vs. Demon Fish - Simulation & Gameplay Systems Core (ES5 pure kernel, Round 2)
 * Zero DOM, zero network, zero ES module syntax, zero hardcoded CJK literals.
 * All display text is resolved via window.DFCLocale in renderer/UI layers.
 */
(function (root) {
  'use strict';

  var BOARD_W = 480;
  var BOARD_H = 720;
  var HALF_W = BOARD_W * 0.5;
  var HALF_H = BOARD_H * 0.5;
  var BOARD_MARGIN = 26;
  var GRID_COLS = 24;
  var GRID_ROWS = 36;
  var GRID_SIZE = GRID_COLS * GRID_ROWS;
  var SPINE_SEGS = 14;
  var MAX_GOUGES = 220;
  var MAX_FILLETS = 48;
  var MAX_INGREDIENTS = 28;
  var MAX_ING_PIECES = 64;
  var MAX_STAINS = 36;
  var MAX_FOOTPRINTS = 24;
  var SLEEP_THRESHOLD = 3.8;
  var INPUT_BUFFER_SEC = 0.13;
  var VERSUS_SURVIVE_SEC = 45.0;
  var VERSUS_TAUNT_GOAL = 100;
  var FIXED_DT = 1 / 60;

  var DAILY_MODIFIERS = [
    'mod_slick',
    'mod_spicy',
    'mod_fever',
    'mod_zen',
    'mod_feast',
    'mod_dance'
  ];

  function clamp(v, lo, hi) {
    return v < lo ? lo : (v > hi ? hi : v);
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function normAngle(a) {
    while (a > Math.PI) a -= Math.PI * 2;
    while (a < -Math.PI) a += Math.PI * 2;
    return a;
  }

  function angleDiff(a, b) {
    return normAngle(b - a);
  }

  function distSq(x1, y1, x2, y2) {
    var dx = x2 - x1;
    var dy = y2 - y1;
    return dx * dx + dy * dy;
  }

  function dist(x1, y1, x2, y2) {
    return Math.sqrt(distSq(x1, y1, x2, y2));
  }

  function makeRng(seed) {
    var s = (seed >>> 0) || 123456789;
    return function () {
      s = (s + 0x6D2B79F5) >>> 0;
      var t = Math.imul ? Math.imul(s ^ (s >>> 15), 1 | s) : ((s ^ (s >>> 15)) * (1 | s)) | 0;
      t = (t + (Math.imul ? Math.imul(t ^ (t >>> 7), 61 | t) : ((t ^ (t >>> 7)) * (61 | t)) | 0)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function hashString(str) {
    var h = 2166136261 >>> 0;
    var i;
    for (i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul ? Math.imul(h, 16777619) >>> 0 : ((h * 16777619) >>> 0);
    }
    return h >>> 0;
  }

  function getDailyDateKey(nowMs) {
    var ms = typeof nowMs === 'number' ? nowMs : Date.now();
    var utc8 = new Date(ms + 8 * 3600 * 1000);
    var y = utc8.getUTCFullYear();
    var m = utc8.getUTCMonth() + 1;
    var d = utc8.getUTCDate();
    return y + '-' + (m < 10 ? '0' + m : m) + '-' + (d < 10 ? '0' + d : d);
  }

  function getDailyModifierId(dateKey) {
    var h = hashString('DFC-MOD-' + (dateKey || getDailyDateKey()));
    return DAILY_MODIFIERS[h % DAILY_MODIFIERS.length];
  }

  function segToPointDist(px, py, ax, ay, bx, by) {
    var abx = bx - ax;
    var aby = by - ay;
    var apx = px - ax;
    var apy = py - ay;
    var len2 = abx * abx + aby * aby;
    var t = len2 > 0.0001 ? clamp((apx * abx + apy * aby) / len2, 0, 1) : 0;
    var cx = ax + abx * t;
    var cy = ay + aby * t;
    return { dist: dist(px, py, cx, cy), t: t, cx: cx, cy: cy };
  }

  /* ===== DATA TABLES ===== */

  var BOARD_DEFS = [
    { id: 'camphor_wood', cost: 0, baseFriction: 0.14, gougeMult: 1.50, saltMult: 1.0, waterDrainMult: 1.0, chiliMult: 1.0, chiliRadiusMult: 1.0, shockwaveBonus: 0, bounceRim: false, baseRoughness: 0.06 },
    { id: 'bluestone_slab', cost: 180, baseFriction: 0.05, gougeMult: 0.35, saltMult: 2.0, waterDrainMult: 0.85, chiliMult: 1.15, chiliRadiusMult: 1.0, shockwaveBonus: 8, bounceRim: false, baseRoughness: 0.02 },
    { id: 'iron_hoop_stump', cost: 320, baseFriction: 0.18, gougeMult: 1.15, saltMult: 1.05, waterDrainMult: 1.0, chiliMult: 1.0, chiliRadiusMult: 1.0, shockwaveBonus: 42, bounceRim: true, baseRoughness: 0.10 },
    { id: 'bamboo_drain', cost: 480, baseFriction: 0.16, gougeMult: 0.85, saltMult: 1.2, waterDrainMult: 3.1, chiliMult: 1.55, chiliRadiusMult: 1.32, shockwaveBonus: 0, bounceRim: false, baseRoughness: 0.12 }
  ];

  /* All windup+slam <= 95ms (iron_cleaver = 45+30 = 75ms!) for ultra-snappy tactile feel */
  var KNIFE_DEFS = [
    { id: 'iron_cleaver', cost: 0, windupSec: 0.045, slamSec: 0.030, recoverSec: 0.14, chopLen: 132, gougeBoost: 0.14, gougeWidth: 6.5, stunRadius: 24, feverMult: 1.0, sliceBonus: 1.0, extraInitialFillets: 0, tamePower: 0.45, aromaIgnite: false, doubleSlash: false, armorBreak: false, noisePanic: 0.0, smashBonus: 1.0, nonLethalStrip: false },
    { id: 'heavy_bone', cost: 220, windupSec: 0.062, slamSec: 0.032, recoverSec: 0.18, chopLen: 148, gougeBoost: 0.42, gougeWidth: 12.5, stunRadius: 72, feverMult: 1.08, sliceBonus: 1.04, extraInitialFillets: 0, tamePower: 0.25, aromaIgnite: false, doubleSlash: false, armorBreak: true, noisePanic: 0.25, smashBonus: 1.38, nonLethalStrip: false, gougeScoreBonus: true },
    { id: 'sashimi_willow', cost: 300, windupSec: 0.036, slamSec: 0.026, recoverSec: 0.10, chopLen: 158, gougeBoost: 0.12, gougeWidth: 3.8, stunRadius: 16, feverMult: 1.16, sliceBonus: 1.28, extraInitialFillets: 1, tamePower: 0.55, aromaIgnite: false, doubleSlash: false, armorBreak: false, noisePanic: 0.0, smashBonus: 0.85, nonLethalStrip: false },
    { id: 'nine_ring', cost: 360, windupSec: 0.046, slamSec: 0.030, recoverSec: 0.14, chopLen: 140, gougeBoost: 0.24, gougeWidth: 7.0, stunRadius: 44, feverMult: 1.18, sliceBonus: 1.16, extraInitialFillets: 1, tamePower: 0.4, aromaIgnite: false, doubleSlash: false, armorBreak: false, noisePanic: 1.0, smashBonus: 1.1, nonLethalStrip: false, comboGougeBonus: true },
    { id: 'garlic_smasher', cost: 420, windupSec: 0.056, slamSec: 0.032, recoverSec: 0.16, chopLen: 124, gougeBoost: 0.30, gougeWidth: 9.5, stunRadius: 132, feverMult: 1.18, sliceBonus: 1.20, extraInitialFillets: 0, tamePower: 0.55, aromaIgnite: false, doubleSlash: false, armorBreak: true, noisePanic: 0.35, smashBonus: 1.85, nonLethalStrip: false, stunFeverMult: 1.55 },
    { id: 'twin_shears', cost: 500, windupSec: 0.042, slamSec: 0.028, recoverSec: 0.12, chopLen: 128, gougeBoost: 0.18, gougeWidth: 5.0, stunRadius: 24, feverMult: 1.16, sliceBonus: 1.14, extraInitialFillets: 1, tamePower: 0.35, aromaIgnite: false, doubleSlash: true, armorBreak: false, noisePanic: 0.2, smashBonus: 0.95, nonLethalStrip: false },
    { id: 'bamboo_heart', cost: 450, windupSec: 0.040, slamSec: 0.026, recoverSec: 0.11, chopLen: 122, gougeBoost: 0.08, gougeWidth: 4.5, stunRadius: 34, feverMult: 1.0, sliceBonus: 1.0, extraInitialFillets: 0, tamePower: 2.8, aromaIgnite: false, doubleSlash: false, armorBreak: false, noisePanic: 0.0, smashBonus: 1.0, nonLethalStrip: true },
    { id: 'wok_spatula', cost: 580, windupSec: 0.050, slamSec: 0.030, recoverSec: 0.15, chopLen: 136, gougeBoost: 0.16, gougeWidth: 8.5, stunRadius: 56, feverMult: 1.24, sliceBonus: 1.22, extraInitialFillets: 1, tamePower: 0.7, aromaIgnite: true, doubleSlash: false, armorBreak: false, noisePanic: 0.2, smashBonus: 1.25, nonLethalStrip: false, aromaFeverMult: 1.72 }
  ];

  var ING_DEFS = [
    { id: 'scallion', r: 30, hp: 4, maxChops: 4, stainType: 'scallion', stainR: 92, stainTtl: 16.0, curiosityBoost: 52, tameBoost: 18 },
    { id: 'garlic', r: 28, hp: 2, maxChops: 2, stainType: null, stainR: 0, stainTtl: 0, stunRadius: 155, stunSec: 0.85, tameBoost: 10 },
    { id: 'ginger', r: 28, hp: 3, maxChops: 3, stainType: null, stainR: 0, stainTtl: 0, exposeRadius: 230, exposeSec: 5.5, tameBoost: 12 },
    { id: 'chili', r: 26, hp: 3, maxChops: 3, stainType: 'chili', stainR: 88, stainTtl: 9.5, spicySec: 3.6, tameBoost: 8 },
    { id: 'lemon', r: 29, hp: 2, maxChops: 2, stainType: 'lemon', stainR: 96, stainTtl: 11.0, clearOily: true, tameBoost: 16 },
    { id: 'salt', r: 28, hp: 1, maxChops: 1, stainType: 'salt', stainR: 118, stainTtl: 14.5, frictionAdd: 0.62, tameBoost: 14 },
    { id: 'ice', r: 28, hp: 2, maxChops: 2, stainType: 'ice', stainR: 92, stainTtl: 11.0, freezeSec: 3.8, tameBoost: 12 },
    { id: 'soy_dish', r: 30, hp: 1, maxChops: 1, stainType: 'soy', stainR: 104, stainTtl: 12.5, exposeSec: 4.8, tameBoost: 15 },
    { id: 'tomato', r: 30, hp: 2, maxChops: 2, stainType: 'tomato', stainR: 90, stainTtl: 11.5, curiosityBoost: 30, tameBoost: 16 }
  ];

  var STAGE_DEFS = [
    {
      id: 'silver_mackerel', stageNum: 1, baseSpeed: 152, dodgeReflex: 0.78, dodgeDist: 128, dodgeCooldown: 0.30, bossHp: 1,
      oilyFactor: 0.16, curiosityRate: 1.2, tauntFreq: 0.24, specialMechanic: 'tutorial_agile',
      tameCondition: 'chop_veggies_or_gentle', tameGoal: 50, radius: 34, length: 132, defaultProp: null,
      initialIngredients: ['scallion', 'tomato', 'garlic', 'chili', 'salt'],
      colorTheme: { primary: '#4a7a9e', secondary: '#a4cce8', belly: '#f0f6fa', fin: '#6f9ab8', accent: '#ffd98a', iridescent: 0.72 },
      starTargets: { threeStarChops: 7, twoStarChops: 15, twoStarScore: 1400, threeStarScore: 2600 }
    },
    {
      id: 'oily_loach', stageNum: 2, baseSpeed: 174, dodgeReflex: 0.89, dodgeDist: 142, dodgeCooldown: 0.16, bossHp: 1,
      oilyFactor: 0.88, curiosityRate: 0.9, tauntFreq: 0.26, specialMechanic: 'oily_slip',
      tameCondition: 'lemon_clean_tame', tameGoal: 60, radius: 28, length: 146, defaultProp: null,
      initialIngredients: ['lemon', 'tomato', 'salt', 'scallion', 'garlic'],
      colorTheme: { primary: '#635238', secondary: '#8c764e', belly: '#d8cfa8', fin: '#4e412d', accent: '#c9e07a', iridescent: 0.35 },
      starTargets: { threeStarChops: 9, twoStarChops: 18, twoStarScore: 1600, threeStarScore: 2900 }
    },
    {
      id: 'golden_carp', stageNum: 3, baseSpeed: 184, dodgeReflex: 0.91, dodgeDist: 144, dodgeCooldown: 0.15, bossHp: 1,
      oilyFactor: 0.28, curiosityRate: 1.95, tauntFreq: 0.32, specialMechanic: 'curious_narcissist',
      tameCondition: 'feed_scallions', tameGoal: 65, radius: 37, length: 134, defaultProp: null,
      initialIngredients: ['scallion', 'tomato', 'scallion', 'garlic', 'soy_dish'],
      colorTheme: { primary: '#d99a26', secondary: '#f5cb5c', belly: '#fff2cc', fin: '#e87e25', accent: '#ffe794', iridescent: 0.82 },
      starTargets: { threeStarChops: 8, twoStarChops: 17, twoStarScore: 1800, threeStarScore: 3200 }
    },
    {
      id: 'puffer_king', stageNum: 4, baseSpeed: 176, dodgeReflex: 0.91, dodgeDist: 136, dodgeCooldown: 0.15, bossHp: 1,
      oilyFactor: 0.20, curiosityRate: 1.0, tauntFreq: 0.28, specialMechanic: 'puff_inflate',
      tameCondition: 'sleep_peace', tameGoal: 70, radius: 40, length: 114, defaultProp: null,
      initialIngredients: ['garlic', 'tomato', 'garlic', 'scallion', 'ice'],
      colorTheme: { primary: '#9f8f6e', secondary: '#d8c598', belly: '#fbf4de', fin: '#c4ab74', accent: '#ff705c', iridescent: 0.28 },
      starTargets: { threeStarChops: 9, twoStarChops: 19, twoStarScore: 2000, threeStarScore: 3500 }
    },
    {
      id: 'rainbow_dancer', stageNum: 5, baseSpeed: 196, dodgeReflex: 0.93, dodgeDist: 150, dodgeCooldown: 0.13, bossHp: 1,
      oilyFactor: 0.32, curiosityRate: 1.2, tauntFreq: 0.72, specialMechanic: 'dance_taunt',
      tameCondition: 'watch_dance', tameGoal: 72, radius: 36, length: 138, defaultProp: 'flamenco',
      initialIngredients: ['chili', 'tomato', 'garlic', 'scallion', 'lemon'],
      colorTheme: { primary: '#df4a6a', secondary: '#3bc4d6', belly: '#ffe9b8', fin: '#f7b538', accent: '#ff3366', iridescent: 1.0 },
      starTargets: { threeStarChops: 9, twoStarChops: 19, twoStarScore: 2200, threeStarScore: 4000 }
    },
    {
      id: 'leek_bass', stageNum: 6, baseSpeed: 208, dodgeReflex: 0.94, dodgeDist: 156, dodgeCooldown: 0.12, bossHp: 2,
      oilyFactor: 0.25, curiosityRate: 0.95, tauntFreq: 0.34, specialMechanic: 'leek_parry',
      tameCondition: 'disarm_gentle', tameGoal: 75, radius: 35, length: 142, defaultProp: 'leek_sword',
      initialIngredients: ['scallion', 'tomato', 'garlic', 'ginger', 'salt'],
      colorTheme: { primary: '#354f52', secondary: '#52796f', belly: '#cad2c5', fin: '#84a98c', accent: '#8be04e', iridescent: 0.45 },
      starTargets: { threeStarChops: 10, twoStarChops: 21, twoStarScore: 2400, threeStarScore: 4300 }
    },
    {
      id: 'shadow_hairtail', stageNum: 7, baseSpeed: 224, dodgeReflex: 0.95, dodgeDist: 164, dodgeCooldown: 0.11, bossHp: 2,
      oilyFactor: 0.44, curiosityRate: 0.85, tauntFreq: 0.38, specialMechanic: 'shadow_clones',
      tameCondition: 'expose_peace', tameGoal: 80, radius: 29, length: 158, defaultProp: 'sunglasses',
      initialIngredients: ['ginger', 'soy_dish', 'tomato', 'garlic', 'salt'],
      colorTheme: { primary: '#30394a', secondary: '#96acc7', belly: '#dce8f5', fin: '#5b6d8a', accent: '#00d9ff', iridescent: 0.95 },
      starTargets: { threeStarChops: 11, twoStarChops: 23, twoStarScore: 2600, threeStarScore: 4600 }
    },
    {
      id: 'umbrella_grouper', stageNum: 8, baseSpeed: 214, dodgeReflex: 0.94, dodgeDist: 158, dodgeCooldown: 0.11, bossHp: 2,
      oilyFactor: 0.38, curiosityRate: 0.95, tauntFreq: 0.36, specialMechanic: 'umbrella_splash',
      tameCondition: 'share_rain_tame', tameGoal: 80, radius: 39, length: 136, defaultProp: 'umbrella',
      initialIngredients: ['ice', 'salt', 'chili', 'lemon', 'tomato'],
      colorTheme: { primary: '#6d4c41', secondary: '#a1887f', belly: '#efe4d4', fin: '#d87d56', accent: '#e55934', iridescent: 0.40 },
      starTargets: { threeStarChops: 11, twoStarChops: 23, twoStarScore: 2800, threeStarScore: 5000 }
    },
    {
      id: 'pot_armor_mantis', stageNum: 9, baseSpeed: 228, dodgeReflex: 0.93, dodgeDist: 156, dodgeCooldown: 0.11, bossHp: 2,
      oilyFactor: 0.20, curiosityRate: 0.85, tauntFreq: 0.34, specialMechanic: 'pot_armor',
      tameCondition: 'knock_shell_tame', tameGoal: 85, radius: 38, length: 138, defaultProp: 'pot_armor',
      initialIngredients: ['garlic', 'tomato', 'garlic', 'salt', 'chili'],
      colorTheme: { primary: '#495057', secondary: '#adb5bd', belly: '#f1f3f5', fin: '#d97706', accent: '#ff922b', iridescent: 0.55 },
      starTargets: { threeStarChops: 12, twoStarChops: 25, twoStarScore: 3000, threeStarScore: 5400 }
    },
    {
      id: 'sichuan_koi', stageNum: 10, baseSpeed: 242, dodgeReflex: 0.96, dodgeDist: 172, dodgeCooldown: 0.10, bossHp: 2,
      oilyFactor: 0.34, curiosityRate: 0.90, tauntFreq: 0.44, specialMechanic: 'chili_enrage',
      tameCondition: 'cool_down_tame', tameGoal: 85, radius: 36, length: 140, defaultProp: null,
      initialIngredients: ['ice', 'scallion', 'tomato', 'ice', 'soy_dish', 'chili', 'lemon'],
      colorTheme: { primary: '#b5171e', secondary: '#f0542d', belly: '#ffe3b3', fin: '#ff9f1c', accent: '#ffd60a', iridescent: 0.78 },
      starTargets: { threeStarChops: 12, twoStarChops: 25, twoStarScore: 3300, threeStarScore: 5800 }
    },
    {
      id: 'chameleon_mandarin', stageNum: 11, baseSpeed: 252, dodgeReflex: 0.97, dodgeDist: 176, dodgeCooldown: 0.09, bossHp: 3,
      oilyFactor: 0.42, curiosityRate: 1.05, tauntFreq: 0.58, specialMechanic: 'role_shift',
      tameCondition: 'applaud_roles', tameGoal: 90, radius: 37, length: 140, defaultProp: 'flamenco',
      initialIngredients: ['scallion', 'tomato', 'garlic', 'ginger', 'chili', 'ice'],
      colorTheme: { primary: '#2d6a4f', secondary: '#e9c46a', belly: '#faf3dd', fin: '#9b5de5', accent: '#f15bb5', iridescent: 0.92 },
      starTargets: { threeStarChops: 13, twoStarChops: 27, twoStarScore: 3600, threeStarScore: 6200 }
    },
    {
      id: 'destiny_koi', stageNum: 12, baseSpeed: 266, dodgeReflex: 0.98, dodgeDist: 184, dodgeCooldown: 0.085, bossHp: 3,
      oilyFactor: 0.46, curiosityRate: 1.35, tauntFreq: 0.54, specialMechanic: 'destiny_finale',
      tameCondition: 'lantern_reunion', tameGoal: 95, radius: 40, length: 152, defaultProp: 'flamenco',
      initialIngredients: ['scallion', 'tomato', 'garlic', 'ginger', 'chili', 'lemon', 'ice'],
      colorTheme: { primary: '#c81d25', secondary: '#f4a261', belly: '#fff9eb', fin: '#ffbe0b', accent: '#fff3b0', iridescent: 1.0 },
      starTargets: { threeStarChops: 15, twoStarChops: 30, twoStarScore: 4000, threeStarScore: 7000 }
    }
  ];

  var PERK_DEFS = [
    { id: 'sp_deep_groove', archetype: 'sandpaper', rarity: 'common', mods: { gougeMult: 1.35 } },
    { id: 'sp_coarse_grain', archetype: 'sandpaper', rarity: 'common', mods: { frictionMult: 1.30 } },
    { id: 'sp_splinter_wide', archetype: 'sandpaper', rarity: 'common', mods: { gougeRadiusAdd: 1 } },
    { id: 'sp_salt_double', archetype: 'sandpaper', rarity: 'rare', mods: { saltMult: 1.55 } },
    { id: 'sp_wood_curse', archetype: 'sandpaper', rarity: 'rare', mods: { gougeMult: 1.45, scoreMult: 1.10 } },
    { id: 'sp_iron_edge', archetype: 'sandpaper', rarity: 'rare', mods: { chopLenMult: 1.12, gougeMult: 1.25 } },
    { id: 'sp_wash_resist', archetype: 'sandpaper', rarity: 'common', mods: { waterResist: 0.45 } },
    { id: 'sp_sandpaper_master', archetype: 'sandpaper', rarity: 'legend', mods: { gougeMult: 1.65, frictionMult: 1.45, scoreMult: 1.18 } },

    { id: 'ar_garlic_boom', archetype: 'aroma_stun', rarity: 'common', mods: { stunRadiusMult: 1.35 } },
    { id: 'ar_long_sneeze', archetype: 'aroma_stun', rarity: 'common', mods: { stunSecMult: 1.35 } },
    { id: 'ar_scallion_lure', archetype: 'aroma_stun', rarity: 'common', mods: { curiosityMult: 1.40 } },
    { id: 'ar_chili_blaze', archetype: 'aroma_stun', rarity: 'rare', mods: { spicySecMult: 1.45, feverBonusSec: 0.4 } },
    { id: 'ar_wok_fog', archetype: 'aroma_stun', rarity: 'rare', mods: { autoIgniteFog: 1, aromaSlowBonus: 0.15 } },
    { id: 'ar_ginger_eye', archetype: 'aroma_stun', rarity: 'rare', mods: { exposeMult: 1.50, scoreMult: 1.08 } },
    { id: 'ar_banquet_master', archetype: 'aroma_stun', rarity: 'legend', mods: { stunSecMult: 1.50, stunRadiusMult: 1.45, feverMult: 1.18 } },

    { id: 'sl_fast_snore', archetype: 'sleep_ambush', rarity: 'common', mods: { sleepThresholdMult: 0.78 } },
    { id: 'sl_smug_bait', archetype: 'sleep_ambush', rarity: 'common', mods: { baitSpeedMult: 1.35 } },
    { id: 'sl_quiet_blade', archetype: 'sleep_ambush', rarity: 'common', mods: { windupMult: 0.88 } },
    { id: 'sl_ambush_fever', archetype: 'sleep_ambush', rarity: 'rare', mods: { ambushFeverBonus: 0.7, scoreMult: 1.12 } },
    { id: 'sl_dream_pierce', archetype: 'sleep_ambush', rarity: 'rare', mods: { sleepIgnoreDefense: 1, tameMult: 1.25 } },
    { id: 'sl_fish_nap', archetype: 'sleep_ambush', rarity: 'rare', mods: { dodgeReflexMult: 0.84 } },
    { id: 'sl_angler_legend', archetype: 'sleep_ambush', rarity: 'legend', mods: { sleepThresholdMult: 0.65, ambushScoreMult: 1.28, ambushFeverBonus: 0.9 } },

    { id: 'ts_hair_edge', archetype: 'thin_slice', rarity: 'common', mods: { sliceScoreMult: 1.16 } },
    { id: 'ts_rapid_wrist', archetype: 'thin_slice', rarity: 'common', mods: { windupMult: 0.86, recoverMult: 0.85 } },
    { id: 'ts_extra_sec', archetype: 'thin_slice', rarity: 'common', mods: { feverBonusSec: 0.6 } },
    { id: 'ts_twin_echo', archetype: 'thin_slice', rarity: 'rare', mods: { extraSliceChance: 0.45, scoreMult: 1.10 } },
    { id: 'ts_long_blade', archetype: 'thin_slice', rarity: 'rare', mods: { chopLenMult: 1.20 } },
    { id: 'ts_combo_heat', archetype: 'thin_slice', rarity: 'rare', mods: { comboScoreMult: 1.18, coinMult: 1.12 } },
    { id: 'ts_sashimi_god', archetype: 'thin_slice', rarity: 'legend', mods: { sliceScoreMult: 1.28, feverBonusSec: 0.9, feverMult: 1.16 } },

    { id: 'fl_frost_shard', archetype: 'frost_lock', rarity: 'common', mods: { freezeSecMult: 1.35 } },
    { id: 'fl_lemon_grip', archetype: 'frost_lock', rarity: 'common', mods: { oilyCleanMult: 1.45, lemonGripMult: 1.45 } },
    { id: 'fl_soy_anchor', archetype: 'frost_lock', rarity: 'common', mods: { soySlowMult: 1.35 } },
    { id: 'fl_cold_steel', archetype: 'frost_lock', rarity: 'rare', mods: { iceDriftMult: 0.25, feverMult: 1.10 } },
    { id: 'fl_permafrost', archetype: 'frost_lock', rarity: 'rare', mods: { stainTtlMult: 1.40, freezeSlowBonus: 0.12 } },
    { id: 'fl_counter_spicy', archetype: 'frost_lock', rarity: 'rare', mods: { danceBreakMult: 1.20, scoreMult: 1.10 } },
    { id: 'fl_glacier_lock', archetype: 'frost_lock', rarity: 'legend', mods: { freezeSecMult: 1.55, stainTtlMult: 1.50, dodgeReflexMult: 0.80 } }
  ];

  var ACHIEVEMENT_DEFS = [
    { id: 'ach_first_chop', rewardCoins: 20, secret: false },
    { id: 'ach_first_blood', rewardCoins: 30, secret: false },
    { id: 'ach_first_tame', rewardCoins: 60, secret: true },
    { id: 'ach_board_shredder', rewardCoins: 45, secret: false },
    { id: 'ach_sleep_angler', rewardCoins: 50, secret: false },
    { id: 'ach_dance_breaker', rewardCoins: 80, secret: false },
    { id: 'ach_garlic_sneeze', rewardCoins: 35, secret: false },
    { id: 'ach_chili_chaos', rewardCoins: 40, secret: false },
    { id: 'ach_lemon_master', rewardCoins: 40, secret: false },
    { id: 'ach_salt_warden', rewardCoins: 40, secret: false },
    { id: 'ach_frost_keeper', rewardCoins: 45, secret: false },
    { id: 'ach_ink_detective', rewardCoins: 50, secret: false },
    { id: 'ach_wok_fog', rewardCoins: 65, secret: false },
    { id: 'ach_fever_10', rewardCoins: 45, secret: false },
    { id: 'ach_fever_20', rewardCoins: 90, secret: false },
    { id: 'ach_one_shot', rewardCoins: 75, secret: true },
    { id: 'ach_peaceful_chef', rewardCoins: 80, secret: true },
    { id: 'ach_stage_5', rewardCoins: 60, secret: false },
    { id: 'ach_stage_12', rewardCoins: 150, secret: false },
    { id: 'ach_all_tamed', rewardCoins: 260, secret: true },
    { id: 'ach_knives_3', rewardCoins: 50, secret: false },
    { id: 'ach_knives_8', rewardCoins: 160, secret: false },
    { id: 'ach_boards_4', rewardCoins: 120, secret: false },
    { id: 'ach_rogue_wave_3', rewardCoins: 55, secret: false },
    { id: 'ach_rogue_wave_6', rewardCoins: 110, secret: false },
    { id: 'ach_rogue_wave_12', rewardCoins: 220, secret: false },
    { id: 'ach_daily_clear', rewardCoins: 70, secret: false },
    { id: 'ach_versus_chef', rewardCoins: 60, secret: false },
    { id: 'ach_versus_fish', rewardCoins: 60, secret: false },
    { id: 'ach_sandbox_mad', rewardCoins: 40, secret: true },
    { id: 'ach_armor_breaker', rewardCoins: 55, secret: false },
    { id: 'ach_leek_disarm', rewardCoins: 55, secret: false },
    { id: 'ach_umbrella_flank', rewardCoins: 55, secret: false },
    { id: 'ach_spicy_invert', rewardCoins: 65, secret: false },
    { id: 'ach_watch_dance', rewardCoins: 55, secret: true },
    { id: 'ach_thousand_cuts', rewardCoins: 140, secret: true }
  ];

  function findById(list, id) {
    var i;
    for (i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return list[0];
  }

  function findByIdOrNull(list, id) {
    var i;
    for (i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return null;
  }

  function computeStageReward(opts) {
    var stageNum = clamp(opts.stageNum || 1, 1, 12);
    var stars = clamp(opts.stars || 1, 0, 3);
    var firstClear = !!opts.firstClear;
    var isTamed = !!opts.isTamed;
    var isReplay = !firstClear;
    var feverPieces = Math.min(opts.feverPieces || 0, 40);
    var wave = opts.wave || 0;
    var coinMult = typeof opts.coinMult === 'number' ? opts.coinMult : 1.0;
    var base = wave > 0 ? Math.floor(24 + Math.min(wave, 20) * 6.5) : (26 + stageNum * 8);
    var starBonus = stars * 10;
    var feverBonus = Math.floor(feverPieces * 1.1);
    var raw = base + starBonus + feverBonus + (isTamed ? 22 : 0);
    var mult = isReplay && wave === 0 ? 0.32 : 1.0;
    return Math.max(8, Math.floor(raw * mult * coinMult));
  }

  function buildPerkMods(perkIds) {
    var m = {
      gougeMult: 1.0, frictionMult: 1.0, gougeRadiusAdd: 0, saltMult: 1.0, waterResist: 1.0,
      chopLenMult: 1.0, scoreMult: 1.0, stunRadiusMult: 1.0, stunSecMult: 1.0, curiosityMult: 1.0,
      spicySecMult: 1.0, feverBonusSec: 0, autoIgniteFog: 0, aromaSlowBonus: 0, exposeMult: 1.0,
      feverMult: 1.0, sleepThresholdMult: 1.0, baitSpeedMult: 1.0, windupMult: 1.0, recoverMult: 1.0,
      ambushFeverBonus: 0, sleepIgnoreDefense: 0, tameMult: 1.0, dodgeReflexMult: 1.0, ambushScoreMult: 1.0,
      sliceScoreMult: 1.0, extraSliceChance: 0, comboScoreMult: 1.0, coinMult: 1.0, freezeSecMult: 1.0,
      oilyCleanMult: 1.0, lemonGripMult: 1.0, soySlowMult: 1.0, iceDriftMult: 1.0, stainTtlMult: 1.0,
      freezeSlowBonus: 0, danceBreakMult: 1.0
    };
    var i, p, k, val;
    for (i = 0; i < perkIds.length; i++) {
      p = findByIdOrNull(PERK_DEFS, perkIds[i]);
      if (!p || !p.mods) continue;
      for (k in p.mods) {
        if (!p.mods.hasOwnProperty(k)) continue;
        val = p.mods[k];
        if (k === 'gougeRadiusAdd' || k === 'feverBonusSec' || k === 'ambushFeverBonus' ||
            k === 'autoIgniteFog' || k === 'sleepIgnoreDefense' || k === 'aromaSlowBonus' ||
            k === 'freezeSlowBonus' || k === 'extraSliceChance') {
          m[k] += val;
        } else {
          m[k] *= val;
        }
      }
    }
    m.windupMult = Math.max(0.60, m.windupMult);
    m.recoverMult = Math.max(0.55, m.recoverMult);
    m.sleepThresholdMult = Math.max(0.45, m.sleepThresholdMult);
    m.dodgeReflexMult = Math.max(0.55, m.dodgeReflexMult);
    return m;
  }

  function makeZeroSpine() {
    var arr = [];
    var i;
    for (i = 0; i < SPINE_SEGS; i++) arr.push(0);
    return arr;
  }

  function createGame(config) {
    config = config || {};
    var mode = config.mode || 'story';
    if (mode !== 'story' && mode !== 'roguelike' && mode !== 'daily' && mode !== 'sandbox' && mode !== 'versus') {
      mode = 'story';
    }
    var dailyDateKey = config.dailyDateKey || getDailyDateKey();
    var dailyModifierId = mode === 'daily' ? getDailyModifierId(dailyDateKey) : null;
    var seed = typeof config.seed === 'number'
      ? config.seed
      : (mode === 'daily' ? hashString('DFC-DAILY-' + dailyDateKey) : Math.floor(Date.now() % 2147483647));
    var rng = makeRng(seed);

    var boardDef = findById(BOARD_DEFS, config.boardId || 'camphor_wood');
    var knifeDef = findById(KNIFE_DEFS, config.knifeId || 'iron_cleaver');
    var knifeMastery = clamp(Math.floor(Number(config.knifeMastery) || 0), 0, 3);
    var stageIndex = clamp(typeof config.stageIndex === 'number' ? config.stageIndex : 0, 0, STAGE_DEFS.length - 1);
    var stageDef = STAGE_DEFS[stageIndex];

    var dailyStages = [];
    var dailyStep = 0;
    if (mode === 'daily') {
      var dRng = makeRng(hashString('DFC-DAILY-' + dailyDateKey));
      var pool = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
      var pi, swapIdx, tmp;
      for (pi = pool.length - 1; pi > 0; pi--) {
        swapIdx = Math.floor(dRng() * (pi + 1));
        tmp = pool[pi]; pool[pi] = pool[swapIdx]; pool[swapIdx] = tmp;
      }
      dailyStages = [pool[0], pool[1], pool[2]];
      stageIndex = dailyStages[0];
      stageDef = STAGE_DEFS[stageIndex];
      var dailyBoards = ['camphor_wood', 'bluestone_slab', 'iron_hoop_stump', 'bamboo_drain'];
      boardDef = findById(BOARD_DEFS, config.boardId || dailyBoards[Math.floor(dRng() * dailyBoards.length)]);
    }

    var state = {
      mode: mode,
      phase: 'playing',
      firstClear: config.firstClear !== false,
      seed: seed,
      dailyDateKey: dailyDateKey,
      dailyModifierId: dailyModifierId,
      dailyStages: dailyStages,
      dailyStep: dailyStep,
      time: 0,
      playTime: 0,
      waveTimer: 0,
      waveTimeLimit: 40,
      hitstop: 0,
      shakeAmp: 0,
      shakeAngle: 0,
      boardId: boardDef.id,
      knifeId: knifeDef.id,
      knifeMastery: knifeMastery,
      stageIndex: stageIndex,
      stageId: stageDef.id,
      wave: mode === 'roguelike' ? (config.wave || 1) : 0,
      perkIds: (config.perkIds || []).slice(),
      perkChoices: [],
      mods: buildPerkMods(config.perkIds || []),
      roughnessGrid: new Float32Array(GRID_SIZE),
      gouges: [],
      gougeCount: 0,
      gougeVersion: 1,
      stains: [],
      stainVersion: 1,
      ingredients: [],
      ingPieces: [],
      nextEntityId: 1,
      fxEvents: [],
      score: 0,
      combo: 0,
      maxCombo: 0,
      comboTimer: 0,
      chops: 0,
      vegChops: 0,
      smashes: 0,
      woodMissCount: 0,
      hasPlayerActed: false,
      bambooPats: 0,
      fishHarmed: false,
      coins: 0,
      lastWaveReward: 0,
      danceBreaks: 0,
      dancesWatched: 0,
      sleepAmbushes: 0,
      parryBlocks: 0,
      puffedBounces: 0,
      armorClangs: 0,
      clonesPopped: 0,
      lemonCleans: 0,
      garlicStuns: 0,
      chiliBurns: 0,
      iceFreezes: 0,
      soyExposes: 0,
      aromaIgnites: 0,
      saltScatters: 0,
      fishHits: 0,
      bossMultiWave: false,
      extraFishes: [],
      bufferedAction: null,
      versusTimer: 0,
      versusMaxTimer: VERSUS_SURVIVE_SEC,
      versusTaunt: 0,
      versusTauntGoal: VERSUS_TAUNT_GOAL,
      versusRound: config.versusRound || 1,
      versusRoundScores: config.versusRoundScores ? { p1: config.versusRoundScores.p1 || 0, p2: config.versusRoundScores.p2 || 0 } : { p1: 0, p2: 0 },
      versusInput: { dx: 0, dy: 0, action: null },
      versusDashCooldown: 0,
      versusSplashCooldown: 0,
      versusTauntCooldown: 0,
      versusSeq: 0,
      cleaver: {
        x: 0, y: -185, z: 112, targetX: 0, targetY: -185, angle: -0.22,
        state: 'idle', stateTimer: 0, windupFrac: 0, slamFrac: 0,
        isSleeping: false, sleepTimer: 0, stillTimer: 0,
        pendingAction: null, slashArc: null, driftX: 0, driftY: 0,
        knifeId: knifeDef.id, wasAmbush: false
      },
      fish: null,
      fillets: [],
      fever: {
        active: false, timer: 0, maxTimer: 5.0, isSuper: false,
        scoreMult: 1.0, chops: 0, pieces: 0, triggeredByDanceBreak: false
      },
      tameTracker: {
        flavorsFed: {},
        flavorCount: 0,
        flavorCats: {},
        flavorCatCount: 0,
        sleepCycles: 0,
        rolesObserved: {},
        roleCount: 0,
        lastRoleVegChops: 0,
        lemonCleaned: false,
        iceCooled: false,
        soyCooled: false,
        shellKnocked: false,
        exposedOnce: false
      },
      statsFlags: {
        chiliSpeedUsed: false,
        spicyInverted: false,
        leekDisarmed: false,
        umbrellaFlanked: false,
        armorBroken: false,
        firstLethalChops: 0,
        aromaFogTriggered: false
      }
    };

    var armorDamagedOnStrike = false;

    function getMasteryScoreMult() {
      return 1 + (state.knifeMastery || 0) * 0.06;
    }

    function getMasterySpeedMult() {
      return Math.pow(0.95, state.knifeMastery || 0);
    }

    function resetBoardRoughness() {
      var i;
      var baseR = boardDef.baseRoughness;
      if (state.dailyModifierId === 'mod_slick') baseR = 0.01;
      for (i = 0; i < GRID_SIZE; i++) {
        state.roughnessGrid[i] = baseR;
      }
      state.gouges = [];
      state.gougeCount = 0;
      state.gougeVersion++;
      state.stains = [];
      state.stainVersion++;
    }

    function pushFx(ev) {
      if (state.fxEvents.length > 96) state.fxEvents.shift();
      state.fxEvents.push(ev);
    }

    function addShake(amp, angle) {
      if (amp > state.shakeAmp) {
        state.shakeAmp = amp;
        state.shakeAngle = typeof angle === 'number' ? angle : (rng() * Math.PI * 2);
      }
    }

    function cellIndexFromBoard(x, y) {
      var col = clamp(Math.floor((x + HALF_W) / BOARD_W * GRID_COLS), 0, GRID_COLS - 1);
      var row = clamp(Math.floor((y + HALF_H) / BOARD_H * GRID_ROWS), 0, GRID_ROWS - 1);
      return row * GRID_COLS + col;
    }

    function sampleRoughness(x, y) {
      var gridVal = state.roughnessGrid[cellIndexFromBoard(x, y)];
      var base = gridVal + boardDef.baseFriction * (state.dailyModifierId === 'mod_slick' ? 0.25 : 0.45);
      var extra = 0;
      var i, s, d, falloff;
      for (i = 0; i < state.stains.length; i++) {
        s = state.stains[i];
        d = dist(x, y, s.x, s.y);
        if (d <= s.r) {
          falloff = 1 - d / s.r * 0.35;
          if (s.type === 'salt') extra += 0.56 * boardDef.saltMult * state.mods.saltMult * s.strength * falloff;
          else if (s.type === 'lemon') extra += 0.26 * boardDef.saltMult * state.mods.lemonGripMult * s.strength * falloff;
          else if (s.type === 'soy') extra += 0.30 * boardDef.saltMult * state.mods.soySlowMult * s.strength * falloff;
          else if (s.type === 'water') extra -= 0.36 * s.strength * falloff;
          else if (s.type === 'ice') extra -= 0.12 * s.strength * falloff;
        }
      }
      return clamp(base * state.mods.frictionMult + extra, 0, 1);
    }

    function sampleStainsAt(x, y) {
      var hits = { chili: 0, lemon: 0, salt: 0, ice: 0, soy: 0, water: 0, aroma_fog: 0, tomato: 0 };
      var i, s, d, f;
      for (i = 0; i < state.stains.length; i++) {
        s = state.stains[i];
        d = dist(x, y, s.x, s.y);
        if (d <= s.r) {
          f = s.strength * clamp(1 - d / s.r * 0.25, 0.35, 1.0);
          if (f > hits[s.type]) hits[s.type] = f;
        }
      }
      return hits;
    }

    function isFishTrappedOrVulnerable(f) {
      if (!f) return true;
      if (f.stunTimer > 0 || f.frozenTimer > 0 || f.state === 'sleep_bait' ||
          (f.state === 'taunt_dance' && f.poseFreeze > 0)) return true;
      if (f.spicyTimer > 0 && f.specialMechanic !== 'chili_enrage') return true;
      var st = sampleStainsAt(f.x, f.y);
      if (st.aroma_fog > 0.18 || st.salt > 0.25 || st.ice > 0.22) return true;
      if (sampleRoughness(f.x, f.y) >= 0.68) return true;
      return false;
    }

    function addStain(type, x, y, r, ttl, strength) {
      var multTtl = state.mods.stainTtlMult;
      var rEff = r || 72;
      if (type === 'chili') {
        multTtl *= boardDef.chiliMult * (state.dailyModifierId === 'mod_spicy' ? 1.35 : 1.0);
        rEff *= boardDef.chiliRadiusMult * (state.dailyModifierId === 'mod_spicy' ? 1.2 : 1.0);
      }
      var maxT = (ttl || 9.0) * multTtl;
      var stain = {
        id: state.nextEntityId++,
        type: type,
        x: clamp(x, -HALF_W + 24, HALF_W - 24),
        y: clamp(y, -HALF_H + 24, HALF_H - 24),
        r: rEff,
        ttl: maxT,
        maxTtl: maxT,
        strength: clamp(typeof strength === 'number' ? strength : 1.0, 0.2, 1.8)
      };
      if (state.stains.length >= MAX_STAINS) state.stains.shift();
      state.stains.push(stain);
      state.stainVersion++;
      return stain;
    }

    function carveGouge(x, y, angle, len, boost, width) {
      var cx = clamp(x, -HALF_W + 18, HALF_W - 18);
      var cy = clamp(y, -HALF_H + 18, HALF_H - 18);
      var halfLen = len * 0.5;
      var dx = Math.cos(angle);
      var dy = Math.sin(angle);
      var effBoost = boost * boardDef.gougeMult * state.mods.gougeMult;
      var steps = 9;
      var rad = 1 + state.mods.gougeRadiusAdd;
      var s, f, px, py, col, row, dr, dc, cc, rr, idx, fall;

      for (s = 0; s <= steps; s++) {
        f = (s / steps) * 2 - 1;
        px = clamp(cx + dx * halfLen * f, -HALF_W + 12, HALF_W - 12);
        py = clamp(cy + dy * halfLen * f, -HALF_H + 12, HALF_H - 12);
        col = clamp(Math.floor((px + HALF_W) / BOARD_W * GRID_COLS), 0, GRID_COLS - 1);
        row = clamp(Math.floor((py + HALF_H) / BOARD_H * GRID_ROWS), 0, GRID_ROWS - 1);
        for (dr = -rad; dr <= rad; dr++) {
          for (dc = -rad; dc <= rad; dc++) {
            cc = col + dc; rr = row + dr;
            if (cc >= 0 && cc < GRID_COLS && rr >= 0 && rr < GRID_ROWS) {
              idx = rr * GRID_COLS + cc;
              fall = (dr === 0 && dc === 0) ? 1.0 : 0.40;
              state.roughnessGrid[idx] = clamp(state.roughnessGrid[idx] + effBoost * 0.18 * fall, 0, 1);
            }
          }
        }
      }

      if (state.gouges.length >= MAX_GOUGES) state.gouges.shift();
      state.gouges.push({
        id: state.nextEntityId++,
        x: cx, y: cy, angle: angle, len: len,
        depth: clamp(effBoost * 2.2, 0.3, 1.0),
        width: width || knifeDef.gougeWidth,
        boardId: boardDef.id
      });
      state.gougeCount++;
      state.gougeVersion++;
    }

    function applyBoardShockImpulse(cx, cy, radius, strength) {
      var i, ing, d, fall, nx, ny;
      for (i = 0; i < state.ingredients.length; i++) {
        ing = state.ingredients[i];
        if (ing.sliced) continue;
        d = dist(cx, cy, ing.x, ing.y);
        if (d <= radius) {
          fall = 1 - d / radius * 0.55;
          nx = d > 1 ? (ing.x - cx) / d : (rng() - 0.5);
          ny = d > 1 ? (ing.y - cy) / d : (rng() - 0.5);
          ing.vz = Math.max(ing.vz, (95 + rng() * 65) * strength * fall);
          ing.vx += nx * 55 * strength * fall;
          ing.vy += ny * 55 * strength * fall;
          ing.rotVel += (rng() - 0.5) * 9 * fall;
        }
      }
      for (i = 0; i < state.ingPieces.length; i++) {
        var pc = state.ingPieces[i];
        d = dist(cx, cy, pc.x, pc.y);
        if (d <= radius) {
          fall = 1 - d / radius * 0.5;
          pc.vz = Math.max(pc.vz, 120 * strength * fall);
        }
      }
      for (i = 0; i < state.fillets.length; i++) {
        var fl = state.fillets[i];
        d = dist(cx, cy, fl.x, fl.y);
        if (d <= radius * 1.1) {
          fall = 1 - d / (radius * 1.1) * 0.5;
          fl.vz = Math.max(fl.vz, 88 * strength * fall);
        }
      }
    }

    function washRoughness(x, y, r, amount) {
      var col0 = clamp(Math.floor((x - r + HALF_W) / BOARD_W * GRID_COLS), 0, GRID_COLS - 1);
      var col1 = clamp(Math.floor((x + r + HALF_W) / BOARD_W * GRID_COLS), 0, GRID_COLS - 1);
      var row0 = clamp(Math.floor((y - r + HALF_H) / BOARD_H * GRID_ROWS), 0, GRID_ROWS - 1);
      var row1 = clamp(Math.floor((y + r + HALF_H) / BOARD_H * GRID_ROWS), 0, GRID_ROWS - 1);
      var rr, cc, wx, wy, idx;
      var eff = amount * state.mods.waterResist;
      for (rr = row0; rr <= row1; rr++) {
        for (cc = col0; cc <= col1; cc++) {
          wx = (cc + 0.5) / GRID_COLS * BOARD_W - HALF_W;
          wy = (rr + 0.5) / GRID_ROWS * BOARD_H - HALF_H;
          if (dist(x, y, wx, wy) <= r) {
            idx = rr * GRID_COLS + cc;
            state.roughnessGrid[idx] = clamp(state.roughnessGrid[idx] - eff, boardDef.baseRoughness, 1);
          }
        }
      }
      addStain('water', x, y, r, 5.2 / boardDef.waterDrainMult, 1.0);
    }

    function spawnIngredient(type, x, y) {
      if (state.ingredients.length >= MAX_INGREDIENTS) {
        var evictIdx = -1, ei;
        for (ei = 0; ei < state.ingredients.length; ei++) {
          if (state.ingredients[ei].sliced) { evictIdx = ei; break; }
        }
        state.ingredients.splice(evictIdx >= 0 ? evictIdx : 0, 1);
      }
      var def = findById(ING_DEFS, type);
      var posX = typeof x === 'number' ? x : ((rng() - 0.5) * (BOARD_W - 130));
      var posY = typeof y === 'number' ? y : ((rng() - 0.5) * (BOARD_H - 190));
      var maxC = def.maxChops || 1;
      var item = {
        id: state.nextEntityId++,
        type: def.id,
        x: clamp(posX, -HALF_W + 52, HALF_W - 52),
        y: clamp(posY, -HALF_H + 68, HALF_H - 68),
        z: 0, vx: 0, vy: 0, vz: 0,
        r: def.r, hp: maxC, maxChops: maxC, chopsLeft: maxC, chopStage: 0, cutFrac: 1.0,
        tacticalFired: false, sliced: false, respawnTimer: 0,
        rot: rng() * Math.PI * 2, rotVel: 0, bobPhase: rng() * Math.PI * 2
      };
      state.ingredients.push(item);
      return item;
    }

    function populateStageIngredients(def) {
      state.ingredients = [];
      var list = (def.initialIngredients || ['scallion', 'tomato', 'garlic', 'chili', 'salt']).slice();
      if (state.dailyModifierId === 'mod_feast') {
        list = ['scallion', 'tomato', 'garlic', 'ginger', 'chili', 'lemon', 'salt', 'ice', 'soy_dish'];
      } else if (state.dailyModifierId === 'mod_spicy') {
        list.push('chili', 'chili');
      }
      /* Prominent, naturally scattered night-stall cutting-zone spots (wider sides avoid auto-dodge clips!) */
      var spots = [
        [-162, -206], [160, -196], [-178, 12], [176, 36],
        [-154, 206], [156, 202], [-18, -234], [22, 232], [-122, -104]
      ];
      var i, sx, sy;
      for (i = 0; i < list.length; i++) {
        sx = spots[i % spots.length][0] + (rng() - 0.5) * 20;
        sy = spots[i % spots.length][1] + (rng() - 0.5) * 20;
        spawnIngredient(list[i], sx, sy);
      }
    }

    /* Real board-unit physical cut vegetable pieces (halves, wedges, rings, cloves, slices, shards!) */
    function spawnIngPieces(type, x, y, angle, count, cutKind, baseR) {
      var def = findById(ING_DEFS, type);
      var refR = baseR || (def && def.r) || 28;
      var perpX = -Math.sin(angle);
      var perpY = Math.cos(angle);
      var i, side, spd, kind, pieceR;
      for (i = 0; i < count; i++) {
        side = (i % 2 === 0) ? 1 : -1;
        kind = cutKind || (type === 'scallion' || type === 'chili' ? 'ring' : (type === 'garlic' ? 'clove' : (type === 'ginger' ? 'slice' : (type === 'ice' ? 'shard' : (type === 'salt' ? 'grain' : 'wedge')))));
        spd = kind === 'half' ? (58 + rng() * 52) : (78 + rng() * 135);
        pieceR = kind === 'half' ? refR * 0.94 : (kind === 'wedge' ? refR * 0.78 : (kind === 'ring' ? refR * (0.70 + rng() * 0.22) : refR * (0.64 + rng() * 0.28)));
        if (state.ingPieces.length >= MAX_ING_PIECES) state.ingPieces.shift();
        state.ingPieces.push({
          id: state.nextEntityId++,
          type: type,
          cutKind: kind,
          rechopable: kind === 'half' && (type === 'tomato' || type === 'lemon' || type === 'garlic'),
          x: x + perpX * side * (kind === 'half' ? 14 : (5 + rng() * 10)),
          y: y + perpY * side * (kind === 'half' ? 14 : (5 + rng() * 10)),
          z: 10 + rng() * 16,
          vx: perpX * side * spd + (rng() - 0.5) * 55,
          vy: perpY * side * spd + (rng() - 0.5) * 55,
          vz: kind === 'half' ? (125 + rng() * 75) : (145 + rng() * 125),
          rot: angle + (kind === 'half' ? (side > 0 ? 0.25 : Math.PI - 0.25) : rng() * Math.PI * 2),
          rotVel: (rng() - 0.5) * (kind === 'half' ? 7.5 : 15.0),
          size: pieceR,
          r: pieceR,
          half: i % 2,
          ttl: 18.0 + rng() * 7.0,
          maxTtl: 25.0
        });
      }
    }

    function emitQuip(kind, ttl) {
      var f = state.fish;
      if (!f) return;
      f.quipEvent = { id: state.nextEntityId++, kind: kind, index: Math.floor(rng() * 12), ttl: ttl || 1.9 };
    }

    function createFishEntity(def, waveScale, isCompanion) {
      var scale = waveScale || 1.0;
      var oilyBase = def.oilyFactor + (state.dailyModifierId === 'mod_slick' ? 0.35 : 0);
      var tauntBase = def.tauntFreq * (state.dailyModifierId === 'mod_dance' ? 1.9 : 1.0);
      return {
        id: state.nextEntityId++,
        stageId: def.id,
        stageIndex: def.stageNum - 1,
        nameKey: def.id,
        isCompanion: !!isCompanion,
        x: isCompanion ? (rng() < 0.5 ? -105 : 105) : (rng() - 0.5) * 70,
        y: isCompanion ? -40 : (65 + rng() * 55),
        z: isCompanion ? 24 : 38,
        vx: (rng() < 0.5 ? -1 : 1) * def.baseSpeed * 0.52,
        vy: -def.baseSpeed * 0.22,
        vz: isCompanion ? 150 : 210,
        angle: -Math.PI * 0.5,
        pitch: -0.42,
        roll: 0.45,
        rollVel: 8.5,
        sideSign: 1,
        coilTimer: 0,
        headArch: 0.85,
        tailArch: 0.95,
        flopPulse: 1.0,
        flopCooldown: 0.35 + rng() * 0.35,
        mouthOpen: 0.25,
        finFlare: 0.4,
        headLift: 0.2,
        radius: isCompanion ? def.radius * 0.86 : def.radius,
        length: isCompanion ? def.length * 0.86 : def.length,
        baseSpeed: def.baseSpeed * (1 + (scale - 1) * 0.08),
        dodgeReflex: clamp(def.dodgeReflex * state.mods.dodgeReflexMult * (1 + (scale - 1) * 0.025), 0.24, 0.985),
        dodgeDist: def.dodgeDist,
        dodgeCooldownMax: Math.max(0.075, def.dodgeCooldown / (1 + (scale - 1) * 0.03)),
        dodgeTimer: 0,
        guaranteedFirstDodge: (!isCompanion && (def.specialMechanic === 'tutorial_agile' || def.stageNum >= 4)),
        oilyFactor: oilyBase,
        oily: oilyBase > 0.40 ? 1.0 : 0.0,
        curiosityRate: def.curiosityRate * state.mods.curiosityMult,
        tauntFreq: clamp(tauntBase, 0.15, 0.95),
        specialMechanic: def.specialMechanic,
        bossPhase: (def.bossHp || 1) > 1 ? 1 : 0,
        bossHp: isCompanion ? 1 : (def.bossHp || (def.specialMechanic === 'destiny_finale' ? 3 : 1)),
        bossMaxHp: isCompanion ? 1 : (def.bossHp || (def.specialMechanic === 'destiny_finale' ? 3 : 1)),
        state: def.specialMechanic === 'pot_armor' ? 'armored' : 'swim',
        expression: 'smug',
        prop: def.defaultProp,
        hasProp: !!def.defaultProp,
        poseFreeze: 0,
        danceTimer: 0,
        danceCycleCount: 0,
        danceCooldown: def.specialMechanic === 'dance_taunt' ? 1.5 : (3.6 + rng() * 2.0),
        roleShiftTimer: 3.4,
        roleIndex: 0,
        puffTimer: 0,
        puffCooldown: 2.3,
        armorHp: def.specialMechanic === 'pot_armor' ? 2 : 0,
        leekIntact: def.specialMechanic === 'leek_parry',
        umbrellaIntact: def.specialMechanic === 'umbrella_splash',
        splashCooldown: 4.0,
        cloneCooldown: 4.8,
        stunTimer: 0,
        spicyTimer: 0,
        frozenTimer: 0,
        exposedTimer: 0,
        spicy: false,
        frozen: false,
        exposed: false,
        curiosity: 0,
        tauntPoints: 0,
        tauntGoal: VERSUS_TAUNT_GOAL,
        tameProgress: 0,
        tameGoal: def.tameGoal,
        baitStepTimer: 0,
        wanderTimer: 0.7 + rng() * 1.0,
        wanderAngle: rng() * Math.PI * 2,
        turnVel: 0,
        prevAngle: -Math.PI * 0.5,
        swimPhase: rng() * Math.PI * 2,
        colorTheme: {
          primary: def.colorTheme.primary,
          secondary: def.colorTheme.secondary,
          belly: def.colorTheme.belly,
          fin: def.colorTheme.fin,
          accent: def.colorTheme.accent,
          iridescent: def.colorTheme.iridescent
        },
        spineAngles: makeZeroSpine(),
        spinePitch: makeZeroSpine(),
        clones: [],
        footprints: [],
        footprintTimer: 0,
        quipEvent: null
      };
    }

    function loadStage(idx, waveNum) {
      stageIndex = clamp(idx, 0, STAGE_DEFS.length - 1);
      stageDef = STAGE_DEFS[stageIndex];
      state.stageIndex = stageIndex;
      state.stageId = stageDef.id;
      if (typeof waveNum === 'number') state.wave = waveNum;
      state.phase = 'playing';
      state.waveTimer = 0;
      state.bossMultiWave = state.mode === 'roguelike' && state.wave > 0 && state.wave % 3 === 0;
      state.waveTimeLimit = state.bossMultiWave ? 52 : 42;
      state.fillets = [];
      state.ingPieces = [];
      state.extraFishes = [];
      state.bufferedAction = null;
      state.woodMissCount = 0;
      state.bambooPats = 0;
      if (state.mode !== 'daily' || state.dailyStep === 0) {
        state.fishHarmed = false;
      }
      state.fever = {
        active: false, timer: 0, maxTimer: 5.0, isSuper: false,
        scoreMult: 1.0, chops: 0, pieces: 0, triggeredByDanceBreak: false
      };
      state.tameTracker = {
        flavorsFed: {}, flavorCount: 0, flavorCats: {}, flavorCatCount: 0,
        sleepCycles: 0, rolesObserved: {}, roleCount: 0, lastRoleVegChops: state.vegChops,
        lemonCleaned: false, iceCooled: false, soyCooled: false, shellKnocked: false, exposedOnce: false
      };
      state.hitstop = 0;
      state.shakeAmp = 0;
      state.cleaver.state = 'idle';
      state.cleaver.stateTimer = 0;
      state.cleaver.isSleeping = false;
      state.cleaver.sleepTimer = 0;
      state.cleaver.stillTimer = 0;
      state.cleaver.x = 0;
      state.cleaver.y = -185;
      state.cleaver.targetX = 0;
      state.cleaver.targetY = -185;
      state.cleaver.z = 112;
      state.cleaver.slashArc = null;
      state.cleaver.pendingAction = null;
      state.versusTimer = 0;
      state.versusTaunt = 0;

      resetBoardRoughness();
      populateStageIngredients(stageDef);
      var waveScale = state.wave > 0 ? (1 + (state.wave - 1) * 0.10) : 1.0;
      state.fish = createFishEntity(stageDef, waveScale, false);

      /* Real duo companion boss on every 3rd Roguelike wave! */
      if (state.bossMultiWave) {
        var compIdx = (stageIndex + 4) % STAGE_DEFS.length;
        state.extraFishes.push(createFishEntity(STAGE_DEFS[compIdx], waveScale * 0.85, true));
      }
    }

    function spawnShadowClones(count) {
      var f = state.fish;
      if (!f || f.exposedTimer > 0) return;
      f.clones = [];
      var i, ang, d;
      for (i = 0; i < count; i++) {
        ang = (Math.PI * 2 * i / count) + rng() * 0.9;
        d = 95 + rng() * 55;
        f.clones.push({
          id: state.nextEntityId++,
          x: clamp(f.x + Math.cos(ang) * d, -HALF_W + 50, HALF_W - 50),
          y: clamp(f.y + Math.sin(ang) * d, -HALF_H + 60, HALF_H - 60),
          angle: f.angle + (rng() - 0.5) * 0.8,
          vx: (rng() - 0.5) * 180,
          vy: (rng() - 0.5) * 180,
          spineAngles: makeZeroSpine(),
          ttl: 5.5,
          alpha: 0.72
        });
      }
    }

    function finishTameVictory() {
      var f = state.fish;
      if (!f) return;
      f.state = 'tamed';
      f.expression = 'happy';
      emitQuip('tamed', 3.0);
      var reward = computeStageReward({
        stageNum: stageDef.stageNum, stars: 3, firstClear: state.firstClear,
        isTamed: true, feverPieces: 0, wave: state.wave, coinMult: state.mods.coinMult
      });
      state.lastWaveReward = reward;
      state.coins += reward;
      state.score += Math.floor((420 + stageDef.stageNum * 80) * state.mods.scoreMult * getMasteryScoreMult());
      pushFx({ type: 'tame_chime', x: f.x, y: f.y, power: 1.0 });

      if (state.mode === 'daily' && state.dailyStep < state.dailyStages.length - 1) {
        state.dailyStep++;
        loadStage(state.dailyStages[state.dailyStep], 0);
        return;
      }
      if (state.mode === 'roguelike') {
        state.perkChoices = pickThreePerks(rng, state.perkIds);
        state.phase = 'perk_draft';
      } else {
        state.phase = 'victory_tamed';
      }
    }

    function getFlavorCategory(ingType) {
      if (ingType === 'scallion') return 'scallion';
      if (ingType === 'garlic') return 'garlic';
      if (ingType === 'ginger') return 'ginger';
      if (ingType === 'lemon') return 'citrus';
      return null;
    }

    function addTameProgress(amount, ctx) {
      var f = state.fish;
      if (!f || state.phase !== 'playing' || state.mode === 'versus') return;
      ctx = ctx || {};
      var eff = amount * state.mods.tameMult * (knifeDef.nonLethalStrip && ctx.kind !== 'gentle' ? 1.25 : 1.0);
      if (ctx.kind === 'gentle') {
        eff = Math.min(14, amount);
      }
      var cond = stageDef.tameCondition;
      var tr = state.tameTracker;

      if (ctx.kind === 'chase_penalize' && cond === 'feed_scallions') {
        f.tameProgress = Math.max(0, f.tameProgress - 16);
        return;
      }
      if (ctx.ingType && !tr.flavorsFed[ctx.ingType]) {
        tr.flavorsFed[ctx.ingType] = true;
        tr.flavorCount++;
      }
      if (ctx.ingType) {
        var fCat = getFlavorCategory(ctx.ingType);
        if (fCat && !tr.flavorCats[fCat]) {
          tr.flavorCats[fCat] = true;
          tr.flavorCatCount++;
        }
      }

      /* Enforce per-stage tameCondition rules honestly */
      if (cond === 'cool_down_tame') {
        if (ctx.ingType === 'chili') {
          f.tameProgress = Math.max(0, f.tameProgress - 14);
          return;
        }
        if (ctx.ingType === 'ice') tr.iceCooled = true;
        if (ctx.ingType === 'soy_dish' || ctx.ingType === 'lemon') tr.soyCooled = true;
        if (!(tr.iceCooled || tr.soyCooled) && ctx.kind !== 'gentle') eff *= 0.35;
      } else if (cond === 'lemon_clean_tame') {
        if (ctx.ingType === 'lemon') tr.lemonCleaned = true;
        if (!tr.lemonCleaned && ctx.kind !== 'gentle') eff *= 0.45;
      } else if (cond === 'sleep_peace') {
        if (ctx.kind === 'sleep_cycle') tr.sleepCycles++;
        else if (ctx.kind !== 'gentle') eff *= 0.55;
      } else if (cond === 'watch_dance') {
        if (ctx.kind === 'dance_done') eff *= 1.35;
        else if (ctx.kind !== 'gentle') eff *= 0.5;
      } else if (cond === 'expose_peace') {
        if (ctx.ingType === 'ginger' || ctx.ingType === 'soy_dish') tr.exposedOnce = true;
        if (!tr.exposedOnce && ctx.kind !== 'gentle') eff *= 0.5;
      } else if (cond === 'disarm_gentle') {
        tr.leekReady = !!(state.statsFlags.leekDisarmed && !state.fishHarmed);
        if (!tr.leekReady && ctx.kind !== 'gentle') eff = 0;
      } else if (cond === 'share_rain_tame') {
        if (ctx.ingType === 'salt') tr.saltReady = true;
        if (!tr.saltReady && ctx.kind !== 'gentle') eff *= 0.35;
      } else if (cond === 'knock_shell_tame') {
        if (ctx.ingType === 'garlic') tr.garlicReady = true;
        if ((!tr.shellKnocked || !tr.garlicReady) && ctx.kind !== 'gentle') eff *= 0.25;
      } else if (cond === 'lantern_reunion') {
        if ((tr.flavorCatCount || 0) < 4 && ctx.kind !== 'gentle') {
          eff *= 0.35;
          if (f.tameProgress + eff >= f.tameGoal) {
            eff = Math.max(0, f.tameGoal - 1 - f.tameProgress);
          }
        }
      } else if (cond === 'applaud_roles') {
        if (ctx.kind !== 'gentle' && state.vegChops <= 0) {
          eff = 0;
        } else if (ctx.role) {
          if (state.vegChops <= (tr.lastRoleVegChops || 0)) {
            eff = 0;
          } else {
            tr.lastRoleVegChops = state.vegChops;
            if (!tr.rolesObserved[ctx.role]) {
              tr.rolesObserved[ctx.role] = true;
              tr.roleCount++;
            }
          }
        } else if (ctx.ingType && f.prop && !tr.rolesObserved[f.prop]) {
          tr.rolesObserved[f.prop] = true;
          tr.roleCount++;
          tr.lastRoleVegChops = state.vegChops;
          eff += 8;
        }
      }

      f.tameProgress = clamp(f.tameProgress + eff, 0, f.tameGoal);
      if (!ctx.silent && eff > 1) {
        pushFx({ type: 'tame_tick', x: f.x, y: f.y, power: eff / f.tameGoal });
      }
      if (f.tameProgress >= f.tameGoal) {
        finishTameVictory();
      }
    }

    function inferPartType(t0, t1) {
      if (t0 <= 0.02 && t1 >= 0.98) return 'mid';
      if (t0 <= 0.04) return 'head';
      if (t1 >= 0.96) return 'tail';
      return 'mid';
    }

    function makeFillet(f, t0, t1, x, y, z, vx, vy, vz, angle, side) {
      var partType = inferPartType(t0, t1);
      var midT = (t0 + t1) * 0.5;
      var radScale = partType === 'head' ? 0.96 : (partType === 'tail' ? 0.72 : (0.76 + Math.sin(midT * Math.PI) * 0.24));
      return {
        id: state.nextEntityId++,
        fishIndex: f.stageIndex,
        stageId: f.stageId,
        partType: partType,
        t0: t0, t1: t1,
        x: x, y: y, z: z,
        vx: vx, vy: vy, vz: vz,
        rx: (rng() - 0.5) * 0.3,
        ry: (rng() - 0.5) * 0.3,
        rz: angle,
        vrx: (rng() - 0.5) * 7,
        vry: (rng() - 0.5) * 7,
        vrz: side * (2.5 + rng() * 3.2),
        radius: f.radius * radScale,
        thickness: Math.max(12, (t1 - t0) * f.length),
        colorTheme: {
          primary: f.colorTheme.primary,
          secondary: f.colorTheme.secondary,
          belly: f.colorTheme.belly,
          fin: f.colorTheme.fin,
          accent: f.colorTheme.accent,
          iridescent: f.colorTheme.iridescent
        }
      };
    }

    function triggerFever(hitX, hitY, hitAngle, interruptedDance) {
      var f = state.fish;
      var isSuper = !!interruptedDance;
      var stageTighten = state.mode === 'story' ? clamp(state.stageIndex * 0.06, 0, 0.72) : 0;
      var baseDur = (isSuper ? 7.0 : (5.0 - stageTighten)) + (state.dailyModifierId === 'mod_fever' ? 2.0 : 0);
      var dur = baseDur + state.mods.feverBonusSec + (state.cleaver.wasAmbush ? state.mods.ambushFeverBonus : 0);
      var knifeFeverMult = knifeDef.feverMult;
      if (knifeDef.stunFeverMult && (f.stunTimer > 0 || state.garlicStuns > 0)) {
        knifeFeverMult = Math.max(knifeFeverMult, knifeDef.stunFeverMult);
      }
      if (knifeDef.aromaFeverMult && (state.aromaIgnites > 0 || state.statsFlags.aromaFogTriggered || f.spicyTimer > 0 || state.vegChops > 0)) {
        knifeFeverMult = Math.max(knifeFeverMult, knifeDef.aromaFeverMult);
      }
      var scoreMult = (isSuper ? 2.0 : 1.0) *
                      knifeFeverMult *
                      state.mods.feverMult *
                      (isSuper ? state.mods.danceBreakMult : 1.0) *
                      (state.cleaver.wasAmbush ? state.mods.ambushScoreMult * (state.dailyModifierId === 'mod_zen' ? 1.45 : 1.0) : 1.0);

      state.hitstop = 0.08;
      addShake(isSuper ? 18 : 13, hitAngle);
      state.phase = 'fever';
      state.fishHarmed = true;
      f.state = 'sliced';
      f.expression = 'dizzy';
      f.clones = [];
      state.extraFishes = [];
      state.fever.active = true;
      state.fever.timer = dur;
      state.fever.maxTimer = dur;
      state.fever.isSuper = isSuper;
      state.fever.scoreMult = scoreMult;
      state.fever.chops = 1;
      state.fever.triggeredByDanceBreak = isSuper;
      state.fishHits++;
      if (!state.statsFlags.firstLethalChops) state.statsFlags.firstLethalChops = state.chops;

      /* Anatomical initial split: head + optional mid steak(s) + forked tail! */
      var cosA = Math.cos(f.angle);
      var sinA = Math.sin(f.angle);
      var perpX = -Math.sin(hitAngle);
      var perpY = Math.cos(hitAngle);
      state.fillets = [];

      var cx = clamp(f.x, -95, 95);
      var cy = clamp(f.y, -135, 135);
      if (knifeDef.extraInitialFillets > 0) {
        state.fillets.push(makeFillet(f, 0.0, 0.34, cx - cosA * 38, cy - sinA * 38, 12, perpX * -55, perpY * -55, 150, f.angle, -1));
        state.fillets.push(makeFillet(f, 0.34, 0.66, cx, cy, 16, perpX * 12, perpY * 12, 175, f.angle, 1));
        state.fillets.push(makeFillet(f, 0.66, 1.0, cx + cosA * 38, cy + sinA * 38, 12, perpX * 55, perpY * 55, 150, f.angle, 1));
      } else {
        state.fillets.push(makeFillet(f, 0.0, 0.48, cx - cosA * 28, cy - sinA * 28, 12, perpX * -58, perpY * -58, 150, f.angle, -1));
        state.fillets.push(makeFillet(f, 0.48, 1.0, cx + cosA * 28, cy + sinA * 28, 12, perpX * 58, perpY * 58, 150, f.angle, 1));
      }
      state.fever.pieces = state.fillets.length;

      var baseHitScore = isSuper ? 440 : 240;
      if (state.cleaver.wasAmbush) {
        state.sleepAmbushes++;
        baseHitScore += 120;
        pushFx({ type: 'sleep_ambush', x: hitX, y: hitY, angle: hitAngle, power: 1.0 });
      }
      state.score += Math.floor(baseHitScore * state.mods.scoreMult * scoreMult * getMasteryScoreMult() * 0.65);
      state.combo++;
      if (state.combo > state.maxCombo) state.maxCombo = state.combo;
      state.comboTimer = 3.0;
      emitQuip('hit', 1.8);
      if (isSuper) {
        state.danceBreaks++;
        pushFx({ type: 'dance_break', x: hitX, y: hitY, angle: hitAngle, power: 1.0, isSuper: true });
      } else {
        pushFx({ type: 'slice_fish', x: hitX, y: hitY, angle: hitAngle, power: 1.0 });
      }
    }

    function sliceFilletsAlong(ax, ay, bx, by, cutAngle, countChop) {
      var slicedCount = 0;
      var newlySplitCount = 0;
      var i, fl, check, newList = [];
      var perpX = -Math.sin(cutAngle);
      var perpY = Math.cos(cutAngle);
      var extraSplit = state.mods.extraSliceChance > 0 && rng() < state.mods.extraSliceChance;
      var fishLen = state.fish ? state.fish.length : 132;
      var midX = (ax + bx) * 0.5;
      var midY = (ay + by) * 0.5;

      /* Smart slight aim nudge during Fever so frantic taps always feel juicy & hit */
      var nudgeTarget = null;
      var bestD = 160;
      for (i = 0; i < state.fillets.length; i++) {
        fl = state.fillets[i];
        var dm = dist(midX, midY, fl.x, fl.y);
        if (dm < bestD) { bestD = dm; nudgeTarget = fl; }
      }
      var effAx = ax, effAy = ay, effBx = bx, effBy = by;
      if (nudgeTarget && bestD > 30) {
        var nx = (nudgeTarget.x - midX) * 0.65;
        var ny = (nudgeTarget.y - midY) * 0.65;
        effAx += nx; effAy += ny; effBx += nx; effBy += ny;
      }

      for (i = 0; i < state.fillets.length; i++) {
        fl = state.fillets[i];
        check = segToPointDist(fl.x, fl.y, effAx, effAy, effBx, effBy);
        var hitRad = Math.max(58, fl.radius * 1.45 + fl.thickness * 0.48 + 20);
        var canSplit = (fl.t1 - fl.t0) > 0.018 && newlySplitCount < 6;

        if (check.dist <= hitRad && canSplit) {
          slicedCount++;
          newlySplitCount++;
          var tMid = lerp(fl.t0, fl.t1, clamp(0.46 + (rng() - 0.5) * 0.14, 0.34, 0.66));
          var parentType = fl.partType || 'mid';
          var parts = [
            { t0: fl.t0, t1: tMid, side: -1, partType: parentType === 'head' ? 'head' : 'mid' },
            { t0: tMid, t1: fl.t1, side: 1, partType: parentType === 'tail' ? 'tail' : 'mid' }
          ];
          var pi, pp, child;
          for (pi = 0; pi < parts.length; pi++) {
            pp = parts[pi];
            child = {
              id: state.nextEntityId++,
              fishIndex: fl.fishIndex,
              stageId: fl.stageId,
              partType: pp.partType,
              t0: pp.t0, t1: pp.t1,
              x: fl.x + perpX * pp.side * (6 + rng() * 5),
              y: fl.y + perpY * pp.side * (6 + rng() * 5),
              z: Math.max(fl.z, 8) + 5,
              vx: clamp(fl.vx * 0.35 + perpX * pp.side * (55 + rng() * 48) - fl.x * 0.35, -180, 180),
              vy: clamp(fl.vy * 0.35 + perpY * pp.side * (55 + rng() * 48) - fl.y * 0.35, -180, 180),
              vz: 105 + rng() * 80,
              rx: fl.rx, ry: fl.ry, rz: fl.rz,
              vrx: (rng() - 0.5) * 9, vry: (rng() - 0.5) * 9, vrz: pp.side * (2.5 + rng() * 4),
              radius: fl.radius * 0.96,
              thickness: Math.max(10, (pp.t1 - pp.t0) * fishLen),
              colorTheme: fl.colorTheme
            };
            newList.push(child);
          }
          /* ts_twin_echo spawns a REAL extra tumbling bonus mid-steak fillet! */
          if (extraSplit && (state.fillets.length + newList.length) < MAX_FILLETS) {
            var bonusFillet = makeFillet(
              state.fish || { stageIndex: fl.fishIndex, stageId: fl.stageId, radius: fl.radius, length: fishLen, colorTheme: fl.colorTheme },
              0.42, 0.58, fl.x, fl.y, Math.max(fl.z, 12) + 8,
              (rng() - 0.5) * 95, (rng() - 0.5) * 95, 165, cutAngle, 1
            );
            bonusFillet.partType = 'mid';
            newList.push(bonusFillet);
          }
        } else {
          if (check.dist <= hitRad) {
            fl.vz = Math.max(fl.vz, 95 + rng() * 55);
            fl.vx += clamp(-fl.x * 0.5 + (rng() - 0.5) * 60, -140, 140);
            fl.vy += clamp(-fl.y * 0.5 + (rng() - 0.5) * 60, -140, 140);
            fl.vrx += (rng() - 0.5) * 7;
            fl.vry += (rng() - 0.5) * 7;
            slicedCount++;
          }
          newList.push(fl);
        }
      }

      if (newList.length > MAX_FILLETS) {
        /* Evict smallest/oldest tiny shavings first while keeping head/tail intact */
        while (newList.length > MAX_FILLETS) {
          var dropIdx = -1, minSpan = 999, ni, span;
          for (ni = 0; ni < newList.length; ni++) {
            span = newList[ni].t1 - newList[ni].t0;
            if (span < minSpan && newList[ni].partType === 'mid') {
              minSpan = span; dropIdx = ni;
            }
          }
          if (dropIdx < 0) dropIdx = 0;
          newList.splice(dropIdx, 1);
        }
      }
      state.fillets = newList;
      var primarySlash = (countChop !== false);
      if (primarySlash) state.fever.chops++;
      if (slicedCount > 0) {
        state.fever.pieces = Math.max(state.fever.pieces + (newlySplitCount > 0 ? Math.min(newlySplitCount, 3) : 0), state.fillets.length);
        if (primarySlash) {
          state.combo += Math.min(slicedCount, 2);
          if (state.combo > state.maxCombo) state.maxCombo = state.combo;
        }
        state.comboTimer = 2.6;
        var effSlices = Math.min(slicedCount, 3) + Math.max(0, slicedCount - 3) * 0.2;
        var comboFactor = knifeDef.comboGougeBonus ? 0.019 : 0.015;
        var gougeMult = knifeDef.comboGougeBonus
          ? (1 + Math.min(state.gougeCount, 40) * 0.006)
          : (knifeDef.gougeScoreBonus ? (1 + Math.min(state.gougeCount, 40) * 0.005) : 1.0);
        var pts = Math.floor(effSlices * 14 * knifeDef.sliceBonus * state.mods.sliceScoreMult *
                             Math.min(state.fever.scoreMult, 3.6) * Math.min(state.mods.scoreMult, 1.65) *
                             gougeMult * getMasteryScoreMult() * (primarySlash ? 1.0 : 0.42) *
                             (1 + Math.min(state.combo, 28) * comboFactor * state.mods.comboScoreMult));
        state.score += pts;
        pushFx({
          type: 'slice_fish', x: midX, y: midY, angle: cutAngle,
          power: Math.min(1.5, 0.7 + slicedCount * 0.25), isSuper: state.fever.isSuper
        });
        addShake(Math.min(10, 4 + slicedCount * 1.4), cutAngle);
      } else {
        pushFx({ type: 'chop_wood', x: midX, y: midY, angle: cutAngle, power: 0.45 });
      }
    }

    function applyIngredientReaction(ing, hitX, hitY, angle, isSmash) {
      var def = findById(ING_DEFS, ing.type);
      var f = state.fish;
      var firstHit = !ing.tacticalFired;
      ing.tacticalFired = true;
      ing.chopStage = (ing.chopStage || 0) + 1;
      ing.chopsLeft = Math.max(0, (ing.chopsLeft || 1) - (isSmash ? 2 : 1));
      ing.cutFrac = clamp((ing.chopsLeft || 0) / Math.max(1, ing.maxChops || 1), 0.24, 1.0);
      state.vegChops++;

      /* Authentic multi-stage progressive chopping: halves -> wedges, stalks -> crisp rings! */
      if (ing.type === 'tomato') {
        if (isSmash) {
          spawnIngPieces('tomato', ing.x, ing.y, angle, 4, 'wedge', def.r);
        } else {
          spawnIngPieces('tomato', ing.x, ing.y, angle, 2, 'half', def.r);
        }
        ing.chopsLeft = 0;
        ing.sliced = true;
      } else if (ing.type === 'lemon') {
        if (isSmash) {
          spawnIngPieces('lemon', ing.x, ing.y, angle, 4, 'wedge', def.r);
        } else {
          spawnIngPieces('lemon', ing.x, ing.y, angle, 2, 'half', def.r);
        }
        ing.chopsLeft = 0;
        ing.sliced = true;
      } else if (ing.type === 'garlic') {
        if (isSmash || ing.chopsLeft <= 0) {
          spawnIngPieces('garlic', ing.x, ing.y, angle, isSmash ? 7 : 4, 'clove', def.r);
          ing.chopsLeft = 0;
          ing.sliced = true;
        } else {
          spawnIngPieces('garlic', ing.x, ing.y, angle, 2, 'half', def.r);
          ing.chopsLeft = 0;
          ing.sliced = true;
        }
      } else if (ing.type === 'scallion') {
        /* Generous scattering of crisp green-and-white chopped scallion rings (撒葱花!) */
        spawnIngPieces('scallion', ing.x, ing.y, angle, isSmash ? 9 : 6, 'ring', def.r);
        if (ing.chopsLeft <= 0) ing.sliced = true;
        else {
          ing.vz = Math.max(ing.vz || 0, 95);
          ing.vx += (rng() - 0.5) * 65;
          ing.vy += (rng() - 0.5) * 65;
          ing.rotVel += (rng() - 0.5) * 7.5;
        }
      } else if (ing.type === 'chili') {
        spawnIngPieces('chili', ing.x, ing.y, angle, isSmash ? 5 : 3, 'ring', def.r);
        if (ing.chopsLeft <= 0) ing.sliced = true;
        else {
          ing.vz = Math.max(ing.vz || 0, 105);
          ing.vx += (rng() - 0.5) * 70;
          ing.vy += (rng() - 0.5) * 70;
          ing.rotVel += (rng() - 0.5) * 8.5;
        }
      } else if (ing.type === 'ginger') {
        spawnIngPieces('ginger', ing.x, ing.y, angle, isSmash ? 4 : 2, 'slice', def.r);
        if (ing.chopsLeft <= 0) ing.sliced = true;
        else {
          ing.vz = Math.max(ing.vz || 0, 88);
          ing.rotVel += (rng() - 0.5) * 6.5;
        }
      } else if (ing.type === 'ice') {
        spawnIngPieces('ice', ing.x, ing.y, angle, isSmash ? 6 : 4, 'shard', def.r);
        if (ing.chopsLeft <= 0) ing.sliced = true;
        else {
          ing.vz = Math.max(ing.vz || 0, 110);
          ing.vx += (rng() - 0.5) * 90;
          ing.vy += (rng() - 0.5) * 90;
        }
      } else if (ing.type === 'salt') {
        spawnIngPieces('salt', ing.x, ing.y, angle, isSmash ? 9 : 6, 'grain', def.r);
        ing.sliced = true;
      } else {
        spawnIngPieces(ing.type, ing.x, ing.y, angle, isSmash ? 6 : 4, 'slice', def.r);
        ing.sliced = true;
      }

      if (ing.sliced) {
        ing.respawnTimer = state.mode === 'sandbox' ? 5.0 : 9.5;
      }

      /* Tactile crisp vegetable-cutting micro-hitstop + board kick */
      state.hitstop = Math.max(state.hitstop, isSmash ? 0.032 : 0.020);
      addShake(isSmash ? 6.5 : 3.2, angle);
      pushFx({ type: 'veg_chop', x: ing.x, y: ing.y, angle: angle, ingType: ing.type, power: isSmash ? 1.25 : 0.95 });

      if (def.stainType) {
        var sR = def.stainR * (isSmash ? 1.28 : 1.0) * (ing.type === 'chili' && knifeDef.id === 'garlic_smasher' ? 1.35 : 1.0);
        addStain(def.stainType, ing.x, ing.y, sR, def.stainTtl, isSmash ? 1.25 : 1.0);
      }

      if (!firstHit && ing.type !== 'scallion' && ing.type !== 'chili') {
        state.score += Math.floor((isSmash ? 24 : 18) * state.mods.scoreMult * getMasteryScoreMult());
        return;
      }

      if ((knifeDef.aromaIgnite || state.mods.autoIgniteFog > 0) &&
          (ing.type === 'scallion' || ing.type === 'chili' || ing.type === 'garlic')) {
        addStain('aroma_fog', ing.x, ing.y, 134, 7.5, 1.1);
        state.aromaIgnites++;
        state.statsFlags.aromaFogTriggered = true;
        pushFx({ type: 'aroma_ignite', x: ing.x, y: ing.y, power: 1.0 });
      } else if (ing.type === 'chili' || ing.type === 'scallion') {
        var nearFog = false, si, pc;
        for (si = 0; si < state.ingPieces.length; si++) {
          pc = state.ingPieces[si];
          if ((ing.type === 'chili' && pc.type === 'scallion') || (ing.type === 'scallion' && pc.type === 'chili')) {
            if (dist(ing.x, ing.y, pc.x, pc.y) < 115) { nearFog = true; break; }
          }
        }
        if (nearFog) {
          addStain('aroma_fog', ing.x, ing.y, 122, 6.5, 0.95);
          state.aromaIgnites++;
          state.statsFlags.aromaFogTriggered = true;
          pushFx({ type: 'aroma_ignite', x: ing.x, y: ing.y, power: 0.9 });
        }
      }

      /* Apply reaction to main fish (and any companion boss fish) ONLY while playing (not during Fever!) */
      if (state.phase !== 'playing') {
        state.score += Math.floor((isSmash ? 30 : 20) * state.mods.scoreMult * getMasteryScoreMult());
        return;
      }
      var targets = f ? [f].concat(state.extraFishes) : [];
      var ti;
      for (ti = 0; ti < targets.length; ti++) {
        var tf = targets[ti];
        if (!tf || state.phase !== 'playing') continue;
        var dFish = dist(ing.x, ing.y, tf.x, tf.y);
        if (ing.type === 'scallion') {
          tf.curiosity = clamp(tf.curiosity + def.curiosityBoost * tf.curiosityRate, 0, 100);
          if (tf.state === 'swim' && tf.curiosity >= 38) {
            tf.state = 'curious'; tf.expression = 'alert';
            if (!tf.isCompanion) emitQuip('ignored', 1.6);
          }
          if (!tf.isCompanion) addTameProgress(def.tameBoost * (dFish < 165 ? 1.2 : 0.9), { ingType: 'scallion' });
        } else if (ing.type === 'garlic') {
          var effRad = def.stunRadius * state.mods.stunRadiusMult * (isSmash ? knifeDef.smashBonus : 1.0);
          if (ti === 0) pushFx({ type: 'garlic_smash', x: ing.x, y: ing.y, power: isSmash ? 1.3 : 1.0 });
          if (dFish <= effRad) {
            var wasDance = tf.state === 'taunt_dance';
            tf.stunTimer = Math.max(tf.stunTimer, def.stunSec * state.mods.stunSecMult * (isSmash ? 1.25 : 1.0));
            tf.puffTimer = 0;
            tf.vz = Math.max(tf.vz, 165);
            if (tf.armorHp > 0 && isSmash && !armorDamagedOnStrike) {
              armorDamagedOnStrike = true;
              tf.armorHp = Math.max(0, tf.armorHp - 1);
              if (tf.armorHp <= 0) {
                tf.hasProp = false; tf.prop = null;
                state.statsFlags.armorBroken = true;
                state.tameTracker.shellKnocked = true;
              }
              pushFx({ type: 'armor_clang', x: tf.x, y: tf.y, power: 1.25 });
            }
            if (tf.leekIntact) {
              tf.leekIntact = false; tf.hasProp = false; tf.prop = null;
              state.statsFlags.leekDisarmed = true;
            }
            tf.state = wasDance ? 'taunt_dance' : 'stunned';
            if (wasDance) tf.poseFreeze = 0.85;
            tf.expression = 'dizzy';
            if (!tf.isCompanion) { state.garlicStuns++; emitQuip('dodge', 1.4); }
          }
          if (!tf.isCompanion) addTameProgress(def.tameBoost * 0.7, { ingType: 'garlic' });
        } else if (ing.type === 'ginger') {
          if (dFish <= def.exposeRadius) {
            tf.exposedTimer = Math.max(tf.exposedTimer, def.exposeSec * state.mods.exposeMult);
            if (tf.clones.length > 0) {
              state.clonesPopped += tf.clones.length;
              tf.clones = [];
              pushFx({ type: 'clone_pop', x: tf.x, y: tf.y, power: 1.0 });
            }
          }
          if (!tf.isCompanion) addTameProgress(def.tameBoost, { ingType: 'ginger' });
        } else if (ing.type === 'chili') {
          var chiliRad = def.stainR * (knifeDef.id === 'garlic_smasher' ? 2.1 : 1.55);
          if (dFish <= chiliRad) {
            tf.spicyTimer = Math.max(tf.spicyTimer, def.spicySec * state.mods.spicySecMult);
            if (tf.specialMechanic !== 'chili_enrage') {
              if (tf.state === 'taunt_dance') tf.poseFreeze = 0.90;
              if (!tf.isCompanion) { state.chiliBurns++; emitQuip('spicy', 1.6); }
              tf.vz = Math.max(tf.vz, 195);
            }
            if (ti === 0) pushFx({ type: 'chili_burn', x: ing.x, y: ing.y, power: 1.0 });
          }
          if (!tf.isCompanion) addTameProgress(def.tameBoost * 0.6, { ingType: 'chili' });
        } else if (ing.type === 'lemon') {
          if (dFish <= def.stainR * 1.7 && tf.oily > 0) {
            tf.oily = Math.max(0, tf.oily - 0.9 * state.mods.oilyCleanMult);
            state.lemonCleans++;
            pushFx({ type: 'lemon_clean', x: ing.x, y: ing.y, power: 1.0 });
          }
          if (!tf.isCompanion) addTameProgress(def.tameBoost, { ingType: 'lemon' });
        } else if (ing.type === 'salt') {
          if (ti === 0) { state.saltScatters++; pushFx({ type: 'salt_scatter', x: ing.x, y: ing.y, power: 1.0 }); }
          if (!tf.isCompanion) addTameProgress(def.tameBoost, { ingType: 'salt' });
        } else if (ing.type === 'ice') {
          if (dFish <= def.stainR * 1.65) {
            if (tf.specialMechanic === 'chili_enrage' && tf.spicyTimer > 0) {
              state.statsFlags.spicyInverted = true;
            }
            tf.frozenTimer = Math.max(tf.frozenTimer, def.freezeSec * state.mods.freezeSecMult);
            tf.spicyTimer = Math.max(0, tf.spicyTimer - 1.5);
            tf.expression = 'panic';
            if (!tf.isCompanion) { state.iceFreezes++; emitQuip('frozen', 1.6); }
            pushFx({ type: 'ice_freeze', x: ing.x, y: ing.y, power: 1.0 });
          }
          if (!tf.isCompanion) addTameProgress(def.tameBoost, { ingType: 'ice' });
        } else if (ing.type === 'soy_dish') {
          if (dFish <= def.stainR * 1.9) {
            if (tf.specialMechanic === 'chili_enrage' && tf.spicyTimer > 0) {
              state.statsFlags.spicyInverted = true;
              tf.spicyTimer = Math.max(0, tf.spicyTimer - 1.5);
            }
            tf.exposedTimer = Math.max(tf.exposedTimer, def.exposeSec * state.mods.exposeMult);
            if (tf.clones.length > 0) {
              state.clonesPopped += tf.clones.length;
              tf.clones = [];
              pushFx({ type: 'clone_pop', x: tf.x, y: tf.y, power: 1.0 });
              if (!tf.isCompanion) state.soyExposes++;
            }
          }
          if (ti === 0) pushFx({ type: 'soy_spill', x: ing.x, y: ing.y, power: 1.0 });
          if (!tf.isCompanion) addTameProgress(def.tameBoost, { ingType: 'soy_dish' });
        } else if (ing.type === 'tomato') {
          tf.curiosity = clamp(tf.curiosity + (def.curiosityBoost || 28) * tf.curiosityRate, 0, 100);
          if (tf.state === 'swim' && tf.curiosity >= 38) {
            tf.state = 'curious'; tf.expression = 'alert';
            if (!tf.isCompanion) emitQuip('ignored', 1.6);
          }
          if (!tf.isCompanion) addTameProgress(def.tameBoost, { ingType: 'tomato' });
        }
      }

      /* Stage 3 Golden Carp gets curious on ANY ingredient chop */
      if (f && f.specialMechanic === 'curious_narcissist' && f.state === 'swim') {
        f.curiosity = clamp(f.curiosity + 35, 0, 100);
        if (f.curiosity >= 35) {
          f.state = 'curious'; f.expression = 'alert'; emitQuip('ignored', 1.6);
        }
      }

      state.score += Math.floor((isSmash ? 36 : 24) * state.mods.scoreMult * getMasteryScoreMult());
    }

    function scoreDodgeLandingHazard(px, py, fishRad) {
      var pen = 0, i, ing, d, clearR;
      if (Math.abs(px) > HALF_W - BOARD_MARGIN - fishRad - 10) pen += 120;
      if (Math.abs(py) > HALF_H - BOARD_MARGIN - fishRad - 10) pen += 120;
      for (i = 0; i < state.ingredients.length; i++) {
        ing = state.ingredients[i];
        if (ing.sliced) continue;
        if (ing.type !== 'garlic' && ing.type !== 'ice' && ing.type !== 'chili' &&
            ing.type !== 'salt' && ing.type !== 'lemon') continue;
        clearR = ing.r + fishRad + 48;
        d = dist(px, py, ing.x, ing.y);
        if (d < clearR) {
          pen += (clearR - d) * 3.0;
        }
      }
      return pen;
    }

    function fishReactDodge(bladeAx, bladeAy, bladeBx, bladeBy, targetingIng) {
      var f = state.fish;
      if (!f || state.phase !== 'playing' || state.mode === 'versus') return;
      /* Allow Stage 5 to rhythmically side-step bare-blade chops during taunt_dance
         UNLESS inside 0.85s poseFreeze window, stunned, spiced, or frozen! */
      var dancingSideStep = (f.state === 'taunt_dance' && f.specialMechanic === 'dance_taunt' &&
                             f.poseFreeze <= 0 && f.stunTimer <= 0 && f.spicyTimer <= 0 && f.frozenTimer <= 0);
      if (f.state === 'stunned' || f.state === 'sliced' || f.state === 'tamed' || f.state === 'sleep_bait') return;
      if (f.state === 'taunt_dance' && !dancingSideStep) return;

      var check = segToPointDist(f.x, f.y, bladeAx, bladeAy, bladeBx, bladeBy);
      if (check.dist > f.radius + 96) return;

      var guaranteed = f.guaranteedFirstDodge;
      if (!guaranteed && f.dodgeTimer > 0) return;

      var rough = sampleRoughness(f.x, f.y);
      var stains = sampleStainsAt(f.x, f.y);
      var vulnerable = isFishTrappedOrVulnerable(f);
      var effReflex = f.dodgeReflex;
      var stageTough = f.stageIndex >= 3 ? 0.32 : 0.44;
      if (vulnerable) effReflex -= 0.24;
      effReflex -= rough * stageTough;
      if (f.frozenTimer > 0 || stains.ice > 0.22) effReflex -= 0.56;
      if (f.spicyTimer > 0 && f.specialMechanic !== 'chili_enrage') effReflex -= 0.58;
      if (stains.aroma_fog > 0.18) effReflex -= 0.46;
      if (stains.salt > 0.22) effReflex -= 0.34;
      if (knifeDef.noisePanic > 0) effReflex -= 0.20 * knifeDef.noisePanic;
      if (f.state === 'curious') effReflex -= 0.52;
      if (f.oily > 0.35) effReflex += 0.10 * f.oily;
      effReflex = guaranteed ? 1.0 : (dancingSideStep ? clamp(effReflex, 0.72, 0.96) : clamp(effReflex, 0.06, 0.998));

      if (!guaranteed && rng() > effReflex) return;
      if (guaranteed) f.guaranteedFirstDodge = false;

      var abx = bladeBx - bladeAx;
      var aby = bladeBy - bladeAy;
      var abLen = Math.max(0.001, Math.sqrt(abx * abx + aby * aby));
      var nx = -aby / abLen;
      var ny = abx / abLen;
      var side = ((f.x - check.cx) * nx + (f.y - check.cy) * ny) >= 0 ? 1 : -1;
      if (f.spicyTimer > 0 && f.specialMechanic !== 'chili_enrage') {
        side = rng() < 0.5 ? -1 : 1;
      }

      /* Ingredient-avoidance steering: prefer empty board space away from garlic/ice/chili! */
      var dashScale = clamp(1.0 - rough * 0.55 - (f.frozenTimer > 0 ? 0.45 : 0) + (f.oily > 0.3 ? 0.2 : 0), 0.28, 1.40);
      if (f.specialMechanic === 'chili_enrage' && f.spicyTimer > 0) dashScale += 0.30;
      var evadeKick = guaranteed ? 64 : (vulnerable ? 10 : 52 * dashScale);
      var cand1X = clamp(f.x + nx * side * (evadeKick + 44), -HALF_W + BOARD_MARGIN + f.radius, HALF_W - BOARD_MARGIN - f.radius);
      var cand1Y = clamp(f.y + ny * side * (evadeKick + 44), -HALF_H + BOARD_MARGIN + f.radius, HALF_H - BOARD_MARGIN - f.radius);
      var cand2X = clamp(f.x - nx * side * (evadeKick + 44), -HALF_W + BOARD_MARGIN + f.radius, HALF_W - BOARD_MARGIN - f.radius);
      var cand2Y = clamp(f.y - ny * side * (evadeKick + 44), -HALF_H + BOARD_MARGIN + f.radius, HALF_H - BOARD_MARGIN - f.radius);
      var dirX = nx * side;
      var dirY = ny * side;
      if (!guaranteed && scoreDodgeLandingHazard(cand2X, cand2Y, f.radius) + 18 < scoreDodgeLandingHazard(cand1X, cand1Y, f.radius)) {
        side = -side;
        dirX = nx * side;
        dirY = ny * side;
      }
      /* Apply slight tangent bias away from nearest garnish hazard so fish steer into open wood */
      var bi, bing, bd, bpx = 0, bpy = 0;
      for (bi = 0; bi < state.ingredients.length; bi++) {
        bing = state.ingredients[bi];
        if (bing.sliced) continue;
        if (bing.type !== 'garlic' && bing.type !== 'ice' && bing.type !== 'chili') continue;
        bd = dist(f.x + dirX * evadeKick, f.y + dirY * evadeKick, bing.x, bing.y);
        if (bd < bing.r + f.radius + 64 && bd > 0.1) {
          bpx += ((f.x + dirX * evadeKick) - bing.x) / bd;
          bpy += ((f.y + dirY * evadeKick) - bing.y) / bd;
        }
      }
      if (bpx * bpx + bpy * bpy > 0.04) {
        var mixX = dirX + bpx * 0.55;
        var mixY = dirY + bpy * 0.55;
        var mixLen = Math.max(0.001, Math.sqrt(mixX * mixX + mixY * mixY));
        dirX = mixX / mixLen;
        dirY = mixY / mixLen;
      }

      var burstVel = clamp(f.dodgeDist * 5.2, 480, 760) * dashScale * (vulnerable ? 0.52 : 1.0);
      f.x = clamp(f.x + dirX * evadeKick, -HALF_W + BOARD_MARGIN + f.radius, HALF_W - BOARD_MARGIN - f.radius);
      f.y = clamp(f.y + dirY * evadeKick, -HALF_H + BOARD_MARGIN + f.radius, HALF_H - BOARD_MARGIN - f.radius);
      /* If pinned against a board rim, push slightly inward along blade axis so corner-trapping raw misses fails */
      if (!vulnerable && (Math.abs(f.x) > HALF_W - BOARD_MARGIN - f.radius - 8)) {
        f.y = clamp(f.y + (f.y > 0 ? -42 : 42), -HALF_H + BOARD_MARGIN + f.radius, HALF_H - BOARD_MARGIN - f.radius);
      }
      f.z = clamp(Math.max(f.z, guaranteed ? 32 : (vulnerable ? 10 : 26)), 0, 215);
      f.vx = dirX * burstVel + (rng() - 0.5) * 65;
      f.vy = dirY * burstVel + (rng() - 0.5) * 65;
      /* Acrobatic mid-air dodge leap + full 360° barrel-roll flip! */
      f.vz = Math.max(f.vz, (vulnerable ? 190 : 325) * clamp(dashScale, 0.65, 1.35));
      f.rollVel = side * (vulnerable ? 9.5 : (15.5 + rng() * 6.0));
      f.sideSign = -f.sideSign;
      f.pitch = -0.68;
      f.headArch = 1.25;
      f.tailArch = 1.35;
      f.flopPulse = 1.0;
      f.mouthOpen = 1.0;
      f.finFlare = 1.0;
      if (dancingSideStep) {
        f.state = 'taunt_dance';
        f.expression = 'dance';
        f.dodgeTimer = Math.max(f.dodgeCooldownMax, 0.14);
        f.justDodgedGuard = 0.22;
      } else {
        f.state = 'dodge';
        f.expression = 'alert';
        f.dodgeTimer = f.dodgeCooldownMax;
        f.justDodgedGuard = (!vulnerable || guaranteed) ? 0.16 : 0;
      }
      f.angle = Math.atan2(f.vy, f.vx);
      pushFx({ type: 'dodge', x: f.x, y: f.y, angle: f.angle, power: dashScale });
      emitQuip(dancingSideStep ? 'taunt' : 'dodge', 1.75);
      if (stageDef.tameCondition === 'feed_scallions' && !targetingIng) {
        addTameProgress(0, { kind: 'chase_penalize' });
      }
    }

    function executeStrike(x, y, angle, isSmash) {
      armorDamagedOnStrike = false;
      var len = (isSmash ? 98 : knifeDef.chopLen) * state.mods.chopLenMult;
      var slashes = [];
      if (knifeDef.doubleSlash && !isSmash) {
        slashes.push({ x: x, y: y, angle: angle + 0.34, len: len });
        slashes.push({ x: x, y: y, angle: angle - 0.34, len: len });
      } else {
        slashes.push({ x: x, y: y, angle: angle, len: len });
      }

      state.cleaver.slashArc = {
        x: x, y: y, angle: angle, len: len, ttl: 0.22,
        doubleSlash: knifeDef.doubleSlash && !isSmash
      };

      if (state.phase === 'fever') {
        /* Fever ALSO carves realistic wood scars, bounces nearby items, AND chops any veggies in the blade's path! */
        var fi, slf, fdx, fdy, fIngHit = false;
        var fGougeBoost = knifeDef.gougeBoost * (isSmash ? 0.72 : 0.95);
        for (fi = 0; fi < slashes.length; fi++) {
          slf = slashes[fi];
          carveGouge(slf.x, slf.y, slf.angle, slf.len, fGougeBoost, knifeDef.gougeWidth);
        }
        applyBoardShockImpulse(x, y, isSmash ? 190 : 145, isSmash ? 1.25 : 0.82);

        for (fi = 0; fi < state.ingredients.length; fi++) {
          var fIng = state.ingredients[fi];
          if (fIng.sliced) continue;
          var fHit = false;
          for (var fsi = 0; fsi < slashes.length; fsi++) {
            slf = slashes[fsi];
            fdx = Math.cos(slf.angle) * slf.len * 0.5;
            fdy = Math.sin(slf.angle) * slf.len * 0.5;
            if (segToPointDist(fIng.x, fIng.y, slf.x - fdx, slf.y - fdy, slf.x + fdx, slf.y + fdy).dist <= fIng.r + (isSmash ? 36 : 22)) {
              fHit = true; break;
            }
          }
          if (fHit) {
            applyIngredientReaction(fIng, x, y, angle, isSmash);
            fIngHit = true;
          }
        }
        for (fi = state.ingPieces.length - 1; fi >= 0; fi--) {
          var fHalf = state.ingPieces[fi];
          if (!fHalf.rechopable) continue;
          var fHalfHit = false;
          for (var fhi = 0; fhi < slashes.length; fhi++) {
            slf = slashes[fhi];
            fdx = Math.cos(slf.angle) * slf.len * 0.5;
            fdy = Math.sin(slf.angle) * slf.len * 0.5;
            if (segToPointDist(fHalf.x, fHalf.y, slf.x - fdx, slf.y - fdy, slf.x + fdx, slf.y + fdy).dist <= (fHalf.size || 24) + 16) {
              fHalfHit = true; break;
            }
          }
          if (fHalfHit) {
            var fSub = fHalf.type === 'garlic' ? 'clove' : 'wedge';
            var fpx = fHalf.x, fpy = fHalf.y, fpt = fHalf.type, fps = fHalf.size || 26;
            state.ingPieces.splice(fi, 1);
            spawnIngPieces(fpt, fpx, fpy, angle, isSmash ? 3 : 2, fSub, fps);
            if (fpt === 'tomato') addStain('tomato', fpx, fpy, 62, 9.0, 0.85);
            if (fpt === 'lemon') addStain('lemon', fpx, fpy, 64, 9.0, 0.85);
            pushFx({ type: 'veg_chop', x: fpx, y: fpy, angle: angle, ingType: fpt, power: 0.9 });
            state.score += Math.floor(16 * state.mods.scoreMult);
            fIngHit = true;
          }
        }

        for (fi = 0; fi < slashes.length; fi++) {
          slf = slashes[fi];
          fdx = Math.cos(slf.angle) * slf.len * 0.5;
          fdy = Math.sin(slf.angle) * slf.len * 0.5;
          sliceFilletsAlong(slf.x - fdx, slf.y - fdy, slf.x + fdx, slf.y + fdy, slf.angle, fi === 0);
        }
        return;
      }

      if (state.phase !== 'playing') return;

      /* Carve gouge & trigger radial board shockwave that bounces nearby ingredients */
      var gougeBoost = knifeDef.gougeBoost * (isSmash ? 0.65 : 1.0);
      var si;
      for (si = 0; si < slashes.length; si++) {
        carveGouge(slashes[si].x, slashes[si].y, slashes[si].angle, slashes[si].len, gougeBoost, knifeDef.gougeWidth);
      }
      applyBoardShockImpulse(x, y, isSmash ? 185 : 135, isSmash ? 1.25 : 0.72);

      /* Hit intact / partially-chopped ingredients (tighter collateral margin when tap targets fish!) */
      var ii, ing, hitAnyIng = false;
      var dTapToFish = state.fish ? dist(x, y, state.fish.x, state.fish.y) : 9999;
      for (ii = 0; ii < state.ingredients.length; ii++) {
        ing = state.ingredients[ii];
        if (ing.sliced) continue;
        var dTapToIng = dist(x, y, ing.x, ing.y);
        var isCollateral = !isSmash && state.fish && dTapToFish < dTapToIng;
        var ingMargin = isSmash ? 36 : (isCollateral ? 6 : 22);
        var hitIng = false;
        for (si = 0; si < slashes.length; si++) {
          var sl = slashes[si];
          var dx = Math.cos(sl.angle) * sl.len * 0.5;
          var dy = Math.sin(sl.angle) * sl.len * 0.5;
          if (segToPointDist(ing.x, ing.y, sl.x - dx, sl.y - dy, sl.x + dx, sl.y + dy).dist <= ing.r + ingMargin) {
            hitIng = true; break;
          }
        }
        if (hitIng) {
          applyIngredientReaction(ing, x, y, angle, isSmash);
          hitAnyIng = true;
        }
      }

      /* Also allow re-chopping large veggie halves (tomato halves, lemon halves, garlic halves -> juicy wedges/cloves!) */
      for (ii = state.ingPieces.length - 1; ii >= 0; ii--) {
        var pcHalf = state.ingPieces[ii];
        if (!pcHalf.rechopable) continue;
        var hitHalf = false;
        for (si = 0; si < slashes.length; si++) {
          var slh = slashes[si];
          var dxh = Math.cos(slh.angle) * slh.len * 0.5;
          var dyh = Math.sin(slh.angle) * slh.len * 0.5;
          if (segToPointDist(pcHalf.x, pcHalf.y, slh.x - dxh, slh.y - dyh, slh.x + dxh, slh.y + dyh).dist <= (pcHalf.size || 24) + 16) {
            hitHalf = true; break;
          }
        }
        if (hitHalf) {
          var subKind = pcHalf.type === 'garlic' ? 'clove' : 'wedge';
          var px0 = pcHalf.x, py0 = pcHalf.y, pType = pcHalf.type, pSz = pcHalf.size || 26;
          state.ingPieces.splice(ii, 1);
          spawnIngPieces(pType, px0, py0, angle, isSmash ? 3 : 2, subKind, pSz);
          if (pType === 'tomato') addStain('tomato', px0, py0, 62, 9.0, 0.85);
          if (pType === 'lemon') addStain('lemon', px0, py0, 64, 9.0, 0.85);
          pushFx({ type: 'veg_chop', x: px0, y: py0, angle: angle, ingType: pType, power: 0.9 });
          state.hitstop = Math.max(state.hitstop, 0.018);
          addShake(2.8, angle);
          state.score += Math.floor(16 * state.mods.scoreMult);
          hitAnyIng = true;
        }
      }

      var f = state.fish;
      if (!f) return;

      /* Radial shockwave stun */
      var shockR = (knifeDef.stunRadius + boardDef.shockwaveBonus) * (isSmash ? 1.5 : 1.0) * state.mods.stunRadiusMult;
      var dToFish = dist(x, y, f.x, f.y);
      if (dToFish <= shockR && f.state !== 'stunned' && f.state !== 'taunt_dance') {
        if (isSmash || knifeDef.id === 'garlic_smasher' || knifeDef.id === 'heavy_bone' || boardDef.shockwaveBonus > 0) {
          if (f.armorHp > 0 && (knifeDef.armorBreak || isSmash) && !armorDamagedOnStrike) {
            armorDamagedOnStrike = true;
            f.armorHp = Math.max(0, f.armorHp - 1);
            if (f.armorHp <= 0) {
              f.hasProp = false; f.prop = null;
              state.statsFlags.armorBroken = true;
              state.tameTracker.shellKnocked = true;
            }
            pushFx({ type: 'armor_clang', x: f.x, y: f.y, power: 1.2 });
          }
          if (f.state === 'puffed' && (isSmash || knifeDef.id === 'garlic_smasher')) {
            f.puffTimer = 0; f.state = 'stunned'; f.stunTimer = 0.85 * state.mods.stunSecMult;
          } else if (isSmash && shockR >= 75) {
            f.state = 'stunned'; f.stunTimer = Math.max(f.stunTimer, 0.65 * state.mods.stunSecMult);
            f.vz = Math.max(f.vz, 175);
          }
        }
      }

      /* Hit shadow clones */
      var ci;
      for (ci = f.clones.length - 1; ci >= 0; ci--) {
        if (dist(x, y, f.clones[ci].x, f.clones[ci].y) <= f.radius + 36) {
          pushFx({ type: 'clone_pop', x: f.clones[ci].x, y: f.clones[ci].y, power: 0.9 });
          f.clones.splice(ci, 1);
          state.clonesPopped++;
        }
      }

      /* Hit companion fish in Roguelike duo boss wave first */
      for (ci = state.extraFishes.length - 1; ci >= 0; ci--) {
        var ef = state.extraFishes[ci];
        if (dist(x, y, ef.x, ef.y) <= ef.radius + 34) {
          pushFx({ type: 'slice_fish', x: ef.x, y: ef.y, angle: angle, power: 0.85 });
          state.score += 180;
          state.extraFishes.splice(ci, 1);
        }
      }

      /* Direct hit check against main fish */
      var directHit = false;
      for (si = 0; si < slashes.length; si++) {
        var sld = slashes[si];
        var dxd = Math.cos(sld.angle) * sld.len * 0.5;
        var dyd = Math.sin(sld.angle) * sld.len * 0.5;
        if (segToPointDist(f.x, f.y, sld.x - dxd, sld.y - dyd, sld.x + dxd, sld.y + dyd).dist <= f.radius + (isSmash ? 15 : 10)) {
          directHit = true; break;
        }
      }
      if (directHit && f.justDodgedGuard > 0) {
        directHit = false;
      }

      if (!directHit) {
        if (!hitAnyIng) {
          state.woodMissCount++;
          /* Golden Carp curiosity from ANY away-from-fish board chop! */
          if (f.specialMechanic === 'curious_narcissist' && dToFish > 95) {
            f.curiosity = clamp(f.curiosity + 28, 0, 100);
            if (f.curiosity >= 35 && f.state === 'swim') {
              f.state = 'curious'; f.expression = 'alert'; emitQuip('ignored', 1.7);
            }
          } else if (state.woodMissCount % 2 === 0 && !f.quipEvent) {
            emitQuip('dodge', 1.65);
          }
          pushFx({
            type: isSmash || knifeDef.id === 'heavy_bone' ? 'chop_heavy' : 'chop_wood',
            x: x, y: y, angle: angle, power: isSmash ? 1.05 : 0.9, boardId: boardDef.id
          });
          /* Nearby wood slam catapults the fish into a dramatic tumbling mid-air flip-flop! */
          if (dToFish < 205 && f.state !== 'stunned' && f.state !== 'tamed') {
            f.vz = Math.max(f.vz, 255 + (205 - dToFish) * 0.65);
            f.flopPulse = 1.0;
            f.rollVel = (f.x >= x ? 1 : -1) * (13.5 + rng() * 5.0);
            f.sideSign = -f.sideSign;
            f.pitch = -0.62;
            f.headArch = 1.30;
            f.tailArch = 1.35;
            f.mouthOpen = 1.0;
            f.finFlare = 1.0;
            pushFx({ type: 'splash', x: f.x, y: f.y, power: 0.72 });
          }
          addShake(isSmash ? 9 : (knifeDef.id === 'heavy_bone' ? 7 : 4.5), angle);
          state.hitstop = Math.max(state.hitstop, 0.028);
        }
        return;
      }

      /* Stage 3 Golden Carp penalizes chasing directly at it */
      if (stageDef.tameCondition === 'feed_scallions' && !knifeDef.nonLethalStrip) {
        addTameProgress(0, { kind: 'chase_penalize' });
      }

      /* Versus 1v1 smashAt is stun-only (non-lethal) so players can safely smash garlic near the fish */
      if (state.mode === 'versus' && isSmash) {
        f.state = 'stunned';
        f.stunTimer = Math.max(f.stunTimer, 0.65 * state.mods.stunSecMult);
        f.expression = 'dizzy';
        f.vz = Math.max(f.vz, 175);
        pushFx({ type: 'garlic_smash', x: f.x, y: f.y, power: 1.0 });
        addShake(7, angle);
        return;
      }

      var bypassDef = state.cleaver.wasAmbush && state.mods.sleepIgnoreDefense > 0;

      /* Stage 9 Pot-Lid Armor (true 2-hit iron shell; stun does NOT phase through armor!) */
      if (f.armorHp > 0 && !bypassDef) {
        if (knifeDef.armorBreak || isSmash) {
          if (!armorDamagedOnStrike) {
            armorDamagedOnStrike = true;
            f.armorHp = Math.max(0, f.armorHp - 1);
          }
          if (f.armorHp <= 0) {
            f.hasProp = false; f.prop = null;
            f.state = 'stunned'; f.stunTimer = 0.85 * state.mods.stunSecMult;
            f.expression = 'panic'; f.vz = Math.max(f.vz, 210);
            state.statsFlags.armorBroken = true;
            state.tameTracker.shellKnocked = true;
          } else {
            f.vx = -Math.cos(f.angle) * 220;
            f.vy = -Math.sin(f.angle) * 220;
            f.vz = Math.max(f.vz, 195);
            f.rollVel = 12.0;
          }
          pushFx({ type: 'armor_clang', x: f.x, y: f.y, power: 1.3 });
          addShake(11, angle);
          return;
        }
        state.armorClangs++;
        f.vx = -Math.cos(f.angle) * 160;
        f.vy = -Math.sin(f.angle) * 160;
        f.vz = Math.max(f.vz, 130);
        pushFx({ type: 'armor_clang', x: f.x, y: f.y, power: 0.85 });
        addShake(6, angle);
        return;
      }

      /* Stage 4 Puffer spikes */
      if (f.state === 'puffed' && !bypassDef && f.stunTimer <= 0 && !state.cleaver.wasAmbush) {
        state.puffedBounces++;
        f.vx = (f.x - x) * 2.8;
        f.vy = (f.y - y) * 2.8;
        f.vz = Math.max(f.vz, 155);
        pushFx({ type: 'puffed_bounce', x: f.x, y: f.y, power: 1.0 });
        addShake(7, angle);
        return;
      }

      /* Stage 6 Leek Sword parry */
      if (f.leekIntact && f.prop === 'leek_sword' && f.stunTimer <= 0 && !bypassDef) {
        var attackFromFront = Math.abs(angleDiff(Math.atan2(y - f.y, x - f.x), f.angle)) < 1.18;
        if (attackFromFront && !isSmash && knifeDef.id !== 'heavy_bone') {
          state.parryBlocks++; f.state = 'parry';
          pushFx({ type: 'parry_block', x: f.x, y: f.y, angle: angle, power: 0.9 });
          addShake(6, angle);
          return;
        }
        f.leekIntact = false; f.hasProp = false; f.prop = null;
        state.statsFlags.leekDisarmed = true;
        if (attackFromFront && (isSmash || knifeDef.id === 'heavy_bone')) {
          f.vz = Math.max(f.vz, 185);
          f.rollVel = 12.0;
          pushFx({ type: 'parry_block', x: f.x, y: f.y, angle: angle, power: 1.15 });
          addShake(8, angle);
          return;
        }
      }

      /* Stage 8 Umbrella blocks vertical chops unless flanked/frozen/stunned */
      if (f.umbrellaIntact && f.prop === 'umbrella' && f.stunTimer <= 0 && f.frozenTimer <= 0 && !bypassDef) {
        var isVertical = Math.abs(Math.sin(angle)) > 0.72;
        if (isVertical) {
          state.parryBlocks++;
          pushFx({ type: 'parry_block', x: f.x, y: f.y, angle: angle, power: 0.85 });
          addShake(5.5, angle);
          return;
        }
        state.statsFlags.umbrellaFlanked = true;
      }

      /* Bamboo Heart gentle non-lethal pat (respects defenses, max +14 x 2 pats, never locks out Fever!) */
      if (knifeDef.nonLethalStrip && f.tameProgress < f.tameGoal &&
          (state.bambooPats || 0) < 2 && f.stunTimer <= 0 && f.poseFreeze <= 0) {
        state.bambooPats = (state.bambooPats || 0) + 1;
        addTameProgress(14, { kind: 'gentle' });
        f.expression = 'happy';
        f.vz = Math.max(f.vz, 120);
        pushFx({ type: 'tame_tick', x: f.x, y: f.y, power: 0.75 });
        return;
      }

      /* Escalating Multi-Phase Boss HP (Stages 6–12 require 2–3 decisive hits unless tamed!) */
      if (f.bossHp > 1 && state.mode !== 'versus') {
        f.bossHp--;
        state.fishHarmed = true;
        f.stunTimer = 0;
        if (f.state === 'stunned') {
          f.state = 'swim';
          f.expression = 'smug';
        }
        state.hitstop = 0.065;
        addShake(12, angle);
        state.score += Math.floor((f.specialMechanic === 'destiny_finale' ? 220 : 180) * getMasteryScoreMult());
        f.vz = 275;
        f.rollVel = (rng() < 0.5 ? -1 : 1) * 15.5;
        f.pitch = -0.65;
        f.headArch = 1.25;
        f.tailArch = 1.30;
        f.bossPhase = (f.bossMaxHp - f.bossHp) + 1;
        f.justDodgedGuard = 0.22;
        if (f.specialMechanic === 'destiny_finale') {
          if (f.bossHp === 2) {
            f.prop = 'umbrella'; f.umbrellaIntact = true; f.hasProp = true;
            washRoughness(f.x, f.y, 120, 0.35);
            pushFx({ type: 'splash', x: f.x, y: f.y, power: 1.2 });
            emitQuip('taunt', 2.0);
          } else {
            f.prop = 'flamenco'; f.umbrellaIntact = false; f.hasProp = true;
            f.state = 'taunt_dance'; f.danceTimer = 3.2; f.poseFreeze = 0.85;
            spawnShadowClones(2);
            pushFx({ type: 'taunt_horn', x: f.x, y: f.y, power: 1.2 });
            emitQuip('taunt', 2.2);
          }
        } else {
          /* Mid/late stage counter-surge on phase break! */
          var escAng = Math.atan2(f.y - y, f.x - x);
          f.vx = Math.cos(escAng) * clamp(f.baseSpeed * 2.1, 340, 520);
          f.vy = Math.sin(escAng) * clamp(f.baseSpeed * 2.1, 340, 520);
          f.baseSpeed *= 1.09;
          if (f.specialMechanic === 'shadow_clones' || f.specialMechanic === 'role_shift') {
            spawnShadowClones(2);
          } else if (f.specialMechanic === 'umbrella_splash' || f.specialMechanic === 'chili_enrage') {
            washRoughness(f.x, f.y, 115, 0.30);
          }
          if (f.specialMechanic === 'role_shift' && f.bossHp === 1) {
            f.prop = 'flamenco'; f.hasProp = true; f.state = 'taunt_dance'; f.danceTimer = 2.8;
          }
          pushFx({ type: 'armor_clang', x: f.x, y: f.y, power: 1.15 });
          emitQuip('taunt', 1.9);
        }
        return;
      }

      var interruptedDance = (f.state === 'taunt_dance');
      triggerFever(x, y, angle, interruptedDance);
    }

    function getScaledTargets(st) {
      var base = st || stageDef.starTargets || { threeStarChops: 8, twoStarChops: 18, twoStarScore: 1400, threeStarScore: 2600 };
      var s2 = base.twoStarScore || 1400;
      var s3 = base.threeStarScore || 2600;
      var wScale = (state.mode === 'roguelike' && state.wave > 1) ? (1 + (state.wave - 1) * 0.25) : 1.0;
      if (wScale > 1.0) {
        s2 = Math.round(s2 * wScale);
        s3 = Math.round(s3 * wScale);
      }
      var ssBase = Math.round(s3 * 1.45);
      var ssFloor = Math.round(4600 * wScale);
      return {
        threeStarChops: base.threeStarChops || 8,
        twoStarChops: base.twoStarChops || 18,
        twoStarScore: s2,
        threeStarScore: s3,
        ssScore: Math.max(ssFloor, ssBase)
      };
    }

    function finalizeChopVictory() {
      var f = state.fish;
      var st = getScaledTargets(stageDef.starTargets);
      var stars = 1;
      if (state.score >= st.threeStarScore) stars = 3;
      else if (state.score >= st.twoStarScore) stars = 2;

      var coinReward = computeStageReward({
        stageNum: stageDef.stageNum, stars: stars, firstClear: state.firstClear,
        isTamed: false, feverPieces: state.fever.pieces, wave: state.wave, coinMult: state.mods.coinMult
      });
      state.lastWaveReward = coinReward;
      state.coins += coinReward;
      state.cleaver.pendingAction = null;
      state.cleaver.state = 'idle';
      state.cleaver.stateTimer = 0;
      state.bufferedAction = null;

      if (state.mode === 'versus') {
        if (state.versusRound === 2) state.versusRoundScores.p2 += state.score;
        else state.versusRoundScores.p1 += state.score;
        state.phase = 'versus_chef_win';
      } else if (state.mode === 'daily') {
        if (state.dailyStep < state.dailyStages.length - 1) {
          state.dailyStep++;
          loadStage(state.dailyStages[state.dailyStep], 0);
          return;
        }
        state.phase = 'victory_chop';
      } else if (state.mode === 'roguelike') {
        state.perkChoices = pickThreePerks(rng, state.perkIds);
        state.phase = 'perk_draft';
      } else {
        state.phase = 'victory_chop';
      }
      if (f) f.state = 'sliced';
      state.fever.active = false;
    }

    function pickThreePerks(localRng, ownedIds) {
      var available = [], i, j, owned;
      for (i = 0; i < PERK_DEFS.length; i++) {
        owned = false;
        for (j = 0; j < ownedIds.length; j++) {
          if (ownedIds[j] === PERK_DEFS[i].id) { owned = true; break; }
        }
        if (!owned) available.push(PERK_DEFS[i]);
      }
      if (available.length < 3) available = PERK_DEFS.slice();
      for (i = available.length - 1; i > 0; i--) {
        j = Math.floor(localRng() * (i + 1));
        var t = available[i]; available[i] = available[j]; available[j] = t;
      }
      return [available[0].id, available[1].id, available[2].id];
    }

    function updateSpineAnd3D(f, dt) {
      var turnRate = angleDiff(f.prevAngle, f.angle) / Math.max(0.001, dt);
      f.turnVel = lerp(f.turnVel, clamp(turnRate, -18, 18), Math.min(1, dt * 12));
      f.prevAngle = f.angle;

      var dBlade = state.cleaver ? dist(f.x, f.y, state.cleaver.x, state.cleaver.y) : 999;
      var bladeNear = (state.phase === 'playing' && dBlade < 180);

      var spd = Math.sqrt(f.vx * f.vx + f.vy * f.vy);
      var freq = f.state === 'taunt_dance' ? 16.0 : (f.state === 'dodge' ? 25.0 : (9.2 + spd * 0.045 + (bladeNear ? 4.5 : 0)));
      if (f.frozenTimer > 0) freq *= 0.35;
      f.swimPhase += dt * freq;

      /* Expressive living-fish mouth gasping, blade-glare head lift & pectoral fin flaring */
      var targetMouth = (f.expression === 'panic' || f.state === 'dodge' || f.z > 25) ? 0.96
        : (f.state === 'taunt_dance' ? (0.45 + 0.45 * Math.abs(Math.sin(state.time * 9.0)))
        : (bladeNear ? 0.68 : (0.18 + 0.38 * Math.max(0, Math.sin(state.time * 4.2 + f.id)))));
      var targetFlare = (f.state === 'dodge' || f.z > 8 || bladeNear || f.coilTimer > 0) ? 1.0 : (0.42 + 0.40 * Math.abs(Math.sin(f.swimPhase * 0.7)));
      f.mouthOpen = lerp(f.mouthOpen || 0, clamp(targetMouth, 0, 1), Math.min(1, dt * 13));
      f.finFlare = lerp(f.finFlare || 0, clamp(targetFlare, 0, 1), Math.min(1, dt * 11));

      if (typeof f.rollVel !== 'number') f.rollVel = 0;
      if (typeof f.sideSign !== 'number') f.sideSign = 1;
      if (typeof f.coilTimer !== 'number') f.coilTimer = 0;

      /* Authentic Slippery-Fish C-Arch Coil -> Tail-Slap Launch -> 360° Barrel Roll -> Elastic Multi-Bounce (0..215)! */
      if (f.z > 0 || f.vz > 0) {
        f.vz -= 780 * dt;
        f.z += f.vz * dt;
        f.roll += f.rollVel * dt;
        f.rollVel *= Math.pow(0.45, dt);
        if (f.z >= 215) {
          f.z = 215;
          if (f.vz > 0) f.vz = -f.vz * 0.32;
        }
        if (f.z <= 0) {
          var impact = -f.vz;
          f.z = 0;
          if (impact > 110) {
            pushFx({ type: 'splash', x: f.x, y: f.y, power: clamp(impact / 280, 0.45, 1.0) });
            applyBoardShockImpulse(f.x, f.y, 108, clamp(impact / 300, 0.45, 0.95));
            f.vz = impact * 0.46; /* Lively elastic board bounce! */
            f.flopPulse = Math.max(f.flopPulse, 0.85);
            f.rollVel *= 0.55;
            f.pitch = 0.42; /* Tail slaps up / head bounces on contact */
          } else {
            f.vz = 0;
            f.rollVel *= 0.25;
          }
        }
      } else if (f.coilTimer > 0) {
        /* Visible 0.14s C-Arch Coil on wood (head & tail curl HIGH UP off board before tail-slap launch!) */
        f.coilTimer -= dt;
        f.flopPulse = 1.0;
        f.headArch = lerp(f.headArch || 0.5, 1.35, Math.min(1, dt * 22));
        f.tailArch = lerp(f.tailArch || 0.5, 1.45, Math.min(1, dt * 22));
        if (f.coilTimer <= 0) {
          f.coilTimer = 0;
          var doFullSpin = rng() < 0.62 || bladeNear;
          f.vz = (f.state === 'taunt_dance' ? 255 : (bladeNear ? 285 : 225)) + rng() * 95;
          f.sideSign = -f.sideSign;
          f.rollVel = (rng() < 0.5 ? -1 : 1) * (doFullSpin ? (12.5 + rng() * 6.5) : (7.5 + rng() * 3.5));
          f.pitch = -0.62 - rng() * 0.16;
          f.mouthOpen = 0.95;
          /* Tail-slap propulsion burst across the slick wooden board! */
          f.vx += Math.cos(f.angle) * (75 + rng() * 75);
          f.vy += Math.sin(f.angle) * (75 + rng() * 75);
          pushFx({ type: 'splash', x: f.x, y: f.y, power: 0.62 });
          applyBoardShockImpulse(f.x, f.y, 88, 0.48);
        }
      } else {
        f.flopCooldown -= dt;
        if (f.flopCooldown <= 0 && f.frozenTimer <= 0 && f.stunTimer <= 0 && state.phase === 'playing') {
          f.flopCooldown = (f.state === 'taunt_dance' ? 0.40 : (bladeNear ? 0.36 : 0.48)) + rng() * 0.46;
          f.coilTimer = 0.13; /* Always visibly curl head & tail UP first, then snap-launch! */
          f.flopPulse = 1.0;
        }
        /* Settle toward nearest flank (0 or PI) while continuously rocking & curling head/tail! */
        var restRoll = (f.sideSign > 0 ? 0 : Math.PI) + Math.sin(f.swimPhase * 0.95) * 0.44;
        var rDiff = angleDiff(f.roll, restRoll);
        f.roll += rDiff * Math.min(1, dt * 7.5);
        f.rollVel *= Math.pow(0.05, dt);
      }
      f.flopPulse = Math.max(0, f.flopPulse - dt * 1.6);

      /* Active Seesaw Head-Up & Tail-Up Arching even between leaps! */
      var seeSaw = Math.sin(f.swimPhase * 0.85);
      var targetHeadArch = f.coilTimer > 0 ? 1.35 : (f.z > 6 ? (0.85 + Math.max(0, seeSaw) * 0.45) : (0.42 + Math.max(0, seeSaw) * 0.58 + f.flopPulse * 0.45 + (bladeNear ? 0.25 : 0)));
      var targetTailArch = f.coilTimer > 0 ? 1.45 : (f.z > 6 ? (0.95 + Math.max(0, -seeSaw) * 0.48) : (0.46 + Math.max(0, -seeSaw) * 0.62 + f.flopPulse * 0.48));
      f.headArch = lerp(f.headArch || 0.4, clamp(targetHeadArch, 0.12, 1.48), Math.min(1, dt * 13));
      f.tailArch = lerp(f.tailArch || 0.4, clamp(targetTailArch, 0.12, 1.52), Math.min(1, dt * 13));

      var targetPitch = clamp(f.vz * 0.0028 + Math.sin(f.swimPhase * 0.85) * 0.26 - f.flopPulse * 0.30, -0.88, 0.88);
      if (f.state === 'taunt_dance') {
        f.roll = lerp(f.roll, Math.sin(state.time * 10.5) * 0.68, Math.min(1, dt * 10));
      }
      f.pitch = lerp(f.pitch, targetPitch, Math.min(1, dt * 14));

      var amp = f.state === 'taunt_dance' ? 0.52 : (f.state === 'dodge' ? 0.66 : (0.34 + Math.min(0.28, spd * 0.0011) + f.flopPulse * 0.26 + (f.coilTimer > 0 ? 0.34 : 0)));
      if (f.state === 'stunned') amp = 0.40;
      if (f.state === 'tamed') amp = 0.26;

      /* True Dramatic Head-Lift + Tail-Lift U/C-Arch Curve: ends curl HIGH UP off wood while mid-belly pivots! */
      var i, frac, wave, turnBend, coilBend, endArch;
      var cDir = f.sideSign || 1;
      for (i = 0; i < SPINE_SEGS; i++) {
        frac = i / (SPINE_SEGS - 1);
        wave = Math.sin(f.swimPhase - frac * 3.5) * amp * (0.28 + frac * 1.15);
        turnBend = -f.turnVel * 0.048 * frac;
        coilBend = f.coilTimer > 0 ? (Math.sin(frac * Math.PI) * 0.62 * cDir) : 0;
        f.spineAngles[i] = clamp(wave + turnBend + coilBend, -1.18, 1.18);
        if (frac < 0.44) {
          var hf = (0.44 - frac) / 0.44;
          endArch = Math.pow(hf, 1.35) * f.headArch;
        } else {
          var tf = (frac - 0.44) / 0.56;
          endArch = Math.pow(tf, 1.35) * f.tailArch;
        }
        f.spinePitch[i] = clamp(endArch + Math.sin(f.swimPhase * 1.35 - frac * 3.2) * (0.18 + f.flopPulse * 0.30), -0.35, 1.48);
      }

      /* Rigid-body elastic collision between living fish and intact veggies + chopped veggie pieces! */
      for (i = 0; i < state.ingredients.length; i++) {
        var ing = state.ingredients[i];
        if (ing.sliced) continue;
        var minD = f.radius * 0.88 + ing.r;
        var d = dist(f.x, f.y, ing.x, ing.y);
        if (d < minD && d > 0.1) {
          var nx = (ing.x - f.x) / d;
          var ny = (ing.y - f.y) / d;
          var push = minD - d;
          ing.x = clamp(ing.x + nx * push * 0.92, -HALF_W + 34, HALF_W - 34);
          ing.y = clamp(ing.y + ny * push * 0.92, -HALF_H + 42, HALF_H - 42);
          ing.vx += nx * 175 + f.vx * 0.36;
          ing.vy += ny * 175 + f.vy * 0.36;
          ing.vz = Math.max(ing.vz, 135);
          ing.rotVel += (rng() - 0.5) * 14;
        }
      }
      for (i = 0; i < state.ingPieces.length; i++) {
        var pc = state.ingPieces[i];
        var minDp = f.radius * 0.82 + (pc.size || 20) * 0.65;
        var dp = dist(f.x, f.y, pc.x, pc.y);
        if (dp < minDp && dp > 0.1) {
          var pnx = (pc.x - f.x) / dp;
          var pny = (pc.y - f.y) / dp;
          pc.vx += pnx * 165 + f.vx * 0.38;
          pc.vy += pny * 165 + f.vy * 0.38;
          pc.vz = Math.max(pc.vz || 0, 130 + f.flopPulse * 85);
          pc.rotVel += (rng() - 0.5) * 18;
        }
      }
    }

    function stepSingleFishAI(f, dt, isPrimary) {
      if (!f || state.phase !== 'playing') return;

      if (f.dodgeTimer > 0) f.dodgeTimer = Math.max(0, f.dodgeTimer - dt);
      if (f.justDodgedGuard > 0) f.justDodgedGuard = Math.max(0, f.justDodgedGuard - dt);
      if (f.stunTimer > 0) f.stunTimer = Math.max(0, f.stunTimer - dt);
      if (f.stunTimer === 0 && f.state === 'stunned') {
        f.state = 'swim';
        f.expression = 'smug';
      }
      if (f.spicyTimer > 0) f.spicyTimer = Math.max(0, f.spicyTimer - dt);
      if (f.frozenTimer > 0) f.frozenTimer = Math.max(0, f.frozenTimer - dt);
      if (f.exposedTimer > 0) f.exposedTimer = Math.max(0, f.exposedTimer - dt);
      if (f.poseFreeze > 0) f.poseFreeze = Math.max(0, f.poseFreeze - dt);
      f.spicy = f.spicyTimer > 0;
      f.frozen = f.frozenTimer > 0;
      f.exposed = f.exposedTimer > 0;

      if (f.quipEvent) {
        f.quipEvent.ttl -= dt;
        if (f.quipEvent.ttl <= 0) f.quipEvent = null;
      }

      var stains = sampleStainsAt(f.x, f.y);
      var rough = sampleRoughness(f.x, f.y);
      if (stains.lemon > 0.2 && f.oily > 0) {
        f.oily = Math.max(0, f.oily - dt * 0.95 * state.mods.oilyCleanMult);
      }
      if (stains.chili > 0.2) {
        if (f.specialMechanic === 'chili_enrage') {
          f.spicyTimer = Math.max(f.spicyTimer, 0.8);
        } else if (f.spicyTimer < 0.5) {
          f.spicyTimer = 1.6 * state.mods.spicySecMult;
          if (isPrimary) emitQuip('spicy', 1.4);
        }
      }
      if (stains.ice > 0.2 && f.frozenTimer < 0.4) {
        f.frozenTimer = 1.2 * state.mods.freezeSecMult;
        if (isPrimary) emitQuip('frozen', 1.4);
      }
      if (stains.soy > 0.25) {
        f.exposedTimer = Math.max(f.exposedTimer, 1.8);
        f.footprintTimer -= dt;
        if (f.footprintTimer <= 0) {
          f.footprintTimer = 0.16;
          if (f.footprints.length >= MAX_FOOTPRINTS) f.footprints.shift();
          f.footprints.push({ x: f.x, y: f.y, angle: f.angle, ttl: 5.5 });
        }
      }
      var fi;
      for (fi = f.footprints.length - 1; fi >= 0; fi--) {
        f.footprints[fi].ttl -= dt;
        if (f.footprints[fi].ttl <= 0) f.footprints.splice(fi, 1);
      }

      if (f.specialMechanic === 'role_shift' && state.mode !== 'versus' && isPrimary) {
        f.roleShiftTimer -= dt;
        if (f.roleShiftTimer <= 0) {
          f.roleShiftTimer = 8.0;
          var roles = ['flamenco', 'sunglasses', 'umbrella', 'leek_sword'];
          f.roleIndex = (f.roleIndex + 1) % roles.length;
          f.prop = roles[f.roleIndex];
          f.hasProp = true;
          f.leekIntact = f.prop === 'leek_sword';
          f.umbrellaIntact = f.prop === 'umbrella';
          if (state.vegChops > (state.tameTracker.lastRoleVegChops || 0)) {
            addTameProgress(14, { role: f.prop });
          }
          if (f.prop === 'sunglasses') spawnShadowClones(2);
          if (f.prop === 'flamenco') {
            f.state = 'taunt_dance'; f.danceTimer = 3.2; f.poseFreeze = 0.85;
            emitQuip('taunt', 2.0);
            pushFx({ type: 'taunt_horn', x: f.x, y: f.y, power: 1.0 });
          }
        }
      }

      if (isPrimary && (f.specialMechanic === 'shadow_clones' || (f.specialMechanic === 'destiny_finale' && f.bossPhase >= 3)) && f.exposedTimer <= 0) {
        f.cloneCooldown -= dt;
        if (f.cloneCooldown <= 0 && f.clones.length === 0) {
          f.cloneCooldown = 5.5;
          spawnShadowClones(f.specialMechanic === 'destiny_finale' ? 2 : 3);
        }
      }

      if (isPrimary && (f.specialMechanic === 'umbrella_splash' || (f.specialMechanic === 'destiny_finale' && f.bossPhase >= 2))) {
        f.splashCooldown -= dt;
        if (f.splashCooldown <= 0 && f.frozenTimer <= 0 && f.stunTimer <= 0) {
          f.splashCooldown = 4.6;
          washRoughness(f.x, f.y, 108, 0.36);
          pushFx({ type: 'splash', x: f.x, y: f.y, power: 0.9 });
        }
      }

      if (f.specialMechanic === 'puff_inflate') {
        f.puffCooldown -= dt;
        if (f.puffCooldown <= 0 && f.stunTimer <= 0 && f.state === 'swim' && !state.cleaver.isSleeping) {
          f.puffCooldown = 4.8; f.puffTimer = 2.8; f.state = 'puffed'; f.expression = 'smug';
        }
        if (f.puffTimer > 0) {
          f.puffTimer -= dt;
          if (f.puffTimer <= 0 && f.state === 'puffed') f.state = 'swim';
        }
      }

      var ci;
      for (ci = f.clones.length - 1; ci >= 0; ci--) {
        var cl = f.clones[ci];
        cl.ttl -= dt; cl.x += cl.vx * dt; cl.y += cl.vy * dt;
        if (cl.x < -HALF_W + 40 || cl.x > HALF_W - 40) cl.vx = -cl.vx;
        if (cl.y < -HALF_H + 50 || cl.y > HALF_H - 50) cl.vy = -cl.vy;
        cl.angle = Math.atan2(cl.vy, cl.vx);
        if (cl.ttl <= 0 || f.exposedTimer > 0) f.clones.splice(ci, 1);
        else cl.alpha = clamp(cl.ttl * 0.4, 0.15, 0.72);
      }

      if (state.mode === 'versus' && isPrimary) {
        stepVersusFish(dt, rough, stains);
        updateSpineAnd3D(f, dt);
        return;
      }

      if (f.stunTimer > 0) {
        f.state = 'stunned'; f.expression = 'dizzy';
        f.vx *= Math.pow(0.08, dt); f.vy *= Math.pow(0.08, dt);
        f.x = clamp(f.x + f.vx * dt, -HALF_W + BOARD_MARGIN + f.radius, HALF_W - BOARD_MARGIN - f.radius);
        f.y = clamp(f.y + f.vy * dt, -HALF_H + BOARD_MARGIN + f.radius, HALF_H - BOARD_MARGIN - f.radius);
        updateSpineAnd3D(f, dt);
        return;
      }

      if (isPrimary && f.state !== 'taunt_dance' && f.state !== 'sleep_bait' && f.state !== 'puffed' &&
          f.frozenTimer <= 0 && f.tauntFreq > 0.25) {
        f.danceCooldown -= dt;
        if (f.danceCooldown <= 0) {
          f.danceCooldown = Math.max(3.2, 7.2 - f.tauntFreq * 4.2) + rng() * 1.8;
          if (f.prop === 'flamenco' || f.specialMechanic === 'dance_taunt' || f.specialMechanic === 'destiny_finale' || rng() < f.tauntFreq * 0.45) {
            f.state = 'taunt_dance'; f.danceTimer = 3.2; f.poseFreeze = 0.85; f.expression = 'dance';
            emitQuip('taunt', 2.2);
            pushFx({ type: 'taunt_horn', x: f.x, y: f.y, power: 1.0 });
          }
        }
      }

      if (isPrimary && state.cleaver.isSleeping && f.state !== 'taunt_dance' && f.state !== 'stunned') {
        f.state = 'sleep_bait'; f.expression = 'smug';
        var tx = state.cleaver.x;
        var ty = state.cleaver.y + 12;
        var dToCleaver = dist(f.x, f.y, tx, ty);
        var baitSpd = 138 * state.mods.baitSpeedMult * (f.frozenTimer > 0 ? 0.55 : 1.0);
        if (dToCleaver > 14) {
          var ang = Math.atan2(ty - f.y, tx - f.x);
          f.vx = lerp(f.vx, Math.cos(ang) * baitSpd, Math.min(1, dt * 6));
          f.vy = lerp(f.vy, Math.sin(ang) * baitSpd, Math.min(1, dt * 6));
        } else {
          f.vx *= 0.85; f.vy *= 0.85; f.baitStepTimer += dt;
          if (f.baitStepTimer > 1.2) {
            f.baitStepTimer = 0; emitQuip('taunt', 1.4);
            addTameProgress(stageDef.tameCondition === 'sleep_peace' ? 34 : 14, { kind: 'sleep_cycle', silent: true });
          }
        }
      } else if (f.state === 'sleep_bait' && !state.cleaver.isSleeping) {
        f.state = 'swim';
      }

      if (f.state === 'taunt_dance') {
        f.danceTimer -= dt; f.expression = 'dance';
        if (f.poseFreeze > 0) {
          f.vx *= Math.pow(0.05, dt); f.vy *= Math.pow(0.05, dt);
        } else {
          f.vx = Math.sin(state.time * 7.5) * 48; f.vy = Math.cos(state.time * 5.0) * 26;
        }
        if (f.danceTimer <= 0) {
          f.danceCycleCount++; state.dancesWatched++;
          addTameProgress(24, { kind: 'dance_done' });
          f.state = 'swim'; f.expression = 'smug';
        }
      } else if (f.state === 'dodge') {
        f.vx *= Math.pow(0.32, dt); f.vy *= Math.pow(0.32, dt);
        if (f.dodgeTimer <= 0.05) f.state = f.curiosity >= 38 ? 'curious' : 'swim';
      } else if (f.state === 'curious') {
        f.curiosity = Math.max(0, f.curiosity - dt * 6.5);
        var cAng = Math.atan2(state.cleaver.y + 34 - f.y, state.cleaver.x - f.x);
        var cSpd = f.baseSpeed * 0.72;
        f.vx = lerp(f.vx, Math.cos(cAng) * cSpd, Math.min(1, dt * 4.5));
        f.vy = lerp(f.vy, Math.sin(cAng) * cSpd, Math.min(1, dt * 4.5));
        if (f.curiosity <= 15) f.state = 'swim';
      } else if (f.state !== 'sleep_bait') {
        f.wanderTimer -= dt;
        var relocateClean = f.stageIndex >= 3 && rough >= 0.24 && f.frozenTimer <= 0 &&
                            f.spicyTimer <= 0 && stains.salt <= 0.18 && stains.aroma_fog <= 0.18;
        if (relocateClean) {
          /* Agile late-stage fishes leap decisively to the cleanest opposite quadrant of the board */
          var bestX = f.x > 0 ? -120 : 120;
          var bestY = f.y > 0 ? -160 : 160;
          var bestR = sampleRoughness(bestX, bestY), ti, candX, candY, candR;
          for (ti = 0; ti < 8; ti++) {
            candX = (rng() - 0.5) * (BOARD_W - 140);
            candY = (rng() - 0.5) * (BOARD_H - 180);
            candR = sampleRoughness(candX, candY);
            if (candR < bestR) { bestR = candR; bestX = candX; bestY = candY; }
          }
          if (bestR < rough - 0.04) {
            f.wanderAngle = Math.atan2(bestY - f.y, bestX - f.x);
            f.wanderTimer = 0.72;
            var steerAlpha = 1 - Math.pow(1 - 0.28, dt * 60);
            var relocSpd = f.baseSpeed * 1.95;
            f.vx = lerp(f.vx, Math.cos(f.wanderAngle) * relocSpd, steerAlpha);
            f.vy = lerp(f.vy, Math.sin(f.wanderAngle) * relocSpd, steerAlpha);
            if (f.z <= 1 && f.vz <= 0) f.vz = 155;
          }
        } else if (f.wanderTimer <= 0) {
          f.wanderTimer = 0.65 + rng() * 1.1;
          var awayAngle = Math.atan2(f.y - state.cleaver.y, f.x - state.cleaver.x);
          f.wanderAngle = rng() < 0.45 ? awayAngle + (rng() - 0.5) * 1.3 : rng() * Math.PI * 2;
        }
        var targetSpd = f.baseSpeed * (relocateClean ? 1.32 : 1.0);
        if (f.spicyTimer > 0 && f.specialMechanic !== 'chili_enrage') {
          f.wanderAngle += (rng() - 0.5) * 14 * dt; targetSpd *= 1.25;
        } else if (f.spicyTimer > 0 && f.specialMechanic === 'chili_enrage') {
          targetSpd *= 1.48;
        }
        f.vx = lerp(f.vx, Math.cos(f.wanderAngle) * targetSpd, Math.min(1, dt * (relocateClean ? 6.5 : 3.8)));
        f.vy = lerp(f.vy, Math.sin(f.wanderAngle) * targetSpd, Math.min(1, dt * (relocateClean ? 6.5 : 3.8)));
        f.expression = f.frozenTimer > 0 ? 'panic' : (f.spicyTimer > 0 ? 'panic' : 'smug');
      }

      var moveMult = 1.0 - rough * 0.54;
      if (f.frozenTimer > 0) moveMult *= Math.max(0.28, 0.45 - state.mods.freezeSlowBonus);
      if (stains.aroma_fog > 0.2) moveMult *= Math.max(0.32, 0.60 - state.mods.aromaSlowBonus);
      if (stains.tomato > 0.2) moveMult *= 0.82;
      if (f.oily > 0.35) moveMult *= 1.18;
      moveMult = clamp(moveMult, 0.22, 1.55);

      f.x += f.vx * moveMult * dt;
      f.y += f.vy * moveMult * dt;

      var minX = -HALF_W + BOARD_MARGIN + f.radius;
      var maxX = HALF_W - BOARD_MARGIN - f.radius;
      var minY = -HALF_H + BOARD_MARGIN + f.radius;
      var maxY = HALF_H - BOARD_MARGIN - f.radius;
      if (f.x < minX) { f.x = minX; f.vx = Math.abs(f.vx) * (boardDef.bounceRim ? 1.15 : 0.85); f.wanderAngle = 0; }
      if (f.x > maxX) { f.x = maxX; f.vx = -Math.abs(f.vx) * (boardDef.bounceRim ? 1.15 : 0.85); f.wanderAngle = Math.PI; }
      if (f.y < minY) { f.y = minY; f.vy = Math.abs(f.vy) * (boardDef.bounceRim ? 1.15 : 0.85); f.wanderAngle = Math.PI * 0.5; }
      if (f.y > maxY) { f.y = maxY; f.vy = -Math.abs(f.vy) * (boardDef.bounceRim ? 1.15 : 0.85); f.wanderAngle = -Math.PI * 0.5; }

      if (f.vx * f.vx + f.vy * f.vy > 25) {
        var desired = Math.atan2(f.vy, f.vx);
        f.angle = normAngle(f.angle + angleDiff(f.angle, desired) * Math.min(1, dt * 10));
      }
      updateSpineAnd3D(f, dt);
    }

    function stepVersusFish(dt, rough, stains) {
      var f = state.fish;
      state.versusTimer += dt;
      if (state.versusDashCooldown > 0) state.versusDashCooldown = Math.max(0, state.versusDashCooldown - dt);
      if (state.versusSplashCooldown > 0) state.versusSplashCooldown = Math.max(0, state.versusSplashCooldown - dt);
      if (state.versusTauntCooldown > 0) state.versusTauntCooldown = Math.max(0, state.versusTauntCooldown - dt);

      var inp = state.versusInput;
      var act = inp.action;
      inp.action = null;
      var dx = inp.dx || 0, dy = inp.dy || 0;
      var len = Math.sqrt(dx * dx + dy * dy);
      if (len > 1) { dx /= len; dy /= len; }

      var moveMult = clamp(1.0 - rough * 0.45 - (f.frozenTimer > 0 ? 0.4 : 0) - (stains.aroma_fog > 0.2 ? 0.3 : 0), 0.3, 1.35);
      var spd = f.baseSpeed * 1.55 * moveMult;

      if (f.stunTimer > 0) {
        f.state = 'stunned'; f.expression = 'dizzy'; spd *= 0.12;
      } else {
        if (f.state === 'stunned') { f.state = 'swim'; f.expression = 'smug'; }
        if (act === 'dash' && state.versusDashCooldown <= 0) {
          state.versusDashCooldown = 0.55;
          var ang = len > 0.1 ? Math.atan2(dy, dx) : f.angle;
          f.x = clamp(f.x + Math.cos(ang) * 28, -HALF_W + BOARD_MARGIN + f.radius, HALF_W - BOARD_MARGIN - f.radius);
          f.y = clamp(f.y + Math.sin(ang) * 28, -HALF_H + BOARD_MARGIN + f.radius, HALF_H - BOARD_MARGIN - f.radius);
          f.vx = Math.cos(ang) * 560 * moveMult; f.vy = Math.sin(ang) * 560 * moveMult;
          f.vz = 155; f.justDodgedGuard = 0.28; f.state = 'dodge';
          pushFx({ type: 'dodge', x: f.x, y: f.y, angle: ang, power: 1.0 });
        } else if (act === 'splash' && state.versusSplashCooldown <= 0) {
          state.versusSplashCooldown = 4.0;
          washRoughness(f.x, f.y, 110, 0.42);
          pushFx({ type: 'splash', x: f.x, y: f.y, power: 1.0 });
        } else if (act === 'taunt' && state.versusTauntCooldown <= 0) {
          /* Rebalanced: +15 total per dance (+6 instant + 9/s * 1.0s), 4.5s CD, 1.0s vulnerable freeze */
          state.versusTauntCooldown = 4.5;
          f.state = 'taunt_dance'; f.prop = 'flamenco'; f.hasProp = true;
          f.danceTimer = 1.0; f.poseFreeze = 1.0;
          state.versusTaunt = clamp(state.versusTaunt + 6, 0, state.versusTauntGoal);
          f.tauntPoints = state.versusTaunt;
          emitQuip('taunt', 1.8);
          pushFx({ type: 'taunt_horn', x: f.x, y: f.y, power: 1.0 });
        }
      }

      if (f.state === 'taunt_dance') {
        f.danceTimer -= dt;
        state.versusTaunt = clamp(state.versusTaunt + dt * 9, 0, state.versusTauntGoal);
        f.tauntPoints = state.versusTaunt;
        f.vx *= Math.pow(0.15, dt); f.vy *= Math.pow(0.15, dt);
        if (f.danceTimer <= 0) f.state = 'swim';
      } else {
        f.vx = lerp(f.vx, dx * spd, Math.min(1, dt * 8));
        f.vy = lerp(f.vy, dy * spd, Math.min(1, dt * 8));
      }

      f.x = clamp(f.x + f.vx * dt, -HALF_W + BOARD_MARGIN + f.radius, HALF_W - BOARD_MARGIN - f.radius);
      f.y = clamp(f.y + f.vy * dt, -HALF_H + BOARD_MARGIN + f.radius, HALF_H - BOARD_MARGIN - f.radius);
      if (f.vx * f.vx + f.vy * f.vy > 20) {
        f.angle = normAngle(f.angle + angleDiff(f.angle, Math.atan2(f.vy, f.vx)) * Math.min(1, dt * 10));
      }

      if (state.versusTimer >= state.versusMaxTimer || state.versusTaunt >= state.versusTauntGoal) {
        var fPts = Math.round(state.versusTaunt * 10 + state.versusTimer * 8);
        if (state.versusRound === 2) state.versusRoundScores.p1 += fPts;
        else state.versusRoundScores.p2 += fPts;
        state.phase = 'versus_fish_win';
        emitQuip('taunt', 3.0);
      }
    }

    function stepCleaver(dt) {
      var c = state.cleaver;
      if (c.slashArc) {
        c.slashArc.ttl -= dt;
        if (c.slashArc.ttl <= 0) c.slashArc = null;
      }

      var cStains = sampleStainsAt(c.x, c.y);
      if (cStains.ice > 0.2 && state.phase === 'playing') {
        c.driftX = Math.sin(state.time * 4.2) * 18 * state.mods.iceDriftMult;
        c.driftY = Math.cos(state.time * 3.4) * 12 * state.mods.iceDriftMult;
      } else {
        c.driftX = lerp(c.driftX, 0, Math.min(1, dt * 8));
        c.driftY = lerp(c.driftY, 0, Math.min(1, dt * 8));
      }

      /* Decay buffered action */
      if (state.bufferedAction) {
        state.bufferedAction.ttl -= dt;
        if (state.bufferedAction.ttl <= 0) state.bufferedAction = null;
      }

      if (c.state === 'idle' || c.state === 'sleep') {
        if (state.bufferedAction) {
          var ba = state.bufferedAction;
          state.bufferedAction = null;
          queueChop(ba.x, ba.y, ba.angle, ba.isSmash);
          return;
        }
        c.x = lerp(c.x, c.targetX + c.driftX, Math.min(1, dt * 14));
        c.y = lerp(c.y, c.targetY + c.driftY, Math.min(1, dt * 14));
        c.z = lerp(c.z, c.isSleeping ? 78 : 112, Math.min(1, dt * 8));
        c.windupFrac = 0; c.slamFrac = 0;

        /* Only auto-sleep after player has acted and NOT while fish is dancing! */
        var fishDancing = state.fish && state.fish.state === 'taunt_dance';
        if (state.phase === 'playing' && state.mode !== 'versus' && state.hasPlayerActed && !fishDancing) {
          c.stillTimer += dt;
          var baseSleep = state.dailyModifierId === 'mod_zen' ? 1.8 : SLEEP_THRESHOLD;
          var sleepReq = baseSleep * state.mods.sleepThresholdMult;
          if (c.stillTimer >= sleepReq) {
            if (!c.isSleeping) {
              c.isSleeping = true; c.state = 'sleep';
              pushFx({ type: 'sleep_enter', x: c.x, y: c.y, power: 1.0 });
            }
            c.sleepTimer += dt;
          }
        }
        return;
      }

      c.stateTimer += dt;
      if (c.state === 'windup') {
        var pa = c.pendingAction;
        var baseWind = (state.mode === 'versus' && state.phase === 'playing') ? 0.17 : knifeDef.windupSec;
        var wDur = (pa && pa.instant ? 0.025 : (baseWind * state.mods.windupMult * getMasterySpeedMult() * (pa && pa.isSmash ? 1.15 : 1.0)));
        c.windupFrac = clamp(c.stateTimer / Math.max(0.015, wDur), 0, 1);
        c.x = lerp(c.x, pa.x, Math.min(1, dt * 28));
        c.y = lerp(c.y, pa.y, Math.min(1, dt * 28));
        c.z = lerp(112, 152, c.windupFrac);
        c.angle = pa.angle;
        if (c.stateTimer >= wDur) { c.state = 'slam'; c.stateTimer = 0; c.slamFrac = 0; }
      } else if (c.state === 'slam') {
        var sDur = (knifeDef.slamSec || 0.030) * getMasterySpeedMult();
        c.slamFrac = clamp(c.stateTimer / Math.max(0.012, sDur), 0, 1);
        c.z = lerp(152, 0, c.slamFrac);
        if (c.stateTimer >= sDur) {
          var act = c.pendingAction;
          c.pendingAction = null; c.z = 0; c.state = 'recover'; c.stateTimer = 0;
          if (act) executeStrike(act.x, act.y, act.angle, act.isSmash);
        }
      } else if (c.state === 'recover') {
        var rDur = state.phase === 'fever' ? (0.05 * getMasterySpeedMult()) : (knifeDef.recoverSec * state.mods.recoverMult * getMasterySpeedMult());
        var rf = clamp(c.stateTimer / Math.max(0.025, rDur), 0, 1);
        c.z = lerp(0, 112, rf); c.windupFrac = 0; c.slamFrac = 0;
        if (c.stateTimer >= rDur) {
          c.state = 'idle'; c.stateTimer = 0; c.wasAmbush = false;
        }
      }
    }

    function stepPhysics(dt) {
      var i;
      for (i = state.stains.length - 1; i >= 0; i--) {
        var st = state.stains[i];
        st.ttl -= dt * (st.type === 'water' ? boardDef.waterDrainMult : 1.0);
        if (st.ttl <= 0) { state.stains.splice(i, 1); state.stainVersion++; }
      }

      /* Live ingredient bounce & collision drift */
      for (i = 0; i < state.ingredients.length; i++) {
        var ing = state.ingredients[i];
        ing.bobPhase += dt * 2.1;
        if (ing.sliced) {
          ing.respawnTimer -= dt;
          if (ing.respawnTimer <= 0) {
            var rDef = findById(ING_DEFS, ing.type);
            var rMax = (rDef && rDef.maxChops) || 1;
            ing.sliced = false; ing.hp = rMax; ing.maxChops = rMax; ing.chopsLeft = rMax;
            ing.chopStage = 0; ing.cutFrac = 1.0; ing.tacticalFired = false;
            ing.z = 52; ing.vz = 0; ing.vx = 0; ing.vy = 0;
            ing.x = clamp((rng() - 0.5) * (BOARD_W - 140), -HALF_W + 52, HALF_W - 52);
            ing.y = clamp((rng() - 0.5) * (BOARD_H - 210), -HALF_H + 68, HALF_H - 68);
          }
        } else {
          if (ing.z > 0 || ing.vz > 0) {
            ing.vz -= 640 * dt;
            ing.z += ing.vz * dt;
            if (ing.z < 0) {
              ing.z = 0;
              ing.vz = Math.abs(ing.vz) > 75 ? Math.abs(ing.vz) * 0.34 : 0;
              ing.vx *= 0.72; ing.vy *= 0.72; ing.rotVel *= 0.65;
            }
          }
          ing.x = clamp(ing.x + ing.vx * dt, -HALF_W + 32, HALF_W - 32);
          ing.y = clamp(ing.y + ing.vy * dt, -HALF_H + 42, HALF_H - 42);
          ing.rot += ing.rotVel * dt;
          ing.vx *= Math.pow(0.08, dt);
          ing.vy *= Math.pow(0.08, dt);
          ing.rotVel *= Math.pow(0.12, dt);
        }
      }

      for (i = state.ingPieces.length - 1; i >= 0; i--) {
        var p = state.ingPieces[i];
        p.ttl -= dt; p.vz -= 640 * dt;
        p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.rot += p.rotVel * dt;
        if (p.z < 4) {
          p.z = 4; p.vz = Math.abs(p.vz) * 0.36;
          p.vx *= 0.72; p.vy *= 0.72; p.rotVel *= 0.72;
        }
        p.x = clamp(p.x, -HALF_W + 14, HALF_W - 14);
        p.y = clamp(p.y, -HALF_H + 14, HALF_H - 14);
        if (p.ttl <= 0) state.ingPieces.splice(i, 1);
      }

      /* 3D Fish Fillets with gentle inward Fever corralling so pieces stay juicy & choppable! */
      for (i = 0; i < state.fillets.length; i++) {
        var fl = state.fillets[i];
        fl.vz -= 680 * dt;
        if (state.phase === 'fever') {
          if (Math.abs(fl.x) > 125) fl.vx -= fl.x * 2.2 * dt;
          if (Math.abs(fl.y) > 165) fl.vy -= fl.y * 2.0 * dt;
        }
        fl.x += fl.vx * dt; fl.y += fl.vy * dt; fl.z += fl.vz * dt;
        fl.rx += fl.vrx * dt; fl.ry += fl.vry * dt; fl.rz += fl.vrz * dt;
        if (fl.z < 6) {
          fl.z = 6; fl.vz = Math.abs(fl.vz) * 0.34;
          fl.vx *= 0.68; fl.vy *= 0.68; fl.vrx *= 0.65; fl.vry *= 0.65; fl.vrz *= 0.65;
        }
        fl.x = clamp(fl.x, -155, 155);
        fl.y = clamp(fl.y, -210, 210);
      }
    }

    function step(dtRaw) {
      var dt = clamp(dtRaw || FIXED_DT, 0, 0.05);
      state.time += dt;
      if (state.shakeAmp > 0) state.shakeAmp = Math.max(0, state.shakeAmp - dt * 42);
      if (state.hitstop > 0) { state.hitstop = Math.max(0, state.hitstop - dt); return; }
      if (state.comboTimer > 0) { state.comboTimer -= dt; if (state.comboTimer <= 0) state.combo = 0; }

      if (state.phase === 'playing') {
        state.playTime += dt;
        if (state.mode === 'roguelike') {
          state.waveTimer += dt;
          if (state.waveTimer >= state.waveTimeLimit) {
            state.phase = 'defeat';
            return;
          }
        }
        if (state.mode === 'versus') {
          /* In 1v1 versus, process Fish manual dodge/dash BEFORE blade slam lands for fair reactivity */
          stepSingleFishAI(state.fish, dt, true);
          stepCleaver(dt);
        } else {
          stepCleaver(dt);
          stepSingleFishAI(state.fish, dt, true);
        }
        var efi;
        for (efi = 0; efi < state.extraFishes.length; efi++) {
          stepSingleFishAI(state.extraFishes[efi], dt, false);
        }
        stepPhysics(dt);
      } else if (state.phase === 'fever') {
        state.playTime += dt;
        stepCleaver(dt);
        stepPhysics(dt);
        state.fever.timer -= dt;
        if (state.fever.timer <= 0) {
          state.fever.timer = 0;
          finalizeChopVictory();
        }
      } else {
        stepPhysics(dt);
      }
    }

    function queueChop(x, y, angle, isSmash) {
      if (state.phase !== 'playing' && state.phase !== 'fever') return false;
      state.hasPlayerActed = true;
      var cx = clamp(x, -HALF_W + 18, HALF_W - 18);
      var cy = clamp(y, -HALF_H + 18, HALF_H - 18);
      /* Default tap angle is vertical (Math.PI * 0.5) so Stage 8 umbrella genuinely blocks vertical taps! */
      var ang = typeof angle === 'number' ? angle : (Math.PI * 0.5);

      var wasAmbush = state.cleaver.isSleeping && state.fish &&
                      dist(cx, cy, state.fish.x, state.fish.y) <= state.fish.radius + 88;
      state.cleaver.isSleeping = false;
      state.cleaver.stillTimer = 0;
      state.cleaver.sleepTimer = 0;
      state.cleaver.targetX = cx;
      state.cleaver.targetY = cy;

      if (state.cleaver.state === 'windup' || state.cleaver.state === 'slam') {
        if (state.phase === 'fever') {
          state.chops++;
          if (isSmash) state.smashes++;
          pushFx({ type: 'knife_whoosh', x: cx, y: cy, angle: ang, power: isSmash ? 1.2 : 0.85 });
          executeStrike(cx, cy, ang, false);
          return true;
        }
        /* 130ms input buffer so rapid taps never drop */
        state.bufferedAction = { x: cx, y: cy, angle: ang, isSmash: !!isSmash, ttl: INPUT_BUFFER_SEC };
        return true;
      }

      state.chops++;
      if (isSmash) state.smashes++;
      state.cleaver.wasAmbush = !!wasAmbush;
      state.cleaver.state = 'windup';
      state.cleaver.stateTimer = 0;
      state.cleaver.pendingAction = { x: cx, y: cy, angle: ang, isSmash: !!isSmash, instant: state.phase === 'fever' };
      pushFx({ type: 'knife_whoosh', x: cx, y: cy, angle: ang, power: isSmash ? 1.2 : 0.85 });

      if (state.phase === 'playing' && !state.cleaver.wasAmbush) {
        var halfL = knifeDef.chopLen * 0.5;
        var dx = Math.cos(ang) * halfL;
        var dy = Math.sin(ang) * halfL;
        var targetingIng = false, qi, qIng;
        var dFishTap = state.fish ? dist(cx, cy, state.fish.x, state.fish.y) : 9999;
        for (qi = 0; qi < state.ingredients.length; qi++) {
          qIng = state.ingredients[qi];
          if (qIng.sliced) continue;
          if (dist(cx, cy, qIng.x, qIng.y) <= dFishTap &&
              segToPointDist(qIng.x, qIng.y, cx - dx, cy - dy, cx + dx, cy + dy).dist <= qIng.r + (isSmash ? 36 : 22)) {
            targetingIng = true; break;
          }
        }
        fishReactDodge(cx - dx, cy - dy, cx + dx, cy + dy, targetingIng);
      }
      return true;
    }

    function chopAt(x, y, angle) { return queueChop(x, y, angle, false); }
    function smashAt(x, y) { return queueChop(x, y, 0, true); }

    function moveCleaver(x, y) {
      var nx = clamp(x, -HALF_W + 18, HALF_W - 18);
      var ny = clamp(y, -HALF_H + 18, HALF_H - 18);
      if (dist(nx, ny, state.cleaver.targetX, state.cleaver.targetY) > 6) {
        state.cleaver.stillTimer = 0;
        if (state.cleaver.isSleeping) { state.cleaver.isSleeping = false; state.cleaver.state = 'idle'; }
      }
      state.cleaver.targetX = nx;
      state.cleaver.targetY = ny;
    }

    function triggerSleepBait() {
      if (state.phase !== 'playing' || state.mode === 'versus') return false;
      state.hasPlayerActed = true;
      if (state.fish && state.fish.state === 'taunt_dance') return false;
      state.cleaver.state = 'sleep';
      state.cleaver.isSleeping = true;
      state.cleaver.stillTimer = SLEEP_THRESHOLD;
      state.cleaver.sleepTimer = 0;
      state.cleaver.pendingAction = null;
      pushFx({ type: 'sleep_enter', x: state.cleaver.x, y: state.cleaver.y, power: 1.0 });
      return true;
    }

    function skipFever() {
      if (state.phase === 'fever') {
        state.fever.timer = 0;
        state.cleaver.pendingAction = null;
        state.cleaver.state = 'idle';
        state.cleaver.stateTimer = 0;
        state.bufferedAction = null;
        finalizeChopVictory();
        return true;
      }
      return false;
    }

    function cashOut() {
      if (state.mode === 'roguelike' && (state.phase === 'playing' || state.phase === 'perk_draft')) {
        state.phase = 'victory_chop';
        return true;
      }
      return false;
    }

    function nextVersusRound() {
      if (state.mode !== 'versus') return false;
      state.versusRound = state.versusRound === 1 ? 2 : 1;
      loadStage(state.stageIndex, 0);
      return true;
    }

    function setVersusFishInput(dx, dy, action) {
      state.versusInput.dx = clamp(dx || 0, -1, 1);
      state.versusInput.dy = clamp(dy || 0, -1, 1);
      if (action) state.versusInput.action = action;
    }

    function selectRoguelikePerk(perkId) {
      if (state.phase !== 'perk_draft') return false;
      var p = findByIdOrNull(PERK_DEFS, perkId);
      if (!p) return false;
      state.perkIds.push(p.id);
      state.mods = buildPerkMods(state.perkIds);
      var nextWave = state.wave + 1;
      loadStage((nextWave - 1) % STAGE_DEFS.length, nextWave);
      return true;
    }

    function setKnife(knifeId) {
      var k = findByIdOrNull(KNIFE_DEFS, knifeId);
      if (!k) return false;
      knifeDef = k; state.knifeId = k.id; state.cleaver.knifeId = k.id;
      return true;
    }

    function setKnifeMastery(level) {
      state.knifeMastery = clamp(Math.floor(Number(level) || 0), 0, 3);
      return state.knifeMastery;
    }

    function setBoard(boardId) {
      var b = findByIdOrNull(BOARD_DEFS, boardId);
      if (!b) return false;
      boardDef = b; state.boardId = b.id; resetBoardRoughness();
      return true;
    }

    function exportSnapshot() {
      var f = state.fish;
      return {
        type: 'snapshot',
        seq: ++state.versusSeq,
        seed: state.seed,
        t: state.time,
        phase: state.phase,
        score: state.score,
        versusTimer: state.versusTimer,
        versusMaxTimer: state.versusMaxTimer,
        versusTaunt: state.versusTaunt,
        versusRound: state.versusRound,
        versusRoundScores: { p1: state.versusRoundScores.p1, p2: state.versusRoundScores.p2 },
        versusDashCooldown: state.versusDashCooldown,
        versusSplashCooldown: state.versusSplashCooldown,
        versusTauntCooldown: state.versusTauntCooldown,
        gougeVersion: state.gougeVersion,
        gougeCount: state.gougeCount,
        gouges: state.gouges.slice(-40).map(function (g) {
          return { id: g.id, x: g.x, y: g.y, angle: g.angle, len: g.len, depth: g.depth, width: g.width, boardId: g.boardId };
        }),
        fillets: state.fillets.slice(0, MAX_FILLETS).map(function (fl) {
          return { id: fl.id, fishIndex: fl.fishIndex, stageId: fl.stageId, partType: fl.partType, t0: fl.t0, t1: fl.t1, x: fl.x, y: fl.y, z: fl.z, rx: fl.rx, ry: fl.ry, rz: fl.rz, radius: fl.radius, thickness: fl.thickness };
        }),
        ingredients: state.ingredients.map(function (ing) {
          return { id: ing.id, type: ing.type, x: ing.x, y: ing.y, z: ing.z, sliced: ing.sliced, chopsLeft: ing.chopsLeft, cutFrac: ing.cutFrac, rot: ing.rot };
        }),
        stains: state.stains.slice(0, 12).map(function (s) {
          return { id: s.id || 0, type: s.type, x: s.x, y: s.y, r: s.r, ttl: s.ttl, maxTtl: s.maxTtl, strength: s.strength };
        }),
        fish: f ? {
          x: f.x, y: f.y, z: f.z, vx: f.vx, vy: f.vy, vz: f.vz,
          angle: f.angle, pitch: f.pitch, roll: f.roll, state: f.state,
          prop: f.prop, hasProp: !!f.hasProp, bossHp: f.bossHp, bossMaxHp: f.bossMaxHp,
          clones: (f.clones || []).map(function (cl) {
            return { id: cl.id, x: cl.x, y: cl.y, angle: cl.angle, alpha: cl.alpha, ttl: cl.ttl };
          }),
          stunTimer: f.stunTimer, spicyTimer: f.spicyTimer, frozenTimer: f.frozenTimer, exposedTimer: f.exposedTimer
        } : null,
        cleaver: { x: state.cleaver.x, y: state.cleaver.y, z: state.cleaver.z, angle: state.cleaver.angle, state: state.cleaver.state }
      };
    }

    function applyRemoteAction(msg) {
      if (!msg || typeof msg !== 'object') return false;
      if (msg.type === 'chop') return chopAt(msg.x || 0, msg.y || 0, typeof msg.angle === 'number' ? msg.angle : Math.PI * 0.5);
      if (msg.type === 'smash') return smashAt(msg.x || 0, msg.y || 0);
      if (msg.type === 'move') { moveCleaver(msg.x || 0, msg.y || 0); return true; }
      if (msg.type === 'fish_input' || msg.type === 'fish_move') { setVersusFishInput(msg.dx || 0, msg.dy || 0, msg.action || null); return true; }
      if (msg.type === 'snapshot') {
        if (typeof msg.phase === 'string') state.phase = msg.phase;
        if (typeof msg.score === 'number') state.score = msg.score;
        if (typeof msg.versusTimer === 'number') state.versusTimer = msg.versusTimer;
        if (typeof msg.versusTaunt === 'number') state.versusTaunt = msg.versusTaunt;
        if (typeof msg.versusRound === 'number') state.versusRound = msg.versusRound;
        if (typeof msg.versusDashCooldown === 'number') state.versusDashCooldown = msg.versusDashCooldown;
        if (typeof msg.versusSplashCooldown === 'number') state.versusSplashCooldown = msg.versusSplashCooldown;
        if (typeof msg.versusTauntCooldown === 'number') state.versusTauntCooldown = msg.versusTauntCooldown;
        if (msg.versusRoundScores) {
          state.versusRoundScores.p1 = msg.versusRoundScores.p1 || 0;
          state.versusRoundScores.p2 = msg.versusRoundScores.p2 || 0;
        }
        if (typeof msg.gougeCount === 'number') state.gougeCount = msg.gougeCount;
        if (Array.isArray(msg.gouges)) {
          state.gouges = msg.gouges.map(function (g) {
            return { id: g.id || state.nextEntityId++, x: g.x, y: g.y, angle: g.angle, len: g.len, depth: g.depth, width: g.width, boardId: g.boardId || boardDef.id };
          });
          state.gougeVersion = typeof msg.gougeVersion === 'number' ? msg.gougeVersion : (state.gougeVersion + 1);
        }
        if (Array.isArray(msg.fillets)) {
          state.fillets = msg.fillets.map(function (fl) {
            return {
              id: fl.id || state.nextEntityId++, fishIndex: fl.fishIndex || 0, stageId: fl.stageId || state.stageId,
              partType: fl.partType || 'mid', t0: fl.t0, t1: fl.t1, x: fl.x, y: fl.y, z: fl.z || 6,
              vx: 0, vy: 0, vz: 0, rx: fl.rx || 0, ry: fl.ry || 0, rz: fl.rz || 0,
              vrx: 0, vry: 0, vrz: 0, radius: fl.radius || 28, thickness: fl.thickness || 12,
              colorTheme: state.fish ? state.fish.colorTheme : stageDef.colorTheme
            };
          });
        }
        if (Array.isArray(msg.ingredients)) {
          state.ingredients = msg.ingredients.map(function (ing) {
            var iDef = findById(ING_DEFS, ing.type);
            return {
              id: ing.id || state.nextEntityId++, type: iDef.id,
              x: ing.x, y: ing.y, z: ing.z || 0, vx: 0, vy: 0, vz: 0,
              r: iDef.r, hp: ing.chopsLeft || 1, maxChops: iDef.maxChops || 1,
              chopsLeft: typeof ing.chopsLeft === 'number' ? ing.chopsLeft : 1,
              chopStage: 0, cutFrac: typeof ing.cutFrac === 'number' ? ing.cutFrac : 1.0,
              tacticalFired: !!ing.sliced, sliced: !!ing.sliced, respawnTimer: 0,
              rot: ing.rot || 0, rotVel: 0, bobPhase: 0
            };
          });
        }
        if (Array.isArray(msg.stains)) {
          state.stains = msg.stains.map(function (s) {
            return {
              id: s.id || state.nextEntityId++,
              type: s.type, x: s.x, y: s.y, r: s.r,
              ttl: s.ttl, maxTtl: s.maxTtl || s.ttl, strength: s.strength || 1.0
            };
          });
          state.stainVersion++;
        }
        if (msg.cleaver) {
          state.cleaver.x = lerp(state.cleaver.x, msg.cleaver.x, 0.55);
          state.cleaver.y = lerp(state.cleaver.y, msg.cleaver.y, 0.55);
          state.cleaver.z = typeof msg.cleaver.z === 'number' ? msg.cleaver.z : state.cleaver.z;
          state.cleaver.angle = msg.cleaver.angle || state.cleaver.angle;
        }
        if (msg.fish && state.fish) {
          state.fish.x = lerp(state.fish.x, msg.fish.x, 0.55);
          state.fish.y = lerp(state.fish.y, msg.fish.y, 0.55);
          if (typeof msg.fish.z === 'number') state.fish.z = msg.fish.z;
          if (typeof msg.fish.vx === 'number') state.fish.vx = msg.fish.vx;
          if (typeof msg.fish.vy === 'number') state.fish.vy = msg.fish.vy;
          if (typeof msg.fish.pitch === 'number') state.fish.pitch = msg.fish.pitch;
          if (typeof msg.fish.roll === 'number') state.fish.roll = msg.fish.roll;
          if (typeof msg.fish.stunTimer === 'number') state.fish.stunTimer = msg.fish.stunTimer;
          if (typeof msg.fish.spicyTimer === 'number') { state.fish.spicyTimer = msg.fish.spicyTimer; state.fish.spicy = msg.fish.spicyTimer > 0; }
          if (typeof msg.fish.frozenTimer === 'number') { state.fish.frozenTimer = msg.fish.frozenTimer; state.fish.frozen = msg.fish.frozenTimer > 0; }
          if (typeof msg.fish.exposedTimer === 'number') { state.fish.exposedTimer = msg.fish.exposedTimer; state.fish.exposed = msg.fish.exposedTimer > 0; }
          if (typeof msg.fish.bossHp === 'number') state.fish.bossHp = msg.fish.bossHp;
          if (typeof msg.fish.bossMaxHp === 'number') state.fish.bossMaxHp = msg.fish.bossMaxHp;
          state.fish.angle = msg.fish.angle || state.fish.angle;
          state.fish.state = msg.fish.state || state.fish.state;
          if (msg.fish.prop !== undefined) {
            state.fish.prop = msg.fish.prop;
            state.fish.hasProp = typeof msg.fish.hasProp === 'boolean' ? msg.fish.hasProp : !!msg.fish.prop;
          } else if (typeof msg.fish.hasProp === 'boolean') {
            state.fish.hasProp = msg.fish.hasProp;
          }
          if (Array.isArray(msg.fish.clones)) {
            state.fish.clones = msg.fish.clones.map(function (cl) {
              return { id: cl.id || state.nextEntityId++, x: cl.x, y: cl.y, angle: cl.angle || 0, vx: 0, vy: 0, spineAngles: makeZeroSpine(), ttl: cl.ttl || 3, alpha: cl.alpha || 0.7 };
            });
          }
        }
        return true;
      }
      return false;
    }

    function drainFxEvents() {
      var out = state.fxEvents.slice();
      state.fxEvents = [];
      return out;
    }

    function getRenderState() {
      return {
        mode: state.mode, phase: state.phase, time: state.time, hitstop: state.hitstop,
        shakeAmp: state.shakeAmp, shakeAngle: state.shakeAngle,
        boardId: state.boardId, knifeId: state.knifeId, knifeMastery: state.knifeMastery,
        stageIndex: state.stageIndex, stageId: state.stageId,
        wave: state.wave, waveTimer: state.waveTimer, waveTimeLimit: state.waveTimeLimit,
        bossMultiWave: state.bossMultiWave,
        dailyDateKey: state.dailyDateKey, dailyModifierId: state.dailyModifierId,
        dailyStep: state.dailyStep, dailyTotal: state.dailyStages.length,
        roughnessGrid: state.roughnessGrid, gougeVersion: state.gougeVersion,
        gougeCount: state.gougeCount, gouges: state.gouges,
        stainVersion: state.stainVersion, stains: state.stains,
        ingredients: state.ingredients, ingPieces: state.ingPieces,
        cleaver: state.cleaver, fish: state.fish, extraFishes: state.extraFishes,
        fillets: state.fillets, fever: state.fever,
        score: state.score, combo: state.combo, maxCombo: state.maxCombo,
        chops: state.chops, coins: state.coins, lastWaveReward: state.lastWaveReward,
        perkIds: state.perkIds, perkChoices: state.perkChoices,
        versusTimer: state.versusTimer, versusMaxTimer: state.versusMaxTimer,
        versusTaunt: state.versusTaunt, versusTauntGoal: state.versusTauntGoal,
        versusRound: state.versusRound, versusRoundScores: state.versusRoundScores,
        versusDashCooldown: state.versusDashCooldown,
        versusSplashCooldown: state.versusSplashCooldown,
        versusTauntCooldown: state.versusTauntCooldown,
        starTargets: getScaledTargets(stageDef.starTargets),
        tameCondition: stageDef.tameCondition || 'chop_veggies_or_gentle'
      };
    }

    function getRank() {
      var st = getScaledTargets(stageDef.starTargets);
      var s3 = st.threeStarScore;
      var s2 = st.twoStarScore;
      var ssScore = st.ssScore;
      var rawScore = Number(state.score);
      var score = isFinite(rawScore) ? Math.max(0, Math.min(1e7, Math.round(rawScore))) : 0;
      if (state.phase === 'victory_tamed') return 'TAMED';
      if (score <= 0) return 'ZERO';
      if (score >= ssScore) return 'SS';
      if (score >= s3) return 'S';
      if (score >= s2) return 'A';
      if (score >= Math.round(s2 * 0.55)) return 'B';
      return 'C';
    }

    function computePerf(st) {
      var scaled = getScaledTargets(st);
      var s3 = scaled.threeStarScore;
      var s2 = scaled.twoStarScore;
      var ssScore = scaled.ssScore;
      var rawScore = Number(state.score);
      var score = isFinite(rawScore) ? Math.max(0, Math.min(1e7, Math.round(rawScore))) : 0;
      var avgScore = Math.round(s2 * 1.45);
      var isTamed = state.phase === 'victory_tamed';
      var beatPct = 0;

      if (isTamed) {
        var stageNum = stageDef.stageNum || 1;
        var scoreVar = clamp(score / Math.max(1, s3) * 3.0, 0, 3.0);
        var vegVar = clamp((state.vegChops || 0) * 0.16, 0, 1.8);
        var timePen = clamp(Math.max(0, (state.playTime || 0) - 8) * 0.09, 0, 2.8);
        var harmPen = state.fishHarmed ? 4.5 : 0;
        var microJitter = (((score * 7 + (state.vegChops || 0) * 13 + Math.round((state.playTime || 0) * 10)) % 11) - 5) * 0.06;
        beatPct = clamp(86.4 + stageNum * 0.62 + scoreVar + vegVar - timePen - harmPen + microJitter, 81.5, 99.4);
      } else if (score <= 0) {
        beatPct = 0.0;
      } else if (score < Math.round(s2 * 0.55)) {
        beatPct = (score / Math.max(1, Math.round(s2 * 0.55))) * 24.0;
      } else if (score < s2) {
        beatPct = 24.0 + ((score - Math.round(s2 * 0.55)) / Math.max(1, s2 - Math.round(s2 * 0.55))) * 28.0;
      } else if (score < s3) {
        beatPct = 52.0 + ((score - s2) / Math.max(1, s3 - s2)) * 34.5;
      } else if (score < ssScore) {
        beatPct = 86.5 + ((score - s3) / Math.max(1, ssScore - s3)) * 8.5;
      } else {
        var extra = (score - ssScore) / Math.max(800, s3 * 0.9);
        beatPct = 95.0 + 4.7 * (1 - Math.exp(-extra * 3.4));
      }
      beatPct = Math.round(clamp(beatPct, 0, 99.7) * 10) / 10;
      var topPct = Math.max(0.3, Math.round((100 - beatPct) * 10) / 10);
      var vsAvgDiff = score - avgScore;
      var vsAvgRatio = avgScore > 0 ? Math.round((score / avgScore) * 10) / 10 : 1.0;

      var nextTierScore = 0, nextTierPct = 0;
      if (!isTamed && score > 0) {
        if (score < s2) { nextTierScore = s2; nextTierPct = 52; }
        else if (score < s3) { nextTierScore = s3; nextTierPct = 86; }
        else if (score < ssScore) { nextTierScore = ssScore; nextTierPct = 95; }
        else { nextTierScore = Math.round(ssScore * 1.35); nextTierPct = 99; }
      }
      var nextTierGap = nextTierScore > score ? (nextTierScore - score) : 0;

      var feverDur = Math.max(1.2, (state.fever && state.fever.maxTimer) ? state.fever.maxTimer : 4.8);
      var feverChops = (state.fever && state.fever.chops) ? state.fever.chops : 0;
      var cps = feverChops > 0 ? Math.round((feverChops / feverDur) * 10) / 10 : 0;
      var masterRatio = cps > 0 ? Math.round((cps / 3.4) * 10) / 10 : 0;
      var dishCount = state.fever && state.fever.pieces > 0 ? Math.max(1, Math.round(state.fever.pieces / 6)) : 0;

      var rankNow = getRank();
      var tierKey = 'novice';
      if (isTamed) tierKey = 'tamed_rare';
      else if (rankNow === 'SS') tierKey = beatPct >= 99.0 ? 'legend_1' : 'god_5';
      else if (rankNow === 'S') tierKey = 'master_15';
      else if (rankNow === 'A') tierKey = 'pro_35';
      else if (rankNow === 'B') tierKey = 'rookie_60';
      else tierKey = 'novice';

      return {
        beatPct: beatPct,
        topPct: topPct,
        avgScore: avgScore,
        vsAvgDiff: vsAvgDiff,
        vsAvgRatio: vsAvgRatio,
        nextTierScore: nextTierScore,
        nextTierPct: nextTierPct,
        nextTierGap: nextTierGap,
        cps: cps,
        masterRatio: masterRatio,
        dishCount: dishCount,
        tierKey: tierKey,
        bossMaxHp: stageDef.bossHp || 1
      };
    }

    function getSummary() {
      var st = getScaledTargets(stageDef.starTargets);
      var stars = 0;
      if (state.phase === 'victory_tamed') stars = 3;
      else if (state.phase === 'victory_chop' || state.phase === 'perk_draft') {
        if (state.score >= st.threeStarScore) stars = 3;
        else if (state.score >= st.twoStarScore) stars = 2;
        else stars = 1;
      }
      var perf = computePerf(stageDef.starTargets);
      return {
        mode: state.mode, phase: state.phase, stageIndex: state.stageIndex, stageId: state.stageId,
        wave: state.wave, boardId: state.boardId, knifeId: state.knifeId, knifeMastery: state.knifeMastery,
        score: state.score, rank: getRank(), stars: stars, starTargets: st, perf: perf,
        chops: state.chops, vegChops: state.vegChops, gougeCount: state.gougeCount,
        feverChops: state.fever.chops, feverPieces: state.fever.pieces, isSuperFever: state.fever.isSuper,
        maxCombo: state.maxCombo, coins: state.coins, lastWaveReward: state.lastWaveReward,
        coinMult: state.mods.coinMult, playTime: state.playTime,
        tamed: state.phase === 'victory_tamed',
        fishHarmed: !!state.fishHarmed,
        tameProgress: state.fish ? state.fish.tameProgress : 0,
        tameGoal: state.fish ? state.fish.tameGoal : 0,
        dailyDateKey: state.dailyDateKey, dailyModifierId: state.dailyModifierId,
        perkIds: state.perkIds.slice(),
        versusRound: state.versusRound, versusRoundScores: state.versusRoundScores,
        stats: {
          danceBreaks: state.danceBreaks, dancesWatched: state.dancesWatched, sleepAmbushes: state.sleepAmbushes,
          parryBlocks: state.parryBlocks, puffedBounces: state.puffedBounces, armorClangs: state.armorClangs,
          clonesPopped: state.clonesPopped, lemonCleans: state.lemonCleans, garlicStuns: state.garlicStuns,
          chiliBurns: state.chiliBurns, iceFreezes: state.iceFreezes, soyExposes: state.soyExposes,
          aromaIgnites: state.aromaIgnites, saltScatters: state.saltScatters,
          firstLethalChops: state.statsFlags.firstLethalChops,
          spicyInverted: !!state.statsFlags.spicyInverted,
          chiliSpeedUsed: !!state.statsFlags.spicyInverted,
          fishHarmed: !!state.fishHarmed,
          leekDisarmed: state.statsFlags.leekDisarmed,
          umbrellaFlanked: state.statsFlags.umbrellaFlanked, armorBroken: state.statsFlags.armorBroken,
          aromaFogTriggered: state.statsFlags.aromaFogTriggered
        }
      };
    }

    loadStage(stageIndex, state.wave);

    return {
      step: step, chopAt: chopAt, smashAt: smashAt, moveCleaver: moveCleaver,
      triggerSleepBait: triggerSleepBait, skipFever: skipFever, cashOut: cashOut,
      nextVersusRound: nextVersusRound, setVersusFishInput: setVersusFishInput,
      selectRoguelikePerk: selectRoguelikePerk, setKnife: setKnife, setKnifeMastery: setKnifeMastery, setBoard: setBoard,
      resetBoard: resetBoardRoughness, spawnIngredient: spawnIngredient, loadStage: loadStage,
      exportSnapshot: exportSnapshot, applyRemoteAction: applyRemoteAction,
      drainFxEvents: drainFxEvents, getRenderState: getRenderState, getSummary: getSummary
    };
  }

  function checkAchievements(profile) {
    profile = profile || {};
    var cleared = profile.clearedStages || {};
    var tamed = profile.tamedStages || {};
    var knives = profile.unlockedKnives || ['iron_cleaver'];
    var boards = profile.unlockedBoards || ['camphor_wood'];
    var unlocked = [], tamedCount = 0, k;
    for (k in tamed) { if (tamed.hasOwnProperty(k) && tamed[k]) tamedCount++; }
    function addIf(id, cond) { if (cond) unlocked.push(id); }

    addIf('ach_first_chop', (profile.totalChops || 0) >= 1);
    addIf('ach_first_blood', (profile.totalVictories || 0) >= 1);
    addIf('ach_first_tame', tamedCount >= 1);
    addIf('ach_board_shredder', (profile.maxGouges || 0) >= 50);
    addIf('ach_sleep_angler', (profile.sleepAmbushes || 0) >= 1);
    addIf('ach_dance_breaker', (profile.danceBreaks || 0) >= 1);
    addIf('ach_garlic_sneeze', (profile.garlicStuns || 0) >= 3);
    addIf('ach_chili_chaos', (profile.chiliBurns || 0) >= 3);
    addIf('ach_lemon_master', (profile.lemonCleans || 0) >= 2);
    addIf('ach_salt_warden', (profile.saltScatters || 0) >= 3);
    addIf('ach_frost_keeper', (profile.iceFreezes || 0) >= 3);
    addIf('ach_ink_detective', (profile.soyExposes || 0) >= 2);
    addIf('ach_wok_fog', (profile.aromaIgnites || 0) >= 1);
    addIf('ach_fever_10', (profile.maxFeverPieces || 0) >= 10);
    addIf('ach_fever_20', (profile.maxFeverPieces || 0) >= 20);
    addIf('ach_one_shot', (profile.bestLethalChops || 99) === 1);
    addIf('ach_peaceful_chef', (profile.peacefulTames || 0) >= 1);
    addIf('ach_stage_5', !!cleared.rainbow_dancer || !!cleared[4]);
    addIf('ach_stage_12', !!cleared.destiny_koi || !!cleared[11]);
    addIf('ach_all_tamed', tamedCount >= 12);
    addIf('ach_knives_3', knives.length >= 3);
    addIf('ach_knives_8', knives.length >= 8);
    addIf('ach_boards_4', boards.length >= 4);
    addIf('ach_rogue_wave_3', (profile.bestWave || 0) >= 3);
    addIf('ach_rogue_wave_6', (profile.bestWave || 0) >= 6);
    addIf('ach_rogue_wave_12', (profile.bestWave || 0) >= 12);
    addIf('ach_daily_clear', (profile.dailyClears || 0) >= 1);
    addIf('ach_versus_chef', (profile.versusChefWins || 0) >= 1);
    addIf('ach_versus_fish', (profile.versusFishWins || 0) >= 1);
    addIf('ach_sandbox_mad', (profile.sandboxChops || 0) >= 60);
    addIf('ach_armor_breaker', (profile.armorBrokenCount || 0) >= 1);
    addIf('ach_leek_disarm', (profile.leekDisarmedCount || 0) >= 1);
    addIf('ach_umbrella_flank', (profile.umbrellaFlankedCount || 0) >= 1);
    addIf('ach_spicy_invert', (profile.spicyInvertCount || 0) >= 1);
    addIf('ach_watch_dance', (profile.dancesWatched || 0) >= 1);
    addIf('ach_thousand_cuts', (profile.totalChops || 0) >= 888);
    return unlocked;
  }

  var DFCSim = {
    BOARD_W: BOARD_W, BOARD_H: BOARD_H, GRID_COLS: GRID_COLS, GRID_ROWS: GRID_ROWS,
    SPINE_SEGS: SPINE_SEGS, SLEEP_THRESHOLD: SLEEP_THRESHOLD,
    VERSUS_SURVIVE_SEC: VERSUS_SURVIVE_SEC, VERSUS_TAUNT_GOAL: VERSUS_TAUNT_GOAL,
    DAILY_MODIFIERS: DAILY_MODIFIERS,
    BOARD_DEFS: BOARD_DEFS, KNIFE_DEFS: KNIFE_DEFS, ING_DEFS: ING_DEFS,
    STAGE_DEFS: STAGE_DEFS, PERK_DEFS: PERK_DEFS, ACHIEVEMENT_DEFS: ACHIEVEMENT_DEFS,
    makeRng: makeRng, getDailyDateKey: getDailyDateKey, getDailyModifierId: getDailyModifierId,
    computeStageReward: computeStageReward, buildPerkMods: buildPerkMods,
    checkAchievements: checkAchievements, createGame: createGame
  };

  root.DFCSim = DFCSim;
  if (typeof module !== 'undefined' && module.exports) module.exports = DFCSim;
})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));
