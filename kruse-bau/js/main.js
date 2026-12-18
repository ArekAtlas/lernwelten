/* Engelshove Bau – Hauptschleife: Stadt, Steuerung, Innenräume, Missionsfluss, Menüs */
"use strict";
const TS = G.TS;
const W = { cv: $("#world"), ctx: null, scale: 3, vw: 400, vh: 225, cam: { x: 0, y: 0 }, p: { x: 6.5 * TS, y: 9.6 * TS, dir: "down", frame: 0, ft: 0, moving: false }, keys: {}, target: null, mode: "title", room: null, busy: false, near: null, cars: [], peds: [], t: 0, saveT: 0 };
W.ctx = W.cv.getContext("2d");

/* ---------- Missionslogik ---------- */
const curCh = () => CHAPTERS[S.chapter];
const curStep = () => (S.done ? null : curCh()?.steps[S.step]);
function activateStep() { const st = curStep(); const k = `pre_${S.chapter}_${S.step}`; if (st && st.pre && !S.flags[k]) { st.pre(); S.flags[k] = true; } checkSides(); updTracker(); save(); }
function checkSides() { SIDE.forEach((s) => { if (sideAvailable(s) && !S.sideSeen[s.id]) { S.sideSeen[s.id] = true; sms(s.msg[0], s.msg[1]); } }); }
function goalLoc() { const st = curStep(); return st ? st.loc : null; }
function locOpen(loc) { return loc !== "br" || S.flags.brOpen; }

async function runStep() {
  const st = curStep(); if (!st || W.busy) return; W.busy = true;
  try { await st.run(); } catch (e) { console.error(e); }
  Dlg.close(); W.busy = false;
  S.step++; save();
  if (S.step >= curCh().steps.length) await chapterEnd(); else activateStep();
  refreshScene(); autoRun();
}
async function runSide(s) {
  if (W.busy) return; W.busy = true;
  try { await s.run(); } catch (e) { console.error(e); }
  Dlg.close(); W.busy = false; S.sideDone[s.id] = true;
  const pr = Math.round((maxXP(TASKS[{ s1: "s_tarif", s2: "s_pruefT", s3: "s_wahl", s4: "s_urlaub", s5: "s_ole", s6: "s_mia", s7: "s_jan", s8: "s_tim" }[s.id]]) || 100) * .5 / 10) * 10;
  money(pr, `Spielprämie Nebenmission „${s.title}“`, "sw");
  if (SIDE.every((x) => S.sideDone[x.id])) achieve("neben");
  save(); updTracker(); refreshScene();
}
const MONTH = [null,
  [[2180, "Monatsbilanz: Lohn (netto, vereinfachter Spielwert)", "sw"], [-1450, "Monatsbilanz: Miete, Essen, Handy, Versicherungen", "sw"]],
  [[2200, "Monatsbilanz: Lohn (netto, vereinfachter Spielwert)", "sw"], [-1480, "Monatsbilanz: Fixkosten", "sw"]],
  [[2258.6, "Lohn Juni 2026 (netto, alter Stundenlohn 21 €)", "lw"], [-1520, "Monatsbilanz: Fixkosten", "sw"]],
  [[2421.8, "Lohn Dezember 2026 (netto, 160 Std.)", "lw"], [-1520, "Monatsbilanz: Fixkosten", "sw"]],
  [[2421.8, "Lohn März 2027 (netto)", "lw"], [-1565, "Monatsbilanz: Fixkosten (Miete +45 €)", "sw"]],
  [[2421.8, "Lohn April 2027 (netto)", "lw"], [-1565, "Monatsbilanz: Fixkosten", "sw"]],
  [[2421.8, "Lohn Oktober 2027 (netto)", "lw"], [-1565, "Monatsbilanz: Fixkosten", "sw"]],
];
async function chapterEnd() {
  const ch = curCh(), i = S.chapter;
  await ch.end();
  const gained = S.xp - (S.flags["xp0_" + i] || 0);
  if (MONTH[i]) MONTH[i].forEach(([a, l, t]) => money(a, l, t));
  const pr = i ? Math.max(50, Math.round(gained * .6 / 10) * 10) : 0; if (pr) money(pr, `Spielprämie für ${ch.title.split(" – ")[0]}`, "sw");
  const ach = Object.entries(ACH).find(([k]) => ({ 1: "tarif", 2: "stimme", 3: "verhandlung", 4: "detektiv", 5: "steuerfuchs", 6: "paragraph", 7: "bewaehrung" })[i] === k);
  await infoCard(i === 0 ? "Prolog geschafft" : `${ch.title.split(" – ")[0]} abgeschlossen`, `<div class="chap"><h1 style="font-size:30px">${ch.title.split(" – ")[1]}</h1>${ach ? `<div class="ach"><svg viewBox="0 0 16 16"><path d="M8 1l2 4 4.5.6-3.3 3.1.8 4.5L8 11l-4 2.2.8-4.5L1.5 5.6 6 5z" fill="#c78bff"/></svg><div><b>${ach[1].n}</b><br><small>${ach[1].d}</small></div></div>` : ""}<p>XP in diesem Abschnitt: <b>${gained}</b>${pr ? ` · Spielprämie: <b>${eur(pr, 0)}</b>` : ""}</p><p class="small dim">Im Banking-App siehst du, welche Beträge Lernwerte aus den Arbeitsblättern sind und welche fiktive Spielbeträge.</p></div>`);
  if (i + 1 >= CHAPTERS.length) { S.done = true; save(); await finale(); return; }
  S.chapter = i + 1; S.step = 0; S.flags["xp0_" + S.chapter] = S.xp; save();
  await chapterCard(CHAPTERS[S.chapter], S.chapter); S.introShown[S.chapter] = true;
  activateStep();
}
async function finale() {
  await infoCard("Geschafft!", `<div class="chap"><div class="no">ENDE</div><h1>Know Your Worth</h1><p>Adem hat in vier Jahren gelernt, was er wert ist – und welche Rechte er hat. Aus dem unsicheren Gesellen ist der Kollege geworden, den alle fragen.</p><p>Die Stadt bleibt offen: Erledige Nebenmissionen, kaufe dir etwas von deinem Ersparten oder trainiere gezielt einzelne Themen.</p></div>`, "Zum Abschlussbericht");
  updTracker(); openReport(true);
}

