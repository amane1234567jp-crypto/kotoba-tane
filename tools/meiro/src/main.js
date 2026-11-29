/* ================= ことばの めいろ（もり 1めん・しさく） =================
   ゆびで なぞって すすむ → とおった みちが まるシマの しましまに なる。
   みちを ふさぐ どうぶつと 2おうふく おはなし → なかまに なって うしろに ついてくる。
   課題では かならず ぽにーが 見本を まるごと いう（耳打ち）。 */
const Q = new URLSearchParams(location.search);
const AUTO = Q.has("auto"); // テスト用：聞きとりを 自動で「いえた」に する
const sleep = ms => new Promise(r => setTimeout(r, ms));

/* ---------- めいろの 形（S＝スタート、G＝ゴール、1〜3＝どうぶつ、#＝しげみ） ---------- */
const MAP = [
  "S...#....",
  "###.#.##.",
  "......#..",
  ".####1#.#",
  "...#..#.#",
  "####.####",
  ".2...#...",
  ".#####.#.",
  "....3..#G",
];
const ROWS = MAP.length, COLS = MAP[0].length, T = 100;
const WHO = { 1: "pyon", 2: "chu", 3: "doshin" };
const tile = (r, c) => (r < 0 || c < 0 || r >= ROWS || c >= COLS) ? "#" : MAP[r][c];
let start, goal; const animals = {};
MAP.forEach((row, r) => [...row].forEach((ch, c) => { if (ch === "S") start = [r, c]; if (ch === "G") goal = [r, c]; if (WHO[ch]) animals[WHO[ch]] = { r, c, done: false }; }));
const key = (r, c) => r + "," + c;
const nbrs = (r, c) => [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]].filter(([a, b]) => tile(a, b) !== "#");
const blocked = (r, c) => Object.values(animals).some(a => !a.done && a.r === r && a.c === c);
const cx = c => c * T + T / 2, cy = r => r * T + T / 2;

