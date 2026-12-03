/* ================= えほんの 絵（ももたろう） =================
   作り方：キャラは「関節つきの 部品（人形）」で 1回だけ 作り、ページでは 置いて 動かすだけ。
   線は こげちゃ（すごろくより 細め）、色は 絵本らしい やわらかい 色。 */
const EI = "#3B2E2A";
const SK = (w = 4.5) => ({ stroke: EI, "stroke-width": w, "stroke-linejoin": "round", "stroke-linecap": "round" });
const NOF = { fill: "none" };
let TICK = new Set(); // 場面の 中で まいフレーム よぶ 関数（false を かえすと おわり）。場面を かえると まるごと すてる
const ease = { io: t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2, out: t => 1 - Math.pow(1 - t, 3), back: t => { const c = 1.7; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); }, lin: t => t };
function tw(obj, key, to, dur, e = ease.io) { // obj[key] を to へ（dur 秒）
  const from = obj[key]; let t = 0;
  return new Promise(res => TICK.add(function f(dt) { t += dt; const k = Math.min(1, t / dur); obj[key] = from + (to - from) * e(k); if (k >= 1) { res(); return false; } }));
}
const wait = s => new Promise(res => { let t = 0; TICK.add(dt => { t += dt; if (t >= s) { res(); return false; } }); });
const gradL = (id, stops, x2 = 0, y2 = 1) => { const g = el("linearGradient", { id, x1: 0, y1: 0, x2, y2 }, defs); stops.forEach(([o, c]) => el("stop", { offset: o, "stop-color": c }, g)); return `url(#${id})`; };
const gradR = (id, stops, cx = .5, cy = .5, r = .5) => { const g = el("radialGradient", { id, cx, cy, r }, defs); stops.forEach(([o, c, a]) => el("stop", { offset: o, "stop-color": c, "stop-opacity": a == null ? 1 : a }, g)); return `url(#${id})`; };
const T3 = (g, a, px, py) => g.setAttribute("transform", `rotate(${a.toFixed(2)} ${px} ${py})`);

/* ---------- 人形（パペット） ----------
   原点は 足もと。あたま・うで・あしは 関節（ピボット）で まわる。 */
class Puppet {
  constructor() {
    this.root = el("g"); this.flipG = el("g", {}, this.root); this.body = el("g", {}, this.flipG);
    const S = (v, k = 160, d = 14) => new Spring(v, k, d);
    this.sp = { lean: S(0, 90, 10), head: S(0, 120, 11), headY: S(0, 160, 13), armL: S(0, 130, 11), armR: S(0, 130, 11), legL: S(0), legR: S(0), sq: S(1, 260, 12), jump: S(0, 200, 16), eye: S(1, 260, 12) };
    this.x = 0; this.y = 0; this.s = 1; this.face = 1; this.t = Math.random() * 9; this.walking = 0; this.walkSpd = 8;
    this.blink = 1; this.nextBlink = 1 + Math.random() * 3; this.happy = 0; this.talk = 0; this.swing = 1; this.extra = [];
    TICK.add(dt => { this.update(dt); });
  }
  part(parent, px, py) { const g = el("g", {}, parent); return { g, px, py }; }
  update(dt) {
    this.t += dt; const sp = this.sp; Object.values(sp).forEach(s => s.step(dt));
    // まばたき
    this.nextBlink -= dt; if (this.nextBlink < 0) { this.blink = 0; this.nextBlink = 2.2 + Math.random() * 3; }
    this.blink = Math.min(1, this.blink + dt * 8);
    const bk = this.happy ? 1 : (this.blink < .5 ? 1 - this.blink * 1.9 : .05 + (this.blink - .5) * 1.9);
    const es = sp.eye.v; (this.eyes || []).forEach(e => e.g.setAttribute("transform", `translate(${e.cx} ${e.cy}) scale(${es.toFixed(3)} ${(Math.max(.08, bk) * es).toFixed(3)}) translate(${-e.cx} ${-e.cy})`));
    if (this.happyG) { this.happyG.setAttribute("opacity", this.happy ? 1 : 0); (this.eyes || []).forEach(e => e.g.setAttribute("opacity", this.happy ? 0 : 1)); }
    // あるく
    const w = this.walking ? Math.sin(this.t * this.walkSpd) : 0;
    const bob = this.walking ? -Math.abs(Math.sin(this.t * this.walkSpd)) * 9 : 0;
    const breath = 1 + Math.sin(this.t * 2.1) * .012;
    // からだ
    const sq = sp.sq.v * breath;
    this.body.setAttribute("transform", `translate(0 ${(bob + sp.jump.v).toFixed(2)}) rotate(${sp.lean.v.toFixed(2)} 0 0) scale(${(1 / Math.sqrt(sq)).toFixed(4)} ${sq.toFixed(4)})`);
    this.flipG.setAttribute("transform", `scale(${this.face} 1)`);
    if (this.legL) { T3(this.legL.g, sp.legL.v + w * 22, this.legL.px, this.legL.py); T3(this.legR.g, sp.legR.v - w * 22, this.legR.px, this.legR.py); }
    if (this.armL) { T3(this.armL.g, sp.armL.v - w * 16 * this.swing, this.armL.px, this.armL.py); T3(this.armR.g, sp.armR.v + w * 16 * this.swing, this.armR.px, this.armR.py); }
    if (this.head) { this.head.g.setAttribute("transform", `translate(0 ${sp.headY.v.toFixed(2)}) rotate(${(sp.head.v + Math.sin(this.t * 1.3) * 1.2).toFixed(2)} ${this.head.px} ${this.head.py})`); }
    if (this.mouthOpen) { const k = Math.max(0, Math.min(1, this.talk)); this.mouthOpen.setAttribute("transform", `translate(0 ${this.mouthY}) scale(1 ${(.15 + k).toFixed(2)}) translate(0 ${-this.mouthY})`); }
    this.extra.forEach(f => f(dt, this.t));
    this.root.setAttribute("transform", `translate(${this.x.toFixed(1)} ${this.y.toFixed(1)}) scale(${this.s})`);
  }
  async walkTo(x, dur) { this.face = x < this.x ? -1 : 1; this.walking = 1; await tw(this, "x", x, dur, ease.lin); this.walking = 0; }
  hop(p = 1) { this.sp.jump.vel -= 700 * p; this.sp.sq.vel += 1.2 * p; }
  joy(ms = 1400) { this.happy = 1; this.sp.armL.t = 150; this.sp.armR.t = -150; this.hop(.8); setTimeout(() => { this.happy = 0; this.sp.armL.t = 0; this.sp.armR.t = 0; }, ms); }
  bigSurprise(fxG, wx, wy) { // おおきく びっくり：とびあがって め を まるく、あたまの うえに「！」
    this.happy = 0; this.blink = 1; this.nextBlink = 3; this.sp.eye.t = 2.1; this.hop(1.7); this.sp.sq.vel -= 3.5; this.sp.armL.t = 165; this.sp.armR.t = -165; this.sp.headY.vel -= 500;
    if (fxG) { const o = -this.face; popWord(fxG, wx + o * 95, wy + 40, "！", "#E5404F", 110); setTimeout(() => popWord(fxG, wx + o * 140, wy + 10, "！", "#E5404F", 90), 120); sweat(fxG, wx - o * 70, wy + 80); } // そとがわに だす
    setTimeout(() => { this.sp.eye.t = 1; if (this.sp.armL.t === 165) this.sp.armL.t = 0; if (this.sp.armR.t === -165) this.sp.armR.t = 0; }, 1600); /* びっくりの あとは うでを おろす */
  }
  async shirimochi(ms = 1400) { // しりもち
    this.sp.lean.t = -22; this.sp.jump.t = 34; this.sp.armL.t = 60; this.sp.armR.t = -100; this.sp.legL.t = -30; this.sp.legR.t = -50;
    await wait(ms / 1000); this.sp.lean.t = 0; this.sp.jump.t = 0; this.sp.armL.t = 0; this.sp.armR.t = 0; this.sp.legL.t = 0; this.sp.legR.t = 0; this.hop(.5);
  }
  surprise() { this.sp.sq.vel -= 2.2; this.sp.headY.vel -= 300; this.sp.armL.t = 70; this.sp.armR.t = -70; setTimeout(() => { this.sp.armL.t = 0; this.sp.armR.t = 0; }, 1100); }
}

