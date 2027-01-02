(function (root) {
  'use strict';

  var ASSET_LIST = [
    { key: 'diner_happy', file: 'sprites/diner_happy.png' },
    { key: 'diner_warm', file: 'sprites/diner_warm.png' },
    { key: 'bg_midnight_shop', file: 'bg_midnight_shop.jpg' },
    { key: 'pot_copper_9grid', file: 'pot_copper_9grid.png' },
    { key: 'broth_sichuan_red', file: 'broth_sichuan_red.jpg' },
    { key: 'broth_canton_gold', file: 'broth_canton_gold.jpg' },
    { key: 'broth_northeast_brass', file: 'broth_northeast_brass.jpg' },
    { key: 'broth_tomyum_amber', file: 'broth_tomyum_amber.jpg' },
    { key: 'reunion_mural', file: 'reunion_mural.jpg' },
    { key: 'tripe_raw', file: 'sprites/tripe_raw.png' },
    { key: 'tripe_crispy', file: 'sprites/tripe_crispy.png' },
    { key: 'beef_raw', file: 'sprites/beef_raw.png' },
    { key: 'beef_crispy', file: 'sprites/beef_crispy.png' },
    { key: 'aorta', file: 'sprites/aorta.png' },
    { key: 'duck_intestine', file: 'sprites/duck_intestine.png' },
    { key: 'shrimp_paste', file: 'sprites/shrimp_paste.png' },
    { key: 'lotus_root', file: 'sprites/lotus_root.png' },
    { key: 'corn', file: 'sprites/corn.png' },
    { key: 'enoki', file: 'sprites/enoki.png' },
    { key: 'tofu', file: 'sprites/tofu.png' },
    { key: 'beef_ball', file: 'sprites/beef_ball.png' },
    { key: 'noodle', file: 'sprites/noodle.png' },
    { key: 'tofu_roll', file: 'sprites/tofu_roll.png' },
    { key: 'garlic_stink', file: 'sprites/garlic_stink.png' },
    { key: 'chili_bomb', file: 'sprites/chili_bomb.png' },
    { key: 'plum_cup', file: 'sprites/plum_cup.png' },
    { key: 'spice_garnish', file: 'sprites/spice_garnish.png' },
    { key: 'lettuce', file: 'sprites/lettuce.png' },
    { key: 'duck_blood', file: 'sprites/duck_blood.png' },
    { key: 'ciba', file: 'sprites/ciba.png' },
    { key: 'spicy_beef', file: 'sprites/spicy_beef.png' },
    { key: 'chopsticks_player', file: 'sprites/chopsticks_player.png' },
    { key: 'chopsticks_rival', file: 'sprites/chopsticks_rival.png' },
    { key: 'chopsticks_gold', file: 'sprites/chopsticks_gold.png' },
    { key: 'ladle_brass', file: 'sprites/ladle_brass.png' },
    { key: 'sauce_oil', file: 'sprites/sauce_oil.png' },
    { key: 'sauce_sesame', file: 'sprites/sauce_sesame.png' },
    { key: 'sauce_shacha', file: 'sprites/sauce_shacha.png' },
    { key: 'sauce_dry', file: 'sprites/sauce_dry.png' },
    { key: 'rival_smug', file: 'sprites/rival_smug.png' },
    { key: 'rival_shocked', file: 'sprites/rival_shocked.png' },
    { key: 'rival_intern', file: 'sprites/rival_intern.png' },
    { key: 'rival_auntie', file: 'sprites/rival_auntie.png' },
    { key: 'rival_spicy', file: 'sprites/rival_spicy.png' },
    { key: 'rival_master', file: 'sprites/rival_master.png' }
  ];

  var BROTH_KEY_MAP = {
    sichuan_red: 'broth_sichuan_red',
    canton_gold: 'broth_canton_gold',
    northeast_brass: 'broth_northeast_brass',
    tomyum_amber: 'broth_tomyum_amber'
  };

  var SAUCE_KEY_MAP = {
    oil: 'sauce_oil',
    sesame: 'sauce_sesame',
    shacha: 'sauce_shacha',
    dry: 'sauce_dry'
  };

  var SAUCE_SPLASH_COLORS = {
    oil: ['#FFD86B', '#E5A93C', '#FFF4E0'],
    sesame: ['#E8C99B', '#C99B63', '#FFF4E0'],
    shacha: ['#8C4F2B', '#D9823B', '#FFD86B'],
    dry: ['#C8281B', '#FF6A2B', '#FFD86B']
  };

  var CHOPSTICK_KEY_MAP = {
    bamboo_starter: 'chopsticks_player',
    ebony_groove: 'chopsticks_player',
    red_lacquer_long: 'chopsticks_rival',
    silver_tip_calm: 'chopsticks_player',
    steel_brawl_twin: 'chopsticks_rival',
    jade_warm_ember: 'chopsticks_gold',
    bronze_whirl_master: 'chopsticks_gold',
    dragon_gold_saint: 'chopsticks_gold'
  };

  var BROTH_COLOR_FALLBACK = {
    sichuan_red: '#A62319',
    canton_gold: '#D99B29',
    northeast_brass: '#B87B32',
    tomyum_amber: '#CC5522'
  };

  var BROTH_IS_LIGHT = {
    sichuan_red: false,
    canton_gold: true,
    northeast_brass: true,
    tomyum_amber: false
  };

  var CELL_COORDS = [
    { idx: 0, zone: 'corner', cx: -0.62, cy: -0.62 },
    { idx: 1, zone: 'cross',  cx:  0.00, cy: -0.62 },
    { idx: 2, zone: 'corner', cx:  0.62, cy: -0.62 },
    { idx: 3, zone: 'cross',  cx: -0.62, cy:  0.00 },
    { idx: 4, zone: 'center', cx:  0.00, cy:  0.00 },
    { idx: 5, zone: 'cross',  cx:  0.62, cy:  0.00 },
    { idx: 6, zone: 'corner', cx: -0.62, cy:  0.62 },
    { idx: 7, zone: 'cross',  cx:  0.00, cy:  0.62 },
    { idx: 8, zone: 'corner', cx:  0.62, cy:  0.62 }
  ];

  // Visual inner centers kept strictly inside potRadius * 0.78 for corner highlight cues
  var VISUAL_CELL_CENTERS = [
    { cx: -0.51, cy: -0.51 },
    { cx:  0.00, cy: -0.55 },
    { cx:  0.51, cy: -0.51 },
    { cx: -0.55, cy:  0.00 },
    { cx:  0.00, cy:  0.00 },
    { cx:  0.55, cy:  0.00 },
    { cx: -0.51, cy:  0.51 },
    { cx:  0.00, cy:  0.55 },
    { cx:  0.51, cy:  0.51 }
  ];

  var QUADRANT_CENTERS = [
    [-0.31, -0.31],
    [ 0.31, -0.31],
    [-0.31,  0.31],
    [ 0.31,  0.31]
  ];

  var MAX_PARTICLES = 160;
  var MAX_POPUPS = 24;
  var MAX_RINGS = 22;
  var MAX_BUBBLES = 54;
  var MAX_STEAM = 20;
  var MAX_SNOW = 32;
  var MAX_SPECKS = 14;
  var MAX_EMBERS = 28;
  var MAX_FLIGHTS = 12;

  function clamp(v, lo, hi) {
    if (v !== v) { return lo; }
    if (v < lo) { return lo; }
    if (v > hi) { return hi; }
    return v;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function getLocale() {
    if (root && root.HOTPOT_LOCALE) { return root.HOTPOT_LOCALE; }
    return { ui: { states: {}, hud: {} }, SAUCES: [], BROTHS: [], RIVALS: [] };
  }

  function getSafeCell(idx) {
    var c = clamp(Math.floor(idx || 0), 0, 8);
    return CELL_COORDS[c];
  }

  function getCellAt(nx, ny) {
    var col = nx < -0.31 ? 0 : (nx > 0.31 ? 2 : 1);
    var row = ny < -0.31 ? 0 : (ny > 0.31 ? 2 : 1);
    return row * 3 + col;
  }

  function getFontFamily() {
    return '"PingFang SC","Hiragino Sans GB","Microsoft YaHei","Noto Sans SC",system-ui,-apple-system,sans-serif';
  }

  function drawRoundRectPath(ctx, x, y, w, h, r) {
    var rad = Math.min(r, w * 0.5, h * 0.5);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
    ctx.lineTo(x + w, y + h - rad);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    ctx.lineTo(x + rad, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
  }

  function makeRadialStamp(size, innerRgba, midRgba, outerRgba) {
    if (typeof document === 'undefined' || !document.createElement) {
      return null;
    }
    var c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    var g = c.getContext('2d');
    if (!g) { return null; }
    var half = size * 0.5;
    var grad = g.createRadialGradient(half, half, 0, half, half, half);
    grad.addColorStop(0, innerRgba);
    grad.addColorStop(0.45, midRgba);
    grad.addColorStop(1, outerRgba);
    g.fillStyle = grad;
    g.fillRect(0, 0, size, size);
    return c;
  }

  function makeSteamCurlStamp() {
    if (typeof document === 'undefined' || !document.createElement) {
      return null;
    }
    var c = document.createElement('canvas');
    c.width = 96;
    c.height = 128;
    var g = c.getContext('2d');
    if (!g) { return null; }
    var grad = g.createRadialGradient(48, 64, 4, 48, 64, 52);
    grad.addColorStop(0, 'rgba(255,244,224,0.34)');
    grad.addColorStop(0.55, 'rgba(255,238,210,0.12)');
    grad.addColorStop(1, 'rgba(255,238,210,0)');
    g.fillStyle = grad;
    g.save();
    g.translate(48, 64);
    g.scale(0.68, 1.15);
    g.beginPath();
    g.arc(0, 0, 44, 0, Math.PI * 2);
    g.fill();
    g.restore();
    return c;
  }

  var TRAILING_PUNCT_RE = /^[\uff01\u3002\uff0c\u3001\uff1f\uff1a\uff1b\uff09\u300b\u3011\u300d\u300f\u201d\u2019\u2026!?,.:;)\]]+$/;

  function wrapLines(ctx, text, maxWidth, maxLines) {
    var s = String(text || '');
    if (!s) { return []; }
    var rawWords = s.indexOf(' ') !== -1 ? s.split(' ') : null;
    var lines = [];
    var cur = '';
    var i;

    if (rawWords && rawWords.length > 1) {
      var words = [];
      for (i = 0; i < rawWords.length; i += 1) {
        var rw = rawWords[i];
        if (!rw) { continue; }
        if (words.length > 0 && TRAILING_PUNCT_RE.test(rw)) {
          words[words.length - 1] += rw;
        } else {
          words.push(rw);
        }
      }
      for (i = 0; i < words.length; i += 1) {
        var next = cur ? (cur + ' ' + words[i]) : words[i];
        if (ctx.measureText(next).width > maxWidth && cur) {
          lines.push(cur);
          cur = words[i];
          if (lines.length >= maxLines - 1) {
            break;
          }
        } else {
          cur = next;
        }
      }
      if (i < words.length - 1) {
        for (i = i + 1; i < words.length; i += 1) {
          cur += ' ' + words[i];
        }
      }
      if (cur) { lines.push(cur); }
    } else {
      var tokens = [];
      var re = /[A-Za-z0-9']+|[\s\S]/g;
      var m;
      while ((m = re.exec(s)) !== null) {
        var seg = m[0];
        if (tokens.length > 0 && TRAILING_PUNCT_RE.test(seg)) {
          tokens[tokens.length - 1] += seg;
        } else {
          tokens.push(seg);
        }
      }
      var ti;
      for (ti = 0; ti < tokens.length; ti += 1) {
        var tok = tokens[ti];
        var test = cur + tok;
        if (ctx.measureText(test).width > maxWidth && cur) {
          lines.push(cur);
          cur = tok;
          if (lines.length >= maxLines - 1) {
            cur = tokens.slice(ti).join('');
            break;
          }
        } else {
          cur = test;
        }
      }
      if (cur) { lines.push(cur); }
    }

    if (lines.length > maxLines) {
      lines = lines.slice(0, maxLines);
    }
    var lastIdx = lines.length - 1;
    if (lastIdx >= 0 && ctx.measureText(lines[lastIdx]).width > maxWidth) {
      var trimmed = lines[lastIdx];
      while (trimmed.length > 2 && ctx.measureText(trimmed + '...').width > maxWidth) {
        trimmed = trimmed.slice(0, trimmed.length - 1);
      }
      lines[lastIdx] = trimmed + '...';
    }
    return lines;
  }

  function createRenderer(canvas, opts) {
    var options = opts || {};
    var assetBase = options.assetBase || './assets/';
    if (assetBase.charAt(assetBase.length - 1) !== '/') {
      assetBase += '/';
    }

    var ctx = canvas ? canvas.getContext('2d') : null;
    var assets = {};
    var loadedCount = 0;
    var totalCount = ASSET_LIST.length;
    var ready = false;
    var destroyed = false;
    var pausedDraw = false;
    var hoverCell = -1;

    // Detect prefers-reduced-motion gracefully
    var reducedMotion = false;
    var mql = null;
    function syncReducedMotion() {
      if (mql) {
        reducedMotion = Boolean(mql.matches);
      }
    }
    if (root && typeof root.matchMedia === 'function') {
      try {
        mql = root.matchMedia('(prefers-reduced-motion: reduce)');
        syncReducedMotion();
        if (typeof mql.addEventListener === 'function') {
          mql.addEventListener('change', syncReducedMotion);
        } else if (typeof mql.addListener === 'function') {
          mql.addListener(syncReducedMotion);
        }
      } catch (e) {
        reducedMotion = false;
      }
    }

    // Init-only cached radial stamps (zero per-frame canvas allocations)
    var glowStamps = {
      amber: makeRadialStamp(128, 'rgba(255,212,110,0.82)', 'rgba(246,164,54,0.28)', 'rgba(246,164,54,0)'),
      gold: makeRadialStamp(128, 'rgba(255,242,175,0.88)', 'rgba(255,204,72,0.34)', 'rgba(255,180,40,0)'),
      crimson: makeRadialStamp(128, 'rgba(255,105,60,0.78)', 'rgba(200,40,27,0.30)', 'rgba(200,40,27,0)'),
      chiliFog: makeRadialStamp(160, 'rgba(215,42,24,0.68)', 'rgba(175,24,14,0.44)', 'rgba(110,12,8,0)'),
      ice: makeRadialStamp(128, 'rgba(205,248,255,0.84)', 'rgba(92,198,238,0.36)', 'rgba(60,160,220,0)'),
      shadow: makeRadialStamp(128, 'rgba(18,10,6,0.66)', 'rgba(18,10,6,0.28)', 'rgba(18,10,6,0)'),
      steam: makeSteamCurlStamp(),
      green: makeRadialStamp(96, 'rgba(170,226,88,0.65)', 'rgba(120,178,52,0.25)', 'rgba(120,178,52,0)'),
      feverRim: makeRadialStamp(160, 'rgba(255,216,107,0.42)', 'rgba(246,154,40,0.16)', 'rgba(246,154,40,0)')
    };

    // Init/resize/broth-change offscreen caches (eliminates per-frame gradients & clips!)
    var bgCacheCanvas = null;
    var bgCacheValid = false;
    var brothCacheCanvas = null;
    var brothCacheId = '';
    var brothCacheSize = 0;
    var portraitMaskCache = {};

    var dpr = 1;
    var lastResizeArgs = { w: 390, h: 844, safeInsets: {} };
    var layout = {
      width: 390,
      height: 844,
      isLandscape: false,
      isHalfScreen: false,
      isDesktop: false,
      isLocal2P: false,
      safeTop: 54,
      safeBottom: 16,
      safeLeft: 0,
      safeRight: 0,
      orderBarBottom: 0,
      potCx: 195,
      potCy: 460,
      potRadius: 132,
      potImgSize: 396,
      brothRadius: 124,
      bgDx: 0,
      bgDy: 0,
      bgDw: 390,
      bgDh: 844,
      bowlRect: { x: 18, y: 630, w: 86, h: 86 },
      plumRect: { x: 286, y: 630, w: 86, h: 86 },
      p2BowlRect: { x: 18, y: 120, w: 62, h: 62 },
      p2PlumRect: { x: 310, y: 120, w: 62, h: 62 },
      dinerCenter: { x: 64, y: 242, size: 84 },
      rivalCenter: { x: 326, y: 242, size: 84 }
    };

    // Runtime visual state
    var time = 0;
    var brothAngle = 0;
    var hitstopTimer = 0;
    var flashAlpha = 0;
    var flashColor = '#FFD86B';
    var shakeMag = 0;
    var shakeX = 0;
    var shakeY = 0;
    var feverBlend = 0;
    var chiliFogBlend = 0;

    // Portrait & bowl squash animation states
    var dinerMood = 'warm';
    var dinerMoodTimer = 0;
    var dinerBounce = 0;
    var rivalMood = 'smug';
    var rivalMoodTimer = 0;
    var rivalBounce = 0;
    var rivalSweatTimer = 0;
    var bowlBounce = 0;
    var rivalBowlBounce = 0;

    // Speech bubbles
    var bubbles = {
      player: null,
      rival: null
    };

    // Skill animations
    var ladleAnim = null;
    var plumAnim = null;
    var garlicAnim = null;
    var chiliBurstTimer = 0;

    // Pre-allocated / capped pools
    var particles = [];
    var popups = [];
    var rings = [];
    var flights = [];
    var cellBubbles = [];
    var steamWisps = [];
    var snowflakes = [];
    var specks = [];
    var embers = [];
    var dripTimer = 0;

    var i;
    for (i = 0; i < MAX_BUBBLES; i += 1) {
      var ci = i % 9;
      cellBubbles.push({
        cellIdx: ci,
        ox: (Math.random() - 0.5) * 0.36,
        oy: (Math.random() - 0.5) * 0.36,
        age: Math.random(),
        life: 0.48 + Math.random() * 0.62,
        maxR: 0.028 + Math.random() * 0.042
      });
    }
    for (i = 0; i < MAX_STEAM; i += 1) {
      steamWisps.push({
        nx: (Math.random() - 0.5) * 1.25,
        ny: (Math.random() - 0.5) * 1.15,
        age: Math.random(),
        life: 1.8 + Math.random() * 1.6,
        size: 0.36 + Math.random() * 0.36,
        drift: (Math.random() - 0.5) * 0.42,
        phase: Math.random() * Math.PI * 2
      });
    }
    for (i = 0; i < MAX_SNOW; i += 1) {
      snowflakes.push({
        u: 0.04 + Math.random() * 0.92,
        v: 0.04 + Math.random() * 0.92,
        r: 1.2 + Math.random() * 2.3,
        speed: 0.09 + Math.random() * 0.13,
        sway: 0.4 + Math.random() * 1.1,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.34 + Math.random() * 0.48
      });
    }
    for (i = 0; i < MAX_SPECKS; i += 1) {
      specks.push({
        angle: Math.random() * Math.PI * 2,
        radius: 0.20 + Math.random() * 0.64,
        speed: (0.04 + Math.random() * 0.055) * (Math.random() < 0.5 ? 1 : -1),
        kind: i % 3,
        rot: Math.random() * Math.PI * 2,
        scale: 0.78 + Math.random() * 0.52
      });
    }
    for (i = 0; i < MAX_EMBERS; i += 1) {
      embers.push({
        u: Math.random(),
        v: Math.random(),
        speed: 0.16 + Math.random() * 0.22,
        size: 2.0 + Math.random() * 3.4,
        phase: Math.random() * Math.PI * 2
      });
    }

    var lastSnapshot = null;

    function isImgUsable(img) {
      return Boolean(img && img.complete && img.naturalWidth > 0);
    }

    function getImg(key) {
      if (!key) { return null; }
      var im = assets[key];
      return isImgUsable(im) ? im : null;
    }

    // ---- Static Offscreen Caches (init / resize / broth-change ONLY) ----

    function buildBgCache() {
      if (typeof document === 'undefined' || !document.createElement) { return; }
      var cw = Math.max(1, Math.round(layout.width * dpr));
      var ch = Math.max(1, Math.round(layout.height * dpr));
      if (!bgCacheCanvas) {
        bgCacheCanvas = document.createElement('canvas');
      }
      if (bgCacheCanvas.width !== cw || bgCacheCanvas.height !== ch) {
        bgCacheCanvas.width = cw;
        bgCacheCanvas.height = ch;
      }
      var g = bgCacheCanvas.getContext('2d');
      if (!g) { return; }
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, layout.width, layout.height);

      var bg = getImg('bg_midnight_shop');
      if (layout.bgDx > 1) {
        // Smooth warm walnut/lantern gradient vignette wings (zero harsh flat bars!)
        var wingGrad = g.createLinearGradient(0, 0, 0, layout.height);
        wingGrad.addColorStop(0, '#111B2D');
        wingGrad.addColorStop(0.24, '#241711');
        wingGrad.addColorStop(0.50, '#362115');
        wingGrad.addColorStop(0.76, '#26160F');
        wingGrad.addColorStop(1, '#180D08');
        g.fillStyle = wingGrad;
        g.fillRect(0, 0, layout.width, layout.height);

        // Soft ambient mirrored bleed of shop edges for painterly continuity
        if (bg) {
          g.save();
          g.globalAlpha = 0.24;
          var bleedW = layout.bgDx + 18;
          g.translate(layout.bgDx, layout.bgDy);
          g.scale(-1, 1);
          g.drawImage(bg, 0, 0, bg.naturalWidth * 0.35, bg.naturalHeight, 0, 0, bleedW, layout.bgDh);
          g.restore();

          g.save();
          g.globalAlpha = 0.24;
          var rStart = layout.bgDx + layout.bgDw;
          var rBleedW = layout.width - rStart + 18;
          g.translate(rStart + rBleedW, layout.bgDy);
          g.scale(-1, 1);
          g.drawImage(bg, bg.naturalWidth * 0.65, 0, bg.naturalWidth * 0.35, bg.naturalHeight, 0, 0, rBleedW, layout.bgDh);
          g.restore();
        }

        // Subtle horizontal wainscoting warm light wash across wings
        var ledgeY = layout.bgDy + layout.bgDh * 0.285;
        var tableY = layout.bgDy + layout.bgDh * 0.492;
        g.fillStyle = 'rgba(72,44,27,0.34)';
        g.fillRect(0, ledgeY, layout.width, Math.max(0, tableY - ledgeY));
        g.strokeStyle = 'rgba(246,196,83,0.12)';
        g.lineWidth = 1.5;
        g.beginPath();
        g.moveTo(0, ledgeY); g.lineTo(layout.width, ledgeY);
        g.moveTo(0, tableY); g.lineTo(layout.width, tableY);
        g.stroke();

        // Soft edge vignette darkening wings gracefully toward outer edges
        var leftVig = g.createLinearGradient(0, 0, Math.max(60, layout.bgDx + 28), 0);
        leftVig.addColorStop(0, 'rgba(10,7,12,0.72)');
        leftVig.addColorStop(0.76, 'rgba(18,11,8,0.22)');
        leftVig.addColorStop(1, 'rgba(18,11,8,0)');
        g.fillStyle = leftVig;
        g.fillRect(0, 0, layout.bgDx + 28, layout.height);

        var rightVig = g.createLinearGradient(layout.width, 0, Math.min(layout.width - 60, layout.bgDx + layout.bgDw - 28), 0);
        rightVig.addColorStop(0, 'rgba(10,7,12,0.72)');
        rightVig.addColorStop(0.76, 'rgba(18,11,8,0.22)');
        rightVig.addColorStop(1, 'rgba(18,11,8,0)');
        g.fillStyle = rightVig;
        g.fillRect(layout.bgDx + layout.bgDw - 28, 0, layout.width - layout.bgDx - layout.bgDw + 28, layout.height);
      }

      if (bg) {
        g.drawImage(bg, layout.bgDx, layout.bgDy, layout.bgDw, layout.bgDh);
      } else {
        var grad = g.createLinearGradient(0, 0, 0, layout.height);
        grad.addColorStop(0, '#162238');
        grad.addColorStop(0.32, '#2B1F1B');
        grad.addColorStop(1, '#24140D');
        g.fillStyle = grad;
        g.fillRect(0, 0, layout.width, layout.height);
      }

      // Feathered side seam blending between central booth art and ambient wings
      if (layout.bgDx > 1) {
        var seamL = g.createLinearGradient(layout.bgDx - 20, 0, layout.bgDx + 34, 0);
        seamL.addColorStop(0, 'rgba(26,16,11,0.52)');
        seamL.addColorStop(0.45, 'rgba(26,16,11,0.18)');
        seamL.addColorStop(1, 'rgba(26,16,11,0)');
        g.fillStyle = seamL;
        g.fillRect(layout.bgDx - 20, 0, 54, layout.height);

        var rEdge = layout.bgDx + layout.bgDw;
        var seamR = g.createLinearGradient(rEdge + 20, 0, rEdge - 34, 0);
        seamR.addColorStop(0, 'rgba(26,16,11,0.52)');
        seamR.addColorStop(0.45, 'rgba(26,16,11,0.18)');
        seamR.addColorStop(1, 'rgba(26,16,11,0)');
        g.fillStyle = seamR;
        g.fillRect(rEdge - 34, 0, 54, layout.height);
      }

      // Warm grounding gradient at bottom tray edge (baked once!)
      var bottomGrad = g.createLinearGradient(0, layout.height * 0.72, 0, layout.height);
      bottomGrad.addColorStop(0, 'rgba(20,10,6,0)');
      bottomGrad.addColorStop(1, 'rgba(20,10,6,0.54)');
      g.fillStyle = bottomGrad;
      g.fillRect(0, layout.height * 0.72, layout.width, layout.height * 0.28);

      // Soft contact shadow directly under pot baked into static backdrop
      if (glowStamps.shadow) {
        g.save();
        g.globalAlpha = 0.72;
        g.drawImage(
          glowStamps.shadow,
          layout.potCx - layout.potImgSize * 0.49,
          layout.potCy - layout.potImgSize * 0.43 + 12,
          layout.potImgSize * 0.98,
          layout.potImgSize * 0.92
        );
        g.restore();
      }

      bgCacheValid = Boolean(bg);
    }

    function ensureBrothCache(brothId) {
      if (typeof document === 'undefined' || !document.createElement) { return null; }
      var targetSize = Math.max(128, Math.min(512, Math.round(layout.brothRadius * 2 * dpr)));
      var brothKey = BROTH_KEY_MAP[brothId] || 'broth_sichuan_red';
      var brothImg = getImg(brothKey);
      var readyTag = brothImg ? (brothId + ':img') : (brothId + ':col');
      if (brothCacheCanvas && brothCacheId === readyTag && Math.abs(brothCacheSize - targetSize) <= 6) {
        return brothCacheCanvas;
      }
      if (!brothCacheCanvas) {
        brothCacheCanvas = document.createElement('canvas');
      }
      brothCacheCanvas.width = targetSize;
      brothCacheCanvas.height = targetSize;
      var g = brothCacheCanvas.getContext('2d');
      if (!g) { return null; }

      var half = targetSize * 0.5;
      g.clearRect(0, 0, targetSize, targetSize);
      g.save();
      g.beginPath();
      g.arc(half, half, half - 1, 0, Math.PI * 2);
      g.clip();

      g.fillStyle = BROTH_COLOR_FALLBACK[brothId] || '#A62319';
      g.fillRect(0, 0, targetSize, targetSize);
      if (brothImg) {
        g.drawImage(brothImg, -targetSize * 0.04, -targetSize * 0.04, targetSize * 1.08, targetSize * 1.08);
      }

      // Subtle baked inner-wall depth vignette so broth sits recessed inside copper wall
      var rim = g.createRadialGradient(half, half, half * 0.62, half, half, half);
      rim.addColorStop(0, 'rgba(18,9,5,0)');
      rim.addColorStop(0.84, 'rgba(18,9,5,0.12)');
      rim.addColorStop(1, 'rgba(18,9,5,0.44)');
      g.fillStyle = rim;
      g.fillRect(0, 0, targetSize, targetSize);
      g.restore();

      brothCacheId = readyTag;
      brothCacheSize = targetSize;
      return brothCacheCanvas;
    }

    function getCircularPortrait(spriteKey) {
      var img = getImg(spriteKey);
      if (!img) { return null; }
      if (portraitMaskCache[spriteKey]) {
        return portraitMaskCache[spriteKey];
      }
      if (typeof document === 'undefined' || !document.createElement) {
        return img;
      }
      var sz = 192;
      var c = document.createElement('canvas');
      c.width = sz;
      c.height = sz;
      var g = c.getContext('2d');
      if (!g) { return img; }
      g.save();
      g.beginPath();
      g.arc(sz * 0.5, sz * 0.5, sz * 0.49, 0, Math.PI * 2);
      g.clip();
      g.drawImage(img, 0, 0, sz, sz);
      g.restore();
      portraitMaskCache[spriteKey] = c;
      return c;
    }

    function preload(onReady) {
      if (typeof Image === 'undefined') {
        ready = true;
        if (typeof onReady === 'function') { onReady(assets); }
        return ready;
      }
      loadedCount = 0;
      ready = false;
      var fired = false;

      function doneOne(entryKey) {
        if (entryKey && portraitMaskCache[entryKey]) {
          delete portraitMaskCache[entryKey];
        }
        loadedCount += 1;
        if ((entryKey === 'diner_happy' || entryKey === 'diner_warm') && !destroyed && !pausedDraw && lastSnapshot) {
          try { render(lastSnapshot, 0); } catch (e) {}
        }
        if (loadedCount >= totalCount && !fired) {
          fired = true;
          ready = true;
          buildBgCache();
          brothCacheId = '';
          if (typeof onReady === 'function') {
            onReady(assets);
          }
        }
      }

      var k;
      for (k = 0; k < ASSET_LIST.length; k += 1) {
        (function (entry) {
          var img = new Image();
          img.onload = function () { doneOne(entry.key); };
          img.onerror = function () { doneOne(entry.key); };
          img.src = assetBase + entry.file;
          assets[entry.key] = img;
        })(ASSET_LIST[k]);
      }
      return ready;
    }

    function computeLayout(cssW, cssH, safeInsets, isLocal2P) {
      var w = Math.max(240, Math.round(cssW || (canvas && canvas.clientWidth) || 390));
      var h = Math.max(320, Math.round(cssH || (canvas && canvas.clientHeight) || 844));
      var ins = safeInsets || {};
      lastResizeArgs = { w: w, h: h, safeInsets: ins };
      var isLandscape = (w > h && h <= 520);
      var isHalfScreen = (!isLandscape && h <= 500 && w <= 520);
      var isDesktop = (w >= 900 && !isLandscape);
      var compact = h <= 660;
      var allowZeroTop = Boolean(ins.allowZeroTop || (ins.top === 0 && h <= 500));
      var safeTop = (isDesktop || isLandscape || isHalfScreen || allowZeroTop)
        ? Math.max(0, Math.round(ins.top !== undefined && ins.top !== null ? ins.top : (isHalfScreen ? 4 : 0)))
        : Math.max(compact ? 46 : 54, Math.round(ins.top || 0));
      var safeBottom = Math.max(0, Math.round(ins.bottom || 0));
      var safeLeft = Math.max(0, Math.round(ins.left || 0));
      var safeRight = Math.max(0, Math.round(ins.right || 0));
      var orderBarBottom = Math.max(0, Math.round(ins.orderBarBottom || 0));
      var local2pFlag = Boolean(isLocal2P);
      var explicit2pTop = Math.max(0, Math.round(ins.local2pTopInset || 0));

      dpr = Math.min((root.devicePixelRatio || 1), 2);
      if (canvas) {
        var targetW = Math.round(w * dpr);
        var targetH = Math.round(h * dpr);
        if (canvas.width !== targetW || canvas.height !== targetH) {
          canvas.width = targetW;
          canvas.height = targetH;
          canvas.style.width = w + 'px';
          canvas.style.height = h + 'px';
        }
      }

      var bgAspect = 756 / 1344;
      var viewAspect = w / h;
      var bgDw;
      var bgDh;
      var bgDx;
      var bgDy;
      if (viewAspect > 0.85) {
        bgDh = h;
        bgDw = h * bgAspect;
        bgDx = (w - bgDw) * 0.5;
        bgDy = 0;
      } else if (viewAspect > bgAspect) {
        bgDw = w;
        bgDh = w / bgAspect;
        bgDx = 0;
        bgDy = (h - bgDh) * 0.28;
      } else {
        bgDh = h;
        bgDw = h * bgAspect;
        bgDx = (w - bgDw) * 0.5;
        bgDy = (h - bgDh) * 0.30;
      }

      var potR;
      var potImgSize;
      var brothRadius;
      var potCx;
      var potCy;
      var pSize;
      var dinerCenter;
      var rivalCenter;
      var dishSize;
      var bowlRect;
      var plumRect;
      var p2BowlRect;
      var p2PlumRect;

      if (isLandscape) {
        // Dedicated landscape layout: zero overlap between pot, portraits, bowls, plum cup, #storyOrderBar, and side rails
        var lHudBottom = safeTop + 38;
        var lTopFloor = local2pFlag
          ? (explicit2pTop > 0 ? Math.max(lHudBottom + 4, explicit2pTop) : (lHudBottom + 56))
          : Math.max(lHudBottom, orderBarBottom > 0 ? orderBarBottom + 4 : 0);
        var lTrayBottom = h - safeBottom - (local2pFlag ? 54 : 50);
        var lAvailH = Math.max(150, lTrayBottom - lTopFloor);
        var sideRailW = 76;
        var centerSpan = Math.max(240, w - safeLeft - safeRight - sideRailW * 2);

        potR = local2pFlag
          ? clamp(Math.min(lAvailH * 0.39, centerSpan * 0.23), 68, 134)
          : clamp(Math.min(lAvailH * 0.42, centerSpan * 0.24), 72, 146);
        potImgSize = potR / 0.334;
        brothRadius = potImgSize * 0.314;
        potCx = safeLeft + sideRailW + centerSpan * 0.5;
        potCy = lTopFloor + lAvailH * (local2pFlag ? 0.52 : 0.50);

        pSize = clamp(potR * 0.62, 48, 76);
        var wingOffsetX = Math.min(centerSpan * 0.5 - pSize * 0.62, potR * 1.48 + pSize * 0.55);
        dinerCenter = { x: potCx - wingOffsetX, y: lTopFloor + lAvailH * (local2pFlag ? 0.38 : 0.42), size: pSize };
        rivalCenter = { x: potCx + wingOffsetX, y: lTopFloor + lAvailH * (local2pFlag ? 0.38 : 0.42), size: pSize };

        dishSize = clamp(potR * 0.54, 42, 66);
        bowlRect = { x: dinerCenter.x - dishSize * 0.5, y: lTopFloor + lAvailH * 0.78 - dishSize * 0.5, w: dishSize, h: dishSize };
        plumRect = { x: rivalCenter.x - dishSize * 0.5, y: lTopFloor + lAvailH * 0.78 - dishSize * 0.5, w: dishSize, h: dishSize };

        var p2Sz = clamp(dishSize * 0.80, 38, 48);
        var p2PropY = lTopFloor + 6;
        p2BowlRect = {
          x: Math.min(w - safeRight - p2Sz - 8, rivalCenter.x + pSize * 0.64),
          y: p2PropY,
          w: p2Sz,
          h: p2Sz
        };
        p2PlumRect = {
          x: Math.max(safeLeft + 8, dinerCenter.x - pSize * 0.64 - p2Sz),
          y: p2PropY,
          w: p2Sz,
          h: p2Sz
        };
      } else if (isHalfScreen) {
        // Dedicated compact half-screen mode (390x440 / 390x420): ALL 9 cells + portraits + bowls stay 100% visible & tappable!
        var hsHudBottom = safeTop + 34;
        var hsTopFloor = local2pFlag
          ? (explicit2pTop > 0 ? Math.max(hsHudBottom + 4, explicit2pTop) : (hsHudBottom + 44))
          : Math.max(hsHudBottom + 2, orderBarBottom > 0 ? orderBarBottom + 4 : 0);
        var hsTrayReserve = 74 + safeBottom + 6;
        var hsAvailH = Math.max(120, (h - hsTrayReserve) - hsTopFloor);
        var hsAvailW = Math.max(180, w - safeLeft - safeRight - 12);

        potR = clamp(Math.min(hsAvailH * 0.39, hsAvailW * 0.255, 82), 56, 82);
        potImgSize = potR / 0.334;
        brothRadius = potImgSize * 0.314;
        potCx = safeLeft + (w - safeLeft - safeRight) * 0.5;
        potCy = hsTopFloor + hsAvailH * 0.50;

        pSize = clamp(potR * 0.62, 42, 52);
        var hsWingX = Math.min((w - safeLeft - safeRight) * 0.5 - pSize * 0.56 - 4, potR * 1.15 + pSize * 0.62);
        dinerCenter = { x: potCx - hsWingX, y: potCy - potR * 0.24, size: pSize };
        rivalCenter = { x: potCx + hsWingX, y: potCy - potR * 0.24, size: pSize };

        dishSize = clamp(potR * 0.52, 36, 46);
        var hsDishY = clamp(potCy + potR * 0.42, hsTopFloor + 44, (h - hsTrayReserve) - dishSize - 2);
        bowlRect = { x: dinerCenter.x - dishSize * 0.5, y: hsDishY, w: dishSize, h: dishSize };
        plumRect = { x: rivalCenter.x - dishSize * 0.5, y: hsDishY, w: dishSize, h: dishSize };

        var hsP2Sz = clamp(dishSize * 0.80, 32, 38);
        p2BowlRect = { x: Math.min(w - safeRight - hsP2Sz - 4, rivalCenter.x + pSize * 0.48), y: hsTopFloor + 4, w: hsP2Sz, h: hsP2Sz };
        p2PlumRect = { x: Math.max(safeLeft + 4, dinerCenter.x - pSize * 0.48 - hsP2Sz), y: hsTopFloor + 4, w: hsP2Sz, h: hsP2Sz };
      } else {
        var hudTopBottom = safeTop + (compact ? 46 : 56);
        var topFloor = local2pFlag
          ? (explicit2pTop > 0 ? Math.max(hudTopBottom + 4, explicit2pTop) : (hudTopBottom + (compact ? 56 : 60)))
          : Math.max(hudTopBottom, orderBarBottom > 0 ? orderBarBottom + 6 : 0);
        var trayReserve = Math.min(138, Math.max(96, h * 0.145)) + safeBottom;
        var playableTop = isDesktop ? Math.max(topFloor + 10, h * 0.20) : Math.max(topFloor + (local2pFlag ? 4 : 6), bgDy + bgDh * 0.25);
        var playableBottom = h - trayReserve;
        var availW = w - safeLeft - safeRight - 24;
        var availH = Math.max(200, playableBottom - playableTop);

        potR = local2pFlag
          ? clamp(Math.min(availW * 0.342, availH * (compact ? 0.275 : 0.305)), 84, 220)
          : clamp(Math.min(availW * 0.342, availH * 0.315), 84, 225);
        potImgSize = potR / 0.334;
        brothRadius = potImgSize * 0.314;

        potCx = safeLeft + (w - safeLeft - safeRight) * 0.5;
        var portraitBandH = isDesktop
          ? Math.max(76, availH * 0.20)
          : (local2pFlag
              ? Math.min(compact ? 72 : 90, Math.max(compact ? 58 : 74, availH * (compact ? 0.175 : 0.19)))
              : Math.min(92, Math.max(66, availH * 0.21)));
        var desiredPotCy = playableTop + portraitBandH + potR * (local2pFlag && compact ? 1.05 : 1.03);
        var minPotCy = topFloor + potR * (local2pFlag && compact ? 1.02 : 1.08) + (local2pFlag ? (compact ? 28 : 42) : 0);
        var maxPotCy = playableBottom - potR * 1.06;
        potCy = clamp(desiredPotCy, Math.min(minPotCy, maxPotCy), Math.max(minPotCy, maxPotCy));

        pSize = clamp(potR * 0.62, 58, 102);
        var pY = clamp(potCy - potR * 1.22 - pSize * 0.16, topFloor + pSize * 0.52, potCy - potR * 0.84);
        var pOffsetX = Math.min((w - safeLeft - safeRight) * 0.5 - pSize * 0.58, potR * 1.12);
        dinerCenter = { x: potCx - pOffsetX, y: pY, size: pSize };
        rivalCenter = { x: potCx + pOffsetX, y: pY, size: pSize };

        dishSize = clamp(potR * 0.62, 60, 102);
        var dishY = clamp(potCy + potR * 0.92, topFloor + 60, playableBottom - dishSize * 0.95);
        if (dishY < potCy + potR * 0.55) {
          dishY = playableBottom - dishSize - 4;
        }
        bowlRect = {
          x: Math.max(safeLeft + 10, potCx - potR * 1.18 - dishSize * 0.22),
          y: dishY,
          w: dishSize,
          h: dishSize
        };
        plumRect = {
          x: Math.min(w - safeRight - dishSize - 10, potCx + potR * 1.18 - dishSize * 0.78),
          y: dishY,
          w: dishSize,
          h: dishSize
        };

        var p2Dish = clamp(potR * 0.42, 42, 58);
        var p2MaxY = Math.max(topFloor + 4, (potCy - potR * 1.06) - p2Dish - 4);
        var p2Y = Math.min(Math.max(topFloor + 6, pY - p2Dish * 0.50), Math.max(topFloor + 6, p2MaxY));
        var p2Spread = Math.min(Math.max(p2Dish * 0.65 + 14, pOffsetX - pSize * 0.56 - p2Dish * 0.55), potR * 0.60);
        p2BowlRect = {
          x: potCx + Math.max(10, p2Spread - p2Dish * 0.5),
          y: p2Y,
          w: p2Dish,
          h: p2Dish
        };
        p2PlumRect = {
          x: potCx - Math.max(10, p2Spread - p2Dish * 0.5) - p2Dish,
          y: p2Y,
          w: p2Dish,
          h: p2Dish
        };
      }

      layout = {
        width: w,
        height: h,
        isLandscape: isLandscape,
        isHalfScreen: isHalfScreen,
        isDesktop: isDesktop,
        isLocal2P: local2pFlag,
        safeTop: safeTop,
        safeBottom: safeBottom,
        safeLeft: safeLeft,
        safeRight: safeRight,
        orderBarBottom: orderBarBottom,
        potCx: potCx,
        potCy: potCy,
        potRadius: potR,
        potImgSize: potImgSize,
        brothRadius: brothRadius,
        bgDx: bgDx,
        bgDy: bgDy,
        bgDw: bgDw,
        bgDh: bgDh,
        bowlRect: bowlRect,
        plumRect: plumRect,
        p2BowlRect: p2BowlRect,
        p2PlumRect: p2PlumRect,
        dinerCenter: dinerCenter,
        rivalCenter: rivalCenter
      };

      buildBgCache();
      brothCacheId = '';
    }

    function resize(cssW, cssH, safeInsets) {
      var ins = safeInsets || {};
      var use2P = Boolean((ins.isLocal2P !== undefined) ? ins.isLocal2P : (lastSnapshot && lastSnapshot.mode === 'local_2p'));
      computeLayout(cssW, cssH, ins, use2P);
    }

    function potToScreen(nx, ny) {
      return {
        x: layout.potCx + nx * layout.potRadius,
        y: layout.potCy + ny * layout.potRadius
      };
    }

    function clampUnheldPos(x, y, maxR) {
      var dx = x - layout.potCx;
      var dy = y - layout.potCy;
      var dist = Math.sqrt(dx * dx + dy * dy);
      if (dist > maxR && dist > 0.001) {
        var scale = maxR / dist;
        return { x: layout.potCx + dx * scale, y: layout.potCy + dy * scale };
      }
      return { x: x, y: y };
    }

    function screenToPot(clientX, clientY) {
      var sx = clientX;
      var sy = clientY;
      if (canvas && typeof canvas.getBoundingClientRect === 'function') {
        var rect = canvas.getBoundingClientRect();
        if (clientX >= rect.left - 8 && clientY >= rect.top - 8 && (rect.left !== 0 || rect.top !== 0)) {
          sx = clientX - rect.left;
          sy = clientY - rect.top;
        }
      }
      var nx = (sx - layout.potCx) / Math.max(1, layout.potRadius);
      var ny = (sy - layout.potCy) / Math.max(1, layout.potRadius);
      var dist = Math.sqrt(nx * nx + ny * ny);
      var inPot = dist <= 1.06;
      var cellIdx = getCellAt(clamp(nx, -0.95, 0.95), clamp(ny, -0.95, 0.95));

      var br = layout.bowlRect;
      var pr = layout.plumRect;
      var onBowl = sx >= br.x - 6 && sx <= br.x + br.w + 6 && sy >= br.y - 6 && sy <= br.y + br.h + 6;
      var onPlum = sx >= pr.x - 6 && sx <= pr.x + pr.w + 6 && sy >= pr.y - 6 && sy <= pr.y + pr.h + 6;

      var onRivalStick = false;
      if (lastSnapshot && lastSnapshot.rivalStick) {
        var rPos = potToScreen(lastSnapshot.rivalStick.tipX, lastSnapshot.rivalStick.tipY);
        var rdx = sx - rPos.x;
        var rdy = sy - rPos.y;
        onRivalStick = (rdx * rdx + rdy * rdy) <= Math.pow(layout.potRadius * 0.25, 2);
      }

      return {
        nx: nx,
        ny: ny,
        inPot: inPot,
        cellIdx: cellIdx,
        onBowl: onBowl,
        onPlum: onPlum,
        onRivalStick: onRivalStick
      };
    }

    function getLayoutMetrics() {
      return {
        width: layout.width,
        height: layout.height,
        potCx: layout.potCx,
        potCy: layout.potCy,
        potRadius: layout.potRadius,
        bowlRect: { x: layout.bowlRect.x, y: layout.bowlRect.y, w: layout.bowlRect.w, h: layout.bowlRect.h },
        plumRect: { x: layout.plumRect.x, y: layout.plumRect.y, w: layout.plumRect.w, h: layout.plumRect.h },
        dinerCenter: { x: layout.dinerCenter.x, y: layout.dinerCenter.y, size: layout.dinerCenter.size },
        rivalCenter: { x: layout.rivalCenter.x, y: layout.rivalCenter.y, size: layout.rivalCenter.size },
        safeTop: layout.safeTop
      };
    }

    // ---- Particle, Flight & Juice Spawners ----

    function spawnParticle(x, y, vx, vy, r, color, life, kind, gravity) {
      if (particles.length >= MAX_PARTICLES) {
        particles.shift();
      }
      particles.push({
        x: x,
        y: y,
        vx: vx,
        vy: vy,
        r: r,
        color: color,
        age: 0,
        life: life,
        kind: kind || 'dot',
        gravity: gravity !== undefined ? gravity : 280
      });
    }

    function spawnBurst(x, y, count, speed, colors, kind, life, gravity) {
      var actualCount = reducedMotion ? Math.max(2, Math.round(count * 0.35)) : count;
      var n;
      for (n = 0; n < actualCount; n += 1) {
        var ang = (Math.PI * 2 * n) / Math.max(1, actualCount) + (Math.random() - 0.5) * 0.45;
        var spd = speed * (0.45 + Math.random() * 0.78);
        var col = colors[n % colors.length];
        spawnParticle(
          x,
          y,
          Math.cos(ang) * spd,
          Math.sin(ang) * spd - (kind === 'oil' ? 45 : 20),
          kind === 'spark' ? (2.5 + Math.random() * 2.5) : (3 + Math.random() * 4.2),
          col,
          life * (0.7 + Math.random() * 0.48),
          kind,
          gravity
        );
      }
    }

    function spawnHarvestFlight(item, sx, sy, side) {
      if (flights.length >= MAX_FLIGHTS) {
        flights.shift();
      }
      var isPlayer = (side !== 'rival');
      var tx;
      var ty;
      if (isPlayer) {
        tx = layout.bowlRect.x + layout.bowlRect.w * 0.5;
        ty = layout.bowlRect.y + layout.bowlRect.h * 0.48;
      } else if (lastSnapshot && lastSnapshot.mode === 'local_2p') {
        tx = layout.p2BowlRect.x + layout.p2BowlRect.w * 0.5;
        ty = layout.p2BowlRect.y + layout.p2BowlRect.h * 0.5;
      } else {
        tx = layout.rivalCenter.x;
        ty = layout.rivalCenter.y + layout.rivalCenter.size * 0.1;
      }
      var key = (item && (item.cookedSpriteKey || item.spriteKey)) || 'tripe_crispy';
      flights.push({
        spriteKey: key,
        sx: sx,
        sy: sy,
        tx: tx,
        ty: ty,
        side: isPlayer ? 'player' : 'rival',
        age: 0,
        duration: 0.28,
        spin: (Math.random() < 0.5 ? -1 : 1) * (1.8 + Math.random() * 1.4),
        scale: clamp(layout.potRadius * 0.34, 34, 56)
      });
    }

    function spawnRing(x, y, startR, endR, color, life, lineW) {
      if (rings.length >= MAX_RINGS) {
        rings.shift();
      }
      rings.push({
        x: x,
        y: y,
        startR: startR,
        endR: endR,
        color: color,
        age: 0,
        life: life,
        lineW: lineW || 4
      });
    }

    function spawnPopup(x, y, text, color, scale) {
      if (!text) { return; }
      var txt = String(text);
      var isCombo = /^x\d+$/i.test(txt);
      var i;
      if (isCombo) {
        for (i = popups.length - 1; i >= 0; i -= 1) {
          if (/^x\d+$/i.test(popups[i].text)) {
            popups[i].x = x;
            popups[i].y = Math.max(layout.safeTop + 68, y);
            popups[i].vy = -48;
            popups[i].text = txt;
            popups[i].color = color || '#FFD86B';
            popups[i].scale = Math.max(scale || 1.0, 1.02);
            popups[i].age = 0;
            return;
          }
        }
      }
      if (popups.length >= MAX_POPUPS) {
        popups.shift();
      }
      var py = y;
      for (i = 0; i < popups.length; i += 1) {
        var existing = popups[i];
        if (Math.abs(existing.x - x) < 110 && Math.abs(existing.y - py) < 28) {
          py -= 28;
        }
      }
      py = Math.max(layout.safeTop + 64, py);
      popups.push({
        x: x,
        y: py,
        vy: -52,
        text: txt,
        color: color || '#FFD86B',
        scale: scale || 1.0,
        age: 0,
        life: 0.94
      });
    }

    function setBubble(side, text, duration) {
      if (!text) { return; }
      // Suppress upright AI rival speech bubbles during face-to-face Local 2P
      if (side === 'rival' && lastSnapshot && lastSnapshot.mode === 'local_2p') { return; }
      bubbles[side] = {
        text: String(text),
        timer: duration || 2.4,
        maxTimer: duration || 2.4
      };
    }

    function addShake(amount) {
      var scaled = reducedMotion ? amount * 0.15 : amount;
      shakeMag = Math.min(18, Math.max(shakeMag, scaled));
    }

    function getStateText(key, fallback) {
      var loc = getLocale();
      var states = loc && loc.ui && loc.ui.states;
      if (states && states[key]) { return states[key]; }
      return fallback;
    }

    function getHudText(key, fallback) {
      var loc = getLocale();
      var hud = loc && loc.ui && loc.ui.hud;
      if (hud && hud[key]) { return hud[key]; }
      return fallback;
    }

    function triggerEvent(type, payload) {
      var p = payload || {};
      var pt;
      var item = p.item;
      var cell;

      if (item && typeof item.x === 'number' && typeof item.y === 'number') {
        pt = potToScreen(item.x, item.y);
      } else if (typeof p.x === 'number' && typeof p.y === 'number') {
        pt = potToScreen(p.x, p.y);
      } else if (typeof p.cellIdx === 'number') {
        cell = getSafeCell(p.cellIdx);
        pt = potToScreen(cell.cx, cell.cy);
      } else {
        pt = { x: layout.potCx, y: layout.potCy };
      }

      if (type === 'match_start') {
        bubbles.player = null;
        bubbles.rival = null;
        flights.length = 0;
        dinerMood = 'warm';
        rivalMood = 'smug';
        var mMode = p.mode || (lastSnapshot && lastSnapshot.mode) || 'brawl';
        if (mMode === 'story') {
          // Story guest intro dialogue is presented in #storyBanner (never duplicate identically in canvas speech bubble).
        } else if (mMode === 'online_1v1') {
          var locOn = getLocale();
          var liveCue = (locOn && locOn.ui && locOn.ui.modes && locOn.ui.modes.pvp && locOn.ui.modes.pvp.name) || 'LIVE 1v1';
          setBubble('rival', liveCue, 2.2);
        } else if (mMode !== 'sandbox' && mMode !== 'local_2p' && p.rival && p.rival.introLine) {
          setBubble('rival', p.rival.introLine, 3.0);
        }
        spawnRing(layout.potCx, layout.potCy, layout.potRadius * 0.4, layout.potRadius * 1.12, '#FFD86B', 0.55, 5);
        return;
      }

      if (type === 'drop') {
        spawnRing(pt.x, pt.y, 8, layout.potRadius * 0.26, 'rgba(255,216,107,0.85)', 0.40, 3);
        spawnBurst(pt.x, pt.y, 7, 110, ['#FFD86B', '#E55A2B', '#FFF4E0'], 'oil', 0.40, 300);
        return;
      }

      if (type === 'dip') {
        spawnRing(pt.x, pt.y, 6, layout.potRadius * 0.20, 'rgba(255,244,224,0.65)', 0.28, 2.5);
        spawnBurst(pt.x, pt.y, 4, 80, ['#FFD86B', '#E86A2B'], 'oil', 0.34, 320);
        if (p.rhythmLocked && p.side === 'player') {
          spawnPopup(pt.x, pt.y - 24, 'x' + p.dipCount, '#FFD86B', 0.85);
        }
        return;
      }

      if (type === 'crispy_ready') {
        var cPos = clampUnheldPos(pt.x, pt.y, layout.potRadius * 0.78);
        spawnRing(cPos.x, cPos.y, 8, layout.potRadius * 0.30, '#FFF4E0', 0.34, 3.5);
        if (!reducedMotion) {
          spawnBurst(cPos.x, cPos.y, 6, 120, ['#FFD86B', '#FFF4E0'], 'star', 0.38, 120);
        }
        return;
      }

      if (type === 'rival_telegraph') {
        var tPosTel = clampUnheldPos(pt.x, pt.y, layout.potRadius * 0.80);
        spawnRing(tPosTel.x, tPosTel.y, layout.potRadius * 0.36, 14, '#FF5240', Math.max(0.28, p.duration || 0.48), 2.5);
        return;
      }

      if (type === 'crispy') {
        dinerMood = 'happy';
        dinerMoodTimer = 1.1;
        dinerBounce = 1.0;
        spawnBurst(pt.x, pt.y, 12, 175, ['#FFD86B', '#F6C453', '#FFF4E0'], 'spark', 0.50, 220);
        spawnRing(pt.x, pt.y, 10, layout.potRadius * 0.32, '#F6C453', 0.38, 3.5);
        spawnHarvestFlight(item || p, pt.x, pt.y, p.side || 'player');
        if (p.side === 'player') {
          spawnPopup(pt.x, pt.y - 16, getStateText('crispy', 'CRISPY!') + ' +' + (p.score || 0), '#FFD86B', 1.02);
          addShake(3.0);
        }
        return;
      }

      if (type === 'perfect') {
        hitstopTimer = Math.max(hitstopTimer, reducedMotion ? 0 : 0.042);
        flashColor = '#FFD86B';
        flashAlpha = Math.max(flashAlpha, reducedMotion ? 0.02 : 0.08);
        dinerMood = 'happy';
        dinerMoodTimer = 1.6;
        dinerBounce = 1.25;
        spawnBurst(pt.x, pt.y, 18, 225, ['#FFD86B', '#FFF4E0', '#F6A823', '#FF6A2B'], 'star', 0.64, 190);
        spawnRing(pt.x, pt.y, 12, layout.potRadius * 0.42, '#FFD86B', 0.44, 5);
        spawnHarvestFlight(item || p, pt.x, pt.y, p.side || 'player');
        if (p.side === 'player') {
          spawnPopup(pt.x, pt.y - 22, getStateText('goldCrispy', 'PERFECT!') + ' +' + (p.score || 0), '#FFF4E0', 1.20);
          addShake(5.2);
        }
        return;
      }

      if (type === 'overcook' || type === 'burnt') {
        spawnBurst(pt.x, pt.y, 8, 95, ['#8B786D', '#5A4A42', '#B8A8B2'], 'dot', 0.58, -60);
        if (p.harvested && p.side === 'player') {
          spawnPopup(pt.x, pt.y - 10, getStateText('overcooked', 'OVERCOOKED'), '#D4C2B8', 0.92);
        }
        return;
      }

      if (type === 'raw_lift') {
        if (p.side === 'player') {
          spawnPopup(pt.x, pt.y - 10, getStateText('raw', 'RAW!') + ' +' + (p.score || 0), '#FFF4E0', 0.82);
        }
        return;
      }

      if (type === 'slip') {
        spawnBurst(pt.x, pt.y, 6, 120, ['#FFD86B', '#FFF4E0'], 'oil', 0.34, 260);
        spawnRing(pt.x, pt.y, 8, 34, '#FFF4E0', 0.28, 2);
        return;
      }

      if (type === 'steal' || type === 'steal_success') {
        hitstopTimer = Math.max(hitstopTimer, reducedMotion ? 0 : 0.052);
        rivalMood = 'shocked';
        rivalMoodTimer = 2.0;
        rivalBounce = 1.2;
        rivalSweatTimer = 2.2;
        dinerMood = 'happy';
        dinerMoodTimer = 1.5;
        dinerBounce = 1.1;
        spawnBurst(pt.x, pt.y, 15, 205, ['#FFD86B', '#C8281B', '#FFF4E0'], 'spark', 0.54, 200);
        spawnRing(pt.x, pt.y, 12, layout.potRadius * 0.38, '#FF6A3D', 0.42, 4.5);
        spawnHarvestFlight(item || p, pt.x, pt.y, 'player');
        spawnPopup(pt.x, pt.y - 24, getStateText('stolen', 'STEAL!') + ' +' + (p.score || 0), '#FFD86B', 1.16);
        if (p.rivalLine && (!lastSnapshot || (lastSnapshot.mode !== 'story' && lastSnapshot.mode !== 'online_1v1' && lastSnapshot.mode !== 'local_2p'))) {
          setBubble('rival', p.rivalLine, 2.5);
        }
        addShake(6.2);
        return;
      }

      if (type === 'robbed') {
        rivalMood = 'smug';
        rivalMoodTimer = 1.8;
        rivalBounce = 1.05;
        spawnHarvestFlight(item || p, pt.x, pt.y, 'rival');
        spawnBurst(pt.x, pt.y, 9, 140, ['#C8281B', '#FF8E66'], 'spark', 0.42, 220);
        if (p.rivalLine && (!lastSnapshot || (lastSnapshot.mode !== 'story' && lastSnapshot.mode !== 'online_1v1' && lastSnapshot.mode !== 'local_2p'))) {
          setBubble('rival', p.rivalLine, 2.4);
        }
        addShake(4.0);
        return;
      }

      if (type === 'clash_start') {
        hitstopTimer = Math.max(hitstopTimer, reducedMotion ? 0 : 0.08);
        flashColor = '#FFF4E0';
        flashAlpha = reducedMotion ? 0.025 : 0.11;
        rivalMood = 'shocked';
        rivalMoodTimer = 1.8;
        rivalBounce = 1.15;
        spawnBurst(pt.x, pt.y, 22, 275, ['#FFD86B', '#FFF4E0', '#FF7B29'], 'spark', 0.50, 160);
        spawnRing(pt.x, pt.y, 10, layout.potRadius * 0.50, '#FFD86B', 0.36, 5.5);
        spawnPopup(pt.x, pt.y - 30, getStateText('clashed', 'CLANG!'), '#FFF4E0', 1.24);
        if (p.rivalLine && (!lastSnapshot || (lastSnapshot.mode !== 'story' && lastSnapshot.mode !== 'online_1v1' && lastSnapshot.mode !== 'local_2p'))) {
          setBubble('rival', p.rivalLine, 2.0);
        }
        addShake(9.0);
        return;
      }

      if (type === 'clash_tap') {
        spawnBurst(pt.x, pt.y, 5, 165, ['#FFD86B', '#FFF4E0'], 'spark', 0.24, 140);
        addShake(2.4);
        return;
      }

      if (type === 'clash_win') {
        hitstopTimer = Math.max(hitstopTimer, reducedMotion ? 0 : 0.06);
        flashColor = '#FFD86B';
        flashAlpha = reducedMotion ? 0.02 : 0.10;
        dinerMood = 'happy';
        dinerMoodTimer = 1.9;
        dinerBounce = 1.3;
        rivalMood = 'shocked';
        rivalMoodTimer = 2.1;
        rivalSweatTimer = 2.4;
        spawnBurst(pt.x, pt.y, 22, 285, ['#FFD86B', '#FFF4E0', '#F6A823'], 'star', 0.62, 180);
        spawnRing(pt.x, pt.y, 14, layout.potRadius * 0.56, '#FFD86B', 0.45, 6);
        spawnHarvestFlight(item || p, pt.x, pt.y, 'player');
        spawnPopup(pt.x, pt.y - 26, getHudText('clashWin', 'WIN! +150%'), '#FFD86B', 1.24);
        addShake(7.6);
        return;
      }

      if (type === 'clash_lose') {
        hitstopTimer = Math.max(hitstopTimer, reducedMotion ? 0 : 0.05);
        rivalMood = 'smug';
        rivalMoodTimer = 1.8;
        rivalBounce = 1.2;
        spawnBurst(pt.x, pt.y, 12, 180, ['#C8281B', '#FFD86B'], 'spark', 0.44, 220);
        spawnHarvestFlight(item || p, pt.x, pt.y, 'rival');
        spawnPopup(pt.x, pt.y - 24, getHudText('clashLose', 'ROBBED!'), '#FF8E66', 1.12);
        addShake(6.2);
        return;
      }

      if (type === 'clash_split') {
        spawnBurst(pt.x, pt.y, 14, 195, ['#FFF4E0', '#FFD86B'], 'spark', 0.46, 180);
        spawnPopup(pt.x, pt.y - 22, getHudText('clashSplit', 'SPLIT!'), '#FFF4E0', 1.05);
        addShake(4.2);
        return;
      }

      if (type === 'skill') {
        var skId = p.skillId;
        if (skId === 'ladle_scoop') {
          var q = p.quadrant || [0, 1, 3, 4];
          var qIdx = 0;
          if (q[0] === 1) { qIdx = 1; }
          else if (q[0] === 3) { qIdx = 2; }
          else if (q[0] === 4) { qIdx = 3; }
          var qc = QUADRANT_CENTERS[qIdx];
          var qPos = potToScreen(qc[0], qc[1]);
          ladleAnim = { timer: 0, duration: 0.72, cx: qPos.x, cy: qPos.y, side: p.side || 'player' };
          spawnRing(qPos.x, qPos.y, 18, layout.potRadius * 0.70, '#FFD86B', 0.50, 5);
          spawnBurst(qPos.x, qPos.y, 16, 210, ['#FFD86B', '#F6C453', '#FFF4E0'], 'oil', 0.54, 240);
          addShake(7.2);
          if (p.side === 'player') {
            rivalMood = 'shocked';
            rivalMoodTimer = 1.6;
            rivalSweatTimer = 1.8;
          }
        } else if (skId === 'plum_splash') {
          var sc = getSafeCell(typeof p.cellIdx === 'number' ? p.cellIdx : 4);
          var tPos = potToScreen(sc.cx, sc.cy);
          var srcX = p.side === 'rival' ? layout.rivalCenter.x : (layout.plumRect.x + layout.plumRect.w * 0.5);
          var srcY = p.side === 'rival' ? layout.rivalCenter.y : (layout.plumRect.y + layout.plumRect.h * 0.4);
          plumAnim = { timer: 0, duration: 0.52, sx: srcX, sy: srcY, tx: tPos.x, ty: tPos.y };
          spawnBurst(tPos.x, tPos.y, 16, 175, ['#B8F2FF', '#62C8EB', '#FFF4E0'], 'frost', 0.62, 190);
          spawnRing(tPos.x, tPos.y, 12, layout.potRadius * 0.40, '#7AD9F5', 0.48, 4.5);
          addShake(4.5);
          if (p.side === 'player') {
            rivalMood = 'shocked';
            rivalMoodTimer = 1.4;
          }
        } else if (skId === 'chili_boil') {
          chiliBurstTimer = 0.9;
          flashColor = '#C8281B';
          flashAlpha = Math.max(flashAlpha, reducedMotion ? 0.025 : 0.11);
          spawnBurst(layout.potCx, layout.potCy, 24, 265, ['#C8281B', '#FF6A2B', '#FFD86B'], 'dot', 0.68, 120);
          spawnRing(layout.potCx, layout.potCy, 16, layout.potRadius * 1.04, '#FF4D29', 0.50, 6.5);
          addShake(9.2);
          if (p.side === 'player') {
            rivalMood = 'shocked';
            rivalMoodTimer = 1.9;
            rivalSweatTimer = 2.0;
          }
        } else if (skId === 'garlic_stuff') {
          var targetIsRival = (p.side !== 'rival');
          var gSrcX = targetIsRival ? (layout.bowlRect.x + layout.bowlRect.w * 0.5) : layout.rivalCenter.x;
          var gSrcY = targetIsRival ? (layout.bowlRect.y + layout.bowlRect.h * 0.4) : layout.rivalCenter.y;
          var gDstX = targetIsRival ? (layout.rivalCenter.x - layout.rivalCenter.size * 0.25) : (layout.bowlRect.x + layout.bowlRect.w * 0.5);
          var gDstY = targetIsRival ? (layout.rivalCenter.y + layout.rivalCenter.size * 0.35) : (layout.bowlRect.y + layout.bowlRect.h * 0.42);
          garlicAnim = { timer: 0, duration: 0.52, sx: gSrcX, sy: gSrcY, tx: gDstX, ty: gDstY, victim: targetIsRival ? 'rival' : 'player' };
          spawnBurst(gDstX, gDstY, 10, 105, ['#B5E550', '#87BA36', '#FFF4E0'], 'stink', 0.80, -45);
          if (targetIsRival) {
            rivalMood = 'shocked';
            rivalMoodTimer = 2.1;
            rivalSweatTimer = 2.4;
          }
          addShake(4.0);
        }
        return;
      }

      if (type === 'garlic_trap_trigger') {
        var isRivalVictim = (p.victim === 'rival');
        var vx = isRivalVictim ? layout.rivalCenter.x : (layout.bowlRect.x + layout.bowlRect.w * 0.5);
        var vy = isRivalVictim ? layout.rivalCenter.y : (layout.bowlRect.y + layout.bowlRect.h * 0.3);
        spawnBurst(vx, vy, 12, 135, ['#B5E550', '#82B530', '#FFF4E0'], 'stink', 0.85, -60);
        spawnPopup(vx, vy - 28, '-' + (p.penalty || 40), '#B5E550', 1.12);
        if (isRivalVictim) {
          rivalMood = 'shocked';
          rivalMoodTimer = 1.9;
          rivalSweatTimer = 2.0;
        }
        addShake(5.0);
        return;
      }

      if (type === 'fever_start') {
        flashColor = '#FFD86B';
        flashAlpha = reducedMotion ? 0.03 : 0.12;
        dinerMood = 'happy';
        dinerMoodTimer = 2.4;
        dinerBounce = 1.35;
        spawnRing(layout.potCx, layout.potCy, layout.potRadius * 0.2, layout.potRadius * 1.40, '#FFD86B', 0.62, 6.5);
        spawnBurst(layout.potCx, layout.potCy, 26, 295, ['#FFD86B', '#F6A823', '#FFF4E0', '#FF6A2B'], 'star', 0.80, 110);
        spawnPopup(layout.potCx, layout.potCy - layout.potRadius * 0.82, getHudText('feverActive', 'FEVER x2!'), '#FFD86B', 1.30);
        addShake(8.4);
        return;
      }

      if (type === 'order_complete') {
        dinerMood = 'happy';
        dinerMoodTimer = 1.8;
        dinerBounce = 1.2;
        spawnBurst(layout.dinerCenter.x, layout.dinerCenter.y, 10, 130, ['#FFD86B', '#FFF4E0', '#F6C453'], 'star', 0.70, -30);
        return;
      }

      if (type === 'mercy_resolved' && p.decision === 'leave') {
        dinerMood = 'happy';
        dinerMoodTimer = 3.0;
        dinerBounce = 1.25;
        spawnBurst(layout.potCx, layout.potCy, 20, 165, ['#FFF4E0', '#FFD86B', '#F28B6B'], 'star', 0.95, -45);
        if (p.warmReaction) { setBubble('rival', p.warmReaction, 3.8); }
        return;
      }

      if (type === 'story_climax' || type === 'story_finish') {
        var lineTxt = p.line || p.climaxLine || p.finishLine || '';
        if (lineTxt) { setBubble('rival', lineTxt, 3.6); }
        return;
      }

      if (type === 'match_end') {
        if (p.mode === 'story' && p.nightGuest && p.nightGuest.finishLine) {
          setBubble('rival', p.nightGuest.finishLine, 3.8);
        } else if (p.mode === 'local_2p' && !p.isTie) {
          var p2Won = (p.winnerSide === 'rival');
          if (p2Won) {
            rivalMood = 'happy';
            rivalMoodTimer = 4.0;
            rivalBounce = 1.35;
            dinerMood = 'warm';
            flashColor = '#FFD86B';
            flashAlpha = Math.max(flashAlpha, reducedMotion ? 0.02 : 0.09);
            spawnRing(layout.rivalCenter.x, layout.rivalCenter.y, layout.rivalCenter.size * 0.45, layout.rivalCenter.size * 1.15, '#FFD86B', 0.65, 4.5);
            spawnBurst(layout.rivalCenter.x, layout.rivalCenter.y, 20, 185, ['#FFD86B', '#FFF4E0', '#FF6A2B'], 'star', 0.85, 80);
          } else {
            dinerMood = 'happy';
            dinerMoodTimer = 4.0;
            dinerBounce = 1.35;
            flashColor = '#FFD86B';
            flashAlpha = Math.max(flashAlpha, reducedMotion ? 0.02 : 0.09);
            spawnRing(layout.dinerCenter.x, layout.dinerCenter.y, layout.dinerCenter.size * 0.45, layout.dinerCenter.size * 1.15, '#FFD86B', 0.65, 4.5);
            spawnBurst(layout.dinerCenter.x, layout.dinerCenter.y, 20, 185, ['#FFD86B', '#FFF4E0', '#FF6A2B'], 'star', 0.85, 80);
          }
        }
        return;
      }
    }

    // ---- Rendering Helpers ----

    function drawStar(c, cx, cy, outerR, innerR, pts, color) {
      c.save();
      c.fillStyle = color;
      c.beginPath();
      var k;
      for (k = 0; k < pts * 2; k += 1) {
        var r = (k % 2 === 0) ? outerR : innerR;
        var a = (Math.PI * k) / pts - Math.PI * 0.5;
        var px = cx + Math.cos(a) * r;
        var py = cy + Math.sin(a) * r;
        if (k === 0) { c.moveTo(px, py); }
        else { c.lineTo(px, py); }
      }
      c.closePath();
      c.fill();
      c.restore();
    }

    function drawDiamond(c, cx, cy, r, fill, stroke, lw) {
      c.beginPath();
      c.moveTo(cx, cy - r);
      c.lineTo(cx + r * 0.88, cy);
      c.lineTo(cx, cy + r);
      c.lineTo(cx - r * 0.88, cy);
      c.closePath();
      c.fillStyle = fill;
      c.fill();
      c.strokeStyle = stroke;
      c.lineWidth = lw;
      c.stroke();
    }

    function drawTriangle(c, cx, cy, r, fill, stroke, lw) {
      c.beginPath();
      c.moveTo(cx, cy - r);
      c.lineTo(cx + r * 0.96, cy + r * 0.78);
      c.lineTo(cx - r * 0.96, cy + r * 0.78);
      c.closePath();
      c.fillStyle = fill;
      c.fill();
      c.strokeStyle = stroke;
      c.lineWidth = lw;
      c.stroke();
    }

    function buildActiveDecorSet(snapshot) {
      var map = {};
      var count = 0;
      var i;
      var visuals = snapshot && snapshot.activeDecorVisuals;
      if (visuals && visuals.length) {
        for (i = 0; i < visuals.length; i += 1) {
          var v = visuals[i];
          var id = (typeof v === 'string') ? v : (v && v.id);
          if (id && !map[id]) { map[id] = true; count += 1; }
        }
      }
      var ids = (snapshot && (snapshot.activeDecorIds || snapshot.activeDecors)) || (options.save && options.save.activeDecors) || [];
      for (i = 0; i < ids.length; i += 1) {
        if (ids[i] && !map[ids[i]]) { map[ids[i]] = true; count += 1; }
      }
      map._count = count;
      return map;
    }

    function drawBackground() {
      // Single cached blit replaces 3 per-frame gradients & 1 static clip!
      if (!bgCacheCanvas || (!bgCacheValid && getImg('bg_midnight_shop'))) {
        buildBgCache();
      }
      if (bgCacheCanvas) {
        ctx.drawImage(bgCacheCanvas, 0, 0, layout.width, layout.height);
      } else {
        ctx.fillStyle = '#1E130E';
        ctx.fillRect(0, 0, layout.width, layout.height);
      }

      // Clipless falling snow strictly contained within upper window glass bounds
      var winX = layout.bgDx + layout.bgDw * 0.165;
      var winY = layout.bgDy + 4;
      var winW = layout.bgDw * 0.670;
      var winH = layout.bgDh * 0.232;
      if (winY + winH > 0) {
        var snowCap = reducedMotion ? Math.round(snowflakes.length * 0.4) : snowflakes.length;
        var s;
        for (s = 0; s < snowCap; s += 1) {
          var fl = snowflakes[s];
          var fx = winX + clamp(fl.u + Math.sin(time * fl.sway + fl.phase) * 0.025, 0.02, 0.98) * winW;
          var fy = winY + fl.v * winH;
          if (fy < 2 || fy > winY + winH - 2) { continue; }
          var edgeFade = Math.min(1, Math.min(fy - winY, winY + winH - fy) / 14);
          ctx.fillStyle = 'rgba(232,243,255,' + (fl.alpha * clamp(edgeFade, 0, 1)).toFixed(2) + ')';
          ctx.beginPath();
          ctx.arc(fx, fy, fl.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Soft warm amber lantern halos (normal blend, zero unsupported composite modes)
      if (glowStamps.amber) {
        ctx.save();
        var lanternCoords = [
          { x: layout.bgDx + layout.bgDw * 0.281, y: layout.bgDy + layout.bgDh * 0.091, ph: 0 },
          { x: layout.bgDx + layout.bgDw * 0.720, y: layout.bgDy + layout.bgDh * 0.090, ph: 1.9 }
        ];
        var l;
        for (l = 0; l < lanternCoords.length; l += 1) {
          var lc = lanternCoords[l];
          var swayX = reducedMotion ? 0 : Math.sin(time * 0.9 + lc.ph) * 3.5;
          var pulse = 0.28 + Math.sin(time * 2.0 + lc.ph) * 0.05 + feverBlend * 0.14;
          var r = layout.bgDw * (0.23 + feverBlend * 0.04);
          ctx.globalAlpha = pulse;
          ctx.drawImage(glowStamps.amber, lc.x + swayX - r, lc.y - r, r * 2, r * 2);
        }
        ctx.restore();
      }
    }

    function drawBoothDecors(decorMap) {
      if (!decorMap || decorMap._count <= 0) { return; }
      var bx = layout.bgDx;
      var by = layout.bgDy;
      var bw = layout.bgDw;
      var bh = layout.bgDh;
      var winX = bx + bw * 0.16;
      var winW = bw * 0.68;
      var winTop = Math.max(layout.safeTop * 0.18, by + bh * 0.02);
      var winBot = by + bh * 0.242;

      ctx.save();

      // ---- WINDOW & LIGHTING DECOR GROUP ----
      if (decorMap.snow_window_curtain) {
        // Pleated indigo noren valance across upper window
        var flapCount = 5;
        var flapW = winW / flapCount;
        var f;
        for (f = 0; f < flapCount; f += 1) {
          var fx = winX + f * flapW + 2;
          var fSway = reducedMotion ? 0 : Math.sin(time * 1.4 + f * 0.8) * 1.8;
          ctx.fillStyle = (f % 2 === 0) ? '#203252' : '#263C61';
          ctx.strokeStyle = '#151E30';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(fx, winTop);
          ctx.lineTo(fx + flapW - 4, winTop);
          ctx.lineTo(fx + flapW - 4 + fSway, winTop + 26);
          ctx.quadraticCurveTo(fx + flapW * 0.5 + fSway, winTop + 31, fx + fSway, winTop + 26);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#E8C984';
          ctx.beginPath();
          ctx.arc(fx + (flapW - 4) * 0.5 + fSway * 0.5, winTop + 14, 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (decorMap.copper_vent_hood) {
        // Subtle warm copper sheen bar echoing range hood rim
        var hoodY = Math.max(4, by + bh * 0.015);
        drawRoundRectPath(ctx, bx + bw * 0.22, hoodY, bw * 0.56, 11, 5);
        ctx.fillStyle = '#9C4D27';
        ctx.fill();
        ctx.strokeStyle = '#E8B85C';
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }

      if (decorMap.warm_paper_lantern) {
        // Mini glowing amber paper lanterns flanking outer window edges
        var lSide;
        for (lSide = 0; lSide < 2; lSide += 1) {
          var lx = lSide === 0 ? (winX + 18) : (winX + winW - 18);
          var ly = winTop + 36;
          var ls = reducedMotion ? 0 : Math.sin(time * 1.6 + lSide * 2) * 2.2;
          if (glowStamps.amber) {
            ctx.save();
            ctx.globalAlpha = 0.28;
            ctx.drawImage(glowStamps.amber, lx + ls - 24, ly - 24, 48, 48);
            ctx.restore();
          }
          ctx.strokeStyle = '#3B1E14';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(lx, winTop); ctx.lineTo(lx + ls, ly - 9);
          ctx.stroke();
          ctx.fillStyle = '#E89B2D';
          ctx.beginPath();
          ctx.ellipse(lx + ls, ly, 8.5, 11, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#3B1E14';
          ctx.fillRect(lx + ls - 5, ly - 12, 10, 3);
          ctx.fillRect(lx + ls - 5, ly + 9, 10, 3);
        }
      }

      if (decorMap.stained_glass_lamp) {
        // Three warm stained-glass pendant bulbs draped along top edge
        var sgCols = ['#F4B942', '#52B79A', '#E06D53'];
        var sg;
        for (sg = 0; sg < 3; sg += 1) {
          var sx = bx + bw * (0.36 + sg * 0.14);
          var sy = winTop + 20 + (sg === 1 ? 8 : 0);
          if (glowStamps.gold) {
            ctx.save();
            ctx.globalAlpha = 0.22;
            ctx.drawImage(glowStamps.gold, sx - 18, sy - 18, 36, 36);
            ctx.restore();
          }
          ctx.strokeStyle = '#2A1810';
          ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.moveTo(sx, winTop); ctx.lineTo(sx, sy - 6); ctx.stroke();
          ctx.fillStyle = sgCols[sg];
          ctx.beginPath();
          ctx.moveTo(sx - 7, sy + 5);
          ctx.quadraticCurveTo(sx, sy - 9, sx + 7, sy + 5);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }
      }

      if (decorMap.brass_bell_door) {
        var bellX = winX + winW - 34;
        var bellY = winBot - 16;
        var bellSw = reducedMotion ? 0 : Math.sin(time * 2.2) * 2;
        ctx.fillStyle = '#E0AC43';
        ctx.strokeStyle = '#3B1E14';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(bellX + bellSw, bellY, 7.5, Math.PI, 0);
        ctx.lineTo(bellX + bellSw + 9, bellY + 7);
        ctx.lineTo(bellX + bellSw - 9, bellY + 7);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(bellX + bellSw, bellY + 9, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }

      if (decorMap.snow_pine_bonsai) {
        var pbx = winX + 26;
        var pby = winBot - 6;
        ctx.fillStyle = '#355E3B';
        ctx.strokeStyle = '#1E2C22';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.ellipse(pbx, pby - 12, 16, 8, -0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ECF4FF';
        ctx.beginPath();
        ctx.ellipse(pbx - 3, pby - 16, 9, 3.5, -0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#6E3B25';
        ctx.fillRect(pbx - 8, pby - 5, 16, 8);
      }

      // ---- WALL DECOR GROUP ----
      if (decorMap.chili_garland) {
        var cgY = winBot + 4;
        ctx.strokeStyle = '#5A3820';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(winX, cgY);
        ctx.quadraticCurveTo(winX + 46, cgY + 14, winX + 92, cgY + 2);
        ctx.stroke();
        var ch;
        for (ch = 0; ch < 5; ch += 1) {
          var cxp = winX + 14 + ch * 16;
          var cyp = cgY + Math.sin((ch / 4) * Math.PI) * 9 + 4;
          ctx.fillStyle = (ch % 2 === 0) ? '#C8281B' : '#A61E14';
          ctx.beginPath();
          ctx.ellipse(cxp, cyp + 4, 3.2, 7.5, (ch - 2) * 0.14, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (decorMap.vintage_menu_board) {
        var mbX = Math.max(layout.safeLeft + 8, bx + bw * 0.04);
        var mbY = winBot + 14;
        drawRoundRectPath(ctx, mbX, mbY, 24, 48, 3);
        ctx.fillStyle = '#3B2316';
        ctx.fill();
        ctx.strokeStyle = '#D9A74A';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.fillStyle = '#EBD39D';
        ctx.fillRect(mbX + 6, mbY + 8, 12, 2.5);
        ctx.fillRect(mbX + 6, mbY + 16, 12, 2.5);
        ctx.fillRect(mbX + 6, mbY + 24, 12, 2.5);
        ctx.fillRect(mbX + 6, mbY + 32, 9, 2.5);
      }

      if (decorMap.calligraphy_scroll) {
        var csX = Math.min(layout.width - layout.safeRight - 30, bx + bw * 0.90);
        var csY = winBot + 12;
        ctx.fillStyle = '#F2E3C6';
        ctx.strokeStyle = '#5A3420';
        ctx.lineWidth = 1.4;
        ctx.fillRect(csX, csY, 20, 44);
        ctx.strokeRect(csX, csY, 20, 44);
        ctx.fillStyle = '#5A3420';
        ctx.fillRect(csX - 3, csY - 2, 26, 4);
        ctx.fillRect(csX - 3, csY + 42, 26, 4);
        ctx.fillStyle = '#3B1E14';
        ctx.fillRect(csX + 8, csY + 10, 4, 22);
        ctx.fillStyle = '#C8281B';
        ctx.fillRect(csX + 12, csY + 31, 4, 4);
      }

      if (decorMap.photo_memory_wall) {
        var pmX = Math.min(layout.width - layout.safeRight - 56, layout.potCx + layout.potRadius * 0.65);
        var pmY = Math.max(layout.safeTop + 56, winBot - 2);
        var pm;
        for (pm = 0; pm < 3; pm += 1) {
          ctx.save();
          ctx.translate(pmX + pm * 16, pmY + (pm % 2) * 5);
          ctx.rotate((pm - 1) * 0.14);
          ctx.fillStyle = '#FFF4E0';
          ctx.strokeStyle = '#3B1E14';
          ctx.lineWidth = 1;
          ctx.fillRect(-7, -8, 14, 17);
          ctx.strokeRect(-7, -8, 14, 17);
          ctx.fillStyle = pm === 0 ? '#5B8C5A' : (pm === 1 ? '#C84B31' : '#3B7EA1');
          ctx.fillRect(-5, -6, 10, 10);
          ctx.restore();
        }
      }

      if (decorMap.cassette_radio) {
        var crX = Math.max(layout.safeLeft + 10, layout.bowlRect.x - 10);
        var crY = Math.max(layout.safeTop + 60, layout.dinerCenter.y + layout.dinerCenter.size * 0.62);
        drawRoundRectPath(ctx, crX, crY, 34, 20, 4);
        ctx.fillStyle = '#4A2B1B';
        ctx.fill();
        ctx.strokeStyle = '#D4A152';
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.fillStyle = '#FFD86B';
        ctx.fillRect(crX + 13, crY + 6, 8, 5);
        ctx.fillStyle = '#1E110B';
        ctx.beginPath(); ctx.arc(crX + 7, crY + 11, 4, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(crX + 27, crY + 11, 4, 0, Math.PI * 2); ctx.fill();
      }

      if (decorMap.grand_mural_frame) {
        var muralImg = getImg('reunion_mural');
        var mfW = 68;
        var mfH = 38;
        var mfX = layout.potCx - mfW * 0.5;
        var mfY = Math.max(layout.safeTop + 56, layout.dinerCenter.y - mfH * 0.65);
        drawRoundRectPath(ctx, mfX - 4, mfY - 4, mfW + 8, mfH + 8, 5);
        ctx.fillStyle = '#3B2214';
        ctx.fill();
        ctx.strokeStyle = '#F6C453';
        ctx.lineWidth = 1.8;
        ctx.stroke();
        if (muralImg) {
          ctx.drawImage(muralImg, mfX, mfY, mfW, mfH);
        } else {
          ctx.fillStyle = '#B85D32';
          ctx.fillRect(mfX, mfY, mfW, mfH);
        }
      }

      // ---- TABLE & CORNER DECOR GROUP ----
      if (decorMap.porcelain_sauce_bar) {
        var psX = layout.potCx - layout.potRadius * 0.52;
        var psY = layout.potCy + layout.potRadius * 1.18;
        var pd;
        for (pd = 0; pd < 3; pd += 1) {
          ctx.fillStyle = '#FFF4E0';
          ctx.strokeStyle = '#5B8C8A';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(psX + pd * 16, psY, 6, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = pd === 0 ? '#C8281B' : (pd === 1 ? '#E5A93C' : '#6B4229');
          ctx.beginPath();
          ctx.arc(psX + pd * 16, psY, 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (decorMap.brass_teapot_set) {
        var tpX = layout.bowlRect.x + layout.bowlRect.w + 14;
        var tpY = layout.bowlRect.y + layout.bowlRect.h * 0.58;
        if (tpX < layout.potCx - 30) {
          ctx.fillStyle = '#C98F3B';
          ctx.strokeStyle = '#3B1E14';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.ellipse(tpX, tpY, 10, 8, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(tpX, tpY - 8, 3, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#FFF4E0';
          ctx.beginPath();
          ctx.arc(tpX + 14, tpY + 3, 4.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      }

      if (decorMap.plum_glass_jar) {
        var pjX = layout.plumRect.x - 18;
        var pjY = layout.plumRect.y + layout.plumRect.h * 0.56;
        if (pjX > layout.potCx + 30) {
          drawRoundRectPath(ctx, pjX - 8, pjY - 12, 16, 22, 4);
          ctx.fillStyle = 'rgba(130,38,48,0.86)';
          ctx.fill();
          ctx.strokeStyle = '#FFD86B';
          ctx.lineWidth = 1.3;
          ctx.stroke();
          ctx.fillStyle = '#D9A74A';
          ctx.fillRect(pjX - 6, pjY - 15, 12, 4);
        }
      }

      if (decorMap.wooden_cat_bed) {
        var cbX = Math.max(layout.safeLeft + 18, bx + 20);
        var cbY = layout.potCy + layout.potRadius * 0.58;
        ctx.fillStyle = '#8C5E35';
        ctx.strokeStyle = '#3B1E14';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.ellipse(cbX, cbY, 15, 9, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#E69F4E';
        ctx.beginPath();
        ctx.ellipse(cbX, cbY - 3, 10, 6.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(cbX - 7, cbY - 6); ctx.lineTo(cbX - 9, cbY - 12); ctx.lineTo(cbX - 3, cbY - 9); ctx.fill();
        ctx.beginPath();
        ctx.moveTo(cbX + 3, cbY - 9); ctx.lineTo(cbX + 8, cbY - 12); ctx.lineTo(cbX + 7, cbY - 6); ctx.fill();
      }

      if (decorMap.bamboo_screen && layout.bgDx > 24) {
        var bsX = Math.max(4, layout.bgDx - 24);
        var bsY = layout.bgDy + layout.bgDh * 0.34;
        var bBar;
        ctx.fillStyle = '#9D7B3E';
        for (bBar = 0; bBar < 4; bBar += 1) {
          ctx.fillRect(bsX + bBar * 5, bsY, 3.5, 118);
        }
      }

      if (decorMap.ceramic_lucky_cat) {
        var lcX = Math.min(layout.width - layout.safeRight - 20, layout.rivalCenter.x + layout.rivalCenter.size * 0.58);
        var lcY = layout.potCy + layout.potRadius * 0.55;
        ctx.fillStyle = '#FFF4E0';
        ctx.strokeStyle = '#3B1E14';
        ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.ellipse(lcX, lcY + 2, 9, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(lcX, lcY - 8, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#C8281B';
        ctx.fillRect(lcX - 6, lcY - 3, 12, 3);
        ctx.fillStyle = '#FFD86B';
        ctx.beginPath(); ctx.arc(lcX, lcY - 1, 2.2, 0, Math.PI * 2); ctx.fill();
      }

      if (decorMap.ice_jelly_cart) {
        var ijX = layout.plumRect.x + layout.plumRect.w * 0.5;
        var ijY = layout.plumRect.y - 8;
        ctx.fillStyle = 'rgba(255,244,224,0.88)';
        ctx.strokeStyle = '#5B8C8A';
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(ijX, ijY, 8, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#FFD86B';
        ctx.beginPath(); ctx.arc(ijX - 2, ijY - 1, 2.2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#F28B6B';
        ctx.beginPath(); ctx.arc(ijX + 3, ijY - 1, 2.0, 0, Math.PI * 2); ctx.fill();
      }

      // Cozy snowy window warm fairy sparks when 3+ decors are equipped
      if (decorMap._count >= 3 && !reducedMotion) {
        var fi;
        for (fi = 0; fi < 7; fi += 1) {
          var fx = winX + (fi + 0.5) * (winW / 7);
          var fy = winTop + 12 + Math.sin(fi * 1.3) * 8;
          var fa = 0.35 + Math.sin(time * 3.4 + fi * 1.5) * 0.30;
          ctx.fillStyle = 'rgba(255,232,150,' + clamp(fa, 0.1, 0.85).toFixed(2) + ')';
          ctx.beginPath();
          ctx.arc(fx, fy, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.restore();
    }

    function drawPortrait(spriteKey, cx, cy, size, mood, bounce, sweatTimer, isRival, labelText, invertFor2P) {
      var masked = getCircularPortrait(spriteKey);
      var bob = reducedMotion ? 0 : Math.sin(time * 2.2 + (isRival ? 1.5 : 0)) * 1.8;
      var scale = 1 + bounce * 0.11;
      var recoilX = (mood === 'shocked' && !reducedMotion) ? Math.sin(time * 34) * 3.2 : 0;
      var tilt = (mood === 'shocked' && !reducedMotion) ? Math.sin(time * 24) * 0.055 : Math.sin(time * 1.4 + (isRival ? 1 : 0)) * 0.016;
      var medR = size * 0.48;

      ctx.save();
      ctx.translate(cx + recoilX, cy + bob);
      ctx.rotate(tilt);
      ctx.scale(scale, scale);

      if (glowStamps.shadow) {
        ctx.save();
        ctx.globalAlpha = 0.60;
        ctx.drawImage(glowStamps.shadow, -medR * 1.16, -medR * 1.0 + 7, medR * 2.32, medR * 2.18);
        ctx.restore();
      }

      if (glowStamps.gold && mood === 'happy') {
        ctx.save();
        ctx.globalAlpha = 0.28 + Math.sin(time * 5) * 0.06;
        ctx.drawImage(glowStamps.gold, -medR * 1.45, -medR * 1.45, medR * 2.9, medR * 2.9);
        ctx.restore();
      } else if (glowStamps.crimson && mood === 'shocked') {
        ctx.save();
        ctx.globalAlpha = 0.28 + Math.sin(time * 9) * 0.08;
        ctx.drawImage(glowStamps.crimson, -medR * 1.42, -medR * 1.42, medR * 2.84, medR * 2.84);
        ctx.restore();
      }

      // Medallion backing (soft warm placeholder silhouette until portrait sprite decodes)
      if (masked) {
        ctx.beginPath();
        ctx.arc(0, 0, medR, 0, Math.PI * 2);
        ctx.fillStyle = isRival ? '#361914' : '#2E1E16';
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, medR, 0, Math.PI * 2);
        ctx.fillStyle = isRival ? 'rgba(84,36,24,0.42)' : 'rgba(66,42,26,0.42)';
        ctx.fill();
        if (glowStamps.amber) {
          ctx.save();
          ctx.globalAlpha = 0.24;
          ctx.drawImage(glowStamps.amber, -medR * 0.9, -medR * 0.9, medR * 1.8, medR * 1.8);
          ctx.restore();
        }
      }

      // Pre-masked portrait image (0 per-frame ctx.clip!)
      ctx.save();
      if (invertFor2P) {
        ctx.rotate(Math.PI);
      }
      if (masked) {
        ctx.drawImage(masked, -medR * 0.96, -medR * 0.96, medR * 1.92, medR * 1.92);
      }
      ctx.restore();

      // Double antique-brass rim
      ctx.strokeStyle = isRival ? '#9E3828' : '#8A4F2B';
      ctx.lineWidth = 4.2;
      ctx.beginPath();
      ctx.arc(0, 0, medR + 1, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = mood === 'happy' ? '#FFD86B' : (mood === 'shocked' ? '#FF8E66' : '#E8B85C');
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.arc(0, 0, medR - 0.5, 0, Math.PI * 2);
      ctx.stroke();

      // Compact brass nameplate ribbon (single crisp P2 badge when invertFor2P)
      if (labelText && (!layout.isLandscape || invertFor2P)) {
        var tagStr = String(labelText).slice(0, 10);
        ctx.font = '800 10px ' + getFontFamily();
        var tw = Math.min(size + 14, Math.max(36, ctx.measureText(tagStr).width + 12));
        drawRoundRectPath(ctx, -tw * 0.5, medR - 7, tw, 15, 7);
        ctx.fillStyle = isRival ? '#6E1F18' : '#3B2214';
        ctx.fill();
        ctx.strokeStyle = isRival ? '#FF9C7A' : '#FFD86B';
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.fillStyle = '#FFF4E0';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(tagStr, 0, medR + 0.5, tw - 8);
      } else {
        drawStar(ctx, 0, medR + 1, 5.2, 2.2, 4, '#FFD86B');
      }

      // Comic sweat drop overlay on shocked rival
      if (sweatTimer > 0) {
        var dropY = -medR * 0.72 + (reducedMotion ? 0 : ((time * 18) % 9));
        ctx.fillStyle = '#8FE3FF';
        ctx.strokeStyle = '#1D3557';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(-medR * 0.72, dropY - 7);
        ctx.quadraticCurveTo(-medR * 0.56, dropY + 4, -medR * 0.72, dropY + 8);
        ctx.quadraticCurveTo(-medR * 0.88, dropY + 4, -medR * 0.72, dropY - 7);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }

      if (mood === 'happy' && (!isRival || invertFor2P)) {
        var st;
        for (st = 0; st < 2; st += 1) {
          var sx = (st === 0 ? -0.92 : 0.90) * medR;
          var sy = (-0.64 + Math.sin(time * 6 + st * 2) * 0.14) * medR;
          var sr = 4.4 + Math.sin(time * 9 + st) * 1.4;
          drawStar(ctx, sx, sy, sr, sr * 0.42, 4, '#FFD86B');
        }
      }
      ctx.restore();
    }

    function drawSpeechBubble(side, anchorX, centerY, portSize) {
      var b = bubbles[side];
      if (!b || !b.text) { return; }
      if (side === 'rival' && lastSnapshot && lastSnapshot.mode === 'local_2p') { return; }
      var alpha = clamp(b.timer / 0.35, 0, 1);
      var pop = b.maxTimer - b.timer < 0.14 ? (0.8 + ((b.maxTimer - b.timer) / 0.14) * 0.25) : 1.0;
      var medR = portSize * 0.48;
      var hudFloor = Math.max(
        layout.safeTop + (layout.isLandscape ? 42 : (layout.isHalfScreen ? 38 : (layout.isDesktop ? 60 : 58))),
        (layout.orderBarBottom || 0) + 6
      );

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = '700 12px ' + getFontFamily();
      var maxW = layout.isLandscape
        ? Math.min(180, Math.max(100, layout.width * 0.21))
        : (layout.isHalfScreen ? Math.min(126, Math.max(88, layout.width * 0.32)) : Math.min(256, layout.width - layout.safeLeft - layout.safeRight - 24));
      var lines = wrapLines(ctx, b.text, maxW - 22, 3);
      if (!lines.length) { ctx.restore(); return; }

      var tw = 0;
      var i;
      for (i = 0; i < lines.length; i += 1) {
        tw = Math.max(tw, ctx.measureText(lines[i]).width);
      }
      var bw = Math.min(maxW, Math.max(66, tw + 22));
      var bh = lines.length * 16 + 14;
      var bx;
      var by;
      var placeBeside = false;

      if (layout.isLandscape || layout.isHalfScreen) {
        // Anchor outward into the wing, clamped strictly inside screen safe bounds
        var maxBx = Math.max(layout.safeLeft + 6, layout.width - layout.safeRight - bw - 6);
        bx = side === 'rival'
          ? clamp(anchorX - bw + medR * 0.6, Math.min(maxBx, layout.potCx + layout.potRadius + 6), maxBx)
          : clamp(anchorX - medR * 0.6, layout.safeLeft + 6, Math.max(layout.safeLeft + 6, Math.min(maxBx, layout.potCx - layout.potRadius - bw - 6)));
        by = clamp(centerY - medR - bh - 8, hudFloor, Math.max(hudFloor, layout.height - bh - (layout.isHalfScreen ? 84 : 58) - layout.safeBottom));
      } else {
        var spaceAbove = (centerY - medR - 14) - hudFloor;
        placeBeside = (spaceAbove < bh && layout.width >= 520);
        if (placeBeside) {
          bx = side === 'rival' ? (anchorX - medR - bw - 14) : (anchorX + medR + 14);
          bx = clamp(bx, layout.safeLeft + 10, layout.width - layout.safeRight - bw - 10);
          by = clamp(centerY - bh * 0.5, hudFloor, layout.height - bh - 12);
        } else {
          bx = side === 'rival' ? clamp(anchorX - bw + medR * 0.45, layout.safeLeft + 8, layout.width - layout.safeRight - bw - 8)
                                : clamp(anchorX - medR * 0.45, layout.safeLeft + 8, layout.width - layout.safeRight - bw - 8);
          by = Math.max(hudFloor, centerY - medR - bh - 14);
        }
      }

      ctx.translate(bx + bw * 0.5, by + bh * 0.5);
      ctx.scale(pop, pop);
      ctx.translate(-(bx + bw * 0.5), -(by + bh * 0.5));

      drawRoundRectPath(ctx, bx, by, bw, bh, 11);
      ctx.fillStyle = '#FFF4E0';
      ctx.fill();
      ctx.strokeStyle = '#3B1E14';
      ctx.lineWidth = 2.2;
      ctx.stroke();

      if (placeBeside) {
        var sy = clamp(centerY, by + 12, by + bh - 12);
        var edgeX = side === 'rival' ? (bx + bw) : bx;
        var tipX = side === 'rival' ? (edgeX + 9) : (edgeX - 9);
        ctx.fillStyle = '#FFF4E0';
        ctx.beginPath();
        ctx.moveTo(edgeX - (side === 'rival' ? 1 : -1), sy - 6);
        ctx.lineTo(tipX, sy);
        ctx.lineTo(edgeX - (side === 'rival' ? 1 : -1), sy + 6);
        ctx.closePath();
        ctx.fill();
      } else {
        var tx = clamp(anchorX, bx + 16, bx + bw - 16);
        ctx.fillStyle = '#FFF4E0';
        ctx.beginPath();
        ctx.moveTo(tx - 6, by + bh - 1);
        ctx.lineTo(tx + 6, by + bh - 1);
        ctx.lineTo(tx + (side === 'rival' ? 4 : -4), by + bh + 9);
        ctx.closePath();
        ctx.fill();
      }

      ctx.fillStyle = '#3B1E14';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (i = 0; i < lines.length; i += 1) {
        ctx.fillText(lines[i], bx + bw * 0.5, by + 13 + i * 16);
      }
      ctx.restore();
    }

    function drawBoothCharacters(snapshot) {
      var mode = snapshot ? snapshot.mode : 'brawl';
      var is2P = (mode === 'local_2p');
      var dinerKey = (dinerMood === 'happy') ? 'diner_happy' : 'diner_warm';
      var dinerName = '';
      var loc = getLocale();
      if (snapshot && snapshot.playerSauceId && loc && loc.SAUCES) {
        var sObj;
        for (var si = 0; si < loc.SAUCES.length; si += 1) {
          if (loc.SAUCES[si] && loc.SAUCES[si].id === snapshot.playerSauceId) {
            sObj = loc.SAUCES[si]; break;
          }
        }
        dinerName = (sObj && sObj.shortName) || '';
      }
      drawPortrait(dinerKey, layout.dinerCenter.x, layout.dinerCenter.y, layout.dinerCenter.size, dinerMood, dinerBounce, 0, false, dinerName, false);

      var showRival = (mode !== 'sandbox');
      if (showRival) {
        var rivalKey = 'rival_smug';
        var rivalLabel = '';
        if (is2P) {
          rivalKey = 'rival_smug';
          rivalLabel = 'P2';
        } else if (mode === 'story' && snapshot && snapshot.nightGuest) {
          if (snapshot.nightGuest.portraitKey) {
            rivalKey = snapshot.nightGuest.portraitKey;
          }
          rivalLabel = snapshot.nightGuest.guestName || snapshot.nightGuest.name || '';
        } else if (snapshot && snapshot.rival && snapshot.rival.portraitKey) {
          rivalKey = snapshot.rival.portraitKey;
          rivalLabel = snapshot.rival.name || '';
        } else if (snapshot && snapshot.rival && snapshot.rival.name) {
          rivalLabel = snapshot.rival.name;
        }
        if (rivalKey === dinerKey || rivalKey === 'diner_warm' || rivalKey === 'diner_happy') {
          rivalKey = 'rival_smug';
        }
        // Only swap to rival_shocked if base portrait is rival_smug; keep distinct portraits recognizable
        if (rivalMood === 'shocked' && rivalKey === 'rival_smug') {
          rivalKey = 'rival_shocked';
        }
        drawPortrait(rivalKey, layout.rivalCenter.x, layout.rivalCenter.y, layout.rivalCenter.size, rivalMood, rivalBounce, rivalSweatTimer, true, rivalLabel, is2P);
      }

      drawSpeechBubble('player', layout.dinerCenter.x, layout.dinerCenter.y, layout.dinerCenter.size);
      if (showRival && !is2P) {
        drawSpeechBubble('rival', layout.rivalCenter.x, layout.rivalCenter.y, layout.rivalCenter.size);
      }
    }

    function drawHotpotAndBroth(snapshot, decorMap) {
      var cx = layout.potCx;
      var cy = layout.potCy;
      var r = layout.potRadius;
      var imgSize = layout.potImgSize;
      var brothR = layout.brothRadius;
      var brothId = (snapshot && snapshot.brothId) || 'sichuan_red';
      var potImg = getImg('pot_copper_9grid');
      var cells = (snapshot && snapshot.cells) || [];

      // Warm hearth bounce light matching fever state (normal blend, zero extra lighter op)
      if (glowStamps.amber) {
        ctx.save();
        ctx.globalAlpha = 0.14 + feverBlend * 0.28;
        var gR = r * (1.28 + feverBlend * 0.12);
        ctx.drawImage(glowStamps.amber, cx - gR, cy - gR, gR * 2, gR * 2);
        ctx.restore();
      }

      // Solid rotating pre-masked circular broth sprite (0 per-frame ctx.clip!)
      var brothSprite = ensureBrothCache(brothId);
      if (brothSprite) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(brothAngle);
        var bScale = 1.0 + Math.sin(time * 2.1) * 0.012 + feverBlend * 0.02;
        var bD = brothR * 2 * bScale;
        ctx.drawImage(brothSprite, -bD * 0.5, -bD * 0.5, bD, bD);
        ctx.restore();
      } else {
        ctx.fillStyle = BROTH_COLOR_FALLBACK[brothId] || '#A62319';
        ctx.beginPath();
        ctx.arc(cx, cy, brothR, 0, Math.PI * 2);
        ctx.fill();
      }

      // Diegetic 9-grid thermodynamic heat-zone cues (clipped cleanly inside broth area mathematically)
      var cellSize = r * 0.56;
      var ci;
      for (ci = 0; ci < 9; ci += 1) {
        var meta = CELL_COORDS[ci];
        var vc = VISUAL_CELL_CENTERS[ci];
        var cellData = cells[ci] || null;
        var cellX = cx + vc.cx * r;
        var cellY = cy + vc.cy * r;

        if (meta.zone === 'center') {
          // Incandescent golden ember center frame signaling 1.6x furious boil
          if (glowStamps.gold) {
            ctx.save();
            ctx.globalAlpha = 0.20 + Math.sin(time * 5.0) * 0.06 + feverBlend * 0.16;
            ctx.drawImage(glowStamps.gold, cellX - cellSize * 0.65, cellY - cellSize * 0.65, cellSize * 1.3, cellSize * 1.3);
            ctx.restore();
          }
          ctx.save();
          ctx.strokeStyle = 'rgba(255,216,107,' + (0.36 + Math.sin(time * 4.5) * 0.12).toFixed(2) + ')';
          ctx.lineWidth = 2.0;
          drawRoundRectPath(ctx, cellX - cellSize * 0.44, cellY - cellSize * 0.44, cellSize * 0.88, cellSize * 0.88, 10);
          ctx.stroke();
          ctx.restore();
        } else if (meta.zone === 'corner') {
          // Calm cool corner hideout crescent ticks signaling 0.55x anti-steal slow zone
          ctx.save();
          ctx.strokeStyle = 'rgba(205,228,255,0.28)';
          ctx.lineWidth = 1.6;
          var tk = cellSize * 0.26;
          var ox = (ci === 0 || ci === 6) ? -1 : 1;
          var oy = (ci === 0 || ci === 2) ? -1 : 1;
          var hx = cellX + ox * cellSize * 0.34;
          var hy = cellY + oy * cellSize * 0.34;
          ctx.beginPath();
          ctx.moveTo(hx - ox * tk * 0.7, hy);
          ctx.lineTo(hx, hy);
          ctx.lineTo(hx, hy - oy * tk * 0.7);
          ctx.stroke();
          ctx.restore();
        }

        // Hover highlight on desktop mouseover
        if (hoverCell === ci) {
          ctx.save();
          drawRoundRectPath(ctx, cellX - cellSize * 0.46, cellY - cellSize * 0.46, cellSize * 0.92, cellSize * 0.92, 10);
          ctx.fillStyle = 'rgba(255,232,140,0.12)';
          ctx.fill();
          ctx.strokeStyle = 'rgba(255,216,107,0.72)';
          ctx.lineWidth = 2.2;
          ctx.stroke();
          ctx.restore();
        }

        if (cellData && cellData.chiliSurgeTimer > 0 && glowStamps.crimson) {
          ctx.save();
          ctx.globalAlpha = 0.32 + Math.sin(time * 11 + ci) * 0.08;
          ctx.drawImage(glowStamps.crimson, cellX - cellSize * 0.62, cellY - cellSize * 0.62, cellSize * 1.24, cellSize * 1.24);
          ctx.restore();
        }

        // Organic iced plum slush radial stamp + frost arcs (no hard-edged hitbox rectangle!)
        if (cellData && cellData.plumFrostTimer > 0) {
          var fAlpha = clamp(cellData.plumFrostTimer / 0.8, 0, 1);
          if (glowStamps.ice) {
            ctx.save();
            ctx.globalAlpha = 0.56 * fAlpha;
            ctx.drawImage(glowStamps.ice, cellX - cellSize * 0.58, cellY - cellSize * 0.58, cellSize * 1.16, cellSize * 1.16);
            ctx.restore();
          }
          ctx.save();
          ctx.strokeStyle = 'rgba(220,250,255,' + (0.68 * fAlpha).toFixed(2) + ')';
          ctx.lineWidth = 2.0;
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.arc(cellX, cellY, cellSize * 0.38, time * 0.8, time * 0.8 + Math.PI * 1.7);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.restore();
        }

        if (cellData && cellData.oilSplash > 0.04) {
          ctx.save();
          ctx.strokeStyle = 'rgba(255,232,160,' + (cellData.oilSplash * 0.52).toFixed(2) + ')';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.arc(cellX, cellY, cellSize * (0.18 + (1 - cellData.oilSplash) * 0.32), 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
      }

      // Per-cell boiling bubbles strictly clamped within brothRadius
      var bi;
      for (bi = 0; bi < cellBubbles.length; bi += 1) {
        var b = cellBubbles[bi];
        var vcB = VISUAL_CELL_CENTERS[b.cellIdx];
        var cData = cells[b.cellIdx];
        var frozen = cData && cData.plumFrostTimer > 0;
        var bInt = cData ? cData.bubbleIntensity : (CELL_COORDS[b.cellIdx].zone === 'center' ? 1.6 : (CELL_COORDS[b.cellIdx].zone === 'cross' ? 1.0 : 0.55));
        if (frozen) { bInt *= 0.25; }
        var bp = clampUnheldPos(cx + (vcB.cx + b.ox) * r, cy + (vcB.cy + b.oy) * r, brothR * 0.88);
        var t = b.age / b.life;
        var br = Math.sin(t * Math.PI) * b.maxR * r * (0.72 + bInt * 0.22);
        if (br > 1.2) {
          var bAlpha = (1 - Math.abs(t * 2 - 1)) * clamp(0.42 + bInt * 0.16, 0.18, 0.80);
          ctx.fillStyle = frozen ? 'rgba(215,248,255,' + (bAlpha * 0.7).toFixed(2) + ')'
                        : (brothId === 'canton_gold' ? 'rgba(255,244,196,' + bAlpha.toFixed(2) + ')' : 'rgba(255,212,130,' + bAlpha.toFixed(2) + ')');
          ctx.beginPath();
          ctx.arc(bp.x, bp.y, br, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Broth-authentic floating garnish specks (strictly within brothR * 0.84)
      var si;
      for (si = 0; si < specks.length; si += 1) {
        var sp = specks[si];
        var sx = cx + Math.cos(sp.angle) * sp.radius * brothR * 0.84;
        var sy = cy + Math.sin(sp.angle) * sp.radius * brothR * 0.84;
        ctx.save();
        ctx.translate(sx, sy);
        ctx.rotate(sp.rot);
        if (brothId === 'canton_gold') {
          if (sp.kind === 0) {
            ctx.fillStyle = '#C9382B'; // goji berry
            ctx.beginPath(); ctx.ellipse(0, 0, 3.6 * sp.scale, 2.2 * sp.scale, 0, 0, Math.PI * 2); ctx.fill();
          } else {
            ctx.fillStyle = '#DCE6B2'; // ginger/scallion pearl
            ctx.beginPath(); ctx.arc(0, 0, 2.6 * sp.scale, 0, Math.PI * 2); ctx.fill();
          }
        } else if (brothId === 'northeast_brass') {
          if (sp.kind === 0) {
            ctx.fillStyle = '#E8DEB5'; // sauerkraut shred
            ctx.fillRect(-5 * sp.scale, -1.2, 10 * sp.scale, 2.4);
          } else {
            ctx.fillStyle = '#6E4628'; // star anise / peppercorn
            ctx.beginPath(); ctx.arc(0, 0, 2.3 * sp.scale, 0, Math.PI * 2); ctx.fill();
          }
        } else if (brothId === 'tomyum_amber') {
          if (sp.kind === 0) {
            ctx.fillStyle = '#C83422'; // bird's-eye chili ring
            ctx.beginPath(); ctx.ellipse(0, 0, 4.4 * sp.scale, 2.0 * sp.scale, 0, 0, Math.PI * 2); ctx.fill();
          } else if (sp.kind === 1) {
            ctx.fillStyle = '#78A846'; // kaffir lime bit
            ctx.beginPath(); ctx.ellipse(0, 0, 4.0 * sp.scale, 2.2 * sp.scale, 0.3, 0, Math.PI * 2); ctx.fill();
          } else {
            ctx.fillStyle = '#E8D59B'; // lemongrass slice
            ctx.fillRect(-4.5 * sp.scale, -1.3, 9 * sp.scale, 2.6);
          }
        } else {
          if (sp.kind === 0) {
            ctx.fillStyle = '#9B1612';
            ctx.beginPath(); ctx.ellipse(0, 0, 5.0 * sp.scale, 2.2 * sp.scale, 0, 0, Math.PI * 2); ctx.fill();
          } else if (sp.kind === 1) {
            ctx.strokeStyle = '#6EA646';
            ctx.lineWidth = 2;
            ctx.beginPath(); ctx.arc(0, 0, 3.0 * sp.scale, 0, Math.PI * 2); ctx.stroke();
          } else {
            ctx.fillStyle = '#3A1A10';
            ctx.beginPath(); ctx.arc(0, 0, 2.1 * sp.scale, 0, Math.PI * 2); ctx.fill();
          }
        }
        ctx.restore();
      }

      // Soft curved oil specular highlights
      ctx.strokeStyle = 'rgba(255,244,220,0.22)';
      ctx.lineWidth = 3.0;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(cx, cy, brothR * 0.80, -2.55 + Math.sin(time * 0.8) * 0.08, -1.75 + Math.sin(time * 0.8) * 0.08);
      ctx.stroke();

      // Hammered Copper 9-Grid Frame Overlay
      if (potImg) {
        ctx.drawImage(potImg, cx - imgSize * 0.5, cy - imgSize * 0.5, imgSize, imgSize);
      } else {
        ctx.strokeStyle = '#B85D32';
        ctx.lineWidth = 18;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 1.02, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Refined Spring Festival Reunion Copper Pot decor: curved golden filigree + embossed studs + swaying silk tassels
      if (decorMap && decorMap.lny_reunion_pot) {
        ctx.save();
        ctx.strokeStyle = '#E8B84E';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 1.08, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(255,244,224,0.65)';
        ctx.lineWidth = 1.2;
        ctx.setLineDash([7, 7]);
        ctx.beginPath();
        ctx.arc(cx, cy, r * 1.12, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // Embossed rounded antique-gold rim studs (no harsh geometric stars)
        var mi;
        for (mi = 0; mi < 12; mi += 1) {
          var ma = (Math.PI * 2 * mi) / 12;
          var mx = cx + Math.cos(ma) * r * 1.10;
          var my = cy + Math.sin(ma) * r * 1.10;
          ctx.fillStyle = '#FFD86B';
          ctx.strokeStyle = '#5A2B12';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(mx, my, 3.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }

        // Swaying curved multi-strand crimson silk tassels from both brass handles
        var sideSign;
        for (sideSign = -1; sideSign <= 1; sideSign += 2) {
          var hx = cx + sideSign * r * 1.30;
          var hy = cy + r * 0.14;
          var swing = reducedMotion ? 0 : Math.sin(time * 2.2 + sideSign) * 5;
          // Gold knot clasp & cord
          ctx.strokeStyle = '#B81F15';
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.moveTo(hx, hy);
          ctx.quadraticCurveTo(hx + swing * 0.35, hy + 14, hx + swing * 0.85, hy + 26);
          ctx.stroke();
          ctx.fillStyle = '#C8281B';
          ctx.strokeStyle = '#FFD86B';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.ellipse(hx + swing * 0.8, hy + 26, 5.2, 4.0, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          // Organic curved silk tassel strands
          var ts;
          for (ts = -2; ts <= 2; ts += 1) {
            ctx.strokeStyle = (ts % 2 === 0) ? '#D92E20' : '#9E1A10';
            ctx.lineWidth = 2.1;
            ctx.beginPath();
            ctx.moveTo(hx + swing * 0.8 + ts * 1.5, hy + 29);
            ctx.quadraticCurveTo(hx + swing * 1.05 + ts * 2.5, hy + 40, hx + swing * 1.2 + ts * 3.1, hy + 49);
            ctx.stroke();
          }
          // Tiny gold top bead
          ctx.fillStyle = '#FFD86B';
          ctx.beginPath();
          ctx.arc(hx, hy + 2, 4.0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }

    function drawCrispyRing(x, y, radius, item, brothId) {
      var prog = clamp(item.progress || 0, 0, 1.5);
      var st = item.state || 'raw';
      var isPerfect = Boolean(item.isPerfect || item.quality === 'perfect_crispy');
      var isLightBroth = Boolean(BROTH_IS_LIGHT[brothId]);

      ctx.save();
      // Heavy high-contrast dark espresso halo casing guarantees >= 7:1 contrast on ALL 4 broths
      ctx.strokeStyle = 'rgba(18, 9, 5, 0.90)';
      ctx.lineWidth = 9.0;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.stroke();

      var startA = -Math.PI * 0.5;
      if (st === 'crispy' || isPerfect) {
        var pulse = reducedMotion ? 1 : (1 + Math.sin(time * 12) * 0.12);
        var sweep = Math.PI * 2 * (7 / 8);
        ctx.strokeStyle = isPerfect ? '#FFF8E6' : (isLightBroth ? '#FFE866' : '#FFD86B');
        ctx.lineWidth = isPerfect ? (4.6 * pulse) : 4.2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(x, y, radius, startA, startA + sweep);
        ctx.stroke();

        // Colorblind-safe pulsing bright gold star marker on ALL crispy items
        var starAng = startA + sweep;
        var sx = x + Math.cos(starAng) * radius;
        var sy = y + Math.sin(starAng) * radius;
        var sr = isPerfect ? (8.8 + Math.sin(time * 9) * 1.4) : (6.8 + Math.sin(time * 7) * 0.9);
        drawStar(ctx, sx, sy, sr + 1.8, (sr + 1.8) * 0.44, 4, '#120905');
        drawStar(ctx, sx, sy, sr, sr * 0.44, 4, isPerfect ? '#FFF8E6' : '#FFD86B');
      } else if (st === 'overcooked' || item.quality === 'burnt') {
        // Colorblind-safe dashed ring + crisp dark-rimmed X smoky badge
        ctx.strokeStyle = '#C4B4BE';
        ctx.lineWidth = 3.6;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        var xx = x + radius * 0.72;
        var xy = y - radius * 0.72;
        ctx.fillStyle = '#180E0B';
        ctx.strokeStyle = '#D4C2CC';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(xx, xy, 7.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = '#FFF4E0';
        ctx.lineWidth = 2.0;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(xx - 3.4, xy - 3.4); ctx.lineTo(xx + 3.4, xy + 3.4);
        ctx.moveTo(xx + 3.4, xy - 3.4); ctx.lineTo(xx - 3.4, xy + 3.4);
        ctx.stroke();
      } else {
        var frac = clamp(prog / 0.82, 0.04, 1);
        ctx.strokeStyle = prog >= 0.45 ? (isLightBroth ? '#FF9D2E' : '#F6A823') : '#FFF4E0';
        ctx.lineWidth = 3.8;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(x, y, radius, startA, startA + Math.PI * 2 * frac);
        ctx.stroke();
      }
      ctx.restore();
    }

    function drawIngredientsAndSteam(snapshot) {
      var items = (snapshot && snapshot.items) || [];
      var brothId = (snapshot && snapshot.brothId) || 'sichuan_red';
      var baseSize = clamp(layout.potRadius * 0.40, 40, 70);
      var maxUnheldR = layout.potRadius * 0.78;
      var cellCounts = {};
      var cellSeen = {};
      var ci;
      for (ci = 0; ci < items.length; ci += 1) {
        if (!items[ci].heldBy) {
          var ck = String(items[ci].cellIdx);
          cellCounts[ck] = (cellCounts[ck] || 0) + 1;
        }
      }

      var i;
      for (i = 0; i < items.length; i += 1) {
        var item = items[i];
        var pos = potToScreen(item.x, item.y);
        var held = Boolean(item.heldBy);
        if (!held) {
          var ck2 = String(item.cellIdx);
          var cnt = cellCounts[ck2] || 1;
          if (cnt > 1) {
            var slot = cellSeen[ck2] || 0;
            cellSeen[ck2] = slot + 1;
            var fanAng = (Math.PI * 2 * slot) / cnt + 0.4;
            var fanR = Math.min(16, layout.potRadius * 0.11);
            pos = { x: pos.x + Math.cos(fanAng) * fanR, y: pos.y + Math.sin(fanAng) * fanR * 0.72 };
          }
          // Strictly clamp corner items inside potRadius * 0.78 so food never spills onto player medallion
          pos = clampUnheldPos(pos.x, pos.y, maxUnheldR);
        }

        var isCrispy = (item.state === 'crispy' || item.quality === 'perfect_crispy');
        var isOver = (item.state === 'overcooked' || item.quality === 'burnt');
        var prog = clamp(item.progress || 0, 0, 1.5);
        var hasDistinctCooked = Boolean(item.cookedSpriteKey && item.cookedSpriteKey !== item.spriteKey);
        var rawImg = getImg(item.spriteKey) || getImg('tripe_raw');
        var cookedImg = getImg(item.cookedSpriteKey || item.spriteKey) || rawImg;

        var heatSpeed = (CELL_COORDS[clamp(item.cellIdx || 0, 0, 8)].zone === 'center') ? 4.4 : 2.1;
        var bobY = (held || reducedMotion) ? 0 : Math.sin(time * heatSpeed + (item.wobblePhase || 0)) * 2.2;
        var wobble = Math.sin((item.wobblePhase || 0) + time * 1.4) * (held ? 0.05 : 0.08);
        var scale = held ? 1.16 : ((isCrispy || prog >= 0.78) ? (1.06 + (reducedMotion ? 0 : Math.sin(time * 8 + item.uid) * 0.05)) : 1.0);
        if (item.quality === 'burnt') { scale *= 0.82; }
        var liftY = (held ? -14 : 0) + bobY;

        if (glowStamps.shadow && held) {
          ctx.save();
          ctx.globalAlpha = 0.42;
          ctx.drawImage(glowStamps.shadow, pos.x - baseSize * 0.44, pos.y - baseSize * 0.28 + 4, baseSize * 0.88, baseSize * 0.58);
          ctx.restore();
        }

        // Warm golden glaze halo for ALL simmering/crispy foods (progress >= 0.78 even single-sprite!)
        if ((isCrispy || item.mercyTarget || prog >= 0.78) && glowStamps.gold) {
          ctx.save();
          ctx.globalAlpha = isCrispy
            ? (item.isPerfect ? 0.52 : 0.36)
            : (0.24 * clamp((prog - 0.70) / 0.14, 0, 1));
          var ga = baseSize * 0.80;
          ctx.drawImage(glowStamps.gold, pos.x - ga, pos.y + liftY - ga, ga * 2, ga * 2);
          ctx.restore();
        }

        ctx.save();
        ctx.translate(pos.x, pos.y + liftY);
        ctx.rotate(wobble);
        ctx.scale(scale, scale);

        if (isOver) {
          ctx.globalAlpha = item.quality === 'burnt' ? 0.56 : 0.78;
        }
        if (hasDistinctCooked && prog >= 0.70 && prog < 0.84 && !isOver) {
          var blend = clamp((prog - 0.70) / 0.14, 0, 1);
          if (rawImg) { ctx.drawImage(rawImg, -baseSize * 0.5, -baseSize * 0.5, baseSize, baseSize); }
          ctx.globalAlpha = (isOver ? 0.75 : 1) * blend;
          if (cookedImg) { ctx.drawImage(cookedImg, -baseSize * 0.5, -baseSize * 0.5, baseSize, baseSize); }
        } else {
          var useCooked = (prog >= 0.78 || isCrispy || isOver);
          var drawImg = useCooked ? cookedImg : rawImg;
          if (drawImg) {
            ctx.drawImage(drawImg, -baseSize * 0.5, -baseSize * 0.5, baseSize, baseSize);
          } else {
            ctx.fillStyle = isCrispy ? '#FFD86B' : '#C84B31';
            ctx.beginPath();
            ctx.arc(0, 0, baseSize * 0.35, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Specular glossy glaze sweep for cooked/crispy single-sprite foods
        if ((isCrispy || (prog >= 0.78 && !isOver))) {
          ctx.strokeStyle = 'rgba(255,248,220,0.58)';
          ctx.lineWidth = 2.6;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.arc(0, 0, baseSize * 0.28, -2.35, -1.45);
          ctx.stroke();
        }
        ctx.restore();

        // High-contrast Diegetic Crispy Ring Gauge
        drawCrispyRing(pos.x, pos.y + liftY, baseSize * 0.49, item, brothId);

        // Crisp 8px dark-outlined shape-coded owner badges
        var by = pos.y + liftY + baseSize * 0.49;
        if (item.owner === 'player') {
          drawDiamond(ctx, pos.x, by, 7.6, '#FFD86B', '#1A0C07', 2.0);
        } else if (item.owner === 'rival') {
          drawTriangle(ctx, pos.x, by + 0.5, 7.6, '#FF5240', '#1A0C07', 2.0);
        } else {
          ctx.fillStyle = '#FFF4E0';
          ctx.strokeStyle = '#1A0C07';
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.arc(pos.x, by, 5.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }

        if (item.mercyTarget) {
          ctx.strokeStyle = '#FF9C7A';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.arc(pos.x, pos.y + liftY, baseSize * 0.61 + Math.sin(time * 5) * 2.5, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // Rival 0.50s Telegraph lock-on reticle so player can react & counter-clash
      if (snapshot && snapshot.rivalStick && snapshot.rivalStick.telegraphTimer > 0) {
        var rSt = snapshot.rivalStick;
        var tMax = Math.max(0.15, rSt.telegraphMaxTimer || 0.50);
        var tFrac = clamp(rSt.telegraphTimer / tMax, 0, 1);
        var tp = clampUnheldPos(
          layout.potCx + rSt.telegraphX * layout.potRadius,
          layout.potCy + rSt.telegraphY * layout.potRadius,
          maxUnheldR
        );
        var lockR = lerp(baseSize * 0.50, baseSize * 0.92, tFrac);
        ctx.save();
        ctx.strokeStyle = '#120905';
        ctx.lineWidth = 5.0;
        ctx.beginPath();
        ctx.arc(tp.x, tp.y, lockR, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#FF4A36';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(tp.x, tp.y, lockR, 0, Math.PI * 2);
        ctx.stroke();

        // 4 crisp lock-on crosshair ticks
        var tkAng;
        for (tkAng = 0; tkAng < 4; tkAng += 1) {
          var a = tkAng * (Math.PI * 0.5) + time * 1.4;
          ctx.beginPath();
          ctx.moveTo(tp.x + Math.cos(a) * (lockR - 7), tp.y + Math.sin(a) * (lockR - 7));
          ctx.lineTo(tp.x + Math.cos(a) * (lockR + 6), tp.y + Math.sin(a) * (lockR + 6));
          ctx.stroke();
        }
        ctx.restore();
      }

      // Wispy vertical curl steam ribbons
      if (glowStamps.steam) {
        var swCap = reducedMotion ? Math.round(steamWisps.length * 0.4) : steamWisps.length;
        ctx.save();
        var sw;
        for (sw = 0; sw < swCap; sw += 1) {
          var w = steamWisps[sw];
          var wt = w.age / w.life;
          var alpha = Math.sin(wt * Math.PI) * (0.24 + feverBlend * 0.12);
          if (alpha <= 0.01) { continue; }
          var sp = potToScreen(w.nx + Math.sin(time * 1.1 + w.phase) * 0.07 + w.drift * wt, w.ny - wt * 0.90);
          var sr = layout.potRadius * w.size * (0.62 + wt * 0.48);
          ctx.globalAlpha = alpha;
          ctx.drawImage(glowStamps.steam, sp.x - sr * 0.72, sp.y - sr, sr * 1.44, sr * 2.0);
        }
        ctx.restore();
      }
    }

    function drawDippingBowlAndPlum(snapshot) {
      var br = layout.bowlRect;
      var pr = layout.plumRect;
      var sauceId = (snapshot && snapshot.playerSauceId) || 'oil';
      var sauceKey = SAUCE_KEY_MAP[sauceId] || 'sauce_oil';
      var sauceImg = getImg(sauceKey) || getImg('sauce_oil');
      var plumImg = getImg('plum_cup');

      // Player bottom-left sauce bowl with harvest bounce squash
      var bScale = 1 + bowlBounce * 0.12;
      var bCx = br.x + br.w * 0.5;
      var bCy = br.y + br.h * 0.5;
      if (glowStamps.shadow) {
        ctx.save();
        ctx.globalAlpha = 0.55;
        ctx.drawImage(glowStamps.shadow, br.x - 4, br.y + 8, br.w + 8, br.h);
        ctx.restore();
      }
      ctx.save();
      ctx.translate(bCx, bCy);
      ctx.scale(bScale, bScale);
      ctx.strokeStyle = 'rgba(246,196,83,0.48)';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(0, 0, br.w * 0.50, 0, Math.PI * 2);
      ctx.stroke();
      if (sauceImg) {
        ctx.drawImage(sauceImg, -br.w * 0.5, -br.h * 0.5, br.w, br.h);
      }
      ctx.restore();

      if (snapshot && snapshot.playerStick && snapshot.playerStick.garlicTrapActive) {
        var gImg = getImg('garlic_stink');
        var gBob = reducedMotion ? 0 : Math.sin(time * 9) * 3;
        if (glowStamps.green) {
          ctx.save();
          ctx.globalAlpha = 0.42 + Math.sin(time * 6) * 0.10;
          ctx.drawImage(glowStamps.green, br.x - 6, br.y - 12 + gBob, br.w + 12, br.h + 12);
          ctx.restore();
        }
        if (gImg) {
          ctx.drawImage(gImg, br.x + br.w * 0.22, br.y + br.h * 0.08 + gBob, br.w * 0.56, br.h * 0.56);
        }
      }

      // Bottom-right iced plum cup
      if (glowStamps.shadow) {
        ctx.save();
        ctx.globalAlpha = 0.52;
        ctx.drawImage(glowStamps.shadow, pr.x - 4, pr.y + 8, pr.w + 8, pr.h);
        ctx.restore();
      }
      var plumReady = snapshot && snapshot.skillCooldowns && snapshot.skillCooldowns.plum_splash <= 0 && (snapshot.boilMeter || 0) >= 20;
      if (plumReady && glowStamps.ice) {
        ctx.save();
        ctx.globalAlpha = 0.28 + Math.sin(time * 5.0) * 0.08;
        ctx.drawImage(glowStamps.ice, pr.x - 10, pr.y - 10, pr.w + 20, pr.h + 20);
        ctx.restore();
      }
      if (plumImg) {
        ctx.drawImage(plumImg, pr.x, pr.y, pr.w, pr.h);
      }

      // In Local 2P, mirror P2 dipping bowl & plum cup cleanly at top corners
      if (snapshot && snapshot.mode === 'local_2p') {
        var r2 = layout.p2BowlRect;
        var p2p = layout.p2PlumRect;
        var rSauceKey = SAUCE_KEY_MAP[(snapshot.rivalSauceId || 'sesame')] || 'sauce_sesame';
        var rSauceImg = getImg(rSauceKey) || getImg('sauce_sesame');
        var r2Scale = 1 + rivalBowlBounce * 0.12;
        ctx.save();
        ctx.translate(r2.x + r2.w * 0.5, r2.y + r2.h * 0.5);
        ctx.rotate(Math.PI);
        ctx.scale(r2Scale, r2Scale);
        if (rSauceImg) { ctx.drawImage(rSauceImg, -r2.w * 0.5, -r2.h * 0.5, r2.w, r2.h); }
        ctx.restore();

        ctx.save();
        ctx.translate(p2p.x + p2p.w * 0.5, p2p.y + p2p.h * 0.5);
        ctx.rotate(Math.PI);
        if (plumImg) { ctx.drawImage(plumImg, -p2p.w * 0.5, -p2p.h * 0.5, p2p.w, p2p.h); }
        ctx.restore();
      }

      // Small stinky garlic badge near rival portrait if rival bowl trapped
      if (snapshot && snapshot.rivalStick && snapshot.rivalStick.garlicTrapActive) {
        var rgImg = getImg('garlic_stink');
        var gx = layout.rivalCenter.x - layout.rivalCenter.size * 0.52;
        var gy = layout.rivalCenter.y + layout.rivalCenter.size * 0.12 + (reducedMotion ? 0 : Math.sin(time * 8) * 2.5);
        if (glowStamps.green) {
          ctx.save();
          ctx.globalAlpha = 0.40;
          ctx.drawImage(glowStamps.green, gx - 8, gy - 8, 46, 46);
          ctx.restore();
        }
        if (rgImg) {
          ctx.drawImage(rgImg, gx, gy, 30, 30);
        }
      }
    }

    function drawChopstickSprite(stick, isRival) {
      if (!stick) { return; }
      var key = isRival ? 'chopsticks_rival' : (CHOPSTICK_KEY_MAP[stick.chopstickId] || 'chopsticks_player');
      var img = getImg(key) || getImg(isRival ? 'chopsticks_rival' : 'chopsticks_player');
      var tip = potToScreen(stick.tipX, stick.tipY);
      var size = clamp(layout.potRadius * 1.18, 122, 218);

      var stunned = (stick.stunTimer > 0 || stick.garlicStunTimer > 0 || stick.chiliSneezeTimer > 0);
      var frostSlow = (stick.plumSlowTimer > 0);
      var shiverX = (stunned && !reducedMotion) ? Math.sin(time * 42) * 5 : 0;
      var lift = (stick.zLift || 0) * -10;
      var telegraphLeanX = 0;
      var telegraphLeanY = 0;

      // Anticipation lean-in during rival 0.50s telegraph
      if (isRival && stick.telegraphTimer > 0) {
        var tMax = Math.max(0.15, stick.telegraphMaxTimer || 0.50);
        var pull = Math.sin((stick.telegraphTimer / tMax) * Math.PI) * 14;
        telegraphLeanX = pull * 0.6;
        telegraphLeanY = -pull;
      }

      var baseRot = isRival ? 0.16 : 1.38;
      if (stick.grabbing) { baseRot += (isRival ? 0.08 : -0.09); }
      if (stick.clashTimer > 0) { baseRot += Math.sin(time * 36) * 0.14; }
      if (stunned) { baseRot += (isRival ? -0.35 : 0.35); }
      if (isRival && stick.telegraphTimer > 0) { baseRot -= 0.12; }

      var ax = -0.09 * size;
      var ay = -0.91 * size;

      // Soft angled contact shadow beneath chopstick shaft
      if (img) {
        ctx.save();
        ctx.globalAlpha = 0.22;
        ctx.translate(tip.x + shiverX + telegraphLeanX + 7, tip.y + lift + telegraphLeanY + 12 + (stick.zLift || 0) * 6);
        ctx.rotate(baseRot);
        ctx.drawImage(img, ax, ay, size, size);
        ctx.restore();
      }

      ctx.save();
      ctx.translate(tip.x + shiverX + telegraphLeanX, tip.y + lift + telegraphLeanY);

      // Platform follower golden shimmer perk
      if (!isRival && lastSnapshot && lastSnapshot.followerPerk && glowStamps.gold) {
        ctx.save();
        ctx.globalAlpha = 0.26 + Math.sin(time * 5.0) * 0.06;
        ctx.drawImage(glowStamps.gold, -32, -32, 64, 64);
        ctx.restore();
      }

      if (frostSlow && glowStamps.ice) {
        ctx.save();
        ctx.globalAlpha = 0.34;
        ctx.drawImage(glowStamps.ice, -28, -28, 56, 56);
        ctx.restore();
      }

      ctx.rotate(baseRot);
      if (img) {
        ctx.drawImage(img, ax, ay, size, size);
      } else {
        ctx.strokeStyle = isRival ? '#C8281B' : '#B57B3A';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(size * 0.65, -size * 0.65);
        ctx.stroke();
      }
      ctx.restore();
    }

    function drawFlights() {
      var i;
      for (i = 0; i < flights.length; i += 1) {
        var f = flights[i];
        var t = clamp(f.age / f.duration, 0, 1);
        var ease = 1 - Math.pow(1 - t, 2);
        var x = lerp(f.sx, f.tx, ease);
        var y = lerp(f.sy, f.ty, ease) - Math.sin(t * Math.PI) * 72;
        var sc = lerp(1.08, 0.56, t);
        var img = getImg(f.spriteKey) || getImg('tripe_crispy');
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(f.spin * t);
        ctx.scale(sc, sc);
        if (img) {
          ctx.drawImage(img, -f.scale * 0.5, -f.scale * 0.5, f.scale, f.scale);
        } else {
          ctx.fillStyle = '#FFD86B';
          ctx.beginPath();
          ctx.arc(0, 0, f.scale * 0.34, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }

    function drawSkillAnims() {
      if (ladleAnim) {
        var lt = ladleAnim.timer / ladleAnim.duration;
        var lImg = getImg('ladle_brass');
        var ang = lerp(-1.1, 1.35, lt);
        var rad = layout.potRadius * 0.44;
        var lx = ladleAnim.cx + Math.cos(ang) * rad * 0.55;
        var ly = ladleAnim.cy + Math.sin(ang) * rad * 0.32;
        var lSize = clamp(layout.potRadius * 0.95, 108, 178);
        if (lImg) {
          ctx.save();
          ctx.globalAlpha = 0.22 * clamp(Math.sin(lt * Math.PI) * 1.35, 0, 1);
          ctx.translate(lx + 8, ly + 12);
          ctx.rotate(ang * 0.55 - 0.2);
          ctx.drawImage(lImg, -0.26 * lSize, -0.72 * lSize, lSize, lSize);
          ctx.restore();
        }
        ctx.save();
        ctx.globalAlpha = clamp(Math.sin(lt * Math.PI) * 1.35, 0, 1);
        ctx.translate(lx, ly);
        ctx.rotate(ang * 0.55 - 0.2);
        if (lImg) {
          ctx.drawImage(lImg, -0.26 * lSize, -0.72 * lSize, lSize, lSize);
        }
        ctx.restore();
      }

      if (plumAnim) {
        var pt = plumAnim.timer / plumAnim.duration;
        var px = lerp(plumAnim.sx, plumAnim.tx, pt);
        var py = lerp(plumAnim.sy, plumAnim.ty, pt) - Math.sin(pt * Math.PI) * 86;
        var pImg = getImg('plum_cup');
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(-0.6 + pt * 1.4);
        ctx.globalAlpha = clamp(1.2 - pt * 0.4, 0, 1);
        if (pImg) { ctx.drawImage(pImg, -26, -26, 52, 52); }
        ctx.restore();
      }

      if (garlicAnim) {
        var gt = garlicAnim.timer / garlicAnim.duration;
        var gx = lerp(garlicAnim.sx, garlicAnim.tx, gt);
        var gy = lerp(garlicAnim.sy, garlicAnim.ty, gt) - Math.sin(gt * Math.PI) * 100;
        var gImg = getImg('garlic_stink');
        ctx.save();
        ctx.translate(gx, gy);
        ctx.rotate(gt * Math.PI * 3);
        if (gImg) { ctx.drawImage(gImg, -25, -25, 50, 50); }
        ctx.restore();
      }

      // Clipless crimson chili fog using pre-baked radial stamp strictly inside brothRadius
      if (chiliFogBlend > 0.01 && glowStamps.chiliFog) {
        var fogR = layout.brothRadius * 1.06;
        ctx.save();
        ctx.globalAlpha = chiliFogBlend * 0.72;
        ctx.drawImage(glowStamps.chiliFog, layout.potCx - fogR, layout.potCy - fogR, fogR * 2, fogR * 2);

        var cImg = getImg('chili_bomb');
        var ci;
        for (ci = 0; ci < 5; ci += 1) {
          var ca = time * 1.7 + ci * ((Math.PI * 2) / 5);
          var cr = layout.brothRadius * (0.34 + (ci % 2) * 0.24);
          var cxp = layout.potCx + Math.cos(ca) * cr;
          var cyp = layout.potCy + Math.sin(ca) * cr;
          ctx.globalAlpha = chiliFogBlend * 0.68;
          if (cImg) {
            ctx.save();
            ctx.translate(cxp, cyp);
            ctx.rotate(ca + 1.2);
            ctx.drawImage(cImg, -20, -20, 40, 40);
            ctx.restore();
          }
        }
        ctx.restore();
      }
    }

    function drawClashOverlay(snapshot) {
      if (!snapshot || !snapshot.clash || !snapshot.clash.active) { return; }
      var cl = snapshot.clash;
      var pos = potToScreen(cl.x, cl.y);
      var pr = 26 + (reducedMotion ? 0 : Math.sin(time * 28) * 6);
      ctx.save();
      if (glowStamps.gold) {
        ctx.globalAlpha = 0.56;
        ctx.drawImage(glowStamps.gold, pos.x - pr * 1.8, pos.y - pr * 1.8, pr * 3.6, pr * 3.6);
      }
      ctx.strokeStyle = '#FFF4E0';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, pr, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = '#FFD86B';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, pr + 8, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    function drawVfxAndPopups() {
      var i;
      for (i = 0; i < rings.length; i += 1) {
        var rg = rings[i];
        var rt = rg.age / rg.life;
        ctx.save();
        ctx.globalAlpha = clamp(1 - rt, 0, 1);
        ctx.strokeStyle = rg.color;
        ctx.lineWidth = Math.max(1, rg.lineW * (1 - rt));
        ctx.beginPath();
        ctx.arc(rg.x, rg.y, lerp(rg.startR, rg.endR, rt), 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      for (i = 0; i < particles.length; i += 1) {
        var p = particles[i];
        var pt = p.age / p.life;
        ctx.save();
        ctx.globalAlpha = clamp(1 - pt, 0, 1);
        if (p.kind === 'spark') {
          ctx.strokeStyle = p.color;
          ctx.lineWidth = Math.max(1.2, p.r * 0.72);
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - p.vx * 0.045, p.y - p.vy * 0.045);
          ctx.stroke();
        } else if (p.kind === 'star') {
          drawStar(ctx, p.x, p.y, p.r * 1.4, p.r * 0.60, 4, p.color);
        } else {
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * (p.kind === 'stink' ? (1 + pt * 0.75) : (1 - pt * 0.35)), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Soft warm corner hearth fever glow + rising embers (no flat 8px strokeRect!)
      if (feverBlend > 0.02) {
        if (glowStamps.feverRim) {
          ctx.save();
          ctx.globalAlpha = feverBlend * 0.55;
          var vr = Math.max(layout.width, layout.height) * 0.34;
          ctx.drawImage(glowStamps.feverRim, -vr * 0.45, -vr * 0.45, vr, vr);
          ctx.drawImage(glowStamps.feverRim, layout.width - vr * 0.55, -vr * 0.45, vr, vr);
          ctx.drawImage(glowStamps.feverRim, -vr * 0.45, layout.height - vr * 0.55, vr, vr);
          ctx.drawImage(glowStamps.feverRim, layout.width - vr * 0.55, layout.height - vr * 0.55, vr, vr);
          ctx.restore();
        }
        if (!reducedMotion) {
          ctx.save();
          for (i = 0; i < embers.length; i += 1) {
            var em = embers[i];
            var ex = ((em.u + Math.sin(time * 2.1 + em.phase) * 0.04 + 1) % 1) * layout.width;
            var ey = em.v * layout.height;
            ctx.globalAlpha = feverBlend * (0.42 + Math.sin(time * 8 + em.phase) * 0.22);
            ctx.fillStyle = i % 2 === 0 ? '#FFD86B' : '#FF8A2B';
            ctx.beginPath();
            ctx.arc(ex, ey, em.size, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
      }

      for (i = 0; i < popups.length; i += 1) {
        var pop = popups[i];
        var t = pop.age / pop.life;
        var a = t < 0.7 ? 1 : clamp(1 - (t - 0.7) / 0.3, 0, 1);
        var sc = pop.scale * (t < 0.14 ? (0.65 + (t / 0.14) * 0.46) : 1.0);
        ctx.save();
        ctx.globalAlpha = a;
        ctx.translate(pop.x, pop.y);
        ctx.scale(sc, sc);
        ctx.font = '800 17px ' + getFontFamily();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.strokeStyle = '#3B1E14';
        ctx.lineWidth = 4.5;
        ctx.lineJoin = 'round';
        ctx.strokeText(pop.text, 0, 0);
        ctx.fillStyle = pop.color;
        ctx.fillText(pop.text, 0, 0);
        ctx.restore();
      }

      if (flashAlpha > 0.01) {
        ctx.save();
        ctx.globalAlpha = flashAlpha;
        ctx.fillStyle = flashColor;
        ctx.fillRect(0, 0, layout.width, layout.height);
        ctx.restore();
      }
    }

    function updateEffects(dt, snapshot) {
      time += dt;
      var isFever = Boolean(snapshot && snapshot.feverTimer > 0);
      var isChili = Boolean(snapshot && snapshot.chiliCloudTimer > 0);
      feverBlend += ((isFever ? 1 : 0) - feverBlend) * clamp(dt * 4.5, 0, 1);
      chiliFogBlend += ((isChili ? 1 : 0) - chiliFogBlend) * clamp(dt * 5.0, 0, 1);

      brothAngle += dt * (isFever ? 0.18 : 0.055);
      dripTimer = Math.max(0, dripTimer - dt);
      flashAlpha = Math.max(0, flashAlpha - dt * 3.8);
      chiliBurstTimer = Math.max(0, chiliBurstTimer - dt);

      if (shakeMag > 0.1) {
        shakeX = (Math.random() - 0.5) * 2 * shakeMag;
        shakeY = (Math.random() - 0.5) * 2 * shakeMag;
        shakeMag *= Math.max(0, 1 - dt * 11);
      } else {
        shakeX = 0;
        shakeY = 0;
        shakeMag = 0;
      }

      if (dinerMoodTimer > 0) {
        dinerMoodTimer -= dt;
        if (dinerMoodTimer <= 0) { dinerMood = 'warm'; }
      }
      if (rivalMoodTimer > 0) {
        rivalMoodTimer -= dt;
        if (rivalMoodTimer <= 0) { rivalMood = 'smug'; }
      }
      rivalSweatTimer = Math.max(0, rivalSweatTimer - dt);
      dinerBounce = Math.max(0, dinerBounce - dt * 4.5);
      rivalBounce = Math.max(0, rivalBounce - dt * 4.5);
      bowlBounce = Math.max(0, bowlBounce - dt * 5.5);
      rivalBowlBounce = Math.max(0, rivalBowlBounce - dt * 5.5);

      if (bubbles.player) {
        bubbles.player.timer -= dt;
        if (bubbles.player.timer <= 0) { bubbles.player = null; }
      }
      if (bubbles.rival) {
        bubbles.rival.timer -= dt;
        if (bubbles.rival.timer <= 0) { bubbles.rival = null; }
      }

      if (ladleAnim) {
        ladleAnim.timer += dt;
        if (ladleAnim.timer >= ladleAnim.duration) { ladleAnim = null; }
      }
      if (plumAnim) {
        plumAnim.timer += dt;
        if (plumAnim.timer >= plumAnim.duration) { plumAnim = null; }
      }
      if (garlicAnim) {
        garlicAnim.timer += dt;
        if (garlicAnim.timer >= garlicAnim.duration) { garlicAnim = null; }
      }

      var i;
      for (i = flights.length - 1; i >= 0; i -= 1) {
        var fl = flights[i];
        fl.age += dt;
        if (fl.age >= fl.duration) {
          var sId = (snapshot && snapshot.playerSauceId) || 'oil';
          var cols = SAUCE_SPLASH_COLORS[sId] || SAUCE_SPLASH_COLORS.oil;
          spawnBurst(fl.tx, fl.ty, 7, 130, cols, 'oil', 0.36, 260);
          if (fl.side === 'player') { bowlBounce = 1.0; }
          else { rivalBowlBounce = 1.0; }
          flights.splice(i, 1);
        }
      }

      for (i = 0; i < cellBubbles.length; i += 1) {
        var b = cellBubbles[i];
        var spd = CELL_COORDS[b.cellIdx].zone === 'center' ? 1.55 : (CELL_COORDS[b.cellIdx].zone === 'cross' ? 1.0 : 0.62);
        b.age += dt * spd * (isFever ? 1.35 : 1.0);
        if (b.age >= b.life) {
          b.age = 0;
          b.ox = (Math.random() - 0.5) * 0.36;
          b.oy = (Math.random() - 0.5) * 0.36;
        }
      }
      for (i = 0; i < steamWisps.length; i += 1) {
        steamWisps[i].age += dt * (isFever ? 1.35 : 1.0);
        if (steamWisps[i].age >= steamWisps[i].life) {
          steamWisps[i].age = 0;
          steamWisps[i].nx = (Math.random() - 0.5) * 1.25;
          steamWisps[i].ny = (Math.random() - 0.5) * 1.05;
        }
      }
      for (i = 0; i < snowflakes.length; i += 1) {
        snowflakes[i].v += snowflakes[i].speed * dt;
        if (snowflakes[i].v > 0.96) {
          snowflakes[i].v = 0.04;
          snowflakes[i].u = 0.04 + Math.random() * 0.92;
        }
      }
      for (i = 0; i < specks.length; i += 1) {
        specks[i].angle += specks[i].speed * dt * (isFever ? 2.2 : 1.0);
        specks[i].rot += specks[i].speed * dt * 1.5;
      }
      if (feverBlend > 0.01 && !reducedMotion) {
        for (i = 0; i < embers.length; i += 1) {
          embers[i].v -= embers[i].speed * dt;
          if (embers[i].v < -0.05) {
            embers[i].v = 1.05;
            embers[i].u = Math.random();
          }
        }
      }

      for (i = particles.length - 1; i >= 0; i -= 1) {
        var p = particles[i];
        p.age += dt;
        p.vy += p.gravity * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.age >= p.life) { particles.splice(i, 1); }
      }
      for (i = rings.length - 1; i >= 0; i -= 1) {
        rings[i].age += dt;
        if (rings[i].age >= rings[i].life) { rings.splice(i, 1); }
      }
      for (i = popups.length - 1; i >= 0; i -= 1) {
        var pop = popups[i];
        pop.age += dt;
        pop.y += pop.vy * dt;
        pop.vy *= Math.max(0, 1 - dt * 2.4);
        if (pop.age >= pop.life) { popups.splice(i, 1); }
      }
    }

    function setPausedDraw(flag) {
      pausedDraw = Boolean(flag);
    }

    function setHoverCell(cellIdx) {
      if (typeof cellIdx === 'number' && cellIdx >= 0 && cellIdx <= 8) {
        hoverCell = Math.floor(cellIdx);
      } else {
        hoverCell = -1;
      }
    }

    function render(snapshot, dtRaw) {
      if (destroyed || !ctx) { return; }
      if (snapshot) { lastSnapshot = snapshot; }
      var snapIs2P = Boolean(lastSnapshot && lastSnapshot.mode === 'local_2p');
      if (snapIs2P !== layout.isLocal2P) {
        computeLayout(lastResizeArgs.w, lastResizeArgs.h, lastResizeArgs.safeInsets, snapIs2P);
      }
      // Skip heavy redraws completely while Pause/Shop/Codex/Result modals cover the stage
      if (pausedDraw) { return; }

      var dt = clamp(typeof dtRaw === 'number' ? dtRaw : 0.016, 0, 0.08);
      if (hitstopTimer > 0) {
        hitstopTimer = Math.max(0, hitstopTimer - dt);
        flashAlpha = Math.max(0, flashAlpha - dt * 0.6);
      } else {
        updateEffects(dt, lastSnapshot);
      }

      var decorMap = buildActiveDecorSet(lastSnapshot);

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, layout.width, layout.height);

      if (shakeX !== 0 || shakeY !== 0) {
        ctx.translate(shakeX, shakeY);
      }

      drawBackground();
      drawBoothDecors(decorMap);
      drawHotpotAndBroth(lastSnapshot, decorMap);
      drawIngredientsAndSteam(lastSnapshot);
      drawDippingBowlAndPlum(lastSnapshot);
      drawFlights();

      if (lastSnapshot) {
        if (lastSnapshot.mode !== 'sandbox') {
          drawChopstickSprite(lastSnapshot.rivalStick, true);
        }
        drawChopstickSprite(lastSnapshot.playerStick, false);

        if (dripTimer <= 0 && !reducedMotion) {
          var didDrip = false;
          if (lastSnapshot.playerStick && lastSnapshot.playerStick.heldUid !== null) {
            var pTip = potToScreen(lastSnapshot.playerStick.tipX, lastSnapshot.playerStick.tipY);
            spawnParticle(pTip.x + (Math.random() - 0.5) * 10, pTip.y + 5, (Math.random() - 0.5) * 20, 42, 2.8, '#FFD86B', 0.40, 'oil', 360);
            didDrip = true;
          }
          if (lastSnapshot.mode !== 'sandbox' && lastSnapshot.rivalStick && lastSnapshot.rivalStick.heldUid !== null) {
            var rTip = potToScreen(lastSnapshot.rivalStick.tipX, lastSnapshot.rivalStick.tipY);
            spawnParticle(rTip.x + (Math.random() - 0.5) * 10, rTip.y + 5, (Math.random() - 0.5) * 20, 42, 2.6, '#FFD86B', 0.38, 'oil', 360);
            didDrip = true;
          }
          if (didDrip) { dripTimer = 0.16; }
        }
      }

      drawBoothCharacters(lastSnapshot);
      drawSkillAnims();
      drawClashOverlay(lastSnapshot);
      drawVfxAndPopups();

      ctx.restore();
    }

    function destroy() {
      destroyed = true;
      particles.length = 0;
      popups.length = 0;
      rings.length = 0;
      flights.length = 0;
      bubbles.player = null;
      bubbles.rival = null;
      if (bgCacheCanvas) { bgCacheCanvas.width = 0; bgCacheCanvas.height = 0; bgCacheCanvas = null; }
      if (brothCacheCanvas) { brothCacheCanvas.width = 0; brothCacheCanvas.height = 0; brothCacheCanvas = null; }
      portraitMaskCache = {};
      if (mql) {
        try {
          if (typeof mql.removeEventListener === 'function') {
            mql.removeEventListener('change', syncReducedMotion);
          } else if (typeof mql.removeListener === 'function') {
            mql.removeListener(syncReducedMotion);
          }
        } catch (e) {}
      }
    }

    resize(
      (canvas && canvas.clientWidth) || 390,
      (canvas && canvas.clientHeight) || 844,
      options.safeInsets || {}
    );

    return {
      preload: preload,
      isReady: function () { return ready; },
      getAssets: function () { return assets; },
      resize: resize,
      render: render,
      setPausedDraw: setPausedDraw,
      setHoverCell: setHoverCell,
      triggerEvent: triggerEvent,
      screenToPot: screenToPot,
      potToScreen: potToScreen,
      getLayoutMetrics: getLayoutMetrics,
      destroy: destroy
    };
  }

  root.HotpotRenderer = {
    create: createRenderer,
    ASSET_LIST: ASSET_LIST
  };
})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));
