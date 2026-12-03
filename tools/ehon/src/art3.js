/* ================= えほんの 絵（うらしまたろう）：あたらしい キャラと 道具 =================
   うらしまたろう（わかい りょうし。setOld で おじいさんに なる）・こども・かめ・おとひめさま・たい・ひらめ・たまてばこ */

/* ---------- うらしまたろう ---------- */
function makeUra() {
  const p = new Puppet(), b = p.body;
  const SKIN = "#F2C9A0", SKD = "#DDA57A", KIMO = "#4B6FA5", KIMD = "#3A5888", HAIR = "#2F2826", MINO = "#C9A25E";
  p.legL = p.part(b, -14, -48); p.legR = p.part(b, 14, -48);
  [p.legL, p.legR].forEach((L, i) => { const x = i ? 14 : -14;
    el("rect", { x: x - 9, y: -52, width: 18, height: 46, rx: 8, fill: SKIN, ...SK(4) }, L.g);
    el("ellipse", { cx: x + (i ? 5 : -5), cy: -5, rx: 16, ry: 7, fill: "#D9B26A", ...SK(4) }, L.g); });
  p.armL = p.part(b, -36, -140);
  const body = el("g", {}, b);
  el("path", { d: "M-40 -148 Q0 -160 40 -148 Q50 -110 46 -70 Q0 -62 -46 -70 Q-50 -110 -40 -148 Z", fill: KIMO, ...SK() }, body);
  [[-24, -120], [8, -132], [26, -100], [-10, -92]].forEach(([x, y]) => el("path", { d: `M${x - 9} ${y} q4 -7 9 0 q4 -7 9 0`, ...NOF, stroke: "#DCE8F7", "stroke-width": 3.5, "stroke-linecap": "round" }, body)); // なみの もよう
  el("path", { d: "M-18 -152 L2 -112 L20 -150", fill: "#F7F1E3", ...SK(4) }, body);
  el("path", { d: "M-26 -150 L2 -102 M26 -150 L2 -102", ...NOF, stroke: KIMD, "stroke-width": 7, "stroke-linecap": "round" }, body);
  // こしみの（わらの スカート）
  el("path", { d: "M-50 -80 Q0 -90 50 -80 L54 -40 Q0 -30 -54 -40 Z", fill: MINO, ...SK(4) }, body);
  for (let x = -44; x <= 44; x += 11) el("path", { d: `M${x} -78 L${x + 2} -38`, stroke: "#A07C40", "stroke-width": 3, "stroke-linecap": "round" }, body);
  p.armR = p.part(b, 36, -140);
  const sleeve = (A, sd) => {
    el("path", { d: `M${sd * 30} -150 Q${sd * 50} -140 ${sd * 50} -108 Q${sd * 50} -86 ${sd * 38} -84 Q${sd * 26} -86 ${sd * 28} -108 Z`, fill: KIMO, ...SK() }, A.g);
    A.hand = el("g", {}, A.g); el("circle", { cx: sd * 38, cy: -76, r: 11, fill: SKIN, ...SK(4) }, A.hand); A.hx = sd * 38; A.hy = -76; };
  sleeve(p.armL, -1); sleeve(p.armR, 1);
  b.insertBefore(p.armL.g, body);
  p.head = p.part(b, 0, -152);
  const H = p.head.g, hy = -206;
  const knot = el("path", { d: `M-12 ${hy - 60} Q0 ${hy - 86} 12 ${hy - 60} Z`, fill: HAIR, ...SK(4) }, H); // まげ
  [-1, 1].forEach(sd => el("ellipse", { cx: sd * 54, cy: hy + 6, rx: 11, ry: 13, fill: SKIN, ...SK(4) }, H));
  el("ellipse", { cx: 0, cy: hy, rx: 54, ry: 52, fill: SKIN, ...SK() }, H);
  const young = el("g", {}, H), old = el("g", { opacity: 0 }, H); // かおの うえに かさねる
  el("path", { d: `M-56 ${hy + 4} Q-60 ${hy - 54} 0 ${hy - 56} Q60 ${hy - 54} 56 ${hy + 4} Q50 ${hy - 22} 28 ${hy - 28} Q14 ${hy - 20} 0 ${hy - 32} Q-14 ${hy - 20} -28 ${hy - 28} Q-50 ${hy - 22} -56 ${hy + 4} Z`, fill: HAIR, ...SK() }, young);
  // おじいさんの かみ・ひげ（setOld で でる）
  el("ellipse", { cx: -16, cy: hy - 36, rx: 14, ry: 7, fill: "#FFF3E2", opacity: .8 }, old);
  [-1, 1].forEach(sd => el("path", { d: `M${sd * 42} ${hy - 30} Q${sd * 68} ${hy - 12} ${sd * 58} ${hy + 16} Q${sd * 48} ${hy + 6} ${sd * 44} ${hy - 4} Z`, fill: "#F4F1EA", ...SK(4) }, old));
  face(p, [0, hy], { eyeDx: 19, eyeY: 4 });
  el("path", { d: `M-30 ${hy - 10} Q-20 ${hy - 15} -10 ${hy - 10} M30 ${hy - 10} Q20 ${hy - 15} 10 ${hy - 10}`, ...NOF, ...SK(4.5) }, young);
  [-1, 1].forEach(sd => el("path", { d: `M${sd * 8} ${hy - 22} Q${sd * 24} ${hy - 32} ${sd * 40} ${hy - 16} Q${sd * 24} ${hy - 22} ${sd * 10} ${hy - 15} Z`, fill: "#F4F1EA", ...SK(3.5) }, old));
  p.mouthY = hy + 28; p.mouthOpen = el("path", { d: `M-11 ${hy + 24} Q0 ${hy + 38} 11 ${hy + 24} Z`, fill: "#A4504A", ...SK(3.5) }, H);
  const beard = el("g", { opacity: 0 }, H); el("path", { d: `M-34 ${hy + 16} Q-40 ${hy + 56} -12 ${hy + 70} Q0 ${hy + 78} 12 ${hy + 70} Q40 ${hy + 56} 34 ${hy + 16} Q18 ${hy + 30} 0 ${hy + 24} Q-18 ${hy + 30} -34 ${hy + 16} Z`, fill: "#F4F1EA", ...SK(4) }, beard); // しろい ひげ（くちの まえ）
  p.setOld = k => { old.setAttribute("opacity", k); young.setAttribute("opacity", 1 - k); knot.setAttribute("fill", k ? "#F4F1EA" : HAIR); beard.setAttribute("opacity", k); };
  return p;
}
function rod(g) { // つりざお
  const k = el("g", {}, g);
  el("path", { d: "M0 0 L150 -230", stroke: "#B58A4A", "stroke-width": 7, "stroke-linecap": "round" }, k);
  [[30, -46], [70, -107], [110, -168]].forEach(([x, y]) => el("circle", { cx: x, cy: y, r: 4, fill: "#8B6342" }, k));
  k.line = el("path", { ...NOF, stroke: "#3B2E2A", "stroke-width": 2 }, k);
  return k;
}
function basket(g, x, y) { const k = el("g", { transform: `translate(${x} ${y})` }, g); el("path", { d: "M-34 -50 Q-40 0 -26 6 L26 6 Q40 0 34 -50 Z", fill: "#C9A060", ...SK(4) }, k); for (let i = -30; i <= 30; i += 10) el("path", { d: `M${i} -48 L${i * .8} 4`, stroke: "#9C7A44", "stroke-width": 3 }, k); el("ellipse", { cx: 0, cy: -50, rx: 34, ry: 9, fill: "#B8944E", ...SK(4) }, k); return k; }

