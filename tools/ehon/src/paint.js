/* ================= 描いた 背景（ekaki で 生成した 水彩の 絵）＋ くうきの うごき =================
   ももたろう その1 の 5場面を、ベクターの 背景から 描いた 背景に おきかえる。
   人物は これまでの パペット（うごかせる）を そのまま つかい、足もとの かげ・光の いろあい・
   ゆれる くさ・ひかりの つぶ・かわの きらめき などで 絵に なじませる。 */
const PAINT_DIR = "img/";
function paintBg(g, file, opt = {}) { // 背景の 絵。ゆっくり ズーム（ケン・バーンズ）
  const wrap = el("g"); g.insertBefore(wrap, g.firstChild);
  const B = opt.box || [-48, -30, 1696, 1060];
  const im = el("image", { href: PAINT_DIR + file, x: B[0], y: B[1], width: B[2], height: B[3], preserveAspectRatio: "xMidYMid slice" }, wrap); wrap.im = im;
  const k = { t: 0, z0: opt.z0 || 1, z1: opt.z1 || 1.035, dur: opt.dur || 26, cx: opt.cx || 800, cy: opt.cy || 600, dx: opt.dx || 0 };
  TICK.add(dt => { k.t = Math.min(k.dur, k.t + dt); const p = k.t / k.dur, z = k.z0 + (k.z1 - k.z0) * p, x = k.dx * p;
    wrap.setAttribute("transform", `translate(${(k.cx + x).toFixed(2)} ${k.cy}) scale(${z.toFixed(4)}) translate(${-k.cx} ${-k.cy})`); });
  return wrap;
}
function softBlur(id, sd) { if (!document.getElementById(id)) { const f = el("filter", { id, x: "-50%", y: "-50%", width: "200%", height: "200%" }, defs); el("feGaussianBlur", { stdDeviation: sd }, f); } return `url(#${id})`; }
function tintFilter(id, m) { // 人物の いろを 場面の 光に あわせる（feColorMatrix）
  if (!document.getElementById(id)) { const f = el("filter", { id, "color-interpolation-filters": "sRGB" }, defs); el("feColorMatrix", { type: "matrix", values: m }, f); }
  return `url(#${id})`;
}
const TINT_EVE = "1.02 .06 0 0 .03  .02 .9 0 0 .01  0 0 .78 0 0  0 0 0 1 0"; // ゆうひ
const TINT_ROOM = "1 .04 0 0 .02  0 .96 0 0 .01  0 0 .86 0 0  0 0 0 1 0"; // へやの あかり
function groundShadow(layer, p, w = 78, op = .26) { // 足もとの かげ（とぶと 小さく うすく）
  const e = el("ellipse", { rx: w, ry: w * .2, fill: "#3B2A1A", opacity: op, filter: softBlur("shBlur", 6) }, layer);
  TICK.add(() => { const lift = Math.max(0, -(p.sp ? p.sp.jump.v : 0)) / 120, s = p.s * (1 - Math.min(.5, lift));
    e.setAttribute("transform", `translate(${p.x.toFixed(1)} ${(p.y + 4 * p.s).toFixed(1)}) scale(${s.toFixed(3)})`); const o = p.root.getAttribute("opacity"), vis = (o == null ? 1 : +o) * (p.root.getAttribute("display") === "none" ? 0 : 1);
    e.setAttribute("opacity", (op * vis * (1 - Math.min(.7, lift))).toFixed(3)); });
  return e;
}
function motes(g, n, box, col = "#FFF6D0", r = [2, 5]) { // ひかりの つぶ（ほこり・かふん）が ふわふわ
  const L = el("g", { filter: softBlur("moteBlur", 1.2) }, g);
  for (let i = 0; i < n; i++) {
    const c = el("circle", { r: r[0] + Math.random() * (r[1] - r[0]), fill: col }, L);
    let x = box[0] + Math.random() * box[2], y = box[1] + Math.random() * box[3], ph = Math.random() * 6, v = 6 + Math.random() * 12;
    TICK.add(dt => { ph += dt * (.6 + i % 3 * .2); x += Math.sin(ph * .7) * dt * 14; y -= v * dt * .5; if (y < box[1]) y = box[1] + box[3];
      c.setAttribute("cx", x.toFixed(1)); c.setAttribute("cy", (y + Math.sin(ph) * 6).toFixed(1)); c.setAttribute("opacity", (.25 + .55 * (.5 + .5 * Math.sin(ph * 1.7))).toFixed(2)); });
  }
  return L;
}
function swayGrass(g, x0, x1, y, n, cols = ["#6FA34A", "#86B85A", "#9CC86A"], h = [50, 110]) { // てまえで ゆれる くさ（風）
  const L = el("g", {}, g), blades = [];
  for (let i = 0; i < n; i++) {
    const x = x0 + (x1 - x0) * (i + Math.random() * .8) / n, hh = h[0] + Math.random() * (h[1] - h[0]), w = 7 + Math.random() * 7, yy = y + Math.random() * 40;
    blades.push({ e: el("path", { fill: cols[i % cols.length], opacity: .92 }, L), x, y: yy, h: hh, w, ph: Math.random() * 6 });
  }
  TICK.add(() => { const t = now(); blades.forEach(b => { const s = Math.sin(t * 1.6 + b.x * .004 + b.ph * .3) * .5 + Math.sin(t * 3.1 + b.ph) * .15, tx = b.x + s * b.h * .45;
    b.e.setAttribute("d", `M${(b.x - b.w).toFixed(1)} ${b.y} Q${(b.x + s * b.h * .15).toFixed(1)} ${(b.y - b.h * .55).toFixed(1)} ${tx.toFixed(1)} ${(b.y - b.h).toFixed(1)} Q${(b.x + s * b.h * .2 + 2).toFixed(1)} ${(b.y - b.h * .5).toFixed(1)} ${(b.x + b.w).toFixed(1)} ${b.y} Z`); }); });
  return L;
}
function softClouds(g, list) { // うすい くもが ゆっくり ながれる（描いた そらに かさねる）
  const L = el("g", { filter: softBlur("cloudBlur", 14), opacity: .55 }, g);
  list.forEach(([x, y, s, v]) => { const c = el("g", {}, L); [[0, 0, 110, 40], [-80, 14, 70, 30], [80, 12, 80, 32], [20, -24, 70, 34]].forEach(([dx, dy, rx, ry]) => el("ellipse", { cx: dx, cy: dy, rx, ry, fill: "#FFFFFF" }, c));
    let X = x; TICK.add(dt => { X += v * dt; if (X > 1850) X = -260; c.setAttribute("transform", `translate(${X.toFixed(1)} ${y}) scale(${s})`); }); });
  return L;
}
function smoke(g, x, y) { // えんとつの けむり
  const L = el("g", { filter: softBlur("smokeBlur", 7) }, g); const ps = [];
  for (let i = 0; i < 7; i++) ps.push({ e: el("circle", { fill: "#FFFFFF" }, L), t: i / 7 * 4 });
  TICK.add(dt => ps.forEach(p => { p.t = (p.t + dt) % 4; const k = p.t / 4; p.e.setAttribute("cx", (x + Math.sin(k * 5) * 14 + k * 60).toFixed(1)); p.e.setAttribute("cy", (y - k * 220).toFixed(1));
    p.e.setAttribute("r", (10 + k * 34).toFixed(1)); p.e.setAttribute("opacity", (Math.sin(Math.PI * k) * .5).toFixed(2)); }));
}
function sunBeams(g, x, y, list, col = "#FFF4C8", op = .22) { // ひかりの すじ（ゆっくり いきづく）
  const L = el("g", { filter: softBlur("beamBlur", 10) }, g);
  const bs = list.map(([a, w, len]) => el("path", { d: `M${x} ${y} L${x + Math.cos(a - w) * len} ${y + Math.sin(a - w) * len} L${x + Math.cos(a + w) * len} ${y + Math.sin(a + w) * len} Z`, fill: col }, L));
  TICK.add(() => { const t = now(); bs.forEach((b, i) => b.setAttribute("opacity", (op * (.6 + .4 * Math.sin(t * .8 + i * 1.7))).toFixed(3))); });
  return L;
}
function waterGlints(g, x0, x1, y0, y1, n) { // かわの きらめき・ながれ
  const L = el("g", {}, g), gs = [];
  for (let i = 0; i < n; i++) gs.push({ e: el("path", { d: "M0 0 q18 -5 36 0", fill: "none", stroke: "#FFFFFF", "stroke-width": 3 + (i % 3), "stroke-linecap": "round" }, L),
    x: x0 + Math.random() * (x1 - x0), y: y0 + Math.random() * (y1 - y0), v: 30 + Math.random() * 40, ph: Math.random() * 6, s: .7 + Math.random() * .9 });
  TICK.add(dt => gs.forEach(q => { q.x += q.v * dt; q.ph += dt * 1.3; if (q.x > x1) { q.x = x0 - 40; q.y = y0 + Math.random() * (y1 - y0); }
    q.e.setAttribute("transform", `translate(${q.x.toFixed(1)} ${q.y.toFixed(1)}) scale(${q.s} 1)`); q.e.setAttribute("opacity", Math.max(0, Math.sin(q.ph) * .8).toFixed(2)); }));
  return L;
}
function fallLeaves(g, n, cols = ["#9CC86A", "#C9B04E", "#7DB55A"]) { // こずえから はっぱが ひらひら
  const L = el("g", {}, g);
  for (let i = 0; i < n; i++) {
    const c = el("path", { d: "M0 -10 Q8 0 0 10 Q-8 0 0 -10 Z", fill: cols[i % cols.length], opacity: .9 }, L);
    let x = 900 + Math.random() * 700, y = -40 - Math.random() * 600, v = 40 + Math.random() * 40, ph = Math.random() * 6;
    TICK.add(dt => { y += v * dt; ph += dt * 2.2; x -= dt * 26; if (y > 1060) { y = -40; x = 900 + Math.random() * 700; }
      c.setAttribute("transform", `translate(${(x + Math.sin(ph) * 50).toFixed(1)} ${y.toFixed(1)}) rotate(${(Math.sin(ph) * 70).toFixed(1)}) scale(${(.8 + .5 * Math.abs(Math.sin(ph * .5))).toFixed(2)} 1)`); });
  }
}
function vignette(g, col = "#3B2A1A", op = .32) { // まわりを すこし くらく（絵本の ページらしく）
  el("rect", { x: -100, y: -100, width: 1800, height: 1200, fill: gradR("vigG" + col.slice(1), [[0, col, 0], [.62, col, 0], [1, col, op]], .5, .45, .75), "pointer-events": "none" }, g);
}
function paintChars(g, tint) { const c = el("g", {}, g); if (tint) c.setAttribute("filter", tint); return c; }
function paintPattern(file, dy = 0) { // 描いた 絵と ぴったり かさなる 塗り（人物を 絵の 一部で かくす とき）。dy＝つかう グループの ずれ
  const id = "pat_" + file.replace(/\W/g, "_") + (dy ? "_" + dy : ""); if (!document.getElementById(id)) { const p = el("pattern", { id, patternUnits: "userSpaceOnUse", x: -48, y: -30 - dy, width: 1696, height: 1060 }, defs);
    el("image", { href: PAINT_DIR + file, x: 0, y: 0, width: 1696, height: 1060, preserveAspectRatio: "xMidYMid slice" }, p); } return `url(#${id})`; }
