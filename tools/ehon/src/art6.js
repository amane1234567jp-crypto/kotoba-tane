/* ================= えほんの 絵（ゼンダじょうの とりこ：アンソニー・ホープ 1894年 に もとづく） =================
   ルドルフ（イギリスの わかもの・あかい かみ）と ルリタニアの おうさまは かがみに うつした ように そっくり。ちがうのは ふく だけ。
   ふくは ほんぶんに あわせて きがえる（setOutfit）：たび（みどりの うわぎ）・おうさま（しろい ぐんぷく・あかい たすき・かんむり）・よる（くろい ふく）・とらわれ（ぼろの シャツ）。 */
const OUTFIT = {
  tabi:   { coat: "#5E7A4E", trim: "#C9B27A", pants: "#7A5A3E", boots: "#4A3428", acc: ["tie", "buttons"] },
  king:   { coat: "#F4F1EA", trim: "#E2B84E", pants: "#2F4A7A", boots: "#2B2230", acc: ["sash", "epa", "buttons2"] },
  night:  { coat: "#2E3240", trim: "#2E3240", pants: "#23262F", boots: "#1C1D22", acc: [] },
  ragged: { coat: "#BDB3A0", trim: "#BDB3A0", pants: "#7E7466", boots: "#5A5248", acc: ["patch"] },
  sapt:   { coat: "#3F5A3A", trim: "#E2B84E", pants: "#2B2F2A", boots: "#2B2230", acc: ["epa", "buttons2"] },
  fritz:  { coat: "#3E5A8A", trim: "#E2B84E", pants: "#E9E4D6", boots: "#2B2230", acc: ["epa", "buttons2"] },
  michael:{ coat: "#2B2730", trim: "#8E5AA8", pants: "#2B2730", boots: "#1C1A20", acc: ["sash2", "epa", "buttons2"] },
  rupert: { coat: "#8A2E3A", trim: "#E2B84E", pants: "#2B2730", boots: "#1C1A20", acc: ["cape", "buttons2"] },
  guard:  { coat: "#4A4E5A", trim: "#B8B0A0", pants: "#2B2F36", boots: "#1C1D22", acc: ["buttons2", "shako"] },
  priest: { coat: "#F4F1EA", trim: "#E2B84E", pants: "#F4F1EA", boots: "#C9B27A", acc: ["robe", "miter"] },
  prof:   { coat: "#6E4A3A", trim: "#6E4A3A", pants: "#4A3A32", boots: "#3B2E2A", acc: ["tie", "buttons"] },
  profG:  { coat: "#7A5A3E", trim: "#5A3A22", pants: "#4A3A32", boots: "#3B2E2A", acc: ["pack", "straps", "belt2", "hat"] },
  axel:   { coat: "#4E6E9A", trim: "#4E6E9A", pants: "#5A4A3E", boots: "#3B2E2A", acc: ["tie", "buttons"] },
  axelG:  { coat: "#5E7A8A", trim: "#5A3A22", pants: "#5A4A3E", boots: "#3B2E2A", acc: ["pack", "straps", "belt2"] },
  hans:   { coat: "#6E7A5A", trim: "#5A3A22", pants: "#4A4A40", boots: "#3B2E2A", acc: ["fur", "furhat", "belt2"] },
  hansG:  { coat: "#6E7A5A", trim: "#5A3A22", pants: "#4A4A40", boots: "#3B2E2A", acc: ["fur", "furhat", "belt2", "pack", "straps"] },
  giant:  { coat: "#8A6A4A", trim: "#6E5232", pants: "#8A6A4A", boots: "#6E5232", acc: ["fur", "patch"] },
  sailor: { coat: "#3E5A8A", trim: "#F4F1EA", pants: "#F4F1EA", boots: "#2B2230", acc: ["buttons"] },
  josef:  { coat: "#6E5A48", trim: "#6E5A48", pants: "#4A4038", boots: "#3B2E2A", acc: ["apron"] },
  town1:  { coat: "#B8654A", trim: "#B8654A", pants: "#5A4A3E", boots: "#3B2E2A", acc: ["hat"] },
  town2:  { coat: "#5A7AA8", trim: "#5A7AA8", pants: "#4A4038", boots: "#3B2E2A", acc: ["tie"] },
};
function makeEuro(o = {}) { // o: skin, hair, style(short|curly|bald), beard(none|full|mous|bigmous), outfit
  const p = new Puppet(), b = p.body; const SKIN = o.skin || "#F6D2B6", HAIR = o.hair || "#C8502E";
  const R = { coat: [], trim: [], pants: [], boots: [] }, reg = (k, e) => (R[k].push(e), e), A = {};
  p.legL = p.part(b, -18, -76); p.legR = p.part(b, 18, -76);
  [p.legL, p.legR].forEach((L, i) => { const x = i ? 18 : -18; reg("pants", el("path", { d: `M${x - 17} -84 L${x - 15} -24 L${x + 15} -24 L${x + 17} -84 Z`, fill: "#555", ...SK() }, L.g)); reg("boots", el("path", { d: `M${x - 16} -30 L${x - 16} -4 L${x + (i ? 26 : 14)} -4 Q${x + (i ? 26 : 14)} -16 ${x + 14} -18 L${x + 14} -30 Z`, fill: "#333", ...SK(4) }, L.g)); });
  p.armL = p.part(b, -40, -184);
  const back = el("g", {}, b);
  A.pack = el("g", {}, back); el("rect", { x: -62, y: -200, width: 70, height: 110, rx: 14, fill: "#8B6A42", ...SK(4) }, A.pack); el("rect", { x: -72, y: -120, width: 26, height: 40, rx: 8, fill: "#6E5232", ...SK(3) }, A.pack); el("path", { d: "M-60 -96 Q-30 -84 -10 -96", ...NOF, stroke: "#C9A27A", "stroke-width": 8 }, A.pack); // せなかの にもつ
  A.cape = el("path", { d: "M-46 -196 Q-90 -100 -70 -40 L70 -40 Q90 -100 46 -196 Z", fill: "#2B2230", ...SK(), opacity: 0 }, back);
  const body = el("g", {}, b);
  reg("coat", el("path", { d: "M-44 -196 Q0 -206 44 -196 Q54 -140 50 -74 Q0 -64 -50 -74 Q-54 -140 -44 -196 Z", fill: "#555", ...SK() }, body));
  el("path", { d: "M-16 -200 L0 -170 L16 -200 Z", fill: "#FFFFFF", ...SK(3.5) }, body); // えり
  reg("trim", el("path", { d: "M-50 -86 Q0 -78 50 -86 L50 -74 Q0 -66 -50 -74 Z", fill: "#555", ...SK(3.5) }, body)); // ベルト
  A.tie = el("path", { d: "M-6 -178 L6 -178 L4 -140 L0 -132 L-4 -140 Z", fill: "#B8453E", ...SK(3) }, body);
  A.buttons = el("g", {}, body); [-160, -136, -112].forEach(y => el("circle", { cx: 0, cy: y, r: 3.5, fill: EI }, A.buttons));
  A.buttons2 = el("g", {}, body); [-176, -154, -132, -110].forEach(y => [-1, 1].forEach(sd => el("circle", { cx: sd * 12, cy: y, r: 4, fill: "#E2B84E", ...SK(2) }, A.buttons2)));
  A.sash = el("path", { d: "M-40 -196 L44 -96 L44 -80 L-46 -180 Z", fill: "#C9353E", ...SK(3.5) }, body); // あかい たすき
  A.sash2 = el("path", { d: "M-40 -196 L44 -96 L44 -80 L-46 -180 Z", fill: "#8E5AA8", ...SK(3.5) }, body);
  A.patch = el("g", {}, body); el("path", { d: "M-30 -150 l14 4 l-4 14 l-12 -4 Z M20 -110 l14 2 l-2 12 l-14 -2 Z", fill: "#A39882", ...SK(2.5) }, A.patch); el("path", { d: "M-44 -84 l8 -10 l6 10 l8 -12 l6 12", ...NOF, ...SK(3) }, A.patch);
  A.robe = el("path", { d: "M-50 -90 L-60 -4 L60 -4 L50 -90 Z", fill: "#F4F1EA", ...SK(4) }, body); // ながい ころも
  A.straps = el("path", { d: "M-30 -198 L-24 -100 M30 -198 L24 -100", stroke: "#6E5232", "stroke-width": 8 }, body);
  A.belt2 = el("g", {}, body); el("path", { d: "M-48 -92 Q0 -82 48 -92", ...NOF, stroke: "#5A3A22", "stroke-width": 10 }, A.belt2); el("rect", { x: 24, y: -98, width: 24, height: 30, rx: 4, fill: "#7A5A3E", ...SK(3) }, A.belt2);
  A.fur = el("path", { d: "M-48 -196 Q0 -214 48 -196 L52 -170 Q0 -184 -52 -170 Z", fill: "#D9CBB0", ...SK(3.5) }, body); // けがわの えり
  A.apron = el("path", { d: "M-34 -150 L34 -150 L40 -60 L-40 -60 Z", fill: "#F2EDE0", ...SK(3.5) }, body);
  p.armR = p.part(b, 40, -184);
  [p.armL, p.armR].forEach((Ar, i) => { const sd = i ? 1 : -1; reg("coat", el("path", { d: `M${sd * 34} -198 Q${sd * 58} -186 ${sd * 58} -144 Q${sd * 56} -112 ${sd * 46} -108 Q${sd * 30} -110 ${sd * 30} -144 Z`, fill: "#555", ...SK() }, Ar.g));
    reg("trim", el("path", { d: `M${sd * 32} -116 L${sd * 58} -118 L${sd * 58} -106 L${sd * 32} -104 Z`, fill: "#555", ...SK(3) }, Ar.g)); // そでぐち
    Ar.hand = el("g", {}, Ar.g); el("circle", { cx: sd * 45, cy: -96, r: 11, fill: SKIN, ...SK(4) }, Ar.hand); Ar.hx = sd * 45; Ar.hy = -96; });
  A.epa = el("g", {}, b); [-1, 1].forEach(sd => el("path", { d: `M${sd * 26} -204 L${sd * 58} -200 L${sd * 60} -186 L${sd * 28} -190 Z`, fill: "#E2B84E", ...SK(3) }, A.epa)); // かたの かざり
  b.insertBefore(p.armL.g, body);
  p.head = p.part(b, 0, -200);
  const H = p.head.g, hy = -250;
  [-1, 1].forEach(sd => el("ellipse", { cx: sd * 44, cy: hy + 6, rx: 9, ry: 12, fill: SKIN, ...SK(4) }, H));
  el("ellipse", { cx: 0, cy: hy, rx: 44, ry: 48, fill: SKIN, ...SK() }, H);
  const st = o.style || "short";
  if (st === "short") el("path", { d: `M-46 ${hy - 2} Q-50 ${hy - 54} 2 ${hy - 54} Q50 ${hy - 54} 46 ${hy - 2} Q40 ${hy - 26} 30 ${hy - 30} Q10 ${hy - 22} -6 ${hy - 36} Q-24 ${hy - 26} -46 ${hy - 2} Z`, fill: HAIR, ...SK() }, H);
  else if (st === "curly") { [[-34, -30, 18], [-14, -44, 20], [10, -46, 20], [32, -32, 18], [42, -12, 13], [-42, -10, 13]].forEach(([x, y, r]) => el("circle", { cx: x, cy: hy + y, r, fill: HAIR, ...SK(4) }, H)); }
  else if (st === "slick") el("path", { d: `M-46 ${hy} Q-48 ${hy - 56} 4 ${hy - 54} Q48 ${hy - 52} 46 ${hy} Q42 ${hy - 30} 0 ${hy - 34} Q-38 ${hy - 30} -46 ${hy} Z`, fill: HAIR, ...SK() }, H);
  else if (st === "bald") el("path", { d: `M-46 ${hy + 4} Q-50 ${hy - 20} -38 ${hy - 26} L-36 ${hy - 6} Z M46 ${hy + 4} Q50 ${hy - 20} 38 ${hy - 26} L36 ${hy - 6} Z`, fill: HAIR, ...SK(4) }, H);
  face(p, [0, hy], { eyeDx: 16, eyeY: 4 });
  el("path", { d: `M-26 ${hy - 14} L-8 ${hy - 12} M26 ${hy - 14} L8 ${hy - 12}`, ...NOF, stroke: mixHex(HAIR, "#3B2E2A", .3), "stroke-width": 5, "stroke-linecap": "round" }, H); // まゆ
  const bd = o.beard || "none";
  if (bd === "full") el("path", { d: `M-42 ${hy + 4} Q-44 ${hy + 64} 0 ${hy + 70} Q44 ${hy + 64} 42 ${hy + 4} Q30 ${hy + 34} 0 ${hy + 32} Q-30 ${hy + 34} -42 ${hy + 4} Z`, fill: HAIR, ...SK() }, H);
  if (bd === "mous" || bd === "full") el("path", { d: `M-20 ${hy + 24} Q-8 ${hy + 14} 0 ${hy + 20} Q8 ${hy + 14} 20 ${hy + 24} Q8 ${hy + 26} 0 ${hy + 24} Q-8 ${hy + 26} -20 ${hy + 24} Z`, fill: HAIR, ...SK(3) }, H);
  if (bd === "bigmous") el("path", { d: `M-40 ${hy + 16} Q-20 ${hy + 8} 0 ${hy + 18} Q20 ${hy + 8} 40 ${hy + 16} Q30 ${hy + 32} 0 ${hy + 26} Q-30 ${hy + 32} -40 ${hy + 16} Z`, fill: HAIR, ...SK(3.5) }, H);
  p.mouthY = hy + 32; p.mouthOpen = el("path", { d: `M-9 ${hy + 28} Q0 ${hy + 40} 9 ${hy + 28} Z`, fill: "#A4504A", ...SK(3) }, H);
  if (o.smirk) el("path", { d: `M-12 ${hy + 30} Q4 ${hy + 34} 16 ${hy + 24}`, ...NOF, ...SK(3.5) }, H); // にやり
  if (o.glasses) { el("circle", { cx: -16, cy: hy + 4, r: 15, fill: "#FFFFFF", "fill-opacity": .25, ...SK(4) }, H); el("circle", { cx: 16, cy: hy + 4, r: 15, fill: "#FFFFFF", "fill-opacity": .25, ...SK(4) }, H); el("path", { d: `M-1 ${hy + 2} H1`, ...SK(4) }, H); }
  A.furhat = el("g", {}, H); el("path", { d: `M-46 ${hy - 20} Q-48 ${hy - 76} 0 ${hy - 78} Q48 ${hy - 76} 46 ${hy - 20} Q0 ${hy - 34} -46 ${hy - 20} Z`, fill: "#8A6A4A", ...SK(4) }, A.furhat); el("path", { d: `M-48 ${hy - 22} Q0 ${hy - 40} 48 ${hy - 22} L48 ${hy - 8} Q0 ${hy - 24} -48 ${hy - 8} Z`, fill: "#D9CBB0", ...SK(3.5) }, A.furhat);
  A.hat = el("g", {}, H); el("ellipse", { cx: 0, cy: hy - 40, rx: 62, ry: 12, fill: "#5A4A3E", ...SK(4) }, A.hat); el("path", { d: `M-36 ${hy - 42} L-32 ${hy - 86} Q0 ${hy - 94} 32 ${hy - 86} L36 ${hy - 42} Z`, fill: "#5A4A3E", ...SK(4) }, A.hat);
  A.shako = el("g", {}, H); el("path", { d: `M-34 ${hy - 36} L-30 ${hy - 104} L30 ${hy - 104} L34 ${hy - 36} Z`, fill: "#2B2F36", ...SK(4) }, A.shako); el("rect", { x: -36, y: hy - 44, width: 72, height: 10, fill: "#B8B0A0", ...SK(3) }, A.shako); el("circle", { cx: 0, cy: hy - 80, r: 9, fill: "#E2B84E", ...SK(3) }, A.shako);
  A.miter = el("g", {}, H); el("path", { d: `M-30 ${hy - 36} Q-34 ${hy - 90} 0 ${hy - 120} Q34 ${hy - 90} 30 ${hy - 36} Z`, fill: "#F4F1EA", ...SK(4) }, A.miter); el("path", { d: `M0 ${hy - 104} V${hy - 50} M-14 ${hy - 82} H14`, stroke: "#E2B84E", "stroke-width": 6 }, A.miter);
  p.crownG = el("g", { opacity: 0 }, H); crownShape(p.crownG, 0, hy - 44, .9);
  p.setOutfit = name => { const O = OUTFIT[name]; p.outfit = name; ["coat", "trim", "pants", "boots"].forEach(k => R[k].forEach(e => e.setAttribute("fill", O[k]))); Object.entries(A).forEach(([k, g]) => g.setAttribute("opacity", O.acc.includes(k) ? 1 : 0)); };
  p.crown = on => p.crownG.setAttribute("opacity", on ? 1 : 0);
  p.setOutfit(o.outfit || "tabi");
  return p;
}
function crownShape(g, x, y, s = 1) { const k = el("g", { transform: `translate(${x} ${y}) scale(${s})` }, g);
  el("path", { d: "M-34 0 L-40 -40 L-20 -18 L0 -50 L20 -18 L40 -40 L34 0 Z", fill: "#F2C64E", ...SK(4) }, k); el("rect", { x: -36, y: -8, width: 72, height: 12, rx: 3, fill: "#E2B84E", ...SK(3.5) }, k);
  [[-40, -40, "#E5404F"], [0, -50, "#5B8DD6"], [40, -40, "#E5404F"]].forEach(([cx, cy, c]) => el("circle", { cx, cy, r: 6, fill: c, ...SK(2.5) }, k)); return k; }
