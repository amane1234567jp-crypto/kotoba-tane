/* ================= 場面（ゼンダじょうの とりこ その6〜その10） ================= */
function bgZenda(g, night) { // ゼンダじょう（そと）：ほり・はねばし
  if (night) { sky(g, "skyZn", "#141B3D", "#3B4A7A"); el("circle", { cx: 260, cy: 160, r: 50, fill: "#FFF3C0", ...SK(4) }, g); for (let i = 0; i < 30; i++) el("circle", { cx: (i * 263) % 1600, cy: 60 + (i * 97) % 300, r: 2.5, fill: "#FFFFFF", opacity: .8 }, g); }
  else { sky(g, "skyZd", "#BFE1EE", "#F6F0DC"); driftClouds(g, [[300, 140, .9, 10], [1300, 190, .7, 14]]); }
  mountains(g, [[560, 60, night ? "#2E3858" : "#A7B8C2", 6]]);
  el("path", { d: "M-100 760 L1700 760 L1700 1100 L-100 1100 Z", fill: night ? "#2E4038" : "#8FA86E" }, g);
  const c = castleZenda(g, 1000, 760, .65, night); // てっぺんまで がめんに おさまる おおきさ
  moat(el("g", {}, g), 760, night); const br = el("g", {}, g); // はねばし
  el("path", { d: "M-70 0 L70 0 L100 130 L-100 130 Z", fill: "#8B6342", ...SK(5) }, br); for (let y = 20; y < 130; y += 22) el("path", { d: `M${-70 - y * .23} ${y} H${70 + y * .23}`, stroke: "#6E4A2E", "stroke-width": 4 }, br);
  const bo = { k: 1 }; TICK.add(() => br.setAttribute("transform", `translate(1000 760) scale(.7 ${(bo.k * .9).toFixed(3)})`));
  el("path", { d: "M-100 875 Q800 860 1700 880 L1700 1100 L-100 1100 Z", fill: night ? "#34483E" : "#9CBF78", ...SK(5) }, g);
  return { c, bo };
}
function bgHeya(g) { // よるの へや（ろうそく）
  el("rect", { x: -100, y: -100, width: 1800, height: 1200, fill: "#5A4A6E" }, g); for (let x = -100; x < 1700; x += 80) el("path", { d: `M${x} -100 V820`, stroke: "#4E405F", "stroke-width": 20 }, g);
  const w = el("g", {}, g); el("path", { d: "M1080 520 L1080 220 Q1200 140 1320 220 L1320 520 Z", fill: "#1E2850", ...SK(6) }, w); el("circle", { cx: 1250, cy: 260, r: 30, fill: "#FFF3C0" }, w); el("path", { d: "M1200 170 V520 M1080 370 H1320", stroke: "#3B2E40", "stroke-width": 10 }, w);
  el("path", { d: "M-100 820 L1700 820 L1700 1100 L-100 1100 Z", fill: "#6E4A3A", ...SK(5) }, g);
  const t = el("g", {}, g); el("rect", { x: 440, y: 800, width: 420, height: 30, rx: 6, fill: "#9E6A3E", ...SK(4) }, t); el("path", { d: "M470 830 V960 M830 830 V960", stroke: "#7A4E2E", "stroke-width": 18 }, t);
  el("rect", { x: 520, y: 740, width: 22, height: 60, fill: "#FFFDF4", ...SK(3) }, t); const fl = el("path", { fill: "#FFC94A", ...SK(2.5) }, t); TICK.add(() => { const k = Math.sin(now() * 12) * 4; fl.setAttribute("d", `M531 ${710 + k} q-12 16 0 30 q12 -14 0 -30 Z`); });
  const glow = el("circle", { cx: 531, cy: 730, r: 260, fill: "#FFE08A", opacity: .12 }, g); return { win: w };
}
function bgHori(g) { // よるの ほり（おしろの かべの した）
  sky(g, "skyHo", "#141B3D", "#2B3C66"); el("circle", { cx: 260, cy: 420, r: 46, fill: "#FFF3C0", ...SK(4) }, g);
  el("rect", { x: 560, y: 380, width: 1240, height: 330, fill: "#5A5E78", ...SK(6) }, g); for (let y = 380; y < 700; y += 60) for (let x = 560; x < 1800; x += 120) el("rect", { x: x + ((y / 60) % 2) * 60, y, width: 120, height: 60, ...NOF, stroke: "#4A4E66", "stroke-width": 4 }, g);
  for (let x = 560; x < 1800; x += 80) el("rect", { x, y: 340, width: 50, height: 44, fill: "#5A5E78", ...SK(4) }, g);
  const win = el("g", {}, g); el("rect", { x: 1110, y: 450, width: 90, height: 90, fill: "#FFE08A", ...SK(5) }, win); for (let x = 1124; x < 1200; x += 20) el("path", { d: `M${x} 450 V540`, stroke: "#4A4E66", "stroke-width": 6 }, win);
  const back = el("g", {}, g);
  el("rect", { x: -100, y: 700, width: 1800, height: 400, fill: "#2B3C66" }, g); // みず（おくの そう）
  el("path", { d: "M-100 700 L300 700 L380 1100 L-100 1100 Z", fill: "#34483E", ...SK(5) }, g); // ひだりの きし
  const mid = el("g", {}, g);
  const front = el("rect", { x: 300, y: 760, width: 1500, height: 340, fill: "#2B3C66", opacity: .93 }, g); // てまえの みず（からだが しずむ）
  const wv = el("g", { ...NOF, stroke: "#7F96C9", "stroke-width": 4, "stroke-linecap": "round" }, g); TICK.add(() => { const t = now(); wv.innerHTML = ""; for (let i = 0; i < 10; i++) { const x = (i * 197 + t * 30) % 1700 - 100, y = 780 + (i * 61) % 300; if (x > 330) el("path", { d: `M${x.toFixed(0)} ${y} q20 -8 40 0 q20 8 40 0` }, wv); } });
  return { win, back, mid };
}
function bgChika(g) { // ちかの へや
  el("rect", { x: -100, y: -100, width: 1800, height: 1200, fill: "#4A4A58" }, g); for (let y = -100; y < 820; y += 70) for (let x = -100; x < 1700; x += 130) el("rect", { x: x + ((y / 70) % 2) * 65, y, width: 130, height: 70, ...NOF, stroke: "#3A3A46", "stroke-width": 5 }, g);
  const w = el("g", {}, g); el("rect", { x: 1180, y: 380, width: 160, height: 120, fill: "#2B3C66", ...SK(6) }, w); el("circle", { cx: 1300, cy: 420, r: 18, fill: "#FFF3C0" }, w); for (let x = 1200; x < 1340; x += 28) el("path", { d: `M${x} 380 V500`, stroke: "#2B2B36", "stroke-width": 8 }, w);
  el("rect", { x: 140, y: 420, width: 240, height: 400, fill: "#1C1C24", ...SK(5) }, g); const door = el("g", {}, g); const dp = el("g", {}, door); el("rect", { x: 0, y: 0, width: 240, height: 400, fill: "#6E4A2E", ...SK(5) }, dp); [80, 200, 320].forEach(y => el("path", { d: `M0 ${y} H240`, stroke: "#3B2E2A", "stroke-width": 10 }, dp)); el("circle", { cx: 200, cy: 210, r: 10, fill: "#C9A060", ...SK(3) }, dp);
  const dO = { a: 0 }; TICK.add(() => dp.setAttribute("transform", `translate(140 420) scale(${Math.cos(dO.a).toFixed(3)} 1)`));
  el("path", { d: "M-100 820 L1700 820 L1700 1100 L-100 1100 Z", fill: "#3A3A44", ...SK(5) }, g);
  [[880, 980], [960, 990], [1040, 975]].forEach(([x, y]) => el("ellipse", { cx: x, cy: y, rx: 90, ry: 20, fill: "#C9A65A", ...SK(3) }, g)); // わら
  el("path", { d: "M1500 520 q-20 40 0 80 q20 40 0 80 q-20 40 0 80", ...NOF, stroke: "#8A8A96", "stroke-width": 8 }, g); // くさり
  lampProp(g, 640, 700, 1); el("rect", { x: 600, y: 700, width: 80, height: 120, fill: "#5A4A3E", ...SK(4) }, g);
  el("rect", { x: -100, y: -100, width: 1800, height: 1200, fill: "#101830", opacity: .2 }, g);
  return { dO };
}
function bgStation(g) { // えき
  sky(g, "skyEk", "#F2C4A8", "#FBEBD8"); driftClouds(g, [[300, 150, .8, 8]]); castleZenda(g, 1320, 600, .28); // みやこの おしろ
  el("path", { d: "M-100 600 Q800 580 1700 610 L1700 1100 L-100 1100 Z", fill: "#9CB878" }, g);
  el("path", { d: "M-100 690 H1700", stroke: "#7A5A3E", "stroke-width": 10 }, g);
  const trG = el("g", {}, g);
  el("path", { d: "M-100 760 L1700 760 L1700 1100 L-100 1100 Z", fill: "#C9BCA2", ...SK(5) }, g); el("path", { d: "M-100 780 H1700", stroke: "#F2EDE0", "stroke-width": 10 }, g);
  [200, 1400].forEach(x => { el("path", { d: `M${x} 760 V360`, stroke: "#5A4A3E", "stroke-width": 16 }, g); }); el("path", { d: "M100 360 L1500 360 L1460 300 L140 300 Z", fill: "#B8453E", ...SK(5) }, g);
  return { trG };
}

