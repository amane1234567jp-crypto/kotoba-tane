/* ================= 絵の 部品（ちいさな きかんしゃ・せかい いっしゅう） ================= */
/* ---- かおの ある きかんしゃ：E.x/E.y（レールの うえ）・E.s・E.rot（さかみち）・E.v（はやさ→しゃりんが まわる・けむり）・E.mood ---- */
function makeEngine(o = {}) {
  const C = o.col || "#4E86C9", CD = mixHex(C, "#2B2230", .35), E = { x: 0, y: 0, s: 1, rot: 0, v: 0, mood: "smile", puff: 1, sweat: 0, bob: 0, look: 0, tired: o.tired || 0, face: o.noFace ? 0 : 1 };
  E.root = el("g"); const b = el("g", {}, E.root); E.body = b; const L = o.long || 1;
  // しゃたい（みぎ むき）
  el("rect", { x: -190 * L, y: -70, width: 330 * L, height: 34, rx: 8, fill: "#3B2E2A" }, b); // だいしゃ
  el("rect", { x: -200 * L, y: -250, width: 110 * L, height: 190, rx: 10, fill: C, ...SK(5) }, b); // うんてんしつ
  el("rect", { x: -186 * L, y: -230, width: 80 * L, height: 70, rx: 8, fill: "#FFF6D6", ...SK(4) }, b); // まど
  el("path", { d: `M${-214 * L} -250 L${-76 * L} -250 L${-82 * L} -276 L${-208 * L} -276 Z`, fill: CD, ...SK(5) }, b); // やね
  el("rect", { x: -92 * L, y: -190, width: 230 * L, height: 130, rx: 60, fill: C, ...SK(5) }, b); // ボイラー
  [-40, 30, 90].forEach(x => el("path", { d: `M${x * L} -186 V-62`, ...NOF, stroke: CD, "stroke-width": 6 }, b));
  if (o.gold) [-40, 30, 90].forEach(x => el("path", { d: `M${x * L} -186 V-62`, ...NOF, stroke: "#F2C64E", "stroke-width": 8 }, b));
  if (o.rust) [[-60, -120], [10, -90], [60, -150], [-150, -200]].forEach(([x, y]) => el("ellipse", { cx: x * L, cy: y, rx: 18, ry: 10, fill: "#A0603A", opacity: .7 }, b));
  E.chim = el("g", {}, b); el("path", { d: `M${70 * L} -190 L${66 * L} -260 L${56 * L} -280 L${124 * L} -280 L${114 * L} -260 L${110 * L} -190 Z`, fill: o.gold ? "#F2C64E" : "#3B2E2A", ...SK(4) }, E.chim);
  el("ellipse", { cx: 0, cy: -196, rx: 22 * L, ry: 14, fill: o.gold ? "#F2C64E" : CD, ...SK(4) }, b); // ドーム
  if (o.cargo) { const cg = el("g", {}, b); for (let i = 0; i < 4; i++) el("rect", { x: -80 * L + i * 6, y: -214 - i * 16, width: 200 * L - i * 12, height: 16, rx: 6, fill: ["#B5824E", "#C9955E", "#A97440", "#C08A50"][i], ...SK(3.5) }, cg); }
  el("path", { d: `M${140 * L} -60 L${200 * L} -60 L${172 * L} -16 L${140 * L} -16 Z`, fill: "#C9353E", ...SK(4) }, b); // はいじょき
  // かお（まえの まるい ところ）
  const F = el("g", { transform: `translate(${150 * L} -124)` }, b); E.faceG = F;
  el("circle", { r: 70, fill: o.faceCol || "#E9E2D6", ...SK(5) }, F);
  E.eyes = [-24, 24].map(ex => { const g = el("g", { transform: `translate(${ex} -14)` }, F); el("ellipse", { rx: 15, ry: 18, fill: "#FFFFFF", ...SK(3.5) }, g); const pu = el("circle", { r: 8, fill: EI }, g); el("circle", { cx: 3, cy: -3, r: 2.6, fill: "#FFFFFF" }, g); return { g, pu, ex }; });
  E.lids = el("path", { fill: o.faceCol || "#E9E2D6", ...SK(3.5) }, F);
  E.brows = el("path", { ...NOF, ...SK(5) }, F);
  E.mouth = el("path", { fill: "#A4504A", ...SK(4) }, F);
  el("circle", { cx: -40, cy: 16, r: 10, fill: "#F2A0A0", opacity: .55 }, F); el("circle", { cx: 40, cy: 16, r: 10, fill: "#F2A0A0", opacity: .55 }, F);
  E.drop = el("path", { d: "M54 -46 Q64 -26 54 -20 Q44 -26 54 -46 Z", fill: "#8EC8F0", ...SK(3), opacity: 0 }, F);
  if (o.noFace) F.setAttribute("opacity", 0);
  // しゃりん
  E.wheels = [[-140, 36], [-30, 40], [70, 40]].map(([x, r]) => { const g = el("g", { transform: `translate(${x * L} -40)` }, b); el("circle", { r, fill: "#C9353E", ...SK(5) }, g); const sp = el("path", { d: `M${-r + 6} 0 H${r - 6} M0 ${-r + 6} V${r - 6}`, ...NOF, ...SK(4) }, g); el("circle", { r: 8, fill: EI }, g); return { sp, r }; });
  E.rod = el("path", { ...NOF, stroke: "#9A9A9A", "stroke-width": 9, "stroke-linecap": "round" }, b);
  // けむり
  E.smokeG = el("g", {}, E.root); E.puffs = [];
  let ang = 0, pt = 0, bl = 1, nb = 2;
  TICK.add(dt => {
    const t = now(); ang += E.v * dt * 3.2; pt -= dt * (0.4 + Math.abs(E.v) * .9) * E.puff;
    E.wheels.forEach(w => w.sp.setAttribute("transform", `rotate(${(ang * 57.3).toFixed(1)})`));
    const rx = Math.cos(ang) * 22, ry = Math.sin(ang) * 22; E.rod.setAttribute("d", `M${(-140 * L + rx).toFixed(1)} ${(-40 + ry).toFixed(1)} L${(70 * L + rx).toFixed(1)} ${(-40 + ry).toFixed(1)}`);
    const bob = Math.abs(E.v) > .05 ? Math.sin(t * 18) * 2.5 : Math.sin(t * 2) * 1.2;
    b.setAttribute("transform", `translate(0 ${(bob + E.bob).toFixed(2)})`);
    E.root.setAttribute("transform", `translate(${E.x.toFixed(1)} ${E.y.toFixed(1)}) rotate(${E.rot.toFixed(2)}) scale(${(E.s * (E.dir || 1)).toFixed(3)} ${E.s.toFixed(3)})`);
    // けむり（せかいの むきに あがる）
    if (pt < 0 && E.puff > 0) { pt = .28; const c = el("circle", { fill: o.smokeCol || "#FFFFFF", stroke: "#D6DCE2", "stroke-width": 4 }, E.smokeG); E.puffs.push({ c, x: 90 * L, y: -290, k: 0 }); }
    E.puffs = E.puffs.filter(p => { p.k += dt * .7; p.x -= (30 + E.v * 60) * dt; p.y -= 90 * dt; const r = (14 + p.k * 60) * (.7 + .3 * E.puff);
      p.c.setAttribute("cx", p.x.toFixed(1)); p.c.setAttribute("cy", p.y.toFixed(1)); p.c.setAttribute("r", r.toFixed(1)); p.c.setAttribute("opacity", Math.max(0, .9 - p.k).toFixed(2)); if (p.k > .9) { p.c.remove(); return false; } return true; });
    // かお
    nb -= dt; if (nb < 0) { bl = 0; nb = 2 + Math.random() * 3; } bl = Math.min(1, bl + dt * 7);
    const m = E.mood, lid = m === "sleepy" || E.tired ? .55 : m === "smug" ? .45 : 0, shut = bl < .5 ? 1 - bl * 2 : 0;
    const L2 = Math.min(1, lid + shut * (1 - lid)); E.lids.setAttribute("d", L2 > .02 ? `M-42 -34 Q-24 ${(-34 + 40 * L2).toFixed(1)} -6 -34 Z M6 -34 Q24 ${(-34 + 40 * L2).toFixed(1)} 42 -34 Z` : "M0 0");
    E.eyes.forEach(e => e.pu.setAttribute("transform", `translate(${(E.look * 6).toFixed(1)} ${m === "sad" ? 4 : 0})`));
    E.brows.setAttribute("d", m === "effort" ? "M-42 -42 L-10 -34 M42 -42 L10 -34" : m === "sad" ? "M-40 -34 L-10 -42 M40 -34 L10 -42" : m === "smug" ? "M-42 -40 L-8 -44 M42 -44 L8 -40" : m === "angry" ? "M-40 -46 L-8 -34 M40 -46 L8 -34" : "M-38 -42 Q-24 -50 -10 -42 M38 -42 Q24 -50 10 -42");
    const wob = m === "effort" ? Math.sin(t * 14) * 2 : 0;
    E.mouth.setAttribute("d", m === "sad" ? "M-18 30 Q0 18 18 30 Q0 24 -18 30 Z" : m === "o" ? "M-10 22 Q0 8 10 22 Q0 40 -10 22 Z" : m === "effort" ? `M-20 ${24 + wob} L20 ${24 - wob} L20 32 L-20 32 Z` : m === "smug" ? "M-16 26 Q4 30 18 20 Q4 34 -16 26 Z" : m === "angry" ? "M-18 30 Q0 22 18 30 L18 32 L-18 32 Z" : m === "big" ? "M-26 16 Q0 52 26 16 Z" : "M-20 20 Q0 40 20 20 Q0 30 -20 20 Z");
    E.drop.setAttribute("opacity", E.sweat ? (.6 + .4 * Math.sin(t * 6)).toFixed(2) : 0);
  });
  return E;
}
function engineDrive(E, x, dur, e = ease.io) { E.v = (x > E.x ? 1 : -1) * Math.min(3, Math.abs(x - E.x) / dur / 120); return tw(E, "x", x, dur, e).then(() => E.v = 0); }
/* かしゃ（おもちゃ・ごちそう）：きかんしゃの うしろに つく */
function toyCar(g, kind = "toys") {
  const k = el("g", {}, g), C = { root: k, heads: [] };
  el("rect", { x: -150, y: -70, width: 300, height: 30, rx: 6, fill: "#3B2E2A" }, k);
  el("rect", { x: -150, y: -170, width: 300, height: 104, rx: 10, fill: kind === "toys" ? "#E5655A" : "#F2C64E", ...SK(5) }, k);
  el("path", { d: "M-140 -150 H140", ...NOF, stroke: "#FFFFFF", "stroke-width": 6, opacity: .7 }, k);
  [-100, 100].forEach(x => { const w = el("g", { transform: `translate(${x} -40)` }, k); el("circle", { r: 30, fill: "#C9353E", ...SK(5) }, w); el("circle", { r: 7, fill: EI }, w); });
  if (kind === "toys") {
    const mk = (x, f) => { const h = el("g", {}, k); f(h); C.heads.push({ h, x, y: -180, ph: Math.random() * 6 }); };
    mk(-90, h => { el("path", { d: "M-34 0 L0 -86 L34 0 Z", fill: "#7EC4E8", ...SK(4) }, h); el("circle", { cx: 0, cy: -88, r: 10, fill: "#F2C64E", ...SK(3) }, h); el("circle", { cx: 0, cy: 24, r: 42, fill: "#FFFFFF", ...SK(4.5) }, h); el("circle", { cx: 0, cy: 30, r: 10, fill: "#E5404F", ...SK(3) }, h);
      [-14, 14].forEach(x => el("circle", { cx: x, cy: 16, r: 5, fill: EI }, h)); el("path", { d: "M-16 44 Q0 56 16 44", ...NOF, ...SK(4) }, h); }); // ピエロ
    mk(0, h => { [-30, 30].forEach(x => el("circle", { cx: x, cy: -14, r: 15, fill: "#B07A4A", ...SK(4) }, h)); el("circle", { cx: 0, cy: 20, r: 40, fill: "#B07A4A", ...SK(4.5) }, h); el("ellipse", { cx: 0, cy: 34, rx: 18, ry: 13, fill: "#E8CFA8", ...SK(3) }, h);
      [-14, 14].forEach(x => el("circle", { cx: x, cy: 12, r: 5, fill: EI }, h)); el("circle", { cx: 0, cy: 30, r: 5, fill: EI }, h); }); // くま
    mk(90, h => { el("path", { d: "M-40 30 Q-46 -24 0 -24 Q46 -24 40 30 Z", fill: "#F2C64E", ...SK(4) }, h); el("circle", { cx: 0, cy: 22, r: 34, fill: "#F8DCC6", ...SK(4.5) }, h); el("path", { d: "M-34 8 Q0 -18 34 8 Q0 -6 -34 8 Z", fill: "#F2C64E", ...SK(3) }, h);
      [-12, 12].forEach(x => el("circle", { cx: x, cy: 22, r: 4.5, fill: EI }, h)); el("path", { d: "M-8 38 Q0 44 8 38", ...NOF, ...SK(3.5) }, h); el("path", { d: "M26 -10 l16 -12 l4 18 Z", fill: "#E5404F", ...SK(3) }, h); }); // にんぎょう
  } else {
    const f = el("g", {}, k); [[-100, -180, "#E5404F"], [-60, -186, "#F29A3E"], [-20, -178, "#E5404F"], [20, -184, "#F29A3E"]].forEach(([x, y, c]) => { el("circle", { cx: x, cy: y, r: 22, fill: c, ...SK(4) }, f); el("path", { d: `M${x} ${y - 20} l4 -12`, ...NOF, ...SK(3.5) }, f); });
    [70, 110].forEach(x => { el("rect", { x: x - 16, y: -236, width: 32, height: 66, rx: 10, fill: "#FFFFFF", ...SK(4) }, f); el("rect", { x: x - 10, y: -248, width: 20, height: 14, fill: "#7EC4E8", ...SK(3) }, f); });
    C.heads.push({ h: f, x: 0, y: 0, ph: 0, still: 1 });
  }
  C.hop = 0;
  TICK.add(dt => { const t = now(); C.heads.forEach(H => { if (H.still) return; const j = Math.max(0, Math.sin(t * 9 + H.ph)) * 18 * C.hop; H.h.setAttribute("transform", `translate(${H.x} ${(H.y - j).toFixed(1)})`); }); C.hop = Math.max(0, C.hop - dt * .5); });
  return C;
}
/* れっしゃ（きかんしゃ ＋ かしゃ）を ひとつに：T.x/T.y/T.rot で まとめて うごかす */
function toyTrain(g, eng, cars) {
  const T = { x: 0, y: 0, rot: 0, s: 1, g: el("g", {}, g) }; const carG = el("g", {}, T.g); T.cars = cars.map((kd, i) => { const c = toyCar(carG, kd); c.root.setAttribute("transform", `translate(${-440 - i * 340} 0)`); return c; });
  T.g.appendChild(eng.root); eng.x = 0; eng.y = 0; T.eng = eng;
  TICK.add(() => T.g.setAttribute("transform", `translate(${T.x.toFixed(1)} ${T.y.toFixed(1)}) rotate(${T.rot.toFixed(2)}) scale(${T.s})`));
  return T;
}
function rails(g, x0, x1, y, col = "#7A5A3E") { el("path", { d: `M${x0} ${y + 6} H${x1}`, ...NOF, stroke: "#5A4A44", "stroke-width": 10 }, g); for (let x = x0; x < x1; x += 46) el("rect", { x, y: y + 2, width: 26, height: 16, fill: col, ...SK(2.5) }, g); }
function note(g, x, y) { const k = el("g", { transform: `translate(${x} ${y})` }, g); el("path", { d: "M0 0 V-60 L30 -70 V-14", ...NOF, ...SK(6) }, k); el("ellipse", { cx: -10, cy: 2, rx: 14, ry: 10, fill: EI }, k); el("ellipse", { cx: 20, cy: -12, rx: 14, ry: 10, fill: EI }, k);
  let t = 0; TICK.add(dt => { t += dt; k.setAttribute("transform", `translate(${(x + Math.sin(t * 4) * 20).toFixed(1)} ${(y - t * 80).toFixed(1)})`); k.setAttribute("opacity", Math.max(0, 1 - t / 2).toFixed(2)); if (t > 2) { k.remove(); return false; } }); }