/* ---------- めいろの 絵 ---------- */
const svg = document.getElementById("maze");
const PAD = 30;
svg.setAttribute("viewBox", `${-PAD} ${-PAD} ${COLS * T + PAD * 2} ${ROWS * T + PAD * 2}`);
// たてに ながい 画面（スマホ）では めいろを 上に よせて、下に 出る 会話の 場面と かさならないように する
const fitMaze = () => svg.setAttribute("preserveAspectRatio", innerHeight > innerWidth * 1.3 ? "xMidYMin meet" : "xMidYMid meet");
fitMaze(); addEventListener("resize", fitMaze);
const S6 = (w = 6) => ({ stroke: INK, "stroke-width": w, "stroke-linejoin": "round", "stroke-linecap": "round" });
el("rect", { x: -PAD, y: -PAD, width: COLS * T + PAD * 2, height: ROWS * T + PAD * 2, rx: 40, fill: "#8CC870", ...S6(6) }, svg);
const gPath = el("g", {}, svg), gFade = el("g", {}, svg), gTrail = el("g", {}, svg), gBush = el("g", {}, svg), gThings = el("g", {}, svg), gChars = el("g", {}, svg), gFx = el("g", {}, svg);
// みち（つちの いろ）
MAP.forEach((row, r) => [...row].forEach((ch, c) => {
  if (ch === "#") return;
  el("rect", { x: c * T + 4, y: r * T + 4, width: T - 8, height: T - 8, rx: 30, fill: "#F6E2B3" }, gPath);
  nbrs(r, c).forEach(([a, b]) => { if (a > r || b > c) el("rect", { x: Math.min(c, b) * T + 4 + (b !== c ? T / 2 : 0), y: Math.min(r, a) * T + 4 + (a !== r ? T / 2 : 0), width: b !== c ? T - 8 : T - 8, height: a !== r ? T - 8 : T - 8, fill: "#F6E2B3" }, gPath); });
}));
// しげみ（まるい 木の かたまり）
function bush(g, x, y, s, seed) {
  const R = (n => () => (n = (n * 9301 + 49297) % 233280) / 233280)(seed);
  const col = ["#5DAF55", "#6DBB5E", "#4FA24B"][Math.floor(R() * 3)];
  [[0, 6, 40], [-22, -8, 28], [22, -10, 30], [0, -24, 26]].forEach(([dx, dy, rr]) => el("circle", { cx: x + dx * s, cy: y + dy * s, r: rr * s, fill: col, ...S6(5) }, g));
  [[0, 6, 37], [-22, -8, 25], [22, -10, 27], [0, -24, 23]].forEach(([dx, dy, rr]) => el("circle", { cx: x + dx * s, cy: y + dy * s, r: rr * s, fill: col }, g));
  if (R() < .35) [[-12, 2], [14, -6]].forEach(([dx, dy]) => el("circle", { cx: x + dx * s, cy: y + dy * s, r: 6 * s, fill: R() < .5 ? "#FF8FA3" : "#FFFFFF", ...S6(3) }, g));
}
MAP.forEach((row, r) => [...row].forEach((ch, c) => { if (ch === "#") bush(gBush, cx(c), cy(r) + 8, 1.05, r * 31 + c * 7 + 3); }));
// スタートの かんばん・ゴールの たからばこ
function startSign() { const x = cx(start[1]) - 30, y = cy(start[0]) - 34; el("path", { d: `M${x} ${y + 10} V${y + 60}`, ...S6(6) }, gThings); el("path", { d: `M${x} ${y - 10} L${x + 48} ${y + 2} L${x} ${y + 14} Z`, fill: "#FF6F91", ...S6(5) }, gThings); }
startSign();
const chest = el("g", {}, gThings);
function drawChest(open) {
  chest.innerHTML = ""; const x = cx(goal[1]), y = cy(goal[0]) + 12;
  el("rect", { x: x - 34, y: y - 18, width: 68, height: 42, rx: 8, fill: "#C98A4B", ...S6(5) }, chest);
  if (open) { el("path", { d: `M${x - 34} ${y - 18} L${x - 30} ${y - 52} L${x + 38} ${y - 46} L${x + 34} ${y - 18} Z`, fill: "#B97A4A", ...S6(5) }, chest); [[-14, -26], [2, -32], [16, -24]].forEach(([dx, dy]) => el("circle", { cx: x + dx, cy: y + dy, r: 9, fill: "#FFD25E", ...S6(4) }, chest)); }
  else el("path", { d: `M${x - 36} ${y - 16} Q${x} ${y - 52} ${x + 36} ${y - 16} Z`, fill: "#B97A4A", ...S6(5) }, chest);
  el("rect", { x: x - 8, y: y - 8, width: 16, height: 16, rx: 3, fill: "#FFD25E", ...S6(4) }, chest);
}
drawChest(false);
// ゴールの きらきら
const spark = el("g", {}, gThings);
[[-40, -40], [42, -34], [-30, 40]].forEach(([dx, dy], i) => el("path", { d: `M${cx(goal[1]) + dx} ${cy(goal[0]) + dy - 10} L${cx(goal[1]) + dx + 4} ${cy(goal[0]) + dy - 3} L${cx(goal[1]) + dx + 11} ${cy(goal[0]) + dy} L${cx(goal[1]) + dx + 4} ${cy(goal[0]) + dy + 3} L${cx(goal[1]) + dx} ${cy(goal[0]) + dy + 10} L${cx(goal[1]) + dx - 4} ${cy(goal[0]) + dy + 3} L${cx(goal[1]) + dx - 11} ${cy(goal[0]) + dy} L${cx(goal[1]) + dx - 4} ${cy(goal[0]) + dy - 3} Z`, fill: "#FFE27A", ...S6(3), class: "spk" }, spark));

