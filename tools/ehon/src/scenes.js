/* ================= 場面（ももたろう） =================
   SCENES[名前].build(g) で 絵を つくり、ACT[ページ番号](st) で その ページの うごきを する。
   おなじ 場面が つづく ページ（かわ・いえ）は 絵を つくりなおさず、うごきだけ つづける。
   だいじな ものは 見える はんい（x 150〜1450・y 120〜900）に おく。 */
const GROUND = 840;
function place2(p, x, y, s, face = 1) { p.x = x; p.y = y; p.s = s; p.face = face; p.update(0); }

const SCENES = {
  sato(g) {
    sky(g, "skyA"); driftClouds(g, [[200, 190, 1, 14], [900, 140, .8, 10], [1400, 240, .7, 18]]); birds(g);
    mountains(g, [[560, 220, "#C3D4C0", 1], [640, 160, "#A9C49E", 4]]);
    el("path", { d: "M-60 700 Q400 640 800 690 Q1200 650 1660 700 L1660 1100 L-60 1100 Z", fill: "#A6CF7E", ...SK(5) }, g);
    roundTree(g, 230, 760, 1.15); pine(g, 1430, 740, 1.1);
    house(g, 960, 720, .95);
    el("path", { d: "M900 742 Q860 820 700 900 Q600 960 560 1100 L760 1100 Q800 980 900 900 Q960 850 1020 742 Z", fill: "#EAD2A3", ...SK(4) }, g); // みち
    [[120, 900], [380, 880], [1260, 900], [1500, 880], [460, 980], [1140, 990]].forEach(([x, y], i) => tuft(g, x, y, 1.1 + (i % 2) * .3));
    [[300, 950, "#FFB3C1"], [1330, 960, "#FFFFFF"], [180, 1000, "#F7D25C"]].forEach(([x, y, c]) => flower(g, x, y, c));
    const jii = makeJii(), baa = makeBaa(); g.appendChild(jii.root); g.appendChild(baa.root);
    place2(jii, 560, 870, 1.25, 1); place2(baa, 720, 880, 1.25, -1);
    return { jii, baa };
  },
  yama(g) {
    sky(g, "skyB", "#B8DCEB", "#F6F0D8"); driftClouds(g, [[300, 160, .9, 12], [1200, 220, .7, 16]]);
    mountains(g, [[500, 200, "#B7CDB6", 2], [600, 220, "#93B58A", 5]]);
    el("path", { d: "M-60 760 Q500 700 900 640 Q1300 590 1660 540 L1660 1100 L-60 1100 Z", fill: "#8FBF6E", ...SK(5) }, g);
    pine(g, 1250, 640, 1.2); pine(g, 1480, 600, 1.0); pine(g, 120, 780, 1.1); roundTree(g, 1080, 690, .9, ["#9CC86A", "#86B95A", "#B0D57C"]);
    const kusa = el("g", {}, g); // かる くさ
    [[880, 840, 1], [960, 818, 1.15], [1050, 806, .95], [1130, 790, 1.1]].forEach(([x, y, s]) => shrub(kusa, x, y, s));
    [[200, 960], [520, 940], [1350, 900], [1500, 960]].forEach(([x, y]) => tuft(g, x, y, 1.2));
    const jii = makeJii(); g.appendChild(jii.root);
    const back = shiba(el("g", { transform: "translate(-58 -118) rotate(-12)" })); jii.body.insertBefore(back.parentNode, jii.body.firstChild);
    sickle(el("g", { transform: `translate(${jii.armR.hx} ${jii.armR.hy}) rotate(100)` }, jii.armR.hand));
    place2(jii, -120, 900, 1.25, 1);
    return { jii, kusa };
  },
  kawa(g) {
    sky(g, "skyC", "#BEE2F0", "#FAF4E0"); driftClouds(g, [[250, 150, .8, 12], [1100, 200, .9, 9]]); birds(g);
    mountains(g, [[470, 180, "#C6D7C3", 3], [520, 120, "#AFC8A3", 6]]);
    el("path", { d: "M-60 560 Q800 520 1660 560 L1660 620 L-60 620 Z", fill: "#9CCB78", ...SK(5) }, g); // むこうぎし
    roundTree(g, 160, 560, .7); roundTree(g, 560, 548, .6, ["#9CC86A", "#86B95A", "#B0D57C"]); pine(g, 1380, 552, .8); roundTree(g, 1020, 552, .65);
    river(g, 600, 790);
    const front = el("g", {}, g), water = el("g", {}, g);
    g.insertBefore(water, front);
    el("path", { d: "M-60 800 Q400 770 800 790 Q1200 810 1660 780 L1660 1100 L-60 1100 Z", fill: "#B3D88A", ...SK(5) }, front); // てまえの きし
    [[1300, 800, 1.1], [1440, 820, .8], [180, 806, .9], [80, 820, .7]].forEach(([x, y, s]) => rock(front, x, y, s));
    [[300, 930], [620, 960], [1500, 950]].forEach(([x, y]) => tuft(front, x, y, 1.2));
    flower(front, 420, 990, "#FFB3C1"); flower(front, 1380, 1000, "#FFFFFF");
    const cp = el("clipPath", { id: "wclip" }, defs); el("rect", { x: -200, y: -200, width: 2000, height: 942 }, cp); water.setAttribute("clip-path", "url(#wclip)");
    const peach = makePeach(); water.appendChild(peach.root); peach.x = -260; peach.y = 770; peach.s = .7;
    const foam = el("g", {}, g); g.insertBefore(foam, front); el("path", { d: "M-74 0 Q-40 -12 0 -4 Q40 -12 74 0 Q40 8 0 4 Q-40 8 -74 0 Z", fill: "#EAF8FC", opacity: .9 }, foam);
    TICK.add(() => { peach.update(now()); foam.setAttribute("transform", `translate(${peach.x.toFixed(1)} 742) scale(${(1 + Math.sin(now() * 3) * .06).toFixed(3)} 1)`); });
    const tub = tarai(el("g", {}, front)); tub.parentNode.setAttribute("transform", "translate(985 885)");
    const baa = makeBaa(); front.appendChild(baa.root); place2(baa, 1820, 900, 1.3, -1);
    return { baa, peach, water, front, fx: el("g", {}, g), cam: camera(g) };
  },
  michi(g) {
    sky(g, "skyD", "#F7D9B0", "#FBEFD6"); // ゆうがた
    el("circle", { cx: 1300, cy: 260, r: 80, fill: "#FFD27A", opacity: .9 }, g);
    driftClouds(g, [[300, 170, .8, 10], [900, 230, .7, 14]]); birds(g);
    mountains(g, [[600, 200, "#D3C6A8", 2], [660, 140, "#B8BE92", 5]]);
    el("path", { d: "M-60 700 Q600 660 1000 690 Q1300 700 1660 680 L1660 1100 L-60 1100 Z", fill: "#AFCF80", ...SK(5) }, g);
    house(g, 1340, 690, .5);
    el("path", { d: "M-60 900 Q500 880 900 820 Q1150 780 1300 700 L1380 700 Q1220 820 960 900 Q600 990 -60 1020 Z", fill: "#EAD2A3", ...SK(4) }, g);
    roundTree(g, 160, 730, 1.0, ["#9FBF5C", "#8AAE4E", "#B4CC6E"]); pine(g, 760, 690, .8);
    [[420, 1000], [1100, 980], [1500, 940]].forEach(([x, y]) => tuft(g, x, y, 1.2, "#7FA84E"));
    const baa = makeBaa(); g.appendChild(baa.root);
    const peach = makePeach(); baa.body.insertBefore(peach.root, baa.body.firstChild); peach.x = -86; peach.y = -30; peach.s = .72; TICK.add(() => peach.update(now())); // おおきな ももを せなかに しょって かえる（からだが かくれない ように）
    const strap = el("path", { d: "M-30 -150 Q10 -110 30 -60", fill: "none", stroke: "#C9A060", "stroke-width": 8, "stroke-linecap": "round" }, baa.body); // しょいひも
    baa.sp.armL.t = -10; baa.sp.armR.t = -30; baa.swing = .5; baa.sp.lean.t = 6; // まえかがみで せおう
    place2(baa, -150, 920, 1.15, 1);
    return { baa, peach };
  },
  ie(g) {
    el("rect", { x: -100, y: -100, width: 1800, height: 1200, fill: "#E9D8B4" }, g); // かべ
    el("rect", { x: -100, y: -100, width: 1800, height: 140, fill: "#8A6343" }, g); // はり
    [140, 560, 1040, 1460].forEach(x => el("rect", { x: x - 22, y: 30, width: 44, height: 700, fill: "#9A6E48", ...SK(4) }, g)); // はしら
    // しょうじ（ひかりが さす）
    const sh = el("g", {}, g); el("rect", { x: 600, y: 150, width: 400, height: 480, fill: "#FBF6E6", ...SK(5) }, sh);
    for (let i = 1; i < 4; i++) el("path", { d: `M${600 + i * 100} 150 V630`, stroke: "#C9AE84", "stroke-width": 5 }, sh);
    for (let i = 1; i < 6; i++) el("path", { d: `M600 ${150 + i * 80} H1000`, stroke: "#C9AE84", "stroke-width": 5 }, sh);
    // かけじく
    el("rect", { x: 230, y: 170, width: 200, height: 360, fill: "#F5EEDC", ...SK(4) }, g); el("rect", { x: 216, y: 160, width: 228, height: 18, rx: 6, fill: "#7A5A3E", ...SK(3) }, g);
    el("circle", { cx: 330, cy: 300, r: 56, fill: "#F4A3A0", opacity: .7 }, g); el("path", { d: "M246 470 L300 380 L330 420 L366 360 L414 470 Z", fill: "#9DB7A0", ...SK(3) }, g); el("path", { d: "M352 382 L366 360 L380 382 Q366 390 352 382 Z", fill: "#FFFFFF" }, g); // やまの え
    // たたみ
    el("path", { d: "M-100 730 L1700 730 L1700 1100 L-100 1100 Z", fill: "#D6D49A", ...SK(5) }, g);
    el("path", { d: "M-100 730 H1700", stroke: "#6E5A3A", "stroke-width": 14 }, g);
    [[-100, 870, 1700, 870], [500, 730, 420, 1100], [1100, 730, 1180, 1100]].forEach(([a, b, c, d]) => el("path", { d: `M${a} ${b} L${c} ${d}`, stroke: "#5C6B3A", "stroke-width": 10, opacity: .55 }, g));
    // ひかり
    el("path", { d: "M600 630 L1000 630 L1180 1000 L420 1000 Z", fill: "#FFF7D6", opacity: .35 }, g);
    const rayG = el("g", {}, g);
    const glow = el("circle", { cx: 800, cy: 760, r: 260, fill: gradR("glowG", [[0, "#FFF6C2", .95], [1, "#FFF6C2", 0]]), opacity: 0 }, g);
    const mid = el("g", {}, g);
    const peach = makePeach(); mid.appendChild(peach.root); peach.x = 800; peach.y = 880; peach.s = 1.0; TICK.add(() => peach.update(now()));
    const baby = makeBaby(); peach.inside.appendChild(baby.root); place2(baby, 0, -20, 0.001, 1);
    const jii = makeJii(), baa = makeBaa(); mid.appendChild(jii.root); mid.appendChild(baa.root);
    place2(jii, 470, 920, 1.25, 1); place2(baa, 1140, 930, 1.25, -1);
    const kn = el("g", { transform: `translate(${jii.armR.hx} ${jii.armR.hy}) rotate(150)`, opacity: 0 }, jii.armR.hand); knife(kn);
    const cam = camera(g), ray = rays(rayG, 800, 780);
    return { jii, baa, peach, baby, glow, kn, cam, ray, fx: el("g", {}, g), top: el("g", {}, g) };
  },
};

