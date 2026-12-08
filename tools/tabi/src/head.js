/* ================= まるシマの たびすごろく（まち・しさく） =================
   江戸の 道中双六 と 桃鉄 を もとに した すごろく。まちの 地図を すすむ。
   ・もくてきち ルーレットで 行き先を きめ、がおと さきに つくのを きそう（さきに ついたら メダル 3こ）
   ・みちは いちばん ちかい みちを じどうで すすむ（すすむ みちは 光る 点で 見せる）
   ・おはなしマス：まちの 場面に こたえて メダル 1こ（ぽにーが かならず 見本を まるごと いう）
   ・もくてきちに ついたら、その お店や 場所の 場面（きっぷを かう・ちゅうもん など）
   ・もくてきちを 3つ まわったら おしまい。メダルが おおい ほうが かち。 */
const Q = new URLSearchParams(location.search);
const AUTO = Q.has("auto"), DEMO = Q.has("demo"), FAST = Q.has("fast");
const sleep = ms => new Promise(r => setTimeout(r, FAST ? ms / 6 : ms));
const ROUNDS = 3;

/* ---------- まちの 地図（盤の 座標 1000×1400） ----------
   こうさてん 3×3（まんなかが えき＝スタート）。こうさてんの あいだに マス。そとがわに もくてきち 6つ。 */
const NODES = [], N = {};
function addNode(id, x, y, t, extra = {}) { const n = { id, x, y, t, adj: [], ...extra }; NODES.push(n); N[id] = n; return n; }
function link(a, b) { N[a].adj.push(b); N[b].adj.push(a); }
const COLS = [260, 500, 740], ROWS = [420, 740, 1060];
for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) addNode(`J${r}${c}`, COLS[c], ROWS[r], r === 1 && c === 1 ? "eki" : "n");
// こうさてんの あいだの マス（よこは 1つ、たては 2つ）
const MID_T = ["good", "n", "bad", "bonus", "n", "good", "n", "good", "bad", "n", "bonus", "n", "good", "n", "bad", "n", "good", "n"];
let midK = 0;
function road(a, b, k) {
  let prev = a;
  for (let i = 1; i <= k; i++) {
    const id = `${a}-${b}-${i}`, A = N[a], B = N[b];
    addNode(id, A.x + (B.x - A.x) * i / (k + 1), A.y + (B.y - A.y) * i / (k + 1), MID_T[midK++ % MID_T.length]);
    link(prev, id); prev = id;
  }
  link(prev, b);
}
for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) road(`J${r}${c}`, `J${r}${c + 1}`, 1);
for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) road(`J${r}${c}`, `J${r + 1}${c}`, 2);
// もくてきち
const DPOS = { zoo: ["J00", 260, 170, 1], aqua: ["J02", 740, 170, 1], post: ["J02", 915, 420, 0], lib: ["J20", 85, 1060, 0], pan: ["J20", 260, 1305, 1], soba: ["J22", 740, 1305, 1] };
Object.entries(DPOS).forEach(([d, [j, x, y, k]]) => {
  addNode(d, x, y, "dest", { dest: d });
  let prev = j;
  for (let i = 1; i <= k; i++) { const id = `${d}-in`; addNode(id, (N[j].x + x) / 2, (N[j].y + y) / 2, "n"); link(prev, id); prev = id; }
  link(prev, d);
});
function pathTo(from, to) { // いちばん ちかい みち（おなじ ながさなら ランダム）
  const prev = { [from]: null }, q = [from];
  while (q.length) { const u = q.shift(); if (u === to) break; const nb = N[u].adj.slice().sort(() => Math.random() - .5); for (const v of nb) if (!(v in prev)) { prev[v] = u; q.push(v); } }
  const p = []; for (let u = to; u !== from && u != null; u = prev[u]) p.unshift(u); return p;
}
const dist = (a, b) => pathTo(a, b).length;

