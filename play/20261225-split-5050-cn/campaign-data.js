/* 一刀分一半：三星刀神 v5.0 | 3大工坊章节(30道菜90★) + 8把传奇名刀(Lv.1-5锻造) + 7块大师砧板 + 24项悬赏 + 老粉静默典藏彩蛋
 * Pure ES5, zero em-dashes, 100% mapped to the 30 custom illustrated shapes in engine.js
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
      name: (S && S.chapterName) || '第1章 · 圣诞跨年甜品坊',
      tag: (S && S.chapterTag) || '14道节庆视觉陷阱',
      dishes: CH1_DISHES
    },
    {
      id: 'ch02_izakaya', num: 2, theme: 'izakaya', defaultBoard: 'hinoki',
      name: '第2章 · 深夜日料板前', tag: '8道极致刀工板前',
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
      name: '第3章 · 脆皮香皂雕刻', tag: '8道解压千层晶皂',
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
      id: 'santoku', cost: 0, perk: '均衡手感', coinMul: 1.0, speedMul: 1.0,
      name: '经典三德主厨刀', desc: '拉丝高碳钢刃配胡桃木握柄 · 均衡标准手感',
      blade1: '#f5f0e6', blade2: '#cbd5e1', edge: '#ffffff', handle: '#462819', bolster: '#e8c072',
      flash: 'rgba(255,252,232,1)', guide: 'rgba(255,236,178,0.95)', sw: 'linear-gradient(135deg,#f8fafc,#94a3b8)',
      pitchMul: 1.0
    },
    {
      id: 'damascus', cost: 180, perk: '神刀+15%刀币', coinMul: 1.15, speedMul: 1.0,
      name: '67层大马士革牛刀', desc: '冰蓝水波纹钢刃 · 结算刀币 +15%',
      blade1: '#e0f2fe', blade2: '#64748b', edge: '#7dd3fc', handle: '#1e293b', bolster: '#94a3b8',
      flash: 'rgba(125,211,252,1)', guide: 'rgba(125,211,252,0.95)', sw: 'linear-gradient(135deg,#bae6fd,#334155)',
      pitchMul: 1.12
    },
    {
      id: 'gold_pastry', cost: 260, perk: '稳手减震-4%速', coinMul: 1.10, speedMul: 0.96,
      name: '鎏金甜品长刀', desc: '24K香槟鎏金长刃 · 刀速稳手 -4%，刀币 +10%',
      blade1: '#fef08a', blade2: '#d97706', edge: '#fffbeb', handle: '#451a03', bolster: '#fde047',
      flash: 'rgba(253,224,71,1)', guide: 'rgba(253,224,71,0.96)', sw: 'linear-gradient(135deg,#fef08a,#b45309)',
      pitchMul: 1.2
    },
    {
      id: 'obsidian_yanagi', cost: 380, perk: '结算+20%刀币', coinMul: 1.20, speedMul: 1.0,
      name: '黑曜石柳刃刀', desc: '火山黑曜暗影修长刀身 · 结算刀币 +20%',
      blade1: '#3f3f46', blade2: '#09090b', edge: '#fb7185', handle: '#18181b', bolster: '#e11d48',
      flash: 'rgba(251,113,133,1)', guide: 'rgba(251,113,133,0.95)', sw: 'linear-gradient(135deg,#27272a,#e11d48)',
      pitchMul: 0.88
    },
    {
      id: 'sakura_ceramic', cost: 520, perk: '轻盈控刀-7%速', coinMul: 1.15, speedMul: 0.93,
      name: '落樱陶瓷名刀', desc: '氧化锆樱粉瓷刃 · 刀速控稳 -7%，刀币 +15%',
      blade1: '#fff1f2', blade2: '#f9a8d4', edge: '#ffffff', handle: '#831843', bolster: '#fbcfe8',
      flash: 'rgba(249,168,212,1)', guide: 'rgba(251,207,232,0.96)', sw: 'linear-gradient(135deg,#fce7f3,#db2777)',
      pitchMul: 1.28
    },
    {
      id: 'jade_cleaver', cost: 780, perk: '结算+25%刀币', coinMul: 1.25, speedMul: 0.96,
      name: '翠玉御膳名刀', desc: '翡翠晶钢鎏金护手 · 刀速 -4%，刀币 +25%',
      blade1: '#a7f3d0', blade2: '#059669', edge: '#fef08a', handle: '#064e3b', bolster: '#facc15',
      flash: 'rgba(52,211,153,1)', guide: 'rgba(110,231,183,0.96)', sw: 'linear-gradient(135deg,#6ee7b7,#047857)',
      pitchMul: 1.06
    },
    {
      id: 'meteor_gyuto', cost: 1200, perk: '天工陨铁-9%速', coinMul: 1.30, speedMul: 0.91,
      name: '天工陨铁宗师刀', desc: '星纹锻打宗师刃 · 极稳控速 -9%，刀币 +30%',
      blade1: '#e9d5ff', blade2: '#581c87', edge: '#fde047', handle: '#1e1b4b', bolster: '#c084fc',
      flash: 'rgba(216,180,254,1)', guide: 'rgba(233,213,255,0.96)', sw: 'linear-gradient(135deg,#d8b4fe,#3b0764)',
      pitchMul: 0.94
    },
    {
      id: 'celestial_cleaver', cost: 1800, perk: '三星神兵+40%币', coinMul: 1.40, speedMul: 0.90,
      name: '御膳星辰刀神刃', desc: '殿堂满星秘藏神刀 · 控速 -10%，刀币 +40%',
      blade1: '#fef3c7', blade2: '#b45309', edge: '#ffffff', handle: '#450a0a', bolster: '#facc15',
      flash: 'rgba(254,240,138,1)', guide: 'rgba(253,224,71,0.98)', sw: 'linear-gradient(135deg,#fef08a,#991b1b)',
      pitchMul: 1.15
    },
    {
      id: 'supporter_heirloom', cost: 0, secretBonus: true, perk: '典藏外观 · 公平打榜', coinMul: 1.0, speedMul: 1.0,
      name: '主厨私藏·鎏金星纹刀', desc: '老粉静默典藏彩蛋 · 鎏金星纹外观与专属清脆刀鸣（纯外观典藏，不影响公平排行）',
      blade1: '#fffbeb', blade2: '#d97706', edge: '#ffffff', handle: '#2c1118', bolster: '#fde047',
      flash: 'rgba(254,240,138,1)', guide: 'rgba(253,224,71,0.98)', sw: 'linear-gradient(135deg,#fffbeb,#b45309)',
      pitchMul: 1.18
    }
  ];

  var BOARDS = [
    {
      id: 'walnut', cost: 0, img: 'walnut', tint: '',
      name: '黑胡桃实木砧板', desc: '北美胡桃木整切质感，暖棕木纹衬托节庆甜品',
      border: '#4c2912', rivet: '#ecc673', sw: 'linear-gradient(135deg,#9a6338,#4a2812)'
    },
    {
      id: 'hinoki', cost: 0, img: 'hinoki', tint: '',
      name: '日式桧木板前板', desc: '京都桧木直纹暖黄案板，深夜寿司板前标配',
      border: '#8c6232', rivet: '#3a3228', sw: 'linear-gradient(135deg,#f3dfb8,#c59b5f)'
    },
    {
      id: 'marble', cost: 0, img: 'marble', tint: '',
      name: '卡拉拉白大理石', desc: '意式甜品冷石冰面，灰金天然纹路尽显高级',
      border: '#9f9482', rivet: '#d4af5f', sw: 'linear-gradient(135deg,#f7f5f2,#bcb6ae)'
    },
    {
      id: 'slate', cost: 220, img: 'slate', tint: '',
      name: '主厨黑页岩板', desc: '手凿深灰黑岩配香槟金边，主厨赏味台质感',
      border: '#475569', rivet: '#eab308', sw: 'linear-gradient(135deg,#334155,#0f172a)'
    },
    {
      id: 'rose_marble', cost: 420, img: 'marble', tint: 'rgba(219,112,147,0.18)',
      name: '蔷薇金丝大理石', desc: '落日玫瑰石纹与暖金镶边，下午茶出片绝配',
      border: '#9d4c68', rivet: '#fde68a', sw: 'linear-gradient(135deg,#fce7f3,#be5275)'
    },
    {
      id: 'jade_slab', cost: 680, img: 'slate', tint: 'rgba(16,122,94,0.34)',
      name: '宋韵青玉案板', desc: '深碧翡翠玉釉暗纹配鎏金钉，满星刀神御用',
      border: '#115e59', rivet: '#facc15', sw: 'linear-gradient(135deg,#2dd4bf,#064e3b)'
    },
    {
      id: 'obsidian_gold', cost: 1400, img: 'slate', tint: 'rgba(180,120,24,0.22)',
      name: '鎏金黑曜宗师台', desc: '暗金龙纹黑岩镶嵌赤金铆钉，三星殿堂终极案台',
      border: '#92400e', rivet: '#fde047', sw: 'linear-gradient(135deg,#78350f,#0c0a09)'
    },
    {
      id: 'ebony_gold', cost: 0, secretBonus: true, img: 'walnut', tint: 'rgba(54,14,32,0.34)',
      name: '紫檀金丝私厨板', desc: '老粉静默彩蛋 · 深邃紫檀实木配香槟金铆钉',
      border: '#a16207', rivet: '#fef08a', sw: 'linear-gradient(135deg,#6b213e,#1c0a12)'
    }
  ];

  var BOUNTIES = [
    { id: 'bt_dish3',   coins: 80,  target: 3,  stat: 'dishesCleared',   name: '初试锋芒',   desc: '在工坊菜谱中通关任意 3 道美食（误差≤±5.5%，至少1★）' },
    { id: 'bt_dish10',  coins: 160, target: 10, stat: 'dishesCleared',   name: '十道名菜',   desc: '累计通关 10 道不同美食（含历代节庆菜谱）' },
    { id: 'bt_dish20',  coins: 260, target: 20, stat: 'dishesCleared',   name: '名厨巡礼',   desc: '累计通关 20 道不同美食' },
    { id: 'bt_dish30',  coins: 420, target: 30, stat: 'dishesCleared',   name: '三十道全破', desc: '累计通关 30 道美食菜谱' },
    { id: 'bt_st15',    coins: 100, target: 15, stat: 'totalStars',      name: '星光初露',   desc: '累计摘得 15★（含历代节庆荣誉星）' },
    { id: 'bt_st45',    coins: 240, target: 45, stat: 'totalStars',      name: '半程主厨',   desc: '累计摘得 45★' },
    { id: 'bt_st80',    coins: 480, target: 80, stat: 'totalStars',      name: '三星刀神',   desc: '累计摘得 80★（满星90★）' },
    { id: 'bt_surg3',   coins: 100, target: 3,  stat: 'surgicalCuts',    name: '肉眼卡尺',   desc: '累计切出 3 次误差 ≤1.00% 的神刀' },
    { id: 'bt_surg15',  coins: 220, target: 15, stat: 'surgicalCuts',    name: '十五神刀',   desc: '累计切出 15 次误差 ≤1.00% 的神刀' },
    { id: 'bt_surg50',  coins: 440, target: 50, stat: 'surgicalCuts',    name: '五十神刀',   desc: '累计切出 50 次误差 ≤1.00% 的神刀' },
    { id: 'bt_crown5',  coins: 360, target: 5,  stat: 'crownCuts',       name: '皇冠极限刀', desc: '累计切出 5 次误差 ≤0.30% 的皇冠极限神刀' },
    { id: 'bt_blind3',  coins: 140, target: 3,  stat: 'blindMasters',    name: '盲切听风',   desc: '累计 3 次在银罩全黑盲切中误差 ≤3.00%' },
    { id: 'bt_blind12', coins: 300, target: 12, stat: 'blindMasters',    name: '闭眼分半',   desc: '累计 12 次在银罩全黑盲切中误差 ≤3.00%' },
    { id: 'bt_end5',    coins: 140, target: 5,  stat: 'bestEndless',     name: '无尽五连',   desc: '【无尽刀神】单局连续过关 5 刀' },
    { id: 'bt_end12',   coins: 340, target: 12, stat: 'bestEndless',     name: '无尽刀圣',   desc: '【无尽刀神】单局连续过关 12 刀' },
    { id: 'bt_duel3',   coins: 200, target: 3,  stat: 'duelPlayed',      name: '桌游切磋',   desc: '完成 3 局【双人PK】面对面或递机对决' },
    { id: 'bt_daily1',  coins: 100, target: 1,  stat: 'dailyWins',       name: '今日开刃',   desc: '完成任意 1 期【今日5刀】正式测试' },
    { id: 'bt_daily3',  coins: 240, target: 3,  stat: 'dailyStreak',     name: '三日手感',   desc: '达成连续 3 天【今日5刀】连签' },
    { id: 'bt_gear2',   coins: 160, target: 2,  stat: 'unlockedGear',    name: '藏刀名家',   desc: '在工坊解锁任意 2 款进阶名刀或砧板' },
    { id: 'bt_gear8',     coins: 520, target: 8,  stat: 'unlockedGear',    name: '殿堂厨具控', desc: '在工坊解锁 8 款进阶名刀或砧板' },
    { id: 'bt_crown_10',  coins: 420, target: 10, stat: 'dishCrowns',      name: '十道皇冠',   desc: '累计在 10 道不同美食中切出皇冠刀（误差 ≤0.30%）' },
    { id: 'bt_crown_30',  coins: 980, target: 30, stat: 'dishCrowns',      name: '满冠刀神',   desc: '在全部 30 道美食菜谱中达成皇冠刀（误差 ≤0.30%）' },
    { id: 'bt_forge_lv3', coins: 360, target: 3,  stat: 'maxForgeLv',      name: '千锤百炼',   desc: '将任意一把名刀锻造升级至 Lv.3' },
    { id: 'bt_forge_max', coins: 880, target: 5,  stat: 'maxForgeLv',      name: '满锻臻品',   desc: '将任意一把名刀锻造升级至满阶 Lv.5' }
  ];

  var RANKS = [
    { minStars: 0,  name: '学徒切墩' },
    { minStars: 12, name: '甜品副厨' },
    { minStars: 28, name: '板前主厨' },
    { minStars: 48, name: '星级主厨' },
    { minStars: 68, name: '行政总厨' },
    { minStars: 84, name: '三星刀神' }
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
