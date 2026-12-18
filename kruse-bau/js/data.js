/* Engelshove Bau – Figuren, Dokumente, Wissensarchiv, Shop, Raumlogik */
"use strict";
const CH = {
  lukas: { name: "Adem Rotermund", role: "Maurergeselle", bio: "Hat die Ausbildung zum Maurer abgeschlossen und arbeitet bei Engelshove Bau. Motiviert – aber bei Geld und Rechten noch unerfahren.", look: { skin: "#e2b28e", hair: "#5a3a22", hairStyle: "short", beard: "stubble", top: "hoodie", topC: "#5a6474", eye: "#3a5a7a", bg: "#2a3442" } },
  kruse: { name: "Herr Engelshove", role: "Geschäftsführer Engelshove Bau GmbH", bio: "Mitte 50, erfahrener Bauunternehmer. Direkt, kostenbewusst, manchmal stur – lässt sich aber von guten Argumenten überzeugen.", look: { skin: "#d6a386", hair: "#8e8e8e", hairStyle: "side", top: "jacket", topC: "#3a3f48", shirt: "#c8d0d8", age: true, stern: true, eye: "#4a5a6a", bg: "#3a2e2a" } },
  jan: { name: "Jan Tenbrink", role: "Maurergeselle, Kollege", bio: "Locker, witzig, manchmal etwas überheblich. Glaubt, sich mit Geld, Steuern und Rechten bestens auszukennen. Nicht alles stimmt, was er sagt.", look: { skin: "#f0c6a0", hair: "#d6ae5e", hairStyle: "quiff", top: "work", topC: "#e08a20", smile: true, eye: "#4a7a4a", bg: "#3a3424" } },
  ben: { name: "Ben Hollmann", role: "neuer Geselle (Probezeit)", bio: "Seit drei Monaten bei Engelshove Bau. Fleißig, aber unsicher, was seine Rechte angeht.", look: { skin: "#c48e6e", hair: "#201810", hairStyle: "buzz", top: "work", topC: "#4a6a9a", bg: "#24303e" } },
  emre: { name: "Emre Doğan", role: "erfahrener Maurer, Betriebsrat", bio: "Seit Jahren im Betrieb, kennt jede Baustelle. Ruhig, verlässlich – und bei Konflikten eine wichtige Stimme.", look: { skin: "#b88062", hair: "#1a1410", hairStyle: "short", beard: "full", top: "work", topC: "#3a5a3a", bg: "#2a3a2e" } },
  dennis: { name: "Dennis Kowalski", role: "ehem. Berufsschulkollege", bio: "War mit Adem in der Berufsschulklasse. Arbeitet bei der tarifgebundenen Hochbau Brink GmbH.", look: { skin: "#e8b898", hair: "#a04020", hairStyle: "curly", top: "work", topC: "#b83030", smile: true, bg: "#3e2a2a" } },
  brandt: { name: "Frau Brandt", role: "Lohnbuchhaltung", bio: "Rechnet seit 20 Jahren die Löhne bei Engelshove Bau ab. Genau, freundlich – und offen für berechtigte Korrekturwünsche.", look: { skin: "#f0c8a8", hair: "#6a3a2a", hairStyle: "bob", glasses: true, top: "blouse", topC: "#7a5a9a", fem: true, bg: "#33293e" } },
  sanders: { name: "Holger Sanders", role: "Gewerkschaftssekretär IG BAU", bio: "Berät Mitglieder in Tariffragen und führt bei Tarifrunden Verhandlungen mit.", look: { skin: "#d8a080", hair: "#3a3a3a", hairStyle: "bald", beard: "goatee", glasses: true, top: "shirt", topC: "#2a6a4a", bg: "#243a30" } },
  sven: { name: "Sven Albers", role: "Maurer, Betriebsratsvorsitzender", bio: "Wurde zum Betriebsratsvorsitzenden gewählt. Arbeitet weiter auf der Baustelle – und kümmert sich um die Interessen der Belegschaft.", look: { skin: "#e0b090", hair: "#7a5a3a", hairStyle: "short", beard: "mustache", top: "work", topC: "#5a5a6a", bg: "#2a3040" } },
  mia: { name: "Mia Schulte", role: "Bauzeichnerin, Betriebsrätin", bio: "Arbeitet im Büro, bekommt ein festes Monatsgehalt. Seit der Wahl im Betriebsrat.", look: { skin: "#f2cfb0", hair: "#2a1a1a", hairStyle: "ponytail", top: "blouse", topC: "#3a7a8a", fem: true, smile: true, earring: true, bg: "#203a3e" } },
  mehmet: { name: "Mehmet Kaya", role: "Maurer", bio: "Skeptisch gegenüber Neuem, aber fair. Kein Gewerkschaftsmitglied.", look: { skin: "#c89068", hair: "#14100c", hairStyle: "short", beard: "stubble", top: "work", topC: "#6a4a2a", bg: "#3a2e22" } },
  ole: { name: "Ole Brinker", role: "Auszubildender", bio: "17 Jahre, im zweiten Ausbildungsjahr. Wissbegierig.", look: { skin: "#f0caa8", hair: "#7a4a2a", hairStyle: "curly", top: "work", topC: "#3a6a9a", bg: "#2a3442" } },
  tim: { name: "Tim Wessels", role: "Maurer, 14 Jahre im Betrieb", bio: "Alter Hase auf der Baustelle. Hat eine Tochter.", look: { skin: "#d8a888", hair: "#5a4a3a", hairStyle: "receding", top: "work", topC: "#4a4a5a", age: true, bg: "#2e2e36" } },
  petersen: { name: "Herr Petersen", role: "Finanzamt, Servicezentrum", bio: "Hilft bei Fragen zur Steuererklärung.", look: { skin: "#e8c0a0", hair: "#b8b8b8", hairStyle: "side", glasses: true, top: "shirt", topC: "#6a7a8a", age: true, bg: "#2e3440" } },
  albrecht: { name: "Dr. Albrecht", role: "Richterin am Arbeitsgericht", bio: "Leitet Güteverhandlungen und Kammertermine.", look: { skin: "#f0caa8", hair: "#c0c0c0", hairStyle: "bob", glasses: true, top: "robe", fem: true, age: true, bg: "#3a3024" } },
  nowak: { name: "Frau Nowak", role: "Agentur für Arbeit", bio: "Arbeitsvermittlerin.", look: { skin: "#f4d0b4", hair: "#d8b878", hairStyle: "long", top: "blouse", topC: "#3c5a8a", fem: true, smile: true, bg: "#24304a" } },
  okafor: { name: "Herr Okafor", role: "Bankberater", bio: "Kundenberater der Sparkasse am Ring.", look: { skin: "#7a4a32", hair: "#141010", hairStyle: "buzz", top: "jacket", topC: "#2a3a5a", shirt: "#e8ecf0", smile: true, bg: "#2a2a3a" } },
  meyer: { name: "Frau Meyer", role: "Autohaus Meyer", bio: "Verkauft Gebrauchte und Neue.", look: { skin: "#e8c0a0", hair: "#8a2a2a", hairStyle: "bob", top: "jacket", topC: "#5a2a2a", shirt: "#f0e8e0", fem: true, smile: true, bg: "#3a2a2a" } },
  brinkmann: { name: "Herr Brinkmann", role: "Mode Brinkmann", bio: "Inhaber des Bekleidungsgeschäfts.", look: { skin: "#e0b49a", hair: "#2a2a2a", hairStyle: "quiff", top: "shirt", topC: "#8a6a9a", glasses: true, bg: "#30283a" } },
};

