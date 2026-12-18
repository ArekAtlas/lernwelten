/* Engelshove Bau – Aufgaben-Engine mit wiederverwendbaren Formaten */
"use strict";
const TASKS = {};
function T(id, def) { TASKS[id] = Object.assign({ id, xp: 20, tp: "T" }, def); }
const XPF = { main: 1, side: 1 };
function computeXPFactors() { let m = 0, s = 0; Object.values(TASKS).forEach((t) => t.side ? s += t.xp : m += t.xp); XPF.main = 5400 / (m || 1); XPF.side = 1300 / (s || 1); }
const maxXP = (t) => Math.max(5, Math.round((t.xp * (t.side ? XPF.side : XPF.main)) / 5) * 5);
const strip = (s) => String(s).replace(/<[^>]+>/g, "");

const RENDER = {};

RENDER.num = (box, d) => {
  const g = h("div", { class: "nf" }), ins = [];
  d.fields.forEach((f) => { const inp = h("input", { inputmode: "decimal", autocomplete: "off", "aria-label": strip(f.l) }); ins.push(inp); g.append(h("label", { html: f.l }), h("div", { class: "nin" }, inp, h("span", {}, f.u ?? "€"))); });
  box.append(g);
  return {
    check() {
      let ok = true; const msgs = [];
      d.fields.forEach((f, i) => {
        const v = parseDE(ins[i].value), tol = f.tol ?? 0.011, good = !isNaN(v) && Math.abs(v - f.a) <= tol;
        ins[i].classList.toggle("ok", good); ins[i].classList.toggle("no", !good);
        if (!good) { ok = false; if (isNaN(v)) msgs.push(`„${strip(f.l)}“: Bitte eine Zahl eingeben – Komma ist erlaubt.`); else if (Math.abs(v - f.a) <= Math.max(1, Math.abs(f.a) * .003)) msgs.push(`„${strip(f.l)}“: Fast! Prüfe die Rundung (auf ${f.dec ?? 2} Nachkommastellen).`); else if (f.why) msgs.push(f.why); else msgs.push(`„${strip(f.l)}“ stimmt noch nicht.`); }
      });
      return { ok, msgs };
    },
    reveal() { d.fields.forEach((f, i) => { ins[i].value = fmt(f.a, f.dec ?? 2); ins[i].classList.add("ok"); ins[i].classList.remove("no"); }); },
  };
};

RENDER.choice = (box, d) => {
  const multi = Array.isArray(d.a); const order = d.noShuffle ? d.opts.map((_, i) => i) : shuffle(d.opts.map((_, i) => i));
  const sel = new Set(); const btns = {};
  const w = h("div", { class: "opts" });
  if (multi) box.append(h("p", { class: "small dim", style: "margin:-4px 0 8px" }, "Mehrere Antworten können richtig sein."));
  order.forEach((i) => { const b = h("button", { class: "opt" + (multi ? " multi" : ""), onclick: () => { if (multi) { sel.has(i) ? sel.delete(i) : sel.add(i); } else { sel.clear(); sel.add(i); } Object.entries(btns).forEach(([k, el]) => el.classList.toggle("sel", sel.has(+k))); } }, h("i"), h("span", { html: d.opts[i] })); btns[i] = b; w.append(b); });
  box.append(w);
  const right = new Set(multi ? d.a : [d.a]);
  const why = (i) => d.why && d.why[i] ? d.why[i] : null;
  return {
    check() {
      const msgs = []; Object.values(btns).forEach((b) => b.classList.remove("ok", "no"));
      if (!sel.size) return { ok: false, msgs: ["Bitte wähle eine Antwort."], noTry: true };
      let ok = sel.size === right.size && [...sel].every((i) => right.has(i));
      sel.forEach((i) => { if (!right.has(i)) { btns[i].classList.add("no"); if (why(i)) msgs.push(why(i)); } });
      if (multi && !ok && [...sel].every((i) => right.has(i))) msgs.push("Es fehlt noch mindestens eine richtige Antwort.");
      return { ok, msgs };
    },
    reveal() { sel.clear(); right.forEach((i) => { sel.add(i); btns[i].classList.add("ok", "sel"); }); },
    done() { right.forEach((i) => { btns[i].classList.add("ok"); if (why(i)) btns[i].querySelector("span").insertAdjacentHTML("beforeend", `<span class="w">${why(i)}</span>`); }); },
  };
};

