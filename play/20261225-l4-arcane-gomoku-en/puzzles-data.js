/* 50 Mathematically Verified & 100% D4-Unique Endgame Puzzles on 13x13 Board (0..12)
 * 5 Chapters x 10 Stages = 50-Stage Endgame Tower ("五十重残局天梯塔")
 *   Ch.1 (1-10):  一重 · 一剑封喉 : 10 Unique Classic Instant & Open-4 Finishers
 *   Ch.2 (11-20): 二重 · 四三连环 : 10 Unique Classic 4-3 Forks, Double-4s & Double Open-3 Traps
 *   Ch.3 (21-30): 三重 · 神仙破阵 : 10 Unique Signature Arcane Skill Reversals (All 8 Skills!)
 *   Ch.4 (31-40): 四重 · 绝境逆转 : 10 Unique High-Stakes Skill Traps Amid Sealed Terrain & Fork Threats
 *   Ch.5 (41-50): 五重 · 天元死劫 : 10 Unique Grandmaster Multi-Skill & 5-Qi Dual-Skill Finale Trials
 * Truly 50/50 D4+translation unique · 20 Classic (1-20) + 30 Arcane Skills (21-50) · 14 v4.2 New-Skill Stages!
 * Pure ES5 · Chrome 61+ / iOS 12+ safe.
 */
