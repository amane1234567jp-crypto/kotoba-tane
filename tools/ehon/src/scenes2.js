/* ================= 場面（ももたろう あと） ================= */
function bgVillage(g, night) { // むら（ひる／よる）
  if (night) { sky(g, "skyN", "#1E2850", "#4A4F80"); moonNight(g, 1300, 230); for (let i = 0; i < 26; i++) el("circle", { cx: (i * 263) % 1600, cy: 60 + (i * 97) % 380, r: 2 + (i % 3), fill: "#FFF6C8", opacity: .8 }, g); }
  else { sky(g, "skyA2"); driftClouds(g, [[200, 190, 1, 14], [900, 140, .8, 10], [1400, 240, .7, 18]]); birds(g); }
  mountains(g, [[560, 220, night ? "#3C4670" : "#C3D4C0", 1], [640, 160, night ? "#323B60" : "#A9C49E", 4]]);
  el("path", { d: "M-60 700 Q400 640 800 690 Q1200 650 1660 700 L1660 1100 L-60 1100 Z", fill: night ? "#2F4A3A" : "#A6CF7E", ...SK(5) }, g);
  roundTree(g, 230, 760, 1.15, night ? ["#3E6648", "#355A3F", "#4A7352"] : undefined); pine(g, 1430, 740, 1.1);
  const h = house(g, 960, 720, .95); if (night) h.setAttribute("opacity", .75);
  el("path", { d: "M900 742 Q860 820 700 900 Q600 960 560 1100 L760 1100 Q800 980 900 900 Q960 850 1020 742 Z", fill: night ? "#7A6E5A" : "#EAD2A3", ...SK(4) }, g);
  [[120, 900], [380, 880], [1260, 900], [1500, 880], [460, 980], [1140, 990]].forEach(([x, y], i) => tuft(g, x, y, 1.1 + (i % 2) * .3, night ? "#3F6A4A" : undefined));
  if (night) el("rect", { x: -100, y: -100, width: 1800, height: 1200, fill: "#1A2048", opacity: .25 }, g);
}
const SCENES2 = {
  sato2(g) {
    bgVillage(g, false); flower(g, 300, 950, "#FFB3C1"); flower(g, 1330, 960, "#FFFFFF");
    const jii = makeJii(), baa = makeBaa(), momo = makeMomo(); [jii, baa, momo].forEach(c => g.appendChild(c.root));
    place2(jii, 420, 880, 1.2, 1); place2(baa, 1160, 890, 1.2, -1); place2(momo, 790, 900, 1.25, 1); momo.setGear(false); // まだ ふだんぎ
    return { jii, baa, momo, fx: el("g", {}, g), cam: camera(g) };
  },
  yoru(g) {
    bgVillage(g, true);
    const sack = () => { const s = el("g"); el("path", { d: "M-50 -10 Q-70 -90 0 -96 Q70 -90 50 -10 Q30 10 0 10 Q-30 10 -50 -10 Z", fill: "#C9A877", ...SK(5) }, s); el("ellipse", { cx: -10, cy: -100, rx: 16, ry: 9, fill: "#F2C64E", ...SK(3) }, s); el("ellipse", { cx: 16, cy: -94, rx: 14, ry: 8, fill: "#F2C64E", ...SK(3) }, s); return s; };
    const a = makeOni("#E3584A"), b = makeOni("#5B8DD6"); [a, b].forEach((o, i) => { g.appendChild(o.root); const s = sack(); s.setAttribute("transform", "translate(-70 -150) rotate(-14)"); o.body.insertBefore(s, o.body.firstChild); place2(o, -260 - i * 300, 900 + i * 20, .95, 1); o.walkSpd = 12; });
    return { a, b, fx: el("g", {}, g), cam: camera(g) };
  },
  ie2(g) {
    el("rect", { x: -100, y: -100, width: 1800, height: 1200, fill: "#E9D8B4" }, g);
    el("rect", { x: -100, y: -100, width: 1800, height: 140, fill: "#8A6343" }, g);
    [140, 560, 1040, 1460].forEach(x => el("rect", { x: x - 22, y: 30, width: 44, height: 700, fill: "#9A6E48", ...SK(4) }, g));
    const sh = el("g", {}, g); el("rect", { x: 600, y: 150, width: 400, height: 480, fill: "#FBF6E6", ...SK(5) }, sh);
    for (let i = 1; i < 4; i++) el("path", { d: `M${600 + i * 100} 150 V630`, stroke: "#C9AE84", "stroke-width": 5 }, sh);
    for (let i = 1; i < 6; i++) el("path", { d: `M600 ${150 + i * 80} H1000`, stroke: "#C9AE84", "stroke-width": 5 }, sh);
    el("path", { d: "M-100 730 L1700 730 L1700 1100 L-100 1100 Z", fill: "#D6D49A", ...SK(5) }, g); el("path", { d: "M-100 730 H1700", stroke: "#6E5A3A", "stroke-width": 14 }, g);
    el("rect", { x: 640, y: 800, width: 320, height: 40, rx: 8, fill: "#9A6E48", ...SK(5) }, g); el("rect", { x: 670, y: 836, width: 30, height: 60, fill: "#7A5230", ...SK(4) }, g); el("rect", { x: 900, y: 836, width: 30, height: 60, fill: "#7A5230", ...SK(4) }, g); // ちゃぶだい
    const plate = dangoPlate(g, 800, 796);
    const baa = makeBaa(), momo = makeMomo(); [baa, momo].forEach(c => g.appendChild(c.root));
    place2(baa, 1080, 930, 1.25, -1); place2(momo, 500, 940, 1.25, 1); momo.setGear(false);
    const bag = dangoBag(el("g", { opacity: 0 }, g)); bag.parentNode.setAttribute("transform", "translate(1020 760)");
    return { baa, momo, plate, bag: bag.parentNode, fx: el("g", {}, g) };
  },
  michi2(g) {
    sky(g, "skyM2", "#BFE1EE", "#FBF3DD"); driftClouds(g, [[300, 170, .9, 12], [1100, 220, .8, 16]]); birds(g);
    mountains(g, [[560, 200, "#C3D4C0", 3], [640, 150, "#A9C49E", 6]]);
    el("path", { d: "M-60 720 Q600 680 1000 700 Q1300 710 1660 690 L1660 1100 L-60 1100 Z", fill: "#A6CF7E", ...SK(5) }, g);
    el("path", { d: "M-60 900 Q600 860 1660 880 L1660 1010 Q600 980 -60 1020 Z", fill: "#EAD2A3", ...SK(4) }, g); // よこの みち
    const tree = roundTree(g, 1240, 760, 1.3); pine(g, 120, 740, 1.0);
    [[300, 1040], [900, 1050], [1500, 1040], [600, 840], [1050, 840]].forEach(([x, y]) => tuft(g, x, y, 1.2));
    const mid = el("g", {}, g);
    const momo = makeMomo(); mid.appendChild(momo.root); momo.bag.setAttribute("opacity", 1);
    const nb = nobori(el("g", { transform: "translate(-44 -110) rotate(-6)" })); momo.body.insertBefore(nb.parentNode, momo.body.firstChild);
    place2(momo, -200, 960, 1.15, 1);
    const inu = makeInu(), saru = makeSaru(), kiji = makeKiji(); [inu, saru, kiji].forEach(c => mid.appendChild(c.root));
    place2(inu, 1900, 960, 1.05, -1); place2(saru, 1240, 300, 1.0, -1); place2(kiji, 1900, 300, 1.0, -1);
    saru.root.setAttribute("opacity", 0); kiji.root.setAttribute("opacity", 0);
    return { momo, inu, saru, kiji, fx: el("g", {}, g) };
  },
  umi(g) {
    sky(g, "skyU", "#AEDDF0", "#F8F0DA"); driftClouds(g, [[200, 160, .9, 20], [800, 220, .7, 14], [1400, 140, .8, 18]]); birds(g);
    const isl = island(g, 1380, 600, .7);
    sea(g, 580);
    const ride = el("g", {}, g), bt = boat(el("g", {}, ride));
    const momo = makeMomo(), inu = makeInu(), saru = makeSaru(), kiji = makeKiji();
    momo.bag.setAttribute("opacity", 1);
    [[saru, -170, -40, .75, 1], [inu, -60, -40, .7, 1], [momo, 150, -40, .85, 1]].forEach(([c, x, y, s, f]) => { bt.insertBefore(c.root, bt.hull); place2(c, x, y, s, f); }); // ほ の まえ・ふねの なか
    bt.parentNode.appendChild(kiji.root); place2(kiji, 120, -320, .8, 1); kiji.flap = 1;
    const st2 = { x: 380, y: 830 }; TICK.add(() => { const t = now(); ride.setAttribute("transform", `translate(${st2.x.toFixed(1)} ${(st2.y + Math.sin(t * 2) * 10).toFixed(1)}) rotate(${(Math.sin(t * 1.6) * 3).toFixed(2)})`); });
    // まえの なみ（ふねの したを かくす）
    const fw = el("path", { fill: "#5BA3CC", ...SK(5) }, g); TICK.add(() => { const t = now(); let d = "M-100 1100 L-100 880"; for (let x = -100; x <= 1700; x += 100) d += ` Q${x + 50} ${880 + Math.sin(t * 2 + x * .02) * 14 - 16} ${x + 100} ${880 + Math.sin(t * 2 + (x + 100) * .02) * 10}`; d += " L1700 1100 Z"; fw.setAttribute("d", d); });
    return { momo, inu, saru, kiji, ride: st2, fx: el("g", {}, g) };
  },
  shima(g) {
    sky(g, "skyS", "#8C7FA8", "#E9C9B0");
    el("rect", { x: -100, y: 760, width: 1800, height: 400, fill: "#6E6470" }, g);
    const gate = el("g", { transform: "translate(800 760)" }, g); // おにがしまの もん（おおきく）
    el("path", { d: "M-420 0 L-420 -380 Q0 -470 420 -380 L420 0 Z", fill: "#4A4150", ...SK(6) }, gate);
    el("path", { d: "M-230 0 L-230 -260 Q0 -330 230 -260 L230 0 Z", fill: "#2A2430", ...SK(6) }, gate);
    el("path", { d: "M-470 -380 H470 M-440 -420 H440", stroke: "#B8453E", "stroke-width": 26, "stroke-linecap": "round" }, gate);
    [-300, 300].forEach(x => el("path", { d: `M${x - 40} -470 L${x} -560 L${x + 40} -470 Z`, fill: "#F7E7B0", ...SK(5) }, gate));
    [[150, 860], [1450, 870], [380, 960], [1250, 980]].forEach(([x, y]) => rock(g, x, y, 1.4, "#8A808C"));
    const a = makeOni("#E3584A"), b = makeOni("#5B8DD6"); [a, b].forEach(o => g.appendChild(o.root));
    place2(a, 980, 900, 1.05, -1); place2(b, 1250, 900, .95, -1);
    kanabou(el("g", { transform: `translate(${a.armR.hx} ${a.armR.hy})` }, a.armR.hand)); kanabou(el("g", { transform: `translate(${b.armR.hx} ${b.armR.hy})` }, b.armR.hand));
    const momo = makeMomo(), inu = makeInu(), saru = makeSaru(), kiji = makeKiji(); momo.bag.setAttribute("opacity", 1);
    [momo, inu, saru, kiji].forEach(c => g.appendChild(c.root));
    place2(momo, 460, 930, 1.15, 1); place2(inu, 260, 960, .95, 1); place2(saru, 610, 960, .95, 1); place2(kiji, 380, 560, .9, 1); kiji.flap = 1;
    return { a, b, momo, inu, saru, kiji, fx: el("g", {}, g), top: el("g", {}, g), cam: camera(g) };
  },
  kaeri(g) {
    bgVillage(g, false);
    const jii = makeJii(), baa = makeBaa(); [jii, baa].forEach(c => g.appendChild(c.root)); place2(jii, 1120, 880, 1.15, -1); place2(baa, 1300, 890, 1.15, -1);
    const train = el("g", {}, g); const cr = cart(train); treasure(el("g", { transform: "translate(-10 -60) scale(.9)" }, cr));
    const momo = makeMomo(), inu = makeInu(), saru = makeSaru(), kiji = makeKiji(); momo.bag.setAttribute("opacity", 1);
    [inu, saru, momo].forEach(c => train.appendChild(c.root)); place2(momo, 250, 0, 1.0, 1); place2(saru, -170, -10, .85, 1); place2(inu, -310, 0, .85, 1);
    g.appendChild(kiji.root); place2(kiji, 300, 520, .85, 1); kiji.flap = 1;
    momo.sp.armL.t = -60; momo.sp.armR.t = -60; momo.swing = 0; saru.sp.armL.t = -70; saru.sp.armR.t = -70; saru.swing = 0;
    const tr = { x: -500 }; TICK.add(() => { train.setAttribute("transform", `translate(${tr.x.toFixed(1)} 900)`); cr.wheels.forEach(w => w.w.setAttribute("transform", `translate(${w.x} -16) rotate(${(tr.x * 1.6).toFixed(0)})`)); kiji.x = tr.x + 760; kiji.y = 520 + Math.sin(now() * 3) * 16; });
    return { jii, baa, momo, inu, saru, kiji, tr, parts: [momo, inu, saru], fx: el("g", {}, g), top: el("g", {}, g) };
  },
};

