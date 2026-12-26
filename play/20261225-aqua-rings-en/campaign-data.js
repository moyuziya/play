/* Aqua Rings: Collector v4.2 (L4) | 5 Worlds (30 Stages / 90 Stars) + 7 Shells (incl. Lunar Koi Pond Auto-Rotation) + 5 Ring Sets + Lv.5 Jets + 20 Bounties + 2P Sabotage + #1 Boss
 * Pure ES5, zero em-dashes, zero Han characters, 100% mapped to all 6 underwater diorama WebPs
 */
(function (global) {
  'use strict';

  var SEASONAL_SCHEDULE = {
    xmasRetire: '2027-01-06',
    cnyStart: '2027-01-30',
    cnyRetire: '2027-02-22',
    xmasShell: 'snowglobe',
    evergreenShell: 'retro99',
    cnyShell: 'cny_koi'
  };

  var WORLDS = [
    {
      id: 'w1_snowglobe', num: 1, shellId: 'snowglobe', shortName: 'Snowglobe',
      name: 'World 1 · Holiday Snowglobe', tag: '6 Cozy Winter Stages',
      stages: [
        { id: 's01', num: 1,  name: 'First Snowfall',   rings: 6,  time: 30, star2: 10, star3: 16, current: 0,    moveAmp: 0,  bumpers: [], pegs: [{ x: 168, y: 282 }, { x: 332, y: 310 }] },
        { id: 's02', num: 2,  name: 'High & Low',       rings: 7,  time: 30, star2: 9,  star3: 15, current: 0,    moveAmp: 0,  bumpers: [], pegs: [{ x: 146, y: 304 }, { x: 352, y: 266 }] },
        { id: 's03', num: 3,  name: 'Twin Pine Spire',  rings: 8,  time: 30, star2: 9,  star3: 15, current: 14,   moveAmp: 0,  bumpers: [], pegs: [{ x: 186, y: 268 }, { x: 314, y: 268 }] },
        { id: 's04', num: 4,  name: 'Winter Breeze',    rings: 8,  time: 28, star2: 8,  star3: 14, current: -22,  moveAmp: 0,  bumpers: [], pegs: [{ x: 156, y: 274 }, { x: 344, y: 298 }] },
        { id: 's05', num: 5,  name: 'Triple Starlight', rings: 8,  time: 28, star2: 8,  star3: 13, current: 18,   moveAmp: 0,  bumpers: [], pegs: [{ x: 124, y: 304 }, { x: 250, y: 256 }, { x: 376, y: 304 }] },
        { id: 's06', num: 6,  name: 'Snowglobe Sprint', rings: 9,  time: 28, star2: 7,  star3: 13, current: 26,   moveAmp: 18, bumpers: [], pegs: [{ x: 164, y: 272 }, { x: 336, y: 272 }] }
      ]
    },
    {
      id: 'w2_retro99', num: 2, shellId: 'retro99', shortName: 'Retro 99',
      name: 'World 2 · Atomic Purple 99', tag: '6 Nostalgic Tide Stages',
      stages: [
        { id: 's07', num: 7,  name: 'Arcade Warmup',    rings: 8,  time: 28, star2: 8,  star3: 14, current: 24,   moveAmp: 0,  bumpers: [], pegs: [{ x: 152, y: 276 }, { x: 348, y: 296 }] },
        { id: 's08', num: 8,  name: 'Dual Drift',       rings: 8,  time: 28, star2: 8,  star3: 13, current: -32,  moveAmp: 0,  bumpers: [], pegs: [{ x: 176, y: 264 }, { x: 324, y: 308 }] },
        { id: 's09', num: 9,  name: 'Circuit Trio',     rings: 9,  time: 28, star2: 7,  star3: 13, current: 22,   moveAmp: 0,  bumpers: [], pegs: [{ x: 128, y: 298 }, { x: 250, y: 254 }, { x: 372, y: 298 }] },
        { id: 's10', num: 10, name: 'Center Reef Rock', rings: 9,  time: 28, star2: 7,  star3: 12, current: -26,  moveAmp: 0,  bumpers: [{ x: 250, y: 220, r: 24 }], pegs: [{ x: 144, y: 286 }, { x: 356, y: 286 }] },
        { id: 's11', num: 11, name: 'Shifting Pegs',    rings: 9,  time: 27, star2: 7,  star3: 12, current: 28,   moveAmp: 26, bumpers: [], pegs: [{ x: 170, y: 278 }, { x: 330, y: 278 }] },
        { id: 's12', num: 12, name: '99 Boss Rush',     rings: 10, time: 28, star2: 7,  star3: 12, current: -34,  moveAmp: 24, bumpers: [{ x: 250, y: 214, r: 22 }], pegs: [{ x: 138, y: 288 }, { x: 362, y: 288 }] }
      ]
    },
    {
      id: 'w3_coral', num: 3, shellId: 'coral_reef', shortName: 'Coral',
      name: 'World 3 · Coral Lagoon', tag: '6 Reef Currents & Bumpers',
      stages: [
        { id: 's13', num: 13, name: 'Lagoon Stream',    rings: 8,  time: 28, star2: 8,  star3: 13, current: 36,   moveAmp: 0,  bumpers: [{ x: 250, y: 246, r: 24 }], pegs: [{ x: 146, y: 292 }, { x: 354, y: 282 }] },
        { id: 's14', num: 14, name: 'Twin Coral Gates', rings: 9,  time: 28, star2: 7,  star3: 12, current: -34,  moveAmp: 0,  bumpers: [{ x: 170, y: 196, r: 20 }, { x: 330, y: 196, r: 20 }], pegs: [{ x: 156, y: 296 }, { x: 344, y: 296 }] },
        { id: 's15', num: 15, name: 'Swaying Staghorn', rings: 9,  time: 28, star2: 7,  star3: 12, current: 30,   moveAmp: 34, bumpers: [], pegs: [{ x: 168, y: 274 }, { x: 332, y: 298 }] },
        { id: 's16', num: 16, name: 'Atoll Trident',    rings: 9,  time: 27, star2: 6,  star3: 11, current: -40,  moveAmp: 0,  bumpers: [{ x: 250, y: 184, r: 22 }], pegs: [{ x: 122, y: 298 }, { x: 250, y: 272 }, { x: 378, y: 298 }] },
        { id: 's17', num: 17, name: 'Reef Vortex',      rings: 10, time: 28, star2: 6,  star3: 11, current: 42,   moveAmp: 28, bumpers: [{ x: 250, y: 226, r: 24 }], pegs: [{ x: 144, y: 286 }, { x: 356, y: 286 }] },
        { id: 's18', num: 18, name: 'Lagoon Sovereign', rings: 10, time: 27, star2: 6,  star3: 11, current: -44,  moveAmp: 34, bumpers: [{ x: 190, y: 204, r: 19 }, { x: 310, y: 204, r: 19 }], pegs: [{ x: 138, y: 292 }, { x: 250, y: 266 }, { x: 362, y: 292 }] }
      ]
    },
    {
      id: 'w4_abyss', num: 4, shellId: 'abyss_glow', shortName: 'Abyss',
      name: 'World 4 · Deep Abyss', tag: '6 Bioluminescent Trials',
      stages: [
        { id: 's19', num: 19, name: 'Twilight Dive',    rings: 9,  time: 27, star2: 7,  star3: 12, current: 44,   moveAmp: 28, bumpers: [], pegs: [{ x: 158, y: 276 }, { x: 342, y: 296 }] },
        { id: 's20', num: 20, name: 'Jellyfish Gate',   rings: 9,  time: 27, star2: 6,  star3: 11, current: -46,  moveAmp: 22, bumpers: [{ x: 250, y: 212, r: 26 }], pegs: [{ x: 142, y: 288 }, { x: 358, y: 288 }] },
        { id: 's21', num: 21, name: 'Abyss Pendulum',   rings: 10, time: 28, star2: 6,  star3: 11, current: 48,   moveAmp: 40, bumpers: [], pegs: [{ x: 170, y: 276 }, { x: 330, y: 276 }] },
        { id: 's22', num: 22, name: 'Crystal Cavern',   rings: 10, time: 28, star2: 6,  star3: 11, current: -48,  moveAmp: 24, bumpers: [{ x: 178, y: 202, r: 21 }, { x: 322, y: 202, r: 21 }], pegs: [{ x: 128, y: 296 }, { x: 250, y: 268 }, { x: 372, y: 296 }] },
        { id: 's23', num: 23, name: 'Aurora Riptide',   rings: 10, time: 27, star2: 6,  star3: 10, current: 54,   moveAmp: 36, bumpers: [{ x: 250, y: 238, r: 22 }], pegs: [{ x: 148, y: 282 }, { x: 352, y: 282 }] },
        { id: 's24', num: 24, name: 'Trench Monarch',   rings: 11, time: 28, star2: 6,  star3: 10, current: -54,  moveAmp: 42, bumpers: [{ x: 250, y: 192, r: 24 }], pegs: [{ x: 130, y: 292 }, { x: 250, y: 264 }, { x: 370, y: 292 }] }
      ]
    },
    {
      id: 'w5_palace', num: 5, shellId: 'golden_palace', shortName: 'Palace',
      name: 'World 5 · Sunken Palace', tag: '6 Grand Finale Gauntlets',
      stages: [
        { id: 's25', num: 25, name: 'Gilded Colonnade', rings: 10, time: 28, star2: 6,  star3: 11, current: 50,   moveAmp: 32, bumpers: [{ x: 250, y: 214, r: 24 }], pegs: [{ x: 146, y: 282 }, { x: 354, y: 282 }] },
        { id: 's26', num: 26, name: 'Twin Tide Guard',  rings: 10, time: 27, star2: 6,  star3: 10, current: -56,  moveAmp: 36, bumpers: [{ x: 184, y: 198, r: 20 }, { x: 316, y: 198, r: 20 }], pegs: [{ x: 152, y: 290 }, { x: 348, y: 290 }] },
        { id: 's27', num: 27, name: 'Golden Trident',   rings: 11, time: 28, star2: 6,  star3: 10, current: 54,   moveAmp: 30, bumpers: [{ x: 250, y: 186, r: 22 }], pegs: [{ x: 122, y: 298 }, { x: 250, y: 266 }, { x: 378, y: 298 }] },
        { id: 's28', num: 28, name: 'Tidal Metronome',  rings: 11, time: 28, star2: 6,  star3: 10, current: -60,  moveAmp: 46, bumpers: [], pegs: [{ x: 168, y: 274 }, { x: 332, y: 274 }] },
        { id: 's29', num: 29, name: 'Royal Treasury',   rings: 12, time: 29, star2: 6,  star3: 10, current: 58,   moveAmp: 38, bumpers: [{ x: 192, y: 204, r: 20 }, { x: 308, y: 204, r: 20 }], pegs: [{ x: 126, y: 296 }, { x: 250, y: 262 }, { x: 374, y: 296 }] },
        { id: 's30', num: 30, name: 'Abyss Coronation', rings: 12, time: 29, star2: 6,  star3: 10, current: -62,  moveAmp: 44, bumpers: [{ x: 250, y: 196, r: 24 }], pegs: [{ x: 124, y: 294 }, { x: 250, y: 258 }, { x: 376, y: 294 }] }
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
        worldId: wo.id, worldName: wo.shortName, shellId: wo.shellId,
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
      id: 'snowglobe', cost: 0, img: 'xmas', short: 'Snow', scaleMode: 'kalimba',
      name: 'Holiday Snowglobe', desc: 'Frosted winter pines, candy-cane peg & cozy snowfall glow.',
      waterTop: '#1a428a', waterMid: '#11285c', waterBot: '#081330',
      pegA: '#e63946', pegADark: '#8f1822', pegB: '#f2c14e', pegBDark: '#9e6b10',
      sw: 'linear-gradient(135deg,#38bdf8,#1e3a8a)', pitchMul: 1.0
    },
    {
      id: 'cny_koi', cost: 0, img: 'koi', short: 'Koi', scaleMode: 'pentatonic',
      name: 'Lunar Koi Pond', desc: 'Glowing sunken lanterns, live reactive koi, pentatonic chimes & lucky lantern.',
      waterTop: '#14787c', waterMid: '#0b4456', waterBot: '#081c2b',
      pegA: '#f43f5e', pegADark: '#9f1239', pegB: '#fbbf24', pegBDark: '#b45309',
      sw: 'linear-gradient(135deg,#ef4444,#f59e0b,#14b8a6)', pitchMul: 1.04
    },
    {
      id: 'retro99', cost: 0, img: 'purple', short: 'Purple', scaleMode: 'kalimba',
      name: 'Atomic Purple 99', desc: 'Translucent violet shell with etched retro traces & dolphin.',
      waterTop: '#4458e0', waterMid: '#2935a8', waterBot: '#14195e',
      pegA: '#ffd43b', pegADark: '#a67508', pegB: '#ff66b5', pegBDark: '#991f61',
      sw: 'linear-gradient(135deg,#c084fc,#3b0764)', pitchMul: 1.08
    },
    {
      id: 'deskcup', cost: 0, img: 'xmas', short: 'Boba', scaleMode: 'kalimba',
      name: 'Boba Desk Tumbler', desc: 'Floating ice cubes, jumbo straw & glossy brown-sugar pearls.',
      waterTop: '#5cb8ac', waterMid: '#34827e', waterBot: '#1a4b4f',
      pegA: '#ff9575', pegADark: '#a8442a', pegB: '#8be4c3', pegBDark: '#277a5e',
      sw: 'linear-gradient(135deg,#5eead4,#115e59)', pitchMul: 0.94
    },
    {
      id: 'coral_reef', cost: 160, img: 'coral', short: 'Coral', scaleMode: 'kalimba',
      name: 'Coral Lagoon Shell', desc: 'Sunlit turquoise lagoon beams framing glowing staghorn reefs.',
      waterTop: '#17a7b6', waterMid: '#0b6682', waterBot: '#062438',
      pegA: '#ff7b72', pegADark: '#9f2b2e', pegB: '#4be4c8', pegBDark: '#0f766e',
      sw: 'linear-gradient(135deg,#2dd4bf,#0369a1)', pitchMul: 1.14
    },
    {
      id: 'abyss_glow', cost: 280, img: 'abyss', short: 'Abyss', scaleMode: 'kalimba',
      name: 'Deep Abyss Shell', desc: 'Sapphire trench lit by bioluminescent drifting jellyfish.',
      waterTop: '#2a38a8', waterMid: '#121b5c', waterBot: '#050820',
      pegA: '#3ef2ff', pegADark: '#0e7490', pegB: '#d97eff', pegBDark: '#7e22ce',
      sw: 'linear-gradient(135deg,#6366f1,#0f172a)', pitchMul: 0.88
    },
    {
      id: 'golden_palace', cost: 440, img: 'palace', short: 'Palace', scaleMode: 'kalimba',
      name: 'Sunken Golden Palace', desc: 'Cathedral sunbeams illuminating gilded sunken marble columns.',
      waterTop: '#1b8ea0', waterMid: '#0e526c', waterBot: '#0d212b',
      pegA: '#fde047', pegADark: '#a16207', pegB: '#5eead4', pegBDark: '#0f766e',
      sw: 'linear-gradient(135deg,#fde047,#0e7490)', pitchMul: 1.22
    }
  ];

  var RING_SETS = [
    {
      id: 'jelly_classic', cost: 0,
      name: '90s Classic Jelly Rings', desc: 'Translucent arcade candy plastic straight from 1999.',
      colors: ['#ff5e78', '#3de09e', '#ffd147', '#4ed6ff', '#ff82ce', '#7ce88c', '#ff9e42', '#ffe052'],
      rimAlpha: 0.85, pitchMul: 1.0,
      sw: 'linear-gradient(135deg,#ff5e78,#4ed6ff,#ffe052)'
    },
    {
      id: 'cny_jade_gold', cost: 0, isFestive: true,
      name: 'Imperial Jade & Gold', desc: 'Festive vermilion, emerald jade & gleaming lucky gold rings.',
      colors: ['#f43f5e', '#10b981', '#fbbf24', '#fb7185', '#34d399', '#f97316', '#f59e0b', '#fde047'],
      rimAlpha: 0.96, pitchMul: 1.06,
      sw: 'linear-gradient(135deg,#f43f5e,#fbbf24,#10b981)'
    },
    {
      id: 'neon_prism', cost: 140,
      name: 'Neon Prism Rings', desc: 'High-contrast cyber cyan & magenta rings that pop in the Abyss.',
      colors: ['#ff3d9a', '#00f5d4', '#fee440', '#00bbf9', '#9b5de5', '#38f9d7', '#ff7b00', '#ffe052'],
      rimAlpha: 0.95, pitchMul: 1.12,
      sw: 'linear-gradient(135deg,#ff3d9a,#00f5d4)'
    },
    {
      id: 'sakura_glass', cost: 240,
      name: 'Sakura Glass Rings', desc: 'Frosted blossom & mint sea-glass rings with crisp crystal chime.',
      colors: ['#fda4af', '#99f6e4', '#fde68a', '#bae6fd', '#f5d0fe', '#bbf7d0', '#fed7aa', '#fef08a'],
      rimAlpha: 0.92, pitchMul: 1.24,
      sw: 'linear-gradient(135deg,#fda4af,#bae6fd)'
    },
    {
      id: 'royal_gold', cost: 380,
      name: 'Royal Treasure Rings', desc: 'Champagne gold & emerald crown rings forged for 90★ collectors.',
      colors: ['#facc15', '#34d399', '#fb7185', '#38bdf8', '#fbbf24', '#a78bfa', '#f97316', '#fef08a'],
      rimAlpha: 0.98, pitchMul: 1.18,
      sw: 'linear-gradient(135deg,#fef08a,#d97706)'
    }
  ];

  var JET_UPGRADES = [
    { lv: 1, cost: 100, name: 'Lv.1 Dual Pressure Valve', desc: '+5.5% jet lift & gentle vortex centering toward open pegs.' },
    { lv: 2, cost: 180, name: 'Lv.2 Vortex Stabilizer',   desc: '+11% jet lift & steadier mid-water arcs against side drift.' },
    { lv: 3, cost: 280, name: 'Lv.3 Cyclone Pulse Pump',  desc: '+16.5% jet lift & crisp precision control for the final ring.' },
    { lv: 4, cost: 420, name: 'Lv.4 Tidal Servo Nozzle',  desc: '+22% jet lift built to overpower Deep Abyss cross-currents.' },
    { lv: 5, cost: 600, name: 'Lv.5 Poseidon Turbo Jet',  desc: 'Max +27.5% lift & peak vortex guidance for 90★ speedruns.' }
  ];

  var BOUNTIES = [
    { id: 'bt_st3',    coins: 80,  target: 3,   stat: 'stagesCleared',        name: 'First Dive',      desc: 'Clear any 3 stages in the 30-Stage Vault' },
    { id: 'bt_st10',   coins: 160, target: 10,  stat: 'stagesCleared',        name: 'Ten-Stage Tour',  desc: 'Clear 10 distinct underwater stages' },
    { id: 'bt_st20',   coins: 260, target: 20,  stat: 'stagesCleared',        name: 'Abyss Explorer',  desc: 'Clear 20 distinct underwater stages' },
    { id: 'bt_st30',   coins: 440, target: 30,  stat: 'stagesCleared',        name: 'All 30 Cleared',  desc: 'Conquer all 30 stages across all 5 worlds' },
    { id: 'bt_star15', coins: 100, target: 15,  stat: 'totalStars',           name: 'Rising Diver',    desc: 'Earn 15★ total in the 30-Stage Vault' },
    { id: 'bt_star45', coins: 240, target: 45,  stat: 'totalStars',           name: 'Halfway Star',    desc: 'Earn 45★ total in the 30-Stage Vault' },
    { id: 'bt_star80', coins: 480, target: 80,  stat: 'totalStars',           name: 'Abyss Legend',    desc: 'Earn 80★ out of 90★ total mastery' },
    { id: 'bt_ring20', coins: 90,  target: 20,  stat: 'totalRingsHooked',     name: 'Ring Catcher',    desc: 'Hook 20 rings across completed runs' },
    { id: 'bt_ring80', coins: 220, target: 80,  stat: 'totalRingsHooked',     name: '80-Ring Mastery', desc: 'Hook 80 rings across completed runs' },
    { id: 'bt_combo3', coins: 120, target: 3,   stat: 'totalCombos',          name: 'Double Splash',   desc: 'Land 3 double-hook combos within 2.5s' },
    { id: 'bt_combo12',coins: 280, target: 12,  stat: 'totalCombos',          name: 'Combo Cascade',   desc: 'Land 12 double-hook combos within 2.5s' },
    { id: 'bt_gold3',  coins: 120, target: 3,   stat: 'totalGolds',           name: 'Gold Seeker',     desc: 'Hook the bonus Gold Ring 3 times' },
    { id: 'bt_gold10', coins: 260, target: 10,  stat: 'totalGolds',           name: 'Golden Touch',    desc: 'Hook the bonus Gold Ring 10 times' },
    { id: 'bt_end3',   coins: 160, target: 3,   stat: 'bestEndless',          name: 'Endless Trio',    desc: 'Clear 3 consecutive waves in Endless Ladder' },
    { id: 'bt_end8',   coins: 360, target: 8,   stat: 'bestEndless',          name: 'Endless Monarch', desc: 'Clear 8 consecutive waves in Endless Ladder' },
    { id: 'bt_daily1', coins: 100, target: 1,   stat: 'dailyWins',            name: 'Daily Clear',     desc: 'Full-clear any Daily 30s Global Sprint' },
    { id: 'bt_daily3', coins: 240, target: 3,   stat: 'dailyStreak',          name: '3-Day Diver',     desc: 'Hit a 3-day Daily 30s streak' },
    { id: 'bt_gear3',  coins: 220, target: 3,   stat: 'unlockedCollectibles', name: 'Toy Collector',   desc: 'Unlock or upgrade 3 Vault collectibles/jets' },
    { id: 'bt_pvp1',   coins: 120, target: 1,   stat: 'pvpMatches',           name: 'Splash Rival',    desc: 'Finish 1 face-to-face 2P Water-Jet Brawl' },
    { id: 'bt_boss1',  coins: 200, target: 1,   stat: 'bossWins',             name: 'Crown Breaker',   desc: 'Defeat the Rank #1 Champion Boss once' }
  ];

  var RANKS = [
    { minStars: 0,  name: 'Shallow Rookie' },
    { minStars: 12, name: 'Bubble Player' },
    { minStars: 28, name: 'Reef Diver' },
    { minStars: 48, name: 'Vortex Master' },
    { minStars: 68, name: 'Golden Collector' },
    { minStars: 84, name: 'Abyss Ring God' }
  ];

  global.AQUA_CAMPAIGN = {
    SEASONAL_SCHEDULE: SEASONAL_SCHEDULE,
    WORLDS: WORLDS,
    ALL_STAGES: ALL_STAGES,
    STAGE_MAP: STAGE_MAP,
    SHELLS: SHELLS,
    RING_SETS: RING_SETS,
    JET_UPGRADES: JET_UPGRADES,
    BOUNTIES: BOUNTIES,
    RANKS: RANKS,
    MAX_STARS: ALL_STAGES.length * 3
  };
})(window);
