/* Kapitel 6 – Gekündigt um 06:12 Uhr (Arbeitsrecht) */
"use strict";
const FRIST_INFO = `<div class="info"><h4>Wissen kompakt – Fristen (§ 622 BGB)</h4><b>Probezeit</b> (max. 6 Monate): 2 Wochen, ohne festen Termin · <b>Grundfrist</b>: 4 Wochen zum 15. oder zum Monatsende · <b>Arbeitgeberkündigung</b> nach Betriebszugehörigkeit, jeweils zum Monatsende: ab 2 J. 1 Monat · ab 5 J. 2 Monate · ab 8 J. 3 Monate · ab 10 J. 4 Monate · ab 12 J. 5 Monate · ab 15 J. 6 Monate · ab 20 J. 7 Monate. Für Kündigungen <b>durch den Arbeitnehmer</b> bleibt es bei der Grundfrist. Arbeits- oder Tarifvertrag können abweichen – erst dort nachschauen!</div>`;
T("t6_whatsapp", { tp: "A", xp: 35, title: "Minispiel: Bens Smartphone", who: "ben", say: "Adem, schau mal, was Engelshove mir heute um 6:12 Uhr geschrieben hat. Bin ich jetzt raus?", doc: "whatsapp",
  type: "combo", parts: [
    { type: "choice", q: "Ist diese Nachricht eine wirksame Kündigung?", opts: ["Nein – eine Kündigung muss schriftlich auf Papier mit eigenhändiger Unterschrift erfolgen; WhatsApp reicht nicht.", "Ja – Ben hat die Nachricht ja gelesen.", "Ja – in der Probezeit gelten keine Formvorschriften.", "Ja, wenn Engelshove noch ein „Gruß“ darunter setzt."], a: 0, why: [null, "Lesen ersetzt die Schriftform nicht.", "Auch in der Probezeit gilt die Schriftform (§ 623 BGB).", "Ein getippter Gruß ist keine eigenhändige Unterschrift."] },
    { type: "choice", q: "Was sollte Ben jetzt tun?", opts: ["Am nächsten Morgen ganz normal zur Arbeit erscheinen und seine Arbeit anbieten.", "Sich beraten lassen – beim Betriebsrat oder bei der Gewerkschaft.", "Die Nachricht als Beweis sichern (Screenshot).", "Den Schlüssel sofort abgeben und nicht mehr kommen.", "Engelshove eine wütende Sprachnachricht schicken."], a: [0, 1, 2], why: { 3: "Die Nachricht beendet das Arbeitsverhältnis nicht – Ben würde ohne Not unentschuldigt fehlen.", 4: "Bleib sachlich – das hilft Ben nicht." } }],
  explain: "Die WhatsApp-Nachricht ist keine wirksame Kündigung (§ 623 BGB: Schriftform, elektronische Form ausgeschlossen). Ben ist weiter angestellt.", unlock: ["Schriftform der Kündigung", "Probezeit"] });
T("t6_anhoerung", { tp: "A", xp: 25, title: "Wurde der Betriebsrat angehört?", who: "sven", say: "Engelshove hat uns am 22.02. tatsächlich noch eine Anhörung geschickt – nachdem er gemerkt hat, dass das per WhatsApp nicht geht. Wir haben Bedenken geäußert.", doc: "anhoerung",
  type: "combo", parts: [
    { type: "choice", q: "Muss der Betriebsrat auch vor einer Kündigung in der Probezeit angehört werden?", opts: ["Ja – vor jeder Kündigung, auch in der Probezeit.", "Nein – in der Probezeit braucht man den Betriebsrat nicht.", "Nur bei Betriebsratsmitgliedern."], a: 0 },
    { type: "choice", q: "Der Betriebsrat hat Bedenken geäußert. Was folgt daraus?", opts: ["Engelshove muss die Bedenken prüfen, darf aber trotzdem kündigen – Anhörung ist keine Zustimmung.", "Die Kündigung ist damit automatisch unwirksam.", "Engelshove braucht jetzt eine Genehmigung des Arbeitsgerichts."], a: 0 }],
  explain: "Ohne Anhörung wäre die Kündigung unwirksam. Mit Anhörung – auch wenn der Betriebsrat Bedenken hat – kann Engelshove kündigen.", unlock: ["Anhörung"] });
