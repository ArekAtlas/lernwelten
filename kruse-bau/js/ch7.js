/* Kapitel 7 – Die Bewährungsprobe (Transfer & Prüfungsvorbereitung) + Nebenmissionen */
"use strict";
const C7 = { xp: 30 };
// --- Tarif
T("c7_01", { tp: "T", xp: 30, title: "Fall 1: Neue Lage bei Engelshove Bau", who: "jan", say: "Hast du's gehört? Engelshove ist dem Arbeitgeberverband beigetreten! Kriegen jetzt alle Tarif?",
  type: "cases", cases: [
    { title: "Ferhat", info: [["Arbeitnehmer", "IG-BAU-Mitglied"], ["Arbeitsvertrag", "kein Verweis auf Tarif"]], qs: [{ l: "Anspruch auf Tariflohn?", o: ["ja", "nein"], a: 0 }], why: "Engelshove ist jetzt Verbandsmitglied, Ferhat Gewerkschaftsmitglied → beidseitige Tarifbindung." },
    { title: "Mehmet", info: [["Arbeitnehmer", "kein Gewerkschaftsmitglied"], ["Arbeitsvertrag", "kein Verweis auf Tarif"], ["TV", "nicht allgemeinverbindlich"]], qs: [{ l: "Anspruch auf Tariflohn?", o: ["ja", "nein"], a: 1 }], why: "Nur der Arbeitgeber ist gebunden – kein rechtlicher Anspruch (Engelshove kann ihm trotzdem Tarif zahlen)." },
    { title: "Ole (Azubi)", info: [["Arbeitnehmer", "kein Gewerkschaftsmitglied"], ["Ausbildungsvertrag", "„Vergütung nach dem jeweils gültigen Tarifvertrag“"]], qs: [{ l: "Anspruch auf tarifliche Vergütung?", o: ["ja", "nein"], a: 0 }], why: "Bezugnahme im Vertrag." }],
  explain: "Gleiche Regeln, neue Lage: Entscheidend bleibt, ob der Tarifvertrag für das jeweilige Arbeitsverhältnis gilt." });
T("c7_02", { tp: "T", xp: 25, title: "Fall 2: Streik im Oktober?", type: "choice", q: "Der Entgelttarifvertrag Bau läuft bis zum 31.03.2028. Im Oktober 2027 will die IG BAU mit einem Warnstreik eine sofortige Lohnerhöhung erzwingen. Wie ist das zu beurteilen?",
  opts: ["Unzulässig – während der Laufzeit gilt Friedenspflicht für die geregelten Löhne.", "Zulässig – Warnstreiks sind immer erlaubt.", "Zulässig, wenn mehr als 75 % der Mitglieder zustimmen.", "Zulässig, wenn der Betriebsrat zustimmt."], a: 0, explain: "Auch Warnstreiks sind erst nach Ende der Friedenspflicht zulässig." });
T("c7_03", { tp: "T", xp: 25, title: "Fall 3: Mitstreiken ohne Mitgliedschaft", type: "choice", q: "Kai ist kein Gewerkschaftsmitglied. Bei einem rechtmäßigen Streik möchte er mitmachen. Was gilt?",
  opts: ["Er darf mitstreiken, bekommt für die Streiktage aber keinen Lohn vom Arbeitgeber und normalerweise kein Streikgeld.", "Er darf nicht mitstreiken.", "Er darf mitstreiken und bekommt Lohn vom Arbeitgeber weiter.", "Er bekommt Streikgeld von der Arbeitsagentur."], a: 0, explain: "Nicht-Mitglieder dürfen sich beteiligen – das finanzielle Risiko tragen sie aber allein." });
T("c7_04", { tp: "T", xp: 25, title: "Fall 4: Lohnbremse per Gesetz?", type: "choice", q: "Eine Landesregierung kündigt an: „Baulöhne dürfen 2028 höchstens um 3 % steigen.“ Wie ist das mit Blick auf das Tarifsystem zu bewerten?",
  opts: ["Das widerspricht der Tarifautonomie – die Tarifparteien handeln Löhne selbst aus; der Staat setzt nur Rahmen und Mindeststandards wie den Mindestlohn.", "Das ist normal – die Regierung legt Tariflöhne fest.", "Das geht, wenn der Betriebsrat zustimmt."], a: 0 });
