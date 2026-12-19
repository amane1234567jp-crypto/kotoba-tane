/* ================= ことばすごろく ようちえん（幼児版・しさく） =================
   ことばすごろく と おなじ すごろく（サイコロ・がおと さきに ゴールを きそう）。
   ・おはなしマス：場面に こたえる。こたえの ながさは レベルで かわる（Lv1 ひとこと → Lv4 2おうふく）
   ・レベル：1かいめで 2かい つづけて いえたら アップ、まったく いえなかったら ダウン（じどうセーブ）
   ・ほしマス：ひとつ すすむ。とまれマス：とおりかかったら かならず とまる
   ・わかれみち：おにわ か おへや を じぶんで えらぶ（こえ でも タッチ でも） */
const Q = new URLSearchParams(location.search);
const AUTO = Q.has("auto");   // テスト用：聞きとりを 自動で「いえた」に する
const DEMO = Q.has("demo");   // テスト用：まるシマの サイコロも 自動で ふる
const FAST = Q.has("fast");   // テスト用：まちじかんを みじかく
const sleep = ms => new Promise(r => setTimeout(r, FAST ? ms / 6 : ms));
const store = { get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) { } } };

/* ---------- レベル ---------- */
let LV = Math.max(1, Math.min(4, parseInt(Q.get("lv") || store.get("youji-lv", "1"), 10) || 1));
let STREAK = parseInt(store.get("youji-streak", "0"), 10) || 0;
function saveLv() { store.set("youji-lv", String(LV)); store.set("youji-streak", String(STREAK)); }

/* ---------- 盤の マス（x, y は 盤の 座標 1000×1400） ----------
   t: start・n（おはなし）・a（おにわ）・b（おへや）・star・stop・goal */
const NODES = [
  { id: 0, x: 130, y: 1290, t: "start" },
  { id: 1, x: 320, y: 1300, t: "n" },
  { id: 2, x: 510, y: 1300, t: "stop", scene: "ohayou" },
  { id: 3, x: 700, y: 1290, t: "star" },
  { id: 4, x: 870, y: 1190, t: "n" },
  { id: "A1", x: 700, y: 1100, t: "a" },
  { id: "A2", x: 520, y: 1070, t: "star" },
  { id: "A3", x: 340, y: 1020, t: "a" },
  { id: "B1", x: 870, y: 1020, t: "b" },
  { id: "B2", x: 690, y: 900, t: "star" },
  { id: "B3", x: 470, y: 850, t: "b" },
  { id: 5, x: 220, y: 870, t: "n" },
  { id: 6, x: 170, y: 700, t: "stop", scene: "doite" },
  { id: 7, x: 290, y: 560, t: "n" },
  { id: 8, x: 470, y: 520, t: "star" },
  { id: 9, x: 650, y: 520, t: "n" },
  { id: 10, x: 830, y: 450, t: "stop", scene: "sayonara" },
  { id: 11, x: 840, y: 280, t: "n" },
  { id: 12, x: 610, y: 210, t: "goal", scene: "omukae" },
];
const N = {}; NODES.forEach(n => N[n.id] = n);
const NEXT = { 0: [1], 1: [2], 2: [3], 3: [4], 4: ["A1", "B1"], A1: ["A2"], A2: ["A3"], A3: [5], B1: ["B2"], B2: ["B3"], B3: [5], 5: [6], 6: [7], 7: [8], 8: [9], 9: [10], 10: [11], 11: [12], 12: [] };
NODES.forEach(n => n.next = NEXT[n.id]);
// ゴールまでの のこり マス（うんの ちょうせいに つかう）
const DIST = {}; (function () { const f = id => id in DIST ? DIST[id] : (DIST[id] = N[id].next.length ? 1 + Math.min(...N[id].next.map(f)) : 0); NODES.forEach(n => f(n.id)); })();

