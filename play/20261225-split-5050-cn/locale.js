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
  deckOnlineDuelLabel: "联机/双人",
  duel: {
    modalTitle: "双人抢切 PK · 谁输谁请客",
    modalSub: "3局2胜零延迟对决 · 切完出热敏欠条",
    modeFaceTitle: "面对面抢切（桌面双人）",
    modeFaceDesc: "蓝方在上(180°倒置) · 红方在下，先出神刀(≤±2.5%)立刻给对手提速 +35%！",
    modeRelayTitle: "递机同题接力（单手轮切）",
    modeRelayDesc: "红方先切3道隐分题，再递给蓝方切同题，最后双线并排揭晓谁最黑心！",
    wagerLabel: "输家请客约定（写入热敏红章）",
    wagers: [
      { id: "boba", label: "请喝奶茶", stampSuffix: "请喝奶茶" },
      { id: "coffee", label: "请喝咖啡", stampSuffix: "请喝咖啡" },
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
    iouDareFmt: function (lose, wager) { return "立字为据：" + lose + "说话算数" + wager + "，晒图给好友全员见证！"; },
    iouShareFmt: function (win, lose, scoreStr, wager) {
      return "【一刀分一半·双人欠条】" + scoreStr + "！" + win + "一刀封神，特批" + lose + wager + "，不服再来三局！";
    },
    switchWagerBtn: "换约定",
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
  online: {
    modalTitle: "联机抢切 & 每日同题PK",
    modalTitleOffline: "每日同题 & 双人抢切",
    modalSubOnline: "在线 1v1 实时抢切 · 今日全服同题 · 同屏双人",
    modalSubOffline: "UTC+8 今日全服同题比拼 · 同屏双人抢切",
    tabOnline: "在线1v1",
    tabDailySync: "今日全服同题",
    tabLocal: "同屏双人",
    nickLabel: "选择你的主厨名号（印入跨城欠条）",
    wagerLabel: "跨城请客约定（写入双方真名欠条）",
    nicks: ["三星刀神", "端水大师", "甜品杀手", "深夜主厨"],
    rivalNicks: ["甜品刺客·阿杰", "面点大师·小林", "端水宗师·阿Ken", "板前刀客·阿哲"],
    quickBtn: "一键随机秒匹（3秒开切）",
    createBtn: "建房拿 4 位房号",
    joinBtn: "输房号进房",
    cancelBtn: "取消等待",
    keyClear: "清空",
    keyBack: "退格",
    keyJoinGo: "进房开切",
    roomBadgeFmt: function (code) { return "房号 " + code; },
    waitingHostFmt: function (code) { return "已建房【" + code + "】，把下方房号/链接发好友直进"; },
    joiningFmt: function (code) { return "正在进入房间【" + code + "】..."; },
    queuingText: "正在全服匹配刀神对手（3秒内必开局）...",
    matchedFmt: function (rival) { return "已匹配对手：" + rival + "！立刻开切！"; },
    rivalAiming: "对手瞄准中...",
    rivalLockedFmt: function (sec) { return "对手已封刀！限时 " + sec.toFixed(1) + "s"; },
    youLockedWait: "你已封刀！等待对手...",
    rivalCutDoneFmt: function (err) { return "对手已落刀 ±" + err.toFixed(2) + "%"; },
    rivalLeftFallback: "对手网络暂离，已平滑续切本局！",
    rivalLeftReceipt: "对手已离房，点「再战一局」可直接开新局！",
    rematchWait: "等待对手同意...",
    rematchOfferFmt: function (rival) { return rival + " 邀请再战一局！点「再战一局」接招"; },
    emotes: [
      { id: "clap", label: "稳了" },
      { id: "sweat", label: "手抖了吧" },
      { id: "tea", label: "奶茶归我" },
      { id: "fire", label: "刀神驾到" }
    ],
    iouBrand: "跨城联机请客欠条",
    iouSubFmt: function (roomCode) { return "墨羽主厨工坊 · 在线1v1实时抢切 · 房号 " + roomCode; },
    iouSubQuick: "墨羽主厨工坊 · 在线1v1实时秒匹 3局2胜",
    iouScoreLabel: "在线 1v1 比分",
    iouVerdictFmt: function (win, lose, winAvg, loseAvg, wager) {
      return win + " (" + winAvg.toFixed(2) + "%) 击败 " + lose + " (" + loseAvg.toFixed(2) + "%) · 跨城请客欠条生效！";
    },
    iouDareFmt: function (lose, wager, isSim) {
      if (isSim) return "秒匹封神：" + lose + "甘拜下风！晒今日同题小票邀好友来战！";
      return "跨城立据：" + lose + "爽快认账" + wager + "，晒图发给对方兑现！";
    },
    iouCopyBtn: "晒跨城欠条",
    coinsTipFmt: function (earned, total) { return "在线1v1完赛 +" + earned + "币 · 现有 " + total + "币"; },
    iouShareFmt: function (win, lose, scoreStr, wager, dayStr) {
      return "【一刀分一半·跨城联机欠条】" + scoreStr + "！" + win + "在线抢切获胜，立据" + lose + wager + "！（" + dayStr + " 实测）";
    }
  },
  dailySync: {
    paneHint: "每日按北京时间（UTC+8）自动同步全服 5 道同题，无需任何代码！点下方「今日第 1–5 刀」即可与好友切同一道菜比 0.01% 精度！",
    datePillFmt: function (dayStr, themeLabel) { return "今日全服同题 · " + dayStr + "（" + themeLabel + " · UTC+8 自动同步）"; },
    dishRowPrefixFmt: function (n) { return "今日第 " + n + " 刀"; },
    playDishBtn: "单刀比拼",
    playAllBtn: "开切今日全服同题 5 刀 →",
    receiptDailyTagFmt: function (dayStr, cutIdx, dishShort) {
      return "全服同题 " + dayStr + " · 第" + cutIdx + "刀「" + dishShort + "」";
    },
    posterDailyTagFmt: function (dayStr, cutIdx, dishShort) {
      return "每日全服同题 " + dayStr + " · 今日第 " + cutIdx + " 刀「" + dishShort + "」· 晒图直比";
    },
    receiptDuelTagFmt: function (dayStr) {
      return "双人同盘裁决 · " + dayStr + "（UTC+8）· 0.01% 真实面积";
    },
    posterDuelTagFmt: function (dayStr) {
      return "官方热敏欠条凭证 · " + dayStr + "（UTC+8）· 0.01% 真实面积实测";
    },
    dishToastFmt: function (n, dishName) {
      return "今日第 " + n + " 刀【" + dishName + "】全服同题已就位！";
    }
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
  growth: {
    postCommentBtn: "带小票评论区盖楼",
    postNoteBtn: "发挑战笔记",
    savePosterBtn: "存小票图",
    savedShort: "已存图 ✓",
    sharePosterBtn: "发小票海报挑战",
    shareDmBtn: "私信发图",
    xhsFollowHint: "喜欢本作？点右上角「···」→「关注作者」追更节庆新菜",
    commentDone: "已带热敏小票跳回评论区！",
    noteDone: "挑战笔记已带高清小票图就绪！",
    savedAlbum: "高清 3:4 热敏小票海报已保存！",
    posterModalTitle: "3:4 高清热敏小票海报",
    posterModalTip: "长按海报保存相册，去评论区盖楼或甩给好友PK",
    posterSavedFallback: "已为你生成热敏小票图，长按保存发评论区晒图吧！",
    supporterToast: "感谢老粉支持！主厨私藏典藏名刀与紫檀金丝板已在工坊静默就位",
    supporterBanner: "老粉静默典藏生效：主厨私藏鎏金名刀 & 紫檀金丝板已就位（纯外观）",
    cloudRestored: "云端 90★ 主厨档案已自动同步",
    posterMathBadge: "0.01% 实测",
    posterShotTagSolo: "切面实拍 · 真实面积核验",
    posterShotTagDuel: "双人双线实拍 · 公平裁决",
    posterShotTagLive: "正在挑战 · 精准切半",
    posterWorstLabel: "最偏一刀",
    posterBestLabel: "封神一刀",
    posterDecisiveLabel: "决胜一局",
    posterLiveLabel: "当前主菜",
    posterGearPrefix: "装备：",
    posterFooter: "墨羽主厨工坊 · 一刀分一半",
    posterCta: "搜索「一刀分一半」立刻开切",
    posterFiveCutTagFmt: function (dayStr, worstCutNo, dishShort) {
      return "每日全服同题 " + dayStr + " · 5刀总评（最偏第" + worstCutNo + "刀 " + dishShort + "）";
    },
    posterSweepRowLeft: "R3 提前零封收官",
    posterSweepRowRight: "2:0 横扫定局",
    posterIouSignLine: "败方画押：____________  兑现期限：3日内",
    posterDuelBarPrefix: "精准 ",
    posterLiveTitle: "三星刀神精准挑战",
    posterLiveSub: "真实多边形面积裁决 · 来比比谁是端水战神",
    desktopCourseTitle: "本局菜单进度",
    desktopNowTag: "当前",
    desktopNextTag: "待切",
    desktopKeyTip: "点菜板直接落刀 · 空格键亦可快切",
    noteTitleSoloFmt: function (avgAcc, stamp) {
      return ("一刀切出" + avgAcc.toFixed(1) + "%！" + stamp).slice(0, 20);
    },
    noteTitleEndlessFmt: function (cuts) {
      return ("无尽刀神连过" + cuts + "刀！敢来比吗").slice(0, 20);
    },
    noteTitleDuelFmt: function (loseName, wagerLabel, isTie) {
      if (isTie) return "双人抢切罕见打平！AA干杯".slice(0, 20);
      return ("双人抢切欠条：" + loseName + wagerLabel).slice(0, 20);
    },
    noteBodySoloFmt: function (avgAcc, stamp, worstName, maxGreedy) {
      return "刚在《一刀分一半》切出综合端水 " + avgAcc.toFixed(2) + "%（" + stamp + "）！最偏一刀切「" + worstName + "」偏了 " + Math.abs(maxGreedy - 50).toFixed(2) + "%。附上 0.01% 实测热敏小票和切面实拍，评论区交出你的战绩！ #一刀分一半 #解压小游戏 #情侣日常";
    },
    noteBodyDuelFmt: function (scoreStr, winName, loseName, wagerLabel, isTie) {
      if (isTie) return "同屏双人面对面抢切出炉（" + scoreStr + "），双方误差居然势均力敌！附上双线切面实拍，今天 AA 干杯！ #一刀分一半 #双人小游戏 #闺蜜互动";
      return "同屏双人面对面抢切 3 局 2 胜出炉（" + scoreStr + "）！" + winName + "一刀封神，热敏请客欠条大红盖章：" + loseName + wagerLabel + "！附上双方双线切面实拍，敢拉对象/闺蜜来一局吗？ #一刀分一半 #双人小游戏 #闺蜜互动";
    }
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
  atelierTabs: { menu: "30道菜谱", gear: "名刀与砧板", bounties: "24项悬赏", museum: "荣誉馆" },
  forge: {
    lvFmt: function (lv) { return "锻造 Lv." + lv; },
    btnFmt: function (nextLv, cost) { return "锻造Lv." + nextLv + " · " + cost + "币"; },
    maxTag: "满锻臻品",
    toastFmt: function (name, lv) { return name + " 锻造至 Lv." + lv + "！刀气流光升级"; },
    rankedFairNote: "排位与在线1v1自动锁齐基础刀速，拼纯手感"
  },
  dragPractice: {
    modeShort: "练习画刀",
    badge: "练习模式 · 单菜封顶1★ · 不计榜",
    receiptNote: "本局使用自由画刀（练习模式）：不计排行榜/皇冠/无尽纪录，切回「快刀落点」冲榜！",
    toast: "已切「练习画刀」：无压力练手感（封顶1★/不计榜）"
  },
  museum: {
    title: "历代节庆荣誉博物馆",
    subFmt: function (honorStars, crowns) { return "历代节庆荣誉 +" + honorStars + "★ · 皇冠大师 " + crowns + "/30👑"; },
    activeTag: "当季热映",
    archiveTag: "历代典藏",
    earnedFmt: function (st) { return "历史已获 " + st + "★"; },
    emptyHint: "换季后旧季菜品星级自动永久封存于此，不丢一星！"
  },
  rankTabs: { accuracy: "本周端水榜", endless: "无尽刀神榜" },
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
  copyShortBtn: "晒小票战绩",
  copiedBtn: "长按上方战报复制，或直接截图！",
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
      if (targetId === "hongbao") return "年味端水 " + a + greedyPart + "！晒给表弟PK，输的请糖葫芦";
      if (targetId === "bestie") return "我切 " + a + greedyPart + "！闺蜜PK，输的请奶茶";
      if (targetId === "bonus") {
        if (isCny) return "年夜饭 " + a + greedyPart + "！亲戚PK，输的洗碗";
        return "端水 " + a + greedyPart + "！同事PK，谁爱画大饼";
      }
      return "我切 " + a + greedyPart + "！对象PK，输的请奶茶";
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
      if (targetId === "hongbao") return { cls: "greedy", surgical: false, crown: false, badge: "太黑 +" + diff.toFixed(2) + "%", text: "年味大肉全夹自己碗里，表弟当场把勺递给你去洗碗！" };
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
      if (targetId === "hongbao") return { stamp: (ov && ov.boss) || "年味独享王", gold: false, text: "最偏一刀独占 " + maxGreedy.toFixed(2) + "%，年夜饭这波洗碗归你了！" };
      if (targetId === "bonus") {
        if (isCny) return { stamp: (ov && ov.boss) || "年夜饭洗碗掌柜", gold: false, text: "年夜饭偏了 " + maxGreedy.toFixed(2) + "%，亲戚一桌全盯着你碗！" };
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