function tear(g, x, y) { const k = el("path", { d: "M0 -14 Q10 4 0 10 Q-10 4 0 -14 Z", fill: "#8EC8F0", ...SK(3) }, g); let t = 0; TICK.add(dt => { t += dt; k.setAttribute("transform", `translate(${x} ${(y + t * t * 200).toFixed(1)})`); k.setAttribute("opacity", Math.max(0, 1 - t).toFixed(2)); if (t > 1) { k.remove(); return false; } }); }

/* ---- せかい いっしゅう の ひとびと ---- */
Object.assign(OUTFIT, {
  fogg: { coat: "#2B2B36", trim: "#5A5A6E", pants: "#5A5A66", boots: "#1C1D22", acc: ["tie", "buttons"] },
  pass: { coat: "#C9353E", trim: "#F2C64E", pants: "#3E5A8A", boots: "#3B2E2A", acc: ["buttons"] },
  fix: { coat: "#8A6A44", trim: "#5A4232", pants: "#6E5A44", boots: "#3B2E2A", acc: ["hat", "buttons"] },
  club: { coat: "#3E4A5A", trim: "#9A8A6A", pants: "#3E3E46", boots: "#1C1D22", acc: ["tie", "buttons"] },
  sailor: { coat: "#2F4A7A", trim: "#F4F1EA", pants: "#F4F1EA", boots: "#3B2E2A", acc: ["buttons2"] },
  police: { coat: "#1F2A44", trim: "#B8B0A0", pants: "#1F2A44", boots: "#1C1D22", acc: ["buttons2"] },
  tengu: { coat: "#C9353E", trim: "#F2C64E", pants: "#F4F1EA", boots: "#3B2E2A", acc: [] },
});
function topHat(p, col = "#1E1E26") { const H = p.head.g, hy = -250, k = el("g", {}, H); el("ellipse", { cx: 0, cy: hy - 42, rx: 60, ry: 12, fill: col, ...SK(4) }, k); el("path", { d: `M-34 ${hy - 44} L-32 ${hy - 120} L32 ${hy - 120} L34 ${hy - 44} Z`, fill: col, ...SK(4) }, k); el("path", { d: `M-33 ${hy - 58} H33`, ...NOF, stroke: "#8A3A3A", "stroke-width": 10 }, k); p.topHat = k; return k; }
const makeFogg = () => { const p = makeEuro({ hair: "#5A4232", style: "slick", beard: "none", skin: "#F0C8A8", outfit: "fogg" }); topHat(p); return p; };
const makePass = (outfit = "pass") => makeEuro({ hair: "#2B2326", style: "curly", beard: "mous", skin: "#EBC3A0", outfit });
const makeFix = () => makeEuro({ hair: "#8A5A32", style: "short", beard: "bigmous", skin: "#EBC3A0", outfit: "fix" });
const makeAouda = () => makeLadyE({ hair: "#2B2326", dress: "#E58A3E", gem: "#3E8E7E", skin: "#E2B48E" });
const makeClub = (k = 1) => makeEuro({ hair: ["#D9D6D2", "#7A5232", "#B8A88C"][k % 3], style: ["bald", "slick", "short"][k % 3], beard: ["bigmous", "none", "full"][k % 3], outfit: "club" });
function tenguMask(p, on = 1) { const H = p.head.g, hy = -250; const k = el("g", { opacity: on }, H); el("ellipse", { cx: 0, cy: hy + 4, rx: 46, ry: 50, fill: "#D8303A", ...SK(4.5) }, k); el("path", { d: `M-4 ${hy + 4} L64 ${hy - 6} L66 ${hy + 6} L-4 ${hy + 20} Z`, fill: "#D8303A", ...SK(4) }, k);
  el("path", { d: `M-30 ${hy - 14} L-10 ${hy - 6} M30 ${hy - 14} L10 ${hy - 6}`, ...NOF, ...SK(6) }, k); [-18, 18].forEach(x => el("circle", { cx: x, cy: hy + 2, r: 6, fill: "#F2C64E", ...SK(3) }, k)); el("path", { d: `M-40 ${hy + 34} Q0 ${hy + 60} 40 ${hy + 34}`, ...NOF, stroke: "#FFFFFF", "stroke-width": 12 }, k); p.tengu = k; return k; }
