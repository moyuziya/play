(function (global) {
  'use strict';

  global.BLIND_LOCALE = {
    lang: 'cn',
    appTitle: '无字母盲打键盘',
    appSub: '客制化无刻盲打实验室',
    dailyBtn: '今日5词',
    labBtn: '工坊',
    duelBtn: '双人PK',
    sandboxBtn: '试轴台',
    hotBtn: '2027爆梗',
    endlessBtn: '无尽生存',
    scoreLabel: '总分',
    roundLabel: '本轮',
    soundPrefix: '轴体',
    mode26: '26键 ⇄',
    mode9: '9键 ⇄',
    switchTo9: '双人盲打 PK →',
    switchTo26: '双人盲打 PK →',
    deskPanelTitle: '客制化外设监控台',
    deskPanelSub: '实时声学配置 · 26键生涯精准热力图',
    deskAuditionBtn: '试听当前轴体',
    deskQuickTitle: '快捷竞技与解压模式',
    switchMode26: '切 26 键重测',
    switchMode9: '切 9 键重测',
    changeWordBtn: '换个词',
    dailyLockBtn: '重打本词',
    endlessRetryBtn: '放弃重开',
    endlessCashOutBtn: '结束结算',
    nextWordBtn: '下一个词 →',
    viewReportBtn: '查看盲打鉴定书 →',
    backToType: '返回盲打',
    closeText: '关闭',
    bkspLabel: '退格',
    legendHit: '命中',
    legendNear: '偏一键',
    legendFar: '偏远',
    legendMiss: '漏按',
    legendHoming26: 'F/J 定位',
    legendHoming9: '5 键定位',
    typedRowLabel: '输入',
    correctRowLabel: '正确',
    meta26Fmt: function (done, total) { return '全拼 ' + total + ' 键位 · ' + done + '/' + total; },
    meta9Fmt:  function (done, total) { return '九键 ' + total + ' 键位 · ' + done + '/' + total; },
    deltaPerfect: function (pts) { return '全中 +' + pts; },
    deltaGood:    function (pts) { return '微偏 +' + pts; },
    deltaBad:     function (pts) { return '翻车 ' + pts; },
    roastPerfect: '全中封神！你的手指是不是装了 GPS？',
    roastAlmost:  '就差一格！手指肌肉记忆差点封神！',
    roastSharp:   '很稳！只错了一两个小键位，妥妥老司机！',
    roastDriftR:  '全员向右漂移了一格，快校准你的大拇指！',
    roastDriftL:  '全员向左漂移了一格，屏幕是不是歪了？',
    roastChaos:   '这打出来的是外星摩斯密码吧，笑死我了！',
    rankPillFmt: function (rk, st, maxSt) { return rk + ' · ' + st + '/' + maxSt + '★'; },
    capsFmt: function (n) { return '键帽币 ' + n; },
    dailyHookOpenFmt: function (st) { return '今日5词未破 (+90起) · 连签 ' + st + '天 · 3天+180 / 7天+420'; },
    dailyHookDoneFmt: function (st) {
      var to3 = st < 3 ? (3 - st) : 0;
      var to7 = 7 - (st % 7);
      var tip = to3 > 0 ? ('再签' + to3 + '天领+180') : ('再签' + to7 + '天领+420');
      return '今日5词已破 ✓ · 连签 ' + st + '天 · ' + tip;
    },
    capsEarnedFmt: function (earned, total, dailyB, chestB, starsGained, reason) {
      if (reason === 'endless_zero') return '无尽单词需达 70% 才计键帽币（现有 ' + total + '币）';
      if (reason === 'low_acc') return '准度需达 60% 才计键帽币与星（现有 ' + total + '币）';
      var extra = [];
      if (starsGained > 0) extra.push('+' + starsGained + '★');
      if (chestB > 0) extra.push('连签宝箱+' + chestB);
      else if (dailyB > 0) extra.push('今日+' + dailyB);
      if (reason === 'phys_kbd') extra.push('实体键练手');
      return '获得 +' + earned + '币' + (extra.length ? ('（' + extra.join(' · ') + '）') : '') + ' · 现有 ' + total + '币';
    },
    labTitle: '客制化外设工坊 · 11章330词',
    labTabs: { chapters: '11大章节', gear: '键帽与轴体', bounties: '20项悬赏' },
    labGearThemesTab: '12款键帽',
    labGearSwitchesTab: '12轴×3板',
    labSecThemes: '12 款客制化键帽与阳极底壳（切换即生效）',
    labSecPlates: '定位板材质声学滤镜（3板 × 12轴 = 36种键音）',
    labSecSwitches: '12 款机械轴体按下/回弹物理合成声学（试听不扣币）',
    labOwned: '已装备',
    labEquip: '装备',
    labUnlockFmt: function (c) { return '解锁 ' + c + '币'; },
    labLackCaps: '键帽币不足，通关章节或领悬赏即可获得！',
    labClaimFmt: function (n) { return '领 +' + n + '币'; },
    labLockedFmt: function (n) { return '+' + n + '币'; },
    labClaimed: '已领',
    labChapterGoPrefix: '开打 ',
    labProgressFmt: function (st, maxSt, chDone, totalCh) { return '精通进度：' + st + '/' + maxSt + '★ · 通关章节 ' + chDone + '/' + totalCh; },
    labMode26Tab: '26键全拼',
    labMode9Tab: '9键九宫格',
    endlessBannerTitle: '无尽盲打生存赛（3♥ 越打越难）',
    endlessBannerSub: '准度不足70%扣1心，100%全中回1心！冲击15连破悬赏！',
    endlessGoBtn: '开打 →',
    endlessTitle: '无尽生存 · 盲打战报',
    endlessSubFmt: function (n, best) { return '本次连过 ' + n + ' 词 · 历史最高 ' + best + ' 词'; },
    endlessZeroBeat: '首词准度不足未能挺过，热身后再冲无尽连胜！',
    muteOn: '已静音',
    muteOff: '静音',
    seriesLabel: '墨羽 · 客制化外设实验室',
    reportTitle: '肌肉记忆盲打鉴定书',
    reportSub: '墨羽外设实验室 · 真实键位几何测算',
    statScore: '总得分',
    statSpeed: '手速(键/秒)',
    statPerfect: '全中词数',
    statEndlessCleared: '连过词数',
    pbNewFmt: function (pb) { return '新纪录！刷新历史最高 ' + pb + '%'; },
    pbKeepFmt: function (pb) { return '历史最佳 ' + pb + '%'; },
    pbEndlessNewFmt: function (n) { return '新纪录！无尽最高连过 ' + n + ' 词'; },
    pbEndlessKeepFmt: function (n) { return '无尽历史最高 ' + n + ' 词'; },
    physKbdNote: '实体键盘练手局（本地工坊照常积累，仅触屏计入周榜）',
    driftPerfect: '指法精准度极高，双指落点几乎贴合盲打圆心！',
    driftRight:   '指法诊断：你的击键重心整体偏右约 {v} 格，盲打时记得微微往左收。',
    driftLeft:    '指法诊断：你的击键重心整体偏左约 {v} 格，盲打时记得微微往右移。',
    driftCenter:  '指法诊断：左右重心很稳，主要误差来自上下排跨行键位！',
    worstBlunderFmt: function (word, typed, acc) {
      return '全场最离谱：把「' + word + '」敲成 ' + typed + '（' + acc + '%）';
    },
    worstFlawlessText: '满血零失误标本：全篇一字不差，机械键盘活体 GPS！',
    bossBarFmt: function (name, score, note) {
      return '榜一擂主 ' + name + ' · 战力 ' + score + (note ? (' · ' + note) : '');
    },
    bossBeatBannerFmt: function (myPower, bossPower) {
      return '新王登基！本局战力 ' + myPower + ' 挑落榜一 (' + bossPower + ')！';
    },
    bossTrailFmt: function (myPower, bossPower) {
      return '本局战力 ' + myPower + ' · 距全服榜一 (' + bossPower + ') 还差 ' + Math.max(1, bossPower - myPower);
    },
    myNewBossName: '你（新榜一）',
    modNobkspBadge: '禁退格模式 · 落子无悔',
    modBlitzBadgeFmt: function (sec) { return '限时速打 · 剩余 ' + sec + 's'; },
    modFlashBadge: '闪现记忆 · 2.2秒后隐题',
    modMasterBadgeFmt: function (sec) { return '大魔王 · 禁退格 · 剩余 ' + sec + 's'; },
    nobkspToast: '本章禁用退格！盲打全凭一次定音！',
    heatmapTitleFmt: function (weakKey, weakAcc, totalKeys) {
      return '26键生涯精准热力图（累计 ' + totalKeys + ' 键' + (weakKey ? (' · 最容易偏键：' + weakKey + ' ' + weakAcc + '%') : '') + '）';
    },
    heatmapEmpty: '打完任意 26 键局，点亮你的 26 键肌肉记忆热力图！',
    duelToHandoffBtn: '交接给 2P →',
    duelCapsEarnedFmt: function (earned, total, leftToday) {
      if (earned > 0) return '双人对决 +' + earned + ' 键帽币 · 今日还可领 ' + leftToday + ' 场（现有 ' + total + '币）';
      if (leftToday <= 0) return '今日双人领币已满 3 场，可继续无限免费 PK（现有 ' + total + '币）';
      return '任意一方准度需达 60% 才计双人奖励币（现有 ' + total + '币）';
    },
    duelShareBtn: '晒双人翻车战书',
    tapsLabel: '敲击',
    modeLabel: '模式',
    duelShareFmt: function (winner, p1Acc, p2Acc, p1Worst, p2Worst, penalty) {
      var tail = (p1Worst.acc === 100 && p2Worst.acc === 100)
        ? '双方全中封神！'
        : ('最惨一词：1P「' + p1Worst.word + '」' + p1Worst.acc + '%，2P「' + p2Worst.word + '」' + p2Worst.acc + '%！');
      return '双人无字母盲打对决：' + winner + '（' + penalty + '）！1P准度' + p1Acc + '% vs 2P准度' + p2Acc + '%，' + tail;
    },
    scoreNoteFmt: function (modeName, acc, speed, swName) {
      return modeName + ' ' + acc + '% · ' + speed + '键/s · ' + swName;
    },
    sandboxTitle: '自由试轴解压台',
    sandboxReadyWord: '随心狂敲听音',
    sandboxMetaFmt: function (th, sw, pl, taps) {
      return th + ' × ' + sw + ' × ' + pl + ' · 已敲 ' + taps + ' 次';
    },
    sandboxLeftBtn: '切定位板',
    sandboxRightBtn: '换下款轴体',
    sandboxExitBtn: '退出试轴',
    sandboxToast: '进入自由试轴台！狂敲听按下+回弹双段机械声！',
    duelModalTitle: '双人盲打竞速 · 谁来请奶茶',
    duelModalSub: '同题 5 词热梗盲打对决，结束后吐出双人翻车小票',
    duelSplitTitle: '面对面同屏 9 键抢打',
    duelSplitDesc: '上下倒置分屏 3×3 大键零误触，两人同时抢敲同一热梗词！',
    duelRelay26Title: '同机 26 键轮打 PK',
    duelRelay26Desc: '1P 先打 5 词 → 防偷看交接 → 2P 打同题 5 词，拼真实准度手速！',
    duelRelay9Title: '同机 9 键轮打 PK',
    duelRelay9Desc: '1P 与 2P 依次盲打同一组 9 键热梗词，晒对比小票分高下！',
    duelGoBtn: '开战 →',
    duelRoundFmt: function (cur, tot) { return '第 ' + cur + '/' + tot + ' 词'; },
    duelP1Label: '1P',
    duelP2Label: '2P',
    duelWaitOther: '已交卷，等对手...',
    duelDoneFmt: function (acc, pts) { return acc + '% (+' + pts + ')'; },
    duelExitBtn: '退出',
    duelNextBtn: '下一词 →',
    duelRelayBannerFmt: function (who) { return '【双人轮打 · 轮到 ' + who + '】'; },
    duelHandoffTitle: '1P 已完赛 · 准备交接给 2P',
    duelHandoffSub: '1P 成绩与翻车记录已保密锁定，请把手机递给 2P 挑战同题 5 词！',
    duelHandoffBtn: '我是 2P，开始盲打 →',
    duelWin1: '1P 获胜！',
    duelWin2: '2P 翻盘！',
    duelDraw: '棋逢对手平局！',
    duelPenaltyP1: '2P 请喝奶茶',
    duelPenaltyP2: '1P 请喝奶茶',
    duelPenaltyDraw: 'AA 各买一杯',
    duelReceiptTitle: '双人盲打对决鉴定书',
    duelReceiptSubFmt: function (modeLbl) { return modeLbl + ' · 同题 5 词盲打实战对比'; },
    duelRematchBtn: '再来一局 PK',
    duelBackSoloBtn: '回单人模式',
    stamps: [
      { min: 96, rank: 'S+', label: '盲打键神' },
      { min: 86, rank: 'S',  label: '黄金指法' },
      { min: 72, rank: 'A',  label: '肌肉记忆' },
      { min: 52, rank: 'B',  label: '偏键惯犯' },
      { min: 0,  rank: 'C',  label: '外星译电员' }
    ],
    shareBtn: '晒翻车战绩去挑战',
    shareHighBtn: '晒神级战绩去挑战',
    sharePerfBtn: '晒满血封神战绩',
    shareCardBtn: '生成战绩卡分享',
    copiedBtn: '长按上方战书复制，或直接截图！',
    sharedNativeDone: '已唤起分享卡片！',
    rankBtn: '周榜',
    rewardBtn: '赞赏',
    rewardDone: '感谢支持！',
    replayBtn: '再来一局',
    flipModeReplay: function (nextIsNine) { return nextIsNine ? '切9键' : '切26键'; },
    rankTitle: '无字母盲打 · 本周键神榜',
    rankMyPrefix: '我的名次：',
    rankLoading: '加载中...',
    rankPending: '排名同步中...',
    rankRetry: '榜单暂未就绪，请稍后再试',
    rankEmpty: '榜单虚位以待，打完一轮即可冲榜！',
    rankNotPart: '暂未上榜',
    rankOverLimit: '榜外继续冲分',
    rankNoScore: '暂无成绩',
    rankAnon: '匿名键神',
    rankPtsSuffix: ' 分',
    dailyToast: '已切到今日全网同题 5 词！',
    chapterToastFmt: function (name) { return '已进入 ' + name; },
    endlessToast: '无尽生存开打！3颗心挑战极限！',
    plateToastFmt: function (name) { return '定位板已切换为：' + name; },
    shareFmt: function (modeName, acc, rank, sampleWord, sampleTyped, isFlawless) {
      if (isFlawless) {
        return '我在《无字母盲打键盘》（' + modeName + '）打出 ' + acc + '% 满血全中 [' + rank + ']！一字不差盲打封神，敢来比比吗？';
      }
      return '我在《无字母盲打键盘》（' + modeName + '）测出 ' + acc + '% [' + rank + ']！盲打「' + sampleWord + '」竟敲成 ' + sampleTyped + '，敢来测测你的肌肉记忆吗？';
    }
  };
})(window);
