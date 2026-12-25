// LO 伺服器外觀層：深色主題、金色標題、公告列與主題切換。
// 只改外觀與文字，不碰遊戲邏輯、存檔或連線。
(function () {
  if (window.__loServer) return;
  window.__loServer = 1;
  var doc = document;
  var SERVER_NAME = 'LO 伺服器';
  var SUBTITLE = '打裝備 · 收集卡片 · 爬塔';

  try {
    var saved = localStorage.getItem('lo:theme');
    doc.documentElement.dataset.loTheme = saved === 'light' ? 'light' : 'dark';
  } catch (e) {
    doc.documentElement.dataset.loTheme = 'dark';
  }
  doc.title = 'RO倖存者 · ' + SERVER_NAME;

  var css = [
    'html[data-lo-theme="dark"] body{background:#0d1220;color:#e8ecf6}',
    'html[data-lo-theme="dark"] .ro-window{background:linear-gradient(180deg,#1d2538,#161e2f);border-color:#54648c;color:#e8ecf6;box-shadow:0 10px 34px rgba(0,0,0,.55)}',
    'html[data-lo-theme="dark"] .ro-title{background:linear-gradient(180deg,#33415f,#232f49);color:#f3d98b;border-bottom:1px solid #54648c;text-shadow:0 1px 2px rgba(0,0,0,.7)}',
    'html[data-lo-theme="dark"] .ro-body{background:transparent;color:#e8ecf6}',
    'html[data-lo-theme="dark"] .ro-btn{background:linear-gradient(180deg,#2c3852,#202a42);border-color:#5d6f9c;color:#eef2fb}',
    'html[data-lo-theme="dark"] .ro-btn.primary{background:linear-gradient(180deg,#8a6a1f,#6d5214);border-color:#d9b45c;color:#fff7dd}',
    'html[data-lo-theme="dark"] input,html[data-lo-theme="dark"] select,html[data-lo-theme="dark"] textarea{background:#11182a;border-color:#4a5a80;color:#eef2fb}',
    'html[data-lo-theme="dark"] #splash .sp-veil{background:radial-gradient(ellipse at 50% 38%,rgba(10,14,28,.18),rgba(5,8,18,.78) 78%)}',
    '.sp-logo-name span,.brand-name span{background:linear-gradient(180deg,#fff8d6,#ffd84d 45%,#c98a12 72%,#ffe98a);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 2px 2px rgba(0,0,0,.65))}',
    '.sp-logo-name b,.brand-name b{color:#fff;text-shadow:0 2px 6px rgba(0,0,0,.75),0 0 18px rgba(90,140,255,.55)}',
    '.sp-logo small{color:#ffe9a8;text-shadow:0 1px 4px rgba(0,0,0,.85);letter-spacing:.18em}',
    '#lo-notice{position:fixed;left:50%;transform:translateX(-50%);top:calc(env(safe-area-inset-top,0px) + 10px);z-index:9999;max-width:min(92vw,720px);padding:8px 38px 8px 16px;border-radius:999px;background:linear-gradient(90deg,rgba(30,24,8,.94),rgba(74,56,16,.94),rgba(30,24,8,.94));border:1px solid #d9b45c;color:#ffedb5;font-size:14px;font-weight:700;text-align:center;box-shadow:0 6px 22px rgba(0,0,0,.5)}',
    '#lo-notice button{position:absolute;right:6px;top:50%;transform:translateY(-50%);border:0;background:transparent;color:#ffedb5;font-size:16px;cursor:pointer;padding:2px 6px}',
    '#lo-theme-btn{position:fixed;right:calc(env(safe-area-inset-right,0px) + 12px);bottom:calc(env(safe-area-inset-bottom,0px) + 12px);z-index:9999;width:44px;height:44px;border-radius:50%;border:1px solid #d9b45c;background:rgba(20,26,44,.92);color:#ffe9a8;font-size:20px;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.45)}',
    '.lo-server-tag{background:linear-gradient(180deg,#8a6a1f,#6d5214)!important;color:#fff7dd!important;border-color:#d9b45c!important}'
  ].join('\n');
  var style = doc.createElement('style');
  style.id = 'lo-server-css';
  style.textContent = css;
  doc.head.appendChild(style);

  function applyBranding() {
    var small = doc.querySelector('.sp-logo small');
    if (small && small.textContent !== SUBTITLE) small.textContent = SUBTITLE;
    var tags = doc.querySelectorAll('.sp-tags .sp-tag');
    if (tags[0]) { tags[0].textContent = SERVER_NAME; tags[0].classList.add('lo-server-tag'); }
    if (tags[1]) tags[1].textContent = '卡片掉落 50%';
    var brandSmall = doc.querySelector('.brand small');
    if (brandSmall) brandSmall.textContent = SERVER_NAME + ' · ' + SUBTITLE;
    var meta = doc.querySelector('.sp-meta');
    if (meta && !meta.querySelector('.lo-operator')) {
      var span = doc.createElement('span');
      span.className = 'lo-operator';
      span.textContent = ' · 伺服器營運：LO';
      meta.appendChild(span);
    }
  }

  function addThemeButton() {
    if (doc.getElementById('lo-theme-btn')) return;
    var btn = doc.createElement('button');
    btn.id = 'lo-theme-btn';
    btn.type = 'button';
    btn.title = '切換深色／淺色主題';
    btn.setAttribute('aria-label', '切換深色／淺色主題');
    var paint = function () {
      btn.textContent = doc.documentElement.dataset.loTheme === 'dark' ? '☀' : '☾';
    };
    paint();
    btn.addEventListener('click', function () {
      var next = doc.documentElement.dataset.loTheme === 'dark' ? 'light' : 'dark';
      doc.documentElement.dataset.loTheme = next;
      try { localStorage.setItem('lo:theme', next); } catch (e) {}
      paint();
    });
    doc.body.appendChild(btn);
  }

  function showNotice(text) {
    if (!text || doc.getElementById('lo-notice')) return;
    try {
      if (sessionStorage.getItem('lo:notice-closed') === text) return;
    } catch (e) {}
    var bar = doc.createElement('div');
    bar.id = 'lo-notice';
    bar.setAttribute('role', 'status');
    var span = doc.createElement('span');
    span.textContent = text;
    var close = doc.createElement('button');
    close.type = 'button';
    close.textContent = '×';
    close.setAttribute('aria-label', '關閉公告');
    close.addEventListener('click', function () {
      try { sessionStorage.setItem('lo:notice-closed', text); } catch (e) {}
      bar.remove();
    });
    bar.append(span, close);
    doc.body.appendChild(bar);
  }

  function init() {
    applyBranding();
    addThemeButton();
    // 遊戲切換語言時會重寫標題文字，定期把伺服器品牌套回去。
    setInterval(applyBranding, 1500);
    fetch('lo-notice.json?t=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) { if (data && data.text) showNotice(String(data.text)); })
      .catch(function () {});
  }

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init);
  else init();
})();