// --- Betriebsrat
T("c7_05", { tp: "B", xp: 30, title: "Fall 5: Vier Samstage", who: "sven", say: "Engelshove will im Herbst vier Samstage arbeiten lassen. Er fragt, wie er vorgehen soll.",
  type: "order", q: "Bring ein rechtlich sauberes Vorgehen in die richtige Reihenfolge.", items: ["Engelshove informiert den Betriebsrat und legt seinen Plan mit Begründung vor.", "Arbeitgeber und Betriebsrat verhandeln (Anzahl Samstage, Ausgleich, Härtefälle).", "Beide schließen eine Betriebsvereinbarung.", "Engelshove gibt die vereinbarten Samstage rechtzeitig bekannt."],
  explain: "Kommt keine Einigung zustande, entscheidet die Einigungsstelle – einseitig anordnen darf Engelshove nicht." });
T("c7_06", { tp: "B", xp: 25, title: "Fall 6: GPS in den Firmenwagen", type: "match", q: "Wie sind die Pläne einzuordnen?", cats: [["mb", "Mitbestimmung"], ["an", "Anhörung"], ["ag", "Engelshove allein"]], rows: [
  { t: "GPS-Tracker in allen Firmenwagen, die Fahrten der Beschäftigten aufzeichnen", a: "mb", why: "Technische Einrichtung zur Überwachung → Mitbestimmung." },
  { t: "Kauf von drei neuen Transportern", a: "ag" },
  { t: "Kündigung eines Kraftfahrers", a: "an" },
  { t: "Neue Pausenregelung für den Winter", a: "mb" }] });
T("c7_07", { tp: "B", xp: 20, title: "Fall 7: Engelshove Bau wächst", type: "num", q: "Nach der Übernahme einer Nachbarfirma hat Engelshove Bau 112 wahlberechtigte Beschäftigte. Wie viele Mitglieder hat der Betriebsrat nach der nächsten Wahl?", fields: [{ l: "Betriebsratsmitglieder", a: 7, u: "Mitgl.", dec: 0, tol: 0 }], explain: "101–200 Wahlberechtigte → 7 Mitglieder." });
T("c7_08", { tp: "B", xp: 25, title: "Fall 8: Die nächste Wählerliste", type: "cases", cases: [
  { title: "Finn, 16", info: [["Status", "Auszubildender, seit 2 Monaten"]], qs: WQ(0, 1), why: "Ab 16 wahlberechtigt, wählbar erst ab 18." },
  { title: "Svetlana, 31", info: [["Status", "Leiharbeitnehmerin"], ["Einsatz", "seit 5 Monaten"]], qs: WQ(0, 1), why: "Wahlberechtigt (> 3 Monate), im Einsatzbetrieb aber nicht wählbar." },
  { title: "Nora, 25", info: [["Status", "Maurerin, seit 4 Monaten"]], qs: WQ(0, 1), why: "Wählen ja; für die Wählbarkeit fehlen zwei Monate." }] });
// --- Verhandlung
T("c7_09", { tp: "V", xp: 25, title: "Fall 9: Mias Gehaltserhöhung", who: "mia", say: "Ich habe 6 % mehr Gehalt rausgehandelt! Bisher 3.200 € brutto.",
  type: "num", fields: [{ l: "Neues Bruttogehalt", a: 3392 }, { l: "Erhöhung pro Monat (brutto)", a: 192 }, { l: "Erhöhung pro Jahr (brutto, 12 Monate)", a: 2304 }] });
T("c7_10", { tp: "V", xp: 20, title: "Fall 10: Oles erste Verhandlung", who: "ole", say: "Ich bin bald fertig mit der Ausbildung und will übernommen werden – mit gutem Lohn. Wie bereite ich mich vor?",
  type: "choice", q: "Welche Ratschläge gibst du Ole?", opts: ["Löhne für Junggesellen recherchieren (Tarif, Stellenanzeigen).", "Eigene Stärken mit Beispielen sammeln (z. B. gute Prüfungsnote, Zusatzschein).", "Forderung und Schmerzgrenze vorher festlegen.", "Sagen, dass er das Geld für ein neues Auto braucht.", "Andeuten, dass Jan „eh nichts kann“."], a: [0, 1, 2] });
