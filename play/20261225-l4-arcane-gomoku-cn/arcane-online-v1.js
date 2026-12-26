/* YU MO Arcane Gomoku — Isolated Online 1v1 Transport Adapter v4.2
 * Strictly injected ONLY into Web Hub (moyuziya.github.io/play) and Bilibili Toy builds!
 * NEVER bundled into Xiaohongshu offline ZIP or Douyin offline static mirror.
 * Pure ES5 (Chrome 61+ / iOS Safari 12+ compatible).
 */
(function (global) {
  'use strict';

  var WS_BASE = 'wss://yumo-arcane-gomoku-duel.yumo-site-telemetry.workers.dev';
  var ROOM_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  var ws = null;
  var pingTimer = null;
  var activeCode = '';
  var manualClose = false;

  function isEnglish() {
    var lang = (document && document.documentElement && document.documentElement.lang) ? document.documentElement.lang : '';
    return /^en/i.test(lang);
  }

  function genCode() {
    var out = '';
    for (var i = 0; i < 4; i++) {
      out += ROOM_CHARS.charAt(Math.floor(Math.random() * ROOM_CHARS.length));
    }
    return out;
  }

  function buildInviteText(code) {
    var loc = global.location;
    var isWebHub = loc && /moyuziya\.github\.io/i.test(loc.hostname || '');
    if (isWebHub) {
      var shareUrl = loc.origin + loc.pathname + '?room=' + encodeURIComponent(code);
      return isEnglish()
        ? ('Duel me live in Arcane Gomoku! Room [' + code + '] ' + shareUrl)
        : ('来《技能五子棋》跟我实时 1v1 技能大乱斗！房号【' + code + '】直达：' + shareUrl);
    }
    return isEnglish()
      ? ('Duel me live in Arcane Gomoku! Open 2P Duel -> Live Room & enter code: ' + code)
      : ('来《技能五子棋》跟我实时 1v1 技能大乱斗！点「双人对战→联机」输入房号：' + code);
  }

  function cleanupSocket() {
    if (pingTimer) { clearInterval(pingTimer); pingTimer = null; }
    if (ws) {
      try { ws.onopen = ws.onmessage = ws.onerror = ws.onclose = null; ws.close(); } catch (e) {}
      ws = null;
    }
  }

  function getEngine() {
    return global.__ARCANE_GOMOKU_ENGINE || null;
  }

  function resolvePlayerNick(fallbackNick) {
    var base = String(fallbackNick || (isEnglish() ? 'Challenger' : '江湖棋手')).trim().slice(0, 12);
    var toy = (typeof global.toy !== 'undefined' && global.toy) ? global.toy : null;
    if (toy && typeof toy.getIdentityToken === 'function') {
      return Promise.resolve(toy.getIdentityToken()).then(function (res) {
        if (res && (res.nickname || res.uname)) return String(res.nickname || res.uname).slice(0, 12);
        return base;
      }, function () {
        return base;
      });
    }
    return Promise.resolve(base);
  }

  function connectRoom(code, isCreate, opts) {
    var eng = getEngine();
    if (!eng) return;
    if (typeof global.WebSocket !== 'function') {
      eng.onOnlineStatus({
        status: 'error',
        message: isEnglish() ? 'WebSocket unavailable here. Use Offline Challenge Code below!' : '当前容器暂不支持实时联网，请使用下方「离线战局挑战码」或同屏面对面！'
      });
      return;
    }
    manualClose = true;
    cleanupSocket();
    manualClose = false;

    var cleanCode = String(code || '').toUpperCase().replace(/[^A-Z2-9]/g, '').slice(0, 6);
    if (cleanCode.length < 4) {
      eng.onOnlineStatus({ status: 'error', message: isEnglish() ? 'Invalid 4-char room code' : '请输入有效 4 位房间码' });
      return;
    }
    activeCode = cleanCode;

    resolvePlayerNick(opts && opts.nickname).then(function (nick) {
      var elo = Number((opts && opts.elo) || 1000) || 1000;
      var url = WS_BASE + '/ws/room/' + encodeURIComponent(cleanCode) +
        '?create=' + (isCreate ? '1' : '0') +
        '&nick=' + encodeURIComponent(nick) +
        '&elo=' + encodeURIComponent(String(elo));

      try {
        ws = new global.WebSocket(url);
      } catch (err) {
        eng.onOnlineStatus({
          status: 'error',
          message: isEnglish() ? 'Cannot open live room here. Use Offline Challenge Code!' : '实时联机连接失败，可先用同屏双人或离线挑战码！'
        });
        return;
      }

      ws.onopen = function () {
        pingTimer = setInterval(function () {
          if (ws && ws.readyState === 1) {
            try { ws.send(JSON.stringify({ type: 'ping' })); } catch (e) {}
          }
        }, 18000);
      };

      ws.onmessage = function (ev) {
        var msg = null;
        try { msg = JSON.parse(ev.data); } catch (e) { return; }
        if (!msg || typeof msg !== 'object') return;
        if (msg.type === 'waiting') {
          eng.onOnlineStatus({
            status: 'waiting',
            roomCode: msg.roomCode || cleanCode,
            inviteText: buildInviteText(msg.roomCode || cleanCode)
          });
        } else if (msg.type === 'match_start') {
          eng.startOnlineMatch({
            roomCode: msg.roomCode || cleanCode,
            myColor: msg.myColor,
            opponentName: msg.opponentName,
            turnSeconds: msg.turnSeconds || 20
          });
        } else if (msg.type === 'action' && msg.payload) {
          eng.applyRemoteAction(msg.payload);
        } else if (msg.type === 'opponent_left') {
          eng.onOnlineStatus({ status: 'opponent_left' });
        } else if (msg.type === 'error') {
          eng.onOnlineStatus({ status: 'error', message: msg.message || 'Room error' });
        }
      };

      ws.onerror = function () {
        if (!manualClose) {
          eng.onOnlineStatus({
            status: 'disconnected',
            message: isEnglish() ? 'Connection interrupted. Try rejoining or use Offline Code.' : '网络波动或当前容器受限，请重试或使用同屏/离线挑战码'
          });
        }
      };

      ws.onclose = function () {
        if (pingTimer) { clearInterval(pingTimer); pingTimer = null; }
        if (!manualClose && activeCode) {
          eng.onOnlineStatus({
            status: 'disconnected',
            message: isEnglish() ? 'Room connection closed.' : '联机房连接已断开，可重新开房或使用离线挑战码'
          });
        }
      };
    });
  }

  function sendJson(obj) {
    if (ws && ws.readyState === 1) {
      try { ws.send(JSON.stringify(obj)); return true; } catch (e) {}
    }
    return false;
  }

  function boot() {
    var eng = getEngine();
    if (!eng || typeof eng.registerOnlineTransport !== 'function') return;
    eng.registerOnlineTransport({
      createRoom: function (opts) {
        connectRoom(genCode(), true, opts || {});
      },
      joinRoom: function (code, opts) {
        connectRoom(code, false, opts || {});
      },
      leaveRoom: function () {
        manualClose = true;
        activeCode = '';
        cleanupSocket();
      },
      sendAction: function (payload) {
        sendJson({ type: 'action', payload: payload });
      },
      requestRematch: function () {
        sendJson({ type: 'rematch' });
      }
    });

    // Auto-prefill room code if opened via ?room=XXXX share link!
    var search = (global.location && global.location.search) ? global.location.search : '';
    var m = search.match(/[?&]room=([A-Za-z0-9]{4,6})\b/);
    if (m && m[1] && typeof eng.prefillJoinCode === 'function') {
      eng.prefillJoinCode(m[1].toUpperCase());
    }
  }

  if (document && document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})(window);
