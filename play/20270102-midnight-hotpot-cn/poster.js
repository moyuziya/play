(function (root) {
  'use strict';

  var CARD_W = 900;
  var CARD_H = 1200;
  var _cachedCanvas = null;
  var _lastDataUrl = '';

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

  // High-contrast ink colors (>= 7.0:1 against cream #FFF4E0 parchment)
  var VERDICT_TEXT_COLOR = {
    ZERO: '#404854',
    TIE: '#7A4800',
    D: '#5E341C',
    C: '#2B512E',
    B: '#1B4B69',
    A: '#823B00',
    S: '#9E1B12',
    SS: '#7A3F00',
    MERCY: '#8E2714'
  };

  var SEAL_INK_COLOR = {
    SS: '#3B1E14',
    TIE: '#3B1E14',
    A: '#FFF8E8'
  };

  var TRAILING_PUNCT_RE = /^[\uff01\u3002\uff0c\u3001\uff1f\uff1a\uff1b\uff09\u300b\u3011\u300d\u300f\u201d\u2019\u2026!?,.:;)\]]+$/;

  function findById(list, id) {
    var i;
    if (!list) { return null; }
    for (i = 0; i < list.length; i += 1) {
      if (list[i] && list[i].id === id) { return list[i]; }
    }
    return null;
  }

  function countKeys(obj) {
    var n = 0;
    var k;
    if (!obj) { return 0; }
    for (k in obj) {
      if (Object.prototype.hasOwnProperty.call(obj, k) && obj[k]) {
        n += 1;
      }
    }
    return n;
  }

  function getUtc8Date() {
    var shifted = new Date(Date.now() + 8 * 3600 * 1000);
    var y = shifted.getUTCFullYear();
    var m = shifted.getUTCMonth() + 1;
    var d = shifted.getUTCDate();
    return y + '-' + (m < 10 ? '0' + m : '' + m) + '-' + (d < 10 ? '0' + d : '' + d);
  }

  function getImg(assets, key) {
    if (!assets || !assets[key]) { return null; }
    var im = assets[key];
    return (im && im.complete && im.naturalWidth > 0) ? im : null;
  }

  function getFont() {
    return '"PingFang SC","Hiragino Sans GB","Microsoft YaHei","Noto Sans SC",system-ui,-apple-system,sans-serif';
  }

  function roundRect(ctx, x, y, w, h, r) {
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

  function wrapLines(ctx, text, maxWidth, maxLines) {
    var s = String(text || '');
    if (!s) { return []; }
    var hasSpaces = s.indexOf(' ') !== -1;
    var rawTokens = hasSpaces ? s.split(' ') : s.split('');
    var tokens = [];
    var ti;
    for (ti = 0; ti < rawTokens.length; ti += 1) {
      var rt = rawTokens[ti];
      if (!rt) { continue; }
      if (tokens.length > 0 && TRAILING_PUNCT_RE.test(rt)) {
        tokens[tokens.length - 1] += rt;
      } else {
        tokens.push(rt);
      }
    }
    var lines = [];
    var cur = '';
    var i;

    for (i = 0; i < tokens.length; i += 1) {
      var sep = hasSpaces && cur ? ' ' : '';
      var test = cur + sep + tokens[i];
      if (ctx.measureText(test).width > maxWidth && cur) {
        lines.push(cur);
        cur = tokens[i];
        if (lines.length >= maxLines) { break; }
      } else {
        cur = test;
      }
    }
    if (cur && lines.length < maxLines) {
      lines.push(cur);
    }
    return lines;
  }

  function resolveVerdict(score, result, loc) {
    var cleanScore = Math.max(0, Math.floor(typeof score === 'number' && isFinite(score) ? score : 0));
    var verdicts = (loc && loc.POSTER_VERDICTS) || [];

    function pickTier(t) {
      var i;
      for (i = 0; i < verdicts.length; i += 1) {
        if (verdicts[i] && verdicts[i].tier === t) { return verdicts[i]; }
      }
      return { tier: t, minScore: 0, title: t, stamp: t, quote: '', badgeColor: '#6E7A8A' };
    }

    if (cleanScore <= 0) {
      return pickTier('ZERO');
    }

    if (result && result.verdict && result.verdict.tier && result.verdict.tier !== 'ZERO') {
      return result.verdict;
    }

    if (root && root.HotpotSim && typeof root.HotpotSim.evaluatePosterVerdict === 'function') {
      return root.HotpotSim.evaluatePosterVerdict(cleanScore, {
        mercyDone: Boolean(result && result.mercyDecision === 'leave'),
        preferMercy: Boolean(result && result.mercyDecision === 'leave')
      }, loc);
    }

    var best = pickTier('D');
    var i;
    for (i = 0; i < verdicts.length; i += 1) {
      var v = verdicts[i];
      if (!v || v.tier === 'ZERO' || v.tier === 'MERCY') { continue; }
      if (cleanScore >= v.minScore && v.minScore >= best.minScore) {
        best = v;
      }
    }
    return best;
  }

  function drawCornerBracket(ctx, x, y, dx, dy, len, color) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(x + dx * len, y);
    ctx.lineTo(x, y);
    ctx.lineTo(x, y + dy * len);
    ctx.stroke();
    ctx.restore();
  }

  function drawWaxSeal(ctx, cx, cy, r, stampText, tierText, badgeColor) {
    var ink = SEAL_INK_COLOR[tierText] || '#FFF4E0';
    var ringCol = tierText === 'SS' ? 'rgba(59,30,20,0.68)' : '#FFF4E0';
    var innerRingCol = tierText === 'SS' ? 'rgba(59,30,20,0.40)' : 'rgba(255,216,107,0.75)';

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.14);

    // Outer scalloped wax edge
    ctx.fillStyle = (tierText === 'SS' || tierText === 'TIE') ? '#E5A93C' : (badgeColor || '#C8281B');
    ctx.beginPath();
    var lobes = 18;
    var i;
    for (i = 0; i <= lobes * 2; i += 1) {
      var a = (Math.PI * 2 * i) / (lobes * 2);
      var rad = (i % 2 === 0) ? r * 1.06 : r * 0.96;
      var px = Math.cos(a) * rad;
      var py = Math.sin(a) * rad;
      if (i === 0) { ctx.moveTo(px, py); }
      else { ctx.lineTo(px, py); }
    }
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = ringCol;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.80, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = innerRingCol;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.72, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = ink;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 ' + Math.round(r * 0.48) + 'px ' + getFont();
    ctx.fillText(String(tierText || ''), 0, -r * 0.16, r * 1.18);
    ctx.font = '800 ' + Math.round(r * 0.27) + 'px ' + getFont();
    ctx.fillText(String(stampText || ''), 0, r * 0.30, r * 1.24);

    ctx.restore();
  }

  function ensureCanvas() {
    if (!_cachedCanvas && typeof document !== 'undefined' && document.createElement) {
      _cachedCanvas = document.createElement('canvas');
      _cachedCanvas.width = CARD_W;
      _cachedCanvas.height = CARD_H;
    } else if (_cachedCanvas && (_cachedCanvas.width !== CARD_W || _cachedCanvas.height !== CARD_H)) {
      _cachedCanvas.width = CARD_W;
      _cachedCanvas.height = CARD_H;
    }
    return _cachedCanvas;
  }

  function clearCache() {
    _lastDataUrl = '';
    if (_cachedCanvas) {
      try {
        _cachedCanvas.width = 0;
        _cachedCanvas.height = 0;
      } catch (e) {}
      _cachedCanvas = null;
    }
  }

  function renderCard(result, save, locale, assets) {
    var canvas = ensureCanvas();
    if (!canvas) {
      return { canvas: null, dataUrl: '' };
    }
    var ctx = canvas.getContext('2d');
    if (!ctx) {
      return { canvas: canvas, dataUrl: '' };
    }

    var res = result || {};
    var sv = save || {};
    var loc = locale || (root && root.HOTPOT_LOCALE) || { ui: { poster: {}, hud: {} }, SAUCES: [], BROTHS: [], RIVALS: [] };
    var isEn = Boolean(loc && (loc.lang === 'en' || (loc.meta && loc.meta.lang === 'en')));
    var pUi = (loc.ui && loc.ui.poster) || {};
    var hUi = (loc.ui && loc.ui.hud) || {};
    var score = Math.max(0, Math.floor(typeof res.score === 'number' && isFinite(res.score) ? res.score : 0));
    var isInvite = (res.mode === 'invite');
    var isTie = Boolean(!isInvite && res.isTie && score > 0);
    var isEndless = (res.mode === 'endless');
    var waveNum = Math.max(1, Math.floor(res.endlessWave || (res.stats && res.stats.endlessWave) || 1));
    var endlessLabel = (loc.ui && loc.ui.modes && loc.ui.modes.endless && loc.ui.modes.endless.name) || 'Endless Boil';
    var endlessWaveTag = (pUi.waveFmt ? String(pUi.waveFmt).replace('{wave}', String(waveNum)) : ('Wave ' + waveNum));
    var tieTitle = pUi.tieTitle || 'Dead Even Pot';
    var tieStamp = pUi.tieStamp || 'DRAW';
    var verdict = resolveVerdict(score, res, loc);
    var stats = res.stats || {};
    var sauceId = res.sauceId || sv.equippedSauce || 'oil';
    var brothId = res.brothId || sv.equippedBroth || 'sichuan_red';
    var chopstickId = res.chopstickId || sv.equippedChopstick || 'bamboo_starter';
    var sauce = findById(loc.SAUCES, sauceId) || { id: sauceId, name: sauceId, shortName: sauceId, factionTitle: sauceId, color: '#E5A93C', rallyCry: '' };
    var broth = findById(loc.BROTHS, brothId) || { id: brothId, name: brothId };
    var dateKey = res.dailyDateKey || getUtc8Date();

    if (isInvite) {
      verdict = {
        tier: (res.tier && res.tier !== 'ZERO') ? String(res.tier) : 'HOT',
        title: res.title || (score > 0
          ? (pUi.inviteTitle || 'House Record Challenge')
          : (pUi.inviteTitleZero || 'Midnight Table Open')),
        stamp: res.stamp || pUi.inviteStamp || 'HOT',
        quote: res.quote || sauce.rallyCry || pUi.inviteQuote || 'Seven-second crunch and rolling broth. Pull up a stool and clash chopsticks!',
        badgeColor: '#C8281B'
      };
    }

    ctx.clearRect(0, 0, CARD_W, CARD_H);

    // 1. Full-bleed snowy midnight booth background
    var bgImg = getImg(assets, 'bg_midnight_shop');
    if (bgImg) {
      var bgScale = Math.max(CARD_W / bgImg.naturalWidth, CARD_H / bgImg.naturalHeight);
      var dw = bgImg.naturalWidth * bgScale;
      var dh = bgImg.naturalHeight * bgScale;
      ctx.drawImage(bgImg, (CARD_W - dw) * 0.5, (CARD_H - dh) * 0.22, dw, dh);
    } else {
      var bgGrad = ctx.createLinearGradient(0, 0, 0, CARD_H);
      bgGrad.addColorStop(0, '#162238');
      bgGrad.addColorStop(0.5, '#2E1B12');
      bgGrad.addColorStop(1, '#1C0F0A');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, CARD_W, CARD_H);
    }

    var wash = ctx.createLinearGradient(0, 0, 0, CARD_H);
    wash.addColorStop(0, 'rgba(18,26,44,0.64)');
    wash.addColorStop(0.28, 'rgba(34,18,12,0.44)');
    wash.addColorStop(0.62, 'rgba(30,15,10,0.68)');
    wash.addColorStop(1, 'rgba(20,10,7,0.92)');
    ctx.fillStyle = wash;
    ctx.fillRect(0, 0, CARD_W, CARD_H);

    // 2. Heritage antique-brass & vermilion frame borders
    roundRect(ctx, 28, 28, CARD_W - 56, CARD_H - 56, 26);
    ctx.strokeStyle = '#F6C453';
    ctx.lineWidth = 4;
    ctx.stroke();

    roundRect(ctx, 42, 42, CARD_W - 84, CARD_H - 84, 18);
    ctx.strokeStyle = 'rgba(255,244,224,0.42)';
    ctx.lineWidth = 1.8;
    ctx.stroke();

    drawCornerBracket(ctx, 56, 56, 1, 1, 28, '#FFD86B');
    drawCornerBracket(ctx, CARD_W - 56, 56, -1, 1, 28, '#FFD86B');
    drawCornerBracket(ctx, 56, CARD_H - 56, 1, -1, 28, '#FFD86B');
    drawCornerBracket(ctx, CARD_W - 56, CARD_H - 56, -1, -1, 28, '#FFD86B');

    // 3. Top Header Crest + UTC+8 Date Stamp
    ctx.fillStyle = '#FFD86B';
    ctx.font = '800 22px ' + getFont();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(pUi.header || 'MIDNIGHT HOTPOT LEDGER', CARD_W * 0.5, 92, CARD_W - 140);

    ctx.fillStyle = '#FFF4E0';
    ctx.font = '900 44px ' + getFont();
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#3B1E14';
    ctx.lineWidth = 6;
    var titleTxt = (loc.meta && loc.meta.title) || 'Midnight Hotpot: Chopstick Clash';
    ctx.strokeText(titleTxt, CARD_W * 0.5, 146, CARD_W - 132);
    ctx.fillText(titleTxt, CARD_W * 0.5, 146, CARD_W - 132);

    // Date & Mode Pill
    var pillMode = isInvite
      ? (pUi.inviteTag || 'Midnight Invite · Open Table')
      : (isEndless
        ? (endlessLabel + ' · ' + endlessWaveTag)
        : (res.mode === 'daily' ? (pUi.dailyTag || 'UTC+8 DAILY POT') : (broth.name || '')));
    var tagStr = dateKey + ' · ' + pillMode;
    ctx.font = '700 20px ' + getFont();
    var tagW = Math.min(640, Math.max(260, ctx.measureText(tagStr).width + 44));
    roundRect(ctx, (CARD_W - tagW) * 0.5, 184, tagW, 40, 20);
    ctx.fillStyle = 'rgba(200,40,27,0.88)';
    ctx.fill();
    ctx.strokeStyle = '#FFD86B';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#FFF4E0';
    ctx.fillText(tagStr, CARD_W * 0.5, 204, tagW - 24);

    // 4. Centerpiece Hammered Copper 9-Grid Hotpot (with grounded contact shadow)
    var potCx = CARD_W * 0.5;
    var potCy = 468;
    var potR = 186;
    var potImgSize = potR / 0.334;
    var brothR = potImgSize * 0.314;

    ctx.save();
    var shGrad = ctx.createRadialGradient(potCx, potCy + 20, potR * 0.55, potCx, potCy + 20, potR * 1.24);
    shGrad.addColorStop(0, 'rgba(12,6,3,0.62)');
    shGrad.addColorStop(1, 'rgba(12,6,3,0)');
    ctx.fillStyle = shGrad;
    ctx.beginPath();
    ctx.arc(potCx, potCy + 20, potR * 1.24, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.arc(potCx, potCy, brothR, 0, Math.PI * 2);
    ctx.clip();
    var bImg = getImg(assets, BROTH_KEY_MAP[brothId] || 'broth_sichuan_red');
    if (bImg) {
      ctx.drawImage(bImg, potCx - brothR, potCy - brothR, brothR * 2, brothR * 2);
    } else {
      ctx.fillStyle = '#A62319';
      ctx.fillRect(potCx - brothR, potCy - brothR, brothR * 2, brothR * 2);
    }
    ctx.restore();

    var potImg = getImg(assets, 'pot_copper_9grid');
    if (potImg) {
      ctx.drawImage(potImg, potCx - potImgSize * 0.5, potCy - potImgSize * 0.5, potImgSize, potImgSize);
    }

    var plated = [
      { key: 'tripe_crispy', dx: 0, dy: 0, sz: 118 },
      { key: 'corn', dx: -108, dy: -104, sz: 78 },
      { key: 'lotus_root', dx: 108, dy: -104, sz: 80 },
      { key: 'shrimp_paste', dx: -108, dy: 102, sz: 82 },
      { key: 'beef_crispy', dx: 108, dy: 102, sz: 86 },
      { key: 'enoki', dx: 0, dy: -108, sz: 74 }
    ];
    if (res.topIngredients && res.topIngredients.length >= 3) {
      var ti;
      for (ti = 0; ti < Math.min(plated.length, res.topIngredients.length); ti += 1) {
        if (res.topIngredients[ti]) { plated[ti].key = res.topIngredients[ti]; }
      }
    }
    var pi;
    for (pi = 0; pi < plated.length; pi += 1) {
      var pl = plated[pi];
      var sImg = getImg(assets, pl.key);
      if (sImg) {
        ctx.drawImage(sImg, potCx + pl.dx - pl.sz * 0.5, potCy + pl.dy - pl.sz * 0.5, pl.sz, pl.sz);
      }
    }

    var pStick = getImg(assets, CHOPSTICK_KEY_MAP[chopstickId] || 'chopsticks_player') || getImg(assets, 'chopsticks_gold') || getImg(assets, 'chopsticks_player');
    if (pStick) {
      ctx.save();
      ctx.translate(potCx + 12, potCy + 10);
      ctx.rotate(1.12);
      ctx.drawImage(pStick, -20, -200, 218, 218);
      ctx.restore();
    }

    // 5. Left Flank: Equipped Sauce Bowl + Faction Badge (clear of left brass handle)
    var sauceCx = 140;
    var sauceCy = 576;
    roundRect(ctx, 60, 496, 160, 226, 18);
    ctx.fillStyle = 'rgba(46,27,18,0.88)';
    ctx.fill();
    ctx.strokeStyle = sauce.color || '#F6C453';
    ctx.lineWidth = 3;
    ctx.stroke();

    var sBowl = getImg(assets, SAUCE_KEY_MAP[sauceId] || 'sauce_oil');
    if (sBowl) {
      ctx.drawImage(sBowl, sauceCx - 58, sauceCy - 66, 116, 116);
    }
    var factionLabel = pUi.factionStamp || 'Sauce Faction';
    if (isEn && factionLabel === 'Dipping Sauce Faction') {
      factionLabel = 'Sauce Faction';
    }
    ctx.fillStyle = '#FFD86B';
    ctx.font = '800 14px ' + getFont();
    ctx.fillText(factionLabel, sauceCx, 656, 152);
    ctx.fillStyle = '#FFF4E0';
    ctx.font = '900 23px ' + getFont();
    ctx.fillText(sauce.shortName || sauce.name || sauceId, sauceCx, 692, 148);

    // 6. Right Flank: Character Portrait Medallion & Wax Seal (pulled clear of right brass handle)
    var portCx = CARD_W - 134;
    var portCy = 582;
    var useHappy = Boolean(isInvite || res.won || res.mercyDecision === 'leave');
    var portKey = useHappy ? 'diner_happy' : (isTie ? 'diner_warm' : 'rival_smug');
    if (res.rivalId && loc.RIVALS && !useHappy && !isTie) {
      var rMatch = findById(loc.RIVALS, res.rivalId);
      if (rMatch && rMatch.portraitKey && rMatch.portraitKey !== 'diner_warm' && rMatch.portraitKey !== 'diner_happy') {
        portKey = rMatch.portraitKey;
      }
    }
    var portImg = getImg(assets, portKey) || getImg(assets, useHappy ? 'diner_happy' : (isTie ? 'diner_warm' : 'rival_smug'));
    var portRing = useHappy ? '#FFD86B' : (isTie ? '#E5A93C' : '#C8281B');

    ctx.save();
    ctx.beginPath();
    ctx.arc(portCx, portCy, 76, 0, Math.PI * 2);
    ctx.fillStyle = '#2E1B12';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = portRing;
    ctx.stroke();
    ctx.clip();
    if (portImg) {
      ctx.drawImage(portImg, portCx - 72, portCy - 70, 144, 144);
    }
    ctx.restore();

    if (isTie) {
      drawWaxSeal(ctx, CARD_W - 136, 336, 66, tieStamp, 'TIE', '#C9821E');
    } else {
      drawWaxSeal(ctx, CARD_W - 136, 336, 66, verdict.stamp || verdict.tier, verdict.tier, verdict.badgeColor || '#C8281B');
    }

    // 7. Parchment Verdict & Stats Panel
    roundRect(ctx, 64, 742, CARD_W - 128, 326, 22);
    ctx.fillStyle = 'rgba(255,244,224,0.96)';
    ctx.fill();
    ctx.strokeStyle = isTie ? '#C9821E' : '#B85D32';
    ctx.lineWidth = 4;
    ctx.stroke();

    // Guaranteed >= 6.5:1 high-contrast deep ink for verdict headline (SS uses #8C4B00 on #FFF4E0!)
    var headlineColor = isTie ? VERDICT_TEXT_COLOR.TIE : (VERDICT_TEXT_COLOR[verdict.tier] || '#8C4B00');
    var headlineText = isTie ? tieTitle : (verdict.title || verdict.tier);
    ctx.fillStyle = headlineColor;
    ctx.font = '900 34px ' + getFont();
    ctx.textAlign = 'center';
    ctx.fillText((pUi.verdictLabel ? pUi.verdictLabel + ' · ' : '') + headlineText, CARD_W * 0.5, 788, CARD_W - 176);

    ctx.fillStyle = '#3B1E14';
    ctx.font = '700 22px ' + getFont();
    var qLines = wrapLines(ctx, verdict.quote || '', CARD_W - 208, 2);
    var qi;
    for (qi = 0; qi < qLines.length; qi += 1) {
      ctx.fillText(qLines[qi], CARD_W * 0.5, 836 + qi * 30, CARD_W - 196);
    }

    ctx.strokeStyle = 'rgba(184,93,50,0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(104, 892);
    ctx.lineTo(CARD_W - 104, 892);
    ctx.stroke();

    // Localized units: ZERO English "1S·0W" on CN poster!
    var isStory = (res.mode === 'story');
    var stUi = (loc.ui && loc.ui.states) || {};
    var stealUnit = pUi.stealUnit || 'S';
    var clashWinUnit = pUi.clashWinUnit || 'W';
    var crispyRawLabel = pUi.crispyCountLabel || (stUi.crispy ? String(stUi.crispy).replace(/[\uff01!]/g, '') : 'Crispy');
    var stealVal = ((stats.steals || 0) === 0 && (stats.clashesWon || 0) === 0)
      ? '0'
      : (String(stats.steals || 0) + stealUnit + '·' + String(stats.clashesWon || 0) + clashWinUnit);

    var statItems = isInvite
      ? [
          { label: (pUi.bestScoreLabel || hUi.bestScore || 'Best Crave'), value: String(score), col: '#9E1B12' },
          { label: (pUi.nightsLabel || 'Nights'), value: String(Math.max(0, Math.floor(sv.maxNightCleared || 0))), col: '#8C4B00' },
          { label: (pUi.rivalsLabel || 'Rivals'), value: String(countKeys(sv.defeatedRivals)) + '/12', col: '#2E1B12' },
          { label: (pUi.warmthLabel || 'Warmth'), value: String(Math.max(0, Math.floor(sv.warmthPoints || 0))), col: '#21587A' }
        ]
      : [
          { label: pUi.scoreLabel || 'Score', value: String(score), col: '#9E1B12' },
          { label: crispyRawLabel, value: String(stats.crispyCount || 0), col: '#8C4B00' },
          { label: pUi.stealClashLabel || pUi.stealLabel || 'Steal·Clash', value: stealVal, col: '#2E1B12' },
          {
            label: isStory
              ? (pUi.warmthLabel || 'Warmth')
              : (isEndless ? (pUi.waveLabel || 'Wave') : (pUi.crispyLabel || pUi.maxComboLabel || hUi.combo || 'Crispy Chain')),
            value: isStory
              ? String(sv.warmthPoints || 0)
              : (isEndless ? (isEn ? ('W' + waveNum) : endlessWaveTag) : ('x' + String(res.maxCombo || 0))),
            col: '#21587A'
          }
        ];

    var cellW = (CARD_W - 176) / 4;
    var sxStart = 88;
    var si;
    for (si = 0; si < 4; si += 1) {
      var st = statItems[si];
      var sx = sxStart + si * cellW + 6;
      var sw = cellW - 12;
      roundRect(ctx, sx, 912, sw, 98, 14);
      ctx.fillStyle = '#F3E1C4';
      ctx.fill();
      ctx.strokeStyle = 'rgba(184,93,50,0.45)';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#6B4229';
      ctx.font = '800 15px ' + getFont();
      ctx.fillText(st.label, sx + sw * 0.5, 939, sw - 14);
      ctx.fillStyle = st.col;
      ctx.font = '900 30px ' + getFont();
      ctx.fillText(st.value, sx + sw * 0.5, 980, sw - 14);
    }

    var rv = res.rivalId ? findById(loc.RIVALS, res.rivalId) : null;
    var subInfo = sauce.factionTitle || sauce.name || '';
    if (isInvite && broth && broth.name) {
      subInfo += ' · ' + broth.name;
    } else if (isEndless) {
      subInfo += ' · ' + endlessLabel + ' · ' + endlessWaveTag;
    } else if (res.mode === 'story' && res.night) {
      subInfo += ' · ' + (hUi.nightPrefix || '') + String(res.night) + (hUi.nightSuffix || '');
    } else if (res.mode === 'local_2p') {
      var l2pRes = isTie ? tieTitle : (res.winnerSide === 'rival' ? (pUi.p2Wins || 'P2 Wins') : (pUi.p1Wins || 'P1 Wins'));
      subInfo += ' · P1 vs P2 · ' + l2pRes;
    } else if (isTie && rv && rv.name) {
      subInfo += ' · ' + tieTitle + ' · ' + rv.name;
    } else if (rv && rv.name) {
      subInfo += ' · vs ' + rv.name;
    }
    if (broth && broth.name && res.mode === 'daily') {
      subInfo += ' · ' + broth.name;
    }
    ctx.fillStyle = '#5B351E';
    ctx.font = '700 20px ' + getFont();
    ctx.fillText(subInfo, CARD_W * 0.5, 1042, CARD_W - 164);

    // 8. Footer Callout with explicit maxWidth so it never crowds corner brackets
    ctx.fillStyle = '#FFD86B';
    ctx.font = '800 22px ' + getFont();
    ctx.fillText(pUi.footerCallout || 'Which sauce faction rules your hotpot?', CARD_W * 0.5, 1112, CARD_W - 164);

    ctx.fillStyle = 'rgba(255,244,224,0.78)';
    ctx.font = '700 17px ' + getFont();
    ctx.fillText(((loc.ui && loc.ui.studio) || 'YU MO AI LAB') + ' · ' + dateKey, CARD_W * 0.5, 1146, CARD_W - 164);

    _lastDataUrl = '';
    try {
      _lastDataUrl = canvas.toDataURL('image/jpeg', 0.88);
    } catch (e) {
      _lastDataUrl = '';
    }
    return {
      canvas: canvas,
      dataUrl: _lastDataUrl
    };
  }

  root.HotpotPoster = {
    CARD_W: CARD_W,
    CARD_H: CARD_H,
    renderCard: renderCard,
    clearCache: clearCache
  };
})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));
