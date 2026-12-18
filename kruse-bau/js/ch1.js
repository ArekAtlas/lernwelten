/* Prolog + Kapitel 1 – Unter Wert verkauft (Tarifrecht und Arbeitskampf) */
"use strict";
const CHAPTERS = [], SIDE = [];
const say = (w, t) => Dlg.say(w, t), ask = (w, t, c) => Dlg.ask(w, t, c);
const phoneWait = (app) => new Promise((r) => openPhone(app, r));
const docWait = (id) => new Promise((r) => { openDocs(id); const iv = setInterval(() => { if ($("#modal").hidden) { clearInterval(iv); r(); } }, 200); });
const sideAvailable = (s) => !S.sideDone[s.id] && (S.chapter > s.after || S.done);

/* ================= PROLOG ================= */
CHAPTERS.push({
  title: "Prolog – Ein ganz normaler Montag", tp: null, when: "Montag, 6. November 2023",
  intro: "Adem Rotermund, 21, hat seine Ausbildung zum Maurer geschafft und arbeitet als Geselle bei Engelshove Bau. Heute ist ein ganz normaler Montag. Dachte er jedenfalls.",
  steps: [
    { title: "Aufstehen", desc: "Der Wecker klingelt in Adems Wohnung.", loc: "wohnung", at: null, run: async () => {
      S.date = "Montag, 6. November 2023";
      await say(null, "*6:05 Uhr.* Der Wecker klingelt. Draußen ist es noch dunkel.");
      await say("lukas", "Noch fünf Minuten … nein. Engelshove wartet nicht.");
      sms("jan", "Morgen! Beeil dich. Engelshove hat heute wieder richtig gute Laune. Nicht.");
      await say(null, "Schau dich in der Wohnung um: Auf dem **Küchentisch** liegt dein Arbeitsvertrag, das **Smartphone** liegt auf dem Nachttisch.");
      Dlg.close();
    } },
    { title: "Arbeitsvertrag auf dem Küchentisch lesen", desc: "Klicke in der Wohnung auf den Küchentisch.", loc: "wohnung", at: "tisch", run: async () => {
      giveDoc("vertrag"); await docWait("vertrag");
      await say("lukas", "20,50 € brutto die Stunde. Für den Anfang ist das okay … oder?");
      Dlg.close();
    } },
    { title: "Smartphone checken", desc: "Nachrichten und Kontostand prüfen – klicke auf das Smartphone.", loc: "wohnung", at: "handy", run: async () => {
      await phoneWait("msg");
      sms("jan", "Bin unterwegs. Bis gleich am Betriebshof!", { me: true });
      await say("lukas", "640 Euro auf dem Konto, Miete ist durch. Dann mal los zum Betriebshof.");
      await say(null, "Tipp: Mit den **Pfeiltasten/WASD** (oder dem Steuerkreuz) läufst du durch die Stadt. Die **Karte** oben rechts zeigt alle Orte – dort kannst du auch direkt hinspringen.");
      Dlg.close();
    } },
    { title: "Zum Betriebshof", desc: "Treffpunkt der Kolonnen bei Engelshove Bau.", loc: "betriebshof", at: "kruse", run: async () => {
      meet("kruse", "jan", "emre");
      await say("kruse", "Rotermund! Pünktlich, gut so. Heute alle zum Mühlenweg. Sie mauern mit Doğan die Giebelwand.");
      await say("jan", "Und ich? Wieder Steine schleppen?");
      await say("kruse", "Tenbrink, Sie machen das, wofür ich Sie bezahle. Abfahrt in zehn Minuten.");
      const c = await ask("lukas", "Was sagst du?", [{ t: "„Geht klar, Herr Engelshove. Die Wand steht bis Donnerstag.“", fx: { trust: 4 } }, { t: "(Nichts sagen, Kaffee trinken.)" }, { t: "„Jan, du schleppst die Steine doch eh lieber als zu mauern.“", fx: { rep: 3 } }]);
      if (c === 0) await say("kruse", "Das will ich hören.");
      if (c === 2) await say("jan", "Haha. Warte, bis du siehst, wie ich mauere. Picasso mit Kelle.");
      await say("emre", "Komm, Adem. Wir fahren mit dem Firmenbus zur Baustelle.");
      Dlg.close();
    } },
    { title: "Frühstückspause auf der Baustelle", desc: "Auf der Baustelle Mühlenweg wartet jemand, den du kennst.", loc: "baustelle", at: "dennis", run: async () => {
      meet("dennis");
      await say(null, "*9:30 Uhr, Frühstückspause.* Auf der Nachbarbaustelle arbeitet die Hochbau Brink GmbH. Einer der Maurer winkt.");
      await say("dennis", "Adem? Alter, wir haben zusammen die Berufsschulbank gedrückt! Was bekommst du eigentlich mittlerweile als Geselle?");
      await say("lukas", "20,50 € die Stunde. Warum?");
      await say("dennis", "Echt? Ich bekomme 22,10 €. Bei uns wird nach Tarif bezahlt.");
      await say("lukas", "Wir machen doch praktisch denselben Job. Warum bekommst du dann mehr?");
      await say("dennis", "Keine Ahnung, frag mal deinen Chef. Oder die IG BAU – du bist doch da Mitglied, oder?");
      Dlg.close();
    } },
  ],
  end: async () => { },
});

/* ================= KAPITEL 1 ================= */
T("t1_diff", { tp: "T", xp: 20, title: "Wie viel ist der Unterschied?", who: "lukas", say: "Ich arbeite im Schnitt 175 Stunden im Monat. Wie viel macht das aus?",
  q: "Berechne den Lohnunterschied zwischen Adem (20,50 €) und Dennis (22,10 €).",
  type: "num", fields: [{ l: "Unterschied pro Stunde", a: 1.6 }, { l: "Unterschied pro Monat (175 Std.)", a: 280 }, { l: "Unterschied pro Jahr (12 Monate)", a: 3360 }],
  hints: ["Erst die Differenz der Stundenlöhne bilden: 22,10 € − 20,50 €.", "Dann mit den Monatsstunden multiplizieren – und das Ergebnis mit 12."],
  explain: "22,10 € − 20,50 € = 1,60 € pro Stunde · 1,60 € × 175 = 280 € pro Monat · 280 € × 12 = 3.360 € im Jahr (alles brutto)." });
