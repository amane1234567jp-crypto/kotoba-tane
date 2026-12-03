/* ================= えほんの 絵（きんたろう）：あたらしい キャラと 道具 =================
   きんたろう（あかい はらがけ「金」・まさかり）・おかあさん・くま（2本あしで すもう）・うさぎ・しか・おさむらい・さかたの きんとき */

/* ---------- きんたろう ---------- */
function makeKin() {
  const p = new Puppet(), b = p.body; const SKIN = "#F7C9A4", SKD = "#E3A57E", HAIR = "#2F2826";
  p.legL = p.part(b, -16, -46); p.legR = p.part(b, 16, -46);
  [p.legL, p.legR].forEach((L, i) => { const x = i ? 16 : -16; el("rect", { x: x - 12, y: -52, width: 24, height: 48, rx: 11, fill: SKIN, ...SK(4) }, L.g); el("ellipse", { cx: x + (i ? 5 : -5), cy: -5, rx: 16, ry: 7, fill: "#D9B26A", ...SK(4) }, L.g); });
  p.armL = p.part(b, -38, -128);
  const body = el("g", {}, b);
  el("ellipse", { cx: 0, cy: -94, rx: 46, ry: 52, fill: SKIN, ...SK() }, body); // まるい からだ
  el("path", { d: "M-34 -128 Q0 -140 34 -128 L40 -60 Q0 -40 -40 -60 Z", fill: "#E5404F", ...SK(4.5) }, body); // はらがけ
  el("path", { d: "M-34 -128 L-44 -150 M34 -128 L44 -150", stroke: "#3B2E2A", "stroke-width": 4 }, body);
  el("circle", { cx: 0, cy: -92, r: 22, fill: "#FFF3D0", ...SK(3.5) }, body);
  const kin = el("text", { x: 0, y: -83, "text-anchor": "middle", "font-size": 28, "font-weight": 900, "font-family": "Zen Maru Gothic, sans-serif", fill: EI }, body); kin.textContent = "金";
  p.armR = p.part(b, 38, -128);
  [p.armL, p.armR].forEach((A, i) => { const sd = i ? 1 : -1; el("path", { d: `M${sd * 34} -132 Q${sd * 56} -110 ${sd * 50} -74`, ...NOF, stroke: EI, "stroke-width": 28, "stroke-linecap": "round" }, A.g); el("path", { d: `M${sd * 34} -132 Q${sd * 56} -110 ${sd * 50} -74`, ...NOF, stroke: SKIN, "stroke-width": 19, "stroke-linecap": "round" }, A.g);
    A.hand = el("g", {}, A.g); el("circle", { cx: sd * 50, cy: -68, r: 13, fill: SKIN, ...SK(4) }, A.hand); A.hx = sd * 50; A.hy = -68; });
  b.insertBefore(p.armL.g, body);
  p.head = p.part(b, 0, -140);
  const H = p.head.g, hy = -192;
  el("path", { d: `M-10 ${hy - 56} Q0 ${hy - 80} 10 ${hy - 56} Z`, fill: HAIR, ...SK(4) }, H); // ちょん
  [-1, 1].forEach(sd => el("ellipse", { cx: sd * 54, cy: hy + 8, rx: 11, ry: 13, fill: SKIN, ...SK(4) }, H));
  el("ellipse", { cx: 0, cy: hy, rx: 54, ry: 52, fill: SKIN, ...SK() }, H);
  el("path", { d: `M-58 ${hy + 16} Q-64 ${hy - 54} 0 ${hy - 56} Q64 ${hy - 54} 58 ${hy + 16} L50 ${hy - 6} Q0 ${hy - 20} -50 ${hy - 6} Z`, fill: HAIR, ...SK() }, H); // おかっぱ
  face(p, [0, hy], { eyeDx: 20, eyeY: 8 });
  el("path", { d: `M-30 ${hy - 6} Q-20 ${hy - 10} -10 ${hy - 6} M30 ${hy - 6} Q20 ${hy - 10} 10 ${hy - 6}`, ...NOF, ...SK(5) }, H);
  p.mouthY = hy + 30; p.mouthOpen = el("path", { d: `M-12 ${hy + 26} Q0 ${hy + 42} 12 ${hy + 26} Z`, fill: "#A4504A", ...SK(3.5) }, H);
  return p;
}
function masakari(g) { // まさかり（かたに かつぐ）
  const k = el("g", {}, g);
  el("path", { d: "M0 0 L0 -170", stroke: "#9B6A3F", "stroke-width": 11, "stroke-linecap": "round" }, k);
  el("path", { d: "M0 -160 Q46 -190 56 -136 Q44 -116 0 -124 Z", fill: "#C9D3DA", ...SK(4) }, k);
  el("path", { d: "M50 -156 Q58 -140 50 -126", ...NOF, stroke: "#FFFFFF", "stroke-width": 4, "stroke-linecap": "round" }, k);
  return k;
}
function bigRock(g) { const k = el("g", {}, g); el("path", { d: "M-80 0 Q-96 -70 -40 -96 Q20 -116 70 -84 Q104 -50 84 0 Z", fill: "#A9A39A", ...SK(5) }, k); el("path", { d: "M-40 -70 q20 -14 44 -10", ...NOF, stroke: "#FFFFFF", "stroke-width": 6, opacity: .4, "stroke-linecap": "round" }, k); return k; }

