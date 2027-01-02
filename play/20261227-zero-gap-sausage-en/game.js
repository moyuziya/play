/* Sausage Zero Tolerance (20261227-zero-gap-sausage) - Full Client Integrator
 * Pure ES5 classic script (Chrome 61+ / iOS Safari 12+). Wires ZGData + ZGPhysics + ZGRenderer + ZGAudio + YumoBridge.
 * Zero network APIs, zero free-text inputs, zero inline handlers. All visible copy comes from ZG_UI / ZGData.STRINGS.
 */
(function () {
  'use strict';

var ZG_UI = {
    lang: 'en',
    cue: 'HOLD TO CHARGE · RELEASE!',
    cueDesktop: '[Space] / Click & hold to charge, release to flip',
    cueSub: 'Hold, then release',
    cueSubCrispy: 'Sear crispy, then spear the gap!',
    cueSubLadle: 'Tap lightly to slide into ladle!',
    cueSubGolden: 'Sear golden for extra grip!',
    holdNudge: 'Hold longer before releasing!',
    cueFeed: 'HOLD & RELEASE!',
    onlineBtn: 'Online 1v1',
    modes: { campaign: 'Stages', daily: 'Daily', endless: 'Streak', lab: 'Lab', duel: 'Duel', pantry: 'Pantry' },
    modeNames: { campaign: 'Campaign', daily: 'Daily Worldwide', endless: 'Endless Michelin', lab: 'Sandbox Lab', duel: 'Dish Duty Duel', champion: 'Champion Arena', online: 'Online 1v1 Race' },
    aria: { hub: 'Kitchen hub', hint: 'Chef tip', reset: 'Reset this try', mute: 'Toggle audio', close: 'Close', stage: 'Skillet stage. Hold to charge, release to flip' },
    hub: { title: 'Kitchen Hub', map: 'Stage Map', trophies: 'Trophy Wall', diary: 'Chef Diary', settings: 'Settings & Version', share: 'Frame & Share', tips: 'Quick Tips', pantry: 'Items & Pans', noShare: 'Stick a landing first, then frame it!' },
    attemptOneShot: 'One-Try Wonder',
    flipsFmt: 'Flips {n}/{par}',
    flipsFree: 'Flips {n}',
    stageFmt: '{code} · {name}',
    goalsStar1: 'Land',
    goalsStar2: 'Flips≤{par}',
    trick: { heat_crispy: 'Crispy', heat_tender: 'Tender', heat_golden: 'Golden', one_shot: '1-Try', item_use: '{item}', air_juggle: 'Juggle' },
    qbItems: { sausage: 'Link', bacon: 'Bacon', mochi: 'Mochi', beefball: 'Balls', latiao: 'Chili', boss_pie: 'Pie', salted_fish: 'Fish', flipflop: 'Flop' },
    qbPans: { iron: 'Iron', copper: 'Copper', wok: 'Wok', maglev: 'Maglev' },
    heatShort: { tender: 'Tender', golden: 'Golden', crispy: 'Crispy', burnt: 'Charcoal!' },
    heatWarn: 'About to burn! Flip it!',
    settle: 'Hold it!',
    chefSays: 'A-Qiang: ',
    victory: {
      replay: 'Chase 3 Stars', next: 'Next Stage →', share: 'Frame & Share', labBack: 'Lab Setup', cont: 'Continue →',
      dailyNextFmt: 'Stage {i}/{n} →', dailySummary: 'Daily Results', endlessNext: 'Next Dish →', champNext: 'Next Stage →', champResult: 'Arena Results',
      statsFmt: '{attempt} · Flips {flips}/{par} · {heat}', gradeFmt: 'Michelin Grade {g}', chapterClear: 'Chapter Cleared!', newBest: 'New Best!',
      labTitle: 'Experiment Landed!', duelOkFmt: '{p} sticks it in {f} flips!',
      unlockedSecret: 'Secret', unlockedAch: 'Trophy', unlockedChap: 'Chapter', prologueTitle: 'Act I · First Heat',
      prologueLines: ['5 AM. A-Qiang lights the iron skillet: miss by half a millimeter and you stay late.', 'Watch the sear, mind the gap, and earn your Zero-Gap Chef license.']
    },
    grades: { ZeroGap: 'ZERO-GAP', S: 'S', A: 'A', B: 'B', C: 'C' },
    poster: {
      title: 'Louvre Exhibit Card', xhsComment: 'Post to Comments', xhsNote: 'Post a Note', xhsSave: 'Save to Album', xhsFriend: 'Send to Friend', biliShare: 'Share to Feed', sysShare: 'Share', copyLink: 'Copy Challenge Link', linkCopied: 'Challenge link copied!',
      longPress: 'Long-press the card to save, or share with a friend', sending: 'Sending...', ok: 'Delivered!', fail: 'Not available here. Long-press the card to save it',
      noteTitle: 'My sausage made the Louvre',
      noteBodyFmt: 'Stage {code} "{art}" cleared on {attempt} for {stars} stars: {roast}',
      challengeFooter: 'Post your card and compare steady hands',
      landscape: 'Wide 16:9', portrait: 'Tall 3:4', framesBtn: 'Frames'
    },
    map: { title: '72-Stage Zero-Gap Map', starsFmt: '{n}/36 stars', lockedFmt: 'Needs {n} stars or previous chapter', levelLocked: 'Clear the previous stage first', totalFmt: 'Total {n}/216 stars', hellTag: 'HELL' },
    daily: {
      title: 'Daily Worldwide', sub: 'Everyone flips the same 5 stages today. No passcodes, just compare flips and time!', dateFmt: 'Today {date}', countdownFmt: 'Resets in {t}',
      stageFmt: 'Stage {i}', start: 'Play Today\'s 5 Stages', contFmt: 'Continue Stage {i}/{n}', doneTag: 'Cleared Today', flipsLbl: 'Flips Today', timeLbl: 'Time', bestLbl: 'Today\'s Best',
      summaryTitle: 'Daily Worldwide · Complete!', scoreFmt: '{flips} flips · {sec}s', replay: 'Replay For Best', hudFmt: 'Daily {i}/{n} · {flips} flips · {sec}s', submitted: 'Score posted to the board',
      mutatorLbl: 'Today\'s Twist', streakFmt: '{n}-day streak', stampsTitle: 'Streak Stamps', dayUnit: 'd'
    },
    endless: {
      title: 'Endless Michelin Streak', sub: '3 chef hearts. Pick 1 of 3 kitchen perks every 3 clears! Stronger wind ahead. Every fail costs a heart.', start: 'Start Endless Run',
      bestFmt: 'Best streak {n}', hudFmt: 'Streak {n} · Wind {w}', over: 'Endless Run Over', overFmt: 'Streak {n} dishes · Best {best}', again: 'Run It Back', heartLost: 'Heart lost! {n} left',
      perkTitle: 'Pick 1 Kitchen Perk', perkSub: 'Streak {n} reward! Grab a modifier and keep flipping', shieldSaved: 'Shield blocked 1 fumble!', perksActiveFmt: 'Perks {n}'
    },
    lab: {
      title: 'Sandbox Flip Lab', sub: 'Any item x pan x stage x gravity x wind, plus 15 chaotic Lab Bounties!',
      item: 'Item', pan: 'Pan', level: 'Stage', gravity: 'Gravity', wind: 'Wind', autoHeat: 'Auto Heat', heatLock: 'Heat Lock',
      preview: 'Preview', on: 'On', off: 'Off', apply: 'Fire Up The Lab', hudFmt: 'LAB · Gravity x{g} · Wind {w}', minus: 'Less', plus: 'More',
      bountiesTitle: 'Lab Bounties', bountyLoad: 'Load', bountyDone: 'Stamped'
    },
    duel: {
      tabLocal: 'Same-Screen 2P', tabOnline: 'Online 1v1', tabChamp: 'Champion Arena',
      title: 'Who Washes The Dishes?', sub: 'Best of 3. Pick a wild sabotage item for your rival! Fewer flips wins the round. Loser gets a chore verdict!',
      chore: 'Pick a friendly chore dare', start: 'Start The Duel', p1: 'Red Skillet', p2: 'Blue Skillet',
      bpP1: 'Red picks for Blue', bpP2: 'Blue picks for Red', bpNone: 'Default', bpForcedFmt: 'Rival picked: {item}',
      passFmt: '{p} is up', passSub: 'Hand the phone to {p} and tap when ready', tapStart: 'Ready, Flip!',
      hudFmt: 'Round {r}/3 · {p} · Flips {f} · Fails {x}/3', scoreFmt: '{a} : {b}',
      roundWinFmt: '{p} takes round {r}!', roundTie: 'Round tied. Nobody scrubs yet', turnFail: '{p} fumbled 3 times. No score this round',
      verdictTitle: 'Official Chore Verdict', verdictFmt: 'By unanimous Michelin ruling, {loser} must:', winnerFmt: '{p} wins!', tieVerdict: 'Dead even! You both wash dishes tonight',
      rematch: 'Rematch', close: 'Accept Verdict'
    },
    online: {
      offline: 'This host is an offline sandbox. Live online races are not available here. Try Same-Screen 2P or the Champion Arena!',
      nick: 'Pick your chef callsign', quick: '3s Quick Match', create: 'Create Room', join: 'Join With Code', keypadTitle: 'Enter 4-char room code',
      del: 'Delete', joinGo: 'Join Room', waitingFmt: 'Room {code} · Waiting for rival...', searching: 'Finding a rival...', matched: 'Matched! Starting now',
      joined: 'In the room. Waiting for kickoff...', fallback: 'Live room unreachable. Switched to the Champion Arena', rivalLbl: 'Rival', meLbl: 'You',
      raceFmt: 'Race {i}/{n} · {flips} flips', youWin: 'You cleared all three first. Race won!', youLose: 'Rival finished first. Get them next time!', rivalLeft: 'Rival left the room',
      resultTitle: 'Online Race Results', toChamp: 'Challenge #1', toLocal: 'Same-Screen 2P', codeErr: 'Room code needs 4 characters', emoteSent: 'Sent', disconnected: 'Disconnected'
    },
    champ: {
      title: 'Champion Arena', loading: 'Summoning the #1 chef...', fallbackName: 'Ex-Michelin Roast Chef', fallbackNote: 'Offline champion', liveNote: 'This week\'s #1',
      goalFmt: 'Clear 3 stages in <= {n} total flips to dethrone them', start: 'Challenge The Champ', hudFmt: 'Arena {i}/{n} · {flips}/{goal} flips',
      winFmt: 'You dethroned {name} with just {f} flips!', loseFmt: '{name} holds the throne: you {f} flips vs champ {n}', resultTitle: 'Arena Results', again: 'Rematch The Champ'
    },
    pantry: { free: 'Free · Unlocked with stars only', progressFmt: '{have}/{need} stars', previewOnly: 'Preview it in the Lab', framesTab: 'Frames', equipFrame: 'Equip Frame', frameEquipped: 'Equipped' },
    diary: { lockedStory: 'Unlocks when you reach this chapter', secretsFmt: 'Found {n}/6', equipTitle: 'Wear Title', equippedTitle: 'Equipped', clueFmt: 'Clue: {clue}' },
    tips: {
      title: 'Quick Guide · 3 Steps', gotIt: 'Got it, Flip!',
      c1Title: 'Hold & Whip Forward', c1Desc: 'Hold to charge until the arc lines up, then release to launch!',
      c2Title: 'Quick Tap Reverse', c2Desc: 'Tap lightly to slide backward into the ladle under the pan!',
      c3Title: '4 Heat States Physics', c3Desc: 'Heat changes flex, grip, and snap. Flip before it burns!',
      hTender: 'Tender: soft bend', hGolden: 'Golden: extra grip', hCrispy: 'Crispy: stiff spear', hBurnt: 'Charcoal: pops soon'
    },
    settings: {
      version: 'Current version', checking: 'Checking version locally...', changelogTitle: 'Changelog',
      changelog: ['v2.0.0 · Endless perks, daily twists & streaks, 15 lab bounties, frames & titles', 'Upgraded trajectory preview, onboarding cues, heat shapes & unlock badges', '2P sabotage item picks, hardened cloud save sync & online validation'],
      on: 'On', off: 'Off', resetConfirm2: 'Tap again to wipe',
      compliance: ['Age Rating: Suitable for ages 8+ · Free with no in-app purchases', 'Disclosure: Created with AI-assisted content']
    },
    toasts: {
      newItemFmt: 'New item unlocked: {name}!', newPanFmt: 'New pan unlocked: {name}!', chapterFmt: 'New chapter unlocked: {name}', lockedFmt: 'Locked: {desc}',
      resetDone: 'Local save wiped', muteOn: 'Audio on', muteOff: 'Muted', cloudSynced: 'Cloud save synced', burnt: 'Charcoal! Fresh one incoming', hazard: 'Skewered! Dodge the spikes',
      itemFmt: 'Now flipping: {name}', panFmt: 'Now using: {name}', labOnly: 'Still locked. Preview it in the Lab',
      noReplayVictory: 'Cannot replay this stage in this mode. Continue to the next one!',
      titleEquipped: 'Title equipped: {name}', frameEquipped: 'Frame equipped: {name}',
      bountyCleared: 'Bounty stamped: {name}', perkPicked: 'Perk active: {name}'
    },
    hotkeys: [['Space / Up / Click', 'Hold & release'], ['R', 'Reset try'], ['1-8', 'Swap item'], ['Q/W/E/T', 'Swap pan'], ['H', 'Guide'], ['M', 'Mute'], ['Enter', 'Next'], ['Esc', 'Close']],
    wing: { modes: 'Modes', level: 'Current Stage', heat: 'Heat Thermometer', items: 'Item Quick-Bar', pans: 'Pans', note: 'Chef A-Qiang\'s Note', keys: 'Hotkeys', goals: 'Star Goals' },
    misc: { sec: 's', yes: 'OK', loading: 'Loading...', stars: ' stars', defaultFrame: 'Classic Gilt' }
  };

  var U = ZG_UI;
  var W = window;
  var D = W.ZGData;
  var P = W.ZGPhysics;
  var R = W.ZGRenderer;
  var A = W.ZGAudio || null;
  var B = W.YumoBridge || null;
  var S = (D && D.STRINGS) || {};
  var LANG = U.lang === 'en' ? 'en' : 'cn';
  var SLUG = '20261227-zero-gap-sausage';
  var VERSION = (D && D.META && D.META.version) || '1.0.0';
  var SAVE_KEY = 'zg_sausage_save_v1';
  var CLOUD_COL = 'zg_sausage';
  var CLOUD_KEY = 'main';
  var BOARD_STARS = 1;
  var BOARD_DAILY = 2;
  var BOARD_ENDLESS = 3;
  var ROOM_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

  if (!D || !P || !R) {
    return;
  }

  /* ======================= Small helpers ======================= */

  function $(id) { return document.getElementById(id); }

  function fmt(str, map) {
    var s = String(str === undefined || str === null ? '' : str);
    if (!map) return s;
    return s.replace(/\{(\w+)\}/g, function (m, k) {
      return (map[k] !== undefined && map[k] !== null) ? String(map[k]) : m;
    });
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = String(text);
    return n;
  }

  function btn(cls, text, fn) {
    var b = el('button', cls, text);
    b.type = 'button';
    if (fn) {
      b.addEventListener('click', function (ev) {
        sfx('ui_tap', 0.7);
        fn(ev);
      });
    }
    return b;
  }

  function clearNode(n) {
    while (n && n.firstChild) n.removeChild(n.firstChild);
  }

  function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }

  function pick(arr, seed) {
    if (!arr || !arr.length) return '';
    var i = (seed === undefined) ? Math.floor(Math.random() * arr.length) : (Math.abs(seed | 0) % arr.length);
    return arr[i];
  }

  function str(path, fallback) {
    var parts = path.split('.');
    var cur = S;
    for (var i = 0; i < parts.length; i++) {
      if (!cur || typeof cur !== 'object') return fallback;
      cur = cur[parts[i]];
    }
    return (typeof cur === 'string' && cur) ? cur : fallback;
  }

  function nowMs() {
    return (W.performance && W.performance.now) ? W.performance.now() : Date.now();
  }

  function deepClone(o) {
    try { return JSON.parse(JSON.stringify(o)); } catch (e) { return o; }
  }

  function todayUtc8() {
    var d = new Date(Date.now() + 8 * 3600 * 1000);
    var m = d.getUTCMonth() + 1;
    var day = d.getUTCDate();
    return d.getUTCFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (day < 10 ? '0' : '') + day;
  }

  function signed(v) {
    var t = (Math.round(v * 10) / 10).toFixed(1);
    return (v > 0.04 ? '+' : '') + t;
  }

/* Cohesive Warm-Ink Culinary Inline-SVG Icon System (bold 2.2-2.6px strokes, zero OS Emojis, zero external URLs) */
  var INK = '#2C1810';
  var SVG_ICONS = {
    /* HUD & UI */
    menu: '<path d="M4 7h16M4 12h16M4 17h16" stroke="#FFF6E6" stroke-width="2.6"/>',
    hint: '<path d="M9 18h6M10 21h4M12 2.5a6.3 6.3 0 0 0-4.2 11c.7.7 1.1 1.5 1.1 2.5h6.2c0-1 .4-1.8 1.1-2.5A6.3 6.3 0 0 0 12 2.5z" fill="#FFD977" stroke="' + INK + '" stroke-width="2.1"/><path d="M10 8.5a2.5 2.5 0 0 1 2-2.2" stroke="#FFF9E6" stroke-width="1.6"/>',
    reset: '<path d="M4.5 12a7.5 7.5 0 1 1 2.2 5.4M4.5 6.8v5.2h5.2" stroke="#FFF6E6" stroke-width="2.5"/>',
    sound_on: '<path d="M3.5 9.5h4.2l5.3-4.2v13.4l-5.3-4.2H3.5z" fill="#FFCC5C" stroke="' + INK + '" stroke-width="2"/><path d="M16.4 8.2a5.2 5.2 0 0 1 0 7.6M19.2 5.8a8.5 8.5 0 0 1 0 12.4" stroke="#FFF6E6" stroke-width="2.2"/>',
    sound_off: '<path d="M3.5 9.5h4.2l5.3-4.2v13.4l-5.3-4.2H3.5z" fill="#A98C74" stroke="' + INK + '" stroke-width="2"/><path d="M16 9l5.2 6M21.2 9L16 15" stroke="#FF856B" stroke-width="2.5"/>',
    close: '<path d="M6 6l12 12M18 6L6 18" stroke="#FFF6E6" stroke-width="2.6"/>',
    del: '<path d="M9 5.5h11a1.5 1.5 0 0 1 1.5 1.5v10a1.5 1.5 0 0 1-1.5 1.5H9L2.8 12 9 5.5z" fill="#63402C" stroke="#FFD977" stroke-width="2"/><path d="M13 9.5l4.5 5M17.5 9.5l-4.5 5" stroke="#FFF6E6" stroke-width="2.2"/>',
    check: '<path d="M4.5 12.5l4.8 4.8L19.5 7" stroke="#FFCC5C" stroke-width="2.8"/>',

    /* Modes & Hub */
    campaign: '<path d="M2.8 5.8l6.2-2 6 2 6.2-2v14.4l-6.2 2-6-2-6.2 2V5.8z" fill="#F2B544" stroke="' + INK + '" stroke-width="2.2"/><path d="M9 3.8v14.4M15 5.8v14.4" stroke="' + INK + '" stroke-width="1.8"/><circle cx="12" cy="11.2" r="2.6" fill="#D94B34" stroke="' + INK + '" stroke-width="1.5"/>',
    daily: '<rect x="2.8" y="4.8" width="18.4" height="16.4" rx="3" fill="#FFF3DC" stroke="' + INK + '" stroke-width="2.2"/><path d="M2.8 10h18.4" stroke="' + INK + '" stroke-width="2"/><path d="M2.8 7.8a3 3 0 0 1 3-3h12.4a3 3 0 0 1 3 3V10H2.8V7.8z" fill="#D94B34"/><path d="M8 2.6v4.4M16 2.6v4.4" stroke="#FFD977" stroke-width="2.5"/><circle cx="12" cy="15.6" r="2.8" fill="#F2A93B" stroke="' + INK + '" stroke-width="1.4"/>',
    endless: '<path d="M7.5 16.2c-2.6 0-4.7-1.9-4.7-4.2s2.1-4.2 4.7-4.2c3 0 6 8.4 9 8.4 2.6 0 4.7-1.9 4.7-4.2s-2.1-4.2-4.7-4.2c-3 0-6 8.4-9 8.4z" stroke="#FFCC5C" stroke-width="2.8"/>',
    lab: '<path d="M8.5 3h7M9.8 3v5.4L4.8 18A2.3 2.3 0 0 0 6.9 21.2h10.2A2.3 2.3 0 0 0 19.2 18L14.2 8.4V3" fill="#2A170F" stroke="#FFF6E6" stroke-width="2.1"/><path d="M7 15.8h10l1.6 3a1 1 0 0 1-.9 1.4H6.3a1 1 0 0 1-.9-1.4L7 15.8z" fill="#5ED17A"/><circle cx="10.8" cy="13.2" r="1.3" fill="#A6F5B8"/><circle cx="14.2" cy="14.8" r="1.1" fill="#FFF6E6"/>',
    duel: '<path d="M4.5 19.5l9.5-9.5" stroke="#FFE6B3" stroke-width="2.8"/><path d="M13.2 4.2l6.6 6.6-3.4 3.4-6.6-6.6 3.4-3.4z" fill="#FFE6B3" stroke="' + INK + '" stroke-width="1.8"/><path d="M19.5 19.5L10 10" stroke="#FFCC5C" stroke-width="2.8"/><path d="M10.8 4.2l-6.6 6.6 3.4 3.4 6.6-6.6-3.4-3.4z" fill="#FFCC5C" stroke="' + INK + '" stroke-width="1.8"/>',
    pantry: '<ellipse cx="14" cy="12" rx="7.6" ry="6.6" fill="#524844" stroke="#E0CFC0" stroke-width="2"/><ellipse cx="14" cy="12" rx="4.8" ry="4" fill="#2E2724"/><path d="M6.4 12H2" stroke="#F2A93B" stroke-width="3.2"/>',
    trophy: '<path d="M6.5 3.5h11v5.5a5.5 5.5 0 0 1-11 0V3.5z" fill="#FFD25A" stroke="' + INK + '" stroke-width="2.2"/><path d="M6.5 6H4a2.6 2.6 0 0 0 2.5 3.8M17.5 6H20a2.6 2.6 0 0 1-2.5 3.8" stroke="#F2A93B" stroke-width="2.2"/><path d="M12 14.5v4.5M7.5 20.5h9" stroke="#FFD25A" stroke-width="2.6"/>',
    diary: '<rect x="4.5" y="2.8" width="15" height="18.4" rx="2.5" fill="#B0482C" stroke="' + INK + '" stroke-width="2.2"/><path d="M8.2 2.8v18.4M11 8h5.5M11 12.2h4.5" stroke="#FFD977" stroke-width="2"/>',
    settings: '<circle cx="12" cy="12" r="3.8" fill="#FFCC5C" stroke="' + INK + '" stroke-width="2"/><path d="M12 2.6v2.8M12 18.6v2.8M2.6 12h2.8M18.6 12h2.8M5.4 5.4l2 2M16.6 16.6l2 2M18.6 5.4l-2 2M7.4 16.6l-2 2" stroke="#F0D9B5" stroke-width="2.5"/>',
    frame: '<rect x="2.5" y="3.5" width="19" height="17" rx="2.2" fill="#F2B544" stroke="' + INK + '" stroke-width="2.2"/><rect x="5.8" y="6.8" width="12.4" height="10.4" fill="#63222A" stroke="' + INK + '" stroke-width="1.6"/><path d="M7.8 14c2.8-2.6 5.8-2.6 8.4 0" stroke="#F07855" stroke-width="2.8"/>',
    lock: '<rect x="4.5" y="10.5" width="15" height="10.5" rx="2.6" fill="#E6A63C" stroke="' + INK + '" stroke-width="2.2"/><path d="M7.8 10.5V7.8a4.2 4.2 0 0 1 8.4 0v2.7" stroke="#FFE08A" stroke-width="2.4"/><circle cx="12" cy="15.8" r="1.7" fill="' + INK + '"/>',

    /* Semantic badges & emotes (thick bold strokes for 36px Achievements wall) */
    star: '<path d="M12 2.4l3 6 6.6 1-4.8 4.7 1.1 6.6L12 17.6l-5.9 3.1 1.1-6.6-4.8-4.7 6.6-1z" fill="#FFD25A" stroke="' + INK + '" stroke-width="2.1"/>',
    star_off: '<path d="M12 2.4l3 6 6.6 1-4.8 4.7 1.1 6.6L12 17.6l-5.9 3.1 1.1-6.6-4.8-4.7 6.6-1z" fill="rgba(255,255,255,0.12)" stroke="rgba(255,220,160,0.5)" stroke-width="2"/>',
    bolt: '<path d="M13.8 1.8L4.5 13.2h6.2L9.2 22.2 19.5 10.8h-6.2z" fill="#FFE066" stroke="' + INK + '" stroke-width="2.1"/>',
    crown: '<path d="M2.6 18.5h18.8l-1.6-11-4.6 4.4-3.2-6.6-3.2 6.6-4.6-4.4z" fill="#FFD25A" stroke="' + INK + '" stroke-width="2.2"/>',
    medal: '<circle cx="12" cy="14.2" r="6.2" fill="#D2DCE6" stroke="' + INK + '" stroke-width="2.2"/><path d="M8.5 8.5L5.8 2.8h4.8L12 8M15.5 8.5l2.7-5.7h-4.8L12 8" fill="#D94B34" stroke="' + INK + '" stroke-width="1.8"/>',
    heart: '<path d="M12 21s-8-5-8-10.6A4.7 4.7 0 0 1 12 7a4.7 4.7 0 0 1 8 3.4C20 16 12 21 12 21z" fill="#E8513E" stroke="' + INK + '" stroke-width="2.1"/>',
    heart_off: '<path d="M12 21s-8-5-8-10.6A4.7 4.7 0 0 1 12 7a4.7 4.7 0 0 1 8 3.4C20 16 12 21 12 21z" fill="rgba(255,255,255,0.14)" stroke="rgba(255,220,160,0.5)" stroke-width="2"/>',
    flame: '<path d="M12 2.2c2.8 3.6 6.4 6.5 6.4 11.4a6.4 6.4 0 1 1-12.8 0c0-2.7 1.4-5 3-6.7-.1 1.7.8 2.9 1.9 3.4-.5-2.9 0-5.7 1.5-8.1z" fill="#FF8438" stroke="' + INK + '" stroke-width="2.1"/><path d="M12 12c1.6 1.6 2.6 2.9 2.6 4.6a2.6 2.6 0 1 1-5.2 0c0-1.7 1-3 2.6-4.6z" fill="#FFE47A"/>',
    stove: '<rect x="2.6" y="13" width="18.8" height="7.5" rx="2.2" fill="#463D39" stroke="' + INK + '" stroke-width="2.1"/><path d="M7.5 12.2c0-2.8 2-5 4.5-7.8 2.5 2.8 4.5 5 4.5 7.8H7.5z" fill="#FF8438" stroke="' + INK + '" stroke-width="2"/>',
    duck: '<circle cx="14.2" cy="9.2" r="4.8" fill="#1F8A5B" stroke="' + INK + '" stroke-width="2.1"/><path d="M9.6 10.4c-3 0-5.4.8-5.4 2s2.4 2 5.6 2" fill="#F2B830" stroke="' + INK + '" stroke-width="2"/><circle cx="13.8" cy="8.4" r="1.2" fill="#FFF"/><path d="M8.5 17.8c1.8-2.6 8.2-2.8 11.4 0v2.4H8.5v-2.4z" fill="#9A5330" stroke="' + INK + '" stroke-width="2"/>',
    ruler: '<rect x="2.5" y="7.5" width="19" height="9" rx="2" fill="#F2C85B" stroke="' + INK + '" stroke-width="2.1"/><path d="M7 7.5v4M10.5 7.5v2.6M14 7.5v4M17.5 7.5v2.6" stroke="' + INK + '" stroke-width="2"/>',
    sweat: '<path d="M12 2.8c3.8 5.2 6.4 8.6 6.4 11.8a6.4 6.4 0 1 1-12.8 0c0-3.2 2.6-6.6 6.4-11.8z" fill="#70C6FF" stroke="' + INK + '" stroke-width="2.1"/><path d="M9.2 14.2a2.8 2.8 0 0 0 2.2 2.6" stroke="#FFF" stroke-width="2"/>',
    clap: '<path d="M5.6 14.2l4.8-6.8a1.6 1.6 0 0 1 2.6 1.8L10.4 13l4.4-5a1.6 1.6 0 0 1 2.4 2.1L13 15.2l3.4-2.8a1.5 1.5 0 0 1 2 2.2L12.6 20.5a5.3 5.3 0 0 1-7-6.3z" fill="#FFD39E" stroke="' + INK + '" stroke-width="2"/><path d="M4.6 5.8l2.2 2.2M11 2.6v2.8M17.4 3.8l-1.6 2.2" stroke="#FFD25A" stroke-width="2.2"/>',
    smoke: '<circle cx="7.6" cy="14.6" r="3.8" fill="#A69C96" stroke="' + INK + '" stroke-width="2"/><circle cx="13" cy="11.8" r="4.8" fill="#BFB5AF" stroke="' + INK + '" stroke-width="2"/><circle cx="17.8" cy="14.8" r="3.2" fill="#948A84" stroke="' + INK + '" stroke-width="2"/>',
    wind: '<path d="M2.6 8.8h11.6a2.6 2.6 0 1 0-2.6-2.6M2.6 13.6h15.2a2.6 2.6 0 1 1-2.6 2.6M4.8 18h6.4" stroke="#A6DCFF" stroke-width="2.5"/>',
    sparkle: '<path d="M12 2.4l2.3 7 7.3 2.6-7.3 2.6-2.3 7-2.3-7-7.3-2.6 7.3-2.6z" fill="#FFE88A" stroke="' + INK + '" stroke-width="2"/>',
    briefcase: '<rect x="2.6" y="6.8" width="18.8" height="13.6" rx="2.4" fill="#965D36" stroke="' + INK + '" stroke-width="2.1"/><path d="M8.8 6.8V4.8a1.6 1.6 0 0 1 1.6-1.6h3.2a1.6 1.6 0 0 1 1.6 1.6v2M2.6 12.2h18.8" stroke="' + INK + '" stroke-width="2"/>',
    rocket: '<path d="M12 2.2c3.8 2.6 5.4 6.8 4.8 12h-9.6C6.6 9 8.2 4.8 12 2.2z" fill="#F5F3EF" stroke="' + INK + '" stroke-width="2.1"/><circle cx="12" cy="9.6" r="2.2" fill="#63B8FF" stroke="' + INK + '" stroke-width="1.6"/><path d="M7.2 12L4 16.4h3.4M16.8 12l3.2 4.4h-3.4" fill="#E2553A" stroke="' + INK + '" stroke-width="1.9"/><path d="M9.8 16.8L12 21.6l2.2-4.8" fill="#FF9E38"/>',
    skull: '<path d="M12 3a7.2 7.2 0 0 0-7.2 7.2c0 2.7 1.4 5 3.6 6.2v3h7.2v-3c2.2-1.2 3.6-3.5 3.6-6.2A7.2 7.2 0 0 0 12 3z" fill="#F5EBDC" stroke="' + INK + '" stroke-width="2.1"/><circle cx="9.2" cy="10.8" r="1.9" fill="' + INK + '"/><circle cx="14.8" cy="10.8" r="1.9" fill="' + INK + '"/><path d="M10.4 19.4v-2.4M13.6 19.4v-2.4" stroke="' + INK + '" stroke-width="1.8"/>',
    brick: '<rect x="2.6" y="5.5" width="18.8" height="13" rx="2" fill="#D15638" stroke="' + INK + '" stroke-width="2.1"/><path d="M2.6 12h18.8M9 5.5V12M15 12v6.5" stroke="#F5DEC4" stroke-width="2"/>',
    spoon: '<ellipse cx="15.8" cy="8.2" rx="4.8" ry="5.8" transform="rotate(38 15.8 8.2)" fill="#D48E48" stroke="' + INK + '" stroke-width="2.1"/><path d="M11.6 12.4L4 20" stroke="#B57235" stroke-width="3.2"/>',
    stairs: '<path d="M3.5 19.5h17v-15h-4.4v4.4h-4.4v4.4H7.3v4.4H3.5z" fill="#D4904C" stroke="' + INK + '" stroke-width="2.1"/>',
    mail: '<rect x="2.6" y="5" width="18.8" height="14" rx="2.2" fill="#FFF3DC" stroke="' + INK + '" stroke-width="2.1"/><path d="M3.6 6.2l8.4 6.2 8.4-6.2" stroke="' + INK + '" stroke-width="2"/><circle cx="12" cy="12.6" r="2.5" fill="#C93B2B"/>',
    clock: '<circle cx="12" cy="12.4" r="8.4" fill="#FFF3DC" stroke="' + INK + '" stroke-width="2.1"/><path d="M12 7.6v4.8l3.4 2.2" stroke="#D94B34" stroke-width="2.4"/>',
    bonk: '<path d="M12 2.4l2.2 4.8 5.2-1.6-2.6 4.8 4.8 2.1-4.8 2.6 2.1 4.8-5.2-1.6L12 22.6l-2.2-4.8-5.2 1.6 2.6-4.8-4.8-2.1 4.8-2.6-2.1-4.8 5.2 1.6z" fill="#FF8C42" stroke="' + INK + '" stroke-width="1.9"/>',
    cactus: '<path d="M12 3.5v16.5M6.8 8.8v3.2a3.2 3.2 0 0 0 3.2 3.2h2M17.2 6.8v4.2a3.2 3.2 0 0 1-3.2 3.2h-2" stroke="#52B85E" stroke-width="4"/><rect x="7" y="17.8" width="10" height="4" rx="1.2" fill="#C96D3E" stroke="' + INK + '" stroke-width="1.8"/>',
    box: '<path d="M3 7.8L12 3l9 4.8v8.8L12 21.4 3 16.6V7.8z" fill="#E0A054" stroke="' + INK + '" stroke-width="2.1"/><path d="M3 7.8L12 12.6 21 7.8M12 12.6v8.8" stroke="' + INK + '" stroke-width="1.9"/>',
    p1: '<circle cx="12" cy="12" r="8" fill="#E2553A" stroke="' + INK + '" stroke-width="2.2"/><circle cx="9.8" cy="9.8" r="2.2" fill="#FFA694"/>',
    p2: '<circle cx="12" cy="12" r="8" fill="#3F8FE0" stroke="' + INK + '" stroke-width="2.2"/><circle cx="9.8" cy="9.8" r="2.2" fill="#AED8FF"/>',

    /* All 8 Food Items (bold unmistakable silhouettes at 28px-38px!) */
    item_sausage: '<path d="M3.2 17.8l2-1.6M18.8 7.8l2-1.6" stroke="' + INK + '" stroke-width="2.6"/><path d="M4.8 16.4c2.4-6.4 8.2-10.2 14.4-9.2 2.2.4 2.8 3 1.2 4.8-3 3.8-7.6 7.4-13 8-2.4.3-3.6-1.6-2.6-3.6z" fill="#E65A38" stroke="' + INK + '" stroke-width="2.3"/><path d="M8.2 11.4l2.8 3.2M12 8.8l2.6 3M15.8 7.6l2.2 2.4" stroke="#7A2212" stroke-width="1.8"/><path d="M8 16.2c3.8-1.4 7.4-4.2 10-7.2" stroke="#FFD0B2" stroke-width="2"/>',
    item_bacon: '<path d="M2.6 15.8c2.6-4.4 5-4.4 7.6-.8 2.6 3.6 5 3.6 7.8-.8l3.4-4.6-3.6-3c-2.6 3.6-4.2 3.6-6.6 0-2.6-3.6-5.4-3.6-8.6 1.2v8z" fill="#C4382E" stroke="' + INK + '" stroke-width="2.2"/><path d="M4.2 14.4c2.4-3.4 4.4-3.4 6.6-.4 2.2 3 4.4 3 6.8-.5l2.4-3" stroke="#FFF0D9" stroke-width="2.6"/>',
    item_mochi: '<rect x="3" y="5.5" width="18" height="11.5" rx="5.8" fill="#FFF4DC" stroke="' + INK + '" stroke-width="2.3"/><path d="M7.5 11.2c2.4 1.6 6.6 1.6 9 0" stroke="#F2B42C" stroke-width="2.6"/><path d="M9.5 16.8c.5 3.4 2.2 4.4 3.6 2.2.8-1.2 1.2-1.8 1.5-2.2" fill="#FFE07A" stroke="' + INK + '" stroke-width="1.8"/>',
    item_beefball: '<path d="M2.8 21.2L21.2 2.8" stroke="#E6B87A" stroke-width="2.6"/><circle cx="7.4" cy="16.6" r="3.8" fill="#8C4E32" stroke="' + INK + '" stroke-width="2.1"/><circle cx="12" cy="12" r="4" fill="#9E593A" stroke="' + INK + '" stroke-width="2.1"/><circle cx="16.6" cy="7.4" r="3.8" fill="#8C4E32" stroke="' + INK + '" stroke-width="2.1"/><circle cx="10.8" cy="10.6" r="1.2" fill="#E6B090"/>',
    item_latiao: '<path d="M2.4 15.2L17.4 4.4l4.2 5.4-15 10.8z" fill="#D93218" stroke="' + INK + '" stroke-width="2.3"/><path d="M6.4 12.6l8.6-6.2M8.8 15.8l8.6-6.2" stroke="#FF8547" stroke-width="1.8"/><circle cx="10.2" cy="13.8" r="1.2" fill="#FFE666"/><circle cx="15" cy="10.4" r="1.2" fill="#FFE666"/><circle cx="12.6" cy="8.8" r="1" fill="#FFE666"/>',
    item_boss_pie: '<ellipse cx="12" cy="13" rx="9.6" ry="6.8" fill="#EBA942" stroke="' + INK + '" stroke-width="2.3"/><path d="M5.2 10.6l13.6 4.8M5.2 15.4l13.6-4.8M12 6.8v12.4" stroke="#9E5E14" stroke-width="1.9"/><ellipse cx="12" cy="12" rx="8.6" ry="5.2" stroke="#FFE6A3" stroke-width="1.4"/>',
    item_salted_fish: '<path d="M20.6 12c-3-4.8-8.6-6.4-13.2-3.2L3 6.2v11.6l4.4-2.6c4.6 3.2 10.2 1.6 13.2-3.2z" fill="#90ACC7" stroke="' + INK + '" stroke-width="2.3"/><path d="M10.4 9.8l2.2 4.4M13.6 9.4l1.8 5" stroke="#E8F3FC" stroke-width="1.8"/><circle cx="17" cy="11" r="1.6" fill="' + INK + '"/><circle cx="16.6" cy="10.6" r="0.6" fill="#FFF"/>',
    item_flipflop: '<path d="M6.4 19.6c-2.2-5.2-1.8-12.8 2.6-15.6 4-2.6 9-.4 9.6 4.8.6 5-1.8 10-5.4 12.2-2.6 1.6-5.6 1-6.8-1.4z" fill="#FFFDF8" stroke="' + INK + '" stroke-width="2.3"/><path d="M7.6 14.8c1.8-3.2 3.6-5.8 4.8-8 1.6 2.2 3 4.8 3.8 8" stroke="#1E7AD9" stroke-width="3"/><circle cx="12.4" cy="6.8" r="1.8" fill="#1E7AD9" stroke="' + INK + '" stroke-width="1.4"/>',

    /* All 4 Pans (bold miniature skillets) */
    pan_iron: '<path d="M1.8 12.8h6.2" stroke="#D4C3B0" stroke-width="3.2"/><path d="M7.2 9.4h14.8l-1.9 6.2a2.8 2.8 0 0 1-2.7 2h-6a2.8 2.8 0 0 1-2.7-2L7.2 9.4z" fill="#544B46" stroke="#E8D8C5" stroke-width="1.9"/><path d="M9.6 11.8h10" stroke="#B5A699" stroke-width="1.6"/>',
    pan_copper: '<path d="M1.8 12.8h6.2" stroke="#F0B84A" stroke-width="3.2"/><path d="M7.2 9.4h14.8l-1.9 6.2a2.8 2.8 0 0 1-2.7 2h-6a2.8 2.8 0 0 1-2.7-2L7.2 9.4z" fill="#DC8242" stroke="' + INK + '" stroke-width="2.1"/><path d="M9.6 11.8h9.6" stroke="#FFD8B0" stroke-width="2"/>',
    pan_wok: '<path d="M1.6 11l5.8 1.8" stroke="#C97D42" stroke-width="3.4"/><path d="M7 9.8c1.2 6.4 4.4 8.8 8.2 8.8s6.8-2.6 7.6-8.8H7z" fill="#5D646E" stroke="#E0E5EC" stroke-width="1.8"/><path d="M9.8 12c1.4 3.2 4.6 4 8.2 2.6" stroke="#B8C2CF" stroke-width="1.7"/>',
    pan_maglev: '<path d="M1.8 12h6" stroke="#75D6FF" stroke-width="2.8"/><path d="M7.2 9h14.8l-1.9 5.6a2.6 2.6 0 0 1-2.6 1.8h-6a2.6 2.6 0 0 1-2.6-1.8L7.2 9z" fill="#2A4259" stroke="#75D6FF" stroke-width="2.1"/><path d="M9 19.6c3.2 1 8.2 1 11.2 0" stroke="#75D6FF" stroke-width="2.4"/>',

    /* 4 Heat State Icons (colorblind-friendly shapes + uniform warm-ink outline) */
    heat_tender: '<circle cx="12" cy="12" r="8" fill="#F29E91" stroke="' + INK + '" stroke-width="2.2"/><path d="M12 6.5c1.8 2.8 3.2 4.6 3.2 6.2a3.2 3.2 0 1 1-6.4 0c0-1.6 1.4-3.4 3.2-6.2z" fill="#FFF3EE" stroke="' + INK + '" stroke-width="1.5"/>',
    heat_golden: '<circle cx="12" cy="12" r="8" fill="#F7C454" stroke="' + INK + '" stroke-width="2.2"/><path d="M7.5 14.5l4.5-6M11.5 15.8l4.5-6" stroke="' + INK + '" stroke-width="2.1"/>',
    heat_crispy: '<circle cx="12" cy="12" r="8" fill="#B8561F" stroke="' + INK + '" stroke-width="2.2"/><path d="M7.5 9l9 6M7.5 15l9-6M12 6.5v11" stroke="#FFE09C" stroke-width="1.8"/>',
    heat_burnt: '<circle cx="12" cy="12" r="8" fill="#3B241A" stroke="' + INK + '" stroke-width="2.2"/><path d="M8 7.5l3 4-2 5M15.5 8l-2 4.5 2.5 3.5" stroke="#FF8438" stroke-width="2"/><circle cx="16.5" cy="6.8" r="1.4" fill="#FFD25A"/>'
  };

  /* Alias map for semantic badge/emote keys from ZGData */
  var ICON_ALIAS = {
    sizzle: 'flame', charcoal: 'smoke', caliper: 'ruler', book: 'diary', calendar: 'daily',
    swords: 'duel', infinity: 'endless', pan: 'pantry', back: 'reset'
  };

  function svgIcon(name, size) {
    var sz = size || 20;
    var key = SVG_ICONS[name] ? name : (ICON_ALIAS[name] || 'star');
    var body = SVG_ICONS[key] || SVG_ICONS.star;
    var wrap = document.createElement('span');
    wrap.className = 'zgi-wrap';
    wrap.setAttribute('aria-hidden', 'true');
    wrap.innerHTML = '<svg class="zgi" viewBox="0 0 24 24" width="' + sz + '" height="' + sz + '" fill="none" stroke-linecap="round" stroke-linejoin="round">' + body + '</svg>';
    return wrap.firstChild;
  }

  function setIcon(node, name, size) {
    if (!node) return;
    clearNode(node);
    node.appendChild(svgIcon(name, size || 20));
  }

  function iconBtn(cls, iconName, text, fn, sz) {
    var b = btn(cls, '', fn);
    b.className += ' has-ico';
    b.appendChild(svgIcon(iconName, sz || 18));
    if (text) b.appendChild(el('span', 'btn-lbl', text));
    return b;
  }
  var HEAT_FIXED = { tender: 0.14, golden: 0.46, crispy: 0.78 };

  /* ======================= Save system ======================= */

  function defaultSave() {
    return {
      v: 2,
      levels: {},
      stats: {
        one_shot_total: 0, crispy_clears: 0, tender_clears: 0, golden_clears: 0, burnt_total: 0, near_miss_total: 0,
        max_attempts_single: 0, living_bonks: 0, hazard_pops: 0, daily_cleared: 0, duel_wins: 0, endless_best: 0,
        duck_bonks: 0, total_flips: 0
      },
      oneShotLevels: {},
      ach: {},
      secrets: {},
      labBounties: {},
      equippedTitle: '',
      equippedFrame: 'classic_gilt',
      item: 'sausage',
      pan: 'iron',
      muted: false,
      haptics: true,
      reduceMotion: false,
      lastLevel: 1,
      seenStory: {},
      daily: { date: '', idx: 0, flips: 0, ms: 0, done: false, bestFlips: 0, bestMs: 0, counted: false },
      dailyStreak: { count: 0, lastDate: '', dates: {} },
      nick: 0,
      ts: 0
    };
  }

  function mergeInto(base, src) {
    if (!src || typeof src !== 'object') return base;
    var k;
    for (k in src) {
      if (!Object.prototype.hasOwnProperty.call(src, k)) continue;
      if (k === '__proto__' || k === 'constructor' || k === 'prototype') continue;
      var bv = base[k];
      var sv = src[k];
      if (bv && typeof bv === 'object' && !(bv instanceof Array)) {
        if (sv && typeof sv === 'object' && !(sv instanceof Array)) {
          mergeInto(bv, sv);
        }
      } else if (sv !== undefined && sv !== null) {
        if (bv !== undefined && bv !== null && typeof bv !== 'object' && typeof sv !== typeof bv) continue;
        base[k] = sv;
      }
    }
    return base;
  }

  function loadSave() {
    var s = defaultSave();
    try {
      var raw = W.localStorage ? W.localStorage.getItem(SAVE_KEY) : null;
      if (raw) mergeInto(s, JSON.parse(raw));
    } catch (e) {}
    return s;
  }

  var save = loadSave();
  var cloudTimer = null;
  var cloudReady = false;
  var cloudDirtyPending = false;

  function mergeRemoteIntoObj(target, remote) {
    if (!target || !remote || typeof remote !== 'object') return false;
    var changed = false;
    var id;
    if (remote.levels && typeof remote.levels === 'object') {
      target.levels = target.levels || {};
      for (id in remote.levels) {
        if (!Object.prototype.hasOwnProperty.call(remote.levels, id) || id === '__proto__' || id === 'constructor' || id === 'prototype') continue;
        var r = remote.levels[id] || {};
        var l = target.levels[id];
        if (!l) { target.levels[id] = deepClone(r); changed = true; continue; }
        if ((r.stars || 0) > (l.stars || 0)) { l.stars = r.stars; changed = true; }
        if (r.cleared && !l.cleared) { l.cleared = true; changed = true; }
        if (r.bestFlips && (!l.bestFlips || r.bestFlips < l.bestFlips)) { l.bestFlips = r.bestFlips; changed = true; }
      }
    }
    if (remote.stats && typeof remote.stats === 'object') {
      target.stats = target.stats || {};
      for (id in remote.stats) {
        if (Object.prototype.hasOwnProperty.call(remote.stats, id) && id !== '__proto__' && id !== 'constructor' && id !== 'prototype' && typeof remote.stats[id] === 'number' && remote.stats[id] > (target.stats[id] || 0)) {
          target.stats[id] = remote.stats[id];
          changed = true;
        }
      }
    }
    var maps = ['ach', 'secrets', 'seenStory', 'oneShotLevels', 'labBounties'];
    for (var m = 0; m < maps.length; m++) {
      var mk = maps[m];
      var src = remote[mk];
      if (!src || typeof src !== 'object') continue;
      target[mk] = target[mk] || {};
      for (id in src) {
        if (Object.prototype.hasOwnProperty.call(src, id) && id !== '__proto__' && id !== 'constructor' && id !== 'prototype' && src[id] && !target[mk][id]) {
          target[mk][id] = src[id];
          changed = true;
        }
      }
    }
    if ((remote.lastLevel || 0) > (target.lastLevel || 0)) { target.lastLevel = remote.lastLevel; changed = true; }
    if (remote.daily && remote.daily.date && (!target.daily || remote.daily.date > target.daily.date || (remote.daily.date === target.daily.date && (remote.daily.idx || 0) > (target.daily.idx || 0)))) {
      target.daily = deepClone(remote.daily);
      changed = true;
    }
    if (remote.dailyStreak && typeof remote.dailyStreak === 'object') {
      target.dailyStreak = target.dailyStreak || { count: 0, lastDate: '', dates: {} };
      if ((remote.dailyStreak.count || 0) > (target.dailyStreak.count || 0)) { target.dailyStreak.count = remote.dailyStreak.count; changed = true; }
      if (remote.dailyStreak.lastDate && remote.dailyStreak.lastDate > (target.dailyStreak.lastDate || '')) { target.dailyStreak.lastDate = remote.dailyStreak.lastDate; changed = true; }
      if (remote.dailyStreak.dates && typeof remote.dailyStreak.dates === 'object') {
        target.dailyStreak.dates = target.dailyStreak.dates || {};
        for (id in remote.dailyStreak.dates) {
          if (Object.prototype.hasOwnProperty.call(remote.dailyStreak.dates, id) && id !== '__proto__' && id !== 'constructor' && id !== 'prototype' && remote.dailyStreak.dates[id] && !target.dailyStreak.dates[id]) {
            target.dailyStreak.dates[id] = remote.dailyStreak.dates[id];
            changed = true;
          }
        }
      }
    }
    return changed;
  }

  function mergeRemote(remote) {
    return mergeRemoteIntoObj(save, remote);
  }

  function mergeRemoteIntoCopy(remote, local) {
    var out = deepClone(local || save);
    mergeRemoteIntoObj(out, remote);
    return out;
  }

  function persist(toCloud) {
    save.ts = Date.now();
    try {
      if (W.localStorage) W.localStorage.setItem(SAVE_KEY, JSON.stringify(save));
    } catch (e) {}
    if (toCloud && B && typeof B.saveCloudState === 'function') {
      if (!cloudReady) {
        cloudDirtyPending = true;
        return;
      }
      if (cloudTimer) clearTimeout(cloudTimer);
      cloudTimer = setTimeout(function () {
        cloudTimer = null;
        try {
          var p = B.saveCloudState(CLOUD_COL, CLOUD_KEY, save, mergeRemoteIntoCopy);
          if (p && typeof p.then === 'function') p.then(function () {}, function () {});
        } catch (e) {}
      }, 900);
    }
  }

  /* ======================= Progress queries ======================= */

  var LEVELS = D.LEVELS;
  var CHAPTERS = D.CHAPTERS;

  function getLevel(id) {
    return (D.getLevel && D.getLevel(id)) || D.LEVEL_MAP[id] || LEVELS[0];
  }

  function levelRec(id) { return save.levels[id] || null; }
  function isCleared(id) { var r = levelRec(id); return !!(r && (r.cleared || (r.stars || 0) > 0)); }

  function totalStars() {
    var t = 0;
    for (var id in save.levels) {
      if (save.levels.hasOwnProperty(id)) t += (save.levels[id].stars || 0);
    }
    return t;
  }

  function chapterStars(ci) {
    var ch = CHAPTERS[ci];
    var t = 0;
    for (var i = 0; i < ch.levelIds.length; i++) {
      var r = levelRec(ch.levelIds[i]);
      if (r) t += (r.stars || 0);
    }
    return t;
  }

  function chapterAllCleared(ci) {
    var ch = CHAPTERS[ci];
    if (!ch) return false;
    for (var i = 0; i < ch.levelIds.length; i++) {
      if (!isCleared(ch.levelIds[i])) return false;
    }
    return true;
  }

  function chapterUnlocked(ci) {
    if (ci <= 0) return true;
    var ch = CHAPTERS[ci];
    return totalStars() >= (ch.unlockStars || 0) || chapterAllCleared(ci - 1);
  }

  function levelUnlocked(id) {
    var lv = getLevel(id);
    if (!lv) return false;
    if (!chapterUnlocked(lv.chapterIndex)) return false;
    if (lv.orderInChapter === 1) return true;
    return isCleared(id - 1);
  }

  function maxUnlockedLevel() {
    var best = 1;
    for (var i = 0; i < LEVELS.length; i++) {
      if (levelUnlocked(LEVELS[i].id)) best = Math.max(best, LEVELS[i].id);
    }
    return best;
  }

  function clearedCount(fromId, toId) {
    var c = 0;
    for (var id = fromId || 1; id <= (toId || 72); id++) if (isCleared(id)) c++;
    return c;
  }

  function itemDef(id) { return D.ITEM_MAP[id] || D.ITEMS[0]; }
  function panDef(id) { return D.PAN_MAP[id] || D.PANS[0]; }

  function unlockedBy(def) {
    return def.unlockType === 'free' || totalStars() >= (def.unlockValue || 0);
  }

  function countUnlocked(list) {
    var c = 0;
    for (var i = 0; i < list.length; i++) if (unlockedBy(list[i])) c++;
    return c;
  }

  /* ======================= Global game state ======================= */

  var G = {
    mode: 'campaign',
    level: null,
    def: null,
    world: null,
    snap: null,
    levelAttempts: 1,
    attemptFlips: 0,
    levelFlips: 0,
    burnStreak: 0,
    lastMeltText: '',
    lastNearMissMm: null,
    mechCueMode: '',
    timeScale: 1,
    slowTimer: 0,
    paused: false,
    victory: false,
    victoryT: 0,
    victoryShown: false,
    victoryInfo: null,
    victorySnap: null,
    firstFlipDone: false,
    inputDown: false,
    lastT: 0,
    runClock: 0,
    heatState: '',
    settleShown: false,
    inFlight: false,
    daily: { ids: [], idx: 0, flips: 0, ms: 0, mutator: null },
    endless: { hearts: 3, streak: 0, wind: 0, seed: 1, perks: [], mods: { frictionAdd: 0, goldenExpand: 1, windScale: 1, bonusMult: 1, forceRandomItem: false }, shield: 0 },
    lab: { item: 'sausage', pan: 'iron', levelId: 1, grav: 1, wind: 0, autoHeat: true, heatLock: 'golden', bountyId: '' },
    duel: null,
    champ: null,
    online: null,
    onlinePending: null,
    duelGate: false,
    lastPoster: '',
    timers: {}
  };

  function clearManagedTimer(key) {
    if (G.timers && G.timers[key]) {
      clearTimeout(G.timers[key]);
      G.timers[key] = null;
    }
  }

  function setManagedTimer(key, fn, ms) {
    clearManagedTimer(key);
    G.timers[key] = setTimeout(function () {
      G.timers[key] = null;
      fn();
    }, ms);
  }

  function clearModeTimers() {
    var keys = ['endlessOver', 'onlineProg', 'onlineFinish', 'duelTurn', 'starChime', 'champLoad', 'meltBadge', 'perkModal'];
    for (var i = 0; i < keys.length; i++) clearManagedTimer(keys[i]);
  }

  function hashStr(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = (h * 16777619) & 0x7fffffff;
    }
    return Math.abs(h);
  }

  function currentDailyMutator() {
    var list = D.DAILY_MUTATORS || [];
    if (!list.length) return null;
    var date = (save.daily && save.daily.date) ? save.daily.date : todayUtc8();
    return list[hashStr('zg_mut_' + date) % list.length];
  }

  function formatCountdownToUtc8Midnight() {
    var now = Date.now() + 8 * 3600 * 1000;
    var d = new Date(now);
    var next = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() + 1, 0, 0, 0);
    var sec = Math.max(0, Math.floor((next - now) / 1000));
    var hh = Math.floor(sec / 3600);
    var mm = Math.floor((sec % 3600) / 60);
    var ss = sec % 60;
    return (hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm + ':' + (ss < 10 ? '0' : '') + ss;
  }

  function equippedTitleLabel() {
    if (!save.equippedTitle) return '';
    var list = D.ICEBERG_SECRETS || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === save.equippedTitle && save.secrets[list[i].id]) {
        return list[i].rewardTitle || list[i].title || '';
      }
    }
    return '';
  }

  function posterFramesList() {
    return D.POSTER_FRAMES || [{ id: 'classic_gilt', starsNeeded: 0, name: U.misc.defaultFrame, desc: '', outer: '#D9A74A', inner: '#63222A' }];
  }

  function posterFrameById(id) {
    var list = posterFramesList();
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return list[0];
  }

  function activeFrameId() {
    var f = posterFrameById(save.equippedFrame || 'classic_gilt');
    if (totalStars() >= (f.starsNeeded || 0)) return f.id;
    return 'classic_gilt';
  }

  var renderer = null;
  var canvas = null;
  var uiState = { lang: LANG, museumTitle: '', plaqueSub: '' };
  var isDesktop = false;
  var isFeed = false;

  function currentItem() {
    if (G.mode === 'lab') return G.lab.item;
    var it = save.item;
    if (!D.ITEM_MAP[it] || !unlockedBy(itemDef(it))) it = 'sausage';
    return it;
  }

  function currentPan() {
    if (G.mode === 'lab') return G.lab.pan;
    var p = save.pan;
    if (!D.PAN_MAP[p] || !unlockedBy(panDef(p))) p = 'iron';
    return p;
  }

  /* ======================= Audio + haptics ======================= */

  var audioUnlocked = false;

  function sfx(name, vol, rate) {
    if (!A || !A.playSfx) return;
    try { A.playSfx(name, vol === undefined ? 1 : vol, rate || 1); } catch (e) {}
  }

  function unlockAudio() {
    if (audioUnlocked || !A) return;
    audioUnlocked = true;
    try {
      if (A.unlock) A.unlock();
      playChapterBgm();
    } catch (e) {}
  }

  function playChapterBgm() {
    if (!A || !A.playBgm) return;
    var ch = G.level ? G.level.chapter : 1;
    try { A.playBgm(ch >= 4 ? 'museum' : 'kitchen'); } catch (e) {}
  }

  function haptic(kind) {
    if (!save.haptics || !B || !B.haptic) return;
    try { B.haptic(kind || 'light'); } catch (e) {}
  }

  function setMuted(m) {
    save.muted = !!m;
    if (A && A.setMuted) {
      try { A.setMuted(save.muted); } catch (e) {}
    }
    var mb = $('btnMute');
    if (mb) {
      setIcon(mb, save.muted ? 'sound_off' : 'sound_on', 20);
      mb.setAttribute('aria-pressed', save.muted ? 'true' : 'false');
    }
    persist(false);
  }

  /* ======================= Toasts ======================= */

  var toastQueue = [];
  var toastBusy = false;
  var toastShowTimer = null;
  var toastHideTimer = null;
  var toastPopTimer = null;

  function clearToasts() {
    toastQueue.length = 0;
    toastBusy = false;
    if (toastShowTimer) { clearTimeout(toastShowTimer); toastShowTimer = null; }
    if (toastHideTimer) { clearTimeout(toastHideTimer); toastHideTimer = null; }
    if (toastPopTimer) { clearTimeout(toastPopTimer); toastPopTimer = null; }
    var host = $('toastHost');
    if (host) clearNode(host);
  }

  function toast(text, kind, ms) {
    if (!text) return;
    if (G.victory && kind === 'gold') return;
    toastQueue.push({ text: text, kind: kind || '', ms: ms || 2100 });
    if (toastQueue.length > 4) toastQueue.shift();
    if (!toastBusy) nextToast();
  }

  function nextToast() {
    var host = $('toastHost');
    if (!host || !toastQueue.length) { toastBusy = false; return; }
    toastBusy = true;
    var t = toastQueue.shift();
    var n = el('div', 'toast ' + (t.kind ? ('toast-' + t.kind) : ''), t.text);
    host.appendChild(n);
    toastShowTimer = setTimeout(function () { toastShowTimer = null; n.className += ' show'; }, 16);
    toastHideTimer = setTimeout(function () {
      toastHideTimer = null;
      n.className = n.className.replace(' show', '') + ' hide';
      toastPopTimer = setTimeout(function () {
        toastPopTimer = null;
        if (n.parentNode) n.parentNode.removeChild(n);
        nextToast();
      }, 260);
    }, t.ms);
  }

  /* ======================= Level construction ======================= */

  function buildLevelDef(base) {
    var def = {};
    var k;
    for (k in base) if (Object.prototype.hasOwnProperty.call(base, k)) def[k] = base[k];
    def.zones = (base.zones || []).slice();
    var g = 1;
    var wind = 0;
    if (G.mode === 'lab') {
      g = G.lab.grav;
      wind = G.lab.wind;
    } else if (G.mode === 'endless') {
      var ws = (G.endless.mods && G.endless.mods.windScale) ? G.endless.mods.windScale : 1;
      wind = G.endless.wind * ws;
    } else if (G.mode === 'daily' && G.daily.mutator) {
      if (typeof G.daily.mutator.gravityMul === 'number') g = G.daily.mutator.gravityMul;
      if (typeof G.daily.mutator.windAdd === 'number') wind = G.daily.mutator.windAdd;
    }
    if (Math.abs(g - 1) > 0.001) def.gravityScale = (base.gravityScale || 1) * g;
    if (Math.abs(wind) > 0.001) {
      def.zones.push({ id: 'zg_global_wind', type: 'wind', anchor: 'topleft', x: 0, y: 0, w: 480, h: 540, fx: wind * 340, fy: 0 });
    }
    return def;
  }

  function cueSubForLevel(lv) {
    if (!lv) return U.cueSub;
    var art = String(lv.artType || '');
    if (lv.id === 4 || art.indexOf('ladle') >= 0) return U.cueSubLadle;
    if (lv.id === 3 || art.indexOf('brick') >= 0 || lv.recommendedHeat === 'crispy') return U.cueSubCrispy;
    if (lv.recommendedHeat === 'golden') return U.cueSubGolden;
    return U.cueSub;
  }

  function isFirstGoldenStage(lv) {
    if (!lv || lv.recommendedHeat !== 'golden' || isCleared(lv.id)) return false;
    for (var i = 0; i < LEVELS.length; i++) {
      if (LEVELS[i].recommendedHeat === 'golden') return LEVELS[i].id === lv.id;
    }
    return false;
  }

  function determineMechCue(lv) {
    if (!lv || G.mode !== 'campaign') return '';
    if (lv.id === 1 && !G.firstFlipDone) return 'first_flip';
    if ((lv.id === 3 || String(lv.artType || '').indexOf('brick') >= 0) && !isCleared(lv.id)) return 'crispy';
    if ((lv.id === 4 || String(lv.artType || '').indexOf('ladle') >= 0) && !isCleared(lv.id)) return 'ladle';
    if (isFirstGoldenStage(lv)) return 'golden';
    return '';
  }

  function applyOpeningCue(lv) {
    var cue = $('cue');
    var cm = $('cueMain');
    var cs = $('cueSub');
    if (!cue || !cm || !cs) return;
    var mode = determineMechCue(lv);
    G.mechCueMode = mode;
    if (mode === 'first_flip') {
      cm.textContent = isDesktop ? U.cueDesktop : (isFeed ? U.cueFeed : U.cue);
      cs.textContent = U.cueSub;
      cue.className = 'cue';
    } else if (mode === 'crispy') {
      cm.textContent = U.cueSubCrispy;
      cs.textContent = lv.code + ' \u00B7 ' + U.heatShort.crispy;
      cue.className = 'cue';
    } else if (mode === 'ladle') {
      cm.textContent = U.cueSubLadle;
      cs.textContent = lv.code;
      cue.className = 'cue';
    } else if (mode === 'golden') {
      cm.textContent = U.cueSubGolden;
      cs.textContent = lv.code + ' \u00B7 ' + U.heatShort.golden;
      cue.className = 'cue';
    } else {
      cm.textContent = isDesktop ? U.cueDesktop : (isFeed ? U.cueFeed : U.cue);
      cs.textContent = cueSubForLevel(lv);
      cue.className = G.firstFlipDone ? 'cue cue-out' : 'cue';
    }
  }

  function dismissMechCue() {
    G.mechCueMode = '';
    var cue = $('cue');
    if (cue) cue.className = 'cue cue-out';
  }

  function startLevel(levelId, opts) {
    opts = opts || {};
    var base = getLevel(levelId);
    G.level = base;
    G.def = buildLevelDef(base);
    var useItem = opts.forceItem || currentItem();
    G.world = P.createWorld(G.def, { itemId: useItem, panId: currentPan(), seed: 20261227 + base.id * 7 + (opts.seedSalt || 0) });
    if (G.world && typeof G.world.setFirstFlipSafeCap === 'function') {
      G.world.setFirstFlipSafeCap(G.mode === 'campaign' && base.id === 1 && !isCleared(1));
    }
    if (G.world && typeof G.world.setEndlessPerkMods === 'function') {
      if (G.mode === 'endless' && G.endless.mods) {
        G.world.setEndlessPerkMods({
          frictionAdd: G.endless.mods.frictionAdd || 0,
          goldenExpand: G.endless.mods.goldenExpand || 1,
          windScale: G.endless.mods.windScale || 1
        });
      } else {
        G.world.setEndlessPerkMods({ frictionAdd: 0, goldenExpand: 1, windScale: 1 });
      }
    }
    G.snap = G.world.getSnapshot();
    if (renderer) renderer.setLevel(G.def);
    G.levelAttempts = 1;
    G.attemptFlips = 0;
    G.levelFlips = 0;
    G.burnStreak = 0;
    G.shortTaps = 0;
    G.lastMeltText = '';
    G.lastNearMissMm = null;
    G.victory = false;
    G.victoryT = 0;
    G.victoryShown = false;
    G.victoryInfo = null;
    G.inputDown = false;
    activePointerId = null;
    G.heatState = '';
    G.slowTimer = 0;
    G.timeScale = 1;
    uiState.museumTitle = base.museumTitle || '';
    uiState.plaqueSub = '';
    applyOpeningCue(base);
    if (base.id !== 1 || G.mode !== 'campaign' || G.firstFlipDone) {
      var bmHide = $('brandMark');
      if (bmHide) { clearManagedTimer('brandFade'); bmHide.className = 'brand-mark hidden'; }
    }
    var hr = $('holdRing');
    if (hr) hr.className = 'hold-ring hidden';
    hideVictory();
    if (G.mode === 'campaign') {
      save.lastLevel = base.id;
      persist(false);
    }
    if (audioUnlocked) playChapterBgm();
    refreshHud();
    refreshWing();
    layout();
    if (G.mode === 'campaign' && !opts.skipStory) maybeChapterIntro(base);
  }

  function restartLevel() {
    if (!G.level) return;
    if (G.mode === 'duel' && G.duel) {
      startDuelTurnLevel();
      return;
    }
    startLevel(G.level.id, { skipStory: true });
  }

  function resetAttempt() {
    if (!G.world || G.victory || G.paused) return;
    cancelPress();
    if (G.mode === 'endless' || G.mode === 'duel') {
      G.world.resetAttempt({ reason: 'manual' });
    } else {
      G.world.resetAttempt();
    }
  }

  /* ======================= Input ======================= */

  var activePointerId = null;
  var PAN_HOTKEY_MAP = { KeyQ: 'iron', KeyW: 'copper', KeyE: 'wok', KeyT: 'maglev' };

  function fadeBrandMark() {
    var bm = $('brandMark');
    if (!bm || bm.className.indexOf('hidden') >= 0) return;
    clearManagedTimer('brandFade');
    bm.className = 'brand-mark fade-out';
    setManagedTimer('brandFade', function () { bm.className = 'brand-mark hidden'; }, 420);
  }

  function blocked() {
    return G.paused || !G.world;
  }

  function pressStart() {
    unlockAudio();
    fadeBrandMark();
    if (blocked() || G.victory || G.inputDown) return;
    G.inputDown = true;
    G.world.setInput(true);
  }

  function pressEnd() {
    if (!G.inputDown) return;
    G.inputDown = false;
    activePointerId = null;
    if (G.world) G.world.setInput(false);
  }

  function cancelPress() {
    var hadInput = G.inputDown;
    G.inputDown = false;
    activePointerId = null;
    if (G.world) {
      if (typeof G.world.cancelCharge === 'function') G.world.cancelCharge();
      else if (hadInput) G.world.setInput(false);
    }
  }

  function bindInput() {
    var wrap = $('stageWrap');
    var usePointer = !!W.PointerEvent;
    if (usePointer) {
      wrap.addEventListener('pointerdown', function (e) {
        if (e.button !== undefined && e.button > 0) return;
        if (activePointerId !== null) return;
        if (e.preventDefault) e.preventDefault();
        activePointerId = (e.pointerId !== undefined) ? e.pointerId : null;
        if (activePointerId !== null && typeof wrap.setPointerCapture === 'function') {
          try { wrap.setPointerCapture(activePointerId); } catch (err) {}
        }
        pressStart();
      });
      wrap.addEventListener('lostpointercapture', function (e) {
        if (activePointerId === null || e.pointerId === undefined || e.pointerId === activePointerId) {
          cancelPress();
        }
      });
      W.addEventListener('pointerup', function (e) {
        if (activePointerId !== null && e.pointerId !== undefined && e.pointerId !== activePointerId) return;
        if (activePointerId !== null && typeof wrap.releasePointerCapture === 'function') {
          try { wrap.releasePointerCapture(activePointerId); } catch (err) {}
        }
        pressEnd();
      });
      W.addEventListener('pointercancel', function (e) {
        if (activePointerId === null || e.pointerId === undefined || e.pointerId === activePointerId) {
          cancelPress();
        }
      });
    } else {
      wrap.addEventListener('touchstart', function (e) {
        if (e.cancelable) e.preventDefault();
        pressStart();
      }, { passive: false });
      W.addEventListener('touchend', pressEnd);
      W.addEventListener('touchcancel', cancelPress);
      wrap.addEventListener('mousedown', function (e) {
        if (e.button > 0) return;
        pressStart();
      });
      W.addEventListener('mouseup', pressEnd);
    }
    W.addEventListener('blur', cancelPress);
    document.addEventListener('contextmenu', function (e) {
      if (e.target && e.target.tagName === 'CANVAS') e.preventDefault();
    });

    document.addEventListener('keydown', function (e) {
      var k = e.key || '';
      var c = e.code || '';
      var code = e.keyCode || 0;
      unlockAudio();
      fadeBrandMark();
      if (c === 'Escape' || k === 'Escape' || code === 27) {
        if (modalOpen) closeModal();
        return;
      }
      if (modalOpen) {
        if (c === 'KeyH' || k === 'h' || k === 'H') closeModal();
        return;
      }
      if (c === 'Space' || k === ' ' || k === 'Spacebar' || code === 32 || c === 'ArrowUp' || k === 'ArrowUp' || code === 38) {
        e.preventDefault();
        if (!e.repeat) pressStart();
        return;
      }
      if (c === 'KeyR' || k === 'r' || k === 'R' || code === 82) {
        if (G.victory) {
          if (G.mode === 'campaign' || G.mode === 'lab') restartLevel();
          else toast(U.toasts.noReplayVictory, 'warn', 1600);
        } else {
          resetAttempt();
        }
        return;
      }
      if (c === 'KeyH' || k === 'h' || k === 'H' || code === 72) { showTips(); return; }
      if (c === 'KeyM' || k === 'm' || k === 'M' || code === 77) { setMuted(!save.muted); toast(save.muted ? U.toasts.muteOff : U.toasts.muteOn); return; }
      if (c === 'Enter' || c === 'NumpadEnter' || k === 'Enter' || code === 13) {
        e.preventDefault();
        if (G.victory && G.victoryShown && G.primaryAction) G.primaryAction();
        return;
      }
      if (PAN_HOTKEY_MAP[c]) { equipPan(PAN_HOTKEY_MAP[c], true); return; }
      var kl = k.toLowerCase();
      if (kl === 'q') { equipPan('iron', true); return; }
      if (kl === 'w') { equipPan('copper', true); return; }
      if (kl === 'e') { equipPan('wok', true); return; }
      if (kl === 't') { equipPan('maglev', true); return; }
      var dm = /^(?:Digit|Numpad)([1-8])$/.exec(c);
      var num = dm ? parseInt(dm[1], 10) : parseInt(k, 10);
      if (num >= 1 && num <= 8) selectItemByIndex(num - 1);
    });
    document.addEventListener('keyup', function (e) {
      var k = e.key || '';
      var c = e.code || '';
      if (c === 'Space' || k === ' ' || k === 'Spacebar' || e.keyCode === 32 || c === 'ArrowUp' || k === 'ArrowUp' || e.keyCode === 38) pressEnd();
    });
    var unlockOnce = function () { unlockAudio(); fadeBrandMark(); };
    document.addEventListener('touchstart', unlockOnce, { passive: true });
    document.addEventListener('mousedown', unlockOnce);
  }

  function selectItemByIndex(i) {
    var def = D.ITEMS[i];
    if (!def) return;
    equipItem(def.id, true);
  }

  function equipItem(id, announce) {
    var def = itemDef(id);
    cancelPress();
    if (G.mode === 'lab') {
      G.lab.item = id;
    } else {
      if (!unlockedBy(def)) {
        toast(fmt(U.toasts.lockedFmt, { desc: def.unlockDesc }) + ' · ' + U.toasts.labOnly);
        return;
      }
      save.item = id;
      persist(false);
    }
    if (G.world && !G.victory) G.world.setItem(id);
    if (announce) toast(fmt(U.toasts.itemFmt, { name: def.shortName || def.name }));
    refreshWing();
    refreshDock();
  }

  function equipPan(id, announce) {
    var def = panDef(id);
    cancelPress();
    if (G.mode === 'lab') {
      G.lab.pan = id;
    } else {
      if (!unlockedBy(def)) {
        toast(fmt(U.toasts.lockedFmt, { desc: def.unlockDesc }));
        return;
      }
      save.pan = id;
      persist(false);
    }
    if (G.world) G.world.setPan(id);
    if (announce) toast(fmt(U.toasts.panFmt, { name: def.shortName || def.name }));
    refreshWing();
  }

  /* ======================= Physics event handling ======================= */

  function handleEvents(evts) {
    for (var i = 0; i < evts.length; i++) {
      var e = evts[i];
      switch (e.type) {
        case 'pan_whip': onFlip(e); break;
        case 'impact': onImpact(e); break;
        case 'target_bonk': onBonk(e); break;
        case 'near_miss': onNearMiss(e); break;
        case 'burnt_pop':
          sfx('burnt_pop', 1);
          haptic('medium');
          save.stats.burnt_total++;
          G.burnStreak++;
          if (G.burnStreak >= 3) unlockSecretByTrigger('burn_streak_3');
          toast(str('misc.toastBurnt', U.toasts.burnt), 'warn', 1500);
          checkAchievements();
          break;
        case 'hazard_pop':
          sfx('burnt_pop', 0.9, 1.15);
          haptic('medium');
          save.stats.hazard_pops++;
          toast(str('misc.toastHazard', U.toasts.hazard), 'warn', 1500);
          checkAchievements();
          break;
        case 'fall_out':
          break;
        case 'respawn':
          clearToasts();
          sfx('chopstick', 0.8);
          G.levelAttempts++;
          G.attemptFlips = 0;
          if (G.mode !== 'lab') {
            save.stats.max_attempts_single = Math.max(save.stats.max_attempts_single || 0, G.levelAttempts);
            if (!e.manual) onAttemptFailed('respawn');
          }
          meltdownTick();
          checkAchievements();
          refreshHud();
          break;
        case 'victory': onVictory(e); break;
        default: break;
      }
    }
  }

  function onFlip(e) {
    G.attemptFlips++;
    G.levelFlips++;
    save.stats.total_flips++;
    if (G.mode === 'daily') G.daily.flips++;
    if (G.mode === 'champion' && G.champ) G.champ.flips++;
    if (G.mode === 'online' && G.online) G.online.flips++;
    if (G.mode === 'duel' && G.duel) G.duel.turnFlips++;
    if (!G.firstFlipDone) {
      G.firstFlipDone = true;
      if (!G.mechCueMode || G.mechCueMode === 'first_flip') dismissMechCue();
    }
    if (G.mechCueMode === 'ladle' && e.isGentleTap) dismissMechCue();
    else if (G.mechCueMode === 'crispy' && G.heatState === 'crispy' && !e.isGentleTap) dismissMechCue();
    else if (G.mechCueMode === 'golden' && G.heatState === 'golden' && !e.isGentleTap) dismissMechCue();
    if (G.level && G.level.id === 1 && e.isGentleTap) {
      G.shortTaps = (G.shortTaps || 0) + 1;
      if (G.shortTaps >= 2 && !G.victory) {
        var cueEl = $('cue');
        var cm = $('cueMain');
        var cs2 = $('cueSub');
        if (cueEl && cm && cs2) {
          cm.textContent = U.holdNudge;
          cs2.textContent = U.cueSub;
          cueEl.className = 'cue';
          G.firstFlipDone = false;
          G.mechCueMode = 'first_flip';
        }
      }
    } else if (!e.isGentleTap) {
      G.shortTaps = 0;
    }
    sfx('pan_whip', e.isGentleTap ? 0.55 : 0.75 + (e.power || 0) * 0.25, e.isGentleTap ? 1.08 : 1);
    haptic(e.isGentleTap ? 'light' : 'medium');
    refreshHud();
  }

  function onImpact(e) {
    var spd = e.speed || 120;
    var vol = clamp(spd / 420, 0.25, 1);
    if (e.surface === 'brick_gap' || e.surface === 'box' && e.role === 'obstacle' && spd > 220) {
      sfx('brick_clack', vol);
    } else if (e.role === 'pan') {
      sfx('slap_wet', vol * 0.6, 1.1);
    } else {
      sfx('slap_wet', vol);
    }
  }

  function onBonk(e) {
    sfx('bonk_comic', 0.9);
    var art = e.artType || (G.level && G.level.artType) || '';
    if (R.isLivingArtType && (R.isLivingArtType(art) || R.isLivingArtType(G.level.artType))) {
      save.stats.living_bonks++;
    }
    if (art === 'mallard_duck' || G.level.artType === 'mallard_duck') {
      save.stats.duck_bonks++;
      if (G.level && G.level.id === 1) {
        G.stage1DuckBonks = (G.stage1DuckBonks || 0) + 1;
      }
    }
    checkAchievements();
  }

  function onNearMiss(e) {
    G.slowTimer = 0.18;
    G.timeScale = 0.35;
    sfx('near_miss', 1);
    haptic('heavy');
    var gap = (typeof e.gapMm === 'number' && isFinite(e.gapMm)) ? e.gapMm : 9;
    G.lastNearMissMm = gap;
    if (gap < 1.0) save.stats.near_miss_total++;
    if (gap <= 0.3) unlockSecretByTrigger('near_miss_03mm');
    checkAchievements();
  }

  function meltdownTick() {
    if (!D.getMeltdownEntry) return;
    var m = D.getMeltdownEntry(G.levelAttempts);
    if (!m) return;
    if (G.levelAttempts >= 5 && m.displayText !== G.lastMeltText) {
      toast(U.chefSays + m.quip, 'chef', 1900);
      var badge = $('hudAttempt');
      if (badge) {
        badge.className = 'attempt-badge melt';
        setManagedTimer('meltBadge', function () {
          var b2 = $('hudAttempt');
          if (b2) b2.className = 'attempt-badge';
        }, 700);
      }
    }
    G.lastMeltText = m.displayText;
  }

  function attemptText(n) {
    if (n <= 1) return U.attemptOneShot;
    var m = D.getMeltdownEntry ? D.getMeltdownEntry(n) : null;
    return m ? m.displayText : String(n);
  }

  function badgeText(n) {
    var m = D.getMeltdownEntry ? D.getMeltdownEntry(n) : null;
    return m ? m.displayText : String(n);
  }

  function onAttemptFailed(reason) {
    if (G.mode === 'endless') {
      if (G.endless.shield > 0) {
        G.endless.shield--;
        toast(U.endless.shieldSaved, 'gold', 1500);
        refreshHud();
        return;
      }
      G.endless.hearts--;
      if (G.endless.hearts <= 0) {
        G.endless.hearts = 0;
        endlessOver();
      } else {
        toast(fmt(U.endless.heartLost, { n: G.endless.hearts }), 'warn', 1400);
      }
    } else if (G.mode === 'duel' && G.duel && !G.duel.turnOver) {
      G.duel.turnFails++;
      if (G.duel.turnFails >= 3) {
        endDuelTurn(false);
      }
    }
    refreshHud();
  }

  /* ======================= Victory ======================= */

  function trickMet(rule, e) {
    if (!rule) return false;
    var hs = e.heatState || G.heatState;
    switch (rule.kind) {
      case 'heat_crispy': return hs === 'crispy';
      case 'heat_tender': return hs === 'tender';
      case 'heat_golden': return hs === 'golden';
      case 'one_shot': return G.levelAttempts === 1 && G.attemptFlips <= (rule.value || 1);
      case 'item_use': return currentItem() === rule.value;
      case 'air_juggle': return (e.airJuggles || 0) >= (rule.value || 1);
      default: return false;
    }
  }

  function gradeFor(stars, oneShot) {
    if (stars >= 3 && oneShot) return 'ZeroGap';
    if (stars >= 3) return 'S';
    if (stars === 2) return 'A';
    if (G.levelAttempts < 5) return 'B';
    return 'C';
  }

  function heatLabel(hs) {
    var map = { tender: 'hud.heatTender', golden: 'hud.heatGolden', crispy: 'hud.heatCrispy', burnt: 'hud.heatBurnt' };
    return str(map[hs] || 'hud.heatTender', U.heatShort[hs] || U.heatShort.tender);
  }

  var lastRoastByGrade = {};

  function pickVictoryRoast(grade, itemId) {
    var pool = (D.MICHELIN_ROASTS && D.MICHELIN_ROASTS[grade]) ? D.MICHELIN_ROASTS[grade].slice() : [];
    var itemQuips = D.ITEM_ROAST_QUIPS && D.ITEM_ROAST_QUIPS[itemId];
    if (itemQuips && itemId !== 'sausage') {
      var iq = (itemQuips instanceof Array) ? pick(itemQuips) : String(itemQuips);
      if (iq && Math.random() < 0.45) return iq;
      if (iq) pool.push(iq);
    }
    if (!pool.length) return '';
    var idx = Math.floor(Math.random() * pool.length);
    if (pool.length > 1 && idx === lastRoastByGrade[grade]) idx = (idx + 1) % pool.length;
    lastRoastByGrade[grade] = idx;
    return pool[idx];
  }

  function onVictory(e) {
    if (G.victory) return;
    G.victory = true;
    clearToasts();
    dismissMechCue();
    G.victoryT = 0;
    G.victoryShown = false;
    G.inputDown = false;
    activePointerId = null;
    G.burnStreak = 0;
    G.victorySnap = deepClone(G.world.getSnapshot());
    var hr = $('holdRing');
    if (hr) hr.className = 'hold-ring hidden';
    sfx('opera_win', 1);
    haptic('heavy');
    var lv = G.level;
    var hs = e.heatState || G.heatState || 'golden';
    var oneShot = !!(e.isOneShot || (G.levelAttempts === 1 && G.attemptFlips <= 1));
    var s2 = G.attemptFlips <= (lv.parFlips || 1);
    var s3 = trickMet(lv.trickRule, e);
    var stars = 1 + (s2 ? 1 : 0) + (s3 ? 1 : 0);
    var grade = gradeFor(stars, oneShot);
    var info = {
      levelId: lv.id, stars: stars, s1: true, s2: s2, s3: s3, grade: grade, heatState: hs, oneShot: oneShot,
      flips: G.attemptFlips, attempts: G.levelAttempts, roast: pickVictoryRoast(grade, currentItem()), airJuggles: e.airJuggles || 0,
      lastGapMm: G.lastNearMissMm,
      newItems: [], newPans: [], newSecrets: [], newAchievements: [], newChapters: [], chapterClear: null, isNewBest: false
    };
    G.victoryInfo = info;
    uiState.plaqueSub = attemptText(G.levelAttempts) + ' \u00B7 ' + (U.heatShort[hs] || '') + ' \u00B7 ' + (U.grades[grade] || grade);

    if (G.mode !== 'lab') {
      if (hs === 'crispy') save.stats.crispy_clears++;
      else if (hs === 'tender') save.stats.tender_clears++;
      else if (hs === 'golden') save.stats.golden_clears++;
      if (oneShot) {
        save.stats.one_shot_total++;
        save.oneShotLevels = save.oneShotLevels || {};
        save.oneShotLevels[lv.id] = 1;
      }
      save.stats.max_attempts_single = Math.max(save.stats.max_attempts_single || 0, G.levelAttempts);
    }

    if (G.mode === 'lab') {
      checkLabBountyClear(lv, hs);
    } else if (G.mode === 'campaign') {
      var prevStars = totalStars();
      var prevChUnlocked = [];
      for (var ci = 0; ci < CHAPTERS.length; ci++) prevChUnlocked.push(chapterUnlocked(ci));
      var rec = save.levels[lv.id] || { stars: 0, cleared: false, bestFlips: 0 };
      var firstClear = !rec.cleared;
      if (stars > (rec.stars || 0)) { rec.stars = stars; info.isNewBest = !firstClear; }
      rec.cleared = true;
      if (!rec.bestFlips || G.attemptFlips < rec.bestFlips) rec.bestFlips = G.attemptFlips;
      save.levels[lv.id] = rec;
      var nowStars = totalStars();
      var i;
      for (i = 0; i < D.ITEMS.length; i++) {
        var it = D.ITEMS[i];
        if (it.unlockType === 'stars' && it.unlockValue > prevStars && it.unlockValue <= nowStars) info.newItems.push(it);
      }
      for (i = 0; i < D.PANS.length; i++) {
        var pn = D.PANS[i];
        if (pn.unlockType === 'stars' && pn.unlockValue > prevStars && pn.unlockValue <= nowStars) info.newPans.push(pn);
      }
      if (firstClear && lv.orderInChapter === 12) {
        info.chapterClear = (D.CHAPTER_STORIES || [])[lv.chapterIndex] || null;
      }
      for (ci = 0; ci < CHAPTERS.length; ci++) {
        if (!prevChUnlocked[ci] && chapterUnlocked(ci)) info.newChapters.push(CHAPTERS[ci]);
      }
      if (lv.id === 1 && ((G.stage1DuckBonks || 0) >= 5 || save.stats.duck_bonks >= 5)) {
        unlockSecretByTrigger('bonk_duck_5', info.newSecrets);
      }
      if ((lv.id === 4 || lv.artType === 'reverse_ladle') && oneShot) {
        unlockSecretByTrigger('clear_4_oneshot', info.newSecrets);
      }
      if ((lv.id === 14 || lv.id === 68 || lv.artType === 'bald_boss') && currentItem() === 'mochi') {
        unlockSecretByTrigger('mochi_on_boss', info.newSecrets);
      }
      if (lv.id === 60 && hs === 'golden' && currentItem() === 'sausage') {
        unlockSecretByTrigger('clear_60_golden_sausage', info.newSecrets);
      }
      submitScore(BOARD_STARS, nowStars, nowStars + '\u2605');
      syncPass(nowStars);
    } else if (G.mode === 'daily') {
      G.daily.ms = Math.round(G.runClock * 1000);
      G.daily.idx++;
      saveDailyProgress();
    } else if (G.mode === 'endless') {
      var gain = (G.endless.mods && G.endless.mods.bonusMult) ? G.endless.mods.bonusMult : 1;
      G.endless.streak += gain;
      if (G.endless.streak > (save.stats.endless_best || 0)) {
        save.stats.endless_best = G.endless.streak;
        info.isNewBest = true;
        submitScore(BOARD_ENDLESS, G.endless.streak, String(G.endless.streak));
      }
    } else if (G.mode === 'duel' && G.duel) {
      endDuelTurn(true);
    } else if (G.mode === 'champion' && G.champ) {
      G.champ.idx++;
    } else if (G.mode === 'online' && G.online) {
      G.online.idx++;
      onlineSendProgress();
    }
    checkAchievements(info.newAchievements);
    persist(true);
    refreshHud();
    refreshWing();
  }

  function submitScore(board, score, note) {
    if (!B || !B.submitScore) return;
    try {
      var p = B.submitScore(board, score, note);
      if (p && p.then) p.then(function () {}, function () {});
    } catch (e) {}
  }

  function syncPass(score) {
    try {
      if (B && B.syncSharedPass) {
        var p = B.syncSharedPass(SLUG, score);
        if (p && p.then) p.then(function () {}, function () {});
      }
    } catch (e) {}
  }

  /* ======================= Victory sheet ======================= */

  function hideVictory() {
    clearManagedTimer('starChime');
    var vs = $('victorySheet');
    if (vs) { vs.className = 'victory-sheet hidden'; clearNode(vs); }
    G.primaryAction = null;
  }

  function makeUnlockBadge(iconName, label, onTap) {
    var b = btn('vs-badge', '', onTap);
    b.appendChild(svgIcon(iconName, 14));
    b.appendChild(el('span', '', label));
    return b;
  }

  function showVictorySheet() {
    var info = G.victoryInfo;
    var vs = $('victorySheet');
    if (!info || !vs) return;
    G.victoryShown = true;
    clearNode(vs);
    var lv = G.level;
    var head = el('div', 'vs-head');
    var title = (G.mode === 'lab') ? U.victory.labTitle : str('victory.title', 'ZERO-GAP!');
    head.appendChild(el('div', 'vs-title', title));
    if (G.mode === 'campaign' || G.mode === 'daily' || G.mode === 'endless' || G.mode === 'champion') {
      var starRow = el('div', 'vs-stars');
      var labels = [str('victory.star1', U.goalsStar1), str('victory.star2', fmt(U.goalsStar2, { par: lv.parFlips })), str('victory.star3', trickLabel(lv))];
      var flags = [info.s1, info.s2, info.s3];
      for (var i = 0; i < 3; i++) {
        var st = el('div', 'vs-star ' + (flags[i] ? 'on' : 'off'));
        st.style.animationDelay = (0.08 + i * 0.14) + 's';
        var sb = el('b', '');
        sb.appendChild(svgIcon(flags[i] ? 'star' : 'star_off', 26));
        st.appendChild(sb);
        st.appendChild(el('span', '', labels[i]));
        starRow.appendChild(st);
      }
      head.appendChild(starRow);
      if (info.stars >= 1) setManagedTimer('starChime', function () { sfx('star_chime', 0.8); }, 260);
    }
    vs.appendChild(head);
    var stats = el('div', 'vs-stats', fmt(U.victory.statsFmt, { attempt: attemptText(info.attempts), flips: info.flips, par: lv.parFlips, heat: U.heatShort[info.heatState] || '' }));
    vs.appendChild(stats);
    if (G.mode !== 'duel') {
      var gradeLine = el('div', 'vs-grade');
      gradeLine.appendChild(el('b', 'grade-badge grade-' + info.grade, U.grades[info.grade] || info.grade));
      gradeLine.appendChild(el('span', 'vs-roast', info.roast || ''));
      vs.appendChild(gradeLine);
    }
    if (info.isNewBest) vs.appendChild(el('div', 'vs-note gold', U.victory.newBest));

    var unlocks = el('div', 'vs-unlocks');
    var ui;
    for (ui = 0; ui < (info.newItems || []).length; ui++) {
      unlocks.appendChild(makeUnlockBadge('item_' + info.newItems[ui].id, fmt(U.toasts.newItemFmt, { name: info.newItems[ui].shortName || info.newItems[ui].name }), function () { openPantry('items'); }));
    }
    for (ui = 0; ui < (info.newPans || []).length; ui++) {
      unlocks.appendChild(makeUnlockBadge('pan_' + info.newPans[ui].id, fmt(U.toasts.newPanFmt, { name: info.newPans[ui].shortName || info.newPans[ui].name }), function () { openPantry('pans'); }));
    }
    for (ui = 0; ui < (info.newChapters || []).length; ui++) {
      (function (ch) {
        unlocks.appendChild(makeUnlockBadge('campaign', U.victory.unlockedChap + ': ' + ch.name, function () { openMap(); }));
      })(info.newChapters[ui]);
    }
    for (ui = 0; ui < (info.newSecrets || []).length; ui++) {
      (function (sec) {
        unlocks.appendChild(makeUnlockBadge('diary', U.victory.unlockedSecret + ': ' + sec.title, function () { openDiary('secrets'); }));
      })(info.newSecrets[ui]);
    }
    for (ui = 0; ui < (info.newAchievements || []).length; ui++) {
      (function (ach) {
        unlocks.appendChild(makeUnlockBadge('trophy', U.victory.unlockedAch + ': ' + ach.name, function () { openAchievements(); }));
      })(info.newAchievements[ui]);
    }
    if (unlocks.firstChild) vs.appendChild(unlocks);

    if (info.chapterClear && info.chapterClear.clearLines) {
      var cc = el('div', 'vs-chapter');
      cc.appendChild(el('b', '', U.victory.chapterClear + ' ' + (info.chapterClear.actLabel || '')));
      cc.appendChild(el('p', '', info.chapterClear.clearLines.join(' ')));
      vs.appendChild(cc);
    }
    if (G.mode === 'campaign' && lv.id === 1 && !info.chapterClear) {
      var ch1 = (D.CHAPTER_STORIES || [])[0];
      var pLines = (ch1 && ch1.introLines && ch1.introLines.length >= 2) ? ch1.introLines.slice(0, 2) : U.victory.prologueLines;
      var pro = el('div', 'vs-prologue');
      pro.appendChild(el('b', '', (ch1 && ch1.actLabel) || U.victory.prologueTitle));
      pro.appendChild(el('div', '', pLines[0]));
      if (pLines[1]) pro.appendChild(el('div', '', pLines[1]));
      vs.appendChild(pro);
    }
    if (G.mode === 'duel' && G.duel) {
      vs.appendChild(el('div', 'vs-note', fmt(U.victory.duelOkFmt, { p: duelName(G.duel.turn), f: info.flips })));
    }
    var row = el('div', 'vs-actions');
    var primary = null;
    var shareBtn = iconBtn('btn ghost', 'frame', U.victory.share, function () { openPoster(); }, 16);
    if (G.mode === 'campaign') {
      row.appendChild(iconBtn('btn ghost', 'reset', U.victory.replay, function () { startLevel(lv.id, { skipStory: true }); }, 16));
      row.appendChild(shareBtn);
      var nextId = nextCampaignLevel(lv.id);
      primary = function () {
        if (nextId) startLevel(nextId);
        else openMap();
      };
      row.appendChild(btn('btn primary', nextId ? U.victory.next : U.hub.map, primary));
    } else if (G.mode === 'daily') {
      row.appendChild(shareBtn);
      if (G.daily.idx < G.daily.ids.length) {
        primary = function () { startDailyStage(); };
        row.appendChild(btn('btn primary', fmt(U.victory.dailyNextFmt, { i: G.daily.idx + 1, n: G.daily.ids.length }), primary));
      } else {
        primary = function () { finishDaily(); };
        row.appendChild(btn('btn primary', U.victory.dailySummary, primary));
      }
    } else if (G.mode === 'endless') {
      row.appendChild(shareBtn);
      primary = function () { nextEndless(); };
      row.appendChild(btn('btn primary', U.victory.endlessNext, primary));
    } else if (G.mode === 'lab') {
      row.appendChild(iconBtn('btn ghost', 'reset', U.victory.replay, function () { startLevel(G.lab.levelId); }, 16));
      row.appendChild(shareBtn);
      primary = function () { openLab(); };
      row.appendChild(btn('btn primary', U.victory.labBack, primary));
    } else if (G.mode === 'duel') {
      primary = function () { duelAdvance(); };
      row.appendChild(btn('btn primary', U.victory.cont, primary));
    } else if (G.mode === 'champion') {
      row.appendChild(shareBtn);
      if (G.champ && G.champ.idx < G.champ.ids.length) {
        primary = function () { startChampStage(); };
        row.appendChild(btn('btn primary', U.victory.champNext, primary));
      } else {
        primary = function () { finishChampion(); };
        row.appendChild(btn('btn primary', U.victory.champResult, primary));
      }
    }
    vs.appendChild(row);
    G.primaryAction = primary;
    vs.className = 'victory-sheet show';
  }

  function nextCampaignLevel(id) {
    var n = id + 1;
    if (n > 72) return 0;
    return levelUnlocked(n) ? n : 0;
  }

  function trickLabel(lv) {
    var r = lv.trickRule || {};
    var tmpl = U.trick[r.kind] || '';
    var itemName = '';
    if (r.kind === 'item_use') itemName = (itemDef(r.value).shortName || r.value);
    return fmt(tmpl, { n: r.value, item: itemName });
  }

  /* ======================= Poster ======================= */

  function posterMeta() {
    var info = G.victoryInfo || {};
    var lv = G.level;
    var gradeTxt = U.grades[info.grade] || info.grade || 'S';
    var gapVal = (typeof info.lastGapMm === 'number' && isFinite(info.lastGapMm)) ? info.lastGapMm : (typeof G.lastNearMissMm === 'number' ? G.lastNearMissMm : null);
    var meta = {
      aspect: isDesktop ? '16:9' : '3:4',
      lang: LANG,
      levelDef: lv,
      gameTitle: str('appTitle', document.title),
      museumTitle: lv.museumTitle,
      stageCode: lv.code,
      gapMm: gapVal,
      titleBadge: equippedTitleLabel(),
      frameId: activeFrameId(),
      challengeFooter: U.poster.challengeFooter,
      attemptText: attemptText(info.attempts || 1),
      heatGrade: heatLabel(info.heatState || 'golden') + ' \u00B7 ' + gradeTxt,
      roastLine: info.roast || '',
      stars: info.stars || 1
    };
    if (G.mode === 'daily') {
      var mut = G.daily.mutator || currentDailyMutator();
      meta.dailySummary = {
        dateStr: (save.daily && save.daily.date) || todayUtc8(),
        totalFlips: G.daily.flips || (save.daily && save.daily.flips) || info.flips || 0,
        elapsedSec: Math.round(G.runClock || ((save.daily && save.daily.ms) || 0) / 1000),
        mutatorName: mut ? mut.name : '',
        streakDays: (save.dailyStreak && save.dailyStreak.count) || 0
      };
    }
    return meta;
  }

  function openPoster(forceAspect) {
    if (forceAspect !== '3:4' && forceAspect !== '16:9') forceAspect = null;
    if (!G.victorySnap || !G.victoryInfo) { toast(U.hub.noShare); return; }
    var meta = posterMeta();
    if (forceAspect) meta.aspect = forceAspect;
    var url = '';
    try { url = R.renderPoster(G.victorySnap, meta) || ''; } catch (e) { url = ''; }
    G.lastPoster = url;
    var body = el('div', 'poster-wrap');
    if (url) {
      var img = el('img', 'poster-img ' + (meta.aspect === '16:9' ? 'wide' : 'tall'));
      img.src = url;
      img.alt = U.poster.title;
      body.appendChild(img);
    }
    var aspRow = el('div', 'seg-row');
    aspRow.appendChild(btn('seg ' + (meta.aspect === '3:4' ? 'on' : ''), U.poster.portrait, function () { openPoster('3:4'); }));
    aspRow.appendChild(btn('seg ' + (meta.aspect === '16:9' ? 'on' : ''), U.poster.landscape, function () { openPoster('16:9'); }));
    aspRow.appendChild(btn('seg', U.poster.framesBtn, function () { openPantry('frames'); }));
    body.appendChild(aspRow);
    var status = el('div', 'poster-status', U.poster.longPress);
    body.appendChild(status);
    var actions = el('div', 'modal-actions');
    var isXhs = !!(B && B.isXhsContainer && B.isXhsContainer());
    var isBili = !!(W.toy && typeof W.toy.sharePicture === 'function');
    function runShare(promiseFn) {
      status.textContent = U.poster.sending;
      var p;
      try { p = promiseFn(); } catch (e) { p = null; }
      if (p && p.then) {
        p.then(function (res) {
          status.textContent = (res && res.ok) ? U.poster.ok : U.poster.fail;
        }, function () { status.textContent = U.poster.fail; });
      } else {
        status.textContent = U.poster.fail;
      }
    }
    if (isXhs && B) {
      actions.appendChild(btn('btn primary', U.poster.xhsComment, function () {
        runShare(function () { return B.postCommentWithImage(url, { level: G.level.code, stars: G.victoryInfo.stars }); });
      }));
      actions.appendChild(btn('btn ghost', U.poster.xhsNote, function () {
        var info = G.victoryInfo;
        var bodyTxt = fmt(U.poster.noteBodyFmt, { code: G.level.code, art: String(G.level.museumTitle || '').replace(/[\u300a\u300b"]/g, ''), attempt: attemptText(info.attempts), stars: info.stars, roast: info.roast });
        runShare(function () { return B.postChallengeNote(U.poster.noteTitle, bodyTxt, url); });
      }));
      if (typeof B.shareImagePoster === 'function') {
        actions.appendChild(btn('btn ghost', U.poster.xhsFriend, function () {
          runShare(function () { return B.shareImagePoster(url); });
        }));
      }
      actions.appendChild(btn('btn ghost', U.poster.xhsSave, function () {
        runShare(function () { return B.savePosterToAlbum(url); });
      }));
    } else if (isBili && B && B.shareImagePoster) {
      actions.appendChild(btn('btn primary', U.poster.biliShare, function () {
        runShare(function () { return B.shareImagePoster(url); });
      }));
    } else {
      var shareCaption = fmt(U.poster.noteBodyFmt, { code: G.level.code, art: String(G.level.museumTitle || '').replace(/[\u300a\u300b"]/g, ''), attempt: attemptText(G.victoryInfo.attempts), stars: G.victoryInfo.stars, roast: G.victoryInfo.roast });
      if (W.navigator && typeof W.navigator.share === 'function') {
        actions.appendChild(btn('btn primary', U.poster.sysShare, function () {
          runShare(function () {
            return W.navigator.share({
              title: document.title,
              text: shareCaption,
              url: (W.location && W.location.href) ? String(W.location.href) : ''
            }).then(function () { return { ok: true }; }, function () { return { ok: false }; });
          });
        }));
      }
      var capBox = el('div', 'poster-status', shareCaption);
      capBox.style.webkitUserSelect = 'text';
      capBox.style.userSelect = 'text';
      body.appendChild(capBox);
    }
    body.appendChild(actions);
    openModal(U.poster.title, body, 'poster');
  }

  /* ======================= Achievements & secrets ======================= */

  function achValue(a) {
    if (a.id === 'ach_one_shot_15' || a.id === 'ach_one_shot_40') {
      return objCount(save.oneShotLevels || {});
    }
    switch (a.conditionType) {
      case 'levels_cleared': return clearedCount(1, 72);
      case 'chapter_cleared': return chapterAllCleared(a.targetVal - 1) ? a.targetVal : 0;
      case 'hell_cleared': return clearedCount(61, 72);
      case 'level_clear_id': return isCleared(a.targetVal) ? a.targetVal : 0;
      case 'items_unlocked': return countUnlocked(D.ITEMS);
      case 'pans_unlocked': return countUnlocked(D.PANS);
      case 'total_stars': return totalStars();
      case 'secrets_found': return objCount(save.secrets);
      default: return save.stats[a.conditionType] || 0;
    }
  }

  function objCount(o) {
    var c = 0;
    for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k) && o[k]) c++;
    return c;
  }

  function checkAchievements(outArr) {
    var list = D.ACHIEVEMENTS || [];
    var got = false;
    for (var i = 0; i < list.length; i++) {
      var a = list[i];
      if (save.ach[a.id]) continue;
      if (achValue(a) >= a.targetVal) {
        save.ach[a.id] = Date.now();
        got = true;
        if (outArr) outArr.push(a);
        if (!G.victory) toast(fmt(str('misc.toastAchUnlocked', '{name}'), { name: a.name }), 'gold', 2300);
      }
    }
    if (got) {
      sfx('star_chime', 0.7);
      persist(true);
    }
  }

  function unlockSecretByTrigger(trigger, outArr) {
    var list = D.ICEBERG_SECRETS || [];
    for (var i = 0; i < list.length; i++) {
      var s = list[i];
      if (s.triggerType === trigger && !save.secrets[s.id]) {
        save.secrets[s.id] = Date.now();
        if (outArr) outArr.push(s);
        if (!G.victory) toast(fmt(str('misc.toastSecretFound', '{title}'), { title: s.title }), 'gold', 2600);
        persist(true);
        checkAchievements(G.victoryInfo ? G.victoryInfo.newAchievements : null);
      }
    }
  }

  /* ======================= Chapter stories ======================= */

  function maybeChapterIntro(lv) {
    if (lv.orderInChapter !== 1 || lv.chapterIndex === 0) return;
    var story = (D.CHAPTER_STORIES || [])[lv.chapterIndex];
    if (!story || save.seenStory[story.chapterId]) return;
    save.seenStory[story.chapterId] = 1;
    persist(false);
    showStory(story);
  }

  function showStory(story) {
    var body = el('div', 'story');
    body.appendChild(el('div', 'story-act', story.actLabel || ''));
    for (var i = 0; i < (story.introLines || []).length; i++) body.appendChild(el('p', 'story-line', story.introLines[i]));
    var actions = el('div', 'modal-actions');
    actions.appendChild(btn('btn primary', str('misc.confirm', U.misc.yes), function () { closeModal(); }));
    body.appendChild(actions);
    openModal(story.title, body, 'story');
  }

  /* ======================= Modal system ======================= */

  var modalOpen = false;
  var modalOnClose = null;

  function openModal(title, bodyNode, kind, onClose) {
    clearToasts();
    cancelPress();
    var m = $('modal');
    $('modalTitle').textContent = title || '';
    var body = $('modalBody');
    var foot = $('modalFoot');
    clearNode(body);
    if (foot) clearNode(foot);
    // Pin primary action bar into sticky footer so CTA stays visible on 375x667 & short landscape
    var sticky = null;
    if (foot && bodyNode && bodyNode.lastChild) {
      var lc = bodyNode.lastChild;
      if (lc.className && String(lc.className).indexOf('modal-actions') >= 0) {
        sticky = lc;
      } else if (lc.className && String(lc.className).indexOf('duel-pane') >= 0 && lc.lastChild && lc.lastChild.className && String(lc.lastChild.className).indexOf('modal-actions') >= 0) {
        sticky = lc.lastChild;
      }
      if (sticky && sticky.parentNode) sticky.parentNode.removeChild(sticky);
    }
    body.appendChild(bodyNode);
    if (foot) {
      if (sticky) {
        foot.appendChild(sticky);
        foot.className = 'modal-foot';
      } else {
        foot.className = 'modal-foot hidden';
      }
    }
    body.scrollTop = 0;
    m.className = 'modal show modal-' + (kind || 'default');
    document.body.classList.add('modal-open');
    modalOpen = true;
    modalOnClose = onClose || null;
    G.paused = true;
  }

  function closeModal() {
    var m = $('modal');
    if (!modalOpen) return;
    m.className = 'modal hidden';
    document.body.classList.remove('modal-open');
    clearNode($('modalBody'));
    var foot = $('modalFoot');
    if (foot) { clearNode(foot); foot.className = 'modal-foot hidden'; }
    modalOpen = false;
    G.paused = false;
    G.lastT = 0;
    var cb = modalOnClose;
    modalOnClose = null;
    if (cb) cb();
  }

  function tabs(defs, activeId, onPick) {
    var row = el('div', 'tab-row');
    for (var i = 0; i < defs.length; i++) {
      (function (d) {
        row.appendChild(btn('tab ' + (d.id === activeId ? 'on' : '') + (d.locked ? ' locked' : ''), d.label, function () { onPick(d.id); }));
      })(defs[i]);
    }
    return row;
  }

  /* ======================= Hub ======================= */

  function openHub() {
    var body = el('div', 'hub-grid');
    var items = [
      ['campaign', U.hub.map, function () { openMap(); }],
      ['pantry', U.hub.pantry, function () { openPantry('items'); }],
      ['trophy', U.hub.trophies, function () { openAchievements(); }],
      ['diary', U.hub.diary, function () { openDiary('story'); }],
      ['frame', U.hub.share, function () { closeModal(); openPoster(); }],
      ['hint', U.hub.tips, function () { closeModal(); showTips(); }],
      ['settings', U.hub.settings, function () { openSettings(); }, true]
    ];
    for (var i = 0; i < items.length; i++) {
      (function (it) {
        var b = btn('hub-btn' + (it[3] ? ' hub-wide' : ''), '', it[2]);
        var ic = el('b', '');
        ic.appendChild(svgIcon(it[0], it[3] ? 22 : 26));
        b.appendChild(ic);
        b.appendChild(el('span', '', it[1]));
        body.appendChild(b);
      })(items[i]);
    }
    var foot = el('div', 'hub-foot', fmt(U.map.totalFmt, { n: totalStars() }) + ' \u00B7 v' + VERSION);
    body.appendChild(foot);
    openModal(U.hub.title, body, 'hub');
  }

  function showTips() {
    var wrap = el('div', 'tips-wrap');
    var grid = el('div', 'tips-grid');
    function makeTipSvg(raw) {
      var holder = document.createElement('div');
      holder.className = 'tip-svg';
      holder.innerHTML = '<svg viewBox="0 0 88 56" width="84" height="54" fill="none" stroke-linecap="round" stroke-linejoin="round">' + raw + '</svg>';
      return holder;
    }
    var c1 = el('div', 'tip-card');
    c1.appendChild(makeTipSvg('<path d="M6 38h16" stroke="#D4C3B0" stroke-width="4"/><path d="M21 31h32l-4 11a4 4 0 0 1-3.8 3H28.8a4 4 0 0 1-3.8-3L21 31z" fill="#544B46" stroke="#2C1810" stroke-width="2.2"/><path d="M30 28c6-18 22-22 44-16" stroke="#FFCC5C" stroke-width="3" stroke-dasharray="4 4"/><path d="M69 7l7 5-8 3" stroke="#FFCC5C" stroke-width="2.8"/><ellipse cx="36" cy="27" rx="8" ry="4" transform="rotate(-18 36 27)" fill="#E65A38" stroke="#2C1810" stroke-width="2"/>'));
    var t1 = el('div', 'tip-text');
    t1.appendChild(el('div', 'tip-num', '1'));
    t1.appendChild(el('div', 'tip-title', U.tips.c1Title));
    t1.appendChild(el('div', 'tip-desc', U.tips.c1Desc));
    c1.appendChild(t1);
    grid.appendChild(c1);

    var c2 = el('div', 'tip-card');
    c2.appendChild(makeTipSvg('<path d="M38 30h34l-3 10a4 4 0 0 1-3.8 3H44.8a4 4 0 0 1-3.8-3L38 30z" fill="#544B46" stroke="#2C1810" stroke-width="2.2"/><path d="M24 30h14" stroke="#D4C3B0" stroke-width="3.6"/><ellipse cx="20" cy="43" rx="11" ry="5" fill="#D48E48" stroke="#2C1810" stroke-width="2.2"/><path d="M48 25c-10-4-19 2-26 12" stroke="#75D6FF" stroke-width="3" stroke-dasharray="4 3"/><path d="M21 31l1 7 7-2" stroke="#75D6FF" stroke-width="2.6"/><ellipse cx="52" cy="25" rx="7" ry="3.8" fill="#E65A38" stroke="#2C1810" stroke-width="2"/>'));
    var t2 = el('div', 'tip-text');
    t2.appendChild(el('div', 'tip-num', '2'));
    t2.appendChild(el('div', 'tip-title', U.tips.c2Title));
    t2.appendChild(el('div', 'tip-desc', U.tips.c2Desc));
    c2.appendChild(t2);
    grid.appendChild(c2);

    var c3 = el('div', 'tip-card');
    var leg = el('div', 'heat-legend');
    var hItems = [['heat_tender', U.tips.hTender], ['heat_golden', U.tips.hGolden], ['heat_crispy', U.tips.hCrispy], ['heat_burnt', U.tips.hBurnt]];
    for (var hi = 0; hi < hItems.length; hi++) {
      var hl = el('div', 'heat-leg-item');
      hl.appendChild(svgIcon(hItems[hi][0], 18));
      hl.appendChild(el('span', '', hItems[hi][1]));
      leg.appendChild(hl);
    }
    var t3 = el('div', 'tip-text');
    t3.appendChild(el('div', 'tip-num', '3'));
    t3.appendChild(el('div', 'tip-title', U.tips.c3Title));
    t3.appendChild(el('div', 'tip-desc', U.tips.c3Desc));
    c3.appendChild(t3);
    c3.appendChild(leg);
    grid.appendChild(c3);

    wrap.appendChild(grid);
    var actions = el('div', 'modal-actions');
    actions.appendChild(btn('btn primary', U.tips.gotIt, function () { closeModal(); }));
    wrap.appendChild(actions);
    openModal(U.tips.title, wrap, 'tips');
  }

  /* ======================= Level map ======================= */

  var mapChapter = -1;

  function openMap(chIdx) {
    if (typeof chIdx !== 'number' || !CHAPTERS[chIdx]) {
      chIdx = (mapChapter >= 0 && CHAPTERS[mapChapter]) ? mapChapter : (G.level ? G.level.chapterIndex : 0);
    }
    mapChapter = chIdx;
    var body = el('div', 'map');
    var defs = [];
    for (var i = 0; i < CHAPTERS.length; i++) {
      defs.push({ id: i, label: CHAPTERS[i].code, locked: !chapterUnlocked(i) });
    }
    body.appendChild(tabs(defs, chIdx, function (id) { openMap(id); }));
    var ch = CHAPTERS[chIdx];
    var unlocked = chapterUnlocked(chIdx);
    var head = el('div', 'map-head');
    head.appendChild(el('div', 'map-name', ch.name));
    head.appendChild(el('div', 'map-sub', ch.subtitle || ''));
    var ms = el('div', 'map-stars inline-ico');
    ms.appendChild(el('span', '', fmt(U.map.starsFmt, { n: chapterStars(chIdx) })));
    if (!unlocked) {
      ms.appendChild(el('span', '', ' \u00B7 '));
      ms.appendChild(svgIcon('lock', 14));
      ms.appendChild(el('span', '', fmt(U.map.lockedFmt, { n: ch.unlockStars })));
    }
    head.appendChild(ms);
    body.appendChild(head);
    var grid = el('div', 'level-grid');
    for (var j = 0; j < ch.levelIds.length; j++) {
      (function (id) {
        var lv = getLevel(id);
        var open = levelUnlocked(id);
        var rec = levelRec(id);
        var stars = rec ? rec.stars : 0;
        var cls = 'level-btn' + (open ? '' : ' locked') + (rec && rec.cleared ? ' cleared' : '') + (G.level && G.level.id === id && G.mode === 'campaign' ? ' current' : '');
        var b = btn(cls, '', function () {
          if (!open) { toast(chapterUnlocked(lv.chapterIndex) ? U.map.levelLocked : fmt(U.map.lockedFmt, { n: ch.unlockStars })); return; }
          closeModal();
          setMode('campaign');
          startLevel(id);
        });
        b.appendChild(el('b', 'lv-code', lv.code));
        b.appendChild(el('span', 'lv-name', (LANG === 'en' && lv.shortName) ? lv.shortName : lv.name));
        var stEl = el('i', 'lv-stars');
        if (open) stEl.textContent = '\u2605\u2605\u2605'.slice(0, stars) + '\u2606\u2606\u2606'.slice(0, 3 - stars);
        else stEl.appendChild(svgIcon('lock', 14));
        b.appendChild(stEl);
        if (lv.signature) b.appendChild(el('em', 'lv-sig', '\u2605'));
        grid.appendChild(b);
      })(ch.levelIds[j]);
    }
    body.appendChild(grid);
    body.appendChild(el('div', 'hub-foot', fmt(U.map.totalFmt, { n: totalStars() })));
    openModal(U.map.title, body, 'map');
  }

  /* ======================= Modes ======================= */

  function setMode(mode) {
    if (G.mode === 'online' && mode !== 'online') leaveOnline();
    clearModeTimers();
    G.mode = mode;
    G.runClock = 0;
    document.body.setAttribute('data-mode', mode);
    refreshDock();
  }

  function onDock(mode) {
    if (mode === 'campaign') openMap();
    else if (mode === 'daily') openDaily();
    else if (mode === 'endless') openEndless();
    else if (mode === 'lab') openLab();
    else if (mode === 'duel') openDuel('local');
    else if (mode === 'pantry') openPantry('items');
  }

  /* ---------- Daily ---------- */

  function dailyIds() {
    var ids = D.getDailyLevelIds ? D.getDailyLevelIds(todayUtc8()) : [1, 13, 25, 37, 49];
    return ids && ids.length ? ids : [1, 13, 25, 37, 49];
  }

  function ensureDailyDate() {
    var today = todayUtc8();
    if (save.daily.date !== today) {
      save.daily = { date: today, idx: 0, flips: 0, ms: 0, done: false, bestFlips: 0, bestMs: 0, counted: false };
      persist(false);
    }
  }

  function updateDailyStreakOnClear() {
    var today = todayUtc8();
    save.dailyStreak = save.dailyStreak || { count: 0, lastDate: '', dates: {} };
    var ds = save.dailyStreak;
    ds.dates = ds.dates || {};
    if (ds.lastDate === today) return;
    var y = new Date(Date.now() + 8 * 3600 * 1000 - 24 * 3600 * 1000);
    var ym = y.getUTCMonth() + 1;
    var yd = y.getUTCDate();
    var yesterday = y.getUTCFullYear() + '-' + (ym < 10 ? '0' : '') + ym + '-' + (yd < 10 ? '0' : '') + yd;
    ds.count = (ds.lastDate === yesterday) ? ((ds.count || 0) + 1) : 1;
    ds.lastDate = today;
    ds.dates[today] = 1;
  }

  function openDaily() {
    ensureDailyDate();
    var ids = dailyIds();
    var d = save.daily;
    var mut = currentDailyMutator();
    var body = el('div', 'mode-panel');
    body.appendChild(el('p', 'mode-sub', U.daily.sub));
    body.appendChild(el('div', 'mode-date', fmt(U.daily.dateFmt, { date: d.date }) + ' \u00B7 ' + fmt(U.daily.countdownFmt, { t: formatCountdownToUtc8Midnight() })));
    if (mut) {
      var mb = el('div', 'mutator-banner');
      mb.appendChild(el('div', 'mutator-name', U.daily.mutatorLbl + ': ' + mut.name));
      mb.appendChild(el('div', 'mutator-desc', mut.desc || ''));
      body.appendChild(mb);
    }
    var list = el('div', 'stage-list');
    for (var i = 0; i < ids.length; i++) {
      var lv = getLevel(ids[i]);
      var row = el('div', 'stage-row' + (i < d.idx || d.done ? ' done' : (i === d.idx ? ' next' : '')));
      row.appendChild(el('b', '', fmt(U.daily.stageFmt, { i: i + 1 })));
      row.appendChild(el('span', '', lv.code + ' \u00B7 ' + (LANG === 'en' && lv.shortName ? lv.shortName : lv.name)));
      row.appendChild(el('i', '', (i < d.idx || d.done) ? '\u2714' : ''));
      list.appendChild(row);
    }
    body.appendChild(list);
    var stats = el('div', 'kv-row');
    stats.appendChild(kv(U.daily.flipsLbl, String(d.flips)));
    stats.appendChild(kv(U.daily.timeLbl, Math.round((d.ms || 0) / 1000) + U.misc.sec));
    stats.appendChild(kv(U.daily.bestLbl, d.bestFlips ? fmt(U.daily.scoreFmt, { flips: d.bestFlips, sec: Math.round(d.bestMs / 1000) }) : '-'));
    body.appendChild(stats);
    var streakCount = (save.dailyStreak && save.dailyStreak.count) || 0;
    var stamps = D.STREAK_STAMPS || [{ days: 3, name: '3' }, { days: 7, name: '7' }, { days: 14, name: '14' }, { days: 30, name: '30' }];
    body.appendChild(el('div', 'sec-title', U.daily.stampsTitle + ' \u00B7 ' + fmt(U.daily.streakFmt, { n: streakCount })));
    var sr = el('div', 'streak-row');
    for (var si = 0; si < stamps.length; si++) {
      var st = stamps[si];
      var got = streakCount >= st.days;
      var sc = el('div', 'streak-stamp' + (got ? ' got' : ''));
      sc.textContent = st.days + U.daily.dayUnit + (got ? ' \u2714' : '');
      sr.appendChild(sc);
    }
    body.appendChild(sr);
    var actions = el('div', 'modal-actions');
    if (d.done) {
      actions.appendChild(el('div', 'pill-tag gold', U.daily.doneTag));
      actions.appendChild(btn('btn primary', U.daily.replay, function () { beginDaily(true); }));
    } else {
      actions.appendChild(btn('btn primary', d.idx > 0 ? fmt(U.daily.contFmt, { i: d.idx + 1, n: ids.length }) : U.daily.start, function () { beginDaily(false); }));
    }
    body.appendChild(actions);
    openModal(U.daily.title, body, 'daily');
  }

  function kv(k, v) {
    var n = el('div', 'kv');
    n.appendChild(el('span', '', k));
    n.appendChild(el('b', '', v));
    return n;
  }

  function beginDaily(fresh) {
    ensureDailyDate();
    closeModal();
    setMode('daily');
    G.daily.ids = dailyIds();
    G.daily.mutator = currentDailyMutator();
    if (fresh || save.daily.done) {
      G.daily.idx = 0;
      G.daily.flips = 0;
      G.runClock = 0;
    } else {
      G.daily.idx = save.daily.idx || 0;
      G.daily.flips = save.daily.flips || 0;
      G.runClock = (save.daily.ms || 0) / 1000;
    }
    G.daily.fresh = !!fresh;
    startDailyStage();
  }

  function startDailyStage() {
    if (G.daily.idx >= G.daily.ids.length) { finishDaily(); return; }
    startLevel(G.daily.ids[G.daily.idx]);
  }

  function saveDailyProgress() {
    var d = save.daily;
    if (!d.done && !G.daily.fresh) {
      d.idx = G.daily.idx;
      d.flips = G.daily.flips;
      d.ms = Math.round(G.runClock * 1000);
    }
    persist(true);
  }

  function finishDaily() {
    var d = save.daily;
    var flips = G.daily.flips;
    var ms = Math.round(G.runClock * 1000);
    var better = !d.bestFlips || flips < d.bestFlips || (flips === d.bestFlips && ms < d.bestMs);
    if (better) { d.bestFlips = flips; d.bestMs = ms; }
    d.done = true;
    d.idx = G.daily.ids.length;
    if (!G.daily.fresh) { d.flips = flips; d.ms = ms; }
    if (!d.counted) { d.counted = true; save.stats.daily_cleared++; }
    updateDailyStreakOnClear();
    var score = Math.max(1, 100000 - flips * 1000 - Math.min(999, Math.round(ms / 1000)));
    submitScore(BOARD_DAILY, score, fmt(U.daily.scoreFmt, { flips: flips, sec: Math.round(ms / 1000) }));
    syncPass(totalStars());
    persist(true);
    checkAchievements();
    var body = el('div', 'mode-panel result');
    body.appendChild(el('div', 'result-big', fmt(U.daily.scoreFmt, { flips: flips, sec: Math.round(ms / 1000) })));
    body.appendChild(el('div', 'mode-date', fmt(U.daily.dateFmt, { date: d.date }) + ' \u00B7 ' + fmt(U.daily.streakFmt, { n: (save.dailyStreak && save.dailyStreak.count) || 1 })));
    if (better) body.appendChild(el('div', 'pill-tag gold', U.victory.newBest));
    body.appendChild(el('p', 'mode-sub', U.daily.submitted));
    var actions = el('div', 'modal-actions');
    actions.appendChild(iconBtn('btn ghost', 'frame', U.victory.share, function () {
      modalOnClose = null;
      closeModal();
      openPoster();
    }, 16));
    actions.appendChild(btn('btn primary', U.daily.replay, function () { beginDaily(true); }));
    body.appendChild(actions);
    openModal(U.daily.summaryTitle, body, 'daily', function () {
      if (G.mode === 'daily' && G.victory) backToCampaign();
    });
  }

  function backToCampaign() {
    setMode('campaign');
    startLevel(save.lastLevel || 1, { skipStory: true });
  }

  /* ---------- Endless ---------- */

  function openEndless() {
    var body = el('div', 'mode-panel');
    body.appendChild(el('p', 'mode-sub', U.endless.sub));
    var hb = el('div', 'hearts-big');
    for (var hi = 0; hi < 3; hi++) hb.appendChild(svgIcon('heart', 30));
    body.appendChild(hb);
    body.appendChild(el('div', 'mode-date', fmt(U.endless.bestFmt, { n: save.stats.endless_best || 0 })));
    var actions = el('div', 'modal-actions');
    actions.appendChild(btn('btn primary', U.endless.start, function () { beginEndless(); }));
    body.appendChild(actions);
    openModal(U.endless.title, body, 'endless');
  }

  function endlessPool() {
    var max = Math.max(12, maxUnlockedLevel());
    var pool = [];
    for (var id = 1; id <= Math.min(72, max); id++) pool.push(id);
    return pool;
  }

  function endlessLevelFor(streak) {
    var pool = endlessPool();
    var rng = P.createRng(G.endless.seed + streak * 7919);
    var span = Math.min(pool.length, 10 + streak * 4);
    return pool[Math.floor(rng() * span)];
  }

  function beginEndless() {
    closeModal();
    setMode('endless');
    G.endless.hearts = 3;
    G.endless.streak = 0;
    G.endless.wind = 0;
    G.endless.perks = [];
    G.endless.perkStageMark = 0;
    G.endless.mods = { frictionAdd: 0, goldenExpand: 1, windScale: 1, bonusMult: 1, forceRandomItem: false };
    G.endless.shield = 0;
    G.endless.seed = (Date.now() & 0xffff) + 1;
    startLevel(endlessLevelFor(0));
  }

  function applyEndlessPerk(perk) {
    if (!perk) return;
    var m = perk.mod || {};
    var cur = G.endless.mods;
    if (typeof m.frictionAdd === 'number') cur.frictionAdd += m.frictionAdd;
    if (typeof m.goldenExpand === 'number') cur.goldenExpand *= m.goldenExpand;
    if (typeof m.windScale === 'number') cur.windScale *= m.windScale;
    if (typeof m.bonusMult === 'number' && m.bonusMult > cur.bonusMult) cur.bonusMult = m.bonusMult;
    if (m.forceRandomItem) cur.forceRandomItem = true;
    if (m.shieldNearMiss) G.endless.shield = (G.endless.shield || 0) + 1;
    if (m.healHeart) G.endless.hearts = Math.min(4, (G.endless.hearts || 0) + m.healHeart);
    G.endless.perks.push(perk.id);
    toast(fmt(U.toasts.perkPicked, { name: perk.name }), 'gold', 1700);
  }

  function openEndlessPerkModal(onPicked) {
    var pool = (D.ENDLESS_PERKS || []).slice();
    if (!pool.length) { onPicked(); return; }
    var rng = P.createRng(G.endless.seed + G.endless.streak * 3571);
    var choices = [];
    while (choices.length < 3 && pool.length) {
      var idx = Math.floor(rng() * pool.length);
      choices.push(pool.splice(idx, 1)[0]);
    }
    var body = el('div', 'mode-panel');
    body.appendChild(el('p', 'mode-sub', fmt(U.endless.perkSub, { n: G.endless.streak })));
    var grid = el('div', 'perk-grid');
    for (var i = 0; i < choices.length; i++) {
      (function (pk) {
        var c = btn('perk-card', '', function () {
          applyEndlessPerk(pk);
          modalOnClose = null;
          closeModal();
          onPicked();
        });
        var h = el('div', 'perk-head');
        if (pk.badge) h.appendChild(el('span', 'perk-badge', pk.badge));
        h.appendChild(el('span', 'perk-name', pk.name));
        c.appendChild(h);
        c.appendChild(el('div', 'perk-desc', pk.desc || ''));
        grid.appendChild(c);
      })(choices[i]);
    }
    body.appendChild(grid);
    openModal(U.endless.perkTitle, body, 'perk', function () {
      if (G.mode === 'endless') onPicked();
    });
  }

  function launchNextEndlessStage() {
    var s = G.endless.streak;
    var mag = Math.min(1, s * 0.09);
    var rng = P.createRng(G.endless.seed + s * 104729);
    G.endless.wind = (rng() < 0.5 ? -1 : 1) * mag;
    var forceItem = null;
    if (G.endless.mods && G.endless.mods.forceRandomItem && D.ITEMS.length) {
      forceItem = D.ITEMS[Math.floor(rng() * D.ITEMS.length)].id;
    }
    startLevel(endlessLevelFor(s), { seedSalt: s, forceItem: forceItem });
  }

  function nextEndless() {
    var s = G.endless.streak;
    if (s > 0 && Math.floor(s / 3) > (G.endless.perkStageMark || 0) && D.ENDLESS_PERKS && D.ENDLESS_PERKS.length) {
      G.endless.perkStageMark = Math.floor(s / 3);
      openEndlessPerkModal(launchNextEndlessStage);
      return;
    }
    launchNextEndlessStage();
  }

  function endlessOver() {
    var n = G.endless.streak;
    persist(true);
    checkAchievements();
    var body = el('div', 'mode-panel result');
    body.appendChild(el('div', 'result-big', fmt(U.endless.overFmt, { n: n, best: save.stats.endless_best || 0 })));
    var actions = el('div', 'modal-actions');
    actions.appendChild(btn('btn ghost', U.hub.map, function () { closeModal(); openMap(); }));
    actions.appendChild(btn('btn primary', U.endless.again, function () { beginEndless(); }));
    body.appendChild(actions);
    setManagedTimer('endlessOver', function () {
      if (G.mode !== 'endless' || G.endless.hearts > 0) return;
      openModal(U.endless.over, body, 'endless', function () {
        if (G.mode === 'endless' && G.endless.hearts <= 0) backToCampaign();
      });
    }, 500);
  }

  /* ---------- Sandbox Lab ---------- */

  function stepper(label, valueText, onMinus, onPlus, barFrac) {
    var row = el('div', 'stepper');
    row.appendChild(el('span', 'st-label', label));
    var minus = btn('st-btn', '\u2212', onMinus);
    minus.setAttribute('aria-label', label + ' ' + U.lab.minus);
    row.appendChild(minus);
    var mid = el('div', 'st-mid');
    var bar = el('i', 'st-bar');
    bar.style.width = Math.round(clamp(barFrac, 0, 1) * 100) + '%';
    mid.appendChild(bar);
    mid.appendChild(el('b', 'st-val', valueText));
    row.appendChild(mid);
    var plus = btn('st-btn', '+', onPlus);
    plus.setAttribute('aria-label', label + ' ' + U.lab.plus);
    row.appendChild(plus);
    return row;
  }

  function checkLabBountyClear(lv, hs) {
    var list = D.LAB_BOUNTIES || [];
    save.labBounties = save.labBounties || {};
    var changed = false;
    for (var i = 0; i < list.length; i++) {
      var bt = list[i];
      if (save.labBounties[bt.id]) continue;
      var okLv = !bt.levelId || bt.levelId === lv.id;
      var okItem = !bt.itemId || bt.itemId === G.lab.item;
      var okPan = !bt.panId || bt.panId === G.lab.pan;
      var okHeat = !bt.lockHeat || bt.lockHeat === hs || (!G.lab.autoHeat && G.lab.heatLock === bt.lockHeat);
      if (okLv && okItem && okPan && okHeat) {
        save.labBounties[bt.id] = Date.now();
        changed = true;
        toast(fmt(U.toasts.bountyCleared, { name: bt.name }), 'gold', 2200);
      }
    }
    if (changed) persist(true);
  }

  function openLab() {
    var L = G.lab;
    var body = el('div', 'mode-panel lab');
    body.appendChild(el('p', 'mode-sub', U.lab.sub));
    var bounties = D.LAB_BOUNTIES || [];
    if (bounties.length) {
      save.labBounties = save.labBounties || {};
      var doneCnt = objCount(save.labBounties);
      body.appendChild(el('div', 'sec-title', U.lab.bountiesTitle + ' (' + doneCnt + '/' + bounties.length + ')'));
      var bl = el('div', 'bounty-list');
      for (var bi = 0; bi < bounties.length; bi++) {
        (function (bt) {
          var isDone = !!save.labBounties[bt.id];
          var br = el('div', 'bounty-row' + (isDone ? ' done' : ''));
          var biBox = el('div', 'bounty-info');
          biBox.appendChild(el('div', 'bounty-name', (isDone ? '\u2714 ' : '') + bt.name));
          biBox.appendChild(el('div', 'bounty-desc', bt.desc || ''));
          br.appendChild(biBox);
          br.appendChild(btn('btn small ' + (isDone ? 'ghost' : 'primary'), isDone ? U.lab.bountyDone : U.lab.bountyLoad, function () {
            L.bountyId = bt.id;
            if (bt.itemId) L.item = bt.itemId;
            if (bt.panId) L.pan = bt.panId;
            if (bt.levelId) L.levelId = bt.levelId;
            if (typeof bt.gravity === 'number') L.grav = bt.gravity;
            if (typeof bt.wind === 'number') L.wind = bt.wind;
            if (bt.lockHeat) { L.autoHeat = false; L.heatLock = bt.lockHeat; }
            else { L.autoHeat = true; }
            closeModal();
            setMode('lab');
            startLevel(L.levelId);
          }));
          bl.appendChild(br);
        })(bounties[bi]);
      }
      body.appendChild(bl);
    }
    body.appendChild(el('div', 'sec-title', U.lab.item));
    var ig = el('div', 'chip-grid');
    for (var i = 0; i < D.ITEMS.length; i++) {
      (function (it, idx) {
        var locked = !unlockedBy(it);
        var b = btn('pick-chip' + (L.item === it.id ? ' on' : ''), '', function () { L.item = it.id; openLab(); });
        var ic = el('b', '');
        ic.appendChild(svgIcon('item_' + it.id, 36));
        b.appendChild(ic);
        b.appendChild(el('span', '', it.shortName));
        if (locked) b.appendChild(el('em', 'chip-tag', U.lab.preview));
        ig.appendChild(b);
      })(D.ITEMS[i], i);
    }
    body.appendChild(ig);
    body.appendChild(el('div', 'sec-title', U.lab.pan));
    var pg = el('div', 'chip-grid four');
    for (i = 0; i < D.PANS.length; i++) {
      (function (pn) {
        var b = btn('pick-chip' + (L.pan === pn.id ? ' on' : ''), '', function () { L.pan = pn.id; openLab(); });
        var ic = el('b', '');
        ic.appendChild(svgIcon('pan_' + pn.id, 36));
        b.appendChild(ic);
        b.appendChild(el('span', '', pn.shortName));
        if (!unlockedBy(pn)) b.appendChild(el('em', 'chip-tag', U.lab.preview));
        pg.appendChild(b);
      })(D.PANS[i]);
    }
    body.appendChild(pg);
    var maxLv = maxUnlockedLevel();
    if (L.levelId > maxLv) L.levelId = maxLv;
    var lvDef = getLevel(L.levelId);
    body.appendChild(stepper(U.lab.level, lvDef.code + ' ' + ((LANG === 'en' && lvDef.shortName) ? lvDef.shortName : lvDef.name), function () { L.levelId = L.levelId <= 1 ? maxLv : L.levelId - 1; openLab(); }, function () { L.levelId = L.levelId >= maxLv ? 1 : L.levelId + 1; openLab(); }, L.levelId / maxLv));
    body.appendChild(stepper(U.lab.gravity, '\u00D7' + L.grav.toFixed(1), function () { L.grav = Math.max(0.4, Math.round((L.grav - 0.1) * 10) / 10); openLab(); }, function () { L.grav = Math.min(1.5, Math.round((L.grav + 0.1) * 10) / 10); openLab(); }, (L.grav - 0.4) / 1.1));
    body.appendChild(stepper(U.lab.wind, signed(L.wind), function () { L.wind = Math.max(-1, Math.round((L.wind - 0.1) * 10) / 10); openLab(); }, function () { L.wind = Math.min(1, Math.round((L.wind + 0.1) * 10) / 10); openLab(); }, (L.wind + 1) / 2));
    var heatRow = el('div', 'toggle-row');
    heatRow.appendChild(el('span', 'st-label', U.lab.autoHeat));
    heatRow.appendChild(btn('toggle ' + (L.autoHeat ? 'on' : ''), L.autoHeat ? U.lab.on : U.lab.off, function () { L.autoHeat = !L.autoHeat; openLab(); }));
    body.appendChild(heatRow);
    if (!L.autoHeat) {
      var lockRow = el('div', 'seg-row');
      var hs = ['tender', 'golden', 'crispy'];
      for (i = 0; i < hs.length; i++) {
        (function (h) {
          lockRow.appendChild(btn('seg heat-' + h + (L.heatLock === h ? ' on' : ''), U.heatShort[h], function () { L.heatLock = h; openLab(); }));
        })(hs[i]);
      }
      body.appendChild(el('div', 'sec-title', U.lab.heatLock));
      body.appendChild(lockRow);
    }
    var actions = el('div', 'modal-actions');
    actions.appendChild(iconBtn('btn primary', 'lab', U.lab.apply, function () {
      closeModal();
      setMode('lab');
      startLevel(L.levelId);
    }, 18));
    body.appendChild(actions);
    openModal(U.lab.title, body, 'lab');
  }

  /* ---------- Duel / Online / Champion hub ---------- */

  function openDuel(tab) {
    var hasArena = arenaReady();
    if (tab === 'online' && !hasArena) tab = 'local';
    var body = el('div', 'mode-panel duel');
    var tDefs = [{ id: 'local', label: U.duel.tabLocal }];
    if (hasArena) tDefs.push({ id: 'online', label: U.duel.tabOnline });
    tDefs.push({ id: 'champ', label: U.duel.tabChamp });
    body.appendChild(tabs(tDefs, tab, function (id) { openDuel(id); }));
    var pane = el('div', 'duel-pane');
    body.appendChild(pane);
    if (tab === 'local') buildLocalDuelPane(pane);
    else if (tab === 'online') buildOnlinePane(pane);
    else buildChampPane(pane);
    openModal(tab === 'champ' ? U.champ.title : (tab === 'online' ? U.modeNames.online : U.duel.title), body, 'duel');
  }

  var duelChore = 0;
  var duelBanForP2 = '';
  var duelBanForP1 = '';

  function buildLocalDuelPane(pane) {
    pane.appendChild(el('p', 'mode-sub', U.duel.sub));
    var bpBox1 = el('div', 'bp-box');
    bpBox1.appendChild(el('div', 'bp-label', U.duel.bpP1));
    var bpG1 = el('div', 'chip-grid four');
    var pickOpts = [''].concat(['sausage', 'bacon', 'mochi', 'beefball', 'latiao', 'boss_pie', 'salted_fish', 'flipflop']);
    for (var pi = 0; pi < pickOpts.length; pi++) {
      (function (pid) {
        var lbl = pid ? ((U.qbItems && U.qbItems[pid]) || itemDef(pid).shortName) : U.duel.bpNone;
        bpG1.appendChild(btn('pick-chip text' + (duelBanForP2 === pid ? ' on' : ''), lbl, function () { duelBanForP2 = pid; openDuel('local'); }));
      })(pickOpts[pi]);
    }
    bpBox1.appendChild(bpG1);
    pane.appendChild(bpBox1);

    var bpBox2 = el('div', 'bp-box');
    bpBox2.appendChild(el('div', 'bp-label', U.duel.bpP2));
    var bpG2 = el('div', 'chip-grid four');
    for (pi = 0; pi < pickOpts.length; pi++) {
      (function (pid) {
        var lbl = pid ? ((U.qbItems && U.qbItems[pid]) || itemDef(pid).shortName) : U.duel.bpNone;
        bpG2.appendChild(btn('pick-chip text' + (duelBanForP1 === pid ? ' on' : ''), lbl, function () { duelBanForP1 = pid; openDuel('local'); }));
      })(pickOpts[pi]);
    }
    bpBox2.appendChild(bpG2);
    pane.appendChild(bpBox2);

    pane.appendChild(el('div', 'sec-title', U.duel.chore));
    var grid = el('div', 'chip-grid two');
    var chores = D.CHORE_VERDICTS || [];
    for (var i = 0; i < chores.length; i++) {
      (function (c, idx) {
        grid.appendChild(btn('pick-chip text' + (duelChore === idx ? ' on' : ''), c.label, function () { duelChore = idx; openDuel('local'); }));
      })(chores[i], i);
    }
    pane.appendChild(grid);
    var actions = el('div', 'modal-actions');
    actions.appendChild(iconBtn('btn primary', 'duel', U.duel.start, function () { beginDuel(); }, 18));
    pane.appendChild(actions);
  }

  /* ---------- Same-screen 2P duel ---------- */

  function duelName(idx) {
    return idx === 0 ? str('modes.p1Name', U.duel.p1) : str('modes.p2Name', U.duel.p2);
  }

  function beginDuel() {
    closeModal();
    setMode('duel');
    var pool = endlessPool().slice(0, Math.max(12, Math.min(36, maxUnlockedLevel())));
    var rng = P.createRng((Date.now() & 0xffffff) + 17);
    var ids = [];
    while (ids.length < 5) {
      var id = pool[Math.floor(rng() * pool.length)];
      if (ids.indexOf(id) < 0 || pool.length < 5) ids.push(id);
    }
    G.duel = {
      ids: ids, round: 0, turn: 0, wins: [0, 0], totals: [0, 0], scores: [[], []],
      turnFlips: 0, turnFails: 0, turnOver: false, chore: (D.CHORE_VERDICTS || [])[duelChore] || null,
      forcedItems: [duelBanForP1 || '', duelBanForP2 || '']
    };
    duelPassGate();
  }

  function duelPassGate() {
    var d = G.duel;
    var body = el('div', 'mode-panel pass');
    body.appendChild(el('div', 'pass-big ' + (d.turn === 0 ? 'p1' : 'p2'), fmt(U.duel.passFmt, { p: duelName(d.turn) })));
    body.appendChild(el('p', 'mode-sub', fmt(U.duel.passSub, { p: duelName(d.turn) })));
    var forced = d.forcedItems && d.forcedItems[d.turn];
    if (forced) {
      var fn = (U.qbItems && U.qbItems[forced]) || itemDef(forced).shortName;
      body.appendChild(el('div', 'pill-tag gold', fmt(U.duel.bpForcedFmt, { item: fn })));
    }
    body.appendChild(el('div', 'duel-score', duelName(0) + '  ' + fmt(U.duel.scoreFmt, { a: d.wins[0], b: d.wins[1] }) + '  ' + duelName(1)));
    var actions = el('div', 'modal-actions');
    actions.appendChild(btn('btn primary', U.duel.tapStart, function () { closeModal(); }));
    body.appendChild(actions);
    openModal(fmt(U.duel.hudFmt, { r: d.round + 1, p: duelName(d.turn), f: 0, x: 0 }), body, 'pass', function () {
      if (G.mode === 'duel' && G.duel === d) startDuelTurnLevel();
    });
  }

  function startDuelTurnLevel() {
    var d = G.duel;
    d.turnFlips = 0;
    d.turnFails = 0;
    d.turnOver = false;
    var forced = d.forcedItems && d.forcedItems[d.turn];
    startLevel(d.ids[d.round], { seedSalt: d.round, forceItem: forced || null });
  }

  function endDuelTurn(success) {
    var d = G.duel;
    if (!d || d.turnOver) return;
    d.turnOver = true;
    var score = success ? d.turnFlips : 99;
    d.scores[d.turn][d.round] = score;
    d.totals[d.turn] += success ? d.turnFlips : 12;
    if (!success) {
      toast(fmt(U.duel.turnFail, { p: duelName(d.turn) }), 'warn', 1800);
      setManagedTimer('duelTurn', function () { if (G.mode === 'duel' && G.duel === d) duelAdvance(); }, 900);
    }
  }

  function duelAdvance() {
    var d = G.duel;
    if (!d) return;
    var key = d.round * 2 + d.turn;
    if (d.advKey === key) return;
    d.advKey = key;
    if (d.turn === 0) {
      d.turn = 1;
      duelPassGate();
      return;
    }
    var a = d.scores[0][d.round];
    var b = d.scores[1][d.round];
    if (a < b) { d.wins[0]++; toast(fmt(U.duel.roundWinFmt, { p: duelName(0), r: d.round + 1 }), 'gold'); }
    else if (b < a) { d.wins[1]++; toast(fmt(U.duel.roundWinFmt, { p: duelName(1), r: d.round + 1 }), 'gold'); }
    else toast(U.duel.roundTie, '', 1800);
    d.round++;
    d.turn = 0;
    var decided = d.wins[0] >= 2 || d.wins[1] >= 2 || d.round >= 3;
    if (decided) {
      duelVerdict();
    } else {
      duelPassGate();
    }
  }

  function duelVerdict() {
    var d = G.duel;
    var winner = -1;
    if (d.wins[0] > d.wins[1]) winner = 0;
    else if (d.wins[1] > d.wins[0]) winner = 1;
    else if (d.totals[0] < d.totals[1]) winner = 0;
    else if (d.totals[1] < d.totals[0]) winner = 1;
    if (winner >= 0) { save.stats.duel_wins++; persist(true); checkAchievements(); }
    sfx('opera_win', 0.9);
    var body = el('div', 'verdict');
    body.appendChild(el('div', 'duel-score big', duelName(0) + '  ' + fmt(U.duel.scoreFmt, { a: d.wins[0], b: d.wins[1] }) + '  ' + duelName(1)));
    var card = el('div', 'verdict-card');
    if (winner < 0) {
      card.appendChild(el('div', 'verdict-stamp', U.duel.tieVerdict));
    } else {
      card.appendChild(el('div', 'verdict-win', fmt(U.duel.winnerFmt, { p: duelName(winner) })));
      card.appendChild(el('p', 'verdict-line', fmt(U.duel.verdictFmt, { loser: duelName(1 - winner) })));
      card.appendChild(el('div', 'verdict-stamp', d.chore ? d.chore.stamp : ''));
    }
    body.appendChild(card);
    var actions = el('div', 'modal-actions');
    actions.appendChild(btn('btn ghost', U.duel.close, function () { closeModal(); }));
    actions.appendChild(btn('btn primary', U.duel.rematch, function () { beginDuel(); }));
    body.appendChild(actions);
    openModal(U.duel.verdictTitle, body, 'verdict', function () {
      if (G.mode === 'duel' && G.duel === d) backToCampaign();
    });
  }

  /* ---------- Champion arena ---------- */

  function buildChampPane(pane) {
    var info = el('div', 'champ-card');
    var cr = el('div', 'champ-crown');
    cr.appendChild(svgIcon('crown', 38));
    info.appendChild(cr);
    var nameEl = el('div', 'champ-name', U.champ.loading);
    var noteEl = el('div', 'champ-note', '');
    var goalEl = el('div', 'champ-goal', '');
    info.appendChild(nameEl);
    info.appendChild(noteEl);
    info.appendChild(goalEl);
    pane.appendChild(info);
    var actions = el('div', 'modal-actions');
    var startBtn = btn('btn primary', U.champ.start, function () { beginChampion(champCache); });
    startBtn.disabled = true;
    actions.appendChild(startBtn);
    pane.appendChild(actions);
    loadChampion(function (c) {
      champCache = c;
      nameEl.textContent = c.name;
      noteEl.textContent = c.note;
      goalEl.textContent = fmt(U.champ.goalFmt, { n: c.flips });
      startBtn.disabled = false;
    });
  }

  var champCache = null;

  function champIds() {
    return dailyIds().slice(0, 3);
  }

  function npcChampion() {
    var ids = champIds();
    var par = 0;
    for (var i = 0; i < ids.length; i++) par += getLevel(ids[i]).parFlips || 1;
    return { name: U.champ.fallbackName, note: U.champ.fallbackNote, flips: par + 2, live: false };
  }

  function loadChampion(cb) {
    var done = false;
    function finish(c) {
      if (done) return;
      done = true;
      clearManagedTimer('champLoad');
      cb(c);
    }
    setManagedTimer('champLoad', function () { finish(npcChampion()); }, 2500);
    try {
      var p = (B && B.getTopChampion) ? B.getTopChampion(BOARD_DAILY) : null;
      if (p && p.then) {
        p.then(function (res) {
          if (res && res.ok && res.nickname) {
            var score = Number(res.score || 0);
            var flips = Math.round((100000 - score) / 1000);
            if (!(flips >= 3 && flips <= 60)) flips = npcChampion().flips;
            finish({ name: String(res.nickname).slice(0, 16), note: U.champ.liveNote, flips: Math.max(3, Math.min(flips, 40)), live: true });
          } else {
            finish(npcChampion());
          }
        }, function () { finish(npcChampion()); });
      } else {
        finish(npcChampion());
      }
    } catch (e) {
      finish(npcChampion());
    }
  }

  function beginChampion(c) {
    closeModal();
    setMode('champion');
    G.champ = { info: c || npcChampion(), ids: champIds(), idx: 0, flips: 0 };
    startChampStage();
  }

  function startChampStage() {
    if (!G.champ) return;
    if (G.champ.idx >= G.champ.ids.length) { finishChampion(); return; }
    startLevel(G.champ.ids[G.champ.idx]);
  }

  function finishChampion() {
    var c = G.champ;
    if (!c) return;
    var win = c.flips <= c.info.flips;
    if (win) sfx('opera_win', 0.9);
    var body = el('div', 'mode-panel result');
    var cr = el('div', 'champ-crown');
    cr.appendChild(svgIcon(win ? 'crown' : 'medal', 38));
    body.appendChild(cr);
    body.appendChild(el('div', 'result-big', win ? fmt(U.champ.winFmt, { f: c.flips, name: c.info.name }) : fmt(U.champ.loseFmt, { f: c.flips, name: c.info.name, n: c.info.flips })));
    var actions = el('div', 'modal-actions');
    actions.appendChild(iconBtn('btn ghost', 'frame', U.victory.share, function () {
      modalOnClose = null;
      closeModal();
      openPoster();
    }, 16));
    actions.appendChild(btn('btn primary', U.champ.again, function () { beginChampion(c.info); }));
    body.appendChild(actions);
    openModal(U.champ.resultTitle, body, 'champ', function () {
      if (G.mode === 'champion' && G.champ === c) backToCampaign();
    });
  }

  /* ---------- Online 1v1 live race ---------- */

  function arenaReady() {
    var ar = W.YumoOnlineArena;
    if (typeof ar === 'undefined' || !ar) return false;
    try { return typeof ar.isAvailable === 'function' ? !!ar.isAvailable() : true; } catch (e) { return false; }
  }

  var keypadCode = '';
  var onlineStatusEl = null;

  function nickName() {
    var list = D.PRESET_NICKNAMES || [];
    return list[(save.nick || 0) % Math.max(1, list.length)] || 'Chef';
  }

  function buildOnlinePane(pane) {
    if (!arenaReady()) {
      pane.appendChild(el('p', 'mode-sub', U.online.offline));
      var off = el('div', 'modal-actions');
      off.appendChild(btn('btn ghost', U.online.toLocal, function () { openDuel('local'); }));
      off.appendChild(btn('btn primary', U.online.toChamp, function () { openDuel('champ'); }));
      pane.appendChild(off);
      return;
    }
    pane.appendChild(el('div', 'sec-title', U.online.nick));
    var ng = el('div', 'chip-grid three');
    var nicks = D.PRESET_NICKNAMES || [];
    for (var i = 0; i < nicks.length; i++) {
      (function (idx) {
        ng.appendChild(btn('pick-chip text' + ((save.nick || 0) === idx ? ' on' : ''), nicks[idx], function () { save.nick = idx; persist(false); openDuel('online'); }));
      })(i);
    }
    pane.appendChild(ng);
    var row = el('div', 'modal-actions');
    row.appendChild(iconBtn('btn primary', 'bolt', U.online.quick, function () { onlineQuick(); }, 16));
    row.appendChild(btn('btn ghost', U.online.create, function () { onlineCreate(); }));
    pane.appendChild(row);
    pane.appendChild(el('div', 'sec-title', U.online.keypadTitle));
    var codeBox = el('div', 'code-box');
    for (i = 0; i < 4; i++) codeBox.appendChild(el('b', 'code-cell', keypadCode.charAt(i) || ''));
    pane.appendChild(codeBox);
    var pad = el('div', 'keypad');
    for (i = 0; i < ROOM_CHARS.length; i++) {
      (function (ch) {
        pad.appendChild(btn('key', ch, function () {
          if (keypadCode.length < 4) keypadCode += ch;
          openDuel('online');
        }));
      })(ROOM_CHARS.charAt(i));
    }
    pane.appendChild(pad);
    var jr = el('div', 'modal-actions');
    jr.appendChild(iconBtn('btn ghost', 'del', U.online.del, function () { keypadCode = keypadCode.slice(0, -1); openDuel('online'); }, 16));
    jr.appendChild(btn('btn primary', U.online.joinGo, function () { onlineJoin(); }));
    pane.appendChild(jr);
    onlineStatusEl = el('div', 'online-status', '');
    pane.appendChild(onlineStatusEl);
  }

  function onlineStatus(t) {
    if (onlineStatusEl) onlineStatusEl.textContent = t;
  }

  function onlineHandlers() {
    var o = { fellBack: false };
    G.onlinePending = o;
    return {
      nickname: nickName(),
      gameTitle: document.title,
      fallbackMs: 2500,
      onQueued: function () { onlineStatus(U.online.searching); },
      onMatched: function () { onlineStatus(U.online.matched); },
      onWaiting: function (m) { onlineStatus(fmt(U.online.waitingFmt, { code: (m && m.roomCode) || '' })); },
      onRoomJoined: function () { onlineStatus(U.online.joined); },
      onPlayerJoined: function () { onlineStatus(U.online.matched); },
      onMatchStart: function (m) { startOnlineRace(m || {}); },
      onAction: function (m) { onlineRivalAction(m && m.payload ? m.payload : {}); },
      onStateSync: function () {},
      onEmote: function (m) { showEmote(m && m.emoteId, true); },
      onRematchOffer: function () {},
      onRematchStart: function (m) { startOnlineRace(m || {}); },
      onPlayerLeft: function () { toast(U.online.rivalLeft, 'warn'); onlineFinish(true, true); },
      onDisconnect: function () { if (G.mode === 'online') toast(U.online.disconnected, 'warn'); },
      onError: function (m) {
        var c = m && m.code;
        if (c === 'UNAVAILABLE' || c === 'CONNECT_FAIL' || c === 'TIMEOUT') onlineFallback(o);
        else if (c === 'INVALID_CODE') toast(U.online.codeErr, 'warn');
      },
      onFallback: function () { onlineFallback(o); },
      onQuietQueue: function () { onlineFallback(o); }
    };
  }

  function onlineFallback(o) {
    if (!o || o.fellBack || o.cancelled || G.mode === 'online' || G.onlinePending !== o) return;
    o.fellBack = true;
    toast(U.online.fallback, 'warn', 2400);
    try { if (W.YumoOnlineArena && W.YumoOnlineArena.leave) W.YumoOnlineArena.leave(); } catch (e) {}
    loadChampion(function (c) {
      if (o.cancelled || G.mode === 'online') return;
      beginChampion(c);
    });
  }

  function onlineQuick() {
    unlockAudio();
    onlineStatus(U.online.searching);
    try { W.YumoOnlineArena.quickMatch(SLUG, onlineHandlers()); } catch (e) { onlineFallback({ fellBack: false }); }
  }

  function onlineCreate() {
    onlineStatus(U.misc.loading);
    try {
      var code = W.YumoOnlineArena.createRoom(SLUG, onlineHandlers());
      if (code) onlineStatus(fmt(U.online.waitingFmt, { code: code }));
    } catch (e) { onlineFallback({ fellBack: false }); }
  }

  function onlineJoin() {
    if (keypadCode.length < 4) { toast(U.online.codeErr, 'warn'); return; }
    onlineStatus(U.misc.loading);
    try { W.YumoOnlineArena.joinRoom(SLUG, keypadCode, onlineHandlers()); } catch (e) { onlineFallback({ fellBack: false }); }
  }

  function isValidInt(v, lo, hi) {
    return typeof v === 'number' && isFinite(v) && Math.floor(v) === v && v >= lo && v <= hi;
  }

  function startOnlineRace(m) {
    if (modalOpen) closeModal();
    setMode('online');
    G.online = { ids: champIds(), idx: 0, flips: 0, done: false, rival: { stage: 0, flips: 0, done: false }, finished: false, startedAt: nowMs() };
    toast(U.online.matched, 'gold', 1400);
    startOnlineStage();
  }

  function startOnlineStage() {
    var o = G.online;
    if (!o) return;
    if (o.idx >= o.ids.length) return;
    startLevel(o.ids[o.idx]);
  }

  function onlineSendProgress() {
    var o = G.online;
    if (!o) return;
    var payload = { t: o.idx >= o.ids.length ? 'done' : 'prog', stage: o.idx, flips: o.flips };
    try { W.YumoOnlineArena.sendAction(payload); } catch (e) {}
    if (o.idx >= o.ids.length) {
      o.done = true;
      onlineFinish(!o.rival.done, false);
    } else {
      setManagedTimer('onlineProg', function () {
        if (G.mode === 'online' && G.online === o && !o.finished) startOnlineStage();
      }, 1300);
    }
    refreshHud();
  }

  function onlineRivalAction(p) {
    var o = G.online;
    if (!o || !p || typeof p !== 'object' || o.finished) return;
    var total = o.ids.length;
    if (p.stage !== undefined) {
      if (!isValidInt(p.stage, 0, total) || p.stage < o.rival.stage || p.stage > o.rival.stage + 1) return;
      o.rival.stage = p.stage;
    }
    if (p.flips !== undefined && isValidInt(p.flips, 0, 999) && p.flips >= o.rival.flips) {
      o.rival.flips = p.flips;
    }
    if (p.t === 'done') {
      var elapsed = nowMs() - (o.startedAt || 0);
      if (o.rival.stage >= total && o.rival.flips >= total && elapsed >= 3500) {
        o.rival.done = true;
        if (!o.done) onlineFinish(false, false);
      }
    }
    refreshHud();
  }

  function onlineFinish(win, byLeave) {
    var o = G.online;
    if (!o || o.finished) return;
    o.finished = true;
    clearManagedTimer('onlineProg');
    if (win) {
      save.stats.duel_wins = (save.stats.duel_wins || 0) + 1;
      persist(true);
      checkAchievements();
      sfx('opera_win', 0.9);
    }
    var body = el('div', 'mode-panel result');
    body.appendChild(el('div', 'result-big', byLeave ? U.online.rivalLeft : (win ? U.online.youWin : U.online.youLose)));
    body.appendChild(el('div', 'duel-score', U.online.meLbl + ' ' + o.idx + '/' + o.ids.length + ' \u00B7 ' + o.flips + '  vs  ' + U.online.rivalLbl + ' ' + o.rival.stage + '/' + o.ids.length + ' \u00B7 ' + o.rival.flips));
    var actions = el('div', 'modal-actions');
    actions.appendChild(btn('btn ghost', U.online.toChamp, function () { closeModal(); openDuel('champ'); }));
    actions.appendChild(btn('btn primary', U.online.toLocal, function () { closeModal(); openDuel('local'); }));
    body.appendChild(actions);
    setManagedTimer('onlineFinish', function () {
      if (G.mode !== 'online' || G.online !== o) return;
      openModal(U.online.resultTitle, body, 'online', function () {
        if (G.mode === 'online') backToCampaign();
      });
    }, 900);
  }

  function leaveOnline() {
    if (G.onlinePending) G.onlinePending.cancelled = true;
    G.onlinePending = null;
    G.online = null;
    clearManagedTimer('onlineProg');
    clearManagedTimer('onlineFinish');
    try { if (W.YumoOnlineArena && W.YumoOnlineArena.leave) W.YumoOnlineArena.leave(); } catch (e) {}
  }

  function sendEmote(id) {
    try { if (W.YumoOnlineArena && W.YumoOnlineArena.sendEmote) W.YumoOnlineArena.sendEmote(id); } catch (e) {}
    showEmote(id, false);
  }

  function showEmote(id, fromRival) {
    var list = D.ONLINE_EMOTES || [];
    var em = null;
    for (var i = 0; i < list.length; i++) if (list[i].id === id) em = list[i];
    if (!em) return;
    var f = $('emoteFloat');
    if (!f) return;
    clearNode(f);
    if (fromRival) f.appendChild(el('span', '', U.online.rivalLbl + ': '));
    f.appendChild(svgIcon(em.icon || em.id, 20));
    f.appendChild(el('span', 'btn-lbl', em.label));
    f.className = 'emote-float has-ico show ' + (fromRival ? 'rival' : 'me');
    clearTimeout(showEmote.t);
    showEmote.t = setTimeout(function () { f.className = 'emote-float hidden'; }, 1800);
  }

  /* ======================= Pantry ======================= */

  function statBars(stats) {
    var wrap = el('div', 'stat-bars');
    var keys = [['flex', str('collection.statFlex', 'Flex')], ['grip', str('collection.statGrip', 'Grip')], ['bounce', str('collection.statBounce', 'Bounce')], ['length', str('collection.statLen', 'Length')]];
    for (var i = 0; i < keys.length; i++) {
      var r = el('div', 'stat');
      r.appendChild(el('span', '', keys[i][1]));
      var bar = el('i', '');
      var fill = el('b', '');
      fill.style.width = ((stats && stats[keys[i][0]]) || 0) * 20 + '%';
      bar.appendChild(fill);
      r.appendChild(bar);
      wrap.appendChild(r);
    }
    return wrap;
  }

  function openPantry(tab) {
    var body = el('div', 'pantry');
    body.appendChild(tabs([
      { id: 'items', label: str('collection.itemsTab', U.lab.item) },
      { id: 'pans', label: str('collection.pansTab', U.lab.pan) },
      { id: 'frames', label: U.pantry.framesTab }
    ], tab, function (id) { openPantry(id); }));
    body.appendChild(el('div', 'pill-tag', U.pantry.free));
    var have = totalStars();
    if (tab === 'frames') {
      var frames = posterFramesList();
      for (var fi = 0; fi < frames.length; fi++) {
        (function (fr) {
          var need = fr.starsNeeded || 0;
          var open = have >= need;
          var equipped = activeFrameId() === fr.id;
          var card = el('div', 'pantry-card' + (open ? '' : ' locked') + (equipped ? ' equipped' : ''));
          var head = el('div', 'pc-head');
          var sw = el('div', 'frame-swatch');
          sw.style.borderColor = fr.outer || '#D9A74A';
          sw.style.background = fr.inner || '#63222A';
          head.appendChild(sw);
          var tt = el('div', 'pc-title');
          tt.appendChild(el('div', 'pc-name', fr.name));
          tt.appendChild(el('div', 'pc-tag', need > 0 ? fmt(U.pantry.progressFmt, { have: Math.min(have, need), need: need }) : U.pantry.free));
          head.appendChild(tt);
          card.appendChild(head);
          if (fr.desc) card.appendChild(el('p', 'pc-lore', fr.desc));
          var foot = el('div', 'pc-foot');
          if (open) {
            if (equipped) foot.appendChild(el('span', 'pill-tag gold', U.pantry.frameEquipped));
            else foot.appendChild(btn('btn small primary', U.pantry.equipFrame, function () {
              save.equippedFrame = fr.id;
              persist(true);
              toast(fmt(U.toasts.frameEquipped, { name: fr.name }), 'gold', 1400);
              openPantry('frames');
            }));
          } else {
            var prog = el('div', 'unlock-prog');
            var bar = el('i', '');
            var fill = el('b', '');
            fill.style.width = Math.round(clamp(have / Math.max(1, need), 0, 1) * 100) + '%';
            bar.appendChild(fill);
            prog.appendChild(bar);
            var sp = el('span', 'inline-ico');
            sp.appendChild(svgIcon('lock', 13));
            sp.appendChild(el('span', '', fmt(U.pantry.progressFmt, { have: Math.min(have, need), need: need })));
            prog.appendChild(sp);
            foot.appendChild(prog);
          }
          card.appendChild(foot);
          body.appendChild(card);
        })(frames[fi]);
      }
      openModal(str('collection.title', U.hub.pantry), body, 'pantry');
      return;
    }
    var list = tab === 'pans' ? D.PANS : D.ITEMS;
    for (var i = 0; i < list.length; i++) {
      (function (def, idx) {
        var open = unlockedBy(def);
        var equipped = tab === 'pans' ? currentPan() === def.id : currentItem() === def.id;
        var card = el('div', 'pantry-card' + (open ? '' : ' locked') + (equipped ? ' equipped' : ''));
        var head = el('div', 'pc-head');
        var ic = el('b', 'pc-icon');
        ic.appendChild(svgIcon((tab === 'pans' ? 'pan_' : 'item_') + def.id, 38));
        head.appendChild(ic);
        var tt = el('div', 'pc-title');
        tt.appendChild(el('div', 'pc-name', (tab === 'items' ? (idx + 1) + '. ' : '') + def.name));
        tt.appendChild(el('div', 'pc-tag', tab === 'pans' ? (def.perkTag || '') : (def.physicsTag || '')));
        head.appendChild(tt);
        card.appendChild(head);
        card.appendChild(el('p', 'pc-lore', def.lore || ''));
        if (tab === 'items') card.appendChild(statBars(def.stats));
        var foot = el('div', 'pc-foot');
        if (open) {
          if (equipped) foot.appendChild(el('span', 'pill-tag gold', str('collection.equipped', 'OK')));
          else foot.appendChild(btn('btn small primary', str('collection.equipBtn', U.misc.yes), function () {
            if (tab === 'pans') equipPan(def.id, true); else equipItem(def.id, true);
            openPantry(tab);
          }));
        } else {
          var prog = el('div', 'unlock-prog');
          var bar = el('i', '');
          var fill = el('b', '');
          fill.style.width = Math.round(clamp(have / Math.max(1, def.unlockValue), 0, 1) * 100) + '%';
          bar.appendChild(fill);
          prog.appendChild(bar);
          var sp = el('span', 'inline-ico');
          sp.appendChild(svgIcon('lock', 13));
          sp.appendChild(el('span', '', fmt(U.pantry.progressFmt, { have: Math.min(have, def.unlockValue), need: def.unlockValue }) + ' \u00B7 ' + U.pantry.previewOnly));
          prog.appendChild(sp);
          foot.appendChild(prog);
        }
        card.appendChild(foot);
        body.appendChild(card);
      })(list[i], i);
    }
    openModal(str('collection.title', U.hub.pantry), body, 'pantry');
  }

  /* ======================= Achievements ======================= */

  function openAchievements() {
    var list = D.ACHIEVEMENTS || [];
    var body = el('div', 'ach');
    body.appendChild(el('div', 'pill-tag gold', fmt(str('achievements.unlockedFmt', '{done}/{total}'), { done: objCount(save.ach), total: list.length })));
    var grid = el('div', 'ach-grid');
    for (var i = 0; i < list.length; i++) {
      var a = list[i];
      var got = !!save.ach[a.id];
      var card = el('div', 'ach-card' + (got ? ' got' : ''));
      var aic = el('b', 'ach-icon');
      aic.appendChild(svgIcon(a.badgeIcon || 'trophy', 36));
      card.appendChild(aic);
      var t = el('div', 'ach-text');
      t.appendChild(el('div', 'ach-name', a.name));
      t.appendChild(el('div', 'ach-desc', a.desc));
      var v = Math.min(achValue(a), a.targetVal);
      var bin = (a.conditionType === 'chapter_cleared' || a.conditionType === 'level_clear_id');
      t.appendChild(el('div', 'ach-prog', got ? (a.roastTitle || 'OK') : (bin ? str('achievements.lockedHint', '') : (v + '/' + a.targetVal))));
      card.appendChild(t);
      grid.appendChild(card);
    }
    body.appendChild(grid);
    openModal(str('achievements.title', U.hub.trophies), body, 'ach');
  }

  /* ======================= Diary ======================= */

  function openDiary(tab) {
    var body = el('div', 'diary');
    body.appendChild(tabs([{ id: 'story', label: str('diary.storyTab', 'Story') }, { id: 'secrets', label: str('diary.icebergTab', 'Logs') }], tab, function (id) { openDiary(id); }));
    if (tab === 'story') {
      var stories = D.CHAPTER_STORIES || [];
      for (var i = 0; i < stories.length; i++) {
        var st = stories[i];
        var open = chapterUnlocked(i);
        var card = el('div', 'diary-card' + (open ? '' : ' locked'));
        card.appendChild(el('div', 'diary-act', st.actLabel || ''));
        var dt = el('div', 'diary-title inline-ico');
        if (!open) dt.appendChild(svgIcon('lock', 14));
        dt.appendChild(el('span', '', st.title));
        card.appendChild(dt);
        if (open) {
          for (var j = 0; j < (st.introLines || []).length; j++) card.appendChild(el('p', '', st.introLines[j]));
          if (chapterAllCleared(i)) for (j = 0; j < (st.clearLines || []).length; j++) card.appendChild(el('p', 'clear-line', st.clearLines[j]));
        } else {
          card.appendChild(el('p', '', U.diary.lockedStory));
        }
        body.appendChild(card);
      }
    } else {
      var secrets = D.ICEBERG_SECRETS || [];
      body.appendChild(el('div', 'pill-tag gold', fmt(U.diary.secretsFmt, { n: objCount(save.secrets) })));
      for (var k = 0; k < secrets.length; k++) {
        (function (s) {
          var found = !!save.secrets[s.id];
          var equipped = save.equippedTitle === s.id;
          var c = el('div', 'diary-card' + (found ? ' found' : ' locked'));
          c.appendChild(el('div', 'diary-act', s.code + (found ? ' \u00B7 ' + (s.rewardTitle || '') : '')));
          var stt = el('div', 'diary-title inline-ico');
          if (!found) stt.appendChild(svgIcon('lock', 14));
          stt.appendChild(el('span', '', found ? s.title : '???'));
          c.appendChild(stt);
          c.appendChild(el('p', '', found ? s.diaryEntry : fmt(str('diary.lockedDiary', '{hint}'), { hint: s.triggerHint })));
          if (!found && s.clue) {
            c.appendChild(el('div', 'diary-clue', fmt(U.diary.clueFmt, { clue: s.clue })));
          }
          if (found && s.rewardTitle) {
            var df = el('div', 'diary-foot');
            if (equipped) df.appendChild(el('span', 'pill-tag gold', U.diary.equippedTitle));
            else df.appendChild(btn('btn small primary', U.diary.equipTitle, function () {
              save.equippedTitle = s.id;
              persist(true);
              toast(fmt(U.toasts.titleEquipped, { name: s.rewardTitle }), 'gold', 1500);
              openDiary('secrets');
            }));
            c.appendChild(df);
          }
          body.appendChild(c);
        })(secrets[k]);
      }
    }
    openModal(str('diary.title', U.hub.diary), body, 'diary');
  }

  /* ======================= Settings & version ======================= */

  var resetArm = false;

  function openSettings() {
    var body = el('div', 'settings');
    function toggleRow(label, on, fn) {
      var r = el('div', 'toggle-row');
      r.appendChild(el('span', 'st-label', label));
      r.appendChild(btn('toggle ' + (on ? 'on' : ''), on ? U.settings.on : U.settings.off, fn));
      body.appendChild(r);
    }
    toggleRow(str('settings.soundLabel', 'Audio'), !save.muted, function () { setMuted(!save.muted); openSettings(); });
    toggleRow(str('settings.hapticsLabel', 'Haptics'), save.haptics, function () { save.haptics = !save.haptics; persist(false); openSettings(); });
    toggleRow(str('settings.reduceMotionLabel', 'Reduce motion'), save.reduceMotion, function () { save.reduceMotion = !save.reduceMotion; persist(false); openSettings(); });
    var ver = el('div', 'version-box');
    ver.appendChild(el('div', 'sec-title', str('settings.versionEntry', 'Version')));
    ver.appendChild(el('div', 'version-line', U.settings.version + ' v' + VERSION));
    var verStatus = el('div', 'version-status', fmt(str('updateDialog.currentBadge', 'v{ver}'), { ver: VERSION }));
    ver.appendChild(verStatus);
    var logs = el('ul', 'changelog');
    for (var i = 0; i < U.settings.changelog.length; i++) logs.appendChild(el('li', '', U.settings.changelog[i]));
    var checkBtn = btn('btn ghost', str('settings.checkUpdateBtn', 'Check'), function () {
      verStatus.textContent = U.settings.checking;
      checkBtn.disabled = true;
      setManagedTimer('verCheck', function () {
        verStatus.textContent = str('settings.upToDate', 'OK') + ' \u00B7 ' + str('settings.offlineChecked', '');
        verStatus.className = 'version-status gold';
        logs.className = 'changelog';
        checkBtn.disabled = false;
      }, 320);
    });
    ver.appendChild(checkBtn);
    ver.appendChild(el('div', 'sec-title', U.settings.changelogTitle));
    ver.appendChild(logs);
    body.appendChild(ver);
    if (U.settings.compliance && U.settings.compliance.length) {
      var comp = el('div', 'compliance-note');
      for (var ci = 0; ci < U.settings.compliance.length; ci++) {
        comp.appendChild(el('div', '', U.settings.compliance[ci]));
      }
      body.appendChild(comp);
    }
    var actions = el('div', 'modal-actions');
    actions.appendChild(btn('btn ghost', str('settings.tutorialBtn', U.hub.tips), function () { closeModal(); showTips(); }));
    var resetBtn = btn('btn danger', resetArm ? U.settings.resetConfirm2 : str('settings.resetProgressBtn', 'Reset'), function () {
      if (!resetArm) {
        resetArm = true;
        resetBtn.textContent = U.settings.resetConfirm2;
        toast(str('settings.resetConfirm', U.settings.resetConfirm2), 'warn');
        setManagedTimer('resetArm', function () { resetArm = false; }, 4000);
        return;
      }
      clearManagedTimer('resetArm');
      resetArm = false;
      var keepMute = save.muted;
      save = defaultSave();
      save.muted = keepMute;
      persist(false);
      toast(U.toasts.resetDone);
      closeModal();
      setMode('campaign');
      startLevel(1, { skipStory: true });
    });
    actions.appendChild(resetBtn);
    body.appendChild(actions);
    openModal(str('settings.title', U.hub.settings), body, 'settings');
  }

  /* ======================= HUD ======================= */

  function goalsLine(lv) {
    if (G.mode === 'lab') return fmt(U.lab.hudFmt, { g: G.lab.grav.toFixed(1), w: signed(G.lab.wind) });
    var rec = levelRec(lv.id);
    var stars = rec ? rec.stars : 0;
    var vw = W.innerWidth || 390;
    if ((isFeed && vw <= 420) || (!isDesktop && vw <= 380)) {
      return '\u2605' + stars + '/3 \u00B7 ' + trickLabel(lv);
    }
    var parts = [U.goalsStar1, fmt(U.goalsStar2, { par: lv.parFlips }), trickLabel(lv)];
    var out = [];
    for (var i = 0; i < 3; i++) out.push((i < stars ? '\u2605' : '\u2606') + parts[i]);
    return out.join('  ');
  }

  function renderModeChip(mc) {
    clearNode(mc);
    var sec = Math.round(G.runClock);
    if (G.mode === 'daily') {
      mc.appendChild(svgIcon('daily', 14));
      mc.appendChild(el('span', '', fmt(U.daily.hudFmt, { i: Math.min(G.daily.idx + 1, G.daily.ids.length), n: G.daily.ids.length, flips: G.daily.flips, sec: sec })));
      return true;
    }
    if (G.mode === 'endless') {
      for (var i = 0; i < 3; i++) mc.appendChild(svgIcon(i < G.endless.hearts ? 'heart' : 'heart_off', 13));
      mc.appendChild(el('span', '', fmt(U.endless.hudFmt, { n: G.endless.streak, w: signed(G.endless.wind) })));
      return true;
    }
    if (G.mode === 'duel' && G.duel) {
      var d = G.duel;
      mc.appendChild(svgIcon(d.turn === 0 ? 'p1' : 'p2', 13));
      mc.appendChild(el('span', '', fmt(U.duel.scoreFmt, { a: d.wins[0], b: d.wins[1] }) + ' \u00B7 ' + fmt(U.duel.hudFmt, { r: Math.min(d.round + 1, 3), p: duelName(d.turn), f: d.turnFlips, x: d.turnFails })));
      return true;
    }
    if (G.mode === 'champion' && G.champ) {
      mc.appendChild(svgIcon('crown', 14));
      mc.appendChild(el('span', '', fmt(U.champ.hudFmt, { i: Math.min(G.champ.idx + 1, G.champ.ids.length), n: G.champ.ids.length, flips: G.champ.flips, goal: G.champ.info.flips })));
      return true;
    }
    if (G.mode === 'online' && G.online) {
      mc.appendChild(svgIcon('duel', 14));
      mc.appendChild(el('span', '', fmt(U.online.raceFmt, { i: Math.min(G.online.idx + 1, G.online.ids.length), n: G.online.ids.length, flips: G.online.flips })));
      return true;
    }
    if (G.mode === 'lab') {
      mc.appendChild(svgIcon('lab', 14));
      mc.appendChild(el('span', '', U.modeNames.lab));
      return true;
    }
    return false;
  }

  function refreshHud() {
    var lv = G.level;
    if (!lv) return;
    var vw = W.innerWidth || 390;
    var titleName = ((LANG === 'en' || (!isDesktop && vw <= 430)) && lv.shortName) ? lv.shortName : lv.name;
    $('hudLevel').textContent = fmt(U.stageFmt, { code: lv.code, name: titleName });
    $('hudGoals').textContent = goalsLine(lv);
    $('hudAttempt').textContent = badgeText(G.levelAttempts);
    $('flipChip').textContent = fmt(U.flipsFmt, { n: G.attemptFlips, par: lv.parFlips });
    var mc = $('modeChip');
    var shown = renderModeChip(mc);
    mc.className = 'chip mode-chip' + (shown ? '' : ' hidden');
    var rb = $('rivalBar');
    if (G.mode === 'online' && G.online) {
      rb.className = 'rival-bar';
      var o = G.online;
      $('rivalMe').style.width = Math.round(o.idx / o.ids.length * 100) + '%';
      $('rivalThem').style.width = Math.round(o.rival.stage / o.ids.length * 100) + '%';
      $('rivalMeTxt').textContent = U.online.meLbl + ' ' + o.idx + '/' + o.ids.length;
      $('rivalThemTxt').textContent = U.online.rivalLbl + ' ' + o.rival.stage + '/' + o.ids.length;
      $('emoteBar').className = 'emote-bar';
    } else {
      rb.className = 'rival-bar hidden';
      $('emoteBar').className = 'emote-bar hidden';
    }
  }

  var lastHeatPct = -1;
  var lastModeSec = -1;

  function updateFrameHud(dt) {
    var s = G.snap;
    if (!s) return;
    var hs = s.heatState || 'tender';
    if (hs !== G.heatState) {
      G.heatState = hs;
      var ht = $('heatText');
      if (ht) {
        clearNode(ht);
        var hico = svgIcon('heat_' + hs, 14);
        hico.setAttribute('class', 'zgi heat-pill-ico');
        ht.appendChild(hico);
        ht.appendChild(document.createTextNode(heatLabel(hs)));
      }
      $('heatPill').className = 'heat-pill heat-' + hs + (s.burnWarning ? ' warn' : '');
      var wh = $('wingHeat');
      if (wh) wh.className = 'thermo heat-' + hs;
      var wl = $('wingHeatLbl');
      if (wl) wl.textContent = heatLabel(hs);
    }
    var pill = $('heatPill');
    var warn = !!s.burnWarning;
    if (warn !== (pill.className.indexOf(' warn') >= 0)) {
      pill.className = 'heat-pill heat-' + hs + (warn ? ' warn' : '');
      if (warn) toast(U.heatWarn, 'warn', 1200);
    }
    var pct = Math.round(clamp(s.heat || 0, 0, 1) * 100);
    if (pct !== lastHeatPct) {
      lastHeatPct = pct;
      $('heatFill').style.width = pct + '%';
      var wf = $('wingHeatFill');
      if (wf) wf.style.width = pct + '%';
    }
    var sp = s.settleProgress || 0;
    var chip = $('settleChip');
    var showSettle = sp > 0.05 && !G.victory;
    if (showSettle !== G.settleShown) {
      G.settleShown = showSettle;
      chip.className = 'settle-chip' + (showSettle ? '' : ' hidden');
      if (showSettle) $('settleText').textContent = str('hud.settleLabel', U.settle);
    }
    if (showSettle) $('settleBar').style.width = Math.round(sp * 100) + '%';
    var flight = !!(s.panContactNodes === 0 && s.targetContactNodes === 0 && s.state !== 'victory' && s.state !== 'dropping' && G.firstFlipDone);
    if (flight !== G.inFlight) {
      G.inFlight = flight;
      if (flight) document.body.classList.add('in-flight');
      else document.body.classList.remove('in-flight');
    }
    if (G.mode === 'daily' && !G.victory && !G.paused) {
      G.runClock += dt;
      var sec = Math.floor(G.runClock);
      if (sec !== lastModeSec) { lastModeSec = sec; renderModeChip($('modeChip')); }
    }
    var hr = $('holdRing');
    if (hr && hr.className.indexOf('hidden') < 0) {
      hr.className = 'hold-ring hidden';
    }
  }

  function refreshDock() {
    var btns = document.querySelectorAll('[data-mode]');
    var active = G.mode === 'champion' || G.mode === 'online' ? 'duel' : G.mode;
    for (var i = 0; i < btns.length; i++) {
      var m = btns[i].getAttribute('data-mode');
      var on = m === active;
      if (on) btns[i].classList.add('on'); else btns[i].classList.remove('on');
      if (m === 'pantry') {
        var ico = btns[i].querySelector('.dock-ico');
        if (ico) setIcon(ico, 'item_' + currentItem(), 22);
      }
    }
  }

  /* ======================= Desktop chef wing ======================= */

  function buildWing() {
    var w = $('wing');
    clearNode(w);
    var brand = el('div', 'wing-brand');
    brand.appendChild(el('div', 'wing-title', str('appTitle', document.title)));
    brand.appendChild(el('div', 'wing-tag', str('tagline', '')));
    w.appendChild(brand);

    var modes = el('div', 'wing-sec');
    modes.appendChild(el('div', 'wing-h', U.wing.modes));
    var mg = el('div', 'wing-modes');
    var ml = ['campaign', 'daily', 'endless', 'lab', 'duel'];
    for (var i = 0; i < ml.length; i++) {
      (function (m) {
        var b = btn('wing-mode', '', function () { onDock(m); });
        b.setAttribute('data-mode', m);
        var ic = el('b', '');
        ic.appendChild(svgIcon(m, 18));
        b.appendChild(ic);
        b.appendChild(el('span', '', U.modes[m]));
        mg.appendChild(b);
      })(ml[i]);
    }
    modes.appendChild(mg);
    var hubRow = el('div', 'wing-row');
    hubRow.appendChild(iconBtn('btn small ghost', 'trophy', U.hub.trophies, function () { openAchievements(); }, 16));
    hubRow.appendChild(iconBtn('btn small ghost', 'diary', U.hub.diary, function () { openDiary('story'); }, 16));
    if (arenaReady()) {
      hubRow.appendChild(iconBtn('btn small primary', 'duel', U.onlineBtn, function () { openDuel('online'); }, 15));
    }
    var setB = iconBtn('btn small ghost', 'settings', '', function () { openSettings(); }, 18);
    setB.setAttribute('aria-label', U.hub.settings);
    hubRow.appendChild(setB);
    modes.appendChild(hubRow);
    w.appendChild(modes);

    var lvSec = el('div', 'wing-sec');
    lvSec.appendChild(el('div', 'wing-h', U.wing.level));
    lvSec.appendChild(el('div', 'wing-level', '', null));
    lvSec.lastChild.id = 'wingLevel';
    var goals = el('ul', 'wing-goals');
    goals.id = 'wingGoals';
    lvSec.appendChild(goals);
    w.appendChild(lvSec);

    var heatSec = el('div', 'wing-sec heat-sec');
    heatSec.appendChild(el('div', 'wing-h', U.wing.heat));
    var thermoRow = el('div', 'thermo-row');
    var thermo = el('div', 'thermo heat-tender');
    thermo.id = 'wingHeat';
    var tf = el('i', 'thermo-fill');
    tf.id = 'wingHeatFill';
    thermo.appendChild(tf);
    thermoRow.appendChild(thermo);
    var scale = el('div', 'thermo-scale');
    var labs = ['burnt', 'crispy', 'golden', 'tender'];
    for (i = 0; i < labs.length; i++) scale.appendChild(el('span', 'ts-' + labs[i], U.heatShort[labs[i]]));
    thermoRow.appendChild(scale);
    var hl = el('div', 'thermo-lbl', '');
    hl.id = 'wingHeatLbl';
    thermoRow.appendChild(hl);
    heatSec.appendChild(thermoRow);
    w.appendChild(heatSec);

    var itSec = el('div', 'wing-sec');
    itSec.appendChild(el('div', 'wing-h', U.wing.items));
    var qb = el('div', 'quickbar');
    qb.id = 'wingItems';
    itSec.appendChild(qb);
    itSec.appendChild(el('div', 'wing-h', U.wing.pans));
    var pb = el('div', 'quickbar pans');
    pb.id = 'wingPans';
    itSec.appendChild(pb);
    w.appendChild(itSec);

    var noteSec = el('div', 'wing-sec');
    noteSec.appendChild(el('div', 'wing-h', U.wing.note));
    var note = el('p', 'wing-note', '');
    note.id = 'wingNote';
    noteSec.appendChild(note);
    w.appendChild(noteSec);

    var keySec = el('div', 'wing-sec');
    keySec.appendChild(el('div', 'wing-h', U.wing.keys));
    var kl = el('div', 'hotkeys');
    for (i = 0; i < U.hotkeys.length; i++) {
      var r = el('div', 'hk');
      r.appendChild(el('kbd', '', U.hotkeys[i][0]));
      r.appendChild(el('span', 'hk-desc', U.hotkeys[i][1]));
      kl.appendChild(r);
    }
    keySec.appendChild(kl);
    w.appendChild(keySec);
  }

  function refreshWing() {
    if (!isDesktop) return;
    var lv = G.level;
    if (!lv || !$('wingLevel')) return;
    $('wingLevel').textContent = fmt(U.stageFmt, { code: lv.code, name: lv.name }) + (G.mode !== 'campaign' ? ' \u00B7 ' + (U.modeNames[G.mode] || '') : '');
    var goals = $('wingGoals');
    clearNode(goals);
    var rec = levelRec(lv.id);
    var stars = rec ? rec.stars : 0;
    var parts = [U.goalsStar1, fmt(U.goalsStar2, { par: lv.parFlips }), trickLabel(lv)];
    for (var i = 0; i < 3; i++) goals.appendChild(el('li', 'wing-goals-li' + (i < stars ? ' on' : ''), (i < stars ? '\u2605 ' : '\u2606 ') + parts[i]));
    $('wingNote').textContent = (lv.chefNote || '') + (lv.trickHint ? ' ' + lv.trickHint : '');
    var qb = $('wingItems');
    clearNode(qb);
    for (i = 0; i < D.ITEMS.length; i++) {
      (function (it, idx) {
        var open = unlockedBy(it) || G.mode === 'lab';
        var b = btn('qb-btn' + (currentItem() === it.id ? ' on' : '') + (open ? '' : ' locked'), '', function () { equipItem(it.id, true); });
        b.title = it.name;
        b.appendChild(el('em', 'qb-key', String(idx + 1)));
        var ic = el('b', '');
        ic.appendChild(svgIcon('item_' + it.id, 28));
        b.appendChild(ic);
        b.appendChild(el('span', 'qb-lbl', open ? ((U.qbItems && U.qbItems[it.id]) || it.shortName) : (it.unlockValue + '\u2605')));
        qb.appendChild(b);
      })(D.ITEMS[i], i);
    }
    var pb = $('wingPans');
    clearNode(pb);
    for (i = 0; i < D.PANS.length; i++) {
      (function (pn) {
        var open = unlockedBy(pn) || G.mode === 'lab';
        var b = btn('qb-btn' + (currentPan() === pn.id ? ' on' : '') + (open ? '' : ' locked'), '', function () { equipPan(pn.id, true); });
        var ic = el('b', '');
        ic.appendChild(svgIcon('pan_' + pn.id, 28));
        b.appendChild(ic);
        b.appendChild(el('span', 'qb-lbl', open ? ((U.qbPans && U.qbPans[pn.id]) || pn.shortName) : (pn.unlockValue + '\u2605')));
        pb.appendChild(b);
      })(D.PANS[i]);
    }
    refreshDock();
  }

  /* ======================= Layout & safe areas ======================= */

  function readInsets() {
    var ins = (B && B.getSafeInsets) ? B.getSafeInsets() : null;
    return ins || { top: 0, right: 0, bottom: 0, left: 0, isXhs: false };
  }

  function layout() {
    var vw = W.innerWidth || 390;
    var vh = W.innerHeight || 844;
    var body = document.body;
    var desk = vw >= 960 && vw > vh * 1.15;
    if (desk !== isDesktop) {
      isDesktop = desk;
      if (desk) { body.classList.add('is-desktop'); buildWing(); refreshWing(); } else body.classList.remove('is-desktop');
    }
    var shortLand = !desk && vw > vh && vh <= 520;
    if (shortLand) body.classList.add('is-short'); else body.classList.remove('is-short');
    isFeed = !!(B && B.isFeedRail && B.isFeedRail());
    if (isFeed) body.classList.add('feed-rail-safe'); else body.classList.remove('feed-rail-safe');
    var ins = readInsets();
    var root = document.documentElement;
    var hostTop = 0;
    try {
      var padTop = W.getComputedStyle ? parseFloat(W.getComputedStyle(body).paddingTop) : 0;
      if (padTop > 0 && padTop < 120) hostTop = Math.round(padTop);
      var hb = document.querySelector && document.querySelector('.yumo-hub-bar');
      if (hb) {
        var hbH = Math.round(hb.getBoundingClientRect().height || 50);
        if (hbH > hostTop && hbH < 120) hostTop = hbH;
      }
    } catch (e) {}
    root.style.setProperty('--host-top', hostTop + 'px');
    if (hostTop > 0) body.classList.add('has-host-top'); else body.classList.remove('has-host-top');
    var hudTop;
    if (isFeed) {
      hudTop = 102;
    } else if (desk) {
      hudTop = 10 + Math.max(ins.top || 0, hostTop);
    } else if (shortLand) {
      hudTop = Math.max(8, ins.top || 0, hostTop);
    } else {
      var floor = ins.isXhs ? 94 : 54;
      hudTop = Math.max(floor, (ins.top || 0) + 8, hostTop + 8);
    }
    root.style.setProperty('--hud-top', hudTop + 'px');
    if (!canvas || !renderer) return;
    var wrap = $('stageWrap');
    var cw = wrap.clientWidth || vw;
    var ch = wrap.clientHeight || vh;
    var sub = $('hudSub');
    var topBlock = hudTop + 48 + (sub && sub.offsetHeight ? sub.offsetHeight + 6 : 0);
    var dock = $('dock');
    var bottomBlock = 0;
    if (!desk && dock && dock.offsetHeight && !shortLand) {
      bottomBlock = (ch - dock.getBoundingClientRect().top) + 4;
    } else {
      bottomBlock = (ins.bottom || 0) + 8;
    }
    var rightBlock = isFeed ? 78 : (shortLand && dock ? dock.offsetWidth + 8 : (ins.right || 0));
    var safe = { top: Math.max(0, topBlock), bottom: Math.max(0, bottomBlock), left: isFeed ? 8 : (ins.left || 0), right: rightBlock };
    renderer.resize(cw, ch, safe, desk);
  }

  /* ======================= Static DOM wiring ======================= */

  function wireStatic() {
    document.title = str('appTitle', document.title);
    $('cueMain').textContent = isFeed ? U.cueFeed : U.cue;
    $('cueSub').textContent = U.cueSub;
    $('btnHub').setAttribute('aria-label', U.aria.hub);
    $('btnHint').setAttribute('aria-label', U.aria.hint);
    $('btnReset').setAttribute('aria-label', U.aria.reset);
    $('btnMute').setAttribute('aria-label', U.aria.mute);
    $('modalClose').setAttribute('aria-label', U.aria.close);
    $('stage').setAttribute('aria-label', U.aria.stage);
    setIcon($('btnHub'), 'menu', 20);
    setIcon($('btnHint'), 'hint', 20);
    setIcon($('btnReset'), 'reset', 20);
    setIcon($('btnMute'), save.muted ? 'sound_off' : 'sound_on', 20);
    setIcon($('modalClose'), 'close', 20);
    $('btnHub').addEventListener('click', function () { sfx('ui_tap'); openHub(); });
    $('btnHint').addEventListener('click', function () {
      sfx('ui_tap');
      if (G.level) toast(U.chefSays + (G.level.trickHint || G.level.chefNote || ''), 'chef', 3200);
    });
    $('btnReset').addEventListener('click', function () {
      sfx('ui_tap');
      if (G.victory) {
        if (G.mode === 'campaign' || G.mode === 'lab') restartLevel();
        else toast(U.toasts.noReplayVictory, 'warn', 1600);
      } else {
        resetAttempt();
      }
    });
    if (arenaReady() && $('hudSub') && !$('btnOnlineFirst')) {
      var op = iconBtn('btn-online-pill', 'duel', U.onlineBtn, function () {
        unlockAudio();
        openDuel('online');
      }, 14);
      op.id = 'btnOnlineFirst';
      $('hudSub').appendChild(op);
    }
    $('btnMute').addEventListener('click', function () {
      unlockAudio();
      setMuted(!save.muted);
      toast(save.muted ? U.toasts.muteOff : U.toasts.muteOn, '', 1000);
    });
    $('modalClose').addEventListener('click', function () { sfx('ui_tap'); closeModal(); });
    $('modal').addEventListener('click', function (e) {
      if (e.target === $('modal')) closeModal();
    });
    var dockBtns = document.querySelectorAll('#dock [data-mode]');
    for (var i = 0; i < dockBtns.length; i++) {
      (function (b) {
        var m = b.getAttribute('data-mode');
        var lab = b.querySelector('.dock-lbl');
        var ico = b.querySelector('.dock-ico');
        if (lab) lab.textContent = U.modes[m] || m;
        if (ico) setIcon(ico, m === 'pantry' ? ('item_' + currentItem()) : m, 21);
        b.addEventListener('click', function () { sfx('ui_tap'); unlockAudio(); onDock(m); });
      })(dockBtns[i]);
    }
    var eb = $('emoteBar');
    var emotes = D.ONLINE_EMOTES || [];
    for (i = 0; i < emotes.length; i++) {
      (function (em) {
        var b = btn('emote-btn has-ico', '', function () { sendEmote(em.id); });
        b.appendChild(svgIcon(em.icon || em.id, 22));
        b.setAttribute('aria-label', em.label);
        eb.appendChild(b);
      })(emotes[i]);
    }
  }

  /* ======================= Main loop ======================= */

  function frame(t) {
    W.requestAnimationFrame(frame);
    var dt = G.lastT ? (t - G.lastT) / 1000 : 1 / 60;
    G.lastT = t;
    if (!(dt > 0)) dt = 0;
    if (dt > 0.05) dt = 0.05;
    if (G.slowTimer > 0) {
      G.slowTimer -= dt;
      G.timeScale = G.slowTimer > 0 ? 0.35 : 1;
    }
    var simDt = G.paused ? 0 : dt * G.timeScale;
    if (G.world && !G.victory) {
      if (G.mode === 'lab' && !G.lab.autoHeat) {
        G.world.setHeat(HEAT_FIXED[G.lab.heatLock] || 0.46);
      } else if (G.mode === 'daily' && G.daily.mutator && G.daily.mutator.forceHeat && HEAT_FIXED[G.daily.mutator.forceHeat]) {
        G.world.setHeat(HEAT_FIXED[G.daily.mutator.forceHeat]);
      }
    }
    if (G.world) {
      G.snap = G.world.step(simDt);
      var evts = G.world.drainEvents();
      if (evts.length) {
        handleEvents(evts);
        if (renderer) renderer.ingestEvents(evts, G.def);
      }
    }
    if (G.victory && !G.paused) {
      G.victoryT += dt;
      if (!G.victoryShown && G.victoryT >= 0.65 && G.mode !== 'online') showVictorySheet();
    }
    if (renderer && G.snap) {
      uiState.cameraOverride = save.reduceMotion ? { zoom: 1, x: 240, y: 270 } : null;
      renderer.render(G.snap, G.def, uiState, G.paused ? 0.016 : simDt);
    }
    updateFrameHud(dt);
    if (A && A.setSizzle) {
      try { A.setSizzle(G.paused || !G.snap ? 0 : (G.snap.sizzleIntensity || 0)); } catch (e) {}
    }
  }

  /* ======================= Boot ======================= */

  function boot() {
    canvas = $('stage');
    wireStatic();
    bindInput();
    if (B && typeof B.initNotchSafeArea === 'function') {
      try { B.initNotchSafeArea(); } catch (e) {}
    }
    if (B && B.refreshSafeInsets) {
      try { B.refreshSafeInsets(); } catch (e) {}
    }
    layout();
    var wrap = $('stageWrap');
    renderer = R.create(canvas, { width: wrap.clientWidth || W.innerWidth, height: wrap.clientHeight || W.innerHeight, safeInsets: {}, isDesktop: isDesktop });
    if (A && A.init) {
      try { A.init(); A.setMuted(!!save.muted); } catch (e) {}
    }
    setMuted(save.muted);
    setMode('campaign');
    var startId = save.lastLevel && levelUnlocked(save.lastLevel) ? save.lastLevel : 1;
    startLevel(startId, { skipStory: true });
    layout();
    setTimeout(layout, 80);
    W.addEventListener('resize', function () { layout(); });
    W.addEventListener('orientationchange', function () { setTimeout(layout, 120); });
    if (B && B.setSharePosterProvider) {
      B.setSharePosterProvider(function () {
        if (G.lastPoster) return G.lastPoster;
        if (G.victorySnap && G.victoryInfo) {
          try { return R.renderPoster(G.victorySnap, posterMeta()); } catch (e) { return ''; }
        }
        return '';
      });
    }
    if (W.YumoOnlineArena && typeof W.YumoOnlineArena.registerLobbyAdapter === 'function') {
      try {
        W.YumoOnlineArena.registerLobbyAdapter({
          gameId: SLUG,
          gameTitle: str('appTitle', document.title),
          gameTitleEn: 'Sausage Zero Tolerance',
          maxPlayers: 2,
          onQuickMatch: function () { openDuel('online'); onlineQuick(); },
          onCreateRoom: function () { openDuel('online'); onlineCreate(); },
          onJoinRoom: function (code) {
            keypadCode = String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 4);
            openDuel('online');
            if (keypadCode.length === 4) onlineJoin();
          }
        });
      } catch (e) {}
    }
    if (!isDesktop && $('brandMark') && G.mode === 'campaign' && G.level && G.level.id === 1 && !G.firstFlipDone) {
      $('brandMark').className = 'brand-mark';
      setManagedTimer('brandFade', fadeBrandMark, 1800);
    } else if ($('brandMark')) {
      $('brandMark').className = 'brand-mark hidden';
    }
    if (B && B.loadCloudState) {
      var cloudTimedOut = false;
      setManagedTimer('cloudGate', function () {
        if (!cloudReady) {
          cloudTimedOut = true;
          cloudReady = true;
          if (cloudDirtyPending) { cloudDirtyPending = false; persist(true); }
        }
      }, 4000);
      try {
        var p = B.loadCloudState(CLOUD_COL, CLOUD_KEY);
        if (p && p.then) {
          p.then(function (res) {
            clearManagedTimer('cloudGate');
            if (res && res.ok && res.data && mergeRemote(res.data)) {
              persist(false);
              refreshHud();
              refreshWing();
              toast(U.toasts.cloudSynced, '', 1500);
            }
            cloudReady = true;
            if (!cloudTimedOut && cloudDirtyPending) { cloudDirtyPending = false; persist(true); }
          }, function () {
            clearManagedTimer('cloudGate');
            cloudReady = true;
            if (cloudDirtyPending) { cloudDirtyPending = false; persist(true); }
          });
        } else {
          clearManagedTimer('cloudGate');
          cloudReady = true;
        }
      } catch (e) {
        clearManagedTimer('cloudGate');
        cloudReady = true;
      }
    } else {
      cloudReady = true;
    }
    if (B && B.enableCloseRetention) {
      try { B.enableCloseRetention(); } catch (e) {}
    }
    checkAchievements();
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        cancelPress();
        G.lastT = 0;
      } else {
        G.lastT = 0;
      }
    });
    W.addEventListener('pagehide', cancelPress);
    W.requestAnimationFrame(frame);
  }

  W.ZGGame = {
    version: VERSION,
    getState: function () {
      return {
        mode: G.mode, levelId: G.level ? G.level.id : 0, attempts: G.levelAttempts, flips: G.attemptFlips, victory: G.victory,
        totalStars: totalStars(), heatState: G.heatState, isDesktop: isDesktop, paused: G.paused
      };
    },
    startLevel: function (id) { if (modalOpen) closeModal(); setMode('campaign'); startLevel(id, { skipStory: true }); },
    press: pressStart,
    release: pressEnd,
    openPoster: openPoster,
    openMode: onDock
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