/* かおの 部品 */
function face(p, h, o) { // h＝あたまの 中心
  const [x, y] = h;
  // め（やさしい たれめ）
  p.eyes = [-1, 1].map(sd => { const g = el("g", {}, p.head.g); const cx = x + sd * o.eyeDx, cy = y + o.eyeY; el("ellipse", { cx, cy, rx: 6.5, ry: 8.5, fill: EI }, g); el("circle", { cx: cx - 2, cy: cy - 3, r: 2.4, fill: "#fff" }, g); return { g, cx, cy }; });
  p.happyG = el("g", { opacity: 0, ...NOF, ...SK(4.5) }, p.head.g);
  [-1, 1].forEach(sd => { const cx = x + sd * o.eyeDx, cy = y + o.eyeY; el("path", { d: `M${cx - 9} ${cy + 3} Q${cx} ${cy - 9} ${cx + 9} ${cy + 3}` }, p.happyG); });
  // ほお
  [-1, 1].forEach(sd => el("ellipse", { cx: x + sd * (o.eyeDx + 14), cy: y + o.eyeY + 20, rx: 13, ry: 8, fill: "#F2A08E", opacity: .55 }, p.head.g));
}

/* ---------- おじいさん ---------- */
function makeJii() {
  const p = new Puppet(), b = p.body;
  const SKIN = "#F2CBA2", SKD = "#DDA97F", KIMO = "#8E6A47", KIMD = "#73543A", OBI = "#4A3B30", HAIR = "#F4F1EA";
  // あし（もんぺ）とぞうり
  p.legL = p.part(b, -16, -46); p.legR = p.part(b, 16, -46);
  [p.legL, p.legR].forEach((L, i) => { const x = i ? 16 : -16;
    el("path", { d: `M${x - 14} -52 L${x - 13} -10 Q${x} -4 ${x + 13} -10 L${x + 14} -52 Z`, fill: "#5E5148", ...SK() }, L.g);
    el("ellipse", { cx: x + (i ? 5 : -5), cy: -3, rx: 19, ry: 7, fill: "#D9B26A", ...SK(4) }, L.g); });
  // うしろの うで（ひだり）
  p.armL = p.part(b, -40, -150);
  // からだ（きもの）
  const body = el("g", {}, b);
  el("path", { d: "M-44 -158 Q0 -172 44 -158 Q60 -100 64 -44 Q0 -30 -64 -44 Q-60 -100 -44 -158 Z", fill: KIMO, ...SK() }, body);
  el("path", { d: "M-30 -150 Q-20 -100 -50 -50 M34 -146 Q40 -104 52 -52", ...NOF, stroke: KIMD, "stroke-width": 4, "stroke-linecap": "round" }, body);
  el("path", { d: "M-22 -162 L6 -112 L26 -160", fill: "#F1E6D2", ...SK(4) }, body); // えり（しろ）
  el("path", { d: "M-30 -160 L4 -104 M30 -160 L4 -104", ...NOF, stroke: KIMD, "stroke-width": 8, "stroke-linecap": "round" }, body);
  el("path", { d: "M-58 -100 Q0 -88 58 -100 L60 -80 Q0 -68 -60 -80 Z", fill: OBI, ...SK(4) }, body);
  // まえの うで（みぎ）
  p.armR = p.part(b, 40, -150);
  const sleeve = (A, sd) => { // そで と て
    el("path", { d: `M${sd * 34} -160 Q${sd * 58} -150 ${sd * 60} -112 Q${sd * 62} -84 ${sd * 46} -80 Q${sd * 30} -82 ${sd * 30} -110 Z`, fill: KIMO, ...SK() }, A.g);
    A.hand = el("g", {}, A.g); el("circle", { cx: sd * 46, cy: -74, r: 12, fill: SKIN, ...SK(4) }, A.hand); A.hx = sd * 46; A.hy = -74; };
  sleeve(p.armL, -1); sleeve(p.armR, 1);
  b.insertBefore(p.armL.g, body); // ひだりうでは からだの うしろ
  // あたま
  p.head = p.part(b, 0, -168);
  const H = p.head.g, hx = 0, hy = -222;
  [-1, 1].forEach(sd => { el("ellipse", { cx: sd * 58, cy: hy + 4, rx: 13, ry: 15, fill: SKIN, ...SK(4) }, H); }); // みみ
  el("ellipse", { cx: hx, cy: hy, rx: 60, ry: 57, fill: SKIN, ...SK() }, H);
  el("ellipse", { cx: hx - 18, cy: hy - 38, rx: 16, ry: 8, fill: "#FFF3E2", opacity: .8, transform: `rotate(-18 ${hx - 18} ${hy - 38})` }, H); // てかり
  [-1, 1].forEach(sd => el("path", { d: `M${sd * 44} ${hy - 30} Q${sd * 70} ${hy - 14} ${sd * 60} ${hy + 14} Q${sd * 50} ${hy + 4} ${sd * 46} ${hy - 6} Z`, fill: HAIR, ...SK(4) }, H)); // よこの かみ
  el("path", { d: `M-24 ${hy - 46} q6 -4 12 0 M0 ${hy - 50} q6 -4 12 0`, ...NOF, stroke: SKD, "stroke-width": 3, "stroke-linecap": "round" }, H); // しわ
  face(p, [hx, hy], { eyeDx: 21, eyeY: -2 });
  [-1, 1].forEach(sd => el("path", { d: `M${sd * 8} ${hy - 26} Q${sd * 26} ${hy - 38} ${sd * 44} ${hy - 18} Q${sd * 26} ${hy - 26} ${sd * 10} ${hy - 19} Z`, fill: HAIR, ...SK(3.5) }, H)); // まゆ
  // ひげ（くちは ひげの 中）
  el("path", { d: `M-34 ${hy + 16} Q-40 ${hy + 52} -12 ${hy + 66} Q0 ${hy + 74} 12 ${hy + 66} Q40 ${hy + 52} 34 ${hy + 16} Q18 ${hy + 28} 0 ${hy + 22} Q-18 ${hy + 28} -34 ${hy + 16} Z`, fill: HAIR, ...SK(4) }, H);
  el("path", { d: `M-10 ${hy + 44} q4 6 0 12 M8 ${hy + 46} q4 6 0 12`, ...NOF, stroke: "#D6D0C4", "stroke-width": 3, "stroke-linecap": "round" }, H);
  el("ellipse", { cx: hx, cy: hy + 12, rx: 10, ry: 8, fill: SKD, ...SK(3.5) }, H); // はな
  p.mouthY = hy + 32; p.mouthOpen = el("ellipse", { cx: 0, cy: hy + 32, rx: 7, ry: 6, fill: "#8C4A43", ...SK(3) }, H);
  [-1, 1].forEach(sd => el("path", { d: `M0 ${hy + 22} Q${sd * 18} ${hy + 18} ${sd * 30} ${hy + 30} Q${sd * 18} ${hy + 30} 0 ${hy + 26} Z`, fill: HAIR, ...SK(3.5) }, H)); // くちひげ
  return p;
}

