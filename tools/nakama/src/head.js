/* ================= まるシマの なかまと かえろう（ルドー型・しさく） =================
   インドの パチーシ／ルドー が もと。まるシマチーム（まるシマ・ぴょん）と がおチーム（がお・がおにい）。
   ・ルーレットの あと、どっちの こを うごかすか じぶんで えらぶ（さわる か なまえを いう）
   ・こうえんを ひとまわり（16マス）して、おうちへの みち（2マス）を とおって おうちへ。ぴったり で なくても よい
   ・相手チームの こに ぴったり とまると スタートに もどせる（きの した＝あんぜんマス では もどせない）
       もどした とき「ごめんね！ おさきに！」、もどされた とき「もう〜！ でも つぎは まけないよ！」を いう
   ・おはなしマス：なかまとの ざつだん。ほしマス：もう いっかい まわせる
   ・さきに ふたりとも おうちに かえった チームの かち */
const Q = new URLSearchParams(location.search);
const AUTO = Q.has("auto"), DEMO = Q.has("demo"), FAST = Q.has("fast");
const sleep = ms => new Promise(r => setTimeout(r, FAST ? ms / 6 : ms));
const RING = 16, HOME = 18;
const TEAM = { hero: ["shima", "pyon"], gao: ["gao", "gaonii"] };
const START = { hero: 0, gao: 8 };
const SAFE = new Set([0, 4, 8, 12]), AGAIN = new Set([2, 10]), TALK = new Set([1, 3, 5, 6, 9, 11, 13, 14]);
function ringPt(i) { const d = i * 210; if (d < 980) return { x: 150, y: 1240 - d }; if (d < 1680) return { x: 150 + d - 980, y: 260 }; if (d < 2660) return { x: 850, y: 260 + d - 1680 }; return { x: 850 - (d - 2660), y: 1240 }; }
const RP = [...Array(RING)].map((_, i) => ringPt(i));
const LANE = { hero: [{ x: 360, y: 1060 }, { x: 360, y: 880 }, { x: 360, y: 690 }], gao: [{ x: 640, y: 440 }, { x: 640, y: 620 }, { x: 640, y: 810 }] };
const BASE = { hero0: { x: 95, y: 1350 }, hero1: { x: 215, y: 1350 }, gao0: { x: 785, y: 145 }, gao1: { x: 905, y: 145 } };
const N = { 0: { x: 150, y: 1240 } };
const ringOf = (who, p) => (START[who] + p) % RING;
function spot(who, p) { if (p < 0) return null; if (p < RING) return RP[ringOf(who, p)]; return LANE[who][Math.min(2, p - RING)]; }

