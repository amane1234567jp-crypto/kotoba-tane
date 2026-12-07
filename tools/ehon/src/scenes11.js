/* ================= 場面（ちいさな きかんしゃ） ================= */
function egBack(g, id, hill = "#8CC266") { sky(g, id, "#9FD3EE", "#FBF3DD"); driftClouds(g, [[300, 300, 1, 10], [1100, 260, .8, 14]]); mountains(g, [[740, 160, "#B8D4C8", 1], [800, 110, "#9CC49A", 3]]);
  el("path", { d: "M-100 860 Q800 820 1700 860 L1700 1100 L-100 1100 Z", fill: hill, ...SK(5) }, g); }
function bigMountain(g, x = 1150) { const k = el("g", {}, g); el("path", { d: `M${x - 560} 900 L${x - 120} 260 Q${x} 200 ${x + 120} 260 L${x + 620} 900 Z`, fill: "#7FA86A", ...SK(6) }, k);
  el("path", { d: `M${x - 150} 300 Q${x} 230 ${x + 150} 300 L${x + 90} 340 L${x + 30} 310 L${x - 40} 345 L${x - 100} 320 Z`, fill: "#F4F1EA", ...SK(4) }, k);
  el("path", { d: `M${x - 500} 880 L${x - 60} 300`, ...NOF, stroke: "#5A4A44", "stroke-width": 8, "stroke-dasharray": "22 14" }, k); return k; }
