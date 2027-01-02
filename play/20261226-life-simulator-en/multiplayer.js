/* Defy Fate: 3 Draws to Legend - Live 2-4P Same-Fate Arena & 12 Named Trials Controller
 * Pure Chrome 61+ ES5, ZERO Han characters, ZERO native inputs, ZERO external URLs
 */
(function (global) {
  'use strict';

  var ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  var GAME_ID = 'life-simulator';
  var MAX_PLAYERS = 4;

  var PRESET_NICKS = ['Lotus Sage', 'Starborne', 'Apex Mogul', 'Relic Seeker', 'Ink Blade', 'Jade Sovereign'];
  var BOT_ROSTER = [
    { nick: 'Azure Blade', bias: 'xianxia', style: 'Ascension' },
    { nick: 'Apex Mogul', bias: 'finance', style: 'High-Growth' },
    { nick: 'Star Alchemist', bias: 'cosmos', style: 'Starship' }
  ];

  var EMOTE_TEXT = { ascend: 'Ascended!', rich: 'Rich!', rip: 'RIP!', duel: 'Duel me!' };
  var EMOTE_TO_WIRE = { ascend: 'sword', rich: 'fire', rip: 'cry', duel: 'taunt' };
  var WIRE_TO_EMOTE = {
    sword: 'ascend',
    fire: 'rich',
    cry: 'rip',
    taunt: 'duel',
    ascend: 'ascend',
    rich: 'rich',
    rip: 'rip',
    duel: 'duel'
  };

  /* 12 verified deterministic Trial seeds (all 12 SSRs land on Row 1, slot 0-1, synced with CN) */
  var FATE_BUREAUS = [
    { id: 1, num: '01', name: 'Rags to Crown', targetCard: 'future_mem', seed: 5322 },
    { id: 2, num: '02', name: 'Arcane Ascent', targetCard: 'immortal_root', seed: 9647 },
    { id: 3, num: '03', name: 'Capital Titan', targetCard: 'dragon_vein', seed: 13964 },
    { id: 4, num: '04', name: 'Mars Horizon', targetCard: 'star_blood', seed: 18291 },
    { id: 5, num: '05', name: 'Virtuoso Hall', targetCard: 'symphony_ear', seed: 22608 },
    { id: 6, num: '06', name: 'Relic Seeker', targetCard: 'relic_compass', seed: 26931 },
    { id: 7, num: '07', name: 'Gilded Trial', targetCard: 'dynasty_blood', seed: 31248 },
    { id: 8, num: '08', name: 'Indie Legend', targetCard: 'indie_soul', seed: 35571 },
    { id: 9, num: '09', name: 'Golden Koi', targetCard: 'golden_koi', seed: 39891 },
    { id: 10, num: '10', name: 'Midnight Tide', targetCard: 'time_watch', seed: 44213 },
    { id: 11, num: '11', name: 'Twin Rivals', targetCard: 'sage_heart', seed: 48538 },
    { id: 12, num: '12', name: 'Century Apex', targetCard: 'siheyuan', seed: 52857 }
  ];

  function clearEl(el) {
    while (el && el.firstChild) el.removeChild(el.firstChild);
  }

  function mkEl(tag, cls, txt) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt !== undefined && txt !== null) n.textContent = String(txt);
    return n;
  }

  function hashSeed(str, roundNum) {
    var s = String(str || 'FATE') + '#' + String(roundNum || 1);
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = ((h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24)) >>> 0;
    }
    return ((h % 65530) + 1) & 0xffff;
  }

  function fmtNum(n) {
    return String(Math.round(Number(n) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  function getArena() {
    return (global.YumoOnlineArena && typeof global.YumoOnlineArena.isAvailable === 'function' && global.YumoOnlineArena.isAvailable())
      ? global.YumoOnlineArena
      : null;
  }

  var hooks = null;
  var nickIdx = 0;
  var keypadBuf = '';
  var keypadCallback = null;
  var activeBureau = null;
  var lastFateStamp = '';
  var lastChallengeVerdict = '';
  var fallbackShown = false;
  var rematchWaiting = false;

  var arena = {
    active: false,
    inRoom: false,
    inRace: false,
    roomCode: '',
    matchRound: 1,
    sharedSeed: 0,
    mySeat: 1,
    isHost: true,
    seats: {},
    botTimer: null,
    emoteTimers: {},
    lastReportedDecade: -1
  };

  var btnModeArena = null;
  var elArenaPanel = null;
  var btnArenaNick = null;
  var btnArenaQuick = null;
  var btnArenaCreate = null;
  var btnArenaJoin = null;
  var elArenaStatus = null;
  var elArenaLobby = null;
  var elArenaRoomCode = null;
  var elArenaInvite = null;
  var elArenaSeatsList = null;
  var btnArenaStartNow = null;
  var btnArenaLeave = null;

  var elChallengeTargetBanner = null;
  var elLifeChallengeBanner = null;
  var elBureauGrid = null;
  var elEndChallengeVerdict = null;
  var elEndChallengeCard = null;
  var elEndChallengeCode = null;

  var elRaceHud = null;
  var elRaceSeats = null;
  var elRaceTicker = null;
  var elEmoteRow = null;

  var modalKeypad = null;
  var elKeypadTitle = null;
  var elKeypadSub = null;
  var elKeypadDisplay = null;
  var elKeypadError = null;
  var elKeypadGrid = null;
  var btnKeypadClose = null;
  var btnKeypadBack = null;
  var btnKeypadClear = null;
  var btnKeypadConfirm = null;

  var modalArenaResult = null;
  var elArenaResSub = null;
  var elArenaPodiumList = null;
  var btnArenaResClose = null;
  var btnArenaRematch = null;
  var btnArenaPoster = null;
  var btnArenaExit = null;

  function myNick() {
    var seat = arena.inRoom ? arena.mySeat : 0;
    if (seat > 0 && arena.seats[seat] && arena.seats[seat].nick && !arena.seats[seat].isBot) {
      return arena.seats[seat].nick;
    }
    return PRESET_NICKS[nickIdx % PRESET_NICKS.length];
  }

  function updateNickButton() {
    if (!btnArenaNick) return;
    btnArenaNick.textContent = 'Alias: ' + PRESET_NICKS[nickIdx % PRESET_NICKS.length];
  }

  function clearAllEmoteTimers() {
    var ks = Object.keys(arena.emoteTimers);
    for (var i = 0; i < ks.length; i++) {
      clearTimeout(arena.emoteTimers[ks[i]]);
    }
    arena.emoteTimers = {};
  }

  function renderKeypadDisplay() {
    if (!elKeypadDisplay) return;
    var padded = keypadBuf;
    while (padded.length < 4) padded += '_';
    elKeypadDisplay.textContent = padded.split('').join(' ');
  }

  function showKeypadError(msg) {
    if (!elKeypadError) return;
    if (!msg) {
      elKeypadError.classList.add('is-hidden');
      return;
    }
    elKeypadError.textContent = msg;
    elKeypadError.classList.remove('is-hidden');
  }

  function buildKeypadGrid() {
    if (!elKeypadGrid) return;
    clearEl(elKeypadGrid);
    for (var i = 0; i < ALPHABET.length; i++) {
      (function (ch) {
        var btn = mkEl('button', 'kp-key', ch);
        btn.type = 'button';
        btn.addEventListener('click', function () {
          if (keypadBuf.length < 4) {
            keypadBuf += ch;
            renderKeypadDisplay();
            showKeypadError('');
          }
        });
        elKeypadGrid.appendChild(btn);
      })(ALPHABET.charAt(i));
    }
  }

  function openKeypad(mode, onSubmit) {
    keypadBuf = '';
    keypadCallback = onSubmit || null;
    if (elKeypadTitle) elKeypadTitle.textContent = 'Enter 4-Char Room Code';
    if (elKeypadSub) elKeypadSub.textContent = 'Tap 4 characters to join your live room';
    if (btnKeypadConfirm) btnKeypadConfirm.textContent = 'Join Room';
    renderKeypadDisplay();
    showKeypadError('');
    if (modalKeypad) modalKeypad.classList.remove('is-hidden');
  }

  function closeKeypad() {
    if (modalKeypad) modalKeypad.classList.add('is-hidden');
  }

  function submitKeypad() {
    if (keypadBuf.length < 4) {
      showKeypadError('Please enter all 4 characters');
      return;
    }
    var code4 = keypadBuf.slice(0, 4);
    closeKeypad();
    if (typeof keypadCallback === 'function') keypadCallback(code4);
  }

  function formatBureauLabel(b) {
    if (!b) return '';
    return 'Trial #' + b.num + ' · ' + b.name;
  }

  function renderBureauGrid() {
    if (!elBureauGrid) return;
    clearEl(elBureauGrid);
    for (var i = 0; i < FATE_BUREAUS.length; i++) {
      (function (b) {
        var isAct = !!(activeBureau && activeBureau.id === b.id);
        var btn = mkEl('button', 'bureau-btn' + (isAct ? ' is-active' : ''), '#' + b.num + ' ' + b.name);
        btn.type = 'button';
        btn.addEventListener('click', function () {
          selectFateBureau(b);
        });
        elBureauGrid.appendChild(btn);
      })(FATE_BUREAUS[i]);
    }
  }

  function renderChallengeTargetBanners() {
    var text = activeBureau
      ? ('CROSS-CITY ' + formatBureauLabel(activeBureau) + ' · Exact same 10-card draft & signature SSR worldwide!')
      : '';
    if (elChallengeTargetBanner) {
      elChallengeTargetBanner.textContent = text;
      elChallengeTargetBanner.classList.toggle('is-hidden', !text);
    }
    if (elLifeChallengeBanner) {
      elLifeChallengeBanner.textContent = text;
      elLifeChallengeBanner.classList.toggle('is-hidden', !text);
    }
  }

  function selectFateBureau(b) {
    if (!b) return;
    leaveArenaRoom(true);
    activeBureau = b;
    renderBureauGrid();
    renderChallengeTargetBanners();
    if (hooks && typeof hooks.startChallengeSetup === 'function') {
      hooks.startChallengeSetup(b);
    }
  }

  function clearChallengeTarget() {
    activeBureau = null;
    renderBureauGrid();
    renderChallengeTargetBanners();
  }

  function buildRunFateStamp(info) {
    if (!info) return '';
    if (arena.inRace) return 'Live 2-4P Same-Fate Race';
    if (activeBureau) return 'Same-Fate ' + formatBureauLabel(activeBureau);
    if (info.mode === 'daily') return 'Global Daily Fate · ' + (info.todayLabel || '');
    return 'Gen ' + (info.gen || 1) + ' Defy Fate Legend';
  }

  function setArenaStatus(msg) {
    if (!elArenaStatus) return;
    if (!msg) { elArenaStatus.classList.add('is-hidden'); return; }
    elArenaStatus.textContent = msg;
    elArenaStatus.classList.remove('is-hidden');
  }

  function renderLobbySeats() {
    if (!elArenaSeatsList) return;
    clearEl(elArenaSeatsList);
    for (var s = 1; s <= MAX_PLAYERS; s++) {
      var p = arena.seats[s];
      var cls = 'arena-seat-chip' + (p ? ' is-filled' : '');
      var label = p
        ? ('P' + s + ' · ' + p.nick + (s === arena.mySeat ? ' (You)' : '') + (p.isBot ? ' [AI]' : ''))
        : ('P' + s + ' · Open Seat');
      elArenaSeatsList.appendChild(mkEl('div', cls, label));
    }
  }

  function renderRaceHud() {
    if (!elRaceHud || !elRaceSeats) return;
    if (!arena.inRace) {
      elRaceHud.classList.add('is-hidden');
      return;
    }
    elRaceHud.classList.remove('is-hidden');
    clearEl(elRaceSeats);
    var seatIds = Object.keys(arena.seats).sort();
    for (var i = 0; i < seatIds.length; i++) {
      var p = arena.seats[seatIds[i]];
      if (!p) continue;
      var cls = 'race-seat';
      if (p.seat === arena.mySeat) cls += ' is-me';
      if (p.diedEarly) cls += ' is-dead';
      else if (p.track === 'xianxia') cls += ' is-ascend';
      var card = mkEl('div', cls);
      var top = mkEl('div', 'race-seat-top');
      top.appendChild(mkEl('span', '', p.nick + (p.seat === arena.mySeat ? ' (Me)' : '')));
      top.appendChild(mkEl('span', '', 'Age ' + (p.age || 0) + (p.ended ? ' ✓' : '')));
      card.appendChild(top);
      var subText = p.diedEarly
        ? 'Early Fall!'
        : ((p.trackLabel || 'Rising') + ' · W ' + (p.wealth || 0) + (p.score ? (' · ' + fmtNum(p.score)) : ''));
      card.appendChild(mkEl('div', 'race-seat-sub', subText));
      if (p.emoteText) {
        card.appendChild(mkEl('span', 'race-emote-pop', p.emoteText));
      }
      elRaceSeats.appendChild(card);
    }
  }

  function setTicker(msg) {
    if (elRaceTicker && msg) elRaceTicker.textContent = msg;
  }

  function popSeatEmote(seat, emoteId) {
    var p = arena.seats[seat];
    if (!p) return;
    var mapped = WIRE_TO_EMOTE[emoteId] || emoteId;
    p.emoteText = EMOTE_TEXT[mapped] || EMOTE_TEXT.duel;
    renderRaceHud();
    if (arena.emoteTimers[seat]) clearTimeout(arena.emoteTimers[seat]);
    arena.emoteTimers[seat] = setTimeout(function () {
      if (arena.seats[seat]) {
        arena.seats[seat].emoteText = '';
        renderRaceHud();
      }
    }, 2600);
  }

  function stopBotTicker() {
    if (arena.botTimer) {
      clearInterval(arena.botTimer);
      arena.botTimer = null;
    }
  }

  function makeDetRng(seedInt) {
    var s = (seedInt | 0) || 777;
    return function () {
      s = (s + 0x6D2B79F5) | 0;
      var t = Math.imul ? Math.imul(s ^ (s >>> 15), 1 | s) : ((s ^ (s >>> 15)) * (1 | s));
      t = (t + (Math.imul ? Math.imul(t ^ (t >>> 7), 61 | t) : ((t ^ (t >>> 7)) * (61 | t)))) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function fillMissingSeatsWithBots() {
    var bi = 0;
    for (var s = 1; s <= MAX_PLAYERS; s++) {
      if (!arena.seats[s]) {
        var tpl = BOT_ROSTER[bi % BOT_ROSTER.length];
        bi++;
        var rng = makeDetRng(arena.sharedSeed + s * 997);
        var willDieEarly = (bi === 3) ? (rng() < 0.55) : (rng() < 0.14);
        var willAscend = !willDieEarly && tpl.bias === 'xianxia';
        var finalAge = willDieEarly ? (26 + Math.floor(rng() * 18)) : (willAscend ? (116 + Math.floor(rng() * 34)) : (78 + Math.floor(rng() * 24)));
        var track = willAscend ? 'xianxia' : tpl.bias;
        var wealthPeak = willDieEarly
          ? (14 + Math.floor(rng() * 12))
          : (tpl.bias === 'finance' ? (52 + Math.floor(rng() * 17)) : (34 + Math.floor(rng() * 24)));
        arena.seats[s] = {
          seat: s,
          nick: tpl.nick,
          isBot: true,
          age: 0,
          wealth: 8 + Math.floor(rng() * 6),
          mood: 75,
          track: 'none',
          trackLabel: 'Drafting',
          score: 0,
          ended: false,
          diedEarly: false,
          endingName: '',
          endingTier: 'A',
          emoteText: '',
          _plan: {
            finalAge: finalAge,
            willDieEarly: willDieEarly,
            track: track,
            wealthPeak: Math.min(68, wealthPeak),
            finalScore: willDieEarly ? (4800 + Math.floor(rng() * 3800)) : (willAscend ? (21500 + Math.floor(rng() * 9500)) : (15500 + Math.floor(rng() * 11500))),
            emoteRoll: rng()
          }
        };
      }
    }
  }

  function botEndingForPlan(plan) {
    if (plan.willDieEarly) return { name: 'Speedrun Encore', tier: 'C' };
    if (plan.track === 'xianxia') return { name: 'Eternal Sword Sovereign', tier: 'SSR' };
    if (plan.track === 'cosmos') return { name: 'Interstellar Navigator', tier: 'SSR' };
    if (plan.wealthPeak >= 58) return { name: 'Global Capital Titan', tier: 'S' };
    return { name: 'Legendary Tycoon', tier: 'S' };
  }

  function startBotRaceSimulation() {
    stopBotTicker();
    arena.botTimer = setInterval(function () {
      if (!arena.inRace) { stopBotTicker(); return; }
      var anyRunning = false;
      var C = global.LIFE_CONTENT;
      for (var s = 1; s <= MAX_PLAYERS; s++) {
        var p = arena.seats[s];
        if (!p || !p.isBot || p.ended) continue;
        anyRunning = true;
        var plan = p._plan;
        p.age = Math.min(plan.finalAge, (p.age || 0) + 10);
        var ratio = Math.min(1, p.age / Math.max(1, plan.finalAge));
        p.wealth = Math.min(68, Math.round(8 + (plan.wealthPeak - 8) * ratio));
        p.score = Math.round(plan.finalScore * ratio);
        if (p.age >= 28 && p.track === 'none') {
          p.track = plan.track;
          p.trackLabel = (C && C.UI && C.UI.trackNames && C.UI.trackNames[plan.track]) || 'Rising';
          if (plan.track === 'xianxia') {
            setTicker(p.nick + ' entered Hidden Arcane Ascension at Age ' + p.age + '!');
            popSeatEmote(s, 'ascend');
          } else if (p.wealth >= 45) {
            setTicker(p.nick + ' surged to Wealth ' + p.wealth + ' at Age ' + p.age + '!');
            if (plan.emoteRoll > 0.5) popSeatEmote(s, 'rich');
          }
        }
        if (p.age >= plan.finalAge) {
          p.ended = true;
          p.diedEarly = !!plan.willDieEarly;
          var endInfo = botEndingForPlan(plan);
          p.trackLabel = (C && C.UI && C.UI.trackNames && C.UI.trackNames[plan.track]) || p.trackLabel;
          p.endingName = endInfo.name;
          p.endingTier = endInfo.tier;
          p.score = plan.finalScore;
          if (p.diedEarly) {
            setTicker(p.nick + ' fell early at Age ' + p.age + '!');
            popSeatEmote(s, 'rip');
          } else {
            setTicker(p.nick + ' finished [' + p.endingName + '] (' + fmtNum(p.score) + ')!');
          }
        }
      }
      renderRaceHud();
      if (modalArenaResult && !modalArenaResult.classList.contains('is-hidden')) {
        renderArenaPodiumModal();
      }
      if (!anyRunning) stopBotTicker();
    }, 2200);
  }

  function applyPeerSnapshot(seatHint, snap) {
    if (!snap || typeof snap !== 'object') return;
    var s = seatHint || snap.seat;
    if (!s || s === arena.mySeat) return;
    if (!arena.seats[s]) arena.seats[s] = { seat: s, nick: snap.nick || ('Rival ' + s), isBot: false };
    var cur = arena.seats[s];
    cur.nick = snap.nick || cur.nick;
    cur.age = snap.age || 0;
    cur.wealth = snap.wealth || 0;
    cur.mood = snap.mood || 0;
    cur.track = snap.track || 'none';
    cur.trackLabel = snap.trackLabel || cur.trackLabel;
    cur.score = snap.score || 0;
    cur.ended = !!snap.ended;
    cur.diedEarly = !!snap.diedEarly;
    cur.endingName = snap.endingName || cur.endingName;
    cur.endingTier = snap.endingTier || cur.endingTier;
    if (snap.eventNote) setTicker(snap.eventNote);
    renderRaceHud();
    if (modalArenaResult && !modalArenaResult.classList.contains('is-hidden')) {
      renderArenaPodiumModal();
    }
  }

  function launchArenaRaceMatch(roomCode, playersArr, mySeatNum) {
    rematchWaiting = false;
    arena.active = true;
    arena.inRoom = true;
    arena.inRace = true;
    arena.roomCode = roomCode || arena.roomCode || 'RACE';
    arena.mySeat = mySeatNum || arena.mySeat || 1;
    arena.sharedSeed = hashSeed(arena.roomCode, arena.matchRound);
    arena.lastReportedDecade = -1;

    var nextSeats = {};
    if (Array.isArray(playersArr) && playersArr.length > 0) {
      for (var i = 0; i < playersArr.length; i++) {
        var pl = playersArr[i];
        var sn = pl.seat || (i + 1);
        nextSeats[sn] = {
          seat: sn,
          nick: pl.nick || pl.nickname || ('Rival ' + sn),
          isBot: false,
          age: 0,
          wealth: 10,
          mood: 70,
          track: 'none',
          trackLabel: 'Drafting',
          score: 0,
          ended: false,
          diedEarly: false,
          endingName: '',
          endingTier: 'B',
          emoteText: ''
        };
      }
    }
    if (!nextSeats[arena.mySeat]) {
      nextSeats[arena.mySeat] = {
        seat: arena.mySeat,
        nick: PRESET_NICKS[nickIdx % PRESET_NICKS.length],
        isBot: false,
        age: 0,
        wealth: 10,
        mood: 70,
        track: 'none',
        trackLabel: 'Drafting',
        score: 0,
        ended: false,
        diedEarly: false,
        endingName: '',
        endingTier: 'B',
        emoteText: ''
      };
    }
    arena.seats = nextSeats;
    fillMissingSeatsWithBots();
    if (elArenaLobby) elArenaLobby.classList.add('is-hidden');
    if (btnArenaRematch) {
      btnArenaRematch.disabled = false;
      btnArenaRematch.textContent = 'Rematch New Seed';
    }
    setArenaStatus('Room [' + arena.roomCode + '] Round ' + arena.matchRound + ' started! Same 10-card draft for all seats!');
    renderRaceHud();
    if (hooks && typeof hooks.onArenaSeedReady === 'function') {
      hooks.onArenaSeedReady(arena.sharedSeed, arena.roomCode);
    }
  }

  function buildArenaHandlers() {
    fallbackShown = false;
    return {
      maxPlayers: MAX_PLAYERS,
      autoStart: false,
      gameTitle: 'Defy Fate: 3 Draws to Legend',
      nickname: PRESET_NICKS[nickIdx % PRESET_NICKS.length],
      elo: hooks && hooks.getBestScore ? hooks.getBestScore() : 1000,
      fallbackMs: 2500,
      onQueued: function () {
        setArenaStatus('Matching live rivals (2.5s auto-fill AI cultivators)...');
      },
      onQuietQueue: function () {
        var A = getArena();
        if (A) A.leave();
        var simCode = 'R' + String(100 + Math.floor(Math.random() * 899));
        arena.matchRound = 1;
        launchArenaRaceMatch(simCode, [{ seat: 1, nick: PRESET_NICKS[nickIdx % PRESET_NICKS.length] }], 1);
      },
      onMatched: function (msg) {
        setArenaStatus('Matched into Room [' + msg.roomCode + ']! Connecting...');
      },
      onWaiting: function (msg) {
        arena.inRoom = true;
        arena.isHost = true;
        arena.mySeat = msg.seat || 1;
        arena.roomCode = msg.roomCode || arena.roomCode;
        arena.seats = {};
        arena.seats[arena.mySeat] = { seat: arena.mySeat, nick: msg.nick || PRESET_NICKS[nickIdx % PRESET_NICKS.length], isBot: false, age: 0, wealth: 10, mood: 70, track: 'none', score: 0, ended: false };
        if (elArenaRoomCode) elArenaRoomCode.textContent = arena.roomCode;
        if (elArenaInvite) elArenaInvite.textContent = msg.inviteText || ('Room Code: ' + arena.roomCode);
        if (elArenaLobby) elArenaLobby.classList.remove('is-hidden');
        if (btnArenaStartNow) btnArenaStartNow.classList.remove('is-hidden');
        renderLobbySeats();
        setArenaStatus('Room created! Share code or launch now with AI rivals.');
      },
      onRoomJoined: function (msg) {
        arena.inRoom = true;
        arena.isHost = false;
        arena.mySeat = msg.seat || 2;
        arena.roomCode = msg.roomCode || arena.roomCode;
        arena.seats = {};
        var list = msg.players || [];
        for (var i = 0; i < list.length; i++) {
          var p = list[i];
          arena.seats[p.seat] = { seat: p.seat, nick: p.nick || ('P' + p.seat), isBot: false, age: 0, wealth: 10, mood: 70, track: 'none', score: 0, ended: false };
        }
        if (elArenaRoomCode) elArenaRoomCode.textContent = arena.roomCode;
        if (elArenaInvite) elArenaInvite.textContent = 'Joined Room [' + arena.roomCode + '] · Waiting for Host to launch...';
        if (elArenaLobby) elArenaLobby.classList.remove('is-hidden');
        if (btnArenaStartNow) btnArenaStartNow.classList.add('is-hidden');
        renderLobbySeats();
        setArenaStatus('');
      },
      onPlayerJoined: function (msg) {
        var list = msg.players || [];
        for (var i = 0; i < list.length; i++) {
          var p = list[i];
          if (!arena.seats[p.seat]) {
            arena.seats[p.seat] = { seat: p.seat, nick: p.nick || ('P' + p.seat), isBot: false, age: 0, wealth: 10, mood: 70, track: 'none', score: 0, ended: false };
          }
        }
        renderLobbySeats();
        setArenaStatus('Player joined! (' + list.length + '/' + MAX_PLAYERS + ')');
      },
      onMatchStart: function (msg) {
        arena.matchRound = msg.round || 1;
        launchArenaRaceMatch(msg.roomCode || arena.roomCode, msg.players || [], msg.mySeat || arena.mySeat);
      },
      onStateSync: function (msg) {
        var snap = msg && msg.snapshot;
        if (snap) applyPeerSnapshot(msg.fromSeat || snap.seat, snap);
      },
      onAction: function (msg) {
        var p = msg && msg.payload;
        if (!p) return;
        if (p.kind === 'peer_sync' && p.snapshot) {
          applyPeerSnapshot(msg.fromSeat || p.snapshot.seat, p.snapshot);
        } else if (p.kind === 'decade' && p.note) {
          setTicker(p.note);
        }
      },
      onEmote: function (msg) {
        var s = msg && (msg.fromSeat || msg.seat);
        if (s) popSeatEmote(s, msg.emoteId || 'duel');
      },
      onRematchStart: function (msg) {
        arena.matchRound = msg.round || (arena.matchRound + 1);
        if (modalArenaResult) modalArenaResult.classList.add('is-hidden');
        launchArenaRaceMatch(msg.roomCode || arena.roomCode, msg.players || [], msg.mySeat || arena.mySeat);
      },
      onPlayerLeft: function (msg) {
        if (!msg) return;
        var leftName = (msg.seat && arena.seats[msg.seat]) ? arena.seats[msg.seat].nick : ('Player ' + (msg.seat || ''));
        if (!arena.inRace && msg.seat && arena.seats[msg.seat]) {
          delete arena.seats[msg.seat];
        }
        var promoted = false;
        if (typeof msg.hostSeat === 'number') {
          var nextIsHost = (msg.hostSeat === arena.mySeat);
          if (!arena.isHost && nextIsHost) promoted = true;
          arena.isHost = nextIsHost;
          if (btnArenaStartNow) btnArenaStartNow.classList.toggle('is-hidden', !arena.isHost);
        }
        renderLobbySeats();
        if (promoted) {
          setArenaStatus('Host left. You are now the Host and can launch the race!');
          setTicker(leftName + ' left. You are promoted to Host!');
        } else {
          setTicker(leftName + ' left the room');
        }
      },
      onError: function (err) {
        if (fallbackShown) return;
        setArenaStatus((err && err.message) || 'Online room unavailable; use Daily Clash, 12 Trials, or AI race.');
      },
      onFallback: function (err) {
        fallbackShown = true;
        var A = getArena();
        if (A) A.leave();
        var fallbackCode = arena.roomCode || ('F' + String(100 + Math.floor(Math.random() * 899)));
        arena.matchRound = 1;
        launchArenaRaceMatch(fallbackCode, [{ seat: 1, nick: PRESET_NICKS[nickIdx % PRESET_NICKS.length] }], 1);
        setArenaStatus((err && err.message) || 'Switched to Same-Fate 4P AI Rival Race!');
      },
      onDisconnect: function () {
        if (arena.inRace) {
          setTicker('Connection lost. Continuing local race while reconnecting...');
          setArenaStatus('Connection lost. Continuing local race while reconnecting...');
        } else if (arena.inRoom) {
          setArenaStatus('Disconnected from lobby.');
        }
      }
    };
  }

  function leaveArenaRoom(silent) {
    stopBotTicker();
    clearAllEmoteTimers();
    rematchWaiting = false;
    var A = getArena();
    if (A) A.leave();
    arena.active = false;
    arena.inRoom = false;
    arena.inRace = false;
    arena.roomCode = '';
    arena.seats = {};
    if (elArenaLobby) elArenaLobby.classList.add('is-hidden');
    if (elRaceHud) elRaceHud.classList.add('is-hidden');
    if (modalArenaResult) modalArenaResult.classList.add('is-hidden');
    if (btnArenaRematch) {
      btnArenaRematch.disabled = false;
      btnArenaRematch.textContent = 'Rematch New Seed';
    }
    if (!silent) setArenaStatus('');
  }

  function renderArenaPodiumModal() {
    if (!elArenaPodiumList) return;
    clearEl(elArenaPodiumList);
    var arr = [];
    var maxWealth = -1;
    var keys = Object.keys(arena.seats);
    for (var i = 0; i < keys.length; i++) {
      var p = arena.seats[keys[i]];
      if (!p) continue;
      arr.push(p);
      if ((p.wealth || 0) > maxWealth) maxWealth = p.wealth || 0;
    }
    arr.sort(function (a, b) {
      if (!!a.ended !== !!b.ended) return a.ended ? -1 : 1;
      return (b.score || 0) - (a.score || 0);
    });
    if (elArenaResSub) {
      elArenaResSub.textContent = 'Room [' + arena.roomCode + '] · Round ' + arena.matchRound + ' Same-Seed Results';
    }
    for (var idx = 0; idx < arr.length; idx++) {
      var r = arr[idx];
      var row = mkEl('div', 'podium-row' + (idx === 0 ? ' is-first' : ''));
      var head = mkEl('div', 'podium-row-head');
      var rankLbl = '#' + (idx + 1) + '  ' + r.nick + (r.seat === arena.mySeat ? ' (You)' : '');
      head.appendChild(mkEl('span', 'podium-rank', rankLbl));

      var badgeText = '';
      var badgeCls = 'podium-badge';
      if (r.diedEarly) {
        badgeText = 'Early Fall';
        badgeCls += ' is-dead';
      } else if (r.track === 'xianxia') {
        badgeText = 'Ascended First';
        badgeCls += ' is-ascend';
      } else if ((r.wealth || 0) >= maxWealth && maxWealth >= 40) {
        badgeText = 'Richest Mogul';
        badgeCls += ' is-rich';
      } else if (idx === 0) {
        badgeText = 'Century #1';
      } else {
        badgeText = r.ended ? (r.endingTier || 'A') : 'Racing...';
      }
      head.appendChild(mkEl('span', badgeCls, badgeText));
      row.appendChild(head);

      var detail = r.ended
        ? ((r.endingName || 'Finished') + ' · Age ' + r.age + ' · Wealth ' + r.wealth + ' · ' + fmtNum(r.score) + ' Power')
        : ('Racing at Age ' + r.age + ' · ' + (r.trackLabel || '') + ' · Wealth ' + r.wealth);
      row.appendChild(mkEl('div', 'podium-meta', detail));
      elArenaPodiumList.appendChild(row);
    }
  }

  function init(engineHooks) {
    hooks = engineHooks || {};
    btnModeArena = document.getElementById('btn-mode-arena');
    elArenaPanel = document.getElementById('online-arena-panel');
    btnArenaNick = document.getElementById('btn-arena-nick');
    btnArenaQuick = document.getElementById('btn-arena-quick');
    btnArenaCreate = document.getElementById('btn-arena-create');
    btnArenaJoin = document.getElementById('btn-arena-join');
    elArenaStatus = document.getElementById('arena-status-line');
    elArenaLobby = document.getElementById('arena-lobby-box');
    elArenaRoomCode = document.getElementById('arena-room-code');
    elArenaInvite = document.getElementById('arena-invite-box');
    elArenaSeatsList = document.getElementById('arena-seats-list');
    btnArenaStartNow = document.getElementById('btn-arena-start-now');
    btnArenaLeave = document.getElementById('btn-arena-leave');

    elChallengeTargetBanner = document.getElementById('challenge-target-banner');
    elLifeChallengeBanner = document.getElementById('life-challenge-banner');
    elBureauGrid = document.getElementById('bureau-grid');
    elEndChallengeVerdict = document.getElementById('end-challenge-verdict');
    elEndChallengeCard = document.getElementById('end-challenge-card');
    elEndChallengeCode = document.getElementById('end-challenge-code');

    elRaceHud = document.getElementById('arena-race-hud');
    elRaceSeats = document.getElementById('arena-race-seats');
    elRaceTicker = document.getElementById('arena-race-ticker');
    elEmoteRow = document.getElementById('arena-emote-row');

    modalKeypad = document.getElementById('modal-keypad');
    elKeypadTitle = document.getElementById('keypad-title');
    elKeypadSub = document.getElementById('keypad-sub');
    elKeypadDisplay = document.getElementById('keypad-display');
    elKeypadError = document.getElementById('keypad-error');
    elKeypadGrid = document.getElementById('keypad-grid');
    btnKeypadClose = document.getElementById('btn-keypad-close');
    btnKeypadBack = document.getElementById('btn-keypad-back');
    btnKeypadClear = document.getElementById('btn-keypad-clear');
    btnKeypadConfirm = document.getElementById('btn-keypad-confirm');

    modalArenaResult = document.getElementById('modal-arena-result');
    elArenaResSub = document.getElementById('arena-res-sub');
    elArenaPodiumList = document.getElementById('arena-podium-list');
    btnArenaResClose = document.getElementById('btn-arena-res-close');
    btnArenaRematch = document.getElementById('btn-arena-rematch');
    btnArenaPoster = document.getElementById('btn-arena-poster');
    btnArenaExit = document.getElementById('btn-arena-exit');

    buildKeypadGrid();
    renderBureauGrid();
    updateNickButton();

    if (btnKeypadClose) btnKeypadClose.addEventListener('click', closeKeypad);
    if (btnKeypadBack) btnKeypadBack.addEventListener('click', function () {
      if (keypadBuf.length > 0) { keypadBuf = keypadBuf.slice(0, keypadBuf.length - 1); renderKeypadDisplay(); showKeypadError(''); }
    });
    if (btnKeypadClear) btnKeypadClear.addEventListener('click', function () {
      keypadBuf = ''; renderKeypadDisplay(); showKeypadError('');
    });
    if (btnKeypadConfirm) btnKeypadConfirm.addEventListener('click', submitKeypad);

    if (btnArenaNick) {
      btnArenaNick.addEventListener('click', function () {
        nickIdx = (nickIdx + 1) % PRESET_NICKS.length;
        updateNickButton();
      });
    }

    var A = getArena();
    if (A && btnModeArena) {
      btnModeArena.classList.remove('is-hidden');
      btnModeArena.addEventListener('click', function () {
        if (hooks && typeof hooks.switchToArenaMode === 'function') hooks.switchToArenaMode();
      });
    }

    if (A && typeof A.registerLobbyAdapter === 'function') {
      A.registerLobbyAdapter({
        gameId: GAME_ID,
        gameTitle: 'Defy Fate: 3 Draws to Legend',
        maxPlayers: MAX_PLAYERS,
        hideFloatingFab: true,
        anchorSelector: '#btn-mode-arena',
        onQuickMatch: function () {
          clearChallengeTarget();
          if (hooks && typeof hooks.switchToArenaMode === 'function') hooks.switchToArenaMode();
          A.quickMatch(GAME_ID, buildArenaHandlers());
        },
        onCreateRoom: function () {
          clearChallengeTarget();
          arena.matchRound = 1;
          if (hooks && typeof hooks.switchToArenaMode === 'function') hooks.switchToArenaMode();
          A.createRoom(GAME_ID, buildArenaHandlers());
        },
        onJoinRoom: function (code4) {
          clearChallengeTarget();
          arena.matchRound = 1;
          if (hooks && typeof hooks.switchToArenaMode === 'function') hooks.switchToArenaMode();
          if (code4 && String(code4).length >= 4) {
            A.joinRoom(GAME_ID, String(code4).slice(0, 6), buildArenaHandlers());
          } else {
            openKeypad('room', function (c) {
              A.joinRoom(GAME_ID, c, buildArenaHandlers());
            });
          }
        }
      });
    }

    if (btnArenaQuick) {
      btnArenaQuick.addEventListener('click', function () {
        var ar = getArena();
        if (!ar) return;
        clearChallengeTarget();
        ar.quickMatch(GAME_ID, buildArenaHandlers());
      });
    }
    if (btnArenaCreate) {
      btnArenaCreate.addEventListener('click', function () {
        var ar = getArena();
        if (!ar) return;
        clearChallengeTarget();
        arena.matchRound = 1;
        ar.createRoom(GAME_ID, buildArenaHandlers());
      });
    }
    if (btnArenaJoin) {
      btnArenaJoin.addEventListener('click', function () {
        var ar = getArena();
        if (!ar) return;
        openKeypad('room', function (code4) {
          clearChallengeTarget();
          arena.matchRound = 1;
          ar.joinRoom(GAME_ID, code4, buildArenaHandlers());
        });
      });
    }
    if (btnArenaStartNow) {
      btnArenaStartNow.addEventListener('click', function () {
        var ar = getArena();
        var humanCnt = Object.keys(arena.seats).length;
        if (ar && humanCnt > 1 && arena.isHost) {
          ar.startMatch();
        } else {
          if (ar) ar.leave();
          launchArenaRaceMatch(arena.roomCode || 'FATE', [{ seat: arena.mySeat, nick: PRESET_NICKS[nickIdx % PRESET_NICKS.length] }], arena.mySeat);
        }
      });
    }
    if (btnArenaLeave) {
      btnArenaLeave.addEventListener('click', function () { leaveArenaRoom(false); });
    }

    if (elEmoteRow) {
      var btns = elEmoteRow.querySelectorAll('.arena-emote-btn');
      for (var ei = 0; ei < btns.length; ei++) {
        (function (btn) {
          btn.addEventListener('click', function () {
            var eid = btn.getAttribute('data-emote') || 'duel';
            popSeatEmote(arena.mySeat, eid);
            var ar = getArena();
            var wireId = EMOTE_TO_WIRE[eid] || 'taunt';
            if (ar && typeof ar.sendEmote === 'function') ar.sendEmote(wireId);
          });
        })(btns[ei]);
      }
    }

    if (btnArenaResClose) {
      btnArenaResClose.addEventListener('click', function () {
        if (modalArenaResult) modalArenaResult.classList.add('is-hidden');
        if (hooks && typeof hooks.openSoloEnding === 'function') hooks.openSoloEnding();
      });
    }
    if (btnArenaRematch) {
      btnArenaRematch.addEventListener('click', function () {
        var ar = getArena();
        if (ar && arena.inRoom) {
          if (rematchWaiting) return;
          rematchWaiting = true;
          btnArenaRematch.disabled = true;
          btnArenaRematch.textContent = 'Waiting for rivals...';
          setTicker('Rematch requested. Waiting for other players to accept...');
          ar.requestRematch();
          return;
        }
        arena.matchRound += 1;
        if (modalArenaResult) modalArenaResult.classList.add('is-hidden');
        launchArenaRaceMatch(arena.roomCode || 'FATE', [{ seat: arena.mySeat, nick: PRESET_NICKS[nickIdx % PRESET_NICKS.length] }], arena.mySeat);
      });
    }
    if (btnArenaPoster) {
      btnArenaPoster.addEventListener('click', function () {
        if (hooks && typeof hooks.openPoster === 'function') hooks.openPoster();
      });
    }
    if (btnArenaExit) {
      btnArenaExit.addEventListener('click', function () {
        leaveArenaRoom(false);
        if (hooks && typeof hooks.backToSetup === 'function') hooks.backToSetup();
      });
    }

    if (A && typeof A.getUrlRoomCode === 'function') {
      var urlRoom = A.getUrlRoomCode();
      if (urlRoom && urlRoom.length >= 4) {
        if (hooks && typeof hooks.switchToArenaMode === 'function') hooks.switchToArenaMode();
        A.joinRoom(GAME_ID, urlRoom, buildArenaHandlers());
      }
    }
  }

  function onModeChange(mode) {
    if (elArenaPanel) elArenaPanel.classList.toggle('is-hidden', mode !== 'arena');
    if (btnModeArena) btnModeArena.classList.toggle('is-active', mode === 'arena');
    if (mode !== 'arena' && arena.inRoom) leaveArenaRoom(true);
  }

  function onRaceLifeStarted() {
    if (arena.inRace) {
      arena.lastReportedDecade = 0;
      renderRaceHud();
      startBotRaceSimulation();
    }
    renderChallengeTargetBanners();
  }

  function sendPeerSyncSnapshot(A, snap) {
    if (!A) return;
    if (typeof A.sendAction === 'function') {
      A.sendAction({ kind: 'peer_sync', snapshot: snap });
    }
  }

  function onYearProgress(info) {
    if (!arena.inRace || !info) return;
    var me = arena.seats[arena.mySeat];
    var nickNow = myNick();
    if (me) {
      me.age = info.age || 0;
      me.wealth = info.wealth || 0;
      me.mood = info.mood || 0;
      me.track = info.track || 'none';
      me.trackLabel = info.trackLabel || me.trackLabel;
      me.score = info.approxScore || 0;
    }
    var decade = Math.floor((info.age || 0) / 10);
    var shouldBroadcast = (decade > arena.lastReportedDecade && (info.age % 10 === 0)) || !!info.majorEvent;
    if (shouldBroadcast) {
      arena.lastReportedDecade = Math.max(arena.lastReportedDecade, decade);
      var note = info.majorEvent
        ? (nickNow + ' Age ' + info.age + ': ' + info.majorEvent)
        : (nickNow + ' hit Age ' + info.age + ' · Wealth ' + info.wealth + ' · ' + (info.trackLabel || ''));
      setTicker(note);
      var A = getArena();
      if (A) {
        sendPeerSyncSnapshot(A, {
          seat: arena.mySeat,
          nick: nickNow,
          age: info.age,
          wealth: info.wealth,
          mood: info.mood,
          track: info.track,
          trackLabel: info.trackLabel,
          score: info.approxScore || 0,
          ended: false,
          diedEarly: false,
          eventNote: note
        });
      }
    }
    renderRaceHud();
  }

  function onRunFinished(info) {
    lastFateStamp = buildRunFateStamp(info);
    lastChallengeVerdict = activeBureau
      ? ('Cleared ' + formatBureauLabel(activeBureau) + '!')
      : '';

    if (arena.inRace) {
      var me = arena.seats[arena.mySeat];
      var nickNow = myNick();
      var diedEarly = (info.age || 0) < 45;
      if (me) {
        me.age = info.age || 0;
        me.wealth = info.wealth || 0;
        me.mood = info.mood || 0;
        me.track = info.track || 'none';
        me.trackLabel = info.trackLabel || '';
        me.score = info.score || 0;
        me.ended = true;
        me.diedEarly = diedEarly;
        me.endingName = info.endingName || '';
        me.endingTier = info.endingTier || 'A';
      }
      var C = global.LIFE_CONTENT;
      for (var s = 1; s <= MAX_PLAYERS; s++) {
        var b = arena.seats[s];
        if (b && b.isBot && !b.ended && b._plan) {
          b.age = b._plan.finalAge;
          b.wealth = b._plan.wealthPeak;
          b.track = b._plan.track;
          b.trackLabel = (C && C.UI && C.UI.trackNames && C.UI.trackNames[b._plan.track]) || b.trackLabel;
          b.score = b._plan.finalScore;
          b.ended = true;
          b.diedEarly = !!b._plan.willDieEarly;
          var eInfo = botEndingForPlan(b._plan);
          b.endingName = eInfo.name;
          b.endingTier = eInfo.tier;
        }
      }
      stopBotTicker();
      var A = getArena();
      if (A) {
        sendPeerSyncSnapshot(A, {
          seat: arena.mySeat,
          nick: nickNow,
          age: info.age,
          wealth: info.wealth,
          mood: info.mood,
          track: info.track,
          trackLabel: info.trackLabel,
          score: info.score,
          ended: true,
          diedEarly: diedEarly,
          endingName: info.endingName,
          endingTier: info.endingTier,
          eventNote: nickNow + ' finished [' + info.endingName + ']!'
        });
      }
      renderRaceHud();
      renderArenaPodiumModal();
      if (modalArenaResult) modalArenaResult.classList.remove('is-hidden');
    }
  }

  function syncEndingModal() {
    if (elEndChallengeVerdict) {
      elEndChallengeVerdict.textContent = lastChallengeVerdict;
      elEndChallengeVerdict.classList.toggle('is-hidden', !lastChallengeVerdict);
    }
    if (elEndChallengeCard && elEndChallengeCode) {
      elEndChallengeCode.textContent = lastFateStamp || '';
      elEndChallengeCard.classList.toggle('is-hidden', !lastFateStamp);
    }
  }

  function getActiveSeedOverride() {
    if (arena.inRace && arena.sharedSeed) return arena.sharedSeed;
    if (activeBureau && activeBureau.seed) return activeBureau.seed;
    return 0;
  }

  function setBureauSeeds(seedMap) {
    if (!seedMap) return;
    for (var i = 0; i < FATE_BUREAUS.length; i++) {
      var id = FATE_BUREAUS[i].id;
      if (seedMap[id]) FATE_BUREAUS[i].seed = seedMap[id];
    }
  }

  global.LifeMultiplayer = {
    init: init,
    onModeChange: onModeChange,
    onRaceLifeStarted: onRaceLifeStarted,
    onYearProgress: onYearProgress,
    onRunFinished: onRunFinished,
    syncEndingModal: syncEndingModal,
    openKeypad: openKeypad,
    selectFateBureau: selectFateBureau,
    clearChallengeTarget: clearChallengeTarget,
    setBureauSeeds: setBureauSeeds,
    getBureaus: function () { return FATE_BUREAUS.slice(); },
    getChallengeTarget: function () { return activeBureau; },
    getLastFateStamp: function () { return lastFateStamp; },
    getLastChallengeVerdict: function () { return lastChallengeVerdict; },
    getActiveSeedOverride: getActiveSeedOverride,
    getRoomCode: function () { return arena.roomCode || ''; },
    isInArenaRace: function () { return !!arena.inRace; },
    leaveArena: function () { leaveArenaRoom(true); },
    launchDemoArena: function () {
      arena.matchRound = 1;
      launchArenaRaceMatch('DEMO', [{ seat: 1, nick: PRESET_NICKS[nickIdx % PRESET_NICKS.length] }], 1);
    },
    openDemoKeypad: function () {
      openKeypad('room', function () {});
    },
    openPodiumModal: function () {
      renderArenaPodiumModal();
      if (modalArenaResult) modalArenaResult.classList.remove('is-hidden');
    }
  };
})(window);
