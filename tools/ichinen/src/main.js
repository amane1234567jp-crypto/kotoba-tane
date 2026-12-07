/* ================= まるシマの いちねんせい（1がっき・しさく） =================
   人生ゲームの ような ルーレットで すすむ すごろく。ライバルは がお。
   ・おはなしマス：場面に こたえると メダル 1こ（ぽにーが かならず 見本を まるごと いう）
   ・ラッキー／ざんねん／ボーナスルーレット：うんで メダルが ふえたり へったり
   ・とまれマス：とおりかかったら かならず とまって 大事な 場面
   ・わかれみち：うんどうじょう か としょしつ を じぶんで えらぶ（こえ でも タッチ でも）
   ・さきに ゴールした ほうに メダル 3こ。メダルが おおい ほうが かち。 */
const Q = new URLSearchParams(location.search);
const AUTO = Q.has("auto");   // テスト用：聞きとりを 自動で「いえた」に する
const DEMO = Q.has("demo");   // テスト用：まるシマの ルーレットも 自動で まわす
const FAST = Q.has("fast");   // テスト用：まちじかんを みじかく
const sleep = ms => new Promise(r => setTimeout(r, FAST ? ms / 6 : ms));

/* ---------- 盤の マス（x, y は 盤の 座標 1000×1400） ----------
   t: start・n（おはなし）・a（うんどうじょうの おはなし）・b（としょしつの おはなし）・good・bad・bonus・stop・goal */
const NODES = [
  { id: 0, x: 120, y: 1290, t: "start" },
  { id: 1, x: 290, y: 1300, t: "n" },
  { id: 2, x: 460, y: 1305, t: "good" },
  { id: 3, x: 630, y: 1300, t: "n" },
  { id: 4, x: 800, y: 1285, t: "n" },
  { id: 5, x: 885, y: 1135, t: "stop", scene: "tanken" },
  { id: 6, x: 770, y: 1005, t: "n" },
  { id: 7, x: 600, y: 990, t: "bad" },
  { id: 8, x: 430, y: 985, t: "n", next: ["A1", "B1"] },
  { id: "A1", x: 250, y: 905, t: "a" },
  { id: "A2", x: 160, y: 770, t: "good" },
  { id: "A3", x: 190, y: 630, t: "a", next: [9] },
  { id: "B1", x: 470, y: 850, t: "b" },
  { id: "B2", x: 520, y: 715, t: "bonus" },
  { id: "B3", x: 460, y: 585, t: "b", next: [9] },
  { id: 9, x: 310, y: 500, t: "n" },
  { id: 10, x: 480, y: 445, t: "good" },
  { id: 11, x: 660, y: 445, t: "stop", scene: "ensoku" },
  { id: 12, x: 835, y: 470, t: "n" },
  { id: 13, x: 900, y: 330, t: "bad" },
  { id: 14, x: 770, y: 235, t: "n" },
  { id: 15, x: 600, y: 225, t: "bonus" },
  { id: 16, x: 430, y: 235, t: "n" },
  { id: 17, x: 255, y: 265, t: "stop", scene: "kaerimichi" },
  { id: 18, x: 110, y: 170, t: "good" },
  { id: 19, x: 255, y: 80, t: "n" },
  { id: 20, x: 470, y: 90, t: "goal", scene: "natsu" },
];
const N = {}; NODES.forEach(n => N[n.id] = n);
NODES.forEach((n, i) => { if (!n.next) { const nx = NODES[i + 1]; n.next = nx && n.t !== "goal" ? [nx.id] : []; } });
N[8].next = ["A1", "B1"]; N["A1"].next = ["A2"]; N["A2"].next = ["A3"]; N["B1"].next = ["B2"]; N["B2"].next = ["B3"];

