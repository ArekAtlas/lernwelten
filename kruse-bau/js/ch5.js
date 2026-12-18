/* Kapitel 5 – Geld zurück vom Staat (Einkommensteuererklärung) */
"use strict";
const MODELL = `<div class="info"><h4>Vereinfachtes Unterrichtsmodell</h4>Dies ist <b>kein echter Steuerrechner</b>. Wir rechnen wie im Arbeitsblatt mit einem vereinfachten Grenzsteuersatz von <b>29 %</b> plus <b>9 % Kirchensteuer</b> auf diese Steuer. Pendlerpauschale (0,38 €/km ab dem 1. km) und Pauschbetrag (1.230 €) entsprechen dem geltenden Recht 2026.</div>`;
const PENDLER_SVG = `<svg viewBox="0 0 420 150" style="width:100%;max-width:520px;background:#2a3a2a;border-radius:10px;margin:6px 0">
<rect x="0" y="60" width="420" height="16" fill="#3a3c42"/><rect x="190" y="0" width="16" height="150" fill="#3a3c42"/>
<path d="M30 40 C 90 40, 120 68, 198 68 S 300 68, 360 100" stroke="#f2a33a" stroke-width="4" fill="none" stroke-dasharray="8 5"/>
<path d="M120 120 C 150 110, 170 90, 198 80 S 300 90, 360 100" stroke="#5b9ae0" stroke-width="4" fill="none" stroke-dasharray="8 5"/>
<rect x="14" y="26" width="30" height="22" fill="#8b4a3c"/><text x="8" y="20" fill="#fff" font-size="11" font-family="sans-serif">Wohnung Lukas</text>
<rect x="106" y="112" width="26" height="20" fill="#6a5a7a"/><text x="86" y="146" fill="#fff" font-size="11" font-family="sans-serif">Wohnung Jan</text>
<rect x="352" y="90" width="40" height="26" fill="#c0562f"/><text x="330" y="134" fill="#fff" font-size="11" font-family="sans-serif">Betriebshof Kruse</text>
<text x="70" y="58" fill="#f2a33a" font-size="13" font-weight="bold" font-family="sans-serif">22 km</text><text x="230" y="110" fill="#5b9ae0" font-size="13" font-weight="bold" font-family="sans-serif">9 km</text></svg>`;

T("t5_mythos", { tp: "S", xp: 30, title: "Mythos oder Fakt?", who: "jan", say: "Ende Februar waren wieder 800 € vom Finanzamt auf meinem Konto. Einfach so! Das Geld bekommt nur, wer eine Steuererklärung macht.",
  type: "tf", labels: ["Fakt", "Mythos"], rows: [
    { t: "Die Lohnsteuer auf der Lohnabrechnung ist die endgültige Steuer des Jahres.", a: false, why: "Mythos: Die Lohnsteuer ist eine Vorauszahlung auf die Einkommensteuer. Die endgültige Steuer steht erst nach der Steuererklärung fest." },
    { t: "Wer eine Steuererklärung abgibt, bekommt immer Geld zurück.", a: false, why: "Mythos: Es kann auch eine Nachzahlung herauskommen – z. B. bei Steuerklasse III/V oder Nebeneinkünften." },
    { t: "Belege muss man nicht mit der Steuererklärung einschicken, aber aufbewahren.", a: true, why: "Fakt: Belege nur auf Nachfrage des Finanzamts vorlegen." },
    { t: "Für die freiwillige Steuererklärung hat man bis zu vier Jahre rückwirkend Zeit.", a: true, why: "Fakt: Für 2026 also bis zum 31.12.2030." },
    { t: "Die elektronische Steuererklärung über ELSTER kostet Gebühren beim Finanzamt.", a: false, why: "Mythos: ELSTER ist kostenlos." },
    { t: "Man kann nur Ausgaben absetzen, die mit dem Beruf zu tun haben.", a: false, why: "Mythos: Daneben gibt es z. B. Sonderausgaben (Altersvorsorge, Spenden, Kirchensteuer) und außergewöhnliche Belastungen." }],
  explain: "Die freiwillige Steuererklärung kann sich lohnen – garantiert ist eine Erstattung aber nicht.", unlock: ["Einkommensteuer", "Steuererklärung (freiwillig)", "ELSTER"] });