T("t1_vertrag", { tp: "T", xp: 25, title: "Den eigenen Arbeitsvertrag untersuchen", type: "combo", parts: [
  { type: "clicktext", q: "Markiere den Paragrafen, in dem Adems Lohn festgelegt ist.", segs: [
    { t: "<b>§ 1</b> Beginn 01.08.2023, Maurergeselle.", why: "§ 1 regelt nur Beginn und Tätigkeit." },
    { t: "<b>§ 2</b> Probezeit sechs Monate, Frist zwei Wochen.", why: "§ 2 betrifft die Probezeit." },
    { t: "<b>§ 3</b> 40 Wochenstunden, Lage nach betrieblicher Regelung.", why: "§ 3 regelt die Arbeitszeit." },
    { t: "<b>§ 4</b> Stundenlohn 20,50 € brutto, Zahlung bis 15. des Folgemonats.", bad: true },
    { t: "<b>§ 5</b> 30 Arbeitstage Urlaub.", why: "§ 5 regelt den Urlaub." },
    { t: "<b>§ 6</b> gesetzliche Kündigungsfristen, Schriftform.", why: "§ 6 betrifft die Kündigung." },
    { t: "<b>§ 7</b> Änderungen schriftlich, keine Nebenabreden.", why: "§ 7 enthält nur Schlussbestimmungen." }], hintline: "Kurzfassung des Vertrags – klicke den passenden Paragrafen an." },
  { type: "choice", q: "Enthält Adems Vertrag einen Verweis auf einen Tarifvertrag (Bezugnahmeklausel)?", opts: ["Ja, in § 4 – dort steht „Stundenlohn“.", "Ja, in § 7 – Schlussbestimmungen gelten immer auch für Tarifverträge.", "Nein – der Vertrag verweist an keiner Stelle auf einen Tarifvertrag.", "Das muss nicht drinstehen, ein Tarifvertrag gilt in jedem Arbeitsvertrag stillschweigend mit."], a: 2,
    why: ["Ein Stundenlohn allein ist keine Bezugnahme auf einen Tarifvertrag.", "§ 7 erwähnt keinen Tarifvertrag.", null, "Falsch: Ein Tarifvertrag gilt nicht automatisch für jeden Arbeitsvertrag."] }],
  hints: ["Suche nach dem Wort „Tarif“ im Vertrag (Akten → Arbeitsvertrag).", "Eine Bezugnahmeklausel klingt etwa so: „Es gelten die Bestimmungen des jeweils gültigen Tarifvertrags.“"],
  explain: "Adems Lohn steht in § 4: 20,50 €. Einen Verweis auf einen Tarifvertrag gibt es nicht – das wird für die Frage nach dem Tariflohn noch wichtig." });
T("t1_gew", { tp: "T", xp: 20, title: "Wofür setzt sich die IG BAU ein?", who: "sanders", say: "Bevor wir über deinen Fall reden: Was glaubst du, wofür sich eine Gewerkschaft wie die IG BAU überhaupt einsetzt?",
  type: "choice", q: "Wähle alle Interessen und Arbeitsbedingungen, für die sich die IG BAU einsetzt.",
  opts: ["Höhere Löhne und Gehälter", "Regelungen zur Arbeitszeit", "Urlaub und Zuschläge", "Arbeits- und Gesundheitsschutz auf dem Bau", "Gute Aus- und Weiterbildung", "Beratung und Rechtsschutz für Mitglieder", "Die Höhe der Mehrwertsteuer festlegen", "Entscheiden, welche Aufträge ein Bauunternehmen annimmt", "Möglichst hohe Gewinne für die Bauunternehmen"],
  a: [0, 1, 2, 3, 4, 5], why: { 6: "Steuern legt der Gesetzgeber fest, nicht die Gewerkschaft.", 7: "Das ist eine unternehmerische Entscheidung des Arbeitgebers.", 8: "Das ist eher ein Interesse der Arbeitgeberseite." },
  explain: "Die IG BAU vertritt Arbeitnehmerinteressen: Löhne, Arbeitszeit, Urlaub, Zuschläge, Arbeitsschutz, Ausbildung – und sie berät und vertritt ihre Mitglieder. Ihr wichtigstes Werkzeug sind Tarifverhandlungen. Je mehr Mitglieder, desto stärker ihre Verhandlungsposition.", unlock: ["Gewerkschaft"] });
T("t1_basis", { tp: "T", xp: 30, title: "Wie funktioniert das Tarifsystem?", who: "sanders", say: "Viele Kollegen haben Halbwissen. Entscheide bei jeder Aussage: richtig oder falsch?",
  type: "tf", rows: [
    { t: "Ein Maurer darf mit seinem Arbeitgeber einen höheren Lohn vereinbaren als im Tarifvertrag vorgesehen.", a: true, why: "Richtig: Der Tariflohn ist eine Untergrenze, keine Obergrenze (Günstigkeitsprinzip)." },
    { t: "Die Bundesregierung legt die Tariflöhne für das Baugewerbe fest.", a: false, why: "Falsch: Wegen der Tarifautonomie handeln Gewerkschaft und Arbeitgeberseite die Tariflöhne selbst aus." },
    { t: "Gewerkschaften vertreten bei Tarifverhandlungen die Interessen der Arbeitnehmer.", a: true, why: "Richtig." },
    { t: "Arbeitgeberverbände vertreten bei Tarifverhandlungen die Interessen der Arbeitnehmer.", a: false, why: "Falsch: Arbeitgeberverbände vertreten die Arbeitgeberseite." },
    { t: "Ein Tarifvertrag ist lediglich eine Empfehlung.", a: false, why: "Falsch: Wo er gilt, gilt er grundsätzlich verbindlich – unmittelbar und zwingend." },
    { t: "Ein Betrieb kann seinen Beschäftigten mehr als den Tariflohn zahlen.", a: true, why: "Richtig: Das nennt man übertarifliche Bezahlung." }],
  hints: ["Denke an das Wort „Autonomie“ – wer verhandelt selbstständig?", "Ein Tariflohn ist eine Untergrenze."],
  explain: "Tarifautonomie: Gewerkschaften und Arbeitgeber(verbände) handeln Tarifverträge selbstständig, ohne staatliche Einmischung aus. Der Staat setzt nur den Rahmen, z. B. den Mindestlohn.", unlock: ["Tarifautonomie", "Tarifvertrag", "Übertarifliche Bezahlung"] });
T("t1_pruef1", { tp: "T", xp: 25, title: "Prüfungstraining: Grundbegriffe", type: "combo", parts: [
  { type: "choice", noShuffle: true, q: "Wie wird man Mitglied einer Gewerkschaft?", opts: ["Durch Gesetz und Verordnung", "Durch eine freiwillige Beitrittserklärung", "Durch Anordnung des Arbeitgebers", "Durch Beitritt zur Berufsgenossenschaft", "Durch Abschluss des Arbeitsvertrages"], a: 1 },
  { type: "choice", noShuffle: true, q: "Wer vereinbart die Arbeitsbedingungen und die Löhne für einen bestimmten Wirtschaftsbereich?", opts: ["Der Unternehmer mit der Bundesagentur für Arbeit", "Die Tarifvertragsparteien", "Das Bundesarbeitsministerium mit den Gewerkschaften", "Der Arbeitgeber mit dem Betriebsrat", "Die Unternehmer mit den Betriebsräten"], a: 1 },
  { type: "choice", noShuffle: true, q: "Was versteht man unter Tarifautonomie?", opts: ["Das Recht der Arbeitgeber, Löhne über Tarif zu zahlen", "Die Pflicht der Arbeitgeber, mindestens Tariflohn zu zahlen", "Die Abhängigkeit der Lohnerhöhung vom Wirtschaftswachstum", "Das Recht der Tarifvertragsparteien, Tarifverträge ohne staatliche Einmischung abzuschließen", "Das Recht der Gewerkschaften, einen Streik auszurufen"], a: 3 }],
  explain: "Mitgliedschaft ist freiwillig. Tarifvertragsparteien = Gewerkschaft und Arbeitgeberverband bzw. einzelner Arbeitgeber. Tarifautonomie = Aushandeln ohne Staat.", unlock: ["Tarifvertragsparteien", "Arbeitgeberverband"] });