/* ---------- 盤の 絵 ---------- */
const board = document.getElementById("board");
const S6 = (w = 6) => ({ stroke: INK, "stroke-width": w, "stroke-linejoin": "round", "stroke-linecap": "round" });
(function boardDefs() {
  const g = el("linearGradient", { id: "grassG", x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
  el("stop", { offset: 0, "stop-color": "#C8E57E" }, g); el("stop", { offset: .45, "stop-color": "#A6D98A" }, g); el("stop", { offset: 1, "stop-color": "#F4C6D4" }, g);
})();
const gBg = el("g", {}, board), gRoad = el("g", {}, board), gDecor = el("g", {}, board), gSq = el("g", {}, board), gPick = el("g", {}, board), gPieces = el("g", {}, board), gFx = el("g", {}, board);
el("rect", { x: -400, y: -400, width: 1800, height: 2200, fill: "url(#grassG)" }, gBg);
// はなびら（はる）と ひまわり（なつ）の ちらし もよう
(function sprinkle() {
  const R = (n => () => (n = (n * 9301 + 49297) % 233280) / 233280)(7);
  for (let i = 0; i < 70; i++) {
    const x = R() * 1100 - 50, y = R() * 1500 - 50;
    if (NODES.some(n => Math.hypot(n.x - x, n.y - y) < 90)) continue;
    if (y > 700) el("ellipse", { cx: x, cy: y, rx: 9, ry: 6, fill: "#FFB7C9", transform: `rotate(${R() * 180} ${x} ${y})`, opacity: .8 }, gBg);
    else el("circle", { cx: x, cy: y, r: 4 + R() * 4, fill: R() < .5 ? "#FFFFFF" : "#FFE27A", opacity: .7 }, gBg);
  }
})();
// みち
function roadSeg(a, b) {
  el("line", { x1: a.x, y1: a.y, x2: b.x, y2: b.y, stroke: INK, "stroke-width": 64, "stroke-linecap": "round" }, gRoad);
}
function roadTop(a, b, col) { el("line", { x1: a.x, y1: a.y, x2: b.x, y2: b.y, stroke: col, "stroke-width": 50, "stroke-linecap": "round" }, gRoad); }
const segs = []; NODES.forEach(n => n.next.forEach(m => segs.push([n, N[m]])));
segs.forEach(([a, b]) => roadSeg(a, b));
segs.forEach(([a, b]) => roadTop(a, b, String(a.id).startsWith("A") || b.id === "A1" ? "#E9C99A" : String(a.id).startsWith("B") || b.id === "B1" ? "#F3D9B0" : "#F6E2B3"));
// みちの 白い てんせん
segs.forEach(([a, b]) => el("line", { x1: a.x, y1: a.y, x2: b.x, y2: b.y, stroke: "#FFFFFF", "stroke-width": 6, "stroke-dasharray": "4 22", "stroke-linecap": "round", opacity: .9 }, gRoad));

/* --- かざり：こうしゃ・さくら・ひまわり・おひさま・くも --- */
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
school(gDecor, 760, 860, 1.0);
sakura(gDecor, 160, 1150, 1.05); sakura(gDecor, 950, 1360, .8); sakura(gDecor, 640, 1170, .75);
ball(gDecor, 80, 900, 1.15); el("path", { d: "M40 600 V700 M40 600 H130 V700", fill: "none", ...S6(7) }, gDecor); // サッカーゴール
book(gDecor, 640, 600, 1.1, "#6FA8FF"); book(gDecor, 600, 640, .8, "#FF8FA3");
cloud(gDecor, 880, 620, .9); cloud(gDecor, 110, 420, .8);
himawari(gDecor, 660, 60, 1); himawari(gDecor, 760, 80, .9); himawari(gDecor, 860, 55, 1.05);
sunSign(gDecor, 920, 170, .8);
// うみ（なつやすみの ゴールの そば）
el("path", { d: "M560 135 Q600 120 640 135 T720 135 T800 135 T880 135 T960 135 V180 H560 Z", fill: "#7FD0F2", ...S6(5) }, gDecor);

/* --- マスの 絵 --- */
function iconBubble(g, x, y) { el("path", { d: `M${x - 26} ${y - 18} h52 a10 10 0 0 1 10 10 v24 a10 10 0 0 1 -10 10 h-30 l-14 12 l2 -12 h-10 a10 10 0 0 1 -10 -10 v-24 a10 10 0 0 1 10 -10 z`, fill: "#FF8FA3", ...S6(4) }, g); [-14, 0, 14].forEach(dx => el("circle", { cx: x + dx, cy: y - 2, r: 4.5, fill: "#FFFFFF" }, g)); }
function starPath(x, y, R, r) { let d = ""; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r : R; d += (i ? "L" : "M") + (x + Math.cos(a) * rr).toFixed(1) + " " + (y + Math.sin(a) * rr).toFixed(1); } return d + "Z"; }
function iconStar(g, x, y, k = 1) { el("path", { d: starPath(x, y, 30 * k, 13 * k), fill: "#FFD25E", ...S6(4) }, g); }
function iconDrop(g, x, y) { el("path", { d: `M${x} ${y - 30} Q${x + 26} ${y} ${x + 22} ${y + 12} A22 22 0 0 1 ${x - 22} ${y + 12} Q${x - 26} ${y} ${x} ${y - 30} Z`, fill: "#7FC8F8", ...S6(4) }, g); el("path", { d: `M${x - 9} ${y + 6} q0 10 9 13`, fill: "none", stroke: "#fff", "stroke-width": 4, "stroke-linecap": "round" }, g); }
const WCOL = ["#FF6F91", "#FFB347", "#FFD25E", "#8BD46E", "#6FC3F2", "#B68CF0"];
function iconWheel(g, x, y, r = 28) {
  for (let i = 0; i < 6; i++) { const a0 = (i * 60 - 30) * Math.PI / 180, a1 = (i * 60 + 30) * Math.PI / 180; el("path", { d: `M${x} ${y} L${x + Math.sin(a0) * r} ${y - Math.cos(a0) * r} A${r} ${r} 0 0 1 ${x + Math.sin(a1) * r} ${y - Math.cos(a1) * r} Z`, fill: WCOL[i] }, g); }
  el("circle", { cx: x, cy: y, r, fill: "none", ...S6(4) }, g); el("circle", { cx: x, cy: y, r: 6, fill: "#fff", ...S6(3) }, g);
}
const SQ_FILL = { start: "#FFFFFF", n: "#FFFFFF", a: "#FFF0D2", b: "#E4F0FF", good: "#FFF6C2", bad: "#DDF1FF", bonus: "#F1E4FF", stop: "#FF6B6B", goal: "#FFE27A" };
const sqG = {};
NODES.forEach(n => {
  const g = el("g", {}, gSq); sqG[n.id] = g;
  const R = n.t === "goal" ? 70 : n.t === "stop" ? 60 : 50;
  el("circle", { cx: n.x, cy: n.y + 7, r: R, fill: "#00000022" }, g);
  el("circle", { cx: n.x, cy: n.y, r: R, fill: SQ_FILL[n.t], ...S6(6) }, g);
  if (n.t === "stop") { el("circle", { cx: n.x, cy: n.y, r: R - 9, fill: "none", stroke: "#FFFFFF", "stroke-width": 5, "stroke-dasharray": "10 8" }, g);
    ({ tanken: () => school(g, n.x, n.y + 26, .26), ensoku: () => bag(g, n.x, n.y + 4, .75), kaerimichi: () => house(g, n.x, n.y + 14, .8) })[n.scene](); }
  else if (n.t === "n" || n.t === "a" || n.t === "b") iconBubble(g, n.x, n.y);
  else if (n.t === "good") iconStar(g, n.x, n.y);
  else if (n.t === "bad") iconDrop(g, n.x, n.y);
  else if (n.t === "bonus") iconWheel(g, n.x, n.y);
  else if (n.t === "start") { sakura(g, n.x, n.y + 18, .42); }
  else if (n.t === "goal") { himawari(g, n.x - 24, n.y - 10, .8); sunSign(g, n.x + 26, n.y + 8, .38); }
  if (n.t === "a") ball(g, n.x + 34, n.y - 34, .45);
  if (n.t === "b") book(g, n.x + 36, n.y - 34, .38);
});

/* ---------- ルーレット ---------- */
const wsvg = document.getElementById("wheel");
const WX = 200, WY = 222, WR = 172;
el("circle", { cx: WX, cy: WY + 8, r: WR + 14, fill: "#00000022" }, wsvg);
el("circle", { cx: WX, cy: WY, r: WR + 14, fill: "#FFFFFF", ...S6(7) }, wsvg);
const wheelG = el("g", {}, wsvg);
for (let i = 0; i < 6; i++) {
  const a0 = (i * 60 - 30) * Math.PI / 180, a1 = (i * 60 + 30) * Math.PI / 180, p = a => `${WX + Math.sin(a) * WR} ${WY - Math.cos(a) * WR}`;
  el("path", { d: `M${WX} ${WY} L${p(a0)} A${WR} ${WR} 0 0 1 ${p(a1)} Z`, fill: WCOL[i], ...S6(5) }, wheelG);
  const am = i * 60 * Math.PI / 180, tx = WX + Math.sin(am) * WR * .66, ty = WY - Math.cos(am) * WR * .66;
  const t = el("text", { x: tx, y: ty + 22, "text-anchor": "middle", "font-size": 64, "font-family": "Mochiy Pop One, sans-serif", fill: "#FFFFFF", stroke: INK, "stroke-width": 9, "paint-order": "stroke", transform: `rotate(${i * 60} ${tx} ${ty})` }, wheelG);
  t.textContent = String(i + 1);
  if (i === 5) el("path", { d: `M${tx - 20} ${ty + 36} H${tx + 20}`, stroke: INK, "stroke-width": 14, "stroke-linecap": "round", transform: `rotate(${i * 60} ${tx} ${ty})` }, wheelG), el("path", { d: `M${tx - 20} ${ty + 36} H${tx + 20}`, stroke: "#FFFFFF", "stroke-width": 6, "stroke-linecap": "round", transform: `rotate(${i * 60} ${tx} ${ty})` }, wheelG);
}
// ふちの くぎ（カラカラ）
for (let i = 0; i < 6; i++) { const a = (i * 60 + 30) * Math.PI / 180; el("circle", { cx: WX + Math.sin(a) * (WR - 2), cy: WY - Math.cos(a) * (WR - 2), r: 8, fill: "#FFE27A", ...S6(3) }, wheelG); }
el("circle", { cx: WX, cy: WY, r: 44, fill: "#FFFFFF", ...S6(6) }, wsvg);
const hubT = el("text", { x: WX, y: WY + 18, "text-anchor": "middle", "font-size": 50, "font-family": "Mochiy Pop One, sans-serif", fill: INK }, wsvg);
const pointerG = el("g", {}, wsvg);
el("path", { d: `M${WX - 26} 18 L${WX + 26} 18 L${WX} 72 Z`, fill: "#FF4D6D", ...S6(6) }, pointerG);
const hintRing = el("circle", { cx: WX, cy: WY, r: WR + 22, fill: "none", stroke: "#FF6F91", "stroke-width": 10, "stroke-dasharray": "26 18", opacity: 0 }, wsvg);
let wheelRot = 0, wheelWait = null, spinning = false;
const sectorAt = R => ((Math.round(((-R % 360) + 360) % 360 / 60)) % 6);
function setWheel(R) { wheelRot = R; wheelG.setAttribute("transform", `rotate(${R.toFixed(2)} ${WX} ${WY})`); }
function tick() { blip(1400, 900, .03, "square", .05); pointerKick = 1; }
let pointerKick = 0;
async function spinTo(n, power = 1) {
  spinning = true; hubT.textContent = "";
  const want = (n - 1) * 60 + (Math.random() * 30 - 15);
  const Rmod = ((360 - want) % 360 + 360) % 360, cur = ((wheelRot % 360) + 360) % 360;
  const delta = (Rmod - cur + 360) % 360, R0 = wheelRot, R1 = wheelRot + 360 * Math.round(3 + 2 * power) + delta;
  const dur = (2600 + 900 * power) / (FAST ? 4 : 1); const t0 = performance.now();
  let lastS = Math.floor((R0 + 30) / 60);
  await new Promise(res => {
    const step = now => {
      const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3.2);
      setWheel(R0 + (R1 - R0) * e);
      const s = Math.floor((wheelRot + 30) / 60); if (s !== lastS) { lastS = s; tick(); }
      if (k < 1) requestAnimationFrame(step); else res();
    };
    requestAnimationFrame(step);
  });
  hubT.textContent = String(sectorAt(wheelRot) + 1); blip(700, 1100, .12, "triangle", .1);
  spinning = false;
  return sectorAt(wheelRot) + 1;
}
// まるシマの ばん：ルーレットを はじく か タップ
let flick = null;
wsvg.addEventListener("pointerdown", e => { audio(); if (!wheelWait) return; flick = { t: performance.now(), y: e.clientY, x: e.clientX }; try { wsvg.setPointerCapture(e.pointerId); } catch (_) { } });
wsvg.addEventListener("pointerup", e => {
  if (!wheelWait || !flick) return;
  const dt = Math.max(30, performance.now() - flick.t), d = Math.hypot(e.clientX - flick.x, e.clientY - flick.y);
  const power = Math.min(1.6, Math.max(.6, d / dt * 1.2)); flick = null;
  const w = wheelWait; wheelWait = null; w(power);
});
function waitSpin() { hintRing.setAttribute("opacity", 1); return new Promise(r => { wheelWait = p => { hintRing.setAttribute("opacity", 0); r(p); }; if (DEMO) later(FAST ? 150 : 900, () => wheelWait && wheelWait(1)); }); }

