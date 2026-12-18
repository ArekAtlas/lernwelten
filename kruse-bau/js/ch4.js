/* Kapitel 4 – Wo ist mein Geld? (Lohnabrechnung, Steuern und Sozialversicherung) */
"use strict";
const ABK = (title, a1, a2) => ({ title, info: [], qs: [{ l: "Bedeutung", o: ["Lohnsteuer", "Kirchensteuer", "Solidaritätszuschlag", "Krankenversicherung", "Rentenversicherung", "Arbeitslosenversicherung", "Pflegeversicherung"], a: a1 }, { l: "Art", o: ["Steuer", "Sozialversicherung"], a: a2 }] });
T("t4_fehlt", { tp: "L", xp: 20, title: "Wo sind die 1.258,20 €?", who: "lukas", say: "160 Stunden mal 23 € – das wären 3.680 €. Auf dem Konto sind aber nur 2.421,80 € angekommen!",
  type: "num", fields: [{ l: "Fehlbetrag (Brutto − Auszahlung)", a: 1258.2 }, { l: "Ausgezahlter Anteil am Bruttolohn", a: 65.81, u: "%", tol: .06, dec: 2 }],
  hints: ["3.680,00 € − 2.421,80 €", "Prozentsatz = Auszahlung ÷ Brutto × 100"],
  explain: "1.258,20 € werden abgezogen. Lukas bekommt 2.421,80 ÷ 3.680 × 100 ≈ 65,8 % seines Bruttolohns ausgezahlt." });
T("t4_abk", { tp: "L", xp: 35, title: "Minispiel: Die interaktive Lohnabrechnung – Abkürzungen", who: "brandt", say: "Na, Herr Rotermund, Ihre erste genaue Prüfung? Fangen wir mit den Abkürzungen an. Was bedeuten die – und ist das eine Steuer oder ein Sozialversicherungsbeitrag?",
  doc: "lohn_lukas", type: "cases", size: "", cases: [ABK("LSt", 0, 0), ABK("KiSt", 1, 0), ABK("SolZ", 2, 0), ABK("KV", 3, 1), ABK("RV", 4, 1), ABK("AV", 5, 1), ABK("PV", 6, 1)].map((c) => Object.assign(c, { why: "Steuern: LSt, KiSt, SolZ · Sozialversicherung: KV, RV, AV, PV." })),
  explain: "Steuern (LSt, KiSt, SolZ) gehen ans Finanzamt, Sozialversicherungsbeiträge (KV, RV, AV, PV) an die Sozialversicherungsträger.", unlock: ["Lohnsteuer (LSt)", "Kirchensteuer (KiSt)", "Solidaritätszuschlag (SolZ)"] });
T("t4_uvsteuer", { tp: "L", xp: 25, title: "Steuer oder Versicherung?", type: "combo", parts: [
  { type: "choice", q: "Warum steht auf Lukas' Abrechnung kein Beitrag zur gesetzlichen Unfallversicherung?", opts: ["Weil die Beiträge zur Unfallversicherung allein der Arbeitgeber trägt.", "Weil Maurer nicht unfallversichert sind.", "Weil die Unfallversicherung in der Krankenversicherung enthalten ist.", "Weil Lukas eine private Unfallversicherung hat."], a: 0, why: [null, "Falsch – gerade am Bau ist die Unfallversicherung (BG BAU) wichtig.", "Falsch – die Unfallversicherung ist ein eigener Zweig.", "Davon steht nichts in der Abrechnung."] },
  { type: "choice", q: "Lukas behauptet: „Eigentlich sind die ganzen Sozialversicherungsbeiträge doch auch nur Steuern.“ Welche Antwort ist richtig?", opts: ["Stimmt nicht: Steuern finanzieren allgemeine öffentliche Aufgaben ohne direkte Gegenleistung; Sozialversicherungsbeiträge sind zweckgebunden und begründen Ansprüche auf Leistungen (z. B. Rente, Arbeitslosengeld).", "Stimmt: Beides geht an den Staat und wird beliebig verwendet.", "Stimmt: Beides wird vom Finanzamt eingezogen."], a: 0 }],
  explain: "Steuern finanzieren z. B. Schulen, Straßen, Polizei und Feuerwehr. Sozialversicherungsbeiträge sichern Risiken ab – wer einzahlt, erwirbt Ansprüche.", unlock: ["Steuern vs. Sozialversicherung", "Unfallversicherung (UV)"] });