RENDER.match = (box, d) => {
  const cats = d.cats.map((c) => Array.isArray(c) ? c : [c, c]); const val = []; const rows = [];
  d.rows.forEach((r, i) => {
    const chips = h("div", { class: "chips" });
    cats.forEach(([k, l]) => chips.append(h("button", { onclick: (e) => { val[i] = k; [...chips.children].forEach((b) => b.classList.toggle("sel", b === e.currentTarget)); } }, l)));
    const why = h("div", { class: "why", hidden: true, html: r.why || "" });
    const row = h("div", { class: "mrow" }, h("span", { html: r.t }), chips, why); rows.push(row); box.append(row);
  });
  const show = (all) => d.rows.forEach((r, i) => { const w = rows[i].querySelector(".why"); w.hidden = !r.why || !(all || rows[i].classList.contains("no")); });
  return {
    check() { let ok = true, miss = 0; d.rows.forEach((r, i) => { const g = val[i] === r.a; if (val[i] === undefined) miss++; rows[i].classList.toggle("ok", g); rows[i].classList.toggle("no", !g && val[i] !== undefined); if (!g) ok = false; }); show(false); return { ok, msgs: miss ? [`Noch ${miss} Zeile(n) ohne Antwort.`] : ["Rot markierte Zeilen stimmen nicht – lies die Erklärung darunter."], noTry: miss === d.rows.length }; },
    reveal() { d.rows.forEach((r, i) => { val[i] = r.a; rows[i].classList.add("ok"); rows[i].classList.remove("no"); const ci = cats.findIndex((c) => c[0] === r.a); [...rows[i].querySelector(".chips").children].forEach((b, j) => b.classList.toggle("sel", j === ci)); }); show(true); },
    done() { show(true); },
  };
};
RENDER.tf = (box, d) => RENDER.match(box, { rows: d.rows.map((r) => ({ t: r.t, a: r.a ? "y" : "n", why: r.why })), cats: [["y", (d.labels || ["richtig", "falsch"])[0]], ["n", (d.labels || ["richtig", "falsch"])[1]]] });

