/* YU MO Playables Hub Cross-Game Navigation Bar (Web Hub ONLY — never packaged into XHS/Bilibili/Douyin builds!) */
(function () {
  var isEn = (document.documentElement.lang || "").toLowerCase().indexOf("en") === 0 ||
    window.location.pathname.indexOf("-en/") !== -1;

  var GAMES = [
    { slug: "20261226-life-simulator", cn: "百味人生", en: "Life Unfolded" },
    { slug: "20261225-l4-arcane-gomoku", cn: "技能五子棋", en: "Arcane Gomoku" },
    { slug: "20261225-l3-bladefall-xianxia", cn: "剑匣渡劫", en: "Bladefall" },
    { slug: "20261225-viral-piano", cn: "热歌秒弹琴", en: "Viral Piano" },
    { slug: "20261226-blind-typing", cn: "无字母盲打", en: "Blind Keycaps" },
    { slug: "20261225-split-5050", cn: "一刀分一半", en: "50/50 Cut" },
    { slug: "20261225-aqua-rings", cn: "童年水机套圈", en: "Aqua Rings" }
  ];

  var path = window.location.pathname || "";
  var curIdx = 0;
  for (var i = 0; i < GAMES.length; i++) {
    if (path.indexOf(GAMES[i].slug) !== -1) {
      curIdx = i;
      break;
    }
  }
  var nextGame = GAMES[(curIdx + 1) % GAMES.length];
  var suffix = isEn ? "-en" : "-cn";
  var nextHref = "../" + nextGame.slug + suffix + "/index.html";
  var hubHref = "../../index.html" + (isEn ? "?lang=en" : "?lang=zh-Hans");

  var style = document.createElement("style");
  style.textContent =
    "body{padding-top:46px!important;}" +
    ".yumo-hub-bar{position:fixed;top:0;left:0;right:0;height:46px;z-index:90;display:flex;align-items:center;justify-content:space-between;padding:0 10px;background:rgba(10,12,22,0.92);border-bottom:1px solid rgba(255,255,255,0.14);font-family:-apple-system,BlinkMacSystemFont,'PingFang SC',sans-serif;}" +
    ".yumo-hub-link{height:38px;padding:0 12px;border-radius:999px;display:inline-flex;align-items:center;text-decoration:none;font-size:12px;font-weight:800;white-space:nowrap;}" +
    ".yumo-hub-back{background:rgba(255,255,255,0.1);color:#f3f6ff;border:1px solid rgba(255,255,255,0.2);}" +
    ".yumo-hub-next{background:linear-gradient(135deg,#ffb347,#ffd66b);color:#1d140c;border:none;}";
  document.head.appendChild(style);

  var bar = document.createElement("nav");
  bar.className = "yumo-hub-bar";
  bar.setAttribute("aria-label", isEn ? "Arcade Navigation" : "游乐场导航");

  var backA = document.createElement("a");
  backA.className = "yumo-hub-link yumo-hub-back";
  backA.href = hubHref;
  backA.textContent = isEn ? "← Arcade (" + GAMES.length + ")" : "← 游乐场大厅 (" + GAMES.length + "款)";

  var nextA = document.createElement("a");
  nextA.className = "yumo-hub-link yumo-hub-next";
  nextA.href = nextHref;
  nextA.textContent = isEn ? ("Next: " + nextGame.en + " ▶") : ("下一款：" + nextGame.cn + " ▶");

  bar.appendChild(backA);
  bar.appendChild(nextA);
  document.body.insertBefore(bar, document.body.firstChild);
})();