// --- Lohn
const TIM = { month: "Oktober 2027", name: "Tim Wessels", nr: "008", sk: "III", konf: "keine", kinder: 1, age: 42, std: 168, satz: 25, LSt: 380, KiSt: 0, KV: 367.5, RV: 390.6, AV: 54.6, PV: 100.8 };
T("c7_11", { tp: "L", xp: 40, title: "Fall 11: Tims Abrechnung", who: "tim", say: "Irgendwie kommt mir das wenig vor diesen Monat. Schaust du mal drüber?", info: SATZ,
  type: "combo", parts: [
    { type: "clicktext", q: "Finde den Fehler.", table: true, before: slipTop(TIM), segs: slipSegs(TIM, { PV: true }) },
    { type: "num", q: "Rechne richtig.", fields: [{ l: "Richtige Pflegeversicherung", a: 75.6 }, { l: "Richtige Gesamtabzüge", a: 1268.3 }, { l: "Richtiger Auszahlungsbetrag", a: 2931.7 }, { l: "So viel fehlt Tim", a: 25.2 }] }],
  explain: "Tim hat eine Tochter – kein Kinderlosenzuschlag: 4.200 € × 1,8 % = 75,60 € statt 100,80 €." });
T("c7_12", { tp: "L", xp: 25, title: "Fall 12: Überstunden im Herbst", type: "num", q: "Emre macht 12 Überstunden. Sein Stundenlohn: 24,00 €, Zuschlag 25 %.", fields: [{ l: "Stundensatz für eine Überstunde", a: 30 }, { l: "Lohn für alle 12 Überstunden", a: 360 }, { l: "Davon reiner Zuschlag", a: 72 }] });
T("c7_13", { tp: "L", xp: 25, title: "Fall 13: Wer zahlt?", type: "match", cats: [["kv", "KV"], ["rv", "RV"], ["av", "AV"], ["pv", "PV"], ["uv", "UV"]], rows: [
  { t: "Jan bricht sich im Skiurlaub das Bein.", a: "kv" },
  { t: "Ole verletzt sich im Werkstattunterricht der Berufsschule.", a: "uv", why: "Auch Berufsschüler sind gesetzlich unfallversichert." },
  { t: "Mehmet bekommt nach einer Kündigung einen Bildungsgutschein für eine Weiterbildung.", a: "av" },
  { t: "Ein Kollege bekommt nach einer Operation eine Reha, damit er wieder arbeiten kann.", a: "rv" },
  { t: "Tims Mutter braucht einen ambulanten Pflegedienst.", a: "pv" }] });
T("c7_14", { tp: "L", xp: 25, title: "Fall 14: Was kostet Tim den Betrieb?", type: "num", q: "Tim verdient 4.200 € brutto. Arbeitgeberanteile: KV 8,75 %, RV 9,3 %, AV 1,3 %, PV 1,8 %.", fields: [{ l: "Summe der Arbeitgeberanteile (21,15 %)", a: 888.3 }, { l: "Gesamtkosten für Engelshove", a: 5088.3 }], explain: "Dazu kommt noch der Beitrag zur Unfallversicherung (BG BAU)." });
// --- Steuer
T("c7_15", { tp: "S", xp: 35, title: "Fall 15: Jan braucht Hilfe bei der Steuer", who: "jan", say: "Okay, okay. Hilf mir bei meiner Erklärung. 9 km zum Betriebshof, 220 Arbeitstage, 180 € Werkzeug, 336 € Gewerkschaft. Das gibt doch wieder 800 €, oder?", info: MODELL,
  type: "combo", parts: [
    { type: "num", fields: [{ l: "Entfernungspauschale", a: 752.4 }, { l: "Werbungskosten gesamt", a: 1268.4 }, { l: "Betrag über dem Pauschbetrag", a: 38.4 }, { l: "Erstattung (Einkommensteuer + Kirchensteuer)", a: 12.14, tol: .03 }] },
    { type: "choice", q: "Und Jans 800 €?", opts: ["Mit diesen Werbungskosten unrealistisch – nach unserem Modell kommen nur gut 12 € zurück.", "Passt genau.", "Er bekommt sogar mehr, weil Gewerkschaftsbeiträge doppelt zählen."], a: 0 }],
  explain: "9 × 220 × 0,38 = 752,40 € · + 180 + 336 = 1.268,40 € · − 1.230 = 38,40 € · × 0,29 = 11,14 € + 9 % = 1,00 € → 12,14 €." });
