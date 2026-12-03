/* ================= 場面（うらしまたろう ぜんぺん・こうへん） ================= */
function bgBeach(g, changed) { // はまべ（changed＝かわって しまった むら）
  sky(g, changed ? "skyBeach2" : "skyBeach", "#B7DDF0", "#FBF1DA"); driftClouds(g, [[250, 160, .9, 12], [1000, 210, .8, 16]]); birds(g);
  el("rect", { x: -100, y: 520, width: 1800, height: 260, fill: gradL("beachSea", [[0, "#5FA9D2"], [1, "#8FCBE3"]]) }, g);
  const W = []; for (let r = 0; r < 4; r++) W.push({ e: el("path", { ...NOF, stroke: "#E8F7FC", "stroke-width": 5, "stroke-linecap": "round", opacity: .8 }, g), y: 560 + r * 45, r });
  TICK.add(() => { const t = now(); W.forEach(w => { let d = ""; for (let x = -100; x < 1700; x += 140) d += `M${x + ((t * 22 * (w.r + 1)) % 140)} ${w.y + Math.sin(t + x * .01) * 5} q30 -10 60 0 `; w.e.setAttribute("d", d); }); });
  const surf = el("path", { fill: "#F7F3E6", ...SK(4) }, g); TICK.add(() => { const t = now(); let d = "M-100 1100 L-100 720"; for (let x = -100; x <= 1700; x += 100) d += ` Q${x + 50} ${712 + Math.sin(t * 1.6 + x * .015) * 10} ${x + 100} ${720 + Math.sin(t * 1.6 + (x + 100) * .015) * 6}`; d += " L1700 1100 Z"; surf.setAttribute("d", d); });
  el("path", { d: "M-100 760 Q400 730 800 750 Q1200 770 1700 740 L1700 1100 L-100 1100 Z", fill: "#EBD9A8", ...SK(5) }, g); // すなはま
  [[200, 860], [520, 960], [1250, 900], [1500, 980], [880, 1000]].forEach(([x, y], i) => el("path", { d: `M${x - 10} ${y} q10 -10 20 0`, ...NOF, stroke: "#C9B07A", "stroke-width": 4, "stroke-linecap": "round" }, g));
  if (changed) { // しらない いえが ならぶ
    [[300, 760, .42, "#7A8088"], [620, 750, .38, "#8A7F78"], [1180, 755, .44, "#6E7680"], [1480, 760, .4, "#857A70"]].forEach(([x, y, s, c]) => { const h = house(g, x, y, s); h.querySelectorAll("path")[0] && 0; const roof = h.querySelector("path[d^='M-250']"); if (roof) roof.setAttribute("fill", c); });
    pine(g, 900, 760, 1.4); pine(g, 60, 780, 1.3);
  } else { pine(g, 120, 770, 1.2); pine(g, 1460, 760, 1.0); rock(g, 380, 800, 1.6, "#9E9890"); }
}
function bgSea(g) { // うみの なか
  el("rect", { x: -100, y: -100, width: 1800, height: 1200, fill: gradL("deepG", [[0, "#3FA4CF"], [.6, "#2A6FA8"], [1, "#1E4E86"]]) }, g);
  lightRays(g);
  el("path", { d: "M-100 1100 L-100 900 Q300 860 600 900 Q1000 940 1400 880 Q1600 860 1700 900 L1700 1100 Z", fill: "#C9B888", ...SK(5) }, g);
  [[120, 920, 300], [260, 930, 200], [1350, 900, 260], [1480, 920, 340], [700, 940, 160]].forEach(([x, y, h], i) => seaweed(g, x, y, h, i % 2 ? "#4E9A6A" : "#3F8A5E"));
  coral(g, 480, 930, 1.3); coral(g, 1180, 910, 1.1, "#F2A0C8"); coral(g, 920, 950, .9, "#F2C64E");
  bubbles(g, 0, 1600, 16);
  const school = [0, 1, 2, 3, 4].map(i => makeFish(["#F2C64E", "#FFB3C1", "#9AD3E6"][i % 3], -200 - i * 70, 300 + (i % 3) * 40, .8, 1)); school.forEach(f => g.appendChild(f.root));
  TICK.add(dt => school.forEach((f, i) => { f.x += dt * 120; if (f.x > 1800) f.x = -200 - i * 40; f.bob = Math.sin(now() * 3 + i) * 10; }));
}
function bgHall(g) { // りゅうぐうじょうの ひろま
  el("rect", { x: -100, y: -100, width: 1800, height: 1200, fill: "#F2D28A" }, g);
  el("rect", { x: -100, y: -100, width: 1800, height: 150, fill: "#2E7D6E" }, g);
  for (let x = -60; x < 1700; x += 120) el("path", { d: `M${x} 50 q60 40 120 0`, ...NOF, stroke: "#F2C64E", "stroke-width": 8 }, g);
  [100, 520, 1080, 1500].forEach(x => el("rect", { x: x - 30, y: 50, width: 60, height: 700, fill: "#D9453E", ...SK(5) }, g));
  el("rect", { x: 620, y: 180, width: 360, height: 300, rx: 20, fill: "#9AD3E6", ...SK(5) }, g); // まど（うみが 見える）
  makeFishSilhouettes(g);
  el("path", { d: "M-100 740 L1700 740 L1700 1100 L-100 1100 Z", fill: "#C9453E", ...SK(5) }, g); // あかい ゆか
  for (let x = -100; x < 1700; x += 160) el("path", { d: `M${x} 740 L${x - 60} 1100`, stroke: "#B03A34", "stroke-width": 6 }, g);
  [[300, 260], [800, 140], [1300, 260]].forEach(([x, y]) => lantern(g, x, y));
}
function makeFishSilhouettes(g) { const ff = [0, 1, 2].map(i => makeFish("#5FA9D2", 600 + i * 80, 260 + i * 60, .6, 1)); ff.forEach(f => { g.appendChild(f.root); }); TICK.add(dt => ff.forEach((f, i) => { f.x += dt * 50; if (f.x > 1000) f.x = 600; })); const cp = el("clipPath", { id: "winClip" }, defs); el("rect", { x: 620, y: 180, width: 360, height: 300, rx: 20 }, cp); ff.forEach(f => f.root.setAttribute("clip-path", "url(#winClip)")); }