/* ---------- おかあさん ---------- */
function makeHaha() {
  const p = new Puppet(), b = p.body; const SKIN = "#F6D2AE", KIMO = "#A0704A", HAIR = "#2F2826";
  p.legL = p.part(b, -12, -34); p.legR = p.part(b, 12, -34);
  [p.legL, p.legR].forEach((L, i) => el("ellipse", { cx: i ? 16 : -16, cy: -5, rx: 15, ry: 7, fill: "#C9A060", ...SK(3.5) }, L.g));
  el("path", { d: "M-40 -190 Q-60 -120 -46 -60 L46 -60 Q60 -120 40 -190 Z", fill: HAIR, ...SK() }, b); // ながい かみ（うしろ）
  p.armL = p.part(b, -36, -146);
  const body = el("g", {}, b);
  el("path", { d: "M-40 -152 Q0 -164 40 -152 Q56 -80 58 -8 Q0 2 -58 -8 Q-56 -80 -40 -152 Z", fill: KIMO, ...SK() }, body);
  [[-30, -60], [20, -40], [-6, -120], [34, -110]].forEach(([x, y]) => el("path", { d: `M${x - 7} ${y} l14 0 M${x} ${y - 7} l0 14`, stroke: "#E8D2B0", "stroke-width": 3 }, body));
  el("path", { d: "M-16 -156 L2 -116 L18 -154", fill: "#F7F1E3", ...SK(3.5) }, body);
  el("path", { d: "M-52 -100 Q0 -90 52 -100 L53 -80 Q0 -70 -53 -80 Z", fill: "#6E8A5A", ...SK(4) }, body);
  p.armR = p.part(b, 36, -146);
  [p.armL, p.armR].forEach((A, i) => { const sd = i ? 1 : -1; el("path", { d: `M${sd * 28} -156 Q${sd * 52} -146 ${sd * 52} -110 Q${sd * 50} -86 ${sd * 38} -84 Q${sd * 24} -88 ${sd * 26} -112 Z`, fill: KIMO, ...SK() }, A.g);
    A.hand = el("g", {}, A.g); el("circle", { cx: sd * 38, cy: -76, r: 10, fill: SKIN, ...SK(3.5) }, A.hand); A.hx = sd * 38; A.hy = -76; });
  b.insertBefore(p.armL.g, body);
  p.head = p.part(b, 0, -156);
  const H = p.head.g, hy = -206;
  el("ellipse", { cx: 0, cy: hy, rx: 50, ry: 50, fill: SKIN, ...SK() }, H);
  el("path", { d: `M-54 ${hy + 20} Q-60 ${hy - 56} 0 ${hy - 56} Q60 ${hy - 56} 54 ${hy + 20} Q46 ${hy - 14} 26 ${hy - 24} Q0 ${hy - 36} -26 ${hy - 24} Q-46 ${hy - 14} -54 ${hy + 20} Z`, fill: HAIR, ...SK() }, H);
  el("path", { d: `M-50 ${hy - 20} Q0 ${hy - 40} 50 ${hy - 20}`, ...NOF, stroke: "#E5655A", "stroke-width": 7, "stroke-linecap": "round" }, H); // ひも
  face(p, [0, hy], { eyeDx: 17, eyeY: 6 });
  p.mouthY = hy + 26; p.mouthOpen = el("path", { d: `M-9 ${hy + 22} Q0 ${hy + 34} 9 ${hy + 22} Z`, fill: "#C9545A", ...SK(3) }, H);
  return p;
}