const ACTS2 = [
  async st => { // すくすく おおきく
    const M = st.momo; M.s = .55; M.happy = 1;
    for (const s of [.75, 1.0, 1.25]) { await wait(.6); tw(M, "s", s, .35, ease.back); M.hop(.6); sparkleBurst(st.fx, M.x, 900 - 200 * s, 8); blip(400 + s * 300, 800 + s * 300, .15, "triangle", .06); }
    await wait(.3); st.jii.joy(1400); st.baa.joy(1400); M.happy = 0;
  },
  async st => { // おにが たからを とって いく（よる）
    cutIn(st, [st.a, st.b], "m_cut_oni.jpg", "ゴゴゴゴゴ…", { x: 800, col: "#C9A2FF", rot: -3, hold: 2.6 });
    await wait(.8); st.a.walking = 1; st.b.walking = 1; tw(st.a, "x", 1900, 4.2, ease.lin); await wait(1.2);
    popWord(st.fx, 800, 560, "ドスドス", "#E5655A", 90); st.cam.shake = .4; await tw(st.b, "x", 1800, 4.0, ease.lin);
  },
  async st => { // ぼくが いきます！
    const M = st.momo; await wait(.3); M.sp.armR.t = -160; M.hop(1.2); M.happy = 1; st.cam.shake = .25; popWord(st.fx, M.x, 440, "！", "#E5404F", 120);
    await wait(.5); st.jii.bigSurprise(st.fx, st.jii.x, 560); st.baa.bigSurprise(st.fx, st.baa.x, 560);
    await wait(1.6); st.jii.sp.head.t = 8; st.baa.sp.head.t = -8; st.jii.sp.armL.t = 0; st.jii.sp.armR.t = 0; st.baa.sp.armL.t = 0; st.baa.sp.armR.t = 0; await wait(.4); st.jii.hop(.4); st.baa.hop(.4);
  },
  async st => { // きびだんご
    const B = st.baa, M = st.momo; B.sp.lean.t = 14; let ph = 0; st.mk = true; B.swing = 0;
    B.extra.push(dt => { if (!st.mk) return; ph += dt * 8; B.sp.armR.t = -50 + Math.sin(ph) * 18; B.sp.armL.t = -40 - Math.sin(ph) * 18; }); // だんごを まるめる
    await wait(1.8); st.mk = false; B.sp.lean.t = 0; B.sp.armL.t = 0; B.sp.armR.t = 0;
    st.bag.setAttribute("opacity", 1); await M.walkTo(700, 1.1); M.face = 1;
    let t = 0; const bag = st.bag; await new Promise(r => TICK.add(dt => { t += dt; const k = Math.min(1, t / .6); bag.setAttribute("transform", `translate(${(1020 - 300 * k).toFixed(1)} ${(760 - Math.sin(k * Math.PI) * 120).toFixed(1)})`); if (k >= 1) { r(); return false; } }));
    bag.setAttribute("opacity", 0); M.bag.setAttribute("opacity", 1); M.joy(1400); chime(); sparkleBurst(st.fx, 720, 820, 10);
    await wait(.6); M.setGear(true); sparkleBurst(st.fx, 700, 700, 14); blip(600, 1200, .2, "triangle", .06); // たびの したく（はちまき・じんばおり）
  },
  async st => { // いってきます（たびだち）：おじいさん・おばあさんが てを ふって みおくる
    const M = st.momo, J = st.jii, B = st.baa; M.setGear(true); M.bag.setAttribute("opacity", 1); M.face = 1;
    M.sp.armR.t = -150; M.hop(.6); M.happy = 1; await wait(.7); M.sp.armR.t = 0;
    J.face = 1; B.face = 1; J.happy = 1; B.happy = 1; st.bye = true; let ph = 0;
    J.extra.push(dt => { if (!st.bye) return; ph += dt; J.sp.armR.t = -140 + Math.sin(ph * 8) * 28; B.sp.armR.t = -140 + Math.sin(ph * 8 + 1.5) * 28; }); // バイバイ
    M.walkSpd = 9; await M.walkTo(1850, 3.8);
  },
  async st => { // いぬが はしって くる
    const M = st.momo, I = st.inu; await M.walkTo(520, 2); M.face = 1;
    I.walkSpd = 16; await I.walkTo(860, 1); I.face = -1; I.hop(.6); I.wag = 2;
    popWord(st.fx, 900, 560, "ワン ワン！", "#E5655A", 90); blip(500, 900, .12, "square", .05); await wait(.25); blip(520, 950, .12, "square", .05);
    await wait(.4); M.sp.head.t = 8; M.happy = 1;
  },
  async st => { // 「きびだんごを ひとつ ください」
    const M = st.momo, I = st.inu; I.face = -1; M.face = 1; I.sp.lean.t = 0; I.hop(.4); I.wag = 1;
    for (let i = 0; i < 4; i++) { I.talk = 1; await wait(.18); I.talk = 0; await wait(.12); }
    await wait(.3); M.sp.head.t = -6;
  },
  async st => { // きびだんごを もらって なかまに
    const M = st.momo, I = st.inu; M.sp.armR.t = -70; const d = dango(st.fx, 0, 0); let t = 0; const tx = I.x - 40;
    await new Promise(r => TICK.add(dt => { t += dt; const k = Math.min(1, t / .6); d.setAttribute("transform", `translate(${(560 + (tx - 560) * k).toFixed(1)} ${(800 - Math.sin(k * Math.PI) * 140).toFixed(1)})`); if (k >= 1) { r(); return false; } }));
    d.remove(); M.sp.armR.t = 0; I.joy(1400); I.wag = 2.2; blip(700, 1300, .2, "triangle", .07);
    await wait(.9); chime(); popWord(st.fx, 700, 560, "なかま！", "#E5655A", 96); sparkleBurst(st.fx, 700, 760, 14);
    await I.walkTo(690, .8); I.face = 1; M.joy(1400);
  },
  async st => { // さると きじ
    const S = st.saru, K = st.kiji, M = st.momo, I = st.inu; M.walkTo(380, .8).then(() => M.face = 1);
    S.root.setAttribute("opacity", 1); S.y = 300; tw(S, "y", 960, .7, ease.out).then(() => { S.hop(.8); blip(300, 600, .15, "triangle", .07); }); S.x = 1050;
    await wait(.9); K.root.setAttribute("opacity", 1); K.flap = 1; K.x = 1800; K.y = 380; tw(K, "x", 1220, 1.2, ease.out); await tw(K, "y", 820, 1.2, ease.out); K.flap = 0;
    for (const c of [S, K]) { const d = dango(st.fx, 0, 0); let t = 0; const tx = c.x, ty = c === K ? 700 : 760;
      await new Promise(r => TICK.add(dt => { t += dt; const k = Math.min(1, t / .5); d.setAttribute("transform", `translate(${(560 + (tx - 560) * k).toFixed(1)} ${(800 + (ty - 800) * k - Math.sin(k * Math.PI) * 140).toFixed(1)})`); if (k >= 1) { r(); return false; } }));
      d.remove(); c.joy(1200); blip(700, 1300, .2, "triangle", .07); }
    // ならんで「なかま」
    I.walkTo(600, .8); S.walkTo(800, .7); K.flap = 1; tw(K, "x", 990, .7); await tw(K, "y", 930, .7); K.flap = 0; // よこに ならぶ
    [M, I, S, K].forEach(c => { c.face = 1; c.joy(1800); }); chime(); sparkleBurst(st.fx, 800, 700, 16);
    cutIn(st, [M, I, S, K], "m_cut_otomo.jpg", "ジャジャーン！", { x: 800, col: "#7FE07A", from: 1, rot: 2, sound: false, hold: 2.4 });
  },
  async st => { await tw(st.ride, "x", 860, 5, ease.io); },
  async st => { // たたかい（けむりで）
    const C = st.cam; C.cx = 800; C.cy = 860;
    st.momo.sp.armR.t = -150; st.a.sp.armR.t = -140; st.b.sp.armR.t = -140; st.inu.hop(.6); st.saru.hop(.6); await wait(.5);
    [st.momo, st.inu, st.saru, st.kiji].forEach(c => tw(c, "x", 760, .35, ease.in || ease.io)); tw(st.a, "x", 860, .35); tw(st.b, "x", 900, .35); await wait(.3);
    [st.momo, st.inu, st.saru, st.kiji, st.a, st.b].forEach(c => c.root.setAttribute("opacity", 0));
    flash(st.top, .7); C.shake = 1; tw(C, "z", 1.15, .4, ease.out); boom();
    st.cloud = fightCloud(st.top, 820, 760);
    const words = [["えい！", 520, 480, "#E5655A"], ["やあ！", 1100, 520, "#5B8DD6"], ["えい！", 700, 400, "#E5655A"], ["やあ！", 980, 430, "#5B8DD6"]];
    for (const [w, x, y, c] of words) { popWord(st.top, x, y, w, c, 110); C.shake = .6; blip(200, 900, .12, "square", .05); await wait(.6); }
  },
  async st => { // まいった（おにが あやまる）
    const C = st.cam; if (st.cloud) st.cloud.remove(); flash(st.top, .5); tw(C, "z", 1, .6);
    [st.momo, st.inu, st.saru, st.kiji, st.a, st.b].forEach(c => c.root.setAttribute("opacity", 1));
    st.momo.x = 520; st.inu.x = 330; st.saru.x = 680; st.kiji.x = 420; st.kiji.flap = 0; st.kiji.y = 560;
    st.a.x = 1000; st.b.x = 1260;
    [st.a, st.b].forEach(o => { o.sad(1); o.sp.lean.t = 8; o.sp.jump.t = 34; o.sp.armL.t = -30; o.sp.armR.t = 30; o.sp.head.t = 16; o.sp.legL.t = -20; o.sp.legR.t = 20; o.hop(.4); }); // すわりこんで あたまを さげる
    st.a.armR.hand.querySelector("g") && st.a.armR.hand.querySelector("g").setAttribute("opacity", 0); st.b.armR.hand.querySelector("g") && st.b.armR.hand.querySelector("g").setAttribute("opacity", 0);
    cutIn(st, [st.a, st.b], "m_cut_onicry.jpg", "ははーーっ！", { x: 1040, col: "#7FD3FF", from: 1, rot: 3, sfxRot: -6, hold: 2.2, sound: false });
    wait(2.4).then(() => popWord(st.top, 1130, 520, "まいった！", "#5B8DD6", 90));
    st.momo.sp.armR.t = 0; st.momo.sp.armL.t = 40; st.momo.happy = 1;
    let t = 0; st.a.extra.push(dt => { t += dt; st.a.talk = t < 2.4 ? .5 + .5 * Math.sin(t * 13) : 0; st.b.talk = st.a.talk; });
    await wait(1.2); [st.inu, st.saru, st.kiji].forEach(c => c.joy(1500)); st.kiji.flap = 1; await wait(1.2); st.kiji.flap = 0;
  },
  async st => { // かえる・めでたし
    st.parts.forEach(c => c.walking = 1); st.kiji.flap = 1;
    await tw(st.tr, "x", 640, 3.6, ease.out); st.parts.forEach(c => c.walking = 0);
    st.jii.joy(1800); st.baa.joy(1800); st.momo.happy = 1; chime(); sparkleBurst(st.fx, 700, 640, 18);
    await wait(.8); popWord(st.top, 800, 470, "めでたし めでたし", "#E5655A", 96, true); hearts(st.fx);
  },
];