/* ---------- メダルの 表 ---------- */
const ssvg = document.getElementById("score");
const P = { // プレーヤー
  hero: { kind: "shima", name: "まるシマ", node: 0, medals: 0, lane: null },
  gao: { kind: "gao", name: "がお", node: 0, medals: 0, lane: null },
};
function medalIcon(g, x, y, k = 1) {
  el("path", { d: `M${x - 16 * k} ${y - 40 * k} L${x - 6 * k} ${y - 8 * k} M${x + 16 * k} ${y - 40 * k} L${x + 6 * k} ${y - 8 * k}`, stroke: "#FF6F91", "stroke-width": 12 * k, "stroke-linecap": "round" }, g);
  el("circle", { cx: x, cy: y + 8 * k, r: 26 * k, fill: "#FFC93C", ...S6(5 * k) }, g);
  el("path", { d: starPath(x, y + 8 * k, 14 * k, 6 * k), fill: "#FFF3B0" }, g);
}
const rows = {};
[["hero", 30], ["gao", 210]].forEach(([who, y]) => {
  const g = el("g", {}, ssvg);
  const box = el("rect", { x: 8, y, width: 404, height: 160, rx: 34, fill: "#FFFFFF", ...S6(6) }, g);
  const face = el("g", {}, g);
  medalIcon(g, 238, y + 72, 1.2);
  const cnt = el("text", { x: 300, y: y + 112, "font-size": 82, "font-family": "Mochiy Pop One, sans-serif", fill: INK }, g); cnt.textContent = "0";
  rows[who] = { g, box, face, cnt, y, bump: 0 };
});
function setTurn(who) { Object.entries(rows).forEach(([k, r]) => { r.box.setAttribute("fill", k === who ? "#FFE7A8" : "#FFFFFF"); r.box.setAttribute("stroke-width", k === who ? 9 : 6); }); }
function showMedals() { Object.entries(rows).forEach(([k, r]) => { r.cnt.textContent = String(P[k].medals); }); }

