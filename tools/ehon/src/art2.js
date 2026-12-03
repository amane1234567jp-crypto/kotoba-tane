/* ================= えほんの 絵（ももたろう あと）：あたらしい キャラと 道具 =================
   ももたろう（男の子）・いぬ・さる・きじ・おに（あか・あお）。作り方は art.js と おなじ 人形（Puppet）。 */

/* ---------- ももたろう（男の子） ---------- */
function makeMomo() {
  const p = new Puppet(), b = p.body;
  const SKIN = "#F6D2AE", SKD = "#E3AE86", HAORI = "#E8674E", HAORID = "#C24E3A", HAKAMA = "#3E5A8A", HAIR = "#2F2826";
  p.legL = p.part(b, -15, -50); p.legR = p.part(b, 15, -50);
  [p.legL, p.legR].forEach((L, i) => { const x = i ? 15 : -15;
    el("path", { d: `M${x - 18} -60 L${x - 16} -14 L${x + 16} -14 L${x + 18} -60 Z`, fill: HAKAMA, ...SK() }, L.g); // はかま
    el("path", { d: `M${x - 2} -56 L${x} -16`, stroke: "#2E4568", "stroke-width": 3 }, L.g);
    el("ellipse", { cx: x + (i ? 5 : -5), cy: -6, rx: 17, ry: 7, fill: "#D9B26A", ...SK(4) }, L.g); });
  p.armL = p.part(b, -36, -138);
  const body = el("g", {}, b);
  el("path", { d: "M-40 -146 Q0 -158 40 -146 Q50 -104 46 -60 Q0 -52 -46 -60 Q-50 -104 -40 -146 Z", fill: HAORI, ...SK() }, body); // じんばおり
  const plainT = el("path", { d: "M-40 -146 Q0 -158 40 -146 Q50 -104 46 -60 Q0 -52 -46 -60 Q-50 -104 -40 -146 Z", fill: "#7FA0C2", ...SK(), opacity: 0 }, body); // ふだんぎ（たびだつ まえ）
  el("path", { d: "M-18 -150 L2 -110 L20 -148", fill: "#F7F1E3", ...SK(4) }, body);
  el("path", { d: "M-26 -148 L2 -100 M26 -148 L2 -100", ...NOF, stroke: HAORID, "stroke-width": 7, "stroke-linecap": "round" }, body);
  el("path", { d: "M-46 -74 Q0 -66 46 -74 L46 -60 Q0 -52 -46 -60 Z", fill: "#F2D06B", ...SK(4) }, body); // おび
  // むねの もものの もん
  const crest = el("g", {}, body);
  el("circle", { cx: -22, cy: -112, r: 13, fill: "#FFF3E6", ...SK(3) }, crest);
  el("path", { d: "M-22 -120 Q-31 -118 -31 -110 Q-29 -102 -22 -102 Q-15 -102 -13 -110 Q-13 -118 -22 -120 Z", fill: "#FF9EA6", ...SK(2.5) }, crest);
  el("path", { d: "M-22 -120 l4 -5", stroke: "#5E9443", "stroke-width": 3, "stroke-linecap": "round" }, crest);
  // こしの きびだんごの ふくろ
  p.bag = el("g", { opacity: 0 }, body);
  el("path", { d: "M30 -66 Q48 -66 50 -46 Q48 -30 32 -30 Q20 -32 22 -48 Z", fill: "#D9A65A", ...SK(4) }, p.bag);
  el("path", { d: "M26 -62 Q36 -56 46 -62", ...NOF, stroke: "#8B5E34", "stroke-width": 3 }, p.bag);
  p.armR = p.part(b, 36, -138);
  const plainS = [];
  const sleeve = (A, sd) => {
    el("path", { d: `M${sd * 30} -148 Q${sd * 52} -138 ${sd * 52} -104 Q${sd * 52} -80 ${sd * 40} -78 Q${sd * 26} -80 ${sd * 28} -104 Z`, fill: HAORI, ...SK() }, A.g);
    plainS.push(el("path", { d: `M${sd * 30} -148 Q${sd * 52} -138 ${sd * 52} -104 Q${sd * 52} -80 ${sd * 40} -78 Q${sd * 26} -80 ${sd * 28} -104 Z`, fill: "#7FA0C2", ...SK(), opacity: 0 }, A.g));
    A.hand = el("g", {}, A.g); el("circle", { cx: sd * 40, cy: -70, r: 11, fill: SKIN, ...SK(4) }, A.hand); A.hx = sd * 40; A.hy = -70; };
  sleeve(p.armL, -1); sleeve(p.armR, 1);
  b.insertBefore(p.armL.g, body);
  p.head = p.part(b, 0, -150);
  const H = p.head.g, hy = -204;
  el("path", { d: `M-14 ${hy - 62} Q0 ${hy - 92} 14 ${hy - 62} Z`, fill: HAIR, ...SK(4) }, H); // ちょんまげ
  el("ellipse", { cx: 0, cy: hy - 58, rx: 12, ry: 6, fill: "#E5655A", ...SK(3) }, H);
  [-1, 1].forEach(sd => el("ellipse", { cx: sd * 54, cy: hy + 6, rx: 11, ry: 13, fill: SKIN, ...SK(4) }, H));
  el("ellipse", { cx: 0, cy: hy, rx: 54, ry: 52, fill: SKIN, ...SK() }, H);
  el("path", { d: `M-56 ${hy + 2} Q-60 ${hy - 54} 0 ${hy - 56} Q60 ${hy - 54} 56 ${hy + 2} Q46 ${hy - 20} 30 ${hy - 26} Q34 ${hy - 14} 22 ${hy - 6} Q16 ${hy - 26} 0 ${hy - 30} Q-14 ${hy - 26} -22 ${hy - 8} Q-32 ${hy - 16} -30 ${hy - 26} Q-48 ${hy - 20} -56 ${hy + 2} Z`, fill: HAIR, ...SK() }, H);
  // はちまき（もも の しるし）
  const band = el("g", {}, H);
  el("path", { d: `M-56 ${hy - 20} Q0 ${hy - 40} 56 ${hy - 20} L55 ${hy - 6} Q0 ${hy - 26} -55 ${hy - 6} Z`, fill: "#FFFFFF", ...SK(4) }, band);
  el("path", { d: `M0 ${hy - 34} Q-8 ${hy - 33} -8 ${hy - 26} Q-6 ${hy - 19} 0 ${hy - 19} Q6 ${hy - 19} 8 ${hy - 26} Q8 ${hy - 33} 0 ${hy - 34} Z`, fill: "#FF8F9A", ...SK(2.5) }, band);
  p.tie = el("path", { d: `M-54 ${hy - 14} Q-80 ${hy - 26} -90 ${hy - 6} M-54 ${hy - 12} Q-76 ${hy} -84 ${hy + 18}`, ...NOF, stroke: "#FFFFFF", "stroke-width": 9, "stroke-linecap": "round" }, band);
  el("path", { d: `M-54 ${hy - 14} Q-80 ${hy - 26} -90 ${hy - 6} M-54 ${hy - 12} Q-76 ${hy} -84 ${hy + 18}`, ...NOF, stroke: EI, "stroke-width": 2, opacity: .5 }, band);
  face(p, [0, hy], { eyeDx: 19, eyeY: 6 });
  el("path", { d: `M-32 ${hy - 6} Q-21 ${hy - 11} -10 ${hy - 6} M32 ${hy - 6} Q21 ${hy - 11} 10 ${hy - 6}`, ...NOF, ...SK(5) }, H); // まゆ（げんきに）
  p.mouthY = hy + 28; p.mouthOpen = el("path", { d: `M-12 ${hy + 24} Q0 ${hy + 40} 12 ${hy + 24} Z`, fill: "#A4504A", ...SK(3.5) }, H);
  p.setGear = on => { // たびの したく（はちまき・じんばおり・もんの もも）。たびだつ まえは ふだんぎ
    [crest, band].forEach(e => e.setAttribute("opacity", on ? 1 : 0)); [plainT, ...plainS].forEach(e => e.setAttribute("opacity", on ? 0 : 1)); };
  return p;
}
function nobori(g) { // のぼり「にっぽんいち」（せなかに さす）
  const k = el("g", {}, g);
  el("path", { d: "M0 0 V-250", stroke: "#8B6342", "stroke-width": 9, "stroke-linecap": "round" }, k);
  const f = el("g", {}, k); el("path", { d: "M-4 -240 H-66 V-60 H-4 Z", fill: "#FFFDF4", ...SK(4) }, f); // はたは うしろがわ（あたまに かくれない）
  el("path", { d: "M-4 -240 H-66 V-226 H-4 Z", fill: "#E5655A" }, f);
  [..."にっぽんいち"].forEach((ch, i) => { const t = el("text", { x: -35, y: -200 + i * 26, "text-anchor": "middle", "font-size": 24, "font-weight": 900, "font-family": "Zen Maru Gothic, sans-serif", fill: EI }, f); t.textContent = ch; });
  TICK.add(() => f.setAttribute("transform", `skewY(${(Math.sin(now() * 3) * 2).toFixed(2)})`));
  return k;
}
function dangoBag(g) { const k = el("g", {}, g); el("path", { d: "M-24 -10 Q-30 -46 0 -48 Q30 -46 24 -10 Q20 6 0 6 Q-20 6 -24 -10 Z", fill: "#D9A65A", ...SK(4) }, k); el("path", { d: "M-16 -40 Q0 -30 16 -40", ...NOF, stroke: "#8B5E34", "stroke-width": 4 }, k); return k; }
function dango(g, x, y, s = 1) { const k = el("g", { transform: `translate(${x} ${y}) scale(${s})` }, g); el("circle", { r: 16, fill: "#F4D27A", ...SK(4) }, k); el("ellipse", { cx: -5, cy: -6, rx: 5, ry: 3, fill: "#FFF6D6" }, k); return k; }
function dangoPlate(g, x, y) { const k = el("g", { transform: `translate(${x} ${y})` }, g); el("ellipse", { cx: 0, cy: 0, rx: 80, ry: 20, fill: "#F2EEE4", ...SK(4) }, k); [[-36, -14], [-8, -16], [20, -14], [46, -10], [-22, -36], [8, -38], [34, -32]].forEach(([dx, dy]) => dango(k, dx, dy, .9)); return k; }