T("t5_lstb", { tp: "S", xp: 35, title: "Die Lohnsteuerbescheinigung prüfen", doc: "lstb", info: `<div class="info">Lukas verdiente im 1. Halbjahr 21,00 €, ab Juli 23,00 € pro Stunde (je 160 Std./Monat). Lohnsteuer monatlich 340 € bzw. 420 €.</div>`,
  type: "combo", parts: [
    { type: "num", q: "Rechne nach:", fields: [{ l: "Bruttoarbeitslohn 2026 (Zeile 3)", a: 42240 }, { l: "Einbehaltene Lohnsteuer (Zeile 4)", a: 4560 }, { l: "Kirchensteuer 9 % (Zeile 6)", a: 410.4 }, { l: "Summe AN-Sozialversicherung (Zeilen 23, 25, 26, 27)", a: 9187.2 }, { l: "… in % des Bruttolohns", a: 21.75, u: "%", tol: .02 }, { l: "Bereits gezahlte Steuern (LSt + Soli + KiSt)", a: 4970.4 }] },
    { type: "choice", q: "Was ist die monatlich einbehaltene Lohnsteuer im Verhältnis zur Einkommensteuer?", opts: ["Eine Vorauszahlung – die endgültige Einkommensteuer wird später berechnet.", "Die endgültige Steuer, an der sich nichts mehr ändert.", "Ein Sozialversicherungsbeitrag."], a: 0 }],
  hints: ["Brutto: 6 × 21 × 160 + 6 × 23 × 160", "SV: 3.928,32 + 3.696,00 + 1.013,76 + 549,12"],
  explain: "Alle Werte der Bescheinigung stimmen. Lukas hat 2026 bereits 4.970,40 € Steuern vorausgezahlt.", unlock: ["Lohnsteuerbescheinigung"] });
T("t5_pendler", { tp: "S", xp: 35, title: "Minispiel: Der Pendler", info: PENDLER_SVG + `<div class="info"><h4>Entfernungspauschale ab 2026</h4>0,38 € je Kilometer der <b>einfachen</b> Entfernung – ab dem ersten Kilometer, egal ob Auto, Rad oder Bus. Hin- und Rückweg zählen nicht doppelt. Beide fahren an 210 Tagen zum Betriebshof (von dort weiter mit dem Firmenbus).</div>`,
  type: "num", fields: [{ l: "Lukas: Pauschale pro Arbeitstag (22 km)", a: 8.36 }, { l: "Lukas: Pauschale im Jahr 2026", a: 1755.6 }, { l: "Jan: Pauschale im Jahr 2026 (9 km)", a: 718.2 }, { l: "So viel mehr kann Lukas ansetzen", a: 1037.4 }],
  hints: ["22 × 0,38 €", "Jahr = Tagesbetrag × 210", "Jan: 9 × 210 × 0,38 €"],
  explain: "Lukas: 22 × 0,38 = 8,36 € pro Tag → 1.755,60 € im Jahr. Jan: 718,20 €. Differenz: 1.037,40 €.", unlock: ["Entfernungspauschale"] });
