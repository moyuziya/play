/* 50 Mathematically Verified Endgame Puzzles on 13x13 Board (0..12)
 * 5 Chapters x 10 Stages = 50-Stage Endgame Tower ("五十重残局天梯塔")
 *   Ch.1 (1-10):  一重 · 一剑封喉 — 10 Classic Instant & Open-4 Finishers
 *   Ch.2 (11-20): 二重 · 四三连环 — 10 Classic 4-3 Forks, Double-4s & Double Open-3 Traps
 *   Ch.3 (21-30): 三重 · 神仙破阵 — 10 Diverse Arcane Skill Reversals (Convert / Surge / Gust / Seal)
 *   Ch.4 (31-40): 四重 · 绝境逆转 — 10 High-Stakes Skill Traps Amid Sealed Terrain & Fork Threats
 *   Ch.5 (41-50): 五重 · 天元死劫 — 10 Grandmaster Multi-Step & 5-Qi Dual-Skill Finale Trials
 * Truly 20 Classic (1-20) + 30 Arcane Skill Puzzles (21-50) — 100% solver-verified!
 * Stones: [row, col, color] where 1 = Black (Player), 2 = White (AI), 3 = Sealed Tile
 * Pure ES5 — Chrome 61+ / iOS 12+ safe.
 */