T("t4_versich", { tp: "L", xp: 40, title: "Minispiel: Das Versicherungsbüro", who: "sven", say: "Sprechstunde im Betriebsrat – heute wollen alle wissen, wer eigentlich zahlt. Hilf mir mal!",
  type: "match", cats: [["kv", "KV"], ["rv", "RV"], ["av", "AV"], ["pv", "PV"], ["uv", "UV"]], rows: [
    { t: "Lukas verletzt sich beim privaten Fußballspielen.", a: "kv", why: "Freizeitunfall → Krankenversicherung (die Unfallversicherung gilt nur für Arbeit und Arbeitsweg)." },
    { t: "Ein Kollege stürzt auf der Baustelle vom Gerüst.", a: "uv", why: "Arbeitsunfall → gesetzliche Unfallversicherung (BG BAU)." },
    { t: "Ein Mitarbeiter verliert wegen fehlender Aufträge seinen Arbeitsplatz.", a: "av", why: "Arbeitslosengeld → Arbeitslosenversicherung." },
    { t: "Ein ehemaliger Maurer braucht im Alter einen Pflegedienst.", a: "pv", why: "Pflegebedürftigkeit → Pflegeversicherung." },
    { t: "Ein Mitarbeiter erreicht die Regelaltersgrenze und geht in Rente.", a: "rv", why: "Altersrente → Rentenversicherung." },
    { t: "Lukas verunglückt auf dem direkten Weg zur Arbeit.", a: "uv", why: "Wegeunfall auf dem direkten Weg → Unfallversicherung." },
    { t: "Tim hat nach Jahren im Baulärm eine Lärmschwerhörigkeit (anerkannte Berufskrankheit).", a: "uv", why: "Berufskrankheit → Unfallversicherung." },
    { t: "Emre ist sieben Wochen krank – ab der 7. Woche gibt es Krankengeld.", a: "kv", why: "Nach sechs Wochen Lohnfortzahlung zahlt die Krankenkasse Krankengeld." },
    { t: "Ein Kollege kann nach einem Bandscheibenvorfall dauerhaft nur noch wenige Stunden arbeiten.", a: "rv", why: "Erwerbsminderungsrente und Reha → Rentenversicherung." }],
  hints: ["Arbeit + Arbeitsweg + Berufskrankheit = Unfallversicherung. Freizeit = Krankenversicherung."],
  explain: "Die fünf Säulen: Kranken-, Renten-, Arbeitslosen-, Pflege- und Unfallversicherung.", unlock: ["Krankenversicherung (KV)", "Rentenversicherung (RV)", "Arbeitslosenversicherung (AV)", "Pflegeversicherung (PV)"] });
const SATZ = `<div class="info"><h4>Beitragssätze 2026 (Arbeitnehmeranteil)</h4>KV 8,75 % (14,6 % + Ø-Zusatzbeitrag 2,9 %, halbiert) · RV 9,3 % · AV 1,3 % · PV 1,8 % + 0,6 % Zuschlag für Kinderlose ab 23 = 2,4 % · Kirchensteuer NRW: 9 % der Lohnsteuer · Unfallversicherung: nur Arbeitgeber</div>`;
T("t4_sv", { tp: "L", xp: 35, title: "Stimmen die Sozialversicherungsbeiträge?", info: SATZ, doc: "lohn_lukas",
  type: "num", q: "Berechne Lukas' Arbeitnehmeranteile (Brutto 3.680,00 €; kinderlos, 24 Jahre). Runde auf zwei Nachkommastellen.", fields: [{ l: "KV (8,75 %)", a: 322 }, { l: "RV (9,3 %)", a: 342.24 }, { l: "AV (1,3 %)", a: 47.84 }, { l: "PV (2,4 %)", a: 88.32 }, { l: "<b>Summe Sozialversicherung</b>", a: 800.4 }],
  hints: ["Beitrag = Brutto × Prozentsatz ÷ 100, z. B. 3.680 × 0,0875.", "Lukas ist kinderlos und über 23 → PV 1,8 % + 0,6 %."],
  explain: "KV 322,00 + RV 342,24 + AV 47,84 + PV 88,32 = 800,40 € – alles stimmt mit der Abrechnung überein.", unlock: ["Arbeitgeberanteil"] });