/* ---------- こども（むらの 子） ---------- */
function makeKid(col = "#E5A04E", hairType = 0) {
  const p = new Puppet(), b = p.body; const SKIN = "#F6D2AE";
  p.legL = p.part(b, -10, -34); p.legR = p.part(b, 10, -34);
  [p.legL, p.legR].forEach((L, i) => { const x = i ? 10 : -10; el("rect", { x: x - 7, y: -38, width: 14, height: 34, rx: 6, fill: SKIN, ...SK(4) }, L.g); el("ellipse", { cx: x + (i ? 4 : -4), cy: -4, rx: 11, ry: 5, fill: "#D9B26A", ...SK(3.5) }, L.g); });
  p.armL = p.part(b, -26, -96);
  const body = el("g", {}, b);
  el("path", { d: "M-28 -102 Q0 -112 28 -102 Q36 -70 34 -36 Q0 -30 -34 -36 Q-36 -70 -28 -102 Z", fill: col, ...SK() }, body);
  el("path", { d: "M-12 -106 L2 -78 L14 -104", fill: "#F7F1E3", ...SK(3.5) }, body);
  el("path", { d: "M-32 -58 Q0 -52 32 -58", ...NOF, stroke: mixHex(col, "#3B2E2A", .3), "stroke-width": 7 }, body);
  p.armR = p.part(b, 26, -96);
  [p.armL, p.armR].forEach((A, i) => { const sd = i ? 1 : -1; el("path", { d: `M${sd * 22} -104 Q${sd * 38} -96 ${sd * 36} -70 Q${sd * 34} -56 ${sd * 26} -56 Q${sd * 18} -60 ${sd * 20} -76 Z`, fill: col, ...SK(4) }, A.g);
    A.hand = el("g", {}, A.g); el("circle", { cx: sd * 28, cy: -50, r: 9, fill: SKIN, ...SK(3.5) }, A.hand); A.hx = sd * 28; A.hy = -50; });
  b.insertBefore(p.armL.g, body);
  p.head = p.part(b, 0, -104);
  const H = p.head.g, hy = -146;
  el("ellipse", { cx: 0, cy: hy, rx: 44, ry: 42, fill: SKIN, ...SK() }, H);
  if (hairType === 0) el("path", { d: `M-46 ${hy + 2} Q-48 ${hy - 48} 0 ${hy - 48} Q48 ${hy - 48} 46 ${hy + 2} L38 ${hy - 14} Q0 ${hy - 24} -38 ${hy - 14} Z`, fill: "#2F2826", ...SK(4) }, H); // おかっぱ
  else if (hairType === 1) { el("path", { d: `M-44 ${hy - 4} Q-44 ${hy - 46} 0 ${hy - 46} Q44 ${hy - 46} 44 ${hy - 4} Q30 ${hy - 26} 0 ${hy - 28} Q-30 ${hy - 26} -44 ${hy - 4} Z`, fill: "#2F2826", ...SK(4) }, H); [-1, 1].forEach(sd => el("circle", { cx: sd * 44, cy: hy - 30, r: 13, fill: "#2F2826", ...SK(3.5) }, H)); } // ふたつ むすび
  else { el("path", { d: `M-40 ${hy - 14} Q-30 ${hy - 50} 0 ${hy - 46} Q30 ${hy - 50} 40 ${hy - 14} Q20 ${hy - 30} 0 ${hy - 26} Q-20 ${hy - 30} -40 ${hy - 14} Z`, fill: "#2F2826", ...SK(4) }, H); el("circle", { cx: 0, cy: hy - 50, r: 9, fill: "#2F2826" }, H); } // ぼうず＋ちょん
  face(p, [0, hy], { eyeDx: 15, eyeY: 4 });
  p.mouthY = hy + 22; p.mouthOpen = el("path", { d: `M-9 ${hy + 18} Q0 ${hy + 30} 9 ${hy + 18} Z`, fill: "#A4504A", ...SK(3) }, H);
  return p;
}
function stick(g) { const k = el("g", {}, g); el("path", { d: "M0 0 L80 -40", stroke: "#8B6342", "stroke-width": 7, "stroke-linecap": "round" }, k); return k; }