const makeRudolf = (outfit = "tabi") => makeEuro({ hair: "#C8502E", style: "short", outfit });
const makeKing = (outfit = "king") => makeEuro({ hair: "#C8502E", style: "short", outfit }); // かおも かみも ルドルフと おなじ
const makeSapt = () => makeEuro({ hair: "#D9D6D2", style: "bald", beard: "bigmous", skin: "#F0C8A8", outfit: "sapt" });
const makeFritz = () => makeEuro({ hair: "#8A6A44", style: "slick", outfit: "fritz" });
const makeMichael = () => makeEuro({ hair: "#2B2326", style: "slick", beard: "full", skin: "#EBC3A0", outfit: "michael" });
const makeRupert = () => makeEuro({ hair: "#E8C25E", style: "curly", smirk: 1, outfit: "rupert" });
const makeGuard = () => makeEuro({ hair: "#5A4232", style: "short", beard: "mous", skin: "#EBC3A0", outfit: "guard" });
const makePriest = () => makeEuro({ hair: "#D9D6D2", style: "bald", beard: "full", skin: "#F0C8A8", outfit: "priest" });
const makeTown = (k = 1, hair = "#7A5232") => makeEuro({ hair, style: k === 1 ? "short" : "slick", beard: k === 1 ? "mous" : "none", outfit: "town" + k });
const makeProf = (outfit = "prof") => makeEuro({ hair: "#D9D6D2", style: "curly", glasses: 1, skin: "#F0C8A8", outfit }); // リーデンブロック きょうじゅ
const makeAxel = (outfit = "axel") => makeEuro({ hair: "#E8C25E", style: "short", outfit }); // アクセル
const makeHans = (outfit = "hans") => makeEuro({ hair: "#E8C25E", style: "short", beard: "full", skin: "#F2C9A8", outfit }); // ハンス
const makeGiant = () => makeEuro({ hair: "#5A4232", style: "curly", beard: "full", skin: "#D9A880", outfit: "giant" }); // ちていの きょじん
const makeJosef = () => makeEuro({ hair: "#D9D6D2", style: "bald", skin: "#F0C8A8", outfit: "josef" });

