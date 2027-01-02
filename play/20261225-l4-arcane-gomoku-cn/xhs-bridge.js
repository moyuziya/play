/* YU MO Unified Platform Bridge v4.3 (100% Offline, Pure Chrome 61+ ES5, Zero Cross-Platform Leakage)
 * - NOTCH-CAPSULE-ZERO-HUD-01: sync + resize + orientationchange + strict version-gated getWindowInfo (>=9.49)
 * - PLAYABLE-PLATFORM-GROWTH-01: version-gated XHS post_comment (interactionOpenApi >=9.49), postNote,
 *   share({type:"image"}), gesture-safe saveMediaToPhotosAlbum (>=9.53, zero legacy album API /
 *   zero programmatic downloads), cloudStorage (>=9.51 with trailing-merge flush, 2009 backoff, 2004/UNKNOWN reconcile),
 *   leaderboard (>=9.51), closeRetention & rewardAuthor (>=9.53.3), plus custom peak-moment poster provider hook.
 * - Zero external URLs, zero network APIs, zero competitor/cross-platform brand strings (even in UA checks or comments!).
 */
window.YumoBridge = (function () {
  var buildVerPromise = null;
  var rankDisabled = false;
  var cloudDisabled = false;
  var cloudLastWriteTs = 0;
  var cloudBackoffMs = 3000;
  var cloudTrailingTimer = null;
  var cloudPendingArgs = null;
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

  function computeAndApplySafeInsets(notifyResize) {
    var w = (window && window.innerWidth) ? window.innerWidth : 390;
    var h = (window && window.innerHeight) ? window.innerHeight : 844;
    var isFeed = detectFeedRail();
    var isXhs = detectXhsContainer();
    var isMobileLandscape = (w > h && h <= 520);
    var isDesktop = (w > 520 && h > 520);

    if (isFeed) {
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
      leftPx = 54;
      rightPx = isXhs ? 68 : 54;
      topPx = isXhs ? 24 : 8;
      bottomPx = 12;
      if (lastWindowInfo && lastWindowInfo.safeArea) {
        var lsa = lastWindowInfo.safeArea;
        var winW = Number(lastWindowInfo.windowWidth || lastWindowInfo.screenWidth || w);
        var winH = Number(lastWindowInfo.windowHeight || lastWindowInfo.screenHeight || h);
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

    if (isXhs) {
      topPx = (h <= 660) ? 68 : 84;
      bottomPx = (h <= 660) ? 8 : 16;
    } else {
      topPx = (h <= 660) ? 28 : 50;
      bottomPx = (h <= 660) ? 6 : 14;
    }

    if (lastWindowInfo) {
      var sa = lastWindowInfo.safeArea || {};
      var sbH = Number(lastWindowInfo.statusBarHeight || 0);
      var saTop = Number(sa.top || 0);
      var cap = lastWindowInfo.menuButtons && lastWindowInfo.menuButtons.capsule;
      var capBottom = cap ? Number(cap.bottom || 0) : 0;
      var winH2 = Number(lastWindowInfo.windowHeight || lastWindowInfo.screenHeight || h);
      var realTop = Math.max(saTop + 4, sbH + 4, capBottom > 0 ? (capBottom + 4) : 0);
      if (realTop > 0) {
        var minFloor = isXhs ? (h <= 660 ? 64 : 80) : (h <= 660 ? 26 : 48);
        topPx = clampNum(Math.max(minFloor, realTop - 6), minFloor, 114);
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
      var items = (listRes && Array.isArray(listRes.data)) ? listRes.data : [];
      return { ok: true, source: "xhs", list: items, mine: myRes };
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

  function postCommentWithImage(imageDataUrl, snapshotInfo) {
    if (hostAdapter && typeof hostAdapter.postCommentWithImage === "function") {
      return hostAdapter.postCommentWithImage(imageDataUrl, snapshotInfo);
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
            snapStr = (typeof snapshotInfo === "string") ? snapshotInfo : JSON.stringify(snapshotInfo);
            if (snapStr.length > 1800) snapStr = snapStr.slice(0, 1800);
          } catch (e) { snapStr = ""; }
        }
        var payload = {
          action: "post_comment",
          imagePath: filePath,
          image_path: filePath,
          mediaInfo: { image_resources: [{ url: filePath }] }
        };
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

  function savePosterToAlbum(imageDataUrl) {
    var dataUrl = getBestPosterDataUrl(imageDataUrl);
    if (!dataUrl) return Promise.resolve({ ok: false, reason: "no_poster" });
    var mt = getMiniTool();
    if (mt && typeof mt.writeTempFile === "function" && typeof mt.saveMediaToPhotosAlbum === "function") {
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
    // Never use programmatic a.download/click (blocked by XHS PROGRAMMATIC_DOWNLOAD rule);
    // return dataUrl cleanly so the UI can show a long-press save poster preview!
    return Promise.resolve({ ok: false, unsupported: true, dataUrl: dataUrl });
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
      return hostAdapter.shareImagePoster(getBestPosterDataUrl(imageDataUrl));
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

  function loadCloudState(collection, recordKey) {
    if (hostAdapter && typeof hostAdapter.loadCloudState === "function") {
      return hostAdapter.loadCloudState(collection, recordKey);
    }
    if (cloudDisabled) return Promise.resolve({ ok: false, hidden: true });
    return checkCapability(9510, ["queryCloudStorage"]).then(function (mt) {
      if (!mt) return { ok: false, unsupported: true };
      var col = String(collection || "progress").slice(0, 32);
      var key = String(recordKey || "main");
      function scanPage(cursor) {
        var req = cursor ? { collection: col, cursor: cursor } : { collection: col };
        return mt.queryCloudStorage(req).then(function (page) {
          var items = (page && Array.isArray(page.items)) ? page.items : [];
          for (var i = 0; i < items.length; i++) {
            var row = items[i];
            if (row && row.content && row.content._k === key) {
              return { ok: true, source: "xhs_cloud", id: row.id, data: row.content.v || null };
            }
          }
          if (page && page.nextCursor) return scanPage(page.nextCursor);
          return { ok: true, source: "xhs_cloud", id: null, data: null };
        }, function (err) {
          var code = err && err.errCode;
          if (code === 1006 || code === 10003) cloudDisabled = true;
          return { ok: false, errCode: code, hidden: cloudDisabled };
        });
      }
      return scanPage(null);
    });
  }

  function flushCloudWrite(collection, recordKey, stateObj) {
    cloudLastWriteTs = Date.now();
    return checkCapability(9510, ["queryCloudStorage", "addCloudStorage", "updateCloudStorage"]).then(function (mt) {
      if (!mt) return { ok: false, unsupported: true };
      var col = String(collection || "progress").slice(0, 32);
      var key = String(recordKey || "main");
      var wrapped = { _k: key, ts: Date.now(), v: stateObj };
      try {
        if (JSON.stringify(wrapped).length > 60000) return { ok: false, reason: "payload_too_large" };
      } catch (e) { return { ok: false, reason: "serialize_error" }; }
      return loadCloudState(col, key).then(function (existing) {
        if (!existing || !existing.ok) return existing || { ok: false };
        var op = existing.id
          ? mt.updateCloudStorage({ collection: col, items: [{ id: existing.id, content: wrapped }] })
          : mt.addCloudStorage({ collection: col, items: [{ content: wrapped }] });
        return op.then(function (res) {
          cloudBackoffMs = 3000;
          var item = res && res.data && res.data[0];
          if (item && item.status === "UNKNOWN") {
            return loadCloudState(col, key).then(function (verify) {
              return { ok: !!(verify && verify.ok && verify.id), source: "xhs_cloud", id: verify && verify.id, status: "RECONCILED" };
            });
          }
          return { ok: !!(item && item.status === "SUCCESS"), source: "xhs_cloud", id: (item && item.id) || existing.id, status: item && item.status };
        }, function (err) {
          var code = err && err.errCode;
          if (code === 1006 || code === 10003) cloudDisabled = true;
          if (code === 2009) cloudBackoffMs = Math.min(60000, cloudBackoffMs * 2);
          if (code === 2004) {
            return loadCloudState(col, key).then(function (verify) {
              return { ok: !!(verify && verify.ok && verify.id), source: "xhs_cloud", id: verify && verify.id, status: "RECONCILED_2004" };
            });
          }
          return { ok: false, errCode: code, hidden: cloudDisabled };
        });
      });
    });
  }

  function saveCloudState(collection, recordKey, stateObj) {
    if (hostAdapter && typeof hostAdapter.saveCloudState === "function") {
      return hostAdapter.saveCloudState(collection, recordKey, stateObj);
    }
    if (cloudDisabled) return Promise.resolve({ ok: false, hidden: true });
    var now = Date.now();
    var elapsed = now - cloudLastWriteTs;
    if (elapsed < cloudBackoffMs) {
      cloudPendingArgs = { collection: collection, recordKey: recordKey, stateObj: stateObj };
      if (!cloudTrailingTimer) {
        cloudTrailingTimer = setTimeout(function () {
          cloudTrailingTimer = null;
          var next = cloudPendingArgs;
          cloudPendingArgs = null;
          if (next) flushCloudWrite(next.collection, next.recordKey, next.stateObj);
        }, Math.max(250, cloudBackoffMs - elapsed));
      }
      return Promise.resolve({ ok: true, queued: true });
    }
    return flushCloudWrite(collection, recordKey, stateObj);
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
    triggerReward: triggerReward,
    triggerNativeShare: triggerNativeShare,
    haptic: haptic
  };
})();