/* ---------- いぬ（しばいぬ・4本あし、よこむき） ---------- */
function makeInu() {
  const p = new Puppet(), b = p.body; const C = "#E0A15A", W = "#FFF3E2", D = "#B97A3C";
  p.legL = p.part(b, -38, -62); p.legR = p.part(b, -26, -62); p.armL = p.part(b, 30, -64); p.armR = p.part(b, 44, -64);
  [[p.legL, -38, 1], [p.armL, 30, 1], [p.legR, -26, 0], [p.armR, 44, 0]].forEach(([L, x, back]) => { el("rect", { x: x - 9, y: -66, width: 18, height: 64, rx: 8, fill: back ? D : C, ...SK(4) }, L.g); el("ellipse", { cx: x + 3, cy: -3, rx: 12, ry: 7, fill: W, ...SK(3.5) }, L.g); });
  const body = el("g", {}, b);
  p.tail = el("g", {}, body); el("path", { d: "M-58 -86 Q-92 -120 -70 -142 Q-48 -150 -50 -126 Q-56 -112 -44 -100 Z", fill: C, ...SK(4) }, p.tail); el("path", { d: "M-66 -136 Q-56 -140 -56 -128", ...NOF, stroke: W, "stroke-width": 6, "stroke-linecap": "round" }, p.tail);
  el("ellipse", { cx: 0, cy: -82, rx: 64, ry: 34, fill: C, ...SK() }, body);
  el("path", { d: "M-30 -60 Q0 -50 40 -60 Q30 -70 0 -66 Q-20 -66 -30 -60 Z", fill: W }, body);
  b.insertBefore(p.legR.g, body); b.insertBefore(p.armR.g, body); // おくの あしは からだの うしろ
  b.insertBefore(p.legL.g, b.firstChild); b.insertBefore(p.armL.g, b.firstChild);
  b.appendChild(p.legR.g); b.appendChild(p.armR.g); // てまえの あしは まえ
  p.head = p.part(b, 44, -96);
  const H = p.head.g, hx = 64, hy = -128;
  [[-1, -24], [1, 22]].forEach(([sd, dx]) => el("path", { d: `M${hx + dx - 14} ${hy - 26} L${hx + dx} ${hy - 62} L${hx + dx + 14} ${hy - 24} Z`, fill: C, ...SK(4) }, H)); // みみ
  el("ellipse", { cx: hx, cy: hy, rx: 44, ry: 40, fill: C, ...SK() }, H);
  el("path", { d: `M${hx - 30} ${hy + 6} Q${hx} ${hy + 44} ${hx + 34} ${hy + 6} Q${hx + 20} ${hy + 18} ${hx} ${hy + 16} Q${hx - 16} ${hy + 18} ${hx - 30} ${hy + 6} Z`, fill: W }, H);
  el("ellipse", { cx: hx + 26, cy: hy + 12, rx: 22, ry: 16, fill: W, ...SK(4) }, H); // はな まわり
  el("ellipse", { cx: hx + 38, cy: hy + 6, rx: 8, ry: 6, fill: EI }, H);
  face(p, [hx - 2, hy - 6], { eyeDx: 15, eyeY: -2 });
  p.mouthY = hy + 24; p.mouthOpen = el("ellipse", { cx: hx + 28, cy: hy + 24, rx: 7, ry: 6, fill: "#C9545A", ...SK(3) }, H);
  p.swing = 1; p.wag = 1; p.extra.push((dt, t) => p.tail.setAttribute("transform", `rotate(${(Math.sin(t * 14) * 14 * p.wag).toFixed(1)} -52 -96)`));
  return p;
}

