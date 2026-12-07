/* ================= 場面（ピーター・パン） 2026-12-08 ================= */
function flyOn(P, on = 1, lean = 22) { // そらを とぶ：P.fy を うごかすと ふわふわ ゆれながら ついていく
  if (P.fy == null) { P.fy = P.y; P.fph = Math.random() * 6; P.extra.push(() => { if (P.flying) P.y = P.fy + Math.sin(now() * 3 + P.fph) * 12; }); }
  P.flying = on; if (on) P.fy = P.y; P.sp.lean.t = on ? lean : 0; P.sp.legL.t = on ? 20 : 0; P.sp.legR.t = on ? -10 : 0; }
async function flyTo(P, x, y, dur) { P.face = x < P.x ? -1 : 1; await Promise.all([tw(P, "x", x, dur, ease.io), tw(P, "fy", y, dur, ease.io)]); }
function sleepIn(c, x, y = 860) { c.x = x; c.y = y; c.sp.lean.t = 82; c.happy = 1; }
function wakeUp(c, x) { c.sp.lean.t = 0; c.y = 1000; if (x != null) c.x = x; c.happy = 0; }
function show(p, on = 1) { (p.root || p.k || p).setAttribute("opacity", on); }
function ropes(g, x0, x1) { const k = el("g", {}, g); for (let y = 780; y < 940; y += 36) el("path", { d: `M${x0} ${y} Q${(x0 + x1) / 2} ${y + 18} ${x1} ${y}`, ...NOF, stroke: "#C9A25E", "stroke-width": 9, "stroke-linecap": "round" }, k); return k; }
function cozyHouse(g, x, y) { const k = el("g", { transform: `translate(${x} ${y}) scale(0)` }, g); el("rect", { x: -120, y: -170, width: 240, height: 170, fill: "#C9955E", ...SK(5) }, k); el("path", { d: "M-150 -160 L0 -280 L150 -160 Z", fill: "#8A5A3A", ...SK(5) }, k);
  el("rect", { x: 60, y: -280, width: 36, height: 80, fill: "#7A6A5A", ...SK(4) }, k); el("rect", { x: -30, y: -90, width: 60, height: 90, rx: 8, fill: "#6E4A2E", ...SK(4) }, k); el("rect", { x: -100, y: -140, width: 50, height: 44, fill: "#FFE6A8", ...SK(4) }, k); [-150, -60, 40].forEach(fx => flower(k, fx, -10, "#F2C64E")); return k; }
function denRoom(g) { el("rect", { x: -200, y: -200, width: 2000, height: 1400, fill: "#6E4E34" }, g); for (let i = 0; i < 14; i++) el("path", { d: `M${(i * 151) % 1800 - 100} -100 Q${(i * 97) % 1600} 200 ${(i * 211) % 1700} 360`, ...NOF, stroke: "#4E3424", "stroke-width": 14 - i % 4 * 2, "stroke-linecap": "round" }, g);
  el("path", { d: "M-200 380 Q800 330 1800 380 L1800 1200 L-200 1200 Z", fill: "#A07A52", ...SK(5) }, g); el("path", { d: "M-200 880 L1800 880 L1800 1200 L-200 1200 Z", fill: "#7A5A3E", ...SK(5) }, g);
  fireplace(g, 820); el("rect", { x: 1180, y: 760, width: 260, height: 80, rx: 14, fill: "#C9B89C", ...SK(5) }, g); el("ellipse", { cx: 1230, cy: 752, rx: 44, ry: 18, fill: "#FFFFFF", ...SK(4) }, g); // ベッド
  [[300, 520], [1300, 500]].forEach(([x, y]) => { el("circle", { cx: x, cy: y, r: 60, fill: "#FFD27A", opacity: .25 }, g); }); }
