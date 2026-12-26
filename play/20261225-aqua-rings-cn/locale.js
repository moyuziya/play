window.AQUA_LOCALE = {
  lang: "cn",
  title: "童年水机套圈",
  coachFmt: function (rings, sec) { return "轻点微调 · 连按大浪 · " + Math.round(sec) + "秒套完 " + rings + " 圈！"; },
  pumpLeft: "左喷水柱",
  pumpRight: "右喷水柱",
  shellPrefix: "换壳：",
  vaultBtn: "典藏",
  jetBtn: "水柱",
  modeDailyBtn: "今日",
  modeEndlessBtn: "无尽",
  modeBossBtn: "榜一",
  modePvpBtn: "双人PK",
  cashOutBtn: "结算",
  clearedBadge: "已清关",
  settledBadge: "已结算",
  timeUpBadge: "时间到",
  comboPop: "双连！",
  lanternBlessPop: "福运 +5珍珠",
  lanternBlessToast: "蹭到祈福灯笼！+5 珍珠！",
  stageRingUnit: "圈",
  waveUnit: " 波",
  colon: "：",
  rankKickerFmt: function (rk, st, maxSt, coins) { return rk + " · " + st + "/" + maxSt + "★ · 珍珠 " + coins; },
  dailyHookOpenFmt: function (st) { return "今日30s未破 (+90起) · 连签 " + st + "天 · 3天+180 / 7天+420"; },
  dailyHookDoneFmt: function (st) {
    var to3 = st < 3 ? (3 - st) : 0;
    var to7 = 7 - (st % 7);
    var tip = to3 > 0 ? ("再签" + to3 + "天领+180") : ("再签" + to7 + "天领+420");
    return "今日30s已破 ✓ · 连签 " + st + "天 · " + tip;
  },
  coinsEarnedFmt: function (earned, total, dailyB, chestB, starsGained, reason) {
    if (reason === "endless_zero") return "无尽至少清过 1 波才计珍珠（现有 " + total + "）";
    if (reason === "stage_fail") return "关卡需全清关才计星与珍珠（现有 " + total + "）";
    if (reason === "boss_fail") return "差一点就能掀翻擂主（现有 " + total + " 珍珠）";
    if (reason === "min_rings") return "本局至少套进 3 圈才计珍珠（现有 " + total + "）";
    var extra = [];
    if (starsGained > 0) extra.push("+" + starsGained + "★");
    if (chestB > 0) extra.push("连签宝箱+" + chestB);
    else if (dailyB > 0) extra.push("今日+" + dailyB);
    return "获得 +" + earned + " 珍珠" + (extra.length ? ("（" + extra.join(" · ") + "）") : "") + " · 现有 " + total;
  },
  vaultTitle: "深海典藏馆 · 30关90★",
  vaultTabs: { stages: "30关海渊", gear: "典藏升级", bounties: "20项悬赏" },
  vaultGearShellsTab: "7款外壳",
  vaultGearRingsTab: "5套彩圈",
  vaultGearJetTab: "5级水柱",
  vaultSecShells: "7 款典藏水机外壳（含新春锦鲤池 · 试听不扣珍珠）",
  vaultSecRings: "5 套晶透彩圈材质（切换即刻生效）",
  vaultSecJet: "升级水柱喷口（海渊/无尽/榜一生效，今日30s统一标准）",
  vaultProgressFmt: function (st, maxSt, done, total) { return "深海星级：" + st + "/" + maxSt + "★ · 已破关卡 " + done + "/" + total; },
  vaultOwned: "已装备",
  vaultEquip: "装备",
  vaultUnlockFmt: function (c) { return "解锁 " + c + "珍珠"; },
  vaultAudition: "试听",
  vaultUpgradeFmt: function (c) { return "升级 " + c + "珍珠"; },
  vaultUpgraded: "已升级",
  vaultMaxed: "已满级",
  vaultClaimFmt: function (n) { return "领 +" + n + "珍珠"; },
  vaultLockedFmt: function (n) { return "+" + n + "珍珠"; },
  vaultClaimed: "已领",
  vaultPlayPrefix: "开按 ",
  pvpBannerTitle: "双人同屏水柱互坑（面对面抢5分）",
  pvpBannerSub: "同缸抢圈！金圈2分、对位高压吹飞 + 满压肥皂泡糊屏！",
  pvpGoBtn: "开战 →",
  bossBannerTitle: "踢馆全服榜一擂主（异步攻擂）",
  bossBannerSubFmt: function (name, targetSec) { return "擂主【" + name + "】(" + targetSec + "s) 会定时喷水发泡泡搅局！"; },
  bossGoBtn: "踢馆 →",
  bossDefaultName: "深海圈皇",
  bossHdrShort: "榜一攻擂",
  bossBannerNameFmt: function (name, ghostDone, total) { return "榜一 " + name + " · 进度 " + ghostDone + "/" + total; },
  bossTargetFmt: function (sec) { return "限时 " + sec + "s"; },
  bossCoachFmt: function (name, rings) { return "顶住擂主喷水干扰！抢先套满 " + rings + " 圈！"; },
  bossWaveToast: function (name) { return name + " 掀起暗流和泡泡！快戳破！"; },
  bossFollowBonusToast: "老粉彩蛋生效：开局获赠 +1.5s 护潮时间！",
  bossWinToast: "顶住干扰掀翻擂主！荣登新任深海榜一！",
  bossWinStamp: "新任榜一",
  bossLoseStamp: "擂主守擂",
  bossLoseVerdict: function (name, left) { return "还差 " + left + " 圈就能把【" + name + "】拉下王座，升一级水柱再来！"; },
  bossWinDare: function (name, sec) { return "顶住泡泡糊屏 " + sec + "秒掀翻榜一【" + name + "】！谁敢来踢我的馆？"; },
  bossLoseDare: function (name, rings, total) { return "踢馆榜一【" + name + "】套进 " + rings + "/" + total + " 圈惜败，敢来替我报仇吗？"; },
  endlessBannerTitle: "无尽深海速通赛（3♥ 逐波提速）",
  endlessBannerSub: "穿越6大水箱，金圈+1.5s清台回1♥，随时可结算！",
  endlessGoBtn: "开按 →",
  endlessWaveHdrFmt: function (w, worldName) { return "第" + w + "波·" + worldName; },
  endlessWaveClearToast: function (w, healed) { return "第 " + w + " 波清台！" + (healed ? "金圈回 1♥！" : "") + "进入下一波！"; },
  endlessWaveFailToast: function (hearts) { return "时间到！扣 1♥（余 " + hearts + "♥）重挑战本波！"; },
  dailyHdrFmt: function (shellShort) { return "今日·" + shellShort; },
  stageHdrFmt: function (num, name) { return "第" + num + "关·" + name; },
  dailyToast: "已切回今日同题 30s 公平速通！",
  endlessToast: "无尽深海开按！3颗心挑战无限波次！",
  stageToastFmt: function (num, name) { return "入潜第 " + num + " 关：" + name; },
  jetUpgradedToast: function (lv) { return "水柱升至 Lv." + lv + "！推力与聚流全面增强！"; },
  hazardCurrent: "洋流暗涌",
  hazardMoving: "移动针位",
  hazardBumper: "珊瑚礁挡板",
  pvp: {
    exitBtn: "退出",
    exitConfirmBtn: "确认?",
    exitConfirmToast: "再点一次「确认?」退出双人对战",
    p1Tag: "蓝方",
    p2Tag: "红方",
    p1Left: "蓝左喷",
    p1Right: "蓝右喷",
    p2Left: "红左喷",
    p2Right: "红右喷",
    sabChargeFmt: function (pct) { return pct >= 100 ? "⚡搞事波!" : ("充能 " + pct + "%"); },
    coach: "面对面抢5分！金圈2分 · 满充能放泡泡搅局！",
    stealPop: "对位吹飞！",
    stealToast: function (who) { return who + " 高压对位吹飞对手套圈！"; },
    sabToast: function (who) { return who + " 放出肥皂泡糊屏！快戳破！"; },
    otToast: "平分加时！下一圈进针直接绝杀！",
    goldScorePop: "+2分 金圈!",
    scorePop: "+1分!",
    winBlueHeadline: "蓝方稳稳拿下水机！",
    winRedHeadline: "红方制霸全场水柱！",
    drawHeadline: "手速旗鼓相当！",
    winBlueBeat: function (diff) { return diff >= 3 ? "蓝方全程压制夺胜" : "蓝方险胜锁定胜局"; },
    winRedBeat: function (diff) { return diff >= 3 ? "红方全程压制夺胜" : "红方绝杀反超夺胜"; },
    drawBeat: "双人平分秋色",
    stampSabotage: "水机搞事王",
    stampDuel: "手速对决",
    betsFmt: function (loser, winner) {
      return [
        "判决执行：" + loser + "请" + winner + "喝一杯全糖珍珠奶茶，不许赖账！",
        "判决执行：今晚" + loser + "承包" + winner + "一杯冰美式，立刻下单！",
        "判决执行：" + loser + "请" + winner + "吃下一顿饭后甜品，手速服不服？",
        "判决执行：" + loser + "当场夸" + winner + "三句“水机战神”！"
      ];
    },
    drawBet: "判决执行：平局谁也不服，立刻再来一局定奶茶归属！"
  },
  copyBtn: "晒战绩去挑战",
  copyHighBtn: "晒神速清关去挑战",
  copyEndlessBtn: "晒无尽战绩去挑战",
  copyPvpBtn: "晒双人判决书",
  copiedBtn: "长按上方战书复制，或直接截图！",
  shareCardBtn: "转发给发小比手速",
  rankBtn: "全站榜",
  rewardBtn: "赞赏",
  rewardDone: "感谢支持！",
  rankTitle: "本周水机速通榜",
  rankLoading: "榜单加载中...",
  rankPending: "排名同步中...",
  rankRetry: "榜单暂未就绪，请稍后再试",
  rankEmpty: "本周暂无上榜记录，来抢第 1 名！",
  rankMyPrefix: "我的名次：",
  rankOverLimit: "500+",
  rankNoScore: "本期无成绩",
  rankNotPart: "暂未上榜",
  rankAnon: "热心玩家",
  pbNewFmt: function (sec) { return "新纪录！刷新最快清关 " + sec + "s"; },
  pbEndlessNewFmt: function (w) { return "新纪录！无尽最高连过 " + w + " 波"; },
  pbEndlessKeepFmt: function (w) { return "无尽历史最高 " + w + " 波"; },
  formatRankScore: function (sc) {
    var n = Number(sc || 0);
    if (n >= 1000) {
      var sec = Math.max(1.0, 30.0 - (n - 1000) / 100.0);
      return sec.toFixed(2) + "s 清关";
    }
    return Math.round(n / 100) + "/8 圈";
  },
  ringToast: function (count, total, isGold, isCombo, isEndless) {
    if (count >= total) return total + "/" + total + " 完美清关！";
    if (isGold) return isEndless ? ("金圈 +1.5s，清台回1♥！(" + count + "/" + total + ")") : ("金圈减时 -1.00s！(" + count + "/" + total + ")");
    if (isCombo) return "双连进针！(" + count + "/" + total + ")";
    if (count === total - 1) return "最后 1 环！轻点微调别狂按！(" + count + "/" + total + ")";
    return "进针！(" + count + "/" + total + ")";
  },
  result: {
    seriesDaily: function (dayStr) { return "深海典藏 · 今日30s " + dayStr; },
    seriesStage: function (num, stars) { return "深海典藏 · 第" + num + "关 " + stars; },
    seriesEndless: function (w, best) { return "无尽速通 · 连过 " + w + "波 (最高" + best + "波)"; },
    seriesPvp: function () { return "同屏双人 · 面对面水柱互坑"; },
    seriesBoss: function (name) { return "全服榜一攻擂 · vs " + name; },
    brand: "童年水机速通质检卡",
    brandEndless: "无尽深海速通质检卡",
    brandPvp: "童年水机手速判决书",
    brandBoss: "全服榜一踢馆战报",
    sub: "90s 复古掌机 · 真实水流手感实测",
    clearedLabel: "清关用时",
    partialLabel: "套中圈数",
    endlessLabel: "连过波数",
    pvpLabel: "蓝红比分",
    statRings: "套中圈数",
    statPumps: "按压次数",
    statPace: "水柱等级",
    statPvpSteals: "对位吹飞拦截",
    statPvpSabs: "发动搞事波",
    statBossTarget: "擂主守擂时限",
    dailyFairJet: "标准水柱 (公平竞速)",
    statGold: "金圈减时",
    statGoldEndless: "金圈加成",
    goldHit: "已入柱 (-1.00s)",
    goldHitEndless: "已入柱 (+1.5s / 清台+1♥)",
    goldMiss: "未入柱",
    pumpsUnit: " 次",
    countUnit: " 次",
    replayBtn: "再来一局",
    nextStageBtn: "下一关 →",
    switchShellBtn: "换壳",
    vaultBtn: "典藏",
    beatFmt: function (pct) { return "童年手速击败约 " + pct + "% 玩家"; },
    makeShareText: function (cleared, rings, total, used, pumps, stamp, modeLabel, isEndless, waves, totalRunRings) {
      if (isEndless) {
        return "【童年水机套圈】无尽赛连破 " + (waves || 0) + " 波（共套 " + (totalRunRings || 0) + " 圈，" + stamp + "）！发小敢来比手速吗，慢的请奶茶！";
      }
      if (cleared) {
        return "【童年水机套圈】" + modeLabel + " " + used.toFixed(2) + "秒 " + rings + "/" + total + " 全清关（" + stamp + "，按了" + pumps + "次）！发小敢来比手速吗，慢的请奶茶！";
      }
      return "【童年水机套圈】" + modeLabel + " 套进 " + rings + "/" + total + " 个圈（" + stamp + "），最后那两环快把血压拉满了！谁能清关？";
    },
    makePvpShareText: function (winnerLabel, p1Score, p2Score, steals, betLine) {
      return "【童年水机双人互坑】" + winnerLabel + "（蓝 " + p1Score + ":" + p2Score + " 红，对位吹飞 " + steals + " 次）！" + betLine;
    },
    makeBossShareText: function (won, bossName, used, rings, total) {
      if (won) return "【童年水机套圈】顶住反向暗流和泡泡糊屏，" + used.toFixed(2) + "秒掀翻榜一【" + bossName + "】！谁敢来攻我的擂台？";
      return "【童年水机套圈】踢馆榜一【" + bossName + "】套进 " + rings + "/" + total + " 圈惜败！你敢来替我报仇吗？";
    },
    verdict: function (cleared, rings, total, elapsed, pumps, isEndless, waves) {
      if (isEndless) {
        if (waves >= 5) return { stamp: "深海无尽圈神", gold: true, text: "无尽连破 " + waves + " 波！深海涡流全被你拿捏了！", dare: "无尽模式连过 " + waves + " 波！甩给发小PK，输了请奶茶" };
        if (waves >= 1) return { stamp: "稳健潜航手", gold: true, text: "成功连破 " + waves + " 波海底水机！升级水柱还能冲更远！", dare: "我无尽套圈连过 " + waves + " 波！敢来刷新记录吗？" };
        return { stamp: "深海试水员", gold: false, text: "深海洋流有点凶！去典藏馆升一级水柱再战！", dare: "深海无尽套圈太刺激了，你来试试能撑几波！" };
      }
      if (cleared && elapsed <= 14.0) {
        return { stamp: "90后水机战神", gold: true, text: elapsed.toFixed(2) + " 秒神速清台！小时候绝对按坏过三台！", dare: "我 " + elapsed.toFixed(2) + " 秒套完 " + total + " 圈！发给发小PK，慢的请奶茶" };
      }
      if (cleared) {
        return { stamp: "泡泡指法宗师", gold: true, text: rings + "/" + total + " 全部进针！最后那一个圈没把你急哭吧？", dare: "我 " + elapsed.toFixed(2) + " 秒清关！发给发小PK，输了请奶茶" };
      }
      if (rings >= Math.ceil(total * 0.6)) {
        return { stamp: "手酸潜力股", gold: false, text: "差最后 " + (total - rings) + " 个圈飘在针尖不肯落，经典童年血压拉满！", dare: "我套进了 " + rings + "/" + total + " 圈（按了 " + pumps + " 次），谁能清关请奶茶！" };
      }
      return { stamp: "狂按塑料壳选手", gold: false, text: "按了 " + pumps + " 次水花四溅，彩圈全在蹦迪！试试轻点控水流！", dare: "我只套了 " + rings + "/" + total + " 圈，童年水机居然把我难住了！" };
    }
  }
};