T("t6_benfrist", { tp: "A", xp: 30, title: "Die schriftliche Kündigung: Wann endet das Arbeitsverhältnis?", info: FRIST_INFO, doc: "kuendigung_ben",
  type: "combo", parts: [
    { type: "calendar", q: "Herr Engelshove übergibt Ben die unterschriebene Kündigung am <b>Montag, 1. März 2027</b>. Ben ist seit drei Monaten im Betrieb (Probezeit sechs Monate). Markiere das Ende des Arbeitsverhältnisses.", start: "2027-03", a: "2027-03-15", marks: [{ date: "2027-03-01", l: "Zugang der Kündigung" }], why: "In der Probezeit gilt eine Frist von zwei Wochen – ab dem Tag nach dem Zugang gezählt, ohne festen Termin (15./Monatsende)." },
    { type: "choice", q: "Ben fragt: „Kann ich mich auf das Kündigungsschutzgesetz berufen?“", opts: ["Nein – es gilt erst nach mehr als sechs Monaten im Betrieb (und in Betrieben mit mehr als zehn Beschäftigten). Ben ist erst drei Monate da.", "Ja – Engelshove Bau hat mehr als zehn Beschäftigte, das reicht.", "Ja – in der Probezeit ist der Schutz sogar besonders stark."], a: 0 }],
  hints: ["Zwei Wochen ab Zugang: Montag + 14 Tage."],
  explain: "Zugang Montag, 01.03.2027 → Ende Montag, 15.03.2027. Das KSchG greift für Ben noch nicht (Wartezeit sechs Monate).", unlock: ["Kündigungsschutzgesetz (KSchG)"] });
T("t6_agentur", { tp: "A", xp: 30, title: "Arbeitsuchend melden", who: "nowak", say: "Herr Hollmann, wann haben Sie die Kündigung bekommen? Am 1. März? Und das Arbeitsverhältnis endet schon am 15. März?",
  type: "combo", parts: [
    { type: "calendar", q: "Bis wann musste sich Ben spätestens arbeitsuchend melden?", start: "2027-03", a: "2027-03-04", marks: [{ date: "2027-03-01", l: "Kenntnis von der Kündigung" }, { date: "2027-03-15", l: "Ende des Arbeitsverhältnisses" }], why: "Zwischen Kenntnis und Ende liegen weniger als drei Monate → Meldung innerhalb von drei Tagen nach Kenntnis." },
    { type: "choice", q: "Was droht, wenn man sich zu spät arbeitsuchend meldet?", opts: ["Eine Sperrzeit beim Arbeitslosengeld (in der Regel eine Woche).", "Die Kündigung wird unwirksam.", "Nichts – die Meldung ist freiwillig."], a: 0 },
    { type: "choice", q: "Was sollte Ben vor seinem letzten Arbeitstag außerdem klären?", opts: ["Ein qualifiziertes Arbeitszeugnis verlangen.", "Resturlaub nehmen oder sich auszahlen lassen, wenn er nicht mehr genommen werden kann.", "Die Kündigung unterschreiben, damit sie gültig wird.", "Sich bei Engelshove für die Kündigung bedanken, sonst gibt's kein Zeugnis."], a: [0, 1], why: { 2: "Die Empfangsbestätigung ist keine Zustimmung – wirksam wird die Kündigung durch Zugang.", 3: "Den Anspruch auf ein Zeugnis hat Ben so oder so." } }],
  explain: "Kenntnis am Montag, 01.03. → Meldung bis Donnerstag, 04.03.2027. Bei längeren Fristen: spätestens drei Monate vor dem Ende.", unlock: ["Arbeitsuchendmeldung", "Arbeitszeugnis", "Resturlaub"] });