/* ---------- Szenen ---------- */
const sctx = $("#sceneCv").getContext("2d");
function enterLoc(loc) {
  if (!locOpen(loc)) { toast("Das Betriebsratsbüro ist noch leer – es gibt (noch) keinen Betriebsrat."); return; }
  W.mode = "scene"; W.room = loc; $("#scene").hidden = false; $("#tracker").hidden = true; $("#prompt").hidden = true; $("#touch").hidden = true;
  $("#sceneTitle").textContent = G.ROOMS[loc].title; refreshScene(); save();
  if (loc === "spielothek" && !W.busy) { W.busy = true; casinoEnter().finally(() => { W.busy = false; refreshScene(); }); return; }
  autoRun();
}
function exitScene() { if (W.busy || modalOpen) return; if (W.room === "spielothek") casinoLeave(); W.mode = "world"; W.room = null; $("#scene").hidden = true; $("#tracker").hidden = false; if (IS_TOUCH) $("#touch").hidden = false; Dlg.close(); updTracker(); }
function autoRun() { const st = curStep(); if (W.mode === "scene" && st && st.loc === W.room && !st.at && !W.busy) setTimeout(runStep, 250); }
function sceneSpots(loc) {
  const R = G.ROOMS[loc], out = [];
  Object.entries(R.getSpots ? R.getSpots(S) : R.spots).forEach(([k, r]) => { if (k === "karton" && !S.flags.karton) return; out.push({ id: k, r, label: SPOTLABEL[loc + "." + k] || SPOTLABEL[k === "tisch" && loc === "igbau" ? "tisch2" : k] || k }); });
  (ROOMLOGIC[loc].people() || []).filter(Boolean).forEach(([id, slot]) => { const [x, y] = R.slots[slot]; out.push({ id, r: [x - 12, y - 48, 24, 50], label: CH[id].name.split(" ")[0] === "Herr" || CH[id].name.split(" ")[0] === "Frau" || CH[id].name.startsWith("Dr.") ? CH[id].name : CH[id].name.split(" ")[0], person: true, x, y }); });
  return out;
}
function refreshScene() {
  if (W.mode !== "scene") return; const loc = W.room;
  G.drawRoom(sctx, loc, S);
  const spots = sceneSpots(loc);
  spots.filter((s) => s.person).sort((a, b) => a.y - b.y).forEach((s) => G.person(sctx, s.x, s.y, s.id === "lukas" ? lukasLook() : CH[s.id].look));
  const hs = $("#hotspots"); hs.innerHTML = "";
  const st = curStep();
  spots.forEach((s) => {
    if (s.id === "lukas") return;
    const [x, y, w, hh] = s.r;
    const main = st && st.loc === loc && st.at === s.id, side = SIDE.find((q) => sideAvailable(q) && q.loc === loc && q.at === s.id);
    const b = h("button", { class: "hs", style: `left:${x / 3.2}%;top:${y / 1.8}%;width:${w / 3.2}%;height:${hh / 1.8}%`, "aria-label": s.label, onclick: () => clickSpot(loc, s.id) }, h("span", { class: "lbl" }, s.label));
    if (main) b.append(h("span", { class: "mark" }, "!")); else if (side) b.append(h("span", { class: "mark s" }, "?"));
    hs.append(b);
  });
  if (loc === "wohnung") hs.append(h("button", { class: "scene-edit", onclick: () => { if (!W.busy) openFurnEditor(); } }, "Einrichten"));
}
async function clickSpot(loc, id) {
  if (W.busy || modalOpen) return;
  const st = curStep();
  if (st && st.loc === loc && st.at === id) return runStep();
  const side = SIDE.find((q) => sideAvailable(q) && q.loc === loc && q.at === id); if (side) return runSide(side);
  W.busy = true; try { const ex = EXTRA_SPOTS[loc] && EXTRA_SPOTS[loc][id]; if (ex) await ex(); else await spotDefault(loc, id); } finally { Dlg.close(); W.busy = false; refreshScene(); }
}
async function spotDefault(loc, id) {
  if (CH[id]) {
    if (id === "meyer") return shopModal("autohaus", "Autohaus Meyer");
    if (id === "brinkmann") return shopModal("kleidung", "Mode Brinkmann");
    if (id === "okafor") { await say("okafor", smalltalk("okafor")); Dlg.close(); return new Promise((r) => openPhone("bank", r)); }
    if (id === "ortmann") { const c = await ask("ortmann", "Moin! Was darf's sein?", ["Werkzeug und Material ansehen", "Ein bisschen plaudern"]); Dlg.close(); if (c === 0) return shopModal("baustoff", "Baustoffe Ortmann"); }
    if (id === "nele") { const c = await ask("nele", "Hi! Bestellen oder quatschen?", ["Bestellen", "Quatschen"]); Dlg.close(); if (c === 0) return cafeOrder(); }
    if (id === "lukas") return say("lukas", "Zeit, die Wohnung schöner zu machen? Unten links: „Einrichten“.");
    return chat(id);
  }
  const board = async () => { const l = BOARD.filter(([c]) => S.chapter >= c); await say(null, "**Schwarzes Brett:** " + l[l.length - 1][1]); };
  const A = {
    wohnung: { bett: () => say("lukas", "Schlafen kann ich später. (Dein Spielstand wird übrigens automatisch gespeichert.)"), handy: () => new Promise((r) => openPhone(null, r)), tisch: () => S.docs.length ? docWait(S.docs.includes("vertrag") ? "vertrag" : S.docs[0]) : say("lukas", "Nur Krümel."), laptop: laptopMenu, karton: () => say("lukas", "Der Schuhkarton mit den Quittungen. Inzwischen ordentlich sortiert."), schrank: outfitModal, tuer: async () => exitScene(), tv: () => say("lukas", "Später. Erst die Arbeit.") },
    betriebshof: { brett: board, lkw: () => say(null, "Der Lkw von Engelshove Bau. Kran-Aufbau, 18 Tonnen.") },
    baustelle: { mischer: () => say(null, "Der Betonmischer rumpelt vor sich hin."), container: () => say(null, "Im Baucontainer hängen Bauzeitenplan und Sicherheitsunterweisung.") },
    buero: { akten: () => say(null, "Angebote, Rechnungen, Bauakten. Engelshoves halbes Leben in Ordnern."), kalender: () => new Promise((r) => openPhone("cal", r)), fenster: () => say(null, "Blick auf den Betriebshof.") },
    pause: { kaffee: () => say(null, "Kaffee: 50 Cent. Kasse des Vertrauens."), brett: board, spinde: () => say(null, "Die Spinde der Kolonne. Jans klemmt mal wieder.") },
    lohn: { ordner: () => say(null, "Lohnordner 2015 bis heute. Ordentlich beschriftet."), pc: () => say(null, "Das Lohnprogramm. Finger weg, wenn man nicht weiß, was man tut.") },
    igbau: { plakat: () => say(null, "**„Gemeinsam stark“** – Je mehr Mitglieder, desto stärker die Verhandlungsposition der Gewerkschaft."), flyer: () => say(null, "Infoflyer: Mitgliedschaft ist **freiwillig**. Mitglieder erhalten Beratung, Rechtsschutz und im Arbeitskampf Streikgeld."), tisch: () => say(null, "Am Verhandlungstisch werden Tarifrunden vorbereitet.") },
    br: { gesetz: async () => { giveDoc("gesetze"); return docWait("gesetze"); }, brett: board },
    finanzamt: { automat: () => say(null, "Sie haben die Nummer 148. Aktuell: 147."), info: () => say(null, "Tipp: Die Steuererklärung geht kostenlos online über ELSTER.") },
    gericht: { akten: () => say(null, "Die Akten des heutigen Kammertermins."), bank: () => say(null, "Verhandlungen am Arbeitsgericht sind in der Regel öffentlich.") },
    agentur: { terminal: () => say(null, "Arbeitsuchend melden – auch online möglich. Wichtig: rechtzeitig!"), flyer: () => say(null, "Flyer: Weiterbildung mit Bildungsgutschein, Berufsberatung, Arbeitslosengeld.") },
    bank: { atm: () => new Promise((r) => openPhone("bank", r)) },
    autohaus: { auto1: () => shopModal("autohaus", "Autohaus Meyer"), auto2: () => shopModal("autohaus", "Autohaus Meyer") },
    kleidung: { regal: () => shopModal("kleidung", "Mode Brinkmann"), spiegel: outfitModal },
  };
  const f = A[loc] && A[loc][id]; if (f) await f();
}
async function laptopMenu() {
  const c = await ask("lukas", "Was willst du am Laptop machen?", ["Online-Banking", "Online-Shop (Möbel, Smartphone)", "Wissensarchiv", "Nichts"]); Dlg.close();
  if (c < 3) await new Promise((r) => openPhone(["bank", "shop", "lex"][c], r));
}
function shopModal(where, title) {
  return new Promise((res) => openModal({ title, size: "sm", onClose: res, body: (mb, mf, close) => {
    const draw = () => {
      mb.innerHTML = `<p class="dim small">Kontostand: <b>${eur(S.money)}</b> · Preise sind fiktive Spielwerte. Gekauftes wird im Spiel sichtbar.</p>`;
      SHOP.filter((s) => s.where === where).forEach((it) => { const own = S.owned.includes(it.id); mb.append(h("div", { class: "shop-it" }, h("div", {}, h("b", {}, it.n), h("small", {}, it.d)), own ? h("span", { class: "good small" }, "gekauft") : h("button", { class: "btn sm" + (S.money >= it.p ? " pri" : ""), disabled: S.money < it.p, onclick: async () => { if (it.p >= 1000 && !(await confirmBox("Wirklich kaufen?", `${it.n} für ${eur(it.p, 0)}?`, "Kaufen"))) { shopModal(where, title).then(res); return; } buy(it); draw(); refreshScene(); } }, eur(it.p, 0)))); });
      if (where === "autohaus" && (S.owned.includes("auto1") || S.owned.includes("auto2"))) mb.append(h("p", { class: "small" }, "Tipp: In der Stadt mit der Taste C (oder dem Auto-Knopf) ein- und aussteigen."));
    };
    draw(); mf.append(h("button", { class: "btn", onclick: close }, "Fertig"));
  } }));
}
function outfitModal() {
  return new Promise((res) => openModal({ title: "Kleiderschrank", size: "sm", onClose: res, body: (mb, mf, close) => {
    const own = ["standard", ...Object.keys(OUTFITS).filter((k) => S.owned.includes("o_" + k))];
    own.forEach((k) => mb.append(h("button", { class: "opt" + (S.outfit === k ? " sel" : ""), style: "width:100%;margin-bottom:6px", onclick: () => { S.outfit = k; save(); close(); refreshScene(); toast("Outfit: " + OUTFITS[k].n); } }, h("i"), h("span", {}, OUTFITS[k].n))));
    if (own.length < 2) mb.append(h("p", { class: "small dim" }, "Weitere Outfits gibt es bei Mode Brinkmann."));
  } }));
}