/* ---------- キャラ ---------- */
const CH = [];
function makeIn(kind, parent, x, base, s) { const c = makeChar(kind); parent.appendChild(c.root); place(c, x, base, s); c.walk = false; CH.push(c); return c; }
const PS = .24; // 盤の 上の コマの 大きさ
const piece = {};
["gao", "hero"].forEach(who => {
  const n = N[0], c = makeIn(P[who].kind, gPieces, n.x, n.y + 40, PS);
  piece[who] = { c, x: new Spring(n.x, 240, 24), y: new Spring(n.y, 240, 24) };
});
// メダルの 表の かお（ちいさい キャラ）
const scoreHero = makeIn("shima", rows.hero.face, 110, rows.hero.y + 150, .32), scoreGao = makeIn("gao", rows.gao.face, 110, rows.gao.y + 150, .3);
scoreHero.noFlip = scoreGao.noFlip = true;
function pieceOffset(who) { const same = P.hero.node === P.gao.node; return same ? (who === "hero" ? -24 : 24) : 0; }

/* ---------- カメラ（盤を うごく コマに あわせる） ---------- */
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
  if (camAll) { tx = 500; ty = 700; }
  else { const p = piece[camWho]; tx = p.x.v; ty = p.y.v - 60; }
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
    await new Promise(res => {
      const s = ctx.createBufferSource(); s.buffer = buf; s.connect(analyser); s.onended = res; s.start();
      setTimeout(res, buf.duration * 1000 + 800);
    });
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

/* ---------- マイク（ことばのたね と おなじ：さいしょに あけて あけっぱなし。iPhone で 音が とぎれないように） ---------- */
const MIC = { stream: null };
async function micOpen() {
  if (MIC.stream || !(window.SpeechRecognition || window.webkitSpeechRecognition) || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return;
  try {
    if (navigator.audioSession) navigator.audioSession.type = "play-and-record";
    MIC.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true } });
  } catch (e) { MIC.stream = null; try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (x) { } }
}

