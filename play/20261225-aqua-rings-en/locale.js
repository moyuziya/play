window.AQUA_LOCALE = {
  lang: "en",
  title: "Aqua Rings",
  coachFmt: function (rings, sec) { return "Soft tap to aim · Mash to surge (" + rings + " rings)"; },
  pumpLeft: "LEFT JET",
  pumpRight: "RIGHT JET",
  shellPrefix: "Shell: ",
  vaultBtn: "30 Stages",
  jetBtn: "Jets",
  modeDailyBtn: "Daily",
  modeEndlessBtn: "Endless",
  modeBossBtn: "#1 Boss",
  modePvpBtn: "1v1/2P",
  cashOutBtn: "Cash Out",
  clearedBadge: "CLEARED",
  settledBadge: "SETTLED",
  timeUpBadge: "TIME UP",
  comboPop: "COMBO!",
  lanternBlessPop: "LUCKY +5",
  lanternBlessToast: "Lucky Lantern! +5 Pearls!",
  stageRingUnit: " Rings",
  waveUnit: " Waves",
  waveUnitSingle: " Wave",
  colon: ": ",
  rankKickerFmt: function (rk, st, maxSt, coins) { return rk + " · " + st + "/" + maxSt + "★ · Pearls " + coins; },
  dailyHookOpenFmt: function (st) { return "Daily 30s (+90) · " + st + "d Streak · 3d+180 / 7d+420"; },
  dailyHookDoneFmt: function (st) {
    var to3 = st < 3 ? (3 - st) : 0;
    var to7 = 7 - (st % 7);
    var tip = to3 > 0 ? (to3 + "d to +180") : (to7 + "d to +420");
    return "Daily 30s Cleared ✓ · " + st + "d Streak · " + tip;
  },
  coinsEarnedFmt: function (earned, total, dailyB, chestB, starsGained, reason) {
    if (reason === "endless_zero") return "Clear 1+ Endless wave to bank Pearls (Vault " + total + ")";
    if (reason === "stage_fail") return "Clear all rings for Stage Stars & Pearls (Vault " + total + ")";
    if (reason === "boss_fail") return "No Pearls banked on Boss loss (Vault " + total + ")";
    if (reason === "min_rings") return "Hook 3+ rings to earn Pearls (Vault " + total + ")";
    var extra = [];
    if (starsGained > 0) extra.push("+" + starsGained + "★");
    if (chestB > 0) extra.push("Chest +" + chestB);
    else if (dailyB > 0) extra.push("Daily +" + dailyB);
    return "Earned +" + earned + " Pearls" + (extra.length ? (" (" + extra.join(" · ") + ")") : "") + " · Vault " + total;
  },
  vaultTitle: "Deep-Sea Vault · 30 Stages",
  vaultTabs: { stages: "30 Stages", gear: "Gear & Jets", bounties: "20 Bounties" },
  vaultGearShellsTab: "7 Shells",
  vaultGearRingsTab: "5 Rings",
  vaultGearJetTab: "Lv.5 Jets",
  vaultGearTrailsTab: "Trails",
  vaultSecShells: "7 Retro Shells (incl. Lunar Koi Pond · Safe Preview)",
  vaultSecRings: "5 Translucent Ring Sets (Instant Apply)",
  vaultSecJet: "Hydro Jet Upgrades (Daily & Online 1v1 stay stock Lv.0)",
  vaultSecTrails: "3 Mastery Jet Trails (Star-Gated · Poster Sovereign Crest)",
  vaultProgressFmt: function (st, maxSt, done, total) { return "Abyss Stars: " + st + "/" + maxSt + "★ · Stages " + done + "/" + total; },
  vaultOwned: "Equipped",
  vaultEquip: "Equip",
  vaultUnlockFmt: function (c) { return "Unlock " + c; },
  vaultNeedStarsFmt: function (n) { return "Need " + n + "★"; },
  vaultAudition: "Hear",
  vaultUpgradeFmt: function (c) { return "Upgrade " + c; },
  vaultUpgraded: "Owned",
  vaultMaxed: "MAX LV",
  vaultClaimFmt: function (n) { return "Claim +" + n; },
  vaultLockedFmt: function (n) { return "+" + n + " Pearls"; },
  vaultClaimed: "Claimed",
  vaultPlayPrefix: "Play ",
  pvpBannerTitle: "2P Water-Jet Brawl (First to 5 Wins)",
  pvpBannerSub: "Shared tank! Gold = 2 pts, lane-blast rivals off pegs & fire Foam Blast!",
  pvpGoBtn: "Duel →",
  bossBannerTitle: "Rank #1 Boss Arena (Async Rival)",
  bossBannerSubFmt: function (name, targetSec) { return "Champ " + name + " (" + targetSec + "s) fires counter-waves & foam!"; },
  bossGoBtn: "Fight →",
  bossDefaultName: "Abyss Monarch",
  bossHdrShort: "#1 Boss",
  bossBannerNameFmt: function (name, ghostDone, total) { return "#1 " + name + " · Pace " + ghostDone + "/" + total; },
  bossTargetFmt: function (sec) { return "Limit " + sec + "s"; },
  bossCoachFmt: function (name, rings) { return "Beat the Boss! Hook all " + rings + " rings first!"; },
  bossWaveToast: function (name) { return name + " fired foam! Tap bubbles to pop!"; },
  bossFollowBonusToast: "Fan perk active: +1.5s head start!",
  bossWinToast: "You dethroned Rank #1! The Deep-Sea Crown is yours!",
  bossWinStamp: "NEW #1 CROWN",
  bossLoseStamp: "BOSS HELD",
  bossLoseVerdict: function (name, left) { return "Only " + left + " ring(s) shy of toppling " + name + "! Upgrade jets & rematch!"; },
  bossWinDare: function (name, sec) { return "Dodged Foam Blasts & dethroned #1 " + name + " in " + sec + "s! Your turn!"; },
  bossLoseDare: function (name, rings, total) { return "Hooked " + rings + "/" + total + " rings against #1 " + name + ". Think you can take the crown?"; },
  endlessBannerTitle: "Endless Deep-Sea Ladder (3♥ Faster Waves)",
  endlessBannerSub: "Cycle 6 diorama tanks! Wave 10+ mutators, Gold +1.5s & clear heals +1♥!",
  endlessGoBtn: "Dive →",
  endlessWaveHdrFmt: function (w, worldName) { return "Wave " + w + " · " + worldName; },
  endlessWaveClearToast: function (w, healed) { return "Wave #" + w + " Cleared!" + (healed ? " Gold +1♥!" : "") + " Next wave!"; },
  endlessWaveFailToast: function (hearts) { return "Time up! -1♥ (" + hearts + "♥ left) Retry wave!"; },
  dailyHdrFmt: function (shellShort) { return "Daily · " + shellShort; },
  stageHdrFmt: function (num, name) { return "Stage " + num + " · " + name; },
  dailyToast: "Loaded Today's Fair Global 30s Sprint!",
  endlessToast: "Endless Ladder live! 3 Hearts on the line!",
  stageToastFmt: function (num, name) { return "Diving Stage " + num + ": " + name; },
  jetUpgradedToast: function (lv) { return "Hydro Jets upgraded to Lv." + lv + "! Feel the lift!"; },
  trailEquippedToast: function (name) { return "Equipped Mastery Trail: " + name; },
  hazardCurrent: "CROSS CURRENT",
  hazardMoving: "MOVING PEGS",
  hazardBumper: "CORAL BUMPERS",
  mechTidal: "TIDAL SHIFT",
  mechGeyser: "THERMAL GEYSER",
  mechJelly: "JELLY BOUNCE",
  mechClamshell: "PEARL SHIELD",
  pvp: {
    exitBtn: "Exit",
    exitConfirmBtn: "Sure?",
    exitConfirmToast: "Tap 'Sure?' again to leave 2P match",
    p1Tag: "BLUE",
    p2Tag: "RED",
    p1Left: "BLUE L",
    p1Right: "BLUE R",
    p2Left: "RED L",
    p2Right: "RED R",
    sabChargeFmt: function (pct) { return pct >= 100 ? "FOAM READY!" : ("VALVE " + pct + "%"); },
    coach: "First to 5 wins! Gold = 2 pts · Full Valve = Foam Blast!",
    stealPop: "KNOCKED OFF!",
    stealToast: function (who) { return who + " lane-blasted a rival ring off the peg!"; },
    sabToast: function (who) { return who + " fired Foam Blast! Tap bubbles to pop!"; },
    otToast: "OVERTIME! Next locked ring wins instantly!",
    goldScorePop: "+2 GOLD!",
    scorePop: "+1 PT!",
    winBlueHeadline: "Blue rules the tank!",
    winRedHeadline: "Red takes the crown!",
    drawHeadline: "Dead even splash duel!",
    winBlueBeat: function (diff) { return diff >= 3 ? "Blue dominated the match" : "Blue clutched the win"; },
    winRedBeat: function (diff) { return diff >= 3 ? "Red dominated the match" : "Red clutched the win"; },
    drawBeat: "Tie game at the buzzer",
    stampSabotage: "FOAM MENACE",
    stampDuel: "SPLASH DUEL",
    betsFmt: function (loser, winner) {
      return [
        "Stakes: " + loser + " buys " + winner + " an iced latte or boba!",
        "Stakes: " + loser + " handles tonight's dishes, no excuses!",
        "Stakes: " + loser + " buys " + winner + " dessert next hangout!",
        "Stakes: " + loser + " owes " + winner + " full Water-Toy Legend bragging rights!"
      ];
    },
    drawBet: "Stakes: Tie game! Rematch right now to settle who buys coffee!"
  },
  copyBtn: "Share 3:4 Poster",
  copyHighBtn: "Share 3:4 Record",
  copyEndlessBtn: "Share 3:4 Streak",
  copyPvpBtn: "Share 2P Poster",
  copiedBtn: "Long-press or right-click the 3:4 poster to save & share!",
  shareCardBtn: "Share Poster",
  hostShareBtn: "Share 3:4 Poster",
  growth: {
    commentBtn: "Post to Comments",
    noteBtn: "Challenge Post",
    saveBtn: "Save",
    followTip: "Enjoying Aqua Rings? Tap ··· to follow for new shells & daily games",
    commentOk: "3:4 scorecard attached, ready to comment!",
    commentSavedFallback: "3:4 scorecard ready! Drop it in the comments!",
    noteOk: "Challenge post ready with your 3:4 scorecard!",
    noteSavedFallback: "3:4 scorecard ready! Share your challenge below!",
    shareOk: "3:4 scorecard poster shared!",
    saveOk: "3:4 HD scorecard saved to album!",
    saveFail: "Long-press or right-click the 3:4 poster to save & share!",
    cloudSynced: "Cloud save synced across devices ✓",
    posterTitle: "AQUA RINGS · COLLECTOR SCORECARD",
    posterSub: "30 Underwater Stages · 2P Water-Jet Brawl · Real Hydro Physics",
    posterStarsLbl: "ABYSS STARS",
    posterShellsLbl: "SHELL VAULT",
    posterStreakLbl: "DAILY STREAK",
    posterDetailLbl: "HYDRO STATS",
    posterStreakVal: function (d, coins) { return d + "d Streak · " + coins + " Pearls"; },
    posterShellsVal: function (owned, total, name) { return owned + "/" + total + " · " + name; },
    posterSeal: "YU MO AI LAB · AQUA RINGS COLLECTOR EDITION",
    makeNoteTitle: function (mode, cleared, rings, used, waves) {
      if (mode === "pvp") return "2P Aqua Brawl Card!";
      if (mode === "online") return cleared ? "Won Online 1v1!" : "Online 1v1 Rematch!";
      if (mode === "boss") return cleared ? "Dethroned #1 Boss!" : "Close vs #1 Boss!";
      if (mode === "endless") return (waves || 0) + " Endless Waves!";
      if (cleared) return used.toFixed(1) + "s Aqua Clear!";
      return rings + " Rings Aqua Run!";
    }
  },
  multi: {
    sameSeedLabel: "SHARED BOARD",
    resEnterBtn: "Modes",
    offlineArenaTitle: "Shared Board · 2P Brawl",
    offlineModeBtn: "2P/Board",
    shortDaily: function (dayStr) { return "Daily · " + dayStr; },
    shortStage: function (num, name) { return "Stage #" + num + " · " + name; },
    shortBoss: function (name) { return "#1 Arena · " + name; },
    shortEndless: function (w) { return "Endless Wave " + (w || 1); },
    shortPvp: "Local 2P Brawl",
    posterDailyStamp: function (dayStr) { return "GLOBAL DAILY BOARD · " + dayStr + " · FAIR STOCK JETS"; },
    posterStageStamp: function (num, name) { return "STAGE #" + num + " · " + name + " (Fixed Board)"; },
    posterBossStamp: function (name) { return "RANK #1 ARENA · vs " + name; },
    posterOnlineStamp: function (name) { return "LIVE ONLINE 1v1 · vs " + name + " (Fair Stock)"; },
    posterEndlessStamp: function (w) { return "ENDLESS LADDER · WAVE " + (w || 1); },
    posterPvpStamp: "FACE-TO-FACE 2P · FIRST TO 5 BRAWL",
    hdrOnline: "Online 1v1",
    oppBannerFmt: function (name, done, total) { return "Rival " + name + " · " + done + "/" + total; },
    sabMeterFmt: function (rem) { return rem + " rings to Sabotage!"; },
    sabFiredToast: function (isFoam) { return isFoam ? "3-Ring Streak! Sent Rainbow Foam to rival!" : "3-Ring Streak! Sent Cross-Turbulence to rival!"; },
    sabRecvToast: function (isFoam) { return isFoam ? "Rival sent Rainbow Foam! Tap to pop!" : "Rival fired Muddy Turbulence! Hold steady!"; },
    sabPopFoam: "SENT FOAM!",
    sabPopTurb: "SENT WAVE!",
    onlineCoach: "Fair Stock Online 1v1! Hook 3 rings to sabotage your rival!",
    seriesOnline: function (name) { return "Online 1v1 · vs " + name; },
    brandOnline: "ONLINE 1v1 BRAWL CARD",
    winOnlineStamp: "ONLINE KING",
    loseOnlineStamp: "REMATCH TIME",
    drawOnlineStamp: "DEAD EVEN",
    onlineWinText: function (name, sec) { return "Beat " + name + " on the mirror tank in " + sec + "s!"; },
    onlineLoseText: function (name, oppHooks, total) { return name + " hit " + oppHooks + "/" + total + " rings first. Hit Rematch!"; },
    onlineWinDare: function (name, sabs) { return "Blasted " + name + " with " + sabs + " sabotage wave(s)! Who wants next?"; },
    onlineLoseDare: function (name) { return name + " foamed my screen! Race today's Daily Board to avenge me!"; },
    rematchWaitBtn: "Waiting...",
    rematchOfferToast: "Rival wants a Rematch! Tap Play Again to start!",
    rematchLeaveBtn: "Leave",
    quickWaitStatus: "Finding a live rival...",
    roomWaitStatus: "Room open! Share the 4-char code or link to race live!",
    joiningStatus: "Joining friend's room...",
    botName: "WaveRider AI",
    botMatchedToast: "Matched with WaveRider AI on mirror board! GO!",
    fallbackToast: "Live room busy, launched instant mirror-board duel!",
    oppLeftToast: "Rival left! WaveRider AI stepped in to finish the race!",
    onlineWaitLeftToast: "Connection dropped. Wait cancelled, retry anytime.",
    onlineRematchLeftToast: "Rival left the room. Tap Play Again for a new duel or Leave.",
    keypadRoomTitle: "Enter 4-Char Room Code",
    keypadInvalidRoom: "Enter a full 4-character room code",
    emotes: { cool: "Easy!", foam: "Eat Foam!", panic: "Help!", fire: "Rematch!" },
    makeOnlineShareText: function (won, oppName, used, hooks, total, dayStr) {
      return "[Aqua Rings Online 1v1] " + (won ? ("Beat " + oppName + " in " + used.toFixed(2) + "s") : ("Lost to " + oppName + " (" + hooks + "/" + total + ")")) + "! Race the " + dayStr + " Global Daily Board!";
    }
  },
  rankBtn: "Rank",
  rewardBtn: "Tip",
  rewardDone: "Thanks!",
  rankTitle: "Weekly Aqua Speedrun",
  rankLoading: "Loading leaderboard...",
  rankPending: "Syncing rank...",
  rankRetry: "Leaderboard busy, try again shortly",
  rankEmpty: "No runs yet this week. Claim #1!",
  rankMyPrefix: "Your Rank: ",
  rankOverLimit: "500+",
  rankNoScore: "No score yet",
  rankNotPart: "Unranked",
  rankAnon: "Diver",
  pbNewFmt: function (sec) { return "NEW BEST! Fastest Clear " + sec + "s"; },
  pbEndlessNewFmt: function (w) { return "NEW BEST! Endless Streak " + w + (w === 1 ? " Wave" : " Waves"); },
  pbEndlessKeepFmt: function (w) { return "Endless Best: " + w + (w === 1 ? " Wave" : " Waves"); },
  formatRankScore: function (sc) {
    var n = Number(sc || 0);
    if (n >= 1000) {
      var sec = Math.max(1.0, 30.0 - (n - 1000) / 100.0);
      return sec.toFixed(2) + "s Clear";
    }
    return Math.round(n / 100) + "/8 Rings";
  },
  ringToast: function (count, total, isGold, isCombo, isEndless) {
    if (count >= total) return total + "/" + total + " FULL CLEAR!";
    if (isGold) return isEndless ? ("GOLD +1.5s! Clear heals +1♥ (" + count + "/" + total + ")") : ("GOLD -1.00s! (" + count + "/" + total + ")");
    if (isCombo) return "DOUBLE HOOK! (" + count + "/" + total + ")";
    if (count === total - 1) return "FINAL RING! TAP SOFTLY! (" + count + "/" + total + ")";
    return "HOOKED! (" + count + "/" + total + ")";
  },
  result: {
    seriesDaily: function (dayStr) { return "Aqua Collector · Daily " + dayStr; },
    seriesStage: function (num, stars) { return "Aqua Collector · Stage " + num + " " + stars; },
    seriesEndless: function (w, best) { return "Endless · " + w + (w === 1 ? " Wave" : " Waves") + " (Best " + best + ")"; },
    seriesPvp: function () { return "2P Split-Tank · Hydro Brawl"; },
    seriesBoss: function (name) { return "Rank #1 Arena · vs " + name; },
    brand: "AQUA SPEEDRUN CARD",
    brandEndless: "ENDLESS LADDER CARD",
    brandPvp: "2P SPLASH VERDICT",
    brandBoss: "CHAMPION ARENA CARD",
    sub: "90s Retro Handheld · Hydro Physics",
    clearedLabel: "CLEAR TIME",
    partialLabel: "RINGS HOOKED",
    endlessLabel: "WAVES CLEARED",
    pvpLabel: "BLUE vs RED",
    statRings: "Rings Hooked",
    statPumps: "Jet Pumps",
    statPace: "Hydro Nozzle",
    statPvpSteals: "Peg Knock-Offs",
    statPvpSabs: "Foam Blasts",
    statBossTarget: "Boss Clear Limit",
    dailyFairJet: "Stock Lv.0 (Fair)",
    statGold: "Gold Ring Bonus",
    statGoldEndless: "Gold Ring Bonus",
    goldHit: "Hooked (-1.00s)",
    goldHitEndless: "Hooked (+1.5s / +1♥)",
    goldMiss: "Missed",
    pumpsUnit: "x",
    countUnit: "",
    replayBtn: "Play Again",
    nextStageBtn: "Next Stage →",
    switchShellBtn: "Shell",
    vaultBtn: "Vault",
    beatFmt: function (pct) { return "Faster than ~" + pct + "% of divers"; },
    makeShareText: function (cleared, rings, total, used, pumps, stamp, modeLabel, isEndless, waves, totalRunRings) {
      if (isEndless) {
        var w = waves || 0;
        return "[Aqua Rings] Endless Ladder: cleared " + w + (w === 1 ? " wave" : " waves") + " (" + (totalRunRings || 0) + " rings, " + stamp + ")! Beat my streak or coffee's on you!";
      }
      if (cleared) {
        return "[Aqua Rings] " + modeLabel + " cleared " + rings + "/" + total + " in " + used.toFixed(2) + "s (" + stamp + ", " + pumps + " pumps)! Beat my time or coffee's on you!";
      }
      return "[Aqua Rings] " + modeLabel + " hooked " + rings + "/" + total + " (" + stamp + "). That last ring broke my brain!";
    },
    makePvpShareText: function (winnerLabel, p1Score, p2Score, steals, betLine) {
      return "[Aqua Rings 2P Brawl] " + winnerLabel + " (Blue " + p1Score + ":" + p2Score + " Red, " + steals + " knock-offs)! " + betLine;
    },
    makeBossShareText: function (won, bossName, used, rings, total) {
      if (won) return "[Aqua Rings] Dodged Foam Blasts & dethroned #1 " + bossName + " in " + used.toFixed(2) + "s! Who dares challenge next?";
      return "[Aqua Rings] Battled #1 " + bossName + " and hooked " + rings + "/" + total + " rings before the foam got me!";
    },
    verdict: function (cleared, rings, total, elapsed, pumps, isEndless, waves) {
      if (isEndless) {
        var wLbl = waves === 1 ? "wave" : "waves";
        if (waves >= 5) return { stamp: "ABYSS RING GOD", gold: true, text: "Cleared " + waves + " Endless " + wLbl + " straight! Master of the vortex.", dare: "I cleared " + waves + " Endless " + wLbl + ". Beat it or coffee's on you." };
        if (waves >= 1) return { stamp: "VORTEX DIVER", gold: true, text: "Cleared " + waves + " " + wLbl + "! Upgrade Hydro Jets in the Vault to go deeper.", dare: "Cleared " + waves + " Endless " + wLbl + "! Think you can beat my streak?" };
        return { stamp: "DEEP ROOKIE", gold: false, text: "Rough cross-currents! Upgrade your Hydro Jet nozzle and dive back in.", dare: "This 90s water toy just humbled me. Your turn." };
      }
      if (cleared && elapsed <= 14.0) {
        return { stamp: "90s RING LEGEND", gold: true, text: elapsed.toFixed(2) + "s clear! Definitely broke three of these as a kid.", dare: "Cleared " + total + "/" + total + " in " + elapsed.toFixed(2) + "s. Beat it or coffee's on you." };
      }
      if (cleared) {
        return { stamp: "BUBBLE MASTER", gold: true, text: rings + "/" + total + " locked in! Did that last ring make you sweat?", dare: "Full clear in " + elapsed.toFixed(2) + "s! Drop your time below." };
      }
      if (rings >= Math.ceil(total * 0.6)) {
        return { stamp: "SO CLOSE", gold: false, text: (total - rings) + " ring(s) floated right off the peg tip. Pure 90s rage.", dare: "Hooked " + rings + "/" + total + " (" + pumps + " pumps). Bet you can't clear it!" };
      }
      return { stamp: "TURBO MASHER", gold: false, text: pumps + " frantic pumps and every ring went dancing. Try gentle taps!", dare: "Only hooked " + rings + "/" + total + ". This water toy still wins." };
    }
  }
};
