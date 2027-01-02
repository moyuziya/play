/* YU MO Online Arena: Universal Shared Client Transport & First-Screen Live Lobby Adapter v1.3.1 (Dual-Region)
 *
 * STRICT BUILD ISOLATION:
 *   Injected ONLY into Web Hub (moyuziya.github.io/play) and Bilibili Toy (bilibili_dir/)!
 *   NEVER bundled into offline single-player container packages!
 *
 * DUAL-REGION AUTO-ROUTING (v1.3):
 *   - Mainland China builds (Bilibili Toy & CN Web Hub, !isEnglish()):
 *       wss://takeout.nextrat.cn/arena   (Domestic Aliyun Shanghai ICP-filed HTTPS, ~50ms, ZERO VPN!)
 *   - Overseas English builds (EN Web Hub Global, isEnglish()):
 *       wss://yumo-online-arena.yumo-site-telemetry.workers.dev  (Cloudflare Global Edge, free tier)
 *   - Override via window.YUMO_ARENA_ENDPOINT if needed.
 *   - Enforces a hard 2500ms connect timeout so restricted/offline networks NEVER hang;
 *     immediately triggers onFallback / onQuietQueue to switch to Daily Seed / #1 Champion / Ghost!
 *
 * FIRST-SCREEN LIVE MULTIPLAYER LOBBY (v1.3, ONLINE-LOBBY-FIRST-SCREEN-01):
 *   - Web Hub: embeds a live "联机大厅 / Online Lobby" pill right inside the center of .yumo-hub-bar (0px canvas occlusion).
 *   - Bilibili Toy: mounts a compact notch-safe left-edge pill (left: 6px; top: 24%; z-index: 42) mirroring the right-edge Club pill.
 *   - Opens a dark-gold glassmorphic Live Lobby Drawer showing live server region + ping, live online player counts,
 *     real-time public waiting rooms list (GET /api/lobbies/:gameId, NEVER fake rooms!), QuickMatch, Create Public/Private Room,
 *     and a zero-text-field 4-character button keypad (100% Bilibili Toy compliant!).
 *   - Future games call YumoOnlineArena.registerLobbyAdapter({ gameId, gameTitle, maxPlayers, onQuickMatch, onCreateRoom, onJoinRoom }).
 *
 * Pure ES5 (Chrome 61+ / iOS Safari 12+ compatible). Zero text-entry fields (button keypad only).
 */