/* ぞう */
function makeElephant(g, x, y, s = 1) {
  const Z = { x, y, s, face: 1, walk: 0, trunk: 0, root: el("g", {}, g) }; const b = el("g", {}, Z.root), C = "#9A9AA8", CD = "#7E7E8C";
  const legs = [-90, -40, 50, 100].map(lx => { const l = el("g", { transform: `translate(${lx} -70)` }, b); el("rect", { x: -22, y: 0, width: 44, height: 74, rx: 14, fill: lx === -40 || lx === 100 ? CD : C, ...SK(4.5) }, l); return { l, lx }; });
  el("ellipse", { cx: 0, cy: -140, rx: 150, ry: 96, fill: C, ...SK(5) }, b);
  el("path", { d: "M-60 -230 Q0 -250 60 -230 L76 -170 L-76 -170 Z", fill: "#C9353E", ...SK(4) }, b); // しきもの
  el("path", { d: "M-76 -170 L-64 -150 L-52 -170 L-40 -150 L-28 -170 L-16 -150 L-4 -170 L8 -150 L20 -170 L32 -150 L44 -170 L56 -150 L68 -170", ...NOF, stroke: "#F2C64E", "stroke-width": 5 }, b);
  const head = el("g", { transform: "translate(150 -170)" }, b); el("path", { d: "M-40 -60 Q-110 -40 -90 40 Q-60 60 -20 20 Z", fill: CD, ...SK(4.5) }, head); // みみ
  el("circle", { cx: 0, cy: 0, r: 70, fill: C, ...SK(5) }, head); el("circle", { cx: 24, cy: -14, r: 8, fill: EI }, head); el("circle", { cx: 27, cy: -17, r: 2.5, fill: "#FFFFFF" }, head);
  el("path", { d: "M44 30 Q60 40 52 56 Q40 50 44 30 Z", fill: "#FFFFF0", ...SK(3) }, head);
  const tr = el("path", { ...NOF, stroke: C, "stroke-width": 34, "stroke-linecap": "round" }, head), tr2 = el("path", { ...NOF, stroke: EI, "stroke-width": 44, "stroke-linecap": "round" }, head); head.insertBefore(tr2, tr);
  el("path", { d: "M-150 -150 Q-180 -120 -176 -90", ...NOF, ...SK(6) }, b);
  Z.seat = el("g", { transform: "translate(0 -236)" }, b); Z.body = b; Z.head = head;
  TICK.add(dt => { const t = now(), w = Z.walk ? Math.sin(t * 7) : 0; legs.forEach((L, i) => L.l.setAttribute("transform", `translate(${L.lx} -70) rotate(${(w * 14 * (i % 2 ? 1 : -1)).toFixed(1)} 0 0)`));
    const a = Math.sin(t * 1.6) * .3 + Z.trunk; const ex = 70 + Math.cos(.8 + a) * 40, ey = 60 + Math.sin(.8 + a) * 70; const d = `M50 10 Q${(80 + a * 30).toFixed(1)} 40 ${ex.toFixed(1)} ${ey.toFixed(1)} Q${(ex + 10).toFixed(1)} ${(ey + 40 - a * 80).toFixed(1)} ${(ex + 40 + a * 60).toFixed(1)} ${(ey + 40 - a * 140).toFixed(1)}`;
    tr.setAttribute("d", d); tr2.setAttribute("d", d); b.setAttribute("transform", `translate(0 ${(Z.walk ? Math.abs(w) * -6 : 0).toFixed(1)})`);
    Z.root.setAttribute("transform", `translate(${Z.x.toFixed(1)} ${Z.y.toFixed(1)}) scale(${(Z.s * Z.face).toFixed(3)} ${Z.s})`); });
  return Z;
}
/* きせん（えんとつ つき）・とけい・バッファロー・そり */
function steamer(g, x, y, s = 1, col = "#2F3A4A") { const k = el("g", { transform: `translate(${x} ${y}) scale(${s})` }, g), S = { root: k, smoke: el("g", {}, g) };
  el("path", { d: "M-300 -60 L300 -60 L250 40 L-270 40 Z", fill: col, ...SK(5) }, k); el("path", { d: "M-290 -40 H290", ...NOF, stroke: "#C9353E", "stroke-width": 10 }, k);
  el("rect", { x: -180, y: -130, width: 300, height: 70, rx: 6, fill: "#F4F1EA", ...SK(4.5) }, k); [-150, -100, -50, 0, 50, 90].forEach(wx => el("circle", { cx: wx, cy: -96, r: 12, fill: "#7EC4E8", ...SK(3) }, k));
  [[-60, "#C9353E"], [60, "#C9353E"]].forEach(([fx, c]) => { el("rect", { x: fx - 24, y: -240, width: 48, height: 112, fill: c, ...SK(4.5) }, k); el("rect", { x: fx - 24, y: -240, width: 48, height: 20, fill: "#2B2230" }, k); });
  el("path", { d: "M-260 -60 V-210 M200 -60 V-200", ...NOF, ...SK(6) }, k); return S; }
