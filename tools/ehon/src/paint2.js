/* ================= 描いた 背景 その2（きかんしゃ・せかいいっしゅう・のっぺらぼう・ピーター・はなぞの） =================
   場面の 関数から ベクターの 背景は けして ある。ここで 絵・足もとの かげ・光の いろ・空気の うごきを たす。
   絵は カメラの グループ（g0 の さいしょの g）の なかに いれるので、ズームや ゆれにも ついて くる。 */
function texFill(file, x, y, w, h) { // 質感の 絵を 塗りに つかう（甲板・がけ・くさ）
  const id = "tx_" + file.replace(/\W/g, "_") + [x, y, w, h].join("_").replace(/-/g, "m"); if (!document.getElementById(id)) { const p = el("pattern", { id, patternUnits: "userSpaceOnUse", x, y, width: w, height: h }, defs); el("image", { href: PAINT_DIR + file, x: 0, y: 0, width: w, height: h, preserveAspectRatio: "none" }, p); }
  return `url(#${id})`; }
function bgLayer(g, file, box = [-48, -30, 1696, 1060]) { const k = el("g", {}, g); el("image", { href: PAINT_DIR + file, x: box[0], y: box[1], width: box[2], height: box[3], preserveAspectRatio: "xMidYMid slice" }, k); return k; }
function frontWave(g, y, file) { // てまえの 波：描いた 海の 下の ほうを 波がたに きって ゆらす（船の 足もとを かくす）
  const p = el("path", { fill: paintPattern(file), stroke: "#FFFFFF", "stroke-opacity": .55, "stroke-width": 5 }, g);
  TICK.add(() => { const t = now(); let d = `M-260 1300 L-260 ${y}`; for (let i = 0; i < 9; i++) { const x = -260 + i * 240; d += ` q120 ${(-46 - Math.sin(t * 1.4 + i) * 18).toFixed(1)} 240 0`; } p.setAttribute("d", d + " L1900 1300 Z"); p.setAttribute("transform", `translate(${(Math.sin(t * .7) * 40).toFixed(1)} ${(Math.sin(t * 1.3) * 8).toFixed(1)})`); }); return p; }
function fadeRays(g, col) { // ひかりの すじを そとへ いくほど うすく（rays() の すぐ あとに よぶ）
  const id = "rf" + col.replace("#", ""); if (!document.getElementById(id)) { const r = el("radialGradient", { id, gradientUnits: "userSpaceOnUse", cx: 0, cy: 0, r: 950 }, defs); [[0, 1], [.25, .75], [1, 0]].forEach(([o, a]) => el("stop", { offset: o, "stop-color": col, "stop-opacity": a }, r)); }
  g.lastElementChild.querySelectorAll("path").forEach(p => p.setAttribute("fill", `url(#${id})`)); }
function foam(g, x, y, w) { // 船の 水ぎわの しろい 泡
  const p = el("path", { fill: "#FFFFFF", opacity: .75 }, g); TICK.add(() => { const t = now(); let d = `M${x - w} ${y}`; const n = 8, s = w * 2 / n; for (let i = 0; i < n; i++) d += ` q${s / 2} ${(-13 - Math.sin(t * 3 + i * 1.7) * 5).toFixed(1)} ${s} 0`; p.setAttribute("d", d + ` Q${x} ${y + 26} ${x - w} ${y} Z`); }); return p; }