/* ---------- Tracker ---------- */
function updTracker() {
  const tr = $("#tracker"); if (W.mode === "title") return;
  const st = curStep();
  const side = SIDE.filter(sideAvailable);
  tr.innerHTML = "";
  tr.append(h("button", { class: "tog", onclick: () => tr.classList.toggle("min") }, "▾"));
  const body = h("div", { class: "body" });
  if (st) body.append(h("h4", {}, curCh().title.split(" – ")[0] + " · Hauptmission"), h("div", { class: "mt" }, st.title), h("div", { class: "md" }, st.desc), h("div", { class: "go" }, "Ziel: " + G.LOCS[st.loc].name + " ", h("button", { class: "btn sm", onclick: () => openMap() }, "Karte")));
  else body.append(h("h4", {}, "Freies Spiel"), h("div", { class: "mt" }, "Alle Hauptmissionen geschafft!"), h("div", { class: "md" }, "Nebenmissionen, Einkaufen, Themen-Training im Menü."));
  if (side.length) { const sd = h("div", { class: "side" }, h("h4", {}, "Nebenmissionen")); side.forEach((s) => sd.append(h("div", { class: "si", onclick: () => openMap() }, s.title, h("small", {}, " · " + G.LOCS[s.loc].name)))); body.append(sd); }
  tr.append(body);
}