/* ---------- 盤の 絵 ---------- */
const board = document.getElementById("board");
const S6 = (w = 6) => ({ stroke: INK, "stroke-width": w, "stroke-linejoin": "round", "stroke-linecap": "round" });
const gBg = el("g", {}, board), gRoad = el("g", {}, board), gDecor = el("g", {}, board), gRoute = el("g", {}, board), gSq = el("g", {}, board), gDest = el("g", {}, board), gPick = el("g", {}, board), gPieces = el("g", {}, board), gFx = el("g", {}, board);
el("rect", { x: -400, y: -400, width: 1800, height: 2200, fill: "#BFE3A0" }, gBg);
function sakura(g, x, y, s = 1) {
  el("path", { d: `M${x - 12 * s} ${y + 70 * s} Q${x - 6 * s} ${y + 10 * s} ${x} ${y - 10 * s} Q${x + 6 * s} ${y + 10 * s} ${x + 12 * s} ${y + 70 * s} Z`, fill: "#9A6B43", ...S6(5) }, g);
  [[0, -60, 50], [-46, -28, 38], [46, -28, 38], [-26, -92, 34], [28, -94, 34]].forEach(([dx, dy, r]) => el("circle", { cx: x + dx * s, cy: y + dy * s, r: r * s, fill: "#FFC2D1", ...S6(5) }, g));
  [[0, -60, 47], [-46, -28, 35], [46, -28, 35], [-26, -92, 31], [28, -94, 31]].forEach(([dx, dy, r]) => el("circle", { cx: x + dx * s, cy: y + dy * s, r: r * s, fill: "#FFC2D1" }, g));
  [[-20, -50], [18, -70], [30, -30], [-36, -84]].forEach(([dx, dy]) => el("circle", { cx: x + dx * s, cy: y + dy * s, r: 6 * s, fill: "#FF8FB0" }, g));
}
function himawari(g, x, y, s = 1) {
  el("path", { d: `M${x} ${y} V${y + 70 * s}`, stroke: "#4FA24B", "stroke-width": 8 * s, "stroke-linecap": "round" }, g);
  el("path", { d: `M${x} ${y + 40 * s} q${-26 * s} ${-14 * s} ${-34 * s} ${4 * s} q${18 * s} ${12 * s} ${34 * s} ${-4 * s}`, fill: "#6DBB5E", ...S6(3) }, g);
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; el("ellipse", { cx: x + Math.cos(a) * 22 * s, cy: y + Math.sin(a) * 22 * s, rx: 14 * s, ry: 7 * s, fill: "#FFC93C", ...S6(3), transform: `rotate(${i * 30} ${x + Math.cos(a) * 22 * s} ${y + Math.sin(a) * 22 * s})` }, g); }
  el("circle", { cx: x, cy: y, r: 15 * s, fill: "#8A5A2B", ...S6(4) }, g);
}
function cloud(g, x, y, s = 1) { [[0, 0, 34], [-34, 8, 24], [34, 8, 26]].forEach(([dx, dy, r]) => el("circle", { cx: x + dx * s, cy: y + dy * s, r: r * s, fill: "#FFFFFF", ...S6(4) }, g)); [[0, 0, 31], [-34, 8, 21], [34, 8, 23]].forEach(([dx, dy, r]) => el("circle", { cx: x + dx * s, cy: y + dy * s, r: r * s, fill: "#FFFFFF" }, g)); }
function school(g, x, y, s = 1) { // こうしゃ（まんなかに とけい）
  const W = 300 * s, H = 170 * s;
  el("rect", { x: x - W / 2, y: y - H, width: W, height: H, rx: 10, fill: "#FFF3E0", ...S6(6) }, g);
  el("path", { d: `M${x - 60 * s} ${y - H} L${x} ${y - H - 70 * s} L${x + 60 * s} ${y - H} Z`, fill: "#FF8A7A", ...S6(6) }, g);
  el("rect", { x: x - 60 * s, y: y - H, width: 120 * s, height: H, fill: "#FFE7C2", ...S6(5) }, g);
  el("circle", { cx: x, cy: y - H - 18 * s, r: 24 * s, fill: "#FFFFFF", ...S6(5) }, g);
  el("path", { d: `M${x} ${y - H - 18 * s} v${-14 * s} M${x} ${y - H - 18 * s} h${10 * s}`, ...S6(4) }, g);
  for (const sx of [-1, 1]) for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++)
    el("rect", { x: x + sx * (82 * s + c * 44 * s) - 16 * s, y: y - H + 22 * s + r * 62 * s, width: 32 * s, height: 36 * s, rx: 5, fill: "#BDE3F2", ...S6(4) }, g);
  el("rect", { x: x - 26 * s, y: y - 64 * s, width: 52 * s, height: 64 * s, rx: 6, fill: "#9A6B43", ...S6(5) }, g);
  el("path", { d: `M${x} ${y - 64 * s} V${y}`, ...S6(4) }, g);
}
function ball(g, x, y, s = 1) { el("circle", { cx: x, cy: y, r: 30 * s, fill: "#FFFFFF", ...S6(5) }, g); el("path", { d: `M${x - 30 * s} ${y} Q${x} ${y - 18 * s} ${x + 30 * s} ${y} M${x - 30 * s} ${y} Q${x} ${y + 18 * s} ${x + 30 * s} ${y} M${x} ${y - 30 * s} V${y + 30 * s}`, fill: "none", stroke: "#FF6F91", "stroke-width": 5 * s }, g); }
function book(g, x, y, s = 1, col = "#6FA8FF") {
  el("path", { d: `M${x} ${y - 20 * s} Q${x - 26 * s} ${y - 34 * s} ${x - 50 * s} ${y - 24 * s} V${y + 26 * s} Q${x - 26 * s} ${y + 16 * s} ${x} ${y + 30 * s} Q${x + 26 * s} ${y + 16 * s} ${x + 50 * s} ${y + 26 * s} V${y - 24 * s} Q${x + 26 * s} ${y - 34 * s} ${x} ${y - 20 * s} Z`, fill: col, ...S6(5) }, g);
  el("path", { d: `M${x} ${y - 20 * s} V${y + 30 * s}`, ...S6(4) }, g);
  el("path", { d: `M${x - 38 * s} ${y - 12 * s} Q${x - 20 * s} ${y - 20 * s} ${x - 8 * s} ${y - 10 * s} M${x - 38 * s} ${y} Q${x - 20 * s} ${y - 8 * s} ${x - 8 * s} ${y + 2 * s}`, fill: "none", stroke: "#FFFFFF", "stroke-width": 4 * s, "stroke-linecap": "round" }, g);
}
function house(g, x, y, s = 1) {
  el("rect", { x: x - 36 * s, y: y - 30 * s, width: 72 * s, height: 56 * s, fill: "#FFF3E0", ...S6(5) }, g);
  el("path", { d: `M${x - 48 * s} ${y - 26 * s} L${x} ${y - 66 * s} L${x + 48 * s} ${y - 26 * s} Z`, fill: "#FF8A7A", ...S6(5) }, g);
  el("rect", { x: x - 12 * s, y: y - 4 * s, width: 24 * s, height: 30 * s, fill: "#9A6B43", ...S6(4) }, g);
}
function bag(g, x, y, s = 1) { // えんそくの リュック
  el("rect", { x: x - 32 * s, y: y - 34 * s, width: 64 * s, height: 70 * s, rx: 22 * s, fill: "#FFB347", ...S6(5) }, g);
  el("rect", { x: x - 22 * s, y: y + 2 * s, width: 44 * s, height: 26 * s, rx: 9 * s, fill: "#FFD27A", ...S6(4) }, g);
  el("path", { d: `M${x - 14 * s} ${y - 34 * s} Q${x} ${y - 54 * s} ${x + 14 * s} ${y - 34 * s}`, fill: "none", ...S6(5) }, g);
}
function sunSign(g, x, y, s = 1) {
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; el("path", { d: `M${x + Math.cos(a) * 46 * s} ${y + Math.sin(a) * 46 * s} L${x + Math.cos(a) * 66 * s} ${y + Math.sin(a) * 66 * s}`, stroke: "#FF9F1C", "stroke-width": 9 * s, "stroke-linecap": "round" }, g); }
  el("circle", { cx: x, cy: y, r: 40 * s, fill: "#FFD25E", ...S6(5) }, g);
  eyesDots(g, x, y, s);
}
function eyesDots(g, x, y, s) { el("circle", { cx: x - 13 * s, cy: y - 4 * s, r: 5 * s, fill: INK }, g); el("circle", { cx: x + 13 * s, cy: y - 4 * s, r: 5 * s, fill: INK }, g); el("path", { d: `M${x - 12 * s} ${y + 10 * s} Q${x} ${y + 22 * s} ${x + 12 * s} ${y + 10 * s}`, fill: "none", ...S6(4 * s) }, g); }
function iconBubble(g, x, y) { el("path", { d: `M${x - 26} ${y - 18} h52 a10 10 0 0 1 10 10 v24 a10 10 0 0 1 -10 10 h-30 l-14 12 l2 -12 h-10 a10 10 0 0 1 -10 -10 v-24 a10 10 0 0 1 10 -10 z`, fill: "#FF8FA3", ...S6(4) }, g); [-14, 0, 14].forEach(dx => el("circle", { cx: x + dx, cy: y - 2, r: 4.5, fill: "#FFFFFF" }, g)); }
function starPath(x, y, R, r) { let d = ""; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r : R; d += (i ? "L" : "M") + (x + Math.cos(a) * rr).toFixed(1) + " " + (y + Math.sin(a) * rr).toFixed(1); } return d + "Z"; }
function iconStar(g, x, y, k = 1) { el("path", { d: starPath(x, y, 30 * k, 13 * k), fill: "#FFD25E", ...S6(4) }, g); }
function iconDrop(g, x, y) { el("path", { d: `M${x} ${y - 30} Q${x + 26} ${y} ${x + 22} ${y + 12} A22 22 0 0 1 ${x - 22} ${y + 12} Q${x - 26} ${y} ${x} ${y - 30} Z`, fill: "#7FC8F8", ...S6(4) }, g); el("path", { d: `M${x - 9} ${y + 6} q0 10 9 13`, fill: "none", stroke: "#fff", "stroke-width": 4, "stroke-linecap": "round" }, g); }
const WCOL = ["#FF6F91", "#FFB347", "#FFD25E", "#8BD46E", "#6FC3F2", "#B68CF0"];
function iconWheel(g, x, y, r = 28) {
  for (let i = 0; i < 6; i++) { const a0 = (i * 60 - 30) * Math.PI / 180, a1 = (i * 60 + 30) * Math.PI / 180; el("path", { d: `M${x} ${y} L${x + Math.sin(a0) * r} ${y - Math.cos(a0) * r} A${r} ${r} 0 0 1 ${x + Math.sin(a1) * r} ${y - Math.cos(a1) * r} Z`, fill: WCOL[i] }, g); }
  el("circle", { cx: x, cy: y, r, fill: "none", ...S6(4) }, g); el("circle", { cx: x, cy: y, r: 6, fill: "#fff", ...S6(3) }, g);
}
// まちの ブロック（いえ・き・こうえん）
function town(g, x, y, s = 1, col = "#FFD6A5", roof = "#FF8A7A") {
  el("rect", { x: x - 34 * s, y: y - 30 * s, width: 68 * s, height: 54 * s, fill: col, ...S6(5) }, g);
  el("path", { d: `M${x - 44 * s} ${y - 26 * s} L${x} ${y - 62 * s} L${x + 44 * s} ${y - 26 * s} Z`, fill: roof, ...S6(5) }, g);
  el("rect", { x: x - 22 * s, y: y - 18 * s, width: 18 * s, height: 16 * s, fill: "#BDE3F2", ...S6(3) }, g);
  el("rect", { x: x + 6 * s, y: y - 6 * s, width: 16 * s, height: 30 * s, fill: "#9A6B43", ...S6(3) }, g);
}
function tree(g, x, y, s = 1) { el("rect", { x: x - 6 * s, y: y, width: 12 * s, height: 26 * s, fill: "#9A6B43", ...S6(4) }, g); el("circle", { cx: x, cy: y - 8 * s, r: 26 * s, fill: "#6DBB5E", ...S6(5) }, g); el("circle", { cx: x - 8 * s, cy: y - 16 * s, r: 7 * s, fill: "#8FD07E" }, g); }
function pond(g, x, y, s = 1) { el("ellipse", { cx: x, cy: y, rx: 70 * s, ry: 40 * s, fill: "#7FD0F2", ...S6(5) }, g); el("path", { d: `M${x - 30 * s} ${y} q10 -8 20 0 t20 0`, fill: "none", stroke: "#fff", "stroke-width": 4, "stroke-linecap": "round" }, g); }
(function blocks() {
  const R = (n => () => (n = (n * 9301 + 49297) % 233280) / 233280)(11);
  const cols = [["#FFD6A5", "#FF8A7A"], ["#CDE7FF", "#6FA8FF"], ["#FFF1B8", "#FFB347"], ["#E8D9FF", "#B68CF0"], ["#D6F5D0", "#4FA24B"]];
  const cells = [[380, 580], [620, 580], [380, 900], [620, 900]];
  cells.forEach(([cx, cy], i) => {
    el("rect", { x: cx - 92, y: cy - 132, width: 184, height: 264, rx: 26, fill: i === 2 ? "#A6D98A" : "#F3E3C3", opacity: .9 }, gBg);
    if (i === 2) { pond(gDecor, cx, cy - 10, .9); tree(gDecor, cx - 60, cy + 90, .9); tree(gDecor, cx + 60, cy + 92, .8); tree(gDecor, cx + 50, cy - 90, .7); }
    else for (let k = 0; k < 3; k++) { const c = cols[(i * 3 + k) % cols.length]; town(gDecor, cx + (k === 1 ? 40 : -36), cy - 80 + k * 86, .8, c[0], c[1]); }
  });
  for (let i = 0; i < 26; i++) { const x = R() * 1000, y = R() * 1400; if (NODES.some(n => Math.hypot(n.x - x, n.y - y) < 100)) continue; if (x > 300 && x < 700 && y > 440 && y < 1040) continue; tree(gDecor, x, y, .55 + R() * .3); }
  cloud(gDecor, 500, 120, .9); cloud(gDecor, 880, 240, .7); cloud(gDecor, 110, 330, .6);
  // かわ（したの ほう）
  el("path", { d: "M-60 1190 Q200 1150 420 1200 T900 1190 T1100 1200 V1240 Q900 1230 660 1250 T200 1240 T-60 1235 Z", fill: "#7FD0F2", ...S6(5) }, gBg);
})();
// どうろ（グレー、白い せん）
const segs = []; NODES.forEach(n => n.adj.forEach(m => { if (String(n.id) < String(m)) segs.push([n, N[m]]); }));
segs.forEach(([a, b]) => el("line", { x1: a.x, y1: a.y, x2: b.x, y2: b.y, stroke: INK, "stroke-width": 72, "stroke-linecap": "round" }, gRoad));
segs.forEach(([a, b]) => el("line", { x1: a.x, y1: a.y, x2: b.x, y2: b.y, stroke: "#9AA3AE", "stroke-width": 58, "stroke-linecap": "round" }, gRoad));
segs.forEach(([a, b]) => el("line", { x1: a.x, y1: a.y, x2: b.x, y2: b.y, stroke: "#FFFFFF", "stroke-width": 6, "stroke-dasharray": "18 18", opacity: .9 }, gRoad));

