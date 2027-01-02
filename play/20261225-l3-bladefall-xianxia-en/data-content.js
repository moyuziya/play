/* Modular Data-Driven Content Registry for Bladefall: Ten Thousand Realms (v5.0.0 — Rebalanced 10h+ Longevity)
 * 5 Illustrated Campaign Realms x 5 Ascension Tiers = 25 Stages + 100-Floor Endless Abyss + Daily Rotating Modifiers & Streak
 * 6-Slot Spiritual Gear Forge / Enhance (+20) / 3-to-1 Rarity Fusion (Common -> Mythic Red)
 * 5 Sects (2 Unlockable) x Lv.10 Sect Mastery + 10 Core Relics + 5 APEX Evolutions + 6 Meridian Trees + 18 Claimable Codex Bounties
 * Pure ES5 — Chrome 61+ / iOS 14+ safe.
 */
(function (global) {
  'use strict';

  var ASCENSIONS = [
    { tier: 1, name_cn: '一重天', name_en: 'Asc I',   hpMult: 1.00, dmgMult: 1.00, rewardMult: 1.00, forgeMult: 1.00 },
    { tier: 2, name_cn: '二重天', name_en: 'Asc II',  hpMult: 1.65, dmgMult: 1.24, rewardMult: 1.35, forgeMult: 1.25 },
    { tier: 3, name_cn: '三重天', name_en: 'Asc III', hpMult: 2.75, dmgMult: 1.52, rewardMult: 1.78, forgeMult: 1.55 },
    { tier: 4, name_cn: '四重天', name_en: 'Asc IV',  hpMult: 4.55, dmgMult: 1.85, rewardMult: 2.30, forgeMult: 1.90 },
    { tier: 5, name_cn: '五重天', name_en: 'Asc V',   hpMult: 7.60, dmgMult: 2.25, rewardMult: 3.00, forgeMult: 2.30 }
  ];

  var GEAR_RARITIES = [
    { id: 0, name_cn: '凡品', name_en: 'Mortal',    color: '#cbd5e1', mult: 1.00, fuseNeed: 4,   shardVal: 1 },
    { id: 1, name_cn: '灵品', name_en: 'Spirit',    color: '#4ade80', mult: 1.22, fuseNeed: 12,  shardVal: 3 },
    { id: 2, name_cn: '玄品', name_en: 'Arcane',    color: '#38bdf8', mult: 1.48, fuseNeed: 32,  shardVal: 8 },
    { id: 3, name_cn: '地品', name_en: 'Sovereign', color: '#c084fc', mult: 1.78, fuseNeed: 80,  shardVal: 20 },
    { id: 4, name_cn: '天品', name_en: 'Celestial', color: '#fbbf24', mult: 2.15, fuseNeed: 180, shardVal: 45 },
    { id: 5, name_cn: '仙品', name_en: 'Immortal',  color: '#fb7185', mult: 2.60, fuseNeed: 0,   shardVal: 90 }
  ];

  var GEAR_SLOTS = [
    {
      id: 'weapon', stat: 'atkPct', baseVal: 6, stepVal: 1.5,
      name_cn: '本命飞剑', name_en: 'Soulblade',
      statLabel_cn: '剑锋', statLabel_en: 'ATK', unit: '%',
      perk3_cn: '地品剑意：开局多召 1 柄灵剑随行', perk3_en: 'Sovereign: +1 Starting Spirit Sword',
      perk5_cn: '仙品绝杀：妖王残血 10% 一剑封喉', perk5_en: 'Immortal: Execute Bosses below 10% HP'
    },
    {
      id: 'armor', stat: 'hpFlat', baseVal: 22, stepVal: 5,
      name_cn: '护心道袍', name_en: 'Cloudplate',
      statLabel_cn: '气血', statLabel_en: 'HP', unit: '',
      perk3_cn: '地品护体：灵袍卸力，受击减伤 10%', perk3_en: 'Sovereign: -10% Incoming Damage',
      perk5_cn: '仙品金钟：受击反震金波击退群妖', perk5_en: 'Immortal: Retaliate Shockwave on Hit'
    },
    {
      id: 'boots', stat: 'spdFlat', baseVal: 4, stepVal: 1,
      name_cn: '流云剑履', name_en: 'Gale Boots',
      statLabel_cn: '身法', statLabel_en: 'SPD', unit: '',
      perk3_cn: '地品轻功：瞬闪破招冷却缩减 15%', perk3_en: 'Sovereign: -15% Dash-Parry Cooldown',
      perk5_cn: '仙品惊雷：每次瞬闪原地引爆雷印', perk5_en: 'Immortal: Dash Leaves Thunder Detonation'
    },
    {
      id: 'pendant', stat: 'critPct', baseVal: 2, stepVal: 0.5,
      name_cn: '聚灵玉佩', name_en: 'Spirit Pendant',
      statLabel_cn: '会心', statLabel_en: 'CRIT', unit: '%',
      perk3_cn: '地品纳灵：灵珠吸取范围 +35', perk3_en: 'Sovereign: +35 Spirit Orb Magnet',
      perk5_cn: '仙品剑魄：开局即蓄 55% 万剑剑意', perk5_en: 'Immortal: Begin at 55% Blade Fury'
    },
    {
      id: 'bracers', stat: 'critDmgPct', baseVal: 10, stepVal: 2.5,
      name_cn: '乾坤护腕', name_en: 'Cosmos Vambrace',
      statLabel_cn: '暴伤', statLabel_en: 'CDMG', unit: '%',
      perk3_cn: '地品沸腾：剑意积攒提速 +25%', perk3_en: 'Sovereign: +25% Blade Fury Charge',
      perk5_cn: '仙品剑雨：暴击必额外迸发 1 道飞剑（冷却0.3秒）', perk5_en: 'Immortal: Crits Fire Extra Sword (0.3s CD)'
    },
    {
      id: 'seal', stat: 'yieldPct', baseVal: 8, stepVal: 2,
      name_cn: '镇山宝印', name_en: 'Mountain Seal',
      statLabel_cn: '福缘', statLabel_en: 'LOOT', unit: '%',
      perk3_cn: '地品诛邪：对五界妖王伤害 +15%', perk3_en: 'Sovereign: +15% Damage vs Bosses',
      perk5_cn: '仙品赐福：灵石与精铁掉落 +35%', perk5_en: 'Immortal: +35% Spirit Stones & Forge Ore'
    }
  ];

  var REALMS = [
    {
      id: 'r1_jade', idx: 0, endless: false,
      name_cn: '一劫·青岚古坛', name_en: 'I · Jade Cloud Altar',
      short_cn: '青岚古坛', short_en: 'Jade Altar',
      lore_cn: '古坛残碑犹带血，黑风过处百兽伏', lore_en: 'Blood stains the ancient seal; where black wind howls, none stand.',
      bossName_cn: '黑风狼王 · 噬月', bossName_en: 'Blackwind Wolf Sovereign',
      bossCry_cn: '「黑风狼王」：哪来的小辈，也敢拔剑踏我青岚血坛！',
      bossCry_en: 'Blackwind Sovereign: "Mortal whelp. Your blade will shatter on this altar!"',
      bossDesc_cn: '噬月疾扑 · 三道猩红爪波（可瞬闪弹反）', bossDesc_en: 'Moon-devouring lunge · 3-way parryable fang waves',
      bg: './arena-bg.webp', bossSprite: 'boss1', bossPortrait: './boss-1-wolf.webp',
      bossPattern: 'wolf_lunge',
      dur: 60, miniBossSec: 20, bossSec: 38, hardEnrageSec: 95,
      hpScale: 0.90, bossHp: 1650, bossDmg: 18, mobPool: ['imp', 'wolf'],
      firstClearStones: 80, firstClearOre: 60,
      unlockHint_cn: '首通启封二劫【幽冥竹海】与二重天升阶', unlockHint_en: 'Unseals Realm II: Ghost Bamboo & Ascension II',
      tint: 'rgba(6, 20, 24, 0.24)', bossTint: 'rgba(32, 8, 16, 0.40)', ringColor: '#34d399'
    },
    {
      id: 'r2_bamboo', idx: 1, endless: false,
      name_cn: '二劫·幽冥竹海', name_en: 'II · Ghost Bamboo Sea',
      short_cn: '幽冥竹海', short_en: 'Bamboo Sea',
      lore_cn: '月照青篁寒骨生，万千碧刃藏幽冥', lore_en: 'Moonlight chills the jade stalks; ten thousand spears slumber in mist.',
      bossName_cn: '白骨竹妖皇 · 翠冥', bossName_en: 'Bone Bamboo Empress',
      bossCry_cn: '「白骨竹妖皇」：步入幽冥竹海者，皆化吾林下枯骨！',
      bossCry_en: 'Bamboo Empress: "Step into the jade mist, and feed my roots!"',
      bossDesc_cn: '八方碧竹穿心枪 · 鬼影瞬移', bossDesc_en: '8-way jade spear volleys · Phantom blink',
      bg: './realm-2-bamboo.webp', bossSprite: 'boss2', bossPortrait: './boss-2-bamboo.webp',
      bossPattern: 'bamboo_spears',
      dur: 75, miniBossSec: 24, bossSec: 48, hardEnrageSec: 110,
      hpScale: 1.18, bossHp: 2350, bossDmg: 21, mobPool: ['imp', 'wolf', 'caster'],
      firstClearStones: 120, firstClearOre: 85,
      unlockHint_cn: '首通迎归隐藏宗门【太虚冰宗】+ 三劫熔火炉', unlockHint_en: 'Unlocks Frost Void Sect + Realm III Caldera',
      tint: 'rgba(4, 24, 18, 0.24)', bossTint: 'rgba(8, 36, 26, 0.42)', ringColor: '#2dd4bf'
    },
    {
      id: 'r3_lava', idx: 2, endless: false,
      name_cn: '三劫·熔火炼剑炉', name_en: 'III · Volcanic Sword Caldera',
      short_cn: '熔火剑炉', short_en: 'Lava Forge',
      lore_cn: '地火焚天千载炉，断刃残魂铸魔躯', lore_en: 'Earthfire burns eternal; shattered swords fuse into demonic iron.',
      bossName_cn: '焚天炎魔君 · 熔狱', bossName_en: 'Molten Forge Overlord',
      bossCry_cn: '「焚天炎魔君」：以吾魔躯为炉，请君入瓮试天火！',
      bossCry_en: 'Forge Overlord: "Step into the crucible. Let magma temper your bones!"',
      bossDesc_cn: '三连陨火焚城 · 烈焰新星横扫', bossDesc_en: 'Triple molten meteors · Caldera nova',
      bg: './realm-3-lava.webp', bossSprite: 'boss3', bossPortrait: './boss-3-flame.webp',
      bossPattern: 'flame_meteors',
      dur: 85, miniBossSec: 28, bossSec: 54, hardEnrageSec: 120,
      hpScale: 1.48, bossHp: 3200, bossDmg: 24, mobPool: ['wolf', 'caster', 'imp'],
      firstClearStones: 160, firstClearOre: 115,
      unlockHint_cn: '首通启封四劫【昆仑雪巅】', unlockHint_en: 'Unseals Realm IV: Kunlun Frost Peak',
      tint: 'rgba(28, 10, 4, 0.22)', bossTint: 'rgba(48, 10, 6, 0.44)', ringColor: '#fb923c'
    },
    {
      id: 'r4_snow', idx: 3, endless: false,
      name_cn: '四劫·昆仑雪巅', name_en: 'IV · Kunlun Frost Peak',
      short_cn: '昆仑雪巅', short_en: 'Frost Peak',
      lore_cn: '昆仑绝顶三尺雪，一剑霜寒十四州', lore_en: 'Three feet of silent snow; one blade freezes fourteen provinces.',
      bossName_cn: '霜月剑魔 · 孤雪', bossName_en: 'Frostmoon Sword Fiend',
      bossCry_cn: '「霜月剑魔」：剑道尽头唯余寂灭，接我三式霜月！',
      bossCry_en: 'Frostmoon Fiend: "At the summit of swordcraft lies only winter. Parry this!"',
      bossDesc_cn: '三重霜月残虹 · 极寒封域', bossDesc_en: 'Triple crescent frost waves · Glacial snare',
      bg: './realm-4-snow.webp', bossSprite: 'boss4', bossPortrait: './boss-4-frost.webp',
      bossPattern: 'frost_waves',
      dur: 90, miniBossSec: 30, bossSec: 58, hardEnrageSec: 125,
      hpScale: 1.82, bossHp: 4200, bossDmg: 27, mobPool: ['wolf', 'caster', 'imp'],
      firstClearStones: 220, firstClearOre: 150,
      unlockHint_cn: '首通迎归隐藏宗门【血煞剑尊】+ 终劫紫霄雷域', unlockHint_en: 'Unlocks Blood Asura Sect + Realm V',
      tint: 'rgba(8, 18, 36, 0.24)', bossTint: 'rgba(12, 26, 54, 0.42)', ringColor: '#38bdf8'
    },
    {
      id: 'r5_thunder', idx: 4, endless: false,
      name_cn: '五劫·紫霄雷域', name_en: 'V · Nine Heavens Thunder',
      short_cn: '紫霄雷域', short_en: 'Thunder Altar',
      lore_cn: '九霄紫雷裂苍穹，玄煞劫龙镇天门', lore_en: 'Violet thunder splits the firmament; the Abyssal Dragon guards ascension.',
      bossName_cn: '九幽劫龙 · 玄煞', bossName_en: 'Abyssal Thunder Dragon',
      bossCry_cn: '「九幽劫龙」：蝼蚁妄图渡劫飞升？今日以天雷炼你道心！',
      bossCry_en: 'Abyssal Dragon: "Dare you defy Heaven’s Tribulation? Ash to ash!"',
      bossDesc_cn: '双相九霄天雷 · 五连劫龙吐息', bossDesc_en: 'Dual-phase sky thunder · 5-orb dragon breath',
      bg: './realm-5-thunder.webp', bossSprite: 'boss5', bossPortrait: './boss-5-dragon.webp',
      bossPattern: 'dragon_storm',
      dur: 100, miniBossSec: 32, bossSec: 64, hardEnrageSec: 138,
      hpScale: 2.20, bossHp: 5600, bossDmg: 30, mobPool: ['wolf', 'caster', 'imp'],
      firstClearStones: 350, firstClearOre: 220,
      unlockHint_cn: '终通破界，开启【无尽深渊百层魔塔】！', unlockHint_en: 'Conquer Heaven to open the 100-Floor Abyss!',
      tint: 'rgba(18, 8, 32, 0.25)', bossTint: 'rgba(42, 8, 32, 0.46)', ringColor: '#c084fc'
    },
    {
      id: 'r6_endless', idx: 5, endless: true,
      name_cn: '无尽深渊·百层魔塔', name_en: 'Endless Abyss · 100F',
      short_cn: '无尽魔塔', short_en: 'Abyss 100F',
      lore_cn: '天道无尽，剑道无涯；百层镇魔，问鼎剑仙', lore_en: 'Heaven has no peak, the sword no end. Ascend a hundred floors of demons.',
      bossName_cn: '五界妖王 · 轮回镇塔', bossName_en: 'Cycle of Five Overlords',
      bossCry_cn: '「深渊魔塔」：百层劫域轮回启，五界妖王齐问剑！',
      bossCry_en: 'Endless Abyss: "The Five Overlords stir. How high will your blade climb?"',
      bossDesc_cn: '每40秒攀升一层轮战五界妖王 · 必爆剑匣精铁', bossDesc_en: 'New Overlord every 40s · Guaranteed Caskets & Ore',
      bg: './realm-5-thunder.webp', bossSprite: 'boss5', bossPortrait: './boss-5-dragon.webp',
      bossPattern: 'dragon_storm',
      dur: 9999, miniBossSec: 22, bossSec: 40, hardEnrageSec: 9999,
      hpScale: 1.65, bossHp: 3800, bossDmg: 26, mobPool: ['imp', 'wolf', 'caster'],
      firstClearStones: 0, firstClearOre: 0,
      unlockHint_cn: '层数越高精铁越丰，铸就仙品红武登顶全服天榜！', unlockHint_en: 'Climb higher for Forge Ore & Leaderboard glory!',
      tint: 'rgba(20, 6, 30, 0.28)', bossTint: 'rgba(44, 6, 28, 0.48)', ringColor: '#fde047'
    }
  ];

  var DAILY_MODIFIERS = [
    {
      id: 'twin_blades',
      name_cn: '万剑齐鸣', name_en: 'Chorus of Blades',
      desc_cn: '开局天赐青莲飞剑Lv.2 · 群妖血厚+25%', desc_en: 'Start with Lotus Blades Lv.2 · Foes +25% HP',
      bonusRelic: 'lotus_sword', bonusLv: 2, mobHpMult: 1.25
    },
    {
      id: 'crit_storm',
      name_cn: '剑心狂潮', name_en: 'Tempest of Edge',
      desc_cn: '剑修全员+35%会心暴击 · 群妖疾驰+20%', desc_en: '+35% Crit Chance · Demons +20% Speed',
      critBonus: 0.35, mobSpdMult: 1.20
    },
    {
      id: 'stone_rain',
      name_cn: '天降灵雨', name_en: 'Rain of Spirit Stones',
      desc_cn: '本局灵石与精铁×2 · 18秒剑傀提早献宝', desc_en: '2x Stones & Ore · Early 18s Treasure Golem',
      stoneMult: 2.0, fastGolem: true
    },
    {
      id: 'parry_master',
      name_cn: '一闪惊鸿', name_en: 'Phantom Counter',
      desc_cn: '瞬闪冷却减四成 · 破招月牙剑气威力×1.8', desc_en: '-40% Dash CD · 1.8x Parry Crescent Wave',
      dashCdMult: 0.60, parryDmgMult: 1.80
    },
    {
      id: 'glass_cannon',
      name_cn: '舍身问道', name_en: 'Edge of Mortality',
      desc_cn: '全法宝剑伤+55% · 气血上限-25%极限游龙', desc_en: '+55% All DMG · -25% Max HP (High-Risk Duelist)',
      atkMult: 1.55, hpMult: 0.75
    },
    {
      id: 'apex_blessing',
      name_cn: '紫霄借法', name_en: 'Borrowed Thunder',
      desc_cn: '开局天赐九霄雷符Lv.2 · 妖王提早8秒叩阵', desc_en: 'Start with Thunder Lv.2 · Boss descends 8s sooner',
      bonusRelic: 'sky_thunder', bonusLv: 2, bossEarly: 8
    }
  ];

  var SECTS = [
    {
      id: 'qingyun',
      name_cn: '青云剑修', name_en: 'Jade Cloud',
      desc_cn: '青莲护道 · 剑出无双', desc_en: 'Lotus Blades · Balanced',
      masteryBonus_cn: '全宗剑锋+2%/级', masteryBonus_en: 'All ATK +2%/Lv',
      color: '#34d399', startRelic: 'lotus_sword',
      hpBonus: 18, atkMult: 1.06, spdBonus: 0, critBonus: 0, magnetBonus: 0,
      unlockType: 'free'
    },
    {
      id: 'zixiao',
      name_cn: '紫霄雷修', name_en: 'Violet Storm',
      desc_cn: '引雷诛邪 · 专劈妖王', desc_en: 'Chain Thunder · Boss Hunter',
      masteryBonus_cn: '全宗会心+1%/级', masteryBonus_en: 'All CRIT +1%/Lv',
      color: '#a78bfa', startRelic: 'sky_thunder',
      hpBonus: 8, atkMult: 1.15, spdBonus: 8, critBonus: 0.05, magnetBonus: 14,
      unlockType: 'free'
    },
    {
      id: 'xuanji',
      name_cn: '玄机丹符', name_en: 'Ember Sigil',
      desc_cn: '离火追魂 · 聚灵暴杀', desc_en: 'Homing Fire · +12% Crit',
      masteryBonus_cn: '全宗吐纳+3%/级', masteryBonus_en: 'All XP +3%/Lv',
      color: '#fb923c', startRelic: 'flame_talisman',
      hpBonus: 8, atkMult: 1.06, spdBonus: 14, critBonus: 0.12, magnetBonus: 42,
      unlockType: 'free'
    },
    {
      id: 'taixu',
      name_cn: '太虚冰宗', name_en: 'Frost Void',
      desc_cn: '玄冰剑雨 · 冰封控场', desc_en: 'Frost Rain · Glacial Control',
      masteryBonus_cn: '全宗气血+8/级', masteryBonus_en: 'All HP +8/Lv',
      color: '#38bdf8', startRelic: 'frost_rain',
      hpBonus: 22, atkMult: 1.14, spdBonus: 8, critBonus: 0.08, magnetBonus: 24,
      unlockType: 'realm2',
      lockHint_cn: '首通二劫·幽冥竹海迎归', lockHint_en: 'Clear Realm II to unlock'
    },
    {
      id: 'xuesha',
      name_cn: '血煞剑尊', name_en: 'Blood Asura',
      desc_cn: '噬魂血剑 · 越战越狂', desc_en: 'Blood Blade · Crimson Leech',
      masteryBonus_cn: '全宗暴伤+4%/级', masteryBonus_en: 'All CDMG +4%/Lv',
      color: '#fb7185', startRelic: 'blood_blade',
      hpBonus: 30, atkMult: 1.24, spdBonus: 12, critBonus: 0.14, magnetBonus: 18,
      unlockType: 'realm4',
      lockHint_cn: '首通四劫·昆仑雪巅或斩500妖', lockHint_en: 'Realm IV or 500 lifetime kills'
    }
  ];

  var RELICS = {
    lotus_sword: {
      id: 'lotus_sword', maxLv: 4, color: '#34d399', evoPartner: 'sky_thunder',
      name_cn: '青莲飞剑', name_en: 'Jade Lotus Blades',
      step_cn: '+1 柄护道飞剑 · 剑伤 +6 · 转速提升', step_en: '+1 Spirit Blade · +6 DMG · Faster Orbit',
      desc_cn: '「剑出青莲，绕身护道」环绕飞剑自动旋斩，每阶多御一剑、剑锋更盛',
      desc_en: 'Orbiting jade spirit blades carve through hordes; scales count & edge.'
    },
    sky_thunder: {
      id: 'sky_thunder', maxLv: 4, color: '#c084fc', evoPartner: 'lotus_sword',
      name_cn: '九霄雷符', name_en: 'Celestial Thunder',
      step_cn: '雷伤 +13 · 冷却 -0.22s · 偶阶多劈 1 道天雷', step_en: '+13 Bolt DMG · -0.22s CD · Extra Bolt at Lv.2/4',
      desc_cn: '「敕令九霄，雷落诛邪」优先锁劈妖王，引爆连环紫雷弹射二敌',
      desc_en: 'Locks onto Overlords & arcs violet chain lightning across nearby foes.'
    },
    flame_talisman: {
      id: 'flame_talisman', maxLv: 4, color: '#fb923c', evoPartner: 'spirit_magnet',
      name_cn: '离火追魂符', name_en: 'Phoenix Talismans',
      step_cn: '符伤 +7 · 射速加快 · 高阶穿透并增发火符', step_en: '+7 Sigil DMG · Faster Volley · Extra Pierce/Count',
      desc_cn: '「符燃离火，追魂千里」自动寻敌爆裂火符，穿透焦灼周身妖群',
      desc_en: 'Homing vermilion fire sigils pierce targets and erupt in ember splash.'
    },
    bagua_shield: {
      id: 'bagua_shield', maxLv: 4, color: '#38bdf8', evoPartner: 'wind_step',
      name_cn: '八卦灵盾', name_en: 'Bagua Aegis',
      step_cn: '受击减伤 +10% · 气环半径 +10 · 震退伤害 +6', step_en: '-10% DMG Taken · +10 Ring Radius · +6 Pulse DMG',
      desc_cn: '「乾坤八卦，万法不侵」旋转化劲气环震退近敌，并减免所受伤害',
      desc_en: 'Spinning jade trigram barrier repels close foes & softens all blows.'
    },
    spirit_magnet: {
      id: 'spirit_magnet', maxLv: 3, color: '#fde047', evoPartner: 'flame_talisman',
      name_cn: '摄魂玉佩', name_en: 'Soul Magnet',
      step_cn: '吸灵半径 +46 · 会心暴击 +8% · 瞬回 20 气血', step_en: '+46 Magnet · +8% Crit Chance · Heal +20 HP',
      desc_cn: '「海纳百灵，剑心愈明」广收四方灵珠，提升会心暴击并立刻疗伤',
      desc_en: 'Draws distant spirit orbs, sharpens Crit Chance & restores vitality.'
    },
    wind_step: {
      id: 'wind_step', maxLv: 3, color: '#2dd4bf', evoPartner: 'bagua_shield',
      name_cn: '缩地成寸', name_en: 'Cloud Step',
      step_cn: '移速 +16 · 瞬闪冷却 -0.38s', step_en: '+16 Move Speed · -0.38s Dash-Parry CD',
      desc_cn: '「踏云无痕，瞬息千里」御剑御风提速，大幅缩短【瞬闪】破招冷却',
      desc_en: 'Glide like mountain wind & slash Dash-Parry cooldown.'
    },
    frost_rain: {
      id: 'frost_rain', maxLv: 4, color: '#7dd3fc', evoPartner: 'jade_gourd',
      name_cn: '玄冰剑雨', name_en: 'Frost Sword Rain',
      step_cn: '冰伤 +10 · 剑阵半径 +8 · 冷却 -0.22s', step_en: '+10 Frost DMG · +8 AoE Radius · -0.22s CD',
      desc_cn: '「天降玄霜，寒剑封途」在敌群呼唤寒冰剑阵，重创并冰缓群妖四成',
      desc_en: 'Calls glacial blade volleys that pierce & chill enemies by 40%.'
    },
    jade_gourd: {
      id: 'jade_gourd', maxLv: 3, color: '#4ade80', evoPartner: 'frost_rain',
      name_cn: '灵泉葫芦', name_en: 'Jade Elixir Gourd',
      step_cn: '气血上限 +24 · 每 4.5 秒涌泉回血 +3', step_en: '+24 Max HP · +3 Elixir Heal every 4.5s',
      desc_cn: '「琼浆续命，道体常青」气血上限 +24，每 4.5 秒涌泉回血稳如泰山',
      desc_en: '+24 Max HP & streams immortal elixir healing every 4.5s.'
    },
    blood_blade: {
      id: 'blood_blade', maxLv: 4, color: '#fb7185', evoPartner: 'soul_bell',
      name_cn: '噬魂血剑', name_en: 'Bloodthirst Blade',
      step_cn: '血罡伤害 +9 · 斩击半径 +10 · 挥斩加速', step_en: '+9 Cleave DMG · +10 Arc Reach · Faster Swing',
      desc_cn: '「剑饮妖血，以战养战」横扫猩红半月剑罡，每四击汲取气血反哺',
      desc_en: 'Wide crimson crescent cleaves that siphon life every 4 hits.'
    },
    soul_bell: {
      id: 'soul_bell', maxLv: 3, color: '#facc15', evoPartner: 'blood_blade',
      name_cn: '镇魂古钟', name_en: 'Soul-Sealing Bell',
      step_cn: '暴击伤害 +25% · 钟波半径 +18 · 冷却 -0.45s', step_en: '+25% Crit DMG · +18 Wave Radius · -0.45s CD',
      desc_cn: '「晨钟震魄，魔胆俱裂」周期金钟声浪震退妖潮，暴击伤害暴涨 +25%',
      desc_en: 'Golden temple gong shockwaves repel demons & boost Crit DMG +25%.'
    }
  };

  var EVOLUTIONS = [
    {
      id: 'evo_thunder_blades',
      reqA: 'lotus_sword', reqB: 'sky_thunder', minLv: 2,
      color: '#e879f9',
      name_cn: '绝世·紫霄剑雷阵', name_en: 'APEX · Stormblade Matrix',
      desc_cn: '「雷随剑动，万邪辟易」青莲飞剑融九霄紫雷，剑锋所至引爆连环雷弧！',
      desc_en: 'Blades fused with heaven\'s lightning. Every slash arcs chain thunder!'
    },
    {
      id: 'evo_phoenix_inferno',
      reqA: 'flame_talisman', reqB: 'spirit_magnet', minLv: 2,
      color: '#fb7185',
      name_cn: '绝世·九幽焚天阵', name_en: 'APEX · Phoenix Inferno',
      desc_cn: '「凤鸣九幽，业火燎原」三连追魂凤炎穿透爆燃，斩妖之处反哺气血！',
      desc_en: 'Triple piercing phoenix firebirds sear hordes & siphon life on kill!'
    },
    {
      id: 'evo_taiji_flash',
      reqA: 'bagua_shield', reqB: 'wind_step', minLv: 2,
      color: '#38bdf8',
      name_cn: '绝世·太极剑影瞬', name_en: 'APEX · Taiji Afterimage',
      desc_cn: '「一步缩地，两仪生剑」八卦护体倍增，每次瞬闪炸裂大范围太极剑阵！',
      desc_en: 'Expanded Bagua sanctuary. Every Dash detonates a wide Taiji blade nova!'
    },
    {
      id: 'evo_frost_domain',
      reqA: 'frost_rain', reqB: 'jade_gourd', minLv: 2,
      color: '#38bdf8',
      name_cn: '绝世·霜天永冻领域', name_en: 'APEX · Eternal Frost Domain',
      desc_cn: '「千里冰封，万籁俱寂」极寒暴雪冻结妖群六成移速，击冰缓暴击率 +25%！',
      desc_en: 'Blizzards chill foes by 60% & grant +25% shatter Crit against chilled targets!'
    },
    {
      id: 'evo_blood_asura',
      reqA: 'blood_blade', reqB: 'soul_bell', minLv: 2,
      color: '#f43f5e',
      name_cn: '绝世·血海修罗斩', name_en: 'APEX · Blood Asura Cleave',
      desc_cn: '「以杀止杀，血饮长生」三百六十度修罗剑罡横扫，古钟震退伴高额吸血！',
      desc_en: '360° crimson-gold Asura cleaves paired with sonic knockback & leech!'
    }
  ];

  var META_UPGRADES = [
    { id: 'hp',     name_cn: '剑体根骨', name_en: 'Immortal Frame', unit_cn: '+18血',    unit_en: '+18 HP',    baseCost: 35,  stepCost: 25,  maxLv: 10 },
    { id: 'atk',    name_cn: '剑意锋芒', name_en: 'Sword Intent',   unit_cn: '+10%攻',   unit_en: '+10% ATK',  baseCost: 45,  stepCost: 30,  maxLv: 10 },
    { id: 'xp',     name_cn: '灵气吐纳', name_en: 'Qi Breathing',   unit_cn: '+14%经',   unit_en: '+14% XP',   baseCost: 40,  stepCost: 25,  maxLv: 10 },
    { id: 'crit',   name_cn: '剑心通明', name_en: 'Clear Heart',    unit_cn: '+5%暴',    unit_en: '+5% Crit',  baseCost: 50,  stepCost: 30,  maxLv: 10 },
    { id: 'greed',  name_cn: '聚灵灵脉', name_en: 'Spirit Vein',    unit_cn: '+18%收益', unit_en: '+18% Loot', baseCost: 55,  stepCost: 35,  maxLv: 8 },
    { id: 'revive', name_cn: '替身仙偶', name_en: 'Nirvana Doll',   unit_cn: '+1次涅槃', unit_en: '+1 Revive', baseCost: 130, stepCost: 140, maxLv: 3 }
  ];

  var CULTIVATION_RANKS = [
    { minPts: 0,  cn: '炼气初期', en: 'Qi Disciple' },
    { minPts: 5,  cn: '筑基剑修', en: 'Foundation Blade' },
    { minPts: 12, cn: '金丹真人', en: 'Golden Core' },
    { minPts: 22, cn: '元婴剑君', en: 'Nascent Soul' },
    { minPts: 35, cn: '化神大能', en: 'Spirit Sage' },
    { minPts: 52, cn: '渡劫天骄', en: 'Tribulation Lord' },
    { minPts: 72, cn: '大乘剑圣', en: 'Mahayana Saint' },
    { minPts: 95, cn: '陆地剑仙', en: 'Immortal Sword' }
  ];

  var CODEX_GOALS = [
    { id: 'clear_r1',     reward: 60,  ore: 50,  target: 1,    stat: 'r1',          name_cn: '初试青锋', name_en: 'First Fang',       desc_cn: '亲斩黑风狼王，荡平一劫【青岚古坛】',     desc_en: 'Slay the Wolf Sovereign in Realm I' },
    { id: 'clear_r2',     reward: 90,  ore: 65,  target: 1,    stat: 'r2',          name_cn: '破竹除冥', name_en: 'Mist Sundered',    desc_cn: '剑断翡翠竹阵，荡平二劫【幽冥竹海】',     desc_en: 'Defeat the Bamboo Empress in Realm II' },
    { id: 'clear_r3',     reward: 120, ore: 80,  target: 1,    stat: 'r3',          name_cn: '剑镇熔炉', name_en: 'Quenched Fury',    desc_cn: '熄灭千载地火，荡平三劫【熔火炼剑炉】',   desc_en: 'Quell the Forge Overlord in Realm III' },
    { id: 'clear_r4',     reward: 160, ore: 100, target: 1,    stat: 'r4',          name_cn: '踏雪折霜', name_en: 'Shattered Frost',  desc_cn: '接破三式霜月，荡平四劫【昆仑雪巅】',     desc_en: 'Best the Frostmoon Fiend in Realm IV' },
    { id: 'clear_r5',     reward: 240, ore: 140, target: 1,    stat: 'r5',          name_cn: '孤身屠龙', name_en: 'Heaven Defied',    desc_cn: '逆斩九幽劫龙，飞升五劫【紫霄雷域】',     desc_en: 'Slay the Abyssal Dragon in Realm V' },
    { id: 'stars_10',     reward: 200, ore: 150, target: 10,   stat: 'totalStars',  name_cn: '十星剑主', name_en: 'Ten-Star Blade',   desc_cn: '五界升阶星图累计点亮 10 颗劫星',         desc_en: 'Earn 10 Ascension Stars across 5 Realms' },
    { id: 'stars_25',     reward: 500, ore: 300, target: 25,   stat: 'totalStars',  name_cn: '混沌满星', name_en: '25-Star Immortal', desc_cn: '制霸五界全部五重天（25/25 满劫星）',     desc_en: 'Conquer all 25 Ascension Tiers (25/25★)' },
    { id: 'forge_purple', reward: 120, ore: 80,  target: 3,    stat: 'maxGearRar',  name_cn: '地品灵宝', name_en: 'Sovereign Forge',  desc_cn: '锻造或聚魂升阶出任意 1 件【地品】法器',   desc_en: 'Forge or Fuse any Sovereign (Purple) Gear' },
    { id: 'forge_red',    reward: 450, ore: 260, target: 5,    stat: 'maxGearRar',  name_cn: '仙品红武', name_en: 'Immortal Relic',   desc_cn: '于灵炉铸成任意 1 件【仙品(红)】本命法器', desc_en: 'Ascend any Soul Gear to Immortal (Red)' },
    { id: 'sect_lv5',     reward: 150, ore: 100, target: 5,    stat: 'maxSectLv',   name_cn: '一宗长老', name_en: 'Sect Grandmaster', desc_cn: '任一宗门心法熟练度修至 Lv.5',             desc_en: 'Raise any Sect Mastery to Lv.5' },
    { id: 'daily_clear',  reward: 100, ore: 80,  target: 1,    stat: 'dailyWins',   name_cn: '日日问道', name_en: 'Daily Ascetic',    desc_cn: '通关任意 1 次【每日天劫】',                 desc_en: 'Conquer any Daily Trial' },
    { id: 'kills_500',    reward: 110, ore: 80,  target: 500,  stat: 'totalKills',  name_cn: '百战除魔', name_en: 'Five Hundred Fell',desc_cn: '剑下累计斩妖 500 只',                     desc_en: 'Slay 500 demons across all runs' },
    { id: 'kills_2500',   reward: 260, ore: 180, target: 2500, stat: 'totalKills',  name_cn: '剑气荡世', name_en: 'Scourge of Fiends',desc_cn: '剑下累计斩妖 2,500 只',                   desc_en: 'Slay 2,500 demons across all runs' },
    { id: 'combo_50',     reward: 80,  ore: 60,  target: 50,   stat: 'bestCombo',   name_cn: '行云流水', name_en: 'Unbroken Tempest', desc_cn: '单局剑气不绝，达成 50 连斩',              desc_en: 'Chain a 50x Combo in a single run' },
    { id: 'parries_10',   reward: 120, ore: 90,  target: 10,   stat: 'totalParry',  name_cn: '一闪破招', name_en: 'Flash Counter',    desc_cn: '累计施展 10 次【瞬闪极限破招】',           desc_en: 'Land 10 Perfect Dash-Parries total' },
    { id: 'evos_5',       reward: 240, ore: 160, target: 5,    stat: 'evoCount',    name_cn: '五绝齐鸣', name_en: 'Fivefold Apex',    desc_cn: '图鉴集齐全部 5 种绝世合成神通',           desc_en: 'Awaken all 5 APEX Evolutions' },
    { id: 'endless_f5',   reward: 220, ore: 160, target: 5,    stat: 'bestFloor',   name_cn: '深渊破五', name_en: 'Abyss Floor 5',    desc_cn: '无尽深渊魔塔单局杀穿至第 5 层',           desc_en: 'Reach Floor 5 of Endless Abyss' },
    { id: 'endless_f15',  reward: 480, ore: 300, target: 15,   stat: 'bestFloor',   name_cn: '深渊十五', name_en: 'Abyss Sovereign',  desc_cn: '无尽深渊魔塔单局傲立第 15 层',            desc_en: 'Reach Floor 15 of Endless Abyss' }
  ];

  var ENEMIES = {
    imp:    { r: 15, hp: 28,   spd: 74,  dmg: 9,  xp: 6,   color: '#fb7185', accent: '#fda4af', drawSize: 52 },
    wolf:   { r: 18, hp: 56,   spd: 102, dmg: 13, xp: 10,  color: '#f97316', accent: '#fdba74', drawSize: 64 },
    caster: { r: 17, hp: 48,   spd: 58,  dmg: 11, xp: 12,  color: '#c084fc', accent: '#f5d0fe', ranged: true, drawSize: 58 },
    elite:  { r: 24, hp: 240,  spd: 66,  dmg: 17, xp: 36,  color: '#eab308', accent: '#fef08a', elite: true, drawSize: 74 },
    golem:  { r: 30, hp: 520,  spd: 64,  dmg: 17, xp: 52,  color: '#38bdf8', accent: '#fde047', elite: true, miniBoss: true, drawSize: 92 },
    boss:   { r: 42, hp: 2350, spd: 76,  dmg: 22, xp: 0,   color: '#e11d48', accent: '#fde047', boss: true, drawSize: 138 }
  };

  global.BLADEFALL_DATA = {
    ASCENSIONS: ASCENSIONS,
    GEAR_RARITIES: GEAR_RARITIES,
    GEAR_SLOTS: GEAR_SLOTS,
    REALMS: REALMS,
    DAILY_MODIFIERS: DAILY_MODIFIERS,
    SECTS: SECTS,
    RELICS: RELICS,
    EVOLUTIONS: EVOLUTIONS,
    META_UPGRADES: META_UPGRADES,
    CULTIVATION_RANKS: CULTIVATION_RANKS,
    CODEX_GOALS: CODEX_GOALS,
    ENEMIES: ENEMIES,
    RUN_DURATION_SEC: 90,
    MINIBOSS_SPAWN_SEC: 25,
    BOSS_SPAWN_SEC: 52,
    HARD_ENRAGE_SEC: 125
  };
})(window);