T("t4_pv", { tp: "L", xp: 20, title: "Pflegeversicherung: Warum zahlt Lukas mehr?", type: "combo", parts: [
  { type: "choice", q: "Warum zahlt Lukas bei der Pflegeversicherung mehr als sein Arbeitgeber?", opts: ["Weil er kinderlos und älter als 23 ist – den Zuschlag von 0,6 % zahlt er allein.", "Weil Arbeitnehmer immer mehr zahlen als Arbeitgeber.", "Weil er in der Kirche ist.", "Weil er Steuerklasse I hat."], a: 0 },
  { type: "num", q: "Wie hoch wäre Lukas' Pflegeversicherungsbeitrag, wenn er ein Kind hätte?", fields: [{ l: "PV mit einem Kind (1,8 %)", a: 66.24 }] }],
  explain: "3.680 € × 1,8 % = 66,24 €. Mit einem Kind entfällt der Kinderlosenzuschlag." });
T("t4_steuern", { tp: "L", xp: 25, title: "Stimmen die Steuerabzüge?", doc: "lohn_lukas", info: `<div class="info">Die Lohnsteuer beträgt in der Musterabrechnung <b>420,00 €</b> (vereinfachter Musterwert).</div>`,
  type: "num", fields: [{ l: "Kirchensteuer (9 % der Lohnsteuer)", a: 37.8 }, { l: "Summe aller Steuerabzüge", a: 457.8 }, { l: "Nettolohn, wenn Lukas nicht kirchensteuerpflichtig wäre", a: 2459.6 }],
  hints: ["Kirchensteuer = 9 % von der Lohnsteuer – nicht vom Brutto!", "Steuern: LSt + KiSt + SolZ."],
  explain: "420 × 9 % = 37,80 € · 420 + 37,80 + 0 = 457,80 € · ohne Kirchensteuer: 2.421,80 + 37,80 = 2.459,60 €." });
T("t4_alt", { tp: "L", xp: 35, title: "Alte Abrechnung (21 €) nachrechnen", info: SATZ + `<div class="info">Vorher: 21,00 € × 160 Std. · Lohnsteuer (vorgegeben): <b>340,00 €</b> · Soli 0,00 €</div>`,
  type: "num", q: "Ergänze Lukas' Abrechnung mit dem alten Stundenlohn.", fields: [{ l: "Bruttolohn", a: 3360 }, { l: "Kirchensteuer", a: 30.6 }, { l: "KV", a: 294 }, { l: "RV", a: 312.48 }, { l: "AV", a: 43.68 }, { l: "PV", a: 80.64 }, { l: "Gesamtabzüge", a: 1101.4 }, { l: "<b>Nettolohn</b>", a: 2258.6 }],
  hints: ["Gesamtabzüge = LSt + KiSt + KV + RV + AV + PV.", "Netto = Brutto − Gesamtabzüge."],
  explain: "Alt: 3.360 € brutto → 2.258,60 € netto. Neu: 3.680 € brutto → 2.421,80 € netto." });
T("t4_vergl", { tp: "L", xp: 30, title: "Hat sich die Lohnerhöhung gelohnt?", type: "combo", parts: [
  { type: "num", q: "Vergleiche alt (21 €) und neu (23 €).", fields: [{ l: "Anstieg Bruttolohn pro Monat", a: 320 }, { l: "Anstieg Nettolohn pro Monat", a: 163.2 }, { l: "Anteil der Bruttoerhöhung, der netto ankommt", a: 51, u: "%", tol: .06 }, { l: "Zusätzliches Netto im Jahr (12 Monate)", a: 1958.4 }] },
  { type: "choice", q: "Beurteile Lukas' Aussage: „Jetzt habe ich jeden Monat 320 € mehr auf meinem Konto!“", opts: ["Falsch: Es kommen nur 163,20 € netto an – etwa die Hälfte. Trotzdem hat sich die Erhöhung gelohnt: knapp 2.000 € mehr im Jahr, und die höheren Beiträge erhöhen z. B. auch Rentenansprüche.", "Richtig: Brutto und netto steigen immer gleich stark.", "Die Erhöhung hat sich nicht gelohnt, weil fast alles weg ist."], a: 0 }],
  explain: "163,20 ÷ 320 × 100 = 51 %. Netto ist nicht gleich brutto – aber eine Erhöhung lohnt sich trotzdem." });
