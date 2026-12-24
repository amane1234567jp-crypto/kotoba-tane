/* ================= 絵の 部品（のっぺらぼう・ピーター・パン・ひみつの はなぞの）2026-12-08 ================= */
/* ---- のっぺらぼう ---- */
function noFace(p, hy, rx = 50, ry = 50, skin = "#F6D2AE", dy = 6) { // かおを つるりと けす（p.nf.v：0〜1）
  const k = el("g", { opacity: 0 }, p.head.g); el("ellipse", { cx: 0, cy: hy + dy, rx: rx - 4, ry: ry - 10, fill: skin }, k);
  el("ellipse", { cx: -16, cy: hy - 10, rx: 14, ry: 8, fill: "#FFFFFF", opacity: .35 }, k); // てかり
  p.nf = { v: 0 }; TICK.add(() => k.setAttribute("opacity", p.nf.v.toFixed(3))); return k;
}
function backHead(p, hy, skin = "#F2C9A0", hair = "#E8E4DC") { // うしろあたま（せなかを むけて いる）p.back.v
  const k = el("g", { opacity: 0 }, p.head.g); el("ellipse", { cx: 0, cy: hy + 14, rx: 56, ry: 62, fill: skin, ...SK(4.5) }, k); el("path", { d: `M-56 ${hy + 20} Q0 ${hy + 90} 56 ${hy + 20} Q50 ${hy + 60} 0 ${hy + 76} Q-50 ${hy + 60} -56 ${hy + 20} Z`, fill: hair, ...SK(3.5) }, k);
  p.back = { v: 0 }; TICK.add(() => k.setAttribute("opacity", p.back.v.toFixed(2))); return k; }
function chochin(p, lit = 1) { // てに さげる ちょうちん（p.lamp.v で あかるさ）
  const h = p.armR.hand, k = el("g", {}, h); el("path", { d: `M${p.armR.hx || 40} ${(p.armR.hy || -70) + 4} V${(p.armR.hy || -70) + 22}`, ...NOF, ...SK(3) }, k);
  const g = el("g", { transform: `translate(${p.armR.hx || 40} ${(p.armR.hy || -70) + 62})` }, k);
  const glow = el("circle", { r: 150, fill: gradR("chG" + (++chochin.n), [[0, "#FFD27A", .55], [1, "#FFD27A", 0]]) }, g);
  el("rect", { x: -26, y: -48, width: 52, height: 10, rx: 3, fill: EI }, g); el("ellipse", { cx: 0, cy: 0, rx: 30, ry: 42, fill: "#FFE6A8", ...SK(4) }, g);
  [-24, -10, 6, 22].forEach(y => el("path", { d: `M-28 ${y} Q0 ${y + 6} 28 ${y}`, ...NOF, stroke: "#D9A65A", "stroke-width": 2.5 }, g)); el("rect", { x: -20, y: 38, width: 40, height: 9, rx: 3, fill: EI }, g);
  el("text", { x: 0, y: 8, "text-anchor": "middle", "font-size": 26, "font-family": "serif", fill: "#C9353E" }, g).textContent = "灯";
  p.lamp = { v: lit }; TICK.add(() => { const f = .85 + Math.sin(now() * 13) * .08 + Math.sin(now() * 7.3) * .06; glow.setAttribute("opacity", (p.lamp.v * f).toFixed(3)); g.setAttribute("opacity", (.35 + .65 * p.lamp.v).toFixed(3)); });
  return k;
}
chochin.n = 0;
function ishigaki(g, y0, y1) { el("rect", { x: -200, y: y0, width: 2000, height: y1 - y0, fill: "#3A3C4A" }, g); // いしがき
  for (let y = y0, r = 0; y < y1; y += 46, r++) for (let x = -200 + (r % 2) * 50; x < 1800; x += 100) el("rect", { x: x + 3, y: y + 3, width: 94, height: 40, rx: 10, fill: "#474A5A", stroke: "#2A2C36", "stroke-width": 3 }, g); }
function willow(g, x, y, s = 1) { const k = el("g", { transform: `translate(${x} ${y}) scale(${s})` }, g); el("path", { d: "M-16 0 Q-26 -200 4 -380 L22 -380 Q8 -200 16 0 Z", fill: "#2E2A2E", ...SK(4) }, k);
  const br = []; for (let i = 0; i < 9; i++) { const bx = -150 + i * 40; br.push({ e: el("path", { ...NOF, stroke: "#3E5A44", "stroke-width": 7, "stroke-linecap": "round" }, k), bx, ph: i }); }
  TICK.add(() => { const t = now(); br.forEach(B => { const sw = Math.sin(t * 1.3 + B.ph * .6) * 26; B.e.setAttribute("d", `M10 -370 Q${B.bx} -360 ${B.bx + sw * .4} -200 Q${B.bx + sw} -100 ${B.bx + sw * 1.2} -20`); }); }); return k; }