const OUTFITS = {
  standard: { n: "Grauer Hoodie", look: { top: "hoodie", topC: "#5a6474" } },
  flanell: { n: "Rotes Flanellhemd", look: { top: "flannel", topC: "#9a3a32" } },
  jeans: { n: "Jeansjacke", look: { top: "jacket", topC: "#3a5a8a", shirt: "#e8e8e0" } },
  leder: { n: "Lederjacke", look: { top: "jacket", topC: "#2a2220", shirt: "#3a3a3a" } },
  arbeit: { n: "Premium-Arbeitsjacke", look: { top: "work", topC: "#e07a20", vest: true } },
};
const SHOP = [
  { id: "o_flanell", where: "kleidung", n: "Rotes Flanellhemd", d: "Klassiker für Feierabend und Wochenende.", p: 49, onBuy: () => { S.outfit = "flanell"; } },
  { id: "o_jeans", where: "kleidung", n: "Jeansjacke", d: "Robust, passt zu allem.", p: 89, onBuy: () => { S.outfit = "jeans"; } },
  { id: "o_arbeit", where: "kleidung", n: "Premium-Arbeitsjacke", d: "Warnstreifen, wasserdicht – privat gekauft (kein Werbungskosten-Fall, wenn du sie privat trägst).", p: 129, onBuy: () => { S.outfit = "arbeit"; } },
  { id: "o_leder", where: "kleidung", n: "Lederjacke", d: "Für den großen Auftritt.", p: 189, onBuy: () => { S.outfit = "leder"; } },
  { id: "auto1", where: "autohaus", n: "Gebrauchter Kompaktwagen", d: "8 Jahre alt, 96.000 km, TÜV neu. Damit fährst du schneller durch die Stadt.", p: 3900, onBuy: () => { S.driving = false; achieve("auto"); } },
  { id: "auto2", where: "autohaus", n: "Sportlicher Kombi (Jahreswagen)", d: "Platz für Werkzeug und Wochenendtrips.", p: 7900, onBuy: () => { S.driving = false; achieve("auto"); } },
  { id: "lampe", where: "online", n: "Stehlampe", d: "Warmes Licht für die Wohnung.", p: 79 },
  { id: "pflanze", where: "online", n: "Zimmerpflanze", d: "Ein bisschen Grün.", p: 39 },
  { id: "poster", where: "online", n: "Poster „BAU“", d: "Für die Wand über dem Bett.", p: 29 },
  { id: "regal", where: "online", n: "Bücherregal", d: "Für Fachbücher und Ordner.", p: 149 },
  { id: "bett2", where: "online", n: "Neues Bett", d: "Endlich ausgeschlafen.", p: 590 },
  { id: "tv", where: "online", n: "Fernseher 50 Zoll", d: "Fußball am Wochenende.", p: 499 },
  { id: "konsole", where: "online", n: "Spielkonsole", d: "Braucht einen Fernseher.", p: 399, req: "tv" },
  { id: "sofa", where: "online", n: "Sofa", d: "Gemütlich nach der Baustelle.", p: 690 },
  { id: "phone2", where: "online", n: "Neues Smartphone", d: "Größerer Bildschirm, 5G, neues Design.", p: 649 },
];
const ACH = {
  tarif: { n: "Tarifexperte", d: "Kapitel 1: Tarifrecht und Arbeitskampf gemeistert." },
  stimme: { n: "Stimme der Belegschaft", d: "Kapitel 2: Betriebsrat und Mitbestimmung gemeistert." },
  verhandlung: { n: "Verhandlungskünstler", d: "Kapitel 3: Lohnverhandlung geführt und Lohn berechnet." },
  detektiv: { n: "Brutto-Netto-Detektiv", d: "Kapitel 4: Lohnabrechnungen geprüft und Fehler gefunden." },
  steuerfuchs: { n: "Steuerfuchs", d: "Kapitel 5: Steuererklärung gemacht und Einspruch eingelegt." },
  paragraph: { n: "Paragraphenprofi", d: "Kapitel 6: Kündigung, Abmahnung und Fristen sicher beurteilt." },
  bewaehrung: { n: "Der, den alle fragen", d: "Kapitel 7: Die Bewährungsprobe bestanden." },
  auto: { n: "Eigene Räder", d: "Ein Auto vom eigenen Geld gekauft." },
  neben: { n: "Immer hilfsbereit", d: "Alle Nebenmissionen erledigt." },
};

