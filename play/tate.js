/* ================= たて画面の ことばすごろく（ウェブ版・ためし 2026-12-29） =================
   X（Twitter）の 中の ブラウザなどは 画面が 横に ならない。→ スマホを たてに もった まま あそべる ように する。
   ・ゲームの 絵は もともと 1600×1000（横長）の せかいに かいて ある。たての ときは 見る まど（viewBox）を たてながに する。
   ・場面：まんなかの 1000はばを 見せ、キャラは まんなかへ よせる。上に ふきだし、下に おだいカード。
   ・盤：こうしゃ は たての 盤に かきなおし。ほかの コースは 横の 盤を はばいっぱいに（ためしの あいだ）。
   ・アプリ（KT_APP）では なにも しない。 */
const TT = { on: false, a: .5, vb: "", x0: 0, y0: 0, W: 1600, H: 1000, saved: null };
const ttWant = () => !window.KT_APP && innerHeight / innerWidth > 1.15;
function ttDecide() {
  const on = ttWant();
  if (on !== TT.on) { TT.on = on; document.body.classList.toggle("tate", on); TT.vb = ""; if (typeof view !== "undefined" && view === "board") { try { drawBoard(); } catch (e) { } } }
  const r = stage.getBoundingClientRect(); TT.a = r.width && r.height ? r.width / r.height : innerWidth / innerHeight;
}
addEventListener("resize", () => setTimeout(ttDecide, 80)); addEventListener("orientationchange", () => setTimeout(ttDecide, 300));
ttDecide(); setTimeout(ttDecide, 600);

const TT_WIDE = ["sansu", "tokei", "denwa"]; // かぞえる・とけい・でんわの むこうの へや は 1600はば ぜんぶ
const ttKousha = () => typeof curStage !== "undefined" && curStage === "kousha" && !BOARD[curStage];
// 見る まどを きめる
function ttFrame() {
  const a = TT.a || .5;
  if (view === "board" && boardLayer.style.display !== "none") {
    if (ttKousha()) { TT.H = 2450; TT.W = Math.max(1100, TT.H * a); TT.x0 = 800 - TT.W / 2; TT.y0 = -660; }
    else if (TT.rot) { TT.H = 2300; TT.W = Math.max(1060, TT.H * a); TT.x0 = 800 - TT.W / 2; TT.y0 = -470; }
    else { TT.W = 1640; TT.x0 = -20; TT.H = TT.W / a; TT.y0 = 380 - TT.H / 2; }
  } else if (view !== "scene") { // じゅんび中・パレード など：ぜんぶ 見せる
    TT.W = 1600; TT.x0 = 0; TT.H = TT.W / a; TT.y0 = 500 - TT.H / 2;
  } else { // 場面：キャラや カードが まどから はみでる ときは、まどを ひろげる
    let x0 = 300, x1 = 1300; const e = TT.ext;
    if (TT_WIDE.includes(curStage)) { x0 = 0; x1 = 1600; } // かぞえる・とけいを よむ 場面は ぜんぶ 見せる
    if (e) { x0 = Math.max(-60, Math.min(x0, e.x0 - 30)); x1 = Math.min(1660, Math.max(x1, e.x1 + 30)); }
    TT.W = x1 - x0; TT.x0 = x0; TT.H = TT.W / a; TT.y0 = -Math.round((TT.H - 1000) * .3);
  }
}
{ const pv = phViewBox; phViewBox = function (mode) {
    if (!TT.on || view === "menu") { if (TT.vb) { TT.vb = ""; PH.vb = null; } return pv(mode); }
    ttFrame(); const vb = `${TT.x0} ${TT.y0.toFixed(1)} ${TT.W} ${TT.H.toFixed(1)}`;
    if (vb !== TT.vb) { svg.setAttribute("viewBox", vb); TT.vb = vb; PH.vb = "tate"; }
  }; }

/* ---------- 場面：かべと ゆかを 上下に のばす ---------- */
{ const dr = drawRoom; drawRoom = function (place, noSign) { const r = dr(place, noSign);
    try { ttExtendRoom(); } catch (e) { } return r; }; }