(function (global) {
  'use strict';

  var CN_ENDPOINT = 'wss://takeout.nextrat.cn/arena';
  var GLOBAL_ENDPOINT = 'wss://yumo-online-arena.yumo-site-telemetry.workers.dev';
  var ROOM_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  var CN_CONNECT_TIMEOUT_MS = 2500;
  var GLOBAL_CONNECT_TIMEOUT_MS = 4000;

  var roomWs = null;
  var lobbyWs = null;
  var pingTimer = null;
  var connectTimer = null;
  var fallbackTimer = null;
  var activeHandlers = {};
  var activeMeta = { gameId: '', roomCode: '', seat: 0, isHost: false, maxPlayers: 2 };
  var manualClose = false;
  var connectEpoch = 0;
  var nextCreatePublicOverride = null; // null | boolean (expires after 6s)
  var nextCreatePublicOverrideTs = 0;

  function isEnglish() {
    var lang = (document && document.documentElement && document.documentElement.lang) ? document.documentElement.lang : '';
    if (/^en/i.test(lang)) return true;
    var path = (global.location && global.location.pathname) ? global.location.pathname : '';
    return path.indexOf('-en/') !== -1;
  }

  function resolveEndpoint() {
    if (global && typeof global.YUMO_ARENA_ENDPOINT === 'string' && global.YUMO_ARENA_ENDPOINT) {
      return global.YUMO_ARENA_ENDPOINT.replace(/\/+$/, '');
    }
    return isEnglish() ? GLOBAL_ENDPOINT : CN_ENDPOINT;
  }

  var ENDPOINT = resolveEndpoint();
  var HTTP_ENDPOINT = ENDPOINT.replace(/^wss:/i, 'https:').replace(/^ws:/i, 'http:');

  function getDefaultConnectTimeoutMs() {
    return (isEnglish() || ENDPOINT.indexOf('workers.dev') !== -1) ? GLOBAL_CONNECT_TIMEOUT_MS : CN_CONNECT_TIMEOUT_MS;
  }

  function genCode(len) {
    var n = len || 4;
    var out = '';
    for (var i = 0; i < n; i++) {
      out += ROOM_CHARS.charAt(Math.floor(Math.random() * ROOM_CHARS.length));
    }
    return out;
  }

  function cleanCode(raw) {
    return String(raw || '').toUpperCase().replace(/[^A-Z2-9]/g, '').slice(0, 6);
  }

  function isAvailable() {
    if (typeof global.WebSocket !== 'function') return false;
    // Defensive guard: never open external sockets inside offline container sandbox
    if (typeof global.xhs !== 'undefined' && global.xhs && global.xhs.miniTool) return false;
    return true;
  }

  function getUrlRoomCode() {
    var search = (global.location && global.location.search) ? global.location.search : '';
    var m = search.match(/[?&]room=([A-Za-z0-9]{4,6})\b/);
    return m && m[1] ? cleanCode(m[1]) : '';
  }

  function buildInviteUrl(code) {
    var loc = global.location;
    if (loc && /^https?:/i.test(loc.protocol || '') && !/127\.0\.0\.1|localhost/i.test(loc.hostname || '')) {
      return loc.origin + loc.pathname + '?room=' + encodeURIComponent(cleanCode(code));
    }
    return '';
  }

  function buildInviteText(gameTitle, code) {
    var c = cleanCode(code);
    var url = buildInviteUrl(c);
    var title = gameTitle || (isEnglish() ? 'YU MO Arena' : '墨羽联机对战');
    if (url) {
      return isEnglish()
        ? ('Play ' + title + ' live with me! Room [' + c + ']: ' + url)
        : ('来《' + title + '》跟我在线实时开黑！房号【' + c + '】点链接直进：' + url);
    }
    return isEnglish()
      ? ('Play ' + title + ' live with me! Open Online Lobby & enter code: ' + c)
      : ('来《' + title + '》跟我在线实时开黑！点「在线联机大厅→输房号进房」输入：' + c);
  }

  function resolveNick(fallbackNick, roomCodeHint) {
    var codeTag = cleanCode(roomCodeHint || '').slice(0, 2);
    var suffix = codeTag || String(Math.floor(10 + Math.random() * 89));
    var isStall = isWarmStallTheme();
    var maskedDefault = isEnglish()
      ? ((isStall ? 'Chef#' : 'Player#') + suffix)
      : ((isStall ? '刀客#' : '江湖客#') + suffix);
    var explicitBase = String(fallbackNick || '').trim().slice(0, 14);
    var base = explicitBase || maskedDefault;
    var toy = (typeof global.toy !== 'undefined' && global.toy) ? global.toy : null;
    if (toy && typeof toy.getIdentityToken === 'function') {
      // BLD-14: Never broadcast real Bilibili uname/nickname cross-site in public lobby payloads.
      return new Promise(function (resolve) {
        var done = false;
        var timer = setTimeout(function () {
          if (done) return;
          done = true;
          resolve(base);
        }, 500);
        try {
          Promise.resolve(toy.getIdentityToken()).then(function () {
            if (done) return;
            done = true;
            clearTimeout(timer);
            resolve(explicitBase || maskedDefault);
          }, function () {
            if (done) return;
            done = true;
            clearTimeout(timer);
            resolve(base);
          });
        } catch (e) {
          if (!done) {
            done = true;
            clearTimeout(timer);
            resolve(base);
          }
        }
      });
    }
    return Promise.resolve(base);
  }

  function cleanupRoom() {
    if (pingTimer) { clearInterval(pingTimer); pingTimer = null; }
    if (connectTimer) { clearTimeout(connectTimer); connectTimer = null; }
    if (roomWs) {
      try { roomWs.onopen = roomWs.onmessage = roomWs.onerror = roomWs.onclose = null; roomWs.close(); } catch (e) {}
      roomWs = null;
    }
  }

  function cleanupLobby() {
    if (fallbackTimer) { clearTimeout(fallbackTimer); fallbackTimer = null; }
    if (lobbyWs) {
      try { lobbyWs.onopen = lobbyWs.onmessage = lobbyWs.onerror = lobbyWs.onclose = null; lobbyWs.close(); } catch (e) {}
      lobbyWs = null;
    }
  }

  function emit(name, data) {
    var fn = activeHandlers && activeHandlers[name];
    if (typeof fn === 'function') {
      try { fn(data); } catch (e) {}
    }
  }

  function connectRoomInternal(gameId, code, isCreate, opts) {
    opts = opts || {};
    activeHandlers = opts;
    if (!isAvailable()) {
      emit('onError', {
        code: 'UNAVAILABLE',
        message: isEnglish() ? 'Real-time online room unavailable in this container.' : '当前容器不支持实时联网，请使用同屏双人或每日同题！'
      });
      return;
    }
    var clean = cleanCode(code);
    if (clean.length < 4) {
      emit('onError', { code: 'INVALID_CODE', message: isEnglish() ? 'Enter a valid 4-char room code' : '请输入有效 4 位房间号' });
      return;
    }

    var myEpoch = ++connectEpoch;
    bootAutoJoinDone = true;
    manualClose = true;
    cleanupLobby();
    cleanupRoom();
    manualClose = false;

    var maxP = Math.max(2, Math.min(8, Number(opts.maxPlayers || 2) || 2));
    var autoStart = opts.autoStart === false ? '0' : '1';
    var isPublic = opts.isPublic !== false;
    if (isCreate && nextCreatePublicOverride !== null && (Date.now() - nextCreatePublicOverrideTs) < 6000) {
      isPublic = !!nextCreatePublicOverride;
      nextCreatePublicOverride = null;
    }
    activeMeta = { gameId: gameId, roomCode: clean, seat: 0, isHost: !!isCreate, maxPlayers: maxP, isPublic: isPublic };

    resolveNick(opts.nickname, clean).then(function (nick) {
      if (myEpoch !== connectEpoch) return;
      var elo = Number(opts.elo || 1000) || 1000;
      var wsUrl = ENDPOINT + '/ws/room/' + encodeURIComponent(gameId) + '/' + encodeURIComponent(clean) +
        '?create=' + (isCreate ? '1' : '0') +
        '&public=' + (isPublic ? '1' : '0') +
        '&max=' + encodeURIComponent(String(maxP)) +
        '&autostart=' + autoStart +
        '&nick=' + encodeURIComponent(nick) +
        '&elo=' + encodeURIComponent(String(elo));

      try {
        roomWs = new global.WebSocket(wsUrl);
      } catch (err) {
        var hasFbInit = typeof opts.onFallback === 'function';
        emit('onFallback', { code: 'CONNECT_FAIL', message: isEnglish() ? 'Live room unavailable; switched to Daily Seed / Ghost Rival.' : '实时联机暂不可达，已自动切换每日全服同题 / 榜一擂台' });
        if (!hasFbInit) {
          emit('onError', { code: 'CONNECT_FAIL', message: isEnglish() ? 'Could not open room' : '联机连接失败，已自动切每日同题/榜一擂台' });
        }
        return;
      }

      var opened = false;
      var timeoutMs = Number(opts.connectTimeoutMs || getDefaultConnectTimeoutMs()) || getDefaultConnectTimeoutMs();
      connectTimer = setTimeout(function () {
        if (myEpoch !== connectEpoch) return;
        if (!opened && roomWs && roomWs.readyState !== 1) {
          manualClose = true;
          cleanupRoom();
          manualClose = false;
          var hasFbTimeout = typeof opts.onFallback === 'function';
          emit('onFallback', { code: 'TIMEOUT', message: isEnglish() ? ('Live room timed out (' + (timeoutMs / 1000).toFixed(1) + 's); switched to Daily Seed / Ghost Rival.') : '实时联机线路超时，已秒切每日全服同题 / 榜一擂台' });
          if (!hasFbTimeout) {
            emit('onError', { code: 'TIMEOUT', message: isEnglish() ? 'Room connect timeout' : '联机线路暂不可达，已秒切每日同题/榜一擂台' });
          }
        }
      }, timeoutMs);

      roomWs.onopen = function () {
        if (myEpoch !== connectEpoch) return;
        opened = true;
        if (connectTimer) { clearTimeout(connectTimer); connectTimer = null; }
        pingTimer = setInterval(function () {
          if (myEpoch !== connectEpoch) {
            if (pingTimer) { clearInterval(pingTimer); pingTimer = null; }
            return;
          }
          if (roomWs && roomWs.readyState === 1) {
            try { roomWs.send('ping'); } catch (e) {}
          }
        }, 25000);
      };

      roomWs.onmessage = function (ev) {
        if (myEpoch !== connectEpoch) return;
        if (ev.data === 'pong') return;
        var msg = null;
        try { msg = JSON.parse(ev.data); } catch (e) { return; }
        if (!msg || typeof msg !== 'object') return;
        if (msg.type === 'waiting') {
          var waitCode = cleanCode(msg.roomCode || clean) || clean;
          msg.roomCode = waitCode;
          activeMeta.roomCode = waitCode;
          activeMeta.seat = msg.seat || 1;
          activeMeta.isHost = true;
          msg.inviteUrl = buildInviteUrl(waitCode);
          msg.inviteText = buildInviteText(opts.gameTitle, waitCode);
          closeLobby();
          updateLauncherState(waitCode, 'waiting');
          emit('onWaiting', msg);
        } else if (msg.type === 'room_joined') {
          var joinCode = cleanCode(msg.roomCode || clean) || clean;
          msg.roomCode = joinCode;
          activeMeta.roomCode = joinCode;
          activeMeta.seat = msg.seat || 2;
          activeMeta.isHost = false;
          closeLobby();
          updateLauncherState(joinCode, 'joined');
          emit('onRoomJoined', msg);
        } else if (msg.type === 'player_joined') {
          emit('onPlayerJoined', msg);
        } else if (msg.type === 'match_start') {
          activeMeta.seat = msg.mySeat || activeMeta.seat;
          activeMeta.isHost = (msg.hostSeat === activeMeta.seat);
          closeLobby();
          updateLauncherState(cleanCode(activeMeta.roomCode), 'live');
          emit('onMatchStart', msg);
        } else if (msg.type === 'action') {
          emit('onAction', msg);
        } else if (msg.type === 'state_sync') {
          emit('onStateSync', msg);
        } else if (msg.type === 'emote') {
          emit('onEmote', msg);
        } else if (msg.type === 'rematch_offer') {
          emit('onRematchOffer', msg);
        } else if (msg.type === 'rematch_start') {
          emit('onRematchStart', msg);
        } else if (msg.type === 'player_left') {
          activeMeta.isHost = (msg.hostSeat === activeMeta.seat);
          emit('onPlayerLeft', msg);
        } else if (msg.type === 'error') {
          emit('onError', msg);
        }
      };

      roomWs.onerror = function () {
        if (myEpoch !== connectEpoch) return;
        if (!manualClose) {
          updateLauncherState('', 'idle');
          emit('onDisconnect', { reason: 'error', message: isEnglish() ? 'Network interrupted' : '网络波动，可重新进房' });
        }
      };

      roomWs.onclose = function () {
        if (myEpoch !== connectEpoch) return;
        if (pingTimer) { clearInterval(pingTimer); pingTimer = null; }
        updateLauncherState('', 'idle');
        if (!manualClose && activeMeta.roomCode) {
          emit('onDisconnect', { reason: 'closed', message: isEnglish() ? 'Disconnected from room' : '已断开联机房连接' });
        }
      };
    });
  }

  function createRoom(gameId, opts) {
    var code = (opts && opts.roomCode) ? cleanCode(opts.roomCode) : genCode(4);
    connectRoomInternal(gameId, code, true, opts);
    return code;
  }

  function joinRoom(gameId, code, opts) {
    connectRoomInternal(gameId, code, false, opts);
  }

  function quickMatch(gameId, opts) {
    opts = opts || {};
    activeHandlers = opts;
    if (!isAvailable()) {
      emit('onQuietQueue', { reason: 'unavailable' });
      return;
    }

    var myEpoch = ++connectEpoch;
    manualClose = true;
    cleanupLobby();
    cleanupRoom();
    manualClose = false;

    var maxP = Math.max(2, Math.min(8, Number(opts.maxPlayers || 2) || 2));
    var fallbackMs = Math.min(2500, Number(opts.fallbackMs || 2500) || 2500);

    resolveNick(opts.nickname, '').then(function (nick) {
      if (myEpoch !== connectEpoch) return;
      var elo = Number(opts.elo || 1000) || 1000;
      var wsUrl = ENDPOINT + '/ws/quickmatch/' + encodeURIComponent(gameId) +
        '?max=' + encodeURIComponent(String(maxP)) +
        '&nick=' + encodeURIComponent(nick) +
        '&elo=' + encodeURIComponent(String(elo));

      var settled = false;
      function settleQuiet(reason, extra) {
        if (settled || myEpoch !== connectEpoch) return;
        settled = true;
        cleanupLobby();
        var payload = { reason: reason };
        if (extra && typeof extra.waitedMs === 'number') payload.waitedMs = extra.waitedMs;
        emit('onQuietQueue', payload);
      }

      try {
        lobbyWs = new global.WebSocket(wsUrl);
      } catch (e) {
        settleQuiet('connect_fail');
        return;
      }

      fallbackTimer = setTimeout(function () {
        if (!settled && myEpoch === connectEpoch) {
          settleQuiet('timeout', { waitedMs: fallbackMs });
        }
      }, fallbackMs);

      lobbyWs.onmessage = function (ev) {
        if (settled || myEpoch !== connectEpoch) return;
        if (ev.data === 'pong') return;
        var msg = null;
        try { msg = JSON.parse(ev.data); } catch (e) { return; }
        if (!msg) return;
        if (msg.type === 'queued') {
          emit('onQueued', msg);
        } else if (msg.type === 'matched' && msg.roomCode) {
          var matchedCode = cleanCode(msg.roomCode);
          if (!matchedCode) return;
          settled = true;
          cleanupLobby();
          emit('onMatched', msg);
          var delay = msg.create ? 0 : 120;
          setTimeout(function () {
            if (myEpoch !== connectEpoch) return;
            connectRoomInternal(gameId, matchedCode, !!msg.create, opts);
          }, delay);
        }
      };

      lobbyWs.onerror = function () {
        settleQuiet('error');
      };

      lobbyWs.onclose = function () {
        settleQuiet('closed');
      };
    });
  }

  function sendJson(obj) {
    if (roomWs && roomWs.readyState === 1) {
      try { roomWs.send(JSON.stringify(obj)); return true; } catch (e) {}
    }
    return false;
  }

  function sendAction(payload, targetSeat) {
    var msg = { type: 'action', payload: payload };
    if (targetSeat) msg.targetSeat = targetSeat;
    return sendJson(msg);
  }

  function syncState(snapshot) {
    return sendJson({ type: 'state_sync', snapshot: snapshot });
  }

  function sendEmote(emoteId) {
    return sendJson({ type: 'emote', emoteId: emoteId });
  }

  function startMatch() {
    return sendJson({ type: 'start_match' });
  }

  function requestRematch() {
    return sendJson({ type: 'rematch' });
  }

  function leave() {
    connectEpoch++;
    manualClose = true;
    activeMeta.roomCode = '';
    cleanupLobby();
    cleanupRoom();
    updateLauncherState('', 'idle');
  }

  function fetchRaidState(gameId) {
    if (!isAvailable() || typeof global.fetch !== 'function') return Promise.resolve(null);
    return global.fetch(HTTP_ENDPOINT + '/api/raid/' + encodeURIComponent(gameId))
      .then(function (r) { return r.json(); })
      .then(function (d) { return d && d.ok ? d.raid : null; })
      .catch(function () { return null; });
  }

  function submitRaidHit(gameId, damage, nick) {
    if (!isAvailable() || typeof global.fetch !== 'function') return Promise.resolve(null);
    return global.fetch(HTTP_ENDPOINT + '/api/raid/' + encodeURIComponent(gameId) + '/hit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ damage: damage, nick: nick || '' })
    })
      .then(function (r) { return r.json(); })
      .then(function (d) { return d && d.ok ? d.raid : null; })
      .catch(function () { return null; });
  }

  function fetchLobbies(gameId) {
    if (!isAvailable() || typeof global.fetch !== 'function') return Promise.resolve(null);
    var t0 = Date.now();
    var url = HTTP_ENDPOINT + '/api/lobbies' + (gameId ? ('/' + encodeURIComponent(gameId)) : '');
    return global.fetch(url, { cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (!d || !d.ok) return null;
        d.rttMs = Math.max(1, Date.now() - t0);
        return d;
      })
      .catch(function () { return null; });
  }

  /* =========================================================================
   * FIRST-SCREEN LIVE MULTIPLAYER LOBBY UI (v1.3.0 / ONLINE-LOBBY-FIRST-SCREEN-01)
   * Pure button keypad only (no text fields). Notch-safe on Bilibili Toy; zero occlusion on Web Hub.
   * ========================================================================= */

  var GAME_CATALOG = {
    'arcane-gomoku': { slug: '20261225-l4-arcane-gomoku', cn: '技能五子棋', en: 'Arcane Gomoku', maxPlayers: 2 },
    'bladefall-xianxia': { slug: '20261225-l3-bladefall-xianxia', cn: '剑匣渡劫', en: 'Bladefall', maxPlayers: 2 },
    'life-simulator': { slug: '20261226-life-simulator', cn: '逆天改命', en: 'Defy Fate', maxPlayers: 4 },
    'viral-piano': { slug: '20261225-viral-piano', cn: '热歌秒弹琴', en: 'Viral Piano', maxPlayers: 2 },
    'blind-typing': { slug: '20261226-blind-typing', cn: '无字母盲打', en: 'Blind Keycaps', maxPlayers: 2 },
    'split-5050': { slug: '20261225-split-5050', cn: '一刀分一半', en: '50/50 Cut', maxPlayers: 2 },
    'aqua-rings': { slug: '20261225-aqua-rings', cn: '童年水机套圈', en: 'Aqua Rings', maxPlayers: 2 },
    '20261227-demon-fish-cleaver': { slug: '20261227-demon-fish-cleaver', cn: '这鱼成精了', en: 'Demon Fish Cleaver', maxPlayers: 2 },
    '20261227-zero-gap-sausage': { slug: '20261227-zero-gap-sausage', cn: '这根肠不对劲', en: 'Sausage Zero Tolerance', maxPlayers: 2 },
    '20270102-midnight-hotpot': { slug: '20270102-midnight-hotpot', cn: '抢毛肚！深夜九宫格', en: 'Midnight Hotpot', maxPlayers: 2 }
  };

  function tapEl(sel) {
    var el = typeof sel === 'string' ? document.querySelector(sel) : sel;
    if (el && typeof el.click === 'function') {
      try { el.click(); return true; } catch (e) {}
    }
    return false;
  }

  function findKeyButton(containerSel, ch) {
    var root = document.querySelector(containerSel);
    if (!root) return null;
    var btns = root.querySelectorAll('button');
    var target = String(ch || '').toUpperCase();
    for (var i = 0; i < btns.length; i++) {
      var dk = (btns[i].getAttribute('data-key') || '').toUpperCase();
      var txt = (btns[i].textContent || '').trim().toUpperCase();
      if (dk === target || txt === target) return btns[i];
    }
    return null;
  }

  function tapKeypadSequence(cfg, code) {
    var clean = cleanCode(code);
    if (clean.length < 4) return;
    if (cfg.openToggleSel) {
      var wrap = cfg.keypadWrapSel ? document.querySelector(cfg.keypadWrapSel) : null;
      if (!wrap || wrap.classList.contains('hidden') || wrap.classList.contains('is-hidden')) {
        tapEl(cfg.openToggleSel);
      }
    }
    setTimeout(function () {
      if (cfg.clearSel) {
        tapEl(cfg.clearSel);
      } else if (cfg.clearByText) {
        var root0 = document.querySelector(cfg.keypadSel);
        if (root0) {
          var bs = root0.querySelectorAll('button');
          for (var k = 0; k < bs.length; k++) {
            var tx = (bs[k].textContent || '').trim();
            if (tx === '清空' || tx === '清' || tx === 'CLR') { bs[k].click(); break; }
            if (tx === '⌫' || tx === '←') {
              for (var r = 0; r < 4; r++) bs[k].click();
              break;
            }
          }
        }
      }
      var idx = 0;
      function step() {
        if (idx < clean.length) {
          var btn = findKeyButton(cfg.keypadSel, clean.charAt(idx));
          if (btn) btn.click();
          idx++;
          setTimeout(step, 32);
        } else {
          setTimeout(function () {
            tapEl(cfg.confirmSel);
          }, 45);
        }
      }
      step();
    }, 65);
  }

  function runBuiltinAction(gameId, action, roomCode) {
    if (gameId === 'arcane-gomoku') {
      if (global.__GOMOKU_QA && typeof global.__GOMOKU_QA.openDuelModal === 'function') {
        global.__GOMOKU_QA.openDuelModal();
      } else {
        tapEl('#tab-classic');
      }
      setTimeout(function () {
        if (action === 'quick') tapEl('#btn-online-quickmatch');
        else if (action === 'create') tapEl('#btn-online-create');
        else if (action === 'join') {
          tapKeypadSequence({
            openToggleSel: '#btn-online-code-toggle',
            keypadWrapSel: '#online-keypad',
            keypadSel: '#online-keypad',
            clearByText: true,
            confirmSel: '#btn-online-join'
          }, roomCode);
        }
      }, 65);
      return true;
    }

    if (gameId === 'split-5050') {
      tapEl('#deckDuelBtn');
      setTimeout(function () {
        tapEl('#mpTabOnline');
        setTimeout(function () {
          if (action === 'quick') tapEl('#onlineQuickBtn');
          else if (action === 'create') tapEl('#onlineCreateBtn');
          else if (action === 'join') {
            tapKeypadSequence({
              openToggleSel: '#onlineJoinToggleBtn',
              keypadWrapSel: '#onlineKeypadWrap',
              keypadSel: '#onlineKeypadGrid',
              clearSel: '#onlineKeyClear',
              confirmSel: '#onlineKeyGo'
            }, roomCode);
          }
        }, 55);
      }, 55);
      return true;
    }

    if (gameId === 'aqua-rings') {
      tapEl('#modePvpBtn');
      setTimeout(function () {
        if (action === 'quick') tapEl('#arenaQuickBtn');
        else if (action === 'create') tapEl('#arenaCreateBtn');
        else if (action === 'join') {
          tapKeypadSequence({
            openToggleSel: '#arenaJoinBtn',
            keypadWrapSel: '#arenaKeypadView',
            keypadSel: '#keypadGrid',
            clearSel: '#keypadClearBtn',
            confirmSel: '#keypadGoBtn'
          }, roomCode);
        }
      }, 65);
      return true;
    }

    if (gameId === 'viral-piano') {
      tapEl('#btn-duel');
      setTimeout(function () {
        tapEl('#tab-duel-live');
        setTimeout(function () {
          if (action === 'quick') tapEl('#btn-duel-quick');
          else if (action === 'create') tapEl('#btn-duel-create');
          else if (action === 'join') {
            tapKeypadSequence({
              openToggleSel: '#btn-duel-join-mode',
              keypadSel: '#duel-room-keypad',
              clearSel: '#btn-room-clear',
              confirmSel: '#btn-room-confirm'
            }, roomCode);
          }
        }, 55);
      }, 55);
      return true;
    }

    if (gameId === 'bladefall-xianxia') {
      tapEl('#btn-hub-pvp');
      setTimeout(function () {
        tapEl('#atab-pvp');
        setTimeout(function () {
          if (action === 'quick') tapEl('#btn-pvp-quick');
          else if (action === 'create') tapEl('#btn-pvp-create');
          else if (action === 'join') {
            tapKeypadSequence({
              keypadSel: '#keypad-grid',
              clearSel: '#btn-kp-clear',
              confirmSel: '#btn-kp-go'
            }, roomCode);
          }
        }, 55);
      }, 55);
      return true;
    }

    if (gameId === 'blind-typing') {
      if (global.__BLIND_QA && typeof global.__BLIND_QA.openOnlineModal === 'function') {
        global.__BLIND_QA.openOnlineModal();
      } else {
        var mo = document.getElementById('modal-online');
        if (mo) mo.classList.remove('is-hidden');
      }
      setTimeout(function () {
        if (action === 'quick') tapEl('#btn-ol-quick');
        else if (action === 'create') tapEl('#btn-ol-create');
        else if (action === 'join') {
          tapKeypadSequence({
            keypadSel: '#ol-join-keypad',
            clearSel: '#btn-ol-join-clear',
            confirmSel: '#btn-ol-join-go'
          }, roomCode);
        }
      }, 65);
      return true;
    }

    if (gameId === 'life-simulator') {
      tapEl('#btn-mode-arena');
      setTimeout(function () {
        if (action === 'quick') tapEl('#btn-arena-quick');
        else if (action === 'create') tapEl('#btn-arena-create');
        else if (action === 'join') {
          tapKeypadSequence({
            openToggleSel: '#btn-arena-join',
            keypadWrapSel: '#modal-keypad',
            keypadSel: '#keypad-grid',
            clearSel: '#btn-keypad-clear',
            confirmSel: '#btn-keypad-confirm'
          }, roomCode);
        }
      }, 65);
      return true;
    }

    if (gameId === '20261227-zero-gap-sausage') {
      var duelBtn = document.querySelector('#dock [data-mode="duel"], .wing-mode[data-mode="duel"]');
      if (duelBtn) duelBtn.click();
      setTimeout(function () {
        var tabBtns = document.querySelectorAll('.mode-panel.duel .tab-row button, .mode-panel.duel .tabs button');
        if (tabBtns && tabBtns.length >= 2) tabBtns[1].click();
        setTimeout(function () {
          var pane = document.querySelector('.duel-pane');
          if (!pane) return;
          var rows = pane.querySelectorAll('.modal-actions');
          if (action === 'quick' && rows[0]) {
            var qBtn = rows[0].querySelector('button');
            if (qBtn) qBtn.click();
          } else if (action === 'create' && rows[0]) {
            var btns0 = rows[0].querySelectorAll('button');
            if (btns0.length >= 2) btns0[1].click();
          } else if (action === 'join') {
            var clean = cleanCode(roomCode);
            // Clear up to 4 existing chars
            var cSteps = 0;
            function clearNext() {
              var p2 = document.querySelector('.duel-pane');
              var rs2 = p2 ? p2.querySelectorAll('.modal-actions') : null;
              var delB = rs2 && rs2[1] ? rs2[1].querySelector('button') : null;
              if (delB && cSteps < 4) {
                delB.click();
                cSteps++;
                setTimeout(clearNext, 25);
              } else {
                var kIdx = 0;
                function tapChar() {
                  if (kIdx < clean.length) {
                    var b = findKeyButton('.duel-pane .keypad', clean.charAt(kIdx));
                    if (b) b.click();
                    kIdx++;
                    setTimeout(tapChar, 32);
                  } else {
                    setTimeout(function () {
                      var p3 = document.querySelector('.duel-pane');
                      var rs3 = p3 ? p3.querySelectorAll('.modal-actions') : null;
                      var bs3 = rs3 && rs3[1] ? rs3[1].querySelectorAll('button') : null;
                      if (bs3 && bs3.length >= 2) bs3[1].click();
                    }, 45);
                  }
                }
                tapChar();
              }
            }
            clearNext();
          }
        }, 70);
      }, 70);
      return true;
    }

    return false;
  }

  var customAdapter = null;
  var lobbyMounted = false;
  var lobbyOpen = false;
  var lobbyCreatePublic = true;
  var lobbyKeypadVisible = false;
  var lobbyCodeBuf = '';
  var lobbyPollTimer = null;
  var bgPollTimer = null;
  var bootAutoJoinDone = false;
  var lastLobbyData = null;
  var activeRoomBadgeCode = '';
  var activeRoomBadgeMode = 'idle';

  var launcherBtn = null;
  var drawerMask = null;
  var drawerRefs = {};

  function isWarmStallTheme() {
    var gid = (customAdapter && customAdapter.gameId) ? customAdapter.gameId : '';
    if (gid === '20261227-demon-fish-cleaver') return true;
    var path = (global.location && global.location.pathname) ? global.location.pathname : '';
    if (path.indexOf('20261227-demon-fish-cleaver') !== -1) return true;
    if (document && document.body) {
      if (document.body.classList && document.body.classList.contains('dfc-body')) return true;
      if (document.body.getAttribute('data-yumo-theme') === 'warm-stall') return true;
    }
    return false;
  }

  function applyThemeAttr(el) {
    if (!el || !el.setAttribute) return;
    if (isWarmStallTheme()) el.setAttribute('data-yumo-theme', 'warm-stall');
  }

  function isInActiveGameplay() {
    if (!document || !document.body) return false;
    var phase = (document.body.getAttribute('data-phase') || '').toLowerCase();
    if (phase === 'play' || phase === 'playing' || phase === 'fever' || phase === 'versus') return true;
    if (document.body.classList && (document.body.classList.contains('in-online-race') || document.body.classList.contains('in-gameplay'))) return true;
    return false;
  }

  function tryBootAutoJoin(gid) {
    if (bootAutoJoinDone || activeMeta.roomCode || roomWs || lobbyWs) return;
    var canJoin = (gid === '20261227-zero-gap-sausage') || !!(customAdapter && typeof customAdapter.onJoinRoom === 'function');
    if (!canJoin) return;
    var bootCode = getUrlRoomCode();
    if (bootCode && bootCode.length === 4) {
      bootAutoJoinDone = true;
      setTimeout(function () {
        if (!activeMeta.roomCode && !roomWs && !lobbyWs) {
          dispatchLobbyAction('join', bootCode);
        }
      }, 650);
    }
  }

  function detectGameId() {
    if (customAdapter && customAdapter.gameId) return customAdapter.gameId;
    var path = (global.location && global.location.pathname) ? global.location.pathname : '';
    var keys = Object.keys(GAME_CATALOG);
    for (var i = 0; i < keys.length; i++) {
      var id = keys[i];
      if (path.indexOf(GAME_CATALOG[id].slug) !== -1 || path.indexOf(id) !== -1) return id;
    }
    // DOM fingerprint detection (essential for Bilibili Toy hashed CDN paths)
    if (document.getElementById('btn-online-quickmatch')) return 'arcane-gomoku';
    if (document.getElementById('onlineKeypadGrid') || document.getElementById('onlineQuickBtn')) return 'split-5050';
    if (document.getElementById('modePvpBtn') && document.getElementById('arenaQuickBtn')) return 'aqua-rings';
    if (document.getElementById('btn-duel') && document.getElementById('btn-duel-quick')) return 'viral-piano';
    if (document.getElementById('btn-hub-pvp') && document.getElementById('btn-pvp-quick')) return 'bladefall-xianxia';
    if (document.getElementById('btn-ol-quick')) return 'blind-typing';
    if (document.getElementById('btn-mode-arena') && document.getElementById('btn-arena-quick')) return 'life-simulator';
    if (document.querySelector('#dock [data-mode="duel"]')) return '20261227-zero-gap-sausage';
    return '';
  }

  function getGameTitle(gameId) {
    var en = isEnglish();
    if (customAdapter) {
      if (en && customAdapter.gameTitleEn) return customAdapter.gameTitleEn;
      if (customAdapter.gameTitle) return customAdapter.gameTitle;
    }
    var item = GAME_CATALOG[gameId];
    if (item) return en ? item.en : item.cn;
    return (document.title || (en ? 'Online Arena' : '墨羽联机')).slice(0, 18);
  }

  function registerLobbyAdapter(cfg) {
    if (!cfg || !cfg.gameId) return;
    customAdapter = cfg;
    applyThemeAttr(launcherBtn);
    applyThemeAttr(drawerMask);
    if (lobbyMounted) {
      attachLauncher();
      refreshLobbyData();
      renderLauncherLabel();
    }
    tryBootAutoJoin(cfg.gameId);
  }

  function dispatchLobbyAction(action, roomCode) {
    var gameId = detectGameId();
    if (action === 'create') {
      nextCreatePublicOverride = lobbyCreatePublic;
      nextCreatePublicOverrideTs = Date.now();
    }
    closeLobby();
    if (customAdapter) {
      if (action === 'quick' && typeof customAdapter.onQuickMatch === 'function') {
        customAdapter.onQuickMatch();
        return;
      }
      if (action === 'create' && typeof customAdapter.onCreateRoom === 'function') {
        customAdapter.onCreateRoom({ isPublic: lobbyCreatePublic });
        return;
      }
      if (action === 'join' && typeof customAdapter.onJoinRoom === 'function') {
        customAdapter.onJoinRoom(cleanCode(roomCode));
        return;
      }
    }
    if (gameId) {
      runBuiltinAction(gameId, action, roomCode);
    }
  }

  function dispatchOverlayEvent(isOpen) {
    try {
      if (typeof global === 'undefined' || !global.dispatchEvent) return;
      var detail = { source: 'arena', open: !!isOpen };
      var ev = null;
      if (typeof global.CustomEvent === 'function') {
        ev = new global.CustomEvent('yumo:overlay', { detail: detail });
      } else if (document && document.createEvent) {
        ev = document.createEvent('CustomEvent');
        ev.initCustomEvent('yumo:overlay', false, false, detail);
      }
      if (ev) global.dispatchEvent(ev);
    } catch (e) {}
  }

  function updateLauncherState(code, mode) {
    activeRoomBadgeCode = cleanCode(code || '');
    activeRoomBadgeMode = mode || 'idle';
    renderLauncherLabel();
  }

  function makeSpan(cls, text) {
    var s = document.createElement('span');
    if (cls) s.className = cls;
    if (typeof text === 'string') s.textContent = text;
    return s;
  }

  function makeSvgIcon(kind, cls) {
    var NS = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('class', cls || 'yumo-lb-svg');
    function add(tag, attrs) {
      var node = document.createElementNS(NS, tag);
      var k;
      for (k in attrs) {
        if (Object.prototype.hasOwnProperty.call(attrs, k)) {
          node.setAttribute(k, String(attrs[k]));
        }
      }
      svg.appendChild(node);
    }
    var gold = isWarmStallTheme() ? '#f2bc52' : '#fde68a';
    var accent = isWarmStallTheme() ? '#5cc4b1' : '#34d399';
    if (kind === 'home') {
      add('path', { d: 'M4 11.2 12 4.5l8 6.7', stroke: gold, 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
      add('path', { d: 'M6.5 10.4V19a1 1 0 0 0 1 1h9a1 1 0 0 0 1-1v-8.6', stroke: accent, 'stroke-width': '1.9', 'stroke-linejoin': 'round' });
      add('rect', { x: '10', y: '14', width: '4', height: '6', rx: '1', fill: gold });
    } else if (kind === 'home-dark') {
      add('path', { d: 'M4 11.2 12 4.5l8 6.7', stroke: '#16110b', 'stroke-width': '2.2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
      add('path', { d: 'M6.5 10.4V19a1 1 0 0 0 1 1h9a1 1 0 0 0 1-1v-8.6', stroke: '#16110b', 'stroke-width': '2', 'stroke-linejoin': 'round' });
      add('rect', { x: '10', y: '14', width: '4', height: '6', rx: '1', fill: '#16110b' });
    } else if (kind === 'swords') {
      add('path', { d: 'M5 19 19 5M14.5 5H19v4.5M19 19 5 5M9.5 5H5v4.5', stroke: '#e85a42', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
      add('circle', { cx: '12', cy: '12', r: '2.2', fill: gold });
    } else if (kind === 'bolt') {
      add('polygon', { points: '13 2 3 14 11 14 10 22 21 10 13 10 13 2', stroke: '#16110b', 'stroke-width': '2', 'stroke-linejoin': 'round', fill: 'none' });
    } else if (kind === 'lock') {
      add('rect', { x: '5', y: '11', width: '14', height: '10', rx: '2', stroke: '#f7fffb', 'stroke-width': '2', fill: 'none' });
      add('path', { d: 'M8 11V8a4 4 0 0 1 8 0v3', stroke: '#f7fffb', 'stroke-width': '2', 'stroke-linecap': 'round' });
    } else if (kind === 'hash') {
      add('path', { d: 'M4 9h16M4 15h16M10 3L8 21M16 3l-2 18', stroke: gold, 'stroke-width': '2', 'stroke-linecap': 'round' });
    } else {
      add('circle', { cx: '12', cy: '12', r: '8.5', stroke: accent, 'stroke-width': '1.9' });
      add('ellipse', { cx: '12', cy: '12', rx: '3.8', ry: '8.5', stroke: gold, 'stroke-width': '1.5' });
      add('path', { d: 'M3.8 12h16.4M5.4 7.8h13.2M5.4 16.2h13.2', stroke: accent, 'stroke-width': '1.4', 'stroke-linecap': 'round' });
    }
    return svg;
  }

  function updateAnchorBadge(rooms) {
    if (!customAdapter || !customAdapter.anchorSelector) return;
    var anchor = null;
    try { anchor = document.querySelector(customAdapter.anchorSelector); } catch (e) {}
    if (!anchor) return;
    var badge = anchor.querySelector('.yumo-lobby-anchor-badge');
    var safeCode = cleanCode(activeRoomBadgeCode);
    var label = '';
    var tone = '';
    if (activeRoomBadgeMode === 'live') {
      label = isEnglish() ? 'LIVE' : '战';
      tone = ' is-live';
    } else if (activeRoomBadgeMode === 'waiting' && safeCode) {
      label = safeCode;
      tone = ' is-pulse';
    } else if (rooms > 0) {
      label = String(rooms);
      tone = '';
    }
    if (!label) {
      if (badge && badge.parentNode) badge.parentNode.removeChild(badge);
      return;
    }
    if (!badge) {
      badge = document.createElement('span');
      anchor.appendChild(badge);
    }
    badge.className = 'yumo-lobby-anchor-badge' + tone;
    badge.textContent = label;
  }

  function renderLauncherLabel() {
    var en = isEnglish();
    var rooms = (lastLobbyData && lastLobbyData.waitingRooms) ? lastLobbyData.waitingRooms.length : 0;
    var totalOnline = (lastLobbyData && typeof lastLobbyData.totalSiteOnline === 'number') ? lastLobbyData.totalSiteOnline : 0;
    var safeCode = cleanCode(activeRoomBadgeCode);

    updateAnchorBadge(rooms);

    if (!launcherBtn) return;
    var isBar = launcherBtn.classList.contains('yumo-lobby-bar-btn');

    while (launcherBtn.firstChild) launcherBtn.removeChild(launcherBtn.firstChild);

    if (activeRoomBadgeMode === 'waiting' && safeCode) {
      if (isBar) {
        launcherBtn.appendChild(makeSpan('yumo-lb-dot is-pulse'));
        launcherBtn.appendChild(makeSpan('', en ? ('Room ' + safeCode) : ('等待中 · ' + safeCode)));
      } else {
        launcherBtn.appendChild(makeSvgIcon('home', 'yumo-lb-svg'));
        launcherBtn.appendChild(makeSpan('yumo-lb-txt', safeCode));
      }
      return;
    }
    if (activeRoomBadgeMode === 'live') {
      if (isBar) {
        launcherBtn.appendChild(makeSpan('yumo-lb-dot is-live'));
        launcherBtn.appendChild(makeSpan('', en ? 'Live Match' : '实时对战中'));
      } else {
        launcherBtn.appendChild(makeSvgIcon('swords', 'yumo-lb-svg'));
        launcherBtn.appendChild(makeSpan('yumo-lb-txt', en ? 'LIVE' : '对战中'));
      }
      return;
    }

    if (isBar) {
      launcherBtn.appendChild(makeSpan('yumo-lb-dot'));
      launcherBtn.appendChild(makeSpan('yumo-lb-bar-txt', en ? 'Lobby' : '联机大厅'));
      if (rooms > 0) {
        launcherBtn.appendChild(makeSpan('yumo-lb-cnt', en ? (rooms + ' open') : (rooms + '房')));
      } else if (totalOnline > 0) {
        launcherBtn.appendChild(makeSpan('yumo-lb-cnt', totalOnline + (en ? '' : '在线')));
      }
    } else {
      if (rooms > 0) {
        launcherBtn.appendChild(makeSpan('yumo-lb-fab-badge', String(rooms)));
      }
      launcherBtn.appendChild(makeSvgIcon('globe', 'yumo-lb-svg'));
      launcherBtn.appendChild(makeSpan('yumo-lb-txt', en ? 'Lobby' : '联机'));
    }
  }

  function formatAge(sec, en) {
    var s = Math.max(0, Number(sec || 0));
    if (s < 10) return en ? 'just now' : '刚刚开房';
    if (s < 60) return en ? (s + 's ago') : (s + '秒前');
    var m = Math.floor(s / 60);
    return en ? (m + 'm ago') : (m + '分钟前');
  }

  function renderLobbyDrawer() {
    if (!drawerRefs.root) return;
    var en = isEnglish();
    var gameId = detectGameId();
    var title = getGameTitle(gameId);
    var d = lastLobbyData;

    drawerRefs.gameTitle.textContent = title;
    if (d && d.ok) {
      var regionLabel = (d.region === 'cn-aliyun' || !en)
        ? (en ? ('Aliyun CN · ' + d.rttMs + 'ms') : ('阿里云国内直连 · ' + d.rttMs + 'ms'))
        : ('Global Edge · ' + d.rttMs + 'ms');
      drawerRefs.statusBadge.textContent = '● ' + regionLabel;
      drawerRefs.statusBadge.className = 'yumo-ld-region is-ok';
      drawerRefs.statGame.textContent = String(d.onlinePlayers || 0);
      drawerRefs.statRooms.textContent = String((d.waitingRooms || []).length);
      drawerRefs.statSite.textContent = String(d.totalSiteOnline || 0);
    } else {
      drawerRefs.statusBadge.textContent = en ? '● Connecting to Arena...' : '● 正在连接实时联机大厅...';
      drawerRefs.statusBadge.className = 'yumo-ld-region';
    }

    drawerRefs.visToggle.textContent = lobbyCreatePublic
      ? (en ? 'Visibility: Public Lobby (Anyone can join)' : '建房模式：公开大厅房（所有人可见可进）')
      : (en ? 'Visibility: Private Room (Code only)' : '建房模式：好友私密房（仅凭4位房号进）');
    drawerRefs.visToggle.className = 'yumo-ld-vis-btn' + (lobbyCreatePublic ? ' is-public' : '');

    // Waiting Rooms List for this game (NEVER fake rooms!)
    var listEl = drawerRefs.roomsList;
    while (listEl.firstChild) listEl.removeChild(listEl.firstChild);
    var waiting = (d && d.waitingRooms) ? d.waitingRooms : [];
    if (waiting.length === 0) {
      var empty = document.createElement('div');
      empty.className = 'yumo-ld-empty';
      empty.textContent = en
        ? 'No public rooms waiting right now. Tap "Create Public Room" above to host in 1s, or tap "Quick Match"!'
        : '当前暂无等待中的公开房。点上方「创建公开房」1 秒挂到大厅等人来战，或点「随机秒匹」马上开打！';
      listEl.appendChild(empty);
    } else {
      for (var i = 0; i < waiting.length; i++) {
        (function (rm) {
          var safeRmCode = cleanCode(rm.roomCode);
          var row = document.createElement('div');
          row.className = 'yumo-ld-room-card';

          var left = document.createElement('div');
          left.className = 'yumo-ld-room-info';
          var topLine = document.createElement('div');
          topLine.className = 'yumo-ld-room-top';
          var codeChip = document.createElement('span');
          codeChip.className = 'yumo-ld-code-chip';
          codeChip.textContent = '#' + safeRmCode;
          var hostSpan = document.createElement('span');
          hostSpan.className = 'yumo-ld-host';
          hostSpan.textContent = rm.hostNick || (en ? 'Host' : '房主');
          topLine.appendChild(codeChip);
          topLine.appendChild(hostSpan);

          var metaLine = document.createElement('div');
          metaLine.className = 'yumo-ld-room-meta';
          metaLine.textContent = (rm.playersCount || 1) + '/' + (rm.maxPlayers || 2) + (en ? ' seated · ' : ' 人在等 · ') + formatAge(rm.ageSec, en);

          left.appendChild(topLine);
          left.appendChild(metaLine);

          var joinBtn = document.createElement('button');
          joinBtn.type = 'button';
          joinBtn.className = 'yumo-ld-join-btn';
          joinBtn.setAttribute('data-room-code', safeRmCode);
          joinBtn.textContent = en ? 'Join →' : '一键进房 →';
          joinBtn.addEventListener('click', function () {
            dispatchLobbyAction('join', safeRmCode);
          });

          row.appendChild(left);
          row.appendChild(joinBtn);
          listEl.appendChild(row);
        })(waiting[i]);
      }
    }

    // Cross-game live public rooms (Web Hub only so Bilibili sandbox never links externally)
    var otherWrap = drawerRefs.otherWrap;
    var otherList = drawerRefs.otherList;
    var isWebHub = !!(global.location && global.location.pathname && global.location.pathname.indexOf('/play/') !== -1);
    var others = (isWebHub && d && d.otherWaitingRooms) ? d.otherWaitingRooms : [];
    if (others.length > 0) {
      otherWrap.style.display = 'block';
      while (otherList.firstChild) otherList.removeChild(otherList.firstChild);
      var suffix = en ? '-en' : '-cn';
      for (var j = 0; j < others.length; j++) {
        var or = others[j];
        var meta = GAME_CATALOG[or.gameId];
        if (!meta) continue;
        var safeOrCode = cleanCode(or.roomCode);
        var a = document.createElement('a');
        a.className = 'yumo-ld-other-card';
        a.href = '../' + meta.slug + suffix + '/index.html?room=' + encodeURIComponent(safeOrCode);
        a.textContent = (en ? meta.en : meta.cn) + ' · #' + safeOrCode + ' (' + (or.hostNick || 'Host') + ') →';
        otherList.appendChild(a);
      }
    } else {
      otherWrap.style.display = 'none';
    }

    // Keypad state
    drawerRefs.keypadBox.style.display = lobbyKeypadVisible ? 'block' : 'none';
    var disp = '';
    for (var c = 0; c < 4; c++) {
      disp += (c > 0 ? ' ' : '') + (lobbyCodeBuf.charAt(c) || '_');
    }
    drawerRefs.codeDisp.textContent = disp;
    drawerRefs.codeGo.disabled = lobbyCodeBuf.length < 4;
  }

  function refreshLobbyData() {
    var gameId = detectGameId();
    return fetchLobbies(gameId).then(function (data) {
      if (data) {
        lastLobbyData = data;
        renderLauncherLabel();
        if (lobbyOpen) renderLobbyDrawer();
      }
      return data;
    });
  }

  function openLobby() {
    if (!lobbyMounted) mountLobbyUI();
    if (!drawerMask) return;
    var wasOpen = lobbyOpen;
    lobbyOpen = true;
    drawerMask.classList.add('is-open');
    drawerMask.setAttribute('aria-hidden', 'false');
    if (!wasOpen) dispatchOverlayEvent(true);
    renderLobbyDrawer();
    // Non-blocking pre-warm fetch to /api/lobbies/:gameId (warms TLS + Worker isolate before WS connect)
    refreshLobbyData();
    if (lobbyPollTimer) clearInterval(lobbyPollTimer);
    lobbyPollTimer = setInterval(function () {
      if (lobbyOpen) refreshLobbyData();
    }, 5000);
  }

  function closeLobby() {
    var wasOpen = lobbyOpen;
    lobbyOpen = false;
    if (lobbyPollTimer) { clearInterval(lobbyPollTimer); lobbyPollTimer = null; }
    if (drawerMask) {
      drawerMask.classList.remove('is-open');
      drawerMask.setAttribute('aria-hidden', 'true');
    }
    if (wasOpen) dispatchOverlayEvent(false);
  }

  function onLobbyKeydown(ev) {
    if (!lobbyOpen) return;
    var isEsc = (ev && (ev.code === 'Escape' || ev.key === 'Escape' || ev.key === 'Esc' || ev.keyCode === 27));
    if (isEsc) {
      if (typeof ev.preventDefault === 'function') ev.preventDefault();
      closeLobby();
    }
  }

  function injectLobbyStyles() {
    if (document.getElementById('yumo-online-lobby-style')) return;
    var style = document.createElement('style');
    style.id = 'yumo-online-lobby-style';
    style.textContent =
      '.yumo-lobby-bar-btn,.yumo-lobby-fab,.yumo-ld-mask{' +
      '--yumo-accent:#2f9e73;--yumo-accent-2:#1f7a58;--yumo-accent-soft:rgba(47,158,115,0.20);--yumo-accent-line:rgba(94,210,164,0.52);' +
      '--yumo-gold:#e6c178;--yumo-gold-2:#d98b32;--yumo-surface:#141316;--yumo-surface-2:#1c1916;' +
      '--yumo-ink:#f7f3eb;--yumo-muted:#b9b2a4;--yumo-line:rgba(230,193,120,0.40);' +
      '}' +
      'body.dfc-body .yumo-lobby-bar-btn,body.dfc-body .yumo-lobby-fab,body.dfc-body .yumo-ld-mask,' +
      '[data-yumo-theme="warm-stall"]{' +
      '--yumo-accent:#38a090;--yumo-accent-2:#1e6459;--yumo-accent-soft:rgba(56,160,144,0.22);--yumo-accent-line:rgba(242,188,82,0.56);' +
      '--yumo-gold:#f2bc52;--yumo-gold-2:#c48422;--yumo-surface:#20110a;--yumo-surface-2:#2c180e;' +
      '--yumo-ink:#fff4de;--yumo-muted:#d9be98;--yumo-line:rgba(242,188,82,0.46);' +
      '}' +
      '.yumo-lobby-bar-btn{height:36px;min-height:36px;padding:0 10px;border-radius:999px;border:1px solid var(--yumo-accent-line);background:var(--yumo-accent-soft);color:var(--yumo-ink);font-size:11.5px;font-weight:900;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;white-space:nowrap;flex:0 0 auto;box-sizing:border-box;transition:transform .14s ease,border-color .14s ease;}' +
      '.yumo-lobby-bar-btn > * + *{margin-left:5px;}' +
      '.yumo-lobby-bar-btn:active{transform:scale(0.96);}' +
      '.yumo-lb-dot{width:7px;height:7px;border-radius:50%;background:var(--yumo-accent);flex-shrink:0;}' +
      '.yumo-lb-dot.is-pulse{background:var(--yumo-gold);animation:yumoLbPulse 1.2s infinite;}' +
      '.yumo-lb-dot.is-live{background:#d1452b;}' +
      '.yumo-lb-bar-txt{white-space:nowrap;}' +
      '.yumo-lb-cnt{padding:1px 5px;border-radius:999px;background:rgba(255,244,222,0.14);color:var(--yumo-gold);font-size:10px;font-weight:800;}' +
      '@media (max-width:410px){.yumo-lobby-bar-btn{padding:0 8px;font-size:11px;}.yumo-lb-cnt{display:none;}}' +
      '.yumo-lobby-fab{position:fixed;left:calc(8px + var(--notch-left, 0px));top:31.5%;z-index:42;min-width:44px;min-height:44px;width:46px;height:46px;box-sizing:border-box;border-radius:12px;border:1px solid var(--yumo-line);background:var(--yumo-surface-2);color:var(--yumo-ink);display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 6px 16px rgba(0,0,0,0.42);font-family:-apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;padding:2px 4px;}' +
      '.yumo-lobby-fab .yumo-lb-txt{margin-top:2px;}' +
      '.yumo-lobby-fab:active{transform:scale(0.95);}' +
      '.yumo-lb-svg{width:17px;height:17px;display:block;flex-shrink:0;}' +
      '.yumo-ld-ico-svg{width:14px;height:14px;display:inline-block;margin-right:4px;flex-shrink:0;vertical-align:middle;}' +
      '.yumo-lobby-anchor-badge{display:inline-flex;align-items:center;justify-content:center;min-width:16px;height:16px;margin-left:4px;padding:0 4px;border-radius:999px;background:var(--yumo-accent);color:#fff;font-size:10px;font-weight:900;line-height:1;vertical-align:middle;}' +
      '.yumo-lobby-anchor-badge.is-pulse{background:var(--yumo-gold);color:#1e1008;animation:yumoLbPulse 1.2s infinite;}' +
      '.yumo-lobby-anchor-badge.is-live{background:#d1452b;color:#fff;}' +
      '.yumo-lb-txt{font-size:10.5px;font-weight:900;color:var(--yumo-gold);line-height:1.1;white-space:nowrap;}' +
      '.yumo-lb-fab-badge{position:absolute;top:-5px;right:-5px;min-width:17px;height:17px;padding:0 4px;border-radius:999px;background:#c93d27;color:#fff;font-size:10px;font-weight:900;display:flex;align-items:center;justify-content:center;border:1.5px solid var(--yumo-surface);}' +
      'body.dfc-body .yumo-lobby-fab{left:calc(8px + var(--notch-left, 0px));top:calc(var(--notch-top, 54px) + 86px);bottom:auto;width:auto;min-width:44px;height:44px;padding:0 9px;flex-direction:row;border-radius:12px;}' +
      'body.dfc-body .yumo-lobby-fab .yumo-lb-txt{margin-top:0;margin-left:4px;font-size:11px;}' +
      'body.dfc-body.is-desktop .yumo-lobby-fab{left:10px;bottom:16px;top:auto;padding:0 12px;height:44px;border-radius:12px;}' +
      '@media (min-width:900px) and (min-height:520px){body.dfc-body .yumo-lobby-fab{left:10px;bottom:16px;top:auto;padding:0 12px;height:44px;border-radius:12px;}}' +
      'body.in-online-race #yumo-online-lobby-launcher{opacity:0 !important;pointer-events:none !important;}' +
      '.yumo-ld-mask{position:fixed;top:0;right:0;bottom:0;left:0;z-index:96;display:none;align-items:flex-end;justify-content:center;background:rgba(12,7,4,0.86);padding:12px 8px;padding-top:calc(12px + var(--notch-top, env(safe-area-inset-top, 0px)));padding-right:calc(8px + var(--notch-right, env(safe-area-inset-right, 0px)));padding-bottom:calc(12px + var(--notch-bottom, env(safe-area-inset-bottom, 0px)));padding-left:calc(8px + var(--notch-left, env(safe-area-inset-left, 0px)));box-sizing:border-box;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","PingFang SC",sans-serif;}' +
      '.yumo-ld-mask.is-open{display:flex;}' +
      '@media(min-width:600px){.yumo-ld-mask{align-items:center;}}' +
      '.yumo-ld-sheet{width:100%;max-width:440px;max-height:86vh;max-height:86dvh;display:flex;flex-direction:column;overflow:hidden;overscroll-behavior:contain;touch-action:pan-y;-webkit-overflow-scrolling:touch;border-radius:20px;background:var(--yumo-surface);background:linear-gradient(160deg,var(--yumo-surface-2) 0%,var(--yumo-surface) 100%);border:1px solid var(--yumo-line);box-shadow:0 24px 64px rgba(0,0,0,0.75);color:var(--yumo-ink);padding:0;box-sizing:border-box;}' +
      '.yumo-ld-head{flex-shrink:0;display:flex;align-items:flex-start;justify-content:space-between;padding:14px 14px 12px;border-bottom:1px solid rgba(255,244,222,0.10);box-sizing:border-box;}' +
      '.yumo-ld-body{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;-webkit-overflow-scrolling:touch;padding:12px 12px 16px;box-sizing:border-box;}' +
      '.yumo-ld-kicker{font-size:11px;font-weight:800;letter-spacing:.7px;color:var(--yumo-gold);}' +
      '.yumo-ld-title{font-size:18px;font-weight:900;margin-top:2px;color:var(--yumo-ink);}' +
      '.yumo-ld-region{display:inline-block;margin-top:5px;font-size:11px;font-weight:700;padding:3px 9px;border-radius:999px;background:rgba(255,244,222,0.08);color:var(--yumo-muted);}' +
      '.yumo-ld-region.is-ok{background:var(--yumo-accent-soft);color:var(--yumo-ink);border:1px solid var(--yumo-accent-line);}' +
      '.yumo-ld-close{min-width:44px;min-height:44px;width:44px;height:44px;box-sizing:border-box;margin-left:10px;border-radius:999px;border:1px solid rgba(255,244,222,0.22);background:rgba(255,244,222,0.08);color:var(--yumo-ink);font-size:16px;cursor:pointer;flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;}' +
      '.yumo-ld-stats{display:flex;margin:0 -4px 12px;}' +
      '.yumo-ld-stat{flex:1 1 0;min-width:0;margin:0 4px;padding:9px 8px;border-radius:12px;background:rgba(255,244,222,0.05);border:1px solid rgba(255,244,222,0.10);text-align:center;}' +
      '.yumo-ld-stat b{display:block;font-size:18px;font-weight:900;color:var(--yumo-gold);line-height:1.1;}' +
      '.yumo-ld-stat span{display:block;font-size:10.5px;color:var(--yumo-muted);margin-top:3px;}' +
      '.yumo-ld-actions{display:flex;margin:0 -4px 8px;}' +
      '.yumo-ld-btn{flex:1 1 0;min-width:44px;margin:0 4px;min-height:44px;height:44px;box-sizing:border-box;border-radius:12px;font-size:13px;font-weight:900;cursor:pointer;border:none;display:inline-flex;align-items:center;justify-content:center;padding:0 8px;}' +
      '.yumo-ld-btn.is-primary{background:linear-gradient(135deg,var(--yumo-gold),var(--yumo-gold-2));color:#1e1008;box-shadow:0 6px 16px rgba(0,0,0,0.28);}' +
      '.yumo-ld-btn.is-emerald{background:linear-gradient(135deg,var(--yumo-accent),var(--yumo-accent-2));color:#f7fffb;box-shadow:0 6px 16px rgba(0,0,0,0.28);}' +
      '.yumo-ld-vis-btn{width:100%;min-width:44px;min-height:44px;padding:6px 10px;display:flex;align-items:center;justify-content:center;box-sizing:border-box;border-radius:10px;border:1px solid rgba(255,244,222,0.16);background:rgba(255,244,222,0.04);color:var(--yumo-muted);font-size:11.5px;font-weight:700;cursor:pointer;margin-bottom:12px;text-align:center;}' +
      '.yumo-ld-vis-btn.is-public{border-color:var(--yumo-accent-line);color:var(--yumo-ink);background:var(--yumo-accent-soft);}' +
      '.yumo-ld-sec-head{display:flex;align-items:center;justify-content:space-between;margin:8px 0 7px;}' +
      '.yumo-ld-sec-title{font-size:12px;font-weight:800;color:var(--yumo-gold);letter-spacing:.4px;}' +
      '.yumo-ld-refresh{min-width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;border:1px solid rgba(255,244,222,0.18);background:rgba(255,244,222,0.06);color:var(--yumo-ink);font-size:11.5px;font-weight:700;padding:0 12px;border-radius:999px;cursor:pointer;margin-left:8px;flex-shrink:0;}' +
      '.yumo-ld-rooms{display:flex;flex-direction:column;margin-bottom:10px;}' +
      '.yumo-ld-rooms > * + *{margin-top:8px;}' +
      '.yumo-ld-empty{padding:14px 12px;border-radius:12px;background:rgba(255,244,222,0.04);border:1px dashed var(--yumo-line);color:var(--yumo-muted);font-size:12px;line-height:1.5;text-align:center;}' +
      '.yumo-ld-room-card{display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-radius:14px;background:rgba(242,188,82,0.08);border:1px solid var(--yumo-line);}' +
      '.yumo-ld-room-top{display:flex;align-items:center;}' +
      '.yumo-ld-code-chip{padding:2px 7px;border-radius:6px;background:rgba(0,0,0,0.42);border:1px solid var(--yumo-line);color:var(--yumo-gold);font-size:12px;font-weight:900;letter-spacing:1px;}' +
      '.yumo-ld-host{font-size:13px;font-weight:800;color:var(--yumo-ink);margin-left:7px;}' +
      '.yumo-ld-room-meta{font-size:11px;color:var(--yumo-muted);margin-top:3px;}' +
      '.yumo-ld-join-btn{min-height:44px;min-width:44px;display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;padding:0 14px;margin-left:10px;border-radius:10px;border:none;background:linear-gradient(135deg,var(--yumo-gold),var(--yumo-gold-2));color:#1e1008;font-size:12.5px;font-weight:900;cursor:pointer;white-space:nowrap;flex-shrink:0;}' +
      '.yumo-ld-other-wrap{margin-top:10px;padding-top:10px;border-top:1px solid rgba(255,244,222,0.10);}' +
      '.yumo-ld-other-list{display:flex;flex-direction:column;margin-top:6px;}' +
      '.yumo-ld-other-list > * + *{margin-top:6px;}' +
      '.yumo-ld-other-card{display:flex;align-items:center;min-height:44px;box-sizing:border-box;padding:6px 11px;border-radius:10px;background:rgba(255,244,222,0.05);border:1px solid rgba(255,244,222,0.12);color:var(--yumo-gold);font-size:12px;font-weight:700;text-decoration:none;}' +
      '.yumo-ld-kp-toggle{width:100%;min-width:44px;min-height:44px;display:flex;align-items:center;justify-content:center;box-sizing:border-box;padding:6px 12px;border-radius:12px;border:1px solid var(--yumo-line);background:rgba(242,188,82,0.08);color:var(--yumo-gold);font-size:12.5px;font-weight:800;cursor:pointer;margin-top:4px;}' +
      '.yumo-ld-kp-box{margin-top:10px;padding:10px 8px;border-radius:14px;background:rgba(0,0,0,0.34);border:1px solid rgba(255,244,222,0.12);}' +
      '.yumo-ld-kp-disp{text-align:center;font-size:22px;font-weight:900;letter-spacing:6px;color:var(--yumo-gold);padding:6px 0 10px;}' +
      '.yumo-ld-kp-grid{display:flex;flex-wrap:wrap;margin:-2px;}' +
      '.yumo-ld-kp-key{width:calc(16.6667% - 4px);min-width:44px;min-height:44px;margin:2px;height:44px;border-radius:8px;border:1px solid rgba(255,244,222,0.16);background:rgba(255,244,222,0.08);color:var(--yumo-ink);font-size:13px;font-weight:800;cursor:pointer;padding:0;box-sizing:border-box;}' +
      '@media(max-width:360px){.yumo-ld-kp-key{width:calc(20% - 4px);}}' +
      '.yumo-ld-kp-key:active{background:var(--yumo-gold);color:#1e1008;}' +
      '.yumo-ld-kp-foot{display:flex;margin:8px -3px 0;}' +
      '.yumo-ld-kp-act{flex:1 1 0;min-width:44px;margin:0 3px;min-height:44px;height:44px;box-sizing:border-box;border-radius:9px;border:1px solid rgba(255,244,222,0.18);background:rgba(255,244,222,0.08);color:var(--yumo-ink);font-size:12px;font-weight:800;cursor:pointer;}' +
      '.yumo-ld-kp-act.is-go{flex:2 1 0;border:none;background:linear-gradient(135deg,var(--yumo-gold),var(--yumo-gold-2));color:#1e1008;}' +
      '.yumo-ld-kp-act:disabled{opacity:0.42;cursor:not-allowed;}' +
      '@keyframes yumoLbPulse{0%,100%{opacity:1;}50%{opacity:0.35;}}';
    document.head.appendChild(style);
  }

  function buildDrawerDOM() {
    var en = isEnglish();
    drawerMask = document.createElement('div');
    drawerMask.className = 'yumo-ld-mask';
    drawerMask.id = 'yumo-online-lobby-drawer';
    drawerMask.setAttribute('role', 'dialog');
    drawerMask.setAttribute('aria-modal', 'true');
    drawerMask.setAttribute('aria-hidden', 'true');
    drawerMask.addEventListener('click', function (ev) {
      if (ev.target === drawerMask) closeLobby();
    });

    var sheet = document.createElement('div');
    sheet.className = 'yumo-ld-sheet';

    // Pinned Header (non-scrolling so close button is always reachable)
    var head = document.createElement('div');
    head.className = 'yumo-ld-head';
    var hLeft = document.createElement('div');
    var kicker = document.createElement('div');
    kicker.className = 'yumo-ld-kicker';
    kicker.appendChild(makeSvgIcon('globe', 'yumo-ld-ico-svg'));
    kicker.appendChild(document.createTextNode(en ? 'LIVE MULTIPLAYER LOBBY' : '实时在线联机大厅'));
    var gTitle = document.createElement('div');
    gTitle.className = 'yumo-ld-title';
    var statusBadge = document.createElement('div');
    statusBadge.className = 'yumo-ld-region';
    hLeft.appendChild(kicker);
    hLeft.appendChild(gTitle);
    hLeft.appendChild(statusBadge);

    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'yumo-ld-close';
    closeBtn.setAttribute('aria-label', 'Close');
    closeBtn.textContent = '×';
    closeBtn.addEventListener('click', closeLobby);
    head.appendChild(hLeft);
    head.appendChild(closeBtn);
    sheet.appendChild(head);

    // Scrollable Body
    var body = document.createElement('div');
    body.className = 'yumo-ld-body';

    // 3 Stats
    var stats = document.createElement('div');
    stats.className = 'yumo-ld-stats';
    function makeStat(label) {
      var box = document.createElement('div');
      box.className = 'yumo-ld-stat';
      var b = document.createElement('b');
      b.textContent = '--';
      var s = document.createElement('span');
      s.textContent = label;
      box.appendChild(b);
      box.appendChild(s);
      stats.appendChild(box);
      return b;
    }
    var statGame = makeStat(en ? 'In This Game' : '本游戏在线');
    var statRooms = makeStat(en ? 'Open Rooms' : '等待公开房');
    var statSite = makeStat(en ? 'Arcade Online' : '全站在线');
    body.appendChild(stats);

    // Primary Actions
    var actRow = document.createElement('div');
    actRow.className = 'yumo-ld-actions';
    var quickBtn = document.createElement('button');
    quickBtn.type = 'button';
    quickBtn.id = 'yumo-ld-quick-btn';
    quickBtn.className = 'yumo-ld-btn is-primary';
    quickBtn.appendChild(makeSvgIcon('bolt', 'yumo-ld-ico-svg'));
    quickBtn.appendChild(document.createTextNode(en ? 'Quick Match' : '随机秒匹'));
    quickBtn.addEventListener('click', function () { dispatchLobbyAction('quick'); });

    var createBtn = document.createElement('button');
    createBtn.type = 'button';
    createBtn.id = 'yumo-ld-create-btn';
    createBtn.className = 'yumo-ld-btn is-emerald';
    function renderCreateBtnLabel() {
      while (createBtn.firstChild) createBtn.removeChild(createBtn.firstChild);
      if (lobbyCreatePublic) {
        createBtn.appendChild(makeSvgIcon('home-dark', 'yumo-ld-ico-svg'));
        createBtn.appendChild(document.createTextNode(en ? 'Create Public Room' : '创建公开房'));
      } else {
        createBtn.appendChild(makeSvgIcon('lock', 'yumo-ld-ico-svg'));
        createBtn.appendChild(document.createTextNode(en ? 'Create Private Room' : '创建私密房'));
      }
    }
    renderCreateBtnLabel();
    createBtn.addEventListener('click', function () { dispatchLobbyAction('create'); });
    actRow.appendChild(quickBtn);
    actRow.appendChild(createBtn);
    body.appendChild(actRow);

    // Public vs Private Toggle
    var visToggle = document.createElement('button');
    visToggle.type = 'button';
    visToggle.className = 'yumo-ld-vis-btn is-public';
    visToggle.addEventListener('click', function () {
      lobbyCreatePublic = !lobbyCreatePublic;
      renderCreateBtnLabel();
      renderLobbyDrawer();
    });
    body.appendChild(visToggle);

    // Public Rooms Header
    var secHead = document.createElement('div');
    secHead.className = 'yumo-ld-sec-head';
    var secTitle = document.createElement('div');
    secTitle.className = 'yumo-ld-sec-title';
    secTitle.textContent = en ? 'OPEN PUBLIC ROOMS (AUTO-REFRESH 5S)' : '公开等待房间（每 5 秒自动刷新）';
    var refBtn = document.createElement('button');
    refBtn.type = 'button';
    refBtn.className = 'yumo-ld-refresh';
    refBtn.textContent = en ? 'Refresh' : '立即刷新';
    refBtn.addEventListener('click', function () { refreshLobbyData(); });
    secHead.appendChild(secTitle);
    secHead.appendChild(refBtn);
    body.appendChild(secHead);

    var roomsList = document.createElement('div');
    roomsList.className = 'yumo-ld-rooms';
    roomsList.id = 'yumo-ld-rooms-list';
    body.appendChild(roomsList);

    // Manual 4-Char Code Keypad Toggle (pure buttons, no text fields)
    var kpToggle = document.createElement('button');
    kpToggle.type = 'button';
    kpToggle.id = 'yumo-ld-kp-toggle';
    kpToggle.className = 'yumo-ld-kp-toggle';
    kpToggle.appendChild(makeSvgIcon('hash', 'yumo-ld-ico-svg'));
    kpToggle.appendChild(document.createTextNode(en ? 'Enter 4-Char Room Code' : '输入好友 4 位房号进房'));
    kpToggle.addEventListener('click', function () {
      lobbyKeypadVisible = !lobbyKeypadVisible;
      renderLobbyDrawer();
    });
    body.appendChild(kpToggle);

    var kpBox = document.createElement('div');
    kpBox.className = 'yumo-ld-kp-box';
    kpBox.style.display = 'none';
    var codeDisp = document.createElement('div');
    codeDisp.className = 'yumo-ld-kp-disp';
    kpBox.appendChild(codeDisp);

    var kpGrid = document.createElement('div');
    kpGrid.className = 'yumo-ld-kp-grid';
    for (var i = 0; i < ROOM_CHARS.length; i++) {
      (function (ch) {
        var kb = document.createElement('button');
        kb.type = 'button';
        kb.className = 'yumo-ld-kp-key';
        kb.setAttribute('data-key', ch);
        kb.textContent = ch;
        kb.addEventListener('click', function () {
          if (lobbyCodeBuf.length < 4) {
            lobbyCodeBuf += ch;
            renderLobbyDrawer();
          }
        });
        kpGrid.appendChild(kb);
      })(ROOM_CHARS.charAt(i));
    }
    kpBox.appendChild(kpGrid);

    var kpFoot = document.createElement('div');
    kpFoot.className = 'yumo-ld-kp-foot';
    var clrBtn = document.createElement('button');
    clrBtn.type = 'button';
    clrBtn.className = 'yumo-ld-kp-act';
    clrBtn.textContent = en ? 'Clear' : '清空';
    clrBtn.addEventListener('click', function () { lobbyCodeBuf = ''; renderLobbyDrawer(); });

    var bkBtn = document.createElement('button');
    bkBtn.type = 'button';
    bkBtn.className = 'yumo-ld-kp-act';
    bkBtn.textContent = en ? 'Del' : '退格';
    bkBtn.addEventListener('click', function () { lobbyCodeBuf = lobbyCodeBuf.slice(0, -1); renderLobbyDrawer(); });

    var goBtn = document.createElement('button');
    goBtn.type = 'button';
    goBtn.className = 'yumo-ld-kp-act is-go';
    goBtn.textContent = en ? 'Join Room →' : '进房开战 →';
    goBtn.addEventListener('click', function () {
      if (lobbyCodeBuf.length === 4) {
        var code = lobbyCodeBuf;
        lobbyCodeBuf = '';
        dispatchLobbyAction('join', code);
      }
    });
    kpFoot.appendChild(clrBtn);
    kpFoot.appendChild(bkBtn);
    kpFoot.appendChild(goBtn);
    kpBox.appendChild(kpFoot);
    body.appendChild(kpBox);

    // Cross-game live rooms section (Web Hub only)
    var otherWrap = document.createElement('div');
    otherWrap.className = 'yumo-ld-other-wrap';
    otherWrap.style.display = 'none';
    var otherTitle = document.createElement('div');
    otherTitle.className = 'yumo-ld-sec-title';
    otherTitle.textContent = en ? 'LIVE ROOMS IN OTHER GAMES' : '游乐场其他游戏也有真人等你开黑';
    var otherList = document.createElement('div');
    otherList.className = 'yumo-ld-other-list';
    otherWrap.appendChild(otherTitle);
    otherWrap.appendChild(otherList);
    body.appendChild(otherWrap);

    sheet.appendChild(body);
    drawerMask.appendChild(sheet);
    applyThemeAttr(drawerMask);
    document.body.appendChild(drawerMask);
    document.addEventListener('keydown', onLobbyKeydown);

    drawerRefs = {
      root: drawerMask,
      gameTitle: gTitle,
      statusBadge: statusBadge,
      statGame: statGame,
      statRooms: statRooms,
      statSite: statSite,
      visToggle: visToggle,
      roomsList: roomsList,
      otherWrap: otherWrap,
      otherList: otherList,
      keypadBox: kpBox,
      codeDisp: codeDisp,
      codeGo: goBtn
    };
  }

  function attachLauncher() {
    var hubBar = document.querySelector('.yumo-hub-bar');
    var hideFab = !!(customAdapter && customAdapter.hideFloatingFab === true);
    if (launcherBtn && launcherBtn.parentNode) {
      if (hideFab && !hubBar && launcherBtn.classList.contains('yumo-lobby-fab')) {
        launcherBtn.parentNode.removeChild(launcherBtn);
        launcherBtn = null;
        renderLauncherLabel();
        return;
      }
      // If hub-bar appeared after initial mount, relocate FAB into hub-bar center
      if (hubBar && !launcherBtn.classList.contains('yumo-lobby-bar-btn')) {
        launcherBtn.parentNode.removeChild(launcherBtn);
        launcherBtn = null;
      } else {
        return;
      }
    }
    if (hideFab && !hubBar) {
      renderLauncherLabel();
      return;
    }
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'yumo-online-lobby-launcher';
    btn.setAttribute('aria-label', isEnglish() ? 'Open Live Online Lobby' : '打开在线联机大厅');
    btn.addEventListener('click', openLobby);
    if (hubBar) {
      btn.className = 'yumo-lobby-bar-btn';
      var nextLink = hubBar.querySelector('.yumo-hub-next');
      if (nextLink) hubBar.insertBefore(btn, nextLink);
      else hubBar.appendChild(btn);
    } else {
      btn.className = 'yumo-lobby-fab';
      document.body.appendChild(btn);
    }
    launcherBtn = btn;
    applyThemeAttr(launcherBtn);
    renderLauncherLabel();
  }

  function mountLobbyUI() {
    if (lobbyMounted || !isAvailable() || !document || !document.body) return;
    // Only auto-mount inside actual playable pages (skip non-game utility pages unless registered)
    var gid = detectGameId();
    if (!gid && !customAdapter) return;
    lobbyMounted = true;
    injectLobbyStyles();
    buildDrawerDOM();
    attachLauncher();
    // Re-check for .yumo-hub-bar once after hub-bar.js runs
    setTimeout(attachLauncher, 280);
    // Initial lightweight lobby count fetch
    refreshLobbyData();
    // Universal ?room=XXXX auto-join when adapter supports onJoinRoom (or sausage built-in)
    tryBootAutoJoin(gid);
    // Gentle background refresh every 25s ONLY while page is visible and NOT in active gameplay (BLD-13)
    function startBgPoll() {
      if (!bgPollTimer) {
        bgPollTimer = setInterval(function () {
          if (!document.hidden && !lobbyOpen && !isInActiveGameplay()) refreshLobbyData();
        }, 25000);
      }
    }
    function stopBgPoll() {
      if (bgPollTimer) { clearInterval(bgPollTimer); bgPollTimer = null; }
    }
    startBgPoll();
    if (typeof document.addEventListener === 'function') {
      document.addEventListener('visibilitychange', function () {
        if (document.hidden) stopBgPoll();
        else if (lobbyMounted) startBgPoll();
      });
    }
    if (typeof global.addEventListener === 'function') {
      global.addEventListener('pagehide', function () {
        stopBgPoll();
        if (lobbyPollTimer) { clearInterval(lobbyPollTimer); lobbyPollTimer = null; }
      });
      global.addEventListener('pageshow', function (ev) {
        if (ev && ev.persisted && lobbyMounted) startBgPoll();
      });
    }
  }

  if (document) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () { setTimeout(mountLobbyUI, 80); });
    } else {
      setTimeout(mountLobbyUI, 80);
    }
  }

  global.YumoOnlineArena = {
    version: '1.3.1',
    region: isEnglish() ? 'global-cf' : 'cn-aliyun',
    endpoint: ENDPOINT,
    httpEndpoint: HTTP_ENDPOINT,
    isAvailable: isAvailable,
    getUrlRoomCode: getUrlRoomCode,
    buildInviteUrl: buildInviteUrl,
    buildInviteText: buildInviteText,
    createRoom: createRoom,
    joinRoom: joinRoom,
    quickMatch: quickMatch,
    sendAction: sendAction,
    syncState: syncState,
    sendEmote: sendEmote,
    startMatch: startMatch,
    requestRematch: requestRematch,
    leave: leave,
    getMeta: function () { return activeMeta; },
    fetchRaidState: fetchRaidState,
    submitRaidHit: submitRaidHit,
    fetchLobbies: fetchLobbies,
    registerLobbyAdapter: registerLobbyAdapter,
    openLobby: openLobby,
    closeLobby: closeLobby
  };
})(window);
