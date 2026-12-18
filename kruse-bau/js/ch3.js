/* Kapitel 3 – Kenne deinen Wert (Lohnverhandlung und Lohnberechnung) */
"use strict";
const ARGS = {
  einweisung: { t: "Ich weise Azubis und neue Kollegen ein, wenn der Polier nicht da ist.", s: 3 },
  problem: { t: "Ich löse Probleme auf der Baustelle selbstständig (z. B. falsch gelieferte Steine umdisponiert).", s: 3 },
  verlass: { t: "Ich bin zuverlässig: keine Fehlzeiten, Termine eingehalten.", s: 2 },
  markt: { t: "Vergleichbare Gesellen bekommen in anderen Betrieben 23 bis 24 € (Stellenanzeigen).", s: 3 },
  miete: { t: "Meine Miete ist gestiegen.", s: 1 },
  jan: { t: "Jan bekommt bestimmt bald mehr als ich.", s: 0 },
  drohen: { t: "Brink würde mich sofort nehmen – entweder mehr Geld oder ich bin weg.", s: 0 },
};
function addArg(k) { S.flags.args = S.flags.args || []; if (!S.flags.args.includes(k)) { S.flags.args.push(k); toast(`Argument notiert:<small>${ARGS[k].t}</small>`); } }

T("t3_faktoren", { tp: "V", xp: 20, title: "Wovon hängt ein Lohn ab?", who: "lukas", say: "Nach den Tarifthemen weiß ich: Löhne sind nicht einfach irgendeine Zahl. Aber was beeinflusst sie eigentlich?",
  type: "choice", q: "Welche Faktoren können die Höhe eines Lohns beeinflussen?", opts: ["Qualifikation (Ausbildung, Zusatzscheine)", "Berufserfahrung", "Verantwortung und zusätzliche Aufgaben", "Situation auf dem Arbeitsmarkt (z. B. Fachkräftemangel)", "Tarifliche Regelungen", "Die Lieblingsfußballmannschaft des Chefs", "Das Sternzeichen des Arbeitnehmers"], a: [0, 1, 2, 3, 4],
  explain: "Qualifikation, Erfahrung, Verantwortung, Arbeitsmarkt und Tarif beeinflussen den Lohn – außerdem die wirtschaftliche Lage des Betriebs.", unlock: ["Lohnfaktoren"] });
T("t3_args", { tp: "V", xp: 30, title: "Argumente sortieren", who: "emre", say: "Nicht jedes Argument zieht beim Chef. Sortier mal aus, was überzeugt und was nicht.",
  type: "sort", cats: [["s", "überzeugend"], ["w", "eher schwach oder schädlich"]], cols: 2, items: [
    { t: ARGS.einweisung.t, c: "s", why: "Zusätzliche Verantwortung hat einen Wert für den Betrieb – konkret belegbar." },
    { t: ARGS.problem.t, c: "s", why: "Selbstständige Problemlösung spart dem Betrieb Zeit und Geld." },
    { t: ARGS.verlass.t, c: "s", why: "Zuverlässigkeit ist für den Chef ein echter Wert – besonders mit Beispielen." },
    { t: ARGS.markt.t, c: "s", why: "Marktvergleich zeigt: Die Forderung ist realistisch." },
    { t: ARGS.miete.t, c: "w", why: "Private Kosten sind verständlich, aber nicht der Grund, warum ein Betrieb mehr zahlen sollte. Höchstens als Nebensatz." },
    { t: ARGS.jan.t, c: "w", why: "Vergleiche mit Kollegen wirken neidisch und belasten das Team." },
    { t: ARGS.drohen.t, c: "w", why: "Drohungen setzen den Chef unter Druck und zerstören Vertrauen – und man muss sie dann auch wahr machen." }],
  explain: "Überzeugend sind Argumente, die den Wert deiner Arbeit für den Betrieb zeigen – konkret und belegbar." });