T("t1_vorteile", { tp: "T", xp: 20, title: "Wem nützt ein Tarifvertrag?", who: "sanders", say: "Warum der ganze Aufwand? Weil Tarifverträge beiden Seiten etwas bringen. Ordne zu.",
  type: "sort", cats: [["an", "Vorteil für Arbeitnehmer"], ["ag", "Vorteil für Arbeitgeber"], ["bd", "Vorteil für beide"]], items: [
    { t: "Viele verhandeln gemeinsam – stärkere Position als ein Einzelner", c: "an", why: "Ein einzelner Maurer hat gegenüber einem Unternehmen wenig Verhandlungsmacht." },
    { t: "Verbindlicher Mindestlohn für alle Tarifgebundenen", c: "an", why: "Schutz vor Lohndumping für die Beschäftigten." },
    { t: "Arbeitsbedingungen müssen nicht mit jedem Einzelnen neu ausgehandelt werden", c: "ag", why: "Spart Zeit und Verhandlungsaufwand im Betrieb." },
    { t: "Planbare Personalkosten für die Laufzeit des Vertrags", c: "ag", why: "Der Betrieb kann Angebote verlässlich kalkulieren." },
    { t: "Während der Laufzeit kein Streik über die geregelten Inhalte (Friedenspflicht)", c: "ag", why: "Ruhe im Betrieb – Termine können eingehalten werden." },
    { t: "Gemeinsame Standards in der Branche – weniger Unterbietung über Löhne", c: "bd", why: "Fairer Wettbewerb nützt Betrieben, sichere Standards den Beschäftigten." }],
  explain: "Tarifverträge schaffen gemeinsame Standards: Arbeitnehmer gewinnen Verhandlungsmacht, Arbeitgeber gewinnen Planungssicherheit und Ruhe." });
T("t1_perspektive", { tp: "T", xp: 15, title: "Kurz diskutiert: Die andere Seite", who: "sanders", say: "Fair bleiben: Unsere Infofilme sind von der Gewerkschaft. Würde ein Arbeitgeberverband das genauso darstellen?",
  type: "choice", q: "Welche Interessen würde ein Arbeitgeberverband in einer Tarifrunde vermutlich betonen?", opts: ["Personalkosten im Griff behalten – sonst werden Angebote zu teuer", "Arbeitsplätze sichern, wenn die Auftragslage schlecht ist", "Planungssicherheit durch lange Laufzeiten", "Wettbewerbsfähigkeit gegenüber Betrieben ohne Tarif oder aus dem Ausland", "Möglichst hohe Lohnsteigerungen für alle", "Kürzere Arbeitszeiten bei vollem Lohnausgleich"], a: [0, 1, 2, 3],
  why: { 4: "Das ist typischerweise eine Forderung der Gewerkschaft.", 5: "Auch das ist eher eine Gewerkschaftsforderung." },
  explain: "Beide Seiten haben berechtigte Interessen. Genau deshalb wird verhandelt – und am Ende steht meist ein Kompromiss." });
T("t1_inhalte", { tp: "T", xp: 25, title: "Was steht in welchem Tarifvertrag?", who: "sanders", say: "Es gibt nicht DEN einen Tarifvertrag. Ordne die Regelungen dem passenden Typ zu.",
  type: "match", cats: [["e", "Entgelt-TV"], ["r", "Rahmen-TV"], ["m", "Mantel-TV"]], rows: [
    { t: "Ein Geselle in Lohngruppe 3 erhält 22,10 € pro Stunde.", a: "e", why: "Die Höhe der Löhne steht im Entgelt-/Lohntarifvertrag – er läuft meist nur 1–2 Jahre." },
    { t: "Wer eine abgeschlossene Ausbildung hat, wird in Lohngruppe 3 eingruppiert.", a: "r", why: "Lohngruppen und Eingruppierung regelt der Rahmentarifvertrag." },
    { t: "Die regelmäßige Wochenarbeitszeit beträgt 40 Stunden.", a: "m", why: "Allgemeine Arbeitsbedingungen stehen im Manteltarifvertrag." },
    { t: "Für Nachtarbeit gibt es einen Zuschlag von 20 %.", a: "m", why: "Zuschläge sind allgemeine Arbeitsbedingungen → Manteltarifvertrag." },
    { t: "Beschäftigte erhalten 30 Arbeitstage Urlaub.", a: "m", why: "Urlaub → Manteltarifvertrag." }],
  hints: ["Mantel = allgemeine Bedingungen (Zeit, Urlaub, Zuschläge). Rahmen = Lohngruppen. Entgelt = Euro-Beträge."],
  explain: "Entgelt-TV: Lohnhöhe · Rahmen-TV: Lohngruppen · Mantel-TV: Arbeitszeit, Urlaub, Zuschläge, Kündigungsfristen. Außerdem unterscheidet man Flächentarifvertrag (Verband) und Haus-/Firmentarifvertrag (einzelner Arbeitgeber).", unlock: ["Arten von Tarifverträgen"] });
T("t1_mindest", { tp: "T", xp: 15, title: "Was darf ein Tarifvertrag nicht?", type: "choice", noShuffle: true, q: "Welche Vereinbarung wäre in einem Tarifvertrag <u>nicht</u> zulässig? (alte Prüfungsaufgabe)", opts: ["Geringfügige Mehrarbeit wird durch Freizeit ausgeglichen.", "Die Laufzeit des Tarifvertrags beträgt 18 Monate.", "Der gesetzliche Zusatzurlaub für schwerbehinderte Menschen wird auf 3 Tage begrenzt.", "Die Wochenarbeitszeit für Schichtarbeit beträgt 35 Stunden.", "Jeder Arbeitnehmer hat Anspruch auf kostenlose Weiterbildung."], a: 2,
  why: ["Freizeitausgleich ist eine zulässige tarifliche Regelung.", "Die Laufzeit können die Tarifparteien frei vereinbaren.", null, "Eine kürzere Arbeitszeit ist günstiger für Arbeitnehmer – zulässig.", "Eine zusätzliche Leistung für Arbeitnehmer ist zulässig."],
  explain: "Der gesetzliche Zusatzurlaub für schwerbehinderte Menschen (fünf Arbeitstage bei einer Fünf-Tage-Woche) ist ein zwingender gesetzlicher Mindeststandard. Ein Tarifvertrag kann ihn nicht verschlechtern.", unlock: ["Gesetzliche Mindeststandards"] });