/* ---------- おばあさん ---------- */
function makeBaa() {
  const p = new Puppet(), b = p.body;
  const SKIN = "#F4CFA8", SKD = "#E0AE86", KIMO = "#5C78A8", KIMD = "#475F8A", OBI = "#B85C4E", HAIR = "#D9D6D2", HAIRD = "#B8B3AD";
  p.legL = p.part(b, -14, -42); p.legR = p.part(b, 14, -42);
  [p.legL, p.legR].forEach((L, i) => { const x = i ? 14 : -14;
    el("rect", { x: x - 9, y: -46, width: 18, height: 38, rx: 7, fill: "#F2EDE4", ...SK(4) }, L.g);
    el("ellipse", { cx: x + (i ? 5 : -5), cy: -4, rx: 17, ry: 7, fill: "#C9A060", ...SK(4) }, L.g); });
  p.armL = p.part(b, -38, -140);
  const body = el("g", {}, b);
  el("path", { d: "M-40 -146 Q0 -160 40 -146 Q56 -96 60 -36 Q0 -24 -60 -36 Q-56 -96 -40 -146 Z", fill: KIMO, ...SK() }, body);
  // かすりの もよう
  [[-34, -60], [-14, -50], [10, -62], [32, -48], [-40, -120], [36, -118], [-22, -132]].forEach(([x, y]) => el("path", { d: `M${x - 5} ${y} h10 M${x} ${y - 5} v10`, stroke: "#E8EEF7", "stroke-width": 3.5, "stroke-linecap": "round" }, body));
  el("path", { d: "M-20 -150 L4 -104 L24 -148", fill: "#F1E6D2", ...SK(4) }, body);
  el("path", { d: "M-28 -148 L4 -96 M28 -148 L4 -96", ...NOF, stroke: KIMD, "stroke-width": 8, "stroke-linecap": "round" }, body);
  el("path", { d: "M-54 -96 Q0 -84 54 -96 L56 -74 Q0 -62 -56 -74 Z", fill: OBI, ...SK(4) }, body);
  el("path", { d: "M-6 -90 h12", stroke: "#F2D06B", "stroke-width": 5, "stroke-linecap": "round" }, body); // おびじめ
  p.armR = p.part(b, 38, -140);
  const sleeve = (A, sd) => {
    el("path", { d: `M${sd * 30} -150 Q${sd * 54} -140 ${sd * 56} -104 Q${sd * 58} -76 ${sd * 42} -72 Q${sd * 26} -74 ${sd * 28} -102 Z`, fill: KIMO, ...SK() }, A.g);
    A.hand = el("g", {}, A.g); el("circle", { cx: sd * 42, cy: -66, r: 11, fill: SKIN, ...SK(4) }, A.hand); A.hx = sd * 42; A.hy = -66; };
  sleeve(p.armL, -1); sleeve(p.armR, 1);
  b.insertBefore(p.armL.g, body);
  p.head = p.part(b, 0, -156);
  const H = p.head.g, hy = -208;
  el("circle", { cx: 0, cy: hy - 66, r: 26, fill: HAIR, ...SK() }, H); // おだんご
  el("path", { d: `M-34 ${hy - 70} L36 ${hy - 58}`, stroke: "#9C5B3E", "stroke-width": 7, "stroke-linecap": "round" }, H); // かんざし
  el("circle", { cx: 38, cy: hy - 58, r: 6, fill: "#E5655A", ...SK(3) }, H);
  [-1, 1].forEach(sd => el("ellipse", { cx: sd * 55, cy: hy + 6, rx: 12, ry: 14, fill: SKIN, ...SK(4) }, H));
  el("ellipse", { cx: 0, cy: hy, rx: 57, ry: 55, fill: SKIN, ...SK() }, H);
  // かみ（まんなかで わけた まえがみ）
  el("path", { d: `M-58 ${hy + 4} Q-62 ${hy - 56} 0 ${hy - 58} Q62 ${hy - 56} 58 ${hy + 4} Q52 ${hy - 26} 26 ${hy - 34} Q10 ${hy - 36} 0 ${hy - 46} Q-10 ${hy - 36} -26 ${hy - 34} Q-52 ${hy - 26} -58 ${hy + 4} Z`, fill: HAIR, ...SK() }, H);
  el("path", { d: `M-40 ${hy - 40} Q-20 ${hy - 50} -4 ${hy - 50} M40 ${hy - 40} Q20 ${hy - 50} 4 ${hy - 50}`, ...NOF, stroke: HAIRD, "stroke-width": 3, "stroke-linecap": "round" }, H);
  face(p, [0, hy], { eyeDx: 20, eyeY: 2 });
  el("path", { d: `M-30 ${hy - 10} q8 -6 16 0 M14 ${hy - 10} q8 -6 16 0`, ...NOF, stroke: HAIRD, "stroke-width": 3.5, "stroke-linecap": "round" }, H); // まゆ
  el("path", { d: `M-3 ${hy + 10} q4 6 8 2`, ...NOF, stroke: SKD, "stroke-width": 4, "stroke-linecap": "round" }, H); // はな
  p.mouthY = hy + 30; p.mouthOpen = el("path", { d: `M-11 ${hy + 27} Q0 ${hy + 40} 11 ${hy + 27} Z`, fill: "#A4504A", ...SK(3.5) }, H);
  return p;
}

