/* Casino Robber – builds the language folders of the landing page (/hu/, /de/, …) from index.html + lang/<code>.js.
   Each folder gets fully translated static HTML, so search engines index every language separately.
   Run after every change to index.html or to a pack's "landing" texts:
     npm i --no-save jsdom && node tools/build-langs.js
   Also refreshes the hreflang links of the root page and sitemap.xml. */
"use strict";
const fs = require("fs"), path = require("path");
const { JSDOM } = require("jsdom");
const ROOT = path.join(__dirname, ".."), SITE = "https://casinorobber.eu";
const LANGS = ["en", "hu", "de", "pl", "cs", "sk", "ro", "ru", "sr", "es", "pt", "zh", "zh-hant"];
const url = (l) => SITE + (l === "en" ? "/" : "/" + l + "/");
const hl = (l) => ({ sr: "sr-Cyrl", pt: "pt-BR", zh: "zh-Hans", "zh-hant": "zh-Hant" }[l] || l);
const src = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");

function pack(l) {
  const sandbox = { window: {} };
  new Function("window", fs.readFileSync(path.join(ROOT, "lang", l + ".js"), "utf8"))(sandbox.window);
  return sandbox.window.CR_PACK;
}
function heads(doc, l, title, desc) {
  const h = doc.head;
  doc.documentElement.lang = hl(l);
  /* take each old link out together with the line break written after it, otherwise every run adds empty lines */
  h.querySelectorAll('link[rel="alternate"][hreflang], link[rel="canonical"]').forEach((e) => { const n = e.nextSibling; if (n && n.nodeType === 3 && n.data.startsWith("\n")) n.data = n.data.slice(1); e.remove(); });
  const add = (attrs) => { const e = doc.createElement("link"); Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v)); h.appendChild(e); h.appendChild(doc.createTextNode("\n")); };
  add({ rel: "canonical", href: url(l) });
  LANGS.forEach((x) => add({ rel: "alternate", hreflang: hl(x), href: url(x) }));
  add({ rel: "alternate", hreflang: "x-default", href: url("en") });
  if (title) doc.title = title;
  const set = (sel, v) => { const e = h.querySelector(sel); if (e && v) e.setAttribute("content", v); };
  set('meta[name="description"]', desc); set('meta[property="og:description"]', desc);
  set('meta[property="og:title"]', title); set('meta[property="og:url"]', url(l));
  set('meta[property="og:image"]', SITE + "/shots/og-" + l + ".jpg");   /* share preview in the page's own language */
}
const plain = (html) => html.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

for (const l of LANGS) {
  const dom = new JSDOM(src), doc = dom.window.document;
  if (l === "en") { heads(doc, "en", null, null); fs.writeFileSync(path.join(ROOT, "index.html"), dom.serialize()); continue; }
  const L = pack(l).landing;
  doc.querySelectorAll("[data-t]").forEach((e) => { const v = L[e.dataset.t]; if (v == null) return; if (e.hasAttribute("data-html")) e.innerHTML = v; else e.textContent = v; });
  doc.querySelectorAll("img[data-alt]").forEach((i) => { const v = L[i.dataset.alt]; if (v) i.alt = "Casino Robber – " + plain(v); });   /* screenshots: the tab's name in the page's language */
  if (l === "hu") doc.querySelectorAll("img[data-shot], #heroimg").forEach((i) => { i.src = "/shots/hu-" + (i.dataset.shot || "practice") + ".webp"; });
  heads(doc, l, L.title, plain(L.lead || ""));
  fs.mkdirSync(path.join(ROOT, l), { recursive: true });
  fs.writeFileSync(path.join(ROOT, l, "index.html"), dom.serialize());
}
const today = new Date().toISOString().slice(0, 10);
const alts = LANGS.map((x) => `    <xhtml:link rel="alternate" hreflang="${hl(x)}" href="${url(x)}"/>`).join("\n") + `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${url("en")}"/>`;
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${LANGS.map((l) => `  <url>\n    <loc>${url(l)}</loc>\n    <lastmod>${today}</lastmod>\n${alts}\n  </url>`).join("\n")}
  <url><loc>${SITE}/privacy.html</loc><lastmod>${today}</lastmod></url>
</urlset>
`);
console.log("built:", LANGS.join(", "));