/* ---------- さる ---------- */
function makeSaru() {
  const p = new Puppet(), b = p.body; const F = "#9C6B45", FD = "#7E5434", K = "#F2C6A0";
  p.legL = p.part(b, -14, -46); p.legR = p.part(b, 14, -46);
  [p.legL, p.legR].forEach((L, i) => { const x = i ? 14 : -14; el("rect", { x: x - 10, y: -50, width: 20, height: 46, rx: 9, fill: F, ...SK(4) }, L.g); el("ellipse", { cx: x + (i ? 5 : -5), cy: -5, rx: 14, ry: 7, fill: K, ...SK(3.5) }, L.g); });
  const body = el("g", {}, b);
  p.tail = el("path", { d: "M-30 -60 Q-90 -60 -86 -120 Q-82 -150 -60 -140", ...NOF, stroke: EI, "stroke-width": 16, "stroke-linecap": "round" }, body);
  el("path", { d: "M-30 -60 Q-90 -60 -86 -120 Q-82 -150 -60 -140", ...NOF, stroke: F, "stroke-width": 9, "stroke-linecap": "round" }, body);
  el("ellipse", { cx: 0, cy: -88, rx: 38, ry: 46, fill: F, ...SK() }, body);
  el("ellipse", { cx: 0, cy: -80, rx: 24, ry: 30, fill: K }, body);
  p.armL = p.part(b, -32, -118); p.armR = p.part(b, 32, -118);
  [p.armL, p.armR].forEach((A, i) => { const sd = i ? 1 : -1; el("path", { d: `M${sd * 30} -124 Q${sd * 46} -90 ${sd * 42} -50`, ...NOF, stroke: EI, "stroke-width": 20, "stroke-linecap": "round" }, A.g); el("path", { d: `M${sd * 30} -124 Q${sd * 46} -90 ${sd * 42} -50`, ...NOF, stroke: F, "stroke-width": 13, "stroke-linecap": "round" }, A.g);
    A.hand = el("g", {}, A.g); el("circle", { cx: sd * 42, cy: -46, r: 10, fill: K, ...SK(3.5) }, A.hand); A.hx = sd * 42; A.hy = -46; });
  b.insertBefore(p.armL.g, body);
  p.head = p.part(b, 0, -130);
  const H = p.head.g, hy = -170;
  [-1, 1].forEach(sd => { el("circle", { cx: sd * 48, cy: hy, r: 16, fill: K, ...SK(4) }, H); });
  el("circle", { cx: 0, cy: hy, r: 46, fill: F, ...SK() }, H);
  el("path", { d: `M-34 ${hy + 4} Q-36 ${hy - 30} -14 ${hy - 26} Q0 ${hy - 20} 14 ${hy - 26} Q36 ${hy - 30} 34 ${hy + 4} Q36 ${hy + 38} 0 ${hy + 40} Q-36 ${hy + 38} -34 ${hy + 4} Z`, fill: K, ...SK(4) }, H); // ハートの かお
  face(p, [0, hy - 4], { eyeDx: 15, eyeY: 0 });
  el("path", { d: `M-5 ${hy + 12} h10`, stroke: SKD_OF(K), "stroke-width": 4, "stroke-linecap": "round" }, H);
  p.mouthY = hy + 26; p.mouthOpen = el("path", { d: `M-12 ${hy + 22} Q0 ${hy + 36} 12 ${hy + 22} Z`, fill: "#A4504A", ...SK(3) }, H);
  return p;
}
const SKD_OF = c => mixHex(c, "#7E5434", .45);

