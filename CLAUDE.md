# Casino Robber – WEBOLDAL ÉS BÖNGÉSZŐS APP (casinorobber.eu) – átadó és munkarend

Ez a fájl a teljes átadó annak a chatnek, amelyik a **weboldalért és a böngészős appért** felel. 2026-12-13-án készült, amikor a munka két külön chatre vált szét. Mindent tartalmaz, ami a kódból nem olvasható ki. Ha valami itt és a kódban eltér, a kód az igaz: javítsd ezt a fájlt.

## 1. Ki a tulajdonos, és hogyan dolgozz vele

- A tulajdonos **Csikós Máté**. Nem programozó: mindent hétköznapi nyelven magyarázz, szakszó nélkül, vagy magyarázd meg a szakszót.
- **Magyarul, röviden, bevezető és ismétlés nélkül** válaszolj. Ha kell, rákérdez.
- Fájlt, dokumentumot csak akkor készíts, ha kifejezetten kéri.
- Ha egy feladat nagy vagy többféleképp érthető, **előbb kérdezz röviden**, utána dolgozz. Ha sok tokent visz, szólj előre.
- Ha nem értesz egyet, vagy van jobb megoldás, **mondd meg nyíltan**.
- „Nem tudom” helyett menj addig, amíg eredményt tudsz mutatni. Amit meg tudsz csinálni helyette, azt csináld meg te (Apps Script szerkesztés, futtatás, telepítés is), ne vele másoltass kódot.
- Stripe-ban és PayPalon semmit ne hozz létre vagy küldj el kifejezett megerősítés nélkül.
- Facebook-poszt, üzenetküldés, OAuth-engedély megadása: mindegyikhez külön, kifejezett igen kell.
- Gyakran telefonról ír, képernyőképpel. A képen látott hibát reprodukáld ugyanazon a méreten (az ő iPhone-ja 393×852).

## 2. Hatáskör – miért felel ez a chat, és miért NEM

**Ez a chat felel:**
- a `622827/casinorobber` repóért: a casinorobber.eu oldal és a böngészős app (`/app/`), ami telefonra is telepíthető (PWA);
- a `622827/casinorobber-hu` repóért: a casinorobber.hu domain, ami átirányít a casinorobber.eu/hu/ oldalra;
- a visszajelzés-emailért (Apps Script), a látogatottsági statisztikáért (Umami) és a Facebook-posztok előkészítéséért.

**Ez a chat NEM nyúl hozzá:**
- a `622827/casinorobber-steam` repóhoz. Az a **Steam-játék**, külön chat felel érte. Ne olvasd, ne írd, ne másolj belőle. Ha a tulajdonos a Steam-játékról kérdez, mondd meg, hogy az a másik chat dolga.
- a `622827/csikoscsapat` repóhoz (a csapat belső oldala, más projekt), hacsak a tulajdonos kifejezetten nem kéri.
- **A kampány (városok, kaszinók meghódítása, sztori, oktató, bolt) csak a Steam-játéké.** A weboldalra nem kerül. Ha a tulajdonos mégis ilyet kér ide, kérdezz vissza, mert ez tudatos döntés volt (2026-12-13).
- Későbbi App Store / Google Play mobil app: **nincs ennek a chatnek a hatáskörében**, amíg a tulajdonos külön nem dönt róla.

A két projekt közös eredetű (a Steam-játék ennek a kódnak a 2026-12-12-i állapotából ágazott le), de **azóta külön élnek**. Itt javított hiba nem kerül át automatikusan a játékba, és fordítva. Ha egy javítás a másiknak is kellhet, szólj a tulajdonosnak, hogy vigye át a másik chatbe.

## 3. Mi ez a termék

Ingyenes blackjack-tréner: alapstratégia és Hi-Lo lapszámolás. Statikus oldal GitHub Pagesen, build nincs. A `main` ág az éles oldal (feltöltés után 1–2 perc). Közvetlenül a `main`-re megy minden (a tulajdonos kérte, PR nem kell).