const SCENES8 = {
  zenda(g) {
    const Z = bgZenda(g, 0); const far = el("g", {}, g);
    const rp = pup(far, makeRupert, 1000, 750, .36, 1); rp.root.setAttribute("opacity", 0);
    const ru = pup(g, () => makeRudolf("king"), -200, 1010, 1.05, 1), sa = pup(g, makeSapt, -350, 1010, 1, 1), fr = pup(g, makeFritz, -480, 1010, 1, 1);
    bush(g, 130, 1050, 1.3); bush(g, 420, 1060, 1.1);
    return { ...Z, rp, ru, sa, fr, fx: el("g", {}, g), top: el("g", {}, g), cam: camera(g) };
  },
  heya(g) {
    const H = bgHeya(g); const ru = pup(g, () => makeRudolf("king"), 760, 990, 1.05, 1), sa = pup(g, makeSapt, 1000, 990, 1, -1);
    const let1 = letterProp(el("g", { opacity: 0 }, g), 0, 0, 1); const lo = { x: 1200, y: 400, r: 0 }; TICK.add(() => let1.parentNode.setAttribute("transform", `translate(${lo.x.toFixed(1)} ${lo.y.toFixed(1)}) rotate(${lo.r.toFixed(1)})`));
    return { ...H, ru, sa, letG: let1.parentNode, lo, fx: el("g", {}, g), top: el("g", {}, g), cam: camera(g) };
  },
  hori(g0) {
    const g = el("g", { transform: "translate(0 140)" }, g0); // みはりの へいたいまで がめんに はいる ように ぜんたいを さげる
    el("rect", { x: -100, y: -240, width: 1800, height: 200, fill: "#141B3D" }, g);
    const H = bgHori(g);
    const ru = pup(H.mid, () => makeRudolf("night"), 160, 740, .9, 1), gd = pup(H.back, makeGuard, 1350, 380, .5, -1); gd.root.setAttribute("opacity", 0);
    const an = pup(H.back, makeAntoinette, 1320, 380, .5, -1); an.root.setAttribute("opacity", 0);
    const lad = el("g", { opacity: 0 }, H.back); ropeLadder(lad, 1240, 360, 800);
    return { ...H, ru, gd, an, lad, fx: el("g", {}, g), top: el("g", {}, g), cam: camera(g0) };
  },
  chika(g) {
    const C = bgChika(g); const ki = pup(g, () => makeKing("ragged"), 960, 980, 1, -1); ki.sp.jump.t = 50; ki.sp.head.t = 14; ki.sp.headY.t = 6;
    const ru = pup(g, () => makeRudolf("night"), 1900, 990, 1.05, -1), rp = pup(g, makeRupert, 260, 990, 1.05, 1); rp.root.setAttribute("opacity", 0);
    const swR = rapier(el("g", { opacity: 0 }, ru.armR.hand), ru.armR.hx, ru.armR.hy, 0, 1), swP = rapier(el("g", { opacity: 0 }, rp.armR.hand), rp.armR.hx, rp.armR.hy, 0, 1);
    return { ...C, ki, ru, rp, swR: swR.parentNode, swP: swP.parentNode, fx: el("g", {}, g), top: el("g", {}, g), cam: camera(g) };
  },
  zendaAsa(g) {
    const Z = bgZenda(g, 0); const sun = rays(g, 1500, 200, 16, "#FFE9A8"); sun.op = .18; const far = el("g", {}, g);
    const mi = pup(far, makeMichael, 1180, 930, .75, -1), g1 = pup(far, makeGuard, 895, 930, .75, -1), g2 = pup(far, makeGuard, 1340, 930, .75, -1);
    const sa = pup(g, makeSapt, -200, 1010, 1.05, 1), fr = pup(g, makeFritz, -380, 1010, 1, 1), s1 = pup(g, makeFritz, -540, 1010, .95, 1), s2 = pup(g, makeFritz, -700, 1010, .95, 1);
    const ki = pup(far, () => makeKing("ragged"), 1000, 760, .45, 1), ru = pup(far, () => makeRudolf("night"), 1000, 760, .45, 1); ki.root.setAttribute("opacity", 0); ru.root.setAttribute("opacity", 0);
    const r1 = rope(far), r2 = rope(far), r3 = rope(far);
    return { ...Z, sun, mi, g1, g2, sa, fr, s1, s2, ki, ru, ropes: [r1, r2, r3], fx: el("g", {}, g), top: el("g", {}, g), cam: camera(g) };
  },
  oumaK(g) { // おしろ：おうさまが もどる（ルドルフは まだ よるの ふく）
    bgPalace(g); const ki = pup(g, () => makeKing("king"), 900, 990, 1.05, -1), ru = pup(g, () => makeRudolf("night"), 640, 990, 1.05, 1), sa = pup(g, makeSapt, 1200, 990, 1, -1), fr = pup(g, makeFritz, 360, 990, 1, 1);
    return { ki, ru, sa, fr, fx: el("g", {}, g), top: el("g", {}, g), cam: camera(g) };
  },
  eki(g) {
    const E = bgStation(g); const tr = makeTrain(E.trG, [[() => makeRudolf("tabi"), 0, -70]]); tr.x = 600; tr.y = 740; tr.cars[0].inside.lastChild.setAttribute("opacity", 0); puffSmoke(E.trG, tr);
    const ru = pup(g, () => makeRudolf("tabi"), 600, 1000, 1.05, 1), fl = pup(g, makeFlavia, 1900, 1000, 1.05, -1), sa = pup(g, makeSapt, 200, 1000, 1, 1), fr = pup(g, makeFritz, 60, 1000, 1, 1);
    const ro = rose(el("g", { opacity: 0 }, g), 0, 0, 1); const rO = { x: 0, y: 0 };
    return { ...E, tr, ru, fl, sa, fr, roG: ro.parentNode, rO, fx: el("g", {}, g), top: el("g", {}, g), cam: camera(g) };
  },
};
const ACTS_Z6 = [
  async st => { await Promise.all([st.ru.walkTo(560, 2.2), st.sa.walkTo(380, 2.2), st.fr.walkTo(220, 2.2)]); [st.ru, st.sa, st.fr].forEach(c => c.face = 1); }, // ゼンダじょうの ちかくへ
  async st => { // たかい かべ ふかい ほり はねばし
    const C = st.cam; st.ru.x = 560; st.sa.x = 380; st.fr.x = 220; const trio = [st.ru, st.sa, st.fr], to = { v: 1 }; TICK.add(() => trio.forEach(c => c.root.setAttribute("opacity", to.v.toFixed(2)))); st.trioO = to; tw(to, "v", 0, .4); C.cx = 1000; C.cy = 640; await tw(C, "z", 1.5, 1); popWord(st.top, 1000, 470, "たかい かべ", "#5A4A6A", 46); await wait(.7); popWord(st.top, 1000, 830, "ふかい ほり", "#3E6A9A", 46); await wait(.7); await tw(st.bo, "k", -1, 1.2); popWord(st.top, 1000, 650, "ギギギ…", "#8B6342", 50); await tw(C, "z", 1, .8); tw(to, "v", 1, .4);
  },
  async st => { // ルパートが あらわれる
    st.bo.k = -1; st.ru.x = 560; st.sa.x = 380; st.fr.x = 220; await tw(st.bo, "k", 1, 1.2); st.rp.root.setAttribute("opacity", 1); st.rp.y = 750; await tw(st.rp, "y", 850, 1.2); st.rp.face = -1; [st.ru, st.sa, st.fr].forEach(c => c.surprise()); const C = st.cam; C.cx = 1000; C.cy = 800; await wait(.5); const to = st.trioO || { v: 1 }; if (!st.trioO) { const trio = [st.ru, st.sa, st.fr]; TICK.add(() => trio.forEach(c => c.root.setAttribute("opacity", to.v.toFixed(2)))); st.trioO = to; } tw(to, "v", 0, .4); await tw(C, "z", 1.7, 1);
  },
  async st => { // ここまで おいで
    const P = st.rp; st.cam.cx = 1000; st.cam.cy = 800; st.cam.z = 1.7; if (st.trioO) st.trioO.v = 0; st.bo.k = 1; P.root.setAttribute("opacity", 1); P.y = 850; P.face = -1; P.sp.armR.t = -150; talk(P, 2); popWord(st.top, 1000, 660, "ここまで おいで！", "#8A2E3A", 44);
  },
  async st => { // にやにや
    const P = st.rp; st.cam.cx = 1000; st.cam.cy = 800; st.cam.z = 1.7; if (st.trioO) st.trioO.v = 0; st.bo.k = 1; P.root.setAttribute("opacity", 1); P.y = 850; P.face = -1; P.sp.armR.t = 0; P.happy = 1; let t = 0; P.extra.push(dt => { t += dt; P.sp.lean.t = Math.sin(t * 10) * 6; }); popWord(st.top, 1090, 700, "ふふふ", "#8A2E3A", 40); await wait(1.2); await tw(P, "y", 750, 1); P.root.setAttribute("opacity", 0); await tw(st.bo, "k", -1, 1); await tw(st.cam, "z", 1, .8); if (st.trioO) tw(st.trioO, "v", 1, .4); st.ru.sp.head.t = 8;
  },
  async st => { // よる、てがみが とどく
    const L = st.lo; st.letG.setAttribute("opacity", 1); await Promise.all([tw(L, "x", 820, 1.2, ease.out), tw(L, "y", 760, 1.2, ease.out), tw(L, "r", 360, 1.2)]); L.r = 0; blip(700, 400, .15, "triangle", .05); st.ru.surprise(); st.sa.surprise();
  },
  async st => { // ちかの へやに いる
    const R = st.ru, L = st.lo; st.letG.setAttribute("opacity", 1); R.sp.armR.t = -80; L.x = 840; L.y = 790; await tw(L, "y", 720, .5);
    think(st.top, 1000, 330, inner => { el("rect", { x: 820, y: 220, width: 360, height: 230, fill: "#4A4A58", ...SK(4) }, inner); const k = pup(inner, () => makeKing("ragged"), 1000, 440, .45, 1); k.sp.jump.t = 30; k.sp.head.t = 14; });
  },
  async st => { // まどの したは ほり
    st.letG.setAttribute("opacity", 1); st.ru.sp.armR.t = -80; st.lo.x = 840; st.lo.y = 720;
    think(st.top, 1000, 330, inner => { el("rect", { x: 820, y: 220, width: 360, height: 180, fill: "#5A5E78", ...SK(4) }, inner); el("rect", { x: 960, y: 260, width: 60, height: 60, fill: "#FFE08A", ...SK(3.5) }, inner); el("rect", { x: 820, y: 400, width: 360, height: 60, fill: "#5D9CC4", ...SK(4) }, inner); el("path", { d: "M990 330 V390 M980 380 L990 395 L1000 380", ...NOF, ...SK(4) }, inner); });
  },
  async st => { // アントワネット
    st.letG.setAttribute("opacity", 1); st.ru.sp.armR.t = -80; st.lo.x = 840; st.lo.y = 720;
    think(st.top, 1000, 330, inner => { const a = pup(inner, makeAntoinette, 1000, 460, .48, -1); a.happy = 1; }); popWord(st.fx, 1150, 560, "アントワネット", "#8E6AB8", 46);
  },
  async st => { const R = st.ru; st.letG.setAttribute("opacity", 0); R.sp.armR.t = -160; R.hop(.6); talk(R, 1.4); popWord(st.top, 760, 460, "いくぞ！", "#C9353E", 90); st.sa.joy(1200); }, // ほりを およいで しのびこもう
];
const ACTS_Z7 = [
  async st => { const R = st.ru; smokeBurst(st.fx, 760, 820, .6); await wait(.5); R.setOutfit("night"); sparkleBurst(st.top, 760, 700, 12, ["#9AB4E8", "#FFFFFF"]); popWord(st.top, 760, 460, "まっくろ", "#2E3240", 70); }, // くろい ふくに きがえる（ふくそう）
  async st => { const R = st.ru; await R.walkTo(320, 1.4); R.face = 1; await tw(R, "y", 900, 1.2); ripple(st.fx, 380, 780); }, // しずかに ほりへ
  async st => { // すいすい およぐ
    const R = st.ru; R.y = 900; R.x = 320; R.swing = 0; let ph = 0; st.swim = 1; R.extra.push(dt => { if (!st.swim) return; ph += dt * 6; R.sp.armL.t = -150 + Math.sin(ph) * 60; R.sp.armR.t = 150 - Math.sin(ph) * 60; R.sp.lean.t = 30; }); await tw(R, "x", 760, 2.6, ease.lin);
  },
  async st => { const R = st.ru; R.y = 900; await tw(R, "x", 1120, 2.4, ease.lin); st.swim = 0; R.sp.lean.t = 0; R.sp.armL.t = 0; R.sp.armR.t = 0; R.face = 1; }, // かべの した
  async st => { const C = st.cam; st.ru.x = 1120; st.ru.y = 900; C.cx = 1150; C.cy = 560; await tw(C, "z", 1.8, 1.2); sparkleBurst(st.fx, 1155, 495, 8); await wait(.8); await tw(C, "z", 1, .8); }, // ちいさな まど
  async st => { st.ru.x = 1120; st.ru.y = 900; st.ru.sp.head.t = -16; popWord(st.top, 1155, 430, "……", "#FFE08A", 70); await wait(.8); popWord(st.top, 1000, 470, "おうさま？", "#FFE08A", 50); talk(st.ru, 1); }, // こえが きこえる
  async st => { // みはりが きづいた
    const G = st.gd; st.ru.x = 1120; st.ru.y = 900; G.root.setAttribute("opacity", 1); G.y = 470; await tw(G, "y", 380, .6); G.bigSurprise(st.fx, 1350, 200); st.ru.bigSurprise(null);
  },
  async st => { // だれだ！ ランプ（山場）
    const G = st.gd; G.root.setAttribute("opacity", 1); G.y = 380; st.ru.x = 1120; st.ru.y = 900; const lp = el("g", {}, G.armR.hand); lampProp(lp, G.armR.hx, G.armR.hy + 30, .8); G.sp.armR.t = -60;
    const cone = el("path", { d: "M1310 330 L980 900 L1260 900 Z", fill: "#FFE9A8", opacity: 0 }, st.fx); const o = { v: 0, x: 980 }; TICK.add(() => { cone.setAttribute("opacity", o.v.toFixed(2)); cone.setAttribute("d", `M1310 330 L${o.x.toFixed(0)} 900 L${(o.x + 280).toFixed(0)} 900 Z`); });
    flash(st.top, .5); tw(o, "v", .45, .3); st.cam.shake = .6; popWord(st.top, 1300, 470, "だれだ！", "#E5404F", 100); boom(); await tw(o, "x", 1100, .8); st.cone = o;
  },
  async st => { // みずに もぐる
    const R = st.ru; R.x = 1120; await tw(R, "y", 1060, .5, ease.out); R.root.setAttribute("opacity", 0); ripple(st.fx, 1120, 800); ripple(st.fx, 1120, 820); popWord(st.top, 1120, 660, "ざぶん！", "#7F96C9", 80); if (st.cone) await tw(st.cone, "x", 600, 1.4);
  },
  async st => { // にげだしたが たすけられない
    const R = st.ru; R.root.setAttribute("opacity", 1); R.x = 400; R.y = 920; R.face = -1; await Promise.all([tw(R, "x", 160, 1.4), tw(R, "y", 740, 1.4)]); R.face = 1; R.sp.head.t = 16; R.sp.headY.t = 8; R.sp.lean.t = 8; await wait(.4); popWord(st.fx, 220, 420, "ざんねん……", "#7A8BB0", 60);
  },
];
const ACTS_Z8 = [
  async st => { // さくせん（ちず）
    const m = el("g", {}, st.fx); el("path", { d: "M600 800 L620 762 L800 762 L790 800 Z", fill: "#F2E6C8", ...SK(3.5) }, m); el("path", { d: "M640 786 h60 M720 776 l24 12", stroke: "#C9353E", "stroke-width": 4 }, m); /* つくえの うえの ちず */
    st.ru.sp.armR.t = -40; st.sa.sp.armL.t = 40; talk(st.sa, 1.2); await wait(1.2); talk(st.ru, 1.2);
  },
  async st => { think(st.top, 1000, 330, inner => { el("rect", { x: 860, y: 230, width: 280, height: 220, fill: "#5A5E78", ...SK(4) }, inner); ropeLadder(inner, 1000, 260, 450); pup(inner, makeAntoinette, 1060, 300, .32, -1); }); }, // アントワネットが はしごを おろす
  async st => { think(st.top, 1000, 330, inner => { el("rect", { x: 830, y: 320, width: 340, height: 120, fill: "#2B3C66", ...SK(4) }, inner); const r = pup(inner, () => makeRudolf("night"), 1000, 470, .4, 1); r.sp.lean.t = 30; r.sp.armL.t = -150; r.sp.armR.t = 150; }); }, // ルドルフが ほりから
  async st => { think(st.top, 1000, 330, inner => { el("circle", { cx: 1120, cy: 230, r: 30, fill: "#FFC94A", ...SK(3) }, inner); [880, 960, 1040].forEach((x, i) => pup(inner, i ? makeFritz : makeSapt, x, 460, .38, 1)); el("path", { d: "M1080 460 L1080 330 Q1130 300 1180 330 L1180 460 Z", fill: "#3B2E2A", ...SK(3.5) }, inner); }); }, // あさ いちばんに もんへ
  async st => { const R = st.ru; R.y = 740; R.x = 160; R.face = 1; await wait(.4); popWord(st.top, 800, 470, "やくそくの よる", "#FFE08A", 56); }, // やくそくの よる
  async st => { // ほりを わたり はしごを のぼる
    const R = st.ru, A = st.an; A.root.setAttribute("opacity", 1); st.lad.setAttribute("opacity", 1); R.y = 740; R.x = 160; await tw(R, "y", 900, .6); R.swing = 0; let ph = 0; st.swim = 1; R.extra.push(dt => { if (!st.swim) return; ph += dt * 6; R.sp.armL.t = -150 + Math.sin(ph) * 60; R.sp.armR.t = 150 - Math.sin(ph) * 60; R.sp.lean.t = 30; }); await tw(R, "x", 1210, 2.2, ease.lin); st.swim = 0; R.sp.lean.t = 0;
    st.climb = 1; R.extra.push(dt => { if (!st.climb) return; ph += dt * 8; R.sp.armL.t = 160 + Math.sin(ph) * 14; R.sp.armR.t = -160 - Math.sin(ph) * 14; R.sp.legL.t = Math.sin(ph) * 20; R.sp.legR.t = -Math.sin(ph) * 20; }); R.x = 1240; R.face = 1; await tw(R, "y", 560, 2, ease.lin); st.climb = 0; A.happy = 1;
  },
  async st => { await wait(.6); st.ki.sp.head.t = 20; popWord(st.fx, 960, 560, "しょんぼり", "#7A8BB0", 50); }, // やつれた おうさま
  async st => { const R = st.ru; await R.walkTo(1180, 1.4); R.face = -1; talk(R, 1.6); popWord(st.top, 1180, 460, "おうさま！", "#C9353E", 70); st.ki.sp.head.t = -10; st.ki.surprise(); }, // たすけに きました
  async st => { // ああ ルドルフ
    const K = st.ki, R = st.ru; R.x = 1180; K.sp.jump.t = 0; K.sp.head.t = 0; K.sp.headY.t = 0; K.face = 1; K.happy = 1; await tw(R, "x", 1080, .5); K.sp.armR.t = -100; R.sp.armL.t = 100; hearts(st.fx); [-14, 14].forEach(dx => { const d = el("path", { d: "M0 0 q-7 12 0 16 q7 -4 0 -16 Z", fill: "#9AD3E6", ...SK(2.5) }, st.fx); let t = 0; TICK.add(dt => { t = (t + dt) % 1.2; d.setAttribute("transform", `translate(${K.x + dx} ${K.y - 245 + t * 40})`); d.setAttribute("opacity", (1 - t / 1.2).toFixed(2)); }); }); /* なみだ */ popWord(st.top, 1010, 460, "ルドルフ……！", "#E8869A", 60);
  },
  async st => { // うしろで ドアが ひらく
    const K = st.ki, R = st.ru; R.x = 1080; K.sp.jump.t = 0; K.face = 1; K.sp.armR.t = 0; R.sp.armL.t = 0; await wait(.4); popWord(st.top, 260, 380, "ギィ……", "#8B6342", 70); await tw(st.dO, "a", 1.3, 1.2); R.face = -1; K.face = -1; R.bigSurprise(st.fx, 1080, 560); K.bigSurprise(null); st.cam.shake = .4;
  },
];
const ACTS_Z9 = [
  async st => { st.dO.a = 1.3; st.ru.x = 1080; st.ru.face = -1; st.ki.sp.jump.t = 0; st.ki.x = 1260; st.ki.face = -1; const P = st.rp; P.root.setAttribute("opacity", 1); st.swP.setAttribute("opacity", 1); P.sp.armR.t = -70; await P.walkTo(520, 1.4); P.face = 1; }, // ルパート
  async st => { const P = st.rp; st.dO.a = 1.3; P.root.setAttribute("opacity", 1); st.swP.setAttribute("opacity", 1); P.x = 520; P.sp.armR.t = -90; talk(P, 1.4); popWord(st.top, 520, 440, "そうは させない！", "#8A2E3A", 64); }, // そうは させない
  async st => { // けんの しょうぶ
    const P = st.rp, R = st.ru, C = st.cam; st.dO.a = 1.3; P.root.setAttribute("opacity", 1); st.swP.setAttribute("opacity", 1); P.x = 520; st.swR.setAttribute("opacity", 1); R.sp.armR.t = -90; P.sp.armR.t = -90; C.cx = 800; C.cy = 700; await tw(C, "z", 1.3, .6); await Promise.all([tw(R, "x", 940, .6), tw(P, "x", 660, .6)]); popWord(st.top, 800, 440, "しょうぶ！", "#E5404F", 90);
  },
  async st => { // カキン！
    const P = st.rp, R = st.ru; st.dO.a = 1.3; P.root.setAttribute("opacity", 1); st.swP.setAttribute("opacity", 1); st.swR.setAttribute("opacity", 1); R.x = 940; P.x = 660;
    for (let i = 0; i < 4; i++) { const a = i % 2 ? R : P; a.sp.armR.t = -60; tw(a, "x", a.x + (a === R ? -40 : 40), .15); await wait(.18); sparkleBurst(st.top, 800, 680, 8, ["#FFFFFF", "#FFE27A"]); popWord(st.top, 800 + (i % 2 ? 230 : -230), 470 + (i > 1 ? 80 : 0), i === 3 ? "カキーン！" : "カキン！", "#5B8DD6", 60); blip(1800, 1200, .08, "square", .05); st.cam.shake = .25; a.sp.armR.t = -100; tw(a, "x", a.x + (a === R ? 40 : -40), .2); await wait(.3); }
  },
  async st => { // けんを はじきとばす（山場）
    const P = st.rp, R = st.ru, C = st.cam; st.dO.a = 1.3; P.root.setAttribute("opacity", 1); st.swR.setAttribute("opacity", 1); R.x = 940; P.x = 660; R.sp.armR.t = -150; await wait(.3);
    st.swP.setAttribute("opacity", 0); const fl = rapier(st.top, 0, 0, 0, 1); const o = { x: 700, y: 700, r: 0 }; TICK.add(() => fl.setAttribute("transform", `translate(${o.x.toFixed(1)} ${o.y.toFixed(1)}) rotate(${o.r.toFixed(1)})`));
    flash(st.top, .7); C.shake = .9; boom(); popWord(st.top, 800, 430, "えいっ！", "#C9353E", 120); sparkleBurst(st.top, 720, 650, 16); const ry = rays(st.fx, 940, 650, 16); tw(ry, "op", .4, .3);
    await Promise.all([tw(o, "x", 300, 1, ease.out), tw(o, "y", 980, 1, t => t * t), tw(o, "r", 720, 1)]); P.bigSurprise(st.fx, 660, 560); await tw(C, "z", 1, .6); tw(ry, "op", 0, .6);
  },
  async st => { // まどから ほりへ とびこむ
    const P = st.rp; st.dO.a = 1.3; P.root.setAttribute("opacity", 1); st.swR.setAttribute("opacity", 1); P.x = 660; P.face = 1; await P.walkTo(1240, 1); st.cam.cx = 1100; st.cam.cy = 700; await Promise.all([tw(P, "y", 560, .6, ease.out)]); P.root.setAttribute("opacity", 0); await wait(.4); popWord(st.top, 1260, 400, "ざぶーん！", "#7F96C9", 80); st.ru.sp.armR.t = -40;
  },
  async st => { // サプトたちが もんから
    st.bo.k = 1; await Promise.all([st.sa.walkTo(700, 2), st.fr.walkTo(540, 2), st.s1.walkTo(380, 2), st.s2.walkTo(220, 2)]); st.sa.sp.armR.t = -150; popWord(st.top, 700, 470, "それっ！", "#3E5A8A", 80); [st.g1, st.g2, st.mi].forEach(c => c.surprise());
  },
  async st => { // けらいが つかまる
    st.sa.x = 700; st.fr.x = 540; st.s1.x = 380; st.s2.x = 220; [st.g1, st.g2].forEach((c, i) => { c.sp.armL.t = 160; c.sp.armR.t = -160; const r = st.ropes[i]; r.setAttribute("opacity", 1); r.setAttribute("transform", `translate(${c.x} 930) scale(.55)`); }); popWord(st.top, 1100, 660, "まいった！", "#5A5E78", 60);
  },
  async st => { // ミヒャエルも
    st.sa.x = 700; st.fr.x = 540; [st.g1, st.g2].forEach((c, i) => { c.sp.armL.t = 160; c.sp.armR.t = -160; st.ropes[i].setAttribute("opacity", 1); st.ropes[i].setAttribute("transform", `translate(${c.x} 930) scale(.55)`); }); const M = st.mi; M.sp.head.t = 14; M.sp.headY.t = 6; const r = st.ropes[2]; r.setAttribute("opacity", 1); r.setAttribute("transform", "translate(1180 930) scale(.6)"); sweat(st.fx, 1230, 700); popWord(st.top, 1180, 640, "くっ……", "#8E5AA8", 60);
  },
  async st => { // おうさまは ぶじに たすけだされた
    st.sa.x = 700; st.fr.x = 540; [st.g1, st.g2].forEach((c, i) => { st.ropes[i].setAttribute("opacity", 1); st.ropes[i].setAttribute("transform", `translate(${c.x} 930) scale(.55)`); }); st.ropes[2].setAttribute("opacity", 1); st.ropes[2].setAttribute("transform", "translate(1180 930) scale(.6)");
    const K = st.ki, R = st.ru; [K, R].forEach(c => c.root.setAttribute("opacity", 1)); K.x = 980; R.x = 1020; await Promise.all([tw(K, "y", 872, 1.2), tw(R, "y", 872, 1.2), tw(K, "s", .62, 1.2), tw(R, "s", .62, 1.2), tw(K, "x", 968, 1.2), tw(R, "x", 1040, 1.2)]); /* はねばしの うえに ならぶ */
    [st.sa, st.fr, st.s1, st.s2, K, R].forEach(c => c.joy(1800)); tw(st.sun, "op", .4, .6); chime(); hearts(st.top); fireworks(4); popWord(st.top, 1000, 480, "ばんざい！", "#C9353E", 110);
  },
];
const ACTS_Z10 = [
  async st => { const K = st.ki, R = st.ru; K.crown(0); await Promise.all([K.walkTo(870, .8), R.walkTo(700, .6)]); K.face = -1; R.face = 1; K.sp.armR.t = -80; R.sp.armR.t = -80; sparkleBurst(st.fx, 785, 730, 8); }, // てを にぎる
  async st => { const K = st.ki, R = st.ru; K.x = 870; R.x = 700; K.sp.armR.t = -80; R.sp.armR.t = -80; K.happy = 1; talk(K, 2); popWord(st.top, 880, 450, "ありがとう", "#E5655A", 70); await wait(1.2); R.happy = 1; hearts(st.fx); }, // ほんとうの ゆうしゃ
  async st => { // おうさまが もどる
    const K = st.ki, R = st.ru; K.x = 870; R.x = 700; K.sp.armR.t = 0; R.sp.armR.t = 0; tw(R, "x", 560, .6); await K.walkTo(800, .4); K.face = 1; K.sp.armR.t = -150; await wait(.3); K.crown(1); K.sp.armR.t = 0;
    const ry = rays(st.fx, 800, 640, 18); tw(ry, "op", .45, .4); chime(); sparkleBurst(st.top, 800, 620, 16); popWord(st.top, 800, 430, "おうさま ばんざい！", "#C9353E", 70); st.sa.joy(1400); st.fr.joy(1400);
  },
  async st => { const R = st.ru; st.ki.crown(1); st.ki.x = 800; R.x = 560; R.face = 1; smokeBurst(st.fx, 560, 820, .6); await wait(.5); R.setOutfit("tabi"); sparkleBurst(st.top, 560, 700, 12); popWord(st.top, 560, 460, "もとの ふく", "#5E7A4E", 60); R.happy = 1; }, // もとの たびの ふくに きがえる（ふくそう）
  async st => { const F = st.fl; await F.walkTo(820, 1.8); F.face = -1; st.ru.face = 1; sparkleBurst(st.fx, 820, 640, 8, ["#FFB3C1", "#FFFFFF"]); }, // ひめが みおくりに
  async st => { const F = st.fl; F.x = 820; F.happy = 1; talk(F, 2); popWord(st.top, 900, 450, "あなただったのね", "#E8869A", 56); hearts(st.fx); }, // あなたが あの おうさま
  async st => { // くにの ために のこる
    const F = st.fl; F.x = 820; F.happy = 0; F.face = 1; F.sp.head.t = -8; await wait(.6); think(st.top, 1150, 330, inner => crownShape(inner, 1150, 380, 1.1)); F.face = -1; F.sp.armL.t = 30; F.sp.armR.t = -30; F.sp.head.t = 10;
  },
  async st => { // ばらの はな
    const F = st.fl, R = st.ru; F.x = 820; F.face = -1; F.sp.head.t = 0; F.sp.armR.t = -80; st.roG.setAttribute("opacity", 1); const o = st.rO; o.x = 770; o.y = 880; TICK.add(() => st.roG.setAttribute("transform", `translate(${o.x.toFixed(1)} ${o.y.toFixed(1)})`)); await wait(.5); R.sp.armR.t = -80; await tw(o, "x", 680, .8); F.sp.armR.t = 0; R.happy = 1; sparkleBurst(st.fx, 680, 800, 10, ["#E5404F", "#FFFFFF"]);
  },
  async st => { // さようなら
    const R = st.ru; st.fl.x = 820; st.roG.setAttribute("opacity", 1); st.rO.x = 680; R.sp.armR.t = -160; talk(R, 1.4); popWord(st.top, 600, 440, "さようなら", "#5E7A4E", 70); await wait(1.2); const o = st.rO; await Promise.all([R.walkTo(600, .6), tw(o, "x", 590, .6)]); R.root.setAttribute("opacity", 0); st.roG.setAttribute("opacity", 0); st.tr.cars[0].inside.lastChild.setAttribute("opacity", 1);
  },
  async st => { // イギリスへ かえる。おしまい
    st.ru.root.setAttribute("opacity", 0); st.roG.setAttribute("opacity", 0); st.tr.cars[0].inside.lastChild.setAttribute("opacity", 1);
    [st.fl, st.sa, st.fr].forEach(c => { c.face = 1; c.sp.armR.t = -150; }); let t = 0; st.fl.extra.push(dt => { t += dt; st.fl.sp.armR.t = -150 + Math.sin(t * 8) * 20; });
    await tw(st.tr, "x", 2400, 4, t => t * t); popWord(st.top, 800, 420, "おしまい", "#C9353E", 100, true); chime();
  },
];