T("t5_karton", { tp: "S", xp: 50, title: "Minispiel: Der Schuhkarton", who: "lukas", say: "Ein ganzes Jahr Quittungen in einem Schuhkarton … Was davon darf ich ansetzen?",
  type: "sort", receipt: true, cols: 2, cats: [["wk", "Werbungskosten (beruflich, absetzbar)"], ["pr", "Privat / nicht ansetzbar"]],
  items: BELEGE.map((b) => ({ t: b.t, html: `<b>BELEG</b>${b.t}<span class="amt">${b.a}</span>`, c: b.c, why: b.why })),
  hints: ["Frage dich: Hätte Lukas die Ausgabe auch ohne seinen Job gehabt?", "Nur selbst bezahlte und nicht erstattete Kosten zählen.", "Normale Alltagskleidung ist keine Berufskleidung – auch wenn man sie auf der Baustelle trägt."],
  explain: "Werbungskosten: Sicherheitsschuhe, Fahrten, Werkzeug, Gewerkschaftsbeitrag, Staplerschein. Alles andere ist privat – oder Lukas hatte keine eigenen Kosten (Helm).", unlock: ["Werbungskosten"] });
T("t5_wk", { tp: "S", xp: 25, title: "Summe der Werbungskosten", type: "combo", parts: [
  { type: "num", q: "Addiere alle Werbungskosten von Lukas.", fields: [{ l: "Arbeitsmittel (Schuhe 129,90 + Werkzeug 86,40)", a: 216.3 }, { l: "<b>Summe aller Werbungskosten</b>", a: 2452.9 }] },
  { type: "choice", q: "Warum kann Lukas die Kosten für Helm und Warnweste nicht ansetzen, obwohl er sie täglich trägt?", opts: ["Weil Herr Kruse sie bezahlt hat – Lukas hatte keine eigenen Kosten.", "Weil Schutzkleidung nie absetzbar ist.", "Weil sie zu billig sind."], a: 0 }],
  hints: ["Fahrten 1.755,60 + Arbeitsmittel 216,30 + Gewerkschaft 336,00 + Fortbildung 145,00"],
  explain: "1.755,60 + 216,30 + 336,00 + 145,00 = 2.452,90 €." });
T("t5_pausch", { tp: "S", xp: 25, title: "Pauschbetrag oder Einzelnachweis?", who: "petersen", say: "Wissen Sie, dass wir 1.230 € Werbungskosten automatisch abziehen – auch ganz ohne Belege?",
  type: "combo", parts: [
    { type: "num", q: "Rechne:", fields: [{ l: "Lukas' Werbungskosten über dem Pauschbetrag", a: 1222.9 }, { l: "Ein Kollege hat nur 900 € Werbungskosten. Angesetzt werden:", a: 1230 }] },
    { type: "choice", q: "Lohnt sich das Belegesammeln für den Kollegen mit 900 € trotzdem?", opts: ["Ja, wenn er nahe an den Pauschbetrag kommt – nächstes Jahr kann z. B. ein längerer Arbeitsweg oder eine Fortbildung dazukommen. Außerdem sieht er so, ob sich eine Erklärung lohnt.", "Nein, Belege sind grundsätzlich sinnlos.", "Ja, denn dann bekommt er 900 € zurück."], a: 0 }],
  explain: "Erst Werbungskosten über 1.230 € wirken sich zusätzlich aus. Bei Lukas: 2.452,90 − 1.230 = 1.222,90 €.", unlock: ["Arbeitnehmer-Pauschbetrag"] });