function ttExtendRoom() {
  sceneLayer.querySelectorAll("[data-tt]").forEach(n => n.remove()); if (!TT.on) return;
  const rects = [...sceneLayer.querySelectorAll("rect")];
  const wall = rects.find(r => +r.getAttribute("width") >= 1500 && +(r.getAttribute("y") || 0) <= 0);
  const floor = rects.find(r => +r.getAttribute("width") >= 1500 && +(r.getAttribute("y") || 0) >= 600);
  const first = sceneLayer.firstChild;
  const add = (y, h, fill) => { const e = el("rect", { x: -800, y, width: 3200, height: h, fill, "data-tt": 1 }); sceneLayer.insertBefore(e, first); };
  add(-3000, 3000, wall ? wall.getAttribute("fill") : "#FFF8E1");
  add(1000, 3000, floor ? floor.getAttribute("fill") : "#E9C893");
}
// キャラを まんなかへ よせる（場面だけ）。x は 絵の 左はし、あたまの まんなかは x+200*s
{ const pl = place; place = function (c, x, y, s, ...r) {
    if (TT.on && view === "scene" && typeof x === "number" && typeof C !== "undefined") {
      if (c === C.pony && view === "scene") { ttFrame(); return pl(c, TT.x0 + 90, TT.y0 + TT.H - 30, .55, ...r); } // ナビの ぽにーは 左下に
      const s0 = s || 1, ss = s0 > 1.2 ? s0 * .75 : s0, cx = x + 200 * s0;
      let nx = 800 + (cx - 900) * .8; nx = Math.max(310 + 230 * ss, Math.min(1290 - 170 * ss, nx));
      x = nx - 200 * ss; s = ss; }
    return pl(c, x, y, s, ...r); }; }

/* ---------- ふきだし：たての まどに おさめる ---------- */
{ const sy = say; say = function (c, text) { sy(c, text); if (!TT.on || view === "menu") return;
    try { ttBubble(c, text); } catch (e) { } }; }
function ttBubble(c, text) {
  if (bub.getAttribute("opacity") === "0") return;
  const L = TT.x0 + 16, R = TT.x0 + TT.W - 16, maxW = R - L, per = Math.floor((maxW - 70) / 44);
  const lines = []; let s = text;
  while (s.length > per) { let cut = -1; for (let i = per; i > per * .5; i--) if ("、。？！ ".includes(s[i - 1])) { cut = i; break; } if (cut < 0) cut = per; lines.push(s.slice(0, cut).trim()); s = s.slice(cut).trim(); }
  if (s) lines.push(s);
  bubT.textContent = ""; lines.forEach((t, i) => { const sp = document.createElementNS(NS, "tspan"); sp.textContent = t; sp.setAttribute("dy", i ? 56 : 0); bubT.appendChild(sp); });
  const w = Math.min(maxW, Math.max(...lines.map(t => t.length)) * 44 + 70), extra = (lines.length - 1) * 56;
  const hx = c.x + 200 * c.s, cx = Math.max(L + w / 2, Math.min(R - w / 2, hx));
  const y = Math.max(TT.y0 + (view === "board" ? 230 : 130) + extra, c.y + c.top * c.s - 30), tipX = Math.max(L + 40, Math.min(R - 40, hx));
  bubR.setAttribute("x", cx - w / 2); bubR.setAttribute("y", y - 78 - extra); bubR.setAttribute("width", w); bubR.setAttribute("height", 88 + extra);
  bubTip.setAttribute("d", `M${tipX - 18} ${y + 8} L${tipX} ${y + 38} L${tipX + 18} ${y + 8}`);
  bubT.setAttribute("x", cx); bubT.setAttribute("y", y - 18 - extra); bubT.querySelectorAll("tspan").forEach(sp => sp.setAttribute("x", cx));
  bub.removeAttribute("transform");
}

/* ---------- おだいカード：場面の 下に 大きく ---------- */
const ttTaskWrap = el("g", {}, hudLayer); ttTaskWrap.appendChild(task);
{ const st = showTask; showTask = function (text, tag, cy) {
    if (!TT.on || view === "board" || view === "menu") { ttTaskWrap.removeAttribute("transform"); return st(text, tag, cy); }
    hudLayer.appendChild(ttTaskWrap); const CY = 1000 + Math.min(360, (TT.y0 + TT.H - 1000) * .45);
    const r = st(text, tag, CY);
    const w = +taskR.getAttribute("width") || 0, f = Math.min(1, (TT.W - 40) / (w + 20));
    ttTaskWrap.setAttribute("transform", f < 1 ? `translate(800 ${CY}) scale(${f.toFixed(3)}) translate(-800 ${-CY})` : "");
    return r; }; }