/* ---------- Stadt ---------- */
const IS_TOUCH = matchMedia("(pointer:coarse)").matches || "ontouchstart" in window;
function resize() {
  const s = Math.max(2, Math.min(5, Math.floor(Math.min(innerWidth / 380, innerHeight / 230))));
  W.scale = s; W.vw = Math.ceil(innerWidth / s); W.vh = Math.ceil(innerHeight / s);
  W.cv.width = W.vw; W.cv.height = W.vh; W.ctx.imageSmoothingEnabled = false;
}
addEventListener("resize", resize);
const solidAt = (px, py) => { const x = Math.floor(px / TS), y = Math.floor(py / TS); if (x < 0 || y < 0 || x >= G.MW || y >= G.MH) return true; return G.solid[y * G.MW + x] === 1; };
const blocked = (x, y) => solidAt(x - 4, y - 3) || solidAt(x + 4, y - 3) || solidAt(x - 4, y) || solidAt(x + 4, y);
function initAmbient() {
  W.cars = []; const r = G.rng(3); const cols = ["#c03a30", "#2a5aa0", "#d8d8d8", "#2a2a2e", "#e0b020", "#3a7a4a", "#8a8a90"];
  G.HR.forEach((row) => { W.cars.push({ x: r() * G.MW * TS, y: row * TS + 3, dx: 1, v: 38 + r() * 20, c: cols[Math.floor(r() * 7)], ax: "h" }); W.cars.push({ x: r() * G.MW * TS, y: (row + 1) * TS + 3, dx: -1, v: 38 + r() * 20, c: cols[Math.floor(r() * 7)], ax: "h" }); });
  G.VR.forEach((col) => { W.cars.push({ x: (col + 1) * TS + 3, y: r() * G.MH * TS, dy: 1, v: 35 + r() * 20, c: cols[Math.floor(r() * 7)], ax: "v" }); W.cars.push({ x: col * TS + 3, y: r() * G.MH * TS, dy: -1, v: 35 + r() * 20, c: cols[Math.floor(r() * 7)], ax: "v" }); });
  W.peds = [];
  const looks = [{ topC: "#7a3a5a", hair: "#2a1a10" }, { topC: "#3a6a8a", hair: "#c8a060" }, { topC: "#5a5a3a", hair: "#4a3020" }, { topC: "#8a6a2a", hair: "#1a1a1a" }, { topC: "#3a3a4a", hair: "#8a8a8a" }];
  [[13, 2, 0, 1], [16, 30, 0, -1], [40, 5, 0, 1], [3, 10, 1, 0], [45, 26, -1, 0], [56, 20, 0, 1], [71, 30, 0, 1], [80, 26, 1, 0], [60, 44, -1, 0], [37, 50, 0, 1], [74, 6, 0, 1], [90, 10, -1, 0]].forEach(([x, y, dx, dy], i) => W.peds.push({ x: x * TS + 8, y: y * TS + 12, dx, dy, look: Object.assign({ skin: ["#e0b090", "#c48e6e", "#f0caa8", "#8a5a3a"][i % 4] }, looks[i % 5], CH["ped" + (i % 6)] ? { skin: CH["ped" + (i % 6)].look.skin, hair: CH["ped" + (i % 6)].look.hair, topC: CH["ped" + (i % 6)].look.topC } : {}), f: 0 }));
}
function update(dt) {
  const p = W.p; const k = W.keys;
  let vx = (k.right ? 1 : 0) - (k.left ? 1 : 0), vy = (k.down ? 1 : 0) - (k.up ? 1 : 0);
  if (!vx && !vy && W.target) { const dx = W.target.x - p.x, dy = W.target.y - p.y; if (Math.hypot(dx, dy) < 3) W.target = null; else { vx = Math.abs(dx) > 2 ? Math.sign(dx) : 0; vy = Math.abs(dy) > 2 ? Math.sign(dy) : 0; } }
  const ride = curRide();
  const sp = (ride === "car" ? 150 : ride === "roller" ? 112 : 72) * dt;
  p.moving = !!(vx || vy);
  if (p.moving && !W.busy && !modalOpen && $("#dialog").hidden) {
    if (vx && vy) { vx *= .7071; vy *= .7071; }
    const nx = p.x + vx * sp, ny = p.y + vy * sp; let moved = false;
    if (!blocked(nx, p.y)) { p.x = nx; moved = true; } if (!blocked(p.x, ny)) { p.y = ny; moved = true; }
    if (!moved && W.target) W.target = null;
    p.dir = Math.abs(vx) > Math.abs(vy) ? (vx > 0 ? "right" : "left") : (vy > 0 ? "down" : "up");
    p.ft += dt; if (p.ft > .14) { p.ft = 0; p.frame++; }
  } else p.moving = false;
  // Nähe zu Orten
  let near = null; Object.entries(G.LOCS).forEach(([id, L]) => { const cx = (L.trig[0] + .5) * TS, cy = (L.trig[1] + .6) * TS; if (Math.hypot(cx - p.x, cy - p.y) < 13) near = id; });
  let nped = null; if (!near && ride !== "car") W.peds.forEach((q, i) => { if (Math.hypot(q.x - p.x, q.y - p.y) < 16) nped = i; });
  if (near !== W.near || nped !== W.nearPed) { W.near = near; W.nearPed = nped; const pr = $("#prompt"); if (near) { pr.innerHTML = locOpen(near) ? `<b>${IS_TOUCH ? "Tippen" : "E"}</b> · ${G.LOCS[near].name} betreten` : `${G.LOCS[near].name} – noch geschlossen`; pr.hidden = false; } else if (nped != null) { pr.innerHTML = `<b>${IS_TOUCH ? "Tippen" : "E"}</b> · ${CH["ped" + (nped % PEDS.length)].name} ansprechen`; pr.hidden = false; } else pr.hidden = true; $("#tAct").textContent = near ? "Betreten" : nped != null ? "Ansprechen" : "Aktion"; }
  if (W.inv > 0) W.inv -= dt; if ((S.hp ?? 100) < 100 && S.hp > 0) { S.hp = Math.min(100, S.hp + .35 * dt); if (Math.random() < dt) updHUD(); }
  // Kamera
  W.cam.x = Math.max(0, Math.min(G.MW * TS - W.vw, p.x - W.vw / 2)); W.cam.y = Math.max(0, Math.min(G.MH * TS - W.vh, p.y - W.vh / 2));
  if (G.MW * TS < W.vw) W.cam.x = (G.MW * TS - W.vw) / 2; if (G.MH * TS < W.vh) W.cam.y = (G.MH * TS - W.vh) / 2;
  // Autos
  W.cars.forEach((c) => {
    const ahead = c.ax === "h" ? (Math.abs(p.y - (c.y + 5)) < 12 && (p.x - c.x) * c.dx > -4 && (p.x - c.x) * c.dx < 34) : (Math.abs(p.x - (c.x + 5)) < 12 && (p.y - c.y) * c.dy > -4 && (p.y - c.y) * c.dy < 38);
    if (ahead && (isZebra(p.x, p.y - 3) || ride === "car")) return;
    const cw = c.ax === "h" ? 18 : 10, chh = c.ax === "h" ? 10 : 18;
    if (!W.busy && W.mode === "world" && p.x + 4 > c.x && p.x - 4 < c.x + cw && p.y > c.y && p.y - 9 < c.y + chh && !(W.inv > 0)) hitByCar(c);
    if (c.ax === "h") { c.x += c.dx * c.v * dt; if (c.x > G.MW * TS + 20) c.x = -20; if (c.x < -20) c.x = G.MW * TS + 20; }
    else { c.y += c.dy * c.v * dt; if (c.y > G.MH * TS + 20) c.y = -20; if (c.y < -20) c.y = G.MH * TS + 20; }
  });
  W.peds.forEach((q, qi) => { if (W.busy && qi === W.nearPed) return; const nx = q.x + q.dx * 20 * dt, ny = q.y + q.dy * 20 * dt; const t = G.tiles[Math.floor(ny / TS) * G.MW + Math.floor(nx / TS)]; if (t !== 2 || blocked(nx, ny)) { q.dx *= -1; q.dy *= -1; } else { q.x = nx; q.y = ny; } q.f += dt; });
  W.saveT += dt; if (W.saveT > 6) { W.saveT = 0; S.pos = { x: p.x, y: p.y }; save(); }
}
function draw() {
  const c = W.ctx, cx = Math.round(W.cam.x), cy = Math.round(W.cam.y);
  c.fillStyle = "#14161b"; c.fillRect(0, 0, W.vw, W.vh);
  c.drawImage(G.MAPC, cx, cy, W.vw, W.vh, 0, 0, W.vw, W.vh);
  c.save(); c.translate(-cx, -cy);
  W.peds.forEach((q) => G.drawWalker(c, q.x, q.y, q.look, q.dy > 0 ? "down" : q.dy < 0 ? "up" : q.dx > 0 ? "right" : "left", Math.floor(q.f * 6), true));
  // Kollegen am Treffpunkt
  if (!S.done || true) { G.drawWalker(c, 25 * TS + 8, 22 * TS + 10, CH.jan.look, "down", 0, false); G.drawWalker(c, 29 * TS + 6, 22 * TS + 12, CH.emre.look, "left", 0, false); }
  W.cars.forEach((car) => G.drawCar(c, car.x, car.y, car.c, car.ax === "h" ? (car.dx > 0 ? "right" : "left") : (car.dy > 0 ? "down" : "up")));
  const carCol = S.owned.includes("auto2") ? "#b02a2a" : "#5a7a5a";
  if ((S.owned.includes("auto1") || S.owned.includes("auto2")) && curRide() !== "car") G.drawCar(c, 9 * TS + 3, 8 * TS + 6, carCol, "v");
  // Ziel-Markierung
  const gl = goalLoc(); const bob = Math.sin(W.t * 5) * 2;
  const mark = (loc, col) => { const L = G.LOCS[loc]; const mx = (L.trig[0] + .5) * TS, my = L.trig[1] * TS - 6 + bob; c.fillStyle = col; c.beginPath(); c.moveTo(mx - 5, my - 8); c.lineTo(mx + 5, my - 8); c.lineTo(mx, my); c.fill(); c.fillStyle = "#000"; c.fillRect(mx - 1, my - 7, 2, 3); };
  SIDE.filter(sideAvailable).forEach((s) => mark(s.loc, "#5b9ae0"));
  if (gl) mark(gl, "#f2a33a");
  // Spieler
  const p = W.p;
  const rd = curRide();
  if (rd === "car") { const v = p.dir === "up" || p.dir === "down"; G.drawCar(c, p.x - (v ? 5 : 9), p.y - (v ? 12 : 7), carCol, p.dir); }
  else if (!(W.inv > 0 && Math.floor(W.t * 12) % 2)) {
    if (rd === "roller") { const v = p.dir === "up" || p.dir === "down"; c.fillStyle = "#1a1a1a"; if (v) { c.fillRect(p.x - 1, p.y - 9, 3, 12); c.fillStyle = "#3fb6a8"; c.fillRect(p.x - 3, p.y - 10, 7, 2); } else { c.fillRect(p.x - 7, p.y - 1, 14, 3); c.fillStyle = "#3fb6a8"; c.fillRect(p.dir === "right" ? p.x + 5 : p.x - 7, p.y - 9, 2, 9); } }
    G.drawWalker(c, p.x, p.y - (rd === "roller" ? 1 : 0), lukasLook(), p.dir, rd === "roller" ? 0 : p.frame, rd === "roller" ? false : p.moving);
    if (rd === "roller") { c.fillStyle = "#f2f2ea"; c.fillRect(p.x - 3, p.y - 15, 7, 3); }
  }
  c.restore();
  // Pfeil zum Ziel am Rand
  if (gl) { const L = G.LOCS[gl]; const tx = (L.trig[0] + .5) * TS - cx, ty = L.trig[1] * TS - cy; if (tx < 0 || ty < 0 || tx > W.vw || ty > W.vh) { const ang = Math.atan2(ty - W.vh / 2, tx - W.vw / 2); const ex = W.vw / 2 + Math.cos(ang) * (W.vw / 2 - 14), ey = W.vh / 2 + Math.sin(ang) * (W.vh / 2 - 14); c.save(); c.translate(Math.max(12, Math.min(W.vw - 12, ex)), Math.max(40, Math.min(W.vh - 12, ey))); c.rotate(ang); c.fillStyle = "#f2a33a"; c.beginPath(); c.moveTo(8, 0); c.lineTo(-6, -6); c.lineTo(-6, 6); c.fill(); c.restore(); } }
}
let last = performance.now();
function loop(now) {
  const dt = Math.min(.05, (now - last) / 1000); last = now; W.t += dt;
  if (W.mode === "world") { update(dt); draw(); }
  else if (W.mode === "title") titleFrame(dt);
  requestAnimationFrame(loop);
}