/* ---------- 盤の 絵 ---------- */
const board = document.getElementById("board");
const S6 = (w = 6) => ({ stroke: INK, "stroke-width": w, "stroke-linejoin": "round", "stroke-linecap": "round" });
(function boardDefs() {
  const g = el("linearGradient", { id: "grassG", x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
  el("stop", { offset: 0, "stop-color": "#FFE7B8" }, g); el("stop", { offset: .35, "stop-color": "#B8E28E" }, g); el("stop", { offset: 1, "stop-color": "#A6D98A" }, g);
})();
const gBg = el("g", {}, board), gRoad = el("g", {}, board), gDecor = el("g", {}, board), gSq = el("g", {}, board), gPick = el("g", {}, board), gPieces = el("g", {}, board), gFx = el("g", {}, board);
el("rect", { x: -400, y: -400, width: 1800, height: 2200, fill: "url(#grassG)" }, gBg);
function tulip(g, x, y, s = 1, col = "#FF6F91") {
  el("path", { d: `M${x} ${y} V${y + 40 * s}`, stroke: "#4FA24B", "stroke-width": 6 * s, "stroke-linecap": "round" }, g);
  el("path", { d: `M${x - 16 * s} ${y - 18 * s} L${x - 8 * s} ${y - 4 * s} L${x} ${y - 20 * s} L${x + 8 * s} ${y - 4 * s} L${x + 16 * s} ${y - 18 * s} Q${x + 18 * s} ${y + 10 * s} ${x} ${y + 8 * s} Q${x - 18 * s} ${y + 10 * s} ${x - 16 * s} ${y - 18 * s} Z`, fill: col, ...S6(4 * s) }, g);
}
(function sprinkle() {
  const R = (n => () => (n = (n * 9301 + 49297) % 233280) / 233280)(11), cols = ["#FF6F91", "#FFD25E", "#B68CF0", "#FF9F45"];
  for (let i = 0; i < 60; i++) {
    const x = R() * 1100 - 50, y = R() * 1500 - 50;
    if (NODES.some(n => Math.hypot(n.x - x, n.y - y) < 95)) continue;
    if (R() < .35) tulip(gBg, x, y, .8, cols[i % 4]); else el("circle", { cx: x, cy: y, r: 4 + R() * 4, fill: "#FFFFFF", opacity: .7 }, gBg);
  }
})();
const segs = []; NODES.forEach(n => n.next.forEach(m => segs.push([n, N[m]])));
segs.forEach(([a, b]) => el("line", { x1: a.x, y1: a.y, x2: b.x, y2: b.y, stroke: INK, "stroke-width": 64, "stroke-linecap": "round" }, gRoad));
const laneOf = n => String(n.id).startsWith("A") ? "a" : String(n.id).startsWith("B") ? "b" : "";
segs.forEach(([a, b]) => { const l = laneOf(a) || laneOf(b); el("line", { x1: a.x, y1: a.y, x2: b.x, y2: b.y, stroke: l === "a" ? "#E9C99A" : l === "b" ? "#FFD6E0" : "#F6E2B3", "stroke-width": 50, "stroke-linecap": "round" }, gRoad); });
segs.forEach(([a, b]) => el("line", { x1: a.x, y1: a.y, x2: b.x, y2: b.y, stroke: "#FFFFFF", "stroke-width": 6, "stroke-dasharray": "4 22", "stroke-linecap": "round", opacity: .9 }, gRoad));

/* --- かざり：ようちえん・すべりだい・すなば・き・くも --- */
function cloud(g, x, y, s = 1) { [[0, 0, 34], [-34, 8, 24], [34, 8, 26]].forEach(([dx, dy, r]) => el("circle", { cx: x + dx * s, cy: y + dy * s, r: r * s, fill: "#FFFFFF", ...S6(4) }, g)); [[0, 0, 31], [-34, 8, 21], [34, 8, 23]].forEach(([dx, dy, r]) => el("circle", { cx: x + dx * s, cy: y + dy * s, r: r * s, fill: "#FFFFFF" }, g)); }
function kinder(g, x, y, s = 1) { // ようちえんの たてもの（やねは ぎざぎざ・まどは まる）
  const W = 300 * s, H = 150 * s;
  el("rect", { x: x - W / 2, y: y - H, width: W, height: H, rx: 14, fill: "#FFF3E0", ...S6(6) }, g);
  let d = `M${x - W / 2 - 16 * s} ${y - H}`; for (let i = 0; i < 6; i++) d += ` L${x - W / 2 - 16 * s + (W + 32 * s) / 6 * (i + .5)} ${y - H - 46 * s} L${x - W / 2 - 16 * s + (W + 32 * s) / 6 * (i + 1)} ${y - H}`;
  el("path", { d: d + " Z", fill: "#7FC8F8", ...S6(6) }, g);
  [["#FF8FA3", -95], ["#FFD25E", -35], ["#8BD46E", 95]].forEach(([c, dx]) => el("circle", { cx: x + dx * s, cy: y - H + 50 * s, r: 24 * s, fill: c, ...S6(4) }, g));
  el("rect", { x: x + 8 * s, y: y - 74 * s, width: 56 * s, height: 74 * s, rx: 8, fill: "#FFB347", ...S6(5) }, g);
  el("circle", { cx: x + 52 * s, cy: y - 36 * s, r: 5 * s, fill: INK }, g);
  // ほし の かんばん
  el("path", { d: starPath(x, y - H - 70 * s, 26 * s, 11 * s), fill: "#FFD25E", ...S6(4) }, g);
}
function slide(g, x, y, s = 1) {
  el("path", { d: `M${x - 70 * s} ${y} V${y - 120 * s} M${x - 30 * s} ${y} V${y - 120 * s}`, ...S6(7 * s) }, g);
  [0, 1, 2, 3].forEach(i => el("path", { d: `M${x - 70 * s} ${y - 20 * s - i * 28 * s} H${x - 30 * s}`, ...S6(5 * s) }, g));
  el("path", { d: `M${x - 30 * s} ${y - 120 * s} Q${x + 30 * s} ${y - 110 * s} ${x + 70 * s} ${y - 10 * s} L${x + 90 * s} ${y - 10 * s} Q${x + 46 * s} ${y - 136 * s} ${x - 30 * s} ${y - 140 * s} Z`, fill: "#FF8FA3", ...S6(5 * s) }, g);
  el("rect", { x: x - 78 * s, y: y - 146 * s, width: 56 * s, height: 22 * s, rx: 6, fill: "#FFD25E", ...S6(4 * s) }, g);
}
function sandbox(g, x, y, s = 1) {
  el("rect", { x: x - 90 * s, y: y - 44 * s, width: 180 * s, height: 88 * s, rx: 14, fill: "#B07A45", ...S6(5) }, g);
  el("rect", { x: x - 76 * s, y: y - 32 * s, width: 152 * s, height: 64 * s, rx: 10, fill: "#F3D9A4" }, g);
  el("path", { d: `M${x - 40 * s} ${y + 14 * s} Q${x - 10 * s} ${y - 40 * s} ${x + 20 * s} ${y + 14 * s} Z`, fill: "#E4BF7C", ...S6(4 * s) }, g);
  el("path", { d: `M${x + 40 * s} ${y + 10 * s} l${18 * s} ${-26 * s}`, stroke: "#FF6F91", "stroke-width": 8 * s, "stroke-linecap": "round" }, g);
}
function tree(g, x, y, s = 1) {
  el("rect", { x: x - 12 * s, y: y - 40 * s, width: 24 * s, height: 60 * s, fill: "#9A6B43", ...S6(5) }, g);
  [[0, -80, 50], [-40, -50, 38], [40, -50, 38]].forEach(([dx, dy, r]) => el("circle", { cx: x + dx * s, cy: y + dy * s, r: r * s, fill: "#6DBB5E", ...S6(5) }, g));
  [[0, -80, 46], [-40, -50, 34], [40, -50, 34]].forEach(([dx, dy, r]) => el("circle", { cx: x + dx * s, cy: y + dy * s, r: r * s, fill: "#6DBB5E" }, g));
  [[-20, -70], [24, -86], [8, -50]].forEach(([dx, dy]) => el("circle", { cx: x + dx * s, cy: y + dy * s, r: 7 * s, fill: "#FF8FA3" }, g));
}
function gate(g, x, y, s = 1) { // もん
  el("path", { d: `M${x - 50 * s} ${y} V${y - 90 * s} M${x + 50 * s} ${y} V${y - 90 * s}`, ...S6(10 * s) }, g);
  el("path", { d: `M${x - 64 * s} ${y - 90 * s} Q${x} ${y - 130 * s} ${x + 64 * s} ${y - 90 * s}`, fill: "none", stroke: "#FF8FA3", "stroke-width": 18 * s, "stroke-linecap": "round" }, g);
}
function heartHouse(g, x, y, s = 1) { // ゴール：おうち
  el("rect", { x: x - 36 * s, y: y - 30 * s, width: 72 * s, height: 56 * s, fill: "#FFF3E0", ...S6(5) }, g);
  el("path", { d: `M${x - 48 * s} ${y - 26 * s} L${x} ${y - 66 * s} L${x + 48 * s} ${y - 26 * s} Z`, fill: "#FF8A7A", ...S6(5) }, g);
  el("path", { d: `M${x} ${y + 14 * s} C${x - 22 * s} ${y - 2 * s} ${x - 14 * s} ${y - 20 * s} ${x} ${y - 8 * s} C${x + 14 * s} ${y - 20 * s} ${x + 22 * s} ${y - 2 * s} ${x} ${y + 14 * s} Z`, fill: "#FF6F91", ...S6(3) }, g);
}
function starPath(x, y, R, r) { let d = ""; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r : R; d += (i ? "L" : "M") + (x + Math.cos(a) * rr).toFixed(1) + " " + (y + Math.sin(a) * rr).toFixed(1); } return d + "Z"; }
function bigHouse(g, x, y, s = 1) { // おうち（盤の かざり）
  el("rect", { x: x - 130 * s, y: y - 150 * s, width: 260 * s, height: 150 * s, rx: 10, fill: "#FFF3E0", ...S6(6) }, g);
  el("path", { d: `M${x - 160 * s} ${y - 140 * s} L${x} ${y - 260 * s} L${x + 160 * s} ${y - 140 * s} Z`, fill: "#FF8A7A", ...S6(6) }, g);
  el("rect", { x: x - 96 * s, y: y - 120 * s, width: 70 * s, height: 60 * s, rx: 6, fill: "#CFEFFF", ...S6(5) }, g);
  el("rect", { x: x + 30 * s, y: y - 90 * s, width: 60 * s, height: 90 * s, rx: 8, fill: "#C98B5A", ...S6(5) }, g);
  el("rect", { x: x + 60 * s, y: y - 250 * s, width: 34 * s, height: 60 * s, fill: "#B07A45", ...S6(5) }, g);
}
function bench(g, x, y, s = 1) { el("rect", { x: x - 80 * s, y: y - 50 * s, width: 160 * s, height: 22 * s, rx: 6, fill: "#C98B5A", ...S6(5) }, g); el("rect", { x: x - 80 * s, y: y - 90 * s, width: 160 * s, height: 22 * s, rx: 6, fill: "#C98B5A", ...S6(5) }, g); el("path", { d: `M${x - 60 * s} ${y - 28 * s} V${y} M${x + 60 * s} ${y - 28 * s} V${y}`, ...S6(8 * s) }, g); }
function swing(g, x, y, s = 1) {
  el("path", { d: `M${x - 110 * s} ${y} L${x - 80 * s} ${y - 170 * s} H${x + 80 * s} L${x + 110 * s} ${y}`, fill: "none", stroke: "#7FC8F8", "stroke-width": 14 * s, "stroke-linejoin": "round", "stroke-linecap": "round" }, g);
  el("path", { d: `M${x - 110 * s} ${y} L${x - 80 * s} ${y - 170 * s} H${x + 80 * s} L${x + 110 * s} ${y}`, fill: "none", ...S6(4 * s) }, g);
  [-40, 40].forEach(dx => { el("path", { d: `M${x + (dx - 18) * s} ${y - 170 * s} V${y - 50 * s} M${x + (dx + 18) * s} ${y - 170 * s} V${y - 50 * s}`, ...S6(3 * s) }, g); el("rect", { x: x + (dx - 24) * s, y: y - 52 * s, width: 48 * s, height: 12 * s, rx: 4, fill: "#FFD25E", ...S6(3 * s) }, g); });
}
function shop(g, x, y, s = 1) {
  el("rect", { x: x - 120 * s, y: y - 150 * s, width: 240 * s, height: 150 * s, fill: "#FFF3E0", ...S6(6) }, g);
  for (let i = 0; i < 6; i++) el("path", { d: `M${x - 130 * s + i * 43 * s} ${y - 150 * s} h${43 * s} v${26 * s} a${21.5 * s} ${21.5 * s} 0 0 1 ${-43 * s} 0 Z`, fill: i % 2 ? "#FFFFFF" : "#FF6F91", ...S6(4) }, g);
  el("rect", { x: x - 90 * s, y: y - 92 * s, width: 100 * s, height: 70 * s, rx: 6, fill: "#CFEFFF", ...S6(4) }, g);
  [["#FF6F91", -66], ["#FFD25E", -40], ["#8BD46E", -14]].forEach(([c, dx]) => el("circle", { cx: x + dx * s, cy: y - 36 * s, r: 11 * s, fill: c, ...S6(3) }, g));
  el("rect", { x: x + 30 * s, y: y - 90 * s, width: 60 * s, height: 90 * s, fill: "#CFEFFF", ...S6(4) }, g);
}
function train(g, x, y, s = 1) {
  el("path", { d: `M${x - 200 * s} ${y + 10 * s} H${x + 200 * s}`, ...S6(8) }, g);
  el("rect", { x: x - 170 * s, y: y - 110 * s, width: 340 * s, height: 110 * s, rx: 30 * s, fill: "#8BD46E", ...S6(6) }, g);
  el("rect", { x: x - 170 * s, y: y - 40 * s, width: 340 * s, height: 16 * s, fill: "#FFD25E" }, g);
  [-120, -50, 20, 90].forEach(dx => el("rect", { x: x + dx * s, y: y - 92 * s, width: 50 * s, height: 40 * s, rx: 8, fill: "#CFEFFF", ...S6(4) }, g));
  [-110, 110].forEach(dx => el("circle", { cx: x + dx * s, cy: y + 2 * s, r: 18 * s, fill: "#666", ...S6(4) }, g));
}
function signal(g, x, y, s = 1) { el("path", { d: `M${x} ${y} V${y - 150 * s}`, ...S6(8 * s) }, g); el("rect", { x: x - 26 * s, y: y - 250 * s, width: 52 * s, height: 110 * s, rx: 14, fill: "#555", ...S6(5) }, g); el("circle", { cx: x, cy: y - 222 * s, r: 16 * s, fill: "#FF4D4D" }, g); el("circle", { cx: x, cy: y - 168 * s, r: 16 * s, fill: "#4FC36B" }, g); }
const DECOR = {
  youchien() { kinder(gDecor, 760, 760, .78); slide(gDecor, 110, 500, .9); sandbox(gDecor, 480, 690, .8);
    tree(gDecor, 950, 1380, .9); tree(gDecor, 60, 1110, .9); tree(gDecor, 960, 650, .7); gate(gDecor, 130, 1230, .9); },
  ouchi() { bigHouse(gDecor, 760, 800, .78); tree(gDecor, 480, 720, .8); tree(gDecor, 60, 1110, .9); tree(gDecor, 950, 1380, .9);
    bench(gDecor, 120, 520, .7); el("rect", { x: 90, y: 1200, width: 90, height: 60, rx: 8, fill: "#FF8FA3", ...S6(5) }, gDecor); },
  kouen() { swing(gDecor, 760, 790, .9); slide(gDecor, 110, 500, .9); sandbox(gDecor, 480, 690, .8); bench(gDecor, 960, 640, .6);
    tree(gDecor, 950, 1380, .9); tree(gDecor, 60, 1110, .9); },
  odekake() { shop(gDecor, 760, 790, .85); train(gDecor, 440, 720, .5); signal(gDecor, 70, 600, .8); tree(gDecor, 950, 1380, .9); tree(gDecor, 60, 1110, .9); },
};

/* --- マスの 絵 --- */
function iconBubble(g, x, y) { el("path", { d: `M${x - 26} ${y - 18} h52 a10 10 0 0 1 10 10 v24 a10 10 0 0 1 -10 10 h-30 l-14 12 l2 -12 h-10 a10 10 0 0 1 -10 -10 v-24 a10 10 0 0 1 10 -10 z`, fill: "#FF8FA3", ...S6(4) }, g); [-14, 0, 14].forEach(dx => el("circle", { cx: x + dx, cy: y - 2, r: 4.5, fill: "#FFFFFF" }, g)); }
function iconStar(g, x, y, k = 1) { el("path", { d: starPath(x, y, 30 * k, 13 * k), fill: "#FFD25E", ...S6(4) }, g); }
function iconSun(g, x, y, s = 1) { for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; el("path", { d: `M${x + Math.cos(a) * 26 * s} ${y + Math.sin(a) * 26 * s} L${x + Math.cos(a) * 36 * s} ${y + Math.sin(a) * 36 * s}`, stroke: "#FF9F1C", "stroke-width": 6 * s, "stroke-linecap": "round" }, g); } el("circle", { cx: x, cy: y, r: 22 * s, fill: "#FFD25E", ...S6(4) }, g); }
function iconMoon(g, x, y, s = 1) { el("path", { d: `M${x + 8 * s} ${y - 26 * s} A26 26 0 1 0 ${x + 22 * s} ${y + 14 * s} A20 20 0 1 1 ${x + 8 * s} ${y - 26 * s} Z`, fill: "#FFE27A", ...S6(4) }, g); }
function iconZzz(g, x, y) { const t = el("text", { x, y: y + 14, "text-anchor": "middle", "font-size": 40, "font-family": "Mochiy Pop One, sans-serif", fill: "#FFFFFF", stroke: INK, "stroke-width": 7, "paint-order": "stroke" }, g); t.textContent = "Zz"; }
function iconBall(g, x, y, s = 1) { el("circle", { cx: x, cy: y, r: 22 * s, fill: "#FFFFFF", ...S6(4) }, g); el("path", { d: `M${x - 22 * s} ${y} Q${x} ${y - 14 * s} ${x + 22 * s} ${y} M${x - 22 * s} ${y} Q${x} ${y + 14 * s} ${x + 22 * s} ${y}`, fill: "none", stroke: "#FF6F91", "stroke-width": 4 * s }, g); }
function iconBlocks(g, x, y, s = 1) { [["#FF8FA3", -18, 0], ["#7FC8F8", 18, 0], ["#FFD25E", 0, -30]].forEach(([c, dx, dy]) => el("rect", { x: x + dx * s - 16 * s, y: y + dy * s - 14 * s, width: 32 * s, height: 30 * s, rx: 4, fill: c, ...S6(4) }, g)); }
function iconBowl(g, x, y) { el("path", { d: `M${x - 30} ${y - 4} h60 a30 30 0 0 1 -60 0 Z`, fill: "#FFFFFF", ...S6(4) }, g); el("path", { d: `M${x - 24} ${y - 4} q24 -26 48 0`, fill: "#FFFFFF", ...S6(4) }, g); el("path", { d: `M${x + 6} ${y - 34} l28 -16 M${x + 12} ${y - 26} l28 -16`, ...S6(4) }, g); }
function iconTub(g, x, y) { el("path", { d: `M${x - 34} ${y - 6} h68 v10 a24 22 0 0 1 -24 22 h-20 a24 22 0 0 1 -24 -22 Z`, fill: "#7FC8F8", ...S6(4) }, g); [-14, 2, 18].forEach((dx, i) => el("circle", { cx: x + dx, cy: y - 18 - i * 4, r: 7, fill: "#FFFFFF", ...S6(3) }, g)); }
function iconClock(g, x, y) { el("circle", { cx: x, cy: y, r: 28, fill: "#FFFFFF", ...S6(4) }, g); el("path", { d: `M${x} ${y - 16} V${y} L${x + 12} ${y + 8}`, ...S6(4) }, g); }
function iconApple(g, x, y) { el("path", { d: `M${x} ${y - 16} C${x - 34} ${y - 30} ${x - 34} ${y + 28} ${x} ${y + 24} C${x + 34} ${y + 28} ${x + 34} ${y - 30} ${x} ${y - 16} Z`, fill: "#FF4D4D", ...S6(4) }, g); el("path", { d: `M${x} ${y - 16} q4 -14 14 -18`, ...S6(4) }, g); }
function iconSignal(g, x, y) { el("rect", { x: x - 18, y: y - 30, width: 36, height: 60, rx: 10, fill: "#555", ...S6(4) }, g); el("circle", { cx: x, cy: y - 14, r: 9, fill: "#FF4D4D" }, g); el("circle", { cx: x, cy: y + 14, r: 9, fill: "#4FC36B" }, g); }
function iconQ(g, x, y) { const t = el("text", { x, y: y + 18, "text-anchor": "middle", "font-size": 54, "font-family": "Mochiy Pop One, sans-serif", fill: "#FFFFFF", stroke: INK, "stroke-width": 7, "paint-order": "stroke" }, g); t.textContent = "？"; }
function iconHand(g, x, y) { el("path", { d: `M${x - 16} ${y + 24} V${y - 6} M${x - 16} ${y - 6} V${y - 26} q8 -6 10 0 V${y - 6} V${y - 32} q8 -6 10 0 V${y - 6} V${y - 26} q8 -6 10 0 V${y + 4} q6 -12 14 -4 L${x + 8} ${y + 30} H${x - 12} Z`, fill: "#FFE0B8", ...S6(4) }, g); }
function iconTV(g, x, y, s = 1) { el("rect", { x: x - 30 * s, y: y - 22 * s, width: 60 * s, height: 42 * s, rx: 6, fill: "#7FC8F8", ...S6(4) }, g); el("path", { d: `M${x - 12 * s} ${y - 34 * s} L${x} ${y - 22 * s} L${x + 12 * s} ${y - 34 * s}`, fill: "none", ...S6(4) }, g); }
function iconPot(g, x, y, s = 1) { el("path", { d: `M${x - 28 * s} ${y - 12 * s} h56 v20 a12 12 0 0 1 -12 12 h-32 a12 12 0 0 1 -12 -12 Z`, fill: "#FF8A7A", ...S6(4) }, g); el("path", { d: `M${x - 40 * s} ${y - 6 * s} h12 M${x + 28 * s} ${y - 6 * s} h12 M${x - 10 * s} ${y - 20 * s} h20`, ...S6(4) }, g); }
function iconBucket(g, x, y, s = 1) { el("path", { d: `M${x - 22 * s} ${y - 20 * s} h44 l-6 40 h-32 Z`, fill: "#FFD25E", ...S6(4) }, g); el("path", { d: `M${x - 22 * s} ${y - 20 * s} q22 -26 44 0`, fill: "none", ...S6(3) }, g); }
function iconSwing(g, x, y, s = 1) { el("path", { d: `M${x - 28 * s} ${y + 26 * s} L${x - 20 * s} ${y - 28 * s} H${x + 20 * s} L${x + 28 * s} ${y + 26 * s} M${x - 10 * s} ${y - 28 * s} V${y + 6 * s} M${x + 10 * s} ${y - 28 * s} V${y + 6 * s}`, fill: "none", ...S6(4) }, g); el("rect", { x: x - 14 * s, y: y + 4 * s, width: 28 * s, height: 8 * s, rx: 3, fill: "#FFD25E", ...S6(3) }, g); }
function iconCart(g, x, y, s = 1) { el("path", { d: `M${x - 34 * s} ${y - 24 * s} h10 l8 32 h40 l8 -24 h-52`, fill: "#FFFFFF", ...S6(4) }, g); [-10, 18].forEach(dx => el("circle", { cx: x + dx * s, cy: y + 16 * s, r: 6 * s, fill: INK }, g)); }
function iconTrain(g, x, y, s = 1) { el("rect", { x: x - 32 * s, y: y - 22 * s, width: 64 * s, height: 40 * s, rx: 12 * s, fill: "#8BD46E", ...S6(4) }, g); [-16, 6].forEach(dx => el("rect", { x: x + dx * s, y: y - 14 * s, width: 14 * s, height: 12 * s, rx: 3, fill: "#CFEFFF", ...S6(2) }, g)); [-18, 18].forEach(dx => el("circle", { cx: x + dx * s, cy: y + 20 * s, r: 7 * s, fill: "#666", ...S6(3) }, g)); }
const STOP_ICON = { ohayou: iconSun, doite: iconZzz, sayonara: (g, x, y) => iconMoon(g, x - 4, y + 4), okiru: iconSun, itadaki: iconBowl, ofuro: iconTub, konnichiwa: iconHand, ball: iconBall, motto: iconClock, kudasai: iconApple, shingou: iconSignal, maigo: iconQ };
const GOAL_ICON = { oyasumi: (g, x, y) => { iconMoon(g, x - 4, y + 6, 1.2); } };
const LANE_ICON = { youchien: [iconBall, iconBlocks], ouchi: [iconTV, iconPot], kouen: [iconBucket, iconSwing], odekake: [iconCart, iconTrain] };
const SQ_FILL = { start: "#FFFFFF", n: "#FFFFFF", a: "#FFF0D2", b: "#FFE6EE", star: "#FFF6C2", stop: "#FF6B6B", goal: "#FFE27A" };
let STAGE = "youchien";
function buildBoard(stage) {
  STAGE = stage; const cfg = SCRIPT.stages[stage];
  [2, 6, 10].forEach((id, i) => N[id].scene = cfg.stops[i]); N[12].scene = cfg.goal;
  gDecor.innerHTML = ""; gSq.innerHTML = "";
  cloud(gDecor, 300, 330, .9); cloud(gDecor, 880, 120, .8);
  DECOR[stage]();
  const [ia, ib] = LANE_ICON[stage];
NODES.forEach(n => {
  const g = el("g", {}, gSq);
  const R = n.t === "goal" ? 70 : n.t === "stop" ? 60 : 50;
  el("circle", { cx: n.x, cy: n.y + 7, r: R, fill: "#00000022" }, g);
  el("circle", { cx: n.x, cy: n.y, r: R, fill: SQ_FILL[n.t], ...S6(6) }, g);
  if (n.t === "stop") { el("circle", { cx: n.x, cy: n.y, r: R - 9, fill: "none", stroke: "#FFFFFF", "stroke-width": 5, "stroke-dasharray": "10 8" }, g);
    STOP_ICON[n.scene](g, n.x, n.y); }
  else if (n.t === "n" || n.t === "a" || n.t === "b") iconBubble(g, n.x, n.y);
  else if (n.t === "star") iconStar(g, n.x, n.y);
  else if (n.t === "goal") (GOAL_ICON[n.scene] || ((g, x, y) => heartHouse(g, x, y + 14, 1)))(g, n.x, n.y);
  if (n.t === "a") ia(g, n.x + 34, n.y - 34, .7);
  if (n.t === "b") ib(g, n.x + 36, n.y - 30, .6);
});
}