T("t6_fristen", { tp: "A", xp: 60, title: "Minispiel: Der Fristenkalender", who: "sven", say: "In der Sprechstunde kommen dauernd Fristfragen. Hier sind vier Fälle – markier jeweils das Ende des Arbeitsverhältnisses.", info: FRIST_INFO,
  type: "combo", parts: [
    { type: "calendar", q: "<b>Emre</b> ist seit 7 Jahren bei Engelshove Bau. Engelshove kündigt ihm (Gedankenspiel!) schriftlich, Zugang am <b>12. März 2027</b>.", start: "2027-03", a: "2027-05-31", marks: [{ date: "2027-03-12", l: "Zugang" }], why: "Ab 5 Jahren: 2 Monate zum Monatsende. 12.03. + 2 Monate = 12.05. → nächstes Monatsende." },
    { type: "calendar", q: "<b>Jan</b> (3 Jahre im Betrieb) kündigt selbst. Seine Kündigung geht Engelshove am <b>3. Februar 2027</b> zu. Wann endet das Arbeitsverhältnis frühestens?", start: "2027-02", a: "2027-03-15", marks: [{ date: "2027-02-03", l: "Zugang" }], why: "Für Arbeitnehmer gilt die Grundfrist: 4 Wochen zum 15. oder Monatsende. 03.02. + 4 Wochen = 03.03. → nächster möglicher Termin." },
    { type: "calendar", q: "<b>Tim</b> ist seit 14 Jahren dabei. Arbeitgeberkündigung, Zugang am <b>20. April 2027</b>.", start: "2027-04", a: "2027-09-30", marks: [{ date: "2027-04-20", l: "Zugang" }], why: "Ab 12 Jahren: 5 Monate zum Monatsende. 20.04. + 5 Monate = 20.09. → Monatsende." },
    { type: "calendar", q: "<b>Mia</b> ist seit 3 Jahren angestellt. Arbeitgeberkündigung, Zugang am <b>10. Juni 2027</b>.", start: "2027-06", a: "2027-07-31", marks: [{ date: "2027-06-10", l: "Zugang" }], why: "Ab 2 Jahren: 1 Monat zum Monatsende. 10.06. + 1 Monat = 10.07. → Monatsende." }],
  hints: ["Wer kündigt? Nur bei Arbeitgeberkündigungen verlängert sich die Frist.", "Frist ab Zugang addieren, dann zum nächsten zulässigen Termin (Monatsende bzw. 15./Monatsende) aufrunden."],
  explain: "Emre: 31.05.2027 · Jan: 15.03.2027 · Tim: 30.09.2027 · Mia: 31.07.2027.", unlock: ["Grundkündigungsfrist", "Verlängerte Kündigungsfristen"] });
T("t6_fristen2", { tp: "A", xp: 20, title: "Fristen verstehen", type: "combo", parts: [
  { type: "choice", noShuffle: true, q: "Ein Geselle ist seit 6 Jahren im Betrieb. Der Arbeitgeber kündigt ordentlich (ohne abweichende Regelung). Welche Frist gilt?", opts: ["2 Wochen", "4 Wochen zum 15. oder Monatsende", "1 Monat zum Monatsende", "2 Monate zum Monatsende", "3 Monate zum Monatsende"], a: 3 },
  { type: "choice", q: "Warum haben Arbeitnehmer mit langer Betriebszugehörigkeit längere Fristen verdient?", opts: ["Sie haben lange für den Betrieb gearbeitet und brauchen oft mehr Zeit, eine neue Stelle zu finden.", "Weil ältere Arbeitnehmer weniger leisten.", "Damit der Arbeitgeber länger Zeit hat, einen Nachfolger einzuarbeiten."], a: 0 }],
  explain: "Längere Fristen schützen langjährige Beschäftigte. Arbeitsvertrag oder Tarifvertrag können abweichende Fristen regeln – deshalb immer zuerst dort nachschauen." });