/* ---------- きじ（とり。armR＝はね） ---------- */
function makeKiji() {
  const p = new Puppet(), b = p.body;
  p.legL = p.part(b, -8, -40); p.legR = p.part(b, 8, -40);
  [p.legL, p.legR].forEach((L, i) => { const x = i ? 8 : -8; el("path", { d: `M${x} -44 L${x} -4 M${x} -4 l12 0 M${x} -4 l-8 4`, ...NOF, stroke: "#E0A040", "stroke-width": 6, "stroke-linecap": "round" }, L.g); });
  const body = el("g", {}, b);
  [["#8B6B45", -70], ["#A98458", -58], ["#7A5C3B", -82]].forEach(([c, a]) => { el("path", { d: `M-30 -70 L${-150} ${a - 40} L${-146} ${a - 22} Z`, fill: c, ...SK(3.5) }, body); }); // ながい おばね
  el("path", { d: "M-120 -108 l8 6 M-100 -100 l8 6 M-80 -92 l8 6", stroke: "#3B2E2A", "stroke-width": 3 }, body);
  el("ellipse", { cx: 0, cy: -72, rx: 46, ry: 34, fill: "#3F8A6A", ...SK() }, body);
  el("path", { d: "M-20 -48 Q10 -40 36 -56", ...NOF, stroke: "#2E6B52", "stroke-width": 5, "stroke-linecap": "round" }, body);
  p.armL = p.part(b, 0, -86); p.armR = p.part(b, 0, -86);
  p.wing = el("path", { d: "M-6 -92 Q-60 -96 -64 -64 Q-34 -50 10 -70 Z", fill: "#8E6D47", ...SK(4) }, p.armR.g);
  el("path", { d: "M-50 -70 l14 -4 M-40 -62 l14 -4", stroke: "#F2E3C4", "stroke-width": 3 }, p.armR.g);
  p.head = p.part(b, 28, -96);
  const H = p.head.g, hx = 40, hy = -122;
  el("path", { d: `M${hx - 14} ${hy + 18} Q${hx - 20} ${hy + 40} ${hx - 2} ${hy + 46} L${hx + 14} ${hy + 22} Z`, fill: "#2C6F86", ...SK(4) }, H); // くび
  el("ellipse", { cx: hx, cy: hy, rx: 26, ry: 24, fill: "#2B6A4E", ...SK() }, H);
  el("ellipse", { cx: hx + 6, cy: hy, rx: 14, ry: 16, fill: "#E04848", ...SK(3) }, H); // あかい かお
  el("path", { d: `M${hx + 22} ${hy - 4} L${hx + 44} ${hy + 4} L${hx + 22} ${hy + 10} Z`, fill: "#F2C64E", ...SK(3.5) }, H); // くちばし
  p.eyes = [(() => { const g = el("g", {}, H), cx = hx + 8, cy = hy - 4; el("circle", { cx, cy, r: 6.5, fill: EI }, g); el("circle", { cx: cx - 2, cy: cy - 2, r: 2, fill: "#fff" }, g); return { g, cx, cy }; })()];
  p.happyG = el("path", { d: `M${hx} ${hy - 2} Q${hx + 8} ${hy - 12} ${hx + 16} ${hy - 2}`, ...NOF, ...SK(4), opacity: 0 }, H);
  p.flap = 0; p.swing = 0; p.extra.push((dt, t) => { if (p.flap) p.sp.armR.t = Math.sin(t * 22) * 40 - 20; });
  return p;
}