T("t4_jan_find", { tp: "L", xp: 35, title: "Minispiel: Der Lohnabrechnungsdetektiv", who: "jan", say: "Bei mir sind nur 2.373,96 € angekommen! Wir haben denselben Lohn, dieselben Stunden und dieselben persönlichen Daten. Da stimmt was nicht.",
  type: "combo", parts: [
    { type: "num", q: "Wie viel weniger bekommt Jan als Lukas?", fields: [{ l: "Differenz der Auszahlungsbeträge", a: 47.84 }] },
    { type: "clicktext", q: "Vergleiche Jans Abrechnung mit der von Lukas (Akten). Klicke die fehlerhafte Position an.", table: true, before: slipTop(SLIP.janNov), segs: slipSegs(SLIP.janNov, { AV: true }), after: `<div class="foot">Vereinfachte Musterabrechnung für Unterrichtszwecke.</div>` }],
  hints: ["Vergleiche die Differenz der Nettolöhne mit den einzelnen Abzugsbeträgen.", "Bei Lukas steht AV 47,84 € – bei Jan …?"],
  explain: "Die Arbeitslosenversicherung ist bei Jan genau doppelt so hoch: 95,68 € statt 47,84 €." });
T("t4_jan_calc", { tp: "L", xp: 30, title: "Den Fehler nachrechnen", type: "combo", parts: [
  { type: "num", q: "Rechne nach (Material: Beitragssätze).", fields: [{ l: "Richtiger AV-Beitrag für Jan (1,3 %)", a: 47.84 }, { l: "Jans richtiger Nettolohn", a: 2421.8 }, { l: "Verlust, wenn der Fehler 12 Monate unbemerkt bliebe", a: 574.08 }] },
  { type: "choice", q: "Welcher Fehler ist vermutlich passiert?", opts: ["Es wurde der Gesamtbeitrag von 2,6 % abgezogen – also auch der Arbeitgeberanteil.", "Jan wurde in die falsche Steuerklasse eingestuft.", "Jan wurde die Kirchensteuer doppelt abgezogen.", "Jans Stundenlohn wurde falsch eingetragen."], a: 0 }],
  explain: "3.680 × 2,6 % = 95,68 €. Richtig wären 1,3 % = 47,84 €. Netto: 2.373,96 + 47,84 = 2.421,80 €. Pro Jahr: 47,84 × 12 = 574,08 €." });
T("t4_jan_msg", { tp: "L", xp: 25, title: "Korrektur bei der Lohnbuchhaltung verlangen", type: "build", q: "Stelle eine kurze, sachliche Nachricht von Jan an die Lohnbuchhaltung zusammen.",
  head: "<b>An: Lohnbuchhaltung Kruse Bau (Frau Brandt)</b><br><b>Betreff:</b> Lohnabrechnung November 2026 – Personalnr. 017<br><br>",
  blocks: [
    { t: "Sehr geehrte Frau Brandt,", ok: true },
    { t: "in meiner Lohnabrechnung für November 2026 ist der Beitrag zur Arbeitslosenversicherung mit 95,68 € angegeben.", ok: true },
    { t: "Der Arbeitnehmeranteil beträgt 1,3 % von 3.680,00 €, also 47,84 €. Vermutlich wurde der Gesamtbeitrag von 2,6 % abgezogen.", ok: true },
    { t: "Ich bitte Sie, die Abrechnung zu korrigieren und mir die zu viel abgezogenen 47,84 € zu erstatten.", ok: true },
    { t: "Mit freundlichen Grüßen\nJan Tenbrink", ok: true },
    { t: "Ihr habt mich mal wieder abgezockt!!!", ok: false, why: "Unsachlich – das verärgert nur." },
    { t: "Falls das nicht sofort korrigiert wird, kündige ich.", ok: false, why: "Eine Drohung ist unangemessen – Fehler passieren." },
    { t: "Außerdem finde ich meinen Stundenlohn generell zu niedrig.", ok: false, why: "Gehört nicht in diese Nachricht – das ist ein Thema für eine Lohnverhandlung mit Herrn Kruse." }],
  explain: "Sachlich, konkret mit Zahlen, klare Bitte um Korrektur und Erstattung – so wird ein Fehler schnell behoben." });