/* ---------- かめ（うみがめ、よこむき） ---------- */
function makeKame() {
  const p = new Puppet(), b = p.body; const SK1 = "#9BC48A", SH = "#7A8F4A", SHD = "#5E7038";
  p.legL = p.part(b, -60, -40); p.legR = p.part(b, -40, -40); p.armL = p.part(b, 40, -46); p.armR = p.part(b, 56, -46);
  const fl = (L, x, back, big) => el("path", { d: big ? `M${x - 6} -48 Q${x + 40} -30 ${x + 46} -6 Q${x + 18} -6 ${x - 10} -30 Z` : `M${x} -44 Q${x - 30} -26 ${x - 40} -6 Q${x - 14} -8 ${x + 8} -30 Z`, fill: back ? mixHex(SK1, "#3B2E2A", .2) : SK1, ...SK(4) }, L.g);
  fl(p.legL, -60, 1, 0); fl(p.armL, 40, 1, 1); fl(p.legR, -40, 0, 0); fl(p.armR, 56, 0, 1);
  const body = el("g", {}, b);
  el("path", { d: "M-90 -40 Q-84 -130 0 -136 Q84 -130 92 -40 Q0 -26 -90 -40 Z", fill: SH, ...SK() }, body); // こうら
  [[-46, -84], [0, -100], [44, -82], [-20, -60], [26, -58]].forEach(([x, y]) => el("path", { d: `M${x - 18} ${y} L${x - 9} ${y - 16} L${x + 9} ${y - 16} L${x + 18} ${y} L${x + 9} ${y + 14} L${x - 9} ${y + 14} Z`, fill: mixHex(SH, "#FFFFFF", .15), stroke: SHD, "stroke-width": 3 }, body));
  el("path", { d: "M-94 -40 Q0 -22 96 -40 L92 -28 Q0 -12 -92 -28 Z", fill: "#E8D9A8", ...SK(4) }, body); // はら
  b.insertBefore(p.legL.g, b.firstChild); b.insertBefore(p.armL.g, b.firstChild); b.appendChild(p.legR.g); b.appendChild(p.armR.g);
  p.head = p.part(b, 84, -60);
  const H = p.head.g, hx = 124, hy = -76;
  el("path", { d: `M80 -50 Q96 -76 ${hx - 10} ${hy}`, ...NOF, stroke: EI, "stroke-width": 30, "stroke-linecap": "round" }, H); el("path", { d: `M80 -50 Q96 -76 ${hx - 10} ${hy}`, ...NOF, stroke: SK1, "stroke-width": 22, "stroke-linecap": "round" }, H);
  el("ellipse", { cx: hx, cy: hy, rx: 34, ry: 28, fill: SK1, ...SK() }, H);
  face(p, [hx + 4, hy - 6], { eyeDx: 12, eyeY: 0 });
  p.mouthY = hy + 14; p.mouthOpen = el("path", { d: `M${hx + 4} ${hy + 10} Q${hx + 16} ${hy + 22} ${hx + 28} ${hy + 10} Z`, fill: "#A4504A", ...SK(3) }, H);
  p.tears = el("g", { opacity: 0 }, H); el("path", { d: `M${hx - 4} ${hy + 2} q6 14 0 20 q-6 -6 0 -20 Z`, fill: "#9AD3E6", ...SK(2.5) }, p.tears);
  p.swim = 0; p.swing = 0; p.extra.push((dt, t) => { if (p.swim) { const s = Math.sin(t * 5); p.sp.armL.t = s * 30; p.sp.armR.t = -s * 30; p.sp.legL.t = -s * 20; p.sp.legR.t = s * 20; } });
  return p;
}
function ride(kame, rider) { // かめの せなかに のる（すわった かたち）
  kame.body.appendChild(rider.root); place2(rider, -6, -120, .8, 1); rider.sp.legL.t = -70; rider.sp.legR.t = -60; rider.swing = 0; rider.sp.armL.t = -20; rider.sp.armR.t = -30;
}