T("t5_erst", { tp: "S", xp: 40, title: "Wie viel Geld kommt wirklich zurück?", info: MODELL,
  type: "combo", parts: [
    { type: "num", q: "Der Aha-Moment: Absetzen ist nicht gleich Zurückbekommen.", fields: [{ l: "Gesparte Einkommensteuer (29 % von 1.222,90 €)", a: 354.64 }, { l: "Gesparte Kirchensteuer (9 % davon)", a: 31.92 }, { l: "<b>Erstattung gesamt</b>", a: 386.56 }, { l: "Erstattung je 1 € zusätzlicher Werbungskosten", a: 0.3161, u: "€", tol: .002, dec: 4 }] },
    { type: "num", q: "Jan sagt, er bekomme jedes Jahr 800 € zurück. Wie viele Werbungskosten bräuchte er dafür nach unserem Modell mindestens?", fields: [{ l: "Werbungskosten über dem Pauschbetrag (800 ÷ 0,3161)", a: 2530.85, tol: 2 }, { l: "Werbungskosten insgesamt (+ 1.230 €)", a: 3760.85, tol: 2 }] },
    { type: "choice", q: "Bei 9 km Arbeitsweg – was könnte hinter Jans 800 € stecken?", opts: ["Vermutlich mehr als nur Werbungskosten, z. B. eine teure Fortbildung, ein Umzug aus beruflichen Gründen – oder Jan übertreibt.", "Ganz sicher hat er alle privaten Einkäufe abgesetzt – das ist erlaubt.", "Das ist bei jedem gleich – jeder bekommt 800 €."], a: 0 }],
  hints: ["1.222,90 × 0,29", "Pro Euro: 0,29 + 0,29 × 0,09 = 0,3161"],
  explain: "Lukas bekommt 386,56 € zurück – rund 31,6 Cent je Euro Werbungskosten über dem Pauschbetrag. Zum Vergleich: Von 320 € Lohnerhöhung kamen 163,20 € netto an.", unlock: ["Grenzsteuersatz", "Absetzen ≠ Erstattung", "Zu versteuerndes Einkommen"] });
T("t5_wissen", { tp: "S", xp: 20, title: "ELSTER, Fristen und Sonderausgaben", who: "petersen", say: "Noch ein paar Fragen, bevor Sie loslegen?",
  type: "combo", parts: [
    { type: "choice", q: "Welche Aussagen zur Steuererklärung stimmen?", opts: ["Die elektronische Steuererklärung über ELSTER ist kostenlos; für die Registrierung kommt ein Aktivierungscode per Post.", "Hilfe gibt es z. B. bei Lohnsteuerhilfevereinen (Mitgliedsbeitrag je nach Einkommen) oder Steuerberatern (kostenpflichtig).", "Wer nur Arbeitslohn in Steuerklasse I hat, darf freiwillig bis zu vier Jahre rückwirkend abgeben.", "Belege müssen immer im Original mitgeschickt werden.", "Lukas muss die Erklärung für 2026 spätestens am 31. Januar 2027 abgeben."], a: [0, 1, 2], why: { 3: "Belege werden aufbewahrt und nur auf Nachfrage vorgelegt.", 4: "Lukas ist nicht zur Abgabe verpflichtet – er gibt freiwillig ab." } },
    { type: "choice", q: "Welche Ausgaben können neben Werbungskosten als Sonderausgaben angegeben werden?", opts: ["Beiträge zur Altersvorsorge sowie Kranken- und Pflegeversicherung", "Gezahlte Kirchensteuer", "Spenden an gemeinnützige Organisationen", "Die Kaffeemaschine für zu Hause"], a: [0, 1, 2] }],
  explain: "Lukas gibt freiwillig ab – Pflicht wäre es z. B. bei Steuerklasse III/V oder Nebeneinkünften (dann bis 31. Juli des Folgejahres).", unlock: ["Sonderausgaben"] });
