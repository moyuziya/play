/* Defy Fate v5.0 (逆天改命：开局三抽定百年) · Pure ES5
 * - Auto-retiring Seasonal Fate Tracks (UTC+8: 2027 NYE 12/18-01/05, Lunar New Year 01/30-02/21, Evergreen auto-fallback)
 * - 3-Act Causal Echo Payoffs (explicit echoFrom links + 8 multi-decade climax events + seasonal callbacks)
 * - 2P Offline Same-Seed Duel (4-Glyph Archival Dial, zero free-text input, witty comparison verdicts)
 * - Ancestral Lineage Wall & Live Champion / Supporter UI strings
 * Zero banned words, zero em-dashes, zero external URLs. Chrome 61+ / iOS 12+ safe.
 */
(function (global) {
  'use strict';

  var C = global.LIFE_CONTENT;
  if (!C) return;

  // ==================== 1. AUTO-RETIRING SEASONAL FATE ENGINE (STRICT UTC+8) ====================
  var SEASONS = {
    nye27: {
      id: 'nye27',
      badge: '2027跨年限定',
      banner: '岁时限定 · 2027 跨年守岁命轨已开启（29岁必遇跨年钟声奇遇 · 解锁2款岁时结局）',
      posterTag: '2027 跨年守岁典藏',
      accent: '#f59e0b'
    },
    lny27: {
      id: 'lny27',
      badge: '新春醒狮限定',
      banner: '岁时限定 · 新春团圆传灯命轨已开启（32岁必遇除夕老宅奇遇 · 解锁2款岁时结局）',
      posterTag: '新春团圆传灯典藏',
      accent: '#e11d48'
    },
    evergreen: {
      id: 'evergreen',
      badge: '',
      banner: '',
      posterTag: '逆天改命 · 百年封神卷',
      accent: '#c89132'
    }
  };

  function getActiveSeason(overrideId) {
    if (overrideId && SEASONS[overrideId]) return SEASONS[overrideId];
    var d = new Date(Date.now() + 8 * 3600000);
    var m = d.getUTCMonth() + 1;
    var day = d.getUTCDate();
    if ((m === 12 && day >= 18) || (m === 1 && day <= 5)) return SEASONS.nye27;
    if ((m === 1 && day >= 30) || (m === 2 && day <= 21)) return SEASONS.lny27;
    return SEASONS.evergreen;
  }

  // Seasonal Crossroads (only trigger inside active festival window!)
  var SEASONAL_CHOICES = [
    {
      id: 'c_season_nye27',
      age: 29,
      reqSeason: 'nye27',
      title: '【岁时奇遇】二十九岁 · 2027 跨年零点钟声',
      prompt: '大雪落在江畔钟楼，距离新年零点只剩最后三分钟。人群在倒数，你决定怎样跨过这道时光门？',
      options: [
        {
          label: '留在钟楼顶层点亮跨年暖灯，写一封寄给十年后的信',
          hint: '心境+16 · 气运+4 · 冲击岁时SSR【岁末守岁人】',
          fx: { mood: 16, luck: 4, charm: 2 },
          setFlag: 'nyeKeeper',
          log: '零点烟花照亮江面，你把滚烫的心愿封进铜匣，从此每一年跨年都有一盏灯为你长明。',
          kind: 'secret'
        },
        {
          label: '拎起行囊赶元旦红眼航班，直奔北方追新年第一道极光',
          hint: '颜值+3 · 体质+3 · 解锁岁时S【新年追光者】',
          fx: { charm: 3, vit: 3, mood: 14, luck: 2 },
          setFlag: 'nyeVoyager',
          log: '舷窗外云海翻涌着新年第一缕粉金晨光，你在万米高空对过去所有内耗挥手告别。',
          kind: 'secret'
        },
        {
          label: '在巷口支起暖冬桂花汤圆锅，请加班夜归的陌生人免费吃一碗',
          hint: '气运+5 · 家境+3 · 善缘滚滚',
          fx: { luck: 5, wealth: 3, mood: 15 },
          setFlag: 'nyeWarmth',
          log: '三十位素昧平生的夜归人围着热气碰碗说新年快乐，这座冷峻的都市忽然有了体温。',
          kind: 'epic'
        }
      ]
    },
    {
      id: 'c_season_lny27',
      age: 32,
      reqSeason: 'lny27',
      title: '【岁时奇遇】三十二岁 · 除夕夜的老宅灯笼',
      prompt: '除夕鞭炮声隐约响起，老宅天井里挂着祖辈传下来的鎏金红灯笼。今年过年，你打算怎么度过？',
      options: [
        {
          label: '亲手重修老宅醒狮与古灯手艺，办一场全镇轰动的春夜游灯会',
          hint: '气运+5 · 颜值+3 · 冲击岁时SSR【醒狮传灯世家】',
          fx: { luck: 5, charm: 3, iq: 2, mood: 16 },
          setFlag: 'lnyHeir',
          log: '百米灯龙穿过青石老街，鼓点震醒半城春雪，失传三十年的家族灯艺在你手里重燃！',
          kind: 'secret'
        },
        {
          label: '掌勺做满二十四道南北团圆硬菜，把三代亲友和漂泊老友都请上桌',
          hint: '心境+18 · 体质+3 · 解锁岁时S【团圆守岁掌勺人】',
          fx: { mood: 18, vit: 3, wealth: 2 },
          setFlag: 'lnyFeast',
          log: '长桌从客厅摆到廊檐，欢声笑语混着腊味与饺子香，这顿年夜饭大家念叨了整整二十年。',
          kind: 'secret'
        },
        {
          label: '趁新春长假闭关复盘十年得失，画下家族下个十年的财富星图',
          hint: '智力+3 · 家境+5 · 蓄势腾飞',
          fx: { iq: 3, wealth: 5, mood: 10 },
          setFlag: 'lnyPlanner',
          log: '万家爆竹声中你落笔定下三条铁律，此后十年家族根基稳如磐石。',
          kind: 'epic'
        }
      ]
    }
  ];

  // Seasonal Events (6 total, incl. nyeWarmth & lnyPlanner callbacks!)
  var SEASONAL_EVENTS = [
    {
      min: 39, max: 65, reqSeason: 'nye27', reqFlag: 'nyeKeeper',
      echoFrom: { age: 29, label: '二十九岁跨年钟楼' },
      text: '十年之约届满！你在跨年雪夜亲手拆开二十九岁封存的铜匣，发现当年写下的十个狂想居然兑现了九个。',
      fx: { luck: 4, mood: 16, wealth: 3 }, kind: 'secret'
    },
    {
      min: 34, max: 60, reqSeason: 'nye27', reqFlag: 'nyeWarmth',
      echoFrom: { age: 29, label: '二十九岁暖冬汤圆锅' },
      text: '当年在寒夜喝过你那碗免费汤圆的加班程序员如今已是上市公司创始人，跨年夜专程登门奉上一份千万级战略大单！',
      fx: { wealth: 4, luck: 4, mood: 14 }, kind: 'epic'
    },
    {
      min: 32, max: 58, reqSeason: 'nye27',
      text: '【岁时】跨年倒数前十分钟，老友群里突然刷起你年轻时的糗照，笑着笑着眼角竟有些湿润。',
      fx: { mood: 10, luck: 2 }, kind: 'good'
    },
    {
      min: 36, max: 68, reqSeason: 'lny27', reqFlag: 'lnyHeir',
      echoFrom: { age: 32, label: '三十二岁除夕灯会' },
      text: '当年你亲手点亮的除夕游灯会已成为整座城市的新春图腾，海外游子专程飞回来只为看一眼你的金狮红灯。',
      fx: { charm: 4, luck: 4, mood: 16 }, kind: 'secret'
    },
    {
      min: 40, max: 68, reqSeason: 'lny27', reqFlag: 'lnyPlanner',
      echoFrom: { age: 32, label: '三十二岁除夕财富星图' },
      text: '你三十二岁除夕夜亲手写下的三条家族铁律步步应验，十年间避开三次股灾并吃满两轮暴涨红利！',
      fx: { wealth: 5, iq: 3, mood: 12 }, kind: 'epic'
    },
    {
      min: 34, max: 62, reqSeason: 'lny27',
      text: '【岁时】大年初一雪后初晴，你在庙会随手抽到一支上上签，小摊老板笑着说今年必有贵人登门。',
      fx: { luck: 3, mood: 10 }, kind: 'good'
    }
  ];

  // 4 Seasonal Collectible Endings (40 -> 44 total!)
  var SEASONAL_ENDINGS = [
    {
      id: 'e_nye_keeper',
      name: '岁末守岁 · 跨年灯火人',
      tier: 'SSR',
      stamp: '岁末灯火',
      seasonal: 'nye27',
      epitaph: '每年零点钟声响起时，江畔最高处总亮着你留给世界的暖光，照亮无数赶路人的新岁。',
      hint: '跨年限定窗口（12/18-1/5）于29岁守住跨年暖灯并高心境终老'
    },
    {
      id: 'e_nye_voyager',
      name: '新年红眼 · 追光赴约者',
      tier: 'S',
      stamp: '新年追光',
      seasonal: 'nye27',
      epitaph: '你把每个新年第一缕晨光都装进行囊，从冰岛极光到南半球夏夜，活成永不褪色的烟火。',
      hint: '跨年限定窗口于29岁搭上元旦红眼航班追光'
    },
    {
      id: 'e_lny_heir',
      name: '醒狮传灯 · 百年春禧世家',
      tier: 'SSR',
      stamp: '春禧传灯',
      seasonal: 'lny27',
      epitaph: '一盏老宅红灯点亮半城春雪，你把快被遗忘的年味重新变成了几代人最滚烫的乡愁。',
      hint: '新春限定窗口（1/30-2/21）于32岁重燃老宅灯会并高声望终老'
    },
    {
      id: 'e_lny_feast',
      name: '满堂团圆 · 守岁掌勺人',
      tier: 'S',
      stamp: '满堂团圆',
      seasonal: 'lny27',
      epitaph: '走遍千山万水后你最得意的头衔，是除夕夜让一大家子抢着盛第二碗热汤的掌勺人。',
      hint: '新春限定窗口于32岁掌勺二十四道团圆年夜饭'
    }
  ];

  // ==================== 2. THREE-ACT CAUSAL ECHO CHAINS ====================
  var ECHO_ANNOTATIONS = {
    playedRetro: { age: 6, label: '六岁旧橱窗' },
    lovedArt: { age: 6, label: '六岁水彩本' },
    youthPromise: { age: 16, label: '十六岁天台汽水' },
    teenCoder: { age: 12, label: '十二岁电脑房' },
    garageStartup: { age: 22, label: '二十二岁车库创业' },
    masterpieceDone: { age: 34, label: '三十四岁闭关破局' },
    stayedIndependent: { age: 42, label: '四十二岁拒绝收购' },
    freeSpirit: { age: 42, label: '四十二岁守心自在' },
    philanthropist: { age: 52, label: '五十二岁创作者基金' },
    patronLegend: { age: 42, label: '四十二岁创作者基金' },
    bottomFisher: { age: 34, label: '三十四岁逆势抄底' },
    dreamEstate: { age: 52, label: '五十二岁山海庄园' },
    auroraDone: { age: 66, label: '六十六岁极光清单' },
    wroteMemoir: { age: 66, label: '六十六岁自传手稿' },
    scholarClan: { age: 30, label: '三十岁耕读家风' },
    careerForge: { age: 30, label: '三十岁核心决战' },
    secondWind: { age: 38, label: '三十八岁破壁第二战' },
    humbleHearth: { age: 38, label: '三十八岁退隐老街' },
    oceanVoyager: { age: 30, label: '三十岁白帆远航' }
  };

  for (var i = 0; i < C.EVENTS.length; i++) {
    var ev = C.EVENTS[i];
    if (ev.reqFlag && ECHO_ANNOTATIONS[ev.reqFlag] && !ev.echoFrom) {
      ev.echoFrom = ECHO_ANNOTATIONS[ev.reqFlag];
    }
  }

  // +8 Act-3 Deep Causal Echo Payoffs
  var ECHO_PAYOFF_EVENTS = [
    {
      min: 35, max: 52, reqFlag: 'playedRetro',
      echoFrom: { age: 6, label: '六岁二手游戏卡带' },
      text: '当年你六岁攥着二十块钱买下的二手卡带早已停产，如今你亲手打造的致敬典藏重制版卖破百万份，开屏字幕写着：“献给六岁那年橱窗前的自己。”',
      fx: { wealth: 4, iq: 3, mood: 15 }, kind: 'secret'
    },
    {
      min: 31, max: 46, reqFlag: 'youthPromise',
      echoFrom: { age: 16, label: '十六岁天台汽水誓约' },
      text: '暴雨困在异乡机场那晚，手机弹出一张泛黄照片：那人竟然一直把十六岁天台碰过的汽水瓶盖做成钥匙扣带在身边，十五年风雨从未丢过。',
      fx: { mood: 16, charm: 2, luck: 3 }, kind: 'secret'
    },
    {
      min: 42, max: 66, reqFlag: 'oldScroll',
      echoFrom: { age: 6, label: '六岁旧书摊青玉书签' },
      text: '你在人生最棘手的困局里无意翻出六岁夹在古籍里的青玉书签，背面微刻的八字箴言豁然点破心结，助你绝境翻盘！',
      fx: { luck: 5, iq: 3, mood: 14 }, kind: 'secret'
    },
    {
      min: 38, max: 58, reqFlag: 'grandmaRecipe',
      echoFrom: { age: 12, label: '十二岁外婆旧灶菜谱' },
      text: '异乡冬夜你翻开十二岁外婆塞给你的泛黄手抄菜谱，凭记忆复刻出那锅琥珀红烧肉。满屋飘香那一刻，整个人忽然被遥远的爱稳稳接住。',
      fx: { mood: 16, vit: 3, charm: 2 }, kind: 'secret'
    },
    {
      min: 34, max: 54, reqFlag: 'lovedArt',
      echoFrom: { age: 6, label: '六岁石桌水彩画' },
      text: '美术馆回顾展把你六岁那张略显稚嫩的晚霞水彩挂在巅峰巨作旁边，策展语只有一句：“天才的火焰，从六岁夏天就从未熄灭。”',
      fx: { charm: 4, mood: 14, luck: 2 }, kind: 'secret'
    },
    {
      min: 33, max: 56, reqFlag: 'wildSpirit',
      echoFrom: { age: 12, label: '十二岁暴雨山野营' },
      text: '团队深陷绝境士气溃散时，你脑海浮现十二岁暴雨群山里看星辨向的那一夜，镇定拍板定下撤退反攻路线，带全员杀出重围！',
      fx: { vit: 3, luck: 4, wealth: 3, mood: 12 }, kind: 'epic'
    },
    {
      min: 35, max: 60, reqFlag: 'campusIdol',
      echoFrom: { age: 16, label: '十六岁操场原创合唱' },
      text: '二十年前同学用老手机拍下的操场暮色弹唱突然在全网再度翻红，十万条弹幕齐刷“敬不老的青春”，当年的死党们连夜约你在老街重聚。',
      fx: { charm: 4, mood: 16, luck: 2 }, kind: 'secret'
    },
    {
      min: 58, max: 82, reqFlag: 'scholarClan',
      echoFrom: { age: 30, label: '三十岁临海书屋家训' },
      text: '家族后辈捧着你三十岁亲笔写下的“富贵可散，风骨长存”家训登上国际领奖台，台下满头银发的你笑着红了眼眶。',
      fx: { mood: 18, luck: 4, wealth: 3 }, kind: 'secret'
    }
  ];

  for (var sc = 0; sc < SEASONAL_CHOICES.length; sc++) C.CHOICES.push(SEASONAL_CHOICES[sc]);
  for (var se = 0; se < SEASONAL_EVENTS.length; se++) C.EVENTS.push(SEASONAL_EVENTS[se]);
  for (var pe = 0; pe < ECHO_PAYOFF_EVENTS.length; pe++) C.EVENTS.push(ECHO_PAYOFF_EVENTS[pe]);
  for (var sen = 0; sen < SEASONAL_ENDINGS.length; sen++) C.ENDINGS.push(SEASONAL_ENDINGS[sen]);

  // ==================== 3. 2P OFFLINE SAME-SEED DUEL + LINEAGE + POSTER STRINGS ====================
  C.SEASONAL = {
    SEASONS: SEASONS,
    getActive: getActiveSeason
  };

  C.DUEL = {
    glyphs: ['乾', '坤', '星', '海', '剑', '琴', '鼎', '龙'],
    ui: {
      btnModeDuel: '同盘对决',
      setupBadgeP1: '双人对决 · 玩家一（甲）先手登台',
      setupBadgeP2: '双人对决 · 玩家二（乙）后手反杀',
      seedLabel: '四符同命暗码（点符切换 · 同卡池对决）',
      btnRandSeed: '换命码',
      p1DoneBanner: '玩家一已封卷（{age}岁 · {score}分）！现在轮到玩家二用完全相同的10张天命神卡池逆天改命！',
      handoffTitle: '玩家一 · 战绩已封存！',
      handoffSub: '暗码【{code}】第一世已定格（{age}岁 · {tier} 级 · {score}分），现在请把手机递给玩家二！',
      handoffTip: '玩家二将在一模一样的 10 张天命神卡与世界线种子下，书写截然不同的人生。',
      handoffBtn: '玩家二上场 · 同卡池反杀 →',
      handoffAbort: '改回单人模式',
      resultTitle: '双人对决 · 封神对照卷',
      p1Label: '玩家一（甲）',
      p2Label: '玩家二（乙）',
      winP1: '玩家一横扫夺冠，称霸本局天命！',
      winP2: '玩家二绝地反杀，逆袭摘下天命金冠！',
      winTie: '棋逢对手！两人同命同分，平分秋色！',
      btnPoster: '展开高清对照画卷（可存图晒圈）',
      btnRematch: '同码再战一局',
      btnNewSeed: '换新暗码开战',
      buildVerdict: function (p1, p2) {
        var diff = Math.abs(p1.score - p2.score);
        if (p1.ending.id === p2.ending.id) {
          return '天意难违！同一组暗码下你们居然殊途同归，双双打出【' + p1.ending.stamp + '】！';
        }
        if (p1.score === p2.score) {
          return '甲成【' + p1.ending.stamp + '】，乙成【' + p2.ending.stamp + '】，一分不差堪称宿命双生！';
        }
        var win = p1.score > p2.score ? '玩家一' : '玩家二';
        var wEnd = p1.score > p2.score ? p1.ending.stamp : p2.ending.stamp;
        var lEnd = p1.score > p2.score ? p2.ending.stamp : p1.ending.stamp;
        if (diff >= 3500) {
          return '命运分水岭炸裂！同开一局，' + win + '活成【' + wEnd + '】狂甩对手 ' + diff + ' 分，对手则走向【' + lEnd + '】！';
        }
        return '一步之差改写百年！' + win + '凭【' + wEnd + '】险胜 ' + diff + ' 分，惜败方也留下一段【' + lEnd + '】传奇！';
      }
    }
  };

  C.V42_UI = {
    echoBadgePrefix: '因果回响 · 呼应',
    tabLineage: '封神族谱',
    tabDynastyShort: '传世神物',
    tabEndingsShort: '结局',
    tabTalentsShort: '卡库',
    lineageEmpty: '尚未镌刻先祖谱卷。完整走完任意一世，即可把先祖印章与传承血脉永久载入鎏金族谱！',
    lineageLegacyMigrate: '已承接既有第 {gen} 代世家声望，自本世起完整镌刻历代先祖树状谱系！',
    lineageSummaryFmt: function (gen, secretCnt, best) {
      return '当前第 ' + gen + ' 代 · 已征服 ' + secretCnt + '/4 大隐藏线 · 历史峰值 ' + best + ' 分';
    },
    lineageInheritFmt: function (names) {
      return '血脉传承 -> ' + names;
    },
    posterCardTitle: '黑金赤焰 · 3:4 命运封神画卷',
    posterCardHint: '含世家六维面板、判词与轨迹 · 一键盖楼晒图或存相册',
    posterOpenBtn: '展开画卷',
    posterSaveBtn: '存到相册',
    posterModalTitle: '3:4 百年封神画卷 · 长按或一键保存',
    posterSaveHint: '长按上方 3:4 命运画卷存图，或点击下方一键保存 / 发图晒战力！',
    btnPostCommentXhs: '发图盖楼晒结局',
    btnPostNoteXhs: '发挑战笔记',
    btnSharePosterBili: '生成封神海报分享',
    btnSaveAlbumWeb: '保存 3:4 封神海报',
    toastCommentOk: '已带 3:4 命运封神画卷跳转评论区晒结局！',
    toastNoteOk: '已生成带图挑战笔记草稿，直接发布秀战力！',
    toastSaveOk: '3:4 高清命运封神画卷已保存到相册！',
    toastShareOk: '3:4 命运封神画卷已调起原生发图分享！',
    toastFallbackLightbox: '已展开高清 3:4 命运画卷，长按图片即可保存分享！',
    championSetupFmt: function (nick, score, note) {
      return '全服封神榜一：' + nick + ' · ' + score + '分' + (note ? ('（' + note + '）') : '');
    },
    championBeatFmt: function (nick, gap) {
      if (gap <= 0) return '震撼登顶！本世已超越当前全服榜一【' + nick + '】！';
      return '冲榜坐标：距当前榜一【' + nick + '】还差 ' + gap + ' 分';
    },
    supporterSealText: '墨羽老友印已激活 · 自由重开自带 气运+1 · 心境+5 静默微光',
    seasonalBadgeEnd: '岁时典藏'
  };
})(window);