/* ---------- 聞きとり（ことばのたね と おなじ ゆるさ。ひつような ことばが そろったら すぐ 正解） ---------- */
const SRC = window.SpeechRecognition || window.webkitSpeechRecognition;
let srUsable = !!SRC;
const kata2hira = s => s.replace(/[ァ-ヶ]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0x60));
const norm = s => kata2hira(s).replace(/[\s、。！？!?,.・「」]/g, "");
function fuzzyIn(t, v) { const m = v.length; if (m < 5 || !t) return false; let prev = new Array(m + 1).fill(0).map((_, j) => j);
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
    const need = groups.length >= 4 ? groups.length - 2 : groups.length >= 2 ? groups.length - 1 : 1;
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

/* ---------- 会話の 場面（背景は 場所ごと） ---------- */
const scene = document.getElementById("scene"), ss = document.getElementById("sceneSvg");
const bgG = el("g", {}, ss);
function floor(col = "#E8C79A") { el("rect", { x: 0, y: 860, width: 1600, height: 140, fill: col }, bgG); el("path", { d: "M0 860 H1600", ...S6(6) }, bgG); }
const BG = {
  kyoushitsu() {
    el("rect", { x: 0, y: 0, width: 1600, height: 1000, fill: "#FFF3DC" }, bgG);
    el("rect", { x: 420, y: 120, width: 760, height: 360, rx: 16, fill: "#2F6B4F", stroke: "#9A6B43", "stroke-width": 22 }, bgG);
    el("path", { d: "M480 220 q40 -30 80 0 t80 0 M480 300 h180 M760 240 l40 40 l60 -80", fill: "none", stroke: "#FFFFFF", "stroke-width": 8, "stroke-linecap": "round", opacity: .8 }, bgG);
    el("rect", { x: 420, y: 482, width: 760, height: 16, fill: "#9A6B43" }, bgG);
    [[90, 150], [1260, 150]].forEach(([x, y]) => { el("rect", { x, y, width: 250, height: 300, rx: 10, fill: "#BDE3F2", ...S6(7) }, bgG); el("path", { d: `M${x + 125} ${y} V${y + 300} M${x} ${y + 150} H${x + 250}`, ...S6(6) }, bgG); });
    floor("#E8C79A");
    [[300, 800], [1300, 800]].forEach(([x, y]) => { el("rect", { x: x - 110, y, width: 220, height: 26, rx: 6, fill: "#D9A066", ...S6(6) }, bgG); el("path", { d: `M${x - 90} ${y + 26} V${y + 120} M${x + 90} ${y + 26} V${y + 120}`, ...S6(9) }, bgG); });
  },
  rouka() {
    el("rect", { x: 0, y: 0, width: 1600, height: 1000, fill: "#FFF7E8" }, bgG);
    for (let i = 0; i < 4; i++) { const x = 60 + i * 400; el("rect", { x, y: 110, width: 300, height: 260, rx: 10, fill: "#CFEFFF", ...S6(7) }, bgG); el("path", { d: `M${x + 150} 110 V370`, ...S6(6) }, bgG); }
    // げたばこ
    el("rect", { x: 80, y: 470, width: 640, height: 390, fill: "#D9A066", ...S6(7) }, bgG);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) el("rect", { x: 104 + c * 122, y: 494 + r * 122, width: 100, height: 100, rx: 6, fill: "#B07A45", ...S6(4) }, bgG);
    floor("#CFC6B8");
  },
  undou() {
    const g = el("linearGradient", { id: "usky", x1: 0, y1: 0, x2: 0, y2: 1 }, defs); el("stop", { offset: 0, "stop-color": "#9ED8F5" }, g); el("stop", { offset: 1, "stop-color": "#EAF8FF" }, g);
    el("rect", { x: 0, y: 0, width: 1600, height: 1000, fill: "url(#usky)" }, bgG);
    cloud(bgG, 300, 160, 2); cloud(bgG, 1250, 120, 1.6);
    school(bgG, 800, 620, 1.6);
    el("path", { d: "M0 600 H1600 V1000 H0 Z", fill: "#E8C79A", ...S6(6) }, bgG);
    el("ellipse", { cx: 800, cy: 840, rx: 760, ry: 150, fill: "none", stroke: "#FFFFFF", "stroke-width": 12, "stroke-dasharray": "40 26" }, bgG);
    sakura(bgG, 110, 640, 1.6); sakura(bgG, 1500, 640, 1.6);
  },
  tosho() {
    el("rect", { x: 0, y: 0, width: 1600, height: 1000, fill: "#F3ECFF" }, bgG);
    const cols = ["#FF8FA3", "#6FA8FF", "#FFD25E", "#8BD46E", "#B68CF0", "#FFB347"];
    [[40, 500], [1080, 500]].forEach(([x0, w]) => {
      el("rect", { x: x0, y: 100, width: w - 20, height: 760, fill: "#B07A45", ...S6(7) }, bgG);
      for (let r = 0; r < 4; r++) { const y = 130 + r * 180; el("rect", { x: x0 + 20, y, width: w - 60, height: 160, fill: "#8A5A2B" }, bgG);
        for (let k = 0, x = x0 + 26; x < x0 + w - 70; k++) { const bw = 30 + ((k * 37 + r * 11) % 24), bh = 110 + ((k * 23 + r) % 40); el("rect", { x, y: y + 160 - bh, width: bw, height: bh, rx: 4, fill: cols[(k + r) % 6], ...S6(4) }, bgG); x += bw + 4; } }
    });
    el("rect", { x: 620, y: 160, width: 360, height: 260, rx: 10, fill: "#CFEFFF", ...S6(7) }, bgG);
    floor("#D6C2A8");
  },
  ie() {
    el("rect", { x: 0, y: 0, width: 1600, height: 1000, fill: "#FFEEDD" }, bgG);
    el("rect", { x: 0, y: 0, width: 1600, height: 1000, fill: "url(#ieDots)", opacity: .5 }, bgG);
    el("rect", { x: 1120, y: 250, width: 260, height: 610, rx: 10, fill: "#C98A4B", ...S6(7) }, bgG); el("circle", { cx: 1340, cy: 560, r: 14, fill: "#FFD25E", ...S6(4) }, bgG);
    el("rect", { x: 180, y: 150, width: 380, height: 300, rx: 12, fill: "#BDE3F2", ...S6(7) }, bgG); el("path", { d: "M370 150 V450 M180 300 H560", ...S6(6) }, bgG);
    el("rect", { x: 620, y: 140, width: 160, height: 110, rx: 8, fill: "#FFF", ...S6(6) }, bgG); el("path", { d: "M640 230 l40 -50 l30 30 l20 -20 l30 40", fill: "none", stroke: "#8BD46E", "stroke-width": 8 }, bgG);
    floor("#D9A066");
  },
};
(function ieDots() { const p = el("pattern", { id: "ieDots", width: 60, height: 60, patternUnits: "userSpaceOnUse" }, defs); el("circle", { cx: 30, cy: 30, r: 5, fill: "#FFC8A8" }, p); })();
const sceneChars = el("g", {}, ss);
const listenRing = el("ellipse", { cx: 520, cy: 980, rx: 210, ry: 34, fill: "none", stroke: "#FF6F91", "stroke-width": 10, "stroke-dasharray": "22 16", opacity: 0 }, ss);
let S_HERO = null, S_ANI = null, PONY_C = null;
function listenOn(on) { listenRing.setAttribute("opacity", on ? 1 : 0); if (S_HERO) { S_HERO.listening = on; S_HERO.headRot.t = on ? -8 : 0; } }
const SC = { pyon: .8, chu: .62, doshin: 1.0, mii: .8, nobbo: .9, mama: .9, gaomama: .88, kamejii: .8, gao: .82, shima: .78 };
function openScene(heroKind, partner, place) {
  sceneChars.innerHTML = ""; bgG.innerHTML = ""; (BG[place] || BG.kyoushitsu)();
  for (let i = CH.length - 1; i >= 0; i--) if (CH[i].inScene) CH.splice(i, 1);
  const r = scene.getBoundingClientRect(); const W = Math.min(1600, 1000 * (r.width || 1600) / (r.height || 1000)), x0 = 800 - W / 2, k = Math.max(.82, Math.min(1, W / 1600));
  S_HERO = makeIn(heroKind, sceneChars, x0 + W * .36, 970, SC[heroKind] * k); S_HERO.inScene = true; S_HERO.face = 1;
  PONY_C = makeIn("pony", sceneChars, x0 + W * .14, 980, .6 * k); PONY_C.inScene = true; PONY_C.face = 1;
  S_ANI = makeIn(partner, sceneChars, x0 + W * .76, 970, (SC[partner] || .8) * k); S_ANI.inScene = true; S_ANI.face = -1;
  listenRing.setAttribute("cx", x0 + W * .36); listenRing.setAttribute("rx", 210 * k);
  scene.classList.add("on");
}
function closeScene() { scene.classList.remove("on"); bubP.classList.remove("on"); bubA.classList.remove("on"); }
async function whisper(k, text) { // ぽにーが 耳打ちして 見本を いう
  PONY_C.dx.t = 110; PONY_C.armR.t = -150; PONY_C.lean.t = 8; S_HERO.headRot.t = -10;
  await sleep(250);
  await speak(PONY_C, k, text, { bub: bubP, whisper: true, keep: true });
  PONY_C.dx.t = 0; PONY_C.armR.t = 0; PONY_C.lean.t = 0; S_HERO.headRot.t = 0;
}
let goodN = 0, maneSaid = false;
async function praise() { const n = (goodN++ % 3) + 1; joy(S_HERO); chime(); bubP.classList.remove("on"); await speak(PONY_C, "p_good" + n, SCRIPT.pony["p_good" + n], { bub: bubP }); }
function chunkKeys(chunk, keys) { const g = keys.filter(v => v.some(w => norm(chunk).includes(norm(w)))); return g.length ? g : [[...norm(chunk)].slice(0, 2).join("")]; }
const playMove = (c, id) => { if (id === "think") { c.headRot.t = 12; c.armR.t = -120; later(900, () => { c.headRot.t = 0; c.armR.t = 0; }); } };
async function heroScene(s) { // まるシマが こたえる
  openScene("shima", s.who, s.place); await sleep(700);
  wave(S_ANI); await speak(S_ANI, "a_" + s.id, s.ask, { bub: bubA, keep: true });
  if (!maneSaid) { maneSaid = true; await speak(PONY_C, "p_mane", SCRIPT.pony.p_mane, { bub: bubP }); }
  await whisper("m_" + s.id, s.mihon);
  let r = await listen(s.keys);
  if (r !== "ok") {
    playMove(S_HERO, "think");
    if (r === "part") await speak(PONY_C, "p_close", SCRIPT.pony.p_close, { bub: bubP });
    await speak(PONY_C, "p_slow", SCRIPT.pony.p_slow, { bub: bubP });
    await whisper("s_" + s.id, s.mihon);
    r = await listen(s.keys, 8000);
    if (r !== "ok") { // くぎって いう（言えなくても さきへ すすむ）
      playMove(S_HERO, "think");
      await speak(PONY_C, "p_kugiri", SCRIPT.pony.p_kugiri, { bub: bubP });
      for (let j = 0; j < s.chunks.length; j++) { await whisper(`c_${s.id}_${j}`, s.chunks[j]); await listen(chunkKeys(s.chunks[j], s.keys), 5000); }
    }
  }
  bubA.classList.remove("on"); await praise();
  (SPECIAL[s.who] || joy)(S_ANI); await speak(S_ANI, "r_" + s.id, s.reply, { bub: bubA });
  await sleep(200); closeScene(); await sleep(450);
}
async function gaoScene(s) { // がおが こたえる（あいては がおの ママ など）
  const partner = s.gwho; openScene("gao", partner, s.place); await sleep(700);
  wave(S_ANI); await speak(S_ANI, (s.hasG ? "ga_" : "a_") + s.id, s.gask, { bub: bubA, keep: true });
  S_HERO.headRot.t = -6; await speak(S_HERO, "g_" + s.id, s.gans, { bub: bubP, hero: true }); S_HERO.headRot.t = 0;
  bubA.classList.remove("on");
  (SPECIAL[partner] || joy)(S_ANI); await speak(S_ANI, (partner !== s.who ? "gr_" : "r_") + s.id, s.reply, { bub: bubA });
  await sleep(200); closeScene(); await sleep(450);
}

