/* Defy Fate v4.3 (逆天改命：开局三抽定百年) — Museum-Grade 720x1080 Legend Scroll & 2P Showdown Poster Renderer
 * Pure ES5, Chrome 61+ / iOS 12+ safe, ZERO unsupported mobile blend modes, ZERO external URLs, ZERO per-frame allocations!
 */
(function (global) {
  'use strict';

  function roundRectPath(ctx, x, y, w, h, r) {
    var rad = Math.min(r, w / 2, h / 2);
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

  function wrapLines(ctx, text, maxW, maxLines, isEn) {
    var str = String(text || '');
    var lines = [];
    if (!str) return lines;
    if (isEn) {
      var words = str.split(/\s+/);
      var line = '';
      for (var i = 0; i < words.length; i++) {
        var test = line ? (line + ' ' + words[i]) : words[i];
        if (ctx.measureText(test).width <= maxW) {
          line = test;
        } else {
          if (line) lines.push(line);
          line = words[i];
          if (lines.length >= maxLines) break;
        }
      }
      if (line && lines.length < maxLines) lines.push(line);
    } else {
      var cur = '';
      for (var j = 0; j < str.length; j++) {
        var ch = str.charAt(j);
        var next = cur + ch;
        if (ctx.measureText(next).width <= maxW) {
          cur = next;
        } else {
          lines.push(cur);
          cur = ch;
          if (lines.length >= maxLines) break;
        }
      }
      if (cur && lines.length < maxLines) lines.push(cur);
    }
    if (lines.length === maxLines && lines.join('').replace(/\s+/g, '').length < str.replace(/\s+/g, '').length) {
      var last = lines[maxLines - 1];
      if (isEn) {
        var trimmed = last.replace(/[\s,.;:!?]+$/, '');
        while (trimmed.length > 0 && ctx.measureText(trimmed + '…').width > maxW) {
          var cut = trimmed.replace(/\s+\S+$/, '');
          if (cut === trimmed) trimmed = trimmed.slice(0, trimmed.length - 1);
          else trimmed = cut;
        }
        lines[maxLines - 1] = trimmed.replace(/[\s,.;:!?]+$/, '') + '…';
      } else if (last.length > 2) {
        lines[maxLines - 1] = last.slice(0, last.length - 1).replace(/[\s,.;:，。；：]+$/, '') + '…';
      }
    }
    return lines;
  }

  function drawArchivalFrame(ctx, W, H) {
    var bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#130f1e');
    bg.addColorStop(0.328, '#1a1426');
    bg.addColorStop(0.332, '#f7eedc');
    bg.addColorStop(1, '#ede0c6');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Outer antique gold frame
    ctx.strokeStyle = '#c89132';
    ctx.lineWidth = 4;
    roundRectPath(ctx, 18, 18, W - 36, H - 36, 22);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(200, 145, 50, 0.42)';
    ctx.lineWidth = 1.5;
    roundRectPath(ctx, 28, 28, W - 56, H - 56, 16);
    ctx.stroke();
  }

  function drawCarvedStamp(ctx, cx, cy, stampText, tier) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.11);
    var isSsr = tier === 'SSR';
    var isS = tier === 'S';
    var strokeCol = isSsr ? '#9f1239' : (isS ? '#b45309' : '#0f766e');
    var fillCol = 'rgba(250, 243, 228, 0.94)';
    roundRectPath(ctx, -74, -30, 148, 60, 10);
    ctx.fillStyle = fillCol;
    ctx.fill();
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = strokeCol;
    ctx.stroke();
    roundRectPath(ctx, -68, -24, 136, 48, 6);
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.fillStyle = strokeCol;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 22px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    var txt = String(stampText || tier || 'SSR');
    if (ctx.measureText(txt).width > 124) {
      ctx.font = '900 16px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    }
    ctx.fillText(txt, 0, -3);
    ctx.font = '800 11px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    ctx.fillText(String(tier || 'A') + ' · 封神', 0, 17);
    ctx.restore();
  }

  function drawCoverHero(ctx, eraImg, x, y, w, h) {
    ctx.save();
    roundRectPath(ctx, x, y, w, h, 14);
    ctx.clip();
    var grad = ctx.createLinearGradient(x, y, x + w, y + h);
    grad.addColorStop(0, '#2c1e3a');
    grad.addColorStop(0.5, '#3b2418');
    grad.addColorStop(1, '#120f1c');
    ctx.fillStyle = grad;
    ctx.fillRect(x, y, w, h);

    try {
      if (eraImg && eraImg.complete && eraImg.naturalWidth > 0) {
        var iw = eraImg.naturalWidth;
        var ih = eraImg.naturalHeight;
        var scale = Math.max(w / iw, h / ih);
        var dw = iw * scale;
        var dh = ih * scale;
        ctx.drawImage(eraImg, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
      }
    } catch (e) {}

    var scrim = ctx.createLinearGradient(0, y, 0, y + h);
    scrim.addColorStop(0, 'rgba(11, 9, 18, 0.68)');
    scrim.addColorStop(0.42, 'rgba(11, 9, 18, 0.22)');
    scrim.addColorStop(1, 'rgba(11, 9, 18, 0.92)');
    ctx.fillStyle = scrim;
    ctx.fillRect(x, y, w, h);
    ctx.restore();
  }

  function drawCurveMini(ctx, history, x, y, w, h, wealthLabel, moodLabel) {
    ctx.save();
    roundRectPath(ctx, x, y, w, h, 14);
    ctx.fillStyle = '#171321';
    ctx.fill();
    ctx.strokeStyle = 'rgba(200, 145, 50, 0.55)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    var padL = 18, padR = 18, padT = 22, padB = 28;
    var pw = w - padL - padR;
    var ph = h - padT - padB;

    ctx.strokeStyle = 'rgba(243, 206, 116, 0.16)';
    ctx.lineWidth = 1;
    for (var r = 0; r <= 2; r++) {
      var gy = y + padT + (ph * r) / 2;
      ctx.beginPath();
      ctx.moveTo(x + padL, gy);
      ctx.lineTo(x + w - padR, gy);
      ctx.stroke();
    }

    if (history && history.length >= 2) {
      var maxW = 12;
      for (var i = 0; i < history.length; i++) {
        if (history[i].wealth > maxW) maxW = history[i].wealth;
      }

      function plot(getV, maxV, strokeC, fillC) {
        ctx.beginPath();
        for (var j = 0; j < history.length; j++) {
          var px = x + padL + (j / (history.length - 1)) * pw;
          var v = Math.max(0, Math.min(maxV, getV(history[j])));
          var py = y + padT + ph - (v / maxV) * ph;
          if (j === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = strokeC;
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.lineTo(x + padL + pw, y + padT + ph);
        ctx.lineTo(x + padL, y + padT + ph);
        ctx.closePath();
        ctx.fillStyle = fillC;
        ctx.fill();
      }

      plot(function (pt) { return pt.mood; }, 110, '#34d399', 'rgba(52, 211, 153, 0.16)');
      plot(function (pt) { return pt.wealth; }, maxW * 1.15, '#f5ce74', 'rgba(245, 206, 116, 0.18)');
    }

    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.font = '800 13px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    ctx.fillStyle = '#f5ce74';
    ctx.fillText('● ' + wealthLabel, x + 18, y + h - 8);
    ctx.fillStyle = '#34d399';
    ctx.fillText('● ' + moodLabel, x + 124, y + h - 8);
    ctx.restore();
  }

  function renderSinglePoster(canvas, p, eraImg) {
    if (!canvas) return '';
    var W = 720;
    var H = 1080;
    canvas.width = W;
    canvas.height = H;
    var ctx = canvas.getContext('2d');
    if (!ctx) return '';

    var isEn = p.lang === 'en';
    var fontStack = '-apple-system, BlinkMacSystemFont, "PingFang SC", "Helvetica Neue", sans-serif';

    drawArchivalFrame(ctx, W, H);

    // Top Hero Cinema Artwork
    drawCoverHero(ctx, eraImg, 36, 36, W - 72, 310);

    // Series + Season pill inside hero top
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.font = '800 16px ' + fontStack;
    ctx.fillStyle = '#f5ce74';
    ctx.fillText(p.series || (isEn ? 'YU MO · DEFY FATE' : '墨羽 · 逆天封神录'), 58, 56);

    if (p.seasonTag) {
      ctx.font = '800 14px ' + fontStack;
      var tw = ctx.measureText(p.seasonTag).width + 24;
      roundRectPath(ctx, W - 58 - tw, 50, tw, 30, 15);
      ctx.fillStyle = 'rgba(245, 192, 72, 0.24)';
      ctx.fill();
      ctx.strokeStyle = '#f5ce74';
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.fillStyle = '#fef08a';
      ctx.textAlign = 'center';
      ctx.fillText(p.seasonTag, W - 58 - tw / 2, 57);
      ctx.textAlign = 'left';
    }

    // Bottom of Hero: Dynasty & Ending Name
    ctx.font = '800 18px ' + fontStack;
    ctx.fillStyle = '#fde6a8';
    ctx.fillText(p.dynastyLabel + '  ·  ' + p.trackLabel, 58, 224);

    ctx.font = '900 36px ' + fontStack;
    ctx.fillStyle = '#fff9ec';
    var nameLines = wrapLines(ctx, p.endingName, W - 260, 2, isEn);
    for (var ni = 0; ni < nameLines.length; ni++) {
      ctx.fillText(nameLines[ni], 58, 254 + ni * 40);
    }

    // Carved Stamp on hero bottom-right with bright contrast
    drawCarvedStamp(ctx, W - 128, 294, p.stamp, p.tier);

    // Parchment Section: Score & Age Banner (strictly on clean ivory parchment!)
    var curY = 374;
    roundRectPath(ctx, 44, curY, W - 88, 108, 16);
    ctx.fillStyle = 'rgba(33, 23, 12, 0.06)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(138, 92, 34, 0.26)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#6b491c';
    ctx.font = '800 16px ' + fontStack;
    ctx.fillText(isEn ? 'LEGACY SCORE' : '封神战力', 66, curY + 18);

    ctx.fillStyle = '#9a5508';
    ctx.font = '900 44px ' + fontStack;
    var scoreStr = String(p.score).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    ctx.fillText(scoreStr, 66, curY + 42);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#21170c';
    ctx.font = '900 22px ' + fontStack;
    ctx.fillText(p.ageLabel, W - 66, curY + 24);
    ctx.fillStyle = '#7c4d18';
    ctx.font = '800 16px ' + fontStack;
    ctx.fillText(p.beatLabel, W - 66, curY + 58);
    if (p.champLine) {
      ctx.fillStyle = '#9f1239';
      ctx.font = '800 13px ' + fontStack;
      ctx.fillText(p.champLine, W - 66, curY + 82);
    }
    ctx.textAlign = 'left';

    // Calligraphic Epitaph Card
    curY = 494;
    roundRectPath(ctx, 44, curY, W - 88, 98, 14);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.74)';
    ctx.fill();
    ctx.fillStyle = '#c89132';
    ctx.fillRect(44, curY, 6, 98);

    ctx.fillStyle = '#2c1e0e';
    ctx.font = '700 20px ' + fontStack;
    var epiLines = wrapLines(ctx, p.epitaph, W - 128, 3, isEn);
    for (var ei = 0; ei < epiLines.length; ei++) {
      ctx.fillText(epiLines[ei], 66, curY + 16 + ei * 28);
    }

    // Life Trajectory Curve
    curY = 606;
    drawCurveMini(ctx, p.history, 44, curY, W - 88, 128, p.wealthLabel, p.moodLabel);

    // Top 3 Defining Moments (clean top baseline!)
    curY = 752;
    ctx.textBaseline = 'top';
    ctx.textAlign = 'left';
    ctx.fillStyle = '#7c4d18';
    ctx.font = '900 18px ' + fontStack;
    ctx.fillText(isEn ? 'DEFINING MOMENTS' : '本世封神名场面', 48, curY);
    curY += 28;

    var highs = p.highlights || [];
    for (var hi = 0; hi < Math.min(3, highs.length); hi++) {
      var hObj = highs[hi];
      var txt = (isEn ? ('Age ' + hObj.age + ': ') : (hObj.age + '岁：')) + hObj.text;
      ctx.fillStyle = hObj.isEcho ? '#9a3412' : '#2c1e0e';
      ctx.font = (hObj.isEcho ? '800 ' : '700 ') + '16px ' + fontStack;
      var hlLines = wrapLines(ctx, txt, W - 104, 2, isEn);
      for (var l = 0; l < hlLines.length; l++) {
        ctx.fillText(hlLines[l], 52, curY);
        curY += 23;
      }
      curY += 8;
    }

    // Active Fate Card Pills (perfect vertical centering via textBaseline='middle')
    var pillY = 950;
    var pillX = 46;
    ctx.font = '800 15px ' + fontStack;
    ctx.textBaseline = 'middle';
    var tals = p.talents || [];
    for (var ti = 0; ti < tals.length; ti++) {
      var t = tals[ti];
      var lbl = t.name;
      var pw2 = Math.min(200, ctx.measureText(lbl).width + 28);
      if (pillX + pw2 > W - 44) break;
      roundRectPath(ctx, pillX, pillY, pw2, 36, 18);
      ctx.fillStyle = t.rarity === 'ssr' ? '#241304' : '#3a2915';
      ctx.fill();
      ctx.strokeStyle = t.rarity === 'ssr' ? '#f59e0b' : '#c89132';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.fillStyle = t.rarity === 'ssr' ? '#fde047' : '#faf0d7';
      ctx.textAlign = 'center';
      ctx.fillText(lbl, pillX + pw2 / 2, pillY + 18, pw2 - 20);
      ctx.textAlign = 'left';
      pillX += pw2 + 10;
    }
    ctx.textBaseline = 'top';

    // Archival Footer (ZERO URLs / ZERO QR / ZERO external domains)
    ctx.strokeStyle = 'rgba(138, 92, 34, 0.3)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(44, 1008);
    ctx.lineTo(W - 44, 1008);
    ctx.stroke();

    ctx.fillStyle = '#6b491c';
    ctx.font = '900 16px ' + fontStack;
    ctx.fillText(p.footerLeft, 48, 1022);
    ctx.textAlign = 'right';
    ctx.font = '800 15px ' + fontStack;
    ctx.fillText(p.footerRight, W - 48, 1022);
    ctx.textAlign = 'left';

    try { return canvas.toDataURL('image/png'); } catch (e) { return ''; }
  }

  function renderDuelPoster(canvas, p1, p2, verdict, seedCode, lang) {
    if (!canvas) return '';
    var W = 720;
    var H = 1080;
    canvas.width = W;
    canvas.height = H;
    var ctx = canvas.getContext('2d');
    if (!ctx) return '';

    var isEn = lang === 'en';
    var fontStack = '-apple-system, BlinkMacSystemFont, "PingFang SC", "Helvetica Neue", sans-serif';

    // Luxury Midnight Duel Canvas
    var bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#130f1e');
    bg.addColorStop(0.5, '#1a152a');
    bg.addColorStop(1, '#0e0b16');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = '#d49a35';
    ctx.lineWidth = 4;
    roundRectPath(ctx, 18, 18, W - 36, H - 36, 22);
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillStyle = '#f5ce74';
    ctx.font = '800 18px ' + fontStack;
    ctx.fillText(isEn ? 'YU MO · DEFY FATE · 2P SAME-SEED DUEL' : '墨羽 · 逆天封神录 · 双人同命对照卷', W / 2, 46);

    ctx.fillStyle = '#fff8ea';
    ctx.font = '900 36px ' + fontStack;
    ctx.fillText(isEn ? ('FATE CODE: ' + seedCode) : ('同命暗码：' + seedCode), W / 2, 82);

    // Winner Banner
    var winText = p1.score > p2.score
      ? (isEn ? 'CROWN WINNER: PLAYER 1' : '横扫夺冠：玩家一（甲）')
      : (p2.score > p1.score
        ? (isEn ? 'CROWN WINNER: PLAYER 2' : '绝地反杀：玩家二（乙）')
        : (isEn ? 'EXACT TIE: TWIN LEGENDS' : '宿命平局 · 双雄并立'));

    roundRectPath(ctx, 110, 140, W - 220, 48, 24);
    ctx.fillStyle = '#f5ce74';
    ctx.fill();
    ctx.fillStyle = '#1f1305';
    ctx.font = '900 22px ' + fontStack;
    ctx.fillText(winText, W / 2, 152);

    // Two Side-by-Side Parchment Columns
    function drawPlayerCol(x, data, label, isWinner) {
      var cw = 308;
      var ch = 580;
      var cy = 212;
      roundRectPath(ctx, x, cy, cw, ch, 18);
      ctx.fillStyle = isWinner ? '#faf2e1' : '#ebe3d3';
      ctx.fill();
      ctx.strokeStyle = isWinner ? '#f59e0b' : 'rgba(200, 145, 50, 0.45)';
      ctx.lineWidth = isWinner ? 4 : 2;
      ctx.stroke();

      ctx.textAlign = 'left';
      ctx.fillStyle = isWinner ? '#b45309' : '#6b491c';
      ctx.font = '900 18px ' + fontStack;
      ctx.fillText((isWinner ? '★ ' : '') + label, x + 20, cy + 20);

      // Tier pill
      roundRectPath(ctx, x + cw - 78, cy + 16, 60, 28, 14);
      ctx.fillStyle = data.ending.tier === 'SSR' ? '#9f1239' : '#21170c';
      ctx.fill();
      ctx.fillStyle = '#fde047';
      ctx.textAlign = 'center';
      ctx.font = '900 15px ' + fontStack;
      ctx.fillText(data.ending.tier, x + cw - 48, cy + 22);
      ctx.textAlign = 'left';

      ctx.fillStyle = '#1e1307';
      ctx.font = '900 25px ' + fontStack;
      var nLines = wrapLines(ctx, data.ending.name, cw - 40, 2, isEn);
      for (var i = 0; i < nLines.length; i++) {
        ctx.fillText(nLines[i], x + 20, cy + 60 + i * 32);
      }

      ctx.fillStyle = '#9a5508';
      ctx.font = '900 40px ' + fontStack;
      ctx.fillText(String(data.score).replace(/\B(?=(\d{3})+(?!\d))/g, ','), x + 20, cy + 136);

      ctx.fillStyle = '#6b491c';
      ctx.font = '800 16px ' + fontStack;
      ctx.fillText((isEn ? ('Age ' + data.age) : ('享年 ' + data.age + ' 岁')) + ' · ' + data.trackLabel, x + 20, cy + 188);

      // Stamp box
      roundRectPath(ctx, x + 20, cy + 224, cw - 40, 44, 10);
      ctx.fillStyle = 'rgba(180, 83, 9, 0.1)';
      ctx.fill();
      ctx.strokeStyle = '#b45309';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#9f1239';
      ctx.textAlign = 'center';
      ctx.font = '900 20px ' + fontStack;
      ctx.fillText('【' + data.ending.stamp + '】', x + cw / 2, cy + 235);
      ctx.textAlign = 'left';

      // Talents
      ctx.fillStyle = '#7c4d18';
      ctx.font = '800 14px ' + fontStack;
      ctx.fillText(isEn ? 'FATE CARDS' : '所选天命神卡', x + 20, cy + 286);
      ctx.fillStyle = '#2c1e0e';
      ctx.font = '700 15px ' + fontStack;
      for (var t = 0; t < Math.min(3, data.talentNames.length); t++) {
        ctx.fillText('· ' + data.talentNames[t], x + 20, cy + 310 + t * 24);
      }

      // Epitaph / Top moment
      ctx.fillStyle = '#7c4d18';
      ctx.font = '800 14px ' + fontStack;
      ctx.fillText(isEn ? 'FINAL EPITAPH' : '人生判词', x + 20, cy + 394);
      ctx.fillStyle = '#2c1e0e';
      ctx.font = '700 16px ' + fontStack;
      var ep = wrapLines(ctx, data.ending.epitaph, cw - 40, 5, isEn);
      for (var k = 0; k < ep.length; k++) {
        ctx.fillText(ep[k], x + 20, cy + 418 + k * 24);
      }
    }

    drawPlayerCol(42, p1, isEn ? 'PLAYER 1' : '玩家一（甲）', p1.score >= p2.score);
    drawPlayerCol(370, p2, isEn ? 'PLAYER 2' : '玩家二（乙）', p2.score >= p1.score);

    // Verdict Box
    roundRectPath(ctx, 42, 818, W - 84, 152, 16);
    ctx.fillStyle = 'rgba(245, 206, 116, 0.14)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(245, 206, 116, 0.55)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#fde6a8';
    ctx.font = '800 16px ' + fontStack;
    ctx.fillText(isEn ? 'DESTINY VERDICT' : '封神榜双人毒舌判词', W / 2, 836);

    ctx.fillStyle = '#fff8ea';
    ctx.font = '800 22px ' + fontStack;
    var vLines = wrapLines(ctx, verdict, W - 140, 3, isEn);
    for (var vi = 0; vi < vLines.length; vi++) {
      ctx.fillText(vLines[vi], W / 2, 870 + vi * 30);
    }

    // Footer
    ctx.fillStyle = 'rgba(246, 239, 226, 0.72)';
    ctx.font = '800 16px ' + fontStack;
    ctx.fillText(isEn ? 'Defy Fate: 3 Draws to Legend · Same Cards, Two Destinies' : '《逆天改命：开局三抽定百年》· 同卡池对决，一局定输赢', W / 2, 1006);

    try { return canvas.toDataURL('image/png'); } catch (e) { return ''; }
  }

  global.LifePoster = {
    renderSinglePoster: renderSinglePoster,
    renderDuelPoster: renderDuelPoster
  };
})(window);