/* ---------- サイコロ ---------- */
const dsvg = document.getElementById("dice");
const DX = 200, DY = 210, DS = 230;
el("rect", { x: DX - DS / 2 + 4, y: DY - DS / 2 + 14, width: DS, height: DS, rx: 44, fill: "#00000026" }, dsvg);
const dieG = el("g", {}, dsvg);
const dieBox = el("rect", { x: DX - DS / 2, y: DY - DS / 2, width: DS, height: DS, rx: 44, fill: "#FFFFFF", ...S6(8) }, dieG);
const pipG = el("g", {}, dieG);
const PIPS = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
function face(n) { pipG.innerHTML = ""; PIPS[n].forEach(([a, b]) => el("circle", { cx: DX + a * 62, cy: DY + b * 62, r: n === 1 ? 34 : 24, fill: n === 1 ? "#FF4D6D" : INK }, pipG)); }
const hintRing = el("rect", { x: DX - DS / 2 - 18, y: DY - DS / 2 - 18, width: DS + 36, height: DS + 36, rx: 60, fill: "none", stroke: "#FF6F91", "stroke-width": 10, "stroke-dasharray": "26 18", opacity: 0 }, dsvg);
const dieAnim = { r: new Spring(0, 160, 10), s: new Spring(1, 260, 12), y: new Spring(0, 220, 14) };
async function rollTo(n) {
  blip(300, 500, .15, "triangle", .08);
  for (let i = 0; i < (FAST ? 3 : 11); i++) {
    face(1 + ((n + i * 5) % 6)); dieAnim.r.t = (i % 2 ? -1 : 1) * (14 + Math.random() * 14); dieAnim.y.t = -50 + i * 4; dieAnim.s.t = .9;
    blip(900 + Math.random() * 400, 600, .04, "square", .04);
    await sleep(70 + i * 9);
  }
  face(n); dieAnim.r.t = 0; dieAnim.y.t = 0; dieAnim.s.t = 1; dieAnim.s.vel += 3;
  blip(700, 1100, .12, "triangle", .1);
  await sleep(350);
  return n;
}
let dieWait = null;
dsvg.addEventListener("pointerdown", () => { audio(); if (!dieWait) return; const w = dieWait; dieWait = null; w(); });
function waitRoll() { hintRing.setAttribute("opacity", 1); return new Promise(r => { dieWait = () => { hintRing.setAttribute("opacity", 0); r(); }; if (DEMO) later(FAST ? 150 : 900, () => dieWait && dieWait()); }); }
face(1);

