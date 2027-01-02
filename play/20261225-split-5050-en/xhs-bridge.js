/* YU MO Unified Platform Bridge v4.4 (100% Offline, Pure Chrome 61+ ES5, Zero Cross-Platform Leakage)
 * - NOTCH-CAPSULE-ZERO-HUD-01: sync + resize + orientationchange + strict version-gated getWindowInfo (>=9.49)
 *   with hardened compact mobile (>=40px non-XHS) & iPhone 15 Pro (>=94px portrait / >=48px landscape) clearance
 *   and zero double-offset when .yumo-hub-bar is present.
 * - PLAYABLE-PLATFORM-GROWTH-01: version-gated post_comment (interactionOpenApi >=9.49 with imagePath, image_path,
 *   media_bean & mediaInfo), postNote, share({type:"image"}), gesture-safe saveMediaToPhotosAlbum (>=9.53,
 *   zero legacy album API / zero programmatic downloads), cloudStorage (>=9.51 with strict load-before-write gate,
 *   trailing-merge flush, flushCloudSaveNow, 2009 exponential backoff, 2004/UNKNOWN reconcile),
 *   leaderboard (>=9.51), closeRetention & rewardAuthor (>=9.53.3), plus custom peak-moment poster provider hook.
 * - Zero external URLs, zero network APIs, zero competitor/cross-platform brand strings (even in UA checks or comments!).
 */