T("t6_abm_check", { tp: "A", xp: 35, title: "Minispiel: Die Abmahnungswerkstatt", who: "kruse", say: "Tenbrink ist im Februar dreimal zu spät gekommen – am 8., 15. und 22., jeweils gegen 7:10 statt 6:30 Uhr. Ich hab drei Entwürfe. Welcher taugt was?",
  info: `<div class="info"><h4>Die drei Bausteine einer Abmahnung</h4><b>1 Beschreibung</b> (welches Verhalten, wann) · <b>2 Rüge</b> (als Pflichtverletzung beanstandet) · <b>3 Warnung</b> (Kündigung im Wiederholungsfall angedroht)</div>
  <div class="doc" style="margin-bottom:10px"><p><b>A:</b> „Jan, du bist ein fauler Typ. So geht das nicht mehr weiter. Engelshove“</p><p><b>B:</b> „Sie sind am 08.02., 15.02. und 22.02.2027 jeweils gegen 7:10 Uhr statt um 6:30 Uhr zur Arbeit erschienen. Pünktlichkeit ist eine Pflicht aus Ihrem Arbeitsvertrag, dieses Verhalten beanstande ich. Bei weiteren Verstößen müssen Sie mit einer Kündigung rechnen. Engelshove“</p><p><b>C:</b> „Wegen ständigen Zuspätkommens kündige ich Ihnen fristlos. Engelshove“</p></div>`,
  type: "cases", cases: ["A", "B", "C"].map((k, i) => ({ title: "Entwurf " + k, info: [], qs: [{ l: "Beschreibung?", o: ["ja", "nein"], a: i === 1 ? 0 : 1 }, { l: "Rüge?", o: ["ja", "nein"], a: i === 1 ? 0 : 1 }, { l: "Warnung?", o: ["ja", "nein"], a: i === 1 ? 0 : 1 }, { l: "Wirksame Abmahnung?", o: ["ja", "nein"], a: i === 1 ? 0 : 1 }],
    why: ["A ist eine Beleidigung, keine Abmahnung: kein konkretes Verhalten (Beschreibung), daher auch keine Rüge einer bestimmten Pflichtverletzung, keine Warnung.", "B enthält alle drei Bausteine.", "C ist gar keine Abmahnung, sondern eine fristlose Kündigung – ohne Beschreibung, Rüge oder Warnung."][i] })),
  explain: "Nur Entwurf B ist eine wirksame Abmahnung: konkret, beanstandend, mit Warnung.", unlock: ["Abmahnung"] });
T("t6_abm_more", { tp: "A", xp: 40, title: "Abmahnung: C, Jans Rechte und die Folgen", type: "combo", parts: [
  { type: "choice", q: "Entwurf C (fristlose Kündigung) ist wahrscheinlich unwirksam. Warum?", opts: ["Eine fristlose Kündigung braucht einen wichtigen Grund (§ 626 BGB) – dreimaliges Zuspätkommen reicht ohne vorherige Abmahnung in der Regel nicht.", "Weil fristlose Kündigungen grundsätzlich verboten sind.", "Weil sie nicht per WhatsApp kam."], a: 0 },
  { type: "choice", q: "Jan sagt: „Am 22. Februar war die Autobahn wegen eines Unfalls gesperrt – das war nicht meine Schuld!“ Was kann Jan tun?", opts: ["Eine schriftliche Gegendarstellung zur Personalakte geben.", "Die Entfernung der Abmahnung aus der Personalakte verlangen (notfalls vor dem Arbeitsgericht).", "Sich beim Betriebsrat beschweren und Unterstützung holen.", "Die Abmahnung einfach zerreißen – dann gilt sie nicht.", "Ab sofort gar nicht mehr kommen."], a: [0, 1, 2] },
  { type: "choice", q: "Eine Woche nach der Abmahnung kommt Jan wieder 40 Minuten zu spät – ohne Grund. Was darf Herr Engelshove jetzt?", opts: ["Eine ordentliche verhaltensbedingte Kündigung aussprechen – nach Anhörung des Betriebsrats und mit Kündigungsfrist.", "Jan sofort ohne Anhörung fristlos kündigen.", "Jan den Lohn für den ganzen Monat streichen.", "Gar nichts – eine Abmahnung verbraucht alle Konsequenzen."], a: 0 }],
  explain: "Die Abmahnung gibt Jan die Chance, sein Verhalten zu ändern. Wiederholt er den Verstoß, ist eine verhaltensbedingte Kündigung möglich – mit Frist und Betriebsratsanhörung." });
