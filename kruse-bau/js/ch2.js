/* Kapitel 2 – Aufstand auf dem Bau (Betriebsrat und Mitbestimmung) */
"use strict";
T("t2_vorwissen", { tp: "B", xp: 25, title: "Was weißt du schon über den Betriebsrat?", who: "mehmet", say: "Betriebsrat? Ist das nicht dasselbe wie die Gewerkschaft? Und muss nicht eh jeder Betrieb einen haben?",
  type: "tf", rows: [
    { t: "Jeder Betrieb in Deutschland muss einen Betriebsrat haben.", a: false, why: "Falsch: Ein Betriebsrat entsteht nur, wenn die Beschäftigten ihn wählen – und der Betrieb muss in der Regel mindestens fünf ständige wahlberechtigte Arbeitnehmer haben." },
    { t: "Ein Betriebsrat wird von den Beschäftigten des Betriebs gewählt.", a: true, why: "Richtig." },
    { t: "Betriebsrat und Gewerkschaft sind dasselbe.", a: false, why: "Falsch: Der Betriebsrat vertritt die Beschäftigten eines Betriebs, die Gewerkschaft ihre Mitglieder über viele Betriebe hinweg." },
    { t: "Der Betriebsrat kann bei bestimmten Fragen der Arbeitszeit mitbestimmen.", a: true, why: "Richtig: z. B. Beginn und Ende der täglichen Arbeitszeit, Pausen, Überstunden." },
    { t: "Der Betriebsrat kann einen Tarifvertrag mit dem Arbeitgeber abschließen.", a: false, why: "Falsch: Tarifverträge schließen Gewerkschaften ab. Der Betriebsrat schließt Betriebsvereinbarungen." },
    { t: "Vor einer Kündigung muss der Betriebsrat – falls vorhanden – angehört werden.", a: true, why: "Richtig: Ohne Anhörung ist die Kündigung unwirksam." }],
  explain: "Der Betriebsrat ist die gewählte Interessenvertretung im Betrieb. Seine Rechte stehen im Betriebsverfassungsgesetz (BetrVG).", unlock: ["Betriebsrat", "Betriebsverfassungsgesetz (BetrVG)"] });
const WQ = (a1, a2) => [{ l: "Darf wählen?", o: ["ja", "nein", "Info reicht nicht"], a: a1 }, { l: "Kann gewählt werden?", o: ["ja", "nein", "Info reicht nicht"], a: a2 }];
T("t2_wahl", { tp: "B", xp: 50, title: "Minispiel: Die Betriebsratswahl – Wählerliste", who: "emre", say: "Ich war in meinem alten Betrieb im Wahlvorstand. Wir brauchen eine korrekte Wählerliste – sonst kann man die Wahl anfechten. Hilf mir mal.",
  info: `<div class="info"><h4>Spickzettel Wahlrecht</h4><b>Aktives Wahlrecht (wählen):</b> Arbeitnehmer ab 16, auch Azubis · Leiharbeitnehmer, wenn sie länger als 3 Monate eingesetzt werden.<br><b>Passives Wahlrecht (gewählt werden):</b> Wahlberechtigte ab 18, seit 6 Monaten im Betrieb · Leiharbeitnehmer sind im Einsatzbetrieb nicht wählbar.</div>`,
  type: "cases", q: "Stichtag ist der Wahltag im Juli 2024. Prüfe jede Person.", cases: [
    { title: "Ole Brinker", info: [["Alter", "17"], ["Status", "Auszubildender"], ["im Betrieb seit", "1 Jahr"]], qs: WQ(0, 1), why: "Ab 16 wahlberechtigt – auch als Azubi. Wählbar erst ab 18." },
    { title: "Kai Lenz", info: [["Alter", "22"], ["Status", "Maurer"], ["im Betrieb seit", "2 Monaten"]], qs: WQ(0, 1), why: "Wählen darf er sofort. Für die Wählbarkeit fehlen die sechs Monate Betriebszugehörigkeit." },
    { title: "Can Yilmaz", info: [["Alter", "35"], ["Status", "Maurer"], ["im Betrieb seit", "8 Jahren"]], qs: WQ(0, 0), why: "Volljährig, lange im Betrieb: aktives und passives Wahlrecht." },
    { title: "David Roth", info: [["Alter", "17"], ["Status", "Schülerpraktikant"], ["Dauer", "2 Wochen"]], qs: WQ(1, 1), why: "Ein Schülerpraktikant ist kein Arbeitnehmer des Betriebs → weder wahlberechtigt noch wählbar." },
    { title: "Leon Graf", info: [["Alter", "19"], ["Status", "Auszubildender"], ["im Betrieb seit", "2 Jahren"]], qs: WQ(0, 0), why: "Über 18 und länger als sechs Monate im Betrieb – auch als Azubi wählbar." },
    { title: "Sascha Weiß", info: [["Alter", "28"], ["Status", "Leiharbeitnehmer"], ["Einsatz bei Engelshove seit", "4 Monaten"]], qs: WQ(0, 1), why: "Leiharbeitnehmer dürfen wählen, wenn sie länger als drei Monate eingesetzt werden – wählbar sind sie im Einsatzbetrieb aber nicht." },
    { title: "Piet Janssen", info: [["Alter", "30"], ["Status", "Leiharbeitnehmer"], ["Einsatz", "6 Wochen, endet nächste Woche"]], qs: WQ(1, 1), why: "Einsatz von höchstens zwei Monaten → nicht länger als drei Monate → kein Wahlrecht." },
    { title: "Rana Aziz", info: [["Alter", "26"], ["Status", "Leiharbeitnehmerin"], ["Einsatzdauer", "nicht bekannt"]], qs: WQ(2, 1), why: "Ob sie wählen darf, hängt von der Einsatzdauer ab – die fehlt. Wählbar ist sie als Leiharbeitnehmerin im Einsatzbetrieb aber in keinem Fall." },
    { title: "Herr Engelshove", info: [["Alter", "55"], ["Status", "Geschäftsführer"], ["im Betrieb seit", "28 Jahren"]], qs: WQ(1, 1), why: "Der Geschäftsführer ist Arbeitgebervertreter, kein Arbeitnehmer im Sinne des BetrVG." },
    { title: "Adem Rotermund", info: [["Alter", "21"], ["Status", "Maurergeselle"], ["im Betrieb seit", "11 Monaten"]], qs: WQ(0, 0), why: "Volljährig, länger als sechs Monate im Betrieb – Adem könnte sich selbst aufstellen lassen." }],
  hints: ["Zwei Altersgrenzen: 16 fürs Wählen, 18 fürs Gewähltwerden.", "Wählen: keine Mindestzeit (außer Leiharbeit > 3 Monate). Gewähltwerden: 6 Monate im Betrieb.", "Praktikanten und Geschäftsführer sind keine Arbeitnehmer im Sinne des Betriebsverfassungsgesetzes."],
  explain: "Aktives Wahlrecht = wählen dürfen (ab 16). Passives Wahlrecht = gewählt werden können (ab 18 und 6 Monate im Betrieb).", unlock: ["Aktives Wahlrecht", "Passives Wahlrecht"] });