function yatai(g, x, y, s = 1) { const k = el("g", { transform: `translate(${x} ${y}) scale(${s})` }, g); // そばやの やたい
  el("rect", { x: -200, y: -170, width: 400, height: 170, fill: "#6E4A2E", ...SK(5) }, k); el("rect", { x: -200, y: -200, width: 400, height: 30, fill: "#8A5E3A", ...SK(4) }, k);
  el("path", { d: "M-190 -200 V-420 M190 -200 V-420", ...NOF, ...SK(9) }, k); el("path", { d: "M-230 -420 L230 -420 L210 -460 L-210 -460 Z", fill: "#4A3224", ...SK(5) }, k);
  const nr = el("g", {}, k); [-150, -50, 50, 150].forEach((nx, i) => { el("rect", { x: nx - 48, y: -418, width: 96, height: 120, fill: "#2F3E6A", ...SK(4) }, nr); el("text", { x: nx, y: -340, "text-anchor": "middle", "font-size": 64, "font-family": "serif", fill: "#F4F1EA" }, nr).textContent = "そば"[i % 2] || ""; });
  [-120, 120].forEach(wx => el("circle", { cx: wx, cy: 0, r: 34, fill: "#5A3A22", ...SK(5) }, k));
  el("ellipse", { cx: 60, cy: -210, rx: 60, ry: 14, fill: "#3E2E26", ...SK(3) }, k); // なべ
  const steam = el("g", {}, k); TICK.add(() => { const t = now(); steam.innerHTML = ""; for (let i = 0; i < 3; i++) { const ph = (t * .5 + i / 3) % 1; el("path", { d: `M${40 + i * 20} ${-220 - ph * 120} q12 -20 0 -40`, ...NOF, stroke: "#FFFFFF", "stroke-width": 5, opacity: (.5 * (1 - ph)).toFixed(2), "stroke-linecap": "round" }, steam); } });
  const lampG = el("g", { transform: "translate(-150 -260)" }, k), glow = el("circle", { r: 260, fill: gradR("ytG", [[0, "#FFC86A", .6], [1, "#FFC86A", 0]]) }, lampG);
  el("ellipse", { rx: 28, ry: 38, fill: "#FFE6A8", ...SK(4) }, lampG); el("path", { d: "M0 -38 V-130", ...NOF, ...SK(3) }, lampG);
  const Y = { root: k, lamp: { v: 1 } }; TICK.add(() => { glow.setAttribute("opacity", (Y.lamp.v * (.85 + Math.sin(now() * 11) * .1)).toFixed(3)); lampG.setAttribute("opacity", (.25 + .75 * Y.lamp.v).toFixed(3)); }); return Y; }
function mujina(g, x, y) { const k = el("g", {}, g), M = { x, y, face: 1, s: 1, run: 0 }; const b = el("g", {}, k);
  el("ellipse", { cx: 0, cy: -50, rx: 70, ry: 44, fill: "#6E5A48", ...SK(4.5) }, b); el("path", { d: "M-64 -60 Q-120 -80 -110 -30 Q-90 -20 -66 -40 Z", fill: "#5A4838", ...SK(4) }, b); // しっぽ
  el("circle", { cx: 66, cy: -74, r: 36, fill: "#6E5A48", ...SK(4.5) }, b); el("path", { d: "M44 -84 Q66 -66 92 -82 L92 -66 Q66 -54 44 -70 Z", fill: "#2B2230" }, b); // めの まわりの くろ
  el("circle", { cx: 60, cy: -78, r: 4, fill: "#FFFFFF" }, b); el("circle", { cx: 82, cy: -78, r: 4, fill: "#FFFFFF" }, b); el("circle", { cx: 100, cy: -66, r: 7, fill: EI }, b); [50, 76].forEach(ex => el("path", { d: `M${ex - 10} -106 l8 -14 l8 14`, fill: "#6E5A48", ...SK(3) }, b));
  const legs = [-40, -16, 24, 48].map(lx => el("rect", { x: lx - 8, y: -20, width: 16, height: 26, rx: 6, fill: "#4A3A2E", ...SK(3) }, b));
  TICK.add(() => { const t = now(); legs.forEach((L, i) => L.setAttribute("transform", `rotate(${(M.run ? Math.sin(t * 22 + i * 1.6) * 26 : 0).toFixed(1)} ${[-40, -16, 24, 48][i]} -20)`)); k.setAttribute("transform", `translate(${M.x.toFixed(1)} ${(M.y - (M.run ? Math.abs(Math.sin(t * 22)) * 10 : 0)).toFixed(1)}) scale(${M.face * M.s} ${M.s})`); });
  M.root = k; return M; }

/* ---- ピーター・パン（ディズニー版には よせない：ピーターは 木の葉の ふく、ティンクは ひかりの つぶ） ---- */
Object.assign(OUTFIT, {
  peter: { coat: "#6EA454", trim: "#4E7E3A", pants: "#6EA454", boots: "#8A6A44", acc: [] },
  john: { coat: "#EDE8F4", trim: "#A898CC", pants: "#EDE8F4", boots: "#F6D2B6", acc: ["buttons"] },
  hook: { coat: "#9E2A34", trim: "#E2B84E", pants: "#2B2230", boots: "#1C1D22", acc: ["buttons2"] },
  pirate: { coat: "#EFE6D2", trim: "#3E5A8A", pants: "#3E5A8A", boots: "#3B2E2A", acc: [] },
  lost: { coat: "#A88A5E", trim: "#6E5232", pants: "#7A5A3E", boots: "#5A4232", acc: ["patch"] },
  craven: { coat: "#2B2B36", trim: "#5A5A6E", pants: "#3E3E46", boots: "#1C1D22", acc: ["tie", "buttons"] },
  dickon: { coat: "#7A8E4E", trim: "#8A6A44", pants: "#6E5232", boots: "#4A3428", acc: ["buttons"] },
  colin: { coat: "#F2EEE6", trim: "#C9B8D9", pants: "#F2EEE6", boots: "#EAD6C8", acc: [] },
  ben: { coat: "#8A7A5A", trim: "#5A4A3A", pants: "#6E5E4A", boots: "#4A3428", acc: ["hat"] },
});
function leafSuit(p) { const k = el("g", {}, p.body); [[-30, -180, -20], [8, -186, 15], [34, -160, 40], [-36, -130, -35], [0, -140, 5], [30, -110, 30], [-24, -96, -10], [14, -90, 20]].forEach(([x, y, r]) =>
  el("path", { d: "M0 -16 Q14 -2 0 16 Q-14 -2 0 -16 Z M0 -14 V14", fill: "#7FBE5E", ...SK(2.5), transform: `translate(${x} ${y}) rotate(${r})` }, k)); return k; }
