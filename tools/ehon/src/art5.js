/* ================= えほんの 絵（くまの プーさん：ミルンの げんさく 1926年に もとづく） =================
   ディズニーの すがた（あかい シャツの きいろい くま・しまの ふくの ピンクの こぶた など）には にせない。この アプリの 絵がらで オリジナルに かく。
   プーさん（ふくは きない はちみついろの くま）・おとこのこ・こぶた（みどりの マフラー）・ウサギ（ちゃいろ）・イーヨー（はいいろの ロバ）・はち */

/* ---------- プーさん ---------- */
function makePooh() {
  const p = new Puppet(), b = p.body; const F = "#D9A85E", FL = "#F0CD8E", FD = "#B8884A";
  p.legL = p.part(b, -20, -46); p.legR = p.part(b, 20, -46);
  [p.legL, p.legR].forEach((L, i) => { const x = i ? 20 : -20; el("rect", { x: x - 16, y: -54, width: 32, height: 50, rx: 15, fill: F, ...SK() }, L.g); el("ellipse", { cx: x + (i ? 4 : -4), cy: -6, rx: 19, ry: 9, fill: FL, ...SK(4) }, L.g); });
  p.armL = p.part(b, -44, -124);
  const body = el("g", {}, b);
  p.belly = el("g", {}, body); // おなか（たべると ふくらむ）
  el("ellipse", { cx: 0, cy: -92, rx: 54, ry: 58, fill: F, ...SK() }, p.belly);
  el("ellipse", { cx: 0, cy: -84, rx: 32, ry: 36, fill: FL }, p.belly);
  p.mud = el("g", { opacity: 0 }, b); // どろんこ（くもの ふり）
  p.armR = p.part(b, 44, -124);
  [p.armL, p.armR].forEach((A, i) => { const sd = i ? 1 : -1; el("path", { d: `M${sd * 40} -130 Q${sd * 62} -106 ${sd * 58} -78`, ...NOF, stroke: EI, "stroke-width": 30, "stroke-linecap": "round" }, A.g); el("path", { d: `M${sd * 40} -130 Q${sd * 62} -106 ${sd * 58} -78`, ...NOF, stroke: F, "stroke-width": 21, "stroke-linecap": "round" }, A.g);
    A.hand = el("g", {}, A.g); el("circle", { cx: sd * 58, cy: -72, r: 13, fill: F, ...SK(4) }, A.hand); A.hx = sd * 58; A.hy = -72; });
  b.insertBefore(p.armL.g, body);
  p.head = p.part(b, 0, -140);
  const H = p.head.g, hy = -188;
  [-1, 1].forEach(sd => { el("circle", { cx: sd * 40, cy: hy - 42, r: 17, fill: F, ...SK(4) }, H); el("circle", { cx: sd * 40, cy: hy - 42, r: 8, fill: FD }, H); });
  el("ellipse", { cx: 0, cy: hy, rx: 54, ry: 50, fill: F, ...SK() }, H);
  el("ellipse", { cx: 0, cy: hy + 18, rx: 24, ry: 18, fill: FL, ...SK(3.5) }, H);
  el("ellipse", { cx: 0, cy: hy + 8, rx: 9, ry: 7, fill: EI }, H);
  face(p, [0, hy - 8], { eyeDx: 20, eyeY: -4 });
  p.mouthY = hy + 26; p.mouthOpen = el("path", { d: `M-9 ${hy + 22} Q0 ${hy + 34} 9 ${hy + 22} Z`, fill: "#8C4A43", ...SK(3) }, H);
  p.mudH = el("g", { opacity: 0 }, H);
  // どろの もよう（からだ・あたま）
  [[-30, -110, 22], [20, -70, 26], [10, -130, 18], [-20, -60, 16]].forEach(([x, y, r]) => el("circle", { cx: x, cy: y, r, fill: "#3E2E22", opacity: .7 }, p.mud));
  [[-30, hy - 20, 16], [26, hy - 26, 14], [-10, hy + 30, 10]].forEach(([x, y, r]) => el("circle", { cx: x, cy: y, r, fill: "#3E2E22", opacity: .7 }, p.mudH));
  // どろんこ＝からだ じゅうが こげちゃいろ（くろい くもに みえる）。けの いろを ぬりかえる
  const MUDC = { [F]: "#5E4A3A", [FL]: "#7A6450", [FD]: "#4A382C" }, fur = [...p.root.querySelectorAll("*")].filter(e => MUDC[e.getAttribute("fill")]).map(e => [e, e.getAttribute("fill")]);
  fur.forEach(([e]) => { if (e.getAttribute("stroke") === F) e.setAttribute("data-s", 1); });
  [...p.root.querySelectorAll("path")].filter(e => e.getAttribute("stroke") === F).forEach(e => fur.push([e, F, 1]));
  p.setMud = k => { p.mud.setAttribute("opacity", k); p.mudH.setAttribute("opacity", k); fur.forEach(([e, c, st]) => e.setAttribute(st ? "stroke" : "fill", k > .5 ? MUDC[c] : c)); };
  p.fat = 1; p.extra.push(() => p.belly.setAttribute("transform", `translate(0 -90) scale(${p.fat.toFixed(3)} ${(1 + (p.fat - 1) * .5).toFixed(3)}) translate(0 90)`));
  return p;
}
function handPos(p, arm = p.armR, ang = p.sp.armR.v) { // て の せかいの いち（うでの かいてんを けいさん）
  const a = ang * Math.PI / 180, dx = arm.hx - arm.px, dy = arm.hy - arm.py, rx = dx * Math.cos(a) - dy * Math.sin(a), ry = dx * Math.sin(a) + dy * Math.cos(a);
  return [p.x + p.face * p.s * (arm.px + rx), p.y + p.s * (arm.py + ry + p.sp.jump.v)];
}
function honeyPot(g, empty) { const k = el("g", {}, g); el("path", { d: "M-30 -70 Q-46 -40 -40 -10 Q-30 6 0 6 Q30 6 40 -10 Q46 -40 30 -70 Z", fill: "#E8A54E", ...SK(4) }, k); el("rect", { x: -32, y: -80, width: 64, height: 14, rx: 5, fill: "#C9873A", ...SK(3.5) }, k); el("path", { d: "M-26 -62 Q0 -56 26 -62", ...NOF, stroke: "#FFE0A0", "stroke-width": 4 }, k);
  k.honey = el("path", { d: "M-22 -68 Q-18 -50 -14 -66 Q-6 -46 2 -66 Q12 -50 18 -68 Z", fill: "#F7C948", ...SK(2.5), opacity: empty ? 0 : 1 }, k);
  const t = el("text", { x: 0, y: -24, "text-anchor": "middle", "font-size": 16, "font-weight": 900, "font-family": "Zen Maru Gothic, sans-serif", fill: EI }, k); t.textContent = "はちみつ"; return k; }