function bigClaps(st, n = 10) { for (let i = 0; i < n; i++) setTimeout(() => { popWord(st.top, 300 + Math.random() * 1000, 420 + Math.random() * 360, "パチ", ["#FFD25E", "#FF9EB3", "#7FCBF0"][i % 3], 60 + Math.random() * 30); blip(900 + Math.random() * 600, 300, .05, "square", .05); }, i * 110); }
const SCENES14 = {
  p_room(g0) { const g = el("g", {}, g0); nursery(g); const back = el("g", {}, g);
    const mom = pup(g, () => makeLadyE({ hair: "#8A5A32", dress: "#E8C8D0" }), 1120, 1000, .95, -1); show(mom, 0);
    const wen = pup(g, makeWendy, 300, 1000, .72, 1), jo = pup(g, makeJohn, 500, 1000, .66, 1), mi = pup(g, makeMikey, 1300, 1000, .85, -1);
    const nana = pup(g, makeInu, 1900, 1000, 1.35, -1); const lost = [0, 1, 2, 3].map(k => pup(g, () => makeLost(k), -250 - k * 130, 1000, .62, 1));
    const shadow = pup(g, makePeter, 1000, 1000, .68, -1); shadow.root.setAttribute("style", "filter: brightness(0)"); shadow.root.setAttribute("opacity", 0);
    const pe = pup(g, makePeter, 800, 360, .68, 1); show(pe, 0); const tk = tinkLight(g, 800, 260); tk.v = 0;
    return { mom, wen, jo, mi, nana, lost, shadow, pe, tk, back, ...wb(g0), cam: camera(g) }; },
  p_sky(g0) { const g = el("g", {}, g0); sky(g, "psG", "#0A1236", "#2E3A6E"); starField(g, 90, 800); moonNight(g, 300, 250); const star = bigStar(g, 1250, 260, 36); star.setAttribute("opacity", 0);
    const roofs = londonRoofs(g, 1010); const seaG = el("g", { opacity: 0 }, g); seaWaves(seaG, 820, "#1E3458", "#3E5A8A"); const isl = el("g", { opacity: 0 }, g); neverIsland(isl, 1250, 840, .55);
    const cl = el("g", {}, g); [[500, 480], [1100, 520]].forEach(([x, y]) => cloud(cl, x, y, 1.4));
    const fl = [makePeter, makeWendy, makeJohn, makeMikey].map((mk, i) => { const p = pup(g, mk, -200 - i * 150, 520 + i * 60, mk === makeMikey ? .55 : .48, 1); flyOn(p, 1, 28); return p; }); const tk = tinkLight(g, -100, 460);
    return { star, roofs, seaG, isl, cl, fl, tk, ...wb(g0), cam: camera(g) }; },
  p_isle(g0) { const g = el("g", {}, g0); sky(g, "piG", "#F2A86A", "#FDE6C0"); driftClouds(g, [[300, 200, 1, 10], [1200, 150, .8, 14]]); seaWaves(g, 700, "#3E7E9E", "#8CC2D6");
    neverIsland(g, 620, 760, 1.15); const ship = pirateShip(g, 1280, 830, .32); const fx2 = el("g", {}, g);
    const fl = [makePeter, makeWendy, makeJohn, makeMikey].map((mk, i) => { const p = pup(g, mk, -150 - i * 120, 320 + i * 50, .4, 1); flyOn(p, 1, 28); return p; }); const tk = tinkLight(g, -100, 300);
    return { ship, fl, tk, fx2, ...wb(g0), cam: camera(g) }; },
  p_forest(g0) { const g = el("g", {}, g0); bgForest(g, "pfG"); const hs = cozyHouse(g, 800, 900);
    const wen = pup(g, makeWendy, 800, 1010, .72, 1); wen.sp.lean.t = 84; const lost = [0, 1, 2, 3].map(k => pup(g, () => makeLost(k), k < 2 ? -200 - k * 120 : 1800 + k * 120, 1000, .62, k < 2 ? 1 : -1));
    return { hs, hsS: { v: 0 }, wen, lost, ...wb(g0), cam: camera(g) }; },
  p_den(g0) { const g = el("g", {}, g0); denRoom(g); const cup = el("g", { transform: "translate(1080 830)" }, g); el("rect", { x: -40, y: -10, width: 80, height: 60, fill: "#8A5A3A", ...SK(4) }, cup); el("path", { d: "M-16 -10 L-20 -60 L20 -60 L16 -10 Z", fill: "#F4F1EA", ...SK(4) }, cup);
    const drop = el("path", { d: "M0 -16 Q10 2 0 8 Q-10 2 0 -16 Z", fill: "#5ED36A", ...SK(2.5), opacity: 0 }, g);
    const wen = pup(g, makeWendy, 560, 1000, .74, 1), lost = [0, 1, 2, 3].map(k => pup(g, () => makeLost(k), [250, 370, 1040, 1180][k], 1000, .62, k < 2 ? 1 : -1));
    const jo = pup(g, makeJohn, 700, 1000, .66, -1), mi = pup(g, makeMikey, 900, 1000, .8, -1), pe = pup(g, makePeter, 1330, 1000, .7, -1);
    const hk = pup(g, makeHook, -300, 1000, .95, 1); const pir = [0, 1, 2].map(k => pup(g, () => makePirate(k), 1900 + k * 140, 1000, .9, -1)); const tk = tinkLight(g, 1300, 620); const night = fadeRect(el("g", {}, g0), "#0A0E24", 0);
    return { cup, drop, wen, lost, jo, mi, pe, hk, pir, tk, night, ...wb(g0), cam: camera(g) }; },
  p_lagoon(g0) { const g = el("g", {}, g0); sky(g, "plG", "#8FD0EE", "#E6F6FA"); driftClouds(g, [[400, 180, 1, 10]]); seaWaves(g, 640, "#2E8E9E", "#8CD6DE");
    const back = el("g", {}, g); const crocL = el("g", {}, g); const cr = crocodile(crocL, 1900, 820, .9);
    [[420, 860, 1.3], [1000, 800, 1]].forEach(([x, y, s]) => rock(g, x, y, s * 3, "#8A8A92")); mermaid(g, 380, 790, "#E5655A", "#3EA8A0"); mermaid(g, 520, 800, "#F2C64E", "#7E8AD6", -1); mermaid(g, 1010, 740, "#7A4E2E", "#D6709E");
    const boat = el("g", {}, g); const B = { x: -500 }; const hull = boatSmall(boat); hull.setAttribute("transform", "scale(1.6)"); const hk = pup(boat, makeHook, 60, -20, .62, 1), p1 = pup(boat, () => makePirate(0), -120, -20, .56, 1), p2 = pup(boat, () => makePirate(1), -40, -20, .56, 1);
    TICK.add(() => boat.setAttribute("transform", `translate(${B.x.toFixed(1)} ${(880 + Math.sin(now() * 2) * 6).toFixed(1)})`));
    const pe = pup(g, makePeter, 1420, 980, .7, -1); el("path", { d: "M1300 1010 Q1310 860 1420 840 Q1560 860 1580 1010 Z", fill: "#7E7E88", ...SK(6) }, g); pe.y = 1100; // いわかげ
    return { cr, boat, B, hk, p1, p2, pe, ...wb(g0), cam: camera(g) }; },
  p_ship(g0) { const g = el("g", {}, g0); sky(g, "phG", "#1E2A5A", "#E8A06A"); starField(g, 30, 300); const seaL = el("g", {}, g); seaWaves(seaL, 600, "#24405E", "#4E6E8E");
    const water = el("g", {}, g); const cr = crocodile(water, 2000, 640, .6); const fallL = el("g", {}, g);
    el("path", { d: "M-200 700 L1800 700 L1800 760 L-200 760 Z", fill: "#7A4E30", ...SK(5) }, g); for (let x = -160; x < 1800; x += 120) el("rect", { x, y: 640, width: 26, height: 120, fill: "#6E4428", ...SK(4) }, g); el("rect", { x: -200, y: 620, width: 2000, height: 26, fill: "#8A5E3A", ...SK(4) }, g); // てすり
    el("path", { d: "M-200 760 L1800 760 L1800 1200 L-200 1200 Z", fill: "#A07A52", ...SK(5) }, g); for (let x = -200; x < 1800; x += 140) el("path", { d: `M${x} 760 L${x - 60} 1200`, ...NOF, stroke: "#8A6442", "stroke-width": 5 }, g);
    el("rect", { x: 1210, y: -200, width: 60, height: 1000, fill: "#6E4428", ...SK(6) }, g); el("path", { d: "M1000 -150 Q1240 -60 1480 -150 L1460 300 Q1240 360 1020 300 Z", fill: "#E8DFC8", ...SK(5) }, g);
    const plank = el("g", { transform: "translate(1500 0) scale(0 1)" }, g); el("rect", { x: 0, y: 610, width: 330, height: 26, rx: 4, fill: "#B88A5A", ...SK(4) }, plank); const pk = { v: 0 }; TICK.add(() => plank.setAttribute("transform", `translate(1500 0) scale(${pk.v.toFixed(3)} 1)`));
    const kids = [[makeWendy, 1060, .72], [makeJohn, 1150, .66], [makeMikey, 1350, .82], [() => makeLost(0), 1440, .6]].map(([mk, x, s]) => pup(g, mk, x, 1000, s, -1)); const rp = ropes(g, 1000, 1500);
    const pir = [0, 1, 2].map(k => pup(g, () => makePirate(k), [300, 560, 820][k], 1000, .9, 1)); const hk = pup(g, makeHook, 640, 1000, .98, 1);
    const pe = pup(g, makePeter, -200, 560, .72, 1); flyOn(pe, 0); const front = el("g", {}, g); const barrel = el("g", { transform: "translate(260 1000)" }, front); el("rect", { x: -90, y: -200, width: 180, height: 200, rx: 40, fill: "#8A5A3A", ...SK(5) }, barrel); el("path", { d: "M-90 -150 H90 M-90 -50 H90", ...NOF, ...SK(6) }, barrel);
    const cl = el("g", { opacity: 0 }, g); [[300, 200], [900, 120]].forEach(([x, y]) => cloud(cl, x, y, 1.2));
    return { cr, fallL, pk, kids, rp, pir, hk, pe, front, cl, ...wb(g0), cam: camera(g) }; },
};
const ACTS_PP1 = [
  async st => { [[st.wen, "ウェンディ"], [st.jo, "ジョン"], [st.mi, "マイケル"]].forEach(([c, n], i) => setTimeout(() => { c.hop(.6); popWord(st.top, c.x, 560, n, "#5B6EA8", 56); blip(600 + i * 200, 900 + i * 200, .12, "triangle", .06); }, i * 700)); await wait(2.4); },
  async st => { const N = st.nana; N.x = 1900; await N.walkTo(1080, 1.8); N.face = -1; N.wag = 2; popWord(st.top, 1080, 560, "ナナ", "#C9853E", 70); N.hop(.5); },
  async st => { const P = st.pe, N = st.nana; N.walkTo(1900, 1.4); sleepIn(st.wen, 200); sleepIn(st.jo, 290, 870); sleepIn(st.mi, 1400); show(P); P.x = 800; P.y = 360; flyOn(P, 1); popWord(st.top, 800, 440, "ひゅうっ！", "#6EA454", 80); blip(400, 1400, .4, "sine", .06);
    await tw(P, "fy", 900, 1.6, ease.io); flyOn(P, 0); P.y = 1000; P.hop(.4); },
  async st => { const P = st.pe, S = st.shadow; P.flying = 0; P.y = 1000; show(S, .55); S.x = 1100; S.walkSpd = 14; await P.walkTo(500, 1.2); P.sp.head.t = 14; S.walkTo(1300, 1); await P.walkTo(950, 1.3); popWord(st.top, 900, 520, "ぼくの かげ……", "#6EA454", 56); },
  async st => { const P = st.pe, S = st.shadow; P.x = 950; S.x = 1300; show(S, .55); await S.walkTo(1000, .8); P.sp.armR.t = -60; await wait(.5); S.walkTo(1340, .6); await wait(.5); for (let i = 0; i < 3; i++) { tear(st.fx, 960, 700); await wait(.35); } P.sp.armR.t = 0; popWord(st.top, 950, 520, "しくしく", "#8EC8F0", 64); },
  async st => { const W = st.wen, P = st.pe, S = st.shadow; wakeUp(W, 300); W.hop(.6); await W.walkTo(760, 1.3); W.face = 1; for (let i = 0; i < 4; i++) { sparkleBurst(st.fx, 880, 760, 4, ["#FFFFFF", "#DDE6F0"]); blip(1600, 2200, .05, "square", .05); await wait(.3); }
    S.x = P.x + 40; S.face = P.face; show(S, .35); P.extra.push(() => { S.x = P.x + 40; S.y = P.y; S.face = P.face; }); popWord(st.top, 860, 520, "ちくちく", "#5B6EA8", 64); },
  async st => { const P = st.pe; P.sp.armR.t = -160; P.sp.armL.t = 160; P.joy(1600); popWord(st.top, 950, 480, "ピーター・パン！", "#4E7E3A", 90); sparkleBurst(st.fx, 950, 700, 14); chime(); await wait(1.2); P.sp.armR.t = 0; P.sp.armL.t = 0; },
  async st => { const T = st.tk; T.v = 1; T.x = 800; T.y = 260; for (const [x, y] of [[600, 500], [1000, 450], [900, 700], [1050, 640]]) { T.tx = x; T.ty = y; chime(); await wait(.55); } popWord(st.top, 1040, 520, "ちりりん", "#E8C25E", 60); },
  async st => { const P = st.pe, W = st.wen; talk(P, 2); P.sp.armR.t = -110; popWord(st.top, 950, 480, "ネバーランドへ！", "#4E7E3A", 70); await wait(1.2); W.happy = 1; W.hop(.4); wakeUp(st.jo, 500); wakeUp(st.mi, 1300); [st.jo, st.mi].forEach(c => c.hop(.6)); sparkleBurst(st.fx, 760, 700, 8); },
  async st => { const P = st.pe; P.sp.armR.t = -130; for (const c of [st.wen, st.jo, st.mi]) { pixieDust(st.fx, c.x, 640, 26); blip(1400, 2400, .2, "triangle", .05); await wait(.5); } P.sp.armR.t = 0; popWord(st.top, 800, 480, "キラキラ", "#E8C25E", 80); },
  async st => { [st.wen, st.jo, st.mi].forEach(c => { c.happy = 1; }); for (const c of [st.wen, st.jo, st.mi]) { sparkleBurst(st.fx, c.x, 600, 5, ["#FFB3C1", "#FFE27A"]); await wait(.4); } popWord(st.top, 800, 480, "たのしい こと……", "#C9607A", 64); },
  async st => { const L = [st.wen, st.jo, st.mi, st.pe]; L.forEach(c => { c.happy = 0; flyOn(c, 1, 10); }); await Promise.all(L.map((c, i) => tw(c, "fy", 820 - i * 10, 1.4, ease.out))); popWord(st.top, 800, 460, "ふわり！", "#5B8DD6", 100); chime(); sparkleBurst(st.fx, 800, 700, 16); },
  async st => { const L = st.fl, T = st.tk; T.x = -100; T.tx = 1300; T.ty = 400; await Promise.all(L.map((c, i) => flyTo(c, 1150 - i * 150, 460 + i * 50, 3.2))); popWord(st.top, 800, 400, "ひゅーん！", "#5B8DD6", 80); },
  async st => { const L = st.fl; L.forEach((c, i) => { c.x = 520 - i * 110; c.fy = 600 + i * 40; c.face = 1; }); st.tk.x = 620; st.tk.y = 520; st.tk.tx = 1100; st.tk.ty = 330; let o = { v: 0 }; TICK.add(() => { st.star.setAttribute("opacity", o.v.toFixed(2)); if (o.v >= 1) return false; }); await tw(o, "v", 1, .8);
    L[0].sp.armR.t = -150; sparkleBurst(st.fx, 1250, 260, 12); chime(); popWord(st.top, 1100, 440, "2ばんめの ほし！", "#E8C25E", 64); },
  async st => { const L = st.fl, o = { v: 0 }, cl = st.cl; TICK.add(() => { st.roofs.setAttribute("opacity", (1 - o.v).toFixed(2)); st.seaG.setAttribute("opacity", o.v.toFixed(2)); st.isl.setAttribute("opacity", Math.max(0, o.v * 2 - 1).toFixed(2)); cl.setAttribute("transform", `translate(${(-o.v * 900).toFixed(0)} 0)`); if (o.v >= 1) return false; });
    L.forEach((c, i) => { c.x = 300 - i * 100; c.fy = 560 + i * 40; }); await Promise.all([tw(o, "v", 1, 3), ...L.map((c, i) => flyTo(c, 800 - i * 100, 520 + i * 40, 3))]); popWord(st.top, 1250, 600, "しまだ！", "#5B8DD6", 64); },
  // ネバーランド
  async st => { const L = st.fl; await Promise.all(L.map((c, i) => flyTo(c, 560 - i * 100, 430 + i * 40, 2))); popWord(st.top, 700, 420, "ネバーランド！", "#3E8E4E", 90); sparkleBurst(st.fx, 620, 600, 18); chime(); },
  async st => { const S = st.ship; st.fl.forEach((c, i) => { c.x = 560 - i * 100; c.fy = 430 + i * 40; }); smokeBurst(st.fx, 1250, 830, 1); flash(st.top, .8); boom(); st.cam.shake = 1.2; popWord(st.top, 1200, 520, "ドーン！", "#E5404F", 130);
    const ball = el("circle", { r: 16, fill: EI }, st.fx); let t = 0; await new Promise(r => TICK.add(dt => { t += dt; const k = Math.min(1, t / .9); ball.setAttribute("cx", (1250 - 700 * k).toFixed(1)); ball.setAttribute("cy", (820 - Math.sin(k * Math.PI) * 520).toFixed(1)); if (k >= 1) { ball.remove(); r(); return false; } })); },
  async st => { const L = st.fl, C = st.cam; smokeBurst(st.fx, 500, 420, 1); C.shake = .8; L.forEach((c, i) => c.sp.lean.t = 200); await Promise.all(L.map((c, i) => flyTo(c, [-300, 1900, 300, 1500][i], [100, 200, 1300, 1200][i], 1.4))); popWord(st.top, 800, 480, "わああっ！", "#E5404F", 100); },
  // もり
  async st => { const L = st.lost; await Promise.all(L.map((c, i) => c.walkTo([420, 560, 1060, 1200][i], 2))); L.forEach((c, i) => { c.face = i < 2 ? 1 : -1; c.hop(.6); }); popWord(st.top, 800, 520, "みつけた！", "#C9853E", 90); },
  async st => { const L = st.lost, W = st.wen, s = st.hsS; L.forEach((c, i) => { c.x = [420, 560, 1060, 1200][i]; }); for (let i = 0; i < 4; i++) { L[i].sp.armR.t = -90; blip(500, 300, .08, "square", .06); popWord(st.top, L[i].x, 640, "トン", "#8A5A3A", 50); await wait(.3); L[i].sp.armR.t = 0; }
    TICK.add(() => { st.hs.setAttribute("transform", `translate(800 900) scale(${s.v.toFixed(3)})`); if (s.v >= 1) return false; }); await tw(s, "v", 1, .7, ease.back); W.sp.lean.t = 0; W.happy = 1; W.hop(.6); hearts(st.top); chime(); popWord(st.top, 800, 480, "おかあさん！", "#E5607A", 90); L.forEach(c => c.hop(.8)); },
];
const ACTS_PP2 = [
  async st => { const C = st.cam; C.z = 1.2; C.cx = 400; C.cy = 760; await tw(C, "cx", 1200, 2.4); await tw(C, "z", 1, .8); popWord(st.top, 800, 440, "ひみつの かくれが", "#FFD27A", 72); st.lost.forEach(c => c.hop(.5)); },
  async st => { const W = st.wen; st.hk.x = -300; talk(W, 2.4); W.sp.armR.t = -40; st.lost.forEach(c => { c.y = 1030; c.sp.lean.t = 0; }); popWord(st.top, 560, 520, "むかし むかし……", "#C9607A", 56); await wait(1.4); for (let i = 0; i < 3; i++) { sparkleBurst(st.fx, 620, 800, 3, ["#FFFFFF"]); await wait(.3); } popWord(st.top, 560, 600, "ちくちく", "#5B6EA8", 50); },
  // にんぎょの いりえ
  async st => { for (const [x, y] of [[380, 800], [520, 800], [1010, 740]]) { ripple(st.fx, x, y + 20); sparkleBurst(st.fx, x, y - 40, 6, ["#FFFFFF", "#BFE6F0"]); blip(900, 500, .15, "sine", .05); await wait(.5); } popWord(st.top, 700, 480, "ぱしゃん", "#2E8E9E", 70); },
  async st => { for (let i = 0; i < 4; i++) { popWord(st.top, 420 + i * 200, 560 - (i % 2) * 40, "♪", ["#F2C64E", "#FF8FA3", "#9AD3E6"][i % 3], 70); blip(700 + i * 120, 900 + i * 120, .2, "sine", .04); await wait(.5); } popWord(st.top, 700, 480, "るるる……", "#D6709E", 60); },
  async st => { const B = st.B; B.x = -500; for (let i = 0; i < 3; i++) { popWord(st.top, B.x + 400, 560, "ギイ", "#8A5A3A", 50); blip(220, 160, .25, "sawtooth", .04); await tw(B, "x", B.x + 240, .9); } },
  async st => { const H = st.hk, C = st.cam; st.B.x = 220; H.sp.armR.t = -120; C.cx = 280; C.cy = 720; await tw(C, "z", 1.5, .8); sparkleBurst(st.fx, 340, 740, 10, ["#FFFFFF", "#DDE6F0"]); blip(2400, 3200, .1, "square", .05); popWord(st.top, 300, 520, "ぎらり", "#9E2A34", 70); await wait(.6); tw(C, "z", 1, .6); H.sp.armR.t = 0; },
  async st => { const R = st.cr; R.x = 1900; R.face = -1; await tw(R, "x", 1150, 1.4); R.jaw = 1; await wait(.25); R.jaw = 0; blip(300, 120, .2, "square", .08); st.cam.shake = .5; popWord(st.top, 1150, 560, "ぱくり！", "#4A7A3A", 90); },
  async st => { const R = st.cr; R.x = 1150; for (let i = 0; i < 4; i++) { popWord(st.top, 1080 + (i % 2) * 120, 600 - i * 30, i % 2 ? "タク" : "チク", "#4A7A3A", 64); blip(1400, 1400, .04, "square", .06); await wait(.5); } },
  async st => { const H = st.hk; H.sp.eye.t = 1.5; for (let i = 0; i < 8; i++) { H.sp.lean.t = i % 2 ? 6 : -6; await wait(.1); } H.sp.lean.t = 0; sweat(st.fx, 380, 720); popWord(st.top, 320, 520, "ぶるぶる", "#5B6EA8", 70); },
  async st => { const P = st.pe; st.cr.x = 1900; await tw(P, "y", 980, .6); talk(P, 1.6); popWord(st.top, 1300, 560, "わしは フックだぞ〜", "#9E2A34", 54); await wait(1); [st.p1, st.p2].forEach(c => { c.sp.head.t = 16; }); popWord(st.top, 260, 560, "？？", "#3E5A8A", 70); },
  async st => { const H = st.hk, C = st.cam; st.pe.y = 1100; H.hop(1); H.sp.armR.t = -150; C.shake = .9; popWord(st.top, 320, 480, "だれだ！", "#E5404F", 120); await wait(.9); H.hop(.6); },
  // かくれが
  async st => { const W = st.wen; W.x = 560; think(st.top, 700, 420, k => { el("rect", { x: 620, y: 400, width: 160, height: 110, fill: "#E9DCC6", ...SK(4) }, k); el("path", { d: "M600 404 L700 330 L800 404 Z", fill: "#8A4A3A", ...SK(4) }, k); el("rect", { x: 680, y: 430, width: 40, height: 50, fill: "#FFD27A", ...SK(3) }, k); el("circle", { cx: 760, cy: 470, r: 16, fill: "#E8C8D0", ...SK(3) }, k); }); W.sp.head.t = 10; },
  async st => { const W = st.wen; talk(W, 1.6); popWord(st.top, 560, 500, "かえりましょう", "#C9607A", 60); await wait(1); st.lost.concat([st.jo, st.mi]).forEach(c => c.hop(.6)); popWord(st.top, 1000, 560, "かえろう！", "#C9853E", 70); },
  async st => { const kids = [st.wen, st.jo, st.mi, ...st.lost]; kids.forEach(c => c.walkTo(1500, 1.6)); await wait(1.4); st.pir.forEach((p, i) => { p.x = 1900 + i * 140; p.walkTo(1350 + i * 80, .6); }); await wait(.7); const cl = fightCloud(st.top, 1450, 820); st.cam.shake = .8; popWord(st.top, 1300, 480, "つかまった！", "#E5404F", 90); await wait(1.4); cl.remove();
    kids.concat(st.pir).forEach(c => { c.x = 2200; }); },
  async st => { const P = st.pe, H = st.hk, N = st.night; [st.wen, st.jo, st.mi, ...st.lost, ...st.pir].forEach(c => c.x = 2200); P.x = 1260; P.y = 760; P.sp.lean.t = -80; P.happy = 1; st.tk.tx = 1360; st.tk.ty = 620; await tw(N, "v", .45, .8);
    H.x = -300; H.walkSpd = 4; await H.walkTo(940, 3); popWord(st.top, 900, 520, "そろり……", "#9E2A34", 60); },
  async st => { const H = st.hk, D = st.drop; H.x = 940; st.night.v = .45; H.face = 1; H.sp.armR.t = -40; await wait(.4); D.setAttribute("opacity", 1); let t = 0; await new Promise(r => TICK.add(dt => { t += dt; D.setAttribute("transform", `translate(1080 ${(700 + t * t * 260).toFixed(1)})`); if (t > .55) { D.setAttribute("opacity", 0); r(); return false; } }));
    popWord(st.top, 1080, 600, "ぽとり", "#5ED36A", 70); blip(800, 300, .2, "sine", .06); H.sp.armR.t = 0; await H.walkTo(-300, 2); },
  async st => { const T = st.tk, P = st.pe; T.tx = 1080; T.ty = 760; await wait(1); popWord(st.top, 1080, 600, "ごくっ", "#E8C25E", 70); blip(600, 300, .2, "sine", .06); await wait(.4); P.happy = 0; P.sp.lean.t = 0; P.y = 1000; P.hop(.5); P.sp.eye.t = 1.4; },
  async st => { const T = st.tk, P = st.pe; T.tx = 1080; T.ty = 800; P.y = 1000; P.sp.lean.t = 0; await tw(T, "v", .2, 2); P.sp.lean.t = 20; for (let i = 0; i < 3; i++) { tear(st.fx, 1260, 740); await wait(.4); } popWord(st.top, 1100, 560, "ティンク……", "#8EC8F0", 70); },
  async st => { const P = st.pe, C = st.cam; P.sp.lean.t = 0; P.face = -1; P.sp.armR.t = -160; P.sp.armL.t = 160; C.cx = 1260; C.cy = 800; await tw(C, "z", 1.3, .6); popWord(st.top, 1000, 460, "てを たたいて！", "#E5607A", 100); C.shake = .5; },
  async st => { const T = st.tk, P = st.pe, C = st.cam; tw(C, "z", 1, .5); st.night.v = .45; bigClaps(st, 14); await wait(1.4); tw(st.night, "v", 0, .6); await tw(T, "v", 1, .5); T.tx = 1080; T.ty = 520; flash(st.top, .7); sparkleBurst(st.fx, 1080, 560, 26); chime(); P.joy(1800); P.sp.armR.t = 0; P.sp.armL.t = 0;
    burstRays(st.fx, 1080, 560, 18, undefined, .6); popWord(st.top, 900, 460, "ひかりが もどった！", "#E8C25E", 80); },
];
const ACTS_PP3 = [
  async st => { const C = st.cam; C.z = 1.15; C.cx = 1250; C.cy = 820; await tw(C, "z", 1, 1.6); st.kids.forEach(k => k.sp.eye.t = 1.2); popWord(st.top, 1250, 520, "しばられた！", "#5B6EA8", 60); },
  async st => { const H = st.hk; await tw(st.pk, "v", 1, 1); H.sp.armR.t = -100; talk(H, 1.6); popWord(st.top, 640, 480, "にやり", "#9E2A34", 80); },
  async st => { const C = st.cam; for (let i = 0; i < 4; i++) { popWord(st.top, 300 + i * 300, 430 + (i % 2) * 60, i % 2 ? "タク" : "チク", "#4A7A3A", 80); blip(1400, 1400, .05, "square", .07); await wait(.5); } [st.hk, ...st.pir].forEach(c => c.sp.eye.t = 1.5); C.shake = .3; },
  async st => { const H = st.hk; H.sp.eye.t = 1.5; sweat(st.fx, 700, 700); H.walkSpd = 14; await H.walkTo(250, 1); H.face = 1; H.sp.sq.t = .8; popWord(st.top, 420, 500, "わ、ワニだ！", "#5B6EA8", 70); },
  async st => { const P = st.pe; P.x = -200; P.y = 580; flyOn(P, 1); await flyTo(P, 220, 580, 1.2); popWord(st.top, 360, 460, "チクタク♪", "#4E7E3A", 70); await wait(.6); st.pir.forEach(c => { c.sp.head.t = -12; }); popWord(st.top, 700, 520, "ピーターだ！", "#E5404F", 80); },
  async st => { const P = st.pe; P.x = 220; P.fy = 580; flyOn(P, 1); await flyTo(P, 1200, 860, 1.3); flyOn(P, 0); P.y = 1000; P.sp.armR.t = -100; for (const k of st.kids) { swordFlash(st.fx, k.x, 840); await wait(.2); } st.rp.setAttribute("opacity", 0); st.kids.forEach(k => { k.sp.eye.t = 1; k.hop(.7); }); P.sp.armR.t = 0; popWord(st.top, 1250, 500, "ほどけた！", "#5B8DD6", 80); },
  async st => { st.rp.setAttribute("opacity", 0); const cl = fightCloud(st.top, 760, 820); st.cam.shake = 1; for (let i = 0; i < 6; i++) { swordFlash(st.fx, 500 + Math.random() * 600, 700 + Math.random() * 200); await wait(.25); }
    cl.remove(); popWord(st.top, 800, 480, "わーっ！", "#E5404F", 100); await Promise.all(st.pir.map((p, i) => Promise.all([tw(p, "x", [-300, 1900, -300][i], 1), tw(p, "y", 400, 1)]))); },
  async st => { const P = st.pe, H = st.hk; st.pir.forEach(p => p.x = 2200); H.sp.sq.t = 1; H.x = 700; H.face = 1; P.x = 1000; P.face = -1; P.y = 1000; flyOn(P, 0); for (let i = 0; i < 4; i++) { P.sp.armR.t = -90; H.sp.armR.t = -90; swordFlash(st.fx, 850, 820); popWord(st.top, 850, 560 - i * 20, "カキン！", "#5B6EA8", 70); await wait(.35); P.sp.armR.t = 0; H.sp.armR.t = 0; await wait(.2); } },
  async st => { const P = st.pe, H = st.hk; H.x = 700; await Promise.all([tw(H, "x", 1450, 1.4), P.walkTo(1150, 1.4)]); H.face = -1; st.fallL.appendChild(H.root); await tw(H, "y", 1500, .6, ease.in); splashAt(st, 1450, 640); popWord(st.top, 1400, 500, "ざぶーん！", "#3E7E9E", 100); },
  async st => { const R = st.cr, H = st.hk; st.fallL.appendChild(H.root); H.y = 1180; H.x = 1100; H.face = 1; R.x = 700; R.face = 1; R.y = 650; await Promise.all([tw(H, "x", 2000, 2.6, ease.lin), tw(R, "x", 1800, 2.6, ease.lin), (async () => { for (let i = 0; i < 5; i++) { R.jaw = i % 2; await wait(.5); } })()]); popWord(st.top, 1300, 500, "たすけてー！", "#9E2A34", 70); },
  async st => { const P = st.pe; P.x = 1240; flyOn(P, 1, 0); await tw(P, "fy", 520, 1.4, ease.out); P.sp.armR.t = -160; P.sp.armL.t = 160; burstRays(st.fx, 1240, 360, 16, undefined, .5); popWord(st.top, 1000, 400, "コケコッコー！", "#E5404F", 100); chime(); st.kids.forEach(k => k.hop(.8)); },
  async st => { const C = st.cl; C.setAttribute("opacity", 1); let x = 0; TICK.add(dt => { x -= dt * 260; C.setAttribute("transform", `translate(${x.toFixed(0)} 0)`); if (x < -1400) return false; }); st.kids.forEach(k => k.hop(.6)); popWord(st.top, 800, 480, "ロンドンへ！", "#5B8DD6", 90); await wait(2); },
  // ダーリングけ
  async st => { const M = st.mom; show(M); [st.wen, st.jo, st.mi].forEach(c => show(c, 0)); M.x = 1120; M.face = -1; await wait(.6); M.sp.head.t = -10; popWord(st.top, 1060, 520, "まだかしら……", "#C9607A", 56); },
  async st => { const M = st.mom; show(M); M.happy = 1; M.sp.head.t = 20; const kids = [[st.wen, 300], [st.jo, 500], [st.mi, 1300]]; for (const [c, x] of kids) { show(c); c.x = 800; c.y = 400; flyOn(c, 1); flyTo(c, x, 900, 1.2); await wait(.4); } await wait(1); kids.forEach(([c, x]) => { flyOn(c, 0); }); sleepIn(st.wen, 200); sleepIn(st.jo, 290, 870); sleepIn(st.mi, 1400); popWord(st.top, 800, 520, "そーっと", "#5B6EA8", 60); },
  async st => { const M = st.mom; show(M); M.happy = 0; M.sp.head.t = 0; M.hop(.6); await wait(.4); for (let i = 0; i < 3; i++) { tear(st.fx, 1120, 700); await wait(.3); } [[st.wen, 300], [st.jo, 500], [st.mi, 1300]].forEach(([c, x]) => { show(c); flyOn(c, 0); wakeUp(c, x); c.walkTo(820 + Math.random() * 180, 1); }); await wait(1.1); hearts(st.top); chime(); popWord(st.top, 1000, 480, "おかえり！", "#E5607A", 90); },
  async st => { const L = st.lost; L.forEach((c, i) => { c.x = -200 - i * 120; c.walkTo(260 + i * 120, 1.8); }); await wait(1.9); L.forEach(c => c.hop(.7)); st.mom.hop(.5); popWord(st.top, 500, 520, "ようこそ！", "#C9853E", 80); },
  async st => { const P = st.pe, W = st.wen; show(P); P.x = 800; P.y = 560; flyOn(P, 1, 0); P.s = .5; W.x = 760; await W.walkTo(700, .6); W.face = 1; talk(W, 1.6); popWord(st.top, 620, 520, "いっしょに くらそう", "#C9607A", 56); },
  async st => { const P = st.pe; show(P); P.x = 800; P.fy = 560; P.s = .5; for (let i = 0; i < 4; i++) { P.sp.head.t = i % 2 ? 14 : -14; await wait(.25); } P.sp.head.t = 0; talk(P, 1.2); popWord(st.top, 860, 380, "いやだ！", "#4E7E3A", 80); },
  async st => { const P = st.pe; show(P); P.x = 800; P.fy = 560; P.s = .5; talk(P, 1.6); P.sp.armR.t = -150; sparkleBurst(st.fx, 800, 520, 12); chime(); popWord(st.top, 860, 380, "はるに くるよ！", "#4E7E3A", 70); },
  async st => { const P = st.pe, T = st.tk, W = st.wen; show(P); P.x = 800; P.fy = 560; P.s = .5; T.v = 1; T.x = 860; T.y = 520; T.tx = 900; T.ty = 240; W.x = 700; W.face = 1; W.sp.armR.t = -150;
    const wv = setInterval(() => { W.sp.armR.t = W.sp.armR.t < -140 ? -110 : -160; }, 300); await Promise.all([tw(P, "fy", 260, 2.4), tw(P, "s", .12, 2.4), tw(P, "x", 900, 2.4)]); clearInterval(wv); show(P, 0); sparkleBurst(st.fx, 900, 260, 10); chime(); popWord(st.top, 800, 460, "またね……", "#5B6EA8", 70); },
];
function splashAt(st, x, y) { for (let i = 0; i < 14; i++) { const d = el("circle", { r: 8 + Math.random() * 8, fill: "#BFE6F0", ...SK(2) }, st.fx); const vx = (Math.random() - .5) * 400, vy = -300 - Math.random() * 300; let t = 0;
  TICK.add(dt => { t += dt; d.setAttribute("cx", (x + vx * t).toFixed(1)); d.setAttribute("cy", (y + vy * t + 700 * t * t).toFixed(1)); if (t > 1) { d.remove(); return false; } }); } boom(); st.cam.shake = .6; }