const makePeter = () => { const p = makeEuro({ hair: "#B8742E", style: "curly", skin: "#F2CBA6", outfit: "peter" }); leafSuit(p); return p; };
const makeWendy = () => makeLadyE({ hair: "#7A4E2E", dress: "#C6DDF0" });
const makeJohn = () => { const p = makeEuro({ hair: "#3B2E2A", style: "short", glasses: 1, outfit: "john" }); topHat(p, "#26262E"); return p; };
const makeMikey = () => makeBoy(); // マイケル（すえっこ）
function pirateHat(p, col = "#1E1E26", feather = "#E8E2D2") { const H = p.head.g, hy = -250, k = el("g", {}, H);
  el("path", { d: `M-80 ${hy - 34} Q0 ${hy - 70} 80 ${hy - 34} Q40 ${hy - 120} 0 ${hy - 112} Q-40 ${hy - 120} -80 ${hy - 34} Z`, fill: col, ...SK(4) }, k);
  el("path", { d: `M-60 ${hy - 40} Q0 ${hy - 60} 60 ${hy - 40}`, ...NOF, stroke: "#E2B84E", "stroke-width": 6 }, k);
  el("path", { d: `M20 ${hy - 100} Q90 ${hy - 160} 120 ${hy - 120} Q80 ${hy - 120} 30 ${hy - 90} Z`, fill: feather, ...SK(3) }, k); return k; }
function hookHand(p) { const h = p.armR.hand; [...h.children].forEach(c => c.setAttribute("opacity", 0)); const x = p.armR.hx || 46, y = p.armR.hy || -84;
  const d = `M${x} ${y + 8} V${y + 30} Q${x} ${y + 58} ${x + 22} ${y + 54} Q${x + 34} ${y + 48} ${x + 28} ${y + 34}`;
  el("path", { d, ...NOF, stroke: EI, "stroke-width": 15, "stroke-linecap": "round" }, h); el("path", { d, ...NOF, stroke: "#C9CED6", "stroke-width": 8, "stroke-linecap": "round" }, h);
  el("rect", { x: x - 13, y: y - 10, width: 26, height: 20, rx: 4, fill: "#E2B84E", ...SK(3) }, h); }
const makeHook = () => { const p = makeEuro({ hair: "#1E1E26", style: "curly", beard: "mous", skin: "#EBC3A0", outfit: "hook" }); pirateHat(p); hookHand(p); return p; };
function bandana(p, col = "#C9353E") { const H = p.head.g, hy = -250; el("path", { d: `M-50 ${hy - 20} Q0 ${hy - 76} 50 ${hy - 20} Q0 ${hy - 34} -50 ${hy - 20} Z`, fill: col, ...SK(4) }, H); el("path", { d: `M-48 ${hy - 22} l-26 18 l10 6 Z`, fill: col, ...SK(3) }, H); }
const makePirate = (k = 0) => { const p = makeEuro({ hair: ["#5A4232", "#2B2326", "#8A5A32"][k % 3], style: ["bald", "short", "curly"][k % 3], beard: ["full", "mous", "bigmous"][k % 3], outfit: "pirate" }); bandana(p, ["#C9353E", "#3E5A8A", "#E2B84E"][k % 3]); return p; };
const makeLost = (k = 0) => makeEuro({ hair: ["#7A5232", "#E8C25E", "#2B2326", "#C8502E"][k % 4], style: ["curly", "short", "short", "curly"][k % 4], outfit: "lost" });
function tinkLight(g, x, y) { // ティンカー・ベル：ちいさな ひかりの つぶ（はねが ちらちら）
  const T = { x, y, v: 1, tx: null, ty: null, k: el("g", {}, g) }; const glow = el("circle", { r: 70, fill: gradR("tkG", [[0, "#FFF6B0", .9], [1, "#FFE27A", 0]]) }, T.k);
  const w = el("g", {}, T.k); [-1, 1].forEach(sd => el("ellipse", { cx: sd * 16, cy: -6, rx: 16, ry: 9, fill: "#E8F6FF", opacity: .8, ...SK(2) }, w)); el("circle", { r: 11, fill: "#FFFBE0", ...SK(2.5) }, T.k);
  const tr = el("g", {}, g); let st = 0;
  TICK.add(dt => { const t = now(); if (T.tx != null) { T.x += (T.tx - T.x) * Math.min(1, dt * 3); T.y += (T.ty - T.y) * Math.min(1, dt * 3); }
    const jx = Math.sin(t * 3.1) * 14, jy = Math.sin(t * 4.3) * 10; T.k.setAttribute("transform", `translate(${(T.x + jx).toFixed(1)} ${(T.y + jy).toFixed(1)}) scale(${(.4 + .6 * T.v).toFixed(3)})`);
    glow.setAttribute("opacity", (T.v * (.8 + Math.sin(t * 9) * .2)).toFixed(3)); w.setAttribute("transform", `scale(1 ${(.4 + Math.abs(Math.sin(t * 30)) * .6).toFixed(2)})`);
    st -= dt; if (st < 0 && T.v > .3) { st = .12; const s = el("circle", { cx: T.x + jx, cy: T.y + jy, r: 4, fill: "#FFF1A8" }, tr); let a = 0; TICK.add(d2 => { a += d2; s.setAttribute("opacity", Math.max(0, 1 - a * 1.5).toFixed(2)); s.setAttribute("cy", (+s.getAttribute("cy") + d2 * 40).toFixed(1)); if (a > .7) { s.remove(); return false; } }); } });
  return T; }