/* ---------- くま（2本あし） ---------- */
function makeKuma() {
  const p = new Puppet(), b = p.body; const F = "#7A5232", FL = "#B88A5E";
  p.legL = p.part(b, -26, -56); p.legR = p.part(b, 26, -56);
  [p.legL, p.legR].forEach((L, i) => { const x = i ? 26 : -26; el("rect", { x: x - 18, y: -64, width: 36, height: 60, rx: 16, fill: F, ...SK() }, L.g); el("ellipse", { cx: x, cy: -6, rx: 22, ry: 9, fill: FL, ...SK(4) }, L.g); });
  p.armL = p.part(b, -54, -150);
  const body = el("g", {}, b);
  el("ellipse", { cx: 0, cy: -112, rx: 66, ry: 72, fill: F, ...SK() }, body);
  el("ellipse", { cx: 0, cy: -100, rx: 40, ry: 46, fill: FL }, body);
  el("path", { d: "M-24 -146 Q0 -136 24 -146 Q14 -132 0 -130 Q-14 -132 -24 -146 Z", fill: "#F4F1EA" }, body); // つきのわ
  p.armR = p.part(b, 54, -150);
  [p.armL, p.armR].forEach((A, i) => { const sd = i ? 1 : -1; el("path", { d: `M${sd * 50} -156 Q${sd * 80} -120 ${sd * 72} -84`, ...NOF, stroke: EI, "stroke-width": 36, "stroke-linecap": "round" }, A.g); el("path", { d: `M${sd * 50} -156 Q${sd * 80} -120 ${sd * 72} -84`, ...NOF, stroke: F, "stroke-width": 27, "stroke-linecap": "round" }, A.g);
    A.hand = el("g", {}, A.g); el("circle", { cx: sd * 72, cy: -78, r: 18, fill: F, ...SK(4) }, A.hand); A.hx = sd * 72; A.hy = -78; });
  b.insertBefore(p.armL.g, body);
  p.head = p.part(b, 0, -172);
  const H = p.head.g, hy = -226;
  [-1, 1].forEach(sd => { el("circle", { cx: sd * 46, cy: hy - 42, r: 20, fill: F, ...SK(4) }, H); el("circle", { cx: sd * 46, cy: hy - 42, r: 10, fill: FL }, H); });
  el("ellipse", { cx: 0, cy: hy, rx: 58, ry: 52, fill: F, ...SK() }, H);
  el("ellipse", { cx: 0, cy: hy + 18, rx: 28, ry: 22, fill: FL, ...SK(4) }, H);
  el("ellipse", { cx: 0, cy: hy + 8, rx: 11, ry: 8, fill: EI }, H);
  face(p, [0, hy - 8], { eyeDx: 24, eyeY: -4 });
  p.mouthY = hy + 28; p.mouthOpen = el("path", { d: `M-10 ${hy + 24} Q0 ${hy + 36} 10 ${hy + 24} Z`, fill: "#8C4A43", ...SK(3) }, H);
  return p;
}
/* ---------- うさぎ ---------- */
function makeUsagi() {
  const p = new Puppet(), b = p.body; const W = "#FBF8F2", P = "#F6B8C4";
  p.legL = p.part(b, -12, -30); p.legR = p.part(b, 12, -30);
  [p.legL, p.legR].forEach((L, i) => el("ellipse", { cx: i ? 16 : -16, cy: -12, rx: 18, ry: 12, fill: W, ...SK(4) }, L.g));
  p.armL = p.part(b, -24, -78);
  const body = el("g", {}, b);
  el("circle", { cx: -36, cy: -40, r: 14, fill: W, ...SK(4) }, body); // しっぽ
  el("ellipse", { cx: 0, cy: -56, rx: 34, ry: 40, fill: W, ...SK() }, body);
  p.armR = p.part(b, 24, -78);
  [p.armL, p.armR].forEach((A, i) => { const sd = i ? 1 : -1; el("ellipse", { cx: sd * 30, cy: -62, rx: 10, ry: 18, fill: W, ...SK(4) }, A.g); A.hand = el("g", {}, A.g); A.hx = sd * 30; A.hy = -48; });
  b.insertBefore(p.armL.g, body);
  p.head = p.part(b, 0, -86);
  const H = p.head.g, hy = -120;
  [-1, 1].forEach(sd => { el("ellipse", { cx: sd * 18, cy: hy - 66, rx: 14, ry: 40, fill: W, ...SK(4), transform: `rotate(${sd * 10} ${sd * 18} ${hy - 30})` }, H); el("ellipse", { cx: sd * 18, cy: hy - 64, rx: 7, ry: 28, fill: P, transform: `rotate(${sd * 10} ${sd * 18} ${hy - 30})` }, H); });
  el("ellipse", { cx: 0, cy: hy, rx: 40, ry: 36, fill: W, ...SK() }, H);
  face(p, [0, hy], { eyeDx: 14, eyeY: 0 });
  el("path", { d: `M-5 ${hy + 14} L5 ${hy + 14} L0 ${hy + 19} Z`, fill: "#E5655A" }, H);
  p.mouthY = hy + 24; p.mouthOpen = el("ellipse", { cx: 0, cy: hy + 24, rx: 6, ry: 5, fill: "#C9545A", ...SK(2.5) }, H);
  return p;
}
/* ---------- しか（4本あし） ---------- */
function makeShika() {
  const p = new Puppet(), b = p.body; const C = "#C98A50", W = "#FFF3E2", D = "#A06A38";
  p.legL = p.part(b, -40, -84); p.legR = p.part(b, -26, -84); p.armL = p.part(b, 30, -86); p.armR = p.part(b, 44, -86);
  [[p.legL, -40, 1], [p.armL, 30, 1], [p.legR, -26, 0], [p.armR, 44, 0]].forEach(([L, x, back]) => { el("rect", { x: x - 7, y: -88, width: 14, height: 86, rx: 6, fill: back ? D : C, ...SK(4) }, L.g); el("rect", { x: x - 8, y: -12, width: 16, height: 10, rx: 3, fill: EI }, L.g); });
  const body = el("g", {}, b);
  el("ellipse", { cx: 0, cy: -104, rx: 64, ry: 32, fill: C, ...SK() }, body);
  [[-30, -114], [-8, -120], [16, -112], [-18, -98], [8, -100]].forEach(([x, y]) => el("circle", { cx: x, cy: y, r: 5, fill: W }, body)); // しろい てん
  el("path", { d: "M-62 -112 q-14 -6 -12 -20 q10 4 14 14 Z", fill: W, ...SK(3) }, body);
  b.insertBefore(p.legL.g, b.firstChild); b.insertBefore(p.armL.g, b.firstChild); b.appendChild(p.legR.g); b.appendChild(p.armR.g);
  p.head = p.part(b, 46, -120);
  const H = p.head.g, hx = 72, hy = -170;
  el("path", { d: `M40 -120 Q52 -150 ${hx - 6} ${hy + 10}`, ...NOF, stroke: EI, "stroke-width": 30, "stroke-linecap": "round" }, H); el("path", { d: `M40 -120 Q52 -150 ${hx - 6} ${hy + 10}`, ...NOF, stroke: C, "stroke-width": 21, "stroke-linecap": "round" }, H);
  [[-1, -18], [1, 16]].forEach(([sd, dx]) => el("path", { d: `M${hx + dx} ${hy - 26} L${hx + dx + sd * 8} ${hy - 70} M${hx + dx + sd * 4} ${hy - 50} L${hx + dx + sd * 22} ${hy - 62} M${hx + dx + sd * 6} ${hy - 62} L${hx + dx - sd * 6} ${hy - 82}`, ...NOF, stroke: "#8B6342", "stroke-width": 7, "stroke-linecap": "round" }, H)); // つの
  [-1, 1].forEach(sd => el("ellipse", { cx: hx + sd * 30, cy: hy - 16, rx: 16, ry: 8, fill: C, ...SK(3.5), transform: `rotate(${sd * -24} ${hx + sd * 30} ${hy - 16})` }, H));
  el("ellipse", { cx: hx, cy: hy, rx: 30, ry: 28, fill: C, ...SK() }, H);
  el("ellipse", { cx: hx + 18, cy: hy + 14, rx: 16, ry: 12, fill: W, ...SK(3.5) }, H); el("ellipse", { cx: hx + 28, cy: hy + 10, rx: 6, ry: 5, fill: EI }, H);
  face(p, [hx - 2, hy - 4], { eyeDx: 11, eyeY: 0 });
  p.mouthY = hy + 22; p.mouthOpen = el("ellipse", { cx: hx + 20, cy: hy + 22, rx: 5, ry: 4, fill: "#C9545A", ...SK(2.5) }, H);
  return p;
}