/* ---------- レベルと すすみぐあいの 表 ---------- */
const ssvg = document.getElementById("score");
const P = { hero: { kind: "shima", node: 0 }, gao: { kind: "gao", node: 0 } };
const rows = {};
[["hero", 20], ["gao", 210]].forEach(([who, y]) => {
  const g = el("g", {}, ssvg);
  const box = el("rect", { x: 8, y, width: 404, height: 170, rx: 34, fill: "#FFFFFF", ...S6(6) }, g);
  const faceG = el("g", {}, g);
  // ゴールまでの みち（ちいさな コマが すすむ）
  el("rect", { x: 196, y: y + 118, width: 190, height: 24, rx: 12, fill: "#F6E2B3", ...S6(4) }, g);
  el("path", { d: `M392 ${y + 104} C376 ${y + 92} 380 ${y + 78} 392 ${y + 88} C404 ${y + 78} 408 ${y + 92} 392 ${y + 104} Z`, fill: "#FF6F91", ...S6(3) }, g);
  const dot = el("circle", { cx: 200, cy: y + 130, r: 15, fill: who === "hero" ? "#FFFFFF" : "#FFC94D", ...S6(4) }, g);
  rows[who] = { g, box, faceG, dot, y, bump: 0, stars: [] };
});
// まるシマの レベル（ほし 4つ）と つぎの レベルまでの てん
const lvStars = [], lvDots = [];
for (let i = 0; i < 4; i++) lvStars.push(el("path", { d: starPath(214 + i * 50, 66, 22, 10), fill: "#EEE", ...S6(4) }, rows.hero.g));
for (let i = 0; i < 2; i++) lvDots.push(el("circle", { cx: 230 + i * 26, cy: 104, r: 7, fill: "#EEE", stroke: INK, "stroke-width": 3 }, rows.hero.g));
function showLv() { lvStars.forEach((s, i) => s.setAttribute("fill", i < LV ? "#FFD25E" : "#EEE")); lvDots.forEach((d, i) => { d.setAttribute("fill", i < STREAK ? "#FF6F91" : "#EEE"); d.setAttribute("opacity", LV >= 4 ? 0 : 1); }); }
const TOTAL = DIST[0];
function showProgress() { Object.entries(rows).forEach(([k, r]) => r.dot.setAttribute("cx", 200 + 182 * (1 - DIST[P[k].node] / TOTAL))); }
function setTurn(who) { Object.entries(rows).forEach(([k, r]) => { r.box.setAttribute("fill", k === who ? "#FFE7A8" : "#FFFFFF"); r.box.setAttribute("stroke-width", k === who ? 9 : 6); }); }

/* ---------- キャラ ---------- */
const CH = [];
function makeIn(kind, parent, x, base, s) { const c = makeChar(kind); parent.appendChild(c.root); place(c, x, base, s); c.walk = false; CH.push(c); return c; }
const PS = .24;
const piece = {};
["gao", "hero"].forEach(who => {
  const n = N[0], c = makeIn(P[who].kind, gPieces, n.x, n.y + 40, PS);
  piece[who] = { c, x: new Spring(n.x, 240, 24), y: new Spring(n.y, 240, 24) };
});
const scoreHero = makeIn("shima", rows.hero.faceG, 100, rows.hero.y + 160, .32), scoreGao = makeIn("gao", rows.gao.faceG, 100, rows.gao.y + 160, .3);
function pieceOffset(who) { return P.hero.node === P.gao.node ? (who === "hero" ? -24 : 24) : 0; }

/* ---------- カメラ ---------- */
const cam = { x: new Spring(500, 60, 14), y: new Spring(1200, 60, 14), w: 1000, h: 1400 };
let camWho = "hero", camAll = false;
function camSize() {
  const r = board.getBoundingClientRect(), asp = (r.height || 1) / (r.width || 1);
  let w = camAll ? 1080 : 780, h = w * asp;
  if (camAll && h < 1480) { h = 1480; w = h / asp; }
  if (!camAll && h < 760) { h = 760; w = h / asp; }
  cam.w = w; cam.h = h;
}
function camUpdate(dt) {
  camSize();
  let tx, ty;
  if (camAll) { tx = 500; ty = 700; } else { const p = piece[camWho]; tx = p.x.v; ty = p.y.v - 60; }
  const hw = cam.w / 2, hh = cam.h / 2;
  tx = cam.w >= 1080 ? 500 : Math.max(-40 + hw, Math.min(1040 - hw, tx));
  ty = cam.h >= 1480 ? 700 : Math.max(-40 + hh, Math.min(1440 - hh, ty));
  cam.x.t = tx; cam.y.t = ty; cam.x.step(dt); cam.y.step(dt);
  board.setAttribute("viewBox", `${(cam.x.v - hw).toFixed(1)} ${(cam.y.v - hh).toFixed(1)} ${cam.w.toFixed(1)} ${cam.h.toFixed(1)}`);
}

/* ---------- 声 ---------- */
const AUD = {}; const BASEURL = "audio/";
async function loadAudio(k) {
  if (k in AUD) return AUD[k];
  AUD[k] = fetch(BASEURL + k + ".mp3").then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(b => new Promise((res, rej) => audio().decodeAudioData(b, res, rej))).catch(() => null);
  return AUD[k];
}
let speaker = null;
const bubP = document.getElementById("bubP"), bubA = document.getElementById("bubA"), nar = document.getElementById("nar");
async function speak(c, k, text, o = {}) {
  const bub = o.bub || null;
  if (bub) { bub.textContent = text; bub.classList.add("on"); bub.classList.toggle("whisper", !!o.whisper); bub.classList.toggle("hero", !!o.hero); }
  const buf = await loadAudio(k);
  speaker = c;
  if (buf && ctx && !FAST) {
    await new Promise(res => { const s = ctx.createBufferSource(); s.buffer = buf; s.connect(analyser); s.onended = res; s.start(); setTimeout(res, buf.duration * 1000 + 800); });
  } else await sleep(Math.max(900, text.length * 110));
  speaker = null; if (c) c.speakingLevel = 0;
  if (bub && !o.keep) bub.classList.remove("on");
}
async function say(k, text = SCRIPT.pony[k]) { nar.textContent = text; nar.classList.add("on"); await speak(null, k, text); nar.classList.remove("on"); }
async function gaoSay(k) { const c = piece.gao.c; nar.textContent = "がお「" + SCRIPT.gao[k] + "」"; nar.classList.add("on"); await speak(c, k, SCRIPT.gao[k]); nar.classList.remove("on"); }
function lipSync() {
  if (!speaker || !analyser) return;
  analyser.getFloatTimeDomainData(abuf); let s = 0; for (let i = 0; i < abuf.length; i += 4) s += abuf[i] * abuf[i];
  speaker.speakingLevel = Math.min(1, Math.sqrt(s / (abuf.length / 4)) * 7);
}

/* ---------- マイク（さいしょに あけて あけっぱなし。iPhone で 音が とぎれないように） ---------- */
const MIC = { stream: null };
async function micOpen() {
  if (MIC.stream || !(window.SpeechRecognition || window.webkitSpeechRecognition) || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return;
  try { if (navigator.audioSession) navigator.audioSession.type = "play-and-record"; MIC.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true } }); }
  catch (e) { MIC.stream = null; try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (x) { } }
}

/* ---------- 聞きとり（ひつような ことばが そろったら すぐ 正解。幼児の 発音に あわせて すこし あまめ） ---------- */
const SRC = window.SpeechRecognition || window.webkitSpeechRecognition;
let srUsable = !!SRC;
const kata2hira = s => s.replace(/[ァ-ヶ]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0x60));
const norm = s => kata2hira(s).replace(/[\s、。！？!?,.・「」ー]/g, "");
function fuzzyIn(t, v) { const m = v.length; if (m < 4 || !t) return false; let prev = new Array(m + 1).fill(0).map((_, j) => j);
  for (let i = 1; i <= t.length; i++) { const cur = [0]; for (let j = 1; j <= m; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (t[i - 1] === v[j - 1] ? 0 : 1)); if (cur[m] <= 1) return true; prev = cur; }
  return prev[m] <= 1; }
function hear(onText, ms) {
  let stopped = false, rec = null, resolveDone; const endAt = performance.now() + ms;
  const done = new Promise(r => resolveDone = r);
  const finish = () => { stopped = true; resolveDone(); };
  const go = () => {
    if (stopped || !srUsable) return finish();
    try {
      rec = new SRC(); rec.lang = "ja-JP"; rec.interimResults = true; rec.maxAlternatives = 3; rec.continuous = false;
      rec.onresult = e => { const out = []; for (let i = 0; i < e.results.length; i++) for (let j = 0; j < e.results[i].length; j++) out.push(e.results[i][j].transcript); onText(out); };
      rec.onerror = e => { if (e.error !== "no-speech" && e.error !== "aborted") srUsable = false; };
      rec.onend = () => { rec = null; if (!stopped && srUsable && performance.now() < endAt - 700) go(); else finish(); };
      rec.start();
    } catch (err) { srUsable = false; finish(); }
  };
  go();
  return { done, stop() { if (stopped) return; stopped = true; try { rec && rec.abort(); } catch (e) { } resolveDone(); } };
}
const hasG = (t, g) => g.some(v => norm(t).includes(norm(v)) || t.includes(v) || fuzzyIn(norm(t), norm(v)));
function listen(groups, ms = 7000) {
  if (AUTO) return sleep(700).then(() => "ok");
  if (!srUsable) return sleep(1500).then(() => "none");
  return new Promise(resolve => {
    let best = 0, heard = "", fin = false, soon = null, idle = null; const got = new Set();
    const need = groups.length >= 3 ? groups.length - 1 : 1;
    const verdict = () => best >= need ? "ok" : best > 0 ? "part" : "none";
    const end = r => { if (fin) return; fin = true; clearTimeout(soon); clearTimeout(idle); clearTimeout(tmr); h.stop(); listenOn(false); setTimeout(() => resolve(r), MIC.stream ? 250 : 1500); };
    listenOn(true);
    const h = hear(texts => {
      for (const t of texts) groups.forEach((g, i) => { if (hasG(t, g)) got.add(i); });
      heard = texts[0] || heard; best = got.size;
      if (best === groups.length) end("ok");
      else if (best >= need) { clearTimeout(soon); soon = setTimeout(() => end("ok"), 700); }
      else if (heard && !/^[えあうんーっとまそのおぇぁ]*$/.test(norm(heard))) { clearTimeout(idle); idle = setTimeout(() => end(verdict()), 2800); }
    }, ms);
    h.done.then(() => end(verdict()));
    const tmr = setTimeout(() => end(verdict()), ms + 400);
  });
}