Felépítés:
- `/index.html` – nyitóoldal (angol), és nyelvenként generált másolata: `/hu/ /de/ /pl/ /cs/ /sk/ /ro/ /ru/ /sr/ /es/ /pt/ /zh/ /zh-hant/`.
- `/app/index.html` – **a teljes app egyetlen fájlban** (kb. 4400 sor: HTML + CSS + JS). Öt fül: Gyakorlás, Táblázat, Számolás, Kaszinó, Statisztika.
- `/i18n.js` + `/lang/<kód>.js` – fordítás 13 nyelvre (en az alap; hu, de, pl, cs, sk, ro, ru, sr, es, pt = brazil portugál, zh = egyszerűsített kínai, zh-hant = hagyományos kínai).
- `/en/index.html` csak átirányít a `/?lang=en` címre (az angol a főoldal), a `/404.html` minden nem létező címet a főoldalra küld.
- `/yt/` – rövid cím a YouTube-csatorna kitűzött kommentjeihez: az appra visz, `utm_source=youtube&utm_medium=comment` jelöléssel (Umami → UTM). Ne töröld, kint van a videók alatt.
- `/sw.js` – offline működés. `/version.json` – a futó appok ebből tudják, hogy frissíteni kell.
- `/stats.js` – Umami statisztika. `/install.js` – „Telepítés” gomb és iPhone-útmutató.
- `/img/` – a figurák kész, kicsi SVG-képei: `spade-<hangulat>.svg` (happy, cheer, think, sad, teach), `spade-<hangulat>-face.svg` (csak a fej, kis helyre), `vera.svg` (Vera arcképe). `/icons/` – appikon és böngésző-ikon: maszkos arany pikk (tulajdonos, 2026-12-31); a YouTube-csatorna képe továbbra is Spade. `spade-medal.svg` = Spade arca medálban (a nyitóoldal „kísérő” kártyája).
- `/shots/` – a nyitóoldal képernyőképei (`en-` és `hu-`, `practice|chart|count`, WebP) és a megosztási képek (`og-<kód>.jpg`).
- `/flags/` – zászlók (flag-icons, MIT licenc). `/tools/build-langs.js` – a nyelvi nyitóoldalak generálója.
- `firebase-config.json`, `firestore.rules` – Firebase projekt `casinorobber` (Google-belépés, Firestore EU). A szabályfájl a közzétett szabályok másolata.

## 4. Kiadási szertartás – MINDEN módosításnál

1. `app/index.html`: `var BUILD = N` eggyel nő.
2. `version.json`: `{"v":N}` ugyanarra.
3. `sw.js`: `cr-vN` ugyanarra.
4. Ha nyelvi fájl vagy `i18n.js` változott: az `i18n.js?v=…` számot **minden** HTML/JS fájlban emeld (jelenleg `v=53`). Ha a `deco/*.css` változott, a `?v=` számát is emeld (oldalak + `sw.js`), majd építsd újra a nyelvi oldalakat:
   `npm i --no-save jsdom && node tools/build-langs.js` (ha a jsdom máshol van telepítve: `NODE_PATH=<mappa>/node_modules node tools/build-langs.js`). Ez a `sitemap.xml` dátumait is átírja: vagy commitold, vagy `git checkout sitemap.xml`.
5. Szintaxis-ellenőrzés (teszt nincs, ez a minimum):
   `node -e 'const s=require("fs").readFileSync("app/index.html","utf8");const re=/<script>([\s\S]*?)<\/script>/g;let m;while(m=re.exec(s))new Function(m[1]);console.log("ok")'` és `node --check i18n.js lang/*.js` (fájlonként).
6. Feltöltés: `git pull -q --rebase && git -c push.negotiate=true push -q origin main`.
7. Pár perc múlva ellenőrizd, hogy a `https://casinorobber.eu/version.json` az új számot mutatja, és csak utána mondd, hogy él.

**Jelenlegi állapot (2026-12-31):** BUILD **131**, `cr-v131`, i18n `v=53`. Az ikonok hivatkozása `?v=3`: ha az ikon rajza változik, ezt a számot is emeld (oldalak, `manifest.json`, `install.js`).

A commit üzenet végére mindig kerüljön a `Co-Authored-By: Claude <modellnév> <noreply@anthropic.com>` sor és az aktuális munkamenet `Claude-Session:` sora.

## 5. Kötelező szabályok (a tulajdonos kérései)