T("t2_groesse", { tp: "B", xp: 30, title: "Wie groß wird der Betriebsrat?", info: `<div class="info"><h4>Staffel (Wahlberechtigte → Mitglieder)</h4>5–20 → 1 · 21–50 → 3 · 51–100 → 5 · 101–200 → 7 · 201–400 → 9 · 401–700 → 11 · 701–1.000 → 13</div>`,
  type: "combo", parts: [
    { type: "num", q: "Bestimme die Größe des Betriebsrats.", fields: [{ l: "Betrieb A: 14 Wahlberechtigte", a: 1, u: "Mitgl.", dec: 0, tol: 0 }, { l: "Engelshove Bau: 48 Wahlberechtigte", a: 3, u: "Mitgl.", dec: 0, tol: 0 }, { l: "Betrieb C: 86 Wahlberechtigte", a: 5, u: "Mitgl.", dec: 0, tol: 0 }, { l: "Betrieb D: 175 Wahlberechtigte", a: 7, u: "Mitgl.", dec: 0, tol: 0 }, { l: "Betrieb E: 350 Wahlberechtigte", a: 9, u: "Mitgl.", dec: 0, tol: 0 }] },
    { type: "choice", q: "Kann bei Engelshove Bau grundsätzlich ein Betriebsrat gewählt werden?", opts: ["Ja – es gibt mindestens fünf ständige Wahlberechtigte, davon mindestens drei wählbar.", "Nein – erst ab 50 Beschäftigten.", "Nur wenn Herr Engelshove zustimmt.", "Nur wenn der Betrieb tarifgebunden ist."], a: 0 },
    { type: "choice", q: "Herr Engelshove will keinen Betriebsrat. Kann er die Wahl verhindern?", opts: ["Ja, er ist der Arbeitgeber.", "Nein – die Beschäftigten organisieren die Wahl; der Arbeitgeber darf sie nicht behindern.", "Ja, wenn er allen eine Lohnerhöhung zahlt.", "Nur in Betrieben unter 50 Beschäftigten."], a: 1 }],
  explain: "Engelshove Bau (48 Wahlberechtigte) bekommt einen dreiköpfigen Betriebsrat. Die regelmäßigen Wahlen finden alle vier Jahre statt. Der Arbeitgeber führt keinen Betriebsrat „ein“ – er darf die Wahl aber auch nicht verhindern.", unlock: ["Wahlvoraussetzungen Betriebsrat", "Größe des Betriebsrats"] });
T("t2_ehrenamt", { tp: "B", xp: 25, title: "Betriebsrat = bezahltes Nichtstun?", who: "jan", say: "Geil, Sven. Wir schleppen hier Steine und du sitzt zwei Stunden im Büro. Und bezahlt wirst du dafür auch noch.",
  type: "choice", q: "Welche Aussagen über Svens Stellung als Betriebsratsmitglied stimmen?", opts: ["Das Betriebsratsamt ist ein Ehrenamt – Sven bekommt dafür kein zusätzliches Gehalt.", "Notwendige Betriebsratsarbeit findet während der Arbeitszeit statt; sein Lohn wird weitergezahlt.", "Die erforderlichen Kosten der Betriebsratsarbeit trägt der Arbeitgeber.", "Betriebsratsmitglieder dürfen wegen ihres Amtes weder benachteiligt noch bevorzugt werden.", "Sven bekommt für jede Sitzung einen Bonus.", "Sven muss die Sitzungszeit nacharbeiten oder dafür Urlaub nehmen.", "In großen Betrieben können Betriebsratsmitglieder vollständig von der Arbeit freigestellt werden."], a: [0, 1, 2, 3, 6],
  why: { 4: "Nein – Ehrenamt heißt: kein Extra-Geld. Auch Bevorzugung ist verboten.", 5: "Nein – notwendige Betriebsratsarbeit ist Arbeitszeit, ohne Minderung des Entgelts." },
  explain: "Sven hat recht: Notwendige Betriebsratsarbeit ist Teil seiner Aufgabe. Er bekommt nicht mehr – aber auch nicht weniger.", unlock: ["Ehrenamt Betriebsrat"] });