T("c7_16", { tp: "S", xp: 25, title: "Fall 16: Neue Belege", type: "sort", receipt: true, cols: 2, cats: [["wk", "Werbungskosten"], ["pr", "privat"]], items: [
  { t: "Fachbuch „Mauerwerksbau kompakt“", html: "<b>BELEG</b>Fachbuch „Mauerwerksbau kompakt“<span class='amt'>39,90 €</span>", c: "wk" },
  { t: "Arbeitshandschuhe (10 Paar)", html: "<b>BELEG</b>Arbeitshandschuhe (10 Paar)<span class='amt'>24,50 €</span>", c: "wk" },
  { t: "Sonnenbrille", html: "<b>BELEG</b>Sonnenbrille<span class='amt'>59,00 €</span>", c: "pr" },
  { t: "Kinoabend mit Kollegen", html: "<b>BELEG</b>Kinoabend mit Kollegen<span class='amt'>18,00 €</span>", c: "pr" },
  { t: "Fahrten zur Meisterschule (Fortbildung)", html: "<b>BELEG</b>Fahrten zur Meisterschule<span class='amt'>Fahrtkosten</span>", c: "wk", why: "Berufliche Fortbildung → Werbungskosten." },
  { t: "Bewerbungsmappe und Porto für eine neue Stelle", html: "<b>BELEG</b>Bewerbungsmappe + Porto<span class='amt'>12,40 €</span>", c: "wk", why: "Bewerbungskosten sind Werbungskosten." }] });
T("c7_17", { tp: "S", xp: 25, title: "Fall 17: Jans Einspruchsfrist", type: "calendar", q: "Jans Steuerbescheid ist vom <b>Donnerstag, 05.08.2027</b>. Bis wann muss ein Einspruch eingehen?", start: "2027-08", a: "2027-09-09", marks: [{ date: "2027-08-05", l: "Datum des Bescheids" }], explain: "+4 Tage = Montag, 09.08. (Bekanntgabe) → ein Monat später: Donnerstag, 09.09.2027." });
// --- Arbeitsrecht
T("c7_18", { tp: "A", xp: 30, title: "Fall 18: Pauls Kündigung", info: FRIST_INFO, type: "calendar", q: "Paul ist seit 11 Jahren bei Engelshove Bau. Er erhält eine ordentliche Arbeitgeberkündigung, Zugang am <b>Freitag, 15.10.2027</b>. Arbeits- und Tarifvertrag regeln nichts Abweichendes. Wann endet das Arbeitsverhältnis?", start: "2027-10", a: "2028-02-29", marks: [{ date: "2027-10-15", l: "Zugang" }],
  why: "Ab 10 Jahren: 4 Monate zum Monatsende. Achtung beim Monatsende im Februar!", explain: "15.10. + 4 Monate = 15.02.2028 → Monatsende: 29.02.2028 (2028 ist ein Schaltjahr)." });
T("c7_19", { tp: "A", xp: 25, title: "Fall 19: Pauls Klagefrist", type: "calendar", q: "Paul hält die Kündigung für sozial ungerechtfertigt. Bis wann muss seine Klage eingehen? (Zugang 15.10.2027)", start: "2027-10", a: "2027-11-05", marks: [{ date: "2027-10-15", l: "Zugang" }], explain: "Drei Wochen nach Zugang: Freitag, 05.11.2027." });
T("c7_20", { tp: "A", xp: 20, title: "Fall 20: Pauls Arbeitsuchendmeldung", type: "choice", q: "Bis wann muss sich Paul arbeitsuchend melden? (Kenntnis 15.10.2027, Ende 29.02.2028)", opts: ["Spätestens drei Monate vor dem Ende, also bis zum 29.11.2027.", "Innerhalb von drei Tagen nach Zugang der Kündigung.", "Erst am ersten Tag der Arbeitslosigkeit.", "Gar nicht, das ist freiwillig."], a: 0, explain: "Liegen mehr als drei Monate zwischen Kenntnis und Ende, gilt: spätestens drei Monate vor dem Ende (früher ist besser)." });
T("c7_21", { tp: "A", xp: 25, title: "Fall 21: Eine unvollständige Abmahnung", type: "choice", q: "„Herr Lenz, Sie haben am 03.05.2027 den Bauzaun nach Feierabend nicht verschlossen. Damit haben Sie gegen Ihre Pflichten verstoßen. Engelshove“ – Wie ist das zu bewerten?",
  opts: ["Beschreibung und Rüge sind vorhanden, aber die Warnung (Kündigungsandrohung) fehlt – als Abmahnung unvollständig.", "Vollständige Abmahnung.", "Das ist eine Kündigung.", "Es fehlt nur die Unterschrift des Betriebsrats."], a: 0 });
