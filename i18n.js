/* Casino Robber – languages.
   The game is written in English. For any other language this file loads /lang/<code>.js (a "pack") before the page's own script.
   A pack holds: whole-sentence strategy explanations, help pages, deviation notes, landing / privacy / install texts,
   an exact-string dictionary and sentence templates for messages built from numbers and names.
   On the app page (window.CR_DOM = true) every text that appears on screen is translated as it appears. */
(function () {
  "use strict";
  var LANGS = [["en", "English"], ["hu", "Magyar"], ["de", "Deutsch"], ["pl", "Polski"], ["cs", "Čeština"], ["sk", "Slovenčina"], ["ro", "Română"], ["ru", "Русский"], ["sr", "Српски"], ["es", "Español"], ["pt", "Português"], ["zh", "简体中文"], ["zh-hant", "繁體中文"]];
  var HL = { sr: "sr-Cyrl", pt: "pt-BR", zh: "zh-Hans", "zh-hant": "zh-Hant" };   /* the language tag of the page (html lang) */
  var codes = LANGS.map(function (l) { return l[0]; });
  var lang = "";
  var pm = location.pathname.match(/^\/([a-z]{2}(?:-[a-z]+)?)\/(index\.html)?$/), PATHLANG = pm && codes.indexOf(pm[1]) > -1 ? pm[1] : "";   /* landing language folders: /hu/, /de/, … */
  try { var q = location.search.match(/[?&]lang=([a-z]{2}(?:-[a-z]+)?)/); if (q && codes.indexOf(q[1]) > -1) localStorage.setItem("cr_lang", q[1]); if (PATHLANG) localStorage.setItem("cr_lang", PATHLANG); lang = localStorage.getItem("cr_lang") || ""; } catch (e) {}
  if (PATHLANG) lang = PATHLANG;
  if (codes.indexOf(lang) < 0) {
    var nav = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "en"]).map(function (x) { x = String(x).toLowerCase(); return /^zh\b/.test(x) ? (/hant|tw|hk|mo/.test(x) ? "zh-hant" : "zh") : x.slice(0, 2); });   /* Chinese: traditional for Taiwan, Hong Kong, Macau */
    lang = "en"; for (var i = 0; i < nav.length; i++) { var c = nav[i] === "sh" || nav[i] === "bs" ? "sr" : nav[i]; if (codes.indexOf(c) > -1) { lang = c; break; } }
  }
  /* the root landing page sends visitors to their own language's page (search engines crawl in English and stay on /) */
  if ((location.pathname === "/" || location.pathname === "/index.html") && lang !== "en" && !/[?&]lang=/.test(location.search)) { location.replace("/" + lang + "/" + location.hash); return; }
  window.CR_LANG = lang; window.CR_LANGS = LANGS;
  document.documentElement.lang = HL[lang] || lang;
  window.crSetLang = function (l) { try { if (window.crTrack) window.crTrack("lang_change", { to: l, from: lang || "en" }); } catch (e) {} try { localStorage.setItem("cr_lang", l); } catch (e) {}
    if (location.pathname === "/" || location.pathname === "/index.html" || PATHLANG) location.href = l === "en" ? "/?lang=en" : "/" + l + "/";   /* landing: go to that language's own page */
    else if (/[?&]lang=/.test(location.search)) { try { var u = new URL(location.href); u.searchParams.set("lang", l); location.href = u.toString(); } catch (e) { location.reload(); } }   /* a ?lang= in the address would win over the new choice */
    else location.reload(); };
  if (lang !== "en") document.write('<script src="/lang/' + lang + '.js?v=51"><\/script>');

  /* language picker: every <select data-langsel> becomes a dropdown with flags (owner); the select stays, hidden, as the source of the list */
  var FLAG = { en: "en.svg", hu: "hu.svg", de: "de.svg", pl: "pl.svg", cs: "cs.svg", sk: "sk.svg", ro: "ro.svg", ru: "ru.svg", sr: "sr.png", es: "es.png", pt: "br.svg", zh: "cn.svg", "zh-hant": "tw.svg" };   /* flags: flag-icons, MIT */
  function flagImg(c) { var i = document.createElement("img"); i.src = "/flags/" + FLAG[c] + "?v=1"; i.alt = ""; i.width = 20; i.height = 15; i.className = "crflg"; i.decoding = "async"; return i; }
  function pickerCss() {
    if (document.getElementById("crflcss")) return;
    var st = document.createElement("style"); st.id = "crflcss";
    st.textContent = ".crfl{cursor:pointer}.crfl .ico,.crfl>span[aria-hidden]{display:none}.crfl select{display:none!important}" +
      ".crflb{display:inline-flex;align-items:center;gap:8px;height:100%;min-height:30px;padding:0 18px 0 0;border:0;background:transparent;color:inherit;font:inherit;cursor:pointer;white-space:nowrap}" +
      ".crflg{display:block;width:20px;height:15px;border-radius:2px;object-fit:cover;box-shadow:0 0 0 1px rgba(255,255,255,.18);flex:none}" +
      ".crfll{position:absolute;z-index:2000;right:0;top:calc(100% + 6px);min-width:180px;max-height:min(70vh,420px);overflow:auto;margin:0;padding:6px;list-style:none;border-radius:12px;background:#241618;border:1px solid rgba(227,197,124,.35);box-shadow:0 18px 40px rgba(0,0,0,.55)}" +
      "@keyframes crfd{from{opacity:0;transform:translateY(-8px) scaleY(.94)}to{opacity:1;transform:none}}.crfll{transform-origin:top;animation:crfd .22s cubic-bezier(.2,.7,.2,1)}@media (prefers-reduced-motion:reduce){.crfll{animation:none}}" +
      ".crfll[hidden]{display:none}.crfll button{display:flex;align-items:center;gap:10px;width:100%;padding:8px 10px;border:0;border-radius:8px;background:transparent;color:#efe7dc;font:500 14px/20px Inter,system-ui,sans-serif;text-align:left;cursor:pointer}" +
      ".crfll button:hover,.crfll button:focus-visible{background:rgba(227,197,124,.12);outline:none}.crfll button[aria-current=true]{color:#e3c57c;font-weight:700}" +
      "@media (max-width:400px){.crflb .crfln{display:none}.crflb{padding-right:14px}}";
    document.head.appendChild(st);
  }
  function pickers() {
    pickerCss();
    [].forEach.call(document.querySelectorAll("select[data-langsel]"), function (s) {
      if (s.options.length < 2) LANGS.forEach(function (l) { var o = document.createElement("option"); o.value = l[0]; o.textContent = l[1]; s.appendChild(o); });
      s.value = lang; s.onchange = function () { window.crSetLang(s.value); };
      var lb = s.closest(".crsel"); if (!lb || lb.classList.contains("crfl")) return;
      /* a div, not a label: a label would pass every click inside the list on to its first control */
      var w = document.createElement("div"); w.className = lb.className + " crfl"; if (lb.title) w.title = lb.title;
      while (lb.firstChild) w.appendChild(lb.firstChild); lb.parentNode.replaceChild(w, lb);
      var cur = LANGS.filter(function (l) { return l[0] === lang; })[0] || LANGS[0];
      var btn = document.createElement("button"); btn.type = "button"; btn.className = "crflb"; btn.setAttribute("aria-haspopup", "listbox"); btn.setAttribute("aria-expanded", "false"); btn.setAttribute("aria-label", "Language: " + cur[1]);
      var nm = document.createElement("span"); nm.className = "crfln"; nm.textContent = cur[1];
      btn.appendChild(flagImg(cur[0])); btn.appendChild(nm); w.appendChild(btn);
      var ul = document.createElement("ul"); ul.className = "crfll"; ul.setAttribute("role", "listbox"); ul.hidden = true;
      LANGS.forEach(function (l) {
        var li = document.createElement("li"), b = document.createElement("button"); b.type = "button"; b.setAttribute("role", "option"); b.setAttribute("lang", HL[l[0]] || l[0]);
        if (l[0] === lang) { b.setAttribute("aria-current", "true"); b.setAttribute("aria-selected", "true"); }
        b.appendChild(flagImg(l[0])); var t = document.createElement("span"); t.textContent = l[1]; b.appendChild(t);
        b.onclick = function (ev) { ev.stopPropagation(); close(); if (l[0] !== lang) window.crSetLang(l[0]); };
        li.appendChild(b); ul.appendChild(li);
      });
      w.appendChild(ul);
      function out(ev) { if (!w.contains(ev.target)) close(); }
      function key(ev) {
        if (ev.key === "Escape") { close(); btn.focus(); return; }
        if (ev.key === "ArrowDown" || ev.key === "ArrowUp") { ev.preventDefault(); var bs = [].slice.call(ul.querySelectorAll("button")), i = bs.indexOf(document.activeElement); i = ev.key === "ArrowDown" ? Math.min(bs.length - 1, i + 1) : Math.max(0, i - 1); bs[i].focus(); }
      }
      function close() { ul.hidden = true; btn.setAttribute("aria-expanded", "false"); document.removeEventListener("pointerdown", out, true); document.removeEventListener("keydown", key, true); }
      function open() { ul.hidden = false; btn.setAttribute("aria-expanded", "true"); document.addEventListener("pointerdown", out, true); document.addEventListener("keydown", key, true); var c = ul.querySelector("[aria-current]"); if (c) c.focus({ preventScroll: true }); }
      btn.onclick = function (ev) { ev.stopPropagation(); if (ul.hidden) open(); else close(); };
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", pickers); else pickers();

  /* ================= engine (used once the pack is loaded) ================= */
  function P() { return window.CR_PACK || null; }
  var DBUST = { 2: 35, 3: 37, 4: 40, 5: 42, 6: 44, 7: 26, 8: 24, 9: 23, 10: 21, 11: 17 };
  function pBust(t) { return t < 12 ? 0 : Math.round(Math.min(13, t - 8) / 13 * 100); }
  function cap(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
  function fill(t, o) {
    return String(t).replace(/\{([A-Za-z]+)\}/g, function (m, k) {
      var up = k === "U" || k === "UN", key = k === "U" ? "u" : k === "UN" ? "un" : k;
      var v = o[key]; if (v == null) return m; return up ? cap(String(v)) : String(v);
    });
  }
  /* WHY the rule is the rule: picks the sentence for the hand and fills in the numbers */
  function reasonKey(key, u) {
    var t = key[0], v = +key.slice(1), weak = u >= 2 && u <= 6, r = [];
    if (t === "H") {
      if (v >= 17) return [v === 17 ? "h17" : "h18"];
      if (v === 16 && u >= 9) return ["h16s"];
      if (v === 15 && u === 10) return ["h15s"];
      if (v >= 12 && v <= 16) { if (v === 12 && (u === 2 || u === 3)) return ["h12"]; return [weak ? "hweak" : "hstrong"]; }
      if (v === 11) return ["h11"];
      if (v === 10) return [u <= 9 ? "h10a" : "h10b"];
      if (v === 9) return [weak && u >= 3 ? "h9a" : "h9b"];
      return ["hlow"];
    }
    if (t === "S") {
      if (v === 9) return ["s9"];
      if (v === 8) return [u === 6 ? "s8a" : "s8b"];
      if (v === 7) return weak ? ["s7a", "ace"] : u <= 8 ? ["s7b"] : ["s7c", "ace"];
      if (v === 6) return ["s6", u >= 3 && u <= 6 ? "s6a" : "s6b", "ace"];
      return ["slow", (v >= 4 ? u >= 4 && u <= 6 : u >= 5 && u <= 6) ? "slowa" : "slowb", "ace"];
    }
    if (v === 11) return ["p11"]; if (v === 10) return ["p10"];
    if (v === 9) return [u === 7 ? "p9a" : u >= 10 ? "p9b" : "p9c"];
    if (v === 8) return ["p8"]; if (v === 7) return [u <= 7 ? "p7a" : "p7b"];
    if (v === 6) return [u <= 6 ? "p6a" : "p6b"]; if (v === 5) return ["p5"];
    if (v === 4) return [u === 5 || u === 6 ? "p4a" : "p4b"];
    return [u <= 7 ? "plo" : "phi"];
  }
  function why(key, u) { var p = P(); if (!p) return null; if (typeof p.why === "function") return p.why(key, u); var w = p.why[key] || p.why[key[0] + (key[0] === "H" ? (+key.slice(1) >= 17 ? 17 : +key.slice(1) >= 13 && +key.slice(1) <= 14 ? 13 : +key.slice(1) <= 8 ? 8 : +key.slice(1)) : key.slice(1))]; return w || null; }
  function reason(key, u) {
    var p = P(); if (!p) return null; if (typeof p.reason === "function") return p.reason(key, u);
    var v = +key.slice(1), o = { u: p.cardVs(u), un: p.cardN(u), db: DBUST[u], v: v, pb: pBust(v), s: 11 + v, t: 2 * v };
    return reasonKey(key, u).map(function (k) { return fill(p.reason[k] || "", o); }).join(" ").replace(/\s+/g, " ").trim();
  }

  /* --- messages: English pattern → template id; a template can use {1}..{9} (the matched parts),
         {T1} (translated), {V1} (a move as a verb), {H1} (a hand name), {N:units:1} (number + noun in the right form) --- */
  var RX = [
    ["betKey", /^Bet \$(\d+) \(key (\d)\)$/], ["betRight", /^Bet \$(\d+): right for TC (.+)\.$/], ["betWrong", /^TC (.+): the count says bet \$(\d+), you bet \$(\d+)\.$/],
    ["bestShoe", /^New best shoe: \+\$(.+)!$/], ["shoeDone", /^Shoe finished: (.+)\. New shoe, count at 0\.$/],
    ["hudRC", /^RC (\S+) · TC (\S+) · (.+) decks left(.*)$/],
    ["peekAce", /^With an ace up the dealer checks the hole card first; a blackjack ends the round before anyone plays\.$/],
    ["peek10", /^With an 10 up the dealer checks the hole card first; a blackjack ends the round before anyone plays\.$/],
    ["noDblS", /^You can only double on your first two cards, so stand\.$/], ["noDblH", /^You can only double on your first two cards, so hit\.$/],
    ["noSurSplit", /^Surrender is only allowed on your first two cards \(not after a split\), so hit\.$/], ["noSur", /^Surrender is only allowed on your first two cards, so hit\.$/],
    ["devAt", /^Count deviation at TC ([^.]+)\. (.+): (.+) at TC (.+) or higher, otherwise (.+)\.$/],
    ["devCheck", /^(.+) \(Count check: (.+): (.+) at TC (.+) or higher, otherwise (.+)\. TC is (.+), so no deviation\.\)$/],
    ["devRule", /^(.+): (.+) at TC (.+) or higher, otherwise (.+)\.$/], ["devCell", /^(.+) at TC (.+)\+$/],
    ["units", /^([+−-]?[\d.,]+) units?( ✓)?$/], ["keys", /^Keys: H · S · D · P · R\s+·\s+Space \/ Enter = next round$/],
    ["best", /^\(best (\d+)\)$/], ["shoeDecks", /^Shoe (.+) decks$/], ["shoeLeft", /^Shoe: (.+) decks left$/],
    ["bust", /^Bust · (\d+)$/], ["pairT", /^Pair · (\d+)$/], ["oneCard", /^(.+) · 1 card$/],
    ["handOf", /^Hand (\d+) of (\d+): your move\.$/], ["streak10", /^(\d+) in a row! 🔥$/],
    ["okUnits", /^Correct: (\d+) units?\.$/], ["okTC", /^Correct: TC (.+)\.$/],
    ["okDev", /^Correct: (.+)\. \(count deviation\)$/], ["ok", /^Correct: (.+)\.$/],
    ["wrongDev", /^Wrong\. Correct move: (.+)\. \(count deviation\)$/], ["wrong", /^Wrong\. Correct move: (.+)\.$/],
    ["vsHand", /^ Hand (\d+): (.+) vs dealer (\S+)\.$/], ["vs", /^ (.+) vs dealer (\S+)\.$/],
    ["dBust", /^Dealer busts · (\d+)$/], ["dStandSoft", /^Dealer stands · soft (\d+)$/], ["dStand", /^Dealer stands · (\d+)$/],
    ["dSoft", /^Dealer · soft (\d+)$/], ["d", /^Dealer · (\d+)$/],
    ["resBJ", /^Blackjack \+(.+)$/], ["resLose", /^Lose [−-](.+)$/], ["resSurr", /^Surrender [−-](.+)$/], ["resBust", /^Bust [−-](.+)$/], ["resWin", /^Win \+(.+)$/],
    ["nCards", /^(\d+) cards$/], ["nLeft", /^(\d+) left$/],
    ["deckHidden", /^Keep the running count\. (\d+) cards? (?:are|is) hidden, so the deck won't end at 0\.$/],
    ["notQuite", /^Not quite: it was (.+), you said (.+)\.$/], ["timeBest", /^Time: (.+) s \(new best!\)\.$/], ["time", /^Time: (.+) s\.$/],
    ["deckExpl", /^A full deck adds up to exactly 0 in Hi-Lo \(20 low cards \+1, 20 high cards −1, 12 neutral\)\. The hidden cards were (.+), together (.+), so the deck had to end on (.+) = (.+)\. Pros run a deck in under 25 seconds\.$/],
    ["seat", /^Seat (\d+)$/], ["round", /^Round (\d+)$/], ["checkIn", /^Check-in after round (\d+)\.$/],
    ["itsWas", /^It's (.+) \(you said (.+)\)\.$/], ["keepFrom", /^Keep counting from (.+)\.$/], ["dvLock", /^🎓 Deviations learned: (\d+)\/(\d+)\. Tap to see them\.$/], ["dvLearned", /^Learned: (.+) ✓$/], ["ctPb", /^Practice \(All\): 10 right bets in a row \((\d+)\/10\)$/], ["scnAsk", /^New puzzle: running count (\S+), (\S+) decks left\. Your bet\?$/], ["scnCalc", /^(\S+) ÷ (\S+) decks left = TC (\S+) → bet \$(\d+) \((\d+)× the \$10 minimum\)\.$/], ["lock3b", /^🔒 Complete the count task in the Count tab and the deviations unlock: (\d+)\/3 done\.$/], ["ctRun", /^Count drill: 3 right in a row \((\d+)\/3\)$/], ["ctTc", /^True count & bet: 10 right in a row \((\d+)\/10\)$/], ["lock3", /^🔒 Complete the count task in the Count tab and the deviations unlock: (\d+)\/2 done\.$/], ["ctProg", /^Count task: (\d+)\/10 in a row$/], ["lock1", /^🔒 Bets and the count unlock when every hand is right: (\d+)\/(\d+)\.$/], ["lock2", /^🔒 The deviations unlock when every hand is right with the count: (\d+)\/(\d+)\.$/], ["wrongN", /^(\d+) wrong$/], ["nowStage", /^Now: (.+)$/], ["deckBest", /^Best ([\d.]+) s$/], ["wellStreak", /^Well done! (\d+) in a row! 🔥$/], ["hudStreak", /^Streak (\d+)$/], ["hudBest", /^Longest streak (\d+)$/], ["lbStreak", /^(\d+) correct in a row$/], ["lbTime", /^(\d+:\d\d) without a mistake$/],
    ["rcIs", /^Running count (\S+)$/], ["aboutLeft", /^About (.+) decks? left in the shoe\. True count\?$/],
    ["tcIs", /^TC is (.+) \(you said (.+)\)\.$/], ["tcBet", /^True count (\S+): your bet\?$/],
    ["betUnits", /^Bet (\d+) units? at TC (.+)\.$/], ["tcBadge", /^True count (\S+)$/],
    ["need", /^Nobody has qualified yet \(minimum: (.+)\)\.$/], ["minAppear", /^Minimum to appear: (.+)\.$/],
    ["lbBasic", /^(\d+)% · (\d+) decisions$/], ["lbDeck", /^(.+) s best · (\d+) correct runs$/], ["lbShoe", /^(.+) best shoe · (\d+) shoes?$/],
    ["lbErr", /^Couldn't load the leaderboard \((.+)\)\.$/], ["lbChips", /^(.+) · (\d+) casino rounds$/],
    ["youCorrect", /^ You: (\d+)\/(\d+) correct\.$/], ["chartTitle", /^(.+) vs (\S+): (.+)$/], ["chartHead", /^(.+) vs (\S+) → (.+)\. $/],
    ["net", /^Net result: (.+) units over (\d+) rounds \(flat 1-unit bets\)\.(?: Best 6-deck shoe: (.+) \((\d+) shoes?\)\.)?(?: With your own bets \(All\): (.+)\.)?$/],
    ["betAmt", /^Bet \$(.+)$/], ["shoeAmt", /^Shoe ([+−-]\$.+)$/], ["missed", /^ → (.+) · missed (\d+) of (\d+)$/],
    ["signFail2", /^Sign-in failed \((.+)\)\. Try again:$/], ["signFail", /^Sign-in failed \((.+)\)\.$/],
    ["savedDev", /^Saved on this device \(cloud: (.+)\)$/], ["synced", /^Synced to cloud · (.+)$/], ["cloudFail", /^Cloud save failed \((.+)\), kept on this device$/],
    ["decksLeft", /^(.+) decks left$/], ["decks", /^(.+) decks$/],
    ["hard", /^Hard (.+)$/], ["soft", /^Soft (.+)$/], ["pair", /^Pair (.+)$/]
  ];
  var EN_KEYS = ["Practice", "Chart", "Count", "Stats", "Sign out", "Sign in to save", "Guest", "← Home", "Hit", "Stand", "Double", "Split", "Surrender", "H Hit", "S Stand", "D Double", "P Split", "R Surrender", "Next round →", "Next →", "Continue →", "New deck →", "Got it", "Done", "Skip", "Count: on", "Count: off", "Totals: on", "Totals: off", "⛶ Full screen", "✕ Exit full screen", "Full screen (F)", "Show or hide hand totals", "Show or hide the running and true count", "Rules and how it works", "Loading…", "Dealing…", "Syncing…", "Synced to cloud", "Saved on this device", "Dealer", "You", "All", "Hard", "Soft", "Pairs", "Slow", "Med", "Fast", "Pro", "Deck speed", "Deck", "Table", "True count", "Running count", "Deviations", "Basic strategy", "Card counting", "Session", "Leaderboard", "Best shoe", "Mistakes", "Most missed", "ACCURACY", "BEST STREAK", "DECISIONS", "Reset stats", "Tap again to reset", "Stats reset.", "Hard totals", "Soft totals", "Deck count", "Table count", "Highlight my mistakes", "Hands you got wrong before", "Tap a cell to see why.", "Pick the basic-strategy move.", "Keys: H · S · D · P · R  ·  Space / Enter = next round", "Rules: dealer hits soft 17 (H17) · late surrender · double after split · any number of decks", "Shown", "Count hidden", "Take insurance", "No insurance", "Running count?", "running count", "true count", "Deck drill", "Table drill", "True count & bet", "6-deck shoe", "Illustrious 18 + Fab 4", "Shuffle! New 6-deck shoe, the count starts at 0.", "Shuffle! New shoe, count starts at 0.", "Shuffle! New shoe, the count starts again at 0.", "Place your bet for the next round.", "No mistakes recorded yet. Dealing random hands.", "Both have blackjack: push.", "Blackjack! Pays 3:2.", "Dealer blackjack.", "Dealer blackjack", "A natural 21 is paid at once, no decision needed.", "Soft 12: always hit.", "An ace counts as 1 or 11, so no card can bust you, and 12 is too weak to stand on.", "No card can bust you and 12 is too weak to stand on.", "Without surrender, hitting 16 against a strong card loses less than standing: standing only wins if the dealer busts.", " You can only double on your first two cards.", " Surrender is only allowed on your first two cards.", "Split aces get one card each (standard casino rule), so this hand stands automatically.", "Pair of Aces", "21 · split, not BJ", "Push", "Round over.", "Count hidden: keep the running count in your head.", "Count shown.", "Count hidden: keep it in your head.", "Totals hidden: add up your cards yourself. They show again when the round ends.", "Totals shown.", "Count each card: 2–6 = +1 · 7–9 = 0 · 10–A = −1.", "Use − / + (or arrow keys), then Check.", "Check", "Pause", "Count every card you see, including the dealer's hole card when it's turned.", "Paused. What's the running count right now?", "Positive count: more 2–6s have left the shoe than 10s and aces, so what remains is rich in high cards. That's when the player has the edge.", "Negative count: many 10s and aces are already gone, so the rest of the shoe favours the dealer. Bet the minimum.", "Close to zero: the shoe is roughly neutral, the house keeps its usual small edge.", "True count = running count ÷ decks left, rounded down.", "The same running count means more when fewer cards are left: +6 with 6 decks to go is a small surplus of high cards, +6 with 1 deck left is a big one. Dividing by the decks left turns it into a per-deck number you can bet on.", "Ramp: TC ≤ +1 → 1 · +2 → 2 · +3 → 4 · +4 → 6 · +5 or more → 8.", "Off the top the house has about a 0.5% edge (H17). Each +1 of true count moves roughly 0.5% to you, so around TC +1 the game is even and from +2 you're the favourite. You bet big only when you have the edge, and the minimum when you don't.", "Chips are in units (1 unit = your minimum bet).", "Bet ramp: TC +1 or less → 1× ($10, minimum) · +2 → 2× ($20) · +3 → 4× ($40) · +4 → 6× ($60) · +5 or more → 8× ($80). The house has about a 0.5% edge at TC 0, and every +1 of true count moves roughly 0.5% to you, so bet big only when the shoe is rich in 10s and aces.", "Basic strategy or deviation?", "Sign in to see and join the leaderboard.", "The leaderboard needs a connection.", "Guest mode · saved on this device. Sign in to keep it in the cloud.", "Your guest progress was added to your account.", "You're offline. Sign in when you have a connection.", "Opening Google sign-in…", "Sign-in was cancelled. Try again:", "Sign-in was cancelled.", "Your old stats were imported. Sign in to keep them in the cloud.", "Your old stats were imported.", "Offline · everything is saved", "No mistakes yet. Nice.", "Play some hands first.", "You're offline and the app isn't cached yet. You can still play: progress stays on this device.", "Couldn't load sign-in. You can still play: progress stays on this device.", "Why:", "Why", "Bust", "· Shoe", "(running count).", "Units", "Bet sizing", "Stop", "Bet", "Shoe", "· Streak", "· Run", "· Units", "Decisions", "Offline · progress saved on this device, uploads when you're back online", "Shuffle! New shoe.", "Shuffle! New 6-deck shoe.", "100 decisions", "5 correct deck runs", "1 shoe played in Practice · All", "You · dealer shows an ace", "The dealer offers insurance.", "Play without signing in", "Your stats are private and saved to your account. Works offline too.", "New shoe", "Count drill", "Start", "How it works", "Well done!", "Longest streak", "Longest count", "10 count checks", "Cards come one by one. Every 10–30 seconds I'll ask for the running count.", "Progress", "Soft hands vs low cards (2–6)", "Soft hands vs high cards (7–A)", "Hard hands vs low cards (2–6)", "Hard hands vs high cards (7–A)", "Pairs vs low cards (2–6)", "Pairs vs high cards (7–A)", "Step 1 of 3: basic strategy", "Step 2 of 3: basic strategy with the count", "Step 3 of 3: everything unlocked", "Answer every hand correctly once. Then bets and the count unlock, and after that the count-based deviations.", "Now the same with bets and the count: play every hand correctly in the real shoe (All). Then the deviations unlock.", "Bets, the count and the deviations are all unlocked.", "Tap a lesson to practise it.", "Unlocked: bets and the count!", "Unlocked: the count deviations!", "Sign in with Google", "Save your progress", "Sign in with Google so your progress is kept in the cloud, works on all your devices and gets you on the leaderboard. Your guest progress comes with you.", "Not now", "Updating…", "Hard hands", "Soft hands", "🔒 Unlocks with step 2: answer every hand right in Practice.", "🔒 Unlocks with step 3: answer every hand right with the count in Practice.", "Discards", "Like the app? Support its development", "Deck on the clock", "Count one deck as fast as you can. Tap the card (or press Space) for the next one; the clock runs from the first card.", "A full deck always adds up to 0, so 1–3 cards are secretly taken out first: the count you give at the end is the opposite of theirs.", "Tap the card or press Space for the next one.", "Lesson complete! 🎉", "Great job! You played every hand of this lesson right:", "Next lesson →", "Stay on this lesson", "That was the last lesson of this step!", "Count task complete! The deviations are unlocked. 🎉", "Count task (unlocks the deviations):", "You've mastered basic strategy! 🎉", "You played every hand right. Now let's perfect the count: that's what gives you the edge over the casino.", "Your task in the Count tab:", "To the Count tab →", "When you complete it, the deviations unlock.", "Practice stays open: from now on it deals from a real shoe, with bets and the count.", "Step 2 of 3: the count", "You've mastered basic strategy. Now perfect the count in the Count tab: when you complete the task, the deviations unlock. Practice stays open.", "🔒 Unlocks when you complete the count task: Count drill 3 right in a row and True count & bet 10 right in a row.", "From now on you bet in Practice too: before every round, set your bet from the count. I'll check every bet.", "How much should I bet?", "Round summary:", "✓ Play: every decision right.", "✗ Play: there was a mistake, see the hint above.", "From TC +2 you have the edge, so the bet goes up with the true count.", "At TC +1 or lower the house still has the edge, so bet the minimum.", "Puzzle", "🔒 Unlocks when you complete the count task: Count drill 3 right in a row, True count & bet 10 right in a row and 10 right bets in a row in Practice (All).", "Place a bet that matches the count: tap a chip to start the round.", "Your move: pick the basic-strategy play.", "Tap Next round to continue.", "Tap here to continue.", "Step 3 of 3: the deviations", "At certain true counts the best play differs from basic strategy. Every round in Practice (All) is a puzzle: play each deviation right above and below its index. Tap one to practise it.", "Mix all deviations", "Count task complete! 🎉", "Now the last step: the deviations. At certain true counts the best play differs from basic strategy, for example standing on 12 against a 3 from TC +2.", "Practice (All) gives you puzzles again: a true count and a hand. Decide whether basic strategy or the deviation applies. I explain every one.", "Let's go →", "Learn each deviation above and below its index.", "Show the list", "You've learned every deviation! 🎉", "Basic strategy, the count, bets and the Illustrious 18 + Fab 4: you've been through all of it. That's what professional counters play.", "Next: real shoes", "From now on Practice (All) deals from a real 6-deck shoe again: you keep the count yourself across the rounds, like in a casino.", "Let's play →", "We flip the odds. This time, the house loses.", "I'll teach you to play blackjack so that the edge is on your side, not the casino's. Let me show you around: it takes 20 seconds.", "Show me →", "Here you play hands. I check every decision and explain the right play.", "The whole basic strategy on one page. Peek when you need to, but try to play from memory.", "Card counting drills. They come into play once your basic strategy is solid.", "Your path in 3 steps: basic strategy → the count → deviations. Tap a lesson here to practise it.", "Your first hand is dealt!", "Look at your cards and the dealer's up card, then pick a move. If you get stuck, I'll help.", "Let's play!", "Show the tour again", "Your first decision, and it's right! After every move I show the right play and why.", "Your first decision! Not quite, but that's what practice is for: below you see the right play and why.", "The dealer had blackjack: no decision of yours could have changed this round.", "Surrender was right: here you'd lose more than half your bet on average by playing on, so giving up half is the cheaper choice.", "Splitting was right: two separate hands lose less (or win more) here than playing the pair as one. Over many rounds that's what counts.", "Doubling was right: from this spot you win more often than you lose, so doubling pays off over many hands. One lost double doesn't change that.", "Soft hands can't bust on one card, so the right play gets the most out of them. This time the dealer simply drew a better hand.", "Hitting a stiff against a strong dealer card busts often, but standing loses even more: with that up card the dealer makes 17 or better most of the time.", "Standing on a stiff against a weak dealer card is right: the dealer busts about 4 times in 10 here. This time they didn't.", "17 or more is a stand: hitting would bust too often. The dealer simply made a better hand.", "Taking a card was right: your total was too low to stand on. The cards just didn't fall your way this time.", "Even perfect basic strategy wins only about 43% of hands: the result comes over the long run, and the count turns it in your favour."];
  var DICT_FALLBACK = {}, ZIP = null;
  /* a pack gives its dictionary either as an object (English → text) or as a list in the order of EN_KEYS */
  function D() {
    var p = P(); if (!p) return DICT_FALLBACK;
    if (p.dict) return p.dict;
    if (!ZIP && p.d) { ZIP = {}; EN_KEYS.forEach(function (k, i) { if (p.d[i] != null && p.d[i] !== "") ZIP[k] = p.d[i]; }); if (p.dx) for (var x in p.dx) ZIP[x] = p.dx[x]; }
    return ZIP || DICT_FALLBACK;
  }
  window.CR_EN_KEYS = EN_KEYS;
  function verb(x) { var p = P(), k = String(x).toLowerCase(); return (p && p.verb && p.verb[k]) || x; }
  function hand(l) {
    var p = P(), h = p && p.hand; if (!h) return l;
    l = l.replace(/ \((\d+) cards\)$/, function (m, n) { return " (" + plural(+n, "cards", n) + ")"; }).replace(/ · 1 card$/, " · " + h.oneCard)
      .replace(/^Pair of Aces/, h.pairAces).replace(/^21 · split, not BJ/, h.splitNotBJ)
      .replace(/^Hard /, h.hard + " ").replace(/^Soft /, h.soft + " ").replace(/^Pair · /, h.pair + " · ").replace(/^Pair /, h.pair + " ").replace(/^Bust · /, h.bust + " · ");
    return h.fix ? h.fix(l) : l;   /* a pack can reorder the label (Spanish "16 duro", Chinese "硬16") */
  }
  function plural(n, noun, raw) { var p = P(); return p && p.pl ? p.pl(n, noun, raw != null ? String(raw) : String(n)) : (raw != null ? raw : n) + " " + noun; }
  function tpl(id, g) {
    var p = P(); if (!p || !p.p) return null;
    if (id === "net" && p.p.net1) return tpl("net1", g) + (g[3] ? " " + tpl("net2", [g[0], g[3], g[4]]) : "") + (g[5] ? " " + tpl("net3", [g[0], g[5]]) : "");
    var t = p.p[id]; if (t == null) return null;
    if (typeof t === "function") return t(g, TR);
    return t.replace(/\{N:([a-z]+):(\d)\}/g, function (m, noun, i) { var raw = String(g[+i]); return plural(parseFloat(raw.replace("−", "-").replace(",", ".")), noun, raw); })
      .replace(/\{([TVH]?)(\d)\}/g, function (m, f, i) { var x = g[+i]; if (x == null) return ""; return f === "T" ? TR(x) : f === "V" ? verb(x) : f === "H" ? hand(x) : x; });
  }
  function TR(s) {
    if (!s) return s;
    var d = D(); if (d[s]) return d[s];
    for (var i = 0; i < RX.length; i++) {
      var m = s.match(RX[i][1]); if (!m) continue;
      var out = tpl(RX[i][0], m); if (out != null) return out;
    }
    if (s.indexOf(" · ") > -1) { var parts = s.split(" · "), ch = false; parts = parts.map(function (x) { var y = x && TR(x); if (y !== x) ch = true; return y; }); if (ch) return parts.join(" · "); }
    return s;
  }
  function info(k, T) {
    var p = P(); if (!p || !p.info || !p.info[k]) return null;
    var x = p.info[k], o = { HL_T: p.tables.hl, RAMP_T: p.tables.ramp, DEV_T: T.DEV_T.replace("<th>Hand</th><th>Deviation</th><th>Otherwise</th>", p.tables.devHead) };
    return [x[0], x[1].replace(/\{(HL_T|RAMP_T|DEV_T)\}/g, function (m, k2) { return o[k2]; })];
  }
  window.CR = { lang: lang, langs: LANGS, tr: TR, why: why, reason: reason, info: info, pack: P };

  /* ================= live translation of the app page ================= */
  if (lang === "en" || !window.CR_DOM) return;
  var FIELD = { TEXTAREA: 1, INPUT: 1, SELECT: 1 };
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1, SELECT: 1, OPTION: 1, svg: 1 };
  function tText(n) {
    var v = n.nodeValue; if (!v || !/[A-Za-z]{2}/.test(v)) return;
    var pn = n.parentNode; if (!pn || SKIP[pn.nodeName] || (pn.closest && pn.closest(".notr, svg"))) return;
    var lead = v.match(/^\s*/)[0], trail = v.match(/\s*$/)[0], core = v.slice(lead.length, v.length - trail.length), d = D();
    var out = d[v] || (d[core] && lead + d[core] + trail);
    if (!out) { var t = TR(v); if (t !== v) out = t; else { t = TR(core); if (t !== core) out = lead + t + trail; } }
    if (out && out !== v) n.nodeValue = out;
  }
  function tAttr(e) { ["title", "aria-label", "placeholder"].forEach(function (a) { var v = e.getAttribute && e.getAttribute(a); if (v && /[A-Za-z]{2}/.test(v)) { var t = TR(v); if (t !== v) e.setAttribute(a, t); } }); }
  function walk(root) {
    if (root.nodeType === 3) return tText(root);
    if (root.nodeType !== 1 || (root.closest && root.closest(".notr"))) return;
    if (SKIP[root.nodeName]) { if (FIELD[root.nodeName]) tAttr(root); return; }   /* form fields: never their content, only placeholder and labels */
    tAttr(root);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT), n;
    while ((n = w.nextNode())) { if (n.nodeType === 3) tText(n); else if (!SKIP[n.nodeName] || FIELD[n.nodeName]) tAttr(n); }
  }
  function start() {
    if (!P()) return;
    walk(document.body);
    new MutationObserver(function (ms) {
      ms.forEach(function (m) { if (m.type === "characterData") tText(m.target); else if (m.type === "attributes") tAttr(m.target); else m.addedNodes.forEach(walk); });
    }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["title", "aria-label", "placeholder"] });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