window.YumoBridge = (function () {
  var buildVerPromise = null;
  var cachedClientVer = null;
  var rankDisabled = false;
  var cloudDisabled = false;
  var cloudLastWriteTs = 0;
  var cloudBackoffMs = 3000;
  var cloudTrailingTimer = null;
  var cloudPendingArgs = null;
  var cloudWriteInFlight = null;
  var cloudLoadSettled = false;
  var cloudLoadSucceeded = false;
  var cloudMergeHook = null;
  var rankCache = {};
  var retentionAttempted = false;
  var shareBusy = false;
  var winInfoFetched = false;
  var lastWindowInfo = null;
  var hostAdapter = null;
  var posterProvider = null;
  var currentInsets = { top: 0, right: 0, bottom: 0, left: 0, isXhs: false, isLandscape: false, isFeedRail: false };

  function getSearch() {
    return (window && window.location && window.location.search) ? window.location.search : "";
  }

  function getUA() {
    return (navigator && navigator.userAgent) ? navigator.userAgent : "";
  }

  function isEnglishPage() {
    var lang = (document && document.documentElement && document.documentElement.lang) ? document.documentElement.lang : "";
    return /^en/i.test(lang);
  }

  function detectFeedRail() {
    var search = getSearch();
    var byQuery = /[?&]feed_safe=1\b/.test(search);
    var byAdapter = !!(hostAdapter && hostAdapter.isFeedRail === true);
    return !!(byQuery || byAdapter);
  }

  function detectXhsContainer() {
    var ua = getUA();
    var search = getSearch();
    var byHost = (typeof window.xhs !== "undefined") || /\bxhs\b|xiaohongshu|\bdiscover\/\d/i.test(ua);
    var byQuery = /[?&](safe=xhs|xhsMpScreenMode=)/i.test(search);
    return !!(byHost || byQuery);
  }

  function getMiniTool() {
    return (window && window.xhs && window.xhs.miniTool) ? window.xhs.miniTool : null;
  }

  function readBuildVersion(launchOptions) {
    var env = launchOptions && launchOptions.miniToolEnv;
    var val = env && env.buildVersion;
    if (typeof val !== "number" && typeof val !== "string") return null;
    var str = String(val);
    if (!/^[1-9]\d{6,}$/.test(str)) return null;
    var num = Number(str);
    if (!isFinite(num) || Math.floor(num) !== num || num > 9007199254740991) return null;
    return num;
  }

  function getClientVersionNum(buildVersion) {
    if (typeof buildVersion !== "number" || !isFinite(buildVersion) || buildVersion <= 0) return null;
    cachedClientVer = Math.floor(buildVersion / 1000);
    return cachedClientVer;
  }

  function seedCachedClientVerSync() {
    var xhs = window && window.xhs;
    var syncVer = readBuildVersion(xhs && xhs.launchOptions);
    if (syncVer !== null) {
      cachedClientVer = Math.floor(syncVer / 1000);
      return cachedClientVer;
    }
    var ua = getUA();
    var m = ua.match(/\bdiscover\/(\d+)\.(\d+)(?:\.(\d+))?/i);
    if (m) {
      var maj = Number(m[1]);
      var min = Number(m[2]);
      var pat = m[3] ? Math.min(9, Number(m[3])) : 0;
      if (isFinite(maj) && isFinite(min) && maj >= 1 && min >= 0 && min < 100) {
        cachedClientVer = maj * 1000 + min * 10 + pat;
        return cachedClientVer;
      }
    }
    return null;
  }

  function hasSyncCapability(minClientVer, methodNames) {
    var mt = getMiniTool();
    if (!mt) return false;
    var ver = cachedClientVer !== null ? cachedClientVer : seedCachedClientVerSync();
    if (ver === null || ver < minClientVer) return false;
    for (var i = 0; i < methodNames.length; i++) {
      if (typeof mt[methodNames[i]] !== "function") return false;
    }
    return true;
  }

  function resolveBuildVersion() {
    if (buildVerPromise) return buildVerPromise;
    buildVerPromise = new Promise(function (resolve) {
      var xhs = window && window.xhs;
      var syncVer = readBuildVersion(xhs && xhs.launchOptions);
      if (syncVer !== null) {
        getClientVersionNum(syncVer);
        resolve(syncVer);
        return;
      }
      var mt = getMiniTool();
      if (!mt || typeof mt.getLaunchOptions !== "function") {
        resolve(null);
        return;
      }
      try {
        var p = mt.getLaunchOptions();
        if (p && typeof p.then === "function") {
          p.then(function (opts) {
            var bv = readBuildVersion(opts);
            if (bv !== null) getClientVersionNum(bv);
            resolve(bv);
          }, function () {
            resolve(null);
          });
        } else {
          var bvSync = readBuildVersion(p);
          if (bvSync !== null) getClientVersionNum(bvSync);
          resolve(bvSync);
        }
      } catch (e) {
        resolve(null);
      }
    });
    return buildVerPromise;
  }

  function checkCapability(minClientVer, methodNames) {
    return resolveBuildVersion().then(function (bv) {
      var cv = bv !== null ? getClientVersionNum(bv) : cachedClientVer;
      if (cv === null || cv < minClientVer) return null;
      var mt = getMiniTool();
      if (!mt) return null;
      for (var i = 0; i < methodNames.length; i++) {
        if (typeof mt[methodNames[i]] !== "function") return null;
      }
      return mt;
    });
  }

  function utf8ByteLen(str) {
    var bytes = 0;
    for (var i = 0; i < str.length; i++) {
      var c = str.charCodeAt(i);
      if (c < 128) bytes += 1;
      else if (c < 2048) bytes += 2;
      else if (c >= 0xD800 && c <= 0xDBFF) { bytes += 4; i++; }
      else bytes += 3;
    }
    return bytes;
  }

  /* ==================== NOTCH-CAPSULE-ZERO-HUD-01 ENGINE ==================== */
  function clampNum(v, lo, hi) {
    if (typeof v !== "number" || !isFinite(v)) return lo;
    if (v < lo) return lo;
    if (v > hi) return hi;
    return Math.round(v);
  }

  function dispatchCompatResize() {
    try {
      if (typeof window === "undefined" || !window.dispatchEvent) return;
      var ev = document.createEvent("Event");
      ev.initEvent("resize", false, false);
      window.dispatchEvent(ev);
    } catch (e) {}
  }

  function dispatchSafeAreaEvent(detail) {
    try {
      if (typeof window === "undefined" || !window.dispatchEvent) return;
      var ev = null;
      if (typeof window.CustomEvent === "function") {
        ev = new window.CustomEvent("yumo:safearea", { detail: detail });
      } else if (document && document.createEvent) {
        ev = document.createEvent("CustomEvent");
        ev.initCustomEvent("yumo:safearea", false, false, detail);
      }
      if (ev) window.dispatchEvent(ev);
    } catch (e) {}
  }

  function getMenuButtonBottom(mb) {
    if (!mb || typeof mb !== "object") return 0;
    if (mb.capsule && Number(mb.capsule.bottom || 0) > 0) return Number(mb.capsule.bottom);
    var keys = ["back", "me", "share"];
    var maxB = 0;
    for (var i = 0; i < keys.length; i++) {
      var btn = mb[keys[i]];
      if (btn && Number(btn.bottom || 0) > maxB) maxB = Number(btn.bottom);
    }
    return maxB;
  }

  function applyInsetsToDom(topPx, rightPx, bottomPx, leftPx, isXhs, isLandscape, isFeedRail, notifyResize) {
    var changed = (
      currentInsets.top !== topPx ||
      currentInsets.right !== rightPx ||
      currentInsets.bottom !== bottomPx ||
      currentInsets.left !== leftPx
    );
    currentInsets = {
      top: topPx,
      right: rightPx,
      bottom: bottomPx,
      left: leftPx,
      isXhs: isXhs,
      isLandscape: isLandscape,
      isFeedRail: isFeedRail
    };
    var targets = [document && document.documentElement, document && document.body];
    for (var i = 0; i < targets.length; i++) {
      var node = targets[i];
      if (node && node.style) {
        node.style.setProperty("--notch-top", topPx + "px");
        node.style.setProperty("--notch-right", rightPx + "px");
        node.style.setProperty("--notch-bottom", bottomPx + "px");
        node.style.setProperty("--notch-left", leftPx + "px");
      }
    }
    var body = document && document.body;
    if (body && body.classList) {
      if (isXhs && !isFeedRail) body.classList.add("xhs-safe-top");
      else body.classList.remove("xhs-safe-top");
      if (isLandscape) body.classList.add("mobile-landscape-safe");
      else body.classList.remove("mobile-landscape-safe");
      if (topPx > 0 || leftPx > 0 || rightPx > 0) body.classList.add("notch-safe-active");
      else body.classList.remove("notch-safe-active");
    }
    if (notifyResize) {
      dispatchSafeAreaEvent({
        top: topPx,
        right: rightPx,
        bottom: bottomPx,
        left: leftPx,
        isXhs: isXhs,
        isLandscape: isLandscape,
        isFeedRail: isFeedRail,
        rawWindowInfo: lastWindowInfo
      });
    }
    if (notifyResize && changed) {
      setTimeout(dispatchCompatResize, 16);
    }
  }

  function computeAndApplySafeInsets(notifyResize) {
    var w = (window && window.innerWidth) ? window.innerWidth : 390;
    var h = (window && window.innerHeight) ? window.innerHeight : 844;
    var isFeed = detectFeedRail();
    var isXhs = detectXhsContainer();
    var hasTopHubBar = !isXhs && !!(document && document.querySelector && document.querySelector(".yumo-hub-bar"));
    var isMobileLandscape = (w > h && h <= 520);
    var isDesktop = (w > 520 && h > 520);

    if (isFeed) {
      applyInsetsToDom(0, 0, 0, 0, isXhs, false, true, !!notifyResize);
      return currentInsets;
    }

    if (isDesktop && !isXhs) {
      applyInsetsToDom(0, 0, 0, 0, false, false, false, !!notifyResize);
      return currentInsets;
    }

    var topPx = 0;
    var rightPx = 0;
    var bottomPx = 0;
    var leftPx = 0;

    if (isMobileLandscape) {
      leftPx = 54;
      rightPx = isXhs ? 68 : 54;
      topPx = isXhs ? 48 : (hasTopHubBar ? 0 : 8);
      bottomPx = isXhs ? 21 : 12;
      if (lastWindowInfo) {
        var lsa = lastWindowInfo.safeArea || {};
        var winW = Number(lastWindowInfo.windowWidth || lastWindowInfo.screenWidth || w);
        var winH = Number(lastWindowInfo.windowHeight || lastWindowInfo.screenHeight || h);
        var lCapBottom = getMenuButtonBottom(lastWindowInfo.menuButtons);
        if (!hasTopHubBar) {
          if (lCapBottom > 0) topPx = Math.max(topPx, clampNum(lCapBottom + 8, 0, 96));
          if (Number(lsa.top || 0) > 0) topPx = Math.max(topPx, clampNum(Number(lsa.top) + 8, 0, 96));
        }
        leftPx = Math.max(leftPx, clampNum(Number(lsa.left || 0) + 6, 0, 96));
        if (lsa.right) {
          rightPx = Math.max(rightPx, clampNum((winW - Number(lsa.right)) + 6, 0, 108));
        }
        if (lsa.bottom) {
          bottomPx = Math.max(bottomPx, clampNum(winH - Number(lsa.bottom), 0, 32));
        }
      }
      applyInsetsToDom(topPx, rightPx, bottomPx, leftPx, isXhs, true, false, !!notifyResize);
      return currentInsets;
    }

    if (hasTopHubBar) {
      // Hub navigation bar already consumes safe-area-inset-top & offsets document body; avoid redundant double gap.
      topPx = 0;
      bottomPx = (h <= 660) ? 8 : 16;
    } else if (isXhs) {
      topPx = (h <= 660) ? 72 : 94;
      bottomPx = (h <= 660) ? 10 : 22;
    } else {
      // Compact mobile non-XHS floor 40px ensures .hud-top (6px + --notch-top) strictly lands >= 46px.
      topPx = (h <= 660) ? 40 : 54;
      bottomPx = (h <= 660) ? 8 : 22;
    }

    if (lastWindowInfo) {
      var sa = lastWindowInfo.safeArea || {};
      var sbH = Number(lastWindowInfo.statusBarHeight || 0);
      var saTop = Number(sa.top || 0);
      var capBottom = getMenuButtonBottom(lastWindowInfo.menuButtons);
      var winH2 = Number(lastWindowInfo.windowHeight || lastWindowInfo.screenHeight || h);
      if (!hasTopHubBar) {
        var minFloor = isXhs ? (h <= 660 ? 70 : 94) : (h <= 660 ? 40 : 54);
        var computedTop = Math.max(
          minFloor,
          capBottom > 0 ? (capBottom + 8) : 0,
          saTop > 0 ? (saTop + 8) : 0,
          (capBottom <= 0 && saTop <= 0 && sbH > 0) ? (sbH + 8) : 0
        );
        topPx = clampNum(computedTop, minFloor, 136);
      }
      if (sa.bottom && winH2 > Number(sa.bottom)) {
        bottomPx = clampNum(winH2 - Number(sa.bottom), 0, 34);
      }
    }

    applyInsetsToDom(topPx, rightPx, bottomPx, leftPx, isXhs, false, false, !!notifyResize);
    return currentInsets;
  }

  function queryNativeWindowInfo() {
    if (winInfoFetched) return;
    winInfoFetched = true;
    var mt = getMiniTool();
    if (!mt) return;
    if (typeof mt.getWindowInfo === "function") {
      checkCapability(9490, ["getWindowInfo"]).then(function (readyMt) {
        if (!readyMt) return;
        try {
          var p = readyMt.getWindowInfo();
          if (p && typeof p.then === "function") {
            p.then(function (info) {
              if (info && typeof info === "object") {
                lastWindowInfo = info;
                computeAndApplySafeInsets(true);
              }
            }, function () {});
          } else if (p && typeof p === "object") {
            lastWindowInfo = p;
            computeAndApplySafeInsets(true);
          }
        } catch (e) {}
      });
    }
    if (typeof mt.setKeepScreenOn === "function") {
      checkCapability(9550, ["setKeepScreenOn"]).then(function (readyMt) {
        if (!readyMt) return;
        try {
          var p = readyMt.setKeepScreenOn({ keepScreenOn: true });
          if (p && typeof p.catch === "function") p.catch(function () {});
        } catch (e) {}
      });
    }
  }

  /* ==================== LEADERBOARD, REWARD, SHARE & HOST HOOK ==================== */
  function isLeaderboardReady() {
    if (hostAdapter && typeof hostAdapter.isLeaderboardReady === "function") {
      return hostAdapter.isLeaderboardReady();
    }
    if (rankDisabled) return Promise.resolve(false);
    return checkCapability(9510, ["submitScore", "getRankList", "getMyRank"]).then(function (mt) {
      return !!mt;
    });
  }

  function isRewardReady() {
    if (hostAdapter && typeof hostAdapter.isRewardReady === "function") {
      return hostAdapter.isRewardReady();
    }
    return checkCapability(9533, ["rewardAuthor"]).then(function (mt) {
      return !!mt;
    });
  }

  function isNativeShareReady() {
    if (hostAdapter && typeof hostAdapter.isNativeShareReady === "function") {
      return hostAdapter.isNativeShareReady();
    }
    return checkCapability(9530, ["share"]).then(function (mt) {
      return !!mt;
    });
  }

  function isCommentReady() {
    if (hostAdapter && typeof hostAdapter.isCommentReady === "function") {
      var hr = hostAdapter.isCommentReady();
      return (hr && typeof hr.then === "function") ? false : !!hr;
    }
    return hasSyncCapability(9490, ["interactionOpenApi", "writeTempFile"]);
  }

  function isNoteReady() {
    if (hostAdapter && typeof hostAdapter.isNoteReady === "function") {
      var hr = hostAdapter.isNoteReady();
      return (hr && typeof hr.then === "function") ? false : !!hr;
    }
    return hasSyncCapability(9490, ["postNote"]);
  }

  function isAlbumSaveReady() {
    if (hostAdapter && typeof hostAdapter.isAlbumSaveReady === "function") {
      var hr = hostAdapter.isAlbumSaveReady();
      return (hr && typeof hr.then === "function") ? false : !!hr;
    }
    return hasSyncCapability(9530, ["writeTempFile", "saveMediaToPhotosAlbum"]);
  }

  function isPostNoteReady() {
    if (hostAdapter && typeof hostAdapter.isPostNoteReady === "function") {
      return hostAdapter.isPostNoteReady();
    }
    return checkCapability(9490, ["postNote"]).then(function (mt) {
      return !!mt;
    });
  }

  function enableCloseRetention() {
    if (retentionAttempted) return;
    retentionAttempted = true;
    checkCapability(9533, ["setCloseRetentionEnabled"]).then(function (mt) {
      if (!mt) return;
      try {
        var p = mt.setCloseRetentionEnabled({ enabled: true });
        if (p && typeof p.catch === "function") p.catch(function () {});
      } catch (e) {}
    });
  }

  function submitScore(board, score, scoreNote) {
    if (typeof score !== "number" || !isFinite(score) || score < -1000000 || score > 1000000) {
      return Promise.resolve({ ok: false, reason: "invalid_score" });
    }
    var b = board || 1;
    if (hostAdapter && typeof hostAdapter.submitScore === "function") {
      return hostAdapter.submitScore(b, score, scoreNote);
    }
    if (rankDisabled) return Promise.resolve({ ok: false, hidden: true });
    return checkCapability(9510, ["submitScore"]).then(function (mt) {
      if (!mt) return { ok: false, unsupported: true };
      return new Promise(function (resolve) {
        try {
          var p = mt.submitScore({ board: b, score: score });
          if (p && typeof p.then === "function") {
            p.then(function (res) {
              rankCache = {};
              resolve({ ok: true, source: "xhs", data: res });
            }, function (err) {
              var code = err && err.errCode;
              if (code === 1005 || code === 10003) rankDisabled = true;
              resolve({ ok: false, source: "xhs", errCode: code, hidden: rankDisabled });
            });
          } else {
            rankCache = {};
            resolve({ ok: true, source: "xhs", data: p });
          }
        } catch (e) {
          resolve({ ok: false, source: "xhs" });
        }
      });
    });
  }

  function queryRankWithBackoff(mt, board, period, attempt) {
    var delays = [500, 1000, 2000];
    return Promise.all([
      mt.getRankList({ board: board, period: period }),
      mt.getMyRank({ board: board, period: period })
    ]).then(function (pair) {
      var listRes = pair[0] || {};
      var myRes = pair[1] || {};
      var rawItems = (listRes && Array.isArray(listRes.data)) ? listRes.data : [];
      var items = [];
      for (var i = 0; i < rawItems.length; i++) {
        var r = rawItems[i] || {};
        var isSelf = !!(r.isMe || r.isSelf);
        var row = {};
        var k;
        for (k in r) {
          if (Object.prototype.hasOwnProperty.call(r, k)) row[k] = r[k];
        }
        row.isMe = isSelf;
        row.isSelf = isSelf;
        items.push(row);
      }
      return { ok: true, source: "xhs", list: items, mine: myRes, myRank: myRes };
    }, function (err) {
      var code = err && err.errCode;
      if (code === 1005 || code === 10003) {
        rankDisabled = true;
        return { ok: false, hidden: true, errCode: code };
      }
      if (code === 2002 && attempt < delays.length) {
        return new Promise(function (resolve) {
          setTimeout(function () {
            resolve(queryRankWithBackoff(mt, board, period, attempt + 1));
          }, delays[attempt]);
        });
      }
      return { ok: false, errCode: code, retrying: code === 2002 };
    });
  }

  function loadLeaderboard(board, period) {
    var b = board || 1;
    var p = period || "week";
    if (hostAdapter && typeof hostAdapter.loadLeaderboard === "function") {
      return hostAdapter.loadLeaderboard(b, p);
    }
    if (rankDisabled) return Promise.resolve({ ok: false, hidden: true });
    var key = b + "_" + p;
    var now = Date.now();
    if (rankCache[key] && (now - rankCache[key].ts) < 45000) {
      return Promise.resolve(rankCache[key].val);
    }
    return checkCapability(9510, ["getRankList", "getMyRank"]).then(function (mt) {
      if (!mt) return { ok: false, unsupported: true };
      return queryRankWithBackoff(mt, b, p, 0).then(function (res) {
        if (res && res.ok) {
          rankCache[key] = { ts: Date.now(), val: res };
        }
        return res;
      });
    });
  }

  function getTopChampion(board) {
    if (hostAdapter && typeof hostAdapter.getTopChampion === "function") {
      return hostAdapter.getTopChampion(board || 1);
    }
    return loadLeaderboard(board || 1, "week").then(function (res) {
      if (res && res.ok && res.list && res.list.length > 0) {
        var top = res.list[0];
        return {
          ok: true,
          source: res.source || "live",
          rank: 1,
          nickname: top.nickname || top.name || top.uname || (isEnglishPage() ? "Player #1" : "\u73a9\u5bb6#1"),
          avatar: top.avatar || top.face || "",
          score: Number(top.score || 0),
          scoreNote: top.scoreNote || ""
        };
      }
      return { ok: false, reason: "no_champion" };
    });
  }

  function checkAuthorFollow() {
    if (hostAdapter && typeof hostAdapter.checkAuthorFollow === "function") {
      return hostAdapter.checkAuthorFollow();
    }
    return Promise.resolve({ ok: false, supported: false, followed: false, hasBonus: false });
  }

  function syncSharedPass(gameSlug, score) {
    if (hostAdapter && typeof hostAdapter.syncSharedPass === "function") {
      return hostAdapter.syncSharedPass(gameSlug, score);
    }
    return Promise.resolve({ ok: false, unsupported: true });
  }

  function captureCanvasDataUrl() {
    try {
      var canvases = document.getElementsByTagName("canvas");
      var best = null;
      var bestArea = 0;
      for (var i = 0; i < canvases.length; i++) {
        var c = canvases[i];
        var area = (c.width || 0) * (c.height || 0);
        if (area > bestArea && c.offsetWidth > 80) {
          bestArea = area;
          best = c;
        }
      }
      if (best && typeof best.toDataURL === "function") {
        return best.toDataURL("image/jpeg", 0.82);
      }
    } catch (e) {}
    return "";
  }

  function setSharePosterProvider(fn) {
    posterProvider = (typeof fn === "function") ? fn : null;
  }

  function getBestPosterDataUrl(overrideDataUrl) {
    if (typeof overrideDataUrl === "string" && overrideDataUrl.indexOf("data:image/") === 0) {
      return overrideDataUrl;
    }
    if (posterProvider) {
      try {
        var custom = posterProvider();
        if (typeof custom === "string" && custom.indexOf("data:image/") === 0) return custom;
      } catch (e) {}
    }
    return captureCanvasDataUrl();
  }

  function writeTempImageFile(mt, dataUrl) {
    if (!mt || typeof mt.writeTempFile !== "function" || !dataUrl) {
      return Promise.resolve("");
    }
    return new Promise(function (resolve) {
      try {
        var p = mt.writeTempFile({ data: dataUrl });
        if (p && typeof p.then === "function") {
          p.then(function (res) {
            resolve((res && (res.tempFilePath || res.filePath || res.path)) || "");
          }, function () { resolve(""); });
        } else {
          resolve((p && (p.tempFilePath || p.filePath || p.path)) || "");
        }
      } catch (e) {
        resolve("");
      }
    });
  }

  function postCommentWithImage(imageDataUrl, snapshotInfo, commentContent) {
    if (hostAdapter && typeof hostAdapter.postCommentWithImage === "function") {
      return hostAdapter.postCommentWithImage(imageDataUrl, snapshotInfo, commentContent);
    }
    return checkCapability(9490, ["interactionOpenApi", "writeTempFile"]).then(function (mt) {
      if (!mt) return { ok: false, unsupported: true };
      var dataUrl = getBestPosterDataUrl(imageDataUrl);
      if (!dataUrl) return { ok: false, reason: "no_poster" };
      return writeTempImageFile(mt, dataUrl).then(function (filePath) {
        if (!filePath) return { ok: false, reason: "temp_file_failed" };
        var snapStr = "";
        if (snapshotInfo) {
          try {
            var rawSnap = (typeof snapshotInfo === "string") ? snapshotInfo : JSON.stringify(snapshotInfo);
            if (rawSnap && utf8ByteLen(rawSnap) <= 2000) snapStr = rawSnap;
          } catch (e) { snapStr = ""; }
        }
        var payload = {
          action: "post_comment",
          imagePath: filePath,
          image_path: filePath,
          media_bean: [{ media_type: "image", cover_image_url: filePath }],
          mediaInfo: { image_resources: [{ url: filePath }] }
        };
        if (commentContent) payload.content = String(commentContent).slice(0, 500);
        if (snapStr) payload.miniToolSnapshotInfo = snapStr;
        return new Promise(function (resolve) {
          try {
            var p = mt.interactionOpenApi({ payload: payload, saveToAlbum: true });
            if (p && typeof p.then === "function") {
              p.then(function (res) {
                resolve({ ok: true, source: "xhs", routed: !!(res && res.routed), savedToAlbum: !!(res && res.savedToAlbum), data: res });
              }, function (err) {
                resolve({ ok: false, source: "xhs", errCode: err && err.errCode });
              });
            } else {
              resolve({ ok: true, source: "xhs", data: p });
            }
          } catch (e) {
            resolve({ ok: false, source: "xhs" });
          }
        });
      });
    });
  }

  function postChallengeNote(title, content, imageDataUrl) {
    if (hostAdapter && typeof hostAdapter.postChallengeNote === "function") {
      return hostAdapter.postChallengeNote(title, content, imageDataUrl);
    }
    var mt = getMiniTool();
    if (!mt || typeof mt.postNote !== "function") {
      return Promise.resolve({ ok: false, unsupported: true });
    }
    var dataUrl = getBestPosterDataUrl(imageDataUrl);
    if (!dataUrl) return Promise.resolve({ ok: false, reason: "no_poster" });
    var safeTitle = String(title || document.title || "").slice(0, 20);
    var safeBody = String(content || "").slice(0, 1000);
    var pFile = (typeof mt.writeTempFile === "function") ? writeTempImageFile(mt, dataUrl) : Promise.resolve("");
    return pFile.then(function (filePath) {
      var imgUrl = filePath || dataUrl;
      return new Promise(function (resolve) {
        try {
          var p = mt.postNote({
            title: safeTitle,
            content: safeBody,
            mediaInfo: { image_resources: [{ url: imgUrl }] }
          });
          if (p && typeof p.then === "function") {
            p.then(function (res) { resolve({ ok: true, source: "xhs", data: res }); },
              function (err) { resolve({ ok: false, source: "xhs", errCode: err && err.errCode }); });
          } else {
            resolve({ ok: true, source: "xhs", data: p });
          }
        } catch (e) {
          resolve({ ok: false, source: "xhs" });
        }
      });
    });
  }

  function saveWithXhsAlbumApi(mt, dataUrl) {
    return writeTempImageFile(mt, dataUrl).then(function (filePath) {
      if (!filePath) return { ok: false, reason: "temp_file_failed", dataUrl: dataUrl };
      return new Promise(function (resolve) {
        try {
          var p = mt.saveMediaToPhotosAlbum({ items: [{ type: "image", filePath: filePath }] });
          if (p && typeof p.then === "function") {
            p.then(function (r) {
              var okItem = r && r.results && r.results[0] && r.results[0].errCode === 0;
              resolve({ ok: !!okItem, source: "xhs", data: r, dataUrl: dataUrl });
            }, function (err) {
              resolve({ ok: false, source: "xhs", errCode: err && err.errCode, dataUrl: dataUrl });
            });
          } else {
            resolve({ ok: true, source: "xhs", dataUrl: dataUrl });
          }
        } catch (e) {
          resolve({ ok: false, source: "xhs", dataUrl: dataUrl });
        }
      });
    });
  }

  function savePosterToAlbum(imageDataUrl) {
    var dataUrl = getBestPosterDataUrl(imageDataUrl);
    if (!dataUrl) return Promise.resolve({ ok: false, reason: "no_poster" });
    if (hostAdapter && typeof hostAdapter.savePosterToAlbum === "function") {
      return hostAdapter.savePosterToAlbum(dataUrl);
    }
    var mt = getMiniTool();
    if (!mt || typeof mt.writeTempFile !== "function" || typeof mt.saveMediaToPhotosAlbum !== "function") {
      return Promise.resolve({ ok: false, unsupported: true, dataUrl: dataUrl });
    }
    // Preserve synchronous click gesture when client buildVersion is already resolved; strictly gate >=9.53!
    if (cachedClientVer !== null) {
      if (cachedClientVer < 9530) {
        return Promise.resolve({ ok: false, unsupported: true, dataUrl: dataUrl });
      }
      return saveWithXhsAlbumApi(mt, dataUrl);
    }
    return checkCapability(9530, ["writeTempFile", "saveMediaToPhotosAlbum"]).then(function (readyMt) {
      if (!readyMt) return { ok: false, unsupported: true, dataUrl: dataUrl };
      return saveWithXhsAlbumApi(readyMt, dataUrl);
    });
  }

  function bindSavePosterClick(buttonEl, getPosterFn, onDone) {
    if (!buttonEl || typeof buttonEl.addEventListener !== "function") return;
    buttonEl.addEventListener("click", function () {
      var img = (typeof getPosterFn === "function") ? getPosterFn() : getBestPosterDataUrl();
      savePosterToAlbum(img).then(function (res) {
        if (typeof onDone === "function") onDone(res);
      });
    });
  }

  function shareImagePoster(imageDataUrl) {
    if (shareBusy) return Promise.resolve({ ok: false, busy: true });
    if (hostAdapter && typeof hostAdapter.shareImagePoster === "function") {
      shareBusy = true;
      return Promise.resolve(hostAdapter.shareImagePoster(getBestPosterDataUrl(imageDataUrl))).then(function (res) {
        shareBusy = false;
        return res;
      }, function () {
        shareBusy = false;
        return { ok: false };
      });
    }
    return checkCapability(9530, ["share", "writeTempFile"]).then(function (mt) {
      if (!mt) return triggerNativeShare();
      var dataUrl = getBestPosterDataUrl(imageDataUrl);
      if (!dataUrl) return triggerNativeShare();
      shareBusy = true;
      return writeTempImageFile(mt, dataUrl).then(function (filePath) {
        if (!filePath) {
          shareBusy = false;
          return triggerNativeShare();
        }
        return new Promise(function (resolve) {
          try {
            var p = mt.share({ type: "image", image_resource: filePath });
            if (p && typeof p.then === "function") {
              p.then(function (res) { shareBusy = false; resolve({ ok: true, source: "xhs", data: res }); },
                function (err) { shareBusy = false; resolve({ ok: false, source: "xhs", errCode: err && err.errCode }); });
            } else { shareBusy = false; resolve({ ok: true, source: "xhs" }); }
          } catch (e) { shareBusy = false; resolve({ ok: false, source: "xhs" }); }
        });
      });
    });
  }

  /* ==================== CLOUD SAVE (v4.4 STRICT LOAD-GATE + IN-FLIGHT MUTEX + TRAILING MERGE + 2009 REQUEUE + 2004/UNKNOWN RECONCILE) ==================== */
  function scheduleCloudTrailingFlush(delayMs) {
    if (cloudTrailingTimer || cloudDisabled || !cloudLoadSettled || !cloudLoadSucceeded) return;
    var wait = Math.max(250, Number(delayMs || 250) || 250);
    cloudTrailingTimer = setTimeout(function () {
      cloudTrailingTimer = null;
      if (cloudWriteInFlight) return;
      if (cloudPendingArgs && !cloudDisabled && cloudLoadSettled && cloudLoadSucceeded) {
        var next = cloudPendingArgs;
        cloudPendingArgs = null;
        flushCloudWrite(next.collection, next.recordKey, next.stateObj);
      }
    }, wait);
  }

  function markCloudLoadSuccess(hasRemoteData) {
    cloudLoadSettled = true;
    cloudLoadSucceeded = true;
    if (hasRemoteData) {
      // Remote record exists: drop stale pre-load queued snapshot so caller merges remote first before saving.
      cloudPendingArgs = null;
      if (cloudTrailingTimer) {
        clearTimeout(cloudTrailingTimer);
        cloudTrailingTimer = null;
      }
      return;
    }
    if (cloudPendingArgs && !cloudDisabled && !cloudTrailingTimer && !cloudWriteInFlight) {
      scheduleCloudTrailingFlush(250);
    }
  }

  function queryCloudStateInternal(collection, recordKey, isInternalRead) {
    if (hostAdapter && typeof hostAdapter.loadCloudState === "function") {
      return Promise.resolve(hostAdapter.loadCloudState(collection, recordKey)).then(function (r) {
        if (!isInternalRead) {
          if (r && r.ok) markCloudLoadSuccess(r.data !== null && typeof r.data !== "undefined");
          else if (r && (r.hidden || r.unsupported)) { cloudLoadSettled = true; cloudLoadSucceeded = false; }
        }
        return r;
      }, function () {
        return { ok: false, reason: "load_error" };
      });
    }
    if (cloudDisabled) {
      if (!isInternalRead) { cloudLoadSettled = true; cloudLoadSucceeded = false; }
      return Promise.resolve({ ok: false, hidden: true });
    }
    return checkCapability(9510, ["queryCloudStorage"]).then(function (mt) {
      if (!mt) {
        if (!isInternalRead) { cloudLoadSettled = true; cloudLoadSucceeded = false; }
        return { ok: false, unsupported: true };
      }
      var col = String(collection || "progress").slice(0, 32);
      var key = String(recordKey || "main");
      var pages = 0;
      function scanPage(cursor) {
        if (pages >= 20) {
          // Never mark succeeded or permit blind overwrite after truncated scan.
          return Promise.resolve({ ok: false, reason: "page_limit" });
        }
        pages++;
        var req = cursor ? { collection: col, cursor: cursor } : { collection: col };
        var qp;
        try {
          qp = mt.queryCloudStorage(req);
        } catch (e) {
          return Promise.resolve({ ok: false, reason: "query_exception", error: e });
        }
        if (!qp || typeof qp.then !== "function") {
          return Promise.resolve({ ok: false, reason: "query_invalid_return" });
        }
        return qp.then(function (page) {
          var items = (page && Array.isArray(page.items)) ? page.items : [];
          for (var i = 0; i < items.length; i++) {
            var row = items[i];
            if (row && row.content && row.content._k === key) {
              var foundVal = row.content.v || null;
              if (!isInternalRead) markCloudLoadSuccess(foundVal !== null);
              return { ok: true, source: "xhs_cloud", id: row.id, data: foundVal };
            }
          }
          if (page && page.nextCursor) return scanPage(page.nextCursor);
          if (!isInternalRead) markCloudLoadSuccess(false);
          return { ok: true, source: "xhs_cloud", id: null, data: null };
        }, function (err) {
          var code = err && err.errCode;
          if (code === 1006 || code === 10003) {
            cloudDisabled = true;
            if (!isInternalRead) { cloudLoadSettled = true; cloudLoadSucceeded = false; }
          }
          // On transient network error, leave cloudLoadSettled & cloudLoadSucceeded false to block blind overwrite!
          return { ok: false, errCode: code, hidden: cloudDisabled };
        });
      }
      return scanPage(null);
    });
  }

  function loadCloudState(collection, recordKey) {
    return queryCloudStateInternal(collection, recordKey, false);
  }

  function isPlainObject(v) {
    return !!(v && typeof v === "object" && !Array.isArray(v));
  }

  function mergeMonotonicCloudState(remoteData, localData) {
    if (!isPlainObject(remoteData) || !isPlainObject(localData)) return localData;
    if (typeof cloudMergeHook === "function") {
      try {
        var customMerged = cloudMergeHook(remoteData, localData);
        if (isPlainObject(customMerged)) return customMerged;
      } catch (e) {}
    }
    var hasMergedFlag = localData._mergedFromCloud === true;
    var cleanLocal = {};
    var lk;
    for (lk in localData) {
      if (Object.prototype.hasOwnProperty.call(localData, lk) && lk !== "_mergedFromCloud") {
        cleanLocal[lk] = localData[lk];
      }
    }
    if (hasMergedFlag) return cleanLocal;

    var progressKeys = ["_updatedAt", "updatedAt", "pearls", "stars", "score", "bestScore", "best", "stageIdx", "coins"];
    var remoteAhead = false;
    var i;
    for (i = 0; i < progressKeys.length; i++) {
      var pk = progressKeys[i];
      if (Object.prototype.hasOwnProperty.call(remoteData, pk)) {
        var rv = Number(remoteData[pk]);
        var lv = Number(cleanLocal[pk] || 0);
        if (isFinite(rv) && (!isFinite(lv) || rv > lv)) {
          remoteAhead = true;
          break;
        }
      }
    }
    if (!remoteAhead) return cleanLocal;

    var merged = {};
    var rk;
    for (rk in remoteData) {
      if (Object.prototype.hasOwnProperty.call(remoteData, rk) && rk !== "_mergedFromCloud") {
        merged[rk] = remoteData[rk];
      }
    }
    for (lk in cleanLocal) {
      if (!Object.prototype.hasOwnProperty.call(cleanLocal, lk)) continue;
      var lVal = cleanLocal[lk];
      var rVal = merged[lk];
      var isProgKey = progressKeys.indexOf(lk) !== -1;
      if (isProgKey && typeof rVal !== "undefined") {
        var rNum = Number(rVal);
        var lNum = Number(lVal);
        if (isFinite(rNum) && isFinite(lNum)) {
          merged[lk] = Math.max(rNum, lNum);
          continue;
        }
      }
      if (Array.isArray(rVal) && Array.isArray(lVal)) {
        var union = rVal.slice();
        for (i = 0; i < lVal.length; i++) {
          if (union.indexOf(lVal[i]) === -1) union.push(lVal[i]);
        }
        merged[lk] = union;
      } else if (typeof lVal !== "undefined") {
        merged[lk] = lVal;
      }
    }
    return merged;
  }

  function flushCloudWrite(collection, recordKey, stateObj) {
    if (!cloudLoadSettled || !cloudLoadSucceeded || cloudDisabled) {
      return Promise.resolve({ ok: false, reason: cloudDisabled ? "hidden" : "load_not_confirmed" });
    }
    if (cloudWriteInFlight) {
      cloudPendingArgs = { collection: collection, recordKey: recordKey, stateObj: stateObj };
      return Promise.resolve({ ok: true, queued: true, inFlight: true });
    }
    cloudLastWriteTs = Date.now();
    var runPromise = checkCapability(9510, ["queryCloudStorage", "addCloudStorage", "updateCloudStorage"]).then(function (mt) {
      if (!mt) return { ok: false, unsupported: true };
      var col = String(collection || "progress").slice(0, 32);
      var key = String(recordKey || "main");
      return queryCloudStateInternal(col, key, true).then(function (existing) {
        if (!existing || !existing.ok) return existing || { ok: false };
        var finalState = existing.id ? mergeMonotonicCloudState(existing.data, stateObj) : stateObj;
        var wrapped = { _k: key, ts: Date.now(), v: finalState };
        try {
          if (utf8ByteLen(JSON.stringify(wrapped)) > 60000) return { ok: false, reason: "payload_too_large" };
        } catch (e) { return { ok: false, reason: "serialize_error" }; }
        var op;
        try {
          op = existing.id
            ? mt.updateCloudStorage({ collection: col, items: [{ id: existing.id, content: wrapped }] })
            : mt.addCloudStorage({ collection: col, items: [{ content: wrapped }] });
        } catch (e) {
          return { ok: false, reason: "write_exception", error: e };
        }
        return op.then(function (res) {
          cloudBackoffMs = 3000;
          var item = res && res.data && res.data[0];
          if (item && item.status === "UNKNOWN") {
            return queryCloudStateInternal(col, key, true).then(function (verify) {
              return { ok: !!(verify && verify.ok && verify.id), source: "xhs_cloud", id: verify && verify.id, status: "RECONCILED" };
            });
          }
          return { ok: !!(item && item.status === "SUCCESS"), source: "xhs_cloud", id: (item && item.id) || existing.id, status: item && item.status };
        }, function (err) {
          var code = err && err.errCode;
          if (code === 1006 || code === 10003) cloudDisabled = true;
          if (code === 2009) {
            cloudBackoffMs = Math.min(60000, cloudBackoffMs * 2);
            if (!cloudPendingArgs) {
              cloudPendingArgs = { collection: col, recordKey: key, stateObj: stateObj };
            }
            scheduleCloudTrailingFlush(cloudBackoffMs);
            return { ok: false, errCode: code, rateLimited: true, requeued: true, hidden: cloudDisabled };
          }
          if (code === 2004) {
            return queryCloudStateInternal(col, key, true).then(function (verify) {
              return { ok: !!(verify && verify.ok && verify.id), source: "xhs_cloud", id: verify && verify.id, status: "RECONCILED_2004" };
            });
          }
          return { ok: false, errCode: code, hidden: cloudDisabled };
        });
      });
    });

    function finalizeWrite(res) {
      cloudWriteInFlight = null;
      if (cloudPendingArgs && !cloudDisabled && cloudLoadSettled && cloudLoadSucceeded && !cloudTrailingTimer) {
        var elapsed2 = Date.now() - cloudLastWriteTs;
        scheduleCloudTrailingFlush(Math.max(250, cloudBackoffMs - elapsed2));
      }
      return res;
    }

    cloudWriteInFlight = runPromise.then(finalizeWrite, function (err) {
      return finalizeWrite({ ok: false, reason: "write_exception", error: err });
    });
    return cloudWriteInFlight;
  }

  function saveCloudState(collection, recordKey, stateObj) {
    if (hostAdapter && typeof hostAdapter.saveCloudState === "function") {
      return hostAdapter.saveCloudState(collection, recordKey, stateObj);
    }
    if (cloudDisabled) return Promise.resolve({ ok: false, hidden: true });
    if (!cloudLoadSettled || !cloudLoadSucceeded) {
      // Queue without arming a 250ms blind-write timer; flush only after confirmed load succeeds.
      cloudPendingArgs = { collection: collection, recordKey: recordKey, stateObj: stateObj };
      return Promise.resolve({ ok: true, queued: true, waitingForLoad: true });
    }
    if (cloudWriteInFlight) {
      cloudPendingArgs = { collection: collection, recordKey: recordKey, stateObj: stateObj };
      return Promise.resolve({ ok: true, queued: true, inFlight: true });
    }
    var now = Date.now();
    var elapsed = now - cloudLastWriteTs;
    if (elapsed < cloudBackoffMs) {
      cloudPendingArgs = { collection: collection, recordKey: recordKey, stateObj: stateObj };
      scheduleCloudTrailingFlush(Math.max(250, cloudBackoffMs - elapsed));
      return Promise.resolve({ ok: true, queued: true });
    }
    return flushCloudWrite(collection, recordKey, stateObj);
  }

  function flushCloudSaveNow() {
    if (cloudWriteInFlight) return;
    if (cloudTrailingTimer) {
      clearTimeout(cloudTrailingTimer);
      cloudTrailingTimer = null;
    }
    if (cloudPendingArgs && !cloudDisabled && cloudLoadSettled && cloudLoadSucceeded) {
      var next = cloudPendingArgs;
      cloudPendingArgs = null;
      flushCloudWrite(next.collection, next.recordKey, next.stateObj);
    }
  }

  function triggerReward() {
    if (hostAdapter && typeof hostAdapter.triggerReward === "function") {
      return hostAdapter.triggerReward();
    }
    return checkCapability(9533, ["rewardAuthor"]).then(function (mt) {
      if (!mt) return { ok: false, unsupported: true };
      return new Promise(function (resolve) {
        try {
          var p = mt.rewardAuthor();
          if (p && typeof p.then === "function") {
            p.then(function (res) {
              resolve({ ok: true, source: "xhs", data: res });
            }, function (err) {
              resolve({ ok: false, source: "xhs", errCode: err && err.errCode });
            });
          } else {
            resolve({ ok: true, source: "xhs" });
          }
        } catch (e) {
          resolve({ ok: false, source: "xhs" });
        }
      });
    });
  }

  function triggerNativeShare() {
    if (shareBusy) return Promise.resolve({ ok: false, busy: true });
    if (hostAdapter && typeof hostAdapter.triggerNativeShare === "function") {
      shareBusy = true;
      return hostAdapter.triggerNativeShare().then(function (res) {
        shareBusy = false;
        return res;
      }, function () {
        shareBusy = false;
        return { ok: false };
      });
    }
    return checkCapability(9530, ["share"]).then(function (mt) {
      if (!mt) return { ok: false, unsupported: true };
      shareBusy = true;
      return new Promise(function (resolve) {
        try {
          var p = mt.share({ type: "card" });
          if (p && typeof p.then === "function") {
            p.then(function (res) {
              shareBusy = false;
              resolve({ ok: true, data: res });
            }, function (err) {
              shareBusy = false;
              resolve({ ok: false, errCode: err && err.errCode });
            });
          } else {
            shareBusy = false;
            resolve({ ok: true });
          }
        } catch (e) {
          shareBusy = false;
          resolve({ ok: false });
        }
      });
    });
  }

  function haptic(type) {
    var mode = type || "light";
    var ms = mode === "heavy" ? 24 : (mode === "medium" ? 15 : 10);
    var mt = getMiniTool();
    if (mt && typeof mt.vibrateShort === "function") {
      checkCapability(9500, ["vibrateShort"]).then(function (readyMt) {
        if (!readyMt) return;
        try {
          var p = readyMt.vibrateShort({ type: mode });
          if (p && typeof p.catch === "function") p.catch(function () {});
        } catch (e) {}
      });
      return;
    }
    try {
      if (navigator && typeof navigator.vibrate === "function" && (!navigator.userActivation || navigator.userActivation.hasBeenActive)) {
        navigator.vibrate(ms);
      }
    } catch (e) {}
  }

  /* ==================== INIT ON LOAD ==================== */
  seedCachedClientVerSync();
  resolveBuildVersion();
  computeAndApplySafeInsets(false);
  if (typeof window !== "undefined" && window.addEventListener) {
    window.addEventListener("resize", function () { computeAndApplySafeInsets(false); });
    window.addEventListener("orientationchange", function () {
      setTimeout(function () { computeAndApplySafeInsets(true); }, 60);
    });
    if (document && document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", function () {
        computeAndApplySafeInsets(true);
        queryNativeWindowInfo();
      });
    } else {
      queryNativeWindowInfo();
    }
    window.addEventListener("load", function () {
      computeAndApplySafeInsets(true);
    });
  }

  return {
    _registerHost: function (adapter) { hostAdapter = adapter; },
    isFeedRail: detectFeedRail,
    isXhsContainer: detectXhsContainer,
    getSafeInsets: function () { return currentInsets; },
    getRawWindowInfo: function () { return lastWindowInfo; },
    refreshSafeInsets: function () { return computeAndApplySafeInsets(true); },
    isLeaderboardReady: isLeaderboardReady,
    isRewardReady: isRewardReady,
    isNativeShareReady: isNativeShareReady,
    isCommentReady: isCommentReady,
    isCommentPostReady: isCommentReady,
    isNoteReady: isNoteReady,
    isAlbumSaveReady: isAlbumSaveReady,
    isPostNoteReady: isPostNoteReady,
    enableCloseRetention: enableCloseRetention,
    submitScore: submitScore,
    loadLeaderboard: loadLeaderboard,
    getTopChampion: getTopChampion,
    checkAuthorFollow: checkAuthorFollow,
    syncSharedPass: syncSharedPass,
    captureCanvasDataUrl: captureCanvasDataUrl,
    setSharePosterProvider: setSharePosterProvider,
    getBestPosterDataUrl: getBestPosterDataUrl,
    postCommentWithImage: postCommentWithImage,
    postChallengeNote: postChallengeNote,
    savePosterToAlbum: savePosterToAlbum,
    bindSavePosterClick: bindSavePosterClick,
    shareImagePoster: shareImagePoster,
    loadCloudState: loadCloudState,
    saveCloudState: saveCloudState,
    loadCloudMeta: loadCloudState,
    saveCloudMeta: saveCloudState,
    setCloudMergeHook: function (fn) { cloudMergeHook = (typeof fn === "function") ? fn : null; },
    flushCloudSaveNow: flushCloudSaveNow,
    triggerReward: triggerReward,
    triggerNativeShare: triggerNativeShare,
    haptic: haptic
  };
})();