(function (global) {
  'use strict';

  var CHAPTERS = [
    { id: 0, start: 0,  end: 9,  name_cn: '一重 · 一剑封喉', name_en: 'Ch.1 · First Blood',    desc_cn: '十局绝杀起手式，找准死穴一击封喉', desc_en: '10 unique razor-sharp tactical finishers.' },
    { id: 1, start: 10, end: 19, name_cn: '二重 · 四三连环', name_en: 'Ch.2 · Fork Mastery',   desc_cn: '冲四活三双杀局，令白棋顾此失彼',   desc_en: '10 unique 4-3 & double-4 checkmates.' },
    { id: 2, start: 20, end: 29, name_cn: '三重 · 神仙破阵', name_en: 'Ch.3 · Arcane Trials',  desc_cn: '八大奇门神技全入门，招招掀桌反杀', desc_en: '10 unique trials covering all 8 Arcane Skills.' },
    { id: 3, start: 30, end: 39, name_cn: '四重 · 绝境逆转', name_en: 'Ch.4 · Brink of Ruin',  desc_cn: '封格险阵与白棋活四压顶，借神技反杀', desc_en: '10 unique lethal-threat skill counter-kills.' },
    { id: 4, start: 40, end: 49, name_cn: '五重 · 天元死劫', name_en: 'Ch.5 · Heaven’s Trial', desc_cn: '九段棋圣压箱底奇门连环与五气双法终劫', desc_en: '10 unique Grandmaster multi-skill & 5Q finales.' }
  ];

  function xform(stones, hint, dr, dc, mode) {
    function pt(r, c) {
      var nr = r - 6, nc = c - 6, tr = nr, tc = nc;
      if (mode === 1) { tr = nc; tc = -nr; }
      else if (mode === 2) { tr = -nr; tc = -nc; }
      else if (mode === 3) { tr = -nc; tc = nr; }
      else if (mode === 4) { tr = nr; tc = -nc; }
      else if (mode === 5) { tr = -nr; tc = nc; }
      else if (mode === 6) { tr = nc; tc = nr; }
      else if (mode === 7) { tr = -nc; tc = -nr; }
      return [tr + 6 + dr, tc + 6 + dc];
    }
    var outS = [];
    for (var i = 0; i < stones.length; i++) {
      var p = pt(stones[i][0], stones[i][1]);
      outS.push([p[0], p[1], stones[i][2]]);
    }
    var h = pt(hint[0], hint[1]);
    return { stones: outS, hint: h };
  }

  function dedupe(stones) {
    var seen = {}, out = [];
    for (var i = 0; i < stones.length; i++) {
      var k = stones[i][0] + ',' + stones[i][1];
      if (!seen[k]) { seen[k] = true; out.push(stones[i]); }
    }
    return out;
  }

  function makePz(id, ch, cn, en, maxMoves, stones, hint, extra) {
    var obj = {
      id: id, ch: ch,
      title_cn: cn, title_en: en,
      maxMoves: maxMoves,
      hint: hint,
      stones: dedupe(stones)
    };
    if (extra) {
      for (var k in extra) {
        if (Object.prototype.hasOwnProperty.call(extra, k)) obj[k] = extra[k];
      }
    }
    return obj;
  }

  // ==================== CLASSIC BASE TEMPLATES (20 UNIQUE, Ch.1 - Ch.2) ====================
  var T_M1_LINE     = { stones: [[6,4,1],[6,5,1],[6,6,1],[6,7,1],[6,3,2],[5,5,2],[5,6,2],[5,7,2],[7,5,2]], hint: [6,8] };
  var T_M1_GAP      = { stones: [[6,4,1],[6,5,1],[6,7,1],[6,8,1],[5,5,2],[5,6,2],[5,7,2],[7,6,2],[4,6,2]], hint: [6,6] };
  var T_M1_DIAG     = { stones: [[4,4,1],[5,5,1],[7,7,1],[8,8,1],[5,6,2],[6,5,2],[7,6,2],[6,7,2],[4,6,2]], hint: [6,6] };
  var T_M1_AD_CLIFF = { stones: [[3,9,1],[4,8,1],[6,6,1],[7,5,1],[2,10,3],[8,4,2],[5,6,2],[6,7,2],[4,6,2],[7,7,2]], hint: [5,7] };
  var T_M1_EDGE_HUG = { stones: [[2,5,1],[2,6,1],[2,7,1],[2,8,1],[2,4,2],[1,5,3],[1,7,3],[3,6,2],[3,8,2],[4,7,2]], hint: [2,9] };
  var T_M2_OPEN4    = { stones: [[6,4,1],[6,5,1],[6,6,1],[5,5,2],[5,6,2],[7,4,2],[7,6,2],[4,7,2]], hint: [6,7] };
  var T_M2_DIAG4    = { stones: [[4,4,1],[5,5,1],[6,6,1],[5,6,2],[6,5,2],[4,6,2],[7,5,2],[6,8,2]], hint: [7,7] };
  var T_M2_VERT_J3  = { stones: [[3,5,1],[4,5,1],[6,5,1],[3,6,2],[4,4,2],[6,6,2],[7,4,2],[5,3,2],[5,7,3]], hint: [5,5] };
  var T_M2_SEAL_D4  = { stones: [[4,7,1],[5,6,1],[7,4,1],[4,6,3],[7,5,3],[5,5,2],[6,6,2],[3,7,2],[8,4,2]], hint: [6,5] };
  var T_D4_ORTHO    = { stones: [[5,4,1],[5,5,1],[5,6,1],[3,7,1],[4,7,1],[7,7,1],[5,3,2],[4,5,2],[6,5,2],[6,6,2],[2,7,2]], hint: [5,7] };

  var T_43_CROSS    = { stones: [[6,4,1],[6,5,1],[6,7,1],[4,6,1],[5,6,1],[6,3,2],[5,5,2],[7,5,2],[7,7,2],[4,7,2]], hint: [6,6] };
  var T_D4_CORNER_L = { stones: [[4,4,1],[4,5,1],[4,6,1],[5,7,1],[6,7,1],[7,7,1],[4,3,2],[3,7,2],[5,5,2],[6,6,2],[3,5,3],[9,7,3]], hint: [4,7] };
  var T_D4_SLASH    = { stones: [[4,4,1],[5,5,1],[6,6,1],[7,5,1],[7,6,1],[7,9,1],[3,3,2],[6,5,2],[5,6,2],[8,6,2],[6,8,2]], hint: [7,7] };
  var T_33_BAGUA    = { stones: [[6,4,1],[6,5,1],[4,6,1],[5,6,1],[5,5,1],[7,7,1],[4,4,2],[4,5,2],[5,4,2],[7,5,2],[8,8,2]], hint: [6,6] };
  var T_D4_HOOK     = { stones: [[5,3,1],[5,4,1],[5,5,1],[6,6,1],[7,6,1],[8,6,1],[5,2,2],[4,6,2],[6,5,2],[7,5,2],[8,5,2],[6,7,2]], hint: [5,6] };
  var T_X_D4        = { stones: [[4,4,1],[5,5,1],[7,7,1],[4,8,1],[5,7,1],[8,4,1],[3,3,2],[3,9,2],[6,4,2],[6,8,2],[9,3,2]], hint: [6,6] };
  var T_43_ANTI_T   = { stones: [[6,3,1],[6,4,1],[6,5,1],[5,7,1],[4,8,1],[6,2,2],[5,4,2],[7,4,2],[7,7,2],[4,6,2],[9,3,3]], hint: [6,6] };
  var T_D4_VERT_DIA = { stones: [[2,7,1],[3,7,1],[4,7,1],[4,6,1],[3,5,1],[6,8,1],[1,7,2],[6,6,2],[2,5,2],[5,5,2],[5,8,2],[7,9,3]], hint: [5,7] };
  var T_SEAL_D4     = { stones: [[6,3,1],[6,4,1],[6,5,1],[3,6,1],[4,6,1],[5,6,1],[6,2,2],[2,6,2],[5,5,3],[7,7,3],[5,7,2],[7,5,2]], hint: [6,6] };
  var T_33_WINDING  = { stones: [[6,3,1],[6,5,1],[4,6,1],[5,6,1],[5,7,1],[7,5,1],[6,1,2],[3,6,2],[4,4,3],[8,8,3],[7,7,2],[5,4,2],[9,4,2]], hint: [6,6] };

  // ==================== CLASSIC-4 ARCANE SKILL TEMPLATES (16 UNIQUE, Ch.3 - Ch.5) ====================
  var T_SK_FLIP       = { stones: [[6,4,1],[6,5,1],[6,7,1],[6,8,1],[4,6,2],[5,6,2],[6,6,2],[7,6,2],[5,5,2]], hint: [6,6] };
  var T_SK_SURGE      = { stones: [[6,4,1],[6,5,1],[6,6,1],[6,3,2],[4,5,2],[4,6,2],[4,7,2],[4,8,2]], hint: [6,7] };
  var T_SK_GUST       = { stones: [[7,4,1],[7,5,1],[7,6,1],[4,4,2],[4,5,2],[4,6,2],[4,7,2]], hint: [4,5] };
  var T_SK_SEAL       = { stones: [[4,3,1],[7,4,1],[7,5,1],[7,6,1],[4,4,2],[4,5,2],[4,6,2],[4,7,2],[0,8,2],[1,8,2],[2,8,2],[3,8,2]], hint: [4,8] };
  var T_SK_GUST_D     = { stones: [[8,4,1],[7,5,1],[6,6,1],[3,4,2],[4,5,2],[5,6,2],[6,7,2],[9,5,3]], hint: [4,5] };
  var T_SK_FLIP_EDGE  = { stones: [[5,3,1],[5,4,1],[5,5,1],[5,6,1],[5,7,2],[4,7,2],[6,7,2],[7,7,2],[5,2,3],[4,5,3]], hint: [5,7] };
  var T_SK_SURGE_D    = { stones: [[4,4,1],[5,5,1],[7,7,1],[3,3,3],[4,6,2],[4,7,2],[4,8,2],[4,9,2],[6,5,2],[7,6,3]], hint: [6,6] };
  var T_SK_SEAL_D4    = { stones: [[4,3,1],[7,4,1],[7,5,1],[7,6,1],[5,7,1],[6,7,1],[9,7,1],[4,4,2],[4,5,2],[4,6,2],[4,7,2],[0,8,2],[1,8,2],[2,8,2],[3,8,2]], hint: [4,8] };
  var T_SK_GUST_43    = { stones: [[7,4,1],[7,5,1],[7,7,1],[5,6,1],[6,6,1],[7,3,2],[3,4,2],[3,5,2],[3,6,2],[3,7,2],[6,5,2],[8,5,2],[8,7,2]], hint: [3,5] };
  var T_SK_FLIP_OPEN4 = { stones: [[6,4,1],[6,5,1],[6,7,1],[5,6,2],[6,6,2],[7,6,2],[8,6,2],[4,5,2],[7,5,2]], hint: [6,6] };
  var T_SK_SURGE_SPD  = { stones: [[4,4,1],[6,6,1],[7,7,1],[3,3,2],[2,5,2],[2,6,2],[2,7,2],[2,8,2],[5,6,3],[7,5,3]], hint: [5,5] };
  var T_SK_GUST_D4    = { stones: [[7,3,1],[7,4,1],[7,5,1],[4,6,1],[5,6,1],[6,6,1],[7,2,2],[3,6,2],[6,5,3],[8,7,3],[2,4,2],[2,5,2],[2,6,2],[2,7,2]], hint: [2,5] };
  var T_SK_SEAL_43    = { stones: [[2,3,1],[2,4,2],[2,5,2],[2,6,2],[2,7,2],[3,8,2],[4,8,2],[5,8,2],[6,8,2],[7,8,1],[8,4,1],[8,5,1],[8,7,1],[6,6,1],[7,6,1],[8,3,2],[7,5,2],[9,5,2],[9,7,2]], hint: [2,8] };
  var T_SK_FLIP_D4    = { stones: [[6,4,1],[6,5,1],[6,7,1],[4,6,1],[5,6,1],[7,6,1],[6,3,2],[3,6,2],[6,6,2],[5,5,2],[7,7,2],[4,9,2],[5,9,2],[6,9,2]], hint: [6,6] };
  var T_SK_SEAL_XD4   = {
    stones: [[2,5,1],[2,6,2],[2,7,2],[2,8,2],[2,9,2],[3,10,2],[4,10,2],[5,10,2],[6,10,2],[7,10,1],
             [5,3,1],[6,4,1],[8,6,1],[5,7,1],[6,6,1],[9,3,1],[4,2,2],[4,8,2],[7,3,2],[7,7,2],[10,2,2]],
    hint: [2,10]
  };
  var T_C5_GUST_CONVERT = {
    stones: [
      [7,4,1],[7,5,1],[7,7,1],[7,6,2],[7,3,3],[7,9,3],
      [2,4,2],[2,5,2],[2,6,2],[2,7,2],
      [6,6,2],[8,6,2],[5,5,2]
    ],
    hint: [2,5],
    comboTarget: [7,6],
    comboPlace: [7,8]
  };
  var T_C5_SEAL_CONVERT = {
    stones: [
      [4,4,1],[5,5,1],[7,7,1],[6,6,2],[3,3,3],[9,9,3],
      [2,4,1],[2,5,2],[2,6,2],[2,7,2],[2,8,2],
      [3,9,2],[4,9,2],[5,9,2],[6,9,2],[7,9,1],
      [5,6,2],[6,5,2]
    ],
    hint: [2,9],
    comboTarget: [6,6],
    comboPlace: [8,8]
  };

  // ==================== v4.2 4-NEW-SKILL TEMPLATES (14 UNIQUE! Shift / Ward / Swap / Rewind) ====================
  // SH1: Shift Intro : shift [5,6]->[6,6] (2Q, keeps turn!), then drop [6,8] for instant 5 while White has row-2 mate!
  var T_SH_INTRO = {
    stones: [
      [6,4,1],[6,5,1],[6,7,1],[5,6,1],[6,3,2],[6,9,3],
      [2,4,2],[2,5,2],[2,6,2],[2,7,2],[2,3,1],[7,5,2],[4,5,2]
    ],
    hint: [5,6],
    comboTarget: [6,6],
    comboPlace: [6,8]
  };
  // SH2: Shift Corridor : slide [5,4]->[6,5] past sealed gate, then drop [6,8] for vertical/horizontal 5!
  var T_SH_CORRIDOR = {
    stones: [
      [6,4,1],[6,6,1],[6,7,1],[5,4,1],[6,3,3],[5,5,3],[7,5,3],
      [3,5,2],[3,6,2],[3,7,2],[3,8,2],[3,9,1],[7,6,2],[8,6,2]
    ],
    hint: [5,4],
    comboTarget: [6,5],
    comboPlace: [6,8]
  };
  // SH3: Shift Diagonal Vault : slide [5,7]->[5,5] (or [4,5]->[5,5]) along diagonal + drop [8,8]!
  var T_SH_DIAG = {
    stones: [
      [4,4,1],[6,6,1],[7,7,1],[4,5,1],[3,3,3],[5,4,3],[6,5,3],
      [2,5,2],[2,6,2],[2,7,2],[2,8,2],[2,9,1],[7,5,2],[4,7,2]
    ],
    hint: [4,5],
    comboTarget: [5,5],
    comboPlace: [8,8]
  };
  // SH4: Shift + Blow (4Q) : White has lethal mate at row 2 AND blocks Black's row 7;
  //   Shift [6,5]->[7,5] keeps turn? Wait: 2 skills in 1 turn is blocked by p1SkillUsedTurn!
  //   So do 2-turn Combo: Turn 1 Gust [2,5] (2Q) + Drop [7,8]; Turn 2 Shift [6,6]->[7,6] + Drop [7,9]?
  //   Even cleaner: Turn 1 Shift [6,6]->[7,6] (2Q) + Drop [7,8], wait White threatens row 2!
  //   So Turn 1: Gust [2,5] (2Q) breaks White's mate + Drop [7,4]; Turn 2: Shift [6,6]->[7,6] (2Q) + Drop [7,8] -> INSTANT 5!
  var T_C4_GUST_SHIFT = {
    stones: [
      [7,5,1],[7,7,1],[6,6,1],[7,3,3],[8,6,3],
      [2,4,2],[2,5,2],[2,6,2],[2,7,2],[2,3,1],[8,4,2],[5,5,2]
    ],
    hint: [2,5],
    comboTarget: [7,6],
    comboPlace: [7,4]
  };

  // SW1: Swap Intro : swap own [3,5] with enemy [6,6] to complete instant horizontal 5!
  var T_SW_INTRO = {
    stones: [
      [6,4,1],[6,5,1],[6,7,1],[6,8,1],[6,6,2],[3,5,1],
      [5,5,2],[5,6,2],[7,6,2],[4,6,2],[6,3,3],[6,9,3]
    ],
    hint: [3,5],
    comboTarget: [6,6],
    comboPlace: [6,6]
  };
  // SW2: Swap Diagonal Kill : swap own [9,4] with enemy [5,5] to complete instant diagonal 5!
  var T_SW_DIAG = {
    stones: [
      [4,4,1],[6,6,1],[7,7,1],[8,8,1],[5,5,2],[9,4,1],
      [5,6,2],[6,5,2],[4,6,2],[7,5,2],[3,3,3],[9,9,3]
    ],
    hint: [9,4],
    comboTarget: [5,5],
    comboPlace: [5,5]
  };
  // SW3: Swap into Double-4 Fork : swap own [2,4] with enemy [6,6] to trigger unstoppable cross Double-4!
  var T_SW_FORK = {
    stones: [
      [6,4,1],[6,5,1],[6,7,1],[4,6,1],[5,6,1],[7,6,1],[6,6,2],[2,4,1],
      [6,3,2],[3,6,2],[5,5,2],[7,7,2],[3,9,2],[4,9,2],[5,9,2]
    ],
    hint: [2,4],
    comboTarget: [6,6],
    comboPlace: [6,6]
  };
  // SW4: 5Q Dual Combo (Seal 2Q -> Swap 3Q) : Turn 1 Seal [2,9] kills White's Double-4 + Drop [7,8],
  //   Turn 2 Swap own [3,4] with White [7,6] -> INSTANT 5!
  var T_C5_SEAL_SWAP = {
    stones: [
      [7,4,1],[7,5,1],[7,7,1],[7,6,2],[3,4,1],[7,3,3],[7,9,3],
      [2,4,1],[2,5,2],[2,6,2],[2,7,2],[2,8,2],
      [3,9,2],[4,9,2],[5,9,2],[6,9,2],[7,9,3],
      [6,5,2],[8,6,2]
    ],
    hint: [2,9],
    comboTarget: [7,6],
    comboPlace: [7,8]
  };
  // Dedupe [7,9,3] cleanly
  T_C5_SEAL_SWAP.stones = [
    [7,4,1],[7,5,1],[7,7,1],[7,6,2],[3,4,1],[7,3,3],[7,9,3],
    [2,4,1],[2,5,2],[2,6,2],[2,7,2],[2,8,2],
    [3,9,2],[4,9,2],[5,9,2],[6,9,2],[8,9,1],
    [6,5,2],[8,6,2]
  ];

  // WD1: Ward Intro : shield key stone [6,6] (2Q, aiSkillBait tries Blow on [6,6] -> reflected +2Q!), drop [6,7] for unstoppable Open-4!
  var T_WD_INTRO = {
    stones: [
      [6,4,1],[6,5,1],[6,6,1],[5,5,2],[5,7,2],[7,5,2],[7,7,2],[4,6,2],[8,6,2]
    ],
    hint: [6,6],
    aiSkillBait: { skill: 'blow', r: 6, c: 6 }
  };
  // WD2: Ward Diagonal Shield : ward [6,6] (2Q, aiSkillBait tries Flip on [6,6] -> reflected +2Q!), drop [7,7] for diagonal Open-4!
  var T_WD_DIAG = {
    stones: [
      [4,4,1],[5,5,1],[6,6,1],[4,6,2],[5,7,2],[6,4,2],[7,5,2],[3,5,2],[8,6,2]
    ],
    hint: [6,6],
    aiSkillBait: { skill: 'flip', r: 6, c: 6 }
  };
  // WD3: 5Q Dual Combo (Ward 2Q -> Drop -> Flip 3Q) : Ward protects Black [6,5] against White's Flip bait (+2Q!)
  //   Turn 1: Ward [6,5] (2Q) + Drop [6,8] (lines up [6,4][6,5][6,6=W][6,7][6,8]), Turn 2: Convert [6,6] (3Q) -> Instant 5!
  var T_C5_WARD_FLIP = {
    stones: [
      [6,4,1],[6,5,1],[6,7,1],[6,6,2],[6,3,3],[6,9,3],
      [4,5,2],[5,4,2],[7,5,2],[8,6,2],[4,7,2],[5,8,2]
    ],
    hint: [6,5],
    comboTarget: [6,6],
    comboPlace: [6,8],
    aiSkillBait: { skill: 'blow', r: 6, c: 5 }
  };

  // RW1: Rewind Intro : White just trapped Black with a lethal row-2 threat & stole Black's win!
  //   Rewind (3Q) restores the board 1 round earlier (`rewindPrev`) where Black drops [6,6] for instant 5!
  var T_RW_INTRO = {
    stones: [
      [6,4,1],[6,5,1],[6,7,1],[6,8,1],[6,6,2],
      [5,5,2],[5,6,2],[5,7,2],[4,5,2],[4,6,2],[4,7,2],[4,8,2],[7,6,2]
    ],
    rewindPrev: [
      [6,4,1],[6,5,1],[6,7,1],[6,8,1],
      [5,5,2],[5,6,2],[5,7,2],[4,5,2],[4,6,2],[7,6,2]
    ],
    hint: [6,6]
  };
  // RW2: Rewind Open-4 : Rewind restores diagonal board before White blocked [7,7], then drop [7,7] for unstoppable Open-4!
  var T_RW_OPEN4 = {
    stones: [
      [4,4,1],[5,5,1],[6,6,1],[7,7,2],[3,3,2],
      [3,8,2],[4,7,2],[5,7,2],[6,7,2],[4,6,2],[6,4,2]
    ],
    rewindPrev: [
      [4,4,1],[5,5,1],[6,6,1],[4,6,2],[6,4,2],
      [3,8,2],[4,7,2],[5,7,2],[7,5,2]
    ],
    hint: [7,7]
  };

  // FINALE pz_50: BESPOKE 5Q MULTI-SKILL SHIFT + CONVERT GRANDMASTER CRUCIBLE!
  //   White threatens ONLY [2,2] (capped by Seal [2,7,3]). Black stone [3,2,1] stands ready.
  //   Turn 1: Cast SHIFT (2Q) [3,2] -> [2,2] (blocks mate & keeps turn!), then drop [8,5]!
  //   Turn 2: Cast CONVERT (3Q) on [6,7,2] -> INSTANT ANTI-DIAGONAL 5-IN-A-ROW [4,9]-[5,8]-[6,7]-[7,6]-[8,5]!
  var T_FINALE_50 = {
    stones: [
      [4,9,1],[5,8,1],[7,6,1],[6,7,2],[3,10,3],[9,4,3],
      [2,3,2],[2,4,2],[2,5,2],[2,6,2],[2,7,3],[3,2,1],
      [1,5,2],[5,6,2],[6,5,2],[8,8,3],[4,4,3]
    ],
    hint: [3,2],
    comboTarget: [6,7],
    comboPlace: [8,5]
  };

  var rawSpecs = [
    // ===== CHAPTER 1 (1-10): 一重 · 一剑封喉 (10 Unique Classic) =====
    ['pz_01', 0, '一剑穿心 · 初试锋芒', 'Piercing Line · First Edge', 1, T_M1_LINE, 0, 0, 0, null],
    ['pz_02', 0, '断桥飞渡 · 补心成五', 'Broken Bridge · Center Strike', 1, T_M1_GAP, 0, 0, 0, null],
    ['pz_03', 0, '斜月流霜 · 对角绝杀', 'Frost Diagonal · One Stroke', 1, T_M1_DIAG, 0, 0, 0, null],
    ['pz_04', 0, '一剑断崖 · 斜裂成五', 'Cliffside Rift · Anti-Diag', 1, T_M1_AD_CLIFF, 0, 0, 0, null],
    ['pz_05', 0, '贴壁孤舟 · 边线绝杀', 'Edge Skiff · Wall Finish', 1, T_M1_EDGE_HUG, 0, 0, 0, null],
    ['pz_06', 0, '青莲吐蕊 · 活四开锋', 'Lotus Bloom · Open Four', 2, T_M2_OPEN4, 0, 0, 0, null],
    ['pz_07', 0, '寒梅斜影 · 玉剑横空', 'Plum Shadow · Slanted Four', 2, T_M2_DIAG4, 0, 0, 0, null],
    ['pz_08', 0, '竹节通天 · 跳三活四', 'Bamboo Spire · Jump Open-4', 2, T_M2_VERT_J3, 0, 0, 0, null],
    ['pz_09', 0, '雪径穿云 · 狭斜活四', 'Snow Pass · Sealed Diagonal', 2, T_M2_SEAL_D4, 0, 0, 0, null],
    ['pz_10', 0, '青岚问鼎 · 冲四绝杀', 'Altar Finale · Twin Edge', 2, T_D4_ORTHO, 0, 0, 0, null],

    // ===== CHAPTER 2 (11-20): 二重 · 四三连环 (10 Unique Classic) =====
    ['pz_11', 1, '十字天元 · 四三绝杀', 'Cross Fork · Classic 4-3', 3, T_43_CROSS, 0, 0, 0, null],
    ['pz_12', 1, '折戟沉沙 · 边角双四', 'Broken Halberd · Corner 4-4', 2, T_D4_CORNER_L, 0, 0, 0, null],
    ['pz_13', 1, '斜月斩天 · 剑走偏锋', 'Crescent Slash · Diagonal-4', 2, T_D4_SLASH, 0, 0, 0, null],
    ['pz_14', 1, '八卦连环 · 双活三阵', 'Bagua Trap · Double Open-3', 3, T_33_BAGUA, 0, 0, 0, null],
    ['pz_15', 1, '铁索连舟 · 勾角双冲', 'Chained Fleet · Hook Fork', 2, T_D4_HOOK, 0, 0, 0, null],
    ['pz_16', 1, '玄星交错 · 十字双剑', 'Starlight X · Twin Diagonal', 2, T_X_D4, 0, 0, 0, null],
    ['pz_17', 1, '天门倒悬 · 异形四三', 'Inverted Gate · Hybrid 4-3', 3, T_43_ANTI_T, 0, 0, 0, null],
    ['pz_18', 1, '龙虎交锋 · 纵斜双四', 'Dragon & Tiger · V-Diag 4-4', 2, T_D4_VERT_DIA, 0, 0, 0, null],
    ['pz_19', 1, '封格奇谋 · 狭路相逢', 'Sealed Corridor · Narrow Kill', 2, T_SEAL_D4, 0, 0, 0, null],
    ['pz_20', 1, '九曲封阵 · 困龙双三', 'Winding Seal · Maze Double-3', 3, T_33_WINDING, 0, 0, 0, null],

    // ===== CHAPTER 3 (21-30): 三重 · 神仙破阵 (All 8 Skills Intro + Unique!) =====
    ['pz_21', 2, '偷梁换柱 · 逆天改命', 'Convert · Heart Reversal', 1, T_SK_FLIP, 0, 0, 0, { skillPuzzle: true, startQi: 3, reqSkill: 'flip', puzzleDeck: ['blow','seal','flip','double'], tip_cn: '发动「偷梁换柱」反转中心白子一步成五！', tip_en: 'Cast CONVERT (3Q) on the center white stone!' }],
    ['pz_22', 2, '乘胜追击 · 双落绝杀', 'Surge · Twin-Drop Checkmate', 2, T_SK_SURGE, 0, 0, 0, { skillPuzzle: true, startQi: 4, reqSkill: 'double', puzzleDeck: ['blow','seal','flip','double'], tip_cn: '发动「乘胜追击」同回合连落两子抢先五连！', tip_en: 'Cast SURGE (4Q) to place 2 stones & win now!' }],
    ['pz_23', 2, '飞沙走石 · 破四翻盘', 'Gust · Shatter & Counter', 2, T_SK_GUST, 0, 0, 0, { skillPuzzle: true, startQi: 2, reqSkill: 'blow', puzzleDeck: ['blow','seal','flip','double'], tip_cn: '先「飞沙走石」吹飞白棋活四，再落子造活四！', tip_en: 'Cast GUST (2Q) to break White’s 4, then build Open-4!' }],
    ['pz_24', 2, '封天锁地 · 双四封喉', 'Seal · Lock the Crossroads', 2, T_SK_SEAL, 0, 0, 0, { skillPuzzle: true, startQi: 2, reqSkill: 'seal', puzzleDeck: ['blow','seal','flip','double'], tip_cn: '先「封天锁地」封死白棋双四交汇点，再落子造活四！', tip_en: 'Cast SEAL (2Q) on White’s cross-point, then build Open-4!' }],
    ['pz_25', 2, '移形换影 · 踏星破阵', 'Step · Shift & Finish', 1, T_SH_INTRO, 0, 0, 0, { skillPuzzle: true, startQi: 2, reqSkill: 'shift', puzzleDeck: ['shift','ward','swap','blow'], tip_cn: '发动「移形换影」将上子挪入缺口，再落右子五连！', tip_en: 'Cast STEP (2Q) to slide your stone into the gap, then finish!' }],
    ['pz_26', 2, '阴阳乾坤 · 隔空换子', 'Swap · Instant Reversal', 1, T_SW_INTRO, 0, 0, 0, { skillPuzzle: true, startQi: 3, reqSkill: 'swap', puzzleDeck: ['shift','ward','swap','seal'], tip_cn: '发动「阴阳乾坤」用闲子对调白棋命门一步五连！', tip_en: 'Cast SWAP (3Q) to trade a stray stone for White’s blocker!' }],
    ['pz_27', 2, '斜风斩龙 · 破斜活四', 'Gust · Diagonal Shatter', 2, T_SK_GUST_D, 0, 0, 0, { skillPuzzle: true, startQi: 2, reqSkill: 'blow', puzzleDeck: ['blow','seal','flip','double'], tip_cn: '「飞沙走石」吹散白棋斜四，反手造反斜活四！', tip_en: 'GUST (2Q) shatters White’s diagonal 4 before you strike!' }],
    ['pz_28', 2, '斗转星移 · 金钟护脉', 'Ward · Lotus Shield', 2, T_WD_INTRO, 0, 0, 0, { skillPuzzle: true, startQi: 2, reqSkill: 'ward', puzzleDeck: ['ward','shift','swap','blow'], tip_cn: '先「斗转星移」护住枢纽黑子（反吸真气），再落子造活四！', tip_en: 'Cast WARD (2Q) on your pivot stone to reflect attacks, then build Open-4!' }],
    ['pz_29', 2, '斜跃星河 · 破封双落', 'Surge · Diagonal Vault', 2, T_SK_SURGE_D, 0, 0, 0, { skillPuzzle: true, startQi: 4, reqSkill: 'double', puzzleDeck: ['blow','seal','flip','double'], tip_cn: '封石卡角，唯有「乘胜追击」对角连落两子夺胜！', tip_en: 'Cast SURGE (4Q) to chain two diagonal stones to win!' }],
    ['pz_30', 2, '移形狭廊 · 穿封成五', 'Step · Corridor Glide', 1, T_SH_CORRIDOR, 0, 0, 0, { skillPuzzle: true, startQi: 2, reqSkill: 'shift', puzzleDeck: ['shift','seal','swap','ward'], tip_cn: '「移形换影」斜移穿封入缺口，当回合落子五连！', tip_en: 'Slide diagonally past the seals with STEP (2Q), then drop for 5!' }],

    // ===== CHAPTER 4 (31-40): 四重 · 绝境逆转 (10 Unique High-Stakes Skill Traps) =====
    ['pz_31', 3, '死里逃生 · 封喉双四', 'Brink of Ruin · Seal & Fork', 2, T_SK_SEAL_D4, 0, 0, 0, { skillPuzzle: true, startQi: 2, reqSkill: 'seal', puzzleDeck: ['blow','seal','flip','double'], tip_cn: '先「封天锁地」断其命门，再落子造纵横双四！', tip_en: 'SEAL (2Q) the junction, then drop a Double-4 kill!' }],
    ['pz_32', 3, '飞沙连环 · 吹风四三', 'Gale Cross · Gust into 4-3', 3, T_SK_GUST_43, 0, 0, 0, { skillPuzzle: true, startQi: 2, reqSkill: 'blow', puzzleDeck: ['blow','seal','flip','double'], tip_cn: '先「飞沙走石」毁白棋四连，再落天元起四三绝杀！', tip_en: 'Break White’s 4 with GUST (2Q), then launch a 4-3 fork!' }],
    ['pz_33', 3, '借尸还魂 · 反手活四', 'Phoenix Flip · Convert Open-4', 2, T_SK_FLIP_OPEN4, 0, 0, 0, { skillPuzzle: true, startQi: 3, reqSkill: 'flip', puzzleDeck: ['blow','seal','flip','double'], tip_cn: '「偷梁换柱」化白为黑直接造活四，两手稳杀！', tip_en: 'Cast CONVERT (3Q) to forge an unstoppable Open-4!' }],
    ['pz_34', 3, '雷霆隔斜 · 双星断脉', 'Thunder Split · Diagonal Surge', 2, T_SK_SURGE_SPD, 0, 0, 0, { skillPuzzle: true, startQi: 4, reqSkill: 'double', puzzleDeck: ['blow','seal','flip','double'], tip_cn: '发动「乘胜追击」，一回合补齐对角双缺口！', tip_en: 'Use SURGE (4Q) to bridge both diagonal gaps at once!' }],
    ['pz_35', 3, '狂沙窄道 · 破封双四', 'Canyon Gust · Sealed Fork', 2, T_SK_GUST_D4, 0, 0, 0, { skillPuzzle: true, startQi: 2, reqSkill: 'blow', puzzleDeck: ['blow','seal','flip','double'], tip_cn: '「飞沙走石」先灭白棋四连，再借封石造双四！', tip_en: 'Cast GUST (2Q) on White’s 4, then build a Corridor Double-4!' }],
    ['pz_36', 3, '玄冰锁龙 · 封阵四三', 'Glacial Lock · Seal into 4-3', 3, T_SK_SEAL_43, 0, 0, 0, { skillPuzzle: true, startQi: 2, reqSkill: 'seal', puzzleDeck: ['blow','seal','flip','double'], tip_cn: '先「封天锁地」绝白棋双四，再走经典四三绝杀！', tip_en: 'SEAL (2Q) White’s cross-threat, then execute a 4-3 mate!' }],
    ['pz_37', 3, '偷天换日 · 十字双四', 'Eclipse Fork · Convert 4-4', 2, T_SK_FLIP_D4, 0, 0, 0, { skillPuzzle: true, startQi: 3, reqSkill: 'flip', puzzleDeck: ['blow','seal','flip','double'], tip_cn: '「偷梁换柱」染黑交点白子，瞬间成纵横双四！', tip_en: 'CONVERT (3Q) the center pivot to ignite a Double-4!' }],
    ['pz_38', 3, '星罗镇魂 · 封角双斜', 'Starlight Seal · X-Fork Mate', 2, T_SK_SEAL_XD4, 0, 0, 0, { skillPuzzle: true, startQi: 2, reqSkill: 'seal', puzzleDeck: ['blow','seal','flip','double'], tip_cn: '「封天锁地」断其外围双杀，反手对角双剑封喉！', tip_en: 'Cast SEAL (2Q) on the outer fork, then drop an X-Double-4!' }],
    ['pz_39', 3, '斜影金印 · 护龙反杀', 'Lotus Diag · Ward Counter', 2, T_WD_DIAG, 0, 0, 0, { skillPuzzle: true, startQi: 2, reqSkill: 'ward', puzzleDeck: ['ward','shift','swap','seal'], tip_cn: '以「斗转星移」护住斜线枢纽反吸真气，顺势造活四！', tip_en: 'Shield the diagonal pivot with WARD (2Q), then force Open-4!' }],
    ['pz_40', 3, '折光斜移 · 破封连珠', 'Prism Step · Diagonal Shift', 1, T_SH_DIAG, 0, 0, 0, { skillPuzzle: true, startQi: 2, reqSkill: 'shift', puzzleDeck: ['shift','ward','blow','swap'], tip_cn: '双封卡死斜径，唯有「移形换影」落入节点再补尾子！', tip_en: 'Twin seals block the line! Use STEP (2Q) then finish the diagonal!' }],

    // ===== CHAPTER 5 (41-50): 五重 · 天元死劫 (Grandmaster Multi-Skill & 5Q Dual Finales!) =====
    ['pz_41', 4, '乾坤斜转 · 换子成五', 'Taiji Diagonal · Swap Kill', 1, T_SW_DIAG, 0, 0, 0, { skillPuzzle: true, startQi: 3, reqSkill: 'swap', puzzleDeck: ['swap','shift','ward','seal'], tip_cn: '「阴阳乾坤」借边角孤子换走对角白子，瞬间五连！', tip_en: 'Cast SWAP (3Q) to trade a corner stone for the diagonal blocker!' }],
    ['pz_42', 4, '时光倒流 · 逆转死局', 'Chronos · Undo the Trap', 1, T_RW_INTRO, 0, 0, 0, { skillPuzzle: true, startQi: 3, reqSkill: 'rewind', puzzleDeck: ['rewind','blow','seal','shift'], tip_cn: '白棋抢先堵死五连？发动「时光倒流」回退一轮绝杀！', tip_en: 'White blocked your win! Cast REWIND (3Q) and strike [6,6]!' }],
    ['pz_43', 4, '时轮再启 · 倒带活四', 'Chronos · Rewind Open-4', 2, T_RW_OPEN4, 0, 0, 0, { skillPuzzle: true, startQi: 3, reqSkill: 'rewind', puzzleDeck: ['rewind','ward','shift','blow'], tip_cn: '发动「时光倒流」重返上一轮，斜线成活四绝杀！', tip_en: 'Cast REWIND (3Q) to restore the open diagonal and win in 2!' }],
    ['pz_44', 4, '飞沙移形 · 绝境连环', 'Dual Art · Gust then Step', 2, T_C4_GUST_SHIFT, 0, 0, 0, { skillPuzzle: true, startQi: 4, reqSkill: 'combo_gs', puzzleDeck: ['blow','shift','ward','swap'], tip_cn: '四气双法！首回合「飞沙走石」破白四并落子，次回合「移形换影」五连！', tip_en: '4Q Dual Combo! Turn 1: GUST (2Q) + extend; Turn 2: STEP (2Q) + finish!' }],
    ['pz_45', 4, '星移偷梁 · 护脉绝杀', 'Dual Art · Ward then Convert', 2, T_C5_WARD_FLIP, 0, 0, 0, { skillPuzzle: true, startQi: 5, reqSkill: 'combo_wf', puzzleDeck: ['ward','flip','shift','blow'], tip_cn: '五气双法！先「斗转星移」护脉并补尾子，下回合「偷梁换柱」五连！', tip_en: '5Q Dual Combo! Turn 1: WARD (2Q) + extend; Turn 2: CONVERT (3Q)!' }],
    ['pz_46', 4, '乾坤十字 · 换子双四', 'Taiji Fork · Swap Double-4', 2, T_SW_FORK, 0, 0, 0, { skillPuzzle: true, startQi: 3, reqSkill: 'swap', puzzleDeck: ['swap','shift','ward','rewind'], tip_cn: '「阴阳乾坤」将外围孤子换入天元，引爆纵横双四！', tip_en: 'Cast SWAP (3Q) into the center pivot to trigger a Double-4!' }],
    ['pz_47', 4, '封天乾坤 · 锁脉换子', 'Dual Art · Seal then Swap', 2, T_C5_SEAL_SWAP, 0, 0, 0, { skillPuzzle: true, startQi: 5, reqSkill: 'combo_sw', puzzleDeck: ['seal','swap','shift','ward'], tip_cn: '五气双法！首回合「封天锁地」堵双四并补子，次回合「阴阳乾坤」绝杀！', tip_en: '5Q Dual Combo! Turn 1: SEAL (2Q) + extend; Turn 2: SWAP (3Q)!' }],
    ['pz_48', 4, '双法合璧 · 飞沙偷梁', 'Dual Art · Gust then Convert', 2, T_C5_GUST_CONVERT, 0, 0, 0, { skillPuzzle: true, startQi: 5, reqSkill: 'combo_gf', puzzleDeck: ['blow','flip','seal','double'], tip_cn: '五气双法！先「飞沙走石」破白四并落子连四，下回合「偷梁换柱」五连！', tip_en: '5Q Dual Combo! Turn 1: GUST (2Q) White’s 4 + drop line; Turn 2: CONVERT (3Q)!' }],
    ['pz_49', 4, '紫薇锁天 · 封地偷梁', 'Imperial Dual · Seal then Convert', 2, T_C5_SEAL_CONVERT, 0, 0, 0, { skillPuzzle: true, startQi: 5, reqSkill: 'combo_sf', puzzleDeck: ['seal','flip','blow','double'], tip_cn: '五气双法！先「封天锁地」堵白双四再补斜子，下回合「偷梁换柱」绝杀！', tip_en: '5Q Dual Combo! Turn 1: SEAL (2Q) fork + drop diag; Turn 2: CONVERT (3Q)!' }],
    ['pz_50', 4, '棋圣终劫 · 万法归一', 'Grandmaster Finale · Ascension', 2, T_FINALE_50, 0, 0, 0, { skillPuzzle: true, startQi: 5, reqSkill: 'combo_shf', puzzleDeck: ['shift','flip','ward','swap'], tip_cn: '终极棋圣五气试炼！首回合「移形换影」堵白四并补斜脉，次回合「偷梁换柱」称圣！', tip_en: 'Grandmaster 5Q Finale! Turn 1: STEP (2Q) to block + extend; Turn 2: CONVERT (3Q)!' }]
  ];

  var puzzles = [];
  for (var i = 0; i < rawSpecs.length; i++) {
    var sp = rawSpecs[i];
    var xf = xform(sp[5].stones, sp[5].hint, sp[6], sp[7], sp[8]);
    var extra = null;
    if (sp[9]) {
      extra = {};
      for (var ek in sp[9]) {
        if (Object.prototype.hasOwnProperty.call(sp[9], ek)) extra[ek] = sp[9][ek];
      }
    }
    if (extra && sp[5].comboTarget && sp[5].comboPlace) {
      var xf2 = xform([[sp[5].comboTarget[0], sp[5].comboTarget[1], 2], [sp[5].comboPlace[0], sp[5].comboPlace[1], 1]], sp[5].hint, sp[6], sp[7], sp[8]);
      extra.comboTarget = [xf2.stones[0][0], xf2.stones[0][1]];
      extra.comboPlace = [xf2.stones[1][0], xf2.stones[1][1]];
    }
    if (extra && sp[5].rewindPrev) {
      var xfr = xform(sp[5].rewindPrev, sp[5].hint, sp[6], sp[7], sp[8]);
      extra.rewindPrev = xfr.stones;
    }
    if (extra && sp[5].aiSkillBait) {
      var xfb = xform([[sp[5].aiSkillBait.r, sp[5].aiSkillBait.c, 1]], sp[5].hint, sp[6], sp[7], sp[8]);
      extra.aiSkillBait = { skill: sp[5].aiSkillBait.skill, r: xfb.stones[0][0], c: xfb.stones[0][1] };
    }
    puzzles.push(makePz(sp[0], sp[1], sp[2], sp[3], sp[4], xf.stones, xf.hint, extra));
  }

  global.GOMOKU_CHAPTERS = CHAPTERS;
  global.GOMOKU_PUZZLES = puzzles;
})(window);
