/* ================= まるシマの はしごと すべりだい（こうえん・しさく） =================
   インドの「へびと はしご」を もとに した きょうそう。こうえんの アスレチックを のぼって ゴールの ツリーハウスへ。
   ・はしごの マス：うれしい 場面。ぽにーの 見本の あとに 言えたら いっきに のぼる
   ・すべりだいの マス：こまった 場面。言えたら はんぶんで とまる（ぜんぶ すべり おちない）
   ・おはなしマス：ふつうの 場面（すすみは かわらない）
   ・さきに 36 の ゴールに ついた ほうが かち（ぴったり で なくても よい） */
const Q = new URLSearchParams(location.search);
const AUTO = Q.has("auto"), DEMO = Q.has("demo"), FAST = Q.has("fast");
const sleep = ms => new Promise(r => setTimeout(r, FAST ? ms / 6 : ms));
const GOAL = 36;
const LADDERS = { 3: 14, 7: 18, 12: 23, 20: 31, 27: 33 };   // した → うえ
const SLIDES = { 16: 5, 25: 13, 29: 17, 32: 22, 35: 26 };   // うえ → した
const TALK = new Set([2, 4, 6, 9, 11, 19, 21, 24, 28, 30, 34]);
const COLX = [140, 284, 428, 572, 716, 860];
const N = {};
N[0] = { id: 0, x: 140, y: 1360 };
for (let i = 1; i <= GOAL; i++) { const r = Math.floor((i - 1) / 6), c = r % 2 === 0 ? (i - 1) % 6 : 5 - (i - 1) % 6; N[i] = { id: i, x: COLX[c], y: 1200 - r * 200 }; }

/* ---------- 盤の 絵 ---------- */
const board = document.getElementById("board");
const S6 = (w = 6) => ({ stroke: INK, "stroke-width": w, "stroke-linejoin": "round", "stroke-linecap": "round" });
const gBg = el("g", {}, board), gRoad = el("g", {}, board), gDecor = el("g", {}, board), gSq = el("g", {}, board), gLad = el("g", {}, board), gPick = el("g", {}, board), gPieces = el("g", {}, board), gFx = el("g", {}, board);
(function sky() { const g = el("linearGradient", { id: "hsky", x1: 0, y1: 0, x2: 0, y2: 1 }, defs); el("stop", { offset: 0, "stop-color": "#8FD3F5" }, g); el("stop", { offset: .5, "stop-color": "#DDF3FF" }, g); el("stop", { offset: .5, "stop-color": "#BFE3A0" }, g); el("stop", { offset: 1, "stop-color": "#A6D98A" }, g); })();
el("rect", { x: -400, y: -400, width: 1800, height: 2200, fill: "url(#hsky)" }, gBg);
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
function tree(g, x, y, s = 1) { el("rect", { x: x - 6 * s, y: y, width: 12 * s, height: 26 * s, fill: "#9A6B43", ...S6(4) }, g); el("circle", { cx: x, cy: y - 8 * s, r: 26 * s, fill: "#6DBB5E", ...S6(5) }, g); el("circle", { cx: x - 8 * s, cy: y - 16 * s, r: 7 * s, fill: "#8FD07E" }, g); }
// まわりの かざり
cloud(gDecor, 120, 520, .9); cloud(gDecor, 880, 300, .8); cloud(gDecor, 520, 60, .7);
tree(gDecor, 960, 1330, 1.2); tree(gDecor, 40, 980, 1.1); tree(gDecor, 960, 700, 1);
// ゴールの ツリーハウス（36 の うえ）
(function treehouse() {
  const x = N[GOAL].x + 110, y = 110;
  el("rect", { x: x - 16, y: y - 10, width: 32, height: 190, fill: "#9A6B43", ...S6(6) }, gDecor);
  [[0, -40, 90], [-70, -10, 60], [70, -10, 60]].forEach(([dx, dy, r]) => el("circle", { cx: x + dx, cy: y + dy, r, fill: "#6DBB5E", ...S6(6) }, gDecor));
  el("rect", { x: x - 60, y: y - 30, width: 120, height: 80, fill: "#FFD6A5", ...S6(6) }, gDecor);
  el("path", { d: `M${x - 74} ${y - 26} L${x} ${y - 84} L${x + 74} ${y - 26} Z`, fill: "#FF8A7A", ...S6(6) }, gDecor);
  el("rect", { x: x - 16, y: y - 6, width: 32, height: 46, fill: "#9A6B43", ...S6(5) }, gDecor);
  el("path", { d: `M${x} ${y - 84} V${y - 150}`, ...S6(6) }, gDecor); el("path", { d: `M${x + 3} ${y - 150} L${x + 60} ${y - 132} L${x + 3} ${y - 114} Z`, fill: "#FF4D6D", ...S6(5) }, gDecor);
})();
// スタートの すなば
el("ellipse", { cx: N[0].x, cy: N[0].y + 10, rx: 90, ry: 40, fill: "#F3D9A0", ...S6(6) }, gDecor);