/* ---------- キャラ ---------- */
const CH = [];
function makeIn(kind, parent, x, base, s) { const c = makeChar(kind); parent.appendChild(c.root); place(c, x, base, s); c.walk = false; CH.push(c); return c; }
const MS = .26; // めいろの 中の 大きさ
const animalC = {};
Object.entries(animals).forEach(([k, a]) => { const s = k === "doshin" ? .33 : k === "chu" ? .22 : MS; animalC[k] = makeIn(k, gChars, cx(a.c), cy(a.r) + T * .42, s); });
const hero = makeIn("shima", gChars, cx(start[1]), cy(start[0]) + T * .42, MS);
const followers = []; // なかまに なった どうぶつ（うしろに ついてくる）
const pos = { r: start[0], c: start[1], x: cx(start[1]), y: cy(start[0]) };
const heroXY = { x: new Spring(pos.x, 260, 24), y: new Spring(pos.y, 260, 24) };
// ゆびを おく 場所の めじるし
const ringG = el("g", {}, gFx);
const ringC = el("circle", { r: 56, fill: "none", stroke: "#FFFFFF", "stroke-width": 8, "stroke-dasharray": "14 12", opacity: .9 }, ringG);

/* ---------- とおった みち（しましま） ---------- */
const trail = [[...start]]; const faded = new Set();
function drawTrail() {
  gTrail.innerHTML = ""; gFade.innerHTML = "";
  faded.forEach(k => { const [r, c] = k.split(",").map(Number); el("circle", { cx: cx(c), cy: cy(r), r: 22, fill: "#FFFFFF", opacity: .55 }, gFade); });
  if (trail.length < 2) return;
  const d = trail.map(([r, c], i) => `${i ? "L" : "M"}${cx(c)} ${cy(r)}`).join(" ");
  el("path", { d, fill: "none", stroke: INK, "stroke-width": 50, "stroke-linecap": "round", "stroke-linejoin": "round" }, gTrail);
  el("path", { d, fill: "none", stroke: "#FFFFFF", "stroke-width": 40, "stroke-linecap": "round", "stroke-linejoin": "round" }, gTrail);
  el("path", { d, fill: "none", stroke: INK, "stroke-width": 40, "stroke-linecap": "butt", "stroke-linejoin": "round", "stroke-dasharray": "13 15", opacity: .9 }, gTrail);
}

/* ---------- うごき ---------- */
let busy = true, dragging = false;
const said = new Set();
function svgPt(e) { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); }
function stepTo(r, c) {
  if (tile(r, c) === "#" || blocked(r, c)) return false;
  const prev = trail[trail.length - 2];
  if (prev && prev[0] === r && prev[1] === c) { const [pr, pc] = trail.pop(); faded.add(key(pr, pc)); }
  else { trail.push([r, c]); faded.delete(key(r, c)); }
  pos.r = r; pos.c = c; heroXY.x.t = cx(c); heroXY.y.t = cy(r); hero.walkT = .35;
  if (cx(c) < hero.x + 200 * hero.s - 4) hero.face = -1; else if (cx(c) > hero.x + 200 * hero.s + 4) hero.face = 1;
  blip(520 + trail.length * 6, 700 + trail.length * 6, .05, "triangle", .05);
  drawTrail(); arrived(r, c); return true;
}
function follow(r, c) { // ゆびの ある ますまで 1ますずつ すすむ
  for (let n = 0; n < 6 && !busy; n++) {
    if (r === pos.r && c === pos.c) return;
    const dr = Math.sign(r - pos.r), dc = Math.sign(c - pos.c);
    const tries = Math.abs(r - pos.r) >= Math.abs(c - pos.c) ? [[dr, 0], [0, dc]] : [[0, dc], [dr, 0]];
    let moved = false;
    for (const [a, b] of tries) { if ((a || b) && stepTo(pos.r + a, pos.c + b)) { moved = true; break; } }
    if (!moved) return;
  }
}
svg.addEventListener("pointerdown", e => {
  if (busy) return; audio();
  const p = svgPt(e); if (Math.hypot(p.x - pos.x, p.y - pos.y) > T * 1.25) { pulse(); return; }
  dragging = true; try { svg.setPointerCapture(e.pointerId); } catch (_) { }
});
svg.addEventListener("pointermove", e => {
  if (!dragging || busy) return; const p = svgPt(e);
  const r = Math.floor(p.y / T), c = Math.floor(p.x / T);
  if (r < 0 || c < 0 || r >= ROWS || c >= COLS) return;
  follow(r, c);
});
const endDrag = () => { dragging = false; };
svg.addEventListener("pointerup", endDrag); svg.addEventListener("pointercancel", endDrag);
let pulseT = 0; function pulse() { pulseT = 1; blip(300, 240, .12, "triangle", .06); }