function balloon(g, col) { const k = el("g", {}, g); el("path", { d: "M0 0 Q10 -60 0 -120", ...NOF, stroke: EI, "stroke-width": 2.5 }, k); el("ellipse", { cx: 0, cy: -170, rx: 46, ry: 54, fill: col, ...SK(4) }, k); el("ellipse", { cx: -16, cy: -188, rx: 10, ry: 16, fill: "#FFFFFF", opacity: .5 }, k); el("path", { d: "M-6 -116 L6 -116 L0 -126 Z", fill: col, ...SK(3) }, k); return k; }
function bees(g, x, y, n = 5) { // ぶんぶん とぶ はち
  const L = []; for (let i = 0; i < n; i++) { const k = el("g", {}, g); el("ellipse", { cx: 0, cy: 0, rx: 12, ry: 9, fill: "#F7C948", ...SK(3) }, k); el("path", { d: "M-3 -8 V8 M4 -7 V7", stroke: EI, "stroke-width": 3 }, k); el("ellipse", { cx: -2, cy: -11, rx: 7, ry: 5, fill: "#FFFFFF", opacity: .8, ...SK(2) }, k); L.push({ k, ph: Math.random() * 6, r: 40 + Math.random() * 50 }); }
  const o = { x, y, spread: 1 }; TICK.add(() => { const t = now(); L.forEach((b, i) => b.k.setAttribute("transform", `translate(${(o.x + Math.cos(t * 3 + b.ph) * b.r * o.spread).toFixed(1)} ${(o.y + Math.sin(t * 4.3 + b.ph) * b.r * .6 * o.spread).toFixed(1)})`)); }); return o;
}