/* ページの うごき（ぽにーが 読みはじめる 前に はじまる） */
const ACT = [
  async st => { await wait(.4); st.jii.joy(1200); await wait(.5); st.baa.joy(1200); await wait(1.4); st.jii.sp.head.t = 8; st.baa.sp.head.t = -8; },
  async st => {
    await st.jii.walkTo(st.cutX ? 610 : 700, 2.4);
    for (let i = 0; i < 3; i++) { st.jii.sp.armR.t = -120; st.jii.sp.lean.t = 4; await wait(.35); st.jii.sp.armR.t = 20; st.jii.sp.lean.t = 12; await wait(.18);
      sparkleBurst(st.kusa, st.cutX || 900, st.cutY || 770, 8, ["#7DB55A", "#A6CF7E", "#8B6B45"]); st.jii.sp.head.t = 10; blip(900, 500, .08, "triangle", .05); await wait(.3); }
    st.jii.sp.armR.t = 0; st.jii.sp.lean.t = 0; st.jii.joy(1100);
  },
  async st => {
    await st.baa.walkTo(1110, 2.2); st.baa.face = -1; st.baa.sp.lean.t = 14;
    st.scrub = true; st.baa.swing = 0; let ph = 0;
    st.baa.extra.push(dt => { if (!st.scrub) return; ph += dt * 7; st.baa.sp.armR.t = -40 + Math.sin(ph) * 22; st.baa.sp.armL.t = -30 - Math.sin(ph) * 22; });
  },
  async st => {
    const P = st.peach; let bt = 0; st.bobOn = true;
    TICK.add(dt => { if (!st.bobOn) return; bt += dt; P.bob = Math.sin(bt * 2.2) * 10; P.rot = Math.sin(bt * 1.6) * 5; });
    await tw(P, "x", 520, 3.2, ease.out);
    st.scrub = false; st.baa.sp.lean.t = 0; st.baa.bigSurprise(st.fx, st.baa.x, 580); blip(500, 1100, .2, "triangle", .07); st.baa.sp.head.t = -6;
    await wait(.9); st.baa.sp.armL.t = 0; st.baa.sp.armR.t = 0;
  },
  async st => {
    const P = st.peach; st.bobOn = false; let bt = 0; st.big = true;
    TICK.add(dt => { if (!st.big) return; bt += dt; P.bob = Math.sin(bt * 3.2) * 26; P.rot = Math.sin(bt * 3.2 + .8) * 9; if (Math.sin(bt * 3.2) > .97 && !st.rp) { st.rp = 1; ripple(st.water, P.x, st.rippleY || 740); } if (Math.sin(bt * 3.2) < 0) st.rp = 0; });
    await tw(P, "x", 700, 3, ease.io);
  },
  async st => {
    st.baa.bigSurprise(st.top, st.baa.x, 560); cutIn(st, st.baa, "m_cut_baa.jpg", "ズギャーーーン！", { x: Math.min(1100, Math.max(560, st.baa.x - 260)), from: 1, rot: 3, sfxRot: -10 });
    await wait(2.4); st.baa.joy(1300); await tw(st.peach, "x", 800, 1.6, ease.io); st.baa.happy = 1;
    st.baa.sp.armL.t = -28; st.baa.sp.armR.t = 28; st.baa.sp.head.t = -10; st.baa.sp.lean.t = 6; // てを まえで あわせる
  },
  async st => { await st.baa.walkTo(1180, 5.2); st.baa.joy(1200); },
  async st => {
    await st.jii.walkTo(530, 1); st.kn.setAttribute("opacity", 1); st.jii.sp.armR.t = -125; st.jii.sp.lean.t = -4; await wait(.6);
    // ためる：もも が だんだん つよく ふるえて、カメラが よる
    const C = st.cam; C.cx = 800; C.cy = 800; tw(C, "z", 1.18, 1.4, ease.io);
    st.peach.wob = .4; await wait(.5); st.peach.wob = .8; await wait(.5); st.peach.wob = 1.6; blip(300, 500, .4, "sawtooth", .03); await wait(.45); st.peach.wob = 0; // きる まえに ひとりでに われる
    // どかん
    flash(st.top, .95); C.shake = 1; popWord(st.top, 800, 560, "ぱかっ！", "#E5404F", 170); boom(); blip(1200, 300, .18, "square", .08);
    sparkleBurst(st.top, 800, 720, 22); tw(st.peach, "open", 1, .45, ease.back); st.glow.setAttribute("opacity", 1); st.ray.op = .55;
    st.jii.bigSurprise(st.top, st.jii.x, 560); st.baa.bigSurprise(st.top, st.baa.x, 560); st.kn.setAttribute("opacity", 0); st.jii.sp.armR.t = -165;
    await wait(.35); st.jii.shirimochi(1600); // おじいさんは しりもち
    wait(1.7).then(() => cutIn(st, [st.jii, st.baa], "m_cut_jiibaa.jpg", "ドドドドーン！", { x: 800, col: "#FF6B5E", sfxRot: 6, hold: 2.1 }));
    await tw(C, "z", 1, .9, ease.io); tw(st.ray, "op", .25, 1);
  },
  async st => {
    const B = st.baby, C = st.cam; C.cx = 800; C.cy = 760;
    tw(st.ray, "op", .9, .4); tw(C, "z", 1.4, .5, ease.out); await wait(.35);
    flash(st.top, .55); C.shake = .7; tw(B, "s", 1.3, .55, ease.back); chime(); sparkleBurst(st.top, 800, 640, 26, ["#FFE27A", "#FFFFFF", "#FFB3C1", "#9AD3E6"]);
    await wait(.3); popWord(st.top, 800, 540, "おぎゃあ！", "#E5655A", 150);
    let cry = 0; st.cry = true; B.extra.push(dt => { if (!st.cry) { B.talk = 0; return; } cry += dt; B.talk = .5 + .5 * Math.sin(cry * 12); });
    B.sp.armL.t = 130; B.sp.armR.t = -130; B.hop(1.2);
    await wait(.5); st.jii.bigSurprise(st.top, st.jii.x, 560); await wait(.15); st.baa.bigSurprise(st.top, st.baa.x, 560); C.shake = .5;
    await tw(C, "z", 1, 1.1, ease.io); tw(B, "s", 1.1, .6);
    await wait(.4); st.jii.joy(1800); st.baa.joy(1800); sparkleBurst(st.top, 800, 600, 14); tw(st.ray, "op", .3, 1.2);
    await wait(1.4); st.cry = false; B.sp.armL.t = 60; B.sp.armR.t = -60;
  },
  async st => {
    const B = st.baby; B.happy = 1; st.jii.walkTo(540, 1); await st.baa.walkTo(1060, 1); st.baa.face = -1; st.jii.face = 1;
    st.jii.happy = 1; st.baa.happy = 1; st.jii.sp.head.t = 10; st.baa.sp.head.t = -10;
    meimei(st.fx, ...(st.meimei || [])); hearts(st.fx);
  },
];
function meimei(g, mx = 1270, my = 520, ms = 1) { // かべに はる「めいめい」の かみ
  const k = el("g", {}, g); el("rect", { x: -90, y: -170, width: 180, height: 400, fill: "#FFFDF6", ...SK(4) }, k);
  el("rect", { x: -102, y: -182, width: 204, height: 16, rx: 6, fill: "#9C6B45", ...SK(3) }, k);
  const t = (y, s, txt, col = "#3B2E2A") => [...txt].forEach((ch, i) => { const e = el("text", { x: 0, y: y + i * s * 1.05, "text-anchor": "middle", "font-size": s, "font-family": "Zen Maru Gothic, sans-serif", "font-weight": 900, fill: col }, k); e.textContent = ch; }); // たてがき（1もじずつ）
  t(-128, 26, "めいめい", "#C9454F"); t(14, 44, "ももたろう");
  let u = 0; TICK.add(dt => { u = Math.min(1, u + dt * 1.6); k.setAttribute("transform", `translate(${mx} ${my}) scale(${ms} ${(ms * ease.back(u)).toFixed(3)})`); if (u >= 1) return false; });
}
function hearts(g) { // さくらの はなびら が まう
  for (let i = 0; i < 18; i++) {
    const c = el("path", { d: "M0 0 Q-12 -14 0 -22 Q12 -14 0 0 Z", fill: i % 3 ? "#FFC2CF" : "#FF9EB3", ...SK(2) }, g);
    let x = 300 + Math.random() * 1000, y = -40 - Math.random() * 500, v = 60 + Math.random() * 60, ph = Math.random() * 6;
    TICK.add(dt => { y += v * dt; ph += dt * 2; if (y > 1100) { y = -40; } c.setAttribute("transform", `translate(${(x + Math.sin(ph) * 40).toFixed(1)} ${y.toFixed(1)}) rotate(${(ph * 40).toFixed(1)})`); });
  }
}
