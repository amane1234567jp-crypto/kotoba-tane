/* ---------- コマの いち ---------- */
const POS = { hero0: -1, hero1: -1, gao0: -1, gao1: -1 };
const keysOf = who => [who + "0", who + "1"];
function where(key) { const pc = piece[key], p = POS[key]; if (p < 0) return BASE[key]; const s = spot(pc.who, p); return s; }
function pieceOffset() { return 0; }
function layout() { // おなじ ところに いる コマは よこに ずらす
  const groups = {};
  Object.keys(POS).forEach(k => { const w = where(k); const id = Math.round(w.x) + "," + Math.round(w.y); (groups[id] = groups[id] || []).push(k); });
  Object.values(groups).forEach(ks => ks.forEach((k, i) => { const w = where(k); piece[k].x.t = w.x + (i - (ks.length - 1) / 2) * 44; piece[k].y.t = w.y; }));
}
const progress = who => keysOf(who).reduce((a, k) => a + POS[k] + 1, 0);
function showMedals() { Object.entries(rows).forEach(([k, r]) => { r.bar.setAttribute("width", 44 + 146 * progress(k) / (2 * (HOME + 1))); }); }

/* ---------- うごく ---------- */
async function hopKey(key, p) {
  const pc = piece[key]; const w = POS[key] < 0 ? BASE[key] : where(key); POS[key] = p; const n = where(key);
  if (n.x < w.x - 4) pc.c.face = -1; else if (n.x > w.x + 4) pc.c.face = 1;
  layout(); jump(pc.c, .55); blip(560, 780, .05, "triangle", .06); showMedals();
  await sleep(pc.who === "gao" ? 260 : 380);
}
async function sendBack(key) { // スタートの おにわへ もどる
  const pc = piece[key]; POS[key] = -1; flop(pc.c); blip(900, 200, .5, "sine", .08);
  pc.x.k = pc.y.k = 60; pc.x.d = pc.y.d = 14; layout(); showMedals(); await sleep(1300); pc.x.k = pc.y.k = 240; pc.x.d = pc.y.d = 24;
}
const destOf = (key, r) => Math.min(HOME, POS[key] < 0 ? r - 1 : POS[key] + r);
function hitsAt(who, p) { // その マスに いる 相手チームの コマ（あんぜんマス では なし）
  if (p >= RING) return [];
  const ri = ringOf(who, p); if (SAFE.has(ri)) return [];
  const o = who === "hero" ? "gao" : "hero";
  return keysOf(o).filter(k => POS[k] >= 0 && POS[k] < RING && ringOf(o, POS[k]) === ri);
}
const oppAtSafe = (who, p) => { if (p >= RING) return false; const ri = ringOf(who, p), o = who === "hero" ? "gao" : "hero"; return SAFE.has(ri) && keysOf(o).some(k => POS[k] >= 0 && POS[k] < RING && ringOf(o, POS[k]) === ri); };