function arrived(r, c) {
  if (r === goal[0] && c === goal[1]) { busy = true; dragging = false; finish(); return; }
  for (const [k, a] of Object.entries(animals)) {
    if (!a.done && Math.abs(a.r - r) + Math.abs(a.c - c) === 1) { busy = true; dragging = false; later(250, () => meet(k)); return; }
  }
  const isStart = r === start[0] && c === start[1];
  if (!isStart && nbrs(r, c).length === 1 && !said.has(key(r, c))) { said.add(key(r, c)); playMove(hero, "think"); speak(PONY_C, "p_back", SCRIPT.pony.p_back, { mazeBubble: true }); }
}

/* ---------- 声 ---------- */
const AUD = {}; const BASEURL = "audio/";
async function loadAudio(k) {
  if (k in AUD) return AUD[k];
  AUD[k] = fetch(BASEURL + k + ".mp3").then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(b => new Promise((res, rej) => audio().decodeAudioData(b, res, rej))).catch(() => null);
  return AUD[k];
}
let speaker = null;
const bubP = document.getElementById("bubP"), bubA = document.getElementById("bubA");
let PONY_C = null; // 場面の ぽにー
async function speak(c, k, text, o = {}) {
  const bub = o.bub || null;
  if (bub) { bub.textContent = text; bub.classList.add("on"); bub.classList.toggle("whisper", !!o.whisper); }
  const buf = await loadAudio(k);
  speaker = c;
  if (buf && ctx) {
    await new Promise(res => {
      const s = ctx.createBufferSource(); s.buffer = buf; s.connect(analyser); s.onended = res; s.start();
      setTimeout(res, buf.duration * 1000 + 800);
    });
  } else await sleep(Math.max(900, text.length * 110));
  speaker = null; if (c) c.speakingLevel = 0;
  if (bub && !o.keep) bub.classList.remove("on");
}
function lipSync() {
  if (!speaker || !analyser) return;
  analyser.getFloatTimeDomainData(abuf); let s = 0; for (let i = 0; i < abuf.length; i += 4) s += abuf[i] * abuf[i];
  speaker.speakingLevel = Math.min(1, Math.sqrt(s / (abuf.length / 4)) * 7);
}

/* ---------- 聞きとり（ことばのたね と おなじ ゆるさ） ---------- */
const SRC = window.SpeechRecognition || window.webkitSpeechRecognition;
let srUsable = !!SRC;
const kata2hira = s => s.replace(/[ァ-ヶ]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0x60));
const norm = s => kata2hira(s).replace(/[\s、。！？!?,.・「」]/g, "");
function fuzzyIn(t, v) { const m = v.length; if (m < 5 || !t) return false; let prev = new Array(m + 1).fill(0).map((_, j) => j);
  for (let i = 1; i <= t.length; i++) { const cur = [0]; for (let j = 1; j <= m; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (t[i - 1] === v[j - 1] ? 0 : 1)); if (cur[m] <= 1) return true; prev = cur; }
  return prev[m] <= 1; }