T("t3_tipps", { tp: "V", xp: 20, title: "Die fünf besten Verhandlungstipps", type: "choice", q: "Adem hat sich Videos zur Lohnverhandlung angeschaut. Welche fünf Tipps sind die besten?",
  opts: ["Einen Termin vereinbaren statt den Chef zwischen Tür und Angel zu erwischen", "Eine konkrete Zahl nennen – etwas über dem eigentlichen Ziel", "Eigene Leistungen mit Beispielen belegen", "Ruhig und sachlich bleiben, auch bei Gegenargumenten", "Vorher eine Schmerzgrenze festlegen", "Gleich zu Beginn mit Kündigung drohen", "Möglichst lange über die gestiegene Miete reden", "Das erste Angebot sofort annehmen, damit es nicht peinlich wird", "Kollegen schlechtmachen, um selbst besser dazustehen"], a: [0, 1, 2, 3, 4],
  explain: "Vorbereitung, konkrete Zahl, belegte Leistungen, Ruhe und eine vorher festgelegte Schmerzgrenze – damit gehst du gut ins Gespräch.", unlock: ["Lohnverhandlung – Tipps", "Schmerzgrenze"] });
T("t3_gespraech", { tp: "V", xp: 110, title: "Minispiel: Das Gespräch mit Herrn Engelshove", type: "sim", size: "md", sim: simVerhandlung });
T("t3_rechnen", { tp: "V", xp: 25, title: "Rechenmission: Was bringt die Lohnerhöhung?", who: "lukas", say: "23,00 € statt 21,00 € – und diesen Monat arbeite ich 160 Stunden.",
  type: "num", q: "Berechne bei 160 Arbeitsstunden:", fields: [{ l: "Bisheriger Bruttomonatslohn (21,00 €)", a: 3360 }, { l: "Neuer Bruttomonatslohn (23,00 €)", a: 3680 }, { l: "Monatliche Bruttolohnerhöhung", a: 320 }],
  hints: ["Bruttomonatslohn = Stundenlohn × Arbeitsstunden.", "Erhöhung = neuer minus alter Monatslohn."],
  explain: "21,00 € × 160 = 3.360 € · 23,00 € × 160 = 3.680 € · Differenz: 320 € brutto.", unlock: ["Bruttolohn"] });
T("t3_320", { tp: "V", xp: 25, title: "„Jeden Monat 320 € mehr auf dem Konto!“", who: "lukas", say: "Sehr gut! Dann habe ich jetzt jeden Monat 320 € mehr auf meinem Konto.",
  type: "combo", parts: [
    { type: "choice", q: "Hat Adem recht?", opts: ["Ja, die 320 € werden vollständig zusätzlich ausgezahlt.", "Nein – von den 320 € brutto gehen noch Steuern und Sozialversicherungsbeiträge ab.", "Ja, weil Lohnerhöhungen steuerfrei sind."], a: 1, why: ["Die 320 € sind ein Bruttobetrag.", null, "Lohnerhöhungen sind nicht steuerfrei."] },
    { type: "order", q: "Bring den Weg vom Stundenlohn zur Auszahlung in die richtige Reihenfolge.", items: ["Stundenlohn", "Stundenlohn × Arbeitsstunden", "Bruttolohn", "Abzüge (Steuern und Sozialversicherung)", "Nettolohn / Auszahlung"] },
    { type: "choice", q: "Welche Positionen können als Abzug vom Arbeitslohn auf einer Lohnabrechnung stehen?", opts: ["Lohnsteuer", "Kirchensteuer", "Krankenversicherung", "Rentenversicherung", "Arbeitslosenversicherung", "Pflegeversicherung", "Gesetzliche Unfallversicherung", "Kfz-Steuer", "Mehrwertsteuer"], a: [0, 1, 2, 3, 4, 5],
      why: { 6: "Die Unfallversicherung zahlt allein der Arbeitgeber – sie taucht nicht als Abzug auf.", 7: "Kfz-Steuer zahlt der Fahrzeughalter separat, nicht über den Lohn.", 8: "Mehrwertsteuer steckt in Preisen beim Einkaufen, nicht in der Lohnabrechnung." } }],
  explain: "Brutto ist nicht gleich netto. Wie viel von der Erhöhung wirklich ankommt, findet Adem im nächsten Kapitel heraus.", unlock: ["Nettolohn"] });