RENDER.sort = (box, d) => {
  const cats = d.cats.map((c) => Array.isArray(c) ? c : [c, c]);
  const pool = h("div", { class: "pool" }); const bins = h("div", { class: "bins", style: `grid-template-columns:repeat(${Math.min(cats.length, d.cols || 3)},1fr)` });
  const place = {}; let selected = null;
  box.append(h("p", { class: "small dim", style: "margin:0 0 6px" }, "Ziehen & Ablegen – oder Karte antippen und dann das Feld antippen."), pool, bins);
  const binEls = {};
  cats.forEach(([k, l]) => { const b = h("div", { class: "bin" }, h("h5", {}, l), h("div", { class: "cards" })); b.dataset.k = k; b.onclick = (e) => { if (selected != null && !e.target.closest(".card")) move(selected, k); }; binEls[k] = b; bins.append(b); });
  pool.onclick = (e) => { if (selected != null && !e.target.closest(".card")) move(selected, null); };
  const cards = shuffle(d.items.map((it, i) => i)).map((i) => {
    const it = d.items[i];
    const c = h("div", { class: "card" + (d.receipt ? " receipt" : ""), html: it.html || it.t, tabindex: 0 }); c.dataset.i = i;
    let sx, sy, drag = null;
    c.addEventListener("pointerdown", (e) => { sx = e.clientX; sy = e.clientY; c.setPointerCapture(e.pointerId); });
    c.addEventListener("pointermove", (e) => {
      if (sx == null) return;
      if (!drag && Math.hypot(e.clientX - sx, e.clientY - sy) > 6) { drag = c.cloneNode(true); drag.classList.add("drag"); drag.style.width = c.offsetWidth + "px"; document.body.append(drag); c.style.opacity = .3; }
      if (drag) { const sc = c.closest(".mb") || box.closest(".mb"); if (sc) { const rr = sc.getBoundingClientRect(); if (e.clientY > rr.bottom - 50) sc.scrollTop += 14; else if (e.clientY < rr.top + 50) sc.scrollTop -= 14; } drag.style.left = e.clientX - 20 + "px"; drag.style.top = e.clientY - 15 + "px"; Object.values(binEls).forEach((b) => b.classList.remove("over")); const t = document.elementFromPoint(e.clientX, e.clientY)?.closest(".bin"); if (t) t.classList.add("over"); }
    });
    const end = (e) => {
      if (sx == null) return; sx = null;
      if (drag) { drag.remove(); drag = null; c.style.opacity = 1; Object.values(binEls).forEach((b) => b.classList.remove("over")); const el = document.elementFromPoint(e.clientX, e.clientY); const t = el?.closest(".bin"); if (t) move(i, t.dataset.k); else if (el?.closest(".pool")) move(i, null); }
      else { selected = selected === i ? null : i; cards.forEach((x) => x.classList.toggle("sel", +x.dataset.i === selected)); Object.values(binEls).forEach((b) => b.classList.toggle("tgt", selected != null)); }
    };
    c.addEventListener("pointerup", end); c.addEventListener("pointercancel", () => { sx = null; if (drag) { drag.remove(); drag = null; c.style.opacity = 1; } });
    c.addEventListener("keydown", (e) => { const n = parseInt(e.key, 10); if (n >= 1 && n <= cats.length) move(i, cats[n - 1][0]); });
    pool.append(c); return c;
  });
  function move(i, k) { const c = cards.find((x) => +x.dataset.i === i); place[i] = k; (k ? binEls[k].querySelector(".cards") : pool).append(c); c.classList.remove("ok", "no", "sel"); selected = null; Object.values(binEls).forEach((b) => b.classList.remove("tgt")); }
  const whyList = h("div", { class: "whylist" }); box.append(whyList);
  return {
    check() {
      let ok = true; const msgs = []; let open = 0;
      d.items.forEach((it, i) => { const c = cards.find((x) => +x.dataset.i === i); if (place[i] == null) { open++; ok = false; return; } const g = place[i] === it.c; c.classList.toggle("ok", g); c.classList.toggle("no", !g); if (!g) { ok = false; msgs.push(`<b>${strip(it.t)}</b>: ${it.why || "gehört woanders hin."}`); } });
      if (open) msgs.unshift(`Es liegen noch ${open} Karte(n) im Stapel.`);
      return { ok, msgs, noTry: open === d.items.length };
    },
    reveal() { d.items.forEach((it, i) => move(i, it.c)); cards.forEach((c) => c.classList.add("ok")); this.done(); },
    done() { whyList.innerHTML = "<h4 style='margin:12px 0 4px;color:var(--tl)'>Begründungen</h4>" + d.items.filter((it) => it.why).map((it) => `<p style="margin:3px 0"><b>${strip(it.t)}</b> → ${cats.find((c) => c[0] === it.c)[1]}: ${it.why}</p>`).join(""); },
  };
};