T("c7_22", { tp: "A", xp: 25, title: "Fall 22: Kündigung per E-Mail", type: "choice", q: "Ein Betrieb mit 50 Beschäftigten und Betriebsrat kündigt einem Maurer (5 Jahre dabei) per E-Mail. Der Betriebsrat wurde nicht angehört. Welche Fehler liegen vor?",
  opts: ["Die Schriftform ist nicht eingehalten (E-Mail ist ausgeschlossen).", "Der Betriebsrat wurde nicht angehört.", "Die Kündigung hätte mündlich erfolgen müssen.", "Kündigungen sind nach fünf Jahren grundsätzlich unmöglich."], a: [0, 1] });
T("c7_23", { tp: "B", xp: 30, title: "Fall 23: Engelshoves Entscheidungen", who: "kruse", say: "Rotermund, Sie sind ja inzwischen unser wandelndes Lexikon. Was davon darf ich – und was nicht?",
  type: "match", cats: [["ag", "darf Engelshove allein"], ["br", "nur mit Betriebsrat"], ["no", "unzulässig"]], rows: [
    { t: "Wegen schlechter Auftragslage zahlt er Gewerkschaftsmitgliedern weniger als den Tariflohn (Engelshove ist jetzt verbandsgebunden).", a: "no", why: "Bei beidseitiger Tarifbindung gilt der Tarif zwingend." },
    { t: "Er kauft eine neue Betonpumpe.", a: "ag" },
    { t: "Er legt den Arbeitsbeginn im Winter auf 7:30 Uhr.", a: "br" },
    { t: "Er kürzt Sven den Lohn für die Zeit der Betriebsratssitzungen.", a: "no", why: "Notwendige Betriebsratsarbeit wird ohne Minderung des Entgelts bezahlt." },
    { t: "Er stellt einen neuen Kranführer ein (Unternehmen mit mehr als 20 Wahlberechtigten).", a: "br", why: "Der Betriebsrat ist bei Einstellungen zu beteiligen." }] });
T("c7_24", { tp: "A", xp: 30, title: "Fall 24: Pauls Fahrplan", type: "cloze", q: "Fasse für Paul zusammen, was jetzt zu tun ist.",
  text: "Paul prüft zuerst, ob die Kündigung {{*schriftlich mit Unterschrift|per E-Mail|mündlich}} erfolgt ist und ob der {{*Betriebsrat|Steuerberater|Tarifausschuss}} angehört wurde. Weil er länger als sechs Monate in einem Betrieb mit mehr als zehn Beschäftigten arbeitet, gilt das {{*Kündigungsschutzgesetz|Tarifvertragsgesetz|Mutterschutzgesetz}}. Eine Klage muss innerhalb von {{*drei Wochen|drei Monaten|vier Jahren}} nach Zugang eingehen. Arbeitsuchend melden muss er sich spätestens {{*drei Monate vor dem Ende|drei Tage nach dem Ende|am letzten Arbeitstag}}. Zum Schluss verlangt er ein {{*qualifiziertes Arbeitszeugnis|Abmahnungsschreiben|Steuerbescheid}}." });