/* ---------- もも（ふたつに われる） ---------- */
function makePeach() {
  const root = el("g"), body = el("g", {}, root);
  const fl = gradR("peachG", [[0, "#FFE9C7"], [.55, "#FFB39A"], [1, "#F07C86"]], .38, .35, .75);
  const L = el("g", {}, body), R = el("g", {}, body), inside = el("g", {}, body);
  // ひだり・みぎ の はんぶん（まんなかの すじで あう）
  el("path", { d: "M0 -168 Q-38 -192 -84 -150 Q-122 -104 -104 -50 Q-80 6 0 4 Q-10 -60 0 -168 Z", fill: fl, ...SK(5) }, L);
  el("path", { d: "M0 -168 Q38 -192 84 -150 Q122 -104 104 -50 Q80 6 0 4 Q-10 -60 0 -168 Z", fill: fl, ...SK(5) }, R);
  el("ellipse", { cx: -54, cy: -124, rx: 18, ry: 10, fill: "#FFFFFF", opacity: .55, transform: "rotate(-35 -54 -124)" }, L);
  el("path", { d: "M0 -168 Q-10 -60 0 4", ...NOF, stroke: "#D9606E", "stroke-width": 4, "stroke-linecap": "round", opacity: .6 }, R);
  // は と えだ
  const leaf = el("g", {}, L);
  el("path", { d: "M2 -170 Q6 -186 14 -192", ...NOF, ...SK(6) }, leaf);
  el("path", { d: "M8 -184 Q40 -214 74 -196 Q44 -170 8 -184 Z", fill: "#7DB55A", ...SK(4) }, leaf);
  el("path", { d: "M14 -186 Q40 -194 64 -196", ...NOF, stroke: "#5E9443", "stroke-width": 3 }, leaf);
  el("path", { d: "M2 -180 Q-30 -216 -62 -200 Q-34 -172 2 -180 Z", fill: "#8CC266", ...SK(4) }, leaf);
  return { root, body, L, R, inside, x: 0, y: 0, s: 1, rot: 0, open: 0, bob: 0, wob: 0,
    update(t) {
      const o = this.open;
      this.L.setAttribute("transform", `translate(${-o * 46} 0) rotate(${(-o * 22 + Math.sin(t * 40) * this.wob * 3).toFixed(2)} -40 0)`);
      this.R.setAttribute("transform", `translate(${o * 46} 0) rotate(${(o * 22 - Math.sin(t * 40) * this.wob * 3).toFixed(2)} 40 0)`);
      this.root.setAttribute("transform", `translate(${this.x.toFixed(1)} ${(this.y + this.bob).toFixed(1)}) rotate(${this.rot.toFixed(2)}) scale(${this.s})`);
    } };
}