RENDER.order = (box, d) => {
  let cur = shuffle(d.items.map((_, i) => i)); if (cur.every((v, i) => v === i)) cur.reverse();
  const list = h("div", { class: "olist" }); box.append(h("p", { class: "small dim", style: "margin:0 0 6px" }, "Mit den Pfeilen sortieren (oder ziehen)."), list);
  const draw = () => {
    list.innerHTML = "";
    cur.forEach((i, pos) => {
      const it = h("div", { class: "oi" }, h("span", { class: "n" }, pos + 1), h("span", { class: "t", html: d.items[i] }),
        h("button", { "aria-label": "nach oben", onclick: () => { if (pos > 0) { [cur[pos - 1], cur[pos]] = [cur[pos], cur[pos - 1]]; draw(); } } }, "▲"),
        h("button", { "aria-label": "nach unten", onclick: () => { if (pos < cur.length - 1) { [cur[pos + 1], cur[pos]] = [cur[pos], cur[pos + 1]]; draw(); } } }, "▼"));
      let sy = null;
      it.addEventListener("pointerdown", (e) => { if (e.target.tagName === "BUTTON") return; sy = e.clientY; it.setPointerCapture(e.pointerId); });
      it.addEventListener("pointermove", (e) => { if (sy == null) return; const dy = e.clientY - sy, hgt = it.offsetHeight + 6; if (Math.abs(dy) > hgt * .6) { const np = Math.max(0, Math.min(cur.length - 1, pos + Math.sign(dy))); if (np !== pos) { const v = cur.splice(pos, 1)[0]; cur.splice(np, 0, v); sy = null; draw(); } } });
      it.addEventListener("pointerup", () => sy = null);
      list.append(it);
    });
  };
  draw();
  return {
    check() { const els = [...list.children]; let ok = true; cur.forEach((v, p) => { const g = v === p; els[p].classList.toggle("ok", g); els[p].classList.toggle("no", !g); if (!g) ok = false; }); return { ok, msgs: ["Grün = richtige Position, rot = noch falsch."] }; },
    reveal() { cur = d.items.map((_, i) => i); draw(); [...list.children].forEach((e) => e.classList.add("ok")); },
  };
};