const SCENES11 = {
  eg_run(g0) { const g = el("g", {}, g0); egBack(g, "skyEg1"); [[150, 860], [1450, 870]].forEach(([x, y]) => roundTree(g, x, y, 1));
    const far = el("g", {}, g); const town = el("g", { transform: "translate(1150 690) scale(.5)" }, far); [[-80, "#E5655A"], [0, "#F2C64E"], [80, "#7EC4E8"]].forEach(([x, c]) => { el("rect", { x: x - 34, y: -80, width: 68, height: 80, fill: "#F4F1EA", ...SK(4) }, town); el("path", { d: `M${x - 44} -80 L${x} -130 L${x + 44} -80 Z`, fill: c, ...SK(4) }, town); });
    rails(g, -200, 1800, 920); const eng = makeEngine({ col: "#6E6E7A", faceCol: "#DCD8D0" }); const T = toyTrain(g, eng, ["toys", "food"]); T.x = -300; T.y = 920; T.s = .78;
    [[400, 1010], [1200, 1015]].forEach(([x, y]) => tuft(g, x, y, 1.2)); return { T, eng, town, fx: el("g", {}, g0), top: el("g", {}, g0), cam: camera(g) }; },
  eg_stop(g0) { const g = el("g", {}, g0); egBack(g, "skyEg2"); bigMountain(g); roundTree(g, 120, 860, 1.1);
    rails(g, -200, 1800, 730, "#8A6A4E"); const back = el("g", {}, g); rails(g, -200, 1800, 940);
    const eng = makeEngine({ col: "#6E6E7A", faceCol: "#DCD8D0" }); const T = toyTrain(g, eng, ["toys", "food"]); T.x = 700; T.y = 940; T.s = .7; eng.mood = "sad"; eng.puff = 0;
    const vis = { shiny: makeEngine({ col: "#C9353E", gold: 1, faceCol: "#F4EEDF" }), freight: makeEngine({ col: "#3B3B46", cargo: 1, long: 1.15, faceCol: "#D6D2CC" }), old: makeEngine({ col: "#8A6A54", rust: 1, tired: 1, faceCol: "#D9CFC0", smokeCol: "#C9C4BC" }), blue: makeEngine({ col: "#4E86C9" }) };
    Object.values(vis).forEach(e => { back.appendChild(e.root); e.x = 2000; e.y = 730; e.s = .5; e.dir = -1; }); vis.blue.s = .48; vis.blue.y = 940; g.appendChild(vis.blue.root);
    vis.shiny.mood = "smug"; vis.freight.mood = "angry"; vis.old.mood = "sleepy";
    return { T, eng, ...vis, fx: el("g", {}, g0), top: el("g", {}, g0), cam: camera(g) }; },
  eg_climb(g0) { const g = el("g", {}, g0); sky(g, "skyEg3", "#8FC6E6", "#FBEBD0"); driftClouds(g, [[300, 200, .9, 12], [1200, 160, .8, 9]]); mountains(g, [[640, 180, "#B8C8D8", 2]]);
    el("path", { d: "M-200 1100 L-200 1060 L1800 360 L1800 1100 Z", fill: "#7FA86A", ...SK(6) }, g); const sl = el("g", { transform: "translate(800 710) rotate(-19.3)" }, g); rails(sl, -1200, 1200, 0);
    [[200, 1020], [1400, 610], [900, 790]].forEach(([x, y]) => pine(g, x, y - 20, .8));
    const tr = el("g", { transform: "translate(800 710) rotate(-19.3)" }, g); const eng = makeEngine({ col: "#4E86C9" }); const T = toyTrain(tr, eng, ["toys", "food"]); T.x = -700; T.y = 0; T.s = .62; eng.mood = "effort";
    return { T, eng, fx: el("g", {}, g0), top: el("g", {}, g0), cam: camera(g) }; },
  eg_top(g0) { const g = el("g", {}, g0); sky(g, "skyEg4", "#F7C27A", "#FFF1D0"); const rayG = el("g", {}, g); const sun = el("circle", { cx: 800, cy: 520, r: 120, fill: "#FFE27A", ...SK(5) }, g);
    mountains(g, [[780, 200, "#C9B8D8", 4], [840, 120, "#B5A8C8", 6]]); el("path", { d: "M-200 1100 L-200 980 Q300 900 800 860 Q1300 900 1800 980 L1800 1100 Z", fill: "#7FA86A", ...SK(6) }, g); rails(g, -200, 1800, 870);
    const eng = makeEngine({ col: "#4E86C9" }); const T = toyTrain(g, eng, ["toys", "food"]); T.x = 300; T.y = 872; T.s = .66; eng.mood = "effort";
    return { T, eng, sun, ray: rays(rayG, 800, 520), fx: el("g", {}, g0), top: el("g", {}, g0), cam: camera(g) }; },
  eg_town(g0) { const g = el("g", {}, g0); sky(g, "skyEg5", "#9FD3EE", "#FDF0DA"); driftClouds(g, [[400, 260, 1, 8]]);
    el("path", { d: "M-200 760 Q400 600 900 700 L900 1100 L-200 1100 Z", fill: "#8CC266", ...SK(5) }, g);
    const town = el("g", {}, g); [[1000, "#E5655A"], [1180, "#F2C64E"], [1360, "#7EC4E8"], [1530, "#B48EE0"]].forEach(([x, c]) => { el("rect", { x: x - 70, y: 580, width: 140, height: 210, fill: "#F4F1EA", ...SK(5) }, town); el("path", { d: `M${x - 90} 580 L${x} 480 L${x + 90} 580 Z`, fill: c, ...SK(5) }, town); el("rect", { x: x - 22, y: 700, width: 44, height: 90, fill: "#8A6A44", ...SK(4) }, town); });
    el("path", { d: "M-200 1100 L-200 900 Q800 860 1800 900 L1800 1100 Z", fill: "#A8D27A", ...SK(5) }, g); rails(g, -200, 1800, 930);
    const eng = makeEngine({ col: "#4E86C9" }); const T = toyTrain(g, eng, ["toys", "food"]); T.x = -600; T.y = 930; T.s = .6;
    const kidsG = el("g", {}, g); const kids = [[1100, () => makeLadyE({ hair: "#7A5232", dress: "#F29A3E" })], [1260, () => makeTown(1, "#3B2E2A")], [1420, () => makeLadyE({ hair: "#E8C25E", dress: "#8FB8E0" })], [1560, () => makeTown(2, "#B07A4A")]].map(([x, mk]) => pup(kidsG, mk, x, 1010, .55, -1));
    return { T, eng, kids, fx: el("g", {}, g0), top: el("g", {}, g0), cam: camera(g) }; },
};
const toysOf = st => st.T.cars[0];
const ACTS_E = [
  async st => { const T = st.T; T.eng.v = 2; await tw(T, "x", 900, 3.4, ease.out); T.eng.v = .3; popWord(st.top, 800, 450, "ぽっぽ、しゅっしゅ！", "#3E6E9A", 90); toysOf(st).hop = 1; },
  async st => { const T = st.T; T.x = 900; T.eng.v = .3; const C = st.cam; C.cx = 560; C.cy = 780; await tw(C, "z", 1.7, 1.2); toysOf(st).hop = 1.4; sparkleBurst(st.fx, 600, 700, 10); popWord(st.top, 560, 500, "ぎっしり！", "#E5655A", 80); },
  async st => { const T = st.T; T.x = 900; T.eng.v = .3; const C = st.cam; C.cx = 300; C.cy = 780; await tw(C, "z", 1.7, 1.2); sparkleBurst(st.fx, 290, 720, 12, ["#E5404F", "#F29A3E", "#FFFFFF"]); popWord(st.top, 300, 500, "つやつや", "#F29A3E", 80); },
  async st => { const T = st.T; T.x = 900; T.eng.v = .4; T.eng.look = 1; await wait(.4); popWord(st.top, 1150, 560, "まってるよ！", "#E5655A", 64); sparkleBurst(st.fx, 1150, 650, 10); T.eng.v = 1; await tw(T, "x", 1100, 1.6); T.eng.v = 0; },
  async st => { const C = st.cam; await wait(.3); C.shake = 1.4; boom(); popWord(st.top, 800, 450, "ガタン！", "#E5404F", 140); st.eng.mood = "o"; await wait(.8); st.eng.mood = "sad"; smokeBurst(st.fx, 880, 690, .7); },
  async st => { const C = st.cam; C.cx = 450; C.cy = 820; await tw(C, "z", 1.6, 1); toysOf(st).hop = .6; sweat(st.fx, 460, 640); popWord(st.top, 450, 520, "こしょうだ！", "#E5404F", 80); },
  async st => { st.cam.z = 1; const S = st.shiny; S.v = -2; await tw(S, "x", 700, 2.6, ease.out); S.v = 0; sparkleBurst(st.fx, 620, 660, 14, ["#FFE27A", "#FFFFFF"]); popWord(st.top, 620, 450, "ぴかぴか", "#C9353E", 80); },
  async st => { const S = st.shiny; S.x = 700; toysOf(st).hop = 1.6; popWord(st.top, 760, 700, "おねがい！", "#E5655A", 70); await wait(.6); popWord(st.top, 520, 720, "おねがい！", "#E5655A", 60); S.look = -1; },
  async st => { const S = st.shiny; S.x = 700; S.mood = "smug"; await wait(.6); popWord(st.top, 700, 450, "ふん！", "#C9353E", 90); await wait(.5); S.dir = 1; S.v = 2.4; await tw(S, "x", 2100, 2.2, ease.io); },
  async st => { const F = st.freight; st.shiny.x = 2400; F.v = -1.4; st.cam.shake = .5; await tw(F, "x", 700, 3, ease.out); F.v = 0; st.cam.shake = .6; popWord(st.top, 700, 450, "ごうごう", "#3B3B46", 90); },
  async st => { const F = st.freight; F.x = 700; F.mood = "angry"; await wait(.4); popWord(st.top, 700, 450, "おことわりだ！", "#3B3B46", 76); await wait(.8); F.dir = 1; F.v = 1.6; await tw(F, "x", 2100, 2.6, ease.io); },
  async st => { const O = st.old; st.freight.x = 2400; O.v = -.5; await tw(O, "x", 720, 5, ease.out); O.v = 0; popWord(st.top, 720, 450, "のろのろ……", "#8A6A54", 70); },
  async st => { const O = st.old; O.x = 720; O.mood = "sad"; await wait(.3); smokeBurst(st.fx, 760, 560, .5); popWord(st.top, 720, 450, "はあ〜……", "#8A6A54", 80); await wait(1); O.dir = 1; O.v = .4; await tw(O, "x", 2100, 6, ease.lin); },
  async st => { st.old.x = 2400; const C = st.cam; C.cx = 380; C.cy = 820; await tw(C, "z", 1.7, 1); for (let i = 0; i < 3; i++) { tear(st.fx, 290 + i * 90, 740); await wait(.5); } },
  async st => { st.cam.z = 1; const B = st.blue; B.x = 2100; B.y = 940; B.v = -2.6; B.dir = -1; await tw(B, "x", 1150, 2.6, ease.out); B.v = 0; B.mood = "smile"; B.bob = 0; sparkleBurst(st.fx, 1150, 800, 10, ["#7EC4E8", "#FFFFFF"]); popWord(st.top, 1150, 620, "ちょこちょこ", "#4E86C9", 70); },
  async st => { const B = st.blue; B.x = 1150; B.mood = "o"; await wait(.6); B.look = -1; popWord(st.top, 1150, 600, "ぼくが？", "#4E86C9", 70); await wait(.6); B.mood = "sad"; },
  async st => { const B = st.blue; B.x = 1150; B.mood = "effort"; await wait(.6); B.mood = "big"; B.bob = -30; await wait(.15); B.bob = 0; flash(st.top, .4); rays(st.fx, 1150, 820).op = .5; popWord(st.top, 1000, 520, "やってみよう！", "#4E86C9", 100); toysOf(st).hop = 2; chime(); },
  async st => { const T = st.T; T.eng.v = 1; await tw(T, "x", -420, 3.2, ease.io); T.eng.v = .6; popWord(st.top, 700, 450, "ぐっと！", "#4E86C9", 90); st.cam.shake = .4; },
  async st => { const T = st.T, C = st.cam; T.x = -420; T.eng.v = .8; C.cx = 800; C.cy = 700; await tw(C, "z", 1.2, 1.4); await tw(T, "x", -250, 3, ease.lin); T.eng.sweat = 1; popWord(st.top, 1200, 450, "けわしい……", "#5A4A44", 70); },
  async st => { const T = st.T; T.x = -250; T.eng.v = .7; T.eng.sweat = 1; const words = [[500, 760], [800, 640], [1100, 520]]; for (const [x, y] of words) { popWord(st.top, x, y, "できると おもう", "#4E86C9", 64); st.cam.shake = .25; await tw(T, "x", T.x + 70, 1.1, ease.lin); } },
  async st => { const T = st.T; T.x = -40; T.eng.v = .45; T.eng.sweat = 1; T.eng.puff = 1.6; await tw(T, "x", 60, 4, ease.lin); popWord(st.top, 1100, 450, "ゆっくり……", "#4E86C9", 64); },
  async st => { const T = st.T, C = st.cam; T.x = 60; T.eng.v = .9; T.eng.sweat = 1; C.cx = 950; C.cy = 600; await tw(C, "z", 1.3, 1); popWord(st.top, 1000, 450, "あと ひといき！", "#E5404F", 84); C.shake = .5; await tw(T, "x", 180, 2.4, ease.lin); },
  async st => { // てっぺん！（山場）
    const T = st.T, C = st.cam; T.eng.v = 1; await tw(T, "x", 740, 1.2, ease.out); T.eng.v = .2; T.eng.mood = "big"; T.eng.sweat = 0; T.eng.bob = -40; await wait(.12); T.eng.bob = 0;
    flash(st.top, .9); chime(); st.ray.op = .9; C.shake = .8; await tw(C, "z", 1.25, .4); popWord(st.top, 800, 450, "てっぺんだ！", "#E5404F", 140, true); for (let i = 0; i < 4; i++) { sparkleBurst(st.fx, 300 + i * 340, 560 + (i % 2) * 120, 16); await wait(.25); } T.cars[0].hop = 2; },
  async st => { const T = st.T; T.eng.v = 2; T.eng.mood = "big"; await tw(T, "x", 560, 3, ease.out); T.eng.v = .3; for (let i = 0; i < 5; i++) { note(st.fx, 600 + i * 40, 620); await wait(.35); } popWord(st.top, 800, 450, "できると おもった！", "#4E86C9", 80); },
  async st => { const T = st.T; T.x = 560; T.eng.mood = "big"; T.cars[0].hop = 2; for (const k of st.kids) { k.happy = 1; k.hop(.6); await wait(.15); } sparkleBurst(st.fx, 1300, 800, 18); popWord(st.top, 1300, 460, "わーい！", "#E5655A", 110); chime(); },
  async st => { const T = st.T; T.x = 560; T.eng.mood = "smile"; st.kids.forEach(k => k.happy = 1); const C = st.cam; C.cx = 560; C.cy = 760; await tw(C, "z", 1.5, 1.6); hearts(st.fx); sparkleBurst(st.fx, 560, 640, 14); },
];
