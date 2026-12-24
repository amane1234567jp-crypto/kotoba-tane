/* ================= 場面（はちじゅうにち せかい いっしゅう） ================= */
const wb = g => ({ fx: el("g", {}, g), top: el("g", {}, g) });
function room(g, wall = "#7A4E3A", floor = "#5A3A28") { el("rect", { x: -200, y: -200, width: 2000, height: 1400, fill: wall }, g); for (let x = -100; x < 1800; x += 160) el("path", { d: `M${x} -100 V860`, ...NOF, stroke: mixHex(wall, "#000000", .15), "stroke-width": 8 }, g);
  el("path", { d: "M-200 860 L1800 860 L1800 1200 L-200 1200 Z", fill: floor, ...SK(5) }, g); }
function fireplace(g, x) { el("rect", { x: x - 150, y: 560, width: 300, height: 300, fill: "#B8A89A", ...SK(5) }, g); el("rect", { x: x - 90, y: 680, width: 180, height: 180, fill: "#2B2230", ...SK(4) }, g); const f = el("path", { fill: "#F29A3E", ...SK(3) }, g);
  TICK.add(() => { const t = now(), h = 70 + Math.sin(t * 9) * 12; f.setAttribute("d", `M${x - 60} 858 Q${x - 50} ${858 - h} ${x - 10} ${858 - h * .6} Q${x} ${858 - h * 1.3} ${x + 20} ${858 - h * .7} Q${x + 50} ${858 - h * .9} ${x + 60} 858 Z`); }); }
function armchair(g, x, y, c = "#8E2F2F") { el("rect", { x: x - 80, y: y - 160, width: 160, height: 160, rx: 26, fill: c, ...SK(5) }, g); el("rect", { x: x - 96, y: y - 80, width: 192, height: 80, rx: 20, fill: mixHex(c, "#000000", .15), ...SK(5) }, g); }
function seaBand(g, y, col = "#4E7E9E", col2 = "#9CC2D6") { seaWaves(g, y, col, col2); }
function boatSmall(g) { const k = el("g", {}, g); el("path", { d: "M-160 -20 L160 -20 L120 40 L-130 40 Z", fill: "#8A5A3A", ...SK(5) }, k); el("path", { d: "M0 -20 V-300", ...NOF, ...SK(7) }, k); el("path", { d: "M8 -290 Q140 -170 8 -40 Z", fill: "#F4F1EA", ...SK(5) }, k); return k; }
function mkCrew(g, list) { return list.map(([mk, x, y, s, f]) => pup(g, mk, x, y, s, f)); }
function torchFire(g, x, y, ph) { // かがり火（かごと 三本足、ほのおは 3まい かさね）
  const k = el("g", { transform: `translate(${x} ${y})` }, g); el("circle", { cy: -170, r: 190, fill: gradR("tfG", [[0, "#FFB45E", .55], [1, "#FFB45E", 0]]) }, k);
  el("path", { d: "M-30 60 L-6 -110 M30 60 L6 -110 M0 66 V-110", ...NOF, ...SK(9) }, k); const f = [["#E5662E", 1], ["#F9A83A", .7], ["#FFE79A", .4]].map(([c, s]) => [el("path", { fill: c }, k), s]);
  el("path", { d: "M-42 -150 L42 -150 L26 -104 L-26 -104 Z", fill: "#3A2A26", ...SK(4) }, k); el("path", { d: "M-20 -150 L-14 -104 M0 -150 V-104 M20 -150 L14 -104", ...NOF, stroke: "#6E5248", "stroke-width": 4 }, k);
  TICK.add(() => { const t = now() * 7 + ph; f.forEach(([e, s], i) => { const w = 40 * s, h = (120 + Math.sin(t + i) * 14 + Math.sin(t * 1.7) * 8) * s, l = Math.sin(t * .8 + i) * 12 * s; e.setAttribute("d", `M${-w} -146 C${-w * 1.3} ${-146 - h * .45} ${l - w * .5} ${-146 - h * .55} ${l} ${-146 - h} C${l + w * .4} ${-146 - h * .6} ${w * 1.4} ${-146 - h * .4} ${w} -146 Z`); }); }); }
