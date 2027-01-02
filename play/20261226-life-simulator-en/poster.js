/* Defy Fate: 3 Draws to Legend - Obsidian-Gold-Crimson 3:4 (720x960) Legend Scroll & 2P Showdown Renderer
 * Pure ES5, ZERO Han characters, Chrome 61+ / iOS 12+ safe, ZERO external URLs
 */
(function (global) {
  'use strict';

  var TIER_SEAL_EN = {
    SSR: 'MYTHIC',
    S: 'LEGEND',
    A: 'NOTABLE',
    B: 'MORTAL',
    C: 'ENCORE'
  };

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

  function wrapLines(ctx, text, maxW, maxLines) {
    var str = String(text || '');
    var lines = [];
    if (!str) return lines;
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
    if (lines.length === maxLines && lines.join('').replace(/\s+/g, '').length < str.replace(/\s+/g, '').length) {
      var last = lines[maxLines - 1];
      var trimmed = last.replace(/[\s,.;:!?]+$/, '');
      while (trimmed.length > 0 && ctx.measureText(trimmed + '...').width > maxW) {
        var cut = trimmed.replace(/\s+\S+$/, '');
        if (cut === trimmed) trimmed = trimmed.slice(0, trimmed.length - 1);
        else trimmed = cut;
      }
      lines[maxLines - 1] = trimmed.replace(/[\s,.;:!?]+$/, '') + '...';
    }
    return lines;
  }

  function drawCornerBrackets(ctx, x, y, w, h, len, color) {
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(x, y + len); ctx.lineTo(x, y); ctx.lineTo(x + len, y);
    ctx.moveTo(x + w - len, y); ctx.lineTo(x + w, y); ctx.lineTo(x + w, y + len);
    ctx.moveTo(x, y + h - len); ctx.lineTo(x, y + h); ctx.lineTo(x + len, y + h);
    ctx.moveTo(x + w - len, y + h); ctx.lineTo(x + w, y + h); ctx.lineTo(x + w, y + h - len);
    ctx.stroke();
  }

  function drawObsidianFrame(ctx, W, H) {
    var bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#140c22');
    bg.addColorStop(0.32, '#110c1c');
    bg.addColorStop(0.75, '#0e0917');
    bg.addColorStop(1, '#180d1d');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    var glow = ctx.createRadialGradient(W * 0.5, 190, 20, W * 0.5, 190, 380);
    glow.addColorStop(0, 'rgba(245, 196, 81, 0.16)');
    glow.addColorStop(0.55, 'rgba(200, 59, 74, 0.08)');
    glow.addColorStop(1, 'rgba(17, 12, 28, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = '#f5c451';
    ctx.lineWidth = 3.5;
    roundRectPath(ctx, 18, 18, W - 36, H - 36, 22);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(245, 196, 81, 0.34)';
    ctx.lineWidth = 1.4;
    roundRectPath(ctx, 28, 28, W - 56, H - 56, 16);
    ctx.stroke();

    drawCornerBrackets(ctx, 24, 24, W - 48, H - 48, 24, '#f5c451');
  }

  function drawCarvedStamp(ctx, cx, cy, stampText, tier) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.10);
    var tKey = String(tier || 'A').toUpperCase();
    var isSsr = tKey === 'SSR';
    var isS = tKey === 'S';
    var isC = tKey === 'C';
    var strokeCol = isSsr ? '#fde047' : (isS ? '#f59e0b' : (isC ? '#fb7185' : '#6ee7b7'));
    var fillCol = isSsr ? 'rgba(136, 19, 36, 0.94)' : (isC ? 'rgba(66, 18, 30, 0.94)' : 'rgba(26, 18, 38, 0.94)');
    roundRectPath(ctx, -74, -30, 148, 60, 10);
    ctx.fillStyle = fillCol;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = strokeCol;
    ctx.stroke();
    roundRectPath(ctx, -67, -23, 134, 46, 6);
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = isSsr ? 'rgba(253, 224, 71, 0.55)' : 'rgba(245, 196, 81, 0.45)';
    ctx.stroke();

    ctx.fillStyle = isSsr ? '#fff5cc' : '#fff8ea';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 17px -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif';
    var txt = String(stampText || tKey);
    if (ctx.measureText(txt).width > 120) {
      ctx.font = '900 13.5px -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif';
    }
    ctx.fillText(txt, 0, -5);
    ctx.fillStyle = strokeCol;
    ctx.font = '900 10.5px -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif';
    ctx.fillText(tKey + ' · ' + (TIER_SEAL_EN[tKey] || 'NOTABLE'), 0, 15);
    ctx.restore();
  }

  function drawCoverHero(ctx, eraImg, x, y, w, h) {
    ctx.save();
    roundRectPath(ctx, x, y, w, h, 14);
    ctx.clip();
    var grad = ctx.createLinearGradient(x, y, x + w, y + h);
    grad.addColorStop(0, '#2c1836');
    grad.addColorStop(0.5, '#3b1e20');
    grad.addColorStop(1, '#110c1c');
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
    scrim.addColorStop(0, 'rgba(13, 8, 22, 0.72)');
    scrim.addColorStop(0.42, 'rgba(13, 8, 22, 0.20)');
    scrim.addColorStop(1, 'rgba(17, 12, 28, 0.96)');
    ctx.fillStyle = scrim;
    ctx.fillRect(x, y, w, h);
    ctx.restore();

    roundRectPath(ctx, x, y, w, h, 14);
    ctx.strokeStyle = 'rgba(245, 196, 81, 0.56)';
    ctx.lineWidth = 1.6;
    ctx.stroke();
  }

  function drawDynastyStatsBar(ctx, x, y, w, h, stats, mood, labels, fontStack) {
    var items = [
      { k: labels.charm || 'Charm', v: stats ? stats.charm : 0, col: '#f472b6' },
      { k: labels.iq || 'Mind', v: stats ? stats.iq : 0, col: '#60a5fa' },
      { k: labels.vit || 'Health', v: stats ? stats.vit : 0, col: '#34d399' },
      { k: labels.wealth || 'Wealth', v: stats ? stats.wealth : 0, col: '#f5c451' },
      { k: labels.luck || 'Luck', v: stats ? stats.luck : 0, col: '#c084fc' },
      { k: labels.mood || 'Spirit', v: typeof mood === 'number' ? mood : 0, col: '#2dd4bf' }
    ];
    var stepGap = 8;
    var tileW = Math.floor((w - stepGap * (items.length - 1)) / items.length);
    for (var i = 0; i < items.length; i++) {
      var tx = x + i * (tileW + stepGap);
      roundRectPath(ctx, tx, y, tileW, h, 11);
      ctx.fillStyle = '#1b1429';
      ctx.fill();
      ctx.strokeStyle = 'rgba(245, 196, 81, 0.36)';
      ctx.lineWidth = 1.3;
      ctx.stroke();

      ctx.fillStyle = items[i].col;
      ctx.fillRect(tx + 14, y + 4, tileW - 28, 3);

      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillStyle = 'rgba(246, 232, 198, 0.80)';
      ctx.font = '800 11.5px ' + fontStack;
      ctx.fillText(items[i].k, tx + tileW / 2, y + 12);

      ctx.fillStyle = '#fff5dc';
      ctx.font = '900 22px ' + fontStack;
      ctx.fillText(String(Math.round(items[i].v || 0)), tx + tileW / 2, y + 31);
    }
    ctx.textAlign = 'left';
  }

  function drawCurveMini(ctx, history, x, y, w, h, wealthLabel, moodLabel, finalAge, fontStack) {
    ctx.save();
    roundRectPath(ctx, x, y, w, h, 13);
    ctx.fillStyle = '#181124';
    ctx.fill();
    ctx.strokeStyle = 'rgba(245, 196, 81, 0.42)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    var padL = 40, padR = 16, padT = 16, padB = 38;
    var pw = w - padL - padR;
    var ph = h - padT - padB;

    var maxW = 16;
    if (history && history.length >= 1) {
      for (var i = 0; i < history.length; i++) {
        if (history[i].wealth > maxW) maxW = history[i].wealth;
      }
    }
    var ceilW = Math.ceil(maxW * 1.15);

    ctx.strokeStyle = 'rgba(245, 196, 81, 0.14)';
    ctx.lineWidth = 1;
    for (var r = 0; r <= 2; r++) {
      var gy = y + padT + (ph * r) / 2;
      ctx.beginPath();
      ctx.moveTo(x + padL, gy);
      ctx.lineTo(x + w - padR, gy);
      ctx.stroke();
    }

    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.font = '700 10px ' + fontStack;
    ctx.fillStyle = 'rgba(245, 196, 81, 0.72)';
    ctx.fillText(String(ceilW), x + padL - 6, y + padT);
    ctx.fillText(String(Math.round(ceilW / 2)), x + padL - 6, y + padT + ph / 2);
    ctx.fillText('0', x + padL - 6, y + padT + ph);

    if (history && history.length >= 2) {
      var peakIdx = 0;
      var lowMoodIdx = 0;
      for (var k = 1; k < history.length; k++) {
        if ((history[k].wealth || 0) >= (history[peakIdx].wealth || 0)) peakIdx = k;
        if ((history[k].mood || 0) <= (history[lowMoodIdx].mood || 0)) lowMoodIdx = k;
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
        ctx.lineWidth = 2.6;
        ctx.stroke();
        ctx.lineTo(x + padL + pw, y + padT + ph);
        ctx.lineTo(x + padL, y + padT + ph);
        ctx.closePath();
        ctx.fillStyle = fillC;
        ctx.fill();
      }

      plot(function (pt) { return pt.mood; }, 110, '#34d399', 'rgba(52, 211, 153, 0.14)');
      plot(function (pt) { return pt.wealth; }, ceilW, '#f5c451', 'rgba(245, 196, 81, 0.18)');

      var pkX = x + padL + (peakIdx / (history.length - 1)) * pw;
      var pkY = y + padT + ph - (Math.max(0, Math.min(ceilW, history[peakIdx].wealth || 0)) / ceilW) * ph;
      ctx.beginPath(); ctx.arc(pkX, pkY, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = '#fde047'; ctx.fill();
      ctx.lineWidth = 1.6; ctx.strokeStyle = '#181124'; ctx.stroke();

      var lmX = x + padL + (lowMoodIdx / (history.length - 1)) * pw;
      var lmY = y + padT + ph - (Math.max(0, Math.min(110, history[lowMoodIdx].mood || 0)) / 110) * ph;
      ctx.beginPath(); ctx.arc(lmX, lmY, 4, 0, Math.PI * 2);
      ctx.fillStyle = '#fb7185'; ctx.fill();
      ctx.lineWidth = 1.5; ctx.strokeStyle = '#181124'; ctx.stroke();
    }

    var endAge = finalAge || (history && history.length ? history[history.length - 1].age : 0);
    var midAge = Math.round(endAge / 2);
    ctx.textBaseline = 'alphabetic';
    ctx.font = '700 10px ' + fontStack;
    ctx.fillStyle = 'rgba(246, 239, 226, 0.56)';
    ctx.textAlign = 'left';
    ctx.fillText('Age 0', x + padL, y + h - 22);
    ctx.textAlign = 'center';
    if (midAge > 0) ctx.fillText('Age ' + midAge, x + padL + pw / 2, y + h - 22);
    ctx.textAlign = 'right';
    ctx.fillText('Age ' + endAge, x + padL + pw, y + h - 22);

    ctx.textAlign = 'left';
    ctx.font = '800 11px ' + fontStack;
    ctx.fillStyle = '#f5c451';
    ctx.fillText('● ' + wealthLabel + ' (Peak)', x + padL, y + h - 6);
    ctx.fillStyle = '#34d399';
    ctx.fillText('● ' + moodLabel, x + padL + 132, y + h - 6);
    ctx.restore();
  }

  function renderSinglePoster(canvas, p, eraImg) {
    if (!canvas) return '';
    var W = 720;
    var H = 960;
    canvas.width = W;
    canvas.height = H;
    var ctx = canvas.getContext('2d');
    if (!ctx) return '';

    var fontStack = '-apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif';
    drawObsidianFrame(ctx, W, H);
    drawCoverHero(ctx, eraImg, 36, 36, W - 72, 236);

    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.font = '800 15px ' + fontStack;
    ctx.fillStyle = '#f5c451';
    ctx.fillText(p.series || 'YU MO · DEFY FATE', 56, 54);

    var badgeRightX = W - 56;
    if (p.seasonTag) {
      ctx.font = '800 12px ' + fontStack;
      var tw = ctx.measureText(p.seasonTag).width + 20;
      roundRectPath(ctx, badgeRightX - tw, 48, tw, 28, 14);
      ctx.fillStyle = 'rgba(200, 59, 74, 0.85)';
      ctx.fill();
      ctx.strokeStyle = '#f5c451';
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.fillStyle = '#fff5cc';
      ctx.textAlign = 'center';
      ctx.fillText(p.seasonTag, badgeRightX - tw / 2, 55);
      badgeRightX -= (tw + 8);
    }
    if (p.isSecretTrack) {
      var secTxt = '★ SECRET PATH';
      ctx.font = '900 11.5px ' + fontStack;
      var sw = ctx.measureText(secTxt).width + 20;
      roundRectPath(ctx, badgeRightX - sw, 48, sw, 28, 14);
      ctx.fillStyle = 'rgba(136, 19, 36, 0.92)';
      ctx.fill();
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.fillStyle = '#fef08a';
      ctx.textAlign = 'center';
      ctx.fillText(secTxt, badgeRightX - sw / 2, 55);
    }
    ctx.textAlign = 'left';

    ctx.font = '800 15.5px ' + fontStack;
    ctx.fillStyle = '#fde6a8';
    ctx.fillText(p.dynastyLabel + '  ·  ' + p.trackLabel, 56, 170);

    ctx.font = '900 31px ' + fontStack;
    ctx.fillStyle = '#fff9ec';
    var nameLines = wrapLines(ctx, p.endingName, W - 260, 2);
    for (var ni = 0; ni < nameLines.length; ni++) {
      ctx.fillText(nameLines[ni], 56, 198 + ni * 34);
    }

    drawCarvedStamp(ctx, W - 126, 224, p.stamp, p.tier);

    var curY = 286;
    roundRectPath(ctx, 44, curY, W - 88, 86, 14);
    ctx.fillStyle = '#1b1429';
    ctx.fill();
    ctx.strokeStyle = 'rgba(245, 196, 81, 0.45)';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.fillStyle = '#e6c47a';
    ctx.font = '800 13.5px ' + fontStack;
    ctx.fillText('LEGEND POWER', 64, curY + 12);

    ctx.fillStyle = '#fde047';
    ctx.font = '900 40px ' + fontStack;
    var scoreStr = String(p.score).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    ctx.fillText(scoreStr, 64, curY + 32);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#fff5dc';
    ctx.font = '900 19px ' + fontStack;
    ctx.fillText(p.ageLabel, W - 64, curY + 14);
    ctx.fillStyle = p.tier === 'C' ? '#fda4af' : '#f5c451';
    ctx.font = '800 14px ' + fontStack;
    ctx.fillText(p.beatLabel, W - 64, curY + 42);
    if (p.champLine) {
      ctx.fillStyle = '#fca5a5';
      ctx.font = '800 12px ' + fontStack;
      ctx.fillText(p.champLine, W - 64, curY + 64);
    }
    ctx.textAlign = 'left';

    curY = 384;
    drawDynastyStatsBar(ctx, 44, curY, W - 88, 64, p.stats, p.mood, p.statNames || {}, fontStack);

    curY = 460;
    ctx.font = '700 16.5px ' + fontStack;
    var epiLines = wrapLines(ctx, p.epitaph, W - 126, 3);
    var epiH = Math.max(52, epiLines.length * 23 + 26);
    roundRectPath(ctx, 44, curY, W - 88, epiH, 13);
    ctx.fillStyle = 'rgba(200, 59, 74, 0.14)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(245, 196, 81, 0.34)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.fillStyle = '#f5c451';
    ctx.fillRect(44, curY, 5, epiH);

    ctx.fillStyle = '#f8eedc';
    for (var ei = 0; ei < epiLines.length; ei++) {
      ctx.fillText(epiLines[ei], 64, curY + 13 + ei * 23);
    }

    curY += epiH + 12;
    var curveH = 112;
    drawCurveMini(ctx, p.history, 44, curY, W - 88, curveH, p.wealthLabel, p.moodLabel, p.age, fontStack);

    curY += curveH + 12;
    ctx.textBaseline = 'top';
    ctx.textAlign = 'left';
    ctx.fillStyle = '#f5c451';
    ctx.font = '900 14px ' + fontStack;
    ctx.fillText('DEFINING MOMENTS', 48, curY);
    curY += 21;

    var highs = p.highlights || [];
    var maxHiY = 792;
    var renderedCount = 0;
    for (var hi = 0; hi < Math.min(3, highs.length); hi++) {
      var hObj = highs[hi];
      if (!hObj || !hObj.text) continue;
      if (curY > maxHiY - 22) break;
      var rawText = String(hObj.text).replace(/^Age\s+\d+\s*:\s*/i, '');
      var tagTxt = hObj.isEcho ? '[ECHO] ' : '';
      var txt = tagTxt + 'Age ' + hObj.age + ': ' + rawText;
      ctx.fillStyle = hObj.isEcho ? '#fde047' : '#f1e7d5';
      ctx.font = (hObj.isEcho ? '800 ' : '700 ') + '12.5px ' + fontStack;
      var hlLines = wrapLines(ctx, txt, W - 104, 2);
      for (var l = 0; l < hlLines.length; l++) {
        if (curY > maxHiY) break;
        ctx.fillText(hlLines[l], 52, curY);
        curY += 17;
      }
      curY += 5;
      renderedCount += 1;
    }
    if (renderedCount < 2 && curY < 760) {
      var goalBoxY = curY + 4;
      roundRectPath(ctx, 48, goalBoxY, W - 96, 44, 10);
      ctx.fillStyle = 'rgba(245, 196, 81, 0.08)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(245, 196, 81, 0.30)';
      ctx.lineWidth = 1.1;
      ctx.stroke();
      ctx.fillStyle = '#fde6a8';
      ctx.font = '800 12.5px ' + fontStack;
      ctx.textBaseline = 'middle';
      ctx.fillText(p.nextGoal || 'Next Run Goal: Pair 2 Fate Cards for Synergies & conquer a Secret Path!', 64, goalBoxY + 22, W - 128);
      ctx.textBaseline = 'top';
    }

    var pillY = 804;
    var pillX = 46;
    ctx.font = '800 12.5px ' + fontStack;
    ctx.textBaseline = 'middle';
    var tals = p.talents || [];
    for (var ti = 0; ti < tals.length; ti++) {
      var t = tals[ti];
      var rTag = t.rarity === 'ssr' ? 'SSR ' : (t.rarity === 'epic' ? 'EPIC ' : '');
      var lbl = rTag + t.name;
      var pw2 = Math.min(208, ctx.measureText(lbl).width + 24);
      if (pillX + pw2 > W - 44) break;
      roundRectPath(ctx, pillX, pillY, pw2, 32, 16);
      ctx.fillStyle = t.rarity === 'ssr' ? '#331d07' : (t.rarity === 'epic' ? '#2c1842' : '#1e192b');
      ctx.fill();
      ctx.strokeStyle = t.rarity === 'ssr' ? '#fde047' : (t.rarity === 'epic' ? '#c084fc' : 'rgba(245, 196, 81, 0.5)');
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.fillStyle = t.rarity === 'ssr' ? '#fde047' : (t.rarity === 'epic' ? '#f3e8ff' : '#faf0d7');
      ctx.textAlign = 'center';
      ctx.fillText(lbl, pillX + pw2 / 2, pillY + 16, pw2 - 16);
      ctx.textAlign = 'left';
      pillX += pw2 + 10;
    }
    ctx.textBaseline = 'top';

    if (p.fateStamp) {
      var ccY = 846;
      roundRectPath(ctx, 44, ccY, W - 88, 36, 10);
      ctx.fillStyle = '#241427';
      ctx.fill();
      ctx.strokeStyle = '#c83b4a';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      ctx.textBaseline = 'middle';
      ctx.textAlign = 'left';
      ctx.fillStyle = '#fde047';
      ctx.font = '900 13.5px ' + fontStack;
      ctx.fillText(p.fateStamp, 60, ccY + 18, 320);

      ctx.textAlign = 'right';
      ctx.fillStyle = '#fde6a8';
      ctx.font = '800 12px ' + fontStack;
      ctx.fillText(p.challengeVerdict || 'Same Trial · Beat my century!', W - 60, ccY + 18, 280);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
    }

    ctx.strokeStyle = 'rgba(245, 196, 81, 0.34)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(44, 896);
    ctx.lineTo(W - 44, 896);
    ctx.stroke();

    ctx.fillStyle = '#f5c451';
    ctx.font = '900 14px ' + fontStack;
    ctx.fillText(p.footerLeft || 'Defy Fate: 3 Draws · Play Same Trial', 48, 909, 390);
    ctx.textAlign = 'right';
    ctx.fillStyle = 'rgba(246, 232, 198, 0.85)';
    ctx.font = '800 13px ' + fontStack;
    ctx.fillText(p.footerRight || '', W - 48, 910, 240);
    ctx.textAlign = 'left';

    try { return canvas.toDataURL('image/png'); } catch (e) { return ''; }
  }

  function renderDynastyCard(canvas, d, eraImg) {
    if (!canvas) return '';
    var W = 720;
    var H = 960;
    canvas.width = W;
    canvas.height = H;
    var ctx = canvas.getContext('2d');
    if (!ctx) return '';

    var fontStack = '-apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif';
    drawObsidianFrame(ctx, W, H);
    drawCoverHero(ctx, eraImg, 36, 36, W - 72, 286);

    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.font = '800 16px ' + fontStack;
    ctx.fillStyle = '#f5c451';
    ctx.fillText('YU MO · DEFY FATE DYNASTY', 56, 56);

    ctx.font = '900 34px ' + fontStack;
    ctx.fillStyle = '#fff9ec';
    ctx.fillText('Defy Fate: 3 Draws to Legend', 56, 214);

    ctx.font = '800 19px ' + fontStack;
    ctx.fillStyle = '#fde6a8';
    ctx.fillText(d.dynastyLabel || '', 56, 266);

    var curY = 348;
    roundRectPath(ctx, 44, curY, W - 88, 128, 16);
    ctx.fillStyle = '#1b1429';
    ctx.fill();
    ctx.strokeStyle = 'rgba(245, 196, 81, 0.45)';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.fillStyle = '#e6c47a';
    ctx.font = '800 15px ' + fontStack;
    ctx.fillText('ALL-TIME PEAK POWER', 66, curY + 18);
    ctx.fillStyle = '#fde047';
    ctx.font = '900 48px ' + fontStack;
    ctx.fillText(String(d.bestScore || 0).replace(/\B(?=(\d{3})+(?!\d))/g, ','), 66, curY + 46);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#fff5dc';
    ctx.font = '900 20px ' + fontStack;
    ctx.fillText('Daily Streak: ' + (d.streak || 0) + 'd', W - 66, curY + 32);
    ctx.fillStyle = '#f5c451';
    ctx.font = '800 16px ' + fontStack;
    ctx.fillText('Fate Dust: ' + (d.dust || 0), W - 66, curY + 72);
    ctx.textAlign = 'left';

    curY = 500;
    var metrics = [
      { k: 'Endings Unlocked', v: (d.endingsCount || 0) + ' / ' + (d.endingsTotal || 44) },
      { k: 'Fate Cards Found', v: (d.talentsCount || 0) + ' / ' + (d.talentsTotal || 60) },
      { k: 'Secret Paths', v: (d.secretCount || 0) + ' / 4' }
    ];
    var mw = Math.floor((W - 88 - 20) / 3);
    for (var i = 0; i < metrics.length; i++) {
      var mx = 44 + i * (mw + 10);
      roundRectPath(ctx, mx, curY, mw, 110, 14);
      ctx.fillStyle = '#1b1429';
      ctx.fill();
      ctx.strokeStyle = '#f5c451';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.fillStyle = '#fde6a8';
      ctx.font = '800 14px ' + fontStack;
      ctx.fillText(metrics[i].k, mx + mw / 2, curY + 22);
      ctx.fillStyle = '#fff9ec';
      ctx.font = '900 30px ' + fontStack;
      ctx.fillText(metrics[i].v, mx + mw / 2, curY + 54);
    }
    ctx.textAlign = 'left';

    curY = 640;
    roundRectPath(ctx, 44, curY, W - 88, 198, 16);
    ctx.fillStyle = 'rgba(200, 59, 74, 0.14)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(245, 196, 81, 0.36)';
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.fillStyle = '#f5c451';
    ctx.fillRect(44, curY, 6, 198);
    ctx.fillStyle = '#fde047';
    ctx.font = '900 17px ' + fontStack;
    ctx.fillText('12 SYNERGIES · 5 TRIBULATIONS · 4 SECRET PATHS', 68, curY + 24);
    ctx.fillStyle = '#f8eedc';
    ctx.font = '700 18.5px ' + fontStack;
    var intro = 'Draft 3 Mythic Fate Cards to ignite Synergies, conquer Arcane Ascension, Mars Starship, Vienna Symphony & Lost Relics, and refine 6 Heirlooms to Lv.10!';
    var iLines = wrapLines(ctx, intro, W - 140, 4);
    for (var j = 0; j < iLines.length; j++) {
      ctx.fillText(iLines[j], 68, curY + 66 + j * 30);
    }

    ctx.strokeStyle = 'rgba(245, 196, 81, 0.34)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(44, 896);
    ctx.lineTo(W - 44, 896);
    ctx.stroke();

    ctx.fillStyle = '#f5c451';
    ctx.font = '900 14.5px ' + fontStack;
    ctx.fillText('Defy Fate: 3 Draws · Play Same Trial', 48, 909);
    ctx.textAlign = 'right';
    ctx.fillStyle = 'rgba(246, 232, 198, 0.85)';
    ctx.font = '800 13.5px ' + fontStack;
    ctx.fillText('60 Fate Cards · 44 Endings', W - 48, 910);
    ctx.textAlign = 'left';

    try { return canvas.toDataURL('image/png'); } catch (e) { return ''; }
  }

  function renderDuelPoster(canvas, p1, p2, verdict, seedCode) {
    if (!canvas) return '';
    var W = 720;
    var H = 960;
    canvas.width = W;
    canvas.height = H;
    var ctx = canvas.getContext('2d');
    if (!ctx) return '';

    var fontStack = '-apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif';
    drawObsidianFrame(ctx, W, H);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillStyle = '#f5c451';
    ctx.font = '800 16px ' + fontStack;
    ctx.fillText('YU MO · DEFY FATE · 2P SAME-SEED DUEL', W / 2, 42);

    ctx.fillStyle = '#fff8ea';
    ctx.font = '900 30px ' + fontStack;
    ctx.fillText('FATE CODE: ' + seedCode, W / 2, 74);

    var winText = p1.score > p2.score
      ? 'CROWN WINNER: PLAYER 1'
      : (p2.score > p1.score ? 'CROWN WINNER: PLAYER 2' : 'EXACT TIE: TWIN LEGENDS');

    roundRectPath(ctx, 110, 122, W - 220, 44, 22);
    ctx.fillStyle = '#f5c451';
    ctx.fill();
    ctx.fillStyle = '#1f1305';
    ctx.font = '900 19px ' + fontStack;
    ctx.fillText(winText, W / 2, 134);

    function drawPlayerCol(x, data, label, isWinner) {
      var cw = 308;
      var ch = 532;
      var cy = 184;
      roundRectPath(ctx, x, cy, cw, ch, 18);
      ctx.fillStyle = isWinner ? '#241730' : '#181122';
      ctx.fill();
      ctx.strokeStyle = isWinner ? '#fde047' : 'rgba(245, 196, 81, 0.36)';
      ctx.lineWidth = isWinner ? 3.2 : 1.8;
      ctx.stroke();

      ctx.textAlign = 'left';
      ctx.fillStyle = isWinner ? '#fde047' : '#e6c47a';
      ctx.font = '900 16.5px ' + fontStack;
      ctx.fillText((isWinner ? '* ' : '') + label, x + 18, cy + 18);

      roundRectPath(ctx, x + cw - 76, cy + 14, 58, 26, 13);
      ctx.fillStyle = data.ending.tier === 'SSR' ? '#c83b4a' : '#2a1f3d';
      ctx.fill();
      ctx.fillStyle = '#fde047';
      ctx.textAlign = 'center';
      ctx.font = '900 14px ' + fontStack;
      ctx.fillText(data.ending.tier, x + cw - 47, cy + 20);
      ctx.textAlign = 'left';

      ctx.fillStyle = '#fff5dc';
      ctx.font = '900 20.5px ' + fontStack;
      var nLines = wrapLines(ctx, data.ending.name, cw - 36, 2);
      for (var i = 0; i < nLines.length; i++) {
        ctx.fillText(nLines[i], x + 18, cy + 54 + i * 26);
      }

      ctx.fillStyle = '#fde047';
      ctx.font = '900 36px ' + fontStack;
      ctx.fillText(String(data.score).replace(/\B(?=(\d{3})+(?!\d))/g, ','), x + 18, cy + 124);

      ctx.fillStyle = '#e6c47a';
      ctx.font = '800 14px ' + fontStack;
      ctx.fillText('Age ' + data.age + ' · ' + data.trackLabel, x + 18, cy + 172);

      roundRectPath(ctx, x + 18, cy + 204, cw - 36, 40, 10);
      ctx.fillStyle = 'rgba(200, 59, 74, 0.24)';
      ctx.fill();
      ctx.strokeStyle = '#f5c451';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.fillStyle = '#fde047';
      ctx.textAlign = 'center';
      ctx.font = '900 16.5px ' + fontStack;
      ctx.fillText('[' + data.ending.stamp + ']', x + cw / 2, cy + 215);
      ctx.textAlign = 'left';

      ctx.fillStyle = '#e6c47a';
      ctx.font = '800 12.5px ' + fontStack;
      ctx.fillText('FATE CARDS', x + 18, cy + 260);
      ctx.fillStyle = '#f6efe2';
      ctx.font = '700 13.5px ' + fontStack;
      for (var t = 0; t < Math.min(3, data.talentNames.length); t++) {
        ctx.fillText('· ' + data.talentNames[t], x + 18, cy + 282 + t * 22);
      }

      ctx.fillStyle = '#e6c47a';
      ctx.font = '800 12.5px ' + fontStack;
      ctx.fillText('FINAL EPITAPH', x + 18, cy + 358);
      ctx.fillStyle = '#f1e7d5';
      ctx.font = '700 14px ' + fontStack;
      var ep = wrapLines(ctx, data.ending.epitaph, cw - 36, 5);
      for (var k = 0; k < ep.length; k++) {
        ctx.fillText(ep[k], x + 18, cy + 380 + k * 22);
      }
    }

    drawPlayerCol(42, p1, 'PLAYER 1', p1.score >= p2.score);
    drawPlayerCol(370, p2, 'PLAYER 2', p2.score >= p1.score);

    roundRectPath(ctx, 42, 736, W - 84, 140, 16);
    ctx.fillStyle = 'rgba(200, 59, 74, 0.16)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(245, 196, 81, 0.52)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#fde6a8';
    ctx.font = '800 14.5px ' + fontStack;
    ctx.fillText('DESTINY VERDICT', W / 2, 752);

    ctx.fillStyle = '#fff8ea';
    ctx.font = '800 19px ' + fontStack;
    var vLines = wrapLines(ctx, verdict, W - 140, 3);
    for (var vi = 0; vi < vLines.length; vi++) {
      ctx.fillText(vLines[vi], W / 2, 782 + vi * 26);
    }

    ctx.fillStyle = '#f5c451';
    ctx.font = '800 14px ' + fontStack;
    ctx.fillText('Defy Fate: 3 Draws to Legend · Same Cards, Two Destinies', W / 2, 902);

    try { return canvas.toDataURL('image/png'); } catch (e) { return ''; }
  }

  global.LifePoster = {
    renderSinglePoster: renderSinglePoster,
    renderDynastyCard: renderDynastyCard,
    renderDuelPoster: renderDuelPoster
  };
})(window);
