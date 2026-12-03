/* ================= 場面（ゼンダじょうの とりこ その1〜その5） ================= */
function talk(c, sec = 1.4) { let t = 0; c.extra.push(dt => { t += dt; if (t < sec) c.talk = .5 + .5 * Math.sin(t * 12); else if (t < sec + .2) c.talk = 0; }); }
function think(g, x, y, draw) { const off = Math.max(0, 520 - y), w = el("g", { transform: `translate(0 ${off})`, class: "thinkB" }, g); const k = thought(w, x, y); /* がめんの うえが きれない ように さげる */ draw(k.inner); const o = { v: 0 }; TICK.add(() => k.setAttribute("opacity", o.v.toFixed(2))); tw(o, "v", 1, .5); k.o = o; return k; }
function pup(parent, make, x, y, s, face = 1) { const c = make(); parent.appendChild(c.root); place2(c, x, y, s, face); return c; }
function fadeRect(g, col, v0 = 0) { const r = el("rect", { x: -200, y: -200, width: 2000, height: 1400, fill: col, opacity: v0 }, g); const o = { v: v0 }; TICK.add(() => r.setAttribute("opacity", o.v.toFixed(3))); return o; }
function walkIn(c, x, dur) { return c.walkTo(x, dur); }

/* ---------- はいけい ---------- */
function bgEngland(g) { // イギリスの まち（れんがの いえ・ガスとう）
  sky(g, "skyEn", "#C9D6E2", "#EEF0EC"); driftClouds(g, [[300, 160, 1, 8], [1100, 210, .8, 12]]);
  [[150, "#B8654A"], [430, "#A8584A"], [710, "#C27A5A"], [990, "#9E5A48"], [1270, "#B8705A"], [1550, "#A8604A"]].forEach(([x, c], i) => {
    const h = 380 + (i % 3) * 40; el("rect", { x: x - 130, y: 820 - h, width: 260, height: h, fill: c, ...SK(5) }, g);
    el("path", { d: `M${x - 146} ${820 - h} L${x} ${820 - h - 90} L${x + 146} ${820 - h} Z`, fill: "#5A4A5A", ...SK(5) }, g);
    el("rect", { x: x + 60, y: 820 - h - 80, width: 30, height: 60, fill: "#7A5A4A", ...SK(4) }, g);
    [[-80, 820 - h + 60], [30, 820 - h + 60], [-80, 820 - h + 180], [30, 820 - h + 180]].forEach(([dx, y]) => { if (y < 700) { el("rect", { x: x + dx, y, width: 50, height: 70, fill: "#FFF3C8", ...SK(4) }, g); el("path", { d: `M${x + dx + 25} ${y} V${y + 70} M${x + dx} ${y + 35} H${x + dx + 50}`, stroke: EI, "stroke-width": 3 }, g); } });
    el("rect", { x: x - 30, y: 700, width: 60, height: 120, fill: "#3E5A3A", ...SK(4) }, g);
  });
  el("path", { d: "M-100 820 L1700 820 L1700 1100 L-100 1100 Z", fill: "#B5ADA0", ...SK(5) }, g);
  for (let x = -100; x < 1700; x += 90) el("path", { d: `M${x} 860 L${x + 60} 860`, stroke: "#9E968A", "stroke-width": 4 }, g);
  const lp = el("g", {}, g); el("path", { d: "M1380 940 V560", stroke: "#2B2F36", "stroke-width": 12 }, lp); el("path", { d: "M1350 560 L1410 560 L1400 500 L1360 500 Z", fill: "#FFE08A", ...SK(4) }, lp);
}
function bgRuriForest(g, id = "skyRf") { // ルリタニアの もり
  sky(g, id, "#BFE1EE", "#F6F0DC"); birds(g);
  mountains(g, [[620, 70, "#9DB8A8", 3], [680, 50, "#86A68E", 7]]);
  el("path", { d: "M-100 760 Q800 720 1700 760 L1700 1100 L-100 1100 Z", fill: "#8FBF6E", ...SK(5) }, g);
  [[60, 800, 1.3], [260, 770, 1], [1350, 780, 1.1], [1550, 800, 1.3]].forEach(([x, y, s]) => pine(g, x, y, s));
  el("path", { d: "M-100 960 Q500 900 900 940 Q1300 980 1700 930 L1700 1010 Q1300 1050 900 1010 Q500 980 -100 1040 Z", fill: "#E2CDA0", ...SK(4) }, g);
}
function bgLodge(g) { // しかの いえ（かりごやの なか）
  el("rect", { x: -100, y: -100, width: 1800, height: 1200, fill: "#B07A4E" }, g);
  for (let y = 0; y < 800; y += 70) el("path", { d: `M-100 ${y} H1700`, stroke: "#8E5E3A", "stroke-width": 5 }, g);
  const win = el("g", {}, g); el("rect", { x: 240, y: 220, width: 260, height: 220, fill: "#1E2850", ...SK(6) }, win);
  const day = el("rect", { x: 240, y: 220, width: 260, height: 220, fill: "#BFE1EE", opacity: 0 }, win); const moon = el("circle", { cx: 320, cy: 290, r: 26, fill: "#FFF3C0" }, win);
  el("path", { d: "M370 220 V440 M240 330 H500", stroke: "#6E4A2E", "stroke-width": 10 }, win); el("rect", { x: 240, y: 220, width: 260, height: 220, ...NOF, ...SK(6) }, win);
  // だんろ と しかの つの
  el("path", { d: "M1180 800 L1180 380 L1480 380 L1480 800 Z", fill: "#9E968A", ...SK(5) }, g); el("path", { d: "M1240 800 L1240 560 Q1330 500 1420 560 L1420 800 Z", fill: "#2B2020", ...SK(5) }, g);
  const fire = el("g", {}, g); TICK.add(() => { const t = now(); fire.innerHTML = ""; [[-30, "#E5655A"], [0, "#F2A93B"], [30, "#E5655A"]].forEach(([dx, c], i) => el("path", { d: `M${1330 + dx - 26} 800 Q${1330 + dx} ${700 - Math.sin(t * 9 + i) * 24} ${1330 + dx + 26} 800 Z`, fill: c }, fire)); });
  el("path", { d: "M1270 330 Q1250 260 1290 230 M1290 280 L1260 250 M1390 330 Q1410 260 1370 230 M1370 280 L1400 250", ...NOF, stroke: "#E9DCC0", "stroke-width": 12, "stroke-linecap": "round" }, g); el("ellipse", { cx: 1330, cy: 340, rx: 40, ry: 30, fill: "#8B6342", ...SK(4) }, g);
  el("path", { d: "M-100 800 L1700 800 L1700 1100 L-100 1100 Z", fill: "#7A5232", ...SK(5) }, g);
  return { day, moon };
}
function lodgeTable(g, x, y, w = 520) { el("rect", { x: x - w / 2, y: y - 30, width: w, height: 34, rx: 8, fill: "#C9864A", ...SK(5) }, g); el("path", { d: `M${x - w / 2 + 20} ${y + 4} L${x - w / 2 + 20} ${y + 150} M${x + w / 2 - 20} ${y + 4} L${x + w / 2 - 20} ${y + 150}`, stroke: "#8B5E34", "stroke-width": 22 }, g); el("path", { d: `M${x - w / 2} ${y + 4} L${x + w / 2} ${y + 4} L${x + w / 2 - 10} ${y + 80} L${x - w / 2 + 10} ${y + 80} Z`, fill: "#F2EDE0", ...SK(4) }, g); } // テーブルクロスで あしが かくれる
function bgStrelsau(g) { // みやこ ストレルサウの おおどおり
  sky(g, "skySt", "#BFE1EE", "#FBF3DD"); driftClouds(g, [[300, 140, .8, 10], [1200, 180, .7, 14]]);
  [[100, 520, "#F2D7A8"], [360, 480, "#E8B8A0"], [620, 540, "#D9E2C2"], [980, 500, "#F2D7A8"], [1240, 470, "#E8C9A8"], [1500, 530, "#D9C8E2"]].forEach(([x, top, c]) => { el("rect", { x: x - 120, y: top, width: 240, height: 820 - top, fill: c, ...SK(5) }, g); el("path", { d: `M${x - 134} ${top} L${x} ${top - 80} L${x + 134} ${top} Z`, fill: "#C9654A", ...SK(5) }, g); for (let yy = top + 50; yy < 720; yy += 110) [-60, 30].forEach(dx => el("rect", { x: x + dx, y: yy, width: 40, height: 60, fill: "#FFF8E0", ...SK(3.5) }, g)); });
  bunting(g, -100, 800, 380, 50); bunting(g, 800, 1700, 380, 50, ["#F2C64E", "#C9353E", "#F4F1EA", "#3E5A8A"]);
  el("path", { d: "M-100 820 L1700 820 L1700 1100 L-100 1100 Z", fill: "#D9CBB0", ...SK(5) }, g);
  for (let x = -100; x < 1700; x += 80) for (let y = 840; y < 1100; y += 50) el("rect", { x: x + ((y / 50) % 2) * 40, y, width: 80, height: 50, ...NOF, stroke: "#C2B395", "stroke-width": 3 }, g);
}
function bgCathedral(g) { // だいせいどう
  castleIn(g, ["#E9DFCC", "#D9CDB4"]);
  [300, 800, 1300].forEach(x => stainedWin(g, x, 560, 1));
  [550, 1050].forEach(x => { el("rect", { x: x - 40, y: -100, width: 80, height: 920, fill: "#D9CDB4", ...SK(5) }, g); el("rect", { x: x - 56, y: 760, width: 112, height: 60, fill: "#C9BCA2", ...SK(4) }, g); });
  el("path", { d: "M-100 820 L1700 820 L1700 1100 L-100 1100 Z", fill: "#BFAE90", ...SK(5) }, g);
  el("path", { d: "M640 1100 L700 820 L900 820 L960 1100 Z", fill: "#C9353E", ...SK(4) }, g); // あかい じゅうたん
  el("rect", { x: 680, y: 740, width: 240, height: 80, fill: "#F4F1EA", ...SK(4) }, g); el("path", { d: "M680 760 H920", stroke: "#E2B84E", "stroke-width": 8 }, g); // さいだん
}
function bgPalace(g) { // おしろの ひろま（ぎょくざ）
  castleIn(g, ["#EFE3D0", "#E0D0B8"]);
  el("path", { d: "M600 -100 L600 820 M1000 -100 L1000 820", stroke: "#D9C8A8", "stroke-width": 70 }, g);
  [[250, "#C9353E"], [1350, "#3E5A8A"]].forEach(([x, c]) => { el("path", { d: `M${x - 80} 120 L${x + 80} 120 L${x + 80} 560 L${x} 500 L${x - 80} 560 Z`, fill: c, ...SK(5) }, g); crownShape(g, x, 300, .9); });
  const th = el("g", { transform: "translate(800 820)" }, g); el("path", { d: "M-110 0 L-110 -300 Q0 -380 110 -300 L110 0 Z", fill: "#C9353E", ...SK(6) }, th); el("path", { d: "M-130 0 L-130 -140 L130 -140 L130 0 Z", fill: "#E2B84E", ...SK(5) }, th); crownShape(th, 0, -330, .8);
  el("path", { d: "M-100 820 L1700 820 L1700 1100 L-100 1100 Z", fill: "#C9B08A", ...SK(5) }, g);
  el("path", { d: "M600 1100 L680 820 L920 820 L1000 1100 Z", fill: "#C9353E", ...SK(4) }, g);
}
function bgBallroom(g) { // ぶとうかい
  castleIn(g, ["#F2E6F0", "#E6D2E2"]);
  [200, 600, 1000, 1400].forEach(x => { el("path", { d: `M${x - 60} 720 L${x - 60} 260 Q${x} 180 ${x + 60} 260 L${x + 60} 720 Z`, fill: "#3E4A7A", ...SK(5) }, g); el("circle", { cx: x + 10, cy: 300, r: 14, fill: "#FFF3C0" }, g); }); // よるの まど
  el("path", { d: "M-100 760 L1700 760 L1700 1100 L-100 1100 Z", fill: "#F4EEE2", ...SK(5) }, g);
  for (let x = -100; x < 1700; x += 100) for (let y = 760; y < 1100; y += 60) if (((x + 100) / 100 + (y - 760) / 60) % 2 === 0) el("rect", { x, y, width: 100, height: 60, fill: "#D9CDB4" }, g);
  chandelier(g, 500, 300); chandelier(g, 1100, 300);
}
function bgTrain(g) { // きしゃの はしる のはら
  sky(g, "skyTr", "#BFE1EE", "#FBF3DD"); driftClouds(g, [[300, 150, .9, 12], [1100, 210, .7, 16]]);
  mountains(g, [[600, 80, "#A7C2B0", 2], [660, 60, "#8FB39A", 5]]);
  el("path", { d: "M-100 700 Q800 670 1700 700 L1700 1100 L-100 1100 Z", fill: "#9CCB78", ...SK(5) }, g);
  el("path", { d: "M-100 900 H1700", stroke: "#7A5A3E", "stroke-width": 10 }, g); el("path", { d: "M-100 930 H1700", stroke: "#7A5A3E", "stroke-width": 10 }, g);
  for (let x = -100; x < 1700; x += 50) el("rect", { x, y: 890, width: 20, height: 50, fill: "#9E7A52" }, g);
}
function makeTrain(g, riders = []) { // きしゃ（まどに のって いる ひと）
  const k = el("g", {}, g); const o = { x: 0, y: 0 }; TICK.add(() => k.setAttribute("transform", `translate(${o.x.toFixed(1)} ${o.y.toFixed(1)})`)); o.g = k; o.wheels = [];
  const car = (x, col) => { const c = el("g", { transform: `translate(${x} 0)` }, k); const cid = "cc" + Math.random().toString(36).slice(2, 7); const cp = el("clipPath", { id: cid }, c); el("rect", { x: -150, y: -262, width: 300, height: 164 }, cp); const inside = el("g", { "clip-path": `url(#${cid})` }, c); /* まどの なかの ひとは しゃたいから はみださない */ el("rect", { x: -150, y: -260, width: 300, height: 170, fill: "#2B2020" }, inside); const body = el("path", { d: "M-160 -280 L160 -280 L160 -90 L-160 -90 Z M-110 -250 L-30 -250 L-30 -160 L-110 -160 Z M30 -250 L110 -250 L110 -160 L30 -160 Z", fill: col, "fill-rule": "evenodd", ...SK(5) }, c); el("path", { d: "M-170 -280 Q0 -320 170 -280 Z", fill: "#5A4A5A", ...SK(4) }, c); [-100, 100].forEach(wx => { el("circle", { cx: wx, cy: -60, r: 30, fill: "#3B2E2A", ...SK(4) }, c); o.wheels.push(el("path", { d: `M${wx - 22} -60 H${wx + 22} M${wx} -82 V-38`, stroke: "#9E968A", "stroke-width": 4 }, c)); }); return { c, inside, body }; };
  const eng = el("g", { transform: "translate(380 0)" }, k); el("path", { d: "M-150 -90 L-150 -260 L-30 -260 L-30 -200 L160 -200 L160 -90 Z", fill: "#2E4A3A", ...SK(5) }, eng); el("rect", { x: 80, y: -280, width: 40, height: 80, fill: "#2B2730", ...SK(4) }, eng); el("circle", { cx: 160, cy: -150, r: 18, fill: "#FFE08A", ...SK(4) }, eng); el("rect", { x: -130, y: -240, width: 70, height: 60, fill: "#FFF3C8", ...SK(4) }, eng); [-90, 20, 110].forEach(wx => el("circle", { cx: wx, cy: -60, r: wx < 0 ? 40 : 30, fill: "#C9353E", ...SK(4) }, eng)); o.chimney = [380 + 100, -290];
  const c1 = car(0, "#A8453E"), c2 = car(-340, "#A8453E");
  o.cars = [c1, c2];
  riders.forEach(([make, ci, wx]) => { const r = make(); o.cars[ci].inside.appendChild(r.root); place2(r, wx, -6, .8, 1); r.swing = 0; });
  TICK.add(() => o.wheels.forEach((w, i) => w.setAttribute("transform", `rotate(${(o.x * 1.6) % 360} ${i % 2 ? 100 : -100} -60)`)));
  return o;
}
function puffSmoke(g, o) { let t = 0; TICK.add(dt => { t += dt; if (t > .35) { t = 0; const c = el("circle", { cx: o.x + o.chimney[0], cy: o.y + o.chimney[1], r: 20, fill: "#FFFFFF", stroke: "#DCE3EA", "stroke-width": 4, opacity: .9 }, g); let a = 0; TICK.add(d2 => { a += d2; c.setAttribute("r", (20 + a * 50).toFixed(1)); c.setAttribute("cy", (o.y + o.chimney[1] - a * 120).toFixed(1)); c.setAttribute("opacity", Math.max(0, .9 - a * .5).toFixed(2)); if (a > 1.8) { c.remove(); return false; } }); } }); }

