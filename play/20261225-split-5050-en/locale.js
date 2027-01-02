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
  deckOnlineDuelLabel: "Online/2P",
  duel: {
    modalTitle: "2P Split Duel · Loser Pays",
    modalSub: "Best-of-3 instant battle · Prints a thermal IOU",
    modeFaceTitle: "Face-Off Split (Tabletop 2P)",
    modeFaceDesc: "Blue sits up top (180°) vs Red below. First surgical cut (≤2.5%) speeds up rival +35%!",
    modeRelayTitle: "Pass-the-Phone Relay (3 Cuts)",
    modeRelayDesc: "Red cuts 3 hidden-score dishes, passes phone to Blue for exact same cuts, side-by-side reveal!",
    wagerLabel: "Loser's Treat (Stamped on Thermal IOU)",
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
    faceGoHint: "Hit your slice bar first! ≤2.5% surgical cut speeds up your rival!",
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
    switchWagerBtn: "Treat",
    rematchBtn: "Rematch",
    backSoloBtn: "Solo",
    iouCopyBtn: "Share IOU",
    relayBadge: "RED SEALED",
    sealedOnBoard: "SEALED",
    shotClockFmt: function (sec) { return "SLICE IN " + sec.toFixed(1) + "s!"; },
    timeoutForfeit: "TIME OUT",
    duelLowCoinsFmt: function (total) { return "Score 70%+ to earn Duel Coins (Vault " + total + ")"; },
    duelCapCoinsFmt: function (total) { return "Daily 3-Duel Coin Cap Reached (Vault " + total + ")"; },
    coinsTipFmt: function (earned, total) { return "2P Duel Bonus +" + earned + " Coins · Vault " + total; }
  },
  online: {
    modalTitle: "Online 1v1 & Daily Sync PK",
    modalTitleOffline: "Daily Sync & 2P Duel",
    modalSubOnline: "Live 1v1 Arena · Daily Same-Deck · Local 2P",
    modalSubOffline: "Daily Worldwide Same-Deck · Local 2P",
    tabOnline: "Online 1v1",
    tabDailySync: "Daily Sync",
    tabLocal: "Local 2P",
    nickLabel: "Chef Name (Printed on Online IOU)",
    wagerLabel: "Cross-City Treat (Stamped on IOU)",
    nicks: ["ChefAce", "KnifeGod", "PiePro", "SousChef"],
    rivalNicks: ["Chef Maya", "Chef Leo", "Knife Ken", "Baker Zoe"],
    quickBtn: "Quick Match (3s Instant Rival)",
    createBtn: "Create 4-Char Room",
    joinBtn: "Join Room Code",
    cancelBtn: "Cancel Wait",
    keyClear: "Clear",
    keyBack: "Back",
    keyJoinGo: "Join Room",
    roomBadgeFmt: function (code) { return "ROOM " + code; },
    waitingHostFmt: function (code) { return "Room [" + code + "] live! Send invite below to a friend"; },
    joiningFmt: function (code) { return "Joining Room [" + code + "]..."; },
    queuingText: "Matching live chef rival (starts within 3s)...",
    matchedFmt: function (rival) { return "Matched vs " + rival + "! Slice now!"; },
    rivalAiming: "Rival aiming...",
    rivalLockedFmt: function (sec) { return "Rival locked! " + sec.toFixed(1) + "s left"; },
    youLockedWait: "Locked! Waiting rival...",
    rivalCutDoneFmt: function (err) { return "Rival ±" + err.toFixed(2) + "%"; },
    rivalLeftFallback: "Rival disconnected; smoothly finishing match!",
    rivalLeftReceipt: "Rival left room. Tap Rematch to start a fresh match!",
    rematchWait: "Waiting Rival...",
    rematchOfferFmt: function (rival) { return rival + " wants a rematch! Tap Rematch!"; },
    emotes: [
      { id: "clap", label: "Locked In" },
      { id: "sweat", label: "Shaky!" },
      { id: "tea", label: "My Boba" },
      { id: "fire", label: "Chef God" }
    ],
    iouBrand: "ONLINE 1v1 IOU RECEIPT",
    iouSubFmt: function (roomCode) { return "YU MO Atelier · Live Online 1v1 · Room " + roomCode; },
    iouSubQuick: "YU MO Atelier · Live Online Quick Match BO3",
    iouScoreLabel: "ONLINE 1v1 SCORE",
    iouVerdictFmt: function (win, lose, winAvg, loseAvg, wager) {
      return win + " (" + winAvg.toFixed(2) + "%) beat " + lose + " (" + loseAvg.toFixed(2) + "%) · Official IOU!";
    },
    iouDareFmt: function (lose, wager, isSim) {
      if (isSim) return "Quick Match victory vs " + lose + "! Post your Daily Sync receipt to challenge friends!";
      return "CROSS-CITY IOU: " + lose + " " + wager + ". Screenshot & send to collect!";
    },
    iouCopyBtn: "Share IOU",
    coinsTipFmt: function (earned, total) { return "Online 1v1 Bonus +" + earned + " Coins · Vault " + total; },
    iouShareFmt: function (win, lose, scoreStr, wager, dayStr) {
      return "[50/50 Cut Online IOU] " + scoreStr + "! " + win + " won live 1v1: " + lose + " " + wager + "! (" + dayStr + " Exact Scan)";
    }
  },
  dailySync: {
    paneHint: "Every player worldwide gets the exact same 5 dishes each day (UTC+8 auto-sync, zero codes!). Tap any Cut #1-#5 below to compare 0.01% scores!",
    datePillFmt: function (dayStr, themeLabel) { return "DAILY SYNC · " + dayStr + " (" + themeLabel + " · UTC+8)"; },
    dishRowPrefixFmt: function (n) { return "Cut #" + n; },
    playDishBtn: "Slice Now",
    playAllBtn: "Play Today's 5-Dish Daily Sync →",
    receiptDailyTagFmt: function (dayStr, cutIdx, dishShort) {
      return "DAILY " + dayStr + " · #" + cutIdx + " " + dishShort;
    },
    posterDailyTagFmt: function (dayStr, cutIdx, dishShort) {
      return "DAILY SYNC " + dayStr + " · CUT #" + cutIdx + " " + dishShort + " · SAME 5 DISHES";
    },
    receiptDuelTagFmt: function (dayStr) {
      return "OFFICIAL 2P IOU · " + dayStr + " (UTC+8) · 0.01% MATH";
    },
    posterDuelTagFmt: function (dayStr) {
      return "OFFICIAL THERMAL IOU · " + dayStr + " (UTC+8) · 0.01% AREA SCAN";
    },
    dishToastFmt: function (n, dishName) {
      return "Daily Cut #" + n + " [" + dishName + "] ready!";
    }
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
  growth: {
    postCommentBtn: "Post Receipt Reply",
    postNoteBtn: "Post Challenge",
    savePosterBtn: "Save Poster",
    savedShort: "Saved ✓",
    sharePosterBtn: "Share Score Poster",
    shareDmBtn: "Send Card",
    xhsFollowHint: "Enjoying 50/50 Cut? Tap \"···\" top-right -> Follow Author for seasonal menus",
    commentDone: "Receipt poster ready for comments!",
    noteDone: "Challenge post ready with HD poster!",
    savedAlbum: "3:4 HD Thermal Receipt Poster saved!",
    posterModalTitle: "3:4 HD Thermal Receipt Poster",
    posterModalTip: "Long-press or right-click poster to save and challenge friends",
    posterSavedFallback: "Receipt poster generated! Long-press to save & share!",
    supporterToast: "Thank you for supporting! Heirloom Blade & Rosewood Block unlocked in Atelier.",
    supporterBanner: "Supporter Easter Egg Active: Heirloom Blade & Rosewood Block (Cosmetic)",
    cloudRestored: "Cloud 90★ Chef progress synced",
    posterMathBadge: "0.01% EXACT",
    posterShotTagSolo: "LIVE CUT PROOF",
    posterShotTagDuel: "2P DUAL-LINE PROOF",
    posterShotTagLive: "LIVE 50/50 TRIAL",
    posterWorstLabel: "Wildest Cut",
    posterBestLabel: "Signature Cut",
    posterDecisiveLabel: "Decisive Round",
    posterLiveLabel: "Now Plating",
    posterGearPrefix: "Gear: ",
    posterFooter: "YU MO Chef Atelier · 50/50 Cut",
    posterCta: "Play 50/50 Cut: Grand Chef",
    posterFiveCutTagFmt: function (dayStr, worstCutNo, dishShort) {
      return "DAILY SYNC " + dayStr + " · 5-CUT AVG (Wildest #" + worstCutNo + " " + dishShort + ")";
    },
    posterSweepRowLeft: "R3 Clean Sweep",
    posterSweepRowRight: "2:0 Victory",
    posterIouSignLine: "LOSER SIGN: ____________   DUE: 3 DAYS",
    posterDuelBarPrefix: "Acc ",
    posterLiveTitle: "50/50 GRAND CHEF TRIAL",
    posterLiveSub: "Polygon Area Judge · Can you split exact 50.00%?",
    desktopCourseTitle: "TASTING COURSE MENU",
    desktopNowTag: "LIVE",
    desktopNextTag: "NEXT",
    desktopKeyTip: "Click board or press Space to slice",
    noteTitleSoloFmt: function (avgAcc, stamp) {
      return ("50/50 Cut: " + avgAcc.toFixed(1) + "%!").slice(0, 20);
    },
    noteTitleEndlessFmt: function (cuts) {
      return ("Endless " + cuts + "-Cut Run!").slice(0, 20);
    },
    noteTitleDuelFmt: function (loseName, wagerLabel, isTie) {
      if (isTie) return "2P Split Duel: Tie!".slice(0, 20);
      return ("2P IOU: " + loseName + " Pays!").slice(0, 20);
    },
    noteBodySoloFmt: function (avgAcc, stamp, worstName, maxGreedy) {
      return "Just sliced " + avgAcc.toFixed(2) + "% (" + stamp + ") in 50/50 Cut! Wildest slice on " + worstName + " missed by " + Math.abs(maxGreedy - 50).toFixed(2) + "%. Dropping my 0.01% Thermal Receipt & cut proof below! #5050cut #minigame #oddlysatisfying";
    },
    noteBodyDuelFmt: function (scoreStr, winName, loseName, wagerLabel, isTie) {
      if (isTie) return "Tabletop 2P Face-Off ended in a dead heat (" + scoreStr + ")! Splitting the tab evenly today! #5050cut #2playergame #minigame";
      return "Tabletop 2P Face-Off settled (" + scoreStr + ")! " + winName + " claimed the blade and stamped the Thermal IOU: " + loseName + " " + wagerLabel + "! #5050cut #2playergame #minigame";
    }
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
  dailyHookOpenFmt: function (st) { return "Daily 5 Open (90+ Coins) · " + st + "d Streak · 3d +180 / 7d +420"; },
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
  atelierTabs: { menu: "30 Dishes", gear: "Gear", bounties: "24 Bounties", museum: "Museum" },
  forge: {
    lvFmt: function (lv) { return "Forge Lv." + lv; },
    btnFmt: function (nextLv, cost) { return "Forge Lv." + nextLv + " · " + cost; },
    maxTag: "MAX FORGED",
    toastFmt: function (name, lv) { return name + " forged to Lv." + lv + "! Blade aura upgraded!"; },
    rankedFairNote: "Ranked & Online 1v1 lock base blade speed for fair play"
  },
  dragPractice: {
    modeShort: "Practice",
    badge: "Practice · 1★ Cap · Unranked",
    receiptNote: "Free Cut practice run: excluded from leaderboards, crowns & Endless PB. Switch to Tap Blade for ranked!",
    toast: "Practice mode active: zero-pressure slicing (1★ cap / unranked)"
  },
  museum: {
    title: "Seasonal Honor Museum",
    subFmt: function (honorStars, crowns) { return "Legacy Honor +" + honorStars + "★ · Crowns " + crowns + "/30👑"; },
    activeTag: "ACTIVE SEASON",
    archiveTag: "ARCHIVE",
    earnedFmt: function (st) { return "Earned " + st + "★"; },
    emptyHint: "Past seasonal stars stay preserved here forever after rotation!"
  },
  rankTabs: { accuracy: "Weekly 50/50", endless: "Endless Cuts" },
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
  copyShortBtn: "Share Proof",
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
      if (targetId === "hongbao") return "Split " + a + gp + ". Worst cut does the reunion dishes!";
      if (targetId === "bestie") return "Hit " + a + gp + ". Beat it or coffee's on you.";
      if (targetId === "bonus") {
        if (isCny) return "Feast " + a + gp + ". Worst cut washes dishes!";
        return "Scored " + a + gp + ". Worst cut buys lunch.";
      }
      return "Hit " + a + gp + ". Beat it or dinner's on you.";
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
      if (targetId === "hongbao") return { cls: "greedy", surgical: false, crown: false, badge: "GREED +" + diff.toFixed(2) + "%", text: "Cousin saw that cut and handed you the dish sponge!" };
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
      if (targetId === "hongbao") return { stamp: (ov && ov.boss) || "DISH DUTY BOSS", gold: false, text: "Claimed " + maxGreedy.toFixed(2) + "% on one cut. Cousin handed you the dish sponge!" };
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