const ELSTER = `<div style="background:#1f4f7a;color:#fff;border-radius:8px 8px 0 0;padding:8px 14px;font-weight:700">Mein ELSTER · Übungsversion <span style="float:right;font-weight:500;font-size:12px">kein echtes Steuerformular</span></div><div style="background:#e8eef4;color:#123;border-radius:0 0 8px 8px;padding:8px 14px;margin-bottom:10px;font-size:13.5px">Einkommensteuererklärung 2026 › <b>Anlage N</b> (Einkünfte aus nichtselbständiger Arbeit) · Lukas Rotermund · Steuer-ID ••• ••• •••</div>`;
T("t5_elster", { tp: "S", xp: 45, title: "Minispiel: Die digitale Steuererklärung", info: ELSTER, doc: "lstb",
  type: "combo", parts: [
    { type: "num", q: "A. Angaben aus der Lohnsteuerbescheinigung", fields: [{ l: "Bruttoarbeitslohn", a: 42240 }, { l: "Einbehaltene Lohnsteuer", a: 4560 }, { l: "Einbehaltener Solidaritätszuschlag", a: 0 }, { l: "Einbehaltene Kirchensteuer", a: 410.4 }] },
    { type: "num", q: "B. Werbungskosten", fields: [{ l: "Wege Wohnung – erste Tätigkeitsstätte: Entfernung", a: 22, u: "km", dec: 0, tol: 0 }, { l: "… Arbeitstage", a: 210, u: "Tage", dec: 0, tol: 0 }, { l: "… Betrag (× 0,38 €)", a: 1755.6 }, { l: "Arbeitsmittel (Sicherheitsschuhe, Werkzeug)", a: 216.3 }, { l: "Beiträge zu Berufsverbänden (Gewerkschaft)", a: 336 }, { l: "Fortbildungskosten", a: 145 }, { l: "<b>Summe der Werbungskosten</b>", a: 2452.9 }] },
    { type: "choice", q: "Der Arbeitnehmer-Pauschbetrag steht nicht im Formular. Warum nicht?", opts: ["Das Finanzamt berücksichtigt ihn automatisch; eingetragen werden die tatsächlichen Werbungskosten.", "Weil Lukas keinen Anspruch darauf hat.", "Weil er in der Anlage Kind steht."], a: 0 }],
  explain: "Formular korrekt ausgefüllt – die Erklärung wird elektronisch übermittelt. Jetzt heißt es warten auf den Bescheid.", unlock: ["Anlage N"] });
T("t5_bescheid", { tp: "S", xp: 30, title: "Minispiel: Der fehlerhafte Steuerbescheid", who: "lukas", say: "Post vom Finanzamt! 269,73 € Erstattung. Hm … ich hatte doch 386,56 € ausgerechnet?",
  type: "clicktext", q: "Vergleiche den Bescheid mit deiner Anlage N. Klicke die Position an, in der das Finanzamt abweicht.", table: true,
  before: `<h3>Einkommensteuerbescheid 2026</h3><p class="sub">Finanzamt | vereinfachter Musterbescheid · Bescheid vom 18.03.2027 · Steuernummer 000/0000/0000</p>`,
  segs: BESCHEID_ROWS.map((r, i) => ({ cells: r, bad: i === 3, why: i === 1 ? "Die Summe der Werbungskosten ist hier nur die Folge eines Fehlers weiter unten." : i === 10 ? "Der Erstattungsbetrag ist die Folge – suche die Ursache." : "Diese Position stimmt mit deiner Erklärung überein (bzw. ist vorgegeben)." })),
  after: `<div class="foot">Gegen diesen Bescheid kann innerhalb eines Monats nach Bekanntgabe Einspruch eingelegt werden.</div>`,
  hints: ["Prüfe jede Werbungskosten-Zeile einzeln gegen deine Anlage N.", "Welcher Kilometersatz gilt ab 2026?"],
  explain: "Das Finanzamt hat die Entfernungspauschale mit 0,30 € statt 0,38 € je Kilometer berechnet (1.386,00 € statt 1.755,60 €) – der alte Satz für die ersten 20 km bis 2025." });
T("t5_bescheid_calc", { tp: "S", xp: 25, title: "Wie viel fehlt?", info: MODELL,
  type: "num", fields: [{ l: "Fehlende Werbungskosten (1.755,60 − 1.386,00)", a: 369.6 }, { l: "Richtige Erstattung (nach deiner Rechnung)", a: 386.56 }, { l: "Der Bescheid ist zu niedrig um", a: 116.83 }],
  hints: ["Erstattung laut Bescheid: 269,73 €"], explain: "386,56 − 269,73 = 116,83 € (≈ 369,60 € × 0,3161)." });