/* --- マス --- */
const SQC = ["#FFF6DC", "#E7F6FF", "#FFEFF4", "#EEF9E3"];
for (let i = 1; i <= GOAL; i++) {
  const n = N[i], g = el("g", {}, gSq);
  const fill = i === GOAL ? "#FFE27A" : LADDERS[i] ? "#D9F5C8" : SLIDES[i] ? "#FFE0C2" : SQC[(i + Math.floor((i - 1) / 6)) % 4];
  el("rect", { x: n.x - 64, y: n.y - 58, width: 128, height: 128, rx: 24, fill: "#00000022" }, g);
  el("rect", { x: n.x - 64, y: n.y - 64, width: 128, height: 128, rx: 24, fill, ...S6(6) }, g);
  const t = el("text", { x: n.x - 50, y: n.y - 34, "font-size": 26, "font-family": "Mochiy Pop One, sans-serif", fill: "#2B2A3399" }, g); t.textContent = String(i);
  if (TALK.has(i)) iconBubble(g, n.x + 6, n.y + 10);
  if (i === GOAL) { const f = el("g", {}, g); el("path", { d: `M${n.x} ${n.y + 40} V${n.y - 40}`, ...S6(6) }, f); el("path", { d: `M${n.x + 3} ${n.y - 40} L${n.x + 50} ${n.y - 26} L${n.x + 3} ${n.y - 12} Z`, fill: "#FF4D6D", ...S6(5) }, f); }
}
/* --- はしご と すべりだい --- */
const ladderLine = {}, slidePath = {};
Object.entries(LADDERS).forEach(([a, b]) => {
  const A = N[a], B = N[b], dx = B.x - A.x, dy = B.y - A.y, L = Math.hypot(dx, dy), px = -dy / L * 22, py = dx / L * 22;
  const g = el("g", {}, gLad);
  [[px, py], [-px, -py]].forEach(([ox, oy]) => { el("line", { x1: A.x + ox, y1: A.y + oy, x2: B.x + ox, y2: B.y + oy, stroke: INK, "stroke-width": 16, "stroke-linecap": "round" }, g); });
  for (let k = 1, n = Math.floor(L / 34); k < n; k++) { const t = k / n; el("line", { x1: A.x + dx * t + px, y1: A.y + dy * t + py, x2: A.x + dx * t - px, y2: A.y + dy * t - py, stroke: INK, "stroke-width": 12, "stroke-linecap": "round" }, g); el("line", { x1: A.x + dx * t + px, y1: A.y + dy * t + py, x2: A.x + dx * t - px, y2: A.y + dy * t - py, stroke: "#E0A85A", "stroke-width": 6, "stroke-linecap": "round" }, g); }
  [[px, py], [-px, -py]].forEach(([ox, oy]) => { el("line", { x1: A.x + ox, y1: A.y + oy, x2: B.x + ox, y2: B.y + oy, stroke: "#C98A4B", "stroke-width": 8, "stroke-linecap": "round" }, g); });
  ladderLine[a] = [A, B];
});
const SLC = ["#FF6F91", "#6FC3F2", "#FFB347", "#B68CF0", "#8BD46E"];
Object.entries(SLIDES).forEach(([a, b], k) => {
  // ほんものの すべりだいに 見えるように（2026-12-08）：うえに やぐら（てすり つきの だい と はしご）、
  // すべる ところは 左右に ふち（てすり）の ある みぞ、うえは きゅうで したは ゆるやかに なって、さいごは すなばへ
  const A = N[a], B = N[b], col = SLC[k % 5], dark = mixHex(col, "#2B2A33", .3), light = mixHex(col, "#FFFFFF", .45);
  const dx = B.x - A.x, side = Math.abs(dx) < 60 ? (k % 2 ? 90 : -90) : 0;
  const c1 = { x: A.x + (dx + side) * .12, y: A.y + (B.y - A.y) * .62 }, c2 = { x: B.x - (dx + side) * .55, y: B.y };
  const d = `M${A.x} ${A.y} C${c1.x} ${c1.y} ${c2.x} ${c2.y} ${B.x} ${B.y}`;
  const g = el("g", {}, gLad);
  // したの すなば
  el("ellipse", { cx: B.x, cy: B.y + 26, rx: 56, ry: 20, fill: "#F3D9A0", ...S6(5) }, g);
  // やぐら：はしら・はしご・だい・てすり
  const tw = el("g", {}, g), X = A.x, Y = A.y;
  el("path", { d: `M${X - 34} ${Y - 26} V${Y + 54} M${X + 34} ${Y - 26} V${Y + 54}`, ...S6(12) }, tw);
  el("path", { d: `M${X - 34} ${Y - 26} V${Y + 54} M${X + 34} ${Y - 26} V${Y + 54}`, stroke: dark, "stroke-width": 5, "stroke-linecap": "round" }, tw);
  for (let y = Y; y <= Y + 44; y += 22) el("path", { d: `M${X - 30} ${y} H${X + 30}`, ...S6(7) }, tw);
  el("path", { d: `M${X - 40} ${Y - 30} V${Y - 70} Q${X} ${Y - 98} ${X + 40} ${Y - 70} V${Y - 30}`, fill: "none", stroke: INK, "stroke-width": 12, "stroke-linecap": "round" }, tw);
  el("path", { d: `M${X - 40} ${Y - 30} V${Y - 70} Q${X} ${Y - 98} ${X + 40} ${Y - 70} V${Y - 30}`, fill: "none", stroke: col, "stroke-width": 5, "stroke-linecap": "round" }, tw);
  el("rect", { x: X - 50, y: Y - 38, width: 100, height: 22, rx: 8, fill: col, ...S6(6) }, tw);
  // すべる ところ（かげ → ふち → すべる めん → ひかり）
  el("path", { d, fill: "none", stroke: "#00000026", "stroke-width": 74, "stroke-linecap": "round", transform: "translate(0 8)" }, g);
  el("path", { d, fill: "none", stroke: INK, "stroke-width": 74, "stroke-linecap": "round" }, g);
  el("path", { d, fill: "none", stroke: dark, "stroke-width": 62, "stroke-linecap": "round" }, g);
  el("path", { d, fill: "none", stroke: light, "stroke-width": 36, "stroke-linecap": "round" }, g);
  el("path", { d, fill: "none", stroke: "#FFFFFF", "stroke-width": 6, "stroke-linecap": "round", opacity: .85 }, g);
  const cb = (t, p0, p1, p2, p3) => (1 - t) ** 3 * p0 + 3 * (1 - t) ** 2 * t * p1 + 3 * (1 - t) * t * t * p2 + t ** 3 * p3;
  slidePath[a] = t => ({ x: cb(t, A.x, c1.x, c2.x, B.x), y: cb(t, A.y, c1.y, c2.y, B.y) });
});
const WCOL2 = WCOL;