const SCENES3 = {
  hamabe(g) {
    bgBeach(g, false); const mid = el("g", {}, g);
    const ura = makeUra(); mid.appendChild(ura.root); place2(ura, 330, 880, 1.2, 1); // うみを 見て つりを する
    const r = rod(el("g", { transform: `translate(${ura.armR.hx} ${ura.armR.hy}) rotate(50)` }, ura.armR.hand)); ura.sp.armR.t = -40; ura.swing = 0;
    TICK.add(() => { const t = now(); r.line.setAttribute("d", `M150 -230 Q190 ${-140 + Math.sin(t * 2) * 10} ${200 + Math.sin(t) * 6} ${-30 + Math.sin(t * 2) * 6}`); });
    basket(mid, 520, 900);
    const kame = makeKame(); mid.appendChild(kame.root); place2(kame, 1080, 920, 1.0, -1); kame.root.setAttribute("opacity", 0);
    const kids = [["#E5A04E", 0, 900], ["#7FC6A4", 1, 1260], ["#E86A8A", 2, 1150]].map(([c, h, x]) => { const k = makeKid(c, h); mid.appendChild(k.root); place2(k, x, x === 1150 ? 960 : 900, 1.1, x < 1080 ? 1 : -1); k.root.setAttribute("opacity", 0); stick(el("g", { transform: `translate(${k.armR.hx} ${k.armR.hy}) rotate(10)` }, k.armR.hand)); return k; });
    return { ura, rod: r, kame, kids, fx: el("g", {}, g), cam: camera(g) };
  },
  umiA(g) { // もぐる
    bgSea(g); const kame = makeKame(), ura = makeUra(); g.appendChild(kame.root); ride(kame, ura); kame.swim = 1; place2(kame, 150, 250, 1.1, 1); kame.sp.lean.t = 12;
    return { kame, ura, fx: el("g", {}, g), cam: camera(g) };
  },
  umiB(g) { // うみの そこから かえる（こうへん）
    bgSea(g); const kame = makeKame(), ura = makeUra(); g.appendChild(kame.root); ride(kame, ura); kame.swim = 1; place2(kame, 1300, 900, 1.1, -1); kame.sp.lean.t = 14;
    tamatebako(el("g", { transform: `translate(${ura.armR.hx} ${ura.armR.hy + 10}) scale(.5)` }, ura.armR.hand));
    return { kame, ura, fx: el("g", {}, g) };
  },
  ryugu(g) {
    bgSea(g); const rayG = el("g", {}, g); const ray = rays(rayG, 900, 520, 16, "#FFF6C8");
    const cas = el("g", {}, g); ryugu(cas, 900, 900, 1.0);
    const kame = makeKame(), ura = makeUra(); g.appendChild(kame.root); ride(kame, ura); kame.swim = 1; place2(kame, 260, 820, .9, 1);
    const dark = el("rect", { x: -100, y: -100, width: 1800, height: 1200, fill: "#0E1E3A", opacity: 0 }, g);
    return { kame, ura, ray, dark, fx: el("g", {}, g), cam: camera(g) };
  },
  hiroma(g) {
    bgHall(g); const mid = el("g", {}, g);
    zen(mid, 560, 860); zen(mid, 1060, 860);
    const tai = makeFish("tai", 1240, 640, 1.0, -1), hirame = makeFish("hirame", 1430, 700, .95, -1); [tai, hirame].forEach(f => mid.appendChild(f.root));
    const oto = makeOto(), ura = makeUra(); mid.appendChild(oto.root); mid.appendChild(ura.root);
    place2(oto, 1320, 930, 1.25, -1); place2(ura, 420, 940, 1.2, 1);
    const box = tamatebako(el("g", { opacity: 0 }, mid)); box.parentNode.setAttribute("transform", "translate(900 820)");
    const th = thought(mid, 470, 470); const mom = makeBaa(); th.inner.appendChild(mom.root); place2(mom, 520, 550, .55, -1); house(th.inner, 380, 540, .3);
    const nt = el("g", { opacity: 0 }, g); notes(nt, 800, 620);
    return { oto, ura, tai, hirame, box, th, nt, fx: el("g", {}, g), cam: camera(g) };
  },
  mura2(g) {
    bgBeach(g, true); const mid = el("g", {}, g);
    const ura = makeUra(); mid.appendChild(ura.root); place2(ura, -150, 900, 1.2, 1);
    const box = tamatebako(el("g", { transform: `translate(${ura.armR.hx} ${ura.armR.hy + 10}) scale(.55)` }, ura.armR.hand)); ura.sp.armR.t = -30;
    const people = [["#8A9FB8", 1, 1700], ["#B8A07A", 0, 1900]].map(([c, h, x]) => { const k = makeKid(c, h); mid.appendChild(k.root); place2(k, x, 930, 1.35, -1); return k; });
    return { ura, box, people, fx: el("g", {}, g), top: el("g", {}, g), cam: camera(g) };
  },
};

