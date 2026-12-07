/* Casino Robber – "Install app" for every phone and computer.
   Chrome / Edge / Android: the browser's own install prompt (one tap to confirm).
   iPhone / iPad Safari: no install API exists, so a short guide shows where to tap (Share → Add to Home Screen).
   In-app browsers (Messenger, Instagram, Facebook, TikTok…): they cannot install, so we ask to open the page in the real browser.
   A link with ?install (e.g. casinorobber.eu/?install) opens the install step at once. */
(function () {
  "use strict";
  var L = (window.CR_LANG || (/^hu\b/i.test(navigator.language || "") ? "hu" : "en")) === "hu" ? "hu" : "en";
  var TX = {
    en: { install: "⬇ Install app", title: "Install Casino Robber", go: "Install", later: "Not now", done: "Installed. Open it from your home screen.",
      why: "One tap and it lives on your home screen: full screen, no browser bars, works offline.",
      ios: ["Tap the <b>Share</b> button <span class=\"crsh\"></span> at the bottom of Safari (on iPad: at the top).", "Scroll down and tap <b>Add to Home Screen</b>.", "Tap <b>Add</b>. Done: Casino Robber is on your home screen."],
      iosOther: "On iPhone apps can only be installed from <b>Safari</b>. Copy the link and open it in Safari:",
      inapp: "This page is open inside another app, which can't install apps. Open it in your browser (Chrome or Safari):",
      inappTip: "Tip: tap the ⋯ menu and choose “Open in browser”.",
      android: ["Open the browser menu (⋮ at the top right).", "Tap <b>Install app</b> or <b>Add to Home screen</b>.", "Confirm. Done."],
      mac: ["In Safari choose <b>File → Add to Dock</b>.", "Or open the page in Chrome or Edge and click the install icon in the address bar."],
      desk: ["Open the page in <b>Chrome</b> or <b>Edge</b>.", "Click the install icon at the right end of the address bar.", "Confirm. It opens like a normal program."],
      copy: "Copy link", copied: "Link copied", close: "Close" },
    hu: { install: "⬇ App telepítése", title: "Casino Robber telepítése", go: "Telepítés", later: "Most nem", done: "Kész, telepítve. A kezdőképernyőről nyisd meg.",
      why: "Egy koppintás, és ott lesz a kezdőképernyődön: teljes képernyő, böngészősáv nélkül, offline is megy.",
      ios: ["Koppints a Safari alján a <b>Megosztás</b> gombra <span class=\"crsh\"></span> (iPaden fent van).", "Görgess le, és válaszd a <b>Főképernyőhöz adás</b> lehetőséget.", "Koppints a <b>Hozzáadás</b> gombra. Kész: a Casino Robber ott van a kezdőképernyőn."],
      iosOther: "iPhone-on csak a <b>Safariból</b> lehet appot telepíteni. Másold ki a linket, és nyisd meg Safariban:",
      inapp: "Ez az oldal egy másik alkalmazáson belül van nyitva, ahonnan nem lehet telepíteni. Nyisd meg a böngésződben (Chrome vagy Safari):",
      inappTip: "Tipp: koppints a ⋯ menüre, és válaszd a „Megnyitás böngészőben” lehetőséget.",
      android: ["Nyisd meg a böngésző menüjét (⋮ jobb felül).", "Koppints az <b>Alkalmazás telepítése</b> vagy a <b>Hozzáadás a kezdőképernyőhöz</b> lehetőségre.", "Erősítsd meg. Kész."],
      mac: ["Safariban válaszd a <b>Fájl → Hozzáadás a Dockhoz</b> menüpontot.", "Vagy nyisd meg Chrome-ban vagy Edge-ben, és kattints a címsorban a telepítés ikonra."],
      desk: ["Nyisd meg az oldalt <b>Chrome</b>-ban vagy <b>Edge</b>-ben.", "Kattints a címsor jobb szélén a telepítés ikonra.", "Erősítsd meg. Úgy nyílik meg, mint egy rendes program."],
      copy: "Link másolása", copied: "Link kimásolva", close: "Bezárás" }
  }[L];
  var ua = navigator.userAgent || "", deferred = null;
  var isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var isAndroid = /Android/i.test(ua), isMac = /Macintosh/.test(ua) && !isIOS;
  var inApp = /FBAN|FBAV|FB_IAB|Instagram|Messenger|Line\/|TikTok|musical_ly|Snapchat|LinkedInApp|Twitter|GSA\//i.test(ua) || (isAndroid && /; wv\)/.test(ua));
  var iosSafari = isIOS && /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS|GSA\//.test(ua) && !inApp;
  function standalone() { return (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true; }

  var css = ".crov{position:fixed;inset:0;z-index:9999;background:rgba(10,4,6,.72);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);display:grid;place-items:end center;padding:16px;animation:crfade .25s ease}" +
    "@media(min-width:600px){.crov{place-items:center}}@keyframes crfade{from{opacity:0}}@keyframes crup{from{transform:translateY(30px);opacity:0}}" +
    ".crbox{width:min(440px,100%);background:linear-gradient(180deg,#3a1519,#231014);border:1px solid rgba(240,212,138,.3);border-radius:20px;padding:22px 20px 18px;color:#f6ead6;font:15px/1.5 Inter,system-ui,sans-serif;box-shadow:0 30px 80px rgba(0,0,0,.6);animation:crup .35s cubic-bezier(.2,.8,.2,1)}" +
    ".crbox h3{margin:0 0 6px;font:400 26px/1.1 'Instrument Serif',Georgia,serif;color:#f0d48a}.crbox p{margin:6px 0;color:#e6d3b8}.crbox ol{margin:12px 0;padding-left:22px}.crbox li{margin:8px 0}" +
    ".crhead{display:flex;gap:12px;align-items:center;margin-bottom:6px}.crhead img{width:52px;height:52px;border-radius:12px;box-shadow:0 4px 12px rgba(0,0,0,.4)}" +
    ".crbtns{display:flex;gap:8px;margin-top:14px}.crbtns button{flex:1;padding:12px;border-radius:12px;border:1px solid rgba(240,212,138,.35);background:rgba(255,255,255,.06);color:#f6ead6;font:600 15px Inter,system-ui,sans-serif;cursor:pointer}" +
    ".crbtns button.pri{background:linear-gradient(180deg,#f0d48a,#c99a3e);color:#2a1a0c;border:0}.crlink{display:flex;gap:6px;margin-top:8px}.crlink input{flex:1;min-width:0;padding:10px;border-radius:10px;border:1px solid rgba(240,212,138,.3);background:rgba(0,0,0,.25);color:#f6ead6;font:13px Inter,system-ui}" +
    ".crsh{display:inline-block;width:16px;height:18px;vertical-align:-3px;background:no-repeat center/contain url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 28' fill='none' stroke='%230a84ff' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 17V2M7 7l5-5 5 5'/%3E%3Cpath d='M7 11H4v15h16V11h-3'/%3E%3C/svg%3E\")}" +
    ".crarrow{position:fixed;left:50%;bottom:8px;transform:translateX(-50%);font-size:34px;color:#f0d48a;animation:crbob 1s ease-in-out infinite;z-index:10000;pointer-events:none}@keyframes crbob{50%{transform:translate(-50%,8px)}}";
  function addCss() { if (document.getElementById("crinstcss")) return; var s = document.createElement("style"); s.id = "crinstcss"; s.textContent = css; document.head.appendChild(s); }
  function el(t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  var ov = null;
  function close() { if (ov) { ov.remove(); ov = null; } var a = document.querySelector(".crarrow"); if (a) a.remove(); }
  function sheet(build) {
    addCss(); close();
    ov = el("div", "crov notr"); var b = el("div", "crbox"); ov.appendChild(b);
    var hd = el("div", "crhead"); var im = el("img"); im.src = "/icons/icon-192.png"; im.alt = ""; hd.appendChild(im); hd.appendChild(el("h3", "", TX.title)); b.appendChild(hd);
    build(b);
    ov.addEventListener("click", function (e) { if (e.target === ov) close(); });
    document.body.appendChild(ov);
  }
  function steps(b, list) { var o = el("ol"); list.forEach(function (x) { o.appendChild(el("li", "", x)); }); b.appendChild(o); }
  function linkRow(b) {
    var r = el("div", "crlink"), i = el("input"); i.readOnly = true; i.value = location.origin + "/?install"; var c = el("button", "", TX.copy);
    c.onclick = function () { (navigator.clipboard ? navigator.clipboard.writeText(i.value) : Promise.reject()).catch(function () { i.select(); document.execCommand("copy"); }).then(function () { c.textContent = TX.copied; }); };
    var w = el("div", "crbtns"); w.appendChild(c); r.appendChild(i); b.appendChild(r); b.appendChild(w);
  }
  function btns(b, pri, priText) {
    var w = el("div", "crbtns"); var x = el("button", "", pri ? TX.later : TX.close); x.onclick = close; w.appendChild(x);
    if (pri) { var p = el("button", "pri", priText || TX.go); p.onclick = pri; w.appendChild(p); }
    b.appendChild(w);
  }
  function open() {
    if (standalone()) return;
    if (deferred) {
      sheet(function (b) { b.appendChild(el("p", "", TX.why)); btns(b, function () { var d = deferred; close(); d.prompt(); d.userChoice.then(function (r) { if (r && r.outcome === "accepted") { deferred = null; sync(); } }).catch(function () {}); }); });
      return;
    }
    if (inApp) { sheet(function (b) { b.appendChild(el("p", "", TX.inapp)); linkRow(b); b.appendChild(el("p", "", "<small>" + TX.inappTip + "</small>")); btns(b); }); return; }
    if (isIOS && !iosSafari) { sheet(function (b) { b.appendChild(el("p", "", TX.iosOther)); linkRow(b); btns(b); }); return; }
    if (isIOS) { sheet(function (b) { b.appendChild(el("p", "", TX.why)); steps(b, TX.ios); btns(b); }); if (!/iPad/.test(ua)) { var a = el("div", "crarrow notr", "⬇"); document.body.appendChild(a); } return; }
    sheet(function (b) { b.appendChild(el("p", "", TX.why)); steps(b, isAndroid ? TX.android : isMac && !/Chrome|Edg\//.test(ua) ? TX.mac : TX.desk); btns(b); });
  }
  /* buttons: #crinst and any [data-install] */
  function buttons() { return [].slice.call(document.querySelectorAll("#crinst,[data-install]")); }
  function sync() {
    var show = !standalone();
    buttons().forEach(function (b) { b.hidden = !show; if (!b.dataset.crwired) { b.dataset.crwired = "1"; b.addEventListener("click", function (e) { e.preventDefault(); open(); }); if (b.id === "crinst" && !b.dataset.keep) b.textContent = TX.install; } });
  }
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); deferred = e; sync(); });
  window.addEventListener("appinstalled", function () { deferred = null; sync(); close(); });
  window.crInstall = { open: open, standalone: standalone };
  function boot() {
    sync();
    if (/[?&]install\b/.test(location.search) && !standalone()) {
      try { history.replaceState(null, "", location.pathname + location.search.replace(/[?&]install(=[^&]*)?/, "").replace(/^&/, "?") + location.hash); } catch (e) {}
      /* give Chrome a moment to offer its install prompt, then show the step */
      var waited = 0, t = setInterval(function () { waited += 250; if (deferred || waited >= 2500) { clearInterval(t); open(); } }, 250);
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