/* ---------- 会話の 場面（背景：げんかん・おへや・おにわ） ---------- */
const scene = document.getElementById("scene"), ss = document.getElementById("sceneSvg");
const bgG = el("g", {}, ss);
function floor(col = "#E8C79A") { el("rect", { x: 0, y: 860, width: 1600, height: 140, fill: col }, bgG); el("path", { d: "M0 860 H1600", ...S6(6) }, bgG); }
(function patterns() {
  const p = el("pattern", { id: "heyaDots", width: 70, height: 70, patternUnits: "userSpaceOnUse" }, defs); el("circle", { cx: 35, cy: 35, r: 6, fill: "#FFD0DA" }, p);
  const g = el("linearGradient", { id: "nsky", x1: 0, y1: 0, x2: 0, y2: 1 }, defs); el("stop", { offset: 0, "stop-color": "#9ED8F5" }, g); el("stop", { offset: 1, "stop-color": "#EAF8FF" }, g);
})();
function drawing(x, y, col) { el("rect", { x, y, width: 150, height: 120, rx: 6, fill: "#FFFFFF", ...S6(5) }, bgG); el("circle", { cx: x + 50, cy: y + 50, r: 22, fill: col }, bgG); el("path", { d: `M${x + 20} ${y + 100} Q${x + 75} ${y + 60} ${x + 130} ${y + 100}`, fill: "none", stroke: "#8BD46E", "stroke-width": 8, "stroke-linecap": "round" }, bgG); }
const BG = {
  heya() {
    el("rect", { x: 0, y: 0, width: 1600, height: 1000, fill: "#FFF1E6" }, bgG);
    el("rect", { x: 0, y: 0, width: 1600, height: 1000, fill: "url(#heyaDots)", opacity: .6 }, bgG);
    // まど
    el("rect", { x: 560, y: 110, width: 480, height: 300, rx: 16, fill: "#CFEFFF", ...S6(7) }, bgG); el("path", { d: "M800 110 V410 M560 260 H1040", ...S6(6) }, bgG);
    // おえかき
    drawing(130, 150, "#FF8FA3"); drawing(320, 190, "#FFD25E"); drawing(1120, 160, "#7FC8F8"); drawing(1300, 200, "#B68CF0");
    // ガーランド
    el("path", { d: "M0 70 Q400 130 800 70 T1600 70", fill: "none", ...S6(4) }, bgG);
    for (let i = 0; i < 14; i++) { const x = 60 + i * 110, y = 70 + Math.sin(i / 14 * Math.PI * 2) * 26 + 18; el("path", { d: `M${x - 22} ${y - 14} L${x + 22} ${y - 14} L${x} ${y + 26} Z`, fill: ["#FF8FA3", "#FFD25E", "#8BD46E", "#7FC8F8"][i % 4], ...S6(3) }, bgG); }
    // おもちゃの たな
    el("rect", { x: 80, y: 560, width: 420, height: 300, rx: 10, fill: "#D9A066", ...S6(7) }, bgG);
    el("path", { d: "M80 710 H500", ...S6(6) }, bgG);
    [[120, "#FF8FA3"], [200, "#7FC8F8"], [280, "#FFD25E"], [360, "#8BD46E"]].forEach(([x, c]) => el("rect", { x, y: 640, width: 60, height: 62, rx: 6, fill: c, ...S6(4) }, bgG));
    el("circle", { cx: 180, cy: 790, r: 42, fill: "#FF6F91", ...S6(5) }, bgG); el("rect", { x: 280, y: 750, width: 140, height: 100, rx: 10, fill: "#FFB347", ...S6(5) }, bgG);
    floor("#F2C98E");
  },
  genkan() {
    el("rect", { x: 0, y: 0, width: 1600, height: 1000, fill: "#FFF7E8" }, bgG);
    // ガラスの とびら
    el("rect", { x: 560, y: 160, width: 480, height: 700, rx: 10, fill: "#BDE3F2", ...S6(7) }, bgG); el("path", { d: "M800 160 V860", ...S6(6) }, bgG);
    el("path", { d: "M610 230 l60 -40 M650 280 l80 -60", stroke: "#FFFFFF", "stroke-width": 12, "stroke-linecap": "round", opacity: .8 }, bgG);
    // くつばこ（いろつき）
    el("rect", { x: 60, y: 420, width: 440, height: 440, fill: "#D9A066", ...S6(7) }, bgG);
    const cs = ["#FF8FA3", "#FFD25E", "#8BD46E", "#7FC8F8", "#B68CF0"];
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) el("rect", { x: 82 + c * 104, y: 442 + r * 136, width: 92, height: 120, rx: 6, fill: "#B07A45", ...S6(4) }, bgG), el("circle", { cx: 128 + c * 104, cy: 462 + r * 136, r: 9, fill: cs[(r * 4 + c) % 5] }, bgG);
    // かさたて
    el("rect", { x: 1160, y: 680, width: 160, height: 180, rx: 12, fill: "#7FC8F8", ...S6(6) }, bgG);
    [["#FF6F91", 1190], ["#FFD25E", 1240], ["#8BD46E", 1290]].forEach(([c, x]) => el("path", { d: `M${x} 690 V540 q0 -20 18 -10`, fill: "none", stroke: c, "stroke-width": 14, "stroke-linecap": "round" }, bgG));
    floor("#CFC6B8");
  },
  niwa() {
    el("rect", { x: 0, y: 0, width: 1600, height: 1000, fill: "url(#nsky)" }, bgG);
    cloud(bgG, 300, 150, 2); cloud(bgG, 1250, 110, 1.6);
    el("path", { d: "M0 640 H1600 V1000 H0 Z", fill: "#B8E28E", ...S6(6) }, bgG);
    // さく
    for (let x = 20; x < 1600; x += 70) el("rect", { x, y: 520, width: 40, height: 130, rx: 16, fill: "#FFF3E0", ...S6(5) }, bgG);
    el("path", { d: "M0 570 H1600", ...S6(6) }, bgG);
    tree(bgG, 1460, 660, 2.2);
    slide(bgG, 250, 860, 2.2);
    sandbox(bgG, 1150, 900, 1.6);
    [[620, 820, "#FF6F91"], [700, 840, "#FFD25E"], [1500, 900, "#B68CF0"]].forEach(([x, y, c]) => tulip(bgG, x, y, 1.6, c));
  },
};
/* おうち・こうえん・おでかけ の 背景（2026-12-19） */
function win(x, y, w, h, sky = "#CFEFFF") { el("rect", { x, y, width: w, height: h, rx: 14, fill: sky, ...S6(7) }, bgG); el("path", { d: `M${x + w / 2} ${y} V${y + h} M${x} ${y + h / 2} H${x + w}`, ...S6(6) }, bgG); }
function curtain(x, y, h) { el("path", { d: `M${x - 40} ${y} h80 q-30 ${h / 2} 0 ${h} h-80 q30 ${-h / 2} 0 ${-h} Z`, fill: "#FFB3C1", ...S6(5) }, bgG); }
function wall(col) { el("rect", { x: 0, y: 0, width: 1600, height: 1000, fill: col }, bgG); }
function sky() { el("rect", { x: 0, y: 0, width: 1600, height: 1000, fill: "url(#nsky)" }, bgG); }
Object.assign(BG, {
  ima() { wall("#FFF4DC"); win(560, 120, 480, 300); curtain(520, 100, 340); curtain(1080, 100, 340);
    el("rect", { x: 80, y: 560, width: 420, height: 170, rx: 40, fill: "#7FC8F8", ...S6(7) }, bgG); el("rect", { x: 60, y: 640, width: 460, height: 150, rx: 30, fill: "#6BB6E8", ...S6(7) }, bgG); // ソファ
    el("rect", { x: 1180, y: 500, width: 300, height: 200, rx: 16, fill: "#444", ...S6(7) }, bgG); el("rect", { x: 1196, y: 516, width: 268, height: 168, rx: 10, fill: "#9ED8F5" }, bgG); el("rect", { x: 1220, y: 700, width: 220, height: 160, fill: "#D9A066", ...S6(6) }, bgG); // テレビ
    floor("#E8C79A"); el("ellipse", { cx: 800, cy: 930, rx: 420, ry: 50, fill: "#FFD25E", opacity: .55 }, bgG); },
  daidokoro() { wall("#F4FBF2"); for (let x = 0; x < 1600; x += 80) for (let y = 300; y < 560; y += 80) el("rect", { x: x + 4, y: y + 4, width: 72, height: 72, fill: "#FFFFFF", stroke: "#D8EDD3", "stroke-width": 4 }, bgG);
    win(600, 90, 400, 200);
    el("rect", { x: 60, y: 560, width: 700, height: 300, fill: "#FFE9C7", ...S6(7) }, bgG); el("path", { d: "M60 600 H760", ...S6(6) }, bgG); // ながし
    el("rect", { x: 160, y: 470, width: 200, height: 90, rx: 10, fill: "#FF8A7A", ...S6(6) }, bgG); el("path", { d: "M140 490 h20 M360 490 h20", ...S6(7) }, bgG); // おなべ
    el("rect", { x: 1260, y: 260, width: 260, height: 600, rx: 20, fill: "#FFFFFF", ...S6(7) }, bgG); el("path", { d: "M1260 470 H1520 M1290 330 v60 M1290 520 v80", ...S6(6) }, bgG); // れいぞうこ
    floor("#D9C3A0"); },
  furo() { wall("#E6F6FF"); for (let x = 0; x < 1600; x += 100) for (let y = 0; y < 860; y += 100) el("rect", { x: x + 4, y: y + 4, width: 92, height: 92, rx: 6, fill: "#F5FBFF", stroke: "#CFE9F5", "stroke-width": 4 }, bgG);
    el("rect", { x: 100, y: 420, width: 420, height: 440, rx: 20, fill: "#FFFFFF", ...S6(7) }, bgG); el("rect", { x: 140, y: 120, width: 340, height: 280, rx: 140, fill: "#CFEFFF", ...S6(7) }, bgG); // かがみ
    el("rect", { x: 220, y: 330, width: 70, height: 90, rx: 10, fill: "#FF8FA3", ...S6(5) }, bgG); el("path", { d: "M240 330 l-14 -80 M270 330 l14 -80", stroke: "#7FC8F8", "stroke-width": 12, "stroke-linecap": "round" }, bgG); // はぶらし
    el("path", { d: "M1050 600 h480 v120 a80 80 0 0 1 -80 80 h-320 a80 80 0 0 1 -80 -80 Z", fill: "#7FC8F8", ...S6(7) }, bgG); [[1150, 580], [1260, 560], [1380, 585]].forEach(([x, y]) => el("circle", { cx: x, cy: y, r: 30, fill: "#FFFFFF", ...S6(4) }, bgG));
    floor("#BFE3F2"); },
  shinshitsu() { wall("#EDE6FF"); win(600, 110, 400, 280, BGX.night ? "#2D3561" : "#CFEFFF"); if (BGX.night) { iconMoonBg(900, 190); } else el("circle", { cx: 900, cy: 190, r: 46, fill: "#FFD25E", ...S6(5) }, bgG);
    el("rect", { x: 980, y: 620, width: 560, height: 200, rx: 20, fill: "#FFFFFF", ...S6(7) }, bgG); el("rect", { x: 980, y: 520, width: 60, height: 320, rx: 10, fill: "#C98B5A", ...S6(6) }, bgG);
    el("rect", { x: 1060, y: 580, width: 140, height: 70, rx: 30, fill: "#FFFFFF", ...S6(5) }, bgG); el("path", { d: "M1220 640 h320 v120 h-320 Z", fill: "#B68CF0", ...S6(6) }, bgG); // ふとん
    el("circle", { cx: 220, cy: 700, r: 70, fill: "#C98B5A", ...S6(6) }, bgG); el("circle", { cx: 170, cy: 640, r: 24, fill: "#C98B5A", ...S6(5) }, bgG); el("circle", { cx: 270, cy: 640, r: 24, fill: "#C98B5A", ...S6(5) }, bgG); // くまの ぬいぐるみ
    floor("#D9C3A0"); },
  kouen() { sky(); cloud(bgG, 300, 150, 2); el("path", { d: "M0 620 H1600 V1000 H0 Z", fill: "#B8E28E", ...S6(6) }, bgG);
    tree(bgG, 200, 640, 2.2); tree(bgG, 1450, 640, 2); bench(bgG, 1150, 700, 1.4);
    el("ellipse", { cx: 700, cy: 690, rx: 170, ry: 40, fill: "#7FC8F8", ...S6(6) }, bgG); el("path", { d: "M700 690 V600 M670 640 q30 -60 60 0", fill: "none", stroke: "#7FC8F8", "stroke-width": 14, "stroke-linecap": "round" }, bgG); // ふんすい
    [[420, 860, "#FF6F91"], [960, 880, "#FFD25E"], [1500, 900, "#B68CF0"]].forEach(([x, y, c]) => tulip(bgG, x, y, 1.6, c)); },
  suna() { sky(); cloud(bgG, 1200, 140, 1.6); el("path", { d: "M0 600 H1600 V1000 H0 Z", fill: "#B8E28E", ...S6(6) }, bgG); tree(bgG, 1450, 620, 2);
    el("rect", { x: 140, y: 700, width: 1320, height: 300, rx: 30, fill: "#B07A45", ...S6(7) }, bgG); el("rect", { x: 170, y: 730, width: 1260, height: 280, rx: 20, fill: "#F3D9A4" }, bgG);
    el("path", { d: "M560 900 Q680 720 800 900 Z", fill: "#E4BF7C", ...S6(6) }, bgG); iconBucketBg(1250, 880); },
  buranko() { sky(); cloud(bgG, 300, 150, 1.8); el("path", { d: "M0 640 H1600 V1000 H0 Z", fill: "#B8E28E", ...S6(6) }, bgG); swing(bgG, 820, 860, 2.3);
    el("path", { d: "M1300 860 V420 M1420 860 V420 M1300 520 H1420 M1300 620 H1420 M1300 720 H1420 M1300 420 H1420", stroke: "#FF8FA3", "stroke-width": 14, "stroke-linecap": "round" }, bgG); }, // ジャングルジム
  super() { wall("#FFF8EC"); [[60, "#FF8FA3"], [560, "#8BD46E"], [1060, "#7FC8F8"]].forEach(([x, c]) => { el("rect", { x, y: 260, width: 460, height: 600, fill: "#FFFFFF", ...S6(7) }, bgG); [380, 520, 660].forEach(y => { el("path", { d: `M${x} ${y} H${x + 460}`, ...S6(6) }, bgG); for (let i = 0; i < 5; i++) el("rect", { x: x + 24 + i * 86, y: y - 70, width: 64, height: 66, rx: 8, fill: c, ...S6(4) }, bgG); }); el("rect", { x: x + 40, y: 160, width: 380, height: 70, rx: 35, fill: c, ...S6(6) }, bgG); });
    floor("#E8E2D6"); },
  densha() { wall("#F2F2F2"); [[120, 160], [620, 160], [1120, 160]].forEach(([x, y]) => { el("rect", { x, y, width: 380, height: 260, rx: 24, fill: "#BDE3F2", ...S6(7) }, bgG); el("path", { d: `M${x + 40} ${y + 200} q80 -60 160 -10 t160 -20`, fill: "none", stroke: "#8BD46E", "stroke-width": 16, "stroke-linecap": "round" }, bgG); });
    for (let i = 0; i < 7; i++) el("path", { d: `M${140 + i * 220} 40 v60 a26 26 0 1 0 1 0`, fill: "none", ...S6(6) }, bgG); // つりかわ
    el("rect", { x: 0, y: 640, width: 1600, height: 140, rx: 30, fill: "#4F7BD9", ...S6(7) }, bgG); el("rect", { x: 0, y: 560, width: 1600, height: 90, rx: 20, fill: "#6B95EA", ...S6(7) }, bgG); // ざせき
    floor("#9C9C9C"); },
  michi() { sky(); cloud(bgG, 1100, 130, 1.8); [[60, "#FFD6A5"], [420, "#CDE7B0"], [1180, "#FFC4D0"]].forEach(([x, c]) => { el("rect", { x, y: 260, width: 320, height: 420, fill: c, ...S6(7) }, bgG); win(x + 50, 320, 220, 160); });
    el("rect", { x: 0, y: 680, width: 1600, height: 320, fill: "#9A9AA5" }, bgG); el("path", { d: "M0 680 H1600", ...S6(6) }, bgG);
    for (let i = 0; i < 8; i++) el("rect", { x: 560 + i * 70, y: 760, width: 44, height: 220, fill: "#FFFFFF" }, bgG); // おうだんほどう
    signalBg(1000, 680); },
});
const BGX = { night: false };
function iconMoonBg(x, y) { el("path", { d: `M${x + 16} ${y - 52} A52 52 0 1 0 ${x + 44} ${y + 28} A40 40 0 1 1 ${x + 16} ${y - 52} Z`, fill: "#FFE27A", ...S6(5) }, bgG); }
function iconBucketBg(x, y) { el("path", { d: `M${x - 60} ${y - 60} h120 l-16 110 h-88 Z`, fill: "#FFD25E", ...S6(6) }, bgG); el("path", { d: `M${x - 60} ${y - 60} q60 -70 120 0`, fill: "none", ...S6(5) }, bgG); }
function signalBg(x, y) { el("path", { d: `M${x} ${y} V${y - 300}`, ...S6(14) }, bgG); el("rect", { x: x - 50, y: y - 520, width: 100, height: 230, rx: 26, fill: "#555", ...S6(7) }, bgG); el("circle", { cx: x, cy: y - 460, r: 34, fill: "#FF4D4D", ...S6(4) }, bgG); el("circle", { cx: x, cy: y - 350, r: 34, fill: "#3A5A40", ...S6(4) }, bgG); }
/* 場面ごとの こもの（セリフと 絵を そろえる） */
function bolt(x, y, k = 1) { el("path", { d: `M${x} ${y} l${-40 * k} ${90 * k} h${34 * k} l${-26 * k} ${80 * k} l${80 * k} ${-110 * k} h${-36 * k} l${30 * k} ${-60 * k} Z`, fill: "#FFE27A", ...S6(5) }, bgG); }
function blocks(x, y, broken) {
  const cs = ["#FF8FA3", "#7FC8F8", "#FFD25E", "#8BD46E"];
  if (broken) [[-80, 0, 20], [-10, 10, -30], [60, -4, 40], [20, -60, 10], [110, 6, -15]].forEach(([dx, dy, r], i) => el("rect", { x: x + dx - 30, y: y + dy - 50, width: 60, height: 54, rx: 6, fill: cs[i % 4], ...S6(5), transform: `rotate(${r} ${x + dx} ${y + dy})` }, bgG));
  else [[-35, 0], [35, 0], [0, -56]].forEach(([dx, dy], i) => el("rect", { x: x + dx - 32, y: y + dy - 54, width: 64, height: 56, rx: 6, fill: cs[i], ...S6(5) }, bgG));
}
const PROPS = {
  kowai(W, x0) { el("rect", { x: 560, y: 110, width: 480, height: 300, rx: 16, fill: "#56607A", ...S6(7) }, bgG); el("path", { d: "M800 110 V410 M560 260 H1040", ...S6(6) }, bgG); bolt(700, 140, .8); bolt(950, 280, .5); },
  mizu() { el("circle", { cx: 1200, cy: 170, r: 90, fill: "#FFD25E", ...S6(6) }, bgG); },
  okawari(W, x0) { const x = x0 + W * .56; el("ellipse", { cx: x, cy: 900, rx: 90, ry: 26, fill: "#FFFFFF", ...S6(5) }, bgG); [[-36, 0], [0, -14], [36, 0]].forEach(([dx, dy]) => el("circle", { cx: x + dx, cy: 884 + dy, r: 24, fill: "#E0A15E", ...S6(4) }, bgG)); },
  kashite(W, x0) { blocks(x0 + W * .6, 900); },
  gomen(W, x0) { blocks(x0 + W * .58, 910, true); },
  arigatou(W, x0) { const x = x0 + W * .56; el("rect", { x: x - 70, y: 880, width: 140, height: 40, rx: 6, fill: "#FFFFFF", ...S6(4) }, bgG); ["#FF6F91", "#FFD25E", "#6FC3F2", "#8BD46E"].forEach((c, i) => el("rect", { x: x - 56 + i * 30, y: 888, width: 20, height: 24, rx: 4, fill: c }, bgG)); },
  oshiete(W, x0) { const x = x0 + W * .56; el("path", { d: `M${x - 70} 880 L${x + 70} 850 L${x - 20} 900 Z M${x - 20} 900 L${x + 70} 850 L${x - 10} 920 Z`, fill: "#7FC8F8", ...S6(5) }, bgG); },
  kutsu(W, x0) { const x = x0 + W * .56; [[-34, "#FF8FA3"], [34, "#FF8FA3"]].forEach(([dx, c]) => el("path", { d: `M${x + dx - 30} 920 q0 -40 20 -40 h20 q20 0 20 20 v20 Z`, fill: c, ...S6(5) }, bgG)); },
  koboshita(W, x0) { const x = x0 + W * .56; el("ellipse", { cx: x, cy: 930, rx: 110, ry: 26, fill: "#FFFFFF", ...S6(5) }, bgG); el("rect", { x: x + 40, y: 880, width: 40, height: 56, rx: 6, fill: "#CFEFFF", ...S6(4), transform: `rotate(80 ${x + 60} 908)` }, bgG); },
  ehon(W, x0) { const x = x0 + W * .56; el("path", { d: `M${x - 80} 900 l80 -20 l80 20 v30 l-80 -20 l-80 20 Z`, fill: "#FF8FA3", ...S6(5) }, bgG); },
  katazuke(W, x0) { blocks(x0 + W * .56, 920, true); },
  atsui(W, x0) { const x = x0 + W * .56; el("rect", { x: x - 30, y: 860, width: 60, height: 70, rx: 8, fill: "#FFFFFF", ...S6(5) }, bgG); el("path", { d: `M${x - 14} 840 q-10 -20 0 -40 M${x + 14} 840 q10 -20 0 -40`, fill: "none", stroke: "#AAA", "stroke-width": 6, "stroke-linecap": "round" }, bgG); },
  ball(W, x0) { iconBall(bgG, x0 + W * .6, 930, 2); },
  chouchou(W, x0) { const x = x0 + W * .56, y = 560; [-1, 1].forEach(k => el("ellipse", { cx: x + k * 26, cy: y, rx: 26, ry: 34, fill: "#FFD25E", ...S6(4) }, bgG)); el("path", { d: `M${x} ${y - 30} V${y + 30}`, ...S6(6) }, bgG); },
  douzo(W, x0) { const x = x0 + W * .56; el("path", { d: `M${x - 60} 930 l80 -60`, stroke: "#FF6F91", "stroke-width": 14, "stroke-linecap": "round" }, bgG); el("ellipse", { cx: x + 30, cy: 862, rx: 26, ry: 18, fill: "#FF6F91", ...S6(4) }, bgG); },
  hoshii(W, x0) { const x = x0 + W * .56; el("rect", { x: x - 60, y: 880, width: 120, height: 40, rx: 14, fill: "#FF4D4D", ...S6(5) }, bgG); [-34, 34].forEach(dx => el("circle", { cx: x + dx, cy: 925, r: 14, fill: INK }, bgG)); },
  cart(W, x0) { iconCart(bgG, x0 + W * .56, 900, 2.4); },
  omoi(W, x0) { const x = x0 + W * .56; el("path", { d: `M${x - 50} 860 h100 l10 80 h-120 Z`, fill: "#FFFFFF", ...S6(5) }, bgG); el("path", { d: `M${x - 30} 860 q30 -50 60 0`, fill: "none", ...S6(5) }, bgG); },
  okashi(W, x0) { const x = x0 + W * .56; el("rect", { x: x - 40, y: 870, width: 80, height: 50, rx: 6, fill: "#8B5A2B", ...S6(5) }, bgG); },
  kudasai(W, x0) { const x = x0 + W * .56; el("rect", { x: x - 120, y: 820, width: 240, height: 40, fill: "#D9A066", ...S6(5) }, bgG); [-60, 0, 60].forEach(dx => iconApple(bgG, x + dx, 800)); },
  kippu(W, x0) { const x = x0 + W * .56; el("rect", { x: x - 40, y: 860, width: 80, height: 50, rx: 6, fill: "#FFE27A", ...S6(5) }, bgG); },
  boushi(W, x0) { const x = x0 + W * .1, y = 420; el("path", { d: `M${x - 50} ${y} q50 -70 100 0 Z`, fill: "#FFD25E", ...S6(5) }, bgG); el("path", { d: `M${x - 70} ${y} H${x + 70}`, ...S6(8) }, bgG); },
};
const sceneChars = el("g", {}, ss);
const listenRing = el("ellipse", { cx: 520, cy: 980, rx: 210, ry: 34, fill: "none", stroke: "#FF6F91", "stroke-width": 10, "stroke-dasharray": "22 16", opacity: 0 }, ss);
let S_HERO = null, S_ANI = null, PONY_C = null;
function listenOn(on) { listenRing.setAttribute("opacity", on ? 1 : 0); if (S_HERO) { S_HERO.listening = on; S_HERO.headRot.t = on ? -8 : 0; } }
const SC = { pyon: .8, chu: .62, doshin: 1.0, mii: .8, wanko: .86, mama: .9, gaomama: .88, papa: .92, gaopapa: .92, kamejii: .8, gaojii: .82, meebaa: .82, tenin: .86, ekiin: .9, inukei: .9, gao: .82, shima: .78 };
function openScene(heroKind, partner, place, id) {
  sceneChars.innerHTML = ""; bgG.innerHTML = ""; BGX.night = id === "oyasumi"; (BG[place] || BG.heya)();
  for (let i = CH.length - 1; i >= 0; i--) if (CH[i].inScene) CH.splice(i, 1);
  const r = scene.getBoundingClientRect(); const W = Math.min(1600, 1000 * (r.width || 1600) / (r.height || 1000)), x0 = 800 - W / 2, k = Math.max(.82, Math.min(1, W / 1600));
  S_HERO = makeIn(heroKind, sceneChars, x0 + W * .36, 970, SC[heroKind] * k); S_HERO.inScene = true; S_HERO.face = 1;
  PONY_C = makeIn("pony", sceneChars, x0 + W * .14, 980, .6 * k); PONY_C.inScene = true; PONY_C.face = 1;
  S_ANI = makeIn(partner, sceneChars, x0 + W * .76, 970, (SC[partner] || .8) * k); S_ANI.inScene = true; S_ANI.face = -1;
  if (partner === "doshin") { S_ANI.lean.t = -14; S_ANI.headRot.t = 18; } // ねている
  if (PROPS[id]) PROPS[id](W, x0);
  listenRing.setAttribute("cx", x0 + W * .36); listenRing.setAttribute("rx", 210 * k);
  scene.classList.add("on");
}
function closeScene() { scene.classList.remove("on"); bubP.classList.remove("on"); bubA.classList.remove("on"); }
async function whisper(k, text) {
  PONY_C.dx.t = 110; PONY_C.armR.t = -150; PONY_C.lean.t = 8; S_HERO.headRot.t = -10;
  await sleep(250);
  await speak(PONY_C, k, text, { bub: bubP, whisper: true, keep: true });
  PONY_C.dx.t = 0; PONY_C.armR.t = 0; PONY_C.lean.t = 0; S_HERO.headRot.t = 0;
}
let goodN = 0, maneSaid = false;
async function praise() { const n = (goodN++ % 3) + 1; joy(S_HERO); chime(); bubP.classList.remove("on"); await speak(PONY_C, "yp_good" + n, SCRIPT.pony["yp_good" + n], { bub: bubP }); }
const think = c => { c.headRot.t = 12; c.armR.t = -120; later(900, () => { c.headRot.t = 0; c.armR.t = 0; }); };
// 見本 → まねして いう。言えなければ ゆっくり もう いちど。かえりち：1かいめで いえたか／さいごまで いえたか
async function tryOne(s, j) {
  await whisper(`ym_${s.id}_${j}`, s.mihon[j]);
  let r = await listen(s.keys[j]);
  if (r === "ok") { await praise(); return { first: true, ok: true }; }
  think(S_HERO);
  if (r === "part") await speak(PONY_C, "yp_close", SCRIPT.pony.yp_close, { bub: bubP });
  await speak(PONY_C, "yp_slow", SCRIPT.pony.yp_slow, { bub: bubP });
  await whisper(`ys_${s.id}_${j}`, s.mihon[j]);
  r = await listen(s.keys[j], 8000);
  if (r === "ok") { await praise(); return { first: false, ok: true }; }
  bubP.classList.remove("on"); joy(S_HERO); await speak(PONY_C, "yp_tried", SCRIPT.pony.yp_tried, { bub: bubP });
  return { first: false, ok: false };
}
let lvUpNow = false;
async function heroScene(s) {
  const lv = LV;
  openScene("shima", s.who, s.place, s.id); await sleep(700);
  wave(S_ANI); await speak(S_ANI, "ya_" + s.id, s.ask, { bub: bubA, keep: true });
  if (!maneSaid) { maneSaid = true; await speak(PONY_C, "yp_mane", SCRIPT.pony.yp_mane, { bub: bubP }); }
  const r1 = await tryOne(s, Math.min(lv, 3) - 1);
  let first = r1.first, anyOk = r1.ok;
  if (lv >= 4) { // 2おうふくめ
    bubA.classList.remove("on"); await sleep(200);
    S_ANI.headRot.t = -8; await speak(S_ANI, "yb_" + s.id, s.ask2, { bub: bubA, keep: true }); S_ANI.headRot.t = 0;
    const r2 = await tryOne(s, 3); first = first && r2.first; anyOk = anyOk || r2.ok;
  }
  bubA.classList.remove("on");
  (SPECIAL[s.who] || joy)(S_ANI); if (s.who === "doshin") { S_ANI.lean.t = 0; S_ANI.headRot.t = 0; }
  await speak(S_ANI, "yr_" + s.id, s.reply, { bub: bubA });
  // レベルの きろく
  if (first) { STREAK++; if (STREAK >= 2 && LV < 4) { LV++; STREAK = 0; lvUpNow = true; } else if (LV >= 4) STREAK = 0; }
  else { STREAK = 0; if (!anyOk && LV > 1) LV--; }
  saveLv(); showLv();
  await sleep(200); closeScene(); await sleep(450);
  if (lvUpNow) { lvUpNow = false; await levelUp(); }
}
async function gaoScene(s) {
  const partner = s.gwho, other = partner !== s.who; openScene("gao", partner, s.place, s.id); await sleep(700);
  wave(S_ANI); await speak(S_ANI, (other ? "yga_" : "ya_") + s.id, s.ask, { bub: bubA, keep: true });
  S_HERO.headRot.t = -6; await speak(S_HERO, "yg_" + s.id, s.gans, { bub: bubP, hero: true }); S_HERO.headRot.t = 0;
  bubA.classList.remove("on");
  (SPECIAL[partner] || joy)(S_ANI); if (partner === "doshin") { S_ANI.lean.t = 0; S_ANI.headRot.t = 0; }
  await speak(S_ANI, (other ? "ygr_" : "yr_") + s.id, s.reply, { bub: bubA });
  await sleep(200); closeScene(); await sleep(450);
}
async function levelUp() {
  camWho = "hero"; const p = piece.hero;
  fireworks(p.x.v, p.y.v - 120, 5); [p.c, scoreHero].forEach(c => SPECIAL.shima(c));
  const s = lvStars[LV - 1]; let t0 = performance.now();
  const pulse = now => { const k = Math.min(1, (now - t0) / 1200); s.setAttribute("transform", `translate(${214 + (LV - 1) * 50} 66) scale(${1 + Math.sin(k * Math.PI) * .7}) translate(${-(214 + (LV - 1) * 50)} -66)`); if (k < 1) requestAnimationFrame(pulse); else s.removeAttribute("transform"); };
  requestAnimationFrame(pulse);
  await say("yp_lvup");
}

