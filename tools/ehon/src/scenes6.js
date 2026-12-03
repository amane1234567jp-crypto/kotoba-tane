/* ================= 場面（くまの プーさん：はちみつと ふうせん／ウサギの いえで つっかえる／イーヨーの たんじょうび） ================= */
function bgForest(g, id) {
  sky(g, id, "#CFE8F2", "#FBF3DD"); driftClouds(g, [[260, 170, .9, 10], [1100, 220, .7, 14]]); birds(g);
  el("path", { d: "M-100 640 Q400 600 800 630 Q1200 660 1700 620 L1700 1100 L-100 1100 Z", fill: "#8FBF6E" }, g);
  [[60, 700, .9], [1540, 700, .85]].forEach(([x, y, s]) => roundTree(g, x, y, s));
  el("path", { d: "M-100 760 Q600 720 1700 750 L1700 1100 L-100 1100 Z", fill: "#A6CF7E", ...SK(5) }, g);
}
function stringLine(g, a, b) { const l = el("path", { ...NOF, stroke: EI, "stroke-width": 2.5 }, g); TICK.add(() => { const A = a(), B = b(); l.setAttribute("d", `M${A[0].toFixed(1)} ${A[1].toFixed(1)} Q${((A[0] + B[0]) / 2 + 10).toFixed(1)} ${((A[1] + B[1]) / 2 + 30).toFixed(1)} ${B[0].toFixed(1)} ${B[1].toFixed(1)}`); }); return l; }
const raisedHand = p => handPos(p);