CHAPTERS.push({
  title: "Kapitel 7 – Die Bewährungsprobe", tp: null, topic: false, when: "Herbst 2027",
  intro: "Engelshove Bau hat einen Großauftrag – und ist dem Arbeitgeberverband beigetreten. Gleichzeitig brennt es an allen Ecken: Tarif, Samstagsarbeit, Abrechnungsfehler, Jans Steuer, eine Kündigung. Inzwischen ist Adem derjenige, an den sich alle wenden. Die Hinweise werden seltener – jetzt zählt, was du kannst.",
  steps: [
    { title: "Tarif-Fragen im Pausenraum", desc: "Jan und die anderen haben Neuigkeiten.", loc: "pause", at: "jan", pre: () => { S.date = "Montag, 4. Oktober 2027"; }, run: async () => {
      await say("jan", "Engelshove ist im Arbeitgeberverband! Und die IG BAU will angeblich im Oktober streiken. Was denn nun?"); Dlg.close();
      for (const id of ["c7_01", "c7_02", "c7_03", "c7_04"]) await runTask(id);
      Dlg.close();
    } },
    { title: "Fälle im Betriebsratsbüro", desc: "Sven hat einen Stapel neuer Fragen.", loc: "br", at: "sven", run: async () => { for (const id of ["c7_05", "c7_06", "c7_07", "c7_08"]) await runTask(id); Dlg.close(); } },
    { title: "Gehaltsfragen", desc: "Mia ist in der Lohnbuchhaltung.", loc: "lohn", at: "mia", run: async () => { for (const id of ["c7_09"]) await runTask(id); Dlg.close(); } },
    { title: "Ole will verhandeln", desc: "Ole arbeitet auf der Baustelle.", loc: "baustelle", at: "ole", run: async () => { await runTask("c7_10"); Dlg.close(); } },
    { title: "Abrechnungsfragen", desc: "Tim wartet auf der Baustelle mit seiner Abrechnung.", loc: "baustelle", at: "tim", run: async () => { for (const id of ["c7_11", "c7_12", "c7_13", "c7_14"]) await runTask(id); Dlg.close(); } },
    { title: "Jans Steuererklärung", desc: "Jan kommt am Abend zu dir – am Laptop.", loc: "wohnung", at: "laptop", run: async () => { for (const id of ["c7_15", "c7_16", "c7_17"]) await runTask(id); Dlg.close(); } },
    { title: "Pauls Kündigung", desc: "Paul aus der Nachbarkolonne sucht Rat beim Betriebsrat.", loc: "br", at: "mia", run: async () => { for (const id of ["c7_18", "c7_19", "c7_20", "c7_21", "c7_22", "c7_24"]) await runTask(id); Dlg.close(); } },
    { title: "Das Gespräch mit Herrn Engelshove", desc: "Herr Engelshove bittet dich ins Büro.", loc: "buero", at: "kruse", run: async () => {
      await runTask("c7_23");
      await say("kruse", "Rotermund. Sie haben in den letzten Jahren mehr gelernt als manche in zwanzig. Ich will, dass Sie ab Januar als Vorarbeiter eine eigene Kolonne führen.");
      await say("lukas", "Ehrlich? … Ja. Sehr gern.");
      await say("kruse", "Und keine Sorge: Wir reden vorher ordentlich über Ihr Gehalt. Ich weiß ja inzwischen, dass Sie gut vorbereitet kommen.");
      fx({ trust: 10, rep: 5 }); Dlg.close();
    } },
  ],
  end: async () => { achieve("bewaehrung"); S.done = true; },
});

/* ================= Nebenmissionen ================= */
T("s_tarif", { side: true, tp: "T", xp: 20, title: "Nebenmission: Steht mir Tarif zu?", who: "mehmet", say: "Mein Schwager arbeitet bei einer anderen Baufirma. Kein Gewerkschaftsmitglied, aber im Vertrag steht „Vergütung nach jeweils gültigem Tarifvertrag“. Und meine Cousine ist IG-BAU-Mitglied, ihr Chef in keinem Verband.",
  type: "cases", cases: [
    { title: "Schwager", info: [["AN", "kein Mitglied"], ["Vertrag", "Bezugnahme auf Tarifvertrag"]], qs: [{ l: "Anspruch?", o: ["ja", "nein"], a: 0 }], why: "Bezugnahmeklausel im Arbeitsvertrag." },
    { title: "Cousine", info: [["AN", "IG-BAU-Mitglied"], ["AG", "in keinem Verband, kein Haustarif"], ["TV", "nicht allgemeinverbindlich"]], qs: [{ l: "Anspruch?", o: ["ja", "nein"], a: 1 }], why: "Nur eine Seite gebunden." }] });
T("s_pruefT", { side: true, tp: "T", xp: 20, title: "Nebenmission: Prüfungsfit im Tarifrecht", who: "sanders", say: "Die Gesellenprüfung naht? Hier sind ein paar typische Aussagen – richtig oder falsch?",
  type: "tf", rows: [
    { t: "Ein Tarifvertrag kann den gesetzlichen Mindestlohn unterschreiten.", a: false },
    { t: "Ein Haustarifvertrag wird zwischen einem einzelnen Arbeitgeber und einer Gewerkschaft geschlossen.", a: true },
    { t: "Aussperrung ist ein Kampfmittel der Gewerkschaft.", a: false },
    { t: "Nach einer Einigung gilt für die neu geregelten Inhalte wieder Friedenspflicht.", a: true },
    { t: "Ein Arbeitgeberverband kann Tarifvertragspartei sein.", a: true }] });
