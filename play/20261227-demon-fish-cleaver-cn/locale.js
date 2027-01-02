(function (root) {
  'use strict';

  var FISHES = [
    {
      id: 'silver_mackerel',
      stageNum: 1,
      name: '银鳞溜子',
      epithet: '菜市场头号泥滑滑',
      traitShort: '眼贼手快，专躲正中直劈',
      counterHint: '多剁几刀砍糙木板，或先切大葱引它凑近',
      tameShort: '别砍鱼，切满3截大葱/配菜喂饱它',
      tameHint: '别急着剁它，切满 3 截大葱摆成小山喂饱它',
      loreTitle: '鱼生手札 · 一 · 码头溜号王',
      loreStory: '它原本只是早市冰盆里最不起眼的小海鲭，却连着七天从七个大厨手里溜走。它说自己不是怕死，是还没看够深夜巷口那盏晃呀晃的暖黄吊灯。',
      releaseQuote: '行吧老陈，你这盏灯暖和，我留下来替你看夜摊！',
      quips: {
        dodge: ['哎哟差半寸！', '就这刀速？回去练十年！', '滋溜，剁了个寂寞！'],
        ignored: ['喂，看我啊！切葱算啥本事？', '你真不剁我了？我凑近瞧瞧', '葱香飘过来了，怪好闻的'],
        taunt: ['来呀，瞄准我脑门！', '木板都快被你剁哭了', '今晚夜宵改吃木屑吧'],
        spicy: ['嘶哈！哪来的朝天椒！', '尾巴着火啦别追我！', '辣得我方向盘失灵了！'],
        frozen: ['阿嚏！谁往板子上倒冰块！', '尾鳍冻僵啦动不了！', '冷得我鳞片直打哆嗦！'],
        hit: ['好快的反手刀！', '这下栽在老刀客手里了！', '切得还挺匀称！'],
        tamed: ['这口葱花真香，不跟你斗啦', '刀下留情？算你讲究！', '玻璃缸有我一个床位吧？']
      }
    },
    {
      id: 'oily_loach',
      stageNum: 2,
      name: '滑油泥鳅王',
      epithet: '十级漂移秋名山泥鳅',
      traitShort: '自带滑腻黏液，光滑板面一碰就飘',
      counterHint: '切青柠檬化黏液，撒粗盐或把木板砍出糙沟',
      tameShort: '先切青柠檬去油，再切配菜或素心刀轻点收服',
      tameHint: '切开青柠檬帮它洗去淤泥腥气，再切配菜喂饱或用素心刀轻点收服',
      loreTitle: '鱼生手札 · 二 · 沟渠漂移手',
      loreStory: '老巷拆迁前，它住在修车铺门口的雨水沟里，浑身沾满机油才学会打滑保命。洗掉那层厚油后，它其实只是一条爱听收音机评书的小泥鳅。',
      releaseQuote: '洗干净真清爽！以后夜里谁赖账，我溜去绊他一跤！',
      quips: {
        dodge: ['打滑喽，抓不住！', '自带润滑油，气不气？', '漂移过弯，刀锋吃灰！'],
        ignored: ['咦，你切柠檬干嘛？酸不酸？', '我蹭过去看看你在忙啥', '别光切配菜，理理我呀'],
        taunt: ['再砍八百刀你也摸不到边', '滑溜溜，全板我最秀！', '这案板太光了，像滑冰场'],
        spicy: ['辣油糊眼睛啦！', '哎呀滑过头撞板边了！', '救命，油里掺辣子啦！'],
        frozen: ['黏液结冰了！救命！', '怎么踩刹车停不下来！', '冰渣子卡住鱼尾啦！'],
        hit: ['惨了，柠檬破了我的功！', '这糙木板真刮肚皮！', '服了，老陈姜还是老的辣！'],
        tamed: ['柠檬味真好闻，泥点子全没了', '原来洗白白也能活得体面', '走，去后院大缸泡温泉！']
      }
    },
    {
      id: 'golden_carp',
      stageNum: 3,
      name: '黄金招财鲫',
      epithet: '全巷最爱抢镜的金鳞戏骨',
      traitShort: '刀一追就溜，越不理它越往刀口凑',
      counterHint: '别追鱼！专心切菜装无视，或静刃装睡等它自己上门',
      tameShort: '全程不追鱼，切齐4味配菜拼盘收服',
      tameHint: '全程一刀不追鱼，切满一桌四味拼盘让它当美食评委',
      loreTitle: '鱼生手札 · 三 · 橱窗头牌',
      loreStory: '它曾在茶楼门口的金鱼缸里被客人们夸了三年，茶楼倒闭后没人再看它一眼。它拼命往刀口下钻，不过是想听人再喊一声“这鱼真俊”。',
      releaseQuote: '老陈你眼光真毒，后院玻璃缸的头牌位置归我了！',
      quips: {
        dodge: ['别弄花我这身金漆！', '想拍合照得排队！', '慢了半拍，差点伤着我颜值'],
        ignored: ['喂！我这么亮眼你看不见？', '干嘛一直切菜，看我看我！', '睡着了？我凑刀底下喊醒你！'],
        taunt: ['全巷数我最上镜', '再剁也是给金鳞打光', '来，给本明星打个追光灯'],
        spicy: ['我的金鳞要被辣红啦！', '别拿辣椒熏我妆容！', '呛得眼泪都要掉下来了！'],
        frozen: ['冰块别贴脸，会起鸡皮疙瘩！', '造型冻住了动弹不得！', '快关冷气！'],
        hit: ['啊，破相了！', '竟然用欲擒故纵套路我！', '行，今天镜头全给你！'],
        tamed: ['这桌切工配得上本明星品鉴', '你终于肯夸我一句真俊了', '以后我天天帮你招揽夜宵客！']
      }
    },
    {
      id: 'puffer_king',
      stageNum: 4,
      name: '河豚气鼓鼓',
      epithet: '一点就炸的圆滚滚刺球',
      traitShort: '闻到刀风瞬间鼓成刺球弹开平砍',
      counterHint: '静刃装睡等它泄气，或用拍蒜/重刀震晕它',
      tameShort: '点「静刃装睡」陪它消气3次收服',
      tameHint: '静刃装睡三次陪它消气，绝不硬撞它的尖刺',
      loreTitle: '鱼生手札 · 四 · 嘴硬心软球',
      loreStory: '小刺球从小被大鱼欺负，学会了受委屈就立刻鼓成带刺的气球。其实只要旁边的人放下刀安静坐一会儿，它自己就会噗哧一声泄成软乎乎的小团子。',
      releaseQuote: '哼，我才不是被你哄好的，只是今晚风太温柔了。',
      quips: {
        dodge: ['弹开！当我是软柿子？', '刺球护体，震麻你的手！', '气鼓鼓，不许碰我！'],
        ignored: ['咦，他怎么放下刀不动了？', '噗哧，好像没危险，我松口气', '睡着啦？那我偷偷溜过去瞄一眼'],
        taunt: ['再劈还是弹飞你！', '哼，我有十八层脾气！', '剁不动吧，气不气？'],
        spicy: ['噗！辣得我漏气了！', '刺全炸弯啦好辣！', '打喷嚏把气喷光了！'],
        frozen: ['鼓到一半冻住了！', '变成带刺大冰球啦！', '好冷，气都吸不动！'],
        hit: ['哎呀趁我泄气偷袭！', '这记拍蒜把我都震懵了！', '算你摸清了我的脾气！'],
        tamed: ['噗哧，原来放下刀这么舒服', '你不凶我，我就不扎你', '后院水缸里记得给我留个安静角落']
      }
    },
    {
      id: 'rainbow_dancer',
      stageNum: 5,
      name: '七彩广场舞王鱼',
      epithet: '红裙红花压轴整活巨星',
      traitShort: '穿红褶裙戴小红花弹出 Music! 魔性尬舞嘲讽',
      counterHint: '趁它亮造型定格 0.85 秒瞬间劈下，或切辣椒/拍蒜打断节拍触发 7 秒超级狂切',
      tameShort: '别打断跳舞，陪跳完3轮红裙舞收服',
      tameHint: '在它跳舞时不打断，完整陪它跳完三轮招牌舞步',
      loreTitle: '鱼生手札 · 五 · 巷口领舞王',
      loreStory: '它每天傍晚隔着玻璃看广场阿姨跳拉丁舞，悄悄用塑料袋剪了红褶裙、捡了朵落花别在头顶。它说鱼生这么短，进锅前总得自己领舞一次。',
      releaseQuote: '老陈，明晚八点摊前放音乐，我穿红裙给你当招牌！',
      quips: {
        dodge: ['节奏不对，重来！', '旋转跳跃，你剁不到！', '这步探戈够不够丝滑？'],
        ignored: ['不看我跳舞？那我换大招！', '音乐起，全巷都给我看过来！', '切菜哪有我甩裙子好看！'],
        taunt: ['Music! 红裙一甩，全摊我最靓！', '小红花戴好，看我扭三圈！', '手剁麻了吧，跟不上拍子吧！'],
        spicy: ['哎哟抢拍了！辣椒烫脚！', '节拍全乱啦我的红裙！', '谁往舞池泼辣油！'],
        frozen: ['舞步卡顿了！动不了！', '滑冰迪斯科？停不下啦！', '头顶小红花结霜了！'],
        hit: ['完蛋，定格造型被抓住了！', '我的节拍被你一刀斩断！', '超级狂切？饶了我的红褶裙！'],
        tamed: ['谢谢你肯看完我整支舞！', '没人笑我疯，还给我打拍子！', '后院水缸今晚开深夜舞厅！']
      }
    },
    {
      id: 'leek_bass',
      stageNum: 6,
      name: '甩葱剑客黑鲈',
      epithet: '叼葱格挡的江湖独行侠',
      traitShort: '叼起案板大葱当佩剑，正面格挡菜刀',
      counterHint: '绕侧劈断它嘴里的大葱，或用拍蒜震落佩剑',
      tameShort: '拍蒜震落葱剑不伤鱼身，再切嫩姜收服',
      tameHint: '用拍蒜重震卸掉葱剑而不伤鱼身，再切嫩姜以礼相待',
      loreTitle: '鱼生手札 · 六 · 巷尾旧剑客',
      loreStory: '黑鲈曾在武侠片露天放映场下的水盆里住了半年，从此坚信有刀的地方就该有剑。虽然手里只有一根两块钱的大葱，架势却比谁都端得正。',
      releaseQuote: '老陈好刀法！这根葱赠你炝锅，在下后院候教！',
      quips: {
        dodge: ['看剑！大葱十三式！', '铛！这一刀我接下了！', '刀来葱挡，滴水不漏！'],
        ignored: ['阁下为何只切配菜不拔刀？', '莫非是传说中的无招胜有招？', '哼，看我递葱试探！'],
        taunt: ['一根大葱足以破你三百刀', '深夜刀客，不过如此！', '接我一记葱白点刺！'],
        spicy: ['好毒的辣椒暗器！', '眼睛睁不开，剑法乱了！', '卑鄙，竟往葱尖抹辣油！'],
        frozen: ['大葱冻成冰棍啦！', '寒气逼人，出剑慢了半拍！', '手滑握不住葱柄！'],
        hit: ['葱剑断了！好快的偏锋刀！', '甘拜下风，确是一代名刀！', '这一刀干净利落！'],
        tamed: ['断剑不伤身，老陈真君子也', '既有姜茶暖胃，恩怨一笔勾销', '后院玻璃缸，权当侠客隐居处！']
      }
    },
    {
      id: 'shadow_hairtail',
      stageNum: 7,
      name: '墨镜影分身带鱼',
      epithet: '夜摊最酷的银带特工',
      traitShort: '戴复古墨镜拉出两道银色残影迷惑落刀',
      counterHint: '切嫩生姜或泼老抽醋碟，真身沾墨立刻现形',
      tameShort: '切嫩姜/酱油显形后静刃不动收服',
      tameHint: '用嫩姜和香醋逼出全部残影后静刃不动，让它摘墨镜认输',
      loreTitle: '鱼生手札 · 七 · 银带魔术师',
      loreStory: '带鱼天生身子反光，总在霓虹灯下被人误认成三条。戴上捡来的迷你塑料墨镜后，它终于觉得自己像电影里那个不回头看爆炸的大人物。',
      releaseQuote: '墨镜戴久了看不清路，还是你后院那盏暖灯看得真切。',
      quips: {
        dodge: ['剁中残影啦，酷不酷？', '三条里猜猜哪条是我？', '墨镜一戴，谁也不爱！'],
        ignored: ['切姜干嘛？那股味冲我墨镜了！', '别泼酱油！弄脏我银西装！', '装睡？特工才不上当，先瞄一眼'],
        taunt: ['你斩的只是我的月光残影', '这速度连我尾巴风都摸不着', '墨镜反光，闪到眼没？'],
        spicy: ['辣雾熏得墨镜起雾了！', '分身撞一块去了！', '咳咳，酷炫形象崩了！'],
        frozen: ['残影全冻成冰条啦！', '动慢半拍，露出真身了！', '谁把冷库门打开了！'],
        hit: ['可恶，老抽脚印出卖了我！', '姜味一冲，分身全散了！', '墨镜掉了，今天我认栽！'],
        tamed: ['摘下墨镜一看，你这老头怪和善的', '不装酷了，实在累得慌', '后院缸里借我擦擦墨镜吧']
      }
    },
    {
      id: 'umbrella_grouper',
      stageNum: 8,
      name: '撑伞戏水石斑',
      epithet: '江南雨巷打伞雅客',
      traitShort: '小油纸伞挡竖劈，还会喷水冲平你的木板刀痕',
      counterHint: '横滑斜劈绕开伞面，或用碎冰冻水、粗盐锁地',
      tameShort: '别砸伞，撒粗盐画避雨圈再切配菜收服',
      tameHint: '撒粗海盐画避雨小亭再切配菜收服，素心刀轻点也能轻卸油纸伞',
      loreTitle: '鱼生手札 · 八 · 油纸伞客',
      loreStory: '老摊屋檐总漏雨，石斑曾躲在客人落下的破伞底下避过一场暴雨。它学着撑起竹骨油纸伞，只是怕这世上再也没有替自己遮风挡雨的地方。',
      releaseQuote: '屋檐修好了？那我收起伞，安心在你后院听雨。',
      quips: {
        dodge: ['油纸伞一挡，竖劈无用！', '哗啦！水花把你刀痕冲平喽！', '雨中漫步，刀锋难近！'],
        ignored: ['你撒盐干嘛，把地板弄得涩涩的', '切冰块？那我水花岂不是要结冰', '这老刀客倒挺沉得住气'],
        taunt: ['辛辛苦苦砍的糙痕，一口水全冲光！', '竖着劈？伞骨笑出声！', '江南烟雨，岂是莽夫能破？'],
        spicy: ['辣油溅到伞面啦！', '水花变辣汤，烫嘴！', '这雨怎么带火味儿！'],
        frozen: ['喷出来的水冻成冰溜子啦！', '伞柄粘在冰面上转不动！', '糟糕，收不住脚了！'],
        hit: ['居然横刀切进来！好刁钻的角度！', '水被冻住了，伞也护不住啦！', '佩服，老陈刀路多变！'],
        tamed: ['谢谢你留我这把伞完好无损', '有遮风挡雨的地方，谁愿漂泊呢', '今晚去后院听雨喝茶吧']
      }
    },
    {
      id: 'pot_armor_mantis',
      stageNum: 9,
      name: '铁甲皮皮大侠',
      epithet: '头顶锅盖的铁壁横冲王',
      traitShort: '头顶小铁锅盖硬抗轻刀，还会猛撞打乱节奏',
      counterHint: '用斩骨重刀或拍蒜震掉铁锅盖，再趁破甲一刀制胜',
      tameShort: '拍蒜重震飞铁锅盖后继续切蒜/配菜收服',
      tameHint: '用拍蒜重震或重刀震飞两层铁锅盖而不伤鱼体，再切蒜泥干杯',
      loreTitle: '鱼生手札 · 九 · 铁盖硬汉',
      loreStory: '它在海鲜大排档后厨顶着一只丢弃的小奶锅盖扛过了三个旺季。它把浑身绷得像块铁板，却忘了卸下盔甲后其实游得比谁都轻快。',
      releaseQuote: '卸了这铁锅盖，腰板真轻松！后院大缸归我站岗！',
      quips: {
        dodge: ['铛铛铛！砍在锅盖上火花四溅！', '铁壁冲锋，菜刀让道！', '轻刀刮痧，给大侠挠痒呢？'],
        ignored: ['拍大蒜？好冲的震动，锅盖在抖！', '别拿重刀瞄我天灵盖！', '哟，老头还挺沉稳，我撞过去试试'],
        taunt: ['来！正中铁锅盖，看谁手先麻！', '铜墙铁壁，刀枪不入！', '这副铁甲跟了我三年！'],
        spicy: ['辣雾钻进锅盖缝啦！', '熏得我看不清冲锋路线！', '锅盖里冒红烟了救命！'],
        frozen: ['锅盖冻在脑门上摘不下来！', '冲锋变冰面打转啦！', '铁甲太透寒了嘶！'],
        hit: ['咣当！我心爱的小锅盖飞了！', '破甲那一记太狠了！', '好家伙，连人带甲一起破！'],
        tamed: ['锅盖卸了，反而不用整天紧绷着了', '这蒜泥味地道，交你这个朋友！', '后院玻璃缸谁敢闹事，我替你顶着！']
      }
    },
    {
      id: 'sichuan_koi',
      stageNum: 10,
      name: '川渝火辣红鲤',
      epithet: '越吃朝天椒越狂飙的红油猛将',
      traitShort: '反向博弈！沾朝天椒反而加速狂飙，唯独怕碎冰与老抽香醋',
      counterHint: '千万别切朝天椒给它加 Buff！改用碎冰冻尾 + 老抽香醋减速',
      tameShort: '禁切辣椒！切碎冰+大葱/酱油降温收服',
      tameHint: '禁切辣椒！用碎冰与老抽香醋给它降火，再切脆大葱解腻收服',
      loreTitle: '鱼生手札 · 十 · 火锅底料精',
      loreStory: '它出生在老码头火锅店旁的活水池里，天天闻着牛油花椒香长大，脾气火爆得一点就着。其实它半夜总胃疼，最想喝一口清清凉凉的冰醋水。',
      releaseQuote: '嘶哈，这口冰醋真解辣！老陈你懂怎么顺毛！',
      quips: {
        dodge: ['切辣椒？谢啦，正好加满红油燃料！', '越辣我越快，追得上尾灯算你赢！', '火辣漂移，全场最烫！'],
        ignored: ['哟，切碎冰？别往我尾巴甩啊！', '香醋味儿！我最怕酸冰了！', '老陈你要干嘛，离冰块远点！'],
        taunt: ['再多切点朝天椒，我能飞起来！', '这点辣度刚够塞牙缝！', '红油滚滚，谁敢接招？'],
        spicy: ['爽！朝天椒就是我的氮气加速！', '火辣冲刺！谢谢大厨投喂！', '哈哈哈哈越辣越带劲！'],
        frozen: ['嘶！冰块克我！火全浇灭啦！', '冻住尾鳍飙不动了！', '香醋加冰，我的死穴啊！'],
        hit: ['糟了，火气被一盘冰醋压住了！', '这一刀凉飕飕的，真精准！', '服气，专挑我软肋打！'],
        tamed: ['这口冰醋解了三年的火气，舒坦！', '原来不发火游水也挺自在', '后院水缸记得多放几块冰！']
      }
    },
    {
      id: 'chameleon_mandarin',
      stageNum: 11,
      name: '千面戏精鳜鱼',
      epithet: '八秒换一套剧本的百变影帝',
      traitShort: '每 8 秒轮换红裙尬舞 / 墨镜分身 / 油纸伞 / 大葱剑四套绝活',
      counterHint: '看清它当下道具见招拆招：切姜破分身、拍蒜断舞步、横劈破纸伞',
      tameShort: '不伤鱼身，每次换装都切配菜鼓掌收服',
      tameHint: '不伤鱼身，每轮变身时切配菜为它的四套绝活鼓掌，谢幕收服',
      loreTitle: '鱼生手札 · 十一 · 老戏院常客',
      loreStory: '老巷尽头的戏院拆了，鳜鱼记住了一整本折子戏的行头和唱腔。它不停换装，是怕一旦停下来，这整条巷子就再没人记得戏台上的光。',
      releaseQuote: '好角儿总算遇着好观众！后院水缸便是我的新戏台！',
      quips: {
        dodge: ['换装！这一折演的是伞下听雨！', '看我影分身加红裙无缝切换！', '大葱剑出鞘，老陈可跟得上？'],
        ignored: ['台下老头咋不鼓掌？我换套戏服！', '切配菜当锣鼓点？倒也合拍！', '装睡？看戏哪能打瞌睡！'],
        taunt: ['Music! 影帝登场，四绝齐发！', '八秒一出新戏，你猜下招是啥？', '这一板三眼，老陈接得住吗？'],
        spicy: ['糟了，戏服沾了红椒油！', '唱腔破音啦好辣！', '这一折没排过辣椒戏！'],
        frozen: ['台步冻在半空啦！', '墨镜油纸伞全结冰了！', '冷场了冷场了救命！'],
        hit: ['好一记见招拆招的压轴刀！', '四套绝活竟全被你看穿！', '谢幕，这出戏演得痛快！'],
        tamed: ['难得老陈看得懂我四套行头', '戏台散了，幸好巷口还亮着这盏灯', '明晚后院开锣，我给你唱压轴！']
      }
    },
    {
      id: 'destiny_koi',
      stageNum: 12,
      name: '巷口归海锦鲤',
      epithet: '三十年前赴约而来的宿命大鱼',
      traitShort: '三阶段终极试炼：水浪冲痕 + 秘术换装 + 金光华尔兹终局对决',
      counterHint: '善用九味配菜联动与地形刀痕，抓住金光华尔兹定格或静刃破局',
      tameShort: '切齐葱/姜/蒜/柠檬四味不同配菜和平收服',
      tameHint: '切齐大葱、独头蒜、嫩姜、青柠四味不同配菜（或配素心刀），唤回三十年前的旧约',
      loreTitle: '鱼生手札 · 十二 · 三十年之约',
      loreStory: '三十年前老陈刚支起夜宵摊，第一晚只捕到一条巴掌大的红白小锦鲤。看它眼里映着整片星河，老陈心一软放它回了河。如今巷口快拆迁，它领着整河不肯认命的鱼来陪老陈守这最后一夜。',
      releaseQuote: '老陈，当年你放我入海；今晚换我们十二条鱼，陪你把灯点到天亮。',
      quips: {
        dodge: ['三十年不见，老陈刀法更稳了！', '金波一闪，且看你如何接招！', '来，拿出你压箱底的绝活！'],
        ignored: ['你切的是当年那桌葱姜蒜柠檬？', '熟悉的老味道，我还记得！', '放下刀歇口气吧，老朋友'],
        taunt: ['Music! 巷口最后一夜，跳支金光华尔兹！', '这一浪洗净木板，咱们从头过招！', '老陈，全巷的灯光都在看咱们呢！'],
        spicy: ['好烈的江湖气，呛得我眼眶发热！', '这一椒把三十年的回忆都炒香了！', '哈哈，还是你这摊位够味！'],
        frozen: ['月色如冰，倒把这夜照得透亮！', '好一记冰封江面！', '连我都慢了一步！'],
        hit: ['痛快！老陈，你仍是巷口第一刀客！', '这一刀斩不断三十年的缘分！', '这一夜，我赴约无憾！'],
        tamed: ['刀下留情三十载，归来仍是故人灯', '巷口夜摊不打烊，十二灵鱼永相伴', '老陈，咱去后院缸里看天亮吧！']
      }
    }
  ];

  var KNIVES = [
    {
      id: 'iron_cleaver',
      name: '老巷玄铁片刀',
      shortName: '片刀',
      tagline: '陈老蔫用了三十年的老伙计',
      perkDesc: '均衡稳健，每次剁木都能刻下扎实防滑刀痕',
      cost: 0,
      unlockHint: '初始自带'
    },
    {
      id: 'heavy_bone',
      name: '双刃斩骨重刀',
      shortName: '重刀',
      tagline: '沉声一响，震得案板发颤',
      perkDesc: '刀痕宽深加倍，震波可眩晕近身魔鱼并直接破铁锅盖甲',
      cost: 220,
      unlockHint: '工坊 220 铜钱锻造'
    },
    {
      id: 'sashimi_willow',
      name: '柳叶刺身薄刃',
      shortName: '薄刃',
      tagline: '出刀如银线，薄片似蝉翼',
      perkDesc: '起手极快，狂切奖励时间内多出初始鱼段并大幅提升切片得分',
      cost: 300,
      unlockHint: '工坊 300 铜钱锻造'
    },
    {
      id: 'nine_ring',
      name: '九环大砍刀',
      shortName: '九环刀',
      tagline: '环声清脆，专治花里胡哨',
      perkDesc: '挥刀震响打乱魔鱼闪避预判，显著削弱鱼类灵敏度',
      cost: 360,
      unlockHint: '工坊 360 铜钱锻造'
    },
    {
      id: 'garlic_smasher',
      name: '炭钢拍蒜刀',
      shortName: '拍蒜刀',
      tagline: '一掌拍下去，全桌配菜齐震荡',
      perkDesc: '拍击范围超大，切大蒜与辣椒触发大范围辛辣震波，晕杀后狂切得分飙升',
      cost: 420,
      unlockHint: '工坊 420 铜钱锻造'
    },
    {
      id: 'twin_shears',
      name: '鸳鸯双剪刃',
      shortName: '双剪刃',
      tagline: '左右开弓，双线封死退路',
      perkDesc: '单次落刀斩出交叉双刃轨迹，狂切阶段同样触发双斩封位',
      cost: 500,
      unlockHint: '工坊 500 铜钱锻造'
    },
    {
      id: 'bamboo_heart',
      name: '竹节素心钝刀',
      shortName: '素心刀',
      tagline: '留刀三分暖，化敌为故人',
      perkDesc: '留刀收服帮手：轻点鱼额不伤鱼命并加好感，配合本关配菜稳步收服',
      cost: 0,
      unlockHint: '首条魔鱼留刀收服即赠'
    },
    {
      id: 'wok_spatula',
      name: '炽红铁锅铲刀',
      shortName: '锅铲刀',
      tagline: '自带锅气余温，切菜就爆香',
      perkDesc: '切开大葱/大蒜/辣椒引爆「爆香热雾」减速魔鱼，并带来顶级狂切倍率',
      cost: 580,
      unlockHint: '工坊 580 铜钱锻造'
    }
  ];

  var BOARDS = [
    {
      id: 'camphor_wood',
      name: '三十年老樟木墩',
      tagline: '越剁越糙，自带老木清香',
      perkDesc: '木质柔和吃刀深，每道永久刀痕大幅增强局部防滑摩擦',
      cost: 0
    },
    {
      id: 'bluestone_slab',
      name: '江南青石水案',
      tagline: '冷润如玉，盐醋留痕极久',
      perkDesc: '石面难留深痕，但粗海盐、青柠檬与老抽香醋的粘滞减速翻倍',
      cost: 180
    },
    {
      id: 'iron_hoop_stump',
      name: '铁箍圆墩老砧',
      tagline: '一圈锻铁紧箍，回响如鼓',
      perkDesc: '重劈与拍蒜激起环状木砧震波，连震带晕封锁闪避窗口',
      cost: 320
    },
    {
      id: 'bamboo_drain',
      name: '竹编沥水大案',
      tagline: '疏水速干，辣油入纹生烟',
      perkDesc: '快速排干魔鱼喷水反制冲痕，辣椒油渗透竹纹扩大灼烧禁区',
      cost: 480
    }
  ];

  var INGREDIENTS = [
    {
      id: 'scallion',
      name: '青白大葱',
      shortName: '大葱',
      shortEffect: '切碎飘葱香，勾引魔鱼凑近偷看',
      comboHint: '配合炽红锅铲刀触发爆香热雾'
    },
    {
      id: 'garlic',
      name: '紫皮独头蒜',
      shortName: '独头蒜',
      shortEffect: '拍碎喷蒜气，令魔鱼狂打喷嚏眩晕 0.85 秒',
      comboHint: '拍蒜刀一拍覆盖大半案板'
    },
    {
      id: 'ginger',
      name: '水灵嫩生姜',
      shortName: '嫩姜',
      shortEffect: '去腥显形，瞬间震碎影分身假象',
      comboHint: '专克第 7 关墨镜带鱼与第 11 关千面鳜鱼'
    },
    {
      id: 'chili',
      name: '火红朝天椒',
      shortName: '朝天椒',
      shortEffect: '辣油灼脚乱窜，打断魔鱼尬舞触发超级狂切',
      comboHint: '注意！第 10 关川渝红鲤吃辣会反加速'
    },
    {
      id: 'lemon',
      name: '鲜切青柠檬',
      shortName: '青柠',
      shortEffect: '酸汁化油腻，破除泥鳅黏液盾并增防滑',
      comboHint: '专克第 2 关滑油泥鳅王'
    },
    {
      id: 'salt',
      name: '粗粒大海盐',
      shortName: '粗盐',
      shortEffect: '撒满防滑盐粒，大幅拉高局部阻力',
      comboHint: '在江南青石案上防滑效果翻倍'
    },
    {
      id: 'ice',
      name: '晶莹碎冰块',
      shortName: '碎冰',
      shortEffect: '冻僵鱼尾大幅减速，还能冻住石斑水花',
      comboHint: '专克第 10 关川渝火辣红鲤'
    },
    {
      id: 'soy_dish',
      name: '老抽香醋碟',
      shortName: '酱油',
      shortEffect: '泼墨留脚印显真身，粘住滑溜溜的鱼腹',
      comboHint: '配合嫩姜让分身无处遁形'
    },
    {
      id: 'tomato',
      name: '爆汁西红柿',
      shortName: '西红柿',
      shortEffect: '一刀剖两半再切四瓣，鲜红汁水粘滞鱼尾并勾起好奇',
      comboHint: '连续多刀切块最爽，还能用来和平喂鱼留刀'
    }
  ];

  var INGREDIENTS_BY_ID = {};
  for (var ii = 0; ii < INGREDIENTS.length; ii++) {
    INGREDIENTS_BY_ID[INGREDIENTS[ii].id] = INGREDIENTS[ii];
  }

  var PERKS = [
    // sandpaper (8)
    { id: 'sp_deep_groove', archetype: 'sandpaper', rarity: 'common', name: '深纹刨木', desc: '每次剁木刻下的案板糙度提升 35%' },
    { id: 'sp_coarse_grain', archetype: 'sandpaper', rarity: 'common', name: '老木糙纹', desc: '刀痕对魔鱼走位的摩擦减速效果提升 30%' },
    { id: 'sp_splinter_wide', archetype: 'sandpaper', rarity: 'common', name: '阔刃开沟', desc: '每刀影响周边更大一圈糙度网格' },
    { id: 'sp_salt_double', archetype: 'sandpaper', rarity: 'rare', name: '盐粒咬木', desc: '粗海盐附着在木纹上，防滑阻力提升 55%' },
    { id: 'sp_wood_curse', archetype: 'sandpaper', rarity: 'rare', name: '碎屑印记', desc: '刻痕糙度提升 45% 且全场积分提高 10%' },
    { id: 'sp_iron_edge', archetype: 'sandpaper', rarity: 'rare', name: '长刃破木', desc: '刀锋落点延伸 12% 且刻痕深度提高 25%' },
    { id: 'sp_wash_resist', archetype: 'sandpaper', rarity: 'common', name: '深痕防水', desc: '魔鱼泼水冲平刀痕的效果削弱 55%' },
    { id: 'sp_sandpaper_master', archetype: 'sandpaper', rarity: 'legend', name: '八百八十八刀', desc: '刻痕深 65%、摩擦强 45%，并将最终得分提高 18%' },
    // aroma_stun (7)
    { id: 'ar_garlic_boom', archetype: 'aroma_stun', rarity: 'common', name: '浓蒜呛鼻', desc: '拍碎独头蒜的震晕半径扩大 35%' },
    { id: 'ar_long_sneeze', archetype: 'aroma_stun', rarity: 'common', name: '连环喷嚏', desc: '蒜气令魔鱼打喷嚏眩晕的时间延长 35%' },
    { id: 'ar_scallion_lure', archetype: 'aroma_stun', rarity: 'common', name: '十里葱香', desc: '切大葱积累的魔鱼好奇吸引度提升 40%' },
    { id: 'ar_chili_blaze', archetype: 'aroma_stun', rarity: 'rare', name: '红油炙脚', desc: '朝天椒灼脚持续延长 45%，狂切加时 0.4 秒' },
    { id: 'ar_wok_fog', archetype: 'aroma_stun', rarity: 'rare', name: '深夜锅气', desc: '切配菜自带引燃爆香热雾，额外减速魔鱼 15%' },
    { id: 'ar_ginger_eye', archetype: 'aroma_stun', rarity: 'rare', name: '姜汁破妄', desc: '嫩姜显形效果提升 50% 且积分提高 8%' },
    { id: 'ar_banquet_master', archetype: 'aroma_stun', rarity: 'legend', name: '八味满汉震', desc: '蒜晕时长与半径大幅强化，狂切奖励倍率加 18%' },
    // sleep_ambush (7)
    { id: 'sl_fast_snore', archetype: 'sleep_ambush', rarity: 'common', name: '秒睡垂钓', desc: '静刃装睡的触发等待时间缩短 22%' },
    { id: 'sl_smug_bait', archetype: 'sleep_ambush', rarity: 'common', name: '呼噜诱敌', desc: '装睡时魔鱼主动凑到刀下挑衅的速度快 35%' },
    { id: 'sl_quiet_blade', archetype: 'sleep_ambush', rarity: 'common', name: '无声起手', desc: '抬刀起手时间缩短 12%，埋伏更难察觉' },
    { id: 'sl_ambush_fever', archetype: 'sleep_ambush', rarity: 'rare', name: '姜太公绝杀', desc: '装睡暴起命中额外加 0.7 秒狂切与 12% 积分' },
    { id: 'sl_dream_pierce', archetype: 'sleep_ambush', rarity: 'rare', name: '梦中破甲', desc: '装睡暴起无视鼓刺与铁甲，并提升 25% 留刀好感' },
    { id: 'sl_fish_nap', archetype: 'sleep_ambush', rarity: 'rare', name: '静夜催眠', desc: '魔鱼整体闪避灵敏度下降 16%' },
    { id: 'sl_angler_legend', archetype: 'sleep_ambush', rarity: 'legend', name: '无招胜有招', desc: '装睡极速触发，伏击得分涨 28% 且狂切加 0.9 秒' },
    // thin_slice (7)
    { id: 'ts_hair_edge', archetype: 'thin_slice', rarity: 'common', name: '雪白薄片', desc: '狂切阶段每片鱼段的积分提高 16%' },
    { id: 'ts_rapid_wrist', archetype: 'thin_slice', rarity: 'common', name: '疾风快腕', desc: '落刀起手与收刀冷却双双提速约 15%' },
    { id: 'ts_extra_sec', archetype: 'thin_slice', rarity: 'common', name: '午夜加钟', desc: '狂切奖励时间基础延长 0.6 秒' },
    { id: 'ts_twin_echo', archetype: 'thin_slice', rarity: 'rare', name: '一刀双影', desc: '狂切时 45% 概率额外弹飞一片鱼段且总分加 10%' },
    { id: 'ts_long_blade', archetype: 'thin_slice', rarity: 'rare', name: '长锋横扫', desc: '菜刀有效斩击长度扩大 20%' },
    { id: 'ts_combo_heat', archetype: 'thin_slice', rarity: 'rare', name: '连斩生财', desc: '连击积分增幅提升 18% 且铜钱收益加 12%' },
    { id: 'ts_sashimi_god', archetype: 'thin_slice', rarity: 'legend', name: '庖丁解鱼', desc: '单块切片分涨 28%、狂切加 0.9 秒、倍率再增 16%' },
    // frost_lock (7)
    { id: 'fl_frost_shard', archetype: 'frost_lock', rarity: 'common', name: '寒冰锁尾', desc: '碎冰冻结鱼尾的减速时长延长 35%' },
    { id: 'fl_lemon_grip', archetype: 'frost_lock', rarity: 'common', name: '重酸去油', desc: '青柠檬清除黏液与防滑增益提升 45%' },
    { id: 'fl_soy_anchor', archetype: 'frost_lock', rarity: 'common', name: '浓墨粘蹄', desc: '老抽香醋碟的粘滞减速效果提升 35%' },
    { id: 'fl_cold_steel', archetype: 'frost_lock', rarity: 'rare', name: '冷钢稳握', desc: '碎冰带来的刀面打滑降低 75%，狂切倍率加 10%' },
    { id: 'fl_permafrost', archetype: 'frost_lock', rarity: 'rare', name: '霜冻长留', desc: '全板配菜渍痕留存延长 40%，冰冻额外减速 12%' },
    { id: 'fl_counter_spicy', archetype: 'frost_lock', rarity: 'rare', name: '冰镇断拍', desc: '打断魔鱼尬舞的超级狂切奖励再增 20% 且总分加 10%' },
    { id: 'fl_glacier_lock', archetype: 'frost_lock', rarity: 'legend', name: '冰醋镇江湖', desc: '冻结延长 55%、渍痕留存加 50%，魔鱼闪避降 20%' }
  ];

  var ACHIEVEMENTS = [
    { id: 'ach_first_chop', name: '案板初响', desc: '在老樟木案板上劈下人生第一刀', rewardCoins: 20, secret: false },
    { id: 'ach_first_blood', name: '开张大吉', desc: '首次劈中成精灵鱼并拿下胜利', rewardCoins: 30, secret: false },
    { id: 'ach_first_tame', name: '刀下留情', desc: '首次以留刀方式和平收服 1 条成精灵鱼', rewardCoins: 60, secret: true },
    { id: 'ach_board_shredder', name: '菜板粉碎机', desc: '单局在案板上剁出至少 50 道永久刀痕', rewardCoins: 45, secret: false },
    { id: 'ach_sleep_angler', name: '姜太公垂钓', desc: '利用静刃装睡引诱魔鱼贴脸并一刀绝杀', rewardCoins: 50, secret: false },
    { id: 'ach_dance_breaker', name: '舞王终结者', desc: '打断魔鱼红裙尬舞触发 7 秒超级狂切', rewardCoins: 80, secret: false },
    { id: 'ach_garlic_sneeze', name: '蒜气冲天', desc: '累计用独头蒜把魔鱼呛晕 3 次', rewardCoins: 35, secret: false },
    { id: 'ach_chili_chaos', name: '红油乱窜', desc: '累计用朝天椒把魔鱼辣到失控 3 次', rewardCoins: 40, secret: false },
    { id: 'ach_lemon_master', name: '青柠去油师', desc: '累计用青柠檬洗破魔鱼黏液盾 2 次', rewardCoins: 40, secret: false },
    { id: 'ach_salt_warden', name: '撒盐封路官', desc: '累计撒出 3 处粗海盐防滑阵', rewardCoins: 40, secret: false },
    { id: 'ach_frost_keeper', name: '寒冰镇尾', desc: '累计用碎冰冻住魔鱼尾鳍 3 次', rewardCoins: 45, secret: false },
    { id: 'ach_ink_detective', name: '浓墨神探', desc: '在残影分身出现时，累计用老抽香醋揪出魔鱼真身 2 次', rewardCoins: 50, secret: false },
    { id: 'ach_wok_fog', name: '深夜爆炒魂', desc: '触发一次全板「爆香热雾」烟火联动', rewardCoins: 65, secret: false },
    { id: 'ach_fever_10', name: '利落快刀', desc: '单次狂切奖励时间内切出至少 10 块鱼段', rewardCoins: 45, secret: false },
    { id: 'ach_fever_20', name: '案板残影', desc: '单次狂切奖励时间内切出至少 20 块雪白鱼片', rewardCoins: 90, secret: false },
    { id: 'ach_one_shot', name: '一刀定乾坤', desc: '仅用 1 刀就精准拿下整条魔鱼', rewardCoins: 75, secret: true },
    { id: 'ach_peaceful_chef', name: '慈悲老刀客', desc: '零伤鱼身完成一次纯和平留刀收服', rewardCoins: 80, secret: true },
    { id: 'ach_stage_5', name: '红裙名场面', desc: '击败或收服第 5 关七彩广场舞王鱼', rewardCoins: 60, secret: false },
    { id: 'ach_stage_12', name: '巷口归海约', desc: '通关第 12 关巷口归海锦鲤终局之夜', rewardCoins: 150, secret: false },
    { id: 'ach_all_tamed', name: '巷口十二仙', desc: '收齐全部 12 条灵鱼，解锁后院玻璃缸真结局', rewardCoins: 260, secret: true },
    { id: 'ach_knives_3', name: '初成刀架', desc: '在厨刀工坊收集至少 3 把特性厨刀', rewardCoins: 50, secret: false },
    { id: 'ach_knives_8', name: '八刀齐鸣', desc: '在厨刀工坊收集全部 8 把特性厨刀', rewardCoins: 160, secret: false },
    { id: 'ach_boards_4', name: '四案镇摊', desc: '收集全部 4 块特性案板', rewardCoins: 120, secret: false },
    { id: 'ach_rogue_wave_3', name: '午夜首轮', desc: '无尽「深夜厨神」模式闯过第 3 波', rewardCoins: 55, secret: false },
    { id: 'ach_rogue_wave_6', name: '宵夜连轴', desc: '无尽「深夜厨神」模式闯过第 6 波', rewardCoins: 110, secret: false },
    { id: 'ach_rogue_wave_12', name: '不眠刀神', desc: '无尽「深夜厨神」模式闯过第 12 波', rewardCoins: 220, secret: false },
    { id: 'ach_daily_clear', name: '今日一刀', desc: '完成一次每日全服同题挑战', rewardCoins: 70, secret: false },
    { id: 'ach_versus_chef', name: '铁腕掌勺', desc: '非对称 1v1 中执刀扮演厨师获胜', rewardCoins: 60, secret: false },
    { id: 'ach_versus_fish', name: '全摊最欠揍的鱼', desc: '非对称 1v1 中扮演魔鱼耍宝获胜', rewardCoins: 60, secret: false },
    { id: 'ach_sandbox_mad', name: '后厨狂想家', desc: '在自由案板实验台累计狂剁 60 刀', rewardCoins: 40, secret: true },
    { id: 'ach_armor_breaker', name: '掀翻铁锅盖', desc: '成功震飞铁甲皮皮大侠头顶的小铁锅盖', rewardCoins: 55, secret: false },
    { id: 'ach_leek_disarm', name: '空手夺白葱', desc: '斩断甩葱剑客黑鲈口中的大葱佩剑', rewardCoins: 55, secret: false },
    { id: 'ach_umbrella_flank', name: '侧锋破纸伞', desc: '用斜劈绕开撑伞石斑的小油纸伞命中', rewardCoins: 55, secret: false },
    { id: 'ach_spicy_invert', name: '冰醋降火王', desc: '在川渝火辣红鲤吃辣狂飙时，用碎冰或老抽香醋成功降温反制', rewardCoins: 65, secret: false },
    { id: 'ach_watch_dance', name: '最佳舞伴', desc: '不打断红裙舞王鱼，完整欣赏完 1 轮招牌红裙舞步', rewardCoins: 55, secret: true },
    { id: 'ach_thousand_cuts', name: '八百八十八刀', desc: '生涯累计在案板上剁出 888 刀', rewardCoins: 140, secret: true }
  ];

  var POSTER_VERDICTS = {
    ZERO: {
      rank: '无',
      title: '案板保卫战幸存者',
      roast: '一刀没剁着鱼，倒把老樟木板剁出了九曲黄河。'
    },
    C: {
      rank: '丙',
      title: '切菜打杂学徒',
      roast: '葱姜蒜切得挺齐整，就是鱼还在旁边给你鼓掌。'
    },
    B: {
      rank: '乙',
      title: '巷口熟手刀客',
      roast: '摸清了魔鱼脾气，离镇住这条夜宵街只差半秒手速。'
    },
    A: {
      rank: '甲',
      title: '深夜快刀掌勺',
      roast: '刀锋带风、配菜联动，红裙舞王看了都把花摘了。'
    },
    S: {
      rank: '绝',
      title: '老巷传奇刀神',
      roast: '木屑翻飞间一刀定音，雪白鱼片薄得透出吊灯光。'
    },
    SS: {
      rank: '尊',
      title: '山海夜摊至尊',
      roast: '九味邪道信手拈来，十二条成精灵鱼齐齐抱拳服气。'
    },
    TAMED: {
      rank: '仁',
      title: '留刀故人灯',
      roast: '好刀未必见锋芒，留一盏暖灯，满缸灵鱼皆是故交。'
    }
  };

  var ENDINGS = {
    bladeMaster: {
      title: '江湖刀客正线 · 深夜第一刀',
      subtitle: '十二条成精灵鱼全数折服，巷口老摊名震全城',
      lines: [
        '最后一缕锅气散在凌晨四点的风里，老樟木案板上横七竖八的刀痕，像极了一张写满江湖故事的旧地图。',
        '十二条各怀绝技的灵鱼再也不敢在陈老蔫面前耍滑头，连那条最爱穿红褶裙的七彩舞王，也乖乖摘下小红花朝菜刀行了个礼。',
        '天快亮了，老陈擦净玄铁片刀挂回铁钩，笑着冲空荡荡的巷口喊了一声：明天半夜，照常开摊！'
      ]
    },
    sanctuaryTrue: {
      title: '隐藏冰山真结局 · 巷口故人灯',
      subtitle: '刀下留情三十载，满缸灵鱼共守长夜',
      lines: [
        '推开夜宵摊后院的木门，一盏暖黄玻璃大缸在月色下泛着柔光。十二条曾经上蹿下跳的魔鱼，如今安安静静游在一处。',
        '七彩鱼依然别着小红花给晚归的客人领舞，石斑收起油纸伞在角落听雨，三十年前放生的归海锦鲤轻轻贴着玻璃壁，映出老陈花白的鬓角。',
        '老陈放下竹节素心刀，给每条鱼撒了一撮嫩葱花。拆迁的通知贴在巷口又怎样？只要这盏灯还亮着，谁都不算无家可归。'
      ]
    }
  };

  var DFCLocale = {
    LANG: 'cn',
    TITLE: '这鱼成精了：深夜刀客',
    SUBTITLE: '老巷案板 · 十二魔鱼 · 邪道刀法',
    STORY_INTRO: {
      chefName: '陈老蔫',
      stallName: '巷口老陈深夜鱼摊',
      openingLine: '凌晨两点，暖灯晃动，案板上的鱼又眨眼了。'
    },
    HUD: {
      stage: '第 {n} 关',
      wave: '第 {n} 波',
      score: '积分',
      coins: '铜钱',
      chops: '刀数',
      pieces: '鱼块',
      gouges: '板糙',
      tameGauge: '留刀好感',
      feverTitle: '狂切奖励时间！',
      superFeverTitle: '断拍超级狂切！×2',
      feverSec: '{s} 秒',
      feverStats: '{c}刀 · {p}块',
      sleepBait: 'Zzz 静刃装睡中',
      danceBreak: '破防良机！',
      aromaFog: '爆香热雾！',
      skipFever: '跳过结算',
      feverFinishBanner: '切完停刀 · 正在点算战果…',
      resultWaitCue: '先收起手指看看成绩单，按钮这就来…',
      perkWaitCue: '先停刀歇口气，秘籍这就来…',
      starTargetShort: '★★★{score}分',
      starReached: '★★★达成!',
      starNeedMore: '3★差{diff}分',
      tameGuidePrefix: '收服',
      stageGuideTitle: '本关三星与收服秘籍',
      stageEntryTip: '3★需 ≥{score}分（2★ ≥{twoScore}分）· 收服：{tame}',
      resultStarRuleNeed: '3★需 ≥{score}分（还差 {diff} 分；断拍超级狂切×2/换好刀或留刀收服可拿3★）',
      resultStarRuleDoneTamed: '3★满分达成！（留刀和平收服，灵鱼已入住后院玻璃缸）',
      resultStarRuleDoneScore: '3★满分达成！（得分达到 ≥{score}分 高分门槛）',
      stageCardStar: '3★ ≥{score}分 · 2★ ≥{twoScore}分',
      pause: '暂停',
      resume: '继续',
      soundOn: '音效开',
      soundOff: '已静音',
      defeatTitle: '打烊超时！',
      versionLabel: '版本 v1.4.0',
      checkUpdate: '检查更新',
      dailyStreakLabel: '连签',
      RARITY_LABELS: {
        common: '家常',
        rare: '招牌',
        legend: '压轴'
      },
      ARCHETYPE_LABELS: {
        sandpaper: '砂纸减速',
        aroma_stun: '爆香震晕',
        sleep_ambush: '静刃钓鱼',
        thin_slice: '极速薄片',
        frost_lock: '碎冰控场'
      }
    },
    MODES: {
      story: {
        name: '故事剧场',
        short: '12 关',
        desc: '老陈与十二条成精灵鱼的深夜对决，兼藏留刀收服温情线'
      },
      roguelike: {
        name: '深夜厨神',
        short: '无尽肉鸽',
        desc: '限时连波挑战！36 条厨魂秘籍五大流派构筑，迎战双鱼协同与变异头目'
      },
      daily: {
        name: '今日一刀',
        short: '每日同题',
        desc: '全服同题三连魔鱼与限定词条，生成 3:4 深夜战报晒图比拼'
      },
      versus: {
        name: '1v1 耍宝战',
        short: '厨师vs魔鱼',
        desc: '一方执刀控场，一方演魔鱼极限漂移穿裙跳舞拉挑衅分'
      },
      sandbox: {
        name: '自由实验台',
        short: '脑洞沙盒',
        desc: '任选魔鱼、名刀、案板与满桌配菜，狂砍 888 刀随心实验'
      }
    },
    BUTTONS: {
      play: '开剁！',
      chop: '落刀',
      smash: '拍蒜重震',
      sleep: '静刃装睡',
      taunt: '穿裙跳舞',
      dash: '滑步闪躲',
      splash: '泼水冲痕',
      nextStage: '下一条魔鱼',
      retry: '再来一刀',
      workshop: '厨刀工坊',
      codex: '鱼生手札',
      sanctuary: '后院玻璃缸',
      achievements: '江湖成就',
      poster: '生成战报海报',
      savePoster: '长按保存海报',
      close: '关闭',
      back: '返回案板',
      equip: '装备',
      equipped: '已上阵',
      buy: '锻造解锁',
      locked: '未解锁',
      start1v1: '开局对决',
      swapSides: '攻守互换',
      resetBoard: '换新案板',
      spawnFish: '换条魔鱼',
      tameHint: '留刀秘诀',
      updateCheck: '版本与更新',
      continuePlay: '继续开摊',
      pickPerk: '收入秘籍',
      home: '回到夜摊',
      dockSmash: '拍蒜',
      dockSleep: '装睡',
      dockForge: '刀坊',
      dockTank: '鱼缸',
      dockHub: '巷口',
      sideActionsTitle: '快捷操作',
      sideRetry: '重来',
      sidePoster: '海报',
      allModes: '全部模式',
      notEnoughCoins: '铜钱不足',
      sharePoster: '分享战报',
      commentPhoto: '发图评论',
      clearKey: '清空',
      cashOut: '收摊结算',
      nextRound: '换边再战'
    },
    HINTS: {
      firstTap: '点案板，剁它！',
      cutBoard: '多剁案板砍出糙痕，拖慢魔鱼滑步！',
      ignoreBait: '先切旁边配菜装无视，气它自己凑过来！',
      sleepTrap: '按住不动或点装睡，等鱼贴刀脸再暴起一刀！',
      danceInterrupt: '趁红裙舞王定格瞬间落刀，或切辣椒断拍拿 7 秒超级狂切！',
      tameGuide: '不追鱼、切配菜喂饱或用竹节素心刀轻点，可触发隐藏留刀收服！',
      desktopControls: '左键劈砍 · 右键/空格拍蒜重震 · Q 静刃装睡 · 1-8 切名刀',
      mobileControls: '单指点按剁刀 · 点拍蒜键重震 · 停手 3.8 秒自动装睡诱敌',
      versusChef: '厨师方：点击落刀、砍糙案板、切配菜控场，劈中魔鱼即进狂切夺胜！',
      versusFish: '魔鱼方：操控滑步躲刀、泼水冲平刀痕、点「穿裙跳舞」攒满 100 挑衅分或撑满 45 秒即胜！',
      aromaCombo: '爆香热雾升腾！魔鱼视线模糊且移速骤降！'
    },
    VERSUS: {
      title: '非对称 1v1 · 厨师执刀 vs 魔鱼耍宝',
      subtitle: '两局攻守互换，看看谁才是深夜巷口真正的整活之王',
      chefRole: '老陈执刀方',
      fishRole: '成精灵鱼方',
      roundLabel: '第 {r}/2 局',
      tauntScore: '挑衅分 {n}/100',
      surviveTime: '倒计时 {s} 秒',
      chefWin: '厨师快刀制胜！魔鱼秒变雪白鱼片！',
      fishWin: '魔鱼耍宝封神！把厨师气到剁烂案板！',
      matchDraw: '势均力敌！今晚宵夜摊平分秋色！',
      swapNotice: '攻守互换！轮到你上案板耍宝啦！',
      onlineLobbyTitle: '深夜实时约战厅',
      quickMatch: '随机秒匹',
      createRoom: '开设夜摊房',
      localParty: '同屏双人派对',
      emotes: [
        '就这刀速？',
        'Music! 红裙起舞',
        '木板砍烂啦！',
        '吃我一记大蒜！',
        '滋溜躲过去喽',
        '好刀法，服了！',
        '再来一局！',
        '宵夜加根葱！'
      ],
      nicknames: [
        '巷口老陈',
        '深夜片鱼手',
        '红裙舞王鱼',
        '拍蒜狂魔',
        '姜太公本公',
        '秋名山泥鳅',
        '铁锅盖大侠',
        '青柠去油师',
        '八百八十八刀',
        '冰醋降温侠',
        '墨镜带鱼仔',
        '归海锦鲤客'
      ]
    },
    SANCTUARY: {
      title: '老陈后院玻璃缸',
      subtitle: '留刀收服的灵鱼都会在这里安家，陪你守着深夜的暖灯',
      emptyHint: '当前为后院演示灵鱼 · 点下方「收服秘籍」看每关怎么留刀收服入缸，点水面也能撒葱花喂鱼！',
      collectedCount: '已收服 {n} / 12 条灵鱼',
      visitHint: '点「撒一把嫩葱花」或直接点水面投喂，看灵鱼抢吃翻滚！',
      feedBtn: '撒一把嫩葱花',
      danceBtn: '放首广场舞曲',
      codexBtn: '收服秘籍',
      quoteLabel: '鱼生手札',
      trueEndingUnlocked: '十二灵鱼齐聚！查看隐藏温情真结局'
    },
    DAILY: {
      title: '今日一刀 · 全服同题',
      subtitle: '每日零点同步全服三连魔鱼与限定词条，晒出你的 3:4 深夜战报',
      seedLabel: '今日题号 #{date}',
      streakLabel: '连签',
      stageProgress: '第 {cur} / 3 关',
      modifierLabel: '今日摊位词条',
      modifiers: [
        { id: 'mod_slick', name: '夜雨回潮', desc: '板面初始偏滑，需多砍糙痕或撒粗盐立稳阵脚' },
        { id: 'mod_spicy', name: '川味加麻', desc: '满桌朝天椒，控场极爽但切忌喂给火辣红鲤' },
        { id: 'mod_fever', name: '午夜加钟', desc: '狂切奖励时间延长 2 秒，拼的就是手速与连片数' },
        { id: 'mod_zen', name: '静夜听风', desc: '装睡触发加速，姜太公埋伏流收益大涨' },
        { id: 'mod_feast', name: '九味拼盘', desc: '开局九味配菜齐全，鼓励花式联动破局' },
        { id: 'mod_dance', name: '舞厅返场', desc: '魔鱼格外爱穿红裙尬舞，抓准定格断拍一击冲分' }
      ],
      submitPoster: '生成今日战报海报',
      completedNote: '今日三连已完成，截图晒到评论区比比刀数吧！'
    },
    SANDBOX: {
      title: '自由案板实验台',
      subtitle: '零压力整活乐园：任选魔鱼、名刀、案板与配菜，测测 888 刀的物理极限',
      pickFish: '切换魔鱼',
      pickKnife: '切换名刀',
      pickBoard: '切换案板',
      dropIng: '丢一份配菜',
      clearGouges: '磨平案板',
      refillTable: '铺满九味菜',
      chaosMode: '舞王全员嗨跳'
    },
    FORGE: {
      masteryBtn: '精锻进阶 Lv.{lv}',
      masteryMax: '满阶圆满 MAX',
      freeGiftTag: '首鱼收服即赠',
      refundToast: '竹节素心刀现为剧情赠礼，已退还 450 铜钱！',
      masteryToast: '刀法精炼升至 Lv.{lv}！'
    },
    UI: {
      hotkeyRow1: '右键/空格 拍蒜 · Q 装睡',
      hotkeyRow2: 'R 重开 · F 刀坊 · G 鱼缸 · 1-8 丢菜',
      noSleepDance: '魔鱼正尬舞呢，装睡不管用！趁定格或切辣椒断拍',
      garlicSmash: '拍蒜震波！',
      sandboxPractice: '实验台自由演练',
      stageShort: '第{n}关',
      coinShort: '钱',
      gougeShort: '糙',
      inviteFallback: '来夜摊跟我 1v1 切鱼，房号：',
      waitingRoom: '等待对手 · 房号 #{code}',
      copyInviteBtn: '一键复制/分享房号',
      hideKeypad: '收起房号键盘 ▲',
      showKeypad: '输入 4 位房号加入 ▼',
      disconnectToast: '对手已断开连接，已切换回单机/同屏模式',
      onlineNoRestart: '联机对决中不可直接重开！',
      inviteCopied: '已复制房间邀请：#{code}',
      selectInvite: '请长按上方邀请文案复制 · #{code}',
      roomCodeHint: '房号 #{code}（长按上方邀请文案即可复制）'
    },
    POSTER: {
      brand: '这鱼成精了：深夜刀客',
      brandTag: '墨羽AI工作室',
      searchCta: '搜「这鱼成精了：深夜刀客」开玩',
      savedOk: '战报已保存！晒去评论区比手速',
      shareFallback: '已生成高清战报，长按或点保存后发给好友',
      commentFallback: '已生成高清战报，长按保存后去评论区发图吧！',
      noteChallenge: '发挑战笔记',
      benchLabel: '挑战对比',
      chopUnit: '{n}刀',
      chopSpeedUnit: '{n}刀 · {cps}/秒',
      plateUnit: '{n}盘',
      ratioUnit: '{r}倍均值',
      debateLine: '用了 {chops} 刀砍出 {slices} 块 · 不服来战，你排第几？',
      stampBlade: '老巷刀客印',
      stampTamed: '留刀故人印',
      dateLabel: '夜摊记录',
      stageLabel: '挑战科目',
      chopLabel: '总落刀数',
      sliceLabel: '狂切鱼块',
      tameLabel: '收服灵鱼',
      verdictLabel: '魔鱼毒舌点评',
      footerNote: '点案板即剁 · 十二魔鱼与九味邪道刀法',
      saveHint: '长按或截屏保存 3:4 深夜战报，晒出你的刀法段位'
    },
    COMPARE: {
      beatHeadline: '战力击败 {pct}% 夜摊挑战线',
      topBadge: '夜摊前 {top}%',
      liveRankBadge: '真实榜第 {rank} 名',
      tamedRare: '仅 {top}% 夜摊刀客完成留刀收服',
      pbNew: '破个人新高 +{diff}分',
      pbFirst: '本关首斩立榜',
      pbUp: '比上局多砍 +{diff}分',
      pbClose: '离个人最高差 {diff}分',
      vsAvgWin: '基准均值 {ratio} 倍（+{diff}分）',
      vsAvgLose: '暂低于基准均值 {diff}分',
      kitchenFlex: '手速 {cps} 刀/秒（老厨 {ratio} 倍）· 够摆 {dishes} 盘鱼',
      tamedFlex: '零伤鱼身和平收服 · 夜摊极少见仁心结局',
      nextGap: '再加 {gap} 分杀进夜摊前 {nextTop}%！',
      rulerAvg: '均值50%',
      ruler3Star: '3★86%',
      rulerTop: '前1%',
      hpLabel: '血量',
      shareFlex: '晒排名战报'
    },
    PERF_TIERS: {
      tamed_rare: { title: '仁心留刀大师', tag: '不伤一刀收服魔鱼，夜摊极少见' },
      legend_1: { title: '深夜无影刀王', tag: '顶尖手速，这条鱼连影都没看清' },
      god_5: { title: '大排档镇街刀神', tag: '一刀入魂，甩开绝大多数夜摊刀客' },
      master_15: { title: '老巷快刀大师', tag: '刀法飞快，稳居夜摊高分段位' },
      pro_35: { title: '夜市熟手大厨', tag: '刀法稳健，再冲一波就能进前15%' },
      rookie_60: { title: '菜场新手刀客', tag: '刚过夜摊中位线，试试断拍×2飙高分' },
      novice: { title: '被鱼戏耍的新手', tag: '手速还没过挑战线，敢再来翻盘吗' }
    },
    VERSION_MODAL: {
      version: '1.4.0',
      title: '深夜鱼摊版本手记 v1.4.0',
      notes: [
        '全面打磨 12 关战斗手感、刀痕防滑与魔鱼破招节奏，新增工坊名刀精锻进阶，首鱼留刀收服即赠素心刀',
        '升级 3D 菜刀握感、终局灵鱼造型、后院玻璃缸与 3:4 高清战报，支持夜摊挑战线与真实榜双轨对比',
        '重制干净单曲无缝循环配乐与均衡音效，新增版本配乐鸣谢与适龄提示'
      ],
      upToDate: '当前已是最新 v1.4.0 完整版（离线本地可随时畅玩）',
      offlineSafeNote: '本版本已完整适配手机竖屏与电脑横屏，进度自动保存',
      audioCredits: '配乐鸣谢：PeriTune (CC BY 4.0) · Kevin MacLeod (CC BY 3.0)',
      ageTip: '适龄提示：适合 8 周岁及以上玩家体验',
      aiNote: '部分背景音效经 AI 工具辅助创作并人工精修'
    },
    FISHES: FISHES,
    KNIVES: KNIVES,
    BOARDS: BOARDS,
    INGREDIENTS: INGREDIENTS,
    INGREDIENTS_BY_ID: INGREDIENTS_BY_ID,
    PERKS: PERKS,
    ACHIEVEMENTS: ACHIEVEMENTS,
    POSTER_VERDICTS: POSTER_VERDICTS,
    ENDINGS: ENDINGS,
    RARITY_LABELS: {
      common: '家常',
      rare: '招牌',
      legend: '压轴'
    },
    ARCHETYPE_LABELS: {
      sandpaper: '砂纸减速',
      aroma_stun: '爆香震晕',
      sleep_ambush: '静刃钓鱼',
      thin_slice: '极速薄片',
      frost_lock: '碎冰控场'
    }
  };

  root.DFCLocale = DFCLocale;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = DFCLocale;
  }
})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));