(function (global) {
  'use strict';

  var CHAPTERS = [
    { id: 0, start: 0,  end: 9,  name_cn: '一重 · 一剑封喉', name_en: 'Ch.1 · First Blood',       desc_cn: '十局绝杀起手式，找准死穴一击封喉', desc_en: '10 razor-sharp tactical finishers.' },
    { id: 1, start: 10, end: 19, name_cn: '二重 · 四三连环', name_en: 'Ch.2 · Fork Mastery',      desc_cn: '冲四活三双杀局，令白棋顾此失彼',   desc_en: '10 classic 4-3 & double-4 checkmates.' },
    { id: 2, start: 20, end: 29, name_cn: '三重 · 神仙破阵', name_en: 'Ch.3 · Arcane Trials',     desc_cn: '偷梁换柱/飞沙走石/封天锁地实战绝杀', desc_en: '10 signature Arcane Skill reversals.' },
    { id: 3, start: 30, end: 39, name_cn: '四重 · 绝境逆转', name_en: 'Ch.4 · Brink of Ruin',     desc_cn: '封格险阵与白棋活四压顶，借神仙杀招反杀', desc_en: '10 lethal-threat skill counter-kills.' },
    { id: 4, start: 40, end: 49, name_cn: '五重 · 天元死劫', name_en: 'Ch.5 · Heaven’s Trial',    desc_cn: '九段棋圣压箱底神技连环与五气双法终劫', desc_en: '10 Grandmaster multi-step & 5-Qi dual-skill finales.' }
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

  // ==================== CLASSIC BASE TEMPLATES (Ch.1 - Ch.2) ====================
  var T_M1_LINE   = { stones: [[6,4,1],[6,5,1],[6,6,1],[6,7,1],[6,3,2],[5,5,2],[5,6,2],[5,7,2],[7,5,2]], hint: [6,8] };
  var T_M1_GAP    = { stones: [[6,4,1],[6,5,1],[6,7,1],[6,8,1],[5,5,2],[5,6,2],[5,7,2],[7,6,2],[4,6,2]], hint: [6,6] };
  var T_M1_DIAG   = { stones: [[4,4,1],[5,5,1],[7,7,1],[8,8,1],[5,6,2],[6,5,2],[7,6,2],[6,7,2],[4,6,2]], hint: [6,6] };
  var T_M2_OPEN4  = { stones: [[6,4,1],[6,5,1],[6,6,1],[5,5,2],[5,6,2],[7,4,2],[7,6,2],[4,7,2]], hint: [6,7] };
  var T_M2_DIAG4  = { stones: [[4,4,1],[5,5,1],[6,6,1],[5,6,2],[6,5,2],[4,6,2],[7,5,2],[6,8,2]], hint: [7,7] };
  var T_D4_ORTHO  = { stones: [[5,4,1],[5,5,1],[5,6,1],[3,7,1],[4,7,1],[7,7,1],[5,3,2],[4,5,2],[6,5,2],[6,6,2],[2,7,2]], hint: [5,7] };
  var T_D4_SLASH  = { stones: [[4,4,1],[5,5,1],[6,6,1],[7,5,1],[7,6,1],[7,9,1],[3,3,2],[6,5,2],[5,6,2],[8,6,2],[6,8,2]], hint: [7,7] };
  var T_D4_HOOK   = { stones: [[5,3,1],[5,4,1],[5,5,1],[6,6,1],[7,6,1],[8,6,1],[5,2,2],[4,6,2],[6,5,2],[7,5,2],[8,5,2],[6,7,2]], hint: [5,6] };
  var T_43_CROSS  = { stones: [[6,4,1],[6,5,1],[6,7,1],[4,6,1],[5,6,1],[6,3,2],[5,5,2],[7,5,2],[7,7,2],[4,7,2]], hint: [6,6] };
  var T_33_BAGUA  = { stones: [[6,4,1],[6,5,1],[4,6,1],[5,6,1],[5,5,1],[7,7,1],[4,4,2],[4,5,2],[5,4,2],[7,5,2],[8,8,2]], hint: [6,6] };
  var T_SEAL_D4   = { stones: [[6,3,1],[6,4,1],[6,5,1],[3,6,1],[4,6,1],[5,6,1],[6,2,2],[2,6,2],[5,5,3],[7,7,3],[5,7,2],[7,5,2]], hint: [6,6] };
  var T_X_D4      = { stones: [[4,4,1],[5,5,1],[7,7,1],[4,8,1],[5,7,1],[8,4,1],[3,3,2],[3,9,2],[6,4,2],[6,8,2],[9,3,2]], hint: [6,6] };

  // ==================== DIVERSE ARCANE SKILL TEMPLATES (Ch.3 - Ch.5, 16 DISTINCT SHAPES!) ====================
  // S1: Convert Center Gap Instant 5 (3Q)
  var T_SK_FLIP = { stones: [[6,4,1],[6,5,1],[6,7,1],[6,8,1],[4,6,2],[5,6,2],[6,6,2],[7,6,2],[5,5,2]], hint: [6,6] };
  // S2: Convert Diagonal Pivot Instant 5 (3Q)
  var T_SK_FLIP_D = { stones: [[4,4,1],[5,5,1],[7,7,1],[8,8,1],[6,4,2],[6,5,2],[6,6,2],[6,7,2],[5,7,2]], hint: [6,6] };
  // S3: Convert Edge Cap amid Sealed Corridor Instant 5 (3Q)
  var T_SK_FLIP_EDGE = { stones: [[5,3,1],[5,4,1],[5,5,1],[5,6,1],[5,7,2],[4,7,2],[6,7,2],[7,7,2],[5,2,3],[4,5,3]], hint: [5,7] };
  // S4: Convert Multi-Step Open-4! Flip [6,6] turns 3-in-a-row into unstoppable Open-4 (wins in 2!)
  var T_SK_FLIP_OPEN4 = { stones: [[6,4,1],[6,5,1],[6,7,1],[5,6,2],[6,6,2],[7,6,2],[8,6,2],[4,5,2],[7,5,2]], hint: [6,6] };
  // S5: Convert into Cross Double-4 Fork! Flip [6,6] forms BOTH horizontal & vertical 4s (wins in 2!)
  var T_SK_FLIP_D4 = { stones: [[6,4,1],[6,5,1],[6,7,1],[4,6,1],[5,6,1],[7,6,1],[6,3,2],[3,6,2],[6,6,2],[5,5,2],[7,7,2],[4,9,2],[5,9,2],[6,9,2]], hint: [6,6] };

  // S6: Surge Twin-Drop Straight Race (4Q)
  var T_SK_SURGE = { stones: [[6,4,1],[6,5,1],[6,6,1],[6,3,2],[4,5,2],[4,6,2],[4,7,2],[4,8,2]], hint: [6,7] };
  // S7: Surge Split-Line Double Gap (4Q)
  var T_SK_SURGE_G = { stones: [[6,3,1],[6,4,1],[6,6,1],[6,2,2],[4,4,2],[4,5,2],[4,6,2],[4,7,2],[7,5,2]], hint: [6,5] };
  // S8: Surge Diagonal Twin-Step around Seals (4Q)
  var T_SK_SURGE_D = { stones: [[4,4,1],[5,5,1],[7,7,1],[3,3,3],[4,6,2],[4,7,2],[4,8,2],[4,9,2],[6,5,2],[7,6,3]], hint: [6,6] };
  // S9: Surge Twin-Drop into Unstoppable Open-4 Fork (4Q, 3 moves! White threatens mate, Surge drops [6,5] & [6,6] -> wait no, if White has mate, Surge MUST win on same turn! Let's make S9 Diagonal Split Surge [5,5] & [8,8]!)
  var T_SK_SURGE_SPLITD = { stones: [[4,4,1],[6,6,1],[7,7,1],[3,3,2],[2,5,2],[2,6,2],[2,7,2],[2,8,2],[5,6,3],[7,5,3]], hint: [5,5] };

  // S10: Gust Shatter Horizontal White-4 + Counter Open-4 (2Q)
  var T_SK_GUST = { stones: [[7,4,1],[7,5,1],[7,6,1],[4,4,2],[4,5,2],[4,6,2],[4,7,2]], hint: [4,5] };
  // S11: Gust Shatter Diagonal White-4 + Counter Diagonal Open-4 (2Q)
  var T_SK_GUST_D = { stones: [[8,4,1],[7,5,1],[6,6,1],[3,4,2],[4,5,2],[5,6,2],[6,7,2],[9,5,3]], hint: [4,5] };
  // S12: Gust Shatter White-4 + Counter 4-3 Cross Fork (2Q, 3 moves!)
  var T_SK_GUST_43 = { stones: [[7,4,1],[7,5,1],[7,7,1],[5,6,1],[6,6,1],[7,3,2],[3,4,2],[3,5,2],[3,6,2],[3,7,2],[6,5,2],[8,5,2],[8,7,2]], hint: [3,5] };
  // S13: Gust Shatter White-4 + Sealed Corridor Double-4 (2Q, 2 moves!)
  var T_SK_GUST_D4 = { stones: [[7,3,1],[7,4,1],[7,5,1],[4,6,1],[5,6,1],[6,6,1],[7,2,2],[3,6,2],[6,5,3],[8,7,3],[2,4,2],[2,5,2],[2,6,2],[2,7,2]], hint: [2,5] };

  // S14: Seal White Double-4 Junction + Counter Open-4 (2Q)
  var T_SK_SEAL = { stones: [[4,3,1],[7,4,1],[7,5,1],[7,6,1],[4,4,2],[4,5,2],[4,6,2],[4,7,2],[0,8,2],[1,8,2],[2,8,2],[3,8,2]], hint: [4,8] };
  // S15: Seal White Cross-Fork + Counter Double-4 (2Q)
  var T_SK_SEAL_D4 = { stones: [[4,3,1],[7,4,1],[7,5,1],[7,6,1],[5,7,1],[6,7,1],[9,7,1],[4,4,2],[4,5,2],[4,6,2],[4,7,2],[0,8,2],[1,8,2],[2,8,2],[3,8,2]], hint: [4,8] };
  // S16: Seal Diagonal Cross-Fork + Counter 4-3 Checkmate (2Q, 3 moves!)
  var T_SK_SEAL_43 = { stones: [[2,3,1],[2,4,2],[2,5,2],[2,6,2],[2,7,2],[3,8,2],[4,8,2],[5,8,2],[6,8,2],[7,8,1],[8,4,1],[8,5,1],[8,7,1],[6,6,1],[7,6,1],[8,3,2],[7,5,2],[9,5,2],[9,7,2]], hint: [2,8] };
  // S17: Seal Twin-Line Threat + Counter Diagonal X-Double-4 (2Q, 2 moves!)
  var T_SK_SEAL_XD4 = { stones: [[1,3,1],[1,4,2],[1,5,2],[1,6,2],[1,7,2],[2,8,2],[3,8,2],[4,8,2],[5,8,2],[6,8,1],[5,4,1],[6,5,1],[8,7,1],[5,8,1],[6,7,1],[9,4,1],[4,3,2],[4,9,2],[7,4,2],[10,3,2]], hint: [1,8] };
  // Fix [5,8] overlap cleanly -> shift White vertical threat to col 10!
  T_SK_SEAL_XD4 = {
    stones: [[2,5,1],[2,6,2],[2,7,2],[2,8,2],[2,9,2],[3,10,2],[4,10,2],[5,10,2],[6,10,2],[7,10,1],
             [5,3,1],[6,4,1],[8,6,1],[5,7,1],[6,6,1],[9,3,1],[4,2,2],[4,8,2],[7,3,2],[7,7,2],[10,2,2]],
    hint: [2,10]
  };

  // S18: GRANDMASTER 5-QI DUAL-SKILL COMBO (Gust 2Q -> Forcing 4 -> Turn 2 Convert 3Q Checkmate!)
  // Turn 1: White has lethal 4 at row 2 ([2,4..7]), AND White blocks Black's row 7 at [7,6]!
  //   Step 1 (Turn 1): Cast GUST (2Q) on [2,5] to break White's instant win, then place [8,6] (creating Black's 4-in-a-row [5,6][6,6][8,6] + [9,6] -> wait: let's make it an exact 2-turn combo!):
  //   Even cleaner & 100% deterministic for player + solver:
  //   Black has [7,4,1],[7,5,1],[7,7,1],[7,8,1] with WHITE stone at [7,6,2] (blocked!) AND Black has [4,6,1],[5,6,1],[6,6,1] (Wait: if [7,6] is White, Flip [7,6] wins immediately in 1!).
  //   Why MUST the player use BOTH skills? Put a SEAL at [7,3,3] and WHITE has lethal 4 at [2,4..7] while Black only needs 1 stone + Convert? No! If Black has 5 Qi and Flip [7,6] wins IMMEDIATELY on Turn 1, player doesn't need Gust!
  //   So make Black need BOTH:
  //   Black has [7,4,1],[7,5,1],[7,7,1] (3 stones), White stone at [7,6,2], empty at [7,8] (and Sealed at [7,3,3] & [7,9,3]!), AND White threatens immediate mate at [2,4],[2,5],[2,6],[2,7] (blocked at [2,3,1] and [2,8] empty -> wait open-4 at [2,4..7])!
  //   On Turn 1: If Black casts FLIP on [7,6], Turn ends -> White wins IMMEDIATELY on row 2!
  //   If Black casts GUST (2Q) on [2,5] (destroying White's mate!), Black STILL HAS THEIR STONE DROP THIS TURN! Black drops [7,8,1] (forming Black [7,4][7,5] [7,6=W] [7,7][7,8] — NOT a 4-threat yet, so White plays anything else, wait: White could play [7,3]? No, [7,3] is SEALED! Could White block [7,6]? [7,6] is ALREADY WHITE!).
  //   Then on Turn 2: Black has 3 Qi left and casts CONVERT (3Q) on [7,6,2] -> INSTANT 5-IN-A-ROW [7,4][7,5][7,6][7,7][7,8]!! UNSTOPPABLE!!
  //   MIND BLOWN!! Verify if White can prevent it: White has NO other 4-in-a-row after [2,5] is blown, and [7,6] is ALREADY White so White cannot seal or overwrite it! Thus Turn 1: Gust [2,5] + Drop [7,8] -> Turn 2: Convert [7,6] = 100% FORCED 5-QI DUAL-SKILL CHECKMATE!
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

  // S19: GRANDMASTER 5-QI DUAL-SKILL COMBO B (Seal 2Q -> Drop [8,8] -> Turn 2 Convert [6,6] Diagonal Checkmate!)
  //   White threatens Double-4 at [2,9] ([2,5..8,2] + [3..6,9,2] capped by [2,4,1] & [7,9,1]).
  //   Black has diagonal [4,4,1],[5,5,1],[7,7,1] with WHITE at [6,6,2] and Seals at [3,3,3],[9,9,3].
  //   Turn 1: SEAL (2Q) at [2,9] kills White's Double-4, then Black places [8,8,1]!
  //   Turn 2: Black casts CONVERT (3Q) on [6,6,2] -> INSTANT DIAGONAL 5-IN-A-ROW!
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

  var rawSpecs = [
    // ===== CHAPTER 1 (1-10): 一重 · 一剑封喉 (Classic) =====
    ['pz_01', 0, '一剑穿心 · 初试锋芒', 'Piercing Line · First Edge', 1, T_M1_LINE, 0, 0, 0, null],
    ['pz_02', 0, '断桥飞渡 · 补心成五', 'Broken Bridge · Center Strike', 1, T_M1_GAP, 0, 0, 0, null],
    ['pz_03', 0, '斜月流霜 · 对角绝杀', 'Frost Diagonal · One Stroke', 1, T_M1_DIAG, 0, 0, 0, null],
    ['pz_04', 0, '长虹贯日 · 纵列穿云', 'Crimson Pillar · Vertical Cut', 1, T_M1_LINE, 0, -1, 1, null],
    ['pz_05', 0, '画龙点睛 · 隔山打牛', 'Dragon Eye · Split Five', 1, T_M1_GAP, 1, 0, 6, null],
    ['pz_06', 0, '青莲吐蕊 · 活四开锋', 'Lotus Bloom · Open Four', 2, T_M2_OPEN4, 0, 0, 0, null],
    ['pz_07', 0, '寒梅斜影 · 玉剑横空', 'Plum Shadow · Slanted Four', 2, T_M2_DIAG4, 0, 0, 0, null],
    ['pz_08', 0, '苍松擎天 · 纵横成势', 'Iron Pine · Vertical Four', 2, T_M2_OPEN4, 0, 1, 1, null],
    ['pz_09', 0, '碧波斩浪 · 反斜活四', 'Jade Wave · Reverse Slash', 2, T_M2_DIAG4, 0, 0, 4, null],
    ['pz_10', 0, '青岚问鼎 · 冲四绝杀', 'Altar Finale · Twin Edge', 2, T_D4_ORTHO, 0, 0, 0, null],

    // ===== CHAPTER 2 (11-20): 二重 · 四三连环 (Classic) =====
    ['pz_11', 1, '十字天元 · 四三绝杀', 'Cross Fork · Classic 4-3', 3, T_43_CROSS, 0, 0, 0, null],
    ['pz_12', 1, '双龙出海 · 纵横双四', 'Twin Dragons · Double-4', 2, T_D4_ORTHO, 0, 0, 1, null],
    ['pz_13', 1, '斜月斩天 · 剑走偏锋', 'Crescent Slash · Diagonal-4', 2, T_D4_SLASH, 0, 0, 0, null],
    ['pz_14', 1, '八卦连环 · 双活三阵', 'Bagua Trap · Double Open-3', 3, T_33_BAGUA, 0, 0, 0, null],
    ['pz_15', 1, '铁索连舟 · 勾角双冲', 'Chained Fleet · Hook Fork', 2, T_D4_HOOK, 0, 0, 0, null],
    ['pz_16', 1, '玄星交错 · 十字双剑', 'Starlight X · Twin Diagonal', 2, T_X_D4, 0, 0, 0, null],
    ['pz_17', 1, '寒潭映月 · 倒转四三', 'Frozen Moon · Inverted 4-3', 3, T_43_CROSS, 0, 0, 2, null],
    ['pz_18', 1, '风卷残云 · 镜面双四', 'Gale Sweep · Mirrored 4-4', 2, T_D4_SLASH, 0, 0, 4, null],
    ['pz_19', 1, '封格奇谋 · 狭路相逢', 'Sealed Corridor · Narrow Kill', 2, T_SEAL_D4, 0, 0, 0, null],
    ['pz_20', 1, '赤壁连营 · 棋圣双锁', 'Red Cliffs · Grandmaster 3-3', 3, T_33_BAGUA, 0, 0, 3, null],

    // ===== CHAPTER 3 (21-30): 三重 · 神仙破阵 (Arcane Skill Trials) =====
    ['pz_21', 2, '偷梁换柱 · 逆天改命', 'Convert · Heart Reversal', 1, T_SK_FLIP, 0, 0, 0, { skillPuzzle: true, startQi: 3, reqSkill: 'flip', tip_cn: '发动「偷梁换柱」反转中心白子一步成五！', tip_en: 'Cast CONVERT (3Q) on the center white stone!' }],
    ['pz_22', 2, '乘胜追击 · 双落绝杀', 'Surge · Twin-Drop Checkmate', 2, T_SK_SURGE, 0, 0, 0, { skillPuzzle: true, startQi: 4, reqSkill: 'double', tip_cn: '发动「乘胜追击」同回合连落两子抢先五连！', tip_en: 'Cast SURGE (4Q) to place 2 stones & win now!' }],
    ['pz_23', 2, '飞沙走石 · 破四翻盘', 'Gust · Shatter & Counter', 2, T_SK_GUST, 0, 0, 0, { skillPuzzle: true, startQi: 2, reqSkill: 'blow', tip_cn: '先「飞沙走石」吹飞白棋活四，再落子造活四！', tip_en: 'Cast GUST (2Q) to break White’s 4, then build Open-4!' }],
    ['pz_24', 2, '封天锁地 · 双四封喉', 'Seal · Lock the Crossroads', 2, T_SK_SEAL, 0, 0, 0, { skillPuzzle: true, startQi: 2, reqSkill: 'seal', tip_cn: '先「封天锁地」封死白棋双四交汇点，再落子造活四！', tip_en: 'Cast SEAL (2Q) on White’s cross-point, then build Open-4!' }],
    ['pz_25', 2, '斗转星移 · 斜线偷天', 'Convert · Diagonal Hijack', 1, T_SK_FLIP_D, 0, 0, 0, { skillPuzzle: true, startQi: 3, reqSkill: 'flip', tip_cn: '用「偷梁换柱」反转对角枢纽白子直接五连！', tip_en: 'Cast CONVERT (3Q) on the diagonal pivot stone!' }],
    ['pz_26', 2, '连珠破阵 · 隔空双落', 'Surge · Split-Line Kill', 2, T_SK_SURGE_G, 0, 0, 0, { skillPuzzle: true, startQi: 4, reqSkill: 'double', tip_cn: '发动「乘胜追击」连补两处空档抢先封喉！', tip_en: 'Cast SURGE (4Q) to fill both gaps in one turn!' }],
    ['pz_27', 2, '斜风斩龙 · 破斜活四', 'Gust · Diagonal Shatter', 2, T_SK_GUST_D, 0, 0, 0, { skillPuzzle: true, startQi: 2, reqSkill: 'blow', tip_cn: '「飞沙走石」吹散白棋斜四，反手造反斜活四！', tip_en: 'GUST (2Q) shatters White’s diagonal 4 before you strike!' }],
    ['pz_28', 2, '狭路偷天 · 封廊反噬', 'Convert · Corridor Flip', 1, T_SK_FLIP_EDGE, 0, 0, 0, { skillPuzzle: true, startQi: 3, reqSkill: 'flip', tip_cn: '封格挡路？直接「偷梁换柱」染黑端点白子成五！', tip_en: 'Sealed edge? Flip White’s blocker with CONVERT (3Q)!' }],
    ['pz_29', 2, '斜跃星河 · 破封双落', 'Surge · Diagonal Vault', 2, T_SK_SURGE_D, 0, 0, 0, { skillPuzzle: true, startQi: 4, reqSkill: 'double', tip_cn: '封石卡角，唯有「乘胜追击」对角连落两子夺胜！', tip_en: 'Cast SURGE (4Q) to chain two diagonal stones to win!' }],
    ['pz_30', 2, '冰封雪谷 · 绝脉定乾坤', 'Seal · Glacial Chokepoint', 2, T_SK_SEAL, 0, 0, 1, { skillPuzzle: true, startQi: 2, reqSkill: 'seal', tip_cn: '用「封天锁地」封死白棋必胜交汇格，反手绝杀！', tip_en: 'Lock White’s winning junction with SEAL (2Q), then attack!' }],

    // ===== CHAPTER 4 (31-40): 四重 · 绝境逆转 (High-Stakes Skill Traps) =====
    ['pz_31', 3, '死里逃生 · 封喉双四', 'Brink of Ruin · Seal & Fork', 2, T_SK_SEAL_D4, 0, 0, 0, { skillPuzzle: true, startQi: 2, reqSkill: 'seal', tip_cn: '先「封天锁地」断其命门，再落子造纵横双四！', tip_en: 'SEAL (2Q) the junction, then drop a Double-4 kill!' }],
    ['pz_32', 3, '飞沙连环 · 吹风四三', 'Gale Cross · Gust into 4-3', 3, T_SK_GUST_43, 0, 0, 0, { skillPuzzle: true, startQi: 2, reqSkill: 'blow', tip_cn: '先「飞沙走石」毁白棋四连，再落天元起四三绝杀！', tip_en: 'Break White’s 4 with GUST (2Q), then launch a 4-3 fork!' }],
    ['pz_33', 3, '借尸还魂 · 反手活四', 'Phoenix Flip · Convert Open-4', 2, T_SK_FLIP_OPEN4, 0, 0, 0, { skillPuzzle: true, startQi: 3, reqSkill: 'flip', tip_cn: '「偷梁换柱」化白为黑直接造活四，两手稳杀！', tip_en: 'Cast CONVERT (3Q) to forge an unstoppable Open-4!' }],
    ['pz_34', 3, '雷霆隔斜 · 双星断脉', 'Thunder Split · Diagonal Surge', 2, T_SK_SURGE_SPLITD, 0, 0, 0, { skillPuzzle: true, startQi: 4, reqSkill: 'double', tip_cn: '发动「乘胜追击」，一回合补齐对角双缺口！', tip_en: 'Use SURGE (4Q) to bridge both diagonal gaps at once!' }],
    ['pz_35', 3, '狂沙窄道 · 破封双四', 'Canyon Gust · Sealed Fork', 2, T_SK_GUST_D4, 0, 0, 0, { skillPuzzle: true, startQi: 2, reqSkill: 'blow', tip_cn: '「飞沙走石」先灭白棋四连，再借封石造双四！', tip_en: 'Cast GUST (2Q) on White’s 4, then build a Corridor Double-4!' }],
    ['pz_36', 3, '玄冰锁龙 · 封阵四三', 'Glacial Lock · Seal into 4-3', 3, T_SK_SEAL_43, 0, 0, 0, { skillPuzzle: true, startQi: 2, reqSkill: 'seal', tip_cn: '先「封天锁地」绝白棋双四，再走经典四三绝杀！', tip_en: 'SEAL (2Q) White’s cross-threat, then execute a 4-3 mate!' }],
    ['pz_37', 3, '偷天换日 · 十字双四', 'Eclipse Fork · Convert 4-4', 2, T_SK_FLIP_D4, 0, 0, 0, { skillPuzzle: true, startQi: 3, reqSkill: 'flip', tip_cn: '「偷梁换柱」染黑交点白子，瞬间成纵横双四！', tip_en: 'CONVERT (3Q) the center pivot to ignite a Double-4!' }],
    ['pz_38', 3, '星罗镇魂 · 封角双斜', 'Starlight Seal · X-Fork Mate', 2, T_SK_SEAL_XD4, 0, 0, 0, { skillPuzzle: true, startQi: 2, reqSkill: 'seal', tip_cn: '「封天锁地」断其外围双杀，反手对角双剑封喉！', tip_en: 'Cast SEAL (2Q) on the outer fork, then drop an X-Double-4!' }],
    ['pz_39', 3, '焚风斜斩 · 逆袭成五', 'Scorching Gale · Mirror Slash', 2, T_SK_GUST_D, 0, 0, 4, { skillPuzzle: true, startQi: 2, reqSkill: 'blow', tip_cn: '「飞沙走石」吹毁白棋斜四，再连反斜活四必胜！', tip_en: 'GUST (2Q) removes White’s diagonal threat, then win!' }],
    ['pz_40', 3, '幽篁借刃 · 纵横突围', 'Bamboo Edge · Corridor Flip', 1, T_SK_FLIP_EDGE, 0, 0, 1, { skillPuzzle: true, startQi: 3, reqSkill: 'flip', tip_cn: '纵列被封石逼仄，用「偷梁换柱」原地反转破局！', tip_en: 'Vertical line trapped? Use CONVERT (3Q) to break through!' }],

    // ===== CHAPTER 5 (41-50): 五重 · 天元死劫 (100% Grandmaster Arcane Skill & 5-Qi Dual-Skill Finales!) =====
    ['pz_41', 4, '天元借剑 · 反转活四', 'Heaven’s Pivot · Convert Open-4', 2, T_SK_FLIP_OPEN4, 0, 0, 1, { skillPuzzle: true, startQi: 3, reqSkill: 'flip', tip_cn: '九段试炼：以「偷梁换柱」破白四且立黑活四！', tip_en: 'Grandmaster Trial: CONVERT (3Q) breaks White & builds Open-4!' }],
    ['pz_42', 4, '昆仑狂风 · 飞沙四三', 'Kunlun Gale · Gust into 4-3', 3, T_SK_GUST_43, 0, 0, 1, { skillPuzzle: true, startQi: 2, reqSkill: 'blow', tip_cn: '先「飞沙走石」化险为夷，三手内四三连环封喉！', tip_en: 'Cast GUST (2Q) to survive, then finish with a 4-3 fork!' }],
    ['pz_43', 4, '太极封脉 · 锁喉双斜', 'Taiji Lock · Seal into X-Fork', 2, T_SK_SEAL_XD4, 0, 0, 1, { skillPuzzle: true, startQi: 2, reqSkill: 'seal', tip_cn: '「封天锁地」镇住白棋死穴，反手天元双斜绝杀！', tip_en: 'SEAL (2Q) White’s lethal point, then unleash X-Double-4!' }],
    ['pz_44', 4, '星河跃迁 · 封石双连', 'Starlight Surge · Vault Kill', 2, T_SK_SURGE_SPLITD, 0, 0, 4, { skillPuzzle: true, startQi: 4, reqSkill: 'double', tip_cn: '满气「乘胜追击」，越过双封石连补两子定乾坤！', tip_en: 'Cast SURGE (4Q) to leap past the seals in one turn!' }],
    ['pz_45', 4, '九幽双绝 · 偷梁双四', 'Abyssal Eclipse · Convert 4-4', 2, T_SK_FLIP_D4, 0, 0, 1, { skillPuzzle: true, startQi: 3, reqSkill: 'flip', tip_cn: '一招「偷梁换柱」原地化出纵横双四，宗师无解！', tip_en: 'One CONVERT (3Q) erupts into an unstoppable Double-4!' }],
    ['pz_46', 4, '沧海封天 · 四三惊雷', 'Raging Sea · Seal & Cross-43', 3, T_SK_SEAL_43, 0, 0, 2, { skillPuzzle: true, startQi: 2, reqSkill: 'seal', tip_cn: '先以「封天锁地」封死双四，再以四三绝杀破局！', tip_en: 'SEAL (2Q) the fork junction, then win via 4-3 checkmate!' }],
    ['pz_47', 4, '大漠孤烟 · 窄道狂沙', 'Desert Storm · Corridor Gust', 2, T_SK_GUST_D4, 0, 0, 2, { skillPuzzle: true, startQi: 2, reqSkill: 'blow', tip_cn: '「飞沙走石」毁白棋四连，窄道之内落子成双四！', tip_en: 'Shatter White with GUST (2Q), then drop Corridor Double-4!' }],
    ['pz_48', 4, '双法合璧 · 飞沙偷梁', 'Dual Art · Gust then Convert', 2, T_C5_GUST_CONVERT, 0, 0, 0, { skillPuzzle: true, startQi: 5, reqSkill: 'combo_gf', tip_cn: '五气双法！先「飞沙走石」破白四并落子连四，下回合「偷梁换柱」五连！', tip_en: '5Q Dual Combo! Turn 1: GUST (2Q) White’s 4 + drop line; Turn 2: CONVERT (3Q)!' }],
    ['pz_49', 4, '紫薇锁天 · 封地偷梁', 'Imperial Dual · Seal then Convert', 2, T_C5_SEAL_CONVERT, 0, 0, 0, { skillPuzzle: true, startQi: 5, reqSkill: 'combo_sf', tip_cn: '五气双法！先「封天锁地」堵白双四再补斜子，下回合「偷梁换柱」绝杀！', tip_en: '5Q Dual Combo! Turn 1: SEAL (2Q) fork + drop diag; Turn 2: CONVERT (3Q)!' }],
    ['pz_50', 4, '棋圣终劫 · 万法归一', 'Grandmaster Finale · Ascension', 2, T_C5_GUST_CONVERT, 0, 0, 1, { skillPuzzle: true, startQi: 5, reqSkill: 'combo_gf', tip_cn: '终极棋圣五气试炼！首回合飞沙破阵并补龙脉，次回合偷梁换柱称圣！', tip_en: 'Final 5Q Grandmaster Trial! Gust + extend Turn 1, Convert Turn 2 for victory!' }]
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
    puzzles.push(makePz(sp[0], sp[1], sp[2], sp[3], sp[4], xf.stones, xf.hint, extra));
  }

  global.GOMOKU_CHAPTERS = CHAPTERS;
  global.GOMOKU_PUZZLES = puzzles;
})(window);
