window.SPLIT_LOCALE = {
  lang: "cn",
  title: "一刀分一半",
  bestPrefix: "最高 ",
  bestEmpty: "最高 --",
  tapCoachTap: "点菜板直接落刀 · 目标 50.00%",
  tapCoachDrag: "手指划过美食 · 自由定刀线",
  whiffText: "切空啦！请穿过主体",
  blindRevealPrefix: "记住轮廓 ",
  blindWaitSuffix: " · 落罩后下刀",
  blindEarlyToast: "银罩落下后再落刀哦！",
  blindHiddenText: "银罩已落 · 全黑盲切凭手感下刀！",
  spinHint: "转盘旋转中 · 抓准切角！",
  waitBadge: "待落刀",
  youLabel: "你",
  defaultRoast: "今日全网同题 5 刀，测测你是端水战神还是偷吃惯犯",
  dishRoast: "主厨菜谱精切：一刀切进 ±1.20% 直接拿满 3★！",
  nextRoundBtn: "下一刀 →",
  finishBtn: "看鉴定小票 →",
  cashOutBtn: "结束结算",
  targetPrefix: "分：",
  themePrefix: "",
  modeTapShort: "快刀落点",
  modeDragShort: "自由画刀",
  deckDailyLabel: "今日5刀",
  deckEndlessLabel: "无尽",
  deckDuelLabel: "双人PK",
  duel: {
    modalTitle: "双人抢切 PK · 谁输谁请客",
    modalSub: "3局2胜零延迟对决 · 切完出热敏欠条",
    modeFaceTitle: "面对面抢切（桌面双人）",
    modeFaceDesc: "蓝方在上(180°倒置) · 红方在下，先出神刀(≤±2.5%)立刻给对手提速 +35%！",
    modeRelayTitle: "递机同题接力（单手轮切）",
    modeRelayDesc: "红方先切3道隐分题，再递给蓝方切同题，最后双线并排揭晓谁最黑心！",
    wagerLabel: "输家欠条赌注（写入热敏红章）",
    wagers: [
      { id: "boba", label: "请喝奶茶", stampSuffix: "请喝奶茶" },
      { id: "hongbao", label: "发个红包", stampSuffix: "发个红包" },
      { id: "dishes", label: "承包洗碗", stampSuffix: "承包洗碗" },
      { id: "supper", label: "买单夜宵", stampSuffix: "买单夜宵" }
    ],
    startBtn: "立刻开切！（3局2胜）",
    exitBtn: "退出双人",
    p1Name: "红方",
    p2Name: "蓝方",
    cutBtnP1: "红方落刀！",
    cutBtnP2: "蓝方落刀！",
    lockedTag: "已落刀！等对手...",
    surgeTag: "先手神刀压制！对手提速 +35%",
    readyCountdown: function (n) { return "准备抢切 " + n; },
    faceGoHint: "直接拍自己落刀键，先切神刀压制对手！",
    nextRoundBtn: "下一道 →",
    showIouBtn: "打印请客欠条 →",
    roundBtnWin: "本局险胜",
    roundBtnLose: "差一点点",
    roundBtnTie: "本局平手",
    roundWinFmt: function (winner, diff) { return winner + "赢本局（准了 " + diff.toFixed(2) + "%）"; },
    roundTieText: "双方刀法完全持平！本局平手",
    relayP1Turn: function (i, total) { return "红方先切 · 第 " + i + "/" + total + " 刀（防剧透隐分）"; },
    relayP2Turn: function (i, total) { return "蓝方接刀 · 第 " + i + "/" + total + " 刀（同题决胜）"; },
    relayHandoffTitle: "红方 3 刀已封刀！",
    relayHandoffSub: "误差已加密封存，请把手机递给【蓝方】切完全相同的 3 道菜",
    relayHandoffBtn: "我是蓝方 · 接刀开切 →",
    relayGradeHidden: function (cls) { return cls === "perfect" ? "红方已落刀：神级手感（精准数已加密）" : (cls === "close" ? "红方已落刀：还算稳健（精准数已加密）" : "红方已落刀：手抖翻车？（精准数已加密）"); },
    iouBrand: "双人请客鉴定欠条",
    iouSubFace: "墨羽主厨工坊 · 面对面抢切 3局2胜",
    iouSubRelay: "墨羽主厨工坊 · 递机同题 3刀PK",
    iouScoreLabel: "双人对决比分",
    iouTieStamp: "天选双绝平局",
    iouWinVerdictFmt: function (win, lose, winAvg, loseAvg, wager) {
      return win + " " + winAvg.toFixed(2) + "% 击败" + lose + " " + loseAvg.toFixed(2) + "% · 立据：" + lose + wager + "！";
    },
    iouTieVerdictFmt: function (avg) { return "双方均切出 " + avg.toFixed(2) + "% 势均力敌，今天 AA 干杯！"; },
    iouDareFmt: function (lose, wager) { return "立字为据：" + lose + "愿赌服输" + wager + "，截图发群全员见证！"; },
    iouShareFmt: function (win, lose, scoreStr, wager) {
      return "【一刀分一半·双人欠条】" + scoreStr + "！" + win + "一刀封神，特批" + lose + wager + "，不服再来三局！";
    },
    switchWagerBtn: "换赌注",
    rematchBtn: "再战一局",
    backSoloBtn: "回单人",
    iouCopyBtn: "晒请客欠条发群见证",
    relayBadge: "红方已封刀",
    sealedOnBoard: "已封刀",
    shotClockFmt: function (sec) { return "限时落刀 " + sec.toFixed(1) + "s！"; },
    timeoutForfeit: "超时判负",
    duelLowCoinsFmt: function (total) { return "双方精度均偏低未计刀币（现有 " + total + "币）"; },
    duelCapCoinsFmt: function (total) { return "今日双人刀币已领满 3 局（现有 " + total + "币）"; },
    coinsTipFmt: function (earned, total) { return "双人对决完赛 +" + earned + "币 · 现有 " + total + "币"; }
  },
  ui: {
    dishPill: "精切",
    sealedBadge: "已封刀",
    passToBlueBtn: "递给蓝方 →",
    rivalLabel: "对手",
    exitShort: "退出",
    cutsUnit: " 刀",
    badgeBlind: "银罩盲切",
    badgeSpin: "旋转转盘",
    badgeHoriz: "横向陷阱",
    badgeClassic: "经典精切",
    horizDragToast: "本道横向陷阱！请横划切开",
    crownSuffix: " · 皇冠刀!",
    desktopDuelKeys: "PC双人：W/↑ 蓝方 · 空格/↓ 红方"
  },
  champPrefix: "全服榜一刀神：",
  champBeatBanner: "你已超越全服榜一刀神！新王登基！",
  masterParFmt: function (pct) { return "三星刀神基准线：" + pct.toFixed(2) + "%"; },
  masterParBeatFmt: function (pct) { return "突破三星刀神基准线 (" + pct.toFixed(2) + "%)！"; },
  honorStarsFmt: function (n) { return " · 历代节庆荣誉 +" + n + "★"; },
  rankKickerFmt: function (rk, st, maxSt, coins, honor) {
    return rk + " · " + st + "/" + maxSt + "★" + (honor > 0 ? ("(+" + honor + "荣誉)") : "") + " · 刀币 " + coins;
  },
  atelierBtn: "工坊",
  bladeBtnPrefix: "名刀",
  dailyHookOpenFmt: function (st) { return "今日5刀未破 (+90起) · 连签 " + st + "天 · 3天+180 / 7天+420"; },
  dailyHookDoneFmt: function (st) {
    var to3 = st < 3 ? (3 - st) : 0;
    var to7 = 7 - (st % 7);
    var tip = to3 > 0 ? ("再签" + to3 + "天领+180") : ("再签" + to7 + "天领+420");
    return "今日5刀已破 ✓ · 连签 " + st + "天 · " + tip;
  },
  coinsEarnedFmt: function (earned, total, dailyB, chestB, starsGained, reason) {
    if (reason === "endless_zero") return "无尽首刀需进误差圈才计刀币（现有 " + total + "币）";
    if (reason === "dish_zero") return "单道菜谱误差需 ≤±5.5% (1★) 才计刀币（现有 " + total + "币）";
    if (reason === "low_acc") return "综合端水需达 70% 才计刀币与星（现有 " + total + "币）";
    var extra = [];
    if (starsGained > 0) extra.push("+" + starsGained + "★");
    if (chestB > 0) extra.push("连签宝箱+" + chestB);
    else if (dailyB > 0) extra.push("今日+" + dailyB);
    return "获得 +" + earned + "币" + (extra.length ? ("（" + extra.join(" · ") + "）") : "") + " · 现有 " + total + "币";
  },
  atelierTitle: "星级主厨工坊 · 30道菜",
  atelierTabs: { menu: "30道菜谱", gear: "名刀与砧板", bounties: "20项悬赏" },
  atelierGearBladesTab: "8把传奇名刀",
  atelierGearBoardsTab: "7块大师砧板",
  atelierSecBlades: "8 把传奇名刀（含稳手/刀币特性 · 试听不扣币）",
  atelierSecBoards: "7 块大师级材质砧板（切换即生效）",
  atelierProgressFmt: function (st, maxSt, done, total) { return "主厨星级：" + st + "/" + maxSt + "★ · 已破菜谱 " + done + "/" + total; },
  atelierOwned: "已装备",
  atelierEquip: "装备",
  atelierUnlockFmt: function (c) { return "解锁 " + c + "币"; },
  atelierAudition: "试听",
  atelierClaimFmt: function (n) { return "领 +" + n + "币"; },
  atelierLockedFmt: function (n) { return "+" + n + "币"; },
  atelierClaimed: "已领",
  atelierPlayPrefix: "开切 ",
  endlessBannerTitle: "无尽刀神连切赛（3♥ 越切越严）",
  endlessBannerSub: "误差圈 ±6%→±1.5%，神刀 ≤1% 回 1♥！",
  endlessGoBtn: "开切 →",
  endlessTitle: "无尽刀神 · 战绩小票",
  endlessSubFmt: function (n, best) { return "本次连过 " + n + " 刀 · 历史最高 " + best + " 刀"; },
  endlessRowsHintFmt: function (shown, passed) { return "近 " + shown + " 刀明细（本局连过 " + passed + " 刀）"; },
  endlessTolFmt: function (tol) { return "本刀及格误差 ≤ ±" + tol.toFixed(1) + "%"; },
  endlessStatLabel: "连过刀数",
  standardStatLabel: "神刀次数",
  pbNewFmt: function (pb) { return "新纪录！刷新历史最高 " + pb + "%"; },
  pbEndlessNewFmt: function (n) { return "新纪录！无尽最高连过 " + n + " 刀"; },
  pbEndlessKeepFmt: function (n) { return "无尽历史最高 " + n + " 刀"; },
  dailyToast: "已切回今日全网同题 5 刀！",
  endlessToast: "无尽刀神开切！3颗心挑战 ±1.5% 极限！",
  dishToastFmt: function (name) { return "主厨上菜：" + name; },
  copyBtn: "晒翻车小票去挑战",
  copyHighBtn: "晒神刀战绩去挑战",
  copiedBtn: "长按上方战书复制，或直接截图！",
  shareCardBtn: "转发给好友比一比",
  rankBtn: "全站榜",
  rewardBtn: "赞赏",
  rewardDone: "感谢支持！",
  rankTitle: "本周端水排行榜",
  rankLoading: "榜单加载中...",
  rankPending: "排名同步中...",
  rankRetry: "榜单暂未就绪，请稍后再试",
  rankEmpty: "本周暂无上榜记录，你就是第 1 名！",
  rankMyPrefix: "我的名次：",
  rankOverLimit: "500+",
  rankNoScore: "本期无成绩",
  rankNotPart: "暂未上榜",
  rankAnon: "热心主厨",
  beatFmt: function (pct) { return "端水精度击败约 " + pct + "% 玩家"; },
  targets: [
    { id: "partner", label: "对象", short: "对象" },
    { id: "bestie", label: "闺蜜", short: "闺蜜" },
    { id: "bonus", label: "同事", short: "同事" }
  ],
  themes: [
    { id: "bakery", label: "圣诞跨年" },
    { id: "izakaya", label: "深夜日料" },
    { id: "soap", label: "脆皮香皂" }
  ],
  itemNames: {
    yule_log: "圣诞树根蛋糕",
    gingerbread: "歪头姜饼人",
    pine_cookie: "圣诞树曲奇",
    santa_boot: "圣诞袜礼靴",
    snowman_mochi: "融化雪人麻薯",
    reindeer_cake: "麋鹿角慕斯",
    nye_clock: "跨年倒数钟派",
    champagne_bottle: "2027 跨年香槟",
    firework_cake: "2027 烟花千层",
    gift_parcel: "跨年盲盒礼袋",
    gold_bell: "跨年祈福金铃",
    blind_star: "盲切·圣诞顶星",
    blind_crescent: "盲切·跨年新月",
    blind_bell_badge: "盲切·2027 许愿钟",
    salmon: "厚切三文鱼腩",
    tamago: "厚烧玉子烧",
    wagyu: "霜降和牛块",
    toro: "金枪鱼大腹",
    taiyaki: "黄金鲷鱼烧",
    ebi_fry: "炸大虾天妇罗",
    blind_yokan: "盲切·抹茶羊羹",
    blind_onigiri: "盲切·炭烤饭团",
    berry_soap: "草莓奶油皂",
    mint_soap: "薄荷冰晶皂",
    cloud_soap: "海盐云朵皂",
    rainbow_soap: "彩虹千层皂",
    honey_soap: "琥珀蜂巢皂",
    geode_soap: "紫晶矿石皂",
    blind_nebula: "盲切·星云幻彩皂",
    blind_heart: "盲切·冰透爱心皂"
  },
  shortItemNames: {
    yule_log: "树根蛋糕",
    gingerbread: "歪头姜饼人",
    pine_cookie: "圣诞树曲奇",
    santa_boot: "圣诞袜礼靴",
    snowman_mochi: "雪人麻薯",
    reindeer_cake: "麋鹿角慕斯",
    nye_clock: "跨年倒数钟",
    champagne_bottle: "2027 香槟",
    firework_cake: "2027 烟花糕",
    gift_parcel: "跨年礼盒",
    gold_bell: "祈福金铃",
    blind_star: "圣诞顶星",
    blind_crescent: "跨年新月",
    blind_bell_badge: "2027 许愿钟",
    salmon: "三文鱼腩",
    tamago: "厚烧玉子烧",
    wagyu: "霜降和牛",
    toro: "金枪鱼大腹",
    taiyaki: "黄金鲷鱼烧",
    ebi_fry: "天妇罗大虾",
    blind_yokan: "抹茶羊羹",
    blind_onigiri: "炭烤饭团",
    berry_soap: "草莓奶油皂",
    mint_soap: "薄荷冰晶皂",
    cloud_soap: "海盐云朵皂",
    rainbow_soap: "彩虹千层皂",
    honey_soap: "琥珀蜂巢皂",
    geode_soap: "紫晶矿石皂",
    blind_nebula: "星云幻彩皂",
    blind_heart: "冰透爱心皂"
  },
  receipt: {
    brand: "三星平分鉴定小票",
    subDaily: function (dayStr) { return "墨羽主厨工坊 · 今日5刀 " + dayStr; },
    subDish: function (dishName) { return "墨羽主厨工坊 · 菜谱精切 " + dishName; },
    subRandom: "墨羽主厨工坊 · 随机五刀挑战",
    avgLabel: "综合端水指数",
    replayBtn: "再来一局",
    atelierBtn: "工坊",
    switchThemeBtn: "换主题",
    makeDare: function (avgAcc, maxGreedy, targetId) {
      var a = avgAcc.toFixed(2) + "%";
      var g = maxGreedy.toFixed(2) + "%";
      var greedyPart = maxGreedy <= 51.0 ? " 满血端水" : ("（最贪 " + g + "）");
      var isCny = window.SPLIT_SEASONS && window.SPLIT_SEASONS.ACTIVE_ID === "2027_lunar_new_year";
      if (targetId === "hongbao") return "压岁钱端水 " + a + greedyPart + "！甩给表弟PK，输了发红包";
      if (targetId === "bestie") return "我切出 " + a + greedyPart + "！甩给闺蜜PK，输了请奶茶";
      if (targetId === "bonus") {
        if (isCny) return "年夜饭端水 " + a + greedyPart + "！甩亲戚群PK，谁最会抢大肉";
        return "端水 " + a + greedyPart + "！甩同事群PK，谁最会画大饼";
      }
      return "我切出 " + a + greedyPart + "！甩给对象PK，输了请奶茶";
    },
    makeShareText: function (avgAcc, stamp, maxGreedy, worstName, modeTag) {
      return "【一刀分一半】" + modeTag + " 综合端水 " + avgAcc.toFixed(2) + "%（" + stamp + "）！最偏一刀切「" + worstName + "」拿走 " + maxGreedy.toFixed(2) + "%，敢来比比吗，输的请喝奶茶！";
    }
  },
  roundFeedback: function (youPct, themPct, targetId) {
    var diff = Math.abs(youPct - 50);
    var isCny = window.SPLIT_SEASONS && window.SPLIT_SEASONS.ACTIVE_ID === "2027_lunar_new_year";
    if (diff <= 0.3) return { cls: "perfect", surgical: true, crown: true, badge: "皇冠神刀 ±" + diff.toFixed(2) + "%", text: "误差不足 0.30%！殿堂皇冠神刀，肉眼微米卡尺！" };
    if (diff <= 1.0) return { cls: "perfect", surgical: true, crown: false, badge: "神刀 ±" + diff.toFixed(2) + "%", text: "端水战神！肉眼游标卡尺，三星御用主厨！" };
    if (diff <= 2.4) return { cls: "perfect", surgical: false, crown: false, badge: "极准 ±" + diff.toFixed(2) + "%", text: "稳得离谱，这刀法够意思！" };
    if (diff <= 5.5) {
      if (youPct > 50) return { cls: "close", surgical: false, crown: false, badge: "略贪 +" + diff.toFixed(2) + "%", text: "嘴上说平分，手悄悄往自己这边偏了" };
      return { cls: "close", surgical: false, crown: false, badge: "让了 " + diff.toFixed(2) + "%", text: "多让了一小口，今天你是大善人" };
    }
    if (youPct > 50) {
      if (targetId === "hongbao") return { cls: "greedy", surgical: false, crown: false, badge: "太黑 +" + diff.toFixed(2) + "%", text: "压岁钱这么分，表弟当场把红包告给二姨！" };
      if (targetId === "bonus") {
        if (isCny) return { cls: "greedy", surgical: false, crown: false, badge: "太黑 +" + diff.toFixed(2) + "%", text: "年夜饭大肉全夹自己碗里，亲戚群都看呆了！" };
        return { cls: "greedy", surgical: false, crown: false, badge: "太黑 +" + diff.toFixed(2) + "%", text: "年终奖这么分，打工搭子连夜跑路！" };
      }
      return { cls: "greedy", surgical: false, crown: false, badge: "巨贪 +" + diff.toFixed(2) + "%", text: "嘴上说平分，刀比心诚实，大头全归你了！" };
    }
    return { cls: "greedy", surgical: false, crown: false, badge: "让大头 -" + diff.toFixed(2) + "%", text: "大头全夹给别人，自己啃边角料？" };
  },
  finalVerdict: function (avgAcc, avgYou, maxGreedy, targetId) {
    var S = window.SPLIT_SEASONS && window.SPLIT_SEASONS.ACTIVE;
    var ov = S && S.stampOverrides;
    var isCny = S && S.id === "2027_lunar_new_year";
    if (avgAcc >= 97.5) return { stamp: (ov && ov.god) || "端水战神", gold: true, text: (S && S.verdictHint) || "平均误差不到 2.5%，跨年分蛋糕非你莫属！" };
    if (maxGreedy >= 60.0 || avgYou >= 54.5) {
      if (targetId === "hongbao") return { stamp: (ov && ov.boss) || "红包私吞王", gold: false, text: "最黑一刀顺走 " + maxGreedy.toFixed(2) + "%，表弟的压岁钱都被你算明白了！" };
      if (targetId === "bonus") {
        if (isCny) return { stamp: (ov && ov.boss) || "黑心分红掌柜", gold: false, text: "年夜饭顺走 " + maxGreedy.toFixed(2) + "%，亲戚一桌全盯着你碗！" };
        return { stamp: (ov && ov.boss) || "天选画饼王", gold: false, text: "最黑一刀顺走 " + maxGreedy.toFixed(2) + "%，这算盘全屋都听见了！" };
      }
      return { stamp: (ov && ov.thief) || "偷吃惯犯", gold: false, text: "嘴上说着一人一半，一刀偷偷顺走 " + maxGreedy.toFixed(2) + "%！" };
    }
    if (avgAcc >= 93.0) return { stamp: "靠谱搭子", gold: true, text: "基本公平，偶尔手抖，但还算能处" };
    if (avgYou <= 45.5) return { stamp: "贴心大善人", gold: false, text: "次次把大头让出去，新的一年多疼疼自己吧！" };
    return { stamp: "随缘手残党", gold: false, text: "左右摇摆毫无章法，这刀法全靠老天做主" };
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