T("t4_stunden", { tp: "L", xp: 35, title: "Freitag, 13:40 Uhr: Der Stundenzettel", who: "kruse", say: "Frau Brandt ist krank und die Dezember-Abrechnungen müssen heute raus. Rotermund, Sie können doch rechnen – fangen Sie mit Tenbrinks Stundenzettel an.",
  doc: "stundenzettel", type: "num", q: "Normalarbeitszeit 40 Std./Woche · Überstundenzuschlag 25 % auf 23,00 €", fields: [{ l: "Stunden gesamt im Dezember", a: 174, u: "Std.", dec: 0, tol: 0 }, { l: "Überstunden gesamt", a: 14, u: "Std.", dec: 0, tol: 0 }, { l: "Normallohn (160 Std. × 23,00 €)", a: 3680 }, { l: "Stundensatz Überstunde (mit 25 %)", a: 28.75 }, { l: "Überstundenlohn", a: 402.5 }, { l: "<b>Gesamtbrutto Dezember</b>", a: 4082.5 }, { l: "Mehrverdienst einer Überstunde ggü. Normalstunde", a: 5.75 }],
  hints: ["Wochensummen: 43, 45, 42, 44 Stunden.", "Überstunden pro Woche = Wochensumme − 40.", "23,00 € × 1,25 = 28,75 €."],
  explain: "174 Std., davon 14 Überstunden · 3.680,00 € + 14 × 28,75 € = 4.082,50 € brutto · eine Überstunde bringt 5,75 € mehr.", unlock: ["Überstundenzuschlag"] });
T("t4_dez", { tp: "L", xp: 35, title: "Was bleibt von den Überstunden übrig?", info: SATZ + `<div class="info">Dezember: Brutto 4.082,50 € · Lohnsteuer (vorgegeben) <b>540,00 €</b> · Soli 0,00 € · Jan: Steuerklasse I, rk, kinderlos, 25 Jahre</div>`,
  type: "num", q: "Vervollständige Jans Dezember-Abrechnung (auf Cent runden).", fields: [{ l: "Kirchensteuer", a: 48.6 }, { l: "KV", a: 357.22 }, { l: "RV", a: 379.67 }, { l: "AV", a: 53.07 }, { l: "PV", a: 97.98 }, { l: "Gesamtabzüge", a: 1476.54 }, { l: "<b>Nettolohn</b>", a: 2605.96 }],
  hints: ["4.082,50 × 8,75 % = 357,21875 → 357,22 €", "Gesamtabzüge = 540 + KiSt + KV + RV + AV + PV"],
  explain: "Dezember: 1.476,54 € Abzüge, 2.605,96 € netto." });
T("t4_dez2", { tp: "L", xp: 25, title: "Überstunden vs. Lohnerhöhung", type: "combo", parts: [
  { type: "num", q: "Vergleiche November (2.421,80 € netto) mit Dezember.", fields: [{ l: "Anstieg brutto", a: 402.5 }, { l: "Anstieg netto", a: 184.16 }, { l: "Anteil, der netto bleibt", a: 45.75, u: "%", tol: .06 }] },
  { type: "choice", q: "Bei Lukas' Lohnerhöhung blieben 51 % netto, bei Jans Überstunden nur rund 46 %. Warum? (Lohnsteuer: +80 € bei Lukas, +120 € bei Jan)", opts: ["Die Lohnsteuer steigt mit höherem Einkommen überproportional (progressiver Tarif) – bei Jans größerem Zuwachs steigt sie stärker.", "Überstunden sind sozialversicherungsfrei.", "Für Überstunden gibt es einen höheren Kirchensteuersatz.", "Weil Jan in einer anderen Steuerklasse ist."], a: 0 }],
  explain: "Lukas: LSt +80 € auf +320 € brutto (25 %). Jan: LSt +120 € auf +402,50 € brutto (≈ 30 %). Die Sozialversicherung bleibt prozentual gleich; die Steuer steigt progressiv." });