- **Soha ne kerüljön a repóba** jelszó, token, bankszámlaszám, a tulajdonos email-címe. A repó nyilvános.
- **Minden új felületi szöveg mind a 13 nyelven** legyen meg, ugyanabban a kiadásban.
- **Szöveg nem lóghat ki és nem takarhat el semmit**, egyik nyelven és egyik képernyőméreten sem.
- **Spade magyaráz, Vera oszt – a Kaszinó fülön cserélődő osztókkal** (tulajdonos, 2026-12-30): a segítő mindenhol Spade (a YouTube-csatorna házigazdája: bordó zakó, fekete garbó, ász jelvény). A Kaszinóban 13 osztó váltja egymást (Vera és a Steam-játék 12 osztója), leüléskor és új cipőnél; Vera dupla eséllyel jön, a teremben minden asztalnál más áll, az első látogatáskor az 1. asztalnál Vera. A neveket egyik nyelven sem fordítjuk.
- **Figurák képei:** csak kész, svgo-val tisztított SVG kerülhet ide (`/img/dealers/`, `/img/bosses/`, `spade-*`, `vera`); a rajzoló kód (a tulajdonos gépén és a privát Steam-repóban) soha, mert ez a repó nyilvános. Új figurát ne rajzolj.
- **Játékosok az asztalnál (tulajdonos, 2026-12-30):** alak és fej nincs, csak a kezük az asztal szélén és a nevük az asztal mellett.
- **Stílus („deco”, a Steam-játék képére; tulajdonos, 2026-12-30):** éjkék háttér, vékony arany keretek levágott sarokkal, egyetlen arany fő gomb képernyőnként, mahagóni peremű smaragd posztó, Instrument Serif címek és fülek (cirill: Oranienbaum), vonalas ikonok emoji helyett. Az egész a `/deco/app.css`, `/deco/tabs.css` (app) és `/deco/landing.css` (nyitóoldal) rétegben él, a `<html class="deco">` kapcsolja; a régi bordó szabályok alatta megvannak. **A lapok sehol nem lehetnek kisebbek, mint a v120-ban** (a szemből rajzolt osztó csak ott jelenik meg, ahol ehhez van hely, különben kis arckép + név).
- **Magyar szóhasználat (tulajdonos, 2026-12-31):** angolul marad: running count, true count, hard, soft, split, blackjack, pit boss, és az öt lépés neve (Hit, Stand, Double, Split, Surrender) gombon, jelmagyarázatban, címkén; a magyarázó mondatokban magyar ige áll (kérj lapot, állj meg, duplázz, splittelj, add fel). Minden más magyar: a magában álló „count” → számolás, Shop → Bolt.
- **Cipő a Gyakorlás asztalán (tulajdonos, 2026-12-31):** jobb felül 6 paklis cipő (`#pshoe`, `drawShoe()`); a benne lévő lapok hossza a valóban hátralévő lapok száma, a sárga vonal a vágókártya, minden lap a cipő szájából indul (`--fx/--fy`), a keverés végén a pakli a cipőbe megy.
- **Kaszinóposzt (tulajdonos, 2026-12-31):** a posztó nyomata valódi kaszinóasztalt követ: arany „BLACKJACK PAYS 3 TO 2”, bordó biztosítás-szalag, krém osztószabály, pikk-kör-treff-káró, piros-arany körök a helyeken, halvány kártyajel-minta (`zPrint()`, `--felt-print`; a Gyakorlásban a `.arc` rajz). A felirat minden nyelven angol. Betűje: Cinzel (`CR Felt`, SIL OFL, `/deco/felt-700|900.woff2`), csak nagybetű és szám. A felirat a helyek lapjai közé számolódik (`A`, `B`), kis asztalon a kisebb sorok elmaradnak.
- **Be/ki kapcsolók (tulajdonos, 2026-12-31):** ami be- és kikapcsolható, az guruló zsetonos kapcsoló, nem „be/ki” feliratú gomb (`swSet()`, `.swt`): Gyakorlás Összeg és Számolás, Kaszinó Számolás, Táblázat Hibáim kiemelése. A felirat a „Count: on” fordításának kettőspont előtti része.
- **Lapméret (főszabály, 2026-12-12):** a Gyakorlásban a lapok telefonon nem lehetnek kisebbek kb. 59 px szélesnél (393×852-n most 81–87 px). Ha kell a hely, inkább gombokat tegyél át másik sorba.
- **Tétek:** minden tét valódi zsetonokból áll össze. A Gyakorlás tétválasztójában csak $10, $20, $50 van ($5 nincs, mert $10 a minimum tét; $100 nincs, mert a legnagyobb helyes tét $80 = 50+20+10; 2026-12-15), a Kaszinóban $10, $20, $50, $100, $200. **$5-ös zseton egyik tétválasztóban sincs** (tulajdonos, 2026-12-27): csak a fél összegek miatt létezik, vagyis a blackjack ($10-re $15) és a feladás kifizetésénél, meg a biztosításnál (a tét fele) jelenik meg. A borravaló gombja $5 marad. Soha ne legyen egyetlen „furcsa értékű” zseton.
- **Téthúzás (ramp) – a YouTube-videókkal egyezzen (tulajdonos, 2026-12-29):** $10 az egység. TC +1-ig $10 (1 egység), +2 → $20 (2), +3 → $40 (4), +4 → $60 (6), +5 vagy több → $80 (8); szórás 1–8. A tét a játékos előnyével arányosan nő (+2: kb. +0,5%, +3: +1%, +4: +1,5%, +5 és fölötte: +2%). A kódban egy helyen van (`RAMP`, `betFor`, `pBetFor` az `app/index.html`-ben). A Számolás fül ugyanez egységekben (gombok: 1, 2, 4, 6, 8).
- **Számolás-feladat:** 3 helyes válasz zsinórban kell; a „Leglassabb” sebességen adott válasz nem számít a feladatba és a ranglistába.
- **Lapszámolás-gyakorlat, bizonyítható eredmény (2026-12-31):** rossz válasznál az asztalon az utolsó kérdés óta jött összes lap látszik, alattuk a futó összeggel (`runLog()`, `RN.seg`); jó válasznál és folytatáskor is ott a „Számolj tovább innen”; takarásban (nyitott ablak, háttérben lévő app: `runHidden()`) nem jön lap; a feladatsorban a mostani sorozat áll, nem a legjobb.
- **Az appban (`/app/`) nem lehet nagyítani** (2026-12-15): viewport `maximum-scale=1, user-scalable=no`, `touch-action: pan-x pan-y` a `html`-en, és a fájl elején lévő szkript megfogja a csípést és a dupla koppintást. A nyitóoldalon marad a nagyítás.
- **Feliratkozás gomb (tulajdonos, 2026-12-28):** feltűnően csak magyarul kérünk feliratkozást, mert a videók magyarul szólnak: a nyitóoldal tetején lévő link és az app egyszeri kérése (`subAsk()`, az első ünneplő lapon, `localStorage cr_subask`, netkapcsolat nélkül nem) csak magyar; a nyitóoldal videós részében mind a 13 nyelven ott a gomb.
- **Időzített élesítés:** ha a tulajdonos azt mondja, csak adott időpontban menjen ki valami, addig csak helyben commitolj.
- Kétszer ne csinálj meg fizetős munkát: ha egy eredmény hiányzik, előbb keresd meg.