function makeLadyE(o = {}) { // o: hair, dress, dressD, tiara
  const p = new Puppet(), b = p.body; const SKIN = o.skin || "#F8DCC6", HAIR = o.hair || "#E8C25E", DR = o.dress || "#8FB8E0", DRD = mixHex(DR, "#3B2E2A", .2);
  p.legL = p.part(b, -12, -30); p.legR = p.part(b, 12, -30);
  [p.legL, p.legR].forEach((L, i) => el("ellipse", { cx: i ? 16 : -16, cy: -5, rx: 14, ry: 7, fill: DRD, ...SK(3.5) }, L.g));
  const back = el("g", {}, b);
  el("path", { d: "M-44 -240 Q-66 -170 -50 -130 L50 -130 Q66 -170 44 -240 Z", fill: HAIR, ...SK() }, back); // ながい かみ
  p.armL = p.part(b, -34, -176);
  const body = el("g", {}, b);
  p.skirt = el("path", { d: "M-34 -150 Q-70 -60 -84 -10 Q0 4 84 -10 Q70 -60 34 -150 Z", fill: DR, ...SK() }, body);
  [-40, 0, 40].forEach(x => el("path", { d: `M${x * .3} -140 Q${x * .8} -70 ${x * 1.6} -8`, ...NOF, stroke: DRD, "stroke-width": 4 }, body));
  el("path", { d: "M-30 -190 Q0 -198 30 -190 L34 -146 Q0 -138 -34 -146 Z", fill: DR, ...SK(4) }, body);
  el("path", { d: "M-24 -192 Q0 -170 24 -192", ...NOF, stroke: "#FFFFFF", "stroke-width": 6 }, body);
  if (o.neck !== false) el("circle", { cx: 0, cy: -176, r: 6, fill: o.gem || "#E5404F", ...SK(2.5) }, body);
  p.armR = p.part(b, 34, -176);
  [p.armL, p.armR].forEach((Ar, i) => { const sd = i ? 1 : -1; el("ellipse", { cx: sd * 40, cy: -178, rx: 16, ry: 14, fill: DR, ...SK(4) }, Ar.g); el("path", { d: `M${sd * 40} -168 L${sd * 46} -120`, ...NOF, stroke: EI, "stroke-width": 15, "stroke-linecap": "round" }, Ar.g); el("path", { d: `M${sd * 40} -168 L${sd * 46} -120`, ...NOF, stroke: SKIN, "stroke-width": 8, "stroke-linecap": "round" }, Ar.g);
    Ar.hand = el("g", {}, Ar.g); el("circle", { cx: sd * 46, cy: -114, r: 9, fill: SKIN, ...SK(3.5) }, Ar.hand); Ar.hx = sd * 46; Ar.hy = -114; });
  b.insertBefore(p.armL.g, body);
  p.head = p.part(b, 0, -194);
  const H = p.head.g, hy = -238;
  el("ellipse", { cx: 0, cy: hy, rx: 42, ry: 45, fill: SKIN, ...SK() }, H);
  el("path", { d: `M-46 ${hy + 20} Q-54 ${hy - 50} 0 ${hy - 52} Q54 ${hy - 50} 46 ${hy + 20} Q40 ${hy - 14} 26 ${hy - 26} Q0 ${hy - 34} -26 ${hy - 26} Q-40 ${hy - 14} -46 ${hy + 20} Z`, fill: HAIR, ...SK() }, H);
  if (o.tiara) { el("path", { d: `M-26 ${hy - 46} L-16 ${hy - 64} L-6 ${hy - 50} L0 ${hy - 70} L6 ${hy - 50} L16 ${hy - 64} L26 ${hy - 46} Z`, fill: "#F2C64E", ...SK(3) }, H); el("circle", { cx: 0, cy: hy - 58, r: 4.5, fill: "#5B8DD6" }, H); }
  if (o.bun) el("circle", { cx: 0, cy: hy - 56, r: 20, fill: HAIR, ...SK(4) }, H);
  face(p, [0, hy], { eyeDx: 15, eyeY: 6 });
  p.eyes.forEach(e => { const o = Math.sign(e.cx) || 1; el("path", { d: `M${e.cx + o * 5} ${e.cy - 7} l${o * 6} -4 M${e.cx + o * 7} ${e.cy - 3} l${o * 7} -1`, ...NOF, ...SK(2.5) }, e.g); }); // まつげ（そとがわ）
  p.mouthY = hy + 26; p.mouthOpen = el("path", { d: `M-7 ${hy + 23} Q0 ${hy + 32} 7 ${hy + 23} Z`, fill: "#C9545A", ...SK(2.5) }, H);
  return p;
}
const makeFlavia = () => makeLadyE({ hair: "#E8A85E", dress: "#F2B8C6", tiara: 1, gem: "#5B8DD6" }); // フラビアひめ
const makeAntoinette = () => makeLadyE({ hair: "#3B2A2E", dress: "#8E6AB8", bun: 1, gem: "#F2C64E" }); // アントワネット