/* ---------- あかちゃん ---------- */
function makeBaby() {
  const p = new Puppet(), b = p.body;
  const SKIN = "#FCD9BB";
  p.armL = p.part(b, -30, -86); p.armR = p.part(b, 30, -86);
  const body = el("g", {}, b);
  el("ellipse", { cx: 0, cy: -48, rx: 44, ry: 46, fill: SKIN, ...SK() }, body);
  el("path", { d: "M-40 -40 Q0 -22 40 -40 L38 -14 Q0 4 -38 -14 Z", fill: "#E5655A", ...SK(4) }, body); // はらがけ
  el("text", { x: 0, y: -19, "text-anchor": "middle", "font-size": 22, "font-weight": 700, fill: "#FFF3D0", "font-family": "Zen Maru Gothic, sans-serif" }, body).textContent = "も";
  [p.armL, p.armR].forEach((A, i) => { const sd = i ? 1 : -1; el("ellipse", { cx: sd * 40, cy: -74, rx: 13, ry: 22, fill: SKIN, ...SK(4), transform: `rotate(${sd * -30} ${sd * 40} -74)` }, A.g); });
  p.head = p.part(b, 0, -90);
  const H = p.head.g, hy = -128;
  el("ellipse", { cx: 0, cy: hy, rx: 46, ry: 42, fill: SKIN, ...SK() }, H);
  el("path", { d: `M-6 ${hy - 40} Q0 ${hy - 62} 12 ${hy - 56} Q2 ${hy - 50} 6 ${hy - 40}`, fill: "#3B2E2A" }, H); // ちょんまげ みたいな けの ひとふさ
  face(p, [0, hy], { eyeDx: 16, eyeY: 2 });
  p.mouthY = hy + 22; p.mouthOpen = el("ellipse", { cx: 0, cy: hy + 22, rx: 9, ry: 8, fill: "#C9545A", ...SK(3.5) }, H);
  p.swing = 0;
  return p;
}

/* ---------- 道具 ---------- */
function sickle(g) { // かま（てに もつ）
  const k = el("g", {}, g);
  el("path", { d: "M0 0 L0 -58", stroke: "#9B6A3F", "stroke-width": 9, "stroke-linecap": "round" }, k);
  el("path", { d: "M0 0 L0 -58", ...NOF, ...SK(2.5), stroke: "#6E4A2C" }, k);
  el("path", { d: "M0 -54 Q30 -80 58 -60 Q30 -66 2 -46 Z", fill: "#C9D3DA", ...SK(3.5) }, k);
  return k;
}
function knife(g) { // ほうちょう
  const k = el("g", {}, g);
  el("rect", { x: -6, y: -30, width: 12, height: 30, rx: 4, fill: "#8A5A35", ...SK(3.5) }, k);
  el("path", { d: "M-7 -30 L-7 -96 Q8 -100 14 -84 L8 -30 Z", fill: "#DDE4E8", ...SK(3.5) }, k);
  return k;
}
function shiba(g) { // せなかの しば（ほそい えだの たば。なわで 2かしょ しばる）
  const k = el("g", {}, g); const R = (n => () => (n = (n * 9301 + 49297) % 233280) / 233280)(7);
  for (let i = 0; i < 13; i++) { const x0 = -34 + i * 5.5 + R() * 4, x1 = x0 - 14 + R() * 10, top = -76 - R() * 18;
    el("path", { d: `M${x0} 16 L${x1} ${top}`, stroke: ["#8B6B45", "#A07C52", "#7A5C3B", "#96734B"][i % 4], "stroke-width": 5 + R() * 3, "stroke-linecap": "round" }, k);
    if (i % 3 === 0) el("path", { d: `M${(x0 + x1) / 2 - 2} ${top * .7} l${-10 - R() * 8} ${-12 - R() * 6}`, stroke: "#7A5C3B", "stroke-width": 3, "stroke-linecap": "round" }, k); }
  [-8, -50].forEach(y => el("path", { d: `M-42 ${y + 4} Q-6 ${y + 12} 38 ${y - 2}`, ...NOF, stroke: "#C9A060", "stroke-width": 6, "stroke-linecap": "round" }, k));
  return k;
}
function shrub(g, x, y, s = 1) { // しばかりの ひくい 木（えだ と は）
  const k = el("g", {}, g);
  [[-30, -70], [-14, -96], [0, -104], [16, -92], [32, -66]].forEach(([dx, dy]) => el("path", { d: `M${x} ${y} Q${x + dx * .4 * s} ${y + dy * .5 * s} ${x + dx * s} ${y + dy * s}`, ...NOF, stroke: "#7A5C3B", "stroke-width": 5, "stroke-linecap": "round" }, k));
  [[-30, -74], [-16, -100], [2, -108], [18, -94], [34, -70], [-6, -80], [12, -72]].forEach(([dx, dy], i) => el("ellipse", { cx: x + dx * s, cy: y + dy * s, rx: 15 * s, ry: 10 * s, fill: i % 2 ? "#6FA84E" : "#86BB5C", ...SK(3), transform: `rotate(${(dx * 1.2).toFixed(0)} ${x + dx * s} ${y + dy * s})` }, k));
  return k;
}
function tarai(g) { // たらい と せんたくもの
  const k = el("g", {}, g);
  el("path", { d: "M-80 -42 L-66 0 Q0 10 66 0 L80 -42 Z", fill: "#C08A56", ...SK() }, k);
  el("path", { d: "M-74 -24 Q0 -14 74 -24", ...NOF, stroke: "#8B5E34", "stroke-width": 5 }, k);
  el("ellipse", { cx: 0, cy: -42, rx: 80, ry: 16, fill: "#9AD3E6", ...SK() }, k);
  el("path", { d: "M-40 -46 Q-20 -64 4 -48 Q24 -62 44 -44", fill: "#F7F3EA", ...SK(4) }, k);
  return k;
}