/* ---------- おに ---------- */
function makeOni(col = "#E3584A") {
  const p = new Puppet(), b = p.body; const SKD = mixHex(col, "#3B2E2A", .2), TORA = "#F2C14E";
  p.legL = p.part(b, -22, -60); p.legR = p.part(b, 22, -60);
  [p.legL, p.legR].forEach((L, i) => { const x = i ? 22 : -22; el("rect", { x: x - 15, y: -66, width: 30, height: 62, rx: 12, fill: col, ...SK() }, L.g); el("ellipse", { cx: x + (i ? 6 : -6), cy: -5, rx: 19, ry: 8, fill: SKD, ...SK(4) }, L.g); });
  p.armL = p.part(b, -50, -160);
  const body = el("g", {}, b);
  el("ellipse", { cx: 0, cy: -118, rx: 64, ry: 66, fill: col, ...SK() }, body);
  el("ellipse", { cx: 0, cy: -104, rx: 38, ry: 36, fill: mixHex(col, "#FFFFFF", .25) }, body); // おなか
  el("path", { d: "M-60 -86 Q0 -70 60 -86 L58 -52 Q0 -40 -58 -52 Z", fill: TORA, ...SK() }, body); // とらの パンツ
  [[-40, -84], [-14, -78], [12, -78], [38, -84]].forEach(([x, y]) => el("path", { d: `M${x} ${y} q4 12 -2 24`, ...NOF, stroke: EI, "stroke-width": 6, "stroke-linecap": "round" }, body));
  p.armR = p.part(b, 50, -160);
  [p.armL, p.armR].forEach((A, i) => { const sd = i ? 1 : -1; el("path", { d: `M${sd * 46} -168 Q${sd * 80} -130 ${sd * 70} -88`, ...NOF, stroke: EI, "stroke-width": 34, "stroke-linecap": "round" }, A.g); el("path", { d: `M${sd * 46} -168 Q${sd * 80} -130 ${sd * 70} -88`, ...NOF, stroke: col, "stroke-width": 25, "stroke-linecap": "round" }, A.g);
    A.hand = el("g", {}, A.g); el("circle", { cx: sd * 70, cy: -80, r: 17, fill: col, ...SK(4) }, A.hand); A.hx = sd * 70; A.hy = -80; });
  b.insertBefore(p.armL.g, body);
  p.head = p.part(b, 0, -176);
  const H = p.head.g, hy = -236;
  [-1, 1].forEach(sd => el("path", { d: `M${sd * 26} ${hy - 44} L${sd * 40} ${hy - 96} L${sd * 50} ${hy - 40} Z`, fill: "#F7E7B0", ...SK(4) }, H)); // つの
  el("ellipse", { cx: 0, cy: hy, rx: 62, ry: 56, fill: col, ...SK() }, H);
  [-46, -24, 0, 24, 46].forEach((x, i) => el("circle", { cx: x, cy: hy - 48 + Math.abs(x) * .2, r: 16, fill: "#3B2E2A" }, H)); // ちぢれ げ
  face(p, [0, hy], { eyeDx: 22, eyeY: 2 });
  p.eyes.forEach(e => { const w = el("circle", { cx: e.cx, cy: e.cy, r: 13, fill: "#FFFFFF", ...SK(3.5) }, e.g); e.g.insertBefore(w, e.g.firstChild); });
  p.brows = el("path", { d: `M-40 ${hy - 22} L-10 ${hy - 12} M40 ${hy - 22} L10 ${hy - 12}`, ...NOF, ...SK(7) }, H);
  p.sadBrows = el("path", { d: `M-40 ${hy - 12} L-10 ${hy - 22} M40 ${hy - 12} L10 ${hy - 22}`, ...NOF, ...SK(7), opacity: 0 }, H);
  el("ellipse", { cx: 0, cy: hy + 14, rx: 11, ry: 8, fill: SKD, ...SK(3.5) }, H);
  p.mouthY = hy + 34; p.mouthOpen = el("path", { d: `M-22 ${hy + 28} Q0 ${hy + 48} 22 ${hy + 28} Z`, fill: "#7A2E2A", ...SK(3.5) }, H);
  [-1, 1].forEach(sd => el("path", { d: `M${sd * 12} ${hy + 29} l${sd * 4} 9 l${sd * 4} -8`, fill: "#FFFFFF", ...SK(2.5) }, H)); // きば
  p.tears = el("g", { opacity: 0 }, H); [-1, 1].forEach(sd => el("path", { d: `M${sd * 30} ${hy + 10} q${sd * 6} 16 0 22 q${-sd * 6} -6 0 -22 Z`, fill: "#9AD3E6", ...SK(2.5) }, p.tears));
  p.sad = v => { p.sadBrows.setAttribute("opacity", v ? 1 : 0); p.brows.setAttribute("opacity", v ? 0 : 1); p.tears.setAttribute("opacity", v ? 1 : 0); };
  return p;
}
function kanabou(g) { const k = el("g", {}, g); el("path", { d: "M-10 10 L-16 -150 Q0 -166 16 -150 L10 10 Z", fill: "#55525A", ...SK(4) }, k); for (let i = 0; i < 6; i++) el("circle", { cx: (i % 2 ? 6 : -6), cy: -30 - i * 20, r: 4.5, fill: "#C9C3B8" }, k); return k; }