/* ---------- Eingabe ---------- */
const KEYMAP = { ArrowUp: "up", KeyW: "up", ArrowDown: "down", KeyS: "down", ArrowLeft: "left", KeyA: "left", ArrowRight: "right", KeyD: "right" };
addEventListener("keydown", (e) => {
  if (e.target.matches("input,textarea,select")) return;
  const uiOpen = modalOpen || !$("#phone").hidden || !$("#dialog").hidden;
  if (KEYMAP[e.code] && W.mode === "world" && !uiOpen) { W.keys[KEYMAP[e.code]] = true; W.target = null; e.preventDefault(); return; }
  if (uiOpen || W.busy) return;
  if (e.key === "Escape") { if (W.mode === "scene") exitScene(); else if (W.mode === "world") openMenu(); return; }
  if (W.mode === "title") return;
  if (["KeyE", "Enter", "Space"].includes(e.code) && W.mode === "world" && W.near) { e.preventDefault(); enterLoc(W.near); }
  else if (["KeyE", "Enter", "Space"].includes(e.code) && W.mode === "world" && W.nearPed != null) { e.preventDefault(); talkPed(); }
  else if (e.code === "KeyR" && W.mode === "world") toggleRoller();
  else if (e.code === "KeyM") openMap();
  else if (e.code === "KeyP") openPhone();
  else if (e.code === "KeyI") openDocs();
  else if (e.code === "KeyC" && W.mode === "world") toggleCar();
});
addEventListener("keyup", (e) => { if (KEYMAP[e.code]) W.keys[KEYMAP[e.code]] = false; });
addEventListener("blur", () => { W.keys = {}; });
W.cv.addEventListener("pointerdown", (e) => { if (W.mode !== "world" || W.busy) return; const x = e.clientX / W.scale + W.cam.x, y = e.clientY / W.scale + W.cam.y; const L = Object.entries(G.LOCS).find(([id, l]) => Math.hypot((l.trig[0] + .5) * TS - x, (l.trig[1] + .6) * TS - y) < 14); if (L && W.near === L[0]) { enterLoc(L[0]); return; } W.target = { x, y }; });
function toggleCar() { if (!(S.owned.includes("auto1") || S.owned.includes("auto2"))) { toast("Du hast noch kein Auto – schau mal im Autohaus vorbei."); return; } S.ride = curRide() === "car" ? "walk" : "car"; S.driving = S.ride === "car"; toast(S.ride === "car" ? "Eingestiegen – Gas geben!" : "Ausgestiegen."); updCarBtn(); }
function updCarBtn() { $("#tCar").hidden = !(S.owned.includes("auto1") || S.owned.includes("auto2")); $("#tRoller").hidden = !S.owned.includes("roller"); }
function curRide() { if (S.ride) return S.ride; return S.driving ? "car" : "walk"; }
function toggleRoller() { if (!S.owned.includes("roller")) { toast("Einen E-Roller gibt es im Autohaus."); return; } S.ride = curRide() === "roller" ? "walk" : "roller"; S.driving = false; toast(S.ride === "roller" ? "Auf den E-Roller – Helm auf!" : "Abgestiegen."); updCarBtn(); }
function isZebra(x, y) { const tx = Math.floor(x / TS), ty = Math.floor(y / TS); return (G.HR.some((r) => ty === r || ty === r + 1) && G.VR.some((c) => tx === c - 1 || tx === c + 2)) || (G.VR.some((c) => tx === c || tx === c + 1) && G.HR.some((r) => ty === r - 1 || ty === r + 2)); }
function hitByCar(c) {
  const ride = curRide(); const dmg = ride === "roller" ? 40 : 34; W.inv = 1.8; W.keys = {}; W.target = null;
  S.hp = Math.max(0, (S.hp ?? 100) - dmg); updHUD(); beep("no");
  const cv = $("#world"); cv.classList.remove("hurt"); void cv.offsetWidth; cv.classList.add("hurt");
  const p = W.p; const push = (dx, dy) => { for (let k = 22; k > 0; k -= 2) { if (!blocked(p.x + dx * k, p.y + dy * k)) { p.x += dx * k; p.y += dy * k; return; } } };
  if (c.ax === "h") push(0, p.y < c.y + 5 ? -1 : 1); else push(p.x < c.x + 5 ? -1 : 1, 0);
  if (S.hp <= 0) { knockout(ride === "roller" ? "mit dem E-Roller von einem Auto erfasst" : "von einem Auto erfasst"); return; }
  toast(`Autsch! Von einem Auto erfasst (−${dmg} Gesundheit).<small>Nur am Zebrastreifen halten die Autos an.</small>`, "", 4000);
}
async function talkPed() { if (W.busy) return; W.busy = true; W.keys = {}; try { await pedTalk(W.nearPed % PEDS.length); } finally { W.busy = false; } }
$("#tRoller").onclick = toggleRoller;
$$(".dpad button").forEach((b) => { const k = b.dataset.k; const on = (e) => { e.preventDefault(); W.keys[k] = true; W.target = null; }, off = (e) => { e.preventDefault(); W.keys[k] = false; }; b.addEventListener("pointerdown", on); b.addEventListener("pointerup", off); b.addEventListener("pointerleave", off); b.addEventListener("pointercancel", off); });
$("#tAct").onclick = () => { if (W.near) enterLoc(W.near); else if (W.nearPed != null) talkPed(); };
$("#tCar").onclick = toggleCar;
$("#prompt").onclick = () => { if (W.near) enterLoc(W.near); else if (W.nearPed != null) talkPed(); };
$("#sceneExit").onclick = exitScene;
$("#bPhone").onclick = () => openPhone(); $("#bDocs").onclick = () => openDocs(); $("#bMap").onclick = () => openMap(); $("#bMenu").onclick = () => openMenu();