T("t6_abm_build", { tp: "A", xp: 30, title: "Eine korrekte Abmahnung erstellen", type: "build", q: "Engelshove bittet: „Machen Sie mir das mal ordentlich.“ Stelle eine sachlich korrekte Abmahnung zusammen.",
  head: KRUSE_LOGO + "<b>Herrn Jan Tenbrink</b> · Musterstadt, 01.03.2027<br><br><b>Abmahnung</b><br><br>",
  blocks: [
    { t: "Sehr geehrter Herr Tenbrink,", ok: true },
    { t: "Sie sind am 08.02., 15.02. und 22.02.2027 jeweils erst gegen 7:10 Uhr statt um 6:30 Uhr zur Arbeit erschienen.", ok: true },
    { t: "Damit haben Sie gegen Ihre arbeitsvertragliche Pflicht zur pünktlichen Arbeitsaufnahme verstoßen. Dieses Verhalten beanstanden wir ausdrücklich.", ok: true },
    { t: "Wir fordern Sie auf, künftig pünktlich zu erscheinen. Im Wiederholungsfall müssen Sie mit einer Kündigung Ihres Arbeitsverhältnisses rechnen.", ok: true },
    { t: "Mit freundlichen Grüßen\nKruse Bau GmbH, K. Engelshove", ok: true },
    { t: "Sie sind ein fauler und unzuverlässiger Mitarbeiter.", ok: false, why: "Eine Beleidigung ist keine Beschreibung des Verhaltens." },
    { t: "Hiermit kündigen wir Ihnen fristlos.", ok: false, why: "Eine Abmahnung ist keine Kündigung." },
    { t: "Ihr Lohn wird für den Monat Februar um 50 % gekürzt.", ok: false, why: "Eine pauschale Lohnkürzung ist unzulässig (für tatsächlich nicht geleistete Zeit muss allerdings nicht gezahlt werden)." }],
  explain: "Beschreibung (Daten, Uhrzeiten) – Rüge (Pflichtverletzung) – Warnung (Kündigung im Wiederholungsfall). Eine Abmahnung braucht keine Schriftform, sollte aber aus Beweisgründen schriftlich erfolgen." });
T("t6_gruende", { tp: "A", xp: 30, title: "Warum wird gekündigt?", who: "albrecht", say: "Bevor wir uns die Akten ansehen: Kennen Sie die drei Arten von Kündigungsgründen nach dem Kündigungsschutzgesetz?",
  type: "match", cats: [["p", "personenbedingt"], ["v", "verhaltensbedingt"], ["b", "betriebsbedingt"]], rows: [
    { t: "Ein Geselle darf nach einem Bandscheibenvorfall dauerhaft nicht mehr schwer heben.", a: "p", why: "Er kann die Arbeit dauerhaft nicht leisten – ohne eigenes Verschulden." },
    { t: "Ein Maurer nimmt mehrfach Material mit nach Hause.", a: "v", why: "Schuldhafte Pflichtverletzung." },
    { t: "Durch Auftragsmangel fällt eine Stelle im Betrieb weg.", a: "b" },
    { t: "Ein Mitarbeiter fehlt trotz Abmahnung erneut unentschuldigt.", a: "v" },
    { t: "Engelshove Bau schließt die Abteilung Hochbau.", a: "b" },
    { t: "Einem Kranführer fehlt nach einem Sehverlust dauerhaft die Eignung.", a: "p" }],
  explain: "Personenbedingt: kann nicht (ohne Schuld). Verhaltensbedingt: will nicht / verletzt Pflichten schuldhaft. Betriebsbedingt: Arbeitsplatz fällt weg.", unlock: ["Kündigungsgründe", "Ordentliche Kündigung", "Außerordentliche Kündigung"] });
