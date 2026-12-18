/* Engelshove Bau – Kernsystem: Spielstand, HUD, Dialoge, Modals, Smartphone, Akten, Bericht */
"use strict";
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
function h(tag, attrs = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === "class") e.className = v; else if (k === "html") e.innerHTML = v; else if (k.startsWith("on")) e.addEventListener(k.slice(2), v); else if (k === "style") e.style.cssText = v; else e.setAttribute(k, v === true ? "" : v);
  }
  kids.flat().forEach((k) => { if (k == null || k === false) return; e.append(k instanceof Node ? k : document.createTextNode(String(k))); });
  return e;
}
const fmt = (n, d = 2) => Number(n).toLocaleString("de-DE", { minimumFractionDigits: d, maximumFractionDigits: d });
const eur = (n, d = 2) => fmt(n, d) + " €";
const r2 = (n) => Math.round((n + Number.EPSILON) * 100) / 100;
function parseDE(s) {
  if (s == null) return NaN; s = String(s).trim().replace(/\s/g, "").replace(/[€%]/g, "").replace(/^\+/, "").replace(/−/g, "-");
  if (!s) return NaN;
  if (s.includes(",")) s = s.replace(/\./g, "").replace(",", ".");
  else if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, "");
  return /^-?\d*\.?\d+$/.test(s) ? parseFloat(s) : NaN;
}
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const md = (t) => String(t).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\*(.+?)\*/g, "<em>$1</em>").replace(/\n/g, "<br>");

/* ---------------- Spielstand ---------------- */
const SAVE_KEY = "kruse-bau-v1";
const RANKS = [["Frischer Geselle", 0], ["Erfahrener Geselle", 500], ["Baustellenprofi", 1200], ["Polier", 2500], ["Maurermeister", 4000], ["Baulöwe", 6000]];
const TOPICS = { T: "Tarifrecht und Arbeitskampf", B: "Betriebsrat und Mitbestimmung", V: "Lohnverhandlung", L: "Lohnabrechnung und Sozialversicherung", S: "Einkommensteuererklärung", A: "Arbeitsrecht" };
function freshState() {
  return { v: 1, started: false, xp: 0, chapter: 0, step: 0, introShown: {}, tasks: {}, sideDone: {}, sideSeen: {}, ach: [], money: 0, tx: [], wage: 20.5, rep: 50, trust: 50, docs: [], lex: [], owned: [], outfit: "standard", msgs: [], read: {}, flags: {}, pos: null, hints: 0, sound: false, events: [], driving: false, met: ["lukas"], date: "Montag, 6. November 2023", done: false, training: {} };
}
let S = freshState();
function save() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) { /* Speichern nicht möglich */ } }
function load() { try { const d = JSON.parse(localStorage.getItem(SAVE_KEY) || "null"); if (d && d.v === 1) { S = Object.assign(freshState(), d); return true; } } catch (e) { } return false; }
function hasSave() { try { const d = JSON.parse(localStorage.getItem(SAVE_KEY) || "null"); return !!(d && d.started); } catch (e) { return false; } }

/* ---------------- Sound (optional) ---------------- */
let AC = null;
function beep(type = "ok") {
  if (!S.sound) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const seq = { ok: [[660, .07], [880, .1]], no: [[220, .12]], xp: [[523, .06], [659, .06], [784, .1]], msg: [[880, .05], [1175, .07]], click: [[440, .03]], rank: [[523, .1], [659, .1], [784, .1], [1046, .2]] }[type] || [[440, .05]];
    let t = AC.currentTime;
    seq.forEach(([f, d]) => { const o = AC.createOscillator(), g = AC.createGain(); o.type = "square"; o.frequency.value = f; g.gain.setValueAtTime(.05, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + d); t += d * .9; });
  } catch (e) { }
}

