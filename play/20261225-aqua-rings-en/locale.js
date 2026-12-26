window.AQUA_LOCALE = {
  lang: "en",
  title: "Aqua Rings",
  coachFmt: function (rings, sec) { return "Soft tap to aim · Mash to surge (" + rings + " rings)"; },
  pumpLeft: "LEFT JET",
  pumpRight: "RIGHT JET",
  shellPrefix: "Shell: ",
  vaultBtn: "Vault",
  jetBtn: "Jets",
  modeDailyBtn: "Daily",
  modeEndlessBtn: "Endless",
  modeBossBtn: "#1 Boss",
  modePvpBtn: "2P VS",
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
  dailyHookOpenFmt: function (st) { return "Daily 30s (+90 Pearls) · " + st + "d Streak · 3d +180 / 7d +420"; },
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
  vaultSecShells: "7 Retro Shells (incl. Lunar Koi Pond · Free Preview)",
  vaultSecRings: "5 Translucent Ring Sets (Instant Apply)",
  vaultSecJet: "Hydro Jet Upgrades (Daily stays stock for fair racing)",
  vaultProgressFmt: function (st, maxSt, done, total) { return "Abyss Stars: " + st + "/" + maxSt + "★ · Stages " + done + "/" + total; },
  vaultOwned: "Equipped",
  vaultEquip: "Equip",
  vaultUnlockFmt: function (c) { return "Unlock " + c; },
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
  endlessBannerSub: "Cycle 6 tanks! Gold ring +1.5s (clear heals +1♥). Cash out anytime!",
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
  hazardCurrent: "CROSS CURRENT",
  hazardMoving: "MOVING PEGS",
  hazardBumper: "CORAL BUMPERS",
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
    sabChargeFmt: function (pct) { return pct >= 100 ? "⚡FOAM!" : ("VALVE " + pct + "%"); },
    coach: "First to 5 wins! Gold = 2 pts · Full Valve = Foam Blast!",
    stealPop: "KNOCKED OFF!",
    stealToast: function (who) { return who + " lane-blasted a rival ring off the peg!"; },
    sabToast: function (who) { return who + " fired Foam Blast! Tap bubbles to pop!"; },
    otToast: "OVERTIME! Next hooked ring wins instantly!",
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
  copyBtn: "Share Speedrun Card",
  copyHighBtn: "Share Record Card",
  copyEndlessBtn: "Share Endless Card",
  copyPvpBtn: "Share 2P Verdict",
  copiedBtn: "Hold text above to copy or screenshot!",
  shareCardBtn: "Share Speedrun Card",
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
