/* ---------- もくてきち ルーレット（おなじ ルーレットの 目を 絵に かえる） ---------- */
const destG = el("g", { opacity: 0 }, wheelG), destDone = [];
SCRIPT.dests.forEach((d, i) => {
  const am = i * 60 * Math.PI / 180, tx = WX + Math.sin(am) * WR * .64, ty = WY - Math.cos(am) * WR * .64;
  const g = el("g", { transform: `rotate(${i * 60} ${tx} ${ty})` }, destG);
  el("circle", { cx: tx, cy: ty, r: 44, fill: "#FFFFFF", ...S6(5) }, g);
  DEST_ART[d.id](g, tx, ty + 4, .5);
  const x = el("g", { opacity: 0 }, g); destDone[i] = x;
  el("circle", { cx: tx, cy: ty, r: 44, fill: "#2B2A3399" }, x); el("path", { d: `M${tx - 18} ${ty} l12 14 l24 -28`, fill: "none", stroke: "#8BD46E", "stroke-width": 10, "stroke-linecap": "round" }, x);
});
function wheelMode(m) { numG.setAttribute("opacity", m === "num" ? 1 : 0); destG.setAttribute("opacity", m === "dest" ? 1 : 0); hubT.textContent = ""; }

/* ---------- すすむ ---------- */
let curDest = null, round = 0; const visited = new Set();
async function hop(who, id) {
  const p = piece[who], n = N[id];
  if (n.x < p.x.v - 4) p.c.face = -1; else if (n.x > p.x.v + 4) p.c.face = 1;
  P[who].node = id;
  p.x.t = n.x + pieceOffset(who); p.y.t = n.y; jump(p.c, .55);
  blip(560, 780, .05, "triangle", .06);
  await sleep(who === "gao" ? 260 : 380);
  const o = who === "hero" ? "gao" : "hero"; piece[o].x.t = N[P[o].node].x + pieceOffset(o); piece[who].x.t = n.x + pieceOffset(who);
}
let routeDots = [];
function showRoute(who) { // すすむ みちを 光る 点で 見せる
  gRoute.innerHTML = ""; routeDots = [];
  const path = pathTo(P[who].node, curDest); let prev = N[P[who].node];
  path.forEach((id, k) => { const n = N[id]; for (let t = 1; t <= 3; t++) { const x = prev.x + (n.x - prev.x) * t / 4, y = prev.y + (n.y - prev.y) * t / 4; routeDots.push([el("circle", { cx: x, cy: y, r: 9, fill: who === "hero" ? "#FFFFFF" : "#FFB347", ...S6(3) }, gRoute), k * 3 + t]); } prev = n; });
  return path;
}
async function move(who, steps) {
  camWho = who; camAll = false;
  const path = pathTo(P[who].node, curDest);
  for (let k = 0; k < steps && k < path.length; k++) { await hop(who, path[k]); showRoute(who); }
  gRoute.innerHTML = "";
}

/* ---------- マスの できごと ---------- */
const used = new Set();
function pickScene(kind) {
  let pool = SCRIPT.scenes.filter(s => s.kind === kind && !used.has(s.id));
  if (!pool.length) { SCRIPT.scenes.filter(s => s.kind === kind).forEach(s => used.delete(s.id)); pool = SCRIPT.scenes.filter(s => s.kind === kind); }
  const s = pool[Math.floor(Math.random() * pool.length)]; used.add(s.id); return s;
}
function resolve(s) { // 声の 名前（vk）と、行き先で かわる 見本を そろえる
  const o = { ...s, vk: s.id, gwho: s.who, hasG: false, gask: s.ask };
  if (s.dyn) { const v = s.dyn[curDest]; Object.assign(o, v, { vk: `${s.id}_${curDest}` }); }
  return o;
}
let LOST = false; try { LOST = localStorage.getItem("tabi-lost") === "1"; } catch (e) { }
const TH = LOST ? 0 : 2, BIAS = LOST ? 1 : .6; // うんの ちょうせい（ないしょ）。いちねんせい と おなじ 考え方
const lead = who => P[who].medals - P[who === "hero" ? "gao" : "hero"].medals;
async function talk(who, s) { s = resolve(s); if (who === "hero") await heroScene(s); else await gaoScene(s); await addMedals(who, 1); }
const GOOD = [["ev_kuji", 3], ["ev_ishi", 2], ["ev_omake", 2], ["ev_home", 1]];
const BAD = ["ev_mizu", "ev_kaze"];
async function landing(who) {
  const n = N[P[who].node];
  if (n.t === "n") return talk(who, pickScene("machi"));
  if (n.t === "good") {
    let ev = GOOD[Math.floor(Math.random() * GOOD.length)];
    if (who === "gao" && lead("gao") >= TH) ev = GOOD[3];
    await say(ev[0]); if (who === "gao") gaoSay("g_good"); jump(piece[who].c, .8);
    return addMedals(who, ev[1]);
  }
  if (n.t === "bad") {
    if (who === "hero" && lead("hero") <= -TH) { await say("p_safe"); joy(piece.hero.c); return; }
    await say(BAD[Math.floor(Math.random() * BAD.length)]); flop(piece[who].c); if (who === "gao") await gaoSay("g_bad");
    return addMedals(who, -1);
  }
  if (n.t === "bonus") {
    await say("ev_bonus"); let r;
    if (who === "hero") { await say("p_you"); r = await spinTo(Math.floor(Math.random() * 6) + 1, await waitSpin()); }
    else { await sleep(600); r = await spinTo(lead("gao") >= TH ? 1 + Math.floor(Math.random() * 2) : Math.floor(Math.random() * 6) + 1, 1); }
    await say("n" + r); return addMedals(who, r);
  }
}