/* ---------------- HUD ---------------- */
function rankOf(xp) { let r = RANKS[0]; RANKS.forEach((k) => { if (xp >= k[1]) r = k; }); return r; }
function updHUD() {
  const r = rankOf(S.xp), i = RANKS.indexOf(r), nx = RANKS[i + 1];
  $("#rankName").textContent = r[0];
  $("#xpFill").style.width = nx ? ((S.xp - r[1]) / (nx[1] - r[1]) * 100) + "%" : "100%";
  $("#xpText").textContent = nx ? `${S.xp} XP · nächster Rang ab ${fmt(nx[1], 0)}` : `${S.xp} XP · höchster Rang`;
  $("#hMoney").textContent = eur(S.money);
  $("#hWage").textContent = eur(S.wage);
  $("#hRep").style.width = S.rep + "%"; $("#hHp").style.width = Math.max(0, S.hp ?? 100) + "%"; $("#hTrust").style.width = S.trust + "%";
  const un = S.msgs.filter((m) => !m.read).length; $("#unread").hidden = !un; $("#unread").textContent = un;
}
function toast(html, cls = "", ms = 3600) { const t = h("div", { class: "toast " + cls, html }); $("#toasts").append(t); setTimeout(() => t.remove(), ms); }
function addXP(n, why) {
  if (!n) return; const before = rankOf(S.xp); S.xp += n; const after = rankOf(S.xp);
  toast(`+${n} XP <small>${why || ""}</small>`, "xp"); beep("xp");
  if (after !== before) { setTimeout(() => { toast(`Neuer Rang: <b>${after[0]}</b><small>Spielinterne Auszeichnung – keine echte Berufsqualifikation.</small>`, "ach", 6000); beep("rank"); }, 500); }
  updHUD();
}
function fx(o = {}) {
  if (o.rep) S.rep = Math.max(0, Math.min(100, S.rep + o.rep));
  if (o.trust) S.trust = Math.max(0, Math.min(100, S.trust + o.trust));
  if (o.rep || o.trust) { const p = []; if (o.rep) p.push(`Ansehen Kollegen ${o.rep > 0 ? "+" : ""}${o.rep}`); if (o.trust) p.push(`Vertrauen Chef ${o.trust > 0 ? "+" : ""}${o.trust}`); toast(p.join(" · ")); }
  updHUD();
}
// tag: "lw" = Lernwert aus den Arbeitsblättern, "sw" = fiktiver Spielwert, "kf" = Kauf
function money(amount, label, tag = "sw", date) { S.money = r2(S.money + amount); S.tx.unshift({ a: amount, l: label, tag, d: date || S.date }); updHUD(); toast(`${amount >= 0 ? "Gutschrift" : "Abbuchung"}: ${eur(amount)}<small>${label}</small>`); }
function setWage(v) { S.wage = v; updHUD(); }
function sms(from, text, opt = {}) { S.msgs.push({ from, text, me: !!opt.me, read: !!opt.me, t: opt.t || S.date.split(",").pop().trim() }); if (!opt.me && !opt.silent) { toast(`<b>${CH[from]?.name || from}</b>: ${text.length > 70 ? text.slice(0, 70) + "…" : text}`, "msg"); beep("msg"); } updHUD(); }
function giveDoc(id, silent) { if (!S.docs.includes(id)) { S.docs.push(id); if (!silent) toast(`Neues Dokument in den Akten:<small>${DOCS[id].title}</small>`); } }
function unlockLex(...keys) { let n = 0; keys.flat().forEach((k) => { if (!S.lex.includes(k)) { S.lex.push(k); n++; } }); if (n) toast(`Wissensarchiv: ${n} neue${n > 1 ? "" : "r"} Eintrag${n > 1 ? "e" : ""}`); }
function meet(...ids) { ids.forEach((i) => { if (!S.met.includes(i)) S.met.push(i); }); }
function achieve(id) { if (S.ach.includes(id)) return; S.ach.push(id); const a = ACH[id]; toast(`Achievement freigeschaltet: <b>${a.n}</b><small>${a.d}</small>`, "ach", 6000); beep("rank"); save(); }
function addEvent(date, t) { if (!S.events.some((e) => e.date === date && e.t === t)) S.events.push({ date, t }); }

/* ---------------- Porträts ---------------- */
function pCanvas(id, cls = "") { const c = h("canvas", { width: 48, height: 48, class: cls }); const L = CH[id]?.look; if (L) G.portrait(c.getContext("2d"), L); return c; }
function lukasLook() { const o = OUTFITS[S.outfit] || OUTFITS.standard; return Object.assign({}, CH.lukas.look, o.look); }

/* ---------------- Dialoge ---------------- */
const Dlg = (() => {
  const box = () => $("#dialog");
  let blinkT = null;
  function show(who, text) {
    const ch = who ? CH[who] : null; const cv = $("#dlgPortrait");
    if (ch) { cv.classList.remove("none"); const look = who === "lukas" ? lukasLook() : ch.look; const ctx = cv.getContext("2d"); G.portrait(ctx, look); clearInterval(blinkT); blinkT = setInterval(() => { G.portrait(ctx, look, { blink: true }); setTimeout(() => G.portrait(ctx, look), 140); }, 3200 + Math.random() * 1500); $("#dlgName").innerHTML = `${ch.name}<small>${ch.role || ""}</small>`; }
    else { cv.classList.add("none"); clearInterval(blinkT); $("#dlgName").innerHTML = ""; }
    $("#dlgText").innerHTML = md(text); $("#dlgChoices").innerHTML = ""; box().hidden = false; box().classList.toggle("mid", !!$("#modal:not([hidden])"));
  }
  function say(who, text) {
    return new Promise((res) => {
      show(who, text); $("#dlgNext").hidden = false;
      const done = (e) => { if (e && e.type === "keydown" && !["Enter", " ", "Spacebar"].includes(e.key)) return; if (e) { e.preventDefault(); e.stopPropagation(); } off(); res(); };
      const off = () => { box().removeEventListener("click", done); document.removeEventListener("keydown", done, true); };
      setTimeout(() => { box().addEventListener("click", done); document.addEventListener("keydown", done, true); }, 180);
    });
  }
  function ask(who, text, choices) {
    return new Promise((res) => {
      show(who, text); $("#dlgNext").hidden = true;
      const wrap = $("#dlgChoices");
      const pick = (i) => { document.removeEventListener("keydown", key, true); const c = choices[i]; if (c && c.fx) fx(c.fx); beep("click"); res(i); };
      choices.forEach((c, i) => wrap.append(h("button", { onclick: () => pick(i), html: `<b>${i + 1}</b>${md(typeof c === "string" ? c : c.t)}` })));
      const key = (e) => { const n = parseInt(e.key, 10); if (n >= 1 && n <= choices.length) { e.preventDefault(); e.stopPropagation(); pick(n - 1); } };
      document.addEventListener("keydown", key, true);
      setTimeout(() => wrap.querySelector("button")?.focus(), 50);
    });
  }
  function close() { box().hidden = true; clearInterval(blinkT); }
  async function seq(lines) { for (const l of lines) { if (typeof l === "function") await l(); else await say(l[0], l[1]); } close(); }
  return { say, ask, close, seq };
})();