/* ---------- その1：そっくりさん ---------- */
const SCENES7 = {
  eikoku(g) { bgEngland(g); const ru = pup(g, makeRudolf, -200, 940, 1.1, 1); return { ru, fx: el("g", {}, g), top: el("g", {}, g), cam: camera(g) }; },
  kisha(g) { bgTrain(g); const tr = makeTrain(g, [[makeRudolf, 0, -70]]); tr.x = -900; tr.y = 910; puffSmoke(g, tr); return { tr, fx: el("g", {}, g), top: el("g", {}, g), cam: camera(g) }; },
  rmori(g) {
    bgRuriForest(g); const back = el("g", {}, g);
    const ru = pup(g, makeRudolf, -200, 960, 1.05, 1), sa = pup(back, makeSapt, 1900, 940, 1, -1), fr = pup(back, makeFritz, 2000, 940, 1, -1), ki = pup(g, () => makeKing("king"), 1950, 960, 1.05, -1);
    bush(g, 1250, 990, 1.2); bush(g, 1480, 990, 1);
    return { ru, sa, fr, ki, fx: el("g", {}, g), top: el("g", {}, g), cam: camera(g) };
  },
  /* ---------- その2・その4：しかの いえ ---------- */
  lodge(g) {
    const L = bgLodge(g); const mid = el("g", {}, g);
    const ki = pup(mid, () => makeKing("king"), 620, 960, 1, 1), ru = pup(mid, makeRudolf, 940, 960, 1, -1), sa = pup(mid, makeSapt, 1180, 960, 1, -1), fr = pup(g, makeFritz, 420, 960, 1, 1), jo = pup(g, makeJosef, 1900, 960, 1, -1);
    lodgeTable(g, 780, 850);
    const food = el("g", {}, g); [[660, "#E5655A"], [780, "#F2C64E"], [900, "#7FB06A"]].forEach(([x, c]) => { el("ellipse", { cx: x, cy: 816, rx: 44, ry: 12, fill: "#FFFFFF", ...SK(3) }, food); el("ellipse", { cx: x, cy: 808, rx: 26, ry: 12, fill: c, ...SK(3) }, food); });
    const bot = wineBottle(el("g", { opacity: 0 }, g), 0, 0, .9); const botG = bot.parentNode;
    return { ...L, ki, ru, sa, fr, jo, food, bot, botG, fx: el("g", {}, g), top: el("g", {}, g), cam: camera(g) };
  },
  /* ---------- その3 ---------- */
  michi4(g) { // みやこへの みち
    bgRuriForest(g, "skyM4"); const ca = carriage(g, -700, 1010, 1.15); const o = { x: -700 }; TICK.add(() => { ca.setAttribute("transform", `translate(${o.x.toFixed(1)} 1010) scale(1.15)`); ca.wheels.forEach((w, i) => w.setAttribute("transform", `rotate(${(o.x * 1.2) % 360})`)); });
    const ru = pup(ca.win, () => makeRudolf("king"), -50, -110, .5, 1); ru.swing = 0; const sa = pup(ca, makeSapt, 195, -105, .55, 1); ca.insertBefore(sa.root, ca.horse.nextSibling); sa.sp.jump.t = 0; sa.swing = 0; sa.sp.armL.t = -60; sa.sp.armR.t = -60; // ぎょしゃせきに サプト
    const fr = pup(g, makeFritz, -300, 1000, .95, 1); g.insertBefore(fr.root, ca);
    return { ca, o, ru, sa, fr, fx: el("g", {}, g), top: el("g", {}, g), cam: camera(g) };
  },
  machi(g) {
    bgStrelsau(g); const mid = el("g", {}, g);
    const ca = carriage(mid, -700, 960, .8); const o = { x: -700 }; TICK.add(() => { ca.setAttribute("transform", `translate(${o.x.toFixed(1)} 960) scale(.8)`); ca.wheels.forEach(w => w.setAttribute("transform", `rotate(${(o.x * 1.2) % 360})`)); });
    const ru = pup(ca.win, () => makeRudolf("king"), -50, -110, .5, 1); ru.swing = 0; const ruOut = pup(mid, () => makeRudolf("king"), 760, 960, 1, 1); ruOut.root.setAttribute("opacity", 0);
    const crowd = []; const front = el("g", {}, g);
    [[80, () => makeTown(1)], [250, () => makeLadyE({ hair: "#8A5A3A", dress: "#E8C46A" })], [1350, () => makeTown(2, "#3B2E2A")], [1520, () => makeLadyE({ hair: "#C8502E", dress: "#9CCB78" })], [430, () => makeTown(2, "#D9B85E")], [1180, () => makeTown(1, "#5A4232")]].forEach(([x, mk], i) => { const c = pup(front, mk, x, 1060, .95, x < 800 ? 1 : -1); crowd.push(c); const f = el("g", {}, c.armR.hand); f.setAttribute("transform", `translate(${c.armR.hx} ${c.armR.hy})`); el("path", { d: "M0 0 V-70", stroke: EI, "stroke-width": 4 }, f); el("path", { d: "M0 -70 L40 -60 L0 -48 Z", fill: i % 2 ? "#C9353E" : "#3E5A8A", ...SK(3) }, f); });
    return { ca, o, ru, ruOut, crowd, fx: el("g", {}, g), top: el("g", {}, g), cam: camera(g) };
  },
  seido(g) {
    bgCathedral(g); const back = el("g", {}, g);
    const mi = pup(back, makeMichael, 1300, 900, .95, -1), fl = pup(back, makeFlavia, 1480, 900, .95, -1), sa = pup(back, makeSapt, 380, 900, .95, 1), fr = pup(back, makeFritz, 200, 900, .95, 1);
    const pr = pup(back, makePriest, 980, 930, 1, -1);
    const ru = pup(g, () => makeRudolf("king"), -200, 960, 1.05, 1);
    const cr = el("g", { opacity: 0 }, g); crownShape(cr, 0, 0, 1.1); const co = { x: 800, y: 600 }; TICK.add(() => cr.setAttribute("transform", `translate(${co.x.toFixed(1)} ${co.y.toFixed(1)})`));
    return { mi, fl, sa, fr, pr, ru, cr, co, fx: el("g", {}, g), top: el("g", {}, g), cam: camera(g) };
  },
};
Object.assign(SCENES7, {
  lodgeN(g) { // よるの しかの いえ（おうさまは いない・ヨーゼフが しばられて いる）
    const st = SCENES7.lodge(g); st.ki.root.remove(); st.food.remove(); st.fr.root.remove();
    st.ru.setOutfit("king"); place2(st.ru, -200, 960, 1, 1); place2(st.sa, -350, 960, 1, 1); place2(st.jo, 1080, 960, 1, -1); st.jo.sp.jump.t = 40; st.jo.sp.armL.t = 10; st.jo.sp.armR.t = -10; st.jo.sp.eye.t = 1.3;
    st.rope = rope(st.fx); st.rope.setAttribute("opacity", 1); st.rope.setAttribute("transform", "translate(1080 960) scale(.7)");
    const dark = fadeRect(st.top, "#0E1430", .35); st.dark = dark; return st;
  },
  zendaTooku(g) { // とおくに 見える ゼンダじょう（ゆうがた）
    sky(g, "skyZt", "#F2B88A", "#FBE6C8"); mountains(g, [[640, 60, "#B89AA0", 4]]);
    const c = el("g", {}, g); castleZenda(c, 1150, 640, .55); el("ellipse", { cx: 1150, cy: 660, rx: 260, ry: 34, fill: "#5D9CC4", ...SK(4) }, g);
    el("path", { d: "M-100 700 Q600 660 1700 720 L1700 1100 L-100 1100 Z", fill: "#8FA86E", ...SK(5) }, g);
    const ru = pup(g, () => makeRudolf("king"), -200, 980, 1.1, 1), sa = pup(g, makeSapt, -350, 980, 1.05, 1);
    bush(g, 120, 1010, 1.1);
    return { ru, sa, cst: c, fx: el("g", {}, g), top: el("g", {}, g), cam: camera(g) };
  },
  ouma(g) { // おしろの ひろま
    bgPalace(g); const ru = pup(g, () => makeRudolf("king"), 800, 980, 1.05, 1), sa = pup(g, makeSapt, 420, 980, 1, 1), fr = pup(g, makeFritz, 1180, 980, 1, -1);
    return { ru, sa, fr, fx: el("g", {}, g), top: el("g", {}, g), cam: camera(g) };
  },
  butokai(g) {
    bgBallroom(g); const back = el("g", {}, g); const pairs = [];
    [[250, "#E8C46A"], [1350, "#9CCB78"]].forEach(([x, dc]) => { const m = pup(back, x < 800 ? makeFritz : () => makeTown(2, "#5A4232"), x - 50, 860, .7, 1); const l = pup(back, () => makeLadyE({ hair: "#8A5A3A", dress: dc }), x + 50, 860, .7, -1); pairs.push([m, l, x]); });
    const ru = pup(g, () => makeRudolf("king"), 700, 980, 1.05, 1), fl = pup(g, makeFlavia, 900, 980, 1.05, -1); ru.crown(1);
    return { ru, fl, pairs, fx: el("g", {}, g), top: el("g", {}, g), cam: camera(g) };
  },
});
const ACTS_Z1 = [
  async st => { await st.ru.walkTo(700, 2.2); st.ru.face = 1; st.ru.joy(1200); }, // イギリスに ルドルフ
  async st => { // もえるような あかい かみ
    const R = st.ru, C = st.cam; R.x = 700; C.cx = 700; C.cy = 660; await tw(C, "z", 2, .9); sparkleBurst(st.fx, 700, 640, 14, ["#E5655A", "#F2A93B", "#FFE27A"]); popWord(st.top, 860, 620, "まっか！", "#E5655A", 50); R.happy = 1; await wait(1.2); await tw(C, "z", 1, .8);
  },
  async st => { await tw(st.tr, "x", 600, 3.2, ease.out); }, // たびに でる（きしゃ）
  async st => { // もうすぐ おまつり
    st.tr.x = 600; const k = think(st.fx, 1100, 470, inner => { crownShape(inner, 1100, 490, 1.2); el("path", { d: "M940 410 L1000 370 M1260 410 L1200 370", stroke: "#F2C64E", "stroke-width": 6 }, inner); popWord(inner, 1100, 540, "おまつり", "#C9353E", 46, true); }); await wait(2);
  },
  async st => { const R = st.ru; await R.walkTo(520, 2.2); R.face = 1; R.sp.head.t = -10; await wait(.6); R.sp.head.t = 10; await wait(.6); R.sp.head.t = 0; }, // もりを さんぽ
  async st => { // ふたりの おとこ
    const R = st.ru, S = st.sa, F = st.fr; R.x = 520; await Promise.all([S.walkTo(1000, 1.4), F.walkTo(1180, 1.5)]); S.face = -1; F.face = -1; R.surprise();
  },
  async st => { // そっくりだ！
    const S = st.sa, F = st.fr; S.x = 1000; F.x = 1180; S.bigSurprise(st.fx, 1000, 580); F.bigSurprise(null); popWord(st.top, 1000, 470, "そっくりだ！", "#E5404F", 80); await wait(.6); talk(S, 1.2); S.sp.armR.t = -80;
  },
  async st => { // ほんものの おうさま
    const S = st.sa, F = st.fr, K = st.ki; S.sp.armR.t = 0; S.x = 1000; F.x = 1180; tw(S, "x", 1250, .8); tw(F, "x", 1420, .8); await K.walkTo(860, 2); K.face = -1; S.face = -1; F.face = -1;
  },
  async st => { // かがみの ように そっくり（山場）
    const R = st.ru, K = st.ki, C = st.cam; R.x = 520; K.x = 860; C.cx = 690; C.cy = 700; tw(C, "z", 1.35, .6);
    const mir = el("g", { opacity: 0 }, st.fx); el("path", { d: "M690 560 V980", stroke: "#BFE1EE", "stroke-width": 8, "stroke-dasharray": "14 12" }, mir); const mo = { v: 0 }; TICK.add(() => mir.setAttribute("opacity", mo.v.toFixed(2))); tw(mo, "v", .9, .4);
    flash(st.top, .6); blip(600, 1400, .3, "triangle", .06);
    for (let i = 0; i < 2; i++) { R.sp.armR.t = -150; K.sp.armR.t = -150; R.sp.head.t = 12; K.sp.head.t = 12; await wait(.45); R.sp.armR.t = 0; K.sp.armR.t = 0; R.sp.head.t = -12; K.sp.head.t = -12; R.hop(.5); K.hop(.5); await wait(.45); }
    R.sp.head.t = 0; K.sp.head.t = 0; sparkleBurst(st.top, 690, 640, 16); popWord(st.top, 690, 470, "そっくり！！", "#E5404F", 110); R.bigSurprise(null); K.bigSurprise(null); await wait(.8); tw(mo, "v", 0, .6); await tw(C, "z", 1, .8);
  },
  async st => { // なかよく しよう
    const R = st.ru, K = st.ki; R.x = 520; K.x = 860; K.happy = 1; talk(K, 1.4); K.sp.armR.t = -60; await wait(.6); await K.walkTo(680, .8); K.face = -1; R.sp.armR.t = -60; R.happy = 1; hearts(st.fx); await wait(.8); R.joy(1200); K.joy(1200);
  },
];
const ACTS_Z2 = [
  async st => { // ごちそう
    [st.ki, st.ru, st.sa].forEach((c, i) => { c.happy = 1; talk(c, 1.6 + i * .2); }); st.notesG = el("g", {}, st.fx); notes(st.notesG, 780, 560); st.ki.sp.armR.t = -60; await wait(1.4); st.ki.sp.armR.t = 0;
  },
  async st => { // ミヒャエルから ワイン
    const J = st.jo; st.botG.setAttribute("opacity", 1); const B = st.botG; TICK.add(() => { if (st.botTo) return; B.setAttribute("transform", `translate(${(J.x - 50 * J.s).toFixed(1)} ${(J.y - 96).toFixed(1)})`); }); await J.walkTo(1400, 1.6); J.face = -1; J.sp.armR.t = -60; talk(J, 1.2); await wait(1);
  },
  async st => { // ぜんぶ のんだ
    const K = st.ki, J = st.jo; J.x = 1400; st.botG.setAttribute("opacity", 1); st.botTo = 1; const b = { x: 1270, y: 860, r: 0 }; TICK.add(() => st.botG.setAttribute("transform", `translate(${b.x.toFixed(1)} ${b.y.toFixed(1)}) rotate(${b.r.toFixed(1)})`));
    await Promise.all([tw(b, "x", 690, 1), tw(b, "y", 780, 1)]); J.sp.armR.t = 0; J.walkTo(1950, 2); K.happy = 1; popWord(st.fx, 560, 520, "おいしそう！", "#C9353E", 60);
    await Promise.all([tw(b, "r", -120, .5), tw(b, "y", 720, .5)]); for (let i = 0; i < 3; i++) { popWord(st.fx, 560 - i * 30, 600 - i * 40, "ごく", "#8A2E4A", 50); blip(300, 200, .12, "sine", .06); await wait(.35); } await Promise.all([tw(b, "r", 0, .4), tw(b, "y", 830, .4)]); K.sp.lean.t = 10; await wait(.3); K.sp.lean.t = -6;
  },
  async st => { // あさ。おうさまが おきない
    const K = st.ki; if (st.notesG) st.notesG.remove(); st.jo.x = 1950; st.botG.setAttribute("opacity", 1); st.botTo = 1; st.botG.setAttribute("transform", "translate(690 830)"); const d = { v: 0 }; TICK.add(() => { st.day.setAttribute("opacity", d.v.toFixed(2)); st.moon.setAttribute("opacity", (1 - d.v).toFixed(2)); }); await tw(d, "v", 1, 1.2);
    K.sp.lean.t = 40; K.sp.head.t = 20; K.blinkOff = 1; K.sp.eye.t = .1; zzz(st.fx, 620, 560); st.ru.sp.armL.t = 150; st.ru.sp.armR.t = -150; await wait(.6); st.ru.sp.armL.t = 0; st.ru.sp.armR.t = 0; // ルドルフは のびを する
  },
  async st => { // ゆすっても よんでも（山場）
    const K = st.ki, S = st.sa, R = st.ru; st.day.setAttribute("opacity", 1); st.moon.setAttribute("opacity", 0); K.sp.lean.t = 40; K.sp.head.t = 20; K.sp.eye.t = .1;
    await S.walkTo(760, .8); S.face = -1; S.sp.armL.t = 80; S.sp.armR.t = 80;
    for (let i = 0; i < 6; i++) { K.sp.lean.t = 40 + (i % 2 ? 14 : -14); st.cam.shake = .25; await wait(.18); } popWord(st.top, 760, 470, "おきて！", "#E5404F", 90); talk(S, .8); talk(R, .8); await wait(.9); popWord(st.top, 560, 520, "ぐうぐう", "#9AB4E8", 70); K.sp.lean.t = 40; S.sp.armL.t = 0; S.sp.armR.t = 0;
  },
  async st => { // ねむりぐすりだ！
    const S = st.sa, K = st.ki; st.day.setAttribute("opacity", 1); st.moon.setAttribute("opacity", 0); K.sp.lean.t = 40; K.sp.eye.t = .1; S.x = 760; st.botTo = 1;
    const b = { x: 690, y: 830 }; TICK.add(() => st.botG.setAttribute("transform", `translate(${b.x.toFixed(1)} ${b.y.toFixed(1)})`)); S.sp.armR.t = -70; await Promise.all([tw(b, "x", 820, .6), tw(b, "y", 700, .6)]);
    S.bigSurprise(st.fx, 760, 560); popWord(st.top, 900, 470, "ねむりぐすり！", "#8E5AA8", 70);
    await wait(.6); think(st.top, 1250, 330, inner => { const m = pup(inner, makeMichael, 1250, 470, .55, -1); m.happy = 1; });
  },
  async st => { // きょうは だいじな ひ
    const S = st.sa; st.day.setAttribute("opacity", 1); st.moon.setAttribute("opacity", 0); st.ki.sp.lean.t = 40; st.ki.sp.eye.t = .1; S.x = 760; S.sp.armR.t = 0;
    think(st.top, 1150, 340, inner => { crownShape(inner, 1150, 380, 1.3); popWord(inner, 1150, 440, "きょう！", "#C9353E", 46, true); }); talk(S, 1.4); sweat(st.fx, 840, 600);
  },
  async st => { // ミヒャエルが おうさまに
    const S = st.sa, R = st.ru; st.day.setAttribute("opacity", 1); st.moon.setAttribute("opacity", 0); st.ki.sp.lean.t = 40; st.ki.sp.eye.t = .1; S.x = 760;
    think(st.top, 1150, 340, inner => { const m = pup(inner, makeMichael, 1150, 480, .55, -1); m.crown(1); m.happy = 1; }); await wait(.6); [S, R, st.fr].forEach(c => { c.sp.head.t = 12; c.sp.headY.t = 6; }); sweat(st.fx, 1000, 580); sweat(st.fx, 480, 600);
  },
  async st => { // おうさまの ふりを して ください
    const S = st.sa, R = st.ru; st.day.setAttribute("opacity", 1); st.moon.setAttribute("opacity", 0); st.ki.sp.lean.t = 40; st.ki.sp.eye.t = .1; S.x = 760; [S, R, st.fr].forEach(c => { c.sp.head.t = 0; c.sp.headY.t = 0; });
    S.face = 1; await S.walkTo(1080, .8); S.face = -1; R.x = 940; R.face = 1; await tw(R, "x", 1240, .6); R.face = -1; S.face = 1; S.sp.armR.t = -90; talk(S, 1.6); popWord(st.top, 1160, 470, "おねがい！", "#3E5A8A", 70); R.surprise();
  },
  async st => { // やりましょう！
    const R = st.ru, S = st.sa, F = st.fr; st.day.setAttribute("opacity", 1); st.moon.setAttribute("opacity", 0); st.ki.sp.lean.t = 40; st.ki.sp.eye.t = .1; S.x = 1080; R.x = 1240; R.face = -1; S.sp.armR.t = 0;
    R.sp.armR.t = -160; R.happy = 1; R.hop(.7); talk(R, 1); sparkleBurst(st.fx, 1240, 640, 12); await wait(.5); S.joy(1200); F.joy(1200); popWord(st.top, 1240, 470, "まかせて！", "#E5655A", 80);
  },
];
const ACTS_Z3 = [
  async st => { // おうさまの ふくに きがえる（ふくそう）
    const R = st.ru; st.ki.sp.lean.t = 40; st.ki.sp.eye.t = .1; st.day.setAttribute("opacity", 1); st.moon.setAttribute("opacity", 0);
    st.sa.x = 1100; R.x = 1400; R.face = -1; smokeBurst(st.fx, 1400, 800, .6); await wait(.5); R.setOutfit("king"); sparkleBurst(st.top, 1400, 700, 16); popWord(st.top, 1400, 460, "きがえ！", "#E2B84E", 80); R.joy(1200);
  },
  async st => { // みやこへ むかう（ばしゃ）
    st.fr.x = -300; st.fr.walkTo(1380, 3.2); await tw(st.o, "x", 640, 3.4, ease.out);
  },
  async st => { // まちの ひとが はたを ふる
    let t = 0; st.crowd.forEach((c, i) => c.extra.push(dt => { t += dt / 6; c.sp.armR.t = -130 + Math.sin(t * 8 + i) * 30; })); await tw(st.o, "x", 760, 3, ease.out);
  },
  async st => { // ばんざい
    st.o.x = 760; st.ruOut.root.setAttribute("opacity", 1); st.ru.root.setAttribute("opacity", 0); const R = st.ruOut; R.x = 760; R.y = 960; await tw(R, "x", 900, .6); R.face = 1; R.sp.armR.t = -150; R.happy = 1;
    for (let i = 0; i < 3; i++) { st.crowd.forEach((c, j) => { if ((i + j) % 2 === 0) c.hop(.6); }); popWord(st.top, 400 + i * 400, 470 + (i % 2) * 40, "ばんざい！", "#C9353E", 70); await wait(.45); } hearts(st.fx);
  },
  async st => { await st.ru.walkTo(760, 2.6); st.ru.face = 1; chime(); }, // せいどうで おまつりが はじまる
  async st => { // かんむりを のせる（山場）
    const R = st.ru, P = st.pr, C = st.cam, o = st.co; R.x = 760; R.face = 1; o.x = 940; o.y = 560; st.cr.setAttribute("opacity", 1); P.sp.armL.t = 150; P.sp.armR.t = -150; await wait(.6);
    C.cx = 780; C.cy = 650; tw(C, "z", 1.4, .8); await Promise.all([tw(o, "x", 760, 1.2, ease.io), tw(o, "y", 650, 1.2, ease.io)]);
    st.cr.setAttribute("opacity", 0); R.crown(1); P.sp.armL.t = 0; P.sp.armR.t = 0;
    const ry = rays(st.fx, 760, 640, 20); tw(ry, "op", .55, .3); flash(st.top, .8); chime(); sparkleBurst(st.top, 800, 640, 20); popWord(st.top, 800, 450, "ばんざい！", "#C9353E", 110); hearts(st.top); R.happy = 1;
    await wait(1.4); tw(ry, "op", .2, .8); await tw(C, "z", 1, .8);
  },
  async st => { // ミヒャエル びっくり
    const M = st.mi; st.ru.x = 760; st.ru.crown(1); st.ru.happy = 1; st.cr.setAttribute("opacity", 0); M.bigSurprise(st.fx, M.x, 600); popWord(st.top, 1300, 470, "どうして！？", "#8E5AA8", 80); sweat(st.fx, 1370, 640); tw(st.pr, "x", 1120, .8); await wait(.8); M.sp.armL.t = 60; M.sp.armR.t = -60;
  },
  async st => { // そばに フラビアひめ
    const F = st.fl, R = st.ru; R.x = 760; R.crown(1); R.happy = 0; st.pr.x = 1120; st.mi.sp.armL.t = 0; st.mi.sp.armR.t = 0; await F.walkTo(960, 1.6); F.face = -1; R.face = 1; sparkleBurst(st.fx, 960, 640, 10, ["#FFB3C1", "#FFFFFF", "#FFE27A"]);
  },
  async st => { const F = st.fl; F.x = 960; st.pr.x = 1120; st.ru.crown(1); st.ru.face = 1; F.happy = 1; F.sp.head.t = -8; hearts(st.fx); await wait(.4); st.ru.happy = 1; }, // ひめが にっこり
  async st => { // だれも きづかない
    const R = st.ru, S = st.sa, Fr = st.fr; st.fl.x = 960; st.pr.x = 1120; R.crown(1); R.happy = 1; S.happy = 1; Fr.happy = 1; S.sp.head.t = 14; await wait(.5); popWord(st.fx, 380, 560, "ほっ", "#5B8DD6", 60); popWord(st.fx, 200, 580, "ほっ", "#5B8DD6", 60); S.joy(1200); Fr.joy(1200); sparkleBurst(st.top, 800, 600, 12);
  },
];