/* ---------- Karte ---------- */
function openMap() {
  openModal({ title: "Stadtkarte", size: "", foot: false, body: (mb, mf, close) => {
    mb.append(h("p", { class: "small dim", style: "margin:0 0 8px" }, "Klicke auf einen Ort, um direkt dorthin zu gehen. Orange = Hauptmission, blau = Nebenmission."));
    const wrap = h("div", { class: "mapwrap" }); const cv = h("canvas", { width: G.MW * TS / 2, height: G.MH * TS / 2 }); const c = cv.getContext("2d"); c.imageSmoothingEnabled = false; c.drawImage(G.MAPC, 0, 0, cv.width, cv.height); wrap.append(cv);
    const gl = goalLoc(); const sl = SIDE.filter(sideAvailable).map((s) => s.loc);
    const seen = {};
    Object.entries(G.LOCS).forEach(([id, L]) => {
      const lx = (L.trig[0] + .5) / G.MW * 100, ly = (L.trig[1]) / G.MH * 100; const off = (seen[L.trig[1]] = (seen[L.trig[1]] || 0) + 1);
      const b = h("button", { class: "pin" + (id === gl ? " goal" : "") + (!locOpen(id) ? " lock" : ""), style: `left:${lx}%;top:${ly + (["buero", "pause"].includes(id) ? -2.5 : ["lohn", "br"].includes(id) ? 2.5 : id === "betriebshof" ? 4 : 0)}%;${sl.includes(id) && id !== gl ? "border-color:var(--blu);color:#9cc4f0" : ""}`, onclick: () => { if (!locOpen(id)) { toast("Noch geschlossen."); return; } W.p.x = (L.trig[0] + .5) * TS; W.p.y = (L.trig[1] + .7) * TS; W.target = null; close(); if (W.mode === "scene") { W.mode = "world"; $("#scene").hidden = true; } setTimeout(() => enterLoc(id), 60); } }, ({ buero: "Büro", lohn: "Lohn", pause: "Pause", br: "BR", betriebshof: "Betriebshof" })[id] || L.name.replace("Engelshove Bau – ", ""));
      wrap.append(b);
    });
    if (W.mode === "world" || W.mode === "scene") wrap.append(h("div", { class: "me", style: `left:${W.p.x / (G.MW * TS) * 100}%;top:${W.p.y / (G.MH * TS) * 100}%` }));
    mb.append(wrap);
  } });
}