/* ---------- おさむらい（kin＝きんとき：おとなに なった きんたろう） ---------- */
function makeSamurai(kin, col, yama) { // col＝けらいの いろちがい、yama＝やまぶしに へんそう（しろい すずかけ・ぼんてん。かたなは かくす）
  const p = new Puppet(), b = p.body; const MARK = kin ? "#E5404F" : (col || "#3E5A8A"); const SKIN = kin ? "#F7C9A4" : "#F2CBA2", COL = yama ? "#F4F1EA" : kin ? "#D9453E" : (col || "#3E5A8A"), COLD = mixHex(COL, "#2B2230", .3), HAIR = "#2F2826";
  p.legL = p.part(b, -18, -58); p.legR = p.part(b, 18, -58);
  [p.legL, p.legR].forEach((L, i) => { const x = i ? 18 : -18; el("path", { d: `M${x - 20} -66 L${x - 18} -14 L${x + 18} -14 L${x + 20} -66 Z`, fill: yama ? "#DAD4C8" : kin ? "#5A4A42" : "#6E6470", ...SK() }, L.g); el("ellipse", { cx: x + (i ? 6 : -6), cy: -6, rx: 18, ry: 7, fill: "#3B2E2A", ...SK(3) }, L.g); });
  p.armL = p.part(b, -44, -168);
  const body = el("g", {}, b);
  el("path", { d: "M-46 -178 Q0 -190 46 -178 Q58 -120 54 -64 Q0 -54 -54 -64 Q-58 -120 -46 -178 Z", fill: COL, ...SK() }, body);
  if (yama) { // すずかけ（こうし もよう）と ぼんてん
    for (let x = -40; x <= 40; x += 16) el("path", { d: `M${x} -178 L${x * 1.15} -66`, stroke: "#CFC8BA", "stroke-width": 3 }, body);
    for (let y = -164; y < -70; y += 18) el("path", { d: `M-50 ${y} Q0 ${y + 6} 50 ${y}`, ...NOF, stroke: "#CFC8BA", "stroke-width": 3 }, body);
    el("path", { d: "M-18 -182 L2 -136 L20 -180", fill: "#FFFFFF", ...SK(4) }, body);
    [-150, -124, -98].forEach((y, i) => [-1, 1].forEach(sd => el("circle", { cx: sd * 20, cy: y, r: 11, fill: i % 2 ? "#FFFFFF" : MARK, ...SK(3) }, body)));
  } else if (kin) { for (let y = -160; y < -70; y += 20) el("path", { d: `M-48 ${y} Q0 ${y + 8} 48 ${y}`, ...NOF, stroke: "#F2C64E", "stroke-width": 4 }, body); el("circle", { cx: 0, cy: -130, r: 16, fill: "#FFF3D0", ...SK(3) }, body); const t = el("text", { x: 0, y: -122, "text-anchor": "middle", "font-size": 22, "font-weight": 900, "font-family": "Zen Maru Gothic, sans-serif", fill: EI }, body); t.textContent = "金"; } // よろい
  else { el("path", { d: "M-18 -182 L2 -136 L20 -180", fill: "#F7F1E3", ...SK(4) }, body); el("path", { d: "M-60 -180 L-40 -150 L40 -150 L60 -180", fill: COLD, ...SK(4) }, body); } // かたぎぬ
  el("path", { d: "M-54 -84 Q0 -76 54 -84 L54 -68 Q0 -60 -54 -68 Z", fill: yama ? "#B8B0A0" : "#F2D06B", ...SK(4) }, body);
  if (!yama) el("path", { d: "M-60 -86 L-120 -40 M-56 -80 L-112 -34", stroke: "#2B2230", "stroke-width": 9, "stroke-linecap": "round" }, body); // こしの かたな（さやの まま）
  p.armR = p.part(b, 44, -168);
  [p.armL, p.armR].forEach((A, i) => { const sd = i ? 1 : -1; el("path", { d: `M${sd * 38} -180 Q${sd * 62} -168 ${sd * 62} -128 Q${sd * 60} -100 ${sd * 46} -98 Q${sd * 30} -102 ${sd * 32} -128 Z`, fill: COL, ...SK() }, A.g);
    A.hand = el("g", {}, A.g); el("circle", { cx: sd * 46, cy: -90, r: 12, fill: SKIN, ...SK(4) }, A.hand); A.hx = sd * 46; A.hy = -90; });
  b.insertBefore(p.armL.g, body);
  p.head = p.part(b, 0, -186);
  const H = p.head.g, hy = -240;
  el("path", { d: `M-10 ${hy - 54} Q0 ${hy - 80} 10 ${hy - 54} Z`, fill: HAIR, ...SK(4) }, H);
  [-1, 1].forEach(sd => el("ellipse", { cx: sd * 52, cy: hy + 6, rx: 11, ry: 13, fill: SKIN, ...SK(4) }, H));
  el("ellipse", { cx: 0, cy: hy, rx: 52, ry: 54, fill: SKIN, ...SK() }, H);
  if (kin) el("path", { d: `M-56 ${hy + 16} Q-62 ${hy - 56} 0 ${hy - 58} Q62 ${hy - 56} 56 ${hy + 16} L48 ${hy - 6} Q0 ${hy - 20} -48 ${hy - 6} Z`, fill: HAIR, ...SK() }, H);
  else el("path", { d: `M-54 ${hy - 4} Q-56 ${hy - 56} 0 ${hy - 58} Q56 ${hy - 56} 54 ${hy - 4} Q30 ${hy - 30} 0 ${hy - 32} Q-30 ${hy - 30} -54 ${hy - 4} Z`, fill: HAIR, ...SK() }, H);
  face(p, [0, hy], { eyeDx: 19, eyeY: 6 });
  el("path", { d: `M-32 ${hy - 10} L-10 ${hy - 6} M32 ${hy - 10} L10 ${hy - 6}`, ...NOF, ...SK(5) }, H);
  if (!kin) el("path", { d: `M-22 ${hy + 20} Q0 ${hy + 14} 22 ${hy + 20}`, ...NOF, ...SK(5) }, H); // ひげ
  p.mouthY = hy + 30; p.mouthOpen = el("path", { d: `M-11 ${hy + 26} Q0 ${hy + 40} 11 ${hy + 26} Z`, fill: "#A4504A", ...SK(3.5) }, H);
  return p;
}