T("t2_schutz", { tp: "B", xp: 15, title: "Warum besonderer Kündigungsschutz?", who: "kruse", say: "Warum braucht ein Betriebsratsmitglied besonderen Kündigungsschutz? Ein normaler Mitarbeiter hat den doch auch nicht.",
  type: "choice", q: "Welche Antwort erklärt es am besten?", opts: ["Betriebsratsmitglieder müssen dem Arbeitgeber auch unbequeme Dinge sagen und Interessen durchsetzen – ohne Angst, deswegen ihren Job zu verlieren.", "Weil Betriebsratsmitglieder wichtiger sind als andere Beschäftigte.", "Weil sie von der Gewerkschaft bezahlt werden.", "Damit sie nie wieder gekündigt werden können, egal was passiert."], a: 0,
  why: [null, "Alle Beschäftigten sind gleich viel wert – der Schutz hängt am Amt, nicht an der Person.", "Betriebsratsmitglieder werden nicht von der Gewerkschaft bezahlt.", "Eine außerordentliche Kündigung aus wichtigem Grund bleibt möglich – mit Zustimmung des Betriebsrats bzw. des Gerichts."],
  explain: "Der besondere Kündigungsschutz sichert die Unabhängigkeit des Betriebsrats gegenüber dem Arbeitgeber.", unlock: ["Besonderer Kündigungsschutz (Betriebsrat)"] });
T("t2_wer", { tp: "B", xp: 50, title: "Minispiel: Wer entscheidet?", who: "kruse", say: "So, Rotermund. Ich hab hier einen Stapel Entscheidungen. Sagen Sie mir, wo ich jetzt den Betriebsrat fragen muss – und wo nicht.",
  type: "match", cats: [["mb", "Mitbestimmung"], ["an", "Anhörung"], ["pe", "Beteiligung (Einstellung/Versetzung)"], ["ag", "AG entscheidet allein"], ["tp", "Tarifparteien"]], rows: [
    { t: "Kauf eines neuen Betonmischers", a: "ag", why: "Unternehmerische Entscheidung – der Betriebsrat ist keine zweite Geschäftsführung." },
    { t: "Arbeitsbeginn dauerhaft 6:30 statt 7:00 Uhr", a: "mb", why: "Beginn und Ende der täglichen Arbeitszeit → Mitbestimmung." },
    { t: "Kameras auf dem Betriebshof, die auch Arbeitsbereiche erfassen", a: "mb", why: "Technische Einrichtung, die Verhalten oder Leistung überwachen kann → Mitbestimmung." },
    { t: "Samstagsarbeit für vier Wochen", a: "mb", why: "Vorübergehende Verlängerung der Arbeitszeit und Verteilung auf Wochentage → Mitbestimmung." },
    { t: "Urlaubsplan für die Sommermonate", a: "mb", why: "Urlaubsgrundsätze und Urlaubsplan → Mitbestimmung." },
    { t: "Kündigung eines Maurers", a: "an", why: "Vor jeder Kündigung: Anhörung. Der Betriebsrat kann sie aber nicht einfach verbieten." },
    { t: "Einstellung eines neuen Gesellen", a: "pe", why: "In Unternehmen mit mehr als 20 Wahlberechtigten ist der Betriebsrat bei Einstellungen zu beteiligen." },
    { t: "IG BAU fordert 5 % mehr Tariflohn", a: "tp", why: "Tariflöhne verhandeln Gewerkschaft und Arbeitgeberseite – nicht der Betriebsrat." },
    { t: "GPS-Ortung auf den Firmenhandys", a: "mb", why: "Technische Überwachung des Verhaltens → Mitbestimmung." },
    { t: "Eröffnung einer Niederlassung in der Nachbarstadt", a: "ag", why: "Unternehmerische Entscheidung (ggf. mit Informationsrechten)." },
    { t: "Regeln zum Hitzeschutz auf der Baustelle", a: "mb", why: "Bestimmte Regelungen zum Gesundheitsschutz sind mitbestimmungspflichtig." },
    { t: "Tarifverhandlung über die Wochenarbeitszeit", a: "tp", why: "Tarifinhalt → Tarifparteien." }],
  hints: ["Soziale Angelegenheiten wie Arbeitszeit, Urlaub, Überwachung, Gesundheit → Mitbestimmung.", "Kündigung → Anhörung, nicht Zustimmung.", "Geht es um Geld für die ganze Branche? Dann sind die Tarifparteien dran."],
  explain: "Mitbestimmung heißt nicht: Der Betriebsrat entscheidet alles. Aber bei bestimmten Fragen kann der Arbeitgeber nicht einseitig handeln.", unlock: ["Mitbestimmung", "Anhörung", "Personelle Beteiligung", "Unternehmerische Entscheidung"] });