/* --- もくてきちの たてもの --- */
function bread(g, x, y, s = 1) { el("ellipse", { cx: x, cy: y, rx: 34 * s, ry: 24 * s, fill: "#F2B65A", ...S6(5) }, g); el("path", { d: `M${x - 22 * s} ${y - 8 * s} l${44 * s} ${16 * s} M${x - 22 * s} ${y + 8 * s} l${44 * s} ${-16 * s} M${x - 4 * s} ${y - 22 * s} l${8 * s} ${44 * s}`, stroke: "#C98A2B", "stroke-width": 4 * s }, g); }
function fish(g, x, y, s = 1, col = "#6FC3F2") { el("path", { d: `M${x - 34 * s} ${y} Q${x - 6 * s} ${y - 28 * s} ${x + 22 * s} ${y} Q${x - 6 * s} ${y + 28 * s} ${x - 34 * s} ${y} Z M${x + 18 * s} ${y} L${x + 40 * s} ${y - 18 * s} L${x + 40 * s} ${y + 18 * s} Z`, fill: col, ...S6(5) }, g); el("circle", { cx: x - 18 * s, cy: y - 4 * s, r: 4 * s, fill: INK }, g); }
function paw(g, x, y, s = 1) { el("ellipse", { cx: x, cy: y + 8 * s, rx: 20 * s, ry: 16 * s, fill: "#9A6B43" }, g); [[-22, -12], [-8, -24], [8, -24], [22, -12]].forEach(([dx, dy]) => el("circle", { cx: x + dx * s, cy: y + dy * s, r: 8 * s, fill: "#9A6B43" }, g)); }
function bowl(g, x, y, s = 1) { el("path", { d: `M${x - 36 * s} ${y - 6 * s} H${x + 36 * s} Q${x + 30 * s} ${y + 30 * s} ${x} ${y + 30 * s} Q${x - 30 * s} ${y + 30 * s} ${x - 36 * s} ${y - 6 * s} Z`, fill: "#D9534F", ...S6(5) }, g); el("path", { d: `M${x - 26 * s} ${y - 10 * s} q8 -10 16 0 t16 0 t16 0`, fill: "none", stroke: "#E8D2A6", "stroke-width": 6 * s, "stroke-linecap": "round" }, g); el("path", { d: `M${x + 10 * s} ${y - 40 * s} L${x + 40 * s} ${y - 6 * s} M${x + 20 * s} ${y - 44 * s} L${x + 46 * s} ${y - 12 * s}`, ...S6(4 * s) }, g); }
function postbox(g, x, y, s = 1) { el("rect", { x: x - 24 * s, y: y - 40 * s, width: 48 * s, height: 70 * s, rx: 14 * s, fill: "#E8473F", ...S6(5) }, g); el("rect", { x: x - 14 * s, y: y - 22 * s, width: 28 * s, height: 6 * s, rx: 3, fill: INK }, g); const t = el("text", { x, y: y + 18 * s, "text-anchor": "middle", "font-size": 30 * s, "font-family": "sans-serif", "font-weight": 700, fill: "#FFFFFF" }, g); t.textContent = "〒"; }
const DEST_ART = {
  zoo(g, x, y, s = 1) { el("path", { d: `M${x - 60 * s} ${y + 30 * s} V${y - 20 * s} Q${x} ${y - 80 * s} ${x + 60 * s} ${y - 20 * s} V${y + 30 * s}`, fill: "none", stroke: INK, "stroke-width": 26 * s, "stroke-linecap": "round" }, g); el("path", { d: `M${x - 60 * s} ${y + 30 * s} V${y - 20 * s} Q${x} ${y - 80 * s} ${x + 60 * s} ${y - 20 * s} V${y + 30 * s}`, fill: "none", stroke: "#8BD46E", "stroke-width": 16 * s, "stroke-linecap": "round" }, g); paw(g, x, y, 1.1 * s); },
  aqua(g, x, y, s = 1) { el("path", { d: `M${x - 62 * s} ${y + 30 * s} V${y - 6 * s} A${62 * s} ${56 * s} 0 0 1 ${x + 62 * s} ${y - 6 * s} V${y + 30 * s} Z`, fill: "#BDE3F2", ...S6(5) }, g); fish(g, x, y - 6 * s, .9 * s); },
  pan(g, x, y, s = 1) { el("rect", { x: x - 58 * s, y: y - 30 * s, width: 116 * s, height: 64 * s, fill: "#FFF1D6", ...S6(5) }, g); el("path", { d: `M${x - 66 * s} ${y - 30 * s} H${x + 66 * s} L${x + 56 * s} ${y - 56 * s} H${x - 56 * s} Z`, fill: "#FF8FA3", ...S6(5) }, g); bread(g, x, y + 4 * s, .9 * s); },
  lib(g, x, y, s = 1) { el("rect", { x: x - 58 * s, y: y - 34 * s, width: 116 * s, height: 68 * s, fill: "#E9E2FF", ...S6(5) }, g); el("path", { d: `M${x - 68 * s} ${y - 34 * s} L${x} ${y - 70 * s} L${x + 68 * s} ${y - 34 * s} Z`, fill: "#B68CF0", ...S6(5) }, g); book(g, x, y + 2 * s, .8 * s); },
  post(g, x, y, s = 1) { postbox(g, x, y + 2 * s, 1.1 * s); },
  soba(g, x, y, s = 1) { el("rect", { x: x - 58 * s, y: y - 30 * s, width: 116 * s, height: 64 * s, fill: "#FFF6E0", ...S6(5) }, g); el("rect", { x: x - 62 * s, y: y - 50 * s, width: 124 * s, height: 26 * s, fill: "#3D5A80", ...S6(5) }, g); bowl(g, x, y + 2 * s, .75 * s); },
};