/* ---------- メダルの うごき ---------- */
function medalPop(who, n) {
  const p = piece[who], g = el("g", {}, gFx); const x0 = p.x.v, y0 = p.y.v - 110;
  medalIcon(g, 0, 0, 1.1);
  const t = el("text", { x: 34, y: 20, "font-size": 48, "font-family": "Mochiy Pop One, sans-serif", fill: n > 0 ? "#FFFFFF" : "#7FC8F8", stroke: INK, "stroke-width": 8, "paint-order": "stroke" }, g); t.textContent = (n > 0 ? "+" : "−") + Math.abs(n);
  const t0 = performance.now();
  const step = now => { const k = Math.min(1, (now - t0) / 1300); g.setAttribute("transform", `translate(${x0} ${y0 - k * 70}) scale(${(k < .15 ? k / .15 : 1).toFixed(2)})`); g.setAttribute("opacity", k > .75 ? (1 - k) / .25 : 1); if (k < 1) requestAnimationFrame(step); else g.remove(); };
  requestAnimationFrame(step);
}
async function addMedals(who, n, voice = true) {
  P[who].medals = Math.max(0, P[who].medals + n); medalPop(who, n); showMedals(); rows[who].bump = 1;
  if (n > 0) { chime(); if (voice) await say("get" + Math.min(6, n)); }
  else { blip(500, 200, .3, "triangle", .1); if (voice) await say("lose1"); }
}