function preloadPaint(files) { files.forEach(f => { const i = new Image(); i.src = PAINT_DIR + f; if (i.decode) i.decode().catch(() => {}); (preloadPaint.keep = preloadPaint.keep || []).push(i); }); } // decode まで すませて おく

Object.assign(SCENES, {
  sato(g) {
    paintBg(g, "m1_sato.jpg", { z1: 1.04, cy: 700 });
    softClouds(g, [[150, 150, 1.2, 9], [1000, 110, 1, 6], [1500, 210, .8, 12]]); birds(g);
    smoke(g, 1214, 268);
    sunBeams(g, 240, -60, [[1.05, .05, 1300], [1.25, .04, 1300], [.85, .035, 1200]], "#FFF8D8", .2);
    const shade = el("g", {}, g), cl = paintChars(g);
    const jii = makeJii(), baa = makeBaa(); cl.appendChild(jii.root); cl.appendChild(baa.root);
    place2(jii, 560, 880, 1.2, 1); place2(baa, 730, 888, 1.2, -1); groundShadow(shade, jii); groundShadow(shade, baa);
    swayGrass(g, -40, 380, 965, 26); swayGrass(g, 1180, 1660, 970, 30);
    motes(g, 22, [0, 300, 1600, 700]); vignette(g);
    return { jii, baa };
  },
  yama(g) {
    paintBg(g, "m1_yama.jpg", { z1: 1.05, cx: 1000, cy: 700, dx: -20 });
    softClouds(g, [[300, 140, 1, 8], [1100, 190, .8, 11]]);
    fallLeaves(g, 10);
    const shade = el("g", {}, g), cl = paintChars(g), kusa = el("g", {}, g);
    const jii = makeJii(); cl.appendChild(jii.root);
    const back = shiba(el("g", { transform: "translate(-58 -118) rotate(-12)" })); jii.body.insertBefore(back.parentNode, jii.body.firstChild);
    sickle(el("g", { transform: `translate(${jii.armR.hx} ${jii.armR.hy}) rotate(100)` }, jii.armR.hand));
    place2(jii, -120, 920, 1.2, 1); groundShadow(shade, jii);
    swayGrass(g, -40, 520, 985, 26, ["#7FB04F", "#94C25E", "#A9CF72"]); swayGrass(g, 1180, 1660, 990, 22, ["#A08A4E", "#7FA84E", "#B5A35E"], [70, 150]);
    motes(g, 12, [0, 200, 1600, 700], "#FFFBE6", [2, 4]); vignette(g);
    return { jii, kusa, cutX: 900, cutY: 800 };
  },
  kawa(g) {
    paintBg(g, "m1_kawa.jpg", { z1: 1.03, cy: 600 });
    softClouds(g, [[250, 90, .9, 10], [1150, 120, 1, 7]]); birds(g);
    const water = el("g", {}, g), front = el("g", {}, g);
    waterGlints(water, -40, 1660, 470, 660, 26);
    const cp = el("clipPath", { id: "wclip" }, defs); el("rect", { x: -200, y: -200, width: 2000, height: 860 }, cp);
    const pw = el("g", { "clip-path": "url(#wclip)" }, water);
    const peach = makePeach(); pw.appendChild(peach.root); peach.x = -260; peach.y = 646; peach.s = .62;
    const foam = el("g", { filter: softBlur("foamBlur", 2) }, water); el("path", { d: "M-74 0 Q-40 -12 0 -4 Q40 -12 74 0 Q40 8 0 4 Q-40 8 -74 0 Z", fill: "#F2FBFE", opacity: .9 }, foam);
    TICK.add(() => { peach.update(now()); foam.setAttribute("transform", `translate(${peach.x.toFixed(1)} ${(peach.y - 14).toFixed(1)}) scale(${(.9 + Math.sin(now() * 3) * .06).toFixed(3)} 1)`); });
    const shade = el("g", {}, front);
    const tub = tarai(el("g", {}, front)); tub.parentNode.setAttribute("transform", "translate(985 880) scale(.95)");
    el("ellipse", { cx: 985, cy: 884, rx: 120, ry: 20, fill: "#3B2A1A", opacity: .22, filter: softBlur("shBlur", 6) }, shade);
    const baa = makeBaa(); front.appendChild(baa.root); place2(baa, 1820, 900, 1.25, -1); groundShadow(shade, baa);
    swayGrass(front, -40, 420, 985, 24); swayGrass(front, 1250, 1660, 990, 22);
    vignette(g, "#2A3A44", .28);
    return { baa, peach, water, front, fx: el("g", {}, g), cam: camera(g), rippleY: 632 };
  },
  michi(g) {
    paintBg(g, "m1_michi.jpg", { z1: 1.04, cx: 1300, cy: 300 });
    softClouds(g, [[300, 140, .9, 6], [900, 200, .7, 9]]);
    const sun = el("circle", { cx: 1300, cy: 175, r: 140, fill: "#FFE4A8", filter: softBlur("sunBlur", 30) }, g);
    TICK.add(() => sun.setAttribute("opacity", (.45 + .15 * Math.sin(now() * .9)).toFixed(3)));
    birds(g);
    const shade = el("g", {}, g), cl = paintChars(g, tintFilter("tEve", TINT_EVE));
    const baa = makeBaa(); cl.appendChild(baa.root);
    const peach = makePeach(); baa.body.insertBefore(peach.root, baa.body.firstChild); peach.x = -86; peach.y = -30; peach.s = .72; TICK.add(() => peach.update(now()));
    el("path", { d: "M-30 -150 Q10 -110 30 -60", fill: "none", stroke: "#C9A060", "stroke-width": 8, "stroke-linecap": "round" }, baa.body);
    baa.sp.armL.t = -10; baa.sp.armR.t = -30; baa.swing = .5; baa.sp.lean.t = 6;
    place2(baa, -150, 930, 1.12, 1);
    const ls = el("ellipse", { rx: 150, ry: 18, fill: "#3B2A1A", opacity: .28, filter: softBlur("shBlur", 6) }, shade); // ゆうひの ながい かげ
    TICK.add(() => ls.setAttribute("transform", `translate(${(baa.x - 110 * baa.s).toFixed(1)} ${(baa.y + 4).toFixed(1)}) scale(${baa.s})`));
    swayGrass(g, 900, 1660, 975, 34, ["#8FA84A", "#A7B85A", "#C2B862"], [60, 130]);
    motes(g, 16, [600, 300, 1000, 600], "#FFE7B0", [2, 4]);
    el("rect", { x: -100, y: -100, width: 1800, height: 1200, fill: "#FF9A4A", opacity: .07, "pointer-events": "none" }, g);
    vignette(g, "#5A2A10", .35);
    return { baa, peach };
  },
  ie(g) {
    const camG = el("g", {}, g);
    paintBg(camG, "m1_ie.jpg", { z1: 1.02, cy: 600 });
    sunBeams(camG, 800, 300, [[1.45, .12, 900], [1.7, .09, 900], [1.2, .08, 900]], "#FFF2C4", .28);
    const glowWin = el("rect", { x: 560, y: 250, width: 490, height: 400, fill: "#FFF8E0", filter: softBlur("winBlur", 26), opacity: .35 }, camG);
    TICK.add(() => glowWin.setAttribute("opacity", (.3 + .08 * Math.sin(now() * .7)).toFixed(3)));
    const rayG = el("g", {}, camG);
    const glow = el("circle", { cx: 800, cy: 760, r: 260, fill: gradR("glowG", [[0, "#FFF6C2", .95], [1, "#FFF6C2", 0]]), opacity: 0 }, camG);
    const shade = el("g", {}, camG), mid = paintChars(camG, tintFilter("tRoom", TINT_ROOM));
    const peach = makePeach(); mid.appendChild(peach.root); peach.x = 800; peach.y = 880; peach.s = 1.0; TICK.add(() => peach.update(now()));
    el("ellipse", { cx: 800, cy: 884, rx: 130, ry: 22, fill: "#3B2A1A", opacity: .25, filter: softBlur("shBlur", 6) }, shade);
    const baby = makeBaby(); peach.inside.appendChild(baby.root); place2(baby, 0, -20, 0.001, 1);
    const jii = makeJii(), baa = makeBaa(); mid.appendChild(jii.root); mid.appendChild(baa.root);
    place2(jii, 470, 920, 1.22, 1); place2(baa, 1140, 930, 1.22, -1); groundShadow(shade, jii); groundShadow(shade, baa);
    const kn = el("g", { transform: `translate(${jii.armR.hx} ${jii.armR.hy}) rotate(150)`, opacity: 0 }, jii.armR.hand); knife(kn);
    motes(camG, 26, [560, 260, 520, 700], "#FFF6D6", [2, 4.5]);
    vignette(camG, "#2A1A0E", .4);
    const cam = camera(camG), ray = rays(rayG, 800, 780);
    return { jii, baa, peach, baby, glow, kn, cam, ray, fx: el("g", {}, camG), top: el("g", {}, g), meimei: [1265, 430, .82] };
  },
});
const PAINTED = { momotaro: ["m1_sato.jpg", "m1_yama.jpg", "m1_kawa.jpg", "m1_michi.jpg", "m1_ie.jpg"] };