T("t1_check", { tp: "T", xp: 45, title: "Minispiel: Tarif-Check", who: "jan", say: "Ich sag's euch: Jeder Maurer in Deutschland kriegt Tariflohn. Steht doch im Tarifvertrag!",
  info: `<div class="info"><h4>Merke aus der Beratung</h4>Der Tarifvertrag gilt, wenn <b>beide Seiten tarifgebunden</b> sind (AN in der Gewerkschaft <b>und</b> AG im Arbeitgeberverband oder mit eigenem Tarifvertrag) – <b>oder</b> wenn er <b>allgemeinverbindlich</b> ist – <b>oder</b> wenn der <b>Arbeitsvertrag</b> auf ihn verweist.</div>`,
  type: "cases", q: "Prüfe jede Personalakte: Besteht ein Anspruch auf den Tariflohn – und warum?", cases: [
    { title: "Ali", info: [["Arbeitnehmer", "IG-BAU-Mitglied"], ["Arbeitgeber", "Mitglied im Arbeitgeberverband"], ["Besonderheit", "–"]], qs: [{ l: "Anspruch?", o: ["ja", "nein"], a: 0 }, { l: "Begründung", o: ["beidseitige Tarifbindung", "Allgemeinverbindlichkeit", "Bezugnahme im Arbeitsvertrag", "keine Grundlage"], a: 0 }], why: "Beide Seiten sind tarifgebunden → der Tarifvertrag gilt unmittelbar und zwingend." },
    { title: "Bernd", info: [["Arbeitnehmer", "IG-BAU-Mitglied"], ["Arbeitgeber", "nicht im Arbeitgeberverband"], ["Besonderheit", "–"]], qs: [{ l: "Anspruch?", o: ["ja", "nein"], a: 1 }, { l: "Begründung", o: ["beidseitige Tarifbindung", "Allgemeinverbindlichkeit", "Bezugnahme im Arbeitsvertrag", "keine Grundlage"], a: 3 }], why: "Nur der Arbeitnehmer ist gebunden. Die Gewerkschaftsmitgliedschaft allein reicht nicht." },
    { title: "Can", info: [["Arbeitnehmer", "kein Gewerkschaftsmitglied"], ["Arbeitgeber", "nicht im Arbeitgeberverband"], ["Besonderheit", "Tarifvertrag ist allgemeinverbindlich"]], qs: [{ l: "Anspruch?", o: ["ja", "nein"], a: 0 }, { l: "Begründung", o: ["beidseitige Tarifbindung", "Allgemeinverbindlichkeit", "Bezugnahme im Arbeitsvertrag", "keine Grundlage"], a: 1 }], why: "Ein allgemeinverbindlicher Tarifvertrag gilt auch für Nicht-Mitglieder." },
    { title: "David", info: [["Arbeitnehmer", "kein Gewerkschaftsmitglied"], ["Arbeitgeber", "nicht im Arbeitgeberverband"], ["Arbeitsvertrag", "„Bezahlung nach Tarif.“"]], qs: [{ l: "Anspruch?", o: ["ja", "nein"], a: 0 }, { l: "Begründung", o: ["beidseitige Tarifbindung", "Allgemeinverbindlichkeit", "Bezugnahme im Arbeitsvertrag", "keine Grundlage"], a: 2 }], why: "Der Tarifvertrag gilt über die Bezugnahme im Arbeitsvertrag." },
    { title: "Erik", info: [["Arbeitnehmer", "kein Gewerkschaftsmitglied"], ["Arbeitgeber", "Mitglied im Arbeitgeberverband"], ["Besonderheit", "nicht allgemeinverbindlich, keine Bezugnahme"]], qs: [{ l: "Anspruch?", o: ["ja", "nein"], a: 1 }, { l: "Begründung", o: ["beidseitige Tarifbindung", "Allgemeinverbindlichkeit", "Bezugnahme im Arbeitsvertrag", "keine Grundlage"], a: 3 }], why: "Nur der Arbeitgeber ist gebunden → kein rechtlicher Anspruch. (In der Praxis zahlen tarifgebundene Betriebe oft trotzdem allen den Tariflohn – freiwillig oder per Vertrag.)" },
    { title: "Jonas", info: [["Arbeitnehmer", "IG-BAU-Mitglied"], ["Arbeitgeber", "kein Verbandsmitglied, hat aber selbst einen Haustarifvertrag mit der IG BAU"], ["Besonderheit", "–"]], qs: [{ l: "Anspruch?", o: ["ja", "nein"], a: 0 }, { l: "Begründung", o: ["beidseitige Tarifbindung", "Allgemeinverbindlichkeit", "Bezugnahme im Arbeitsvertrag", "keine Grundlage"], a: 0 }], why: "Ein Arbeitgeber, der selbst Tarifvertragspartei ist, ist tarifgebunden – zusammen mit Jonas' Mitgliedschaft: beidseitige Tarifbindung." }],
  hints: ["Prüfe immer drei Wege: (1) beide gebunden? (2) allgemeinverbindlich? (3) Verweis im Arbeitsvertrag?", "Ist nur eine Seite gebunden und gibt es weder AVE noch Bezugnahme, gibt es keinen Anspruch."],
  explain: "Jan lag daneben: Ein Tarifvertrag gilt nicht automatisch für jeden Arbeitnehmer der Branche. Entscheidend ist, ob er für das konkrete Arbeitsverhältnis gilt.", unlock: ["Tarifbindung", "Allgemeinverbindlichkeit", "Bezugnahmeklausel"] });
T("t1_unter", { tp: "T", xp: 20, title: "Unter Tarif – geht das?", type: "combo", parts: [
  { type: "choice", noShuffle: true, q: "Zwischen dem Baugewerbeverband und der IG BAU wurde ein Tarifvertrag geschlossen. Darf ein Arbeitgeber im Baugewerbe trotzdem niedrigere Löhne zahlen?", opts: ["Ja, wenn die Auftragslage schlecht ist.", "Ja, wenn der Betrieb seit mehr als drei Monaten kurzarbeitet.", "Ja, wenn die Arbeitsagentur dazu die Genehmigung erteilt.", "Ja, wenn der Arbeitgeber dem Arbeitgeberverband nicht angehört und der Tarifvertrag nicht allgemeinverbindlich ist (und keine Bezugnahme besteht).", "Nein, jeder Arbeitgeber muss sich an den Tarifvertrag halten."], a: 3 },
  { type: "tf", q: "Betrieb A zahlt 22,10 €, Betrieb B 24,00 € (Tariflohn 22,10 €).", rows: [
    { t: "Betrieb B zahlt übertariflich – das ist erlaubt.", a: true, why: "Der Tarif ist eine Untergrenze." },
    { t: "Ein nicht tarifgebundener Betrieb darf jeden beliebigen Lohn vereinbaren – auch unter dem gesetzlichen Mindestlohn.", a: false, why: "Gesetzliche Vorschriften wie der Mindestlohn gelten immer." }] }],
  explain: "Ein nicht tarifgebundener Betrieb darf grundsätzlich einen anderen Lohn vereinbaren – solange er die gesetzlichen Mindeststandards einhält.", unlock: ["Bezahlung unter Tarif"] });
