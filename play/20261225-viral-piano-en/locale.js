(function (global) {
  'use strict';

  global.PIANO_LOCALE = {
    lang: 'en',
    appTitle: 'Viral Piano',
    subtitle: '40 Viral Drops · 120 Charts · Full-Band Groove & Hold Sustain',
    dailyChip: 'Daily',
    dailyBadge: 'DAILY',
    startBtn: 'Play 3s Lead-In',
    previewBtn: 'Listen',
    previewToast: 'Playing chorus melody preview...',
    medleyBtn: 'Medley',
    medleyShortBtn: 'Medley',
    shuffleBtn: 'Next',
    songbookBtn: 'Studio',
    guideOn: 'Melody',
    guideOff: 'Band',
    loopOn: 'Loop+',
    loopOff: 'Loop',
    modeRhythm: 'Beat',
    modeWait: 'Wait',
    modeGhost: 'Ghost',
    timbres: {
      grand: 'Piano',
      musicbox: 'Box',
      synth: 'Synth',
      guzheng: 'Zither',
      organ: 'Organ'
    },
    cats: {
      all: 'All 40 Hits',
      hot: 'Viral Hits',
      festive: 'Chill & Cozy',
      virtuoso: 'Speed Boss'
    },
    leadInLabel: 'GROOVE LEAD-IN · TAP & HOLD',
    leadInGo: 'YOUR TURN!',
    waitHint: 'Wait Mode: Tap short notes, hold long bars',
    waitHoldHint: 'Keep holding to sustain the full note!',
    rhythmHint: 'Tap short notes · Hold long bars to top',
    ghostHint: 'Ghost Pro · Notes fade early, play by ear!',
    holdingHint: 'SUSTAINING · KEEP HOLDING',
    holdLabel: 'HOLD',
    loopToast: 'Lap {acc}% accuracy · Seamless Loop #{lap}!',
    loopBestToast: 'New best {rank} ({acc}%)! Seamless Loop #{lap}',
    medleyNextToast: 'Medley Song #{n} Cleared! +1 Heart · Next at {spd}',
    medleyFailTitle: 'MEDLEY MARATHON',
    medleyFailSub: 'Cleared {n} tracks · Max {combo} Combo',
    seriesLabel: 'YU MO · Concert Hall',
    scoreTitle: 'CONCERT TICKET',
    scoreSub: 'YU MO SOUND LAB · LIVE SUSTAIN JUDGE',
    beatFmt: function (pct) { return 'Timing & sustain beat ~' + pct + '% of players'; },
    practiceBeat: 'Wait Mode is warm-up. Switch to Beat 1.0x+ for Stars, S+ & Ranks!',
    slowBeat: '0.75x warm-up earns no Stars. Try 1.0x, 1.25x or Ghost Pro!',
    failBeat: 'Hit 60%+ accuracy to earn Notes and Mastery Stars. Try again!',
    medleyZeroBeat: 'Out of hearts on Track #1. Warm up and push your Medley streak!',
    strayLabel: 'OFF',
    sbProgressFmt: function (sp, total, stars, maxStars) {
      return 'Mastery: ' + stars + ' / ' + maxStars + '★ · S+ ' + sp + ' / ' + total + ' tracks';
    },
    coinFmt: function (n) { return 'Notes ' + n; },
    rankPillFmt: function (rk, st, maxSt) { return rk + ' · ' + st + '/' + maxSt + '★'; },
    dailyHookOpenFmt: function (st) {
      return 'Daily Open (+90 Notes) · ' + st + 'd Streak · 3d +180 / 7d +420';
    },
    dailyHookDoneFmt: function (st) {
      var to3 = st < 3 ? (3 - st) : 0;
      var to7 = 7 - (st % 7 || 7);
      var tip = to3 > 0 ? (to3 + 'd to +180') : (to7 + 'd to +420');
      return 'Daily Cleared ✓ · ' + st + 'd Streak · ' + tip;
    },
    coinsEarnedFmt: function (earned, total, dailyB, chestB, starsGained, isNoReward) {
      if (isNoReward) return 'Warm-up / <60% grants 0 Notes (Vault ' + total + ')';
      var extra = [];
      if (starsGained > 0) extra.push('+' + starsGained + '★');
      if (chestB > 0) extra.push('Chest +' + chestB);
      else if (dailyB > 0) extra.push('Daily +' + dailyB);
      return 'Earned +' + earned + (extra.length ? (' (' + extra.join(' · ') + ')') : '') + ' · Vault ' + total;
    },
    studioTabs: { songs: '40 Songs', studio: 'Studio', bounties: 'Bounties' },
    studioSecTimbres: '5 Concert Timbres (Real-Time Acoustic Sustain)',
    studioSecStages: '4 Live Concert Hall Stages (Instant Visual Theme)',
    studioOwned: 'Equipped',
    studioEquip: 'Equip',
    studioUnlockFmt: function (c) { return 'Unlock ' + c; },
    studioLackCoins: 'Need more Notes! Clear tracks or claim Bounties.',
    studioClaimFmt: function (n) { return 'Claim +' + n; },
    studioLockedFmt: function (n) { return '+' + n + ' Notes'; },
    studioClaimed: 'Claimed',
    medleyCardTitle: 'Endless Medley Marathon (3♥ Escalating Speed)',
    medleyCardSub: 'Chain random hits back-to-back with persistent combo for 60+ chains!',
    medleyGoBtn: 'Start →',
    sharePrefix: '[Viral Piano] ',
    shareDailyPrefix: '[Viral Piano · Daily] ',
    rankPtsSuffix: ' pts',
    statAcc: 'Accuracy',
    statPerfect: 'Perfect Hits',
    statCombo: 'Max Combo',
    statMode: 'Mode',
    replayBtn: 'Play Again',
    nextRandomBtn: 'Next Viral Hit',
    openSongbookBtn: 'Swap',
    closeText: 'Close',
    songbookTitle: 'Concert Studio · 40-Hit Vault',
    diffLabels: { 1: 'Lv.1 Easy', 2: 'Lv.2 Groove', 3: 'Lv.3 Boss' },
    shareBtn: 'Share Poster',
    shareCardBtn: 'Send Poster',
    savePosterBtn: 'Save',
    savedPosterBtn: 'Saved!',
    commentImageBtn: 'Post Image Reply',
    commentDoneBtn: 'Posted!',
    postNoteBtn: 'Post Challenge',
    noteDoneBtn: 'Posted!',
    followTipText: 'Tap top-right menu to follow creator for new song drops',
    championBarFmt: function (name, sc) {
      return '#1 Virtuoso: ' + name + ' (' + sc + ' pts) · Beat the Throne!';
    },
    supporterAuraNote: 'Supporter Hall Gold Aura & Silk Zither Easter Egg Active',
    championBeatFmt: function (name, diff) {
      return 'Surpassed #1 ' + name + ' by +' + diff + ' pts! New Virtuoso!';
    },
    championGapFmt: function (name, diff) {
      return 'Only ' + diff + ' pts behind #1 ' + name + ' · One more run!';
    },
    noteTitleFmt: function (song, acc, rank) {
      var shortName = String(song || '').split(' · ')[0].trim();
      var tail = ' ' + rank + ' ' + acc + '%';
      var maxSong = Math.max(3, 20 - tail.length);
      if (shortName.length > maxSong) shortName = shortName.slice(0, maxSong);
      return (shortName + tail).slice(0, 20);
    },
    noteBodyFmt: function (song, acc, rank, combo, modeLabel) {
      return 'Hit ' + acc + '% (' + rank + ', ' + combo + ' combo) on ' + song + ' (' + modeLabel + ') in Viral Piano with live full-band groove & key sustains! Can you beat it?';
    },
    posterBrand: 'VIRAL PIANO · CONCERT SCORECARD',
    posterDuelBrand: 'VIRAL PIANO · 1V1 DUEL TICKET',
    posterTrackFmt: function (numStr, mode, isDaily) {
      return (isDaily ? 'GLOBAL DAILY HIT #' : 'CONCERT TRACK #') + numStr + ' · ' + mode;
    },
    posterFooter: 'Viral Piano · 40 Viral Drops · Full-Band Sustain',
    duelBtnOnline: '1v1 Duel',
    duelBtnCode: 'Track PK',
    duelSubOffline: 'Zero-Code Sync · Daily Hit & Fixed Track #01-40 PK',
    duelMe: 'You',
    duelBotNames: ['Velvet Keys · Kai', 'Vienna Pro · Clara', 'Midnight Synth · Leo', 'Turbo Chords · Mia'],
    duelEven: 'EVEN',
    duelLeadFmt: function (d) { return 'LEAD +' + d; },
    duelTrailFmt: function (d) { return 'CHASE -' + d; },
    duelWin: 'DUEL VICTORY!',
    duelDraw: 'PHOTO FINISH DRAW',
    duelLose: 'CLOSE DEFEAT',
    duelCodeWin: 'TRACK DUEL VICTORY!',
    duelCodeLoseFmt: function (diff) { return 'SHORT BY ' + diff + ' PTS'; },
    duelEmotes: { clap: 'Clean!', fire: 'Blazing!', taunt: 'Bring it!', gg: 'Respect!' },
    duelQuickStatus: 'Matching live pianist (2.5s smart backfill)...',
    duelBotMatchedFmt: function (name) { return 'Matched with ' + name + '! Countdown starting!'; },
    duelRoomWaitFmt: function (code) { return 'Room [' + code + '] open! Share code or link with a friend.'; },
    duelRoomJoinedFmt: function (code) { return 'Joined Room [' + code + ']. Waiting for host to start.'; },
    duelRoomReady: 'Both pianists ready! Tap Sync Start Duel!',
    duelWaitOpponent: 'Finished! Waiting for rival final beats...',
    duelRematchBtn: 'Rematch 1v1',
    duelRematchSent: 'Rematch invite sent! Waiting for rival...',
    duelRematchOffer: 'Rival wants a Rematch! Tap Rematch 1v1 now!',
    duelTrackTargetFmt: function (numStr, song, spd, opName, targetScore) {
      return 'Track #' + numStr + ' ' + song + ' (' + spd + ') · vs ' + opName + ' (' + targetScore + ' pts)';
    },
    copiedBtn: 'Long-press dare box above or save poster!',
    rankBtn: 'Ranks',
    rankTitle: 'Weekly Virtuoso Leaderboard',
    rankMyPrefix: 'My Rank: ',
    rankLoading: 'Loading ranks...',
    rankEmpty: 'No scores yet this week. Claim #1!',
    rankNotPart: 'Unranked',
    rankNoScore: 'No score yet',
    rankOverLimit: 'Outside top 500',
    rankPending: 'Pending',
    rankRetry: 'Leaderboard busy, try again shortly',
    rankAnon: 'Mystery Pianist',
    rewardBtn: 'Tip Creator',
    rewardDone: 'Thank you!',
    judges: {
      perfect: 'PERFECT',
      great: 'GREAT',
      good: 'GOOD',
      miss: 'MISS',
      stray: 'OFF KEY',
      holdPerfect: 'HOLD PERFECT',
      holdGood: 'HOLD CLEAR',
      holdEarly: 'EARLY RELEASE'
    },
    verdicts: {
      sp: {
        rank: 'S+',
        stamp: 'VIRTUOSO',
        gold: true,
        text: 'Unreal touch & sustain! You turned a phone keyboard into a grand hall!',
        dare: 'Hit {acc}% (S+) with real key sustains on {song}. Beat my score or coffee is on you!'
      },
      s: {
        rank: 'S',
        stamp: 'HEADLINER',
        gold: true,
        text: 'Silky timing and clean sustained holds! That chorus sounded concert-ready!',
        dare: 'Dropped {acc}% on {song}. Dare you to beat it on 1.25x or Ghost Pro!'
      },
      a: {
        rank: 'A',
        stamp: 'GROOVE PRO',
        gold: false,
        text: 'You caught the vibe! Hold those long glowing ribbons all the way for 95%+!',
        dare: '{song} got me at {acc}%! Think you can hold every long note cleanly?'
      },
      b: {
        rank: 'B',
        stamp: 'JAZZ REBEL',
        gold: false,
        text: 'Bold improvisation! Try Wait Mode to feel every hold bar in 30 seconds!',
        dare: '{song} humbled me at {acc}%. Send this to a friend who thinks they got rhythm!'
      },
      practice: {
        rank: 'OK',
        stamp: 'WARM-UP',
        gold: false,
        text: 'Melody & holds locked in! Switch to Beat Mode 1.0x+ to claim Stars & S+!',
        dare: 'Just rehearsed {song} in Wait Mode, switching to Beat Mode for S+ next!'
      }
    }
  };
})(window);
