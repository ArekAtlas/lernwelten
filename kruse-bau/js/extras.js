/* Engelshove Bau – Erweiterung: Café, Spielothek, Baustoffhandel, Krankenhaus, Bau-Minispiele, Kran, Möbel-Editor, Smalltalk */
"use strict";

/* ================= Figuren, Outfits, Shop ================= */
Object.assign(CH, {
  nele: { name: "Nele", role: "Barista im Café Mörtel", bio: "Macht den besten Cappuccino der Stadt und kennt jeden Klatsch.", look: { skin: "#f0c8a8", hair: "#c84a2a", hairStyle: "ponytail", top: "blouse", topC: "#2a2a2a", fem: true, smile: true, earring: true, bg: "#3a2a22" } },
  baeumer: { name: "Herr Bäumer", role: "Rentner, früher Polier", bio: "40 Jahre auf dem Bau. Erzählt gern – und hat meistens recht.", look: { skin: "#e0b49a", hair: "#e8e8e8", hairStyle: "receding", beard: "mustache", top: "flannel", topC: "#5a4a7a", age: true, glasses: true, bg: "#30283a" } },
  lea: { name: "Lea", role: "Studentin Bauingenieurwesen", bio: "Jobbt nebenbei und will später Bauleiterin werden.", look: { skin: "#d8a888", hair: "#3a2a20", hairStyle: "long", top: "hoodie", topC: "#3a7a6a", fem: true, smile: true, bg: "#243a36" } },
  malik: { name: "Malik", role: "Fahrradkurier", bio: "Kennt jede Abkürzung der Stadt und jeden Raser.", look: { skin: "#9a6a4a", hair: "#141010", hairStyle: "buzz", beard: "stubble", top: "work", topC: "#e0b020", bg: "#3a3420" } },
  vogt: { name: "Herr Vogt", role: "Aufsicht Spielothek", bio: "Achtet auf den Spielerschutz – und kontrolliert Ausweise.", look: { skin: "#d8a888", hair: "#2a2a2a", hairStyle: "side", top: "jacket", topC: "#4a1a3a", shirt: "#f0f0f0", stern: true, bg: "#2a1a2a" } },
  ortmann: { name: "Frau Ortmann", role: "Baustoffhandel Ortmann", bio: "Führt den Baustoffhandel in dritter Generation.", look: { skin: "#e8c0a0", hair: "#6a6a6a", hairStyle: "bob", top: "work", topC: "#5a6a3a", fem: true, age: true, bg: "#2e3422" } },
  hahn: { name: "Dr. Hahn", role: "Ärztin, Unfallchirurgie", bio: "Hat Adem schon zusammengeflickt.", look: { skin: "#c89070", hair: "#1a1410", hairStyle: "ponytail", top: "blouse", topC: "#e8eef0", fem: true, glasses: true, bg: "#24363a" } },
});
const PEDS = [
  { name: "Frau Krämer", role: "Passantin", look: { skin: "#e0b090", hair: "#2a1a10", hairStyle: "bob", top: "blouse", topC: "#7a3a5a", fem: true, bg: "#33283a" } },
  { name: "Tobi", role: "Passant", look: { skin: "#c48e6e", hair: "#c8a060", hairStyle: "quiff", top: "hoodie", topC: "#3a6a8a", bg: "#243442" } },
  { name: "Herr Lindner", role: "Passant", look: { skin: "#f0caa8", hair: "#4a3020", hairStyle: "short", beard: "full", top: "jacket", topC: "#5a5a3a", bg: "#34342a" } },
  { name: "Svenja", role: "Passantin", look: { skin: "#8a5a3a", hair: "#1a1a1a", hairStyle: "curly", top: "flannel", topC: "#8a6a2a", fem: true, bg: "#3a3022" } },
  { name: "Opa Heinz", role: "Passant", look: { skin: "#e0b49a", hair: "#d8d8d8", hairStyle: "bald", top: "shirt", topC: "#3a3a4a", age: true, glasses: true, bg: "#2a2a34" } },
  { name: "Mara", role: "Passantin", look: { skin: "#f0c8a8", hair: "#a04020", hairStyle: "long", top: "hoodie", topC: "#5a7a3a", fem: true, smile: true, bg: "#2a3a24" } },
];
PEDS.forEach((p, i) => { CH["ped" + i] = p; });
OUTFITS.bomber = { n: "Bomberjacke (Glücksrad-Gewinn)", look: { top: "jacket", topC: "#3a4a2a", shirt: "#e8a030" } };
SHOP.push(
  { id: "roller", where: "autohaus", n: "E-Roller", d: "Schneller als zu Fuß, langsamer als das Auto. Taste R zum Auf- und Absteigen. Helm nicht vergessen!", p: 449, onBuy: () => { toast("Mit R (oder dem Roller-Knopf) auf- und absteigen."); } },
  { id: "kelle2", where: "baustoff", n: "Profi-Kelle (Edelstahl)", d: "Beim Mauern bewegt sich der Stein ruhiger – du triffst leichter.", p: 39, beleg: true },
  { id: "laser", where: "baustoff", n: "Laser-Wasserwaage", d: "Zeigt beim Mauern und im Trockenbau eine Hilfslinie.", p: 89, beleg: true },
  { id: "schrauber", where: "baustoff", n: "Akkuschrauber", d: "Im Trockenbau: Schrauben setzen geht mit einem Klick pro Reihe schneller.", p: 129, beleg: true },
  { id: "wandset", where: "baustoff", n: "Trockenbau-Set für die Wohnung", d: "CW-/UW-Profile, eine Gipskartonplatte, Schrauben, Spachtel. Damit baust du dir zu Hause einen Raumteiler.", p: 149 },
  { id: "farbe", where: "baustoff", n: "Wandfarbe (3 Töne)", d: "Streiche deine Wohnung neu – im Einrichten-Modus.", p: 35 },
  { id: "teppich", where: "online", n: "Teppich", d: "Gemütlich und frei verschiebbar.", p: 119 },
);
SHOP.forEach((it) => { if (it.beleg) { const ob = it.onBuy; it.onBuy = () => { ob && ob(); toast("Beleg aufheben! Selbst bezahltes, beruflich genutztes Werkzeug sind <b>Werbungskosten</b> für die Steuererklärung.", "", 6000); }; } });
Object.assign(ROOMLOGIC, {
  cafe: { people: () => [["nele", "a"], ["baeumer", "b"], ["lea", "c"], S.chapter % 2 ? ["malik", "d"] : ["jan", "d"]] },
  spielothek: { people: () => [["vogt", "a"]] },
  baustoff: { people: () => [["ortmann", "a"]] },
  krankenhaus: { people: () => [["hahn", "a"]] },
});
Object.assign(SPOTLABEL, { sofa: "Sofa", slots: "Spielautomaten", blackjack: "Black Jack", poker: "Video-Poker", rad: "Glücksrad", pferde: "Pferdewetten", schutz: "Spielerschutz", palette: "Baustoffe", theke: "Theke", tafel: "Tafel", monitor: "Monitor", mauer: "Mauer hochziehen", innen: "Innenausbau (Trockenbau)", kran: "Turmdrehkran", "baustoff.regal": "Werkzeugregal", "kleidung.regal": "Kleiderständer", "krankenhaus.bett": "Krankenbett" });

