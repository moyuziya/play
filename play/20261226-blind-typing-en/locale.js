(function (global) {
  'use strict';

  global.BLIND_LOCALE = {
    lang: 'en',
    appTitle: 'Blind Keycaps',
    appSub: 'Custom Blank Keycap Atelier',
    dailyBtn: 'Daily 5',
    labBtn: 'Lab',
    duelBtn: '2P Duel',
    sandboxBtn: 'Sound Test',
    hotBtn: '2027 Viral',
    endlessBtn: 'Endless',
    scoreLabel: 'Score',
    roundLabel: 'Word',
    soundPrefix: 'Sw',
    mode26: 'QWERTY ⇄',
    mode9: 'T9 9-Key ⇄',
    switchTo9: '2P Blind Duel →',
    switchTo26: '2P Blind Duel →',
    deskPanelTitle: 'Custom Keycap Studio',
    deskPanelSub: 'Live Acoustic Rig · Lifetime 26-Key Heatmap',
    deskAuditionBtn: 'Audition Switch',
    deskQuickTitle: 'Quick Battle & Atelier Modes',
    switchMode26: 'Try QWERTY',
    switchMode9: 'Try T9',
    changeWordBtn: 'Skip Word',
    dailyLockBtn: 'Retry Word',
    endlessRetryBtn: 'Restart Run',
    endlessCashOutBtn: 'Cash Out',
    nextWordBtn: 'Next Word →',
    viewReportBtn: 'View Lab Receipt →',
    backToType: 'Back to Typing',
    closeText: 'Close',
    bkspLabel: 'Del',
    legendHit: 'Exact',
    legendNear: '1 Key Off',
    legendFar: 'Way Off',
    legendMiss: 'Missed',
    legendHoming26: 'F/J Bars',
    legendHoming9: '5 Bump',
    typedRowLabel: 'You',
    correctRowLabel: 'Key',
    meta26Fmt: function (done, total) { return 'QWERTY (no spaces) · ' + done + '/' + total; },
    meta9Fmt:  function (done, total) { return 'T9 · 1 tap/letter · ' + done + '/' + total; },
    deltaPerfect: function (pts) { return 'Flawless +' + pts; },
    deltaGood:    function (pts) { return 'Close +' + pts; },
    deltaBad:     function (pts) { return 'Wrecked ' + pts; },
    roastPerfect: '100% Surgical! Your thumbs have built-in GPS!',
    roastAlmost:  'So close! Just one keycap away from perfection!',
    roastSharp:   'Clean muscle memory! Only one or two tiny slips!',
    roastDriftR:  'Thumb drift alert: you drifted 1 key to the RIGHT!',
    roastDriftL:  'Thumb drift alert: you drifted 1 key to the LEFT!',
    roastChaos:   'Pure alien Morse code! Your muscle memory lied!',
    rankPillFmt: function (rk, st, maxSt) { return rk + ' · ' + st + '/' + maxSt + '★'; },
    capsFmt: function (n) { return 'Caps ' + n; },
    dailyHookOpenFmt: function (st) { return 'Daily 5 Open (90+ Caps) · ' + st + 'd Streak · 3d +180 / 7d +420'; },
    dailyHookDoneFmt: function (st) {
      var to3 = st < 3 ? (3 - st) : 0;
      var to7 = 7 - (st % 7);
      var tip = to3 > 0 ? (to3 + 'd to +180') : (to7 + 'd to +420');
      return 'Daily 5 Cleared ✓ · ' + st + 'd Streak · ' + tip;
    },
    capsEarnedFmt: function (earned, total, dailyB, chestB, starsGained, reason) {
      if (reason === 'endless_zero') return 'Clear 1+ word at 70%+ to earn Caps (Vault ' + total + ')';
      if (reason === 'low_acc') return 'Hit 60%+ accuracy to earn Caps & Stars (Vault ' + total + ')';
      var extra = [];
      if (starsGained > 0) extra.push('+' + starsGained + '★');
      if (chestB > 0) extra.push('Chest +' + chestB);
      else if (dailyB > 0) extra.push('Daily +' + dailyB);
      if (reason === 'phys_kbd') extra.push('PC Practice');
      return 'Earned +' + earned + ' Caps' + (extra.length ? (' (' + extra.join(' · ') + ')') : '') + ' · Vault ' + total;
    },
    labTitle: 'Custom Keycap Lab · 11 Chapters',
    labTabs: { chapters: '11 Chapters', gear: 'Caps & Switches', bounties: '20 Bounties' },
    labGearThemesTab: '12 Themes',
    labGearSwitchesTab: '12 Sw × 3 Plates',
    labSecThemes: '12 Custom Keycap & Chassis Themes (Instant Apply)',
    labSecPlates: 'Mounting Plate Acoustics (3 Plates × 12 Switches = 36 Sounds)',
    labSecSwitches: '12 Procedural Mechanical Switches (Split Key-Down & Rebound)',
    labOwned: 'Equipped',
    labEquip: 'Equip',
    labUnlockFmt: function (c) { return 'Unlock ' + c; },
    labLackCaps: 'Need more Caps! Clear chapters or claim Bounties.',
    labClaimFmt: function (n) { return 'Claim +' + n; },
    labLockedFmt: function (n) { return '+' + n + ' Caps'; },
    labClaimed: 'Claimed',
    labChapterGoPrefix: 'Play ',
    labProgressFmt: function (st, maxSt, chDone, totalCh) { return 'Mastery: ' + st + '/' + maxSt + '★ · Chapters ' + chDone + '/' + totalCh; },
    labMode26Tab: '26-Key QWERTY',
    labMode9Tab: '9-Key Retro T9',
    endlessBannerTitle: 'Endless Survival Ladder (3♥ Rising Heat)',
    endlessBannerSub: 'Below 70% loses 1 Heart; 100% flawless heals +1 Heart!',
    endlessGoBtn: 'Start →',
    endlessTitle: 'ENDLESS SURVIVAL RECEIPT',
    endlessSubFmt: function (n, best) { return 'Cleared ' + n + ' words · Best ' + best + ' words'; },
    endlessZeroBeat: 'Lost hearts on Word #1. Warm up and push your Endless streak!',
    muteOn: 'Muted',
    muteOff: 'Mute',
    seriesLabel: 'YU MO · Custom Keycap Lab',
    reportTitle: 'Blind Typing Lab Receipt',
    reportSub: 'YU MO Keycap Lab · Geometric Drift Scan',
    statScore: 'Score',
    statSpeed: 'Keys / Sec',
    statPerfect: 'Flawless',
    statEndlessCleared: 'Cleared',
    pbNewFmt: function (pb) { return 'NEW BEST! Personal High ' + pb + '%'; },
    pbKeepFmt: function (pb) { return 'Personal Best: ' + pb + '%'; },
    pbEndlessNewFmt: function (n) { return 'NEW BEST! Endless Streak ' + n + ' words'; },
    pbEndlessKeepFmt: function (n) { return 'Endless Best: ' + n + ' words'; },
    physKbdNote: 'Hardware keyboard run (Lab unlocks work; touch runs rank on board)',
    driftPerfect: 'Pinpoint precision! Your thumbs hit dead-center on blank PBT.',
    driftRight:   'Drift Scan: your hits lean RIGHT by ~{v} keys. Aim slightly left!',
    driftLeft:    'Drift Scan: your hits lean LEFT by ~{v} keys. Aim slightly right!',
    driftCenter:  'Drift Scan: horizontal balance is solid. Misses came from row jumps!',
    worstBlunderFmt: function (word, typed, acc) {
      return 'Worst Blunder: "' + word + '" -> ' + typed + ' (' + acc + '%)';
    },
    worstFlawlessText: 'Flawless Run Specimen: zero typos from start to finish!',
    bossBarFmt: function (name, score, note) {
      return '#1 Rival ' + name + ' · Power ' + score + (note ? (' · ' + note) : '');
    },
    bossBeatBannerFmt: function (myPower, bossPower) {
      return 'CROWN CLAIMED! Power ' + myPower + ' beat #1 (' + bossPower + ')!';
    },
    bossTrailFmt: function (myPower, bossPower) {
      return 'Power ' + myPower + ' · ' + Math.max(1, bossPower - myPower) + ' pts behind #1 (' + bossPower + ')';
    },
    myNewBossName: 'You (#1)',
    modNobkspBadge: 'NO-BACKSPACE PURIST',
    modBlitzBadgeFmt: function (sec) { return 'SPEED BLITZ · ' + sec + 's LEFT'; },
    modFlashBadge: 'FLASH MEMORY · FADES IN 2.2s',
    modMasterBadgeFmt: function (sec) { return 'MASTER TRIAL · NO-BKSP · ' + sec + 's'; },
    nobkspToast: 'No Backspace in this chapter! Every tap is final!',
    heatmapTitleFmt: function (weakKey, weakAcc, totalKeys) {
      return 'Lifetime 26-Key Heatmap (' + totalKeys + ' taps' + (weakKey ? (' · Weakest: ' + weakKey + ' ' + weakAcc + '%') : '') + ')';
    },
    heatmapEmpty: 'Finish any QWERTY run to light up your lifetime 26-key heatmap!',
    duelToHandoffBtn: 'Pass to P2 →',
    duelCapsEarnedFmt: function (earned, total, leftToday) {
      if (earned > 0) return '2P Duel +' + earned + ' Caps · ' + leftToday + ' rewarded left today (Vault ' + total + ')';
      if (leftToday <= 0) return 'Daily 2P Cap bonus reached (3/3) · Unlimited free rematches (Vault ' + total + ')';
      return 'Either player must hit 60%+ accuracy to earn 2P Caps (Vault ' + total + ')';
    },
    duelShareBtn: 'Share 2P Duel Receipt',
    tapsLabel: 'Taps',
    modeLabel: 'Mode',
    duelShareFmt: function (winner, p1Acc, p2Acc, p1Worst, p2Worst, penalty) {
      var tail = (p1Worst.acc === 100 && p2Worst.acc === 100)
        ? 'Both went 100% flawless!'
        : ('Toughest word: P1 "' + p1Worst.word + '" ' + p1Worst.acc + '%, P2 "' + p2Worst.word + '" ' + p2Worst.acc + '%!');
      return '2P Blind Keycaps Duel: ' + winner + ' (' + penalty + ')! P1 ' + p1Acc + '% vs P2 ' + p2Acc + '%. ' + tail;
    },
    scoreNoteFmt: function (modeName, acc, speed, swName) {
      return modeName + ' ' + acc + '% · ' + speed + ' k/s · ' + swName;
    },
    sandboxTitle: 'Free ASMR Sound Test',
    sandboxReadyWord: 'TAP FREELY TO TEST',
    sandboxMetaFmt: function (th, sw, pl, taps) {
      return th + ' × ' + sw + ' × ' + pl + ' · ' + taps + ' taps';
    },
    sandboxLeftBtn: 'Cycle Plate',
    sandboxRightBtn: 'Next Switch',
    sandboxExitBtn: 'Exit Test',
    sandboxToast: 'Free Sound Test! Tap & release to hear split down/up thock!',
    duelModalTitle: '2P Blind Typing Duel · Who Buys Boba',
    duelModalSub: 'Same 5 trending prompts. Side-by-side disaster receipt!',
    duelSplitTitle: 'Face-to-Face T9 Split Screen',
    duelSplitDesc: 'Flipped top/bottom 3×3 blank pads with huge touch targets!',
    duelRelay26Title: 'Pass-and-Play 26-Key QWERTY',
    duelRelay26Desc: 'P1 types 5 words -> secret handoff -> P2 types the same 5!',
    duelRelay9Title: 'Pass-and-Play 9-Key Retro T9',
    duelRelay9Desc: 'P1 and P2 battle on the same 5 T9 prompts for the crown!',
    duelGoBtn: 'Fight →',
    duelRoundFmt: function (cur, tot) { return 'Word ' + cur + '/' + tot; },
    duelP1Label: 'P1',
    duelP2Label: 'P2',
    duelWaitOther: 'Locked in! Waiting...',
    duelDoneFmt: function (acc, pts) { return acc + '% (+' + pts + ')'; },
    duelExitBtn: 'Exit',
    duelNextBtn: 'Next →',
    duelRelayBannerFmt: function (who) { return '[2P Relay · ' + who + ' Turn]'; },
    duelHandoffTitle: 'P1 Done · Pass Phone to P2',
    duelHandoffSub: 'P1 scores & typos are hidden. Hand over for the same 5 words!',
    duelHandoffBtn: 'I am P2, Start Typing →',
    duelWin1: 'P1 WINS!',
    duelWin2: 'P2 CLUTCHES!',
    duelDraw: 'DEAD TIE!',
    duelPenaltyP1: 'P2 BUYS BOBA',
    duelPenaltyP2: 'P1 BUYS BOBA',
    duelPenaltyDraw: 'SPLIT THE BILL',
    duelReceiptTitle: '2P Blind Duel Receipt',
    duelReceiptSubFmt: function (modeLbl) { return modeLbl + ' · Same 5 Prompts Head-to-Head'; },
    duelRematchBtn: 'Rematch 2P',
    duelBackSoloBtn: 'Back to Solo',
    stamps: [
      { min: 96, rank: 'S+', label: 'KEYCAP GOD' },
      { min: 86, rank: 'S',  label: 'TOUCH PRO' },
      { min: 72, rank: 'A',  label: 'MUSCLE MEM' },
      { min: 52, rank: 'B',  label: 'FAT THUMBS' },
      { min: 0,  rank: 'C',  label: 'ALIEN CODE' }
    ],
    shareBtn: 'Share Disaster Receipt',
    shareHighBtn: 'Share Pro Receipt',
    sharePerfBtn: 'Share 100% Flawless Run',
    shareCardBtn: 'Share Score Card',
    copiedBtn: 'Copy text above or screenshot!',
    sharedNativeDone: 'Share card opened!',
    rankBtn: 'Ranks',
    rewardBtn: 'Tip',
    rewardDone: 'Thanks!',
    replayBtn: 'Play Again',
    flipModeReplay: function (nextIsNine) { return nextIsNine ? 'Try T9' : 'Try QWERTY'; },
    rankTitle: 'Blind Keycaps · Weekly Board',
    rankMyPrefix: 'My Rank: ',
    rankLoading: 'Loading...',
    rankPending: 'Syncing rank...',
    rankRetry: 'Leaderboard busy, try again shortly',
    rankEmpty: 'Finish a 5-word test to claim #1!',
    rankNotPart: 'Unranked',
    rankOverLimit: 'Keep pushing!',
    rankNoScore: 'No score yet',
    rankAnon: 'Keycap Pro',
    rankPtsSuffix: ' pts',
    dailyToast: 'Loaded Today\'s Global 5-Word Sprint!',
    chapterToastFmt: function (name) { return 'Loaded ' + name; },
    endlessToast: 'Endless Survival live! 3 Hearts on the line!',
    plateToastFmt: function (name) { return 'Plate switched to: ' + name; },
    shareFmt: function (modeName, acc, rank, sampleWord, sampleTyped, isFlawless) {
      if (isFlawless) {
        return 'I hit ' + acc + '% FLAWLESS [' + rank + '] on Blind Keycaps (' + modeName + ')! Zero typos on blank keycaps. Can your thumbs beat me?';
      }
      return 'I scored ' + acc + '% [' + rank + '] on Blind Keycaps (' + modeName + ')! Tried blind-typing "' + sampleWord + '" and typed ' + sampleTyped + '. Can your thumbs beat me?';
    }
  };
})(window);