/* ---------------- Modal ---------------- */
let modalOpen = false;
function openModal({ title, chip, size = "", body, foot, onClose, closable = true }) {
  const m = $("#modal"), b = $("#mbox"); b.className = "mbox " + size; b.innerHTML = "";
  const close = () => { m.hidden = true; b.innerHTML = ""; modalOpen = false; document.removeEventListener("keydown", esc, true); onClose && onClose(); };
  const head = h("div", { class: "mh" }, h("h2", { html: title }), chip ? h("span", { class: "chip " + (chip.k || ""), html: chip.t }) : null, closable ? h("button", { class: "x", "aria-label": "Schließen", onclick: close, html: "×" }) : null);
  const mb = h("div", { class: "mb" }); const mf = h("div", { class: "mf" });
  b.append(head, mb); if (foot !== false) b.append(mf);
  if (typeof body === "function") body(mb, mf, close); else if (body) mb.append(body);
  const esc = (e) => { if (e.key === "Escape" && $("#dialog").hidden && $("#phone").hidden) { e.preventDefault(); e.stopPropagation(); if (closable) close(); } };
  document.addEventListener("keydown", esc, true);
  m.hidden = false; modalOpen = true;
  return { close, mb, mf, head };
}
function confirmBox(title, text, yes = "Ja", no = "Abbrechen") {
  return new Promise((res) => {
    openModal({ title, size: "sm", body: (mb, mf, close) => { mb.innerHTML = `<p>${text}</p>`; mf.append(h("button", { class: "btn", onclick: () => { close(); res(false); } }, no), h("button", { class: "btn pri", onclick: () => { close(); res(true); } }, yes)); }, onClose: () => res(false) });
  });
}
function infoCard(title, html, btn = "Weiter", size = "md") {
  return new Promise((res) => { openModal({ title, size, body: (mb, mf, close) => { mb.innerHTML = html; mf.append(h("button", { class: "btn pri", onclick: () => close() }, btn)); setTimeout(() => mf.querySelector(".btn")?.focus(), 30); }, onClose: res }); });
}

