/* Midnight Hotpot: Chopstick Clash - Main Game Controller, Input, Bridges & Online Arena
 * Pure ES5 / Chrome 61+ / iOS Safari 12+ compatible (var, function only; zero optional chaining/nullish coalescing).
 * Zero network APIs, zero external URLs, zero text-entry fields, zero hardcoded Chinese strings.
 */
(function (root) {
  'use strict';

  var GAME_ID = '20270102-midnight-hotpot';
  var GAME_VERSION = '2.2.0';
  var SYNC_INTERVAL_MS = 55; // ~18Hz authoritative host state sync
  var ASSET_BASE = './assets/sprites/';
  var BROTH_BASE = './assets/';

  var LOC = root.HOTPOT_LOCALE || { lang: 'en', meta: {}, ui: {} };
  var UI = LOC.ui || {};
  var HUD_UI = UI.hud || {};
  var SIM = root.HotpotSim;
  var AUDIO = root.HotpotAudio;
  var BRIDGE = root.YumoBridge;
  var ARENA = root.YumoOnlineArena;
  var POSTER = root.HotpotPoster;

  function getBridge() {
    if (root.YumoBridge) { BRIDGE = root.YumoBridge; }
    return BRIDGE;
  }

  function getArena() {
    if (root.YumoOnlineArena) { ARENA = root.YumoOnlineArena; }
    return ARENA;
  }

  var saveData = SIM && SIM.Save ? SIM.Save.load() : {};
  var renderer = null;
  var engine = null;
  var rafId = null;
  var lastFrameMs = 0;
  var uiRefreshTimer = 0;
  var hudSyncCounter = 0;
  var isPageHidden = false;
  var hasFollowerPerk = false;
  var isRewardSupported = false;
  var isLeaderboardSupported = false;
  var isLbTabHiddenByApi = false;
  var isCommentSupported = false;
  var isPostNoteSupported = false;
  var currentChampion = null;
  var leaderboardRows = null;
  var leaderboardMyRank = null;
  var leaderboardLoading = false;
  var leaderboardRetrying = false;
  var leaderboardBoard = 1;
  var leaderboardPeriod = 'week';
  var cloudHydrationSettled = false;
  var pendingCloudSync = false;
  var cloudHydrationTimer = null;
  var lastNativeSafeInfo = null;
  var safeEnvProbeEl = null;

  var selectedMode = 'story'; // 'story' | 'brawl' | 'daily' | 'endless' | 'local_2p' | 'online_1v1' | 'sandbox'
  var selectedRivalId = 1;
  var selectedNight = saveData.storyNight || 1;
  var activeDrawer = '';
  var activeDrawerTab = '';
  var lastMatchResult = null;
  var lastPosterDataUrl = '';
  var currentSafeInsets = { top: 54, right: 0, bottom: 10, left: 0, edgePillInset: 0, local2pTopInset: 0 };
  var storyBannerTimer = 0;
  var climaxShownThisMatch = false;
  var lastPotFullToastMs = 0;
  var pendingConfirmAction = null;
  var queuedToasts = [];
  var lastOrderSig = '';
  var lastOrderIds = {};
  var activeHoverCell = -1;
  var lastStreakCheckResult = null;
  var sandboxSubTab = 'broth';

  // Online 1v1 state
  var online = {
    active: false,
    isHost: true,
    roomCode: '',
    waiting: false,
    rematchPending: false,
    syncTimerMs: 0,
    remoteNick: '',
    statusText: ''
  };

  // Input tracking (touch & pointer deadlock guard)
  var activePointers = {};
  var pointerToSide = {};
  var dragIngState = null; // { pointerId, ingredientId, spriteKey, ghostEl, startX, startY, moved }
  var lastPointerDownMs = 0;
  var lastTouchActionMs = 0;
  var heldKeys = {};
  var kbHoldingCell = false;
  var kbCursor = { x: 0, y: 0, active: false };
  var lastTraySig = '';
  var tutState = { step: 0, done: false, startedMs: 0 };

  // Cached DOM references
  var dom = {};

  function $(id) {
    return document.getElementById(id);
  }

  function closestEl(target, sel) {
    var el = target;
    if (!el) { return null; }
    if (el.nodeType === 3) { el = el.parentNode; }
    if (el && typeof el.closest === 'function') {
      return el.closest(sel);
    }
    while (el && el.nodeType === 1) {
      var matcher = el.matches || el.webkitMatchesSelector || el.msMatchesSelector;
      if (matcher && matcher.call(el, sel)) { return el; }
      el = el.parentNode;
    }
    return null;
  }

  function isCn() {
    return !!(LOC && LOC.lang === 'cn');
  }

  function t(path, fallback) {
    var parts = path.split('.');
    var cur = UI;
    var i;
    for (i = 0; i < parts.length; i += 1) {
      if (cur && typeof cur === 'object' && parts[i] in cur) {
        cur = cur[parts[i]];
      } else {
        return fallback || '';
      }
    }
    return (typeof cur === 'string') ? cur : (fallback || '');
  }

  function fmt(str, vars) {
    var out = String(str || '');
    var k;
    if (!vars) { return out; }
    for (k in vars) {
      if (Object.prototype.hasOwnProperty.call(vars, k)) {
        out = out.replace(new RegExp('\\{' + k + '\\}', 'g'), String(vars[k]));
      }
    }
    return out;
  }

  function findIn(list, id) {
    var i;
    if (!list) { return null; }
    for (i = 0; i < list.length; i += 1) {
      if (list[i] && list[i].id === id) { return list[i]; }
    }
    return null;
  }

  function arrHas(arr, val) {
    var i;
    if (!arr) { return false; }
    for (i = 0; i < arr.length; i += 1) {
      if (arr[i] === val) { return true; }
    }
    return false;
  }

  function getSpritePath(spriteKey) {
    return ASSET_BASE + (spriteKey || 'tripe_raw') + '.png';
  }

  function getBrothPath(textureKey) {
    return BROTH_BASE + (textureKey || 'broth_sichuan_red') + '.jpg';
  }

  function isAnyFullModalOpen() {
    var list = [dom.drawerModal, dom.pauseModal, dom.resultModal, dom.muralModal, dom.aboutModal, dom.confirmModal];
    var i;
    for (i = 0; i < list.length; i += 1) {
      if (list[i] && !list[i].classList.contains('hidden')) {
        return true;
      }
    }
    return false;
  }

  function syncPausedDraw() {
    var open = isAnyFullModalOpen();
    if (document.body && document.body.classList) {
      document.body.classList.toggle('modal-open', open);
    }
    if (renderer && typeof renderer.setPausedDraw === 'function') {
      try { renderer.setPausedDraw(open); } catch (e) {}
    }
    if (!open && queuedToasts.length > 0 && getAppPhase() !== 'ended') {
      var nextMsg = queuedToasts.shift();
      if (nextMsg) { showToast(nextMsg); }
    }
  }

  function showToast(msg, opts) {
    if (!dom.toastHost || !msg) { return; }
    var isAch = !!(opts && opts.isAchievement);
    var modalBlocked = (getAppPhase() === 'ended') || isAnyFullModalOpen();
    if (modalBlocked) {
      // Never pile achievement/system toasts on top of the 3:4 share poster or pause modal!
      if (!isAch && !(opts && opts.force) && queuedToasts.length < 3) {
        queuedToasts.push(String(msg));
      }
      if (!(opts && opts.force)) { return; }
    }
    var el = document.createElement('div');
    el.className = 'toast';
    el.textContent = String(msg);
    dom.toastHost.appendChild(el);
    while (dom.toastHost.childNodes.length > 2) {
      dom.toastHost.removeChild(dom.toastHost.firstChild);
    }
    setTimeout(function () {
      if (el.parentNode) { el.parentNode.removeChild(el); }
    }, 2200);
  }

  function safeAudioUnlock() {
    if (AUDIO && typeof AUDIO.unlock === 'function') {
      try { AUDIO.unlock(); } catch (e) {}
    }
  }

  function safeSfx(name, opts) {
    if (AUDIO && typeof AUDIO.playSFX === 'function') {
      try { AUDIO.playSFX(name, opts); } catch (e) {}
    }
  }

  function safeBgm(name) {
    if (AUDIO && typeof AUDIO.playBGM === 'function') {
      try { AUDIO.playBGM(name); } catch (e) {}
    }
  }

  function safeHaptic(level) {
    var br = getBridge();
    if (br && typeof br.haptic === 'function') {
      try { br.haptic(level || 'light'); } catch (e) {}
    }
  }

  function hasArena() {
    var a = getArena();
    return !!(a && typeof a.openLobby === 'function' && (typeof a.isAvailable !== 'function' || a.isAvailable()));
  }

  function getTitleBrandTag() {
    var raw = (LOC.meta && LOC.meta.title) || t('title', 'Hotpot');
    var idx = raw.indexOf('!');
    var cnIdx = raw.indexOf('\uFF01');
    var cut = -1;
    if (idx >= 0 && cnIdx >= 0) { cut = Math.min(idx, cnIdx); }
    else { cut = idx >= 0 ? idx : cnIdx; }
    return (cut > 0 ? raw.slice(0, cut) : raw).replace(/\s+/g, '');
  }

  function flushCloudSaveNow() {
    var br = getBridge();
    if (!br || typeof br.saveCloudState !== 'function') { return; }
    try {
      var payload = (SIM && SIM.Save && SIM.Save.exportCloud) ? SIM.Save.exportCloud(saveData) : saveData;
      var p = br.saveCloudState('progress', 'main', payload);
      if (p && typeof p.catch === 'function') { p.catch(function () {}); }
    } catch (e) {}
  }

  function persistSave() {
    if (SIM && SIM.Save) {
      SIM.Save.save(saveData);
    }
    var br = getBridge();
    if (br && typeof br.saveCloudState === 'function') {
      if (!cloudHydrationSettled) {
        pendingCloudSync = true;
        return;
      }
      flushCloudSaveNow();
    }
  }

  function getAppPhase() {
    return document.body.getAttribute('data-phase') || 'title';
  }

  function hideStoryBanner() {
    storyBannerTimer = 0;
    if (dom.storyBanner) { dom.storyBanner.classList.add('hidden'); }
  }

  function showStoryBanner(name, line, portraitKey, durationSec) {
    if (!dom.storyBanner || !line) { return; }
    dom.storyBannerName.textContent = name || '';
    dom.storyBannerLine.textContent = line;
    if (portraitKey && dom.storyBannerImg) {
      dom.storyBannerImg.src = getSpritePath(portraitKey);
      dom.storyBannerImg.classList.remove('hidden');
    } else if (dom.storyBannerImg) {
      dom.storyBannerImg.classList.add('hidden');
    }
    dom.storyBanner.classList.remove('hidden');
    storyBannerTimer = durationSec || 3.8;
  }

  function setAppPhase(phase) {
    document.body.setAttribute('data-phase', phase);
    var isTitle = (phase === 'title');
    var isPlay = (phase === 'playing' || phase === 'paused');

    dom.titleOverlay.classList.toggle('hidden', !isTitle);
    dom.hudTop.classList.toggle('hidden', !isPlay);
    dom.bottomTray.classList.toggle('hidden', !isPlay);

    var mode = engine ? engine.getState().mode : selectedMode;
    document.body.setAttribute('data-mode', mode);
    dom.p2TopTray.classList.toggle('hidden', !(isPlay && mode === 'local_2p'));
    dom.sandboxBar.classList.toggle('hidden', !(isPlay && mode === 'sandbox'));
    dom.storyOrderBar.classList.toggle('hidden', !(isPlay && mode === 'story'));
    dom.onlineRoomChip.classList.toggle('hidden', !(isPlay && online.active && online.roomCode));

    if (!isPlay) {
      dom.mercyBanner.classList.add('hidden');
      dom.clashOverlay.classList.add('hidden');
      hideStoryBanner();
    }

    if (phase === 'paused') {
      resetAllInputState();
      // Hide clash & mercy banners cleanly while Pause modal is active!
      dom.clashOverlay.classList.add('hidden');
      dom.mercyBanner.classList.add('hidden');
      updatePauseModal();
      dom.pauseModal.classList.remove('hidden');
    } else {
      dom.pauseModal.classList.add('hidden');
      if (phase === 'playing' && engine) {
        var stNow = engine.getState();
        if (stNow && stNow.clash && stNow.clash.active) { updateClashDom(); }
        if (stNow && stNow.mercyPromptActive && stNow.mercyChoice) {
          showMercyBanner({ mercyChoice: stNow.mercyChoice });
        }
      }
    }

    if (AUDIO && typeof AUDIO.setGamePaused === 'function') {
      try { AUDIO.setGamePaused(phase === 'paused'); } catch (e) {}
    }

    if (phase !== 'ended') {
      dom.resultModal.classList.add('hidden');
    } else {
      resetAllInputState();
    }
    queryNativeNotch();
    syncPausedDraw();
  }

  // ==================== Custom Confirm Modal (Zero window.confirm!) ====================
  function openConfirm(msg, onOk) {
    if (!dom.confirmModal) {
      if (onOk) { onOk(); }
      return;
    }
    resetAllInputState();
    pendingConfirmAction = onOk || null;
    dom.confirmTitle.textContent = HUD_UI.confirm || 'Confirm';
    dom.confirmMsg.textContent = msg || t('confirmSwitch', 'Switch mode?');
    dom.btnConfirmOk.textContent = HUD_UI.confirm || 'Confirm';
    dom.btnConfirmCancel.textContent = HUD_UI.cancel || 'Cancel';
    dom.btnConfirmCancelX.textContent = '\u00D7';
    if (getAppPhase() === 'playing' && engine && !online.active) {
      engine.pause();
    }
    dom.confirmModal.classList.remove('hidden');
    syncPausedDraw();
  }

  function closeConfirm(runOk) {
    var fn = pendingConfirmAction;
    pendingConfirmAction = null;
    if (dom.confirmModal) { dom.confirmModal.classList.add('hidden'); }
    if (runOk && fn) {
      fn();
    } else if (getAppPhase() === 'playing' && engine && !online.active) {
      engine.resume();
    }
    syncPausedDraw();
  }

  // ==================== NOTCH-CAPSULE-ZERO-HUD-01 + Hub Bar + Platform Pills ====================
  function measureLocal2PTopInset() {
    if (!dom.p2TopTray || dom.p2TopTray.classList.contains('hidden')) { return 0; }
    if (!engine || engine.getState().mode !== 'local_2p') { return 0; }
    try {
      var rect = dom.p2TopTray.getBoundingClientRect();
      if (rect && rect.height > 0) {
        return Math.ceil(rect.bottom) + 4;
      }
    } catch (e) {}
    return 0;
  }

  function parsePx(val) {
    var n = parseFloat(val);
    return (n === n && n > 0) ? Math.round(n) : 0;
  }

  function readCssSafeEnvInsets() {
    var out = { top: 0, right: 0, bottom: 0, left: 0 };
    try {
      if (!document.body || !root.getComputedStyle) { return out; }
      if (!safeEnvProbeEl) {
        safeEnvProbeEl = document.createElement('div');
        safeEnvProbeEl.setAttribute('aria-hidden', 'true');
        safeEnvProbeEl.style.cssText =
          'position:fixed;top:0;right:0;bottom:0;left:0;width:0;height:0;visibility:hidden;pointer-events:none;z-index:-1;' +
          'padding-top:env(safe-area-inset-top,0px);padding-right:env(safe-area-inset-right,0px);' +
          'padding-bottom:env(safe-area-inset-bottom,0px);padding-left:env(safe-area-inset-left,0px);';
        document.body.appendChild(safeEnvProbeEl);
      }
      var cs = root.getComputedStyle(safeEnvProbeEl);
      if (cs) {
        out.top = Math.max(out.top, parsePx(cs.paddingTop));
        out.right = Math.max(out.right, parsePx(cs.paddingRight));
        out.bottom = Math.max(out.bottom, parsePx(cs.paddingBottom));
        out.left = Math.max(out.left, parsePx(cs.paddingLeft));
      }
      var rootCs = root.getComputedStyle(document.documentElement);
      if (rootCs) {
        out.top = Math.max(out.top, parsePx(rootCs.getPropertyValue('--sat')));
        out.right = Math.max(out.right, parsePx(rootCs.getPropertyValue('--sar')));
        out.bottom = Math.max(out.bottom, parsePx(rootCs.getPropertyValue('--sab')));
        out.left = Math.max(out.left, parsePx(rootCs.getPropertyValue('--sal')));
      }
      var bodyCs = root.getComputedStyle(document.body);
      if (bodyCs) {
        out.top = Math.max(out.top, parsePx(bodyCs.getPropertyValue('--sat')));
        out.right = Math.max(out.right, parsePx(bodyCs.getPropertyValue('--sar')));
        out.bottom = Math.max(out.bottom, parsePx(bodyCs.getPropertyValue('--sab')));
        out.left = Math.max(out.left, parsePx(bodyCs.getPropertyValue('--sal')));
      }
    } catch (e) {}
    return out;
  }

  function measureOrderBarBottom() {
    if (!dom.storyOrderBar || dom.storyOrderBar.classList.contains('hidden')) { return 0; }
    try {
      var rect = dom.storyOrderBar.getBoundingClientRect();
      if (rect && rect.height > 0) {
        return Math.ceil(rect.bottom);
      }
    } catch (e) {}
    return 0;
  }

  function nudgeFloatingPlatformPills(w, h, safeIns) {
    var phase = getAppPhase();
    var isHalf = (w <= 520 && h <= 500);
    var isLand = (w > h && h <= 520);
    var br = getBridge();
    var isEmbedded = !!(br && typeof br.isEmbeddedContainer === 'function' && br.isEmbeddedContainer());
    var sTop = (safeIns && safeIns.top) || 0;
    var sLeft = (safeIns && safeIns.left) || 0;
    var sRight = (safeIns && safeIns.right) || 0;
    var foundAny = false;
    var kids = (document.body && document.body.children) ? document.body.children : [];
    var i, el, eid, cls, isEdgeFab, isLobbyFab;

    // Precompute open dynamic Y coordinates to prevent overlapping title decks, HUD, tray, pot, or host right rail
    var dynPlayTop = Math.round(h * 0.62);
    if (phase === 'playing') {
      try {
        var hudRect = dom.hudTop ? dom.hudTop.getBoundingClientRect() : null;
        var trayRect = dom.bottomTray ? dom.bottomTray.getBoundingClientRect() : null;
        var rMet = (renderer && typeof renderer.getLayoutMetrics === 'function') ? renderer.getLayoutMetrics() : null;
        var minY = (hudRect && hudRect.bottom > 0) ? (hudRect.bottom + 8) : (sTop + 56);
        var maxY = (trayRect && trayRect.top > 0) ? (trayRect.top - 52) : (h - 160);
        var potAnchor = (rMet && rMet.potCy && rMet.potRadius) ? (rMet.potCy + rMet.potRadius * 0.45) : (h * 0.60);
        dynPlayTop = Math.round(Math.min(maxY, Math.max(minY, potAnchor)));
      } catch (e) {}
    }

    var titleFabTop = -1;
    var titleFabHide = false;
    var titleFabCenterTop = false;
    if (phase === 'title') {
      if (isHalf) {
        titleFabHide = true;
      } else if (isLand) {
        // Open center gap between left .title-top-crest and right .title-bottom-deck
        titleFabCenterTop = true;
        titleFabTop = Math.max(4, sTop + 4);
      } else {
        try {
          var crestEl = document.querySelector('.title-top-crest');
          var deckEl = document.querySelector('.title-bottom-deck');
          var crestBot = crestEl ? crestEl.getBoundingClientRect().bottom : (sTop + 140);
          var deckTop = deckEl ? deckEl.getBoundingClientRect().top : (h - 220);
          var availGap = deckTop - crestBot;
          if (availGap < 46) {
            titleFabHide = true;
          } else {
            titleFabTop = Math.round(crestBot + Math.min(8, Math.max(4, (availGap - 38) * 0.5)));
          }
        } catch (e2) {
          titleFabHide = true;
        }
      }
    }

    var leftStackIdx = 0;
    for (i = 0; i < kids.length; i += 1) {
      el = kids[i];
      if (!el || el.nodeType !== 1) { continue; }
      eid = el.id || '';
      cls = (typeof el.className === 'string') ? el.className : '';
      isLobbyFab = (
        eid === 'yumo-online-lobby-launcher' ||
        eid === 'yumoOnlineLobbyPill' ||
        eid === 'yumoArenaFab' ||
        cls.indexOf('yumo-lobby-fab') !== -1 ||
        cls.indexOf('yumo-arena-pill') !== -1
      );
      isEdgeFab = isLobbyFab || (
        el.hasAttribute('data-yumo-fab') ||
        el.hasAttribute('data-yumo-host-fab') ||
        eid.indexOf('growth-fab') !== -1 ||
        eid.indexOf('ClubPill') !== -1 ||
        cls.indexOf('yumo-club-pill') !== -1
      );
      if (!isEdgeFab) { continue; }
      if (cls.indexOf('yumo-lobby-bar-btn') !== -1) {
        foundAny = true;
      } else if (el.style) {
        if (el.classList) { el.classList.add('yumo-ext-fab-docked'); }
        // Hide floating lobby launcher on title (title deck has #btnContextTitle) and hide all edge FABs in half-screen
        if (isHalf || (phase === 'title' && (isLobbyFab || titleFabHide))) {
          el.style.setProperty('display', 'none', 'important');
        } else {
          el.style.removeProperty('display');
          if (phase === 'title' && titleFabCenterTop) {
            el.style.setProperty('top', titleFabTop + 'px', 'important');
            el.style.setProperty('bottom', 'auto', 'important');
            el.style.setProperty('left', '50%', 'important');
            el.style.setProperty('right', 'auto', 'important');
            el.style.setProperty('transform', 'translateX(-50%)', 'important');
          } else if (phase === 'title' && titleFabTop >= 0) {
            el.style.setProperty('top', titleFabTop + 'px', 'important');
            el.style.setProperty('bottom', 'auto', 'important');
            el.style.setProperty('right', (sRight + 6) + 'px', 'important');
            el.style.setProperty('left', 'auto', 'important');
            el.style.setProperty('transform', 'none', 'important');
          } else {
            // Gameplay: keep clear of host right interaction rail & safe edges
            el.style.setProperty('transform', 'none', 'important');
            el.style.setProperty('bottom', 'auto', 'important');
            if (isLobbyFab || (isEmbedded && w <= 520)) {
              var yPos = Math.max(sTop + 52, dynPlayTop - leftStackIdx * 52);
              leftStackIdx += 1;
              el.style.setProperty('top', yPos + 'px', 'important');
              el.style.setProperty('left', (sLeft + 4) + 'px', 'important');
              el.style.setProperty('right', 'auto', 'important');
            } else {
              el.style.setProperty('top', dynPlayTop + 'px', 'important');
              el.style.setProperty('right', (sRight + 4) + 'px', 'important');
              el.style.setProperty('left', 'auto', 'important');
            }
          }
          if (el.offsetHeight > 0) { foundAny = true; }
        }
      }
      if (isLobbyFab && el.getAttribute('data-hp-hooked') !== '1') {
        el.setAttribute('data-hp-hooked', '1');
        el.addEventListener('click', function (ev) {
          if (getAppPhase() === 'playing' && !online.active && engine && engine.getState().mode !== 'sandbox') {
            ev.stopPropagation();
            ev.preventDefault();
            openConfirm(t('confirmSwitch', 'Match active - switch mode?'), function () {
              setAppPhase('paused');
              if (hasArena()) { ARENA.openLobby(); }
            });
          }
        }, true);
      }
    }

    // Also hook launcher inside .yumo-hub-bar (not a direct child of document.body)
    try {
      var barLauncher = $('yumo-online-lobby-launcher');
      if (barLauncher && barLauncher.getAttribute('data-hp-hooked') !== '1') {
        barLauncher.setAttribute('data-hp-hooked', '1');
        barLauncher.addEventListener('click', function (ev) {
          if (getAppPhase() === 'playing' && !online.active && engine && engine.getState().mode !== 'sandbox') {
            ev.stopPropagation();
            ev.preventDefault();
            openConfirm(t('confirmSwitch', 'Match active - switch mode?'), function () {
              setAppPhase('paused');
              if (hasArena()) { ARENA.openLobby(); }
            });
          }
        }, true);
      }
    } catch (e) {}

    return (foundAny && w <= 520) ? 18 : 0;
  }

  function applySafeInsets(nativeInfo) {
    var w = root.innerWidth || 390;
    var h = root.innerHeight || 844;
    var isLandscape = (w > h && h <= 520);
    var isHalfScreen = (!isLandscape && w <= 520 && h <= 500);
    var isDesktop = (w > 520 && h > 520);
    var br = getBridge();
    var isXhs = false;
    var isEmbedded = false;
    var isCardHost = false;
    try {
      isXhs = !!(
        (br && typeof br.isXhsContainer === 'function' && br.isXhsContainer()) ||
        (document.documentElement && document.documentElement.classList && document.documentElement.classList.contains('xhs-safe-top'))
      );
      isCardHost = !!(
        (document.body && document.body.classList && document.body.classList.contains('card-safe-top')) ||
        (document.documentElement && document.documentElement.classList && document.documentElement.classList.contains('card-safe-top'))
      );
      isEmbedded = !!(br && typeof br.isEmbeddedContainer === 'function' && br.isEmbeddedContainer()) && !isCardHost;
    } catch (e) {}

    if (nativeInfo && typeof nativeInfo === 'object') {
      lastNativeSafeInfo = nativeInfo;
    }
    var info = (nativeInfo && typeof nativeInfo === 'object') ? nativeInfo : lastNativeSafeInfo;
    var rawInfo = null;
    if (info && info.safeArea) {
      rawInfo = info;
    } else if (br && typeof br.getRawWindowInfo === 'function') {
      try { rawInfo = br.getRawWindowInfo(); } catch (eRaw) {}
    }

    var envIn = readCssSafeEnvInsets();
    var sa = (rawInfo && rawInfo.safeArea && typeof rawInfo.safeArea === 'object')
      ? rawInfo.safeArea
      : ((info && info.safeArea && typeof info.safeArea === 'object') ? info.safeArea : null);
    var saIsInsetObj = Boolean(isEmbedded || (rawInfo && rawInfo.viewport));

    // Read capsule bottom with fallback over back/me/share menu buttons
    var capBot = 0;
    if (rawInfo && rawInfo.menuButtons && typeof rawInfo.menuButtons === 'object') {
      var mb = rawInfo.menuButtons;
      var mbKeys = ['capsule', 'back', 'me', 'share'];
      var mi;
      for (mi = 0; mi < mbKeys.length; mi += 1) {
        var btn = mb[mbKeys[mi]];
        if (btn && Number(btn.bottom || 0) > capBot) {
          capBot = Number(btn.bottom || 0);
        }
      }
    }

    var explicitSaTopZero = Boolean(isEmbedded && sa && sa.top === 0);
    var topPx = 0;
    var rightPx = 0;
    var bottomPx = 10;
    var leftPx = 0;
    var allowZeroTop = false;

    if (isDesktop && !isXhs && !isEmbedded && !isCardHost) {
      topPx = Math.max(6, envIn.top);
      bottomPx = Math.max(10, envIn.bottom);
      leftPx = envIn.left;
      rightPx = envIn.right;
    } else if (isLandscape) {
      leftPx = Math.max(54, envIn.left);
      rightPx = Math.max(isXhs ? 68 : 54, envIn.right);
      topPx = Math.max(isXhs ? 24 : 6, envIn.top);
      bottomPx = Math.max(6, envIn.bottom);
      if (info && typeof info === 'object') {
        if (typeof info.top === 'number') { topPx = Math.max(topPx, Math.round(Math.min(120, info.top))); }
        if (typeof info.left === 'number') { leftPx = Math.max(leftPx, Math.round(Math.min(120, info.left))); }
        if (typeof info.right === 'number') { rightPx = Math.max(rightPx, Math.round(Math.min(120, info.right))); }
        if (typeof info.bottom === 'number') { bottomPx = Math.max(bottomPx, Math.round(Math.min(120, info.bottom))); }
      }
      if (sa) {
        if (typeof sa.top === 'number' && sa.top > 0) {
          topPx = Math.max(topPx, Math.round(Math.min(120, saIsInsetObj ? sa.top : sa.top + 8)));
        }
        if (typeof sa.left === 'number' && sa.left > 0) {
          leftPx = Math.max(leftPx, Math.round(Math.min(120, sa.left)));
        }
        if (saIsInsetObj) {
          if (typeof sa.right === 'number' && sa.right > 0) { rightPx = Math.max(rightPx, Math.round(Math.min(120, sa.right))); }
          if (typeof sa.bottom === 'number' && sa.bottom > 0) { bottomPx = Math.max(bottomPx, Math.round(Math.min(120, sa.bottom))); }
        } else {
          var lWinW = Number((rawInfo && rawInfo.windowWidth) || w);
          var lWinH = Number((rawInfo && rawInfo.windowHeight) || h);
          if (sa.right && lWinW > Number(sa.right)) { rightPx = Math.max(rightPx, Math.round(Math.min(120, lWinW - Number(sa.right)))); }
          if (sa.bottom && lWinH > Number(sa.bottom)) { bottomPx = Math.max(bottomPx, Math.round(Math.min(120, lWinH - Number(sa.bottom)))); }
        }
      }
      if (capBot > 0) {
        topPx = Math.max(topPx, Math.round(Math.min(120, capBot + 8)));
      }
    } else {
      var minTop;
      if (isCardHost) {
        minTop = 96;
      } else if (isXhs) {
        // Keep 94px frame-0 floor unless getWindowInfo explicitly resolved a compact capsule (<=76px) on <=667px devices
        minTop = (h <= 667 && capBot > 0 && capBot <= 76) ? 84 : 94;
      } else if (explicitSaTopZero || (isHalfScreen && !(sa && sa.top > 0))) {
        minTop = 4;
        allowZeroTop = true;
      } else {
        minTop = h <= 660 ? 46 : 54;
      }
      topPx = Math.max(minTop, envIn.top);
      bottomPx = Math.max(h <= 660 ? 6 : 12, envIn.bottom);
      leftPx = envIn.left;
      rightPx = envIn.right;

      if (info && typeof info === 'object') {
        if (typeof info.top === 'number') {
          if (explicitSaTopZero && info.top === 0) {
            topPx = Math.max(4, envIn.top);
          } else {
            topPx = Math.round(Math.min(120, Math.max(topPx, info.top)));
          }
        }
        if (typeof info.bottom === 'number') {
          bottomPx = Math.round(Math.min(120, Math.max(bottomPx, info.bottom)));
        }
        if (typeof info.left === 'number' && info.left > 0) {
          leftPx = Math.round(Math.min(120, Math.max(leftPx, info.left)));
        }
        if (typeof info.right === 'number' && info.right > 0) {
          rightPx = Math.round(Math.min(120, Math.max(rightPx, info.right)));
        }
      }
      if (sa) {
        var saTop = Number(sa.top || 0);
        if (saTop > 0) {
          topPx = Math.round(Math.min(120, Math.max(topPx, saIsInsetObj ? saTop : saTop + 8)));
        }
        if (saIsInsetObj) {
          if (typeof sa.bottom === 'number' && sa.bottom > 0) {
            bottomPx = Math.round(Math.min(120, Math.max(bottomPx, sa.bottom)));
          }
          if (typeof sa.left === 'number' && sa.left > 0) {
            leftPx = Math.round(Math.min(120, Math.max(leftPx, sa.left)));
          }
          if (typeof sa.right === 'number' && sa.right > 0) {
            rightPx = Math.round(Math.min(120, Math.max(rightPx, sa.right)));
          }
        } else {
          var winH = Number((rawInfo && (rawInfo.windowHeight || rawInfo.screenHeight)) || h);
          if (sa.bottom && winH > Number(sa.bottom)) {
            bottomPx = Math.round(Math.min(120, Math.max(bottomPx, winH - Number(sa.bottom))));
          }
        }
      }
      if (capBot > 0) {
        topPx = Math.round(Math.min(120, Math.max(topPx, capBot + 8)));
      }
    }

    // Measure Web Hub .yumo-hub-bar and ALWAYS clear it (including 1280x800 desktop!)
    try {
      var hubBar = document.querySelector('.yumo-hub-bar');
      if (hubBar) {
        var hubRect = hubBar.getBoundingClientRect();
        if (hubRect && hubRect.height > 0) {
          topPx = Math.max(topPx, Math.ceil(hubRect.bottom) + 6);
        }
      }
    } catch (e) {}

    var rootEl = document.documentElement;
    if (rootEl && rootEl.style) {
      rootEl.style.setProperty('--notch-top', topPx + 'px');
      rootEl.style.setProperty('--notch-right', rightPx + 'px');
      rootEl.style.setProperty('--notch-bottom', bottomPx + 'px');
      rootEl.style.setProperty('--notch-left', leftPx + 'px');
    }
    if (document.body && document.body.style) {
      document.body.style.setProperty('--notch-top', topPx + 'px');
      document.body.style.setProperty('--notch-right', rightPx + 'px');
      document.body.style.setProperty('--notch-bottom', bottomPx + 'px');
      document.body.style.setProperty('--notch-left', leftPx + 'px');
    }
    if (rootEl && rootEl.classList) {
      rootEl.classList.toggle('xhs-safe-top', !!isXhs);
      rootEl.classList.toggle('platform-capsule-safe', !!(isXhs || isCardHost));
    }
    if (document.body && document.body.classList) {
      document.body.classList.toggle('compact-half-screen', !!isHalfScreen);
    }

    var local2pTop = measureLocal2PTopInset();
    var orderBarBottom = measureOrderBarBottom();
    var edgeInset = nudgeFloatingPlatformPills(w, h, { top: topPx, right: rightPx, bottom: bottomPx, left: leftPx });
    currentSafeInsets = {
      top: topPx,
      right: rightPx,
      bottom: bottomPx,
      left: leftPx,
      allowZeroTop: allowZeroTop,
      edgePillInset: edgeInset,
      local2pTopInset: local2pTop,
      orderBarBottom: orderBarBottom
    };
    if (renderer && typeof renderer.resize === 'function') {
      renderer.resize(w, h, currentSafeInsets);
    }
  }

  var queryingNotch = false;
  function queryNativeNotch(passiveOnly) {
    if (queryingNotch) { return; }
    queryingNotch = true;
    try {
      var br = getBridge();
      if (!passiveOnly && br && typeof br.refreshSafeInsets === 'function') {
        try {
          var info = br.refreshSafeInsets();
          if (info && typeof info === 'object') {
            applySafeInsets(info);
            return;
          }
        } catch (e) {}
      }
      if (br && typeof br.getSafeInsets === 'function') {
        try {
          var cur = br.getSafeInsets();
          if (cur && typeof cur === 'object') {
            applySafeInsets(cur);
            return;
          }
        } catch (e2) {}
      }
      if (br && typeof br.getRawWindowInfo === 'function') {
        try {
          var raw = br.getRawWindowInfo();
          if (raw && typeof raw === 'object') {
            applySafeInsets(raw);
            return;
          }
        } catch (e3) {}
      }
      applySafeInsets(lastNativeSafeInfo);
    } finally {
      queryingNotch = false;
    }
  }

  // ==================== Daily Check-In Streak ====================
  function refreshStreakPill(autoClaim) {
    if (!dom.titleStreakPill || !SIM || !SIM.Save || typeof SIM.Save.claimDailyStreak !== 'function') { return false; }
    var today = (SIM && SIM.getUtc8DateString) ? SIM.getUtc8DateString() : '';
    var already = !!(saveData.lastCheckInDate && today && saveData.lastCheckInDate === today);
    var firedRewardToast = false;
    if (autoClaim && !already) {
      var res = SIM.Save.claimDailyStreak(saveData, today);
      lastStreakCheckResult = res;
      if (res && res.ok && !res.alreadyClaimed) {
        persistSave();
        if (dom.hudCoins) {
          dom.hudCoins.textContent = String(Math.floor(saveData.coins || 0));
        }
        if (res.coinsAwarded > 0) {
          var rewardMsg = res.chest === 'day7'
            ? t('streak.day7Reward', '')
            : (res.chest === 'day2' ? t('streak.day2Reward', '') : '');
          if (rewardMsg) {
            showToast(rewardMsg);
            firedRewardToast = true;
          }
        }
      }
      already = true;
    }
    var days = saveData.dailyStreak || 1;
    dom.titleStreakPill.textContent = fmt(t('streak.label', 'Day {n}'), { n: days });
    dom.titleStreakPill.classList.toggle('claimable', !already);
    dom.titleStreakPill.classList.remove('hidden');
    return firedRewardToast;
  }

  // ==================== Title Screen Builders ====================
  function renderTitleText() {
    dom.titleStudioPill.textContent = t('studio', 'YU MO AI LAB');
    dom.titleMain.textContent = t('title', 'Midnight Hotpot: Chopstick Clash');
    dom.titleSub.textContent = t('subtitle', '');
    dom.btnTitleVersion.textContent = 'v' + GAME_VERSION;

    var dailyCfg = SIM && SIM.getDailyPotConfig ? SIM.getDailyPotConfig(undefined, LOC) : null;
    if (dailyCfg && dailyCfg.dateKey) {
      dom.titleDailyBadge.textContent = (HUD_UI.dailySeedLabel || 'Daily') + ' ' + dailyCfg.dateKey.slice(5);
      dom.titleDailyBadge.classList.remove('hidden');
    }

    refreshStreakPill(false);

    var tabs = UI.tabs || {};
    dom.navRivals.textContent = tabs.rivals || 'Rivals';
    dom.navStory.textContent = tabs.story || '100 Nights';
    dom.navShop.textContent = tabs.shop || 'Shop';
    dom.navCodex.textContent = tabs.codex || 'Codex';
    dom.navAch.textContent = tabs.achievements || 'Trophies';

    renderSauceRow();
    renderModeRow();
    updateTitleCtas();
  }

  function renderSauceRow() {
    var sauces = LOC.SAUCES || [];
    dom.sauceRow.innerHTML = '';
    var i;
    for (i = 0; i < sauces.length; i += 1) {
      var s = sauces[i];
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sauce-chip' + (saveData.equippedSauce === s.id ? ' active' : '');
      btn.setAttribute('data-sauce', s.id);
      var img = document.createElement('img');
      img.src = getSpritePath(s.spriteKey);
      img.alt = s.shortName || s.name;
      var sp = document.createElement('span');
      var rawSauceLbl = s.shortName || s.name || '';
      sp.textContent = isCn() ? rawSauceLbl : rawSauceLbl.replace(/\s+(Bowl|Paste)$/i, '');
      btn.appendChild(img);
      btn.appendChild(sp);
      dom.sauceRow.appendChild(btn);
    }
  }

  function renderModeRow() {
    var modes = UI.modes || {};
    var order = [
      { id: 'story', label: (modes.story && modes.story.name) || '100 Nights' },
      { id: 'brawl', label: (modes.brawl && modes.brawl.name) || 'Brawl' },
      { id: 'daily', label: (modes.daily && modes.daily.name) || 'Daily Pot' },
      { id: 'endless', label: t('endlessMode', (modes.endless && modes.endless.name) || 'Endless Boil') },
      { id: 'pvp', label: hasArena() ? ((modes.pvp && modes.pvp.name) || '1v1 Brawl') : ((UI.lobby && UI.lobby.local2P) || '2P Duel') },
      { id: 'sandbox', label: (modes.sandbox && modes.sandbox.name) || 'Sandbox' }
    ];
    dom.modeRow.innerHTML = '';
    var i;
    for (i = 0; i < order.length; i += 1) {
      var it = order[i];
      var active = (it.id === selectedMode) || (it.id === 'pvp' && (selectedMode === 'local_2p' || selectedMode === 'online_1v1'));
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mode-pill' + (active ? ' active' : '');
      btn.setAttribute('data-mode', it.id);
      btn.textContent = it.label;
      dom.modeRow.appendChild(btn);
    }
    updateModeDescLine();
  }

  function updateModeDescLine() {
    if (!dom.modeDescLine) { return; }
    var modes = UI.modes || {};
    var key = (selectedMode === 'local_2p' || selectedMode === 'online_1v1') ? 'pvp' : selectedMode;
    var def = modes[key];
    if (key === 'pvp' && !hasArena() && def && def.offlineDesc) {
      dom.modeDescLine.textContent = def.offlineDesc;
    } else {
      dom.modeDescLine.textContent = (def && def.desc) ? def.desc : '';
    }
  }

  function updateTitleCtas() {
    if (selectedMode === 'story' && (saveData.storyNight || 1) > 1) {
      dom.btnStartMain.textContent = fmt(t('continueNight', 'Night {n}'), { n: saveData.storyNight });
    } else {
      dom.btnStartMain.textContent = t('playNow', 'Play');
    }
    if (hasArena()) {
      dom.btnContextTitle.textContent = (UI.lobby && UI.lobby.pill) || 'Live Lobby';
    } else {
      var modes = UI.modes || {};
      var dailyTitle = (modes.daily && modes.daily.name) || HUD_UI.dailySeedLabel || 'Daily Pot';
      dom.btnContextTitle.textContent = isCn() ? dailyTitle.slice(0, 2) + dailyTitle.slice(-2) : 'Daily Pot';
    }
  }

  // ==================== Engine & Match Lifecycle ====================
  function resolveActiveChopstickId(opts) {
    if (opts && opts.chopstickId) { return opts.chopstickId; }
    var eq = saveData.equippedChopstick || 'bamboo_starter';
    // Real non-gating supporter perk: grant dragon-gold chopstick visual aura if starter equipped, without mutating locked save!
    if (hasFollowerPerk && eq === 'bamboo_starter' && !(opts && opts.explicitChopstick)) {
      return 'dragon_gold_saint';
    }
    return eq;
  }

  function createOrRestartEngine(mode, opts) {
    opts = opts || {};
    var realMode = mode;
    if (realMode === 'pvp') {
      realMode = hasArena() ? 'online_1v1' : 'local_2p';
    }
    selectedMode = realMode;

    var cfg = {
      mode: realMode,
      night: opts.night !== undefined ? opts.night : (selectedNight || saveData.storyNight || 1),
      rivalId: opts.rivalId !== undefined ? opts.rivalId : selectedRivalId,
      brothId: opts.brothId || saveData.equippedBroth,
      chopstickId: resolveActiveChopstickId(opts),
      sauceId: opts.sauceId || saveData.equippedSauce,
      dailyDate: opts.dailyDate,
      seed: opts.seed,
      save: saveData,
      locale: LOC,
      isHost: opts.isHost !== undefined ? opts.isHost : true,
      onEvent: handleSimEvent
    };

    if (!engine) {
      engine = SIM.createEngine(cfg);
    } else {
      engine.start(cfg);
    }
    lastMatchResult = null;
    lastPosterDataUrl = '';
    climaxShownThisMatch = false;
    lastOrderSig = '';
    lastOrderIds = {};
    hideStoryBanner();
    resetAllInputState();
  }

  function startMatch(mode, opts) {
    safeAudioUnlock();
    safeSfx('sfx_bell_customer', { gain: 0.9 });
    closeAllModals();
    createOrRestartEngine(mode, opts);
    setAppPhase('playing');
    buildBottomTray();
    buildP2Tray();
    buildSandboxBar();
    if (mode === 'local_2p') {
      queryNativeNotch();
    }
    lastTraySig = '';
    tutState = {
      step: (mode === 'sandbox' ? 99 : 1),
      done: (mode === 'sandbox' || mode === 'online_1v1' || mode === 'local_2p'),
      startedMs: Date.now()
    };
    updateTutPill();
    updateHudDom(true);

    var isHalfNow = ((root.innerWidth || 390) <= 520 && (root.innerHeight || 844) <= 500);
    var st = engine ? engine.getState() : null;
    if (!isHalfNow && st && st.mode === 'story' && st.nightGuest && st.nightGuest.introLine) {
      showStoryBanner(
        st.nightGuest.guestName + (st.nightGuest.guestRole ? (' · ' + st.nightGuest.guestRole) : ''),
        st.nightGuest.introLine,
        st.nightGuest.portraitKey,
        4.2
      );
    } else if (!isHalfNow && st && st.mode === 'daily') {
      var dCfg = SIM && SIM.getDailyPotConfig ? SIM.getDailyPotConfig(undefined, LOC) : null;
      if (dCfg && dCfg.modifier) {
        showStoryBanner(dCfg.modifier.name + ' · ' + dCfg.modifier.badge, dCfg.modifier.ruleDesc, '', 4.8);
      }
    }

    if (mode === 'story' || mode === 'sandbox') {
      safeBgm('bgm_hearth_story');
    } else {
      safeBgm('bgm_tripe_brawl');
    }
    if (AUDIO && typeof AUDIO.setBrothHeat === 'function') {
      AUDIO.setBrothHeat(0.65);
    }
  }

  function returnToTitle() {
    if (online.active) {
      leaveOnlineRoom(true);
    }
    closeAllModals();
    if (POSTER && typeof POSTER.clearCache === 'function') {
      try { POSTER.clearCache(); } catch (e) {}
    }
    lastPosterDataUrl = '';
    resetAllInputState();
    createOrRestartEngine('sandbox', { brothId: saveData.equippedBroth });
    selectedMode = 'story';
    setAppPhase('title');
    renderTitleText();
    safeBgm('bgm_midnight_simmer');
    if (AUDIO && typeof AUDIO.setBrothHeat === 'function') {
      AUDIO.setBrothHeat(0.32);
    }
  }

  // ==================== Sim Events -> Audio, VFX, Haptics, UI ====================
  function isPlayerOwnedEvent(payload) {
    return (!payload || !payload.side || payload.side === 'player');
  }

  function handleSimEvent(type, payload) {
    if (renderer && typeof renderer.triggerEvent === 'function') {
      try { renderer.triggerEvent(type, payload); } catch (e) {}
    }

    if (getAppPhase() === 'title') {
      return;
    }

    if (type === 'drop') {
      safeSfx('sfx_drop_splash', { gain: 0.78 });
      safeHaptic('light');
      if (isPlayerOwnedEvent(payload)) {
        advanceTut(1);
        buildIngredientTray(false);
      }
      if (engine && engine.getState().mode === 'local_2p') { buildP2Tray(); }
    } else if (type === 'tray_sync') {
      buildIngredientTray(false);
      if (engine && engine.getState().mode === 'local_2p') { buildP2Tray(); }
    } else if (type === 'pot_full') {
      var nowMs = Date.now();
      if (nowMs - lastPotFullToastMs > 1100) {
        lastPotFullToastMs = nowMs;
        showToast(t('potFull', 'Pot is full! Scoop one first!'));
      }
    } else if (type === 'crispy_ready') {
      if (isPlayerOwnedEvent(payload)) {
        safeSfx('sfx_combo_up', { pitch: 1.48, gain: 0.42 });
      }
    } else if (type === 'dip') {
      safeSfx('sfx_sizzle_dip', { gain: 0.65, pitch: 1 + Math.min(0.28, (payload && payload.dipCount ? payload.dipCount : 1) * 0.04) });
      if (isPlayerOwnedEvent(payload)) { advanceTut(2); }
    } else if (type === 'crispy' || type === 'perfect') {
      var isGold = (type === 'perfect');
      safeSfx(isGold ? 'sfx_crispy_gold' : 'sfx_bite_crunch', { gain: isGold ? 0.95 : 0.85 });
      if (payload && payload.combo && payload.combo >= 3) {
        safeSfx('sfx_combo_up', { pitch: Math.min(1.45, 1 + (payload.combo - 2) * 0.055), gain: 0.75 });
      }
      safeHaptic(isGold ? 'medium' : 'light');
      if (isPlayerOwnedEvent(payload)) { advanceTut(3); }
    } else if (type === 'overcook' || type === 'burnt') {
      safeSfx('sfx_overcook_soggy', { gain: 0.7 });
    } else if (type === 'slip') {
      safeSfx('sfx_chopstick_snap', { pitch: 0.85, gain: 0.75 });
    } else if (type === 'steal' || type === 'robbed') {
      safeSfx('sfx_steal_whoosh', { gain: 0.9 });
      safeHaptic('medium');
    } else if (type === 'clash_start') {
      safeSfx('sfx_chopstick_clash', { gain: 1.0 });
      safeHaptic('heavy');
      advanceTut(4);
      updateClashDom();
    } else if (type === 'clash_tap') {
      safeSfx('sfx_chopstick_snap', { pitch: 1.15, gain: 0.55 });
    } else if (type === 'clash_win' || type === 'clash_lose' || type === 'clash_split') {
      safeSfx(type === 'clash_win' ? 'sfx_crispy_gold' : 'sfx_steal_whoosh', { gain: 0.92 });
      dom.clashOverlay.classList.add('hidden');
      if (type === 'clash_win') { showToast(t('states.clashWin', HUD_UI.clashWin || 'Counter-Steal!')); }
    } else if (type === 'skill') {
      if (isPlayerOwnedEvent(payload)) { advanceTut(5); }
      var sk = payload && payload.skillId;
      if (sk === 'ladle_scoop') { safeSfx('sfx_ladle_scoop', { gain: 0.95 }); }
      else if (sk === 'plum_splash') { safeSfx('sfx_plum_splash', { gain: 0.92 }); }
      else if (sk === 'chili_boil') { safeSfx('sfx_chili_boom', { gain: 0.98 }); }
      else if (sk === 'garlic_stuff') { safeSfx('sfx_garlic_plop', { gain: 0.95 }); }
      safeHaptic('heavy');
    } else if (type === 'fever_start') {
      safeBgm('bgm_boil_fever');
      if (AUDIO && typeof AUDIO.setBrothHeat === 'function') { AUDIO.setBrothHeat(1.0); }
      showToast(HUD_UI.feverActive || 'BOIL FEVER x2');
    } else if (type === 'fever_end') {
      var st = engine ? engine.getState() : null;
      safeBgm((st && (st.mode === 'story' || st.mode === 'sandbox')) ? 'bgm_hearth_story' : 'bgm_tripe_brawl');
      if (AUDIO && typeof AUDIO.setBrothHeat === 'function') { AUDIO.setBrothHeat(0.65); }
    } else if (type === 'order_complete') {
      safeSfx('sfx_combo_up', { pitch: 1.25, gain: 0.8 });
      buildStoryOrderBar();
      buildIngredientTray(false);
    } else if (type === 'endless_wave') {
      safeSfx('sfx_bell_customer', { pitch: 1.2, gain: 0.85 });
      if (payload && payload.wave) {
        showToast(fmt(t('hud.endlessWave', t('endlessWave', 'Wave {wave} · Endless')), { wave: payload.wave }) + (payload.rival ? (' · ' + payload.rival.name) : ''));
      }
    } else if (type === 'endless_strike') {
      safeSfx('sfx_overcook_soggy', { gain: 0.85 });
      safeHaptic('medium');
    } else if (type === 'ai_takeover') {
      online.active = false;
      online.waiting = false;
      online.roomCode = '';
      dom.onlineRoomChip.classList.add('hidden');
      document.body.setAttribute('data-mode', 'brawl');
      showToast((UI.lobby && UI.lobby.fallbackNotice) || 'Switched to AI Rival');
    } else if (type === 'mercy_prompt') {
      safeSfx('sfx_bell_customer', { pitch: 1.15, gain: 0.8 });
      if (getAppPhase() === 'playing') { showMercyBanner(payload); }
    } else if (type === 'mercy_resolved') {
      dom.mercyBanner.classList.add('hidden');
      if (payload && payload.decision === 'leave') {
        safeSfx('sfx_rank_fanfare', { gain: 0.85 });
        showToast(t('mercy.savedBanner', 'Warmth +1!'));
      }
      persistSave();
    } else if (type === 'achievement') {
      if (payload && payload.achievement) {
        showToast((HUD_UI.claim || '') + ' ' + payload.achievement.title, { isAchievement: true });
      }
    } else if (type === 'match_end') {
      onMatchEnded(payload);
    }
  }

  function showMercyBanner(payload) {
    if (!payload || !payload.mercyChoice) { return; }
    var mc = payload.mercyChoice;
    dom.mercyBadge.textContent = t('mercy.badge', 'Warmth');
    dom.mercyTitle.textContent = mc.choiceLabel || t('mercy.title', 'Keep it warm?');
    dom.mercyHint.textContent = mc.triggerHint || '';
    dom.btnMercyLeave.textContent = t('mercy.leaveWarmBtn', 'Leave Warm');
    dom.btnMercyTake.textContent = t('mercy.keepScoreBtn', 'Take Score');
    dom.mercyBanner.classList.remove('hidden');
  }

  function advanceTut(completedStep) {
    if (tutState.done) { return; }
    if (completedStep >= tutState.step) {
      tutState.step = completedStep + 1;
      if (tutState.step > 5) {
        tutState.done = true;
      }
      updateTutPill();
    }
  }

  function updateTutPill() {
    if (!dom.tutPill) { return; }
    var phase = getAppPhase();
    var blocked = (
      (dom.mercyBanner && !dom.mercyBanner.classList.contains('hidden')) ||
      (dom.clashOverlay && !dom.clashOverlay.classList.contains('hidden')) ||
      (dom.storyBanner && !dom.storyBanner.classList.contains('hidden')) ||
      isAnyFullModalOpen()
    );
    if (phase !== 'playing' || blocked || tutState.done || (Date.now() - tutState.startedMs) > 28000) {
      dom.tutPill.classList.add('hidden');
      return;
    }
    var tut = UI.tutorial || {};
    var key = 'step' + Math.max(1, Math.min(5, tutState.step || 1));
    var text = tut[key] || '';
    if (!text) {
      dom.tutPill.classList.add('hidden');
      return;
    }
    dom.tutPill.textContent = text;
    dom.tutPill.classList.remove('hidden');
  }

  function onMatchEnded(res) {
    if (online.active && online.isHost && engine && ARENA && typeof ARENA.syncState === 'function') {
      try {
        var endPkt = engine.getSyncPacket();
        if (endPkt) {
          endPkt.phase = 'ended';
          ARENA.syncState(endPkt);
        }
      } catch (e) {}
    }
    lastMatchResult = res;
    if (dom.tutPill) { dom.tutPill.classList.add('hidden'); }
    hideStoryBanner();
    persistSave();
    safeSfx('sfx_rank_fanfare', { gain: 0.92 });
    safeSfx('sfx_stamp_poster', { gain: 0.88 });
    safeBgm('bgm_hearth_story');
    if (AUDIO && typeof AUDIO.setBrothHeat === 'function') { AUDIO.setBrothHeat(0.28); }
    setAppPhase('ended');
    openResultModal(res);

    var br = getBridge();
    if (br) {
      try {
        if (typeof br.submitScore === 'function') {
          if (res.score > 0) {
            leaderboardRows = null;
            leaderboardMyRank = null;
            br.submitScore(1, res.score, (res.verdict && res.verdict.tier) || '');
          }
          if (res.mode === 'daily' && res.score > 0) {
            br.submitScore(2, res.score, res.dailyDateKey || '');
          }
          if (saveData.maxNightCleared > 0) {
            br.submitScore(3, saveData.maxNightCleared, '');
          }
          if (saveData.bestRankCleared > 0) {
            br.submitScore(4, saveData.bestRankCleared, '');
          }
          if (saveData.warmthPoints > 0) {
            br.submitScore(5, saveData.warmthPoints, '');
          }
        }
        if (typeof br.syncSharedPass === 'function') {
          br.syncSharedPass(GAME_ID, Math.max(res.score || 0, saveData.bestScore || 0));
        }
      } catch (e) {}
    }
  }

  // ==================== Active-Play HUD & In-Place Trays ====================
  function buildBottomTray() {
    if (dom.boilLabel) {
      dom.boilLabel.textContent = HUD_UI.fever || 'Boil';
    }
    if (dom.pcKeyLegend) {
      dom.pcKeyLegend.textContent = 'WASD / Click · Space / J · 1-4 · Q/E/R/F';
    }
    buildIngredientTray(true);
    buildSkillTray();
  }

  function buildIngredientTray(force) {
    if (!engine) { return; }
    var st = engine.getState();
    var tray = (st && st.playerTray) ? st.playerTray : [];
    var count = Math.min(4, tray.length);
    var sigParts = [];
    var i;
    for (i = 0; i < count; i += 1) { sigParts.push(tray[i]); }
    var sig = sigParts.join(',');
    var needsRebuild = force || dom.ingredientTray.childNodes.length !== count;

    if (needsRebuild) {
      lastTraySig = sig;
      dom.ingredientTray.innerHTML = '';
      for (i = 0; i < count; i += 1) {
        var ingId = tray[i];
        var def = findIn(LOC.INGREDIENTS, ingId) || { id: ingId, name: ingId, spriteKey: 'tripe_raw' };
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ing-tile' + (lastOrderIds[def.id] ? ' order-match' : '');
        btn.setAttribute('data-ing', def.id);
        btn.setAttribute('data-sprite', def.spriteKey || 'tripe_raw');
        btn.setAttribute('data-idx', String(i));

        var keyTag = document.createElement('b');
        keyTag.className = 'ing-key';
        keyTag.textContent = String(i + 1);
        var img = document.createElement('img');
        img.src = getSpritePath(def.spriteKey);
        img.alt = def.name;
        var lbl = document.createElement('span');
        lbl.textContent = def.name;

        btn.appendChild(keyTag);
        btn.appendChild(img);
        btn.appendChild(lbl);
        dom.ingredientTray.appendChild(btn);
      }
      return;
    }

    if (sig === lastTraySig) { return; }
    lastTraySig = sig;
    // In-place update prevents detached-node click misses during rapid tapping!
    for (i = 0; i < count; i += 1) {
      var node = dom.ingredientTray.childNodes[i];
      if (!node) { continue; }
      var nid = tray[i];
      var nDef = findIn(LOC.INGREDIENTS, nid) || { id: nid, name: nid, spriteKey: 'tripe_raw' };
      node.setAttribute('data-ing', nDef.id);
      node.setAttribute('data-sprite', nDef.spriteKey || 'tripe_raw');
      node.classList.toggle('order-match', !!lastOrderIds[nDef.id]);
      var nImg = node.querySelector('img');
      if (nImg) {
        var srcPath = getSpritePath(nDef.spriteKey);
        if (nImg.getAttribute('src') !== srcPath) { nImg.src = srcPath; }
        nImg.alt = nDef.name;
      }
      var nLbl = node.querySelector('span');
      if (nLbl) { nLbl.textContent = nDef.name; }
    }
  }

  function buildSkillTray() {
    var skills = LOC.SKILLS || [];
    var keys = ['Q', 'E', 'R', 'F'];
    dom.skillTray.innerHTML = '';
    var i;
    for (i = 0; i < skills.length; i += 1) {
      var sk = skills[i];
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'skill-pill ready';
      btn.setAttribute('data-skill', sk.id);
      var keyBadge = document.createElement('b');
      keyBadge.className = 'skill-key';
      keyBadge.textContent = keys[i] || '';
      var img = document.createElement('img');
      img.src = getSpritePath(sk.spriteKey);
      img.alt = sk.shortName || sk.name;
      var lbl = document.createElement('span');
      lbl.textContent = sk.shortName || sk.name;
      var cd = document.createElement('i');
      cd.className = 'skill-cd hidden';
      cd.id = 'skillCd_' + sk.id;
      btn.appendChild(keyBadge);
      btn.appendChild(img);
      btn.appendChild(lbl);
      btn.appendChild(cd);
      dom.skillTray.appendChild(btn);
    }
  }

  function buildP2Tray() {
    var skills = LOC.SKILLS || [];
    dom.p2SkillRow.innerHTML = '';
    var i;
    for (i = 0; i < skills.length; i += 1) {
      var sk = skills[i];
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p2-skill-btn';
      btn.setAttribute('data-p2skill', sk.id);
      btn.setAttribute('aria-label', sk.name || sk.shortName || sk.id);
      var img = document.createElement('img');
      img.src = getSpritePath(sk.spriteKey);
      img.alt = sk.shortName || sk.name;
      var cd = document.createElement('i');
      cd.className = 'p2-skill-cd hidden';
      btn.appendChild(img);
      btn.appendChild(cd);
      dom.p2SkillRow.appendChild(btn);
    }
    if (dom.p2DropRow && engine) {
      dom.p2DropRow.innerHTML = '';
      var rTray = engine.getState().rivalTray || [];
      for (i = 0; i < 2 && i < rTray.length; i += 1) {
        var rDef = findIn(LOC.INGREDIENTS, rTray[i]) || { id: rTray[i], name: rTray[i], spriteKey: 'tripe_raw' };
        var db = document.createElement('button');
        db.type = 'button';
        db.className = 'p2-drop-btn';
        db.setAttribute('data-p2drop', rDef.id);
        db.setAttribute('aria-label', rDef.name || rDef.id);
        var dImg = document.createElement('img');
        dImg.src = getSpritePath(rDef.spriteKey);
        dImg.alt = rDef.name;
        db.appendChild(dImg);
        dom.p2DropRow.appendChild(db);
      }
    }
    dom.p2Label.textContent = 'P2';
  }

  function buildSandboxBar() {
    if (!dom.sandboxBar || !engine) { return; }
    dom.sandboxBar.innerHTML = '';
    var st = engine.getState();
    var subTabs = [
      { id: 'broth', label: HUD_UI.brothLabel || 'Broth' },
      { id: 'stick', label: (UI.shopTabs && UI.shopTabs.chopsticks) || 'Stick' },
      { id: 'sauce', label: (UI.shopTabs && UI.shopTabs.sauces) || 'Sauce' }
    ];
    var i;
    for (i = 0; i < subTabs.length; i += 1) {
      var tb = document.createElement('button');
      tb.type = 'button';
      tb.className = 'sb-broth-btn' + (sandboxSubTab === subTabs[i].id ? ' active' : '');
      tb.setAttribute('data-sbtab', subTabs[i].id);
      tb.textContent = subTabs[i].label;
      dom.sandboxBar.appendChild(tb);
    }

    if (sandboxSubTab === 'stick') {
      var chops = LOC.CHOPSTICKS || [];
      var activeChopId = (st.playerStick && st.playerStick.chopstickId) || 'bamboo_starter';
      for (i = 0; i < chops.length; i += 1) {
        var cb = document.createElement('button');
        cb.type = 'button';
        cb.className = 'sb-broth-btn' + (activeChopId === chops[i].id ? ' active' : '');
        cb.setAttribute('data-sbstick', chops[i].id);
        cb.textContent = chops[i].name;
        dom.sandboxBar.appendChild(cb);
      }
    } else if (sandboxSubTab === 'sauce') {
      var sauces = LOC.SAUCES || [];
      for (i = 0; i < sauces.length; i += 1) {
        var sb = document.createElement('button');
        sb.type = 'button';
        sb.className = 'sb-broth-btn' + (st.playerSauceId === sauces[i].id ? ' active' : '');
        sb.setAttribute('data-sbsauce', sauces[i].id);
        sb.textContent = sauces[i].shortName || sauces[i].name;
        dom.sandboxBar.appendChild(sb);
      }
    } else {
      var broths = LOC.BROTHS || [];
      for (i = 0; i < broths.length; i += 1) {
        var b = broths[i];
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'sb-broth-btn' + (b.id === st.brothId ? ' active' : '');
        btn.setAttribute('data-sbbroth', b.id);
        btn.textContent = b.region || b.name;
        dom.sandboxBar.appendChild(btn);
      }
    }
  }

  function buildStoryOrderBar() {
    if (!engine) { return; }
    var st = engine.getState();
    if (!st || st.mode !== 'story' || !st.orders || !st.orders.length) {
      dom.storyOrderBar.classList.add('hidden');
      lastOrderIds = {};
      return;
    }
    var newIds = {};
    var aggList = [];
    var aggMap = {};
    var i;
    for (i = 0; i < st.orders.length; i += 1) {
      var o = st.orders[i];
      var dCnt = (typeof o.completed === 'number') ? o.completed : (o.count || 0);
      var rCnt = (typeof o.required === 'number') ? o.required : (o.target || 1);
      if (!aggMap[o.ingredientId]) {
        aggMap[o.ingredientId] = { ingredientId: o.ingredientId, completed: 0, required: 0, done: false };
        aggList.push(aggMap[o.ingredientId]);
      }
      aggMap[o.ingredientId].completed += dCnt;
      aggMap[o.ingredientId].required += rCnt;
    }
    var sigArr = [];
    for (i = 0; i < aggList.length; i += 1) {
      var ag = aggList[i];
      ag.done = (ag.completed >= ag.required);
      if (!ag.done) { newIds[ag.ingredientId] = true; }
      sigArr.push(ag.ingredientId + ':' + ag.completed + '/' + ag.required);
    }
    lastOrderIds = newIds;
    var sig = sigArr.join('|');
    if (sig === lastOrderSig && dom.storyOrderBar.childNodes.length > 0) {
      return;
    }
    lastOrderSig = sig;
    dom.storyOrderBar.innerHTML = '';
    for (i = 0; i < aggList.length; i += 1) {
      var ord = aggList[i];
      var def = findIn(LOC.INGREDIENTS, ord.ingredientId) || { name: ord.ingredientId, spriteKey: 'tripe_raw' };
      var chip = document.createElement('div');
      chip.className = 'order-chip' + (ord.done ? ' done' : '');
      var img = document.createElement('img');
      img.src = getSpritePath(def.spriteKey);
      img.alt = def.name;
      var nSpan = document.createElement('span');
      nSpan.className = 'ord-name';
      nSpan.textContent = def.name;
      var txt = document.createElement('span');
      txt.textContent = ord.completed + '/' + ord.required;
      chip.appendChild(img);
      chip.appendChild(nSpan);
      chip.appendChild(txt);
      dom.storyOrderBar.appendChild(chip);
    }
    dom.storyOrderBar.classList.remove('hidden');
    var measuredOB = measureOrderBarBottom();
    if (Math.abs(measuredOB - (currentSafeInsets.orderBarBottom || 0)) > 2) {
      applySafeInsets(lastNativeSafeInfo);
    }
  }

  function updateHudDom(forceOrders) {
    if (!engine) { return; }
    var st = engine.getState();
    if (!st) { return; }

    dom.btnPause.textContent = '\u2261';
    var muted = AUDIO && typeof AUDIO.isMuted === 'function' ? AUDIO.isMuted() : false;
    dom.btnMute.textContent = muted ? '\u2715' : '\u266B';

    if (st.mode === 'story') {
      dom.hudModeBadge.textContent = (HUD_UI.nightPrefix || '') + st.night + (HUD_UI.nightSuffix || '');
    } else if (st.mode === 'daily') {
      dom.hudModeBadge.textContent = HUD_UI.dailySeedLabel || 'Daily';
    } else if (st.mode === 'endless') {
      dom.hudModeBadge.textContent = fmt(t('hud.endlessWave', t('endlessWave', 'Wave {wave} · Endless')), { wave: st.endlessWave || 1 });
    } else if (st.mode === 'online_1v1') {
      dom.hudModeBadge.textContent = online.roomCode ? online.roomCode : '1v1';
    } else if (st.mode === 'local_2p') {
      dom.hudModeBadge.textContent = 'P1 vs P2';
    } else if (st.mode === 'sandbox') {
      dom.hudModeBadge.textContent = (UI.modes && UI.modes.sandbox && UI.modes.sandbox.name) || 'Free';
    } else {
      dom.hudModeBadge.textContent = (st.rival && st.rival.name) ? st.rival.name : 'Brawl';
    }

    if (st.mode === 'sandbox' || st.mode === 'endless') {
      dom.hudTimer.textContent = '\u221E';
      dom.hudTimer.classList.remove('urgent');
    } else {
      var tl = Math.max(0, Math.ceil(st.timeLeft || 0));
      dom.hudTimer.textContent = tl + 's';
      dom.hudTimer.classList.toggle('urgent', tl <= 10);
    }

    // Endless Mode live hearts / strikes display
    if (st.mode === 'endless' && dom.hudLives) {
      var lives = (typeof st.endlessLives === 'number') ? st.endlessLives : Math.max(0, (st.endlessMaxStrikes || 5) - (st.endlessStrikes || 0));
      var hearts = '';
      var hi;
      for (hi = 0; hi < Math.max(0, Math.min(5, lives)); hi += 1) { hearts += '\u2665'; }
      dom.hudLives.textContent = hearts || '0';
      dom.hudLives.classList.remove('hidden');
    } else if (dom.hudLives) {
      dom.hudLives.classList.add('hidden');
    }

    if (st.combo >= 2) {
      dom.hudCombo.textContent = st.combo + 'x';
      dom.hudCombo.classList.remove('hidden');
    } else {
      dom.hudCombo.classList.add('hidden');
    }

    dom.hudMyScore.textContent = String(Math.floor(st.score || 0));
    dom.hudRivalScore.textContent = String(Math.floor(st.rivalScore || 0));
    dom.hudCoins.textContent = String(Math.floor(saveData.coins || 0));

    var meterPct = st.feverTimer > 0 ? Math.min(100, (st.feverTimer / 8.0) * 100) : Math.min(100, st.feverMeter || 0);
    dom.hudFeverFill.style.width = meterPct + '%';

    // Crisp live Boil Energy bar right inside bottom tray!
    var boilVal = Math.max(0, Math.min(100, Math.floor(st.boilMeter || 0)));
    var isFeverFree = (st.feverTimer > 0 || st.mode === 'sandbox');
    if (dom.boilRow) {
      dom.boilRow.classList.toggle('fever-free', isFeverFree);
    }
    if (dom.boilMeterFill) {
      dom.boilMeterFill.style.width = (isFeverFree ? 100 : boilVal) + '%';
    }
    if (dom.boilMeterVal) {
      dom.boilMeterVal.textContent = isFeverFree ? 'MAX' : String(boilVal);
    }

    // Story 50% climax guest dialogue trigger
    if (!climaxShownThisMatch && st.mode === 'story' && st.timeLimit > 0 && st.timeLeft > 0 && st.timeLeft <= st.timeLimit * 0.5) {
      climaxShownThisMatch = true;
      var isHalfClimax = ((root.innerWidth || 390) <= 520 && (root.innerHeight || 844) <= 500);
      if (!isHalfClimax && st.nightGuest && st.nightGuest.climaxLine) {
        showStoryBanner(st.nightGuest.guestName || '', st.nightGuest.climaxLine, st.nightGuest.portraitKey, 3.6);
      }
    }

    // Local 2P P2 boil & cooldown pips
    if (st.mode === 'local_2p') {
      dom.p2Score.textContent = String(Math.floor(st.rivalScore || 0));
      var rBoil = Math.max(0, Math.min(100, Math.floor((typeof st.rivalBoilMeter === 'number') ? st.rivalBoilMeter : (st.rivalStick && st.rivalStick.boilMeter ? st.rivalStick.boilMeter : boilVal))));
      if (dom.p2BoilFill) { dom.p2BoilFill.style.width = rBoil + '%'; }
      var rCds = st.rivalSkillCooldowns || {};
      var p2Btns = dom.p2SkillRow.querySelectorAll('.p2-skill-btn');
      var pi;
      for (pi = 0; pi < p2Btns.length; pi += 1) {
        var pBtn = p2Btns[pi];
        var pSid = pBtn.getAttribute('data-p2skill');
        var pRem = rCds[pSid] || 0;
        var pCdEl = pBtn.querySelector('.p2-skill-cd');
        if (pRem > 0.05) {
          pBtn.classList.add('on-cd');
          pBtn.classList.remove('no-boil');
          if (pCdEl) {
            pCdEl.textContent = Math.ceil(pRem) + 's';
            pCdEl.classList.remove('hidden');
          }
        } else {
          pBtn.classList.remove('on-cd');
          if (pCdEl) { pCdEl.classList.add('hidden'); }
          pBtn.classList.toggle('no-boil', rBoil < 20 && !isFeverFree);
        }
      }
    }

    // Update P1 skill pills cooldown + boil affordability
    var skillEls = dom.skillTray.querySelectorAll('.skill-pill');
    var i;
    var cost = isFeverFree ? 0 : 20;
    for (i = 0; i < skillEls.length; i += 1) {
      var el = skillEls[i];
      var sid = el.getAttribute('data-skill');
      var rem = (st.skillCooldowns && st.skillCooldowns[sid]) ? st.skillCooldowns[sid] : 0;
      var cdEl = el.querySelector('.skill-cd');
      el.classList.toggle('fever-free', isFeverFree && rem <= 0.05);
      if (rem > 0.05) {
        el.classList.remove('ready');
        el.classList.add('on-cd');
        if (cdEl) {
          cdEl.textContent = Math.ceil(rem) + 's';
          cdEl.classList.remove('hidden');
        }
      } else {
        el.classList.remove('on-cd');
        if (cdEl) { cdEl.classList.add('hidden'); }
        if (boilVal >= cost) {
          el.classList.add('ready');
          el.classList.remove('no-boil');
        } else {
          el.classList.remove('ready');
          el.classList.add('no-boil');
        }
      }
    }

    if (getAppPhase() === 'playing' && st.clash && st.clash.active) {
      updateClashDom();
    } else {
      dom.clashOverlay.classList.add('hidden');
    }

    if (forceOrders) {
      buildStoryOrderBar();
    }
  }

  function updateClashDom() {
    if (!engine || getAppPhase() !== 'playing') { return; }
    var st = engine.getState();
    if (!st || !st.clash || !st.clash.active) {
      dom.clashOverlay.classList.add('hidden');
      return;
    }
    dom.clashTitle.textContent = HUD_UI.clashTitle || 'CLASH! TAP ANYWHERE!';
    dom.clashFill.style.width = Math.round(Math.max(0, Math.min(1, st.clash.tug || 0.5)) * 100) + '%';
    var clashBtnLbl = (isCn() && HUD_UI.clashTitle && HUD_UI.clashTitle.length > 5)
      ? HUD_UI.clashTitle.slice(5)
      : 'TAP FAST!';
    dom.btnClashTap.textContent = clashBtnLbl;
    dom.clashOverlay.classList.remove('hidden');
  }

  function updatePauseModal() {
    var st = engine ? engine.getState() : null;
    dom.pauseTitle.textContent = HUD_UI.pause || 'Paused';
    dom.btnPauseClose.textContent = '\u00D7';
    dom.btnResume.textContent = HUD_UI.resume || 'Resume';
    dom.btnRestart.textContent = HUD_UI.restart || 'Restart';
    dom.btnOpenShopPause.textContent = (UI.tabs && UI.tabs.shop) || 'Shop';
    dom.btnBackHome.textContent = HUD_UI.backHome || 'Home';
    dom.pauseStats.innerHTML =
      '<span>' + (HUD_UI.score || 'Score') + ': ' + (st ? st.score : 0) + '</span>' +
      '<span>' + (HUD_UI.coins || 'Coins') + ': ' + (saveData.coins || 0) + '</span>' +
      '<span>' + (HUD_UI.warmth || 'Warmth') + ': ' + (saveData.warmthPoints || 0) + '</span>';
  }

  // ==================== Smart Ingredient Drop & Skills ====================
  function chooseSmartCell(ingredientId) {
    if (!engine) { return 4; }
    var st = engine.getState();
    var ing = findIn(LOC.INGREDIENTS, ingredientId);
    var preferred = [4, 1, 3, 5, 7, 0, 2, 6, 8];
    if (ing && (ing.category === 'simmer_veggies' || ing.idealSec >= 13)) {
      preferred = [0, 2, 6, 8, 1, 3, 5, 7, 4];
    } else if (ing && ing.category === 'bouncy_balls') {
      preferred = [1, 3, 5, 7, 4, 0, 2, 6, 8];
    }
    var counts = [0, 0, 0, 0, 0, 0, 0, 0, 0];
    var i;
    for (i = 0; i < st.items.length; i += 1) {
      var ci = st.items[i].cellIdx;
      if (ci >= 0 && ci <= 8) { counts[ci] += 1; }
    }
    var bestCell = preferred[0];
    var bestCount = 99;
    for (i = 0; i < preferred.length; i += 1) {
      var c = preferred[i];
      if (counts[c] < bestCount) {
        bestCount = counts[c];
        bestCell = c;
      }
    }
    return bestCell;
  }

  function performDrop(side, ingredientId, cellOrPos) {
    if (!engine) { return; }
    if (online.active && !online.isHost) {
      // Send raw Guest coords + mirrorCell:true so sim-core applyRemoteInput flips 8 - cellIdx ONCE cleanly!
      sendRemoteAction({
        type: 'drop',
        side: 'rival',
        ingredientId: ingredientId,
        mirrorCell: true,
        cellIdx: typeof cellOrPos === 'number' ? cellOrPos : undefined,
        x: cellOrPos && typeof cellOrPos === 'object' ? cellOrPos.x : undefined,
        y: cellOrPos && typeof cellOrPos === 'object' ? cellOrPos.y : undefined
      });
      return;
    }
    var res = engine.dropIngredient(side, ingredientId, cellOrPos);
    if (res && res.ok) {
      buildIngredientTray(false);
    }
  }

  function performSkill(side, skillId, cellIdx) {
    if (!engine) { return; }
    safeAudioUnlock();
    var targetCell = (typeof cellIdx === 'number') ? cellIdx : undefined;
    if (online.active && !online.isHost) {
      sendRemoteAction({
        type: 'skill',
        side: 'rival',
        skillId: skillId,
        mirrorCell: true,
        targetCellIdx: targetCell
      });
      return;
    }
    var res = engine.useSkill(side, skillId, targetCell);
    if (!res || !res.ok) {
      if (res && res.reason === 'insufficient_boil') {
        showToast((HUD_UI.fever || 'Boil') + ' 20+');
      }
    }
  }

  function performClashTap(side) {
    if (!engine) { return; }
    if (online.active && !online.isHost) {
      sendRemoteAction({ type: 'clash_tap', side: 'rival' });
      return;
    }
    engine.tapClash(side);
    updateClashDom();
  }

  // ==================== Canvas & Tray Pointer Input (Deadlock-Guarded!) ====================
  function clearDragGhost() {
    if (dragIngState && dragIngState.ghostEl && dragIngState.ghostEl.parentNode) {
      dragIngState.ghostEl.parentNode.removeChild(dragIngState.ghostEl);
    }
    dragIngState = null;
  }

  function resetAllInputState() {
    var pid;
    for (pid in activePointers) {
      if (Object.prototype.hasOwnProperty.call(activePointers, pid)) {
        delete activePointers[pid];
      }
    }
    for (pid in pointerToSide) {
      if (Object.prototype.hasOwnProperty.call(pointerToSide, pid)) {
        delete pointerToSide[pid];
      }
    }
    clearDragGhost();
    kbHoldingCell = false;
    heldKeys = {};
    if (engine) {
      try {
        engine.releaseStick('player');
        if (engine.getState().mode === 'local_2p') {
          engine.releaseStick('rival');
        }
      } catch (e) {}
    }
  }

  function getSideForPoint(mapped) {
    if (!engine) { return 'player'; }
    var st = engine.getState();
    if (st && st.mode === 'local_2p' && mapped && mapped.ny < -0.14) {
      return 'rival';
    }
    return 'player';
  }

  function sendRemoteAction(msg) {
    if (!online.active || !ARENA || typeof ARENA.sendAction !== 'function') { return; }
    try { ARENA.sendAction(msg); } catch (e) {}
  }

  function findItemByUid(st, uid) {
    if (!st || !st.items || uid === null || uid === undefined) { return null; }
    var i;
    for (i = 0; i < st.items.length; i += 1) {
      if (st.items[i] && st.items[i].uid === uid) { return st.items[i]; }
    }
    return null;
  }

  function handleCanvasDown(pointerId, clientX, clientY) {
    if (getAppPhase() !== 'playing' || !engine || !renderer) { return; }
    safeAudioUnlock();
    var mapped = renderer.screenToPot(clientX, clientY);
    var st = engine.getState();

    // Tapping ANYWHERE on the stage during Clash QTE registers a clash tap!
    if (st.clash && st.clash.active) {
      performClashTap(getSideForPoint(mapped));
      return;
    }

    // Side prop quick triggers disabled in Local 2P so P2 cannot accidentally trigger P1 skills!
    if (st.mode !== 'local_2p') {
      if (mapped.onPlum) {
        performSkill('player', 'plum_splash', undefined);
        return;
      }
      if (mapped.onBowl) {
        if (st.skillCooldowns && st.skillCooldowns.garlic_stuff <= 0 && (st.boilMeter >= 20 || st.feverTimer > 0 || st.mode === 'sandbox')) {
          performSkill('player', 'garlic_stuff', undefined);
        } else {
          var sauce = findIn(LOC.SAUCES, st.playerSauceId);
          if (sauce) { showToast(sauce.shortName + ' · ' + sauce.rallyCry); }
        }
        return;
      }
    }

    var side = getSideForPoint(mapped);
    activePointers[pointerId] = { x: clientX, y: clientY };
    pointerToSide[pointerId] = side;

    if (online.active && !online.isHost) {
      sendRemoteAction({ type: 'grab', side: 'rival', mirrorCoords: true, x: mapped.nx, y: mapped.ny });
      return;
    }

    engine.grabOrDip(side, mapped.nx, mapped.ny);
  }

  function updateCanvasHover(clientX, clientY) {
    if (!renderer || !dom.stage || getAppPhase() !== 'playing') { return; }
    var mapped = renderer.screenToPot(clientX, clientY);
    var hc = (mapped && mapped.inPot && typeof mapped.cellIdx === 'number') ? mapped.cellIdx : -1;
    if (hc !== activeHoverCell) {
      activeHoverCell = hc;
      dom.stage.classList.toggle('hover-pot', hc >= 0);
      if (typeof renderer.setHoverCell === 'function') {
        try { renderer.setHoverCell(hc); } catch (e) {}
      }
    }
  }

  function handleCanvasMove(pointerId, clientX, clientY) {
    updateCanvasHover(clientX, clientY);
    if (!activePointers[pointerId] || getAppPhase() !== 'playing' || !engine || !renderer) { return; }
    var side = pointerToSide[pointerId] || 'player';
    var mapped = renderer.screenToPot(clientX, clientY);

    if (online.active && !online.isHost) {
      sendRemoteAction({ type: 'move', side: 'rival', mirrorCoords: true, x: mapped.nx, y: mapped.ny, isDown: true });
      return;
    }

    // Let sim-core cleanly own 7-Up 8-Down dip detection (no duplicate detector in game.js!)
    engine.setStickTarget(side, mapped.nx, mapped.ny, true);
    activePointers[pointerId].x = clientX;
    activePointers[pointerId].y = clientY;
  }

  function handleCanvasUp(pointerId, clientX, clientY) {
    if (!activePointers[pointerId]) { return; }
    var side = pointerToSide[pointerId] || 'player';
    delete activePointers[pointerId];
    delete pointerToSide[pointerId];
    if (!engine) { return; }

    if (online.active && !online.isHost) {
      sendRemoteAction({ type: 'release', side: 'rival' });
      return;
    }

    if (renderer && typeof clientX === 'number' && typeof clientY === 'number') {
      var mapped = renderer.screenToPot(clientX, clientY);
      var st = engine.getState();
      var stick = side === 'rival' ? st.rivalStick : st.playerStick;
      if (mapped.onBowl && stick && stick.heldUid !== null) {
        // Prevent dragging RAW food across the bowl from accidentally harvesting raw!
        var item = findItemByUid(st, stick.heldUid);
        if (item && (item.progress >= 0.72 || item.state === 'crispy' || item.state === 'perfect_crispy')) {
          engine.harvestItem(side, stick.heldUid);
          return;
        }
      }
    }
    engine.releaseStick(side);
  }

  function maybeUnlockAudio() {
    if (!AUDIO || typeof AUDIO.getPlaybackState !== 'function') {
      safeAudioUnlock();
      return;
    }
    try {
      var ps = AUDIO.getPlaybackState();
      if (!ps || ps.ctxState !== 'running') {
        safeAudioUnlock();
      }
    } catch (e) {
      safeAudioUnlock();
    }
  }

  function bindStageInput() {
    var canvas = dom.stage;
    if (!canvas) { return; }

    if (typeof root.PointerEvent === 'function') {
      canvas.addEventListener('pointerdown', function (ev) {
        lastPointerDownMs = Date.now();
        try {
          if (typeof canvas.setPointerCapture === 'function') {
            canvas.setPointerCapture(ev.pointerId);
          }
        } catch (e) {}
        handleCanvasDown(ev.pointerId, ev.clientX, ev.clientY);
      });

      canvas.addEventListener('pointermove', function (ev) {
        handleCanvasMove(ev.pointerId, ev.clientX, ev.clientY);
      });

      canvas.addEventListener('pointerup', function (ev) {
        maybeUnlockAudio();
        handleCanvasUp(ev.pointerId, ev.clientX, ev.clientY);
      });

      canvas.addEventListener('pointercancel', function () {
        resetAllInputState();
      });

      // Mandatory pointer-capture release pairing (deadlock guard)
      canvas.addEventListener('lostpointercapture', function (ev) {
        if (ev && ev.pointerId !== undefined) {
          handleCanvasUp(ev.pointerId);
        } else {
          resetAllInputState();
        }
      });

      canvas.addEventListener('pointerleave', function () {
        activeHoverCell = -1;
        canvas.classList.remove('hover-pot');
        if (renderer && typeof renderer.setHoverCell === 'function') {
          try { renderer.setHoverCell(-1); } catch (e) {}
        }
      });
    } else {
      // Legacy WebView dual-track fallback (no PointerEvent)
      canvas.addEventListener('touchstart', function (ev) {
        lastTouchActionMs = Date.now();
        var i;
        for (i = 0; i < ev.changedTouches.length; i += 1) {
          var tc = ev.changedTouches[i];
          handleCanvasDown('t_' + tc.identifier, tc.clientX, tc.clientY);
        }
      }, { passive: false });

      canvas.addEventListener('touchmove', function (ev) {
        ev.preventDefault();
        var i;
        for (i = 0; i < ev.changedTouches.length; i += 1) {
          var tc = ev.changedTouches[i];
          handleCanvasMove('t_' + tc.identifier, tc.clientX, tc.clientY);
        }
      }, { passive: false });

      canvas.addEventListener('touchend', function (ev) {
        maybeUnlockAudio();
        var i;
        for (i = 0; i < ev.changedTouches.length; i += 1) {
          var tc = ev.changedTouches[i];
          handleCanvasUp('t_' + tc.identifier, tc.clientX, tc.clientY);
        }
      });

      canvas.addEventListener('touchcancel', function () {
        resetAllInputState();
      });

      canvas.addEventListener('mousedown', function (ev) {
        if (Date.now() - lastTouchActionMs < 450) { return; }
        handleCanvasDown('mouse', ev.clientX, ev.clientY);
      });

      root.addEventListener('mousemove', function (ev) {
        if (activePointers.mouse) {
          handleCanvasMove('mouse', ev.clientX, ev.clientY);
        } else {
          updateCanvasHover(ev.clientX, ev.clientY);
        }
      });

      root.addEventListener('mouseup', function (ev) {
        if (activePointers.mouse) {
          handleCanvasUp('mouse', ev.clientX, ev.clientY);
        }
      });
    }

    // Ingredient tray drag-or-tap binding (delegated with closestEl!)
    function startIngDrag(pid, tile, clientX, clientY) {
      var ingId = tile.getAttribute('data-ing');
      var sprKey = tile.getAttribute('data-sprite') || 'tripe_raw';
      if (!ingId) { return; }
      clearDragGhost();
      var ghost = document.createElement('img');
      ghost.src = getSpritePath(sprKey);
      ghost.className = 'drag-ghost';
      ghost.style.left = clientX + 'px';
      ghost.style.top = clientY + 'px';
      document.body.appendChild(ghost);
      dragIngState = {
        pointerId: pid,
        ingredientId: ingId,
        spriteKey: sprKey,
        ghostEl: ghost,
        startX: clientX,
        startY: clientY,
        moved: false
      };
    }

    function moveIngDrag(pid, clientX, clientY) {
      if (!dragIngState || dragIngState.pointerId !== pid) { return; }
      if (Math.abs(clientX - dragIngState.startX) > 10 || Math.abs(clientY - dragIngState.startY) > 10) {
        dragIngState.moved = true;
      }
      if (dragIngState.ghostEl) {
        dragIngState.ghostEl.style.left = clientX + 'px';
        dragIngState.ghostEl.style.top = clientY + 'px';
      }
    }

    function endIngDrag(pid, clientX, clientY) {
      if (!dragIngState || dragIngState.pointerId !== pid) { return; }
      var stDrag = dragIngState;
      clearDragGhost();
      if (getAppPhase() !== 'playing' || !engine) { return; }
      safeAudioUnlock();
      if (stDrag.moved && renderer) {
        var mapped = renderer.screenToPot(clientX, clientY);
        if (mapped && mapped.inPot) {
          performDrop('player', stDrag.ingredientId, mapped.cellIdx);
          return;
        }
      }
      performDrop('player', stDrag.ingredientId, chooseSmartCell(stDrag.ingredientId));
    }

    if (typeof root.PointerEvent === 'function') {
      dom.ingredientTray.addEventListener('pointerdown', function (ev) {
        var tile = closestEl(ev.target, '.ing-tile');
        if (!tile) { return; }
        lastPointerDownMs = Date.now();
        try {
          if (typeof dom.ingredientTray.setPointerCapture === 'function') {
            dom.ingredientTray.setPointerCapture(ev.pointerId);
          }
        } catch (e) {}
        startIngDrag(ev.pointerId, tile, ev.clientX, ev.clientY);
      });
      dom.ingredientTray.addEventListener('pointermove', function (ev) {
        moveIngDrag(ev.pointerId, ev.clientX, ev.clientY);
      });
      dom.ingredientTray.addEventListener('pointerup', function (ev) {
        endIngDrag(ev.pointerId, ev.clientX, ev.clientY);
      });
      dom.ingredientTray.addEventListener('pointercancel', function () {
        clearDragGhost();
      });
      dom.ingredientTray.addEventListener('lostpointercapture', function () {
        if (dragIngState && !dragIngState.moved) {
          lastPointerDownMs = 0;
        }
        clearDragGhost();
      });
      dom.ingredientTray.addEventListener('click', function (ev) {
        // Dedup synthetic click after pointerdown using timestamp (NEVER ev.detail > 0!)
        if (Date.now() - lastPointerDownMs < 400) { return; }
        var tile = closestEl(ev.target, '.ing-tile');
        if (!tile) { return; }
        var ingId = tile.getAttribute('data-ing');
        if (ingId) { performDrop('player', ingId, chooseSmartCell(ingId)); }
      });
    } else {
      dom.ingredientTray.addEventListener('touchstart', function (ev) {
        var tile = closestEl(ev.target, '.ing-tile');
        if (!tile || !ev.changedTouches || !ev.changedTouches.length) { return; }
        lastTouchActionMs = Date.now();
        var tc = ev.changedTouches[0];
        startIngDrag('t_' + tc.identifier, tile, tc.clientX, tc.clientY);
      }, { passive: true });
      dom.ingredientTray.addEventListener('touchmove', function (ev) {
        if (!dragIngState || !ev.changedTouches || !ev.changedTouches.length) { return; }
        var i;
        for (i = 0; i < ev.changedTouches.length; i += 1) {
          var tc = ev.changedTouches[i];
          if (dragIngState.pointerId === 't_' + tc.identifier) {
            if (ev.cancelable) { ev.preventDefault(); }
            moveIngDrag('t_' + tc.identifier, tc.clientX, tc.clientY);
            break;
          }
        }
      }, { passive: false });
      dom.ingredientTray.addEventListener('touchend', function (ev) {
        maybeUnlockAudio();
        if (!dragIngState || !ev.changedTouches || !ev.changedTouches.length) { return; }
        var i;
        for (i = 0; i < ev.changedTouches.length; i += 1) {
          var tc = ev.changedTouches[i];
          if (dragIngState.pointerId === 't_' + tc.identifier) {
            endIngDrag('t_' + tc.identifier, tc.clientX, tc.clientY);
            break;
          }
        }
      });
      dom.ingredientTray.addEventListener('touchcancel', function () {
        clearDragGhost();
      });
      dom.ingredientTray.addEventListener('click', function (ev) {
        if (Date.now() - lastTouchActionMs < 400) { return; }
        var tile = closestEl(ev.target, '.ing-tile');
        if (!tile) { return; }
        var ingId = tile.getAttribute('data-ing');
        if (ingId) { performDrop('player', ingId, chooseSmartCell(ingId)); }
      });
    }

    // Window lifecycle deadlock & audio guards
    root.addEventListener('blur', function () {
      resetAllInputState();
    });

    function handlePageHidden(fromPageHide) {
      isPageHidden = true;
      if (rafId !== null) {
        root.cancelAnimationFrame(rafId);
        rafId = null;
      }
      resetAllInputState();
      if (fromPageHide && AUDIO && typeof AUDIO.suspend === 'function') {
        try { AUDIO.suspend(true); } catch (e) {}
      }
      if (getAppPhase() === 'playing' && !online.active && engine) {
        engine.pause();
        setAppPhase('paused');
      }
    }

    function handlePageVisible() {
      if (document.hidden) { return; }
      isPageHidden = false;
      lastFrameMs = Date.now();
      if (rafId === null) {
        rafId = root.requestAnimationFrame(tick);
      }
    }

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        handlePageHidden(false);
      } else {
        handlePageVisible();
      }
    });
    root.addEventListener('pagehide', function () {
      handlePageHidden(true);
    });
    root.addEventListener('pageshow', function () {
      if (!document.hidden) {
        handlePageVisible();
      }
    });

    // Keyboard input strictly by physical ev.code (IME-proof: works even when ev.key === 'Process'!)
    root.addEventListener('keydown', function (ev) {
      var code = ev.code || '';
      if (!code) { return; }
      heldKeys[code] = true;

      if (code === 'Escape') {
        if (ev.repeat) { return; }
        if (dom.confirmModal && !dom.confirmModal.classList.contains('hidden')) {
          closeConfirm(false);
        } else if (dom.aboutModal && !dom.aboutModal.classList.contains('hidden')) {
          dom.aboutModal.classList.add('hidden');
          syncPausedDraw();
        } else if (dom.muralModal && !dom.muralModal.classList.contains('hidden')) {
          dom.muralModal.classList.add('hidden');
          syncPausedDraw();
        } else if (dom.resultModal && !dom.resultModal.classList.contains('hidden')) {
          returnToTitle();
        } else if (!dom.drawerModal.classList.contains('hidden')) {
          closeDrawer();
        } else if (getAppPhase() === 'playing' && engine) {
          if (!online.active) {
            engine.pause();
            setAppPhase('paused');
          }
        } else if (getAppPhase() === 'paused' && engine) {
          engine.resume();
          setAppPhase('playing');
        }
        return;
      }

      if (getAppPhase() !== 'playing' || !engine) { return; }
      safeAudioUnlock();
      if (ev.repeat) { return; }

      if (code === 'Space') {
        ev.preventDefault();
        var st = engine.getState();
        if (st.clash && st.clash.active) {
          performClashTap('player');
        } else if (online.active && !online.isHost) {
          kbHoldingCell = true;
          sendRemoteAction({ type: 'grab', side: 'rival', mirrorCoords: true, x: kbCursor.x, y: kbCursor.y });
        } else {
          kbHoldingCell = true;
          engine.grabOrDip('player', kbCursor.x, kbCursor.y);
        }
      } else if (code === 'KeyJ' || code === 'ShiftLeft' || code === 'ShiftRight') {
        var stDip = engine.getState();
        if (stDip && stDip.playerStick && stDip.playerStick.heldUid !== null) {
          if (online.active && !online.isHost) {
            sendRemoteAction({ type: 'dip', side: 'rival', itemUid: stDip.playerStick.heldUid });
          } else {
            engine.dipItem('player', stDip.playerStick.heldUid);
          }
        }
      } else if (code === 'Digit1' || code === 'Digit2' || code === 'Digit3' || code === 'Digit4') {
        var idx = Number(code.charAt(5)) - 1;
        var tray = engine.getState().playerTray || [];
        if (tray[idx]) {
          performDrop('player', tray[idx], chooseSmartCell(tray[idx]));
        }
      } else if (code === 'KeyQ') {
        performSkill('player', 'ladle_scoop', undefined);
      } else if (code === 'KeyE') {
        performSkill('player', 'plum_splash', undefined);
      } else if (code === 'KeyR') {
        performSkill('player', 'chili_boil', undefined);
      } else if (code === 'KeyF') {
        performSkill('player', 'garlic_stuff', undefined);
      }
    });

    root.addEventListener('keyup', function (ev) {
      var code = ev.code || '';
      if (code) { delete heldKeys[code]; }
      if (code === 'Space' && getAppPhase() === 'playing' && engine) {
        if (!kbHoldingCell) { return; }
        kbHoldingCell = false;
        if (Object.keys(activePointers).length > 0) { return; }
        if (online.active && !online.isHost) {
          sendRemoteAction({ type: 'release', side: 'rival' });
        } else {
          engine.releaseStick('player');
        }
      }
    });
  }

  function stepKeyboardCursor(dt) {
    if (getAppPhase() !== 'playing' || !engine) { return; }
    var dx = 0;
    var dy = 0;
    if (heldKeys.KeyA || heldKeys.ArrowLeft) { dx -= 1; }
    if (heldKeys.KeyD || heldKeys.ArrowRight) { dx += 1; }
    if (heldKeys.KeyW || heldKeys.ArrowUp) { dy -= 1; }
    if (heldKeys.KeyS || heldKeys.ArrowDown) { dy += 1; }
    if (dx !== 0 || dy !== 0) {
      kbCursor.active = true;
      var spd = 1.65 * dt;
      kbCursor.x = Math.max(-0.95, Math.min(0.95, kbCursor.x + dx * spd));
      kbCursor.y = Math.max(-0.95, Math.min(0.95, kbCursor.y + dy * spd));
      if (online.active && !online.isHost) {
        sendRemoteAction({ type: 'move', side: 'rival', mirrorCoords: true, x: kbCursor.x, y: kbCursor.y, isDown: !!heldKeys.Space });
      } else {
        engine.setStickTarget('player', kbCursor.x, kbCursor.y, !!heldKeys.Space);
      }
    }
  }

  // ==================== Online 1v1 Arena Integration ====================
  function registerOnlineAdapter() {
    if (!hasArena() || typeof ARENA.registerLobbyAdapter !== 'function') { return; }
    ARENA.registerLobbyAdapter({
      gameId: GAME_ID,
      gameTitle: (LOC.meta && LOC.meta.title) || 'Midnight Hotpot: Chopstick Clash',
      gameTitleEn: 'Midnight Hotpot: Chopstick Clash',
      maxPlayers: 2,
      onQuickMatch: function () { startOnlineQuickMatch(); },
      onCreateRoom: function (opts) { startOnlineCreate(opts); },
      onJoinRoom: function (code) { startOnlineJoin(code); }
    });
  }

  function handleMidMatchHostDrop() {
    var phaseNow = getAppPhase();
    // Waiting-room disconnect before match start: return cleanly to lobby/title without forcing AI Brawl!
    if (online.waiting) {
      showToast((UI.lobby && UI.lobby.fallbackNotice) || 'Opponent left');
      leaveOnlineRoom(true);
      returnToTitle();
      return;
    }
    if (online.active && !online.waiting && (phaseNow === 'playing' || phaseNow === 'paused') && engine && typeof engine.convertOnlineToAiBrawl === 'function') {
      online.active = false;
      online.waiting = false;
      online.rematchPending = false;
      online.roomCode = '';
      dom.onlineRoomChip.classList.add('hidden');
      if (ARENA && typeof ARENA.leave === 'function') {
        try { ARENA.leave(); } catch (e) {}
      }
      if (phaseNow === 'paused') {
        engine.resume();
        setAppPhase('playing');
      }
      engine.convertOnlineToAiBrawl({ rivalId: selectedRivalId });
      document.body.setAttribute('data-mode', 'brawl');
      return;
    }
    showToast((UI.lobby && UI.lobby.fallbackNotice) || 'Opponent left');
    leaveOnlineRoom(true);
    if (phaseNow === 'playing' || phaseNow === 'paused') {
      returnToTitle();
    }
  }

  function handleOnlineRematchOrLobby() {
    if (online.active && ARENA && typeof ARENA.requestRematch === 'function') {
      var sent = false;
      try { sent = !!ARENA.requestRematch(); } catch (e) {}
      if (sent) {
        online.rematchPending = true;
        showToast((UI.lobby && UI.lobby.waitingRival) || 'Waiting for opponent...', { force: true });
        return;
      }
    }
    leaveOnlineRoom(true);
    if (hasArena()) {
      returnToTitle();
      ARENA.openLobby();
    } else {
      startMatch('brawl', { rivalId: selectedRivalId });
    }
  }

  function makeArenaCallbacks(isHostDefault) {
    return {
      maxPlayers: 2,
      gameTitle: (LOC.meta && LOC.meta.title) || 'Midnight Hotpot: Chopstick Clash',
      onQueued: function () {
        online.waiting = true;
        showToast((UI.lobby && UI.lobby.connecting) || 'Matching...');
      },
      onQuietQueue: function () {
        showToast((UI.lobby && UI.lobby.fallbackNotice) || 'Switched to AI Rival');
        leaveOnlineRoom(true);
        startMatch('brawl', { rivalId: selectedRivalId });
      },
      onFallback: function () {
        showToast((UI.lobby && UI.lobby.fallbackNotice) || 'Switched to AI Rival');
        leaveOnlineRoom(true);
        startMatch('brawl', { rivalId: selectedRivalId });
      },
      onWaiting: function (msg) {
        online.active = true;
        online.waiting = true;
        online.isHost = true;
        online.roomCode = (msg && msg.roomCode) || online.roomCode;
        startMatch('online_1v1', { isHost: true });
        updateOnlineChip((UI.lobby && UI.lobby.waitingRival) || ('Room ' + online.roomCode));
      },
      onRoomJoined: function (msg) {
        online.active = true;
        online.isHost = false;
        online.waiting = false;
        online.roomCode = (msg && msg.roomCode) || online.roomCode;
        startMatch('online_1v1', { isHost: false });
        updateOnlineChip(fmt((UI.lobby && UI.lobby.roomReady) || '{code}', { code: online.roomCode }));
      },
      onMatchStart: function (msg) {
        online.active = true;
        online.waiting = false;
        online.rematchPending = false;
        online.isHost = msg ? (msg.hostSeat === msg.mySeat) : isHostDefault;
        startMatch('online_1v1', { isHost: online.isHost });
        updateOnlineChip(fmt((UI.lobby && UI.lobby.roomReady) || '{code}', { code: online.roomCode }));
      },
      onRematchOffer: function () {
        showToast((UI.lobby && UI.lobby.waitingRival) || 'Rematch requested!', { force: true });
      },
      onRematchStart: function (msg) {
        online.active = true;
        online.waiting = false;
        online.rematchPending = false;
        if (msg && msg.hostSeat !== undefined && msg.mySeat !== undefined) {
          online.isHost = (msg.hostSeat === msg.mySeat);
        }
        startMatch('online_1v1', { isHost: online.isHost });
        updateOnlineChip(fmt((UI.lobby && UI.lobby.roomReady) || '{code}', { code: online.roomCode }));
      },
      onAction: function (msg) {
        if (online.isHost && engine && msg && msg.payload) {
          engine.applyRemoteInput(msg.payload);
        }
      },
      onStateSync: function (msg) {
        if (!online.isHost && engine && msg && msg.snapshot) {
          engine.applySyncSnapshot(msg.snapshot, { mirror: true });
          buildIngredientTray(false);
        }
      },
      onPlayerLeft: function () {
        handleMidMatchHostDrop();
      },
      onDisconnect: function () {
        if (online.active) {
          handleMidMatchHostDrop();
        }
      },
      onError: function (err) {
        showToast((err && err.message) || ((UI.lobby && UI.lobby.fallbackNotice) || 'Error'));
        if (getAppPhase() === 'title' || online.waiting) {
          leaveOnlineRoom(true);
        }
      }
    };
  }

  function startOnlineQuickMatch() {
    if (!hasArena()) {
      startMatch('local_2p');
      return;
    }
    safeAudioUnlock();
    closeAllModals();
    ARENA.quickMatch(GAME_ID, makeArenaCallbacks(true));
  }

  function startOnlineCreate(opts) {
    if (!hasArena()) {
      startMatch('local_2p');
      return;
    }
    safeAudioUnlock();
    closeAllModals();
    var code = ARENA.createRoom(GAME_ID, makeArenaCallbacks(true));
    online.roomCode = code || '';
    online.active = true;
    online.isHost = true;
    online.waiting = true;
    if (opts && opts.isPublic === false) {
      updateOnlineChip(online.roomCode);
    }
  }

  function startOnlineJoin(code) {
    if (!hasArena()) {
      startMatch('local_2p');
      return;
    }
    safeAudioUnlock();
    closeAllModals();
    online.roomCode = code || '';
    online.active = true;
    online.isHost = false;
    ARENA.joinRoom(GAME_ID, code, makeArenaCallbacks(false));
  }

  function leaveOnlineRoom(silent) {
    online.active = false;
    online.waiting = false;
    online.rematchPending = false;
    online.roomCode = '';
    online.isHost = true;
    dom.onlineRoomChip.classList.add('hidden');
    if (ARENA && typeof ARENA.leave === 'function') {
      try { ARENA.leave(); } catch (e) {}
    }
    if (!silent) { returnToTitle(); }
  }

  function updateOnlineChip(text) {
    var tStr = String(text || '');
    var prefix = (online.roomCode && tStr.indexOf(online.roomCode) === -1) ? (online.roomCode + ' · ') : '';
    dom.onlineChipText.textContent = prefix + tStr;
    dom.btnOnlineLeave.textContent = '\u00D7';
    dom.onlineRoomChip.classList.remove('hidden');
  }

  // ==================== Modals & 5 Meta Drawers ====================
  function closeAllModals() {
    dom.drawerModal.classList.add('hidden');
    dom.pauseModal.classList.add('hidden');
    dom.resultModal.classList.add('hidden');
    if (dom.muralModal) { dom.muralModal.classList.add('hidden'); }
    if (dom.aboutModal) { dom.aboutModal.classList.add('hidden'); }
    if (dom.confirmModal) { dom.confirmModal.classList.add('hidden'); }
    activeDrawer = '';
    syncPausedDraw();
  }

  function closeDrawer() {
    dom.drawerModal.classList.add('hidden');
    activeDrawer = '';
    if (getAppPhase() === 'paused' && dom.pauseModal) {
      dom.pauseModal.classList.remove('hidden');
    }
    syncPausedDraw();
  }

  function openMuralModal() {
    if (!dom.muralModal) { return; }
    resetAllInputState();
    safeAudioUnlock();
    safeSfx('sfx_bell_customer', { gain: 0.78 });
    var mr = LOC.MURAL_REUNION || {};
    var mural = SIM && SIM.Save && SIM.Save.getMuralStatus ? SIM.Save.getMuralStatus(saveData, LOC) : { done: 0, total: 10, pieces: [] };
    dom.muralModalTitle.textContent = mr.title || t('muralView', 'Grand Reunion Mural');
    dom.btnMuralClose.textContent = '\u00D7';

    var allDone = (mural.done >= mural.total && mural.total > 0);
    dom.muralEndingBox.innerHTML =
      '<div class="mural-ending-title">' + (allDone ? (mr.unlockedEndingTitle || '') : fmt(HUD_UI.muralProgress || '{done}/{total}', { done: mural.done, total: mural.total })) + '</div>' +
      '<div class="mural-ending-quote">' + (allDone ? (mr.unlockedEndingQuote || '') : (mr.subtitle || '')) + '</div>';

    var gridHtml = '';
    var i;
    for (i = 0; i < mural.pieces.length; i += 1) {
      var pc = mural.pieces[i];
      var tileLbl = fmt((mr && mr.tileLabel) || t('hud.muralTilePrefix', 'N{n}'), { n: pc.night });
      gridHtml += '<div class="mural-tile' + (pc.unlocked ? ' lit' : '') + '">' + tileLbl + (pc.unlocked ? ' \u2605' : '') + '</div>';
    }
    dom.muralPiecesGrid.innerHTML = gridHtml;
    dom.muralModal.classList.remove('hidden');
    syncPausedDraw();
  }

  function openAboutModal() {
    if (!dom.aboutModal) { return; }
    resetAllInputState();
    safeAudioUnlock();
    safeSfx('sfx_ui_wood_tap', { gain: 0.65 });
    var cr = UI.credits || {};
    dom.aboutTitle.textContent = cr.title || 'About & Credits';
    dom.btnAboutClose.textContent = '\u00D7';
    var items = cr.items || [];
    var musicHtml = '';
    var sfxHtml = '';
    var i;
    for (i = 0; i < items.length; i += 1) {
      if (i < 4) {
        musicHtml += '<li>' + items[i] + '</li>';
      } else {
        sfxHtml += '<li>' + items[i] + '</li>';
      }
    }
    var sfxBlock = sfxHtml
      ? ('<div class="card-desc" style="font-weight:800;color:#ffe07c;margin:10px 0 4px;">' + (cr.sfxTitle || 'Sound Effects') + '</div><ul class="credits-list">' + sfxHtml + '</ul>')
      : '';
    dom.aboutBody.innerHTML =
      '<div class="champ-banner">' + t('title', 'Midnight Hotpot: Chopstick Clash') + ' · v' + GAME_VERSION + '</div>' +
      '<div class="card-desc" style="font-weight:800;color:#ffe07c;margin-bottom:4px;">' + (cr.musicTitle || 'Music Licenses') + '</div>' +
      '<ul class="credits-list">' + musicHtml + '</ul>' +
      sfxBlock;
    dom.aboutModal.classList.remove('hidden');
    syncPausedDraw();
  }

  function fetchLeaderboardIfNeeded(forceReload) {
    var br = getBridge();
    if (!isLeaderboardSupported || isLbTabHiddenByApi || !br || typeof br.loadLeaderboard !== 'function') { return; }
    if (leaderboardLoading && !forceReload) { return; }
    leaderboardLoading = true;
    try {
      var p = br.loadLeaderboard(leaderboardBoard, leaderboardPeriod);
      if (p && typeof p.then === 'function') {
        p.then(function (res) {
          leaderboardLoading = false;
          if (res && res.hidden === true) {
            isLeaderboardSupported = false;
            isLbTabHiddenByApi = true;
            activeDrawerTab = 'ladder';
            leaderboardRows = [];
            leaderboardRetrying = false;
            if (activeDrawer === 'rivals') { renderRivalsDrawer(); }
            return;
          }
          if (res && res.retrying === true) {
            leaderboardRetrying = true;
            leaderboardRows = [];
            if (activeDrawer === 'rivals' && activeDrawerTab === 'leaderboard') { renderRivalsDrawer(); }
            return;
          }
          leaderboardRetrying = false;
          if (res && res.ok) {
            leaderboardRows = res.list || res.items || res.rows || [];
            leaderboardMyRank = res.myRank || res.mine || null;
          } else {
            leaderboardRows = [];
          }
          if (activeDrawer === 'rivals' && activeDrawerTab === 'leaderboard') {
            renderRivalsDrawer();
          }
        }, function () {
          leaderboardLoading = false;
          leaderboardRetrying = false;
          leaderboardRows = [];
          if (activeDrawer === 'rivals' && activeDrawerTab === 'leaderboard') {
            renderRivalsDrawer();
          }
        });
      } else {
        leaderboardLoading = false;
      }
    } catch (e) {
      leaderboardLoading = false;
    }
  }

  function openDrawer(name, tab) {
    resetAllInputState();
    safeAudioUnlock();
    safeSfx('sfx_ui_wood_tap', { gain: 0.7 });
    activeDrawer = name;
    dom.btnDrawerClose.textContent = '\u00D7';
    dom.drawerBody.scrollTop = 0;

    if (name === 'rivals') {
      activeDrawerTab = tab || 'ladder';
      dom.drawerTitle.textContent = (UI.tabs && UI.tabs.rivals) || 'Rivals';
      dom.drawerSubBadge.textContent = (saveData.bestRankCleared || 0) + '/12';
      var showLb = (isLeaderboardSupported === true && !isLbTabHiddenByApi);
      dom.drawerTabs.classList.toggle('hidden', !showLb);
      renderRivalsDrawer();
    } else if (name === 'story') {
      var curAct = Math.ceil((saveData.storyNight || 1) / 10);
      activeDrawerTab = tab || String(Math.max(1, Math.min(10, curAct)));
      dom.drawerTitle.textContent = (UI.tabs && UI.tabs.story) || '100 Nights';
      dom.drawerSubBadge.textContent = (saveData.maxNightCleared || 0) + '/100';
      dom.drawerTabs.classList.remove('hidden');
      renderStoryDrawer();
    } else if (name === 'shop') {
      activeDrawerTab = tab || 'broths';
      dom.drawerTitle.textContent = (UI.tabs && UI.tabs.shop) || 'Shop';
      dom.drawerSubBadge.textContent = String(saveData.coins || 0);
      dom.drawerTabs.classList.remove('hidden');
      renderShopDrawer();
    } else if (name === 'codex') {
      activeDrawerTab = tab || 'all';
      dom.drawerTitle.textContent = (UI.tabs && UI.tabs.codex) || 'Codex';
      var disc = 0;
      var k;
      for (k in saveData.discoveredIngredients) {
        if (Object.prototype.hasOwnProperty.call(saveData.discoveredIngredients, k)) { disc += 1; }
      }
      dom.drawerSubBadge.textContent = disc + '/48';
      dom.drawerTabs.classList.remove('hidden');
      renderCodexDrawer();
    } else if (name === 'achievements') {
      activeDrawerTab = tab || 'all';
      dom.drawerTitle.textContent = (UI.tabs && UI.tabs.achievements) || 'Trophies';
      var unl = 0;
      var ak;
      for (ak in saveData.achievements) {
        if (Object.prototype.hasOwnProperty.call(saveData.achievements, ak) && saveData.achievements[ak] && saveData.achievements[ak].unlocked) {
          unl += 1;
        }
      }
      dom.drawerSubBadge.textContent = unl + '/36';
      dom.drawerTabs.classList.remove('hidden');
      renderAchievementsDrawer();
    }

    if (getAppPhase() === 'paused' && dom.pauseModal) {
      dom.pauseModal.classList.add('hidden');
    }
    dom.drawerModal.classList.remove('hidden');
    syncPausedDraw();
  }

  function renderTabs(items, currentId) {
    dom.drawerTabs.innerHTML = '';
    var i;
    for (i = 0; i < items.length; i += 1) {
      var it = items[i];
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'dtab' + (String(it.id) === String(currentId) ? ' active' : '');
      b.setAttribute('data-dtab', String(it.id));
      b.textContent = it.label;
      dom.drawerTabs.appendChild(b);
    }
  }

  function formatMyRankBanner(mine) {
    if (!mine) { return ''; }
    var st = String(mine.status || '').toUpperCase();
    var scoreVal = (mine.score !== undefined && mine.score !== null) ? mine.score : (saveData.bestScore || 0);
    if (st === 'OVER_LIMIT') {
      return t('leaderboard.overLimit', '500+') + ' · ' + scoreVal;
    }
    if (st === 'NO_SCORE') {
      return t('leaderboard.noScore', 'No score yet');
    }
    if (st === 'NOT_PARTICIPATING') {
      return t('leaderboard.notParticipating', 'Not ranked');
    }
    if (st === 'EXACT' || Number(mine.rank || 0) > 0) {
      return '#' + (mine.rank || '-') + ' · ' + scoreVal;
    }
    return '';
  }

  function renderRivalsDrawer() {
    var showLb = (isLeaderboardSupported === true && !isLbTabHiddenByApi);
    dom.drawerTabs.classList.toggle('hidden', !showLb);
    if (showLb) {
      renderTabs([
        { id: 'ladder', label: (UI.tabs && UI.tabs.rivals) || 'Rivals' },
        { id: 'leaderboard', label: 'Top-100' }
      ], activeDrawerTab || 'ladder');
    } else if (activeDrawerTab === 'leaderboard') {
      activeDrawerTab = 'ladder';
    }

    var body = dom.drawerBody;
    body.innerHTML = '';

    if (activeDrawerTab === 'leaderboard' && showLb) {
      // Compact Board (1..5) & Period (day/week/all) filter chips
      var lbUi = UI.leaderboard || {};
      var boardLabels = (lbUi.boards && lbUi.boards.length === 5)
        ? lbUi.boards
        : [
            HUD_UI.bestScore || 'Score',
            HUD_UI.dailySeedLabel || 'Daily',
            (UI.tabs && UI.tabs.story) || 'Night',
            (UI.tabs && UI.tabs.rivals) || 'Rank',
            HUD_UI.warmth || 'Warmth'
          ];
      var periodDefs = [
        { id: 'day', label: (lbUi.periods && lbUi.periods.day) || 'Day' },
        { id: 'week', label: (lbUi.periods && lbUi.periods.week) || 'Week' },
        { id: 'all', label: (lbUi.periods && lbUi.periods.all) || 'All' }
      ];
      var filtersWrap = document.createElement('div');
      filtersWrap.className = 'lb-filters';
      var bRow = document.createElement('div');
      bRow.className = 'lb-filter-row';
      var bi;
      for (bi = 0; bi < 5; bi += 1) {
        var bBtn = document.createElement('button');
        bBtn.type = 'button';
        bBtn.className = 'lb-chip' + (leaderboardBoard === (bi + 1) ? ' active' : '');
        bBtn.setAttribute('data-lb-board', String(bi + 1));
        bBtn.textContent = String(boardLabels[bi] || ('B' + (bi + 1)));
        bRow.appendChild(bBtn);
      }
      filtersWrap.appendChild(bRow);
      var pRow = document.createElement('div');
      pRow.className = 'lb-filter-row';
      var pi;
      for (pi = 0; pi < periodDefs.length; pi += 1) {
        var pBtn = document.createElement('button');
        pBtn.type = 'button';
        pBtn.className = 'lb-chip' + (leaderboardPeriod === periodDefs[pi].id ? ' active' : '');
        pBtn.setAttribute('data-lb-period', periodDefs[pi].id);
        pBtn.textContent = String(periodDefs[pi].label);
        pRow.appendChild(pBtn);
      }
      filtersWrap.appendChild(pRow);
      body.appendChild(filtersWrap);

      if (leaderboardRows === null) {
        var loading = document.createElement('div');
        loading.className = 'champ-banner';
        loading.textContent = (UI.lobby && UI.lobby.connecting) || 'Loading...';
        body.appendChild(loading);
        fetchLeaderboardIfNeeded(false);
        return;
      }
      if (leaderboardRetrying) {
        var retryEl = document.createElement('div');
        retryEl.className = 'champ-banner';
        retryEl.textContent = t('leaderboard.retrying', (UI.lobby && UI.lobby.connecting) || 'Syncing leaderboard...');
        body.appendChild(retryEl);
        return;
      }
      var myRankText = formatMyRankBanner(leaderboardMyRank);
      if (myRankText) {
        var mr = document.createElement('div');
        mr.className = 'champ-banner';
        mr.textContent = myRankText;
        body.appendChild(mr);
      }
      if (!leaderboardRows.length) {
        var statsGrid = document.createElement('div');
        statsGrid.className = 'lb-stats-grid';
        var endlessVal = (saveData.endlessBestWave && saveData.endlessBestWave > 0)
          ? fmt(t('hud.waveShort', 'W{wave}'), { wave: saveData.endlessBestWave })
          : String(Math.floor(saveData.endlessBest || 0));
        var dailyClearCount = saveData.dailyBest ? Object.keys(saveData.dailyBest).length : Math.floor(saveData.dailyClears || 0);
        var personalStats = [
          { val: String(Math.floor(saveData.bestScore || 0)), lbl: HUD_UI.bestScore || 'Best Score' },
          { val: endlessVal, lbl: t('endlessMode', 'Endless') },
          { val: String(saveData.maxNightCleared || 0) + '/100', lbl: (UI.tabs && UI.tabs.story) || 'Story' },
          { val: String(dailyClearCount), lbl: HUD_UI.dailySeedLabel || 'Daily' }
        ];
        var si;
        for (si = 0; si < personalStats.length; si += 1) {
          var sCard = document.createElement('div');
          sCard.className = 'lb-stat-card';
          var sInner = document.createElement('div');
          sInner.className = 'lb-stat-inner';
          var sBold = document.createElement('b');
          sBold.textContent = personalStats[si].val;
          var sLbl = document.createElement('span');
          sLbl.textContent = personalStats[si].lbl;
          sInner.appendChild(sBold);
          sInner.appendChild(sLbl);
          sCard.appendChild(sInner);
          statsGrid.appendChild(sCard);
        }
        body.appendChild(statsGrid);
        var hint = document.createElement('div');
        hint.className = 'lb-empty-hint';
        hint.textContent = (UI.poster && UI.poster.footerCallout) || 'Play a match to post your score!';
        body.appendChild(hint);
        return;
      }
      var li;
      for (li = 0; li < leaderboardRows.length; li += 1) {
        var row = leaderboardRows[li] || {};
        var isSelf = !!(row.isSelf || row.isMe);
        var div = document.createElement('div');
        div.className = 'lb-row' + (isSelf ? ' me' : '');

        var rSpan = document.createElement('span');
        rSpan.className = 'lb-rank';
        rSpan.textContent = '#' + (row.rank || (li + 1));
        div.appendChild(rSpan);

        var avUrl = typeof row.avatar === 'string' ? row.avatar.trim() : '';
        if (avUrl.length > 8 && avUrl.slice(0, 6).toLowerCase() === 'https:' && avUrl.charAt(6) === '/' && avUrl.charAt(7) === '/' && !/["'<>\s]/.test(avUrl)) {
          var av = document.createElement('img');
          av.className = 'lb-avatar';
          av.alt = '';
          av.referrerPolicy = 'no-referrer';
          av.loading = 'lazy';
          av.onerror = function () { if (this.parentNode) { this.parentNode.removeChild(this); } };
          av.src = avUrl;
          div.appendChild(av);
        }

        var nSpan = document.createElement('span');
        nSpan.className = 'lb-nick';
        nSpan.textContent = String(row.nickname || row.name || ('#' + (li + 1)));
        div.appendChild(nSpan);

        var scSpan = document.createElement('span');
        scSpan.className = 'lb-score';
        scSpan.textContent = String(row.score || 0);
        div.appendChild(scSpan);

        body.appendChild(div);
      }
      return;
    }

    if (currentChampion && currentChampion.ok) {
      var cb = document.createElement('div');
      cb.className = 'champ-banner';
      cb.textContent = '#1 ' + currentChampion.nickname + ' · ' + currentChampion.score + (currentChampion.scoreNote ? (' (' + currentChampion.scoreNote + ')') : '');
      body.appendChild(cb);
    }
    var rivals = LOC.RIVALS || [];
    var i;
    for (i = 0; i < rivals.length; i += 1) {
      var r = rivals[i];
      var cleared = !!(saveData.defeatedRivals && saveData.defeatedRivals[String(r.id)]);
      var unlocked = (r.id === 1) || cleared || r.id <= ((saveData.bestRankCleared || 0) + 1);

      var card = document.createElement('div');
      card.className = 'item-card' + (cleared ? ' owned' : (unlocked ? '' : ' locked'));
      var img = document.createElement('img');
      img.className = 'card-thumb';
      img.src = getSpritePath(r.portraitKey || 'rival_smug');
      img.alt = r.name;

      var info = document.createElement('div');
      info.className = 'card-info';
      info.innerHTML =
        '<div class="card-title-row"><span class="card-title">#' + r.id + ' ' + r.name + '</span>' +
        '<span class="card-tag' + (cleared ? ' jade' : '') + '">' + r.rankTitle + '</span></div>' +
        '<div class="card-desc">' + r.introLine + '</div>' +
        '<div class="card-meta">+' + r.rewardCoins + ' ' + (HUD_UI.coins || '') + (cleared ? ' · \u2605' : '') + '</div>';

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'card-act ' + (unlocked ? 'btn-primary' : 'btn-locked');
      btn.disabled = !unlocked;
      btn.setAttribute('data-rival-go', String(r.id));
      btn.textContent = unlocked ? (cleared ? (HUD_UI.restart || 'Rematch') : (UI.playNow || 'Fight')) : (HUD_UI.locked || 'Locked');

      card.appendChild(img);
      card.appendChild(info);
      card.appendChild(btn);
      body.appendChild(card);
    }
  }

  function renderStoryDrawer() {
    var acts = LOC.NIGHT_ACTS || [];
    var tabItems = [];
    var i;
    for (i = 0; i < acts.length; i += 1) {
      tabItems.push({ id: String(acts[i].act), label: acts[i].rangeStart + '-' + acts[i].rangeEnd });
    }
    renderTabs(tabItems, activeDrawerTab);

    var body = dom.drawerBody;
    body.innerHTML = '';

    // Sleek 1-line Reunion Mural launcher card opening real mural artwork modal!
    var mural = SIM && SIM.Save && SIM.Save.getMuralStatus ? SIM.Save.getMuralStatus(saveData, LOC) : { done: 0, total: 10, pieces: [] };
    var mc = document.createElement('div');
    mc.className = 'mural-card';
    mc.innerHTML =
      '<div class="mural-card-info"><div class="mural-title">' + fmt(HUD_UI.muralProgress || 'Mural {done}/{total}', { done: mural.done, total: mural.total }) + '</div>' +
      '<div class="card-desc">' + ((LOC.MURAL_REUNION && LOC.MURAL_REUNION.subtitle) || '') + '</div></div>';
    var mBtn = document.createElement('button');
    mBtn.type = 'button';
    mBtn.className = 'card-act btn-jade';
    mBtn.setAttribute('data-open-mural', '1');
    mBtn.textContent = t('muralView', 'View Mural');
    mc.appendChild(mBtn);
    body.appendChild(mc);

    var actNum = Number(activeDrawerTab) || 1;
    var actObj = acts[actNum - 1] || acts[0];
    if (actObj) {
      var ah = document.createElement('div');
      ah.className = 'champ-banner';
      ah.textContent = actObj.title + ' · ' + actObj.seasonMood;
      body.appendChild(ah);
    }

    var startN = actObj ? actObj.rangeStart : 1;
    var endN = actObj ? actObj.rangeEnd : 10;
    var n;
    for (n = startN; n <= endN; n += 1) {
      var guest = (SIM && typeof SIM.resolveNightGuest === 'function') ? SIM.resolveNightGuest(n, LOC) : null;
      var unlocked = n <= Math.max(1, saveData.storyNight || 1, (saveData.maxNightCleared || 0) + 1);
      var stars = Number((saveData.nightStars && saveData.nightStars[String(n)]) || 0);
      var isMercy = SIM && SIM.isMercyNight ? SIM.isMercyNight(n) : (n % 10 === 0);
      var mercyDone = !!(saveData.mercyChoices && (saveData.mercyChoices[n] || saveData.mercyChoices[String(n)]));

      var card = document.createElement('div');
      card.className = 'item-card' + (stars > 0 ? ' owned' : (unlocked ? '' : ' locked'));
      var img = document.createElement('img');
      img.className = 'card-thumb';
      img.src = getSpritePath((guest && guest.portraitKey) || (isMercy ? 'diner_happy' : 'diner_warm'));
      img.alt = 'N' + n;

      var info = document.createElement('div');
      info.className = 'card-info';
      var titleText = (HUD_UI.nightPrefix || '') + n + (HUD_UI.nightSuffix || '') + (guest && guest.guestName ? (' · ' + guest.guestName) : '');
      var descText = (guest && guest.introLine) ? guest.introLine : ((actObj && actObj.summary) || '');
      var tagHtml = '';
      if (isMercy) {
        tagHtml = '<span class="card-tag' + (mercyDone ? ' jade' : '') + '">' + (mercyDone ? '\u2665 ' : '') + t('mercy.badge', 'Mercy') + '</span>';
      }
      var starStr = '';
      if (stars > 0) {
        starStr = ' \u2605';
        if (stars >= 2) { starStr += '\u2605'; }
        if (stars >= 3) { starStr += '\u2605'; }
      }
      info.innerHTML =
        '<div class="card-title-row"><span class="card-title">' + titleText + starStr + '</span>' + tagHtml + '</div>' +
        '<div class="card-desc">' + descText + '</div>';

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'card-act ' + (unlocked ? 'btn-primary' : 'btn-locked');
      btn.disabled = !unlocked;
      btn.setAttribute('data-night-go', String(n));
      btn.textContent = unlocked ? (UI.playNow || 'Play') : (HUD_UI.locked || 'Locked');

      card.appendChild(img);
      card.appendChild(info);
      card.appendChild(btn);
      body.appendChild(card);
    }
  }

  function renderShopDrawer() {
    var stTabs = UI.shopTabs || {};
    var tabDefs = [
      { id: 'broths', label: stTabs.broths || HUD_UI.brothLabel || 'Broths' },
      { id: 'chopsticks', label: stTabs.chopsticks || 'Chopsticks' },
      { id: 'sauces', label: stTabs.sauces || 'Sauces' },
      { id: 'decors', label: stTabs.decors || 'Decors' }
    ];
    renderTabs(tabDefs, activeDrawerTab);
    dom.drawerSubBadge.textContent = (HUD_UI.coins || '') + ' ' + (saveData.coins || 0);

    var body = dom.drawerBody;
    body.innerHTML = '';
    var coins = saveData.coins || 0;
    var unlockedMaxNight = (saveData.maxNightCleared || 0) + 1;
    var i;

    function shopBtnClass(owned, eq, reqNight, cost) {
      if (eq) { return 'btn-jade'; }
      if (owned) { return 'btn-brass'; }
      if (reqNight > unlockedMaxNight) { return 'btn-locked'; }
      if (coins < cost) { return 'btn-unaffordable'; }
      return 'btn-primary';
    }

    function shopBtnText(owned, eq, reqNight, cost, eqLabel, ownLabel) {
      if (eq) { return eqLabel || HUD_UI.equipped || 'Active'; }
      if (owned) { return ownLabel || HUD_UI.equip || 'Equip'; }
      if (reqNight > unlockedMaxNight) { return fmt(HUD_UI.unlockAtNight || 'N{n}', { n: reqNight }); }
      return String(cost);
    }

    if (activeDrawerTab === 'broths') {
      var broths = LOC.BROTHS || [];
      for (i = 0; i < broths.length; i += 1) {
        var b = broths[i];
        var owned = arrHas(saveData.unlockedBroths, b.id);
        var eq = (saveData.equippedBroth === b.id);
        var reqN = b.unlockNight || 1;
        var card = document.createElement('div');
        card.className = 'item-card' + (eq ? ' equipped' : (owned ? ' owned' : (reqN > unlockedMaxNight ? ' locked' : '')));
        var img = document.createElement('img');
        img.className = 'card-thumb broth';
        img.src = getBrothPath(b.textureKey);
        img.alt = b.name;
        var lockBadge = (!owned && reqN > unlockedMaxNight) ? ('<span class="card-tag lock">' + fmt(HUD_UI.unlockAtNight || 'N{n}', { n: reqN }) + '</span>') : '';
        var info = document.createElement('div');
        info.className = 'card-info';
        info.innerHTML =
          '<div class="card-title-row"><span class="card-title">' + b.name + '</span><span class="card-tag">' + b.region + '</span>' + lockBadge + '</div>' +
          '<div class="card-desc">' + b.signatureTrait + '</div>' +
          '<div class="card-meta">' + b.aromaTag + '</div>';
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'card-act ' + shopBtnClass(owned, eq, reqN, b.cost);
        btn.setAttribute('data-shop-broth', b.id);
        btn.textContent = shopBtnText(owned, eq, reqN, b.cost);
        card.appendChild(img);
        card.appendChild(info);
        card.appendChild(btn);
        body.appendChild(card);
      }
    } else if (activeDrawerTab === 'chopsticks') {
      var chops = LOC.CHOPSTICKS || [];
      for (i = 0; i < chops.length; i += 1) {
        var c = chops[i];
        var cOwned = arrHas(saveData.unlockedChopsticks, c.id);
        var cEq = (saveData.equippedChopstick === c.id);
        var cReqN = c.unlockNight || 1;
        var cc = document.createElement('div');
        cc.className = 'item-card' + (cEq ? ' equipped' : (cOwned ? ' owned' : (cReqN > unlockedMaxNight ? ' locked' : '')));
        var cImg = document.createElement('img');
        cImg.className = 'card-thumb';
        cImg.src = getSpritePath(c.spriteKey);
        cImg.alt = c.name;
        var cLockBadge = (!cOwned && cReqN > unlockedMaxNight) ? ('<span class="card-tag lock">' + fmt(HUD_UI.unlockAtNight || 'N{n}', { n: cReqN }) + '</span>') : '';
        var cInfo = document.createElement('div');
        cInfo.className = 'card-info';
        cInfo.innerHTML =
          '<div class="card-title-row"><span class="card-title">' + c.name + '</span><span class="card-tag">+' + c.clashPower + '</span>' + cLockBadge + '</div>' +
          '<div class="card-desc">' + c.traitShort + '</div>' +
          '<div class="card-meta">' + c.loreLine + '</div>';
        var cBtn = document.createElement('button');
        cBtn.type = 'button';
        cBtn.className = 'card-act ' + shopBtnClass(cOwned, cEq, cReqN, c.cost);
        cBtn.setAttribute('data-shop-chop', c.id);
        cBtn.textContent = shopBtnText(cOwned, cEq, cReqN, c.cost);
        cc.appendChild(cImg);
        cc.appendChild(cInfo);
        cc.appendChild(cBtn);
        body.appendChild(cc);
      }
    } else if (activeDrawerTab === 'sauces') {
      var sauces = LOC.SAUCES || [];
      for (i = 0; i < sauces.length; i += 1) {
        var s = sauces[i];
        var sEq = (saveData.equippedSauce === s.id);
        var sc = document.createElement('div');
        sc.className = 'item-card' + (sEq ? ' equipped' : ' owned');
        var sImg = document.createElement('img');
        sImg.className = 'card-thumb';
        sImg.src = getSpritePath(s.spriteKey);
        sImg.alt = s.name;
        var sInfo = document.createElement('div');
        sInfo.className = 'card-info';
        sInfo.innerHTML =
          '<div class="card-title-row"><span class="card-title">' + s.name + '</span><span class="card-tag">' + s.shortName + '</span></div>' +
          '<div class="card-desc">' + s.mechanicalBuff + '</div>' +
          '<div class="card-meta">' + s.rallyCry + '</div>';
        var sBtn = document.createElement('button');
        sBtn.type = 'button';
        sBtn.className = 'card-act ' + (sEq ? 'btn-jade' : 'btn-brass');
        sBtn.setAttribute('data-shop-sauce', s.id);
        sBtn.textContent = sEq ? (HUD_UI.equipped || 'Active') : (HUD_UI.equip || 'Equip');
        sc.appendChild(sImg);
        sc.appendChild(sInfo);
        sc.appendChild(sBtn);
        body.appendChild(sc);
      }
    } else if (activeDrawerTab === 'decors') {
      var decors = LOC.DECORS || [];
      var tipPct = SIM && SIM.Save && SIM.Save.getDecorTipBonusPct ? SIM.Save.getDecorTipBonusPct(saveData, LOC) : 0;
      var ban = document.createElement('div');
      ban.className = 'champ-banner';
      ban.textContent = (HUD_UI.coins || '') + ' +' + tipPct + '% · ' + (saveData.unlockedDecors ? saveData.unlockedDecors.length : 0) + '/' + decors.length;
      body.appendChild(ban);

      var decorAssetMap = {
        lny_reunion_pot: BROTH_BASE + 'pot_copper_9grid.png',
        grand_mural_frame: BROTH_BASE + 'reunion_mural.jpg',
        photo_memory_wall: BROTH_BASE + 'reunion_mural.jpg',
        chili_garland: ASSET_BASE + 'chili_bomb.png',
        porcelain_sauce_bar: ASSET_BASE + 'sauce_oil.png',
        plum_glass_jar: ASSET_BASE + 'plum_cup.png',
        ice_jelly_cart: ASSET_BASE + 'ciba.png',
        brass_teapot_set: ASSET_BASE + 'ladle_brass.png'
      };
      var decorSvgMap = {
        lighting: '<svg viewBox="0 0 36 36" fill="none"><path d="M18 3v4M12 10h12M11 26h14M18 29v4" stroke="#ffd86b" stroke-width="2" stroke-linecap="round"/><ellipse cx="18" cy="18" rx="9" ry="8" fill="#c93b24" stroke="#ffd86b" stroke-width="1.8"/><path d="M14 11c-2 4-2 10 0 14M22 11c2 4 2 10 0 14" stroke="#ffb35c" stroke-width="1.2"/></svg>',
        wall: '<svg viewBox="0 0 36 36" fill="none"><rect x="6" y="7" width="24" height="22" rx="3" fill="#4a2816" stroke="#f6c453" stroke-width="1.8"/><path d="M11 13h14M11 18h10M11 23h12" stroke="#ffe8b8" stroke-width="2" stroke-linecap="round"/></svg>',
        table: '<svg viewBox="0 0 36 36" fill="none"><path d="M7 20h22l-3 9H10l-3-9z" fill="#b8742a" stroke="#ffd86b" stroke-width="1.8"/><path d="M14 14c0-3 2-4 2-7M20 14c0-3 2-4 2-7" stroke="#ffe8b8" stroke-width="1.6" stroke-linecap="round"/></svg>',
        window: '<svg viewBox="0 0 36 36" fill="none"><rect x="6" y="6" width="24" height="24" rx="3" fill="#1e3c5c" stroke="#f6c453" stroke-width="1.8"/><path d="M18 6v24M6 17h24" stroke="#f6c453" stroke-width="1.6"/><path d="M6 6h9v10l-4.5-3L6 16V6zM21 6h9v10l-4.5-3L21 16V6z" fill="#43658b" opacity="0.85"/></svg>',
        corner: '<svg viewBox="0 0 36 36" fill="none"><circle cx="18" cy="21" r="9" fill="#d97b29" stroke="#ffd86b" stroke-width="1.8"/><path d="M12 14l-1-6 6 4M24 14l1-6-6 4" fill="#d97b29" stroke="#ffd86b" stroke-width="1.6" stroke-linejoin="round"/><circle cx="15" cy="20" r="1.4" fill="#2b140a"/><circle cx="21" cy="20" r="1.4" fill="#2b140a"/></svg>',
        counter: '<svg viewBox="0 0 36 36" fill="none"><path d="M8 22a10 10 0 0 1 20 0v6H8v-6z" fill="#fff2d8" stroke="#f6c453" stroke-width="1.8"/><circle cx="14.5" cy="20" r="1.5" fill="#3a1c0e"/><circle cx="21.5" cy="20" r="1.5" fill="#3a1c0e"/><path d="M16 23.5c1 .9 3 .9 4 0" stroke="#c93b24" stroke-width="1.6" stroke-linecap="round"/></svg>'
      };
      for (i = 0; i < decors.length; i += 1) {
        var d = decors[i];
        var dOwned = arrHas(saveData.unlockedDecors, d.id);
        var dAct = arrHas(saveData.activeDecors, d.id);
        var dReqN = d.unlockNight || 1;
        var dc = document.createElement('div');
        dc.className = 'item-card' + (dAct ? ' equipped' : (dOwned ? ' owned' : (dReqN > unlockedMaxNight ? ' locked' : '')));
        var dThumb;
        if (decorAssetMap[d.id]) {
          dThumb = document.createElement('img');
          dThumb.className = 'card-thumb';
          dThumb.src = decorAssetMap[d.id];
          dThumb.alt = d.name;
        } else {
          dThumb = document.createElement('div');
          dThumb.className = 'card-thumb decor-svg-thumb';
          dThumb.setAttribute('aria-hidden', 'true');
          dThumb.innerHTML = decorSvgMap[d.category] || decorSvgMap.lighting;
        }
        var dLockBadge = (!dOwned && dReqN > unlockedMaxNight) ? ('<span class="card-tag lock">' + fmt(HUD_UI.unlockAtNight || 'N{n}', { n: dReqN }) + '</span>') : '';
        var dInfo = document.createElement('div');
        dInfo.className = 'card-info';
        dInfo.innerHTML =
          '<div class="card-title-row"><span class="card-title">' + d.name + '</span><span class="card-tag">+' + d.tipBonusPct + '%</span>' + dLockBadge + '</div>' +
          '<div class="card-desc">' + d.desc + '</div>';
        var dBtn = document.createElement('button');
        dBtn.type = 'button';
        dBtn.className = 'card-act ' + shopBtnClass(dOwned, dAct, dReqN, d.cost);
        dBtn.setAttribute('data-shop-decor', d.id);
        dBtn.textContent = shopBtnText(dOwned, dAct, dReqN, d.cost, HUD_UI.equipped || 'On', HUD_UI.equip || 'Place');
        dc.appendChild(dThumb);
        dc.appendChild(dInfo);
        dc.appendChild(dBtn);
        body.appendChild(dc);
      }
    }
  }

  function renderCodexDrawer() {
    var cats = LOC.INGREDIENT_CATEGORIES || [];
    var tabItems = [{ id: 'all', label: '48' }];
    var i;
    for (i = 0; i < cats.length; i += 1) {
      tabItems.push({ id: cats[i].id, label: cats[i].badge || cats[i].name });
    }
    renderTabs(tabItems, activeDrawerTab);

    var body = dom.drawerBody;
    body.innerHTML = '';
    var grid = document.createElement('div');
    grid.className = 'codex-grid';
    var list = LOC.INGREDIENTS || [];
    for (i = 0; i < list.length; i += 1) {
      var ing = list[i];
      if (activeDrawerTab !== 'all' && ing.category !== activeDrawerTab) { continue; }
      var found = !!(saveData.discoveredIngredients && saveData.discoveredIngredients[ing.id]);
      var cell = document.createElement('div');
      cell.className = 'codex-cell';
      var inner = document.createElement('div');
      inner.className = 'codex-inner' + (found ? ' found' : '');
      var img = document.createElement('img');
      img.src = getSpritePath(found ? (ing.cookedSpriteKey || ing.spriteKey) : ing.spriteKey);
      if (!found) { img.className = 'silhouette'; }
      img.alt = ing.name;
      inner.appendChild(img);
      inner.innerHTML +=
        '<div class="codex-name">' + ing.name + '</div>' +
        '<div class="codex-stat">' + ing.idealSec + 's · ' + ing.baseScore + 'pt</div>' +
        '<div class="codex-note">' + (found ? ing.flavorNote : fmt(HUD_UI.unlockAtNight || 'N{n}', { n: ing.unlockNight })) + '</div>';
      cell.appendChild(inner);
      grid.appendChild(cell);
    }
    body.appendChild(grid);
  }

  function renderAchievementsDrawer() {
    var tracks = LOC.ACHIEVEMENT_TRACKS || [];
    var tabItems = [{ id: 'all', label: '36' }];
    var i;
    for (i = 0; i < tracks.length; i += 1) {
      tabItems.push({ id: tracks[i].id, label: tracks[i].name });
    }
    renderTabs(tabItems, activeDrawerTab);

    var body = dom.drawerBody;
    body.innerHTML = '';
    var list = LOC.ACHIEVEMENTS || [];
    for (i = 0; i < list.length; i += 1) {
      var ach = list[i];
      if (activeDrawerTab !== 'all' && ach.track !== activeDrawerTab) { continue; }
      var unlocked = !!(saveData.achievements && saveData.achievements[ach.id] && saveData.achievements[ach.id].unlocked);
      var cur = SIM && SIM.Save && SIM.Save.getAchievementMetricValue ? SIM.Save.getAchievementMetricValue(saveData, ach.targetKey) : 0;
      var pct = Math.min(100, Math.round((cur / Math.max(1, ach.targetVal)) * 100));

      var card = document.createElement('div');
      card.className = 'item-card' + (unlocked ? ' equipped' : '');
      var img = document.createElement('img');
      img.className = 'card-thumb' + (unlocked ? '' : ' silhouette');
      img.src = getSpritePath(ach.iconKey === 'pot_copper_9grid' ? 'spice_garnish' : (ach.iconKey || 'tripe_crispy'));
      img.alt = ach.title;
      var info = document.createElement('div');
      info.className = 'card-info';
      info.innerHTML =
        '<div class="card-title-row"><span class="card-title">' + ach.title + '</span>' +
        '<span class="card-tag' + (unlocked ? ' jade' : '') + '">+' + ach.rewardCoins + '</span></div>' +
        '<div class="card-desc">' + ach.condition + '</div>' +
        '<div class="ach-bar"><i style="width:' + pct + '%"></i></div>' +
        '<div class="card-meta">' + Math.min(cur, ach.targetVal) + '/' + ach.targetVal + (unlocked ? ' · \u2605' : '') + '</div>';
      card.appendChild(img);
      card.appendChild(info);
      body.appendChild(card);
    }
  }

  // ==================== Result & 3:4 Share Poster Modal ====================
  function buildPosterDataUrl(res) {
    if (POSTER && typeof POSTER.renderCard === 'function') {
      try {
        var assets = (renderer && typeof renderer.getAssets === 'function') ? renderer.getAssets() : null;
        var out = POSTER.renderCard(res, saveData, LOC, assets);
        if (out && out.dataUrl) { return out.dataUrl; }
      } catch (e) {}
    }
    try {
      return dom.stage && typeof dom.stage.toDataURL === 'function' ? dom.stage.toDataURL('image/jpeg', 0.84) : '';
    } catch (e2) {
      return '';
    }
  }

  function buildRichShareNote(res) {
    var brand = getTitleBrandTag();
    var sauceObj = findIn(LOC.SAUCES, (res && res.sauceId) || saveData.equippedSauce);
    var sauceName = sauceObj ? (sauceObj.shortName || sauceObj.name) : '';
    var verdictTitle = (res && res.verdict && res.verdict.title) || '';
    var scoreVal = (res && res.score) || 0;
    var footer = (UI.poster && UI.poster.footerCallout) || '';
    var titleStr = brand + (verdictTitle ? (' · ' + verdictTitle) : '');
    if (titleStr.length > 20) { titleStr = titleStr.slice(0, 20); }
    var tag1 = '#' + brand;
    var tag2 = '#' + ((UI.modes && UI.modes.story && UI.modes.story.name) || 'Hotpot').replace(/\s+/g, '');
    var bodyStr = (sauceName ? (sauceName + ' · ') : '') + scoreVal + ' · ' + verdictTitle + ' · ' + footer + ' ' + tag1 + ' ' + tag2;
    return { title: titleStr, body: bodyStr };
  }

  function openResultModal(res) {
    resetAllInputState();
    lastPosterDataUrl = buildPosterDataUrl(res);
    if (res.mode === 'local_2p') {
      if (res.isTie) {
        dom.resultTitle.textContent = t('result.tieTitle', t('states.clashSplit', 'Dead Heat Draw!'));
      } else if (res.winnerSide === 'rival' || !res.won) {
        dom.resultTitle.textContent = t('result.p2WinTitle', 'Player 2 Wins!');
      } else {
        dom.resultTitle.textContent = t('result.p1WinTitle', 'Player 1 Wins!');
      }
    } else if (res.isTie) {
      dom.resultTitle.textContent = t('result.tieTitle', t('states.clashSplit', 'Draw!'));
    } else {
      dom.resultTitle.textContent = (res.verdict && res.verdict.title) ? res.verdict.title : (UI.poster && UI.poster.header) || 'Result';
    }
    dom.btnResultClose.textContent = '\u00D7';
    if (lastPosterDataUrl) {
      dom.posterPreviewImg.src = lastPosterDataUrl;
    }

    // Living narrative closing quote!
    var quoteText = '';
    if (res.mode === 'story' && res.nightGuest && res.nightGuest.finishLine) {
      quoteText = (res.nightGuest.guestName ? (res.nightGuest.guestName + ': ') : '') + res.nightGuest.finishLine;
    } else if (res.rival) {
      quoteText = (res.won ? res.rival.defeatLine : res.rival.winLine) || '';
      if (quoteText && res.rival.name) { quoteText = res.rival.name + ': ' + quoteText; }
    }
    if (dom.resultQuote) {
      if (quoteText) {
        dom.resultQuote.textContent = quoteText;
        dom.resultQuote.classList.remove('hidden');
      } else {
        dom.resultQuote.classList.add('hidden');
      }
    }

    var pUi = UI.poster || {};
    var stat2Val = (res.mode === 'endless') ? fmt(t('hud.waveShort', 'W{wave}'), { wave: res.endlessWave || 1 }) : ((res.maxCombo || 0) + 'x');
    var stat2Lbl = (res.mode === 'endless') ? t('hud.waveLabel', 'Wave') : (pUi.crispyLabel || 'Chain');
    dom.resultSummary.innerHTML =
      '<div class="res-stat"><b>' + (res.score || 0) + '</b><span>' + (pUi.scoreLabel || 'Score') + '</span></div>' +
      '<div class="res-stat"><b>' + stat2Val + '</b><span>' + stat2Lbl + '</span></div>' +
      '<div class="res-stat"><b>' + ((res.stats && res.stats.steals) || 0) + '</b><span>' + (pUi.stealLabel || 'Steals') + '</span></div>' +
      '<div class="res-stat"><b>+' + (res.totalCoinsAwarded || 0) + '</b><span>' + (HUD_UI.coins || 'Coins') + '</span></div>';

    if (res.newAchievements && res.newAchievements.length) {
      var names = [];
      var i;
      for (i = 0; i < res.newAchievements.length; i += 1) {
        names.push(res.newAchievements[i].title);
      }
      dom.resultAchList.textContent = '\u2605 ' + names.join(' · ');
      dom.resultAchList.classList.remove('hidden');
    } else {
      dom.resultAchList.classList.add('hidden');
    }

    dom.btnPosterComment.textContent = pUi.commentBtn || 'Comment';
    dom.btnPosterNote.textContent = pUi.noteBtn || 'Post Note';
    dom.btnPosterSave.textContent = pUi.saveBtn || 'Save Poster';
    dom.btnPosterShare.textContent = pUi.shareBtn || 'Share';
    dom.btnPosterComment.classList.toggle('hidden', !isCommentSupported);
    dom.btnPosterNote.classList.toggle('hidden', !isPostNoteSupported);

    if (dom.btnResultReward) {
      dom.btnResultReward.textContent = '\u2665 ' + t('poster.rewardBtn', t('result.rewardBtn', 'Tip Soup'));
      dom.btnResultReward.classList.toggle('hidden', !isRewardSupported);
    }

    // Loss Result Lock Guard & Night 100 Reunion Mural CTA!
    var showNext = false;
    if (res.mode === 'story' && res.night < 100) {
      var nextNightUnlocked = (res.won || (res.night + 1) <= ((saveData.maxNightCleared || 0) + 1));
      if (nextNightUnlocked) {
        showNext = true;
        dom.btnResultNext.textContent = HUD_UI.nextNight || 'Next Night';
      }
    } else if (res.mode === 'brawl' && res.rivalId < 12) {
      var nextRivalUnlocked = (res.won || (res.rivalId + 1) <= ((saveData.bestRankCleared || 0) + 1));
      if (nextRivalUnlocked) {
        showNext = true;
        var rawNext = HUD_UI.challengeNext || 'Next Rival';
        dom.btnResultNext.textContent = isCn() ? rawNext.slice(2) : rawNext;
      }
    }
    dom.btnResultNext.classList.toggle('hidden', !showNext);
    var muralStat = (SIM && SIM.Save && SIM.Save.getMuralStatus) ? SIM.Save.getMuralStatus(saveData, LOC) : { done: 0, total: 10 };
    var showMuralBtn = (res.mode === 'story' && res.night >= 100 && res.won) || (muralStat.done >= muralStat.total && muralStat.total > 0);
    if (dom.btnResultMural) {
      dom.btnResultMural.textContent = t('result.viewMural', t('muralView', 'View Mural'));
      dom.btnResultMural.classList.toggle('hidden', !showMuralBtn);
    }
    dom.btnResultRetry.textContent = (res.mode === 'online_1v1' && !online.active)
      ? ((UI.lobby && UI.lobby.pill) || 'Live Lobby')
      : (HUD_UI.restart || 'Replay');
    dom.btnResultHome.textContent = HUD_UI.backHome || 'Home';

    dom.resultModal.classList.remove('hidden');
    syncPausedDraw();
  }

  // ==================== Button Event Bindings ====================
  function bindUiEvents() {
    if (dom.btnTitleVersion) {
      dom.btnTitleVersion.addEventListener('click', openAboutModal);
    }
    if (dom.titleStreakPill) {
      dom.titleStreakPill.addEventListener('click', function () {
        safeAudioUnlock();
        safeSfx('sfx_ui_wood_tap', { gain: 0.7 });
        var rewarded = refreshStreakPill(true);
        if (!rewarded) {
          showToast(t('streak.claimed', fmt(t('streak.label', 'Day {n}'), { n: saveData.dailyStreak || 1 })));
        }
      });
    }

    // Title screen sauce toggle
    dom.sauceRow.addEventListener('click', function (ev) {
      var btn = closestEl(ev.target, '.sauce-chip');
      if (!btn) { return; }
      safeAudioUnlock();
      safeSfx('sfx_ui_wood_tap', { gain: 0.7 });
      var sid = btn.getAttribute('data-sauce');
      if (sid && SIM && SIM.Save) {
        SIM.Save.equipSauce(saveData, sid, LOC);
        persistSave();
        renderSauceRow();
        if (engine) {
          var st = engine.getState();
          if (st && st.mode === 'sandbox') { st.playerSauceId = sid; }
        }
        var def = findIn(LOC.SAUCES, sid);
        if (def) { showToast(def.shortName + ' · ' + def.mechanicalBuff); }
      }
    });

    // Title screen mode pills
    dom.modeRow.addEventListener('click', function (ev) {
      var btn = closestEl(ev.target, '.mode-pill');
      if (!btn) { return; }
      safeAudioUnlock();
      safeSfx('sfx_ui_wood_tap', { gain: 0.7 });
      var m = btn.getAttribute('data-mode');
      if (m === 'pvp') {
        selectedMode = hasArena() ? 'online_1v1' : 'local_2p';
      } else {
        selectedMode = m || 'story';
      }
      renderModeRow();
      updateTitleCtas();
    });

    // Title nav drawers
    dom.titleNavRow.addEventListener('click', function (ev) {
      var btn = closestEl(ev.target, '.nav-chip');
      if (!btn) { return; }
      var dr = btn.getAttribute('data-drawer');
      if (dr) { openDrawer(dr); }
    });

    // Title CTAs (P0-02: Offline button showing Daily Pot starts 'daily', NOT 'local_2p'!)
    dom.btnStartMain.addEventListener('click', function () {
      if (selectedMode === 'online_1v1' && hasArena()) {
        ARENA.openLobby();
        return;
      }
      startMatch(selectedMode, {
        night: saveData.storyNight || 1,
        rivalId: Math.min(12, (saveData.bestRankCleared || 0) + 1)
      });
    });

    dom.btnContextTitle.addEventListener('click', function () {
      safeAudioUnlock();
      if (hasArena()) {
        ARENA.openLobby();
      } else {
        startMatch('daily');
      }
    });

    // Top HUD
    dom.btnPause.addEventListener('click', function () {
      safeAudioUnlock();
      safeSfx('sfx_ui_wood_tap', { gain: 0.7 });
      if (engine && getAppPhase() === 'playing') {
        if (!online.active) { engine.pause(); }
        setAppPhase('paused');
      }
    });

    dom.btnMute.addEventListener('click', function () {
      safeAudioUnlock();
      if (AUDIO && typeof AUDIO.setMuted === 'function') {
        AUDIO.setMuted(!AUDIO.isMuted());
        updateHudDom(false);
      }
    });

    // Bottom tray skills (P0-05: pass undefined so sim-core smart targeting runs!)
    dom.skillTray.addEventListener('click', function (ev) {
      var btn = closestEl(ev.target, '.skill-pill');
      if (!btn) { return; }
      var skId = btn.getAttribute('data-skill');
      if (skId) { performSkill('player', skId, undefined); }
    });

    // Local 2P P2 skills & quick-drop
    dom.p2SkillRow.addEventListener('click', function (ev) {
      var btn = closestEl(ev.target, '.p2-skill-btn');
      if (!btn) { return; }
      var skId = btn.getAttribute('data-p2skill');
      if (skId) { performSkill('rival', skId, undefined); }
    });
    if (dom.p2DropRow) {
      dom.p2DropRow.addEventListener('click', function (ev) {
        var btn = closestEl(ev.target, '.p2-drop-btn');
        if (!btn || !engine) { return; }
        var ingId = btn.getAttribute('data-p2drop');
        if (ingId) {
          var p2Cell = chooseSmartCell(ingId);
          engine.dropIngredient('rival', ingId, p2Cell);
          buildP2Tray();
        }
      });
    }

    // Sandbox quick Broth / Chopstick / Sauce switcher
    dom.sandboxBar.addEventListener('click', function (ev) {
      if (!engine) { return; }
      var tabBtn = closestEl(ev.target, '[data-sbtab]');
      if (tabBtn) {
        sandboxSubTab = tabBtn.getAttribute('data-sbtab') || 'broth';
        buildSandboxBar();
        return;
      }
      var brothBtn = closestEl(ev.target, '[data-sbbroth]');
      if (brothBtn) {
        engine.swapSandboxLoadout({ brothId: brothBtn.getAttribute('data-sbbroth') });
        buildSandboxBar();
        safeSfx('sfx_drop_splash', { gain: 0.65 });
        return;
      }
      var stickBtn = closestEl(ev.target, '[data-sbstick]');
      if (stickBtn) {
        engine.swapSandboxLoadout({ chopstickId: stickBtn.getAttribute('data-sbstick') });
        buildSandboxBar();
        safeSfx('sfx_ui_wood_tap', { gain: 0.7 });
        return;
      }
      var sauceBtn = closestEl(ev.target, '[data-sbsauce]');
      if (sauceBtn) {
        engine.swapSandboxLoadout({ sauceId: sauceBtn.getAttribute('data-sbsauce') });
        buildSandboxBar();
        safeSfx('sfx_ui_wood_tap', { gain: 0.7 });
      }
    });

    // Mercy banner choices
    dom.btnMercyLeave.addEventListener('click', function () {
      if (engine) { engine.resolveMercyChoice('leave'); }
    });
    dom.btnMercyTake.addEventListener('click', function () {
      if (engine) { engine.resolveMercyChoice('take'); }
    });

    // Clash QTE button
    dom.btnClashTap.addEventListener('click', function () {
      performClashTap('player');
    });

    // Online leave pill
    dom.btnOnlineLeave.addEventListener('click', function () {
      leaveOnlineRoom(false);
    });

    // Pause modal
    dom.btnPauseClose.addEventListener('click', function () {
      if (engine) { engine.resume(); }
      setAppPhase('playing');
    });
    dom.btnResume.addEventListener('click', function () {
      if (engine) { engine.resume(); }
      setAppPhase('playing');
    });
    dom.btnRestart.addEventListener('click', function () {
      var st = engine ? engine.getState() : null;
      if (st && st.mode === 'online_1v1') {
        handleOnlineRematchOrLobby();
        return;
      }
      startMatch(st ? st.mode : selectedMode, {
        night: st ? st.night : selectedNight,
        rivalId: st ? st.rivalId : selectedRivalId
      });
    });
    dom.btnOpenShopPause.addEventListener('click', function () {
      openDrawer('shop', 'broths');
    });
    dom.btnBackHome.addEventListener('click', function () {
      returnToTitle();
    });

    // Mural, About & Confirm modals
    if (dom.btnMuralClose) {
      dom.btnMuralClose.addEventListener('click', function () {
        dom.muralModal.classList.add('hidden');
        syncPausedDraw();
      });
    }
    if (dom.muralModal) {
      dom.muralModal.addEventListener('click', function (ev) {
        if (ev.target === dom.muralModal) {
          dom.muralModal.classList.add('hidden');
          syncPausedDraw();
        }
      });
    }
    if (dom.btnAboutClose) {
      dom.btnAboutClose.addEventListener('click', function () {
        dom.aboutModal.classList.add('hidden');
        syncPausedDraw();
      });
    }
    if (dom.aboutModal) {
      dom.aboutModal.addEventListener('click', function (ev) {
        if (ev.target === dom.aboutModal) {
          dom.aboutModal.classList.add('hidden');
          syncPausedDraw();
        }
      });
    }
    if (dom.btnConfirmOk) { dom.btnConfirmOk.addEventListener('click', function () { closeConfirm(true); }); }
    if (dom.btnConfirmCancel) { dom.btnConfirmCancel.addEventListener('click', function () { closeConfirm(false); }); }
    if (dom.btnConfirmCancelX) { dom.btnConfirmCancelX.addEventListener('click', function () { closeConfirm(false); }); }

    // Drawer modal
    dom.btnDrawerClose.addEventListener('click', closeDrawer);
    dom.drawerModal.addEventListener('click', function (ev) {
      if (ev.target === dom.drawerModal) { closeDrawer(); }
    });

    dom.drawerTabs.addEventListener('click', function (ev) {
      var btn = closestEl(ev.target, '.dtab');
      if (!btn) { return; }
      safeSfx('sfx_ui_wood_tap', { gain: 0.6 });
      activeDrawerTab = btn.getAttribute('data-dtab') || '';
      if (activeDrawer === 'rivals') { renderRivalsDrawer(); }
      else if (activeDrawer === 'story') { renderStoryDrawer(); }
      else if (activeDrawer === 'shop') { renderShopDrawer(); }
      else if (activeDrawer === 'codex') { renderCodexDrawer(); }
      else if (activeDrawer === 'achievements') { renderAchievementsDrawer(); }
    });

    dom.drawerBody.addEventListener('click', function (ev) {
      var lbBoardBtn = closestEl(ev.target, '[data-lb-board]');
      if (lbBoardBtn) {
        var nb = Number(lbBoardBtn.getAttribute('data-lb-board')) || 1;
        if (nb !== leaderboardBoard) {
          leaderboardBoard = nb;
          leaderboardRows = null;
          leaderboardMyRank = null;
          leaderboardRetrying = false;
          renderRivalsDrawer();
        }
        return;
      }
      var lbPeriodBtn = closestEl(ev.target, '[data-lb-period]');
      if (lbPeriodBtn) {
        var np = lbPeriodBtn.getAttribute('data-lb-period') || 'week';
        if (np !== leaderboardPeriod) {
          leaderboardPeriod = np;
          leaderboardRows = null;
          leaderboardMyRank = null;
          leaderboardRetrying = false;
          renderRivalsDrawer();
        }
        return;
      }
      var muralBtn = closestEl(ev.target, '[data-open-mural]');
      if (muralBtn) {
        openMuralModal();
        return;
      }
      var rivalBtn = closestEl(ev.target, '[data-rival-go]');
      if (rivalBtn && !rivalBtn.disabled) {
        selectedRivalId = Number(rivalBtn.getAttribute('data-rival-go')) || 1;
        startMatch('brawl', { rivalId: selectedRivalId });
        return;
      }
      var nightBtn = closestEl(ev.target, '[data-night-go]');
      if (nightBtn && !nightBtn.disabled) {
        selectedNight = Number(nightBtn.getAttribute('data-night-go')) || 1;
        startMatch('story', { night: selectedNight });
        return;
      }
      var brothBtn = closestEl(ev.target, '[data-shop-broth]');
      if (brothBtn) {
        var bid = brothBtn.getAttribute('data-shop-broth');
        var bRes = SIM.Save.buyBroth(saveData, bid, LOC);
        if (bRes && bRes.ok) {
          persistSave();
          safeSfx('sfx_combo_up', { gain: 0.8 });
          if (engine && engine.getState().mode === 'sandbox') { engine.swapSandboxLoadout({ brothId: bid }); }
          renderShopDrawer();
        } else if (bRes && bRes.reason === 'night_locked') {
          showToast(fmt(HUD_UI.unlockAtNight || 'Night {n}', { n: bRes.reqNight || 1 }), { force: true });
        } else if (bRes && bRes.reason === 'insufficient_coins') {
          showToast((HUD_UI.coins || '') + ' ' + bRes.needed, { force: true });
        }
        return;
      }
      var chopBtn = closestEl(ev.target, '[data-shop-chop]');
      if (chopBtn) {
        var cid = chopBtn.getAttribute('data-shop-chop');
        var cRes = SIM.Save.buyChopstick(saveData, cid, LOC);
        if (cRes && cRes.ok) {
          persistSave();
          safeSfx('sfx_combo_up', { gain: 0.8 });
          // Apply chopstick swap live ONLY in sandbox; ranked modes save for next match!
          if (engine && engine.getState() && engine.getState().mode === 'sandbox') {
            if (engine.getState().playerStick) {
              engine.getState().playerStick.chopstickId = cid;
            }
            buildSandboxBar();
          }
          renderShopDrawer();
        } else if (cRes && cRes.reason === 'night_locked') {
          showToast(fmt(HUD_UI.unlockAtNight || 'Night {n}', { n: cRes.reqNight || 1 }), { force: true });
        } else if (cRes && cRes.reason === 'insufficient_coins') {
          showToast((HUD_UI.coins || '') + ' ' + cRes.needed, { force: true });
        }
        return;
      }
      var sauceBtn = closestEl(ev.target, '[data-shop-sauce]');
      if (sauceBtn) {
        var sid = sauceBtn.getAttribute('data-shop-sauce');
        SIM.Save.equipSauce(saveData, sid, LOC);
        persistSave();
        safeSfx('sfx_ui_wood_tap', { gain: 0.7 });
        // In ranked Daily / Online 1v1 (and active non-sandbox play), save sauce for NEXT match only!
        if (engine && engine.getState() && engine.getState().mode === 'sandbox') {
          engine.getState().playerSauceId = sid;
          buildSandboxBar();
        }
        renderSauceRow();
        renderShopDrawer();
        return;
      }
      var decorBtn = closestEl(ev.target, '[data-shop-decor]');
      if (decorBtn) {
        var did = decorBtn.getAttribute('data-shop-decor');
        if (arrHas(saveData.unlockedDecors, did)) {
          SIM.Save.toggleDecor(saveData, did);
          persistSave();
          safeSfx('sfx_ui_wood_tap', { gain: 0.7 });
          renderShopDrawer();
        } else {
          var dRes = SIM.Save.buyDecor(saveData, did, LOC);
          if (dRes && dRes.ok) {
            persistSave();
            safeSfx('sfx_rank_fanfare', { gain: 0.8 });
            renderShopDrawer();
          } else if (dRes && dRes.reason === 'night_locked') {
            showToast(fmt(HUD_UI.unlockAtNight || 'Night {n}', { n: dRes.reqNight || 1 }), { force: true });
          } else if (dRes && dRes.reason === 'insufficient_coins') {
            showToast((HUD_UI.coins || '') + ' ' + dRes.needed, { force: true });
          }
        }
      }
    });

    // Result & Poster actions
    dom.btnResultClose.addEventListener('click', returnToTitle);
    dom.btnResultHome.addEventListener('click', returnToTitle);
    dom.btnResultRetry.addEventListener('click', function () {
      if (!lastMatchResult) { returnToTitle(); return; }
      if (lastMatchResult.mode === 'online_1v1') {
        handleOnlineRematchOrLobby();
        return;
      }
      startMatch(lastMatchResult.mode, {
        night: lastMatchResult.night,
        rivalId: lastMatchResult.rivalId
      });
    });
    if (dom.btnResultMural) {
      dom.btnResultMural.addEventListener('click', function () {
        openMuralModal();
      });
    }
    dom.btnResultNext.addEventListener('click', function () {
      if (!lastMatchResult) { returnToTitle(); return; }
      if (lastMatchResult.mode === 'story' && lastMatchResult.night < 100) {
        selectedNight = lastMatchResult.night + 1;
        startMatch('story', { night: selectedNight });
      } else if (lastMatchResult.mode === 'brawl' && lastMatchResult.rivalId < 12) {
        selectedRivalId = lastMatchResult.rivalId + 1;
        startMatch('brawl', { rivalId: selectedRivalId });
      } else {
        startMatch(lastMatchResult.mode, {
          night: lastMatchResult.night,
          rivalId: lastMatchResult.rivalId
        });
      }
    });

    var br = getBridge();
    if (br && typeof br.bindSavePosterClick === 'function') {
      br.bindSavePosterClick(dom.btnPosterSave, function () {
        return lastPosterDataUrl || buildPosterDataUrl(lastMatchResult || {});
      }, function (res) {
        if (res && res.ok) {
          showToast(t('poster.savedAlbumOk', 'Saved to album!'), { force: true });
        } else {
          showToast(t('poster.savedLongPressTip', (UI.poster && UI.poster.savedTip) || 'Long-press the 3:4 poster to save!'), { force: true });
        }
      });
    } else {
      dom.btnPosterSave.addEventListener('click', function () {
        showToast(t('poster.savedLongPressTip', (UI.poster && UI.poster.savedTip) || 'Long-press the 3:4 poster to save!'), { force: true });
      });
    }

    dom.btnPosterShare.addEventListener('click', function () {
      var img = lastPosterDataUrl || buildPosterDataUrl(lastMatchResult || {});
      var curBr = getBridge();
      if (curBr && typeof curBr.shareImagePoster === 'function') {
        var sp = curBr.shareImagePoster(img);
        if (sp && typeof sp.then === 'function') {
          sp.then(function (res) {
            if (!res || !res.ok) {
              showToast(t('poster.shareFallbackTip', t('poster.savedLongPressTip', (UI.poster && UI.poster.savedTip) || 'Long-press poster to share!')), { force: true });
            }
          }, function () {
            showToast(t('poster.shareFallbackTip', t('poster.savedLongPressTip', (UI.poster && UI.poster.savedTip) || 'Long-press poster to share!')), { force: true });
          });
        }
      } else {
        showToast(t('poster.shareFallbackTip', t('poster.savedLongPressTip', (UI.poster && UI.poster.savedTip) || 'Long-press poster to share!')), { force: true });
      }
    });

    dom.btnPosterComment.addEventListener('click', function () {
      var img = lastPosterDataUrl || buildPosterDataUrl(lastMatchResult || {});
      var curBr = getBridge();
      if (curBr && typeof curBr.postCommentWithImage === 'function') {
        var cp = curBr.postCommentWithImage(img, {
          score: lastMatchResult ? lastMatchResult.score : 0,
          sauce: lastMatchResult ? lastMatchResult.sauceId : saveData.equippedSauce,
          date: SIM && SIM.getUtc8DateString ? SIM.getUtc8DateString() : ''
        });
        if (cp && typeof cp.then === 'function') {
          cp.then(function (res) {
            showToast((res && res.ok) ? t('poster.savedTip', 'Posted!') : t('poster.commentFailTip', 'Save poster first, then post in comments!'), { force: true });
          }, function () {
            showToast(t('poster.commentFailTip', 'Save poster first, then post in comments!'), { force: true });
          });
        }
      }
    });

    dom.btnPosterNote.addEventListener('click', function () {
      var img = lastPosterDataUrl || buildPosterDataUrl(lastMatchResult || {});
      var note = buildRichShareNote(lastMatchResult || {});
      var curBr = getBridge();
      if (curBr && typeof curBr.postChallengeNote === 'function') {
        var np = curBr.postChallengeNote(note.title, note.body, img);
        if (np && typeof np.then === 'function') {
          np.then(function (res) {
            showToast((res && res.ok) ? t('poster.savedTip', 'Opened!') : t('poster.noteFailTip', 'Save poster first to publish a note!'), { force: true });
          }, function () {
            showToast(t('poster.noteFailTip', 'Save poster first to publish a note!'), { force: true });
          });
        }
      }
    });

    if (dom.btnResultReward) {
      dom.btnResultReward.addEventListener('click', function () {
        var curBr = getBridge();
        if (curBr && typeof curBr.triggerReward === 'function') {
          var rp = curBr.triggerReward();
          if (rp && typeof rp.then === 'function') {
            rp.then(function (res) {
              if (!res || res.ok !== false) {
                showToast(t('poster.rewardThanks', 'Thank you for the warm soup!'), { force: true });
              }
            }, function () {});
          }
        }
      });
    }
  }

  // ==================== Bridge Boot Hooks ====================
  function settleCloudHydration() {
    if (cloudHydrationSettled) { return; }
    cloudHydrationSettled = true;
    if (cloudHydrationTimer) {
      clearTimeout(cloudHydrationTimer);
      cloudHydrationTimer = null;
    }
    if (pendingCloudSync) {
      pendingCloudSync = false;
      flushCloudSaveNow();
    }
  }

  function refreshTitleAfterCloudMerge() {
    selectedNight = saveData.storyNight || 1;
    updateTitleCtas();
    refreshStreakPill(false);
    renderSauceRow();
    if (getAppPhase() === 'title' && engine && typeof engine.swapSandboxLoadout === 'function') {
      try {
        engine.swapSandboxLoadout({
          brothId: saveData.equippedBroth,
          chopstickId: resolveActiveChopstickId(),
          sauceId: saveData.equippedSauce
        });
      } catch (e) {}
    }
  }

  function bootBridges() {
    getBridge();
    getArena();
    if (BRIDGE) {
      try {
        if (typeof BRIDGE.enableCloseRetention === 'function') {
          BRIDGE.enableCloseRetention();
        }
        if (typeof BRIDGE.setSharePosterProvider === 'function') {
          BRIDGE.setSharePosterProvider(function () {
            if (lastPosterDataUrl) { return lastPosterDataUrl; }
            if (lastMatchResult) { return buildPosterDataUrl(lastMatchResult); }
            return buildPosterDataUrl({
              mode: 'invite',
              score: saveData.bestScore || 0,
              sauceId: saveData.equippedSauce,
              brothId: saveData.equippedBroth,
              night: saveData.storyNight || 1,
              maxCombo: 0,
              stats: { steals: 0, clashesWon: 0, crispyCount: 0, perfectCount: 0 },
              verdict: { tier: (saveData.bestScore || 0) >= 5000 ? 'S' : 'HOT', title: t('title', 'Midnight Hotpot') }
            });
          });
        }
        if (typeof BRIDGE.isRewardReady === 'function') {
          var rr = BRIDGE.isRewardReady();
          if (rr && typeof rr.then === 'function') {
            rr.then(function (ok) {
              isRewardSupported = !!ok;
              if (dom.btnResultReward && !dom.resultModal.classList.contains('hidden')) {
                dom.btnResultReward.classList.toggle('hidden', !isRewardSupported);
              }
            }, function () {});
          } else {
            isRewardSupported = !!rr;
          }
        }
        if (typeof BRIDGE.isCommentReady === 'function') {
          var cr = BRIDGE.isCommentReady();
          if (cr && typeof cr.then === 'function') {
            cr.then(function (ok) {
              isCommentSupported = !!ok;
              if (dom.btnPosterComment && !dom.resultModal.classList.contains('hidden')) {
                dom.btnPosterComment.classList.toggle('hidden', !isCommentSupported);
              }
            }, function () {});
          } else {
            isCommentSupported = !!cr;
          }
        }
        if (typeof BRIDGE.isPostNoteReady === 'function') {
          var nr = BRIDGE.isPostNoteReady();
          if (nr && typeof nr.then === 'function') {
            nr.then(function (ok) {
              isPostNoteSupported = !!ok;
              if (dom.btnPosterNote && !dom.resultModal.classList.contains('hidden')) {
                dom.btnPosterNote.classList.toggle('hidden', !isPostNoteSupported);
              }
            }, function () {});
          } else {
            isPostNoteSupported = !!nr;
          }
        }
        if (typeof BRIDGE.isLeaderboardReady === 'function') {
          var lr = BRIDGE.isLeaderboardReady();
          if (lr && typeof lr.then === 'function') {
            lr.then(function (ok) {
              isLeaderboardSupported = !!ok && !isLbTabHiddenByApi;
              if (activeDrawer === 'rivals') { renderRivalsDrawer(); }
            }, function () {});
          } else {
            isLeaderboardSupported = !!lr && !isLbTabHiddenByApi;
          }
        }
        if (typeof BRIDGE.loadCloudState === 'function') {
          cloudHydrationTimer = setTimeout(settleCloudHydration, 5000);
          var pc = BRIDGE.loadCloudState('progress', 'main');
          if (pc && typeof pc.then === 'function') {
            pc.then(function (res) {
              if (res && res.ok && res.data && SIM && SIM.Save && SIM.Save.importCloud) {
                var merged = SIM.Save.importCloud(saveData, res.data);
                var mk;
                for (mk in merged) {
                  if (Object.prototype.hasOwnProperty.call(merged, mk)) {
                    saveData[mk] = merged[mk];
                  }
                }
                SIM.Save.save(saveData);
                refreshTitleAfterCloudMerge();
              }
              settleCloudHydration();
            }, function () {
              settleCloudHydration();
            });
          } else {
            settleCloudHydration();
          }
        } else {
          settleCloudHydration();
        }
        if (typeof BRIDGE.checkAuthorFollow === 'function') {
          var pf = BRIDGE.checkAuthorFollow();
          if (pf && typeof pf.then === 'function') {
            pf.then(function (st) {
              if (st && st.hasBonus) {
                hasFollowerPerk = true;
              }
            }, function () {});
          }
        }
        if (typeof BRIDGE.getTopChampion === 'function') {
          var pt = BRIDGE.getTopChampion(1);
          if (pt && typeof pt.then === 'function') {
            pt.then(function (c) {
              if (c && c.ok) { currentChampion = c; }
            }, function () {});
          }
        }
      } catch (e) {
        settleCloudHydration();
      }
    } else {
      settleCloudHydration();
    }

    registerOnlineAdapter();

    if (hasArena() && typeof ARENA.getUrlRoomCode === 'function') {
      var bootCode = ARENA.getUrlRoomCode();
      if (bootCode && bootCode.length === 4) {
        setTimeout(function () {
          startOnlineJoin(bootCode);
        }, 500);
      }
    }
  }

  // ==================== Main 60fps Loop ====================
  function tick() {
    rafId = root.requestAnimationFrame(tick);
    var now = Date.now();
    var dt = (lastFrameMs > 0) ? Math.min(0.05, Math.max(0.001, (now - lastFrameMs) / 1000)) : 0.016;
    lastFrameMs = now;

    if (isPageHidden) { return; }

    var phase = getAppPhase();
    if (engine) {
      if (phase === 'title') {
        engine.step(dt * 0.45);
      } else if (phase === 'playing') {
        stepKeyboardCursor(dt);
        if (!online.active || (online.isHost && !online.waiting)) {
          engine.step(dt);
        }
        if (online.active && online.isHost && !online.waiting && ARENA && typeof ARENA.syncState === 'function') {
          online.syncTimerMs += dt * 1000;
          if (online.syncTimerMs >= SYNC_INTERVAL_MS) {
            online.syncTimerMs = 0;
            var pkt = engine.getSyncPacket();
            if (pkt) { ARENA.syncState(pkt); }
          }
        }
      }
    }

    if (storyBannerTimer > 0) {
      storyBannerTimer -= dt;
      if (storyBannerTimer <= 0) {
        hideStoryBanner();
      }
    }

    if (!isAnyFullModalOpen() && renderer && engine && typeof renderer.render === 'function') {
      try {
        var snap = engine.getRenderSnapshot();
        if (snap) {
          snap.activeDecors = saveData.activeDecors || [];
          snap.followerPerk = !!hasFollowerPerk;
          renderer.render(snap, dt);
        }
      } catch (e) {}
    }

    if (phase === 'playing') {
      uiRefreshTimer += dt;
      if (uiRefreshTimer >= 0.08) {
        uiRefreshTimer = 0;
        updateHudDom(false);
        updateTutPill();
        hudSyncCounter += 1;
        if (hudSyncCounter % 15 === 0) {
          buildIngredientTray(false);
        }
      }
    }
  }

  // ==================== Lightweight QA Debug Hook ====================
  function exposeDebugHook() {
    root.__HOTPOT_DEBUG__ = {
      getVersion: function () { return GAME_VERSION; },
      getPhase: getAppPhase,
      getMode: function () { return engine ? engine.getState().mode : selectedMode; },
      getSnapshot: function () { return engine ? engine.getRenderSnapshot() : null; },
      getSave: function () { return saveData; },
      getSafeInsets: function () { return currentSafeInsets; },
      getAudioState: function () {
        return (AUDIO && typeof AUDIO.getPlaybackState === 'function') ? AUDIO.getPlaybackState() : null;
      },
      getLayoutMetrics: function () {
        var r = renderer && typeof renderer.getLayoutMetrics === 'function' ? renderer.getLayoutMetrics() : null;
        var hudRect = dom.hudTop ? dom.hudTop.getBoundingClientRect() : { height: 0, top: 0 };
        var trayRect = dom.bottomTray ? dom.bottomTray.getBoundingClientRect() : { height: 0, top: 0 };
        var vh = root.innerHeight || 844;
        return {
          viewportW: root.innerWidth || 0,
          viewportH: vh,
          hudTop: Math.round(hudRect.top),
          hudHeight: Math.round(hudRect.height),
          trayTop: Math.round(trayRect.top),
          trayHeight: Math.round(trayRect.height),
          occlusionRatio: Math.round(((hudRect.height + trayRect.height) / Math.max(1, vh)) * 1000) / 1000,
          renderer: r
        };
      },
      openDrawer: function (name, tab) { openDrawer(name, tab); },
      openMural: openMuralModal,
      openAbout: openAboutModal,
      closeDrawer: closeDrawer,
      startMode: function (mode, opts) { startMatch(mode, opts); },
      finishMatchNow: function (scoreOverride) {
        if (!engine) { return null; }
        if (typeof scoreOverride === 'number') {
          engine.getState().score = scoreOverride;
        }
        return engine.finishMatch('debug');
      },
      triggerClashDemo: function () {
        if (!engine) { return false; }
        var st = engine.getState();
        if (st.items.length > 0) {
          st.clash.active = true;
          st.clash.itemUid = st.items[0].uid;
          st.clash.tug = 0.5;
          st.clash.timer = 1.6;
          updateClashDom();
          return true;
        }
        return false;
      },
      triggerMercyDemo: function () {
        startMatch('story', { night: 10 });
        if (engine) {
          var st = engine.getState();
          st.timeLeft = 18;
          engine.step(0.05);
          return true;
        }
        return false;
      }
    };
  }

  // ==================== Boot ====================
  function cacheDom() {
    var ids = [
      'app', 'stageWrap', 'stage', 'titleOverlay', 'titleStudioPill', 'titleDailyBadge', 'titleStreakPill', 'btnTitleVersion',
      'titleMain', 'titleSub', 'titleNavRow', 'navRivals', 'navStory', 'navShop', 'navCodex', 'navAch',
      'sauceRow', 'modeRow', 'modeDescLine', 'btnStartMain', 'btnContextTitle',
      'hudTop', 'btnPause', 'btnMute', 'hudModeBadge', 'hudTimer', 'hudLives', 'hudCombo', 'hudMyScore', 'hudFeverFill', 'hudRivalScore', 'hudCoins',
      'p2TopTray', 'p2DropRow', 'p2SkillRow', 'p2Label', 'p2Score', 'p2BoilFill',
      'storyOrderBar', 'storyBanner', 'storyBannerImg', 'storyBannerName', 'storyBannerLine',
      'tutPill', 'onlineRoomChip', 'onlineChipText', 'btnOnlineLeave', 'sandboxBar',
      'mercyBanner', 'mercyBadge', 'mercyTitle', 'mercyHint', 'btnMercyLeave', 'btnMercyTake',
      'clashOverlay', 'clashTitle', 'clashFill', 'btnClashTap',
      'bottomTray', 'ingredientTray', 'boilRow', 'boilLabel', 'boilMeterFill', 'boilMeterVal', 'skillTray', 'pcKeyLegend',
      'pauseModal', 'pauseTitle', 'btnPauseClose', 'pauseStats', 'btnResume', 'btnRestart', 'btnOpenShopPause', 'btnBackHome',
      'drawerModal', 'drawerTitle', 'drawerSubBadge', 'btnDrawerClose', 'drawerTabs', 'drawerBody',
      'muralModal', 'muralModalTitle', 'btnMuralClose', 'muralArtImg', 'muralEndingBox', 'muralPiecesGrid',
      'aboutModal', 'aboutTitle', 'btnAboutClose', 'aboutBody',
      'confirmModal', 'confirmTitle', 'btnConfirmCancelX', 'confirmMsg', 'btnConfirmOk', 'btnConfirmCancel',
      'resultModal', 'resultTitle', 'btnResultClose', 'posterPreviewImg', 'resultQuote', 'resultSummary', 'resultAchList',
      'btnPosterComment', 'btnPosterNote', 'btnPosterSave', 'btnPosterShare', 'btnResultReward',
      'btnResultNext', 'btnResultMural', 'btnResultRetry', 'btnResultHome', 'toastHost'
    ];
    var i;
    for (i = 0; i < ids.length; i += 1) {
      dom[ids[i]] = $(ids[i]);
    }
  }

  function init() {
    cacheDom();
    if (root.HotpotRenderer && typeof root.HotpotRenderer.create === 'function') {
      renderer = root.HotpotRenderer.create(dom.stage, { locale: LOC, assetBase: './assets/' });
      if (renderer && typeof renderer.preload === 'function') {
        renderer.preload(function () {
          queryNativeNotch();
        });
      }
    }

    queryNativeNotch();
    root.addEventListener('yumo:safearea', function (ev) {
      if (ev && ev.detail && typeof ev.detail === 'object') {
        applySafeInsets(ev.detail);
      } else {
        queryNativeNotch();
      }
    });
    root.addEventListener('resize', function () {
      queryNativeNotch(true);
    });
    root.addEventListener('orientationchange', function () {
      setTimeout(function () { queryNativeNotch(); }, 80);
    });

    createOrRestartEngine('sandbox', { brothId: saveData.equippedBroth });
    selectedMode = 'story';
    setAppPhase('title');
    renderTitleText();
    bindStageInput();
    bindUiEvents();
    bootBridges();
    exposeDebugHook();

    // Catch late-injected online/growth scripts & floating pills appended after game.js
    setTimeout(function () {
      var prevHas = !!ARENA;
      getBridge();
      queryNativeNotch();
      if (hasArena() && !prevHas) {
        registerOnlineAdapter();
        renderModeRow();
        updateTitleCtas();
      }
    }, 380);
    setTimeout(function () {
      queryNativeNotch();
    }, 1200);

    safeBgm('bgm_midnight_simmer');
    lastFrameMs = Date.now();
    rafId = root.requestAnimationFrame(tick);
  }

  if (document.getElementById('stage') || document.readyState !== 'loading') {
    init();
  } else {
    document.addEventListener('DOMContentLoaded', init);
  }
})(typeof window !== 'undefined' ? window : this);
