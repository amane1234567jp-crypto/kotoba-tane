/* ---------- すすむ ---------- */
function hopTo(who, id, ms) {
  const p = piece[who], n = N[id];
  if (n.x < p.x.v - 4) p.c.face = -1; else if (n.x > p.x.v + 4) p.c.face = 1;
  P[who].node = id; p.x.t = n.x + pieceOffset(who); p.y.t = n.y;
  const o = who === "hero" ? "gao" : "hero"; piece[o].x.t = N[P[o].node].x + pieceOffset(o);
  showMedals(); return sleep(ms);
}
async function hop(who, id) { jump(piece[who].c, .55); blip(520 + 12 * id, 760, .05, "triangle", .06); await hopTo(who, id, who === "gao" ? 260 : 380); }
async function glide(who, pts, ms) { // はしご・すべりだいを なめらかに うごく
  const p = piece[who]; const t0 = performance.now(); const dur = FAST ? ms / 5 : ms;
  p.x.k = p.y.k = 900; p.x.d = p.y.d = 60;
  await new Promise(res => { const step = now => { const k = Math.min(1, (now - t0) / dur); const q = pts(k); p.x.t = q.x; p.y.t = q.y; if (k < 1) requestAnimationFrame(step); else res(); }; requestAnimationFrame(step); });
  p.x.k = p.y.k = 240; p.x.d = p.y.d = 24;
}
async function climb(who, from, to) { // はしご（to が とちゅうの ときは そこで とまる）
  const [A, B] = ladderLine[from], full = LADDERS[from], f = (to - from) / (full - from);
  for (let i = 0; i < 6; i++) later(i * (FAST ? 40 : 220), () => blip(500 + i * 120, 700 + i * 120, .06, "triangle", .07));
  await glide(who, k => ({ x: A.x + (B.x - A.x) * k * f, y: A.y + (B.y - A.y) * k * f }), 1400 * f + 300);
  if (to !== full) await hop(who, to); else await hopTo(who, to, 200);
  jump(piece[who].c, 1);
}
async function slide(who, from, to) { // すべりだい（とちゅうで ストップ）
  const full = SLIDES[from], f = (from - to) / (from - full), sp = slidePath[from];
  blip(1200, 300, .9, "sine", .08);
  await glide(who, k => sp(k * f), 1100 * f + 300);
  await hop(who, to);
}
async function move(who, steps) {
  camWho = who; camAll = false;
  for (let k = 0; k < steps; k++) { const cur = P[who].node; if (cur >= GOAL) break; await hop(who, cur + 1); }
}

/* ---------- マスの できごと ---------- */
const used = new Set();
function pickScene(kind) {
  let pool = SCRIPT.scenes.filter(s => s.kind === kind && !used.has(s.id));
  if (!pool.length) { SCRIPT.scenes.filter(s => s.kind === kind).forEach(s => used.delete(s.id)); pool = SCRIPT.scenes.filter(s => s.kind === kind); }
  const s = pool[Math.floor(Math.random() * pool.length)]; used.add(s.id); return s;
}
let LOST = false; try { LOST = localStorage.getItem("hashigo-lost") === "1"; } catch (e) { }
// うんの ちょうせい（ないしょ）。ふだん かち 63％、まえに まけた ときは 70％（Python で 2まん回 シミュレーション）
const TH = LOST ? 2 : 4, BIAS = LOST ? 1 : .6;
const lead = who => P[who].node - P[who === "hero" ? "gao" : "hero"].node;
async function talk(who, s) { s = { ...s, vk: s.id }; if (who === "hero") await heroScene(s); else await gaoScene(s); }
async function landing(who) {
  const at = P[who].node;
  if (LADDERS[at]) {
    await say("p_ladder"); await talk(who, pickScene("ladder"));
    let to = LADDERS[at]; const half = who === "gao" && lead("gao") >= TH; if (half) to = at + Math.floor((to - at) / 2);
    if (who === "gao") gaoSay("g_climb"); else say("p_climb");
    await climb(who, at, to); if (half) await say("p_climb_half");
    return;
  }
  if (SLIDES[at]) {
    await say("p_slide"); await talk(who, pickScene("slide"));
    const little = who === "hero" && lead("hero") <= -TH, fall = Math.floor((at - SLIDES[at]) / (little ? 4 : 2));
    if (who === "gao") gaoSay("g_slide");
    await slide(who, at, at - fall); flop(piece[who].c);
    await say(little ? "p_little" : "p_half");
    return;
  }
  if (TALK.has(at)) return talk(who, pickScene("n"));
}

/* ---------- ゲームの ながれ ---------- */
async function turn(who) {
  setTurn(who); camWho = who; camAll = false;
  let r;
  if (who === "hero") { await say("p_you"); r = await spinTo(Math.floor(Math.random() * 6) + 1, await waitSpin()); }
  else {
    await say("p_gao"); await gaoSay(Math.random() < .5 ? "g_turn1" : "g_turn2");
    let g = Math.floor(Math.random() * 6) + 1; if (P.gao.node >= P.hero.node && Math.random() < BIAS) g = Math.min(g, Math.floor(Math.random() * 6) + 1);
    r = await spinTo(g, .9 + Math.random() * .4);
  }
  await say("n" + r);
  await move(who, r);
  if (P[who].node >= GOAL) return true;
  await landing(who);
  return P[who].node >= GOAL;
}
async function finish(who) {
  camWho = who; setTurn(null);
  try { localStorage.setItem("hashigo-lost", who === "gao" ? "1" : "0"); } catch (e) { }
  crown(who); fireworks(N[GOAL].x + 100, 200, who === "hero" ? 10 : 4);
  if (who === "hero") { SPECIAL.shima(piece.hero.c); SPECIAL.shima(scoreHero); await say("p_goal_you"); await gaoSay("g_lose"); }
  else { SPECIAL.gao(piece.gao.c); await gaoSay("g_win"); await say("p_goal_gao"); joy(piece.hero.c); }
  camAll = true;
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
  CH.forEach(c => {
    if (c.walkT > 0) c.walkT -= dt;
    try { drawChar(c, dt, c.walkT > 0); } catch (e) { }
    if (c.face === -1) { const tr = c.root.getAttribute("transform") || ""; const mx = c.x + 200 * c.s; c.root.setAttribute("transform", `translate(${(2 * mx).toFixed(1)} 0) scale(-1 1) ${tr}`); }
  });
  requestAnimationFrame(frame);
}
showMedals(); setWheel(0); camSize(); requestAnimationFrame(frame);

/* ---------- はじめ ---------- */
const ALLKEYS = [...Object.keys(SCRIPT.pony), ...Object.keys(SCRIPT.gao)];
SCRIPT.scenes.forEach(s => { ALLKEYS.push("a_" + s.id, "r_" + s.id, "g_" + s.id, "m_" + s.id); if (s.hasG) ALLKEYS.push("ga_" + s.id, "gr_" + s.id); });
async function begin() {
  document.getElementById("start").style.display = "none"; audio(); micOpen();
  ALLKEYS.forEach(loadAudio);
  camAll = true; await sleep(600);
  await say("p_intro");
  SPECIAL.gao(piece.gao.c); await gaoSay("g_intro");
  await say("p_rule");
  for (let guard = 0; guard < 120; guard++) {
    if (await turn("hero")) return finish("hero");
    if (await turn("gao")) return finish("gao");
  }
}
document.getElementById("go").addEventListener("click", begin);
document.getElementById("againBtn").addEventListener("click", () => location.reload());
window.__hashigo = { P, N, piece };