/* ---------------- Smartphone ---------------- */
const ICONS = {
  msg: ["#2a9d8f", '<path d="M3 5h18v11H9l-5 4v-4H3z" fill="none" stroke="#fff" stroke-width="2"/>'],
  bank: ["#3c5a8a", '<path d="M3 9l9-5 9 5M5 10v8M10 10v8M14 10v8M19 10v8M3 20h18" fill="none" stroke="#fff" stroke-width="2"/>'],
  calc: ["#f2a33a", '<rect x="5" y="3" width="14" height="18" rx="2" fill="none" stroke="#1a1206" stroke-width="2"/><path d="M8 7h8M8 12h2M14 12h2M8 16h2M14 16h2" stroke="#1a1206" stroke-width="2"/>'],
  cal: ["#c0562f", '<rect x="3" y="5" width="18" height="16" rx="2" fill="none" stroke="#fff" stroke-width="2"/><path d="M3 10h18M8 3v4M16 3v4" stroke="#fff" stroke-width="2"/>'],
  miss: ["#7a5ab0", '<path d="M5 4h14v17l-7-4-7 4z" fill="none" stroke="#fff" stroke-width="2"/>'],
  cont: ["#5a6a7a", '<circle cx="12" cy="9" r="4" fill="none" stroke="#fff" stroke-width="2"/><path d="M4 21c1-5 15-5 16 0" fill="none" stroke="#fff" stroke-width="2"/>'],
  lex: ["#3a7a4a", '<path d="M4 4h7v16H4zM13 4h7v16h-7z" fill="none" stroke="#fff" stroke-width="2"/>'],
  docs: ["#8a7a5a", '<path d="M6 3h9l4 4v14H6z" fill="none" stroke="#fff" stroke-width="2"/><path d="M9 11h7M9 15h7" stroke="#fff" stroke-width="2"/>'],
  shop: ["#b03a6a", '<path d="M4 7h16l-2 13H6zM9 7a3 3 0 016 0" fill="none" stroke="#fff" stroke-width="2"/>'],
};
const APPS = [["msg", "Messenger"], ["bank", "Banking"], ["calc", "Rechner"], ["cal", "Kalender"], ["miss", "Missionen"], ["cont", "Kontakte"], ["lex", "Wissen"], ["docs", "Akten"], ["shop", "Shop"]];
function openPhone(app, onClose) {
  const ph = $("#phone"), box = $("#phoneBox"); box.className = "phone" + (S.owned.includes("phone2") ? " pro" : "");
  const render = (a, arg) => {
    box.innerHTML = "";
    box.append(h("div", { class: "pbar" }, h("span", {}, S.date.split(",")[0]), h("span", {}, S.owned.includes("phone2") ? "5G ▮▮▮▮" : "LTE ▮▮▮")));
    const scr = h("div", { class: "pscr" }); box.append(scr);
    box.append(h("div", { class: "phome-btn" }, h("button", { "aria-label": "Home", onclick: () => a ? render(null) : close() })));
    if (!a) {
      const g = h("div", { class: "phome" });
      APPS.forEach(([k, n]) => { const [bg, svg] = ICONS[k]; const un = k === "msg" ? S.msgs.filter((m) => !m.read).length : 0; g.append(h("button", { class: "app", onclick: () => render(k) }, h("i", { style: `background:${bg}`, html: `<svg viewBox="0 0 24 24">${svg}</svg>` }), n, un ? h("em", {}, un) : null)); });
      scr.append(g, h("p", { class: "dim small", style: "text-align:center;padding:0 20px" }, "Tipp: Der Rechner rechnet mit Komma (z. B. 3680 × 0,0875)."));
      return;
    }
    const title = APPS.find((x) => x[0] === a)[1];
    const head = h("div", { class: "phd" }, h("button", { onclick: () => arg ? render(a) : render(null) }, "‹"), h("h3", {}, arg && a === "msg" ? CH[arg].name : title));
    const body = h("div", { class: "pbody" }); scr.append(head, body);
    PHONE_APPS[a](body, arg, render);
  };
  const close = () => { ph.hidden = true; document.removeEventListener("keydown", esc, true); updHUD(); save(); const f = onClose; onClose = null; f && f(); };
  const esc = (e) => { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); close(); } };
  document.addEventListener("keydown", esc, true);
  ph.onclick = (e) => { if (e.target === ph) close(); };
  ph.hidden = false; render(app || null);
}
const PHONE_APPS = {
  msg(b, who, render) {
    if (!who) {
      const by = {}; S.msgs.forEach((m) => { (by[m.from] = by[m.from] || []).push(m); });
      const ids = Object.keys(by).sort((x, y) => S.msgs.lastIndexOf(by[y].at(-1)) - S.msgs.lastIndexOf(by[x].at(-1)));
      if (!ids.length) b.append(h("p", { class: "dim" }, "Noch keine Nachrichten."));
      ids.forEach((id) => { const last = by[id].at(-1), un = by[id].filter((m) => !m.read).length; b.append(h("div", { class: "thread", onclick: () => render("msg", id) }, pCanvas(id), h("div", {}, h("b", {}, CH[id]?.name || id), h("small", {}, (last.me ? "Du: " : "") + last.text)), un ? h("span", { class: "ub" }, un) : null)); });
      return;
    }
    const w = h("div", { class: "msgs" }); S.msgs.filter((m) => m.from === who).forEach((m) => { m.read = true; w.append(h("div", { class: "bub" + (m.me ? " me" : ""), html: md(m.text) + `<small>${m.t}</small>` })); });
    b.append(w); setTimeout(() => b.scrollTop = 1e6, 10); updHUD();
  },
  bank(b) {
    b.append(h("div", { class: "small dim" }, "Girokonto Adem Rotermund"), h("div", { class: "bal" }, eur(S.money)));
    b.append(h("p", { class: "small dim", html: '<span class="tag lw">LERNWERT</span> = Betrag aus den Arbeitsblättern (Muster-Rechnung) · <span class="tag sw">SPIEL</span> = fiktiver Spielbetrag · <span class="tag kf">KAUF</span> = Anschaffung' }));
    const l = h("div", { class: "txl" }); S.tx.forEach((t) => l.append(h("div", {}, h("span", { html: `${t.l} <span class="tag ${t.tag}">${{ lw: "LERNWERT", sw: "SPIEL", kf: "KAUF" }[t.tag]}</span><br><small class="dim">${t.d}</small>` }), h("b", { class: t.a < 0 ? "bad" : "good" }, (t.a > 0 ? "+" : "") + eur(t.a))))); b.append(l);
  },
  calc(b) { b.style.padding = 0; calculator(b); },
  cal(b) {
    b.append(h("p", { class: "small dim" }, "Termine und Fristen aus der Geschichte:"));
    const l = h("div", { class: "txl" }); S.events.slice().sort((x, y) => x.date.localeCompare(y.date)).forEach((e) => { const [y, m, d] = e.date.split("-"); l.append(h("div", {}, h("span", {}, e.t), h("b", {}, `${d}.${m}.${y}`))); });
    if (!S.events.length) l.append(h("div", {}, "Noch keine Termine."));
    b.append(l);
  },
  miss(b) {
    const l = h("div", { class: "mlist" });
    CHAPTERS.forEach((ch, ci) => {
      if (ci > S.chapter) return;
      l.append(h("h4", { style: "margin:10px 0 2px;color:var(--or)" }, ch.title));
      ch.steps.forEach((st, si) => { const done = ci < S.chapter || si < S.step || S.done, cur = ci === S.chapter && si === S.step && !S.done; if (si > S.step && ci === S.chapter) return; l.append(h("div", { class: "mi" + (done ? " done" : cur ? " cur" : "") }, (cur ? "▸ " : "") + st.title)); });
    });
    const side = SIDE.filter((s) => sideAvailable(s) || S.sideDone[s.id]);
    if (side.length) { l.append(h("h4", { style: "margin:14px 0 2px;color:var(--blu)" }, "Nebenmissionen")); side.forEach((s) => l.append(h("div", { class: "mi" + (S.sideDone[s.id] ? " done" : "") }, `${s.title} – ${G.LOCS[s.loc]?.name || ""}`))); }
    b.append(l);
  },
  cont(b) { S.met.forEach((id) => { const c = CH[id]; if (!c) return; b.append(h("div", { class: "contact" }, pCanvas(id), h("div", {}, h("b", {}, c.name), h("small", {}, c.role), h("div", { class: "small", style: "margin-top:3px" }, c.bio || "")))); }); },
  lex(b) { b.append(lexView()); },
  docs(b) { b.append(h("p", { class: "small dim" }, "Tippe ein Dokument an, um es zu lesen.")); S.docs.forEach((id) => b.append(h("details", { class: "lex" }, h("summary", {}, DOCS[id].title), h("div", { class: "doc", style: "font-size:12px;padding:10px;margin:6px 0", html: DOCS[id].html() })))); },
  shop(b, a, render) {
    b.append(h("p", { class: "small dim" }, "Online-Shop – Lieferung direkt in Adems Wohnung. Preise sind fiktive Spielwerte."));
    SHOP.filter((s) => s.where === "online").forEach((it) => {
      const own = S.owned.includes(it.id), lock = it.req && !S.owned.includes(it.req);
      b.append(h("div", { class: "shop-it" }, h("div", {}, h("b", {}, it.n), h("small", {}, it.d)), own ? h("span", { class: "good small" }, "gekauft") : h("button", { class: "btn sm" + (S.money >= it.p && !lock ? " pri" : ""), disabled: S.money < it.p || lock, onclick: () => { buy(it); render("shop"); } }, lock ? "erst " + SHOP.find((x) => x.id === it.req).n : eur(it.p, 0))));
    });
  },
};
function buy(it) { if (S.money < it.p || S.owned.includes(it.id)) return; money(-it.p, it.n, "kf"); S.owned.push(it.id); if (it.onBuy) it.onBuy(); beep("ok"); save(); }

