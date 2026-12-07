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
  if (!ID || !/(^|\.)casinorobber\.eu$/.test(location.hostname)) return;
  var s = document.createElement("script");
  s.defer = true; s.src = "https://cloud.umami.is/script.js";
  s.setAttribute("data-website-id", ID);
  s.setAttribute("data-domains", "casinorobber.eu,www.casinorobber.eu");
  if (window.CR && window.CR.lang) s.setAttribute("data-tag", window.CR.lang);   /* every page view is tagged with the interface language */
  s.onload = function () { q.splice(0).forEach(function (x) { try { window.umami.track(x[0], x[1]); } catch (e) {} }); };
  document.head.appendChild(s);
})();