/* ---------- どうぐ ---------- */
function wineBottle(g, x = 0, y = 0, s = 1) { const k = el("g", { transform: `translate(${x} ${y}) scale(${s})` }, g); el("path", { d: "M-14 0 L-14 -60 Q-14 -76 -6 -82 L-6 -104 L6 -104 L6 -82 Q14 -76 14 -60 L14 0 Z", fill: "#5A2A3A", ...SK(3.5) }, k); el("rect", { x: -12, y: -50, width: 24, height: 26, fill: "#F2EDE0", ...SK(2.5) }, k); el("rect", { x: -7, y: -112, width: 14, height: 10, fill: "#C9A27A", ...SK(2.5) }, k); return k; }
function glass(g, x, y, s = 1, full = 1) { const k = el("g", { transform: `translate(${x} ${y}) scale(${s})` }, g); el("path", { d: "M-14 -50 Q-14 -24 0 -22 Q14 -24 14 -50 Z", fill: full ? "#8A2E4A" : "#E8F2F6", ...SK(3) }, k); el("path", { d: "M0 -22 V0 M-10 0 H10", ...NOF, ...SK(3) }, k); return k; }
function letterProp(g, x, y, s = 1) { const k = el("g", { transform: `translate(${x} ${y}) scale(${s})` }, g); el("rect", { x: -40, y: -28, width: 80, height: 56, rx: 4, fill: "#FFFDF4", ...SK(3.5) }, k); [-12, 0, 12].forEach(yy => el("path", { d: `M-28 ${yy} H28`, stroke: "#A89E8E", "stroke-width": 3 }, k)); el("circle", { cx: 26, cy: 18, r: 7, fill: "#C9353E", ...SK(2) }, k); return k; }
function rapier(g, x = 0, y = 0, rot = 0, s = 1) { const k = el("g", { transform: `translate(${x} ${y}) rotate(${rot}) scale(${s})` }, g); el("path", { d: "M0 0 L0 -150", stroke: "#D8DDE4", "stroke-width": 6, "stroke-linecap": "round" }, k); el("path", { d: "M0 0 L0 -150", stroke: EI, "stroke-width": 1.5, opacity: .6 }, k); el("path", { d: "M-16 2 Q0 14 16 2", ...NOF, stroke: "#E2B84E", "stroke-width": 6 }, k); el("rect", { x: -4, y: 2, width: 8, height: 24, rx: 3, fill: "#5A3A2A", ...SK(2) }, k); return k; }
function lampProp(g, x, y, s = 1) { const k = el("g", { transform: `translate(${x} ${y}) scale(${s})` }, g); el("path", { d: "M-14 -40 L14 -40 L18 0 L-18 0 Z", fill: "#FFE08A", ...SK(3.5) }, k); el("path", { d: "M-10 -40 Q0 -60 10 -40 M0 -60 v-10", ...NOF, ...SK(3.5) }, k); return k; }
function rose(g, x, y, s = 1) { const k = el("g", { transform: `translate(${x} ${y}) scale(${s})` }, g); el("path", { d: "M0 0 V-70 M0 -40 q-16 -4 -20 -16 q14 0 20 10", ...NOF, stroke: "#4E7A3E", "stroke-width": 5 }, k); el("circle", { cx: 0, cy: -80, r: 14, fill: "#D9353E", ...SK(3) }, k); el("path", { d: "M-6 -82 q6 -8 12 0 q-6 6 -12 0", ...NOF, stroke: "#9E1F2A", "stroke-width": 2.5 }, k); return k; }
function ropeLadder(g, x, y0, y1) { const k = el("g", {}, g); [-18, 18].forEach(dx => el("path", { d: `M${x + dx} ${y0} L${x + dx} ${y1}`, stroke: "#B8925A", "stroke-width": 5 }, k)); for (let y = y0 + 20; y < y1; y += 34) el("path", { d: `M${x - 18} ${y} H${x + 18}`, stroke: "#B8925A", "stroke-width": 5 }, k); return k; }
function carriage(g, x, y, s = 1) { // ばしゃ（しろい うま 2とう）
  const k = el("g", { transform: `translate(${x} ${y}) scale(${s})` }, g); k.wheels = [];
  const horse = dx => { const h = el("g", { transform: `translate(${dx} 0)` }, k); el("ellipse", { cx: 0, cy: -110, rx: 70, ry: 34, fill: "#F4F1EA", ...SK() }, h); [-44, -26, 30, 48].forEach(lx => el("rect", { x: lx - 7, y: -90, width: 14, height: 88, rx: 6, fill: "#F4F1EA", ...SK(4) }, h)); el("path", { d: "M50 -126 Q78 -170 96 -176 L118 -150 Q104 -140 84 -118 Z", fill: "#F4F1EA", ...SK() }, h); el("path", { d: "M60 -150 Q80 -186 96 -180", ...NOF, stroke: "#C9B27A", "stroke-width": 10, "stroke-linecap": "round" }, h); el("circle", { cx: 100, cy: -164, r: 4, fill: EI }, h); el("path", { d: "M-70 -116 q-24 10 -20 40", ...NOF, stroke: "#C9B27A", "stroke-width": 10, "stroke-linecap": "round" }, h); el("path", { d: "M-20 -140 H40", stroke: "#C9353E", "stroke-width": 8 }, h); return h; };
  k.horse = horse(360);
  el("path", { d: "M150 -60 L150 -150 L240 -150 L250 -60 Z", fill: "#B8892E", ...SK(4) }, k); el("rect", { x: 140, y: -160, width: 110, height: 16, rx: 6, fill: "#8B5E34", ...SK(3.5) }, k); /* ぎょしゃだい */
  el("path", { d: "M180 -110 H290", stroke: "#5A3A2A", "stroke-width": 8 }, k);
  el("path", { d: "M-150 -60 Q-160 -200 -110 -230 L110 -230 Q160 -200 150 -60 Z", fill: "#E2B84E", ...SK() }, k);
  el("path", { d: "M-80 -200 L-20 -200 L-20 -120 L-80 -120 Z M20 -200 L80 -200 L80 -120 L20 -120 Z", fill: "#FFF3C8", ...SK(4) }, k);
  k.win = el("g", {}, k); // まどの なかの ひと
  crownShape(k, 0, -236, .7);
  [-100, 100].forEach(wx => { const w = el("g", { transform: `translate(${wx} -40)` }, k); el("circle", { cx: 0, cy: 0, r: 40, fill: "#8B5E34", ...SK() }, w); el("circle", { cx: 0, cy: 0, r: 30, fill: "#E2B84E", ...SK(3) }, w); const sp = el("path", { d: "M-30 0 H30 M0 -30 V30 M-21 -21 L21 21 M21 -21 L-21 21", stroke: "#8B5E34", "stroke-width": 4 }, w); k.wheels.push(sp); });
  return k;
}
function bunting(g, x0, x1, y, sag = 40, cols = ["#C9353E", "#F4F1EA", "#3E5A8A", "#F2C64E"]) { el("path", { d: `M${x0} ${y} Q${(x0 + x1) / 2} ${y + sag * 2} ${x1} ${y}`, ...NOF, stroke: EI, "stroke-width": 3 }, g); const n = Math.floor((x1 - x0) / 60); for (let i = 1; i < n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, yy = y + sag * 4 * t * (1 - t); el("path", { d: `M${x - 18} ${yy} L${x + 18} ${yy} L${x} ${yy + 34} Z`, fill: cols[i % cols.length], ...SK(3) }, g); } }
function flagPole(g, x, y, h = 260, col = "#C9353E") { el("path", { d: `M${x} ${y} V${y - h}`, stroke: EI, "stroke-width": 6 }, g); const f = el("path", { fill: col, ...SK(3.5) }, g); TICK.add(() => { const t = now() * 4; f.setAttribute("d", `M${x} ${y - h} Q${x + 40} ${y - h - 10 + Math.sin(t) * 8} ${x + 90} ${y - h + Math.sin(t + 1) * 8} L${x + 90} ${y - h + 56 + Math.sin(t + 1) * 8} Q${x + 40} ${y - h + 46 + Math.sin(t) * 8} ${x} ${y - h + 56} Z`); }); return f; }