/* ---------- すすむ ---------- */
async function hop(who, id) {
  const p = piece[who], n = N[id];
  P[who].node = id;
  p.x.t = n.x + pieceOffset(who); p.y.t = n.y; jump(p.c, .55);
  if (n.x < p.x.v - 4) p.c.face = -1; else if (n.x > p.x.v + 4) p.c.face = 1;
  blip(520 + 20 * (typeof id === "number" ? id : 10), 760, .05, "triangle", .06);
  await sleep(who === "gao" ? 260 : 380);
  const o = who === "hero" ? "gao" : "hero"; piece[o].x.t = N[P[o].node].x + pieceOffset(o); piece[who].x.t = n.x + pieceOffset(who);
}
// わかれみち
const pickG = {};
function drawPick() {
  gPick.innerHTML = "";
  [["A1", "a"], ["B1", "b"]].forEach(([id, k]) => {
    const n = N[id], g = el("g", { style: "cursor:pointer" }, gPick); pickG[k] = g;
    el("circle", { cx: n.x, cy: n.y, r: 70, fill: "#FFFFFF", opacity: .6, stroke: "#FF6F91", "stroke-width": 10, "stroke-dasharray": "22 14", class: "pk" }, g);
    if (k === "a") ball(g, n.x, n.y, 1.1); else book(g, n.x, n.y, .9);
  });
}
async function chooseBranch(who) {
  if (who === "gao") { const c = Math.random() < .5 ? "a" : "b"; await sleep(500); return c; }
  camWho = "hero"; drawPick(); gPick.style.display = "";
  const said = say("p_branch");
  const pick = await new Promise(res => {
    let done = false; const fin = c => { if (done) return; done = true; h && h.stop(); listenRing.setAttribute("opacity", 0); res(c); };
    pickG.a.addEventListener("pointerdown", () => { audio(); fin("a"); }); pickG.b.addEventListener("pointerdown", () => { audio(); fin("b"); });
    let h = null;
    said.then(() => {
      if (done) return;
      if (AUTO || DEMO) { later(600, () => fin(Math.random() < .5 ? "a" : "b")); return; }
      if (!srUsable) return;
      const loop = () => { if (done) return; h = hear(ts => { for (const t of ts) { if (hasG(t, ["うんどう", "運動", "グラウンド"])) return fin("a"); if (hasG(t, ["としょ", "図書", "ほん", "本"])) return fin("b"); } }, 9000); h.done.then(() => { if (!done) later(300, loop); }); };
      loop();
    });
  });
  gPick.style.display = "none";
  await said; await say(pick === "a" ? "p_undou" : "p_tosho");
  return pick;
}
async function move(who, steps) {
  camWho = who; camAll = false;
  for (let k = 0; k < steps; k++) {
    const cur = N[P[who].node]; if (!cur.next.length) break;
    let nx = cur.next[0];
    if (cur.next.length > 1) { const c = await chooseBranch(who); P[who].lane = c; nx = c === "a" ? "A1" : "B1"; }
    await hop(who, nx);
    const n = N[nx];
    if (n.t === "goal") return;
    if (n.t === "stop") { if (k < steps - 1) { blip(880, 440, .2, "square", .06); await say("p_tomare"); } return; }
  }
}

/* ---------- マスの できごと ---------- */
const used = new Set();
function pickScene(kind) {
  let pool = SCRIPT.scenes.filter(s => s.kind === kind && !used.has(s.id));
  if (!pool.length) { SCRIPT.scenes.filter(s => s.kind === kind).forEach(s => used.delete(s.id)); pool = SCRIPT.scenes.filter(s => s.kind === kind); }
  const s = pool[Math.floor(Math.random() * pool.length)]; used.add(s.id); return s;
}
const sceneById = id => SCRIPT.scenes.find(s => s.id === id);
/* うんの ちょうせい（ないしょ）。ことばのたね の 方針：子ども 5かい：がお 2かい くらい。
   ふだん＝かつ わり あい 6わり強、まえの ゲームで まけた ときは つよめて 7わり くらい（シミュレーションで たしかめた） */
let LOST = false; try { LOST = localStorage.getItem("ichinen-lost") === "1"; } catch (e) { }
const TH = LOST ? 0 : 2, BIAS = LOST ? 1 : .6;
const lead = who => P[who].medals - P[who === "hero" ? "gao" : "hero"].medals; // ＋なら かっている
async function talk(who, s) { if (who === "hero") await heroScene(s); else await gaoScene(s); await addMedals(who, 1); }
const GOOD = [["ev_asagao", 2], ["ev_100", 3], ["ev_otetsudai", 2], ["ev_home", 1]];
const BAD = ["ev_ame", "ev_uwabaki"];
async function landing(who) {
  const n = N[P[who].node];
  if (n.t === "n" || n.t === "a" || n.t === "b") return talk(who, pickScene(n.t));
  if (n.t === "stop") { blip(880, 440, .2, "square", .06); return talk(who, sceneById(n.scene)); }
  if (n.t === "good") {
    // うんの ちょうせい（ないしょ）：がおが 3こ いじょう かっている ときは 小さい ラッキーに
    let ev = GOOD[Math.floor(Math.random() * GOOD.length)];
    if (who === "gao" && lead("gao") >= TH) ev = GOOD[3];
    await say(ev[0]); if (who === "gao") gaoSay("g_good"); jump(piece[who].c, .8);
    return addMedals(who, ev[1]);
  }
  if (n.t === "bad") {
    const ev = BAD[Math.floor(Math.random() * BAD.length)];
    if (who === "hero" && lead("hero") <= -TH) { await say("p_safe"); joy(piece.hero.c); return; } // まけている ときは セーフ
    await say(ev); flop(piece[who].c); if (who === "gao") await gaoSay("g_bad");
    return addMedals(who, -1);
  }
  if (n.t === "bonus") {
    await say("ev_bonus");
    let r;
    if (who === "hero") { await say("p_you"); r = await spinTo(Math.floor(Math.random() * 6) + 1, await waitSpin()); }
    else { await sleep(600); r = await spinTo(lead("gao") >= TH ? 1 + Math.floor(Math.random() * 2) : Math.floor(Math.random() * 6) + 1, 1); }
    await say("n" + r); return addMedals(who, r);
  }
}

