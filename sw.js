/* Casino Robber – offline support for the whole site.
   Pages: network first (updates arrive at once), cache when offline. Assets, Firebase SDK, fonts: cache first, refreshed in the background.
   Firestore / Google sign-in traffic is never cached. */
var VERSION = "cr-v119";
var CORE = [
  "/", "/app/", "/privacy.html", "/firebase-config.json", "/favicon.ico", "/manifest.json",
  "/i18n.js", "/install.js", "/icons/icon-192.png", "/icons/icon-512.png", "/icons/apple-touch-icon.png", "/icons/favicon-96.png", "/icons/icon.svg",
  "/img/spade-happy.svg", "/img/spade-cheer.svg", "/img/spade-think.svg", "/img/spade-sad.svg", "/img/spade-teach.svg",
  "/img/spade-cheer-face.svg", "/img/spade-think-face.svg", "/img/spade-sad-face.svg", "/img/vera.svg",
  "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js",
  "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js",
  "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js"
];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) {
    return Promise.all(CORE.map(function (u) { return c.add(new Request(u, { mode: u.indexOf("http") === 0 ? "cors" : "same-origin", cache: "reload" })).catch(function () {}); }));
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
function cacheable(url) {
  if (url.origin === location.origin) return !/\/__\/auth\//.test(url.pathname);
  if (url.host === "www.gstatic.com" && url.pathname.indexOf("/firebasejs/") === 0) return true;
  return url.host === "fonts.googleapis.com" || url.host === "fonts.gstatic.com";
}
function pageKey(url) { var p = url.pathname; if (p === "/app" || p.indexOf("/app/") === 0) return "/app/"; if (p === "/" || p === "/index.html") return "/"; return p; }
self.addEventListener("fetch", function (e) {
  var req = e.request; if (req.method !== "GET") return;
  var url = new URL(req.url); if (!cacheable(url) || url.pathname === "/version.json") return;
  if (req.mode === "navigate") {
    var key = pageKey(url);
    e.respondWith(Promise.race([
      fetch(req.url, { cache: "no-cache", credentials: "same-origin" }).then(function (r) { if (r && r.ok) { var cp = r.clone(); caches.open(VERSION).then(function (c) { c.put(key, cp); }); } return r; }),   /* no-cache: always ask the server, the 10-minute browser cache would show an old page */
      new Promise(function (_, rej) { setTimeout(rej, 9000); })
    ]).catch(function () { return caches.match(key, { ignoreSearch: true }).then(function (r) { return r || caches.match("/app/"); }); }));
    return;
  }
  /* exact URL first (a new ?v= is a new file, so a version bump shows at once); other versions only as an offline fallback */
  e.respondWith(caches.match(req).then(function (hit) {
    var net = fetch(req).then(function (r) { if (r && (r.ok || r.type === "opaque")) { var cp = r.clone(); caches.open(VERSION).then(function (c) { c.put(req, cp); }); } return r; })
      .catch(function () { return hit || caches.match(req, { ignoreSearch: url.origin === location.origin }); });
    return hit || net;
  }));
});
