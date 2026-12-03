/* ================= 場面（きんたろう ぜんぺん・こうへん） ================= */
function bgMountain(g, id) { // やまの なか
  sky(g, id, "#BFE1EE", "#FBF3DD"); driftClouds(g, [[260, 170, .9, 12], [1150, 220, .8, 16]]); birds(g);
  mountains(g, [[520, 260, "#B7CDB6", 7], [600, 220, "#93B58A", 2]]);
  el("path", { d: "M-60 720 Q500 680 900 700 Q1300 720 1660 690 L1660 1100 L-60 1100 Z", fill: "#9CCB78", ...SK(5) }, g);
}
const SCENES4 = {
  yamaie(g) {
    bgMountain(g, "skyK1"); pine(g, 120, 740, 1.2); roundTree(g, 1460, 750, 1.1);
    house(g, 1150, 730, .7);
    [[300, 960], [700, 1010], [1300, 980]].forEach(([x, y]) => tuft(g, x, y, 1.2)); flower(g, 520, 980, "#FFB3C1"); flower(g, 900, 1000, "#FFFFFF");
    const mid = el("g", {}, g);
    const rockG = el("g", {}, mid); bigRock(rockG); const rk = { x: 860, y: 930, lift: 0 }; TICK.add(() => rockG.setAttribute("transform", `translate(${rk.x.toFixed(1)} ${(rk.y - rk.lift).toFixed(1)})`));
    const kin = makeKin(), haha = makeHaha(); mid.appendChild(kin.root); mid.appendChild(haha.root);
    const axe = el("g", { transform: "translate(34 -40) rotate(24)" }); kin.body.insertBefore(axe, kin.head.g); masakari(axe); kin.sp.armR.t = -40; // まさかりを かたに かつぐ
    place2(kin, -150, 940, 1.25, 1); place2(haha, 1130, 920, 1.15, -1); haha.root.setAttribute("opacity", 0);
    return { kin, haha, rk, rockG, axe, fx: el("g", {}, g), cam: camera(g) };
  },
  harappa(g) {
    bgMountain(g, "skyK2"); roundTree(g, 140, 740, 1.1); roundTree(g, 1470, 740, 1.2, ["#9CC86A", "#86B95A", "#B0D57C"]);
    dohyo(g, 800, 900);
    const mid = el("g", {}, g);
    const kuma = makeKuma(), usagi = makeUsagi(), saru = makeSaru(), shika = makeShika(), kin = makeKin();
    [shika, kuma, usagi, saru, kin].forEach(c => mid.appendChild(c.root));
    place2(shika, 1350, 860, .9, -1); place2(kuma, 1480, 880, 1.25, -1); place2(usagi, 1100, 960, 1.0, -1); place2(saru, 1240, 980, .95, -1); place2(kin, 520, 930, 1.2, 1);
    [shika, kuma, usagi, saru].forEach(c => c.root.setAttribute("opacity", 0));
    return { kuma, usagi, saru, shika, kin, fx: el("g", {}, g), top: el("g", {}, g), cam: camera(g) };
  },
  tani(g) {
    sky(g, "skyK3", "#BFE1EE", "#FBF3DD"); driftClouds(g, [[300, 160, .9, 12], [1200, 210, .8, 16]]); birds(g);
    mountains(g, [[520, 220, "#B7CDB6", 4], [600, 180, "#93B58A", 8]]);
    // たに と かわ
    el("rect", { x: 560, y: 760, width: 560, height: 400, fill: "#6E8A9A" }, g);
    const rv = el("g", {}, g); river(rv, 930, 1060);
    el("path", { d: "M-100 760 L700 760 Q720 900 680 1100 L-100 1100 Z", fill: "#9CCB78", ...SK(5) }, g); // ひだりの きし
    el("path", { d: "M700 760 Q720 900 680 1100", ...NOF, stroke: "#7A6A5A", "stroke-width": 26 }, g);
    el("path", { d: "M1000 770 L1700 770 L1700 1100 L1010 1100 Q960 900 1000 770 Z", fill: "#9CCB78", ...SK(5) }, g); // みぎの きし
    el("path", { d: "M1000 770 Q960 900 1010 1100", ...NOF, stroke: "#7A6A5A", "stroke-width": 26 }, g);
    pine(g, 1480, 770, 1.1); const bsh = bush(g, 250, 800, 1.3); // おさむらいは ひだりの しげみに かくれて 見て いる
    // たおす 木（ねもとが じく）
    const treeG = el("g", {}, g), tr = { rot: 0, wob: 0 };
    el("path", { d: "M-24 0 L-16 -380 L16 -380 L24 0 Z", fill: "#8B6342", ...SK(5) }, treeG);
    [[0, -400, 62], [-46, -364, 48], [46, -356, 50], [-22, -424, 40], [26, -420, 40]].forEach(([dx, dy, r], i) => el("circle", { cx: dx, cy: dy, r, fill: ["#7DB55A", "#6AA64C", "#8CC266"][i % 3], ...SK(4) }, treeG));
    TICK.add(() => treeG.setAttribute("transform", `translate(640 770) rotate(${(tr.rot + Math.sin(now() * 30) * tr.wob).toFixed(2)})`));
    [[200, 960], [420, 1010], [1400, 980]].forEach(([x, y]) => tuft(g, x, y, 1.2));
    const mid = el("g", {}, g);
    const kin = makeKin(), kuma = makeKuma(), usagi = makeUsagi(), saru = makeSaru(), sam = makeSamurai(false);
    [kuma, saru, usagi, kin].forEach(c => mid.appendChild(c.root)); g.insertBefore(sam.root, bsh); // おさむらいは しげみの うしろ
    const axe = el("g", { transform: "translate(34 -40) rotate(24)" }); kin.body.insertBefore(axe, kin.head.g); masakari(axe); kin.sp.armR.t = -40; // まさかりを かたに かつぐ
    place2(kin, -120, 900, 1.15, 1); place2(kuma, -330, 890, 1.05, 1); place2(saru, -480, 930, .85, 1); place2(usagi, -580, 950, .85, 1);
    place2(sam, 250, 880, 1.1, 1); sam.root.setAttribute("opacity", 0);
    return { kin, kuma, usagi, saru, sam, tr, axe, party: [kin, kuma, saru, usagi], fx: el("g", {}, g), top: el("g", {}, g), cam: camera(g) };
  },
  miyako(g) {
    sky(g, "skyK4", "#BFE1EE", "#FBEFE6"); driftClouds(g, [[260, 160, .9, 10], [1100, 200, .7, 14]]);
    castle(g, 1100, 760, .9);
    el("path", { d: "M-60 760 L1660 760 L1660 1100 L-60 1100 Z", fill: "#E9DCC0", ...SK(5) }, g);
    roundTree(g, 200, 780, 1.1, ["#FFC2CF", "#FFB3C1", "#FFD6DF"]); roundTree(g, 1500, 790, 1.0, ["#FFC2CF", "#FFB3C1", "#FFD6DF"]);
    const mid = el("g", {}, g);
    const kintoki = makeSamurai(true), kin = makeKin(), sam = makeSamurai(false), kuma = makeKuma();
    [sam, kuma, kintoki, kin].forEach(c => mid.appendChild(c.root));
    place2(sam, 1180, 930, 1.1, -1); place2(kuma, 380, 930, .95, 1); place2(kintoki, 780, 940, 1.25, 1); place2(kin, 780, 940, 1.2, 1);
    kintoki.root.setAttribute("opacity", 0);
    return { kintoki, kin, sam, kuma, fx: el("g", {}, g), top: el("g", {}, g), cam: camera(g) };
  },
};

