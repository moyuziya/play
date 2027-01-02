/* Modular Data Registry for Arcane Gomoku: Grandmaster Trial (v5.0 · 10-100h Depth & Endgame Prestige)
 * 4 Martial Arts Academies x 3 Tiers = 12 Grandmaster Trials (12 Stars) + 50 Unique Endgame Puzzles (20 Classic + 30 Arcane Skills)
 * 9 Skill Seals (Lv.1-5) + 4 Luxury Board Skins + 4 Collectible Stone Sets + 4 Prestige Chops (>11k Seals Sink) + 22 Claimable Bounties
 * Pure ES5 · Chrome 61+ / iOS 12+ safe.
 */
(function (global) {
  'use strict';

  var ACADEMIES = [
    {
      id: 'ac_scholar', idx: 0, rivalId: 'scholar', portrait: './master-scholar.webp',
      name_cn: '一域 · 青岚棋院', name_en: 'Hall I · Jade Mist Pavilion',
      short_cn: '青岚棋院', short_en: 'Jade Mist',
      master_cn: '青衫书生 · 墨渊', master_en: 'Ink Scholar Moyuan',
      title_cn: '执扇门客', title_en: 'Fan Tactician',
      pref: 'balanced',
      presetStones: [],
      arenaRule_cn: '标准开阔棋盘 · 纯正神仙手谈',
      arenaRule_en: 'Classic open 13×13 board · Pure arcane duel',
      lore_cn: '轻摇竹扇落子如风，却最忌被人掀翻棋局',
      lore_en: 'Waves a bamboo fan with polite venom until his lines shatter',
      meltdown_cn: '扇骨都要摇断了…你管这叫五子棋？！',
      meltdown_en: 'My bamboo fan just snapped! You call THAT Gomoku?!',
      tiers: [
        { tier: 1, name_cn: '初试', name_en: 'Tier I',   diff: 1, aiStartQi: 1, skillAggro: 0.45, seals: 45,  eloGain: 24, eloCap: 1120 },
        { tier: 2, name_cn: '论道', name_en: 'Tier II',  diff: 2, aiStartQi: 2, skillAggro: 0.65, seals: 75,  eloGain: 32, eloCap: 1240 },
        { tier: 3, name_cn: '执念', name_en: 'Tier III', diff: 2, aiStartQi: 3, skillAggro: 0.85, seals: 120, eloGain: 42, eloCap: 1360 }
      ],
      unlockHint_cn: '首通破院，启封二域【赤焰赤壁】', unlockHint_en: 'Clear to unseal Hall II: Red Cliffs'
    },
    {
      id: 'ac_blaze', idx: 1, rivalId: 'blaze', portrait: './master-blaze.webp',
      name_cn: '二域 · 赤焰赤壁', name_en: 'Hall II · Crimson Cliffs',
      short_cn: '赤焰赤壁', short_en: 'Red Cliffs',
      master_cn: '赤焰狂客 · 焚天', master_en: 'Blaze Warlord Fentian',
      title_cn: '烈风狂徒', title_en: 'Gale Brawler',
      pref: 'blow',
      presetStones: [[4, 4, 3], [8, 8, 3]],
      arenaRule_cn: '赤壁焦石阵 · 对角双封格迫使短兵相接',
      arenaRule_en: 'Scorched Diagonal Seals · Tight mid-board brawls',
      lore_cn: '性如烈火不守陈规，专以飞沙走石掀翻对手活四',
      lore_en: 'Fierce as wildfire, living to blow your winning four off the board',
      meltdown_cn: '胡说！老夫的活四怎么被你掀翻了？！不服再战！',
      meltdown_en: 'Impossible! My winning four vanished! Rematch right now!',
      tiers: [
        { tier: 1, name_cn: '烈风', name_en: 'Tier I',   diff: 2, aiStartQi: 2, skillAggro: 0.65, seals: 65,  eloGain: 30, eloCap: 1320 },
        { tier: 2, name_cn: '焚盘', name_en: 'Tier II',  diff: 2, aiStartQi: 3, skillAggro: 0.82, seals: 105, eloGain: 40, eloCap: 1460 },
        { tier: 3, name_cn: '掀桌', name_en: 'Tier III', diff: 2, aiStartQi: 4, skillAggro: 0.95, seals: 165, eloGain: 52, eloCap: 1600 }
      ],
      unlockHint_cn: '首通破壁，启封三域【寒梅雪阁】', unlockHint_en: 'Clear to unseal Hall III: Frost Sanctum'
    },
    {
      id: 'ac_frost', idx: 2, rivalId: 'frost', portrait: './master-frost.webp',
      name_cn: '三域 · 寒梅雪阁', name_en: 'Hall III · Frost Sanctum',
      short_cn: '寒梅雪阁', short_en: 'Frost Sanctum',
      master_cn: '玄冰道长 · 孤雪', master_en: 'Frost Sage Guxue',
      title_cn: '雪阁隐士', title_en: 'Glacial Hermit',
      pref: 'seal',
      presetStones: [[3, 6, 3], [9, 6, 3], [6, 3, 3], [6, 9, 3]],
      arenaRule_cn: '玄冰十字封阵 · 四方冰锁重塑棋路格局',
      arenaRule_en: 'Glacial Cross Seals · 4 frost locks reshape corridors',
      lore_cn: '步步封天锁地断你棋脉，叫你满手杀招无处落子',
      lore_en: 'Locks intersections in frost until your attack suffocates',
      meltdown_cn: '玄冰碎了一地…这等奇门走法本座闻所未闻！',
      meltdown_en: 'My glacial locks shattered! What forbidden line is this?!',
      tiers: [
        { tier: 1, name_cn: '霜锁', name_en: 'Tier I',   diff: 2, aiStartQi: 2, skillAggro: 0.72, seals: 85,  eloGain: 36, eloCap: 1540 },
        { tier: 2, name_cn: '冰封', name_en: 'Tier II',  diff: 2, aiStartQi: 3, skillAggro: 0.88, seals: 135, eloGain: 48, eloCap: 1700 },
        { tier: 3, name_cn: '绝阵', name_en: 'Tier III', diff: 2, aiStartQi: 4, skillAggro: 1.00, seals: 210, eloGain: 62, eloCap: 1860 }
      ],
      unlockHint_cn: '首通破阁，启封终域【天元圣殿】', unlockHint_en: 'Clear to unseal Final Hall: Heaven’s Court'
    },
    {
      id: 'ac_god', idx: 3, rivalId: 'god', portrait: './master-god.webp',
      name_cn: '四域 · 天元圣殿', name_en: 'Hall IV · Heaven’s Court',
      short_cn: '天元圣殿', short_en: 'Heaven Court',
      master_cn: '天元棋圣 · 沧溟', master_en: 'Celestial Sovereign Cangming',
      title_cn: '九段至尊', title_en: '9-Dan Supreme',
      pref: 'flip',
      presetStones: [[4, 4, 3], [4, 8, 3], [8, 4, 3], [8, 8, 3]],
      arenaRule_cn: '天元四象封阵 · 九段棋圣精通偷梁与双连绝杀',
      arenaRule_en: 'Tian-Yuan Crucible · Master wields Convert & Double Surge',
      lore_cn: '两步先机尽在掌中，偷梁换柱令九段国手亦当场失色',
      lore_en: 'Sees two plies ahead and flips your crown stone into his victory',
      meltdown_cn: '吐血破防！今日天元棋圣之位，甘拜阁下！',
      meltdown_en: 'Checkmate! The Celestial Crown yields to your mastery!',
      tiers: [
        { tier: 1, name_cn: '问道', name_en: 'Tier I',   diff: 2, aiStartQi: 3, skillAggro: 0.82, seals: 115, eloGain: 45, eloCap: 1800 },
        { tier: 2, name_cn: '破劫', name_en: 'Tier II',  diff: 2, aiStartQi: 4, skillAggro: 0.94, seals: 185, eloGain: 58, eloCap: 2200 },
        { tier: 3, name_cn: '弑神', name_en: 'Tier III', diff: 2, aiStartQi: 5, skillAggro: 1.00, seals: 290, eloGain: 78, eloCap: 3000 }
      ],
      unlockHint_cn: '制霸四域十二重棋圣擂台，登顶天下第一棋圣！', unlockHint_en: 'Conquer all 12 Grandmaster Trials to claim the Crown!'
    }
  ];

  var SKILL_SEALS = [
    {
      id: 'blow', maxLv: 5, baseCost: 85, stepCost: 75, cost: 2,
      name_cn: '飞沙印 · 飞沙走石', name_en: 'Gale Seal · Gust',
      short_cn: '飞沙走石', short_en: 'Gust',
      sub_cn: '2气·吹敌子', sub_en: '2Q · Blow',
      desc_cn: '吹飞任意敌子并留1回合风坑 · 每级+15%返1气（满级60%）',
      desc_en: 'Blow enemy stone off (1-turn crater). +15%/Lv chance to refund 1 Qi.'
    },
    {
      id: 'seal', maxLv: 5, baseCost: 95, stepCost: 85, cost: 2,
      name_cn: '封天印 · 封天锁地', name_en: 'Sanctum Seal · Seal',
      short_cn: '封天锁地', short_en: 'Seal',
      sub_cn: '2气·封1格', sub_en: '2Q · Lock',
      desc_cn: '永久封印1空位 · Lv.2开局+1气 · Lv.3/4返气 · Lv.5气海扩至6气',
      desc_en: 'Lock 1 empty square forever. Lv.2 +1 start Qi · Lv.5 Max 6 Qi.'
    },
    {
      id: 'flip', maxLv: 5, baseCost: 90, stepCost: 80, cost: 3,
      name_cn: '偷梁印 · 偷梁换柱', name_en: 'Eclipse Seal · Convert',
      short_cn: '偷梁换柱', short_en: 'Convert',
      sub_cn: '3气·反敌子', sub_en: '3Q · Flip',
      desc_cn: '将敌子原地染为己子并结束回合 · 每级棋印收益+14%（满级+56%）',
      desc_en: 'Flip enemy stone to yours & end turn. +14%/Lv bonus Chess Seals.'
    },
    {
      id: 'double', maxLv: 5, baseCost: 110, stepCost: 95, cost: 4,
      name_cn: '追击印 · 乘胜追击', name_en: 'Tempest Seal · Surge',
      short_cn: '乘胜追击', short_en: 'Surge',
      sub_cn: '4气·连落2子', sub_en: '4Q · 2 Moves',
      desc_cn: '本回合连续落2子 · 每级连胜分+2 · Lv.4/5施放后返还1/2气',
      desc_en: 'Place 2 stones this turn. +2 streak Elo/Lv · Lv.4/5 refund 1/2 Qi.'
    },
    {
      id: 'shift', maxLv: 5, baseCost: 85, stepCost: 75, cost: 2,
      name_cn: '移形印 · 移形换影', name_en: 'Phantom Seal · Step',
      short_cn: '移形换影', short_en: 'Step',
      sub_cn: '2气·移己子', sub_en: '2Q · Shift',
      desc_cn: '将己方1子挪至相邻空位（8方向破封） · 每级+15%返1气',
      desc_en: 'Slide 1 own stone to any adjacent empty cell. +15%/Lv 1Q refund.'
    },
    {
      id: 'ward', maxLv: 5, baseCost: 90, stepCost: 80, cost: 2,
      name_cn: '星移印 · 斗转星移', name_en: 'Lotus Seal · Ward',
      short_cn: '斗转星移', short_en: 'Ward',
      sub_cn: '2气·反制盾', sub_en: '2Q · Ward',
      desc_cn: '给己子挂1回合反制金印，免疫吹/反/换并倒夺对手2气（Lv.4起夺3气）',
      desc_en: 'Shield 1 own stone for 1 round: blocks Gust/Flip/Swap & steals 2Q (3Q at Lv.4+).'
    },
    {
      id: 'swap', maxLv: 5, baseCost: 100, stepCost: 85, cost: 3,
      name_cn: '乾坤印 · 阴阳乾坤', name_en: 'Taiji Seal · Swap',
      short_cn: '阴阳乾坤', short_en: 'Swap',
      sub_cn: '3气·换敌子', sub_en: '3Q · Swap',
      desc_cn: '己方1子与敌方1子互换位置并结束回合 · 每级+12%返1气',
      desc_en: 'Swap 1 own stone with 1 enemy stone & end turn. +12%/Lv 1Q refund.'
    },
    {
      id: 'rewind', maxLv: 5, baseCost: 105, stepCost: 90, cost: 3,
      name_cn: '时轮印 · 时光倒流', name_en: 'Chronos Seal · Rewind',
      short_cn: '时光倒流', short_en: 'Rewind',
      sub_cn: '3气·回退1轮', sub_en: '3Q · Undo',
      desc_cn: '撤回双方最近1轮落子与封格（每局限1次 · Lv.3返1气 · Lv.5限2次）',
      desc_en: 'Rewind last full round (1/match · Lv.3 refunds 1Q · Lv.5 allows 2/duel).'
    },
    {
      id: 'eye', maxLv: 5, baseCost: 75, stepCost: 65, cost: 1, passiveSlot: true,
      name_cn: '天眼印 · 洞微先知', name_en: 'Oracle Seal · Insight',
      short_cn: '天眼提示', short_en: 'Oracle',
      sub_cn: '1气·杀招', sub_en: '1Q · Best',
      desc_cn: '固定占5号位 · Lv.2/4/5每局免1/2/3次天眼 · Lv.3起不占技能位',
      desc_en: 'Fixed slot 5. Lv.2/4/5 grant 1/2/3 free Oracles · Lv.3+ keeps skill slot open.'
    }
  ];

  var DECK_PRESETS = [
    {
      id: 'classic_tableflip',
      name_cn: '经典掀桌流', name_en: 'Classic Chaos',
      skills: ['blow', 'seal', 'flip', 'double']
    },
    {
      id: 'counter_mindgame',
      name_cn: '反制心机流', name_en: 'Counter Mindgame',
      skills: ['ward', 'swap', 'rewind', 'blow']
    },
    {
      id: 'phantom_tactics',
      name_cn: '移形杀阵流', name_en: 'Phantom Strike',
      skills: ['shift', 'seal', 'swap', 'double']
    }
  ];

  var BOARD_SKINS = [
    {
      id: 'hinoki', cost: 0,
      name_cn: '暖玉桧木盘', name_en: 'Imperial Hinoki',
      desc_cn: '百年日本桧木纹理，金铜包角温润如玉', desc_en: 'Warm century-aged Hinoki cedar with brass clasps.',
      tintA: 'rgba(255,244,212,0.12)', tintB: 'rgba(58,28,6,0.22)',
      lineCol: 'rgba(48,28,12,0.78)', starCol: '#3b210d', borderCol: '#5c3412', claspCol: '#fde047',
      baseA: '#e3b874', baseB: '#b68342', blendOverlay: null
    },
    {
      id: 'rosewood', cost: 240,
      name_cn: '紫檀朱漆盘', name_en: 'Crimson Rosewood',
      desc_cn: '御制深红紫檀大漆，鎏金盘线雍容贵气', desc_en: 'Royal vermilion-mahogany lacquer with gilded lines.',
      tintA: 'rgba(255,190,140,0.10)', tintB: 'rgba(38,6,12,0.44)',
      lineCol: 'rgba(253,224,140,0.72)', starCol: '#fde047', borderCol: '#3f0808', claspCol: '#fbbf24',
      baseA: '#64181e', baseB: '#330a10', blendOverlay: 'rgba(72, 12, 18, 0.68)'
    },
    {
      id: 'jade', cost: 520,
      name_cn: '昆仑寒玉盘', name_en: 'Kunlun Celestial Jade',
      desc_cn: '雪阁玄冰碧玉精琢，银线映霜清冽绝尘', desc_en: 'Carved glacial jade surface with frost-silver grid.',
      tintA: 'rgba(186,230,253,0.16)', tintB: 'rgba(4,28,34,0.52)',
      lineCol: 'rgba(224,242,254,0.74)', starCol: '#bae6fd', borderCol: '#0f3d3e', claspCol: '#7dd3fc',
      baseA: '#174e4e', baseB: '#0a262c', blendOverlay: 'rgba(10, 56, 60, 0.72)'
    },
    {
      id: 'obsidian', cost: 980,
      name_cn: '天元玄曜盘', name_en: 'Heaven’s Obsidian Gold',
      desc_cn: '圣殿玄黑曜石金缮，星辰金线镇压苍穹', desc_en: 'Volcanic obsidian inlaid with Kintsugi gold veins.',
      tintA: 'rgba(253,224,71,0.10)', tintB: 'rgba(4,5,10,0.68)',
      lineCol: 'rgba(232,197,114,0.68)', starCol: '#fde047', borderCol: '#2b2114', claspCol: '#e8c572',
      baseA: '#191d28', baseB: '#080a0f', blendOverlay: 'rgba(10, 12, 18, 0.88)'
    }
  ];

  var STONE_SKINS = [
    {
      id: 'classic', cost: 0,
      name_cn: '云子玄白', name_en: 'Yunnan Obsidian & Shell',
      desc_cn: '传统老云子黑玉温润，蛤碁白子泛贝光', desc_en: 'Classic black obsidian & clam-shell ivory.',
      b0: '#64748b', b1: '#1e293b', b2: '#020617',
      w0: '#ffffff', w1: '#f5efe2', w2: '#bfb29c', wRing: 'rgba(120,96,70,0.35)'
    },
    {
      id: 'jade_pearl', cost: 200,
      name_cn: '翡翠羊脂', name_en: 'Imperial Jade & Ivory',
      desc_cn: '浓阳帝王绿翡翠对弈凝脂白玉', desc_en: 'Deep emerald jade stones vs warm white jade.',
      b0: '#34d399', b1: '#065f46', b2: '#022c22',
      w0: '#fffbeb', w1: '#fef3c7', w2: '#d6c39c', wRing: 'rgba(161,98,7,0.38)'
    },
    {
      id: 'ember_ice', cost: 460,
      name_cn: '熔火寒霜', name_en: 'Magma Forge & Glacial Ice',
      desc_cn: '赤壁熔岩赤铁激战昆仑寒晶冰魄', desc_en: 'Smoldering crimson iron vs frosted sapphire crystal.',
      b0: '#fb7185', b1: '#7f1d1d', b2: '#2a060b',
      w0: '#f0f9ff', w1: '#bae6fd', w2: '#38bdf8', wRing: 'rgba(14,116,144,0.45)'
    },
    {
      id: 'cosmos_gold', cost: 880,
      name_cn: '星河鎏金', name_en: 'Starlight Gold & Moonpearl',
      desc_cn: '棋圣尊享玄金描边棋子，落子星芒四射', desc_en: 'Grandmaster black-gold relics vs silver moonpearls.',
      b0: '#fde047', b1: '#272017', b2: '#090705',
      w0: '#ffffff', w1: '#e0e7ff', w2: '#818cf8', wRing: 'rgba(99,102,241,0.45)'
    }
  ];

  var BOUNTIES = [
    { id: 'b_ac1',     seals: 90,  target: 1,    stat: 'ac1',          name_cn: '踏破青岚', name_en: 'Jade Mist Victor',    desc_cn: '擂台首胜【一域 · 青岚棋院】',          desc_en: 'Defeat Ink Scholar in Hall I' },
    { id: 'b_ac2',     seals: 120, target: 1,    stat: 'ac2',          name_cn: '火熄赤壁', name_en: 'Red Cliffs Victor',   desc_cn: '擂台首胜【二域 · 赤焰赤壁】',          desc_en: 'Defeat Blaze Warlord in Hall II' },
    { id: 'b_ac3',     seals: 160, target: 1,    stat: 'ac3',          name_cn: '踏雪破阁', name_en: 'Frost Sanctum Victor',desc_cn: '擂台首胜【三域 · 寒梅雪阁】',          desc_en: 'Defeat Frost Sage in Hall III' },
    { id: 'b_ac4',     seals: 240, target: 1,    stat: 'ac4',          name_cn: '问鼎天元', name_en: 'Heaven’s Challenger', desc_cn: '擂台首胜【四域 · 天元圣殿】',          desc_en: 'Defeat Celestial Sovereign in Hall IV' },
    { id: 'b_stars6',  seals: 180, target: 6,    stat: 'totalStars',   name_cn: '六星名家', name_en: 'Six-Star Tactician',  desc_cn: '四域十二阶擂台累计摘得 6 颗棋星',      desc_en: 'Earn 6 Mastery Stars across the 4 Halls' },
    { id: 'b_stars12', seals: 420, target: 12,   stat: 'totalStars',   name_cn: '满星棋帝', name_en: '12-Star Grandmaster', desc_cn: '制霸四域全部三阶擂台（12/12 满星）',    desc_en: 'Conquer every Tier in all 4 Halls (12/12★)' },
    { id: 'b_pz5',     seals: 90,  target: 5,    stat: 'solvedCount',  name_cn: '残局初成', name_en: 'Endgame Initiate',    desc_cn: '五十重残局天梯塔累计破局 5 关',        desc_en: 'Solve 5 Endgame Tower puzzles' },
    { id: 'b_pz15',    seals: 160, target: 15,   stat: 'solvedCount',  name_cn: '破阵好手', name_en: 'Fork Breaker',        desc_cn: '五十重残局天梯塔累计破局 15 关',       desc_en: 'Solve 15 Endgame Tower puzzles' },
    { id: 'b_pz30',    seals: 280, target: 30,   stat: 'solvedCount',  name_cn: '神仙手筋', name_en: 'Arcane Savant',       desc_cn: '五十重残局天梯塔累计破局 30 关',       desc_en: 'Solve 30 Endgame Tower puzzles' },
    { id: 'b_pz50',    seals: 520, target: 50,   stat: 'solvedCount',  name_cn: '五十全破', name_en: 'Tower Sovereign',     desc_cn: '通关全部 50 重残局天梯塔（50/50）',    desc_en: 'Clear all 50 Endgame Tower stages' },
    { id: 'b_elo1200', seals: 110, target: 1200, stat: 'elo',          name_cn: '三段国手', name_en: '3-Dan Rising',        desc_cn: '棋圣天梯积分突破 1200 分',             desc_en: 'Reach 1,200 Grandmaster Elo' },
    { id: 'b_elo1500', seals: 220, target: 1500, stat: 'elo',          name_cn: '九段宗师', name_en: '9-Dan Master',        desc_cn: '棋圣天梯积分突破 1500 分',             desc_en: 'Reach 1,500 Grandmaster Elo' },
    { id: 'b_elo1850', seals: 380, target: 1850, stat: 'elo',          name_cn: '天元无双', name_en: 'Celestial Crown',     desc_cn: '棋圣天梯积分登顶 1850 分',             desc_en: 'Reach 1,850 Grandmaster Elo' },
    { id: 'b_sk20',    seals: 130, target: 20,   stat: 'totalSkills',  name_cn: '法随心动', name_en: 'Arcane Weaver',       desc_cn: '实战对局累计施展神仙技能 20 次',       desc_en: 'Cast 20 Arcane Skills in real wins/duels' },
    { id: 'b_streak5', seals: 180, target: 5,    stat: 'bestStreak',   name_cn: '五连不败', name_en: 'Fivefold Streak',     desc_cn: '天梯擂台达成 5 连胜金身',              desc_en: 'Achieve a 5-win ranked streak' },
    { id: 'b_daily1',  seals: 100, target: 1,    stat: 'dailyWins',    name_cn: '日日手谈', name_en: 'Daily Scholar',       desc_cn: '攻破任意 1 期【今日天元残局】',        desc_en: 'Solve any Daily Rated Endgame' },
    { id: 'b_seal10',  seals: 200, target: 10,   stat: 'totalSealLv',  name_cn: '棋印大成', name_en: 'Master Refiner',      desc_cn: '诸般棋印累计淬炼总等级达 10 级',        desc_en: 'Reach 10 total Skill Seal upgrade levels' },
    { id: 'b_skin4',   seals: 260, target: 4,    stat: 'ownedSkins',   name_cn: '藏器大家', name_en: 'Grand Collector',     desc_cn: '棋阁累计收藏 4 套名盘或珍品棋子',      desc_en: 'Collect 4 luxury Board or Stone sets' },
    { id: 'b_deck1',   seals: 100, target: 1,    stat: 'deckEdits',    name_cn: '自创宗门', name_en: 'Deck Architect',      desc_cn: '在秘籍卡组中定制一套 4 技能出战配置',  desc_en: 'Customize your 4-skill Secret Manual deck' },
    { id: 'b_ward3',   seals: 180, target: 3,    stat: 'wardCounters', name_cn: '斗转星移', name_en: 'Lotus Reflector',     desc_cn: '以「斗转星移」成功反制对手大招 3 次',  desc_en: 'Reflect 3 enemy skills with Counter Ward' },
    { id: 'b_newsk10', seals: 160, target: 10,   stat: 'newSkills',    name_cn: '奇门宗师', name_en: 'Arcane Innovator',    desc_cn: '累计施展移形/星移/乾坤/倒流 10 次',    desc_en: 'Cast Step, Ward, Swap, or Rewind 10 times' },
    { id: 'b_pvp3',    seals: 150, target: 3,    stat: 'pvpMatches',   name_cn: '双人乱斗王', name_en: 'Tabletop Rival',     desc_cn: '完成 3 局双人乱斗或战局挑战对决',      desc_en: 'Finish 3 2P Arcane Brawl or Challenge duels' }
  ];

  // Endgame Prestige Sinks (13,500 Seals total, paired with 11,000 core sinks = 24,500 Seals progression!)
  var PRESTIGE_CHOPS = [
    {
      id: 'chop_vermilion', cost: 1500,
      name_cn: '朱雀御印', name_en: 'Vermilion Crest',
      desc_cn: '赤金朱雀印章，落印战报海报与棋盘角纹',
      desc_en: 'Imperial crimson seal stamped on battle posters & board corners.',
      color: '#c83e37', glyph: '雀'
    },
    {
      id: 'chop_celadon', cost: 2500,
      name_cn: '苍龙玉玺', name_en: 'Azure Dragon Seal',
      desc_cn: '寒玉雕龙玺印，显赫高阶国手身份',
      desc_en: 'Glacial jade dragon chop reserved for veteran masters.',
      color: '#0f766e', glyph: '龙'
    },
    {
      id: 'chop_obsidian', cost: 4000,
      name_cn: '天元镇印', name_en: 'Tian-Yuan Stamp',
      desc_cn: '玄曜鎏金镇盘重印，镇压十二重擂台',
      desc_en: 'Obsidian-gold monolith stamp forged for 12-Trial conquerors.',
      color: '#3730a3', glyph: '元'
    },
    {
      id: 'chop_imperial', cost: 5500,
      name_cn: '万古棋圣玺', name_en: 'Supreme Sovereign Seal',
      desc_cn: '纯金帝印至臻绝藏，登顶天下第一棋圣荣光',
      desc_en: 'Ultimate gold sovereign chop marking eternal Grandmaster status.',
      color: '#d97706', glyph: '圣'
    }
  ];

  global.GOMOKU_DATA = {
    ACADEMIES: ACADEMIES,
    SKILL_SEALS: SKILL_SEALS,
    DECK_PRESETS: DECK_PRESETS,
    BOARD_SKINS: BOARD_SKINS,
    STONE_SKINS: STONE_SKINS,
    PRESTIGE_CHOPS: PRESTIGE_CHOPS,
    BOUNTIES: BOUNTIES
  };
})(window);