function hkMorning(st) { st.dayG.setAttribute("opacity", 1); if (st.vgn) st.vgn.setAttribute("opacity", .3); (st.pups2 || []).forEach(p => p.root.removeAttribute("filter")); } // よるが あけて あさの みなとに
const SCENES12 = {
  s_club(g0) { const g = el("g", {}, g0); const clk = wallClock(g, 800, 400, 1); clk.hh = 8; clk.mm = 40;
    el("rect", { x: 560, y: 820, width: 480, height: 26, rx: 6, fill: "#8A5A3A", ...SK(4) }, g); el("path", { d: "M600 846 V960 M1000 846 V960", ...NOF, ...SK(8) }, g);
    [[650, 812], [730, 812], [870, 812]].forEach(([x, y]) => el("rect", { x: x - 22, y: y - 30, width: 44, height: 60, rx: 4, fill: "#F4F1EA", ...SK(3), transform: `rotate(${x % 7 - 3} ${x} ${y})` }, g));
    const mem = mkCrew(g, [[() => makeClub(0), 420, 1000, .9, 1], [() => makeClub(1), 1150, 1000, .9, -1], [() => makeClub(2), 1350, 1000, .88, -1]]);
    const fg = pup(g, makeFogg, 760, 1000, .95, 1); return { clk, mem, fg, ...wb(g0), cam: camera(g) }; },
  s_home(g0) { const g = el("g", {}, g0); const clk = wallClock(g, 1210, 450, .9); clk.hh = 8; clk.mm = 0; const bag = el("g", { opacity: 0 }, g); el("rect", { x: 1000, y: 880, width: 150, height: 110, rx: 14, fill: "#7A4E2E", ...SK(5) }, bag); el("path", { d: "M1040 880 Q1075 840 1110 880", ...NOF, ...SK(7) }, bag);
    const fg = pup(g, makeFogg, 500, 1000, .95, 1), ps = pup(g, makePass, 1500, 1000, .95, -1); return { fg, ps, bag, clk, ...wb(g0), cam: camera(g) }; },
  s_station(g0) { const g = el("g", {}, g0); el("rect", { x: -200, y: 884, width: 2000, height: 50, fill: "#5A5048", opacity: .55 }, g); rails(g, -200, 1800, 900); const eng = makeEngine({ col: "#2F4A3A", noFace: 1, long: 1.1 }); const tg = el("g", {}, g); const T = toyTrain(tg, eng, ["food", "food"]); T.cars.forEach(c => c.root.setAttribute("opacity", .0)); T.x = 1100; T.y = 900; T.s = .62;
    [0, 1].forEach(i => { const c = el("g", { transform: `translate(${-440 - i * 340} 0)` }, T.g); T.g.insertBefore(c, T.g.firstChild); el("rect", { x: -160, y: -210, width: 320, height: 150, rx: 14, fill: "#6E2F2F", ...SK(5) }, c); [-100, -30, 40, 110].forEach(x => el("rect", { x: x - 24, y: -190, width: 48, height: 50, rx: 6, fill: "#FFF6D6", ...SK(3) }, c)); [-110, 110].forEach(x => el("circle", { cx: x, cy: -40, r: 30, fill: "#3B2E2A", ...SK(4) }, c)); });
    const fg = pup(g, makeFogg, 200, 1010, .95, 1), ps = pup(g, makePass, 60, 1010, .92, 1); const bag = el("g", {}, ps.armR.hand); el("rect", { x: 20, y: -100, width: 70, height: 54, rx: 8, fill: "#7A4E2E", ...SK(4) }, bag);
    return { T, eng, fg, ps, ...wb(g0), cam: camera(g) }; },
  s_ship(g0) { const g = el("g", {}, g0); const back = el("g", {}, g); 
    const sh = el("g", {}, g); steamer(sh, 0, 0, 1); const S = { x: 800, y: 780, rock: 1 }; const smk = el("g", {}, g); let pt = 0; const puffs = [];
    TICK.add(dt => { const t = now(); sh.setAttribute("transform", `translate(${S.x.toFixed(1)} ${(S.y + Math.sin(t * 1.6) * 8 * S.rock).toFixed(1)}) rotate(${(Math.sin(t * 1.2) * 1.5 * S.rock).toFixed(2)})`); pt -= dt; if (pt < 0 && S.smoke !== 0) { pt = .3; [-60, 60].forEach(fx => puffs.push({ c: el("circle", { fill: "#B8B8C0", opacity: .8 }, smk), x: S.x + fx, y: S.y - 250, k: 0 })); }
      for (let i = puffs.length - 1; i >= 0; i--) { const p = puffs[i]; p.k += dt * .5; p.x -= 60 * dt; p.y -= 50 * dt; p.c.setAttribute("cx", p.x.toFixed(1)); p.c.setAttribute("cy", p.y.toFixed(1)); p.c.setAttribute("r", (16 + p.k * 60).toFixed(1)); p.c.setAttribute("opacity", Math.max(0, .8 - p.k).toFixed(2)); if (p.k > .8) { p.c.remove(); puffs.splice(i, 1); } } });
    const crew = el("g", {}, sh); const fg = pup(crew, makeFogg, -120, -128, .5, 1), ps = pup(crew, makePass, -40, -128, .48, 1), au = pup(crew, makeAouda, 40, -128, .46, 1); au.root.setAttribute("opacity", 0); const fixC = pup(crew, makeFix, 130, -128, .48, -1); fixC.root.setAttribute("opacity", 0);
    const front = el("g", {}, g); frontWave(front, 830, "s_sea.jpg"); return { S, sh, fg, ps, au, fixC, back, ...wb(g0), cam: camera(g) }; },
  s_suez(g0) { const g = el("g", {}, g0); const fx_ = pup(g, makeFix, 1350, 1000, .95, -1), fg = pup(g, makeFogg, -200, 1000, .95, 1), ps = pup(g, makePass, -360, 1000, .92, 1); return { fix: fx_, fg, ps, ...wb(g0), cam: camera(g) }; },
  s_train(g0) { const g = el("g", {}, g0); rails(g, -200, 1150, 920);
    const stop = el("g", {}, g); el("path", { d: "M1180 920 L1300 920", ...NOF, ...SK(8) }, stop); el("rect", { x: 1190, y: 840, width: 120, height: 40, fill: "#F4F1EA", ...SK(4) }, stop); el("path", { d: "M1200 880 V920 M1300 880 V920", ...NOF, ...SK(6) }, stop);
    const eng = makeEngine({ col: "#3E5A3E", noFace: 1 }); const T = toyTrain(g, eng, ["food"]); T.cars[0].root.innerHTML = ""; const c = T.cars[0].root; el("rect", { x: -160, y: -210, width: 320, height: 150, rx: 14, fill: "#8A5A3A", ...SK(5) }, c); [-100, -30, 40, 110].forEach(x => el("rect", { x: x - 24, y: -190, width: 48, height: 50, rx: 6, fill: "#FFF6D6", ...SK(3) }, c)); [-110, 110].forEach(x => el("circle", { cx: x, cy: -40, r: 30, fill: "#3B2E2A", ...SK(4) }, c));
    T.x = -300; T.y = 920; T.s = .62; const ppl = el("g", { opacity: 0 }, g); const fg = pup(ppl, makeFogg, 600, 1010, .9, 1), ps = pup(ppl, makePass, 450, 1010, .88, 1);
    return { T, eng, ppl, fg, ps, ...wb(g0), cam: camera(g) }; },
  s_jungle(g0) { const g = el("g", {}, g0); const Z = makeElephant(g, -300, 1000, .9); const riders = el("g", {}, Z.seat);
    const fg = pup(riders, makeFogg, -40, 0, .55, 1), ps = pup(riders, makePass, 50, 0, .55, 1), au = pup(riders, makeAouda, 120, 0, .5, 1); au.root.setAttribute("opacity", 0);
    const front = el("g", {}, g); 
    return { Z, fg, ps, au, ...wb(g0), cam: camera(g) }; },
  s_temple(g0) { const g = el("g", {}, g0); const glow = glowAt(g, 800, 820, 360);
    const fire = el("g", {}, g); [560, 1010].forEach((x, i) => torchFire(fire, x, 900, i * 2.1)); // 石だんの りょうわきの かがり火
    const au = pup(g, makeAouda, 800, 1000, .9, 1); au.sp.armL.t = 40; au.sp.armR.t = -40; const bad = mkCrew(g, [[() => makeEuro({ hair: "#2B2326", style: "bald", beard: "full", skin: "#C89A70", outfit: "night" }), 1100, 1000, .9, -1], [() => makeEuro({ hair: "#2B2326", style: "short", beard: "mous", skin: "#C89A70", outfit: "night" }), 1300, 1000, .9, -1]]);
    const ps = pup(g, makePass, -200, 1000, .9, 1); const bushes = el("g", {}, g); [200, 450].forEach(x => el("image", { href: PAINT_DIR + "s_bush.webp", x: x - 190, y: 800, width: 380, height: 270 }, bushes));
    return { au, bad, ps, fire, ...wb(g0), cam: camera(g) }; },
  s_hk(g0) { const g = el("g", {}, g0); const dayG = bgLayer(g, "s_hk2.jpg"); dayG.setAttribute("opacity", 0); const sh = el("g", {}, g); steamer(sh, 1100, 760, .7, "#2B2B36"); foam(sh, 1100, 786, 215); const ship = { x: 0 }; TICK.add(() => sh.setAttribute("transform", `translate(${ship.x.toFixed(1)} 0)`));
    const fg = pup(g, makeFogg, 400, 1000, .95, 1), fix = pup(g, makeFix, 1450, 1000, .95, -1), au = pup(g, makeAouda, 250, 1000, .9, 1); const boat = el("g", { opacity: 0 }, g); const bt = boatSmall(boat); boat.setAttribute("transform", "translate(1000 800) scale(.8)");
    return { fg, fix, au, ship, boat, dayG, ...wb(g0), cam: camera(g) }; },
  s_inn(g0) { const g = el("g", {}, g0); el("rect", { x: 500, y: 820, width: 600, height: 28, rx: 6, fill: "#8A5A3A", ...SK(4) }, g); el("path", { d: "M540 848 V960 M1060 848 V960", ...NOF, ...SK(8) }, g);
    const cup = el("g", {}, g); el("path", { d: "M690 820 L700 760 L740 760 L750 820 Z", fill: "#F4F1EA", ...SK(4) }, cup); const zz = el("g", { opacity: 0 }, g);
    const ps = pup(g, makePass, 600, 1000, .95, 1), fix = pup(g, makeFix, 1000, 1000, .95, -1); return { ps, fix, cup, zz, ...wb(g0), cam: camera(g) }; },
  s_storm(g0) { const g = el("g", {}, g0); const rain = el("g", { stroke: "#9AB4E8", "stroke-width": 3, opacity: .7 }, g); TICK.add(() => { const t = now(); rain.innerHTML = ""; for (let i = 0; i < 36; i++) { const x = (i * 97 + t * 500) % 1900 - 150, y = (i * 61 + t * 900) % 900; el("path", { d: `M${x} ${y} l-24 60` }, rain); } });
     const bg = el("g", {}, g); boatSmall(bg); const crew = el("g", {}, bg); bg.insertBefore(crew, bg.firstChild); const fg = pup(crew, makeFogg, -60, -20, .55, 1), au = pup(crew, makeAouda, 30, -20, .5, 1), cap = pup(crew, () => makeEuro({ hair: "#B8A88C", style: "short", beard: "full", outfit: "sailor" }), 110, -20, .56, -1);
    const B = { x: 800, y: 880, amp: 1 }; TICK.add(() => { const t = now(); bg.setAttribute("transform", `translate(${B.x.toFixed(1)} ${(B.y + Math.sin(t * 3) * 34 * B.amp).toFixed(1)}) rotate(${(Math.sin(t * 2.3) * 14 * B.amp).toFixed(2)})`); });
    const front = el("g", {}, g); frontWave(front, 925, "s_storm.jpg"); return { B, fg, au, cap, ...wb(g0), cam: camera(g) }; },
  s_sea(g0) { const g = SCENES12.s_ship(g0); g.au.root.setAttribute("opacity", 1); return g; },
  s_yokohama(g0) { const g = el("g", {}, g0); const tent = el("g", {}, g); el("path", { d: "M900 860 L900 660 L1050 520 L1200 660 L1200 860 Z", fill: "#E5404F", ...SK(5) }, tent); el("path", { d: "M960 860 L960 680 M1020 860 L1020 640 M1080 860 L1080 640 M1140 860 L1140 680", ...NOF, stroke: "#FFFFFF", "stroke-width": 14 }, tent); flagPole(g, 1050, 520, 120, "#F2C64E");
    const ps = pup(g, makePass, 300, 1000, .95, 1); return { ps, ...wb(g0), cam: camera(g) }; },
  s_circus(g0) { const g = el("g", {}, g0); const lights = glowAt(g, 600, 700, 420); const pyr = el("g", {}, g); const P = { x: 600, y: 1000 }; const acro = []; const rows = [[-160, 0], [-55, 0], [55, 0], [160, 0], [-105, -200], [0, -200], [105, -200], [-55, -400], [55, -400], [0, -600]];
    rows.forEach(([x, y], i) => { const a = i === 1 ? makePass("tengu") : makeEuro({ hair: "#2B2326", style: "short", skin: "#EBC3A0", outfit: "tengu" }); pyr.appendChild(a.root); place2(a, x, y, .55, 1); tenguMask(a); a.sp.armL.t = 140; a.sp.armR.t = -140; acro.push(a); });
    TICK.add(() => pyr.setAttribute("transform", `translate(${P.x} ${P.y})`));
    const seats = el("g", {}, g); el("path", { d: "M1050 1200 L1100 900 L1800 900 L1800 1200 Z", fill: texFill("t_deck.jpg", 1000, 860, 700, 420), ...SK(5) }, seats);
    const fg = pup(g, makeFogg, 1250, 1040, .9, -1), au = pup(g, makeAouda, 1410, 1040, .86, -1); return { acro, pass: acro[1], P, fg, au, ...wb(g0), cam: camera(g) }; },
  s_prairie(g0) { const g = el("g", {}, g0); const herd = el("g", { opacity: 0 }, g); for (let i = 0; i < 9; i++) bison(herd, 100 + i * 180, 900 + (i % 3) * 30, .9 - (i % 3) * .1);
    rails(g, -200, 1800, 980); const eng = makeEngine({ col: "#2F2F3A", noFace: 1 }); const T = toyTrain(g, eng, ["food", "food"]); T.cars.forEach(c => { c.root.innerHTML = ""; el("rect", { x: -160, y: -210, width: 320, height: 150, rx: 14, fill: "#6E5A3A", ...SK(5) }, c.root); [-100, -30, 40, 110].forEach(x => el("rect", { x: x - 24, y: -190, width: 48, height: 50, rx: 6, fill: "#FFF6D6", ...SK(3) }, c.root)); [-110, 110].forEach(x => el("circle", { cx: x, cy: -40, r: 30, fill: "#3B2E2A", ...SK(4) }, c.root)); });
    T.x = 1100; T.y = 980; T.s = .6; const rob = el("g", { opacity: 0 }, g); const robs = mkCrew(rob, [[() => makeEuro({ hair: "#3B2E2A", style: "short", beard: "full", outfit: "night" }), 1450, 1060, .8, -1], [() => makeEuro({ hair: "#5A3A22", style: "slick", beard: "mous", outfit: "night" }), 1580, 1060, .8, -1]]);
    const ps = pup(g, makePass, -200, 1060, .8, 1); return { herd, T, eng, rob, robs, ps, ...wb(g0), cam: camera(g) }; },
  s_bridge(g0) { const g = el("g", {}, g0); el("path", { d: "M-200 820 L450 820 L520 1200 L-200 1200 Z M1150 820 L1800 820 L1800 1200 L1080 1200 Z", fill: texFill("t_rock.jpg", -200, 818, 800, 420), ...SK(5) }, g); const br = el("g", {}, g); const beams = []; for (let x = 470; x <= 1130; x += 110) { const b = el("path", { d: `M${x} 830 L${x + 40} 1150 M${x + 110} 830 L${x + 70} 1150 M${x} 830 L${x + 110} 830`, ...NOF, stroke: "#8A6A44", "stroke-width": 14, "stroke-linecap": "round" }, br); beams.push({ b, x, dy: 0, vy: 0, r: 0 }); }
    rails(g, -200, 450, 820); rails(g, 1150, 1800, 820); const deck = el("g", {}, br); rails(deck, 450, 1150, 820);
    const eng = makeEngine({ col: "#2F2F3A", noFace: 1 }); const T = toyTrain(g, eng, ["food"]); T.cars[0].root.innerHTML = ""; const c = T.cars[0].root; el("rect", { x: -160, y: -210, width: 320, height: 150, rx: 14, fill: "#6E5A3A", ...SK(5) }, c); [-110, 110].forEach(x => el("circle", { cx: x, cy: -40, r: 30, fill: "#3B2E2A", ...SK(4) }, c));
    T.x = 200; T.y = 820; T.s = .55; const fall = { on: 0 }; TICK.add(dt => { if (!fall.on) return; beams.forEach((b, i) => { b.vy += 900 * dt; b.dy += b.vy * dt * (0.6 + i * .08); b.r += dt * (i % 2 ? 30 : -30); b.b.setAttribute("transform", `translate(0 ${b.dy.toFixed(1)}) rotate(${b.r.toFixed(1)} ${b.x + 55} 990)`); }); deck.setAttribute("transform", `translate(0 ${beams[3].dy.toFixed(1)})`); });
    return { T, eng, fall, ...wb(g0), cam: camera(g) }; },
  s_snow(g0) { const g = el("g", {}, g0); const snow = el("g", {}, g); const fl = []; for (let i = 0; i < 40; i++) fl.push({ c: el("circle", { r: 4 + (i % 3) * 2, fill: "#FFFFFF", stroke: "#C9D9E6", "stroke-width": 2 }, snow), x: Math.random() * 1700, y: Math.random() * 1000 });
    TICK.add(dt => fl.forEach(f => { f.y += 80 * dt; f.x -= 120 * dt * (S.v || .3); if (f.y > 1100) f.y = -20; if (f.x < -100) f.x = 1700; f.c.setAttribute("cx", f.x.toFixed(1)); f.c.setAttribute("cy", f.y.toFixed(1)); }));
    const sl = el("g", {}, g); const sd = sailSled(sl); const crew = el("g", {}, sl); sl.insertBefore(crew, sl.lastChild); mkCrew(crew, [[makeFogg, -120, -60, .5, 1], [makeAouda, -30, -60, .46, 1], [makePass, 60, -60, .5, 1], [makeFix, 140, -60, .5, 1]]);
    const S = { x: -400, y: 980, v: .3 }; TICK.add(() => sl.setAttribute("transform", `translate(${S.x.toFixed(1)} ${(S.y + Math.sin(now() * 10) * 3).toFixed(1)})`)); return { S, ...wb(g0), cam: camera(g) }; },
  s_ny(g0) { const g = el("g", {}, g0); const sh = el("g", {}, g); steamer(sh, 0, 0, .7); foam(sh, 0, 26, 215); const ship = { x: 900 }; TICK.add(() => sh.setAttribute("transform", `translate(${ship.x.toFixed(1)} 760)`)); const crew = mkCrew(g, [[makeFogg, -200, 1000, .95, 1], [makeAouda, -340, 1000, .9, 1], [makePass, -480, 1000, .92, 1]]); return { ship, crew, ...wb(g0), cam: camera(g) }; },
  s_liverpool(g0) { const g = el("g", {}, g0); const fg = pup(g, makeFogg, 600, 1010, .95, 1), au = pup(g, makeAouda, 440, 1010, .9, 1), ps = pup(g, makePass, 300, 1010, .92, 1), fix = pup(g, makeFix, 1500, 1010, .95, -1), pol = pup(g, () => makeEuro({ hair: "#5A4232", style: "short", beard: "mous", outfit: "police" }), 1650, 1010, .95, -1);
    const bars = el("g", { opacity: 0 }, g); el("rect", { x: 440, y: 560, width: 320, height: 460, fill: "none", ...SK(10) }, bars); for (let x = 480; x < 760; x += 50) el("path", { d: `M${x} 560 V1020`, ...NOF, ...SK(10) }, bars);
    return { fg, au, ps, fix, pol, bars, ...wb(g0), cam: camera(g) }; },
  s_home2(g0) { const g = el("g", {}, g0); const lamp = glowAt(g, 1300, 540, 300); const cal = el("g", {}, g); el("rect", { x: 160, y: 360, width: 200, height: 220, rx: 10, fill: "#FFFFFF", ...SK(5) }, cal); el("rect", { x: 160, y: 360, width: 200, height: 56, rx: 10, fill: "#E5404F", ...SK(5) }, cal); const calT = el("text", { x: 260, y: 520, "text-anchor": "middle", "font-size": 90, "font-family": "Mochiy Pop One, sans-serif", fill: EI }, cal); calT.textContent = "22";
    const fg = pup(g, makeFogg, 700, 1000, .95, 1), au = pup(g, makeAouda, 950, 1000, .9, -1), ps = pup(g, makePass, 1500, 1000, .92, -1); return { fg, au, ps, calT, ...wb(g0), cam: camera(g) }; },
};
/* ---------- うごき ---------- */
const ACTS_S1 = [
  async st => { const F = st.fg; F.face = 1; await wait(.3); F.sp.head.t = 6; popWord(st.top, 760, 450, "フォッグさん", "#2B2B36", 70); sparkleBurst(st.fx, 760, 560, 8); },
  async st => { const C = st.clk; for (let i = 0; i < 3; i++) { await tw(C, "mm", C.mm + 20, .6); popWord(st.top, 800, 450, "チクタク", "#7A4E2E", 50); } st.fg.sp.armR.t = -40; },
  async st => { const M = st.mem[1]; M.sp.armR.t = -120; talk(M, 1.6); await wait(.4); popWord(st.top, 1150, 520, "みつきは かかるさ！", "#3E4A5A", 64); st.mem.forEach(m => m.hop(.2)); },
  async st => { const F = st.fg; F.sp.armR.t = -150; talk(F, 1.2); await wait(.3); popWord(st.top, 760, 450, "はちじゅうにち！", "#C9353E", 100); st.mem.forEach(m => { m.sp.eye.t = 1.4; m.hop(.4); }); st.cam.shake = .4; },
  async st => { const C = st.cam; C.cx = 800; C.cy = 820; await tw(C, "z", 1.4, .8); sparkleBurst(st.fx, 800, 800, 16, ["#F2C64E", "#FFFFFF"]); popWord(st.top, 800, 520, "かけだ！", "#E5404F", 120); chime(); st.mem.forEach(m => m.hop(.6)); },
  async st => { const F = st.fg, P = st.ps; await P.walkTo(1000, 1.6); P.face = -1; F.sp.armR.t = -130; talk(F, 1.4); popWord(st.top, 760, 450, "せかい いっしゅうだ！", "#2B2B36", 70); },
  async st => { const P = st.ps; P.x = 1000; P.face = -1; P.sp.eye.t = 1.6; P.hop(1); st.cam.shake = .4; popWord(st.top, 1000, 450, "えっ！？", "#C9353E", 130); sweat(st.fx, 1060, 600); },
  async st => { const F = st.fg, P = st.ps; await Promise.all([F.walkTo(900, 2.4), P.walkTo(760, 2.4)]); popWord(st.top, 800, 450, "いそげ！", "#2B2B36", 90); },
  async st => { const S = st.S; S.x = -200; await tw(S, "x", 900, 3.6, ease.out); popWord(st.top, 800, 450, "スエズへ！", "#3E6E9A", 90); },
  async st => { const X = st.fix; X.face = -1; X.sp.armR.t = -60; await wait(.4); popWord(st.top, 1350, 520, "フィックス けいじ", "#8A6A44", 60); X.hop(.4); },
  async st => { const X = st.fix, F = st.fg; F.walkTo(500, 2); await wait(.6); X.sp.armR.t = -150; talk(X, 1.6); popWord(st.top, 1300, 500, "どろぼうだ！", "#E5404F", 90); st.cam.shake = .3; },
  async st => { const F = st.fg, P = st.ps, X = st.fix; F.x = 500; P.x = 340; await Promise.all([F.walkTo(1250, 3), P.walkTo(1100, 3), (async () => { await wait(.8); X.sp.lean.t = 14; await X.walkTo(750, 3); })()]); popWord(st.top, 760, 500, "こっそり……", "#8A6A44", 64); },
  async st => { const T = st.T; T.eng.v = 2; await tw(T, "x", 700, 3, ease.out); T.eng.v = .5; popWord(st.top, 800, 450, "インドを よこぎる！", "#3E5A3E", 70); },
  async st => { const T = st.T; T.x = 700; T.eng.v = 1; await tw(T, "x", 1000, 1.2, ease.out); T.eng.v = 0; st.cam.shake = 1; boom(); popWord(st.top, 1180, 600, "おしまい！？", "#E5404F", 100); st.ppl.setAttribute("opacity", 1); st.fg.sp.eye.t = 1.4; },
  async st => { const Z = st.Z; Z.walk = 1; await tw(Z, "x", 700, 3.4, ease.out); Z.walk = 0; Z.trunk = -1; await wait(.5); Z.trunk = 0; popWord(st.top, 800, 450, "ぞうだ！", "#7E7E8C", 100); },
  async st => { const Z = st.Z; Z.x = 700; Z.walk = 1; const C = st.cam; C.cx = 800; C.cy = 760; tw(C, "z", 1.2, 2); await tw(Z, "x", 1100, 4, ease.lin); Z.walk = 0; popWord(st.top, 900, 450, "ゆらゆら", "#4E8A4A", 80); },
  async st => { for (let i = 0; i < 4; i++) { popWord(st.top, 400 + i * 260, 280 + (i % 2) * 80, "ドン", "#E5404F", 70); st.cam.shake = .3; boom(); await wait(.5); } },
  async st => { const C = st.cam; C.cx = 800; C.cy = 800; await tw(C, "z", 1.5, 1); st.au.sp.head.t = -10; popWord(st.top, 800, 450, "アウダさん", "#E58A3E", 70); },
  async st => { // たすけだす（山場）
    const P = st.ps, A = st.au; await P.walkTo(600, 1.6); flash(st.top, .8); st.cam.shake = 1; smokeBurst(st.fx, 800, 800, 1.2); st.bad.forEach(b => { b.sp.eye.t = 1.6; b.hop(1); });
    await wait(.4); P.x = 760; A.face = -1; popWord(st.top, 800, 450, "たすけた！", "#E5404F", 130, true); await Promise.all([P.walkTo(250, 1.4), A.walkTo(380, 1.4)]); },
  async st => { const Z = st.Z; Z.x = 600; st.au.root.setAttribute("opacity", 1); Z.trunk = -1.4; popWord(st.top, 900, 450, "パオーン！", "#7E7E8C", 110); await wait(.6); Z.trunk = 0; Z.walk = 1; await tw(Z, "x", 1100, 3, ease.io); Z.walk = 0; },
];
const ACTS_S2 = [
  async st => { await wait(.3); sparkleBurst(st.fx, 400, 320, 14, ["#FFD27A", "#E5404F"]); popWord(st.top, 1100, 450, "ホンコン", "#E5404F", 90); },
  async st => { const X = st.fix; X.sp.armR.t = -60; await X.walkTo(1200, 1.6); popWord(st.top, 1200, 500, "まだか……", "#8A6A44", 70); sweat(st.fx, 1250, 640); },
  async st => { const X = st.fix; X.x = 1200; X.face = 1; await wait(.4); X.face = -1; X.sp.head.t = 10; popWord(st.top, 1200, 480, "ふふふ……", "#8A6A44", 80); },
  async st => { const X = st.fix, P = st.ps; X.sp.armR.t = -80; talk(X, 1.4); await wait(.8); P.sp.armR.t = -100; await wait(.6); popWord(st.top, 720, 600, "ごくごく", "#7A3A2E", 70); },
  async st => { const P = st.ps; P.sp.lean.t = 30; P.sp.eye.t = .1; for (let i = 0; i < 3; i++) { popWord(st.top, 640 + i * 60, 600 - i * 70, "Z", "#3E5A8A", 60 + i * 12); await wait(.5); } popWord(st.top, 640, 450, "ぐうぐう", "#3E5A8A", 70); },
  async st => { const F = st.fg; hkMorning(st); await F.walkTo(800, 2); await tw(st.ship, "x", 900, 2, ease.io); F.sp.eye.t = 1.5; popWord(st.top, 1300, 500, "でたあと！", "#E5404F", 90); },
  async st => { const F = st.fg; F.x = 800; hkMorning(st); st.boat.setAttribute("opacity", 1); F.sp.armR.t = -120; await wait(.4); popWord(st.top, 1000, 520, "ほかけぶねで！", "#3E6E9A", 70); sparkleBurst(st.fx, 1000, 700, 8); },
  async st => { const B = st.B; B.amp = .6; await wait(.4); flash(st.top, .7); boom(); st.cam.shake = .8; popWord(st.top, 800, 450, "ゴロゴロ！", "#F2C64E", 110); B.amp = 1.2; },
  async st => { const B = st.B; B.amp = 1.6; for (let i = 0; i < 2; i++) { st.cam.shake = 1; popWord(st.top, 500 + i * 600, 560, "ざぶーん！", "#7F96C9", 100); smokeBurst(st.fx, 500 + i * 600, 900, 1); await wait(.9); } },
  async st => { const B = st.B; B.amp = 1.2; st.cap.sp.armL.t = 60; st.cap.sp.armR.t = 60; await wait(.6); popWord(st.top, 900, 520, "まもりぬけ！", "#2F4A7A", 80); await tw(B, "amp", .5, 2); },
  async st => { const S = st.S; st.ps.root.setAttribute("opacity", 0); S.x = 1700; await tw(S, "x", 1100, 3, ease.out); sparkleBurst(st.fx, 1100, 600, 14); popWord(st.top, 800, 450, "まにあう！", "#E5655A", 100); chime(); },
  async st => { const P = st.ps; P.walkTo(700, 2.4); await wait(1.6); P.sp.head.t = -8; popWord(st.top, 700, 500, "ひとりぼっち……", "#3E5A8A", 64); },
  async st => { const P = st.ps; P.x = 700; P.sp.lean.t = 10; popWord(st.top, 700, 500, "ぺこぺこ", "#C9353E", 70); await wait(.6); P.sp.lean.t = 0; await P.walkTo(1000, 1.4); popWord(st.top, 1050, 450, "サーカス！", "#E5404F", 90); },
  async st => { const C = st.cam; C.cx = 600; C.cy = 700; await tw(C, "z", 1.25, 1.2); popWord(st.top, 600, 450, "にんげん ピラミッド", "#E5404F", 64); sparkleBurst(st.fx, 600, 400, 12); },
  async st => { const P = st.pass; P.sp.head.t = 20; await wait(.6); const C = st.cam; C.cx = 1300; C.cy = 820; await tw(C, "z", 1.6, 1); popWord(st.top, 1440, 560, "!!", "#E5404F", 110); },
  async st => { // ガラガラ がっしゃーん（山場）
    const P = st.pass; st.cam.z = 1; P.hop(1.4); flash(st.top, .6); boom(); st.cam.shake = 1.4; popWord(st.top, 800, 450, "がっしゃーん！", "#E5404F", 130, true);
    st.acro.forEach((a, i) => { if (a === P) return; const o = { vx: (Math.random() - .5) * 600, vy: -300 - Math.random() * 300 }; TICK.add(dt => { o.vy += 1400 * dt; a.x += o.vx * dt; a.y = Math.min(0, a.y + o.vy * dt); a.sp.lean.t = o.vx > 0 ? 50 : -50; if (a.y >= 0) return false; }); }); await P.walkTo(640, 1.2); popWord(st.top, 1100, 520, "だんなさま！", "#C9353E", 80); },
  async st => { const P = st.pass, F = st.fg, A = st.au; st.cam.z = 1; P.x = 640; P.y = 0; P.tengu.setAttribute("opacity", 0); await P.walkTo(660, .6); F.happy = A.happy = P.happy = 1; [F, A, P].forEach(c => c.hop(.6)); sparkleBurst(st.fx, 1350, 760, 16); hearts(st.fx); },
  async st => { const S = st.S; S.x = 300; await tw(S, "x", 1300, 5, ease.io); popWord(st.top, 800, 450, "たいへいよう", "#3E6E9A", 90); },
  async st => { const S = st.S; S.x = 800; st.fixC.root.setAttribute("opacity", 1); const C = st.cam; C.cx = 870; C.cy = 680; await tw(C, "z", 1.8, 1.2); popWord(st.top, 900, 450, "……ふふ", "#8A6A44", 80); },
  async st => { const S = st.S; S.x = 800; st.fixC.root.setAttribute("opacity", 1); await tw(S, "x", 1100, 2, ease.io); sparkleBurst(st.fx, 1400, 400, 12); popWord(st.top, 800, 450, "めざせ アメリカ！", "#E5655A", 90); chime(); },
];
const ACTS_S3 = [
  async st => { const T = st.T; T.x = -300; T.eng.v = 2; await tw(T, "x", 900, 3.4, ease.out); T.eng.v = .5; popWord(st.top, 800, 450, "アメリカ たいりく", "#2F2F3A", 70); },
  async st => { const T = st.T; T.x = 900; T.eng.v = .6; await tw(T, "x", 1100, 1.2, ease.out); T.eng.v = 0; st.herd.setAttribute("opacity", 1); st.cam.shake = .8; boom(); popWord(st.top, 800, 450, "ドドドド！", "#7A5232", 110); },
  async st => { st.herd.setAttribute("opacity", 1); st.T.x = 1100; const h = { x: 0 }; TICK.add(() => st.herd.setAttribute("transform", `translate(${h.x.toFixed(1)} 0)`)); popWord(st.top, 800, 450, "じーっ……", "#5A3A22", 80); await tw(h, "x", -1900, 6, ease.lin); },
  async st => { const T = st.T; T.eng.v = .6; await tw(T, "x", 330, 1.6, ease.out); T.eng.v = 0; const C = st.cam; C.cx = 800; C.cy = 900; await tw(C, "z", 1.2, 1); popWord(st.top, 800, 450, "ギシギシ……", "#8A6A44", 90); },
  async st => { const T = st.T; T.x = 330; T.eng.v = .3; await wait(.4); popWord(st.top, 800, 450, "いっきに いくぞ！", "#E5404F", 90); st.cam.shake = .4; T.eng.puff = 2; },
  async st => { // はしを わたりきる（山場）
    const T = st.T, C = st.cam; T.x = 330; T.eng.v = 3; T.eng.puff = 2.5; await tw(T, "x", 1500, 1.6, k => k * k); st.fall.on = 1; C.shake = 1.4; boom(); flash(st.top, .5); popWord(st.top, 800, 450, "ガラガラ！", "#E5404F", 140, true); await tw(T, "x", 1700, 1, ease.out); T.eng.v = .3; },
  async st => { st.rob.setAttribute("opacity", 1); st.T.x = 700; st.robs.forEach(r => r.hop(.8)); st.cam.shake = .6; popWord(st.top, 1500, 600, "ごうとうだ！", "#E5404F", 90); await Promise.all(st.robs.map((r, i) => r.walkTo(1250 + i * 120, 1.6))); },
  async st => { st.rob.setAttribute("opacity", 1); const P = st.ps, T = st.T; T.x = 700; T.eng.v = .5; await P.walkTo(380, 1.8); P.sp.lean.t = 60; await wait(.4); popWord(st.top, 400, 760, "カチッ！", "#E5404F", 90); sparkleBurst(st.fx, 420, 950, 10); await tw(T, "x", 1000, 2, ease.out); T.eng.v = 0; },
  async st => { const S = st.S; S.v = 1.5; await tw(S, "x", 800, 3, ease.out); S.v = 1; popWord(st.top, 800, 450, "びゅーん！", "#3E6E9A", 110); },
  async st => { const Sh = st.ship; await Promise.all(st.crew.map((c, i) => c.walkTo(800 - i * 140, 2.2))); await tw(Sh, "x", 1900, 2, ease.io); st.crew[0].sp.eye.t = 1.5; popWord(st.top, 1300, 480, "いま でた！？", "#E5404F", 90); },
  async st => { const S = st.S; S.x = -200; st.au.root.setAttribute("opacity", 1); sparkleBurst(st.fx, 400, 600, 14, ["#F2C64E", "#FFFFFF"]); popWord(st.top, 400, 450, "まるごと かう！", "#2B2B36", 70); await tw(S, "x", 900, 3.4, ease.out); },
  async st => { const S = st.S; S.x = 900; S.smoke = 0; await wait(.6); popWord(st.top, 900, 450, "せきたんが ない！", "#E5404F", 80); st.cam.shake = .4; },
  async st => { const S = st.S; S.x = 900; S.smoke = 1; for (let i = 0; i < 3; i++) { sparkleBurst(st.fx, 860, 560, 10, ["#F29A3E", "#E5404F", "#FFE27A"]); popWord(st.top, 600 + i * 280, 420 - i * 40, "ぼうぼう", "#E5404F", 70); await wait(.6); } await tw(S, "x", 1200, 2, ease.io); },
  async st => { const X = st.fix; X.sp.armR.t = -150; await X.walkTo(800, 1.6); st.cam.shake = .6; popWord(st.top, 900, 450, "たいほする！", "#E5404F", 110); st.bars.setAttribute("opacity", 1); },
  async st => { st.bars.setAttribute("opacity", 1); const X = st.fix, Po = st.pol; X.x = 800; await Po.walkTo(1000, 1.4); talk(Po, 1.4); await wait(1); st.bars.setAttribute("opacity", 0); X.sp.eye.t = 1.6; sweat(st.fx, 860, 620); popWord(st.top, 900, 450, "えっ……", "#8A6A44", 90); },
  async st => { const F = st.fg; F.sp.head.t = 16; F.sp.lean.t = 6; await wait(.6); popWord(st.top, 700, 450, "まにあわなかった……", "#5A4A3A", 60); },
  async st => { const A = st.au, F = st.fg; F.sp.head.t = 0; await A.walkTo(830, 1.4); A.happy = 1; F.happy = 1; hearts(st.fx); popWord(st.top, 780, 450, "けっこん しましょう", "#E5655A", 64); },
  async st => { const P = st.ps; await P.walkTo(1700, 1.4); await wait(.3); await P.walkTo(1300, 1); P.hop(1); st.cam.shake = .6; popWord(st.top, 860, 450, "どようび！？", "#E5404F", 110); },
  async st => { const t = st.calT; t.textContent = "21"; sparkleBurst(st.fx, 260, 470, 14); popWord(st.top, 260, 450, "いちにち とく！", "#E5404F", 80); st.fg.sp.eye.t = 1.6; st.fg.hop(.8); },
  async st => { // とけいが なる ちょうど その とき（山場）
    const C = st.clk, F = st.fg; C.hh = 8; C.mm = 44; F.x = -200; st.mem.forEach(m => m.face = 1); const zoom = st.cam; zoom.cx = 800; zoom.cy = 380; await tw(zoom, "z", 1.6, .8);
    for (let i = 0; i < 3; i++) { await tw(C, "mm", C.mm + .33, .5); popWord(st.top, 800, 450, "チク", "#7A4E2E", 50); } zoom.z = 1; await F.walkTo(760, .9); C.mm = 45; flash(st.top, .9); chime(); st.cam.shake = 1; popWord(st.top, 800, 450, "まにあった！", "#E5404F", 140, true); st.mem.forEach(m => m.hop(1)); },
  async st => { const F = st.fg; F.x = 760; F.sp.armR.t = -150; st.mem.forEach(m => { m.happy = 1; m.hop(.6); }); for (let i = 0; i < 4; i++) { sparkleBurst(st.fx, 300 + i * 340, 500, 16); await wait(.3); } popWord(st.top, 800, 450, "せかい いっしゅう！", "#C9353E", 110); chime(); },
];