function calculator(root) {
  let expr = "", last = "";
  const disp = h("div", { class: "disp" }, h("small"), h("b", {}, "0"));
  const show = () => { disp.querySelector("small").textContent = last; disp.querySelector("b").textContent = expr ? expr.replace(/\./g, ",").replace(/\*/g, "×").replace(/\//g, "÷") : "0"; };
  const evalE = (s) => { // kleiner Parser ohne eval
    const tk = s.match(/\d+(?:\.\d+)?|[-+*/()%]/g) || []; let i = 0;
    const peek = () => tk[i], next = () => tk[i++];
    const prim = () => { let t = next(); if (t === "-") return -prim(); if (t === "(") { const v = add(); next(); return v; } let v = parseFloat(t); if (peek() === "%") { next(); v = v / 100; } return v; };
    const mul = () => { let v = prim(); while (peek() === "*" || peek() === "/") { const o = next(), w = prim(); v = o === "*" ? v * w : v / w; } return v; };
    const add = () => { let v = mul(); while (peek() === "+" || peek() === "-") { const o = next(), w = mul(); v = o === "+" ? v + w : v - w; } return v; };
    const v = add(); return isFinite(v) ? v : NaN;
  };
  const press = (k) => {
    if (k === "C") { expr = ""; last = ""; }
    else if (k === "⌫") expr = expr.slice(0, -1);
    else if (k === "=") { const v = evalE(expr); last = expr.replace(/\./g, ",").replace(/\*/g, "×").replace(/\//g, "÷") + " ="; expr = isNaN(v) ? "" : String(Math.round(v * 1e8) / 1e8); if (isNaN(v)) last = "Fehler"; }
    else expr += { "×": "*", "÷": "/", ",": "." }[k] || k;
    show(); beep("click");
  };
  const keys = h("div", { class: "keys" });
  ["C", "(", ")", "÷", "7", "8", "9", "×", "4", "5", "6", "-", "1", "2", "3", "+", "%", "0", ",", "="].forEach((k) => keys.append(h("button", { class: /[÷×+\-=]/.test(k) ? "op" : /[C()%]/.test(k) ? "fn" : "", onclick: () => press(k) }, k)));
  keys.append(h("button", { class: "fn", style: "grid-column:1/-1;min-height:40px", onclick: () => press("⌫") }, "⌫ löschen"));
  const wrap = h("div", { class: "calc" }, disp, keys); root.append(wrap);
  const kb = (e) => { if ($("#phone").hidden) { document.removeEventListener("keydown", kb); return; } if (e.target.tagName === "INPUT") return; const m = { Enter: "=", Backspace: "⌫", Escape: null, "*": "×", "/": "÷", ".": ",", ",": "," }; let k = e.key in m ? m[e.key] : e.key; if (k && /^[0-9+\-×÷=,()%⌫]$|^C$/.test(k)) { e.preventDefault(); press(k); } };
  document.addEventListener("keydown", kb);
}

/* ---------------- Wissensarchiv ---------------- */
function lexView(filterTopic) {
  const w = h("div", { class: "lex" }); const inp = h("input", { placeholder: "Begriff suchen …", type: "search" }); w.append(inp);
  w.append(h("p", { class: "small dim", style: "margin:0 0 6px" }, "Nachschlagen ist ausdrücklich erlaubt und kostet keine XP."));
  const list = h("div"); w.append(list);
  const draw = () => {
    list.innerHTML = ""; const q = inp.value.trim().toLowerCase();
    const items = LEX.filter((e) => (!filterTopic || e.tp === filterTopic) && (!q || (e.k + " " + e.t).toLowerCase().includes(q))).sort((a, b) => a.k.localeCompare(b.k, "de"));
    items.forEach((e) => { const open = S.lex.includes(e.k) || e.ch <= S.chapter; list.append(open ? h("details", {}, h("summary", {}, e.k, h("span", { class: "chip " + e.tp, style: "margin-left:6px;font-size:10px" }, e.tp)), h("p", { html: md(e.t) })) : h("div", { class: "lock", style: "padding:6px 0" }, `🔒 ${e.k} – wird im Spielverlauf freigeschaltet`.replace("🔒 ", "▪ "))); });
  };
  inp.oninput = draw; draw(); return w;
}
function openLex() { openModal({ title: "Wissensarchiv · WiSo-Lexikon", size: "md", foot: false, body: (mb) => mb.append(lexView()) }); }

/* ---------------- Akten ---------------- */
function openDocs(id) {
  let zoom = 1, cmp = null;
  openModal({ title: "Akten & Dokumente", size: "", foot: false, body: (mb) => {
    const draw = () => {
      mb.innerHTML = "";
      const side = h("div", { style: "display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px" });
      S.docs.forEach((d) => side.append(h("button", { class: "btn sm" + (d === id ? " pri" : ""), onclick: () => { id = d; draw(); } }, DOCS[d].title)));
      if (!S.docs.length) side.append(h("p", { class: "dim" }, "Noch keine Dokumente."));
      mb.append(side);
      if (!id) { mb.append(h("p", { class: "dim" }, "Wähle ein Dokument.")); return; }
      const bar = h("div", { class: "zoombar" }, h("button", { class: "btn sm", onclick: () => { zoom = Math.max(.7, zoom - .15); draw(); } }, "– kleiner"), h("button", { class: "btn sm", onclick: () => { zoom = Math.min(1.8, zoom + .15); draw(); } }, "+ größer"));
      const sel = h("select", { class: "btn sm", onchange: (e) => { cmp = e.target.value || null; draw(); } }, h("option", { value: "" }, "Vergleichen mit …"), ...S.docs.filter((d) => d !== id).map((d) => h("option", { value: d, selected: d === cmp }, DOCS[d].title)));
      bar.append(sel); mb.append(bar);
      const wrap = h("div", { class: "docwrap" });
      [id, cmp].filter(Boolean).forEach((d) => { const dv = h("div", { class: "doc", style: `font-size:${14.5 * zoom}px`, html: DOCS[d].html() }); wrap.append(dv); });
      mb.append(wrap);
    };
    draw();
  } });
}

/* ---------------- Kapitel-Karten ---------------- */
function chapterCard(ch, i) {
  return new Promise((res) => openModal({ title: "", size: "md", closable: false, body: (mb, mf, close) => {
    mb.innerHTML = `<div class="chap"><div class="no">${i === 0 ? "PROLOG" : "KAPITEL " + i}</div><h1>${ch.title.replace(/^Kapitel \d – |^Prolog – /, "")}</h1>${ch.topic ? `<span class="chip ${ch.tp} topic">Themenbereich: ${TOPICS[ch.tp]}</span>` : ""}<p>${ch.intro}</p><p class="dim small">${ch.when || ""}</p></div>`;
    mf.append(h("button", { class: "btn pri", onclick: () => { close(); res(); } }, "Los geht's"));
    setTimeout(() => mf.querySelector(".btn").focus(), 30);
  } }));
}

/* ---------------- Auswertung ---------------- */
function topicStats() {
  const o = {}; Object.keys(TOPICS).forEach((k) => o[k] = { n: 0, first: 0, xp: 0, max: 0, hints: 0, open: 0 });
  Object.entries(TASKS).forEach(([id, t]) => { if (t.side) return; const st = o[t.tp]; if (!st) return; st.open++; const r = S.tasks[id]; if (r && r.solved) { st.n++; if (r.first) st.first++; st.xp += r.xp; st.max += r.max; st.hints += r.hints || 0; } });
  return o;
}
const REC = {
  T: "Wiederhole: Für wen gilt ein Tarifvertrag (beidseitige Tarifbindung, Allgemeinverbindlichkeit, Bezugnahme im Arbeitsvertrag)? Ablauf einer Tarifrunde, Friedenspflicht, Streik und Aussperrung.",
  B: "Wiederhole: Wahlvoraussetzungen (5/3), aktives und passives Wahlrecht, Größe des Betriebsrats, Unterschied Mitbestimmung – Anhörung – unternehmerische Entscheidung, Betriebsrat vs. Gewerkschaft, JAV.",
  V: "Wiederhole: Lohnfaktoren (Qualifikation, Erfahrung, Verantwortung, Arbeitsmarkt, Tarif), Verhandlungsvorbereitung mit Forderung und Schmerzgrenze, Brutto-Monatslohn = Stundenlohn × Stunden.",
  L: "Wiederhole: Abkürzungen auf der Lohnabrechnung, Arbeitnehmeranteile (KV 8,75 %, RV 9,3 %, AV 1,3 %, PV 1,8 % + 0,6 % Kinderlose), Kirchensteuer 9 % der Lohnsteuer, Zuständigkeit der fünf Versicherungszweige.",
  S: "Wiederhole: Werbungskosten vs. private Ausgaben, Entfernungspauschale (km × Tage × 0,38 €), Pauschbetrag 1.230 €, Absetzen ≠ Erstattung (Grenzsteuersatz), Einspruch innerhalb eines Monats.",
  A: "Wiederhole: Schriftform (§ 623 BGB), Fristen (Probezeit 2 Wochen, Grundfrist 4 Wochen zum 15./Monatsende, verlängerte Fristen nur für Arbeitgeber), Abmahnung (Beschreibung, Rüge, Warnung), 3-Wochen-Frist für die Klage.",
};
function openReport(final = false) {
  const st = topicStats(); let tot = 0, first = 0, hints = 0;
  Object.values(st).forEach((v) => { tot += v.n; first += v.first; hints += v.hints; });
  const mainDone = CHAPTERS.slice(0, S.done ? CHAPTERS.length : S.chapter).length;
  const sideDone = Object.keys(S.sideDone).length;
  openModal({ title: final ? "Abschlussbericht" : "Zwischenstand & Auswertung", size: "", body: (mb, mf, close) => {
    const area = h("div", { id: "printArea" });
    const name = h("input", { placeholder: "Name nur für den Ausdruck (wird nicht gespeichert)", style: "background:#0d0f13;border:1px solid var(--line);border-radius:8px;padding:6px 10px;width:min(380px,100%);margin-bottom:8px" });
    area.innerHTML = `<h2 style="margin:0;font-family:var(--px);color:var(--or)">Engelshove Bau – Know Your Worth</h2><p class="dim small" id="pName" style="margin:2px 0 8px"></p>
    <div class="rep-grid">
      <div><small>Gesamt-XP</small><b>${fmt(S.xp, 0)}</b></div><div><small>Rang</small><b>${rankOf(S.xp)[0]}</b></div>
      <div><small>Hauptmissionen</small><b>${mainDone} / ${CHAPTERS.length}</b></div><div><small>Nebenmissionen</small><b>${sideDone} / ${SIDE.length}</b></div>
      <div><small>Erfolg beim 1. Versuch</small><b>${tot ? Math.round(first / tot * 100) : 0} %</b></div><div><small>Hilfestellungen genutzt</small><b>${S.hints}</b></div>
      <div><small>Kontostand</small><b>${eur(S.money)}</b></div><div><small>Achievements</small><b>${S.ach.length} / ${Object.keys(ACH).length}</b></div>
    </div>
    <h3 style="margin:14px 0 4px">Kompetenzen nach Themenbereichen</h3>`;
    Object.entries(TOPICS).forEach(([k, n]) => {
      const v = st[k]; const p = v.max ? Math.round(v.xp / v.max * 100) : 0; const fq = v.n ? Math.round(v.first / v.n * 100) : 0;
      const lvl = !v.n ? ["noch nicht bearbeitet", "#7d7a73"] : p >= 80 ? ["prüfungsfit", "#5fbf6a"] : p >= 60 ? ["fast sicher", "#e8d25a"] : ["Lernbedarf", "#e0574a"];
      area.append(h("div", { class: "comp" }, h("span", {}, h("span", { class: "chip " + k }, k), " ", n), h("div", { class: "bar" }, h("i", { style: `width:${p}%;background:${lvl[1]}` })), h("b", { style: `color:${lvl[1]};font-size:13px` }, v.n ? `${p} % · ${lvl[0]}` : lvl[0])));
      area.append(h("div", { class: "small dim", style: "margin:-2px 0 8px" }, v.n ? `${v.n} von ${v.open} Aufgaben gelöst · ${fq} % beim ersten Versuch · ${v.hints} Hinweise` : ""));
    });
    const weak = Object.entries(st).filter(([k, v]) => v.n && v.max && v.xp / v.max < .8);
    area.append(h("h3", { style: "margin:14px 0 4px" }, "Empfehlungen zur Wiederholung"));
    if (!weak.length && tot) area.append(h("p", {}, "Stark! In allen bearbeiteten Bereichen liegst du bei mindestens 80 %. Für die Prüfung: Fristen und Prozentsätze noch einmal im Wissensarchiv durchgehen."));
    weak.forEach(([k]) => area.append(h("p", { html: `<b>${TOPICS[k]}:</b> ${REC[k]}` })));
    if (!tot) area.append(h("p", { class: "dim" }, "Noch keine Aufgaben bearbeitet."));
    area.append(h("h3", { style: "margin:14px 0 4px" }, "Achievements"), h("p", {}, S.ach.length ? S.ach.map((a) => ACH[a].n).join(" · ") : "noch keine"));
    mb.append(name, area);
    name.oninput = () => $("#pName").textContent = name.value ? "Spieler/in: " + name.value : "";
    mf.append(h("span", { class: "sp" }, "Themen gezielt wiederholen:"));
    Object.keys(TOPICS).forEach((k) => mf.append(h("button", { class: "btn sm", onclick: () => { close(); openTraining(k); } }, k)));
    mf.append(h("button", { class: "btn", onclick: () => window.print() }, "Drucken / als PDF"), h("button", { class: "btn", onclick: () => exportReport(area) }, "Als Datei speichern"));
  } });
}
function exportReport(area) {
  const html = `<!DOCTYPE html><html lang="de"><meta charset="utf-8"><title>Engelshove Bau – Abschlussbericht</title><style>body{font:15px/1.5 system-ui;max-width:800px;margin:20px auto;color:#222}.rep-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.rep-grid div{border:1px solid #ccc;border-radius:8px;padding:6px 10px}.rep-grid small{display:block;color:#666}.comp{display:grid;grid-template-columns:260px 1fr 160px;gap:10px;align-items:center}.bar{height:12px;background:#eee;border-radius:6px;overflow:hidden}.bar i{display:block;height:100%}.chip{border:1px solid #999;border-radius:10px;padding:0 6px;font-size:11px}.dim{color:#666}</style>${area.innerHTML}<p class="dim">Erstellt am ${new Date().toLocaleDateString("de-DE")} · Lernspiel „Engelshove Bau – Know Your Worth“</p></html>`;
  const a = h("a", { href: URL.createObjectURL(new Blob([html], { type: "text/html" })), download: "kruse-bau-abschlussbericht.html" }); document.body.append(a); a.click(); a.remove();
}
function openTraining(tp) {
  const list = Object.entries(TASKS).filter(([id, t]) => t.tp === tp && S.tasks[id]);
  openModal({ title: "Themen-Training: " + TOPICS[tp], chip: { k: tp, t: tp }, size: "md", body: (mb, mf, close) => {
    mb.append(h("p", { class: "dim" }, "Hier kannst du bereits gespielte Aufgaben wiederholen. Es gibt dafür keine XP, deine Bestwerte bleiben erhalten."));
    if (!list.length) mb.append(h("p", {}, "Du hast in diesem Themenbereich noch keine Aufgaben gespielt."));
    list.forEach(([id, t]) => { const r = S.tasks[id]; mb.append(h("div", { class: "mrow" }, h("span", { html: `<b>${t.title}</b><br><small class="dim">${r.first ? "beim 1. Versuch gelöst" : r.solved ? "gelöst" : "offen"} · ${r.xp}/${r.max} XP</small>` }), h("button", { class: "btn sm pri", onclick: async () => { close(); await runTask(id, { training: true }); openTraining(tp); } }, "Wiederholen"))); });
    mb.append(h("h4", { style: "color:var(--or)" }, "Wissensarchiv zu diesem Thema"), lexView(tp));
  } });
}