function gardenDoor(g, y, doorX) { // ひみつの はなぞのの とびら（かべは 描いた 絵）。W.lift で ツタが めくれる
  const id = "gdoor", arch = `M${doorX - 90} ${y} V${y - 260} Q${doorX} ${y - 330} ${doorX + 90} ${y - 260} V${y} Z`;
  if (!document.getElementById(id)) { const c = el("clipPath", { id }, defs); el("path", { d: arch }, c); }
  const k = el("g", {}, g); el("path", { d: `M${doorX - 116} ${y} V${y - 268} Q${doorX} ${y - 366} ${doorX + 116} ${y - 268} V${y} Z`, fill: "#8E8578", ...SK(5) }, k); // 石の わく
  const inn = el("g", { "clip-path": `url(#${id})` }, k); el("image", { href: PAINT_DIR + "hz_bloom.jpg", x: doorX - 330, y: y - 350, width: 600, height: 375, preserveAspectRatio: "xMidYMid slice" }, inn);
  const door = el("g", { transform: `translate(${doorX} ${y})` }, k); el("path", { d: "M-90 0 V-260 Q0 -330 90 -260 V0 Z", fill: texFill("t_deck.jpg", -260, -340, 420, 420), ...SK(6) }, door); el("path", { d: "M-90 0 V-260 Q0 -330 90 -260 V0 Z", fill: "#3E2412", opacity: .38 }, door);
  [-210, -60].forEach(yy => el("path", { d: `M-86 ${yy} H34 q18 -2 24 -14`, ...NOF, stroke: "#2E2A2E", "stroke-width": 11, "stroke-linecap": "round" }, door));
  el("circle", { cx: 58, cy: -138, r: 13, fill: "#C9A25E", ...SK(3) }, door); el("rect", { x: 50, y: -112, width: 14, height: 24, rx: 5, fill: EI }, door);
  const curtain = el("g", {}, k); el("image", { href: PAINT_DIR + "hz_ivy.webp", x: doorX - 208, y: y - 440, width: 417, height: 500 }, curtain); // かべの 絵の ツタを 葉の かたちに 切りぬいた もの
  const W = { door, curtain, lift: 0, doorX, y }; TICK.add(() => { const sw = Math.sin(now() * 2) * 4; curtain.setAttribute("transform", `translate(${(W.lift * 170 + sw).toFixed(1)} ${(-W.lift * 120).toFixed(1)}) rotate(${(W.lift * 24).toFixed(1)} ${doorX + 110} ${y - 330})`); }); return W; }