T("t1_ablauf", { tp: "T", xp: 20, title: "Der Weg zum neuen Tarifvertrag", who: "sanders", say: "Bevor du an den Verhandlungstisch darfst: Bring die Ereignisse einer Tarifrunde in eine sinnvolle Reihenfolge.",
  type: "order", items: ["Forderungen werden aufgestellt", "Tarifverhandlungen", "Verhandlungen scheitern", "Arbeitskampf", "Einigung", "Neuer Tarifvertrag"],
  explain: "Vereinfacht: Forderungen → Verhandlungen → Scheitern → (ggf. Schlichtung) → Arbeitskampf → Einigung → neuer Tarifvertrag. Nicht jede Tarifrunde braucht alle Schritte.", unlock: ["Tarifverhandlungen", "Schlichtung"] });
T("t1_runde", { tp: "T", xp: 90, title: "Minispiel: Der Verhandlungstisch", type: "sim", size: "md", sim: simTarifrunde });
T("t1_streik", { tp: "T", xp: 30, title: "Diskussion auf der Baustelle: Streik", type: "tf", q: "Auf der Baustelle wird über einen möglichen Streik diskutiert. Wer hat recht?", rows: [
  { t: "<b>Adem:</b> „Wenn mir mein Lohn nicht gefällt, bleibe ich morgen einfach zu Hause. Dann streike ich eben.“", a: false, why: "Ein Streik ist eine gemeinsame, von der Gewerkschaft getragene Arbeitsniederlegung für ein tarifliches Ziel – kein Einzelentschluss. Wer einfach fehlt, verletzt seinen Arbeitsvertrag." },
  { t: "<b>Mehmet:</b> „Ich bin nicht in der Gewerkschaft. Deshalb darf ich mich grundsätzlich nicht an einem rechtmäßigen Streik beteiligen.“", a: false, why: "Auch Nicht-Mitglieder dürfen sich an einem rechtmäßigen Streik beteiligen. Streikgeld bekommen aber normalerweise nur Mitglieder." },
  { t: "<b>Jonas:</b> „Wenn für die Löhne noch Friedenspflicht besteht, darf die Gewerkschaft wegen höherer Bezahlung nicht einfach zum Streik aufrufen.“", a: true, why: "Richtig – während der Laufzeit wird über die geregelten Inhalte nicht gestreikt." },
  { t: "<b>Tim:</b> „Bei einem Streik versuchen Arbeitnehmer, wirtschaftlichen Druck auf die Arbeitgeberseite auszuüben.“", a: true, why: "Richtig." },
  { t: "<b>Leon:</b> „Bei einer Aussperrung üben die Arbeitgeber Druck auf die Arbeitnehmerseite aus.“", a: true, why: "Richtig – Beschäftigte werden vorübergehend nicht beschäftigt und nicht bezahlt." }],
  explain: "Streik = Arbeitnehmerseite, Aussperrung = Arbeitgeberseite. Ziel ist immer eine Einigung.", unlock: ["Streik", "Friedenspflicht", "Streikgeld", "Aussperrung", "Warnstreik"] });
T("t1_pruef2", { tp: "T", xp: 20, title: "Prüfungstraining: Friedenspflicht und Streik", type: "combo", parts: [
  { type: "choice", noShuffle: true, q: "Was versteht man unter der tariflichen „Friedenspflicht“?", opts: ["Die Pflicht der Arbeitnehmer, bei schlechter Auftragslage keine Lohnerhöhung zu fordern", "Die Pflicht der Bundesregierung, sich nicht in Tarifverhandlungen einzumischen", "Die Pflicht der Gewerkschaften, bei einem laufenden Tarifvertrag nicht zu streiken", "Die Pflicht der Arbeitgeber, bei Streiks keine anderen Arbeitnehmer einzustellen", "Die Pflicht der Arbeitsagentur, im Arbeitskampf keine Gruppe finanziell zu unterstützen"], a: 2 },
  { type: "choice", noShuffle: true, q: "Welche Aussage über einen Streik ist richtig? <small>(alte Prüfungsaufgabe – genau lesen)</small>", opts: ["Bei einem Streik dürfen nur Gewerkschaftsmitglieder streiken.", "Ein Streik darf erst begonnen werden, wenn der Arbeitsminister zugestimmt hat.", "Ein (unbefristeter) Streik wird vorher in einer Urabstimmung der Mitglieder beschlossen.", "Nach 10 Wochen kann der Arbeitsminister den Streik beenden.", "Gestreikt werden darf nur, wenn alle Arbeitnehmer bei einer Urabstimmung dafür stimmen."], a: 2,
    why: ["Auch Nicht-Mitglieder dürfen mitstreiken.", "Wegen der Tarifautonomie braucht es keine staatliche Zustimmung.", null, "So eine Regel gibt es nicht.", "Es stimmen nur Gewerkschaftsmitglieder ab, und es braucht keine 100 %."] }],
  explain: "Friedenspflicht = kein Streik über Geregeltes während der Laufzeit. Zur Urabstimmung: Sie ist in den **Satzungen der Gewerkschaften** vorgesehen (oft 75 %), nicht im Gesetz. Warnstreiks während laufender Verhandlungen finden ohne Urabstimmung statt. In der Prüfung wird Antwort C erwartet.", unlock: ["Urabstimmung"] });
T("t1_final", { tp: "T", xp: 40, title: "Kapitelabschluss: Hat Adem Anspruch auf 22,10 €?", who: "sanders", say: "Jetzt hast du alle Infos: Engelshove ist nicht tarifgebunden, der Tarifvertrag ist nicht allgemeinverbindlich, und dein Arbeitsvertrag verweist nicht auf ihn. Du bist IG-BAU-Mitglied.",
  type: "combo", parts: [
    { type: "choice", q: "Hat Adem Anspruch auf den Tariflohn von 22,10 €?", opts: ["Ja – er ist Gewerkschaftsmitglied.", "Ja – für Maurer gibt es einen Tarifvertrag, der gilt für alle.", "Nein – keiner der drei Wege führt zur Geltung des Tarifvertrags.", "Nein – Tarifverträge gelten nur für große Firmen."], a: 2,
      why: ["Die Mitgliedschaft allein reicht nicht – auch der Arbeitgeber müsste gebunden sein.", "Ein Tarifvertrag gilt nicht automatisch für alle Arbeitnehmer einer Branche.", null, "Die Betriebsgröße spielt dafür keine Rolle."] },
    { type: "cloze", q: "Vervollständige Adems Begründung.", text: "Adem ist zwar Mitglied der {{*Gewerkschaft|Berufsgenossenschaft|Handwerkskammer}}. Für eine {{*Tarifbindung|Allgemeinverbindlichkeit|Friedenspflicht}} müsste aber auch sein {{*Arbeitgeber|Betriebsrat|Kollege}} tarifgebunden sein – Herr Engelshove ist jedoch nicht im Arbeitgeberverband. Der Tarifvertrag ist nicht {{*allgemeinverbindlich|gekündigt|befristet}}, und im {{*Arbeitsvertrag|Tarifvertrag|Betriebsrat}} gibt es keine Bezugnahme. Deshalb hat Adem **keinen** Anspruch auf 22,10 €." }],
  explain: "Adem hat keinen rechtlichen Anspruch auf den Tariflohn. Er kann aber verhandeln – einzeln mit Herrn Engelshove. Und: Je mehr Betriebe tarifgebunden sind, desto mehr Beschäftigte profitieren von Tarifverhandlungen." });