const SCENES6 = {
  mori(g) {
    bgForest(g, "skyMo"); poohHouse(g, 1100, 800);
    [[300, 960], [700, 1010], [1400, 980]].forEach(([x, y]) => tuft(g, x, y, 1.2)); flower(g, 520, 980, "#FFB3C1"); flower(g, 900, 1000, "#F7D25C");
    const pooh = makePooh(); g.appendChild(pooh.root); place2(pooh, 1100, 900, 1.25, -1);
    const pot = honeyPot(el("g", { opacity: 0 }, pooh.armR.hand)); pot.parentNode.setAttribute("transform", `translate(${pooh.armR.hx} ${pooh.armR.hy + 20}) scale(.9)`);
    return { pooh, pot, fx: el("g", {}, g), cam: camera(g) };
  },
  taiki(g) {
    bgForest(g, "skyTk"); bigTree(g, 1050, 880, 1.0);
    const bush = el("g", {}, g); const pud = el("ellipse", { cx: 420, cy: 960, rx: 130, ry: 28, fill: "#7A5A3E", ...SK(4) }, g); // どろの みずたまり
    const pooh = makePooh(), boy = makeBoy(); g.appendChild(boy.root); g.appendChild(pooh.root);
    place2(pooh, 700, 920, 1.15, 1); place2(boy, -200, 930, 1.15, 1);
    gorse(g, 760, 930); // まえの とげの しげみ（おちる ところ）
    const bl = el("g", { opacity: 0 }, g); balloon(bl, "#5B8DD6"); TICK.add(() => { const [x, y] = handPos(pooh); bl.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`); }); // ふうせんは いつも うえむき
    const hb = bees(g, 1160, 400, 5); hb.spread = .6;
    const str = el("g", {}, g);
    return { pooh, boy, bl, hb, str, fx: el("g", {}, g), top: el("g", {}, g), cam: camera(g) };
  },
  oka(g) { // ウサギの いえ（そと）
    bgForest(g, "skyOk"); rabbitHill(g, 800, 900);
    const pooh = makePooh(), rab = makeRabbit(), boy = makeBoy(), kob = makeKobuta();
    const holeL = el("g", {}, g); // あなの なか（てまえの くさで したが かくれる）
    el("path", { d: "M640 900 L640 826 Q800 806 960 826 L960 900 Z", fill: "#9CCB78" }, g); // あなの てまえ（プーさんの おしりが かくれる）
    el("path", { d: "M640 826 Q800 806 960 826", ...NOF, ...SK(5) }, g);
    el("path", { d: "M-100 900 L1700 900 L1700 1100 L-100 1100 Z", fill: "#A6CF7E", ...SK(5) }, g);
    [[300, 1000], [1300, 1000]].forEach(([x, y]) => tuft(g, x, y, 1.2));
    const front = el("g", {}, g); [rab, boy, kob, pooh].forEach(c => front.appendChild(c.root));
    place2(pooh, -200, 960, 1.1, 1); place2(rab, 1060, 960, 1.05, -1); place2(boy, 1900, 960, 1.15, -1); place2(kob, 1950, 960, 1.0, -1);
    return { pooh, rab, boy, kob, front, holeL, fx: el("g", {}, g), top: el("g", {}, g), cam: camera(g) };
  },
  usagiie(g) { // ウサギの いえ（なか）
    el("rect", { x: -100, y: -100, width: 1800, height: 1200, fill: "#C9A27A" }, g);
    for (let i = 0; i < 14; i++) el("circle", { cx: (i * 173) % 1600, cy: 120 + (i * 97) % 500, r: 14 + (i % 3) * 6, fill: "#B8916A" }, g); // つちの かべ
    el("circle", { cx: 800, cy: 330, r: 110, fill: "#BFE1EE", ...SK(6) }, g); el("path", { d: "M690 330 H910 M800 220 V440", stroke: "#8B6342", "stroke-width": 8 }, g); // まるい まど
    el("path", { d: "M-100 760 L1700 760 L1700 1100 L-100 1100 Z", fill: "#9A7A58", ...SK(5) }, g);
    el("rect", { x: 560, y: 790, width: 480, height: 36, rx: 8, fill: "#B5733C", ...SK(5) }, g); el("rect", { x: 590, y: 824, width: 26, height: 90, fill: "#8B5E34", ...SK(4) }, g); el("rect", { x: 984, y: 824, width: 26, height: 90, fill: "#8B5E34", ...SK(4) }, g); // テーブル
    const pots = [640, 760, 880, 980].map(x => honeyPot(el("g", { transform: `translate(${x} 800) scale(.8)` }, g)));
    const pooh = makePooh(), rab = makeRabbit(); g.appendChild(rab.root); g.appendChild(pooh.root);
    place2(pooh, 460, 960, 1.15, 1); place2(rab, 1200, 960, 1.05, -1);
    return { pooh, rab, pots, fx: el("g", {}, g), cam: camera(g) };
  },
  kawabe(g) { // イーヨーの いる おがわ
    bgForest(g, "skyKw"); const rv = el("g", {}, g); river(rv, 700, 800);
    el("path", { d: "M-100 800 Q600 790 1700 805 L1700 1100 L-100 1100 Z", fill: "#A6CF7E", ...SK(5) }, g);
    [[200, 900], [1460, 920], [1300, 880]].forEach(([x, y]) => thistle(g, x, y)); [[500, 1000], [1100, 1010]].forEach(([x, y]) => tuft(g, x, y, 1.2));
    const mid = el("g", {}, g);
    const eey = makeEeyore(), pooh = makePooh(), kob = makeKobuta(); [eey, pooh, kob].forEach(c => mid.appendChild(c.root));
    place2(eey, 1130, 930, 1.5, -1); place2(pooh, -200, 940, 1.1, 1); place2(kob, -350, 950, 1.0, 1);
    eey.sp.head.t = 16; eey.sp.headY.t = 10;
    const pot = honeyPot(el("g", { opacity: 0 }, mid), true); const potG = pot.parentNode;
    const bl = el("g", { opacity: 0 }, mid); const blIn = el("g", {}, bl); el("path", { d: "M-30 0 Q-10 -26 10 -8 Q30 -20 34 2 Q10 10 -30 0 Z", fill: "#E5404F", ...SK(3.5) }, blIn); // われた ふうせん
    return { eey, pooh, kob, potG, pot, bl, fx: el("g", {}, g), top: el("g", {}, g), cam: camera(g) };
  },
  michi3(g) { // もりの みち
    bgForest(g, "skyMc"); el("path", { d: "M-100 900 Q600 860 1700 890 L1700 1000 Q600 960 -100 1010 Z", fill: "#EAD2A3", ...SK(4) }, g);
    [[300, 760, 1], [900, 740, .8], [1250, 760, 1.1]].forEach(([x, y, s], i) => roundTree(g, x, y, s, i % 2 ? ["#9CC86A", "#86B95A", "#B0D57C"] : undefined));
    const stone = rock(g, 1060, 955, .9); // こぶたが つまずく いし
    const mid = el("g", {}, g); const pooh = makePooh(), kob = makeKobuta(); mid.appendChild(pooh.root); mid.appendChild(kob.root);
    place2(pooh, -200, 940, 1.1, 1); place2(kob, -300, 950, 1.0, 1); kob.root.setAttribute("opacity", 0);
    const pot = honeyPot(el("g", {}, pooh.armR.hand)); pot.parentNode.setAttribute("transform", `translate(${pooh.armR.hx} ${pooh.armR.hy + 20}) scale(.9)`);
    const blG = el("g", { opacity: 0 }, g); balloon(el("g", { transform: "scale(.8)" }, blG), "#E5404F"); TICK.add(() => { const [x, y] = handPos(kob); blG.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`); }); // ふうせんは いつも うえむき
    return { pooh, kob, pot, blG, fx: el("g", {}, g), top: el("g", {}, g), cam: camera(g) };
  },
};