/* ---------- おとひめさま ---------- */
function makeOto() {
  const p = new Puppet(), b = p.body; const SKIN = "#FAE0C8", HAIR = "#2B2230";
  p.legL = p.part(b, -12, -30); p.legR = p.part(b, 12, -30);
  [p.legL, p.legR].forEach((L, i) => el("ellipse", { cx: i ? 16 : -16, cy: -4, rx: 14, ry: 7, fill: "#FFFFFF", ...SK(3.5) }, L.g));
  const back = el("g", {}, b);
  el("path", { d: "M-44 -210 Q-70 -120 -56 -40 L56 -40 Q70 -120 44 -210 Z", fill: HAIR, ...SK() }, back); // ながい かみ
  p.armL = p.part(b, -38, -150);
  const body = el("g", {}, b);
  [["#7FC6A4", 74], ["#F2D06B", 66], ["#E86A8A", 58]].forEach(([c, w]) => el("path", { d: `M${-w * .55} -150 Q0 -162 ${w * .55} -150 Q${w} -70 ${w + 6} -8 Q0 4 ${-w - 6} -8 Q${-w} -70 ${-w * .55} -150 Z`, fill: c, ...SK(4.5) }, body)); // じゅうにひとえ
  el("path", { d: "M-16 -154 L2 -116 L18 -152", fill: "#FFFFFF", ...SK(3.5) }, body);
  el("path", { d: "M-50 -96 Q0 -86 50 -96", ...NOF, stroke: "#C9454F", "stroke-width": 9, "stroke-linecap": "round" }, body);
  p.scarf = el("path", { ...NOF, stroke: "#FFF1F6", "stroke-width": 12, "stroke-linecap": "round", opacity: .9 }, body); // はごろも
  p.armR = p.part(b, 38, -150);
  [p.armL, p.armR].forEach((A, i) => { const sd = i ? 1 : -1;
    el("path", { d: `M${sd * 30} -154 Q${sd * 66} -140 ${sd * 66} -96 Q${sd * 64} -62 ${sd * 44} -60 Q${sd * 26} -66 ${sd * 28} -104 Z`, fill: "#E86A8A", ...SK() }, A.g);
    A.hand = el("g", {}, A.g); el("circle", { cx: sd * 44, cy: -60, r: 10, fill: SKIN, ...SK(3.5) }, A.hand); A.hx = sd * 44; A.hy = -60; });
  b.insertBefore(p.armL.g, body);
  p.head = p.part(b, 0, -156);
  const H = p.head.g, hy = -206;
  el("ellipse", { cx: 0, cy: hy, rx: 50, ry: 50, fill: SKIN, ...SK() }, H);
  el("path", { d: `M-54 ${hy + 30} Q-62 ${hy - 54} 0 ${hy - 56} Q62 ${hy - 54} 54 ${hy + 30} Q48 ${hy - 10} 34 ${hy - 26} Q0 ${hy - 40} -34 ${hy - 26} Q-48 ${hy - 10} -54 ${hy + 30} Z`, fill: HAIR, ...SK() }, H);
  // かんむり
  el("path", { d: `M-30 ${hy - 50} L-22 ${hy - 78} L-8 ${hy - 58} L0 ${hy - 84} L8 ${hy - 58} L22 ${hy - 78} L30 ${hy - 50} Z`, fill: "#F2C64E", ...SK(3.5) }, H);
  [-22, 0, 22].forEach(x => el("circle", { cx: x, cy: hy - 60, r: 4.5, fill: "#E5404F" }, H));
  face(p, [0, hy], { eyeDx: 17, eyeY: 6 });
  p.eyes.forEach(e => el("path", { d: `M${e.cx - 9} ${e.cy - 9} l-4 -4 M${e.cx + 9} ${e.cy - 9} l4 -4`, ...NOF, ...SK(2.5) }, e.g)); // まつげ
  p.mouthY = hy + 26; p.mouthOpen = el("path", { d: `M-8 ${hy + 23} Q0 ${hy + 33} 8 ${hy + 23} Z`, fill: "#D9566A", ...SK(3) }, H);
  p.swing = 0; p.walkSpd = 6;
  p.extra.push((dt, t) => { const w = Math.sin(t * 1.6) * 14; p.scarf.setAttribute("d", `M-60 -120 Q-100 ${-80 + w} -84 ${-30 + w * .6} M60 -120 Q100 ${-80 - w} 84 ${-30 - w * .6}`); });
  return p;
}