const PQ = (a) => [{ l: "Ist die Kündigung rechtlich problematisch?", o: ["ja, problematisch", "eher nicht", "Infos reichen nicht"], a }];
T("t6_gericht", { tp: "A", xp: 55, title: "Minispiel: Das Arbeitsgericht", who: "albrecht", say: "Heute haben wir acht Akten auf dem Tisch. Prüfen Sie, ob die Kündigungen rechtlich problematisch sind. Wenn etwas Wichtiges fehlt, sagen Sie das ehrlich.",
  type: "cases", cases: [
    { title: "Akte 1 – Betriebsratsvorsitzender", info: [["Betrieb", "48 Beschäftigte"], ["Kündigung", "ordentlich, betriebsbedingt"], ["Person", "Betriebsratsvorsitzender"]], qs: PQ(0), why: "Betriebsratsmitglieder haben besonderen Kündigungsschutz – eine ordentliche Kündigung ist grundsätzlich ausgeschlossen." },
    { title: "Akte 2 – Einmal zu spät", info: [["Betriebszugehörigkeit", "4 Jahre, Betrieb mit 48 AN"], ["Vorfall", "einmal 10 Minuten zu spät"], ["Kündigung", "verhaltensbedingt, ohne Abmahnung"]], qs: PQ(0), why: "Bei einem kleinen, einmaligen Verstoß ist eine Kündigung ohne vorherige Abmahnung unverhältnismäßig." },
    { title: "Akte 3 – Zement-Diebstahl", info: [["Vorfall", "20 Sack Zement entwendet, gestanden"], ["Kündigung", "fristlos, 5 Tage nach Kenntnis"], ["Betriebsrat", "angehört"]], qs: PQ(1), why: "Erwiesener Diebstahl kann ein wichtiger Grund sein; Zwei-Wochen-Frist eingehalten, Betriebsrat angehört." },
    { title: "Akte 4 – Ohne Betriebsrat", info: [["Betrieb", "mit Betriebsrat"], ["Kündigung", "ordentlich, schriftlich"], ["Betriebsrat", "nicht angehört"]], qs: PQ(0), why: "Ohne Anhörung des Betriebsrats ist die Kündigung unwirksam." },
    { title: "Akte 5 – Auftragsrückgang", info: [["Kündigung", "betriebsbedingt wegen Auftragsrückgang"], ["Sozialauswahl", "keine Angaben, ob vergleichbare Kollegen weniger schutzbedürftig sind"]], qs: PQ(2), why: "Bei betriebsbedingten Kündigungen kommt es auf die Sozialauswahl an (Betriebszugehörigkeit, Alter, Unterhaltspflichten, Schwerbehinderung) – dazu fehlen Informationen." },
    { title: "Akte 6 – Per E-Mail", info: [["Form", "Kündigung als PDF per E-Mail"], ["Unterschrift", "eingescannt"]], qs: PQ(0), why: "Schriftform verlangt Papier mit eigenhändiger Unterschrift – E-Mail ist ausgeschlossen." },
    { title: "Akte 7 – Kleinbetrieb", info: [["Betrieb", "8 Beschäftigte"], ["Betriebszugehörigkeit", "3 Jahre"], ["Kündigung", "schriftlich, ohne Gründe, Frist eingehalten"]], qs: PQ(1), why: "Das Kündigungsschutzgesetz gilt erst in Betrieben mit mehr als zehn Beschäftigten. Form und Frist stimmen." },
    { title: "Akte 8 – Zwei Wochen krank", info: [["Fehlzeiten", "im letzten Jahr 2 Wochen krank"], ["Kündigung", "„krankheitsbedingt“"], ["Betrieb", "48 AN, 5 Jahre dabei"]], qs: PQ(0), why: "Eine krankheitsbedingte Kündigung setzt u. a. eine negative Gesundheitsprognose und erhebliche betriebliche Beeinträchtigungen voraus – zwei Wochen reichen dafür nicht." }],
  hints: ["Prüfe immer: Form? Betriebsrat angehört? KSchG anwendbar? Besonderer Schutz?", "„Infos reichen nicht“ ist nur richtig, wenn eine entscheidende Angabe wirklich fehlt."],
  explain: "Typische Prüfreihenfolge: Schriftform → Betriebsrat angehört → Frist → besonderer Kündigungsschutz → KSchG anwendbar? → wenn ja: tragfähiger Grund (Person, Verhalten, Betrieb)?" });