function pixieDust(g, x, y, n = 30) { for (let i = 0; i < n; i++) { const s = el("circle", { r: 3 + Math.random() * 5, fill: ["#FFF1A8", "#FFFFFF", "#FFD25E"][i % 3] }, g); const vx = (Math.random() - .5) * 300, vy = -Math.random() * 200; let t = 0;
  TICK.add(dt => { t += dt; s.setAttribute("cx", (x + vx * t).toFixed(1)); s.setAttribute("cy", (y + vy * t + 260 * t * t).toFixed(1)); s.setAttribute("opacity", Math.max(0, 1 - t / 1.6).toFixed(2)); if (t > 1.6) { s.remove(); return false; } }); } }
function starField(g, n = 70, y1 = 600) { const st = []; for (let i = 0; i < n; i++) st.push({ e: el("circle", { cx: Math.random() * 1700 - 50, cy: Math.random() * y1, r: 1.5 + Math.random() * 3, fill: "#FFF8D8" }, g), ph: Math.random() * 9 });
  TICK.add(() => { const t = now(); st.forEach(s => s.e.setAttribute("opacity", (.4 + .6 * Math.abs(Math.sin(t * 1.5 + s.ph))).toFixed(2))); }); }
function bigStar(g, x, y, r = 30) { const k = el("g", { transform: `translate(${x} ${y})` }, g); el("circle", { r: r * 3, fill: gradR("bsG" + x, [[0, "#FFF6C8", .7], [1, "#FFF6C8", 0]]) }, k);
  el("path", { d: `M0 ${-r} L${r * .3} ${-r * .3} L${r} 0 L${r * .3} ${r * .3} L0 ${r} L${-r * .3} ${r * .3} L${-r} 0 L${-r * .3} ${-r * .3} Z`, fill: "#FFF6C8" }, k); return k; }
function londonRoofs(g, y = 760, col = "#2A2F48") { const k = el("g", {}, g); let x = -200; while (x < 1800) { const w = 140 + (x * 7 % 90), h = 120 + (x * 13 % 140);
  el("path", { d: `M${x} ${y} V${y - h} L${x + w / 2} ${y - h - 50} L${x + w} ${y - h} V${y} Z`, fill: col }, k); el("rect", { x: x + w * .65, y: y - h - 60, width: 18, height: 50, fill: col }, k);
  for (let wy = y - h + 26; wy < y - 20; wy += 50) for (let wx = x + 22; wx < x + w - 30; wx += 44) if ((wx * wy) % 3 < 1.2) el("rect", { x: wx, y: wy, width: 18, height: 24, fill: "#FFD27A", opacity: .85 }, k); x += w + 10; }
  const tw2 = el("g", { transform: "translate(1180 0)" }, k); el("rect", { x: -40, y: y - 520, width: 80, height: 520, fill: col }, tw2); el("path", { d: `M-50 ${y - 520} L0 ${y - 620} L50 ${y - 520} Z`, fill: col }, tw2); el("circle", { cx: 0, cy: y - 460, r: 28, fill: "#FFF1C8" }, tw2); // とけいだい
  return k; }
function nursery(g) { room(g, "#E9DCC6", "#A07A5A"); const win = el("g", {}, g); el("rect", { x: 620, y: 200, width: 360, height: 420, fill: "#1E2A50", ...SK(6) }, win); starField(win, 14, 600); el("circle", { cx: 880, cy: 290, r: 34, fill: "#FFF3B8" }, win);
  // まどわくは ひらいた とびら
  const L = el("rect", { x: 520, y: 200, width: 100, height: 420, fill: "#BFD6E8", opacity: .5, ...SK(5) }, g), R = el("rect", { x: 980, y: 200, width: 100, height: 420, fill: "#BFD6E8", opacity: .5, ...SK(5) }, g);
  el("path", { d: "M620 200 V620 H980 V200 Z", ...NOF, ...SK(10), stroke: "#8A6A4A" }, g);
  const cur = [el("path", { fill: "#C9545A", ...SK(4) }, g), el("path", { fill: "#C9545A", ...SK(4) }, g)]; TICK.add(() => { const t = now(), w = Math.sin(t * 1.7) * 18; cur[0].setAttribute("d", `M500 180 L640 180 Q${600 + w} 400 ${620 + w} 640 L500 640 Z`); cur[1].setAttribute("d", `M1100 180 L960 180 Q${1000 - w} 400 ${980 - w} 640 L1100 640 Z`); });
  [[220, "#E8D2D8"], [1380, "#D2E2EE"]].forEach(([bx, c]) => { el("rect", { x: bx - 130, y: 820, width: 260, height: 90, rx: 14, fill: c, ...SK(5) }, g); el("rect", { x: bx - 140, y: 740, width: 24, height: 180, rx: 8, fill: "#8A6A4A", ...SK(4) }, g); el("ellipse", { cx: bx + 70, cy: 812, rx: 50, ry: 22, fill: "#FFFFFF", ...SK(4) }, g); });
  return { L, R }; }
