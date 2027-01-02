/* 50/50 Cut: Grand Chef v5.0 | 3 Chapters (30 Dishes / 90 Stars) + 8 Blades (Lv.1-5 Forge) + 7 Boards + 24 Bounties + Supporter Cosmetic Easter Egg
 * Pure ES5, zero em-dashes, zero Han characters, 100% mapped to all 30 illustrated dishes
 */
(function (global) {
  'use strict';

  var S = global.SPLIT_SEASONS && global.SPLIT_SEASONS.ACTIVE;
  var CH1_DISHES = (S && S.dishes) ? S.dishes : [
        { id: 'yule_log',         speed: 1.08, slant: 6,   horiz: false, rot: 0,     blind: false },
        { id: 'gingerbread',      speed: 1.15, slant: -12, horiz: false, rot: 0,     blind: false },
        { id: 'pine_cookie',      speed: 1.22, slant: 0,   horiz: true,  rot: 0,     blind: false },
        { id: 'santa_boot',       speed: 1.26, slant: 0,   horiz: true,  rot: 0,     blind: false },
        { id: 'snowman_mochi',    speed: 1.30, slant: 18,  horiz: false, rot: 0,     blind: false },
        { id: 'reindeer_cake',    speed: 1.34, slant: -16, horiz: false, rot: 0.22,  blind: false },
        { id: 'nye_clock',        speed: 1.38, slant: 20,  horiz: false, rot: -0.26, blind: false },
        { id: 'champagne_bottle', speed: 1.42, slant: 0,   horiz: true,  rot: 0,     blind: false },
        { id: 'firework_cake',    speed: 1.46, slant: 24,  horiz: false, rot: 0.30,  blind: false },
        { id: 'gift_parcel',      speed: 1.48, slant: -20, horiz: false, rot: -0.24, blind: false },
        { id: 'gold_bell',        speed: 1.52, slant: 0,   horiz: true,  rot: 0.18,  blind: false },
        { id: 'blind_star',       speed: 1.40, slant: 32,  horiz: false, rot: 0,     blind: true  },
        { id: 'blind_crescent',   speed: 1.46, slant: -28, horiz: false, rot: 0,     blind: true  },
        { id: 'blind_bell_badge', speed: 1.52, slant: 22,  horiz: false, rot: 0,     blind: true  }
      ];

  var CHAPTERS = [
    {
      id: 'ch01_bakery', num: 1, theme: 'bakery', defaultBoard: (S && S.defaultBoard) || 'walnut',
      name: (S && S.chapterName) || 'Ch.1 · Holiday Patisserie',
      tag: (S && S.chapterTag) || '14 Festive Illusion Cuts',
      dishes: CH1_DISHES
    },
    {
      id: 'ch02_izakaya', num: 2, theme: 'izakaya', defaultBoard: 'hinoki',
      name: 'Ch.2 · Midnight Izakaya', tag: '8 Surgical Sushi Cuts',
      dishes: [
        { id: 'salmon',        speed: 1.18, slant: 10,  horiz: false, rot: 0,     blind: false },
        { id: 'tamago',        speed: 1.24, slant: -14, horiz: false, rot: 0,     blind: false },
        { id: 'wagyu',         speed: 1.32, slant: 22,  horiz: false, rot: 0.22,  blind: false },
        { id: 'toro',          speed: 1.38, slant: 0,   horiz: true,  rot: 0,     blind: false },
        { id: 'taiyaki',       speed: 1.44, slant: -18, horiz: false, rot: -0.26, blind: false },
        { id: 'ebi_fry',       speed: 1.50, slant: 0,   horiz: true,  rot: 0.24,  blind: false },
        { id: 'blind_yokan',   speed: 1.44, slant: 28,  horiz: false, rot: 0,     blind: true  },
        { id: 'blind_onigiri', speed: 1.52, slant: -26, horiz: false, rot: 0,     blind: true  }
      ]
    },
    {
      id: 'ch03_soap', num: 3, theme: 'soap', defaultBoard: 'marble',
      name: 'Ch.3 · Crisp Soap Atelier', tag: '8 Layered ASMR Carvings',
      dishes: [
        { id: 'berry_soap',   speed: 1.20, slant: 8,   horiz: false, rot: 0,     blind: false },
        { id: 'mint_soap',    speed: 1.28, slant: -16, horiz: false, rot: 0.20,  blind: false },
        { id: 'cloud_soap',   speed: 1.34, slant: 20,  horiz: false, rot: -0.24, blind: false },
        { id: 'rainbow_soap', speed: 1.42, slant: 0,   horiz: true,  rot: 0,     blind: false },
        { id: 'honey_soap',   speed: 1.46, slant: 24,  horiz: false, rot: 0.28,  blind: false },
        { id: 'geode_soap',   speed: 1.54, slant: 0,   horiz: true,  rot: -0.22, blind: false },
        { id: 'blind_nebula', speed: 1.46, slant: 32,  horiz: false, rot: 0,     blind: true  },
        { id: 'blind_heart',  speed: 1.54, slant: -24, horiz: false, rot: 0,     blind: true  }
      ]
    }
  ];

  var ALL_DISHES = [];
  var DISH_MAP = {};
  for (var c = 0; c < CHAPTERS.length; c++) {
    var ch = CHAPTERS[c];
    for (var d = 0; d < ch.dishes.length; d++) {
      var item = ch.dishes[d];
      var rec = {
        id: item.id,
        chapterId: ch.id,
        theme: ch.theme,
        speed: item.speed,
        slant: item.slant,
        horiz: item.horiz,
        rot: item.rot,
        blind: item.blind,
        index: ALL_DISHES.length
      };
      ALL_DISHES.push(rec);
      DISH_MAP[rec.id] = rec;
    }
  }

  var BLADES = [
    {
      id: 'santoku', cost: 0, perk: 'Balanced', coinMul: 1.0, speedMul: 1.0,
      name: 'Classic Chef Santoku', desc: 'Brushed high-carbon steel with balanced walnut grip.',
      blade1: '#f5f0e6', blade2: '#cbd5e1', edge: '#ffffff', handle: '#462819', bolster: '#e8c072',
      flash: 'rgba(255,252,232,1)', guide: 'rgba(255,236,178,0.95)', sw: 'linear-gradient(135deg,#f8fafc,#94a3b8)',
      pitchMul: 1.0
    },
    {
      id: 'damascus', cost: 180, perk: '+15% Coins', coinMul: 1.15, speedMul: 1.0,
      name: '67-Layer Damascus Gyuto', desc: 'Rippled frost-steel edge · +15% Run Coins.',
      blade1: '#e0f2fe', blade2: '#64748b', edge: '#7dd3fc', handle: '#1e293b', bolster: '#94a3b8',
      flash: 'rgba(125,211,252,1)', guide: 'rgba(125,211,252,0.95)', sw: 'linear-gradient(135deg,#bae6fd,#334155)',
      pitchMul: 1.12
    },
    {
      id: 'gold_pastry', cost: 260, perk: '-4% Speed', coinMul: 1.10, speedMul: 0.96,
      name: 'Gilded Patisserie Blade', desc: '24K champagne gold edge · -4% Glide Speed, +10% Coins.',
      blade1: '#fef08a', blade2: '#d97706', edge: '#fffbeb', handle: '#451a03', bolster: '#fde047',
      flash: 'rgba(253,224,71,1)', guide: 'rgba(253,224,71,0.96)', sw: 'linear-gradient(135deg,#fef08a,#b45309)',
      pitchMul: 1.2
    },
    {
      id: 'obsidian_yanagi', cost: 380, perk: '+20% Coins', coinMul: 1.20, speedMul: 1.0,
      name: 'Obsidian Yanagiba', desc: 'Volcanic dark-steel sashimi blade · +20% Run Coins.',
      blade1: '#3f3f46', blade2: '#09090b', edge: '#fb7185', handle: '#18181b', bolster: '#e11d48',
      flash: 'rgba(251,113,133,1)', guide: 'rgba(251,113,133,0.95)', sw: 'linear-gradient(135deg,#27272a,#e11d48)',
      pitchMul: 0.88
    },
    {
      id: 'sakura_ceramic', cost: 520, perk: '-7% Speed', coinMul: 1.15, speedMul: 0.93,
      name: 'Sakura Ceramic Knife', desc: 'Featherweight zirconia edge · -7% Glide Speed, +15% Coins.',
      blade1: '#fff1f2', blade2: '#f9a8d4', edge: '#ffffff', handle: '#831843', bolster: '#fbcfe8',
      flash: 'rgba(249,168,212,1)', guide: 'rgba(251,207,232,0.96)', sw: 'linear-gradient(135deg,#fce7f3,#db2777)',
      pitchMul: 1.28
    },
    {
      id: 'jade_cleaver', cost: 780, perk: '+25% Coins', coinMul: 1.25, speedMul: 0.96,
      name: 'Imperial Jade Blade', desc: 'Emerald forged steel · -4% Speed, +25% Run Coins.',
      blade1: '#a7f3d0', blade2: '#059669', edge: '#fef08a', handle: '#064e3b', bolster: '#facc15',
      flash: 'rgba(52,211,153,1)', guide: 'rgba(110,231,183,0.96)', sw: 'linear-gradient(135deg,#6ee7b7,#047857)',
      pitchMul: 1.06
    },
    {
      id: 'meteor_gyuto', cost: 1200, perk: '-9% Speed', coinMul: 1.30, speedMul: 0.91,
      name: 'Meteorite Master Gyuto', desc: 'Star-forged alloy edge · -9% Steady Glide, +30% Coins.',
      blade1: '#e9d5ff', blade2: '#581c87', edge: '#fde047', handle: '#1e1b4b', bolster: '#c084fc',
      flash: 'rgba(216,180,254,1)', guide: 'rgba(233,213,255,0.96)', sw: 'linear-gradient(135deg,#d8b4fe,#3b0764)',
      pitchMul: 0.94
    },
    {
      id: 'celestial_cleaver', cost: 1800, perk: '+40% Coins', coinMul: 1.40, speedMul: 0.90,
      name: 'Celestial 3-Star Cleaver', desc: 'Grand Chef heirloom blade · -10% Speed, +40% Coins.',
      blade1: '#fef3c7', blade2: '#b45309', edge: '#ffffff', handle: '#450a0a', bolster: '#facc15',
      flash: 'rgba(254,240,138,1)', guide: 'rgba(253,224,71,0.98)', sw: 'linear-gradient(135deg,#fef08a,#991b1b)',
      pitchMul: 1.15
    },
    {
      id: 'supporter_heirloom', cost: 0, secretBonus: true, perk: 'Heirloom Cosmetic', coinMul: 1.0, speedMul: 1.0,
      name: 'Chef Heirloom Gold Blade', desc: 'Supporter Easter Egg · Gilded blade & bespoke chime (purely cosmetic, fair ranked play).',
      blade1: '#fffbeb', blade2: '#d97706', edge: '#ffffff', handle: '#2c1118', bolster: '#fde047',
      flash: 'rgba(254,240,138,1)', guide: 'rgba(253,224,71,0.98)', sw: 'linear-gradient(135deg,#fffbeb,#b45309)',
      pitchMul: 1.18
    }
  ];

  var BOARDS = [
    {
      id: 'walnut', cost: 0, img: 'walnut', tint: '',
      name: 'American Walnut Block', desc: 'Rich butcher-block hardwood made for festive pastries.',
      border: '#4c2912', rivet: '#ecc673', sw: 'linear-gradient(135deg,#9a6338,#4a2812)'
    },
    {
      id: 'hinoki', cost: 0, img: 'hinoki', tint: '',
      name: 'Japanese Hinoki Board', desc: 'Warm honey cypress counter built for sashimi precision.',
      border: '#8c6232', rivet: '#3a3228', sw: 'linear-gradient(135deg,#f3dfb8,#c59b5f)'
    },
    {
      id: 'marble', cost: 0, img: 'marble', tint: '',
      name: 'Carrara Pastry Marble', desc: 'Cool Italian white marble veined with soft gold quartz.',
      border: '#9f9482', rivet: '#d4af5f', sw: 'linear-gradient(135deg,#f7f5f2,#bcb6ae)'
    },
    {
      id: 'slate', cost: 220, img: 'slate', tint: '',
      name: 'Chef Black Slate', desc: 'Hand-cleft obsidian stone framed in satin brass trim.',
      border: '#475569', rivet: '#eab308', sw: 'linear-gradient(135deg,#334155,#0f172a)'
    },
    {
      id: 'rose_marble', cost: 420, img: 'marble', tint: 'rgba(219,112,147,0.18)',
      name: 'Rose Quartz Slab', desc: 'Blush-tinted stone slab with champagne gold rivets.',
      border: '#9d4c68', rivet: '#fde68a', sw: 'linear-gradient(135deg,#fce7f3,#be5275)'
    },
    {
      id: 'jade_slab', cost: 680, img: 'slate', tint: 'rgba(16,122,94,0.34)',
      name: 'Imperial Jade Stone', desc: 'Emerald porcelain glaze over dark chef slate.',
      border: '#115e59', rivet: '#facc15', sw: 'linear-gradient(135deg,#2dd4bf,#064e3b)'
    },
    {
      id: 'obsidian_gold', cost: 1400, img: 'slate', tint: 'rgba(180,120,24,0.22)',
      name: 'Gilded Obsidian Table', desc: 'Warm bronze-veined volcanic stone with solid brass pins.',
      border: '#92400e', rivet: '#fde047', sw: 'linear-gradient(135deg,#78350f,#0c0a09)'
    },
    {
      id: 'ebony_gold', cost: 0, secretBonus: true, img: 'walnut', tint: 'rgba(54,14,32,0.34)',
      name: 'Gilded Rosewood Block', desc: 'Supporter Easter Egg · Deep rosewood grain with gold rivets.',
      border: '#a16207', rivet: '#fef08a', sw: 'linear-gradient(135deg,#6b213e,#1c0a12)'
    }
  ];

  var BOUNTIES = [
    { id: 'bt_dish3',   coins: 80,  target: 3,  stat: 'dishesCleared',   name: 'First Service',   desc: 'Earn at least 1★ on any 3 Menu Dishes' },
    { id: 'bt_dish10',  coins: 160, target: 10, stat: 'dishesCleared',   name: 'Line Chef',       desc: 'Clear 10 distinct Dishes (incl. seasonal archive)' },
    { id: 'bt_dish20',  coins: 260, target: 20, stat: 'dishesCleared',   name: 'Sous Chef Tour',  desc: 'Clear 20 distinct Dishes across seasons' },
    { id: 'bt_dish30',  coins: 420, target: 30, stat: 'dishesCleared',   name: 'Full 30 Menu',    desc: 'Clear 30 distinct Dishes across chapters' },
    { id: 'bt_st15',    coins: 100, target: 15, stat: 'totalStars',      name: 'Rising Star',     desc: 'Earn 15★ total (incl. legacy seasonal stars)' },
    { id: 'bt_st45',    coins: 240, target: 45, stat: 'totalStars',      name: 'Halfway Master',  desc: 'Earn 45★ total in Chef Mastery' },
    { id: 'bt_st80',    coins: 480, target: 80, stat: 'totalStars',      name: '3-Star Legend',   desc: 'Earn 80★ out of 90★ total mastery' },
    { id: 'bt_surg3',   coins: 100, target: 3,  stat: 'surgicalCuts',    name: 'Laser Eye',       desc: 'Land 3 surgical cuts within ±1.00%' },
    { id: 'bt_surg15',  coins: 220, target: 15, stat: 'surgicalCuts',    name: '15 Surgical',     desc: 'Land 15 surgical cuts within ±1.00%' },
    { id: 'bt_surg50',  coins: 440, target: 50, stat: 'surgicalCuts',    name: '50 Surgical',     desc: 'Land 50 surgical cuts within ±1.00%' },
    { id: 'bt_crown5',  coins: 360, target: 5,  stat: 'crownCuts',       name: 'Crown Precision', desc: 'Land 5 Platinum Crown cuts within ±0.30%' },
    { id: 'bt_blind3',  coins: 140, target: 3,  stat: 'blindMasters',    name: 'Blind Instinct',  desc: 'Slice 3 Cloche blind cuts within ±3.00%' },
    { id: 'bt_blind12', coins: 300, target: 12, stat: 'blindMasters',    name: 'No-Look Chef',    desc: 'Slice 12 Cloche blind cuts within ±3.00%' },
    { id: 'bt_end5',    coins: 140, target: 5,  stat: 'bestEndless',     name: 'Endless Five',    desc: 'Clear 5 consecutive cuts in Endless Ladder' },
    { id: 'bt_end12',   coins: 340, target: 12, stat: 'bestEndless',     name: 'Endless Legend',  desc: 'Clear 12 consecutive cuts in Endless Ladder' },
    { id: 'bt_duel3',   coins: 200, target: 3,  stat: 'duelPlayed',      name: 'Tabletop Rival',  desc: 'Finish 3 matches in 2P Split Duel' },
    { id: 'bt_daily1',  coins: 100, target: 1,  stat: 'dailyWins',       name: 'Daily Shift',     desc: 'Complete any Daily 5-Cut Sprint (>=70%)' },
    { id: 'bt_daily3',  coins: 240, target: 3,  stat: 'dailyStreak',     name: '3-Day Streak',    desc: 'Hit a 3-day Daily 5 consecutive streak' },
    { id: 'bt_gear2',   coins: 160, target: 2,  stat: 'unlockedGear',    name: 'Blade Collector', desc: 'Unlock any 2 premium Blades or Boards' },
    { id: 'bt_gear8',     coins: 520, target: 8,  stat: 'unlockedGear',    name: 'Atelier Legend',  desc: 'Unlock 8 premium Blades or Boards' },
    { id: 'bt_crown_10',  coins: 420, target: 10, stat: 'dishCrowns',      name: 'Crown Collector', desc: 'Earn a Platinum Crown (±0.30%) on 10 distinct dishes' },
    { id: 'bt_crown_30',  coins: 980, target: 30, stat: 'dishCrowns',      name: '30-Crown God',    desc: 'Earn a Platinum Crown (±0.30%) on all 30 menu dishes' },
    { id: 'bt_forge_lv3', coins: 360, target: 3,  stat: 'maxForgeLv',      name: 'Master Forged',   desc: 'Forge any owned blade up to Lv.3' },
    { id: 'bt_forge_max', coins: 880, target: 5,  stat: 'maxForgeLv',      name: 'Grand Relic',     desc: 'Forge any owned blade to max Lv.5' }
  ];

  var RANKS = [
    { minStars: 0,  name: 'Prep Apprentice' },
    { minStars: 12, name: 'Pastry Commis' },
    { minStars: 28, name: 'Sushi Artisan' },
    { minStars: 48, name: 'Head Chef' },
    { minStars: 68, name: 'Executive Chef' },
    { minStars: 84, name: '3-Star Knife God' }
  ];

  global.SPLIT_CAMPAIGN = {
    CHAPTERS: CHAPTERS,
    ALL_DISHES: ALL_DISHES,
    DISH_MAP: DISH_MAP,
    BLADES: BLADES,
    BOARDS: BOARDS,
    BOUNTIES: BOUNTIES,
    RANKS: RANKS,
    MAX_STARS: ALL_DISHES.length * 3,
    BLADE_FORGE_MAX: 5,
    BLADE_FORGE_COSTS: [0, 320, 680, 1280, 2200]
  };
})(window);