## 6. Hogyan működik a kód (amit nehéz kiolvasni)

**Fordítás (i18n):**
- Az app angolul van megírva; a `lang/<kód>.js` csomag mondatról mondatra fordít, és a kész oldalt élőben is átírja. Ami `.notr` osztályú elemben vagy `svg`-ben van, azt nem fordítja.
- A magyar csomag egy szótár: új mondatot a `    "Slowest": "Leglassabb",` sor után szúrj be. A többi csomagban a `dx: {` elejére.
- Az `es`, `pt`, `zh`, `zh-hant` csomagban (2026-12-13) minden szótári mondat a `dx`-ben van (a `d` lista üres); a `hand.fix` függvény rendezi át a kéznevet (pl. „16 duro”, „硬16”).
- A `zh-hant` a `zh` csomagból készült OpenCC-vel (`pip install opencc-python-reimplemented`, `s2twp` átalakítás), utána kézi javításokkal (帳號, 「」 idézőjel, 主畫面, Dock, 電子郵件, 營運, 追蹤, 造訪, Android). Új kínai mondatnál ugyanígy: előbb `zh`, abból `zh-hant`.
- Nyelvkód ↔ oldal nyelve (`HL` az `i18n.js`-ben és `hl` a `tools/build-langs.js`-ben): sr → sr-Cyrl, pt → pt-BR, zh → zh-Hans, zh-hant → zh-Hant. A böngésző nyelvéből a zh-TW/HK/MO a hagyományos, minden más kínai az egyszerűsített oldalt kapja.
- Megosztási előnézeti kép nyelvenként: `shots/og-<kód>.jpg` (1200×630). Új nyelvnél ezt is el kell készíteni, különben a megosztott link kép nélkül jelenik meg.
- Számokat tartalmazó mondatokhoz sablonok és reguláris kifejezések vannak az `i18n.js`-ben.
- A súgólapok szövege `p.info[k]`, benne `{HL_T|RAMP_T|DEV_T}` helyőrzők; a téthúzás táblázata csomagonként a `p.tables.ramp`.
- Nyelvválasztó: zászlós legördülő (`pickers()` az `i18n.js`-ben), a nyelv az URL `?lang=` paraméterébe is bekerül.

