(function () {
  var DICT = {
    en: {
      brandTitle: "YU MO Playables",
      brandSub: "Daily Instant Micro-Games · YU MO AI LAB",
      studioNavBtn: "Official Studio Site →",
      heroBadge: "NEW PLAYABLES DAILY · ZERO DOWNLOADS",
      heroHeading: "60-Second Playables You Can't Stop Retrying",
      heroDesc: "Built daily by YU MO AI LAB (墨羽AI工作室). Crisp tactile audio, 1-second mechanics, multi-platform App launches, and instant shareable score cards.",
      spotEyebrow: "OFFICIAL STUDIO HOME · YU MO AI LAB",
      spotTitle: "Steam & iOS Indie Games, Apple-Native Apps & AI Craft",
      spotDesc: "Love our daily playables? Visit our main studio website to explore flagship games like Stacking Legends, Pickpocket Papa, Takeout Odyssey, Worthii & our enterprise AI work.",
      spotCta: "Visit Official Studio Site →",
      arcadeKicker: "INSTANT PLAY ARCADE · WEB + APP QR ACCESS",
      arcadeTitle: "Tap Any Card to Play, or Scan to Open in App",
      countFmt: "{n} Playable(s) Live",
      playNow: "Play Instantly →",
      altLangBtn: "中文版",
      qrBtn: "Scan / Apps",
      filterAll: "All Games",
      filterWeb: "Web Instant",
      filterBili: "Bilibili Toy",
      filterXhs: "Xiaohongshu",
      filterDouyin: "Douyin Xiaozhan / Card",
      platRowLabel: "Direct Platform Access & App QR",
      platWeb: "Web H5",
      platBili: "Bilibili",
      platXhs: "RedNote (XHS)",
      platDouyin: "Douyin Xiaozhan",
      statusLive: "Live",
      statusScan: "Scan App",
      statusReview: "In Review",
      statusSoon: "Soon",
      modalEyebrow: "MULTI-PLATFORM ACCESS · DIRECT LINKS & SCAN TO OPEN IN APP",
      webCardTitle: "Mobile Web Instant Play",
      webCardDesc: "Scan with Phone Camera or Safari/Chrome to launch fullscreen with zero download.",
      biliCardTitle: "Bilibili Toy (B站互动游戏)",
      biliCardDesc: "Open directly on desktop or scan with the Bilibili App for cloud saves & leaderboards.",
      xhsCardTitle: "Xiaohongshu Mini-Tool (小红书)",
      xhsCardDescLive: "Scan with the Xiaohongshu App scanner to launch fullscreen, or search the exact title in-app.",
      xhsCardDescReview: "Currently in Xiaohongshu review. Play instantly on Web or Bilibili while review completes.",
      dyCardTitle: "Douyin Interactive Card (抖音)",
      dyCardDescLive: "Open directly or scan with the Douyin App to tap the playable card on the video.",
      openDirect: "Open Page ↗",
      openInApp: "Open in App ↗",
      copyLink: "Copy Link",
      copySearch: "Copy Search Name",
      copiedLink: "Direct link copied!",
      copiedSearch: "App search name copied: ",
      searchLabel: "In-App Search: ",
      socialsTitle: "Follow Daily Drops Across Platforms",
      lobbyEyebrow: "LIVE MULTIPLAYER ARENA · REAL-TIME PUBLIC ROOMS",
      lobbySubOk: "Connected ({region} · {ms}ms). Join an open room below or host one inside any game's Online Lobby!",
      lobbySubOff: "Live Arena online. Open any game and tap the top \"Online Lobby\" pill to host or quick-match!",
      lobbyStatsFmt: "{online} Online · {rooms} Open Room(s)",
      lobbyReadyFmt: "Live Arena Ready · Tap any game to host",
      lobbyOnlineOnlyFmt: "{online} Online · Host a room anytime",
      lobbyRefresh: "Refresh",
      lobbyJoinBtn: "Join Room →",
      lobbyEmptyFmt: "No open public rooms right now. Jump straight into any multiplayer game below and tap \"Online Lobby → Create Room\"!",
      lobbyHostPrefix: "Host: ",
      ftStudio: "Official Studio Site",
      ftPrivacy: "Privacy",
      ftTelemetry: "Telemetry Notice",
      ftSupport: "Support",
      ftPress: "Press Kit"
    },
    "zh-Hans": {
      brandTitle: "墨羽互动游乐场",
      brandSub: "点开即玩 · 零下载 · 多平台 App 扫码直达",
      studioNavBtn: "访问墨羽官网 →",
      heroBadge: "每日原创互动小游戏 · 网页直玩 / B站 / 小红书 / 抖音",
      heroHeading: "点开就停不下来的 60 秒指尖挑战",
      heroDesc: "由墨羽AI工作室（YU MO AI LAB）每日原创。真实解压音效、1秒上手，支持网页即玩与 B站 / 小红书 / 抖音各平台到达页及手机扫码直达。",
      spotEyebrow: "墨羽AI工作室官方主站 · YU MO AI LAB",
      spotTitle: "探索我们的 Steam / iOS 独立游戏、苹果原生应用与企业 AI 转型",
      spotDesc: "喜欢这里的每日小游戏？欢迎回到墨羽AI工作室官网，查看《堆叠传说》《扒手奶爸》《外卖呢》《值得么》等旗舰作品与全部联系方式。",
      spotCta: "前往墨羽工作室官网 →",
      arcadeKicker: "全平台免费即玩大厅 · 支持到达页直达与手机扫码打开 App",
      arcadeTitle: "点卡片立刻开玩，或扫码在各平台 App 打开",
      countFmt: "已上线 {n} 款互动小游戏",
      playNow: "网页即玩 →",
      altLangBtn: "EN",
      qrBtn: "扫码 / App 玩",
      filterAll: "全部作品",
      filterWeb: "网页直玩",
      filterBili: "B 站 Toy",
      filterXhs: "小红书小工具",
      filterDouyin: "抖音小站 / 互动卡",
      platRowLabel: "各平台到达页与扫码直达",
      platWeb: "网页版",
      platBili: "B站 Toy",
      platXhs: "小红书",
      platDouyin: "抖音小站",
      statusLive: "直达",
      statusScan: "扫码玩",
      statusReview: "审核中",
      statusSoon: "即将上线",
      modalEyebrow: "全平台到达页与手机扫码直达 · 拿起手机扫一下就能在 App 打开试玩",
      webCardTitle: "手机网页版（免下载即玩）",
      webCardDesc: "手机相机、微信或浏览器扫一扫，1 秒全屏开玩（同步支持中英文）。",
      biliCardTitle: "B 站 Toy 互动小游戏",
      biliCardDesc: "电脑可直接点直达页，手机用 B 站 App「扫一扫」直接进游，同步全系云存档与榜单。",
      xhsCardTitle: "小红书小工具",
      xhsCardDescLive: "用小红书 App「扫一扫」直接全屏开玩，或在小红书内搜索下方小工具全称进入。",
      xhsCardDescReview: "当前正在小红书审核队列中，过审后自动开放扫码直达；可先玩网页版或 B 站版。",
      dyCardTitle: "抖音互动卡 / 抖音小站",
      dyCardDescLive: "点击直达或用抖音 App「扫一扫」，进入作品页左下角互动卡立刻开玩。",
      openDirect: "打开到达页 ↗",
      openInApp: "在 App 打开 ↗",
      copyLink: "复制直达链接",
      copySearch: "复制名称去搜",
      copiedLink: "已复制到达页链接！",
      copiedSearch: "已复制小工具名称，去 App 搜索即可：",
      searchLabel: "App 内搜：",
      socialsTitle: "全平台同步更新 · 欢迎关注合集",
      lobbyEyebrow: "🌐 全站实时在线联机大厅 · 真人公开房直进开黑",
      lobbySubOk: "已接通 {region}（{ms}ms）。下方有真人公开房可一键挤进，也可任进一款游戏点顶部「联机大厅」1 秒建房！",
      lobbySubOff: "实时联机服务器在线。任进一款游戏，点顶部「🟢 联机大厅」即可秒匹或建房开黑！",
      lobbyStatsFmt: "全站在线 {online} 人 · 等待公开房 {rooms} 个",
      lobbyReadyFmt: "实时联机已就绪 · 进任一游戏一键开黑",
      lobbyOnlineOnlyFmt: "全站在线 {online} 人 · 随时一键开房",
      lobbyRefresh: "刷新大厅",
      lobbyJoinBtn: "一键挤进房 →",
      lobbyEmptyFmt: "当前暂无等待中的公开房。点下方任一热门联机游戏，进顶部「🟢 联机大厅」即可 1 秒开公开房或随机秒匹！",
      lobbyHostPrefix: "房主：",
      ftStudio: "墨羽官网",
      ftPrivacy: "隐私说明",
      ftTelemetry: "匿名统计说明",
      ftSupport: "支持与反馈",
      ftPress: "媒体资料"
    },
    "zh-Hant": {
      brandTitle: "墨羽互動遊樂場",
      brandSub: "點開即玩 · 免下載 · 多平台 App 掃碼直達",
      studioNavBtn: "前往墨羽官網 →",
      heroBadge: "每日原創互動小遊戲 · 網頁 / B站 / 小紅書 / 抖音",
      heroHeading: "點開就停不下來的 60 秒指尖挑戰",
      heroDesc: "由墨羽AI工作室（YU MO AI LAB）每日原創。真實解壓音效、1秒上手，支援各平台到達頁與手機掃碼直開 App。",
      spotEyebrow: "墨羽AI工作室官方主站 · YU MO AI LAB",
      spotTitle: "探索我們的 Steam / iOS 獨立遊戲、蘋果原生應用與 AI 創作",
      spotDesc: "喜歡這些每日小遊戲嗎？歡迎前往墨羽工作室主站探索《堆疊傳說》《扒手奶爸》《外賣呢》《值得麼》等完整作品。",
      spotCta: "造訪墨羽工作室官網 →",
      arcadeKicker: "全平台免費即玩大廳 · 支援到達頁與掃碼開 App",
      arcadeTitle: "點擊卡片立即開玩，或掃碼開啟 App",
      countFmt: "已上線 {n} 款互動小遊戲",
      playNow: "網頁即玩 →",
      altLangBtn: "EN",
      qrBtn: "掃碼 / App 玩",
      filterAll: "全部作品",
      filterWeb: "網頁直玩",
      filterBili: "B 站 Toy",
      filterXhs: "小紅書",
      filterDouyin: "抖音小站 / 互動卡",
      platRowLabel: "各平台到達頁與掃碼直達",
      platWeb: "網頁版",
      platBili: "B站 Toy",
      platXhs: "小紅書",
      platDouyin: "抖音小站",
      statusLive: "直達",
      statusScan: "掃碼玩",
      statusReview: "審核中",
      statusSoon: "即將上線",
      modalEyebrow: "全平台到達頁與手機掃碼直達 · 掃一掃即可在 App 開啟試玩",
      webCardTitle: "手機網頁版（免下載即玩）",
      webCardDesc: "手機相機或瀏覽器掃一掃，1 秒全螢幕開玩。",
      biliCardTitle: "B 站 Toy 互動小遊戲",
      biliCardDesc: "電腦可直接點到達頁，手機用 B 站 App 掃一掃即可進入遊玩。",
      xhsCardTitle: "小紅書小工具",
      xhsCardDescLive: "用小紅書 App 掃一掃直接全螢幕開玩，或在 App 內搜尋名稱進入。",
      xhsCardDescReview: "目前小紅書審核中，過審後將自動開放掃碼直達。",
      dyCardTitle: "抖音互動卡 / 抖音小站",
      dyCardDescLive: "點擊直達或用抖音 App 掃一掃，透過作品互動卡即可開玩。",
      openDirect: "開啟到達頁 ↗",
      openInApp: "在 App 開啟 ↗",
      copyLink: "複製連結",
      copySearch: "複製名稱去搜",
      copiedLink: "已複製連結！",
      copiedSearch: "已複製小工具名稱：",
      searchLabel: "App 內搜：",
      socialsTitle: "全平台同步更新",
      lobbyEyebrow: "🌐 全站即時線上連線大廳 · 真人公開房直進開黑",
      lobbySubOk: "已連線 {region}（{ms}ms）。點擊公開房一鍵進房，或進遊戲點頂部「連線大廳」1 秒建房！",
      lobbySubOff: "即時連線伺服器在線。進入任一款遊戲點頂部「🟢 連線大廳」即可開黑！",
      lobbyStatsFmt: "全站線上 {online} 人 · 公開等待房 {rooms} 間",
      lobbyReadyFmt: "即時連線已就緒 · 進任一遊戲一鍵開黑",
      lobbyOnlineOnlyFmt: "全站線上 {online} 人 · 隨時一鍵開房",
      lobbyRefresh: "重新整理",
      lobbyJoinBtn: "一鍵進房 →",
      lobbyEmptyFmt: "目前暫無等待中的公開房。點下方熱門連線遊戲，開頂部「🟢 連線大廳」1 秒建房或秒匹！",
      lobbyHostPrefix: "房主：",
      ftStudio: "墨羽官網",
      ftPrivacy: "隱私權",
      ftTelemetry: "匿名統計說明",
      ftSupport: "支援與回報",
      ftPress: "媒體資料"
    },
    ja: {
      brandTitle: "YU MO Playables",
      brandSub: "毎日新作の60秒ミニゲーム · Web / 各アプリQR対応",
      studioNavBtn: "スタジオ公式サイト →",
      heroBadge: "毎日新作公開 · ダウンロード不要 · QRでアプリ起動",
      heroHeading: "一度触ると止まらない60秒ミニゲーム",
      heroDesc: "YU MO AI LAB（墨羽AIスタジオ）が毎日届ける触覚サウンド＆スコア挑戦型ミニゲーム集。Web即プレイ＆各プラットフォームQR直通対応。",
      spotEyebrow: "OFFICIAL STUDIO HOME · YU MO AI LAB",
      spotTitle: "Steam・iOS インディーゲーム＆Appleアプリも制作中",
      spotDesc: "公式サイトで『Stacking Legends』『Pickpocket Papa』『Takeout Odyssey』『Worthii』などの主要作品もご覧ください。",
      spotCta: "スタジオ公式サイトへ →",
      arcadeKicker: "INSTANT PLAY ARCADE · MULTI-PLATFORM QR",
      arcadeTitle: "カードをタップして即プレイ・QRでアプリ起動",
      countFmt: "{n} 作品を公開中",
      playNow: "今すぐプレイ →",
      altLangBtn: "中文",
      qrBtn: "QR / アプリ",
      filterAll: "すべて",
      filterWeb: "Web即プレイ",
      filterBili: "Bilibili",
      filterXhs: "RED (小紅書)",
      filterDouyin: "Douyin",
      platRowLabel: "プラットフォーム直通＆QR",
      platWeb: "Web",
      platBili: "Bilibili",
      platXhs: "小紅書",
      platDouyin: "Douyin",
      statusLive: "公開中",
      statusScan: "QR起動",
      statusReview: "審査中",
      statusSoon: "準備中",
      modalEyebrow: "MULTI-PLATFORM ACCESS · 直通リンク＆アプリQRコード",
      webCardTitle: "スマホWeb即プレイ",
      webCardDesc: "スマホカメラでQRを読み取ると、ダウンロード不要ですぐ遊べます。",
      biliCardTitle: "Bilibili Toy",
      biliCardDesc: "PCは直接リンクから、スマホはBilibiliアプリのQRスキャンで起動できます。",
      xhsCardTitle: "Xiaohongshu Mini-Tool",
      xhsCardDescLive: "小紅書アプリのQRスキャンで全画面起動、またはアプリ内検索で開けます。",
      xhsCardDescReview: "現在審査中です。公開まではWeb版またはBilibili版でお楽しみください。",
      dyCardTitle: "Douyin Interactive Card",
      dyCardDescLive: "直接リンクまたはDouyinアプリのQRスキャンからカードを起動できます。",
      openDirect: "ページを開く ↗",
      openInApp: "アプリで開く ↗",
      copyLink: "リンクをコピー",
      copySearch: "検索名をコピー",
      copiedLink: "リンクをコピーしました！",
      copiedSearch: "検索名をコピーしました：",
      searchLabel: "アプリ内検索：",
      socialsTitle: "各プラットフォームで毎日配信中",
      lobbyEyebrow: "🌐 リアルタイム対戦ロビー · 公開ルーム一覧",
      lobbySubOk: "{region} 接続中（{ms}ms）。公開ルームに参加するか、各ゲームの「Online Lobby」から部屋を作成！",
      lobbySubOff: "オンライン対戦対応。各ゲーム上部の「Online Lobby」からすぐマッチングできます！",
      lobbyStatsFmt: "オンライン {online}人 · 公開ルーム {rooms}件",
      lobbyReadyFmt: "オンライン対戦準備完了 · ゲームから即作成",
      lobbyOnlineOnlyFmt: "オンライン {online}人 · いつでも部屋作成OK",
      lobbyRefresh: "更新",
      lobbyJoinBtn: "入室する →",
      lobbyEmptyFmt: "現在待機中の公開ルームはありません。下のゲームを開き「Online Lobby」から1秒で部屋を作成できます！",
      lobbyHostPrefix: "ホスト: ",
      ftStudio: "公式サイト",
      ftPrivacy: "プライバシー",
      ftTelemetry: "匿名統計案内",
      ftSupport: "サポート",
      ftPress: "プレス"
    },
    ko: {
      brandTitle: "YU MO Playables",
      brandSub: "매일 공개되는 60초 미니게임 · 웹/앱 QR 바로가기",
      studioNavBtn: "공식 스튜디오 사이트 →",
      heroBadge: "매일 신작 공개 · 설치 불필요 · QR로 앱 바로 실행",
      heroHeading: "한 번 시작하면 멈출 수 없는 60초 도전",
      heroDesc: "YU MO AI LAB(모우 AI 스튜디오)가 매일 선보이는 웹 & 멀티플랫폼 미니게임 아케이드. 웹 즉시 플레이와 앱 QR 직통을 지원합니다.",
      spotEyebrow: "OFFICIAL STUDIO HOME · YU MO AI LAB",
      spotTitle: "Steam·iOS 인디 게임과 Apple 네이티브 앱도 만나보세요",
      spotDesc: "공식 스튜디오 사이트에서 Stacking Legends, Pickpocket Papa, Takeout Odyssey, Worthii 등 전체 라인업을 확인하세요.",
      spotCta: "공식 스튜디오 방문 →",
      arcadeKicker: "INSTANT PLAY ARCADE · MULTI-PLATFORM QR",
      arcadeTitle: "카드를 눌러 바로 플레이 · QR로 앱 실행",
      countFmt: "{n}개 미니게임 공개 중",
      playNow: "바로 플레이 →",
      altLangBtn: "中文",
      qrBtn: "QR / 앱 열기",
      filterAll: "전체",
      filterWeb: "웹 즉시 플레이",
      filterBili: "Bilibili",
      filterXhs: "샤오홍슈",
      filterDouyin: "더우인",
      platRowLabel: "플랫폼 바로가기 및 앱 QR",
      platWeb: "웹",
      platBili: "Bilibili",
      platXhs: "샤오홍슈",
      platDouyin: "더우인",
      statusLive: "바로가기",
      statusScan: "QR 실행",
      statusReview: "심사 중",
      statusSoon: "예정",
      modalEyebrow: "MULTI-PLATFORM ACCESS · 플랫폼 직통 링크 & 앱 QR",
      webCardTitle: "모바일 웹 즉시 플레이",
      webCardDesc: "스마트폰 카메라로 QR을 스캔하면 설치 없이 1초 만에 전체화면으로 실행됩니다.",
      biliCardTitle: "Bilibili Toy",
      biliCardDesc: "웹에서 바로 열거나 Bilibili 앱 QR 스캐너로 클라우드 저장과 함께 플레이하세요.",
      xhsCardTitle: "Xiaohongshu Mini-Tool",
      xhsCardDescLive: "샤오홍슈 앱 QR 스캔으로 바로 실행하거나 앱 내에서 이름을 검색하세요.",
      xhsCardDescReview: "현재 심사 중입니다. 웹 또는 Bilibili에서 먼저 즐겨보세요.",
      dyCardTitle: "Douyin Interactive Card",
      dyCardDescLive: "링크를 열거나 더우인 앱으로 QR을 스캔해 인터랙티브 카드를 바로 실행하세요.",
      openDirect: "페이지 열기 ↗",
      openInApp: "앱에서 열기 ↗",
      copyLink: "링크 복사",
      copySearch: "검색어 복사",
      copiedLink: "링크가 복사되었습니다!",
      copiedSearch: "검색어가 복사되었습니다: ",
      searchLabel: "앱 내 검색: ",
      socialsTitle: "모든 채널에서 매일 업데이트",
      lobbyEyebrow: "🌐 실시간 온라인 멀티플레이 로비 · 공개 방 목록",
      lobbySubOk: "{region} 연결됨 ({ms}ms). 아래 공개 방에 바로 참가하거나 게임 상단 Online Lobby에서 방을 만들어 보세요!",
      lobbySubOff: "실시간 멀티플레이 지원. 아무 게임이나 열고 상단 Online Lobby에서 바로 매칭하세요!",
      lobbyStatsFmt: "접속 중 {online}명 · 대기 방 {rooms}개",
      lobbyReadyFmt: "실시간 매칭 준비 완료 · 게임에서 바로 방 생성",
      lobbyOnlineOnlyFmt: "접속 중 {online}명 · 언제든 방 생성 가능",
      lobbyRefresh: "새로고침",
      lobbyJoinBtn: "바로 참가 →",
      lobbyEmptyFmt: "현재 대기 중인 공개 방이 없습니다. 아래 게임을 열어 상단 Online Lobby에서 1초 만에 방을 만들어 보세요!",
      lobbyHostPrefix: "방장: ",
      ftStudio: "공식 사이트",
      ftPrivacy: "개인정보",
      ftTelemetry: "익명 통계 안내",
      ftSupport: "지원",
      ftPress: "프레스킷"
    }
  };

  function detectLang() {
    var q = (window.location.search || "").match(/[?&]lang=([^&]+)/);
    if (q && DICT[decodeURIComponent(q[1])]) return decodeURIComponent(q[1]);
    var nav = (navigator.language || "en").toLowerCase();
    if (nav === "zh-tw" || nav === "zh-hk" || nav === "zh-mo" || nav.indexOf("hant") !== -1) return "zh-Hant";
    if (nav.indexOf("zh") === 0) return "zh-Hans";
    if (nav.indexOf("ja") === 0) return "ja";
    if (nav.indexOf("ko") === 0) return "ko";
    return "en";
  }

  var lang = detectLang();
  var activePlatformFilter = "all";
  var activeModalSlug = null;
  var lastFocusedEl = null;
  var toastTimer = null;

  function getPlatLinks(slug) {
    var map = window.YUMO_PLATFORM_LINKS || {};
    return map[slug] || null;
  }

  function safeHref(url) {
    var s = String(url || "").trim();
    if (/^(https?:\/\/|xhsdiscover:\/\/)/i.test(s)) return s;
    return "";
  }

  function showModalToast(msg) {
    var el = document.getElementById("qrModalToast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.hidden = true;
    }, 2400);
  }

  function copyText(text, okMsg) {
    if (!text) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showModalToast(okMsg);
      }).catch(function () {
        fallbackCopy(text, okMsg);
      });
    } else {
      fallbackCopy(text, okMsg);
    }
  }

  function fallbackCopy(text, okMsg) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
    showModalToast(okMsg);
  }

  function openPlatformModal(slug, focusPlatform) {
    var list = window.YUMO_GAMES || [];
    var g = null;
    for (var i = 0; i < list.length; i++) {
      if (list[i].slug === slug) { g = list[i]; break; }
    }
    if (!g) return;
    if (!activeModalSlug && document.activeElement && document.activeElement !== document.body) {
      lastFocusedEl = document.activeElement;
    }
    activeModalSlug = slug;
    var t = DICT[lang] || DICT.en;
    var isZh = lang === "zh-Hans" || lang === "zh-Hant";
    var pl = getPlatLinks(slug) || {};
    var modal = document.getElementById("platformModal");
    var cover = document.getElementById("qrModalCover");
    var eyebrow = document.getElementById("qrModalEyebrow");
    var titleEl = document.getElementById("qrModalTitle");
    var grid = document.getElementById("qrModalGrid");
    if (!modal || !grid) return;

    if (cover) {
      var modalCoverSrc = (!isZh && g.cover_en) ? g.cover_en : (g.cover || "");
      cover.onerror = (!isZh && g.cover_en && g.cover) ? function () {
        this.onerror = null;
        this.src = g.cover;
      } : null;
      cover.src = modalCoverSrc;
      cover.alt = isZh ? g.title_cn : g.title_en;
    }
    if (eyebrow) eyebrow.textContent = t.modalEyebrow;
    if (titleEl) titleEl.textContent = isZh ? g.title_cn : g.title_en;

    var webInfo = pl.web || {};
    var biliInfo = pl.bilibili || {};
    var xhsInfo = pl.xiaohongshu || {};
    var dyInfo = pl.douyin || {};

    var webUrl = isZh ? (webInfo.url_cn || ("https://moyuziya.github.io/studio-portfolio/play/" + String(g.url_cn || "").replace(/^\.\//, ""))) : (webInfo.url_en || ("https://moyuziya.github.io/studio-portfolio/play/" + String(g.url_en || "").replace(/^\.\//, "")));
    var webQr = isZh ? (webInfo.qr_cn || "") : (webInfo.qr_en || webInfo.qr_cn || "");

    var cards = [
      {
        key: "web",
        badge: t.statusLive,
        badgeTone: "live",
        title: t.webCardTitle,
        desc: t.webCardDesc,
        qr: webQr,
        url: webUrl,
        primaryLabel: t.openDirect,
        copyValue: webUrl,
        copyLabel: t.copyLink,
        copyToast: t.copiedLink,
        searchName: ""
      },
      {
        key: "bilibili",
        badge: biliInfo.status === "live" ? t.statusLive : t.statusReview,
        badgeTone: biliInfo.status === "live" ? "live" : "pending",
        title: t.biliCardTitle,
        desc: t.biliCardDesc,
        qr: biliInfo.qr || "",
        url: biliInfo.url || "",
        primaryLabel: t.openDirect,
        copyValue: biliInfo.url || "",
        copyLabel: t.copyLink,
        copyToast: t.copiedLink,
        searchName: ""
      },
      {
        key: "xiaohongshu",
        badge: xhsInfo.status === "live" ? t.statusScan : t.statusReview,
        badgeTone: xhsInfo.status === "live" ? "live" : "pending",
        title: t.xhsCardTitle,
        desc: xhsInfo.status === "live" ? t.xhsCardDescLive : t.xhsCardDescReview,
        qr: xhsInfo.qr || "",
        url: xhsInfo.deep_link || "",
        primaryLabel: t.openInApp,
        copyValue: xhsInfo.search_name || "",
        copyLabel: t.copySearch,
        copyToast: t.copiedSearch + (xhsInfo.search_name || ""),
        searchName: xhsInfo.search_name || ""
      },
      {
        key: "douyin",
        badge: dyInfo.status === "live" ? t.statusLive : (dyInfo.status === "reviewing" ? t.statusReview : t.statusSoon),
        badgeTone: dyInfo.status === "live" ? "live" : "pending",
        title: (isZh ? (dyInfo.label_cn || t.dyCardTitle) : (dyInfo.label_en || t.dyCardTitle)),
        desc: isZh ? (dyInfo.note_cn || t.dyCardDescLive) : (dyInfo.note_en || t.dyCardDescLive),
        qr: dyInfo.qr || "",
        url: dyInfo.url || "",
        primaryLabel: t.openDirect,
        copyValue: dyInfo.url || dyInfo.search_name || "",
        copyLabel: dyInfo.url ? t.copyLink : t.copySearch,
        copyToast: dyInfo.url ? t.copiedLink : (t.copiedSearch + (dyInfo.search_name || "")),
        searchName: dyInfo.url ? "" : (dyInfo.search_name || "")
      }
    ];

    grid.innerHTML = "";
    for (var c = 0; c < cards.length; c++) {
      var item = cards[c];
      var box = document.createElement("div");
      box.className = "qr-plat-card" + (focusPlatform === item.key ? " is-focused" : "") + (item.badgeTone === "pending" ? " is-pending" : "");

      var head = document.createElement("div");
      head.className = "qr-plat-card__head";
      var h4 = document.createElement("h4");
      h4.textContent = item.title;
      var badge = document.createElement("span");
      badge.className = "qr-plat-badge qr-plat-badge--" + item.badgeTone;
      badge.textContent = item.badge;
      head.appendChild(h4);
      head.appendChild(badge);
      box.appendChild(head);

      var mid = document.createElement("div");
      mid.className = "qr-plat-card__mid";

      var qrWrap = document.createElement("div");
      qrWrap.className = "qr-code-box";
      if (item.qr) {
        var qrImg = document.createElement("img");
        qrImg.src = item.qr;
        qrImg.alt = item.title + " QR";
        qrImg.width = 112;
        qrImg.height = 112;
        qrWrap.appendChild(qrImg);
      } else {
        var ph = document.createElement("div");
        ph.className = "qr-code-placeholder";
        ph.textContent = item.badge;
        qrWrap.appendChild(ph);
      }
      mid.appendChild(qrWrap);

      var infoCol = document.createElement("div");
      infoCol.className = "qr-plat-card__info";
      var descEl = document.createElement("p");
      descEl.textContent = item.desc;
      infoCol.appendChild(descEl);

      if (item.searchName) {
        var srch = document.createElement("div");
        srch.className = "qr-search-hint";
        srch.textContent = t.searchLabel + item.searchName;
        infoCol.appendChild(srch);
      }

      var actRow = document.createElement("div");
      actRow.className = "qr-plat-card__actions";
      var href = safeHref(item.url);
      if (href) {
        var linkBtn = document.createElement("a");
        linkBtn.className = "qr-act-btn qr-act-btn--primary";
        linkBtn.href = href;
        if (href.indexOf("http") === 0) {
          linkBtn.target = "_blank";
          linkBtn.rel = "noopener noreferrer";
        }
        linkBtn.textContent = item.primaryLabel;
        actRow.appendChild(linkBtn);
      }
      if (item.copyValue) {
        (function (val, msg, lbl) {
          var cpBtn = document.createElement("button");
          cpBtn.type = "button";
          cpBtn.className = "qr-act-btn";
          cpBtn.textContent = lbl;
          cpBtn.addEventListener("click", function () {
            copyText(val, msg);
          });
          actRow.appendChild(cpBtn);
        })(item.copyValue, item.copyToast, item.copyLabel);
      }
      infoCol.appendChild(actRow);
      mid.appendChild(infoCol);
      box.appendChild(mid);
      grid.appendChild(box);
    }

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    var closeEl = document.getElementById("qrModalClose");
    if (closeEl && closeEl.focus) {
      try { closeEl.focus({ preventScroll: true }); } catch (e) {}
    }
  }

  function closePlatformModal() {
    var modal = document.getElementById("platformModal");
    if (modal) modal.hidden = true;
    document.body.style.overflow = "";
    activeModalSlug = null;
    if (lastFocusedEl && lastFocusedEl.focus) {
      try { lastFocusedEl.focus({ preventScroll: true }); } catch (e) {}
    }
    lastFocusedEl = null;
  }

  function renderFilterBar(list, t) {
    var bar = document.getElementById("platformFilterBar");
    if (!bar) return;

    var biliCnt = 0, xhsCnt = 0, dyCnt = 0;
    for (var i = 0; i < list.length; i++) {
      var pl = getPlatLinks(list[i].slug) || {};
      if (pl.bilibili && pl.bilibili.status === "live") biliCnt++;
      if (pl.xiaohongshu && pl.xiaohongshu.status === "live") xhsCnt++;
      if (pl.douyin && pl.douyin.status === "live") dyCnt++;
    }

    var opts = [
      { id: "all", label: t.filterAll + " (" + list.length + ")" },
      { id: "web", label: t.filterWeb + " (" + list.length + ")" },
      { id: "bilibili", label: t.filterBili + " (" + biliCnt + ")" },
      { id: "xiaohongshu", label: t.filterXhs + " (" + xhsCnt + ")" },
      { id: "douyin", label: t.filterDouyin + " (" + dyCnt + ")" }
    ];

    bar.innerHTML = "";
    for (var k = 0; k < opts.length; k++) {
      (function (opt) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "plat-filter-btn" + (activePlatformFilter === opt.id ? " active" : "");
        b.setAttribute("role", "tab");
        b.setAttribute("aria-selected", String(activePlatformFilter === opt.id));
        b.textContent = opt.label;
        b.addEventListener("click", function () {
          activePlatformFilter = opt.id;
          render();
        });
        bar.appendChild(b);
      })(opts[k]);
    }
  }

  function makePlatformChip(label, statusText, isLive, href, onClickQr) {
    var el;
    if (isLive && href && href.indexOf("http") === 0) {
      el = document.createElement("a");
      el.href = href;
      el.target = "_blank";
      el.rel = "noopener noreferrer";
    } else {
      el = document.createElement("button");
      el.type = "button";
      el.addEventListener("click", onClickQr);
    }
    el.className = "plat-chip " + (isLive ? "plat-chip--live" : "plat-chip--pending");
    var dot = document.createElement("span");
    dot.className = "plat-chip__dot";
    var nameSpan = document.createElement("span");
    nameSpan.textContent = label;
    var stSpan = document.createElement("span");
    stSpan.className = "plat-chip__st";
    stSpan.textContent = statusText;
    el.appendChild(dot);
    el.appendChild(nameSpan);
    el.appendChild(stSpan);
    return el;
  }

  function render() {
    var t = DICT[lang] || DICT.en;
    document.documentElement.lang = lang;

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var k = nodes[i].getAttribute("data-i18n");
      if (t[k]) nodes[i].textContent = t[k];
    }

    var btns = document.querySelectorAll(".lang-opt");
    for (var b = 0; b < btns.length; b++) {
      var isAct = btns[b].getAttribute("data-lang") === lang;
      btns[b].classList.toggle("active", isAct);
    }

    var allGames = window.YUMO_GAMES || [];
    renderFilterBar(allGames, t);

    var list = [];
    for (var f = 0; f < allGames.length; f++) {
      var g0 = allGames[f];
      var pl0 = getPlatLinks(g0.slug) || {};
      if (activePlatformFilter === "all" || activePlatformFilter === "web") {
        list.push(g0);
      } else if (activePlatformFilter === "bilibili" && pl0.bilibili && pl0.bilibili.status === "live") {
        list.push(g0);
      } else if (activePlatformFilter === "xiaohongshu" && pl0.xiaohongshu && pl0.xiaohongshu.status === "live") {
        list.push(g0);
      } else if (activePlatformFilter === "douyin" && pl0.douyin && pl0.douyin.status === "live") {
        list.push(g0);
      }
    }

    var pill = document.getElementById("gameCountPill");
    if (pill) pill.textContent = t.countFmt.replace("{n}", String(list.length));

    var grid = document.getElementById("gamesGrid");
    if (!grid) return;
    grid.innerHTML = "";
    var isZh = lang === "zh-Hans" || lang === "zh-Hant";

    for (var j = 0; j < list.length; j++) {
      (function (g) {
        var pl = getPlatLinks(g.slug) || {};
        var bili = pl.bilibili || {};
        var xhs = pl.xiaohongshu || {};
        var dy = pl.douyin || {};

        var card = document.createElement("article");
        card.className = "game-card";

        var title = isZh ? g.title_cn : g.title_en;
        var hook = isZh ? g.hook_cn : g.hook_en;
        var tag = isZh ? g.tag_cn : g.tag_en;
        var primaryHref = isZh ? g.url_cn : g.url_en;
        var altHref = isZh ? g.url_en : g.url_cn;

        var cover = document.createElement("a");
        cover.className = "card-cover";
        cover.href = primaryHref;
        cover.setAttribute("aria-label", title);
        cover.style.textDecoration = "none";
        cover.style.color = "inherit";
        if (g.gradient) cover.style.background = g.gradient;
        var cardCoverSrc = (!isZh && g.cover_en) ? g.cover_en : g.cover;
        if (cardCoverSrc) {
          var img = document.createElement("img");
          img.src = cardCoverSrc;
          if (!isZh && g.cover_en && g.cover) {
            img.onerror = function () {
              this.onerror = null;
              this.src = g.cover;
            };
          }
          img.alt = title;
          img.loading = "lazy";
          cover.appendChild(img);
        } else {
          var fb = document.createElement("div");
          fb.className = "card-cover-fallback";
          fb.textContent = title;
          cover.appendChild(fb);
        }
        var tagEl = document.createElement("span");
        tagEl.className = "card-tag";
        if (g.tag_pos === "bottom-right") {
          tagEl.style.top = "auto";
          tagEl.style.left = "auto";
          tagEl.style.bottom = "10px";
          tagEl.style.right = "10px";
        }
        tagEl.textContent = tag;
        cover.appendChild(tagEl);

        if (g.date) {
          var dtEl = document.createElement("span");
          dtEl.className = "card-date";
          dtEl.textContent = g.date;
          cover.appendChild(dtEl);
        }

        var body = document.createElement("div");
        body.className = "card-body";
        var titleEl = document.createElement("a");
        titleEl.className = "card-title";
        titleEl.href = primaryHref;
        titleEl.style.textDecoration = "none";
        titleEl.style.color = "inherit";
        titleEl.style.display = "block";
        titleEl.textContent = title;
        var hookEl = document.createElement("div");
        hookEl.className = "card-hook";
        hookEl.textContent = hook;

        // Multi-Platform Arrival & App QR Quick-Access Strip
        var platBox = document.createElement("div");
        platBox.className = "card-platforms";
        var platLbl = document.createElement("div");
        platLbl.className = "card-platforms__label";
        platLbl.textContent = t.platRowLabel;
        var platRow = document.createElement("div");
        platRow.className = "card-platforms__row";

        platRow.appendChild(
          makePlatformChip(
            t.platBili,
            bili.status === "live" ? t.statusLive + " ↗" : t.statusReview,
            bili.status === "live",
            safeHref(bili.url),
            function () { openPlatformModal(g.slug, "bilibili"); }
          )
        );
        platRow.appendChild(
          makePlatformChip(
            t.platXhs,
            xhs.status === "live" ? t.statusScan : t.statusReview,
            xhs.status === "live",
            "",
            function () { openPlatformModal(g.slug, "xiaohongshu"); }
          )
        );
        platRow.appendChild(
          makePlatformChip(
            isZh ? (dy.label_cn || t.platDouyin) : (dy.label_en || t.platDouyin),
            dy.status === "live" ? t.statusLive + " ↗" : (dy.status === "reviewing" ? t.statusReview : t.statusSoon),
            dy.status === "live",
            safeHref(dy.url),
            function () { openPlatformModal(g.slug, "douyin"); }
          )
        );

        platBox.appendChild(platLbl);
        platBox.appendChild(platRow);

        var ctaRow = document.createElement("div");
        ctaRow.className = "card-cta-row";
        var playBtn = document.createElement("a");
        playBtn.className = "play-btn";
        playBtn.href = primaryHref;
        playBtn.target = "_blank";
        playBtn.rel = "noopener noreferrer";
        playBtn.textContent = t.playNow;

        var qrBtn = document.createElement("button");
        qrBtn.type = "button";
        qrBtn.className = "play-qr-btn";
        qrBtn.textContent = t.qrBtn;
        qrBtn.addEventListener("click", function () {
          openPlatformModal(g.slug, "web");
        });

        var altBtn = document.createElement("a");
        altBtn.className = "play-alt-btn";
        altBtn.href = altHref;
        altBtn.target = "_blank";
        altBtn.rel = "noopener noreferrer";
        altBtn.textContent = t.altLangBtn;

        ctaRow.appendChild(playBtn);
        ctaRow.appendChild(qrBtn);
        ctaRow.appendChild(altBtn);

        body.appendChild(titleEl);
        body.appendChild(hookEl);
        body.appendChild(platBox);
        body.appendChild(ctaRow);

        card.appendChild(cover);
        card.appendChild(body);
        grid.appendChild(card);
      })(list[j]);
    }

    // Re-render modal if currently open and language switched
    if (activeModalSlug) {
      openPlatformModal(activeModalSlug, null);
    }

    // Re-render live lobby strip in current language
    renderLiveLobbyStrip();

    // Notify studio-portfolio widget.js to sync its dual-row marquee language immediately!
    try {
      window.dispatchEvent(new CustomEvent("studio-portfolio:lang", { detail: { lang: lang } }));
    } catch (e) {}
  }

  /* ==================== LIVE ONLINE MULTIPLAYER LOBBY STRIP ==================== */
  var ARENA_CN_HTTP = "https://takeout.nextrat.cn/arena";
  var ARENA_GLOBAL_HTTP = "https://yumo-online-arena.yumo-site-telemetry.workers.dev";
  var GAME_ID_TO_SLUG = {
    "20270102-midnight-hotpot": "20270102-midnight-hotpot",
    "arcane-gomoku": "20261225-l4-arcane-gomoku",
    "bladefall-xianxia": "20261225-l3-bladefall-xianxia",
    "life-simulator": "20261226-life-simulator",
    "viral-piano": "20261225-viral-piano",
    "blind-typing": "20261226-blind-typing",
    "split-5050": "20261225-split-5050",
    "aqua-rings": "20261225-aqua-rings",
    "20261227-demon-fish-cleaver": "20261227-demon-fish-cleaver",
    "20261227-zero-gap-sausage": "20261227-zero-gap-sausage"
  };
  var lastHubLobbyData = null;

  function findGameById(gid) {
    var slug = GAME_ID_TO_SLUG[gid] || gid;
    var list = window.YUMO_GAMES || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].slug === slug) return list[i];
    }
    return null;
  }

  function renderLiveLobbyStrip() {
    var t = DICT[lang] || DICT.en;
    var isZh = lang === "zh-Hans" || lang === "zh-Hant";
    var eye = document.getElementById("liveLobbyEyebrow");
    var sub = document.getElementById("liveLobbySub");
    var stats = document.getElementById("liveLobbyStats");
    var refBtn = document.getElementById("liveLobbyRefresh");
    var roomsEl = document.getElementById("liveLobbyRooms");
    if (!roomsEl) return;

    if (eye) eye.textContent = t.lobbyEyebrow;
    if (refBtn) refBtn.textContent = t.lobbyRefresh;

    var d = lastHubLobbyData;
    var waiting = (d && d.waitingRooms) ? d.waitingRooms : [];
    var onlineCnt = (d && typeof d.totalSiteOnline === "number") ? d.totalSiteOnline : 0;

    if (d && d.ok) {
      var regionName = (d.region === "cn-aliyun" || isZh)
        ? (isZh ? "阿里云国内直连" : "Aliyun CN")
        : "Cloudflare Global";
      if (sub) sub.textContent = t.lobbySubOk.replace("{region}", regionName).replace("{ms}", String(d.rttMs || 50));
      if (stats) {
        if (waiting.length > 0) {
          stats.hidden = false;
          stats.textContent = t.lobbyStatsFmt.replace("{online}", String(onlineCnt)).replace("{rooms}", String(waiting.length));
        } else if (onlineCnt > 0) {
          stats.hidden = false;
          stats.textContent = t.lobbyOnlineOnlyFmt.replace("{online}", String(onlineCnt));
        } else {
          stats.hidden = false;
          stats.textContent = t.lobbyReadyFmt;
        }
      }
    } else {
      if (sub) sub.textContent = t.lobbySubOff;
      if (stats) {
        stats.hidden = false;
        stats.textContent = t.lobbyReadyFmt;
      }
    }

    roomsEl.innerHTML = "";
    if (waiting.length > 0) {
      for (var i = 0; i < waiting.length; i++) {
        var rm = waiting[i];
        var g = findGameById(rm.gameId);
        var slug = GAME_ID_TO_SLUG[rm.gameId] || (g ? g.slug : "");
        if (!slug) continue;
        var gTitle = g ? (isZh ? g.title_cn : g.title_en) : rm.gameId;
        var href = "./play/" + slug + (isZh ? "-cn" : "-en") + "/index.html?room=" + encodeURIComponent(rm.roomCode);

        var card = document.createElement("a");
        card.className = "live-room-pill-card";
        card.href = href;

        var info = document.createElement("div");
        info.className = "live-room-pill-info";
        var top = document.createElement("div");
        top.className = "live-room-pill-top";
        var codeB = document.createElement("span");
        codeB.className = "live-room-code";
        codeB.textContent = "#" + rm.roomCode;
        var nameS = document.createElement("span");
        nameS.className = "live-room-game";
        nameS.textContent = gTitle;
        top.appendChild(codeB);
        top.appendChild(nameS);

        var meta = document.createElement("div");
        meta.className = "live-room-meta";
        meta.textContent = t.lobbyHostPrefix + (rm.hostNick || "Host") + " · " + (rm.playersCount || 1) + "/" + (rm.maxPlayers || 2);
        info.appendChild(top);
        info.appendChild(meta);

        var cta = document.createElement("span");
        cta.className = "live-room-cta";
        cta.textContent = t.lobbyJoinBtn;

        card.appendChild(info);
        card.appendChild(cta);
        roomsEl.appendChild(card);
      }
    } else {
      var emptyRow = document.createElement("div");
      emptyRow.className = "live-lobby-empty-row";
      var msg = document.createElement("span");
      msg.className = "live-lobby-empty-txt";
      msg.textContent = t.lobbyEmptyFmt;
      emptyRow.appendChild(msg);

      var featured = ["20270102-midnight-hotpot", "20261225-aqua-rings", "20261226-blind-typing", "20261225-l4-arcane-gomoku", "20261225-l3-bladefall-xianxia", "20261226-life-simulator", "20261225-viral-piano"];
      var pillsWrap = document.createElement("div");
      pillsWrap.className = "live-lobby-quick-links";
      var allG = window.YUMO_GAMES || [];
      for (var k = 0; k < featured.length; k++) {
        for (var m = 0; m < allG.length; m++) {
          if (allG[m].slug === featured[k]) {
            var qA = document.createElement("a");
            qA.className = "live-lobby-qlink";
            qA.href = isZh ? allG[m].url_cn : allG[m].url_en;
            qA.textContent = (isZh ? allG[m].title_cn.split("：")[0].split(" · ")[0] : allG[m].title_en.split(":")[0]) + " ⚔️";
            pillsWrap.appendChild(qA);
            break;
          }
        }
      }
      emptyRow.appendChild(pillsWrap);
      roomsEl.appendChild(emptyRow);
    }
  }

  function fetchHubLobbies() {
    if (typeof window.fetch !== "function") return;
    var isZh = lang === "zh-Hans" || lang === "zh-Hant";
    var base = isZh ? ARENA_CN_HTTP : ARENA_GLOBAL_HTTP;
    var t0 = Date.now();
    window.fetch(base + "/api/lobbies", { cache: "no-store" })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (d && d.ok) {
          d.rttMs = Math.max(1, Date.now() - t0);
          lastHubLobbyData = d;
          renderLiveLobbyStrip();
        }
      })
      .catch(function () {});
  }

  document.addEventListener("DOMContentLoaded", function () {
    var btns = document.querySelectorAll(".lang-opt");
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function () {
        lang = this.getAttribute("data-lang") || "en";
        render();
        fetchHubLobbies();
      });
    }

    var closeBtn = document.getElementById("qrModalClose");
    if (closeBtn) closeBtn.addEventListener("click", closePlatformModal);

    var modal = document.getElementById("platformModal");
    if (modal) {
      modal.addEventListener("click", function (ev) {
        if (ev.target && ev.target.getAttribute("data-close-modal") === "true") {
          closePlatformModal();
        }
      });
    }

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && activeModalSlug) closePlatformModal();
    });

    render();
    fetchHubLobbies();
    var refLobbyBtn = document.getElementById("liveLobbyRefresh");
    if (refLobbyBtn) {
      refLobbyBtn.addEventListener("click", function () { fetchHubLobbies(); });
    }
    setInterval(function () {
      if (!document.hidden) fetchHubLobbies();
    }, 10000);

    // Support direct ?qr=<slug> deep-link (great for sharing & visual QA!)
    var qrMatch = (window.location.search || "").match(/[?&]qr=([^&]+)/);
    if (qrMatch) {
      openPlatformModal(decodeURIComponent(qrMatch[1]), "xiaohongshu");
    }
  });
})();