/* ---------------- Dokumente ---------------- */
const KRUSE_LOGO = `<div style="display:flex;justify-content:space-between;align-items:flex-start"><div><h3>ENGELSHOVE BAU</h3><div class="sub">GmbH | Hochbau · Gewerbestraße 4 · 48xxx Musterstadt</div></div><div style="width:26px;height:26px;border:3px solid #222;position:relative;flex:none"><i style="position:absolute;left:5px;top:5px;right:-1px;bottom:-1px;border:2px solid #222;border-right:0;border-bottom:0"></i></div></div><hr>`;
function slipData(o) {
  o = Object.assign({ job: "Maurergeselle", SolZ: 0 }, o);
  o.brutto = o.brutto ?? r2(o.std * o.satz);
  o.total = o.total ?? r2(["LSt", "KiSt", "SolZ", "KV", "RV", "AV", "PV"].reduce((s, k) => s + (o[k] || 0), 0));
  o.pay = o.pay ?? r2(o.brutto - o.total); return o;
}
function slipTop(o) {
  o = slipData(o);
  const lines = o.lines || [["Zeitlohn", `${fmt(o.std, 0)} Std.`, eur(o.satz), eur(o.brutto)]];
  return `${KRUSE_LOGO}<b style="font-size:16px">Lohnabrechnung – ${o.month}</b><div class="kv" style="margin:8px 0"><div><small>Mitarbeiter</small>${o.name}</div><div><small>Steuerklasse</small>${o.sk}</div><div><small>Personalnummer</small>${o.nr}</div><div><small>Konfession</small>${o.konf}</div><div><small>Tätigkeit</small>${o.job}</div><div><small>Kinder</small>${o.kinder}</div><div><small>Alter</small>${o.age} Jahre</div><div><small>Bundesland</small>NRW</div></div>
  <b>Bruttobezüge</b><table><tr><th>Lohnart</th><th class="r">Anzahl</th><th class="r">Satz</th><th class="r">Betrag</th></tr>${lines.map((l) => `<tr><td>${l[0]}</td><td class="r">${l[1]}</td><td class="r">${l[2]}</td><td class="r">${l[3]}</td></tr>`).join("")}<tr class="tot"><td colspan="3">Gesamtbrutto</td><td class="r">${eur(o.brutto)}</td></tr></table><div style="margin-top:10px"><b>Gesetzliche Abzüge</b></div>`;
}
const SLIPKEYS = [["LSt", "LSt"], ["KiSt", "KiSt"], ["SolZ", "SolZ"], ["KV", "KV"], ["RV", "RV"], ["AV", "AV"], ["PV", "PV"]];
function slipSegs(o, bad = {}) {
  o = slipData(o);
  const segs = SLIPKEYS.map(([k, l]) => ({ cells: [l, eur(o[k] || 0)], bad: !!bad[k], why: bad[k] ? undefined : `${l} ist auf dieser Abrechnung korrekt.` }));
  segs.push({ cells: ["<b>Gesamtabzüge</b>", `<b>${eur(o.total)}</b>`], bad: !!bad.total, why: "Die Summe der Abzüge passt zu den Einzelbeträgen." });
  segs.push({ cells: ["<b class='big'>Auszahlungsbetrag</b>", `<b class="big">${eur(o.pay)}</b>`], bad: !!bad.pay, why: "Der Auszahlungsbetrag folgt aus Brutto minus Gesamtabzüge – er ist eine Folge, nicht die Ursache des Fehlers." });
  return segs;
}
function slipHTML(o) { o = slipData(o); return slipTop(o) + `<table>${slipSegs(o).map((s) => `<tr><td>${s.cells[0]}</td><td class="r">${s.cells[1]}</td></tr>`).join("")}</table><div class="foot">Vereinfachte Musterabrechnung für Unterrichtszwecke.</div>`; }
const SLIP = {
  lukasNov: { month: "November 2026", name: "Adem Rotermund", nr: "014", sk: "I", konf: "rk", kinder: 0, age: 24, std: 160, satz: 23, LSt: 420, KiSt: 37.8, KV: 322, RV: 342.24, AV: 47.84, PV: 88.32 },
  lukasAlt: { month: "Juni 2026", name: "Adem Rotermund", nr: "014", sk: "I", konf: "rk", kinder: 0, age: 24, std: 160, satz: 21, LSt: 340, KiSt: 30.6, KV: 294, RV: 312.48, AV: 43.68, PV: 80.64 },
  janNov: { month: "November 2026", name: "Jan Tenbrink", nr: "017", sk: "I", konf: "rk", kinder: 0, age: 25, std: 160, satz: 23, LSt: 420, KiSt: 37.8, KV: 322, RV: 342.24, AV: 95.68, PV: 88.32 },
  emreNov: { month: "November 2026", name: "Emre Doğan", nr: "021", sk: "III", konf: "keine", kinder: 1, age: 31, std: 160, satz: 24.5, LSt: 190, KiSt: 17.1, KV: 343, RV: 364.56, AV: 50.96, PV: 94.08, total: 1069.7 },
};
const DOCS = {
  vertrag: { title: "Arbeitsvertrag Adem", html: () => `${KRUSE_LOGO}<h3>Arbeitsvertrag</h3><p class="sub">zwischen der Engelshove Bau GmbH (Arbeitgeber) und Herrn Adem Rotermund (Arbeitnehmer)</p>
    <p class="para"><b>§ 1 Beginn und Tätigkeit.</b> Das Arbeitsverhältnis beginnt am 01.08.2023. Herr Rotermund wird als Maurergeselle eingestellt.</p>
    <p class="para"><b>§ 2 Probezeit.</b> Die ersten sechs Monate gelten als Probezeit. In dieser Zeit kann mit einer Frist von zwei Wochen gekündigt werden.</p>
    <p class="para"><b>§ 3 Arbeitszeit.</b> Die regelmäßige wöchentliche Arbeitszeit beträgt 40 Stunden. Beginn und Ende richten sich nach den betrieblichen Regelungen.</p>
    <p class="para"><b>§ 4 Vergütung.</b> Herr Rotermund erhält einen Stundenlohn von <b>20,50 € brutto</b>. Der Lohn wird bis zum 15. des Folgemonats auf ein vom Arbeitnehmer benanntes Konto überwiesen.</p>
    <p class="para"><b>§ 5 Urlaub.</b> Der Arbeitnehmer erhält 30 Arbeitstage Erholungsurlaub im Kalenderjahr.</p>
    <p class="para"><b>§ 6 Kündigung.</b> Nach Ablauf der Probezeit gelten die gesetzlichen Kündigungsfristen. Kündigungen bedürfen der Schriftform.</p>
    <p class="para"><b>§ 7 Schlussbestimmungen.</b> Änderungen und Ergänzungen dieses Vertrages bedürfen der Schriftform. Mündliche Nebenabreden bestehen nicht.</p>
    <p style="margin-top:14px">Musterstadt, 15.07.2023 &nbsp; <span class="sig">K. Engelshove</span> &nbsp;&nbsp; <span class="sig">A. Rotermund</span></p><div class="foot">Fiktiver Mustervertrag für Unterrichtszwecke.</div>` },
  tarifvertrag: { title: "Tarifvertrag (Auszug)", html: () => `<h3>Entgelttarifvertrag Bauhauptgewerbe</h3><p class="sub">Vereinfachter, fiktiver Auszug für den Unterricht · Tarifvertragsparteien: Baugewerbe-Arbeitgeberverband und IG BAU</p><table><tr><th>Lohngruppe</th><th>Tätigkeit</th><th class="r">Stundenlohn</th></tr><tr><td>2</td><td>Fachwerker</td><td class="r">19,40 €</td></tr><tr><td>3</td><td>Facharbeiter / Geselle (z. B. Maurer)</td><td class="r">22,10 €</td></tr><tr><td>4</td><td>Spezialfacharbeiter</td><td class="r">23,60 €</td></tr></table><p class="para"><b>§ 6 Laufzeit.</b> Dieser Tarifvertrag gilt bis zum 31.12.2023. Bis dahin besteht für die geregelten Inhalte Friedenspflicht.</p><p class="para"><b>Hinweis:</b> Der Tarifvertrag ist nicht für allgemeinverbindlich erklärt.</p>` },
  gesetze: { title: "Gesetzesauszüge (vereinfacht)", html: () => `<h3>Gesetzesauszüge</h3><p class="sub">Sinngemäß und vereinfacht wiedergegeben – kein Originalwortlaut.</p>
    <p class="para"><b>§ 3 TVG</b> – Tarifgebunden sind die Mitglieder der Tarifvertragsparteien und der Arbeitgeber, der selbst Partei des Tarifvertrags ist.</p>
    <p class="para"><b>§ 4 TVG</b> – Die Regelungen gelten unmittelbar und zwingend zwischen beiderseits Tarifgebundenen. Abweichungen sind nur zugunsten der Arbeitnehmer zulässig (Günstigkeitsprinzip).</p>
    <p class="para"><b>§ 5 TVG</b> – Ein Tarifvertrag kann unter bestimmten Voraussetzungen für allgemeinverbindlich erklärt werden; dann gilt er auch für nicht tarifgebundene Arbeitgeber und Arbeitnehmer.</p>
    <p class="para"><b>§ 1 BetrVG</b> – In Betrieben mit in der Regel mindestens fünf ständigen wahlberechtigten Arbeitnehmern, von denen drei wählbar sind, werden Betriebsräte gewählt.</p>
    <p class="para"><b>§§ 7, 8 BetrVG</b> – Wahlberechtigt: Arbeitnehmer ab 16 Jahren; Leiharbeitnehmer, wenn sie länger als drei Monate im Betrieb eingesetzt werden. Wählbar: Wahlberechtigte ab 18 Jahren, die dem Betrieb seit sechs Monaten angehören.</p>
    <p class="para"><b>§ 37 BetrVG</b> – Das Amt ist ein unentgeltliches Ehrenamt. Für notwendige Betriebsratsarbeit wird ohne Minderung des Arbeitsentgelts freigestellt.</p>
    <p class="para"><b>§ 87 BetrVG</b> – Mitbestimmung u. a. bei Beginn und Ende der täglichen Arbeitszeit und Pausen, vorübergehender Verlängerung oder Verkürzung der Arbeitszeit, Urlaubsgrundsätzen und Urlaubsplan, technischen Überwachungseinrichtungen, Gesundheitsschutz.</p>
    <p class="para"><b>§ 99 BetrVG</b> – In Unternehmen mit mehr als 20 wahlberechtigten Arbeitnehmern: Beteiligung bei Einstellung, Eingruppierung, Umgruppierung, Versetzung.</p>
    <p class="para"><b>§ 102 BetrVG</b> – Der Betriebsrat ist vor jeder Kündigung zu hören. Eine ohne Anhörung ausgesprochene Kündigung ist unwirksam.</p>
    <p class="para"><b>§ 103 BetrVG / § 15 KSchG</b> – Betriebsratsmitglieder genießen besonderen Kündigungsschutz; eine ordentliche Kündigung ist grundsätzlich ausgeschlossen.</p>
    <p class="para"><b>§ 622 BGB</b> – Grundkündigungsfrist vier Wochen zum 15. oder zum Ende eines Kalendermonats. Verlängerte Fristen für Kündigungen durch den Arbeitgeber je nach Betriebszugehörigkeit. In der vereinbarten Probezeit (höchstens sechs Monate): zwei Wochen.</p>
    <p class="para"><b>§ 623 BGB</b> – Die Kündigung bedarf der Schriftform; die elektronische Form ist ausgeschlossen.</p>
    <p class="para"><b>§ 626 BGB</b> – Fristlose Kündigung nur aus wichtigem Grund, innerhalb von zwei Wochen nach Kenntnis.</p>
    <p class="para"><b>§§ 1, 23 KSchG</b> – Allgemeiner Kündigungsschutz nach mehr als sechs Monaten Betriebszugehörigkeit in Betrieben mit in der Regel mehr als zehn Arbeitnehmern: Kündigung braucht dann einen personen-, verhaltens- oder betriebsbedingten Grund.</p>
    <p class="para"><b>§§ 4, 7 KSchG</b> – Klage innerhalb von drei Wochen nach Zugang der schriftlichen Kündigung; sonst gilt die Kündigung als von Anfang an wirksam.</p>
    <p class="para"><b>§ 38 SGB III</b> – Arbeitsuchendmeldung spätestens drei Monate vor Ende des Arbeitsverhältnisses; liegen zwischen Kenntnis und Ende weniger als drei Monate, innerhalb von drei Tagen nach Kenntnis.</p>
    <p class="para"><b>§ 9 EStG</b> – Werbungskosten sind Aufwendungen zur Erwerbung, Sicherung und Erhaltung der Einnahmen. Entfernungspauschale ab 2026: 0,38 € je Kilometer der einfachen Entfernung ab dem ersten Kilometer.</p>
    <p class="para"><b>§ 9a EStG</b> – Arbeitnehmer-Pauschbetrag: 1.230 € jährlich.</p>
    <p class="para"><b>§§ 122, 355 AO</b> – Ein per Post versandter Bescheid gilt am vierten Tag nach Aufgabe zur Post als bekannt gegeben (Sa/So/Feiertag → nächster Werktag). Einspruch innerhalb eines Monats nach Bekanntgabe.</p>` },
  lohn_lukas: { title: "Lohnabrechnung Adem (Nov. 2026)", html: () => slipHTML(SLIP.lukasNov) },
  lohn_lukas_alt: { title: "Lohnabrechnung Adem (alt, 21 €)", html: () => slipHTML(SLIP.lukasAlt) },
  lohn_jan: { title: "Lohnabrechnung Jan (Nov. 2026)", html: () => slipHTML(SLIP.janNov) },
  lohn_emre: { title: "Lohnabrechnung Emre (Nov. 2026)", html: () => slipHTML(SLIP.emreNov) },
  stundenzettel: { title: "Stundenzettel Jan (Dez. 2026)", html: () => `${KRUSE_LOGO}<h3>Stundenzettel Dezember 2026</h3><p class="sub">Jan Tenbrink · Normalarbeitszeit 40 Std./Woche · Überstundenzuschlag 25 %</p><table><tr><th>Woche</th><th class="r">Mo</th><th class="r">Di</th><th class="r">Mi</th><th class="r">Do</th><th class="r">Fr</th></tr>${[[8, 9, 9, 8, 9], [10, 9, 9, 8, 9], [8, 8, 10, 8, 8], [9, 9, 9, 8, 9]].map((w, i) => `<tr><td>${i + 1}</td>${w.map((x) => `<td class="r">${x}</td>`).join("")}</tr>`).join("")}</table>` },
  lstb: { title: "Lohnsteuerbescheinigung 2026", html: () => `<h3>Lohnsteuerbescheinigung 2026</h3><p class="sub">Ausdruck der elektronischen Lohnsteuerbescheinigung (vereinfachte Musterbescheinigung)</p><div class="kv"><div><small>Arbeitgeber</small>Engelshove Bau GmbH | Hochbau</div><div><small>Arbeitnehmer</small>Adem Rotermund</div><div><small>Steuerklasse</small>I</div><div><small>Dauer des Dienstverhältnisses</small>01.01.2026 – 31.12.2026</div></div><hr><table><tr><th>Zeile</th><th>Angabe</th><th class="r">Betrag in EUR</th></tr>${[[3, "<b>Bruttoarbeitslohn</b>", "<b>42.240,00</b>"], [4, "Einbehaltene Lohnsteuer von Zeile 3", "4.560,00"], [5, "Einbehaltener Solidaritätszuschlag von Zeile 3", "0,00"], [6, "Einbehaltene Kirchensteuer des Arbeitnehmers von Zeile 3", "410,40"], [23, "Arbeitnehmeranteil zur gesetzlichen Rentenversicherung", "3.928,32"], [25, "Arbeitnehmerbeiträge zur gesetzlichen Krankenversicherung", "3.696,00"], [26, "Arbeitnehmerbeiträge zur sozialen Pflegeversicherung", "1.013,76"], [27, "Arbeitnehmerbeiträge zur Arbeitslosenversicherung", "549,12"]].map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td class="r">${r[2]}</td></tr>`).join("")}</table><div class="foot">Vereinfachte Musterbescheinigung für Unterrichtszwecke.</div>` },
  bescheid: { title: "Einkommensteuerbescheid 2026", html: () => `<h3>Einkommensteuerbescheid 2026</h3><p class="sub">Finanzamt | vereinfachter Musterbescheid – Steuerbeträge zur Übung vorgegeben</p><div class="kv"><div><small>Steuerpflichtiger</small>Adem Rotermund</div><div><small>Bescheid vom</small>18.03.2027</div><div><small>Steuernummer</small>000/0000/0000</div><div><small>Veranlagungszeitraum</small>2026</div></div><hr><table>${BESCHEID_ROWS.map((r) => `<tr><td>${r[0]}</td><td class="r">${r[1]}</td></tr>`).join("")}</table><div class="foot">Gegen diesen Bescheid kann innerhalb eines Monats nach Bekanntgabe Einspruch eingelegt werden.</div>` },
  whatsapp: { title: "Nachricht an Ben (WhatsApp)", html: () => `<div style="background:#e9efe9;border-radius:10px;padding:12px"><b>Chef Engelshove</b> <span class="sub">Montag, 06:12 Uhr</span><div style="background:#fff;border-radius:10px;padding:10px 14px;margin-top:6px">Ben, komm morgen nicht mehr. Wir brauchen dich nicht mehr. Den Schlüssel gibst du am Freitag ab.<br>Gruß, Engelshove<div class="sub" style="text-align:right">06:12</div></div></div>` },
  kuendigung_ben: { title: "Kündigungsschreiben Ben", html: () => `${KRUSE_LOGO}<p>Herrn Ben Hollmann · Am Bach 3 · Musterstadt</p><p style="text-align:right">Musterstadt, 01.03.2027</p><p><b>Kündigung Ihres Arbeitsverhältnisses</b></p><p>Sehr geehrter Herr Hollmann,</p><p>hiermit kündigen wir das mit Ihnen bestehende Arbeitsverhältnis ordentlich innerhalb der vereinbarten Probezeit zum nächstmöglichen Zeitpunkt. Der Betriebsrat wurde vor Ausspruch der Kündigung angehört.</p><p>Wir weisen Sie darauf hin, dass Sie verpflichtet sind, sich unverzüglich bei der Agentur für Arbeit arbeitsuchend zu melden.</p><p>Mit freundlichen Grüßen</p><p class="sig">K. Engelshove</p><p class="sub">Klaus Engelshove, Geschäftsführer · Erhalten am 01.03.2027: <span class="sig" style="font-size:16px">B. Hollmann</span></p>` },
  anhoerung: { title: "Anhörung des Betriebsrats (Ben)", html: () => `${KRUSE_LOGO}<p><b>An den Betriebsrat der Engelshove Bau GmbH – Anhörung nach § 102 BetrVG</b></p><p>Wir beabsichtigen, Herrn Ben Hollmann (Geselle, beschäftigt seit 01.12.2026, Probezeit 6 Monate) ordentlich innerhalb der Probezeit zu kündigen. Gründe: Der Auftrag „Mühlenweg“ fällt geringer aus als geplant; die Einarbeitung von Herrn Hollmann ist nach unserer Einschätzung nicht ausreichend vorangekommen.</p><p>Musterstadt, 22.02.2027 · <span class="sig">K. Engelshove</span></p><hr><p><b>Stellungnahme des Betriebsrats</b> (25.02.2027): Der Betriebsrat hat Bedenken und bittet, Herrn Hollmann auf einer anderen Baustelle einzusetzen. <span class="sig">S. Albers</span></p>` },
  einspruch: { title: "Einspruch gegen den Steuerbescheid", html: () => S.flags.einspruchText || "<p>Noch nicht geschrieben.</p>" },
  belege: { title: "Belege aus dem Schuhkarton", html: () => `<h3>Belege 2026</h3><table>${BELEGE.map((b) => `<tr><td>${b.t}</td><td class="r">${b.a}</td></tr>`).join("")}</table>` },
};
const BESCHEID_ROWS = [["Bruttoarbeitslohn", "42.240,00"], ["abzüglich Werbungskosten (siehe unten)", "2.083,30"], ["<b>Einkünfte aus nichtselbständiger Arbeit</b>", "<b>40.156,70</b>"], ["Entfernungspauschale: 22 km × 210 Tage × 0,30 €", "1.386,00"], ["Arbeitsmittel (Sicherheitsschuhe, Werkzeug)", "216,30"], ["Gewerkschaftsbeitrag", "336,00"], ["Fortbildungskosten (Staplerschein)", "145,00"], ["Festgesetzte Einkommensteuer", "4.312,54"], ["Festgesetzte Kirchensteuer (9 %)", "388,13"], ["bereits gezahlt: Lohnsteuer 4.560,00 + Kirchensteuer 410,40", "4.970,40"], ["<b>Erstattungsbetrag</b>", "<b>269,73</b>"]];
const BELEGE = [
  { t: "Sicherheitsschuhe S3 mit Stahlkappe, selbst gekauft", a: "129,90 €", c: "wk", why: "Typische Schutzkleidung – beruflich bedingt und von Adem selbst bezahlt: Arbeitsmittel." },
  { t: "Fahrten Wohnung – Betriebshof: 22 km, 210 Tage", a: "Entfernungspauschale", c: "wk", why: "Der Weg zur ersten Tätigkeitsstätte (Betriebshof) zählt über die Entfernungspauschale." },
  { t: "Kaffeemaschine für die Küche zu Hause", a: "89,00 €", c: "pr", why: "Private Lebensführung – hat mit dem Beruf nichts zu tun." },
  { t: "Maurerkelle, Wasserwaage, Zollstock (eigenes Werkzeug)", a: "86,40 €", c: "wk", why: "Werkzeug für die Baustelle = Arbeitsmittel." },
  { t: "Tankquittung Urlaubsfahrt an die Nordsee", a: "74,50 €", c: "pr", why: "Urlaub ist privat." },
  { t: "Mitgliedsbeitrag IG BAU laut Jahresbescheinigung", a: "336,00 €", c: "wk", why: "Gewerkschaftsbeiträge sind Werbungskosten." },
  { t: "Fitnessstudio Jahresbeitrag (12 × 29,90 €)", a: "358,80 €", c: "pr", why: "Auch wenn Fitness im Job hilft: Sport gehört zur privaten Lebensführung." },
  { t: "Staplerschein-Lehrgang, selbst bezahlt, nicht erstattet", a: "145,00 €", c: "wk", why: "Berufliche Fortbildung, selbst getragen = Fortbildungskosten." },
  { t: "Helm und Warnweste (von Herrn Engelshove gestellt und bezahlt)", a: "0,00 €", c: "pr", why: "Adem hatte keine eigenen Kosten. Absetzen kann man nur, was man selbst bezahlt hat und nicht erstattet bekommt." },
  { t: "Winterjacke aus dem Outdoor-Laden (auch privat getragen)", a: "149,00 €", c: "pr", why: "Bürgerliche Kleidung, die auch privat getragen werden kann, ist keine typische Berufskleidung." },
  { t: "Neue Jeans (trägt Adem auch auf der Baustelle)", a: "59,95 €", c: "pr", why: "Eine Jeans ist normale Alltagskleidung – keine typische Berufskleidung." },
  { t: "Hülle für das private Smartphone", a: "19,90 €", c: "pr", why: "Privates Smartphone, private Ausgabe." },
];

/* ---------------- Wissensarchiv ---------------- */
const LEX = [
  // Tarif
  { k: "Gewerkschaft", tp: "T", ch: 1, t: "Freiwilliger Zusammenschluss von Arbeitnehmern, der über viele Betriebe einer Branche hinweg deren Interessen vertritt – v. a. Löhne, Arbeitszeit, Urlaub, Arbeitsschutz. Im Baugewerbe ist das die **IG BAU**. Mitglied wird man durch eine **freiwillige Beitrittserklärung**." },
  { k: "Arbeitgeberverband", tp: "T", ch: 1, t: "Zusammenschluss von Arbeitgebern einer Branche. Verhandelt mit der Gewerkschaft Tarifverträge und vertritt dabei z. B. Kosten, Wettbewerbsfähigkeit und Planungssicherheit der Betriebe." },
  { k: "Tarifvertragsparteien", tp: "T", ch: 1, t: "Die beiden Seiten, die einen Tarifvertrag abschließen: **Gewerkschaft** auf der einen, **Arbeitgeberverband oder einzelner Arbeitgeber** auf der anderen Seite. Der Betriebsrat ist keine Tarifvertragspartei." },
  { k: "Tarifvertrag", tp: "T", ch: 1, t: "Vertrag zwischen den Tarifvertragsparteien über Lohn, Arbeitszeit, Urlaub, Zuschläge und weitere Arbeitsbedingungen. **Keine Empfehlung**: Wo er gilt, gilt er grundsätzlich unmittelbar und zwingend. Abweichungen sind nur zugunsten der Arbeitnehmer erlaubt." },
  { k: "Arten von Tarifverträgen", tp: "T", ch: 1, t: "**Entgelt-/Lohntarifvertrag:** Höhe der Löhne, meist kurze Laufzeit (1–2 Jahre). **Rahmentarifvertrag:** Lohngruppen und Eingruppierung. **Manteltarifvertrag:** allgemeine Bedingungen wie Arbeitszeit, Urlaub, Zuschläge, Kündigungsfristen – meist längere Laufzeit. **Flächentarifvertrag** (Verband ↔ Gewerkschaft für eine Region/Branche) vs. **Haus- oder Firmentarifvertrag** (einzelner Arbeitgeber ↔ Gewerkschaft)." },
  { k: "Tarifautonomie", tp: "T", ch: 1, t: "Das Recht der Tarifvertragsparteien, Tarifverträge **selbstständig und ohne staatliche Einmischung** auszuhandeln (Art. 9 Abs. 3 GG). Der Staat setzt nur Rahmenbedingungen und Mindeststandards, z. B. den gesetzlichen Mindestlohn." },
  { k: "Gesetzliche Mindeststandards", tp: "T", ch: 1, t: "Zwingende gesetzliche Ansprüche (z. B. Mindestlohn, gesetzlicher Mindesturlaub, Zusatzurlaub für schwerbehinderte Menschen) können auch durch einen Tarifvertrag nicht einfach verschlechtert werden." },
  { k: "Tarifbindung", tp: "T", ch: 1, t: "Klassischer Fall: **beide Seiten** sind gebunden – der Arbeitnehmer ist Mitglied der Gewerkschaft **und** der Arbeitgeber ist Mitglied im Arbeitgeberverband (oder hat selbst einen Tarifvertrag abgeschlossen). Die Gewerkschaftsmitgliedschaft allein reicht nicht." },
  { k: "Allgemeinverbindlichkeit", tp: "T", ch: 1, t: "Ein Tarifvertrag kann unter bestimmten Voraussetzungen vom Arbeitsministerium für **allgemeinverbindlich** erklärt werden. Dann gilt er auch für Arbeitgeber und Arbeitnehmer, die nicht Mitglied in Verband bzw. Gewerkschaft sind." },
  { k: "Bezugnahmeklausel", tp: "T", ch: 1, t: "Regelung im Arbeitsvertrag, z. B. „Es gelten die Bestimmungen des jeweils gültigen Tarifvertrags“. Dann gelten tarifliche Regelungen **über den Arbeitsvertrag** – auch ohne Tarifbindung." },
  { k: "Übertarifliche Bezahlung", tp: "T", ch: 1, t: "Der Tariflohn ist eine Untergrenze, keine Obergrenze. Ein Betrieb darf freiwillig mehr zahlen (Günstigkeitsprinzip)." },
  { k: "Bezahlung unter Tarif", tp: "T", ch: 1, t: "Zulässig, wenn der Tarifvertrag für das Arbeitsverhältnis **nicht gilt**: Arbeitgeber nicht tarifgebunden **und** Tarifvertrag nicht allgemeinverbindlich **und** keine Bezugnahme im Arbeitsvertrag. Gesetzliche Grenzen (z. B. Mindestlohn) gelten trotzdem." },
  { k: "Tarifverhandlungen", tp: "T", ch: 1, t: "Ablauf vereinfacht: Forderungen → Verhandlungen → (keine Einigung) → Scheitern → ggf. Schlichtung → Arbeitskampf → weitere Verhandlungen/Einigung → neuer Tarifvertrag. Nicht jede Runde durchläuft alle Schritte." },
  { k: "Schlichtung", tp: "T", ch: 1, t: "Nach dem Scheitern von Verhandlungen versucht ein neutraler Schlichter, einen Kompromissvorschlag zu erarbeiten. Im Baugewerbe ist eine Schlichtung tariflich vereinbart. Nehmen beide Seiten den Vorschlag an, kommt es zur Einigung." },
  { k: "Warnstreik", tp: "T", ch: 1, t: "Kurzer Streik (oft wenige Stunden) während laufender Verhandlungen nach Ende der Friedenspflicht – soll Druck aufbauen. Dafür ist in der Praxis keine Urabstimmung nötig." },
  { k: "Streik", tp: "T", ch: 1, t: "Gemeinsame, planmäßige Arbeitsniederlegung, um ein **tariflich regelbares Ziel** durchzusetzen. Rechtmäßig nur, wenn eine **Gewerkschaft** ihn trägt und keine Friedenspflicht besteht. Auch Nicht-Mitglieder dürfen sich beteiligen, erhalten aber normalerweise kein Streikgeld. Ein „wilder“ oder politischer Streik ist unzulässig." },
  { k: "Urabstimmung", tp: "T", ch: 1, t: "Abstimmung der Gewerkschaftsmitglieder über einen unbefristeten Streik. Sie ist **in den Satzungen der Gewerkschaften** vorgesehen (oft 75 % Zustimmung), nicht im Gesetz. In alten Prüfungsaufgaben wird sie als Voraussetzung für einen rechtmäßigen Streik genannt." },
  { k: "Friedenspflicht", tp: "T", ch: 1, t: "Solange ein Tarifvertrag läuft, darf über die darin geregelten Inhalte **nicht gestreikt** werden. Nach Abschluss eines neuen Tarifvertrags gilt wieder Friedenspflicht." },
  { k: "Streikgeld", tp: "T", ch: 1, t: "Unterstützung der Gewerkschaft für ihre streikenden Mitglieder als teilweiser Ersatz für den ausfallenden Lohn (während des Streiks zahlt der Arbeitgeber keinen Lohn). Nicht-Mitglieder erhalten normalerweise keins." },
  { k: "Aussperrung", tp: "T", ch: 1, t: "Kampfmittel der Arbeitgeberseite: Arbeitnehmer werden vorübergehend nicht beschäftigt und grundsätzlich auch nicht bezahlt. Ziel – wie beim Streik – ist eine Einigung, nicht die Zerstörung der Gegenseite." },
  // Betriebsrat
  { k: "Betriebsrat", tp: "B", ch: 2, t: "Gewählte Interessenvertretung der Arbeitnehmer **in einem Betrieb** (Betriebsverfassungsgesetz). Entsteht nicht automatisch – die Beschäftigten müssen ihn wählen. Der Arbeitgeber darf die Wahl nicht verhindern. Regelmäßige Wahl alle vier Jahre." },
  { k: "Betriebsverfassungsgesetz (BetrVG)", tp: "B", ch: 2, t: "Gesetz, das Wahl, Rechte und Pflichten des Betriebsrats und die Zusammenarbeit mit dem Arbeitgeber regelt." },
  { k: "Wahlvoraussetzungen Betriebsrat", tp: "B", ch: 2, t: "In der Regel mindestens **fünf ständige wahlberechtigte** Arbeitnehmer, davon mindestens **drei wählbar**." },
  { k: "Größe des Betriebsrats", tp: "B", ch: 2, t: "Nach Zahl der Wahlberechtigten: 5–20 → 1 · 21–50 → 3 · 51–100 → 5 · 101–200 → 7 · 201–400 → 9 · 401–700 → 11 · 701–1.000 → 13 Mitglieder." },
  { k: "Aktives Wahlrecht", tp: "B", ch: 2, t: "= wählen dürfen. Arbeitnehmer ab **16 Jahren**, auch Auszubildende. **Leiharbeitnehmer**, wenn sie länger als drei Monate im Betrieb eingesetzt werden. Eine Mindestbetriebszugehörigkeit gibt es fürs Wählen nicht." },
  { k: "Passives Wahlrecht", tp: "B", ch: 2, t: "= gewählt werden können. Wahlberechtigte ab **18 Jahren**, die dem Betrieb seit **sechs Monaten** angehören. Leiharbeitnehmer sind im Einsatzbetrieb nicht wählbar." },
  { k: "Ehrenamt Betriebsrat", tp: "B", ch: 2, t: "Betriebsratsmitglieder bekommen kein Extra-Gehalt. Notwendige Betriebsratsarbeit findet aber während der Arbeitszeit statt, das Entgelt wird weitergezahlt. Kosten trägt der Arbeitgeber. Weder Benachteiligung noch Bevorzugung. In größeren Betrieben ggf. vollständige Freistellung." },
  { k: "Besonderer Kündigungsschutz (Betriebsrat)", tp: "B", ch: 2, t: "Betriebsratsmitglieder können grundsätzlich nicht ordentlich gekündigt werden. So können sie Arbeitnehmerinteressen vertreten, ohne Angst vor Nachteilen wegen ihres Amtes." },
  { k: "Mitbestimmung", tp: "B", ch: 2, t: "Stärkstes Beteiligungsrecht: Der Arbeitgeber kann eine Regelung **nicht einseitig** treffen, v. a. bei sozialen Angelegenheiten (§ 87 BetrVG): Beginn/Ende der Arbeitszeit, Pausen, Verteilung auf Wochentage, Überstunden/Kurzarbeit, Urlaubsgrundsätze und Urlaubsplan, technische Überwachung, Gesundheitsschutz, betriebliche Lohngestaltung. Keine Einigung → Einigungsstelle." },
  { k: "Anhörung", tp: "B", ch: 2, t: "Der Arbeitgeber muss den Betriebsrat **vorher** informieren und seine Stellungnahme abwarten – braucht aber keine Zustimmung. Wichtigster Fall: **jede Kündigung**. Ohne Anhörung ist die Kündigung unwirksam." },
  { k: "Personelle Beteiligung", tp: "B", ch: 2, t: "In Unternehmen mit mehr als 20 wahlberechtigten Arbeitnehmern ist der Betriebsrat bei **Einstellungen, Eingruppierungen, Umgruppierungen und Versetzungen** zu beteiligen; er kann aus bestimmten Gründen die Zustimmung verweigern." },
  { k: "Unternehmerische Entscheidung", tp: "B", ch: 2, t: "Ob eine Maschine gekauft, ein Auftrag angenommen oder eine Niederlassung eröffnet wird, entscheidet grundsätzlich der Arbeitgeber. Teilweise bestehen Informations- oder Beratungsrechte." },
  { k: "Betriebsvereinbarung", tp: "B", ch: 2, t: "Schriftliche Vereinbarung zwischen Arbeitgeber und Betriebsrat (z. B. über Arbeitszeiten). Gilt für alle Beschäftigten des Betriebs." },
  { k: "Einigungsstelle", tp: "B", ch: 2, t: "Schlichtungsstelle mit neutralem Vorsitz, die entscheidet, wenn sich Arbeitgeber und Betriebsrat in einer mitbestimmungspflichtigen Frage nicht einigen." },
  { k: "Jugend- und Auszubildendenvertretung (JAV)", tp: "B", ch: 2, t: "Vertritt die besonderen Interessen von Beschäftigten unter 18 und Auszubildenden unter 25. Voraussetzung: Es gibt einen Betriebsrat und in der Regel mindestens fünf solcher Beschäftigten. Arbeitet eng mit dem Betriebsrat zusammen – keine zweite, unabhängige Vertretung." },
  { k: "Betriebsrat vs. Gewerkschaft", tp: "B", ch: 2, t: "**Betriebsrat:** ein Betrieb, gewählt von allen Beschäftigten, betriebliche Mitbestimmung, kein Tarifvertrag, kein Streik. **Gewerkschaft:** viele Betriebe/Branche, freiwillige Mitgliedschaft, Tarifverhandlungen, kann zum Streik aufrufen." },
  // Lohnverhandlung
  { k: "Lohnfaktoren", tp: "V", ch: 3, t: "Was die Lohnhöhe beeinflusst: Qualifikation, Berufserfahrung, Verantwortung und Zusatzaufgaben, Leistung, Arbeitsmarktsituation (Fachkräftemangel), tarifliche Regelungen, wirtschaftliche Lage des Betriebs." },
  { k: "Schmerzgrenze", tp: "V", ch: 3, t: "Der niedrigste Betrag, den man in einer Verhandlung noch akzeptieren würde. Wird vorher festgelegt und nicht verraten. Liegt unter der Forderung." },
  { k: "Lohnverhandlung – Tipps", tp: "V", ch: 3, t: "Termin vereinbaren, gut vorbereiten, konkrete Zahl nennen, eigene Leistungen mit Beispielen belegen, Marktvergleich nennen, sachlich und ruhig bleiben, zuhören, Gegenargumente ernst nehmen, Kompromiss anbieten (z. B. Stufenlösung). Ungünstig: drohen, private Kosten als Hauptargument, Kollegen schlechtmachen." },
  { k: "Bruttolohn", tp: "V", ch: 3, t: "Lohn vor allen Abzügen. Beim Stundenlohn: **Stundenlohn × Arbeitsstunden** (+ Zuschläge)." },
  { k: "Nettolohn", tp: "V", ch: 3, t: "Bruttolohn minus Steuern und Sozialversicherungsbeiträge des Arbeitnehmers. Bei Adem entspricht er dem Auszahlungsbetrag." },
  { k: "Lohn und Gehalt", tp: "V", ch: 3, t: "**Lohn:** meist pro Stunde (Baustelle). **Gehalt:** fester Monatsbetrag, unabhängig von der genauen Stundenzahl (Büro, z. B. Bauzeichnerin). Die Abrechnung funktioniert gleich." },
  // Lohnabrechnung
  { k: "Lohnsteuer (LSt)", tp: "L", ch: 4, t: "Steuer auf den Arbeitslohn. Der Arbeitgeber behält sie ein und führt sie ans Finanzamt ab. Höhe hängt u. a. von Lohn und **Steuerklasse** ab. Sie ist eine **Vorauszahlung** auf die Einkommensteuer." },
  { k: "Kirchensteuer (KiSt)", tp: "L", ch: 4, t: "Für Mitglieder bestimmter Religionsgemeinschaften. In NRW **9 % der Lohnsteuer** (in Bayern und Baden-Württemberg 8 %). Keine Konfession → keine Kirchensteuer." },
  { k: "Solidaritätszuschlag (SolZ)", tp: "L", ch: 4, t: "Zusätzliche Abgabe auf die Lohnsteuer, betrifft beim Arbeitslohn heute überwiegend nur noch höhere Einkommen. Bei Adem: 0,00 €." },
  { k: "Steuern vs. Sozialversicherung", tp: "L", ch: 4, t: "**Steuern** finanzieren allgemeine öffentliche Aufgaben (Schulen, Straßen, Polizei) – ohne direkte Gegenleistung. **Sozialversicherungsbeiträge** sind zweckgebunden und begründen einen Anspruch auf Leistungen im Versicherungsfall." },
  { k: "Krankenversicherung (KV)", tp: "L", ch: 4, t: "Arztbesuche, Medikamente, Krankenhaus, Krankengeld (nach sechs Wochen Lohnfortzahlung). Beitrag 2026: 14,6 % + durchschnittlicher Zusatzbeitrag 2,9 % = 17,5 %, je zur Hälfte → **AN 8,75 %**. Der Zusatzbeitrag hängt von der Krankenkasse ab." },
  { k: "Rentenversicherung (RV)", tp: "L", ch: 4, t: "Altersrente, Erwerbsminderungsrente, Reha. 18,6 % → **AN 9,3 %**, AG 9,3 %." },
  { k: "Arbeitslosenversicherung (AV)", tp: "L", ch: 4, t: "Arbeitslosengeld, Vermittlung, Weiterbildung (Agentur für Arbeit). 2,6 % → **AN 1,3 %**, AG 1,3 %." },
  { k: "Pflegeversicherung (PV)", tp: "L", ch: 4, t: "Leistungen bei Pflegebedürftigkeit. 3,6 % → AN 1,8 %, AG 1,8 % (NRW). **Kinderlose ab 23** zahlen 0,6 % Zuschlag allein → AN 2,4 %. Ab dem zweiten Kind gibt es Abschläge." },
  { k: "Unfallversicherung (UV)", tp: "L", ch: 4, t: "Arbeitsunfälle, **Wegeunfälle** (direkter Weg zur Arbeit) und Berufskrankheiten. Träger am Bau: **BG BAU**. Beitrag zahlt **allein der Arbeitgeber** – deshalb steht er nicht auf der Lohnabrechnung. Private Freizeitunfälle → Krankenversicherung." },
  { k: "Arbeitgeberanteil", tp: "L", ch: 4, t: "Der Arbeitgeber zahlt zusätzlich zum Bruttolohn seinen Anteil zur Sozialversicherung (KV 8,75 %, RV 9,3 %, AV 1,3 %, PV 1,8 %) und die Unfallversicherung. Deshalb „kostet“ ein Arbeitnehmer mehr als sein Bruttolohn." },
  { k: "Steuerklasse", tp: "L", ch: 4, t: "Bestimmt die Höhe der monatlichen Lohnsteuer: I ledig, III/V Verheiratete mit unterschiedlichem Einkommen (III niedrige, V hohe Lohnsteuer), IV Verheiratete mit ähnlichem Einkommen. Die endgültige Steuer wird erst mit der Einkommensteuer festgesetzt." },
  { k: "Überstundenzuschlag", tp: "L", ch: 4, t: "Aufschlag auf den Stundenlohn für Mehrarbeit (bei Engelshove Bau 25 %): 23,00 € × 1,25 = 28,75 €. Überstunden erhöhen das Brutto – wegen der Steuerprogression bleibt prozentual oft weniger netto." },
  // Steuer
  { k: "Einkommensteuer", tp: "S", ch: 5, t: "Steuer auf das Jahreseinkommen. Die monatliche Lohnsteuer ist nur eine Vorauszahlung; mit der Steuererklärung wird die endgültige Steuer berechnet → **Erstattung oder Nachzahlung**." },
  { k: "Steuererklärung (freiwillig)", tp: "S", ch: 5, t: "Wer nur Arbeitslohn in Steuerklasse I hat, muss meist keine Erklärung abgeben, darf aber: **bis zu vier Jahre rückwirkend** (für 2026 bis 31.12.2030). Wer abgeben muss: bis 31. Juli des Folgejahres (mit Steuerberatung länger)." },
  { k: "ELSTER", tp: "S", ch: 5, t: "Kostenloses Online-Portal der Finanzverwaltung für die elektronische Steuererklärung. Registrierung mit Zertifikat; der Aktivierungscode kommt per Post (meist innerhalb von ca. zwei Wochen). Belege werden nicht mitgeschickt, sondern aufbewahrt und nur auf Nachfrage vorgelegt." },
  { k: "Lohnsteuerbescheinigung", tp: "S", ch: 5, t: "Jahresübersicht des Arbeitgebers ans Finanzamt: Bruttoarbeitslohn, einbehaltene Lohnsteuer, Soli, Kirchensteuer, Sozialversicherungsbeiträge. Die Zahlen werden in die Anlage N übernommen (meist automatisch)." },
  { k: "Werbungskosten", tp: "S", ch: 5, t: "Ausgaben, die **beruflich veranlasst** sind und selbst getragen wurden: Fahrten zur Arbeit, Arbeitsmittel (Werkzeug, Schutzkleidung), typische Berufskleidung, Gewerkschaftsbeiträge, Fortbildung. Nicht: Privates, normale Alltagskleidung, vom Arbeitgeber erstattete Dinge." },
  { k: "Entfernungspauschale", tp: "S", ch: 5, t: "Ab 2026: **0,38 € je Kilometer der einfachen Entfernung**, ab dem ersten Kilometer, unabhängig vom Verkehrsmittel. Formel: km × Arbeitstage × 0,38 €. Hin- und Rückweg zählen nicht doppelt." },
  { k: "Arbeitnehmer-Pauschbetrag", tp: "S", ch: 5, t: "**1.230 €** Werbungskosten zieht das Finanzamt automatisch ab – auch ohne Belege. Nur der Betrag **darüber** senkt die Steuer zusätzlich." },
  { k: "Zu versteuerndes Einkommen", tp: "S", ch: 5, t: "Bemessungsgrundlage der Einkommensteuer: Bruttoarbeitslohn − Werbungskosten (mind. Pauschbetrag) − Sonderausgaben (z. B. Vorsorgeaufwendungen, Kirchensteuer, Spenden) − weitere Abzüge." },
  { k: "Grenzsteuersatz", tp: "S", ch: 5, t: "Steuersatz auf den **nächsten** verdienten (oder abgesetzten) Euro. Im Unterrichtsmodell für Adem vereinfacht 29 % + 9 % Kirchensteuer darauf → je Euro zusätzlicher Werbungskosten ca. 31,6 Cent Erstattung. Echter Tarif ist progressiv und komplizierter." },
  { k: "Absetzen ≠ Erstattung", tp: "S", ch: 5, t: "Wer 100 € Werbungskosten „absetzt“, bekommt nicht 100 € zurück, sondern nur die Steuer, die darauf entfallen wäre (hier ca. 31,61 €)." },
  { k: "Anlage N", tp: "S", ch: 5, t: "Formular der Steuererklärung für Einkünfte aus nichtselbständiger Arbeit: Werte aus der Lohnsteuerbescheinigung + eigene Werbungskosten. Der Pauschbetrag wird automatisch berücksichtigt und nicht eingetragen." },
  { k: "Sonderausgaben", tp: "S", ch: 5, t: "Weitere absetzbare Ausgaben neben Werbungskosten, z. B. Beiträge zur Altersvorsorge und Kranken-/Pflegeversicherung, gezahlte Kirchensteuer, Spenden." },
  { k: "Einspruch", tp: "S", ch: 5, t: "Rechtsbehelf gegen einen fehlerhaften Steuerbescheid: schriftlich oder über ELSTER, **innerhalb eines Monats nach Bekanntgabe**. Ein per Post versandter Bescheid gilt seit 2025 am **vierten Tag** nach Aufgabe zur Post als bekannt gegeben (fällt das auf Sa/So/Feiertag → nächster Werktag). Kostenlos." },
  // Arbeitsrecht
  { k: "Schriftform der Kündigung", tp: "A", ch: 6, t: "Kündigung nur **schriftlich auf Papier mit eigenhändiger Unterschrift** (§ 623 BGB). E-Mail, SMS, WhatsApp oder mündlich → unwirksam." },
  { k: "Probezeit", tp: "A", ch: 6, t: "Höchstens sechs Monate. Kündigungsfrist **zwei Wochen**, ohne festen Termin. Auch in der Probezeit: Schriftform und – falls vorhanden – Anhörung des Betriebsrats." },
  { k: "Grundkündigungsfrist", tp: "A", ch: 6, t: "**Vier Wochen zum 15. oder zum Monatsende** – gilt für Arbeitnehmer immer (sofern nichts anderes vereinbart) und für Arbeitgeber in den ersten zwei Jahren." },
  { k: "Verlängerte Kündigungsfristen", tp: "A", ch: 6, t: "Nur für Kündigungen **durch den Arbeitgeber**, jeweils zum Monatsende: ab 2 J. 1 Monat · ab 5 J. 2 Monate · ab 8 J. 3 Monate · ab 10 J. 4 Monate · ab 12 J. 5 Monate · ab 15 J. 6 Monate · ab 20 J. 7 Monate. Arbeits- oder Tarifvertrag können abweichen – erst dort nachschauen." },
  { k: "Ordentliche Kündigung", tp: "A", ch: 6, t: "Kündigung unter Einhaltung der Kündigungsfrist." },
  { k: "Außerordentliche Kündigung", tp: "A", ch: 6, t: "Fristlose Kündigung – nur aus **wichtigem Grund**, wenn eine Weiterbeschäftigung bis zum Fristende unzumutbar ist (z. B. erwiesener Diebstahl), innerhalb von zwei Wochen nach Kenntnis. Meist ist vorher eine Abmahnung nötig." },
  { k: "Kündigungsschutzgesetz (KSchG)", tp: "A", ch: 6, t: "Gilt nach **mehr als sechs Monaten** im Betrieb und in Betrieben mit in der Regel **mehr als zehn** Arbeitnehmern. Dann braucht eine Kündigung einen personen-, verhaltens- oder betriebsbedingten Grund (soziale Rechtfertigung)." },
  { k: "Kündigungsgründe", tp: "A", ch: 6, t: "**Personenbedingt:** AN kann die Arbeit dauerhaft nicht leisten, ohne Schuld (z. B. lange Krankheit mit schlechter Prognose). **Verhaltensbedingt:** schuldhafte Pflichtverletzung (z. B. wiederholtes Zuspätkommen nach Abmahnung, Diebstahl). **Betriebsbedingt:** Arbeitsplatz fällt weg (Auftragsmangel, Schließung) – mit Sozialauswahl." },
  { k: "Abmahnung", tp: "A", ch: 6, t: "Drei Bausteine: **Beschreibung** (was genau, wann), **Rüge** (Pflichtverletzung wird beanstandet), **Warnung** (Kündigung im Wiederholungsfall). Vor einer verhaltensbedingten Kündigung in der Regel nötig. Gegen eine unberechtigte Abmahnung: Gegendarstellung zur Personalakte, Entfernung verlangen (notfalls Klage), Betriebsrat einschalten." },
  { k: "Kündigungsschutzklage", tp: "A", ch: 6, t: "Klage beim Arbeitsgericht **innerhalb von drei Wochen** nach Zugang der schriftlichen Kündigung. Wird die Frist versäumt, gilt die Kündigung als wirksam – auch wenn sie eigentlich fehlerhaft war." },
  { k: "Arbeitsuchendmeldung", tp: "A", ch: 6, t: "Bei der Agentur für Arbeit: spätestens drei Monate vor Ende des Arbeitsverhältnisses; erfährt man kurzfristiger davon, **innerhalb von drei Tagen** nach Kenntnis. Sonst droht eine Sperrzeit beim Arbeitslosengeld." },
  { k: "Arbeitszeugnis", tp: "A", ch: 6, t: "Bei Ende des Arbeitsverhältnisses Anspruch auf ein schriftliches Zeugnis; auf Wunsch ein **qualifiziertes** Zeugnis mit Leistung und Verhalten." },
  { k: "Resturlaub", tp: "A", ch: 6, t: "Noch nicht genommener Urlaub wird bis zum Ende möglichst gewährt; was nicht mehr genommen werden kann, wird ausgezahlt (Urlaubsabgeltung)." },
];

/* ---------------- Raumlogik: wer ist wo, Klicks auf Gegenstände ---------------- */
const chapterGE = (n) => S.chapter >= n || S.done;
const ROOMLOGIC = {
  wohnung: { people: () => [["lukas", "a"]] },
  betriebshof: { people: () => [["jan", "a"], ["emre", "b"], chapterGE(1) ? ["mehmet", "c"] : null, chapterGE(5) && !S.flags.benGone ? ["ben", "d"] : null, (S.chapter === 0 || S.chapter === 2) ? ["kruse", "e"] : chapterGE(3) ? ["tim", "e"] : null] },
  baustelle: { people: () => [S.chapter <= 1 && !S.done ? ["dennis", "a"] : ["ole", "a"], ["jan", "b"], ["emre", "c"], chapterGE(3) ? ["tim", "d"] : null, chapterGE(2) ? ["sven", "e"] : null] },
  buero: { people: () => [["kruse", "a"]] },
  pause: { people: () => [["jan", "a"], ["mehmet", "b"], ["emre", "c"], chapterGE(2) ? ["ole", "d"] : null, chapterGE(5) && !S.flags.benGone ? ["ben", "e"] : null] },
  lohn: { people: () => [S.flags.brandtKrank ? ["kruse", "a"] : ["brandt", "a"], chapterGE(3) ? ["mia", "b"] : null] },
  igbau: { people: () => [["sanders", "a"]] },
  br: { people: () => [["sven", "a"], ["mia", "b"]] },
  finanzamt: { people: () => [["petersen", "a"]] },
  gericht: { people: () => [["albrecht", "a"]] },
  agentur: { people: () => [["nowak", "a"]] },
  bank: { people: () => [["okafor", "a"]] },
  autohaus: { people: () => [["meyer", "a"]] },
  kleidung: { people: () => [["brinkmann", "a"]] },
};
const SPOTLABEL = { bett: "Bett", handy: "Smartphone", tisch: "Küchentisch", laptop: "Laptop", karton: "Schuhkarton", schrank: "Kleiderschrank", tuer: "Wohnungstür", tv: "Fernseher", brett: "Schwarzes Brett", lkw: "Lkw", mischer: "Betonmischer", container: "Baucontainer", akten: "Aktenregal", kalender: "Wandkalender", fenster: "Fenster", kaffee: "Kaffeeautomat", spinde: "Spinde", ordner: "Lohnordner", pc: "Computer", plakat: "Plakat", flyer: "Infomaterial", tisch2: "Verhandlungstisch", gesetz: "Gesetzestexte", automat: "Nummernautomat", info: "Anzeige", bank: "Zuschauerbank", terminal: "Info-Terminal", atm: "Geldautomat", auto1: "Kompaktwagen", auto2: "Kombi", regal: "Kleiderständer", spiegel: "Spiegel" };

// Smalltalk: [chapterMin, text]
const TALK = {
  jan: [[0, "Engelshove hat heute wieder diesen Blick. Lieber nicht im Weg rumstehen."], [1, "Tariflohn? Ich sag dir: Wer laut genug ist, kriegt mehr. … Okay, ganz so einfach ist es vielleicht nicht."], [3, "Wenn du mehr Geld willst, sag einfach, du hast ein anderes Angebot. Klappt immer. Behaupte ich jetzt mal."], [4, "Netto ist das neue Brutto. Oder so."], [5, "Steuern? Ich setz einfach alles ab. Auch die Pizza. Ist ja Energie für die Arbeit."], [6, "Ich komm nie zu spät. Ich komm nur … flexibel."]],
  emre: [[0, "Morgen, Adem. Mörtel ist angerührt, du kannst gleich mit der Giebelwand anfangen."], [2, "Ein Betriebsrat ist kein Gegner vom Chef. Er sorgt nur dafür, dass bestimmte Dinge nicht einfach über unsere Köpfe hinweg entschieden werden."], [4, "Kontrollier jeden Monat deine Abrechnung. Ich hab einmal drei Monate lang zu wenig bekommen, bevor ich's gemerkt habe."], [6, "Bei Kündigungen zählt jeder Tag. Drei Wochen sind schneller vorbei, als man denkt."]],
  mehmet: [[1, "Gewerkschaft? Brauch ich nicht. … Obwohl, wenn die mehr Lohn raushandeln, nehm ich den gern mit."], [2, "Ich geh mit Problemen direkt zum Chef. Hat bisher meistens funktioniert. Meistens."], [4, "Ich hab ein Kind bekommen! Bei der Pflegeversicherung zahl ich jetzt weniger, sagt die Brandt."]],
  ole: [[2, "Ich darf den Betriebsrat mitwählen, obwohl ich erst 17 bin? Krass."], [3, "Danke nochmal für die Einweisung am Gerüst letzte Woche!"], [5, "Kann ich als Azubi auch eine Steuererklärung machen? … Lohnt sich bei mir wohl eher nicht."]],
  tim: [[3, "14 Jahre bin ich jetzt hier. Damals gab's noch keinen Betriebsrat."], [6, "Bei 14 Jahren Betriebszugehörigkeit müsste Engelshove mir mit fünf Monaten Frist kündigen. Muss er aber nicht, hoffe ich."]],
  sven: [[2, "Betriebsratssitzung ist Dienstag um zehn. Ja, während der Arbeitszeit – das ist so vorgesehen."], [4, "Wenn's um Überstunden geht, redet der Betriebsrat mit. Auch beim Großauftrag haben wir eine Betriebsvereinbarung."]],
  mia: [[3, "Ich krieg ein festes Gehalt – egal ob der Monat 20 oder 23 Arbeitstage hat."], [5, "Ich mach meine Steuererklärung immer im Februar. Dann ist das Geld vor dem Sommerurlaub da."]],
  kruse: [[0, "Rotermund! Pünktlich. Gut so."], [2, "Ein Betriebsrat … na ja. Wenn's sein muss, dann machen wir das ordentlich."], [3, "Ich zahle gerne gute Leute gut. Aber das Geld muss auch reinkommen."]],
  dennis: [[0, "Brink zahlt nach Tarif, und jedes Jahr gibt's was obendrauf. Kann mich nicht beklagen."]],
  brandt: [[4, "Abrechnungen bitte immer bis zum 25. prüfen – dann kann ich Fehler noch im selben Monat korrigieren."]],
  sanders: [[1, "Tarifverträge fallen nicht vom Himmel. Je mehr Mitglieder, desto stärker die Verhandlungsposition."]],
  petersen: [[5, "Belege bitte nicht mitschicken, nur aufbewahren. Wir melden uns, wenn wir etwas sehen wollen."]],
  albrecht: [[6, "Im Gütetermin versuchen wir zuerst, eine Einigung zu finden. Viele Verfahren enden mit einem Vergleich."]],
  nowak: [[6, "Arbeitsuchend melden geht auch online. Wichtig ist nur: rechtzeitig."]],
  okafor: [[0, "Auf der Kontoübersicht siehst du, was Lernwerte aus euren Arbeitsblättern sind und was fiktive Spielbeträge."]],
  meyer: [[0, "Schauen Sie sich ruhig um. Die Preise sind fair – Probefahrt inklusive."]],
  brinkmann: [[0, "Neue Klamotten? Dann sind Sie hier richtig."]],
  ben: [[5, "Ich bin seit drei Monaten hier. Hoffentlich übersteh ich die Probezeit."]],
};
function smalltalk(id) { const l = (TALK[id] || []).filter(([c]) => S.chapter >= c); if (!l.length) return "Hallo!"; return l[Math.floor(Math.random() * l.length)][1]; }

const BOARD = [
  [0, "Aushang: Ab Montag Baustelle Mühlenweg – Treffpunkt 6:45 Uhr Betriebshof."],
  [2, "Wahlausschreiben: Wahl des Betriebsrats der Engelshove Bau GmbH. Wahlberechtigt sind alle Arbeitnehmer ab 16 Jahren. Wahlvorschläge bis 14 Tage vor der Wahl beim Wahlvorstand."],
  [3, "Betriebsvereinbarung Sommerarbeitszeit: Vom 1. Juni bis 31. August Arbeitsbeginn 6:30 Uhr. Unterzeichnet: K. Engelshove, S. Albers (Betriebsrat)."],
  [4, "Erinnerung der Lohnbuchhaltung: Bitte Lohnabrechnungen prüfen und Fehler bis zum 25. melden. – Brandt"],
  [5, "IG BAU informiert: Gewerkschaftsbeiträge sind als Werbungskosten absetzbar. Jahresbescheinigung liegt im Mitgliederportal."],
  [6, "Betriebsrat informiert: Sprechstunde dienstags 10–11 Uhr. Bei Kündigung, Abmahnung oder Ärger mit der Abrechnung: kommt vorbei!"],
];