/* ================= Smalltalk ================= */
const CHAT = {
  jan: { hi: ["Na, Adem? Alles fit?", "Ey, der Meister persönlich!"], mood: ["Muss, ne? Wochenende kann kommen.", "Mein Rücken sagt Feierabend, mein Konto sagt Überstunden."], topic: ["Fußball am Wochenende?", ["Klar! Und diesmal gewinnen wir. Ganz sicher. So sicher wie meine Steuererstattung.", "Ich spiel nur noch Altherren. Ich bin 25 – aber mein Knie ist 60."]] },
  emre: { hi: ["Hey Adem.", "Schön, dich zu sehen."], mood: ["Gut. Meine Tochter hat gestern zum ersten Mal ‚Bagger‘ gesagt.", "Ruhig. Und das ist auf dem Bau ein Kompliment."], topic: ["Wie war's früher auf dem Bau?", ["Früher hat keiner nach Gehörschutz gefragt. Heute weiß ich, warum man ihn trägt.", "Mehr Muskeln, weniger Maschinen. Ich bin froh, dass es Kräne gibt."]] },
  mehmet: { hi: ["Adem.", "Na?"], mood: ["Geht so. Der Kaffee hier ist schlimmer als der Mörtel.", "Ganz okay. Hab mir endlich neue Arbeitsschuhe gekauft."], topic: ["Gewerkschaft – immer noch dagegen?", ["Na ja … seit der Tarifrunde denk ich anders darüber.", "Ich überleg's mir. Wenn die so verhandeln wie du, vielleicht."]] },
  kruse: { hi: ["Rotermund. Was gibt's?", "Kurz – ich hab gleich einen Termin."], mood: ["Die Auftragslage? Besser als befürchtet.", "Die Materialpreise bringen mich noch ins Grab."], topic: ["Wie sind Sie eigentlich Bauunternehmer geworden?", ["Mein Vater hatte zwei Leute und einen Lkw. Heute sind wir knapp fünfzig. Darauf bin ich stolz.", "Mit 17 auf dem Bau angefangen. Meisterschule abends. Geschenkt wurde mir nichts."]] },
  sven: { hi: ["Moin Adem!", "Hast du kurz?"], mood: ["Viel los. Die Sprechstunde ist immer voll.", "Gut – Engelshove und ich verstehen uns inzwischen sogar."], topic: ["Lohnt sich das Betriebsratsamt?", ["Man macht sich nicht nur Freunde. Aber wenn man einem Kollegen helfen kann, lohnt es sich.", "Ich hab viel gelernt. Ohne Schulungen wäre ich aufgeschmissen gewesen."]] },
  mia: { hi: ["Hi Adem!", "Na, Pläne gucken?"], mood: ["Gut! Ich mache nebenbei den Techniker.", "Bisschen müde, die Ausschreibung war lang."], topic: ["Wie ist es im Büro?", ["Ruhiger als auf der Baustelle. Aber ohne euch draußen wären meine Pläne nur Papier.", "Wenn ich auf der Baustelle bin, merke ich erst, was meine Linien bedeuten."]] },
  ole: { hi: ["Hey Adem!", "Moin!"], mood: ["Gut, die Zwischenprüfung lief super!", "Berufsschule war heute zäh. WiSo – aber eigentlich ganz spannend."], topic: ["Wie läuft die Ausbildung?", ["Viel besser, seit sich die JAV um die Ausbildungsqualität kümmert.", "Ich will später Meister werden. Oder Polier. Mal sehen."]] },
  tim: { hi: ["Na, Junge?", "Adem."], mood: ["Rücken. Wie immer.", "Gut, meine Tochter macht Abi."], topic: ["Was rätst du einem jungen Maurer?", ["Pass auf deinen Körper auf. Heben mit den Beinen, nicht mit dem Rücken.", "Kontrollier deine Abrechnung. Und mach die Steuererklärung. Hab ich 10 Jahre verpennt."]] },
  nele: { hi: ["Hi! Wie immer?", "Willkommen im Mörtel!"], mood: ["Voll heute – die halbe Baustelle macht Pause.", "Super, ich hab einen neuen Kaffee aus Kolumbien."], topic: ["Wie läuft das Café?", ["Gut. Aber mein Minijob nebenher ist der Hammer – 603 € im Monat, ohne Steuern. Lohnt sich.", "Seit die Baustelle am Mühlenweg ist, verkaufen wir doppelt so viel Kuchen."]] },
  baeumer: { hi: ["Ah, der junge Rotermund!", "Setz dich, Junge."], mood: ["Mir geht's prächtig. Rente ist was Feines – wenn man sie erlebt.", "Knie zwickt. 40 Jahre Bau hinterlassen Spuren."], topic: ["Erzählen Sie von früher!", ["1988 haben wir das Rathaus gemauert. Ohne Kran, mit Aufzug und Muskeln. Heute würde man das keinem mehr zumuten – zu Recht.", "Mein bester Tipp: Wasserwaage lügt nie. Menschen schon."]] },
  lea: { hi: ["Hi!", "Hey, du bist doch der Maurer von Engelshove, oder?"], mood: ["Lernen für Statik. Gestern hab ich vom Einsturz einer Mauer geträumt.", "Gut, ich hab ein Praktikum bei einer Bauleitung."], topic: ["Was lernt man im Bauingenieur-Studium?", ["Viel Mathe. Aber ehrlich: Von euch auf der Baustelle lerne ich mehr Praxis als im Hörsaal.", "Statik, Baustoffkunde, Baurecht. Und dass Pläne und Wirklichkeit selten gleich sind."]] },
  malik: { hi: ["Yo!", "Schnell, ich hab gleich die nächste Tour."], mood: ["Heute dreimal fast angefahren worden. Leute, benutzt Zebrastreifen!", "Läuft. Bin quasi Profi-Radler."], topic: ["Wie ist es als Kurier?", ["Freiheit – aber wenn ich krank bin, wird's eng. Ich bin selbstständig, das heißt: keine Lohnfortzahlung.", "Viel Wind, wenig Geld. Ich mach nebenbei eine Umschulung."]] },
  vogt: { hi: ["Guten Tag. Ausweis bitte … danke.", "Alles in Ordnung bei Ihnen?"], mood: ["Ruhiger Abend.", "Ich achte darauf, dass keiner über seine Verhältnisse spielt."], topic: ["Gewinnt hier eigentlich jemand?", ["Kurzfristig manche. Langfristig gewinnt immer das Haus – so sind die Spiele gebaut.", "Wer verlorenem Geld hinterherspielt, verliert meistens noch mehr."]] },
  ortmann: { hi: ["Moin! Was darf's sein?", "Na, Herr Rotermund?"], mood: ["Die Zementpreise steigen schon wieder.", "Gut – Frühjahr ist Hochsaison."], topic: ["Haben Sie einen Profitipp?", ["Werkzeug selbst gekauft und beruflich genutzt? Bon aufheben – das sind Werbungskosten.", "Gipskarton immer liegend lagern, sonst verzieht er sich."]] },
  hahn: { hi: ["Na, wieder auf den Beinen?", "Wie geht es Ihnen?"], mood: ["Volle Notaufnahme heute.", "Ganz gut. Weniger Unfälle diese Woche."], topic: ["Wie vermeide ich Unfälle?", ["Zebrastreifen und Ampeln benutzen, beim Roller Helm tragen. Und auf der Baustelle: PSA – persönliche Schutzausrüstung.", "Die meisten Unfälle passieren aus Eile."]] },
};
const PED_TALK = [
  ["Schönes Wetter heute, oder?", ["Perfekt zum Mauern!", "Hoffentlich bleibt's trocken."], "Na dann – viel Erfolg auf der Baustelle!"],
  ["Entschuldigung, wissen Sie, wo das Finanzamt ist?", ["Westlich vom Engelshove-Betriebshof, an der Ecke.", "Keine Ahnung, sorry."], "Danke! Ich muss Einspruch einlegen – Frist läuft bald ab."],
  ["Die Baustelle am Mühlenweg macht ganz schön Lärm …", ["Wird aber ein tolles Ärztehaus!", "Wir halten die Ruhezeiten ein, versprochen."], "Na gut. Ein Ärztehaus können wir hier gebrauchen."],
  ["Der Bus kommt mal wieder zu spät.", ["Mit dem E-Roller wär's schneller.", "Typisch."], "Ich überleg mir einen. Aber mit Helm!"],
  ["Haben Sie gestern das Spiel gesehen?", ["Klar, Wahnsinn!", "Nee, ich war müde von der Arbeit."], "Ach, verpasst. Nächstes Mal!"],
  ["Sie sind doch Maurer? Meine Gartenmauer wackelt …", ["Klingt nach fehlendem Fundament.", "Fragen Sie bei Engelshove Bau nach einem Angebot."], "Gute Idee, mach ich!"],
  ["Ich such Arbeit. Wissen Sie, ob jemand Leute sucht?", ["Engelshove Bau sucht Gesellen. Und bei der Agentur für Arbeit gibt's Beratung.", "Schau mal auf die Stellenbörse."], "Danke, das ist nett!"],
];
async function chat(id) {
  meet(id); const C = CHAT[id];
  if (!C) { await say(id, smalltalk(id)); return; }
  const k = "chat_" + id + "_" + S.chapter;
  if (!S.flags[k]) { S.flags[k] = true; if (id === "kruse") fx({ trust: 1 }); else if (["jan", "emre", "mehmet", "ole", "tim", "sven", "mia", "ben"].includes(id)) fx({ rep: 1 }); }
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  let greet = pick(C.hi);
  for (let i = 0; i < 6; i++) {
    const opts = ["„Wie geht's?“", "„Was gibt's Neues?“", "„Hast du einen Tipp für mich?“", "„" + C.topic[0] + "“", "„Bis später!“"];
    const c = await ask(id, greet, opts);
    if (c === 0) await say(id, pick(C.mood));
    else if (c === 1) await say(id, smalltalk(id));
    else if (c === 2) { const pool = LEX.filter((e) => e.ch <= Math.max(1, S.chapter)); const e = pick(pool); await say(id, `Weißt du, was mir neulich jemand erklärt hat? **${e.k}:** ${e.t.split(". ")[0].replace(/\*\*/g, "")}.`); unlockLex(e.k); }
    else if (c === 3) await say(id, pick(C.topic[1]));
    else break;
    greet = "Sonst noch was?";
  }
  Dlg.close();
}
async function pedTalk(i) {
  const p = CH["ped" + i]; const [q, ans, end] = PED_TALK[(i + S.chapter + Math.floor(Math.random() * 3)) % PED_TALK.length];
  await ask("ped" + i, q, ans.map((a) => "„" + a + "“")); await say("ped" + i, end); Dlg.close();
}

/* ================= Café ================= */
async function cafeOrder() {
  const c = await ask("nele", "Was darf's sein?", ["Kaffee (2,80 €) – stärkt: Gesundheit +25", "Kuchen (3,50 €) – Gesundheit +15", "Nur gucken."]);
  Dlg.close();
  if (c === 2) return;
  const [p, hp, n] = c === 0 ? [2.8, 25, "Kaffee"] : [3.5, 15, "Kuchen"];
  if (S.money < p) { toast("Zu wenig Geld."); return; }
  money(-p, n + " im Café Mörtel", "kf"); S.hp = Math.min(100, (S.hp ?? 100) + hp); updHUD(); await say("nele", c === 0 ? "Bitte schön – frisch gemahlen!" : "Heute Streuselkuchen. Lass ihn dir schmecken!"); Dlg.close();
}