async function simTarifrunde(mb, mf, finish) {
  let score = 0, total = 0, pAG = 15, pAN = 10;
  const tl = ["Forderung", "Verhandlung", "Friedenspflicht?", "Warnstreik", "Scheitern", "Schlichtung", "Urabstimmung", "Streik", "Einigung"];
  const ui = h("div"); mb.append(ui);
  const draw = (stage, text, opts, onPick) => {
    ui.innerHTML = "";
    ui.append(h("div", { class: "timeline" }, ...tl.map((t, i) => h("span", { class: i < stage ? "done" : i === stage ? "on" : "" }, t))));
    ui.append(h("div", { class: "meters" },
      h("div", { class: "meter2" }, h("small", {}, h("span", {}, "Druck auf Arbeitgeberseite"), h("b", {}, pAG + " %")), h("div", { class: "bar" }, h("i", { style: `width:${pAG}%;background:var(--or)` }))),
      h("div", { class: "meter2" }, h("small", {}, h("span", {}, "Belastung Beschäftigte"), h("b", {}, pAN + " %")), h("div", { class: "bar" }, h("i", { style: `width:${pAN}%;background:var(--blu)` })))));
    ui.append(h("div", { class: "log", html: text }));
    const w = h("div", { class: "opts" }); opts.forEach((o, i) => w.append(h("button", { class: "opt", onclick: () => onPick(i) }, h("i"), h("span", { html: o })))); ui.append(w);
  };
  const step = (stage, text, opts, right, fb) => new Promise((res) => draw(stage, text, opts, (i) => {
    total++; const ok = Array.isArray(right) ? right.includes(i) : i === right; if (ok) score++;
    beep(ok ? "ok" : "no");
    ui.querySelector(".opts").replaceWith(h("div", { class: "fb " + (ok ? "ok" : "no"), html: `<h3>${ok ? "Gute Entscheidung" : "Problematisch"}</h3><p>${fb[i]}</p>` }));
    ui.append(h("button", { class: "btn pri", style: "margin-top:10px", onclick: () => res(i) }, "Weiter"));
  }));
  await step(0, `<p><span class="k">November 2023.</span> Der Entgelttarifvertrag Bau läuft am <b>31.12.2023</b> aus. Die IG BAU fordert <b>+7 %</b>. Du sitzt als Vertreter der jungen Mitglieder in der Tarifkommission. Wie begründet ihr die Forderung?</p>`,
    ["Die Preise sind stark gestiegen – die Reallöhne sind gesunken.", "Der Bau sucht dringend Fachkräfte – der Beruf muss attraktiv bleiben.", "Weil 7 eine schöne runde Zahl ist.", "Damit die Arbeitgeber merken, wer hier das Sagen hat."], [0, 1],
    ["Sachliches, nachvollziehbares Argument – genau so werden Forderungen begründet.", "Starkes Argument, das auch Arbeitgeber nachvollziehen können.", "Ohne Begründung wirkt die Forderung beliebig – die Gegenseite nimmt sie nicht ernst.", "Machtdemonstration statt Argument. Ziel ist eine Einigung, nicht die Demütigung der Gegenseite."]);
  pAG += 5;
  await step(1, `<p><span class="k">5. Dezember 2023.</span> Erste Verhandlungsrunde. Der Arbeitgeberverband bietet <b>+2 %</b> und verweist auf gestiegene Materialkosten. Einige Kollegen rufen: „Sofort streiken!“ Wie reagiert ihr?</p>`,
    ["Sofort zum Streik aufrufen – Druck machen!", "Weiterverhandeln und ein Gegenangebot von 6 % machen.", "Die Bundesregierung bitten, 5 % festzulegen.", "Das Angebot von 2 % sofort annehmen."], 1,
    ["Achtung: Der alte Tarifvertrag läuft noch bis 31.12. – es gilt <b>Friedenspflicht</b>. Ein Streik um die Löhne wäre jetzt rechtswidrig.", "Richtig: Verhandeln heißt, sich schrittweise anzunähern. Während der Laufzeit herrscht Friedenspflicht.", "Wegen der <b>Tarifautonomie</b> mischt sich der Staat nicht ein – die Tarifparteien müssen selbst verhandeln.", "Rechtlich möglich – aber die Mitglieder würden sich zu Recht schlecht vertreten fühlen. Das erste Angebot ist selten das letzte."]);
  pAG += 5;
  await step(3, `<p><span class="k">15. Januar 2024.</span> Der alte Tarifvertrag ist ausgelaufen, die Friedenspflicht vorbei. Die Arbeitgeber bieten jetzt <b>+2,5 %</b>. Was ist ein geeignetes nächstes Mittel?</p>`,
    ["Zu befristeten Warnstreiks auf ausgewählten Baustellen aufrufen.", "Einzelne Kollegen legen auf eigene Faust die Arbeit nieder (ohne Gewerkschaft).", "Streik gegen ein neues Gesetz der Landesregierung.", "Die Baustellen der Arbeitgeber blockieren und Maschinen beschädigen."], 0,
    ["Ein Warnstreik nach Ende der Friedenspflicht ist ein übliches, zulässiges Mittel, um Druck aufzubauen.", "Ein „wilder“ Streik ohne Gewerkschaft ist rechtswidrig – den Beteiligten drohen Abmahnung oder Kündigung.", "Ein politischer Streik richtet sich nicht auf ein tariflich regelbares Ziel – unzulässig.", "Sachbeschädigung ist kein Arbeitskampfmittel, sondern strafbar. Ziel ist eine Einigung."]);
  pAG += 15; pAN += 5;
  await step(4, `<p><span class="k">Februar 2024.</span> Nach dem Warnstreik bieten die Arbeitgeber <b>+3 %</b>, die IG BAU ist auf <b>6 %</b> heruntergegangen. Beide Seiten erklären die Verhandlungen für <b>gescheitert</b>. Was sieht der Ablauf im Baugewerbe jetzt vor?</p>`,
    ["Eine Schlichtung: Ein neutraler Schlichter macht einen Kompromissvorschlag.", "Das Arbeitsgericht legt den Lohn fest.", "Der Tarifvertrag gilt einfach unverändert für immer weiter.", "Jeder Betrieb handelt mit seinem Betriebsrat einen eigenen Tariflohn aus."], 0,
    ["Richtig. Im Bauhauptgewerbe ist eine Schlichtung tariflich vereinbart. Nehmen beide den Vorschlag an, ist der Konflikt gelöst.", "Gerichte legen keine Tariflöhne fest – Tarifautonomie.", "Ohne neuen Vertrag gibt es keine Lohnerhöhung, aber die Gewerkschaft kann nach dem Scheitern Arbeitskampfmaßnahmen ergreifen.", "Betriebsräte handeln keine Tarifverträge aus – das ist Sache der Gewerkschaft."]);
  pAG += 5;
  await step(6, `<p><span class="k">März 2024.</span> Der Schlichter schlägt <b>+4 %</b> vor. Die Arbeitgeber nehmen an, die IG-BAU-Mitglieder lehnen in einer Abstimmung ab. Die Gewerkschaft ruft nach einer Urabstimmung zum Streik auf. Mehmet ist kein Mitglied und fragt: „Darf ich mitstreiken – und bekomme ich dann Streikgeld?“</p>`,
    ["Ja, er darf mitstreiken – Streikgeld bekommen aber normalerweise nur Mitglieder.", "Nein, nur Mitglieder dürfen streiken.", "Ja, und er bekommt dasselbe Streikgeld wie alle anderen.", "Er muss erst den Arbeitgeber um Erlaubnis fragen."], 0,
    ["Genau. Während des Streiks zahlt der Arbeitgeber keinen Lohn – Mitglieder erhalten von der Gewerkschaft Streikgeld.", "Falsch – auch Nicht-Mitglieder dürfen sich an einem rechtmäßigen Streik beteiligen.", "Streikgeld zahlt die Gewerkschaft aus Mitgliedsbeiträgen – normalerweise nur an Mitglieder.", "Ein Streik braucht keine Erlaubnis des Arbeitgebers."]);
  pAG += 25; pAN += 25;
  await step(7, `<p><span class="k">Streikwoche 2.</span> Baustellen stehen still, Termine platzen, Vertragsstrafen drohen. Gleichzeitig fehlt den Streikenden der Lohn. Der Arbeitgeberverband kündigt an, Beschäftigte <b>auszusperren</b>. Was bedeutet das?</p>`,
    ["Die Arbeitgeber beschäftigen Arbeitnehmer vorübergehend nicht und zahlen grundsätzlich auch keinen Lohn.", "Die Arbeitgeber kündigen allen Streikenden fristlos.", "Die Arbeitgeber sperren die Gewerkschaft dauerhaft aus dem Betrieb aus.", "Die Arbeitgeber zahlen doppelten Lohn an Nicht-Streikende."], 0,
    ["Richtig: Aussperrung ist das Kampfmittel der Arbeitgeberseite. Sie erhöht den Druck auf die Beschäftigten.", "Die Teilnahme an einem rechtmäßigen Streik ist kein Kündigungsgrund.", "Das wäre unzulässig.", "Das ist keine Aussperrung."]);
  pAN += 20; pAG += 10;
  // Einigung
  await new Promise((res) => {
    ui.innerHTML = "";
    ui.append(h("div", { class: "timeline" }, ...tl.map((t, i) => h("span", { class: i < 8 ? "done" : "on" }, t))));
    ui.append(h("div", { class: "meters" }, h("div", { class: "meter2" }, h("small", {}, h("span", {}, "Druck auf Arbeitgeberseite"), h("b", {}, pAG + " %")), h("div", { class: "bar" }, h("i", { style: `width:${pAG}%;background:var(--or)` }))), h("div", { class: "meter2" }, h("small", {}, h("span", {}, "Belastung Beschäftigte"), h("b", {}, pAN + " %")), h("div", { class: "bar" }, h("i", { style: `width:${pAN}%;background:var(--blu)` })))));
    ui.append(h("div", { class: "log", html: "<p><span class='k'>Spitzengespräch.</span> Beide Seiten stehen unter Druck. Die Arbeitgeber liegen bei 4 %, die Gewerkschaft bei 5,5 %. Welchen Kompromiss schlägst du vor?</p>" }));
    const out = h("div", { class: "big-num" }, "5,0 %"); const sl = h("input", { type: "range", min: 30, max: 70, step: 5, value: 50, class: "slider", oninput: () => out.textContent = fmt(sl.value / 10, 1) + " %" });
    const b = h("button", { class: "btn pri", style: "margin-top:10px", onclick: () => {
      const v = sl.value / 10; total++; let msg;
      if (v >= 4 && v <= 5) { score++; msg = `Beide Seiten können mit ${fmt(v, 1)} % leben. Nach einer letzten Nachtsitzung einigt man sich auf <b>+4,5 %</b>.`; }
      else if (v > 5) msg = `${fmt(v, 1)} % lehnen die Arbeitgeber ab – der Streik geht weiter, beide Seiten verlieren Geld. Nach zwei weiteren Wochen einigt man sich doch auf <b>+4,5 %</b>.`;
      else msg = `${fmt(v, 1)} % liegt unter dem Schlichterspruch – die Mitglieder fühlen sich verraten. Nach Nachverhandlungen steht am Ende <b>+4,5 %</b>.`;
      ui.innerHTML = `<div class="fb ${v >= 4 && v <= 5 ? "ok" : "no"}"><h3>Einigung</h3><p>${msg}</p><p>Ein neuer Tarifvertrag wird unterzeichnet. Dennis verdient jetzt 22,10 € × 1,045 ≈ 23,09 €.</p></div>`;
      const q = h("div", { class: "q", style: "margin-top:12px" }, "Letzte Frage: Was gilt jetzt für die im neuen Tarifvertrag geregelten Löhne?");
      const w = h("div", { class: "opts" });
      [["Es besteht wieder Friedenspflicht bis zum Ende der Laufzeit.", true], ["Die Gewerkschaft kann jederzeit wieder streiken, wenn ihr der Abschluss nicht gefällt.", false], ["Jetzt dürfen die Arbeitgeber aussperren.", false]].forEach(([t, ok]) => w.append(h("button", { class: "opt", onclick: () => { total++; if (ok) score++; beep(ok ? "ok" : "no"); w.replaceWith(h("div", { class: "fb " + (ok ? "ok" : "no"), html: ok ? "Richtig – für die geregelten Inhalte herrscht wieder Friedenspflicht." : "Nein: Mit dem neuen Tarifvertrag gilt wieder <b>Friedenspflicht</b>." })); res(); } }, h("i"), h("span", {}, t))));
      ui.append(q, w);
    } }, "Vorschlag machen");
    ui.append(h("div", {}, sl, out), b);
  });
  finish(score / total, `<p>${score} von ${total} Entscheidungen waren sachgerecht.</p><div class="merke"><b>Merke:</b> Ziel eines Arbeitskampfes ist eine Einigung – nicht die größtmögliche Schädigung der Gegenseite. Beide Seiten tragen Kosten: Die Arbeitgeber verlieren Umsatz, die Beschäftigten Lohn.</div><p class="small dim">Und Adem? Für ihn ändert sich nichts – Engelshove Bau ist nicht tarifgebunden.</p>`);
}

