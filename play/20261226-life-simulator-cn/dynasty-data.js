/* Defy Fate v4.3 (逆天改命：开局三抽定百年) Dynasty Expansion Module (CN) — Pure ES5
 * Appends: +24 Fate Cards (60 total), +8 Pivotal Crossroads (24 total, incl. 2 new Secret Tracks: Symphony & Archaeology),
 * +26 vivid Events (120+ total), +12 Secret Track Fillers, +16 Legendary Endings (40 total), 6 Ancestral Heirlooms (Lv.0-5), 18 Claimable Bounties!
 * Zero LLM em-dashes. Chrome 61+ / iOS 12+ safe.
 */
(function (global) {
  'use strict';

  var C = global.LIFE_CONTENT;
  if (!C) return;

  // Clean any legacy em-dashes from base content & update series label (no internal labels)
  C.UI.series = '墨羽 · 逆天封神录';
  C.UI.endingSeries = '墨羽 · 百年封神鉴证';
  for (var ei = 0; ei < C.EVENTS.length; ei++) {
    C.EVENTS[ei].text = C.EVENTS[ei].text.replace(/\u2014\u2014/g, '，').replace(/\u2014/g, '，');
  }
  C.UI.trackNames.symphony = '隐藏 · 殿堂乐圣线';
  C.UI.trackNames.archaeo = '隐藏 · 秘境寻龙线';

  // ==================== +24 NEW FATE CARDS (36 -> 60 TOTAL) ====================
  var EXTRA_TALENTS = [
    // +5 SSR
    { id: 'symphony_ear', name: '绝对音感神童', rarity: 'ssr', desc: '颜值+3、智力+2，25岁必遇维也纳大师，解锁隐藏「殿堂乐圣线」', fx: { charm: 3, iq: 2, mood: 8 }, flag: 'canSymphony' },
    { id: 'relic_compass', name: '青铜秘境罗盘', rarity: 'ssr', desc: '气运+4、体质+2，27岁必遇失落遗迹密图，解锁隐藏「秘境考古线」', fx: { luck: 4, vit: 2 }, flag: 'canArchaeo' },
    { id: 'dynasty_blood', name: '百年世家嫡脉', rarity: 'ssr', desc: '家境+4、颜值+2、气运+2，每世命运星尘收益额外+25%', fx: { wealth: 4, charm: 2, luck: 2 }, flag: 'dynastyBlood' },
    { id: 'sage_heart', name: '赤子圣心', rarity: 'ssr', desc: '心境+18、气运+3，所有慈善与传道抉择收获双倍福报', fx: { mood: 18, luck: 3 }, flag: 'sageHeart' },
    { id: 'dragon_vein', name: '潜龙在渊命格', rarity: 'ssr', desc: '早年平凡，35岁后每5年气运与财富自动跃迁', fx: { vit: 2, luck: 3 }, flag: 'dragonVein' },

    // +6 EPIC
    { id: 'violin_soul', name: '斯特拉迪瓦里手', rarity: 'epic', desc: '颜值+3、心境+10，古典音乐与舞台演出感染力拉满', fx: { charm: 3, mood: 10 }, flag: 'violinSoul' },
    { id: 'desert_hawk', name: '大漠寻星之眼', rarity: 'epic', desc: '体质+3、气运+2，探险遗迹总能逢凶化吉发现暗室', fx: { vit: 3, luck: 2 }, flag: 'desertHawk' },
    { id: 'tea_master', name: '武夷茶道宗师', rarity: 'epic', desc: '心境+14、体质+2，以茶会友结交半壁江山名流', fx: { mood: 14, vit: 2, charm: 1 }, flag: 'teaMaster' },
    { id: 'quant_mind', name: '量化博弈大脑', rarity: 'epic', desc: '智力+4、家境+1，资本市场波动中稳如泰山', fx: { iq: 4, wealth: 1 }, flag: 'quantMind' },
    { id: 'ink_callig', name: '兰亭御笔传人', rarity: 'epic', desc: '颜值+2、智力+2、心境+8，书法与字画一纸千金', fx: { charm: 2, iq: 2, mood: 8 }, flag: 'inkMaster' },
    { id: 'sea_captain', name: '深蓝航海世家', rarity: 'epic', desc: '体质+3、家境+2，向往无垠大洋，解锁环球帆船传奇', fx: { vit: 3, wealth: 2 }, flag: 'seaCaptain' },

    // +7 RARE
    { id: 'vinyl_ear', name: '黑胶鉴赏家', rarity: 'rare', desc: '颜值+1、心境+8，总能在冷门唱片里听见灵魂共鸣', fx: { charm: 1, mood: 8 }, flag: 'vinylEar' },
    { id: 'watchmaker', name: '精密钟表匠心', rarity: 'rare', desc: '智力+2、体质+1，对细节的执着令作品经得起百年打磨', fx: { iq: 2, vit: 1 }, flag: 'watchmaker' },
    { id: 'mountain_tea', name: '云雾采药客', rarity: 'rare', desc: '体质+3、气运+1，懂养生百草，少病少灾', fx: { vit: 3, luck: 1 }, flag: 'herbalist' },
    { id: 'chess_fox', name: '棋摊笑面狐', rarity: 'rare', desc: '智力+2、气运+1，谈判桌与棋盘一样步步为营', fx: { iq: 2, luck: 1 }, flag: 'chessFox' },
    { id: 'lens_poet', name: '胶片街头诗人', rarity: 'rare', desc: '颜值+2、心境+6，随手抓拍的照片屡登年度封面', fx: { charm: 2, mood: 6 }, flag: 'lensPoet' },
    { id: 'baker_dawn', name: '清晨窑炉面包师', rarity: 'rare', desc: '心境+10、体质+1，麦香治愈了整条街区的早高峰', fx: { mood: 10, vit: 1 }, flag: 'bakerDawn' },
    { id: 'star_gazer', name: '天文台守夜人', rarity: 'rare', desc: '智力+2、气运+1，仰望星空的人从不被泥潭困住', fx: { iq: 2, luck: 1 }, flag: 'starGazer' },

    // +6 COMMON
    { id: 'lucky_cat', name: '玄关招财猫', rarity: 'common', desc: '家境+1、气运+1，小财不断，手头永远宽裕', fx: { wealth: 1, luck: 1 } },
    { id: 'morning_swim', name: '冬泳健儿', rarity: 'common', desc: '体质+2，寒冬腊月也精气神十足', fx: { vit: 2 } },
    { id: 'sketch_pad', name: '随身速写本', rarity: 'common', desc: '颜值+1、心境+5，把平凡日常画成诗', fx: { charm: 1, mood: 5 } },
    { id: 'memory_palace', name: '记忆宫殿雏形', rarity: 'common', desc: '智力+2，读过一遍的书十年不忘', fx: { iq: 2 } },
    { id: 'warm_tea', name: '保温杯养生派', rarity: 'common', desc: '体质+1、心境+5，枸杞配清茶活得比谁都稳', fx: { vit: 1, mood: 5 } },
    { id: 'street_cat', name: '巷口小花猫', rarity: 'common', desc: '心境+8，每天回家都有一声软绵绵的问候', fx: { mood: 8 } }
  ];

  // ==================== +6 NEW PIVOTAL CROSSROADS (24 TOTAL, 2 NEW SECRET TRACKS) ====================
  var EXTRA_CHOICES = [
    {
      id: 'c_secret_symphony', age: 25,
      bypassIfFlag: 'canSymphony',
      reqAnyFlag: ['canSymphony', 'violinSoul', 'guitarist', 'vinylEar'], minCharm: 10,
      title: '【隐藏奇遇】二十五岁 · 维也纳金色大厅的午夜试音',
      prompt: '你随手录下的一段即兴奏鸣曲漂洋过海，白发指挥大师连夜发来金色邀请函，问你愿不愿把一生献给古典乐坛：',
      options: [
        { label: '接过指挥棒，踏入【殿堂乐圣线】！', hint: '解锁隐藏殿堂乐圣线 · 颜值+4 · 智力+3', fx: { charm: 4, iq: 3, mood: 14 }, setTrack: 'symphony', setFlag: 'inSymphony', log: '金色大厅的穹顶回响着你的第一个起拍，全欧洲乐评界记住了这个东方名字！', kind: 'secret' },
        { label: '把交响乐编入电子游戏配乐，缔造跨界神作', hint: '智力+3 · 家境+4 · 跨界爆款', fx: { iq: 3, wealth: 4, mood: 10 }, setTrack: 'indie', setFlag: 'gameComposer', log: '你的交响原声让无数玩家通关后在标题界面静坐半小时落泪。', kind: 'epic' },
        { label: '回国开办免费少年爱乐营，让山野孩子听见贝多芬', hint: '气运+4 · 心境+16 · 润物无声', fx: { luck: 4, mood: 16, charm: 2 }, setFlag: 'musicMentor', log: '大山里的旧礼堂响起稚嫩却滚烫的弦乐，你觉得这比任何奖杯都沉甸甸。', kind: 'epic' }
      ]
    },
    {
      id: 'c_secret_archaeo', age: 27,
      bypassIfFlag: 'canArchaeo',
      reqTrackNotList: ['symphony'],
      reqAnyFlag: ['canArchaeo', 'desertHawk', 'oldScroll'], minLuck: 9,
      title: '【隐藏奇遇】二十七岁 · 敦煌残卷里的失落星图',
      prompt: '你在古籍修复室拂去千年尘沙，夹层里赫然露出一幅指向大漠深处失落古城的星辰密图：',
      options: [
        { label: '组建探险队深入大漠，开启【秘境考古线】！', hint: '解锁隐藏秘境考古线 · 体质+4 · 气运+4', fx: { vit: 4, luck: 4, iq: 2, mood: 14 }, setTrack: 'archaeo', setFlag: 'inArchaeo', log: '黄沙散尽那一刻，沉睡两千年的青铜星门在月光下缓缓显现！', kind: 'secret' },
        { label: '将星图完整捐献国家博物馆并担任首席策展人', hint: '智力+4 · 颜值+2 · 声望卓著', fx: { iq: 4, charm: 2, mood: 12 }, setFlag: 'museumDean', log: '你的特展排起三公里长队，年轻人第一次为千年器物热泪盈眶。', kind: 'epic' },
        { label: '用残卷纹理复刻国风顶级文创与典藏桌游', hint: '家境+5 · 心境+8', fx: { wealth: 5, mood: 8, charm: 2 }, setFlag: 'craftMogul', log: '东方古韵走进了万千书桌，海外收藏家一器难求。', kind: 'epic' }
      ]
    },
    {
      id: 'c_symphony_climax', age: 48,
      reqTrack: 'symphony',
      title: '【乐圣终局】四十八岁 · 世纪新年音乐会压轴终章',
      prompt: '全球一百六十个国家同步直播，你站在百年指挥台上，要将哪一部作品作为此生巅峰献给世界？',
      options: [
        { label: '首演自创东方史诗交响曲《山海长明》！', hint: '冲击隐藏SSR【金色大厅乐圣】', fx: { charm: 5, iq: 4, mood: 20, luck: 4 }, setFlag: 'symphonySaint', log: '最后一个强音落定，全场静默三秒后爆发出震彻穹顶的欢呼，乐谱被永久收入百年殿堂！', kind: 'secret' },
        { label: '与全球百名街头流浪艺人联袂露天公益演奏', hint: '解锁S【人间弦音行者】', fx: { mood: 22, luck: 5, charm: 3 }, setFlag: 'streetMaestro', log: '没有礼服与门票，广场上三万名陌生人在晚风里跟着旋律轻轻合唱。', kind: 'secret' },
        { label: '创立世界青年音乐学院，培育下一代大师', hint: '家境+5 · 桃李遍天下', fx: { wealth: 5, iq: 3, mood: 14 }, setFlag: 'musicDean', log: '往后三十年，世界各大顶级乐团的首席几乎都曾听过你的第一堂课。', kind: 'epic' }
      ]
    },
    {
      id: 'c_archaeo_climax', age: 50,
      reqTrack: 'archaeo',
      title: '【考古终局】五十岁 · 失落古国青铜地宫开启！',
      prompt: '你历经二十载风沙终于推开古国主殿石门，里面完好封存着改写人类文明史的青铜星仪与玉简：',
      options: [
        { label: '原地建立沙漠文明遗址博物馆，终身守望千年星火', hint: '冲击隐藏SSR【失落文明守望者】', fx: { iq: 5, luck: 5, vit: 3, mood: 18 }, setFlag: 'relicGuardian', log: '你把整座地下星城完好留给了后世，国际学界将这座文明以你的名字命名！', kind: 'secret' },
        { label: '破译青铜星仪里的古代天文算法，震撼全球科学界', hint: '解锁SSR【时空解谜宗师】', fx: { iq: 6, wealth: 4, luck: 4, mood: 16 }, setFlag: 'cipherMaster', log: '跨越两千年的数学密码在你手中苏醒，现代天文学家集体起立致敬！', kind: 'secret' },
        { label: '把二十年大漠奇遇拍成史诗纪录片风靡全球', hint: '颜值+4 · 家境+5 · 国民探险家', fx: { charm: 4, wealth: 5, mood: 15 }, setFlag: 'adventureIcon', log: '一代少年因为你的镜头背上背包走向山海，勇敢去丈量未知的世界。', kind: 'epic' }
      ]
    },
    {
      id: 'c_age30_dynasty', age: 30,
      reqTrackNotList: ['xianxia', 'cosmos', 'symphony', 'archaeo'],
      title: '三十而立 · 家族立基之抉择',
      prompt: '而立之年你手头攒下第一笔像样的家底，打算为自己和后代立下怎样的家风根基？',
      options: [
        { label: '置办一座临海书屋与百年祖宅，立下「耕读传家」', hint: '家境+3 · 智力+2 · 心境+10', fx: { wealth: 3, iq: 2, mood: 10 }, setFlag: 'scholarClan', log: '海风吹过二楼满墙藏书，你亲手写下第一页家训：富贵可散，风骨长存。', kind: 'good' },
        { label: '设立家族永续信托，重仓未来三十年硬科技', hint: '家境+5 · 气运+2', fx: { wealth: 5, luck: 2 }, setFlag: 'wealthClan', log: '复利齿轮悄然咬合，你为整个家族种下了一棵百年不倒的常青树。', kind: 'epic' },
        { label: '买一艘双体帆船，带家人乘风破浪看世界', hint: '体质+3 · 心境+14 · 颜值+2', fx: { vit: 3, mood: 14, charm: 2 }, setFlag: 'oceanVoyager', log: '白帆鼓满南太平洋的季风，海豚贴着船头跃起，自由原来触手可及。', kind: 'epic' }
      ]
    },
    {
      id: 'c_age60_legacy', age: 60,
      reqTrackNotList: ['xianxia', 'cosmos', 'symphony', 'archaeo'],
      title: '六十花甲 · 传家宝封存仪式',
      prompt: '耳顺之年，你准备把这一生最珍贵的印记封进逆天封神录，留给下一代血脉传人：',
      options: [
        { label: '封存毕生心血手稿与实战复盘笔记', hint: '智力+3 · 气运+3 · 命运星尘大增', fx: { iq: 3, luck: 3, mood: 10 }, setFlag: 'heirloomNotes', log: '你在扉页留下一行字：别怕走慢，只要方向对，时间永远站在认真的人这边。', kind: 'epic' },
        { label: '封存一枚刻着家族徽记的纯金怀表', hint: '家境+4 · 心境+10', fx: { wealth: 4, mood: 10 }, setFlag: 'heirloomGold', log: '金表滴答作响，仿佛在提醒后辈：每一寸光阴都比黄金更贵重。', kind: 'good' },
        { label: '封存一坛亲手酿了三十年的桂花老酒', hint: '体质+3 · 心境+14', fx: { vit: 3, mood: 14, charm: 2 }, setFlag: 'heirloomWine', log: '老酒开封时满院飘香，岁月把曾经所有的辛酸都酿成了回甘。', kind: 'good' }
      ]
    },
    {
      id: 'c_age42_secondact', age: 38,
      reqTrackNotList: ['xianxia', 'cosmos', 'symphony', 'archaeo'],
      title: '三十八岁 · 中年破壁的第二人生',
      prompt: '走过半场风云，你发现内心仍有一团没熄灭的火，打算把下个十年押在哪里？',
      options: [
        { label: '跨界创立开源公益学堂，带年轻人少走十年弯路', hint: '智力+3 · 气运+3 · 桃李满园', fx: { iq: 3, luck: 3, mood: 12 }, setFlag: 'patronLegend', log: '一间小教室走出上百位行业中坚，你发现成就别人比自己拿奖更上头。', kind: 'epic' },
        { label: '把全部积蓄分批投入黄金航道与实体实业', hint: '家境+4 · 稳健长虹', fx: { wealth: 4, iq: 2, mood: 6 }, setFlag: 'wealthClan', log: '摒弃浮躁追风，你用耐心与复利为家族筑起坚不可摧的护城河。', kind: 'good' },
        { label: '停工半年环游山河，把所见所感写成半生随笔', hint: '心境+15 · 颜值+2 · 治愈之作', fx: { mood: 15, charm: 2, vit: 2 }, setFlag: 'wroteMemoir', log: '一本薄薄的随笔集在地铁和咖啡馆被传阅，陌生人写信说被你救回了低谷。', kind: 'epic' }
      ]
    },
    {
      id: 'c_age72_reunion', age: 72,
      reqTrackNotList: ['xianxia'],
      title: '七十二岁 · 跨越半世纪的旧友重逢',
      prompt: '深秋银杏满地，十八岁那年一起立下誓言的老友们发来聚会请柬，你带着怎样的心境赴约？',
      options: [
        { label: '包下老城茶馆，把当年没说出口的感谢一一敬酒', hint: '心境+16 · 气运+3 · 圆满无憾', fx: { mood: 16, luck: 3, vit: 2 }, setFlag: 'streetSage', log: '满头白发的少年们笑得像回到了十八岁那年夏夜，这一生值了。', kind: 'epic' },
        { label: '带着后辈一同出席，把家族与时代的接力棒郑重交接', hint: '家境+3 · 智力+2 · 薪火相传', fx: { wealth: 3, iq: 2, mood: 12 }, setFlag: 'heirloomNotes', log: '看着年轻人眼里滚烫的光，你知道故事的下一章会比你写得更精彩。', kind: 'good' },
        { label: '邀老友坐上邮轮去追那场迟到五十年的极光', hint: '颜值+2 · 心境+18 · 浪漫到底', fx: { charm: 2, mood: 18, vit: 2 }, setFlag: 'auroraDone', log: '冰海之上绿金极光倾泻而下，谁说浪漫只能属于二十岁？', kind: 'secret' }
      ]
    }
  ];

  // ==================== +32 NEW VIVID EVENTS ====================
  var EXTRA_EVENTS = [
    { min: 26, max: 58, reqTrack: 'symphony', text: '【乐圣】你在萨尔茨堡夏夜音乐节临时救场指挥，一曲终了，全场观众抛下漫天白玫瑰！', fx: { charm: 4, luck: 3, mood: 14 }, kind: 'secret' },
    { min: 30, max: 66, reqTrack: 'symphony', text: '【乐圣】你的黑胶限量全集全球秒罄，乐迷称你的弦乐像把月光直接织进了空气。', fx: { wealth: 4, charm: 3, mood: 12 }, kind: 'epic' },
    { min: 36, max: 85, reqTrack: 'symphony', text: '【乐圣】你在雪山木屋闭关写就《寒梅夜曲》，成为全球钢琴考级最受欢迎的东方曲目。', fx: { iq: 3, mood: 14, luck: 2 }, kind: 'secret' },
    { min: 28, max: 58, reqTrack: 'archaeo', text: '【考古】你在沙暴后的断崖下发现半枚战国鎏金错银虎符，令全考古队彻夜欢呼！', fx: { iq: 3, luck: 4, mood: 14 }, kind: 'secret' },
    { min: 33, max: 68, reqTrack: 'archaeo', text: '【考古】夜宿大漠营地，你借星象方位校准了失传千年的古丝路驿站坐标。', fx: { vit: 3, iq: 3, mood: 12 }, kind: 'epic' },
    { min: 40, max: 85, reqTrack: 'archaeo', text: '【考古】你在国际文物大会上凭铁证追回三件流失百年的国宝青铜器，国人纷纷致敬！', fx: { charm: 4, luck: 4, mood: 16 }, kind: 'secret' },
    { min: 35, max: 65, reqFlag: 'dragonVein', text: '潜龙出渊！蛰伏十年的布局一朝爆发，你的声望与资产双双迈入全新维度。', fx: { wealth: 5, luck: 4, iq: 2, mood: 12 }, kind: 'secret' },
    { min: 20, max: 55, reqFlag: 'teaMaster', text: '你在竹林茶室泡出一壶极品老岩茶，两位商界宿敌喝完竟相逢一笑握手言和。', fx: { charm: 3, luck: 3, mood: 10 }, kind: 'epic' },
    { min: 22, max: 55, reqFlag: 'quantMind', text: '市场黑天鹅突袭那天，你的对冲模型反向大赚，同行直呼你像开了天眼。', fx: { wealth: 5, iq: 3, mood: 8 }, kind: 'epic' },
    { min: 18, max: 60, reqFlag: 'inkMaster', text: '你醉后挥毫写就一幅《将进酒》行草，在慈善拍卖会拍出天价，全数捐给希望小学。', fx: { charm: 3, luck: 4, mood: 12 }, kind: 'epic' },
    { min: 25, max: 65, reqFlag: 'seaCaptain', text: '你驾驶帆船绕过好望角，在怒涛与彩虹间拍下此生最豪迈的一张照片。', fx: { vit: 4, mood: 14, charm: 2 }, kind: 'epic' },
    { min: 24, max: 58, reqFlag: 'gameComposer', text: '玩家自发在东京和上海租下音乐厅举办你的游戏交响专场，安可掌声整整响了十五分钟。', fx: { charm: 3, wealth: 3, mood: 14 }, kind: 'epic' },
    { min: 24, max: 55, reqFlag: 'bakerDawn', text: '清晨五点的老街飘出焦糖法棍香，你的小面包坊成了整座城市最有温度的坐标。', fx: { wealth: 2, mood: 12, vit: 2 }, kind: 'good' },
    { min: 22, max: 58, reqFlag: 'watchmaker', text: '你花三年手工打磨的一枚星空陀飞轮被日内瓦钟表馆永久典藏。', fx: { iq: 3, wealth: 4, charm: 2 }, kind: 'epic' },
    { min: 32, max: 68, reqFlag: 'oceanVoyager', text: '全家在斐济泻湖浮潜看珊瑚与魔鬼鱼，孩子笑着说这是世界上最酷的童年。', fx: { mood: 14, vit: 2 }, kind: 'good' },
    { min: 32, max: 75, reqFlag: 'scholarClan', text: '临海书屋每周末都坐满爱读书的年轻人，你的家风成了整座小城最清亮的灯火。', fx: { mood: 12, iq: 2, luck: 2 }, kind: 'good' },
    { min: 35, max: 78, reqFlag: 'wealthClan', text: '家族信托稳健复利二十年，你从容把部分红利投入环保与海洋保护基金。', fx: { wealth: 5, luck: 3, mood: 10 }, kind: 'epic' },
    { min: 16, max: 45, reqFlag: 'lensPoet', text: '你雨夜在天桥抓拍的一张背影照获得全球摄影年奖，配文“所有赶路人终会相遇”刷屏全网。', fx: { charm: 3, mood: 10, luck: 2 }, kind: 'epic' },
    { min: 18, max: 60, reqFlag: 'chessFox', text: '谈判陷入僵局时你轻描淡写抛出一招双杀方案，对手苦笑拍桌直接签字。', fx: { iq: 2, wealth: 3, luck: 2 }, kind: 'good' },
    { min: 20, max: 65, reqFlag: 'herbalist', text: '你在深山采风时依古方调理好困扰多年的顽疾，连老中医都赞你体魄通透。', fx: { vit: 4, mood: 8 }, kind: 'good' },
    { min: 16, max: 52, reqFlag: 'vinylEar', text: '你在老城跳蚤市场淘出一张绝版母带黑胶，修复后竟惊动欧洲古典唱片档案馆。', fx: { charm: 2, luck: 2, mood: 10 }, kind: 'epic' },
    { min: 18, max: 55, reqFlag: 'starGazer', text: '你在高山天文台值夜班时率先捕捉到一颗新彗星轨迹，国际天文学会以你的名字命名！', fx: { iq: 3, luck: 3, mood: 12 }, kind: 'epic' },
    { min: 30, max: 72, reqFlag: 'musicMentor', text: '十年前山村少年爱乐营里的小提琴女孩考进了顶级音乐学院，回信说你改变了她一生。', fx: { luck: 3, mood: 14, charm: 2 }, kind: 'epic' },
    { min: 32, max: 70, reqFlag: 'craftMogul', text: '你复刻的丝路青铜星盘桌游斩获国际设计金奖，在巴黎与东京展馆排起长队。', fx: { wealth: 4, charm: 2, mood: 10 }, kind: 'epic' },
    { min: 32, max: 64, reqTrack: 'symphony', text: '【乐圣】你在布拉格雨夜亲自指导乐团重排第三乐章，弦乐齐鸣那一刻首席大提琴手落了泪。', fx: { charm: 3, iq: 2, mood: 12 }, kind: 'epic' },
    { min: 35, max: 66, reqTrack: 'archaeo', text: '【考古】你在河西走廊残碑下拼出一段失传乐府石刻，让两千年前的边塞诗重新有了声韵。', fx: { iq: 3, vit: 2, mood: 12 }, kind: 'epic' }
  ];

  // ==================== +12 DEDICATED SECRET TRACK FILLERS (SYMPHONY + ARCHAEO) ====================
  var EXTRA_FILLERS = [
    { min: 25, max: 95, reqTrack: 'symphony', text: '【乐圣】清晨在排练厅独自校准钢琴音准，阳光落满乌木琴盖，指尖流淌出清亮琶音。', fx: { charm: 1, mood: 5 }, kind: 'good' },
    { min: 25, max: 95, reqTrack: 'symphony', text: '【乐圣】翻阅泛黄的古典手稿总谱，你用红铅笔批注下全新的渐强呼吸气口。', fx: { iq: 1, mood: 4 }, kind: 'normal' },
    { min: 25, max: 95, reqTrack: 'symphony', text: '【乐圣】巡演后台收到一位白发老乐迷递来的手写明信片，上面画着你指挥时的剪影。', fx: { mood: 6, luck: 1 }, kind: 'good' },
    { min: 25, max: 95, reqTrack: 'symphony', text: '【乐圣】和制琴师在老工坊试拉三百年云杉面板小提琴，松香与木香让人沉醉。', fx: { charm: 1, mood: 5 }, kind: 'normal' },
    { min: 25, max: 95, reqTrack: 'symphony', text: '【乐圣】雨后在音乐厅露台听见远处街头艺人拉起你的旋律，你笑着放下一张签名票。', fx: { mood: 6, charm: 1 }, kind: 'good' },
    { min: 25, max: 95, reqTrack: 'symphony', text: '【乐圣】花一整周静心修订交响曲铜管配器，每个休止符都像夜空里的星光。', fx: { iq: 1, mood: 4 }, kind: 'normal' },
    { min: 27, max: 95, reqTrack: 'archaeo', text: '【考古】在沙漠绿洲帐篷里就着马灯拓印青铜铭文，风沙在帐外呼啸却吹不散内心笃定。', fx: { iq: 1, mood: 5 }, kind: 'good' },
    { min: 27, max: 95, reqTrack: 'archaeo', text: '【考古】用细毛刷小心扫去陶片上的千年黄土，一道朱砂云雷纹缓缓露出真容。', fx: { luck: 1, mood: 5 }, kind: 'good' },
    { min: 27, max: 95, reqTrack: 'archaeo', text: '【考古】和当地向导围坐篝火喝咸奶茶，听老人讲述戈壁深处代代相传的古城歌谣。', fx: { vit: 1, mood: 6 }, kind: 'good' },
    { min: 27, max: 95, reqTrack: 'archaeo', text: '【考古】在博物馆恒温修复室比对西域古币年代，拼上了丝路贸易史的最后一块拼图。', fx: { iq: 1, mood: 4 }, kind: 'normal' },
    { min: 27, max: 95, reqTrack: 'archaeo', text: '【考古】徒步翻越丹霞沙脊测绘遗迹地形，落日把整片荒原镀成熔金色。', fx: { vit: 1, mood: 5 }, kind: 'normal' },
    { min: 27, max: 95, reqTrack: 'archaeo', text: '【考古】整理三大箱田野笔记与碳十四测年报告，每一页都沾着戈壁的阳光与沙粒。', fx: { iq: 1, luck: 1 }, kind: 'normal' }
  ];

  // ==================== +16 NEW LEGENDARY ENDINGS (24 -> 40 TOTAL!) ====================
  var EXTRA_ENDINGS = [
    { id: 'e_symphony_saint', name: '金色大厅 · 世纪乐圣', tier: 'SSR', stamp: '世纪乐圣', epitaph: '一部《山海长明》让世界屏息百年，你的节拍永远跳动在人类审美的制高点。', hint: '进入殿堂乐圣线并在48岁首演《山海长明》' },
    { id: 'e_relic_guardian', name: '失落文明守望者', tier: 'SSR', stamp: '文明守望', epitaph: '风沙漫漫二十载，你替两千年前的星火推开了重见天日的大门。', hint: '进入秘境考古线并守护大漠青铜星城' },
    { id: 'e_cipher_master', name: '青铜星仪 · 时空解谜宗师', tier: 'SSR', stamp: '时空宗师', epitaph: '以现代之智对话上古先贤，一道千年星算法震撼了整个科学界。', hint: '在秘境考古线破译古代青铜星仪算法' },
    { id: 'e_dynasty_supreme', name: '五代世家 · 百年望族始祖', tier: 'SSR', stamp: '百年望族', epitaph: '从微末起家到五代薪火长明，你留下的不仅是财富，更是一份不朽风骨。', hint: '家族传承达第3代以上且综合人生分破16000' },
    { id: 'e_street_maestro', name: '人间弦音行者', tier: 'S', stamp: '弦音行者', epitaph: '脱下燕尾服走入街头晚风，三万人合唱的那一夜胜过世间所有金奖。', hint: '在殿堂乐圣线选择露天公益演奏' },
    { id: 'e_game_composer', name: '跨界交响游戏大师', tier: 'S', stamp: '声画神匠', epitaph: '玩家或许会忘记通关攻略，但永远忘不了你写下的那段标题旋律。', hint: '在维也纳奇遇选择跨界打造交响游戏神作' },
    { id: 'e_museum_dean', name: '博物院镇馆国师', tier: 'S', stamp: '国宝守护', epitaph: '让沉睡千年的青铜与丝绸重新开口说话，你是文明最好的摆渡人。', hint: '在敦煌星图奇遇选择捐献并担任首席策展人' },
    { id: 'e_adventure_icon', name: '国民山海探险家', tier: 'S', stamp: '山海传奇', epitaph: '你的镜头带着一整代年轻人翻越沙海与雪原，把远方种进了无数人眼里。', hint: '在考古终局把二十年探险拍成史诗纪录片' },
    { id: 'e_ocean_captain', name: '七海乘风航海王', tier: 'S', stamp: '七海船长', epitaph: '一艘白帆走过三大洋与好望角，人生的罗盘永远指向最蔚蓝的自由。', hint: '开启航海梦想并保持高体质高心境终老' },
    { id: 'e_music_dean', name: '爱乐殿堂宗师', tier: 'A', stamp: '桃李乐坛', epitaph: '半个世纪的世界级演奏厅里，处处都回响着你门下弟子的琴声。', hint: '创立世界青年音乐学院' },
    { id: 'e_scholar_clan', name: '临海书香门第宗主', tier: 'A', stamp: '书香世家', epitaph: '一屋海风与万卷诗书，富贵如云烟，唯有书香传百代。', hint: '三十岁立下耕读传家并高智力收官' },
    { id: 'e_tea_sage', name: '云雾茶隐大宗师', tier: 'A', stamp: '茶道宗师', epitaph: '一壶岩茶品尽世态炎凉，笑谈间化干戈为玉帛，自在如风。', hint: '拥有武夷茶道宗师且心境极高走完一生' },
    { id: 'e_ink_legend', name: '当代兰亭书圣', tier: 'A', stamp: '当代书圣', epitaph: '笔走龙蛇惊风雨，一纸行草价值连城却全数化作山村书声。', hint: '拥有兰亭御笔传人并高颜值收官' },
    { id: 'e_quant_emperor', name: '华尔街暗影量化王', tier: 'A', stamp: '量化之王', epitaph: '在最狂暴的金融风暴里听见数学的静谧节奏，从容写就复利神话。', hint: '拥有量化博弈大脑且家境极高收官' },
    { id: 'e_dawn_baker', name: '清晨麦香治愈家', tier: 'B', stamp: '暖街匠人', epitaph: '每天五点亮起的窑炉暖光，比整座城市的霓虹更让人安心。', hint: '拥有清晨窑炉面包师并幸福终老' },
    { id: 'e_heirloom_keeper', name: '时光封存者 · 传家守夜人', tier: 'B', stamp: '传家守夜', epitaph: '把滚烫的一生封进手稿与档案，笑着交给下一代继续远航。', hint: '六十岁封存毕生手稿并平安终老（≥65岁）' }
  ];

  for (var t = 0; t < EXTRA_TALENTS.length; t++) C.TALENTS.push(EXTRA_TALENTS[t]);
  for (var ch = 0; ch < EXTRA_CHOICES.length; ch++) C.CHOICES.push(EXTRA_CHOICES[ch]);
  for (var ev = 0; ev < EXTRA_EVENTS.length; ev++) C.EVENTS.push(EXTRA_EVENTS[ev]);
  for (var fl = 0; fl < EXTRA_FILLERS.length; fl++) C.FILLER_POOL.push(EXTRA_FILLERS[fl]);
  for (var en = 0; en < EXTRA_ENDINGS.length; en++) C.ENDINGS.push(EXTRA_ENDINGS[en]);

  // ==================== 6 ANCESTRAL HEIRLOOMS (MULTI-GENERATION DYNASTY SYSTEM!) ====================
  var HEIRLOOMS = [
    { id: 'chronicle', maxLv: 5, baseCost: 60, stepCost: 55, name: '鎏金家谱', desc: '每级令转世先天命运点数 +1（最高 25 点分配）' },
    { id: 'abacus',    maxLv: 5, baseCost: 65, stepCost: 60, name: '青玉算盘', desc: '每级出生家境 +1，且每世命运星尘收益 +15%' },
    { id: 'compass',   maxLv: 5, baseCost: 75, stepCost: 70, name: '星象罗盘', desc: '每级自由模式重抽次数 +1，且金彩 SSR 神卡出率飙升' },
    { id: 'cauldron',  maxLv: 5, baseCost: 65, stepCost: 60, name: '百草药鼎', desc: '每级出生体质 +1，晚年寿元韧性大幅增强' },
    { id: 'study',     maxLv: 5, baseCost: 70, stepCost: 65, name: '紫檀文房', desc: '每级出生智力 +1，Lv.3/5 额外出生颜值 +1' },
    { id: 'casket',    maxLv: 5, baseCost: 90, stepCost: 85, name: '天机印匣', desc: '每级出生气运 +1，Lv.3 起转世可同时带走 2 项天赋！' }
  ];

  // ==================== 18 CLAIMABLE DYNASTY BOUNTIES ====================
  var BOUNTIES = [
    { id: 'lb_run1',   dust: 60,  target: 1,     stat: 'runs',        name: '初入轮回',   desc: '完整走完第 1 世人生' },
    { id: 'lb_run5',   dust: 130, target: 5,     stat: 'runs',        name: '五世传承',   desc: '家族累计传承 5 世人生' },
    { id: 'lb_run15',  dust: 260, target: 15,    stat: 'runs',        name: '十五世望族', desc: '家族累计传承 15 世人生' },
    { id: 'lb_end3',   dust: 80,  target: 3,     stat: 'endings',     name: '百味初尝',   desc: '图鉴点亮 3 个不同传奇结局' },
    { id: 'lb_end10',  dust: 180, target: 10,    stat: 'endings',     name: '十面人生',   desc: '图鉴点亮 10 个不同传奇结局' },
    { id: 'lb_end20',  dust: 320, target: 20,    stat: 'endings',     name: '半壁史诗',   desc: '图鉴点亮 20 个不同传奇结局' },
    { id: 'lb_end40',  dust: 680, target: 40,    stat: 'endings',     name: '全史圆满',   desc: '图鉴点亮 40 个不同传奇结局（达成全史）' },
    { id: 'lb_tal15',  dust: 90,  target: 15,    stat: 'talents',     name: '抽卡狂人',   desc: '图鉴收集 15 张天命神卡' },
    { id: 'lb_tal35',  dust: 200, target: 35,    stat: 'talents',     name: '星轨秘录',   desc: '图鉴收集 35 张天命神卡' },
    { id: 'lb_tal60',  dust: 480, target: 60,    stat: 'talents',     name: '万象天书',   desc: '集齐全部 60 张天命神卡（60/60）' },
    { id: 'lb_ssr1',   dust: 120, target: 1,     stat: 'ssrCount',    name: '初登天命',   desc: '解锁任意 1 个 SSR 级绝世结局' },
    { id: 'lb_ssr5',   dust: 320, target: 5,     stat: 'ssrCount',    name: '五绝传世',   desc: '解锁 5 个不同 SSR 级绝世结局' },
    { id: 'lb_sc12k',  dust: 140, target: 12000, stat: 'bestScore',   name: '万分传奇',   desc: '单世综合人生分突破 12,000' },
    { id: 'lb_sc18k',  dust: 280, target: 18000, stat: 'bestScore',   name: '绝代风华',   desc: '单世综合人生分突破 18,000' },
    { id: 'lb_daily1', dust: 100, target: 1,     stat: 'dailyWins',   name: '今日同命',   desc: '完成 1 次【今日同命】挑战' },
    { id: 'lb_daily3', dust: 220, target: 3,     stat: 'dailyStreak', name: '三日宿缘',   desc: '达成 3 天连续【今日同命】签到' },
    { id: 'lb_hl5',    dust: 140, target: 5,     stat: 'heirloomLv',  name: '家学初成',   desc: '六大传家宝累计淬炼 5 级' },
    { id: 'lb_hl18',   dust: 380, target: 18,    stat: 'heirloomLv',  name: '千年仙族',   desc: '六大传家宝累计淬炼 18 级' }
  ];

  var DYNASTY_RANKS = [
    { minGen: 1,  name: '微末崛起' },
    { minGen: 3,  name: '一方豪杰' },
    { minGen: 6,  name: '名动九州' },
    { minGen: 10, name: '百年巨族' },
    { minGen: 16, name: '镇世财阀' },
    { minGen: 25, name: '万界第一世家' }
  ];

  C.DYNASTY = {
    HEIRLOOMS: HEIRLOOMS,
    BOUNTIES: BOUNTIES,
    RANKS: DYNASTY_RANKS,
    ui: {
      dustFmt: function (n) { return '星尘 ' + n; },
      genFmt: function (g, rank) { return '第' + g + '代 · ' + rank; },
      dailyStreakFmt: function (n) { return '连签 ' + n + ' 天'; },
      tabDynasty: '传世神物',
      heirloomHead: '六大传世神物（跨代永久增益）',
      bountyHead: '十八项逆袭悬赏（点领海量星尘）',
      upgradeFmt: function (c) { return '淬炼 ' + c + '尘'; },
      maxLabel: '已满阶',
      claimFmt: function (d) { return '领 +' + d + '尘'; },
      claimLockedFmt: function (d) { return '+' + d + '尘'; },
      claimedLabel: '已领',
      dailyFairNote: '今日争霸为全服公平同题（逆天重开叠加神物属性）',
      dailyHookOpenFmt: function (st) {
        return '今日争霸：未破（首破+80星尘） · 连签 ' + st + ' 天 · 满3天+150 / 7天+350宝箱';
      },
      dailyHookDoneFmt: function (st) {
        var to3 = st < 3 ? (3 - st) : 0;
        var to7 = 7 - (st % 7 || 7);
        var nextTip = to3 > 0 ? ('再签' + to3 + '天领+150宝箱') : ('再签' + to7 + '天领+350宝箱');
        return '今日争霸：已破 ✓ · 连签 ' + st + ' 天 · ' + nextTip;
      },
      lackDust: '命运星尘不足，走完一世或领悬赏即可获得！',
      dustEarnedFmt: function (d, total, dailyBonus, chestBonus, isSpeedSkip) {
        if (isSpeedSkip) return '早夭速通不计日常星尘与连签（现有 ' + total + ' 星尘）';
        if (chestBonus > 0) return '本世星尘 +' + d + '（含今日同命与连签宝箱 +' + chestBonus + '）· 现有 ' + total;
        if (dailyBonus > 0) return '本世星尘 +' + d + '（含今日同命首破 +' + dailyBonus + '）· 现有 ' + total;
        return '本世凝结命运星尘 +' + d + '（现有 ' + total + ' 星尘）';
      },
      inheritMultiTitle: function (n) { return '轮回馈赠 · 锁选最多 ' + n + ' 张神卡带入下一世'; },
      inheritConfirm: '携选中神卡转世称霸 →'
    }
  };
})(window);