const ACTS_Z4 = [
  async st => { await Promise.all([st.ru.walkTo(560, 2), st.sa.walkTo(380, 2)]); st.ru.face = 1; st.sa.face = 1; }, // よる、しかの いえへ もどる
  async st => { // いれかわる ため
    st.ru.x = 560; st.sa.x = 380; think(st.top, 700, 330, inner => { const a = pup(inner, () => makeKing("king"), 620, 470, .5, 1), b = pup(inner, () => makeRudolf("tabi"), 780, 470, .5, -1); el("path", { d: "M650 330 Q700 290 750 330 M750 330 l-14 -4 M750 330 l-4 -14", ...NOF, ...SK(5) }, inner); }); talk(st.sa, 1.4);
  },
  async st => { // からっぽ！
    const R = st.ru, S = st.sa; R.x = 560; S.x = 380; await R.walkTo(760, .8); R.face = 1; R.sp.head.t = -10; await wait(.4); R.sp.head.t = 10; await wait(.4); R.sp.head.t = 0; R.bigSurprise(st.fx, 760, 560); S.bigSurprise(null); popWord(st.top, 800, 460, "いない！", "#E5404F", 100); st.cam.shake = .5;
  },
  async st => { // ヨーゼフが しばられて いた
    const R = st.ru, J = st.jo; R.x = 760; st.sa.x = 380; J.sp.eye.t = 1.3; sweat(st.fx, 1140, 640); popWord(st.fx, 1080, 560, "んー！", "#8B6342", 70); await R.walkTo(940, .8); R.face = 1; R.sp.armR.t = -40; await wait(.6); const o = { v: 1 }; TICK.add(() => st.rope.setAttribute("opacity", o.v.toFixed(2))); await tw(o, "v", 0, .6); J.sp.jump.t = 0; J.hop(.5);
  },
  async st => { // つれて いかれました！
    const J = st.jo; st.rope.setAttribute("opacity", 0); J.sp.jump.t = 0; st.ru.x = 940; J.sp.armL.t = 130; J.sp.armR.t = -130; talk(J, 1.8); popWord(st.top, 1080, 460, "たいへん！", "#E5404F", 80); await wait(1.2); J.sp.armL.t = 0; J.sp.armR.t = 0;
  },
  async st => { // ミヒャエルの けらい
    st.rope.setAttribute("opacity", 0); st.jo.sp.jump.t = 0; st.ru.x = 940;
    think(st.top, 640, 330, inner => { const a = pup(inner, makeGuard, 520, 480, .45, 1), b = pup(inner, makeGuard, 760, 480, .45, 1), k = pup(inner, () => makeKing("king"), 640, 440, .42, 1); k.sp.lean.t = -80; k.sp.eye.t = .1; a.sp.armR.t = -150; b.sp.armL.t = 150; });
  },
  async st => { await Promise.all([st.ru.walkTo(500, 2), st.sa.walkTo(330, 2)]); st.sa.face = 1; st.ru.face = 1; st.sa.sp.armR.t = -100; talk(st.sa, 1.4); }, // ゼンダじょうに いる
  async st => { // ほりに かこまれた おしろ
    const C = st.cam; st.ru.x = 500; st.sa.x = 330; st.sa.sp.armR.t = -100; C.cx = 1150; C.cy = 560; await tw(C, "z", 2, 1.4); sparkleBurst(st.fx, 1150, 660, 10, ["#BFE1EE", "#FFFFFF"]); popWord(st.top, 1150, 500, "ゼンダじょう", "#5A4A6A", 40); await wait(1.4); await tw(C, "z", 1, 1);
  },
  async st => { const R = st.ru; R.crownG.setAttribute("opacity", 0); await R.walkTo(800, 0); R.sp.armR.t = -150; await wait(.4); R.crown(1); R.sp.armR.t = 0; sparkleBurst(st.fx, 800, 640, 10); st.sa.sp.head.t = 10; st.fr.sp.head.t = 10; }, // もうすこし ふりを つづける
  async st => { // かならず たすけだす
    const R = st.ru; R.crown(1); R.sp.armR.t = -160; R.hop(.6); talk(R, 1.2); const ry = rays(st.fx, 800, 640, 18); tw(ry, "op", .45, .4); popWord(st.top, 800, 440, "かならず！", "#C9353E", 90); st.sa.joy(1200); st.fr.joy(1200);
  },
];
const ACTS_Z5 = [
  async st => { // おうさまの しごと
    const R = st.ru; R.crown(1); R.x = 800; const desk = el("g", {}, st.fx); el("rect", { x: 600, y: 860, width: 400, height: 30, rx: 6, fill: "#B5733C", ...SK(4) }, desk); el("path", { d: "M630 890 V990 M970 890 V990", stroke: "#8B5E34", "stroke-width": 18 }, desk);
    for (let i = 0; i < 4; i++) el("rect", { x: 880 + i * 4, y: 840 - i * 10, width: 80, height: 14, fill: "#FFFDF4", ...SK(2.5) }, desk); st.desk = desk;
    R.sp.armR.t = -40; let ph = 0; st.write = 1; R.extra.push(dt => { if (!st.write) return; ph += dt * 10; R.sp.armR.t = -40 + Math.sin(ph) * 10; }); await wait(1.6); st.write = 0; R.sp.armR.t = 0; R.happy = 1;
  },
  async st => { // こまって いる ひとを たすける
    const R = st.ru; R.crown(1); if (st.desk) st.desk.remove(); st.fr.walkTo(1480, 1); const old = pup(st.fx, () => makeTown(1, "#D9D6D2"), 1900, 980, .95, -1); st.old = old; await old.walkTo(1060, 1.4); old.face = -1; old.sp.head.t = 14; sweat(st.fx, 1120, 620); talk(old, 1);
    await wait(1); R.sp.armR.t = -70; const bag = el("g", {}, st.fx); el("path", { d: "M-24 0 Q-30 -40 0 -44 Q30 -40 24 0 Z", fill: "#C9A27A", ...SK(3.5) }, bag); el("path", { d: "M-12 -40 L12 -40", stroke: "#8B6342", "stroke-width": 5 }, bag); const b = { x: 880, y: 880 }; TICK.add(() => bag.setAttribute("transform", `translate(${b.x.toFixed(1)} ${b.y.toFixed(1)})`)); await tw(b, "x", 1010, .6); old.sp.head.t = 0; old.happy = 1; old.hop(.5); R.sp.armR.t = 0;
  },
  async st => { // まちの ひとは だいよろこび
    const R = st.ru; R.crown(1); if (st.desk) st.desk.remove(); const ppl = [[1900, () => makeLadyE({ hair: "#8A5A3A", dress: "#E8C46A" })], [2050, () => makeTown(2, "#3B2E2A")], [-300, () => makeTown(1)], [-450, () => makeLadyE({ hair: "#C8502E", dress: "#9CCB78" })]].map(([x, mk]) => pup(st.fx, mk, x, 1000, .9, x > 800 ? -1 : 1));
    await Promise.all(ppl.map((c, i) => c.walkTo([1210, 1345, 300, 160][i], 1.4))); ppl.forEach(c => { c.face = c.x > 800 ? -1 : 1; c.joy(1500); }); hearts(st.top); popWord(st.top, 800, 440, "ばんざい！", "#C9353E", 90); R.happy = 1;
  },
  async st => { const R = st.ru, F = st.fl; R.sp.armR.t = -70; F.sp.armL.t = 70; st.notesG = el("g", {}, st.fx); notes(st.notesG, 800, 520); st.pairs.forEach(([m, l]) => { m.happy = 1; l.happy = 1; }); await wait(.4); R.happy = 1; F.happy = 1; }, // ぶとうかいで おどる
  async st => { // くるくる
    const R = st.ru, F = st.fl; const o = { a: 0 }; TICK.add(() => { if (!st.spin) return; R.x = 800 - Math.cos(o.a) * 110; F.x = 800 + Math.cos(o.a) * 110; R.face = Math.sin(o.a) > 0 ? 1 : 1; F.face = -1; R.y = 980 + Math.sin(o.a) * 14; F.y = 980 - Math.sin(o.a) * 14; });
    st.spin = 1; let t = 0; st.pairs.forEach(([m, l, x]) => { m.extra.push(dt => { t += dt / 4; m.x = x - 50 + Math.sin(t * 5) * 20; l.x = x + 50 - Math.sin(t * 5) * 20; }); });
    await tw(o, "a", Math.PI * 4, 3, ease.io); st.spin = 0; R.x = 690; F.x = 910; R.y = 980; F.y = 980; R.face = 1; F.face = -1; sparkleBurst(st.top, 800, 640, 14, ["#FFB3C1", "#FFFFFF", "#FFE27A"]);
  },
  async st => { const F = st.fl; st.ru.x = 690; F.x = 910; F.happy = 1; talk(F, 1.8); hearts(st.fx); popWord(st.top, 1000, 460, "すてき", "#E8869A", 70); }, // やさしくて すてき
  async st => { const R = st.ru; R.x = 690; st.fl.x = 910; R.happy = 1; const h = st.heart = el("path", { d: "M0 0 Q-40 -40 -20 -60 Q0 -70 0 -46 Q0 -70 20 -60 Q40 -40 0 0 Z", fill: "#E5404F", ...SK(4) }, st.top); let t = 0; TICK.add(dt => { t += dt; const s = 1.4 + Math.sin(t * 8) * .25; h.setAttribute("transform", `translate(690 560) scale(${s.toFixed(2)})`); }); blip(500, 800, .2, "sine", .06); }, // だいすきに なる
  async st => { // ほんとうの ことは いえない
    const R = st.ru; if (st.heart) st.heart.remove(); if (st.notesG) st.notesG.remove(); R.sp.armR.t = 0; st.fl.sp.armL.t = 0; st.fl.happy = 0; R.x = 690; st.fl.x = 910; R.happy = 0; /* おんがくが とまる */ R.sp.head.t = 12; R.sp.headY.t = 6; sweat(st.fx, 620, 600);
    think(st.top, 420, 330, inner => { const k = pup(inner, () => makeKing("ragged"), 420, 470, .48, 1); k.sp.jump.t = 30; k.sp.head.t = 14; el("path", { d: "M300 400 V490 M330 400 V490 M510 400 V490 M540 400 V490", stroke: "#6E6470", "stroke-width": 6 }, inner); });
  },
  async st => { // わたしは ほんものでは ない
    const R = st.ru; R.x = 690; st.fl.x = 910; R.sp.head.t = 12; R.sp.headY.t = 6;
    think(st.top, 420, 330, inner => { pup(inner, () => makeRudolf("tabi"), 420, 470, .5, 1); popWord(inner, 540, 330, "？", "#5B8DD6", 60, true); });
    talk(R, 1.6);
  },
  async st => { const R = st.ru; R.x = 690; st.fl.x = 910; R.sp.head.t = 16; R.sp.headY.t = 8; await wait(.5); popWord(st.fx, 600, 560, "はあ……", "#7A8BB0", 70); R.sp.lean.t = 6; R.sp.armL.t = 10; R.sp.armR.t = -10; st.fl.sp.head.t = -10; }, // ためいき
];
