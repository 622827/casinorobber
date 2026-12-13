# Casino Robber – casinorobber.eu

Blackjack basic strategy and Hi-Lo card counting trainer. Static site on GitHub Pages (`main` = live, custom domain via `CNAME`).

- `/` landing page (EN/HU), `/app/` the trainer, `/privacy.html`
- `app/hu.js` Hungarian language pack (whole-sentence explanations + live DOM translation)
- `install.js` "Install app" button + iPhone guide (`?install` opens it)
- `sw.js` offline support for the whole site (bump `VERSION` after changes)
- Firebase project `casinorobber` (Auth: Google; Firestore EU). `firestore.rules` is a copy of the published rules.
- Stats from the old csikoscsapat.hu page can be imported with `/app/#import=<base64 JSON>`.

## Releasing a change

After every change to the app, raise the build number in **both** `version.json` and `BUILD` in `app/index.html` (and `VERSION` in `sw.js`). Open apps check `/version.json` when they come back to the foreground and every 5 minutes, and reload themselves when the number is higher.

## Language pages (SEO)

The landing page exists once per language: `/` (English, x-default) and `/hu/`, `/de/`, `/pl/`, `/cs/`, `/sk/`, `/ro/`, `/ru/`, `/sr/`, `/es/`, `/pt/`, `/zh/`, `/zh-hant/` – fully translated static HTML with hreflang links, plus `sitemap.xml`. They are generated, never edited by hand: after any change to `index.html` or to a pack's `landing` texts run

    npm i --no-save jsdom && node tools/build-langs.js