/* ---------- さかな（たい・ひらめ・ちいさな さかな） ---------- */
function makeFish(kind, x, y, s = 1, face = 1) {
  const g = el("g"), inner = el("g", {}, g), tail = el("g", {}, inner);
  if (kind === "tai") {
    el("path", { d: "M-70 0 L-110 -30 L-104 0 L-110 30 Z", fill: "#E8676A", ...SK(4) }, tail);
    el("path", { d: "M-74 0 Q-40 -60 30 -46 Q80 -30 84 0 Q76 26 30 34 Q-40 40 -74 0 Z", fill: "#EE7A7C", ...SK() }, inner);
    el("path", { d: "M-30 -48 L-10 -76 L20 -50", fill: "#E8676A", ...SK(4) }, inner); // せびれ
    el("path", { d: "M-40 4 Q0 24 50 10", ...NOF, stroke: "#FFC9C2", "stroke-width": 6, "stroke-linecap": "round" }, inner);
    el("circle", { cx: 50, cy: -12, r: 7, fill: EI }, inner); el("circle", { cx: 48, cy: -14, r: 2.5, fill: "#fff" }, inner);
    el("path", { d: "M70 10 q8 4 12 -2", ...NOF, ...SK(3.5) }, inner);
  } else if (kind === "hirame") {
    el("path", { d: "M-70 0 L-104 -22 L-104 22 Z", fill: "#B8935E", ...SK(4) }, tail);
    el("ellipse", { cx: 0, cy: 0, rx: 78, ry: 46, fill: "#C9A46E", ...SK() }, inner);
    for (let i = -60; i <= 60; i += 12) el("circle", { cx: i, cy: (i % 24 ? -38 : 38), r: 5, fill: "#B8935E" }, inner); // ひれの ふち
    [[-20, -6], [10, 14], [-36, 16], [24, -18]].forEach(([dx, dy]) => el("circle", { cx: dx, cy: dy, r: 6, fill: "#A8844E", opacity: .7 }, inner));
    [[34, -14], [50, -2]].forEach(([dx, dy]) => { el("circle", { cx: dx, cy: dy, r: 7, fill: EI }, inner); el("circle", { cx: dx - 2, cy: dy - 2, r: 2.5, fill: "#fff" }, inner); });
    el("path", { d: "M58 16 q8 4 12 -2", ...NOF, ...SK(3.5) }, inner);
  } else {
    const c = kind || "#F2C64E";
    el("path", { d: "M-24 0 L-40 -12 L-40 12 Z", fill: c, ...SK(3) }, tail);
    el("ellipse", { cx: 0, cy: 0, rx: 26, ry: 14, fill: c, ...SK(3.5) }, inner); el("circle", { cx: 12, cy: -3, r: 3.5, fill: EI }, inner);
  }
  const f = { root: g, x, y, s, face, rot: 0, bob: 0, ph: Math.random() * 6, dance: 0 };
  TICK.add(dt => { const t = now(); const w = Math.sin(t * 8 + f.ph); tail.setAttribute("transform", `rotate(${(w * 14).toFixed(1)} ${kind === "tai" ? -74 : kind === "hirame" ? -70 : -24} 0)`);
    const dn = f.dance ? Math.sin(t * 5 + f.ph) : 0;
    g.setAttribute("transform", `translate(${f.x.toFixed(1)} ${(f.y + f.bob + dn * -26 * f.dance).toFixed(1)}) rotate(${(f.rot + dn * 14 * f.dance).toFixed(1)}) scale(${f.face * f.s} ${f.s})`); });
  return f;
}
function bubbles(g, x0, x1, n = 14) { // あわが のぼる
  for (let i = 0; i < n; i++) { const b = el("circle", { r: 5 + (i % 4) * 3, fill: "none", stroke: "#E8F7FC", "stroke-width": 3, opacity: .8 }, g); let x = x0 + Math.random() * (x1 - x0), y = 1000 + Math.random() * 900, v = 60 + Math.random() * 80, ph = Math.random() * 6;
    TICK.add(dt => { y -= v * dt; if (y < -40) { y = 1050; x = x0 + Math.random() * (x1 - x0); } b.setAttribute("cx", (x + Math.sin(now() * 2 + ph) * 10).toFixed(1)); b.setAttribute("cy", y.toFixed(1)); }); }
}
function seaweed(g, x, y, h, col = "#4E9A6A") { const w = el("path", { fill: "none", stroke: col, "stroke-width": 16, "stroke-linecap": "round" }, g); const ph = Math.random() * 6;
  TICK.add(() => { const t = now(); let d = `M${x} ${y}`; for (let i = 1; i <= 4; i++) d += ` Q${x + Math.sin(t * 1.4 + ph + i) * 26} ${y - h * (i - .5) / 4} ${x + Math.sin(t * 1.4 + ph + i + .6) * 14} ${y - h * i / 4}`; w.setAttribute("d", d); }); }