/* ---------- 背景の 部品 ---------- */
function cloud(g, x, y, s) {
  const c = el("g", { transform: `translate(${x} ${y}) scale(${s})` }, g);
  el("path", { d: "M-90 20 Q-110 -10 -70 -20 Q-60 -60 -10 -50 Q20 -80 60 -48 Q110 -50 100 -6 Q120 22 80 26 Z", fill: "#FFFFFF", opacity: .95 }, c);
  el("path", { d: "M-84 18 Q0 34 86 22", ...NOF, stroke: "#DCE9EF", "stroke-width": 8, "stroke-linecap": "round" }, c);
  return c;
}
function roundTree(g, x, y, s, cols = ["#7DB55A", "#6AA64C", "#8CC266"]) {
  const t = el("g", {}, g), top = el("g", {}, t);
  el("path", { d: `M${x - 14 * s} ${y} Q${x - 8 * s} ${y - 70 * s} ${x - 10 * s} ${y - 120 * s} L${x + 10 * s} ${y - 120 * s} Q${x + 8 * s} ${y - 70 * s} ${x + 14 * s} ${y} Z`, fill: "#8B6342", ...SK(4) }, t);
  t.appendChild(top);
  [[0, -170, 70], [-56, -130, 52], [56, -128, 54], [-30, -206, 46], [34, -204, 48]].forEach(([dx, dy, r], i) => el("circle", { cx: x + dx * s, cy: y + dy * s, r: r * s, fill: cols[i % 3], ...SK(4) }, top));
  [[0, -170, 66], [-56, -130, 48], [56, -128, 50], [-30, -206, 42], [34, -204, 44]].forEach(([dx, dy, r], i) => el("circle", { cx: x + dx * s, cy: y + dy * s, r: r * s, fill: cols[i % 3] }, top));
  [[-20, -190], [30, -150], [-50, -140]].forEach(([dx, dy]) => el("ellipse", { cx: x + dx * s, cy: y + dy * s, rx: 16 * s, ry: 9 * s, fill: "#FFFFFF", opacity: .22 }, top));
  const ph = Math.random() * 6; TICK.add((dt, t2) => { top.setAttribute("transform", `rotate(${(Math.sin(now() * 1.1 + ph) * 1.4).toFixed(2)} ${x} ${y - 110 * s})`); });
  return t;
}
function pine(g, x, y, s) { // まつ
  const t = el("g", {}, g);
  el("path", { d: `M${x - 12 * s} ${y} Q${x - 4 * s} ${y - 90 * s} ${x + 18 * s} ${y - 150 * s} L${x + 32 * s} ${y - 146 * s} Q${x + 12 * s} ${y - 90 * s} ${x + 12 * s} ${y} Z`, fill: "#7A5A3E", ...SK(4) }, t);
  [[24, -160, 70, 26], [-20, -112, 64, 24], [52, -104, 56, 22]].forEach(([dx, dy, rx, ry]) => el("ellipse", { cx: x + dx * s, cy: y + dy * s, rx: rx * s, ry: ry * s, fill: "#4F8A55", ...SK(4) }, t));
  return t;
}
function tuft(g, x, y, s = 1, col = "#6FA84E") { // くさの ひとむら（とがった はを 5まい）
  const t = el("g", {}, g); const dk = mixHex(col, "#2F5A2A", .25);
  [[-16, -30, -26], [-7, -44, -10], [0, -52, 2], [8, -42, 14], [16, -28, 26]].forEach(([bx, h, tip], i) =>
    el("path", { d: `M${x + (bx - 7) * s} ${y} Q${x + (bx - 2) * s} ${y + h * .55 * s} ${x + tip * s} ${y + h * s} Q${x + (bx + 3) * s} ${y + h * .5 * s} ${x + (bx + 7) * s} ${y} Z`, fill: i % 2 ? dk : col, ...SK(3) }, t));
  return t;
}
function flower(g, x, y, col) { [0, 72, 144, 216, 288].forEach(a => el("circle", { cx: x + Math.cos(a * Math.PI / 180) * 7, cy: y + Math.sin(a * Math.PI / 180) * 7, r: 6, fill: col, ...SK(2.5) }, g)); el("circle", { cx: x, cy: y, r: 4.5, fill: "#F7D25C" }, g); }
function mountains(g, layers) { // layers: [[y, amp, col, seed]]
  layers.forEach(([y, amp, col, seed]) => {
    let d = `M-50 ${y}`; const n = 7;
    for (let i = 0; i <= n; i++) { const x = -50 + i * 1700 / n, h = y - amp * (.55 + .45 * Math.sin(seed + i * 2.3)); d += ` Q${x - 1700 / n / 2} ${h - amp * .25} ${x} ${y - amp * .15 * Math.cos(seed + i)}`; }
    d += ` L1650 1100 L-50 1100 Z`; el("path", { d, fill: col }, g);
  });
}
function sky(g, id, top = "#BFE1EE", bot = "#FBF3DD") { el("rect", { x: -100, y: -100, width: 1800, height: 1200, fill: gradL(id, [[0, top], [1, bot]]) }, g); }
function birds(g) { // わたりどり
  const B = el("g", {}, g); const list = [[0, 0], [60, 24], [-50, 30]];
  const ws = list.map(([dx, dy]) => el("path", { ...NOF, ...SK(4) }, B));
  let x = -200; TICK.add(dt => { x += dt * 70; if (x > 1800) x = -300; const f = Math.sin(now() * 9);
    ws.forEach((w, i) => { const [dx, dy] = list[i]; const X = x + dx, Y = 170 + dy + Math.sin(now() + i) * 6; w.setAttribute("d", `M${X - 16} ${Y + f * 6} Q${X - 8} ${Y - 8} ${X} ${Y} Q${X + 8} ${Y - 8} ${X + 16} ${Y + f * 6}`); }); });
}
function driftClouds(g, list) { list.forEach(([x, y, s, v]) => { const c = cloud(g, x, y, s); let X = x; TICK.add(dt => { X += v * dt; if (X > 1800) X = -250; c.setAttribute("transform", `translate(${X.toFixed(1)} ${y}) scale(${s})`); }); }); }
function house(g, x, y, s) { // かやぶきの いえ
  const h = el("g", { transform: `translate(${x} ${y}) scale(${s})` }, g);
  el("rect", { x: -190, y: -150, width: 380, height: 150, fill: "#B88B5C", ...SK(5) }, h);
  [-120, -40, 40, 120].forEach(px => el("path", { d: `M${px} -150 V0`, stroke: "#8A6340", "stroke-width": 5 }, h));
  el("rect", { x: -30, y: -118, width: 64, height: 118, fill: "#5A4232", ...SK(4) }, h); // いりぐち
  el("rect", { x: -160, y: -110, width: 90, height: 64, fill: "#F3ECD8", ...SK(4) }, h); // しょうじ
  el("path", { d: "M-130 -110 V-46 M-100 -110 V-46 M-160 -78 H-70", ...NOF, stroke: "#B89C74", "stroke-width": 3 }, h);
  el("rect", { x: 70, y: -110, width: 90, height: 64, fill: "#F3ECD8", ...SK(4) }, h);
  el("path", { d: "M100 -110 V-46 M130 -110 V-46 M70 -78 H160", ...NOF, stroke: "#B89C74", "stroke-width": 3 }, h);
  el("path", { d: "M-250 -120 Q-150 -330 0 -360 Q150 -330 250 -120 Q0 -100 -250 -120 Z", fill: "#D8B46C", ...SK(5) }, h); // やね
  for (let i = 0; i < 14; i++) { const a = -230 + i * 34; el("path", { d: `M${a} -126 Q${a * .5} -240 ${a * .2} -330`, ...NOF, stroke: "#B8944E", "stroke-width": 3.5, "stroke-linecap": "round" }, h); }
  el("path", { d: "M-80 -330 Q0 -372 80 -330 L70 -300 Q0 -330 -70 -300 Z", fill: "#9C7A44", ...SK(4) }, h); // むね
  el("rect", { x: -220, y: 0, width: 440, height: 22, rx: 6, fill: "#A98A68", ...SK(4) }, h); // どだい
  return h;
}
function river(g, y0, y1) { // よこに ながれる かわ（ながれの 線が うごく）
  const R = el("g", {}, g);
  const d = `M-60 ${y0} Q400 ${y0 - 20} 800 ${y0} Q1200 ${y0 + 20} 1660 ${y0} L1660 ${y1} Q1200 ${y1 + 16} 800 ${y1} Q400 ${y1 - 16} -60 ${y1} Z`;
  el("path", { d, fill: gradL("riverG", [[0, "#7EC1DC"], [1, "#A9DCEB"]]), ...SK(5) }, R);
  const lines = [];
  for (let i = 0; i < 9; i++) {
    const yy = y0 + 22 + (i % 3) * (y1 - y0 - 40) / 3 + (i * 13) % 20, x = (i * 211) % 1600;
    lines.push({ e: el("path", { d: `M0 0 q30 -10 60 0 q30 10 60 0`, ...NOF, stroke: "#E8F7FC", "stroke-width": 5, "stroke-linecap": "round", opacity: .85 }, R), x, y: yy, v: 60 + (i % 3) * 25 });
  }
  TICK.add(dt => { lines.forEach(L => { L.x += L.v * dt; if (L.x > 1700) L.x = -200; L.e.setAttribute("transform", `translate(${L.x.toFixed(1)} ${L.y})`); }); });
  return R;
}
function rock(g, x, y, s, col = "#A9A39A") { el("path", { d: `M${x - 40 * s} ${y} Q${x - 44 * s} ${y - 30 * s} ${x - 10 * s} ${y - 36 * s} Q${x + 30 * s} ${y - 40 * s} ${x + 42 * s} ${y - 8 * s} Q${x + 44 * s} ${y + 4 * s} ${x} ${y + 4 * s} Z`, fill: col, ...SK(4) }, g); el("path", { d: `M${x - 20 * s} ${y - 24 * s} q12 -8 26 -6`, ...NOF, stroke: "#FFFFFF", "stroke-width": 4, opacity: .4, "stroke-linecap": "round" }, g); }
function ripple(g, x, y) { // わ が ひろがる
  const r = el("ellipse", { cx: x, cy: y, rx: 10, ry: 4, ...NOF, stroke: "#FFFFFF", "stroke-width": 5, opacity: .9 }, g); let t = 0;
  TICK.add(dt => { t += dt; r.setAttribute("rx", (10 + t * 140).toFixed(1)); r.setAttribute("ry", (4 + t * 34).toFixed(1)); r.setAttribute("opacity", Math.max(0, .9 - t * .9).toFixed(2)); if (t > 1) { r.remove(); return false; } });
}
function sparkleBurst(g, x, y, n = 12, cols = ["#FFE27A", "#FFFFFF", "#FFB3C1"]) {
  for (let i = 0; i < n; i++) {
    const a = i / n * Math.PI * 2 + Math.random() * .3, sp = 220 + Math.random() * 200, c = el("path", { d: "M0 -14 L4 -4 L14 0 L4 4 L0 14 L-4 4 L-14 0 L-4 -4 Z", fill: cols[i % cols.length], ...SK(2.5) }, g);
    let t = 0; TICK.add(dt => { t += dt; const k = ease.out(Math.min(1, t / .9)); c.setAttribute("transform", `translate(${(x + Math.cos(a) * sp * k).toFixed(1)} ${(y + Math.sin(a) * sp * k).toFixed(1)}) rotate(${t * 200}) scale(${(1 - t * .8).toFixed(2)})`); if (t > 1) { c.remove(); return false; } });
  }
}
function popWord(g, x, y, txt, col = "#E5655A", size = 120, hold = false) { // 「ぱかっ！」の もじ
  const t = el("text", { x, y, "text-anchor": "middle", "font-size": size, "font-family": "Mochiy Pop One, sans-serif", fill: col, stroke: "#FFFFFF", "stroke-width": 14, "paint-order": "stroke", "stroke-linejoin": "round" }, g); t.textContent = txt;
  let k = 0; TICK.add(dt => { k += dt; const s = k < .25 ? ease.back(k / .25) : 1; t.setAttribute("transform", `translate(${x} ${y}) scale(${s.toFixed(3)}) translate(${-x} ${-y})`); if (hold) { if (k > .3) return false; return; } t.setAttribute("opacity", k > 1.6 ? Math.max(0, 1 - (k - 1.6) * 3).toFixed(2) : 1); if (k > 2) { t.remove(); return false; } });
}
let _now = 0; const now = () => _now;
function sweat(g, x, y) { // あせ の しずく
  [0, 1].forEach(i => { const d = el("path", { d: "M0 -16 Q12 4 0 10 Q-12 4 0 -16 Z", fill: "#9AD3E6", ...SK(3) }, g); let t = -i * .15;
    TICK.add(dt => { t += dt; if (t < 0) { d.setAttribute("opacity", 0); return; } d.setAttribute("opacity", Math.max(0, 1 - t).toFixed(2)); d.setAttribute("transform", `translate(${x + i * 26 + t * 40} ${y + t * 70 - i * 20})`); if (t > 1) { d.remove(); return false; } }); });
}
function camera(g) { // ズーム と ゆれ：cam.z（ばいりつ）・cam.cx/cy（ちゅうしん）・cam.shake
  const cam = { z: 1, cx: 800, cy: 800, shake: 0 };
  TICK.add(dt => { cam.shake = Math.max(0, cam.shake - dt * 2.2); const s = cam.shake * 26, ox = (Math.random() * 2 - 1) * s, oy = (Math.random() * 2 - 1) * s;
    g.setAttribute("transform", `translate(${(cam.cx + ox).toFixed(1)} ${(cam.cy + oy).toFixed(1)}) scale(${cam.z.toFixed(4)}) translate(${-cam.cx} ${-cam.cy})`); });
  return cam;
}
function rays(g, x, y, n = 18, col = "#FFF1A8") { // ひかりの すじ（まわる）
  const r = el("g", { opacity: 0 }, g); for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, b = a + Math.PI / n * .7; el("path", { d: `M0 0 L${Math.cos(a) * 1400} ${Math.sin(a) * 1400} L${Math.cos(b) * 1400} ${Math.sin(b) * 1400} Z`, fill: col }, r); }
  const o = { op: 0, rot: 0 }; TICK.add(dt => { o.rot += dt * 14; r.setAttribute("opacity", o.op.toFixed(3)); r.setAttribute("transform", `translate(${x} ${y}) rotate(${o.rot.toFixed(2)})`); });
  return o;
}
function flash(g, a = .9) { const f = el("rect", { x: -200, y: -200, width: 2000, height: 1400, fill: "#FFFFFF", opacity: a }, g); let t = 0; TICK.add(dt => { t += dt; f.setAttribute("opacity", Math.max(0, a - t * 2.2).toFixed(3)); if (t > .5) { f.remove(); return false; } }); }