/* ---------- 背景の 道具 ---------- */
function dohyo(g, x, y) { const k = el("g", { transform: `translate(${x} ${y})` }, g); el("ellipse", { cx: 0, cy: 0, rx: 300, ry: 70, fill: "#D9B77E", ...SK(5) }, k); el("ellipse", { cx: 0, cy: -4, rx: 260, ry: 56, fill: "none", stroke: "#B89A5E", "stroke-width": 14 }, k); el("ellipse", { cx: 0, cy: -4, rx: 260, ry: 56, fill: "none", stroke: "#EAD9A8", "stroke-width": 6, "stroke-dasharray": "18 10" }, k); [-40, 40].forEach(dx => el("path", { d: `M${dx} -10 v18`, stroke: "#FFFFFF", "stroke-width": 6 }, k)); return k; }
function bush(g, x, y, s = 1) { const k = el("g", { transform: `translate(${x} ${y}) scale(${s})` }, g); [[-60, -40, 50], [0, -60, 60], [60, -40, 50], [-30, -20, 46], [34, -18, 46]].forEach(([dx, dy, r], i) => el("circle", { cx: dx, cy: dy, r, fill: ["#6AA64C", "#7DB55A", "#5E9A44"][i % 3], ...SK(4) }, k)); return k; }
function castle(g, x, y, s) { const k = el("g", { transform: `translate(${x} ${y}) scale(${s})` }, g);
  el("path", { d: "M-300 0 L-260 -120 L260 -120 L300 0 Z", fill: "#9A9088", ...SK(5) }, k); // いしがき
  for (let i = -260; i < 260; i += 60) el("path", { d: `M${i} -120 L${i - 10} 0`, stroke: "#7E756E", "stroke-width": 4 }, k);
  const fl = (w, y0, h) => { el("rect", { x: -w, y: y0 - h, width: w * 2, height: h, fill: "#FBF8F2", ...SK(5) }, k); for (let i = -w + 30; i < w - 20; i += 50) el("rect", { x: i, y: y0 - h + 20, width: 20, height: 24, fill: "#3B3340" }, k); el("path", { d: `M${-w - 40} ${y0 - h} L${-w + 20} ${y0 - h - 50} L${w - 20} ${y0 - h - 50} L${w + 40} ${y0 - h} Z`, fill: "#4A5868", ...SK(5) }, k); };
  fl(200, -120, 90); fl(140, -260, 80); fl(80, -390, 70);
  [-1, 1].forEach(sd => el("path", { d: `M${sd * 60} -510 q${sd * 20} -30 ${sd * 36} -10 q${-sd * 10} 6 ${-sd * 20} 6 Z`, fill: "#F2C64E", ...SK(3) }, k)); // しゃちほこ
  return k; }