**Spade (segítő):** `mascot(hangulat, fej)` teszi ki a képet (`/img/spade-….svg`); minden hely ezt hívja: túra, lapok (`sheetMasc`), üzenetek (`msg`), várakozás közbeni segítő (`#mhint`), kör-összefoglaló (itt csak a fej). A méretre helyezett dobozok szövegét a `trNow()` előre lefordítja, különben az angol szöveg méretével számolnának.

**Osztó:** ahol van hely, szemből látszik a perem mögött (test + két kar külön képen; a kar osztáskor mozdul), a régi felülnézetes alak láthatatlanul megmarad, mert a borravaló, a szívek és a buborék ahhoz mér; ahol nincs hely, a felülnézetes alak és egy kis arckép látszik. Amikor megszólal (`zSay`), a buborékban a mostani osztó arcképe és neve van. A buborék (`#zbub`) az asztalon kívül van a kódban, mert az asztal levágná; a `zBubPlace()` olyan helyet keres neki, ahol nem takar lapot, zsetont, tétet és gombot.

**A figurák képeinek újragyártása:** a forrásfájlokat (`art.js`, `people.js`, `dealer.js`) egy böngészőlapba kell tölteni ebben a sorrendben; `CRArt._sp` adja a darabokat (`spadeWear`, `moodFace`, `spadeBrows`, `hand`, `acePin`), ebből áll össze a medál előtti mellkép (viewBox `-160 -146 320 384`, a medál közepe 0,92, sugara 138). Utána svgo, fájlonként egyedi azonosítókkal, és csak az eredmény kerül az `/img/` mappába. **Ikon (2026-12-31 óta maszkos pikk):** 180 px-től sugaras háttérrel, 96 px-től lefelé (és `icon.svg`, `favicon.ico`) nagyobb pikk, nagyobb szem, sugarak nélkül, lekerekítve; a maskable ikonon a pikk kisebb, hogy a biztonsági körben maradjon.

**Képernyőképek a nyitóoldalra:** 390×844-es ablak, kétszeres felbontás (780×1688), WebP 88-as minőség, angolul és magyarul; a Kaszinó fülről ne készüljön.

**Gyakorlás:** `sizeCards()` → `fitCw()` számolja a lapméretet (üres játékossort figyelmen kívül hagy, mérés előtt lezárja az animációkat). A tétválasztó: `pBetFor(tc)`, `PSTAKES`, `chipStack()`; a tét összerakása után „Deal”. **Új tétkérés előtt az osztó elpakol** (tulajdonos, 2026-12-27): az `askBet()` előbb a `clearTable()`-t hívja (lapok a dobó oldalra, zsetonok vissza hozzád), a tétválasztó csak üres asztalnál jelenik meg; közben a gombok helye megmarad, hogy semmi ne ugorjon. **A feladvány cipője valódi** (tulajdonos, 2026-12-27): a `scnFor(tc)` csak 6 paklinál reálisan elérhető RC + hátralévő pakli párt ad, a `scnShoe()` pedig pontosan ilyen maradék cipőt állít össze (a benne lévő lapok Hi-Lo összege = −RC), az osztó ebből húz; a beállított kéz lapjai is ebből jönnek (`scnPull`). Split animáció: `cardRects` + `flipFrom`.