/* ---------- 盤：こうしゃを たてに ---------- */
const TT_KZ = [ // 名前と じゅんばんは もとの ZONES と おなじ（zoneOf が 場所の 名前を きめる）
  { name: "げんかん", x: 270, y: 1170, w: 290, h: 220, fill: "#FFE3B3" },
  { name: "げたばこ", x: 560, y: 1170, w: 440, h: 220, fill: "#D7ECFF" },
  { name: "ろうか", x: 1000, y: 820, w: 330, h: 570, fill: "#FFF1C9" },
  { name: "トイレ", x: 1000, y: 600, w: 330, h: 220, fill: "#CFEFE6" },
  { name: "ほけんしつ", x: 560, y: 460, w: 440, h: 190, fill: "#FFE0E6" },
  { name: "かいだん", x: 270, y: 650, w: 730, h: 210, fill: "#E9E0F5" },
  { name: "としょしつ", x: 270, y: 140, w: 290, h: 510, fill: "#FFE7D6" },
  { name: "しょくいんしつ", x: 270, y: -150, w: 630, h: 290, fill: "#F1EAD8" },
  { name: "ろうか", x: 900, y: -150, w: 430, h: 610, fill: "#FFF1C9" },
  { name: "ゴール", x: 700, y: -500, w: 630, h: 350, fill: "#FFD25E", goal: true },
];
const TT_KN = {
  "0": [415, 1300], "1": [660, 1300], "2": [880, 1300], "3": [1165, 1250], "4": [1165, 1080], "5": [1165, 910], "6": [1165, 710],
  "7u": [900, 555], "8u": [660, 555], "7d": [900, 770], "8d": [660, 770],
  "9": [420, 760], "10": [415, 520], "11": [415, 290], "12": [520, 0], "13": [760, 0], "14": [1115, 120], "15": [1015, -320],
};
function ttApplyKousha(on) {
  if (!TT.saved) TT.saved = { z: ZONES.map(z => ({ ...z })), n: Object.fromEntries(Object.entries(NODES).map(([k, v]) => [k, v.slice()])) };
  ZONES.forEach((z, i) => { const s = on ? TT_KZ[i] : TT.saved.z[i]; if (!s) return; Object.assign(z, { x: s.x, y: s.y, w: s.w, h: s.h, lx: s.x + 18, ly: s.y + 40 }); if (s.goal) { z.lx = s.x + s.w / 2; z.ly = s.y + 60; } });
  Object.keys(NODES).forEach(k => { const s = on ? TT_KN[k] : TT.saved.n[k]; if (s) { NODES[k][0] = s[0]; NODES[k][1] = s[1]; } });
}
function ttDrawKousha() {
  boardLayer.innerHTML = ""; const L = boardLayer;
  el("rect", { x: -400, y: -3000, width: 2400, height: 7000, fill: "#BFE3A6" }, L);
  // 中庭の 木
  [[700, 230], [830, 330], [690, 380]].forEach(([x, y], i) => { el("rect", { x: x - 10, y: y - 20, width: 20, height: 46, rx: 6, fill: "#9A6B43", ...S6(4) }, L); el("circle", { cx: x, cy: y - 40, r: 38 - i * 4, fill: "#6DBB5E", ...S6(4) }, L); });
  ZONES.forEach(z => el("rect", { x: z.x + 6, y: z.y + 6, width: z.w - 12, height: z.h - 12, rx: 26, fill: z.fill, ...S6(5) }, L));
  // こもの
  el("rect", { x: 290, y: 1250, width: 54, height: 116, rx: 6, fill: "#B9824A", ...S6(4) }, L); el("circle", { cx: 332, cy: 1310, r: 5, fill: INK }, L); // げんかんの ドア
  for (let i = 0; i < 6; i++) el("rect", { x: 600 + i * 62, y: 1205, width: 50, height: 40, rx: 4, fill: ["#FF8FA3", "#7FCBF0", "#FFD25E", "#7CC36A"][i % 4], ...S6(4) }, L); // げたばこ
  el("rect", { x: 1250, y: 640, width: 60, height: 40, rx: 10, fill: "#FFFFFF", ...S6(4) }, L); // トイレ
  el("path", { d: "M960 500 h28 M974 486 v28", stroke: "#E2456F", "stroke-width": 8, "stroke-linecap": "round" }, L); // ほけんしつ
  for (let x = 300; x < 990; x += 46) el("path", { d: `M${x} 840 h30`, stroke: "#C9B9E6", "stroke-width": 8, "stroke-linecap": "round" }, L); // かいだん
  for (let i = 0; i < 4; i++) el("rect", { x: 290 + i * 62, y: 170, width: 50, height: 70, rx: 4, fill: ["#FF8FA3", "#7FCBF0", "#FFD25E", "#7CC36A"][i], ...S6(4) }, L); // としょしつ
  el("rect", { x: 560, y: 60, width: 190, height: 50, rx: 6, fill: "#C98A4B", ...S6(4) }, L); // しょくいんしつの つくえ
  for (let i = 0; i < 12; i++) el("path", { d: `M${720 + i * 52} -480 l26 0 l-13 26 Z`, fill: ["#FF6F91", "#FFD25E", "#7FCBF0", "#7CC36A"][i % 4], ...S6(3) }, L);
  // みち
  const order = [["0", "1", "2", "3", "4", "5", "6", "7u", "8u", "9", "10", "11", "12", "13", "14", "15"], ["6", "7d", "8d", "9"]];
  order.forEach(o => { const d = o.map((id, i) => (i ? "L" : "M") + NODES[id][0] + " " + NODES[id][1]).join(" ");
    el("path", { d, fill: "none", stroke: INK, "stroke-width": 66, "stroke-linejoin": "round", "stroke-linecap": "round" }, L);
    el("path", { d, fill: "none", stroke: "#FFF8E8", "stroke-width": 54, "stroke-linejoin": "round", "stroke-linecap": "round" }, L);
    el("path", { d, fill: "none", stroke: "#F2D9A8", "stroke-width": 6, "stroke-dasharray": "2 22", "stroke-linecap": "round" }, L); });
  ZONES.forEach(z => txt(L, z.lx, z.ly, z.name, z.goal ? 44 : 30, z.goal ? { "text-anchor": "middle" } : {}));
  Object.entries(NODES).forEach(([id, [x, y, k]]) => { const g = el("g", {}, L); const z = ZONES.find(z => z.name === zoneOf(id));
    if (k === "goal") { el("circle", { cx: x, cy: y, r: 100, fill: "#FFD25E", ...S6(6) }, g); el("circle", { cx: x, cy: y, r: 58, fill: "#FFFFFF", ...S6(6) }, g); el("path", { d: `M${x - 14} ${y + 34} V${y - 40}`, ...S6(6) }, g);
      el("path", { d: `M${x - 12} ${y - 40} L${x + 34} ${y - 26} L${x - 12} ${y - 10} Z`, fill: "#FF6F91", ...S6(5) }, g); return; }
    el("circle", { cx: x, cy: y, r: 44, fill: "#FFFFFF", ...S6(6) }, g);
    if (k === "start") txt(g, x, y + 10, "スタート", 22, { "text-anchor": "middle" });
    else if (k === "fork") el("path", { d: `M${x - 20} ${y + 18} L${x} ${y - 4} L${x + 20} ${y + 18} M${x} ${y - 4} V${y - 26} M${x - 10} ${y - 16} L${x} ${y - 26} L${x + 10} ${y - 16}`, fill: "none", ...S6(6) }, g);
    else el("circle", { cx: x, cy: y, r: 26, fill: z ? z.fill : "#FFF1C9", ...S6(4) }, g); });
}
/* ---------- ほかの コースの 盤：横の 盤を 90度 まわして たてに（2026-12-29） ----------
   盤の 絵は もとの 座標の まま かいて、まとめて 左に 90度 まわす（左はし＝下、下はし＝左）。
   文字だけは まっすぐに もどす。マス（NODES）も まわした 位置に して、コマ・ふきだし・やじるしは そこに 出る。 */
