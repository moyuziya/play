(function (global) {
  'use strict';

  global.PIANO_LOCALE = {
    lang: 'cn',
    appTitle: '热歌秒弹琴',
    subtitle: '40首全网爆火热歌 · 120套谱面 · 全乐队实时伴奏与长按延音',
    dailyChip: '今日同曲',
    dailyBadge: '今日同曲',
    startBtn: '开始 3秒带入',
    previewBtn: '试听',
    previewToast: '正在播放原曲副歌旋律试听...',
    medleyBtn: '无尽串烧',
    medleyShortBtn: '串烧',
    shuffleBtn: '切歌',
    songbookBtn: '工坊',
    guideOn: '导唱',
    guideOff: '伴奏',
    loopOn: '循环开',
    loopOff: '循环',
    modeRhythm: '节奏',
    modeWait: '跟弹',
    modeGhost: '幽灵',
    timbres: {
      grand: '钢琴',
      musicbox: '八音盒',
      synth: '电钢',
      guzheng: '玉筝',
      organ: '风琴'
    },
    cats: {
      all: '全部40首',
      hot: '全网热歌',
      virtuoso: '国风炫技',
      heal: '深夜治愈'
    },
    leadInLabel: '伴奏带入 · 短音轻点 长条按住',
    leadInGo: '接棒演奏！',
    waitHint: '跟弹模式：短音轻点，长条按住不放',
    waitHoldHint: '继续按住长音条，听旋律完整延展！',
    rhythmHint: '短音轻点 · 长条按住直到顶端松手',
    ghostHint: '幽灵炫技 · 音符下坠渐隐，凭耳感盲弹！',
    holdingHint: '长按延音中 · 保持按住',
    holdLabel: '按住',
    loopToast: '本遍准确度 {acc}% · 无缝循环第 {lap} 遍！',
    loopBestToast: '本遍 {acc}% 刷新最高 {rank}！无缝第 {lap} 遍',
    medleyNextToast: '无尽串烧第 {n} 首过关！生命 +1 · 切下一首 {spd}',
    medleyFailTitle: '无尽串烧 · 连弹战报',
    medleyFailSub: '连克 {n} 首 · 最高 {combo} 连击',
    seriesLabel: '墨羽 · 音乐殿堂',
    scoreTitle: '钢琴演奏成绩单',
    scoreSub: '墨羽音乐实验室 · 真实长按延音判定',
    beatFmt: function (pct) { return '手速与长按控音击败约 ' + pct + '% 玩家'; },
    practiceBeat: '跟弹模式为热身练习，切「节奏模式」冲 S+、拿星与周榜',
    slowBeat: '0.75x 慢速热身不计星与周榜，切 1.0x/1.25x/幽灵 冲 S+',
    failBeat: '准确度需达 60% 以上方计入音符与精通星，加油再试！',
    medleyZeroBeat: '首曲未满60%或3心耗尽，热身后再冲连弹高分！',
    strayLabel: '按偏',
    sbProgressFmt: function (sp, total, stars, maxStars) {
      return '全曲库精通：' + stars + ' / ' + maxStars + '★ · S+ ' + sp + ' / ' + total + ' 首';
    },
    coinFmt: function (n) { return '音符 ' + n; },
    rankPillFmt: function (rk, st, maxSt) { return rk + ' · ' + st + '/' + maxSt + '★'; },
    dailyHookOpenFmt: function (st) {
      return '今日同曲未破 (+90起) · 连签 ' + st + '天 · 3天+180 / 7天+420';
    },
    dailyHookDoneFmt: function (st) {
      var to3 = st < 3 ? (3 - st) : 0;
      var to7 = 7 - (st % 7 || 7);
      var tip = to3 > 0 ? ('再签' + to3 + '天领+180') : ('再签' + to7 + '天领+420');
      return '今日同曲已破 ✓ · 连签 ' + st + '天 · ' + tip;
    },
    coinsEarnedFmt: function (earned, total, dailyB, chestB, starsGained, isNoReward) {
      if (isNoReward) return '练习/未达60%不计音符（现有 ' + total + '）';
      var extra = [];
      if (starsGained > 0) extra.push('+' + starsGained + '★');
      if (chestB > 0) extra.push('连签宝箱+' + chestB);
      else if (dailyB > 0) extra.push('今日+' + dailyB);
      return '获得 +' + earned + ' 音符' + (extra.length ? ('（' + extra.join(' · ') + '）') : '') + ' · 现有 ' + total;
    },
    studioTabs: { songs: '40首曲库', studio: '音色与舞台', bounties: '20项悬赏' },
    studioSecTimbres: '五款实录级琴音（实时物理延音合成）',
    studioSecStages: '四座音乐厅实景舞台（切换即生效）',
    studioOwned: '已装备',
    studioEquip: '装备',
    studioUnlockFmt: function (c) { return '解锁 ' + c + '音符'; },
    studioLackCoins: '音符不足，演奏热歌或领悬赏即可获得！',
    studioClaimFmt: function (n) { return '领 +' + n; },
    studioLockedFmt: function (n) { return '+' + n + '音符'; },
    studioClaimed: '已领',
    medleyCardTitle: '无尽串烧马拉松（3♥ 递增提速）',
    medleyCardSub: '连续挑战随机热歌，连击跨曲不断，冲击 60 连击与串烧悬赏！',
    medleyGoBtn: '开演 →',
    sharePrefix: '【热歌秒弹琴】',
    shareDailyPrefix: '【热歌秒弹琴·今日同曲】',
    rankPtsSuffix: ' 分',
    statAcc: '演奏准确度',
    statPerfect: '完美落键',
    statCombo: '最高连击',
    statMode: '演奏模式',
    replayBtn: '再练一遍',
    nextRandomBtn: '随机下一首',
    openSongbookBtn: '换首',
    closeText: '关闭',
    songbookTitle: '殿堂琴房 · 40首热歌工坊',
    diffLabels: { 1: 'Lv.1 入门', 2: 'Lv.2 进阶', 3: 'Lv.3 炫技' },
    shareBtn: '晒战绩海报',
    shareCardBtn: '发战绩海报',
    savePosterBtn: '存图',
    savedPosterBtn: '已存图',
    commentImageBtn: '带图评论盖楼',
    commentDoneBtn: '已带图盖楼',
    postNoteBtn: '发战绩挑战笔记',
    noteDoneBtn: '已发挑战笔记',
    followTipText: '喜欢新歌单？点右上角「···」关注作者不错过更新',
    championBarFmt: function (name, sc) {
      return '全服榜一乐圣：' + name + '（' + sc + '分）· 登台攻擂！';
    },
    supporterAuraNote: '老粉殿堂鎏金灯效 + 古风玉筝彩蛋已生效',
    championBeatFmt: function (name, diff) {
      return '已超越全服榜一 ' + name + ' +' + diff + '分！夺下殿堂榜首';
    },
    championGapFmt: function (name, diff) {
      return '距全服榜一 ' + name + ' 仅差 ' + diff + '分，再冲一把夺擂';
    },
    noteTitleFmt: function (song, acc, rank) {
      var shortName = String(song || '').split(' · ')[0].trim();
      var tail = ' ' + rank + ' ' + acc + '%';
      var maxSong = Math.max(2, 20 - 5 - tail.length);
      if (shortName.length > maxSong) shortName = shortName.slice(0, maxSong);
      return ('弹《' + shortName + '》' + tail).slice(0, 20);
    },
    noteBodyFmt: function (song, acc, rank, combo, modeLabel) {
      return '我在《热歌秒弹琴》' + modeLabel + '长按实弹《' + song + '》拿下 ' + acc + '%（' + rank + '），最高 ' + combo + ' 连击！全乐队伴奏太上头了，不服来评论区晒图同曲 PK！';
    },
    posterBrand: '热歌秒弹琴 · 殿堂演奏鉴定',
    posterDuelBrand: '热歌秒弹琴 · 双人斗琴战报',
    posterTrackFmt: function (numStr, mode, isDaily) {
      return (isDaily ? '今日全服同曲 · 第' : '殿堂曲号 · 第') + numStr + '号 · ' + mode;
    },
    posterFooter: '搜「热歌秒弹琴」· 40首爆火热歌 · 全乐队真实延音',
    duelBtnOnline: '1v1斗琴',
    duelBtnCode: '同曲打擂',
    duelSubOffline: '零口令全服同曲 · 选固定曲号 #01–#40 晒图比拼',
    duelMe: '我方',
    duelBotNames: ['电钢大师 · 阿凯', '维也纳琴手 · 苏晴', '夜色钢琴家 · 霖', '疾风指法 · 诺言'],
    duelEven: '势均力敌',
    duelLeadFmt: function (d) { return '领先 +' + d; },
    duelTrailFmt: function (d) { return '追赶 -' + d; },
    duelWin: '斗琴完胜！',
    duelDraw: '棋逢对手（平局）',
    duelLose: '惜败收官',
    duelCodeWin: '同曲打擂胜出！',
    duelCodeLoseFmt: function (diff) { return '同曲攻擂惜败（仅差 ' + diff + ' 分）'; },
    duelEmotes: { clap: '稳了！', fire: '神手速！', taunt: '放马过来！', gg: '甘拜下风' },
    duelQuickStatus: '正在全服匹配在线琴手（2.5秒超时自动补位）...',
    duelBotMatchedFmt: function (name) { return '已匹配殿堂琴手「' + name + '」，3秒倒数开弹！'; },
    duelRoomWaitFmt: function (code) { return '房间【' + code + '】已开启，发房号或链接邀好友进房！'; },
    duelRoomJoinedFmt: function (code) { return '已进入房间【' + code + '】，等待房主选歌开弹'; },
    duelRoomReady: '双人已就位！点击「同步倒数开弹」即刻对飙',
    duelWaitOpponent: '你已弹完，等待对手完成最后几拍...',
    duelRematchBtn: '再来一局斗琴',
    duelRematchSent: '已发起再来一局邀请，等待对方回应...',
    duelRematchOffer: '对方发起「再来一局斗琴」，点按钮立刻再战！',
    duelTrackTargetFmt: function (numStr, song, spd, opName, targetScore) {
      return '第' + numStr + '号《' + song + '》' + spd + ' · 对阵 ' + opName + '（标杆 ' + targetScore + '分）';
    },
    copiedBtn: '长按上方战书复制，或直接存图！',
    rankBtn: '周榜',
    rankTitle: '热歌秒弹琴 · 本周乐神榜',
    rankMyPrefix: '我的名次：',
    rankLoading: '榜单加载中...',
    rankEmpty: '本周暂无上榜记录，快弹一首占坑！',
    rankNotPart: '未参与',
    rankNoScore: '本期暂无成绩',
    rankOverLimit: '500+ 名以外',
    rankPending: '排名待确认',
    rankRetry: '榜单暂未就绪，请稍后再试',
    rankAnon: '神秘钢琴家',
    rewardBtn: '赞赏作者',
    rewardDone: '感谢支持！',
    judges: {
      perfect: 'PERFECT',
      great: 'GREAT',
      good: 'GOOD',
      miss: 'MISS',
      stray: '按偏',
      holdPerfect: '长按完美',
      holdGood: '长按达标',
      holdEarly: '松早了'
    },
    verdicts: {
      sp: {
        rank: 'S+',
        stamp: '钢琴战神',
        gold: true,
        text: '手速与长按延音丝滑到极致！这段爆火热歌被你弹出了音乐厅质感！',
        dare: '我《{song}》长按实弹拿到 {acc}% S+！甩给朋友同曲 PK，输的请喝奶茶'
      },
      s: {
        rank: 'S',
        stamp: '绝活乐手',
        gold: true,
        text: '节奏和延音控制都绝了！和弦一响全场都以为你是十级大佬！',
        dare: '《{song}》拿到 {acc}% 差一步封神！敢开 1.25x 或幽灵炫技比谁先拿 S+ 吗'
      },
      a: {
        rank: 'A',
        stamp: '节奏达人',
        gold: false,
        text: '旋律已经拿捏！记得遇到长条按住不放，再练两遍直接封神！',
        dare: '我弹《{song}》拿到 {acc}%，长按差点松早！你不服来试试能弹多少？'
      },
      b: {
        rank: 'B',
        stamp: '灵魂即兴',
        gold: false,
        text: '弹得很有个人想法！切「跟弹模式」练一下长按节奏，一分钟稳拿 S！',
        dare: '《{song}》只拿到 {acc}% 笑不活了，甩给朋友看谁手更稳！'
      },
      practice: {
        rank: '练',
        stamp: '热身通关',
        gold: false,
        text: '旋律和长按时长已经完全摸熟！切回「节奏 1.0x」正式冲 S+ 与周榜吧！',
        dare: '我刚在跟弹模式摸熟了《{song}》，接下来切节奏模式冲 S+！'
      }
    }
  };
})(window);