**Alacsony képernyők:** `FLOW` = fekvő és legfeljebb 520 px magas; `SHORT` = álló, legfeljebb 520 px széles és 760 px magas. Ez utóbbiba nemcsak a kis telefonok tartoznak, hanem a tulajdonos iPhone-ja is, ha Safariban látszanak a sávok (kb. 393×660). Mindkettőben a `fitCw()` előre kiszámolja a két lapsor helyét (magasság − belső margók − összegek). `SHORT` alatt a fejléc, a fülek, a szűrők és a magyarázó doboz karcsúbb; 600 px alatt a fejléc egyetlen sor. A zár-jegyzet (`#locknote`) az első két szakaszban a szintfelmérő teszt és a következő feladat gombja, ezért **mindig látszania kell**; csak a harmadik szakasz puszta számlálója (`.passive`) hagyható el. Teszteld `unl:0`, `1` és `2` állapottal is, 320×568, 375×553, 360×640 és 393×660 méreten. Fekvő telefonon az osztó összege a lapok mellett áll. A Kaszinó teremtérképén a négy asztal egy sorban van, alattuk egyetlen folyosóval (`AYLOW`), és forgatáskor a `czFloor()` újrarajzolja. A valódi iPhone fekvő mérete a kamerasáv miatt kb. 734×350: ezen is tesztelj.

**Keverés-animáció** (`shuffleFx(asztal, utána)`; a YouTube-videók riffle keverése az app lapjaival, 1,9 mp, koppintásra kihagyható, csökkentett mozgásnál elmarad): az app megnyitásakor, a Gyakorlás igazi cipőjénél új cipőnél (feladványnál nem), a Számolás indításakor, a Kaszinóban leüléskor és új cipőnél. A Kaszinóban a vágókártya után a kör végén keverünk (`czAfter`), a tétek előtt. Fülváltás, új osztás, `zStop`, `cReset` leállítja (`shufStop`).

**Tétmagyarázat a Gyakorlásban (`askBet()`):** a tét megítélése a `PS.betFb`-ben van (`head`, `calc` = a kör saját számolása, `why` = az általános téthúzás). A „Miért:” dobozban elöl a `calc`, alatta a `why`. A „Tétek és a count” lecke (`showInfo("bets")`) magától megnyílik az első feladványnál, és újra **3 egymás utáni rossz tét** után (`S.ctask.pbMiss`, megnyitáskor nullázódik). Rossz tétnél a kör végi összefoglaló fejlécében ott a „Mekkora tétet rakjak?” link.

**Számolás fül:** `betFor(tc)` = 1, 2, 4, 6 vagy 8 egység (a közös `RAMP`-ból); a párgyakorlásnál a 10-es értékű lapok egy csoport.

**Kaszinó:** minden állapot a `Z` objektumban. `zSize()` számolja az asztal geometriáját (`Z.g`), `zPrint()` rajzolja a filc feliratait, a cipőt és a dobótálcát. A pit boss: `czHeat()` (a tétszórás és a nyeremény alapján 0–4 fokozat), `zBoss()` rajzolja, mindig az osztó mellett, a perem mögött áll (szemből rajzolt kép, nyugodt / gyanakvó arc, `/img/bosses/`), soha nem a filcen. Biztosítás: `zInsPlace/zInsTake/zInsPay`. A tét zsetononként adódik össze (`czSetBet`), törölni a „Clear” gombbal lehet. **Minden kör nulláról indul** (tulajdonos, 2026-12-22): a `czAfter` nullázza a saját helyek tétjét, leüléskor sincs előre feltett zseton. Az „Előző tét” gomb (`czRepeatBet`) a `Z.prev`-ből teszi vissza az előző kör alaptétjeit (duplázás, split, biztosítás nélkül) ugyanazokra a helyekre; felállás (`czStand`) és asztalelhagyás törli. A zseton csak osztáskor (`czDeal`) vonódik le, ezért a nullázás nem érinti az egyenleget. Asztalok: `.ztbl[data-t=N]`, 0-tól számozva. A Kaszinó mindenkinek nyitva van, aki a Gyakorlás mind a 280 kezét egyszer lejátszotta (`CASINO_OPEN`), a tulajdonosnak mindig.

**Statisztika:** kaszinónapló (`S.clog`, bejegyzés: `{d,c,i,o,h,m,t,fx}`), látogatásonként pénznem, az összesítés a látogatás napi árfolyamán (api.frankfurter.dev, EKB-adat), szerkeszthető bejegyzések, saját naptár.

**Mentés:** `localStorage` (`bj_stats_<felhasználó>`), belépve Firestore is. Vendég: `bj_stats_guest`.

## 7. Tesztelés (nincs tesztkészlet)

