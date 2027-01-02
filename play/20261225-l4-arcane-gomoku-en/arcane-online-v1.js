/* YU MO Arcane Gomoku — Universal Online Arena + Quickmatch Adapter v5.0
 * Enabled ONLY in online-capable web and arcade builds.
 * Excluded from standalone offline archives.
 * Connects to the shared online arena transport via window.YumoOnlineArena.
 * Pure ES5 (Chrome 61+ / iOS Safari 12+ compatible). Zero free-text fields, zero flex gap, zero inset.
 */
(function (global) {
  'use strict';

  var GAME_ID = 'arcane-gomoku';
  var REJOIN_GRACE_MS = 15000;
  var GHOST_NICKS_CN = [
    '寒江孤弈', '天元九段', '赤焰棋狂', '沧澜剑圣',
    '紫檀听雨', '青岚散人', '墨池破阵', '昆仑棋隐',
    '飞沙断魂', '霜月弈客', '龙渊棋痴', '星河弈手'
  ];
  var GHOST_NICKS_EN = [
    'Jade Master', '9-Dan Ghost', 'Crimson Blade', 'Frost Sage',
    'Celestial Hand', 'Obsidian Fox', 'Storm Gambits', 'Ink Ronin',
    'Lotus Warden', 'Sunless Crown', 'Azure Seer', 'Star Sovereign'
  ];

  var roundCounter = 1;
  var activeSession = null; // { roomCode, seat, nick, elo, lastActiveTs, disconnected, isGhost }
  var rejoinHooked = false;

  function isEnglish() {
    var lang = (document && document.documentElement && document.documentElement.lang) ? document.documentElement.lang : '';
    return /^en/i.test(lang);
  }

  function getEngine() {
    return global.__ARCANE_GOMOKU_ENGINE || null;
  }

  function getArena() {
    return global.YumoOnlineArena || null;
  }

  function applyArenaLobbyTheme() {
    if (typeof document === 'undefined' || !document.head) return;
    if (document.getElementById('yumo-gomoku-lobby-theme')) return;
    var st = document.createElement('style');
    st.id = 'yumo-gomoku-lobby-theme';
    st.textContent =
      '#yumoOnlineLobbyModal .yumo-ld-sheet,.yumo-ld-sheet{' +
        'background:linear-gradient(165deg,#241811 0%,#16100c 100%)!important;' +
        'border:1.5px solid rgba(224,184,101,0.58)!important;' +
        'box-shadow:0 24px 64px rgba(0,0,0,0.82)!important;' +
        'color:#f8f0e0!important;' +
      '}' +
      '#yumoOnlineLobbyModal .yumo-ld-title,.yumo-ld-title{' +
        'font-family:"Songti SC","STSong","Noto Serif SC",Georgia,serif!important;' +
        'color:#fffbeb!important;' +
      '}' +
      '#yumoOnlineLobbyModal .yumo-ld-kicker,.yumo-ld-kicker{color:#e0b865!important;}' +
      '#yumoOnlineLobbyModal .yumo-ld-close,.yumo-ld-close{' +
        'width:44px!important;height:44px!important;min-width:44px!important;min-height:44px!important;' +
        'border:1px solid rgba(224,184,101,0.45)!important;background:rgba(224,184,101,0.12)!important;color:#fffbeb!important;font-size:18px!important;' +
      '}' +
      '#yumoOnlineLobbyModal .yumo-ld-btn,.yumo-ld-btn{min-height:44px!important;height:44px!important;border-radius:11px!important;}' +
      '#yumoOnlineLobbyModal .yumo-ld-btn.is-primary,.yumo-ld-btn.is-primary{' +
        'background:linear-gradient(135deg,#e0b865 0%,#b87a24 100%)!important;color:#1d1208!important;' +
        'box-shadow:0 6px 18px rgba(224,184,101,0.28)!important;' +
      '}' +
      '#yumoOnlineLobbyModal .yumo-ld-btn.is-emerald,.yumo-ld-btn.is-emerald{' +
        'background:linear-gradient(135deg,#c83e37 0%,#8f221c 100%)!important;color:#fffbeb!important;' +
        'border:1px solid rgba(224,184,101,0.52)!important;box-shadow:0 6px 18px rgba(200,62,55,0.28)!important;' +
      '}' +
      '#yumoOnlineLobbyModal .yumo-ld-region.is-ok,.yumo-ld-region.is-ok{' +
        'background:rgba(224,184,101,0.16)!important;color:#f4d58a!important;border:1px solid rgba(224,184,101,0.44)!important;' +
      '}' +
      '#yumoOnlineLobbyModal .yumo-ld-vis-btn.is-public,.yumo-ld-vis-btn.is-public{' +
        'border-color:rgba(224,184,101,0.48)!important;color:#f4d58a!important;background:rgba(224,184,101,0.1)!important;' +
      '}' +
      '#yumoOnlineLobbyModal .yumo-ld-kp-key,.yumo-ld-kp-key{' +
        'width:calc(20% - 5px)!important;min-width:44px!important;min-height:44px!important;height:44px!important;' +
        'border:1px solid rgba(224,184,101,0.34)!important;background:rgba(255,245,224,0.09)!important;color:#fffbeb!important;font-size:14px!important;' +
      '}' +
      '#yumoOnlineLobbyModal .yumo-ld-kp-act,.yumo-ld-kp-act{' +
        'min-height:44px!important;height:44px!important;border:1px solid rgba(224,184,101,0.4)!important;background:rgba(200,62,55,0.42)!important;color:#fffbeb!important;' +
      '}' +
      '#yumoOnlineLobbyModal .yumo-ld-kp-act.is-go,.yumo-ld-kp-act.is-go{' +
        'background:linear-gradient(135deg,#e0b865 0%,#b87a24 100%)!important;color:#1d1208!important;' +
      '}' +
      '.yumo-lobby-bar-btn,.yumo-lobby-pill{' +
        'border:1px solid rgba(224,184,101,0.58)!important;' +
        'background:linear-gradient(135deg,rgba(200,62,55,0.38),rgba(224,184,101,0.22))!important;' +
        'color:#fffbeb!important;box-shadow:0 0 12px rgba(224,184,101,0.2)!important;' +
        'min-height:36px!important;' +
      '}' +
      '.yumo-lobby-fab{' +
        'min-width:44px!important;min-height:48px!important;' +
        'border:1px solid rgba(224,184,101,0.62)!important;border-left:none!important;' +
        'background:linear-gradient(155deg,rgba(36,24,17,0.95),rgba(105,28,24,0.92))!important;' +
        'color:#fffbeb!important;box-shadow:4px 6px 16px rgba(0,0,0,0.48)!important;' +
      '}' +
      '.yumo-lb-dot{background:#e0b865!important;box-shadow:0 0 8px #e0b865!important;}' +
      '.yumo-lb-dot.is-live{background:#c83e37!important;box-shadow:0 0 8px #c83e37!important;}';
    document.head.appendChild(st);
  }

  function pickGhostProfile(playerElo) {
    var pool = isEnglish() ? GHOST_NICKS_EN : GHOST_NICKS_CN;
    var base = Math.max(980, Number(playerElo || 1100) || 1100);
    var delta = Math.round((Math.random() - 0.35) * 140);
    var oppElo = Math.max(1020, Math.min(2400, base + delta));
    var nick = pool[Math.floor(Math.random() * pool.length)];
    var tag = 'QM' + String(10 + Math.floor(Math.random() * 89));
    return {
      roomCode: tag,
      opponentName: (isEnglish() ? '[Practice] ' : '[切磋] ') + nick + ' (' + oppElo + ')',
      oppElo: oppElo,
      isGhost: true
    };
  }

  function findOpponentName(msg, mySeat) {
    var list = (msg && Array.isArray(msg.players)) ? msg.players : [];
    for (var i = 0; i < list.length; i++) {
      var p = list[i];
      if (p && p.seat !== mySeat && p.nick) {
        return String(p.nick) + (p.elo ? (' (' + p.elo + ')') : '');
      }
    }
    if (msg && msg.opponentName) return String(msg.opponentName);
    return isEnglish() ? 'Live Rival' : '在线棋友';
  }

  function buildArenaHandlers(eng, reqOpts) {
    var arena = getArena();
    var nickUsed = (reqOpts && reqOpts.nickname) || '';
    var eloUsed = (reqOpts && reqOpts.elo) || 1000;
    return {
      maxPlayers: 2,
      autoStart: true,
      fallbackMs: 2500,
      gameTitle: isEnglish() ? 'Arcane Gomoku' : '技能五子棋',
      onQueued: function () {
        eng.onOnlineStatus({
          status: 'searching',
          message: isEnglish()
            ? 'Scanning live Grandmaster lobby (~2.5s)...'
            : '正在匹配全服高段棋圣（约2.5秒开战）...'
        });
      },
      onMatched: function (msg) {
        eng.onOnlineStatus({
          status: 'searching',
          message: isEnglish()
            ? ('Opponent found! Entering Room [' + (msg.roomCode || 'LIVE') + ']...')
            : ('已秒匹到对手！正在进入对局房【' + (msg.roomCode || 'LIVE') + '】...')
        });
      },
      onWaiting: function (msg) {
        var code = (msg && msg.roomCode) || (arena && arena.getMeta().roomCode) || '';
        var seat = (msg && msg.seat) || (arena && arena.getMeta().seat) || 1;
        activeSession = {
          roomCode: code,
          seat: seat,
          nick: nickUsed,
          elo: eloUsed,
          lastActiveTs: Date.now(),
          disconnected: false,
          isGhost: false
        };
        eng.onOnlineStatus({
          status: 'waiting',
          roomCode: code,
          inviteText: (msg && msg.inviteText) || (arena ? arena.buildInviteText(isEnglish() ? 'Arcane Gomoku' : '技能五子棋', code) : code)
        });
      },
      onMatchStart: function (msg) {
        var mySeat = (msg && msg.mySeat) ? Number(msg.mySeat) : (arena ? arena.getMeta().seat : 1);
        roundCounter = (msg && typeof msg.round === 'number') ? msg.round : 1;
        var myColor = (msg && (msg.myColor === 1 || msg.myColor === 2)) ? msg.myColor : (mySeat === 2 ? 2 : 1);
        var code = (msg && msg.roomCode) || (arena && arena.getMeta().roomCode) || 'LIVE';
        activeSession = {
          roomCode: code,
          seat: mySeat,
          nick: nickUsed,
          elo: eloUsed,
          lastActiveTs: Date.now(),
          disconnected: false,
          isGhost: false
        };
        eng.startOnlineMatch({
          roomCode: code,
          myColor: myColor,
          opponentName: findOpponentName(msg, mySeat),
          turnSeconds: (msg && msg.turnSeconds) || 20,
          isGhost: false
        });
      },
      onAction: function (msg) {
        if (activeSession) activeSession.lastActiveTs = Date.now();
        if (msg && msg.payload) eng.applyRemoteAction(msg.payload);
      },
      onEmote: function (msg) {
        if (msg && typeof msg.emoteId !== 'undefined') {
          var raw = msg.emoteId;
          var isNum = (raw !== '' && raw !== null && isFinite(Number(raw)));
          eng.applyRemoteAction({
            type: 'emote',
            idx: isNum ? Number(raw) : null,
            text: String(raw)
          });
        }
      },
      onRematchOffer: function () {
        eng.applyRemoteAction({ type: 'rematch_offer' });
      },
      onRematchStart: function (msg) {
        var mySeat = (msg && msg.mySeat) ? Number(msg.mySeat) : (arena ? arena.getMeta().seat : 1);
        if (msg && typeof msg.round === 'number') {
          roundCounter = msg.round;
        } else {
          roundCounter += 1;
        }
        var nextColor;
        if (msg && (msg.myColor === 1 || msg.myColor === 2)) {
          nextColor = msg.myColor;
        } else {
          nextColor = (roundCounter % 2 === 0) ? (mySeat === 1 ? 2 : 1) : (mySeat === 2 ? 2 : 1);
        }
        eng.applyRemoteAction({ type: 'rematch_start', myColor: nextColor });
      },
      onPlayerLeft: function () {
        activeSession = null;
        eng.onOnlineStatus({ status: 'opponent_left' });
      },
      onDisconnect: function (info) {
        if (activeSession && !activeSession.isGhost) {
          activeSession.disconnected = true;
          activeSession.lastActiveTs = Date.now();
          eng.onOnlineStatus({ status: 'reconnecting', seconds: 15 });
          return;
        }
        eng.onOnlineStatus({
          status: 'disconnected',
          message: (info && info.message) || (isEnglish() ? 'Disconnected from room' : '联机连接已断开')
        });
      },
      onError: function (info) {
        activeSession = null;
        eng.onOnlineStatus({
          status: 'error',
          message: (info && info.message) || (isEnglish() ? 'Room error' : '房间异常，请重试或一键全服秒匹')
        });
      },
      onQuietQueue: function () {
        activeSession = null;
        if (arena) arena.leave();
        var prof = (typeof eng.getLocalProfile === 'function') ? eng.getLocalProfile() : { elo: 1100 };
        var ghost = pickGhostProfile(prof.elo);
        if (typeof eng.startGhostQuickMatch === 'function') {
          eng.startGhostQuickMatch(ghost);
        }
      }
    };
  }

  function hookVisibilityAutoRejoin(eng, arena) {
    if (rejoinHooked || typeof document === 'undefined' || !document.addEventListener) return;
    rejoinHooked = true;
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        if (activeSession && !activeSession.isGhost) {
          activeSession.lastActiveTs = Date.now();
        }
        return;
      }
      if (!activeSession || activeSession.isGhost || !activeSession.roomCode) return;
      var age = Date.now() - activeSession.lastActiveTs;
      if (age <= REJOIN_GRACE_MS && activeSession.disconnected) {
        activeSession.disconnected = false;
        activeSession.lastActiveTs = Date.now();
        var h = buildArenaHandlers(eng, { nickname: activeSession.nick, elo: activeSession.elo });
        h.nickname = activeSession.nick;
        h.elo = activeSession.elo;
        eng.onOnlineStatus({ status: 'reconnecting', seconds: Math.max(1, Math.ceil((REJOIN_GRACE_MS - age) / 1000)) });
        try {
          arena.joinRoom(GAME_ID, activeSession.roomCode, h);
        } catch (e) {}
      } else if (age > REJOIN_GRACE_MS && activeSession.disconnected) {
        activeSession = null;
        eng.onOnlineStatus({
          status: 'disconnected',
          message: isEnglish() ? 'Room reconnect window (15s) expired.' : '超过15秒重连窗口，已退出房间'
        });
      }
    });
  }

  function boot() {
    applyArenaLobbyTheme();
    var eng = getEngine();
    var arena = getArena();
    if (!eng || typeof eng.registerOnlineTransport !== 'function' || !arena) return;
    if (typeof arena.isAvailable === 'function' && !arena.isAvailable()) return;

    hookVisibilityAutoRejoin(eng, arena);

    eng.registerOnlineTransport({
      quickMatch: function (opts) {
        activeSession = null;
        var h = buildArenaHandlers(eng, opts);
        h.nickname = (opts && opts.nickname) || '';
        h.elo = (opts && opts.elo) || 1000;
        eng.onOnlineStatus({
          status: 'searching',
          message: isEnglish()
            ? 'Scanning live Grandmaster lobby (~2.5s)...'
            : '正在匹配全服高段棋圣（约2.5秒开战）...'
        });
        arena.quickMatch(GAME_ID, h);
      },
      createRoom: function (opts) {
        activeSession = null;
        var h = buildArenaHandlers(eng, opts);
        h.nickname = (opts && opts.nickname) || '';
        h.elo = (opts && opts.elo) || 1000;
        arena.createRoom(GAME_ID, h);
      },
      joinRoom: function (code, opts) {
        activeSession = null;
        var h = buildArenaHandlers(eng, opts);
        h.nickname = (opts && opts.nickname) || '';
        h.elo = (opts && opts.elo) || 1000;
        arena.joinRoom(GAME_ID, code, h);
      },
      leaveRoom: function () {
        activeSession = null;
        arena.leave();
      },
      sendAction: function (payload) {
        if (activeSession) activeSession.lastActiveTs = Date.now();
        if (payload && payload.type === 'emote') {
          arena.sendEmote(typeof payload.idx === 'number' ? payload.idx : payload.text);
          return;
        }
        arena.sendAction(payload);
      },
      requestRematch: function () {
        arena.requestRematch();
      }
    });

    var urlCode = arena.getUrlRoomCode();
    if (urlCode && typeof eng.prefillJoinCode === 'function') {
      eng.prefillJoinCode(urlCode);
    }
  }

  if (document && document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})(window);