function hear(onText, ms) {
  let stopped = false, rec = null, resolveDone; const endAt = performance.now() + ms;
  const done = new Promise(r => resolveDone = r);
  const finish = () => { stopped = true; resolveDone(); };
  const go = () => {
    if (stopped || !srUsable) return finish();
    try {
      rec = new SRC(); rec.lang = "ja-JP"; rec.interimResults = true; rec.maxAlternatives = 3; rec.continuous = false;
      rec.onresult = e => { const out = []; for (let i = 0; i < e.results.length; i++) for (let j = 0; j < e.results[i].length; j++) out.push(e.results[i][j].transcript); onText(out); };
      rec.onerror = e => { if (e.error !== "no-speech" && e.error !== "aborted") srUsable = false; };
      rec.onend = () => { rec = null; if (!stopped && srUsable && performance.now() < endAt - 700) go(); else finish(); };
      rec.start();
    } catch (err) { srUsable = false; finish(); }
  };
  go();
  return { done, stop() { if (stopped) return; stopped = true; try { rec && rec.abort(); } catch (e) { } resolveDone(); } };
}
function listen(groups, ms = 7000) {
  if (AUTO) return sleep(700).then(() => "ok");
  if (!srUsable) return sleep(1500).then(() => "none");
  return new Promise(resolve => {
    let best = 0, heard = "", fin = false, soon = null, idle = null; const got = new Set();
    const need = groups.length >= 4 ? groups.length - 2 : groups.length >= 2 ? groups.length - 1 : 1;
    const verdict = () => best >= need ? "ok" : best > 0 ? "part" : "none";
    const end = r => { if (fin) return; fin = true; clearTimeout(soon); clearTimeout(idle); clearTimeout(tmr); h.stop(); listenOn(false); setTimeout(() => resolve(r), 250); };
    listenOn(true);
    const h = hear(texts => {
      for (const t of texts) groups.forEach((g, i) => { if (g.some(v => norm(t).includes(norm(v)) || t.includes(v) || fuzzyIn(norm(t), norm(v)))) got.add(i); });
      heard = texts[0] || heard; best = got.size;
      if (best === groups.length) end("ok");
      else if (best >= need) { clearTimeout(soon); soon = setTimeout(() => end("ok"), 700); }
      else if (heard && !/^[えあうんーっとまそのおぇぁ]*$/.test(norm(heard))) { clearTimeout(idle); idle = setTimeout(() => end(verdict()), 2800); }
    }, ms);
    h.done.then(() => end(verdict()));
    const tmr = setTimeout(() => end(verdict()), ms + 400);
  });
}