T("t4_ag", { tp: "L", xp: 40, title: "Wer verdient eigentlich mit?", who: "kruse", say: "Lukas kostet mich viel mehr, als ihr auf dem Konto seht. Rechnen Sie's mir mal vor, Rotermund.",
  type: "combo", parts: [
    { type: "num", q: "Arbeitgeberanteile für Lukas (Brutto 3.680 €): KV 8,75 % · RV 9,3 % · AV 1,3 % · PV 1,8 %", fields: [{ l: "KV", a: 322 }, { l: "RV", a: 342.24 }, { l: "AV", a: 47.84 }, { l: "PV", a: 66.24 }, { l: "<b>Summe Arbeitgeberanteile</b>", a: 778.32 }, { l: "<b>Gesamtkosten für Kruse</b> (Brutto + AG-Anteile)", a: 4458.32 }] },
    { type: "num", q: "Wohin gehen die Gesamtkosten? (Prozent auf eine Nachkommastelle)", fields: [{ l: "Lukas (Nettolohn) in €", a: 2421.8 }, { l: "… in % der Gesamtkosten", a: 54.3, u: "%", tol: .06, dec: 1 }, { l: "Finanzamt (LSt + KiSt + SolZ) in €", a: 457.8 }, { l: "… in %", a: 10.3, u: "%", tol: .06, dec: 1 }, { l: "Sozialversicherungen (AN + AG) in €", a: 1578.72 }, { l: "… in %", a: 35.4, u: "%", tol: .06, dec: 1 }] },
    { type: "choice", q: "Nicht eingerechnet ist die Unfallversicherung (BG BAU). Wer zahlt sie – und was hat Lukas davon?", opts: ["Allein der Arbeitgeber; Lukas ist bei Arbeits- und Wegeunfällen sowie Berufskrankheiten abgesichert.", "Lukas allein, über die Lohnsteuer.", "Arbeitgeber und Arbeitnehmer je zur Hälfte; sie zahlt bei Freizeitunfällen."], a: 0 },
    { type: "choice", q: "Kruse: „Lukas kostet mich über 4.400 €, und bei ihm kommen nur 2.400 € an.“ Was könnte Lukas sachlich antworten?", opts: ["„Ein großer Teil geht in die Sozialversicherung – davon profitiere ich später, z. B. durch Rente und Absicherung bei Krankheit oder Arbeitslosigkeit.“", "„Dafür erwirtschafte ich mit meiner Arbeit mehr als diese Kosten – sonst würden Sie mich nicht beschäftigen.“", "„Das ist Ihr Problem, nicht meins.“"], a: [0, 1] }],
  explain: "Brutto 3.680 € + 778,32 € AG-Anteile = 4.458,32 €. Davon: 54,3 % netto an Lukas, 10,3 % ans Finanzamt, 35,4 % an die Sozialversicherungen." });
T("t4_emre_kopf", { tp: "L", xp: 20, title: "Fehlerjagd Level 2: Die Kopfdaten", who: "emre", say: "Lukas, du bist doch inzwischen der Abrechnungsprofi. Ich glaub, ich bekomme zu wenig. Schau mal!",
  type: "match", q: "Welche Angabe im Kopf der Abrechnung beeinflusst welchen Abzug?", cats: [["lst", "Lohnsteuer (und damit KiSt/Soli)"], ["kist", "Kirchensteuer"], ["pv", "Pflegeversicherung"]], rows: [
    { t: "Steuerklasse", a: "lst", why: "Die Steuerklasse bestimmt die Höhe der Lohnsteuer – und damit auch Kirchensteuer und Soli, die daran hängen." },
    { t: "Konfession", a: "kist", why: "Keine Konfession → keine Kirchensteuer." },
    { t: "Kinder / Alter", a: "pv", why: "Kinderlose ab 23 zahlen den PV-Zuschlag; ab dem zweiten Kind gibt es Abschläge." }],
  explain: "Die Kopfdaten sind der Schnellcheck jeder Abrechnung.", unlock: ["Steuerklasse"] });
