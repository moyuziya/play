/* 一刀分一半：三星刀神 v5.0 | 独立节庆菜谱引擎（UTC+8 自动换季：圣诞跨年 -> 1/6冬日烘焙 -> 1/30春节年味 -> 2/23常驻烘焙）
 * Pure Chrome 61+ ES5, zero external URLs, zero em-dashes, 100% rich volumetric Canvas2D culinary art.
 */
(function (global) {
  'use strict';

  function getQuerySeason() {
    try {
      var q = (global.location && global.location.search) ? global.location.search.replace(/^\?/, '') : '';
      if (!q) return '';
      var parts = q.split('&');
      for (var i = 0; i < parts.length; i++) {
        var kv = parts[i].split('=');
        if (kv[0] === 'season') return decodeURIComponent(kv[1] || '');
      }
    } catch (e) {}
    return '';
  }

  function getLocalDateParts() {
    var d = new Date(Date.now() + 8 * 3600000);
    var m = d.getUTCMonth() + 1;
    var day = d.getUTCDate();
    return { y: d.getUTCFullYear(), m: m, day: day, md: (m < 10 ? '0' : '') + m + '-' + (day < 10 ? '0' : '') + day };
  }

  function resolveSeasonId() {
    var forced = getQuerySeason();
    if (forced && SEASONS[forced]) return forced;
    var dt = getLocalDateParts();
    // Recurring annual calendar: Dec 18..Jan 5 Festive NYE; Jan 6..Jan 29 Winter Bakery; Jan 30..Feb 22 Lunar NY; rest Artisan Bakery
    if (dt.md >= '12-18' || dt.md <= '01-05') return '2026_xmas_2027_nye';
    if (dt.md >= '01-30' && dt.md <= '02-22') return '2027_lunar_new_year';
    return '2027_winter_evergreen';
  }

  var SEASONS = {
    '2026_xmas_2027_nye': {
      id: '2026_xmas_2027_nye',
      cssClass: 'season-xmas',
      themeLabel: '圣诞跨年',
      chapterName: '第1章 · 圣诞跨年甜品坊',
      chapterTag: '14道节庆视觉陷阱',
      defaultBoard: 'walnut',
      ambientKind: 'snow',
      dishes: [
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
      ],
      pool: {
        regular: ['yule_log', 'gingerbread', 'pine_cookie', 'santa_boot', 'snowman_mochi', 'reindeer_cake', 'nye_clock', 'champagne_bottle', 'firework_cake', 'gift_parcel', 'gold_bell'],
        hTrap: ['pine_cookie', 'santa_boot', 'champagne_bottle', 'gold_bell'],
        blind: ['blind_star', 'blind_crescent', 'blind_bell_badge'],
        showcase: ['yule_log', 'santa_boot', 'champagne_bottle', 'firework_cake', 'blind_star']
      },
      itemNames: {},
      shortItemNames: {},
      targets: null,
      verdictHint: '平均误差不到 2.5%，跨年分蛋糕非你莫属！',
      stampOverrides: null
    },

    '2027_winter_evergreen': {
      id: '2027_winter_evergreen',
      cssClass: 'season-winter',
      themeLabel: '冬日烘焙',
      chapterName: '第1章 · 冬日暖炉烘焙坊',
      chapterTag: '14道冬日甜品陷阱',
      defaultBoard: 'marble',
      ambientKind: 'sugar',
      dishes: [
        { id: 'butter_croissant',   speed: 1.08, slant: 8,   horiz: false, rot: 0,     blind: false },
        { id: 'basque_cake',        speed: 1.15, slant: -12, horiz: false, rot: 0,     blind: false },
        { id: 'creme_brulee',       speed: 1.22, slant: 0,   horiz: true,  rot: 0,     blind: false },
        { id: 'cinnamon_pie',       speed: 1.26, slant: 14,  horiz: false, rot: 0,     blind: false },
        { id: 'mont_blanc',         speed: 1.30, slant: 0,   horiz: true,  rot: 0,     blind: false },
        { id: 'berry_shortcake',    speed: 1.34, slant: -16, horiz: false, rot: 0.22,  blind: false },
        { id: 'matcha_crepe',       speed: 1.38, slant: 20,  horiz: false, rot: -0.24, blind: false },
        { id: 'brioche_toast',      speed: 1.42, slant: -14, horiz: false, rot: 0,     blind: false },
        { id: 'tiramisu_block',     speed: 1.46, slant: 22,  horiz: false, rot: 0.28,  blind: false },
        { id: 'truffle_scone',      speed: 1.48, slant: -20, horiz: false, rot: -0.22, blind: false },
        { id: 'hot_cocoa_mug',      speed: 1.52, slant: 0,   horiz: true,  rot: 0.16,  blind: false },
        { id: 'blind_caramel_star', speed: 1.40, slant: 32,  horiz: false, rot: 0,     blind: true  },
        { id: 'blind_snow_wafer',   speed: 1.46, slant: -28, horiz: false, rot: 0,     blind: true  },
        { id: 'blind_latte_cup',    speed: 1.52, slant: 22,  horiz: false, rot: 0,     blind: true  }
      ],
      pool: {
        regular: ['butter_croissant', 'basque_cake', 'creme_brulee', 'cinnamon_pie', 'mont_blanc', 'berry_shortcake', 'matcha_crepe', 'brioche_toast', 'tiramisu_block', 'truffle_scone', 'hot_cocoa_mug'],
        hTrap: ['creme_brulee', 'mont_blanc', 'hot_cocoa_mug'],
        blind: ['blind_caramel_star', 'blind_snow_wafer', 'blind_latte_cup'],
        showcase: ['butter_croissant', 'mont_blanc', 'hot_cocoa_mug', 'berry_shortcake', 'blind_caramel_star']
      },
      itemNames: {
        butter_croissant: '黄油牛角可颂',
        basque_cake: '熔岩巴斯克芝士',
        creme_brulee: '焦糖布蕾挞',
        cinnamon_pie: '肉桂苹果派',
        mont_blanc: '烤栗子蒙布朗',
        berry_shortcake: '草莓奶油裸蛋糕',
        matcha_crepe: '抹茶千层切角',
        brioche_toast: '厚烤黄油吐司砖',
        tiramisu_block: '提拉米苏方砖',
        truffle_scone: '黑松露司康',
        hot_cocoa_mug: '热可可棉花糖杯',
        blind_caramel_star: '盲切·焦糖星饼',
        blind_snow_wafer: '盲切·冬日雪花脆',
        blind_latte_cup: '盲切·拿铁拉花杯'
      },
      shortItemNames: {
        butter_croissant: '牛角可颂',
        basque_cake: '巴斯克芝士',
        creme_brulee: '焦糖布蕾挞',
        cinnamon_pie: '肉桂苹果派',
        mont_blanc: '栗子蒙布朗',
        berry_shortcake: '草莓裸蛋糕',
        matcha_crepe: '抹茶千层',
        brioche_toast: '厚烤吐司砖',
        tiramisu_block: '提拉米苏',
        truffle_scone: '黑松露司康',
        hot_cocoa_mug: '热可可杯',
        blind_caramel_star: '焦糖星饼',
        blind_snow_wafer: '冬日雪花脆',
        blind_latte_cup: '拿铁拉花杯'
      },
      targets: null,
      verdictHint: '平均误差不到 2.5%，冬日切甜品非你莫属！',
      stampOverrides: null
    },

    '2027_lunar_new_year': {
      id: '2027_lunar_new_year',
      cssClass: 'season-cny',
      themeLabel: '春节年味',
      chapterName: '第1章 · 春节年夜饭刀工宴',
      chapterTag: '14道年味视觉陷阱',
      defaultBoard: 'slate',
      ambientKind: 'gold',
      dishes: [
        { id: 'gold_dumpling',       speed: 1.08, slant: 8,   horiz: false, rot: 0,     blind: false },
        { id: 'tanghulu_skewer',     speed: 1.15, slant: 0,   horiz: true,  rot: 0,     blind: false },
        { id: 'lucky_ingot_cake',    speed: 1.22, slant: -12, horiz: false, rot: 0,     blind: false },
        { id: 'lantern_pastry',      speed: 1.26, slant: 0,   horiz: true,  rot: 0,     blind: false },
        { id: 'lion_cookie',         speed: 1.30, slant: 16,  horiz: false, rot: 0,     blind: false },
        { id: 'eight_treasure_rice', speed: 1.34, slant: -16, horiz: false, rot: 0.22,  blind: false },
        { id: 'braised_pork_hock',   speed: 1.38, slant: 20,  horiz: false, rot: -0.24, blind: false },
        { id: 'reunion_platter',     speed: 1.42, slant: 24,  horiz: false, rot: 0.28,  blind: false },
        { id: 'fortune_cat_cake',    speed: 1.46, slant: -18, horiz: false, rot: 0,     blind: false },
        { id: 'spring_roll_tower',   speed: 1.48, slant: 0,   horiz: true,  rot: -0.20, blind: false },
        { id: 'lava_heart_choco',    speed: 1.52, slant: 18,  horiz: false, rot: 0.18,  blind: false },
        { id: 'blind_red_packet',    speed: 1.40, slant: 30,  horiz: false, rot: 0,     blind: true  },
        { id: 'blind_fu_cookie',     speed: 1.46, slant: -28, horiz: false, rot: 0,     blind: true  },
        { id: 'blind_firecracker',   speed: 1.52, slant: 22,  horiz: false, rot: 0,     blind: true  }
      ],
      pool: {
        regular: ['gold_dumpling', 'tanghulu_skewer', 'lucky_ingot_cake', 'lantern_pastry', 'lion_cookie', 'eight_treasure_rice', 'braised_pork_hock', 'reunion_platter', 'fortune_cat_cake', 'spring_roll_tower', 'lava_heart_choco'],
        hTrap: ['tanghulu_skewer', 'lantern_pastry', 'spring_roll_tower'],
        blind: ['blind_red_packet', 'blind_fu_cookie', 'blind_firecracker'],
        showcase: ['gold_dumpling', 'tanghulu_skewer', 'lucky_ingot_cake', 'fortune_cat_cake', 'blind_red_packet']
      },
      itemNames: {
        gold_dumpling: '黄金大饺子',
        tanghulu_skewer: '老北京糖葫芦串',
        lucky_ingot_cake: '发财金元宝糕',
        lantern_pastry: '大红灯笼年糕',
        lion_cookie: '醒狮大烧饼',
        eight_treasure_rice: '八宝饭团圆碗',
        braised_pork_hock: '酱香大肘子',
        reunion_platter: '全家福年夜拼盘',
        fortune_cat_cake: '招财猫凤梨酥',
        spring_roll_tower: '金条春卷叠塔',
        lava_heart_choco: '双节熔岩爱心酥',
        blind_red_packet: '盲切·新春福袋酥',
        blind_fu_cookie: '盲切·福字窗花饼',
        blind_firecracker: '盲切·鞭炮酥卷'
      },
      shortItemNames: {
        gold_dumpling: '黄金大饺子',
        tanghulu_skewer: '糖葫芦串',
        lucky_ingot_cake: '金元宝糕',
        lantern_pastry: '大红灯笼糕',
        lion_cookie: '醒狮烧饼',
        eight_treasure_rice: '八宝饭',
        braised_pork_hock: '酱香大肘子',
        reunion_platter: '全家福拼盘',
        fortune_cat_cake: '招财猫酥',
        spring_roll_tower: '金条春卷',
        lava_heart_choco: '熔岩爱心酥',
        blind_red_packet: '新春福袋酥',
        blind_fu_cookie: '福字窗花饼',
        blind_firecracker: '鞭炮酥卷'
      },
      targets: [
        { id: 'hongbao', label: '表弟', short: '表弟' },
        { id: 'partner', label: '对象', short: '对象' },
        { id: 'bestie',  label: '闺蜜', short: '闺蜜' },
        { id: 'bonus',   label: '亲戚', short: '亲戚' }
      ],
      verdictHint: '平均误差不到 2.5%，年夜饭甜点都归你掌勺！',
      stampOverrides: {
        god: '年味端水神',
        thief: '年夜饭偷吃犯',
        boss: '年夜饭洗碗掌柜'
      }
    }
  };

  var EXTRA_SHAPES = {
    // --- Winter Bakery (smooth multi-vertex organic culinary silhouettes) ---
    butter_croissant: [
      [-172, 60], [-164, 14], [-138, -42], [-96, -88], [-44, -114], [14, -118],
      [74, -104], [126, -68], [160, -14], [174, 42], [156, 86], [114, 78],
      [72, 46], [28, 26], [-24, 24], [-72, 44], [-116, 78], [-156, 94]
    ],
    basque_cake: [
      [-146, -82], [-112, -116], [-56, -124], [2, -116], [62, -130], [116, -110],
      [148, -68], [160, 0], [152, 76], [118, 128], [46, 138], [-48, 138],
      [-116, 126], [-152, 78], [-162, 4]
    ],
    creme_brulee: [
      [-164, -56], [-126, -98], [-58, -116], [12, -118], [86, -110], [142, -78],
      [166, -34], [158, 38], [122, 102], [58, 124], [-58, 126], [-124, 102], [-160, 42]
    ],
    cinnamon_pie: [
      [-154, -46], [-120, -122], [-34, -154], [62, -144], [134, -94],
      [164, -8], [140, 88], [74, 146], [-30, 156], [-118, 120], [-162, 42]
    ],
    mont_blanc: [
      [0, -166], [36, -116], [64, -76], [96, -12], [134, 62],
      [156, 124], [116, 152], [-116, 152], [-156, 124], [-134, 62],
      [-92, -16], [-56, -78], [-32, -120]
    ],
    berry_shortcake: [
      [-146, -98], [-82, -144], [-22, -102], [44, -152], [104, -102],
      [154, -84], [156, 126], [-152, 130]
    ],
    matcha_crepe: [
      [-158, -96], [138, -118], [166, -34], [148, 118], [-116, 132], [-164, 34]
    ],
    brioche_toast: [
      [-144, -116], [-72, -156], [68, -156], [146, -114], [156, -42],
      [136, -20], [138, 142], [-138, 142], [-136, -22], [-156, -44]
    ],
    tiramisu_block: [
      [-156, -108], [126, -128], [162, -52], [148, 112], [-128, 132], [-164, 38]
    ],
    truffle_scone: [
      [-124, -122], [-22, -150], [92, -132], [154, -56], [160, 44],
      [112, 128], [-104, 134], [-160, 56], [-150, -48]
    ],
    hot_cocoa_mug: [
      [-124, -138], [84, -138], [94, -72], [158, -62], [170, 14],
      [146, 78], [90, 86], [82, 154], [-114, 154], [-132, 62], [-132, -62]
    ],
    blind_caramel_star: [
      [0, -164], [46, -62], [160, -42], [80, 30], [106, 148],
      [0, 92], [-106, 148], [-80, 30], [-160, -42], [-46, -62]
    ],
    blind_snow_wafer: [
      [0, -162], [44, -114], [116, -118], [112, -46], [162, 0],
      [112, 46], [116, 118], [44, 114], [0, 162], [-44, 114],
      [-116, 118], [-112, 46], [-162, 0], [-112, -46], [-116, -118], [-44, -114]
    ],
    blind_latte_cup: [
      [-140, -108], [102, -108], [104, -54], [164, -44], [168, 22],
      [134, 70], [92, 76], [64, 140], [-102, 140], [-138, 42]
    ],

    // --- Lunar New Year (sculpted culinary forms) ---
    gold_dumpling: [
      [-174, 28], [-168, -12], [-150, -56], [-118, -94], [-74, -122], [-24, -136],
      [26, -136], [76, -122], [118, -94], [150, -56], [168, -12], [174, 28],
      [162, 68], [130, 96], [84, 112], [30, 118], [-30, 118], [-84, 112],
      [-130, 96], [-162, 68]
    ],
    tanghulu_skewer: [
      [-46, -168], [46, -168], [66, -124], [46, -82], [68, -42],
      [48, 2], [72, 46], [48, 92], [18, 108], [14, 168],
      [-14, 168], [-18, 108], [-50, 90], [-70, 44], [-48, 2],
      [-66, -42], [-46, -82], [-66, -124]
    ],
    lucky_ingot_cake: [
      [-168, -68], [-112, -74], [-72, -46], [-50, -104], [0, -124],
      [52, -104], [74, -46], [116, -74], [168, -66], [146, 46],
      [94, 114], [-94, 114], [-146, 46]
    ],
    lantern_pastry: [
      [-48, -162], [48, -162], [58, -124], [134, -84], [160, -4],
      [134, 78], [58, 112], [42, 164], [-42, 164], [-58, 112],
      [-134, 78], [-160, -4], [-134, -84], [-58, -124]
    ],
    lion_cookie: [
      [-136, -136], [-92, -164], [-48, -138], [0, -160], [48, -138], [92, -164],
      [136, -136], [164, -76], [152, -18], [166, 38], [138, 106], [76, 150],
      [0, 162], [-76, 150], [-138, 106], [-166, 38], [-152, -18], [-164, -76]
    ],
    eight_treasure_rice: [
      [-162, 18], [-144, -64], [-86, -128], [0, -152], [86, -128],
      [144, -64], [162, 18], [144, 104], [74, 144], [-74, 144], [-144, 104]
    ],
    braised_pork_hock: [
      [-166, -34], [-128, -108], [-32, -134], [72, -102], [114, -44],
      [168, -66], [176, -14], [142, 26], [156, 74], [108, 118],
      [-28, 132], [-134, 96], [-170, 32]
    ],
    reunion_platter: [
      [-112, -142], [112, -142], [166, -48], [166, 48], [112, 142],
      [-112, 142], [-166, 48], [-166, -48]
    ],
    fortune_cat_cake: [
      [-116, -158], [-54, -106], [42, -106], [104, -158], [122, -74],
      [158, -124], [172, -62], [136, 12], [134, 128], [74, 156],
      [-94, 156], [-144, 114], [-144, -18], [-124, -84]
    ],
    spring_roll_tower: [
      [-154, -114], [148, -120], [166, -64], [150, -10], [166, 48],
      [146, 116], [-152, 122], [-168, 52], [-150, -8], [-166, -64]
    ],
    lava_heart_choco: [
      [0, -96], [24, -128], [56, -150], [92, -156], [128, -142], [154, -112],
      [166, -70], [164, -22], [146, 26], [112, 72], [68, 114], [28, 146],
      [0, 164], [-28, 146], [-68, 114], [-112, 72], [-146, 26], [-164, -22],
      [-166, -70], [-154, -112], [-128, -142], [-92, -156], [-56, -150], [-24, -128]
    ],
    blind_red_packet: [
      [-118, -158], [118, -158], [128, -86], [122, 156], [-122, 156], [-128, -86]
    ],
    blind_fu_cookie: [
      [0, -166], [166, 0], [0, 166], [-166, 0]
    ],
    blind_firecracker: [
      [-86, -154], [86, -154], [108, -96], [96, 152], [-96, 152], [-108, -96]
    ]
  };

  var EXTRA_PALETTES = {
    butter_croissant: { c1: '#b8681f', c2: '#f0b14d', rim: '#fff5dc', cut: '#fce3a4', crumbs: ['#f0b14d', '#fff3cc', '#b8681f', '#ffd670'] },
    basque_cake:      { c1: '#4d2612', c2: '#9a5428', rim: '#fff5e2', cut: '#fff0c8', crumbs: ['#fff0c8', '#7a3b1a', '#ffd98a', '#ffffff'] },
    creme_brulee:     { c1: '#b86c16', c2: '#f7c85c', rim: '#fff8e2', cut: '#ffefb8', crumbs: ['#f7c85c', '#8c440a', '#fff8e2', '#e84a5f'] },
    cinnamon_pie:     { c1: '#a85a1c', c2: '#e39e4c', rim: '#fff2d6', cut: '#d97828', crumbs: ['#e39e4c', '#fff2d6', '#a85a1c', '#ffd166'] },
    mont_blanc:       { c1: '#6e4526', c2: '#b27b48', rim: '#fff5e6', cut: '#fff0d6', crumbs: ['#b27b48', '#fff5e6', '#6e4526', '#ffd988'] },
    berry_shortcake:  { c1: '#e6d3b3', c2: '#fff9ef', rim: '#ffffff', cut: '#ffe3e8', crumbs: ['#ffffff', '#e63946', '#ffe3e8', '#ffd166'] },
    matcha_crepe:     { c1: '#2f6e3a', c2: '#6ab86a', rim: '#f0fae6', cut: '#d8f0c0', crumbs: ['#6ab86a', '#f0fae6', '#2f6e3a', '#ffe8a8'] },
    brioche_toast:    { c1: '#a66220', c2: '#f5cb73', rim: '#fff8e6', cut: '#ffefc2', crumbs: ['#f5cb73', '#fff8e6', '#a66220', '#ffd666'] },
    tiramisu_block:   { c1: '#4e2a16', c2: '#8a5230', rim: '#fff5e6', cut: '#f5e4c8', crumbs: ['#6b3a1e', '#fff5e6', '#d8b48a', '#3d1e0e'] },
    truffle_scone:    { c1: '#9c7240', c2: '#dfb87c', rim: '#fff7e6', cut: '#f7e4bc', crumbs: ['#dfb87c', '#fff7e6', '#5e3c20', '#c83e4d'] },
    hot_cocoa_mug:    { c1: '#8c2d2e', c2: '#cf4e4a', rim: '#fff6ea', cut: '#5c2e1a', crumbs: ['#ffffff', '#cf4e4a', '#5c2e1a', '#ffd166'] },
    blind_caramel_star: { c1: '#b86818', c2: '#f2be54', rim: '#fff7de', cut: '#ffe6a8', crumbs: ['#f2be54', '#ffffff', '#b86818', '#ffd166'] },
    blind_snow_wafer: { c1: '#6aa4d9', c2: '#d4ecff', rim: '#ffffff', cut: '#eef8ff', crumbs: ['#ffffff', '#a2d2ff', '#ffd166', '#d4ecff'] },
    blind_latte_cup:  { c1: '#7d4c2b', c2: '#c99364', rim: '#fff7ec', cut: '#f0dec6', crumbs: ['#fff7ec', '#c99364', '#6b3a1e', '#ffd166'] },

    gold_dumpling:      { c1: '#d69828', c2: '#ffe294', rim: '#fff9e6', cut: '#f2b890', crumbs: ['#ffe294', '#fff9e6', '#c85a32', '#70b868'] },
    tanghulu_skewer:    { c1: '#a81820', c2: '#e8383c', rim: '#fff2f0', cut: '#ffd4c2', crumbs: ['#e8383c', '#ffffff', '#ffd166', '#ff8c7a'] },
    lucky_ingot_cake:   { c1: '#c48410', c2: '#ffda57', rim: '#fffbe0', cut: '#ffefb0', crumbs: ['#ffda57', '#fffbe0', '#d9382c', '#f5a623'] },
    lantern_pastry:     { c1: '#a81822', c2: '#e6393c', rim: '#ffeb99', cut: '#ffd999', crumbs: ['#e6393c', '#ffd166', '#ffffff', '#ff9944'] },
    lion_cookie:        { c1: '#b82422', c2: '#f2ad35', rim: '#fff6da', cut: '#ffe3a3', crumbs: ['#f5b83d', '#e6393c', '#ffffff', '#52b788'] },
    eight_treasure_rice:{ c1: '#d9ccb4', c2: '#fffaf0', rim: '#ffffff', cut: '#f5ead6', crumbs: ['#fffaf0', '#c82d3e', '#52b788', '#ffd166'] },
    braised_pork_hock:  { c1: '#6e2214', c2: '#b84628', rim: '#ffe6d4', cut: '#e89878', crumbs: ['#b84628', '#ffe6d4', '#ffd166', '#6e2214'] },
    reunion_platter:    { c1: '#9c1c24', c2: '#d9383c', rim: '#ffd97a', cut: '#ffe8b8', crumbs: ['#ffd166', '#e6393c', '#74c69d', '#ffffff'] },
    fortune_cat_cake:   { c1: '#e0d2bc', c2: '#fffcf5', rim: '#ffffff', cut: '#f7d894', crumbs: ['#ffffff', '#e6393c', '#ffd166', '#f7d894'] },
    spring_roll_tower:  { c1: '#b86814', c2: '#f2b844', rim: '#fff5d6', cut: '#ffe29a', crumbs: ['#f2b844', '#fff5d6', '#70b868', '#b86814'] },
    lava_heart_choco:   { c1: '#591c22', c2: '#c93852', rim: '#ffe8ee', cut: '#3b1518', crumbs: ['#ff87a2', '#ffd166', '#591c22', '#ffffff'] },
    blind_red_packet:   { c1: '#a81420', c2: '#e02832', rim: '#ffe07a', cut: '#ffd97a', crumbs: ['#ffd166', '#e02832', '#ffffff', '#ff9944'] },
    blind_fu_cookie:    { c1: '#b81a24', c2: '#e8383c', rim: '#ffe68a', cut: '#ffe29a', crumbs: ['#ffd166', '#e8383c', '#fff7cc', '#ff8c52'] },
    blind_firecracker:  { c1: '#b01822', c2: '#ec3b3e', rim: '#ffe588', cut: '#f5d28c', crumbs: ['#ffd166', '#ec3b3e', '#ffffff', '#ff9f43'] }
  };

  function paintExtraArt(ctx, itemId, cx, cy, drawSparkleStar, drawRoundedRect) {
    if (itemId === 'butter_croissant') {
      var folds = [
        [[-108, -74], [-126, -12], [-108, 62]],
        [[-52, -108], [-64, -22], [-48, 34]],
        [[4, -116], [10, -24], [6, 26]],
        [[58, -104], [68, -20], [54, 38]],
        [[110, -70], [126, -8], [108, 64]]
      ];
      ctx.lineCap = 'round';
      for (var fi = 0; fi < folds.length; fi++) {
        var fp = folds[fi];
        ctx.strokeStyle = 'rgba(116, 48, 8, 0.56)';
        ctx.lineWidth = 7.5;
        ctx.beginPath(); ctx.moveTo(cx + fp[0][0], cy + fp[0][1]); ctx.quadraticCurveTo(cx + fp[1][0], cy + fp[1][1], cx + fp[2][0], cy + fp[2][1]); ctx.stroke();
        ctx.strokeStyle = 'rgba(255, 236, 184, 0.62)';
        ctx.lineWidth = 2.8;
        ctx.beginPath(); ctx.moveTo(cx + fp[0][0] + 5, cy + fp[0][1] + 2); ctx.quadraticCurveTo(cx + fp[1][0] + 5, cy + fp[1][1] + 2, cx + fp[2][0] + 5, cy + fp[2][1] + 2); ctx.stroke();
      }
      ctx.fillStyle = 'rgba(148, 66, 12, 0.32)';
      ctx.beginPath(); ctx.ellipse(cx, cy - 84, 62, 22, -0.05, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255, 250, 230, 0.50)';
      ctx.beginPath(); ctx.ellipse(cx - 12, cy - 66, 56, 16, -0.1, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(cx + 76, cy - 30, 32, 11, 0.42, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(cx - 78, cy - 28, 30, 11, -0.45, 0, Math.PI * 2); ctx.fill();
      var flakes = [[-54,-52],[-16,-40],[24,-54],[64,-12],[-88,8],[96,24],[8,-12],[-34,4],[42,10]];
      ctx.fillStyle = 'rgba(255, 245, 212, 0.78)';
      for (var fl = 0; fl < flakes.length; fl++) {
        ctx.beginPath(); ctx.ellipse(cx + flakes[fl][0], cy + flakes[fl][1], 4.5, 2.2, fl * 0.6, 0, Math.PI * 2); ctx.fill();
      }
      return true;
    }
    if (itemId === 'basque_cake') {
      // Caramelized blistered burnt top + parchment collar pleats + molten custard core + fresh berry & mint
      ctx.fillStyle = 'rgba(34, 14, 6, 0.72)';
      ctx.beginPath(); ctx.ellipse(cx, cy - 42, 128, 68, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(255, 232, 190, 0.42)';
      ctx.lineWidth = 3;
      for (var bp = -112; bp <= 112; bp += 32) {
        ctx.beginPath(); ctx.moveTo(cx + bp, cy - 118); ctx.lineTo(cx + bp * 0.9, cy - 72); ctx.stroke();
      }
      ctx.fillStyle = '#fff1c9';
      ctx.beginPath(); ctx.ellipse(cx, cy + 48, 122, 54, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255, 210, 118, 0.55)';
      ctx.beginPath(); ctx.ellipse(cx - 12, cy + 54, 82, 28, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#d62839';
      ctx.beginPath(); ctx.arc(cx + 24, cy - 46, 15, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#2d8a4e';
      ctx.beginPath(); ctx.ellipse(cx + 46, cy - 56, 16, 8, -0.4, 0, Math.PI * 2); ctx.fill();
      return true;
    }
    if (itemId === 'creme_brulee') {
      ctx.fillStyle = 'rgba(138, 62, 10, 0.34)';
      ctx.beginPath(); ctx.ellipse(cx - 28, cy - 26, 78, 42, -0.2, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(120, 52, 8, 0.62)';
      ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(cx - 96, cy - 24); ctx.lineTo(cx - 12, cy + 8); ctx.lineTo(cx + 76, cy - 22); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 12, cy + 8); ctx.lineTo(cx + 22, cy + 78); ctx.stroke();
      ctx.fillStyle = 'rgba(255, 252, 232, 0.56)';
      ctx.beginPath(); ctx.ellipse(cx - 56, cy - 42, 42, 14, -0.3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#d62839';
      ctx.beginPath(); ctx.arc(cx + 14, cy - 28, 18, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#38a169';
      ctx.beginPath(); ctx.ellipse(cx + 38, cy - 42, 16, 8, -0.45, 0, Math.PI * 2); ctx.fill();
      return true;
    }
    if (itemId === 'cinnamon_pie') {
      ctx.fillStyle = 'rgba(126, 52, 14, 0.45)';
      ctx.beginPath(); ctx.arc(cx, cy, 126, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(255, 232, 182, 0.80)';
      ctx.lineWidth = 11;
      for (var p = -100; p <= 100; p += 48) {
        ctx.beginPath(); ctx.moveTo(cx + p - 60, cy - 120); ctx.lineTo(cx + p + 60, cy + 120); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx + p + 60, cy - 120); ctx.lineTo(cx + p - 60, cy + 120); ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(138, 62, 12, 0.42)';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(cx, cy, 128, 0, Math.PI * 2); ctx.stroke();
      return true;
    }
    if (itemId === 'mont_blanc') {
      ctx.strokeStyle = 'rgba(235, 194, 140, 0.64)';
      ctx.lineWidth = 4.2;
      for (var y = -68; y <= 116; y += 14) {
        ctx.beginPath();
        ctx.moveTo(cx - 134, cy + y);
        ctx.quadraticCurveTo(cx, cy + y + 14, cx + 134, cy + y - 4);
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(255, 252, 245, 0.62)';
      for (var ps = -68; ps <= 68; ps += 22) {
        ctx.beginPath(); ctx.arc(cx + ps, cy - 28 + Math.abs(ps) * 0.4, 3, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = '#5c2c12';
      ctx.beginPath(); ctx.arc(cx, cy - 124, 24, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.68)';
      ctx.beginPath(); ctx.arc(cx - 7, cy - 132, 6, 0, Math.PI * 2); ctx.fill();
      return true;
    }
    if (itemId === 'berry_shortcake') {
      ctx.fillStyle = '#f2c88c';
      ctx.fillRect(cx - 156, cy - 26, 312, 34);
      ctx.fillRect(cx - 156, cy + 48, 312, 34);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(cx - 150, cy - 28); ctx.lineTo(cx + 150, cy - 28); ctx.stroke();
      ctx.fillStyle = '#e63946';
      var sb = [[-76, -112], [44, -118], [-44, 18], [52, 18], [0, -108]];
      for (var i = 0; i < sb.length; i++) {
        ctx.beginPath(); ctx.arc(cx + sb[i][0], cy + sb[i][1], 17, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(255, 232, 236, 0.72)';
        ctx.beginPath(); ctx.arc(cx + sb[i][0] - 4, cy + sb[i][1] - 4, 4.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#e63946';
      }
      return true;
    }
    if (itemId === 'matcha_crepe') {
      ctx.strokeStyle = 'rgba(255, 252, 232, 0.78)';
      ctx.lineWidth = 3.5;
      for (var my = -84; my <= 112; my += 13) {
        ctx.beginPath(); ctx.moveTo(cx - 160, cy + my); ctx.lineTo(cx + 160, cy + my - 8); ctx.stroke();
      }
      ctx.fillStyle = 'rgba(25, 72, 32, 0.35)';
      ctx.fillRect(cx - 160, cy - 118, 320, 32);
      return true;
    }
    if (itemId === 'brioche_toast') {
      ctx.strokeStyle = 'rgba(138, 76, 18, 0.45)';
      ctx.lineWidth = 4;
      for (var gx = -70; gx <= 70; gx += 46) {
        ctx.beginPath(); ctx.moveTo(cx + gx, cy - 90); ctx.lineTo(cx + gx, cy + 100); ctx.stroke();
      }
      for (var gy = -50; gy <= 80; gy += 44) {
        ctx.beginPath(); ctx.moveTo(cx - 108, cy + gy); ctx.lineTo(cx + 108, cy + gy); ctx.stroke();
      }
      ctx.fillStyle = 'rgba(255, 224, 102, 0.42)';
      ctx.beginPath(); ctx.ellipse(cx, cy + 4, 52, 38, 0.1, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff099';
      drawRoundedRect(ctx, cx - 30, cy - 22, 60, 44, 8); ctx.fill();
      return true;
    }
    if (itemId === 'tiramisu_block') {
      ctx.fillStyle = '#f8ebd2';
      ctx.fillRect(cx - 162, cy - 22, 324, 46);
      ctx.fillRect(cx - 162, cy + 56, 324, 34);
      ctx.fillStyle = 'rgba(62, 28, 12, 0.62)';
      for (var td = -126; td <= 126; td += 24) {
        ctx.beginPath(); ctx.arc(cx + td, cy - 68 + (td % 2 ? 12 : -8), 5.5, 0, Math.PI * 2); ctx.fill();
      }
      return true;
    }
    if (itemId === 'truffle_scone') {
      ctx.strokeStyle = 'rgba(72, 42, 18, 0.58)';
      ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(cx - 140, cy + 12); ctx.quadraticCurveTo(cx, cy - 12, cx + 140, cy + 18); ctx.stroke();
      ctx.fillStyle = '#fff8ec';
      ctx.beginPath(); ctx.ellipse(cx - 14, cy - 58, 58, 34, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#c83e4d';
      ctx.beginPath(); ctx.arc(cx + 8, cy - 58, 22, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.65)';
      ctx.beginPath(); ctx.arc(cx + 2, cy - 64, 5, 0, Math.PI * 2); ctx.fill();
      return true;
    }
    if (itemId === 'hot_cocoa_mug') {
      ctx.fillStyle = '#4e2715';
      ctx.fillRect(cx - 128, cy - 134, 212, 66);
      ctx.fillStyle = '#fffaf2';
      drawRoundedRect(ctx, cx - 86, cy - 124, 42, 32, 9); ctx.fill();
      drawRoundedRect(ctx, cx - 32, cy - 118, 42, 32, 9); ctx.fill();
      drawRoundedRect(ctx, cx + 22, cy - 124, 42, 32, 9); ctx.fill();
      ctx.strokeStyle = 'rgba(255, 224, 130, 0.55)';
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(cx - 120, cy + 12); ctx.lineTo(cx + 80, cy + 12); ctx.stroke();
      drawSparkleStar(cx - 20, cy + 54, 18, '#ffd166');
      return true;
    }
    if (itemId === 'blind_caramel_star' || itemId === 'blind_snow_wafer' || itemId === 'blind_latte_cup') {
      ctx.strokeStyle = 'rgba(255, 250, 232, 0.72)';
      ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(cx, cy, 48, 0, Math.PI * 2); ctx.stroke();
      drawSparkleStar(cx, cy, 24, '#ffffff');
      drawSparkleStar(cx - 56, cy - 36, 12, '#ffe58f');
      drawSparkleStar(cx + 54, cy + 38, 12, '#ffe58f');
      return true;
    }

    // --- Lunar New Year (high-craft culinary art!) ---
    if (itemId === 'gold_dumpling') {
      // Plump hand-pleated potsticker: curved crescent dough rim, scalloped arch folds, seared lacy golden belly & scallion garnish
      ctx.fillStyle = 'rgba(255, 250, 228, 0.56)';
      ctx.beginPath(); ctx.ellipse(cx, cy - 42, 138, 66, 0, Math.PI, Math.PI * 2); ctx.fill();
      ctx.lineCap = 'round';
      // Scalloped hand-pinched crescent pleats (organic arcs, zero straight spokes!)
      for (var d = -124; d <= 124; d += 26) {
        var rNorm = d / 136;
        var arcTopY = -124 + rNorm * rNorm * 72;
        var bend = d < 0 ? -16 : 16;
        ctx.strokeStyle = 'rgba(154, 82, 12, 0.52)';
        ctx.lineWidth = 4.5;
        ctx.beginPath();
        ctx.moveTo(cx + d, cy + arcTopY);
        ctx.bezierCurveTo(cx + d + bend * 0.45, cy + arcTopY + 28, cx + d * 0.68 + bend * 0.2, cy - 36, cx + d * 0.52, cy - 12);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(255, 253, 240, 0.68)';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(cx + d + 3.5, cy + arcTopY + 3);
        ctx.bezierCurveTo(cx + d + bend * 0.45 + 3.5, cy + arcTopY + 30, cx + d * 0.68 + bend * 0.2 + 3, cy - 34, cx + d * 0.52 + 2.5, cy - 12);
        ctx.stroke();
      }
      // Curved pleated belly crease + golden crispy pan-seared crust
      ctx.strokeStyle = 'rgba(176, 98, 18, 0.42)';
      ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(cx - 132, cy + 16); ctx.quadraticCurveTo(cx, cy - 16, cx + 132, cy + 16); ctx.stroke();
      ctx.fillStyle = 'rgba(198, 96, 16, 0.64)';
      ctx.beginPath(); ctx.ellipse(cx, cy + 52, 124, 42, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(136, 52, 8, 0.36)';
      ctx.beginPath(); ctx.ellipse(cx + 8, cy + 58, 96, 26, 0.04, 0, Math.PI * 2); ctx.fill();
      var crisps = [[-82,46],[-38,60],[12,42],[64,58],[94,44],[-54,34],[42,68],[-8,64],[-18,48],[34,46]];
      ctx.fillStyle = 'rgba(255, 236, 178, 0.58)';
      for (var cr = 0; cr < crisps.length; cr++) {
        ctx.beginPath(); ctx.arc(cx + crisps[cr][0], cy + crisps[cr][1], 4.5 + (cr % 3) * 1.8, 0, Math.PI * 2); ctx.fill();
      }
      var scs = [[-46, 14], [18, 22], [58, 8], [-12, 34]];
      for (var sc = 0; sc < scs.length; sc++) {
        ctx.strokeStyle = '#2d8a4e';
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(cx + scs[sc][0], cy + scs[sc][1], 6, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.fillStyle = 'rgba(255, 252, 240, 0.58)';
      ctx.beginPath(); ctx.ellipse(cx - 34, cy - 10, 62, 15, -0.14, 0, Math.PI * 2); ctx.fill();
      return true;
    }
    if (itemId === 'tanghulu_skewer') {
      ctx.fillStyle = '#d9b06c';
      ctx.fillRect(cx - 12, cy + 96, 24, 76);
      var haws = [-124, -44, 38];
      for (var hi = 0; hi < haws.length; hi++) {
        ctx.fillStyle = 'rgba(130, 12, 16, 0.35)';
        ctx.beginPath(); ctx.arc(cx + 8, cy + haws[hi] + 10, 44, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(255, 248, 224, 0.78)';
        ctx.lineWidth = 4.5;
        ctx.beginPath(); ctx.arc(cx, cy + haws[hi], 42, -Math.PI * 0.78, -Math.PI * 0.12); ctx.stroke();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.90)';
        ctx.beginPath(); ctx.arc(cx - 18, cy + haws[hi] - 14, 8, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fff5cc';
        ctx.beginPath(); ctx.ellipse(cx + 14, cy + haws[hi] + 6, 4.5, 2.2, 0.5, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(cx - 8, cy + haws[hi] + 18, 4, 2, -0.4, 0, Math.PI * 2); ctx.fill();
      }
      return true;
    }
    if (itemId === 'lucky_ingot_cake') {
      ctx.fillStyle = 'rgba(255, 246, 178, 0.72)';
      ctx.beginPath(); ctx.ellipse(cx, cy - 58, 58, 38, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#a85a08';
      ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(cx - 126, cy + 8); ctx.quadraticCurveTo(cx, cy + 54, cx + 126, cy + 8); ctx.stroke();
      ctx.fillStyle = '#b81c22';
      ctx.beginPath(); ctx.arc(cx, cy + 58, 32, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#ffd966';
      ctx.lineWidth = 3.5;
      ctx.stroke();
      ctx.fillStyle = '#ffec99';
      ctx.font = '900 32px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('财', cx, cy + 70);
      return true;
    }
    if (itemId === 'lantern_pastry') {
      ctx.fillStyle = '#f5c23b';
      ctx.fillRect(cx - 56, cy - 166, 112, 42);
      ctx.fillRect(cx - 56, cy + 112, 112, 48);
      ctx.strokeStyle = 'rgba(255, 224, 128, 0.68)';
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.ellipse(cx, cy - 4, 78, 108, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx, cy - 4, 126, 104, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#ffd966';
      ctx.font = '900 48px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('福', cx, cy + 16);
      return true;
    }
    if (itemId === 'lion_cookie') {
      // Sculpted Cantonese Lion Dance Pastry: layered crimson/gold mane, arched brows, jewel medallion, expressive eyes, rosy cheeks & whisker curls
      ctx.fillStyle = 'rgba(154, 24, 24, 0.55)';
      ctx.beginPath(); ctx.ellipse(cx, cy - 92, 116, 48, 0, 0, Math.PI * 2); ctx.fill();
      // Scalloped golden mane tufts around forehead
      var tufts = [[-96,-110],[-54,-128],[0,-134],[54,-128],[96,-110]];
      for (var tf = 0; tf < tufts.length; tf++) {
        ctx.fillStyle = tf % 2 === 0 ? '#ffd166' : '#fff5d6';
        ctx.beginPath(); ctx.arc(cx + tufts[tf][0], cy + tufts[tf][1], 20, 0, Math.PI * 2); ctx.fill();
      }
      // Forehead mirror medallion + gold filigree rim
      ctx.fillStyle = '#d62828';
      ctx.beginPath(); ctx.arc(cx, cy - 78, 26, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#ffd166';
      ctx.lineWidth = 4.5;
      ctx.stroke();
      drawSparkleStar(cx, cy - 78, 13, '#fff6cc');
      // Sculpted arched white-gold lion brows
      ctx.strokeStyle = '#fff9ec';
      ctx.lineWidth = 10;
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(cx - 56, cy - 12, 38, Math.PI * 1.15, Math.PI * 1.82); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + 56, cy - 12, 38, Math.PI * 1.18, Math.PI * 1.85); ctx.stroke();
      // Expressive layered eyes + catchlights
      ctx.fillStyle = '#fffaf0';
      ctx.beginPath(); ctx.ellipse(cx - 54, cy - 6, 30, 26, -0.1, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(cx + 54, cy - 6, 30, 26, 0.1, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#7f1d1d';
      ctx.lineWidth = 3.5;
      ctx.stroke();
      ctx.fillStyle = '#1f1612';
      ctx.beginPath(); ctx.arc(cx - 48, cy - 4, 14, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(cx + 48, cy - 4, 14, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(cx - 53, cy - 10, 5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(cx + 43, cy - 10, 5, 0, Math.PI * 2); ctx.fill();
      // Rosy embroidered cheeks + green pompom nose + scalloped smiling jaw
      ctx.fillStyle = 'rgba(230, 57, 70, 0.45)';
      ctx.beginPath(); ctx.arc(cx - 96, cy + 36, 20, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(cx + 96, cy + 36, 20, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#2d8a4e';
      ctx.beginPath(); ctx.ellipse(cx, cy + 28, 26, 18, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.5)';
      ctx.beginPath(); ctx.arc(cx - 8, cy + 22, 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#7f1d1d';
      drawRoundedRect(ctx, cx - 64, cy + 56, 128, 44, 18); ctx.fill();
      ctx.fillStyle = '#fff7e0';
      for (var tx = -42; tx <= 42; tx += 28) {
        drawRoundedRect(ctx, cx + tx - 9, cy + 58, 18, 16, 4); ctx.fill();
      }
      ctx.strokeStyle = '#ffd166';
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(cx - 72, cy + 84, 14, 0.2, Math.PI * 1.4); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + 72, cy + 84, 14, -0.4, Math.PI * 0.9); ctx.stroke();
      return true;
    }
    if (itemId === 'eight_treasure_rice') {
      ctx.fillStyle = 'rgba(196, 174, 142, 0.35)';
      ctx.beginPath(); ctx.arc(cx, cy + 10, 124, 0, Math.PI * 2); ctx.fill();
      var gems = [[0, -64, '#c82d3e'], [-56, -24, '#52b788'], [56, -24, '#ffd166'], [-72, 42, '#c82d3e'], [0, 34, '#e07a22'], [72, 42, '#52b788'], [0, 96, '#c82d3e']];
      for (var gi = 0; gi < gems.length; gi++) {
        ctx.fillStyle = gems[gi][2];
        ctx.beginPath(); ctx.ellipse(cx + gems[gi][0], cy + gems[gi][1], 19, 13, gi * 0.4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.45)';
        ctx.beginPath(); ctx.arc(cx + gems[gi][0] - 5, cy + gems[gi][1] - 4, 4, 0, Math.PI * 2); ctx.fill();
      }
      return true;
    }
    if (itemId === 'braised_pork_hock') {
      ctx.fillStyle = 'rgba(72, 16, 8, 0.46)';
      ctx.beginPath(); ctx.ellipse(cx - 18, cy + 4, 134, 96, -0.06, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff5e4';
      ctx.beginPath(); ctx.ellipse(cx + 148, cy - 28, 24, 34, 0.28, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#e5c69e';
      ctx.beginPath(); ctx.ellipse(cx + 152, cy - 26, 11, 16, 0.28, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(255, 212, 164, 0.52)';
      ctx.lineWidth = 4.5;
      for (var py = -64; py <= 64; py += 28) {
        ctx.beginPath(); ctx.moveTo(cx - 122, cy + py); ctx.quadraticCurveTo(cx - 10, cy + py + 18, cx + 92, cy + py - 8); ctx.stroke();
      }
      ctx.fillStyle = 'rgba(255, 244, 226, 0.36)';
      ctx.beginPath(); ctx.ellipse(cx - 46, cy - 52, 74, 20, -0.22, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(cx + 28, cy + 16, 48, 12, -0.12, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#38a169';
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(cx - 44, cy - 12); ctx.lineTo(cx + 18, cy - 38); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 28, cy + 28); ctx.lineTo(cx + 34, cy + 8); ctx.stroke();
      return true;
    }
    if (itemId === 'reunion_platter') {
      // 6-compartment lacquer feast tray with sculpted dumplings, glazed prawns, egg rolls & bok choy
      ctx.fillStyle = '#7a1218';
      ctx.beginPath(); ctx.arc(cx, cy, 134, 0, Math.PI * 2); ctx.fill();
      var dishCols = ['#ffbe55', '#e85d3c', '#52b788', '#ffd166', '#f28482', '#f6bd60'];
      for (var a = 0; a < 6; a++) {
        var ra = (a / 6) * Math.PI * 2;
        var gx = cx + Math.cos(ra + 0.52) * 86;
        var gy = cy + Math.sin(ra + 0.52) * 86;
        ctx.fillStyle = dishCols[a];
        ctx.beginPath(); ctx.arc(gx, gy, 24, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.45)';
        ctx.beginPath(); ctx.arc(gx - 7, gy - 7, 6, 0, Math.PI * 2); ctx.fill();
      }
      ctx.strokeStyle = '#ffd97a';
      ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(cx, cy, 46, 0, Math.PI * 2); ctx.stroke();
      for (var s = 0; s < 6; s++) {
        var sa = (s / 6) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(sa) * 46, cy + Math.sin(sa) * 46);
        ctx.lineTo(cx + Math.cos(sa) * 145, cy + Math.sin(sa) * 145);
        ctx.stroke();
      }
      ctx.fillStyle = '#ffd166';
      ctx.beginPath(); ctx.arc(cx, cy, 34, 0, Math.PI * 2); ctx.fill();
      drawSparkleStar(cx, cy, 18, '#b81c22');
      return true;
    }
    if (itemId === 'fortune_cat_cake') {
      // Inner pink ears + red collar + gold bell + happy crescent eyes + whiskers + gold koban coin
      ctx.fillStyle = '#ffb3c1';
      ctx.beginPath(); ctx.moveTo(cx - 102, cy - 134); ctx.lineTo(cx - 64, cy - 102); ctx.lineTo(cx - 106, cy - 86); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(cx + 90, cy - 134); ctx.lineTo(cx + 52, cy - 102); ctx.lineTo(cx + 96, cy - 86); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#e6393c';
      ctx.fillRect(cx - 112, cy + 6, 224, 24);
      ctx.fillStyle = '#ffd166';
      ctx.beginPath(); ctx.arc(cx, cy + 32, 20, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#9c6614';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx - 14, cy + 34); ctx.lineTo(cx + 14, cy + 34); ctx.stroke();
      ctx.fillStyle = '#f5c23b';
      drawRoundedRect(ctx, cx - 34, cy + 66, 68, 56, 16); ctx.fill();
      ctx.strokeStyle = '#b87a14';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.strokeStyle = '#2b1c14';
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(cx - 42, cy - 38, 16, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + 42, cy - 38, 16, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
      ctx.fillStyle = '#ff94a8';
      ctx.beginPath(); ctx.arc(cx - 72, cy - 16, 13, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(cx + 72, cy - 16, 13, 0, Math.PI * 2); ctx.fill();
      return true;
    }
    if (itemId === 'spring_roll_tower') {
      ctx.strokeStyle = 'rgba(132, 62, 10, 0.58)';
      ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(cx - 156, cy - 10); ctx.lineTo(cx + 156, cy - 10); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 156, cy + 52); ctx.lineTo(cx + 156, cy + 52); ctx.stroke();
      ctx.fillStyle = 'rgba(255, 248, 212, 0.42)';
      ctx.fillRect(cx - 122, cy - 88, 244, 18);
      ctx.fillRect(cx - 122, cy + 8, 244, 18);
      ctx.fillRect(cx - 122, cy + 72, 244, 16);
      return true;
    }
    if (itemId === 'lava_heart_choco') {
      // Rich dark ganache drip + glossy raspberry coulis swirl + gold leaf flakes + strawberry half
      ctx.fillStyle = 'rgba(54, 12, 18, 0.52)';
      ctx.beginPath(); ctx.ellipse(cx, cy + 8, 118, 88, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(255, 168, 194, 0.72)';
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(cx - 98, cy - 42); ctx.quadraticCurveTo(cx - 12, cy - 10, cx + 82, cy - 64); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 76, cy + 16); ctx.quadraticCurveTo(cx + 8, cy + 44, cx + 72, cy - 4); ctx.stroke();
      ctx.fillStyle = 'rgba(255, 224, 234, 0.48)';
      ctx.beginPath(); ctx.ellipse(cx - 58, cy - 62, 38, 18, -0.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffd166';
      ctx.fillRect(cx + 26, cy - 48, 16, 12);
      ctx.fillRect(cx - 18, cy + 36, 14, 14);
      drawSparkleStar(cx + 48, cy - 42, 15, '#ffe58f');
      return true;
    }
    if (itemId === 'blind_red_packet') {
      // Embossed festive crimson pouch pastry with golden border, braided Chinese knot & diamond Fu seal (zero currency symbols)
      ctx.strokeStyle = '#ffd166';
      ctx.lineWidth = 5;
      ctx.strokeRect(cx - 102, cy - 142, 204, 282);
      ctx.beginPath(); ctx.moveTo(cx - 118, cy - 82); ctx.quadraticCurveTo(cx, cy - 14, cx + 118, cy - 82); ctx.stroke();
      // Decorative golden Chinese knot loops at top flap
      ctx.strokeStyle = '#ffe082';
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(cx - 18, cy - 48, 12, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + 18, cy - 48, 12, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy - 64); ctx.lineTo(cx, cy - 28); ctx.stroke();
      // Hanging tassel cords below seal
      ctx.strokeStyle = '#ffd166';
      ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(cx - 8, cy + 52); ctx.lineTo(cx - 16, cy + 98); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + 8, cy + 52); ctx.lineTo(cx + 16, cy + 98); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy + 54); ctx.lineTo(cx, cy + 108); ctx.stroke();
      // Diamond golden Fu seal medallion
      ctx.save();
      ctx.translate(cx, cy + 6);
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = '#ffd166';
      ctx.fillRect(-34, -34, 68, 68);
      ctx.strokeStyle = '#fff5cc';
      ctx.lineWidth = 3.5;
      ctx.strokeRect(-28, -28, 56, 56);
      ctx.restore();
      ctx.fillStyle = '#a81420';
      ctx.font = '900 36px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('福', cx, cy + 19);
      return true;
    }
    if (itemId === 'blind_fu_cookie') {
      ctx.strokeStyle = '#ffd166';
      ctx.lineWidth = 6;
      ctx.strokeRect(cx - 64, cy - 64, 128, 128);
      ctx.fillStyle = '#ffd97a';
      ctx.font = '900 62px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('福', cx, cy + 22);
      return true;
    }
    if (itemId === 'blind_firecracker') {
      // Bundled gold-wrapped firecracker rolls + braided fuse + festive gold bands + spark burst
      for (var bx = -58; bx <= 58; bx += 38) {
        ctx.strokeStyle = 'rgba(92, 10, 14, 0.55)';
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(cx + bx, cy - 148); ctx.lineTo(cx + bx, cy + 146); ctx.stroke();
      }
      ctx.fillStyle = '#ffd166';
      ctx.fillRect(cx - 98, cy - 116, 196, 22);
      ctx.fillRect(cx - 98, cy + 84, 196, 22);
      ctx.fillStyle = '#fff4c2';
      ctx.fillRect(cx - 86, cy - 110, 172, 6);
      ctx.fillRect(cx - 86, cy + 90, 172, 6);
      drawSparkleStar(cx, cy - 14, 26, '#ffe58f');
      drawSparkleStar(cx - 42, cy + 28, 12, '#ffffff');
      drawSparkleStar(cx + 42, cy - 52, 12, '#ffffff');
      return true;
    }
    return false;
  }

  var ALL_KNOWN_DISH_IDS = {};
  for (var sk in SEASONS) {
    if (!Object.prototype.hasOwnProperty.call(SEASONS, sk)) continue;
    var sd = SEASONS[sk].dishes;
    for (var si = 0; si < sd.length; si++) ALL_KNOWN_DISH_IDS[sd[si].id] = true;
  }

  var activeId = resolveSeasonId();
  var activeSeason = SEASONS[activeId] || SEASONS['2026_xmas_2027_nye'];

  global.SPLIT_SEASONS = {
    ACTIVE_ID: activeSeason.id,
    ACTIVE: activeSeason,
    SEASONS: SEASONS,
    ALL_SEASONS: [
      SEASONS['2026_xmas_2027_nye'],
      SEASONS['2027_winter_evergreen'],
      SEASONS['2027_lunar_new_year']
    ],
    EXTRA_SHAPES: EXTRA_SHAPES,
    EXTRA_PALETTES: EXTRA_PALETTES,
    ALL_KNOWN_DISH_IDS: ALL_KNOWN_DISH_IDS,
    paintExtraArt: paintExtraArt
  };
})(window);
