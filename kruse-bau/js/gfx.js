/* Engelshove Bau – Grafik: Stadtkarte, Sprites, Porträts, Innenräume (alles prozedurale Pixel-Art) */
"use strict";
const G = (() => {
  const TS = 16, MW = 96, MH = 62;
  const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const R = (c, x, y, w, h, col) => { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
  function sh(hex, a) { // a: -1..1 abdunkeln/aufhellen
    let n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    const f = (v) => Math.max(0, Math.min(255, Math.round(a < 0 ? v * (1 + a) : v + (255 - v) * a)));
    return "#" + ((1 << 24) | (f(r) << 16) | (f(g) << 8) | f(b)).toString(16).slice(1);
  }
  const OL = "#1b1c20";

  /* ---------------- Karte ---------------- */
  const GR = 0, RD = 1, SW = 2, BL = 3, GV = 4, SA = 5, WA = 6, PA = 7, PK = 8;
  const tiles = new Uint8Array(MW * MH), solid = new Uint8Array(MW * MH);
  const ti = (x, y) => (x < 0 || y < 0 || x >= MW || y >= MH) ? -1 : tiles[y * MW + x];
  const setT = (x, y, t) => { if (x >= 0 && y >= 0 && x < MW && y < MH) tiles[y * MW + x] = t; };
  const fill = (x0, y0, x1, y1, t) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) setT(x, y, t); };
  const sol = (x0, y0, x1, y1, v = 1) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (x >= 0 && y >= 0 && x < MW && y < MH) solid[y * MW + x] = v; };
  const HR = [11, 27, 45], VR = [14, 38, 54, 72];

  // Orte: Gebäude (Kacheln), Tür, Auslöser
  const LOCS = {
    wohnung:   { name: "Adems Wohnung", b: [2, 2, 9, 6], roof: "#8b4a3c", kind: "tile", door: [6, 7], trig: [6, 8], sign: "Lindenstr. 12" },
    bank:      { name: "Bank", b: [18, 3, 8, 5], roof: "#5d6470", kind: "flat", door: [21, 7], trig: [21, 8], sign: "SPARKASSE AM RING" },
    kleidung:  { name: "Bekleidungsgeschäft", b: [28, 3, 8, 5], roof: "#6b5a7a", kind: "flat", door: [31, 7], trig: [31, 8], sign: "MODE BRINKMANN" },
    autohaus:  { name: "Autohaus", b: [42, 2, 8, 5], roof: "#4f6a80", kind: "glass", door: [45, 6], trig: [45, 7], sign: "AUTOHAUS MEYER" },
    finanzamt: { name: "Finanzamt", b: [2, 15, 9, 8], roof: "#6a6e66", kind: "flat", door: [6, 22], trig: [6, 23], sign: "FINANZAMT" },
    buero:     { name: "Büro von Herrn Engelshove", b: null, door: [19, 18], trig: [19, 19], sign: "Büro" },
    lohn:      { name: "Lohnbuchhaltung", b: null, door: [22, 18], trig: [22, 19], sign: "Lohn" },
    pause:     { name: "Pausenraum", b: null, door: [25, 18], trig: [25, 19], sign: "Pause" },
    br:        { name: "Betriebsratsbüro", b: null, door: [28, 18], trig: [28, 19], sign: "BR" },
    betriebshof:{ name: "Engelshove Bau – Betriebshof", b: null, door: null, trig: [27, 22], sign: "" },
    igbau:     { name: "IG-BAU-Büro", b: [42, 15, 5, 6], roof: "#7a3a3a", kind: "flat", door: [44, 20], trig: [44, 21], sign: "IG BAU" },
    agentur:   { name: "Agentur für Arbeit", b: [48, 15, 5, 8], roof: "#3c5a8a", kind: "flat", door: [50, 22], trig: [50, 23], sign: "AGENTUR" },
    gericht:   { name: "Arbeitsgericht", b: [57, 15, 7, 8], roof: "#7a7266", kind: "flat", door: [60, 22], trig: [60, 23], sign: "ARBEITSGERICHT" },
    baustelle: { name: "Baustelle", b: null, door: null, trig: [27, 32], sign: "" },
    cafe:      { name: "Café Mörtel", b: [65, 16, 6, 6], roof: "#6a4a32", kind: "tile", door: [67, 21], trig: [67, 22], sign: "CAFÉ MÖRTEL" },
    spielothek:{ name: "Spielothek", b: [65, 31, 6, 6], roof: "#4a2a5a", kind: "flat", door: [67, 36], trig: [67, 37], sign: "SPIELOTHEK" },
    baustoff:  { name: "Baustoffhandel", b: [75, 2, 12, 6], roof: "#5a6a3a", kind: "flat", door: [80, 7], trig: [80, 8], sign: "BAUSTOFFE ORTMANN" },
    krankenhaus:{ name: "Krankenhaus", b: [75, 15, 14, 8], roof: "#c8c8c0", kind: "flat", door: [81, 22], trig: [81, 23], sign: "KRANKENHAUS" },
  };

  function buildMap() {
    tiles.fill(GR); solid.fill(0);
    HR.forEach((r) => fill(0, r, MW - 1, r + 1, RD));
    VR.forEach((c) => fill(c, 0, c + 1, MH - 1, RD));
    for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) {
      if (ti(x, y) === RD) continue;
      if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => ti(x + dx, y + dy) === RD)) setT(x, y, SW);
    }
    // Engelshove-Bau-Hof
    fill(17, 19, 36, 25, GV);
    fill(17, 14, 36, 18, BL); sol(17, 14, 36, 18);
    sol(17, 19, 17, 25); sol(36, 19, 36, 21); sol(36, 24, 36, 25); sol(17, 25, 25, 25); sol(29, 25, 36, 25);
    sol(31, 20, 33, 21); sol(19, 23, 21, 24); sol(23, 23, 24, 23); sol(34, 23, 35, 24);
    // Baustelle
    fill(17, 30, 36, 43, SA);
    sol(17, 30, 17, 43); sol(36, 30, 36, 43); sol(17, 43, 36, 43); sol(17, 30, 25, 30); sol(28, 30, 36, 30);
    sol(21, 31, 24, 32); sol(19, 35, 30, 41); sol(33, 34, 34, 35); sol(31, 32, 31, 32); sol(32, 38, 34, 40);
    // Gebäude
    Object.values(LOCS).forEach((L) => { if (L.b) { const [x, y, w, h] = L.b; fill(x, y, x + w - 1, y + h - 1, BL); sol(x, y, x + w - 1, y + h - 1); } });
    // Wege zu Türen
    [[6, 8, 6, 9], [21, 8, 21, 9], [31, 8, 31, 9], [6, 23, 6, 25], [44, 21, 44, 25], [50, 23, 50, 25], [60, 23, 60, 25], [67, 22, 67, 25], [67, 37, 67, 43], [80, 8, 80, 9], [81, 23, 81, 25]].forEach(([a, b, c, d]) => fill(a, b, c, d, PA));
    // Parkplatz Autohaus
    fill(41, 7, 52, 9, PK); sol(42, 8, 42, 9); sol(44, 8, 44, 9); sol(48, 8, 48, 9); sol(50, 8, 50, 9);
    // Teiche
    fill(44, 34, 50, 39, WA); sol(44, 34, 50, 39); fill(22, 51, 31, 56, WA); sol(22, 51, 31, 56);
    // Lagerplatz Baustoffhandel
    sol(88, 2, 89, 3); sol(91, 2, 92, 3); sol(88, 6, 89, 7); sol(91, 6, 94, 7);
    // Häuser
    HOUSES.forEach(([x, y, w, h]) => { fill(x, y, x + w - 1, y + h - 1, BL); sol(x, y, x + w - 1, y + h - 1); });
    // Bäume
    TREES.length = 0;
    const r = rng(7);
    const tryTree = (x, y) => { if (ti(x, y) === GR && !solid[y * MW + x] && ![[0,1],[1,0],[0,-1],[-1,0]].some(([dx,dy]) => ti(x+dx,y+dy) === PA)) { TREES.push([x, y]); solid[y * MW + x] = 1; } };
    for (let i = 0; i < 560; i++) { const x = Math.floor(r() * MW), y = Math.floor(r() * MH); if (r() < 0.55) tryTree(x, y); }
    // Spawn-Zone frei halten
    [[6, 9], [7, 9], [5, 9], [9, 9], [10, 9]].forEach(([x, y]) => { solid[y * MW + x] = 0; const k = TREES.findIndex((t) => t[0] === x && t[1] === y); if (k >= 0) TREES.splice(k, 1); });
  }
  const HOUSES = [[58, 2, 5, 5], [1, 31, 5, 4], [7, 31, 5, 4], [1, 37, 5, 5], [7, 38, 5, 4], [58, 31, 5, 5], [58, 38, 5, 4], [41, 41, 4, 2], [64, 2, 6, 5], [58, 49, 5, 4], [64, 50, 5, 5], [76, 31, 6, 5], [84, 31, 6, 5], [76, 38, 6, 4], [86, 38, 6, 4], [77, 49, 6, 5], [86, 50, 6, 5], [1, 49, 5, 5], [7, 50, 5, 4], [42, 49, 5, 4], [48, 52, 4, 5], [90, 16, 5, 5], [1, 56, 5, 4], [58, 56, 6, 4]];
  const TREES = [];

  let MAPC = null;
  function renderMap() {
    const cv = document.createElement("canvas"); cv.width = MW * TS; cv.height = MH * TS;
    const c = cv.getContext("2d"); const r = rng(42);
    for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) {
      const t = ti(x, y), px = x * TS, py = y * TS;
      if (t === GR || t === BL) { R(c, px, py, TS, TS, (x + y) % 2 ? "#4c7a3a" : "#4f7d3c"); for (let i = 0; i < 7; i++) R(c, px + r() * 15, py + r() * 15, 1, 2, r() < .5 ? "#3f6c31" : "#5f8f48"); if (r() < .05) R(c, px + r() * 13, py + r() * 13, 2, 2, ["#e8d25a", "#e0e0e0", "#d97ab0"][Math.floor(r() * 3)]); }
      else if (t === RD || t === PK) { R(c, px, py, TS, TS, "#3a3c42"); for (let i = 0; i < 10; i++) R(c, px + r() * 16, py + r() * 16, 1, 1, r() < .5 ? "#34363b" : "#44464c"); }
      else if (t === SW) { R(c, px, py, TS, TS, "#a19c90"); R(c, px, py, TS, 1, "#8f8a7f"); R(c, px, py, 1, TS, "#8f8a7f"); R(c, px + 8, py, 1, TS, "#97928678"); if (r() < .15) R(c, px + r() * 14, py + r() * 14, 2, 1, "#8a857a"); }
      else if (t === GV) { R(c, px, py, TS, TS, "#867a66"); for (let i = 0; i < 14; i++) R(c, px + r() * 16, py + r() * 16, 1, 1, r() < .5 ? "#76694f" : "#9a8e78"); }
      else if (t === SA) { R(c, px, py, TS, TS, "#c4a46a"); for (let i = 0; i < 12; i++) R(c, px + r() * 16, py + r() * 16, 1, 1, r() < .5 ? "#b08f58" : "#d6b880"); }
      else if (t === WA) { R(c, px, py, TS, TS, "#3a6a8a"); if (r() < .4) R(c, px + r() * 10, py + r() * 14, 5, 1, "#5a8aaa"); }
      else if (t === PA) { R(c, px, py, TS, TS, "#b3a991"); R(c, px + 3, py, 1, TS, "#a39980"); R(c, px + 12, py, 1, TS, "#a39980"); }
    }
    // Bordsteine
    for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) if (ti(x, y) === SW) {
      if (ti(x, y + 1) === RD) R(c, x * TS, y * TS + 14, TS, 2, "#6f6b62");
      if (ti(x, y - 1) === RD) R(c, x * TS, y * TS, TS, 2, "#6f6b62");
      if (ti(x + 1, y) === RD) R(c, x * TS + 14, y * TS, 2, TS, "#6f6b62");
      if (ti(x - 1, y) === RD) R(c, x * TS, y * TS, 2, TS, "#6f6b62");
    }
    // Fahrbahnmarkierungen
    HR.forEach((row) => { for (let x = 0; x < MW * TS; x += 12) { const tx = Math.floor(x / TS); if (VR.some((v) => tx >= v - 1 && tx <= v + 2)) continue; R(c, x, (row + 1) * TS - 1, 6, 2, "#d9d0a0"); } });
    VR.forEach((col) => { for (let y = 0; y < MH * TS; y += 12) { const ty = Math.floor(y / TS); if (HR.some((h) => ty >= h - 1 && ty <= h + 2)) continue; R(c, (col + 1) * TS - 1, y, 2, 6, "#d9d0a0"); } });
    // Zebrastreifen
    HR.forEach((row) => VR.forEach((col) => {
      for (let i = 0; i < 2 * TS; i += 4) { R(c, (col - 1) * TS + 2, row * TS + i, 12, 2, "#cfcfc8"); R(c, (col + 2) * TS + 2, row * TS + i, 12, 2, "#cfcfc8"); R(c, col * TS + i, (row - 1) * TS + 2, 2, 12, "#cfcfc8"); R(c, col * TS + i, (row + 2) * TS + 2, 2, 12, "#cfcfc8"); }
    }));
    // Parkplatz-Linien
    for (let x = 41; x <= 52; x += 2) R(c, x * TS, 7 * TS + 4, 1, 40, "#d8d8d0");
    // Hof-Zaun
    const fence = (x0, y0, x1, y1) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const px = x * TS, py = y * TS; if (x0 === x1) { R(c, px + 7, py, 2, TS, "#5a5f66"); for (let k = 0; k < 16; k += 4) R(c, px + 5, py + k, 6, 1, "#7b8088"); } else { R(c, px, py + 7, TS, 2, "#5a5f66"); for (let k = 0; k < 16; k += 4) R(c, px + k, py + 5, 1, 6, "#7b8088"); } } };
    fence(17, 19, 17, 25); fence(36, 19, 36, 21); fence(36, 24, 36, 25); fence(17, 25, 25, 25); fence(29, 25, 36, 25);
    fence(17, 30, 17, 43); fence(36, 30, 36, 43); fence(17, 43, 36, 43); fence(17, 30, 25, 30); fence(28, 30, 36, 30);
    // Gebäude
    Object.entries(LOCS).forEach(([id, L]) => { if (L.b) drawBuilding(c, L, r); });
    drawKruseBau(c, r);
    HOUSES.forEach(([x, y, w, h], i) => drawBuilding(c, { b: [x, y, w, h], roof: ["#8b4a3c", "#6b4a3a", "#7a5a48", "#5a5f6a", "#8b5a3c", "#6a4a52", "#7a3c3c", "#556070"][i % 8], kind: i % 3 === 2 ? "flat" : "tile" }, r));
    drawBaustelle(c, r);
    // Hof-Inventar
    drawTruck(c, 31 * TS, 20 * TS, "#e0e0dc", true); drawContainer(c, 19 * TS, 23 * TS, "#3a6a8a"); drawPallet(c, 23 * TS, 23 * TS); drawPallet(c, 24 * TS, 23 * TS);
    drawContainer(c, 34 * TS, 23 * TS, "#8a5a2a", true);
    R(c, 26 * TS + 2, 21 * TS + 4, 28, 6, "#6a4a2a"); R(c, 26 * TS + 2, 21 * TS + 10, 2, 4, "#4a321c"); R(c, 26 * TS + 26, 21 * TS + 10, 2, 4, "#4a321c");
    // Baustoffhandel: Lagerplatz
    [[88, 2], [91, 2], [88, 6], [91, 6], [93, 6]].forEach(([x, y], i) => { drawPallet(c, x * TS, y * TS, i % 2 === 0); drawPallet(c, x * TS + 16, y * TS, i % 2 === 1); drawPallet(c, x * TS, y * TS + 16, true); drawPallet(c, x * TS + 16, y * TS + 16, false); });
    // Krankenhaus: Landeplatz (H)
    { const hx = 84 * TS, hy = 16 * TS + 6; c.fillStyle = "#3a6a4a"; c.beginPath(); c.arc(hx + 14, hy + 14, 14, 0, 7); c.fill(); c.fillStyle = "#fff"; c.fillRect(hx + 7, hy + 5, 3, 18); c.fillRect(hx + 18, hy + 5, 3, 18); c.fillRect(hx + 7, hy + 12, 14, 3); }
    // Teich-Rand, Parkbänke
    R(c, 44 * TS - 2, 34 * TS - 2, 7 * TS + 4, 2, "#7a7466"); R(c, 44 * TS - 2, 40 * TS, 7 * TS + 4, 2, "#7a7466");
    // Autohaus-Parkplatz Autos
    [[42, 8, "#c03a30"], [44, 8, "#2a5aa0"], [48, 8, "#d8d8d8"], [50, 8, "#2a2a2e"]].forEach(([x, y, col]) => drawCar(c, x * TS + 3, y * TS + 2, col, "v"));
    // Bäume
    TREES.forEach(([x, y]) => drawTree(c, x * TS, y * TS, r));
    MAPC = cv; return cv;
  }

  function drawBuilding(c, L, r) {
    const [x, y, w, h] = L.b, px = x * TS, py = y * TS, pw = w * TS, ph = h * TS;
    c.fillStyle = "#0000004a"; c.fillRect(px + 5, py + 5, pw, ph);
    const base = L.roof || "#666";
    R(c, px, py, pw, ph, OL); R(c, px + 1, py + 1, pw - 2, ph - 2, base);
    if (L.kind === "tile") {
      for (let yy = py + 3; yy < py + ph - 2; yy += 3) R(c, px + 2, yy, pw - 4, 1, sh(base, -.22));
      R(c, px + 1, py + ph / 2 - 1, pw - 2, 2, sh(base, -.35)); R(c, px + 1, py + 1, pw - 2, 2, sh(base, .18));
      R(c, px + pw - 18, py + 4, 6, 7, "#6a5a52"); R(c, px + pw - 17, py + 4, 4, 2, "#3a3230");
    } else if (L.kind === "glass") {
      R(c, px + 2, py + 2, pw - 4, ph - 4, "#7fa8c4"); for (let xx = px + 2; xx < px + pw - 2; xx += 10) R(c, xx, py + 2, 1, ph - 4, "#4f6a80");
      R(c, px + 2, py + 2, pw - 4, 3, "#a8cce0");
    } else {
      R(c, px + 2, py + 2, pw - 4, ph - 4, sh(base, .08)); R(c, px + 2, py + 2, pw - 4, 2, sh(base, .25));
      for (let i = 0; i < pw * ph / 90; i++) R(c, px + 3 + r() * (pw - 6), py + 3 + r() * (ph - 6), 1, 1, sh(base, -.15));
      const ac = Math.max(1, Math.floor(w / 4)); for (let i = 0; i < ac; i++) { const ax = px + 8 + i * (pw - 20) / ac, ay = py + 6 + (i % 2) * 8; R(c, ax, ay, 10, 8, "#9aa0a6"); R(c, ax + 1, ay + 1, 8, 6, "#b8bec4"); R(c, ax + 3, ay + 3, 4, 2, "#6a7076"); }
      if (w >= 7) { R(c, px + pw - 22, py + ph - 20, 14, 10, "#2c3a52"); for (let k = 0; k < 14; k += 3) R(c, px + pw - 22 + k, py + ph - 20, 1, 10, "#4a6a92"); }
    }
    if (L.door) { const dx = L.door[0] * TS, dy = L.door[1] * TS; R(c, dx + 3, dy + 10, 10, 6, OL); R(c, dx + 4, dy + 11, 8, 5, "#4a3222"); R(c, dx + 2, dy + 8, 12, 2, sh(base, -.4)); }
    if (L.sign) signText(c, L.sign, px + pw / 2, py + ph - 11);
  }
  function signText(c, t, cx, y, col = "#f2e8d0", bg = "#1b1c20d0") {
    c.font = "8px Silkscreen, monospace"; c.textBaseline = "top"; const w = Math.ceil(c.measureText(t).width);
    R(c, cx - w / 2 - 3, y - 1, w + 6, 10, bg); c.fillStyle = col; c.fillText(t, Math.round(cx - w / 2), y);
  }
  function drawKruseBau(c, r) {
    const px = 17 * TS, py = 14 * TS, pw = 14 * TS, ph = 5 * TS;
    c.fillStyle = "#0000004a"; c.fillRect(px + 5, py + 5, pw, ph);
    R(c, px, py, pw, ph, OL); R(c, px + 1, py + 1, pw - 2, ph - 2, "#7a7f88"); R(c, px + 2, py + 2, pw - 4, 2, "#959aa2");
    for (let i = 0; i < 60; i++) R(c, px + 3 + r() * (pw - 6), py + 3 + r() * (ph - 6), 1, 1, "#6a6f78");
    for (let i = 0; i < 3; i++) { const ax = px + 30 + i * 60; R(c, ax, py + 10, 12, 9, "#9aa0a6"); R(c, ax + 2, py + 12, 8, 5, "#6a7076"); }
    R(c, px + 8, py + 24, 84, 14, "#c0562f"); R(c, px + 8, py + 24, 84, 2, "#e07a4f"); // Logo-Fläche
    c.font = "8px Silkscreen, monospace"; c.fillStyle = "#fff"; c.textBaseline = "top"; c.fillText("ENGELSHOVE BAU", px + 12, py + 27);
    // Lagerhalle
    const lx = 31 * TS, lw = 6 * TS; R(c, lx, py, lw, ph, OL); R(c, lx + 1, py + 1, lw - 2, ph - 2, "#8a6a4a");
    for (let xx = lx + 3; xx < lx + lw - 2; xx += 4) R(c, xx, py + 2, 1, ph - 4, "#735638");
    ["buero", "lohn", "pause", "br"].forEach((id) => { const L = LOCS[id]; const dx = L.door[0] * TS, dy = L.door[1] * TS; R(c, dx + 3, dy + 9, 10, 7, OL); R(c, dx + 4, dy + 10, 8, 6, id === "br" ? "#2a4a6a" : "#3a3f48"); signText(c, L.sign, dx + 8, dy - 1, "#fff", "#c0562fdd"); });
  }
  function drawBaustelle(c, r) {
    // Rohbau
    const x = 19 * TS, y = 35 * TS, w = 12 * TS, h = 7 * TS;
    c.fillStyle = "#0000003a"; c.fillRect(x + 5, y + 5, w, h);
    R(c, x, y, w, h, "#9a9690"); R(c, x + 6, y + 6, w - 12, h - 12, "#b8b2a6");
    for (let yy = y; yy < y + h; yy += 4) for (let xx = x + ((yy / 4) % 2) * 4; xx < x + w; xx += 8) { R(c, xx, yy, 7, 3, "#c0562f"); }
    R(c, x + 6, y + 6, w - 12, h - 12, "#b8b2a6");
    for (let xx = x + 20; xx < x + w - 10; xx += 40) R(c, xx, y + 6, 4, h - 12, "#8f8a80");
    // Gerüst
    for (let xx = x - 3; xx <= x + w; xx += 12) R(c, xx, y - 4, 2, h + 8, "#d0a030");
    R(c, x - 4, y - 4, w + 8, 2, "#d0a030"); R(c, x - 4, y + h + 2, w + 8, 2, "#d0a030");
    // Baucontainer
    drawContainer(c, 21 * TS, 31 * TS, "#e0e0dc", false, 4);
    signText(c, "BAULEITUNG", 23 * TS, 31 * TS + 4, "#222", "#f2a33a");
    // Kran
    R(c, 33 * TS, 34 * TS, 32, 32, "#5a5f66"); R(c, 33 * TS + 4, 34 * TS + 4, 24, 24, "#e0b020");
    for (let k = 0; k < 24; k += 6) R(c, 33 * TS + 4 + k, 34 * TS + 4, 2, 24, "#b08010");
    c.save(); c.globalAlpha = .9; R(c, 22 * TS, 34 * TS + 13, 15 * TS, 6, "#e0b020"); for (let k = 0; k < 15 * TS; k += 6) R(c, 22 * TS + k, 34 * TS + 13, 2, 6, "#b08010"); c.restore();
    c.fillStyle = "#0000002a"; c.fillRect(22 * TS + 10, 34 * TS + 26, 15 * TS, 6);
    // Mischer, Steine, Sand
    R(c, 31 * TS, 32 * TS, 14, 14, "#c03a30"); R(c, 31 * TS + 3, 32 * TS + 3, 8, 8, "#e0e0dc");
    [[32, 38], [33, 38], [34, 38], [32, 39], [33, 39], [34, 39]].forEach(([a, b]) => drawPallet(c, a * TS, b * TS, true));
    for (let i = 0; i < 40; i++) R(c, 26 * TS + r() * 30, 33 * TS + r() * 14, 3, 2, "#a8885a");
  }
  function drawPallet(c, x, y, bricks) {
    R(c, x + 1, y + 1, 14, 14, "#7a5a32"); R(c, x + 2, y + 2, 12, 12, bricks ? "#b04a2a" : "#c8b890");
    for (let k = 3; k < 14; k += 3) R(c, x + 2, y + k, 12, 1, bricks ? "#8a3a20" : "#a89870");
  }
  function drawContainer(c, x, y, col, vert, w = 3) {
    const W = vert ? 2 * TS - 4 : w * TS - 4, H = vert ? w * TS - 16 : 2 * TS - 4;
    c.fillStyle = "#0000003a"; c.fillRect(x + 4, y + 4, W, H);
    R(c, x, y, W, H, OL); R(c, x + 1, y + 1, W - 2, H - 2, col);
    if (vert) for (let k = 3; k < H - 2; k += 3) R(c, x + 1, y + k, W - 2, 1, sh(col, -.2)); else for (let k = 3; k < W - 2; k += 3) R(c, x + k, y + 1, 1, H - 2, sh(col, -.2));
  }
  function drawTruck(c, x, y, col) {
    c.fillStyle = "#0000003a"; c.fillRect(x + 4, y + 4, 46, 28);
    R(c, x, y, 34, 28, OL); R(c, x + 1, y + 1, 32, 26, "#8a8a84"); for (let k = 3; k < 32; k += 4) R(c, x + k, y + 1, 1, 26, "#74746e");
    R(c, x + 34, y + 2, 13, 24, OL); R(c, x + 35, y + 3, 11, 22, "#c0562f"); R(c, x + 41, y + 5, 4, 18, "#2a3a4a"); R(c, x + 36, y + 3, 4, 22, "#e07a4f");
  }
  function drawCar(c, x, y, col, dir, t = 0) {
    // dir: "v" (vertikal) oder "h"
    const v = dir === "v" || dir === "up" || dir === "down";
    const W = v ? 10 : 18, H = v ? 18 : 10;
    c.fillStyle = "#00000044"; c.fillRect(x + 2, y + 2, W, H);
    R(c, x, y, W, H, OL); R(c, x + 1, y + 1, W - 2, H - 2, col);
    if (v) { R(c, x + 2, y + 4, 6, 3, "#1f2a38"); R(c, x + 2, y + 12, 6, 2, "#1f2a38"); R(c, x + 2, y + 7, 6, 5, sh(col, .15)); const f = dir === "down" ? y + H - 2 : y + 1; R(c, x + 1, f, 2, 1, "#fff4b0"); R(c, x + W - 3, f, 2, 1, "#fff4b0"); }
    else { R(c, x + 4, y + 2, 3, 6, "#1f2a38"); R(c, x + 12, y + 2, 2, 6, "#1f2a38"); R(c, x + 7, y + 2, 5, 6, sh(col, .15)); const f = dir === "right" ? x + W - 2 : x + 1; R(c, f, y + 1, 1, 2, "#fff4b0"); R(c, f, y + H - 3, 1, 2, "#fff4b0"); }
  }
  function drawTree(c, x, y, r) {
    c.fillStyle = "#00000044"; c.beginPath(); c.ellipse(x + 10, y + 11, 8, 6, 0, 0, 7); c.fill();
    const g = ["#2f5a2a", "#3a6a32", "#4a7c3c"]; const ox = Math.floor(r() * 3) - 1;
    c.fillStyle = g[0]; c.beginPath(); c.arc(x + 8 + ox, y + 8, 8, 0, 7); c.fill();
    c.fillStyle = g[1]; c.beginPath(); c.arc(x + 7 + ox, y + 7, 6, 0, 7); c.fill();
    c.fillStyle = g[2]; c.beginPath(); c.arc(x + 5 + ox, y + 5, 3, 0, 7); c.fill();
  }

  /* ---------------- Figuren (Vogelperspektive) ---------------- */
  function drawWalker(c, x, y, look, dir, frame, moving) {
    // x,y = Mittelpunkt Füße
    const top = look.topC || "#556070", hair = look.hair || "#3a2a1a", skin = look.skin || "#e0b090";
    c.fillStyle = "#00000050"; c.beginPath(); c.ellipse(x, y + 1, 6, 3, 0, 0, 7); c.fill();
    const sw = moving ? (frame % 2 ? 2 : -2) : 0;
    const vx = dir === "left" ? -1 : dir === "right" ? 1 : 0, vy = dir === "up" ? -1 : dir === "down" ? 1 : 0;
    // Beine
    if (moving) { if (vy) { R(c, x - 3, y - 4 + sw * vy, 2, 4, "#2a2e3a"); R(c, x + 1, y - 4 - sw * vy, 2, 4, "#2a2e3a"); } else { R(c, x - 2 + sw, y - 3, 4, 2, "#2a2e3a"); R(c, x - 2 - sw, y - 1, 4, 2, "#2a2e3a"); } }
    // Körper
    R(c, x - 5, y - 9, 10, 7, OL); R(c, x - 4, y - 8, 8, 5, top);
    if (look.vest) { R(c, x - 4, y - 7, 8, 1, "#d8e060"); R(c, x - 4, y - 5, 8, 1, "#d8e060"); }
    // Arme
    const aw = moving ? sw : 0;
    if (vy || !moving) { R(c, x - 6, y - 8 + aw, 2, 4, top); R(c, x + 4, y - 8 - aw, 2, 4, top); } else { R(c, x - 2 - aw, y - 9, 3, 2, top); R(c, x - 2 + aw, y - 3, 3, 2, top); }
    // Kopf
    R(c, x - 3, y - 14, 7, 7, OL); R(c, x - 2, y - 13, 5, 5, skin);
    if (look.helmet) { R(c, x - 3, y - 14, 7, 5, "#f0f0ea"); R(c, x - 3, y - 14, 7, 1, "#c8c8c0"); }
    else if (look.hairStyle !== "bald") { R(c, x - 2, y - 13, 5, 3, hair); if (vy === -1) R(c, x - 2, y - 13, 5, 5, hair); if (vx) R(c, vx > 0 ? x - 2 : x, y - 13, 3, 5, hair); }
  }

  /* ---------------- Porträts 48×48 ---------------- */
  function portrait(c, look, opt = {}) {
    const W = 48; c.clearRect(0, 0, W, W);
    const bg = look.bg || "#2f3542";
    R(c, 0, 0, W, W, bg); for (let i = 0; i < W; i += 4) R(c, 0, i, W, 2, sh(bg, .04));
    const skin = look.skin || "#e0b090", sd = sh(skin, -.16), sd2 = sh(skin, -.3), hair = look.hair || "#3a2a1a", top = look.topC || "#555";
    // Schultern / Kleidung
    const cloth = (col) => { R(c, 6, 38, 36, 10, col); R(c, 4, 41, 40, 7, col); R(c, 6, 38, 36, 1, sh(col, .2)); };
    if (look.top === "robe") { cloth("#18181c"); R(c, 20, 37, 8, 11, "#f0f0f0"); R(c, 22, 39, 4, 9, "#18181c"); }
    else if (look.top === "jacket") { cloth(top); R(c, 18, 37, 12, 11, look.shirt || "#d8dde2"); R(c, 16, 37, 4, 11, sh(top, -.2)); R(c, 28, 37, 4, 11, sh(top, -.2)); R(c, 23, 39, 2, 9, "#6a2a2a"); }
    else if (look.top === "shirt") { cloth(top); R(c, 19, 37, 4, 3, sh(top, .3)); R(c, 25, 37, 4, 3, sh(top, .3)); R(c, 23, 40, 2, 8, sh(top, -.25)); }
    else if (look.top === "blouse") { cloth(top); R(c, 20, 37, 8, 3, skin); R(c, 21, 40, 6, 1, sh(top, -.2)); }
    else if (look.top === "work") { cloth(top); R(c, 6, 43, 36, 2, "#d8e060"); R(c, 22, 38, 4, 10, sh(top, -.2)); R(c, 23, 41, 2, 7, "#888"); }
    else if (look.top === "flannel") { cloth(top); for (let i = 6; i < 42; i += 4) R(c, i, 38, 1, 10, sh(top, -.3)); R(c, 6, 42, 36, 1, sh(top, -.3)); R(c, 6, 45, 36, 1, sh(top, -.3)); R(c, 19, 37, 10, 3, "#d8d8d0"); }
    else { cloth(top); R(c, 16, 36, 16, 4, sh(top, -.15)); R(c, 20, 40, 1, 5, "#ddd"); R(c, 27, 40, 1, 5, "#ddd"); } // Hoodie
    // Hals
    R(c, 20, 32, 8, 7, sd);
    // Kopf
    R(c, 13, 9, 22, 25, OL); R(c, 14, 10, 20, 23, skin); R(c, 15, 33, 18, 1, OL); R(c, 14, 31, 20, 2, skin);
    R(c, 30, 12, 4, 20, sd); R(c, 14, 30, 20, 2, sd);
    // Ohren
    R(c, 11, 18, 3, 7, OL); R(c, 12, 19, 2, 5, sd); R(c, 34, 18, 3, 7, OL); R(c, 34, 19, 2, 5, sd);
    // Augen
    const eye = look.eye || "#3a3020";
    [[17, 19], [26, 19]].forEach(([ex, ey]) => { R(c, ex, ey, 5, 3, "#f4f2ec"); R(c, ex + 2, ey, 2, 3, eye); R(c, ex + 2, ey, 1, 1, "#111"); R(c, ex, ey - 1, 5, 1, sd2); });
    if (opt.blink) { R(c, 17, 19, 5, 3, skin); R(c, 26, 19, 5, 3, skin); R(c, 17, 21, 5, 1, sd2); R(c, 26, 21, 5, 1, sd2); }
    // Brauen
    const bc = look.brow || sh(hair, -.1);
    R(c, 16, 16, 6, 2, bc); R(c, 26, 16, 6, 2, bc); if (look.stern) { R(c, 21, 17, 1, 1, bc); R(c, 26, 17, 1, 1, bc); }
    // Nase, Mund
    R(c, 23, 21, 2, 5, sd); R(c, 22, 25, 4, 1, sd2);
    R(c, 20, 28, 8, 1, look.fem ? "#b0525a" : sh(skin, -.38)); if (look.smile) { R(c, 19, 27, 1, 1, sd2); R(c, 28, 27, 1, 1, sd2); }
    if (look.age) { R(c, 15, 22, 2, 1, sd); R(c, 31, 22, 2, 1, sd); R(c, 18, 26, 1, 2, sd); R(c, 29, 26, 1, 2, sd); R(c, 19, 13, 10, 1, sd); }
    // Bart
    if (look.beard === "stubble") { for (let yy = 24; yy < 33; yy++) for (let xx = 15; xx < 33; xx++) if ((xx + yy) % 2 === 0 && (yy > 26 || xx < 19 || xx > 28) && !(yy === 28 && xx >= 20 && xx < 28)) R(c, xx, yy, 1, 1, sh(hair, .05) + "88"); }
    else if (look.beard === "full") { R(c, 14, 24, 20, 9, hair); R(c, 15, 33, 18, 2, hair); R(c, 19, 27, 10, 3, skin); R(c, 20, 28, 8, 1, sh(skin, -.38)); R(c, 19, 25, 10, 2, hair); }
    else if (look.beard === "mustache") { R(c, 19, 26, 10, 2, hair); }
    else if (look.beard === "goatee") { R(c, 20, 26, 8, 1, hair); R(c, 21, 29, 6, 4, hair); }
    // Haare
    const hs = look.hairStyle || "short";
    if (hs === "short") { R(c, 13, 6, 22, 8, hair); R(c, 12, 9, 3, 10, hair); R(c, 33, 9, 3, 10, hair); R(c, 15, 5, 18, 2, hair); R(c, 16, 13, 6, 2, hair); R(c, 14, 7, 20, 1, sh(hair, .2)); }
    else if (hs === "buzz") { R(c, 14, 7, 20, 6, sh(hair, .1)); R(c, 13, 9, 2, 7, sh(hair, .1)); R(c, 33, 9, 2, 7, sh(hair, .1)); for (let i = 15; i < 33; i += 2) R(c, i, 8, 1, 1, hair); }
    else if (hs === "side") { R(c, 13, 6, 22, 7, hair); R(c, 12, 9, 3, 11, hair); R(c, 33, 9, 3, 9, hair); R(c, 14, 6, 9, 2, sh(hair, .25)); R(c, 22, 12, 12, 2, hair); }
    else if (hs === "quiff") { R(c, 13, 6, 22, 7, hair); R(c, 15, 2, 16, 5, hair); R(c, 17, 1, 10, 2, sh(hair, .25)); R(c, 12, 9, 3, 8, sh(hair, -.2)); R(c, 33, 9, 3, 8, sh(hair, -.2)); }
    else if (hs === "curly") { for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI; R(c, 24 - Math.cos(a) * 12 - 3, 13 - Math.sin(a) * 9 - 3, 6, 6, i % 2 ? hair : sh(hair, .15)); } R(c, 12, 10, 4, 10, hair); R(c, 32, 10, 4, 10, hair); }
    else if (hs === "bob") { R(c, 12, 5, 24, 10, hair); R(c, 10, 10, 5, 22, hair); R(c, 33, 10, 5, 22, hair); R(c, 14, 6, 14, 2, sh(hair, .25)); R(c, 15, 13, 9, 3, hair); }
    else if (hs === "ponytail") { R(c, 13, 5, 22, 9, hair); R(c, 12, 9, 3, 12, hair); R(c, 33, 9, 3, 12, hair); R(c, 35, 14, 5, 18, hair); R(c, 15, 6, 12, 2, sh(hair, .25)); }
    else if (hs === "long") { R(c, 12, 5, 24, 10, hair); R(c, 10, 10, 5, 30, hair); R(c, 33, 10, 5, 30, hair); R(c, 14, 6, 14, 2, sh(hair, .25)); }
    else if (hs === "receding") { R(c, 12, 10, 4, 10, hair); R(c, 32, 10, 4, 10, hair); R(c, 14, 7, 6, 4, hair); R(c, 28, 7, 6, 4, hair); }
    else if (hs === "bald") { R(c, 12, 14, 3, 8, hair); R(c, 33, 14, 3, 8, hair); R(c, 18, 11, 8, 2, sh(skin, .2)); }
    if (look.helmet) { R(c, 11, 3, 26, 11, OL); R(c, 12, 4, 24, 9, "#f2f2ea"); R(c, 10, 12, 28, 3, "#d8d8d0"); R(c, 22, 4, 4, 9, "#d8d8d0"); R(c, 14, 5, 6, 2, "#fff"); }
    if (look.glasses) { c.strokeStyle = "#1a1a1a"; c.lineWidth = 1; c.strokeRect(15.5, 17.5, 8, 6); c.strokeRect(24.5, 17.5, 8, 6); R(c, 23, 19, 2, 1, "#1a1a1a"); }
    if (look.earring) R(c, 13, 25, 1, 2, "#e8d25a");
  }

  /* ---------------- Personen frontal (Innenräume) ---------------- */
  function person(c, x, y, look, o = {}) {
    // x = Mitte, y = Fußlinie; Höhe ~44
    const skin = look.skin || "#e0b090", hair = look.hair || "#3a2a1a", top = look.topC || "#555", leg = look.leg || "#2c3444";
    c.fillStyle = "#00000044"; c.beginPath(); c.ellipse(x, y, 9, 3, 0, 0, 7); c.fill();
    if (!o.sit) { R(c, x - 6, y - 16, 12, 15, OL); R(c, x - 5, y - 16, 4, 14, leg); R(c, x + 1, y - 16, 4, 14, leg); R(c, x - 6, y - 2, 5, 2, "#1a1a1a"); R(c, x + 1, y - 2, 5, 2, "#1a1a1a"); }
    const by = o.sit ? y - 18 : y - 32;
    if (look.top === "robe") { R(c, x - 8, by, 16, 26, OL); R(c, x - 7, by + 1, 14, 25, "#18181c"); R(c, x - 2, by + 1, 4, 5, "#f0f0f0"); }
    else {
      R(c, x - 8, by, 16, 17, OL); R(c, x - 7, by + 1, 14, 15, top); R(c, x - 7, by + 1, 14, 2, sh(top, .18));
      if (look.top === "work") { R(c, x - 7, by + 9, 14, 2, "#d8e060"); R(c, x - 1, by + 2, 2, 14, sh(top, -.2)); }
      if (look.top === "jacket") { R(c, x - 3, by + 1, 6, 14, look.shirt || "#d8dde2"); R(c, x - 1, by + 3, 2, 10, "#6a2a2a"); }
      if (look.top === "hoodie") { R(c, x - 4, by + 1, 8, 3, sh(top, -.2)); R(c, x - 2, by + 4, 1, 4, "#ddd"); R(c, x + 1, by + 4, 1, 4, "#ddd"); R(c, x - 5, by + 11, 10, 4, sh(top, -.1)); }
      if (look.top === "flannel") { for (let i = -7; i < 7; i += 3) R(c, x + i, by + 1, 1, 15, sh(top, -.3)); R(c, x - 7, by + 6, 14, 1, sh(top, -.3)); }
      if (look.top === "blouse") { R(c, x - 2, by + 1, 4, 3, skin); }
      if (look.top === "shirt") { R(c, x - 3, by + 1, 2, 2, sh(top, .35)); R(c, x + 1, by + 1, 2, 2, sh(top, .35)); }
    }
    // Arme
    R(c, x - 10, by + 1, 3, 13, OL); R(c, x - 9, by + 2, 2, 11, look.top === "robe" ? "#18181c" : top); R(c, x - 9, by + 13, 2, 2, skin);
    R(c, x + 7, by + 1, 3, 13, OL); R(c, x + 7, by + 2, 2, 11, look.top === "robe" ? "#18181c" : top); R(c, x + 7, by + 13, 2, 2, skin);
    // Kopf
    const hy = by - 11;
    R(c, x - 5, hy, 10, 11, OL); R(c, x - 4, hy + 1, 8, 9, skin); R(c, x + 2, hy + 2, 2, 8, sh(skin, -.15));
    R(c, x - 3, hy + 5, 2, 1, "#1a1a1a"); R(c, x + 1, hy + 5, 2, 1, "#1a1a1a"); R(c, x - 1, hy + 8, 3, 1, sh(skin, -.35));
    if (look.glasses) { R(c, x - 4, hy + 4, 3, 3, "#1a1a1a88"); R(c, x + 1, hy + 4, 3, 3, "#1a1a1a88"); }
    if (look.beard === "full") R(c, x - 4, hy + 7, 8, 3, hair); else if (look.beard === "mustache") R(c, x - 2, hy + 7, 4, 1, hair); else if (look.beard === "stubble") R(c, x - 4, hy + 8, 8, 2, hair + "55"); else if (look.beard === "goatee") R(c, x - 1, hy + 8, 3, 2, hair);
    const hs = look.hairStyle;
    if (look.helmet) { R(c, x - 6, hy - 2, 12, 5, OL); R(c, x - 5, hy - 1, 10, 4, "#f2f2ea"); }
    else if (hs === "bald") { R(c, x - 5, hy + 3, 1, 3, hair); R(c, x + 4, hy + 3, 1, 3, hair); }
    else if (hs === "long" || hs === "bob") { R(c, x - 5, hy - 1, 10, 4, hair); R(c, x - 6, hy + 1, 2, hs === "long" ? 14 : 9, hair); R(c, x + 4, hy + 1, 2, hs === "long" ? 14 : 9, hair); }
    else if (hs === "ponytail") { R(c, x - 5, hy - 1, 10, 4, hair); R(c, x + 4, hy + 2, 3, 9, hair); }
    else if (hs === "quiff") { R(c, x - 5, hy - 2, 10, 4, hair); R(c, x - 3, hy - 3, 6, 2, hair); }
    else if (hs === "curly") { R(c, x - 6, hy - 2, 12, 5, hair); R(c, x - 6, hy + 2, 2, 4, hair); R(c, x + 4, hy + 2, 2, 4, hair); }
    else if (hs === "receding") { R(c, x - 5, hy + 1, 2, 4, hair); R(c, x + 3, hy + 1, 2, 4, hair); }
    else { R(c, x - 5, hy - 1, 10, 3, hair); R(c, x - 5, hy + 1, 1, 3, hair); R(c, x + 4, hy + 1, 1, 3, hair); }
  }

  /* ---------------- Innenräume (320×180) ---------------- */
  const wall = (c, col, h = 100) => { R(c, 0, 0, 320, h, col); for (let y = 6; y < h; y += 8) R(c, 0, y, 320, 1, sh(col, -.04)); R(c, 0, h - 4, 320, 4, sh(col, -.25)); };
  const floor = (c, col, kind, y0 = 100) => { R(c, 0, y0, 320, 180 - y0, col); if (kind === "wood") { for (let y = y0; y < 180; y += 6) { R(c, 0, y, 320, 1, sh(col, -.2)); for (let x = (y * 7) % 40; x < 320; x += 40) R(c, x, y, 1, 6, sh(col, -.2)); } } else if (kind === "tile") { for (let y = y0; y < 180; y += 12) R(c, 0, y, 320, 1, sh(col, -.12)); for (let x = 0; x < 320; x += 16) R(c, x, y0, 1, 80, sh(col, -.12)); } else if (kind === "carpet") { for (let i = 0; i < 400; i++) R(c, (i * 97) % 320, y0 + (i * 53) % (180 - y0), 1, 1, sh(col, -.1)); } };
  const box = (c, x, y, w, h, col, o = 1) => { R(c, x, y, w, h, OL); R(c, x + o, y + o, w - 2 * o, h - 2 * o, col); R(c, x + o, y + o, w - 2 * o, 2, sh(col, .18)); };
  const windowV = (c, x, y, w, h, sky = "#8ab8d8") => { box(c, x, y, w, h, "#e8e4dc", 2); R(c, x + 3, y + 3, w - 6, h - 6, sky); R(c, x + 3, y + h - 14, w - 6, 11, "#5a6a72"); for (let i = 0; i < 4; i++) R(c, x + 5 + i * (w - 10) / 4, y + h - 22 + (i % 2) * 4, (w - 14) / 5, 20 - (i % 2) * 4, "#6f7d86"); R(c, x + w / 2 - 1, y + 3, 2, h - 6, "#e8e4dc"); };
  const poster = (c, x, y, w, h, col, t) => { box(c, x, y, w, h, col); if (t) { c.font = "8px Silkscreen, monospace"; c.textBaseline = "top"; c.fillStyle = "#fff"; c.fillText(t, x + 3, y + 3); } };
  const desk = (c, x, y, w, col = "#8a6a4a") => { R(c, x, y, w, 6, OL); R(c, x + 1, y + 1, w - 2, 4, col); R(c, x + 3, y + 6, 4, 26, sh(col, -.3)); R(c, x + w - 7, y + 6, 4, 26, sh(col, -.3)); };
  const monitor = (c, x, y) => { box(c, x, y, 26, 18, "#2a2e36"); R(c, x + 2, y + 2, 22, 14, "#3a6a8a"); R(c, x + 4, y + 4, 12, 2, "#8ac"); R(c, x + 4, y + 8, 16, 1, "#8ac"); R(c, x + 11, y + 18, 4, 4, "#2a2e36"); };
  const shelf = (c, x, y, w, h) => { box(c, x, y, w, h, "#6a5038"); for (let yy = y + 14; yy < y + h; yy += 16) { R(c, x + 2, yy, w - 4, 2, "#4a3828"); for (let xx = x + 4; xx < x + w - 6; xx += 6) R(c, xx, yy - 11, 5, 11, ["#c0562f", "#3a6a8a", "#e0b020", "#5a8a4a", "#8a8a8a"][(xx + yy) % 5]); } };
  const plant = (c, x, y) => { R(c, x, y, 12, 10, "#9a5a3a"); c.fillStyle = "#3a7a3a"; for (let i = 0; i < 6; i++) { c.beginPath(); c.ellipse(x + 6 + Math.cos(i) * 5, y - 6 + Math.sin(i * 2) * 4, 4, 6, i, 0, 7); c.fill(); } };
  const chair = (c, x, y, col = "#3a3f48") => { R(c, x, y, 14, 4, col); R(c, x, y - 14, 3, 14, col); R(c, x + 1, y + 4, 2, 10, "#222"); R(c, x + 11, y + 4, 2, 10, "#222"); };
  const sky = (c, h = 60) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#7ab0d8"); g.addColorStop(1, "#c8dce6"); c.fillStyle = g; c.fillRect(0, 0, 320, h); };


  /* ---------------- Möbel (einrichtbare Wohnung) ---------------- */
  const FURN = {
    teppich: { n: "Teppich", w: 110, h: 22, under: true, opt: true, def: [100, 150], draw(c, x, y) { R(c, x, y, 110, 22, "#7a3a3a"); R(c, x + 4, y + 3, 102, 16, "#9a4a42"); for (let i = 8; i < 104; i += 12) R(c, x + i, y + 8, 6, 6, "#c8a060"); } },
    bett: { n: "Bett", w: 74, h: 46, spot: "bett", def: [6, 96], draw(c, x, y, st) { const nice = st.owned.includes("bett2"); box(c, x, y + 16, 74, 30, nice ? "#3a4a6a" : "#6a6a72"); R(c, x + 2, y + 10, 72, 12, nice ? "#e8e4dc" : "#c8c4bc"); R(c, x + 2, y + 8, 22, 10, "#f4f2ec"); if (nice) R(c, x, y + 2, 4, 44, "#5a4030"); } },
    nachttisch: { n: "Nachttisch mit Handy", w: 20, h: 38, spot: "handy", def: [82, 104], draw(c, x, y, st) { box(c, x, y + 12, 20, 26, "#7a5a3c"); R(c, x + 4, y + 6, 10, 6, st.owned.includes("phone2") ? "#1a2a3a" : "#222"); R(c, x + 5, y + 7, 8, 4, "#5ac"); R(c, x + 12, y + 4, 6, 5, "#c03a30"); } },
    tisch: { n: "Küchentisch", w: 104, h: 38, spot: "tisch", def: [118, 106], draw(c, x, y) { desk(c, x + 14, y + 6, 74, "#8a6a4a"); R(c, x + 32, y, 22, 6, "#f4f2ec"); R(c, x + 34, y + 1, 18, 1, "#999"); R(c, x + 34, y + 3, 14, 1, "#999"); chair(c, x, y + 24); chair(c, x + 92, y + 24); } },
    schreibtisch: { n: "Schreibtisch mit Laptop", w: 56, h: 48, spot: "laptop", def: [232, 96], draw(c, x, y) { desk(c, x, y + 16, 56, "#5a5048"); box(c, x + 14, y, 26, 16, "#2a2e36"); R(c, x + 16, y + 2, 22, 12, "#3a6a8a"); } },
    schrank: { n: "Kleiderschrank", w: 28, h: 108, spot: "schrank", def: [292, 40], draw(c, x, y) { box(c, x, y, 28, 108, "#7a5a3c"); R(c, x + 13, y + 4, 1, 100, "#4a3828"); R(c, x + 8, y + 50, 2, 6, "#e0c060"); R(c, x + 17, y + 50, 2, 6, "#e0c060"); } },
    karton: { n: "Schuhkarton", w: 30, h: 22, spot: "karton", def: [244, 146], draw(c, x, y) { box(c, x, y + 6, 30, 16, "#c8a878"); R(c, x, y + 6, 30, 3, "#a8885a"); R(c, x + 6, y, 8, 7, "#f4f2ec"); R(c, x + 16, y + 1, 8, 6, "#f4f2ec"); } },
    tv: { n: "Fernseher", w: 44, h: 36, wall: true, opt: true, spot: "tv", def: [16, 58], draw(c, x, y) { box(c, x, y, 44, 28, "#18181c"); R(c, x + 2, y + 2, 40, 24, "#2a4a6a"); R(c, x + 4, y + 4, 20, 2, "#6ab"); R(c, x + 20, y + 28, 4, 8, "#222"); } },
    konsole: { n: "Spielkonsole", w: 20, h: 6, wall: true, opt: true, def: [30, 92], draw(c, x, y) { R(c, x, y + 2, 20, 4, "#222"); R(c, x + 12, y, 6, 2, "#5ac"); } },
    sofa: { n: "Sofa", w: 70, h: 30, opt: true, sit: true, spot: "sofa", def: [20, 146], draw(c, x, y) { box(c, x, y + 6, 70, 24, "#8a3a3a"); R(c, x + 2, y, 66, 10, "#a04848"); R(c, x + 2, y + 10, 66, 2, "#6a2a2a"); } },
    pflanze: { n: "Zimmerpflanze", w: 18, h: 24, opt: true, def: [278, 140], draw(c, x, y) { plant(c, x + 2, y + 14); } },
    poster: { n: "Poster", w: 34, h: 30, wall: true, opt: true, def: [62, 20], draw(c, x, y) { poster(c, x, y, 34, 30, "#2a3a5a", "BAU"); } },
    lampe: { n: "Stehlampe", w: 18, h: 58, opt: true, def: [216, 54], draw(c, x, y) { R(c, x + 8, y + 6, 2, 52, "#333"); R(c, x, y, 18, 8, "#e8d25a"); R(c, x + 4, y + 56, 10, 2, "#333"); } },
    regal: { n: "Bücherregal", w: 38, h: 46, opt: true, def: [60, 52], draw(c, x, y) { shelf(c, x, y, 38, 46); } },
    neon: { n: "Neon-Schild (Glücksrad-Gewinn)", w: 66, h: 16, wall: true, opt: true, def: [230, 20], draw(c, x, y) { R(c, x, y, 66, 16, "#1a1020"); c.font = "8px Silkscreen, monospace"; c.textBaseline = "top"; c.fillStyle = "#ff5ad0"; c.fillText("FEIERABEND", x + 4, y + 4); } },
    trockenwand: { n: "Trockenbau-Raumteiler (selbst gebaut)", w: 44, h: 92, opt: true, def: [204, 64], draw(c, x, y) { R(c, x, y, 44, 92, OL); R(c, x + 2, y + 2, 40, 88, "#ecebe6"); R(c, x + 2, y + 2, 40, 3, "#fff"); for (let k = 14; k < 92; k += 20) R(c, x + 21, y + k, 2, 1, "#b8b6b0"); R(c, x, y + 88, 44, 4, "#9a9890"); } },
    aquarium: { n: "Aquarium (Glücksrad-Gewinn)", w: 40, h: 40, opt: true, def: [60, 112], draw(c, x, y) { R(c, x + 4, y + 24, 32, 16, "#4a3828"); box(c, x, y, 40, 26, "#2a6a9a"); R(c, x + 6, y + 10, 6, 3, "#f2a33a"); R(c, x + 22, y + 16, 5, 3, "#e0574a"); R(c, x + 2, y + 2, 36, 3, "#8ac"); } },
  };
  const OPT_FURN = { tv: "tv", konsole: "konsole", sofa: "sofa", pflanze: "pflanze", poster: "poster", lampe: "lampe", regal: "regal", teppich: "teppich", neon: "neon", trockenwand: "trockenwand", aquarium: "aquarium" };
  function furnList(st) {
    const l = ["teppich", "bett", "nachttisch", "tisch", "schreibtisch", "schrank", "karton", "tv", "konsole", "sofa", "pflanze", "poster", "lampe", "regal", "neon", "trockenwand", "aquarium"];
    return l.filter((id) => { if (id === "karton") return !!st.flags.karton; if (OPT_FURN[id]) return st.owned.includes(id) && !(st.stored || []).includes(id); return true; });
  }
  function furnPos(st, id) { return (st.furn && st.furn[id]) || FURN[id].def; }

  const ROOMS = {
    wohnung: {
      title: "Adems Wohnung", slots: { a: [178, 160] },
      spots: {},
      getSpots(st) {
        const out = { tuer: [104, 28, 26, 72] };
        furnList(st).forEach((id) => { const F = FURN[id]; if (!F.spot) return; const [x, y] = furnPos(st, id); out[F.spot] = [x, y, F.w, F.h]; });
        return out;
      },
      draw(c, st) {
        wall(c, st.flags.wallCol || "#d8cbb0"); floor(c, "#9a6a42", "wood");
        windowV(c, 150, 16, 70, 56);
        box(c, 104, 28, 26, 72, "#7a5a3c"); R(c, 124, 62, 3, 3, "#e0c060");
        const L = furnList(st);
        L.filter((id) => FURN[id].under).forEach((id) => { const [x, y] = furnPos(st, id); FURN[id].draw(c, x, y, st); });
        L.filter((id) => FURN[id].wall && !FURN[id].under).forEach((id) => { const [x, y] = furnPos(st, id); FURN[id].draw(c, x, y, st); });
        L.filter((id) => !FURN[id].wall && !FURN[id].under).sort((p, q) => (furnPos(st, p)[1] + FURN[p].h) - (furnPos(st, q)[1] + FURN[q].h)).forEach((id) => { const [x, y] = furnPos(st, id); FURN[id].draw(c, x, y, st); });
      }
    },
    betriebshof: {
      title: "Engelshove Bau – Betriebshof", slots: { a: [60, 158], b: [104, 162], c: [148, 160], d: [196, 162], e: [246, 158] },
      spots: { brett: [16, 64, 36, 30], lkw: [222, 70, 96, 56] },
      draw(c) {
        sky(c, 70); R(c, 0, 34, 200, 70, "#8a8f98"); for (let x = 10; x < 200; x += 34) { box(c, x, 46, 24, 20, "#5a6a7a", 2); R(c, x + 3, 49, 18, 14, "#9ac"); }
        R(c, 40, 36, 124, 10, "#c0562f"); c.font = "8px Silkscreen, monospace"; c.fillStyle = "#fff"; c.textBaseline = "top"; c.fillText("ENGELSHOVE BAU GmbH", 45, 37);
        R(c, 0, 100, 320, 80, "#867a66"); for (let i = 0; i < 500; i++) R(c, (i * 71) % 320, 100 + (i * 37) % 80, 1, 1, i % 2 ? "#76694f" : "#9a8e78");
        box(c, 16, 64, 36, 30, "#7a5a3c"); R(c, 19, 67, 30, 24, "#c8b890"); R(c, 22, 70, 10, 8, "#fff"); R(c, 34, 72, 12, 10, "#f4e8a0"); R(c, 24, 82, 14, 6, "#dde");
        // LKW
        box(c, 222, 76, 62, 40, "#8a8a84"); for (let x = 226; x < 282; x += 6) R(c, x, 78, 1, 36, "#74746e"); box(c, 284, 82, 32, 34, "#c0562f"); R(c, 290, 86, 20, 12, "#2a3a4a");
        [[236, 116], [266, 116], [300, 116]].forEach(([x, y]) => { R(c, x, y, 12, 8, "#1a1a1a"); R(c, x + 3, y + 2, 6, 4, "#555"); });
        R(c, 180, 112, 20, 12, "#b04a2a"); R(c, 180, 106, 20, 6, "#c85a3a"); R(c, 150, 118, 24, 8, "#7a5a32");
      }
    },
    baustelle: {
      title: "Baustelle Neubau Mühlenweg", slots: { a: [60, 160], b: [110, 164], c: [160, 162], d: [212, 164], e: [262, 160] },
      spots: { mischer: [262, 86, 50, 40], container: [8, 64, 70, 40], mauer: [136, 84, 66, 24], innen: [188, 48, 30, 34], kran: [24, 0, 14, 100] },
      draw(c) {
        sky(c, 80);
        // Rohbau
        R(c, 90, 30, 170, 80, "#b8b2a6"); for (let y = 34; y < 110; y += 5) for (let x = 90 + ((y / 5) % 2) * 5; x < 260; x += 10) R(c, x, y, 9, 4, "#b75a38");
        R(c, 120, 50, 26, 30, "#3a3a3a"); R(c, 190, 50, 26, 30, "#3a3a3a");
        for (let x = 86; x <= 264; x += 18) R(c, x, 24, 2, 88, "#d0a030"); for (let y = 24; y < 112; y += 22) R(c, 84, y, 184, 2, "#d0a030");
        // Kran
        R(c, 28, 0, 6, 100, "#e0b020"); for (let y = 0; y < 100; y += 6) R(c, 28, y, 6, 1, "#b08010"); R(c, 0, 8, 160, 5, "#e0b020"); R(c, 120, 13, 1, 30, "#333"); R(c, 116, 42, 10, 6, "#7a5a32");
        box(c, 8, 64, 70, 40, "#e8e8e2"); R(c, 14, 72, 18, 12, "#7ab0d8"); R(c, 50, 72, 18, 26, "#6a6f78");
        R(c, 0, 106, 320, 74, "#c4a46a"); for (let i = 0; i < 400; i++) R(c, (i * 67) % 320, 106 + (i * 29) % 74, 2, 1, i % 2 ? "#b08f58" : "#d6b880");
        // Mischer
        R(c, 270, 92, 36, 26, "#c03a30"); c.fillStyle = "#e0e0dc"; c.beginPath(); c.ellipse(288, 100, 16, 12, -.4, 0, 7); c.fill(); R(c, 272, 118, 8, 6, "#222"); R(c, 296, 118, 8, 6, "#222");
        for (let i = 0; i < 3; i++) { R(c, 230 + i * 4, 124 - i * 6, 30, 6, "#b04a2a"); }
      }
    },
    buero: {
      title: "Büro von Herrn Engelshove", slots: { a: [160, 132] },
      spots: { akten: [252, 30, 56, 84], kalender: [24, 26, 40, 34], fenster: [90, 18, 60, 52] },
      draw(c) {
        wall(c, "#c8c4b8"); floor(c, "#5a5a62", "carpet");
        windowV(c, 90, 18, 60, 52); box(c, 24, 26, 40, 34, "#f4f2ec"); R(c, 24, 26, 40, 8, "#c0562f"); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) R(c, 28 + i * 9, 38 + j * 7, 6, 5, "#ddd");
        shelf(c, 252, 30, 56, 84); poster(c, 170, 22, 60, 36, "#2a3a4a", "BAUPLAN"); R(c, 174, 34, 50, 1, "#8ac"); R(c, 190, 34, 1, 20, "#8ac");
        // Schreibtisch
        R(c, 100, 120, 130, 10, OL); R(c, 101, 121, 128, 8, "#6a4a30"); R(c, 104, 130, 122, 40, "#5a3e28"); R(c, 104, 130, 122, 2, "#7a5a3c");
        monitor(c, 180, 100); R(c, 120, 114, 26, 6, "#f4f2ec"); R(c, 150, 116, 14, 4, "#333");
      }
    },
    pause: {
      title: "Pausenraum", slots: { a: [70, 150], b: [130, 158], c: [190, 158], d: [250, 150], e: [292, 160] },
      spots: { kaffee: [8, 60, 36, 50], brett: [224, 24, 60, 44], spinde: [270, 30, 50, 80] },
      draw(c) {
        wall(c, "#b8c8c0"); floor(c, "#a8a8a0", "tile");
        box(c, 8, 70, 36, 40, "#3a3f48"); R(c, 12, 76, 28, 10, "#222"); R(c, 22, 92, 8, 8, "#f4f2ec"); R(c, 6, 108, 40, 4, "#6a5038");
        box(c, 224, 24, 60, 44, "#9a7a5a"); [[228, 28, "#fff"], [246, 30, "#f4e8a0"], [262, 27, "#dde"], [232, 46, "#cfe"], [254, 48, "#fff"]].forEach(([x, y, col]) => R(c, x, y, 14, 14, col));
        for (let i = 0; i < 3; i++) box(c, 270 + i * 16, 30, 16, 80, "#6a7a8a");
        windowV(c, 90, 16, 90, 50);
        R(c, 90, 126, 150, 8, OL); R(c, 91, 127, 148, 6, "#d8d0c0"); R(c, 98, 134, 4, 30, "#555"); R(c, 228, 134, 4, 30, "#555");
        R(c, 120, 120, 8, 7, "#f4f2ec"); R(c, 170, 121, 10, 6, "#c8a050"); R(c, 200, 120, 8, 7, "#3a6a8a");
      }
    },
    lohn: {
      title: "Lohnbuchhaltung", slots: { a: [150, 128], b: [250, 150] },
      spots: { ordner: [10, 24, 70, 86], pc: [180, 92, 40, 30] },
      draw(c) {
        wall(c, "#d8d4c8"); floor(c, "#6a6e78", "carpet");
        for (let i = 0; i < 3; i++) { box(c, 10 + i * 24, 24, 22, 86, "#8a8e96"); for (let y = 30; y < 106; y += 12) R(c, 13 + i * 24, y, 16, 9, ["#c0562f", "#3a6a8a", "#5a8a4a"][(y + i) % 3]); }
        windowV(c, 200, 16, 90, 50); poster(c, 100, 26, 70, 30, "#f4f2ec"); c.font = "8px Silkscreen, monospace"; c.fillStyle = "#333"; c.fillText("ABGABE: 25.", 104, 34);
        R(c, 110, 118, 140, 8, OL); R(c, 111, 119, 138, 6, "#e8e4dc"); R(c, 114, 126, 4, 44, "#555"); R(c, 242, 126, 4, 44, "#555");
        monitor(c, 186, 96); R(c, 130, 112, 30, 6, "#f4f2ec"); plant(c, 296, 150);
      }
    },
    igbau: {
      title: "IG-BAU-Büro", slots: { a: [130, 134], b: [230, 150] },
      spots: { plakat: [20, 20, 70, 54], flyer: [266, 96, 44, 30], tisch: [160, 118, 140, 30] },
      draw(c) {
        wall(c, "#e4dcd0"); floor(c, "#7a5a4a", "wood");
        box(c, 20, 20, 70, 54, "#2a6a4a"); c.font = "8px Silkscreen, monospace"; c.fillStyle = "#fff"; c.textBaseline = "top"; c.fillText("GEMEINSAM", 26, 30); c.fillText("STARK", 36, 42); R(c, 26, 56, 58, 3, "#e8d25a");
        box(c, 104, 20, 60, 44, "#7a3a3a"); c.fillStyle = "#fff"; c.fillText("TARIF", 116, 28); c.fillText("RUNDE", 116, 40);
        windowV(c, 200, 16, 90, 50);
        R(c, 80, 116, 100, 8, OL); R(c, 81, 117, 98, 6, "#8a6a4a"); R(c, 86, 124, 4, 40, "#5a3e28"); R(c, 170, 124, 4, 40, "#5a3e28");
        R(c, 160, 118, 140, 6, "#5a4a3a"); R(c, 164, 124, 4, 32, "#3a2a1a"); R(c, 292, 124, 4, 32, "#3a2a1a");
        box(c, 266, 96, 44, 24, "#f4f2ec"); R(c, 270, 100, 16, 16, "#2a6a4a"); R(c, 290, 100, 16, 16, "#7a3a3a");
        monitor(c, 100, 96);
      }
    },
    br: {
      title: "Betriebsratsbüro", slots: { a: [110, 150], b: [210, 150] },
      spots: { gesetz: [250, 24, 60, 86], brett: [20, 24, 70, 50] },
      draw(c) {
        wall(c, "#cdd8e0"); floor(c, "#5a6a7a", "carpet");
        shelf(c, 250, 24, 60, 86); R(c, 256, 32, 20, 14, "#c03a30"); c.font = "8px Silkscreen, monospace"; c.fillStyle = "#fff"; c.textBaseline = "top"; c.fillText("BetrVG", 254, 50);
        box(c, 20, 24, 70, 50, "#9a7a5a"); R(c, 26, 30, 26, 18, "#fff"); R(c, 56, 32, 28, 14, "#f4e8a0"); R(c, 30, 52, 50, 16, "#dde");
        windowV(c, 120, 16, 90, 50);
        c.fillStyle = OL; c.beginPath(); c.ellipse(160, 132, 62, 14, 0, 0, 7); c.fill(); c.fillStyle = "#8a6a4a"; c.beginPath(); c.ellipse(160, 131, 60, 12, 0, 0, 7); c.fill();
        R(c, 156, 142, 8, 26, "#4a3828"); R(c, 130, 124, 12, 8, "#f4f2ec"); R(c, 178, 125, 10, 6, "#3a6a8a");
      }
    },
    finanzamt: {
      title: "Finanzamt – Servicezentrum", slots: { a: [160, 112] },
      spots: { automat: [24, 50, 40, 60], info: [250, 30, 60, 40] },
      draw(c) {
        wall(c, "#d0d4cc"); floor(c, "#9a9a94", "tile");
        box(c, 24, 50, 40, 60, "#3a5a7a"); R(c, 30, 56, 28, 16, "#8ac"); R(c, 34, 80, 20, 6, "#222");
        box(c, 250, 30, 60, 40, "#222"); c.font = "8px Silkscreen, monospace"; c.fillStyle = "#e0b020"; c.textBaseline = "top"; c.fillText("NR. 147", 258, 42);
        windowV(c, 100, 14, 120, 40, "#b8c8d8");
        R(c, 60, 112, 200, 10, OL); R(c, 61, 113, 198, 8, "#c8c0b0"); R(c, 64, 122, 192, 48, "#a89c88"); R(c, 64, 122, 192, 3, "#8a7e6a");
        R(c, 90, 104, 30, 8, "#f4f2ec"); monitor(c, 190, 88);
      }
    },
    gericht: {
      title: "Arbeitsgericht – Saal 2", slots: { a: [160, 86] },
      spots: { akten: [60, 92, 40, 16], bank: [20, 130, 120, 40] },
      draw(c) {
        wall(c, "#d8ccb4"); floor(c, "#6a4a32", "wood");
        R(c, 140, 10, 40, 34, "#c8b898"); c.font = "8px Silkscreen, monospace"; c.fillStyle = "#4a3a2a"; c.fillText("§", 156, 20);
        R(c, 40, 92, 240, 14, OL); R(c, 41, 93, 238, 12, "#7a5a3c"); R(c, 44, 106, 232, 30, "#6a4a30"); R(c, 44, 106, 232, 2, "#8a6a4c");
        R(c, 60, 86, 40, 8, "#f4f2ec");
        for (let i = 0; i < 2; i++) { R(c, 20 + i * 180, 140, 120, 8, "#5a3e28"); R(c, 20 + i * 180, 128, 120, 4, "#5a3e28"); }
      }
    },
    agentur: {
      title: "Agentur für Arbeit", slots: { a: [190, 116] },
      spots: { terminal: [20, 56, 40, 60], flyer: [260, 60, 50, 50] },
      draw(c) {
        wall(c, "#dce0e6"); floor(c, "#8a8e96", "tile");
        R(c, 0, 20, 320, 8, "#3c5a8a"); box(c, 20, 56, 40, 60, "#3c5a8a"); R(c, 26, 62, 28, 20, "#8ac");
        box(c, 260, 60, 50, 50, "#f4f2ec"); for (let i = 0; i < 4; i++) R(c, 266, 66 + i * 10, 38, 6, ["#3c5a8a", "#c0562f"][i % 2]);
        R(c, 120, 116, 150, 10, OL); R(c, 121, 117, 148, 8, "#e8e4dc"); R(c, 124, 126, 142, 44, "#b8bcc4");
        monitor(c, 220, 92); for (let i = 0; i < 3; i++) chair(c, 40 + i * 22, 150, "#3c5a8a");
      }
    },
    bank: {
      title: "Sparkasse am Ring", slots: { a: [190, 112] },
      spots: { atm: [20, 50, 40, 66] },
      draw(c) {
        wall(c, "#e6e0d4"); floor(c, "#b8b0a0", "tile");
        R(c, 0, 18, 320, 10, "#b03030"); box(c, 20, 50, 40, 66, "#5a6070"); R(c, 26, 58, 28, 16, "#8ac"); R(c, 30, 80, 20, 4, "#222"); R(c, 30, 90, 20, 16, "#888");
        R(c, 110, 112, 170, 10, OL); R(c, 111, 113, 168, 8, "#d8d0c0"); R(c, 114, 122, 162, 48, "#8a6a4a");
        monitor(c, 220, 88); plant(c, 80, 150);
      }
    },
    autohaus: {
      title: "Autohaus Meyer", slots: { a: [280, 150] },
      spots: { auto1: [20, 100, 110, 50], auto2: [150, 100, 110, 50] },
      draw(c, st) {
        wall(c, "#e8eef2"); floor(c, "#c8ccd0", "tile");
        windowV(c, 10, 10, 300, 70, "#a8c8e0");
        const car = (x, y, col, sporty) => { R(c, x, y + 20, 110, 26, OL); R(c, x + 1, y + 21, 108, 24, col); R(c, x + (sporty ? 30 : 20), y + 4, sporty ? 50 : 66, 18, OL); R(c, x + (sporty ? 31 : 21), y + 5, sporty ? 48 : 64, 16, "#9ac"); R(c, x + 1, y + 30, 108, 2, sh(col, .25)); [[x + 14, y + 40], [x + 78, y + 40]].forEach(([a, b]) => { R(c, a, b, 18, 14, "#1a1a1a"); R(c, a + 5, b + 4, 8, 6, "#999"); }); R(c, x + 102, y + 26, 6, 4, "#fff4b0"); };
        if (!st.owned.includes("auto1")) car(20, 96, "#5a7a5a", false); else { c.font = "8px Silkscreen, monospace"; c.fillStyle = "#555"; c.fillText("VERKAUFT", 50, 120); }
        if (!st.owned.includes("auto2")) car(150, 96, "#b02a2a", true); else { c.font = "8px Silkscreen, monospace"; c.fillStyle = "#555"; c.fillText("VERKAUFT", 180, 120); }
      }
    },
    kleidung: {
      title: "Mode Brinkmann", slots: { a: [250, 150] },
      spots: { regal: [20, 50, 160, 70], spiegel: [196, 30, 30, 90] },
      draw(c) {
        wall(c, "#efe6dc"); floor(c, "#8a6a52", "wood");
        for (let i = 0; i < 4; i++) { R(c, 20 + i * 40, 50, 36, 3, "#555"); for (let k = 0; k < 5; k++) R(c, 22 + i * 40 + k * 7, 53, 6, 40, ["#556070", "#8a3a3a", "#3a6a4a", "#2a2a3a", "#c8a050"][(i + k) % 5]); }
        box(c, 196, 30, 30, 90, "#c8c0b0"); R(c, 200, 34, 22, 82, "#d8e8f0"); R(c, 202, 36, 4, 70, "#fff");
        R(c, 20, 120, 160, 6, "#5a4030");
      }
    },

    spielothek: {
      title: "Spielothek „Goldene Kelle“", slots: { a: [292, 160] },
      spots: { slots: [10, 50, 64, 80], blackjack: [86, 112, 96, 46], poker: [196, 54, 40, 64], rad: [244, 14, 70, 74], pferde: [92, 12, 120, 56], schutz: [6, 20, 70, 28] },
      draw(c) {
        R(c, 0, 0, 320, 100, "#241a30"); for (let y = 6; y < 100; y += 8) R(c, 0, y, 320, 1, "#2c2038"); R(c, 0, 96, 320, 4, "#140e1c");
        R(c, 0, 100, 320, 80, "#3a1a2a"); for (let i = 0; i < 300; i++) R(c, (i * 97) % 320, 100 + (i * 53) % 80, 2, 2, i % 3 ? "#4a2238" : "#5a2a40");
        box(c, 6, 20, 70, 28, "#f4f2ec"); c.font = "8px Silkscreen, monospace"; c.textBaseline = "top"; c.fillStyle = "#222"; c.fillText("SPIELERSCHUTZ", 10, 23); c.fillText("AB 18  LIMIT!", 10, 35);
        for (let i = 0; i < 3; i++) { const x = 10 + i * 22; box(c, x, 54, 20, 76, "#6a2a6a"); R(c, x + 3, 62, 14, 14, "#111"); R(c, x + 5, 65, 10, 8, ["#e0c040", "#40c0e0", "#e05050"][i]); R(c, x + 3, 84, 14, 3, "#e0c040"); R(c, x + 17, 70, 3, 14, "#aaa"); }
        box(c, 92, 12, 120, 56, "#111"); R(c, 96, 16, 112, 48, "#1a4a2a"); for (let i = 0; i < 5; i++) { R(c, 96, 20 + i * 9, 112, 1, "#2a6a3a"); R(c, 110 + i * 17, 21 + i * 9, 8, 5, ["#c03a30", "#2a5aa0", "#e0b020", "#f4f2ec", "#5a3a2a"][i]); }
        c.fillStyle = "#e0c040"; c.fillText("PFERDEWETTEN", 120, 4);
        const wx = 279, wy = 50; for (let i = 0; i < 12; i++) { c.fillStyle = ["#e05050", "#e0c040", "#40a0e0", "#50c070"][i % 4]; c.beginPath(); c.moveTo(wx, wy); c.arc(wx, wy, 32, i / 12 * 6.283, (i + 1) / 12 * 6.283); c.fill(); }
        R(c, wx - 3, wy - 3, 6, 6, "#fff"); R(c, wx - 2, 12, 4, 8, "#fff");
        box(c, 196, 54, 40, 64, "#2a3a6a"); R(c, 200, 60, 32, 22, "#0a1a3a"); for (let i = 0; i < 5; i++) R(c, 202 + i * 6, 66, 5, 8, "#f4f2ec");
        c.fillStyle = "#0a4a2a"; c.beginPath(); c.ellipse(134, 136, 50, 20, 0, 0, 7); c.fill(); c.strokeStyle = "#6a4a2a"; c.lineWidth = 3; c.stroke(); R(c, 120, 128, 8, 11, "#f4f2ec"); R(c, 132, 130, 8, 11, "#f4f2ec");
      }
    },
    baustoff: {
      title: "Baustoffe Ortmann", slots: { a: [214, 136] },
      spots: { regal: [8, 26, 130, 82], palette: [236, 120, 78, 48], theke: [150, 112, 120, 22] },
      draw(c) {
        wall(c, "#c8c0a8"); floor(c, "#8a8478", "tile");
        for (let r = 0; r < 3; r++) { R(c, 8, 40 + r * 26, 130, 3, "#5a5f66"); for (let i = 0; i < 9; i++) R(c, 12 + i * 14, 26 + r * 26, 12, 14, ["#c0562f", "#d8d8d0", "#3a6a8a", "#e0b020", "#5a5a5a"][(i + r) % 5]); }
        R(c, 8, 106, 130, 4, "#5a5f66");
        R(c, 150, 112, 120, 10, OL); R(c, 151, 113, 118, 8, "#8a6a4a"); R(c, 154, 122, 112, 46, "#6a4a32");
        for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) R(c, 238 + i * 25, 128 + j * 18, 23, 16, j ? "#b04a2a" : "#c8b890");
        R(c, 236, 162, 78, 6, "#7a5a32");
        poster(c, 160, 20, 90, 34, "#5a6a3a", "WERKZEUG -10%");
      }
    },
    cafe: {
      title: "Café Mörtel", slots: { a: [54, 112], b: [150, 156], c: [218, 158], d: [286, 152] },
      spots: { theke: [8, 70, 96, 40], tafel: [10, 16, 62, 40] },
      draw(c) {
        wall(c, "#e6d6bc"); floor(c, "#6a4a32", "wood");
        box(c, 10, 16, 62, 40, "#2a2a2a"); c.font = "8px Silkscreen, monospace"; c.textBaseline = "top"; c.fillStyle = "#fff"; c.fillText("KAFFEE 2,80", 14, 22); c.fillText("KUCHEN 3,50", 14, 34);
        windowV(c, 110, 14, 90, 50); windowV(c, 220, 14, 90, 50);
        R(c, 8, 96, 96, 10, OL); R(c, 9, 97, 94, 8, "#8a5a3a"); R(c, 12, 106, 88, 50, "#6a3e28"); box(c, 20, 76, 26, 20, "#5a5a5a"); R(c, 26, 80, 14, 8, "#222");
        [[150, 128], [218, 130], [286, 124]].forEach(([x, y]) => { c.fillStyle = OL; c.beginPath(); c.ellipse(x + 16, y, 20, 6, 0, 0, 7); c.fill(); c.fillStyle = "#c8a878"; c.beginPath(); c.ellipse(x + 16, y - 1, 19, 5, 0, 0, 7); c.fill(); R(c, x + 14, y + 4, 4, 24, "#3a2a1a"); R(c, x + 10, y - 6, 6, 5, "#f4f2ec"); });
        plant(c, 296, 92);
      }
    },
    krankenhaus: {
      title: "Krankenhaus – Unfallchirurgie", slots: { a: [236, 150] },
      spots: { bett: [16, 80, 140, 56], fenster: [180, 14, 110, 56], monitor: [160, 60, 30, 26] },
      draw(c, st) {
        wall(c, "#dce8e4"); floor(c, "#b8c8c4", "tile");
        windowV(c, 180, 14, 110, 56);
        box(c, 16, 104, 140, 30, "#e8ece8"); R(c, 18, 96, 136, 14, "#f4f6f4"); R(c, 20, 94, 30, 12, "#fff"); R(c, 14, 88, 4, 50, "#8a9a96"); R(c, 154, 96, 4, 42, "#8a9a96");
        R(c, 30, 134, 4, 34, "#666"); R(c, 140, 134, 4, 34, "#666");
        box(c, 160, 60, 30, 26, "#2a2e36"); R(c, 163, 63, 24, 18, "#0a2a1a"); for (let i = 0; i < 24; i += 2) R(c, 163 + i, 72 + Math.round(Math.sin(i) * 4), 2, 1, "#50e080");
        R(c, 174, 86, 2, 70, "#888");
        if (st && st.flags.inBed) { R(c, 28, 94, 14, 12, OL); R(c, 29, 96, 12, 9, "#e2b28e"); R(c, 29, 94, 12, 4, "#5a3a22"); R(c, 32, 99, 2, 1, "#111"); R(c, 37, 99, 2, 1, "#111"); R(c, 44, 100, 104, 12, "#9ab0c8"); R(c, 44, 100, 104, 2, "#b8cce0"); }
      }
    },
  };

  function drawRoom(c, id, st) { c.imageSmoothingEnabled = false; c.clearRect(0, 0, 320, 180); ROOMS[id].draw(c, st); }

  return { FURN, furnList, furnPos, TS, MW, MH, LOCS, tiles, solid, buildMap, renderMap, get MAPC() { return MAPC; }, drawWalker, drawCar, portrait, person, ROOMS, drawRoom, R, sh, rng, HR, VR };
})();