/* ---------- すすむ ---------- */
async function hop(who, id) {
  const p = piece[who], n = N[id];
  P[who].node = id;
  p.x.t = n.x + pieceOffset(who); p.y.t = n.y; jump(p.c, .55);
  if (n.x < p.x.v - 4) p.c.face = -1; else if (n.x > p.x.v + 4) p.c.face = 1;
  blip(520 + 30 * (12 - DIST[id]), 760, .05, "triangle", .06);
  await sleep(who === "gao" ? 260 : 380);
  const o = who === "hero" ? "gao" : "hero"; piece[o].x.t = N[P[o].node].x + pieceOffset(o); piece[who].x.t = n.x + pieceOffset(who);
  showProgress();
}
const pickG = {};
function drawPick() {
  gPick.innerHTML = "";
  [["A1", "a"], ["B1", "b"]].forEach(([id, k]) => {
    const n = N[id], g = el("g", { style: "cursor:pointer" }, gPick); pickG[k] = g;
    el("circle", { cx: n.x, cy: n.y, r: 70, fill: "#FFFFFF", opacity: .6, stroke: "#FF6F91", "stroke-width": 10, "stroke-dasharray": "22 14", class: "pk" }, g);
    LANE_ICON[STAGE][k === "a" ? 0 : 1](g, n.x, n.y, 1.4);
  });
}
async function chooseBranch(who) {
  if (who === "gao") { await sleep(500); return Math.random() < .5 ? "a" : "b"; }
  camWho = "hero"; drawPick(); gPick.style.display = "";
  const said = say("yp_branch_" + STAGE), cfg = SCRIPT.stages[STAGE];
  const pick = await new Promise(res => {
    let done = false; const fin = c => { if (done) return; done = true; h && h.stop(); listenRing.setAttribute("opacity", 0); res(c); };
    pickG.a.addEventListener("pointerdown", () => { audio(); fin("a"); }); pickG.b.addEventListener("pointerdown", () => { audio(); fin("b"); });
    let h = null;
    said.then(() => {
      if (done) return;
      if (AUTO || DEMO) { later(600, () => fin(Math.random() < .5 ? "a" : "b")); return; }
      if (!srUsable) return;
      const loop = () => { if (done) return; h = hear(ts => { for (const t of ts) { if (hasG(t, cfg.a)) return fin("a"); if (hasG(t, cfg.b)) return fin("b"); } }, 9000); h.done.then(() => { if (!done) later(300, loop); }); };
      loop();
    });
  });
  gPick.style.display = "none";
  await said; await say((pick === "a" ? "yp_la_" : "yp_lb_") + STAGE);
  return pick;
}
async function move(who, steps) {
  camWho = who; camAll = false;
  for (let k = 0; k < steps; k++) {
    const cur = N[P[who].node]; if (!cur.next.length) break;
    let nx = cur.next[0];
    if (cur.next.length > 1) nx = (await chooseBranch(who)) === "a" ? "A1" : "B1";
    await hop(who, nx);
    const n = N[nx];
    if (n.t === "goal") return;
    if (n.t === "stop") { if (k < steps - 1) { blip(880, 440, .2, "square", .06); await say("yp_tomare"); } return; }
  }
}