function coral(g, x, y, s, col = "#F28B82") { const k = el("g", { transform: `translate(${x} ${y}) scale(${s})` }, g); el("path", { d: "M0 0 L0 -60 M0 -30 L-26 -62 M0 -40 L24 -80 M-26 -62 L-34 -90 M24 -80 L40 -96", ...NOF, stroke: EI, "stroke-width": 18, "stroke-linecap": "round" }, k); el("path", { d: "M0 0 L0 -60 M0 -30 L-26 -62 M0 -40 L24 -80 M-26 -62 L-34 -90 M24 -80 L40 -96", ...NOF, stroke: col, "stroke-width": 11, "stroke-linecap": "round" }, k); return k; }
function lightRays(g) { const r = el("g", { opacity: .22 }, g); [[300, 120], [700, 160], [1100, 120], [1400, 140]].forEach(([x, w]) => el("path", { d: `M${x - w / 2} -100 L${x + w / 2} -100 L${x + w * 1.6} 1100 L${x - w * .4} 1100 Z`, fill: "#FFFFFF" }, r)); TICK.add(() => r.setAttribute("opacity", (.18 + Math.sin(now() * .8) * .06).toFixed(3))); return r; }
function ryugu(g, x, y, s) { // りゅうぐうじょう
  const k = el("g", { transform: `translate(${x} ${y}) scale(${s})` }, g);
  el("path", { d: "M-380 0 Q-360 -60 -300 -70 L300 -70 Q360 -60 380 0 Z", fill: "#8A808C", ...SK(5) }, k); // いわ
  const floor = (w, y0, h, roof) => { el("rect", { x: -w, y: y0 - h, width: w * 2, height: h, fill: "#E5574E", ...SK(5) }, k); for (let i = -w + 30; i < w; i += 60) el("rect", { x: i, y: y0 - h + 14, width: 26, height: h - 22, fill: "#FFE7A8", ...SK(3) }, k);
    el("path", { d: `M${-w - 60} ${y0 - h} Q${-w} ${y0 - h - 20} ${-w + 20} ${y0 - h - roof} L${w - 20} ${y0 - h - roof} Q${w} ${y0 - h - 20} ${w + 60} ${y0 - h} Z`, fill: "#2E7D6E", ...SK(5) }, k);
    el("path", { d: `M${-w - 60} ${y0 - h} Q${-w - 70} ${y0 - h - 20} ${-w - 80} ${y0 - h - 34} M${w + 60} ${y0 - h} Q${w + 70} ${y0 - h - 20} ${w + 80} ${y0 - h - 34}`, ...NOF, stroke: "#F2C64E", "stroke-width": 10, "stroke-linecap": "round" }, k); };
  floor(250, -70, 110, 50); floor(170, -230, 100, 46); floor(100, -376, 90, 40);
  el("path", { d: "M0 -506 L0 -560", stroke: "#F2C64E", "stroke-width": 10 }, k); el("circle", { cx: 0, cy: -566, r: 14, fill: "#F2C64E", ...SK(4) }, k);
  el("path", { d: "M-60 -70 L-60 -150 Q0 -190 60 -150 L60 -70 Z", fill: "#7A2E2A", ...SK(5) }, k); // もん
  return k;
}
function lantern(g, x, y) { const k = el("g", {}, g); el("path", { d: `M${x} ${y - 70} V${y - 30}`, stroke: "#3B2E2A", "stroke-width": 4 }, k); el("ellipse", { cx: x, cy: y, rx: 32, ry: 40, fill: "#F28B5A", ...SK(4) }, k); el("ellipse", { cx: x, cy: y, rx: 18, ry: 34, fill: "#FFD98A", opacity: .7 }, k); el("rect", { x: x - 18, y: y - 44, width: 36, height: 8, fill: "#3B2E2A" }, k); el("rect", { x: x - 18, y: y + 36, width: 36, height: 8, fill: "#3B2E2A" }, k);
  const ph = Math.random() * 6; TICK.add(() => k.setAttribute("transform", `rotate(${(Math.sin(now() * 1.5 + ph) * 4).toFixed(2)} ${x} ${y - 70})`)); return k; }