const ACTS_K1 = [
  async st => { await st.kin.walkTo(560, 2); st.kin.face = 1; st.kin.joy(1200); }, // げんきな おとこのこ
  async st => { // ちからもち（いわを もちあげる）
    const K = st.kin; st.axe.setAttribute("opacity", 0); K.sp.armR.t = 0; await K.walkTo(760, 1); K.face = 1;
    K.sp.lean.t = 10; K.sp.armL.t = -20; K.sp.armR.t = -40; await wait(.4);
    tw(st.rk, "x", K.x, .3); K.sp.lean.t = 0; K.sp.armL.t = 160; K.sp.armR.t = -160; K.hop(.4); await tw(st.rk, "lift", 300, .7, ease.back); st.cam.shake = .3; // あたまの うえに もちあげる
    popWord(st.fx, 760, 460, "よいしょ！", "#E5655A", 90); sweat(st.fx, 830, 620); await wait(1.2);
    tw(st.rk, "x", 900, .35); await tw(st.rk, "lift", 0, .35, ease.io); st.cam.shake = .6; boom(); K.sp.armL.t = 0; K.sp.armR.t = 0; K.joy(1000);
  },
  async st => { // おかあさんと くらす
    const H = st.haha; H.root.setAttribute("opacity", 1); H.x = 1150; await H.walkTo(1000, 1.2); H.face = -1; H.happy = 1;
    st.kin.face = 1; st.kin.hop(.6); st.kin.happy = 1; await wait(.4); H.sp.armR.t = -60; await wait(.8); H.sp.armR.t = 0;
  },
  async st => { // やまの どうぶつ
    for (const c of [st.usagi, st.saru, st.shika, st.kuma]) { c.root.setAttribute("opacity", 1); const x = c.x; c.x = x + 300; c.walkTo(x, .7).then(() => { c.face = -1; c.hop(.6); }); blip(600, 900, .1, "triangle", .05); await wait(.45); }
    await wait(.6); st.kin.joy(1400);
  },
  async st => { // すもうを とろう
    st.kin.sp.armR.t = -150; st.kin.hop(.9); popWord(st.fx, st.kin.x, 560, "！", "#E5404F", 110);
    await wait(.4); [st.usagi, st.saru, st.shika, st.kuma].forEach(c => c.joy(1200)); await wait(1.4); st.kin.sp.armR.t = 0;
  },
  async st => { // はっけよい のこった（うさぎと）
    const K = st.kin, U = st.usagi; K.walkTo(700, .6).then(() => K.face = 1); await U.walkTo(900, 1); U.face = -1;
    K.sp.lean.t = 22; U.sp.lean.t = 18; K.sp.armL.t = -60; K.sp.armR.t = -60; U.sp.armL.t = -60; U.sp.armR.t = -60;
    popWord(st.fx, 800, 520, "はっけよい！", "#E5655A", 90); await wait(.9);
    for (let i = 0; i < 4; i++) { tw(K, "x", 730 + (i % 2) * 20, .2); tw(U, "x", 870 + (i % 2) * 20, .2); st.cam.shake = .15; await wait(.3); }
  },
  async st => { // うさぎにも さるにも かつ
    const K = st.kin, U = st.usagi, S = st.saru;
    tw(U, "x", 1200, .5, ease.out); U.sp.lean.t = -30; U.hop(1); await wait(.5); U.sp.lean.t = 0; U.face = -1; K.joy(800); blip(400, 900, .2, "triangle", .06);
    await wait(.6); await S.walkTo(900, .8); S.face = -1; S.sp.lean.t = 18; K.sp.lean.t = 22; await wait(.5);
    tw(S, "x", 1180, .5, ease.out); S.sp.lean.t = -30; S.hop(1); await wait(.5); S.sp.lean.t = 0; K.sp.lean.t = 0; K.sp.armL.t = 0; K.sp.armR.t = 0; K.joy(1400); chime();
  },
  async st => { // さいごは くま
    const B = st.kuma, K = st.kin; K.x = 640; K.face = 1;
    for (let i = 0; i < 3; i++) { await B.walkTo(B.x - 140, .5); B.face = -1; st.cam.shake = .25; boom(); } // ドスン ドスン
    B.sp.armL.t = 120; B.sp.armR.t = -120; B.hop(.5); popWord(st.fx, B.x, 420, "ガオー！", "#7A5232", 90);
    K.bigSurprise(st.fx, K.x, 560); await wait(1.2); K.sp.armL.t = 0; K.sp.armR.t = 0; B.sp.armL.t = 0; B.sp.armR.t = 0;
  },
  async st => { // えいっ！ なげとばす（山場）
    const B = st.kuma, K = st.kin, C = st.cam; C.cx = 900; C.cy = 800;
    tw(B, "x", 940, .4); await tw(K, "x", 760, .4); K.face = 1; B.face = -1; K.sp.lean.t = 24; B.sp.lean.t = 16; K.sp.armL.t = -70; K.sp.armR.t = -70; B.sp.armL.t = -70; B.sp.armR.t = -70; tw(C, "z", 1.15, .6);
    await wait(.7); K.sp.lean.t = -14; K.sp.armL.t = 170; K.sp.armR.t = -170; K.hop(1.2); flash(st.top, .5);
    popWord(st.top, 800, 430, "えいっ！", "#E5404F", 130); B.happy = 0;
    let t = 0; await new Promise(r => TICK.add(dt => { t += dt; const k = Math.min(1, t / 1.1); B.x = 940 + 240 * k; B.y = 880 - Math.sin(k * Math.PI) * 300; B.sp.lean.t = 0; B.root.setAttribute("transform", `translate(${B.x} ${B.y}) rotate(${(k * 360).toFixed(0)} 0 -120) scale(${B.s * B.face} ${B.s})`); if (k >= 1) { r(); return false; } }));
    B.sp.lean.t = -80; B.happy = 1; C.shake = 1.2; boom(); /* あおむけに ころがる */ tw(C, "z", 1, .8); sparkleBurst(st.top, 1180, 860, 16, ["#C9B888", "#FFFFFF", "#FFE27A"]);
    [st.usagi, st.saru, st.shika].forEach(c => c.bigSurprise(st.fx, c.x, 580)); await wait(.4); K.sp.lean.t = 0; K.sp.armL.t = 0; K.sp.armR.t = 0; K.joy(1500);
  },
  async st => { // くまも なかまに
    const B = st.kuma, K = st.kin; B.x = 1180; B.y = 880; B.happy = 1; B.sp.lean.t = 0; await wait(.6); B.hop(.6); await B.walkTo(960, 1.4); /* おきあがって くる */ B.face = -1;
    B.sp.armL.t = 60; B.sp.armR.t = -60; K.happy = 1; K.joy(1500); B.hop(.5); [st.usagi, st.saru, st.shika].forEach(c => c.joy(1500));
    chime(); sparkleBurst(st.fx, 860, 640, 16); hearts(st.fx);
  },
];
const ACTS_K2 = [
  async st => { await Promise.all(st.party.map((c, i) => c.walkTo([480, 330, 230, 150][i], 2.4))); st.party.forEach(c => c.face = 1); st.kin.joy(900); }, // でかける
  async st => { // はしが ない
    const K = st.kin; await K.walkTo(540, 1); K.face = 1; K.bigSurprise(st.fx, K.x, 560);
    popWord(st.fx, 840, 700, "？", "#5B8DD6", 120); await wait(.5); [st.kuma, st.saru, st.usagi].forEach(c => { c.sp.head.t = 10; }); await wait(1.2); K.sp.armL.t = 0; K.sp.armR.t = 0;
  },
  async st => { // よし、まかせて
    const K = st.kin; K.sp.armR.t = -150; K.hop(1); K.happy = 1; popWord(st.fx, K.x, 540, "！", "#E5404F", 110); st.cam.shake = .2;
    await wait(.5); [st.kuma, st.saru, st.usagi].forEach(c => { c.sp.head.t = 0; c.joy(1000); }); await wait(1); K.sp.armR.t = 0; K.happy = 0;
  },
  async st => { // 木を おす
    const K = st.kin; st.axe.setAttribute("opacity", 0); K.sp.armR.t = 0; await K.walkTo(570, .6); K.face = 1; K.sp.lean.t = 26; K.sp.armL.t = -95; K.sp.armR.t = -95;
    for (let i = 0; i < 3; i++) { await tw(st.tr, "rot", 6, .35); await tw(st.tr, "rot", 1, .3); sweat(st.fx, K.x - 40, 640); }
    st.tr.wob = .8;
  },
  async st => { // どっこいしょ！（山場）
    const C = st.cam; C.cx = 840; C.cy = 800; st.tr.wob = 0; tw(C, "z", 1.12, .4);
    popWord(st.top, 760, 470, "どっこいしょ！", "#E5655A", 110); st.kin.hop(.6);
    await tw(st.tr, "rot", 90, 1.1, t => t * t); C.shake = 1.3; boom(); flash(st.top, .4); sparkleBurst(st.top, 1100, 780, 18, ["#C9B888", "#A98458", "#FFFFFF"]);
    st.kin.sp.lean.t = 0; st.kin.sp.armL.t = 0; st.kin.sp.armR.t = 0; await tw(C, "z", 1, .8); [st.kuma, st.saru, st.usagi].forEach(c => c.bigSurprise(st.fx, c.x, 600));
  },
  async st => { // 木が はしに なった（わたる）
    const P = st.party; P.forEach(c => { c.sp.armL.t = 0; c.sp.armR.t = 0; c.happy = 1; });
    const goal = [1080, 1460, 1320, 1200]; // きんたろう・くま・さる・うさぎ
    const go = async (c, i) => { await c.walkTo(600, .3 + Math.abs(600 - c.x) / 700); await tw(c, "y", 772, .25, ease.out); await c.walkTo(1060, 1.1); await tw(c, "y", 900, .25, ease.io); await c.walkTo(goal[i], .2 + Math.abs(goal[i] - 1060) / 700); c.face = -1; }; // 木の うえを わたる
    await Promise.all(P.map((c, i) => wait(i * .6).then(() => go(c, i)))); st.kin.joy(1200); chime();
  },
  async st => { // おさむらいが みて いた（ひだりの しげみから）
    const S = st.sam; S.root.setAttribute("opacity", 1); st.party.forEach(c => { c.face = -1; c.happy = 0; });
    for (let i = 0; i < 2; i++) { S.sp.head.t = 10; await wait(.4); S.sp.head.t = -4; await wait(.4); }
    popWord(st.fx, S.x + 60, 540, "ほう！", "#3E5A8A", 90); await S.walkTo(440, 1.2); S.face = 1; st.kin.bigSurprise(st.fx, st.kin.x, 560);
  },
  async st => { // けらいに ならないか
    const S = st.sam, K = st.kin; S.sp.armR.t = -60; let t = 0; S.extra.push(dt => { t += dt; S.talk = t < 2 ? .5 + .5 * Math.sin(t * 12) : 0; });
    await wait(1.6); S.sp.armR.t = 0; K.sp.armL.t = 0; K.sp.armR.t = 0; K.joy(1500); [st.kuma, st.saru, st.usagi].forEach(c => c.joy(1500)); chime();
  },
  async st => { // つよい おさむらいに なる
    const C = st.cam; await wait(.4); flash(st.top, .9); sparkleBurst(st.top, 780, 720, 24); chime();
    st.kin.root.setAttribute("opacity", 0); st.kintoki.root.setAttribute("opacity", 1); st.kintoki.hop(1); C.shake = .4;
    await wait(.6); st.kintoki.sp.armR.t = -150; st.kintoki.happy = 1; st.kuma.joy(1500); st.sam.hop(.4);
  },
  async st => { // さかたの きんとき・めでたし
    st.kin.root.setAttribute("opacity", 0); st.kintoki.root.setAttribute("opacity", 1); st.kintoki.happy = 1;
    const nb = el("g", { transform: "translate(1000 960)" }, st.fx); el("path", { d: "M0 0 V-420", stroke: "#8B6342", "stroke-width": 10, "stroke-linecap": "round" }, nb); // のぼり「さかたの きんとき」
    el("path", { d: "M6 -410 H86 V-60 H6 Z", fill: "#FFFDF4", ...SK(4) }, nb); el("path", { d: "M6 -410 H86 V-392 H6 Z", fill: "#D9453E" }, nb);
    [..."さかたのきんとき"].forEach((ch, i) => { const t = el("text", { x: 46, y: -356 + i * 38, "text-anchor": "middle", "font-size": 34, "font-weight": 900, "font-family": "Zen Maru Gothic, sans-serif", fill: EI }, nb); t.textContent = ch; });
    await wait(.6); hearts(st.fx); chime(); // ちゅうへんの おわり（つづく）
  },
];