/* ---------- のりもの・たからもの ---------- */
function boat(g) { // こぶね（ほ つき）
  const k = el("g", {}, g);
  el("path", { d: "M0 -20 V-250", stroke: "#8B6342", "stroke-width": 10 }, k);
  el("path", { d: "M8 -240 Q110 -170 96 -60 L8 -60 Z", fill: "#FFFDF4", ...SK(4) }, k);
  el("path", { d: "M28 -150 Q44 -160 58 -150 Q60 -132 44 -126 Q28 -132 28 -150 Z", fill: "#FF8F9A", ...SK(3) }, k); // ほの もも
  k.hull = el("path", { d: "M-260 -60 L260 -60 Q230 20 150 26 L-150 26 Q-230 20 -260 -60 Z", fill: "#A0703F", ...SK(5) }, k);
  el("path", { d: "M-236 -30 H236", stroke: "#7A5230", "stroke-width": 5 }, k);
  return k;
}
function treasure(g, s = 1) { // たからの やま
  const k = el("g", { transform: `scale(${s})` }, g);
  el("path", { d: "M-90 0 L-80 -70 L80 -70 L90 0 Z", fill: "#B5733C", ...SK() }, k); // はこ
  el("path", { d: "M-80 -70 L80 -70 L70 -100 L-70 -100 Z", fill: "#C9874A", ...SK() }, k);
  [[-50, -96], [-20, -108], [14, -104], [44, -98], [-4, -122]].forEach(([x, y], i) => { el("ellipse", { cx: x, cy: y, rx: 18, ry: 11, fill: "#F2C64E", ...SK(3.5) }, k); el("ellipse", { cx: x, cy: y, rx: 10, ry: 5, ...NOF, stroke: "#C9963A", "stroke-width": 2 }, k); }); // こばん
  el("path", { d: "M50 -110 Q58 -150 70 -140 M60 -120 Q76 -136 84 -126 M54 -112 Q40 -140 30 -136", ...NOF, stroke: "#E5655A", "stroke-width": 8, "stroke-linecap": "round" }, k); // さんご
  el("rect", { x: -76, y: -150, width: 40, height: 26, rx: 6, fill: "#D9A65A", ...SK(4), transform: "rotate(-20 -56 -137)" }, k); el("path", { d: "M-50 -128 L-34 -96", stroke: "#8B5E34", "stroke-width": 7, "stroke-linecap": "round" }, k); // こづち
  el("path", { d: "M-60 -40 h120", stroke: "#8B5E34", "stroke-width": 5 }, k);
  return k;
}
function cart(g) { const k = el("g", {}, g); el("rect", { x: -120, y: -60, width: 240, height: 30, rx: 6, fill: "#A0703F", ...SK(5) }, k); el("path", { d: "M120 -46 L220 -30", stroke: "#8B6342", "stroke-width": 10, "stroke-linecap": "round" }, k);
  k.wheels = [-70, 70].map(x => { const w = el("g", { transform: `translate(${x} -16)` }, k); el("circle", { r: 34, fill: "#C9A060", ...SK(5) }, w); [0, 60, 120].forEach(a => el("path", { d: `M${Math.cos(a * Math.PI / 180) * -30} ${Math.sin(a * Math.PI / 180) * -30} L${Math.cos(a * Math.PI / 180) * 30} ${Math.sin(a * Math.PI / 180) * 30}`, stroke: "#8B6342", "stroke-width": 5 }, w)); return { w, x }; });
  return k; }