const BQ = (a1, a2) => [{ l: "Muss der Betriebsrat beteiligt werden?", o: ["ja – Mitbestimmung", "ja – Anhörung", "nein – unternehmerische Entscheidung"], a: a1 }, { l: "Hat Herr Engelshove korrekt gehandelt?", o: ["ja", "nein"], a: a2 }];
T("t2_akten", { tp: "B", xp: 35, title: "Die Betriebsrats-Akten", who: "sven", say: "Seit der Wahl landen bei mir dauernd Beschwerden. Schau dir die Akten an: Hat Engelshove jeweils korrekt gehandelt?",
  type: "cases", cases: [
    { title: "Akte A – Früher auf die Baustelle", info: [["Engelshove", "„Im Sommer ist es mittags zu heiß. Ab nächster Woche beginnen alle Kolonnen um 6:00 statt 7:00 Uhr.“"], ["Betriebsrat", "nicht gefragt"]], qs: BQ(0, 1), why: "Beginn der Arbeitszeit = Mitbestimmung. Auch ein gutes Motiv (Hitze) erlaubt keine einseitige Anordnung." },
    { title: "Akte B – Kameras", info: [["Engelshove", "„Nach Diebstählen hänge ich Kameras auf. Mein Betrieb!“"], ["Problem", "Kameras erfassen auch Arbeitsbereiche"]], qs: BQ(0, 1), why: "Technische Überwachungseinrichtung → Mitbestimmung. Diebstahlschutz ist ein legitimes Ziel – aber nur gemeinsam mit dem Betriebsrat regelbar." },
    { title: "Akte C – Alle wollen im Juli Urlaub", info: [["Lage", "7 Beschäftigte wollen gleichzeitig die ersten drei Juliwochen frei"], ["Engelshove", "erstellt allein einen Urlaubsplan"]], qs: BQ(0, 1), why: "Urlaubsgrundsätze und Urlaubsplan sind mitbestimmungspflichtig – besonders, wenn sich Beschäftigte nicht einigen." },
    { title: "Akte D – Die Kündigung", info: [["Lage", "Ein Maurer kommt mehrfach zu spät"], ["Engelshove", "„Morgen bekommt er die Kündigung.“ Betriebsrat erfährt es danach."]], qs: BQ(1, 1), why: "Vor jeder Kündigung muss der Betriebsrat angehört werden – sonst ist die Kündigung unwirksam." },
    { title: "Akte E – Der Betonmischer", info: [["Engelshove", "kauft einen Mischer für 12.000 €"], ["Adem", "„Der Betriebsrat hätte mitentscheiden müssen.“"]], qs: BQ(2, 0), why: "Investitionen sind unternehmerische Entscheidungen – hier hat Adem unrecht." }],
  explain: "Je nach Thema hat der Betriebsrat unterschiedlich starke Rechte: Mitbestimmung, Anhörung, Beteiligung – oder keine Entscheidungsbefugnis." });
T("t2_bg", { tp: "B", xp: 30, title: "Betriebsrat oder Gewerkschaft?", who: "lukas", say: "Dann brauchen wir die IG BAU doch gar nicht mehr. Wenn wir einen Betriebsrat haben, kann der doch unsere Löhne aushandeln und notfalls zum Streik aufrufen … oder?",
  type: "match", cats: [["b", "Betriebsrat"], ["g", "Gewerkschaft"], ["bg", "beide"], ["x", "weder noch"]], rows: [
    { t: "wird von den Beschäftigten eines einzelnen Betriebs gewählt", a: "b" },
    { t: "handelt Tarifverträge aus", a: "g" },
    { t: "vertritt Arbeitnehmerinteressen", a: "bg" },
    { t: "kann zu einem rechtmäßigen Streik aufrufen", a: "g" },
    { t: "muss vor einer Kündigung angehört werden", a: "b" },
    { t: "kann bei Beginn und Ende der täglichen Arbeitszeit mitbestimmen", a: "b" },
    { t: "organisiert Arbeitnehmer verschiedener Unternehmen einer Branche", a: "g" },
    { t: "entscheidet allein, welche Maschine ein Unternehmen kauft", a: "x", why: "Das entscheidet der Arbeitgeber." }],
  explain: "Betriebsrat = gewählte Vertretung in einem Betrieb, betriebliche Mitbestimmung. Gewerkschaft = freiwillige, überbetriebliche Organisation, Tarifverträge und Arbeitskampf. Adem lag also falsch – man braucht beide.", unlock: ["Betriebsrat vs. Gewerkschaft"] });
T("t2_jav", { tp: "B", xp: 25, title: "Und was ist mit den Azubis?", who: "ole", say: "Der Betriebsrat besteht fast nur aus älteren Kollegen. Wer kümmert sich eigentlich speziell um uns Azubis?",
  type: "combo", parts: [
    { type: "choice", q: "Wann kann eine Jugend- und Auszubildendenvertretung (JAV) gewählt werden?", opts: ["Wenn es einen Betriebsrat gibt und in der Regel mindestens fünf Beschäftigte unter 18 oder Azubis unter 25 im Betrieb sind.", "In jedem Betrieb mit Auszubildenden – auch ohne Betriebsrat.", "Nur wenn die Berufsschule zustimmt.", "Nur wenn die Azubis Gewerkschaftsmitglied sind."], a: 0 },
    { type: "match", q: "Wer ist hauptsächlich zuständig?", cats: [["br", "BR"], ["jav", "JAV"], ["g", "Gewerkschaft"]], rows: [
      { t: "Ein Auszubildender beschwert sich über die Qualität seiner Ausbildung.", a: "jav", why: "Typisches JAV-Thema – sie bringt es gemeinsam mit dem Betriebsrat ein." },
      { t: "Für das Baugewerbe soll ein höherer Tariflohn ausgehandelt werden.", a: "g" },
      { t: "Im Betrieb soll die tägliche Arbeitszeit anders verteilt werden.", a: "br" },
      { t: "Auszubildende möchten ihre besonderen Interessen gegenüber dem Betriebsrat einbringen.", a: "jav" },
      { t: "Beschäftigte einer Branche sollen zu einem rechtmäßigen Streik aufgerufen werden.", a: "g" }] }],
  explain: "Die JAV vertritt Jugendliche und Azubis – aber nicht als zweite, unabhängige Vertretung: Viele Anliegen bringt sie über bzw. gemeinsam mit dem Betriebsrat ein.", unlock: ["Jugend- und Auszubildendenvertretung (JAV)"] });