/* ================= Krankenhaus ================= */
async function knockout(cause) {
  W.busy = true; W.keys = {}; W.target = null; S.ride = "walk"; S.driving = false;
  $("#world").style.filter = "brightness(.2) saturate(0)"; await sleep(900); $("#world").style.filter = "";
  const L = G.LOCS.krankenhaus; W.p.x = (L.trig[0] + .5) * TS; W.p.y = (L.trig[1] + .7) * TS;
  S.flags.inBed = true; W.busy = false; enterLoc("krankenhaus"); W.busy = true;
  const work = !!(curStep() && ["betriebshof", "baustelle", "buero", "lohn", "pause", "br"].includes(curStep().loc));
  meet("hahn");
  await say(null, "*Piep … piep … piep.* Adem öffnet die Augen. Weiße Decke, Krankenhausgeruch.");
  await say("hahn", `Da sind Sie ja wieder! Sie wurden ${cause || "von einem Auto erfasst"}. Gehirnerschütterung, Prellungen – Sie hatten Glück. Eine Nacht zur Beobachtung, dann dürfen Sie gehen.`);
  await say("hahn", work ? "Laut Rettungsdienst waren Sie gerade auf dem direkten Weg zur Arbeit." : "Laut Rettungsdienst waren Sie privat in der Stadt unterwegs.");
  const ok = work ? 1 : 0;
  const c = await ask("lukas", "Wer übernimmt die Kosten der Behandlung?", ["Die gesetzliche Krankenversicherung", "Die gesetzliche Unfallversicherung (BG BAU)", "Ich zahle alles selbst"]);
  if (c === ok) await say("hahn", work ? "Richtig – ein **Wegeunfall** auf dem direkten Weg zur Arbeit ist über die gesetzliche Unfallversicherung abgesichert. Dann fällt auch keine Zuzahlung an." : "Richtig – privat unterwegs heißt: Krankenversicherung. Für den Krankenhausaufenthalt zahlen Erwachsene 10 € Zuzahlung pro Tag.");
  else await say("hahn", work ? "Nicht ganz: Auf dem **direkten Weg zur Arbeit** ist das ein Wegeunfall – zuständig ist die gesetzliche Unfallversicherung, Zuzahlung entfällt." : "Nicht ganz: Bei einem privaten Unfall ist die **Krankenversicherung** zuständig. Erwachsene zahlen 10 € pro Krankenhaustag zu.");
  if (!work) money(-10, "Zuzahlung Krankenhaus (1 Tag)", "sw");
  await say("hahn", "Und bitte: **Zebrastreifen** benutzen! Da halten die Autos an. Gute Besserung!");
  Dlg.close(); S.hp = 100; S.flags.inBed = false; S.flags.knocks = (S.flags.knocks || 0) + 1; W.busy = false; save(); updHUD(); refreshScene();
}

/* ================= Spielothek ================= */
function gamb() { S.gamb = S.gamb || { net: 0, rounds: 0, visit: 0, limit: null, day: "" }; return S.gamb; }
const dayKey = () => S.chapter + "_" + S.step;
async function casinoEnter() {
  const g = gamb();
  if (!S.flags.casinoIntro) {
    S.flags.casinoIntro = true; meet("vogt");
    await say("vogt", "Guten Abend. Ausweis bitte. … 24, passt. Zutritt erst ab 18 – Glücksspiel ist für Jugendliche gesetzlich verboten.");
    await say("vogt", "Hier gespielt wird mit eurem Spielkonto. Aber wie im echten Leben gilt: **Auf Dauer gewinnt die Spielothek.** Jedes Spiel zeigt dir seine Auszahlungsquote und deine Bilanz.");
    await say("vogt", "Wenn Spielen kein Spaß mehr ist: Das Beratungstelefon des BIÖG (0800 1 37 27 00) hilft kostenlos und anonym, Infos und Selbsttest gibt es auf check-dein-spiel.de.");
  }
  if (g.day !== dayKey()) {
    g.day = dayKey(); g.visit = 0;
    const c = await ask("vogt", "Möchten Sie sich für heute ein Verlustlimit setzen? Das ist echter Spielerschutz.", ["20 € Limit", "50 € Limit", "100 € Limit", "Kein Limit"]);
    g.limit = [20, 50, 100, null][c];
  }
  Dlg.close(); save();
}
function canBet(amt) {
  const g = gamb();
  if (amt > S.money) { toast("Nicht genug Geld auf dem Konto."); return false; }
  if (g.limit != null && -g.visit + amt > g.limit) { toast(`Dein Verlustlimit von ${g.limit} € für heute ist erreicht. Gute Entscheidung, jetzt aufzuhören.`, "", 5000); return false; }
  return true;
}
function settle(stake, win) { // stake bereits abgebucht? nein: hier zusammen
  const g = gamb(); const d = r2(win - stake);
  S.money = r2(S.money + d); g.net = r2(g.net + d); g.visit = r2(g.visit + d); g.rounds++;
  updHUD(); save();
  if (g.rounds % 15 === 0) toast(`Realitätscheck: ${g.rounds} Runden gespielt, Bilanz gesamt ${eur(g.net)}.`, "", 5000);
  return d;
}
function casinoLeave() { const g = gamb(); if (g.visit) { S.tx.unshift({ a: g.visit, l: "Spielothek – Bilanz des Besuchs (bereits verrechnet)", tag: "sw", d: S.date }); g.visit = 0; save(); } }
function statsBar(rtp) { const g = gamb(); return h("div", { class: "small", style: "display:flex;gap:14px;flex-wrap:wrap;margin:8px 0;color:var(--dim)", html: `<span>Konto: <b style="color:var(--txt)">${eur(S.money)}</b></span><span>Bilanz heute: <b class="${g.visit < 0 ? "bad" : "good"}">${eur(g.visit)}</b></span><span>Bilanz insgesamt: <b class="${g.net < 0 ? "bad" : "good"}">${eur(g.net)}</b></span><span>Auszahlungsquote: <b style="color:var(--txt)">${rtp}</b></span>${g.limit != null ? `<span>Limit heute: ${g.limit} €</span>` : ""}` }); }
function betChips(vals, cur, onSel) { const w = h("div", { class: "chips", style: "justify-content:flex-start" }); vals.forEach((v) => w.append(h("button", { class: v === cur ? "sel" : "", onclick: () => onSel(v) }, v + " €"))); return w; }

/* --- Spielautomat --- */
const SLOT_SYM = [["ziegel", 6, 8], ["kelle", 5, 15], ["helm", 4, 25], ["bagger", 3, 50], ["stern", 2, 100], ["sieben", 1, 250]];
const SLOT_W = SLOT_SYM.reduce((s, x) => s + x[1], 0);
const SLOT_RTP = (() => { let r = 0; SLOT_SYM.forEach(([, w, m]) => r += Math.pow(w / SLOT_W, 3) * m); const ps = 2 / SLOT_W; r += 3 * ps * ps * (1 - ps) * 3; return r; })();
function drawSym(c, k, x, y) {
  const P = (a, b, w, hh, col) => { c.fillStyle = col; c.fillRect(x + a, y + b, w, hh); };
  if (k === "ziegel") { P(4, 12, 32, 16, "#b04a2a"); P(4, 12, 32, 3, "#d06a4a"); P(19, 15, 2, 13, "#7a2a1a"); }
  if (k === "kelle") { P(18, 4, 4, 14, "#6a4a2a"); c.fillStyle = "#c8ccd0"; c.beginPath(); c.moveTo(x + 8, y + 18); c.lineTo(x + 32, y + 18); c.lineTo(x + 20, y + 36); c.fill(); }
  if (k === "helm") { c.fillStyle = "#f2f2ea"; c.beginPath(); c.arc(x + 20, y + 24, 14, Math.PI, 0); c.fill(); P(3, 23, 34, 4, "#d8d8d0"); P(18, 10, 4, 14, "#d8d8d0"); }
  if (k === "bagger") { P(6, 18, 18, 10, "#e0b020"); P(8, 12, 10, 7, "#e0b020"); P(10, 13, 6, 5, "#8ac"); P(4, 28, 24, 6, "#333"); P(24, 14, 10, 3, "#e0b020"); P(32, 14, 3, 12, "#e0b020"); P(30, 25, 6, 4, "#888"); }
  if (k === "stern") { c.fillStyle = "#e8d25a"; c.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 7 : 16, a = -Math.PI / 2 + i * Math.PI / 5; c.lineTo(x + 20 + Math.cos(a) * r, y + 20 + Math.sin(a) * r); } c.fill(); }
  if (k === "sieben") { c.font = "bold 32px monospace"; c.fillStyle = "#e0574a"; c.textBaseline = "top"; c.fillText("7", x + 11, y + 4); }
}
function slotGame() {
  let bet = 1, busy = false;
  openModal({ title: "Spielautomat „Baustellenglück“", size: "md", body: (mb, mf) => {
    const cv = h("canvas", { width: 180, height: 60, style: "width:100%;max-width:450px;background:#111;border-radius:10px;border:3px solid #6a2a6a" }); const c = cv.getContext("2d");
    let reels = ["ziegel", "kelle", "helm"];
    const draw = (rr) => { c.fillStyle = "#111"; c.fillRect(0, 0, 180, 60); rr.forEach((k, i) => { c.fillStyle = "#f4f2ec"; c.fillRect(8 + i * 58, 8, 50, 44); drawSym(c, k, 13 + i * 58, 10); }); };
    const pick = () => { let r = Math.random() * SLOT_W; for (const [k, w] of SLOT_SYM) { if ((r -= w) < 0) return k; } return "ziegel"; };
    const out = h("div", { class: "big-num", style: "min-height:40px" }, " ");
    const pay = h("div", { class: "small dim", html: "Gewinnplan (× Einsatz): 3× Ziegel 8 · 3× Kelle 15 · 3× Helm 25 · 3× Bagger 50 · 3× Stern 100 · 3× Sieben 250 · genau 2 Sterne 3" });
    const st = h("div"); const chips = h("div");
    const redraw = () => { st.innerHTML = ""; st.append(statsBar(`ca. ${fmt(SLOT_RTP * 100, 1)} % (also ${fmt(100 - SLOT_RTP * 100, 1)} % Verlust je Einsatz im Schnitt)`)); chips.innerHTML = ""; chips.append(betChips([1, 2, 5], bet, (v) => { bet = v; redraw(); })); };
    const spin = async () => {
      if (busy || !canBet(bet)) return; busy = true; beep("click");
      const res = [pick(), pick(), pick()];
      for (let t = 0; t < 14; t++) { draw([pick(), pick(), pick()].map((k, i) => t > 6 + i * 3 ? res[i] : k)); await sleep(70); }
      draw(res);
      let m = 0; if (res[0] === res[1] && res[1] === res[2]) m = SLOT_SYM.find((s) => s[0] === res[0])[2]; else if (res.filter((k) => k === "stern").length === 2) m = 3;
      const d = settle(bet, bet * m); out.textContent = m ? `Gewinn: ${eur(bet * m)}!` : "Leider nichts."; out.style.color = m ? "var(--grn)" : "var(--dim)"; beep(m ? "xp" : "no");
      redraw(); busy = false;
    };
    draw(reels); redraw();
    mb.append(h("div", { style: "text-align:center" }, cv, out), pay, h("div", { class: "q", style: "margin:10px 0 4px;font-size:14px" }, "Einsatz:"), chips, st);
    mf.append(h("button", { class: "btn pri", onclick: spin }, "Drehen"));
  } });
}

