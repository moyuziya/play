/* YU MO Unified Platform Bridge v4.1 (100% Offline, Pure Chrome 61+ ES5, Zero Cross-Platform Leakage)
 * - NOTCH-CAPSULE-ZERO-HUD-01: sync + resize + orientationchange + strict version-gated getWindowInfo (>=9.49)
 *   computes --notch-top / --notch-right / --notch-bottom / --notch-left & dispatches Chrome-61-safe resize
 * - Zero external URLs, zero network APIs, zero competitor strings; host-specific adapters
 *   register cleanly via window.YumoBridge._registerHost(adapter) ONLY in their dedicated platform builds.
 */
window.YumoBridge = (function () {
  var buildVerPromise = null;
  var rankDisabled = false;
  var rankCache = {};
  var rankCooldownUntil = 0;
  var cloudDisabled = false;
  var cloudDocId = null;
  var cloudLoadSettled = false;
  var cloudLoadFailed = false;
  var cloudCooldownMs = 12000;
  var cloudBackoffUntil = 0;
  var lastCloudSaveMs = 0;
  var cloudSaveTimer = null;
  var pendingCloudPayload = null;
  var cloudBusy = false;
  var envProbeCache = null;
  var retentionAttempted = false;
  var shareBusy = false;
  var winInfoFetched = false;
  var lastWindowInfo = null;
  var hostAdapter = null;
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
    return /[?&]feed_safe=1\b/.test(search);
  }

  function detectXhsContainer() {
    var ua = getUA();
    var search = getSearch();
    var byHost = (typeof window.xhs !== "undefined") || /xhs|discover|xiaohongshu/i.test(ua);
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
    return Math.floor(buildVersion / 1000);
  }

  function resolveBuildVersion() {
    if (buildVerPromise) return buildVerPromise;
    buildVerPromise = new Promise(function (resolve) {
      var xhs = window && window.xhs;
      var syncVer = readBuildVersion(xhs && xhs.launchOptions);
      if (syncVer !== null) {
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
            resolve(readBuildVersion(opts));
          }, function () {
            resolve(null);
          });
        } else {
          resolve(readBuildVersion(p));
        }
      } catch (e) {
        resolve(null);
      }
    });
    return buildVerPromise;
  }

  function checkCapability(minClientVer, methodNames) {
    return resolveBuildVersion().then(function (bv) {
      var cv = getClientVersionNum(bv);
      if (cv === null || cv < minClientVer) return null;
      var mt = getMiniTool();
      if (!mt) return null;
      for (var i = 0; i < methodNames.length; i++) {
        if (typeof mt[methodNames[i]] !== "function") return null;
      }
      return mt;
    });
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
    var root = document && document.documentElement;
    if (root && root.style) {
      root.style.setProperty("--notch-top", topPx + "px");
      root.style.setProperty("--notch-right", rightPx + "px");
      root.style.setProperty("--notch-bottom", bottomPx + "px");
      root.style.setProperty("--notch-left", leftPx + "px");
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
    if (notifyResize && changed) {
      setTimeout(dispatchCompatResize, 16);
    }
  }

  function probeCssEnvInsets() {
    if (envProbeCache) return envProbeCache;
    var out = { top: 0, right: 0, bottom: 0, left: 0 };
    try {
      if (!document || !document.body || typeof window.getComputedStyle !== "function") return out;
      var el = document.createElement("div");
      el.style.cssText = "position:fixed;visibility:hidden;pointer-events:none;top:0;left:0;padding-top:env(safe-area-inset-top,0px);padding-right:env(safe-area-inset-right,0px);padding-bottom:env(safe-area-inset-bottom,0px);padding-left:env(safe-area-inset-left,0px);";
      document.body.appendChild(el);
      var cs = window.getComputedStyle(el);
      out.top = Math.round(parseFloat(cs.paddingTop) || 0);
      out.right = Math.round(parseFloat(cs.paddingRight) || 0);
      out.bottom = Math.round(parseFloat(cs.paddingBottom) || 0);
      out.left = Math.round(parseFloat(cs.paddingLeft) || 0);
      document.body.removeChild(el);
      envProbeCache = out;
    } catch (e) {}
    return out;
  }

  function computeAndApplySafeInsets(notifyResize) {
    var w = (window && window.innerWidth) ? window.innerWidth : 390;
    var h = (window && window.innerHeight) ? window.innerHeight : 844;
    var isFeed = detectFeedRail();
    var isXhs = detectXhsContainer();
    var isMobileLandscape = (w > h && h <= 520);
    var isDesktop = (w > 520 && h > 520);
    var envIn = probeCssEnvInsets();

    if (isFeed && !isMobileLandscape) {
      applyInsetsToDom(0, 0, 0, 0, isXhs, false, true, !!notifyResize);
      return currentInsets;
    }

    if (isDesktop) {
      applyInsetsToDom(0, 0, 0, 0, false, false, false, !!notifyResize);
      return currentInsets;
    }

    var topPx = 0;
    var rightPx = 0;
    var bottomPx = 0;
    var leftPx = 0;

    if (isMobileLandscape) {
      leftPx = Math.max(54, envIn.left + 6);
      rightPx = Math.max(isXhs ? 68 : 54, envIn.right + 6);
      topPx = Math.max(isXhs ? 28 : 10, envIn.top + 4);
      bottomPx = Math.max(21, envIn.bottom);
      if (lastWindowInfo) {
        var lsa = lastWindowInfo.safeArea || {};
        var winW = Number(lastWindowInfo.windowWidth || lastWindowInfo.screenWidth || w);
        var winH = Number(lastWindowInfo.windowHeight || lastWindowInfo.screenHeight || h);
        leftPx = Math.max(leftPx, clampNum(Number(lsa.left || 0) + 6, 0, 96));
        if (lsa.right) {
          rightPx = Math.max(rightPx, clampNum((winW - Number(lsa.right)) + 6, 0, 118));
        }
        if (lsa.top) {
          topPx = Math.max(topPx, clampNum(Number(lsa.top) + 4, 0, 64));
        }
        var lCap = lastWindowInfo.menuButtons && lastWindowInfo.menuButtons.capsule;
        if (lCap && Number(lCap.width || 0) > 0 && Number(lCap.height || 0) > 0) {
          var lCapBottom = Number(lCap.bottom || 0);
          var lCapLeft = Number(lCap.left || 0);
          if (lCapBottom > 0 && lCapBottom <= 72) {
            topPx = Math.max(topPx, clampNum(lCapBottom + 4, 0, 76));
          } else if (lCapLeft > 0 && winW > lCapLeft) {
            rightPx = Math.max(rightPx, clampNum((winW - lCapLeft) + 8, 0, 140));
          }
        }
        if (lsa.bottom && winH > Number(lsa.bottom)) {
          bottomPx = Math.max(bottomPx, clampNum(winH - Number(lsa.bottom), 0, 34));
        }
      }
      applyInsetsToDom(topPx, rightPx, bottomPx, leftPx, isXhs, true, false, !!notifyResize);
      return currentInsets;
    }

    if (isXhs) {
      topPx = Math.max((h <= 660) ? 68 : 84, envIn.top + 6);
      bottomPx = Math.max((h <= 660) ? 10 : 22, envIn.bottom);
    } else {
      topPx = Math.max((h <= 660) ? 30 : 54, envIn.top + 4);
      bottomPx = Math.max((h <= 660) ? 8 : 22, envIn.bottom);
    }

    if (lastWindowInfo) {
      var sa = lastWindowInfo.safeArea || {};
      var sbH = Number(lastWindowInfo.statusBarHeight || 0);
      var saTop = Number(sa.top || 0);
      var cap = lastWindowInfo.menuButtons && lastWindowInfo.menuButtons.capsule;
      var capBottom = cap ? Number(cap.bottom || 0) : 0;
      var winH2 = Number(lastWindowInfo.windowHeight || lastWindowInfo.screenHeight || h);
      var realTop = Math.max(saTop + 6, sbH + 6, capBottom > 0 ? (capBottom + 6) : 0);
      if (realTop > 0) {
        var minFloor = isXhs ? (h <= 660 ? 64 : 84) : (h <= 660 ? 28 : 54);
        topPx = clampNum(Math.max(minFloor, realTop), minFloor, 120);
      }
      if (sa.bottom && winH2 > Number(sa.bottom)) {
        bottomPx = Math.max(bottomPx, clampNum(winH2 - Number(sa.bottom), 0, 38));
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
    if (rankDisabled || Date.now() < rankCooldownUntil) return Promise.resolve({ ok: false, hidden: rankDisabled, throttled: Date.now() < rankCooldownUntil });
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
              if (code === 2009) rankCooldownUntil = Date.now() + 30000;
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
      var items = (listRes && Array.isArray(listRes.data)) ? listRes.data : [];
      return { ok: true, source: "xhs", list: items, mine: myRes };
    }, function (err) {
      var code = err && err.errCode;
      if (code === 1005 || code === 10003) {
        rankDisabled = true;
        return { ok: false, hidden: true, errCode: code };
      }
      if (code === 2009) {
        rankCooldownUntil = Date.now() + 30000;
        return { ok: false, throttled: true, errCode: code };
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
    if (now < rankCooldownUntil) {
      return Promise.resolve({ ok: false, throttled: true });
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
          nickname: top.nickname || top.name || top.uname || (isEnglishPage() ? "Player #1" : "玩家#1"),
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

  /* ==================== XHS 9.51+ CLOUD SAVE (FULL-PAGE READ, 2009 BACKOFF, 2004/UNKNOWN RECONCILE) ==================== */
  function bumpCloudBackoff() {
    cloudCooldownMs = Math.min(120000, Math.round(cloudCooldownMs * 2.5));
    cloudBackoffUntil = Date.now() + cloudCooldownMs;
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

  function queryAllCloudMeta(mt, col, key) {
    return new Promise(function (resolve) {
      var cursor = null;
      var pages = 0;
      var bestRow = null;
      var bestTs = -1;
      function nextPage() {
        if (pages >= 20) { resolve({ ok: false, reason: "page_limit" }); return; }
        pages++;
        try {
          var q = cursor ? { collection: col, cursor: cursor } : { collection: col };
          var p = mt.queryCloudStorage(q);
          if (!p || typeof p.then !== "function") { resolve({ ok: false }); return; }
          p.then(function (res) {
            var items = (res && Array.isArray(res.items)) ? res.items : [];
            for (var i = 0; i < items.length; i++) {
              var row = items[i];
              if (row && row.content && row.content.docKey === key && row.content.payload) {
                var ts = Number(row.content.updatedAt || 0);
                if (!bestRow || ts >= bestTs) { bestRow = row; bestTs = ts; }
              }
            }
            if (res && res.nextCursor) {
              cursor = res.nextCursor;
              nextPage();
            } else {
              cloudCooldownMs = 12000;
              if (bestRow) {
                cloudDocId = bestRow.id || cloudDocId;
                resolve({ ok: true, id: cloudDocId, data: bestRow.content.payload });
              } else {
                resolve({ ok: true, data: null });
              }
            }
          }, function (err) {
            var code = err && err.errCode;
            if (code === 1006 || code === 10003) cloudDisabled = true;
            if (code === 2009) bumpCloudBackoff();
            resolve({ ok: false, errCode: code });
          });
        } catch (e) {
          resolve({ ok: false });
        }
      }
      nextPage();
    });
  }

  function loadCloudMeta(collection, docKey) {
    if (cloudDisabled) { cloudLoadSettled = true; return Promise.resolve({ ok: false, disabled: true }); }
    if (Date.now() < cloudBackoffUntil) return Promise.resolve({ ok: false, throttled: true });
    var col = collection || "bladefall_save";
    var key = docKey || "meta_v3";
    return checkCapability(9510, ["queryCloudStorage"]).then(function (mt) {
      if (!mt) { cloudLoadSettled = true; return { ok: false, unsupported: true }; }
      return queryAllCloudMeta(mt, col, key).then(function (res) {
        cloudLoadSettled = true;
        cloudLoadFailed = !(res && res.ok);
        if (pendingCloudPayload && !cloudLoadFailed && !cloudDisabled) {
          scheduleCloudFlush();
        }
        return res;
      });
    });
  }

  function flushCloudMeta(collection, docKey, payload) {
    if (cloudDisabled || cloudBusy || Date.now() < cloudBackoffUntil) {
      return Promise.resolve({ ok: false, skipped: true });
    }
    var col = collection || "bladefall_save";
    var key = docKey || "meta_v3";
    return checkCapability(9510, ["addCloudStorage", "updateCloudStorage", "queryCloudStorage"]).then(function (mt) {
      if (!mt) return { ok: false, unsupported: true };
      var content = { docKey: key, updatedAt: Date.now(), payload: payload };
      try {
        if (utf8ByteLen(JSON.stringify(content)) > 60000) return { ok: false, reason: "payload_too_large" };
      } catch (e) { return { ok: false }; }
      cloudBusy = true;
      function doWrite() {
        lastCloudSaveMs = Date.now();
        return new Promise(function (resolve) {
          try {
            var p = cloudDocId
              ? mt.updateCloudStorage({ collection: col, items: [{ id: cloudDocId, content: content }] })
              : mt.addCloudStorage({ collection: col, items: [{ content: content }] });
            if (!p || typeof p.then !== "function") { resolve({ ok: false }); return; }
            p.then(function (res) {
              var list = (res && Array.isArray(res.data)) ? res.data : [];
              var first = list[0] || {};
              if (first.status === "SUCCESS") {
                if (!cloudDocId && first.id) cloudDocId = first.id;
                cloudCooldownMs = 12000;
                resolve({ ok: true, id: cloudDocId });
              } else if (first.status === "UNKNOWN") {
                queryAllCloudMeta(mt, col, key).then(function () { resolve({ ok: false, unknown: true }); });
              } else {
                resolve({ ok: false, status: first.status });
              }
            }, function (err) {
              var code = err && err.errCode;
              if (code === 1006 || code === 10003) { cloudDisabled = true; resolve({ ok: false, errCode: code }); return; }
              if (code === 2009) { bumpCloudBackoff(); resolve({ ok: false, errCode: code }); return; }
              if (code === 2004) {
                queryAllCloudMeta(mt, col, key).then(function () { resolve({ ok: false, errCode: code }); });
                return;
              }
              resolve({ ok: false, errCode: code });
            });
          } catch (e) {
            resolve({ ok: false });
          }
        });
      }
      var pre = (cloudLoadFailed && !cloudDocId) ? queryAllCloudMeta(mt, col, key).then(function (qr) {
        if (qr && qr.ok) cloudLoadFailed = false;
        return qr;
      }) : Promise.resolve({ ok: true });
      return pre.then(function (qr) {
        if (!qr || !qr.ok || cloudDisabled) { cloudBusy = false; return { ok: false, skipped: true }; }
        return doWrite().then(function (wr) {
          cloudBusy = false;
          if (pendingCloudPayload && !cloudDisabled) scheduleCloudFlush();
          return wr;
        });
      });
    });
  }

  function scheduleCloudFlush() {
    if (cloudDisabled || !pendingCloudPayload) return;
    var now = Date.now();
    var waitUntil = Math.max(lastCloudSaveMs + cloudCooldownMs, cloudBackoffUntil);
    var delay = Math.max(0, waitUntil - now);
    if (delay <= 50 && !cloudSaveTimer && cloudLoadSettled && !cloudBusy) {
      var cur = pendingCloudPayload;
      pendingCloudPayload = null;
      flushCloudMeta(cur.col, cur.key, cur.payload);
      return;
    }
    if (!cloudSaveTimer) {
      cloudSaveTimer = setTimeout(function () {
        cloudSaveTimer = null;
        if (!pendingCloudPayload || !cloudLoadSettled || cloudBusy) return;
        var next = pendingCloudPayload;
        pendingCloudPayload = null;
        flushCloudMeta(next.col, next.key, next.payload);
      }, Math.max(1500, delay));
    }
  }

  function saveCloudMeta(collection, docKey, payload) {
    if (cloudDisabled) return;
    pendingCloudPayload = { col: collection || "bladefall_save", key: docKey || "meta_v3", payload: payload };
    if (!cloudLoadSettled) return;
    scheduleCloudFlush();
  }

  function flushCloudSaveNow() {
    if (cloudDisabled || !cloudLoadSettled || cloudBusy || !pendingCloudPayload) return;
    if (Date.now() < cloudBackoffUntil) return;
    if (cloudSaveTimer) { clearTimeout(cloudSaveTimer); cloudSaveTimer = null; }
    var cur = pendingCloudPayload;
    pendingCloudPayload = null;
    flushCloudMeta(cur.col, cur.key, cur.payload);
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
  computeAndApplySafeInsets(false);
  if (typeof window !== "undefined" && window.addEventListener) {
    window.addEventListener("resize", function () { computeAndApplySafeInsets(false); });
    window.addEventListener("orientationchange", function () {
      envProbeCache = null;
      setTimeout(function () { computeAndApplySafeInsets(true); }, 60);
    });
    if (document && document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", function () {
        computeAndApplySafeInsets(false);
        queryNativeWindowInfo();
      });
    } else {
      queryNativeWindowInfo();
    }
  }

  return {
    _registerHost: function (adapter) { hostAdapter = adapter; },
    isFeedRail: detectFeedRail,
    isXhsContainer: detectXhsContainer,
    getSafeInsets: function () { return currentInsets; },
    refreshSafeInsets: function () { return computeAndApplySafeInsets(true); },
    isLeaderboardReady: isLeaderboardReady,
    isRewardReady: isRewardReady,
    isNativeShareReady: isNativeShareReady,
    enableCloseRetention: enableCloseRetention,
    submitScore: submitScore,
    loadLeaderboard: loadLeaderboard,
    getTopChampion: getTopChampion,
    checkAuthorFollow: checkAuthorFollow,
    syncSharedPass: syncSharedPass,
    loadCloudMeta: loadCloudMeta,
    saveCloudMeta: saveCloudMeta,
    flushCloudSaveNow: flushCloudSaveNow,
    captureCanvasDataUrl: captureCanvasDataUrl,
    triggerReward: triggerReward,
    triggerNativeShare: triggerNativeShare,
    haptic: haptic
  };
})();