function wallClock(g, x, y, s = 1) { const k = el("g", { transform: `translate(${x} ${y}) scale(${s})` }, g); el("rect", { x: -70, y: -90, width: 140, height: 300, rx: 14, fill: "#7A4E2E", ...SK(5) }, k); el("circle", { cx: 0, cy: 0, r: 58, fill: "#FFF8E6", ...SK(5) }, k);
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; el("path", { d: `M${Math.sin(a) * 46} ${-Math.cos(a) * 46} L${Math.sin(a) * 52} ${-Math.cos(a) * 52}`, ...NOF, ...SK(4) }, k); }
  const C = { root: k, h: el("path", { d: "M0 0 V-30", ...NOF, ...SK(7) }, k), m: el("path", { d: "M0 0 V-46", ...NOF, ...SK(5) }, k), pend: el("g", {}, k), hh: 8, mm: 40 };
  el("circle", { r: 6, fill: EI }, k); el("path", { d: "M0 80 V170", ...NOF, ...SK(4) }, C.pend); el("circle", { cx: 0, cy: 176, r: 18, fill: "#F2C64E", ...SK(4) }, C.pend);
  TICK.add(() => { C.h.setAttribute("transform", `rotate(${(C.hh * 30 + C.mm * .5).toFixed(1)})`); C.m.setAttribute("transform", `rotate(${(C.mm * 6).toFixed(1)})`); C.pend.setAttribute("transform", `rotate(${(Math.sin(now() * 3) * 12).toFixed(1)} 0 80)`); });
  return C; }