/* --- マスの 絵 --- */
const SQ_FILL = { eki: "#FFFFFF", n: "#FFFFFF", good: "#FFF6C2", bad: "#DDF1FF", bonus: "#F1E4FF" };
const sqG = {}, destRing = {};
NODES.forEach(n => {
  if (n.t === "dest") {
    const g = el("g", {}, gDest); sqG[n.id] = g;
    destRing[n.id] = el("circle", { cx: n.x, cy: n.y, r: 92, fill: "none", stroke: "#FF4D6D", "stroke-width": 12, "stroke-dasharray": "26 16", opacity: 0 }, g);
    el("circle", { cx: n.x, cy: n.y + 8, r: 76, fill: "#00000022" }, g);
    el("circle", { cx: n.x, cy: n.y, r: 76, fill: "#FFFFFF", ...S6(7) }, g);
    DEST_ART[n.dest](g, n.x, n.y + 4, .95);
    n.check = el("g", { opacity: 0 }, g);
    el("circle", { cx: n.x + 56, cy: n.y - 56, r: 24, fill: "#8BD46E", ...S6(5) }, n.check); el("path", { d: `M${n.x + 44} ${n.y - 56} l9 10 l16 -20`, fill: "none", ...S6(6) }, n.check);
    return;
  }
  const g = el("g", {}, gSq); sqG[n.id] = g;
  const R = n.t === "eki" ? 58 : n.id.startsWith("J") ? 48 : 42;
  el("circle", { cx: n.x, cy: n.y + 6, r: R, fill: "#00000022" }, g);
  el("circle", { cx: n.x, cy: n.y, r: R, fill: SQ_FILL[n.t], ...S6(6) }, g);
  if (n.t === "eki") { // えき（スタート）
    el("rect", { x: n.x - 36, y: n.y - 20, width: 72, height: 40, rx: 8, fill: "#FFE27A", ...S6(5) }, g);
    el("path", { d: `M${n.x - 44} ${n.y - 20} L${n.x} ${n.y - 44} L${n.x + 44} ${n.y - 20} Z`, fill: "#6FA8FF", ...S6(5) }, g);
    el("circle", { cx: n.x, cy: n.y - 2, r: 10, fill: "#fff", ...S6(3) }, g);
  } else if (n.t === "n") iconBubble(g, n.x, n.y, .9);
  else if (n.t === "good") iconStar(g, n.x, n.y, .9);
  else if (n.t === "bad") iconDrop(g, n.x, n.y);
  else if (n.t === "bonus") iconWheel(g, n.x, n.y, 25);
});
// いまの もくてきちの はた
const flag = el("g", { opacity: 0 }, gFx);
el("path", { d: "M0 0 V-120", ...S6(8) }, flag);
el("path", { d: "M4 -120 L74 -98 L4 -76 Z", fill: "#FF4D6D", ...S6(6) }, flag);