/* ---------- どっちを うごかす？ ---------- */
async function pickPiece(cands, r) {
  if (cands.length === 1) return cands[0];
  camAll = true; gPick.innerHTML = ""; gPick.style.display = "";
  const rings = cands.map(k => { const w = where(k), d = spot("hero", destOf(k, r));
    if (d) { el("circle", { cx: d.x, cy: d.y, r: 30, fill: "#FFFFFF", opacity: .85, stroke: k === "hero0" ? "#2B2A33" : "#FF8FB0", "stroke-width": 8, "stroke-dasharray": "10 8" }, gPick); }
    return el("circle", { cx: w.x, cy: w.y - 20, r: 66, fill: "#FFFFFF55", stroke: "#FF6F91", "stroke-width": 10, "stroke-dasharray": "22 14", class: "pk", style: "cursor:pointer" }, gPick); });
  const said = say("p_pick");
  const k = await new Promise(res => {
    let done = false, h = null; const fin = x => { if (done) return; done = true; h && h.stop(); res(x); };
    rings.forEach((c, i) => c.addEventListener("pointerdown", () => { audio(); fin(cands[i]); }));
    cands.forEach(key => piece[key].c.root.addEventListener("pointerdown", () => { audio(); fin(key); }, { once: true }));
    said.then(() => {
      if (done) return;
      if (AUTO || DEMO) { later(500, () => fin(cands[Math.floor(Math.random() * cands.length)])); return; }
      if (!srUsable) return;
      const loop = () => { if (done) return; h = hear(ts => { for (const t of ts) { if (hasG(t, ["まるしま", "マルシマ", "しまうま"])) return fin("hero0"); if (hasG(t, ["ぴょん", "ピョン", "うさぎ"])) return fin("hero1"); } }, 9000); h.done.then(() => { if (!done) later(300, loop); }); };
      loop();
    });
  });
  gPick.innerHTML = ""; await said; camAll = false; camWho = k; return k;
}
let LOST = false; try { LOST = localStorage.getItem("nakama-lost") === "1"; } catch (e) { }
// うんの ちょうせい（ないしょ）：ふだん かち 64％、まえに まけた ときは 71％（Python で 2まん回 シミュレーション）
const TH = LOST ? 2 : 4, BIAS = LOST ? 1 : .6, BUMPP = LOST ? .2 : .3;
function gaoPick(cands, r) {
  if (cands.length === 1) return cands[0];
  const ahead = progress("gao") - progress("hero") >= TH;
  const b = cands.filter(k => hitsAt("gao", destOf(k, r)).length), nb = cands.filter(k => !hitsAt("gao", destOf(k, r)).length);
  if (b.length && !ahead && Math.random() < BUMPP) return b[Math.floor(Math.random() * b.length)];
  if (nb.length && (ahead || Math.random() < .7)) return nb[Math.floor(Math.random() * nb.length)];
  return cands[Math.floor(Math.random() * cands.length)];
}

/* ---------- 場面 ---------- */
const used = new Set();
function pickScene() {
  let pool = SCRIPT.scenes.filter(s => s.kind === "n" && !used.has(s.id));
  if (!pool.length) { SCRIPT.scenes.filter(s => s.kind === "n").forEach(s => used.delete(s.id)); pool = SCRIPT.scenes.filter(s => s.kind === "n"); }
  const s = pool[Math.floor(Math.random() * pool.length)]; used.add(s.id); return s;
}
const sceneOf = id => SCRIPT.scenes.find(s => s.id === id);
async function talkAs(key, s) { const pc = piece[key]; s = { ...s, vk: s.id, heroKind: pc.kind }; if (pc.who === "hero") await heroScene(s); else await gaoScene(s); }