/* --- Karten --- */
const SUITS = ["♠", "♥", "♦", "♣"], RANKS2 = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "B", "D", "K", "A"];
const card = () => ({ r: Math.floor(Math.random() * 13), s: Math.floor(Math.random() * 4) });
function deck52() { const d = []; for (let s = 0; s < 4; s++) for (let r = 0; r < 13; r++) d.push({ r, s }); return shuffle(d); }
function cardEl(cd, hidden) { return h("span", { style: `display:inline-flex;flex-direction:column;justify-content:space-between;width:56px;height:80px;margin:3px;padding:5px 6px;border-radius:7px;font:700 18px var(--f);${hidden ? "background:repeating-linear-gradient(45deg,#6a2a6a,#6a2a6a 6px,#4a1a4a 6px,#4a1a4a 12px);border:2px solid #fff" : `background:#fff;border:1px solid #999;color:${cd.s === 1 || cd.s === 2 ? "#c0302a" : "#111"}`}` }, hidden ? "" : h("span", {}, RANKS2[cd.r]), hidden ? "" : h("span", { style: "align-self:flex-end;font-size:22px" }, SUITS[cd.s])); }
function bjVal(hd) { let v = 0, a = 0; hd.forEach((c) => { if (c.r === 12) { v += 11; a++; } else v += c.r >= 9 ? 10 : c.r + 2; }); while (v > 21 && a) { v -= 10; a--; } return v; }
function blackjack() {
  let bet = 5, P = [], D = [], phase = "bet", doubled = false;
  openModal({ title: "Black Jack", size: "md", body: (mb, mf) => {
    const area = h("div"); mb.append(area);
    const render = (msg) => {
      area.innerHTML = "";
      area.append(h("div", { class: "small dim" }, "Regeln: Die Bank zieht bis 16 und bleibt ab 17. Black Jack zahlt 3:2. Verdoppeln auf die ersten zwei Karten. (Vereinfacht: kein Teilen.)"));
      area.append(h("div", { style: "background:#0a4a2a;border-radius:14px;padding:10px 14px;margin:8px 0;border:3px solid #6a4a2a" },
        h("div", { class: "small", style: "color:#cfe" }, "Bank" + (phase === "end" ? ` (${bjVal(D)})` : "")), h("div", {}, ...D.map((cd, i) => cardEl(cd, i === 1 && phase === "play"))),
        h("div", { class: "small", style: "color:#cfe;margin-top:6px" }, "Du" + (P.length ? ` (${bjVal(P)})` : "")), h("div", {}, ...P.map((cd) => cardEl(cd)))));
      if (msg) area.append(h("div", { class: "big-num", style: "font-size:22px" }, msg));
      area.append(statsBar("ca. 99 % bei perfekter Strategie – die meisten spielen schlechter"));
      mf.innerHTML = "";
      if (phase === "play") mf.append(h("button", { class: "btn", onclick: hit }, "Karte (Hit)"), h("button", { class: "btn", onclick: stand }, "Bleiben (Stand)"), P.length === 2 && S.money >= bet ? h("button", { class: "btn", onclick: dbl }, "Verdoppeln") : null);
      else { mf.append(h("span", { class: "sp" }, "Einsatz:"), betChips([2, 5, 10, 20], bet, (v) => { bet = v; render(msg); }), h("button", { class: "btn pri", onclick: deal }, "Austeilen")); }
    };
    const deal = () => { if (!canBet(bet)) return; doubled = false; P = [card(), card()]; D = [card(), card()]; phase = "play"; beep("click"); if (bjVal(P) === 21) return finish(); render(); };
    const hit = () => { P.push(card()); if (bjVal(P) > 21) return finish(); render(); };
    const dbl = () => { if (!canBet(bet * 2)) return; doubled = true; P.push(card()); finish(); };
    const stand = () => finish();
    const finish = () => {
      const b = doubled ? bet * 2 : bet; const pv = bjVal(P); const pbj = pv === 21 && P.length === 2;
      if (pv <= 21 && !pbj) while (bjVal(D) < 17) D.push(card());
      const dv = bjVal(D), dbj = dv === 21 && D.length === 2; let win = 0, msg;
      if (pv > 21) msg = "Überkauft – verloren.";
      else if (pbj && !dbj) { win = b * 2.5; msg = "BLACK JACK! 3:2"; }
      else if (dbj && !pbj) msg = "Bank hat Black Jack.";
      else if (dv > 21 || pv > dv) { win = b * 2; msg = "Gewonnen!"; }
      else if (pv === dv) { win = b; msg = "Unentschieden – Einsatz zurück."; }
      else msg = "Bank gewinnt.";
      settle(b, win); phase = "end"; beep(win > b ? "xp" : win === b ? "click" : "no"); render(msg);
    };
    render();
  } });
}
/* --- Video-Poker (Jacks or Better) --- */
const VP_PAY = [["Royal Flush", 250], ["Straight Flush", 50], ["Vierling", 25], ["Full House", 9], ["Flush", 6], ["Straße", 4], ["Drilling", 3], ["Zwei Paare", 2], ["Paar Buben oder höher", 1]];
function vpEval(hd) {
  const rs = hd.map((c) => c.r).sort((a, b) => a - b), fl = hd.every((c) => c.s === hd[0].s);
  const cnt = {}; rs.forEach((r) => cnt[r] = (cnt[r] || 0) + 1); const v = Object.values(cnt).sort((a, b) => b - a);
  const uniq = Object.keys(cnt).length === 5; const st = uniq && (rs[4] - rs[0] === 4 || rs.join() === "0,1,2,3,12");
  if (st && fl && rs[0] === 8) return 0; if (st && fl) return 1; if (v[0] === 4) return 2; if (v[0] === 3 && v[1] === 2) return 3; if (fl) return 4; if (st) return 5; if (v[0] === 3) return 6; if (v[0] === 2 && v[1] === 2) return 7;
  if (v[0] === 2) { const pr = +Object.keys(cnt).find((k) => cnt[k] === 2); if (pr >= 9) return 8; }
  return -1;
}
function videopoker() {
  let bet = 2, hand = [], hold = [], phase = "bet", dk = [];
  openModal({ title: "Video-Poker „Jacks or Better“", size: "md", body: (mb, mf) => {
    const area = h("div"); mb.append(area);
    const render = (msg) => {
      area.innerHTML = "";
      area.append(h("div", { class: "small dim", html: "Fünf Karten, dann einmal tauschen: Klicke Karten zum <b>Halten</b>, die anderen werden ersetzt. Gewinn ab einem Paar Buben." }));
      const row = h("div", { style: "background:#0a1a3a;border-radius:12px;padding:10px;margin:8px 0;text-align:center" });
      hand.forEach((cd, i) => { const e = cardEl(cd); e.style.cursor = phase === "hold" ? "pointer" : "default"; if (hold[i]) e.style.outline = "3px solid #f2a33a"; e.onclick = () => { if (phase !== "hold") return; hold[i] = !hold[i]; render(msg); }; row.append(h("span", { style: "display:inline-block;text-align:center" }, e, h("div", { class: "small", style: "color:#f2a33a;height:16px" }, hold[i] ? "HALTEN" : ""))); });
      area.append(row);
      if (msg) area.append(h("div", { class: "big-num", style: "font-size:22px" }, msg));
      area.append(h("div", { class: "small dim" }, "Auszahlung (× Einsatz, inkl. Einsatz): " + VP_PAY.map(([n, m]) => `${n} ${m}`).join(" · ")));
      area.append(statsBar("ca. 98 % bei perfekter Strategie"));
      mf.innerHTML = "";
      if (phase === "hold") mf.append(h("button", { class: "btn pri", onclick: draw }, "Tauschen"));
      else mf.append(h("span", { class: "sp" }, "Einsatz:"), betChips([1, 2, 5], bet, (v) => { bet = v; render(msg); }), h("button", { class: "btn pri", onclick: deal }, "Geben"));
    };
    const deal = () => { if (!canBet(bet)) return; dk = deck52(); hand = dk.splice(0, 5); hold = [false, false, false, false, false]; phase = "hold"; beep("click"); render(); };
    const draw = () => { hand = hand.map((c, i) => hold[i] ? c : dk.shift()); const e = vpEval(hand); const win = e >= 0 ? bet * VP_PAY[e][1] : 0; settle(bet, win); phase = "end"; beep(win ? "xp" : "no"); render(e >= 0 ? `${VP_PAY[e][0]}! Auszahlung ${eur(win)}` : "Leider nichts."); };
    render();
  } });
}
/* --- Glücksrad --- */
const WHEEL = [["Niete", 0], ["2 €", 2], ["Niete", 0], ["5 €", 5], ["Neon-Schild", "neon"], ["Niete", 0], ["20 €", 20], ["2 €", 2], ["Bomberjacke", "o_bomber"], ["Niete", 0], ["5 €", 5], ["Aquarium", "aquarium"]];
function wheelGame() {
  const cost = 5; let ang = 0, busy = false;
  openModal({ title: "Glücksrad", size: "md", body: (mb, mf) => {
    const cv = h("canvas", { width: 280, height: 280, style: "width:min(280px,70vw);display:block;margin:0 auto" }); const c = cv.getContext("2d");
    const cols = ["#e05050", "#e0c040", "#40a0e0", "#50c070"];
    const draw = () => {
      c.clearRect(0, 0, 280, 280); const n = WHEEL.length;
      WHEEL.forEach(([l], i) => { const a0 = ang + i / n * 6.283, a1 = ang + (i + 1) / n * 6.283; c.fillStyle = cols[i % 4]; c.beginPath(); c.moveTo(140, 140); c.arc(140, 140, 130, a0, a1); c.fill(); c.save(); c.translate(140, 140); c.rotate((a0 + a1) / 2); c.fillStyle = "#111"; c.font = "bold 12px sans-serif"; c.textAlign = "right"; c.fillText(l, 122, 4); c.restore(); });
      c.fillStyle = "#fff"; c.beginPath(); c.arc(140, 140, 12, 0, 7); c.fill(); c.fillStyle = "#f2f2f2"; c.beginPath(); c.moveTo(270, 140); c.lineTo(286, 130); c.lineTo(286, 150); c.fill(); c.fillStyle = "#111"; c.beginPath(); c.moveTo(266, 140); c.lineTo(280, 132); c.lineTo(280, 148); c.fill();
    };
    const out = h("div", { class: "big-num", style: "text-align:center;min-height:40px;font-size:22px" }, " "); const st = h("div");
    const ev = WHEEL.reduce((s, w) => s + (typeof w[1] === "number" ? w[1] : 0), 0) / WHEEL.length;
    const redraw = () => { st.innerHTML = ""; st.append(statsBar(`ca. ${fmt(ev / cost * 100, 0)} % in Geld (plus Sachpreise)`)); };
    const spin = async () => {
      if (busy || !canBet(cost)) return; busy = true;
      const idx = Math.floor(Math.random() * WHEEL.length); const n = WHEEL.length;
      const target = -((idx + .5) / n) * 6.283; let start = ang, end = target - 6.283 * (4 + Math.floor(Math.random() * 2)) - ((start % 6.283) + 6.283) % 6.283 + 0;
      end = start - (((start - target) % 6.283) + 6.283) % 6.283 - 6.283 * 4;
      const T = 2600, t0 = performance.now();
      await new Promise((res) => { const f = (now) => { const p = Math.min(1, (now - t0) / T); ang = start + (end - start) * (1 - Math.pow(1 - p, 3)); draw(); if (p < 1) requestAnimationFrame(f); else res(); }; requestAnimationFrame(f); });
      const [l, v] = WHEEL[idx]; let win = 0, msg;
      if (typeof v === "number") { win = v; msg = v ? `${l} gewonnen!` : "Niete."; }
      else if (S.owned.includes(v)) { win = 25; msg = `${l} hast du schon – dafür 25 €!`; }
      else { S.owned.push(v); if (v === "o_bomber") S.outfit = "bomber"; msg = `${l} gewonnen! ${v === "o_bomber" ? "(gleich angezogen)" : "(steht jetzt in deiner Wohnung)"}`; }
      settle(cost, win); out.textContent = msg; beep(v ? "xp" : "no"); redraw(); refreshScene(); busy = false;
    };
    draw(); redraw();
    mb.append(cv, out, h("p", { class: "small dim", style: "text-align:center" }, `Ein Dreh kostet ${cost} €.`), st);
    mf.append(h("button", { class: "btn pri", onclick: spin }, `Drehen (${cost} €)`));
  } });
}
/* --- Pferdewetten --- */
const HORSES = [["Mörtelblitz", .38, "#c03a30"], ["Kellenkönig", .25, "#2a5aa0"], ["Polierstolz", .17, "#e0b020"], ["Ziegelrakete", .12, "#f4f2ec"], ["Feierabend", .08, "#5a3a2a"]];
const QUOTE = HORSES.map(([, p]) => Math.floor(.85 / p * 10) / 10);
function horseGame() {
  let bet = 5, pickH = 0, busy = false;
  openModal({ title: "Pferdewetten – Rennbahn Musterstadt", size: "md", body: (mb, mf) => {
    const cv = h("canvas", { width: 320, height: 130, style: "width:100%;background:#2a6a3a;border-radius:10px" }); const c = cv.getContext("2d"); c.imageSmoothingEnabled = false;
    const pos = HORSES.map(() => 8);
    const draw = (t) => {
      c.fillStyle = "#3a7a3a"; c.fillRect(0, 0, 320, 130); for (let i = 0; i < 5; i++) { c.fillStyle = i % 2 ? "#4a8a40" : "#428238"; c.fillRect(0, 10 + i * 23, 320, 22); }
      c.fillStyle = "#fff"; c.fillRect(296, 6, 3, 118); for (let y = 6; y < 124; y += 6) { c.fillStyle = (y / 6) % 2 ? "#111" : "#fff"; c.fillRect(299, y, 4, 6); }
      HORSES.forEach(([n, , col], i) => { const x = pos[i], y = 14 + i * 23, f = Math.floor(t / 90 + i) % 2; c.fillStyle = "#6a4422"; c.fillRect(x, y + 5, 18, 7); c.fillRect(x + 15, y + 1, 6, 6); c.fillStyle = "#3a2410"; c.fillRect(x + f * 2, y + 12, 2, 5); c.fillRect(x + 14 - f * 2, y + 12, 2, 5); c.fillStyle = col; c.fillRect(x + 6, y, 6, 6); c.fillStyle = "#e0b090"; c.fillRect(x + 7, y - 3, 4, 3); c.fillStyle = "#fff"; c.font = "7px monospace"; c.fillText(String(i + 1), x - 7, y + 10); });
    };
    const list = h("div"); const out = h("div", { class: "big-num", style: "font-size:20px;min-height:30px" }, " "); const st = h("div"); const chips = h("div");
    const redraw = () => {
      list.innerHTML = ""; HORSES.forEach(([n, , col], i) => list.append(h("button", { class: "opt" + (i === pickH ? " sel" : ""), style: "width:100%;margin:3px 0;padding:6px 10px", onclick: () => { pickH = i; redraw(); } }, h("i"), h("span", { html: `<b>${i + 1}. ${n}</b> · Quote ${fmt(QUOTE[i], 1)} (aus 5 € werden ${eur(5 * QUOTE[i])})` }))));
      st.innerHTML = ""; st.append(statsBar("ca. 85 % – der Buchmacher behält rund 15 %")); chips.innerHTML = ""; chips.append(betChips([2, 5, 10, 20], bet, (v) => { bet = v; redraw(); }));
    };
    const race = async () => {
      if (busy || !canBet(bet)) return; busy = true; beep("click");
      let r = Math.random(), win = 0; for (let i = 0; i < HORSES.length; i++) { if ((r -= HORSES[i][1]) < 0) { win = i; break; } }
      const sp = HORSES.map((_, i) => (i === win ? 1.0 : .78 + Math.random() * .18)); HORSES.forEach((_, i) => pos[i] = 8);
      const t0 = performance.now();
      await new Promise((res) => { const f = (now) => { const t = now - t0; HORSES.forEach((_, i) => { pos[i] = Math.min(282, 8 + t / 18 * sp[i] * (0.9 + 0.2 * Math.sin(t / 300 + i * 2))); }); draw(t); if (pos[win] < 282) requestAnimationFrame(f); else res(); }; requestAnimationFrame(f); });
      const g = win === pickH ? r2(bet * QUOTE[win]) : 0; settle(bet, g);
      out.textContent = `Sieger: ${HORSES[win][0]}! ` + (g ? `Du gewinnst ${eur(g)}.` : "Deine Wette ist verloren."); out.style.color = g ? "var(--grn)" : "var(--dim)"; beep(g ? "xp" : "no");
      redraw(); busy = false;
    };
    draw(0); redraw();
    mb.append(cv, out, h("div", { class: "q", style: "font-size:14px;margin:8px 0 4px" }, "Auf welches Pferd setzt du?"), list, h("div", { class: "q", style: "font-size:14px;margin:8px 0 4px" }, "Einsatz:"), chips, st, h("p", { class: "small dim" }, "Die Quote zeigt, wie viel du inklusive Einsatz zurückbekommst. Je höher die Quote, desto unwahrscheinlicher der Sieg."));
    mf.append(h("button", { class: "btn pri", onclick: race }, "Wette platzieren & Start"));
  } });
}

/* ================= Bau-Minispiele ================= */
function workPay(kind, ratio) {
  const k = "work_" + S.chapter; S.flags[k] = S.flags[k] || 0;
  if (S.flags[k] >= 3) return `<p class="small dim">Gut gemacht! (Prämien gibt es höchstens dreimal pro Kapitel – dein Lohn ist ja schon im Monatslohn enthalten.)</p>`;
  S.flags[k]++; const p = Math.max(0, Math.round(ratio * 30)); if (p) money(p, `Leistungsprämie ${kind} (Spielwert)`, "sw"); if (ratio > .7) fx({ rep: 1 });
  return `<p>Leistungsprämie: <b>${eur(p)}</b> (Spielwert).</p>`;
}
function gameLoop(fn) { let run = true, last = performance.now(); const f = (now) => { if (!run) return; const dt = Math.min(.05, (now - last) / 1000); last = now; fn(dt, now); requestAnimationFrame(f); }; requestAnimationFrame(f); return () => run = false; }

function mauerGame(onDone) {
  openModal({ title: "Mauer hochziehen (Läuferverband)", size: "md", closable: false, body: (mb, mf, close) => {
    mb.append(h("div", { class: "info", html: "<h4>So geht's</h4>Der Stein pendelt über der Mauer. Klicke, tippe oder drücke die <b>Leertaste</b>, um ihn abzusetzen. Im <b>Läuferverband</b> sind die Stoßfugen jeder Reihe um einen halben Stein versetzt – so verteilen sich die Lasten (Überbindung)." }));
    const cv = h("canvas", { width: 320, height: 200, style: "width:100%;background:#9ac8e0;border-radius:10px;touch-action:none;cursor:pointer" }); const c = cv.getContext("2d"); mb.append(cv);
    const info = h("div", { class: "small", style: "margin-top:6px" }); mb.append(info);
    const BW = 40, BH = 14, X0 = 80, Y0 = 186, ROWS = 5, PER = 4;
    const placed = []; let row = 0, idx = 0, t = 0, drop = null, devs = [];
    const slow = S.owned.includes("kelle2") ? .75 : 1, laser = S.owned.includes("laser");
    const target = () => X0 + (row % 2 ? -BW / 2 : 0) + idx * BW + (row % 2 && idx === 0 ? BW / 2 : 0);
    const tw = () => (row % 2 && (idx === 0 || idx === PER)) ? BW / 2 : BW;
    let bx = 0;
    const draw = () => {
      c.fillStyle = "#9ac8e0"; c.fillRect(0, 0, 320, 200); c.fillStyle = "#7a6a52"; c.fillRect(0, Y0, 320, 14);
      c.fillStyle = "#8a8a86"; c.fillRect(X0 - 24, Y0 - 2, 4 * BW + 48, 3);
      placed.forEach((b) => { c.fillStyle = "#b5523a"; c.fillRect(b.x + 1, b.y + 1, b.w - 2, BH - 2); c.fillStyle = "#c8664c"; c.fillRect(b.x + 1, b.y + 1, b.w - 2, 2); c.fillStyle = "#d8d2c4"; c.fillRect(b.x, b.y + BH - 1, b.w, 1); });
      if (row < ROWS) {
        const ty = Y0 - (row + 1) * BH;
        if (laser) { c.strokeStyle = "#e03030"; c.setLineDash([3, 3]); c.beginPath(); c.moveTo(target() + .5, ty - 40); c.lineTo(target() + .5, ty + BH); c.stroke(); c.setLineDash([]); }
        c.strokeStyle = "#ffffff88"; c.strokeRect(target() + .5, ty + .5, tw() - 1, BH - 1);
        const yy = drop ? drop.y : ty - 40; c.fillStyle = "#b5523a"; c.fillRect(bx, yy, tw(), BH - 1); c.fillStyle = "#c8664c"; c.fillRect(bx, yy, tw(), 2);
        c.fillStyle = "#555"; c.fillRect(bx + tw() / 2 - 1, 0, 2, yy);
      }
    };
    const place = () => { if (drop || row >= ROWS) return; drop = { y: Y0 - (row + 1) * BH - 40, x: bx }; };
    cv.onpointerdown = place; const key = (e) => { if (e.code === "Space") { e.preventDefault(); place(); } }; document.addEventListener("keydown", key);
    const stop = gameLoop((dt) => {
      t += dt;
      if (!drop) bx = target() + Math.sin(t * 2.4 * slow) * 46 * slow;
      else { drop.y += 260 * dt; const ty = Y0 - (row + 1) * BH; if (drop.y >= ty) { const dv = Math.abs(bx - target()); devs.push(dv); placed.push({ x: bx, y: ty, w: tw() }); drop = null; beep(dv < 4 ? "ok" : "click"); idx++; if (idx >= PER + (row % 2 ? 1 : 0)) { idx = 0; row++; } if (row >= ROWS) end(); } }
      draw(); info.textContent = row < ROWS ? `Reihe ${row + 1} von ${ROWS} · Stein ${idx + 1}` : "";
    });
    const end = () => {
      stop(); document.removeEventListener("keydown", key);
      const avg = devs.reduce((a, b) => a + b, 0) / devs.length; const mm = Math.round(avg * 6); const ratio = Math.max(0, Math.min(1, 1 - avg / 14));
      const fb = h("div", { class: "fb " + (ratio > .6 ? "ok" : "no"), html: `<h3>Lotprüfung</h3><p>Mittlere Abweichung pro Stein: <b>${mm} mm</b>. ${mm <= 8 ? "Saubere Arbeit – Herr Bäumer wäre stolz!" : mm <= 20 ? "Geht so – die Wasserwaage zeigt Korrekturbedarf." : "Schief! Das muss neu gemauert werden."}</p>${workPay("Mauerwerk", ratio)}<p class="small dim">Profi-Tipp: Mit Profi-Kelle und Laser-Wasserwaage (Baustoffhandel Ortmann) geht's leichter.</p>` });
      mb.append(fb); mf.append(h("button", { class: "btn pri", onclick: () => { close(); onDone && onDone(ratio); } }, "Fertig"));
      fb.scrollIntoView({ block: "nearest" });
    };
  } });
}

function trockenbauGame(onDone, home) {
  openModal({ title: home ? "Raumteiler in der Wohnung bauen" : "Trockenbauwand ziehen", size: "md", closable: false, body: (mb, mf, close) => {
    const intro = h("div", { class: "info" }); mb.append(intro);
    const cv = h("canvas", { width: 520, height: 300, style: "width:100%;background:#e8e4dc;border-radius:10px;touch-action:none;cursor:crosshair" }); const c = cv.getContext("2d"); mb.append(cv);
    const msg = h("div", { class: "small", style: "margin-top:6px;min-height:20px" }); mb.append(msg);
    const W0 = 10, PX = 2, WALL = 250, HGT = 260; // 1 px = 0,5 cm horizontal, 1 cm vertikal skaliert
    const xOf = (cm) => W0 + cm * PX, cmOf = (x) => (x - W0) / PX;
    let phase = 1, studs = [0, 250], screws = [], errs = { studs: 0, joint: 0, screw: 0 }, hover = null;
    const laser = S.owned.includes("laser"), schrauber = S.owned.includes("schrauber");
    const yScale = 260 / HGT, yOf = (cm) => 20 + (HGT - cm) * yScale * .98;
    const draw = () => {
      c.fillStyle = "#f2efe8"; c.fillRect(0, 0, 520, 300); c.fillStyle = "#c8c4ba"; c.fillRect(0, 280, 520, 20);
      c.fillStyle = "#9aa0a6"; c.fillRect(W0, 14, WALL * PX, 6); c.fillRect(W0, 274, WALL * PX, 6); // UW
      for (let cm = 0; cm <= WALL; cm += 10) { c.fillStyle = "#666"; c.fillRect(xOf(cm), 286, 1, cm % 50 ? 4 : 9); if (cm % 50 === 0) { c.font = "9px sans-serif"; c.fillText(cm + "", xOf(cm) + 2, 298); } }
      if (laser && phase === 1) [62.5, 125, 187.5].forEach((cm) => { c.strokeStyle = "#e03030aa"; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(xOf(cm), 20); c.lineTo(xOf(cm), 274); c.stroke(); c.setLineDash([]); });
      if (phase >= 2) { c.fillStyle = "#ffffff"; c.fillRect(W0, 20, 125 * PX, 254); c.fillStyle = "#f6f6f4"; c.fillRect(xOf(125), 20, 125 * PX, 254); c.strokeStyle = "#bbb"; c.strokeRect(W0 + .5, 20.5, 125 * PX - 1, 253); c.strokeRect(xOf(125) + .5, 20.5, 125 * PX - 1, 253); }
      studs.forEach((cm) => { c.fillStyle = phase >= 2 ? "#9aa0a655" : "#9aa0a6"; c.fillRect(xOf(cm) - 3, 20, 6, 254); });
      if (phase === 3) { screws.forEach((cm) => { c.fillStyle = "#222"; c.beginPath(); c.arc(xOf(125), yOf(cm), 3, 0, 7); c.fill(); }); }
      if (hover != null && phase === 1) { c.fillStyle = "#f2a33a"; c.fillRect(hover - 1, 20, 2, 254); c.font = "bold 11px sans-serif"; c.fillText(fmt(cmOf(hover), 1) + " cm", hover + 4, 40); }
      if (hover != null && phase === 3) { c.fillStyle = "#f2a33a"; c.font = "bold 11px sans-serif"; c.fillText(`Höhe ${Math.round(hoverH)} cm`, xOf(125) + 8, yOf(hoverH)); }
    };
    let hoverH = 0;
    const setIntro = () => {
      intro.innerHTML = phase === 1 ? "<h4>Schritt 1 von 3: CW-Ständer setzen</h4>Die Wand ist 2,50 m breit, die UW-Profile an Boden und Decke sind schon montiert, die Randprofile stehen. Setze die <b>drei inneren Ständerprofile</b> im <b>Achsabstand von 62,5 cm</b> (halbe Plattenbreite). Klicke auf die passende Stelle des Maßbands."
        : phase === 2 ? "<h4>Schritt 2 von 3: Plattenstoß</h4>Die Gipskartonplatten sind 1,25 m breit. Wo muss der Stoß zwischen zwei Platten liegen?"
          : `<h4>Schritt 3 von 3: Verschrauben</h4>Verschraube die Platten am mittleren Ständer (Plattenstoß). Der <b>Schraubenabstand darf höchstens 25 cm</b> betragen – oben und unten jeweils nah an den Rand. Klicke auf die Höhen am Ständer.${schrauber ? " (Akkuschrauber: Mit dem Knopf „Automatisch“ setzt du eine Reihe.)" : ""}`;
    };
    cv.onpointermove = (e) => { const r = cv.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width * 520, y = (e.clientY - r.top) / r.height * 300; hover = x; hoverH = Math.max(0, Math.min(HGT, HGT - (y - 20) / (yScale * .98))); draw(); };
    cv.onpointerdown = (e) => {
      cv.onpointermove(e);
      if (phase === 1) { const cm = Math.max(5, Math.min(245, cmOf(hover))); if (studs.length < 5) { studs.push(cm); studs.sort((a, b) => a - b); beep("click"); } if (studs.length === 5) { const inner = studs.slice(1, 4); errs.studs = [62.5, 125, 187.5].reduce((s, t, i) => s + Math.abs(inner[i] - t), 0) / 3; msg.innerHTML = `Mittlere Abweichung vom 62,5-cm-Raster: <b>${fmt(errs.studs, 1)} cm</b>. ${errs.studs < 2 ? "Sehr genau!" : errs.studs < 6 ? "Passt noch – die Platten finden Halt." : "Zu ungenau: Die Plattenkanten würden nicht auf einem Profil liegen."}`; studs = [0, ...inner.map((v) => v), 250]; phase = 2; setTimeout(step2, 600); } draw(); }
      else if (phase === 3) { const cm = Math.round(hoverH); if (!screws.some((v) => Math.abs(v - cm) < 4)) screws.push(cm); screws.sort((a, b) => a - b); beep("click"); draw(); }
    };
    const step2 = () => {
      setIntro(); draw(); const w = h("div", { class: "opts", style: "margin-top:8px" });
      [["Genau mittig auf einem Ständerprofil (bei 125 cm)", true], ["Irgendwo zwischen zwei Ständern – der Spachtel hält das schon", false], ["Direkt neben einem Profil, damit die Schrauben besser greifen", false]].forEach(([t, ok]) => w.append(h("button", { class: "opt", onclick: () => { errs.joint = ok ? 0 : 1; w.replaceWith(h("div", { class: "fb " + (ok ? "ok" : "no"), html: ok ? "Richtig: Plattenstöße liegen immer auf einem Profil – sonst reißt die Fuge." : "Nein: Plattenstöße müssen immer auf einem Profil liegen, sonst reißt die Fuge." })); phase = 3; setIntro(); draw(); addScrewBtns(); } }, h("i"), h("span", {}, t))));
      mb.insertBefore(w, msg.nextSibling);
    };
    const addScrewBtns = () => {
      mf.innerHTML = "";
      if (schrauber) mf.append(h("button", { class: "btn", onclick: () => { screws = []; for (let y = 10; y <= 250; y += 24) screws.push(y); draw(); } }, "Automatisch (Akkuschrauber)"));
      mf.append(h("button", { class: "btn", onclick: () => { screws = []; draw(); } }, "Schrauben zurücksetzen"), h("button", { class: "btn pri", onclick: finish }, "Fertig – prüfen"));
    };
    const finish = () => {
      const s = [0, ...screws, HGT]; let maxGap = 0; for (let i = 1; i < s.length; i++) maxGap = Math.max(maxGap, s[i] - s[i - 1]);
      const ends = screws.length ? Math.max(screws[0], HGT - screws[screws.length - 1]) : HGT;
      errs.screw = screws.length < 9 ? 1 : (maxGap > 25 ? Math.min(1, (maxGap - 25) / 25) : 0);
      const ratio = Math.max(0, Math.min(1, 1 - errs.studs / 12)) * .45 + (1 - errs.joint) * .2 + (1 - errs.screw) * .35;
      mf.innerHTML = "";
      mb.append(h("div", { class: "fb " + (ratio > .6 ? "ok" : "no"), html: `<h3>Abnahme</h3><p>${screws.length} Schrauben, größter Abstand <b>${Math.round(maxGap)} cm</b> ${maxGap <= 25 ? "– passt (max. 25 cm)." : "– zu groß! Höchstens 25 cm, sonst wölbt sich die Platte."} Abweichung der Ständer: ${fmt(errs.studs, 1)} cm.</p>${home ? "<p>Dein Raumteiler steht! Du findest ihn in der Wohnung – im Einrichten-Modus kannst du ihn verschieben.</p>" : workPay("Trockenbau", ratio)}<div class="merke"><b>Merke:</b> Achsabstand der Ständer 62,5 cm · Plattenstoß immer auf einem Profil · Schraubenabstand höchstens 25 cm.</div>` }));
      mf.append(h("button", { class: "btn pri", onclick: () => { close(); onDone && onDone(ratio); } }, "Fertig"));
      mb.scrollTop = 1e6;
    };
    setIntro(); draw(); mf.append(h("span", { class: "sp" }, "Klicke auf die Wand, um ein Profil zu setzen."));
  } });
}

function kranGame(onDone) {
  openModal({ title: "Turmdrehkran steuern", size: "md", closable: false, body: (mb, mf, close) => {
    mb.append(h("div", { class: "info", html: "<h4>Auftrag</h4>Bringe die <b>Steinpalette</b> und den <b>Mörtelkübel</b> auf die Decke des Rohbaus. Steuerung: <b>← →</b> Laufkatze, <b>↑ ↓</b> Seil, <b>Leertaste</b> Last anhängen/absetzen (oder die Knöpfe). Absetzen nur, wenn die Last ruhig hängt. <b>Niemals Lasten über Personen schwenken!</b>" }));
    const cv = h("canvas", { width: 360, height: 220, style: "width:100%;background:#9ac8e0;border-radius:10px" }); const c = cv.getContext("2d"); c.imageSmoothingEnabled = false; mb.append(cv);
    const hud = h("div", { class: "small", style: "margin-top:6px;min-height:20px" }); mb.append(hud);
    const K = {}; const down = (k) => K[k] = true, up = (k) => K[k] = false;
    const pad = h("div", { style: "display:flex;gap:6px;flex-wrap:wrap;margin-top:6px" });
    [["←", "left"], ["→", "right"], ["↑", "up"], ["↓", "down"]].forEach(([l, k]) => { const b = h("button", { class: "btn", style: "min-width:54px;touch-action:none" }, l); b.onpointerdown = (e) => { e.preventDefault(); down(k); }; b.onpointerup = b.onpointerleave = () => up(k); pad.append(b); });
    pad.append(h("button", { class: "btn pri", onclick: () => grab() }, "Anhängen / Absetzen")); mb.append(pad);
    const kd = (e) => { const m = { ArrowLeft: "left", ArrowRight: "right", ArrowUp: "up", ArrowDown: "down" }[e.key]; if (m) { e.preventDefault(); e.stopPropagation(); down(m); } if (e.code === "Space") { e.preventDefault(); e.stopPropagation(); grab(); } };
    const ku = (e) => { const m = { ArrowLeft: "left", ArrowRight: "right", ArrowUp: "up", ArrowDown: "down" }[e.key]; if (m) up(m); };
    document.addEventListener("keydown", kd, true); document.addEventListener("keyup", ku, true);
    const MAST = 40, JIBY = 26, GROUND = 200, BLD = { x: 230, w: 100, top: 120 }, PERSON = 160;
    let tx = 120, tv = 0, L = 60, th = 0, om = 0, cargo = null, delivered = 0, warns = 0, bumps = 0, time = 0, msg = "";
    const loads = [{ n: "Steinpalette", x: 70, y: GROUND, w: 26, h: 14, col: "#b04a2a", on: false, done: false }, { n: "Mörtelkübel", x: 100, y: GROUND, w: 14, h: 14, col: "#7a7a7a", on: false, done: false }];
    const hook = () => ({ x: tx + Math.sin(th) * L, y: JIBY + Math.cos(th) * L });
    function grab() {
      const hk = hook();
      if (!cargo) { const ld = loads.find((l) => !l.done && Math.abs(l.x + l.w / 2 - hk.x) < 10 && Math.abs(l.y - l.h - hk.y) < 10); if (ld) { cargo = ld; ld.on = true; msg = ld.n + " angehängt."; beep("click"); } else msg = "Kein Lastaufnahmepunkt am Haken – genauer anfahren."; }
      else {
        const bottom = hk.y + cargo.h;
        if (hk.x > BLD.x + 6 && hk.x < BLD.x + BLD.w - 6 && Math.abs(bottom - BLD.top) < 8) { if (Math.abs(om) > .6 || Math.abs(th) > .12) { msg = "Die Last pendelt noch – erst beruhigen!"; return; } cargo.x = hk.x - cargo.w / 2; cargo.y = BLD.top; cargo.done = true; cargo.on = false; cargo = null; delivered++; beep("ok"); msg = "Sauber abgesetzt!"; if (delivered === loads.length) end(); }
        else if (Math.abs(bottom - GROUND) < 8) { cargo.x = hk.x - cargo.w / 2; cargo.y = GROUND; cargo.on = false; cargo = null; msg = "Wieder am Boden abgesetzt."; }
        else msg = "Hier kann die Last nicht abgesetzt werden.";
      }
    }
    let personHit = 0;
    const stop = gameLoop((dt) => {
      time += dt;
      const acc = (K.right ? 1 : 0) - (K.left ? 1 : 0); const a = acc * 120; tv += a * dt; tv *= Math.pow(.15, dt); tx = Math.max(MAST + 20, Math.min(345, tx + tv * dt));
      if (K.up) L = Math.max(14, L - 50 * dt); if (K.down) L = Math.min(GROUND - JIBY - (cargo ? cargo.h : 0), L + 50 * dt);
      const g = 300; om += (-(g / L) * Math.sin(th) - (a / L) * Math.cos(th)) * dt; om *= Math.pow(.55, dt); th += om * dt;
      const hk = hook();
      if (cargo) {
        const cx = hk.x - cargo.w / 2, cb = hk.y + cargo.h;
        if (cx + cargo.w > BLD.x && cx < BLD.x + BLD.w && cb > BLD.top + 2) { th -= om * dt * 2; om = -om * .5; tx -= tv * dt * 2; tv = -tv * .3; bumps++; if (bumps % 20 === 1) { msg = "Anstoß am Gebäude! Vorsicht."; beep("no"); } }
        if (Math.abs(hk.x - PERSON) < 16 && cb > 150) { personHit += dt; if (personHit > .3) { warns++; personHit = -2; msg = "STOPP! Last über einer Person – das ist verboten und lebensgefährlich!"; beep("no"); } }
        cargo.x = cx; cargo.y = cb;
      }
      // Zeichnen
      c.fillStyle = "#9ac8e0"; c.fillRect(0, 0, 360, 220); c.fillStyle = "#c4a46a"; c.fillRect(0, GROUND, 360, 20);
      c.fillStyle = "#b8b2a6"; c.fillRect(BLD.x, BLD.top, BLD.w, GROUND - BLD.top); for (let y = BLD.top + 4; y < GROUND; y += 8) for (let x = BLD.x + ((y / 8) % 2) * 6; x < BLD.x + BLD.w - 4; x += 12) { c.fillStyle = "#b75a38"; c.fillRect(x, y, 11, 6); }
      c.fillStyle = "#8a8a86"; c.fillRect(BLD.x - 2, BLD.top - 3, BLD.w + 4, 4);
      c.fillStyle = "#e0b020"; c.fillRect(MAST - 4, JIBY, 8, GROUND - JIBY); for (let y = JIBY; y < GROUND; y += 8) { c.fillStyle = "#b08010"; c.fillRect(MAST - 4, y, 8, 1); }
      c.fillStyle = "#e0b020"; c.fillRect(10, JIBY - 4, 345, 5); c.fillStyle = "#555"; c.fillRect(10, JIBY - 8, 24, 8);
      c.fillStyle = "#333"; c.fillRect(tx - 5, JIBY + 1, 10, 4); c.strokeStyle = "#222"; c.beginPath(); c.moveTo(tx, JIBY + 5); c.lineTo(hk.x, hk.y); c.stroke(); c.fillStyle = "#c03a30"; c.fillRect(hk.x - 2, hk.y - 2, 5, 5);
      // Person
      c.fillStyle = "#e07a20"; c.fillRect(PERSON - 3, GROUND - 14, 6, 9); c.fillStyle = "#2a3444"; c.fillRect(PERSON - 3, GROUND - 5, 6, 5); c.fillStyle = "#f2f2ea"; c.fillRect(PERSON - 3, GROUND - 19, 6, 5);
      loads.forEach((l) => { c.fillStyle = l.col; c.fillRect(l.x, l.y - l.h, l.w, l.h); c.fillStyle = "#00000033"; c.fillRect(l.x, l.y - 3, l.w, 3); });
      hud.innerHTML = `Geliefert: <b>${delivered}/${loads.length}</b> · Zeit: ${Math.round(time)} s · Warnungen: ${warns} · ${msg}`;
    });
    const end = () => {
      stop(); document.removeEventListener("keydown", kd, true); document.removeEventListener("keyup", ku, true);
      const ratio = Math.max(0, Math.min(1, 1 - Math.max(0, time - 40) / 120 - warns * .25 - Math.min(.3, bumps / 300)));
      mb.append(h("div", { class: "fb " + (ratio > .6 ? "ok" : "no"), html: `<h3>Feierabend am Kran</h3><p>Zeit ${Math.round(time)} s, ${warns} Warnung(en) wegen Last über Personen.</p>${workPay("Kranführung", ratio)}<div class="merke"><b>Merke:</b> Kranführer brauchen eine Unterweisung und Beauftragung. Lasten nie über Personen führen, Pendeln vermeiden, Anschläger und Kranführer verständigen sich mit Handzeichen oder Funk.</div>` }));
      mf.innerHTML = ""; mf.append(h("button", { class: "btn pri", onclick: () => { close(); onDone && onDone(ratio); } }, "Fertig")); mb.scrollTop = 1e6;
    };
    mf.append(h("button", { class: "btn", onclick: () => { stop(); document.removeEventListener("keydown", kd, true); document.removeEventListener("keyup", ku, true); close(); } }, "Abbrechen"));
  } });
}

/* ================= Möbel-Editor ================= */
function openFurnEditor() {
  if (W.mode !== "scene" || W.room !== "wohnung") return;
  S.furn = S.furn || {}; S.stored = S.stored || [];
  const hs = $("#hotspots"); hs.innerHTML = ""; W.busy = true;
  const bar = h("div", { style: "position:absolute;left:50%;bottom:8px;transform:translateX(-50%);display:flex;gap:6px;flex-wrap:wrap;justify-content:center;background:#14161bee;border:1px solid var(--or);border-radius:10px;padding:6px 10px;z-index:3" });
  const draw = () => {
    G.drawRoom(sctx, "wohnung", S); hs.innerHTML = "";
    G.furnList(S).forEach((id) => {
      const F = G.FURN[id], [x, y] = G.furnPos(S, id);
      const el = h("div", { class: "hs", title: F.n, style: `left:${x / 3.2}%;top:${y / 1.8}%;width:${F.w / 3.2}%;height:${F.h / 1.8}%;border:2px dashed #f2a33a;cursor:move;touch-action:none` }, h("span", { class: "lbl" }, F.n.split(" (")[0]));
      let sx, sy, ox, oy;
      el.onpointerdown = (e) => { e.preventDefault(); el.setPointerCapture(e.pointerId); sx = e.clientX; sy = e.clientY; [ox, oy] = G.furnPos(S, id); };
      el.onpointermove = (e) => { if (sx == null) return; const r = $("#sceneCv").getBoundingClientRect(); let nx = ox + (e.clientX - sx) / r.width * 320, ny = oy + (e.clientY - sy) / r.height * 180;
        nx = Math.max(0, Math.min(320 - F.w, nx)); if (F.wall) ny = Math.max(6, Math.min(96 - F.h, ny)); else ny = Math.max(100 - F.h + 8, Math.min(178 - F.h, ny));
        S.furn[id] = [Math.round(nx), Math.round(ny)]; G.drawRoom(sctx, "wohnung", S); el.style.left = S.furn[id][0] / 3.2 + "%"; el.style.top = S.furn[id][1] / 1.8 + "%"; };
      el.onpointerup = () => { sx = null; draw(); };
      hs.append(el);
    });
    hs.append(bar);
  };
  const store = () => openModal({ title: "Möbel aufstellen / einlagern", size: "sm", body: (mb) => {
    const opt = ["teppich", "tv", "konsole", "sofa", "pflanze", "poster", "lampe", "regal", "neon", "trockenwand", "aquarium"].filter((k) => S.owned.includes(k));
    if (!opt.length) mb.append(h("p", { class: "dim" }, "Du hast noch keine zusätzlichen Möbel. Schau im Online-Shop (Handy/Laptop), im Baustoffhandel oder am Glücksrad."));
    opt.forEach((k) => { const st = S.stored.includes(k); mb.append(h("div", { class: "shop-it" }, h("b", {}, G.FURN[k].n), h("button", { class: "btn sm", onclick: (e) => { if (st) S.stored = S.stored.filter((x) => x !== k); else S.stored.push(k); e.target.closest(".mbox").querySelector(".x").click(); draw(); store(); } }, st ? "Aufstellen" : "Einlagern"))); });
  } });
  bar.append(h("b", { style: "color:var(--or);align-self:center;font-size:13px" }, "Einrichten: Möbel ziehen"), h("button", { class: "btn sm", onclick: store }, "Aufstellen / Einlagern"));
  if (S.owned.includes("farbe")) ["#d8cbb0", "#b8cfd8", "#cfe0c0", "#e8c8c0"].forEach((col) => bar.append(h("button", { class: "btn sm", style: `background:${col};width:28px`, title: "Wandfarbe", onclick: () => { S.flags.wallCol = col; draw(); } })));
  if (S.owned.includes("wandset") && !S.owned.includes("trockenwand")) bar.append(h("button", { class: "btn sm", onclick: () => trockenbauGame(() => { S.owned.push("trockenwand"); save(); draw(); }, true) }, "Raumteiler bauen"));
  bar.append(h("button", { class: "btn sm", onclick: () => { if (confirm("Alle Möbel auf die Ausgangsposition zurücksetzen?")) { S.furn = {}; draw(); } } }, "Zurücksetzen"), h("button", { class: "btn sm pri", onclick: () => { W.busy = false; save(); refreshScene(); } }, "Fertig"));
  draw();
}

/* ================= Raum-Aktionen ================= */
const EXTRA_SPOTS = {
  cafe: { theke: cafeOrder, tafel: () => say(null, "**Tafel:** Kaffee 2,80 € · Cappuccino 3,20 € · Kuchen 3,50 € · „Bauarbeiter-Frühstück“ 6,90 €. Darunter: *Minijob-Aushilfe gesucht – 603 € im Monat.*") },
  spielothek: { slots: slotGame, blackjack: blackjack, poker: videopoker, rad: wheelGame, pferde: horseGame, schutz: () => say(null, "**Spielerschutz:** Zutritt ab 18. Setz dir ein Limit und spiel nie mit Geld, das du für Miete oder Essen brauchst. Wer verlorenem Geld hinterherspielt, verliert meist noch mehr. Kostenlose, anonyme Hilfe: BIÖG-Beratungstelefon 0800 1 37 27 00 · check-dein-spiel.de") },
  baustoff: { regal: () => shopModal("baustoff", "Baustoffe Ortmann"), palette: () => say("ortmann", "Kalksandstein, Porenbeton, Ziegel, Gipskarton – alles da. Für Privatkunden gibt's das Trockenbau-Set für zu Hause."), theke: () => shopModal("baustoff", "Baustoffe Ortmann") },
  krankenhaus: { bett: () => say(null, "Ein frisch bezogenes Krankenbett. Hoffentlich brauchst du es nicht so bald wieder."), monitor: () => say(null, "Herzfrequenz 68. Alles im grünen Bereich."), fenster: () => say(null, "Blick auf den Landeplatz.") },
  baustelle: { mauer: () => mauerGame(), innen: () => trockenbauGame(), kran: () => kranGame() },
  wohnung: { sofa: async () => { S.hp = Math.min(100, (S.hp ?? 100) + 10); updHUD(); await say("lukas", "Kurz die Füße hochlegen … (Gesundheit +10)"); } },
};