T("s_wahl", { side: true, tp: "B", xp: 20, title: "Nebenmission: Darf ich wählen?", who: "ole", say: "Nächste Woche ist Betriebsratswahl. Ich bin 17 – darf ich wählen? Und kann ich mich aufstellen lassen?",
  type: "combo", parts: [
    { type: "cases", cases: [{ title: "Ole, 17, Azubi", info: [["im Betrieb seit", "2 Jahren"]], qs: WQ(0, 1), why: "Wählen ab 16, wählbar ab 18." }] },
    { type: "choice", q: "Wo könnte sich Ole stattdessen engagieren?", opts: ["In der Jugend- und Auszubildendenvertretung (JAV) – falls es genug junge Beschäftigte/Azubis gibt.", "Im Arbeitgeberverband.", "Gar nirgends, Azubis haben keine Vertretung."], a: 0 }] });
T("s_ole", { side: true, tp: "L", xp: 25, title: "Nebenmission: Oles erste Abrechnung", who: "ole", say: "Ich bekomme 1.100 € Ausbildungsvergütung, aber auf dem Konto ist weniger. Lohnsteuer zahle ich keine. Kannst du mir das erklären?", info: SATZ,
  type: "num", q: "Ole ist 17, kinderlos, keine Kirchensteuer, Lohnsteuer 0 €.", fields: [{ l: "KV (8,75 %)", a: 96.25 }, { l: "RV (9,3 %)", a: 102.3 }, { l: "AV (1,3 %)", a: 14.3 }, { l: "PV (Achtung: unter 23!)", a: 19.8 }, { l: "Auszahlung", a: 867.35 }],
  hints: ["Der Kinderlosenzuschlag gilt erst ab 23 Jahren."], explain: "Ole zahlt 1,8 % PV, weil er unter 23 ist: 19,80 €. Auszahlung: 1.100 − 232,65 = 867,35 €." });
T("s_mia", { side: true, tp: "L", xp: 25, title: "Nebenmission: Mias neue Gehaltsabrechnung", who: "mia", say: "Nach der Erhöhung bekomme ich 3.392 €. Steuerklasse I, evangelisch, ein Kind. Lohnsteuer laut Abrechnung 360 €. Rechnest du mit?", info: SATZ,
  type: "num", fields: [{ l: "Kirchensteuer", a: 32.4 }, { l: "KV", a: 296.8 }, { l: "RV", a: 315.46 }, { l: "AV", a: 44.1 }, { l: "PV (mit Kind)", a: 61.06 }, { l: "Gesamtabzüge", a: 1109.82 }, { l: "Auszahlung", a: 2282.18 }] });
T("s_jan", { side: true, tp: "S", xp: 20, title: "Nebenmission: Jan setzt alles ab", who: "jan", say: "Ich setz dieses Jahr einfach alles ab. Ist ja alles irgendwie für die Arbeit!",
  type: "sort", receipt: true, cols: 2, cats: [["wk", "Werbungskosten"], ["pr", "privat"]], items: [
    { t: "Spielkonsole", html: "<b>BELEG</b>Spielkonsole „zum Entspannen nach der Arbeit“<span class='amt'>449,00 €</span>", c: "pr", why: "Freizeit – privat." },
    { t: "Arbeitsschuhe S3", html: "<b>BELEG</b>Arbeitsschuhe S3<span class='amt'>119,00 €</span>", c: "wk" },
    { t: "Streaming-Abo", html: "<b>BELEG</b>Streaming-Abo, 12 Monate<span class='amt'>155,88 €</span>", c: "pr" },
    { t: "Fachzeitschrift Bau", html: "<b>BELEG</b>Fachzeitschrift „Bauen heute“ (Abo)<span class='amt'>48,00 €</span>", c: "wk" },
    { t: "Anzug für die Hochzeit seines Bruders", html: "<b>BELEG</b>Anzug (Hochzeit des Bruders)<span class='amt'>229,00 €</span>", c: "pr" },
    { t: "Werkzeugkoffer", html: "<b>BELEG</b>Werkzeugkoffer für die Baustelle<span class='amt'>89,90 €</span>", c: "wk" }] });