const ttR = (x, y) => [300 + y, 1300 - x];
/* たての 画面 専用の 盤の 背景（まわすと へんに なる 大きな 絵の ある コース）。座標は たての 画面の まま */
const TT_SKYALL = ["odekake"]; // 空の 帯の 中の ものを ぜんぶ けす コース（山・おひさま）
const TT_BG = {
  gakkou2: { fill: "#CFEAFB", draw(L) {
    el("rect", { x: -2000, y: 1000, width: 5600, height: 3000, fill: "#9CC58A" }, L);
    [[420, -420, 1], [1060, -470, .8], [1250, -380, .6]].forEach(([x, y, k]) => cloud(L, x, y, k));
    el("rect", { x: 500, y: -230, width: 800, height: 1230, fill: "#FFF4E0", ...S6(8) }, L);
    el("path", { d: "M480 -230 L900 -380 L1320 -230 Z", fill: "#E8735A", ...S6(8) }, L);
    el("circle", { cx: 900, cy: -280, r: 30, fill: "#FFFFFF", ...S6(5) }, L); el("path", { d: "M900 -280 V-300 M900 -280 L914 -270", ...S6(4) }, L);
    for (let y = -170; y < 960; y += 150) [560, 1200].forEach(x => el("rect", { x, y, width: 70, height: 90, rx: 6, fill: "#CFEAFB", ...S6(4) }, L));
    el("rect", { x: 820, y: 930, width: 160, height: 70, rx: 8, fill: "#B9824A", ...S6(5) }, L);
    [[280, 1150], [1330, 1150], [300, 400]].forEach(([x, y]) => tree2(L, x, y, 46)); } },
};
TT.rot = false;
function ttRotBoard(B) {
  if (B.nodes) Object.entries(B.nodes).forEach(([id, v]) => { if (NODES[id]) { NODES[id][0] = v[0]; NODES[id][1] = v[1]; } });
  const keep = B.labels; B.labels = [];
  const own = TT_BG[curStage], bgf = typeof BOARD_BG !== "undefined" ? BOARD_BG[curStage] : null;
  if (own && bgf) BOARD_BG[curStage] = () => { }; // たて用の 背景を じぶんで かく
  let r; try { r = TT.db(); } finally { B.labels = keep; if (own && bgf) BOARD_BG[curStage] = bgf; }
  const L = boardLayer, g = el("g", { transform: "matrix(0 -1 1 0 300 1300)" });
  while (L.firstChild) g.appendChild(L.firstChild);
  const bg = g.querySelector("rect"); el("rect", { x: -2000, y: -4000, width: 5600, height: 9000, fill: own ? own.fill : bg ? bg.getAttribute("fill") : "#BFE3A6" }, L);
  if (own) { [...g.querySelectorAll("rect")].forEach(r => { if (+r.getAttribute("width") >= 1500 && +r.getAttribute("height") >= 900) r.remove(); }); own.draw(L); }
  L.appendChild(g);
  // マスの 上の 小さな しるし（わかれ道の やじるし・アイコン・旗）は マスの まんなかで まっすぐに もどす
  const NP = Object.values(B.nodes || {}).map(v => [v[0], v[1]]);
  // 大きさ・位置は いつも「まわす前の 盤の 座標」（g の なか）で はかる（transform の ある もの も ただしく）
  const Mg = (() => { try { return g.getCTM(); } catch (er) { return null; } })(), iMg = Mg ? Mg.inverse() : null;
  const bbOf = e => { try { const b = e.getBBox(); const m = iMg && e.getCTM ? iMg.multiply(e.getCTM()) : null; if (!m) return b;
      const P = [[b.x, b.y], [b.x + b.width, b.y], [b.x, b.y + b.height], [b.x + b.width, b.y + b.height]].map(([x, y]) => [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f]);
      const xs = P.map(p => p[0]), ys = P.map(p => p[1]), x0 = Math.min(...xs), y0 = Math.min(...ys); return { x: x0, y: y0, width: Math.max(...xs) - x0, height: Math.max(...ys) - y0 }; } catch (er) { return null; } };
  const near = (cx, cy, d) => NP.find(([x, y]) => Math.hypot(x - cx, y - cy) < d);
  const isRoadPre = e => { if (e.tagName !== "path") return false; const n = (e.getAttribute("d") || "").match(/-?[\d.]+/g); return !!(n && n.length >= 4 && near(+n[0], +n[1], 8) && near(+n[n.length - 2], +n[n.length - 1], 8)); };
  const fix = (e, ox, oy) => { let x = +ox, y = +oy;
    try { const pm = e.parentNode.getCTM(); if (pm && Mg) { const m = pm.inverse().multiply(Mg); const X = m.a * x + m.c * y + m.e, Y = m.b * x + m.d * y + m.f; x = X; y = Y; } } catch (er) { }
    e.setAttribute("transform", `rotate(90 ${x.toFixed(1)} ${y.toFixed(1)}) ${e.getAttribute("transform") || ""}`); };
  const goalTexts = [];
  // 上の はしの 空（よこ いっぱいの 帯）は、たてに すると 左はしの 細い 帯に なって へんなので、空と その 中の かざり（雲・旗）を けす
  // 背景の もようの 線（よこ いっぱいの ほそい 線）は、たてでは たての 線に なって へんなので けす
  [...g.querySelectorAll("path,line")].forEach(e => { const bb = bbOf(e); if (bb && ((bb.width >= 1500 && bb.height <= 4) || (bb.height >= 900 && bb.width <= 4)) && !isRoadPre(e)) e.remove(); });
  { const allSky = TT_SKYALL.includes(curStage);
    const sky = [...g.querySelectorAll("rect")].find(r => +r.getAttribute("width") >= 1500 && +(r.getAttribute("y") || 0) <= 10 && +r.getAttribute("height") > 0 && +r.getAttribute("height") <= (allSky ? 340 : 260));
    if (sky) { const H2 = +(sky.getAttribute("y") || 0) + +sky.getAttribute("height") + 12; sky.remove();
      [...g.querySelectorAll("*")].forEach(e => { if (!e.isConnected || e.tagName === "g" || isRoadPre(e)) return; const bb = bbOf(e); if (!bb || bb.y + bb.height > H2 || near(bb.x + bb.width / 2, bb.y + bb.height / 2, 90)) return;
        const cloud = e.tagName === "circle" && /^#fff(fff)?$/i.test(e.getAttribute("fill") || ""), flag = e.tagName === "path" && bb.width <= 50 && bb.height <= 40, line = bb.width >= 1500;
        if (cloud || flag || line || allSky) e.remove(); }); } }
  // 道（マスと マスを むすぶ 線）は そのまま。はしが 2つとも マスに ある path を 道と みなす
  const isRoad = e => { if (e.tagName !== "path") return false; const n = (e.getAttribute("d") || "").match(/-?[\d.]+/g); if (!n || n.length < 4) return false;
    return !!(near(+n[0], +n[1], 8) && near(+n[n.length - 2], +n[n.length - 1], 8)); };
  const CAP = 340;
  (function walk(n) {
    const items = [];
    [...n.children].forEach(e => {
      if (e.tagName === "text" && e.textContent.trim() === "ゴール") { goalTexts.push(e); return; }
      if (e.hasAttribute("data-top") || isRoad(e)) return;
      const bb = bbOf(e); if (!bb || (!bb.width && !bb.height)) return;
      const cx = bb.x + bb.width / 2, cy = bb.y + bb.height / 2, small = bb.width <= 130 && bb.height <= 130;
      const p = small ? near(cx, cy, e.tagName === "text" ? 70 : 60) : null;
      if (p) { fix(e, p[0], p[1]); return; }
      if (Math.max(bb.width, bb.height) > CAP) { if (e.tagName === "g") walk(e); return; }
      items.push({ e, x0: bb.x, y0: bb.y, x1: bb.x + bb.width, y1: bb.y + bb.height });
    });
    // かざり：かさなって いる ものどうしを ひとまとまりに して、まとまりの まんなかで まっすぐに もどす（木の みきと 葉 など）
    const par = items.map((_, i) => i), f = i => par[i] === i ? i : (par[i] = f(par[i])), G = 6;
    for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) { const A = items[i], B2 = items[j];
      if (A.x0 - G <= B2.x1 && B2.x0 - G <= A.x1 && A.y0 - G <= B2.y1 && B2.y0 - G <= A.y1) par[f(i)] = f(j); }
    const cl = {}; items.forEach((it, i) => (cl[f(i)] = cl[f(i)] || []).push(it));
    Object.values(cl).forEach(list => { const x0 = Math.min(...list.map(t => t.x0)), y0 = Math.min(...list.map(t => t.y0)), x1 = Math.max(...list.map(t => t.x1)), y1 = Math.max(...list.map(t => t.y1));
      if (Math.max(x1 - x0, y1 - y0) > CAP * 1.4) { list.forEach(t => { if (t.e.tagName === "text") fix(t.e, ((t.x0 + t.x1) / 2).toFixed(1), ((t.y0 + t.y1) / 2).toFixed(1)); }); return; }
      const cx = ((x0 + x1) / 2).toFixed(1), cy = ((y0 + y1) / 2).toFixed(1); list.forEach(t => fix(t.e, cx, cy)); });
  })(g);
  goalTexts.forEach(t => t.remove());
  // [data-top]（上の バーに おく もの）は まわさない
  g.querySelectorAll("[data-top]").forEach(n => L.appendChild(n));
  Object.entries(B.nodes || {}).forEach(([id, v]) => { if (NODES[id]) { const p = ttR(v[0], v[1]); NODES[id][0] = p[0]; NODES[id][1] = p[1]; } });
  if (B.nodes && B.nodes["15"]) { const [X, Y] = ttR(B.nodes["15"][0], B.nodes["15"][1]); txt(L, X, Y - 112, "ゴール", 40, { "text-anchor": "middle", stroke: "#FFFFFF", "stroke-width": 9, "paint-order": "stroke" }); }
  (keep || []).forEach(([t, x, y]) => { const [X, Y] = ttR(x, y), w = t.length * 30 + 34; el("rect", { x: X - w / 2, y: Y - 34, width: w, height: 46, rx: 23, fill: "#FFFFFF", ...S6(4) }, L); txt(L, X, Y - 2, t, 28, { "text-anchor": "middle" }); });
  if (typeof bwTopMove === "function") bwTopMove();
  return r;
}
{ const sa = sleeperAway; sleeperAway = function () { const p = sa(); return TT.rot ? ttR(p[0], p[1]) : p; }; }
{ const db = drawBoard; TT.db = db; drawBoard = function () {
    const k = TT.on && ttKousha(); if (TT.saved || k) ttApplyKousha(false);
    const B = typeof BOARD !== "undefined" ? BOARD[curStage] : null;
    TT.rot = !!(TT.on && !k && B && B.nodes);
    if (TT.rot) { const r = ttRotBoard(B); BOARD_PIECES.forEach(pc => { if (pc && pc.node != null && NODES[pc.node]) setPiece(pc, pc.node); }); if (typeof C !== "undefined" && C.pony && view === "board") ttPony(); return r; }
    if (!k) { const r = db(); if (TT.on) { const e = el("rect", { x: -2000, y: -4000, width: 5600, height: 9000, fill: (boardLayer.querySelector("rect") || { getAttribute: () => "#BFE3A6" }).getAttribute("fill") }); boardLayer.insertBefore(e, boardLayer.firstChild); } return r; }
    ttApplyKousha(true); ttDrawKousha();
    BOARD_PIECES.forEach(pc => { if (pc && pc.node != null && NODES[pc.node]) setPiece(pc, pc.node); });
    if (typeof C !== "undefined" && C.pony && view === "board") ttPony(); }; }
