/* ================= 場面（ちていりょこう その1〜その5） ================= */
function bgStudy(g) { // ハンブルクの きょうじゅの へや
  el("rect", { x: -100, y: -100, width: 1800, height: 1200, fill: "#C9A27A" }, g);
  for (let sx of [-60, 1180]) { el("rect", { x: sx, y: 300, width: 480, height: 520, fill: "#8B5E34", ...SK(5) }, g); for (let r = 0; r < 4; r++) { el("rect", { x: sx + 10, y: 320 + r * 125, width: 460, height: 12, fill: "#6E4A2E" }, g); for (let b = 0; b < 11; b++) el("rect", { x: sx + 20 + b * 40, y: 340 + r * 125 - (b % 3) * 6, width: 30, height: 95 + (b % 3) * 6, fill: ["#B8453E", "#3E5A8A", "#5E7A4E", "#C9A060", "#7A5A9A"][(b + r) % 5], ...SK(3) }, g); } }
  el("rect", { x: 560, y: 360, width: 300, height: 220, fill: "#E9DCC0", ...SK(5) }, g); el("path", { d: "M710 360 V580 M560 470 H860", stroke: "#8B5E34", "stroke-width": 10 }, g); el("rect", { x: 560, y: 360, width: 300, height: 220, ...NOF, ...SK(5) }, g); // まど
  el("path", { d: "M-100 820 L1700 820 L1700 1100 L-100 1100 Z", fill: "#8B6A4A", ...SK(5) }, g);
  const gl = el("g", { transform: "translate(1460 760)" }, g); el("path", { d: "M-10 60 L10 60 L0 0 Z M-40 64 H40", ...NOF, ...SK(4) }, gl); el("circle", { cx: 0, cy: -10, r: 56, fill: "#7FB8D8", ...SK(4) }, gl); el("path", { d: "M-30 -40 q20 10 10 30 q-20 10 -30 -6 Z M10 0 q24 -10 34 10 q-10 20 -30 10 Z", fill: "#7FB06A", ...SK(3) }, gl); // ちきゅうぎ
  [[440, 980, "#A89E8E"], [1250, 990, "#C9B89C"]].forEach(([x, y, c]) => rock(g, x, y, .6, c)); // いしの みほん
}
function bgPort(g) { // みなと と うみ
  sky(g, "skyPo", "#BFD6E2", "#F2EEE4"); driftClouds(g, [[300, 380, .9, 12], [1200, 420, .7, 16]]); birds(g);
  seaWaves(g, 760, "#4E7E9E", "#9CC2D6");
}
function bgIceland(g, id = "skyIc") { // アイスランド（こけの のはら と ゆきの かざん）
  sky(g, id, "#C9D9E6", "#F2F2EE"); driftClouds(g, [[300, 360, .9, 8], [1250, 400, .7, 12]]);
  volcano(g, 1100, 760, .9, "#7A6E80", 1);
  el("path", { d: "M-100 760 Q800 720 1700 770 L1700 1100 L-100 1100 Z", fill: "#7E9A6A", ...SK(5) }, g);
  [[200, 900], [700, 950], [1400, 920]].forEach(([x, y]) => rock(g, x, y, .7, "#8A8A8E")); [[400, 1000], [1100, 1010]].forEach(([x, y]) => tuft(g, x, y, 1.1, "#5E7A4E"));
}
function bgCrater(g) { // かざんの くち（3つの あな）
  sky(g, "skyCr", "#BFD6E2", "#F2F2EE"); const peak = el("g", {}, g); el("path", { d: "M1200 760 L1380 380 L1450 400 L1560 760 Z", fill: "#7A6E80", ...SK(5) }, peak); el("path", { d: "M1330 470 L1380 380 L1450 400 L1480 470 L1420 450 L1380 480 Z", fill: "#F4F6FA", ...SK(4) }, peak); // スカルタリスの みね
  el("path", { d: "M-100 760 L1700 760 L1700 1100 L-100 1100 Z", fill: "#6E6270", ...SK(5) }, g);
  el("ellipse", { cx: 930, cy: 900, rx: 640, ry: 140, fill: "#5A4E5C", ...SK(5) }, g);
  const holes = [[660, 900], [930, 930], [1200, 900]].map(([x, y]) => { const h = el("ellipse", { cx: x, cy: y, rx: 110, ry: 40, fill: "#1E1820", ...SK(5) }, g); return { x, y, h }; });
  return { holes };
}
function bgShaft(g) { // たての あな（ロープで おりる）
  caveWall(g, "#4A3E3C", "#3A302E"); el("path", { d: "M-100 -100 L420 -100 Q380 400 440 1200 L-100 1200 Z M1700 -100 L1180 -100 Q1220 400 1160 1200 L1700 1200 Z", fill: "#3A302E", ...SK(5) }, g);
  el("path", { d: "M800 -100 V1200", stroke: "#C9A060", "stroke-width": 8 }, g); // ロープ
  el("rect", { x: -200, y: -200, width: 2000, height: 1400, fill: "#0E0A10", opacity: .3 }, g);
}
function bgTunnel(g, dark = .45) { // ちかの トンネル
  caveWall(g); stalac(g, [[200, 300, 90], [520, 280, 70], [900, 300, 110], [1300, 290, 80]]);
  el("path", { d: "M-100 860 Q800 820 1700 860 L1700 1100 L-100 1100 Z", fill: "#3E3432", ...SK(5) }, g);
  stalac(g, [[300, 880, 60, 1], [1250, 890, 80, 1]]);
  const dk = el("rect", { x: -200, y: -200, width: 2000, height: 1400, fill: "#0E0A10", opacity: dark }, g); return { dk };
}