function notes(g, x, y) { // おんぷが うかぶ
  for (let i = 0; i < 6; i++) { const n = el("text", { "font-size": 52, "font-family": "Mochiy Pop One, sans-serif", fill: ["#F2C64E", "#FF8FA3", "#9AD3E6"][i % 3], stroke: EI, "stroke-width": 3, "paint-order": "stroke" }, g); n.textContent = i % 2 ? "♪" : "♫"; let t = i * .5;
    TICK.add(dt => { t += dt; const k = (t % 3) / 3; n.setAttribute("x", (x + (i - 2.5) * 70 + Math.sin(t * 2 + i) * 20).toFixed(1)); n.setAttribute("y", (y - k * 260).toFixed(1)); n.setAttribute("opacity", (k < .8 ? 1 : (1 - k) * 5).toFixed(2)); }); }
}
function zen(g, x, y) { // おぜん（ごちそう）
  const k = el("g", { transform: `translate(${x} ${y})` }, g); el("rect", { x: -70, y: -24, width: 140, height: 24, rx: 6, fill: "#B8453E", ...SK(4) }, k); el("rect", { x: -60, y: 0, width: 16, height: 26, fill: "#8A2E2A", ...SK(3) }, k); el("rect", { x: 44, y: 0, width: 16, height: 26, fill: "#8A2E2A", ...SK(3) }, k);
  el("ellipse", { cx: -30, cy: -32, rx: 26, ry: 10, fill: "#FFFFFF", ...SK(3) }, k); el("path", { d: "M-46 -36 Q-30 -52 -14 -36", fill: "#EE7A7C", ...SK(3) }, k); el("ellipse", { cx: 26, cy: -34, rx: 22, ry: 12, fill: "#E5574E", ...SK(3) }, k); el("ellipse", { cx: 26, cy: -40, rx: 14, ry: 6, fill: "#F7F1E3" }, k); return k; }