T("t2_gross", { tp: "B", xp: 80, title: "Minispiel: Der Großauftrag", type: "sim", size: "md", sim: simGrossauftrag });
T("t2_abschluss", { tp: "B", xp: 35, title: "Abschließender Fall: Engelshove plant", who: "kruse", say: "Ich habe einiges vor. Wer ist wofür zuständig – und wo kann ich allein entscheiden?",
  type: "match", cats: [["mb", "Mitbestimmung BR"], ["an", "Anhörung BR"], ["ag", "Engelshove allein"], ["tp", "Tarifparteien"], ["jav", "JAV + BR"]], rows: [
    { t: "Der Arbeitsbeginn soll dauerhaft verändert werden.", a: "mb" },
    { t: "Ein Mitarbeiter soll gekündigt werden.", a: "an" },
    { t: "Ein neuer Bagger soll gekauft werden.", a: "ag" },
    { t: "Software auf den Firmenhandys soll Standorte der Beschäftigten erfassen.", a: "mb" },
    { t: "Engelshove möchte mit der IG BAU einen eigenen Haustarifvertrag abschließen.", a: "tp", why: "Ein Haustarifvertrag wird zwischen Arbeitgeber und Gewerkschaft geschlossen – der Betriebsrat ist keine Tarifvertragspartei." },
    { t: "Azubis beklagen, dass sie kaum ausbildungsbezogene Tätigkeiten erhalten.", a: "jav" }],
  explain: "Gut sortiert! Engelshove kann vieles allein entscheiden – aber nicht alles.", unlock: ["Betriebsvereinbarung", "Einigungsstelle"] });
T("t2_pruef", { tp: "B", xp: 30, title: "Prüfungstraining: Betriebsrat", type: "combo", parts: [
  { type: "choice", noShuffle: true, q: "Wann kann grundsätzlich ein Betriebsrat gewählt werden?", opts: ["Erst ab 20 Arbeitnehmern", "Wenn in der Regel mindestens fünf ständig wahlberechtigte Arbeitnehmer beschäftigt sind, von denen drei wählbar sind", "Nur wenn der Arbeitgeber zustimmt", "Nur in tarifgebundenen Betrieben"], a: 1 },
  { type: "choice", noShuffle: true, q: "Wer wählt den Betriebsrat?", opts: ["Der Arbeitgeber", "Die Gewerkschaft", "Die wahlberechtigten Arbeitnehmer des Betriebs", "Die Industrie- und Handelskammer"], a: 2 },
  { type: "choice", noShuffle: true, q: "Welche Aussage zur Kündigung ist richtig?", opts: ["Ein Betriebsrat kann jede Kündigung verhindern.", "Der Arbeitgeber muss den Betriebsrat vor jeder Kündigung anhören.", "Nur die Gewerkschaft muss informiert werden.", "Bei einer Kündigung hat der Betriebsrat keinerlei Rechte."], a: 1 },
  { type: "choice", noShuffle: true, q: "Welche Aufgabe gehört typischerweise NICHT zum Betriebsrat?", opts: ["Mitbestimmung bei der Lage der Arbeitszeit", "Beteiligung bei technischen Überwachungseinrichtungen", "Aushandeln eines Flächentarifvertrags", "Anhörung vor Kündigungen"], a: 2 },
  { type: "tf", q: "Zurück zum Anfang: Wer hat recht?", rows: [
    { t: "<b>Engelshove:</b> „Ich bin der Chef. Deshalb kann ich Arbeitsbeginn, Überwachung und Urlaub grundsätzlich allein festlegen.“", a: false, why: "Gerade diese Fragen sind mitbestimmungspflichtig." },
    { t: "<b>Adem:</b> „Wenn wir einen Betriebsrat haben, darf der Chef niemanden mehr kündigen.“", a: false, why: "Der Betriebsrat muss angehört werden, hat aber kein allgemeines Vetorecht." },
    { t: "<b>Mehmet:</b> „Es ist immer noch seine Firma. Der Betriebsrat darf nicht überall mitentscheiden.“", a: true, why: "Richtig – unternehmerische Entscheidungen bleiben beim Arbeitgeber." }] }],
  explain: "Merke: Mitbestimmung bedeutet nicht, dass der Betriebsrat alles entscheidet – sondern dass der Arbeitgeber bestimmte betriebliche Fragen nicht allein entscheidet." });
T("t2_urteil", { tp: "B", xp: 20, title: "Dein Urteil: Braucht ein guter Chef einen Betriebsrat?", who: "mehmet", say: "In einem Betrieb mit einem guten Chef ist ein Betriebsrat eigentlich überflüssig. Engelshove ist doch eigentlich okay.",
  type: "choice", q: "Welche Argumente sind für ein begründetes Urteil tragfähig?", opts: ["Arbeitnehmerinteressen sollten nicht allein vom Wohlwollen einer einzelnen Person abhängen – Chefs und Lagen ändern sich.", "Der Betriebsrat hat in bestimmten Fragen (z. B. Arbeitszeit, Überwachung) echte Rechte – ein einzelner Beschäftigter hat sie nicht.", "Ein Betriebsrat kann auch dem Betrieb nützen: Konflikte früh lösen, Regeln nachvollziehbar machen, Akzeptanz schaffen.", "Mit Betriebsrat darf der Chef gar nichts mehr allein entscheiden.", "Ein Betriebsrat lohnt sich nur in Konzernen mit tausenden Beschäftigten."], a: [0, 1, 2],
  why: { 3: "Falsch – unternehmerische Entscheidungen bleiben beim Arbeitgeber.", 4: "Falsch – schon ab fünf Wahlberechtigten möglich." },
  explain: "Auch wenn der Chef fair ist: Ein Betriebsrat macht Mitsprache verlässlich – unabhängig von Personen. Und er ist kein Gegner, sondern soll mit dem Arbeitgeber zum Wohl von Beschäftigten und Betrieb zusammenarbeiten." });

