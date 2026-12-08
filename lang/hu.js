/* Casino Robber – Magyar nyelvi csomag (betölti: /i18n.js) */
(function () {
  "use strict";
  function nm(u) { return u === 11 ? "ász" : u + ({ 2: "-es", 3: "-as", 4: "-es", 5: "-ös", 6: "-os", 7: "-es", 8: "-as", 9: "-es", 10: "-es" })[u]; }
  function nmn(u) { return u === 11 ? "A" : String(u); }
  var DBUST = { 2: 35, 3: 37, 4: 40, 5: 42, 6: 44, 7: 26, 8: 24, 9: 23, 10: 21, 11: 17 };
  function pBust(t) { return t < 12 ? 0 : Math.round(Math.min(13, t - 8) / 13 * 100); }

  function why(key, u) {
    var t = key[0], v = +key.slice(1);
    if (t === "P") return ({
      11: "Ászokat mindig splittelj. Két 11-ről induló kéz többet ér egy soft 12-nél.",
      10: "10-eseket soha ne splittelj. A 20 már nyerő kéz.",
      9: "9-eseket 2–9 ellen splittelj, kivéve a 7-est; 7, 10 és ász ellen állj meg. 7 ellen a 18-ad már veri az osztó valószínű 17-ét.",
      8: "8-asokat mindig splittelj. A hard 16 a legrosszabb kéz, két 8-ról induló kéz jobban jár.",
      7: "7-eseket 2–7 ellen splittelj, különben kérj lapot. 8-tól felfelé két 7-es túl gyenge a splithez.",
      6: "6-osokat 2–6 ellen splittelj (az osztó besokallós lapjai), különben kérj lapot.",
      5: "5-ösöket soha ne splittelj. Hard 10-ként játszd: 2–9 ellen duplázz, 10 és ász ellen kérj lapot.",
      4: "4-eseket csak 5–6 ellen splittelj (split utáni duplázással), különben kérj lapot.",
      3: "3-asokat 2–7 ellen splittelj, különben kérj lapot.",
      2: "2-eseket 2–7 ellen splittelj, különben kérj lapot."
    })[v];
    if (t === "S") return ({
      9: "Soft 20 (A,9): mindig állj meg.",
      8: "Soft 19 (A,8): csak 6-os ellen duplázz, különben állj meg. H17-nél a 6-os az osztó leggyengébb lapja.",
      7: "Soft 18 (A,7): 2–6 ellen duplázz, 7–8 ellen állj meg, 9, 10 és ász ellen kérj lapot. Erős lapok ellen a 18 többnyire veszít, és lapkéréssel nem sokallhatsz be.",
      6: "Soft 17 (A,6): 3–6 ellen duplázz, különben kérj lapot. Soft 17-en soha ne állj meg.",
      5: "Soft 16 (A,5): 4–6 ellen duplázz, különben kérj lapot.",
      4: "Soft 15 (A,4): 4–6 ellen duplázz, különben kérj lapot.",
      3: "Soft 14 (A,3): 5–6 ellen duplázz, különben kérj lapot.",
      2: "Soft 13 (A,2): 5–6 ellen duplázz, különben kérj lapot."
    })[v];
    if (v === 16) return "Hard 16: 9, 10 és ász ellen add fel. Különben 2–6 ellen állj meg, 7–8 ellen kérj lapot.";
    if (v === 15) return "Hard 15: 10 ellen add fel. Különben 2–6 ellen állj meg, 7, 8, 9 és ász ellen kérj lapot.";
    if (v >= 17) return "Hard 17 vagy több: mindig állj meg.";
    if (v >= 13) return "Hard 13–16: 2–6 ellen állj meg, hadd sokalljon be az osztó; 7-től felfelé kérj lapot.";
    if (v === 12) return "Hard 12: csak 4–6 ellen állj meg, 2, 3 és 7-től felfelé kérj lapot. 2–3 ellen az osztó túl ritkán sokall be.";
    if (v === 11) return "Hard 11: mindig duplázz.";
    if (v === 10) return "Hard 10: 2–9 ellen duplázz, 10 és ász ellen kérj lapot.";
    if (v === 9) return "Hard 9: 3–6 ellen duplázz, különben kérj lapot.";
    return "Hard 8 vagy kevesebb: mindig kérj lapot, nem sokallhatsz be.";
  }

  function reason(key, u) {
    var t = key[0], v = +key.slice(1), weak = u >= 2 && u <= 6, db = DBUST[u];
    if (t === "H") {
      if (v >= 17) return (v === 17 ? "A 17-re" : "Ilyen magas összegre") + " lapot kérve legalább " + pBust(v) + "%-ban besokallsz. Az összeged már veri vagy döntetlenre hozza az osztó legtöbb végeredményét, úgyhogy ne kockáztass.";
      if (v === 16 && u >= 9) return "A 16 " + nm(u) + " ellen nagyjából csak minden 4. leosztást nyeri meg: ha megállsz, veszítesz, amikor az osztó 17+-ot csinál, ha lapot kérsz, 62%-ban besokallsz. Átlagban a téted több mint felét buknád, így olcsóbb pontosan a felét feladni.";
      if (v === 15 && u === 10) return "10-es ellen a hard 15 átlagban valamivel több mint a tét felét veszíti, akár kérsz, akár megállsz, ezért a −0,5-ös feladás a legkisebb veszteség.";
      if (v >= 12 && v <= 16) {
        if (v === 12 && (u === 2 || u === 3)) return "12-nél csak egy 10-es értékű lap sokall be (31%). Az osztó " + nm(u) + " mellett csak kb. " + db + "%-ban sokall be, ez nem elég ahhoz, hogy megállj, ezért a lapkérés kicsit jobb.";
        if (weak) return "Az osztónak 17-ig kötelező lapot húznia, és " + nm(u) + " felfordított lappal kb. " + db + "%-ban besokall. Ha a " + v + "-re lapot kérsz, " + pBust(v) + "%-ban te sokallsz be. Hagyd, hogy az osztó vállalja a kockázatot.";
        return nm(u)[0].toUpperCase() + nm(u).slice(1) + " felfordított lappal az osztó általában 17–21 közé ér (csak kb. " + db + "%-ban sokall be). Ha " + v + "-en megállsz, csak akkor nyersz, ha az osztó besokall, ezért javítanod kell, még " + pBust(v) + "% besokallási kockázattal is.";
      }
      if (v === 11) return "Egyetlen lap sem sokall be, és 13-ból 4 lap (a 10-es értékűek) 21-et ad. A 11 a legerősebb duplázó kéz: ha a legjobb helyzetben dupla tétet teszel, hosszú távon többet keresel.";
      if (v === 10) return u <= 9 ? "Egy lap legtöbbször erős összeget (18–21) csinál a 10-ből, és nem sokallhatsz be. " + nm(u)[0].toUpperCase() + nm(u).slice(1) + " ellen te vagy az esélyes, úgyhogy tegyél be több pénzt." : "Még jó helyzetben vagy, de az osztó " + nm(u) + " lapja túl erős ahhoz, hogy dupla tétet kockáztass egyetlen lapra. Kérj lapot, és tartsd nyitva a lehetőségeidet.";
      if (v === 9) return weak && u >= 3 ? "A 9-cel kisebb az előnyöd, mint 10-zel vagy 11-gyel, ezért csak akkor éri meg duplázni, amikor az osztó a leggyengébb (3–6, kb. " + db + "%-ban besokall)." : "A 9 szerény kezdés. " + nm(u)[0].toUpperCase() + nm(u).slice(1) + " ellen a plusz tét nem hozza vissza az árát, úgyhogy csak kérj lapot.";
      return "Egyik lap sem sokall be, és ilyen alacsony összeg magában szinte sosem nyer. Mindig kérj lapot.";
    }
    if (t === "S") {
      var ace = " Az ász 1-et vagy 11-et ér, így egy soft kéz egy lappal nem sokallhat be.";
      if (v === 9) return "A soft 20 a leosztások nagy többségét megnyeri. Bármilyen változtatás csak ront rajta.";
      if (v === 8) return u === 6 ? "A 19 már erős, de H17-nél a 6-os az osztó leggyengébb lapja (kb. 44%-ban besokall). Itt a duplázás egy kicsivel többet hoz, mint a megállás." : "A soft 19 " + nm(u) + " ellen nyerő kéz. A duplázás egy szinte biztos nyerést cserélne kockázatosabbra.";
      if (v === 7) {
        if (weak) return "Gyenge osztó ellen (kb. " + db + "%-ban besokall) több pénzt akarsz az asztalon, és a soft 18 biztonságosan kérhet lapot." + ace;
        if (u <= 8) return "7-es ellen az osztó legvalószínűbb végeredménye 17, amit a 18-ad megver. 8-as ellen legtöbbször 18, az döntetlen. Itt a megállás a legjobb.";
        return nm(u)[0].toUpperCase() + nm(u).slice(1) + " ellen az osztó gyakran 19–20-ra ér, így a 18 esélytelenebb. Lapkéréssel nem sokallhatsz be, úgyhogy próbálj javítani." + ace;
      }
      if (v === 6) return "Soft 17-en megállva sosem nyerhetsz egy olyan osztó ellen, aki végigér (mindig 17+-on áll meg). " + (u >= 3 && u <= 6 ? "A gyenge " + nm(u) + " ellen a duplázás kihasználja az osztó magas besokallási arányát (kb. " + db + "%)." : "Ezért kérj lapot, hogy javíts.") + ace;
      return "A soft " + (11 + v) + " túl gyenge a megálláshoz." + ((v >= 4 ? u >= 4 && u <= 6 : u >= 5 && u <= 6) ? " " + nm(u)[0].toUpperCase() + nm(u).slice(1) + " ellen az osztó kb. " + db + "%-ban besokall, így a duplázás többet hoz." : " " + nm(u)[0].toUpperCase() + nm(u).slice(1) + " ellen a duplázás nem éri meg, úgyhogy csak kérj lapot.") + ace;
    }
    if (v === 11) return "Együtt az ászok csak 2-t vagy soft 12-t érnek. Ha splitteled, mindkét ász 11-ről indul: kb. 31%-ban a következő lap 10-es értékű, és megvan a 21.";
    if (v === 10) return "A 20 a leosztások nagy többségét megnyeri. A split egy nyerő kézből két átlagosat csinálna.";
    if (v === 9) return u === 7 ? "7-es mellett az osztó legvalószínűbb végeredménye 17, és a 18-ad ezt már veri. Ne kockáztass második tétet." : u >= 10 ? nm(u)[0].toUpperCase() + nm(u).slice(1) + " ellen mindkét 9-ről induló új kéz esélytelenebb lenne. A split dupla pénzt tenne egy gyenge helyzetbe, ezért állj meg 18-on." : "A 18 " + nm(u) + " ellen csak átlagos. Két 9-ről induló kéz összesen többet nyer, mint egy 18.";
    if (v === 8) return "A 16 a legrosszabb összeg a blackjackben. Két 8-ról induló kézből még lehet 18–19. Erős lapok ellen is kevesebbet veszítesz splittel, mint a 16 kijátszásával.";
    if (v === 7) return u <= 7 ? "A 14 gyenge, de " + nm(u) + " ellen két 7-ről induló kéz jobban jár, mert az osztó gyakran besokall vagy alacsonyan áll meg." : "Az erős " + nm(u) + " ellen két 7-es két gyenge kéz lenne. Inkább kérj lapot a 14-re.";
    if (v === 6) return u <= 6 ? "A hard 12 gyenge kéz. A gyenge " + nm(u) + " ellen (kb. " + db + "%-ban besokall) a split két jó helyzetű kezet ad." : "Az erős " + nm(u) + " ellen a split csak megduplázza a pénzt gyenge kezeken. Játszd a 12-t normálisan (lapkérés).";
    if (v === 5) return "Két 5-ös 10, az egyik legjobb duplázó kéz. Ha splitteled, két gyenge, 5-ről induló kezet kapsz.";
    if (v === 4) return u === 5 || u === 6 ? "A 8 gyenge kéz. Az osztó leggyengébb lapjai ellen, split utáni duplázással két 4-ről induló kéz valamivel többet ér." : "A 8 nem sokallhat be, úgyhogy csak kérj lapot. A 4-esek splitje csak 5-ös vagy 6-os ellen éri meg.";
    return u <= 7 ? "A " + (2 * v) + " gyenge összeg. " + nm(u)[0].toUpperCase() + nm(u).slice(1) + " ellen, split utáni duplázással két kis kéz többet nyer, mint egy." : "Az erős " + nm(u) + " ellen a split csak dupla pénzt tesz két gyenge kézbe. Inkább kérj lapot.";
  }

  var DEV = [
    ["Biztosítás", "A biztosítás 2:1-et fizet, ezért akkor fair, ha a maradék lapok harmada 10-es. TC +3-tól van elég 10-es; alatta pénzt veszít."],
    ["16 vs 10 (feladás nélkül)", "Pozitív számolásnál a következő lap nagyobb eséllyel 10-es, ami besokallna, és az osztó 10-ese is gyakrabban sokall be. TC 0-tól a megállás jobb a lapkérésnél. (Ha feladhatsz, add fel.)"],
    ["15 vs 10 (feladás nélkül)", "TC +4-nél a cipő annyira tele van 10-esekkel, hogy a 15-re kért lap túl gyakran sokall be; jobb megállni és az osztó besokallásában bízni."],
    ["10,10 vs 5", "Normál esetben a 20 túl jó ahhoz, hogy szétbontsd. TC +5-nél az osztó 5-öse nagyon gyakran besokall, és minden 10-es valószínűleg újabb magas lapot kap, így két tét többet ér egynél."],
    ["10,10 vs 6", "Ugyanaz, mint 5-ös ellen: TC +4-nél az osztó 6-osa olyan gyakran sokall be, hogy két 10-ről induló kéz többet hoz egy 20-nál."],
    ["10 vs 10", "Magas számolásnál nagyobb eséllyel jön 10-es a duplázásodra (20), így TC +4-től a 10 elleni duplázás nyereséges."],
    ["12 vs 3", "Több 10-es a cipőben = nagyobb esély, hogy a 12-d besokall, és nagyobb esély, hogy az osztó besokall. TC +2-től állj meg."],
    ["12 vs 2", "Az osztó 2-ese ritkábban sokall be, mint a 3-as, ezért magasabb számolás (TC +3) kell, mire a 12-n megállás megéri."],
    ["11 vs A (H17)", "H17-nél az alapjáték a duplázás. Csak egyértelműen negatív számolásnál (−1 alatt), kevés 10-essel túl gyenge a duplázás, ilyenkor kérj lapot."],
    ["9 vs 2", "A 9 duplázása 2-es ellen határeset. Egy enyhén pozitív számolás (TC +1) elég 10-est ad ahhoz, hogy megérje."],
    ["10 vs A (H17)", "TC +3-nál a duplázásod valószínűleg 20 lesz, és H17-nél az ász gyengébb. Ilyenkor a duplázás jobb a lapkérésnél."],
    ["9 vs 7", "7-es ellen gazdag cipő (TC +3) kell ahhoz, hogy a 9 egylapos duplázása többet érjen a szabad lapkérésnél."],
    ["16 vs 9 (feladás nélkül)", "Csak nagyon magas számolásnál (TC +5) nagyobb a 16-ra kért lap besokallási kockázata, mint az osztó erős 9-ese."],
    ["13 vs 2", "Az alapstratégia megáll. Ha a számolás −1 alá esik, kevés 10-es maradt, így a 13-ra kért lap ritkán sokall be, és az osztó is ritkán: kérj lapot."],
    ["12 vs 4", "A 12 vs 4 megállás szoros. Negatív számolásnál (kevesebb 10-es) biztonságosabb lapot kérni, és az osztó is ritkábban sokall be, ezért 0 alatt kérj lapot."],
    ["12 vs 5", "Az 5-ös elég gyenge ahhoz, hogy TC −2-ig megállj. Csak ha a cipő nagyon kevés 10-est tartalmaz, akkor kérj lapot."],
    ["12 vs 6", "Mint a 12 vs 5, de a lapkérésre váltás TC −1-nél jön."],
    ["13 vs 3", "Alapból állj meg; csak egyértelműen negatív számolás (−2 alatt) teszi jobbá a lapkérést 13-ra."],
    ["14 vs 10", "Fab 4 feladás: TC +3-nál a 14-re kért lap túl gyakran sokall be, a megállás pedig veszít az osztó 10-ese ellen, így a fél tét feladása a legolcsóbb."],
    ["15 vs 9", "Fab 4 feladás: TC +2-től a 15-öd 9-es ellen átlagban több mint fél tétet veszít, ezért add fel."],
    ["15 vs 10", "Fab 4 feladás: TC 0-tól felfelé add fel; negatív számolásnál kevesebb a 10-es, így a 15-re kért lap is elég jó."]
  ];
  var NAME = { H: "Lap", S: "Megáll", D: "Dupla", P: "Split", R: "Feladás" };
  var DNAME = { H: "Lap", S: "Megáll", D: "Dupla", P: "Split", R: "Feladás", Y: "Biztosítás", N: "Nincs biztosítás" };
  var VERB = { "lap": "kérj lapot", "megáll": "állj meg", "dupla": "duplázz", "split": "splittelj", "feladás": "add fel", "biztosítás": "köss biztosítást", "nincs biztosítás": "ne köss biztosítást" };

  var DICT = {
    "Practice": "Gyakorlás",
    "Chart": "Táblázat",
    "Count": "Számolás",
    "Stats": "Statisztika",
    "Sign out": "Kilépés",
    "Sign in to save": "Belépés a mentéshez",
    "Guest": "Vendég",
    "← Home": "← Kezdőlap",
    "Casino Robber home": "Casino Robber kezdőlap",
    "Hit": "Lap",
    "Stand": "Megáll",
    "Double": "Dupla",
    "Split": "Split",
    "Surrender": "Feladás",
    "H Hit": "H Lap",
    "S Stand": "S Megáll",
    "D Double": "D Dupla",
    "P Split": "P Split",
    "R Surrender": "R Feladás",
    "Next round →": "Következő kör →",
    "Next →": "Tovább →",
    "Continue →": "Folytatás →",
    "New deck →": "Új pakli →",
    "Got it": "Értem",
    "Done": "Kész",
    "Skip": "Kihagyás",
    "Count: on": "Count: be",
    "Count: off": "Count: ki",
    "Totals: on": "Összeg: be",
    "Totals: off": "Összeg: ki",
    "⛶ Full screen": "⛶ Teljes képernyő",
    "✕ Exit full screen": "✕ Kilépés a teljes képernyőből",
    "Full screen (F)": "Teljes képernyő (F)",
    "Show or hide hand totals": "Kezek összegének mutatása vagy elrejtése",
    "Show or hide the running and true count": "A running és a true count mutatása vagy elrejtése",
    "Rules and how it works": "Szabályok és működés",
    "Loading…": "Betöltés…",
    "Dealing…": "Osztás…",
    "Syncing…": "Szinkronizálás…",
    "Synced to cloud": "Mentve a felhőbe",
    "Saved on this device": "Mentve ezen az eszközön",
    "Dealer": "Osztó",
    "You": "Te",
    "All": "Mind",
    "Hard": "Hard",
    "Soft": "Soft",
    "Pairs": "Párok",
    "Slow": "Lassú",
    "Med": "Közepes",
    "Fast": "Gyors",
    "Pro": "Profi",
    "Deck speed": "Pakli sebessége",
    "Deck": "Pakli",
    "Table": "Asztal",
    "True count": "True count (TC)",
    "Running count": "Running count (RC)",
    "Deviations": "Eltérések",
    "Basic strategy": "Alapstratégia",
    "Card counting": "Lapszámolás",
    "Session": "Menet",
    "Leaderboard": "Ranglista",
    "Best shoe": "Legjobb cipő",
    "Mistakes": "Hibák",
    "Most missed": "Legtöbbet hibázott",
    "ACCURACY": "PONTOSSÁG",
    "BEST STREAK": "LEGJOBB SOROZAT",
    "DECISIONS": "DÖNTÉSEK",
    "Reset stats": "Statisztika törlése",
    "Tap again to reset": "Koppints újra a törléshez",
    "Stats reset.": "Statisztika törölve.",
    "Hard totals": "Hard kezek",
    "Soft totals": "Soft kezek",
    "Deck count": "Pakli számolás",
    "Table count": "Asztal számolás",
    "Highlight my mistakes": "Hibáim kiemelése",
    "Hands you got wrong before": "Kezek, amiket korábban elrontottál",
    "Tap a cell to see why.": "Koppints egy cellára, hogy lásd, miért.",
    "Learn perfect basic strategy": "Tanuld meg a tökéletes alapstratégiát",
    "Pick the basic-strategy move.": "Válaszd az alapstratégia szerinti lépést.",
    "Keys: H · S · D · P · R  ·  Space / Enter = next round": "Billentyűk: H · S · D · P · R  ·  Szóköz / Enter = következő kör",
    "Rules: dealer hits soft 17 (H17) · late surrender · double after split · any number of decks": "Szabályok: az osztó soft 17-en lapot húz (H17) · késői feladás · split utáni duplázás · bármennyi pakli",
    "Your stats are private and saved to your account. Works offline too.": "A statisztikád privát, a fiókodba mentjük. Offline is működik.",
    "Sign in with Google": "Belépés Google-lel",
    "Play without signing in": "Játék belépés nélkül",
    "Shown": "Látszik",
    "Count hidden": "Számolás elrejtve",
    "Take insurance": "Biztosítás",
    "No insurance": "Nincs biztosítás",
    "Running count?": "Running count?",
    "running count": "running count",
    "true count": "true count",
    "Deck drill": "Pakli gyakorlat",
    "Table drill": "Asztal gyakorlat",
    "True count & bet": "True count és tét",
    "6-deck shoe": "6 paklis cipő",
    "Illustrious 18 + Fab 4": "Illustrious 18 + Fab 4",
    "Shuffle! New 6-deck shoe, the count starts at 0.": "Keverés! Új 6 paklis cipő, a számolás 0-ról indul.",
    "Shuffle! New shoe, count starts at 0.": "Keverés! Új cipő, a számolás 0-ról indul.",
    "Shuffle! New shoe, the count starts again at 0.": "Keverés! Új cipő, a számolás újra 0-ról indul.",
    "Place your bet for the next round.": "Tedd meg a tétet a következő körre.",
    "No mistakes recorded yet. Dealing random hands.": "Még nincs rögzített hibád. Véletlen kezeket osztok.",
    "Both have blackjack: push.": "Mindkettőtöknek blackjack: döntetlen.",
    "Blackjack! Pays 3:2.": "Blackjack! 3:2-t fizet.",
    "Dealer blackjack.": "Az osztónak blackjackje van.",
    "Dealer blackjack": "Osztói blackjack",
    "A natural 21 is paid at once, no decision needed.": "A natúr 21-et azonnal kifizetik, nincs mit dönteni.",
    "Soft 12: always hit.": "Soft 12: mindig kérj lapot.",
    "An ace counts as 1 or 11, so no card can bust you, and 12 is too weak to stand on.": "Az ász 1-et vagy 11-et ér, így egy lap sem sokall be, a 12 pedig túl gyenge a megálláshoz.",
    "No card can bust you and 12 is too weak to stand on.": "Egy lap sem sokall be, a 12 pedig túl gyenge a megálláshoz.",
    "Without surrender, hitting 16 against a strong card loses less than standing: standing only wins if the dealer busts.": "Feladás nélkül a 16-ra kért lap erős lap ellen kevesebbet veszít a megállásnál: megállva csak akkor nyersz, ha az osztó besokall.",
    " You can only double on your first two cards.": " Duplázni csak az első két lapodra lehet.",
    " Surrender is only allowed on your first two cards.": " Feladni csak az első két lapnál lehet.",
    "Split aces get one card each (standard casino rule), so this hand stands automatically.": "A splittelt ászok egy-egy lapot kapnak (szokásos kaszinószabály), így ez a kéz automatikusan megáll.",
    "Pair of Aces": "Ász pár",
    "21 · split, not BJ": "21 · split, nem BJ",
    "Push": "Döntetlen",
    "Round over.": "Vége a körnek.",
    "Count hidden: keep the running count in your head.": "Számolás elrejtve: tartsd fejben a running countot.",
    "Count shown.": "Számolás látszik.",
    "Count hidden: keep it in your head.": "Számolás elrejtve: tartsd fejben.",
    "Totals hidden: add up your cards yourself. They show again when the round ends.": "Összegek elrejtve: add össze magad a lapjaid. A kör végén újra látszanak.",
    "Totals shown.": "Összegek látszanak.",
    "Count each card: 2–6 = +1 · 7–9 = 0 · 10–A = −1.": "Számolj minden lapot: 2–6 = +1 · 7–9 = 0 · 10–A = −1.",
    "Use − / + (or arrow keys), then Check.": "Használd a − / + gombot (vagy a nyilakat), aztán Ellenőrzés.",
    "Check": "Ellenőrzés",
    "Pause": "Szünet",
    "Count every card you see, including the dealer's hole card when it's turned.": "Számolj minden lapot, amit látsz, az osztó rejtett lapját is, amikor felfordítják.",
    "Paused. What's the running count right now?": "Szünet. Mennyi most a running count?",
    "Positive count: more 2–6s have left the shoe than 10s and aces, so what remains is rich in high cards. That's when the player has the edge.": "Pozitív számolás: több 2–6 ment ki a cipőből, mint 10-es és ász, így a maradék tele van nagy lapokkal. Ilyenkor a játékosé az előny.",
    "Negative count: many 10s and aces are already gone, so the rest of the shoe favours the dealer. Bet the minimum.": "Negatív számolás: sok 10-es és ász már kiment, így a cipő maradéka az osztónak kedvez. Tégy minimumot.",
    "Close to zero: the shoe is roughly neutral, the house keeps its usual small edge.": "Nulla körül: a cipő nagyjából semleges, a háznak megmarad a szokásos kis előnye.",
    "True count = running count ÷ decks left, rounded down.": "True count = running count ÷ hátralévő paklik, lefelé kerekítve.",
    "The same running count means more when fewer cards are left: +6 with 6 decks to go is a small surplus of high cards, +6 with 1 deck left is a big one. Dividing by the decks left turns it into a per-deck number you can bet on.": "Ugyanaz a running count többet jelent, ha kevesebb lap maradt: +6 hat hátralévő paklinál kis többlet nagy lapokból, +6 egy paklinál nagy. A hátralévő paklikkal osztva paklinkénti számot kapsz, amire tétet tehetsz.",
    "Ramp: TC ≤ +1 → 1 · +2 → 2 · +3 → 4 · +4 → 6 · +5 or more → 8.": "Téthúzás: TC ≤ +1 → 1 · +2 → 2 · +3 → 4 · +4 → 6 · +5 vagy több → 8.",
    "Off the top the house has about a 0.5% edge (H17). Each +1 of true count moves roughly 0.5% to you, so around TC +1 the game is even and from +2 you're the favourite. You bet big only when you have the edge, and the minimum when you don't.": "Induláskor a háznak kb. 0,5% előnye van (H17). A true count minden +1-e nagyjából 0,5%-ot tol feléd, így TC +1 körül kiegyenlített a játék, +2-től te vagy az esélyes. Csak akkor tégy nagyot, ha nálad az előny, különben a minimumot.",
    "Chips are in units (1 unit = your minimum bet).": "A zsetonok egységben vannak (1 egység = a minimális téted).",
    "Bet ramp: TC +1 or less → 1× ($5, minimum) · +2 → 2× ($10) · +3 → 4× ($20) · +4 → 10× ($50) · +5 or more → 20× ($100). The house has about a 0.5% edge at TC 0, and every +1 of true count moves roughly 0.5% to you, so bet big only when the shoe is rich in 10s and aces.": "Téthúzás: TC +1 vagy kevesebb → 1× ($5, minimum) · +2 → 2× ($10) · +3 → 4× ($20) · +4 → 10× ($50) · +5 vagy több → 20× ($100). TC 0-nál a háznak kb. 0,5% előnye van, és a true count minden +1-e nagyjából 0,5%-ot tol feléd, ezért csak akkor tégy nagyot, ha a cipő tele van 10-esekkel és ászokkal.",
    "Basic strategy or deviation?": "Alapstratégia vagy eltérés?",
    "Sign in to see and join the leaderboard.": "Lépj be, hogy lásd a ranglistát és felkerülj rá.",
    "The leaderboard needs a connection.": "A ranglistához internet kell.",
    "Guest mode · saved on this device. Sign in to keep it in the cloud.": "Vendég mód · ezen az eszközön mentve. Lépj be, hogy a felhőben is megmaradjon.",
    "Your guest progress was added to your account.": "A vendégként elért eredményeid hozzáadtuk a fiókodhoz.",
    "You're offline. Sign in when you have a connection.": "Nincs internet. Lépj be, ha lesz kapcsolat.",
    "Opening Google sign-in…": "Google belépés megnyitása…",
    "Sign-in was cancelled. Try again:": "A belépés megszakadt. Próbáld újra:",
    "Sign-in was cancelled.": "A belépés megszakadt.",
    "Your old stats were imported. Sign in to keep them in the cloud.": "A régi statisztikáid átkerültek. Lépj be, hogy a felhőben is megmaradjanak.",
    "Your old stats were imported.": "A régi statisztikáid átkerültek.",
    "Offline · everything is saved": "Offline · minden mentve",
    "No mistakes yet. Nice.": "Még nincs hibád. Szép.",
    "Play some hands first.": "Előbb játssz néhány kezet.",
    "You're offline and the app isn't cached yet. You can still play: progress stays on this device.": "Nincs internet, és az app még nincs elmentve. Így is játszhatsz: az eredmény ezen az eszközön marad.",
    "Couldn't load sign-in. You can still play: progress stays on this device.": "Nem sikerült betölteni a belépést. Így is játszhatsz: az eredmény ezen az eszközön marad.",
    "Install app": "App telepítése",
    "Language": "Nyelv",
    "Why:": "Miért:",
    "Why": "Miért",
    "Bust": "Besokallt",
    "· Shoe": "· Cipő",
    "(running count).": "(running count).",
    "Keys: H · S · D · P · R · Space / Enter = next round": "Billentyűk: H · S · D · P · R · Szóköz / Enter = következő kör",
    "Units": "Egység",
    "Bet sizing": "Tétméretezés",
    "Stop": "Stop", "You · dealer shows an ace": "Te · az osztó ászt mutat", "The dealer offers insurance.": "Az osztó biztosítást ajánl.",
    "Bet": "Tét",
    "Shoe": "Cipő",
    "· Streak": "· Sorozat",
    "· Run": "· Futás",
    "· Units": "· Egység",
    "Decisions": "Döntések",
    "RC": "RC",
    "TC": "TC",
    "Offline · progress saved on this device, uploads when you're back online": "Offline · ezen az eszközön mentve, feltöltjük, ha újra lesz internet",
    "Play without signing in": "Játék bejelentkezés nélkül",
    "Your stats are private and saved to your account. Works offline too.": "A statisztikád privát, és a fiókodban marad. Offline is működik.",
    "New shoe": "Új cipő",
    "Count drill": "Lapszámolás",
    "Start": "Indítás",
    "How it works": "Hogyan működik?",
    "Well done!": "Ügyes vagy!",
    "Longest streak": "Leghosszabb sorozat",
    "Longest count": "Leghosszabb számolás",
    "10 count checks": "10 count-ellenőrzés",
    "Cards come one by one. Every 10–30 seconds I'll ask for the running count.": "A lapok egyesével jönnek. 10–30 másodpercenként megkérdezem a running countot.",
    "Progress": "Haladás",
    "Soft hands vs low cards (2–6)": "Soft kezek kis lapok ellen (2–6)",
    "Soft hands vs high cards (7–A)": "Soft kezek nagy lapok ellen (7–A)",
    "Hard hands vs low cards (2–6)": "Hard kezek kis lapok ellen (2–6)",
    "Hard hands vs high cards (7–A)": "Hard kezek nagy lapok ellen (7–A)",
    "Pairs vs low cards (2–6)": "Párok kis lapok ellen (2–6)",
    "Pairs vs high cards (7–A)": "Párok nagy lapok ellen (7–A)",
    "Step 1 of 3: basic strategy": "1/3. lépés: alapstratégia",
    "Step 2 of 3: basic strategy with the count": "2/3. lépés: alapstratégia counttal",
    "Step 3 of 3: everything unlocked": "3/3. lépés: minden feloldva",
    "Answer every hand correctly once. Then bets and the count unlock, and after that the count-based deviations.": "Minden kezet egyszer válaszolj meg helyesen. Ezután feloldódnak a tétek és a count, utána pedig a count szerinti eltérések.",
    "Now the same with bets and the count: play every hand correctly in the real shoe (All). Then the deviations unlock.": "Most ugyanez tétekkel és counttal: a valódi cipőben (Mind) játssz le helyesen minden kezet. Utána feloldódnak az eltérések.",
    "Bets, the count and the deviations are all unlocked.": "A tétek, a count és az eltérések mind fel vannak oldva.",
    "Tap a lesson to practise it.": "Koppints egy leckére a gyakorláshoz.",
    "Unlocked: bets and the count!": "Feloldva: tétek és count!",
    "Unlocked: the count deviations!": "Feloldva: a count szerinti eltérések!",
    "Sign in with Google": "Belépés Google-lel",
    "Save your progress": "Mentsd a haladásod",
    "Sign in with Google so your progress is kept in the cloud, works on all your devices and gets you on the leaderboard. Your guest progress comes with you.": "Lépj be Google-lel: így a haladásod a felhőben marad, minden eszközödön elérhető, és felkerülsz a ranglistára. A vendégként elért eredményeid is jönnek veled.",
    "Not now": "Most nem",
    "Updating…": "Frissítés…",
    "Hard hands": "Hard kezek",
    "Soft hands": "Soft kezek",
    "🔒 Unlocks with step 2: answer every hand right in Practice.": "🔒 A 2. lépéssel nyílik meg: a Gyakorlásban minden kezet válaszolj meg jól.",
    "🔒 Unlocks with step 3: answer every hand right with the count in Practice.": "🔒 A 3. lépéssel nyílik meg: a Gyakorlásban counttal is minden kéz legyen jó.",
    "Discards": "Kidobott",
    "Like the app? Support its development": "Tetszik az app? Támogasd a fejlesztést",
    "Deck on the clock": "Pakli stopperrel",
    "Count one deck as fast as you can. Tap the card (or press Space) for the next one; the clock runs from the first card.": "Számolj végig egy paklit, amilyen gyorsan csak tudsz. Koppints a lapra (vagy nyomd meg a szóközt) a következőért; az óra az első laptól megy.",
    "A full deck always adds up to 0, so 1–3 cards are secretly taken out first: the count you give at the end is the opposite of theirs.": "Egy teljes pakli countja mindig 0, ezért előtte 1–3 lapot titokban kiveszünk: a végén megadott count ezeknek az ellentettje.",
    "Tap the card or press Space for the next one.": "Koppints a lapra, vagy nyomd meg a szóközt a következőért.",
    "Lesson complete! 🎉": "Lecke teljesítve! 🎉",
    "The dealer had blackjack: no decision of yours could have changed this round.": "Az osztónak blackjackje volt: ezen a körön semmilyen döntésed nem változtatott volna.",
    "Surrender was right: here you'd lose more than half your bet on average by playing on, so giving up half is the cheaper choice.": "A feladás volt a helyes: itt továbbjátszva átlagosan a téted több mint felét elveszítenéd, így a fele feladása az olcsóbb.",
    "Splitting was right: two separate hands lose less (or win more) here than playing the pair as one. Over many rounds that's what counts.": "A split volt a helyes: itt két külön kéz kevesebbet veszít (vagy többet nyer), mint ha egy kézként játszanád a párt. Sok körön ez számít.",
    "Doubling was right: from this spot you win more often than you lose, so doubling pays off over many hands. One lost double doesn't change that.": "A duplázás volt a helyes: ebből a helyzetből gyakrabban nyersz, mint veszítesz, ezért sok kézen kifizetődik. Egy elvesztett duplázás ezen nem változtat.",
    "Soft hands can't bust on one card, so the right play gets the most out of them. This time the dealer simply drew a better hand.": "A soft kéz egy laptól nem tud besokallni, ezért a helyes lépés hozza ki belőle a legtöbbet. Most az osztó egyszerűen jobb lapot húzott.",
    "Hitting a stiff against a strong dealer card busts often, but standing loses even more: with that up card the dealer makes 17 or better most of the time.": "Erős osztólap ellen a gyenge kéznél a húzás gyakran besokall, de a megállás még többet veszít: ilyen nyitólappal az osztó legtöbbször 17-et vagy jobbat csinál.",
    "Standing on a stiff against a weak dealer card is right: the dealer busts about 4 times in 10 here. This time they didn't.": "Gyenge osztólap ellen a gyenge kézzel megállni a helyes: az osztó itt nagyjából 10-ből 4-szer besokall. Most éppen nem.",
    "17 or more is a stand: hitting would bust too often. The dealer simply made a better hand.": "17-en vagy afölött megállsz: a húzás túl gyakran besokallna. Az osztó egyszerűen jobb kezet csinált.",
    "Taking a card was right: your total was too low to stand on. The cards just didn't fall your way this time.": "A lapkérés volt a helyes: az összeged túl kevés volt a megálláshoz. Most egyszerűen nem neked jöttek a lapok.",
    "Even perfect basic strategy wins only about 43% of hands: the result comes over the long run, and the count turns it in your favour.": "A tökéletes alapstratégia is csak a kezek kb. 43%-át nyeri meg: az eredmény hosszú távon jön, és a számolás fordítja feléd.",
    "Step 3 of 3: the deviations": "3/3. lépés: az eltérések",
    "At certain true counts the best play differs from basic strategy. Every round in Practice (All) is a puzzle: play each deviation right above and below its index. Tap one to practise it.": "Bizonyos true countoknál a legjobb lépés eltér az alapstratégiától. A Gyakorlásban (Mind) minden kör egy feladvány: minden eltérést játssz le helyesen az indexe fölött és alatta is. Koppints egyre, ha azt gyakorolnád.",
    "Mix all deviations": "Minden eltérés vegyesen",
    "Count task complete! 🎉": "Számolási feladat teljesítve! 🎉",
    "Now the last step: the deviations. At certain true counts the best play differs from basic strategy, for example standing on 12 against a 3 from TC +2.": "Most jön az utolsó lépés: az eltérések. Bizonyos true countoknál a legjobb lépés eltér az alapstratégiától, például 12-vel a 3 ellen TC +2-től megállsz.",
    "Practice (All) gives you puzzles again: a true count and a hand. Decide whether basic strategy or the deviation applies. I explain every one.": "A Gyakorlás (Mind) újra feladványokat ad: egy true countot és egy kezet. Neked kell eldöntened, hogy az alapstratégia vagy az eltérés érvényes. Mindegyiket elmagyarázom.",
    "Let's go →": "Kezdjük →",
    "Learn each deviation above and below its index.": "Minden eltérést tanulj meg az indexe fölött és alatta is.",
    "Show the list": "Mutasd a listát",
    "You've learned every deviation! 🎉": "Minden eltérést megtanultál! 🎉",
    "Basic strategy, the count, bets and the Illustrious 18 + Fab 4: you've been through all of it. That's what professional counters play.": "Alapstratégia, számolás, tétek és az Illustrious 18 + Fab 4: mindegyiken végigmentél. Ezt játsszák a profi lapszámolók.",
    "Next: real shoes": "Következik: valódi cipők",
    "From now on Practice (All) deals from a real 6-deck shoe again: you keep the count yourself across the rounds, like in a casino.": "Mostantól a Gyakorlás (Mind) újra valódi 6 paklis cipőből oszt: a countot te vezeted körről körre, mint a kaszinóban.",
    "Let's play →": "Játsszunk →",
    "We flip the odds. This time, the house loses.": "Megfordítjuk az esélyeket, most a ház veszít.",
    "I'll teach you to play blackjack so that the edge is on your side, not the casino's. Let me show you around: it takes 20 seconds.": "Megtanítalak úgy blackjackezni, hogy az előny nálad legyen, ne a kaszinónál. Körbevezetlek: 20 másodperc az egész.",
    "Show me →": "Mutasd →",
    "Here you play hands. I check every decision and explain the right play.": "Itt kezeket játszol. Minden döntésedet értékelem, és megmutatom a helyes lépést.",
    "The whole basic strategy on one page. Peek when you need to, but try to play from memory.": "A teljes alapstratégia egy oldalon. Ha kell, nézz bele, de próbálj fejből játszani.",
    "Card counting drills. They come into play once your basic strategy is solid.": "Lapszámolás-gyakorlatok. Akkor jönnek igazán, ha az alapstratégia már megy.",
    "Your path in 3 steps: basic strategy → the count → deviations. Tap a lesson here to practise it.": "Az utad 3 lépésben: alapstratégia → számolás → eltérések. Itt egy leckére koppintva azt gyakorolhatod.",
    "Your first hand is dealt!": "Kiosztottam az első kezedet!",
    "Look at your cards and the dealer's up card, then pick a move. If you get stuck, I'll help.": "Nézd meg a lapjaidat és az osztó felfordított lapját, aztán válassz lépést. Ha elakadsz, segítek.",
    "Let's play!": "Játsszunk!",
    "Show the tour again": "Bemutató újra",
    "Your first decision, and it's right! After every move I show the right play and why.": "Az első döntésed, és jó is! Minden lépés után megmutatom a helyes megoldást és azt, hogy miért.",
    "Your first decision! Not quite, but that's what practice is for: below you see the right play and why.": "Az első döntésed! Most nem jött össze, de pont ezért gyakorolunk: lent látod a helyes lépést és azt, hogy miért.",

    "Place a bet that matches the count: tap a chip to start the round.": "Tegyél tétet a countnak megfelelően: koppints egy zsetonra, és indul a kör.",
    "Your move: pick the basic-strategy play.": "Te jössz: válaszd ki az alapstratégia szerinti lépést.",
    "Tap Next round to continue.": "Koppints a Következő kör gombra a folytatáshoz.",
    "Tap here to continue.": "Koppints ide a folytatáshoz.",

    "From now on you bet in Practice too: before every round, set your bet from the count. I'll check every bet.": "Mostantól a Gyakorlásban tétekkel is játszol: minden kör előtt a count alapján rakd meg a tétet. Minden tétedet értékelem.",
    "How much should I bet?": "Mekkora tétet rakjak?",
    "Round summary:": "Összefoglaló:",
    "✓ Play: every decision right.": "✓ Játék: minden döntés jó volt.",
    "✗ Play: there was a mistake, see the hint above.": "✗ Játék: volt egy hiba, lásd a fenti tippet.",
    "From TC +2 you have the edge, so the bet goes up with the true count.": "TC +2-től te vagy előnyben, ezért a tét a true counttal együtt nő.",
    "At TC +1 or lower the house still has the edge, so bet the minimum.": "TC +1-nél vagy alatta még a kaszinó van előnyben, ezért a minimumot tedd.",
    "Puzzle": "Feladvány",
    "🔒 Unlocks when you complete the count task: Count drill 5 right in a row, True count & bet 10 right in a row and 10 right bets in a row in Practice (All).": "🔒 Akkor nyílik meg, ha teljesíted a számolási feladatot: Lapszámolás 5 helyes egymás után, True count és tét 10 helyes egymás után, és 10 helyes tét egymás után a Gyakorlásban (Mind).",

    "Count task complete! The deviations are unlocked. 🎉": "Számolási feladat teljesítve! Feloldva: az eltérések. 🎉",
    "Count task (unlocks the deviations):": "Számolási feladat (ezzel nyílnak meg az eltérések):",
    "You've mastered basic strategy! 🎉": "Az alapstratégiát már nagyon jól tudod! 🎉",
    "You played every hand right. Now let's perfect the count: that's what gives you the edge over the casino.": "Minden kezet helyesen játszottál. Most tökéletesítsük a számolást: ez adja meg az előnyt a kaszinóval szemben.",
    "Your task in the Count tab:": "A feladatod a Számolás fülön:",
    "To the Count tab →": "Irány a Számolás fül →",
    "When you complete it, the deviations unlock.": "Ha teljesíted, feloldódnak az eltérések.",
    "Practice stays open: from now on it deals from a real shoe, with bets and the count.": "A Gyakorlás nyitva marad: mostantól valódi cipőből oszt, tétekkel és counttal.",
    "Step 2 of 3: the count": "2/3. lépés: a számolás",
    "You've mastered basic strategy. Now perfect the count in the Count tab: when you complete the task, the deviations unlock. Practice stays open.": "Az alapstratégiát már nagyon jól tudod. Most a Számolás fülön tökéletesítsd a számolást: ha teljesíted a feladatot, feloldódnak az eltérések. A Gyakorlás nyitva marad.",
    "🔒 Unlocks when you complete the count task: Count drill 5 right in a row and True count & bet 10 right in a row.": "🔒 Akkor nyílik meg, ha teljesíted a számolási feladatot: Lapszámolás 5 helyes egymás után és True count és tét 10 helyes egymás után.",

    "Great job! You played every hand of this lesson right:": "Ügyes vagy! Ennek a leckének minden kezét helyesen játszottad:",
    "Next lesson →": "Következő lecke →",
    "Stay on this lesson": "Maradok ennél a leckénél",
    "Shop": "Shop", "Soon": "Hamarosan", "Shop: coming soon! You'll spend chips here that you win in the Casino mode, which is also coming soon. Practice is for learning, so it doesn't earn shop chips.": "Shop: hamarosan! Itt a szintén hamarosan érkező Kaszinó menüpontban nyert zsetonjaidat költheted el. A gyakorlás a tanulásé, ott nem lehet shop-zsetont nyerni.",
    "That was the last lesson of this step!": "Ez volt ennek a lépésnek az utolsó leckéje!",
    "Shuffle! New shoe.": "Keverés! Új cipő.",
    "Shuffle! New 6-deck shoe.": "Keverés! Új 6 paklis cipő.",
    "100 decisions": "100 döntés",
    "5 correct deck runs": "5 helyes pakli-futás",
    "1 shoe played in Practice · All": "1 lejátszott cipő a Gyakorlás · Mind módban"
    };
  var TPL = {
    dvLock: "🎓 Megtanult eltérések: {1}/{2}. Koppints a listához.", dvLearned: "Megtanultad: {1} ✓",
    ctPb: "Gyakorlás (Mind): 10 helyes tét egymás után ({1}/10)", scnAsk: "Új feladvány: running count {1}, {2} pakli van hátra. Mekkora a tét?", scnCalc: "{1} ÷ {2} hátralévő pakli = TC {3} → ${4} a tét ({5}× az 5 dolláros minimum).", lock3b: "🔒 Teljesítsd a számolási feladatot, és feloldódnak az eltérések: {1}/3 kész.",
    ctRun: "Lapszámolás: 5 helyes egymás után ({1}/5)", ctTc: "True count és tét: 10 helyes egymás után ({1}/10)", lock3: "🔒 Teljesítsd a számolási feladatot a Számolás fülön, és feloldódnak az eltérések: {1}/2 kész.", ctProg: "Számolási feladat: {1}/10 egymás után",
    deckBest: "Rekord: {1} mp",
    nowStage: "Most: {T1}",
    lock1: "🔒 A tétek és a count akkor nyílnak meg, ha minden kéz jó: {1}/{2}.", lock2: "🔒 Az eltérések akkor nyílnak meg, ha counttal is minden kéz jó: {1}/{2}.", wrongN: "{1} hibás",
      hudStreak: "Sorozat: {1}", hudBest: "Leghosszabb sorozat: {1}", lbStreak: "{1} helyes egymás után", lbTime: "{1} hiba nélkül", wellStreak: "Ügyes vagy! {1} egymás után! 🔥",
          betKey: "${1} tét ({2}. billentyű)", betRight: "${1} tét: helyes TC {2} mellett.", betWrong: "TC {1}: a számolás szerint ${2} a tét, te ${3}-t tettél.",
    bestShoe: "Új legjobb cipő: +${1}!", shoeDone: "Vége a cipőnek: {1}. Új cipő, a számolás 0.",
    hudRC: "RC {1} · TC {2} · {3} pakli van hátra{T4}",
    peekAce: "Ász felfordított lapnál az osztó először benéz a rejtett lapja alá; a blackjack mindenki előtt lezárja a kört.",
    peek10: "10-es felfordított lapnál az osztó először benéz a rejtett lapja alá; a blackjack mindenki előtt lezárja a kört.",
    noDblS: "Duplázni csak az első két lapodra lehet, ezért állj meg.", noDblH: "Duplázni csak az első két lapodra lehet, ezért kérj lapot.",
    noSurSplit: "Feladni csak az első két lapnál lehet (split után nem), ezért kérj lapot.", noSur: "Feladni csak az első két lapnál lehet, ezért kérj lapot.",
    devAt: "Számolás szerinti eltérés TC {1} mellett. {2}: {V3} TC {4}-tól, alatta {V5}.",
    devCheck: "{1} (Számolás-ellenőrzés: {2}: {V3} TC {4}-tól, alatta {V5}. A TC {6}, így nincs eltérés.)",
    devRule: "{1}: {V2} TC {3}-tól, alatta {V4}.", devCell: "{T1} TC {2}-tól",
    units: "{1} egység{2}", keys: "Billentyűk: H · S · D · P · R  ·  Szóköz / Enter = következő kör", best: "(legjobb {1})",
    shoeDecks: "Cipő: {1} pakli", shoeLeft: "Cipő: {1} pakli van hátra", bust: "Besokallt · {1}", pairT: "Pár · {1}", oneCard: "{H1} · 1 lap",
    handOf: "{1}. kéz (összesen {2}): te jössz.", streak10: "{1} egymás után! 🔥",
    okUnits: "Helyes: {1} egység.", okTC: "Helyes: TC {1}.", okDev: "Helyes: {T1}. (számolás szerinti eltérés)", ok: "Helyes: {T1}.",
    wrongDev: "Rossz. Helyes lépés: {T1}. (számolás szerinti eltérés)", wrong: "Rossz. Helyes lépés: {T1}.",
    vsHand: " {1}. kéz: {H2} az osztó {3} lapja ellen.", vs: " {H1} az osztó {2} lapja ellen.",
    dBust: "Az osztó besokallt · {1}", dStandSoft: "Az osztó megáll · soft {1}", dStand: "Az osztó megáll · {1}", dSoft: "Osztó · soft {1}", d: "Osztó · {1}",
    resBJ: "Blackjack +{1}", resLose: "Vesztes −{1}", resSurr: "Feladás −{1}", resBust: "Besokallt −{1}", resWin: "Nyert +{1}",
    nCards: "{1} lap", nLeft: "{1} maradt", deckHidden: "Vezesd a running countot. {1} lap el van rejtve, így a pakli nem 0-n ér véget.",
    notQuite: "Nem egészen: {1} volt, te {2}-t mondtál.", timeBest: "Idő: {1} mp (új rekord!).", time: "Idő: {1} mp.",
    deckExpl: "Hi-Lo-ban egy teljes pakli összege pontosan 0 (20 kis lap +1, 20 nagy lap −1, 12 semleges). A rejtett lapok: {1}, együtt {2}, így a paklinak {3} = {4} értéken kellett véget érnie. A profik 25 másodperc alatt végigszámolnak egy paklit.",
    seat: "{1}. hely", round: "{1}. kör", checkIn: "Ellenőrzés a(z) {1}. kör után.", itsWas: "{1} (te {2}-t mondtál).", keepFrom: "Számolj tovább innen: {1}.",
    rcIs: "Running count {1}", aboutLeft: "Kb. {1} pakli van hátra a cipőben. True count?", tcIs: "A TC {1} (te {2}-t mondtál).",
    tcBet: "True count {1}: mennyi a tét?", betUnits: "TC {2} mellett {1} egység a tét.", tcBadge: "True count {1}",
    need: "Még senki nem érte el (minimum: {T1}).", minAppear: "Felkerülés feltétele: {T1}.",
    lbBasic: "{1}% · {2} döntés", lbDeck: "legjobb {1} mp · {2} helyes futás", lbShoe: "legjobb cipő {1} · {2} cipő", lbErr: "Nem sikerült betölteni a ranglistát ({1}).",
    youCorrect: " Te: {1}/{2} helyes.", chartTitle: "{H1} vs {2}: {T3}", chartHead: "{H1} vs {2} → {T3}. ",
    net1: "Nettó eredmény: {1} egység {2} kör alatt (fix 1 egységes tétekkel).", net2: "Legjobb 6 paklis cipő: {1} ({2} cipő).", net3: "Saját tétekkel (Mind): {1}.",
    missed: " → {T1} · {3}-ből {2} hiba",
    signFail2: "A belépés nem sikerült ({1}). Próbáld újra:", signFail: "A belépés nem sikerült ({1}).",
    savedDev: "Mentve ezen az eszközön (felhő: {1})", synced: "Mentve a felhőbe · {1}", cloudFail: "A felhőbe mentés nem sikerült ({1}), ezen az eszközön megmaradt",
    betAmt: "Tét ${1}", shoeAmt: "Cipő {1}",
    decksLeft: "{1} pakli van hátra", decks: "{1} pakli", hard: "Hard {1}", soft: "Soft {1}", pair: "Pár {1}"
  };
  var LANDING = {
      supH: "Tetszik a Casino Robber?", supP: "Az app ingyenes, és az is marad: nincs reklám, nincs előfizetés. Ha segített, egy kávéval támogathatod a fejlesztést. Teljesen önkéntes.", supBtn: "Meghívlak egy kávéra",
      gIn: "Belépés Google-lel",
      dTag: "Folyamatos fejlesztés alatt", dH: "Mi <em>jön még</em>?", dSub: "A Casino Robber folyamatos fejlesztés alatt áll. Ezek a funkciók jönnek hamarosan, és az app ingyenes marad.", d1h: "Pakli gyakorlat stopperrel", d1p: "Számolj végig egy teljes paklit a lehető leggyorsabban, és versenyezz a ranglistán.", d2h: "Számolás valódi asztalnál", d2p: "Három játékos és az osztó, kaszinó sorrendben osztva: minden látott lapot számolj.", d3h: "True count és tétméret", d3p: "Váltsd át a running countot true countra, és gyakorold, mikor kell nagyot tenni.", d4h: "Eltérések gyakorlása", d4p: "Illustrious 18 + Fab 4: tanuld meg, mikor változtatja meg a count a helyes lépést.", d5h: "Kaszinó mód", d5p: "Teljes asztal botokkal, tétekkel, biztosítással és count-ellenőrzéssel, egy valódi cipő elejétől a végéig.", d6h: "Online asztal", d6p: "Ülj le a barátaiddal egy asztalhoz, és játsszatok együtt különböző helyekről.", soon: "Hamarosan",
    title: "Casino Robber · Tanuld meg a blackjack stratégiát és a lapszámolást", navF: "Funkciók", navPlay: "Játék", kicker: "Ingyenes blackjack tréner",
    h1: "Ne találgass.<br><em>Rabold ki a kaszinót</em> matekkal",
    lead: "Tanuld meg a tökéletes alapstratégiát leckéről leckére, minden lépés indoklásával, aztán jöhet a Hi-Lo lapszámolás. A zsebedben, akár offline is.",
    cta: "Játék most, ingyen", install: "App telepítése",
    note: "Nem kell regisztrálni. Google-lel csak akkor lépj be, ha a felhőben is meg akarod őrizni a statisztikád, és fel akarsz kerülni a ranglistára.",
    fH: "Minden, ami egy <em>lapszámolónak</em> kell", fSub: "Az első leosztástól egy hat paklis cipő számolásáig, lépésről lépésre.",
    f1h: "Tökéletes alapstratégia", f1p: "Minden kezet az H17 táblázathoz mérünk, és érthetően elmagyarázzuk, miért az a helyes lépés.",
    f2h: "Hi-Lo lapszámolás", f2p: "A lapok egyesével jönnek, 10–30 másodpercenként megadod a running countot. Lassan vagy gyorsan, megdöntendő sorozattal.",
    f3h: "Leckék és haladás", f3p: "Hat lecke (soft, hard és pár kezek kis és nagy lapok ellen) haladás oldallal. A hiba eltűnik, amint jól válaszolsz.",
    f4h: "Lépésről lépésre feloldás", f4p: "Mind a 280 kéz helyes válaszával nyílnak meg a tétek és a count, utána a count szerinti eltérések.",
    f5h: "Statisztika és ranglista", f5p: "Lásd, melyik kezeket rontod el, kövesd a pontosságodat, és versenyezz a leghosszabb számolási sorozatért.",
    f6h: "Offline is működik", f6p: "Telepítsd a telefonodra vagy a gépedre. Internet nélkül is fut, és szinkronizál, ha újra van kapcsolat.",
    sH: "Nézd meg <em>működés közben</em>", sSub: "Valódi kaszinószabályok: az osztó soft 17-en lapot húz, késői feladás, split utáni duplázás, a blackjack 3:2-t fizet.",
    s1h: "Gyakorlás", s1p: "Kezek igazi cipőből, tétekkel és számolással.", s2h: "Számolás", s2p: "Egyesével jönnek a lapok, 10–30 másodpercenként count-ellenőrzéssel.", s3h: "Táblázat", s3p: "A teljes stratégiatáblázat. Koppints bármelyik cellára, és megtudod, miért.",
    hH: "Három lépés az <em>előnyig</em>", hSub: "A lapszámolás csak tökéletes alapstratégiával működik. Ezért ott kezdesz.",
    h1h: "Tanuld meg a lépéseket", h1p: "Gyakorolj, amíg minden kézben a helyes lépést választod, és érted is, miért.",
    h2h: "Számold a lapokat", h2p: "Tartsd fejben a Hi-Lo countot egy 6 paklis cipőn át, és válaszolj jól minden ellenőrzésre.",
    h3h: "Tégy a számolás szerint", h3p: "A true counttal emeld a tétet, amikor a cipő neked kedvez.",
    qH: "Kérdések", q1: "Ingyenes?", a1: "Igen, és az is marad: nincs előfizetés, nincs reklám, nincs alkalmazáson belüli vásárlás, és sehol nincs benne valódi pénz.",
    q2: "Kell fiók?", a2: "Nem. Azonnal kezdhetsz, az eredményed az eszközödön marad. Google-lel akkor lépj be, ha a felhőbe mentenéd, és fel akarsz kerülni a ranglistára.",
    q3: "Legális a lapszámolás?", a3: "Fejben számolni a lapokat legális, de a kaszinók magáncégek, és megkérhetik a számolót, hogy távozzon vagy ne játsszon blackjacket. A Casino Robber gyakorlójáték a blackjack matematikájának megtanulásához.",
    q4: "Hogyan telepítem?", a4: "Bökj az „App telepítése” gombra. Androidon és gépen a böngésző egy kattintással telepíti; iPhone-on megmutatjuk a két koppintást Safariban (Megosztás → Főképernyőhöz adás).",
    q5: "Működik offline?", a5: "Igen. Az első látogatás után az egész tréner internet nélkül is működik. A statisztikád szinkronizál, ha újra van kapcsolat.",
    cH: "Készen állsz <em>kirabolni a kaszinót?</em>", cP: "Kezdd egy leosztással. Tíz másodperc.",
    navYt: "Videók", ytH: "Tanuld meg a <em>YouTube</em>-on", ytSub: "Rövid, animált leckék: hogyan működik a lapszámolás, az alapstratégia kézről kézre, és a tévhitek, amik pénzbe kerülnek. Nézd meg a leckét, aztán gyakorold itt.", ytBtn: "Nézd a YouTube-on",
    priv: "Adatvédelem és kapcsolat",
    rg: "A Casino Robber gyakorlójáték, itt nincs valódi pénzes szerencsejáték. Ha a szerencsejáték gondot okoz, kérj segítséget – elérhetőségek az adatvédelmi oldalon."
  };
  var PRIVACY = "<h1>Adatvédelem és kapcsolat</h1>\n    <small>Utolsó frissítés: 2026. december 7.</small>\n    <h2>Ki üzemelteti</h2>\n    <p>A Casino Robbert (casinorobber.eu) Csikós Máté üzemelteti, Budapest. Kapcsolat: <a href=\"mailto:csikos.mate.ovb@gmail.com\">csikos.mate.ovb@gmail.com</a>.</p>\n    <h2>Mit tárolunk</h2>\n    <ul>\n      <li><b>Belépés nélkül:</b> semmi nem hagyja el az eszközödet. Az eredményeid és beállításaid a böngésződ helyi tárolójában maradnak.</li>\n      <li><b>Google-belépés esetén:</b> a Google átadja a fiókazonosítódat, a neved és az e-mail-címed. A gyakorlási statisztikádat egy saját, privát rekordban tároljuk, amit csak te olvashatsz.</li>\n      <li><b>Ranglista:</b> ha be vagy lépve, a keresztneved és a legjobb eredményeid megjelennek a ranglistán, amit a többi belépett játékos lát.</li>\n    </ul>\n    <p>Nem használunk hirdetést, követést vagy analitikai sütiket, és soha nem adjuk el vagy adjuk tovább az adataidat.</p>\n    <h2>Igénybe vett szolgáltatások</h2>\n    <ul>\n      <li>Google Firebase (belépés és adatbázis, az adatok az EU-ban vannak) – <a href=\"https://firebase.google.com/support/privacy\" rel=\"noopener\">adatvédelem</a></li>\n      <li>GitHub Pages (a weboldal tárhelye; a szerver biztonsági okból naplózhatja az IP-címeket) – <a href=\"https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement\" rel=\"noopener\">adatvédelem</a></li>\n      <li>Umami Cloud (névtelen látogatottsági statisztika sütik nélkül, EU-s szervereken; személyes adatot nem tárol) – <a href=\"https://umami.is/privacy\" rel=\"noopener\">adatvédelem</a></li><li>Stripe (önkéntes támogatás fizetése; a kártyaadataidat csak a Stripe kapja meg, mi soha nem látjuk) – <a href=\"https://stripe.com/privacy\" rel=\"noopener\">adatvédelem</a></li><li>Google Fonts (betűtípusok) – <a href=\"https://policies.google.com/privacy\" rel=\"noopener\">adatvédelem</a></li>\n    </ul>\n    <h2>Jogaid</h2>\n    <p>Bármikor kérheted az adataid másolatát, javítását vagy törlését: írj a fenti címre. A statisztikád törlésével a ranglistáról is lekerülsz. Panaszt a Nemzeti Adatvédelmi és Információszabadság Hatóságnál is tehetsz (NAIH, <a href=\"https://naih.hu\" rel=\"noopener\">naih.hu</a>).</p>\n    <h2>Nincs valódi pénz</h2>\n    <p>A Casino Robber gyakorlójáték a blackjack matematikájának megtanulásához. Valódi pénzzel nem lehet fogadni. Ha a szerencsejáték neked vagy egy hozzád közel állónak gondot okoz, kérj segítséget: <a href=\"https://www.begambleaware.org\" rel=\"noopener\">BeGambleAware</a>, <a href=\"https://www.gamblersanonymous.org\" rel=\"noopener\">Gamblers Anonymous</a>.</p>";
  var INSTALL = { install: "App telepítése", title: "Casino Robber telepítése", go: "Telepítés", later: "Most nem", done: "Kész, telepítve. A kezdőképernyőről nyisd meg.",
      why: "Egy koppintás, és ott lesz a kezdőképernyődön: teljes képernyő, böngészősáv nélkül, offline is megy.",
      ios: ["Koppints a Safari alján a <b>Megosztás</b> gombra <span class=\"crsh\"></span> (iPaden fent van).", "Görgess le, és válaszd a <b>Főképernyőhöz adás</b> lehetőséget.", "Koppints a <b>Hozzáadás</b> gombra. Kész: a Casino Robber ott van a kezdőképernyőn."],
      iosOther: "iPhone-on csak a <b>Safariból</b> lehet appot telepíteni. Másold ki a linket, és nyisd meg Safariban:",
      inapp: "Ez az oldal egy másik alkalmazáson belül van nyitva, ahonnan nem lehet telepíteni. Nyisd meg a böngésződben (Chrome vagy Safari):",
      inappTip: "Tipp: koppints a ⋯ menüre, és válaszd a „Megnyitás böngészőben” lehetőséget.",
      android: ["Nyisd meg a böngésző menüjét (⋮ jobb felül).", "Koppints az <b>Alkalmazás telepítése</b> vagy a <b>Hozzáadás a kezdőképernyőhöz</b> lehetőségre.", "Erősítsd meg. Kész."],
      mac: ["Safariban válaszd a <b>Fájl → Hozzáadás a Dockhoz</b> menüpontot.", "Vagy nyisd meg Chrome-ban vagy Edge-ben, és kattints a címsorban a telepítés ikonra."],
      desk: ["Nyisd meg az oldalt <b>Chrome</b>-ban vagy <b>Edge</b>-ben.", "Kattints a címsor jobb szélén a telepítés ikonra.", "Erősítsd meg. Úgy nyílik meg, mint egy rendes program."],
      copy: "Link másolása", copied: "Link kimásolva", close: "Bezárás" };
  window.CR_PACK = {
    why: why, reason: reason, name: NAME, dname: DNAME, verb: VERB,
    dev: DEV,
    tables: {
      hl: "<table><tr><th>Lapok</th><th>Hi-Lo érték</th><th>Miért</th></tr><tr><td>2 3 4 5 6</td><td><b>+1</b></td><td>A kis lapok az osztónak segítenek, akinek 17-ig kötelező lapot húznia.</td></tr><tr><td>7 8 9</td><td><b>0</b></td><td>Nagyjából semlegesek.</td></tr><tr><td>10 J Q K A</td><td><b>−1</b></td><td>A nagy lapok neked segítenek: több blackjack (3:2-t fizet), jobb duplázások, több osztói besokallás.</td></tr></table>",
      ramp: "<table><tr><th>True count</th><th>Tét</th><th>Előnyöd (kb.)</th></tr><tr><td>+1 vagy kevesebb</td><td>1 egység</td><td>−0,5% – 0%</td></tr><tr><td>+2</td><td>2 egység</td><td>+0,5%</td></tr><tr><td>+3</td><td>4 egység</td><td>+1%</td></tr><tr><td>+4</td><td>6 egység</td><td>+1,5%</td></tr><tr><td>+5 vagy több</td><td>8 egység</td><td>+2% vagy több</td></tr></table>",
      devHead: "<th>Kéz</th><th>Eltérés</th><th>Különben</th>"
    },
    info: {
      bets: ["Tétek és a count", "<p>Mostantól a Gyakorlás fülön <b>tétekkel is játszol</b>. Ehhez fent, a szűrőgombok közül a <b>Mind</b> gomb legyen kiválasztva (ez az alapbeállítás).</p><p>Minden kör egy <b>feladvánnyal</b> indul: megadok egy running countot, és hogy hány pakli van még hátra a cipőben. Ebből kiszámolod a true countot, és ahhoz illő tétet raksz. Utána lejátszod a kezet, a kör végén pedig értékelem a tétedet és a játékodat is.</p><p>A Hard, Párok, Soft és Hibák gombnál nincs tét: ott csak a kezeket gyakorolod.</p><h4>Running count és true count</h4><ul><li><b>Running count (RC):</b> a keverés óta látott összes lap Hi-Lo összege: 2–6 = +1, 7–9 = 0, 10–A = −1.</li><li><b>True count (TC):</b> a running count a cipőben maradt paklikra elosztva. <b>TC = RC ÷ hátralévő paklik</b>, lefelé kerekítve. A hátralévő paklikat a kidobott lapok tartójából becsülöd meg.</li><li>Miért fontos: +6 hat hátralévő paklinál csak paklinként +1, vagyis alig több nagy lap. +6 egy hátralévő paklinál paklinként +6, ez már nagy többlet. <b>A tét mindig a true countot követi.</b></li></ul><h4>Mekkora tétet rakj?</h4><table><tr><th>True count</th><th>Tét</th><th>Előnyöd (kb.)</th></tr><tr><td>+1 vagy kevesebb</td><td><b>$5</b> (1×)</td><td>−0.5% – 0%</td></tr><tr><td>+2</td><td><b>$10</b> (2×)</td><td>+0.5%</td></tr><tr><td>+3</td><td><b>$20</b> (4×)</td><td>+1%</td></tr><tr><td>+4</td><td><b>$50</b> (10×)</td><td>+1.5%</td></tr><tr><td>+5 vagy több</td><td><b>$100</b> (20×)</td><td>+2%</td></tr></table><p>A cipő elején a kaszinónak kb. 0,5% az előnye. A true count minden +1-e kb. 0,5%-ot hoz át hozzád, így nagyjából TC +2-től te vagy előnyben: ilyenkor emeled a tétet. TC +1-nél vagy alatta, illetve negatív countnál a minimumot tedd.</p><h4>Példa</h4><p>RC +9 és kb. 3 pakli van hátra: 9 ÷ 3 = TC +3, tehát $20 a tét. RC +9 és 6 pakli van hátra: TC +1, tehát csak $5.</p><h4>Hogyan értékelem?</h4><ul><li>Minden tét után látod, jó volt-e, és mennyit kért volna a count.</li><li>A „Count: be” kiírja az RC-t és a TC-t, amíg tanulsz. Kapcsold ki, és fejben vezesd a countot: ez az igazi tudás.</li><li>Számolási feladat: 10 helyes tét egymás után a Gyakorlásban (Mind).</li></ul>"],
      run: ["Hogyan működik a lapszámolás?", "<p>Szia! Itt egy 6 paklis cipőből fogsz lapokat látni, egyesével, mint a kaszinóban. A Hi-Lo rendszerrel fejben adod össze őket: ez a <b>running count</b>.</p>{HL_T}<h4>Így működik</h4><ul><li>Nyomd meg az Indítást: jönnek a lapok. Tanuláshoz válaszd a Lassút, ha már megy, a Gyorsat.</li><li>10–30 másodpercenként megállnak a lapok, és megkérdezem a running countot. A − / + gombokkal add meg.</li><li>Ha jó: ügyes vagy, nő a sorozatod. Ha nem: kiírom az eltérést, és a helyes countról folytatod.</li><li>Ha a cipőt megkeverik, a count újra 0-ról indul.</li></ul><h4>Ranglista</h4><p>A leghosszabb helyes sorozatod és a leghosszabb hibátlan számolási időd felkerül a ranglistára.</p>"],

      deck: ["Pakli gyakorlat", "<p>Az alap számolási gyakorlat: egy paklit kapsz lapról lapra, és vezeted a <b>running countot</b>.</p>{HL_T}" +
        "<h4>Hogyan működik</h4><ul><li>Indulás előtt 1–3 véletlen lap el van rejtve, így a pakli nem 0-n ér véget, és nem tudod kitalálni.</li><li>A végén add meg a running countot. Mérjük az időt; a legjobb időd felkerül a ranglistára.</li><li>Sebesség: a Lassú / Közepes / Gyors / Profi beállítja, milyen gyorsan jönnek a lapok.</li></ul>" +
        "<h4>Tippek</h4><ul><li>Egy teljes pakli összege mindig 0. Ha nem jön ki, kihagytál egy lapot.</li><li>Tanuld meg kiejteni a párokat: egy kis és egy nagy lap együtt 0 (pl. 5 + K).</li><li>Cél: pontos számolás paklinként 25 másodperc alatt.</li></ul>"],
      table: ["Asztal gyakorlat", "<p>Valódi 6 paklis cipő egy háromhelyes asztalon az osztóval, kaszinó sorrendben osztva: 1., 2., 3. hely, az osztó felfordított lapja, aztán egy második kör, az osztó rejtett lapja lefordítva.</p>{HL_T}" +
        "<h4>Mit számolj</h4><ul><li>Minden lapot, amit látsz: a játékosok lapjait, a kért lapokat és duplázásokat, az osztó felfordított lapját, a rejtett lapot, amikor felfordítják, és az osztó húzásait.</li><li>A számolás körről körre megy tovább, amíg a cipőt meg nem keverik (75%-os behatolásnál). Keverés után újra 0-ról indul.</li></ul>" +
        "<h4>Ellenőrzések</h4><p>Néhány körönként a játék megáll, és megkérdezi a running countot. A Szünet gombbal bármikor kérdezhetsz.</p>" +
        "<h4>Miért működik</h4><p>Ha már sok kis lap kiment, a cipő maradéka tele van 10-esekkel és ászokkal, és ez a játékosnak kedvez. A running count pontosan ezt a többletet követi.</p>"],
      tc: ["True count és tét", "<p>A running count önmagában félrevezető: +6 hat hátralévő paklinál kis többlet nagy lapokból, +6 egy paklinál nagy. Ezért átváltod <b>true countra</b>, ez a paklinkénti többlet.</p>" +
        "<h4>Képlet</h4><p><b>True count = running count ÷ hátralévő paklik</b>, lefelé kerekítve (a 0 felé csonkolás is elfogadott). A hátralévő paklikat a dobott lapok tálcájáról becsüld, fél paklira pontosan.</p>" +
        "<h4>Téthúzás (1–8 szórás, 6 pakli, H17)</h4>{RAMP_T}" +
        "<p>Induláskor a ház előnye kb. 0,5%. A true count minden +1-e nagyjából 0,5%-ot tol feléd, így kb. TC +2-től te vagy az esélyes. Ilyenkor tegyél többet; különben a minimumot.</p>"],
      dev: ["Eltérések", "<p>Bizonyos számolásoknál a legjobb lépés eltér az alapstratégiától. Az <b>index</b> az a true count, ahol a lépés megváltozik: az indexen vagy felette játszd az eltérést, alatta a másikat.</p>" +
        "<h4>Miért vannak</h4><ul><li>Magas számolás = több 10-es maradt: a gyenge kezekre kért lap gyakrabban sokall be, az osztó is gyakrabban sokall be, a duplázásokból gyakrabban lesz 20–21.</li><li>Alacsony számolás = kevesebb 10-es: biztonságosabb lapot kérni, a 12–13-on megállás rosszabb.</li><li>A biztosítás mellékfogadás, ami csak akkor fizet, ha elég 10-es maradt (TC +3).</li></ul>" +
        "<h4>Illustrious 18 + Fab 4 (ebben a játékban: 6 pakli, H17, késői feladás)</h4>{DEV_T}" +
        "<p>A „feladás nélkül” jelölésű sorok akkor érvényesek, ha nem adhatod fel (lapkérés vagy split után). Ha a feladás elérhető, a Fab 4 sorok döntenek.</p>"]
    },
    hand: { hard: "Hard", soft: "Soft", pair: "Pár", pairAces: "Ász pár", bust: "Besokallt", oneCard: "1 lap", splitNotBJ: "21 · split, nem BJ" },
    pl: function (n, w, r) { return r + " " + ({ units: "egység", cards: "lap", decks: "pakli", decisions: "döntés", rounds: "kör", shoes: "cipő", runs: "helyes futás", seconds: "mp" })[w]; },
    dict: DICT,
    p: TPL,
    landing: LANDING,
    privacy: PRIVACY,
    install: INSTALL
  };
  Object.assign(window.CR_PACK.landing, {lead: "Tanuld meg a tökéletes alapstratégiát leckéről leckére, a maszkos ásszal az oldaladon, aztán jöhet a lapszámolás, a tétméretezés és a count szerinti eltérések. Minden lépés indoklással. A zsebedben, akár offline is.", mascotHi: "Megfordítjuk az esélyeket, most a ház veszít.", f3h: "Melletted egy segítő", f3p: "A maszkos ász körbevezet, megmutatja, mit nyomj meg, ha elakadsz, és megünnepel minden befejezett leckét.", f8h: "Leckék és haladás", f8p: "Hat alapstratégia-lecke, egy háromrészes számolási feladat és az eltérések listája, mind egy haladás oldalon.", f4h: "Tét-feladványok", f4p: "Minden kör ad egy running countot és a hátralévő paklik számát. Kiszámolod a true countot, megrakod a helyes tétet, aztán lejátszod a kezet: mindkettőt elmagyarázom.", f7h: "Eltérések, egyenként", f7p: "Tanuld meg az Illustrious 18 + Fab 4 eltéréseit: mindegyiket az indexe fölött és alatta is, azzal együtt, hogy miért változik a lépés.", f9h: "Valódi kaszinószabályok", f9p: "6 pakli, az osztó soft 17-en húz, késői feladás, split után duplázás, a blackjack 3:2-t fizet.", s1p: "Tét-feladványok: running count, true count, a téted, aztán a kéz.", h1p: "Minden kezet játssz le egyszer helyesen, leckéről leckére, és értsd meg, miért.", h2h: "Számolj és tegyél", h2p: "Vezesd a Hi-Lo countot, váltsd át true countra, és ehhez igazítsd a tétet: számolási gyakorlatok és tét-feladványok.", h3h: "Használd az eltéréseket", h3p: "Bizonyos countoknál megváltozik a legjobb lépés. Tanuld meg az Illustrious 18 + Fab 4-et, és profiként játszol."});   /* landing update Dec 2026: Masked Ace, bet puzzles, deviations */
})();