/* ---------- もくてきち ---------- */
function setDest(id) {
  curDest = id; Object.entries(destRing).forEach(([k, r]) => r.setAttribute("opacity", k === id ? 1 : 0));
  const n = N[id]; flag.setAttribute("opacity", 1); flag.dataset.x = n.x + 40; flag.dataset.y = n.y - 50;
}
async function chooseDest(who) {
  camAll = true; wheelMode("dest");
  await say(round === ROUNDS - 1 ? "p_last" : "p_dspin");
  if (round === ROUNDS - 1) await say("p_dspin");
  const ok = SCRIPT.dests.map((d, i) => i).filter(i => !visited.has(SCRIPT.dests[i].id) && SCRIPT.dests[i].id !== P.hero.node && SCRIPT.dests[i].id !== P.gao.node);
  // とおすぎない ところを えらびやすく（ないしょ）：まるシマから ちかい 行き先を すこし えらびやすく
  const pick = ok[Math.floor(Math.random() * ok.length)];
  let power = 1;
  if (who === "hero") { await say("p_dspin_you"); power = await waitSpin(); } else { await gaoSay("g_turn2"); await sleep(300); }
  await spinTo(pick + 1, power);
  const d = SCRIPT.dests[pick]; setDest(d.id); hubT.textContent = "";
  blip(660, 990, .25, "triangle", .1);
  await say("d_" + d.id);
  wheelMode("num"); await sleep(400);
}
async function arrive(who) {
  camWho = who; camAll = false; flag.setAttribute("opacity", 0);
  if (who === "gao") await gaoSay("g_arrive"); else joy(piece.hero.c);
  fireworks(N[curDest].x, N[curDest].y - 60, 3);
  const s = SCRIPT.scenes.find(x => x.kind === "dest" && x.dest === curDest); await talk(who, s);
  await say(who === "hero" ? "p_arrive_you" : "p_arrive_gao"); await addMedals(who, 3, false);
  visited.add(curDest); const i = SCRIPT.dests.findIndex(d => d.id === curDest); destDone[i].setAttribute("opacity", 1); N[curDest].check.setAttribute("opacity", 1);
  destRing[curDest].setAttribute("opacity", 0); curDest = null; round++;
}

/* ---------- ゲームの ながれ ---------- */
async function turn(who) {
  setTurn(who); camWho = who; camAll = false; showRoute(who);
  let r;
  if (who === "hero") { await say("p_you"); r = await spinTo(Math.floor(Math.random() * 6) + 1, await waitSpin()); }
  else {
    await say("p_gao"); await gaoSay(Math.random() < .5 ? "g_turn1" : "g_turn2");
    let g = Math.floor(Math.random() * 6) + 1;
    if (dist(P.gao.node, curDest) <= dist(P.hero.node, curDest) && Math.random() < BIAS) g = Math.min(g, Math.floor(Math.random() * 6) + 1);
    r = await spinTo(g, .9 + Math.random() * .4);
  }
  await say("n" + r);
  await move(who, r);
  if (P[who].node === curDest) { await arrive(who); return true; }
  await landing(who);
  return false;
}
async function finish() {
  camAll = true; setTurn(null); flag.setAttribute("opacity", 0); await sleep(900);
  await say("p_count");
  const h = P.hero.medals, g = P.gao.medals;
  try { localStorage.setItem("tabi-lost", g > h ? "1" : "0"); } catch (e) { }
  if (h !== g) crown(h > g ? "hero" : "gao");
  rows.hero.bump = rows.gao.bump = 1; await sleep(600);
  if (h > g) { fireworks(500, 700, 10); SPECIAL.shima(piece.hero.c); SPECIAL.shima(scoreHero); await say("p_kachi"); await gaoSay("g_lose"); }
  else if (g > h) { SPECIAL.gao(piece.gao.c); await say("p_lose"); await gaoSay("g_win"); joy(piece.hero.c); }
  else { fireworks(500, 700, 6); joy(piece.hero.c); joy(piece.gao.c); await say("p_draw"); }
  document.getElementById("again").classList.add("on");
}
function crown(who) {
  const r = rows[who], g = el("g", {}, r.g); const x = 110, y = r.y + 14;
  el("path", { d: `M${x - 44} ${y + 26} L${x - 52} ${y - 18} L${x - 22} ${y + 4} L${x} ${y - 30} L${x + 22} ${y + 4} L${x + 52} ${y - 18} L${x + 44} ${y + 26} Z`, fill: "#FFD25E", ...S6(5) }, g);
  [[-52, -18], [0, -30], [52, -18]].forEach(([dx, dy]) => el("circle", { cx: x + dx, cy: y + dy, r: 7, fill: "#FF6F91", ...S6(3) }, g));
  jump(who === "hero" ? scoreHero : scoreGao, 1);
}
function fireworks(x, y, n) {
  for (let i = 0; i < n; i++) later(i * 260, () => {
    const cx = x + (Math.random() - .5) * 500, cy = y + (Math.random() - .5) * 300, col = WCOL[i % 6], g = el("g", {}, gFx), parts = [];
    for (let j = 0; j < 14; j++) { const a = j / 14 * Math.PI * 2; parts.push([a, el("circle", { r: 9, fill: col, ...S6(3) }, g)]); }
    blip(300, 1200, .25, "triangle", .07);
    const t0 = performance.now(); const step = now => { const k = Math.min(1, (now - t0) / 1100); parts.forEach(([a, c]) => { c.setAttribute("cx", cx + Math.cos(a) * 160 * Math.sqrt(k)); c.setAttribute("cy", cy + Math.sin(a) * 160 * Math.sqrt(k) + k * k * 60); }); g.setAttribute("opacity", 1 - k * k); if (k < 1) requestAnimationFrame(step); else g.remove(); };
    requestAnimationFrame(step);
  });
}