T("t4_emre_find", { tp: "L", xp: 40, title: "Fehlerjagd Level 2: Drei versteckte Fehler", info: SATZ,
  type: "clicktext", q: "In Emres Abrechnung sind <b>drei Fehler</b>. Klicke sie an.", table: true, before: slipTop(SLIP.emreNov), segs: slipSegs(SLIP.emreNov, { KiSt: true, PV: true, total: true }), after: `<div class="foot">Vereinfachte Musterabrechnung für Unterrichtszwecke.</div>`,
  hints: ["Vergleiche die Konfession im Kopf mit der Kirchensteuer.", "Emre hat ein Kind. Prüfe die Pflegeversicherung.", "Addiere die Einzelabzüge selbst und vergleiche mit „Gesamtabzüge“."],
  explain: "1) Kirchensteuer 17,10 €, obwohl Emre keiner Konfession angehört. 2) PV 94,08 € (2,4 %) statt 70,56 € (1,8 %) – Emre hat ein Kind. 3) Die Gesamtabzüge sind falsch addiert: Die Einzelbeträge ergeben 1.059,70 €, nicht 1.069,70 €." });
T("t4_emre_calc", { tp: "L", xp: 35, title: "Fehlerprotokoll für Emre", type: "num", q: "Berechne die richtigen Werte (Brutto 3.920 €, LSt 190 €).", fields: [{ l: "Richtige Kirchensteuer", a: 0 }, { l: "Richtige Pflegeversicherung (1,8 %)", a: 70.56 }, { l: "Richtige Gesamtabzüge", a: 1019.08 }, { l: "Richtiger Auszahlungsbetrag", a: 2900.92 }, { l: "So viel hat Emre zu wenig bekommen", a: 50.62 }],
  hints: ["Gesamtabzüge = 190 + 0 + 0 + 343,00 + 364,56 + 50,96 + 70,56", "Zu wenig = richtiger Auszahlungsbetrag − 2.850,30 €"],
  explain: "Richtige Abzüge 1.019,08 € → Auszahlung 2.900,92 €. Emre fehlen 50,62 € (17,10 € KiSt + 23,52 € PV + 10,00 € Rechenfehler)." });
T("t4_schnell", { tp: "L", xp: 20, title: "Schnellchecks für jede Abrechnung", type: "choice", q: "Mit welchen Schnellchecks hätte Emre die Fehler bemerken können, ohne alles nachzurechnen?", opts: ["Kopfdaten (Konfession, Kinder, Steuerklasse) mit den Abzügen vergleichen – z. B. keine Konfession, aber Kirchensteuer?", "Auszahlung mit dem Vormonat vergleichen: Hat sich etwas ohne Grund verändert?", "Die Einzelabzüge grob addieren und mit „Gesamtabzüge“ vergleichen.", "Nur den Auszahlungsbetrag ansehen – der Rest ist egal.", "Abrechnungen ungelesen abheften, die Buchhaltung macht schon keine Fehler."], a: [0, 1, 2],
  explain: "Abrechnungen jeden Monat kurz prüfen lohnt sich – auch ohne Rechenprofi zu sein. Fehler passieren, und man kann eine Korrektur verlangen." });
T("t4_skl", { tp: "L", xp: 15, title: "Steuerklasse und Jahresausgleich", type: "choice", q: "Emre ist verheiratet und hat Steuerklasse III, seine Frau Steuerklasse V. Welche Aussage stimmt?", opts: ["In Klasse III ist die monatliche Lohnsteuer niedrig, in Klasse V hoch. Die endgültige Steuer des Paares wird erst mit der Steuererklärung festgesetzt.", "Mit Klasse III zahlt Emre am Ende des Jahres garantiert weniger Steuern als mit Klasse IV.", "Die Steuerklasse beeinflusst die Sozialversicherungsbeiträge.", "In Klasse V muss man keine Lohnsteuer zahlen."], a: 0,
  explain: "Die Steuerklasse verteilt nur die monatlichen Vorauszahlungen. Die tatsächliche Jahressteuer ergibt sich aus der Einkommensteuer – deshalb müssen Paare mit III/V eine Steuererklärung abgeben. Das ist das Thema des nächsten Kapitels." });