function bison(g, x, y, s = 1) { const k = el("g", { transform: `translate(${x} ${y}) scale(${s})` }, g); [-50, -20, 30, 60].forEach(lx => el("rect", { x: lx - 9, y: -50, width: 18, height: 50, rx: 6, fill: "#4A3424", ...SK(3.5) }, k));
  el("ellipse", { cx: 0, cy: -80, rx: 90, ry: 52, fill: "#7A5232", ...SK(4.5) }, k); el("path", { d: "M-80 -100 Q-110 -150 -60 -130 Q-20 -160 20 -120 Z", fill: "#5A3A22", ...SK(4) }, k);
  el("ellipse", { cx: -96, cy: -70, rx: 40, ry: 36, fill: "#5A3A22", ...SK(4.5) }, k); el("path", { d: "M-120 -96 q-14 -20 4 -26 M-80 -100 q10 -22 -6 -28", ...NOF, stroke: "#F4F1EA", "stroke-width": 7, "stroke-linecap": "round" }, k); el("circle", { cx: -108, cy: -72, r: 5, fill: "#FFFFFF" }, k); return k; }
function sailSled(g) { const k = el("g", {}, g); el("path", { d: "M-200 0 L200 0 Q240 0 250 -30", ...NOF, ...SK(8) }, k); el("rect", { x: -190, y: -60, width: 380, height: 50, rx: 8, fill: "#B5824E", ...SK(5) }, k); el("path", { d: "M0 -60 V-400", ...NOF, ...SK(8) }, k);
  const sail = el("path", { d: "M8 -390 Q170 -260 8 -90 Z", fill: "#F4F1EA", ...SK(5) }, k); return { root: k, sail }; }