/* ---------- まいフレーム ---------- */
let last = performance.now();
function frame(now) {
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  ["hero", "gao"].forEach(w => { const p = piece[w]; p.x.step(dt); p.y.step(dt); place(p.c, p.x.v, p.y.v + 36, PS); });
  camUpdate(dt); lipSync();
  pointerKick = Math.max(0, pointerKick - dt * 8);
  pointerG.setAttribute("transform", `rotate(${(-pointerKick * 14).toFixed(1)} ${WX} 18)`);
  hintRing.setAttribute("transform", `rotate(${(now / 30) % 360} ${WX} ${WY})`);
  Object.values(rows).forEach(r => { r.bump = Math.max(0, r.bump - dt * 3); r.cnt.setAttribute("transform", `translate(${300} ${r.y + 112}) scale(${1 + r.bump * .3}) translate(-300 ${-(r.y + 112)})`); });
  Object.values(destRing).forEach(r => r.setAttribute("stroke-dashoffset", (now / 18) % 84));
  if (flag.dataset.x) flag.setAttribute("transform", `translate(${flag.dataset.x} ${+flag.dataset.y + Math.sin(now / 260) * 8})`);
  routeDots.forEach(([c, k]) => c.setAttribute("r", 7 + 4 * Math.max(0, Math.sin(now / 160 - k * .5))));
  CH.forEach(c => {
    if (c.walkT > 0) c.walkT -= dt;
    try { drawChar(c, dt, c.walkT > 0); } catch (e) { }
    if (c.face === -1) { const tr = c.root.getAttribute("transform") || ""; const mx = c.x + 200 * c.s; c.root.setAttribute("transform", `translate(${(2 * mx).toFixed(1)} 0) scale(-1 1) ${tr}`); }
  });
  requestAnimationFrame(frame);
}
showMedals(); setWheel(0); wheelMode("num"); camSize(); requestAnimationFrame(frame);

/* ---------- はじめ ---------- */
const ALLKEYS = [...Object.keys(SCRIPT.pony), ...Object.keys(SCRIPT.gao)];
SCRIPT.scenes.forEach(s => { ALLKEYS.push("a_" + s.id, "r_" + s.id); if (!s.dyn) ALLKEYS.push("g_" + s.id, "m_" + s.id); else SCRIPT.dests.forEach(d => ALLKEYS.push(`g_${s.id}_${d.id}`, `m_${s.id}_${d.id}`)); });
async function begin() {
  document.getElementById("start").style.display = "none"; audio(); micOpen();
  ALLKEYS.forEach(loadAudio);
  camAll = true; await sleep(600);
  await say("p_intro");
  SPECIAL.gao(piece.gao.c); await gaoSay("g_intro");
  await say("p_rule");
  await chooseDest("hero");
  let who = "hero";
  for (let guard = 0; guard < 120 && round < ROUNDS; guard++) {
    const arrived = await turn(who);
    if (arrived && round < ROUNDS) await chooseDest(who);
    who = who === "hero" ? "gao" : "hero";
  }
  await finish();
}
document.getElementById("go").addEventListener("click", begin);
document.getElementById("againBtn").addEventListener("click", () => location.reload());
window.__tabi = { P, N, piece, pathTo };