const SCENES9 = {
  shosai(g) { bgStudy(g); const desk = el("g", {}, g); el("rect", { x: 520, y: 850, width: 420, height: 30, rx: 6, fill: "#9E6A3E", ...SK(4) }, desk); el("path", { d: "M550 880 V990 M910 880 V990", stroke: "#7A4E2E", "stroke-width": 18 }, desk);
    const pr = pup(g, makeProf, -200, 980, 1.05, 1), ax = pup(g, makeAxel, 1080, 980, .95, -1); ax.root.setAttribute("opacity", 1);
    const bk = oldBook(el("g", { opacity: 0 }, g), 0, 0, 1); const pa = parchment(el("g", { opacity: 0 }, g), 0, 0, 1);
    return { pr, ax, bkG: bk.parentNode, paG: pa.parentNode, fx: el("g", {}, g), top: el("g", {}, g), cam: camera(g) };
  },
  minato(g) { bgPort(g); const sh = ship(g, -500, 800, 1); const o = { x: -500, r: 0 }; TICK.add(() => { const t = now(); sh.setAttribute("transform", `translate(${o.x.toFixed(1)} ${(800 + Math.sin(t * 1.6) * 10).toFixed(1)}) rotate(${(Math.sin(t * 1.3) * 3 + o.r).toFixed(2)})`); });
    const pr = pup(sh, () => makeProf("profG"), -120, -56, .5, 1), ax = pup(sh, () => makeAxel("axelG"), -60, -56, .48, 1);
    const front = el("g", {}, g); seaWaves(front, 860, "#4E7E9E", "#9CC2D6"); return { sh, o, pr, ax, fx: el("g", {}, g), top: el("g", {}, g), cam: camera(g) };
  },
  iceland(g) { bgIceland(g); const mid = el("g", {}, g);
    const pr = pup(mid, () => makeProf("profG"), 420, 980, 1.05, 1), ax = pup(mid, () => makeAxel("axelG"), 260, 980, .95, 1), ha = pup(mid, () => makeHans("hans"), 1900, 980, 1.1, -1);
    const bag = el("g", { opacity: 0 }, g); el("rect", { x: -50, y: -80, width: 100, height: 80, rx: 14, fill: "#8B6A42", ...SK(4) }, bag); el("rect", { x: 30, y: -60, width: 60, height: 60, rx: 10, fill: "#6E5232", ...SK(4) }, bag);
    const ponies = []; const pg = el("g", { opacity: 0 }, g); [[-300, makeHans, "hansG", 1.1], [-560, makeProf, "profG", 1.05], [-800, makeAxel, "axelG", .95]].forEach(([x, mk, of, sc], i) => { const p = pony(pg, x, 990, 1.1, ["#A8784A", "#C9A27A", "#8A6A4A"][i]); const r = pup(p, () => mk(of), -10, -100, .75 * sc, 1); r.sp.legL.t = -70; r.sp.legR.t = -60; r.swing = 0; r.sp.armR.t = -40; ponies.push({ p, r, x }); });
    const po = { x: 0 }; TICK.add(() => { const t = now(); ponies.forEach((q, i) => { q.p.setAttribute("transform", `translate(${(q.x + po.x).toFixed(1)} ${(990 + (st_walk(po) ? Math.abs(Math.sin(t * 8 + i)) * -8 : 0)).toFixed(1)}) scale(1.1)`); q.p.legs.forEach((l, j) => l.setAttribute("transform", st_walk(po) ? `rotate(${(Math.sin(t * 8 + i + j * 1.6) * 16).toFixed(1)} ${[-50, -30, 34, 54][j]} -70)` : "")); }); });
    return { pr, ax, ha, bag, pg, ponies, po, fx: el("g", {}, g), top: el("g", {}, g), cam: camera(g) };
  },
  kakou(g) { const C = bgCrater(g); const mid = el("g", {}, g);
    const pr = pup(mid, () => makeProf("profG"), -200, 1000, 1, 1), ax = pup(mid, () => makeAxel("axelG"), -360, 1000, .92, 1), ha = pup(mid, () => makeHans("hansG"), -520, 1000, 1.05, 1);
    const sh = el("path", { fill: "#1E1820", opacity: 0 }, g); const so = { a: 0, v: 0 }; TICK.add(() => { const ex = 1250 - 320 * so.a; sh.setAttribute("d", `M1350 770 L1410 770 L${(ex + 80).toFixed(0)} 905 L${(ex - 80).toFixed(0)} 905 Z`); sh.setAttribute("opacity", so.v.toFixed(2)); });
    return { ...C, pr, ax, ha, sh, so, fx: el("g", {}, g), top: el("g", {}, g), cam: camera(g) };
  },
  tate(g) { bgShaft(g); const pr = pup(g, () => makeProf("profG"), 800, 400, .62, 1), ax = pup(g, () => makeAxel("axelG"), 800, 120, .58, 1), ha = pup(g, () => makeHans("hansG"), 800, 680, .66, 1);
    [pr, ax, ha].forEach(c => { c.swing = 0; c.sp.armL.t = 160; c.sp.armR.t = -160; c.root.setAttribute("opacity", 0); }); const lt = [pr, ax, ha].map(c => glowAt(g, 0, 0, 200));
    TICK.add(() => [pr, ax, ha].forEach((c, i) => { lt[i].setAttribute("cx", c.x); lt[i].setAttribute("cy", c.y - 150 * c.s); lt[i].setAttribute("r", 150); lt[i].setAttribute("opacity", c.root.getAttribute("opacity")); }));
    return { pr, ax, ha, fx: el("g", {}, g), top: el("g", {}, g), cam: camera(g) };
  },
  tonneru(g) { const T = bgTunnel(g, .3); const crys = el("g", { opacity: 0 }, g); crystals(crys, 300, 880, 1.2); crystals(crys, 1250, 880, 1); crystals(crys, 760, 300, -1); const back = el("g", {}, g); const mid = el("g", {}, g); const glows = el("g", {}, g);
    const ha = pup(mid, () => makeHans("hansG"), -200, 980, 1.05, 1), pr = pup(mid, () => makeProf("profG"), -380, 980, 1, 1), ax = pup(mid, () => makeAxel("axelG"), -540, 980, .92, 1);
    const lamps = [ha, pr].map(c => lampMan(c)); const gl = [ha, pr, ax].map(() => glowAt(glows, 0, 0, 280)); TICK.add(() => [ha, pr, ax].forEach((c, i) => { gl[i].setAttribute("cx", c.x); gl[i].setAttribute("cy", c.y - 140); gl[i].setAttribute("opacity", c.root.getAttribute("opacity") || 1); }));
    return { ...T, back, mid, ha, pr, ax, lamps, gl, crys, fx: el("g", {}, g), top: el("g", {}, g), cam: camera(g) };
  },
};
const st_walk = o => o.walk; // こうまが あるいて いるか