/* ================= どの 場面でも つかえる「描いた 背景」への おきかえ =================
   PAINT_CFG[場面名] が ある 場面は、もとの 場面を つくる ときに 背景の 部品（sky・山・木・bg○○ など）を
   見えない グループに しまい、かわりに 描いた 絵を いちばん 下に しく。人物・小道具・うごく 部品は そのまま。
   さらに 人物の 足もとの かげ と、場面ごとの くうきの うごき（cfg.fx）を かさねる。 */
let PAINTING = null; // いま おきかえ中の 場面の cfg
const HIDE_H = ["sky", "driftClouds", "mountains", "roundTree", "pine", "tuft", "flower", "house", "river", "rock", "shrub", "cloud", "sea", "island", "moonNight", "bush", "castle", "coral", "seaweed", "lightRays", "ryugu", "lantern", "bigTree", "poohHouse", "castleZenda", "moat", "volcano"]; // ふだん かくす 部品（bg○○ は つねに かくす）
function paperTex() { if (!document.getElementById("paperTex")) { const f = el("filter", { id: "paperTex", x: "-5%", y: "-5%", width: "110%", height: "110%" }, defs);
  el("feTurbulence", { type: "fractalNoise", baseFrequency: ".045", numOctaves: 3, seed: 7, result: "n" }, f); el("feColorMatrix", { in: "n", type: "saturate", values: 0, result: "g" }, f);
  const ct = el("feComponentTransfer", { in: "g", result: "g2" }, f); ["R", "G", "B"].forEach(c => el("feFunc" + c, { type: "linear", slope: .5, intercept: .62 }, ct));
  el("feBlend", { in: "SourceGraphic", in2: "g2", mode: "multiply", result: "m" }, f); el("feComposite", { in: "m", in2: "SourceGraphic", operator: "in" }, f); } return "url(#paperTex)"; }