CHAPTERS.push({
  title: "Kapitel 4 – Wo ist mein Geld?", tp: "L", topic: true, when: "November und Dezember 2026",
  intro: "Seit Juli verdient Lukas 23 € pro Stunde – die Abrechnungen hat er bisher nur überflogen. Ende November schaut er zum ersten Mal genau hin: 3.680 € brutto, aber nur 2.421,80 € auf dem Konto. Wo sind die übrigen 1.258,20 €?",
  steps: [
    { title: "Kontostand prüfen", desc: "Schau am Laptop in der Wohnung ins Online-Banking.", loc: "wohnung", at: "laptop", run: async () => {
      S.date = "Montag, 30. November 2026";
      money(2421.8, "Lohn November 2026 (netto, Musterabrechnung)", "lw");
      await say("lukas", "Moment mal. 160 Stunden mal 23 € – das wären 3.680 €. Da fehlt doch was!"); Dlg.close();
      await runTask("t4_fehlt");
      await say("lukas", "Über ein Drittel weg! Ich geh zur Lohnbuchhaltung."); Dlg.close();
    } },
    { title: "Die Lohnabrechnung verstehen", desc: "Frau Brandt in der Lohnbuchhaltung erklärt.", loc: "lohn", at: "brandt", run: async () => {
      meet("brandt"); giveDoc("lohn_lukas");
      await runTask("t4_abk"); await runTask("t4_uvsteuer"); Dlg.close();
    } },
    { title: "Sprechstunde: Wer zahlt was?", desc: "Im Betriebsratsbüro ist Sprechstunde.", loc: "br", at: "sven", run: async () => { await runTask("t4_versich"); Dlg.close(); } },
    { title: "Abzüge nachrechnen", desc: "Zurück zur Lohnbuchhaltung – Beiträge prüfen.", loc: "lohn", at: "brandt", run: async () => {
      await runTask("t4_sv"); await runTask("t4_pv"); await runTask("t4_steuern");
      await say("brandt", "Alles korrekt, sehen Sie? Und vergleichen Sie ruhig mal mit Ihrer alten Abrechnung."); giveDoc("lohn_lukas_alt"); Dlg.close();
    } },
    { title: "Alt gegen neu: Hat es sich gelohnt?", desc: "Am Laptop alte und neue Abrechnung vergleichen.", loc: "wohnung", at: "laptop", run: async () => {
      await runTask("t4_alt"); await runTask("t4_vergl");
      sms("jan", "Alter, kannst du mal meine Abrechnung checken? Irgendwas stimmt da nicht.");
      Dlg.close();
    } },
    { title: "Der Lohnabrechnungsdetektiv", desc: "Jan wartet im Pausenraum mit seiner Abrechnung.", loc: "pause", at: "jan", run: async () => {
      giveDoc("lohn_jan"); await runTask("t4_jan_find"); await runTask("t4_jan_calc"); Dlg.close();
    } },
    { title: "Korrektur verlangen", desc: "Bring Jans Fall in die Lohnbuchhaltung.", loc: "lohn", at: "brandt", run: async () => {
      await runTask("t4_jan_msg");
      await say("brandt", "Oh je – da hab ich bei Herrn Tenbrink den Gesamtbeitrag erwischt. Danke! Ich korrigiere das sofort, die 47,84 € kommen mit der nächsten Abrechnung.");
      await say("jan", "Ich schulde dir ein Bier. Oder zwei."); fx({ rep: 8 }); Dlg.close();
    } },
    { title: "Einsatz in der Lohnbuchhaltung", desc: "Freitag, 13:40 Uhr: Herr Kruse braucht Verstärkung in der Lohnbuchhaltung.", loc: "lohn", at: "kruse", pre: () => { S.flags.brandtKrank = true; S.date = "Freitag, 18. Dezember 2026"; }, run: async () => {
      giveDoc("stundenzettel");
      await runTask("t4_stunden"); await runTask("t4_dez"); await runTask("t4_dez2"); await runTask("t4_ag");
      await say("kruse", "Respekt, Rotermund. Ich glaube, ich habe Sie bisher unterschätzt."); fx({ trust: 6 }); Dlg.close();
      S.flags.brandtKrank = false;
    } },
    { title: "Fehlerjagd Level 2: Emres Abrechnung", desc: "Emre wartet im Pausenraum.", loc: "pause", at: "emre", run: async () => {
      giveDoc("lohn_emre"); await runTask("t4_emre_kopf"); await runTask("t4_emre_find"); await runTask("t4_emre_calc"); await runTask("t4_schnell"); await runTask("t4_skl");
      await say("emre", "50,62 €! Danke, Lukas. Ich geh gleich zu Frau Brandt."); fx({ rep: 5 }); Dlg.close();
    } },
  ],
  end: async () => { achieve("detektiv"); },
});