function fightCloud(g, x, y) { // けんかの けむり（ドタバタ）：たたかいは 見せずに けむりで あらわす
  const k = el("g", {}, g); const puffs = [];
  for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; puffs.push({ e: el("circle", { r: 70, fill: "#F4EEE2", ...SK(5) }, k), a, r: 90 + (i % 3) * 22 }); }
  const fx = el("g", {}, k);
  const bits = [["★", "#F2C64E"], ["！", "#E5404F"], ["★", "#FFFFFF"], ["！", "#E5404F"]].map(([t, c]) => { const e = el("text", { "font-size": 70, "text-anchor": "middle", "font-family": "Mochiy Pop One, sans-serif", fill: c, stroke: EI, "stroke-width": 4, "paint-order": "stroke" }, fx); e.textContent = t; return e; });
  const limbs = [0, 1, 2].map(i => el("path", { d: "M0 0 l60 -10", stroke: ["#E3584A", "#E0A15A", "#9C6B45"][i], "stroke-width": 22, "stroke-linecap": "round" }, k));
  k.on = true; TICK.add(dt => { if (!k.isConnected) return false; const t = now();
    puffs.forEach((p, i) => { const r = p.r + Math.sin(t * 9 + i) * 16; p.e.setAttribute("cx", (Math.cos(p.a + t * .8) * r * 1.3).toFixed(1)); p.e.setAttribute("cy", (Math.sin(p.a + t * .8) * r * .8).toFixed(1)); p.e.setAttribute("r", (64 + Math.sin(t * 11 + i * 2) * 12).toFixed(1)); });
    bits.forEach((b, i) => { const a = t * 3 + i * 1.6; b.setAttribute("x", (Math.cos(a) * 170).toFixed(1)); b.setAttribute("y", (Math.sin(a * 1.3) * 120 - 40).toFixed(1)); });
    limbs.forEach((l, i) => { const a = t * 6 + i * 2.1; l.setAttribute("transform", `translate(${(Math.cos(a) * 150).toFixed(1)} ${(Math.sin(a) * 90).toFixed(1)}) rotate(${(a * 57).toFixed(0)})`); });
    k.setAttribute("transform", `translate(${x + Math.sin(t * 13) * 10} ${y + Math.cos(t * 17) * 8})`); });
  return k;
}
function sea(g, y0) { // うみ（なみが うごく）
  el("rect", { x: -100, y: y0, width: 1800, height: 1200 - y0, fill: gradL("seaG", [[0, "#6FB7D8"], [1, "#3E86B8"]]) }, g);
  const W = [];
  for (let r = 0; r < 5; r++) { const y = y0 + 30 + r * 70, e = el("path", { ...NOF, stroke: "#DFF3FA", "stroke-width": 6 - r * .6, "stroke-linecap": "round", opacity: .8 }, g); W.push({ e, y, r }); }
  TICK.add(() => { const t = now(); W.forEach(w => { let d = ""; for (let x = -100; x < 1700; x += 120) { const o = Math.sin(t * 1.5 + x * .01 + w.r) * 8; d += `M${x + ((t * 30 * (w.r + 1)) % 120)} ${w.y + o} q30 -14 60 0 `; } w.e.setAttribute("d", d); }); });
}
function island(g, x, y, s) { // おにがしま
  const k = el("g", { transform: `translate(${x} ${y}) scale(${s})` }, g);
  el("path", { d: "M-260 0 Q-240 -120 -150 -150 L-120 -230 L-80 -160 Q-20 -200 30 -170 L70 -250 L100 -160 Q200 -140 250 0 Z", fill: "#6E6470", ...SK(6) }, k);
  el("path", { d: "M-120 -230 L-80 -160 M70 -250 L100 -160", ...NOF, stroke: "#4E4652", "stroke-width": 6 }, k);
  el("path", { d: "M-70 0 L-70 -90 Q0 -130 70 -90 L70 0 Z", fill: "#3B3340", ...SK(5) }, k); // もん
  el("path", { d: "M-90 -96 H90 M-80 -110 H80", stroke: "#B8453E", "stroke-width": 12, "stroke-linecap": "round" }, k);
  return k;
}
function moonNight(g, x, y) { el("circle", { cx: x, cy: y, r: 120, fill: gradR("mnG", [[0, "#FFF6C8", .5], [1, "#FFF6C8", 0]]) }, g); el("circle", { cx: x, cy: y, r: 56, fill: "#FFF3B8" }, g); }