async function simGrossauftrag(mb, mf, finish) {
  let pts = 0, max = 0;
  const ui = h("div"); mb.append(ui);
  ui.innerHTML = `<div class="story"></div>`; ui.querySelector(".story").replaceWith(storyBlock("kruse", "Das ist einer der wichtigsten Aufträge unserer Firmengeschichte – das neue Ärztehaus. Wenn wir den Termin halten wollen, müssen wir für sechs Wochen früher anfangen und mehrere Samstage arbeiten. Ich häng das morgen ans Schwarze Brett."));
  ui.append(storyBlock("sven", "Die Belastung ist zu hoch. Und so einfach per Aushang geht das auch nicht."));
  const q1 = await new Promise((res) => {
    const w = h("div", { class: "opts" }); ui.append(h("div", { class: "q" }, "1) Darf Herr Engelshove die Samstagsarbeit und den früheren Beginn einfach per Aushang anordnen?"), w);
    [["Ja – es geht um einen Auftrag, also eine unternehmerische Entscheidung.", false], ["Nein – Lage der Arbeitszeit und vorübergehende Verlängerung sind mitbestimmungspflichtig. Er braucht eine Einigung mit dem Betriebsrat.", true], ["Ja – wenn er Überstundenzuschläge zahlt, braucht er niemanden zu fragen.", false]].forEach(([t, ok]) => w.append(h("button", { class: "opt", onclick: () => { max++; if (ok) pts++; beep(ok ? "ok" : "no"); w.replaceWith(h("div", { class: "fb " + (ok ? "ok" : "no"), html: ok ? "Richtig: Ob der Auftrag angenommen wird, entscheidet Engelshove. Wie dafür gearbeitet wird (Arbeitszeit), bestimmt der Betriebsrat mit." : "Nein: Den Auftrag annehmen darf Engelshove allein – aber die Arbeitszeiten dafür sind mitbestimmungspflichtig, auch mit Zuschlägen." })); res(); } }, h("i"), h("span", {}, t))));
  });
  // Interessen
  await new Promise((res) => {
    ui.append(h("div", { class: "q", style: "margin-top:14px" }, "2) Ordne die Interessen: Wer hat welches Anliegen?"));
    const box = h("div"); ui.append(box);
    const R = RENDER.sort(box, { cats: [["ag", "Geschäftsführung"], ["br", "Betriebsrat / Beschäftigte"]], cols: 2, items: [
      { t: "Termin halten, Vertragsstrafe vermeiden", c: "ag" }, { t: "Folgeaufträge sichern – und damit Arbeitsplätze", c: "ag" }, { t: "Kinderbetreuung morgens organisieren", c: "br" }, { t: "Erholung am Wochenende, Zeit für Familie", c: "br" }, { t: "Gesundheit bei Hitze und Müdigkeit", c: "br" }, { t: "Kosten für Zuschläge im Rahmen halten", c: "ag" }] });
    const b = h("button", { class: "btn pri", style: "margin-top:8px", onclick: () => { const r = R.check(); if (!r.noTry || r.ok) { max++; if (r.ok) pts++; R.reveal(); b.remove(); beep(r.ok ? "ok" : "no"); box.append(h("div", { class: "fb " + (r.ok ? "ok" : "no"), html: r.ok ? "Genau – beide Seiten haben berechtigte Interessen." : "Nicht ganz – so sind die Interessen verteilt (siehe oben)." })); res(); } } }, "Prüfen");
    ui.append(b);
  });
  // Paket
  const sel = { start: null, sa: null, aus: null, haerte: null, frist: null };
  const opts = {
    start: [["6:00 Uhr", 0], ["6:30 Uhr", 1], ["7:00 Uhr (wie bisher)", 2]],
    sa: [["kein Samstag", 0], ["2 Samstage", 1], ["3 Samstage", 2], ["alle 6 Samstage", 3]],
    aus: [["kein Ausgleich", 0], ["nur Freizeitausgleich", 1], ["nur 25 % Zuschlag", 2], ["Wahl: Freizeit oder Zuschlag", 3]],
    haerte: [["keine Ausnahmen", 0], ["Härtefallregel für Eltern (Tausch in der Kolonne)", 1]],
    frist: [["Ankündigung am Vortag", 0], ["Ankündigung eine Woche vorher", 1]],
  };
  await new Promise((res) => {
    ui.append(h("div", { class: "q", style: "margin-top:14px" }, "3) Entwickle als Vermittler einen Vorschlag für eine Betriebsvereinbarung (sechs Wochen)."));
    const meters = h("div", { class: "meters" }); ui.append(meters);
    const tbl = h("div"); ui.append(tbl);
    const labels = { start: "Arbeitsbeginn", sa: "Samstagsarbeit", aus: "Ausgleich", haerte: "Härtefälle", frist: "Ankündigung" };
    const score = () => {
      const s = sel; let ag = 50, br = 50;
      ag += [25, 15, -25][s.start ?? 2]; br += [-25, 5, 15][s.start ?? 2];
      ag += [-30, 10, 20, 30][s.sa ?? 0]; br += [20, 5, -5, -35][s.sa ?? 0];
      ag += [15, 5, -5, -5][s.aus ?? 0]; br += [-35, 5, 10, 20][s.aus ?? 0];
      ag += [0, -3][s.haerte ?? 0]; br += [-10, 12][s.haerte ?? 0];
      ag += [3, -3][s.frist ?? 0]; br += [-8, 8][s.frist ?? 0];
      return [Math.max(0, Math.min(100, ag)), Math.max(0, Math.min(100, br))];
    };
    const drawM = () => { const [a, b] = score(); meters.innerHTML = ""; meters.append(h("div", { class: "meter2" }, h("small", {}, h("span", {}, "Zufriedenheit Herr Engelshove"), h("b", {}, a + " %")), h("div", { class: "bar" }, h("i", { style: `width:${a}%;background:var(--or)` }))), h("div", { class: "meter2" }, h("small", {}, h("span", {}, "Zufriedenheit Betriebsrat"), h("b", {}, b + " %")), h("div", { class: "bar" }, h("i", { style: `width:${b}%;background:var(--blu)` })))); };
    Object.entries(opts).forEach(([k, arr]) => { const chips = h("div", { class: "chips", style: "justify-content:flex-start" }); arr.forEach(([t, v]) => chips.append(h("button", { onclick: (e) => { sel[k] = v; [...chips.children].forEach((b) => b.classList.toggle("sel", b === e.currentTarget)); drawM(); } }, t))); tbl.append(h("div", { class: "mrow" }, h("b", {}, labels[k]), chips)); });
    drawM();
    const go = h("button", { class: "btn pri", style: "margin-top:8px", onclick: () => {
      if (Object.values(sel).some((v) => v === null)) { toast("Bitte für jeden Punkt eine Option wählen."); return; }
      const [a, b] = score(); max += 2; const fb = h("div");
      if (a >= 60 && b >= 60) { pts += 2; fb.className = "fb ok"; fb.innerHTML = `<h3>Einigung!</h3><p>Engelshove: „Damit kann ich arbeiten.“ · Sven: „Das unterschreiben wir.“ Die Betriebsvereinbarung „Großauftrag Ärztehaus“ wird unterschrieben.</p>`; }
      else if (a >= 45 && b >= 45) { pts += 1; fb.className = "fb no"; fb.innerHTML = `<h3>Fast</h3><p>Beide Seiten murren, einigen sich nach einer weiteren Runde aber knapp. Ein ausgewogeneres Paket (z. B. 6:30 Uhr, 2–3 Samstage, Wahl zwischen Freizeit und Zuschlag, Härtefallregel, Ankündigung eine Woche vorher) hätte schneller überzeugt.</p>`; }
      else { fb.className = "fb no"; fb.innerHTML = `<h3>Keine Einigung</h3><p>Eine Seite lehnt ab (Engelshove ${a} %, Betriebsrat ${b} %). Ausgewogen wäre z. B.: 6:30 Uhr, 2–3 Samstage, Wahl zwischen Freizeit und Zuschlag, Härtefallregel, Ankündigung eine Woche vorher.</p>`; }
      go.remove(); ui.append(fb); beep(a >= 60 && b >= 60 ? "ok" : "no"); res();
    } }, "Vorschlag vorlegen");
    ui.append(go);
  });
  await new Promise((res) => {
    const w = h("div", { class: "opts" }); ui.append(h("div", { class: "q", style: "margin-top:14px" }, "4) Und wenn sich Arbeitgeber und Betriebsrat in einer mitbestimmungspflichtigen Frage gar nicht einigen?"), w);
    [["Dann entscheidet die Einigungsstelle mit einem neutralen Vorsitzenden.", true], ["Dann entscheidet der Arbeitgeber allein.", false], ["Dann ruft der Betriebsrat zum Streik auf.", false]].forEach(([t, ok]) => w.append(h("button", { class: "opt", onclick: () => { max++; if (ok) pts++; beep(ok ? "ok" : "no"); w.replaceWith(h("div", { class: "fb " + (ok ? "ok" : "no"), html: ok ? "Richtig: Die Einigungsstelle ersetzt dann die fehlende Einigung." : "Nein: Dann entscheidet die <b>Einigungsstelle</b>. Ein Betriebsrat darf nicht zum Streik aufrufen." })); res(); } }, h("i"), h("span", {}, t))));
  });
  finish(pts / max, `<div class="merke"><b>Merke:</b> Arbeitgeber und Betriebsrat sollen zum Wohl der Beschäftigten <i>und</i> des Betriebs zusammenarbeiten. Mitbestimmung führt zu Verhandlungen – und oft zu besseren, akzeptierten Lösungen.</div>`);
}

