/* GOLD AI LAB app shell (injected by the Android app only):
   top bar + hamburger drawer, home tiles, chart-only screens (Gold / BTC / Binary) with a P/L pill. */
(function () {
  if (window.__giShell) return; window.__giShell = 1;
  try {
    var MENU = [
      { t: "চার্ট", items: [
        { i: "◈", n: "Gold · XAU/USD", h: "/#market" },
        { i: "₿", n: "BTC চার্ট", h: "/btc" },
        { i: "⏱", n: "Binary চার্ট", h: "/binary" }] },
      { t: "অ্যাডমিন", items: [
        { i: "⚙", n: "অ্যাডমিন প্যানেল", h: "/admin" }] }
    ];
    var SUB = { home: "MARKET INTELLIGENCE", gold: "GOLD · XAU/USD", btc: "BITCOIN · BTC/USD", bin: "BINARY · CALL/PUT" };

    var TOP = "calc(58px + env(safe-area-inset-top,0px))";
    var css = [
      "html{-webkit-text-size-adjust:100%}",
      "body{padding-top:" + TOP + "!important}",
      ".sidebar{display:none!important}",
      ".app-container{display:block!important}",
      ".main-content{margin-left:0!important;width:100%!important;padding:14px 12px 28px!important}",
      "#gi-bar{display:flex;position:fixed;top:0;left:0;right:0;z-index:9990;align-items:center;gap:12px;height:" + TOP + ";padding:env(safe-area-inset-top,0px) 12px 0;background:rgba(11,17,28,.96);backdrop-filter:blur(8px);border-bottom:1px solid #223047}",
      "#gi-burger{width:44px;height:44px;border:0;border-radius:12px;background:#111b2b;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;cursor:pointer;padding:0;flex:none}",
      "#gi-burger i{display:block;width:20px;height:2px;border-radius:2px;background:#e6b95f}",
      "#gi-bar img{width:34px;height:34px;border-radius:8px;flex:none}",
      "#gi-title{display:flex;flex-direction:column;line-height:1.15;min-width:0}",
      "#gi-title b{color:#e8eef8;font-size:15px;letter-spacing:.04em;white-space:nowrap}",
      "#gi-title small{color:#8795aa;font-size:10px;letter-spacing:.14em;white-space:nowrap}",
      "#gi-live{margin-left:auto;width:9px;height:9px;border-radius:50%;background:#35d69a;box-shadow:0 0 8px #35d69a;flex:none}",
      "#gi-ov{display:block;position:fixed;inset:0;z-index:9991;background:rgba(0,0,0,.55);opacity:0;pointer-events:none;transition:opacity .25s}",
      "#gi-drawer{display:flex;flex-direction:column;position:fixed;top:0;bottom:0;left:0;z-index:9992;width:min(82vw,320px);background:#0c1421;border-right:1px solid #223047;transform:translateX(-102%);transition:transform .25s ease;padding:calc(16px + env(safe-area-inset-top,0px)) 14px calc(16px + env(safe-area-inset-bottom,0px));overflow-y:auto;-webkit-overflow-scrolling:touch}",
      "body.gi-open #gi-drawer{transform:none}",
      "body.gi-open #gi-ov{opacity:1;pointer-events:auto}",
      "body.gi-open{overflow:hidden}",
      "#gi-head{display:flex;align-items:center;gap:12px;margin-bottom:18px}",
      "#gi-head img{width:46px;height:46px;border-radius:10px}",
      "#gi-head b{display:block;color:#e8eef8;font-size:16px;letter-spacing:.04em}",
      "#gi-head small{color:#8795aa;font-size:10px;letter-spacing:.14em}",
      "#gi-close{margin-left:auto;width:38px;height:38px;border:0;border-radius:10px;background:#111b2b;color:#e8eef8;font-size:20px;cursor:pointer}",
      ".gi-sec{color:#8795aa;font-size:11px;letter-spacing:.14em;margin:16px 6px 6px}",
      "#gi-drawer a.gi-it{display:flex;align-items:center;gap:12px;padding:13px 12px;margin-bottom:4px;border-radius:12px;color:#e8eef8;text-decoration:none;font-size:15px;font-family:system-ui,-apple-system,'Noto Sans Bengali',sans-serif}",
      "#gi-drawer a.gi-it span{width:24px;text-align:center;color:#e6b95f;font-size:18px}",
      "#gi-drawer a.gi-it.on{background:rgba(230,185,95,.14);color:#e6b95f;font-weight:700}",
      "#gi-drawer a.gi-it:active{background:#111b2b}",

      /* HOME tiles */
      "#gi-home{padding:6px 2px}",
      "#gi-home a.t{display:flex;align-items:center;gap:16px;padding:20px 18px;margin-bottom:12px;border-radius:18px;border:1px solid #e6b95f;background:linear-gradient(135deg,rgba(230,185,95,.18),rgba(230,185,95,.05));color:#e8eef8;text-decoration:none;font-family:system-ui,-apple-system,'Noto Sans Bengali',sans-serif}",
      "#gi-home a.t:active{background:rgba(230,185,95,.28)}",
      "#gi-home a.t>span{font-size:34px;line-height:1;color:#e6b95f;width:40px;text-align:center}",
      "#gi-home a.t b{display:block;font-size:19px}",
      "#gi-home a.t small{color:#8795aa;font-size:12px}",
      "#gi-home .s{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:6px}",
      "#gi-home .s a{display:block;text-align:center;padding:11px 4px;border-radius:12px;border:1px solid #223047;background:#111b2b;color:#e8eef8;font-size:12px;text-decoration:none;font-family:system-ui,-apple-system,'Noto Sans Bengali',sans-serif}",

      /* CHART-ONLY screens */
      "body.gi-chart{overflow:hidden!important;padding-left:0!important;padding-right:0!important;padding-bottom:0!important;margin:0!important;max-width:none!important}",
      "body.gi-chart .main-content{padding:0!important}",
      "body.gi-chart #market-chart,body.gi-chart #chart{position:relative}",

      /* Gold */
      "body.gi-gold #market{margin:0!important;padding:0!important}",
      "body.gi-gold #market>:not(.market-panel){display:none!important}",
      "body.gi-gold .market-panel{display:flex!important;flex-direction:column;height:calc(100vh - " + TOP + ");height:calc(100dvh - " + TOP + ");margin:0!important;padding:6px 8px!important;border-radius:0!important;border:0!important;box-sizing:border-box}",
      "body.gi-gold .market-panel>*{display:none!important}",
      "body.gi-gold .market-panel>.market-toolbar{display:flex!important;align-items:center;gap:8px;padding:0!important;margin:0 0 6px!important}",
      "body.gi-gold .market-panel>.timeframe-toolbar{display:block!important;margin:0 0 6px!important;padding:0!important}",
      "body.gi-gold .market-panel>#chart-layer-bar{display:flex!important;flex-wrap:nowrap;overflow-x:auto;gap:6px;margin:0 0 6px!important;padding:0!important}",
      "body.gi-gold .market-panel>#chart-layer-bar>*{flex:none;font-size:12px!important;padding:5px 10px!important}",
      "body.gi-gold .market-panel>#market-chart{display:block!important;flex:1 1 auto;min-height:0;height:auto!important}",
      "body.gi-gold .market-toolbar .instrument-label,body.gi-gold .market-toolbar .market-status,body.gi-gold .timeframe-toolbar>span{display:none!important}",
      "body.gi-gold .market-toolbar select{max-width:58%;font-size:13px!important;padding:6px 8px!important}",
      "body.gi-gold .market-price-block{margin-left:auto}",
      "body.gi-gold #market-price{font-size:17px!important}",

      /* BTC + Binary: keep only the chart card */
      "body.gi-btc>*:not(.gi-keep):not(#gi-bar):not(#gi-drawer):not(#gi-ov),body.gi-bin>*:not(.gi-keep):not(#gi-bar):not(#gi-drawer):not(#gi-ov){display:none!important}",
      "body.gi-btc>.gi-keep,body.gi-bin>.gi-keep{display:flex!important;flex-direction:column;height:calc(100vh - " + TOP + ");height:calc(100dvh - " + TOP + ");margin:0!important;padding:6px 8px!important;border-radius:0!important;border:0!important;box-sizing:border-box}",
      "body.gi-btc .gi-keep .legend,body.gi-bin .gi-keep .legend,body.gi-bin #chartMsg,body.gi-btc .gi-keep .muted:not(#chartInfo){display:none!important}",
      "body.gi-btc .gi-keep .instrument-label,body.gi-btc .gi-keep .market-status{display:none!important}",
      "body.gi-btc .gi-keep .market-toolbar{display:flex!important;align-items:center;gap:10px;padding:0!important;margin:0 0 6px!important}",
      "body.gi-btc .gi-keep>.row{margin-bottom:6px!important}",
      "body.gi-btc #layerBar{flex-wrap:nowrap!important;overflow-x:auto;margin:0 0 6px!important}",
      "body.gi-btc #layerBar>*{flex:none}",
      "body.gi-btc #market-chart,body.gi-bin #chart{flex:1 1 auto;min-height:0;height:auto!important}",
      "body.gi-bin #chartSel,body.gi-bin #tfSel{font-size:13px;padding:5px 6px}",

      /* P/L pill on the chart corner */
      "#gi-pill{position:absolute;top:6px;left:8px;z-index:6;pointer-events:none;max-width:calc(100% - 70px);padding:4px 9px;border-radius:10px;background:rgba(8,13,24,.80);border:1px solid #223047;color:#e8eef8;font-size:11px;line-height:1.35;font-family:system-ui,-apple-system,'Noto Sans Bengali',sans-serif}",
      "#gi-pill .u{color:#35d69a;font-weight:700}#gi-pill .d{color:#ff6b75;font-weight:700}#gi-pill .m{color:#8795aa}"
    ].join("");
    var st = document.createElement("style"); st.id = "gi-shell-css"; st.textContent = css; document.head.appendChild(st);

    function $(id) { return document.getElementById(id); }
    function pathOf() { return location.pathname.replace(/\/+$/, "") || "/"; }

    /* ---------- bar + drawer ---------- */
    function build() {
      var bar = document.createElement("div"); bar.id = "gi-bar";
      bar.innerHTML = '<button id="gi-burger" aria-label="মেনু খুলুন"><i></i><i></i><i></i></button>'
        + '<img src="/static/logo.svg" alt="GOLD AI LAB">'
        + '<div id="gi-title"><b>GOLD AI LAB</b><small>MARKET INTELLIGENCE</small></div><span id="gi-live"></span>';
      var ov = document.createElement("div"); ov.id = "gi-ov";
      var dr = document.createElement("nav"); dr.id = "gi-drawer";
      var h = '<div id="gi-head"><img src="/static/logo.svg" alt=""><div><b>GOLD AI LAB</b><small>MARKET INTELLIGENCE</small></div>'
            + '<button id="gi-close" aria-label="বন্ধ করুন">✕</button></div>';
      MENU.forEach(function (g) {
        h += '<div class="gi-sec">' + g.t + '</div>';
        g.items.forEach(function (x) { h += '<a class="gi-it" href="' + x.h + '" data-h="' + x.h + '"><span>' + x.i + '</span>' + x.n + '</a>'; });
      });
      dr.innerHTML = h;
      document.body.appendChild(bar); document.body.appendChild(ov); document.body.appendChild(dr);

      function open() { document.body.classList.add("gi-open"); }
      function close() { document.body.classList.remove("gi-open"); }
      $("gi-burger").onclick = open; $("gi-close").onclick = close; ov.onclick = close;
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
      dr.addEventListener("click", function (e) { if (e.target.closest && e.target.closest("a.gi-it")) setTimeout(close, 60); });

      function goHome() {
        close();
        if (pathOf() === "/") { if (location.hash) history.pushState(null, "", "/"); apply(); }
        else location.href = "/";
      }
      [bar.querySelector("img"), $("gi-title"), dr.querySelector("#gi-head img"), dr.querySelector("#gi-head > div")].forEach(function (el) {
        if (el) { el.style.cursor = "pointer"; el.addEventListener("click", goHome); }
      });

      window.__giGoHome = goHome; window.__giClose = close;
      window.__giMark = function () {
        var p = pathOf(), hs = location.hash || "";
        [].forEach.call(dr.querySelectorAll("a.gi-it"), function (a) {
          var parts = a.getAttribute("data-h").split("#"), ap = parts[0] || "/", ah = parts[1] ? "#" + parts[1] : "";
          a.classList.toggle("on", ap === p && (ah ? hs === ah : (p !== "/" || hs === "")));
        });
      };
    }

    /* ---------- home tiles ---------- */
    function ensureHome(main) {
      if ($("gi-home")) return;
      var d = document.createElement("div"); d.id = "gi-home";
      d.innerHTML = '<a class="t" href="/#market"><span>◈</span><div><b>Gold চার্ট</b><small>XAU/USD · লাইভ সিগন্যাল</small></div></a>'
        + '<a class="t" href="/btc"><span>₿</span><div><b>BTC চার্ট</b><small>BTC/USD · লাইভ সিগন্যাল</small></div></a>'
        + '<a class="t" href="/binary"><span>⏱</span><div><b>Binary চার্ট</b><small>CALL / PUT সিগন্যাল</small></div></a>'
       ;
      main.insertBefore(d, main.firstChild);
    }

    /* ---------- P/L pill ---------- */
    var pill = null, pillKind = "", pillTimer = null;
    function money(v) { v = Number(v) || 0; return (v < 0 ? "-" : "+") + "$" + Math.abs(v).toFixed(2); }
    function cls(v) { return Number(v) < 0 ? "d" : "u"; }
    function getJSON(u) { return fetch(u, { cache: "no-store" }).then(function (r) { return r.json(); }); }
    function loadPill() {
      if (!pill || !pillKind) return;
      var k = pillKind;
      if (k === "gold") {
        getJSON("/api/ai/paper").then(function (p) {
          var wr = (p.win_rate == null ? "-" : p.win_rate + "%");
          pill.innerHTML = '<span class="m">Paper</span> <b>$' + Number(p.equity).toFixed(2) + '</b> · <span class="' + cls(p.net_pnl) + '">' + money(p.net_pnl)
            + ' (' + (Number(p.return_pct) >= 0 ? "+" : "") + Number(p.return_pct).toFixed(1) + '%)</span><br><span class="m">Win ' + wr + ' · Open ' + p.open_count + ' · Closed ' + p.closed_count + '</span>';
        }).catch(function () {});
      } else if (k === "btc") {
        getJSON("/api/btc/stats").then(function (s) {
          var t = s.total || {}, r = Number(s.net_r) || 0;
          pill.innerHTML = '<span class="m">BTC</span> Win <b>' + (s.win_rate == null ? "-" : s.win_rate + "%") + '</b> · <span class="' + cls(r) + '">' + (r >= 0 ? "+" : "") + r.toFixed(2) + 'R</span><br><span class="m">' + (t.WIN || 0) + 'W / ' + (t.LOSS || 0) + 'L' + (t.OPEN ? ' · ' + t.OPEN + ' open' : '') + '</span>';
        }).catch(function () {});
      } else if (k === "bin") {
        getJSON("/api/binary/analytics").then(function (a) {
          var v = Number(a.pnl) || 0;
          pill.innerHTML = '<span class="m">Binary</span> Win <b>' + (a.win_rate == null ? "-" : a.win_rate + "%") + '</b> · <span class="' + cls(v) + '">' + (v >= 0 ? "+" : "") + v.toFixed(1) + ' unit</span><br><span class="m">' + (a.win || 0) + 'W / ' + (a.loss || 0) + 'L</span>';
        }).catch(function () {});
      }
    }
    function attachPill(kind) {
      var cont = kind === "bin" ? $("chart") : $("market-chart");
      if (!cont) return;
      pillKind = kind;
      if (!pill) { pill = document.createElement("div"); pill.id = "gi-pill"; pill.textContent = "…"; }
      if (pill.parentNode !== cont) cont.appendChild(pill);
      loadPill();
      if (!pillTimer) {
        pillTimer = setInterval(loadPill, 15000);
        setInterval(function () { if (pill && pillKind) { var c = pillKind === "bin" ? $("chart") : $("market-chart"); if (c && pill.parentNode !== c) c.appendChild(pill); } }, 3000);
      }
    }
    function detachPill() { pillKind = ""; if (pill && pill.parentNode) pill.parentNode.removeChild(pill); }

    /* ---------- modes ---------- */
    function mode() {
      var p = pathOf(), h = location.hash || "";
      if (p === "/btc") return "btc";
      if (p === "/binary") return "bin";
      if (p === "/") {
        if (h === "#market") return "gold";
        if (!h || h === "#dashboard") return "home";
        return "sec";
      }
      return "other";
    }
    function kick() { [60, 350, 900].forEach(function (t) { setTimeout(function () { try { window.dispatchEvent(new Event("resize")); } catch (e) {} }, t); }); }

    function apply() {
      var m = mode(), b = document.body;
      ["home", "gold", "sec", "btc", "bin", "chart"].forEach(function (x) { b.classList.remove("gi-" + x); });
      if (m !== "other") b.classList.add("gi-" + m);
      if (m === "gold" || m === "btc" || m === "bin") b.classList.add("gi-chart");

      if (pathOf() === "/") {
        var main = document.querySelector(".main-content");
        if (main) {
          ensureHome(main);
          var want = (m === "gold") ? "market" : (m === "sec" ? (location.hash || "").slice(1) : "");
          if (m === "sec" && !main.querySelector("#" + want)) { m = "home"; b.classList.remove("gi-sec"); b.classList.add("gi-home"); }
          [].forEach.call(main.children, function (el) {
            var show = (m === "home") ? el.id === "gi-home" : el.id === want;
            el.style.display = show ? "" : "none";
          });
        }
      }
      if (m === "btc" || m === "bin") {
        var c = m === "bin" ? $("chart") : $("market-chart");
        var card = c && c.closest(m === "bin" ? ".card" : ".panel");
        if (card) card.classList.add("gi-keep");
      }

      var small = document.querySelector("#gi-title small");
      if (small) small.textContent = SUB[m] || "MARKET INTELLIGENCE";
      if (m === "gold" || m === "btc" || m === "bin") attachPill(m); else detachPill();
      if (window.__giMark) window.__giMark();
      kick();
    }

    /* Android back button: close menu -> else go home -> else (already home) let the app minimise */
    window.__giBack = function () {
      if (document.body.classList.contains("gi-open")) { if (window.__giClose) window.__giClose(); return "1"; }
      if (mode() === "home") return "0";
      if (window.__giGoHome) window.__giGoHome();
      return "1";
    };

    function init() { build(); apply(); window.addEventListener("hashchange", apply); }
    if (document.body) init(); else document.addEventListener("DOMContentLoaded", init);
  } catch (e) { /* never break the page */ }
})();