T("t3_gehalt", { tp: "V", xp: 25, title: "Lohn oder Gehalt?", who: "mia", say: "Ich bekomme als Bauzeichnerin ein festes Gehalt: 3.200 € brutto im Monat. Bei ungefähr 160 Arbeitsstunden.",
  type: "combo", parts: [
    { type: "num", q: "Rechne Mias Gehalt in einen Brutto-Stundenlohn um.", fields: [{ l: "Mias Brutto-Stundenlohn", a: 20 }] },
    { type: "choice", q: "Wer verdient pro Stunde mehr?", opts: ["Mia", "Adem (23,00 €)", "beide gleich viel"], a: 1 },
    { type: "sort", q: "Festes Monatsgehalt im Vergleich zum Stundenlohn: Vorteil oder Nachteil?", cats: [["v", "Vorteil Gehalt"], ["n", "Nachteil Gehalt"]], cols: 2, items: [
      { t: "Gleiches Geld auch in Monaten mit wenigen Arbeitstagen", c: "v" }, { t: "Gut planbares Einkommen", c: "v" },
      { t: "Überstunden sind oft mit dem Gehalt abgegolten", c: "n", why: "Je nach Vertrag werden Überstunden nicht extra bezahlt." }, { t: "Mehr Arbeit im Monat bringt nicht automatisch mehr Geld", c: "n" }] }],
  explain: "3.200 € ÷ 160 = 20,00 € pro Stunde – weniger als Adem. Die Abrechnung funktioniert bei Lohn und Gehalt gleich: vom Brutto gehen Steuern und Sozialabgaben ab. (Bei Krankheit zahlen Arbeitgeber in beiden Fällen sechs Wochen weiter.)", unlock: ["Lohn und Gehalt"] });