CHAPTERS.push({
  title: "Kapitel 2 – Aufstand auf dem Bau", tp: "B", topic: true, when: "Juni bis Oktober 2024",
  intro: "Herr Engelshove verlegt den Arbeitsbeginn, will Kameras installieren und ordnet kurzfristig Überstunden an. Im Pausenraum fällt der Satz: „Vielleicht sollten wir endlich einen Betriebsrat wählen.“ Engelshove Bau hat inzwischen 48 Beschäftigte.",
  steps: [
    { title: "Ansprache auf dem Betriebshof", desc: "Herr Engelshove hat Neuigkeiten.", loc: "betriebshof", at: "kruse", run: async () => {
      S.date = "Montag, 3. Juni 2024";
      await say("kruse", "Alle mal herhören! Ab nächster Woche beginnen wir dauerhaft um 6:30 Uhr statt um 7:00 Uhr.");
      await say("lukas", "Das ist für einige Kollegen wegen der Kinderbetreuung ziemlich schwierig.");
      await say("kruse", "Außerdem werden auf dem Betriebshof Kameras installiert. Ich möchte wissen, was hier während der Arbeitszeit passiert.");
      await say("jan", "Und die Überstunden letzte Woche? Wir wussten erst am Nachmittag, dass wir länger bleiben sollen.");
      await say("kruse", "Ich führe den Betrieb und trage das wirtschaftliche Risiko. Irgendjemand muss schließlich entscheiden.");
      Dlg.close();
    } },
    { title: "Diskussion im Pausenraum", desc: "In der Frühstückspause wird diskutiert.", loc: "pause", at: "mehmet", run: async () => {
      await say("emre", "Vielleicht sollten wir endlich einen Betriebsrat wählen.");
      await say("mehmet", "Wozu? Wenn ich ein Problem habe, gehe ich direkt zum Chef. Dafür brauche ich keinen Betriebsrat.");
      const c = await ask("lukas", "Wie siehst du das? (Deine erste Einschätzung – keine Bewertung)", ["„Wir brauchen hier endlich einen Betriebsrat.“", "„Mehmet hat recht – mit einem guten Chef braucht man keinen.“", "„Weiß nicht. Was darf ein Betriebsrat überhaupt?“"]);
      S.flags.brHypo = c; Dlg.close();
      await runTask("t2_vorwissen");
      Dlg.close();
    } },
    { title: "Die Betriebsratswahl vorbereiten", desc: "Emre im Pausenraum braucht Hilfe mit der Wählerliste.", loc: "pause", at: "emre", run: async () => {
      await say("emre", "Ich hab mit ein paar Kollegen gesprochen. Wir machen das. Ich lade zur Betriebsversammlung ein, dort wählen wir einen Wahlvorstand."); Dlg.close();
      await runTask("t2_wahl"); await runTask("t2_groesse");
      await say(null, "*Juli 2024.* Die Betriebsratswahl findet statt. Gewählt werden **Sven Albers** (Vorsitz), **Emre Doğan** und **Mia Schulte**.");
      S.flags.brOpen = true; meet("sven", "mia"); fx({ rep: 6 });
      toast("Neuer Ort freigeschaltet: <b>Betriebsratsbüro</b>");
      S.date = "Dienstag, 16. Juli 2024";
      Dlg.close();
    } },
    { title: "Der neue Betriebsrat", desc: "Besuche Sven im Betriebsratsbüro.", loc: "br", at: "sven", run: async () => {
      await say("sven", "Willkommen im neuen Betriebsratsbüro! Wir haben gleich die erste Sitzung – während der Arbeitszeit. Jan findet das schon unverschämt."); Dlg.close();
      await runTask("t2_ehrenamt"); await runTask("t2_schutz");
      await say("sven", "Engelshove will übrigens mit dir reden. Er hat wohl einen Stapel Entscheidungen und will wissen, wo er uns jetzt fragen muss."); Dlg.close();
    } },
    { title: "Wer entscheidet?", desc: "Herr Engelshove im Büro wartet mit einem Stapel Entscheidungen.", loc: "buero", at: "kruse", run: async () => {
      await runTask("t2_wer");
      await say("kruse", "Hm. Na gut. Dann reden wir mit dem Betriebsrat über die Kameras – Diebstähle will ich trotzdem verhindern."); fx({ trust: 3 }); Dlg.close();
      await runTask("t2_akten");
      Dlg.close();
    } },
    { title: "Betriebsrat oder Gewerkschaft? Und die Azubis?", desc: "Im Pausenraum hat Ole Fragen.", loc: "pause", at: "ole", run: async () => {
      meet("ole");
      await runTask("t2_bg"); await runTask("t2_jav"); Dlg.close();
    } },
    { title: "Der Großauftrag", desc: "Herr Engelshove und der Betriebsrat streiten über Arbeitszeiten – vermittle im Büro.", loc: "buero", at: "kruse", run: async () => {
      S.date = "Montag, 9. September 2024";
      await runTask("t2_gross");
      await say("kruse", "Rotermund, Sie haben ein gutes Gespür dafür, was beide Seiten brauchen. Das merk ich mir."); fx({ trust: 5, rep: 4 }); Dlg.close();
    } },
    { title: "Bilanz im Betriebsratsbüro", desc: "Sven will mit dir Bilanz ziehen.", loc: "br", at: "sven", run: async () => {
      await runTask("t2_abschluss"); await runTask("t2_pruef"); await runTask("t2_urteil");
      const h0 = ["„Wir brauchen einen Betriebsrat“", "„Mit gutem Chef braucht man keinen“", "„Weiß nicht“"][S.flags.brHypo ?? 2];
      await say("lukas", `Am Anfang dachte ich: ${h0}. Jetzt weiß ich, wo der Betriebsrat mitbestimmt – und wo nicht.`);
      await say("sven", "Und du hast gesehen: Ein Betriebsrat ist kein Gegner vom Chef. Wir arbeiten zusammen – manchmal eben mit Reibung."); Dlg.close();
    } },
  ],
  end: async () => { achieve("stimme"); },
});
