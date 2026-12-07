/* Casino Robber – Hungarian language pack.
   The game is written in English; with Hungarian on:
   1) the strategy explanations, the help pages and the deviation notes come from here (whole sentences, not word swaps),
   2) every other text on screen is translated as it appears (exact strings + sentence patterns with numbers and names). */
(function () {
  "use strict";
  var LANG = "en";
  try { LANG = localStorage.getItem("cr_lang") || ""; } catch (e) {}
  if (LANG !== "hu" && LANG !== "en") LANG = /^hu\b/i.test(navigator.language || "") ? "hu" : "en";
  window.CR_LANG = LANG;
  document.documentElement.lang = LANG;
  window.crSetLang = function (l) { try { localStorage.setItem("cr_lang", l); } catch (e) {} location.reload(); };
  if (LANG !== "hu") return;

  /* ---------- helpers ---------- */
  function nm(u) { return u === 11 ? "ász" : u + ({ 2: "-es", 3: "-as", 4: "-es", 5: "-ös", 6: "-os", 7: "-es", 8: "-as", 9: "-es", 10: "-es" })[u]; }
  function nmn(u) { return u === 11 ? "A" : String(u); }
  var DBUST = { 2: 35, 3: 37, 4: 40, 5: 42, 6: 44, 7: 26, 8: 24, 9: 23, 10: 21, 11: 17 };
  function pBust(t) { return t < 12 ? 0 : Math.round(Math.min(13, t - 8) / 13 * 100); }

  /* ---------- 1) the chart rule for every row ---------- */
  function why(key, u) {
    var t = key[0], v = +key.slice(1);
    if (t === "P") return ({
      11: "Ászokat mindig splittelj. Két 11-ről induló kéz többet ér egy soft 12-nél.",
      10: "10-eseket soha ne splittelj. A 20 már nyerő kéz.",
      9: "9-eseket 2–9 ellen splittelj, kivéve a 7-est; 7, 10 és ász ellen állj meg. 7 ellen a 18-ad már veri az osztó valószínű 17-ét.",
      8: "8-asokat mindig splittelj. A kemény 16 a legrosszabb kéz, két 8-ról induló kéz jobban jár.",
      7: "7-eseket 2–7 ellen splittelj, különben kérj lapot. 8-tól felfelé két 7-es túl gyenge a splithez.",
      6: "6-osokat 2–6 ellen splittelj (az osztó besokallós lapjai), különben kérj lapot.",
      5: "5-ösöket soha ne splittelj. Kemény 10-ként játszd: 2–9 ellen duplázz, 10 és ász ellen kérj lapot.",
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
    if (v === 16) return "Kemény 16: 9, 10 és ász ellen add fel. Különben 2–6 ellen állj meg, 7–8 ellen kérj lapot.";
    if (v === 15) return "Kemény 15: 10 ellen add fel. Különben 2–6 ellen állj meg, 7, 8, 9 és ász ellen kérj lapot.";
    if (v >= 17) return "Kemény 17 vagy több: mindig állj meg.";
    if (v >= 13) return "Kemény 13–16: 2–6 ellen állj meg, hadd sokalljon be az osztó; 7-től felfelé kérj lapot.";
    if (v === 12) return "Kemény 12: csak 4–6 ellen állj meg, 2, 3 és 7-től felfelé kérj lapot. 2–3 ellen az osztó túl ritkán sokall be.";
    if (v === 11) return "Kemény 11: mindig duplázz.";
    if (v === 10) return "Kemény 10: 2–9 ellen duplázz, 10 és ász ellen kérj lapot.";
    if (v === 9) return "Kemény 9: 3–6 ellen duplázz, különben kérj lapot.";
    return "Kemény 8 vagy kevesebb: mindig kérj lapot, nem sokallhatsz be.";
  }

  /* ---------- 2) WHY the rule is the rule ---------- */
  function reason(key, u) {
    var t = key[0], v = +key.slice(1), weak = u >= 2 && u <= 6, db = DBUST[u];
    if (t === "H") {
      if (v >= 17) return (v === 17 ? "A 17-re" : "Ilyen magas összegre") + " lapot kérve legalább " + pBust(v) + "%-ban besokallsz. Az összeged már veri vagy döntetlenre hozza az osztó legtöbb végeredményét, úgyhogy ne kockáztass.";
      if (v === 16 && u >= 9) return "A 16 " + nm(u) + " ellen nagyjából csak minden 4. leosztást nyeri meg: ha megállsz, veszítesz, amikor az osztó 17+-ot csinál, ha lapot kérsz, 62%-ban besokallsz. Átlagban a téted több mint felét buknád, így olcsóbb pontosan a felét feladni.";
      if (v === 15 && u === 10) return "10-es ellen a kemény 15 átlagban valamivel több mint a tét felét veszíti, akár kérsz, akár megállsz, ezért a −0,5-ös feladás a legkisebb veszteség.";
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
    if (v === 6) return u <= 6 ? "A kemény 12 gyenge kéz. A gyenge " + nm(u) + " ellen (kb. " + db + "%-ban besokall) a split két jó helyzetű kezet ad." : "Az erős " + nm(u) + " ellen a split csak megduplázza a pénzt gyenge kezeken. Játszd a 12-t normálisan (lapkérés).";
    if (v === 5) return "Két 5-ös 10, az egyik legjobb duplázó kéz. Ha splitteled, két gyenge, 5-ről induló kezet kapsz.";
    if (v === 4) return u === 5 || u === 6 ? "A 8 gyenge kéz. Az osztó leggyengébb lapjai ellen, split utáni duplázással két 4-ről induló kéz valamivel többet ér." : "A 8 nem sokallhat be, úgyhogy csak kérj lapot. A 4-esek splitje csak 5-ös vagy 6-os ellen éri meg.";
    return u <= 7 ? "A " + (2 * v) + " gyenge összeg. " + nm(u)[0].toUpperCase() + nm(u).slice(1) + " ellen, split utáni duplázással két kis kéz többet nyer, mint egy." : "Az erős " + nm(u) + " ellen a split csak dupla pénzt tesz két gyenge kézbe. Inkább kérj lapot.";
  }

  /* ---------- 3) deviations: [name, why] in the order of the game's DEV list ---------- */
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

  /* ---------- 4) help pages ---------- */
  function info(k, T) {
    var RAMP_T = "<table><tr><th>Valódi számolás</th><th>Tét</th><th>Előnyöd (kb.)</th></tr><tr><td>+1 vagy kevesebb</td><td>1 egység</td><td>−0,5% – 0%</td></tr><tr><td>+2</td><td>2 egység</td><td>+0,5%</td></tr><tr><td>+3</td><td>4 egység</td><td>+1%</td></tr><tr><td>+4</td><td>6 egység</td><td>+1,5%</td></tr><tr><td>+5 vagy több</td><td>8 egység</td><td>+2% vagy több</td></tr></table>";
    var HL_T = "<table><tr><th>Lapok</th><th>Hi-Lo érték</th><th>Miért</th></tr><tr><td>2 3 4 5 6</td><td><b>+1</b></td><td>A kis lapok az osztónak segítenek, akinek 17-ig kötelező lapot húznia.</td></tr><tr><td>7 8 9</td><td><b>0</b></td><td>Nagyjából semlegesek.</td></tr><tr><td>10 J Q K A</td><td><b>−1</b></td><td>A nagy lapok neked segítenek: több blackjack (3:2-t fizet), jobb duplázások, több osztói besokallás.</td></tr></table>";
    return ({
      deck: ["Pakli gyakorlat", "<p>Az alap számolási gyakorlat: egy paklit kapsz lapról lapra, és vezeted a <b>futó számolást</b> (running count).</p>" + HL_T +
        "<h4>Hogyan működik</h4><ul><li>Indulás előtt 1–3 véletlen lap el van rejtve, így a pakli nem 0-n ér véget, és nem tudod kitalálni.</li><li>A végén add meg a futó számolást. Mérjük az időt; a legjobb időd felkerül a ranglistára.</li><li>Sebesség: a Lassú / Közepes / Gyors / Profi beállítja, milyen gyorsan jönnek a lapok.</li></ul>" +
        "<h4>Tippek</h4><ul><li>Egy teljes pakli összege mindig 0. Ha nem jön ki, kihagytál egy lapot.</li><li>Tanuld meg kiejteni a párokat: egy kis és egy nagy lap együtt 0 (pl. 5 + K).</li><li>Cél: pontos számolás paklinként 25 másodperc alatt.</li></ul>"],
      table: ["Asztal gyakorlat", "<p>Valódi 6 paklis cipő egy háromhelyes asztalon az osztóval, kaszinó sorrendben osztva: 1., 2., 3. hely, az osztó felfordított lapja, aztán egy második kör, az osztó rejtett lapja lefordítva.</p>" + HL_T +
        "<h4>Mit számolj</h4><ul><li>Minden lapot, amit látsz: a játékosok lapjait, a kért lapokat és duplázásokat, az osztó felfordított lapját, a rejtett lapot, amikor felfordítják, és az osztó húzásait.</li><li>A számolás körről körre megy tovább, amíg a cipőt meg nem keverik (75%-os behatolásnál). Keverés után újra 0-ról indul.</li></ul>" +
        "<h4>Ellenőrzések</h4><p>Néhány körönként a játék megáll, és megkérdezi a futó számolást. A Szünet gombbal bármikor kérdezhetsz.</p>" +
        "<h4>Miért működik</h4><p>Ha már sok kis lap kiment, a cipő maradéka tele van 10-esekkel és ászokkal, és ez a játékosnak kedvez. A futó számolás pontosan ezt a többletet követi.</p>"],
      tc: ["Valódi számolás és tét", "<p>A futó számolás önmagában félrevezető: +6 hat hátralévő paklinál kis többlet nagy lapokból, +6 egy paklinál nagy. Ezért átváltod <b>valódi számolásra</b> (true count), ez a paklinkénti többlet.</p>" +
        "<h4>Képlet</h4><p><b>Valódi számolás = futó számolás ÷ hátralévő paklik</b>, lefelé kerekítve (a 0 felé csonkolás is elfogadott). A hátralévő paklikat a dobott lapok tálcájáról becsüld, fél paklira pontosan.</p>" +
        "<h4>Téthúzás (1–8 szórás, 6 pakli, H17)</h4>" + RAMP_T +
        "<p>Induláskor a ház előnye kb. 0,5%. A valódi számolás minden +1-e nagyjából 0,5%-ot tol feléd, így kb. TC +2-től te vagy az esélyes. Ilyenkor tegyél többet; különben a minimumot.</p>"],
      dev: ["Eltérések", "<p>Bizonyos számolásoknál a legjobb lépés eltér az alapstratégiától. Az <b>index</b> az a valódi számolás, ahol a lépés megváltozik: az indexen vagy felette játszd az eltérést, alatta a másikat.</p>" +
        "<h4>Miért vannak</h4><ul><li>Magas számolás = több 10-es maradt: a gyenge kezekre kért lap gyakrabban sokall be, az osztó is gyakrabban sokall be, a duplázásokból gyakrabban lesz 20–21.</li><li>Alacsony számolás = kevesebb 10-es: biztonságosabb lapot kérni, a 12–13-on megállás rosszabb.</li><li>A biztosítás mellékfogadás, ami csak akkor fizet, ha elég 10-es maradt (TC +3).</li></ul>" +
        "<h4>Illustrious 18 + Fab 4 (ebben a játékban: 6 pakli, H17, késői feladás)</h4>" + T.DEV_T +
        "<p>A „feladás nélkül” jelölésű sorok akkor érvényesek, ha nem adhatod fel (lapkérés vagy split után). Ha a feladás elérhető, a Fab 4 sorok döntenek.</p>"],
      casino: ["Kaszinó", "<p>Minden együtt, mint egy igazi kaszinóban: 6 paklis cipő, tétek, számolás és eltérések.</p>" +
        "<h4>Asztal</h4><ul><li>Hat hely. A Helyek menüben mindegyikhez válaszd ki: Üres, Te (te játszod) vagy Bot (alapstratégiát játszik). Az 1. hely kapja az első lapot.</li><li>Az asztalon minden lapot számolsz, a botokét is.</li></ul>" +
        "<h4>Egy kör</h4><ul><li><b>Tét:</b> minden helyedre külön tét, az aktuális valódi számolás téthúzásához mérve.</li><li><b>Számolás-ellenőrzés:</b> 3–5 körönként megkérdezi a futó és a valódi számolást.</li><li><b>Biztosítás:</b> akkor ajánlja fel, ha az osztó ászt mutat; csak TC +3-tól helyes.</li><li><b>Benézés:</b> ász vagy 10-es felfordított lapnál az osztói blackjack azonnal lezárja a kört.</li><li><b>Játék:</b> minden döntést az alapstratégiához <i>és</i> az aktuális valódi számolás eltéréseihez mérünk.</li><li><b>Kifizetés:</b> blackjack 3:2, duplázás és split duplázza a tétet, a feladás a felét veszíti.</li></ul>" +
        "<h4>Szabályok</h4><p>Az osztó soft 17-en lapot húz (H17), késői feladás, split utáni duplázás, helyenként legfeljebb 4 kéz, splittelt ászok egy lapot kapnak. A cipőt 75%-nál keverik újra.</p>" +
        "<p>A „Count: on” mutatja a futó és a valódi számolást, amíg tanulsz; gyakorláshoz kapcsold ki.</p>" + "<h4>Hi-Lo értékek</h4>" + HL_T]
    })[k];
  }

  /* ---------- 5) everything else on screen ---------- */
  var D = {
    /* tabs, header, buttons */
    "Practice": "Gyakorlás", "Timed": "Időre", "Casino": "Kaszinó", "Chart": "Táblázat", "Count": "Számolás", "Stats": "Statisztika",
    "Sign out": "Kilépés", "Sign in to save": "Belépés a mentéshez", "Guest": "Vendég", "← Home": "← Kezdőlap", "Casino Robber home": "Casino Robber kezdőlap",
    "Hit": "Lap", "Stand": "Megáll", "Double": "Dupla", "Split": "Split", "Surrender": "Feladás",
    "H Hit": "H Lap", "S Stand": "S Megáll", "D Double": "D Dupla", "P Split": "P Split", "R Surrender": "R Feladás",
    "Next round →": "Következő kör →", "Next →": "Tovább →", "Continue →": "Folytatás →", "New deck →": "Új pakli →",
    "Got it": "Értem", "Done": "Kész", "Skip": "Kihagyás", "Send": "Küldés", "Leave": "Kilépés", "Close table": "Asztal bezárása",
    "Deal now": "Osztás most", "Seats": "Helyek", "Solo": "Egyedül", "Online": "Online", "Stand up": "Felállok",
    "Count: on": "Count: be", "Count: off": "Count: ki", "Totals: on": "Összeg: be", "Totals: off": "Összeg: ki",
    "⛶ Full screen": "⛶ Teljes képernyő", "✕ Exit full screen": "✕ Kilépés a teljes képernyőből", "Full screen (F)": "Teljes képernyő (F)",
    "Show or hide hand totals": "Kezek összegének mutatása vagy elrejtése", "Show or hide the running and true count": "A futó és a valódi számolás mutatása vagy elrejtése",
    "Bonk the dealer": "Üsd meg az osztót", "Rules and how it works": "Szabályok és működés", "Table seats": "Asztalhelyek", "Chat message": "Chat üzenet", "Message…": "Üzenet…",
    "Loading…": "Betöltés…", "Dealing…": "Osztás…", "Syncing…": "Szinkronizálás…", "Synced to cloud": "Mentve a felhőbe", "Saved on this device": "Mentve ezen az eszközön",
    "Dealer": "Osztó", "You": "Te", "Bot": "Bot", "Empty": "Üres", "All": "Mind", "Hard": "Kemény", "Soft": "Soft", "Pairs": "Párok",
    "Slow": "Lassú", "Med": "Közepes", "Fast": "Gyors", "Pro": "Profi", "Deck speed": "Pakli sebessége", "Deck": "Pakli", "Table": "Asztal", "True count": "Valódi számolás (TC)",
    "Running count": "Futó számolás (RC)", "Deviations": "Eltérések", "Basic strategy": "Alapstratégia", "Card counting": "Lapszámolás",
    "Session": "Menet", "Leaderboard": "Ranglista", "Best shoe": "Legjobb cipő", "Mistakes": "Hibák", "Most missed": "Legtöbbet hibázott",
    "ACCURACY": "PONTOSSÁG", "BEST STREAK": "LEGJOBB SOROZAT", "BEST TIMED": "LEGJOBB IDŐRE", "DECISIONS": "DÖNTÉSEK",
    "Reset stats": "Statisztika törlése", "Tap again to reset": "Koppints újra a törléshez", "Stats reset.": "Statisztika törölve.",
    "Hard totals": "Kemény kezek", "Soft totals": "Soft kezek", "Deck count": "Pakli számolás", "Table count": "Asztal számolás",
    "Highlight my mistakes": "Hibáim kiemelése", "Hands you got wrong before": "Kezek, amiket korábban elrontottál", "Tap a cell to see why.": "Koppints egy cellára, hogy lásd, miért.",
    "Learn perfect basic strategy": "Tanuld meg a tökéletes alapstratégiát", "Pick the basic-strategy move.": "Válaszd az alapstratégia szerinti lépést.",
    "Keys: H · S · D · P · R  ·  Space / Enter = next round": "Billentyűk: H · S · D · P · R  ·  Szóköz / Enter = következő kör",
    "Rules: dealer hits soft 17 (H17) · late surrender · double after split · any number of decks": "Szabályok: az osztó soft 17-en lapot húz (H17) · késői feladás · split utáni duplázás · bármennyi pakli",
    "Your stats are private and saved to your account. Works offline too.": "A statisztikád privát, a fiókodba mentjük. Offline is működik.",
    "Sign in with Google": "Belépés Google-lel", "Play without signing in": "Játék belépés nélkül", "Shown": "Látszik", "Count hidden": "Számolás elrejtve",
    "Online tables": "Online asztalok", "Open a new table": "Új asztal nyitása",
    "Play together at one table from different places. Open a table, or join one below. The player who opens the table runs the dealer on their device, so keep the app open while you host.": "Játsszatok együtt egy asztalnál, akár máshonnan is. Nyiss egy asztalt, vagy csatlakozz lent egyhez. Aki megnyitja az asztalt, annak az eszköze az osztó, ezért amíg vendégül látsz másokat, tartsd nyitva az appot.",
    "Seat 1 is dealt first. You can play several seats; bots play basic strategy, and you count their cards too.": "Az 1. hely kapja az első lapot. Több helyen is játszhatsz; a botok alapstratégiát játszanak, és az ő lapjaikat is számolod.",
    "Set up the table with Seats, then place your bets.": "Állítsd be az asztalt a Helyek gombbal, aztán tedd meg a tétjeid.",
    "Take insurance": "Biztosítás", "No insurance": "Nincs biztosítás", "Running count?": "Futó számolás?", "running count": "futó számolás", "true count": "valódi számolás",
    "Deck drill": "Pakli gyakorlat", "Table drill": "Asztal gyakorlat", "True count & bet": "Valódi számolás és tét", "6-deck shoe": "6 paklis cipő", "Illustrious 18 + Fab 4": "Illustrious 18 + Fab 4",
    /* messages */
    "Shuffle! New 6-deck shoe, the count starts at 0.": "Keverés! Új 6 paklis cipő, a számolás 0-ról indul.", "Shuffle! New shoe.": "Keverés! Új cipő.",
    "Shuffle! New 6-deck shoe.": "Keverés! Új 6 paklis cipő.", "Shuffle! New shoe, count starts at 0.": "Keverés! Új cipő, a számolás 0-ról indul.", "Shuffle! New shoe, the count starts again at 0.": "Keverés! Új cipő, a számolás újra 0-ról indul.",
    "Place your bet for the next round.": "Tedd meg a tétet a következő körre.", "No mistakes recorded yet. Dealing random hands.": "Még nincs rögzített hibád. Véletlen kezeket osztok.",
    "Both have blackjack: push.": "Mindkettőtöknek blackjack: döntetlen.", "Blackjack! Pays 3:2.": "Blackjack! 3:2-t fizet.", "Dealer blackjack.": "Az osztónak blackjackje van.", "Dealer blackjack": "Osztói blackjack",
    "A natural 21 is paid at once, no decision needed.": "A natúr 21-et azonnal kifizetik, nincs mit dönteni.",
    "Soft 12: always hit.": "Soft 12: mindig kérj lapot.", "An ace counts as 1 or 11, so no card can bust you, and 12 is too weak to stand on.": "Az ász 1-et vagy 11-et ér, így egy lap sem sokall be, a 12 pedig túl gyenge a megálláshoz.",
    "No card can bust you and 12 is too weak to stand on.": "Egy lap sem sokall be, a 12 pedig túl gyenge a megálláshoz.",
    "Without surrender, hitting 16 against a strong card loses less than standing: standing only wins if the dealer busts.": "Feladás nélkül a 16-ra kért lap erős lap ellen kevesebbet veszít a megállásnál: megállva csak akkor nyersz, ha az osztó besokall.",
    " You can only double on your first two cards.": " Duplázni csak az első két lapodra lehet.", " Surrender is only allowed on your first two cards.": " Feladni csak az első két lapnál lehet.",
    "Split aces get one card each (standard casino rule), so this hand stands automatically.": "A splittelt ászok egy-egy lapot kapnak (szokásos kaszinószabály), így ez a kéz automatikusan megáll.",
    "Pair of Aces": "Ász pár", "21 · split, not BJ": "21 · split, nem BJ", "Push": "Döntetlen", "Round over.": "Vége a körnek.",
    "Count hidden: keep the running count in your head.": "Számolás elrejtve: tartsd fejben a futó számolást.", "Count shown.": "Számolás látszik.",
    "Count hidden: keep it in your head.": "Számolás elrejtve: tartsd fejben.",
    "Totals hidden: add up your cards yourself. They show again when the round ends.": "Összegek elrejtve: add össze magad a lapjaid. A kör végén újra látszanak.", "Totals shown.": "Összegek látszanak.",
    "Count each card: 2–6 = +1 · 7–9 = 0 · 10–A = −1.": "Számolj minden lapot: 2–6 = +1 · 7–9 = 0 · 10–A = −1.", "Use − / + (or arrow keys), then Check.": "Használd a − / + gombot (vagy a nyilakat), aztán Ellenőrzés.",
    "Check": "Ellenőrzés", "Pause": "Szünet",
    "Count every card you see, including the dealer's hole card when it's turned.": "Számolj minden lapot, amit látsz, az osztó rejtett lapját is, amikor felfordítják.",
    "Paused. What's the running count right now?": "Szünet. Mennyi most a futó számolás?",
    "Positive count: more 2–6s have left the shoe than 10s and aces, so what remains is rich in high cards. That's when the player has the edge.": "Pozitív számolás: több 2–6 ment ki a cipőből, mint 10-es és ász, így a maradék tele van nagy lapokkal. Ilyenkor a játékosé az előny.",
    "Negative count: many 10s and aces are already gone, so the rest of the shoe favours the dealer. Bet the minimum.": "Negatív számolás: sok 10-es és ász már kiment, így a cipő maradéka az osztónak kedvez. Tégy minimumot.",
    "Close to zero: the shoe is roughly neutral, the house keeps its usual small edge.": "Nulla körül: a cipő nagyjából semleges, a háznak megmarad a szokásos kis előnye.",
    "True count = running count ÷ decks left, rounded down.": "Valódi számolás = futó számolás ÷ hátralévő paklik, lefelé kerekítve.",
    "The same running count means more when fewer cards are left: +6 with 6 decks to go is a small surplus of high cards, +6 with 1 deck left is a big one. Dividing by the decks left turns it into a per-deck number you can bet on.": "Ugyanaz a futó számolás többet jelent, ha kevesebb lap maradt: +6 hat hátralévő paklinál kis többlet nagy lapokból, +6 egy paklinál nagy. A hátralévő paklikkal osztva paklinkénti számot kapsz, amire tétet tehetsz.",
    "Ramp: TC ≤ +1 → 1 · +2 → 2 · +3 → 4 · +4 → 6 · +5 or more → 8.": "Téthúzás: TC ≤ +1 → 1 · +2 → 2 · +3 → 4 · +4 → 6 · +5 vagy több → 8.",
    "Off the top the house has about a 0.5% edge (H17). Each +1 of true count moves roughly 0.5% to you, so around TC +1 the game is even and from +2 you're the favourite. You bet big only when you have the edge, and the minimum when you don't.": "Induláskor a háznak kb. 0,5% előnye van (H17). A valódi számolás minden +1-e nagyjából 0,5%-ot tol feléd, így TC +1 körül kiegyenlített a játék, +2-től te vagy az esélyes. Csak akkor tégy nagyot, ha nálad az előny, különben a minimumot.",
    "Chips are in units (1 unit = your minimum bet).": "A zsetonok egységben vannak (1 egység = a minimális téted).",
    "Bet ramp: TC +1 or less → $5 · +2 → $10 · +3 → $20 · +4 → $50 · +5 or more → $100. The house has about a 0.5% edge at TC 0, and every +1 of true count moves roughly 0.5% to you, so bet big only when the shoe is rich in 10s and aces.": "Téthúzás: TC +1 vagy kevesebb → $5 · +2 → $10 · +3 → $20 · +4 → $50 · +5 vagy több → $100. TC 0-nál a háznak kb. 0,5% előnye van, és a valódi számolás minden +1-e nagyjából 0,5%-ot tol feléd, ezért csak akkor tégy nagyot, ha a cipő tele van 10-esekkel és ászokkal.",
    "You · dealer shows an ace": "Te · az osztó ászt mutat", "The dealer offers insurance.": "Az osztó biztosítást ajánl.", "Basic strategy or deviation?": "Alapstratégia vagy eltérés?",
    "Finish this round first.": "Előbb fejezd be ezt a kört.", "No seat is yours yet. Tap Seats and choose You for at least one seat.": "Még nincs helyed. Koppints a Helyek gombra, és legalább egy helyhez válaszd a Te opciót.",
    "Count check: what's the running count?": "Számolás-ellenőrzés: mennyi a futó számolás?",
    "The true count is what you bet and deviate on: the running count spread over the decks still to come.": "A valódi számolás alapján teszel tétet és térsz el: a futó számolás elosztva a még hátralévő paklikkal.",
    "Ramp: TC ≤ +1 → 1 · +2 → 2 · +3 → 4 · +4 → 6 · +5 or more → 8. Bet more only when the remaining shoe is rich in 10s and aces.": "Téthúzás: TC ≤ +1 → 1 · +2 → 2 · +3 → 4 · +4 → 6 · +5 vagy több → 8. Csak akkor tégy többet, ha a maradék cipő tele van 10-esekkel és ászokkal.",
    "Dealing… keep counting.": "Osztás… számolj tovább.", "The dealer shows an ace: insurance?": "Az osztó ászt mutat: biztosítás?",
    "Insurance pays 2:1, so it only breaks even when about a third of the unseen cards are 10s. That happens around TC +3; below that it loses money.": "A biztosítás 2:1-et fizet, így csak akkor nullszaldós, ha a nem látott lapok kb. harmada 10-es. Ez TC +3 körül van; alatta pénzt veszít.",
    "Sign in with Google to play online.": "Az online játékhoz lépj be Google-lel.", "Online play needs a connection.": "Az online játékhoz internet kell.", "Looking for tables…": "Asztalok keresése…",
    "No open tables right now. Open one and tell your friend to tap Online.": "Most nincs nyitott asztal. Nyiss egyet, és szólj a barátodnak, hogy bökjön az Online gombra.",
    "Joining…": "Csatlakozás…", "Join": "Csatlakozás", "The table was closed.": "Az asztal bezárult.", "The host closed the table.": "A gazda bezárta az asztalt.",
    "New shoe shuffled.": "Új cipő megkeverve.", "Place your bets.": "Tegyétek meg a téteket.", "Tap a seat to sit down.": "Koppints egy helyre, hogy leülj.", "Dealing…": "Osztás…",
    "Sitting…": "Leülés…", "Tap to sit down": "Koppints a leüléshez", "Sitting down…": "Leülés…", "Tap an empty seat on the table to sit down.": "Koppints egy üres helyre az asztalon, hogy leülj.",
    "Your bet": "A téted", "Waiting for the other bets…": "Várakozás a többiek tétjére…", "Next round in a moment… ": "Mindjárt jön a következő kör…",
    "Next round in a moment…": "Mindjárt jön a következő kör…", "Dealer plays…": "Az osztó játszik…",
    "Ouch!": "Au!", "Hey!": "Hé!", "Not the face!": "Csak az arcomat ne!", "I just deal the cards!": "Én csak osztom a lapokat!", "That's not a hit signal!": "Ez nem lapkérés volt!",
    "Security!": "Biztonságiak!", "Easy, high roller!": "Lassan, nagymenő!", "Ow, my visor!": "Jaj, a szemellenzőm!", "You want a card or a fight?": "Lapot kérsz vagy verekedést?", "I felt that in my shoe.": "Ezt a cipőmben is éreztem.",
    "Sign in to see and join the leaderboard.": "Lépj be, hogy lásd a ranglistát és felkerülj rá.", "The leaderboard needs a connection.": "A ranglistához internet kell.",
    "Guest mode · saved on this device. Sign in to keep it in the cloud.": "Vendég mód · ezen az eszközön mentve. Lépj be, hogy a felhőben is megmaradjon.",
    "Your guest progress was added to your account.": "A vendégként elért eredményeid hozzáadtuk a fiókodhoz.",
    "You're offline. Sign in when you have a connection.": "Nincs internet. Lépj be, ha lesz kapcsolat.", "Opening Google sign-in…": "Google belépés megnyitása…",
    "Sign-in was cancelled. Try again:": "A belépés megszakadt. Próbáld újra:", "Sign-in was cancelled.": "A belépés megszakadt.",
    "Your old stats were imported. Sign in to keep them in the cloud.": "A régi statisztikáid átkerültek. Lépj be, hogy a felhőben is megmaradjanak.", "Your old stats were imported.": "A régi statisztikáid átkerültek.",
    "Offline · progress saved on this device, uploads when you're back online": "Offline · ezen az eszközön mentve, feltöltjük, ha újra lesz internet", "Offline · everything is saved": "Offline · minden mentve",
    "No mistakes yet. Nice.": "Még nincs hibád. Szép.", "Play some hands first.": "Előbb játssz néhány kezet.",
    "You're offline and the app isn't cached yet. You can still play: progress stays on this device.": "Nincs internet, és az app még nincs elmentve. Így is játszhatsz: az eredmény ezen az eszközön marad.",
    "Couldn't load sign-in. You can still play: progress stays on this device.": "Nem sikerült betölteni a belépést. Így is játszhatsz: az eredmény ezen az eszközön marad.",
    "Install app": "App telepítése", "Language": "Nyelv", "Check RC": "RC ellenőrzése", "Check TC": "TC ellenőrzése",
    "Your turn": "Te jössz", "Why:": "Miért:", "Why": "Miért", "Bust": "Besokallt", "· Shoe": "· Cipő", "(running count).": "(futó számolás).", "Keys: H · S · D · P · R · Space / Enter = next round": "Billentyűk: H · S · D · P · R · Szóköz / Enter = következő kör", "Units": "Egység", "Bets": "Tétek", "Insurance": "Biztosítás", "Bet sizing": "Tétméretezés", "Stop": "Stop", "Bet": "Tét", "Shoe": "Cipő", "· Streak": "· Sorozat", "· Run": "· Futás", "· Units": "· Egység", "Decisions": "Döntések", "RC": "RC", "TC": "TC"
  };
  /* sentence patterns: [regex, replacement or function] */
  function V(x) { var k = x.toLowerCase(); return VERB[k] || x; }
  function T(s) { return D[s] || s; }
  var P = [
    [/^Bet \$(\d+) \(key (\d)\)$/, "$$$1 tét ($2-es billentyű)"],
    [/^Bet \$(\d+): right for TC (.+)\.$/, "$$$1 tét: helyes TC $2 mellett."],
    [/^TC (.+): the count says bet \$(\d+), you bet \$(\d+)\.$/, "TC $1: a számolás szerint $$$2 a tét, te $$$3-t tettél."],
    [/^New best shoe: \+\$(.+)!$/, "Új legjobb cipő: +$$$1!"],
    [/^Shoe finished: (.+)\. New shoe, count at 0\.$/, "Vége a cipőnek: $1. Új cipő, a számolás 0."],
    [/^RC (\S+) · TC (\S+) · (.+) decks left(.*)$/, function (m, a, b, c, d) { return "RC " + a + " · TC " + b + " · " + c + " pakli van hátra" + P2(d); }],
    [/^With an (ace|10) up the dealer checks the hole card first; a blackjack ends the round before anyone plays\.$/, function (m, a) { return (a === "ace" ? "Ász" : "10-es") + " felfordított lapnál az osztó először benéz a rejtett lapja alá; a blackjack mindenki előtt lezárja a kört."; }],
    [/^You can only double on your first two cards, so (stand|hit)\.$/, function (m, a) { return "Duplázni csak az első két lapodra lehet, ezért " + (a === "stand" ? "állj meg." : "kérj lapot."); }],
    [/^Surrender is only allowed on your first two cards( \(not after a split\))?, so hit\.$/, function (m, a) { return "Feladni csak az első két lapnál lehet" + (a ? " (split után nem)" : "") + ", ezért kérj lapot."; }],
    [/^(Count deviation|Deviation) at TC ([^.]+)\. (.+): (.+) at TC (.+) or higher, otherwise (.+)\.$/, function (m, k, tc, n, a, i, b) { return (k === "Deviation" ? "Eltérés" : "Számolás szerinti eltérés") + " TC " + tc + " mellett. " + n + ": " + V(a) + " TC " + i + "-tól, alatta " + V(b) + "."; }],
    [/^(.+) \(Count check: (.+): (.+) at TC (.+) or higher, otherwise (.+)\. TC is (.+), so no deviation\.\)$/, function (m, w, n, a, i, b, tc) { return w + " (Számolás-ellenőrzés: " + n + ": " + V(a) + " TC " + i + "-tól, alatta " + V(b) + ". A TC " + tc + ", így nincs eltérés.)"; }],
    [/^(.+): (lap|megáll|dupla|split|feladás|biztosítás|nincs biztosítás) at TC (.+) or higher, otherwise (.+)\.$/, function (m, n, a, i, b) { return n + ": " + V(a) + " TC " + i + "-tól, alatta " + V(b) + "."; }],
    [/^(.+) at TC (.+)\+$/, function (m, a, i) { return T(a) + " TC " + i + "-tól"; }],
    [/^([+−-]?[\d.,]+) units?( ✓)?$/, "$1 egység$2"], [/^Keys: H · S · D · P · R\s+·\s+Space \/ Enter = next round$/, "Billentyűk: H · S · D · P · R  ·  Szóköz / Enter = következő kör"], [/^(\d+)s left$/, "még $1 mp"], [/^([+−-]?[\d.,]+) units?( ✓)?$/, "$1 egység$2"], [/^\(best (\d+)\)$/, "(legjobb $1)"], [/^Shoe (.+) decks$/, "Cipő: $1 pakli"], [/^(.+) decks$/, "$1 pakli"],
    [/^(Hard|Soft|Pair) (.+)$/, function (m) { return HL(m); }],
    [/^Bust · (\d+)$/, "Besokallt · $1"], [/^Bust · $/, "Besokallt · "],
    [/^Pair · (\d+)$/, "Pár · $1"], [/^(.+) · 1 card$/, "$1 · 1 lap"],
    [/^Quick! (\d+) seconds\.$/, "Gyorsan! $1 másodperc."],
    [/^Hand (\d+) of (\d+): your move\.$/, "$1. kéz (összesen $2): te jössz."],
    [/^New timed record: (\d+) in a row!$/, "Új időre-rekord: $1 egymás után!"],
    [/^(\d+) in a row! 🔥$/, "$1 egymás után! 🔥"],
    [/^Correct: (\d+) units?\.$/, "Helyes: $1 egység."], [/^Correct: TC (.+)\.$/, "Helyes: TC $1."],
    [/^Correct: (.+)\.( \(count deviation\))?$/, function (m, a, d) { return "Helyes: " + T(a) + "." + (d ? " (számolás szerinti eltérés)" : ""); }],
    [/^(Wrong\. |Time's up\. )Correct move: (.+)\.( \(count deviation\))?$/, function (m, w, a, d) { return (w[0] === "W" ? "Rossz. " : "Lejárt az idő. ") + "Helyes lépés: " + T(a) + "." + (d ? " (számolás szerinti eltérés)" : ""); }],
    [/^ (Hand (\d+): )?(.+) vs dealer (\S+)\.$/, function (m, h, n, l, u) { return " " + (h ? n + ". kéz: " : "") + HL(l) + " az osztó " + u + " lapja ellen."; }],
    [/^Dealer busts · (\d+)$/, "Az osztó besokallt · $1"], [/^Dealer stands · (soft )?(\d+)$/, function (m, s, t) { return "Az osztó megáll · " + (s ? "soft " : "") + t; }],
    [/^Dealer · (soft )?(\d+)$/, function (m, s, t) { return "Osztó · " + (s ? "soft " : "") + t; }],
    [/^Blackjack \+(.+)$/, "Blackjack +$1"], [/^Lose [−-](.+)$/, "Vesztes −$1"], [/^Surrender [−-](.+)$/, "Feladás −$1"], [/^Bust [−-](.+)$/, "Besokallt −$1"], [/^Win \+(.+)$/, "Nyert +$1"],
    [/^Surr (.+)$/, "Felad. $1"], [/^Lose (.+)$/, "Vesztes $1"], [/^Bust (.+)$/, "Besokallt $1"], [/^Win (.+)$/, "Nyert $1"], [/^Surrender (.+)$/, "Feladás $1"],
    [/^Decisions$/, "Döntések"], [/^ · Streak $/, " · Sorozat "], [/^ · Run $/, " · Futás "], [/^ \(best (\d+)\)$/, " (legjobb $1)"], [/^ · Units $/, " · Egység "], [/^ · Streak$/, " · Sorozat"],
    [/^(\d+) cards$/, "$1 lap"], [/^(\d+) left$/, "$1 maradt"],
    [/^Keep the running count\. (\d+) cards? (are|is) hidden, so the deck won't end at 0\.$/, "Vezesd a futó számolást. $1 lap el van rejtve, így a pakli nem 0-n ér véget."],
    [/^Correct: ([^.]+)\.$/, "Helyes: $1."],
    [/^Not quite: it was (.+), you said (.+)\.$/, "Nem egészen: $1 volt, te $2-t mondtál."],
    [/^Time: (.+) s( \(new best!\))?\.$/, function (m, a, b) { return "Idő: " + a + " mp" + (b ? " (új rekord!)" : "") + "."; }],
    [/^A full deck adds up to exactly 0 in Hi-Lo \(20 low cards \+1, 20 high cards −1, 12 neutral\)\. The hidden cards were (.+), together (.+), so the deck had to end on (.+) = (.+)\. Pros run a deck in under 25 seconds\.$/, "Hi-Lo-ban egy teljes pakli összege pontosan 0 (20 kis lap +1, 20 nagy lap −1, 12 semleges). A rejtett lapok: $1, együtt $2, így a paklinak $3 = $4 értéken kellett véget érnie. A profik 25 másodperc alatt végigszámolnak egy paklit."],
    [/^Seat (\d+)$/, "$1. hely"], [/^Round (\d+)$/, "$1. kör"], [/^Shoe: (.+) decks left$/, "Cipő: $1 pakli van hátra"],
    [/^Check-in after round (\d+)\.$/, "Ellenőrzés a(z) $1. kör után."],
    [/^It's (.+) \(you said (.+)\)\.$/, "$1 (te $2-t mondtál)."], [/^Keep counting from (.+)\.$/, "Számolj tovább innen: $1."],
    [/^Running count (\S+)$/, "Futó számolás $1"], [/^About (.+) decks? left in the shoe\. True count\?$/, "Kb. $1 pakli van hátra a cipőben. Valódi számolás?"],
    [/^Correct: TC (.+)\.$/, "Helyes: TC $1."], [/^TC is (.+) \(you said (.+)\)\.$/, "A TC $1 (te $2-t mondtál)."],
    [/^True count (\S+): your bet\?$/, "Valódi számolás $1: mennyi a tét?"], [/^(\d+) units?$/, "$1 egység"],
    [/^Correct: (\d+) units?\.$/, "Helyes: $1 egység."], [/^Bet (\d+) units? at TC (.+)\.$/, "TC $2 mellett $1 egység a tét."],
    [/^True count (\S+)$/, "Valódi számolás $1"],
    [/^Shoe (.+) decks$/, "Cipő: $1 pakli"],
    [/^Running count (.+): correct\.$/, "Futó számolás $1: helyes."], [/^Running count is (.+) \(you said (.+)\)\.$/, "A futó számolás $1 (te $2-t mondtál)."],
    [/^Now the true count: about (.+) decks are left\.$/, "Most a valódi számolás: kb. $1 pakli van hátra."],
    [/^True count (.+): correct\.$/, "Valódi számolás $1: helyes."], [/^True count is (.+) \(you said (.+)\)\.$/, "A valódi számolás $1 (te $2-t mondtál)."],
    [/^(.+) ÷ (.+) decks = (.+) → (.+)\.$/, "$1 ÷ $2 pakli = $3 → $4."],
    [/^Seat (\d+): (\d+) units?, correct\.$/, "$1. hely: $2 egység, helyes."], [/^Seat (\d+): the count says (\d+) units?\.$/, "$1. hely: a számolás szerint $2 egység."],
    [/^TC (.+) is \+3 or more\.$/, "A TC $1, ez legalább +3."], [/^TC (.+) is below \+3\.$/, "A TC $1, ez +3 alatt van."],
    [/^Seat (\d+): place your bet( \((\d+) seats to bet\))?\.$/, function (m, s, a, n) { return s + ". hely: tedd meg a tétet" + (a ? " (" + n + " helyre kell tenni)" : "") + "."; }],
    [/^Seat (\d+)(, hand (\d+))?: your move\.$/, function (m, s, a, h) { return s + ". hely" + (a ? ", " + h + ". kéz" : "") + ": te jössz."; }],
    [/^Seat (\d+): (.+) vs dealer (\S+)\. (.+)$/, function (m, s, l, u, w) { return s + ". hely: " + HL(l) + " az osztó " + u + " lapja ellen. " + w; }],
    [/^(\d+) players? · (\d+)\/6 seats taken$/, "$1 játékos · $2/6 hely foglalt"],
    [/^Couldn't load tables \((.+)\)\.$/, "Nem sikerült betölteni az asztalokat ($1)."], [/^Couldn't open the table \((.+)\)\.$/, "Nem sikerült megnyitni az asztalt ($1)."],
    [/^Connection problem \((.+)\)\.$/, "Kapcsolati hiba ($1)."], [/^Not sent \((.+)\)\.$/, "Nem ment el ($1)."],
    [/^(.+)'s table$/, "$1 asztala"], [/^(.+) was skipped \(stand\)\.$/, "$1 kimaradt (megáll)."], [/^(.+)'s turn$/, "$1 jön"],
    [/^(.+) ran out of time \(stand\)\.$/, "$1 ideje lejárt (megáll)."], [/^Dealer busts with (\d+)\.$/, "Az osztó $1-gyel besokallt."], [/^Dealer has (\d+)\.$/, "Az osztónak $1 van."],
    [/^Stand up from seat (\d+)$/, "Felállás a(z) $1. helyről"],
    [/^Bust · (Soft )?(\d+)$/, "Besokallt · $2"], [/^Soft (\d+)$/, "Soft $1"],
    [/^Surrender (.+)$/, "Feladás $1"], [/^BJ (.+)$/, "BJ $1"],
    [/^(.+) · leaving$/, "$1 · távozik"],
    [/^(Seat (\d+) · )?Your bet( \(last: \$(\d+)\))?(.*)$/, function (m, a, s, b, l, rest) { return (a ? s + ". hely · " : "") + "A téted" + (b ? " (előző: $" + l + ")" : "") + P2(rest); }],
    [/^(.*)deal in (\d+)s$/, function (m, a, s) { return T(a.replace(/ · $/, "")) + (a ? " · " : "") + "osztás " + s + " mp múlva"; }],
    [/^Waiting for (.+?)( · (\d+)s)?…$/, function (m, n, a, s) { return "Várakozás: " + n + (a ? " · " + s + " mp" : "") + "…"; }],
    [/^Your turn · (\d+)s left$/, "Te jössz · még $1 mp"],
    [/^(.+) · Shoe (.+) decks( · (.+))?$/, function (m, n, d, a, note) { return TR(n) + " · Cipő: " + d + " pakli" + (a ? " · " + TR(note) : ""); }],
    [/^RC (\S+) · TC (\S+) · (.+) decks left · (.+)$/, function (m, a, b, c, rest) { return "RC " + a + " · TC " + b + " · " + c + " pakli van hátra · " + TR(rest); }],
    [/^bonked by (.+)$/, "$1 ütötte meg"],
    [/^Couldn't load the leaderboard \((.+)\)\.$/, "Nem sikerült betölteni a ranglistát ($1)."],
    [/^(\d+)% · (\d+) decisions$/, "$1% · $2 döntés"], [/^(.+) s best · (\d+) correct runs$/, "legjobb $1 mp · $2 helyes futás"],
    [/^(.+) best shoe · (\d+) shoes?$/, "legjobb cipő $1 · $2 cipő"], [/^(.+) units \/ 100 rounds · (\d+) rounds$/, "$1 egység / 100 kör · $2 kör"],
    [/^Nobody has qualified yet \(minimum: (.+)\)\.$/, function (m, a) { return "Még senki nem érte el (minimum: " + NEED(a) + ")."; }],
    [/^Minimum to appear: (.+)\.$/, function (m, a) { return "Felkerülés feltétele: " + NEED(a) + "."; }],
    [/^ You: (\d+)\/(\d+) correct\.$/, " Te: $1/$2 helyes."],
    [/^(.+) vs (\S+): (.+)$/, function (m, l, u, a) { return HL(l) + " vs " + u + ": " + T(a); }],
    [/^(.+) vs (\S+) → (.+)\. $/, function (m, l, u, a) { return HL(l) + " vs " + u + " → " + T(a) + ". "; }],
    [/^Casino result: (.+) units over (\d+) rounds\.$/, "Kaszinó eredmény: $1 egység $2 kör alatt."],
    [/^Net result: (.+) units over (\d+) rounds \(flat 1-unit bets\)\.(.*)$/, function (m, a, b, rest) { return "Nettó eredmény: " + a + " egység " + b + " kör alatt (fix 1 egységes tétekkel)." + rest.replace(" Best 6-deck shoe: ", " Legjobb 6 paklis cipő: ").replace(" With your own bets (All): ", " Saját tétekkel (Mind): ").replace(/ shoes? played/, " lejátszott cipő"); }],
    [/^ → (.+) · missed (\d+) of (\d+)$/, function (m, a, x, y) { return " → " + T(a) + " · " + y + "-ből " + x + " hiba"; }],
    [/^Sign-in failed \((.+)\)\. Try again:$/, "A belépés nem sikerült ($1). Próbáld újra:"], [/^Sign-in failed \((.+)\)\.$/, "A belépés nem sikerült ($1)."],
    [/^Saved on this device \(cloud: (.+)\)$/, "Mentve ezen az eszközön (felhő: $1)"], [/^Synced to cloud · (.+)$/, "Mentve a felhőbe · $1"],
    [/^Cloud save failed \((.+)\), kept on this device$/, "A felhőbe mentés nem sikerült ($1), ezen az eszközön megmaradt"],
    [/^(.+) decks left$/, "$1 pakli van hátra"],
    [/^ decks left$/, " pakli van hátra"],
    [/^Hard (\d+)$/, "Kemény $1"], [/^Soft (\d+) \(A,(\d+)\)$/, "Soft $1 (A,$2)"], [/^Pair of (\d+)s$/, "$1-es pár"]
  ];
  function NEED(a) { return ({ "100 decisions": "100 döntés", "5 correct deck runs": "5 helyes pakli-futás", "1 shoe played in Practice · All": "1 lejátszott cipő a Gyakorlás · Mind módban", "50 casino rounds": "50 kaszinókör" })[a] || a; }
  function HL(l) {
    return l.replace(/ \((\d+) cards\)$/, " ($1 lap)").replace(/ · 1 card$/, " · 1 lap").replace(/^Hard /, "Kemény ").replace(/^Pair of Aces/, "Ász pár")
      .replace(/^Pair · /, "Pár · ").replace(/^Pair /, "Pár ").replace(/^Bust · /, "Besokallt · ").replace(/^21 · split, not BJ/, "21 · split, nem BJ");
  }
  function P2(s) { return s.replace(/ · Bet \$/, " · Tét $").replace(/ · Shoe /, " · Cipő "); }
  function TR(s) {
    if (!s) return s;
    if (D[s]) return D[s];
    for (var i = 0; i < P.length; i++) { var r = P[i]; if (r[0].test(s)) return s.replace(r[0], r[1]); }
    if (s.indexOf(" · ") > -1) { var parts = s.split(" · "), ch = false; parts = parts.map(function (x) { var y = x && TR(x); if (y !== x) ch = true; return y; }); if (ch) return parts.join(" · "); }
    return s;
  }
  window.CR_HU = { why: why, reason: reason, dev: DEV, name: NAME, dname: DNAME, info: info, tr: TR };

  /* ---------- live DOM translation ---------- */
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1, svg: 1 };
  function tText(n) {
    var v = n.nodeValue; if (!v || !/[A-Za-z]{2}/.test(v)) return;
    var p = n.parentNode; if (!p || SKIP[p.nodeName] || (p.closest && p.closest(".olog, .notr, svg"))) return;
    var lead = v.match(/^\s*/)[0], trail = v.match(/\s*$/)[0], core = v.slice(lead.length, v.length - trail.length);
    var out = D[v] || D[core] && lead + D[core] + trail;
    if (!out) { var t = TR(v); if (t !== v) out = t; else { t = TR(core); if (t !== core) out = lead + t + trail; } }
    if (out && out !== v) n.nodeValue = out;
  }
  function tAttr(e) {
    ["title", "aria-label", "placeholder"].forEach(function (a) { var v = e.getAttribute && e.getAttribute(a); if (v && /[A-Za-z]{2}/.test(v)) { var t = TR(v); if (t !== v) e.setAttribute(a, t); } });
  }
  function walk(root) {
    if (root.nodeType === 3) return tText(root);
    if (root.nodeType !== 1 || SKIP[root.nodeName]) return;
    if (root.closest && root.closest(".olog, .notr")) return;
    tAttr(root);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT), n;
    while ((n = w.nextNode())) { if (n.nodeType === 3) tText(n); else if (!SKIP[n.nodeName]) tAttr(n); }
  }
  function start() {
    walk(document.body);
    new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        if (m.type === "characterData") tText(m.target);
        else if (m.type === "attributes") tAttr(m.target);
        else m.addedNodes.forEach(walk);
      });
    }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["title", "aria-label", "placeholder"] });
  }
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
})();
