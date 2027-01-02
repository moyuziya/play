/* YU MO Web Hub Lightweight Bridge v1.0 (Web Share API + Clipboard Fallback + 0px Fake Notch)
 * Injected ONLY into hub/play/<slug>-{cn,en}/ copies (replaces xhs-bridge.js).
 */
window.YumoBridge = (function () {
  var posterProvider = null;
  var hostAdapter = null;
  var currentInsets = { top: 0, right: 0, bottom: 0, left: 0, isXhs: false, isBili: false, isLandscape: false, isFeedRail: false };

  function isEnglish() {
    var lang = (document && document.documentElement && document.documentElement.lang) ? document.documentElement.lang : "";
    if (/^en/i.test(lang)) return true;
    var path = (window.location && window.location.pathname) ? window.location.pathname : "";
    return path.indexOf("-en/") !== -1;
  }

  function applyZeroFakeNotch() {
    var w = (window && window.innerWidth) ? window.innerWidth : 390;
    var h = (window && window.innerHeight) ? window.innerHeight : 844;
    var isLandscape = (w > h && h <= 520);
    currentInsets = { top: 0, right: 0, bottom: 0, left: 0, isXhs: false, isBili: false, isLandscape: isLandscape, isFeedRail: false };
    var targets = [document && document.documentElement, document && document.body];
    for (var i = 0; i < targets.length; i++) {
      var node = targets[i];
      if (node && node.style) {
        node.style.setProperty("--notch-top", "0px");
        node.style.setProperty("--notch-right", "0px");
        node.style.setProperty("--notch-bottom", "0px");
        node.style.setProperty("--notch-left", "0px");
      }
    }
    if (document && document.body && document.body.classList) {
      document.body.classList.remove("xhs-safe-top");
      if (isLandscape) document.body.classList.add("mobile-landscape-safe");
      else document.body.classList.remove("mobile-landscape-safe");
    }
    return currentInsets;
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
        return best.toDataURL("image/jpeg", 0.84);
      }
    } catch (e) {}
    return "";
  }

  function getBestPosterDataUrl(overrideDataUrl) {
    if (typeof overrideDataUrl === "string" && overrideDataUrl.indexOf("data:image/") === 0) return overrideDataUrl;
    if (posterProvider) {
      try {
        var custom = posterProvider();
        if (typeof custom === "string" && custom.indexOf("data:image/") === 0) return custom;
      } catch (e) {}
    }
    return captureCanvasDataUrl();
  }

  function fallbackCopyText(text) {
    return new Promise(function (resolve) {
      if (!text) { resolve({ ok: false }); return; }
      if (navigator && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        navigator.clipboard.writeText(text).then(function () {
          resolve({ ok: true, method: "clipboard" });
        }, function () {
          resolve(execCopy(text));
        });
        return;
      }
      resolve(execCopy(text));
    });
  }

  function execCopy(text) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "readonly");
      ta.style.position = "fixed";
      ta.style.top = "-9999px";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand && document.execCommand("copy");
      document.body.removeChild(ta);
      return { ok: !!ok, method: "execCommand" };
    } catch (e) {
      return { ok: false, unsupported: true };
    }
  }

  function dataUrlToBlob(dataUrl) {
    try {
      var parts = dataUrl.split(",");
      if (parts.length < 2) return null;
      var mimeMatch = parts[0].match(/:(.*?);/);
      var mime = (mimeMatch && mimeMatch[1]) ? mimeMatch[1] : "image/jpeg";
      var bin = window.atob(parts[1]);
      var arr = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
      return new Blob([arr], { type: mime });
    } catch (e) {
      return null;
    }
  }

  function savePosterToAlbum(overrideDataUrl) {
    var img = getBestPosterDataUrl(overrideDataUrl);
    if (!img) return Promise.resolve({ ok: false, reason: "no_poster" });
    try {
      var a = document.createElement("a");
      a.href = img;
      a.download = (document.title || "scorecard").replace(/[^a-zA-Z0-9\u4e00-\u9fa5_-]+/g, "_") + ".jpg";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      return Promise.resolve({ ok: true, source: "web", method: "download", dataUrl: img });
    } catch (e) {
      return Promise.resolve({ ok: false, unsupported: true, dataUrl: img });
    }
  }

  function shareImagePoster(overrideDataUrl, opts) {
    var img = getBestPosterDataUrl(overrideDataUrl);
    var shareTitle = (opts && opts.title) || document.title || "";
    var shareUrl = (window.location && window.location.href) ? window.location.href : "";
    var shareText = (opts && opts.text) || (isEnglish() ? ("Play " + shareTitle + ": " + shareUrl) : ("\u6765\u73a9\u300a" + shareTitle + "\u300b\uff1a" + shareUrl));
    if (navigator && typeof navigator.share === "function") {
      try {
        var payload = { title: shareTitle, text: shareText, url: shareUrl };
        if (img && typeof File === "function" && typeof navigator.canShare === "function") {
          var blob = dataUrlToBlob(img);
          if (blob) {
            var file = new File([blob], "scorecard.jpg", { type: blob.type || "image/jpeg" });
            if (navigator.canShare({ files: [file] })) {
              payload = { title: shareTitle, text: shareText, files: [file] };
            }
          }
        }
        return navigator.share(payload).then(function () {
          return { ok: true, source: "web", method: "webshare", dataUrl: img };
        }, function () {
          return fallbackCopyText(shareText).then(function (cp) {
            return cp.ok ? { ok: true, source: "web", method: "clipboard", copied: true, dataUrl: img } : { ok: false, cancelled: true, dataUrl: img };
          });
        });
      } catch (e) {}
    }
    return fallbackCopyText(shareText).then(function (cp) {
      return cp.ok ? { ok: true, source: "web", method: "clipboard", copied: true, dataUrl: img } : { ok: false, unsupported: true, dataUrl: img };
    });
  }

  function triggerNativeShare() {
    return shareImagePoster("");
  }

  function haptic(type) {
    var mode = type || "light";
    var ms = mode === "heavy" ? 24 : (mode === "medium" ? 15 : 10);
    try {
      if (navigator && typeof navigator.vibrate === "function" && (!navigator.userActivation || navigator.userActivation.hasBeenActive)) {
        navigator.vibrate(ms);
      }
    } catch (e) {}
  }

  applyZeroFakeNotch();
  if (typeof window !== "undefined" && window.addEventListener) {
    window.addEventListener("resize", applyZeroFakeNotch);
    window.addEventListener("orientationchange", function () { setTimeout(applyZeroFakeNotch, 60); });
    if (document && document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", applyZeroFakeNotch);
    }
  }

  return {
    _registerHost: function (adapter) { hostAdapter = adapter || null; },
    isFeedRail: function () { return false; },
    isXhsContainer: function () { return false; },
    isBiliContainer: function () { return false; },
    isEmbeddedContainer: function () { return false; },
    getSafeInsets: function () { return currentInsets; },
    getRawWindowInfo: function () { return null; },
    refreshSafeInsets: applyZeroFakeNotch,
    isLeaderboardReady: function () { return (hostAdapter && hostAdapter.isLeaderboardReady) ? hostAdapter.isLeaderboardReady() : Promise.resolve(false); },
    isRewardReady: function () { return (hostAdapter && hostAdapter.isRewardReady) ? hostAdapter.isRewardReady() : Promise.resolve(false); },
    isNativeShareReady: function () { return Promise.resolve(!!(navigator && (typeof navigator.share === "function" || (navigator.clipboard && typeof navigator.clipboard.writeText === "function")))); },
    isCommentReady: function () { return Promise.resolve(false); },
    isPostNoteReady: function () { return Promise.resolve(false); },
    enableCloseRetention: function () {},
    setCloseRetentionEnabled: function () {},
    submitScore: function (b, s, n) { return (hostAdapter && hostAdapter.submitScore) ? hostAdapter.submitScore(b, s, n) : Promise.resolve({ ok: false, unsupported: true }); },
    loadLeaderboard: function (b, p) { return (hostAdapter && hostAdapter.loadLeaderboard) ? hostAdapter.loadLeaderboard(b, p) : Promise.resolve({ ok: false, unsupported: true }); },
    getTopChampion: function (b, o) { return (hostAdapter && hostAdapter.getTopChampion) ? hostAdapter.getTopChampion(b, o) : Promise.resolve({ ok: false, unsupported: true }); },
    checkAuthorFollow: function () { return Promise.resolve({ ok: false, supported: false, followed: false, hasBonus: false }); },
    syncSharedPass: function () { return Promise.resolve({ ok: false, unsupported: true }); },
    captureCanvasDataUrl: captureCanvasDataUrl,
    setSharePosterProvider: function (fn) { posterProvider = (typeof fn === "function") ? fn : null; },
    getBestPosterDataUrl: getBestPosterDataUrl,
    savePosterToAlbum: savePosterToAlbum,
    bindSavePosterClick: function (buttonEl, getPosterFn, onDone) {
      if (!buttonEl || typeof buttonEl.addEventListener !== "function") return;
      buttonEl.addEventListener("click", function () {
        var img = (typeof getPosterFn === "function") ? getPosterFn() : getBestPosterDataUrl();
        savePosterToAlbum(img).then(function (res) { if (typeof onDone === "function") onDone(res); });
      });
    },
    shareImagePoster: shareImagePoster,
    loadCloudState: function () { return Promise.resolve({ ok: false, unsupported: true }); },
    saveCloudState: function () { return Promise.resolve({ ok: false, unsupported: true }); },
    postCommentWithImage: function () { return Promise.resolve({ ok: false, unsupported: true }); },
    postChallengeNote: function () { return Promise.resolve({ ok: false, unsupported: true }); },
    triggerReward: function () { return Promise.resolve({ ok: false, unsupported: true }); },
    triggerNativeShare: triggerNativeShare,
    haptic: haptic
  };
})();