function tokin(p) { // やまぶしの ときん（あたまの くろい ぼうし）と ぼんてん
  const hy = -240, H = p.head.g, k = el("g", {}, H);
  el("path", { d: `M-20 ${hy - 50} L-14 ${hy - 70} L14 ${hy - 70} L20 ${hy - 50} Z`, fill: "#2B2230", ...SK(3.5) }, k);
  [-28, -10, 10, 28].forEach(x => el("circle", { cx: x * .9, cy: hy + 44 + Math.abs(x) * .2, r: 8, fill: "#F2F2F2", ...SK(2.5) }, k)); return k;
}
function staff(g) { const k = el("g", {}, g); el("path", { d: "M0 40 L0 -200", stroke: "#B58A4A", "stroke-width": 8, "stroke-linecap": "round" }, k); el("circle", { cx: 0, cy: -206, r: 12, fill: "#C9D3DA", ...SK(3) }, k); return k; }
function rope(g) { const k = el("g", { opacity: 0 }, g); for (let i = 0; i < 3; i++) el("ellipse", { cx: 0, cy: -100 - i * 34, rx: 78, ry: 18, fill: "none", stroke: "#C9A060", "stroke-width": 9 }, k); for (let i = 0; i < 3; i++) el("ellipse", { cx: 0, cy: -100 - i * 34, rx: 78, ry: 18, fill: "none", stroke: "#8B6342", "stroke-width": 2.5, "stroke-dasharray": "8 6" }, k); return k; }
function zzz(g, x, y) { const k = el("g", {}, g); ["Z", "z", "z"].forEach((t, i) => { const e = el("text", { "font-size": 60 - i * 14, "font-family": "Mochiy Pop One, sans-serif", fill: "#9AB4E8", stroke: EI, "stroke-width": 3, "paint-order": "stroke" }, k); e.textContent = t; let ph = i * .7;
  TICK.add(dt => { if (!k.isConnected) return false; ph += dt; const q = (ph % 2.1) / 2.1; e.setAttribute("x", (x + q * 60 + i * 20).toFixed(1)); e.setAttribute("y", (y - q * 90).toFixed(1)); e.setAttribute("opacity", (q < .8 ? 1 : (1 - q) * 5).toFixed(2)); }); }); return k; }
