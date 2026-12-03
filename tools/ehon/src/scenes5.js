/* ================= 場面（きんたろう こうへん：さかたの きんときの かつやく＝おおえやまの おにたいじ） =================
   たたかう 絵は 見せない：おにが ねむった ところを、きんときが ちからで つかまえる。 */
function bgMiyako(g, id) {
  sky(g, id, "#BFE1EE", "#FBEFE6"); driftClouds(g, [[260, 160, .9, 10], [1100, 200, .7, 14]]);
  castle(g, 1100, 760, .9);
  el("path", { d: "M-60 760 L1660 760 L1660 1100 L-60 1100 Z", fill: "#E9DCC0", ...SK(5) }, g);
  roundTree(g, 200, 780, 1.1, ["#FFC2CF", "#FFB3C1", "#FFD6DF"]); roundTree(g, 1500, 790, 1.0, ["#FFC2CF", "#FFB3C1", "#FFD6DF"]);
}
const SCENES5 = {
  oeyama(g) {
    sky(g, "skyOe", "#4A3F6A", "#9A7AA0");
    el("path", { d: "M-100 760 L200 420 L360 560 L620 300 L860 520 L1080 340 L1300 560 L1700 380 L1700 1100 L-100 1100 Z", fill: "#3B3550", ...SK(5) }, g); // けわしい やま
    [[1240, 640], [380, 660]].forEach(([x, y]) => { el("path", { d: `M${x} ${y} V${y - 150}`, stroke: "#2A2430", "stroke-width": 8 }, g); el("path", { d: `M${x + 4} ${y - 150} L${x + 70} ${y - 130} L${x + 4} ${y - 105} Z`, fill: "#B8453E", ...SK(4) }, g); }); // おにの はた
    el("path", { d: "M-100 820 Q600 780 1700 820 L1700 1100 L-100 1100 Z", fill: "#5A5068", ...SK(5) }, g);
    const big = makeOni("#D9453E"), s1 = makeOni("#5B8DD6"), s2 = makeOni("#7FB06A"); [s1, s2, big].forEach(o => g.appendChild(o.root));
    place2(big, 800, 960, 1.45, 1); place2(s1, 420, 960, .8, 1); place2(s2, 1180, 960, .8, -1);
    return { big, s1, s2, fx: el("g", {}, g), top: el("g", {}, g), cam: camera(g) };
  },
  miyako2(g) {
    bgMiyako(g, "skyMy2"); const mid = el("g", {}, g);
    const folk = [["#8A9FB8", 1, 1000], ["#B8A07A", 0, 1180], ["#C98AA0", 2, 1340]].map(([c, h, x]) => { const k = makeKid(c, h); mid.appendChild(k.root); place2(k, x, 950, 1.35, -1); return k; });
    const raiko = makeSamurai(false), kin = makeSamurai(true), a = makeSamurai(false, "#4E8A5E"), b = makeSamurai(false, "#7A5A9A");
    [a, b, raiko, kin].forEach(c => mid.appendChild(c.root));
    place2(raiko, 560, 950, 1.1, 1); place2(kin, 720, 960, 1.15, 1); place2(a, 400, 940, 1.0, 1); place2(b, 260, 940, 1.0, 1);
    const kuma = makeKuma(); mid.appendChild(kuma.root); place2(kuma, 120, 950, .9, 1); kuma.root.setAttribute("opacity", 0);
    return { folk, raiko, kin, a, b, kuma, team: [kin, raiko, a, b], fx: el("g", {}, g), top: el("g", {}, g), cam: camera(g) };
  },
  noboru(g) { // やまみち（ゆうがた）
    sky(g, "skyNb", "#E9B48A", "#F7DDB8");
    mountains(g, [[600, 200, "#8A7A9A", 3], [660, 160, "#6E6488", 6]]);
    el("path", { d: "M-100 1000 L1700 620 L1700 1100 L-100 1100 Z", fill: "#7A9A5A", ...SK(5) }, g);
    el("path", { d: "M-100 1030 L1700 660 L1700 720 L-100 1100 Z", fill: "#C9B07A", ...SK(4) }, g); // のぼり みち
    pine(g, 300, 940, 1.0); pine(g, 1300, 700, .9);
    const team = [makeSamurai(true, null, true), makeSamurai(false, null, true), makeSamurai(false, "#4E8A5E", true), makeSamurai(false, "#7A5A9A", true)]; // やまぶしの すがた
    team.forEach((c, i) => { g.appendChild(c.root); tokin(c); staff(el("g", { transform: `translate(${c.armR.hx} ${c.armR.hy})` }, c.armR.hand)); place2(c, -200 - i * 170, 1040, .95, 1); c.walkSpd = 7; });
    return { team, fx: el("g", {}, g) };
  },
  yakata(g) { // おにの やかた
    el("rect", { x: -100, y: -100, width: 1800, height: 1200, fill: "#4A3A38" }, g);
    [140, 560, 1040, 1460].forEach(x => el("rect", { x: x - 28, y: -100, width: 56, height: 860, fill: "#2E2422", ...SK(5) }, g));
    el("path", { d: "M-100 740 L1700 740 L1700 1100 L-100 1100 Z", fill: "#6E5A48", ...SK(5) }, g);
    for (let x = -100; x < 1700; x += 160) el("path", { d: `M${x} 740 L${x - 60} 1100`, stroke: "#5A4838", "stroke-width": 6 }, g);
    [[300, 240], [800, 160], [1300, 240]].forEach(([x, y]) => lantern(g, x, y));
    const mid = el("g", {}, g); zen(mid, 900, 880); zen(mid, 1150, 900);
    const big = makeOni("#D9453E"), s1 = makeOni("#5B8DD6"), s2 = makeOni("#7FB06A"); [s1, s2, big].forEach(o => mid.appendChild(o.root));
    place2(big, 1040, 930, 1.35, -1); place2(s1, 1320, 950, .8, -1); place2(s2, 760, 960, .78, -1);
    const team = [makeSamurai(true, null, true), makeSamurai(false, null, true), makeSamurai(false, "#4E8A5E", true), makeSamurai(false, "#7A5A9A", true)]; // やまぶしの すがた
    team.forEach((c, i) => { mid.appendChild(c.root); tokin(c); place2(c, [500, 370, 240, 120][i], 950, .85, 1); });
    const rp = rope(el("g", {}, mid)); const rpg = rp.parentNode; TICK.add(() => rpg.setAttribute("transform", `translate(${big.x} ${big.y}) scale(${big.s})`));
    const nt = el("g", { opacity: 0 }, g); notes(nt, 1000, 560);
    return { big, s1, s2, onis: [big, s1, s2], team, kin: team[0], rope: rp, nt, fx: el("g", {}, g), top: el("g", {}, g), cam: camera(g) };
  },
};
const ACTS_K3 = [
  async st => { // わるい おにが いた
    const B = st.big; for (let i = 0; i < 2; i++) { B.sp.armL.t = 120; B.sp.armR.t = -120; B.hop(.8); st.cam.shake = .4; boom(); await wait(.7); B.sp.armL.t = 0; B.sp.armR.t = 0; await wait(.3); }
    popWord(st.fx, 800, 460, "ガハハ！", "#D9453E", 110); st.s1.hop(.6); st.s2.hop(.6);
  },
  async st => { // しゅてんどうじ・おおきな おに（ちかよる）
    const C = st.cam; C.cx = 800; C.cy = 640; await tw(C, "z", 1.45, 1.4, ease.io); st.big.sp.armR.t = -150; st.big.talk = 1; await wait(.4); st.big.talk = 0; st.cam.shake = .3; await wait(1); await tw(C, "z", 1, 1);
  },
  async st => { // みやこの ひとは こまって いた
    st.folk.forEach((f, i) => { f.sp.head.t = 14; f.sp.headY.t = 6; sweat(st.fx, f.x + 50, 640); });
    st.team.forEach(c => c.root.setAttribute("opacity", 0)); await wait(1.5); st.folk[1].sp.armR.t = -40; await wait(.6);
  },
  async st => { // わたしたちが いこう！
    st.team.forEach(c => c.root.setAttribute("opacity", 1)); st.folk.forEach(f => { f.sp.head.t = 0; f.sp.headY.t = 0; });
    st.raiko.sp.armR.t = -150; st.raiko.hop(.8); popWord(st.fx, st.raiko.x, 520, "！", "#E5404F", 110); await wait(.4);
    st.kin.sp.armR.t = -150; st.kin.hop(1); st.kin.happy = 1; st.a.hop(.6); st.b.hop(.6); await wait(.6); st.folk.forEach(f => f.joy(1500)); chime();
  },
  async st => { // やまぶしの ふりを して のぼる
    const T = st.team; await Promise.all(T.map((c, i) => { const x = 1000 - i * 190; return Promise.all([c.walkTo(x, 4), tw(c, "y", 1040 - (x + 200) * .211, 4, ease.lin)]); }));
  },
  async st => { // おにたちは ごちそうで おおさわぎ
    st.nt.setAttribute("opacity", 1); let ph = 0; st.party = true;
    st.onis.forEach((o, i) => o.extra.push(dt => { if (!st.party) return; ph += dt; o.sp.armL.t = 60 + Math.sin(ph * 4 + i) * 50; o.sp.armR.t = -60 - Math.sin(ph * 4 + i) * 50; o.sp.jump.t = -Math.abs(Math.sin(ph * 4 + i)) * 20; o.happy = 1; }));
    popWord(st.fx, 1040, 480, "ワッハッハ", "#D9453E", 90); await wait(2.4);
  },
  async st => { // ぐうぐう ねむる
    st.party = false; st.nt.setAttribute("opacity", 0);
    st.onis.forEach(o => { o.sp.armL.t = 0; o.sp.armR.t = 0; o.sp.jump.t = 24; o.sp.lean.t = -10; o.sp.head.t = 18; o.happy = 1; });
    await wait(.6); st.onis.forEach(o => zzz(st.fx, o.x + 40, o.y - 300 * o.s)); await wait(1.6);
  },
  async st => { // いまだ！ きんときが つかまえる（山場）
    const K = st.kin, B = st.big, C = st.cam; C.cx = 900; C.cy = 760;
    K.sp.armR.t = -150; popWord(st.top, K.x, 520, "いまだ！", "#E5404F", 110); await wait(.6);
    tw(C, "z", 1.15, .5); K.hop(1.6); await Promise.all([tw(K, "x", 880, .6, ease.out), tw(K, "s", .95, .6)]);
    flash(st.top, .6); C.shake = 1.1; boom(); st.rope.setAttribute("opacity", 1); sparkleBurst(st.top, B.x, 700, 16, ["#C9A060", "#FFFFFF", "#FFE27A"]);
    B.happy = 0; B.bigSurprise(st.top, B.x, 470); B.sp.armL.t = 0; B.sp.armR.t = 0; K.sp.armL.t = -80; K.sp.armR.t = -80;
    st.s1.happy = 0; st.s2.happy = 0; st.s1.bigSurprise(st.fx, st.s1.x, 640); st.s2.bigSurprise(st.fx, st.s2.x, 640);
    st.fx.querySelectorAll("text").forEach(t => { if (/[Zz]/.test(t.textContent)) t.parentNode.remove(); });
    await wait(.6); tw(C, "z", 1, .8); st.team.slice(1).forEach(c => c.joy(1400));
  },
  async st => { // まいった！
    st.onis.forEach(o => { o.happy = 0; o.sad(1); o.sp.lean.t = 8; o.sp.jump.t = 30; o.sp.head.t = 16; o.sp.armL.t = -20; o.sp.armR.t = 20; });
    popWord(st.top, 1060, 460, "まいった！", "#5B8DD6", 100); let t = 0; st.big.extra.push(dt => { t += dt; st.big.talk = t < 2.2 ? .5 + .5 * Math.sin(t * 12) : 0; });
    st.kin.happy = 1; st.kin.sp.armR.t = -150; await wait(2);
  },
  async st => { // みやこに へいわ・めでたし
    st.kuma.root.setAttribute("opacity", 1); st.team.forEach(c => { c.happy = 1; c.joy(1800); }); st.folk.forEach(f => f.joy(1800)); st.kuma.joy(1800);
    fireworks(5); chime(); hearts(st.fx); await wait(1.4); popWord(st.top, 800, 440, "めでたし めでたし", "#E5655A", 96, true);
  },
];