const ACTS_U1 = [
  async st => { // りょうし
    await wait(1); st.ura.sp.armR.t = -60; await wait(.4); st.ura.sp.armR.t = -40; await wait(.8); const f = makeFish("#9AD3E6", 640, 640, .9, 1); st.fx.appendChild(f.root); let t = 0;
    TICK.add(dt => { t += dt; f.y = 640 - Math.sin(Math.min(1, t / 1) * Math.PI) * 160; f.x = 640 + t * 90; f.rot = -40 + t * 80; if (t > 1) { f.root.remove(); return false; } }); ripple(st.fx, 640, 650); /* さかなが はねる */ await wait(1); st.ura.happy = 1; st.ura.hop(.6);
  },
  async st => { // こどもが かめを いじめる
    st.kame.root.setAttribute("opacity", 1); st.kids.forEach(k => k.root.setAttribute("opacity", 1)); st.kame.tears.setAttribute("opacity", 1); st.kame.sp.head.t = 12;
    st.poke = true; st.kids.forEach((k, i) => { let ph = i; k.extra.push(dt => { if (!st.poke) return; ph += dt * 6; k.sp.armR.t = -60 + Math.sin(ph) * 25; }); });
    st.kame.extra.push((dt, t) => { if (st.poke) st.kame.sp.headY.t = Math.sin(t * 6) * 4; });
    await wait(2.4);
  },
  async st => { // いけないよ
    st.rod.setAttribute("opacity", 0); // つりざおを おいて かけつける
    st.ura.sp.armR.t = 0; st.ura.swing = 1; st.ura.face = 1; await st.ura.walkTo(780, 1.4); st.ura.face = 1;
    st.ura.sp.armR.t = -95; st.ura.sp.armL.t = 40; st.ura.hop(.8); popWord(st.fx, 780, 520, "！", "#E5404F", 120); st.cam.shake = .3;
    st.poke = false; st.kids.forEach(k => { k.sp.armR.t = 0; k.bigSurprise(st.fx, k.x, 640); });
    await wait(1.2); st.kids.forEach(k => { k.sp.head.t = 14; }); await wait(.8);
    st.kids.forEach((k, i) => k.walkTo(1900 + i * 80, 2.2)); await wait(1.2); st.ura.sp.armR.t = 0; st.ura.sp.armL.t = 0;
  },
  async st => { // うみへ にがす（うらしまたろうが かめを だいて うみへ はこぶ）
    const K = st.kame, U = st.ura; K.tears.setAttribute("opacity", 0); K.sp.head.t = 0; K.happy = 1;
    await U.walkTo(K.x - 90, .6); U.face = 1; U.sp.armL.t = -60; U.sp.armR.t = -60; U.swing = 0; U.sp.lean.t = 6;
    let carry = true; K.face = 1; TICK.add(() => { if (!carry) return false; K.x = U.x + 70; K.y = U.y - 70; K.s = .7; }); // だいて はこぶ
    await Promise.all([U.walkTo(1180, 1.6), tw(U, "y", 790, 1.6, ease.lin)]); U.sp.lean.t = 16; carry = false; K.swim = 1; K.face = 1;
    await Promise.all([tw(K, "x", 1300, .9, ease.out), tw(K, "y", 760, .9, ease.out), tw(K, "s", .5, .9)]); ripple(st.fx, 1300, 760); K.sp.armL.t = 60;
    await wait(.3); await tw(K, "y", 790, .5); K.root.setAttribute("opacity", 0); U.sp.lean.t = 0; U.sp.armL.t = 0; U.sp.armR.t = -150; U.joy(1200);
    await tw(U, "y", 940, .8); U.x = Math.min(U.x, 1100);
  },
  async st => { // つぎの ひ、おれいに
    const K = st.kame; K.root.setAttribute("opacity", 1); K.x = 1150; K.y = 760; K.s = .5; K.face = -1; K.happy = 0; ripple(st.fx, 1150, 760); st.ura.x = 900; st.ura.y = 940;
    st.ura.sp.armR.t = 0; st.ura.face = 1;
    await Promise.all([tw(K, "x", 1060, 2, ease.out), tw(K, "y", 930, 2, ease.out), tw(K, "s", 1.0, 2, ease.out)]); K.swim = 0;
    for (let i = 0; i < 2; i++) { K.sp.head.t = 26; await wait(.4); K.sp.head.t = 0; await wait(.3); } // おじぎ
    st.ura.happy = 1;
  },
  async st => { // ごあんない します
    const K = st.kame; let t = 0; K.extra.push(dt => { t += dt; K.talk = t < 2 ? .5 + .5 * Math.sin(t * 12) : 0; });
    sparkleBurst(st.fx, K.x, 800, 14, ["#9AD3E6", "#FFFFFF", "#FFE27A"]); await wait(.6); st.ura.bigSurprise(st.fx, st.ura.x, 560); await wait(1.6); st.ura.sp.armL.t = 0; st.ura.sp.armR.t = 0;
  },
  async st => { // うみの そこへ
    const K = st.kame; st.cam.cx = 800; st.cam.cy = 500;
    await Promise.all([tw(K, "x", 1100, 4.2, ease.io), tw(K, "y", 760, 4.2, ease.io)]);
  },
  async st => { // きれいな おしろ（だいじな 山場）
    const C = st.cam; C.cx = 900; C.cy = 600; C.z = 1.5; st.dark.setAttribute("opacity", .85);
    let t = 0; TICK.add(dt => { t += dt; st.dark.setAttribute("opacity", Math.max(0, .85 - t * .6).toFixed(3)); if (t > 1.5) return false; });
    tw(C, "z", 1, 2.2, ease.io); await wait(1.2); flash(st.fx, .5); st.ray.op = .7; chime(); sparkleBurst(st.fx, 900, 420, 24, ["#FFE27A", "#FFFFFF", "#FFB3C1", "#9AD3E6"]);
    st.ura.joy(1600); await wait(1.4); tw(st.ray, "op", .35, 1);
  },
  async st => { // おとひめさまが むかえる
    const O = st.oto; await O.walkTo(1000, 1.4); O.face = -1;
    O.sp.armL.t = 40; O.sp.armR.t = -40; O.happy = 1; sparkleBurst(st.fx, 1000, 640, 14, ["#FFB3C1", "#FFFFFF", "#FFE27A"]); chime();
    await wait(.8); O.sp.lean.t = 12; st.ura.sp.lean.t = 16; await wait(.7); O.sp.lean.t = 0; st.ura.sp.lean.t = 0; st.ura.happy = 1;
  },
  async st => { // たいや ひらめが おどる
    st.tai.dance = 1; st.hirame.dance = 1; st.nt.setAttribute("opacity", 1); tw(st.tai, "x", 820, 1.2); tw(st.hirame, "x", 1180, 1.4);
    await wait(.6); st.ura.joy(1500); st.oto.happy = 1; let ph = 0; st.oto.extra.push(dt => { ph += dt; st.oto.sp.lean.t = Math.sin(ph * 3) * 5; });
    await wait(1.6);
  },
];
const ACTS_U2 = [
  async st => { // まいにち たのしく
    st.oto.x = 1000; st.oto.happy = 1; st.tai.dance = 1; st.hirame.dance = 1; st.tai.x = 820; st.hirame.x = 1180; st.nt.setAttribute("opacity", 1); st.ura.happy = 1;
    for (let i = 0; i < 2; i++) { await wait(.8); st.ura.joy(900); st.oto.hop(.3); }
  },
  async st => { // おかあさんを おもいだす
    st.tai.dance = 0; st.hirame.dance = 0; st.nt.setAttribute("opacity", 0); st.ura.happy = 0; st.ura.sp.head.t = 14; st.ura.sp.headY.t = 8;
    let t = 0; TICK.add(dt => { t += dt; st.th.setAttribute("opacity", Math.min(1, t * 1.5).toFixed(2)); if (t > 1) return false; }); await wait(2.4);
  },
  async st => { // そろそろ かえります
    let t = 0; TICK.add(dt => { t += dt; st.th.setAttribute("opacity", Math.max(0, 1 - t * 2).toFixed(2)); if (t > .6) return false; });
    st.ura.sp.head.t = 0; st.ura.sp.headY.t = 0; await wait(.4); st.ura.sp.lean.t = 18; await wait(.8); st.ura.sp.lean.t = 0;
    st.oto.sp.head.t = 10; st.oto.happy = 0; await wait(.8);
  },
  async st => { // たまてばこを くれる
    const bx = st.box.parentNode; bx.setAttribute("opacity", 1); st.oto.sp.armR.t = -60; sparkleBurst(st.fx, 900, 760, 10);
    let t = 0; await new Promise(r => TICK.add(dt => { t += dt; const k = Math.min(1, t / 1); bx.setAttribute("transform", `translate(${(900 - 390 * ease.io(k)).toFixed(1)} ${(820 - Math.sin(k * Math.PI) * 120).toFixed(1)})`); if (k >= 1) { r(); return false; } }));
    st.oto.sp.armR.t = 0; st.ura.sp.armR.t = -40; st.ura.sp.armL.t = -40; chime();
  },
  async st => { // けっして あけては いけません
    st.oto.sp.armR.t = -150; st.oto.happy = 0; st.oto.hop(.3); popWord(st.fx, st.oto.x + 40, 560, "！", "#E5404F", 110);
    const bx = st.box.box; let t = 0; TICK.add(dt => { t += dt; bx.setAttribute("opacity", (.75 + .25 * Math.sin(t * 8)).toFixed(2)); if (t > 2.5) { bx.setAttribute("opacity", 1); return false; } });
    await wait(1); for (let i = 0; i < 2; i++) { st.ura.sp.head.t = 14; await wait(.3); st.ura.sp.head.t = 0; await wait(.3); } await wait(.4); st.oto.sp.armR.t = 0;
  },
  async st => { // はまべへ かえる：うえへ のぼり、うみの おもてが あかるく なる
    const sun = el("rect", { x: -100, y: -100, width: 1800, height: 1200, fill: "#FFF6DC", opacity: 0 }, st.fx);
    tw(st.kame, "x", 420, 4.2, ease.io); await tw(st.kame, "y", 650, 4.2, ease.io); const o = { v: 0 }; TICK.add(() => sun.setAttribute("opacity", o.v.toFixed(3))); await tw(o, "v", .5, .8); },
  async st => { // むらが かわって いる
    const U = st.ura; await U.walkTo(760, 2.4); U.face = 1;
    for (const h of [-14, 14, -10]) { U.sp.head.t = h; U.face *= -1; await wait(.5); } U.face = 1; U.sp.head.t = 0;
    popWord(st.fx, 700, 520, "？", "#5B8DD6", 120); await wait(.4); popWord(st.fx, 820, 500, "？", "#5B8DD6", 100);
  },
  async st => { // しって いる ひとは いない
    const [a, b] = st.people; a.walkTo(1050, 1.6); await b.walkTo(1300, 1.8);
    st.ura.face = 1; st.ura.talk = 1; setTimeout(() => st.ura.talk = 0, 500);
    for (const p of [a, b]) { p.face = -1; for (let i = 0; i < 2; i++) { p.sp.head.t = 12; await wait(.22); p.sp.head.t = -12; await wait(.22); } p.sp.head.t = 0; } // くびを よこに ふる
    await wait(.3); a.walkTo(1900, 2); b.walkTo(2000, 2.2); st.ura.sp.head.t = 16; st.ura.sp.headY.t = 6; popWord(st.fx, 760, 520, "？？", "#5B8DD6", 110);
  },
  async st => { // たまてばこを あける（山場）
    const U = st.ura, B = st.box; U.sp.head.t = 0; U.sp.headY.t = 0; U.sp.armR.t = -60; await wait(.5);
    tw(B, "open", 1, .5, ease.back); await wait(.25); flash(st.top, .6); st.cam.shake = .9; boom();
    const wx = U.x + 60, wy = U.y - 230; smokeBurst(st.top, wx, wy, 1.4); await wait(.35); smokeBurst(st.top, wx - 60, wy + 40, 1.1); await wait(.3); smokeBurst(st.top, wx + 40, wy - 40, 1.2);
    popWord(st.top, 800, 380, "もくもく", "#8A9FB8", 100);
  },
  async st => { // おじいさんに なる
    const U = st.ura; U.setOld(1); U.sp.lean.t = 8; smokeBurst(st.top, U.x + 20, U.y - 260, .8);
    await wait(.9); U.bigSurprise(st.fx, U.x, 520); await wait(1.6); U.sp.armL.t = 0; U.sp.armR.t = -30;
    popWord(st.top, 800, 360, "おしまい", "#E5655A", 100, true);
  },
];