function mermaid(g, x, y, hair = "#E5655A", tail = "#3EA8A0", flip = 1) { const k = el("g", { transform: `translate(${x} ${y}) scale(${flip} 1)` }, g);
  const tl = el("path", { fill: tail, ...SK(4) }, k); el("ellipse", { cx: 0, cy: -70, rx: 30, ry: 40, fill: "#F6D2B6", ...SK(4) }, k); el("path", { d: "M-24 -80 Q0 -66 24 -80 L22 -60 Q0 -50 -22 -60 Z", fill: tail, ...SK(3) }, k);
  el("circle", { cx: 0, cy: -140, r: 34, fill: "#F6D2B6", ...SK(4) }, k); el("path", { d: "M-36 -140 Q-40 -186 0 -180 Q40 -186 38 -140 Q50 -80 30 -40 Q20 -100 24 -150 Q0 -160 -24 -150 Q-20 -100 -30 -40 Q-50 -80 -36 -140 Z", fill: hair, ...SK(4) }, k);
  el("circle", { cx: -10, cy: -138, r: 4, fill: EI }, k); el("circle", { cx: 12, cy: -138, r: 4, fill: EI }, k); el("path", { d: "M-6 -124 Q2 -118 10 -124", ...NOF, ...SK(3) }, k);
  const arm = el("g", {}, k); el("path", { d: "M24 -96 L60 -150", ...NOF, stroke: "#F6D2B6", "stroke-width": 14, "stroke-linecap": "round" }, arm); el("rect", { x: 52, y: -172, width: 30, height: 12, rx: 3, fill: "#F2C64E", ...SK(2.5), transform: "rotate(-30 66 -166)" }, arm);
  TICK.add(() => { const t = now(), w = Math.sin(t * 2 + x) * 20; tl.setAttribute("d", `M-26 -40 Q-30 20 ${20 + w} 50 L${60 + w} 30 L${50 + w} 80 L${10 + w} 60 Q-50 40 -30 -40 Z`); arm.setAttribute("transform", `rotate(${(Math.sin(t * 3 + x) * 10).toFixed(1)} 24 -96)`); }); return k; }
function crocodile(g, x, y, s = 1) { const C = { x, y, s, face: -1, jaw: 0, k: el("g", {}, g) }; const b = el("g", {}, C.k);
  el("path", { d: "M-260 0 Q-200 -70 -40 -70 L120 -60 Q160 -58 170 -30 L170 10 Q60 30 -40 24 Q-200 20 -260 0 Z", fill: "#5E8A4A", ...SK(5) }, b); [-200, -150, -100, -50, 0, 50].forEach(bx => el("path", { d: `M${bx} -68 l16 -22 l16 22`, fill: "#4A7A3A", ...SK(3) }, b));
  const clk = el("g", { transform: "translate(-40 -20)" }, b); el("circle", { r: 34, fill: "#FFF8E6", ...SK(4) }, clk); const hand = el("path", { d: "M0 0 V-24", ...NOF, ...SK(4) }, clk); el("path", { d: "M0 0 H16", ...NOF, ...SK(4) }, clk);
  const jaw = el("g", {}, b); el("path", { d: "M120 -8 L320 -14 Q330 0 320 10 L120 22 Z", fill: "#5E8A4A", ...SK(5) }, jaw); [150, 190, 230, 270].forEach(tx => el("path", { d: `M${tx} -10 l10 -14 l10 14`, fill: "#FFFFFF", ...SK(2.5) }, jaw));
  const up = el("g", {}, b); el("path", { d: "M120 -60 L320 -40 Q336 -28 320 -16 L120 -14 Z", fill: "#6E9A56", ...SK(5) }, up); el("circle", { cx: 150, cy: -66, r: 18, fill: "#F2E26A", ...SK(4) }, up); el("circle", { cx: 154, cy: -66, r: 6, fill: EI }, up);
  TICK.add(() => { const t = now(); hand.setAttribute("transform", `rotate(${(Math.floor(t * 2) * 30) % 360})`); up.setAttribute("transform", `rotate(${(-C.jaw * 18).toFixed(1)} 120 -14)`);
    C.k.setAttribute("transform", `translate(${C.x.toFixed(1)} ${(C.y + Math.sin(t * 2) * 6).toFixed(1)}) scale(${C.s * C.face} ${C.s})`); }); return C; }