const ACTS_P1 = [
  async st => { await st.pooh.walkTo(760, 2); st.pooh.face = 1; st.pooh.joy(1000); }, // もりの おくに すむ
  async st => { // はちみつが だいすき
    const P = st.pooh; P.x = 760; st.pot.parentNode.setAttribute("opacity", 1); P.sp.armR.t = -70; await wait(.4);
    P.sp.head.t = 10; for (let i = 0; i < 3; i++) { P.talk = 1; await wait(.15); P.talk = 0; await wait(.15); } P.happy = 1; P.hop(.5); hearts(st.fx);
  },
  async st => { // はちの すを みつける
    const P = st.pooh; P.face = 1; await P.walkTo(900, 1); P.sp.head.t = -16; P.sp.headY.t = -6; popWord(st.fx, P.x, 520, "！", "#E5404F", 110); P.hop(.5); blip(800, 1200, .15, "triangle", .05);
  },
  async st => { // のぼって みよう
    const P = st.pooh; P.sp.head.t = 0; P.sp.headY.t = 0; await P.walkTo(990, .5); P.face = 1; P.sp.armL.t = 150; P.sp.armR.t = -150;
    let ph = 0; P.extra.push(dt => { if (!st.climb) return; ph += dt * 8; P.sp.armL.t = 150 + Math.sin(ph) * 20; P.sp.armR.t = -150 - Math.sin(ph) * 20; P.sp.legL.t = Math.sin(ph) * 20; P.sp.legR.t = -Math.sin(ph) * 20; });
    st.climb = true; await tw(P, "y", 620, 3, ease.lin); st.climb = false;
  },
  async st => { // えだが おれて しげみに おちる（山場）
    const P = st.pooh, C = st.cam; await wait(.3); popWord(st.top, 1060, 480, "ぽきっ！", "#8B6342", 110); blip(300, 120, .15, "square", .08); await wait(.3);
    P.bigSurprise(null); P.sp.armL.t = 160; P.sp.armR.t = -160; tw(P, "x", 780, 1, ease.io); await tw(P, "y", 900, 1, t => t * t);
    C.shake = 1; boom(); sparkleBurst(st.top, 780, 840, 14, ["#F2C64E", "#4E7A3E", "#FFFFFF"]); popWord(st.top, 780, 560, "いたた！", "#E5404F", 90);
    P.happy = 0; P.sp.armL.t = 0; P.sp.armR.t = 0; P.sp.eye.t = 1; P.y = 900; await wait(.6); P.hop(.6); await P.walkTo(640, .8); P.face = 1;
  },
  async st => { // あおい ふうせんを かりる
    const B = st.boy, P = st.pooh; P.x = 640; P.y = 920; await B.walkTo(420, 1.6); B.face = 1; B.sp.armR.t = -80; st.bl.setAttribute("opacity", 1); P.sp.armR.t = -40;
    sparkleBurst(st.fx, 560, 700, 8); P.joy(1000); await wait(1);
  },
  async st => { // どろんこに なって くもの ふり（ふくそう：どろで くろく なる）
    const P = st.pooh; P.x = 640; P.y = 920; st.bl.setAttribute("opacity", 1); await P.walkTo(420, .9); P.face = 1;
    for (let i = 0; i < 3; i++) { P.sp.lean.t = 70 * (i % 2 ? -1 : 1); P.hop(.3); sparkleBurst(st.fx, 420, 920, 6, ["#7A5A3E", "#5A4232"]); await wait(.35); }
    P.sp.lean.t = 0; P.setMud(1); popWord(st.fx, 420, 560, "どろんこ！", "#7A5A3E", 90); P.happy = 1; await wait(.8);
  },
  async st => { // ふうせんで ふわふわ
    const P = st.pooh; P.x = 420; P.y = 920; P.setMud(1); st.bl.setAttribute("opacity", 1); P.sp.armR.t = -160; P.sp.armL.t = 20; P.swing = 0;
    let t = 0; TICK.add(dt => { t += dt; P.sp.legL.t = Math.sin(t * 3) * 14; P.sp.legR.t = -Math.sin(t * 3) * 14; });
    await Promise.all([tw(P, "x", 1260, 4, ease.io), tw(P, "y", 720, 4, ease.io)]);
  },
  async st => { // はちは だまされない
    const P = st.pooh, H = st.hb; P.setMud(1); st.bl.setAttribute("opacity", 1); P.sp.armR.t = -160; P.x = 1260; P.y = 720;
    popWord(st.top, 1160, 440, "ぶんぶんぶん！", "#B8944E", 90); await Promise.all([tw(H, "x", P.x, .8), tw(H, "y", P.y - 200, .8), tw(H, "spread", 1.6, .8)]);
    P.bigSurprise(null); st.cam.shake = .3; let t = 0; P.extra.push(dt => { t += dt; if (t < 2.5) P.sp.armL.t = 120 + Math.sin(t * 20) * 30; });
    await wait(1.8);
  },
  async st => { // おとこのこが いとを ひっぱって おろす
    const P = st.pooh, B = st.boy; P.setMud(1); st.bl.setAttribute("opacity", 1); P.sp.armR.t = -160; P.x = 1260; P.y = 720; B.x = 420; B.face = 1;
    await B.walkTo(1140, 1.4); B.face = 1; B.sp.armR.t = -150; B.sp.armL.t = 150; stringLine(st.str, () => handPos(B), () => raisedHand(P));
    let ph = 0; B.extra.push(dt => { ph += dt * 6; B.sp.lean.t = -10 + Math.sin(ph) * 6; });
    tw(st.hb, "x", 1160, 1.5); tw(st.hb, "y", 400, 1.5); tw(st.hb, "spread", .6, 1.5);
    await Promise.all([tw(P, "x", 1330, 2.2, ease.io), tw(P, "y", 930, 2.2, ease.io)]); P.sp.legL.t = 0; P.sp.legR.t = 0; P.hop(.4);
  },
  async st => { // はちみつは また こんど
    const P = st.pooh, B = st.boy; P.setMud(1); P.x = 1330; P.y = 930; B.x = 1140; B.sp.armR.t = 0; B.sp.armL.t = 0; B.sp.lean.t = 0;
    P.sp.armR.t = -60; P.happy = 1; P.face = -1; B.face = 1; P.joy(1500); B.joy(1500); let t = 0; P.extra.push(dt => { t += dt; P.talk = t < 1.6 ? .5 + .5 * Math.sin(t * 12) : 0; }); hearts(st.fx);
  },
];
const ACTS_P2 = [
  async st => { // ウサギの いえへ
    const P = st.pooh; await P.walkTo(560, 2.4); P.face = 1; st.rab.face = -1; st.rab.joy(1200); P.joy(1200); P.talk = 1; await wait(.3); P.talk = 0; // こんにちは
  },
  async st => { // ごちそう
    const R = st.rab, P = st.pooh; R.sp.armR.t = -60; R.hop(.4); await wait(.5); P.joy(1200); popWord(st.fx, 800, 560, "わあ！", "#E5655A", 90); R.sp.armR.t = 0;
  },
  async st => { // たくさん たくさん たべる
    const P = st.pooh; await P.walkTo(620, .6); P.face = 1; let ph = 0; st.eat = true; P.swing = 0;
    P.extra.push(dt => { if (!st.eat) return; ph += dt * 9; P.sp.armR.t = -70 + Math.sin(ph) * 30; P.talk = .5 + .5 * Math.sin(ph); });
    for (let i = 0; i < st.pots.length; i++) { await wait(.55); st.pots[i].honey.setAttribute("opacity", 0); P.fat = 1 + (i + 1) * .1; blip(500 + i * 80, 700 + i * 80, .1, "sine", .05); }
    st.eat = false; P.talk = 0; P.sp.armR.t = 0; P.happy = 1; st.rab.sp.head.t = 10; st.rab.bigSurprise(st.fx, st.rab.x, 600);
  },
  async st => { // ごちそうさま、かえろうと する（そとへ）
    const P = st.pooh; st.holeL.appendChild(P.root); P.fat = 1.4; P.x = 800; P.y = 860; P.s = .8; P.face = 1; P.happy = 1;
    st.rab.x = 1060; await Promise.all([tw(P, "y", 900, .6), tw(P, "s", 1.1, .6)]); P.sp.armR.t = -150; P.hop(.2);
  },
  async st => { // おなかが つっかえる（山場）
    const P = st.pooh, C = st.cam; st.holeL.appendChild(P.root); P.fat = 1.4; P.x = 800; P.y = 900; P.s = 1.1; P.happy = 0;
    C.cx = 800; C.cy = 760; tw(C, "z", 1.25, .6); P.sp.armL.t = 120; P.sp.armR.t = -120;
    for (let i = 0; i < 4; i++) { await tw(P, "y", 880, .15); await tw(P, "y", 900, .15); C.shake = .3; } popWord(st.top, 800, 470, "ぎゅう！", "#E5404F", 100); boom(); await wait(.6); await tw(C, "z", 1, .8);
  },
  async st => { // うごけない！
    const P = st.pooh; P.fat = 1.4; P.x = 800; P.y = 900; P.s = 1.1; P.bigSurprise(st.fx, 800, 520); sweat(st.fx, 880, 600);
    let t = 0; P.extra.push(dt => { t += dt; if (t < 2) { P.sp.armL.t = 130 + Math.sin(t * 18) * 25; P.sp.armR.t = -130 - Math.sin(t * 18) * 25; } }); await wait(2);
  },
  async st => { // やせるまで まつ
    const P = st.pooh, B = st.boy; P.fat = 1.4; P.x = 800; P.y = 900; P.s = 1.1; P.sp.armL.t = 0; P.sp.armR.t = 0;
    st.rab.walkTo(1250, 1); await B.walkTo(1060, 1.2); B.face = -1; st.rab.face = 1; st.rab.sp.head.t = 8; B.sp.head.t = -8; await wait(.5); B.sp.armR.t = -40; await wait(.6); P.sp.head.t = 14; P.sp.headY.t = 6;
  },
  async st => { // まいにち ほんを よむ（ひが すぎる）
    const P = st.pooh, B = st.boy; P.fat = 1.4; P.x = 800; P.y = 900; P.s = 1.1; B.face = -1;
    const book = st.book = el("g", {}, B.armR.hand); el("path", { d: "M-30 -20 L0 -10 L30 -20 L30 20 L0 30 L-30 20 Z", fill: "#E5655A", ...SK(4) }, book); el("path", { d: "M0 -10 V30", stroke: EI, "stroke-width": 3 }, book); book.setAttribute("transform", `translate(${B.armR.hx} ${B.armR.hy - 20})`);
    B.face = -1; st.rab.x = 1250; B.sp.armR.t = -60; P.happy = 1; P.sp.head.t = 0; P.sp.headY.t = 0;
    const night = el("rect", { x: -100, y: -100, width: 1800, height: 1200, fill: "#1E2850", opacity: 0 }, st.top); // ひと ばん ずつ すぎる
    for (let d = 0; d < 3; d++) { const o = { v: 0 }; TICK.add(() => night.setAttribute("opacity", o.v.toFixed(3))); await tw(o, "v", .5, .35); await tw(o, "v", 0, .35); }
  },
  async st => { // おなかが へこむ
    const P = st.pooh; P.x = 800; P.y = 900; P.s = 1.1; P.fat = 1.4; popWord(st.fx, 800, 480, "いっしゅうかん…", "#5B8DD6", 80); await wait(.6); await tw(P, "fat", 1, 1.4, ease.io); P.joy(1200); sparkleBurst(st.fx, 800, 760, 10);
  },
  async st => { // せーの！で ひっぱる
    const P = st.pooh, B = st.boy, R = st.rab, K = st.kob; P.fat = 1; P.x = 800; P.y = 900; P.s = 1.1; P.sp.armL.t = 100; P.sp.armR.t = 100;
    if (st.book) st.book.remove(); B.face = -1; R.face = -1; K.face = -1; await Promise.all([B.walkTo(905, .8), R.walkTo(1040, .9), K.walkTo(1160, 1.1)]); [B, R, K].forEach(c => { c.face = -1; c.sp.lean.t = -18; c.sp.armL.t = -90; c.sp.armR.t = -90; });
    popWord(st.top, 1050, 480, "せーの！", "#E5655A", 100);
    let ph = 0; st.pull = true; [B, R, K].forEach(c => c.extra.push(dt => { if (!st.pull) return; ph += dt; c.sp.lean.t = -18 - Math.abs(Math.sin(ph * 5)) * 10; })); await wait(2);
  },
  async st => { // ぽんっ！ ぬけた（山場）
    const P = st.pooh, B = st.boy, R = st.rab, K = st.kob, C = st.cam; st.pull = false; P.x = 800; P.y = 900; P.fat = 1;
    st.front.appendChild(P.root); flash(st.top, .5); C.shake = 1; boom(); popWord(st.top, 800, 470, "ぽんっ！", "#E5655A", 130); sparkleBurst(st.top, 800, 800, 18);
    tw(P, "x", 790, .5, ease.out); tw(P, "y", 960, .5, ease.out); [B, R, K].forEach((c, i) => { c.sp.lean.t = -70; tw(c, "x", c.x + 60 + i * 20, .4); }); // みんな しりもち
    await wait(.9); [P, B, R, K].forEach(c => { c.sp.lean.t = 0; c.sp.armL.t = 0; c.sp.armR.t = 0; c.joy(1600); }); P.face = 1; chime(); hearts(st.fx);
  },
];
const ACTS_P3 = [
  async st => { st.eey.sp.head.t = 18; st.eey.sp.headY.t = 12; await wait(.6); st.eey.tail.setAttribute("transform", "rotate(10 -66 -96)"); await wait(1.4); }, // さみしそう
  async st => { // きょうは たんじょうびなのに
    const E = st.eey, P = st.pooh; P.walkTo(640, 1.8).then(() => P.face = 1); await wait(.4); let t = 0; E.extra.push(dt => { t += dt; E.talk = t < 1.8 ? .4 + .4 * Math.sin(t * 10) : 0; }); await wait(1.6); P.bigSurprise(st.fx, 640, 560);
  },
  async st => { // プレゼントを とりに いく
    const P = st.pooh; P.x = 640; P.sp.armL.t = 0; P.sp.armR.t = -150; P.hop(.6); popWord(st.fx, 640, 520, "そうだ！", "#E5655A", 90); await wait(.8); P.sp.armR.t = 0; P.walkSpd = 13; await P.walkTo(-250, 1.6);
  },
  async st => { // はちみつの つぼを あげよう
    const P = st.pooh; await P.walkTo(760, 1); P.face = 1; st.pot.parentNode.setAttribute("opacity", 1); st.pot.honey.setAttribute("opacity", 1); P.sp.armR.t = -70; P.happy = 1; P.hop(.6); sparkleBurst(st.fx, 840, 700, 10); await wait(1);
  },
  async st => { // とちゅうで おなかが すく
    const P = st.pooh; await P.walkTo(420, 2.2); P.face = 1; popWord(st.fx, 460, 640, "ぐう〜", "#8B6342", 80); P.sp.head.t = 14; P.sp.headY.t = 6; await wait(1); P.sp.jump.t = 30; // すわりこむ
  },
  async st => { // ぜんぶ たべて しまう
    const P = st.pooh; P.x = 420; P.sp.jump.t = 30; P.sp.head.t = 0; P.sp.headY.t = 0; let ph = 0; st.eat = true;
    P.extra.push(dt => { if (!st.eat) return; ph += dt * 9; P.sp.armR.t = -90 + Math.sin(ph) * 25; P.talk = .5 + .5 * Math.sin(ph); }); // つぼを くちへ
    await wait(1.6); st.pot.honey.setAttribute("opacity", 0); st.eat = false; P.talk = 0; P.sp.armR.t = -40; P.fat = 1.15; P.bigSurprise(st.fx, 420, 600); popWord(st.fx, 620, 560, "からっぽ！", "#5B8DD6", 80);
  },
  async st => { // こぶたが あかい ふうせんを もって はしる
    const P = st.pooh, K = st.kob; P.x = 420; st.pot.honey.setAttribute("opacity", 0); P.fat = 1.15; K.root.setAttribute("opacity", 1); st.blG.setAttribute("opacity", 1); K.x = -150; K.walkSpd = 14; K.happy = 1; K.sp.armR.t = -150;
    await K.walkTo(860, 2);
  },
  async st => { // ころん！ ぱーん！（山場）
    const K = st.kob, C = st.cam; K.root.setAttribute("opacity", 1); st.blG.setAttribute("opacity", 1); K.x = 860; K.sp.armR.t = -150; await K.walkTo(1010, .6);
    K.sp.lean.t = 70; K.hop(.6); popWord(st.top, K.x, 600, "ころん！", "#8B6342", 90); await wait(.4);
    st.blG.setAttribute("opacity", 0); flash(st.top, .5); C.shake = .9; boom(); sparkleBurst(st.top, K.x + 40, 700, 18, ["#E5404F", "#FFFFFF", "#FFB3C1"]); popWord(st.top, 1000, 470, "ぱーん！", "#E5404F", 120);
    await wait(.6); K.sp.lean.t = 0; K.bigSurprise(st.fx, K.x, 700); st.pooh.bigSurprise(st.fx, st.pooh.x, 600);
    const pop = el("path", { d: "M-30 0 Q-10 -26 10 -8 Q30 -20 34 2 Q10 10 -30 0 Z", fill: "#E5404F", ...SK(3.5) }, st.fx); pop.setAttribute("transform", `translate(${K.x + 40} ${K.y - 60})`);
  },
  async st => { // からっぽの つぼと われた ふうせんを わたす
    const P = st.pooh, K = st.kob, E = st.eey; await Promise.all([P.walkTo(680, 1.6), K.walkTo(540, 1.6)]); P.face = 1; K.face = 1;
    st.potG.setAttribute("opacity", 1); st.potG.setAttribute("transform", "translate(970 950) scale(.8)"); st.bl.setAttribute("opacity", 1); st.bl.setAttribute("transform", "translate(900 960)");
    P.sp.head.t = 10; K.sp.head.t = 10; await wait(.8); E.sp.head.t = 0; E.sp.headY.t = 0; E.happy = 1; E.lids.setAttribute("opacity", 0); E.hop(.4);
  },
  async st => { // つぼに ふうせんを いれたり だしたり
    const E = st.eey; E.happy = 1; E.lids.setAttribute("opacity", 0); st.potG.setAttribute("opacity", 1); st.bl.setAttribute("opacity", 1); st.potG.setAttribute("transform", "translate(970 950) scale(.8)");
    for (let i = 0; i < 3; i++) { await tw({ v: 0 }, "v", 1, .01); const b = { y: 960 }; TICK.add(() => st.bl.setAttribute("transform", `translate(970 ${b.y.toFixed(1)})`)); await tw(b, "y", 900, .35); blip(500, 300, .12, "sine", .06); await tw(b, "y", 960, .35); blip(400, 700, .12, "sine", .06); }
    E.joy(1500); st.pooh.happy = 1; st.kob.happy = 1;
  },
  async st => { // こんなに うれしい たんじょうびは はじめて
    const E = st.eey; E.happy = 1; E.lids.setAttribute("opacity", 0); st.potG.setAttribute("opacity", 1); st.bl.setAttribute("opacity", 1); st.potG.setAttribute("transform", "translate(970 950) scale(.8)"); st.bl.setAttribute("transform", "translate(970 905)");
    let t = 0; E.extra.push(dt => { t += dt; E.talk = t < 2 ? .5 + .5 * Math.sin(t * 12) : 0; E.tail.setAttribute("transform", `rotate(${(Math.sin(t * 10) * 14).toFixed(1)} -66 -96)`); });
    [E, st.pooh, st.kob].forEach(c => c.joy(1800)); chime(); hearts(st.fx); fireworks(4);
    await wait(1.4); popWord(st.top, 800, 460, "おめでとう！", "#E5655A", 100, true);
  },
];