async function simVerhandlung(mb, mf, finish) {
  const ui = h("div"); mb.append(ui);
  let pts = 0, max = 0, mood = 50; // Engelshoves Stimmung
  const moodBar = () => h("div", { class: "meters" }, h("div", { class: "meter2" }, h("small", {}, h("span", {}, "Gesprächsklima mit Herrn Engelshove"), h("b", {}, mood + " %")), h("div", { class: "bar" }, h("i", { style: `width:${mood}%;background:${mood > 60 ? "var(--grn)" : mood > 35 ? "var(--yel)" : "var(--red)"}` }))), h("div", { class: "meter2" }, h("small", {}, h("span", {}, "Verhandlungspunkte"), h("b", {}, `${pts} / ${max}`)), h("div", { class: "bar" }, h("i", { style: `width:${max ? pts / max * 100 : 0}%;background:var(--or)` }))));
  // Vorbereitung
  let forderung, grenze;
  await new Promise((res) => {
    ui.innerHTML = ""; ui.append(h("div", { class: "info", html: "<h4>Vorbereitung</h4>Adem verdient 21,00 €. Stellenanzeigen anderer Betriebe nennen 22,50–24,00 € für erfahrene Gesellen. Lege deine Forderung und deine Schmerzgrenze fest – die Schmerzgrenze verrätst du Engelshove nicht." }));
    const f = h("input", { inputmode: "decimal", placeholder: "z. B. 23,80" }), g = h("input", { inputmode: "decimal", placeholder: "z. B. 22,50" });
    ui.append(h("div", { class: "nf" }, h("label", {}, "Meine Forderung (Stundenlohn)"), h("div", { class: "nin" }, f, h("span", {}, "€")), h("label", {}, "Meine Schmerzgrenze"), h("div", { class: "nin" }, g, h("span", {}, "€"))));
    const fb = h("div"); ui.append(fb);
    const b = h("button", { class: "btn pri", style: "margin-top:10px", onclick: () => {
      const F = parseDE(f.value), Gr = parseDE(g.value); fb.innerHTML = "";
      if (isNaN(F) || isNaN(Gr)) { fb.append(h("div", { class: "fb no", html: "Bitte beide Beträge eingeben (z. B. 23,80)." })); return; }
      if (Gr > F) { fb.append(h("div", { class: "fb no", html: "Die Schmerzgrenze ist der niedrigste Betrag, den du noch akzeptierst – sie muss <b>unter</b> deiner Forderung liegen." })); return; }
      forderung = F; grenze = Gr; max += 2; let msg = [];
      if (F >= 23 && F <= 24.5) { pts++; msg.push("Deine Forderung ist ambitioniert, aber realistisch – mit etwas Luft für einen Kompromiss."); }
      else if (F > 24.5) { mood -= 10; msg.push("Deine Forderung liegt über dem Marktniveau – Engelshove wird sie für überzogen halten."); }
      else msg.push("Deine Forderung ist sehr vorsichtig – du lässt Spielraum ungenutzt.");
      if (Gr >= 22 && Gr <= F - .3) { pts++; msg.push("Die Schmerzgrenze ist sinnvoll gewählt."); } else if (Gr < 22) msg.push("Mit dieser Schmerzgrenze verkaufst du dich womöglich unter Wert."); else msg.push("Deine Schmerzgrenze lässt kaum Verhandlungsspielraum.");
      b.remove(); fb.append(h("div", { class: "fb " + (pts === max ? "ok" : "no"), html: msg.join(" ") }), h("button", { class: "btn pri", style: "margin-top:8px", onclick: res }, "Zum Gespräch"));
    } }, "Festlegen");
    ui.append(b);
  });
  const stage = (who, text, opts) => new Promise((res) => {
    ui.innerHTML = ""; ui.append(moodBar(), storyBlock(who, text));
    const w = h("div", { class: "opts" }); opts.forEach((o) => w.append(h("button", { class: "opt", onclick: () => {
      max += o.m ?? 1; pts += o.p; mood = Math.max(0, Math.min(100, mood + o.mood)); beep(o.p > 0 ? "ok" : "no");
      ui.innerHTML = ""; ui.append(moodBar(), storyBlock("lukas", o.t.replace(/^„|“$/g, "")), storyBlock("kruse", o.r), h("div", { class: "fb " + (o.p > 0 ? "ok" : "no"), html: o.fb }));
      ui.append(h("button", { class: "btn pri", style: "margin-top:8px", onclick: res }, "Weiter"));
    } }, h("i"), h("span", { html: o.t })))); ui.append(w);
  });
  await stage("lukas", "Wie beginnst du?", [
    { t: "„Herr Engelshove, hätten Sie diese Woche 15 Minuten Zeit für ein Gespräch über meine Entwicklung und meinen Lohn?“", p: 1, mood: 8, r: "Donnerstag, 15 Uhr, in meinem Büro. Ich bin gespannt.", fb: "Ein vereinbarter Termin zeigt Respekt und gibt beiden Seiten Zeit zur Vorbereitung." },
    { t: "Engelshove auf dem Hof abfangen: „Chef, ich will mehr Geld.“", p: 0, mood: -8, r: "Jetzt? Zwischen Lkw und Paletten? Na gut … was genau wollen Sie?", fb: "Zwischen Tür und Angel ist kein guter Rahmen – Engelshove ist abgelenkt und überrumpelt." },
    { t: "„Wenn ich nicht mehr bekomme, bin ich weg.“", p: 0, mood: -20, r: "Drohungen mag ich gar nicht. Setzen Sie sich, aber überlegen Sie sich gut, was Sie sagen.", fb: "Mit einer Drohung zu starten zerstört das Gesprächsklima sofort." }]);
  const own = S.flags.args || []; const pool = ["einweisung", "problem", "verlass", "markt", "miete", "jan"].filter((k) => own.includes(k) || ARGS[k].s < 2);
  await stage("kruse", "Also, Rotermund. Überzeugen Sie mich.", pool.map((k) => ({ t: "„" + ARGS[k].t + "“", p: ARGS[k].s >= 2 ? 1 : 0, mood: ARGS[k].s >= 3 ? 10 : ARGS[k].s === 2 ? 5 : ARGS[k].s === 1 ? -2 : -10,
    r: { einweisung: "Stimmt. Ole hat erzählt, dass Sie ihm das Gerüst erklärt haben – gut gemacht.", problem: "Die Sache mit den falschen Steinen … ja, das hat uns einen Tag gerettet.", verlass: "Das stimmt. Auf Sie kann ich mich verlassen.", markt: "Hm. Die Anzeigen kenne ich auch. Der Markt ist leergefegt.", miete: "Meine Miete ist auch gestiegen. Das ist aber kein Grund, warum der Betrieb mehr zahlen sollte.", jan: "Was Tenbrink verdient, geht Sie nichts an. Und so etwas hör ich nicht gern." }[k],
    fb: ARGS[k].s >= 2 ? "Starkes Argument: Es zeigt den Wert deiner Arbeit für den Betrieb." : "Schwaches Argument: Es sagt nichts über deinen Wert für den Betrieb." })));
  await stage("kruse", "„Die Auftragslage ist momentan schwierig.“", [
    { t: "„Das verstehe ich. Gerade dann ist es wichtig, Leute zu halten, die Verantwortung übernehmen – ich mache vieles, was sonst der Polier macht.“", p: 1, mood: 8, r: "Hm. Da ist was dran.", fb: "Gegenargument ernst nehmen, dann den eigenen Wert betonen – sehr gut." },
    { t: "„Das ist nicht mein Problem.“", p: 0, mood: -15, r: "Doch, ein bisschen schon. Wenn der Betrieb kein Geld verdient, hat auch keiner einen Job.", fb: "Gegenargumente abtun wirkt respektlos." },
    { t: "„Dann gehe ich eben zu Brink.“", p: 0, mood: -15, r: "Bitte. Die Tür ist da. … Oder wollen Sie doch weiterreden?", fb: "Eine Drohung – und du musst sie im Zweifel wahr machen." },
    { t: "„Oh. Dann vergessen wir das lieber.“", p: 0, mood: 0, r: "Na, so schnell müssen Sie auch nicht aufgeben.", fb: "Beim ersten Gegenwind aufgeben verschenkt deine gute Vorbereitung." }]);
  await stage("kruse", "„Warum sollte ich Ihnen mehr zahlen als Ihren Kollegen?“", [
    { t: "„Weil ich zusätzliche Aufgaben übernehme: Azubis einweisen, Material disponieren, Ansprechpartner sein, wenn Sie nicht da sind.“", p: 1, mood: 8, r: "Das stimmt allerdings.", fb: "Konkrete Zusatzverantwortung ist das stärkste Argument." },
    { t: "„Jan arbeitet doch eh langsamer als ich.“", p: 0, mood: -15, r: "Über Kollegen reden wir hier nicht.", fb: "Kollegen schlechtmachen ist unfair und schadet dem Klima." },
    { t: "„Weil ich es verdiene.“", p: 0, mood: -3, r: "Das sagen alle.", fb: "Eine Behauptung ohne Begründung überzeugt nicht." }]);
  await stage("kruse", `„${fmt(forderung || 23.8)} € – das ist eine ziemlich hohe Forderung.“`, [
    { t: "„Vergleichbare Gesellen bekommen in anderen Betrieben 23 bis 24 €. Ich liege damit im Marktschnitt.“", p: 1, mood: 6, r: "Hm. Ja, die Brinks zahlen gut.", fb: "Marktvergleich zeigt, dass deine Forderung realistisch ist." },
    { t: "„Meine Lebenshaltungskosten sind eben gestiegen.“", p: 0, mood: -4, r: "Das geht uns allen so.", fb: "Private Kosten sind kein Argument für den Betrieb." },
    { t: "„Okay, dann sagen wir 21,50 €.“", p: 0, mood: 0, r: "Einverstanden! Das ging ja schnell.", fb: "Du hast dich selbst unterboten – weit unter deiner Schmerzgrenze." }]);
  await stage("kruse", "„Ich könnte Ihnen 22 Euro anbieten.“", [
    { t: "„Danke! Abgemacht.“", p: 0, mood: 5, r: "Schön. Dann machen wir das so.", fb: "Rechtlich ok – aber du hast das erste Angebot sofort angenommen und Spielraum verschenkt." },
    { t: "„Wenn Sie mir die Einweisung der Azubis offiziell übertragen, fände ich 23,50 € fair.“", p: 1, mood: 4, r: "23,50 ist mir zu viel. Aber 23 Euro – und die Einweisung offiziell. Deal?", fb: "Ein begründetes Gegenangebot mit Verknüpfung an Verantwortung – stark!" },
    { t: "„Wie wäre es mit 23 € ab Juli und einem Folgegespräch in einem Jahr?“", p: 1, mood: 6, r: "23 Euro ab Juli … und in einem Jahr reden wir wieder. Einverstanden.", fb: "Kompromiss mit Perspektive – sehr gut." },
    { t: "„Unter 24 € mache ich gar nichts.“", p: 0, mood: -15, r: "Dann wird das heute nichts.", fb: "Ultimaten ohne Spielraum führen oft zum Abbruch." }]);
  const ratio = max ? pts / max : 0;
  const res = ratio >= .75 && mood >= 45 ? 23 : ratio >= .5 ? 22.5 : 22;
  ui.innerHTML = ""; ui.append(moodBar());
  finish(ratio * (mood >= 30 ? 1 : .8), `<p>Dein Verhandlungsergebnis: <b>${eur(res)}</b> pro Stunde.</p>${res < 23 ? "<p class='small'>Mit besserer Vorbereitung und Argumentation wäre mehr drin gewesen.</p>" : ""}<div class="merke"><b>Referenzwert:</b> Für alle weiteren Aufgaben rechnen wir – wie im Arbeitsblatt – mit <b>23,00 € brutto pro Stunde</b> ab Juli 2026.</div>`);
  S.flags.verhErg = res;
}