CHAPTERS.push({
  title: "Kapitel 1 – Unter Wert verkauft", tp: "T", topic: true, when: "November 2023 bis März 2024",
  intro: "Dennis bekommt 22,10 € – Adem nur 20,50 €. Gleicher Beruf, anderer Lohn? Adem will wissen, ob ihm der Tariflohn zusteht. Dabei lernt er, wie Tarifverträge entstehen, für wen sie gelten und was bei einem Streik passiert.",
  steps: [
    { title: "Lohnunterschied berechnen", desc: "Sprich auf der Baustelle mit Dennis.", loc: "baustelle", at: "dennis", run: async () => {
      await say("lukas", "Moment. Lass mich kurz rechnen, was das ausmacht …"); Dlg.close();
      await runTask("t1_diff");
      await say("lukas", "3.360 € im Jahr! Für denselben Job. Ich muss wissen, ob mir das auch zusteht.");
      await say("dennis", "Schau doch erst mal in deinen Arbeitsvertrag. Bei mir steht drin: „Es gilt der Tarifvertrag.“");
      Dlg.close();
    } },
    { title: "Eigenen Arbeitsvertrag untersuchen", desc: "Zu Hause liegt der Vertrag auf dem Küchentisch.", loc: "wohnung", at: "tisch", run: async () => {
      await runTask("t1_vertrag");
      const c = await ask("lukas", "Kein Wort von Tarif. Was denkst du – steht dir der Tariflohn trotzdem zu? (Deine erste Vermutung, keine Bewertung.)", ["Ja, ich bin doch in der Gewerkschaft.", "Nein, wenn's nicht im Vertrag steht.", "Keine Ahnung – ich frag nach."]);
      S.flags.hypo = c; Dlg.close();
    } },
    { title: "Herrn Engelshove ansprechen", desc: "Geh ins Büro von Herrn Engelshove.", loc: "buero", at: "kruse", run: async () => {
      const c = await ask("lukas", "Wie sprichst du Herrn Engelshove an?", [{ t: "„Herr Engelshove, haben Sie kurz Zeit? Ich hab eine Frage zu meinem Lohn.“", fx: { trust: 3 } }, { t: "„Wieso zahlen Sie mir weniger als Brink? Das ist doch Ausbeutung!“", fx: { trust: -4 } }]);
      if (c === 1) await say("kruse", "Ausbeutung? Junge, mäßigen Sie Ihren Ton. Also – worum geht's?");
      await say("lukas", "Für Maurer gibt es doch einen Tariflohn. Warum bekomme ich den nicht?");
      await say("kruse", "Unser Betrieb ist nicht tarifgebunden.");
      await say("lukas", "Aber ich bin Mitglied der IG BAU.");
      await say("kruse", "Das allein reicht nicht. Lassen Sie sich das ruhig bei Ihrer Gewerkschaft erklären. Und jetzt: Die Giebelwand mauert sich nicht von selbst.");
      await say(null, "Gut zu wissen: Nach seinen Rechten zu fragen ist völlig legitim – das schadet dir hier nicht. Nur der Ton macht die Musik.");
      Dlg.close();
    } },
    { title: "Beratung im IG-BAU-Büro", desc: "Lass dich von Holger Sanders beraten.", loc: "igbau", at: "sanders", run: async () => {
      meet("sanders");
      await say("sanders", "Moin, Adem! Schön, dass du vorbeikommst. Mitglied bist du ja – also: Was liegt an?");
      await say("lukas", "Mein Kollege bekommt Tariflohn, ich nicht. Mein Chef sagt, die Mitgliedschaft allein reicht nicht.");
      await say("sanders", "Da hat er nicht ganz unrecht. Lass uns das von vorn aufrollen."); Dlg.close();
      await runTask("t1_gew"); await runTask("t1_basis"); await runTask("t1_pruef1");
      await say("sanders", "Sehr gut. Nächster Schritt: Was steht eigentlich in einem Tarifvertrag – und wem bringt er was?"); Dlg.close();
    } },
    { title: "Was steht im Tarifvertrag?", desc: "Weiter mit Holger Sanders im IG-BAU-Büro.", loc: "igbau", at: "sanders", run: async () => {
      await runTask("t1_vorteile"); await runTask("t1_perspektive"); await runTask("t1_inhalte"); await runTask("t1_mindest");
      giveDoc("tarifvertrag"); giveDoc("gesetze");
      await say("sanders", "Hier hast du einen Auszug aus dem Tarifvertrag und ein paar Gesetzesauszüge für deine Akten. Und jetzt der Knackpunkt: Für wen gilt ein Tarifvertrag? Hör dich mal unter deinen Kollegen um.");
      Dlg.close();
    } },
    { title: "Tarif-Check im Pausenraum", desc: "Im Pausenraum diskutieren die Kollegen.", loc: "pause", at: "jan", run: async () => {
      meet("mehmet");
      await say("mehmet", "Jan erzählt wieder Märchen. Ich hab gehört, nur Gewerkschafter kriegen Tarif.");
      await say("lukas", "Ihr habt beide nur halb recht. Lasst mal sehen …"); Dlg.close();
      await runTask("t1_check"); await runTask("t1_unter");
      await say("jan", "Okay, okay. Dann hab ich das wohl … etwas vereinfacht.");
      fx({ rep: 5 });
      sms("sanders", "Adem, die Tarifrunde startet! Komm ins Büro – du darfst bei unserer Verhandlungssimulation für die jungen Mitglieder mitmachen.");
      Dlg.close();
    } },
    { title: "Simulierte Tarifrunde", desc: "Am Verhandlungstisch im IG-BAU-Büro.", loc: "igbau", at: "tisch", run: async () => {
      await runTask("t1_ablauf"); await runTask("t1_runde");
      await say("sanders", "Gut gemacht. Du hast gesehen: Ein Arbeitskampf ist kein Selbstzweck. Am Ende muss man sich einigen."); Dlg.close();
      await runTask("t1_streik"); await runTask("t1_pruef2");
      S.date = "Montag, 25. März 2024";
      Dlg.close();
    } },
    { title: "Eigenen Anspruch klären", desc: "Bring deine Ergebnisse zu Holger Sanders.", loc: "igbau", at: "sanders", run: async () => {
      await runTask("t1_final");
      const h0 = ["„Ja, ich bin in der Gewerkschaft“", "„Nein, wenn's nicht im Vertrag steht“", "„Keine Ahnung“"][S.flags.hypo ?? 2];
      await say("lukas", `Meine erste Vermutung war: ${h0}. Jetzt weiß ich: Entscheidend ist, ob der Tarifvertrag für **mein** Arbeitsverhältnis gilt.`);
      await say("sanders", "Genau. Du kannst trotzdem mit Engelshove über mehr Geld reden – nur eben einzeln. Dafür musst du gut vorbereitet sein. Aber das ist ein Thema für später.");
      Dlg.close();
    } },
  ],
  end: async () => { achieve("tarif"); },
});