/* ---------- マスの できごと ---------- */
const used = new Set();
function pickScene(kind) {
  const all = SCRIPT.scenes.filter(s => s.kind === kind && s.stage === STAGE);
  let pool = all.filter(s => !used.has(s.id));
  if (!pool.length) { all.forEach(s => used.delete(s.id)); pool = all; }
  const s = pool[Math.floor(Math.random() * pool.length)]; used.add(s.id); return s;
}
const sceneById = id => SCRIPT.scenes.find(s => s.id === id);
async function talk(who, s) { if (who === "hero") await heroScene(s); else await gaoScene(s); }
async function landing(who) {
  const n = N[P[who].node];
  if (n.t === "n" || n.t === "a" || n.t === "b") return talk(who, pickScene(n.t));
  if (n.t === "stop") { blip(880, 440, .2, "square", .06); return talk(who, sceneById(n.scene)); }
  if (n.t === "star") { await say("yp_star"); if (who === "gao") gaoSay("yg_star"); jump(piece[who].c, .8); await hop(who, n.next[0]); }
}

/* ---------- うんの ちょうせい（ないしょ）：ことばすごろく と おなじ 考え方。
   がおが まえに いる ときは がおの サイコロを 小さめに。まえの ゲームで まけた ときは もっと つよめる。
   まるシマが おおきく おくれた ときは まるシマの サイコロを すこし 大きめに。 ---------- */