CHAPTERS.push({
  title: "Kapitel 3 – Kenne deinen Wert", tp: "V", topic: true, when: "Juni 2026",
  intro: "Zwei Jahre sind vergangen. Adem ist 24, arbeitet selbstständig, weist Azubis ein und ist Ansprechpartner auf der Baustelle. Sein Stundenlohn: 21,00 € brutto. Er findet: „Ich leiste heute deutlich mehr als noch vor einigen Jahren. Das sollte sich auch bei meinem Lohn bemerkbar machen.“",
  steps: [
    { title: "Post in der Wohnung", desc: "Auf dem Küchentisch liegt ein Brief.", loc: "wohnung", at: "tisch", run: async () => {
      S.date = "Montag, 1. Juni 2026"; setWage(21);
      await say(null, "Ein Brief vom Vermieter: **Mieterhöhung um 45 € ab August.**");
      await say("lukas", "Miete rauf, Lebensmittel rauf … und von Dennis höre ich, dass Brink inzwischen deutlich mehr zahlt.");
      sms("dennis", "Brink sucht übrigens Gesellen. Die zahlen inzwischen über 23 €. Nur so als Info.");
      await say("lukas", "Ich will nicht weg. Aber ich will auch nicht unter Wert arbeiten. Ich rede mit Engelshove – aber gut vorbereitet."); Dlg.close();
      await runTask("t3_faktoren");
    } },
    { title: "Argumente sammeln: Kollegen fragen", desc: "Hör dich im Pausenraum um.", loc: "pause", at: "emre", run: async () => {
      meet("tim");
      await say("emre", "Du willst mehr Geld? Dann sag Engelshove, was du alles machst. Wenn der Polier krank ist, organisierst du die Baustelle – das weiß der gar nicht so genau.");
      addArg("einweisung"); addArg("verlass");
      await say("jan", "Pff. Sag einfach, du hast ein Angebot von Brink. Und dass deine Miete gestiegen ist. Und dass ich bald mehr kriege als du. Zieht immer.");
      addArg("drohen"); addArg("miete"); addArg("jan");
      await say("mehmet", "Na ja, Jan … ob das wirklich so gut ankommt?"); Dlg.close();
    } },
    { title: "Argumente sammeln: auf der Baustelle", desc: "Ole und Emre arbeiten am Mühlenweg.", loc: "baustelle", at: "ole", run: async () => {
      await say("ole", "Danke nochmal für letzte Woche! Ohne deine Einweisung am Gerüst hätte ich mich nicht hochgetraut.");
      await say("emre", "Und die falsch gelieferten Steine im März – du hast das mit dem Lieferanten geklärt, bevor Engelshove überhaupt was gemerkt hat.");
      addArg("problem"); fx({ rep: 3 }); Dlg.close();
    } },
    { title: "Recherche und Vorbereitung am Laptop", desc: "Am Laptop in der Wohnung recherchieren.", loc: "wohnung", at: "laptop", run: async () => {
      await say(null, "Adem sucht online nach Stellenanzeigen: **„Maurer m/w/d gesucht – 22,50 bis 24,00 €/Std. je nach Erfahrung“** … **„Wir zahlen übertariflich“** …");
      addArg("markt"); Dlg.close();
      await runTask("t3_args"); await runTask("t3_tipps");
    } },
    { title: "Das Gespräch mit Herrn Engelshove", desc: "Vereinbare ein Gespräch im Büro.", loc: "buero", at: "kruse", run: async () => {
      await runTask("t3_gespraech");
      setWage(23); fx({ trust: 4 });
      await say("kruse", "Also: 23 Euro ab Juli. Und Rotermund – das haben Sie gut vorbereitet.");
      await say("lukas", "Danke, Herr Engelshove. Das hat mir viel bedeutet.");
      S.date = "Mittwoch, 1. Juli 2026"; Dlg.close();
    } },
    { title: "Rechenmission: Was bringt die Erhöhung?", desc: "Rechne zu Hause am Laptop nach.", loc: "wohnung", at: "laptop", run: async () => {
      await runTask("t3_rechnen"); await runTask("t3_320");
      await say("lukas", "Hm. Wie viel davon wirklich ankommt, sehe ich wohl erst auf der Lohnabrechnung …"); Dlg.close();
    } },
    { title: "Lohn oder Gehalt?", desc: "Mia arbeitet in der Lohnbuchhaltung nebenan an Plänen.", loc: "lohn", at: "mia", run: async () => {
      await runTask("t3_gehalt"); Dlg.close();
    } },
  ],
  end: async () => { achieve("verhandlung"); },
});
