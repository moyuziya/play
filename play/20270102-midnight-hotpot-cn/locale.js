(function (root) {
  'use strict';

  var UI = {
    title: '抢毛肚！深夜九宫格',
    subtitle: '雪夜围炉 · 七上八下筷圣争霸',
    tagline: '中心猛火抢脆，边角慢炖藏菜，深夜总有一格热汤留给懂你的人。',
    studio: '墨羽AI工作室',
    playNow: '开火下锅',
    continueNight: '续上第 {n} 夜',
    modesTitle: '选择开涮模式',
    modes: {
      story: {
        name: '百夜深夜档',
        badge: '100夜故事',
        desc: '迎战12位劲敌，解锁百夜留筷暖心线与团圆壁画！'
      },
      brawl: {
        name: '抢毛肚擂台',
        badge: '12大筷圣',
        desc: '青铜实习生一路打到重庆筷圣宗师，用七上八下与四招桌下整活守住你的毛肚。'
      },
      daily: {
        name: '每日全服同锅',
        badge: 'UTC+8 同题',
        desc: '按北京时间每日零点自动切换14种奇趣锅规，全服同题比手速晒3:4战报。'
      },
      pvp: {
        name: '1v1 实时抢锅',
        badge: '双人互坑',
        desc: '实时联网或同屏面对面同抢一口紫铜九宫格，抢脆截胡、塞烂蒜、拼手速定胜负。',
        offlineDesc: '同屏面对面红蓝双筷抢锅！手机平放桌上，谁先抢满脆毛肚谁赢。'
      },
      sandbox: {
        name: '自由老灶台',
        badge: '随心涮煮',
        desc: '任选4大锅底与48种食材练习七上八下节拍，零压力听着滚汤雪声治愈放空。'
      },
      endless: {
        name: '无尽暴沸',
        badge: '高难冲榜',
        desc: '炉火越烧越旺、劲敌轮番上桌，挑战连脆极限与全服无尽暴沸榜。'
      }
    },
    tabs: {
      play: '开涮',
      rivals: '擂台',
      story: '百夜录',
      shop: '老周铺子',
      codex: '食材图鉴',
      achievements: '成就墙'
    },
    shopTabs: {
      broths: '锅底',
      chopsticks: '名筷',
      decors: '装潢',
      sauces: '蘸料'
    },
    hud: {
      score: '馋值',
      combo: '连脆',
      fever: '沸腾值',
      feverActive: '沸腾狂欢 x2',
      timer: '余时',
      coins: '铜板',
      warmth: '暖心印',
      nightPrefix: '第',
      nightSuffix: '夜',
      rivalLabel: '对桌',
      playerLabel: '我方',
      sauceLabel: '蘸料派',
      brothLabel: '锅底',
      clashTitle: '筷锋交火！狂点抢食！',
      clashWin: '反手抢回！+150%',
      clashLose: '手慢半拍被夹走！',
      clashSplit: '平分秋色！各叼半片',
      pause: '停火',
      resume: '续火开涮',
      restart: '重开这一锅',
      backHome: '回大堂',
      soundOn: '音效开',
      soundOff: '静音',
      nextNight: '迎接下一夜',
      challengeNext: '挑战下一位劲敌',
      openPoster: '生成3:4战报',
      close: '收起',
      confirm: '就这么定',
      cancel: '再想想',
      equip: '上桌启用',
      equipped: '已上桌',
      buy: '置办',
      owned: '已入手',
      locked: '未解锁',
      unlockAtNight: '第 {n} 夜解锁',
      free: '老周赠品',
      claim: '领赏',
      claimed: '已入账',
      progress: '进度',
      bestScore: '最高馋值',
      dailySeedLabel: '今日全服同锅',
      dailyDone: '今日已打卡',
      muralTitle: '第100夜 · 全家福壁画',
      muralProgress: '已点亮暖心拼图 {done}/{total}',
      muralTilePrefix: '第{n}夜',
      endlessWave: '第{wave}波 · 无尽暴沸',
      waveShort: '第{wave}波',
      waveLabel: '波数'
    },
    zones: {
      center: {
        name: '中心暴沸格',
        rate: '1.6x 猛火',
        tip: '毛肚肥牛极速起脆，+25% 中心荣耀分，但对面专盯这一格截胡！'
      },
      cross: {
        name: '十字稳涮格',
        rate: '1.0x 稳火',
        tip: '虾滑丸子稳步升温，连脆冲分最稳妥。'
      },
      corner: {
        name: '边角慢炖格',
        rate: '0.55x 藏菜',
        tip: '莲藕冻豆腐慢火入味，红油遮掩大幅降低被偷风险。'
      }
    },
    states: {
      raw: '还生着呢！',
      warming: '正在卷边…',
      crispy: '鲜脆正好！',
      goldCrispy: '七上八下·绝脆！',
      overcooked: '烫老啦！嚼不动',
      burnt: '煮化进汤底了…',
      stolen: '遭截胡啦！',
      clashed: '筷锋碰火花！',
      mercyLeft: '留给TA的一口热菜',
      rhythmLocked: '七上八下节拍锁定！'
    },
    tutorial: {
      step1: '按住食材下中心格！',
      step2: '金环亮起立刻提筷！',
      step3: '边角慢炖藏好菜！',
      step4: '对面伸筷？狂点打飞！',
      step5: '点桌下四绝整活逆转！'
    },
    mercy: {
      badge: '留筷暖心线',
      title: '这一口，要不要留给TA？',
      keepScoreBtn: '夹走冲分',
      leaveWarmBtn: '留筷给TA',
      savedBanner: '暖心印记 +1 · 全家福壁画亮起一角！'
    },
    lobby: {
      pill: '联机大厅',
      title: '九宫格实时抢锅大厅',
      onlineCount: '当前灶台在线 {n} 人',
      quickMatch: '随机秒匹开抢',
      createRoom: '开包厢等好友',
      joinRoom: '输入4位房号挤房',
      local2P: '同屏面对面双人',
      roomCodeHint: '点选4位数字房号',
      clearKey: '清空',
      delKey: '删一格',
      joinBtn: '入座开抢',
      connecting: '正在生火热锅…',
      fallbackNotice: '炉火拥挤，已秒切同屏双人或智能劲敌，绝不冷场！',
      waitingRival: '已温好九宫格，等对桌落座…',
      roomReady: '包厢 {code} 已开火！'
    },
    poster: {
      header: '老周巷口九宫格 · 深夜食单',
      factionStamp: '本夜蘸料阵营',
      verdictLabel: '掌勺评定',
      scoreLabel: '本锅馋值',
      crispyLabel: '绝脆连击',
      crispyCountLabel: '起脆数',
      stealLabel: '逆转截胡',
      stealClashLabel: '截胡·胜锋',
      stealUnit: '抢',
      clashWinUnit: '胜',
      maxComboLabel: '最高连脆',
      warmthLabel: '深夜留筷',
      dailyTag: 'UTC+8 每日全服夜宵同锅',
      nightTag: '第 {n} 夜实录',
      saveBtn: '存图晒战报',
      shareBtn: '晒给饭搭子',
      commentBtn: '带图去评论区盖楼',
      noteBtn: '发一篇深夜战报',
      rewardBtn: '赏碗热汤',
      tieTitle: '平锅收官 · 势均力敌',
      tieStamp: '平锅',
      waveFmt: '第{wave}波',
      waveLabel: '波数',
      endlessSub: '无尽暴沸 · 第{wave}波',
      inviteTitle: '摆好热锅等你开抢',
      inviteTitleZero: '深夜邀战 · 开火等你',
      inviteStamp: '开锅',
      inviteQuote: '七上八下红油已滚，来一锅深夜抢毛肚见真章！',
      inviteTag: '深夜邀战 · 虚位以待',
      bestScoreLabel: '最高馋值',
      nightsLabel: '已通夜数',
      rivalsLabel: '击败劲敌',
      p1Wins: 'P1 获胜',
      p2Wins: 'P2 获胜',
      savedTip: '3:4 深夜食单已备好，快去亮出你的蘸料派系！',
      savedAlbumOk: '已保存到系统相册！',
      savedLongPressTip: '请长按上方 3:4 食单图片保存至相册',
      shareFallbackTip: '当前环境暂不支持直发，请长按保存食单图片后分享',
      commentFailTip: '带图评论未发出，可长按保存食单图片后前往评论区晒图',
      noteFailTip: '笔记发布未完成，请稍后重试或长按保存食单图片',
      rewardThanks: '谢谢你请的一碗热汤！祝你今晚抢到最脆毛肚',
      footerCallout: '你吃火锅站油碟、麻酱、沙茶还是干碟？'
    },
    leaderboard: {
      retrying: '榜单热气腾腾加载中，请稍候…',
      noScore: '本期无成绩',
      overLimit: '500+',
      notParticipating: '未参与',
      boards: ['总馋值', '今日锅', '百夜录', '擂台阶', '暖心印'],
      periods: {
        day: '日榜',
        week: '周榜',
        all: '总榜'
      }
    },
    result: {
      p1WinTitle: '我方P1险胜！',
      p2WinTitle: '对桌P2险胜！',
      tieTitle: '双筷平分秋色！',
      viewMural: '赏百夜全家福壁画',
      rewardBtn: '赏碗热汤'
    },
    factionWar: {
      title: '蘸料阵营由你定',
      subtitle: '进门先选碗，四派各带真手感增益，战报全程盖印！',
      switchHint: '随时可在铺子换碗，绝不锁定。'
    },
    streak: {
      label: '连签第 {n} 天',
      badge: '深夜连签',
      day2Reward: '第 2 天复访暖锅礼：老周加赠 +150 铜板！',
      day7Reward: '第 7 天老友宝箱：+500 铜板与深夜暖灯徽记！',
      claimBtn: '领今日连签礼',
      claimed: '今日连签已领'
    },
    potFull: '锅里满啦！先夹一筷再下菜',
    endlessMode: '无尽暴沸',
    endlessWave: '第{wave}波 · 无尽暴沸',
    confirmSwitch: '正在激战，确认切换模式？',
    muralView: '观赏百客团圆壁画',
    credits: {
      title: '音乐与音效鸣谢',
      musicTitle: '背景音乐授权',
      sfxTitle: '真实采样音效',
      items: [
        'PeriTune (Sei Mutsuki): Shizima4 / Michikusa3 / Ohayashi2A / Sakuya3 (CC BY 4.0)',
        'Kevin MacLeod: Asian Drums (CC BY 3.0)',
        'Antti Luode: Guzheng Morning (CC BY 3.0)',
        'Richard Humphries: Nosferatu Thunderclap (CC BY 4.0)',
        'Kenney 与 Freesound / OpenGameArt 音效贡献者 (CC0 1.0)',
        '墨羽AI工作室原创音频与正版商采素材制作'
      ]
    }
  };

  var SKILLS = [
    {
      id: 'ladle_scoop',
      name: '漏勺抄底',
      shortName: '漏勺',
      spriteKey: 'ladle_brass',
      sfxKey: 'sfx_ladle_scoop',
      cooldownSec: 14,
      durationSec: 1.2,
      radiusCells: 4,
      desc: '挥出老黄铜大漏勺横扫2x2锅格，一口气把熟透与藏在边角的宝贝全端进自己碗里。',
      flavorQuip: '不好意思，你藏在角落那团虾滑顺手帮我收了！'
    },
    {
      id: 'plum_splash',
      name: '泼冰酸梅汤',
      shortName: '冰酸梅',
      spriteKey: 'plum_cup',
      sfxKey: 'sfx_plum_splash',
      cooldownSec: 16,
      durationSec: 4.0,
      radiusCells: 1,
      desc: '往目标锅格浇半杯冰镇酸梅汤，持续4.0秒降至0.30x低温保脆，并让对手筷子冻慢60%！',
      flavorQuip: '火气太大，先给你这一格降降温！'
    },
    {
      id: 'chili_boil',
      name: '干辣椒暴沸',
      shortName: '暴沸辣',
      spriteKey: 'chili_bomb',
      sfxKey: 'sfx_chili_boom',
      cooldownSec: 18,
      durationSec: 4.0,
      radiusCells: 5,
      desc: '一把灯笼干辣椒砸进中心格，中心与十字格暴涨至2.4x猛火，呛得对手打喷嚏定身1.4秒！',
      flavorQuip: '正宗牛油暴沸，不能吃辣的可先撤筷子！'
    },
    {
      id: 'garlic_stuff',
      name: '碗里塞烂蒜',
      shortName: '塞烂蒜',
      spriteKey: 'garlic_stink',
      sfxKey: 'sfx_garlic_plop',
      cooldownSec: 20,
      durationSec: 1.4,
      radiusCells: 1,
      desc: '偷偷往对手蘸料碗塞一颗煮烂的大蒜，打断抢食并设下碗底陷阱，咬中即崩溃定身1.4秒！',
      flavorQuip: '你以为夹的是鱼丸？嘿嘿，那是煮了三小时的烂蒜！'
    }
  ];

  var SAUCES = [
    {
      id: 'oil',
      name: '蒜泥香油碟',
      shortName: '油碟派',
      factionTitle: '川渝正统香油派',
      spriteKey: 'sauce_oil',
      color: '#E5A93C',
      rallyCry: '香油蒜泥蚝油香菜，烫嘴毛肚一口香透！',
      mechanicalBuff: '毛肚与脆内脏绝脆得分 +15%，高温格防烫失误容错 +10%',
      rivalBanter: '清亮香油一裹，才是牛油锅底的灵魂拍档！',
      unlockNight: 1,
      cost: 0
    },
    {
      id: 'sesame',
      name: '醇厚二八麻酱',
      shortName: '麻酱派',
      factionTitle: '京津厚香麻酱派',
      spriteKey: 'sauce_sesame',
      color: '#C68B59',
      rallyCry: '腐乳韭菜花辣椒油拌匀，万菜皆可裹满麻酱！',
      mechanicalBuff: '雪花肥牛与羊肉卷得分 +15%，防滑抓力提升 18%',
      rivalBanter: '没有厚厚一层麻酱挂壁，涮羊肉都少一半快乐！',
      unlockNight: 1,
      cost: 0
    },
    {
      id: 'shacha',
      name: '潮汕秘制沙茶',
      shortName: '沙茶派',
      factionTitle: '闽粤鲜香沙茶派',
      spriteKey: 'sauce_shacha',
      color: '#B5522A',
      rallyCry: '鲜甜微咸带花生碎，手打牛丸吊龙一蘸入魂！',
      mechanicalBuff: '丸滑与慢炖食材得分 +16%，边角格藏菜隐蔽度 +15%',
      rivalBanter: '吃手切吊龙和手打虾滑，沙茶酱就是最高礼遇！',
      unlockNight: 1,
      cost: 0
    },
    {
      id: 'dry',
      name: '双辣花生干碟',
      shortName: '干碟派',
      factionTitle: '江湖烈火干碟派',
      spriteKey: 'sauce_dry',
      color: '#C8281B',
      rallyCry: '海椒面拌碎花生黄豆粉，干香酥脆越吃越猛！',
      mechanicalBuff: '筷锋碰撞威力 +18%，沸腾狂欢充能速度 +15%',
      rivalBanter: '蘸干碟不拖泥带水，腰片毛肚一滚直接起飞！',
      unlockNight: 1,
      cost: 0
    }
  ];

  var BROTHS = [
    {
      id: 'sichuan_red',
      name: '川渝牛油九宫格',
      region: '重庆老巷',
      textureKey: 'broth_sichuan_red',
      accentColor: '#C8281B',
      unlockNight: 1,
      cost: 0,
      heatProfile: {
        center: 1.60,
        cross: 1.00,
        corner: 0.55,
        boilRate: 1.10,
        crispyBonus: 1.12
      },
      aromaTag: '醇厚牛油 · 越煮越香',
      flavorDesc: '老周熬了八小时的头锅牛油配茂汶花椒，红油厚得能把边角格的菜藏得严严实实，中心格永远像一团跃动的炭火。',
      signatureTrait: '脆内脏额外 +12% 馋值，边角藏菜隐蔽度 +15%'
    },
    {
      id: 'canton_gold',
      name: '粤式花胶鸡金汤',
      region: '广府暖冬',
      textureKey: 'broth_canton_gold',
      accentColor: '#F2B84B',
      unlockNight: 16,
      cost: 2400,
      heatProfile: {
        center: 1.35,
        cross: 0.95,
        corner: 0.65,
        boilRate: 0.88,
        crispyBonus: 1.18
      },
      aromaTag: '浓金胶质 · 温柔护脆',
      flavorDesc: '走地老母鸡与厚花胶慢炖出琥珀金汤，汤面滚着细密珍珠泡，不急不躁，最懂晚归人想先喝口暖汤的心思。',
      signatureTrait: '全食材黄金脆窗拓宽 +22%，留筷暖心奖励 +15%'
    },
    {
      id: 'northeast_brass',
      name: '东北酸菜铜炭锅',
      region: '关东雪夜',
      textureKey: 'broth_northeast_brass',
      accentColor: '#D98C36',
      unlockNight: 41,
      cost: 3600,
      heatProfile: {
        center: 1.80,
        cross: 1.05,
        corner: 0.50,
        boilRate: 1.25,
        crispyBonus: 1.15
      },
      aromaTag: '炭火猛冲 · 酸香解腻',
      flavorDesc: '老铜烟囱里果木炭烧得噼啪作响，金黄酸菜丝托着五花白肉与肥牛，中心格滚得势不可挡，一筷子下去满屋热气。',
      signatureTrait: '肉卷类馋值 +18%，沸腾狂欢蓄满速度 +20%'
    },
    {
      id: 'tomyum_amber',
      name: '冬阴功海鲜琥珀锅',
      region: '南洋夜市',
      textureKey: 'broth_tomyum_amber',
      accentColor: '#E86A2B',
      unlockNight: 71,
      cost: 4800,
      heatProfile: {
        center: 1.50,
        cross: 1.10,
        corner: 0.60,
        boilRate: 1.08,
        crispyBonus: 1.20
      },
      aromaTag: '香茅酸辣 · 弹滑锁鲜',
      flavorDesc: '现舂香茅南姜配鲜榨青柠与虾膏，酸辣开胃直冲鼻尖，丸滑与海鲜下锅自带鲜亮光泽，连最滑溜的宽粉都乖乖听话。',
      signatureTrait: '丸滑类馋值 +20%，食材打滑惩罚降低 25%'
    }
  ];

  var CHOPSTICKS = [
    {
      id: 'bamboo_starter',
      name: '老周竹柄铜头筷',
      spriteKey: 'chopsticks_player',
      unlockNight: 1,
      cost: 0,
      gripBonus: 1.00,
      clashPower: 1,
      reachBonus: 1.00,
      crispyWindowBonus: 1.00,
      traitShort: '轻巧趁手，老灶标配',
      loreLine: '打磨得发亮的川南楠竹配防滑铜箍，陪老周迎来送往三千个雪夜。'
    },
    {
      id: 'ebony_groove',
      name: '刻纹乌木防滑筷',
      spriteKey: 'chopsticks_player',
      unlockNight: 5,
      cost: 600,
      gripBonus: 1.22,
      clashPower: 2,
      reachBonus: 1.02,
      crispyWindowBonus: 1.04,
      traitShort: '专治滑溜牛丸与宽粉',
      loreLine: '筷尖十二道细密防滑螺纹，连沾满红油的粉条都休想从指尖溜走。'
    },
    {
      id: 'red_lacquer_long',
      name: '红漆加长抢菜筷',
      spriteKey: 'chopsticks_rival',
      unlockNight: 12,
      cost: 1100,
      gripBonus: 1.12,
      clashPower: 3,
      reachBonus: 1.18,
      crispyWindowBonus: 1.02,
      traitShort: '手长三寸，隔格先截胡',
      loreLine: '比普通筷子长出半截，坐在桌尾也能稳稳伸进中心暴沸格抢头彩。'
    },
    {
      id: 'silver_tip_calm',
      name: '包银测温素心筷',
      spriteKey: 'chopsticks_player',
      unlockNight: 22,
      cost: 1800,
      gripBonus: 1.18,
      clashPower: 3,
      reachBonus: 1.06,
      crispyWindowBonus: 1.16,
      traitShort: '精准感温，脆窗更宽容',
      loreLine: '银尖微颤便知锅温几成，七上八下从不慌张，留筷时也格外温柔。'
    },
    {
      id: 'steel_brawl_twin',
      name: '精钢双响碰碰筷',
      spriteKey: 'chopsticks_rival',
      unlockNight: 34,
      cost: 2600,
      gripBonus: 1.15,
      clashPower: 5,
      reachBonus: 1.10,
      crispyWindowBonus: 1.06,
      traitShort: '筷锋交火天生压制',
      loreLine: '碰在一起能擦出清亮火星，专克爱伸红筷子硬抢的火锅桌霸王。'
    },
    {
      id: 'jade_warm_ember',
      name: '羊脂暖玉守炉筷',
      spriteKey: 'chopsticks_gold',
      unlockNight: 50,
      cost: 3600,
      gripBonus: 1.28,
      clashPower: 4,
      reachBonus: 1.12,
      crispyWindowBonus: 1.22,
      traitShort: '暖手锁鲜，连脆易成双',
      loreLine: '温润玉质握久了带着体温，每夹起一片脆藕都像递给老友的问候。'
    },
    {
      id: 'bronze_whirl_master',
      name: '百战紫铜旋风筷',
      spriteKey: 'chopsticks_gold',
      unlockNight: 68,
      cost: 4800,
      gripBonus: 1.32,
      clashPower: 6,
      reachBonus: 1.20,
      crispyWindowBonus: 1.15,
      traitShort: '提筷极速，连招不停歇',
      loreLine: '与紫铜九宫格同炉锻打，挥动带风，连漏勺大妈见了都先让三分。'
    },
    {
      id: 'dragon_gold_saint',
      name: '鎏金盘龙筷圣双绝',
      spriteKey: 'chopsticks_gold',
      unlockNight: 85,
      cost: 6500,
      gripBonus: 1.45,
      clashPower: 8,
      reachBonus: 1.24,
      crispyWindowBonus: 1.28,
      traitShort: '全属性巅峰，九宫格称圣',
      loreLine: '山城老匠人手刻双龙纹，只在第一百夜前夕为真正懂火候也懂人心的掌勺人亮锋。'
    }
  ];

  var INGREDIENT_CATEGORIES = [
    { id: 'crispy_offal', name: '脆爽内脏', badge: '快涮猛抢' },
    { id: 'marbled_meat', name: '鲜切肉卷', badge: '脂香暴击' },
    { id: 'bouncy_balls', name: '弹牙丸滑', badge: '爆汁稳打' },
    { id: 'simmer_veggies', name: '慢炖素经典', badge: '边角藏宝' },
    { id: 'midnight_specials', name: '深夜秘制限定', badge: '压轴奇珍' }
  ];

  var INGREDIENTS = [
    // Category 1: crispy_offal (10)
    { id: 'fresh_tripe', category: 'crispy_offal', name: '鲜黑毛肚', spriteKey: 'tripe_raw', cookedSpriteKey: 'tripe_crispy', idealSec: 7.5, toleranceSec: 1.1, slipperiness: 0.20, baseScore: 140, flavorNote: '九宫格头号主角，七上八下毛刺立起，咬下去嘎吱带汁。', unlockNight: 1 },
    { id: 'thousand_tripe', category: 'crispy_offal', name: '丝滑千层肚', spriteKey: 'tripe_raw', cookedSpriteKey: 'tripe_crispy', idealSec: 8.5, toleranceSec: 1.4, slipperiness: 0.28, baseScore: 135, flavorNote: '层层细丝兜满红油，涮完往蒜泥油碟一按香到发颤。', unlockNight: 2 },
    { id: 'pork_aorta', category: 'crispy_offal', name: '冰脆猪黄喉', spriteKey: 'aorta', cookedSpriteKey: 'aorta', idealSec: 9.0, toleranceSec: 1.3, slipperiness: 0.35, baseScore: 145, flavorNote: '改花刀的白嫩黄喉，爽脆弹牙，稍微手滑就会在筷尖蹦迪。', unlockNight: 4 },
    { id: 'goose_intestine', category: 'crispy_offal', name: '九尺鲜鹅肠', spriteKey: 'duck_intestine', cookedSpriteKey: 'duck_intestine', idealSec: 6.8, toleranceSec: 0.95, slipperiness: 0.55, baseScore: 160, flavorNote: '粉亮长条遇热瞬间打卷，早一秒生、晚两秒老，最见真功夫。', unlockNight: 7 },
    { id: 'ox_omasum', category: 'crispy_offal', name: '白玉牛百叶', spriteKey: 'tripe_raw', cookedSpriteKey: 'tripe_crispy', idealSec: 7.8, toleranceSec: 1.2, slipperiness: 0.24, baseScore: 138, flavorNote: '爽白脆嫩，浸进粤式花胶金汤也清甜得让人停不下筷。', unlockNight: 11 },
    { id: 'duck_intestine', category: 'crispy_offal', name: '脆爽冰鸭肠', spriteKey: 'duck_intestine', cookedSpriteKey: 'duck_intestine', idealSec: 6.4, toleranceSec: 0.90, slipperiness: 0.58, baseScore: 165, flavorNote: '一筷子拎起长长一挂，中心格五秒卷边就是全桌焦点。', unlockNight: 18 },
    { id: 'duck_gizzard', category: 'crispy_offal', name: '菊花鸭郡花', spriteKey: 'aorta', cookedSpriteKey: 'aorta', idealSec: 11.5, toleranceSec: 1.8, slipperiness: 0.30, baseScore: 150, flavorNote: '切得像盛放的小雏菊，下锅绽开后脆韧有嚼头。', unlockNight: 27 },
    { id: 'crispy_trachea', category: 'crispy_offal', name: '山城脆喉管', spriteKey: 'aorta', cookedSpriteKey: 'aorta', idealSec: 10.0, toleranceSec: 1.5, slipperiness: 0.42, baseScore: 155, flavorNote: '比黄喉更带咔嚓声，干碟一滚简直像在嘴里放烟花。', unlockNight: 38 },
    { id: 'beef_heart_tube', category: 'crispy_offal', name: '脆嫩牛心管', spriteKey: 'aorta', cookedSpriteKey: 'aorta', idealSec: 10.5, toleranceSec: 1.4, slipperiness: 0.46, baseScore: 162, flavorNote: '深夜老饕才懂点的隐藏脆货，嚼起来带着回甘的脆响。', unlockNight: 52 },
    { id: 'iced_kidney_slice', category: 'crispy_offal', name: '冰鲜薄切腰片', spriteKey: 'beef_raw', cookedSpriteKey: 'beef_crispy', idealSec: 7.2, toleranceSec: 0.95, slipperiness: 0.38, baseScore: 175, flavorNote: '薄如蝉翼零腥气，起锅滚满双辣花生干碟直接封顶。', unlockNight: 66 },

    // Category 2: marbled_meat (10)
    { id: 'marbled_beef', category: 'marbled_meat', name: '雪花肥牛卷', spriteKey: 'beef_raw', cookedSpriteKey: 'beef_crispy', idealSec: 8.0, toleranceSec: 1.3, slipperiness: 0.16, baseScore: 135, flavorNote: '红白大理石纹遇热秒舒展，麻酱派与油碟派都争着夹。', unlockNight: 1 },
    { id: 'handcut_diaolong', category: 'marbled_meat', name: '现切鲜吊龙', spriteKey: 'beef_raw', cookedSpriteKey: 'beef_crispy', idealSec: 7.4, toleranceSec: 1.05, slipperiness: 0.18, baseScore: 158, flavorNote: '挂盘不掉的现切脊背肉，带一丝嫩油边，蘸沙茶香到眯眼。', unlockNight: 3 },
    { id: 'tender_beef', category: 'marbled_meat', name: '蛋清嫩牛肉', spriteKey: 'beef_raw', cookedSpriteKey: 'beef_crispy', idealSec: 9.2, toleranceSec: 1.6, slipperiness: 0.25, baseScore: 142, flavorNote: '鲜鸡蛋液抓匀锁汁，多煮两秒依然嫩得像云朵。', unlockNight: 6 },
    { id: 'spicy_beef', category: 'marbled_meat', name: '双椒麻辣牛肉', spriteKey: 'spicy_beef', cookedSpriteKey: 'spicy_beef', idealSec: 9.6, toleranceSec: 1.5, slipperiness: 0.20, baseScore: 165, flavorNote: '里外裹满二荆条碎椒，入口先麻后香，敢抢的都是狠人。', unlockNight: 10 },
    { id: 'luncheon_meat', category: 'marbled_meat', name: '厚切经典午餐肉', spriteKey: 'beef_crispy', cookedSpriteKey: 'beef_crispy', idealSec: 12.5, toleranceSec: 2.5, slipperiness: 0.12, baseScore: 120, flavorNote: '肉粒看得见的厚切方块，吸饱红油汤汁软嫩咸香。', unlockNight: 5 },
    { id: 'blade_beef', category: 'marbled_meat', name: '手切脆嫩匙柄', spriteKey: 'beef_raw', cookedSpriteKey: 'beef_crispy', idealSec: 7.6, toleranceSec: 1.1, slipperiness: 0.20, baseScore: 160, flavorNote: '中间贯着一条细筋，烫熟带点微脆，老客一尝就认得出。', unlockNight: 19 },
    { id: 'lamb_roll', category: 'marbled_meat', name: '草原高钙肥羊卷', spriteKey: 'beef_raw', cookedSpriteKey: 'beef_crispy', idealSec: 7.9, toleranceSec: 1.3, slipperiness: 0.18, baseScore: 148, flavorNote: '嵌着白月牙脆骨，在东北酸菜铜锅里涮出满屋鲜甜。', unlockNight: 24 },
    { id: 'beef_tongue', category: 'marbled_meat', name: '极品雪花牛舌', spriteKey: 'beef_raw', cookedSpriteKey: 'beef_crispy', idealSec: 7.0, toleranceSec: 1.0, slipperiness: 0.26, baseScore: 178, flavorNote: '粉润厚薄恰好，七秒起锅弹嫩化渣，连对面大叔都忍不住盯梢。', unlockNight: 42 },
    { id: 'black_chicken_roll', category: 'marbled_meat', name: '鲜嫩乌鸡卷', spriteKey: 'beef_raw', cookedSpriteKey: 'beef_crispy', idealSec: 8.8, toleranceSec: 1.5, slipperiness: 0.22, baseScore: 152, flavorNote: '浸进花胶金汤鲜味翻倍，冬夜喝汤吃肉浑身暖透。', unlockNight: 31 },
    { id: 'crispy_mini_sausage', category: 'marbled_meat', name: '开花脆皮小香肠', spriteKey: 'beef_crispy', cookedSpriteKey: 'beef_crispy', idealSec: 13.0, toleranceSec: 2.4, slipperiness: 0.34, baseScore: 136, flavorNote: '十字花刀煮到四瓣翻卷开花，咬破外皮噼啪爆香。', unlockNight: 14 },

    // Category 3: bouncy_balls (9)
    { id: 'shrimp_paste', category: 'bouncy_balls', name: '手打青虾滑', spriteKey: 'shrimp_paste', cookedSpriteKey: 'shrimp_paste', idealSec: 12.0, toleranceSec: 2.0, slipperiness: 0.36, baseScore: 152, flavorNote: '颗颗完整虾仁手摔上劲，浮起变粉那一刻最鲜甜弹牙。', unlockNight: 1 },
    { id: 'juicy_beef_ball', category: 'bouncy_balls', name: '爆汁手打牛丸', spriteKey: 'beef_ball', cookedSpriteKey: 'beef_ball', idealSec: 15.0, toleranceSec: 2.5, slipperiness: 0.62, baseScore: 160, flavorNote: '紧实到能在桌面弹两下，夹太猛会滋溜飞进邻桌！', unlockNight: 3 },
    { id: 'fish_roe_bun', category: 'bouncy_balls', name: '黄金鱼籽福袋丸', spriteKey: 'beef_ball', cookedSpriteKey: 'beef_ball', idealSec: 13.5, toleranceSec: 2.2, slipperiness: 0.56, baseScore: 155, flavorNote: '咬开白软外皮，橘黄鱼籽在舌尖咯吱咯吱跳踢踏舞。', unlockNight: 8 },
    { id: 'cheese_rice_cake', category: 'bouncy_balls', name: '拉丝芝士年糕', spriteKey: 'tofu_roll', cookedSpriteKey: 'tofu_roll', idealSec: 11.5, toleranceSec: 1.9, slipperiness: 0.45, baseScore: 148, flavorNote: '软糯糯米皮裹着流心芝士，刚浮起来时拉丝能拉半米长。', unlockNight: 13 },
    { id: 'crab_stick', category: 'bouncy_balls', name: '丝绒鲜甜蟹柳', spriteKey: 'tofu_roll', cookedSpriteKey: 'tofu_roll', idealSec: 9.5, toleranceSec: 1.7, slipperiness: 0.30, baseScore: 132, flavorNote: '入汤散成雪白细丝，吸足冬阴功或金汤鲜味无比。', unlockNight: 9 },
    { id: 'cartilage_meatball', category: 'bouncy_balls', name: '脆骨贡丸', spriteKey: 'beef_ball', cookedSpriteKey: 'beef_ball', idealSec: 14.5, toleranceSec: 2.4, slipperiness: 0.58, baseScore: 150, flavorNote: '肉香里藏着咔嚓小脆骨，越嚼越带劲。', unlockNight: 21 },
    { id: 'shrimp_wonton', category: 'bouncy_balls', name: '现包鲜虾云吞', spriteKey: 'shrimp_paste', cookedSpriteKey: 'shrimp_paste', idealSec: 11.0, toleranceSec: 1.6, slipperiness: 0.44, baseScore: 162, flavorNote: '薄纱云吞皮托着整尾大虾，起锅别扯破，一口吸溜最满足。', unlockNight: 35 },
    { id: 'cuttlefish_ball', category: 'bouncy_balls', name: '手捶墨鱼丸', spriteKey: 'beef_ball', cookedSpriteKey: 'beef_ball', idealSec: 14.0, toleranceSec: 2.3, slipperiness: 0.60, baseScore: 164, flavorNote: '雪白弹润还能咬到墨鱼丁，滑得跟小泥鳅似的考验稳筷。', unlockNight: 48 },
    { id: 'salted_yolk_shrimp', category: 'bouncy_balls', name: '流沙咸蛋黄虾球', spriteKey: 'shrimp_paste', cookedSpriteKey: 'shrimp_paste', idealSec: 13.0, toleranceSec: 1.8, slipperiness: 0.50, baseScore: 180, flavorNote: '虾滑里藏着起沙海鸭蛋黄，咬开瞬间金沙与热汁齐飞。', unlockNight: 62 },

    // Category 4: simmer_veggies (12)
    { id: 'lotus_root', category: 'simmer_veggies', name: '九孔脆莲藕', spriteKey: 'lotus_root', cookedSpriteKey: 'lotus_root', idealSec: 14.0, toleranceSec: 2.6, slipperiness: 0.14, baseScore: 125, flavorNote: '边角格慢炖出的清甜咔嚓脆，也是第10夜最让人心软的一片暖意。', unlockNight: 1 },
    { id: 'sweet_corn', category: 'simmer_veggies', name: '爆甜黄金玉米', spriteKey: 'corn', cookedSpriteKey: 'corn', idealSec: 18.0, toleranceSec: 3.4, slipperiness: 0.22, baseScore: 130, flavorNote: '煮越久越把汤底吊甜，嚼起来颗颗爆出清甜汁水。', unlockNight: 1 },
    { id: 'enoki_mushroom', category: 'simmer_veggies', name: '吸汁金针菇', spriteKey: 'enoki', cookedSpriteKey: 'enoki', idealSec: 10.5, toleranceSec: 2.0, slipperiness: 0.32, baseScore: 122, flavorNote: '自带红油海绵体质，夹起一大把裹满牛油香得犯规。', unlockNight: 2 },
    { id: 'frozen_tofu', category: 'simmer_veggies', name: '蜂窝冻豆腐', spriteKey: 'tofu', cookedSpriteKey: 'tofu', idealSec: 16.5, toleranceSec: 3.0, slipperiness: 0.15, baseScore: 134, flavorNote: '千万别刚起锅就猛咬！满孔滚烫原汤，吹三口气才是人间美味。', unlockNight: 4 },
    { id: 'wide_noodle', category: 'simmer_veggies', name: '手工红薯宽粉', spriteKey: 'noodle', cookedSpriteKey: 'noodle', idealSec: 15.5, toleranceSec: 2.4, slipperiness: 0.78, baseScore: 146, flavorNote: '火锅界头号滑溜考题！软糯晶莹，能稳稳夹进碗里必是高手。', unlockNight: 6 },
    { id: 'tofu_roll', category: 'simmer_veggies', name: '黄金响铃卷', spriteKey: 'tofu_roll', cookedSpriteKey: 'tofu_roll', idealSec: 5.2, toleranceSec: 0.85, slipperiness: 0.16, baseScore: 150, flavorNote: '极速三秒半酥半软！多留两秒就化，抢的就是那一口酥润交界。', unlockNight: 8 },
    { id: 'bamboo_shoot', category: 'simmer_veggies', name: '高山脆嫩笋片', spriteKey: 'lotus_root', cookedSpriteKey: 'lotus_root', idealSec: 13.5, toleranceSec: 2.4, slipperiness: 0.24, baseScore: 132, flavorNote: '清香解辣的脆嫩山珍，边角格小火煮透依然挺括爽口。', unlockNight: 15 },
    { id: 'potato_slice', category: 'simmer_veggies', name: '绵软厚土豆片', spriteKey: 'lotus_root', cookedSpriteKey: 'lotus_root', idealSec: 17.0, toleranceSec: 2.8, slipperiness: 0.20, baseScore: 128, flavorNote: '脆土豆派还是面土豆派？慢炖挂满红油边沿最勾魂。', unlockNight: 12 },
    { id: 'tribute_veggie', category: 'simmer_veggies', name: '嘎吱响脆贡菜', spriteKey: 'enoki', cookedSpriteKey: 'enoki', idealSec: 10.0, toleranceSec: 1.8, slipperiness: 0.28, baseScore: 144, flavorNote: '咬一口整个卡座都能听见清脆响声，深夜解压必备。', unlockNight: 22 },
    { id: 'fresh_duck_blood', category: 'simmer_veggies', name: '冷锅滑嫩鸭血', spriteKey: 'duck_blood', cookedSpriteKey: 'duck_blood', idealSec: 16.0, toleranceSec: 2.6, slipperiness: 0.52, baseScore: 156, flavorNote: '嫩得像布丁，筷子一用力就拦腰断，得轻柔托起才算本事。', unlockNight: 29 },
    { id: 'lettuce_leaf', category: 'simmer_veggies', name: '翠绿油麦菜', spriteKey: 'lettuce', cookedSpriteKey: 'lettuce', idealSec: 6.5, toleranceSec: 1.2, slipperiness: 0.22, baseScore: 118, flavorNote: '吃完大肉来一筷翠嫩青菜，挂薄薄红油清爽回神。', unlockNight: 17 },
    { id: 'bamboo_fungus', category: 'simmer_veggies', name: '网纱鲜竹荪', spriteKey: 'tofu_roll', cookedSpriteKey: 'tofu_roll', idealSec: 11.5, toleranceSec: 2.0, slipperiness: 0.26, baseScore: 168, flavorNote: '裙边雪白如蕾丝，吸饱花胶金汤后鲜得眉毛都要跳。', unlockNight: 45 },

    // Category 5: midnight_specials (7)
    { id: 'imperial_iced_tripe', category: 'midnight_specials', name: '极品冰脆毛肚皇', spriteKey: 'tripe_raw', cookedSpriteKey: 'tripe_crispy', idealSec: 7.0, toleranceSec: 0.85, slipperiness: 0.28, baseScore: 240, flavorNote: '铺在碎冰上的巴掌大头牌毛肚，全桌一亮盘必起筷锋大战！', unlockNight: 20 },
    { id: 'crispy_pork_strips', category: 'midnight_specials', name: '现炸花椒小酥肉', spriteKey: 'tofu_roll', cookedSpriteKey: 'tofu_roll', idealSec: 6.0, toleranceSec: 1.1, slipperiness: 0.14, baseScore: 210, flavorNote: '干吃焦香、下红汤三秒挂汁，外脆里嫩堪称深夜情绪救星。', unlockNight: 15 },
    { id: 'snow_osmanthus_ciba', category: 'midnight_specials', name: '雪夜桂花红糖糍粑', spriteKey: 'ciba', cookedSpriteKey: 'ciba', idealSec: 5.5, toleranceSec: 1.2, slipperiness: 0.24, baseScore: 205, flavorNote: '撒着干桂花与黄豆粉的软糯暖心点心，一口安抚整天疲惫。', unlockNight: 30 },
    { id: 'hidden_garlic_king', category: 'midnight_specials', name: '隐藏大蒜王', spriteKey: 'garlic_stink', cookedSpriteKey: 'garlic_stink', idealSec: 14.0, toleranceSec: 3.0, slipperiness: 0.40, baseScore: 190, flavorNote: '锅底深处捞出的传奇紫皮老蒜，留给自己加防滑、塞给对手秒笑翻！', unlockNight: 40 },
    { id: 'lny_reunion_pouch', category: 'midnight_specials', name: '春节团圆金福袋', spriteKey: 'tofu_roll', cookedSpriteKey: 'tofu_roll', idealSec: 12.0, toleranceSec: 2.2, slipperiness: 0.30, baseScore: 250, flavorNote: '腐皮系葱结包着虾仁鲜肉与甜玉米，咬开就是一整年的好兆头。', unlockNight: 60 },
    { id: 'midnight_ice_jelly', category: 'midnight_specials', name: '深夜手搓冰粉', spriteKey: 'plum_cup', cookedSpriteKey: 'plum_cup', idealSec: 5.0, toleranceSec: 1.4, slipperiness: 0.48, baseScore: 215, flavorNote: '山楂碎葡萄干配清凉手搓冰粉，吃口滚辣毛肚来一勺冰火两重天。', unlockNight: 75 },
    { id: 'aged_plum_jelly', category: 'midnight_specials', name: '老巷陈皮酸梅冻', spriteKey: 'plum_cup', cookedSpriteKey: 'plum_cup', idealSec: 5.5, toleranceSec: 1.3, slipperiness: 0.42, baseScore: 230, flavorNote: '老周私藏十年陈皮熬的酸甜解辣冻，只在深夜压轴时端上老熟客的桌。', unlockNight: 90 }
  ];

  var RIVALS = [
    {
      id: 1,
      rankTitle: '青铜实习生',
      name: '小林',
      badge: '刚下晚班',
      avatarMood: 'shy_hungry',
      portraitKey: 'rival_intern',
      aiStyle: 'cautious_learner',
      favoredFood: 'marbled_beef',
      introLine: '前辈别全抢光呀，改了八版PPT，就想吃口热肥牛！',
      stealTaunt: '嘿嘿，我练了一周夹豆子，这片肥牛归我啦！',
      robbedLine: '啊！我数到七上八下正要起筷呢！',
      clashLine: '别松手！打工人最后的晚餐尊严！',
      defeatLine: '服了服了，前辈筷法带残影，我乖乖吃土豆去。',
      winLine: '耶！今晚抢赢雪花肥牛，明天继续冲！',
      rewardCoins: 180
    },
    {
      id: 2,
      rankTitle: '边格潜伏者',
      name: '阿哲',
      badge: '藏菜大师',
      avatarMood: 'sly_grin',
      portraitKey: 'rival_smug',
      aiStyle: 'corner_hoarder',
      favoredFood: 'frozen_tofu',
      introLine: '中心格太吵，真狠人都默默在边角格养冻豆腐。',
      stealTaunt: '你只盯红油中间，边角那块莲藕我顺走咯！',
      robbedLine: '你怎么发现我藏在左上角的蜂窝豆腐的？！',
      clashLine: '我守了十五秒的角落，绝不让！',
      defeatLine: '行，连我藏油底的宽粉都被你抄底了，佩服。',
      winLine: '慢火藏菜才是王道，心急吃不了热豆腐嘛。',
      rewardCoins: 200
    },
    {
      id: 3,
      rankTitle: '麻酱布道师',
      name: '大京哥',
      badge: '二八麻酱控',
      avatarMood: 'proud_jovial',
      portraitKey: 'rival_smug',
      aiStyle: 'meat_rusher',
      favoredFood: 'lamb_roll',
      introLine: '先说好，今儿这锅肉卷归麻酱派，香油派靠边！',
      stealTaunt: '肥羊一卷蘸满麻酱，您瞧这挂壁多地道！',
      robbedLine: '哎哟喂，这口肥牛您手也太快了吧！',
      clashLine: '麻酱大旗绝不能倒，给我撒筷子！',
      defeatLine: '算您油碟手速高，下回换铜炭锅再比划！',
      winLine: '哈哈！吃火锅还得靠二八麻酱镇场子！',
      rewardCoins: 220
    },
    {
      id: 4,
      rankTitle: '团建扫荡王',
      name: '老王',
      badge: '全盘清零',
      avatarMood: 'smug_loud',
      portraitKey: 'rival_smug',
      aiStyle: 'center_brawler',
      favoredFood: 'fresh_tripe',
      introLine: '别客气，这盘毛肚老王先替大家试试熟没熟！',
      stealTaunt: '正好七上八下，老王帮你尝第一口！',
      robbedLine: '谁往我油碟塞了颗烂蒜？！太损了！',
      clashLine: '团建十年没输过筷子，跟老王比手速？',
      defeatLine: '行行行，这桌你当筷霸，我给你倒酸梅汤！',
      winLine: '哈哈，姜还是老的辣，毛肚一片不剩！',
      rewardCoins: 245
    },
    {
      id: 5,
      rankTitle: '健身偷吃妹',
      name: '糖糖',
      badge: '只吃一口',
      avatarMood: 'playful_sneaky',
      portraitKey: 'rival_spicy',
      aiStyle: 'agile_sniper',
      favoredFood: 'shrimp_paste',
      introLine: '我在控碳水，只吃一颗虾滑…好吧再加两片毛肚！',
      stealTaunt: '借你一口高蛋白，这不算破戒！',
      robbedLine: '呜，那是教练允许我今晚唯一的快乐呀！',
      clashLine: '别看我手小，举铁练的腕力你顶得住吗！',
      defeatLine: '好吧，明天多跑两公里，今天算你赢！',
      winLine: '嘻嘻，拿下全场最脆虾滑，零负担！',
      rewardCoins: 265
    },
    {
      id: 6,
      rankTitle: '夜市美食博主',
      name: '阿镜',
      badge: '相机先吃',
      avatarMood: 'dramatic_flash',
      portraitKey: 'rival_intern',
      aiStyle: 'timing_perfectionist',
      favoredFood: 'goose_intestine',
      introLine: '别动！让我给九尺鹅肠拍个拉丝特写再开抢！',
      stealTaunt: '黄金卷边入镜！这条素材归我频道了！',
      robbedLine: '我的封面C位毛肚！你把我热气特写抢跑了！',
      clashLine: '镜头开着呢，这场筷锋火花必须我赢！',
      defeatLine: '手速绝了！能拍段你七上八下的慢动作吗？',
      winLine: '收工！今晚深夜美食切片稳稳爆赞！',
      rewardCoins: 290
    },
    {
      id: 7,
      rankTitle: '宽粉滑溜大师',
      name: '阿滑',
      badge: '专夹最难',
      avatarMood: 'cool_trickster',
      portraitKey: 'rival_smug',
      aiStyle: 'slippery_specialist',
      favoredFood: 'wide_noodle',
      introLine: '夹毛肚算啥，一秒挑起红薯宽粉和牛丸才叫功夫。',
      stealTaunt: '瞧好咯，双筷轻挑，爆汁牛丸稳进碗！',
      robbedLine: '咦？我宽粉怎么拐弯飞进你漏勺里了！',
      clashLine: '滑溜食材拼巧劲，看谁先滑手！',
      defeatLine: '稳得离谱，你这双筷子怕不是开了吸盘？',
      winLine: '天下武功唯滑不破，承让承让。',
      rewardCoins: 315
    },
    {
      id: 8,
      rankTitle: '潮汕牛肉狂魔',
      name: '潮哥',
      badge: '秒表控时',
      avatarMood: 'focused_pro',
      portraitKey: 'rival_master',
      aiStyle: 'precision_timer',
      favoredFood: 'handcut_diaolong',
      introLine: '吊龙过八秒就是犯罪，沙茶已备好，请指教。',
      stealTaunt: '七点四秒分毫不差，这片吊龙归我了！',
      robbedLine: '什么？！你居然比我早零点二秒起筷！',
      clashLine: '快松手，再耗两秒这片吊龙要老了！',
      defeatLine: '好准的眼力！这碟手炒沙茶分你一半。',
      winLine: '精准控时、粉嫩带汁，这才是好牛肉。',
      rewardCoins: 340
    },
    {
      id: 9,
      rankTitle: '九宫格漏勺大妈',
      name: '梅姨',
      badge: '一勺清空',
      avatarMood: 'fierce_cheerful',
      portraitKey: 'rival_auntie',
      aiStyle: 'ladle_sweeper',
      favoredFood: 'lotus_root',
      introLine: '别光看手机啦，阿姨拿漏勺帮你们清锅底！',
      stealTaunt: '多吃点多吃点，这勺先归阿姨半边咯！',
      robbedLine: '好小子，还敢往梅姨格里泼冰酸梅汤？',
      clashLine: '菜场抢了三十年头茬菜，会怕你竹筷？',
      defeatLine: '好手艺！能吃是福，下盘鲜笋阿姨请客！',
      winLine: '锅底干干净净不浪费，阿姨满意！',
      rewardCoins: 370
    },
    {
      id: 10,
      rankTitle: '川渝暴辣千金',
      name: '椒妹儿',
      badge: '干碟战神',
      avatarMood: 'fiery_bold',
      portraitKey: 'rival_spicy',
      aiStyle: 'chili_aggressor',
      favoredFood: 'spicy_beef',
      introLine: '微辣是对铜锅不尊重！敢在中心格正面抢腰片吗？',
      stealTaunt: '干辣椒一滚，麻辣牛肉爽到直拍桌！',
      robbedLine: '哟呵，敢从椒妹儿嘴边截胡，有胆量！',
      clashLine: '加火加辣！看谁的手先抖！',
      defeatLine: '巴适得板！你这火候配得上山城头锅红油！',
      winLine: '哈哈，练好了再来闯我的干碟阵！',
      rewardCoins: 400
    },
    {
      id: 11,
      rankTitle: '老巷守夜厨神',
      name: '周大叔',
      badge: '店长亲测',
      avatarMood: 'warm_master',
      portraitKey: 'rival_master',
      aiStyle: 'adaptive_master',
      favoredFood: 'imperial_iced_tripe',
      introLine: '守了二十年九宫格，今晚亲自验验你几分火候。',
      stealTaunt: '刚过七上八下，老周先收这片毛肚皇！',
      robbedLine: '青出于蓝，连老周的节奏都让你抓到了！',
      clashLine: '稳住手腕别蛮干，听汤底冒泡的声！',
      defeatLine: '锅交给你掌勺，老周今晚放心喝热茶喽。',
      winLine: '还差一分沉气，老周陪你再练一锅。',
      rewardCoins: 430
    },
    {
      id: 12,
      rankTitle: '重庆筷圣宗师',
      name: '江城筷翁',
      badge: '传说榜首',
      avatarMood: 'legendary_calm',
      portraitKey: 'rival_master',
      aiStyle: 'grandmaster_allround',
      favoredFood: 'imperial_iced_tripe',
      introLine: '雪落嘉陵江，听说这间小店出了位新筷圣？',
      stealTaunt: '筷影未落，毛肚已入油碟，可曾看清？',
      robbedLine: '妙极！以边角藏锋诱我出筷，再反手破局！',
      clashLine: '好股精气神！双筷交鸣，方见真章！',
      defeatLine: '手稳心暖，锋芒与仁心俱在，筷圣归你！',
      winLine: '胜负一箸之差，红汤未凉，随时再战！',
      rewardCoins: 450
    }
  ];

  var DECORS = [
    { id: 'warm_paper_lantern', category: 'lighting', name: '暖琥珀手绘纸灯笼', unlockNight: 1, cost: 280, moodBonus: 2, tipBonusPct: 2, desc: '推门第一眼就能看见的暖黄光晕，雪夜再冷也瞬间卸下防备。', festiveTag: 'evergreen' },
    { id: 'vintage_menu_board', category: 'wall', name: '木牌手写夜宵水牌', unlockNight: 3, cost: 360, moodBonus: 3, tipBonusPct: 3, desc: '粉笔写着“毛肚现撕、宽粉滑溜”，翻面还有老周今日心情小字。', festiveTag: 'evergreen' },
    { id: 'brass_teapot_set', category: 'table', name: '老铜壶茉莉花茶席', unlockNight: 6, cost: 480, moodBonus: 3, tipBonusPct: 4, desc: '清香热茶解辣醒神，等锅开的空档先暖暖手。', festiveTag: 'evergreen' },
    { id: 'chili_garland', category: 'wall', name: '石柱干辣椒丰收串', unlockNight: 9, cost: 580, moodBonus: 4, tipBonusPct: 4, desc: '红亮亮的辣椒串挂在木梁下，一看就知道这锅底绝不含糊。', festiveTag: 'evergreen' },
    { id: 'plum_glass_jar', category: 'table', name: '冰镇乌梅玻璃大缸', unlockNight: 13, cost: 720, moodBonus: 5, tipBonusPct: 5, desc: '浮着冰块与桂花的琥珀酸梅汤，全店回头率最高的免费续杯角。', festiveTag: 'evergreen' },
    { id: 'snow_window_curtain', category: 'window', name: '靛蓝棉麻半帘暖帘', unlockNight: 17, cost: 860, moodBonus: 5, tipBonusPct: 5, desc: '挡住门缝钻进来的北风，帘角绣着一口冒热气的小铜锅。', festiveTag: 'winter' },
    { id: 'porcelain_sauce_bar', category: 'table', name: '青花瓷十二味蘸料台', unlockNight: 21, cost: 1050, moodBonus: 6, tipBonusPct: 6, desc: '蒜泥、香菜、折耳根、麻酱、沙茶一字排开，四派食客各取所爱。', festiveTag: 'evergreen' },
    { id: 'cassette_radio', category: 'wall', name: '老式木壳黑胶收音机', unlockNight: 26, cost: 1200, moodBonus: 7, tipBonusPct: 6, desc: '雪夜轻轻放着九十年代温柔粤语和民谣，听着听着眼眶发暖。', festiveTag: 'evergreen' },
    { id: 'wooden_cat_bed', category: 'corner', name: '炉边橘猫毛线小窝', unlockNight: 31, cost: 1350, moodBonus: 8, tipBonusPct: 7, desc: '巷口流浪大橘“胖椒”常来烤暖气，食客一摸它心情立刻变晴。', festiveTag: 'evergreen' },
    { id: 'copper_vent_hood', category: 'lighting', name: '捶打紫铜复古油烟罩', unlockNight: 37, cost: 1500, moodBonus: 8, tipBonusPct: 7, desc: '打磨得泛着晚霞般的铜光，热气袅袅上升却不糊眼镜。', festiveTag: 'evergreen' },
    { id: 'calligraphy_scroll', category: 'wall', name: '「人间滚烫」手书挂轴', unlockNight: 43, cost: 1650, moodBonus: 9, tipBonusPct: 8, desc: '退休老教师吃完酸菜铜锅挥毫留赠，笔锋里全是烟火气。', festiveTag: 'evergreen' },
    { id: 'ceramic_lucky_cat', category: 'counter', name: '抱毛肚招福陶瓷猫', unlockNight: 49, cost: 1800, moodBonus: 9, tipBonusPct: 8, desc: '一只举着竹筷笑眯眯的白胖瓷猫，迎客进门自带好胃口。', festiveTag: 'evergreen' },
    { id: 'bamboo_screen', category: 'corner', name: '湘妃竹雕花隔断屏', unlockNight: 55, cost: 1950, moodBonus: 10, tipBonusPct: 9, desc: '为深夜想静静哭一会儿再吃热饭的客人，隔出一块温柔小天地。', festiveTag: 'evergreen' },
    { id: 'ice_jelly_cart', category: 'counter', name: '手搓冰粉红糖推车', unlockNight: 61, cost: 2100, moodBonus: 11, tipBonusPct: 9, desc: '玫瑰糖、小汤圆、山楂碎摆满玻璃格，饭后甜品仪式感拉满。', festiveTag: 'evergreen' },
    { id: 'snow_pine_bonsai', category: 'window', name: '窗台落雪迎客松盆景', unlockNight: 67, cost: 2250, moodBonus: 11, tipBonusPct: 10, desc: '窗外真雪映着窗内青松，冬日深夜的小店像一幅会呼吸的画。', festiveTag: 'winter' },
    { id: 'photo_memory_wall', category: 'wall', name: '食客拍立得笑脸墙', unlockNight: 73, cost: 2450, moodBonus: 12, tipBonusPct: 11, desc: '贴满百夜熟客举筷碰杯的瞬间，每张照片背后都写着一句谢谢。', festiveTag: 'evergreen' },
    { id: 'stained_glass_lamp', category: 'lighting', name: '海棠花玻璃复古吊灯', unlockNight: 79, cost: 2700, moodBonus: 13, tipBonusPct: 12, desc: '琥珀与石榴红光影洒在红油锅面，每片肥牛都像镀了金边。', festiveTag: 'evergreen' },
    { id: 'brass_bell_door', category: 'window', name: '风雪黄铜迎客门铃', unlockNight: 85, cost: 2950, moodBonus: 14, tipBonusPct: 12, desc: '每响起一声清脆“叮铃”，就意味着又一位夜归人找到了热饭。', festiveTag: 'evergreen' },
    { id: 'grand_mural_frame', category: 'wall', name: '百夜团圆胡桃木画框', unlockNight: 92, cost: 3400, moodBonus: 16, tipBonusPct: 14, desc: '专门留给第100夜全家福壁画的整墙画框，暖灯照亮每一张笑脸。', festiveTag: 'evergreen' },
    { id: 'lny_reunion_pot', category: 'pot_skin', name: '春节全家福团圆铜锅', unlockNight: 60, cost: 5200, moodBonus: 25, tipBonusPct: 18, desc: '手工錾刻祥云瑞兽与红绸铜耳的新春特制大铜锅，一家老小围坐抢毛肚，整年热气腾腾！', festiveTag: 'lunar_new_year' }
  ];

  var DAILY_MODIFIERS = [
    { id: 'dm_center_inferno', name: '中心烈火日', badge: '猛火 2.0x', ruleDesc: '中心暴沸格升温飙至 2.0x，绝脆得分额外 +30%，手慢一秒就烫老！', paramKey: 'centerHeat', paramVal: 2.0, banter: '今天老周多加了两块果木炭，中心格直接起飞！' },
    { id: 'dm_tripe_carnival', name: '毛肚狂欢夜', badge: '毛肚翻倍', ruleDesc: '全场毛肚与千层肚刷新率翻倍，脆内脏馋值 +25%。', paramKey: 'offalWeight', paramVal: 2.0, banter: '晨市直供鲜毛肚刚到，今晚谁也别想空筷回家！' },
    { id: 'dm_slippery_storm', name: '宽粉滑溜挑战', badge: '防滑大考', ruleDesc: '全食材滑度 +25%，但成功夹起滑溜食材直接得 +40% 巧手分。', paramKey: 'slipMod', paramVal: 1.25, banter: '今晚的宽粉和牛丸全像抹了香油，稳住别抖！' },
    { id: 'dm_garlic_chaos', name: '烂蒜漫天飞', badge: '整活减CD', ruleDesc: '「碗里塞烂蒜」与四招整活冷却缩短 35%，桌面互坑停不下来！', paramKey: 'skillCdMult', paramVal: 0.65, banter: '谁的油碟里藏了三颗烂蒜？别问，问就是缘分！' },
    { id: 'dm_corner_gold', name: '边角藏宝局', badge: '慢炖 +45%', ruleDesc: '边角慢炖格起锅馋值 +45%，但对手会更勤快用漏勺巡逻。', paramKey: 'cornerScoreMult', paramVal: 1.45, banter: '躲角落偷偷养藕片？小心对面一勺全端！' },
    { id: 'dm_oil_vs_sesame', name: '油碟麻酱巅峰赛', badge: '阵营加成', ruleDesc: '所有蘸料派系被动增益翻倍，评论区战报带专属巅峰徽章。', paramKey: 'sauceBuffMult', paramVal: 2.0, banter: '今晚不谈别的，用分数替你的蘸料派系正名！' },
    { id: 'dm_clash_frenzy', name: '筷锋火星夜', badge: '碰撞 x2', ruleDesc: '筷子碰撞胜出额外送 +200% 馋值，且直接充能 30 点沸腾值。', paramKey: 'clashBonusMult', paramVal: 2.0, banter: '撞筷子谁怂谁买单，火星溅满九宫格！' },
    { id: 'dm_fever_express', name: '沸腾急行军', badge: '狂欢加速', ruleDesc: '沸腾值获取速度 +50%，整场可连续触发多轮沸腾狂欢。', paramKey: 'feverGainMult', paramVal: 1.5, banter: '红油翻滚不停歇，连脆节奏根本停不下来！' },
    { id: 'dm_golden_gentle', name: '花胶温柔夜', badge: '宽容脆窗', ruleDesc: '全食材黄金脆窗拓宽 +30%，最适合冲击超高连脆纪录！', paramKey: 'windowMult', paramVal: 1.3, banter: '大雪纷飞的温柔夜，老周悄悄把火候调得格外趁手。' },
    { id: 'dm_ladle_party', name: '漏勺丰收日', badge: '抄底狂刷', ruleDesc: '漏勺抄底冷却减半，单勺同时捞起3件以上触发额外大满贯分！', paramKey: 'ladleCdMult', paramVal: 0.5, banter: '有漏勺在手，九宫格里哪有藏得住的菜！' },
    { id: 'dm_speed_shabu', name: '极速七秒战', badge: '限时冲刺', ruleDesc: '全场节奏加快 20%，食材出锅更快，手速党天堂。', paramKey: 'globalHeatMult', paramVal: 1.2, banter: '七上八下加速版，眨眼间肥牛就卷边啦！' },
    { id: 'dm_meat_feast', name: '全肉霸王锅', badge: '肉卷狂潮', ruleDesc: '雪花肥牛、吊龙、牛舌高概率连发，肉食党狂喜。', paramKey: 'meatWeight', paramVal: 2.2, banter: '青菜先靠边，今晚九宫格里全是雪花纹！' },
    { id: 'dm_plum_frost', name: '冰火酸梅夜', badge: '控温大师', ruleDesc: '泼冰酸梅汤同时冻结相邻格 2 秒，巧用冰火温差戏耍对手！', paramKey: 'plumBoost', paramVal: 1.5, banter: '一边滚红油一边泼冰汤，老火锅也能玩出冰火艺术！' },
    { id: 'dm_warm_lantern', name: '深夜暖灯日', badge: '铜板 +35%', ruleDesc: '本夜结算铜板与暖心印记双双加成，食客满堂欢笑。', paramKey: 'coinMult', paramVal: 1.35, banter: '满街雪光里，老周的九宫格永远为你多留一双筷子。' }
  ];

  var POSTER_VERDICTS = [
    { tier: 'ZERO', minScore: 0, title: '空筷观火', stamp: '空筷', quote: '红油都沸三轮了，你光顾着闻香没下筷吧？再开一锅！', badgeColor: '#6E7A8A' },
    { tier: 'D', minScore: 1, title: '烫老翻车手', stamp: '烫老', quote: '毛肚煮成了橡胶底，连对面大叔都默默递来一碗白开水。', badgeColor: '#8B5A3C' },
    { tier: 'C', minScore: 500, title: '边格摸鱼客', stamp: '摸鱼', quote: '专蹲边角啃土豆玉米，主打一个毛肚随缘、绝不烫嘴！', badgeColor: '#5B8C5A' },
    { tier: 'B', minScore: 1100, title: '毛肚头号粉', stamp: '铁粉', quote: '七上八下已出师，再敢抢我肥牛，直接往你碗里塞烂蒜！', badgeColor: '#3B7EA1' },
    { tier: 'A', minScore: 1900, title: '红油狠饭搭', stamp: '狠人', quote: '中心抢脆、边角藏菜、碗里塞蒜，全桌最损也最香的饭搭子！', badgeColor: '#D97B29' },
    { tier: 'S', minScore: 2900, title: '七上八下宗师', stamp: '宗师', quote: '筷影如风脆度分毫不差，刚起锅的毛肚还在滴着琥珀红油！', badgeColor: '#C8281B' },
    { tier: 'SS', minScore: 4200, title: '九宫格筷圣', stamp: '筷圣', quote: '十里雪夜闻香来，一双竹筷镇九格！山城老灶为你亮起头灯！', badgeColor: '#9C5B00' },
    { tier: 'MERCY', minScore: 1, title: '深夜留筷暖心人', stamp: '暖心', quote: '抢得了最脆的毛肚，也懂得把最后一口热菜留给雪夜里需要它的人。', badgeColor: '#E06D53' }
  ];

  var NIGHT_ACTS = [
    { act: 1, rangeStart: 1, rangeEnd: 10, title: '第一幕 · 初雪开灶', seasonMood: '初雪飘落，灯笼初亮', brothFocus: 'sichuan_red', summary: '接手老周巷口九宫格的前十个雪夜，学会七上八下与边角藏菜，并在第10夜迎来第一位让人心软的晚归设计师。' },
    { act: 2, rangeStart: 11, rangeEnd: 20, title: '第二幕 · 蘸料风云', seasonMood: '深冬寒风，锅气冲天', brothFocus: 'canton_gold', summary: '油碟与麻酱食客在桌边吵成一团，却在滚烫金汤与毛肚皇前碰碗大笑，解锁广府花胶鸡金汤。' },
    { act: 3, rangeStart: 21, rangeEnd: 30, title: '第三幕 · 风雪夜归人', seasonMood: '暴雪封街，门铃叮咚', brothFocus: 'canton_gold', summary: '整座城市被大雪裹住，骑手、值班护士与守夜司机推门进来，第30夜那一格滚烫暖汤温暖了整条老巷。' },
    { act: 4, rangeStart: 31, rangeEnd: 40, title: '第四幕 · 边角藏锋', seasonMood: '霜花挂窗，笑闹不绝', brothFocus: 'sichuan_red', summary: '漏勺抄底与烂蒜恶作剧传遍夜市，各路美食博主与滑溜高手慕名而来，小店名气悄悄传出十条街。' },
    { act: 5, rangeStart: 41, rangeEnd: 50, title: '第五幕 · 关东炭火', seasonMood: '三九严寒，铜炉噼啪', brothFocus: 'northeast_brass', summary: '北方老友寄来头茬酸菜与老铜炭锅，一口酸香解腻的关东锅把南来北往的游子聚成了同桌亲人。' },
    { act: 6, rangeStart: 51, rangeEnd: 60, title: '第六幕 · 岁末烟火', seasonMood: '腊月忙年，灯火绵长', brothFocus: 'northeast_brass', summary: '腊月将近，异乡人们一边抢着牛肉丸一边盘算回家的车票，第60夜迎来春节全家福团圆铜锅初试灶。' },
    { act: 7, rangeStart: 61, rangeEnd: 70, title: '第七幕 · 南洋奇香', seasonMood: '瑞雪兆丰，鲜辣开胃', brothFocus: 'tomyum_amber', summary: '归国厨师阿南带来鲜香茅与青柠秘方，琥珀冬阴功海鲜锅惊艳全巷，筷艺交锋迈入大师境。' },
    { act: 8, rangeStart: 71, rangeEnd: 80, title: '第八幕 · 群英会灶', seasonMood: '冬深夜静，高手云集', brothFocus: 'tomyum_amber', summary: '漏勺梅姨、暴辣椒妹儿轮番登门试筷，每一锅都火花四溅，拍立得笑脸墙贴满了滚烫记忆。' },
    { act: 9, rangeStart: 81, rangeEnd: 90, title: '第九幕 · 掌勺传灯', seasonMood: '腊尽春近，红梅初绽', brothFocus: 'sichuan_red', summary: '老周亲坐对桌验火候，江城筷翁踏雪寻香而来，你在九宫格里终于悟出锋芒与温柔并存的掌勺之道。' },
    { act: 10, rangeStart: 91, rangeEnd: 100, title: '第十幕 · 百夜大团圆', seasonMood: '除夕雪晴，万家灯火', brothFocus: 'sichuan_red', summary: '走过九十九个寒夜，百夜里曾被你留过热菜与笑声的熟客们纷纷推门归来，共绘第100夜全家福壁画。' }
  ];

  // Rotating midnight regulars for all 79 non-milestone nights (10 Acts x 4 guests)
  var ACT_NIGHT_BANTERS = [
    // Act 0 (Nights 1-10): 初雪开灶
    [
      { guestName: '阿明', guestRole: '晚班便利店员', portraitKey: 'rival_intern', introLine: '刚盘完货柜，先来两片脆毛肚唤醒灵魂！', finishLine: '吃完一身热气，夜班补货都有劲儿了！' },
      { guestName: '林嫂', guestRole: '巷口花店老板', portraitKey: 'rival_auntie', introLine: '收完最后束腊梅，闻着你家牛油香就来了。', finishLine: '这锅火候稳，明早给你送支带露红梅！' },
      { guestName: '小川', guestRole: '夜骑吉他手', portraitKey: 'rival_smug', introLine: '弹完驻唱手指冰凉，中心格快帮我热热！', finishLine: '滚汤冒泡比节拍器还好听，明天再来！' },
      { guestName: '胖椒', guestRole: '窗台巡店橘猫', portraitKey: 'rival_spicy', introLine: '喵呜！老周说乖乖看门就能闻一口肥牛香。', finishLine: '呼噜呼噜，烤着铜锅炉火睡得最香啦！' }
    ],
    // Act 1 (Nights 11-20): 蘸料风云
    [
      { guestName: '老胡', guestRole: '胡同出租车哥', portraitKey: 'rival_smug', introLine: '停好车先拌碗二八麻酱，谁也别抢我肥羊！', finishLine: '麻酱挂壁才叫痛快，收工回家睡大觉！' },
      { guestName: '阿珊', guestRole: '潮汕甜品姑娘', portraitKey: 'rival_spicy', introLine: '自备手炒沙茶酱，今晚专盯鲜吊龙和虾滑！', finishLine: '这口脆嫩绝了，下回带姜撞奶来换锅！' },
      { guestName: '周哥', guestRole: '江边夜钓大叔', portraitKey: 'rival_master', introLine: '钓空两小时，还是九宫格红油毛肚实在！', finishLine: '哈哈，钓不到鱼能抢到脆毛肚也值了！' },
      { guestName: '小葵', guestRole: '加班插画师', portraitKey: 'rival_spicy', introLine: '画完十张分镜，急需双辣干碟救救脑瓜！', finishLine: '辣得鼻尖冒汗，灵感居然一下子通了！' }
    ],
    // Act 2 (Nights 21-30): 风雪夜归人
    [
      { guestName: '梁叔', guestRole: '环卫铲雪师傅', portraitKey: 'rival_master', introLine: '刚清完地铁口积雪，给我烫碗热冻豆腐！', finishLine: '一口滚汤下肚，手套里都透着暖意呢。' },
      { guestName: '小鹿', guestRole: '夜间药房值班员', portraitKey: 'rival_spicy', introLine: '风雪把门铃吹响三回，终于轮到我吃宵夜。', finishLine: '莲藕脆甜不腻，谢谢老板留着这盏灯！' },
      { guestName: '阿峰', guestRole: '代驾夜行小哥', portraitKey: 'rival_intern', introLine: '折叠车刚靠墙，先炫一盘花椒小酥肉！', finishLine: '热乎酥肉配红汤，下一单也能稳稳接！' },
      { guestName: '李姨', guestRole: '地铁末班保洁', portraitKey: 'rival_auntie', introLine: '末班车收班啦，来尝尝你家新熬的花胶汤！', finishLine: '金汤香得眉毛跳舞，脚底板全暖和了！' }
    ],
    // Act 3 (Nights 31-40): 边角藏锋
    [
      { guestName: '阿凯', guestRole: '夜市相声迷', portraitKey: 'rival_smug', introLine: '听说你这儿流行碗里塞烂蒜？我来见识下！', finishLine: '笑得筷子差点掉了，这店比茶馆还热闹！' },
      { guestName: '麦子', guestRole: '独立播客主播', portraitKey: 'rival_intern', introLine: '录完深夜电台，录一段红油咕嘟声当片尾。', finishLine: '脆鸭肠咔嚓声太治愈，听众肯定馋哭！' },
      { guestName: '阿宝', guestRole: '电竞陪练少年', portraitKey: 'rival_intern', introLine: '手速党报到！看我边角格藏三块冻豆腐！', finishLine: '居然被漏勺抄底了？老板这操作太绝！' },
      { guestName: '秦姐', guestRole: '老巷裁缝铺主', portraitKey: 'rival_auntie', introLine: '改完三件大衣，就惦记你家九孔脆莲藕。', finishLine: '火候拿捏像针脚一样齐整，真不错！' }
    ],
    // Act 4 (Nights 41-50): 关东炭火
    [
      { guestName: '大壮', guestRole: '冷库货运小哥', portraitKey: 'rival_smug', introLine: '刚从零下冷库出来，炭火铜锅给我烧旺！', finishLine: '酸菜配肥羊卷，整个人瞬间解冻回暖！' },
      { guestName: '冬梅', guestRole: '剧场话剧演员', portraitKey: 'rival_spicy', introLine: '谢幕妆还没卸，先来一筷爆汁牛丸压惊！', finishLine: '比舞台聚光灯还暖的，就是这口铜烟囱！' },
      { guestName: '小宇', guestRole: '气象站值班员', portraitKey: 'rival_intern', introLine: '今夜气温骤降，急需雪花牛舌抗寒！', finishLine: '七秒起锅嫩到化渣，寒潮算什么呀！' },
      { guestName: '孙伯', guestRole: '旧书摊老掌柜', portraitKey: 'rival_master', introLine: '收摊路过闻见酸菜香，借一格温口热汤。', finishLine: '炭火噼啪响，跟老友聊两句最舒坦。' }
    ],
    // Act 5 (Nights 51-60): 岁末烟火
    [
      { guestName: '小雯', guestRole: '抢春运票白领', portraitKey: 'rival_spicy', introLine: '刚候补上回家高铁票，今晚必须加菜庆祝！', finishLine: '吃饱喝足拎箱子，明天就能见爸妈啦！' },
      { guestName: '老郑', guestRole: '年画拓印师傅', portraitKey: 'rival_master', introLine: '印完两百张门神，来抢一口热辣嫩牛肉！', finishLine: '红油喜庆，回头送你一副手拓灶王年画！' },
      { guestName: '阿乐', guestRole: '烘焙房夜班师', portraitKey: 'rival_intern', introLine: '闻了一晚奶油甜香，现在只想吃重辣毛肚！', finishLine: '咸辣过瘾！明天换我带刚出炉碱水包来！' },
      { guestName: '花姐', guestRole: '腊味铺老板娘', portraitKey: 'rival_auntie', introLine: '忙年累得腰酸，来蹭一锅手打青虾滑！', finishLine: '这虾滑弹牙又鲜甜，腊月干劲又回来啦！' }
    ],
    // Act 6 (Nights 61-70): 南洋奇香
    [
      { guestName: '阿泰', guestRole: '海鲜码头买手', portraitKey: 'rival_smug', introLine: '听说冬阴功琥珀锅上线了？我自带鲜虾滑！', finishLine: '香茅配青柠真开胃，一筷接一筷停不下！' },
      { guestName: '露露', guestRole: '茶饮师下夜班', portraitKey: 'rival_spicy', introLine: '摇了一晚特调果茶，来尝尝你家酸辣锅配冰粉！', finishLine: '冰火两重天绝配，下次给你特调乌梅饮！' },
      { guestName: '小哲', guestRole: '留校科研硕士', portraitKey: 'rival_intern', introLine: '实验终于跑出好数据，点份芝士年糕奖励！', finishLine: '拉丝芝士配鲜汤，烦恼全被煮化啦！' },
      { guestName: '文姨', guestRole: '社区合唱团长', portraitKey: 'rival_auntie', introLine: '排完新春合唱，来喝口酸香热汤润润嗓！', finishLine: '喝完嗓子亮堂堂，大家抢菜也真热闹！' }
    ],
    // Act 7 (Nights 71-80): 群英会灶
    [
      { guestName: '阿烈', guestRole: '川菜馆年轻二厨', portraitKey: 'rival_spicy', introLine: '听说这里卧虎藏龙，特来切磋七上八下！', finishLine: '这节奏服气！连双椒牛肉都抢不过你！' },
      { guestName: '小彤', guestRole: '街舞社领队', portraitKey: 'rival_spicy', introLine: '排舞三小时饿扁了，全肉霸王局开冲！', finishLine: '连脆比卡点还爽，今晚跳完再回吃一顿！' },
      { guestName: '方叔', guestRole: '铁路夜班检车员', portraitKey: 'rival_master', introLine: '巡完铁轨回城，就想啃口慢炖甜玉米。', finishLine: '汤鲜肉嫩，比啥宵夜都顶事儿！' },
      { guestName: '阿诺', guestRole: '城市摄影发烧友', portraitKey: 'rival_intern', introLine: '拍完雪夜霓虹，顺路来抢一盘冰脆黄喉！', finishLine: '笑脸墙太有感觉，帮我也留张拍立得吧！' }
    ],
    // Act 8 (Nights 81-90): 掌勺传灯
    [
      { guestName: '唐哥', guestRole: '老牌评茶师', portraitKey: 'rival_master', introLine: '老周说你火候已成气候，我来尝口头锅脆！', finishLine: '刚柔并济，就像泡好一壶陈年岩茶！' },
      { guestName: '小雪', guestRole: '儿童医院实习生', portraitKey: 'rival_spicy', introLine: '忙完夜诊终于喘口气，来碗清甜竹荪汤。', finishLine: '吃完整个人暖透了，明天继续元气上岗！' },
      { guestName: '阿豹', guestRole: '火锅探店老饕', portraitKey: 'rival_smug', introLine: '吃遍山城百家老灶，今晚专挑最难夹的菜！', finishLine: '宽粉都能稳起脆，这间小店果然名不虚传！' },
      { guestName: '兰姨', guestRole: '退休语文老师', portraitKey: 'rival_auntie', introLine: '墙上那幅「人间滚烫」越挂越有烟火气啦！', finishLine: '锅热人更热，这便是老巷最好的年味。' }
    ],
    // Act 9 (Nights 91-100): 百夜大团圆
    [
      { guestName: '阿辰', guestRole: '归乡建筑师', portraitKey: 'rival_smug', introLine: '赶在除夕前飞回山城，第一顿就奔九宫格！', finishLine: '熟悉的红油与笑声，真好，终于到家了！' },
      { guestName: '喜妹', guestRole: '花灯扎作匠人', portraitKey: 'rival_spicy', introLine: '刚扎好新春鱼灯，来抢两颗团圆金福袋！', finishLine: '金福袋咬开全是好彩头，提前拜个早年！' },
      { guestName: '老莫', guestRole: '守岁打更保安', portraitKey: 'rival_master', introLine: '楼下灯笼全亮齐了，进来喝杯陈皮酸梅冻！', finishLine: '冰凉爽口又暖胃，这百夜守得值当！' },
      { guestName: '小满', guestRole: '初来闯荡新人', portraitKey: 'rival_intern', introLine: '刚来这座城第一晚，闻着香味就推门啦。', finishLine: '原来陌生城市里，也有为你留筷的地方！' }
    ]
  ];

  var NIGHT_STORIES = {
    1: {
      night: 1, act: 1, guestName: '老周', guestRole: '九宫格老店长', portraitKey: 'rival_master', orderFood: 'fresh_tripe',
      introLine: '外头飘雪了，先别算账！毛肚下中心格七上八下，试试今冬头锅！',
      climaxLine: '红油滚出密泡就是好火候！对面小林要抢肥牛，可别手软！',
      finishLine: '这口脆劲真地道！从今晚起，这盏深夜暖灯咱俩一起守一百夜。',
      mercyChoice: null
    },
    5: {
      night: 5, act: 1, guestName: '小林', guestRole: '初入职场实习生', portraitKey: 'rival_intern', orderFood: 'marbled_beef',
      introLine: '老板，方案第八版居然被夸了！今晚奢侈点一盘雪花肥牛！',
      climaxLine: '明天还要早起，今晚这片脆肥牛我也要凭手速抢赢！',
      finishLine: '吃得鼻尖冒汗真舒服！谢谢老板，明天继续往前冲！',
      mercyChoice: null
    },
    10: {
      night: 10, act: 1, guestName: '林晚', guestRole: '深夜改稿设计师', portraitKey: 'rival_spicy', orderFood: 'lotus_root',
      introLine: '方案又全被推翻了…老板，我只要边角格最后一片脆莲藕。',
      climaxLine: '对面筷子伸过来了，最后一片脆莲藕正在右上角泛出金边…',
      finishLine: '手心里捧着这碗脆藕，忽然觉得自己没被这座城市丢下。',
      mercyChoice: {
        triggerHint: '最后18秒内，把右上边角格熟透的脆莲藕留给林晚（不夹走或点留筷给TA）',
        foodId: 'lotus_root',
        choiceLabel: '把最后一片脆莲藕留给林晚',
        warmReaction: '林晚眼眶泛红却笑了：「凌晨两点，竟有人记得帮我留一口脆藕。」',
        warmthReward: 1,
        muralPiece: '暖灯角落里捧着莲藕微笑的画笔姑娘'
      }
    },
    15: {
      night: 15, act: 2, guestName: '大京哥', guestRole: '直爽胡同麻酱派', portraitKey: 'rival_smug', orderFood: 'crispy_pork_strips',
      introLine: '刚下火车就冲你家！小酥肉先干吃两根，剩下给我下红汤！',
      climaxLine: '别拦我！麻酱裹红油小酥肉，这叫南北大融合！',
      finishLine: '痛快！下回把广府煲汤老伙计拉来，咱把锅底玩出花！',
      mercyChoice: null
    },
    20: {
      night: 20, act: 2, guestName: '阿杰', guestRole: '离家三年粤菜学徒', portraitKey: 'rival_intern', orderFood: 'imperial_iced_tripe',
      introLine: '听说新上了花胶鸡金汤，我背着砂锅来尝尝冰脆毛肚皇！',
      climaxLine: '阿杰紧盯着金汤里浮起的虾滑，小声嘀咕像极了阿妈煲的汤。',
      finishLine: '这口金汤甜进心窝了，明早第一件事就给家里打长途！',
      mercyChoice: {
        triggerHint: '点留筷给TA或留住右上格最饱满的手打青虾滑盛给阿杰',
        foodId: 'shrimp_paste',
        choiceLabel: '把最饱满的虾滑盛进阿杰汤碗',
        warmReaction: '阿杰抬袖擦眼角：「蒸汽迷眼啦！谢谢老板，这口真像回家。」',
        warmthReward: 1,
        muralPiece: '端着琥珀金汤碗打电话报平安的学徒'
      }
    },
    25: {
      night: 25, act: 3, guestName: '苏护士', guestRole: '急诊夜班值班护士', portraitKey: 'rival_auntie', orderFood: 'frozen_tofu',
      introLine: '刚交完十二小时夜班，听着你家铜锅咕嘟冒泡，我按脉搏都数着七秒呢！',
      climaxLine: '蜂窝冻豆腐吹散白雾一口咬下去，冻僵的指尖立刻暖和过来！',
      finishLine: '每次下班拐过巷口看见这盏暖灯，就觉得今晚又稳稳扛过了。',
      mercyChoice: null
    },
    30: {
      night: 30, act: 3, guestName: '陈师傅', guestRole: '暴雪夜外卖骑手', portraitKey: 'rival_smug', orderFood: 'snow_osmanthus_ciba',
      introLine: '刚送完第六十八单，头盔全结雪碴…还有现煮热汤和糍粑吗？',
      climaxLine: '陈师傅搓着通红手指看派单，边角格正滚着一格未动的暖汤。',
      finishLine: '桂花糍粑甜到嗓子眼，再去跑最后三单也浑身是劲！',
      mercyChoice: {
        triggerHint: '替陈师傅守住边角格热汤，把雪夜桂花红糖糍粑留给他',
        foodId: 'snow_osmanthus_ciba',
        choiceLabel: '为陈师傅温好边角暖汤与桂花糍粑',
        warmReaction: '陈师傅摘下雪头盔鞠躬：「跑一晚送热饭，今晚有人替我留锅了。」',
        warmthReward: 1,
        muralPiece: '摘下沾雪头盔大口吃暖锅的外卖大哥'
      }
    },
    35: {
      night: 35, act: 4, guestName: '阿镜', guestRole: '深夜探店摄影师', portraitKey: 'rival_intern', orderFood: 'shrimp_wonton',
      introLine: '拍过一百家网红店，还是老周这口旧铜锅最有灵魂！',
      climaxLine: '快看热气在吊灯下打旋！喂，别趁我调焦偷夹鲜虾云吞！',
      finishLine: '今天不剪炫技特效，把大家笑着抢毛肚的原声全放片子里！',
      mercyChoice: null
    },
    40: {
      night: 40, act: 4, guestName: '老赵', guestRole: '独居老巷修表匠', portraitKey: 'rival_master', orderFood: 'hidden_garlic_king',
      introLine: '我修了一辈子精密表芯，偏偏家里独自煮锅总觉得少半分走时准头。',
      climaxLine: '老赵眼镜起雾，滑溜宽粉两回从筷尖滑脱，不好意思再伸手。',
      finishLine: '哈哈，看你们年轻人抢菜比听擒纵轮嘀嗒还带劲，明天还来听响！',
      mercyChoice: {
        triggerHint: '在留筷提示时把右上格软糯红薯宽粉留给老赵（或点留筷给TA）',
        foodId: 'wide_noodle',
        choiceLabel: '为老赵留下一筷软糯红薯宽粉',
        warmReaction: '老赵乐得摘下老花镜：「你这双筷子，比瑞士机芯还稳当！」',
        warmthReward: 1,
        muralPiece: '戴着放大镜在红灯下笑弯眼的修表爷爷'
      }
    },
    45: {
      night: 45, act: 5, guestName: '东北强哥', guestRole: '长途货车司机', portraitKey: 'rival_smug', orderFood: 'lamb_roll',
      introLine: '跑了八百公里冰面高速，就盼这口酸菜铜炭锅！炭给我添旺！',
      climaxLine: '肥羊卷配酸菜白肉一进嘴，浑身酸痛全散了！比比谁涮得脆！',
      finishLine: '敞亮！下趟拉山货回来，给你捎一筐最甜的冻梨！',
      mercyChoice: null
    },
    50: {
      night: 50, act: 5, guestName: '小雨', guestRole: '考研二战学生', portraitKey: 'rival_spicy', orderFood: 'sweet_corn',
      introLine: '模考又差五分，图书馆关门后闻着锅香就推门进来了。',
      climaxLine: '小雨把单词本压在碗底，啃着甜玉米轻声问自己该不该放弃。',
      finishLine: '老板说得对，甜玉米得边角慢炖才甜，我再给自己一点火候！',
      mercyChoice: {
        triggerHint: '把边角格最甜的一段爆甜黄金玉米留给背书的小雨',
        foodId: 'sweet_corn',
        choiceLabel: '把慢炖甜玉米与鼓励字条推给小雨',
        warmReaction: '小雨合上笔记本眼里发光：「像这慢炖玉米，我一定熬到出头！」',
        warmthReward: 1,
        muralPiece: '合上笔记满眼星光的考研女孩'
      }
    },
    55: {
      night: 55, act: 6, guestName: '梅姨', guestRole: '巷口漏勺大妈', portraitKey: 'rival_auntie', orderFood: 'lotus_root',
      introLine: '腊月里包了盆韭菜猪肉饺，待会借灶台煮给晚归孩子们加餐！',
      climaxLine: '先别感动，锅里的脆莲藕和虾滑还得按规矩凭漏勺说话！',
      finishLine: '好手艺！等除夕那天，梅姨把压箱底的腊肠也搬来！',
      mercyChoice: null
    },
    60: {
      night: 60, act: 6, guestName: '老周与街坊', guestRole: '年关暖锅试菜夜', portraitKey: 'rival_master', orderFood: 'lny_reunion_pouch',
      introLine: '打铜铺送来「春节全家福团圆铜锅」！今晚先煮金福袋尝鲜！',
      climaxLine: '锅里还剩最后一颗饱满金福袋，新来的小学徒正眼巴巴咽口水。',
      finishLine: '新铜锅擦得锃亮，回头把整条巷子留城过年的都喊来碰筷！',
      mercyChoice: {
        triggerHint: '把团圆铜锅里第一颗春节团圆金福袋让给害羞的新学徒',
        foodId: 'lny_reunion_pouch',
        choiceLabel: '把头彩金福袋让给新来的小学徒',
        warmReaction: '小学徒双手捧起金福袋，满屋街坊齐声喝彩，灯笼映红了窗花！',
        warmthReward: 1,
        muralPiece: '手捧金福袋笑得合不拢嘴的小学徒'
      }
    },
    65: {
      night: 65, act: 7, guestName: '阿南', guestRole: '归乡南洋厨师', portraitKey: 'rival_master', orderFood: 'shrimp_paste',
      introLine: '飘了十年带回香茅青柠，看看冬阴功遇上九宫格能有多绝！',
      climaxLine: '酸辣鲜香直冲屋顶，手打青虾滑在琥珀汤里翻滚得像跳舞！',
      finishLine: '走遍南洋，最放不下的还是挤在木桌边抢筷子的吵闹烟火。',
      mercyChoice: null
    },
    70: {
      night: 70, act: 7, guestName: '糖糖与闺蜜', guestRole: '异地重逢老友', portraitKey: 'rival_spicy', orderFood: 'cheese_rice_cake',
      introLine: '隔着两千公里视频吃了三年火锅，今晚终于同桌抢芝士年糕！',
      climaxLine: '最后一根拉丝芝士年糕浮起，两个姑娘居然互相往对方碗里推。',
      finishLine: '说好了，以后每年下雪不管在哪座城，都回老周这儿打卡！',
      mercyChoice: {
        triggerHint: '护住右上格拉丝芝士年糕留给久别重逢的好友共享',
        foodId: 'cheese_rice_cake',
        choiceLabel: '护住双份拉丝年糕摆成爱心盘',
        warmReaction: '俩姑娘拉起长长芝士丝大笑：「这张拍立得必须贴墙正中间！」',
        warmthReward: 1,
        muralPiece: '举着拉丝年糕碰碗大笑的双马尾闺蜜'
      }
    },
    75: {
      night: 75, act: 8, guestName: '椒妹儿', guestRole: '山城暴辣千金', portraitKey: 'rival_spicy', orderFood: 'midnight_ice_jelly',
      introLine: '听说你练出了七上八下残影？先抢十片毛肚，再拼手搓冰粉！',
      climaxLine: '干辣椒暴沸配冰粉，冰火两重天，敢不敢跟上我的节奏！',
      finishLine: '彻底服气！除夕夜我扛一箱茂汶花椒来给咱小店助阵！',
      mercyChoice: null
    },
    80: {
      night: 80, act: 8, guestName: '老陆', guestRole: '末班公交车长', portraitKey: 'rival_master', orderFood: 'beef_tongue',
      introLine: '刚停好304路夜班最后一班车，明天退休啦！来盘雪花牛舌！',
      climaxLine: '老陆摩挲着方向盘老茧，笑着聊起二十年送过的瞌睡乘客。',
      finishLine: '最体面的退休宵夜！明早闹钟一关，我要睡到日上三竿喽！',
      mercyChoice: {
        triggerHint: '把右上格绝脆雪花牛舌留给即将退休的末班车长老陆',
        foodId: 'beef_tongue',
        choiceLabel: '为退休车长敬上一片绝脆雪花牛舌',
        warmReaction: '老陆高举酸梅杯：「开了二十年末班车，今晚轮到小店送我圆满。」',
        warmthReward: 1,
        muralPiece: '高举酸梅汤致敬的末班车退休老车长'
      }
    },
    85: {
      night: 85, act: 9, guestName: '潮哥', guestRole: '秒表牛肉匠人', portraitKey: 'rival_master', orderFood: 'handcut_diaolong',
      introLine: '带了案板最好的吊龙，今晚不论输赢，只听咱俩谁更懂火候。',
      climaxLine: '七点四秒同时落筷，双筷轻触，默契各夹一片绝脆吊龙！',
      finishLine: '遇知音比赢十场擂台还过瘾，手炒沙茶秘方留给你镇店！',
      mercyChoice: null
    },
    90: {
      night: 90, act: 9, guestName: '周大叔', guestRole: '老周巷口创始人', portraitKey: 'rival_master', orderFood: 'aged_plum_jelly',
      introLine: '快满百夜了，窖藏十年的陈皮酸梅冻端出来，陪老家伙吃一锅。',
      climaxLine: '老周颠勺多年的手微微发抖，却总把最嫩的肉往你碗里夹。',
      finishLine: '有你接过这双竹筷，老周巷口九宫格就永远不会熄火。',
      mercyChoice: {
        triggerHint: '把右上格陈皮酸梅冻与头口脆毛肚悄悄留敬给老周',
        foodId: 'aged_plum_jelly',
        choiceLabel: '把头一口脆毛肚与陈皮冻敬给老周',
        warmReaction: '老周眼角笑出光：「臭小子，反过来照顾师父啦，这桌真香！」',
        warmthReward: 1,
        muralPiece: '围着白围裙欣慰大笑的掌柜老周'
      }
    },
    95: {
      night: 95, act: 10, guestName: '江城筷翁', guestRole: '重庆筷圣宗师', portraitKey: 'rival_master', orderFood: 'imperial_iced_tripe',
      introLine: '大雪将霁，老夫再来讨教一锅！九宫格全开，验你百夜真锋芒！',
      climaxLine: '双龙金筷与乌木长筷连碰七响，满屋食客屏息喝彩！',
      finishLine: '后生可畏，心里更藏着一盏不灭的灯。第100夜老夫自带好茶！',
      mercyChoice: null
    },
    100: {
      night: 100, act: 10, guestName: '百夜团圆众食客', guestRole: '第100夜大团圆夜宴', portraitKey: 'rival_auntie', orderFood: 'lny_reunion_pouch',
      introLine: '除夕雪晴！林晚带着过稿图纸、陈师傅、小雨、老赵全挤满小店！',
      climaxLine: '春节团圆铜锅红油翻滚，大家欢呼着请你起第100夜第一筷！',
      finishLine: '窗外礼花绽放，第100夜全家福壁画彻底点亮！炉火不熄，岁岁逢！',
      mercyChoice: {
        triggerHint: '在第100夜高光时刻，举筷向百夜挚友敬出「团圆第一筷」',
        foodId: 'lny_reunion_pouch',
        choiceLabel: '举筷敬百夜挚友，点亮全家福壁画！',
        warmReaction: '满屋碰杯大笑！十枚暖心拼图汇成完整壁画：「雪夜九宫格，岁岁逢！」',
        warmthReward: 1,
        muralPiece: '百夜全员围坐团圆铜锅的璀璨全家福中心画卷'
      }
    }
  };

  var MURAL_REUNION = {
    title: '第100夜 · 深夜九宫格全家福壁画',
    subtitle: '你在百夜里每一次温柔留筷，都在小店木墙上点亮了一位夜归人的笑脸。',
    tileLabel: '第{n}夜',
    totalPieces: 10,
    unlockedEndingTitle: '真结局达成 · 人间滚烫岁岁逢',
    unlockedEndingQuote: '外面的雪总会化，可九宫格升起的暖雾与这群碰碗大笑的人，会一直留在你的深夜里。'
  };

  var ACHIEVEMENT_TRACKS = [
    { id: 'craft', name: '火候匠心', color: '#F6C453' },
    { id: 'brawl', name: '抢锅交锋', color: '#C8281B' },
    { id: 'collection', name: '烟火图鉴', color: '#D98C36' },
    { id: 'warmth', name: '深夜留筷', color: '#E06D53' },
    { id: 'mastery', name: '掌勺传说', color: '#7D9B76' }
  ];

  var ACHIEVEMENTS = [
    // Track 1: craft (8)
    { id: 'ach_first_crispy', track: 'craft', iconKey: 'tripe_crispy', title: '初识七上八下', condition: '首次在脆爽窗内成功起锅任意食材', targetKey: 'crispyCount', targetVal: 1, rewardCoins: 100 },
    { id: 'ach_combo_5', track: 'craft', iconKey: 'tripe_crispy', title: '连脆不断火', condition: '单局达成 5 次连续脆爽起锅', targetKey: 'maxCombo', targetVal: 5, rewardCoins: 140 },
    { id: 'ach_combo_12', track: 'craft', iconKey: 'beef_crispy', title: '九格节拍师', condition: '单局达成 12 次连续脆爽起锅', targetKey: 'maxCombo', targetVal: 12, rewardCoins: 220 },
    { id: 'ach_gold_50', track: 'craft', iconKey: 'tripe_crispy', title: '黄金手腕', condition: '累计达成 50 次「七上八下·绝脆」起锅', targetKey: 'goldCrispyTotal', targetVal: 50, rewardCoins: 200 },
    { id: 'ach_gold_250', track: 'craft', iconKey: 'chopsticks_gold', title: '火候活秒表', condition: '累计达成 250 次「七上八下·绝脆」起锅', targetKey: 'goldCrispyTotal', targetVal: 250, rewardCoins: 320 },
    { id: 'ach_slippery_master', track: 'craft', iconKey: 'noodle', title: '宽粉克星', condition: '零失手连续夹起 10 次高滑度食材（宽粉/牛丸/鹅肠）', targetKey: 'slipperyStreak', targetVal: 10, rewardCoins: 220 },
    { id: 'ach_fever_chain', track: 'craft', iconKey: 'chili_bomb', title: '红油沸腾狂欢', condition: '单局触发 2 次「沸腾狂欢 x2」', targetKey: 'feverInMatch', targetVal: 2, rewardCoins: 180 },
    { id: 'ach_zero_burn', track: 'craft', iconKey: 'lotus_root', title: '颗粒不浪费', condition: '整局零煮化零烫老并取得 1800 以上馋值', targetKey: 'cleanHighMatch', targetVal: 1, rewardCoins: 260 },

    // Track 2: brawl (8)
    { id: 'ach_first_clash', track: 'brawl', iconKey: 'chopsticks_rival', title: '筷锋初交火', condition: '首次在筷子碰撞 QTE 中胜出抢回食材', targetKey: 'clashWins', targetVal: 1, rewardCoins: 120 },
    { id: 'ach_clash_25', track: 'brawl', iconKey: 'chopsticks_rival', title: '桌边双雄', condition: '累计赢得 25 次筷子碰撞抢食', targetKey: 'clashWins', targetVal: 25, rewardCoins: 240 },
    { id: 'ach_ladle_triple', track: 'brawl', iconKey: 'ladle_brass', title: '一勺端三宝', condition: '单次「漏勺抄底」同时捞起 3 件以上熟透食材', targetKey: 'ladleMaxHaul', targetVal: 3, rewardCoins: 180 },
    { id: 'ach_plum_save', track: 'brawl', iconKey: 'plum_cup', title: '冰汤救急', condition: '用「泼冰酸梅汤」冻住高熟度食材并脆爽起锅 5 次', targetKey: 'plumSaves', targetVal: 5, rewardCoins: 180 },
    { id: 'ach_chili_sneeze', track: 'brawl', iconKey: 'chili_bomb', title: '辣到打喷嚏', condition: '用「干辣椒暴沸」累计呛停对手 15 次', targetKey: 'chiliStuns', targetVal: 15, rewardCoins: 200 },
    { id: 'ach_garlic_karma', track: 'brawl', iconKey: 'garlic_stink', title: '烂蒜现世报', condition: '用「碗里塞烂蒜」成功整蛊或打断对手 10 次', targetKey: 'garlicInterrupts', targetVal: 10, rewardCoins: 220 },
    { id: 'ach_center_king', track: 'brawl', iconKey: 'tripe_raw', title: '中心暴沸霸主', condition: '单局在中心 1.6x 暴沸格连续起脆 8 次不被偷', targetKey: 'centerStreak', targetVal: 8, rewardCoins: 240 },
    { id: 'ach_pvp_first', track: 'brawl', iconKey: 'chopsticks_player', title: '同锅分高下', condition: '完成 1 场 1v1 实时抢锅或同屏双人对局', targetKey: 'pvpMatches', targetVal: 1, rewardCoins: 160 },

    // Track 3: collection (8)
    { id: 'ach_ing_16', track: 'collection', iconKey: 'corn', title: '巷口小食单', condition: '点亮 16 种食材图鉴', targetKey: 'ingredientsUnlocked', targetVal: 16, rewardCoins: 140 },
    { id: 'ach_ing_32', track: 'collection', iconKey: 'shrimp_paste', title: '丰盛老菜单', condition: '点亮 32 种食材图鉴', targetKey: 'ingredientsUnlocked', targetVal: 32, rewardCoins: 240 },
    { id: 'ach_ing_48', track: 'collection', iconKey: 'beef_ball', title: '满汉四十八味', condition: '点亮全部 48 种食材图鉴', targetKey: 'ingredientsUnlocked', targetVal: 48, rewardCoins: 400 },
    { id: 'ach_broth_all', track: 'collection', iconKey: 'pot_copper_9grid', title: '四海同锅', condition: '解锁全部 4 大地域锅底', targetKey: 'brothsUnlocked', targetVal: 4, rewardCoins: 300 },
    { id: 'ach_chopstick_all', track: 'collection', iconKey: 'chopsticks_gold', title: '八筷藏锋', condition: '集齐全部 8 双传奇名筷', targetKey: 'chopsticksUnlocked', targetVal: 8, rewardCoins: 360 },
    { id: 'ach_decor_10', track: 'collection', iconKey: 'diner_happy', title: '灯火温馨铺', condition: '置办 10 件小店暖心装潢', targetKey: 'decorsOwned', targetVal: 10, rewardCoins: 220 },
    { id: 'ach_decor_lny', track: 'collection', iconKey: 'tofu_roll', title: '团圆铜锅亮新岁', condition: '解锁「春节全家福团圆铜锅」装潢', targetKey: 'hasLnyPot', targetVal: 1, rewardCoins: 320 },
    { id: 'ach_sauce_all', track: 'collection', iconKey: 'sauce_oil', title: '四派蘸料通吃', condition: '分别使用油碟、麻酱、沙茶、干碟各赢下至少 1 锅', targetKey: 'saucesWon', targetVal: 4, rewardCoins: 200 },

    // Track 4: warmth (6)
    { id: 'ach_mercy_n10', track: 'warmth', iconKey: 'lotus_root', title: '凌晨两点的脆莲藕', condition: '在第 10 夜完成留筷暖心选择，把脆莲藕留给林晚', targetKey: 'mercyNight10', targetVal: 1, rewardCoins: 180 },
    { id: 'ach_mercy_n30', track: 'warmth', iconKey: 'ciba', title: '风雪里的一格热汤', condition: '在第 30 夜为外卖骑手陈师傅温好暖汤与桂花糍粑', targetKey: 'mercyNight30', targetVal: 1, rewardCoins: 220 },
    { id: 'ach_mercy_5', track: 'warmth', iconKey: 'diner_warm', title: '巷口点灯人', condition: '累计完成 5 次百夜留筷暖心选择', targetKey: 'mercyCount', targetVal: 5, rewardCoins: 260 },
    { id: 'ach_mercy_all', track: 'warmth', iconKey: 'diner_happy', title: '百夜全家福壁画', condition: '完成全部 10 次留筷暖心选择，点亮第 100 夜全家福壁画', targetKey: 'mercyCount', targetVal: 10, rewardCoins: 450 },
    { id: 'ach_corner_hide', track: 'warmth', iconKey: 'tofu', title: '温柔慢炖师', condition: '在边角 0.55x 慢炖格累计脆爽起锅 60 次', targetKey: 'cornerCrispyTotal', targetVal: 60, rewardCoins: 180 },
    { id: 'ach_story_half', track: 'warmth', iconKey: 'diner_warm', title: '半百雪夜相伴', condition: '百夜深夜档推进至第 50 夜', targetKey: 'maxNight', targetVal: 50, rewardCoins: 240 },

    // Track 5: mastery (6)
    { id: 'ach_rivals_6', track: 'mastery', iconKey: 'rival_smug', title: '夜市半壁江山', condition: '在抢毛肚擂台击败前 6 位劲敌', targetKey: 'rivalsDefeated', targetVal: 6, rewardCoins: 220 },
    { id: 'ach_rivals_12', track: 'mastery', iconKey: 'rival_master', title: '山城新筷圣', condition: '击败全部 12 位劲敌，战胜江城筷翁登顶', targetKey: 'rivalsDefeated', targetVal: 12, rewardCoins: 450 },
    { id: 'ach_daily_7', track: 'mastery', iconKey: 'sauce_dry', title: '七夜全服同锅', condition: '累计完成 7 次 UTC+8 每日全服夜宵同锅', targetKey: 'dailyClears', targetVal: 7, rewardCoins: 260 },
    { id: 'ach_score_3600', track: 'mastery', iconKey: 'sauce_shacha', title: '七上八下宗师印', condition: '单局馋值突破 2900 分并获评 S 级以上战报', targetKey: 'bestScore', targetVal: 2900, rewardCoins: 240 },
    { id: 'ach_score_5000', track: 'mastery', iconKey: 'chopsticks_gold', title: '九宫格无双筷圣', condition: '单局馋值突破 4200 分并获评 SS 级筷圣战报', targetKey: 'bestScore', targetVal: 4200, rewardCoins: 380 },
    { id: 'ach_night_100', track: 'mastery', iconKey: 'diner_happy', title: '百夜炉火不熄', condition: '走完第 100 夜大团圆夜宴，成为老周巷口真正的守炉人', targetKey: 'maxNight', targetVal: 100, rewardCoins: 500 }
  ];

  root.HOTPOT_LOCALE = {
    lang: 'cn',
    meta: {
      title: '抢毛肚！深夜九宫格',
      subtitle: 'Midnight Hotpot: Chopstick Clash',
      version: '2.2.0',
      slug: '20270102-midnight-hotpot'
    },
    ui: UI,
    SKILLS: SKILLS,
    SAUCES: SAUCES,
    BROTHS: BROTHS,
    CHOPSTICKS: CHOPSTICKS,
    INGREDIENT_CATEGORIES: INGREDIENT_CATEGORIES,
    INGREDIENTS: INGREDIENTS,
    RIVALS: RIVALS,
    DECORS: DECORS,
    DAILY_MODIFIERS: DAILY_MODIFIERS,
    POSTER_VERDICTS: POSTER_VERDICTS,
    NIGHT_ACTS: NIGHT_ACTS,
    ACT_NIGHT_BANTERS: ACT_NIGHT_BANTERS,
    NIGHT_STORIES: NIGHT_STORIES,
    MURAL_REUNION: MURAL_REUNION,
    ACHIEVEMENT_TRACKS: ACHIEVEMENT_TRACKS,
    ACHIEVEMENTS: ACHIEVEMENTS
  };
})(typeof window !== 'undefined' ? window : this);