/* ---------- ゲームの ながれ ---------- */
async function turn(who) {
  setTurn(who); camAll = false;
  let r;
  if (who === "hero") { camWho = POS.hero0 >= POS.hero1 ? "hero0" : "hero1"; await say("p_you"); r = await spinTo(Math.floor(Math.random() * 6) + 1, await waitSpin()); }
  else {
    camWho = POS.gao0 >= POS.gao1 ? "gao0" : "gao1";
    await say("p_gao"); await gaoSay(Math.random() < .5 ? "g_turn1" : "g_turn2");
    let g = Math.floor(Math.random() * 6) + 1; if (progress("gao") >= progress("hero") && Math.random() < BIAS) g = Math.min(g, Math.floor(Math.random() * 6) + 1);
    r = await spinTo(g, .9 + Math.random() * .4);
  }
  await say("n" + r);
  const cands = keysOf(who).filter(k => POS[k] < HOME);
  const key = who === "hero" ? await pickPiece(cands, r) : gaoPick(cands, r);
  camWho = key; camAll = false;
  const to = destOf(key, r);
  for (let p = POS[key] < 0 ? 0 : POS[key] + 1; p <= to; p++) await hopKey(key, p);
  // おうちに ついた
  if (to >= HOME) {
    joy(piece[key].c); chime(); fireworks(where(key).x, where(key).y - 80, 2);
    if (who === "hero") await say(key === "hero0" ? "p_home_shima" : "p_home_pyon"); else { await say("p_home_gao"); await gaoSay("g_home"); }
    return keysOf(who).every(k => POS[k] >= HOME) ? "win" : "next";
  }
  // ぶつかった
  const hits = hitsAt(who, to);
  if (hits.length) {
    blip(300, 120, .3, "square", .08); await say("p_bump");
    if (who === "hero") { await talkAs(key, sceneOf("bump_do")); for (const h of hits) await sendBack(h); await say("p_back_gao"); }
    else { for (const h of hits) await sendBack(h); await say("p_back_you"); await talkAs(hits[0], sceneOf("bump_got")); }
  } else if (oppAtSafe(who, to)) { await say("p_safe"); }
  else if (TALK.has(ringOf(who, to)) && to < RING) await talkAs(key, pickScene());
  if (to < RING && AGAIN.has(ringOf(who, to))) { iconPop(key); if (who === "gao") await gaoSay("g_again"); else await say("p_again"); return "again"; }
  return "next";
}
function iconPop(key) { jump(piece[key].c, 1); chime(); }
async function finish(who) {
  setTurn(null); camAll = true;
  try { localStorage.setItem("nakama-lost", who === "gao" ? "1" : "0"); } catch (e) { }
  crown(who); fireworks(500, 700, who === "hero" ? 10 : 4);
  if (who === "hero") { keysOf("hero").forEach(k => SPECIAL[piece[k].kind] ? SPECIAL[piece[k].kind](piece[k].c) : joy(piece[k].c)); SPECIAL.shima(scoreHero); await say("p_kachi"); await gaoSay("g_lose"); }
  else { SPECIAL.gao(piece.gao0.c); await gaoSay("g_win"); await say("p_lose"); joy(piece.hero0.c); }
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
  Object.values(piece).forEach(p => { p.x.step(dt); p.y.step(dt); place(p.c, p.x.v, p.y.v + 36, PS); });
  camUpdate(dt); lipSync();
  pointerKick = Math.max(0, pointerKick - dt * 8);
  pointerG.setAttribute("transform", `rotate(${(-pointerKick * 14).toFixed(1)} ${WX} 18)`);
  hintRing.setAttribute("transform", `rotate(${(now / 30) % 360} ${WX} ${WY})`);
  gPick.querySelectorAll(".pk").forEach(c => c.setAttribute("stroke-dashoffset", (now / 20) % 72));
  CH.forEach(c => {
    if (c.walkT > 0) c.walkT -= dt;
    try { drawChar(c, dt, c.walkT > 0); } catch (e) { }
    if (c.face === -1) { const tr = c.root.getAttribute("transform") || ""; const mx = c.x + 200 * c.s; c.root.setAttribute("transform", `translate(${(2 * mx).toFixed(1)} 0) scale(-1 1) ${tr}`); }
  });
  requestAnimationFrame(frame);
}
camWho = "hero0"; layout(); showMedals(); setWheel(0); camSize(); requestAnimationFrame(frame);

/* ---------- はじめ ---------- */
const ALLKEYS = [...Object.keys(SCRIPT.pony), ...Object.keys(SCRIPT.gao)];
SCRIPT.scenes.forEach(s => { ALLKEYS.push("a_" + s.id, "r_" + s.id, "m_" + s.id); if (s.gans) ALLKEYS.push("g_" + s.id); });
async function begin() {
  document.getElementById("start").style.display = "none"; audio(); micOpen();
  ALLKEYS.forEach(loadAudio);
  camAll = true; await sleep(600);
  await say("p_intro");
  SPECIAL.gao(piece.gao0.c); await gaoSay("g_intro");
  await say("p_rule");
  let who = "hero";
  for (let guard = 0; guard < 200; guard++) {
    const res = await turn(who);
    if (res === "win") return finish(who);
    if (res !== "again") who = who === "hero" ? "gao" : "hero";
  }
}
document.getElementById("go").addEventListener("click", begin);
document.getElementById("againBtn").addEventListener("click", () => location.reload());
gPick.style.display = "none";
window.__nakama = { POS, piece };