/* ---------- 盤の 絵 ---------- */
const board = document.getElementById("board");
const S6 = (w = 6) => ({ stroke: INK, "stroke-width": w, "stroke-linejoin": "round", "stroke-linecap": "round" });
const gBg = el("g", {}, board), gRoad = el("g", {}, board), gDecor = el("g", {}, board), gSq = el("g", {}, board), gPick = el("g", {}, board), gPieces = el("g", {}, board), gFx = el("g", {}, board);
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
function tree(g, x, y, s = 1) { el("rect", { x: x - 6 * s, y: y, width: 12 * s, height: 26 * s, fill: "#9A6B43", ...S6(4) }, g); el("circle", { cx: x, cy: y - 8 * s, r: 26 * s, fill: "#6DBB5E", ...S6(5) }, g); el("circle", { cx: x - 8 * s, cy: y - 16 * s, r: 7 * s, fill: "#8FD07E" }, g); }
function homeHouse(g, x, y, roof, mark) {
  el("rect", { x: x - 70, y: y - 40, width: 140, height: 96, fill: "#FFF3E0", ...S6(6) }, g);
  el("path", { d: `M${x - 88} ${y - 34} L${x} ${y - 108} L${x + 88} ${y - 34} Z`, fill: roof, ...S6(6) }, g);
  el("rect", { x: x - 18, y: y + 4, width: 36, height: 52, rx: 4, fill: "#9A6B43", ...S6(5) }, g);
  mark(g, x, y - 58);
}
// まんなかの こうえん（いけ・はな）
el("rect", { x: 230, y: 340, width: 540, height: 820, rx: 60, fill: "#A6D98A", opacity: .9 }, gBg);
el("ellipse", { cx: 500, cy: 1000, rx: 90, ry: 60, fill: "#7FD0F2", ...S6(5) }, gDecor);
el("ellipse", { cx: 500, cy: 470, rx: 70, ry: 44, fill: "#7FD0F2", ...S6(5) }, gDecor);
[[280, 420], [720, 1160], [300, 1150], [720, 360], [510, 640], [500, 860]].forEach(([x, y], k) => (k % 2 ? sakura : tree)(gDecor, x, y, k % 2 ? .45 : .9));
cloud(gDecor, 500, 120, .8); cloud(gDecor, 90, 150, .6);
// みち（わ と おうちへの みち）
const pts = [...RP, RP[0]].map(p => `${p.x},${p.y}`).join(" ");
el("polyline", { points: pts, fill: "none", stroke: INK, "stroke-width": 76, "stroke-linejoin": "round" }, gRoad);
el("polyline", { points: pts, fill: "none", stroke: "#F6E2B3", "stroke-width": 62, "stroke-linejoin": "round" }, gRoad);
[["hero", 15, "#CDEFC0"], ["gao", 7, "#FFE0B8"]].forEach(([who, from, col]) => {
  const ps = [RP[from], ...LANE[who]].map(p => `${p.x},${p.y}`).join(" ");
  el("polyline", { points: ps, fill: "none", stroke: INK, "stroke-width": 66, "stroke-linejoin": "round", "stroke-linecap": "round" }, gRoad);
  el("polyline", { points: ps, fill: "none", stroke: col, "stroke-width": 52, "stroke-linejoin": "round", "stroke-linecap": "round" }, gRoad);
});
// おうち
homeHouse(gDecor, LANE.hero[2].x, LANE.hero[2].y - 10, "#8BD46E", (g, x, y) => { for (let k = -2; k <= 2; k++) el("path", { d: `M${x + k * 16} ${y - 14} v28`, stroke: INK, "stroke-width": 7, "stroke-linecap": "round" }, g); });
homeHouse(gDecor, LANE.gao[2].x, LANE.gao[2].y - 10, "#FFB347", (g, x, y) => { el("circle", { cx: x, cy: y, r: 18, fill: "#FFD25E", ...S6(4) }, g); });
// スタートの おにわ
el("rect", { x: 30, y: 1300, width: 250, height: 100, rx: 40, fill: "#CDEFC0", ...S6(6) }, gDecor);
el("rect", { x: 720, y: 95, width: 250, height: 100, rx: 40, fill: "#FFE0B8", ...S6(6) }, gDecor);
/* --- マス --- */
function iconLoop(g, x, y) { iconStar(g, x, y - 2, .8); el("path", { d: `M${x + 26} ${y + 18} a30 30 0 1 1 6 -24`, fill: "none", ...S6(5) }, g); el("path", { d: `M${x + 34} ${y - 14} l-2 12 l-11 -4`, fill: "none", ...S6(5) }, g); }
RP.forEach((p, i) => {
  const g = el("g", {}, gSq), start = i === START.hero || i === START.gao;
  const fill = i === START.hero ? "#CDEFC0" : i === START.gao ? "#FFE0B8" : SAFE.has(i) ? "#E2F5D6" : AGAIN.has(i) ? "#FFF6C2" : "#FFFFFF";
  el("circle", { cx: p.x, cy: p.y + 6, r: 50, fill: "#00000022" }, g);
  el("circle", { cx: p.x, cy: p.y, r: 50, fill, ...S6(6) }, g);
  if (SAFE.has(i)) tree(g, p.x, p.y + 2, start ? .7 : .95);
  else if (AGAIN.has(i)) iconLoop(g, p.x, p.y);
  else if (TALK.has(i)) iconBubble(g, p.x, p.y);
});
["hero", "gao"].forEach(who => LANE[who].slice(0, 2).forEach(p => { const g = el("g", {}, gSq); el("circle", { cx: p.x, cy: p.y, r: 44, fill: who === "hero" ? "#E6F8DD" : "#FFF0DB", ...S6(6) }, g); el("path", { d: `M${p.x} ${p.y + 18} V${p.y - 18} M${p.x - 14} ${p.y - 4} L${p.x} ${p.y - 18} L${p.x + 14} ${p.y - 4}`, fill: "none", ...S6(6), transform: who === "gao" ? `rotate(180 ${p.x} ${p.y})` : "" }, g); }));