function pirateShip(g, x, y, s = 1) { const S = { x, y, s, rock: 1, k: el("g", {}, g) }; const k = el("g", {}, S.k);
  el("path", { d: "M-520 -80 L520 -80 L460 60 L-440 60 Z", fill: "#5A3A28", ...SK(6) }, k); el("path", { d: "M-520 -80 L-560 -170 L-430 -80 Z M520 -80 L580 -200 L470 -80 Z", fill: "#6E4A30", ...SK(5) }, k);
  for (let i = -4; i <= 4; i++) el("circle", { cx: i * 100, cy: -20, r: 14, fill: "#2B2230", ...SK(3) }, k);
  el("path", { d: "M-520 -80 H520", ...NOF, stroke: "#8A5E3A", "stroke-width": 14 }, k);
  [[-200, 620], [240, 700]].forEach(([mx, mh]) => { el("path", { d: `M${mx} -80 V${-mh}`, ...NOF, ...SK(12) }, k); el("path", { d: `M${mx - 170} ${-mh + 120} Q${mx} ${-mh + 160} ${mx + 170} ${-mh + 120} L${mx + 150} ${-mh + 380} Q${mx} ${-mh + 420} ${mx - 150} ${-mh + 380} Z`, fill: "#E8DFC8", ...SK(5) }, k); });
  const fl = el("g", { transform: "translate(240 -700)" }, k); el("path", { d: "M0 0 L110 10 L100 80 L0 70 Z", fill: "#1E1E26", ...SK(4) }, fl); el("circle", { cx: 52, cy: 32, r: 16, fill: "#F4F1EA" }, fl); el("path", { d: "M30 58 L74 48 M30 48 L74 58", ...NOF, stroke: "#F4F1EA", "stroke-width": 6 }, fl);
  S.deck = el("g", {}, S.k); S.plank = el("g", { opacity: 0 }, S.k); el("rect", { x: 500, y: -96, width: 220, height: 20, rx: 4, fill: "#8A6A44", ...SK(4) }, S.plank);
  TICK.add(() => { const t = now(); S.k.setAttribute("transform", `translate(${S.x.toFixed(1)} ${(S.y + Math.sin(t * 1.4) * 8 * S.rock).toFixed(1)}) rotate(${(Math.sin(t * 1.1) * 1.4 * S.rock).toFixed(2)}) scale(${S.s})`); }); return S; }
function neverIsland(g, x, y, s = 1) { const k = el("g", { transform: `translate(${x} ${y}) scale(${s})` }, g); el("path", { d: "M-520 40 Q-420 -120 -260 -150 Q-160 -330 0 -360 Q140 -300 220 -180 Q400 -170 520 40 Z", fill: "#5E9A4E", ...SK(6) }, k);
  el("path", { d: "M-160 -150 Q0 -330 80 -260 Q20 -200 -40 -150 Z", fill: "#7AB25E" }, k); [[-320, -120], [-200, -170], [260, -150], [380, -90], [120, -230]].forEach(([tx, ty]) => roundTree(k, tx, ty, .5));
  el("path", { d: "M-80 30 Q0 -30 100 20", fill: "#7EC4E8", ...SK(4) }, k); return k; }
function burstRays(g, x, y, n = 16, col = "#FFF1A8", op = .5, hold = 1.8) { const r = rays(g, x, y, n, col); fadeRays(g, col); tw(r, "op", op * .8, .5).then(() => wait(hold)).then(() => tw(r, "op", 0, 1)); return r; }
function swordFlash(g, x, y) { sparkleBurst(g, x, y, 8, ["#FFFFFF", "#DDE6F0", "#FFE27A"]); blip(1800, 2600, .08, "square", .06); }

/* ---- ひみつの はなぞの ---- */
const makeMary = () => makeLadyE({ hair: "#4A2E22", dress: "#9A92B4" });
const makeMartha = () => { const p = makeLadyE({ hair: "#8A5A32", dress: "#5A6E8A" }); el("path", { d: "M-34 -150 L34 -150 L40 -40 L-40 -40 Z", fill: "#F4F1EA", ...SK(3.5) }, p.body); return p; };
const makeBen = () => makeEuro({ hair: "#D9D6D2", style: "bald", beard: "full", skin: "#EBC3A0", outfit: "ben" });
const makeDickon = () => makeEuro({ hair: "#B8602E", style: "curly", skin: "#EFC29E", outfit: "dickon" });
const makeColin = () => makeEuro({ hair: "#3B2E2A", style: "short", skin: "#F6E4DA", outfit: "colin" });
const makeCraven = () => makeEuro({ hair: "#2B2326", style: "slick", skin: "#EBC3A0", outfit: "craven" });
function robin(g, x, y, s = 1) { const R = { x, y, s, face: 1, hopT: 0, k: el("g", {}, g) }; const b = el("g", {}, R.k);
  el("ellipse", { cx: 0, cy: -30, rx: 30, ry: 26, fill: "#8A6A4A", ...SK(4) }, b); el("path", { d: "M10 -40 Q34 -30 26 -12 Q8 -8 4 -24 Z", fill: "#E5604A" }, b); el("circle", { cx: 22, cy: -52, r: 16, fill: "#8A6A4A", ...SK(4) }, b);
  el("path", { d: "M14 -46 Q26 -40 34 -48 L38 -40 Q26 -32 14 -40 Z", fill: "#E5604A" }, b); el("circle", { cx: 26, cy: -56, r: 3.5, fill: EI }, b); el("path", { d: "M36 -54 L48 -50 L36 -46 Z", fill: "#3B2E2A" }, b); el("path", { d: "M-28 -34 L-52 -44 L-46 -24 Z", fill: "#6E5238", ...SK(3) }, b);
  el("path", { d: "M-6 -6 V6 M6 -6 V6", ...NOF, ...SK(3) }, b);
  R.hop = (n = 1) => { R.hopT = n; }; TICK.add(dt => { R.hopT = Math.max(0, R.hopT - dt * 2); const j = R.hopT > 0 ? Math.abs(Math.sin(R.hopT * Math.PI * 2)) * 26 : 0;
    R.k.setAttribute("transform", `translate(${R.x.toFixed(1)} ${(R.y - j).toFixed(1)}) scale(${R.s * R.face} ${R.s})`); }); return R; }