const WD = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"], MN = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
const dstr = (s) => { const [y, m, d] = s.split("-"); return `${+d}. ${MN[m - 1]} ${y}`; };
const wday = (s) => { const [y, m, d] = s.split("-").map(Number); return ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"][new Date(y, m - 1, d).getDay()]; };
RENDER.calendar = (box, d) => {
  let [y, m] = d.start.split("-").map(Number); let sel = null;
  const wrap = h("div", { class: "cal" }); box.append(wrap);
  const out = h("p", { class: "small", style: "margin:6px 0 0" }); box.append(out);
  const draw = () => {
    wrap.innerHTML = "";
    wrap.append(h("div", { class: "ch" }, h("button", { "aria-label": "Monat zurück", onclick: () => { m--; if (m < 1) { m = 12; y--; } draw(); } }, "‹"), h("span", {}, `${MN[m - 1]} ${y}`), h("button", { "aria-label": "Monat vor", onclick: () => { m++; if (m > 12) { m = 1; y++; } draw(); } }, "›")));
    const g = h("div", { class: "g" }); WD.forEach((w) => g.append(h("span", {}, w)));
    const first = (new Date(y, m - 1, 1).getDay() + 6) % 7, days = new Date(y, m, 0).getDate();
    for (let i = 0; i < first; i++) g.append(h("i"));
    for (let dd = 1; dd <= days; dd++) {
      const ds = `${y}-${String(m).padStart(2, "0")}-${String(dd).padStart(2, "0")}`, wdn = (first + dd - 1) % 7;
      const mk = (d.marks || []).find((x) => x.date === ds);
      g.append(h("button", { class: (wdn > 4 ? "we " : "") + (mk ? "mk " : "") + (sel === ds ? "sel" : ""), title: mk ? mk.l : "", onclick: () => { sel = ds; out.innerHTML = `Ausgewählt: <b>${wday(ds)}, ${dstr(ds)}</b>`; draw(); } }, dd));
    }
    wrap.append(g);
    if (d.marks) wrap.append(h("div", { class: "leg", html: d.marks.map((x) => `<span style="color:var(--blu)">●</span> ${x.l}: ${dstr(x.date)}`).join("<br>") }));
  };
  draw();
  return {
    check() { if (!sel) return { ok: false, msgs: ["Bitte einen Tag im Kalender anklicken."], noTry: true }; const ok = sel === d.a; return { ok, msgs: ok ? [] : [d.why || "Das Datum stimmt noch nicht. Zähle die Frist noch einmal nach."] }; },
    reveal() { sel = d.a; [y, m] = d.a.split("-").map(Number); out.innerHTML = `Richtig: <b>${wday(d.a)}, ${dstr(d.a)}</b>`; draw(); },
  };
};

RENDER.clicktext = (box, d) => {
  const doc = h("div", { class: "doc" }); const sel = new Set(); const els = [];
  if (d.before) doc.insertAdjacentHTML("beforeend", d.before);
  const tog = (i) => { sel.has(i) ? sel.delete(i) : sel.add(i); els[i].classList.toggle("sel", sel.has(i)); els[i].classList.remove("ok", "no", "miss"); };
  if (d.table) {
    const tb = h("table"); if (d.thead) tb.insertAdjacentHTML("beforeend", d.thead);
    d.segs.forEach((s, i) => { const tr = h("tr", { class: s.plain ? "" : "seg" }); s.cells.forEach((c, j) => tr.append(h("td", { class: j === s.cells.length - 1 && j > 0 ? "r" : "", html: c }))); if (!s.plain) tr.onclick = () => tog(i); els[i] = tr; tb.append(tr); });
    doc.append(tb);
  } else {
    const p = h("div", { class: "para" });
    d.segs.forEach((s, i) => { if (s.br) { p.append(h("br")); return; } const sp = h("span", { class: s.plain ? "" : "seg", html: s.t }); if (!s.plain) sp.onclick = () => tog(i); els[i] = sp; p.append(sp, " "); });
    doc.append(p);
  }
  if (d.after) doc.insertAdjacentHTML("beforeend", d.after);
  box.append(h("p", { class: "small dim", style: "margin:0 0 6px" }, d.hintline || "Klicke die betroffenen Stellen an (nochmal klicken = abwählen)."), doc);
  return {
    check() {
      if (!sel.size) return { ok: false, msgs: ["Markiere zuerst mindestens eine Stelle."], noTry: true };
      let ok = true; const msgs = []; let miss = 0;
      d.segs.forEach((s, i) => { if (!els[i] || s.plain) return; els[i].classList.remove("ok", "no", "miss"); if (sel.has(i) && s.bad) els[i].classList.add("ok"); else if (sel.has(i) && !s.bad) { els[i].classList.add("no"); ok = false; msgs.push(s.why || "Eine markierte Stelle ist in Ordnung."); } else if (!sel.has(i) && s.bad) { ok = false; miss++; } });
      if (miss) msgs.push(`Es fehlt noch ${miss} Stelle(n).`);
      return { ok, msgs };
    },
    reveal() { sel.clear(); d.segs.forEach((s, i) => { if (!els[i] || s.plain) return; els[i].classList.remove("sel", "no"); if (s.bad) { sel.add(i); els[i].classList.add("ok"); } }); },
    done() { },
  };
};

RENDER.cloze = (box, d) => {
  const w = h("div", { class: "cloze" }); const sels = [];
  d.text.split(/(\{\{[^}]+\}\})/).forEach((part) => {
    const m = part.match(/^\{\{(.+)\}\}$/);
    if (!m) { w.insertAdjacentHTML("beforeend", md(part)); return; }
    const opts = m[1].split("|"); const right = opts.find((o) => o.startsWith("*")).slice(1);
    const s = h("select", {}, h("option", { value: "" }, "— wählen —"), ...shuffle(opts.map((o) => o.replace(/^\*/, ""))).map((o) => h("option", { value: o }, o)));
    s.dataset.a = right; sels.push(s); w.append(s);
  });
  box.append(w);
  return {
    check() { let ok = true, open = 0; sels.forEach((s) => { const g = s.value === s.dataset.a; if (!s.value) open++; s.classList.toggle("ok", g); s.classList.toggle("no", !g && !!s.value); if (!g) ok = false; }); return { ok, msgs: open ? [`Noch ${open} Lücke(n) offen.`] : ["Rot markierte Lücken stimmen nicht."], noTry: open === sels.length }; },
    reveal() { sels.forEach((s) => { s.value = s.dataset.a; s.classList.add("ok"); s.classList.remove("no"); }); },
  };
};