T("t5_frist", { tp: "S", xp: 30, title: "Die Einspruchsfrist bestimmen", info: `<div class="info"><h4>So rechnest du</h4>Ein per Post versandter Bescheid gilt am <b>vierten Tag</b> nach dem Bescheiddatum als bekannt gegeben (seit 2025; fällt das auf Samstag, Sonntag oder Feiertag → nächster Werktag). Der Einspruch muss <b>innerhalb eines Monats nach Bekanntgabe</b> eingehen.</div>`,
  type: "calendar", q: "Der Bescheid ist vom <b>Donnerstag, 18.03.2027</b>. Markiere den letzten Tag, an dem Lukas' Einspruch beim Finanzamt eingehen muss.", start: "2027-03", a: "2027-04-22", marks: [{ date: "2027-03-18", l: "Datum des Bescheids" }],
  why: "Tipp: 18.03. + 4 Tage = Bekanntgabe. Von dort einen Monat weiterzählen.",
  hints: ["18.03. + 4 Tage = Montag, 22.03.2027 (Bekanntgabe).", "Ein Monat nach dem 22.03. ist der 22.04."],
  explain: "Bekanntgabe: Montag, 22.03.2027 → Fristende: Donnerstag, 22.04.2027. Sicherheitshalber lieber früher einreichen!", unlock: ["Einspruch"] });
T("t5_einspruch", { tp: "S", xp: 35, title: "Den Einspruch schreiben", type: "build", q: "Stelle aus den Textbausteinen einen sachlichen Einspruch zusammen.",
  head: "<b>Lukas Rotermund · Lindenstr. 12 · Musterstadt</b><br>An das Finanzamt Musterstadt<br><br>",
  blocks: [
    { t: "Steuernummer 000/0000/0000 – Einkommensteuerbescheid 2026 vom 18.03.2027", ok: true },
    { t: "Sehr geehrte Damen und Herren,", ok: true },
    { t: "hiermit lege ich Einspruch gegen den oben genannten Bescheid ein.", ok: true },
    { t: "Die Entfernungspauschale wurde mit 0,30 € je Kilometer berechnet (1.386,00 €). Für 2026 gilt jedoch 0,38 € ab dem ersten Kilometer: 22 km × 210 Tage × 0,38 € = 1.755,60 €.", ok: true },
    { t: "Ich bitte darum, die Werbungskosten um 369,60 € auf 2.452,90 € zu erhöhen und die Steuer entsprechend neu festzusetzen.", ok: true },
    { t: "Mit freundlichen Grüßen\nLukas Rotermund", ok: true },
    { t: "Ihr Amt ist eine Zumutung!", ok: false, why: "Unsachlich – das hilft niemandem." },
    { t: "Außerdem möchte ich meine Kaffeemaschine nachträglich absetzen.", ok: false, why: "Die Kaffeemaschine ist privat." },
    { t: "Ich zahle ab sofort keine Lohnsteuer mehr, bis das geklärt ist.", ok: false, why: "Das ist nicht möglich – die Lohnsteuer behält der Arbeitgeber ein." }],
  explain: "Ein Einspruch braucht: Bescheid (Steuernummer, Jahr, Datum), die Erklärung „Einspruch“, den Fehler mit Zahlen und eine klare Bitte. Er ist kostenlos." });