/* ---------- 会話の 場面 ---------- */
const scene = document.getElementById("scene"), ss = document.getElementById("sceneSvg");
(function sceneBg() {
  const g = el("linearGradient", { id: "msky", x1: 0, y1: 0, x2: 0, y2: 1 }, defs); el("stop", { offset: 0, "stop-color": "#BDE3F2" }, g); el("stop", { offset: 1, "stop-color": "#F1FAFF" }, g);
  el("rect", { x: 0, y: 0, width: 1600, height: 1000, fill: "url(#msky)" }, ss);
  el("path", { d: "M0 640 Q200 540 420 610 Q640 520 860 600 Q1100 520 1320 600 Q1480 560 1600 620 L1600 1000 L0 1000 Z", fill: "#A9D58E", ...S6(6) }, ss);
  [[120, 700], [1480, 690], [800, 640]].forEach(([x, y], i) => { el("rect", { x: x - 18, y: y - 90, width: 36, height: 110, rx: 10, fill: "#9A6B43", ...S6(5) }, ss); [[0, -190, 90], [-70, -140, 64], [70, -140, 64]].forEach(([dx, dy, r]) => el("circle", { cx: x + dx, cy: y + dy, r, fill: ["#6DBB5E", "#5DAF55", "#4FA24B"][i], ...S6(5) }, ss)); });
  el("rect", { x: 0, y: 860, width: 1600, height: 140, fill: "#F6E2B3" }, ss); el("path", { d: "M0 860 H1600", ...S6(6) }, ss);
})();
const sceneChars = el("g", {}, ss);
const listenRing = el("ellipse", { cx: 520, cy: 980, rx: 210, ry: 34, fill: "none", stroke: "#FF6F91", "stroke-width": 10, "stroke-dasharray": "22 16", opacity: 0 }, ss);
let S_HERO = null, S_ANI = null;
function listenOn(on) { listenRing.setAttribute("opacity", on ? 1 : 0); if (S_HERO) { S_HERO.listening = on; S_HERO.headRot.t = on ? -8 : 0; } }
function openScene(kind) {
  sceneChars.innerHTML = ""; for (let i = CH.length - 1; i >= 0; i--) if (CH[i].inScene) CH.splice(i, 1);
  // たての 画面では 見える はばが せまいので、キャラを 見える はんいに ならべなおす
  const r = scene.getBoundingClientRect(); const W = Math.min(1600, 1000 * (r.width || 1600) / (r.height || 1000)), x0 = 800 - W / 2, k = Math.max(.82, Math.min(1, W / 1600));
  S_HERO = makeIn("shima", sceneChars, x0 + W * .34, 970, .78 * k); S_HERO.inScene = true; S_HERO.face = 1;
  PONY_C = makeIn("pony", sceneChars, x0 + W * .15, 980, .6 * k); PONY_C.inScene = true; PONY_C.face = 1;
  const s = (kind === "doshin" ? 1.0 : kind === "chu" ? .62 : .8) * k;
  S_ANI = makeIn(kind, sceneChars, x0 + W * .76, 970, s); S_ANI.inScene = true; S_ANI.face = -1;
  listenRing.setAttribute("cx", x0 + W * .34); listenRing.setAttribute("rx", 210 * k);
  scene.classList.add("on");
}
function closeScene() { scene.classList.remove("on"); bubP.classList.remove("on"); bubA.classList.remove("on"); }
async function whisper(k, text) { // ぽにーが まるシマに 耳打ちして 見本を いう
  PONY_C.dx.t = 110; PONY_C.armR.t = -150; PONY_C.lean.t = 8; S_HERO.headRot.t = -10;
  await sleep(250);
  await speak(PONY_C, k, text, { bub: bubP, whisper: true, keep: true });
  PONY_C.dx.t = 0; PONY_C.armR.t = 0; PONY_C.lean.t = 0; S_HERO.headRot.t = 0;
}
let goodN = 0;
async function praise() { const n = (goodN++ % 3) + 1; joy(S_HERO); chime(); bubP.classList.remove("on"); await speak(PONY_C, "p_good" + n, SCRIPT.pony["p_good" + n], { bub: bubP }); }
function chunkKeys(chunk, keys) { const g = keys.filter(v => v.some(w => norm(chunk).includes(norm(w)))); return g.length ? g : [[...norm(chunk)].slice(0, 2).join("")]; }
async function turn(m, ti, first) {
  const t = m.turns[ti], b = m.id + ti;
  bubP.classList.remove("on");
  wave(S_ANI); await speak(S_ANI, "a_" + b, t.ask, { bub: bubA, keep: true });
  if (first) await speak(PONY_C, "p_mane", SCRIPT.pony.p_mane, { bub: bubP });
  await whisper("m_" + b, t.mihon);
  let r = await listen(t.keys);
  if (r === "ok") { bubA.classList.remove("on"); await praise(); return; }
  playMove(S_HERO, "think");
  if (r === "part") await speak(PONY_C, "p_close", SCRIPT.pony.p_close, { bub: bubP });
  await speak(PONY_C, "p_slow", SCRIPT.pony.p_slow, { bub: bubP });
  await whisper("s_" + b, t.mihon);
  r = await listen(t.keys, 8000);
  if (r === "ok") { bubA.classList.remove("on"); await praise(); return; }
  // くぎって いう：ひと区切りずつ まねする（言えなくても さきへ すすむ）
  playMove(S_HERO, "think");
  await speak(PONY_C, "p_kugiri", SCRIPT.pony.p_kugiri, { bub: bubP });
  for (let j = 0; j < t.chunks.length; j++) { await whisper(`c_${b}_${j}`, t.chunks[j]); await listen(chunkKeys(t.chunks[j], t.keys), 5000); }
  bubA.classList.remove("on"); await praise();
}
const playMove = (c, id) => { if (id === "think") { c.headRot.t = 12; c.armR.t = -120; later(900, () => { c.headRot.t = 0; c.armR.t = 0; }); } };
async function meet(k) {
  const m = SCRIPT.meets.find(x => x.id === k);
  const a = animalC[k]; jump(a, .6); blip(600, 900, .15, "triangle");
  await speak(null, "p_meet", SCRIPT.pony.p_meet, {});
  openScene(k); await sleep(700);
  for (let i = 0; i < m.turns.length; i++) await turn(m, i, i === 0);
  bubP.classList.remove("on");
  (SPECIAL[k] || joy)(S_ANI); await speak(S_ANI, "b_" + k, m.bye, { bub: bubA });
  joy(S_HERO); chime(); await speak(PONY_C, "p_join_" + k, SCRIPT.pony["p_join_" + k], { bub: bubP });
  await sleep(300); closeScene();
  animals[k].done = true; followers.push(a); a.followIdx = followers.length; jump(a, .7);
  await sleep(500); busy = false;
}
async function finish() {
  drawChest(true); chime(); [hero, ...followers].forEach((c, i) => later(i * 160, () => joy(c)));
  await speak(null, "p_goal", SCRIPT.pony.p_goal, {});
  later(600, () => [hero, ...followers].forEach((c, i) => later(i * 160, () => jump(c, .8))));
  document.getElementById("again").classList.add("on");
}