T("t6_countdown", { tp: "A", xp: 30, title: "Minispiel: Der Countdown", who: "ben", say: "Okay. Ich hab die Kündigung. Was mache ich jetzt – und in welcher Reihenfolge?",
  info: `<div class="timeline"><span class="on">sofort</span><span>innerhalb von 3 Tagen</span><span>innerhalb von 3 Wochen</span><span>zum Ende</span></div>`,
  type: "order", items: ["Kündigung prüfen: Form, Frist, Unterschrift", "Beratung suchen (Betriebsrat, Gewerkschaft, Anwalt)", "Bei der Agentur für Arbeit arbeitsuchend melden", "Gegebenenfalls Kündigungsschutzklage beim Arbeitsgericht erheben", "Arbeitszeugnis verlangen und Resturlaub klären"],
  explain: "Sofort prüfen und beraten lassen · innerhalb von 3 Tagen arbeitsuchend melden (wenn weniger als 3 Monate bis zum Ende) · innerhalb von 3 Wochen klagen · zum Ende Zeugnis und Urlaub klären." });
T("t6_klage", { tp: "A", xp: 30, title: "Die Drei-Wochen-Frist", type: "combo", parts: [
  { type: "calendar", q: "Angenommen, Ben hält seine Kündigung (Zugang Montag, 01.03.2027) für unwirksam. Bis wann muss die Klage beim Arbeitsgericht eingehen?", start: "2027-03", a: "2027-03-22", marks: [{ date: "2027-03-01", l: "Zugang" }], why: "Drei Wochen nach Zugang: 01.03. + 21 Tage." },
  { type: "choice", q: "Was passiert, wenn man die Drei-Wochen-Frist verpasst?", opts: ["Die Kündigung gilt als von Anfang an wirksam – auch wenn sie eigentlich fehlerhaft war.", "Man kann jederzeit später noch klagen.", "Die Kündigung wird automatisch unwirksam.", "Der Arbeitgeber muss eine Abfindung zahlen."], a: 0 }],
  explain: "Klagefrist: Montag, 22.03.2027. Wer sie verpasst, verliert – bis auf wenige Ausnahmen – die Chance, die Kündigung anzugreifen.", unlock: ["Kündigungsschutzklage"] });
T("t6_pruef", { tp: "A", xp: 25, title: "Prüfungs-Check Arbeitsrecht", type: "combo", parts: [
  { type: "choice", noShuffle: true, q: "Wie muss eine Kündigung erfolgen, damit sie wirksam ist?", opts: ["Mündlich vor Zeugen", "Per E-Mail mit Lesebestätigung", "Schriftlich mit eigenhändiger Unterschrift", "Per WhatsApp-Nachricht", "Durch Aushang am Schwarzen Brett"], a: 2 },
  { type: "choice", noShuffle: true, q: "Welche Aussage zur Abmahnung ist richtig?", opts: ["Sie ist vor jeder Kündigung verboten.", "Sie enthält Beschreibung, Rüge und Warnung vor Kündigung.", "Sie muss immer mündlich erfolgen.", "Sie ersetzt die Kündigung.", "Sie darf nur der Betriebsrat aussprechen."], a: 1 },
  { type: "choice", noShuffle: true, q: "Innerhalb welcher Frist muss man eine Kündigungsschutzklage erheben?", opts: ["1 Woche", "2 Wochen", "3 Wochen", "4 Wochen", "3 Monate"], a: 2 },
  { type: "choice", q: "Wer muss vor einer Kündigung angehört werden, wenn es im Betrieb einen Betriebsrat gibt – und was gilt sonst?", opts: ["Der Betriebsrat; ohne Anhörung ist die Kündigung unwirksam.", "Die Gewerkschaft; ohne Anhörung muss eine Abfindung gezahlt werden.", "Niemand – das ist freiwillig."], a: 0 }],
  explain: "Schriftform, Anhörung, Fristen, drei Wochen – das sind die Klassiker in der Prüfung." });