const T_NIGHT = "0.74 0 0 0 0  0 .80 0 0 .01  0 0 1.02 0 .05  0 0 0 1 0", T_DIM = "0.88 0 0 0 0  0 .84 0 0 0  0 0 .90 0 .01  0 0 0 1 0", T_FOG = "0.95 0 0 0 0  0 .97 0 0 0  0 0 1.02 0 .01  0 0 0 1 0";
const V_NIGHT = ["#070B22", .42], V_ROOM = ["#2A1A0E", .38], M_NIGHT = [14, [0, 450, 1600, 500], "#E9F59A", [2, 4]], M_DUST = [20, [100, 260, 1400, 700], "#FFF6D6", [2, 4.5]];
const PAINT2 = {
  eg_run: { f: "eg_run.jpg", fx: { clouds: [[500, 120, .9, 10]], motes: [12, [0, 300, 1600, 650]], grass: [[-40, 1660, 1045, 46, GRASS]] } },
  eg_stop: { f: "eg_stop.jpg", fx: { clouds: [[700, 170, .9, 9]], motes: [10, [0, 300, 1600, 650]] } },
  eg_climb: { f: "eg_climb.jpg", fx: { clouds: [[300, 120, 1, 12], [1200, 170, .9, 16]] } },
  eg_top: { f: "eg_top.jpg", fx: { motes: [22, [0, 300, 1600, 600], "#FFF0B0", [2, 5]], tint: TINT_EVE } },
  eg_town: { f: "eg_town.jpg", fx: { clouds: [[500, 130, 1, 9]], motes: [12, [0, 300, 1600, 650]], grass: [[-40, 1660, 1050, 40, GRASS]] } },
  s_club: { f: "s_club.jpg", fx: { motes: M_DUST, tint: TINT_ROOM, vig: V_ROOM } },
  s_home: { f: "s_home.jpg", fx: { beams: [560, 160, [[.95, .1, 1200], [1.15, .08, 1200]], "#FFF6D0", .3], motes: M_DUST, vig: ["#5A4028", .26] } },
  s_station: { f: "s_station.jpg", fx: { beams: [800, 60, [[1.35, .08, 1100], [1.65, .1, 1100], [1.95, .07, 1100]], "#FFF6E0", .24], motes: M_DUST } },
  s_ship: { f: "s_sea.jpg", fx: { clouds: [[600, 110, .9, 14]], glints: [-40, 1660, 640, 980, 26] } },
  s_suez: { f: "s_suez.jpg", fx: { glints: [500, 1560, 540, 670, 16], motes: [16, [0, 300, 1600, 650], "#FFE9B0", [2, 4]] } },
  s_train: { f: "s_india.jpg", fx: { motes: [12, [0, 300, 1600, 650]], grass: [[-40, 1660, 1050, 40, GRASS]] } },
  s_jungle: { f: "s_jungle.jpg", fx: { beams: [900, 60, [[1.75, .08, 1200], [1.95, .1, 1200], [2.15, .07, 1200]], "#FFF8D0", .3], leaves: 9, motes: [22, [200, 260, 1200, 700]], grass: [[-40, 1660, 1055, 36, ["#3E7A4A", "#4E8A52", "#2E6A44"]]] } },
  s_temple: { f: "s_temple.jpg", fx: { tint: "0.92 .04 0 0 .01  0 .82 0 0 0  0 0 .86 0 .02  0 0 0 1 0", motes: [18, [500, 500, 600, 500], "#FFB45E", [2, 4]], vig: V_NIGHT } },
  s_hk: { f: "s_hk.jpg", fx: { glints: [-40, 1660, 540, 800, 18], tint: T_DIM, vig: V_NIGHT } },
  s_inn: { f: "s_inn.jpg", fx: { motes: [16, [200, 260, 1200, 700], "#FFD9A0", [2, 4]], tint: TINT_ROOM, vig: V_ROOM } },
  s_storm: { f: "s_storm.jpg", fx: { tint: T_DIM, vig: ["#0A0E1A", .45] }, shadow: false },
  s_yokohama: { f: "s_yokohama.jpg", fx: { clouds: [[600, 110, .8, 8]], motes: [10, [0, 300, 1600, 650]] } },
  s_circus: { f: "s_circus.jpg", fx: { motes: M_DUST, tint: TINT_ROOM, vig: V_ROOM } },
  s_prairie: { f: "s_prairie.jpg", fx: { motes: [14, [0, 400, 1600, 550]], grass: [[-40, 1660, 1070, 60, ["#D9A94E", "#C98F3E", "#E8C878"]]] } },
  s_bridge: { f: "s_bridge.jpg", fx: { clouds: [[600, 130, .9, 12]] } },
  s_snow: { f: "s_snow.jpg", fx: { tint: T_FOG, vig: ["#6A7A96", .26] } },
  s_ny: { f: "s_ny.jpg", fx: { glints: [-40, 1660, 520, 800, 22] } },
  s_liverpool: { f: "s_liverpool.jpg", fx: { tint: T_FOG, vig: ["#3A4454", .32] } },
  s_home2: { f: "s_home2.jpg", fx: { motes: M_DUST, tint: TINT_ROOM, vig: V_ROOM } },
  n_saka: { f: "np_saka.jpg", fx: { glints: [400, 1660, 660, 790, 14], tint: "0.90 .02 0 0 .01  0 .88 0 0 .01  0 0 .98 0 .04  0 0 0 1 0", vig: ["#04060F", .38] } },
  n_yatai: { f: "np_yatai.jpg", fx: { tint: "0.90 .03 0 0 .01  0 .84 0 0 0  0 0 .88 0 .02  0 0 0 1 0", vig: ["#04060F", .4] } },
  p_room: { f: "pp_room.jpg", fx: { motes: [18, [500, 260, 600, 600], "#FFF6C8", [2, 4]], tint: TINT_ROOM, vig: ["#2A1A3E", .34] } },
  p_sky: { fx: { tint: T_DIM, vig: V_NIGHT }, shadow: false },
  p_isle: { f: "pp_isle.jpg", fx: { glints: [500, 1660, 640, 1000, 26], tint: TINT_EVE }, shadow: false },
  p_forest: { f: "pp_forest.jpg", fx: { beams: [800, 40, [[1.4, .08, 1100], [1.65, .1, 1100]], "#FBFFD8", .3], motes: [24, [200, 300, 1200, 650], "#F4FFB8", [2, 5]], leaves: 7 } },
  p_den: { f: "pp_den.jpg", fx: { motes: M_DUST, tint: TINT_ROOM, vig: V_ROOM } },
  p_lagoon: { f: "pp_lagoon.jpg", fx: { clouds: [[600, 140, .8, 9]], glints: [-40, 1660, 640, 1040, 30] }, shadow: false },
  p_ship: { f: "pp_sea.jpg", fx: { tint: "1 .03 0 0 .01  0 .90 0 0 .01  0 0 .92 0 .02  0 0 0 1 0", vig: ["#1A1436", .4] } },
  g_manor: { f: "hz_manor.jpg", fx: { tint: T_FOG, vig: ["#3A3E54", .32], grass: [[-40, 1660, 1060, 44, ["#7E8A6A", "#8E7AA0", "#9AA47E"]]] } },
  g_wall: { f: "hz_wall.jpg", kb: { box: [-128, -28, 1856, 1160] }, fx: { motes: [12, [0, 300, 1600, 650]], grass: [[-40, 1660, 1055, 44, GRASS]] } },
  g_dead: { f: "hz_dead.jpg", fx: { motes: [14, [0, 300, 1600, 650], "#FFFFFF", [2, 4]], tint: T_FOG, vig: ["#4A4450", .34] } },
  g_hall: { f: "hz_hall.jpg", fx: { tint: T_DIM, vig: ["#05040E", .36] } },
  g_colin: { f: "hz_colin.jpg", fx: { motes: [14, [0, 400, 1200, 500], "#FFCF8A", [2, 4]], tint: "0.96 .02 0 0 0  0 .90 0 0 0  0 0 .92 0 .01  0 0 0 1 0", vig: ["#120A1C", .45] } },
  g_bloom: { f: "hz_bloom.jpg", fx: { beams: [300, -40, [[.85, .07, 1400], [1.05, .06, 1400]], "#FFF8D0", .3], petals: 14, motes: [26, [0, 260, 1600, 700]] } },
  g_lake: { f: "hz_lake.jpg", fx: { glints: [-40, 1660, 540, 780, 22], tint: TINT_EVE, vig: ["#2E1E44", .34] } },
};
PAINT2.s_sea = { ...PAINT2.s_ship, f0: 1 }; // s_sea は s_ship を よぶので 二重に ぬらない（さきよみ用）
const PAINT2_MORE = { p_sky: ["pp_isle2.jpg", "pp_sky.jpg"], p_ship: ["t_deck.jpg"], p_lagoon: ["t_stone.jpg"], s_circus: ["t_deck.jpg"], s_bridge: ["t_rock.jpg"], eg_climb: ["t_grass.jpg"], g_wall: ["t_deck.jpg", "hz_bloom.jpg", "hz_ivy.webp"], s_hk: ["s_hk2.jpg"], s_temple: ["s_bush.webp"], g_colin: ["t_deck.jpg"], g_lake: ["hz_bloom.jpg"] };
function paint2Files(scene) { const c = PAINT2[scene]; return c ? [c.f, ...(PAINT2_MORE[scene] || [])].filter(Boolean) : []; }
function dressScene(name, g0, st) {
  const cfg = PAINT2[name], fx = cfg.fx || {}, g = g0.firstElementChild; const base = el("g"); g.insertBefore(base, g.firstChild);
  if (cfg.f) paintBg(base, cfg.f, cfg.kb || {});
  const pups = []; const scan = v => { if (!v || v instanceof Element) return; if (Array.isArray(v)) v.forEach(scan); else if (typeof v === "object" && v.root instanceof Element && v.sp && !pups.includes(v)) pups.push(v); }; Object.values(st).forEach(scan);
  const under = el("g", {}, base), sh = el("g", {}, base);
  if (fx.clouds) softClouds(under, fx.clouds); if (fx.beams) sunBeams(under, ...fx.beams); if (fx.glints) waterGlints(under, ...fx.glints);
  if (cfg.shadow !== false) pups.forEach(p => { if (p.root.parentNode !== g) return; const e = groundShadow(sh, p, 78, .3); TICK.add(() => { if (p.flying || Math.abs(p.sp.lean.v) > 55) e.setAttribute("opacity", 0); }); });
  if (fx.tint) pups.forEach(p => { if (!p.root.getAttribute("style") && !p.noTint && !p.lamp) p.root.setAttribute("filter", tintFilter("t" + fx.tint.replace(/[^0-9]/g, "").slice(0, 16), fx.tint)); });
  const over = el("g", { "pointer-events": "none" }, g);
  if (fx.leaves) fallLeaves(over, fx.leaves); if (fx.petals) fallLeaves(over, fx.petals, ["#FFC2CF", "#FF9EB3", "#FFE0E8"]);
  (fx.grass || []).forEach(a => swayGrass(over, ...a)); if (fx.motes) motes(over, ...fx.motes);
  const v = el("g", { "pointer-events": "none" }); g.after(v); vignette(v, ...(fx.vig || ["#3B2A1A", .26])); if (st) { st.vgn = v; st.pups2 = pups; } // 画面に はりつく まわりの かげ（字や きらきらより した）
  return st; }
[SCENES11, SCENES12, SCENES13, SCENES14, SCENES15].forEach(S => Object.keys(S).forEach(n => { const c = PAINT2[n]; if (!c || c.f0) return; const f = S[n]; S[n] = g0 => dressScene(n, g0, f(g0)); }));