const ACTS_T1 = [
  async st => { await st.pr.walkTo(700, 2); st.pr.face = 1; st.pr.sp.armR.t = -150; st.pr.hop(.4); }, // ハンブルクの きょうじゅ
  async st => { const P = st.pr; P.x = 700; P.sp.armR.t = 0; await P.walkTo(1280, 1.2); P.face = 1; P.sp.armR.t = -60; sparkleBurst(st.fx, 1460, 740, 10, ["#7FB8D8", "#FFFFFF"]); popWord(st.top, 1460, 600, "ちきゅう", "#3E6E8A", 56); talk(P, 1.2); }, // いしや ちきゅうを しらべる はかせ
  async st => { const A = st.ax, P = st.pr; P.x = 1280; P.sp.armR.t = 0; P.face = -1; A.happy = 1; A.hop(.5); await wait(.4); popWord(st.top, 1080, 600, "アクセル", "#4E6E9A", 56); }, // おいの アクセル
  async st => { // ふるい ほんを かって くる
    const P = st.pr; P.x = 1280; P.face = -1; await P.walkTo(640, 1.2); P.face = 1; st.bkG.setAttribute("opacity", 1); const b = { x: 720, y: 820 }; TICK.add(() => st.bkG.setAttribute("transform", `translate(${b.x.toFixed(1)} ${b.y.toFixed(1)})`)); P.sp.armR.t = -100; P.happy = 1; P.hop(.6); sparkleBurst(st.fx, 680, 700, 10); popWord(st.top, 700, 560, "ふるい ほん！", "#8B5E34", 60);
    await wait(.6); P.sp.armR.t = -40; await tw(b, "y", 860, .5); st.bpos = b;
  },
  async st => { // かみが ひらりと おちる
    const P = st.pr; P.x = 640; st.bkG.setAttribute("opacity", 1); st.bkG.setAttribute("transform", "translate(720 860)"); st.paG.setAttribute("opacity", 1); const o = { x: 720, y: 820, r: 0 }; TICK.add(() => st.paG.setAttribute("transform", `translate(${o.x.toFixed(1)} ${o.y.toFixed(1)}) rotate(${o.r.toFixed(1)}) scale(.8)`));
    await Promise.all([tw(o, "y", 960, 1.6, ease.lin), tw(o, "x", 760, 1.6, t => Math.sin(t * Math.PI * 2) * .3 + t), tw(o, "r", 40, 1.6)]); P.surprise(); st.ax.surprise(); st.po = o;
  },
  async st => { // よめない もじ（あんごう）
    const P = st.pr; P.x = 640; st.bkG.setAttribute("opacity", 1); st.bkG.setAttribute("transform", "translate(720 860)"); st.paG.setAttribute("opacity", 1); const o = { x: 760, y: 960, r: 40, s: .8 }; TICK.add(() => st.paG.setAttribute("transform", `translate(${o.x.toFixed(1)} ${o.y.toFixed(1)}) rotate(${o.r.toFixed(1)}) scale(${o.s.toFixed(2)})`));
    await Promise.all([tw(o, "x", 860, .8), tw(o, "y", 520, .8), tw(o, "r", 0, .8), tw(o, "s", 2, .8)]); popWord(st.top, 860, 380, "あんごう！", "#8B5E34", 80); P.bigSurprise(null); st.ax.bigSurprise(null); st.pao = o;
  },
  async st => { // とけるまで ごはん ぬき
    const P = st.pr, A = st.ax; P.x = 640; st.paG.setAttribute("opacity", 1); st.paG.setAttribute("transform", "translate(760 830) scale(.8)"); st.bkG.setAttribute("opacity", 0); P.sp.armR.t = -150; talk(P, 1.8); popWord(st.top, 640, 560, "ごはん ぬき！", "#E5404F", 70); await wait(.6); A.sp.head.t = 12; sweat(st.fx, 1140, 680); popWord(st.fx, 1150, 600, "ぐう〜", "#8B6342", 50);
  },
  async st => { // かみで あおぐ
    const A = st.ax, P = st.pr; P.x = 640; P.sp.armR.t = 0; A.sp.head.t = 0; st.paG.setAttribute("opacity", 1); await A.walkTo(900, .8); A.face = -1; st.paG.setAttribute("transform", "translate(0 0)"); const o = { a: 0 }; TICK.add(() => { if (!st.fan) return; o.a += .016 * 10; st.paG.setAttribute("transform", `translate(${(A.x - 60).toFixed(1)} 790) rotate(${(Math.sin(o.a) * 40).toFixed(1)} 0 30) scale(${Math.cos(o.a).toFixed(2)} 1)`); });
    st.fan = 1; A.sp.armR.t = -100; let t = 0; A.extra.push(dt => { t += dt; if (st.fan) A.sp.armR.t = -100 + Math.sin(t * 10) * 30; }); await wait(2);
  },
  async st => { // うらから よむと よめた（山場）
    const A = st.ax, C = st.cam; st.fan = 0; A.x = 900; A.face = -1; A.sp.armR.t = -100; st.paG.setAttribute("opacity", 1); st.paG.setAttribute("transform", "translate(880 540) scale(-1.6 1.6)"); C.cx = 880; C.cy = 620; await tw(C, "z", 1.5, .6);
    flash(st.top, .8); chime(); const ry = rays(st.fx, 880, 540, 18); tw(ry, "op", .5, .3); sparkleBurst(st.top, 880, 540, 18); popWord(st.top, 880, 430, "よめた！", "#E5655A", 110); A.bigSurprise(null); st.pr.bigSurprise(null); await wait(1.2); tw(ry, "op", 0, .8); await tw(C, "z", 1, .8);
  },
  async st => { // ちきゅうの まんなかへ
    const P = st.pr; st.paG.setAttribute("opacity", 1); st.paG.setAttribute("transform", "translate(880 540) scale(-1.6 1.6)"); P.x = 640; P.sp.armR.t = -150; P.hop(.8); talk(P, 1.8);
    think(st.top, 1250, 470, inner => { el("circle", { cx: 1250, cy: 470, r: 110, fill: "#7FB8D8", ...SK(4) }, inner); el("circle", { cx: 1250, cy: 470, r: 80, fill: "#E5655A", ...SK(3) }, inner); el("circle", { cx: 1250, cy: 470, r: 40, fill: "#F2C64E", ...SK(3) }, inner); el("path", { d: "M1250 360 L1250 470", stroke: EI, "stroke-width": 6, "stroke-dasharray": "10 8" }, inner); el("circle", { cx: 1250, cy: 470, r: 8, fill: "#E5404F" }, inner); });
  },
];
const ACTS_T2 = [
  async st => { // たびの したく（ふくそう）
    const P = st.pr, A = st.ax; P.x = 640; A.x = 1080; P.sp.armR.t = -150; talk(P, 1); await wait(.8); [P, A].forEach(c => smokeBurst(st.fx, c.x, 820, .5)); await wait(.5); P.setOutfit("profG"); A.setOutfit("axelG"); sparkleBurst(st.top, 640, 700, 12); sparkleBurst(st.top, 1080, 700, 12); popWord(st.top, 860, 470, "したく かんりょう！", "#5E7A4E", 64); P.joy(1200); A.joy(1200);
  },
  async st => { await tw(st.o, "x", 700, 3.6, ease.out); }, // ふねで アイスランドへ
  async st => { st.o.x = 700; for (let i = 0; i < 4; i++) { await tw(st.o, "r", i % 2 ? -8 : 8, .5); popWord(st.top, i % 2 ? 1150 : 350, 560 + (i > 1 ? 80 : 0), i % 2 ? "ざぶん" : "ざぶーん", "#3E6E8A", 56); } await tw(st.o, "r", 0, .5); st.ax.sp.head.t = 14; }, // おおなみ
  async st => { const H = st.ha; await H.walkTo(900, 2); H.face = -1; st.pr.sp.armR.t = -80; talk(st.pr, 1.2); await wait(.8); H.sp.head.t = 10; await wait(.4); H.sp.head.t = 0; }, // ハンスに あう
  async st => { // しずかで ちからもち
    const H = st.ha; H.x = 900; st.bag.setAttribute("opacity", 1); const b = { y: 980 }; TICK.add(() => st.bag.setAttribute("transform", `translate(${(H.x + 10).toFixed(1)} ${b.y.toFixed(1)})`)); await wait(.5); H.sp.armL.t = 160; H.sp.armR.t = -160; await tw(b, "y", 640, .8, ease.out); popWord(st.top, 900, 470, "ひょい", "#5E7A4E", 70); st.ax.bigSurprise(null); st.pr.bigSurprise(null);
  },
  async st => { // こうまに のって
    [st.pr, st.ax, st.ha].forEach(c => c.root.setAttribute("opacity", 0)); st.bag.setAttribute("opacity", 0); st.pg.setAttribute("opacity", 1); st.po.walk = 1; await tw(st.po, "x", 1200, 4, ease.lin); st.po.walk = 0;
  },
  async st => { [st.pr, st.ax, st.ha].forEach(c => c.root.setAttribute("opacity", 0)); st.pg.setAttribute("opacity", 1); st.po.x = 1200; const C = st.cam; C.cx = 1100; C.cy = 760; await tw(C, "z", 1.15, 1.2); sparkleBurst(st.fx, 1100, 420, 12, ["#FFFFFF", "#DCE8F2"]); popWord(st.top, 1100, 520, "ゆき", "#7FA8C2", 56); await wait(1); await tw(C, "z", 1, .8); }, // ゆきの やま
  async st => { [st.pr, st.ax, st.ha].forEach(c => c.root.setAttribute("opacity", 0)); st.pg.setAttribute("opacity", 1); st.po.x = 1200; const P = st.ponies[1].r; P.sp.armR.t = -150; talk(P, 1.8); popWord(st.top, 1100, 340, "あの やま！", "#C9353E", 60); }, // あの やまの あなから
  async st => { await Promise.all([st.pr.walkTo(470, 2), st.ax.walkTo(330, 2), st.ha.walkTo(190, 2)]); [st.pr, st.ax, st.ha].forEach(c => c.face = 1); st.pr.surprise(); }, // かざんの くち
  async st => { st.pr.x = 470; st.ax.x = 330; st.ha.x = 190; for (const h of st.holes) { sparkleBurst(st.fx, h.x, h.y - 30, 6, ["#FFFFFF"]); popWord(st.top, h.x, h.y - 120, "？", "#5B8DD6", 70); await wait(.4); } st.pr.sp.head.t = -10; st.ax.sp.head.t = 10; }, // あなは みっつ
];
const ACTS_T3 = [
  async st => { await Promise.all([st.pr.walkTo(470, 2), st.ax.walkTo(330, 2), st.ha.walkTo(190, 2)]); [st.pr, st.ax, st.ha].forEach(c => c.face = 1); st.pr.sp.armR.t = -150; st.pr.sp.head.t = -20; }, // かげを まつ
  async st => { // かげが あなを さす
    st.pr.x = 470; st.ax.x = 330; st.ha.x = 190; st.pr.sp.armR.t = 0; st.pr.sp.head.t = 0; const so = st.so; await tw(so, "v", .75, .6); await tw(so, "a", 1, 2.4, ease.io); const h = st.holes[1]; const r = el("ellipse", { cx: h.x, cy: h.y, rx: 120, ry: 46, ...NOF, stroke: "#FFE27A", "stroke-width": 8 }, st.fx); sparkleBurst(st.top, h.x, h.y - 20, 12); chime();
  },
  async st => { st.so.a = 1; st.so.v = .75; const P = st.pr; await P.walkTo(800, .8); P.face = 1; P.sp.armR.t = -60; P.hop(.7); popWord(st.top, 930, 720, "この あなだ！", "#E5655A", 80); }, // この あなだ
  async st => { [st.pr, st.ax, st.ha].forEach(c => c.root.setAttribute("opacity", 1)); const ys = [[st.ax, 300, 520], [st.pr, 530, 750], [st.ha, 770, 990]]; let t = 0; [st.pr, st.ax, st.ha].forEach((c, i) => c.extra.push(dt => { t += dt / 3; c.sp.armL.t = 160 + Math.sin(t * 6 + i) * 10; c.sp.armR.t = -160 - Math.sin(t * 6 + i) * 10; })); await Promise.all(ys.map(([c, a, b]) => { c.y = a; return tw(c, "y", b, 3, ease.lin); })); }, // ロープで おりる
  async st => { [st.pr, st.ax, st.ha].forEach(c => c.root.setAttribute("opacity", 1)); const ys = [[st.ax, 520], [st.pr, 750], [st.ha, 990]]; await Promise.all(ys.map(([c, a]) => { c.y = a - 120; return tw(c, "y", a + 40, 2.4, ease.lin); })); popWord(st.top, 800, 520, "どんどん", "#C9A060", 70); }, // どんどん ふかく
  async st => { const L = st.crys; await Promise.all([st.ha.walkTo(900, 1.8), st.pr.walkTo(700, 1.8), st.ax.walkTo(520, 1.8)]); L.setAttribute("opacity", 1); sparkleBurst(st.top, 300, 800, 12, ["#B8E6F2", "#FFFFFF"]); sparkleBurst(st.top, 1250, 800, 12, ["#B8E6F2", "#FFFFFF"]); tw({ v: .45 }, "v", .2, .4); st.dk.setAttribute("opacity", .25); [st.ax, st.pr].forEach(c => c.bigSurprise(null)); popWord(st.top, 800, 470, "きらきら！", "#9AD3E6", 80); }, // かべが きらきら
  async st => { st.crys.setAttribute("opacity", 1); st.dk.setAttribute("opacity", .25); await Promise.all([st.ha.walkTo(1300, 3), st.pr.walkTo(1120, 3), st.ax.walkTo(940, 3)]); }, // ながい トンネル
  async st => { st.crys.setAttribute("opacity", 1); st.dk.setAttribute("opacity", .25); const P = st.pr; P.x = 1120; st.ha.x = 1300; st.ax.x = 940; P.face = -1; talk(P, 2); P.sp.armR.t = -60; popWord(st.top, 1120, 520, "すずしいぞ", "#3E6E8A", 56); }, // そうでも ないな
  async st => { st.crys.setAttribute("opacity", 1); const d = { v: .25 }; TICK.add(() => st.dk.setAttribute("opacity", d.v.toFixed(2))); [st.pr, st.ax, st.ha].forEach(c => { c.sp.jump.t = 60; c.sp.lean.t = 0; c.sp.eye.t = .1; c.sp.head.t = 16; }); st.lamps.forEach(l => l.setAttribute("opacity", .3)); await tw(d, "v", .6, 1); st.zz = el("g", {}, st.fx); zzz(st.zz, 1000, 760); zzz(st.zz, 1320, 760); }, // よるは ねむる
  async st => { st.crys.setAttribute("opacity", 1); const d = { v: .6 }; TICK.add(() => st.dk.setAttribute("opacity", d.v.toFixed(2))); if (st.zz) st.zz.remove(); await tw(d, "v", .3, .8); st.lamps.forEach(l => l.setAttribute("opacity", 1)); [st.pr, st.ax, st.ha].forEach(c => { c.sp.jump.t = 0; c.sp.eye.t = 1; c.sp.head.t = 0; c.hop(.5); }); st.pr.sp.armR.t = -150; st.ha.x = 1300; st.pr.x = 1120; st.ax.x = 940; popWord(st.top, 1100, 520, "しゅっぱつ！", "#E5655A", 70); await wait(.8); st.pr.sp.armR.t = 0; await Promise.all([st.ha.walkTo(1420, 1.6), st.pr.walkTo(1250, 1.6), st.ax.walkTo(1090, 1.6)]); }, // あしたも ふかくへ
];
const ACTS_T4 = [
  async st => { const wall = st.back; el("path", { d: "M1460 -100 Q1420 400 1440 600 Q1480 760 1450 880 L1800 880 L1800 -100 Z", fill: "#4A3C3A", ...SK(6) }, wall); /* みずの おとが する かべ */
    const W = el("g", {}, st.fx); st.ha.x = 1100; st.pr.x = 900; st.ax.x = 700; [st.ha, st.pr, st.ax].forEach(c => c.face = 1); const P0 = st.pr, bottle = st.bottle = el("g", {}, P0.armR.hand); el("path", { d: "M-14 0 L-14 -44 Q-14 -56 -6 -60 L-6 -72 L6 -72 L6 -60 Q14 -56 14 -44 L14 0 Z", fill: "#DCE8F2", ...SK(3.5) }, bottle); bottle.setAttribute("transform", `translate(${P0.armR.hx} ${P0.armR.hy}) rotate(180)`); P0.sp.armR.t = -80; /* さかさに しても でない */ await wait(.6); popWord(st.top, 900, 560, "からっぽ…", "#7A8BB0", 60); sweat(st.fx, 960, 640); }, // みずが なくなる
  async st => { const A = st.ax; if (st.bottle) st.bottle.remove(); st.pr.sp.armR.t = 0; st.ha.x = 1100; st.pr.x = 900; A.x = 700; A.sp.head.t = 20; A.sp.headY.t = 10; await wait(.6); A.sp.jump.t = 70; A.sp.lean.t = -20; popWord(st.top, 700, 560, "のどが からから", "#C9853A", 56); sweat(st.fx, 760, 700); }, // のどが からから
  async st => { const H = st.ha; st.ax.sp.jump.t = 70; H.x = 1100; await H.walkTo(1350, .8); H.face = 1; H.sp.lean.t = 7; H.sp.head.t = 22; H.sp.armR.t = -90; }, // かべに みみを あてる
  async st => { const H = st.ha; st.ax.sp.jump.t = 70; H.x = 1350; H.face = 1; H.sp.lean.t = 7; H.sp.head.t = 22; for (let i = 0; i < 3; i++) { popWord(st.top, 1380, 470 + i * 50, "ごうごう", "#5B8DD6", 56); await wait(.5); } st.pr.surprise(); }, // ごうごう
  async st => { const H = st.ha; st.ax.sp.jump.t = 70; H.x = 1350; H.sp.lean.t = 0; H.sp.head.t = 0; const pk = el("g", {}, H.armR.hand); el("path", { d: "M0 0 V-120", stroke: "#8B5E34", "stroke-width": 10 }, pk); el("path", { d: "M-50 -110 Q0 -140 50 -110 L40 -100 Q0 -124 -40 -100 Z", fill: "#9EA6B0", ...SK(3) }, pk); pk.setAttribute("transform", `translate(${H.armR.hx} ${H.armR.hy})`); st.pick = pk; H.sp.armR.t = -170; await wait(.6); }, // つるはしで たたく
  async st => { const H = st.ha; st.ax.sp.jump.t = 70; H.x = 1350; H.face = 1; if (!st.pick) { st.pick = 1; } for (let i = 0; i < 3; i++) { H.sp.armR.t = -170; await wait(.25); H.sp.armR.t = -40; await wait(.12); sparkleBurst(st.top, 1420, 760, 8, ["#FFE27A", "#FFFFFF"]); popWord(st.top, 1420, 600 - i * 40, i < 2 ? "カン！" : "カーン！", "#9EA6B0", 70); blip(1500, 900, .08, "square", .06); st.cam.shake = .3; await wait(.25); } }, // カン カン カーン
  async st => { // おゆが ふきだす（山場）
    const H = st.ha, C = st.cam; st.ax.sp.jump.t = 70; H.x = 1350; flash(st.top, .6); C.shake = 1; boom(); popWord(st.top, 1250, 470, "ぶしゅーっ！", "#5B8DD6", 110);
    const jet = el("path", { fill: "#9AD3E6", opacity: .9, ...SK(4) }, st.back); const o = { k: 0 }; TICK.add(() => { const t = now(); const ex = 1450 - o.k * 250; jet.setAttribute("d", `M1450 760 Q${(1450 + ex) / 2} ${700 + Math.sin(t * 20) * 8} ${ex} ${900 + Math.sin(t * 16) * 6} L${ex + 40} 905 Q${(1450 + ex) / 2 + 30} 760 1450 800 Z`); });
    H.bigSurprise(null); H.face = 1; tw(H, "x", 1080, .5); await tw(o, "k", 1, .8, ease.out); sparkleBurst(st.top, 1200, 880, 16, ["#9AD3E6", "#FFFFFF"]); st.jet = o;
  },
  async st => { const A = st.ax, P = st.pr; A.sp.jump.t = 0; A.sp.lean.t = 0; A.sp.head.t = 0; A.sp.headY.t = 0; const s = el("path", { d: "M1450 760 Q1325 700 1200 900 L1240 905 Q1340 760 1450 800 Z M300 912 Q800 896 1240 904 L1240 926 Q800 920 300 934 Z", fill: "#9AD3E6", opacity: .9 }, st.back); A.x = 700; st.ha.x = 1080; await A.walkTo(760, .4); A.joy(1600); P.joy(1600); popWord(st.top, 800, 520, "みずだ！", "#5B8DD6", 90); st.notesG = el("g", {}, st.fx); notes(st.notesG, 800, 640); }, // みずだ
  async st => { const P = st.pr; el("path", { d: "M1450 760 Q1325 700 1200 900 L1240 905 Q1340 760 1450 800 Z M300 912 Q800 896 1240 904 L1240 926 Q800 920 300 934 Z", fill: "#9AD3E6", opacity: .9 }, st.back); P.sp.armR.t = -150; talk(P, 1.8); st.ha.x = 1080; popWord(st.top, 1100, 520, "ハンスの かわ", "#5B8DD6", 64); st.ha.happy = 1; st.ha.sp.head.t = 10; }, // ハンスの かわ
  async st => { if (st.notesG) st.notesG.remove(); st.ha.x = 1080; st.pr.x = 900; st.ax.x = 760; [st.ha, st.pr, st.ax].forEach(c => { c.face = -1; c.happy = 0; }); await Promise.all([st.ha.walkTo(700, 2.2), st.pr.walkTo(520, 2.2), st.ax.walkTo(360, 2.2)]); }, // みずを くんで、ながれに そって さらに ふかくへ
];
const ACTS_T5 = [
  async st => { const A = st.ax; [st.ha, st.pr].forEach(c => c.root.setAttribute("opacity", 0)); A.x = -200; await A.walkTo(800, 3); A.face = 1; }, // ひとりで さきに
  async st => { const A = st.ax; [st.ha, st.pr].forEach(c => c.root.setAttribute("opacity", 0)); A.x = 800; A.sp.head.t = -14; await wait(.5); A.face = -1; await wait(.5); A.face = 1; A.sp.head.t = 14; await wait(.4); A.bigSurprise(st.fx, 800, 600); }, // だれも いない
  async st => { const A = st.ax; [st.ha, st.pr].forEach(c => c.root.setAttribute("opacity", 0)); A.x = 800; A.sp.head.t = 0; A.sp.armL.t = 120; A.sp.armR.t = -120; talk(A, 1.6); for (let i = 0; i < 3; i++) { popWord(st.top, 800 + (i - 1) * 330, 500 + i * 40, i === 0 ? "おじさーん！" : i === 1 ? "ハンスー！" : "……", i === 2 ? "#8A7A88" : "#4E6E9A", 64); await wait(.5); } }, // よびかける
  async st => { const A = st.ax; [st.ha, st.pr].forEach(c => c.root.setAttribute("opacity", 0)); A.x = 800; A.sp.armL.t = 0; A.sp.armR.t = 0; const d = { v: .45 }; TICK.add(() => st.dk.setAttribute("opacity", d.v.toFixed(2))); await tw(d, "v", .7, 1.2); A.sp.head.t = 16; A.sp.headY.t = 8; popWord(st.top, 800, 560, "まいご……", "#7A8BB0", 60); }, // まいご
  async st => { const A = st.ax; [st.ha, st.pr].forEach(c => c.root.setAttribute("opacity", 0)); A.x = 800; st.dk.setAttribute("opacity", .7); A.sp.jump.t = 70; A.sp.head.t = 20; [-14, 14].forEach(dx => { const d = el("path", { d: "M0 0 q-7 12 0 16 q7 -4 0 -16 Z", fill: "#9AD3E6", ...SK(2.5) }, st.fx); let t = 0; TICK.add(dt => { t = (t + dt) % 1.2; d.setAttribute("transform", `translate(${A.x + dx} ${A.y - 180 + t * 40})`); d.setAttribute("opacity", (1 - t / 1.2).toFixed(2)); }); }); }, // なきそう
  async st => { const A = st.ax; [st.ha, st.pr].forEach(c => c.root.setAttribute("opacity", 0)); A.x = 800; st.dk.setAttribute("opacity", .7); A.sp.jump.t = 0; A.sp.head.t = 0; A.surprise(); const w = st.wave = el("g", { opacity: .8 }, st.fx); for (let i = 0; i < 4; i++) el("path", { d: `M${1200 + i * 30} ${520 + i * 10} q20 40 0 80`, ...NOF, stroke: "#FFE27A", "stroke-width": 6 }, w); popWord(st.top, 1260, 470, "……ル……", "#FFE27A", 56); A.face = 1; A.sp.head.t = -10; }, // かべの なかから こえ
  async st => { const A = st.ax; [st.ha, st.pr].forEach(c => c.root.setAttribute("opacity", 0)); A.x = 800; st.dk.setAttribute("opacity", .6); popWord(st.top, 1200, 470, "アクセル！", "#FFE27A", 80); await wait(.4); A.bigSurprise(null); A.happy = 1; think(st.top, 1250, 470, inner => pup(inner, () => makeProf("profG"), 1250, 590, .45, -1)); }, // きょうじゅの こえ
  async st => { const A = st.ax; [st.ha, st.pr].forEach(c => c.root.setAttribute("opacity", 0)); A.x = 800; st.dk.setAttribute("opacity", .6); popWord(st.top, 1200, 470, "はしって こい！", "#FFE27A", 70); A.sp.armR.t = -150; A.hop(.6); talk(A, 1); }, // はしって こい
  async st => { // ころがり おちる（山場）
    const A = st.ax, C = st.cam; [st.ha, st.pr].forEach(c => c.root.setAttribute("opacity", 0)); A.x = 800; if (st.wave) st.wave.remove(); st.dk.setAttribute("opacity", .6); A.walkSpd = 14; await A.walkTo(1150, .8); A.sp.lean.t = 70; popWord(st.top, 1150, 520, "あっ！", "#E5404F", 90);
    C.shake = .8; boom(); let r = 0; A.extra.push(dt => { if (!st.roll) return; r += dt * 600; A.sp.lean.t = r; }); st.roll = 1; await Promise.all([tw(A, "x", 1500, 1.2), tw(A, "y", 1150, 1.2, t => t * t)]); st.roll = 0; A.root.setAttribute("opacity", 0); popWord(st.top, 1400, 700, "ゴロゴロ……", "#8B6342", 60);
  },
  async st => { [st.ha, st.pr, st.ax].forEach(c => c.root.setAttribute("opacity", 0)); const d = { v: .6 }; TICK.add(() => st.dk.setAttribute("opacity", d.v.toFixed(2))); await tw(d, "v", .97, 2.4); }, // きを うしなう
];