function tamatebako(g) { // たまてばこ（ふたが ひらく）
  const k = el("g", {}, g), boxG = el("g", {}, k), lid = el("g", {}, k);
  el("rect", { x: -50, y: -60, width: 100, height: 60, rx: 6, fill: "#2B2230", ...SK(4) }, boxG);
  el("path", { d: "M-40 -40 q10 -10 20 0 q10 10 20 0 M0 -20 q10 -10 20 0", ...NOF, stroke: "#F2C64E", "stroke-width": 3 }, boxG);
  el("path", { d: "M0 -60 V0", stroke: "#E5404F", "stroke-width": 8 }, boxG);
  el("rect", { x: -56, y: -80, width: 112, height: 22, rx: 6, fill: "#3A2E40", ...SK(4) }, lid);
  el("path", { d: "M0 -80 V-58", stroke: "#E5404F", "stroke-width": 8 }, lid);
  el("path", { d: "M0 -84 Q-26 -106 -22 -82 Q-14 -76 0 -84 Q14 -76 22 -82 Q26 -106 0 -84 Z", fill: "#E5404F", ...SK(3) }, lid); // むすびめ
  k.open = 0; k.lid = lid; k.box = boxG;
  TICK.add(() => lid.setAttribute("transform", `translate(${(-k.open * 40).toFixed(1)} ${(-k.open * 70).toFixed(1)}) rotate(${(-k.open * 40).toFixed(1)} -56 -70)`));
  return k;
}
function smokeBurst(g, x, y, big = 1) { // もくもく けむり
  const puffs = [];
  for (let i = 0; i < 16; i++) { const e = el("circle", { r: 10, fill: "#FFFFFF", stroke: "#DCE3EA", "stroke-width": 4, opacity: .95 }, g); puffs.push({ e, a: -Math.PI / 2 + (Math.random() - .5) * 2.2, v: (160 + Math.random() * 220) * big, r: (60 + Math.random() * 60) * big, t: -i * .04 }); }
  TICK.add(dt => { let live = 0; puffs.forEach(p => { p.t += dt; if (p.t < 0) return; const k = Math.min(1, p.t / 1.6); live++; p.e.setAttribute("cx", (x + Math.cos(p.a) * p.v * ease.out(k)).toFixed(1)); p.e.setAttribute("cy", (y + Math.sin(p.a) * p.v * ease.out(k) - k * 60).toFixed(1)); p.e.setAttribute("r", (p.r * (.3 + ease.out(k))).toFixed(1)); p.e.setAttribute("opacity", (k < .7 ? .95 : (1 - k) * 3).toFixed(2)); }); if (puffs.every(p => p.t > 1.6)) { puffs.forEach(p => p.e.remove()); return false; } });
}
function thought(g, x, y) { // おもいだす ふうせん
  const k = el("g", { opacity: 0 }, g);
  [[x - 120, y + 170, 14], [x - 90, y + 130, 22]].forEach(([cx, cy, r]) => el("circle", { cx, cy, r, fill: "#FFFFFF", ...SK(4) }, k));
  el("path", { d: `M${x - 200} ${y} Q${x - 220} ${y - 110} ${x - 100} ${y - 120} Q${x} ${y - 190} ${x + 110} ${y - 120} Q${x + 230} ${y - 100} ${x + 200} ${y} Q${x + 220} ${y + 100} ${x + 60} ${y + 100} Q${x - 20} ${y + 140} ${x - 110} ${y + 96} Q${x - 230} ${y + 90} ${x - 200} ${y} Z`, fill: "#FFFFFF", ...SK(5) }, k);
  k.inner = el("g", {}, k);
  return k;
}