T("s_tim", { side: true, tp: "A", xp: 20, title: "Nebenmission: Tim kündigt selbst", who: "tim", say: "Ich habe ein Angebot als Polier bei einer anderen Firma. 14 Jahre bin ich hier – muss ich jetzt fünf Monate warten?", info: FRIST_INFO,
  type: "combo", parts: [
    { type: "choice", q: "Welche Frist gilt für Tims eigene Kündigung (keine abweichende Regelung)?", opts: ["Die Grundfrist: 4 Wochen zum 15. oder Monatsende – die verlängerten Fristen gelten nur für Arbeitgeberkündigungen.", "5 Monate zum Monatsende.", "2 Wochen."], a: 0 },
    { type: "calendar", q: "Seine Kündigung geht Herrn Engelshove am <b>Mittwoch, 02.06.2027</b> zu. Wann endet das Arbeitsverhältnis frühestens?", start: "2027-06", a: "2027-06-30", marks: [{ date: "2027-06-02", l: "Zugang" }] }] });
T("s_urlaub", { side: true, tp: "B", xp: 20, title: "Nebenmission: Der Urlaubsplan", who: "kruse", say: "Rotermund, sieben Leute wollen im Juli gleichzeitig Urlaub. Wie mache ich das diesmal richtig?",
  type: "choice", q: "Welche Vorschläge sind sinnvoll und rechtlich sauber?", opts: ["Mit dem Betriebsrat Urlaubsgrundsätze vereinbaren – das ist mitbestimmungspflichtig.", "Kriterien festlegen, z. B. Vorrang für Eltern schulpflichtiger Kinder in den Ferien, im Wechsel mit den anderen im Folgejahr.", "Urlaubswünsche frühzeitig sammeln, z. B. bis Ende Januar.", "Wer zuerst fragt, bekommt alles – die anderen gar keinen Sommerurlaub.", "Engelshove entscheidet nach Sympathie."], a: [0, 1, 2] });

SIDE.push(
  { id: "s1", title: "Steht mir Tarif zu?", loc: "pause", at: "mehmet", after: 1, msg: ["mehmet", "Adem, du kennst dich doch jetzt mit Tarif aus. Hast du kurz Zeit im Pausenraum?"], run: async () => { await runTask("s_tarif"); } },
  { id: "s2", title: "Prüfungsfit im Tarifrecht", loc: "igbau", at: "sanders", after: 1, msg: ["sanders", "Lust auf ein kleines Prüfungstraining? Komm im Büro vorbei."], run: async () => { await runTask("s_pruefT"); } },
  { id: "s3", title: "Darf ich wählen?", loc: "baustelle", at: "ole", after: 2, msg: ["ole", "Darf ich als Azubi eigentlich beim Betriebsrat mitmachen? Bin auf der Baustelle."], run: async () => { await runTask("s_wahl"); } },
  { id: "s4", title: "Der Urlaubsplan", loc: "buero", at: "kruse", after: 3, msg: ["kruse", "Rotermund, kommen Sie mal ins Büro. Es geht um den Urlaubsplan."], run: async () => { await runTask("s_urlaub"); fx({ trust: 3 }); } },
  { id: "s5", title: "Oles erste Abrechnung", loc: "pause", at: "ole", after: 4, msg: ["ole", "Ich versteh meine Abrechnung nicht. Hilfst du mir im Pausenraum?"], run: async () => { await runTask("s_ole"); fx({ rep: 3 }); } },
  { id: "s6", title: "Mias neue Gehaltsabrechnung", loc: "lohn", at: "mia", after: 4, msg: ["mia", "Kannst du meine neue Gehaltsabrechnung gegenchecken? Bin in der Lohnbuchhaltung."], run: async () => { await runTask("s_mia"); } },
  { id: "s7", title: "Jan setzt alles ab", loc: "pause", at: "jan", after: 5, msg: ["jan", "Ich hab meine Belege für nächstes Jahr schon gesammelt! Komm mal in den Pausenraum gucken!"], run: async () => { await runTask("s_jan"); } },
  { id: "s8", title: "Tim kündigt selbst", loc: "baustelle", at: "tim", after: 6, msg: ["tim", "Kannst du mir bei einer Fristfrage helfen? Bin auf der Baustelle."], run: async () => { await runTask("s_tim"); } },
);