CHAPTERS.push({
  title: "Kapitel 5 – Geld zurück vom Staat", tp: "S", topic: true, when: "Januar bis April 2027",
  intro: "In der Mittagspause prahlt Jan: 800 € hat er vom Finanzamt zurückbekommen. Lukas will seine erste eigene Steuererklärung machen. In seiner Wohnung wartet ein Schuhkarton voller Quittungen.",
  steps: [
    { title: "Mittagspause: Jans 800 €", desc: "Jan erzählt im Pausenraum von seiner Erstattung.", loc: "pause", at: "jan", run: async () => {
      S.date = "Montag, 18. Januar 2027"; S.flags.karton = true;
      await say("lukas", "Zurück? Die Steuer wird doch schon von meinem Lohn abgezogen!");
      await say("jan", "Eben. Und manchmal hat man zu viel gezahlt."); Dlg.close();
      await runTask("t5_mythos");
      await say("lukas", "Klingt nach Papierkram. Aber ich probier's. Zu Hause wartet eh ein Schuhkarton voller Quittungen."); Dlg.close();
    } },
    { title: "Lohnsteuerbescheinigung prüfen", desc: "Am Laptop in der Wohnung die Jahreswerte prüfen.", loc: "wohnung", at: "laptop", run: async () => {
      giveDoc("lstb"); await runTask("t5_lstb"); await runTask("t5_pendler"); Dlg.close();
    } },
    { title: "Den Schuhkarton sortieren", desc: "Der Schuhkarton steht unter dem Schreibtisch.", loc: "wohnung", at: "karton", run: async () => {
      giveDoc("belege"); await runTask("t5_karton"); await runTask("t5_wk"); Dlg.close();
    } },
    { title: "Beratung im Finanzamt", desc: "Herr Petersen im Servicezentrum hilft weiter.", loc: "finanzamt", at: "petersen", run: async () => {
      meet("petersen");
      await runTask("t5_pausch"); await runTask("t5_erst"); await runTask("t5_wissen");
      await say("petersen", "Und denken Sie dran: Wir sind kein Gegner. Wenn Ihnen etwas zusteht, bekommen Sie es."); Dlg.close();
    } },
    { title: "Die Steuererklärung abgeben", desc: "Am Laptop die Erklärung über ELSTER (Übungsversion) ausfüllen.", loc: "wohnung", at: "laptop", run: async () => {
      await runTask("t5_elster");
      await say(null, "*Klick.* Die Erklärung ist übermittelt. Sieben Wochen später …");
      S.date = "Montag, 22. März 2027"; Dlg.close();
    } },
    { title: "Post vom Finanzamt", desc: "Auf dem Küchentisch liegt der Steuerbescheid.", loc: "wohnung", at: "tisch", run: async () => {
      giveDoc("bescheid"); money(269.73, "Steuererstattung 2026 laut Bescheid", "lw");
      await runTask("t5_bescheid"); await runTask("t5_bescheid_calc"); await runTask("t5_frist"); await runTask("t5_einspruch");
      S.flags.einspruchText = `<p><b>Einspruch</b> gegen den Einkommensteuerbescheid 2026 vom 18.03.2027, Steuernummer 000/0000/0000.</p><p>Die Entfernungspauschale wurde mit 0,30 € statt 0,38 € je km angesetzt. Richtig: 22 km × 210 Tage × 0,38 € = 1.755,60 €. Bitte erhöhen Sie die Werbungskosten um 369,60 € auf 2.452,90 €.</p><p>Mit freundlichen Grüßen, Lukas Rotermund</p>`;
      giveDoc("einspruch"); addEvent("2027-04-22", "Ende Einspruchsfrist Steuerbescheid"); Dlg.close();
    } },
    { title: "Einspruch einreichen", desc: "Bring den Einspruch zum Finanzamt.", loc: "finanzamt", at: "petersen", run: async () => {
      await say("petersen", "Ihr Einspruch … ah, ich sehe. Da wurde bei Ihnen noch der alte Kilometersatz für 2025 angesetzt. Ärgerlich – passiert aber. Ich gebe das sofort weiter.");
      await say(null, "*Zwei Wochen später:* Das Finanzamt erlässt einen geänderten Bescheid (Abhilfebescheid).");
      money(116.83, "Nachzahlung Erstattung nach Einspruch", "lw");
      await say("lukas", "386,56 € insgesamt. Nicht ganz Jans 800 € – aber dafür alles korrekt."); Dlg.close();
    } },
  ],
  end: async () => { achieve("steuerfuchs"); },
});