/* ---------- ゲームの ながれ ---------- */
async function turn(who) {
  setTurn(who); camWho = who; camAll = false;
  let r;
  if (who === "hero") { await say("p_you"); r = await spinTo(Math.floor(Math.random() * 6) + 1, await waitSpin()); }
  else { await say("p_gao"); await gaoSay(Math.random() < .5 ? "g_turn1" : "g_turn2"); let g = Math.floor(Math.random() * 6) + 1; if (lead("gao") >= 0 && Math.random() < BIAS) g = Math.min(g, Math.floor(Math.random() * 6) + 1);
    r = await spinTo(g, .9 + Math.random() * .4); }
  await say("n" + r);
  await move(who, r);
  if (N[P[who].node].t === "goal") return true;
  await landing(who);
  return false;
}
async function finish(who) {
  camWho = who;
  const s = sceneById("natsu"); await talk(who, s);
  fireworks(N[20].x, N[20].y - 80, 4);
  await say(who === "hero" ? "p_goal_you" : "p_goal_gao"); await addMedals(who, 3, false);
  // けっか
  camAll = true; setTurn(null); await sleep(900);
  await say("p_count");
  const h = P.hero.medals, g = P.gao.medals;
  try { localStorage.setItem("ichinen-lost", g > h ? "1" : "0"); } catch (e) { }
  if (h !== g) crown(h > g ? "hero" : "gao");
  rows.hero.bump = rows.gao.bump = 1; await sleep(600);
  if (h > g) { fireworks(500, 600, 10); [piece.hero.c, scoreHero].forEach(c => later(0, () => SPECIAL.shima(c))); await say("p_kachi"); await gaoSay("g_lose"); }
  else if (g > h) { SPECIAL.gao(piece.gao.c); await say("p_lose"); await gaoSay("g_win"); joy(piece.hero.c); }
  else { fireworks(500, 600, 6); joy(piece.hero.c); joy(piece.gao.c); await say("p_draw"); }
  document.getElementById("again").classList.add("on");
}
function crown(who) { // かった ほうの メダルの 表に おうかん
  const r = rows[who], g = el("g", {}, r.g); const x = 110, y = r.y + 14;
  el("path", { d: `M${x - 44} ${y + 26} L${x - 52} ${y - 18} L${x - 22} ${y + 4} L${x} ${y - 30} L${x + 22} ${y + 4} L${x + 52} ${y - 18} L${x + 44} ${y + 26} Z`, fill: "#FFD25E", ...S6(5) }, g);
  [[-52, -18], [0, -30], [52, -18]].forEach(([dx, dy]) => el("circle", { cx: x + dx, cy: y + dy, r: 7, fill: "#FF6F91", ...S6(3) }, g));
  jump(who === "hero" ? scoreHero : scoreGao, 1);
}
function fireworks(x, y, n) {
  for (let i = 0; i < n; i++) later(i * 260, () => {
    const cx = x + (Math.random() - .5) * 600, cy = y + (Math.random() - .5) * 400, col = WCOL[i % 6], g = el("g", {}, gFx), parts = [];
    for (let j = 0; j < 14; j++) { const a = j / 14 * Math.PI * 2; parts.push([a, el("circle", { r: 9, fill: col, ...S6(3) }, g)]); }
    blip(300, 1200, .25, "triangle", .07);
    const t0 = performance.now(); const step = now => { const k = Math.min(1, (now - t0) / 1100); parts.forEach(([a, c]) => { c.setAttribute("cx", cx + Math.cos(a) * 160 * Math.sqrt(k)); c.setAttribute("cy", cy + Math.sin(a) * 160 * Math.sqrt(k) + k * k * 60); }); g.setAttribute("opacity", 1 - k * k); if (k < 1) requestAnimationFrame(step); else g.remove(); };
    requestAnimationFrame(step);
  });
}

/* ---------- まいフレーム ---------- */
let last = performance.now();
function frame(now) {
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  ["hero", "gao"].forEach(w => { const p = piece[w]; p.x.step(dt); p.y.step(dt); place(p.c, p.x.v, p.y.v + 40, PS); });
  camUpdate(dt);
  lipSync();
  pointerKick = Math.max(0, pointerKick - dt * 8);
  pointerG.setAttribute("transform", `rotate(${(-pointerKick * 14).toFixed(1)} ${WX} 18)`);
  hintRing.setAttribute("transform", `rotate(${(now / 30) % 360} ${WX} ${WY})`);
  Object.values(rows).forEach(r => { r.bump = Math.max(0, r.bump - dt * 3); r.cnt.setAttribute("transform", `translate(${300} ${r.y + 112}) scale(${1 + r.bump * .3}) translate(-300 ${-(r.y + 112)})`); });
  gPick.querySelectorAll(".pk").forEach(c => c.setAttribute("stroke-dashoffset", (now / 20) % 72));
  CH.forEach(c => {
    if (c.walkT > 0) c.walkT -= dt;
    try { drawChar(c, dt, c.walkT > 0); } catch (e) { }
    if (c.face === -1) { const tr = c.root.getAttribute("transform") || ""; const mx = c.x + 200 * c.s; c.root.setAttribute("transform", `translate(${(2 * mx).toFixed(1)} 0) scale(-1 1) ${tr}`); }
  });
  requestAnimationFrame(frame);
}
showMedals(); setWheel(0); camSize(); requestAnimationFrame(frame);

/* ---------- はじめ ---------- */
const ALLKEYS = [...Object.keys(SCRIPT.pony), ...Object.keys(SCRIPT.gao)];
SCRIPT.scenes.forEach(s => { ALLKEYS.push("a_" + s.id, "r_" + s.id, "g_" + s.id, "m_" + s.id); if (s.hasG) ALLKEYS.push("ga_" + s.id); if (s.gwho !== s.who) ALLKEYS.push("gr_" + s.id); });
async function begin() {
  document.getElementById("start").style.display = "none"; audio(); micOpen();
  ALLKEYS.forEach(loadAudio);
  camAll = true; await sleep(600);
  await say("p_intro");
  SPECIAL.gao(piece.gao.c); await gaoSay("g_intro");
  await say("p_rule");
  await sleep(300);
  for (let guard = 0; guard < 80; guard++) {
    if (await turn("hero")) return finish("hero");
    if (await turn("gao")) return finish("gao");
  }
}
document.getElementById("go").addEventListener("click", begin);
document.getElementById("againBtn").addEventListener("click", () => location.reload());
gPick.style.display = "none";
window.__ichinen = { P, N, piece, get cam() { return cam; } };