const LOST = store.get("youji-lost", "0") === "1";
const BIAS = LOST ? .85 : .6;
const d6 = () => Math.floor(Math.random() * 6) + 1;
function heroRoll() { const gap = DIST[P.hero.node] - DIST[P.gao.node]; return gap >= 4 && Math.random() < .6 ? Math.max(d6(), d6()) : d6(); }
function gaoRoll() { const ahead = DIST[P.gao.node] <= DIST[P.hero.node]; let g = d6(); if (ahead && Math.random() < BIAS) g = Math.min(g, d6()); return g; }

/* ---------- ゲームの ながれ ---------- */
async function turn(who) {
  setTurn(who); camWho = who; camAll = false;
  let r;
  if (who === "hero") { await say("yp_you"); await waitRoll(); r = await rollTo(heroRoll()); }
  else { await say("yp_gao"); await gaoSay(Math.random() < .5 ? "yg_turn1" : "yg_turn2"); await sleep(400); r = await rollTo(gaoRoll()); }
  await say("yn" + r);
  await move(who, r);
  if (N[P[who].node].t === "goal") return true;
  await landing(who);
  return false;
}
async function finish(who) {
  camWho = who;
  await talk(who, sceneById("omukae"));
  setTurn(null); camAll = true; await sleep(700);
  store.set("youji-lost", who === "gao" ? "1" : "0");
  if (who === "hero") { fireworks(N[12].x, N[12].y - 80, 10); [piece.hero.c, scoreHero].forEach(c => later(0, () => SPECIAL.shima(c))); await say("yp_goal_you"); await gaoSay("yg_lose"); }
  else { SPECIAL.gao(piece.gao.c); await gaoSay("yg_win"); joy(piece.hero.c); await say("yp_goal_gao"); }
  document.getElementById("again").classList.add("on");
}
const WCOL = ["#FF6F91", "#FFB347", "#FFD25E", "#8BD46E", "#6FC3F2", "#B68CF0"];
function fireworks(x, y, n) {
  for (let i = 0; i < n; i++) later(i * 260, () => {
    const cx = x + (Math.random() - .5) * 600, cy = y + (Math.random() - .5) * 400, col = WCOL[i % 6], g = el("g", {}, gFx), parts = [];
    for (let j = 0; j < 14; j++) { const a = j / 14 * Math.PI * 2; parts.push([a, el("circle", { r: 9, fill: col, ...S6(3) }, g)]); }
    blip(300, 1200, .25, "triangle", .07);
    const t0 = performance.now(); const step = now => { const k = Math.max(0, Math.min(1, (now - t0) / 1100)); parts.forEach(([a, c]) => { c.setAttribute("cx", cx + Math.cos(a) * 160 * Math.sqrt(k)); c.setAttribute("cy", cy + Math.sin(a) * 160 * Math.sqrt(k) + k * k * 60); }); g.setAttribute("opacity", 1 - k * k); if (k < 1) requestAnimationFrame(step); else g.remove(); };
    requestAnimationFrame(step);
  });
}

/* ---------- まいフレーム ---------- */
let last = performance.now();
function frame(now) {
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  ["hero", "gao"].forEach(w => { const p = piece[w]; p.x.step(dt); p.y.step(dt); place(p.c, p.x.v, p.y.v + 40, PS); });
  camUpdate(dt); lipSync();
  dieAnim.r.step(dt); dieAnim.s.step(dt); dieAnim.y.step(dt);
  dieG.setAttribute("transform", `translate(0 ${dieAnim.y.v.toFixed(1)}) rotate(${dieAnim.r.v.toFixed(1)} ${DX} ${DY}) translate(${DX} ${DY}) scale(${dieAnim.s.v.toFixed(3)}) translate(${-DX} ${-DY})`);
  hintRing.setAttribute("stroke-dashoffset", (now / 20) % 88);
  gPick.querySelectorAll(".pk").forEach(c => c.setAttribute("stroke-dashoffset", (now / 20) % 72));
  CH.forEach(c => {
    if (c.walkT > 0) c.walkT -= dt;
    try { drawChar(c, dt, c.walkT > 0); } catch (e) { }
    if (c.face === -1) { const tr = c.root.getAttribute("transform") || ""; const mx = c.x + 200 * c.s; c.root.setAttribute("transform", `translate(${(2 * mx).toFixed(1)} 0) scale(-1 1) ${tr}`); }
  });
  requestAnimationFrame(frame);
}
buildBoard(store.get("youji-stage", "youchien") in SCRIPT.stages ? store.get("youji-stage", "youchien") : "youchien");
showLv(); showProgress(); camSize(); requestAnimationFrame(frame);

/* ---------- はじめ ---------- */
const ALLKEYS = [...Object.keys(SCRIPT.pony).filter(k => !/_(youchien|ouchi|kouen|odekake)$/.test(k)), ...Object.keys(SCRIPT.gao)];
const stageKeys = st => { const ks = ["yp_intro_", "yp_branch_", "yp_la_", "yp_lb_"].map(p => p + st); SCRIPT.scenes.filter(s => s.stage === st).forEach(s => { ["ya_", "yb_", "yr_", "yg_"].forEach(p => ks.push(p + s.id)); if (s.gwho !== s.who) ks.push("yga_" + s.id, "ygr_" + s.id); s.mihon.forEach((_, j) => ks.push(`ym_${s.id}_${j}`)); }); return ks; };
let busy = false;
async function begin(stage) {
  if (busy) return; busy = true;
  audio(); micOpen(); store.set("youji-stage", stage);
  buildBoard(stage);
  await say("yp_st_" + stage);
  document.getElementById("start").style.display = "none";
  ALLKEYS.forEach(loadAudio); stageKeys(stage).forEach(loadAudio);
  camAll = true; await sleep(600);
  await say("yp_intro_" + stage);
  SPECIAL.gao(piece.gao.c); await gaoSay("yg_intro");
  await say("yp_rule");
  await sleep(300);
  for (let guard = 0; guard < 80; guard++) {
    if (await turn("hero")) return finish("hero");
    if (await turn("gao")) return finish("gao");
  }
}
// メニュー：4つの ステージ（絵で えらぶ。おとな むけに 字も そえる）
const MENU = [["youchien", "ようちえん", (g) => kinder(g, 150, 230, .62)], ["ouchi", "おうち", (g) => bigHouse(g, 150, 250, .62)],
  ["kouen", "こうえん", (g) => { swing(g, 110, 250, .6); tree(g, 230, 250, .7); }], ["odekake", "おでかけ", (g) => { train(g, 150, 200, .38); iconCart(g, 150, 250, 1.3); }]];
const menuBox = document.getElementById("stages");
MENU.forEach(([id, label, draw]) => {
  const b = document.createElement("button"); b.className = "stage";
  const sv = document.createElementNS(NS, "svg"); sv.setAttribute("viewBox", "0 0 300 280"); draw(sv);
  const t = document.createElement("span"); t.textContent = label;
  b.appendChild(sv); b.appendChild(t); menuBox.appendChild(b);
  b.addEventListener("click", () => begin(id));
});
if (Q.get("st") && SCRIPT.stages[Q.get("st")]) later(300, () => begin(Q.get("st")));
let menuSaid = false;
document.getElementById("start").addEventListener("pointerdown", () => { audio(); if (!menuSaid) { menuSaid = true; say("yp_menu"); } });
document.getElementById("againBtn").addEventListener("click", () => { location.href = location.pathname + (AUTO ? "?auto&demo" + (FAST ? "&fast" : "") : ""); });
// おとなの かたへ：レベルを はじめに もどす（はじめの 画面の ちいさい ボタン）
document.getElementById("reset").addEventListener("click", e => { e.stopPropagation(); if (confirm("レベルを 1に もどしますか？")) { LV = 1; STREAK = 0; saveLv(); showLv(); } });
gPick.style.display = "none";
window.__youji = { P, N, piece, DIST, get LV() { return LV; } };