- Helyi szerver a repó gyökeréből: `python3 -m http.server 8790`.
- Playwrighttal: a `gstatic|googleapis|umami` kéréseket szakítsd meg. Töltsd fel előre: `localStorage.bj_stats_guest = {"v":1,"skip":1,"unl":2,"cats":{"hard":[0,0],"soft":[0,0],"pair":[0,0],"surr":[0,0]},"cells":{}}` és `cr_tour=1` (hiányos adat hibát dob, ez tesztműtermék). A `.sheet` elemeket rejtsd el. Fület JS-ből válts: `document.querySelector('#tabs [data-v=casino]').click()`.
- Mindig nézd meg képernyőképen: **393×852** (a tulajdonos telefonja), 375×667, 844×390 (fekvő) és 1440×900.
- Hosszú Playwright-futás 2 perc után megszakadhat: rövid ciklusokat írj.

## 8. Külső szolgáltatások

- **Visszajelzés-email:** az app a visszajelzést Firestore-ba írja, és elküldi egy Apps Script webalkalmazásnak (`FBK_MAIL` konstans az `app/index.html`-ben), ami emailt küld a tulajdonosnak (óránként legfeljebb 30). A szkript a tulajdonos Google-fiókjában van (script.google.com); a projektazonosítót az átadáskor az indító üzenetben kaptad meg, ide nem írjuk be, mert a repó nyilvános. Módosítás után új verziót kell telepíteni; ezt te csináld.
- **Umami** (cloud.umami.is, webhely: casinorobber.eu): látogatottság. Utolsó ismert adat (2026-12-09): 19 látogató / 24 óra, átlag 8 perc, főleg Facebookról.
- **Árfolyam:** api.frankfurter.dev.
- **Firebase** `casinorobber` projekt: Google-belépés, Firestore (EU).

## 9. Nyitott ügyek

