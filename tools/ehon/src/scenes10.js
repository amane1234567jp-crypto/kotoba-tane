/* ================= 場面（ちていりょこう その6〜その10） ================= */
function bgUnderSea(g, id = "usG") { // ちていの うみ（てんじょうが ひかる）
  el("rect", { x: -200, y: -200, width: 2000, height: 1400, fill: gradL(id, [[0, "#F2E6B8"], [.5, "#C9D8C2"], [1, "#9CB8B0"]]) }, g);
  const cl = el("g", { opacity: .55 }, g); [[300, 380], [800, 360], [1300, 400]].forEach(([x, y]) => el("ellipse", { cx: x, cy: y, rx: 220, ry: 40, fill: "#FFF8DC" }, cl)); // ひかる くも
  el("path", { d: "M-200 -200 L1800 -200 L1800 330 Q1400 300 1200 340 Q800 290 400 330 Q100 300 -200 340 Z", fill: "#6E5E5A", ...SK(5) }, g); // てんじょうの いわ
  stalac(g, [[150, 330, 70], [500, 320, 50], [900, 310, 80], [1250, 330, 60], [1500, 320, 70]]);
}
const SCENES10 = {
  dokutsu(g) { // めが さめる どうくつ
    const T = bgTunnel(g, .2); const glows = el("g", {}, g); glowAt(glows, 800, 800, 500);
    const ax = pup(g, () => makeAxel("axelG"), 760, 990, .95, 1), pr = pup(g, () => makeProf("profG"), 1000, 990, 1, -1), ha = pup(g, () => makeHans("hansG"), 1180, 990, 1.05, -1); ax.sp.lean.t = -80; ax.sp.eye.t = .1; ax.y = 1010;
    return { ...T, ax, pr, ha, fx: el("g", {}, g), top: el("g", {}, g), cam: camera(g) };
  },
  chiteiumi(g) { bgUnderSea(g); seaWaves(g, 740, "#3E6E8A", "#9CC2D6");
    el("path", { d: "M-200 880 Q400 840 900 880 Q1300 910 1800 870 L1800 1300 L-200 1300 Z", fill: "#C9B89C", ...SK(5) }, g); // はまべ
    const kin = el("g", { opacity: 0 }, g); mushroom(kin, 1350, 900, 1.2); mushroom(kin, 1560, 920, .9, "#F2D8C8"); treeFern(kin, 1180, 900, 1);
    const ax = pup(g, () => makeAxel("axelG"), -200, 1000, .95, 1), pr = pup(g, () => makeProf("profG"), -360, 1000, 1, 1), ha = pup(g, () => makeHans("hansG"), -520, 1000, 1.05, 1);
    return { kin, ax, pr, ha, fx: el("g", {}, g), top: el("g", {}, g), cam: camera(g) };
  },
  kinoko(g) { bgUnderSea(g, "usK"); el("path", { d: "M-200 760 L1800 760 L1800 1300 L-200 1300 Z", fill: "#9E8E6E", ...SK(5) }, g);
    const back = el("g", {}, g); mushroom(back, 300, 820, 1.4, "#E8DCC8"); mushroom(back, 1250, 830, 1.6, "#F2D8C8"); mushroom(back, 820, 800, 1.1, "#E2E8D0"); const fern = el("g", { opacity: 0 }, g); treeFern(fern, 560, 880, 1.3); treeFern(fern, 1500, 880, 1.2);
    const ax = pup(g, () => makeAxel("axelG"), 560, 1000, .95, 1), pr = pup(g, () => makeProf("profG"), 760, 1000, 1, 1), ha = pup(g, () => makeHans("hansG"), 960, 1000, 1.05, -1);
    return { fern, ax, pr, ha, fx: el("g", {}, g), top: el("g", {}, g), cam: camera(g) };
  },
  kaigan(g) { bgUnderSea(g, "usKa"); seaWaves(g, 740, "#3E6E8A", "#9CC2D6"); el("path", { d: "M-200 880 Q400 840 900 880 Q1300 910 1800 870 L1800 1300 L-200 1300 Z", fill: "#C9B89C", ...SK(5) }, g);
    const logs = el("g", {}, g); for (let i = 0; i < 4; i++) el("rect", { x: 1150 + (i % 2) * 40, y: 900 + i * 22, width: 300, height: 26, rx: 12, fill: "#8B6342", ...SK(3.5), transform: `rotate(${i * 3 - 4} 1300 ${910 + i * 22})` }, logs);
    const rG = el("g", { opacity: 0 }, g); const rf = raft(rG); const ro = { x: 700, y: 900 }; TICK.add(() => rG.setAttribute("transform", `translate(${ro.x.toFixed(1)} ${ro.y.toFixed(1)})`)); rf.sail.setAttribute("opacity", 0); const mast = rf.querySelector("path"); mast.setAttribute("opacity", 0);
    const riders = el("g", {}, rG); rG.insertBefore(riders, rG.firstChild.nextSibling);
    const ha = pup(g, () => makeHans("hansG"), 1100, 1010, 1.05, 1), pr = pup(g, () => makeProf("profG"), 500, 1010, 1, 1), ax = pup(g, () => makeAxel("axelG"), 340, 1010, .95, 1);
    return { logs, rG, rf, ro, mast, riders, ha, pr, ax, fx: el("g", {}, g), top: el("g", {}, g), cam: camera(g) };
  },
  ikada(g) { // いかだで うみを ゆく
    bgUnderSea(g, "usI"); const far = el("g", {}, g); seaWaves(g, 700, "#3E6E8A", "#9CC2D6"); const mon = el("g", {}, g);
    el("rect", { x: -200, y: 742, width: 2000, height: 260, fill: "#3E6E8A", opacity: .93 }, g); /* かいじゅうの したはんぶんは みずの なか */
    const rG = el("g", {}, g); const crew = el("g", {}, rG); const rf = raft(rG); rG.insertBefore(crew, rG.firstChild);
    const pr = pup(crew, () => makeProf("profG"), -90, -16, .7, 1), ax = pup(crew, () => makeAxel("axelG"), -170, -16, .66, 1), ha = pup(crew, () => makeHans("hansG"), 110, -16, .74, -1);
    const ro = { x: 700, y: 950, r: 0, bob: 1 }; TICK.add(() => { const t = now(); rG.setAttribute("transform", `translate(${ro.x.toFixed(1)} ${(ro.y + Math.sin(t * 1.8) * 8 * ro.bob).toFixed(1)}) rotate(${(Math.sin(t * 1.4) * 2 * ro.bob + ro.r).toFixed(2)})`); });
    const front = el("g", {}, g); seaWaves(front, 990, "#3E6E8A", "#9CC2D6");
    return { far, mon, rG, rf, ro, pr, ax, ha, fx: el("g", {}, g), top: el("g", {}, g), cam: camera(g) };
  },
  arashi(g) { // あらし
    el("rect", { x: -200, y: -200, width: 2000, height: 1400, fill: "#3B4258" }, g); el("path", { d: "M-200 -200 L1800 -200 L1800 330 Q800 300 -200 340 Z", fill: "#2B2E3A", ...SK(5) }, g);
    const rain = el("g", { stroke: "#9AB4E8", "stroke-width": 3, opacity: .7 }, g); TICK.add(() => { const t = now(); rain.innerHTML = ""; for (let i = 0; i < 40; i++) { const x = (i * 97 + t * 600) % 1900 - 150, y = (i * 61 + t * 900) % 900 + 300; el("path", { d: `M${x.toFixed(0)} ${y.toFixed(0)} l-20 50` }, rain); } });
    seaWaves(g, 700, "#2B3C56", "#7F96C9"); const rG = el("g", {}, g); const crew = el("g", {}, rG); const rf = raft(rG); rG.insertBefore(crew, rG.firstChild);
    const pr = pup(crew, () => makeProf("profG"), -90, -16, .7, 1), ax = pup(crew, () => makeAxel("axelG"), -170, -16, .66, 1), ha = pup(crew, () => makeHans("hansG"), 110, -16, .74, -1); [pr, ax, ha].forEach(c => { c.sp.armL.t = 120; c.sp.armR.t = -120; });
    const ro = { x: 700, y: 950, amp: 1 }; TICK.add(() => { const t = now(); rG.setAttribute("transform", `translate(${ro.x.toFixed(1)} ${(ro.y + Math.sin(t * 3) * 30 * ro.amp).toFixed(1)}) rotate(${(Math.sin(t * 2.4) * 12 * ro.amp).toFixed(2)})`); });
    const front = el("g", {}, g); seaWaves(front, 980, "#2B3C56", "#7F96C9");
    const beach = el("path", { d: "M-200 1300 L-200 900 Q200 860 520 930 Q760 990 900 1300 Z", fill: "#B8A88C", opacity: 0, ...SK(5) }, g); g.appendChild(rG); /* はまべ（うちあげられる ところ） */
    return { beach, rain, rG, ro, pr, ax, ha, fx: el("g", {}, g), top: el("g", {}, g), cam: camera(g) };
  },
  mori3(g) { // マストドンの もり
    bgUnderSea(g, "usM"); el("path", { d: "M-200 780 L1800 780 L1800 1300 L-200 1300 Z", fill: "#7E9A5A", ...SK(5) }, g);
    const back = el("g", {}, g); [200, 700, 1450].forEach((x, i) => treeFern(back, x, 820, 1.2 + (i % 2) * .2));
    const herd = el("g", { opacity: 0 }, g); mastodon(herd, 820, 860, .7); mastodon(herd, 1150, 880, .8); mastodon(herd, 1420, 860, .65);
    const gi = pup(g, makeGiant, 1000, 900, 1.9, -1); gi.root.setAttribute("opacity", 0); const staff = el("g", {}, gi.armR.hand); el("path", { d: "M0 40 V-240", stroke: "#6E4A2E", "stroke-width": 12, "stroke-linecap": "round" }, staff); staff.setAttribute("transform", `translate(${gi.armR.hx} ${gi.armR.hy})`);
    const bushF = el("g", {}, g); const pr = pup(bushF, () => makeProf("profG"), 360, 1010, 1, 1), ax = pup(bushF, () => makeAxel("axelG"), 200, 1010, .95, 1), ha = pup(bushF, () => makeHans("hansG"), 520, 1010, 1.05, 1); treeFern(g, 80, 1060, 1); bush(g, 420, 1070, 1.3);
    return { herd, gi, pr, ax, ha, fx: el("g", {}, g), top: el("g", {}, g), cam: camera(g) };
  },
  tsukiatari(g) { // いわで ふさがれた みち
    const T = bgTunnel(g, .3); const glows = el("g", {}, g); glowAt(glows, 800, 800, 520);
    const rk = el("g", {}, g); el("path", { d: "M1000 880 Q980 560 1180 500 Q1420 470 1500 640 Q1560 800 1500 880 Z", fill: "#7A6A66", ...SK(6) }, rk); el("path", { d: "M1120 640 q40 -30 90 -10 M1260 760 q50 -20 90 10", ...NOF, ...SK(4) }, rk);
    const as = el("g", { opacity: 0 }, g); runeAS(as, 600, 520, 1);
    const pr = pup(g, () => makeProf("profG"), -200, 990, 1, 1), ax = pup(g, () => makeAxel("axelG"), -360, 990, .95, 1), ha = pup(g, () => makeHans("hansG"), -520, 990, 1.05, 1); [pr, ha].forEach(c => lampMan(c));
    return { ...T, rk, as, pr, ax, ha, fx: el("g", {}, g), top: el("g", {}, g), cam: camera(g) };
  },
  bakuha(g) { // ばくはつ と おちる いかだ
    const T = bgTunnel(g, .25); const water = el("path", { fill: "#3E6E8A", opacity: 0, ...SK(4) }, g); const wo = { k: 0 }; TICK.add(() => { water.setAttribute("opacity", wo.k > 0 ? .95 : 0); water.setAttribute("d", `M-200 ${1100 - wo.k * 400} Q800 ${1060 - wo.k * 420} 1800 ${1100 - wo.k * 400} L1800 1300 L-200 1300 Z`); });
    const rk = el("g", {}, g); el("path", { d: "M1000 880 Q980 560 1180 500 Q1420 470 1500 640 Q1560 800 1500 880 Z", fill: "#7A6A66", ...SK(6) }, rk);
    const rG = el("g", {}, g); const crew = el("g", {}, rG); const rf = raft(rG); rG.insertBefore(crew, rG.firstChild);
    const pr = pup(crew, () => makeProf("profG"), -90, -16, .7, 1), ax = pup(crew, () => makeAxel("axelG"), -170, -16, .66, 1), ha = pup(crew, () => makeHans("hansG"), 110, -16, .74, -1);
    const ro = { x: 500, y: 960, r: 0 }; TICK.add(() => rG.setAttribute("transform", `translate(${ro.x.toFixed(1)} ${ro.y.toFixed(1)}) rotate(${ro.r.toFixed(2)})`));
    return { ...T, water, wo, rk, rG, ro, pr, ax, ha, fx: el("g", {}, g), top: el("g", {}, g), cam: camera(g) };
  },
  yogan(g) { // ようがんに おしあげられる
    el("rect", { x: -200, y: -200, width: 2000, height: 1400, fill: "#5A3A32" }, g); el("path", { d: "M-200 -200 L480 -200 Q440 400 500 1300 L-200 1300 Z M1800 -200 L1120 -200 Q1160 400 1100 1300 L1800 1300 Z", fill: "#3E2826", ...SK(5) }, g);
    const lines = el("g", { stroke: "#F2C64E", "stroke-width": 5, opacity: .6 }, g); TICK.add(() => { const t = now(); lines.innerHTML = ""; for (let i = 0; i < 10; i++) { const x = 540 + (i * 53) % 520, y = (i * 113 + t * 900) % 1300 - 200; el("path", { d: `M${x} ${y.toFixed(0)} v-80` }, lines); } });
    const rG = el("g", {}, g); const crew = el("g", {}, rG); const rf = raft(rG); rf.sail.setAttribute("opacity", 0); rG.insertBefore(crew, rG.firstChild);
    const pr = pup(crew, () => makeProf("profG"), -90, -16, .7, 1), ax = pup(crew, () => makeAxel("axelG"), -170, -16, .66, 1), ha = pup(crew, () => makeHans("hansG"), 110, -16, .74, -1); [pr, ax, ha].forEach(c => { c.sp.jump.t = 50; c.sp.armL.t = 60; c.sp.armR.t = -60; });
    const ro = { x: 800, y: 1000 }; TICK.add(() => { const t = now(); rG.setAttribute("transform", `translate(${(ro.x + Math.sin(t * 9) * 6).toFixed(1)} ${ro.y.toFixed(1)}) scale(.8)`); });
    const lv = el("g", {}, g); lava(lv, 0); TICK.add(() => lv.setAttribute("transform", `translate(0 ${Math.max(620, ro.y + 110).toFixed(1)})`)); /* ようがんが いかだを おしあげる */
    return { rG, ro, pr, ax, ha, lv, fx: el("g", {}, g), top: el("g", {}, g), cam: camera(g) };
  },
  stromboli(g) { // イタリアの しま ストロンボリ
    sky(g, "skySb", "#9CC8E6", "#FBEBD0"); seaWaves(g, 820, "#3E8EBE", "#BFE1EE"); volcano(g, 800, 860, .9, "#7A6A66", 0);
    const smoke = el("g", {}, g); const fly = el("g", {}, g);
    el("path", { d: "M-200 900 Q300 860 700 900 L700 1300 L-200 1300 Z", fill: "#C9B89C", ...SK(5) }, g); // はま
    [[40, 910], [640, 905]].forEach(([x, y]) => { el("path", { d: `M${x} ${y} V${y - 120}`, stroke: "#6E5232", "stroke-width": 12 }, g); el("ellipse", { cx: x, cy: y - 150, rx: 80, ry: 50, fill: "#8AA65E", ...SK(4) }, g); }); // オリーブの き
    const ppl = [[() => makeProf("profG"), 1], [() => makeAxel("axelG"), .95], [() => makeHans("hansG"), 1.05]].map(([mk, sc]) => { const c = pup(fly, mk, 800, 450, sc * .5, 1); c.root.setAttribute("opacity", 0); return c; });
    const kid = pup(g, () => makeLadyE({ hair: "#3B2A2E", dress: "#F2C64E" }), 1900, 1000, .8, -1);
    return { smoke, ppl, kid, fx: el("g", {}, g), top: el("g", {}, g), cam: camera(g) };
  },
  hamburg(g) { // ハンブルクに かえる
    bgEngland(g); bunting(g, -100, 800, 380, 40); bunting(g, 800, 1700, 380, 40);
    const pr = pup(g, () => makeProf("profG"), -200, 980, 1.05, 1), ax = pup(g, () => makeAxel("axelG"), -360, 980, .95, 1), ha = pup(g, () => makeHans("hansG"), -520, 980, 1.1, 1);
    const crowd = []; const front = el("g", {}, g); [[1200, () => makeTown(1)], [1380, () => makeLadyE({ hair: "#E8C25E", dress: "#8FB8E0" })], [1540, () => makeTown(2, "#3B2E2A")]].forEach(([x, mk]) => crowd.push(pup(front, mk, x, 1040, .95, -1)));
    return { pr, ax, ha, crowd, fx: el("g", {}, g), top: el("g", {}, g), cam: camera(g) };
  },
};
const ACTS_T6 = [
  async st => { const A = st.ax; A.sp.lean.t = -80; A.sp.eye.t = .1; await wait(.8); A.sp.eye.t = 1; A.blink = 0; await wait(.6); A.sp.lean.t = -40; }, // めを さます
  async st => { const A = st.ax; A.sp.lean.t = 0; A.y = 990; A.hop(.5); st.pr.joy(1500); st.ha.happy = 1; hearts(st.fx); popWord(st.top, 1000, 520, "よかった！", "#E5655A", 80); }, // よかった
  async st => { const lt = glowAt(st.fx, 1500, 760, 520); st.ax.sp.lean.t = 0; st.ax.y = 990; await Promise.all([st.ax.walkTo(1060, 2), st.pr.walkTo(1230, 2), st.ha.walkTo(1400, 2)]); [st.ax, st.pr, st.ha].forEach(c => c.face = 1); popWord(st.top, 1400, 520, "あかるい！", "#C9A060", 60); }, // どうくつの そとへ（みぎから ひかり）
  async st => { // ひろい うみ（山場）
    const C = st.cam; C.cx = 800; C.cy = 900; C.z = 1.3; await Promise.all([st.ax.walkTo(520, 1.8), st.pr.walkTo(680, 1.8), st.ha.walkTo(360, 1.8)]); [st.ax, st.pr, st.ha].forEach(c => c.face = 1); await tw(C, "z", 1, 1.6, ease.out); const ry = rays(st.fx, 800, 380, 18, "#FFF8DC"); tw(ry, "op", .3, .6).then(() => tw(ry, "op", .08, 1.6)); [st.ax, st.pr].forEach(c => c.bigSurprise(null)); popWord(st.top, 800, 480, "うみだ！", "#3E6E8A", 110); chime();
  },
  async st => { st.ax.x = 520; st.pr.x = 680; st.ha.x = 360; [st.ax, st.pr, st.ha].forEach(c => { c.face = 1; c.sp.head.t = -20; c.sp.headY.t = -6; }); sparkleBurst(st.top, 800, 380, 14, ["#FFF8DC", "#FFFFFF"]); popWord(st.top, 800, 470, "ぴかぴか", "#C9A060", 64); }, // てんじょうが ひかる
  async st => { st.ax.x = 520; st.pr.x = 680; st.ha.x = 360; [st.ax, st.pr, st.ha].forEach(c => { c.face = 1; c.sp.head.t = 0; c.sp.headY.t = 0; }); for (let i = 0; i < 2; i++) { popWord(st.top, 600 + i * 400, 640, "ざざーん", "#5B8DD6", 64); ripple(st.fx, 600 + i * 400, 800); await wait(.8); } }, // なみの おと
  async st => { st.ax.x = 520; st.pr.x = 680; st.ha.x = 360; const o = { v: 0 }; TICK.add(() => st.kin.setAttribute("opacity", o.v.toFixed(2))); await tw(o, "v", 1, .8); st.ax.face = 1; st.ax.sp.armR.t = -80; popWord(st.top, 1350, 470, "きのこ！", "#C9853A", 70); }, // きのこの もり
  async st => { const C = st.cam; C.cx = 900; C.cy = 650; [st.ax, st.pr, st.ha].forEach(c => c.face = 1); await tw(C, "z", 1, .1); await Promise.all([st.ax.walkTo(700, 1.4), st.pr.walkTo(500, 1.4), st.ha.walkTo(330, 1.4)]); C.cy = 760; await tw(C, "z", 1, .1); st.ax.sp.head.t = -24; st.pr.sp.head.t = -24; popWord(st.top, 1250, 380, "たかーい！", "#C9853A", 70); }, // ビルのように たかい
  async st => { st.ax.x = 700; st.pr.x = 500; st.ha.x = 330; const o = { v: 0 }; TICK.add(() => st.fern.setAttribute("opacity", o.v.toFixed(2))); await tw(o, "v", 1, .8); st.pr.sp.armR.t = -80; talk(st.pr, 1.4); popWord(st.top, 560, 470, "むかしの しだ", "#4E8A3E", 56); }, // しだの き
  async st => { const P = st.pr; st.fern.setAttribute("opacity", 1); P.x = 500; P.sp.armR.t = -160; P.hop(.7); talk(P, 1.8); popWord(st.top, 800, 470, "リーデンブロックかい！", "#3E6E8A", 56); st.ax.joy(1200); st.ha.happy = 1; }, // なづけよう
];
const ACTS_T7 = [
  async st => { const H = st.ha; H.x = 1100; H.face = 1; H.sp.armL.t = 120; H.sp.armR.t = -120; for (let i = 0; i < 3; i++) { popWord(st.top, 1300, 640 - i * 30, "トントン", "#8B6342", 50); blip(800, 600, .08, "square", .05); await wait(.4); } st.logs.setAttribute("opacity", 0); st.rG.setAttribute("opacity", 1); st.ro.x = 780; H.sp.armL.t = 0; H.sp.armR.t = 0; sparkleBurst(st.fx, 780, 880, 12); }, // いかだを つくる
  async st => { st.logs.setAttribute("opacity", 0); st.rG.setAttribute("opacity", 1); st.ro.x = 780; st.mast.setAttribute("opacity", 1); await wait(.5); const o = { v: 0 }; TICK.add(() => st.rf.sail.setAttribute("opacity", o.v.toFixed(2))); await tw(o, "v", 1, .6); popWord(st.top, 780, 520, "できた！", "#E5655A", 80); st.ax.joy(1200); st.pr.joy(1200); }, // ほを はる
  async st => { st.logs.setAttribute("opacity", 0); st.rG.setAttribute("opacity", 1); st.mast.setAttribute("opacity", 1); st.rf.sail.setAttribute("opacity", 1); [st.ax, st.pr, st.ha].forEach(c => c.root.setAttribute("opacity", 0)); [[makeAxel, "axelG", -170, .66], [makeProf, "profG", -90, .7], [makeHans, "hansG", 110, .74]].forEach(([mk, of, x, s]) => pup(st.riders, () => mk(of), x, -16, s, 1)); st.ro.x = 780; st.ro.y = 900; popWord(st.top, 780, 470, "しゅっぱつ！", "#E5655A", 80); await Promise.all([tw(st.ro, "y", 830, 2.4, ease.io), tw(st.ro, "x", 1150, 2.4)]); }, // しゅっぱつ
  async st => { const o = { s: 1 }; let t = 0; TICK.add(dt => { t += dt; st.rf.sail.setAttribute("transform", `scale(${(1 + Math.sin(t * 3) * .08).toFixed(3)} 1)`); }); for (let i = 0; i < 3; i++) { popWord(st.top, 300 + i * 200, 560, "ひゅう", "#9CC2D6", 50); await wait(.4); } await tw(st.ro, "x", 900, 2.4); }, // すいすい
  async st => { const H = st.ha; const ln = st.line = el("path", { d: "M0 0", ...NOF, stroke: EI, "stroke-width": 2.5 }, st.fx); TICK.add(() => { const rx = st.ro.x + 110, ry = st.ro.y - 16; ln.setAttribute("d", `M${rx + 120} ${ry - 160} Q${rx + 200} ${ry - 60} ${rx + 220} ${ry + 80}`); }); const rod = el("path", { d: "M0 0 L120 -110", stroke: "#8B5E34", "stroke-width": 6 }, H.armR.hand); rod.setAttribute("transform", `translate(${H.armR.hx} ${H.armR.hy})`); H.sp.armR.t = -40; await wait(1.4); }, // つりいとを たらす
  async st => { // めの ない さかな
    const H = st.ha; H.sp.armR.t = -150; const f = st.fish = el("g", {}, st.top); el("path", { d: "M-50 0 Q0 -36 50 0 Q0 36 -50 0 Z M50 0 L80 -24 L80 24 Z", fill: "#C9D2DA", ...SK(4) }, f); const o = { x: st.ro.x + 330, y: st.ro.y + 60 }; TICK.add(() => f.setAttribute("transform", `translate(${o.x.toFixed(1)} ${o.y.toFixed(1)}) rotate(${(Math.sin(now() * 20) * 14).toFixed(1)})`)); await Promise.all([tw(o, "y", st.ro.y - 220, .8, ease.out), tw(o, "x", st.ro.x + 240, .8)]); popWord(st.top, o.x, o.y - 100, "めが ない！", "#7A8BB0", 56); sparkleBurst(st.fx, o.x, o.y, 8, ["#9AD3E6", "#FFFFFF"]);
  },
  async st => { if (st.fish) st.fish.remove(); if (st.line) st.line.remove(); await tw(st.ro, "x", 600, 2.6); const C = st.cam; C.cx = 800; C.cy = 700; await tw(C, "z", .92, 1.2); }, // どこまでも ひろがる
  async st => { sparkleBurst(st.top, 800, 380, 12, ["#FFF8DC", "#FFFFFF"]); popWord(st.top, 800, 470, "ずっと あかるい", "#C9A060", 56); st.ax.sp && 0; }, // よるも ひるも ひかった まま
  async st => { think(st.top, 1100, 470, inner => { el("rect", { x: 940, y: 400, width: 320, height: 150, fill: "#9CC2D6", ...SK(3) }, inner); const ic = makeIchthyo(inner); ic.setAttribute("transform", "translate(1050 470) scale(.28)"); const pl = makePlesio(inner); pl.setAttribute("transform", "translate(1180 510) scale(.22)"); }); }, // むかしの いきものの ゆめ
  async st => { for (let i = 0; i < 3; i++) { ripple(st.fx, 1200 + i * 60, 820); ripple(st.fx, 1100, 860); await wait(.4); } popWord(st.top, 1200, 620, "ぶくぶく……", "#5B8DD6", 56); }, // うみが さわぐ
];
const ACTS_T8 = [
  async st => { // ぎょりゅうが あらわれる
    st.ro.x = 420; const ic = makeIchthyo(st.mon); const o = { x: 900, y: 900, r: 10 }; TICK.add(() => ic.setAttribute("transform", `translate(${o.x.toFixed(1)} ${o.y.toFixed(1)}) rotate(${o.r.toFixed(1)}) scale(.8)`)); st.ic = o; await tw(o, "y", 725, 1, ease.out); smokeBurst(st.fx, 900, 720, .5); popWord(st.top, 950, 430, "ざばあっ！", "#3E6E8A", 90); st.cam.shake = .5; [st.ax, st.pr].forEach(c => c.bigSurprise(null));
  },
  async st => { const C = st.cam; if (!st.ic) return; st.ro.x = 420; C.cx = 1050; C.cy = 620; await tw(C, "z", 1.5, .8); popWord(st.top, 1050, 480, "おおきな め！", "#C9853A", 60); await wait(1); await tw(C, "z", 1, .6); }, // めが おおきい
  async st => { st.ro.x = 420; const pl = makePlesio(st.mon); const o = { x: 1400, y: 1100, r: 0 }; TICK.add(() => pl.setAttribute("transform", `translate(${o.x.toFixed(1)} ${o.y.toFixed(1)}) scale(-.7 .7)`)); st.pl = o; st.plG = pl; await tw(o, "y", 800, 1, ease.out); smokeBurst(st.fx, 1380, 760, .5); popWord(st.top, 1250, 430, "くびが ながい！", "#7A6A9A", 64); }, // くびながりゅう
  async st => { if (!st.ic || !st.pl) return; await Promise.all([tw(st.ic, "x", 960, 1), tw(st.pl, "x", 1380, 1)]); popWord(st.top, 1150, 470, "たたかいだ！", "#E5404F", 80); }, // たたかい はじめる
  async st => { // ざぶーん ばしゃーん（山場）
    if (!st.ic || !st.pl) return; const C = st.cam; for (let i = 0; i < 3; i++) { await Promise.all([tw(st.ic, "x", 1060, .25), tw(st.pl, "x", 1300, .25)]); flash(st.top, .4); C.shake = .8; boom(); smokeBurst(st.fx, 1180, 720, .8); popWord(st.top, i % 2 ? 1300 : 850, i % 2 ? 540 : 440, i % 2 ? "ばしゃーん！" : "ざぶーん！", "#3E6E8A", 80); sparkleBurst(st.top, 1180, 660, 14, ["#9AD3E6", "#FFFFFF"]); await Promise.all([tw(st.ic, "x", 920, .3), tw(st.pl, "x", 1400, .3)]); }
  },
  async st => { st.ro.x = 420; st.ro.bob = 4; popWord(st.top, 420, 600, "ぐらぐら", "#8B6342", 64); await wait(1.6); }, // ゆられて ぐらぐら
  async st => { st.ro.x = 420; st.ro.bob = 3; [st.ax, st.pr, st.ha].forEach(c => { c.sp.jump.t = 50; c.sp.armL.t = 60; c.sp.armR.t = -60; c.sp.lean.t = 20; }); sweat(st.fx, 420, 700); }, // しがみつく
  async st => { st.ro.bob = 2; if (st.ic) await Promise.all([tw(st.ic, "y", 1500, 1.4), st.pl ? tw(st.pl, "y", 1500, 1.4) : 0]); ripple(st.fx, 1000, 800); ripple(st.fx, 1400, 820); }, // うみの そこへ きえる
  async st => { if (st.ic) st.ic.y = 1500; if (st.pl) st.pl.y = 1500; await tw(st.ro, "bob", 1, 1.4); [st.ax, st.pr, st.ha].forEach(c => { c.sp.jump.t = 0; c.sp.armL.t = 0; c.sp.armR.t = 0; c.sp.lean.t = 0; }); }, // しずかに なる
  async st => { if (st.ic) st.ic.y = 1500; if (st.pl) st.pl.y = 1500; st.ro.bob = 1; popWord(st.top, 420, 600, "ふう……", "#7A8BB0", 70); [st.ax, st.pr].forEach(c => c.happy = 1); st.ha.sp.head.t = 10; }, // たすかった
];
const ACTS_T9 = [
  async st => { st.ro.amp = 1.4; popWord(st.top, 800, 470, "あらしだ！", "#7F96C9", 90); await wait(1.4); }, // あらし
  async st => { // かみなり（山場）
    st.ro.amp = 1.6; for (let i = 0; i < 3; i++) { const b = el("path", { d: `M${500 + i * 300} 330 l-40 140 l50 0 l-60 180`, ...NOF, stroke: "#FFE27A", "stroke-width": 12, "stroke-linejoin": "round" }, st.top); flash(st.top, .9); boom(); st.cam.shake = 1; popWord(st.top, [450, 1150, 800][i], [470, 470, 600][i], i < 2 ? "ゴロゴロ" : "ピカッ！", "#FFE27A", 80); await wait(.35); b.remove(); await wait(.25); }
  },
  async st => { const o = st.ro; st.beach.setAttribute("opacity", 1); await Promise.all([tw(o, "amp", 0, 1.6), tw(o, "y", 985, 1.6), tw(o, "x", 380, 1.6)]); st.rain.setAttribute("opacity", .3); popWord(st.top, 500, 700, "ザザーッ", "#7F96C9", 70); [st.pr, st.ax, st.ha].forEach(c => { c.sp.armL.t = 0; c.sp.armR.t = 0; c.sp.head.t = 12; }); }, // はまべに うちあげられる
  async st => { await Promise.all([st.pr.walkTo(560, 1.6), st.ax.walkTo(400, 1.6), st.ha.walkTo(720, 1.6)]); [st.pr, st.ax, st.ha].forEach(c => c.face = 1); st.pr.sp.head.t = -10; await wait(.4); popWord(st.top, 1100, 520, "？", "#5B8DD6", 80); }, // もりで ふしぎな もの
  async st => { st.pr.x = 560; st.ax.x = 400; st.ha.x = 720; const o = { v: 0 }; TICK.add(() => st.herd.setAttribute("opacity", o.v.toFixed(2))); await tw(o, "v", 1, .8); popWord(st.top, 1150, 470, "マストドン！", "#8A5E3A", 70); [st.pr, st.ax].forEach(c => c.bigSurprise(null)); }, // マストドンの むれ
  async st => { // おおきな ひと
    st.herd.setAttribute("opacity", 1); const G = st.gi; G.root.setAttribute("opacity", 1); G.x = 1500; await G.walkTo(1180, 1.6); G.face = -1; st.cam.shake = .3; popWord(st.top, 1180, 340, "ずしん", "#6E5232", 70); [st.pr, st.ax, st.ha].forEach(c => { c.sp.head.t = -24; c.sp.headY.t = -8; }); sweat(st.fx, 460, 700);
  },
  async st => { st.herd.setAttribute("opacity", 1); st.gi.root.setAttribute("opacity", 1); st.gi.x = 1180; [st.pr, st.ax, st.ha].forEach(c => { c.sp.head.t = 0; c.sp.headY.t = 0; c.face = -1; c.walkSpd = 13; }); await Promise.all([st.pr.walkTo(-200, 1.8), st.ax.walkTo(-350, 1.8), st.ha.walkTo(-100, 1.8)]); }, // そっと にげだす
  async st => { await Promise.all([st.pr.walkTo(560, 2), st.ax.walkTo(400, 2), st.ha.walkTo(240, 2)]); [st.pr, st.ax, st.ha].forEach(c => c.face = 1); const o = { v: 0 }; TICK.add(() => st.as.setAttribute("opacity", o.v.toFixed(2))); await tw(o, "v", 1, .6); sparkleBurst(st.top, 600, 500, 12); popWord(st.top, 600, 380, "A・S の しるし！", "#C9853A", 56); st.pr.bigSurprise(null); }, // むかしの たんけんかの しるし
  async st => { st.as.setAttribute("opacity", 1); st.pr.x = 560; st.ax.x = 400; st.ha.x = 240; st.pr.sp.armR.t = -150; popWord(st.top, 700, 470, "この みちだ！", "#E5655A", 70); await wait(.8); await st.pr.walkTo(880, .8); st.pr.face = 1; st.pr.bigSurprise(st.fx, 880, 560); popWord(st.top, 1250, 420, "いわが！", "#8B6342", 70); }, // いわが ふさぐ
  async st => { st.as.setAttribute("opacity", 1); st.pr.x = 880; st.pr.face = -1; tw(st.pr, "x", 700, .8).then(() => st.pr.face = 1); st.ax.walkTo(520, .8); const H = st.ha; await H.walkTo(940, 1.4); H.face = 1; const bx = el("g", {}, st.fx); el("rect", { x: 1010, y: 930, width: 70, height: 50, rx: 6, fill: "#B8453E", ...SK(4) }, bx); el("path", { d: "M1045 930 q10 -30 30 -40", ...NOF, stroke: EI, "stroke-width": 4 }, bx); talk(st.pr, 1.6); popWord(st.top, 800, 470, "かやくで ドカン！", "#C9353E", 64); }, // かやくで ふきとばそう
];
const ACTS_T10 = [
  async st => { // ドッカーン（山場）
    st.ro.x = 300; const C = st.cam; await wait(.4); flash(st.top, 1); C.shake = 1.2; boom(); popWord(st.top, 1250, 450, "ドッカーン！", "#E5404F", 120); smokeBurst(st.fx, 1250, 760, 1.4);
    const o = { v: 1 }; TICK.add(() => st.rk.setAttribute("opacity", o.v.toFixed(2))); for (let i = 0; i < 8; i++) { const r = el("path", { d: "M-20 0 L0 -24 L24 -6 L14 18 Z", fill: "#7A6A66", ...SK(3) }, st.top); const p = { x: 1250, y: 700, vx: (Math.random() - .5) * 900, vy: -400 - Math.random() * 400 }; TICK.add(dt => { p.vy += 1200 * dt; p.x += p.vx * dt; p.y += p.vy * dt; r.setAttribute("transform", `translate(${p.x.toFixed(0)} ${p.y.toFixed(0)}) rotate(${(p.x).toFixed(0)})`); if (p.y > 1300) { r.remove(); return false; } }); } await tw(o, "v", 0, .6);
  },
  async st => { st.rk.setAttribute("opacity", 0); st.ro.x = 300; await tw(st.wo, "k", 1, 1.4); popWord(st.top, 800, 470, "ごうごう！", "#3E6E8A", 90); tw(st.ro, "y", 640, 1.4); }, // みずが ながれこむ
  async st => { // まっさかさま
    st.rk.setAttribute("opacity", 0); st.wo.k = 1; st.ro.y = 640; [st.pr, st.ax, st.ha].forEach(c => c.bigSurprise(null)); await Promise.all([tw(st.ro, "x", 1300, 1, ease.in || (t => t * t)), tw(st.ro, "r", 60, 1)]); await Promise.all([tw(st.ro, "y", 1400, .8, t => t * t)]); popWord(st.top, 1300, 600, "ひゃああ！", "#E5404F", 80);
  },
  async st => { st.ro.y = 1400; await tw(st.ro, "y", 760, 2.4, ease.out); popWord(st.top, 800, 470, "ぐんぐん", "#E5655A", 80); }, // したから おしあげられる
  async st => { st.ro.y = 760; [st.pr, st.ax, st.ha].forEach(c => sweat(st.fx, 800 + (Math.random() - .5) * 200, 600)); popWord(st.top, 800, 470, "あつい！", "#E5404F", 90); await tw(st.ro, "y", 640, 1.6); }, // ようがんに おされる
  async st => { st.ro.y = 640; for (let i = 0; i < 4; i++) { popWord(st.top, 600 + i * 120, 560 - i * 30, "ドド", "#E5655A", 60); st.cam.shake = .5; await wait(.25); } await tw(st.ro, "y", -400, .7, t => t * t); flash(st.top, .8); boom(); popWord(st.top, 800, 470, "ぽーん！", "#F2C64E", 120); }, // ドドド ぽーん（山場）
  async st => { // かざんの あなから とびだす
    const C = st.cam; let t = 0; const sp = el("g", {}, st.smoke); TICK.add(dt => { t += dt; if (Math.random() < .5) { const c = el("circle", { cx: 800 + (Math.random() - .5) * 60, cy: 450, r: 12, fill: Math.random() < .5 ? "#E5655A" : "#F2C64E" }, sp); const p = { vx: (Math.random() - .5) * 400, vy: -300 - Math.random() * 300, a: 0 }; TICK.add(d2 => { p.a += d2; p.vy += 600 * d2; c.setAttribute("cx", (+c.getAttribute("cx") + p.vx * d2).toFixed(0)); c.setAttribute("cy", (+c.getAttribute("cy") + p.vy * d2).toFixed(0)); if (p.a > 1.5) { c.remove(); return false; } }); } });
    st.ppl.forEach((c, i) => { c.root.setAttribute("opacity", 1); c.x = 800; c.y = 460; }); flash(st.top, .6); boom(); C.shake = .8;
    await Promise.all(st.ppl.map((c, i) => Promise.all([tw(c, "x", [330, 470, 190][i], 1.6, ease.out), tw(c, "y", [960, 980, 950][i], 1.6, t => t < .4 ? -Math.sin(t / .4 * Math.PI / 2) * .5 : -.5 + (t - .4) / .6 * 1.5), tw(c, "s", [1, .95, 1.05][i], 1.6)])));
    st.ppl.forEach(c => { c.sp.lean.t = 0; c.hop(.6); }); popWord(st.top, 760, 660, "どすん！", "#8B6342", 70);
  },
  async st => { st.ppl.forEach((c, i) => { c.root.setAttribute("opacity", 1); c.x = [330, 470, 190][i]; c.y = [960, 980, 950][i]; c.s = [1, .95, 1.05][i]; }); const K = st.kid; await K.walkTo(760, 1.4); K.face = -1; talk(K, 1.4); popWord(st.top, 900, 520, "ストロンボリ だよ", "#3E8EBE", 56); st.ppl[0].bigSurprise(null); }, // イタリアの ストロンボリ
  async st => { await Promise.all([st.pr.walkTo(700, 2), st.ax.walkTo(540, 2), st.ha.walkTo(380, 2)]); [st.pr, st.ax, st.ha].forEach(c => c.face = 1); let t = 0; st.crowd.forEach((c, i) => c.extra.push(dt => { t += dt / 3; c.sp.armR.t = -140 + Math.sin(t * 8 + i) * 30; })); popWord(st.top, 1100, 470, "おかえり！", "#E5655A", 90); hearts(st.top); }, // ハンブルクで おおよろこび
  async st => { st.pr.x = 700; st.ax.x = 540; st.ha.x = 380; [st.pr, st.ax, st.ha].forEach(c => c.joy(1800)); chime(); fireworks(4); popWord(st.top, 800, 460, "おしまい", "#C9353E", 100, true); }, // かたりつがれる。おしまい
];