CHAPTERS.push({
  title: "Kapitel 6 – Gekündigt um 06:12 Uhr", tp: "A", topic: true, when: "Februar bis März 2027 – zur selben Zeit, in der Adem auf seinen Steuerbescheid wartet",
  intro: "Montagmorgen, 6:12 Uhr: Ben, seit drei Monaten Geselle bei Engelshove Bau, bekommt eine WhatsApp vom Chef: „Komm morgen nicht mehr.“ Seine Probezeit läuft sechs Monate. Ben bittet Adem um Hilfe.",
  steps: [
    { title: "Bens Nachricht", desc: "Ben wartet verzweifelt im Pausenraum.", loc: "pause", at: "ben", pre: () => { S.date = "Montag, 22. Februar 2027"; }, run: async () => {
      meet("ben"); giveDoc("whatsapp");
      await runTask("t6_whatsapp");
      await say("lukas", "Ben, komm morgen ganz normal. Und lass uns zum Betriebsrat gehen."); Dlg.close();
    } },
    { title: "Beim Betriebsrat nachfragen", desc: "Sven im Betriebsratsbüro weiß mehr.", loc: "br", at: "sven", run: async () => {
      giveDoc("anhoerung"); await runTask("t6_anhoerung");
      await say("sven", "Ich fürchte, Engelshove wird jetzt ordentlich schriftlich kündigen. Wir haben ihm aber vorgeschlagen, Ben auf eine andere Baustelle zu setzen."); Dlg.close();
    } },
    { title: "Die schriftliche Kündigung", desc: "Eine Woche später: Ben hat Post bekommen.", loc: "pause", at: "ben", pre: () => { S.date = "Montag, 1. März 2027"; }, run: async () => {
      giveDoc("kuendigung_ben");
      await say("ben", "Jetzt ist es offiziell. Mit Unterschrift. Heute übergeben."); Dlg.close();
      await runTask("t6_benfrist"); addEvent("2027-03-15", "Bens letzter Arbeitstag");
      await say("lukas", "Ben, du musst dich jetzt schnell bei der Agentur für Arbeit melden. Ich komm mit."); Dlg.close();
    } },
    { title: "Bei der Agentur für Arbeit", desc: "Begleite Ben zur Agentur für Arbeit.", loc: "agentur", at: "nowak", run: async () => {
      meet("nowak"); await runTask("t6_agentur");
      await say("nowak", "Gut, dass Sie gleich gekommen sind. Wir finden etwas – Maurer werden überall gesucht."); Dlg.close();
    } },
    { title: "Sprechstunde: Der Fristenkalender", desc: "Im Betriebsratsbüro stapeln sich Fristfragen.", loc: "br", at: "sven", run: async () => {
      await runTask("t6_fristen"); await runTask("t6_fristen2"); Dlg.close();
    } },
    { title: "Die Abmahnungswerkstatt", desc: "Herr Engelshove will Jan abmahnen – und fragt dich im Büro.", loc: "buero", at: "kruse", run: async () => {
      await runTask("t6_abm_check"); await runTask("t6_abm_build"); await runTask("t6_abm_more");
      await say("kruse", "Rotermund, seit wann sind Sie eigentlich Arbeitsrechtler? … Danke. Wirklich."); fx({ trust: 5 }); Dlg.close();
    } },
    { title: "Zuschauer im Arbeitsgericht", desc: "Sven hat dich zu einer öffentlichen Verhandlung eingeladen.", loc: "gericht", at: "albrecht", run: async () => {
      meet("albrecht"); await runTask("t6_gruende"); await runTask("t6_gericht"); Dlg.close();
    } },
    { title: "Der Countdown", desc: "Ben will wissen, was jetzt zu tun ist.", loc: "pause", at: "ben", run: async () => {
      await runTask("t6_countdown"); await runTask("t6_klage"); await runTask("t6_pruef");
      await say("ben", "Ich klage nicht – die Kündigung ist ja korrekt. Aber ich hab schon ein Vorstellungsgespräch bei Brink. Danke, Adem. Ohne dich hätte ich am Freitag einfach den Schlüssel abgegeben.");
      fx({ rep: 8 }); S.flags.benGone = true;
      sms("ben", "Hab den Job bei Brink! Tariflohn! Danke nochmal für alles.");
      Dlg.close();
    } },
  ],
  end: async () => { achieve("paragraph"); },
});
