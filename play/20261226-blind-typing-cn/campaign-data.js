/* 无字母盲打键盘：客制化大师 | 11大主题章节(330词库/66★/5类机制挑战) + 12客制化键帽 + 12机械轴体 x 3定位板(36声学) + 5项大师典藏 + 20项悬赏
 * Pure ES5, zero LLM em-dashes, 100% pure ASCII A-Z full pinyin so 26-Key QWERTY & 9-Key T9 are 100% deterministic!
 */
(function (global) {
  'use strict';

  var CHAPTERS = [
    {
      id: 'ch01_office', num: 1, diff: 1,
      name: '第1章 · 打工人早八', tag: '职场灵魂高频词',
      words: [
        ['youjiaban','又加班','YOUJIABAN'], ['daixinmoyu','带薪摸鱼','DAIXINMOYU'], ['fagongzile','发工资了','FAGONGZILE'],
        ['zhundianxiaban','准点下班','ZHUNDIANXIABAN'], ['buxiangkaihui','不想开会','BUXIANGKAIHUI'], ['kafeixuming','咖啡续命','KAFEIXUMING'],
        ['yiduluanhui','已读乱回','YIDULUANHUI'], ['mingtianfangjia','明天放假','MINGTIANFANGJIA'], ['wohaolei','我好累','WOHAOLEI'],
        ['shuaiqixiaban','帅气下班','SHUAIQIXIABAN'], ['jintianzhouwu','今天周五','JINTIANZHOUWU'], ['zaobaren','早八人','ZAOBAREN'],
        ['shoudaohaode','收到好的','SHOUDAOHAODE'], ['mashangban','马上办','MASHANGBAN'], ['jixugai','继续改','JIXUGAI'],
        ['kanyixia','看一下','KANYIXIA'], ['zailushang','在路上','ZAILUSHANG'], ['gangqichuang','刚起床','GANGQICHUANG'],
        ['dakachenggong','打卡成功','DAKACHENGGONG'], ['wufansha','午饭吃啥','WUFANCHISHA'], ['wuxiu','午休一下','WUXIUYIXIA'],
        ['zhoubaoxiewan','周报写完','ZHOUBAOXIEWAN'], ['baoxiaodan','报销单','BAOXIAODAN'], ['qingjiatiao','请假条','QINGJIATIAO'],
        ['nianzhongjiang','年终奖','NIANZHONGJIANG'], ['shengzhijiaxin','升职加薪','SHENGZHIJIAXIN'], ['zuihouyiban','最后一版','ZUIHOUYIBAN'],
        ['gaixuqiu','改需求','GAIXUQIU'], ['mingtianshuo','明天说','MINGTIANSHUO'], ['xianxiaban','先下班','XIANXIABAN']
      ]
    },
    {
      id: 'ch02_meme', num: 2, diff: 1,
      name: '第2章 · 热梗冲浪手', tag: '全网社交爆梗',
      words: [
        ['hedashui','喝大水','HEDASHUI'], ['zundujiadu','尊嘟假嘟','ZUNDUJIADU'], ['xiaosiwole','笑死我了','XIAOSIWOLE'],
        ['pofangle','破防了','POFANGLE'], ['zhenxiangdinglv','真香定律','ZHENXIANGDINGLV'], ['haojiahuo','好家伙','HAOJIAHUO'],
        ['wananhaomeng','晚安好梦','WANANHAOMENG'], ['qinghenaicha','请喝奶茶','QINGHENAICHA'], ['womeishi','我没事','WOMEISHI'],
        ['taixiafanle','太下饭了','TAIXIAFANLE'], ['chiguazhong','吃瓜群众','CHIGUAQUNZHONG'], ['haoyoudaoli','好有道理','HAOYOUDAOLI'],
        ['jueduikey','绝对可以','JUEDUIKEYI'], ['laotieliuliu','老铁六六','LAOTIELIULIU'], ['taiyoucaile','太有才了','TAIYOUCAILE'],
        ['shuiyihui','睡一会','SHUIYIHUI'], ['youduoba','有多远','YOUDUOYUAN'], ['shafazhanwei','沙发占位','SHAFAZHANWEI'],
        ['xiaobuhuole','笑不活了','XIAOBUHUOLE'], ['gandepiaoliang','干得漂亮','GANDEPIAOLIANG'], ['taishangle','太上头了','TAISHANGTOULE'],
        ['xiongdi','兄弟稳住','XIONGDIWENZHU'], ['zhejiuqu','这就去','ZHEJIUQU'], ['bieguanwo','别管我','BIEGUANWO'],
        ['haojiumei','好久没见','HAOJIUMEIJIAN'], ['taijuele','太绝了','TAIJUELE'], ['niubiplus','牛啊牛啊','NIUANIUA'],
        ['shiyixia','试一下','SHIYIXIA'], ['kanrenao','看热闹','KANRENAO'], ['zhenghuo','整活大师','ZHENGHUODASHI']
      ]
    },
    {
      id: 'ch03_foodie', num: 3, diff: 1,
      name: '第3章 · 深夜干饭魂', tag: '宵夜外卖必点',
      words: [
        ['bingmeishi','冰美式','BINGMEISHI'], ['shaokaotan','烧烤摊','SHAOKAOTAN'], ['chongqinghuoguo','重庆火锅','CHONGQINGHUOGUO'],
        ['xiaolongxia','小龙虾','XIAOLONGXIA'], ['luosifen','螺蛳粉','LUOSIFEN'], ['zhajipijiu','炸鸡啤酒','ZHAJIPIJIU'],
        ['zhenzhunaicha','珍珠奶茶','ZHENZHUNAICHA'], ['yangzhiganlu','杨枝甘露','YANGZHIGANLU'], ['hongshaorou','红烧肉','HONGSHAOROU'],
        ['gongbaojiding','宫保鸡丁','GONGBAOJIDING'], ['yuxiangrousi','鱼香肉丝','YUXIANGROUSI'], ['mapodoufu','麻婆豆腐','MAPODOUFU'],
        ['suancaiyu','酸菜鱼','SUANCAIYU'], ['maoxuewang','毛血旺','MAOXUEWANG'], ['sanwenyu','三文鱼','SANWENYU'],
        ['shuizhuniurou','水煮牛肉','SHUIZHUNIUROU'], ['tangcupaigu','糖醋排骨','TANGCUPAIGU'], ['jianbingguozi','煎饼果子','JIANBINGGUOZI'],
        ['roujiamo','肉夹馍','ROUJIAMO'], ['reganmian','热干面','REGANMIAN'], ['lanzhoulamian','兰州拉面','LANZHOULAMIAN'],
        ['guoqiaomixian','过桥米线','GUOQIAOMIXIAN'], ['shengjianbao','生煎包','SHENGJIANBAO'], ['xiaolongbao','小笼包','XIAOLONGBAO'],
        ['chaoshou','红油抄手','HONGYOUCHAOSHOU'], ['malatang','麻辣烫','MALATANG'], ['kaoyajuan','烤鸭卷','KAOYAJUAN'],
        ['tiramisu','提拉米苏','TILAMISU'], ['liulianpisa','榴莲披萨','LIULIANPISA'], ['bingqilin','冰淇淋','BINGQILIN']
      ]
    },
    {
      id: 'ch04_festive', num: 4, diff: 2, mod: 'nobksp',
      name: '第4章 · 节庆祈福夜', tag: '跨年新春吉言 · 禁退格',
      words: [
        ['shengdankuaile','圣诞快乐','SHENGDANKUAILE','xmas'], ['kuaniankuaile','跨年快乐','KUANIANKUAILE'], ['baofubaomei','暴富暴美','BAOFUBAOMEI'],
        ['pinganxile','平安喜乐','PINGANXILE'], ['jinlifuti','锦鲤附体','JINLIFUTI'], ['xinnianfacai','新年发财','XINNIANFACAI'],
        ['yanhuahaomei','烟花好美','YANHUAHAOMEI'], ['kuaniandaoshu','跨年倒数','KUANIANDAOSHU'], ['xinnianhaoyun','新年好运','XINNIANHAOYUN'],
        ['xuehuapiaopiao','雪花飘飘','XUEHUAPIAOPIAO'], ['shunfengshunshui','顺风顺水','SHUNFENGSHUNSHUI'], ['xinxiangshicheng','心想事成','XINXIANGSHICHENG'],
        ['wanshishunyi','万事顺意','WANSHISHUNYI'], ['caishendao','财神到','CAISHENDAO'], ['xinniandaji','新年大吉','XINNIANDAJI'],
        ['nianyefan','年夜饭','NIANYEFAN'], ['tuanyuanfan','团圆饭','TUANYUANFAN'], ['denglonggao','灯笼高挂','DENGLONGGAOGUA'],
        ['chunjielian','春联贴好','CHUNLIANTIEHAO'], ['yuanxiaojie','元宵佳节','YUANXIAOJIAJIE'], ['zhongqiuyue','中秋明月','ZHONGQIUMINGYUE'],
        ['xuyuanshu','许愿树','XUYUANSHU'], ['lingdangxiang','铃铛响','LINGDANGXIANG','xmas'], ['xingyuner','幸运儿','XINGYUNER'],
        ['fuxinggaozhao','福星高照','FUXINGGAOZHAO'], ['haoyunlianlian','好运连连','HAOYUNLIANLIAN'], ['riziyuetian','日子越甜','RIZIYUETIAN'],
        ['jixiangruyi','吉祥如意','JIXIANGRUYI'], ['xiaokouchangkai','笑口常开','XIAOKOUCHANGKAI'], ['suisuipingan','岁岁平安','SUISUIPINGAN']
      ]
    },
    {
      id: 'ch05_chat', num: 5, diff: 2, mod: 'blitz',
      name: '第5章 · 聊天秒回王', tag: '12秒限时秒回 · 拼手速',
      words: [
        ['niyijingdaole','你到了吗','NIDAOLEMA'], ['mashangchumen','马上出门','MASHANGCHUMEN'], ['dengwoyixia','等我一下','DENGWOYIXIA'],
        ['shimeishihou','什么时候','SHENMESHIHOU'], ['haodezhidao','好的知道','HAODEZHIDAO'], ['meiwentila','没问题啦','MEIWENTILA'],
        ['xiexielaoban','谢谢老板','XIEXIELAOBAN'], ['zhenbufangbian','真不好意思','ZHENBUHAOYISI'], ['zaiganma','在干嘛呢','ZAIGANMANE'],
        ['chifanlemei','吃饭了没','CHIFANLEMEI'], ['jintianhenleng','今天好冷','JINTIANHAOLENG'], ['jiadianyifu','多穿衣服','DUOCHUANYIFU'],
        ['zaodianxiuxi','早点休息','ZAODIANXIUXI'], ['biaojiuzhe','别熬夜了','BIEAOYELE'], ['wohaoxiangni','我好想你','WOHAOXIANGNI'],
        ['daojiafawo','到家发我','DAOJIAFAWO'], ['anquantuoda','安全到达','ANQUANDAODA'], ['bangwodai','帮我带杯','BANGWODAIBEI'],
        ['zhuangeini','转给你了','ZHUANGEINILE'], ['shoudaole','收到了呀','SHOUDAOLEYA'], ['fageidingwei','发个定位','FAGEDINGWEI'],
        ['dageidianhua','打个电话','DAGEDIANHUA'], ['kaishipinyu','开视频吧','KAISHIPINBA'], ['zhegehaokan','这个好看','ZHEGEHAOKAN'],
        ['maitale','买它买它','MAITAMAITA'], ['taihenle','太贵了吧','TAIGUILEBA'], ['zhemepianyi','这么便宜','ZHEMEPIANYI'],
        ['kuailaikan','快来看啊','KUAILAIKANA'], ['zhenshijuele','真是绝了','ZHENSHIJUELE'], ['xiaciyue','下次再约','XIACIZAIYUE']
      ]
    },
    {
      id: 'ch06_gamer', num: 6, diff: 2, mod: 'blitz',
      name: '第6章 · 电竞键盘侠', tag: '12秒开黑速打 · 极限响应',
      words: [
        ['shanghaoshang','上号开黑','SHANGHAOKAIHEI'], ['qifeila','直接起飞','ZHIJIEQIFEI'], ['wenzhu','稳住别浪','WENZHUBIELANG'],
        ['kaituandale','直接开团','ZHIJIEKAITUAN'], ['baohoushou','保护后排','BAOHUHOUPAI'], ['fayuyixia','发育一下','FAYUYIXIA'],
        ['naidalong','打大龙了','DADALONGLE'], ['tuitale','集合推塔','JIHETUITA'], ['sisha','四杀起飞','SISHAQIFEI'],
        ['wusha','五杀封神','WUSHAFENGSHEN'], ['chaoshhen','超神连胜','CHAOSHENLIANSHENG'], ['yixue','一血拿下','YIXUENAXIA'],
        ['kanyeshu','守住野区','SHOUZHUYEQU'], ['dundiao','蹲草丛里','DUNCAOCONGLI'], ['shanxian','交闪现了','JIAOSHANXIANLE'],
        ['meidanle','没大招了','MEIDAZHAOLE'], ['chengzhuang','神装成型','SHENZHUANGCHENGXING'], ['fanpan','绝地翻盘','JUEDIFANPAN'],
        ['lianzhan','十连胜啦','SHILIANSHENGLA'], ['shangwangzhe','上王者了','SHANGWANGZHELE'], ['chijila','大吉大利','DAJIDALI'],
        ['luodichenghe','落地成盒','LUODICHENGHE'], ['kongtou','追空投去','ZHUIKONGTOUQU'], ['suoquan','缩毒圈了','SUODUQUANLE'],
        ['youren','前面有人','QIANMIANYOUREN'], ['kuaijiuwo','快来救我','KUAILAIJIUWO'], ['shoupispeed','极限手速','JIXIANSHOUSU'],
        ['shuangpai','双排上分','SHUANGPAISHANGFEN'], ['bulao','别送人头','BIESONGRENTOU'], ['zailaiyiba','再来一把','ZAILAIYIBA']
      ]
    },
    {
      id: 'ch07_keycap', num: 7, diff: 2, mod: 'nobksp',
      name: '第7章 · 客制化发烧', tag: '发烧术语 · 禁退格纯盲',
      words: [
        ['jixiejianpan','机械键盘','JIXIEJIANPAN'], ['mangdajianshen','盲打键神','MANGDAJIANSHEN'], ['majiangyin','麻将音轴','MAJIANGYINZHOU'],
        ['shizizhou','石子音轴','SHIZIYINZHOU'], ['jingdianrong','静电容轴','JINGDIANRONGZHOU'], ['shengshui','润轴弹簧','RUNZHOUTANHUANG'],
        ['weixingzhou','调卫星轴','TIAOWEIXINGZHOU'], ['dingweiban','定位板材','DINGWEIBANCAI'], ['lvtuotuo','铝坨坨壳','LVTUOTUOKE'],
        ['sanmowuxian','三模无线','SANMOWUXIAN'], ['recha','热插拔座','RECHABAZUO'], ['gasket','软弹手感','RUANTANSHOUGAN'],
        ['pbtjianmao','双色键帽','SHUANGSEJIANMAO'], ['ersec','二色注塑','ERSEZHUSU'], ['ceke','侧刻无字','CEKEWUZI'],
        ['wuke','无刻盲打','WUKEMANGDA'], ['chufayali','触发压力','CHUFAYALI'], ['xianxingzhou','线性顺滑','XIANXINGSHUNHUA'],
        ['duanluozhou','提前段落','TIQIANDUANLUO'], ['qingzhou','清脆青轴','QINGCUIQINGZHOU'], ['chazhou','万能茶轴','WANNENGCHAZHOU'],
        ['hongzhou','轻盈红轴','QINGYINGHONGZHOU'], ['heizhou','重压黑轴','ZHONGYAHEIZHOU'], ['yindao','声音包满','SHENGYINBAOMAN'],
        ['xiaoyinmian','夹心消音','JIAXINXIAOYIN'], ['guangwu','南向灯位','NANXIANGDENGWEI'], ['kexinghua','客制化坑','KEZHIHUAKENG'],
        ['dajian','大键不肉','DAJIANBUROU'], ['tuishou','退烧键盘','TUISHAOJIANPAN'], ['feijian','键帽收藏','JIANMAOSHOUCANG']
      ]
    },
    {
      id: 'ch08_poetry', num: 8, diff: 3, mod: 'flash',
      name: '第8章 · 国风古韵集', tag: '2.2秒闪现记忆 · 诗词盲打',
      words: [
        ['chunmianbujue','春风十里','CHUNFENGSHILI'], ['mingyuejishi','明月清风','MINGYUEQINGFENG'], ['qingshanlvshui','青山绿水','QINGSHANLVSHUI'],
        ['yunjuanyunshu','云卷云舒','YUNJUANYUNSHU'], ['huakaiyueluo','花开花落','HUAKAIHUALUO'], ['xinghegun','星河滚烫','XINGHEGUNTANG'],
        ['shanhaike','山海可平','SHANHAIKEPING'], ['qingfengxulai','清风徐来','QINGFENGXULAI'], ['shuimodanqing','水墨丹青','SHUIMODANQING'],
        ['jiangnanyanyu','江南烟雨','JIANGNANYANYU'], ['taohuatan','桃花潭水','TAOHUATANSHUI'], ['changfengpolang','长风破浪','CHANGFENGPOLANG'],
        ['zhiguacanghai','直挂云帆','ZHIGUAYUNFAN'], ['feiliuzhixia','飞流直下','FEILIUZHIXIA'], ['yihongjiao','惊鸿一瞥','JINGHONGYIPIE'],
        ['fuyaozhishang','扶摇直上','FUYAOZHISHANG'], ['qingyunzhi','青云之志','QINGYUNZHIZHI'], ['ruoyouguang','心中有光','XINZHONGYOUGUANG'],
        ['shiguangjing','时光静好','SHIGUANGJINGHAO'], ['suiyueruge','岁月如歌','SUIYUERUGE'], ['renjianyan','人间烟火','RENJIANYANHUO'],
        ['fengyuwuzu','风雨无阻','FENGYUWUZU'], ['mengxiangcheng','梦想成真','MENGXIANGCHENGZHEN'], ['qiannianzhilian','千年之约','QIANNIANZHIYUE'],
        ['baidicheng','朝辞白帝','ZHAOCIBAIDI'], ['shudaonan','蜀道之难','SHUDAOZHINAN'], ['zuixiangmeng','醉里挑灯','ZUILITIAODENG'],
        ['jianqiru','剑气如霜','JIANQIRUSHUANG'], ['longteng','龙腾虎跃','LONGTENGHUYUE'], ['wenrouyishi','温柔以待','WENROUYIDAI']
      ]
    },
    {
      id: 'ch09_travel', num: 9, diff: 3, mod: 'flash',
      name: '第9章 · 环游地球村', tag: '2.2秒闪现记忆 · 城市地标',
      words: [
        ['beijinggugong','北京故宫','BEIJINGGUGONG'], ['shanghaiwaitan','上海外滩','SHANGHAIWAITAN'], ['chengduchunxilu','成都春熙路','CHENGDUCHUNXILU'],
        ['chongqinghongya','重庆洪崖洞','CHONGQINGHONGYADONG'], ['hangzhouxihu','杭州西湖','HANGZHOUXIHU'], ['suzhouyuanlin','苏州园林','SUZHOUYUANLIN'],
        ['xianbingmayong','西安城墙','XIANCHENGQIANG'], ['dalierhai','大理洱海','DALIERHAI'], ['lijianggucheng','丽江古城','LIJIANGGUCHENG'],
        ['xiamengulangyu','厦门鼓浪屿','XIAMENGULANGYU'], ['qingdaozhanqiao','青岛海边','QINGDAOHAIBIAN'], ['sanyayalongwan','三亚看海','SANYAKANHAI'],
        ['haerbinbingxue','哈尔滨冰雪','HAERBINBINGXUE'], ['changbaishan','长白山顶','CHANGBAISHANDING'], ['jiuzhaigou','九寨沟水','JIUZHAIGOUSHUI'],
        ['zhangjiajie','张家界峰','ZHANGJIAJIEFENG'], ['guilinshanshui','桂林山水','GUILINSHANSHUI'], ['huangshan','黄山云海','HUANGSHANYUNHAI'],
        ['lasa','拉萨布宫','LASABUGONG'], ['xinjiangkana','新疆喀纳斯','XINJIANGKANASI'], ['beijiguang','冰岛极光','BINGDAOJIGUANG'],
        ['fushishan','富士山雪','FUSHISHANXUE'], ['balitieta','巴黎铁塔','BALITIETA'], ['aierps','阿尔卑斯','AERBEISI'],
        ['shenzhenwan','深圳湾畔','SHENZHENWANPAN'], ['guangzhouta','广州塔','GUANGZHOUTA'], ['nanjingfuzi','南京夫子庙','NANJINGFUZIMIAO'],
        ['changshajuzi','长沙橘子洲','CHANGSHAJUZIZHOU'], ['wuhan','武汉黄鹤楼','WUHANHUANGHELOU'], ['xianggang','维多利亚港','WEIDUOLIYAGANG']
      ]
    },
    {
      id: 'ch10_hell', num: 10, diff: 3, mod: 'master',
      name: '第10章 · 地狱绕口令', tag: '禁退格+限时 · 终极大魔王',
      words: [
        ['huafeihuihuifa','化肥挥发','HUAFEIHUIFA'], ['hongliyulvliyu','红鲤绿鲤','HONGLILVLI'], ['shishizi','十只狮子','SHIZHISHIZI'],
        ['chiputao','吃葡萄皮','CHIPUTAOPI'], ['pilipala','噼里啪啦','PILIPALA'], ['xilihutu','稀里糊涂','XILIHUTU'],
        ['lianyegaixuqiu','连夜改需求','LIANYEGAIXUQIU'], ['buhaoyisi','不好意思','BUHAOYISI'], ['shouzhibuzai','手指不听话','SHOUZHIBUTINGHUA'],
        ['banzhang','粉红墙上','FENHONGQIANGSHANG'], ['fenhongfeng','粉红凤凰','FENHONGFENGHUANG'], ['niunai','牛郎恋刘娘','NIULANGLIANLIUNIANG'],
        ['sishishisi','四是四十','SISHISISHI'], ['baibaibai','白石白塔','BAISHIBAITA'], ['heihua','黑化肥发灰','HEIHUAFEIFAHUI'],
        ['huihuafei','灰化肥挥发','HUIHUAFEIHUIFA'], ['qiaogu','敲鼓打锣','QIAOGUDALUO'], ['maimao','买帽卖帽','MAIMAOMAIMAO'],
        ['zhizhi','知之为知之','ZHIZHIWEIZHIZHI'], ['pangpao','葡萄皮不吐','PUTAOPIBUTU'], ['banzhuan','搬砖不累','BANZHUANBULEI'],
        ['shizheng','实事求是','SHISHIQIUSHI'], ['zhuanzhuan','转圈圈呀','ZHUANQUANQUANYA'], ['qiliang','凄凄惨惨','QIQICANCAN'],
        ['miaomiaowu','妙不可言','MIAOBUKEYAN'], ['kuaikuailele','快快乐乐','KUAIKUAILELE'], ['pingpinganan','平平安安','PINGPINGANAN'],
        ['gaogaoxingxing','高高兴兴','GAOGAOXINGXING'], ['mimizaza','密密麻麻','MIMIMAMA'], ['jianshuwang','客制化键神','KEZHIHUAJIANSHEN']
      ]
    },
    {
      id: 'ch11_viral27', num: 11, diff: 2, isHot: true, mod: 'master',
      name: '第11章 · 2027热梗王', tag: '禁退格+限时 · 热梗翻车区',
      words: [
        ['yilaoshile','已老实了','YILAOSHILE'], ['nazalema','那咋了嘛','NAZALEMA'], ['banweitaizhong','班味太重','BANWEITAIZHONG'],
        ['caotaibanzi','草台班子','CAOTAIBANZI'], ['shuilinglingde','水灵灵的','SHUILINGLINGDE'], ['songchiganman','主打松弛','ZHUDASONGCHI'],
        ['yingkonglewo','硬控了我','YINGKONGLEWO'], ['guaikeaide','怪可爱的','GUAIKEAIDE'], ['cuipidagongren','精神股东','JINGSHENGUDONG'],
        ['jingshenmeili','情绪稳定','QINGXUWENDING'], ['baodemeiwenti','包的没问题','BAODEMEIWENTI'], ['chouxiangdashi','抽象大师','CHOUXIANGDASHI'],
        ['chunaizhanshen','含金量高','HANJINLIANGGAO'], ['tezhongbingshi','赛博搭子','SAIBODAZI'], ['qingxujiazhi','情绪价值','QINGXUJIAZHI'],
        ['wutongshangban','无痛上班','WUTONGSHANGBAN'], ['shuangwenjuben','爽文剧本','SHUANGWENJUBEN'], ['zhijiekaibai','直接开摆','ZHIJIEKAIBAI'],
        ['fengganlaman','疯感拉满','FENGGANLAMAN'], ['kuaitaobiekan','快逃别看','KUAITAOBIEKAN'], ['zhenshitaijue','真是太绝','ZHENSHITAIJUE'],
        ['dianzizhacai','熬夜冠军','AOYEGUANJUN'], ['meishibani','没事吧你','MEISHIBANI'], ['zhuanfajinli','反内卷王','FANNEIJUANWANG'],
        ['yanwobenren','演我本人','YANWOBENREN'], ['saiboyangsheng','赛博养生','SAIBOYANGSHENG'], ['jujueneihao','拒绝内耗','JUJUENEIHAO'],
        ['ganjinshoushou','赶紧收手','GANJINSHOUSHOU'], ['xianyanbaoa','纯属整活','CHUNSHUZHENGHUO'], ['haodongxiya','云端摸鱼','YUNDUANMOYU']
      ]
    }
  ];

  // Flatten all 330 words into global.BLIND_WORDS
  var ALL_WORDS = [];
  for (var c = 0; c < CHAPTERS.length; c++) {
    var ch = CHAPTERS[c];
    for (var w = 0; w < ch.words.length; w++) {
      var tuple = ch.words[w];
      var py = String(tuple[2]).toUpperCase().replace(/[^A-Z]/g, '');
      ALL_WORDS.push({
        id: tuple[0],
        word: tuple[1],
        pinyin: py,
        pack: ch.id,
        chapterIdx: c,
        seasonal: tuple[3] || ''
      });
    }
  }

  var THEMES = [
    { id: 'ivory',    cost: 0,   name: '象牙黄铜', desc: '经典复古象牙白 PBT 配拉丝黄铜定位板', sw: 'linear-gradient(135deg,#fbf8f0,#d4a045)' },
    { id: 'graphite', cost: 0,   name: '石墨暗灰', desc: '低调阳极氧化石墨灰配星月白高反差键帽', sw: 'linear-gradient(135deg,#4b5563,#1e293b)' },
    { id: 'glacier',  cost: 0,   name: '冰川透蓝', desc: '极地清冷冰川蓝配晶透水滴背光',       sw: 'linear-gradient(135deg,#e0f2fe,#0284c7)' },
    { id: 'festive',  cost: 0,   name: '跨年红金', desc: '绯红鎏金限定涂装，新春盲打仪式感拉满', sw: 'linear-gradient(135deg,#dc2626,#f59e0b)' },
    { id: 'matcha',   cost: 140, name: '宇治抹茶', desc: '温润抹茶釉面陶瓷键帽与竹青底壳',       sw: 'linear-gradient(135deg,#d9f99d,#15803d)' },
    { id: 'sakura',   cost: 180, name: '落樱粉黛', desc: '樱花粉渐变键帽配深莓红阳极外壳',       sw: 'linear-gradient(135deg,#fbcfe8,#be185d)' },
    { id: 'cyber',    cost: 240, name: '赛博霓虹', desc: '荧光青紫激光暗黑键帽，电竞感爆棚',     sw: 'linear-gradient(135deg,#38bdf8,#a855f7)' },
    { id: 'obsidian', cost: 300, name: '黑曜鎏金', desc: '纯黑磨砂键帽镶嵌24K金边定位条',       sw: 'linear-gradient(135deg,#18181b,#eab308)' },
    { id: 'sunset',   cost: 360, name: '落日微醺', desc: '蜜桃琥珀暮色配色，晚霞氛围治愈手感',   sw: 'linear-gradient(135deg,#fdba74,#be123c)' },
    { id: 'celadon',  cost: 420, name: '天青汝窑', desc: '宋韵天青瓷釉质感与暖玉温润光晕',       sw: 'linear-gradient(135deg,#a5f3fc,#0f766e)' },
    { id: 'stealth',  cost: 500, name: '碳纤潜行', desc: '纯黑无光极简特工风，盲打极客终极之选', sw: 'linear-gradient(135deg,#334155,#020617)' },
    { id: 'aurora',   cost: 640, name: '北境极光', desc: '深空翡翠紫霞极光涂层，满星大师典藏',   sw: 'linear-gradient(135deg,#34d399,#6366f1)' }
  ];

  var SWITCHES = [
    { id: '01', cost: 0,   name: '01 麻将音·石子轴', desc: '深沉闷响 · 越敲越上头' },
    { id: '02', cost: 0,   name: '02 红轴 ABS',      desc: '轻盈顺滑 · 干脆利落' },
    { id: '03', cost: 0,   name: '03 黑轴 PBT',      desc: '厚重扎实 · 低沉直下' },
    { id: '04', cost: 0,   name: '04 茶轴 PBT',      desc: '微段落感 · 温润均衡' },
    { id: '05', cost: 0,   name: '05 青轴 Click',    desc: '清脆咔哒 · 强段落声' },
    { id: '06', cost: 0,   name: '06 水晶紫 Linear', desc: '通透脆响 · 麻将珠感' },
    { id: '07', cost: 0,   name: '07 静电容 EC',     desc: '柔润沉闷 · 顶级解压' },
    { id: '08', cost: 0,   name: '08 客制化大键',    desc: '饱满腔体 · 卫星轴厚响' },
    { id: '09', cost: 160, name: '09 脆弹提前段落',  desc: '提前大段落 · 脆弹回响' },
    { id: '10', cost: 220, name: '10 奶油厚润线性',  desc: '奶油厚润 · 丝滑低闷' },
    { id: '11', cost: 320, name: '11 复古弹簧打字',  desc: '金属清鸣 · 打字机灵魂' },
    { id: '12', cost: 480, name: '12 釉面陶瓷雨滴',  desc: '釉面清脆 · 顶级雨滴声' }
  ];

  var PLATES = [
    { id: 'fr4',   name: 'FR4 均衡', desc: '通透饱满 · 经典麻将声底' },
    { id: 'brass', name: '黄铜清脆', desc: '高频清亮 · 金属脆响回弹' },
    { id: 'pc',    name: 'PC 闷弹',  desc: '低沉软弹 · 极致丝滑解压' }
  ];

  // 5 Master Prestige Sinks (850-2,200 Keycaps, total 7,600 -> grand sink 11,560 caps for 10-100h mastery)
  var PRESTIGE = [
    { id: 'pr_tungsten', cost: 850,  name: '钨钢配重底壳',   desc: '大师声学改装 · 沉稳底座金纹边框，按键更稳厚' },
    { id: 'pr_stab',     cost: 1150, name: '手润卫星轴套件', desc: '大键无钢丝杂音 · 敲击背光波纹强化' },
    { id: 'pr_poron',    cost: 1500, name: 'Poron 满配声音包', desc: '夹心底棉全拉满 · 键盘底座星光流溢' },
    { id: 'pr_artisan',  cost: 1900, name: '24K 鎏金个性帽', desc: '典藏纯金定位条 + 专属大师战报印章' },
    { id: 'pr_monolith', cost: 2200, name: 'CNC 钛合金铭牌', desc: '终极客制化殿堂徽记 · 全场黑金星环光效' }
  ];

  var BOUNTIES = [
    { id: 'bt_ch1',     caps: 80,  target: 1,   stat: 'chaptersCleared', name: '初入盲打',   desc: '通关任意 1 个主题章节（准度≥60%）' },
    { id: 'bt_ch5',     caps: 160, target: 5,   stat: 'chaptersCleared', name: '半程老手',   desc: '通关 5 个不同主题章节' },
    { id: 'bt_ch10',    caps: 340, target: 10,  stat: 'chaptersCleared', name: '十章破阵',   desc: '通关 10 个不同主题章节' },
    { id: 'bt_viral27', caps: 180, target: 1,   stat: 'viral27Cleared',  name: '热梗冲浪',   desc: '通关第11章【2027热梗王】（准度≥60%）' },
    { id: 'bt_duel1',   caps: 120, target: 1,   stat: 'duelsPlayed',     name: '双人对决',   desc: '完成任意 1 局【双人盲打竞速】对决' },
    { id: 'bt_dual5',   caps: 220, target: 5,   stat: 't9Cleared',       name: '九键宗师',   desc: '在 9 键模式下通关 5 个不同章节' },
    { id: 'bt_dual10',  caps: 440, target: 10,  stat: 't9Cleared',       name: '双栖键圣',   desc: '在 9 键模式下通关 10 个以上章节' },
    { id: 'bt_st12',    caps: 100, target: 12,  stat: 'totalStars',      name: '星芒初现',   desc: '26键与9键双模式累计摘得 12★' },
    { id: 'bt_st36',    caps: 240, target: 36,  stat: 'totalStars',      name: '星轨熟练',   desc: '累计摘得 36★ 盲打精通星' },
    { id: 'bt_st54',    caps: 480, target: 54,  stat: 'totalStars',      name: '满星传奇',   desc: '累计摘得 54★（满分66★）' },
    { id: 'bt_perf5',   caps: 120, target: 5,   stat: 'perfectWords',    name: '五词零错',   desc: '累计打出 5 个 100% 全中词条' },
    { id: 'bt_perf30',  caps: 260, target: 30,  stat: 'perfectWords',    name: '三十连准',   desc: '累计打出 30 个 100% 全中词条' },
    { id: 'bt_perf100', caps: 500, target: 100, stat: 'perfectWords',    name: '百词神指',   desc: '累计打出 100 个 100% 全中词条' },
    { id: 'bt_end5',    caps: 140, target: 5,   stat: 'bestEndless',     name: '无尽初阶',   desc: '【无尽生存】单局连续答对 5 词' },
    { id: 'bt_end15',   caps: 320, target: 15,  stat: 'bestEndless',     name: '无尽战神',   desc: '【无尽生存】单局连续答对 15 词' },
    { id: 'bt_daily1',  caps: 100, target: 1,   stat: 'dailyWins',       name: '每日打卡',   desc: '完成任意 1 期【今日5词】正式测试' },
    { id: 'bt_daily3',  caps: 240, target: 3,   stat: 'dailyStreak',     name: '三日手感',   desc: '达成连续 3 天【今日5词】打卡' },
    { id: 'bt_spd5',    caps: 160, target: 50,  stat: 'bestSpeedX10',    name: '疾风拇指',   desc: '单局达成 5.0 键/秒以上且准度≥85%' },
    { id: 'bt_gear3',   caps: 180, target: 3,   stat: 'unlockedGear',    name: '外设玩家',   desc: '在工坊解锁任意 3 款进阶键帽或轴体' },
    { id: 'bt_gear8',   caps: 420, target: 8,   stat: 'unlockedGear',    name: '客制化大师', desc: '在工坊解锁 8 款进阶键帽或轴体' }
  ];

  var RANKS = [
    { minStars: 0,  name: '盲打新手' },
    { minStars: 6,  name: '摸鱼打字员' },
    { minStars: 16, name: '手感达人' },
    { minStars: 30, name: '客制化发烧友' },
    { minStars: 46, name: '盲打宗师' },
    { minStars: 60, name: '无刻键神' }
  ];

  global.BLIND_WORDS = ALL_WORDS;
  global.BLIND_LAB = {
    CHAPTERS: CHAPTERS,
    THEMES: THEMES,
    SWITCHES: SWITCHES,
    PLATES: PLATES,
    PRESTIGE: PRESTIGE,
    BOUNTIES: BOUNTIES,
    RANKS: RANKS,
    MAX_STARS: CHAPTERS.length * 2 * 3 // 11 chapters x 2 modes x 3 stars = 66 stars
  };
})(window);