/* ---------- はいけい ---------- */
function castleZenda(g, x, y, s = 1, night = 0) { // ゼンダじょう（ほり・はねばし・とう）
  const k = el("g", { transform: `translate(${x} ${y}) scale(${s})` }, g); const W = night ? "#6A6E88" : "#B8B0A0", WD = night ? "#4A4E66" : "#958C7C", RF = night ? "#3B3550" : "#5A4A6A";
  el("rect", { x: -320, y: -300, width: 640, height: 300, fill: W, ...SK(5) }, k);
  for (let i = -300; i < 320; i += 50) el("rect", { x: i, y: -330, width: 30, height: 34, fill: W, ...SK(4) }, k); // かべの ぎざぎざ
  [[-330, -480, 90], [330, -480, 90], [0, -560, 110]].forEach(([tx, ty, w]) => { el("rect", { x: tx - w / 2, y: ty, width: w, height: -ty, fill: WD, ...SK(5) }, k); el("path", { d: `M${tx - w / 2 - 14} ${ty} L${tx} ${ty - 130} L${tx + w / 2 + 14} ${ty} Z`, fill: RF, ...SK(5) }, k); el("rect", { x: tx - 12, y: ty + 50, width: 24, height: 40, rx: 12, fill: night ? "#FFE08A" : "#3B2E2A", ...SK(3) }, k); });
  el("path", { d: "M-70 0 L-70 -150 Q0 -210 70 -150 L70 0 Z", fill: "#3B2E2A", ...SK(5) }, k); // もん
  for (let gx = -56; gx <= 56; gx += 20) el("path", { d: `M${gx} -160 V0`, stroke: "#6E6470", "stroke-width": 5 }, k);
  k.win = el("rect", { x: 200, y: -110, width: 34, height: 34, fill: night ? "#FFE08A" : "#3B2E2A", ...SK(3.5) }, k); // ちかの へやの まど
  for (let gx = 208; gx < 234; gx += 10) el("path", { d: `M${gx} -110 V-76`, stroke: "#6E6470", "stroke-width": 3 }, k);
  return k;
}
function moat(g, y, night = 0) { // ほり（みず）
  el("rect", { x: -100, y, width: 1800, height: 1100 - y, fill: night ? "#2B3C66" : "#5D9CC4", ...SK(5) }, g);
  const w = el("g", { ...NOF, stroke: night ? "#7F96C9" : "#BFE1EE", "stroke-width": 4, "stroke-linecap": "round", opacity: .8 }, g);
  const L = []; for (let i = 0; i < 12; i++) L.push([(i * 211) % 1700 - 100, y + 30 + (i * 53) % (1050 - y)]);
  TICK.add(() => { const t = now(); w.innerHTML = ""; L.forEach(([x, yy], i) => el("path", { d: `M${(x + ((t * 30 + i * 40) % 200)).toFixed(0)} ${yy} q20 -8 40 0 q20 8 40 0` }, w)); });
}
function castleIn(g, cols = ["#C9B89C", "#B5A486"]) { el("rect", { x: -100, y: -100, width: 1800, height: 1200, fill: cols[0] }, g); for (let r = 0; r < 12; r++) for (let c = 0; c < 18; c++) el("rect", { x: c * 100 - 100 + (r % 2) * 50, y: r * 70 - 60, width: 100, height: 70, fill: "none", stroke: cols[1], "stroke-width": 3 }, g); }
function stainedWin(g, x, y, s = 1) { const k = el("g", { transform: `translate(${x} ${y}) scale(${s})` }, g); el("path", { d: "M-70 0 L-70 -260 Q0 -360 70 -260 L70 0 Z", fill: "#3B2E2A", ...SK(5) }, k); const C = ["#E5404F", "#5B8DD6", "#F2C64E", "#7FB06A", "#B07AC9"]; let i = 0; for (let yy = -20; yy > -300; yy -= 46) for (let xx = -56; xx < 56; xx += 38) { el("rect", { x: xx, y: yy - 40, width: 34, height: 42, fill: C[i++ % 5], opacity: .85 }, k); } el("path", { d: "M-70 0 L-70 -260 Q0 -360 70 -260 L70 0 Z", ...NOF, ...SK(8) }, k); return k; }
function chandelier(g, x, y) { const k = el("g", { transform: `translate(${x} ${y})` }, g); el("path", { d: "M0 -300 V-60", stroke: EI, "stroke-width": 4 }, k); el("path", { d: "M-110 -40 Q0 20 110 -40", ...NOF, stroke: "#E2B84E", "stroke-width": 10 }, k); [-110, -55, 0, 55, 110].forEach(cx => { el("rect", { x: cx - 6, y: -76, width: 12, height: 30, fill: "#FFFDF4", ...SK(2.5) }, k); el("path", { d: `M${cx} -96 q-8 10 0 18 q8 -8 0 -18 Z`, fill: "#FFC94A", ...SK(2) }, k); }); return k; }