// ねむっている子が どく ばしょ（こうしゃ・たて）
{ const sa = sleeperAway; sleeperAway = function () { if (TT.on && ttKousha()) return [1240, 1000]; return sa(); }; }
function ttPony() { ttFrame(); place(C.pony, TT.x0 + 90, TT.y0 + TT.H - 30, .5); }
{ const bp = bwPony; bwPony = function () { if (TT.on && view === "board") return ttPony(); return bp(); }; }
{ const sv = setView; setView = function (v, ...a) { const r = sv(v, ...a); if (TT.on && v === "board" && typeof C !== "undefined" && C.pony) ttPony(); return r; }; }

/* ---------- 場面で 見えて いる もの（キャラ・カードなど）の はんい ---------- */
function ttMeasure() {
  if (!TT.on || view === "board" || view === "menu") { TT.ext = null; return; }
  let x0 = Infinity, x1 = -Infinity; const addX = (a, b) => { if (!(b > a) || b - a > 1500) return; x0 = Math.min(x0, a); x1 = Math.max(x1, b); };
  // 画面上の 大きさ（client rect）を 盤の 座標に なおす
  const sr = svg.getBoundingClientRect(), k = TT.W / (sr.width || 1), cl = n => { const r = n.getBoundingClientRect(); if (!r.width) return; addX(TT.x0 + (r.left - sr.left) * k, TT.x0 + (r.right - sr.left) * k); };
  // キャラは うごいて いる とちゅう（はいって くる ところ）では なく、いる ばしょ（c.x）で はかる
  try { if (typeof chars !== "undefined") chars.forEach(c => { if (c && c.root && c.root.style.display !== "none" && c !== C.pony && typeof c.x === "number") addX(c.x + 30 * c.s, c.x + 370 * c.s); }); } catch (e) { }
  sceneLayer.querySelectorAll("[style*='cursor']").forEach(n => { try { cl(n); } catch (e) { } });
  if (!sceneLayer.querySelector("[data-tt]") && sceneLayer.firstChild) { try { ttExtendRoom(); } catch (e) { } }
  const skip = new Set([bub, ttTaskWrap, hud, banner, ear].filter(Boolean));
  [...hudLayer.children].forEach(n => { if (skip.has(n) || n.__panel || n.getAttribute("opacity") === "0" || n.style.display === "none") return; try { cl(n); } catch (e) { } });
  TT.ext = isFinite(x0) ? { x0, x1 } : null;
}
setInterval(ttMeasure, 250);
/* ---------- まわりを くらく する パネル（ストップゲーム など）：まどに あわせて ちぢめる ---------- */
function ttPanels() {
  [...hudLayer.children].forEach(n => { if (!n.__panel) return;
    if (!TT.on || view === "menu") { if (n.__tt) { n.removeAttribute("transform"); n.__tt = 0; } return; }
    const s = Math.min(1, (TT.W - 30) / 1480), cx = TT.x0 + TT.W / 2, cy = TT.y0 + TT.H * .45;
    n.setAttribute("transform", `translate(${cx.toFixed(1)} ${cy.toFixed(1)}) scale(${s.toFixed(4)}) translate(-800 -500)`); n.__tt = 1;
    if (!n.__big) { n.__big = 1; [...n.querySelectorAll("rect")].forEach(r => { if (+r.getAttribute("width") === 1600 && +r.getAttribute("height") === 1000) { r.setAttribute("x", -4000); r.setAttribute("y", -4000); r.setAttribute("width", 9600); r.setAttribute("height", 9000); } }); } });
}
/* ---------- まいフレーム：上の バーと わかれ道の やじるし ---------- */
(function ttTick() {
  try { ttPanels(); } catch (e) { }
  if (TT.on && view !== "menu") {
    try { phViewBox("tate"); } catch (e) { } // phTick が とまって いても 見る まどを あわせる
    ttFrame();
    hud.setAttribute("transform", view === "board" ? `translate(${TT.x0 + 200 - 320} ${(TT.y0 + 20 - 34).toFixed(1)})` : "");
    if (typeof bwTop !== "undefined") bwTop.setAttribute("transform", view === "board" ? `translate(0 ${(TT.y0 + 110).toFixed(1)})` : "");
    try { const m = svg.getScreenCTM(), sr = stage.getBoundingClientRect(), p = svg.createSVGPoint();
      stage.querySelectorAll(".arrow[data-wx]").forEach(b => { p.x = +b.dataset.wx; p.y = +b.dataset.wy; const q = p.matrixTransform(m);
        b.style.left = (q.x - sr.left - b.offsetWidth / 2) + "px"; b.style.top = (q.y - sr.top - b.offsetHeight / 2) + "px"; }); } catch (e) { }
  } else if (hud.getAttribute("transform")) { hud.removeAttribute("transform"); if (typeof bwTop !== "undefined") bwTop.removeAttribute("transform"); }
  requestAnimationFrame(ttTick);
})();

