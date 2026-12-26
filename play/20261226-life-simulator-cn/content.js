/* 逆天改命：开局三抽定百年 (Defy Fate) v4.3 — 中文旗舰级爽文抽卡叙事与因果内容库 (Pure ES5)
 * - 36 个实效天赋（白/蓝/紫/金彩SSR，零凑数，全员有数值/事件/隐藏支线实效）
 * - 6 大完整人生轨道：独游科技 / 资本豪门 / 艺文顶流 / 烟火治愈 / 隐藏修仙飞升 / 隐藏星际远征
 * - 16 场关键人生十字路口抉择（每场 3 选 1，含修仙/星海专属抉择，设长期因果标记）
 * - 80+ 鲜活年度与因果回调事件 + 多样化轮转日常池，杜绝连年复读
 * - 24 个可收集传奇结局图鉴
 */
(function (global) {
  'use strict';

  var UI = {
    series: '墨羽 · 逆天封神录',
    title: '逆天改命：开局三抽定百年',
    sub: '开局连抽三张天命神卡 · 凡人逆袭修仙飞升、商界称王、星海执剑',
    btnDaily: '今日争霸',
    btnFree: '逆天重开',
    btnCodex: '封神谱',
    btnMuteLabel: '静音',
    eraTitlePrologue: '逆天改命 · 开局三抽',
    eraSubPrologue: '连抽天命神卡 · 凡人逆袭修仙称霸',
    step1Title: '一、从十张天命神卡中锁定 3 张',
    step1Hint: '已锁 {n}/3 · SSR神卡解锁修仙/星海/乐圣/寻龙四大隐藏线',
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
    btnReincarnate: '携1神卡转世称霸',
    btnQuickRestart: '不服再战一世',
    inheritTitle: '轮回传承 · 锁选 1 张神卡带入下一世',
    inheritSkip: '空手转世，再赌新命',
    codexTitle: '封神族谱 · 传世卡库',
    codexTabEndings: '传奇结局 ({got}/{all})',
    codexTabTalents: '天命神卡 ({got}/{all})',
    codexLocked: '未解锁 · 探索对应人生轨迹即可点亮',
    codexClose: '关闭',
    rankTitle: '逆天改命 · 本周封神战力榜',
    rankMineLoading: '我的名次：查询中...',
    rankMineEmpty: '暂无本周上榜记录，完成一世自动计入',
    rankEmpty: '榜单虚位以待，成为本周第一位人生传奇！',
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
    { id: 'childhood', minAge: 0, maxAge: 12, name: '童年弄堂', sub: '蝉鸣与纸飞机的金色午后', img: './stage-childhood.webp', particle: 'motes' },
    { id: 'youth', minAge: 13, maxAge: 22, name: '青春霓虹', sub: '天台晚风与未写完的志愿表', img: './stage-youth.webp', particle: 'petals' },
    { id: 'career', minAge: 23, maxAge: 45, name: '都市风云', sub: '霓虹雨夜与破局冲锋的黄金年代', img: './stage-career.webp', particle: 'rain' },
    { id: 'peak', minAge: 46, maxAge: 69, name: '传奇巅峰', sub: '云海翻涌，当年伏笔尽数兑现', img: './stage-peak.webp', particle: 'gold' },
    { id: 'twilight', minAge: 70, maxAge: 999, name: '岁月归途', sub: '灯火可亲，星海与晚潮皆归平静', img: './stage-twilight.webp', particle: 'fireflies' }
  ];

  // 36 Collectible Talents ， EVERY talent has real mechanical & narrative impact!
  var TALENTS = [
    // --- SSR 天命 (7) ---
    { id: 'immortal_root', name: '青莲修仙灵根', rarity: 'ssr', desc: '28岁必遇仙缘，解锁隐藏「修仙渡劫线」，寿元突破150岁', fx: { vit: 2, luck: 3 }, flag: 'canXianxia' },
    { id: 'star_blood', name: '星海觉醒者', rarity: 'ssr', desc: '智力+4，31岁必遇深空密函，解锁隐藏「星际跃迁远征线」', fx: { iq: 4, luck: 2 }, flag: 'canCosmos' },
    { id: 'golden_koi', name: '天生红运锦鲤', rarity: 'ssr', desc: '气运+5，遭遇厄运时高概率逆转反赚气运与心境', fx: { luck: 5, mood: 10 }, flag: 'koiLuck' },
    { id: 'time_watch', name: '祖传时空怀表', rarity: 'ssr', desc: '关键危机可自动回溯一次免于早夭，并全属性+1', fx: { charm: 1, iq: 1, vit: 1, wealth: 1, luck: 2 }, flag: 'hasRevive' },
    { id: 'future_mem', name: '未来十年记忆', rarity: 'ssr', desc: '智力+3、家境+2，22岁后所有财富正收益额外提升50%', fx: { iq: 3, wealth: 2 }, flag: 'futureMem' },
    { id: 'indie_soul', name: '神作制作人之魂', rarity: 'ssr', desc: '智力+3、颜值+1，独游与创作线暴击率极高，易冲传世神作', fx: { iq: 3, charm: 1, mood: 8 }, flag: 'indieSoul' },
    { id: 'siheyuan', name: '祖传京城四合院', rarity: 'ssr', desc: '家境+6，出生即财务自由底气，不惧早年试错', fx: { wealth: 6, mood: 6 }, flag: 'richFamily' },

    // --- EPIC 珍品 (9) ---
    { id: 'code_saint', name: '代码圣体', rarity: 'epic', desc: '智力+3，通宵写代码不掉头发，极易触发科技爆发事件', fx: { iq: 3, vit: 1 }, flag: 'codeSaint' },
    { id: 'silver_tongue', name: '天选社交天花板', rarity: 'epic', desc: '颜值+3、气运+1，贵人运爆棚，谈融资与恋爱事半功倍', fx: { charm: 3, luck: 1 }, flag: 'socialKing' },
    { id: 'iron_body', name: '百毒不侵铁骨', rarity: 'epic', desc: '体质+4，几乎免疫重大疾病，稳步迈向百岁高寿', fx: { vit: 4 }, flag: 'ironBody' },
    { id: 'chef_blood', name: '中华食神味蕾', rarity: 'epic', desc: '心境+10、颜值+1，烟火美食线解锁三星殿堂与深夜传奇', fx: { charm: 1, vit: 1, luck: 1, mood: 10 }, flag: 'chefBlood' },
    { id: 'film_eye', name: '黄金镜头之眼', rarity: 'epic', desc: '颜值+2、智力+2，艺文导演线更易斩获国际电影大奖', fx: { charm: 2, iq: 2 }, flag: 'filmEye' },
    { id: 'cat_whisper', name: '万猫朝拜体质', rarity: 'epic', desc: '心境+14、气运+2，人生低谷总有毛孩子治愈拉回正轨', fx: { luck: 2, mood: 14 }, flag: 'catLord' },
    { id: 'phoenix_grit', name: '绝境反杀心脏', rarity: 'epic', desc: '每次跌入低谷心境不崩反涨，35岁后爆发力惊人', fx: { vit: 2, iq: 1, luck: 1 }, flag: 'phoenix' },
    { id: 'old_master', name: '隐世名师收徒', rarity: 'epic', desc: '14岁必遇隐世高人点拨，全维度成长提速', fx: { iq: 2, luck: 2 }, flag: 'hasMentor' },
    { id: 'childhood_bond', name: '青梅竹马契约', rarity: 'epic', desc: '童年绑定灵魂挚友，成年后可携手创业或白头偕老', fx: { charm: 2, mood: 10 }, flag: 'childhoodLove' },

    // --- RARE 良品 (10) ---
    { id: 'early_bird', name: '自律早睡星人', rarity: 'rare', desc: '体质+2、心境+6，中年不油腻不脱发', fx: { vit: 2, mood: 6 }, flag: 'earlyBird' },
    { id: 'polyglot', name: '八国语言天赋', rarity: 'rare', desc: '智力+2、颜值+1，海外留学与跨国机遇触发率提升', fx: { iq: 2, charm: 1 }, flag: 'polyglot' },
    { id: 'lucky_pen', name: '考神附体钢笔', rarity: 'rare', desc: '高考与关键竞标气运加成，稳过独木桥', fx: { iq: 1, luck: 2 }, flag: 'examGod' },
    { id: 'guitar_heart', name: '午夜民谣吉他手', rarity: 'rare', desc: '颜值+2、心境+6，青春期人气飙升，解锁音乐支线', fx: { charm: 2, mood: 6 }, flag: 'guitarist' },
    { id: 'minimalist', name: '低物欲极简主义', rarity: 'rare', desc: '家境+1、心境+8，攒钱极快，不容易陷入消费陷阱', fx: { wealth: 1, mood: 8 }, flag: 'minimalist' },
    { id: 'marathon', name: '山野长跑健将', rarity: 'rare', desc: '体质+3，精力充沛，熬得住所有长跑赛道', fx: { vit: 3 }, flag: 'runner' },
    { id: 'bookworm', name: '旧书店常客', rarity: 'rare', desc: '智力+2、心境+4，偶尔从旧书夹页里翻出命运线索', fx: { iq: 2, mood: 4 }, flag: 'bookworm' },
    { id: 'street_smart', name: '人间清醒嗅觉', rarity: 'rare', desc: '气运+2、智力+1，精准避开99%骗局与画饼老板', fx: { luck: 2, iq: 1 }, flag: 'streetSmart' },
    { id: 'coffee_alch', name: '手冲咖啡炼金术', rarity: 'rare', desc: '心境+6、颜值+1，创业熬夜效率提升，人脉圈加分', fx: { charm: 1, mood: 6 }, flag: 'coffeePro' },
    { id: 'slacker_zen', name: '带薪摸鱼宗师', rarity: 'rare', desc: '心境+12，高压职场从不内耗，可能解锁隐藏摸鱼结局', fx: { mood: 12, luck: 1 }, flag: 'slackerZen' },

    // --- COMMON 凡品 (10) ---
    { id: 'warm_smile', name: '治愈系笑眼', rarity: 'common', desc: '颜值+2，初次见面好感度天生高一截', fx: { charm: 2 } },
    { id: 'math_spark', name: '心算小能手', rarity: 'common', desc: '智力+2，从小对数字和账本敏锐', fx: { iq: 2 } },
    { id: 'big_appetite', name: '干饭第一名', rarity: 'common', desc: '体质+2、心境+4，一顿火锅能解决八成烦恼', fx: { vit: 2, mood: 4 } },
    { id: 'piggy_bank', name: '压岁钱守护者', rarity: 'common', desc: '家境+2，从小就懂得复利与攒第一桶金', fx: { wealth: 2 } },
    { id: 'four_leaf', name: '草坪四叶草', rarity: 'common', desc: '气运+2，出门赶公交总能踩点上车', fx: { luck: 2 } },
    { id: 'night_owl', name: '深夜灵感猫头鹰', rarity: 'common', desc: '智力+2、体质-1，凌晨两点的想法格外值钱', fx: { iq: 2, vit: -1, luck: 1 } },
    { id: 'sunny_kid', name: '乐观大心脏', rarity: 'common', desc: '心境+10，天塌下来先睡一觉再说', fx: { mood: 10 } },
    { id: 'neat_hand', name: '一手好字', rarity: 'common', desc: '颜值+1、智力+1，卷面与简历永远赏心悦目', fx: { charm: 1, iq: 1 } },
    { id: 'green_thumb', name: '阳台植物学家', rarity: 'common', desc: '体质+1、心境+6，养啥花开啥花', fx: { vit: 1, mood: 6 } },
    { id: 'bargain_pro', name: '菜场砍价王者', rarity: 'common', desc: '家境+1、气运+1，花最少的钱过最舒坦的日子', fx: { wealth: 1, luck: 1 } }
  ];

  // 18 Pivotal Interactive Crossroads Decisions (Age-triggered & Branch-triggered!)
  var CHOICES = [
    {
      id: 'c_age6',
      age: 6,
      title: '六岁那年夏天的橱窗',
      prompt: '放学路过老街拐角，你手里攥着攒了半年的二十块零花钱，橱窗里摆着三样让你挪不开眼的东西：',
      options: [
        {
          label: '买下那台二手复古游戏卡带',
          hint: '智力+2 · 埋下创造游戏的火种',
          fx: { iq: 2, mood: 6 },
          setFlag: 'playedRetro',
          log: '你把卡带抱在怀里跑回家，那天傍晚的像素光影，悄悄种下了一辈子的梦想。',
          kind: 'good'
        },
        {
          label: '买一盒水彩颜料和素描本',
          hint: '颜值+2 · 审美觉醒',
          fx: { charm: 2, mood: 6 },
          setFlag: 'lovedArt',
          log: '你在旧院石桌上画了一整个夏天的晚霞，连路过的美院老教授都驻足夸你有灵气。',
          kind: 'good'
        },
        {
          label: '去旧书摊淘一本泛黄线装古籍',
          hint: '气运+2 · 隐约藏着奇遇',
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
          log: '外婆把写了三十年的泛黄手抄菜谱交给你：“记住，火候到了，人心自然就暖了。”',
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
          hint: '智力+3 · 气运+1',
          fx: { iq: 3, luck: 1, mood: -2 },
          setFlag: 'olympiadStar',
          log: '你在无数个刷题的深夜把遗憾锻造成锋芒，最终以省一等奖提前拿到名校入场券。',
          kind: 'good'
        },
        {
          label: '拉上死党在操场弹唱一首原创曲',
          hint: '颜值+3 · 心境+8 · 艺文人气暴涨',
          fx: { charm: 3, mood: 8 },
          setFlag: 'campusIdol',
          log: '几百盏手机闪光灯在暮色操场一起亮起，那段手机录下的合唱悄悄在全网收获十万赞。',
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
          hint: '开启【独游与科技线】· 智力+3',
          fx: { iq: 3, mood: 4 },
          setTrack: 'indie',
          setFlag: 'csMajor',
          log: '你毫不犹豫写下计算机与游戏设计，录取通知书寄到那天，你觉得未来在指尖发烫。',
          kind: 'epic'
        },
        {
          label: '冲刺金融商学院，直奔资本浪潮',
          hint: '开启【资本与豪门线】· 家境+2 智力+2',
          fx: { wealth: 2, iq: 2 },
          setTrack: 'mogul',
          setFlag: 'bizMajor',
          log: '你一头扎进资本与商业世界，发誓要在三十岁前把命运的定价权握在自己手里。',
          kind: 'good'
        },
        {
          label: '追随热爱，奔赴电影与视觉艺术学院',
          hint: '开启【艺文与顶流线】· 颜值+3 心境+6',
          fx: { charm: 3, mood: 6 },
          setTrack: 'artist',
          setFlag: 'artMajor',
          log: '所有人都劝你选稳妥专业，可你背起相机走进了造梦者的殿堂。',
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
          hint: '高风险高回报 · 独游神作线核心起点',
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
          log: '凌晨两点写字楼的玻璃幕墙映出你疲惫却发亮的眼睛，你的银行卡余额开始指数级起跳。',
          kind: 'good'
        },
        {
          label: '带着三万积蓄，去大理和沿海开一间治愈小馆',
          hint: '切换【烟火与治愈线】· 心境+14 体质+2',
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
      title: '二十六岁 · 深夜未眠的决定',
      prompt: '行业突然迎来剧烈洗牌，你手里攥着一笔来之不易的积蓄与一次稀缺机会：',
      options: [
        {
          label: '梭哈压注 AI 与新一代交互浪潮',
          hint: '气运/智力检定 · 成了直接跃阶',
          fx: { iq: 2, luck: 2, wealth: 3 },
          setFlag: 'betWave',
          log: '当大多数人还在观望嘲笑时，你连夜把全部精力押进了风口最中央。',
          kind: 'epic'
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
          log: '你在异国凌晨的实验室与酒馆里结识了一群未来改变世界的怪才，格局彻底打开。',
          kind: 'good'
        }
      ]
    },
    // --- SECRET XIANXIA AWAKENING AT AGE 28 (if canXianxia or oldScroll + luck >= 10) ---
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
          log: '你克制住了玄幻冲动，拍出的《云深不知处》播放破亿，成了当年最出圈的视觉封神作。',
          kind: 'epic'
        }
      ]
    },
    // --- SECRET COSMOS AWAKENING AT AGE 31 (if canCosmos or iq >= 14) ---
    {
      id: 'c_secret_cosmos',
      age: 31,
      bypassIfFlag: 'canCosmos',
      reqTrackNotList: ['xianxia', 'symphony', 'archaeo'],
      minIq: 13,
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
          label: '把底层算法开源，独自创办民用AI独角兽',
          hint: '家境+5 · 智力+2 · 商业帝国起飞',
          fx: { wealth: 5, iq: 2, mood: 6 },
          setTrack: 'indie',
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
      title: '三十四岁 · 中年暗礁与破局豪赌',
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
          label: '精准逆向抄底核心资产，完成阶层跨越',
          hint: '家境+5 · 气运+2',
          fx: { wealth: 5, luck: 2 },
          setFlag: 'bottomFisher',
          log: '在别人最恐慌抛售的那个清晨，你冷静按下买入键，三年后这笔筹码翻了整整十二倍。',
          kind: 'epic'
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
      prompt: '行业巨头开出一份天价收购协议，签下它你立刻套现九位数彻底退休，但你的品牌将从此改姓：',
      options: [
        {
          label: '拒绝收购！坚持独立，做属于自己的百年传奇',
          hint: '气运+3 · 心境+10 · 冲击最高传奇结局',
          fx: { luck: 3, mood: 10, iq: 2 },
          setFlag: 'stayedIndependent',
          log: '你把九位数支票推回桌对面，笑着说：“有些热爱，不标价。”全场掌声雷动。',
          kind: 'epic'
        },
        {
          label: '干脆套现落袋为安！买下一座海岛与半条商业街',
          hint: '家境+7 · 心境+12 · 隐形富豪自由',
          fx: { wealth: 7, mood: 12, vit: 2 },
          setFlag: 'cashedOut',
          log: '签完字的第二天你关掉所有工作群，在私人露台吹着海风喝冰美式，从此只为自己而活。',
          kind: 'epic'
        },
        {
          label: '只卖部分股权，拿出半数奖金设立青年创作者基金',
          hint: '颜值+2 · 气运+4 · 家境+3 · 桃李满天下',
          fx: { charm: 2, luck: 4, wealth: 3, mood: 10 },
          setFlag: 'patronLegend',
          log: '你的基金扶植了上百位无名天才，十年后半个行业的领军人物都尊称你一声“引路人”。',
          kind: 'epic'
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
          label: '向终极巅峰再冲一次，造出载入史册的收官之作',
          hint: '智力+3 · 气运+3 · 冲击SSR传世评级',
          fx: { iq: 3, luck: 3, vit: -1, mood: 8 },
          setFlag: 'finalMagnumOpus',
          log: '鬓角已生微霜，眼神却比二十岁更炽热。你关起门，写下人生最荡气回肠的终章。',
          kind: 'epic'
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
          label: '环游世界做公益义诊与乡村美育图书馆',
          hint: '气运+5 · 心境+14 · 功德无量',
          fx: { luck: 5, mood: 14, vit: 2 },
          setFlag: 'philanthropist',
          log: '八十八座山间图书馆亮起暖黄灯光，孩子们在扉页上写下你的名字，像写下星辰。',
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
          log: '书在全网卖爆三百万册，无数迷茫的年轻人在书评区留言：“谢谢你让我敢再赌一次热爱。”',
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
          label: '引灵脉入体冲刺元婴大境，奠基渡劫根骨',
          hint: '体质+5 · 气运+3 · 渡劫胜算大增',
          fx: { vit: 5, luck: 3, mood: 10 },
          setFlag: 'goldenCorePeak',
          log: '灵脉化作青玉星河灌顶而下，你的本命剑发出龙吟清啸，元婴初成！',
          kind: 'secret'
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
          hint: '体质/气运检定 · 冲击隐藏SSR【万古剑尊】',
          fx: { vit: 4, luck: 5, mood: 15 },
          setFlag: 'ascendedImmortal',
          log: '一剑破万劫！九霄雷云化作漫天金莲，你在世人仰望中御剑凌空，一步踏入永恒仙界！',
          kind: 'secret'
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
          hint: '智力/气运检定 · 冲击隐藏SSR【星海领航员】',
          fx: { iq: 5, luck: 5, mood: 18 },
          setFlag: 'starshipCaptain',
          log: '“曲率引擎全功率启动！”星辰在舷窗外拉成绚烂光丝，你的名字永刻人类星际元年第一页！',
          kind: 'secret'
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

  // Rich Event Pools (Childhood, Youth, Career, Peak, Twilight, plus Causal Callbacks & Branch Events!)
  var EVENTS = [
    // --- CHILDHOOD (0–12) ---
    { min: 1, max: 3, text: '周岁抓周那天，你爬过金元宝和毛笔，一把抓住了发光的机械怀表，全场长辈啧啧称奇。', fx: { luck: 1, iq: 1 }, kind: 'good' },
    { min: 1, max: 4, text: '你在老院子里追着一只大橘猫满地爬，摔了三跤却笑得咯咯响，莫名解锁了猫缘。', fx: { vit: 1, mood: 4 }, kind: 'normal' },
    { min: 2, max: 5, reqFlag: 'richFamily', text: '爸妈带你逛遍世界各地美术馆，五岁那年你已经能认出莫奈和梵高的笔触。', fx: { charm: 1, iq: 1, wealth: 1 }, kind: 'good' },
    { min: 3, max: 7, text: '盛夏停电的夜晚，一家人在屋顶摇着蒲扇啃冰镇西瓜，你看清了人生第一条银河。', fx: { mood: 6, vit: 1 }, kind: 'good' },
    { min: 4, max: 8, text: '幼儿园才艺汇演，你临时忘词改成了即兴脱口秀，反而笑翻全场拿了第一名小红花。', fx: { charm: 2, mood: 5 }, kind: 'good' },
    { min: 5, max: 9, text: '发高烧连着三天迷迷糊糊，好在喝完外婆熬的雪梨汤奇迹般退了烧，还长高了两厘米。', fx: { vit: -1, mood: 2 }, kind: 'bad' },
    { min: 7, max: 11, reqFlag: 'playedRetro', text: '你把旧卡带里的隐藏关卡全部通关，开始拿方格本自己画地图和机关，同桌天天排队玩。', fx: { iq: 2, mood: 5 }, kind: 'good' },
    { min: 7, max: 11, reqFlag: 'lovedArt', text: '你的水彩画《雨后小巷》意外获了全国少儿金奖，挂在市美术馆门口整整一个月。', fx: { charm: 2, luck: 1, mood: 6 }, kind: 'epic' },
    { min: 7, max: 11, reqFlag: 'childhoodLove', text: '青梅竹马把最爱吃的草莓糖塞进你文具盒，留了张歪歪扭扭的纸条：“以后我罩着你。”', fx: { mood: 8, charm: 1 }, kind: 'good' },
    { min: 8, max: 12, text: '偷偷把家里旧闹钟拆成三十个零件又奇迹般装了回去，不仅走时更准，还多出两颗螺丝。', fx: { iq: 2 }, kind: 'normal' },
    { min: 8, max: 12, text: '放学暴雨没带伞，你在屋檐下偶遇一只淋湿的流浪小橘猫，把半块面包分给了它。', fx: { luck: 1, mood: 5 }, kind: 'good' },
    { min: 9, max: 12, reqFlag: 'catLord', text: '小区里七只流浪猫每天放学排成一列护送你回家，你被封为全街区“猫司令”。', fx: { charm: 1, mood: 8, luck: 1 }, kind: 'epic' },
    { min: 9, max: 12, text: '小学运动会 400 米接力最后一棒，你咬牙连超三人冲线，嗓子喊哑却开心了一整个月。', fx: { vit: 2, mood: 6 }, kind: 'good' },

    // --- YOUTH (13–22) ---
    { min: 13, max: 17, reqFlag: 'hasMentor', text: '在老茶馆遇到一位隐世老前辈，他见你眼神清亮，破例每周末点拨你思维与格局。', fx: { iq: 3, luck: 2, mood: 6 }, kind: 'epic' },
    { min: 13, max: 17, reqFlag: 'guitarist', text: '你在晚自习后的走廊轻拨吉他，整个楼层的窗户悄悄打开，成了青春最温柔的记忆。', fx: { charm: 2, mood: 7 }, kind: 'good' },
    { min: 13, max: 17, text: '熬夜躲在被窝打手电看小说被班主任抓个正着，罚写两千字检讨反而练出了惊人文采。', fx: { iq: 1, vit: -1, mood: 3 }, kind: 'normal' },
    { min: 14, max: 17, reqFlag: 'teenCoder', text: '你写的校园课表小程序被全校三千名师生疯传，隔壁学校教导主任亲自找你买授权。', fx: { iq: 2, wealth: 2, mood: 6 }, kind: 'epic' },
    { min: 14, max: 17, text: '叛逆期和家里大吵一架，独自骑车绕城二十公里看日出，回家桌上放着一碗温热的排骨面。', fx: { vit: 1, mood: 5 }, kind: 'normal' },
    { min: 15, max: 18, reqFlag: 'examGod', text: '模拟考前随手押中的三道大题竟然全出现在真题卷上，全班把你供奉为人形锦鲤！', fx: { iq: 2, luck: 2, mood: 8 }, kind: 'epic' },
    { min: 16, max: 19, reqFlag: 'koiLuck', text: '买饮料随手扫瓶盖竟中了当年唯一一台顶配笔记本大奖，路人纷纷过来沾喜气。', fx: { wealth: 2, luck: 2, mood: 8 }, kind: 'epic' },
    { min: 18, max: 21, reqFlag: 'youthPromise', text: '大一深秋，当年在天台碰过汽水瓶的人真的带着两条围巾出现在你宿舍楼下，笑得像光。', fx: { mood: 12, charm: 2 }, kind: 'epic' },
    { min: 19, max: 22, reqFlag: 'csMajor', text: '你在 48 小时极限游戏创作赛中带队通宵肝出神级原型，一举拿下全国最佳设计金奖！', fx: { iq: 3, charm: 1, wealth: 2, mood: 8 }, kind: 'epic' },
    { min: 19, max: 22, reqFlag: 'bizMajor', text: '你拿压岁钱和奖学金在校园做了个小闭环生意，大三还没毕业就赚到了人生第一个二十万。', fx: { wealth: 3, iq: 1, mood: 6 }, kind: 'epic' },
    { min: 19, max: 22, reqFlag: 'artMajor', text: '你用一台老二手单反拍出的五分钟短片意外入围青年电影展，评委直呼“天生电影感”。', fx: { charm: 3, luck: 2, mood: 8 }, kind: 'epic' },
    { min: 19, max: 22, text: '大学军训晒黑三个色号，却在拉歌晚会上结识了一辈子能借十万块不打欠条的过命死党。', fx: { vit: 2, mood: 6, luck: 1 }, kind: 'good' },
    { min: 19, max: 22, reqFlag: 'bookworm', text: '在图书馆顶层角落翻到一本绝版手札，里面前人批注的三句话让你瞬间打通认知任督二脉。', fx: { iq: 2, luck: 1, mood: 4 }, kind: 'good' },
    { min: 20, max: 22, text: '帮室友修电脑顺手优化了算法，结果室友的创业表哥直接给你发了一封特邀实习邮件。', fx: { iq: 1, luck: 2, wealth: 1 }, kind: 'good' },

    // --- CAREER (23–45) ---
    { min: 23, max: 32, reqTrack: 'indie', text: '你的第一款独立小游戏上线首周冲上全平台热榜，评论区刷屏“求你别下班，快更新”！', fx: { wealth: 4, iq: 2, mood: 10 }, kind: 'epic' },
    { min: 24, max: 35, reqFlag: 'garageStartup', text: '车库工作室穷到只剩最后一万块电费钱时，海外独立发行商突然带着百万预付款找上门！', fx: { wealth: 5, luck: 2, mood: 12 }, kind: 'epic' },
    { min: 25, max: 38, reqFlag: 'indieSoul', text: '你打磨的像素美学与机关手感想法太炸裂，发售当晚登顶全球畅销榜前十！', fx: { wealth: 6, charm: 2, iq: 2, mood: 14 }, kind: 'secret' },
    { min: 24, max: 36, reqTrack: 'mogul', text: '你主导的一笔跨境并购案在最后三小时惊险翻盘，合伙人举杯称你为“最冷静的猎手”。', fx: { wealth: 5, iq: 2, vit: -1 }, kind: 'epic' },
    { min: 24, max: 36, reqTrack: 'artist', text: '你的作品在午夜上线后引爆全网二创狂潮，三周涨粉两百万，各大品牌排队求联名。', fx: { charm: 4, wealth: 4, mood: 10 }, kind: 'epic' },
    { min: 24, max: 38, reqTrack: 'hearth', text: '一位深夜失意的陌生人在你小馆喝完一碗热汤后泪流满面，走前把你的店写进了爆款专栏。', fx: { wealth: 3, mood: 12, charm: 2 }, kind: 'epic' },
    { min: 25, max: 40, reqFlag: 'chefBlood', text: '你凭一道复刻外婆手艺的秘制烟火菜惊艳国际评委，小店一夜摘下全球美食评鉴三星殿堂！', fx: { wealth: 5, charm: 3, mood: 14 }, kind: 'secret' },
    { min: 24, max: 35, reqFlag: 'futureMem', text: '凭借脑海里的十年时代记忆，你提前两年精准布局核心赛道，资产悄无声息翻了十倍。', fx: { wealth: 6, luck: 2, mood: 8 }, kind: 'secret' },
    { min: 25, max: 38, reqFlag: 'slackerZen', text: '你在工位研究出全自动汇报脚本，每天高效干完活按时下班遛弯，季度绩效居然还是 S！', fx: { mood: 10, vit: 2, iq: 1 }, kind: 'good' },
    { min: 25, max: 38, reqFlag: 'streetSmart', text: '识破了一个包装华丽的“暴富加盟盘”，不仅保住全部存款，还顺手救了三位差点踩坑的朋友。', fx: { wealth: 2, luck: 2, mood: 6 }, kind: 'good' },
    { min: 24, max: 40, text: '连续加班两周后体检报告亮起黄灯，你吓得立刻办了健身卡并戒掉了凌晨冰奶茶。', fx: { vit: -2, mood: -4 }, kind: 'bad' },
    { min: 26, max: 42, reqFlag: 'earlyBird', text: '坚持六年早睡早起晨跑，同学聚会上大家都秃了发福了，唯独你看着还像刚毕业的少年。', fx: { vit: 3, charm: 3, mood: 8 }, kind: 'good' },
    { min: 27, max: 40, reqFlag: 'marriedTrueLove', text: '周末和爱人一起逛菜市场挑最新鲜的排骨和草莓，傍晚厨房的灯亮起时你觉得无比富足。', fx: { mood: 10, vit: 2 }, kind: 'good' },
    { min: 28, max: 42, reqFlag: 'phoenix', text: '刚遭遇项目腰斩的低谷，你擦干脸连夜复盘重构，三个月后反手打出比原来强五倍的王炸！', fx: { iq: 3, wealth: 4, mood: 10 }, kind: 'epic' },
    { min: 28, max: 44, reqFlag: 'codeSaint', text: '你一个人用周末写出的开源效率神器在全球开源社区斩获五万星，硅谷大佬发邮件请你共进晚餐。', fx: { iq: 3, wealth: 3, luck: 2 }, kind: 'epic' },
    { min: 23, max: 39, reqFlag: 'polyglot', text: '跨国谈判现场翻译临时掉链子，你从容切换三国语言力挽狂澜，当场签下千万大单！', fx: { wealth: 4, charm: 2, iq: 2, mood: 8 }, kind: 'epic' },
    { min: 24, max: 44, reqFlag: 'runner', text: '你在百公里山野越野赛逆风冲线，不仅拿下业余组冠军，强健体魄更让你精力远超同龄人。', fx: { vit: 4, mood: 8, charm: 1 }, kind: 'good' },
    { min: 23, max: 42, reqFlag: 'coffeePro', text: '你在工作室角落支起手冲吧台，一杯招牌琥珀拿铁不仅续命熬过发版夜，还聊来了天使投资人。', fx: { wealth: 3, mood: 8, luck: 2 }, kind: 'good' },
    { min: 25, max: 42, text: '为了赶一个生死节点连续熬了三个通宵，心脏猛地一紧，医生严厉警告你透支了太多本钱。', fx: { vit: -3, mood: -6, wealth: 1 }, kind: 'bad' },
    { min: 30, max: 44, text: '一场突如其来的重症流感让你躺进急诊三天，看着输液瓶你才惊觉健康比一切数字都金贵。', fx: { vit: -3, mood: -5 }, kind: 'bad' },
    { min: 29, max: 44, reqFlag: 'filmEye', text: '你执导的电影在国际影展首映结束时，全场起立鼓掌整整八分钟，你红了眼眶。', fx: { charm: 4, wealth: 5, mood: 14 }, kind: 'secret' },
    { min: 30, max: 45, reqFlag: 'minimalist', text: '多年极简生活加稳健复利，你某天查账户时才惊觉：利息已经够覆盖全家一辈子的开销。', fx: { wealth: 4, mood: 10 }, kind: 'good' },
    { min: 26, max: 44, text: '帮一个走投无路的年轻创业者引荐了关键资源，你早已忘了这事，却种下了一份惊天善缘。', fx: { luck: 3, mood: 6 }, kind: 'good' },
    { min: 27, max: 45, text: '行业寒冬来袭，账户账面蒸发了一小半，但你咬牙稳住现金流，熬过了最冷的冬天。', fx: { wealth: -2, mood: -5, iq: 1 }, kind: 'bad' },
    { min: 29, max: 45, reqFlag: 'socialKing', text: '一场看似普通的私人饭局上，你三句话聊服两位行业泰斗，拿下了别人求三年求不到的入场券。', fx: { wealth: 4, luck: 3, charm: 2 }, kind: 'epic' },

    // --- XIANXIA SECRET REALM EVENTS (29–180) ---
    { min: 29, max: 55, reqTrack: 'xianxia', text: '【修仙】你在瀑布下吐纳三日，体内真气轰然破关，踏入筑基境！耳聪目明，十丈外落叶可闻。', fx: { vit: 5, iq: 2, mood: 10 }, kind: 'secret' },
    { min: 36, max: 75, reqTrack: 'xianxia', text: '【修仙】紫气东来，你在绝巅炼成一枚无瑕金丹！周身剑意自生，寻常凡尘病痛再难近身。', fx: { vit: 6, luck: 4, charm: 3 }, kind: 'secret' },
    { min: 50, max: 98, reqTrack: 'xianxia', text: '【修仙】月夜游历红尘，你以一道无形剑气顺手拦下一场山体滑坡，救下一车旅人后拂衣而去。', fx: { luck: 5, mood: 14 }, kind: 'secret' },
    { min: 70, max: 140, reqTrack: 'xianxia', text: '【修仙】尘世沧海桑田，你却依旧鹤发童颜，在云雾茶寮间静看人间新世代奔涌向前。', fx: { vit: 5, iq: 3, mood: 12 }, kind: 'secret' },

    // --- COSMOS SECRET REALM EVENTS (32–95) ---
    { min: 32, max: 48, reqTrack: 'cosmos', text: '【星海】你设计的量子导航核心一次点火成功，零误差锁定火星拉格朗日点，实验室瞬间沸腾！', fx: { iq: 4, wealth: 3, mood: 12 }, kind: 'secret' },
    { min: 38, max: 55, reqTrack: 'cosmos', text: '【星海】你登上轨道空间站俯瞰蔚蓝地球弧线，那一秒的静谧震撼让你热泪盈眶。', fx: { mood: 15, vit: 2, luck: 3 }, kind: 'secret' },
    { min: 45, max: 85, reqTrack: 'cosmos', text: '【星海】火星前哨基地发回第一束人工培育的向日葵照片，全人类将这天定为“星海日”。', fx: { iq: 3, charm: 3, luck: 4, mood: 14 }, kind: 'secret' },

    // --- PEAK (46–69) ---
    { min: 46, max: 65, reqFlag: 'masterpieceDone', text: '十年前你闭关打磨的代表作入选全球文化与游戏殿堂，无数玩家发来长信诉说它如何陪自己走出低谷。', fx: { charm: 3, luck: 3, mood: 14 }, kind: 'epic' },
    { min: 46, max: 68, reqFlag: 'stayedIndependent', text: '当年拒绝天价收购的独立品牌如今已成一代图腾，市值比当初巨头报价翻了整整三十倍！', fx: { wealth: 7, mood: 14, luck: 3 }, kind: 'secret' },
    { min: 46, max: 68, reqFlag: 'patronLegend', text: '你曾资助过的穷小子拿了全球最高科技大奖，领奖台上哽咽着第一个念出你的名字。', fx: { luck: 4, charm: 3, mood: 16 }, kind: 'epic' },
    { min: 46, max: 65, reqFlag: 'bottomFisher', text: '你早年逆势布局的核心资产每年源源不断生出巨额分红，登上财经杂志却依旧穿帆布鞋吃小面。', fx: { wealth: 5, mood: 10 }, kind: 'epic' },
    { min: 46, max: 68, reqFlag: 'ironBody', text: '五十多岁体检各项指标竟然比二十五岁小伙还优秀，医生盯着化验单反复确认是不是拿错了表。', fx: { vit: 4, mood: 8 }, kind: 'good' },
    { min: 47, max: 68, text: '带着全家重游童年住过的老街，老槐树还在，你在树下给晚辈讲起当年那枚二十块钱硬币的故事。', fx: { mood: 12, vit: 1 }, kind: 'good' },
    { min: 48, max: 66, text: '一场突如其来的旧疾让你在病房静养了两个月，出院那天阳光刺眼，你更懂得珍惜每一次呼吸。', fx: { vit: -3, mood: -2 }, kind: 'bad' },
    { min: 53, max: 68, reqFlag: 'dreamEstate', text: '你的山海庄园成了建筑杂志封面，秋夜桂花落满石阶，老友举杯共饮，一醉方休。', fx: { mood: 14, vit: 3, charm: 2 }, kind: 'epic' },
    { min: 52, max: 69, reqFlag: 'finalMagnumOpus', text: '你的收官传奇之作震撼问世，评论家感叹：“这是一个时代难以逾越的高峰。”', fx: { iq: 4, wealth: 5, luck: 4, mood: 14 }, kind: 'secret' },
    { min: 54, max: 69, text: '应邀回到母校做毕业演讲，台下三千张年轻炽热的脸庞望着你，仿佛看到了当年的自己。', fx: { charm: 2, mood: 10, luck: 2 }, kind: 'good' },

    // --- TWILIGHT (70+) ---
    { min: 70, max: 95, reqFlag: 'auroraDone', text: '客厅墙上挂满你们走遍七大洲的合影，最显眼那张是冰岛极光下两张笑出皱纹的脸。', fx: { mood: 14, vit: 2 }, kind: 'epic' },
    { min: 70, max: 95, reqFlag: 'wroteMemoir', text: '你的自传被译成二十多种语言，世界各地的读者每年仍寄来手写明信片与鲜花。', fx: { mood: 12, luck: 3, wealth: 2 }, kind: 'epic' },
    { min: 70, max: 96, reqFlag: 'streetSage', text: '你在社区棋摊与美食角成了传奇人物，年轻人最爱搬小板凳听你讲那半个世纪的风云往事。', fx: { mood: 14, charm: 2 }, kind: 'good' },
    { min: 70, max: 98, text: '某个安静的午后，你在藤椅上听着老唱片打了个长长的盹，梦里又闻到了童年夏天的西瓜香。', fx: { mood: 10, vit: 1 }, kind: 'good' },
    { min: 72, max: 105, text: '冬夜炉火噼啪作响，儿孙与故友围坐满堂，举起温热的桂花酿祝你松鹤延年。', fx: { mood: 12, vit: 2 }, kind: 'good' },
    { min: 74, max: 110, text: '身体渐渐不如从前硬朗，但你依然每天坚持在海边长廊慢走半小时，看夕阳沉进海面。', fx: { vit: -2, mood: 6 }, kind: 'normal' }
  ];

  // 24 Collectible Endings (结局图鉴) ， evaluated in strict priority order!
  var ENDINGS = [
    { id: 'e_sword_sovereign', name: '万古剑尊 · 羽化飞升', tier: 'SSR', stamp: '万古剑尊', epitaph: '一剑破九霄，凡胎化青莲。世间百年不过弹指，唯有剑意长存天穹。', hint: '觉醒修仙灵根并于99岁渡劫飞升' },
    { id: 'e_star_captain', name: '星海领航员 · 文明先驱', tier: 'SSR', stamp: '星海先驱', epitaph: '你替八十亿人推开了太阳系的大门，从此银河的每一颗星都有了坐标。', hint: '开启星际远征线并亲自率领启明星号首航' },
    { id: 'e_earth_immortal', name: '白衣散仙 · 红尘护道', tier: 'SSR', stamp: '人间剑仙', epitaph: '不羡九天玉宇，独恋人间烟火。青莲剑光暗护山河三百年。', hint: '修仙线选择散去半身修为护佑人间' },
    { id: 'e_mars_founder', name: '火星城邦之父', tier: 'SSR', stamp: '星际筑城', epitaph: '你在赤红荒漠种下第一片麦田与森林，让人类拥有了第二颗蓝星。', hint: '星海线选择主持火星生态穹顶建城' },
    { id: 'e_indie_godfather', name: '神作教父 · 造梦宗师', tier: 'SSR', stamp: '神作教父', epitaph: '从潮湿车库出发，用热爱铸出传世神作，你的世界住进了亿万人的青春。', hint: '走独游科技线并坚持独立做出代表作/收官神作' },
    { id: 'e_century_mogul', name: '世纪传奇巨擘', tier: 'SSR', stamp: '世纪巨擘', epitaph: '历经数轮周期起伏仍立潮头，左手执掌庞大商业版图，右手点亮时代星火。', hint: '家境极高且完成收官传奇/坚持独立' },
    { id: 'e_sect_founder', name: '青莲开山祖师', tier: 'S', stamp: '开山宗师', epitaph: '一剑开宗，授艺三千，千年之后群山之巅仍回荡你的剑诀。', hint: '修仙线选择开宗立派传道千秋' },
    { id: 'e_earth_savior', name: '无限能源先知', tier: 'S', stamp: '世纪勋章', epitaph: '把改变世界的钥匙无偿交还给全人类，你让蔚蓝星球重获新生。', hint: '星海线选择公开无限清洁能源' },
    { id: 'e_cinema_legend', name: '光影传奇大师', tier: 'S', stamp: '殿堂大师', epitaph: '你的镜头定格了整整一个时代的悲欢，谢幕时掌声穿越了半个世纪。', hint: '走艺文顶流线并达到高颜值与高声望' },
    { id: 'e_michelin_hearth', name: '人间烟火食神', tier: 'S', stamp: '人间食神', epitaph: '一碗热汤治愈万千深夜归人，你用最朴素的灶火摘下了世界的星辰。', hint: '走烟火治愈线并觉醒食神味蕾或打造理想小馆' },
    { id: 'e_patron_saint', name: '时代引路人 · 桃李天下', tier: 'S', stamp: '时代灯塔', epitaph: '自己淋过雨，便为整整一代追梦者撑起晴空。', hint: '设立青年创作者基金或乡村图书馆功德圆满' },
    { id: 'e_stealth_billionaire', name: '海岛隐形首富', tier: 'S', stamp: '隐形首富', epitaph: '九位数套现后彻底消失在聚光灯外，在私人海湾吹风垂钓，笑看风云。', hint: '42岁套现落袋且家境极高' },
    { id: 'e_aurora_love', name: '百年好合 · 极光之约', tier: 'S', stamp: '人间圆满', epitaph: '从天台那瓶冰汽水走到南极极光下，最奢侈的传奇，是陪一个人慢慢变老。', hint: '缔结挚爱并携手走完极光心愿清单' },
    { id: 'e_tech_unicorn', name: '科技独角兽创始人', tier: 'A', stamp: '科技先锋', epitaph: '一行行代码改写了千万人的日常，你把曾经的狂想变成了新世界的常识。', hint: '独游科技线高智力高财富收官' },
    { id: 'e_memoir_icon', name: '滚烫人间记录者', tier: 'A', stamp: '传世作家', epitaph: '把一生的跌撞与微光写成书，替后来者点亮了无数个迷茫的深夜。', hint: '晚年出版爆款自传或科幻童话' },
    { id: 'e_centenarian', name: '百岁松鹤长寿翁', tier: 'A', stamp: '百岁福星', epitaph: '活过整整一个世纪的风云变幻，笑到最后的人，才是真正的赢家。', hint: '自然寿命突破 98 岁' },
    { id: 'e_slacker_immortal', name: '绝世摸鱼仙人', tier: 'A', stamp: '摸鱼仙人', epitaph: '一生零内耗、零过劳，该赚的钱一分没少，该睡的觉一秒没缺，堪称职场哲学天花板。', hint: '携带带薪摸鱼宗师且保持极高心境走完一生' },
    { id: 'e_cat_emperor', name: '万猫护驾铲屎官', tier: 'A', stamp: '猫界教皇', epitaph: '半生攒下的积蓄建起猫猫天堂庄园，离世时三百只圆滚滚的毛孩子集体送行。', hint: '携带万猫朝拜体质并幸福终老' },
    { id: 'e_street_sage', name: '街头扫地僧老顽童', tier: 'B', stamp: '江湖顽童', epitaph: '公园象棋不败传说、夜宵摊首席食客，这辈子活得比谁都痛快敞亮。', hint: '66岁选择成为街头老顽童' },
    { id: 'e_peaceful_hearth', name: '平淡是真 · 暖灯人间', tier: 'B', stamp: '岁月静好', epitaph: '没有惊天动地的热搜，却有三餐四季、良友三五、问心无愧的一生。', hint: '平安幸福走完 70 岁以上常规人生' },
    { id: 'e_rich_heir', name: '躺赢人生体验家', tier: 'B', stamp: '人间赢家', epitaph: '出生在终点线附近，又聪明地没把一手好牌打烂，主打一个松弛享福。', hint: '高家境轻松安稳度过一生' },
    { id: 'e_vivid_wanderer', name: '自由风行浪客', tier: 'B', stamp: '四海为家', epitaph: '你拒绝被任何标签框住，把整颗地球活成了一场说走就走的游乐园。', hint: '完成房车长旅或游历世界' },
    { id: 'e_koi_restart', name: '锦鲤早醒 · 速通重开', tier: 'C', stamp: '速通重开', epitaph: '这一世体验卡不小心按了倍速，好在逆天封神录无限续杯，下一世必拿SSR！', hint: '45岁前因体质过低提前落幕' },
    { id: 'e_ordinary_spark', name: '微光凡人 · 亦是传奇', tier: 'B', stamp: '人间烟火', epitaph: '每个认真活过每一天的普通人，在宇宙深处都闪过独一无二的光。', hint: '完成任意一次普通人生体验' }
  ];

  // Fallback general flavor events so no year ever feels repetitive!
  var FILLER_POOL = [
    { min: 0, max: 12, text: '秋风卷着银杏叶铺满放学路，你和死党比赛谁能把树叶踢到巷口不落地。', fx: { mood: 3 }, kind: 'normal' },
    { min: 0, max: 12, text: '过年收了一叠红彤彤的压岁钱，悄悄藏进铁皮饼干盒最底下。', fx: { wealth: 1, mood: 3 }, kind: 'normal' },
    { min: 0, max: 12, text: '第一次学会骑两轮自行车，松开后座那一刻风灌满衣领，像长出了翅膀。', fx: { vit: 1, mood: 4 }, kind: 'good' },
    { min: 13, max: 22, text: '晚自习停电十分钟，全班欢呼着点亮手电筒唱起跑调的歌，成了多年后最怀念的夜晚。', fx: { mood: 5 }, kind: 'good' },
    { min: 13, max: 22, text: '在操场跑完三千米，大汗淋漓地灌下冰矿泉水，忽然觉得没什么难关迈不过去。', fx: { vit: 1, mood: 3 }, kind: 'normal' },
    { min: 13, max: 22, text: '熬夜啃完一本厚重的硬核专著，合上书时窗外天色微青，脑海却亮如白昼。', fx: { iq: 1, mood: 2 }, kind: 'normal' },
    { min: 23, max: 45, text: '忙完一个大节点后独自去吃了顿热气腾腾的深夜拉面，给认真赶路的自己加了颗溏心蛋。', fx: { mood: 4, vit: 1 }, kind: 'normal' },
    { min: 23, max: 45, text: '老友跨越千里来找你喝酒，聊到凌晨三点发现彼此眼里还有少年时的那团火。', fx: { mood: 6, luck: 1 }, kind: 'good' },
    { min: 23, max: 45, text: '你系统复盘了过去三年的得失，果断砍掉消耗能量的杂事，效率瞬间翻倍。', fx: { iq: 1, wealth: 1, mood: 4 }, kind: 'good' },
    { min: 46, max: 69, text: '学会了一门全新乐器，在周末午后的阳光里慢慢弹出年轻时最爱听的那段旋律。', fx: { mood: 6, charm: 1 }, kind: 'good' },
    { min: 46, max: 69, text: '把多年的实操心法整理成公开课，帮上万名陌生年轻人少走了好几年弯路。', fx: { luck: 2, mood: 6 }, kind: 'good' },
    { min: 46, max: 69, text: '和三五老友自驾去川西看雪山日照金山，拍下的合照设成了十年没换的壁纸。', fx: { vit: 1, mood: 7 }, kind: 'good' },
    { min: 70, max: 200, text: '清晨在阳台给花草浇水，顺手翻看旧相册，每一页翻过去都是笑着的自己。', fx: { mood: 6 }, kind: 'good' },
    { min: 70, max: 200, text: '收到远方后辈寄来的新茶和手写长信，泡开一壶，满屋都是岁月的清香。', fx: { mood: 6, vit: 1 }, kind: 'good' },
    { min: 70, max: 200, text: '傍晚沿着海边石堤慢慢散步，听着潮声把这一生遇过的善意重新数了一遍。', fx: { mood: 5, vit: 1 }, kind: 'good' },
    { min: 70, max: 200, text: '老同学拉着你在茶馆复盘当年考场趣事，白发苍苍的几个人笑得像十六岁一样大声。', fx: { mood: 7 }, kind: 'good' },
    { min: 70, max: 200, text: '亲手给小辈做了一桌拿手菜，看他们抢光最后一口汤，心里满当当全是暖意。', fx: { mood: 6, charm: 1 }, kind: 'good' },
    { min: 70, max: 200, text: '雨夜听黑胶老唱片配一盏暖橘台灯，忽然觉得岁月慢慢流淌本身就是最美的礼物。', fx: { mood: 6 }, kind: 'normal' },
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