RENDER.build = (box, d) => {
  const built = h("div", { class: "built" }); const pick = h("div", { class: "blocks" }); const chosen = [];
  const order = shuffle(d.blocks.map((_, i) => i)); const btn = {};
  const draw = () => {
    built.innerHTML = d.head || ""; if (!chosen.length) built.insertAdjacentHTML("beforeend", `<span class="ph">${d.ph || "Wähle unten die passenden Bausteine in der richtigen Reihenfolge."}</span>`);
    chosen.forEach((i, p) => built.append(h("span", { class: "blk", title: "Klicken zum Entfernen", onclick: () => { chosen.splice(p, 1); draw(); } , html: d.blocks[i].t })));
    if (d.foot) built.insertAdjacentHTML("beforeend", d.foot);
    Object.entries(btn).forEach(([i, b]) => b.classList.toggle("used", chosen.includes(+i)));
  };
  order.forEach((i) => { const b = h("button", { onclick: () => { chosen.push(i); draw(); }, html: d.blocks[i].t }); btn[i] = b; pick.append(b); });
  box.append(built, h("p", { class: "small dim", style: "margin:0 0 6px" }, "Bausteine (nicht alle passen):"), pick); draw();
  const good = d.blocks.map((b, i) => b.ok ? i : -1).filter((i) => i >= 0);
  return {
    check() {
      if (!chosen.length) return { ok: false, msgs: ["Wähle Bausteine aus."], noTry: true };
      const msgs = []; let ok = true;
      chosen.forEach((i) => { if (!d.blocks[i].ok) { ok = false; msgs.push(`„${strip(d.blocks[i].t).slice(0, 60)}…“ – ${d.blocks[i].why || "passt nicht in dieses Schreiben."}`); } });
      const missing = good.filter((i) => !chosen.includes(i));
      if (missing.length) { ok = false; msgs.push(`Es fehlt noch ${missing.length} wichtiger Baustein.`); }
      if (ok && d.ordered !== false && chosen.join() !== good.join()) { ok = false; msgs.push("Die Bausteine stimmen – aber die Reihenfolge noch nicht."); }
      [...built.querySelectorAll(".blk")].forEach((e, p) => e.classList.toggle("no", !d.blocks[chosen[p]].ok));
      return { ok, msgs };
    },
    reveal() { chosen.length = 0; good.forEach((i) => chosen.push(i)); draw(); },
  };
};

RENDER.cases = (box, d) => {
  const grid = h("div", { class: "cases" }); const val = d.cases.map((c) => c.qs.map(() => undefined)); const els = [];
  d.cases.forEach((c, ci) => {
    const card = h("div", { class: "case" }, h("h5", { html: c.title }));
    const dl = h("dl"); (c.info || []).forEach(([k, v]) => dl.append(h("dt", {}, k), h("dd", { html: v }))); card.append(dl);
    c.qs.forEach((q, qi) => { card.append(h("div", { class: "qq" }, q.l)); const chips = h("div", { class: "chips" }); q.o.forEach((o, oi) => chips.append(h("button", { onclick: (e) => { val[ci][qi] = oi; [...chips.children].forEach((b) => b.classList.toggle("sel", b === e.currentTarget)); } }, o))); card.append(chips); });
    card.append(h("div", { class: "why", hidden: true, html: c.why || "" })); els.push(card); grid.append(card);
  });
  box.append(grid);
  return {
    check() { let ok = true, open = 0; d.cases.forEach((c, ci) => { const g = c.qs.every((q, qi) => val[ci][qi] === q.a); if (c.qs.some((q, qi) => val[ci][qi] === undefined)) open++; els[ci].classList.toggle("ok", g); els[ci].classList.toggle("no", !g); els[ci].querySelector(".why").hidden = g; if (!g) ok = false; }); return { ok, msgs: open ? [`Noch ${open} Akte(n) unvollständig.`] : ["Rot umrandete Akten stimmen noch nicht – die Begründung steht in der Akte."], noTry: open === d.cases.length }; },
    reveal() { d.cases.forEach((c, ci) => { c.qs.forEach((q, qi) => { val[ci][qi] = q.a; [...els[ci].querySelectorAll(".chips")[qi].children].forEach((b, j) => b.classList.toggle("sel", j === q.a)); }); els[ci].classList.add("ok"); els[ci].classList.remove("no"); els[ci].querySelector(".why").hidden = false; }); },
    done() { els.forEach((e) => e.querySelector(".why").hidden = false); },
  };
};