/* ---------- おとこのこ（もりの ともだち） ---------- */
function makeBoy() {
  const p = new Puppet(), b = p.body; const SKIN = "#F6D2AE", HAIR = "#7A5232";
  p.legL = p.part(b, -14, -42); p.legR = p.part(b, 14, -42);
  [p.legL, p.legR].forEach((L, i) => { const x = i ? 14 : -14; el("rect", { x: x - 9, y: -46, width: 18, height: 40, rx: 8, fill: SKIN, ...SK(4) }, L.g); el("ellipse", { cx: x + (i ? 5 : -5), cy: -6, rx: 14, ry: 7, fill: "#6E8AB0", ...SK(3.5) }, L.g); });
  p.armL = p.part(b, -30, -118);
  const body = el("g", {}, b);
  el("path", { d: "M-32 -126 Q0 -136 32 -126 Q40 -90 38 -60 Q0 -54 -38 -60 Q-40 -90 -32 -126 Z", fill: "#F2E3A8", ...SK() }, body); // スモック
  el("path", { d: "M-36 -64 Q0 -56 36 -64 L38 -40 Q0 -34 -38 -40 Z", fill: "#6E8AB0", ...SK(4) }, body); // はんズボン
  el("path", { d: "M-14 -130 Q0 -118 14 -130", ...NOF, ...SK(4) }, body);
  p.armR = p.part(b, 30, -118);
  [p.armL, p.armR].forEach((A, i) => { const sd = i ? 1 : -1; el("path", { d: `M${sd * 26} -128 Q${sd * 44} -118 ${sd * 42} -90 Q${sd * 40} -76 ${sd * 32} -76 Q${sd * 22} -80 ${sd * 24} -96 Z`, fill: "#F2E3A8", ...SK(4) }, A.g);
    A.hand = el("g", {}, A.g); el("circle", { cx: sd * 34, cy: -68, r: 10, fill: SKIN, ...SK(3.5) }, A.hand); A.hx = sd * 34; A.hy = -68; });
  b.insertBefore(p.armL.g, body);
  p.head = p.part(b, 0, -130);
  const H = p.head.g, hy = -176;
  el("ellipse", { cx: 0, cy: hy, rx: 46, ry: 44, fill: SKIN, ...SK() }, H);
  el("path", { d: `M-48 ${hy + 4} Q-50 ${hy - 50} 0 ${hy - 50} Q50 ${hy - 50} 48 ${hy + 4} Q40 ${hy - 20} 20 ${hy - 22} Q24 ${hy - 10} 12 ${hy - 6} Q4 ${hy - 24} -14 ${hy - 22} Q-30 ${hy - 20} -48 ${hy + 4} Z`, fill: HAIR, ...SK() }, H);
  face(p, [0, hy], { eyeDx: 16, eyeY: 6 });
  p.mouthY = hy + 24; p.mouthOpen = el("path", { d: `M-9 ${hy + 20} Q0 ${hy + 32} 9 ${hy + 20} Z`, fill: "#A4504A", ...SK(3) }, H);
  return p;
}
/* ---------- こぶた ---------- */
function makeKobuta() {
  const p = new Puppet(), b = p.body; const P = "#F7C6C8", PD = "#E8A0A6";
  p.legL = p.part(b, -10, -28); p.legR = p.part(b, 10, -28);
  [p.legL, p.legR].forEach((L, i) => { const x = i ? 10 : -10; el("rect", { x: x - 7, y: -32, width: 14, height: 28, rx: 6, fill: P, ...SK(3.5) }, L.g); el("rect", { x: x - 7, y: -10, width: 14, height: 8, rx: 3, fill: PD, ...SK(3) }, L.g); });
  p.armL = p.part(b, -22, -70);
  const body = el("g", {}, b);
  el("path", { d: "M-26 -40 q-16 -4 -14 -18", ...NOF, stroke: PD, "stroke-width": 5, "stroke-linecap": "round" }, body); // しっぽ
  el("ellipse", { cx: 0, cy: -52, rx: 28, ry: 30, fill: P, ...SK() }, body);
  el("path", { d: "M-24 -76 Q0 -64 24 -76 L28 -66 Q0 -54 -28 -66 Z", fill: "#7FB06A", ...SK(3.5) }, body); // みどりの マフラー
  el("path", { d: "M14 -68 l10 22 l-10 -2 Z", fill: "#7FB06A", ...SK(3) }, body);
  p.armR = p.part(b, 22, -70);
  [p.armL, p.armR].forEach((A, i) => { const sd = i ? 1 : -1; el("ellipse", { cx: sd * 26, cy: -56, rx: 8, ry: 15, fill: P, ...SK(3.5) }, A.g); A.hand = el("g", {}, A.g); A.hx = sd * 26; A.hy = -44; });
  b.insertBefore(p.armL.g, body);
  p.head = p.part(b, 0, -76);
  const H = p.head.g, hy = -104;
  [-1, 1].forEach(sd => el("path", { d: `M${sd * 18} ${hy - 26} L${sd * 32} ${hy - 50} L${sd * 36} ${hy - 20} Z`, fill: P, ...SK(3.5) }, H));
  el("ellipse", { cx: 0, cy: hy, rx: 32, ry: 30, fill: P, ...SK() }, H);
  el("ellipse", { cx: 0, cy: hy + 10, rx: 13, ry: 9, fill: PD, ...SK(3) }, H); [-4, 4].forEach(x => el("circle", { cx: x, cy: hy + 10, r: 2.5, fill: EI }, H));
  face(p, [0, hy - 6], { eyeDx: 13, eyeY: -2 });
  p.mouthY = hy + 22; p.mouthOpen = el("ellipse", { cx: 0, cy: hy + 22, rx: 5, ry: 4, fill: "#C9545A", ...SK(2.5) }, H);
  return p;
}
/* ---------- ウサギ（ちゃいろ） ---------- */
function makeRabbit() {
  const p = new Puppet(), b = p.body; const C = "#C9A27A", CL = "#F2E3CC";
  p.legL = p.part(b, -14, -36); p.legR = p.part(b, 14, -36);
  [p.legL, p.legR].forEach((L, i) => el("ellipse", { cx: i ? 18 : -18, cy: -14, rx: 20, ry: 13, fill: C, ...SK(4) }, L.g));
  p.armL = p.part(b, -26, -96);
  const body = el("g", {}, b);
  el("ellipse", { cx: 0, cy: -66, rx: 36, ry: 46, fill: C, ...SK() }, body); el("ellipse", { cx: 0, cy: -58, rx: 22, ry: 30, fill: CL }, body);
  p.armR = p.part(b, 26, -96);
  [p.armL, p.armR].forEach((A, i) => { const sd = i ? 1 : -1; el("ellipse", { cx: sd * 32, cy: -76, rx: 10, ry: 22, fill: C, ...SK(4) }, A.g); A.hand = el("g", {}, A.g); A.hx = sd * 32; A.hy = -58; });
  b.insertBefore(p.armL.g, body);
  p.head = p.part(b, 0, -104);
  const H = p.head.g, hy = -140;
  [-1, 1].forEach(sd => { el("ellipse", { cx: sd * 16, cy: hy - 70, rx: 13, ry: 42, fill: C, ...SK(4), transform: `rotate(${sd * 8} ${sd * 16} ${hy - 30})` }, H); el("ellipse", { cx: sd * 16, cy: hy - 68, rx: 6, ry: 28, fill: CL, transform: `rotate(${sd * 8} ${sd * 16} ${hy - 30})` }, H); });
  el("ellipse", { cx: 0, cy: hy, rx: 40, ry: 36, fill: C, ...SK() }, H); el("ellipse", { cx: 0, cy: hy + 14, rx: 18, ry: 12, fill: CL }, H);
  face(p, [0, hy - 2], { eyeDx: 15, eyeY: -2 });
  el("path", { d: `M-5 ${hy + 8} L5 ${hy + 8} L0 ${hy + 13} Z`, fill: "#C9545A" }, H);
  [-1, 1].forEach(sd => el("path", { d: `M${sd * 10} ${hy + 14} l${sd * 26} -4 M${sd * 10} ${hy + 18} l${sd * 26} 4`, stroke: EI, "stroke-width": 2 }, H)); // ひげ
  p.mouthY = hy + 22; p.mouthOpen = el("ellipse", { cx: 0, cy: hy + 22, rx: 6, ry: 5, fill: "#C9545A", ...SK(2.5) }, H);
  return p;
}
/* ---------- イーヨー（はいいろの ロバ、4本あし） ---------- */
function makeEeyore() {
  const p = new Puppet(), b = p.body; const C = "#9AA0A8", CL = "#C9CDD2", D = "#7A8088";
  p.legL = p.part(b, -42, -70); p.legR = p.part(b, -28, -70); p.armL = p.part(b, 30, -72); p.armR = p.part(b, 44, -72);
  [[p.legL, -42, 1], [p.armL, 30, 1], [p.legR, -28, 0], [p.armR, 44, 0]].forEach(([L, x, back]) => { el("rect", { x: x - 9, y: -76, width: 18, height: 72, rx: 8, fill: back ? D : C, ...SK(4) }, L.g); el("rect", { x: x - 10, y: -14, width: 20, height: 12, rx: 4, fill: "#4A4A52" }, L.g); });
  const body = el("g", {}, b);
  p.tail = el("g", {}, body); el("path", { d: "M-66 -96 Q-90 -80 -88 -40", ...NOF, stroke: EI, "stroke-width": 9, "stroke-linecap": "round" }, p.tail); el("path", { d: "M-94 -44 q6 14 12 0 q-6 8 -12 0 Z", fill: "#4A4A52", ...SK(2.5) }, p.tail); el("circle", { cx: -68, cy: -96, r: 5, fill: "#C9C3B8", ...SK(2) }, p.tail); // くぎで とめた しっぽ
  el("ellipse", { cx: 0, cy: -96, rx: 68, ry: 34, fill: C, ...SK() }, body); el("path", { d: "M-30 -70 Q0 -62 40 -70 Q30 -80 0 -78 Z", fill: CL }, body);
  b.insertBefore(p.legL.g, b.firstChild); b.insertBefore(p.armL.g, b.firstChild); b.appendChild(p.legR.g); b.appendChild(p.armR.g);
  p.head = p.part(b, 50, -112);
  const H = p.head.g, hx = 92, hy = -150;
  el("path", { d: `M44 -112 Q60 -140 ${hx - 10} ${hy + 4}`, ...NOF, stroke: EI, "stroke-width": 34, "stroke-linecap": "round" }, H); el("path", { d: `M44 -112 Q60 -140 ${hx - 10} ${hy + 4}`, ...NOF, stroke: C, "stroke-width": 25, "stroke-linecap": "round" }, H);
  el("path", { d: `M40 -120 Q56 -150 ${hx - 16} ${hy - 22}`, ...NOF, stroke: "#4A4A52", "stroke-width": 10, "stroke-linecap": "round" }, H); // たてがみ
  [[-1, -18], [1, 10]].forEach(([sd, dx]) => el("ellipse", { cx: hx + dx - 26, cy: hy - 10, rx: 10, ry: 30, fill: C, ...SK(4), transform: `rotate(${sd * 40 - 70} ${hx + dx - 26} ${hy - 10})` }, H)); // たれた みみ
  el("ellipse", { cx: hx, cy: hy, rx: 36, ry: 28, fill: C, ...SK() }, H); el("ellipse", { cx: hx + 22, cy: hy + 10, rx: 20, ry: 16, fill: CL, ...SK(3.5) }, H);
  [hx + 18, hx + 30].forEach(x => el("circle", { cx: x, cy: hy + 6, r: 2.5, fill: EI }, H));
  face(p, [hx - 6, hy - 8], { eyeDx: 11, eyeY: 0 });
  p.lids = el("path", { d: `M${hx - 26} ${hy - 12} h12 M${hx - 6} ${hy - 12} h12`, stroke: EI, "stroke-width": 3, opacity: 1 }, H); // ねむそうな まぶた
  p.mouthY = hy + 22; p.mouthOpen = el("ellipse", { cx: hx + 22, cy: hy + 22, rx: 6, ry: 4, fill: "#8C4A43", ...SK(2.5) }, H);
  p.swing = 1; p.walkSpd = 5;
  return p;
}
function bigTree(g, x, y, s = 1) { // はちの すの ある たかい 木
  const k = el("g", { transform: `translate(${x} ${y}) scale(${s})` }, g);
  el("path", { d: "M-50 0 Q-36 -300 -30 -620 L30 -620 Q36 -300 50 0 Z", fill: "#8B6342", ...SK(5) }, k);
  el("path", { d: "M-30 -420 L-160 -480 M30 -500 L150 -560", stroke: "#8B6342", "stroke-width": 22, "stroke-linecap": "round" }, k);
  [[0, -660, 140], [-140, -540, 90], [150, -600, 100], [-80, -720, 90], [90, -740, 90]].forEach(([dx, dy, r], i) => el("circle", { cx: dx, cy: dy, r, fill: ["#6AA64C", "#7DB55A", "#5E9A44"][i % 3], ...SK(5) }, k));
  const hive = el("g", { transform: "translate(110 -480)" }, k); el("ellipse", { cx: 0, cy: 0, rx: 34, ry: 46, fill: "#E8C36A", ...SK(4) }, hive); [-24, -8, 8, 24].forEach(y => el("path", { d: `M-30 ${y} Q0 ${y + 6} 30 ${y}`, ...NOF, stroke: "#B8944E", "stroke-width": 4 }, hive)); el("circle", { cx: 0, cy: 14, r: 8, fill: "#3B2E2A" }, hive);
  return k;
}
function gorse(g, x, y) { const k = el("g", { transform: `translate(${x} ${y})` }, g); [[-60, -30, 50], [0, -50, 60], [60, -30, 50]].forEach(([dx, dy, r]) => el("circle", { cx: dx, cy: dy, r, fill: "#4E7A3E", ...SK(4) }, k)); for (let i = 0; i < 14; i++) el("circle", { cx: -90 + i * 14, cy: -40 - (i % 3) * 20, r: 6, fill: "#F2C64E" }, k); for (let i = 0; i < 10; i++) el("path", { d: `M${-80 + i * 18} ${-60 - (i % 2) * 22} l-6 -12`, stroke: "#2E4A28", "stroke-width": 3 }, k); return k; } // とげの ある しげみ
function poohHouse(g, x, y) { const k = el("g", { transform: `translate(${x} ${y})` }, g); el("path", { d: "M-110 0 Q-100 -260 -90 -360 L90 -360 Q100 -260 110 0 Z", fill: "#9A6E48", ...SK(5) }, k); el("path", { d: "M-40 0 L-40 -110 Q0 -150 40 -110 L40 0 Z", fill: "#E8C36A", ...SK(4) }, k); el("circle", { cx: 26, cy: -56, r: 5, fill: EI }, k); el("rect", { x: -60, y: -230, width: 50, height: 50, rx: 8, fill: "#FFF3C8", ...SK(4) }, k); [[0, -420, 120], [-100, -360, 80], [100, -360, 80]].forEach(([dx, dy, r], i) => el("circle", { cx: dx, cy: dy, r, fill: ["#6AA64C", "#7DB55A", "#5E9A44"][i % 3], ...SK(5) }, k)); return k; }
function rabbitHill(g, x, y) { const k = el("g", { transform: `translate(${x} ${y})` }, g); el("path", { d: "M-420 0 Q-300 -300 0 -320 Q300 -300 420 0 Z", fill: "#9CCB78", ...SK(5) }, k); el("ellipse", { cx: 0, cy: -110, rx: 110, ry: 100, fill: "#4A3A2A", ...SK(5) }, k); el("ellipse", { cx: 0, cy: -110, rx: 92, ry: 84, fill: "#2B2018" }, k); return k; }
function thistle(g, x, y) { const k = el("g", { transform: `translate(${x} ${y})` }, g); el("path", { d: "M0 0 V-70", stroke: "#5E8A44", "stroke-width": 6 }, k); el("circle", { cx: 0, cy: -80, r: 14, fill: "#B07AC9", ...SK(3) }, k); el("path", { d: "M-10 -30 l-16 -10 M10 -40 l16 -10", stroke: "#5E8A44", "stroke-width": 5 }, k); return k; }