/* ---------- Menü ---------- */
function openMenu() {
  openModal({ title: "Menü", size: "sm", foot: false, body: (mb, mf, close) => {
    const B = (t, f, cls = "") => mb.append(h("button", { class: "btn " + cls, style: "width:100%;margin-bottom:7px;text-align:left", onclick: () => { close(); f(); } }, t));
    B("Weiterspielen", () => { }, "pri");
    B("Zwischenstand & Auswertung", () => openReport(S.done));
    B("Themen-Training (gezielt wiederholen)", () => openModal({ title: "Themen-Training", size: "sm", body: (m2, f2, c2) => Object.entries(TOPICS).forEach(([k, n]) => m2.append(h("button", { class: "btn", style: "width:100%;margin-bottom:6px;text-align:left", onclick: () => { c2(); openTraining(k); } }, h("span", { class: "chip " + k }, k), " " + n))) }));
    B("Wissensarchiv", openLex); B("Akten & Dokumente", () => openDocs());
    B("Steuerung & Hilfe", openHelp);
    B(`Ton: ${S.sound ? "an" : "aus"} (umschalten)`, () => { S.sound = !S.sound; save(); toast("Ton " + (S.sound ? "an" : "aus")); beep("ok"); });
    B("Für Lehrkräfte: Inhalte & fachliche Hinweise", openTeacher);
    B("Zum Titelbildschirm", () => { save(); showTitle(); });
    B("Spielstand zurücksetzen …", async () => { if (await confirmBox("Spielstand löschen?", "Dein gesamter Fortschritt auf diesem Gerät wird gelöscht. Das kann nicht rückgängig gemacht werden.", "Ja, löschen")) { try { localStorage.removeItem(SAVE_KEY); } catch (e) { } location.reload(); } });
  } });
}
function openHelp() {
  infoCard("Steuerung & Hilfe", `<table class="tbl"><tr><th>Aktion</th><th>Tastatur</th><th>Maus / Touch</th></tr>
  <tr><td>Laufen</td><td>Pfeiltasten oder WASD</td><td>auf die Karte klicken/tippen · Steuerkreuz</td></tr>
  <tr><td>Gebäude betreten</td><td>E, Enter oder Leertaste</td><td>Hinweis unten antippen</td></tr>
  <tr><td>Stadtkarte / Schnellreise</td><td>M</td><td>„Karte“ oben rechts</td></tr>
  <tr><td>Smartphone (Nachrichten, Bank, Rechner, Wissen …)</td><td>P</td><td>„Handy“</td></tr>
  <tr><td>Akten & Dokumente</td><td>I</td><td>„Akten“</td></tr>
  <tr><td>Auto ein-/aussteigen (wenn gekauft)</td><td>C</td><td>„Auto“</td></tr>
  <tr><td>E-Roller auf-/absteigen (wenn gekauft)</td><td>R</td><td>„Roller“</td></tr>
  <tr><td>Passanten ansprechen</td><td>E in der Nähe</td><td>„Ansprechen“</td></tr>
  <tr><td>Raum verlassen / Menü</td><td>Esc</td><td>„Verlassen“ / „Menü“</td></tr></table>
  <p><b>Missionen:</b> Der orange Pfeil zeigt dein nächstes Ziel, in Räumen markiert ein orangefarbenes <b>!</b> die Person oder den Gegenstand. Blaue <b>?</b> sind freiwillige Nebenmissionen.</p>
  <p><b>Aufgaben:</b> Du kannst beliebig oft prüfen. Beim ersten Versuch gibt es volle XP, danach weniger. Hinweise geben zuerst nur einen Denkanstoß. Rechner und Wissensarchiv sind jederzeit erlaubt und kosten nichts. Zahlen kannst du mit Komma eingeben (z. B. 342,24).</p>
  <p><b>Gesundheit:</b> Autos halten nur an <b>Zebrastreifen</b>. Wer angefahren wird, verliert Gesundheit – bei null wacht Adem im Krankenhaus auf. Kaffee im Café und das Sofa zu Hause helfen.</p>
  <p><b>Wohnung:</b> In der Wohnung unten links auf „Einrichten“ – Möbel verschieben, einlagern, Wand streichen, Raumteiler bauen.</p>
  <p><b>Speichern:</b> automatisch, nur auf diesem Gerät. Spielzeit insgesamt ca. 2,5–4 Stunden – du kannst jederzeit aufhören und später weitermachen.</p>`, "Alles klar");
}
function openTeacher() {
  const rows = [
    ["1 Tarifrecht", "Gewerkschaft (Aufgaben, freiwillige Mitgliedschaft), Arbeitgeberverband, Tarifvertragsparteien, Vorteile für beide Seiten, Tarifautonomie, Mindeststandards, Verbindlichkeit, Inhalte/Arten, Tarifbindung, AVE, Bezugnahme, übertariflich/unter Tarif, Ablauf, Schlichtung, Warnstreik, Streik-Voraussetzungen, Friedenspflicht, Nicht-Mitglieder, Streikgeld, Aussperrung, Einigung; alle 8 Prüfungsaufgaben", "Prolog, Kap. 1 (11 Aufgaben inkl. Tarif-Check, Verhandlungstisch), Kap. 7 Fälle 1–4, Nebenmissionen s1/s2"],
    ["2 Betriebsrat", "Funktion, BetrVG, 5/3-Regel, Größe (Staffel bis 1.000), aktives/passives Wahlrecht, 16/18 Jahre, 6 Monate, Azubis, Leiharbeit, Ehrenamt, Entgeltfortzahlung, Kosten, Kündigungsschutz, Freistellung, Mitbestimmung (Arbeitszeit, Überstunden/Samstage, Urlaub, Überwachung, Gesundheit, Lohngestaltung), personelle Beteiligung, Anhörung vs. Zustimmung, unternehmerische Entscheidungen, BR vs. Gewerkschaft, Zusammenarbeit, Einigungsstelle, JAV, Akten A–E, Arbeitsaufträge 1–14, Prüfungsfragen", "Kap. 2 (11 Aufgaben inkl. Wählerliste, „Wer entscheidet?“, Großauftrag), Kap. 7 Fälle 5–8, 23, Nebenmissionen s3/s4"],
    ["3 Lohn & Gehalt (1)", "Lohnfaktoren, Vorbereitung, Rollenkarten (Forderung, Schmerzgrenze, Argumente, Gegenargumente), Tipps aus den Videos, Verhandlung, 21 → 23 €, Monatslohn bei 160 Std., „320 € mehr?“, Brutto → Netto, Abzug-oder-nicht-Tabelle", "Kap. 3"],
    ["3 Lohn & Gehalt (2)", "Musterabrechnung 2.421,80 €, Abkürzungen, Prozentsatz, Unfallversicherung, Steuern vs. SV, 5 Zweige, Zuordnungsfälle, Beitragssätze 2026, PV-Zuschlag, PV mit Kind, KiSt 9 %, Steuersumme, Netto ohne KiSt, alt/neu-Vergleich (163,20 €, 51 %, 1.958,40 €), Jans AV-Fehler (47,84 €, 574,08 €), Nachricht an die Lohnbuchhaltung", "Kap. 4"],
    ["3 Vertiefung", "Stundenzettel (174 Std., 14 Überstunden, 4.082,50 €), Dezember-Abrechnung (2.605,96 €), Überstunden vs. Erhöhung (Progression), AG-Anteile (778,32 €, 4.458,32 €, 54,3/10,3/35,4 %), BG BAU, Lohn vs. Gehalt (Mia 20 €/h), Fehlerjagd Emre (3 Fehler, 2.900,92 €, 50,62 €), Kopfdaten, Schnellchecks, Steuerklassen III/V; Boss-Level als Transfer (Kap. 7, Nebenmissionen)", "Kap. 3/4, Kap. 7 Fälle 11–14, Nebenmissionen s5/s6"],
    ["4 Einkommensteuer", "Mythos/Fakt, Lohnsteuer als Vorauszahlung, Lohnsteuerbescheinigung (42.240 €, 4.970,40 €, 21,75 %), Entfernungspauschale 0,38 € (1.755,60 €/718,20 €), 12 Belege, WK 2.452,90 €, Pauschbetrag 1.230 €, Erstattung 386,56 € (31,6 ct/€), Jans 800 €, Anlage N, Bescheid-Fehler (0,30 €), Einspruch, Frist, ELSTER, Sonderausgaben, Hilfe/Kosten", "Kap. 5, Kap. 7 Fälle 15–17, Nebenmission s7"],
    ["5 Arbeitsrecht", "Schriftform (§ 623), Probezeit 2 Wochen, Grundfrist, verlängerte Fristen (Tabelle), AN- vs. AG-Kündigung, abweichende Regelungen, KSchG (6 Monate, > 10 AN), 3 Kündigungsgründe, Abmahnung (3 Bausteine, Entwürfe A–C, Gegenwehr), fristlos (§ 626), BR-Anhörung, Klagefrist 3 Wochen und Folgen, Arbeitsuchendmeldung (3 Tage/3 Monate), Zeugnis, Resturlaub, Prüfungs-Check 1–4", "Kap. 6, Kap. 7 Fälle 18–22, 24, Nebenmission s8"],
  ];
  const notes = [
    "<b>Namen:</b> Im Spiel heißt der Protagonist <b>Adem</b> Rotermund (Arbeitsblätter: Lukas), der Chef <b>Herr Engelshove</b> und der Betrieb <b>Engelshove Bau</b> (Arbeitsblätter: Kruse). Alle Zahlen und Fälle sind unverändert.",
    "<b>Tarifrecht, Prüfungsaufgabe 7 (Urabstimmung):</b> Die Urabstimmung ist keine gesetzliche Voraussetzung eines rechtmäßigen Streiks, sondern in den Gewerkschaftssatzungen geregelt; Warnstreiks finden ohne Urabstimmung statt. Im Spiel wird Antwort C als erwartete Prüfungsantwort gewertet und diese Einschränkung erklärt.",
    "<b>Tarifrecht, Fallannahme:</b> Dass „der Tarifvertrag“ nicht allgemeinverbindlich ist, ist eine Fallannahme. Im Bauhauptgewerbe sind einzelne Tarifverträge (z. B. Sozialkassenverfahren, Rahmentarif) tatsächlich für allgemeinverbindlich erklärt; den Lohntarif behandelt das Spiel wie im Arbeitsblatt als nicht allgemeinverbindlich.",
    "<b>Arten von Tarifverträgen:</b> Das Arbeitsblatt nennt Inhalte, aber keine Arten. Ergänzt wurden Entgelt-, Rahmen- und Manteltarifvertrag sowie Flächen- vs. Haustarifvertrag (Auftrag „Inhalte und Arten“).",
    "<b>Lohn & Gehalt – Zeitlinie:</b> Laut Lohnsteuerbescheinigung gilt 23 € ab Juli 2026, die Musterabrechnung „mit dem neuen Stundenlohn“ ist aber vom November 2026. Im Spiel wird daher erzählt, dass Adem im November zum ersten Mal genau hinschaut.",
    "<b>Vertiefung, Aufgabe 2:</b> „Jans Daten sind dieselben wie bei Adem (… 25 Jahre)“ – Adem ist 24, Jan 25. Ohne Auswirkung (beide über 23).",
    "<b>Lohnsteuer-Musterwerte (340/420/540 €):</b> vereinfachte Vorgaben. Echte Lohnsteuer für 3.680 € in Klasse I liegt etwas höher; die Vertiefung weist selbst darauf hin. Die Sozialversicherungssätze 2026 (KV 14,6 % + Ø-Zusatzbeitrag 2,9 %, RV 18,6 %, AV 2,6 %, PV 3,6 % + 0,6 %) entsprechen dem geltenden Recht.",
    "<b>Einkommensteuer:</b> Die Entfernungspauschale von 0,38 € ab dem 1. km ist seit 2026 geltendes Recht (Steueränderungsgesetz 2025), nicht nur Unterrichtsmodell. Der Grenzsteuersatz von 29 % ist ein vereinfachtes Modell. Der Bescheid-Fehler (0,30 €) entspricht dem bis 2025 gültigen Satz für die ersten 20 km.",
    "<b>Einspruchsfrist:</b> Seit 2025 gilt eine Bekanntgabefiktion von vier Tagen (§ 122 AO). Bescheid vom 18.03.2027 → Bekanntgabe 22.03.2027 → Fristende 22.04.2027.",
    "<b>Arbeitsrecht – Betriebsrat in der Probezeit:</b> Auch vor einer Probezeitkündigung ist ein vorhandener Betriebsrat anzuhören (§ 102 BetrVG). Das Arbeitsblatt erwähnt das an dieser Stelle nicht; im Spiel ist die Anhörung erfolgt.",
    "<b>Betriebsrat – Ergänzungen:</b> JAV-Voraussetzung (mind. fünf Beschäftigte unter 18 bzw. Azubis unter 25, Betriebsrat vorhanden) und fehlende Wählbarkeit von Leiharbeitnehmern im Einsatzbetrieb (§ 14 AÜG) wurden ergänzt. Der Name „Mehmet, 34, seit 2 Monaten“ aus dem JAV-Blatt wurde zu „Kai“, weil Mehmet im Spiel schon länger im Betrieb ist; „Ben“ aus dem Tarif-Fall heißt „Bernd“.",
    "<b>Abmahnung:</b> Eine Abmahnung braucht keine Schriftform, sollte aber aus Beweisgründen schriftlich sein. Entwurf A wird als „keine Beschreibung, keine Rüge, keine Warnung“ gewertet.",
    "<b>Spielothek:</b> gespielt wird nur mit fiktivem Spielgeld. Jedes Spiel zeigt seine Auszahlungsquote sowie die Bilanz des Tages und insgesamt; beim Betreten wird ein freiwilliges Verlustlimit angeboten, alle 15 Runden kommt ein Realitätscheck. Hinweis auf die Altersgrenze 18 und das BIÖG-Beratungstelefon (0800 1 37 27 00, check-dein-spiel.de). Gut als Gesprächsanlass zu Glücksspiel und Umgang mit Geld.",
    "<b>Krankenhaus:</b> Nach einem Verkehrsunfall fragt die Ärztin, wer zahlt: Wegeunfall auf dem direkten Weg zur Arbeit → gesetzliche Unfallversicherung (keine Zuzahlung), privat → Krankenversicherung (10 € Zuzahlung je Krankenhaustag für Erwachsene). Bau-Minispiele vermitteln Läuferverband, 62,5-cm-Ständerraster, Plattenstoß auf Profil, Schraubabstand ≤ 25 cm und Kransicherheit.",
    "<b>Ränge</b> (Geselle bis Baulöwe) sind Spielauszeichnungen, keine Berufsqualifikationen. Geldbeträge in der Bank-App sind als „Lernwert“ (aus den Arbeitsblättern) oder „Spiel“ (fiktiv) gekennzeichnet.",
  ];
  openModal({ title: "Für Lehrkräfte", size: "", body: (mb) => {
    mb.innerHTML = `<p>Das Spiel deckt alle Inhalte der acht hochgeladenen Arbeitsblätter ab. Daten werden nur lokal im Browser gespeichert (keine Registrierung, keine Übertragung). Der Abschlussbericht lässt sich drucken oder als Datei speichern.</p>
    <h3 style="color:var(--or)">Inhaltsmatrix</h3><table class="tbl"><tr><th>Arbeitsblatt</th><th>Inhalte</th><th>Im Spiel</th></tr>${rows.map((r) => `<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}</table>
    <h3 style="color:var(--or)">Fachliche Hinweise und Abweichungen</h3><ul>${notes.map((n) => `<li style="margin-bottom:6px">${n}</li>`).join("")}</ul>
    <p class="small dim">Aufgaben insgesamt: ${Object.keys(TASKS).length} (davon ${Object.values(TASKS).filter((t) => t.side).length} in Nebenmissionen). Maximal ${fmt(Object.values(TASKS).filter((t) => !t.side).reduce((s, t) => s + maxXP(t), 0), 0)} XP in Hauptmissionen, ${fmt(Object.values(TASKS).filter((t) => t.side).reduce((s, t) => s + maxXP(t), 0), 0)} XP in Nebenmissionen – der Rang „Baulöwe“ (6.000 XP) erfordert sehr gute Hauptmissionen plus Nebenmissionen.</p>`;
  } });
}

/* ---------- Titel ---------- */
const tctx = $("#titleCv").getContext("2d"); let tX = 0;
function titleFrame(dt) { if (!G.MAPC) return; tX += dt * 14; const mx = G.MW * TS - 320; const x = (Math.sin(tX / 120) * .5 + .5) * mx; tctx.imageSmoothingEnabled = false; tctx.drawImage(G.MAPC, x, 150, 320, 180, 0, 0, 320, 180); }
function showTitle() {
  W.mode = "title"; ["#hud", "#tracker", "#prompt", "#touch", "#scene"].forEach((s) => $(s).hidden = true); $("#title").hidden = false;
  const b = $("#titleBtns"); b.innerHTML = "";
  const has = hasSave();
  if (has) b.append(h("button", { class: "btn pri", onclick: continueGame }, "Weiterspielen"));
  b.append(h("button", { class: "btn" + (has ? "" : " pri"), onclick: async () => { if (has && !(await confirmBox("Neues Spiel?", "Der vorhandene Spielstand auf diesem Gerät wird überschrieben.", "Neu starten"))) return; newGame(); } }, "Neues Spiel"));
  b.append(h("button", { class: "btn", onclick: openHelp }, "Steuerung & Hilfe"), h("button", { class: "btn", onclick: openTeacher }, "Für Lehrkräfte"));
  b.append(h("a", { class: "btn ghost", href: "/lernwelten/#wirtschaft", style: "text-decoration:none;min-width:280px" }, "Zur Lerngalaxie"));
  b.append(h("button", { class: "btn ghost", onclick: () => { S.sound = !S.sound; beep("ok"); toast("Ton " + (S.sound ? "an" : "aus")); } }, "Ton an/aus"));
}
function startUI() {
  $("#title").hidden = true; $("#hud").hidden = false; $("#tracker").hidden = false; if (IS_TOUCH) $("#touch").hidden = false;
  W.mode = "world"; updHUD(); updTracker(); updCarBtn();
}
async function newGame() {
  const snd = S.sound; S = freshState(); S.sound = snd; S.started = true; S.money = 640; S.tx = [{ a: 640, l: "Kontostand (Startguthaben, Spielwert)", tag: "sw", d: S.date }];
  S.flags.xp0_0 = 0; save(); startUI();
  await chapterCard(CHAPTERS[0], 0); S.introShown[0] = true;
  W.p.x = 6.5 * TS; W.p.y = 9.6 * TS; enterLoc("wohnung");
}
async function continueGame() {
  load(); startUI();
  if (S.pos) { W.p.x = S.pos.x; W.p.y = S.pos.y; if (blocked(W.p.x, W.p.y)) { W.p.x = 6.5 * TS; W.p.y = 9.6 * TS; } }
  if (!S.introShown[S.chapter] && !S.done) { await chapterCard(CHAPTERS[S.chapter], S.chapter); S.introShown[S.chapter] = true; }
  activateStep();
}

/* ---------- Start ---------- */
(async function init() {
  resize();
  try { await Promise.race([Promise.all([document.fonts.load("8px Silkscreen"), document.fonts.load("16px 'Pixelify Sans'")]), sleep(2500)]); } catch (e) { }
  G.buildMap(); G.renderMap(); initAmbient(); computeXPFactors();
  load(); showTitle(); requestAnimationFrame(loop);
})();
