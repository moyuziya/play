/* 逆天改命：开局三抽定百年 (Defy Fate) v5.0 · 中文旗舰级爽文抽卡叙事与因果内容库 (Pure ES5)
 * - 36 个基础实效神卡（叠加 dynasty-data 共 60 张，零凑数，全员有差异化数值/事件/隐藏支线实效）
 * - 6 大基础人生轨道（叠加乐圣/寻龙共 8 轨）
 * - 16 场关键人生十字路口抉择（含真实属性检定 check 与平衡防锁死分支）
 * - 180 条高爽度年度与因果事件（五大时代各 >=20 条通用爽文事件 + 轨道/旗标专属大戏）
 * - 82 条高密度时代与轨道轮转日常池（五大时代各 14 条），彻底粉碎重复复读
 * - 24 个基础传奇结局图鉴（叠加扩展共 44 结局）
 */
(function (global) {
  'use strict';

  var UI = {
    series: '墨羽 · 逆天封神录',
    title: '逆天改命：开局三抽定百年',
    sub: '开局连抽三张天命神卡 · 12组命格羁绊 · 五重天劫 · 凡人逆袭修仙称霸',
    btnDaily: '今日争霸',
    btnFree: '逆天重开',
    btnCodex: '封神谱',
    btnMuteLabel: '静音',
    eraTitlePrologue: '逆天改命 · 开局三抽',
    eraSubPrologue: '连抽天命神卡 · 羁绊共鸣逆袭封神',
    step1Title: '一、从十张天命神卡中锁定 3 张',
    step1Hint: '已锁 {n}/3 · 凑齐命格羁绊战力暴涨 · SSR解锁四大隐藏线',
    btnReroll: '重抽({n})',
    btnAutoPick: '一键锁神卡',
    step2Title: '二、豪掷 20 点先天属性',
    step2Hint: '剩余点数：{n}',
    btnRandStats: '随机拉满',
    btnStartLife: '踏破百年 · 开启逆袭 →',
    heritageHint: '转世神卡已锁定：{name}',
    statNames: {
      charm: '颜值',
      iq: '智力',
      vit: '体质',
      wealth: '家境',
      luck: '气运',
      mood: '心境'
    },
    speedLabels: {
      manual: '手动推演',
      x1: '自动 1x',
      x2: '疾速 2x',
      jump: '直奔机缘'
    },
    btnNextYear: '再闯一年',
    btnToChoice: '直奔逆天机缘 >>',
    choiceBadge: '逆天机缘 · {age}岁',
    choicePrompt: '一念封神！你的抉择将改写此后百年格局',
    btnViewEnding: '开启百年封神榜 →',
    endingSeries: '墨羽 · 百年封神鉴证',
    endingAge: '享年 {age} 岁',
    endingScoreLabel: '封神战力',
    endingBeat: '碾压 {pct}% 平行人生',
    endingCurveTitle: '百年财富登峰与心境走势',
    endingHighlightsTitle: '本世封神名场面',
    endingTalentsTitle: '本世天命神卡',
    btnShare: '晒封神战绩',
    btnCopied: '已生成文案，可全选复制',
    btnRank: '封神榜',
    btnReward: '赞赏作者',
    btnReincarnate: '携神卡转世称霸',
    btnQuickRestart: '不服再战一世',
    inheritTitle: '轮回传承 · 锁选 1 张神卡带入下一世',
    inheritSkip: '空手转世，再启新命',
    codexTitle: '封神族谱 · 传世卡库',
    codexTabEndings: '传奇结局 ({got}/{all})',
    codexTabTalents: '天命神卡 ({got}/{all})',
    codexLocked: '未解锁 · 探索对应人生轨迹即可点亮',
    codexClose: '关闭',
    rankTitle: '逆天改命 · 本周封神战力榜',
    rankMineLoading: '我的名次：查询中...',
    rankMineEmpty: '暂无本周上榜记录，完成一世自动计入',
    rankEmpty: '榜单虚位以待，成为本周第一位封神传奇！',
    rankRetry: '榜单暂不可用，请稍后重试',
    rankClose: '关闭',
    trackNames: {
      none: '潜龙待渊',
      indie: '独游封神线',
      mogul: '资本财阀线',
      artist: '顶流巨星线',
      hearth: '食神烟火线',
      xianxia: '隐藏 · 修仙飞升线',
      cosmos: '隐藏 · 星海称霸线'
    },
    rarityLabels: {
      common: '凡胎',
      rare: '精良',
      epic: '绝世',
      ssr: 'SSR神'
    }
  };

  var ERAS = [
    { id: 'childhood', minAge: 0, maxAge: 12, name: '童年弄堂', sub: '潜龙初醒 · 锋芒藏于青石旧巷', img: './stage-childhood.webp', particle: 'motes' },
    { id: 'youth', minAge: 13, maxAge: 22, name: '青春霓虹', sub: '少年凌云 · 天台誓言破长空', img: './stage-youth.webp', particle: 'petals' },
    { id: 'career', minAge: 23, maxAge: 45, name: '都市风云', sub: '商海纵横 · 逆袭反杀定江山', img: './stage-career.webp', particle: 'rain' },
    { id: 'peak', minAge: 46, maxAge: 69, name: '传奇巅峰', sub: '云海封神 · 当年伏笔尽数兑现', img: './stage-peak.webp', particle: 'gold' },
    { id: 'twilight', minAge: 70, maxAge: 999, name: '岁月归途', sub: '功成身退 · 百年威名震四海', img: './stage-twilight.webp', particle: 'fireflies' }
  ];

  // 36 Base Collectible Talents (0 duplicates, every card mechanically distinct!)
  var TALENTS = [
    // --- SSR 天命 (7) ---
    { id: 'immortal_root', name: '青莲修仙灵根', rarity: 'ssr', desc: '28岁必遇仙缘，解锁隐藏「修仙渡劫线」，寿元突破150岁', fx: { vit: 2, luck: 3 }, flag: 'canXianxia' },
    { id: 'star_blood', name: '星海觉醒者', rarity: 'ssr', desc: '智力+4，31岁必遇深空密函，解锁隐藏「星际跃迁远征线」', fx: { iq: 4, luck: 2 }, flag: 'canCosmos' },
    { id: 'golden_koi', name: '天生红运锦鲤', rarity: 'ssr', desc: '气运+5，遭遇厄运时高概率逆转反赚气运与心境', fx: { luck: 5, mood: 10 }, flag: 'koiLuck' },
    { id: 'time_watch', name: '祖传时空怀表', rarity: 'ssr', desc: '关键危机可自动回溯一次免于早夭，并全属性+1', fx: { charm: 1, iq: 1, vit: 1, wealth: 1, luck: 2 }, flag: 'hasRevive' },
    { id: 'future_mem', name: '未来十年记忆', rarity: 'ssr', desc: '智力+3、家境+2，22岁后所有财富正收益额外提升50%', fx: { iq: 3, wealth: 2 }, flag: 'futureMem' },
    { id: 'indie_soul', name: '传奇制作人之魂', rarity: 'ssr', desc: '智力+3、颜值+1，独游与创作线暴击率极高，易冲传世大作', fx: { iq: 3, charm: 1, mood: 8 }, flag: 'indieSoul' },
    { id: 'siheyuan', name: '祖传京城四合院', rarity: 'ssr', desc: '家境+6，出生即财务自由底气，不惧早年试错', fx: { wealth: 6, mood: 6 }, flag: 'richFamily' },

    // --- EPIC 绝世 (9) ---
    { id: 'code_saint', name: '代码圣体', rarity: 'epic', desc: '智力+3、体质+1，通宵写代码不掉头发，极易触发科技与星海爆发', fx: { iq: 3, vit: 1 }, flag: 'codeSaint' },
    { id: 'silver_tongue', name: '天选社交天花板', rarity: 'epic', desc: '颜值+3、气运+1，贵人运爆棚，谈融资与恋爱事半功倍', fx: { charm: 3, luck: 1 }, flag: 'socialKing' },
    { id: 'iron_body', name: '百毒不侵铁骨', rarity: 'epic', desc: '体质+4，几乎免疫重大疾病，渡劫与百岁高寿根基极稳', fx: { vit: 4 }, flag: 'ironBody' },
    { id: 'chef_blood', name: '中华食神味蕾', rarity: 'epic', desc: '心境+10、颜值+1，食神烟火线解锁三星殿堂与深夜传奇', fx: { charm: 1, vit: 1, luck: 1, mood: 10 }, flag: 'chefBlood' },
    { id: 'film_eye', name: '黄金镜头之眼', rarity: 'epic', desc: '颜值+2、智力+2，顶流巨星线更易斩获国际电影大奖', fx: { charm: 2, iq: 2 }, flag: 'filmEye' },
    { id: 'cat_whisper', name: '万猫朝拜体质', rarity: 'epic', desc: '心境+14、气运+2，人生低谷总有毛孩子治愈拉回正轨', fx: { luck: 2, mood: 14 }, flag: 'catLord' },
    { id: 'phoenix_grit', name: '绝境反杀心脏', rarity: 'epic', desc: '每次跌入低谷心境不崩反涨，35岁后爆发力惊人', fx: { vit: 2, iq: 1, luck: 1 }, flag: 'phoenix' },
    { id: 'old_master', name: '隐世名师收徒', rarity: 'epic', desc: '14岁必遇隐世高人点拨，全维度成长提速', fx: { iq: 2, luck: 2 }, flag: 'hasMentor' },
    { id: 'childhood_bond', name: '青梅竹马契约', rarity: 'epic', desc: '童年绑定灵魂挚友，成年后可携手创业或白头偕老', fx: { charm: 2, mood: 10 }, flag: 'childhoodLove' },

    // --- RARE 精良 (10) ---
    { id: 'early_bird', name: '自律早睡星人', rarity: 'rare', desc: '体质+2、心境+6，中年不油腻不脱发', fx: { vit: 2, mood: 6 }, flag: 'earlyBird' },
    { id: 'polyglot', name: '八国语言天赋', rarity: 'rare', desc: '智力+2、颜值+1，海外留学与跨国机遇触发率提升', fx: { iq: 2, charm: 1 }, flag: 'polyglot' },
    { id: 'lucky_pen', name: '考神附体钢笔', rarity: 'rare', desc: '高考与关键竞标气运加成，稳过独木桥', fx: { iq: 1, luck: 2 }, flag: 'examGod' },
    { id: 'guitar_heart', name: '午夜民谣吉他手', rarity: 'rare', desc: '颜值+2、心境+6，青春期人气飙升，解锁音乐支线', fx: { charm: 2, mood: 6 }, flag: 'guitarist' },
    { id: 'minimalist', name: '低物欲极简主义', rarity: 'rare', desc: '家境+1、心境+8，攒钱极快，不容易陷入消费陷阱', fx: { wealth: 1, mood: 8 }, flag: 'minimalist' },
    { id: 'marathon', name: '山野长跑健将', rarity: 'rare', desc: '体质+3，精力充沛，熬得住所有长跑赛道', fx: { vit: 3 }, flag: 'runner' },
    { id: 'bookworm', name: '旧书店常客', rarity: 'rare', desc: '智力+2、心境+4，偶尔从古籍残页里翻出秘境寻龙线索', fx: { iq: 2, mood: 4 }, flag: 'bookworm' },
    { id: 'street_smart', name: '人间清醒嗅觉', rarity: 'rare', desc: '气运+2、智力+1，精准避开99%骗局与画饼老板', fx: { luck: 2, iq: 1 }, flag: 'streetSmart' },
    { id: 'coffee_alch', name: '手冲咖啡炼金术', rarity: 'rare', desc: '心境+6、颜值+1，创业熬夜效率提升，人脉圈加分', fx: { charm: 1, mood: 6 }, flag: 'coffeePro' },
    { id: 'slacker_zen', name: '带薪摸鱼宗师', rarity: 'rare', desc: '心境+12，高压职场从不内耗，可能解锁隐藏摸鱼结局', fx: { mood: 12, luck: 1 }, flag: 'slackerZen' },

    // --- COMMON 凡胎 (10, zero duplicates!) ---
    { id: 'warm_smile', name: '治愈系笑眼', rarity: 'common', desc: '颜值+2，初次见面好感度天生高一截', fx: { charm: 2 } },
    { id: 'math_spark', name: '心算小能手', rarity: 'common', desc: '智力+2、家境+1，天生数字直觉，算账比算盘还快', fx: { iq: 2, wealth: 1 } },
    { id: 'big_appetite', name: '干饭第一名', rarity: 'common', desc: '体质+2、心境+4，一顿火锅能解决八成烦恼', fx: { vit: 2, mood: 4 } },
    { id: 'piggy_bank', name: '压岁钱守护者', rarity: 'common', desc: '家境+2，从小就懂得复利与攒第一桶金', fx: { wealth: 2 } },
    { id: 'four_leaf', name: '草坪四叶草', rarity: 'common', desc: '气运+2，出门赶公交总能踩点上车', fx: { luck: 2 } },
    { id: 'night_owl', name: '深夜灵感猫头鹰', rarity: 'common', desc: '智力+2、体质-1、气运+1，凌晨两点的想法格外值钱', fx: { iq: 2, vit: -1, luck: 1 } },
    { id: 'sunny_kid', name: '乐观大心脏', rarity: 'common', desc: '心境+10，天塌下来先睡一觉再说', fx: { mood: 10 } },
    { id: 'neat_hand', name: '一手好字', rarity: 'common', desc: '颜值+1、智力+1，卷面与简历永远赏心悦目', fx: { charm: 1, iq: 1 } },
    { id: 'green_thumb', name: '阳台植物学家', rarity: 'common', desc: '体质+1、心境+6，养啥花开啥花', fx: { vit: 1, mood: 6 } },
    { id: 'bargain_pro', name: '谈判砍价王者', rarity: 'common', desc: '家境+1、智力+1、心境+4，三言两语砍穿底价绝不吃亏', fx: { wealth: 1, iq: 1, mood: 4 } }
  ];

  // 16 Pivotal Interactive Crossroads Decisions (BAL-01, BAL-02 & BAL-06 fixed!)
  var CHOICES = [
    {
      id: 'c_age6',
      age: 6,
      title: '六岁那年夏天的橱窗',
      prompt: '放学路过老街拐角，你手里攥着攒了半年的二十块积蓄，橱窗里摆着三样让你挪不开眼的东西：',
      options: [
        {
          label: '买下那台二手复古游戏卡带',
          hint: '智力+2 · 埋下创造游戏的火种',
          fx: { iq: 2, mood: 6 },
          setFlag: 'playedRetro',
          log: '你把卡带抱在怀里跑回家，那天傍晚的像素光影，悄悄种下了造梦称王的野心。',
          kind: 'good'
        },
        {
          label: '买一盒水彩颜料和素描本',
          hint: '颜值+2 · 审美觉醒',
          fx: { charm: 2, mood: 6 },
          setFlag: 'lovedArt',
          log: '你在旧院石桌上画了一整个夏天的晚霞，连路过的美院老教授都驻足惊叹你天生异禀。',
          kind: 'good'
        },
        {
          label: '去旧书摊淘一本泛黄线装古籍',
          hint: '气运+2 · 专引28岁修仙奇遇',
          fx: { luck: 2, iq: 1 },
          setFlag: 'oldScroll',
          log: '泛黄书页间夹着一枚温润青玉书签，握在掌心竟有一缕清凉灵气流过指尖。',
          kind: 'secret'
        }
      ]
    },
    {
      id: 'c_age12',
      age: 12,
      title: '十二岁 · 少年的第一次分岔口',
      prompt: '小学毕业的那个暑假，班主任和爸妈给了你三个截然不同的暑假去处：',
      options: [
        {
          label: '偷偷钻进电脑房自学写小游戏',
          hint: '智力+3 · 体质-1 · 科技线加速',
          fx: { iq: 3, vit: -1, mood: 4 },
          setFlag: 'teenCoder',
          log: '你用简陋代码做出了全校传疯的文字冒险小游戏，第一次尝到“用作品征服世界”的爽感。',
          kind: 'good'
        },
        {
          label: '跟着外婆在老灶台学做私房菜',
          hint: '体质+2 · 心境+8 · 烟火线加速',
          fx: { vit: 2, mood: 8, charm: 1 },
          setFlag: 'grandmaRecipe',
          log: '外婆把写了三十年的泛黄手抄菜谱交给你：“记住，火候到了，天下食客自然登门。”',
          kind: 'good'
        },
        {
          label: '背着行囊参加少年野外生存营',
          hint: '体质+3 · 气运+1',
          fx: { vit: 3, luck: 1 },
          setFlag: 'wildSpirit',
          log: '你在暴雨夜的群山里学会了看星辨向，山风把你身上最后一丝胆怯吹得干干净净。',
          kind: 'good'
        }
      ]
    },
    {
      id: 'c_age16',
      age: 16,
      title: '十六岁 · 天台晚风与心动瞬间',
      prompt: '高二运动会傍晚，夕阳把教学楼天台染成橘红色，你悄悄欣赏了很久的那个人递来一瓶冰镇汽水：',
      options: [
        {
          label: '鼓起勇气约定考去同一座城市',
          hint: '心境+10 · 颜值+1 · 缔结青春誓约',
          fx: { charm: 1, mood: 10, luck: 1 },
          setFlag: 'youthPromise',
          log: '汽水冒着细密白泡，你们在晚霞下碰了碰瓶身，约定三年后在海风吹拂的大学城重逢。',
          kind: 'epic'
        },
        {
          label: '把心动藏进耳机，全力冲刺竞赛保送',
          hint: '智力+3 · 气运+1 · 锋芒震校',
          fx: { iq: 3, luck: 1, mood: -2 },
          setFlag: 'olympiadStar',
          log: '你在无数个刷题的深夜把遗憾锻造成锋芒，最终以省一等奖强势碾压拿走名校入场券。',
          kind: 'good'
        },
        {
          label: '拉上死党在操场弹唱一首原创曲',
          hint: '颜值+3 · 心境+8 · 艺文人气暴涨',
          fx: { charm: 3, mood: 8 },
          setFlag: 'campusIdol',
          log: '几百盏手机闪光灯在暮色操场一起亮起，那段现场合唱一夜之间在全网斩获百万赞。',
          kind: 'epic'
        }
      ]
    },
    {
      id: 'c_age18',
      age: 18,
      title: '十八岁 · 高考志愿表上的命运一笔',
      prompt: '盛夏蝉鸣震耳，志愿填报系统还剩最后十分钟，你要把自己的青春押在哪个方向？',
      options: [
        {
          label: '报考顶尖计算机与交互设计学院',
          hint: '开启【独游封神线】· 智力+3',
          fx: { iq: 3, mood: 4 },
          setTrack: 'indie',
          setFlag: 'csMajor',
          log: '你毫不犹豫写下计算机与游戏设计，录取通知书寄到那天，你觉得未来在指尖发烫。',
          kind: 'epic'
        },
        {
          label: '冲刺金融商学院，直奔资本浪潮',
          hint: '开启【资本财阀线】· 家境+2 智力+2',
          fx: { wealth: 2, iq: 2 },
          setTrack: 'mogul',
          setFlag: 'bizMajor',
          log: '你一头扎进资本与商业世界，发誓要在三十岁前把命运的定价权握在自己手里。',
          kind: 'good'
        },
        {
          label: '追随热爱，奔赴电影与视觉艺术学院',
          hint: '开启【顶流巨星线】· 颜值+3 心境+6',
          fx: { charm: 3, mood: 6 },
          setTrack: 'artist',
          setFlag: 'artMajor',
          log: '所有人都劝你选稳妥专业，可你背起相机踏进了造梦封神的殿堂。',
          kind: 'epic'
        }
      ]
    },
    {
      id: 'c_age22',
      age: 22,
      title: '二十二岁 · 毕业夜的黄金路口',
      prompt: '学士帽抛向夜空的那一刻，你手机同时弹出三条足以改变一生轨迹的消息：',
      options: [
        {
          label: '拒掉大厂高薪，和两个疯子租车库做独立游戏',
          hint: '高风险高回报 · 独游封神线核心起点',
          fx: { iq: 2, wealth: -1, mood: 8, luck: 2 },
          setTrack: 'indie',
          setFlag: 'garageStartup',
          log: '三台电脑、一箱泡面、满墙白板，你们在梅雨季的地下车库点亮了工作室第一盏灯。',
          kind: 'epic'
        },
        {
          label: '入职头部投行/大厂核心组，拿年薪四十万起步',
          hint: '家境+3 · 体质-2 · 稳健资本起飞',
          fx: { wealth: 3, vit: -2, iq: 1 },
          setFlag: 'bigCorp',
          log: '凌晨两点写字楼的玻璃幕墙映出你凌厉的目光，你的银行卡余额开始指数级起跳。',
          kind: 'good'
        },
        {
          label: '带着三万积蓄，去沿海古街开一间深夜食神馆',
          hint: '切换【食神烟火线】· 心境+14 体质+2',
          fx: { mood: 14, vit: 2, charm: 1 },
          setTrack: 'hearth',
          setFlag: 'bistroOwner',
          log: '你在海风穿堂的小巷挂起木质招牌，第一晚只卖了四碗面，却睡了三年来最沉的一觉。',
          kind: 'epic'
        }
      ]
    },
    {
      id: 'c_age26',
      age: 26,
      title: '二十六岁 · 深夜未眠的破局决断',
      prompt: '行业突然迎来剧烈洗牌，你手里攥着一笔来之不易的积蓄与一次稀缺风口：',
      options: [
        {
          label: '全仓冲锋 AI 与新一代交互浪潮！',
          hint: '【智力≥14 检定】成则估值飙破十亿，败则亏本重来',
          fx: { iq: 1, luck: 1 },
          setFlag: 'betWave',
          log: '当大多数人还在观望嘲笑时，你连夜把全部身家押进了风口最中央。',
          kind: 'epic',
          check: {
            stat: 'iq',
            min: 14,
            passFx: { wealth: 5, iq: 3, mood: 12 },
            passText: '【智力检定·大胜】你的核心架构横扫行业发布会，估值一夜飙破十亿，质疑者集体失声！',
            failFx: { wealth: -3, mood: -8, vit: -1 },
            failText: '【智力检定·翻车】风口骤冷烧光弹药，你咬牙清算亏损退场，只带走一身带血的实战经验。'
          }
        },
        {
          label: '给那个一直等你的人买一枚戒指，先成家再立业',
          hint: '心境+14 · 颜值+1 · 解锁一生挚爱线',
          fx: { mood: 14, charm: 1, wealth: -1 },
          setFlag: 'marriedTrueLove',
          log: '没有铺张的仪式，只有江边晚风和湿润的眼眶。从这天起，人间烟火有了具体的名字。',
          kind: 'epic'
        },
        {
          label: '远赴海外进修，结交全球顶尖怪才',
          hint: '智力+3 · 气运+2 · 拓宽全球视野',
          fx: { iq: 3, luck: 2, wealth: -1 },
          setFlag: 'globalNet',
          log: '你在异国凌晨的实验室与酒馆里结识了一群未来改写世界的怪才，格局彻底打开。',
          kind: 'good'
        }
      ]
    },
    // --- SECRET XIANXIA AWAKENING AT AGE 28 (owns oldScroll cleanly!) ---
    {
      id: 'c_secret_xianxia',
      age: 28,
      bypassIfFlag: 'canXianxia',
      reqTrackNotList: ['symphony', 'archaeo'],
      reqAnyFlag: ['canXianxia', 'oldScroll'],
      minLuck: 7,
      title: '【隐藏奇遇】深山古洞中的一抹剑光',
      prompt: '一次暴雨徒步避雨时，你误入绝壁后的千年青玉石坛，半空中竟悬着一柄低鸣不止的古剑与残缺玉简！',
      options: [
        {
          label: '滴血认主，踏入【隐世修仙渡劫线】！',
          hint: '解锁隐藏修仙线 · 寿元大增 · 气运+4 体质+5',
          fx: { vit: 5, luck: 4, iq: 2, mood: 12 },
          setTrack: 'xianxia',
          setFlag: 'inXianxia',
          log: '青莲剑鸣震散漫天雷云！灵气如潮水灌入百骸，你正式褪去凡胎，踏上炼气筑基之路！',
          kind: 'secret'
        },
        {
          label: '仅拓印养生心法，留在红尘享受盛世人间',
          hint: '体质+4 · 心境+10 · 长命百岁',
          fx: { vit: 4, mood: 10, luck: 2 },
          setFlag: 'daoBody',
          log: '你向古剑深深一揖，只取了一篇吐纳长寿诀带回人间，此后百病不侵、容颜常驻。',
          kind: 'good'
        },
        {
          label: '把奇石拍成绝美纪录片，引爆全网热搜',
          hint: '颜值+2 · 家境+3 · 流量起飞',
          fx: { charm: 2, wealth: 3, mood: 6 },
          setFlag: 'viralDoc',
          log: '你克制住了玄幻冲动，拍出的《云深不知处》播放破亿，成了当年最出圈的视觉封神佳作。',
          kind: 'epic'
        }
      ]
    },
    // --- SECRET COSMOS AWAKENING AT AGE 31 (BAL-02 FIXED: strict gate + no indie overwrite!) ---
    {
      id: 'c_secret_cosmos',
      age: 31,
      bypassIfFlag: 'canCosmos',
      reqTrackNotList: ['xianxia', 'symphony', 'archaeo'],
      reqAnyFlag: ['canCosmos', 'starGazer', 'codeSaint'],
      minIq: 22,
      title: '【隐藏奇遇】来自深空实验室的绝密邀请函',
      prompt: '你随手发表的一篇底层架构论文惊动了全球深空推进计划，总设计师亲自递来一张印着火星轨道的黑色通行证：',
      options: [
        {
          label: '加入星舰核心组，开启【星际跃迁远征线】！',
          hint: '解锁隐藏星海线 · 智力+4 气运+4',
          fx: { iq: 4, luck: 4, mood: 12, wealth: 2 },
          setTrack: 'cosmos',
          setFlag: 'inCosmos',
          log: '发射架上的巨型银白星舰刺破云霄，你在控制室签下名字，这一世，你要把人类带向星海！',
          kind: 'secret'
        },
        {
          label: '把底层算法开源，顺势打造民用 AI 独角兽',
          hint: '家境+5 · 智力+2 · 保持当前人生主轨',
          fx: { wealth: 5, iq: 2, mood: 6 },
          setFlag: 'aiUnicorn',
          log: '你的开源模型一夜之间登顶全球榜首，硅谷与国内巨头连夜排着队飞来谈合作。',
          kind: 'epic'
        },
        {
          label: '婉拒绝密岗位，去海边写一本给孩子看的科幻童话',
          hint: '心境+15 · 颜值+2 · 治愈传世',
          fx: { mood: 15, charm: 2, luck: 2 },
          setFlag: 'sciFiAuthor',
          log: '书出版后成了全球千万孩子的枕边星图，许多年后第一位火星舰长说他是读着你的书长大的。',
          kind: 'epic'
        }
      ]
    },
    {
      id: 'c_age34',
      age: 34,
      reqTrackNotList: ['xianxia', 'cosmos', 'symphony', 'archaeo'],
      title: '三十四岁 · 中年暗礁与破局反杀',
      prompt: '三十四岁这年，一场突如其来的风暴横在眼前，对手恶意挖角、市场骤冷，所有人都屏息看你的选择：',
      options: [
        {
          label: '破釜沉舟，闭关半年打磨出一款史诗级王牌作品',
          hint: '智力+3 · 体质-1 · 铸就代表作',
          fx: { iq: 3, vit: -1, wealth: 3, mood: 6 },
          setFlag: 'masterpieceDone',
          log: '一百八十天拒绝所有无效社交，成品上线那晚服务器被挤爆三次，全行业彻底记住你的名字！',
          kind: 'epic'
        },
        {
          label: '精准逆向抄底核心资产，完成阶层跨越！',
          hint: '【家境≥14 检定】成则资产暴涨十二倍，败则割肉重创',
          fx: { luck: 1 },
          setFlag: 'bottomFisher',
          log: '在别人最恐慌抛售的那个清晨，你顶着滔天质疑冷静按下全仓买入键。',
          kind: 'epic',
          check: {
            stat: 'wealth',
            min: 14,
            passFx: { wealth: 7, luck: 3, mood: 14 },
            passText: '【家境检定·大胜】弹药充足硬扛三轮暴跌，市场反转那夜你的持仓直接暴涨十二倍！',
            failFx: { wealth: -4, mood: -10 },
            failText: '【家境检定·爆仓】现金流差了最后一口气被迫割肉离场，惨痛教训刻骨铭心。'
          }
        },
        {
          label: '主动慢下来，陪家人走一趟横跨欧亚的房车长旅',
          hint: '体质+3 · 心境+16 · 零遗憾治愈',
          fx: { vit: 3, mood: 16, charm: 1 },
          setFlag: 'worldRoadtrip',
          log: '在贝加尔湖的蓝冰和阿尔卑斯星河下，你忽然明白：有些风景，三十岁不看就再也不同了。',
          kind: 'good'
        }
      ]
    },
    {
      id: 'c_age42',
      age: 42,
      reqTrackNotList: ['xianxia', 'cosmos', 'symphony', 'archaeo'],
      title: '四十二岁 · 巅峰诱惑与初心之问',
      prompt: '行业巨头开出一份天价收购协议，签下它你立刻套现九位数退休，但你的招牌将从此改姓：',
      options: [
        {
          label: '拒绝收购！坚持独立，硬刚巨头封神！',
          hint: '【颜值≥15 检定】成则团队死忠独立封王，败则孤军苦战',
          fx: { luck: 2, iq: 2 },
          setFlag: 'stayedIndependent',
          log: '你把九位数支票推回桌对面，笑着说：“有些热爱，不标价。”',
          kind: 'epic',
          check: {
            stat: 'charm',
            min: 15,
            passFx: { wealth: 4, charm: 3, luck: 3, mood: 14 },
            passText: '【颜值检定·封神】你的硬核演讲燃爆全网，核心团队全员死忠追随，独立旗帜越打越响！',
            failFx: { wealth: -3, mood: -8 },
            failText: '【颜值检定·孤战】巨头反手封杀渠道，几名高管连夜出走，你在孤军奋战中咬牙守住底线。'
          }
        },
        {
          label: '干脆套现落袋为安！买下一座海岛与半条商业街',
          hint: '家境+6 · 心境+12 · 隐形首富自由',
          fx: { wealth: 6, mood: 12, vit: 2 },
          setFlag: 'cashedOut',
          log: '签完字的第二天你关掉所有工作群，在私人露台吹着海风喝冰美式，从此只为自己而活。',
          kind: 'epic'
        },
        {
          label: '砍掉冗杂副线不争首富，只守本行手艺与自在江湖',
          hint: '心境+14 · 体质+2 · 忠于本轨与个性结局',
          fx: { mood: 14, vit: 2, charm: 2 },
          setFlag: 'freeSpirit',
          log: '既不当资本傀儡也不追虚名头衔，你把最纯粹的热爱留给自己，活得比任何巨头都痛快！',
          kind: 'good'
        }
      ]
    },
    {
      id: 'c_age52',
      age: 52,
      reqTrackNotList: ['xianxia', 'cosmos', 'symphony', 'archaeo'],
      title: '五十二岁 · 时代浪潮里的传承抉择',
      prompt: '步入知天命之年，你的名字已经写进许多人的青春里。接下来二十年，你最想把时间留给什么？',
      options: [
        {
          label: '向终极巅峰再冲一次，造出载入史册的收官之作！',
          hint: '【智力≥22 检定】成则封神传世，败则心力透支',
          fx: { iq: 2, luck: 2 },
          setFlag: 'finalMagnumOpus',
          log: '鬓角已生微霜，眼神却比二十岁更炽热。你关起门，写下人生最荡气回肠的终章。',
          kind: 'epic',
          check: {
            stat: 'iq',
            min: 22,
            passFx: { iq: 4, luck: 4, wealth: 5, mood: 16 },
            passText: '【智力检定·封神】构思如天雷破晓，你的收官巨作直接封神，令整整一个时代抬头仰望！',
            failFx: { vit: -3, mood: -8 },
            failText: '【智力检定·透支】过度透支心血令作品留下瑕疵，虽然口碑尚可，你却大病一场元气受损。'
          }
        },
        {
          label: '回归生活美学，在山海之间亲手造一座理想庄园',
          hint: '体质+4 · 心境+16 · 延年益寿',
          fx: { vit: 4, mood: 16, charm: 2 },
          setFlag: 'dreamEstate',
          log: '院里种满桂花与银杏，老友不请自来，三五壶老茶就能聊到满天星斗倾泻而下。',
          kind: 'good'
        },
        {
          label: '设立青年创作者基金与八十八座乡村美育图书馆',
          hint: '气运+5 · 心境+14 · 桃李满天下',
          fx: { luck: 5, mood: 14, vit: 2 },
          setFlag: 'philanthropist',
          log: '八十八座山间图书馆亮起暖黄灯光，上百位无名天才因你的托举改变命运。',
          kind: 'epic'
        }
      ]
    },
    {
      id: 'c_age66',
      age: 66,
      reqTrackNotList: ['xianxia', 'cosmos', 'symphony', 'archaeo'],
      title: '六十六岁 · 晚霞满天时的最后心愿',
      prompt: '退休后的某个秋夜，你在灯下翻开自己半生写下的旧日记，决定把晚年最亮的一束光投向：',
      options: [
        {
          label: '写一本坦诚滚烫的自传《我与这滚烫人间》',
          hint: '智力+2 · 心境+12 · 传世口碑',
          fx: { iq: 2, mood: 12, wealth: 2 },
          setFlag: 'wroteMemoir',
          log: '书在全网卖爆三百万册，无数迷茫的年轻人在书评区留言：“谢谢你让我敢再搏一次热爱。”',
          kind: 'epic'
        },
        {
          label: '和老伴/挚友去南极看极光，把人生清单全部打勾',
          hint: '体质+3 · 心境+16 · 圆满无憾',
          fx: { vit: 3, mood: 16, luck: 2 },
          setFlag: 'auroraDone',
          log: '翡翠色的极光在冰川上空舞成星河，你轻轻牵起身边人的手：“这一趟人间，值了。”',
          kind: 'epic'
        },
        {
          label: '化身街头神秘象棋与美食老顽童，笑傲江湖',
          hint: '心境+18 · 体质+2 · 潇洒自在',
          fx: { mood: 18, vit: 2, charm: 2 },
          setFlag: 'streetSage',
          log: '公园棋盘连杀三十七盘未逢敌手，连路过拍短视频的博主都封你为“扫地僧老爷子”。',
          kind: 'good'
        }
      ]
    },
    // --- SECRET XIANXIA MID-JOURNEY CROSSROADS AT AGE 48 ---
    {
      id: 'c_xianxia_48',
      age: 48,
      reqTrack: 'xianxia',
      title: '【修仙抉择】四十八岁 · 昆仑秘境灵脉现世',
      prompt: '你修至金丹圆满，深谷中忽现一条千年灵脉，四周已有数道隐世妖气蠢蠢欲动：',
      options: [
        {
          label: '引灵脉入体强冲元婴大境，奠基渡劫根骨！',
          hint: '【体质≥18 检定】成则元婴金身大成，败则经脉反噬',
          fx: { luck: 2, mood: 6 },
          setFlag: 'goldenCorePeak',
          log: '你盘坐灵脉阵眼引九天青气倒灌入体，方圆百里风云变色！',
          kind: 'secret',
          check: {
            stat: 'vit',
            min: 18,
            passFx: { vit: 6, luck: 4, mood: 14 },
            passText: '【体质检定·破境】霸体硬撼千年灵脉倒灌，元婴金身一气呵成，方圆百里妖兽尽皆俯首！',
            failFx: { vit: -4, mood: -10 },
            failText: '【体质检定·反噬】灵脉狂暴冲伤经脉，你吐血闭关三年方才稳住根基，险些道心崩毁。'
          }
        },
        {
          label: '分出一半灵脉滋养山下旱田，造福十万凡民',
          hint: '气运+5 · 心境+16 · 功德护体',
          fx: { luck: 5, mood: 16, vit: 2 },
          setFlag: 'meritAura',
          log: '干涸三年的山河一夜甘霖普降，山下百姓立长生碑遥祭云巅白衣剑客。',
          kind: 'secret'
        },
        {
          label: '与隐世炼丹老怪易物，换来一炉驻颜长生丹',
          hint: '颜值+4 · 体质+4 · 家境+3',
          fx: { charm: 4, vit: 4, wealth: 3, mood: 8 },
          setFlag: 'elixirMaster',
          log: '丹成九转香飘百里，此后纵使百年流转，你依旧剑眉星目如二十少年。',
          kind: 'epic'
        }
      ]
    },
    // --- SECRET COSMOS MID-JOURNEY CROSSROADS AT AGE 42 ---
    {
      id: 'c_cosmos_42',
      age: 42,
      reqTrack: 'cosmos',
      title: '【星海抉择】四十二岁 · 火星轨道太阳风暴警报',
      prompt: '人类首座近火轨道舱突发超强太阳耀斑，信号中断前只来得及执行一套应急方案：',
      options: [
        {
          label: '手动接管磁屏蔽阵列，保住全部深空实验数据',
          hint: '智力+4 · 气运+3 · 曲率核心提前成型',
          fx: { iq: 4, luck: 3, mood: 10 },
          setFlag: 'warpCoreReady',
          log: '你在辐射警报声中盲打三百行修正指令，硬生生从太阳风暴口中抢回了曲率方程式！',
          kind: 'secret'
        },
        {
          label: '优先启动生态庇护舱，确保全部十二名宇航员零伤亡',
          hint: '心境+16 · 颜值+2 · 气运+4',
          fx: { mood: 16, charm: 2, luck: 4, vit: 2 },
          setFlag: 'crewHero',
          log: '当全体成员平安返回地表时，总控大厅哭成一片，你被全人类称作“最稳的船长”。',
          kind: 'secret'
        },
        {
          label: '顺势截获耀斑高能粒子，顺手突破聚变储能瓶颈',
          hint: '家境+5 · 智力+3 · 清洁能源起飞',
          fx: { wealth: 5, iq: 3, mood: 8 },
          setFlag: 'fusionBreak',
          log: '险境竟成灵感！你在风暴记录曲线中发现了零损耗约束波，震动全球能源界。',
          kind: 'epic'
        }
      ]
    },
    // --- XIANXIA BRANCH CLIMAX AT AGE 99 ---
    {
      id: 'c_xianxia_tribulation',
      age: 99,
      reqTrack: 'xianxia',
      title: '【修仙终局】九十九岁 · 九重紫霄天劫降临！',
      prompt: '你在昆仑绝巅枯坐一甲子，已臻元婴大圆满！今日天穹裂开九道紫雷，飞升成仙只在一念之间：',
      options: [
        {
          label: '祭出青莲本命剑，硬撼九重天雷羽化飞升！',
          hint: '【体质≥24 检定】破劫飞升SSR【万古剑尊】',
          fx: { vit: 2, luck: 3 },
          setFlag: 'ascendedImmortal',
          log: '你长啸一声御剑冲向九霄雷云，与天地大道正面争锋！',
          kind: 'secret',
          check: {
            stat: 'vit',
            min: 24,
            passFx: { vit: 6, luck: 6, mood: 20 },
            passText: '【体质检定·飞升】一剑斩断九重紫霄天雷！金莲漫天铺路，你在万众膜拜中踏破虚空飞升成仙！',
            failFx: { vit: -5, luck: -2, mood: -6 },
            failText: '【体质检定·雷劫重创】第九道天雷震裂本命剑，你拼尽底牌方才保住元神勉强渡劫残存！'
          }
        },
        {
          label: '散去半身修为护佑人间风调雨顺，做陆地散仙',
          hint: '心境+20 · 气运+6 · 解锁【人间剑仙】',
          fx: { mood: 20, luck: 6, vit: 3 },
          setFlag: 'earthImmortal',
          log: '你笑拒天门召引，化作白衣老者漫游山海，每逢灾厄便有一道青莲剑光暗中护城。',
          kind: 'secret'
        },
        {
          label: '留下剑道秘典开宗立派，收三千弟子传道千秋',
          hint: '智力+5 · 家境+5 · 解锁【开山宗师】',
          fx: { iq: 5, wealth: 5, mood: 14 },
          setFlag: 'sectFounder',
          log: '云海仙门拔地而起，千年之后人间仍传颂你一剑开天门、授艺三千的传说。',
          kind: 'secret'
        }
      ]
    },
    // --- COSMOS BRANCH CLIMAX AT AGE 56 ---
    {
      id: 'c_cosmos_launch',
      age: 56,
      reqTrack: 'cosmos',
      title: '【星海终局】五十六岁 · “启明星号”曲率首航倒计时！',
      prompt: '人类首艘超光速深空方舟建造完成，全地球八十亿人正盯着直播屏幕，而你握着最终指令权：',
      options: [
        {
          label: '亲自登舰担任首任舰长，跃迁半人马座！',
          hint: '【智力≥24 检定】冲刺SSR【星海领航员】',
          fx: { iq: 2, luck: 3 },
          setFlag: 'starshipCaptain',
          log: '“曲率引擎全功率启动！”星辰在舷窗外瞬间拉成绚烂光丝！',
          kind: 'secret',
          check: {
            stat: 'iq',
            min: 24,
            passFx: { iq: 6, luck: 6, mood: 20 },
            passText: '【智力检定·跃迁成功】零点零零一秒精度修正曲率场，启明星号撕裂深空直抵半人马座！',
            failFx: { vit: -3, mood: -6 },
            failText: '【智力检定·险中求胜】引力井剧烈震荡烧毁副引擎，你凭本能强行迫降外轨，险之又险改写航史！'
          }
        },
        {
          label: '留在火星第一城主持生态穹顶，建成人间第二家园',
          hint: '家境+6 · 体质+4 · 解锁【火星城邦之父】',
          fx: { wealth: 6, vit: 4, mood: 15 },
          setFlag: 'marsFounder',
          log: '赤红荒漠上绽放出第一片蔚蓝森林与麦田，火星城邦中央广场为你立起了青铜星仪。',
          kind: 'secret'
        },
        {
          label: '把清洁无限能源技术无偿公开给全地球',
          hint: '气运+6 · 心境+20 · 世界和平最高勋章',
          fx: { luck: 6, mood: 20, charm: 3 },
          setFlag: 'earthSavior',
          log: '全球能源危机一夜终结，天空重归湛蓝，你被全人类共同推举为世界和平最高勋章获得者。',
          kind: 'secret'
        }
      ]
    }
  ];

  // 180 Vivid Shuangwen Events (20+ generic per era + rich flag/track callbacks, 100% EN mirrored!)
  var EVENTS = [
    // ==================== CHILDHOOD (0-12): 20 GENERIC + 5 FLAG ====================
    { min: 1, max: 3, text: '周岁抓周那天，你爬过金元宝和毛笔，一把攥紧发光的机械怀表，全场长辈惊呼天生贵格。', fx: { luck: 1, iq: 1 }, kind: 'good' },
    { min: 1, max: 4, text: '老院里那只谁也不让碰的霸王橘猫，偏偏对你俯首帖耳，街坊笑称你天生带王霸之气。', fx: { vit: 1, mood: 4 }, kind: 'normal' },
    { min: 2, max: 5, reqFlag: 'richFamily', text: '爸妈带你逛遍世界各地美术馆，五岁那年你已经能一眼辨出大师真迹的笔触。', fx: { charm: 1, iq: 1, wealth: 1 }, kind: 'good' },
    { min: 3, max: 7, text: '盛夏停电夜，你坐在老楼天台望着漫天星河暗暗立誓：有朝一日要把整座城市的霓虹踩在脚下。', fx: { mood: 6, vit: 1 }, kind: 'good' },
    { min: 4, max: 8, text: '幼儿园才艺汇演临时忘词，你临场即兴脱口秀反杀全场，硬生生抱走头名小红花。', fx: { charm: 2, mood: 5 }, kind: 'good' },
    { min: 5, max: 9, text: '高烧连烧三天迷迷糊糊，好在咬牙扛过后不仅痊愈，骨相竟比同龄人拔高一截。', fx: { vit: -1, mood: 2 }, kind: 'bad' },
    { min: 7, max: 11, reqFlag: 'playedRetro', text: '你打穿旧卡带全部隐藏关卡后拿方格本自制机关地图，全班排队拿零食换你的试玩权。', fx: { iq: 2, mood: 5 }, kind: 'good' },
    { min: 7, max: 11, reqFlag: 'lovedArt', text: '你的水彩画《雨后小巷》斩获全国少儿金奖，巨幅展板挂在市美术馆门口整整一月。', fx: { charm: 2, luck: 1, mood: 6 }, kind: 'epic' },
    { min: 7, max: 11, reqFlag: 'childhoodLove', text: '青梅竹马把最珍贵的草莓糖塞进你文具盒，留了张纸条：“以后谁敢欺负你，我罩着你。”', fx: { mood: 8, charm: 1 }, kind: 'good' },
    { min: 8, max: 12, text: '你把家里坏掉的老闹钟拆成三十个零件又装回去，走时竟比新买的还准，顺带多出两颗螺丝。', fx: { iq: 2 }, kind: 'normal' },
    { min: 8, max: 12, text: '放学暴雨没带伞，你在屋檐下把半块热面包分给一只浑身湿透的小猫，莫名攒下一缕奇缘。', fx: { luck: 1, mood: 5 }, kind: 'good' },
    { min: 9, max: 12, reqFlag: 'catLord', text: '小区七只流浪猫每天排成仪仗队护送你放学，全街区都尊称你一声“猫司令”。', fx: { charm: 1, mood: 8, luck: 1 }, kind: 'epic' },
    { min: 9, max: 12, text: '小学运动会 400 米接力最后一棒，你咬牙连超三人绝地翻盘冲线，燃翻整座操场！', fx: { vit: 2, mood: 6 }, kind: 'good' },
    // +12 NEW CHILDHOOD GENERIC SHUANGWEN BEATS
    { min: 2, max: 5, text: '三岁认全整面招牌字，邻居家骄傲的尖子生考你古诗，反被你连背三首堵得哑口无言。', fx: { iq: 2, mood: 4 }, kind: 'good' },
    { min: 3, max: 6, text: '你在游乐场抓娃娃机前盯了十秒算出机械爪重心，三枚硬币连抓四只大奖抱回家。', fx: { luck: 2, iq: 1 }, kind: 'good' },
    { min: 4, max: 7, text: '高年级小霸王抢走同桌的玻璃弹珠，你冷静设局三步反杀，连本带利替朋友全赢了回来。', fx: { charm: 1, vit: 1, mood: 5 }, kind: 'good' },
    { min: 5, max: 8, text: '你在旧货市场花两块钱淘来一枚生锈铜哨，擦亮后竟被古玩老板高价求购，初尝捡漏爽感。', fx: { wealth: 2, luck: 1 }, kind: 'good' },
    { min: 5, max: 9, text: '大雪天带头在院里堆出一座两米高的雪堡，连路过的摄影记者都拍进了报纸头版。', fx: { charm: 2, vit: 1, mood: 5 }, kind: 'good' },
    { min: 6, max: 10, text: '数学竞赛压轴题难倒全班，你用一套歪打正着的速算巧解交卷，惊得老师连夜请教思路。', fx: { iq: 2, luck: 1 }, kind: 'epic' },
    { min: 6, max: 10, text: '你在巷口棋摊旁看半小时就摸透套路，连赢三位退休大爷，获封“弄堂小棋王”。', fx: { iq: 2, mood: 5 }, kind: 'good' },
    { min: 7, max: 11, text: '暑假摆摊倒腾绝版干脆面闪卡，半个月竟净赚五百块，全弄堂小孩都叫你一声小老板。', fx: { wealth: 2, charm: 1 }, kind: 'good' },
    { min: 7, max: 12, text: '游泳课第一天你就克服怕水游完标准池，教练破格把你记进了市少年队苗子名单。', fx: { vit: 2, mood: 4 }, kind: 'good' },
    { min: 8, max: 12, text: '贪玩爬上老墙掏鸟窝摔青了膝盖，虽然挨了顿训，却练出一副摔不垮的硬骨头。', fx: { vit: -1, luck: 1, mood: 2 }, kind: 'bad' },
    { min: 9, max: 12, text: '你在全校演讲比赛脱稿怒燃全场，台下评委集体起立鼓掌，风头一时无两。', fx: { charm: 2, iq: 1, mood: 6 }, kind: 'epic' },
    { min: 10, max: 12, text: '小升初摸底考你从倒数一路飙进年级前三，曾嘲笑你的势利亲戚饭桌上当场哑火。', fx: { iq: 2, mood: 8 }, kind: 'epic' },
    { min: 1, max: 4, text: '邻居逗你背乘法口诀，你刚学会说话就顺嘴接出答案，惊得大人们合不拢嘴。', fx: { iq: 1, luck: 1 }, kind: 'good' },
    { min: 2, max: 6, text: '你在小区沙坑里指挥五个小伙伴挖出全套水道堤坝，天生统帅气场初现端倪。', fx: { charm: 1, iq: 1, mood: 4 }, kind: 'good' },
    { min: 3, max: 7, text: '元宵猜灯谜大赛你一口气连破十二条压轴灯谜，扛着满怀奖品在全街目光中凯旋！', fx: { iq: 2, luck: 1, mood: 6 }, kind: 'epic' },
    { min: 4, max: 8, text: '你在公园滑梯帮摔倒的小妹妹挡开野狗，一战成为整片住宅区公认的“少年护法”。', fx: { vit: 2, charm: 1, mood: 5 }, kind: 'good' },
    { min: 6, max: 10, text: '美术老师让你临摹静物，你顺手画出整条老街的俯瞰透视图，惊艳全校画展。', fx: { charm: 2, mood: 5 }, kind: 'good' },
    { min: 7, max: 11, text: '你在旧铁盒里用平时攒的积蓄做起“校园借书社”，一学期竟然滚出三倍收益！', fx: { wealth: 2, iq: 1 }, kind: 'good' },
    { min: 8, max: 12, text: '暴雨夜家里跳闸一片漆黑，你沉着打着手电查出短路插座，连大人都夸你遇事不慌。', fx: { iq: 1, vit: 1, mood: 4 }, kind: 'good' },
    { min: 9, max: 12, text: '少年武术兴趣班结业考核，你一套长拳打得虎虎生风，师父直夸你根骨非凡。', fx: { vit: 2, charm: 1, mood: 5 }, kind: 'good' },

    // ==================== YOUTH (13-22): 20 GENERIC + 10 FLAG ====================
    { min: 13, max: 17, reqFlag: 'hasMentor', text: '在老茶馆遇到一位隐世老前辈，他见你眼神清亮，破例每周末点拨你破局兵法与格局。', fx: { iq: 3, luck: 2, mood: 6 }, kind: 'epic' },
    { min: 13, max: 17, reqFlag: 'guitarist', text: '你在晚自习后的走廊轻拨吉他，整栋教学楼的窗户悄悄亮起，成为全校传颂的少年传说。', fx: { charm: 2, mood: 7 }, kind: 'good' },
    { min: 13, max: 17, text: '熬夜打手电看硬核小说被班主任抓包，罚写两千字检讨反而文采炸裂被贴上光荣榜。', fx: { iq: 1, vit: -1, mood: 3 }, kind: 'normal' },
    { min: 14, max: 17, reqFlag: 'teenCoder', text: '你写的校园课表小程序被全校三千名师生疯传，隔壁名校教导主任亲自掏钱买授权。', fx: { iq: 2, wealth: 2, mood: 6 }, kind: 'epic' },
    { min: 14, max: 17, text: '和势利眼亲戚争执后独自骑车绕城二十公里看日出，从此下定决心用实力堵住所有人的嘴。', fx: { vit: 1, mood: 5 }, kind: 'normal' },
    { min: 15, max: 18, reqFlag: 'examGod', text: '考前随手押中的三道压轴大题全部命中真题，全班膜拜你为行走的考神锦鲤！', fx: { iq: 2, luck: 2, mood: 8 }, kind: 'epic' },
    { min: 16, max: 19, reqFlag: 'koiLuck', text: '买汽水随手扫瓶盖竟抽中当年唯一一台顶配战神本，路人纷纷围观沾喜气。', fx: { wealth: 2, luck: 2, mood: 8 }, kind: 'epic' },
    { min: 18, max: 21, reqFlag: 'youthPromise', text: '大一深秋，当年在天台碰过汽水瓶的人真的带着两条围巾出现在你楼下，笑得像光。', fx: { mood: 12, charm: 2 }, kind: 'epic' },
    { min: 19, max: 22, reqFlag: 'csMajor', text: '你在 48 小时极限游戏创作赛中带队通宵肝出惊艳原型，横扫全国最佳设计金奖！', fx: { iq: 3, charm: 1, wealth: 2, mood: 8 }, kind: 'epic' },
    { min: 19, max: 22, reqFlag: 'bizMajor', text: '你拿奖学金在校园搭起商业闭环，大三未毕业就稳稳赚到人生第一个二十万。', fx: { wealth: 3, iq: 1, mood: 6 }, kind: 'epic' },
    { min: 19, max: 22, reqFlag: 'artMajor', text: '你用二手老单反拍出的五分钟短片横扫青年电影展，评委直呼“天生大导气场”。', fx: { charm: 3, luck: 2, mood: 8 }, kind: 'epic' },
    { min: 19, max: 22, text: '大学军训晒黑三个色号，却在拉歌晚会上结识了一辈子能借十万不打欠条的过命死党。', fx: { vit: 2, mood: 6, luck: 1 }, kind: 'good' },
    { min: 19, max: 22, reqFlag: 'bookworm', text: '在图书馆顶层角落翻到一本绝版手札，里面前人批注的三句话让你瞬间打通认知任督二脉。', fx: { iq: 2, luck: 1, mood: 4 }, kind: 'good' },
    { min: 20, max: 22, text: '帮室友修电脑顺手优化了底层算法，室友的创业表哥直接给你发来特邀核心实习函。', fx: { iq: 1, luck: 2, wealth: 1 }, kind: 'good' },
    // +16 NEW YOUTH GENERIC SHUANGWEN BEATS
    { min: 13, max: 16, text: '初中篮球决赛最后三秒落后两分，你顶着两人封盖后仰三分绝杀，球馆屋顶差点被掀翻！', fx: { vit: 2, charm: 2, mood: 8 }, kind: 'epic' },
    { min: 13, max: 16, text: '班里土豪少爷炫耀进口球鞋顺带嘲讽你，结果月考放榜你甩开他两百分，全场笑出声。', fx: { iq: 2, mood: 7 }, kind: 'good' },
    { min: 14, max: 17, text: '你在贴吧连载的架空奇幻短篇一夜爆火，杂志编辑直接找上门寄来第一笔稿费。', fx: { wealth: 2, iq: 1, mood: 6 }, kind: 'good' },
    { min: 14, max: 18, text: '熬夜备战期末却撞上重感冒，硬撑着考完高烧倒床，让你记住了体魄才是革命本钱。', fx: { vit: -2, mood: -3, iq: 1 }, kind: 'bad' },
    { min: 15, max: 18, text: '高中辩论赛决赛面对名校卫冕冠军，你连环三问直接把对方主辩问到忘词认输！', fx: { iq: 2, charm: 2, mood: 8 }, kind: 'epic' },
    { min: 15, max: 18, text: '你随手帮街头迷路的白发老人指路并送回酒店，临别老人留下一张烫金名片说日后有缘再见。', fx: { luck: 3, mood: 5 }, kind: 'good' },
    { min: 16, max: 19, text: '你在高三百日誓师后疯狂逆袭，每次模考狂飙五十名，成为老师口中不可复制的黑马神话。', fx: { iq: 3, vit: -1, mood: 8 }, kind: 'epic' },
    { min: 16, max: 20, text: '兼职发传单遭遇奇葩老板扣工钱，你当场晒出考勤铁证逼他加倍赔付，全街兼职生拍手称快。', fx: { wealth: 1, charm: 1, mood: 6 }, kind: 'good' },
    { min: 17, max: 20, text: '你在二手书市用十块钱淘到一套绝版典藏图册，转手翻了五十倍拍给收藏家，赚到第一桶金。', fx: { wealth: 3, luck: 2 }, kind: 'epic' },
    { min: 18, max: 21, text: '大一社团招新你凭一手绝活瞬间吸粉三百人，直接跳级接管了全校最火的先锋社团。', fx: { charm: 2, mood: 6 }, kind: 'good' },
    { min: 18, max: 21, text: '盲目跟风买进校园爆火潮玩却遇崩盘砸在手里，亏掉半个月生活费换来一堂防割课。', fx: { wealth: -2, mood: -4, iq: 1 }, kind: 'bad' },
    { min: 19, max: 22, text: '跨校黑客松大赛你一人包办架构与演示，力压一众研究生战队夺走五万元冠军支票！', fx: { iq: 3, wealth: 2, mood: 8 }, kind: 'epic' },
    { min: 19, max: 22, text: '你在国际青年论坛用一口流利外语从容舌战群儒，视频登上热搜被称作“最飒东方新锐”。', fx: { charm: 3, iq: 2, mood: 8 }, kind: 'epic' },
    { min: 20, max: 22, text: '校招面试官傲慢质疑你的简历背景，你当场掏出上线破十万用户的实操项目令其瞬间改口发特聘。', fx: { wealth: 2, charm: 2, mood: 9 }, kind: 'epic' },
    { min: 20, max: 22, text: '你在毕业旅行途经西北无人区帮抛锚车队修好油路，结下了一位后来身家十亿的铁杆大哥。', fx: { luck: 3, vit: 1, mood: 6 }, kind: 'good' },
    { min: 21, max: 22, text: '毕业答辩台下教授连抛五个刁钻难题，你对答如流反推新解法，直接拿走全场唯一满分优秀论文。', fx: { iq: 3, charm: 1, mood: 8 }, kind: 'epic' },
    { min: 13, max: 17, text: '体育测试长跑众人气喘如牛，你匀速领跑套圈冲线，直接拿下全年级体能标兵。', fx: { vit: 2, mood: 5 }, kind: 'good' },
    { min: 15, max: 19, text: '你在校园二手吉他摊花两百块淘到绝版手工琴，弹响那一刻围观同学瞬间掌声雷动。', fx: { charm: 2, luck: 1, mood: 6 }, kind: 'good' },
    { min: 17, max: 21, text: '大二暑假你替一家濒临倒闭的老字号重写线上文案，单月销量狂翻十倍，老板硬塞给你高额分红奖金！', fx: { wealth: 3, iq: 1, mood: 8 }, kind: 'epic' },
    { min: 19, max: 22, text: '你在跨校商业挑战赛提出颠覆性盈利模型，评委席的知名风投合伙人当场递出天使投资意向函！', fx: { wealth: 2, iq: 2, luck: 2 }, kind: 'epic' },

    // ==================== CAREER (23-45): 22 GENERIC + 31 FLAG/TRACK ====================
    { min: 23, max: 32, reqTrack: 'indie', text: '你的第一款独立游戏上线首周杀穿全平台热榜，玩家刷屏“求你别下班，快出续作”！', fx: { wealth: 4, iq: 2, mood: 10 }, kind: 'epic' },
    { min: 24, max: 35, reqFlag: 'garageStartup', text: '车库工作室穷到只剩最后一万块电费时，海外大厂发行商带着百万美金预付款连夜登门！', fx: { wealth: 5, luck: 2, mood: 12 }, kind: 'epic' },
    { min: 25, max: 38, reqFlag: 'indieSoul', text: '你打磨的像素美学与机关手感太炸裂，发售当晚登顶全球畅销榜前十！', fx: { wealth: 6, charm: 2, iq: 2, mood: 14 }, kind: 'secret' },
    { min: 24, max: 36, reqTrack: 'mogul', text: '你主导的一笔跨境并购案在最后三小时惊险反杀，合伙人举杯尊称你为“华尔街冷面猎手”。', fx: { wealth: 5, iq: 2, vit: -1 }, kind: 'epic' },
    { min: 24, max: 36, reqTrack: 'artist', text: '你的作品午夜上线后引爆全网二创狂潮，三周狂涨两百万死忠粉，顶奢品牌排队求联名。', fx: { charm: 4, wealth: 4, mood: 10 }, kind: 'epic' },
    { min: 24, max: 38, reqTrack: 'hearth', text: '一位深夜失意的商业巨鳄在你小馆喝完热汤后热泪盈眶，走前把你的店写进了爆款头版。', fx: { wealth: 3, mood: 12, charm: 2 }, kind: 'epic' },
    { min: 25, max: 40, reqFlag: 'chefBlood', text: '你凭一道复刻外婆手艺的秘制烟火菜惊艳国际评委，小店一夜摘下全球美食评鉴三星殿堂！', fx: { wealth: 5, charm: 3, mood: 14 }, kind: 'secret' },
    { min: 24, max: 35, reqFlag: 'futureMem', text: '凭借脑海里的十年时代记忆，你提前两年精准布局核心赛道，资产悄无声息翻了十倍。', fx: { wealth: 6, luck: 2, mood: 8 }, kind: 'secret' },
    { min: 25, max: 38, reqFlag: 'slackerZen', text: '你在工位写出一套全自动汇报脚本，每天准点下班遛弯，季度绩效居然连拿四个 S！', fx: { mood: 10, vit: 2, iq: 1 }, kind: 'good' },
    { min: 25, max: 38, reqFlag: 'streetSmart', text: '一眼识破包装华丽的“暴富加盟盘”，不仅保住全部存款，还顺手救了三位差点踩坑的朋友。', fx: { wealth: 2, luck: 2, mood: 6 }, kind: 'good' },
    { min: 24, max: 40, text: '连续加班两周后体检报告亮起黄灯，你立刻办了顶级私教卡，誓要把体魄拉回巅峰。', fx: { vit: -2, mood: -4 }, kind: 'bad' },
    { min: 26, max: 42, reqFlag: 'earlyBird', text: '坚持六年早睡晨跑，同学聚会上众人发福油腻，唯独你气场挺拔宛若刚毕业的少年。', fx: { vit: 3, charm: 3, mood: 8 }, kind: 'good' },
    { min: 27, max: 40, reqFlag: 'marriedTrueLove', text: '周末和爱人一起挑最新鲜的排骨与草莓，傍晚暖黄厨房灯亮起时你觉得世间一切都值了。', fx: { mood: 10, vit: 2 }, kind: 'good' },
    { min: 28, max: 42, reqFlag: 'phoenix', text: '刚遭遇项目腰斩的低谷，你擦干脸连夜复盘重构，三个月后反手打出强五倍的王炸！', fx: { iq: 3, wealth: 4, mood: 10 }, kind: 'epic' },
    { min: 28, max: 44, reqFlag: 'codeSaint', text: '你用周末手搓的开源利器在全球斩获五万星，硅谷大佬专程飞来请你共进私宴。', fx: { iq: 3, wealth: 3, luck: 2 }, kind: 'epic' },
    { min: 23, max: 39, reqFlag: 'polyglot', text: '跨国谈判翻译临时掉链子，你从容切换三国语言力挽狂澜，当场签下千万级大单！', fx: { wealth: 4, charm: 2, iq: 2, mood: 8 }, kind: 'epic' },
    { min: 24, max: 44, reqFlag: 'runner', text: '你在百公里山野越野赛逆风夺冠，恐怖的心肺体魄让你在商战长跑中远超同龄人。', fx: { vit: 4, mood: 8, charm: 1 }, kind: 'good' },
    { min: 23, max: 42, reqFlag: 'coffeePro', text: '你在工作室支起手冲吧台，一杯招牌琥珀拿铁不仅熬过发版夜，还聊来了顶级天使投资人。', fx: { wealth: 3, mood: 8, luck: 2 }, kind: 'good' },
    { min: 25, max: 42, text: '为了赶一个生死节点连续熬了三个通宵，心脏猛地一紧，医生严厉警告你透支了本钱。', fx: { vit: -3, mood: -6, wealth: 1 }, kind: 'bad' },
    { min: 30, max: 44, text: '一场突如其来的重症流感让你躺进急诊三天，看着输液瓶才惊觉健康比一切数字都金贵。', fx: { vit: -3, mood: -5 }, kind: 'bad' },
    { min: 29, max: 44, reqFlag: 'filmEye', text: '你执导的电影在国际影展首映落幕时，全场起立鼓掌整整八分钟，一夜封神！', fx: { charm: 4, wealth: 5, mood: 14 }, kind: 'secret' },
    { min: 30, max: 45, reqFlag: 'minimalist', text: '多年极简主义加稳健复利，某天查账时才惊觉：被动利息早已覆盖全家一辈子开销。', fx: { wealth: 4, mood: 10 }, kind: 'good' },
    { min: 26, max: 44, text: '随手帮一位走投无路的年轻创业者引荐了关键人脉，多年后对方成了你的铁杆盟友。', fx: { luck: 3, mood: 6 }, kind: 'good' },
    { min: 27, max: 45, text: '行业寒冬突袭，账面资产蒸发了一小半，你咬牙稳住现金流硬生生熬死了一半对手。', fx: { wealth: -2, mood: -5, iq: 1 }, kind: 'bad' },
    { min: 29, max: 45, reqFlag: 'socialKing', text: '一场看似普通的私人晚宴上，你三句话聊服两位行业泰斗，直接拿下别人求三年的入场券。', fx: { wealth: 4, luck: 3, charm: 2 }, kind: 'epic' },
    // +10 NEW DEAD-FLAG & TRACK SHUANGWEN EVENTS (CAREER)
    { min: 23, max: 35, reqFlag: 'olympiadStar', text: '昔日竞赛金奖师兄拉你入局顶级实验室，你顺手破解三年悬案，专利费直接到账七位数！', fx: { iq: 3, wealth: 4, mood: 10 }, kind: 'epic' },
    { min: 24, max: 36, reqFlag: 'bigCorp', text: '大厂空降高管抢你功劳，你在全员会上甩出核心架构源码，董事长当场免了他直接提你当总监！', fx: { wealth: 4, charm: 2, mood: 12 }, kind: 'epic' },
    { min: 27, max: 42, reqFlag: 'betWave', text: '当年押中的新一代浪潮全面爆发，昔日冷嘲热讽的同行如今排队花天价向你买接口授权！', fx: { wealth: 5, luck: 3, mood: 12 }, kind: 'epic' },
    { min: 28, max: 44, reqFlag: 'globalNet', text: '你在海外结交的怪才同学执掌了欧洲顶级基金，一通越洋电话便为你打通整条出海通道！', fx: { wealth: 4, luck: 3, iq: 2 }, kind: 'epic' },
    { min: 30, max: 45, reqFlag: 'daoBody', text: '坚持修炼古洞拓印的吐纳长寿诀，三十多岁容颜竟逆生长，体能强悍得令体测仪器爆表！', fx: { vit: 5, charm: 3, mood: 10 }, kind: 'secret' },
    { min: 30, max: 45, reqFlag: 'viralDoc', text: '《云深不知处》斩获国际纪录片最高金奖，海外流媒体开出八位数天价版权费买断续集！', fx: { wealth: 5, charm: 3, mood: 12 }, kind: 'epic' },
    { min: 32, max: 45, reqTrack: 'indie', text: '【独游】你顶着全网质疑重构战斗手感，试玩版放出三小时冲上全球热搜第一，大厂连夜挖人全被你拒绝！', fx: { iq: 3, charm: 2, wealth: 4, mood: 12 }, kind: 'epic' },
    { min: 32, max: 45, reqTrack: 'mogul', text: '【财阀】对手联合三家机构恶意做空你的旗舰公司，你反手调动离岸资金精准逼空，一战狂卷十亿！', fx: { wealth: 6, iq: 3, mood: 12 }, kind: 'secret' },
    { min: 32, max: 45, reqTrack: 'artist', text: '【顶流】黑粉铺天盖地抹黑你的新片，上映三日口碑逆天翻盘狂揽三十亿票房，黑子集体删号跑路！', fx: { charm: 5, wealth: 4, mood: 14 }, kind: 'secret' },
    { min: 32, max: 45, reqTrack: 'hearth', text: '【食神】网红美食毒舌上门踢馆想博流量，尝完你亲手熬制的头道金汤后当场改口连磕三碗直播道歉！', fx: { charm: 3, wealth: 3, mood: 14 }, kind: 'epic' },
    // +17 NEW CAREER GENERIC SHUANGWEN BEATS
    { min: 23, max: 30, text: '初入职场被老油条甩锅背黑锅，你反手亮出全链路留痕报表，老板当场给你的薪资连涨两级！', fx: { wealth: 2, iq: 2, mood: 8 }, kind: 'good' },
    { min: 23, max: 31, text: '租房遇黑中介扣押金，你冷静搜集铁证一纸投诉打穿总部，不仅退全款还拿到三倍赔偿！', fx: { wealth: 2, luck: 1, mood: 7 }, kind: 'good' },
    { min: 24, max: 32, text: '行业峰会临时缺一名救场嘉宾，你拿着十页笔记上台即兴演讲三十分钟，台下投资人递来一摞名片！', fx: { charm: 3, luck: 2, mood: 9 }, kind: 'epic' },
    { min: 24, max: 33, text: '高中势利眼班长在聚会上炫耀新提的豪车，结账时经理却恭敬走来免了你整桌单，气氛瞬间凝固。', fx: { charm: 2, mood: 10 }, kind: 'good' },
    { min: 25, max: 34, text: '你在拍卖会角落用白菜价拍下一幅无人问津的落魄画师原作，三年后画师封神，画作暴涨百倍！', fx: { wealth: 4, luck: 3 }, kind: 'epic' },
    { min: 25, max: 35, text: '核心大客户被对手压价三成抢单，你用七十二小时拿出降本增效双倍方案，客户直接撕毁旧约改签五年长单！', fx: { wealth: 4, iq: 2, mood: 10 }, kind: 'epic' },
    { min: 26, max: 36, text: '暴雨夜航班大面积取消，你在贵宾室顺手帮一位焦虑老总改签并共享专车，次周竟收到千万合作意向书！', fx: { luck: 3, wealth: 3, mood: 8 }, kind: 'epic' },
    { min: 26, max: 37, text: '一次错误轻信熟人担保让你背上短期坏账，连夜追回大半后彻底看清了人情世故的底线。', fx: { wealth: -3, mood: -5, iq: 2 }, kind: 'bad' },
    { min: 27, max: 38, text: '你在地铁口救下突发低血糖的陌生大叔，事后才知他是本城隐形实业大佬，直接送你一张终身黑金人脉帖！', fx: { luck: 4, charm: 2, mood: 8 }, kind: 'epic' },
    { min: 28, max: 39, text: '竞争对手买水军抹黑你的口碑，你冷静放出一镜到底硬核实测视频，销量反倒暴涨五倍！', fx: { wealth: 4, charm: 3, mood: 10 }, kind: 'epic' },
    { min: 29, max: 40, text: '深夜复盘时灵感炸裂，你随手写下的一份商业备忘录被圈内疯传，受邀成为顶级商学院客座讲师！', fx: { iq: 3, charm: 2, mood: 8 }, kind: 'good' },
    { min: 30, max: 41, text: '你主导的公益助农直播意外破圈，单晚帮山区卖出十万斤滞销鲜果，官媒点名盛赞你的格局！', fx: { luck: 3, charm: 3, mood: 12 }, kind: 'epic' },
    { min: 31, max: 42, text: '老东家裁员潮波及老同事，你大手一挥把最能打的五位旧部全挖进麾下，军心直接拉满！', fx: { charm: 3, wealth: 2, mood: 10 }, kind: 'good' },
    { min: 32, max: 43, text: '海外竞标面对欧美巨头围剿，你用极致性价比与闪电交付硬生生啃下全盘订单，震惊国际同行！', fx: { wealth: 5, iq: 2, mood: 10 }, kind: 'epic' },
    { min: 33, max: 44, text: '你迷上清晨搏击与冷泉吐纳，短短一年体脂骤降、眉宇锋利，站在谈判桌上不怒自威。', fx: { vit: 3, charm: 2, mood: 6 }, kind: 'good' },
    { min: 35, max: 45, text: '一场跨城并购案谈判陷入僵局，你在最后十分钟掷出双赢共进的新架构，双方老板当场拍案叫绝！', fx: { iq: 3, wealth: 4, luck: 2 }, kind: 'epic' },
    { min: 36, max: 45, text: '昔日看轻你的业界前辈陷入资金链断裂危机，你以德报怨出资托底，一举收编整条黄金供应链！', fx: { wealth: 5, luck: 3, mood: 10 }, kind: 'epic' },
    { min: 24, max: 34, text: '你只用半天便帮海外客户揪出百万级合同漏洞，对方总裁亲自致电称你“比整个法务部都锐利”！', fx: { iq: 3, wealth: 3, mood: 8 }, kind: 'epic' },
    { min: 27, max: 39, text: '行业峰会午宴上有人蓄意让你难堪，你两句精准行业暗语反手控场，引得满桌大佬主动敬酒！', fx: { charm: 3, luck: 2, mood: 9 }, kind: 'epic' },
    { min: 31, max: 43, text: '你拍板砍掉看似光鲜却持续失血的副业务，次年全行业暴雷时唯有你的账面稳如磐石！', fx: { wealth: 4, iq: 2, mood: 8 }, kind: 'good' },
    { min: 35, max: 45, text: '你在深夜机场偶遇陷入困境的顶尖工程师，一场长谈直接招致麾下，成就未来十年的王牌利刃！', fx: { luck: 3, iq: 2, mood: 8 }, kind: 'epic' },
    // +16 TRACK-EXCLUSIVE CAREER SAGAS (4 EACH FOR INDIE/MOGUL/ARTIST/HEARTH)
    { min: 23, max: 33, reqTrack: 'indie', text: '【独游】海外顶级主播深夜无意试玩你的独立新作，直播间瞬间冲破百万在线，愿望单暴涨五十万！', fx: { wealth: 4, charm: 2, mood: 12 }, kind: 'epic' },
    { min: 26, max: 37, reqTrack: 'indie', text: '【独游】大厂抄袭你的核心机制想抢先上线，玩家自发冲爆评论区替你维权，你的原版销量反超十倍！', fx: { wealth: 5, luck: 2, mood: 12 }, kind: 'epic' },
    { min: 30, max: 42, reqTrack: 'indie', text: '【独游】你在东京电玩展放出的实机预告片登上全球热搜，主机三巨头连夜排队争夺独占合作！', fx: { iq: 3, wealth: 5, charm: 3 }, kind: 'secret' },
    { min: 34, max: 45, reqTrack: 'indie', text: '【独游】你的自研底层渲染引擎正式开源商用，全球三百支独立团队奉你为技术教父！', fx: { iq: 4, luck: 3, mood: 12 }, kind: 'secret' },
    { min: 23, max: 33, reqTrack: 'mogul', text: '【财阀】你在百亿竞标现场最后三分钟抛出杀手级融资结构，硬生生从老牌豪门嘴里虎口夺食！', fx: { wealth: 5, iq: 2, mood: 10 }, kind: 'epic' },
    { min: 26, max: 37, reqTrack: 'mogul', text: '【财阀】外资空头突袭本币市场，你联合本土实业联盟精准反击，一夜狂赚九位数顺带名扬金融界！', fx: { wealth: 6, luck: 3, mood: 12 }, kind: 'secret' },
    { min: 30, max: 42, reqTrack: 'mogul', text: '【财阀】你亲手孵化的新能源独角兽登陆港交所，敲钟瞬间身家飙升登顶城市新贵榜首！', fx: { wealth: 6, charm: 3, mood: 12 }, kind: 'secret' },
    { min: 34, max: 45, reqTrack: 'mogul', text: '【财阀】你只用七天闪电重组一家百年老牌制造巨头，半年扭亏为盈被写进顶尖商学院经典案例！', fx: { wealth: 5, iq: 3, mood: 10 }, kind: 'epic' },
    { min: 23, max: 33, reqTrack: 'artist', text: '【顶流】一部低成本先锋实验短片在戛纳惊艳四座，你的名字一夜登上欧洲五大电影刊物封面！', fx: { charm: 4, luck: 2, mood: 12 }, kind: 'epic' },
    { min: 26, max: 37, reqTrack: 'artist', text: '【顶流】资本方要求魔改你的核心剧本塞流量，你霸气撤资自带原班人马杀青，上映横扫全部大奖！', fx: { charm: 5, wealth: 3, mood: 14 }, kind: 'secret' },
    { min: 30, max: 42, reqTrack: 'artist', text: '【顶流】你执导的东方美学视效大片在海外六十国同步爆火，彻底改写世界影坛审美格局！', fx: { charm: 5, wealth: 5, mood: 14 }, kind: 'secret' },
    { min: 34, max: 45, reqTrack: 'artist', text: '【顶流】你在威尼斯影展一举包揽最佳导演与评审团大奖，红毯快门闪耀得宛如白昼！', fx: { charm: 5, luck: 3, mood: 14 }, kind: 'secret' },
    { min: 23, max: 33, reqTrack: 'hearth', text: '【食神】你研制出失传的古法蟹粉汤包，清晨五点老街已排起三百米长龙，全城老饕为一笼倾倒！', fx: { wealth: 3, mood: 12, charm: 2 }, kind: 'epic' },
    { min: 26, max: 37, reqTrack: 'hearth', text: '【食神】连锁餐饮霸主开出天价想收购你的秘方并封店，你当场谢绝并在对面开出旗舰馆抢空全场！', fx: { wealth: 4, charm: 3, mood: 14 }, kind: 'epic' },
    { min: 30, max: 42, reqTrack: 'hearth', text: '【食神】全球美食纪录片团队专程飞来拍你掌勺七天，播出当晚小馆预约直接排到了三年后！', fx: { wealth: 5, charm: 3, mood: 14 }, kind: 'secret' },
    { min: 34, max: 45, reqTrack: 'hearth', text: '【食神】国宴主厨低调登门试菜，尝完你亲手煨制的佛跳墙后起身抱拳直叹“当世一绝”！', fx: { charm: 4, luck: 3, mood: 15 }, kind: 'secret' },

    // ==================== XIANXIA SECRET REALM EVENTS (29-180) ====================
    { min: 29, max: 55, reqTrack: 'xianxia', text: '【修仙】你在瀑布下吐纳三日，体内真气轰然破关，踏入筑基境！耳聪目明，十丈外落叶可闻。', fx: { vit: 5, iq: 2, mood: 10 }, kind: 'secret' },
    { min: 36, max: 75, reqTrack: 'xianxia', text: '【修仙】紫气东来，你在绝巅炼成一枚无瑕金丹！周身剑意自生，寻常凡尘病痛再难近身。', fx: { vit: 6, luck: 4, charm: 3 }, kind: 'secret' },
    { min: 50, max: 98, reqTrack: 'xianxia', text: '【修仙】月夜游历红尘，你以一道无形剑气顺手拦下一场山体滑坡，救下一车旅人后拂衣而去。', fx: { luck: 5, mood: 14 }, kind: 'secret' },
    { min: 70, max: 140, reqTrack: 'xianxia', text: '【修仙】尘世沧海桑田，你却依旧鹤发童颜，在云雾茶寮间静看人间新世代奔涌向前。', fx: { vit: 5, iq: 3, mood: 12 }, kind: 'secret' },
    { min: 52, max: 95, reqFlag: 'goldenCorePeak', text: '【修仙】元婴初成之日，昆仑百丈剑冢齐齐震鸣致敬，隐世魔修望见你的剑光吓得遁逃千里！', fx: { vit: 5, charm: 3, luck: 4 }, kind: 'secret' },
    { min: 52, max: 96, reqFlag: 'meritAura', text: '【修仙】十万凡民香火功德凝成金色护体罡气，连九霄雷云都对你退避三分！', fx: { luck: 6, mood: 16, vit: 3 }, kind: 'secret' },
    { min: 52, max: 96, reqFlag: 'elixirMaster', text: '【修仙】你随手赐给重病故人半枚九转驻颜丹，令其延寿三十载，一时间天下豪阀踏破山门求丹！', fx: { wealth: 5, charm: 4, mood: 12 }, kind: 'epic' },
    { min: 40, max: 85, reqTrack: 'xianxia', text: '【修仙】东海秘境开启，你一剑逼退三名抢宝古修，顺手摘走万年朱果炼成无上剑魄！', fx: { vit: 5, luck: 4, mood: 12 }, kind: 'secret' },
    { min: 60, max: 110, reqTrack: 'xianxia', text: '【修仙】你在雪山绝壁悟出青莲剑阵第九重，剑气纵横三千里，隐世宗门纷纷派使者拜山！', fx: { iq: 4, vit: 5, charm: 3 }, kind: 'secret' },
    { min: 80, max: 130, reqTrack: 'xianxia', text: '【修仙】凡尘盛世百年更迭，你一袭青衫踏云观灯，随手点化一位迷途少年开启新世代剑道！', fx: { luck: 5, mood: 15 }, kind: 'secret' },
    { min: 100, max: 148, reqTrack: 'xianxia', text: '【修仙】你静坐昆仑云海感悟天道本源，周身环绕九道紫金道纹，举手投足皆合天地大势！', fx: { vit: 5, iq: 4, luck: 4 }, kind: 'secret' },

    // ==================== COSMOS SECRET REALM EVENTS (32-95) ====================
    { min: 32, max: 48, reqTrack: 'cosmos', text: '【星海】你设计的量子导航核心一次点火成功，零误差锁定火星拉格朗日点，实验室瞬间沸腾！', fx: { iq: 4, wealth: 3, mood: 12 }, kind: 'secret' },
    { min: 38, max: 55, reqTrack: 'cosmos', text: '【星海】你登上轨道空间站俯瞰蔚蓝地球弧线，那一秒的宏阔震撼让你胸怀星辰大海。', fx: { mood: 15, vit: 2, luck: 3 }, kind: 'secret' },
    { min: 45, max: 85, reqTrack: 'cosmos', text: '【星海】火星前哨基地发回第一束人工培育的向日葵照片，全人类将这天定为“星海日”。', fx: { iq: 3, charm: 3, luck: 4, mood: 14 }, kind: 'secret' },
    { min: 44, max: 55, reqFlag: 'warpCoreReady', text: '【星海】你抢回的曲率方程式通过超算十亿次验算，全球航天局集体把你推为深空总帅！', fx: { iq: 5, luck: 4, mood: 14 }, kind: 'secret' },
    { min: 44, max: 55, reqFlag: 'crewHero', text: '【星海】十二名幸存宇航员联名将火星第一座空港以你的名字命名，你的传奇响彻太阳系！', fx: { charm: 5, luck: 4, mood: 16 }, kind: 'secret' },
    { min: 44, max: 55, reqFlag: 'fusionBreak', text: '【星海】你的零损耗聚变储能舱投入商用，一举将全球工业电价砍掉八成，获封能源教父！', fx: { wealth: 6, iq: 3, mood: 12 }, kind: 'secret' },
    { min: 34, max: 52, reqTrack: 'cosmos', text: '【星海】月球背面量子中继站突发故障，你远程编写补丁三分钟抢通全星系通讯，赢得全球喝彩！', fx: { iq: 4, charm: 3, mood: 12 }, kind: 'secret' },
    { min: 46, max: 66, reqTrack: 'cosmos', text: '【星海】你亲自命名的火星第一座玻璃植物园迎来首次丰收，全人类同步为你鸣响庆典钟声！', fx: { vit: 3, luck: 4, mood: 14 }, kind: 'secret' },
    { min: 58, max: 84, reqTrack: 'cosmos', text: '【星海】深空探测器在木卫二冰海下传回你的签名坐标，星际史册正式开启以你为首的探索纪元！', fx: { iq: 4, charm: 4, mood: 15 }, kind: 'secret' },
    { min: 65, max: 95, reqTrack: 'cosmos', text: '【星海】你在近地轨道学院亲授最后一堂星舰架构课，台下千名未来舰长齐行最高星际礼！', fx: { charm: 4, luck: 4, mood: 16 }, kind: 'secret' },

    // ==================== PEAK (46-69): 20 GENERIC + 14 FLAG ====================
    { min: 46, max: 65, reqFlag: 'masterpieceDone', text: '十年前闭关打磨的代表作入选全球文化殿堂，百万粉丝发来长信诉说它如何改变人生。', fx: { charm: 3, luck: 3, mood: 14 }, kind: 'epic' },
    { min: 46, max: 68, reqFlag: 'stayedIndependent', text: '当年拒绝天价收购的独立招牌如今已成一代图腾，市值比当年巨头报价狂飙三十倍！', fx: { wealth: 7, mood: 14, luck: 3 }, kind: 'secret' },
    { min: 53, max: 69, reqFlag: 'philanthropist', text: '你曾资助过的山村穷小子拿下全球最高科技大奖，领奖台上哽咽着第一个念出你的名字！', fx: { luck: 4, charm: 3, mood: 16 }, kind: 'epic' },
    { min: 46, max: 65, reqFlag: 'bottomFisher', text: '你早年逆势抄底的核心资产源源不断生出巨额分红，登顶财经封面却依旧穿帆布鞋吃小面。', fx: { wealth: 5, mood: 10 }, kind: 'epic' },
    { min: 46, max: 68, reqFlag: 'ironBody', text: '五十多岁体检各项指标竟碾压二十五岁小伙，医生盯着化验单反复确认是不是拿错了表。', fx: { vit: 4, mood: 8 }, kind: 'good' },
    { min: 47, max: 68, text: '带着全家重游童年老街，老槐树仍在，你在树下给晚辈讲起当年从微末杀出重围的起点。', fx: { mood: 12, vit: 1 }, kind: 'good' },
    { min: 48, max: 66, text: '一场突如其来的旧疾让你在病房静养两月，出院那天迎着烈日你发誓要活到百岁封神。', fx: { vit: -3, mood: -2 }, kind: 'bad' },
    { min: 53, max: 68, reqFlag: 'dreamEstate', text: '你的山海庄园登上世界建筑杂志封面，秋夜名流挚友齐聚举杯，畅谈半生风云。', fx: { mood: 14, vit: 3, charm: 2 }, kind: 'epic' },
    { min: 52, max: 69, reqFlag: 'finalMagnumOpus', text: '你的收官传奇之作震撼问世，评论家集体折服：“这是一个时代难以逾越的绝巅！”', fx: { iq: 4, wealth: 5, luck: 4, mood: 14 }, kind: 'secret' },
    { min: 54, max: 69, text: '应邀回母校做毕业演讲，三千学子起立高呼你的名号，仿佛看见下一代传奇正在苏醒。', fx: { charm: 2, mood: 10, luck: 2 }, kind: 'good' },
    // +6 NEW FLAG CALLBACKS (PEAK)
    { min: 46, max: 64, reqFlag: 'aiUnicorn', text: '你早年开源算法孵化的民用 AI 独角兽登陆全球主板，敲钟那天市值直接冲破千亿大关！', fx: { wealth: 6, iq: 3, mood: 14 }, kind: 'secret' },
    { min: 46, max: 65, reqFlag: 'careerForge', text: '三十岁定下的核心赛道投入迎来黄金爆发期，你在主业领域稳坐无可争议的行业头把交椅！', fx: { wealth: 4, iq: 3, charm: 2, mood: 12 }, kind: 'epic' },
    { min: 46, max: 65, reqFlag: 'secondWind', text: '三十八岁中年破壁再出发的布局全线开花，业内惊叹你简直拥有打不死的第二次青春！', fx: { vit: 2, wealth: 4, luck: 3, mood: 12 }, kind: 'epic' },
    { min: 46, max: 66, reqFlag: 'humbleHearth', text: '卸下浮名后你亲手打理的小院成了城市里最难约的隐世客厅，无数大佬排着队来向你讨教心境。', fx: { mood: 15, charm: 3, vit: 2 }, kind: 'epic' },
    { min: 46, max: 67, reqFlag: 'freeSpirit', text: '四十二岁坚守本心的选择让你避开了资本内耗，你的小团队精悍如刃，每出新作必引全网震动！', fx: { iq: 3, charm: 3, mood: 14 }, kind: 'epic' },
    { min: 47, max: 68, reqFlag: 'patronLegend', text: '你早年无私扶持过的无名新人如今执掌半壁江山，盛典之上当众向你深深鞠躬致敬！', fx: { luck: 4, charm: 3, mood: 14 }, kind: 'epic' },
    // +17 NEW PEAK GENERIC SHUANGWEN BEATS
    { min: 46, max: 55, text: '国际权威榜单公布年度风云人物，你的黑金肖像赫然占据主封面，全网热议你的逆袭传奇！', fx: { charm: 3, luck: 2, mood: 10 }, kind: 'epic' },
    { min: 46, max: 56, text: '一位狂妄的新锐富豪在酒会上出言挑衅，你淡笑报出对方最大供应商正是你麾下产业，对方瞬间冷汗直流。', fx: { charm: 3, wealth: 2, mood: 12 }, kind: 'epic' },
    { min: 47, max: 57, text: '你早年随手买下的老城冷门地皮划入超级枢纽规划，拆迁与商业分成一夜再添九位数底气！', fx: { wealth: 5, luck: 3, mood: 10 }, kind: 'epic' },
    { min: 47, max: 58, text: '家族晚辈创业深陷专利围剿，你亲自出山坐镇三天反告对手侵权，硬生生帮孩子打出一片天！', fx: { iq: 3, luck: 2, mood: 12 }, kind: 'epic' },
    { min: 48, max: 59, text: '你在全球行业大会提出的新标准获全票通过，从此全世界的同行都要按你的规矩办事！', fx: { iq: 4, charm: 3, mood: 12 }, kind: 'secret' },
    { min: 49, max: 60, text: '一次海外投资遭遇汇率剧烈黑天鹅，幸好你反应神速及时止损，仅伤皮毛未动根基。', fx: { wealth: -2, mood: -4, iq: 1 }, kind: 'bad' },
    { min: 50, max: 61, text: '五十岁生日宴上，从草根一路陪你杀上巅峰的十位老部下齐刷刷敬酒，江湖义气燃到极致！', fx: { mood: 14, luck: 2, charm: 2 }, kind: 'epic' },
    { min: 51, max: 62, text: '你亲手操刀修复了家乡百年老戏台与藏书楼，十里八乡张灯结彩把你的名字刻上功德碑！', fx: { luck: 4, mood: 12, charm: 2 }, kind: 'good' },
    { min: 52, max: 63, text: '你匿名投资的三支硬核初创团队同年敲钟上市，幕后大股东身份曝光瞬间引爆财经头条！', fx: { wealth: 6, luck: 3, mood: 12 }, kind: 'secret' },
    { min: 53, max: 64, text: '你在瑞士雪山峰会与各国巨头把酒论道，三言两语点破未来十年大势，满座皆惊叹服！', fx: { iq: 3, charm: 3, mood: 10 }, kind: 'epic' },
    { min: 55, max: 65, text: '为了亲自验证一项新技艺你连熬数周，虽然成果惊艳，却也被老伴勒令休养半月补元气。', fx: { vit: -2, iq: 2, mood: 4 }, kind: 'normal' },
    { min: 56, max: 66, text: '你受邀在国家大剧院发表个人传奇纪录片首映致辞，满场银发与少年共同为你鼓掌！', fx: { charm: 3, mood: 12, luck: 2 }, kind: 'epic' },
    { min: 57, max: 67, text: '当年你借过十万块救急的落魄厨师如今做成连锁巨头，专程派车队送来满汉家宴答谢旧恩！', fx: { luck: 3, wealth: 2, mood: 12 }, kind: 'good' },
    { min: 58, max: 68, text: '你买下一整座海崖灯塔改造成私人书房，潮起潮落间写就的行业白皮书成为全网必读圣经。', fx: { iq: 3, mood: 12, vit: 1 }, kind: 'good' },
    { min: 60, max: 69, text: '六十岁挑战登顶五千米雪山营地并一把成功，同行的年轻向导竖起大拇指直呼“传奇不老”！', fx: { vit: 4, charm: 2, mood: 12 }, kind: 'epic' },
    { min: 61, max: 69, text: '你主导设立的国际青年突破奖迎来首届颁奖礼，全球天才齐聚向你致敬，声望如日中天！', fx: { luck: 4, charm: 3, mood: 14 }, kind: 'epic' },
    { min: 63, max: 69, text: '你在深海垂钓拉起一条破纪录的金枪鱼王，返航全城宴请老友，笑声震彻整座码头！', fx: { vit: 2, luck: 2, mood: 10 }, kind: 'good' },
    { min: 46, max: 58, text: '你随手签下的一份天使投资协议在五年后回报百倍，被投资圈封为“点石成金之手”！', fx: { wealth: 5, luck: 3, mood: 10 }, kind: 'epic' },
    { min: 48, max: 62, text: '某知名高校高薪礼聘你担任荣誉院长，首堂公开课连过道都挤满了慕名而来的热血少年！', fx: { charm: 3, iq: 2, mood: 10 }, kind: 'good' },
    { min: 50, max: 64, text: '你把早年吃过的亏编成《避坑指南》免费开源，全网转发破千万，收获无数陌生人的敬意！', fx: { luck: 3, mood: 12 }, kind: 'good' },
    { min: 54, max: 67, text: '你在古董拍卖会力压海外财团拍回失传百年的宋代名瓷，当场无偿捐赠国家博物院！', fx: { charm: 4, luck: 4, mood: 14 }, kind: 'secret' },
    { min: 58, max: 69, text: '一场席卷全球的金融风暴中你的资产不降反增，多家央行智库专程派人向你请教周期之道！', fx: { wealth: 5, iq: 3, mood: 10 }, kind: 'epic' },
    { min: 62, max: 69, text: '你在海边亲手造起一座免费向公众开放的星空图书馆，成为整座城市最浪漫的文化地标！', fx: { mood: 14, luck: 3, charm: 2 }, kind: 'epic' },
    // +20 TRACK-EXCLUSIVE PEAK SAGAS (5 EACH FOR INDIE/MOGUL/ARTIST/HEARTH)
    { min: 46, max: 56, reqTrack: 'indie', text: '【独游】你一手打造的独立游戏节成为全球开发者朝圣之地，每年十万玩家齐呼你的代号！', fx: { charm: 4, luck: 3, mood: 14 }, kind: 'epic' },
    { min: 49, max: 60, reqTrack: 'indie', text: '【独游】你的经典系列迎来二十周年交响巡演，鸟巢级场馆连开三场门票十秒售罄！', fx: { wealth: 5, charm: 4, mood: 15 }, kind: 'secret' },
    { min: 52, max: 63, reqTrack: 'indie', text: '【独游】你投资孵化的十支草根三人小队接连斩获年度最佳，行业称你为“造梦界的定海神针”！', fx: { wealth: 5, luck: 3, mood: 12 }, kind: 'epic' },
    { min: 56, max: 66, reqTrack: 'indie', text: '【独游】大英博物馆将你的手绘关卡草稿与实体典藏盒永久收入当代互动艺术馆！', fx: { iq: 3, charm: 4, mood: 14 }, kind: 'secret' },
    { min: 60, max: 69, reqTrack: 'indie', text: '【独游】六十岁你依然亲自敲下新 Demo 的第一行代码，试玩一出便令一众年轻主创集体膜拜！', fx: { iq: 4, mood: 14, vit: 1 }, kind: 'epic' },
    { min: 46, max: 56, reqTrack: 'mogul', text: '【财阀】你在达沃斯论坛闭门圆桌上三言两语稳住亚太供应链，各国商界巨擘齐声赞服！', fx: { wealth: 5, charm: 3, iq: 2 }, kind: 'epic' },
    { min: 49, max: 60, reqTrack: 'mogul', text: '【财阀】你掌控的产业基金完成横跨五大洲的港口与算力布局，成为真正的时代幕后定盘星！', fx: { wealth: 6, luck: 3, mood: 12 }, kind: 'secret' },
    { min: 52, max: 63, reqTrack: 'mogul', text: '【财阀】一场恶意跨国并购企图吞并民族老字号，你甩出百亿现金白衣骑士救场，全网沸腾！', fx: { wealth: 4, charm: 5, luck: 4, mood: 15 }, kind: 'secret' },
    { min: 56, max: 66, reqTrack: 'mogul', text: '【财阀】你的家族办公室年报成为华尔街必读圣经，连续二十五年跑赢大盘无一败绩！', fx: { wealth: 6, iq: 3, mood: 12 }, kind: 'secret' },
    { min: 60, max: 69, reqTrack: 'mogul', text: '【财阀】你将半数商业版图交棒新一代，自己保留一票否决权，谈笑间依然定鼎乾坤！', fx: { wealth: 4, mood: 14, vit: 2 }, kind: 'epic' },
    { min: 46, max: 56, reqTrack: 'artist', text: '【顶流】国际三大电影节同时为你举办个人作品回顾展，全球影迷排起跨街长队一票难求！', fx: { charm: 5, luck: 3, mood: 15 }, kind: 'secret' },
    { min: 49, max: 60, reqTrack: 'artist', text: '【顶流】你亲手发掘的三位新人演员同年摘下影帝影后桂冠，全娱乐圈尊你为“传奇伯乐”！', fx: { charm: 4, luck: 4, mood: 14 }, kind: 'epic' },
    { min: 52, max: 63, reqTrack: 'artist', text: '【顶流】你以胶片拍摄的东方史诗巨制刷新华语出海票房纪录，彻底震撼好莱坞！', fx: { charm: 5, wealth: 5, mood: 15 }, kind: 'secret' },
    { min: 56, max: 66, reqTrack: 'artist', text: '【顶流】你创办的免费青年电影工坊走出半个新生代导演阵营，光影薪火照亮整座华语影坛！', fx: { charm: 4, luck: 4, mood: 14 }, kind: 'epic' },
    { min: 60, max: 69, reqTrack: 'artist', text: '【顶流】奥斯卡与欧洲影协联合授予你终身荣誉金像，全场顶级影星起立鼓掌久久不息！', fx: { charm: 6, luck: 4, mood: 18 }, kind: 'secret' },
    { min: 46, max: 56, reqTrack: 'hearth', text: '【食神】你的东方烟火饮食美学席卷巴黎与东京，全球顶级名厨纷纷飞来你的老灶前拜师学艺！', fx: { charm: 4, wealth: 4, mood: 14 }, kind: 'secret' },
    { min: 49, max: 60, reqTrack: 'hearth', text: '【食神】你主编的《中华风味烟火图鉴》成为全球畅销厨艺圣经，把失传古菜重新带回餐桌！', fx: { iq: 3, charm: 3, mood: 14 }, kind: 'epic' },
    { min: 52, max: 63, reqTrack: 'hearth', text: '【食神】你在全球十二座名城开出深夜治愈食堂，每晚最后一盏灯永远为游子与夜归人亮着！', fx: { wealth: 5, luck: 4, mood: 15 }, kind: 'secret' },
    { min: 56, max: 66, reqTrack: 'hearth', text: '【食神】全球美食高峰论坛将你推举为首位东方终身食神评委，一箸点评足以定一家餐厅生死！', fx: { charm: 4, luck: 3, mood: 14 }, kind: 'secret' },
    { min: 60, max: 69, reqTrack: 'hearth', text: '【食神】你把毕生秘制汤底与手艺毫无保留传给三十位徒弟，满城灶火生生不息！', fx: { mood: 16, vit: 2, luck: 3 }, kind: 'epic' },

    // ==================== TWILIGHT (70+): 20 GENERIC + 5 FLAG ====================
    { min: 70, max: 95, reqFlag: 'auroraDone', text: '客厅主墙挂满走遍七大洲的合影，最耀眼那张是冰岛极光下两张笑出皱纹的脸。', fx: { mood: 14, vit: 2 }, kind: 'epic' },
    { min: 70, max: 95, reqFlag: 'wroteMemoir', text: '你的自传被译成二十多种语言，全球读者每年寄来手写明信片，称你为照亮黑夜的灯塔。', fx: { mood: 12, luck: 3, wealth: 2 }, kind: 'epic' },
    { min: 70, max: 96, reqFlag: 'streetSage', text: '你在社区棋摊与美食角成了传奇泰斗，年轻人天天搬小板凳来听你讲半世纪的风云奇谈。', fx: { mood: 14, charm: 2 }, kind: 'good' },
    { min: 70, max: 98, text: '某个金光满院的午后，你在紫檀躺椅上听着老黑胶小憩，恍惚间仿佛回到了锋芒初醒的少年夏夜。', fx: { mood: 10, vit: 1 }, kind: 'good' },
    { min: 72, max: 105, text: '冬夜壁炉噼啪作响，四世同堂与生死故交满座举杯，齐祝你松鹤延年、威名长青！', fx: { mood: 12, vit: 2 }, kind: 'good' },
    { min: 74, max: 110, text: '步伐虽比盛年慢了几分，但你依旧每日在海边长廊健步半小时，目光澄澈如少年。', fx: { vit: -2, mood: 6 }, kind: 'normal' },
    // +2 NEW FLAG CALLBACKS (TWILIGHT)
    { min: 70, max: 98, reqFlag: 'heirloomGold', text: '家族百年庆典上，你亲手将六十岁封存的纯金怀表戴在杰出重孙胸前，全场起立鼓掌！', fx: { wealth: 3, luck: 3, mood: 14 }, kind: 'epic' },
    { min: 70, max: 98, reqFlag: 'heirloomWine', text: '启封那坛陈酿半世纪的桂花老酒，满城故友闻香而至，一杯饮尽百年荣辱皆化作笑谈！', fx: { vit: 3, mood: 16, charm: 2 }, kind: 'epic' },
    // +17 NEW TWILIGHT GENERIC SHUANGWEN BEATS
    { min: 70, max: 82, text: '七十大寿那天，来自全球十二个国家的徒弟与旧部齐飞贺寿，酒店门前花篮排了整整三条街！', fx: { charm: 3, luck: 3, mood: 14 }, kind: 'epic' },
    { min: 70, max: 84, text: '你在国际顶级赛事颁奖礼上被授予终身成就金爵，全场起立鼓掌整整五分钟不息！', fx: { charm: 4, luck: 3, mood: 16 }, kind: 'secret' },
    { min: 71, max: 86, text: '你随手在公园指点了一位失意创业青年三句话，三年后他做成十亿独角兽跪谢你的点化！', fx: { luck: 4, mood: 12, iq: 1 }, kind: 'epic' },
    { min: 72, max: 88, text: '家族子弟在商界遇强敌逼宫，你坐着轮椅现身董事会只说了一句“谁动我家人试试”，全场鸦雀无声！', fx: { charm: 4, wealth: 3, mood: 14 }, kind: 'secret' },
    { min: 73, max: 90, text: '母校百年校庆以你的名字命名了主教学楼，你在落成典礼上笑谈：“少年不必怕出身微末！”', fx: { charm: 3, luck: 3, mood: 12 }, kind: 'epic' },
    { min: 74, max: 92, text: '一场换季寒潮令旧伤复发，你在名医照料下静养月余，再度出山精神矍铄如常。', fx: { vit: -2, mood: -2 }, kind: 'bad' },
    { min: 75, max: 94, text: '你把珍藏半生的稀世古籍与画作悉数捐给城市博物馆，馆方为你开辟了永久个人传奇展厅！', fx: { luck: 4, charm: 3, mood: 14 }, kind: 'epic' },
    { min: 76, max: 96, text: '短视频博主偶遇你下棋聊天随手一拍，网友扒出你竟是隐世百年大佬，视频一夜飙破两亿播放！', fx: { charm: 3, mood: 12, luck: 2 }, kind: 'epic' },
    { min: 77, max: 98, text: '八旬高龄依旧坚持每天挥毫练字、打太极推手，连来访的外媒记者都惊叹你的气场如松。', fx: { vit: 3, mood: 10, charm: 1 }, kind: 'good' },
    { min: 78, max: 100, text: '你把毕生压箱底的破局笔记整理成《百年家训》，成为家族后代人人必背的传世宝典！', fx: { iq: 3, luck: 3, mood: 12 }, kind: 'epic' },
    { min: 79, max: 102, text: '包下一艘豪华复古专列带着老友重走当年奋斗过的五座城市，一路欢笑仿佛重活一回青春！', fx: { mood: 15, vit: 2 }, kind: 'epic' },
    { min: 80, max: 104, text: '你资助的第百座希望小学迎来首届博士毕业生，孩子们集体寄来百米长卷谢师恩！', fx: { luck: 5, mood: 16 }, kind: 'secret' },
    { min: 81, max: 106, text: '重孙缠着你讲“太爷爷当年怎么逆天改命”，你笑着展开泛黄相册，满屋都是璀璨星光。', fx: { mood: 14, vit: 1 }, kind: 'good' },
    { min: 82, max: 108, text: '你在秋日金菊盛开时主持了最后一次家族大会，定下百年不衰的薪火章程，众人心悦诚服。', fx: { wealth: 3, iq: 2, mood: 12 }, kind: 'epic' },
    { min: 84, max: 112, text: '国家历史档案馆专程登门为你录制口述史影像，你的一生从此被永久刻进时代年鉴！', fx: { charm: 3, luck: 3, mood: 14 }, kind: 'secret' },
    { min: 86, max: 115, text: '寒冬微雪，你在暖阁窗前慢饮热茶看灯火万家，只觉此生快意恩仇、半点遗憾全无。', fx: { mood: 12, vit: 1 }, kind: 'good' },
    { min: 88, max: 120, text: '岁月渐深，你在星空下闭目养神，耳畔似有清风长歌，提醒你下一世的传奇仍在前方等候。', fx: { vit: -2, mood: 10, luck: 2 }, kind: 'normal' },
    { min: 70, max: 86, text: '你随手写下的一篇长评在全网刷屏，年轻人惊叹：“老爷子的认知比我们领先了整整两个时代！”', fx: { iq: 2, charm: 2, mood: 10 }, kind: 'good' },
    { min: 72, max: 90, text: '国际顶奢品牌想花天价请你拍一张传奇肖像，你笑拒酬劳只提一个条件：把善款全捐山区小学！', fx: { luck: 4, charm: 3, mood: 12 }, kind: 'epic' },
    { min: 74, max: 94, text: '你在老院古树下埋下一只百年时间胶囊，约好五十年后由曾孙亲手启封见证沧海桑田。', fx: { mood: 12, luck: 2 }, kind: 'good' },
    { min: 76, max: 98, text: '重回年轻时奋斗过的第一间出租屋，如今整条老街都成了打卡地标，墙上刻着你的传奇语录！', fx: { mood: 14, charm: 2 }, kind: 'epic' },
    { min: 78, max: 102, text: '你在冬日温泉山庄召集分散五洲的旧部重聚，百人举杯齐唱当年战歌，热泪盈眶！', fx: { mood: 15, vit: 2 }, kind: 'epic' },
    { min: 80, max: 106, text: '一场突如其来的风寒考验着高龄体魄，你在子孙悉心守护下再度硬朗走出房门！', fx: { vit: -2, mood: 4 }, kind: 'normal' },
    { min: 83, max: 112, text: '你亲手把一生收藏的珍稀黑胶与名表分赠给每位小辈，笑称：“好东西要在爱它的人手里发光。”', fx: { mood: 14, luck: 2 }, kind: 'good' },
    { min: 86, max: 118, text: '海风轻拂满头银丝，你遥望落日熔金，心中只剩下一句评语：这一世，爽透了！', fx: { mood: 15, vit: 1 }, kind: 'epic' },
    // +16 TRACK-EXCLUSIVE TWILIGHT SAGAS (4 EACH FOR INDIE/MOGUL/ARTIST/HEARTH)
    { min: 70, max: 95, reqTrack: 'indie', text: '【独游】全球游戏盛典以你的名字设立终身创意大奖，第一届得主含泪说自己是玩着你的游戏长大的！', fx: { charm: 4, luck: 3, mood: 16 }, kind: 'secret' },
    { min: 74, max: 100, reqTrack: 'indie', text: '【独游】七十多岁你还和重孙联机速通自己当年设计的隐藏 Boss，一命无伤通关惊呆全家！', fx: { iq: 2, mood: 14, vit: 2 }, kind: 'epic' },
    { min: 78, max: 105, reqTrack: 'indie', text: '【独游】当年那个潮湿地下车库被玩家众筹买下改建成独立游戏圣殿博物馆，门前终年鲜花不断！', fx: { charm: 4, mood: 15, luck: 3 }, kind: 'secret' },
    { min: 82, max: 112, reqTrack: 'indie', text: '【独游】无数跨越半世纪的玩家在虚拟星空为你点亮百万盏灯火，致敬永远的造梦宗师！', fx: { mood: 18, luck: 4 }, kind: 'secret' },
    { min: 70, max: 95, reqTrack: 'mogul', text: '【财阀】国际财经峰会为你举办致敬晚宴，三代商业巨头齐聚台下只为听你最后一次预判周期！', fx: { wealth: 4, charm: 4, mood: 15 }, kind: 'secret' },
    { min: 74, max: 100, reqTrack: 'mogul', text: '【财阀】你亲手签署的百年永续慈善信托正式生效，每年滋养上万名寒门天才逆天改命！', fx: { luck: 5, mood: 16, charm: 3 }, kind: 'secret' },
    { min: 78, max: 105, reqTrack: 'mogul', text: '【财阀】地标摩天双塔在你的八十大寿夜齐齐亮起金色贺词，半座金融城为你彻夜沸腾！', fx: { charm: 4, wealth: 3, mood: 15 }, kind: 'epic' },
    { min: 82, max: 112, reqTrack: 'mogul', text: '【财阀】史学家在《百年商业史》卷首只写了一句话：“那半个世纪，几乎全按他的剧本在走。”', fx: { iq: 3, charm: 4, mood: 16 }, kind: 'secret' },
    { min: 70, max: 95, reqTrack: 'artist', text: '【顶流】你执导的经典影史修复版重映依旧场场爆满，新世代影迷走出影院纷纷热泪致敬！', fx: { charm: 4, mood: 16, luck: 3 }, kind: 'secret' },
    { min: 74, max: 100, reqTrack: 'artist', text: '【顶流】国家艺术殿堂将你的导演椅与手写分镜本永久封存展出，称为百年视觉美学巅峰！', fx: { charm: 5, iq: 2, mood: 15 }, kind: 'secret' },
    { min: 78, max: 105, reqTrack: 'artist', text: '【顶流】八旬高龄你随手用手机拍下一段海边日落微电影，一夜斩获全球三千万次泪目转发！', fx: { charm: 4, mood: 15, vit: 1 }, kind: 'epic' },
    { min: 82, max: 112, reqTrack: 'artist', text: '【顶流】星光大道尽头为你亮起永恒金色铭牌，你的光影传奇将在胶片与星河里永生不朽！', fx: { charm: 5, luck: 4, mood: 18 }, kind: 'secret' },
    { min: 70, max: 95, reqTrack: 'hearth', text: '【食神】老街深夜食神馆迎来五十周年庆，曾在这吃过热面的三代食客排满整条青石街为你贺寿！', fx: { mood: 18, charm: 3, luck: 3 }, kind: 'secret' },
    { min: 74, max: 100, reqTrack: 'hearth', text: '【食神】你偶尔兴起亲自下厨熬一锅头道老鸭汤，香气飘出半条街，连海外美食家都专机赶来！', fx: { vit: 3, mood: 15, charm: 3 }, kind: 'epic' },
    { min: 78, max: 105, reqTrack: 'hearth', text: '【食神】你创立的“深夜暖胃基金”已为百万漂泊打工人送出免费热饭，被市民尊称为人间活菩萨！', fx: { luck: 5, mood: 16, vit: 2 }, kind: 'secret' },
    { min: 82, max: 112, reqTrack: 'hearth', text: '【食神】岁暮炊烟袅袅升起，你笑着擦亮那口用了一辈子的铁锅，把最滚烫的人间烟火留给世界！', fx: { mood: 18, vit: 2 }, kind: 'secret' }
  ];

  // 24 Base Collectible Endings (exact IDs & tiers!)
  var ENDINGS = [
    { id: 'e_sword_sovereign', name: '万古剑尊 · 羽化飞升', tier: 'SSR', stamp: '万古剑尊', epitaph: '一剑破九霄，凡胎化青莲。世间百年不过弹指，唯有剑意长存天穹。', hint: '觉醒修仙灵根并于99岁渡劫飞升' },
    { id: 'e_star_captain', name: '星海领航员 · 文明先驱', tier: 'SSR', stamp: '星海先驱', epitaph: '你替八十亿人推开了太阳系的大门，从此银河的每一颗星都有了坐标。', hint: '开启星际远征线并亲自率领启明星号首航' },
    { id: 'e_earth_immortal', name: '白衣散仙 · 红尘护道', tier: 'SSR', stamp: '人间剑仙', epitaph: '不羡九天玉宇，独恋人间烟火。青莲剑光暗护山河三百年。', hint: '修仙线选择散去半身修为护佑人间' },
    { id: 'e_mars_founder', name: '火星城邦之父', tier: 'SSR', stamp: '星际筑城', epitaph: '你在赤红荒漠种下第一片麦田与森林，让人类拥有了第二颗蓝星。', hint: '星海线选择主持火星生态穹顶建城' },
    { id: 'e_indie_godfather', name: '独游教父 · 造梦宗师', tier: 'SSR', stamp: '独游教父', epitaph: '从潮湿车库出发，用热爱铸出传世大作，你的世界住进了亿万人的青春。', hint: '走独游封神线并坚持独立做出代表作与收官大作' },
    { id: 'e_century_mogul', name: '世纪传奇巨擘', tier: 'SSR', stamp: '世纪巨擘', epitaph: '历经数轮周期起伏仍立潮头，左手执掌庞大商业版图，右手点亮时代星火。', hint: '资本财阀线家境登顶且完成收官传奇或坚持独立' },
    { id: 'e_sect_founder', name: '青莲开山祖师', tier: 'S', stamp: '开山宗师', epitaph: '一剑开宗，授艺三千，千年之后群山之巅仍回荡你的剑诀。', hint: '修仙线选择开宗立派传道千秋' },
    { id: 'e_earth_savior', name: '无限能源先知', tier: 'S', stamp: '世纪勋章', epitaph: '把改变世界的钥匙无偿交还给全人类，你让蔚蓝星球重获新生。', hint: '星海线选择公开无限清洁能源' },
    { id: 'e_cinema_legend', name: '光影传奇大师', tier: 'S', stamp: '殿堂大师', epitaph: '你的镜头定格了整整一个时代的悲欢，谢幕时掌声穿越了半个世纪。', hint: '走顶流巨星线并达到高颜值与高声望' },
    { id: 'e_michelin_hearth', name: '人间烟火食神', tier: 'S', stamp: '人间食神', epitaph: '一碗热汤治愈万千深夜归人，你用最朴素的灶火摘下了世界的星辰。', hint: '走食神烟火线并觉醒食神味蕾或打造理想小馆' },
    { id: 'e_patron_saint', name: '时代引路人 · 桃李天下', tier: 'S', stamp: '时代灯塔', epitaph: '自己淋过雨，便为整整一代追梦者撑起晴空。', hint: '设立青年创作者基金或乡村图书馆功德圆满' },
    { id: 'e_stealth_billionaire', name: '海岛隐形首富', tier: 'S', stamp: '隐形首富', epitaph: '九位数套现后彻底消失在聚光灯外，在私人海湾吹风垂钓，笑看风云。', hint: '42岁套现落袋且家境极高' },
    { id: 'e_aurora_love', name: '百年好合 · 极光之约', tier: 'S', stamp: '人间圆满', epitaph: '从天台那瓶冰汽水走到南极极光下，最奢侈的传奇，是陪一个人慢慢变老。', hint: '缔结挚爱并携手走完极光心愿清单' },
    { id: 'e_tech_unicorn', name: '科技独角兽创始人', tier: 'A', stamp: '科技先锋', epitaph: '一行行代码改写了千万人的日常，你把曾经的狂想变成了新世界的常识。', hint: '独游封神线高智力高财富收官' },
    { id: 'e_memoir_icon', name: '滚烫人间记录者', tier: 'A', stamp: '传世作家', epitaph: '把一生的跌撞与微光写成书，替后来者点亮了无数个迷茫的深夜。', hint: '晚年出版爆款自传或科幻童话' },
    { id: 'e_centenarian', name: '百岁松鹤长寿翁', tier: 'A', stamp: '百岁福星', epitaph: '活过整整一个世纪的风云变幻，笑到最后的人，才是真正的赢家。', hint: '自然寿命突破 98 岁' },
    { id: 'e_slacker_immortal', name: '绝世摸鱼仙人', tier: 'A', stamp: '摸鱼仙人', epitaph: '一生零内耗、零过劳，该赚的钱一分没少，该睡的觉一秒没缺，堪称职场哲学天花板。', hint: '携带带薪摸鱼宗师且保持极高心境走完一生' },
    { id: 'e_cat_emperor', name: '万猫护驾铲屎官', tier: 'A', stamp: '猫界教皇', epitaph: '半生攒下的积蓄建起猫猫天堂庄园，离世时三百只圆滚滚的毛孩子集体送行。', hint: '携带万猫朝拜体质并幸福终老' },
    { id: 'e_street_sage', name: '街头扫地僧老顽童', tier: 'B', stamp: '江湖顽童', epitaph: '公园象棋不败传说、夜宵摊首席食客，这辈子活得比谁都痛快敞亮。', hint: '66岁或72岁选择成为街头老顽童' },
    { id: 'e_peaceful_hearth', name: '平淡是真 · 暖灯人间', tier: 'B', stamp: '岁月静好', epitaph: '没有惊天动地的热搜，却有三餐四季、良友三五、问心无愧的一生。', hint: '平安幸福走完 70 岁以上常规人生' },
    { id: 'e_rich_heir', name: '躺赢人生体验家', tier: 'B', stamp: '人间赢家', epitaph: '出生在终点线附近，又聪明地没把一手好牌打烂，主打一个松弛享福。', hint: '高家境轻松安稳度过一生' },
    { id: 'e_vivid_wanderer', name: '自由风行浪客', tier: 'B', stamp: '四海为家', epitaph: '你拒绝被任何标签框住，把整颗地球活成了一场说走就走的游乐园。', hint: '完成房车长旅或坚守自由心境游历世界' },
    { id: 'e_koi_restart', name: '锦鲤早醒 · 速通重开', tier: 'C', stamp: '速通重开', epitaph: '这一世体验卡不小心按了倍速，好在逆天封神录无限续杯，下一世必拿SSR！', hint: '45岁前因体质过低提前落幕' },
    { id: 'e_ordinary_spark', name: '微光凡人 · 亦是传奇', tier: 'B', stamp: '人间烟火', epitaph: '每个认真活过每一天的普通人，在宇宙深处都闪过独一无二的光。', hint: '完成任意一次普通人生体验' }
  ];

  // 82 Punchy Shuangwen Fillers (14 per era + 12 track fillers; +12 secret fillers in dynasty-data = 94 total!)
  var FILLER_POOL = [
    // --- CHILDHOOD (0-12): 14 FILLERS ---
    { min: 0, max: 12, text: '你在旧书摊一角翻出半本残缺兵法图解，看得津津有味，连老板都夸你眼神有股狠劲。', fx: { iq: 1, mood: 3 }, kind: 'normal' },
    { min: 0, max: 12, text: '过年收了一叠红彤彤的压岁钱，你当场记账存进秘密铁盒，发誓攒够第一桶启动资金。', fx: { wealth: 1, mood: 3 }, kind: 'normal' },
    { min: 0, max: 12, text: '第一次松手骑上两轮车冲下长坡，风灌满衣领那一刻，你觉得全城大街都是你的赛道。', fx: { vit: 1, mood: 4 }, kind: 'good' },
    { min: 0, max: 12, text: '你拿废纸箱和旧手电搭出一座双层秘密基地，整条弄堂的孩子都排队来听你发号施令。', fx: { iq: 1, charm: 1 }, kind: 'good' },
    { min: 0, max: 12, text: '夏夜雷雨断电，别的小孩吓哭，你却趴在窗台数闪电秒数测算风暴距离，胆气惊人。', fx: { iq: 1, mood: 4 }, kind: 'normal' },
    { min: 0, max: 12, text: '体育课跳远你一口气破了年级尘封五年的纪录，体育老师眼睛发亮直呼捡到宝。', fx: { vit: 1, mood: 4 }, kind: 'good' },
    { min: 0, max: 12, text: '你在院子里帮修车大爷递扳手顺手学了全套机械原理，回家顺手修好了漏水龙头。', fx: { iq: 1, vit: 1 }, kind: 'normal' },
    { min: 0, max: 12, text: '秋游登山你一路领跑登顶，回身拉起掉队的小伙伴，成了大家公认的“小队长”。', fx: { vit: 1, charm: 1 }, kind: 'good' },
    { min: 0, max: 12, text: '随手买张校门口盲抽贴纸竟开出万中无一的烫金隐藏款，围观同学全看呆了。', fx: { luck: 1, mood: 4 }, kind: 'good' },
    { min: 0, max: 12, text: '你在黑板报上画了一幅气势磅礴的星海飞舟，引得全校高年级学长专门下楼打卡。', fx: { charm: 1, mood: 4 }, kind: 'good' },
    { min: 0, max: 12, text: '期末全科满分拿走三好徽章，晚饭桌上连最严厉的长辈都为你竖起大拇指。', fx: { iq: 1, mood: 5 }, kind: 'good' },
    { min: 0, max: 12, text: '你在公园池塘边用一根竹竿钓起全场最大锦鲤，转手放生时竟觉得周身运气一清。', fx: { luck: 1, mood: 4 }, kind: 'normal' },
    { min: 0, max: 12, text: '寒假跟着长辈记年货流水账，一眼揪出供货商算错的三处猫腻，替家里省下一大笔钱。', fx: { wealth: 1, iq: 1 }, kind: 'good' },
    { min: 0, max: 12, text: '放学路过棋室偷师三盘残局，回去拿瓶盖摆阵复盘到深夜，脑海里隐约亮起谋略雏形。', fx: { iq: 1, luck: 1 }, kind: 'normal' },

    // --- YOUTH (13-22): 14 FILLERS ---
    { min: 13, max: 22, text: '晚自习停电十分钟，你带头点亮手电筒领唱燃曲，整层楼的少年热血瞬间被点爆！', fx: { charm: 1, mood: 5 }, kind: 'good' },
    { min: 13, max: 22, text: '操场逆风跑完五公里，大汗淋漓灌下冰水，你笃信这世上没有冲不破的绝境。', fx: { vit: 1, mood: 4 }, kind: 'normal' },
    { min: 13, max: 22, text: '通宵啃完一本硬核底层专著，合上书时晨光微白，你看世界的维度瞬间高出一截。', fx: { iq: 1, mood: 3 }, kind: 'normal' },
    { min: 13, max: 22, text: '你在天台迎着晚风立下十年宏愿清单，每一条都狂得足以让旁人笑掉大牙。', fx: { mood: 5, luck: 1 }, kind: 'good' },
    { min: 13, max: 22, text: '课间随手解开黑板上悬赏一周的竞赛附加题，转身回座时全班爆发出惊叹掌声。', fx: { iq: 1, charm: 1 }, kind: 'good' },
    { min: 13, max: 22, text: '暑假自己做线上设计私单，既练就一身狠手艺，银行卡也悄悄多出五位数存款。', fx: { wealth: 1, iq: 1 }, kind: 'good' },
    { min: 13, max: 22, text: '和死党在深夜大排档聊商业、星辰与江湖，约定十年后一定要在顶峰相见。', fx: { mood: 5, charm: 1 }, kind: 'good' },
    { min: 13, max: 22, text: '你一口气把三年压箱底的错题与复盘整理成册，效率翻倍的同时顺带成了年级红人。', fx: { iq: 1, mood: 4 }, kind: 'normal' },
    { min: 13, max: 22, text: '校运会跳高你轻松越过横杆夺冠，镜头定格下你凌空俯视全场的飒爽身影。', fx: { vit: 1, charm: 1 }, kind: 'good' },
    { min: 13, max: 22, text: '你在校园二手群低收高卖限量教材，两周轻松赚够整学期咖啡钱和启动金。', fx: { wealth: 1, luck: 1 }, kind: 'good' },
    { min: 13, max: 22, text: '面对学长居高临下的指点，你淡定拿出实测数据反手拆解，赢得全场对手敬重。', fx: { iq: 1, charm: 1 }, kind: 'good' },
    { min: 13, max: 22, text: '雨夜在自习室听完一场世界大师公开课录像，胸中那团不甘平庸的野火越烧越旺。', fx: { iq: 1, mood: 4 }, kind: 'normal' },
    { min: 13, max: 22, text: '主动报名跨省调研队跑遍七座工业城，别人还在刷剧时你已摸清半个行业的脉搏。', fx: { vit: 1, iq: 1 }, kind: 'good' },
    { min: 13, max: 22, text: '抽空考下含金量最高的专业资格证，成绩单放进抽屉那一刻，你笑称底牌又厚了一寸。', fx: { iq: 1, wealth: 1 }, kind: 'good' },

    // --- CAREER (23-45): 14 GENERIC FILLERS ---
    { min: 23, max: 45, text: '攻克生死节点后去深夜面馆加一份双蛋霸王面，热汤入喉，明天继续横推全场！', fx: { mood: 4, vit: 1 }, kind: 'normal' },
    { min: 23, max: 45, text: '老友跨城赴约碰杯至凌晨三点，谈笑间拍板敲定一桩互利共赢的新布局。', fx: { mood: 6, luck: 1 }, kind: 'good' },
    { min: 23, max: 45, text: '你铁腕复盘三年账本，果断斩断三项消耗精力的烂尾杂事，战力瞬间飙升。', fx: { iq: 1, wealth: 1, mood: 4 }, kind: 'good' },
    { min: 23, max: 45, text: '周会上对手阴阳怪气挑刺，你甩出同比增长三倍的硬核战报，全场瞬间鸦雀无声！', fx: { charm: 1, wealth: 1, mood: 5 }, kind: 'good' },
    { min: 23, max: 45, text: '周五下班直接买票飞往海岛吹两天海风，周一满血归来一举签下年度大单。', fx: { mood: 6, vit: 1 }, kind: 'good' },
    { min: 23, max: 45, text: '清晨六点健身房挥汗如雨，看着镜中锐利挺拔的自己，深感自律才是最稳的挂。', fx: { vit: 2, mood: 3 }, kind: 'good' },
    { min: 23, max: 45, text: '你悄悄升级了一整套资产配置方案，睡梦中被动红利也在源源不断滚雪球。', fx: { wealth: 2, mood: 3 }, kind: 'good' },
    { min: 23, max: 45, text: '在一场冷门沙龙结识了一位顶尖技术鬼才，三杯茶聊完便拉对方加入了你的核心阵营。', fx: { luck: 1, iq: 1, mood: 4 }, kind: 'good' },
    { min: 23, max: 45, text: '对手高薪挖你的得力副手，对方反手把聊天记录发给你：“老大，我只跟着你打天下！”', fx: { charm: 1, mood: 6 }, kind: 'good' },
    { min: 23, max: 45, text: '熬过一场惨烈价格战后你发现，同行倒了一半，剩下的优质客户全涌进了你的门。', fx: { wealth: 2, luck: 1 }, kind: 'good' },
    { min: 23, max: 45, text: '你给团队全员发了超预期季度分红，士气直接拉满，下月交付速度破了全行业纪录！', fx: { charm: 1, wealth: 1, mood: 5 }, kind: 'good' },
    { min: 23, max: 45, text: '深夜推演行业未来五年版图，你在白板上圈出三块无人区，嘴角露出猎手般的微笑。', fx: { iq: 2, mood: 3 }, kind: 'normal' },
    { min: 23, max: 45, text: '受邀为母校校友会做闭门分享，台下昔日学霸如今纷纷掏出名片求你指点迷津。', fx: { charm: 2, mood: 5 }, kind: 'good' },
    { min: 23, max: 45, text: '你用周末系统打通了供应链最后一块短板，利润率凭空多出八个百分点，爽度拉满。', fx: { wealth: 2, iq: 1 }, kind: 'good' },

    // --- PEAK (46-69): 14 GENERIC FILLERS ---
    { min: 46, max: 69, text: '云海露台独酌品茗，看着手中稳步扩张的传奇版图，心中豪情丝毫不减当年。', fx: { mood: 6, charm: 1 }, kind: 'good' },
    { min: 46, max: 69, text: '把半生破局心法整理成闭门公开课，一夜帮上万年轻人打通任督二脉，声望飙升。', fx: { luck: 2, mood: 6 }, kind: 'good' },
    { min: 46, max: 69, text: '和生死老友驾车穿越雪山日照金山，举杯敬半生刀光剑影，痛快无比！', fx: { vit: 1, mood: 7 }, kind: 'good' },
    { min: 46, max: 69, text: '你在国际私人晚宴上随口一句行业判断，次日竟让两支蓝筹巨头股票应声大涨！', fx: { wealth: 2, charm: 1 }, kind: 'good' },
    { min: 46, max: 69, text: '重拾年轻时热爱的乐器与马术，五十岁照样活出令少年羡慕的潇洒风采。', fx: { vit: 1, charm: 1, mood: 5 }, kind: 'good' },
    { min: 46, max: 69, text: '匿名给家乡医院捐了一整套尖端影像设备，不留姓名只留一份荡气回肠的功德。', fx: { luck: 2, mood: 6 }, kind: 'good' },
    { min: 46, max: 69, text: '亲手带出的三位徒弟全部跻身行业百强榜，媒体惊呼你一手缔造了“最强黄埔系”。', fx: { charm: 2, mood: 6 }, kind: 'good' },
    { min: 46, max: 69, text: '闲来无事给海外家族信托微调仓位，轻描淡写又赚出一栋海景别墅的年化收益。', fx: { wealth: 2, iq: 1 }, kind: 'good' },
    { min: 46, max: 69, text: '秋夜在庄园设宴款待旧部与新锐，杯盏交错间，半个行业的风向在你院子里定调。', fx: { charm: 1, luck: 1, mood: 6 }, kind: 'good' },
    { min: 46, max: 69, text: '你定制了一套精密体检与古法养生计划，精力旺盛得连三十岁助理都自愧不如。', fx: { vit: 2, mood: 4 }, kind: 'good' },
    { min: 46, max: 69, text: '翻看二十年前的创业旧账本，当年觉得天塌下来的危机，如今看来不过是登顶垫脚石。', fx: { mood: 6, iq: 1 }, kind: 'normal' },
    { min: 46, max: 69, text: '你以顾问身份出面调停两家巨头世纪官司，三小时握手言和，双倍顾问费直接入账！', fx: { wealth: 2, luck: 1 }, kind: 'good' },
    { min: 46, max: 69, text: '飞往阿尔卑斯小镇闭关读完三十本史书，归来时眉宇间多了一份镇世宗师的从容。', fx: { iq: 2, mood: 5 }, kind: 'good' },
    { min: 46, max: 69, text: '在老街偶遇当年帮过你的面馆老板，悄悄买下整排商铺免租十年，快意报恩。', fx: { luck: 2, mood: 7 }, kind: 'good' },

    // --- TWILIGHT (70-200): 14 GENERIC FILLERS ---
    { min: 70, max: 200, text: '清晨在观海露台修剪古松盆景，随手翻看百年荣誉勋章册，每一页皆是酣畅传奇。', fx: { mood: 6 }, kind: 'good' },
    { min: 70, max: 200, text: '收到海外门生寄来的明前极品新茶与战报长信，泡开一壶，满室皆是薪火余香。', fx: { mood: 6, vit: 1 }, kind: 'good' },
    { min: 70, max: 200, text: '傍晚沿着海堤负手漫步，路人频频行注目礼，你含笑颔首尽显一代宗师气度。', fx: { mood: 5, vit: 1 }, kind: 'good' },
    { min: 70, max: 200, text: '昔日商战死对头拎着老酒登门求和，两位白发大佬复盘当年过招，笑声震落满院树叶。', fx: { mood: 7, charm: 1 }, kind: 'good' },
    { min: 70, max: 200, text: '亲手给满堂儿孙烧了一桌镇宅拿手菜，看小辈抢光最后一口汤，心里满是骄傲暖意。', fx: { mood: 6, charm: 1 }, kind: 'good' },
    { min: 70, max: 200, text: '雨夜在书房听黑胶交响配一盏鎏金台灯，一笔写就家训新篇，风骨气势丝毫不减。', fx: { mood: 6, iq: 1 }, kind: 'normal' },
    { min: 70, max: 200, text: '你的传奇故事被拍成年度高分剧集热播全网，年轻人刷弹幕直呼“活成这样太爽了”！', fx: { charm: 2, mood: 6 }, kind: 'good' },
    { min: 70, max: 200, text: '家族青年在棋盘前向你请教进退之道，你落下一子逆转乾坤，令满座后生叹服。', fx: { iq: 1, mood: 6 }, kind: 'good' },
    { min: 70, max: 200, text: '阳光正好，你带着老伴驾复古敞篷车沿着海岸公路巡游，浪漫得让路过情侣尖叫鼓掌！', fx: { mood: 7, vit: 1 }, kind: 'good' },
    { min: 70, max: 200, text: '清理书房时翻出年轻时被拒绝的十封旧信，笑着装裱挂墙：如今每家机构都奉你为座上宾。', fx: { mood: 6, luck: 1 }, kind: 'good' },
    { min: 70, max: 200, text: '清晨打完一套行云流水的养生拳，精气神足得连医生都笑称你至少还能再战二十年！', fx: { vit: 2, mood: 4 }, kind: 'good' },
    { min: 70, max: 200, text: '收到世界各地素未谋面读者的致敬贺卡，叠起来足有半人高，尽显一代传奇余晖。', fx: { luck: 1, mood: 6 }, kind: 'good' },
    { min: 70, max: 200, text: '你在家族晚宴上豪气宣布增设百年探索基金，鼓励后辈永不停下逆天改命的脚步。', fx: { luck: 2, mood: 6 }, kind: 'good' },
    { min: 70, max: 200, text: '夜深观星，万家灯火倒映在你清亮双眸中，百年一梦纵横四海，唯余无尽畅快！', fx: { mood: 7 }, kind: 'normal' },

    // --- REGULAR + SECRET TRACK FILLERS (12) ---
    { min: 23, max: 75, reqTrack: 'indie', text: '【独游】你在凌晨三点改完最后一帧打击特效，试玩一瞬手柄震感封神，通宵值了！', fx: { iq: 1, mood: 5 }, kind: 'good' },
    { min: 23, max: 75, reqTrack: 'indie', text: '【独游】玩家自发给你寄来手绘角色挂画与两百页设定考据，满墙热爱燃爆工作室！', fx: { charm: 1, mood: 6 }, kind: 'good' },
    { min: 23, max: 75, reqTrack: 'mogul', text: '【财阀】私人飞机掠过金融城上空，你在云端敲定跨洲并购条款，尽掌资本风云。', fx: { wealth: 2, mood: 5 }, kind: 'good' },
    { min: 23, max: 75, reqTrack: 'mogul', text: '【财阀】早盘十分钟精准嗅出风向调仓，午休前已稳稳落袋别人十年的薪水。', fx: { wealth: 2, iq: 1 }, kind: 'good' },
    { min: 23, max: 75, reqTrack: 'artist', text: '【顶流】你在红毯压轴亮相，快门闪烁如银河倾泻，生图十分钟横扫热搜榜首！', fx: { charm: 2, mood: 5 }, kind: 'good' },
    { min: 23, max: 75, reqTrack: 'artist', text: '【顶流】在剪辑室磨完最后一个长镜头，配乐响起那一秒连资深制片都起了一身鸡皮疙瘩。', fx: { charm: 1, iq: 1, mood: 5 }, kind: 'good' },
    { min: 23, max: 75, reqTrack: 'hearth', text: '【食神】凌晨四点亲自去码头挑最新鲜的海货，好食材入锅那一刻满街飘香！', fx: { vit: 1, mood: 6 }, kind: 'good' },
    { min: 23, max: 75, reqTrack: 'hearth', text: '【食神】深夜小馆预约已经排到三个月后，你依旧笑着给加班晚归的老客留了一碗热汤。', fx: { wealth: 1, mood: 6, charm: 1 }, kind: 'good' },
    { min: 30, max: 200, reqTrack: 'xianxia', text: '【修仙】清晨在云海崖边吐纳朝霞，一道清气贯穿泥丸宫，凡尘杂念尽数化作虚无。', fx: { vit: 2, mood: 6 }, kind: 'secret' },
    { min: 30, max: 200, reqTrack: 'xianxia', text: '【修仙】偶入山间古市，以一枚自炼清灵玉佩换得古籍残篇，剑意更添三分空灵。', fx: { iq: 2, luck: 2 }, kind: 'good' },
    { min: 32, max: 120, reqTrack: 'cosmos', text: '【星海】在低重力观测舱记录木星大红斑风暴，宇宙的宏阔让你心境澄澈如镜。', fx: { iq: 2, mood: 6 }, kind: 'secret' },
    { min: 32, max: 120, reqTrack: 'cosmos', text: '【星海】收到地球小学生发来的星际画作，你把它们贴满了深空舰桥的观察窗边。', fx: { mood: 8, luck: 2 }, kind: 'good' }
  ];

  global.LIFE_CONTENT = {
    lang: 'cn',
    UI: UI,
    ERAS: ERAS,
    TALENTS: TALENTS,
    CHOICES: CHOICES,
    EVENTS: EVENTS,
    FILLER_POOL: FILLER_POOL,
    ENDINGS: ENDINGS
  };
})(window);
