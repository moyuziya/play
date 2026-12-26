window.SPLIT_LOCALE = {
  lang: "en",
  title: "50/50 Cut",
  bestPrefix: "Best ",
  bestEmpty: "Best --",
  tapCoachTap: "TAP BOARD TO SLICE · TARGET 50.00%",
  tapCoachDrag: "SWIPE ACROSS DISH TO FREE-CUT",
  whiffText: "Missed! Cut through the dish",
  blindRevealPrefix: "MEMORIZE ",
  blindWaitSuffix: " · WAIT FOR CLOCHE",
  blindEarlyToast: "Wait for the cloche to drop!",
  blindHiddenText: "CLOCHE DOWN · BLIND CUT!",
  spinHint: "TURNTABLE SPINNING · TIME YOUR CUT!",
  waitBadge: "READY",
  youLabel: "You",
  defaultRoast: "Same 5 daily cuts worldwide. Surgical chef or shameless pie thief?",
  dishRoast: "Chef Menu Trial: slice within ±1.20% to claim 3★!",
  nextRoundBtn: "NEXT →",
  finishBtn: "RECEIPT →",
  cashOutBtn: "Cash Out",
  targetPrefix: "Vs: ",
  themePrefix: "",
  modeTapShort: "Tap Blade",
  modeDragShort: "Free Cut",
  deckDailyLabel: "Daily 5",
  deckEndlessLabel: "Endless",
  deckDuelLabel: "2P Duel",
  duel: {
    modalTitle: "2P Split Duel · Loser Pays",
    modalSub: "Best-of-3 instant battle · Prints a thermal IOU",
    modeFaceTitle: "Face-Off Split (Tabletop 2P)",
    modeFaceDesc: "Blue sits up top (180 deg) vs Red below. First surgical cut (<=2.5%) speeds up rival +35%!",
    modeRelayTitle: "Pass-the-Phone Relay (3 Cuts)",
    modeRelayDesc: "Red cuts 3 hidden-score dishes, passes phone to Blue for exact same cuts, side-by-side reveal!",
    wagerLabel: "Loser's Stake (Stamped on Thermal IOU)",
    wagers: [
      { id: "boba", label: "Buys Boba", stampSuffix: "BUYS BOBA" },
      { id: "dinner", label: "Buys Dinner", stampSuffix: "BUYS DINNER" },
      { id: "dishes", label: "Does Dishes", stampSuffix: "DOES DISHES" },
      { id: "coffee", label: "Buys Coffee", stampSuffix: "BUYS COFFEE" }
    ],
    startBtn: "START 2P DUEL (BO3)",
    exitBtn: "Exit 2P",
    p1Name: "RED",
    p2Name: "BLUE",
    cutBtnP1: "RED SLICE!",
    cutBtnP2: "BLUE SLICE!",
    lockedTag: "LOCKED! Waiting...",
    surgeTag: "SURGICAL SURGE! Rival +35% speed!",
    readyCountdown: function (n) { return "SLICE IN " + n; },
    faceGoHint: "Hit your slice bar first! <=2.5% surgical cut speeds up your rival!",
    nextRoundBtn: "NEXT DISH →",
    showIouBtn: "PRINT IOU RECEIPT →",
    roundBtnWin: "ROUND WIN",
    roundBtnLose: "SO CLOSE",
    roundBtnTie: "TIED",
    roundWinFmt: function (winner, diff) { return winner + " WINS ROUND (+" + diff.toFixed(2) + "% sharper)"; },
    roundTieText: "Dead heat! Exact same precision!",
    relayP1Turn: function (i, total) { return "RED TURN · Cut " + i + "/" + total + " (Score Hidden)"; },
    relayP2Turn: function (i, total) { return "BLUE TURN · Cut " + i + "/" + total + " (Same Dish)"; },
    relayHandoffTitle: "RED'S 3 CUTS ARE SEALED!",
    relayHandoffSub: "Precision sealed. Pass the phone to BLUE for the exact same 3 dishes.",
    relayHandoffBtn: "I'M BLUE · TAKE THE BLADE →",
    relayGradeHidden: function (cls) { return cls === "perfect" ? "RED CUT: Surgical vibes (exact % sealed)" : (cls === "close" ? "RED CUT: Decent split (exact % sealed)" : "RED CUT: Looked chaotic (exact % sealed)"); },
    iouBrand: "2P DUEL IOU RECEIPT",
    iouSubFace: "YU MO Atelier · Tabletop Face-Off BO3",
    iouSubRelay: "YU MO Atelier · 3-Cut Pass Relay",
    iouScoreLabel: "2P MATCH SCORE",
    iouTieStamp: "DEAD HEAT TIE",
    iouWinVerdictFmt: function (win, lose, winAvg, loseAvg, wager) {
      return win + " (" + winAvg.toFixed(2) + "%) beat " + lose + " (" + loseAvg.toFixed(2) + "%) · " + lose + " " + wager + "!";
    },
    iouTieVerdictFmt: function (avg) { return "Both chefs tied at " + avg.toFixed(2) + "%! Split the tab evenly!"; },
    iouDareFmt: function (lose, wager) { return "OFFICIAL IOU: " + lose + " " + wager + ". Screenshot for the group chat!"; },
    iouShareFmt: function (win, lose, scoreStr, wager) {
      return "[50/50 Cut 2P IOU] " + scoreStr + "! " + win + " won the blade duel: " + lose + " " + wager + "!";
    },
    switchWagerBtn: "Stake",
    rematchBtn: "Rematch",
    backSoloBtn: "Solo",
    iouCopyBtn: "Share 2P IOU Receipt",
    relayBadge: "RED SEALED",
    sealedOnBoard: "SEALED",
    shotClockFmt: function (sec) { return "SLICE IN " + sec.toFixed(1) + "s!"; },
    timeoutForfeit: "TIME OUT",
    duelLowCoinsFmt: function (total) { return "Score 70%+ to earn Duel Coins (Vault " + total + ")"; },
    duelCapCoinsFmt: function (total) { return "Daily 3-Duel Coin Cap Reached (Vault " + total + ")"; },
    coinsTipFmt: function (earned, total) { return "2P Duel Bonus +" + earned + " Coins · Vault " + total; }
  },
  ui: {
    dishPill: "1-Cut",
    sealedBadge: "SEALED",
    passToBlueBtn: "PASS TO BLUE →",
    rivalLabel: "Rival",
    exitShort: "Exit",
    cutsUnit: " Cuts",
    badgeBlind: "Cloche Blind",
    badgeSpin: "Turntable",
    badgeHoriz: "Horizontal",
    badgeClassic: "Precision Cut",
    horizDragToast: "Horizontal trap! Swipe side-to-side!",
    crownSuffix: " · CROWN!",
    desktopDuelKeys: "PC 2P: W/↑ Blue · Space/↓ Red"
  },
  champPrefix: "Global #1 Chef: ",
  champBeatBanner: "YOU BEAT THE GLOBAL #1 CHEF!",
  masterParFmt: function (pct) { return "3-Star Master Par: " + pct.toFixed(2) + "%"; },
  masterParBeatFmt: function (pct) { return "BEAT 3-STAR MASTER PAR (" + pct.toFixed(2) + "%)!"; },
  honorStarsFmt: function (n) { return " · Legacy Seasonal +" + n + "★"; },
  rankKickerFmt: function (rk, st, maxSt, coins, honor) {
    return rk + " · " + st + "/" + maxSt + "★" + (honor > 0 ? ("(+" + honor + ")") : "") + " · Coins " + coins;
  },
  atelierBtn: "Atelier",
  bladeBtnPrefix: "Blade",
  dailyHookOpenFmt: function (st) { return "Daily 5 Open (+90+) · " + st + "d Streak · 3d +180 / 7d +420"; },
  dailyHookDoneFmt: function (st) {
    var to3 = st < 3 ? (3 - st) : 0;
    var to7 = 7 - (st % 7);
    var tip = to3 > 0 ? (to3 + "d to +180") : (to7 + "d to +420");
    return "Daily 5 Cleared ✓ · " + st + "d Streak · " + tip;
  },
  coinsEarnedFmt: function (earned, total, dailyB, chestB, starsGained, reason) {
    if (reason === "endless_zero") return "Clear 1+ Endless cut inside target zone for Coins (Vault " + total + ")";
    if (reason === "dish_zero") return "Slice within ±5.5% (1★) to earn Dish Coins (Vault " + total + ")";
    if (reason === "low_acc") return "Score 70%+ avg precision to earn Coins & Stars (Vault " + total + ")";
    var extra = [];
    if (starsGained > 0) extra.push("+" + starsGained + "★");
    if (chestB > 0) extra.push("Chest +" + chestB);
    else if (dailyB > 0) extra.push("Daily +" + dailyB);
    return "Earned +" + earned + " Coins" + (extra.length ? (" (" + extra.join(" · ") + ")") : "") + " · Vault " + total;
  },
  atelierTitle: "Chef's Atelier · 30 Dishes",
  atelierTabs: { menu: "30 Dishes", gear: "Blades & Boards", bounties: "20 Bounties" },
  atelierGearBladesTab: "8 Blades",
  atelierGearBoardsTab: "7 Boards",
  atelierSecBlades: "8 Legendary Blades (Steady & Coin Perks · Free Audition)",
  atelierSecBoards: "7 Studio Cutting Boards (Instant Apply)",
  atelierProgressFmt: function (st, maxSt, done, total) { return "Chef Stars: " + st + "/" + maxSt + "★ · Dishes " + done + "/" + total; },
  atelierOwned: "Equipped",
  atelierEquip: "Equip",
  atelierUnlockFmt: function (c) { return "Unlock " + c; },
  atelierAudition: "Hear",
  atelierClaimFmt: function (n) { return "Claim +" + n; },
  atelierLockedFmt: function (n) { return "+" + n + " Coins"; },
  atelierClaimed: "Claimed",
  atelierPlayPrefix: "Cut ",
  endlessBannerTitle: "Endless Surgical Ladder (3♥ Tighter Cuts)",
  endlessBannerSub: "Tolerance narrows ±6%→±1.5%! ≤1% surgical cut heals +1♥!",
  endlessGoBtn: "Start →",
  endlessTitle: "ENDLESS LADDER RECEIPT",
  endlessSubFmt: function (n, best) { return "Cleared " + n + " cuts · Best " + best + " cuts"; },
  endlessRowsHintFmt: function (shown, passed) { return "Last " + shown + " cuts (" + passed + " passed)"; },
  endlessTolFmt: function (tol) { return "Pass Zone: within ±" + tol.toFixed(1) + "%"; },
  endlessStatLabel: "Cleared",
  standardStatLabel: "Surgical",
  pbNewFmt: function (pb) { return "NEW BEST! Personal High " + pb + "%"; },
  pbEndlessNewFmt: function (n) { return "NEW BEST! Endless Streak " + n + " cuts"; },
  pbEndlessKeepFmt: function (n) { return "Endless Best: " + n + " cuts"; },
  dailyToast: "Loaded Today's Global 5-Cut Sprint!",
  endlessToast: "Endless Ladder live! 3 Hearts on the line!",
  dishToastFmt: function (name) { return "Plating: " + name; },
  copyBtn: "Share Disaster Receipt",
  copyHighBtn: "Share Surgical Receipt",
  copiedBtn: "Hold text above to copy or screenshot!",
  shareCardBtn: "Share Challenge Card",
  rankBtn: "Rank",
  rewardBtn: "Tip",
  rewardDone: "Thanks!",
  rankTitle: "Weekly Precision Board",
  rankLoading: "Loading leaderboard...",
  rankPending: "Syncing rank...",
  rankRetry: "Leaderboard busy, try again shortly",
  rankEmpty: "No entries yet this week. Claim #1!",
  rankMyPrefix: "Your Rank: ",
  rankOverLimit: "500+",
  rankNoScore: "No score yet",
  rankNotPart: "Unranked",
  rankAnon: "Chef",
  beatFmt: function (pct) { return "Sharper than ~" + pct + "% of chefs"; },
  targets: [
    { id: "partner", label: "Partner", short: "Partner" },
    { id: "bestie", label: "Bestie", short: "Bestie" },
    { id: "bonus", label: "Coworker", short: "Coworker" }
  ],
  themes: [
    { id: "bakery", label: "Festive" },
    { id: "izakaya", label: "Izakaya" },
    { id: "soap", label: "Soap ASMR" }
  ],
  itemNames: {
    yule_log: "Holiday Yule Log",
    gingerbread: "Lopsided Gingerbread",
    pine_cookie: "Frosted Pine Cookie",
    santa_boot: "Santa Stocking Boot",
    snowman_mochi: "Melting Snowman Mochi",
    reindeer_cake: "Reindeer Antler Tart",
    nye_clock: "Midnight Clock Pie",
    champagne_bottle: "2027 NYE Champagne",
    firework_cake: "2027 Firework Cake",
    gift_parcel: "Mystery Gift Parcel",
    gold_bell: "Midnight Gold Bell",
    blind_star: "Blind Holiday Star",
    blind_crescent: "Blind NYE Crescent",
    blind_bell_badge: "Blind 2027 Bell",
    salmon: "Salmon Belly Cut",
    tamago: "Sweet Tamagoyaki",
    wagyu: "Wagyu Marble Block",
    toro: "Tuna Toro Slab",
    taiyaki: "Crispy Taiyaki",
    ebi_fry: "Jumbo Ebi Tempura",
    blind_yokan: "Blind Matcha Yokan",
    blind_onigiri: "Blind Grilled Onigiri",
    berry_soap: "Berry Cream Bar",
    mint_soap: "Mint Crystal Soap",
    cloud_soap: "Sea-Salt Cloud Soap",
    rainbow_soap: "Rainbow Layer Soap",
    honey_soap: "Golden Honeycomb Bar",
    geode_soap: "Amethyst Geode Soap",
    blind_nebula: "Blind Nebula Soap",
    blind_heart: "Blind Crystal Heart"
  },
  shortItemNames: {
    yule_log: "Yule Log",
    gingerbread: "Gingerbread",
    pine_cookie: "Pine Cookie",
    santa_boot: "Santa Boot",
    snowman_mochi: "Snowman",
    reindeer_cake: "Reindeer Tart",
    nye_clock: "NYE Clock",
    champagne_bottle: "2027 Bubbly",
    firework_cake: "2027 Cake",
    gift_parcel: "Gift Parcel",
    gold_bell: "Gold Bell",
    blind_star: "Holiday Star",
    blind_crescent: "NYE Crescent",
    blind_bell_badge: "2027 Bell",
    salmon: "Salmon Cut",
    tamago: "Tamagoyaki",
    wagyu: "A5 Wagyu",
    toro: "Tuna Toro",
    taiyaki: "Taiyaki",
    ebi_fry: "Ebi Tempura",
    blind_yokan: "Matcha Yokan",
    blind_onigiri: "Onigiri",
    berry_soap: "Berry Soap",
    mint_soap: "Mint Prism",
    cloud_soap: "Cloud Soap",
    rainbow_soap: "Rainbow Soap",
    honey_soap: "Honey Soap",
    geode_soap: "Geode Soap",
    blind_nebula: "Nebula Soap",
    blind_heart: "Crystal Heart"
  },
  receipt: {
    brand: "50/50 MASTER RECEIPT",
    subDaily: function (dayStr) { return "YU MO Chef Atelier · Daily 5 " + dayStr; },
    subDish: function (dishName) { return "YU MO Chef Atelier · Dish " + dishName; },
    subRandom: "YU MO Chef Atelier · 5-Cut Run",
    avgLabel: "PRECISION SCORE",
    replayBtn: "Play Again",
    atelierBtn: "Atelier",
    switchThemeBtn: "Theme",
    makeDare: function (avgAcc, maxGreedy, targetId) {
      var a = avgAcc.toFixed(2) + "%";
      var g = maxGreedy.toFixed(2) + "%";
      var gp = maxGreedy <= 51.0 ? " surgical precision" : (" (stole " + g + ")");
      var isCny = window.SPLIT_SEASONS && window.SPLIT_SEASONS.ACTIVE_ID === "2027_lunar_new_year";
      if (targetId === "hongbao") return "I split " + a + gp + ". Send to your cousin: loser owes a red envelope!";
      if (targetId === "bestie") return "I got " + a + gp + ". Beat it or coffee's on you.";
      if (targetId === "bonus") {
        if (isCny) return "Feast score " + a + gp + ". Drop in family chat: worst cut washes dishes!";
        return "Scored " + a + gp + ". Drop in work chat: worst cut buys lunch.";
      }
      return "I got " + a + gp + ". Beat it or dinner's on you.";
    },
    makeShareText: function (avgAcc, stamp, maxGreedy, worstName, modeTag) {
      return "[50/50 Cut] " + modeTag + " · " + avgAcc.toFixed(2) + "% (" + stamp + ")! Worst cut: " + worstName + " (" + maxGreedy.toFixed(2) + "%). Beat my score or dinner's on you!";
    }
  },
  roundFeedback: function (youPct, themPct, targetId) {
    var diff = Math.abs(youPct - 50);
    var isCny = window.SPLIT_SEASONS && window.SPLIT_SEASONS.ACTIVE_ID === "2027_lunar_new_year";
    if (diff <= 0.3) return { cls: "perfect", surgical: true, crown: true, badge: "CROWN ±" + diff.toFixed(2) + "%", text: "Sub-0.30% Platinum Crown cut! Pure human laser caliper!" };
    if (diff <= 1.0) return { cls: "perfect", surgical: true, crown: false, badge: "SURGICAL ±" + diff.toFixed(2) + "%", text: "Actually surgical. You're on cake duty forever." };
    if (diff <= 2.4) return { cls: "perfect", surgical: false, crown: false, badge: "LOCKED ±" + diff.toFixed(2) + "%", text: "Locked in. Scary good eyeballing." };
    if (diff <= 5.5) {
      if (youPct > 50) return { cls: "close", surgical: false, crown: false, badge: "SUS +" + diff.toFixed(2) + "%", text: "Said 'split it' then leaned toward your own plate." };
      return { cls: "close", surgical: false, crown: false, badge: "NICE -" + diff.toFixed(2) + "%", text: "Gave them the bigger bite. Certified green flag." };
    }
    if (youPct > 50) {
      if (targetId === "hongbao") return { cls: "greedy", surgical: false, crown: false, badge: "GREED +" + diff.toFixed(2) + "%", text: "Took the fat half of the red envelope! Cousin is telling Auntie!" };
      if (targetId === "bonus") {
        if (isCny) return { cls: "greedy", surgical: false, crown: false, badge: "GREED +" + diff.toFixed(2) + "%", text: "Hoarded the entire reunion platter! Whole table is staring!" };
        return { cls: "greedy", surgical: false, crown: false, badge: "GREED +" + diff.toFixed(2) + "%", text: "HR has been notified. Nobody shares snacks with you." };
      }
      return { cls: "greedy", surgical: false, crown: false, badge: "THIEF +" + diff.toFixed(2) + "%", text: "Generational greed. Never letting bro hold the knife." };
    }
    return { cls: "greedy", surgical: false, crown: false, badge: "GIVER -" + diff.toFixed(2) + "%", text: "People-pleaser alert. Protect your snacks!" };
  },
  finalVerdict: function (avgAcc, avgYou, maxGreedy, targetId) {
    var S = window.SPLIT_SEASONS && window.SPLIT_SEASONS.ACTIVE;
    var ov = S && S.stampOverrides;
    var isCny = S && S.id === "2027_lunar_new_year";
    if (avgAcc >= 97.5) return { stamp: (ov && ov.god) || "SURGICAL GOD", gold: true, text: (S && S.verdictHint) || "Under 2.5% error across the run. Legally allowed to cut every pie." };
    if (maxGreedy >= 60.0 || avgYou >= 54.5) {
      if (targetId === "hongbao") return { stamp: (ov && ov.boss) || "HONGBAO BOSS", gold: false, text: "Pocketed " + maxGreedy.toFixed(2) + "% on a single cut. Your cousin never stood a chance!" };
      if (targetId === "bonus") {
        if (isCny) return { stamp: (ov && ov.boss) || "FEAST BANDIT", gold: false, text: "Claimed " + maxGreedy.toFixed(2) + "% of the feast platter. Dish duty is yours!" };
        return { stamp: (ov && ov.boss) || "CEO MATERIAL", gold: false, text: "Grabbed " + maxGreedy.toFixed(2) + "% on one cut. Straight to upper management." };
      }
      return { stamp: (ov && ov.thief) || "PIE THIEF", gold: false, text: "Stole " + maxGreedy.toFixed(2) + "% on a single slice. Shameless work." };
    }
    if (avgAcc >= 93.0) return { stamp: "SOLID SPLIT", gold: true, text: "Fair enough to stay invited to dinner." };
    if (avgYou <= 45.5) return { stamp: "TOO NICE", gold: false, text: "Kept handing away the bigger half. Protect your plate!" };
    return { stamp: "PURE CHAOS", gold: false, text: "Zero depth perception. Every cut was a jump scare." };
  }
};

(function () {
  var S = window.SPLIT_SEASONS && window.SPLIT_SEASONS.ACTIVE;
  if (!S) return;
  if (S.themeLabel && window.SPLIT_LOCALE.themes && window.SPLIT_LOCALE.themes[0]) {
    window.SPLIT_LOCALE.themes[0].label = S.themeLabel;
  }
  if (S.targets && S.targets.length) {
    window.SPLIT_LOCALE.targets = S.targets;
  }
  if (S.itemNames) {
    for (var k in S.itemNames) {
      if (Object.prototype.hasOwnProperty.call(S.itemNames, k)) window.SPLIT_LOCALE.itemNames[k] = S.itemNames[k];
    }
  }
  if (S.shortItemNames) {
    for (var sk in S.shortItemNames) {
      if (Object.prototype.hasOwnProperty.call(S.shortItemNames, sk)) window.SPLIT_LOCALE.shortItemNames[sk] = S.shortItemNames[sk];
    }
  }
})();
