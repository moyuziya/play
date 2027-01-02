/* 童年水机套圈：深海典藏 v5.2 (L4) | 5大海底世界专属水物理机制(30关90★) + 7款典藏外壳 + 5套彩圈 + 5级星阶水柱 + 3款荣耀水柱尾迹 + 每日主题词缀 + 20项悬赏 + 双人互坑 + 在线1v1
 * Pure ES5, zero em-dashes, 100% mapped to all underwater diorama WebPs in engine.js
 */
(function (global) {
  'use strict';

  var SEASONAL_SCHEDULE = {
    xmasRetire: '2027-01-06',
    cnyStart: '2027-01-06',
    cnyRetire: '2027-02-28',
    xmasShell: 'snowglobe',
    evergreenShell: 'retro99',
    cnyShell: 'cny_koi'
  };

  var WORLDS = [
    {
      id: 'w1_snowglobe', num: 1, shellId: 'snowglobe', shortName: '初雪经典', mechanic: 'classic',
      name: '第1域 · 冬夜雪球水机', tag: '6关纯粹涡流手感启程',
      stages: [
        { id: 's01', num: 1,  name: '初雪双针',     rings: 6,  time: 30, star2: 10, star3: 16, current: 0,    moveAmp: 0,  bumpers: [], pegs: [{ x: 168, y: 282 }, { x: 332, y: 310 }] },
        { id: 's02', num: 2,  name: '高低错落',     rings: 7,  time: 30, star2: 9,  star3: 15, current: 0,    moveAmp: 0,  bumpers: [], pegs: [{ x: 146, y: 304 }, { x: 352, y: 266 }] },
        { id: 's03', num: 3,  name: '雪松对位',     rings: 8,  time: 30, star2: 9,  star3: 15, current: 14,   moveAmp: 0,  bumpers: [], pegs: [{ x: 186, y: 268 }, { x: 314, y: 268 }] },
        { id: 's04', num: 4,  name: '冬夜微风',     rings: 8,  time: 28, star2: 8,  star3: 14, current: -22,  moveAmp: 0,  bumpers: [], pegs: [{ x: 156, y: 274 }, { x: 344, y: 298 }] },
        { id: 's05', num: 5,  name: '三针星阵',     rings: 8,  time: 28, star2: 8,  star3: 13, current: 18,   moveAmp: 0,  bumpers: [], pegs: [{ x: 124, y: 304 }, { x: 250, y: 256 }, { x: 376, y: 304 }] },
        { id: 's06', num: 6,  name: '雪球终局冲刺', rings: 9,  time: 28, star2: 7,  star3: 13, current: 26,   moveAmp: 18, bumpers: [], pegs: [{ x: 164, y: 272 }, { x: 336, y: 272 }] }
      ]
    },
    {
      id: 'w2_coral', num: 2, shellId: 'coral_reef', shortName: '珊瑚礁', mechanic: 'tidal_shift',
      name: '第2域 · 热带珊瑚礁', tag: '交替潮汐横流 · 顺浪借力',
      stages: [
        { id: 's07', num: 7,  name: '浅滩潮汐',     rings: 8,  time: 28, star2: 8,  star3: 14, current: 26,   moveAmp: 0,  bumpers: [], pegs: [{ x: 152, y: 276 }, { x: 348, y: 296 }] },
        { id: 's08', num: 8,  name: '双向暗涌',     rings: 8,  time: 28, star2: 8,  star3: 13, current: -32,  moveAmp: 0,  bumpers: [], pegs: [{ x: 176, y: 264 }, { x: 324, y: 308 }] },
        { id: 's09', num: 9,  name: '珊瑚三叉',     rings: 9,  time: 28, star2: 7,  star3: 13, current: 28,   moveAmp: 0,  bumpers: [], pegs: [{ x: 128, y: 298 }, { x: 250, y: 254 }, { x: 372, y: 298 }] },
        { id: 's10', num: 10, name: '礁石回流',     rings: 9,  time: 28, star2: 7,  star3: 12, current: -30,  moveAmp: 0,  bumpers: [{ x: 250, y: 220, r: 24 }], pegs: [{ x: 144, y: 286 }, { x: 356, y: 286 }] },
        { id: 's11', num: 11, name: '摇曳鹿角针',   rings: 9,  time: 27, star2: 7,  star3: 12, current: 34,   moveAmp: 26, bumpers: [], pegs: [{ x: 170, y: 278 }, { x: 330, y: 278 }] },
        { id: 's12', num: 12, name: '环礁潮王',     rings: 10, time: 28, star2: 7,  star3: 12, current: -38,  moveAmp: 24, bumpers: [{ x: 250, y: 214, r: 22 }], pegs: [{ x: 138, y: 288 }, { x: 362, y: 288 }] }
      ]
    },
    {
      id: 'w3_abyss', num: 3, shellId: 'abyss_glow', shortName: '深海渊', mechanic: 'geyser',
      name: '第3域 · 极光深海渊', tag: '间歇热泉升流 · 借势起飞',
      stages: [
        { id: 's13', num: 13, name: '深渊热泉',     rings: 8,  time: 28, star2: 8,  star3: 13, current: 30,   moveAmp: 0,  bumpers: [{ x: 250, y: 246, r: 22 }], pegs: [{ x: 146, y: 292 }, { x: 354, y: 282 }] },
        { id: 's14', num: 14, name: '双喷汽柱',     rings: 9,  time: 28, star2: 7,  star3: 12, current: -32,  moveAmp: 0,  bumpers: [{ x: 170, y: 196, r: 20 }, { x: 330, y: 196, r: 20 }], pegs: [{ x: 156, y: 296 }, { x: 344, y: 296 }] },
        { id: 's15', num: 15, name: '荧光移针',     rings: 9,  time: 28, star2: 7,  star3: 12, current: 30,   moveAmp: 32, bumpers: [], pegs: [{ x: 168, y: 274 }, { x: 332, y: 298 }] },
        { id: 's16', num: 16, name: '海沟三柱',     rings: 9,  time: 27, star2: 6,  star3: 11, current: -38,  moveAmp: 0,  bumpers: [{ x: 250, y: 184, r: 22 }], pegs: [{ x: 122, y: 298 }, { x: 250, y: 272 }, { x: 378, y: 298 }] },
        { id: 's17', num: 17, name: '极光喷涌',     rings: 10, time: 28, star2: 6,  star3: 11, current: 40,   moveAmp: 28, bumpers: [{ x: 250, y: 226, r: 22 }], pegs: [{ x: 144, y: 286 }, { x: 356, y: 286 }] },
        { id: 's18', num: 18, name: '深渊领主试炼', rings: 10, time: 27, star2: 6,  star3: 11, current: -42,  moveAmp: 34, bumpers: [{ x: 190, y: 204, r: 19 }, { x: 310, y: 204, r: 19 }], pegs: [{ x: 138, y: 292 }, { x: 250, y: 266 }, { x: 362, y: 292 }] }
      ]
    },
    {
      id: 'w4_palace', num: 4, shellId: 'golden_palace', shortName: '黄金殿', mechanic: 'jellyfish',
      name: '第4域 · 沉没黄金殿', tag: '漂浮金水母弹床 · 折射进针',
      stages: [
        { id: 's19', num: 19, name: '水母回廊',     rings: 9,  time: 27, star2: 7,  star3: 12, current: 38,   moveAmp: 24, bumpers: [], pegs: [{ x: 158, y: 276 }, { x: 342, y: 296 }] },
        { id: 's20', num: 20, name: '双伞折射',     rings: 9,  time: 27, star2: 6,  star3: 11, current: -42,  moveAmp: 22, bumpers: [{ x: 250, y: 212, r: 24 }], pegs: [{ x: 142, y: 288 }, { x: 358, y: 288 }] },
        { id: 's21', num: 21, name: '神殿双摇',     rings: 10, time: 28, star2: 6,  star3: 11, current: 44,   moveAmp: 36, bumpers: [], pegs: [{ x: 170, y: 276 }, { x: 330, y: 276 }] },
        { id: 's22', num: 22, name: '晶伞阵地',     rings: 10, time: 28, star2: 6,  star3: 11, current: -44,  moveAmp: 24, bumpers: [{ x: 178, y: 202, r: 20 }, { x: 322, y: 202, r: 20 }], pegs: [{ x: 128, y: 296 }, { x: 250, y: 268 }, { x: 372, y: 296 }] },
        { id: 's23', num: 23, name: '鎏金逆流',     rings: 10, time: 27, star2: 6,  star3: 10, current: 48,   moveAmp: 34, bumpers: [{ x: 250, y: 238, r: 21 }], pegs: [{ x: 148, y: 282 }, { x: 352, y: 282 }] },
        { id: 's24', num: 24, name: '圣殿守卫',     rings: 11, time: 28, star2: 6,  star3: 10, current: -50,  moveAmp: 38, bumpers: [{ x: 250, y: 192, r: 22 }], pegs: [{ x: 130, y: 292 }, { x: 250, y: 264 }, { x: 370, y: 292 }] }
      ]
    },
    {
      id: 'w5_koi', num: 5, shellId: 'cny_koi', shortName: '锦鲤池', mechanic: 'clamshell_koi',
      name: '第5域 · 新春锦鲤灯笼池', tag: '珍珠贝壳护盾 + 锦鲤福灯爆发',
      stages: [
        { id: 's25', num: 25, name: '珠贝初启',     rings: 10, time: 28, star2: 6,  star3: 11, current: 44,   moveAmp: 28, bumpers: [{ x: 250, y: 214, r: 22 }], pegs: [{ x: 146, y: 282 }, { x: 354, y: 282 }] },
        { id: 's26', num: 26, name: '双灯映荷',     rings: 10, time: 27, star2: 6,  star3: 10, current: -50,  moveAmp: 32, bumpers: [{ x: 184, y: 198, r: 19 }, { x: 316, y: 198, r: 19 }], pegs: [{ x: 152, y: 290 }, { x: 348, y: 290 }] },
        { id: 's27', num: 27, name: '锦鲤三鼎',     rings: 11, time: 28, star2: 6,  star3: 10, current: 50,   moveAmp: 28, bumpers: [{ x: 250, y: 186, r: 21 }], pegs: [{ x: 122, y: 298 }, { x: 250, y: 266 }, { x: 378, y: 298 }] },
        { id: 's28', num: 28, name: '珠盾钟摆',     rings: 11, time: 28, star2: 6,  star3: 10, current: -54,  moveAmp: 40, bumpers: [], pegs: [{ x: 168, y: 274 }, { x: 332, y: 274 }] },
        { id: 's29', num: 29, name: '福灯宝池',     rings: 12, time: 29, star2: 6,  star3: 10, current: 54,   moveAmp: 36, bumpers: [{ x: 192, y: 204, r: 19 }, { x: 308, y: 204, r: 19 }], pegs: [{ x: 126, y: 296 }, { x: 250, y: 262 }, { x: 374, y: 296 }] },
        { id: 's30', num: 30, name: '深海圈神加冕', rings: 12, time: 29, star2: 6,  star3: 10, current: -58,  moveAmp: 40, bumpers: [{ x: 250, y: 196, r: 22 }], pegs: [{ x: 124, y: 294 }, { x: 250, y: 258 }, { x: 376, y: 294 }] }
      ]
    }
  ];

  var ALL_STAGES = [];
  var STAGE_MAP = {};
  for (var w = 0; w < WORLDS.length; w++) {
    var wo = WORLDS[w];
    for (var s = 0; s < wo.stages.length; s++) {
      var st = wo.stages[s];
      var copy = {
        id: st.id, num: st.num, name: st.name,
        worldId: wo.id, worldNum: wo.num, worldName: wo.shortName, shellId: wo.shellId,
        mechanic: wo.mechanic || 'classic',
        rings: st.rings, time: st.time, star2: st.star2, star3: st.star3,
        current: st.current, moveAmp: st.moveAmp, bumpers: st.bumpers, pegs: st.pegs,
        index: ALL_STAGES.length
      };
      ALL_STAGES.push(copy);
      STAGE_MAP[copy.id] = copy;
    }
  }

  var SHELLS = [
    {
      id: 'cny_koi', cost: 0, img: 'koi', short: '锦鲤池', scaleMode: 'pentatonic',
      name: '新春锦鲤灯笼池', desc: '水底宫灯映荷叶，双锦鲤随水柱摆尾吐金泡，配古筝五声音阶',
      waterTop: '#14787c', waterMid: '#0b4456', waterBot: '#081c2b',
      pegA: '#f43f5e', pegADark: '#9f1239', pegB: '#fbbf24', pegBDark: '#b45309',
      sw: 'linear-gradient(135deg,#ef4444,#f59e0b,#14b8a6)', pitchMul: 1.04
    },
    {
      id: 'snowglobe', cost: 0, img: 'xmas', short: '雪球', scaleMode: 'kalimba',
      name: '冬夜圣诞雪球', desc: '晶透冬夜松林水箱，自带落雪光晕与红白拐杖针',
      waterTop: '#1a428a', waterMid: '#11285c', waterBot: '#081330',
      pegA: '#e63946', pegADark: '#8f1822', pegB: '#f2c14e', pegBDark: '#9e6b10',
      sw: 'linear-gradient(135deg,#38bdf8,#1e3a8a)', pitchMul: 1.0
    },
    {
      id: 'retro99', cost: 0, img: 'purple', short: '透明紫', scaleMode: 'kalimba',
      name: '99年透明紫掌机', desc: '经典半透晶紫复古壳体，内嵌暗纹主板与海豚剪影',
      waterTop: '#4458e0', waterMid: '#2935a8', waterBot: '#14195e',
      pegA: '#ffd43b', pegADark: '#a67508', pegB: '#ff66b5', pegBDark: '#991f61',
      sw: 'linear-gradient(135deg,#c084fc,#3b0764)', pitchMul: 1.08
    },
    {
      id: 'deskcup', cost: 0, img: 'deskcup', short: '吨吨杯', scaleMode: 'kalimba',
      name: '打工人吨吨杯', desc: '冰块吸管配焦糖波霸，摸鱼解压专属桌面水机',
      waterTop: '#5cb8ac', waterMid: '#34827e', waterBot: '#1a4b4f',
      pegA: '#ff9575', pegADark: '#a8442a', pegB: '#8be4c3', pegBDark: '#277a5e',
      sw: 'linear-gradient(135deg,#5eead4,#115e59)', pitchMul: 0.94
    },
    {
      id: 'coral_reef', cost: 160, img: 'coral', short: '珊瑚礁', scaleMode: 'kalimba',
      name: '热带珊瑚礁水箱', desc: '晴朗青绿礁湖光束，暖橘珊瑚群落与清透气泡',
      waterTop: '#17a7b6', waterMid: '#0b6682', waterBot: '#062438',
      pegA: '#ff7b72', pegADark: '#9f2b2e', pegB: '#4be4c8', pegBDark: '#0f766e',
      sw: 'linear-gradient(135deg,#2dd4bf,#0369a1)', pitchMul: 1.14
    },
    {
      id: 'abyss_glow', cost: 280, img: 'abyss', short: '深海渊', scaleMode: 'kalimba',
      name: '极光深海渊水箱', desc: '深邃幽蓝发光水母海沟，霓虹流光高对比度手感',
      waterTop: '#2a38a8', waterMid: '#121b5c', waterBot: '#050820',
      pegA: '#3ef2ff', pegADark: '#0e7490', pegB: '#d97eff', pegBDark: '#7e22ce',
      sw: 'linear-gradient(135deg,#6366f1,#0f172a)', pitchMul: 0.88
    },
    {
      id: 'golden_palace', cost: 440, img: 'palace', short: '黄金殿', scaleMode: 'kalimba',
      name: '沉没黄金殿水箱', desc: '海底神殿鎏金立柱与圣光折射，满星圈神典藏外壳',
      waterTop: '#1b8ea0', waterMid: '#0e526c', waterBot: '#0d212b',
      pegA: '#fde047', pegADark: '#a16207', pegB: '#5eead4', pegBDark: '#0f766e',
      sw: 'linear-gradient(135deg,#fde047,#0e7490)', pitchMul: 1.22
    }
  ];

  var RING_SETS = [
    {
      id: 'cny_jade_gold', cost: 0, isFestive: true,
      name: '新春翡翠元宝圈', desc: '朱砂红、帝王翡翠与福运金元宝彩圈，锦鲤池绝配',
      colors: ['#f43f5e', '#10b981', '#fbbf24', '#fb7185', '#34d399', '#f97316', '#f59e0b', '#fde047'],
      rimAlpha: 0.96, pitchMul: 1.06,
      sw: 'linear-gradient(135deg,#f43f5e,#fbbf24,#10b981)'
    },
    {
      id: 'jelly_classic', cost: 0,
      name: '90s 经典果冻彩圈', desc: '高饱和半透软胶质感，童年小卖部原味配色',
      colors: ['#ff5e78', '#3de09e', '#ffd147', '#4ed6ff', '#ff82ce', '#7ce88c', '#ff9e42', '#ffe052'],
      rimAlpha: 0.85, pitchMul: 1.0,
      sw: 'linear-gradient(135deg,#ff5e78,#4ed6ff,#ffe052)'
    },
    {
      id: 'neon_prism', cost: 140,
      name: '霓虹赛博荧光圈', desc: '电光青粉高对比亮圈，在深海暗水中格外清晰',
      colors: ['#ff3d9a', '#00f5d4', '#fee440', '#00bbf9', '#9b5de5', '#38f9d7', '#ff7b00', '#ffe052'],
      rimAlpha: 0.95, pitchMul: 1.12,
      sw: 'linear-gradient(135deg,#ff3d9a,#00f5d4)'
    },
    {
      id: 'sakura_glass', cost: 240,
      name: '落樱琉璃珠光圈', desc: '柔润樱粉与冰薄荷琉璃光晕，加深暗色描边高清晰',
      colors: ['#fda4af', '#99f6e4', '#fde68a', '#bae6fd', '#f5d0fe', '#bbf7d0', '#fed7aa', '#fef08a'],
      rimAlpha: 0.92, pitchMul: 1.24,
      sw: 'linear-gradient(135deg,#fda4af,#bae6fd)'
    },
    {
      id: 'royal_gold', cost: 380,
      name: '深海鎏金皇冠圈', desc: '香槟金配翡翠红宝晶圈，满星高手的炫目荣光',
      colors: ['#facc15', '#34d399', '#fb7185', '#38bdf8', '#fbbf24', '#a78bfa', '#f97316', '#fef08a'],
      rimAlpha: 0.98, pitchMul: 1.18,
      sw: 'linear-gradient(135deg,#fef08a,#d97706)'
    }
  ];

  var JET_UPGRADES = [
    { lv: 1, cost: 100, minStars: 0,  name: 'Lv.1 双孔增压阀', desc: '喷口推力 +5.5%，水流微聚流引导彩圈靠向空针' },
    { lv: 2, cost: 180, minStars: 0,  name: 'Lv.2 涡旋稳流片', desc: '喷口推力 +11%，中层涡旋吸力更稳，抗洋流偏移' },
    { lv: 3, cost: 280, minStars: 0,  name: 'Lv.3 气旋共振泵', desc: '喷口推力 +16.5%，大幅优化最后 1 圈的贴针弧线' },
    { lv: 4, cost: 480, minStars: 36, name: 'Lv.4 潮汐精控阀', desc: '需 36★ 解锁 · 推力 +22%，轻松对抗深海渊热泉与强流' },
    { lv: 5, cost: 720, minStars: 60, name: 'Lv.5 海神终极水柱', desc: '需 60★ 解锁 · 满级 +27.5% 推力，冲刺 90★ 与无尽高波' }
  ];

  var TRAILS = [
    {
      id: 'classic_foam', cost: 0, minStars: 0, badge: '',
      name: '原味晶透水泡', desc: '经典水机清透气泡流，零干扰纯粹手感',
      sw: 'linear-gradient(135deg,#bae6fd,#38bdf8)'
    },
    {
      id: 'koi_gold_trail', cost: 1600, minStars: 30, badge: '锦鲤流金',
      name: '锦鲤流金水花', desc: '需 30★ · 喷口迸发暖金福泡与赤锦光晕，战绩海报附专属金印',
      sw: 'linear-gradient(135deg,#fbbf24,#f43f5e)'
    },
    {
      id: 'aurora_vortex', cost: 2400, minStars: 54, badge: '极光星尘',
      name: '极光星尘涡流', desc: '需 54★ · 霓虹青紫荧光涡流尾迹与星尘气泡，深渊高手象征',
      sw: 'linear-gradient(135deg,#22d3ee,#a855f7)'
    },
    {
      id: 'abyss_crown', cost: 3200, minStars: 78, badge: '圈神御流',
      name: '深海圈神御流', desc: '需 78★ · 鎏金钻芒喷流与皇冠光环，终极满星典藏荣耀',
      sw: 'linear-gradient(135deg,#fef08a,#f59e0b,#38bdf8)'
    }
  ];

  var DAILY_MODIFIERS = [
    { day: 0, id: 'tidal_shift', badge: '周日·潮汐三针', rings: 8, current: 24, moveAmp: 0,  bumpers: [], pegs: [{ x: 126, y: 298 }, { x: 250, y: 258 }, { x: 374, y: 298 }] },
    { day: 1, id: 'classic',     badge: '周一·纯粹标尺', rings: 8, current: 0,  moveAmp: 0,  bumpers: [], pegs: [{ x: 168, y: 274 }, { x: 332, y: 308 }] },
    { day: 2, id: 'classic',     badge: '周二·三针星阵', rings: 8, current: 16, moveAmp: 0,  bumpers: [], pegs: [{ x: 128, y: 300 }, { x: 250, y: 256 }, { x: 372, y: 300 }] },
    { day: 3, id: 'geyser',      badge: '周三·热泉升流', rings: 8, current: 18, moveAmp: 0,  bumpers: [], pegs: [{ x: 152, y: 284 }, { x: 348, y: 284 }] },
    { day: 4, id: 'jellyfish',   badge: '周四·水母弹射', rings: 8, current: -18, moveAmp: 0, bumpers: [], pegs: [{ x: 156, y: 290 }, { x: 344, y: 274 }] },
    { day: 5, id: 'tidal_shift', badge: '周五·微震潮汐', rings: 8, current: 22, moveAmp: 18, bumpers: [], pegs: [{ x: 166, y: 276 }, { x: 334, y: 276 }] },
    { day: 6, id: 'clamshell_koi', badge: '周六·珠贝锦鲤', rings: 8, current: -20, moveAmp: 0, bumpers: [], pegs: [{ x: 156, y: 282 }, { x: 344, y: 296 }] }
  ];

  var ENDLESS_MUTATORS = {
    wave10: { minWave: 10, id: 'tidal_shift', badge: '波10+ 潮汐涌动' },
    wave15: { minWave: 15, id: 'double_gold', badge: '波15+ 双金圈加码' },
    wave20: { minWave: 20, id: 'jellyfish',   badge: '波20+ 水母漂流' }
  };

  var BOUNTIES = [
    { id: 'bt_st3',    coins: 80,  target: 3,   stat: 'stagesCleared',      name: '浅水试炼',   desc: '在 30 关海渊中通关任意 3 关' },
    { id: 'bt_st10',   coins: 160, target: 10,  stat: 'stagesCleared',      name: '十关巡游',   desc: '在 30 关海渊中通关 10 关' },
    { id: 'bt_st20',   coins: 260, target: 20,  stat: 'stagesCleared',      name: '深海老将',   desc: '在 30 关海渊中通关 20 关' },
    { id: 'bt_st30',   coins: 440, target: 30,  stat: 'stagesCleared',      name: '三十关全破', desc: '通关全部 5 大海底世界 30 关' },
    { id: 'bt_star15', coins: 100, target: 15,  stat: 'totalStars',         name: '初露锋芒',   desc: '海渊巡礼累计摘得 15★' },
    { id: 'bt_star45', coins: 240, target: 45,  stat: 'totalStars',         name: '半程星海',   desc: '海渊巡礼累计摘得 45★' },
    { id: 'bt_star80', coins: 480, target: 80,  stat: 'totalStars',         name: '深海圈神',   desc: '海渊巡礼累计摘得 80★（满分90★）' },
    { id: 'bt_ring20', coins: 90,  target: 20,  stat: 'totalRingsHooked',   name: '套圈达人',   desc: '完赛累计套进 20 个彩圈' },
    { id: 'bt_ring80', coins: 220, target: 80,  stat: 'totalRingsHooked',   name: '百圈手感',   desc: '完赛累计套进 80 个彩圈' },
    { id: 'bt_combo3', coins: 120, target: 3,   stat: 'totalCombos',        name: '双连进针',   desc: '累计触发 3 次 2.5s 内双连进针' },
    { id: 'bt_combo12',coins: 280, target: 12,  stat: 'totalCombos',        name: '连环妙手',   desc: '累计触发 12 次双连进针' },
    { id: 'bt_gold3',  coins: 120, target: 3,   stat: 'totalGolds',         name: '淘金指法',   desc: '累计套中 3 次金圈减时奖励' },
    { id: 'bt_gold10', coins: 260, target: 10,  stat: 'totalGolds',         name: '黄金猎手',   desc: '累计套中 10 次金圈减时奖励' },
    { id: 'bt_end3',   coins: 160, target: 3,   stat: 'bestEndless',        name: '无尽三连',   desc: '【无尽速通】单局连过 3 波' },
    { id: 'bt_end8',   coins: 360, target: 8,   stat: 'bestEndless',        name: '无尽主宰',   desc: '【无尽速通】单局连过 8 波' },
    { id: 'bt_daily1', coins: 100, target: 1,   stat: 'dailyWins',          name: '今日破关',   desc: '完成 1 期【今日30s】全清关挑战' },
    { id: 'bt_daily3', coins: 240, target: 3,   stat: 'dailyStreak',        name: '三日打卡',   desc: '达成连续 3 天【今日30s】连签' },
    { id: 'bt_gear3',  coins: 220, target: 3,   stat: 'unlockedCollectibles', name: '掌机收藏家', desc: '在典藏馆累计解锁或升级 3 项物品' },
    { id: 'bt_pvp1',   coins: 120, target: 1,   stat: 'pvpMatches',         name: '双人水战',   desc: '完成 1 局【双人PK】或【在线1v1】' },
    { id: 'bt_boss1',  coins: 200, target: 1,   stat: 'bossWins',           name: '掀翻榜一',   desc: '在【榜一攻擂】中击败 1 次全服榜一擂主' }
  ];

  var RANKS = [
    { minStars: 0,  name: '浅水萌新' },
    { minStars: 12, name: '泡泡玩家' },
    { minStars: 28, name: '珊瑚潜手' },
    { minStars: 48, name: '涡流大师' },
    { minStars: 68, name: '黄金掌机王' },
    { minStars: 84, name: '深海圈神' }
  ];

  global.AQUA_CAMPAIGN = {
    SEASONAL_SCHEDULE: SEASONAL_SCHEDULE,
    WORLDS: WORLDS,
    ALL_STAGES: ALL_STAGES,
    STAGE_MAP: STAGE_MAP,
    SHELLS: SHELLS,
    RING_SETS: RING_SETS,
    JET_UPGRADES: JET_UPGRADES,
    TRAILS: TRAILS,
    DAILY_MODIFIERS: DAILY_MODIFIERS,
    ENDLESS_MUTATORS: ENDLESS_MUTATORS,
    BOUNTIES: BOUNTIES,
    RANKS: RANKS,
    MAX_STARS: ALL_STAGES.length * 3
  };
})(window);
