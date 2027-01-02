/* YU MO Playables Hub Cross-Game Navigation Bar (Web Hub ONLY - never packaged into XHS/Bilibili/Douyin builds!) */
(function () {
  var isEn = (document.documentElement.lang || "").toLowerCase().indexOf("en") === 0 ||
    window.location.pathname.indexOf("-en/") !== -1;

  var GAMES = [
    { slug: "20270102-midnight-hotpot", cn: "抢毛肚！深夜九宫格", en: "Midnight Hotpot" },
    { slug: "20261227-demon-fish-cleaver", cn: "这鱼成精了", en: "Demon Fish Cleaver" },
    { slug: "20261227-zero-gap-sausage", cn: "这根肠不对劲", en: "Sausage Zero Tolerance" },
    { slug: "20261226-life-simulator", cn: "逆天改命", en: "Defy Fate" },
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

  var isWarmStall = path.indexOf("20261227-demon-fish-cleaver") !== -1 ||
    !!(document.body && ((document.body.classList && document.body.classList.contains("dfc-body")) || document.body.getAttribute("data-yumo-theme") === "warm-stall"));

  if (isWarmStall && document.body && document.body.setAttribute) {
    document.body.setAttribute("data-yumo-theme", "warm-stall");
  }

  var style = document.createElement("style");
  style.textContent =
    ":root{--yumo-hub-bg:rgba(10,12,22,0.92);--yumo-hub-line:rgba(255,255,255,0.14);--yumo-hub-ink:#f3f6ff;--yumo-hub-btn-bg:rgba(255,255,255,0.10);--yumo-hub-btn-line:rgba(255,255,255,0.20);--yumo-hub-next-bg:linear-gradient(135deg,#ffb347,#ffd66b);--yumo-hub-next-ink:#1d140c;}" +
    "body.dfc-body,.yumo-hub-bar[data-yumo-theme=\"warm-stall\"],[data-yumo-theme=\"warm-stall\"]{--yumo-hub-bg:rgba(28,15,9,0.94);--yumo-hub-line:rgba(242,188,82,0.34);--yumo-hub-ink:#fff4de;--yumo-hub-btn-bg:rgba(242,188,82,0.12);--yumo-hub-btn-line:rgba(242,188,82,0.40);--yumo-hub-next-bg:linear-gradient(135deg,#f2bc52,#c48422);--yumo-hub-next-ink:#1e1008;}" +
    "body{padding-top:calc(44px + var(--sat, env(safe-area-inset-top, 0px)))!important;padding-top:calc(44px + max(0px, env(safe-area-inset-top, 0px), var(--sat, 0px)))!important;}" +
    ".yumo-hub-bar{position:fixed;top:0;left:0;right:0;height:auto;min-height:44px;box-sizing:border-box;z-index:45;display:flex;align-items:center;justify-content:space-between;padding:4px 8px;padding-top:calc(4px + max(0px, env(safe-area-inset-top, 0px), var(--sat, 0px)));padding-left:calc(8px + max(0px, env(safe-area-inset-left, 0px), var(--sal, 0px)));padding-right:calc(8px + max(0px, env(safe-area-inset-right, 0px), var(--sar, 0px)));padding-bottom:4px;background:var(--yumo-hub-bg);border-bottom:1px solid var(--yumo-hub-line);font-family:-apple-system,BlinkMacSystemFont,'PingFang SC',sans-serif;}" +
    ".yumo-hub-bar > * + *{margin-left:6px;}" +
    ".yumo-hub-link{height:36px;min-height:36px;margin:0;padding:0 11px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;flex:0 1 auto;min-width:0;max-width:48%;overflow:hidden;box-sizing:border-box;text-decoration:none;font-size:12px;font-weight:800;white-space:nowrap;}" +
    ".yumo-hub-lbl{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0;display:block;}" +
    ".yumo-hub-lbl-compact{display:none;}" +
    ".yumo-hub-back{background:var(--yumo-hub-btn-bg);color:var(--yumo-hub-ink);border:1px solid var(--yumo-hub-btn-line);}" +
    ".yumo-hub-next{background:var(--yumo-hub-next-bg);color:var(--yumo-hub-next-ink);border:none;}" +
    "@media (max-width:540px){.yumo-hub-lbl-full{display:none;}.yumo-hub-lbl-compact{display:block;}.yumo-hub-link{padding:0 10px;max-width:46%;flex-shrink:0;}}" +
    "@media (max-width:400px){.yumo-hub-bar{padding-left:6px;padding-right:6px;}.yumo-hub-bar > * + *{margin-left:4px;}.yumo-hub-link{padding:0 9px;font-size:11.5px;max-width:36%;}}";
  document.head.appendChild(style);

  function setResponsiveLabels(el, fullText, compactText) {
    var fullSpan = document.createElement("span");
    fullSpan.className = "yumo-hub-lbl yumo-hub-lbl-full";
    fullSpan.textContent = fullText;
    var compactSpan = document.createElement("span");
    compactSpan.className = "yumo-hub-lbl yumo-hub-lbl-compact";
    compactSpan.textContent = compactText;
    el.appendChild(fullSpan);
    el.appendChild(compactSpan);
  }

  var bar = document.createElement("nav");
  bar.className = "yumo-hub-bar";
  if (isWarmStall) bar.setAttribute("data-yumo-theme", "warm-stall");
  bar.setAttribute("aria-label", isEn ? "Arcade Navigation" : "游乐场导航");

  var backA = document.createElement("a");
  backA.className = "yumo-hub-link yumo-hub-back";
  backA.href = hubHref;
  setResponsiveLabels(
    backA,
    isEn ? "← Arcade (" + GAMES.length + ")" : "← 游乐场大厅 (" + GAMES.length + "款)",
    isEn ? "← Arcade" : "← 大厅"
  );

  var nextA = document.createElement("a");
  nextA.className = "yumo-hub-link yumo-hub-next";
  nextA.href = nextHref;
  setResponsiveLabels(
    nextA,
    isEn ? ("Next: " + nextGame.en + " ▶") : ("下一款：" + nextGame.cn + " ▶"),
    isEn ? "Next ▶" : "下一款 ▶"
  );

  bar.appendChild(backA);
  bar.appendChild(nextA);
  document.body.classList.add("has-yumo-hub-bar");
  document.body.insertBefore(bar, document.body.firstChild);
})();