/* ---------- まいフレーム ---------- */
let last = performance.now();
function frame(now) {
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  heroXY.x.step(dt); heroXY.y.step(dt); pos.x = heroXY.x.v; pos.y = heroXY.y.v;
  place(hero, pos.x, pos.y + T * .42, MS);
  // なかまは とおった みちを たどって ついてくる
  followers.forEach((c, i) => {
    const idx = Math.max(0, trail.length - 1 - (i + 1)); const [r, cc] = trail[idx];
    c.fx = c.fx == null ? cx(cc) : lerp(c.fx, cx(cc) + (i % 2 ? 10 : -10), Math.min(1, dt * 6)); c.fy = c.fy == null ? cy(r) : lerp(c.fy, cy(r), Math.min(1, dt * 6));
    const s = c.kind === "doshin" ? .24 : c.kind === "chu" ? .17 : .2; place(c, c.fx, c.fy + T * .38, s);
    c.walkT = Math.hypot(c.fx - cx(cc), c.fy - cy(r)) > 6 ? .2 : 0;
  });
  lipSync();
  CH.forEach(c => {
    if (c.walkT > 0) c.walkT -= dt;
    try { drawChar(c, dt, c.walkT > 0); } catch (e) { }
    if (c.face === -1) { const tr = c.root.getAttribute("transform") || ""; const mx = c.x + 200 * c.s; c.root.setAttribute("transform", `translate(${(2 * mx).toFixed(1)} 0) scale(-1 1) ${tr}`); }
  });
  // めじるしの わ
  const show = !busy && !dragging;
  pulseT = Math.max(0, pulseT - dt * 1.5);
  ringG.setAttribute("transform", `translate(${pos.x} ${pos.y}) scale(${(1 + .08 * Math.sin(now / 260) + pulseT * .4).toFixed(3)})`);
  ringG.setAttribute("opacity", show ? 1 : 0);
  spark.setAttribute("opacity", (.6 + .4 * Math.sin(now / 300)).toFixed(2));
  requestAnimationFrame(frame);
}
drawTrail(); requestAnimationFrame(frame);

/* ---------- はじめ ---------- */
async function begin() {
  document.getElementById("start").style.display = "none"; audio();
  Object.keys(SCRIPT.pony).forEach(loadAudio);
  await speak(null, "p_intro", SCRIPT.pony.p_intro, {});
  busy = false;
}
document.getElementById("go").addEventListener("click", begin);
document.getElementById("againBtn").addEventListener("click", () => location.reload());
// せつめいの 声は どうぶつの 声も 先に よんでおく
SCRIPT.meets.forEach(m => { m.turns.forEach((t, i) => { ["a_", "m_", "s_"].forEach(p => loadAudio(p + m.id + i)); }); loadAudio("b_" + m.id); });
window.__meiro = { trail, pos, animals, stepTo, get busy() { return busy; } };