1. **casinorobber.hu – HTTPS: lezárva (2026-12-17).** A tanúsítvány beakadt (a domain beállításakor a DNS még nem élt); a GitHub Pages beállításaiban a domain törlése és újraírása után azonnal kiállította (Let's Encrypt), az „Enforce HTTPS” be van kapcsolva. Minden változat (http, www) a https://casinorobber.hu-ra, onnan a casinorobber.eu/hu/-ra visz. Ha újra beakadna, ugyanez a javítás.
2. **Kaszinó tétkezelés: lezárva (v112, 2026-12-22).** Minden kör nulláról indul, „Előző tét” gombbal.
3. **Facebook-posztok:** egy promókép elkészült és átadtam (1080×1350). További posztfelületek keresését kérte; posztolni csak kifejezett engedéllyel lehet.
4. A `kampany` ág csak a régi munkamenet gépén létezett, a GitHubra nem került fel. Lezárt: a kampány a Steam-játékban él tovább.

## 10. Verziótörténet röviden (mi mikor került be)

v84 visszajelzés-email · v85–87 Számolás: gombok a filc alatt, „Leglassabb” sebesség, 3 zsinórban · v88–89 Kaszinó telefonon: takart lapok, olvasható összegzés, stabil asztalmagasság · v90 „Gyakorold →” gomb a kaszinó-összegzésben · v91–93, v98–99 kaszinónapló (pénznem, árfolyam, szerkesztés) · v94 párgyakorlás · v95 folyamatos split-animáció · v96 a tipp nem takarja a gombokat · v97 hibás „Nem egészen” javítva · v100 zászlós nyelvválasztó · v101–102 nagyobb lapok telefonon · v103 biztosítási zsetonok, pit boss az asztal mögött · v104 új kaszinóasztal · v105 fekvő nézet, Bust-felirat · v106 új téthúzás, zsetonokból rakott tét · v107 a tét számolása a „Miért:” dobozban, a tétlecke 3 rossz tét után újra megnyílik, link az összefoglalóban · v108 négy új nyelv: spanyol, brazil portugál, egyszerűsített és hagyományos kínai (app, nyitóoldalak, adatvédelem, telepítési útmutató, megosztási képek); a 7 régebbi nem magyar csomagból hiányzó 7 mondat pótolva · v109 a Gyakorlás tétválasztójából kikerült a $5-ös és a $100-as zseton · v110 az appban nem lehet nagyítani · v111 a /en/ cím és minden nem létező cím a főoldalra visz (nincs több 404) · v112 a Kaszinóban minden kör nulláról indul, „Előző tét” gomb a Törlés és az Osztás között · v113 Spade a segítő a maszkos kártyafigura helyett (app, nyitóoldal, ikonok, megosztási képek, 13 nyelv), Vera az osztó arcképpel a buborékban, $5-ös zseton kikerült a Kaszinó tétválasztójából, új képernyőképek WebP-ben · v114 fekvő telefon: a Kaszinó teremtérképe a teljes szélességet kitölti, a Gyakorlásban minden lap és gomb látszik · v115 nagyobb lapok a kis és alacsony képernyőkön (iPhone SE, Safari a sávokkal), splitnél is; a kezdők zár-jegyzete (szintfelmérő teszt) fekvő telefonon is látszik · v116 a Gyakorlásban az osztó elpakolja a lapokat, mielőtt új tétet kér; Spade üzenete telefonon nem szorul keskeny oszlopba · v117 a feladványok a kiírt countnak megfelelő cipőből osztanak; keverés-animáció (megnyitás, új cipő, Számolás indítása); a Kaszinó a tétek előtt kever, nem utánuk · v118 YouTube „Feliratkozás” gomb: a nyitóoldal videós részében (13 nyelv), magyarul a nyitóoldal tetején és az appban egyszer, az első ünneplő lapon. · v119 új téthúzás a YouTube-videók szerint (1, 2, 4, 6, 8 egység: $10–$80) a Gyakorlásban, a Számolásban, a leckékben és 13 nyelven; új Gyakorlás-képernyőképek; a `build-langs.js` többszöri futtatása már nem szúr üres sorokat; a Számolás négy gyakorlat-gombja és a tét-felirat keskeny és fekvő kijelzőn sem lóg ki; új magyar megosztási kép · v120 a ranglista sorai (döntés, futás, cipő, kör) mind a 13 nyelven lefordítva jelennek meg · v121 teljes stílusváltás a Steam-játék képére (app, nyitóoldal, adatvédelem, megosztási képek), 13 cserélődő osztó, szemből rajzolt pit boss, a játékosokból csak a kéz és a név, vonalas ikonok, az űrlapmezők szövege is lefordítva · v122 ha a címbetű (Instrument Serif) lassan vagy nem töltődik be, a telefon saját talpas betűje áll be azonos szélességre húzva (`CR Times`, `CR Serif` a `deco/*.css` elején), így nem csúszik össze a fülsor. · v123 a nyitóoldal „Mi jön még?” részéből kikerült a már működő Kaszinó mód. · v124 egységes magyar szóhasználat (lépésnevek angolul, minden más magyarul), 6 paklis cipő a Gyakorlás asztalán, a nyitóoldalon animált kérdések és nyelvválasztó, éles videókép, új magyar képernyőképek. · v125 a Kaszinó hibalistája kiírja, ha a hiba split utáni kézben történt (hányadik kéz, újabb pár), és nem vár el olyan splitet vagy duplázást, amire nincs zseton. · v126 a „no surrender” eltéréseket a `DEV[].nos` jelző azonosítja, nem a (lefordított) név: addig a nem angol nyelveken 15 és 16 a 10, illetve 16 a 9 ellen a helyes Surrender hibának számított (Kaszinó, Gyakorlás); az Eltérések gyakorlatban ezeknél nincs Surrender gomb. · v127 valódi kaszinóposzt mintájára nyomott asztal a Kaszinóban és a Gyakorlásban, zsetontartó, cipő és dobótálca részletesebb rajza. · v128 guruló zsetonos be/ki kapcsolók (Összeg, Számolás, Hibáim kiemelése), a Gyakorlás felső sora telefonon átrendezve, új képernyőképek a nyitóoldalon, iPaden fekve a nyitóoldal már nem görgethető oldalra. · v129 a biztosítás-szalag felirata a szalag közepén ül (Gyakorlás, Kaszinó). · v130 Lapszámolás: rossz válasznál lapról lapra látszik a számolás, súgó vagy másik app alatt megáll az osztás, jó válasz után is kiírja, honnan kell folytatni, a feladatsor a mostani sorozatot mutatja és nem vágja le a végét. · v131 a Gyakorlás szűrősávjában a kijelölés kitölti a teljes mezőt. Új appikon: maszkos arany pikk.