function palm(g, x, y, s = 1) { const k = el("g", { transform: `translate(${x} ${y}) scale(${s})` }, g); el("path", { d: "M-10 0 Q-20 -160 10 -300 L28 -300 Q4 -160 14 0 Z", fill: "#8A6A44", ...SK(4.5) }, k);
  [[-1, -.4], [-1, .3], [1, -.4], [1, .3], [0, -1]].forEach(([dx, dy]) => el("path", { d: `M18 -300 Q${18 + dx * 90} ${-340 + dy * 60} ${18 + dx * 170} ${-290 + dy * 90} Q${18 + dx * 90} ${-310 + dy * 40} 18 -296 Z`, fill: "#4E9A4E", ...SK(4) }, k)); return k; }
function lanternStr(g, x0, x1, y) { const k = el("g", {}, g); el("path", { d: `M${x0} ${y} Q${(x0 + x1) / 2} ${y + 60} ${x1} ${y}`, ...NOF, ...SK(3) }, k); for (let i = 1; i < 7; i++) { const t = i / 7, lx = x0 + (x1 - x0) * t, ly = y + 60 * 4 * t * (1 - t) * .5 + 20; el("ellipse", { cx: lx, cy: ly + 20, rx: 22, ry: 28, fill: "#E5404F", ...SK(3.5) }, k); el("ellipse", { cx: lx, cy: ly + 20, rx: 10, ry: 14, fill: "#FFD27A", opacity: .8 }, k); } return k; }