RENDER.combo = (box, d) => {
  const parts = d.parts.map((p, i) => { const sec = h("div", { style: "margin:0 0 18px" }); if (p.q) sec.append(h("div", { class: "q", html: `<span style="color:var(--or)">${String.fromCharCode(97 + i)})</span> ${p.q}` })); if (p.info) sec.insertAdjacentHTML("beforeend", p.info); box.append(sec); return RENDER[p.type](sec, p); });
  return {
    check() { let ok = true; const msgs = []; let noTry = true; parts.forEach((p, i) => { const r = p.check(); if (!r.ok) { ok = false; r.msgs.forEach((m) => msgs.push(`${String.fromCharCode(97 + i)}) ${m}`)); } if (!r.noTry) noTry = false; }); return { ok, msgs, noTry }; },
    reveal() { parts.forEach((p) => p.reveal()); parts.forEach((p) => p.done && p.done()); },
    done() { parts.forEach((p) => p.done && p.done()); },
  };
};

/* ---------------- Ablauf einer Aufgabe ---------------- */
function storyBlock(who, text) { const c = pCanvas(who); return h("div", { class: "story" }, c, h("p", { html: `<b class="who">${CH[who].name}:</b> ${md(text)}` })); }
function docBlock(doc) { return h("div", { class: "doc", html: typeof doc === "function" ? doc() : DOCS[doc] ? DOCS[doc].html() : doc }); }

function recordTask(id, def, res, training) {
  if (training) { S.training[id] = (S.training[id] || 0) + 1; save(); return 0; }
  const max = maxXP(def); const prev = S.tasks[id];
  if (prev && prev.solved) return 0;
  S.tasks[id] = Object.assign({ max, tp: def.tp }, res); addXP(res.xp, def.title); save(); return res.xp;
}