const PAINT_HID = new WeakMap();
function paintHid(g) { let h = PAINT_HID.get(g); if (!h || h.parentNode !== g) { h = el("g", { display: "none" }); g.insertBefore(h, g.firstChild); PAINT_HID.set(g, h); } return h; }
["sky", "driftClouds", "mountains", "roundTree", "pine", "tuft", "flower", "house", "river", "rock", "shrub", "cloud", "sea", "island", "moonNight", "bush", "castle", "coral", "seaweed", "lightRays", "ryugu", "lantern",
 "bgBallroom", "bgBeach", "bgCathedral", "bgChika", "bgCrater", "bgEngland", "bgForest", "bgHall", "bgHeya", "bgHori", "bgIceland", "bgLodge", "bgMiyako", "bgMountain", "bgPalace", "bgPort", "bgRuriForest",
 "bgSea", "bgShaft", "bgStation", "bgStrelsau", "bgStudy", "bgTrain", "bgTunnel", "bgUnderSea", "bgVillage", "bgZenda", "bigTree", "poohHouse", "rabbitHill", "gorse", "thistle", "zen", "castleZenda", "moat", "volcano", "caveWall", "stalac", "bunting"].forEach(name => {
  const f = window[name]; if (typeof f !== "function") return;
  window[name] = function (g, ...a) { const P = PAINTING;
    if (P && (P.tex || []).includes(name) && g && g.appendChild) { // のこす 部品は 紙の ざらつきで なじませる（かえりちの 要素に フィルター、なければ あたらしく できた ものを つつむ）
      const mark = g.lastChild, r = f.call(this, g, ...a), e = r instanceof Element ? r : r && r.g instanceof Element ? r.g : null;
      if (e && !e.getAttribute("filter")) e.setAttribute("filter", paperTex());
      else if (!e) { const made = []; let n = mark ? mark.nextSibling : g.firstChild; while (n) { made.push(n); n = n.nextSibling; } if (made.length) { const w = el("g", { filter: paperTex() }); g.insertBefore(w, made[0]); made.forEach(m => w.appendChild(m)); } }
      return r; }
    if (P && !/^bg[A-Z]/.test(name) && !(P.hideH || HIDE_H).includes(name)) return f.call(this, g, ...a);
    if (P && !(P.keep || []).includes(name) && g && g.appendChild && (g === P.root || g.parentNode === P.root)) return f.call(this, paintHid(g), ...a); return f.call(this, g, ...a); };
});
function paintScene(name, g) {
  const cfg = PAINT_CFG[name]; cfg.root = g; PAINTING = cfg; let st;
  try { st = ALL_SCENES[name](g); } finally { PAINTING = null; }
  // st に ある 要素・人物を あつめる（これらは けさない）
  const keepEl = new Set(), pups = [];
  const scan = v => { if (!v) return; if (v instanceof Element) keepEl.add(v); else if (Array.isArray(v)) v.forEach(scan); else if (typeof v === "object") { if (v.root instanceof Element && v.sp) pups.push(v); if (v.root instanceof Element) keepEl.add(v.root); } };
  Object.values(st || {}).forEach(scan);
  // ねもとに じかに かかれた 背景の かたち（人物より まえに できた もの）を かくす
  const kids = [...g.children]; const hid = paintHid(g);
  const hasPup = n => pups.some(p => n === p.root || n.contains(p.root));
  for (const n of kids) {
    if (n === hid) continue; if (hasPup(n) && !(cfg.hideAfter || 0)) break;
    if (keepEl.has(n) || (cfg.keepIdx || []).includes(kids.indexOf(n)) || (cfg.keepIf && cfg.keepIf(n))) continue;
    const tag = n.tagName; if (/^(path|rect|circle|ellipse|polygon|polyline)$/.test(tag) || (cfg.hideG && tag === "g" && !hasPup(n))) hid.appendChild(n);
  }
  (cfg.hideIdx || []).forEach(i => { if (kids[i]) hid.appendChild(kids[i]); });
  // 描いた 絵（いちばん 下）
  const base = el("g"); g.insertBefore(base, hid.nextSibling);
  const bgw = paintBg(base, cfg.f, cfg.kb || {});
  // かくした 背景の なかに 人物が いたら（bg○○ が かえした グループ）、とりだして 絵の うえに もどす
  let after = base;
  [...hid.children].forEach(n => { if (hasPup(n)) { after.after(n); after = n; } });
  if (cfg.rescue) cfg.rescue({ hid, g, st, base, bgw, after: () => after });
  const fx = cfg.fx || {};
  const under = el("g", {}, base); // 絵の すぐ うえ（人物の した）
  if (fx.clouds) softClouds(under, fx.clouds);
  if (fx.smoke) smoke(under, ...fx.smoke);
  if (fx.beams) sunBeams(under, ...fx.beams);
  if (fx.glints) waterGlints(under, ...fx.glints);
  if (fx.under) fx.under(under, st);
  // 足もとの かげ（とちゅうに transform の ある グループに いる 人物は のぞく）
  if (cfg.shadow !== false) pups.forEach(p => { let n = p.root.parentNode, ok = true; while (n && n !== g) { if (n.getAttribute && n.getAttribute("transform")) { ok = false; break; } n = n.parentNode; } if (ok && n === g && !(cfg.noShadow || []).includes(p)) groundShadow(under, p, fx.shW || 78); });
  if (fx.tint) pups.forEach(p => p.root.setAttribute("filter", tintFilter("t" + fx.tint.replace(/[^0-9]/g, "").slice(0, 12), fx.tint)));
  // まえに かさねる もの
  const over = el("g", { "pointer-events": "none" }); g.appendChild(over);
  if (fx.leaves) fallLeaves(over, fx.leaves);
  if (fx.petals) fallLeaves(over, fx.petals, ["#FFC2CF", "#FF9EB3", "#FFE0E8"]);
  (fx.grass || []).forEach(a => swayGrass(over, ...a));
  if (fx.motes) motes(over, ...fx.motes);
  if (fx.over) fx.over(over, st);
  if (fx.wash) el("rect", { x: -100, y: -100, width: 1800, height: 1200, fill: fx.wash[0], opacity: fx.wash[1] }, over);
  vignette(over, ...(fx.vig || ["#3B2A1A", .3]));
  if (cfg.post) cfg.post(g, st);
  // st の fx/top は いちばん うえに もどす（ポップな 字や きらきらが かくれない ように）
  ["fx", "top"].forEach(k => { if (st && st[k] instanceof Element && st[k].parentNode === g) g.appendChild(st[k]); });
  return st;
}
const PAINT_CFG = {};