function squirrel(g, x, y, s = 1, f = 1) { const k = el("g", { transform: `translate(${x} ${y}) scale(${s * f} ${s})` }, g); el("path", { d: "M-20 -10 Q-80 -40 -50 -110 Q-20 -130 -10 -90 Q-40 -60 -14 -24 Z", fill: "#B8602E", ...SK(4) }, k);
  el("ellipse", { cx: 6, cy: -30, rx: 22, ry: 28, fill: "#C87A3E", ...SK(4) }, k); el("circle", { cx: 20, cy: -62, r: 16, fill: "#C87A3E", ...SK(4) }, k); el("circle", { cx: 26, cy: -66, r: 3, fill: EI }, k); el("path", { d: "M14 -76 l2 -14 l8 12", fill: "#C87A3E", ...SK(3) }, k); return k; }
function wheelchair(g, x, y, s = 1) { const k = el("g", { transform: `translate(${x} ${y}) scale(${s})` }, g); el("circle", { cx: 0, cy: -60, r: 60, fill: "none", ...SK(8) }, k); el("circle", { cx: 0, cy: -60, r: 8, fill: EI }, k);
  el("rect", { x: -70, y: -150, width: 120, height: 20, rx: 6, fill: "#7A4E2E", ...SK(4) }, k); el("path", { d: "M-70 -140 V-280 M-70 -280 L-100 -300", ...NOF, ...SK(8) }, k); el("circle", { cx: 70, cy: -14, r: 14, fill: "none", ...SK(5) }, k); el("path", { d: "M50 -140 L70 -28", ...NOF, ...SK(6) }, k); return k; }
function manor(g, x, y, s = 1) { const k = el("g", { transform: `translate(${x} ${y}) scale(${s})` }, g); el("rect", { x: -500, y: -380, width: 1000, height: 380, fill: "#8A8478", ...SK(6) }, k);
  [-500, 300].forEach(tx => { el("rect", { x: tx, y: -520, width: 200, height: 520, fill: "#7A7468", ...SK(6) }, k); el("path", { d: `M${tx - 20} -520 L${tx + 100} -620 L${tx + 220} -520 Z`, fill: "#4A4A54", ...SK(5) }, k); });
  el("path", { d: "M-520 -380 L0 -480 L520 -380 Z", fill: "#55555F", ...SK(5) }, k);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 10; c++) el("rect", { x: -470 + c * 96, y: -340 + r * 110, width: 46, height: 70, fill: (r * c) % 7 === 3 ? "#FFD27A" : "#3A4254", ...SK(3.5) }, k);
  el("path", { d: "M-60 0 V-120 Q0 -170 60 -120 V0 Z", fill: "#4A3224", ...SK(5) }, k); return k; }
function moor(g, y = 700) { el("path", { d: `M-200 ${y} Q200 ${y - 90} 600 ${y - 30} Q1000 ${y - 120} 1800 ${y - 40} L1800 1200 L-200 1200 Z`, fill: "#8A7A8E", ...SK(5) }, g);
  el("path", { d: `M-200 ${y + 80} Q400 ${y + 20} 900 ${y + 70} Q1300 ${y + 10} 1800 ${y + 60} L1800 1200 L-200 1200 Z`, fill: "#7A8A5E", ...SK(5) }, g);
  for (let i = 0; i < 40; i++) el("circle", { cx: (i * 173) % 1800 - 100, cy: y + 30 + (i * 61) % 80, r: 8, fill: "#B89AC8", opacity: .8 }, g); } // ヒース
