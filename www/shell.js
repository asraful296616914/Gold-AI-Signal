/* GOLD AI LAB app shell (injected by the Android app only): top bar + hamburger drawer. */
(function(){
  if (window.__giShell) return; window.__giShell = 1;
  try {
    var MENU = [
      {t:"চার্ট", items:[
        {i:"◈", n:"Gold · XAU/USD", h:"/#market"},
        {i:"₿", n:"BTC চার্ট", h:"/btc"},
        {i:"⏱", n:"Binary চার্ট", h:"/binary"}]},
      {t:"সিগন্যাল ও AI", items:[
        {i:"◉", n:"AI Signals", h:"/signals"},
        {i:"⚗", n:"Strategy Lab", h:"/lab"},
        {i:"⚡", n:"News Signal", h:"/prenews"},
        {i:"⌘", n:"AI Research", h:"/#research"},
        {i:"⚙", n:"Signal Engine", h:"/engine"}]},
      {t:"মার্কেট", items:[
        {i:"▤", n:"News Center", h:"/#news"},
        {i:"◷", n:"Economic Events", h:"/#events"}]},
      {t:"সিস্টেম", items:[
        {i:"▦", n:"Dashboard", h:"/"},
        {i:"▣", n:"Database Monitor", h:"/#database"},
        {i:"⌁", n:"System Activity", h:"/#activity"}]}
    ];

    var head = document.head;
    function add(tag, attrs){ var e=document.createElement(tag); for(var k in attrs) e.setAttribute(k, attrs[k]); head.appendChild(e); }

    var css = ''
    + '#gi-bar,#gi-drawer,#gi-ov{display:none}'
    + '@media all{'
    + 'body{padding-top:calc(58px + env(safe-area-inset-top,0px))!important}'
    + '.sidebar{display:none!important}'
    + '.app-container{display:block!important}'
    + '.main-content{margin-left:0!important;width:100%!important;padding:14px 12px 28px!important}'
    + '.main-content .topbar{flex-direction:column;align-items:flex-start;gap:10px;margin-bottom:16px}'
    + '.topbar-right{width:100%;justify-content:space-between}'
    + '#gi-bar{display:flex;position:fixed;top:0;left:0;right:0;z-index:9990;align-items:center;gap:12px;'
    +   'height:calc(58px + env(safe-area-inset-top,0px));padding:env(safe-area-inset-top,0px) 12px 0;'
    +   'background:rgba(11,17,28,.96);backdrop-filter:blur(8px);border-bottom:1px solid #223047}'
    + '#gi-burger{width:44px;height:44px;border:0;border-radius:12px;background:#111b2b;display:flex;flex-direction:column;'
    +   'align-items:center;justify-content:center;gap:5px;cursor:pointer;padding:0;flex:none}'
    + '#gi-burger i{display:block;width:20px;height:2px;border-radius:2px;background:#e6b95f}'
    + '#gi-bar img{width:34px;height:34px;border-radius:8px;flex:none}'
    + '#gi-title{display:flex;flex-direction:column;line-height:1.15;min-width:0}'
    + '#gi-title b{color:#e8eef8;font-size:15px;letter-spacing:.04em;white-space:nowrap}'
    + '#gi-title small{color:#8795aa;font-size:10px;letter-spacing:.14em;white-space:nowrap}'
    + '#gi-live{margin-left:auto;width:9px;height:9px;border-radius:50%;background:#35d69a;box-shadow:0 0 8px #35d69a;flex:none}'
    + '#gi-ov{display:block;position:fixed;inset:0;z-index:9991;background:rgba(0,0,0,.55);opacity:0;pointer-events:none;transition:opacity .25s}'
    + '#gi-drawer{display:flex;flex-direction:column;position:fixed;top:0;bottom:0;left:0;z-index:9992;width:min(82vw,320px);'
    +   'background:#0c1421;border-right:1px solid #223047;transform:translateX(-102%);transition:transform .25s ease;'
    +   'padding:calc(16px + env(safe-area-inset-top,0px)) 14px calc(16px + env(safe-area-inset-bottom,0px));overflow-y:auto;-webkit-overflow-scrolling:touch}'
    + 'body.gi-open #gi-drawer{transform:none}'
    + 'body.gi-open #gi-ov{opacity:1;pointer-events:auto}'
    + 'body.gi-open{overflow:hidden}'
    + '#gi-head{display:flex;align-items:center;gap:12px;margin-bottom:18px}'
    + '#gi-head img{width:46px;height:46px;border-radius:10px}'
    + '#gi-head b{display:block;color:#e8eef8;font-size:16px;letter-spacing:.04em}'
    + '#gi-head small{color:#8795aa;font-size:10px;letter-spacing:.14em}'
    + '#gi-close{margin-left:auto;width:38px;height:38px;border:0;border-radius:10px;background:#111b2b;color:#e8eef8;font-size:20px;cursor:pointer}'
    + '.gi-sec{color:#8795aa;font-size:11px;letter-spacing:.14em;margin:16px 6px 6px}'
    + '#gi-drawer a.gi-it{display:flex;align-items:center;gap:12px;padding:13px 12px;margin-bottom:4px;border-radius:12px;'
    +   'color:#e8eef8;text-decoration:none;font-size:15px;font-family:system-ui,-apple-system,"Noto Sans Bengali",sans-serif}'
    + '#gi-drawer a.gi-it span{width:24px;text-align:center;color:#e6b95f;font-size:18px}'
    + '#gi-drawer a.gi-it.on{background:rgba(230,185,95,.14);color:#e6b95f;font-weight:700}'
    + '#gi-drawer a.gi-it:active{background:#111b2b}'
    + '#dashboard .stats-grid{display:grid!important;grid-template-columns:1fr 1fr!important;gap:8px!important;margin-bottom:14px!important}'
    + '#dashboard .stat-card{padding:9px 11px!important;border-radius:12px!important;min-height:0!important}'
    + '#dashboard .stat-card .stat-top{font-size:9px!important;letter-spacing:.1em!important;margin:0 0 2px!important}'
    + '#dashboard .stat-card .stat-icon{display:none!important}'
    + '#dashboard .stat-card h2{font-size:15px!important;line-height:1.2!important;margin:2px 0 0!important}'
    + '#dashboard .stat-card p{display:none!important}'
    + '#gi-quick{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:0 0 12px}'
    + '#gi-quick a{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:10px 4px;border-radius:12px;'
    +   'border:1px solid #e6b95f;background:rgba(230,185,95,.10);color:#e6b95f;text-decoration:none;font-size:13px;font-weight:700;'
    +   'font-family:system-ui,-apple-system,"Noto Sans Bengali",sans-serif;text-align:center}'
    + '#gi-quick a span{font-size:18px;line-height:1}'
    + '#gi-quick a:active{background:rgba(230,185,95,.25)}'
    + '}';
    var st = document.createElement("style"); st.id="gi-shell-css"; st.textContent = css; head.appendChild(st);

    function build(){
      var bar = document.createElement("div"); bar.id="gi-bar";
      bar.innerHTML = '<button id="gi-burger" aria-label="মেনু খুলুন"><i></i><i></i><i></i></button>'
        + '<img src="/static/logo.svg" alt="GOLD AI LAB">'
        + '<div id="gi-title"><b>GOLD AI LAB</b><small>MARKET INTELLIGENCE</small></div><span id="gi-live"></span>';
      var ov = document.createElement("div"); ov.id="gi-ov";
      var dr = document.createElement("nav"); dr.id="gi-drawer";
      var h = '<div id="gi-head"><img src="/static/logo.svg" alt=""><div><b>GOLD AI LAB</b><small>MARKET INTELLIGENCE</small></div>'
            + '<button id="gi-close" aria-label="বন্ধ করুন">✕</button></div>';
      MENU.forEach(function(g){
        h += '<div class="gi-sec">'+g.t+'</div>';
        g.items.forEach(function(x){ h += '<a class="gi-it" href="'+x.h+'" data-h="'+x.h+'"><span>'+x.i+'</span>'+x.n+'</a>'; });
      });
      dr.innerHTML = h;
      document.body.appendChild(bar); document.body.appendChild(ov); document.body.appendChild(dr);

      function open(){ document.body.classList.add("gi-open"); }
      function close(){ document.body.classList.remove("gi-open"); }
      document.getElementById("gi-burger").onclick = open;
      document.getElementById("gi-close").onclick = close;
      ov.onclick = close;
      document.addEventListener("keydown", function(e){ if(e.key==="Escape") close(); });
      dr.addEventListener("click", function(e){ if(e.target.closest && e.target.closest("a.gi-it")) setTimeout(close, 60); });

      function mark(){
        var p = (location.pathname.replace(/\/+$/,"") || "/"), hs = location.hash || "";
        [].forEach.call(dr.querySelectorAll("a.gi-it"), function(a){
          var parts = a.getAttribute("data-h").split("#"), ap = parts[0] || "/", ah = parts[1] ? "#"+parts[1] : "";
          var on = (ap===p) && (ah ? hs===ah : (p!=="/" || hs===""));
          a.classList.toggle("on", on);
        });
      }

      function quick(){
        var p = (location.pathname.replace(/\/+$/,"") || "/");
        var host = document.getElementById("dashboard");
        if (p !== "/" || !host || document.getElementById("gi-quick")) return;
        var q = document.createElement("div"); q.id = "gi-quick";
        q.innerHTML = '<a href="/#market"><span>◈</span>Gold চার্ট</a>'
                    + '<a href="/btc"><span>₿</span>BTC চার্ট</a>'
                    + '<a href="/binary"><span>⏱</span>Binary চার্ট</a>';
        host.insertBefore(q, host.firstChild);
      }
      quick();
      mark(); window.addEventListener("hashchange", mark);
    }
    if (document.body) build(); else document.addEventListener("DOMContentLoaded", build);
  } catch(e) { /* never break the page */ }
})();
