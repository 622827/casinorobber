/* Casino Robber – visitor statistics with Umami Cloud (EU region): no cookies, no personal data, no consent banner needed.
   Pages call window.crTrack(name, data) for app events; calls made before the tracker loads are queued.
   Only runs on the live domain, so local tests never count. Keep events few: the free plan counts every event and property. */
(function () {
  "use strict";
  var ID = "b66f9eee-2092-4c85-91eb-e32d0e0bdde8";   /* Umami website ID (cloud.umami.is → Websites → casinorobber.eu → Edit) */
  var q = [];
  window.crTrack = function (name, data) {
    try { if (window.umami && window.umami.track) window.umami.track(name, data); else if (q.length < 40) q.push([name, data]); } catch (e) {}
  };
  /* the owner's own devices: open any page once with ?notrack to leave this browser out of the statistics, ?track to count it again */
  var off = false;
  try {
    var qs = location.search;
    if (/[?&]notrack\b/.test(qs)) { localStorage.setItem("cr_notrack", "1"); localStorage.setItem("umami.disabled", "1"); note("✓ This browser is now left out of the statistics."); }
    else if (/[?&]track\b/.test(qs)) { localStorage.removeItem("cr_notrack"); localStorage.removeItem("umami.disabled"); note("✓ This browser counts in the statistics again."); }
    off = localStorage.getItem("cr_notrack") === "1";
  } catch (e) {}
  function note(t) {
    function show() { var d = document.createElement("div"); d.textContent = t; d.style.cssText = "position:fixed;left:50%;top:14px;transform:translateX(-50%);z-index:99;background:#1d3a2a;color:#e8ffe9;border:1px solid #6fd39a;padding:9px 14px;border-radius:12px;font:600 13px Inter,system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.4)"; document.body.appendChild(d); setTimeout(function () { d.remove(); }, 4500); }
    if (document.body) show(); else document.addEventListener("DOMContentLoaded", show);
  }
  if (off) { window.crTrack = function () {}; return; }
  if (!ID || !/(^|\.)casinorobber\.eu$/.test(location.hostname)) return;
  var s = document.createElement("script");
  s.defer = true; s.src = "https://cloud.umami.is/script.js";
  s.setAttribute("data-website-id", ID);
  s.setAttribute("data-domains", "casinorobber.eu,www.casinorobber.eu");
  if (window.CR && window.CR.lang) s.setAttribute("data-tag", window.CR.lang);   /* every page view is tagged with the interface language */
  s.onload = function () { q.splice(0).forEach(function (x) { try { window.umami.track(x[0], x[1]); } catch (e) {} }); };
  document.head.appendChild(s);
})();