function gardenWall(g, y = 900, doorX = 900) { const k = el("g", {}, g); el("rect", { x: -200, y: y - 560, width: 2000, height: 560, fill: "#A08470", ...SK(6) }, k);
  for (let yy = y - 560, r = 0; yy < y; yy += 56, r++) for (let x = -200 + (r % 2) * 60; x < 1800; x += 120) el("rect", { x: x + 4, y: yy + 4, width: 112, height: 48, rx: 6, fill: "#AE927C", stroke: "#8A7060", "stroke-width": 3 }, k);
  el("path", { d: `M${doorX - 90} ${y} V${y - 260} Q${doorX} ${y - 330} ${doorX + 90} ${y - 260} V${y} Z`, fill: "#3E5A2E", ...SK(5) }, k); for (let i = 0; i < 5; i++) flower(k, doorX - 60 + i * 30, y - 30 - (i % 2) * 30, ["#E5607A", "#F2C64E", "#FFFFFF"][i % 3]); // とびらの むこう（はなぞの）
  const door = el("g", { transform: `translate(${doorX} ${y})` }, k); el("path", { d: "M-90 0 V-260 Q0 -330 90 -260 V0 Z", fill: "#6E4A2E", ...SK(6) }, door); el("circle", { cx: 54, cy: -130, r: 12, fill: "#C9A25E", ...SK(3) }, door); el("rect", { x: 30, y: -110, width: 14, height: 22, rx: 4, fill: EI }, door);
  const ivy = el("g", {}, k), leaves = []; for (let i = 0; i < 160; i++) { const lx = -200 + (i * 97) % 2000, ly = y - 560 + (i * 53) % 520; leaves.push(el("path", { d: "M0 -14 Q16 0 0 14 Q-16 0 0 -14 Z", fill: i % 3 ? "#4E7E3A" : "#5E9A4E", ...SK(2), transform: `translate(${lx} ${ly}) rotate(${i * 37 % 90})` }, ivy)); }
  const curtain = el("g", {}, k); for (let i = 0; i < 60; i++) { const lx = doorX - 110 + (i * 37) % 220, ly = y - 330 + (i * 71) % 330; el("path", { d: "M0 -16 Q18 0 0 16 Q-18 0 0 -16 Z", fill: i % 2 ? "#4E7E3A" : "#5E9A4E", ...SK(2), transform: `translate(${lx} ${ly}) rotate(${i * 41 % 90})` }, curtain); }
  const W = { door, curtain, lift: 0, doorX, y }; TICK.add(() => { const sw = Math.sin(now() * 2) * 4; curtain.setAttribute("transform", `translate(${(W.lift * 160 + sw).toFixed(1)} ${(-W.lift * 120).toFixed(1)}) rotate(${(W.lift * 24).toFixed(1)} ${doorX + 110} ${y - 330})`); }); return W; }
function rose(g, x, y, s = 1, c = "#E5607A") { const k = el("g", { transform: `translate(${x} ${y}) scale(${s})` }, g); el("circle", { r: 22, fill: c, ...SK(3.5) }, k); el("path", { d: "M-10 -4 Q0 -16 10 -4 Q0 8 -10 -4 Z M-14 6 Q0 18 14 6", ...NOF, stroke: mixHex(c, "#3B2E2A", .3), "stroke-width": 3 }, k); el("path", { d: "M-20 14 Q-36 20 -30 34 Q-14 30 -20 14 Z", fill: "#5E9A4E", ...SK(2.5) }, k); return k; }
function bloomBed(g, y, n = 30, seed = 1) { const k = el("g", {}, g), cols = ["#E5607A", "#F2C64E", "#B89AE0", "#FFFFFF", "#F29A6A", "#7EB8E8"]; for (let i = 0; i < n; i++) { const x = -150 + ((i * 131 + seed * 57) % 1900), yy = y + ((i * 47) % 90);
  el("path", { d: `M${x} ${yy + 40} V${yy}`, ...NOF, stroke: "#4E7E3A", "stroke-width": 5 }, k); if (i % 3 === 0) rose(k, x, yy, .9, cols[i % 6]); else flower(k, x, yy, cols[i % 6]); } return k; }
function sprout(g, x, y, s = 1) { const k = el("g", { transform: `translate(${x} ${y}) scale(${s})` }, g); el("path", { d: "M0 0 V-30", ...NOF, stroke: "#5E9A4E", "stroke-width": 6 }, k); el("path", { d: "M0 -24 Q-24 -40 -26 -20 Q-12 -14 0 -24 Z M0 -30 Q22 -48 26 -26 Q12 -20 0 -30 Z", fill: "#7AB25E", ...SK(3) }, k); return k; }
function rustyKey(g, x, y, s = 1) { const k = el("g", { transform: `translate(${x} ${y}) scale(${s})` }, g); el("circle", { cx: -40, cy: 0, r: 22, fill: "none", stroke: "#A0603A", "stroke-width": 12 }, k); el("path", { d: "M-18 0 H50 M34 0 V18 M46 0 V14", ...NOF, stroke: "#A0603A", "stroke-width": 12, "stroke-linecap": "round" }, k);
  el("circle", { cx: -40, cy: 0, r: 22, fill: "none", ...SK(3) }, k); return k; }
function candle(p) { const h = p.armR.hand, x = p.armR.hx || 40, y = p.armR.hy || -80, k = el("g", {}, h); el("rect", { x: x - 22, y: y - 6, width: 44, height: 10, rx: 4, fill: "#C9A25E", ...SK(3) }, k);
  el("rect", { x: x - 8, y: y - 56, width: 16, height: 50, fill: "#F4F1EA", ...SK(3) }, k); const fl = el("path", { fill: "#FFB84E", ...SK(2) }, k), glow = el("circle", { cx: x, cy: y - 70, r: 220, fill: gradR("cdG", [[0, "#FFD27A", .45], [1, "#FFD27A", 0]]) }, k);
  TICK.add(() => { const t = now(), h2 = 22 + Math.sin(t * 13) * 3; fl.setAttribute("d", `M${x} ${y - 56 - h2} Q${x + 9} ${y - 62} ${x} ${y - 56} Q${x - 9} ${y - 62} ${x} ${y - 56 - h2} Z`); glow.setAttribute("opacity", (.85 + Math.sin(t * 9) * .12).toFixed(2)); }); return k; }