/* ---------- 見た目（CSS） ---------- */
{ const css = document.createElement("style"); css.textContent = `
body.tate { overflow: hidden; overscroll-behavior: none }
body.tate .rotate-hint { display: none !important }
body.tate .wrap { padding: 0; max-width: none; display: block }
body.tate .stage { position: fixed; inset: 0; width: 100vw; height: 100dvh; aspect-ratio: auto; border: 0; border-radius: 0; background: #FFF8E1;
  padding: env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left); box-sizing: border-box }
body.tate .stage > svg { width: 100%; height: 100% }
body.tate:not(.inmenu) .dice { width: 30vw; height: auto; right: auto; left: 50%; top: auto; bottom: calc(env(safe-area-inset-bottom) + 3vh); transform: translateX(-50%) }
body.tate .arrow { width: 14vw; height: auto; font-size: 3.7vw; white-space: nowrap; padding: 0 }
body.tate #pauseBtn { left: calc(env(safe-area-inset-left) + 2%); top: calc(env(safe-area-inset-top) + 1%); width: 44px; height: 44px }
body.tate.srfail .srfb { position: fixed; z-index: 40; left: 50%; bottom: 8px; transform: translateX(-50%); width: 94vw; padding: 6px 10px }
body.tate .credit, body.tate .dev { display: none }
body.tate .start.loading { position: fixed; inset: 0; display: grid; place-items: center; padding: 0; margin: 0; transform: none; left: 0; top: 0; width: 100vw; height: 100dvh }
body.tate .start.loading .mcard { margin: 0 auto !important; width: auto !important; min-width: 0 !important; max-width: 86vw !important; padding: 14px 26px !important; transform: none !important; box-sizing: border-box }
body.tate .start.loading .mtitle { white-space: nowrap; font-size: 24px !important }
/* たての メニュー：上の ならびが はみださない ように（おわる が 画面の そとに 出て いた） */
body.tate .m3head { flex-wrap: wrap; row-gap: 6px }
body.tate .m3right { flex-wrap: nowrap; margin-left: auto }
body.tate .m3right .ktwebbtn { padding: 6px 10px !important; font-size: 13px !important; margin-right: 4px }
`; document.head.appendChild(css); }