function runTask(id, opt = {}) {
  const d = TASKS[id]; if (!d) { console.warn("Aufgabe fehlt", id); return Promise.resolve({}); }
  const training = !!opt.training || !!(S.tasks[id] && S.tasks[id].solved);
  return new Promise((resolve) => {
    let tries = 0, hints = 0, revealed = false, finished = false; const max = maxXP(d);
    const chipT = { k: d.tp, t: (d.side ? "Nebenmission · " : "") + TOPICS[d.tp] };
    if (d.type === "sim") {
      openModal({ title: d.title, chip: chipT, size: d.size || "", closable: false, body: (mb, mf, close) => {
        const finish = (ratio, html) => {
          ratio = Math.max(0, Math.min(1, ratio)); const xp = Math.round(max * ratio);
          const got = recordTask(id, d, { solved: true, first: ratio >= .8, xp, hints: 0, tries: 0 }, training);
          mf.innerHTML = ""; mb.append(h("div", { class: "fb ok", html: `<h3>Abgeschlossen</h3>${html || ""}<p class="small dim">${training ? "Training – keine XP." : `Bewertung: ${Math.round(ratio * 100)} % · +${got} XP`}</p>` }));
          mf.append(h("button", { class: "btn pri", onclick: () => { close(); resolve({ ok: true, ratio }); } }, "Weiter")); mb.scrollTop = 1e6; beep("ok");
        };
        d.sim(mb, mf, finish, { training });
      } });
      return;
    }
    openModal({ title: d.title, chip: chipT, size: d.size || "", closable: false, body: (mb, mf, close) => {
      if (d.who && d.say) mb.append(storyBlock(d.who, d.say));
      if (d.info) mb.insertAdjacentHTML("beforeend", d.info);
      let area = mb;
      if (d.doc) { const wrap = h("div", { class: "docwrap" }); wrap.append(docBlock(d.doc)); area = h("div", { class: "tk" }); wrap.append(area); mb.append(wrap); }
      if (d.q) area.append(h("div", { class: "q", html: d.q }));
      const R = RENDER[d.type](area, d);
      const hintBox = h("div"); const fbBox = h("div"); area.append(hintBox, fbBox);
      const bHint = h("button", { class: "btn", onclick: () => { if (hints >= (d.hints || []).length) return; hintBox.append(h("div", { class: "hintbox", html: `<b>Denkanstoß ${hints + 1}:</b> ${md(d.hints[hints])}` })); hints++; S.hints++; bHint.textContent = hints >= d.hints.length ? "Keine weiteren Hinweise" : `Hinweis (${hints + 1}/${d.hints.length})`; bHint.disabled = hints >= d.hints.length; } }, d.hints && d.hints.length ? `Hinweis (1/${d.hints.length})` : "Hinweis");
      if (!d.hints || !d.hints.length) bHint.disabled = true;
      const bCalc = h("button", { class: "btn", onclick: () => openPhone("calc") }, "Rechner");
      const bLex = h("button", { class: "btn", onclick: () => openPhone("lex") }, "Wissen");
      const bDoc = h("button", { class: "btn", onclick: () => openPhone("docs"), hidden: !S.docs.length }, "Akten");
      const bSol = h("button", { class: "btn ghost", hidden: true, onclick: () => { revealed = true; R.reveal(); finish(); } }, "Lösung zeigen");
      const bCheck = h("button", { class: "btn pri", onclick: () => {
        if (finished) return;
        const r = R.check(); fbBox.innerHTML = "";
        if (r.ok) { finish(); return; }
        if (!r.noTry) tries++;
        beep("no");
        const tip = tries >= 2 ? "Lass dir ruhig einen Hinweis geben oder schau im Wissensarchiv nach – das kostet nichts außer ein paar XP." : "Noch nicht ganz. Prüfe die markierten Stellen und versuche es noch einmal.";
        fbBox.append(h("div", { class: "fb no", html: `<h3>Noch nicht richtig</h3>${r.msgs.length ? "<ul>" + r.msgs.map((m) => `<li>${m}</li>`).join("") + "</ul>" : ""}<p class="small">${tip}</p>` }));
        if (tries >= 2) bSol.hidden = false;
        fbBox.scrollIntoView({ block: "nearest", behavior: "smooth" });
      } }, "Prüfen");
      mf.append(bHint, bCalc, bLex, bDoc, h("span", { class: "sp", html: training ? "Training – ohne XP" : `bis zu ${max} XP` }), bSol, bCheck);
      function finish() {
        finished = true;
        const mult = revealed ? .1 : (tries === 0 ? 1 : tries === 1 ? .6 : .35) * Math.max(.4, 1 - .2 * hints);
        const xp = Math.round(max * mult);
        const got = recordTask(id, d, { solved: true, first: tries === 0 && !revealed, xp, hints, tries, revealed }, training);
        R.done && R.done();
        fbBox.innerHTML = ""; beep(revealed ? "click" : "ok");
        fbBox.append(h("div", { class: "fb ok", html: `<h3>${revealed ? "Lösung" : tries === 0 ? "Richtig!" : "Geschafft!"}</h3>${d.explain ? `<p>${md(d.explain)}</p>` : ""}<p class="small dim">${training ? "Training – keine XP." : `+${got} XP${tries ? ` (nach ${tries} Fehlversuch${tries > 1 ? "en" : ""})` : ""}${hints ? ` · ${hints} Hinweis(e)` : ""}`}</p>` }));
        if (d.unlock) unlockLex(d.unlock);
        mf.innerHTML = ""; mf.append(bCalc, bLex, h("span", { class: "sp" }), h("button", { class: "btn pri", onclick: () => { close(); resolve({ ok: true, xp: got, first: tries === 0 && !revealed }); } }, "Weiter"));
        setTimeout(() => { fbBox.scrollIntoView({ block: "nearest", behavior: "smooth" }); mf.querySelector(".btn.pri").focus(); }, 30);
      }
    } });
  });
}
