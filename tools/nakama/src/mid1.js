/* ---------- ルーレット ---------- */
const wsvg = document.getElementById("wheel");
const WX = 200, WY = 222, WR = 172;
el("circle", { cx: WX, cy: WY + 8, r: WR + 14, fill: "#00000022" }, wsvg);
el("circle", { cx: WX, cy: WY, r: WR + 14, fill: "#FFFFFF", ...S6(7) }, wsvg);
const wheelG = el("g", {}, wsvg), numG = el("g", {}, wheelG);
for (let i = 0; i < 6; i++) {
  const a0 = (i * 60 - 30) * Math.PI / 180, a1 = (i * 60 + 30) * Math.PI / 180, p = a => `${WX + Math.sin(a) * WR} ${WY - Math.cos(a) * WR}`;
  el("path", { d: `M${WX} ${WY} L${p(a0)} A${WR} ${WR} 0 0 1 ${p(a1)} Z`, fill: WCOL[i], ...S6(5) }, wheelG);
  const am = i * 60 * Math.PI / 180, tx = WX + Math.sin(am) * WR * .66, ty = WY - Math.cos(am) * WR * .66;
  const t = el("text", { x: tx, y: ty + 22, "text-anchor": "middle", "font-size": 64, "font-family": "Mochiy Pop One, sans-serif", fill: "#FFFFFF", stroke: INK, "stroke-width": 9, "paint-order": "stroke", transform: `rotate(${i * 60} ${tx} ${ty})` }, numG);
  t.textContent = String(i + 1);
  if (i === 5) el("path", { d: `M${tx - 16} ${ty + 42} H${tx + 16}`, stroke: INK, "stroke-width": 14, "stroke-linecap": "round", transform: `rotate(${i * 60} ${tx} ${ty})` }, numG), el("path", { d: `M${tx - 16} ${ty + 42} H${tx + 16}`, stroke: "#FFFFFF", "stroke-width": 6, "stroke-linecap": "round", transform: `rotate(${i * 60} ${tx} ${ty})` }, numG);
}
// ふちの くぎ（カラカラ）
for (let i = 0; i < 6; i++) { const a = (i * 60 + 30) * Math.PI / 180; el("circle", { cx: WX + Math.sin(a) * (WR - 2), cy: WY - Math.cos(a) * (WR - 2), r: 8, fill: "#FFE27A", ...S6(3) }, wheelG); }
wheelG.appendChild(numG); // 数字を いちばん 上に
el("circle", { cx: WX, cy: WY, r: 44, fill: "#FFFFFF", ...S6(6) }, wsvg);
const hubT = el("text", { x: WX, y: WY + 18, "text-anchor": "middle", "font-size": 50, "font-family": "Mochiy Pop One, sans-serif", fill: INK }, wsvg);
const pointerG = el("g", {}, wsvg);
el("path", { d: `M${WX - 26} 18 L${WX + 26} 18 L${WX} 72 Z`, fill: "#FF4D6D", ...S6(6) }, pointerG);
const hintRing = el("circle", { cx: WX, cy: WY, r: WR + 22, fill: "none", stroke: "#FF6F91", "stroke-width": 10, "stroke-dasharray": "26 18", opacity: 0 }, wsvg);
let wheelRot = 0, wheelWait = null, spinning = false;
const sectorAt = R => ((Math.round(((-R % 360) + 360) % 360 / 60)) % 6);
function setWheel(R) { wheelRot = R; wheelG.setAttribute("transform", `rotate(${R.toFixed(2)} ${WX} ${WY})`); }
function tick() { blip(1400, 900, .03, "square", .05); pointerKick = 1; }
let pointerKick = 0;
async function spinTo(n, power = 1) {
  spinning = true; hubT.textContent = "";
  const want = (n - 1) * 60 + (Math.random() * 30 - 15);
  const Rmod = ((360 - want) % 360 + 360) % 360, cur = ((wheelRot % 360) + 360) % 360;
  const delta = (Rmod - cur + 360) % 360, R0 = wheelRot, R1 = wheelRot + 360 * Math.round(3 + 2 * power) + delta;
  const dur = (2600 + 900 * power) / (FAST ? 4 : 1); const t0 = performance.now();
  let lastS = Math.floor((R0 + 30) / 60);
  await new Promise(res => {
    const step = now => {
      const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3.2);
      setWheel(R0 + (R1 - R0) * e);
      const s = Math.floor((wheelRot + 30) / 60); if (s !== lastS) { lastS = s; tick(); }
      if (k < 1) requestAnimationFrame(step); else res();
    };
    requestAnimationFrame(step);
  });
  hubT.textContent = String(sectorAt(wheelRot) + 1); blip(700, 1100, .12, "triangle", .1);
  spinning = false;
  return sectorAt(wheelRot) + 1;
}
// まるシマの ばん：ルーレットを はじく か タップ
let flick = null;
wsvg.addEventListener("pointerdown", e => { audio(); if (!wheelWait) return; flick = { t: performance.now(), y: e.clientY, x: e.clientX }; try { wsvg.setPointerCapture(e.pointerId); } catch (_) { } });
wsvg.addEventListener("pointerup", e => {
  if (!wheelWait || !flick) return;
  const dt = Math.max(30, performance.now() - flick.t), d = Math.hypot(e.clientX - flick.x, e.clientY - flick.y);
  const power = Math.min(1.6, Math.max(.6, d / dt * 1.2)); flick = null;
  const w = wheelWait; wheelWait = null; w(power);
});
function waitSpin() { hintRing.setAttribute("opacity", 1); return new Promise(r => { wheelWait = p => { hintRing.setAttribute("opacity", 0); r(p); }; if (DEMO) later(FAST ? 150 : 900, () => wheelWait && wheelWait(1)); }); }

/* ---------- メダルの 表 ---------- */
const ssvg = document.getElementById("score");
const P = { // プレーヤー
  hero: { kind: "shima", name: "まるシマ", node: 0, medals: 0, lane: null },
  gao: { kind: "gao", name: "がお", node: 0, medals: 0, lane: null },
};
function medalIcon(g, x, y, k = 1) {
  el("path", { d: `M${x - 16 * k} ${y - 40 * k} L${x - 6 * k} ${y - 8 * k} M${x + 16 * k} ${y - 40 * k} L${x + 6 * k} ${y - 8 * k}`, stroke: "#FF6F91", "stroke-width": 12 * k, "stroke-linecap": "round" }, g);
  el("circle", { cx: x, cy: y + 8 * k, r: 26 * k, fill: "#FFC93C", ...S6(5 * k) }, g);
  el("path", { d: starPath(x, y + 8 * k, 14 * k, 6 * k), fill: "#FFF3B0" }, g);
}
const rows = {};
[["hero", 30], ["gao", 210]].forEach(([who, y]) => {
  const g = el("g", {}, ssvg);
  const box = el("rect", { x: 8, y, width: 404, height: 160, rx: 34, fill: "#FFFFFF", ...S6(6) }, g);
  const face = el("g", {}, g);
  // すすみぐあいの バー（ゴールの はたまで）
  el("rect", { x: 186, y: y + 58, width: 190, height: 44, rx: 22, fill: "#EFE9DA", ...S6(5) }, g);
  const bar = el("rect", { x: 186, y: y + 58, width: 44, height: 44, rx: 22, fill: who === "hero" ? "#8BD46E" : "#FFB347", ...S6(5) }, g);
  el("path", { d: `M392 ${y + 104} V${y + 40}`, ...S6(5) }, g); el("path", { d: `M394 ${y + 40} L414 ${y + 50} L394 ${y + 60} Z`, fill: "#FF4D6D", ...S6(4) }, g);
  const cnt = el("text", { x: 0, y: 0, "font-size": 1 }, g);
  rows[who] = { g, box, face, cnt, bar, y, bump: 0 };
});
function setTurn(who) { Object.entries(rows).forEach(([k, r]) => { r.box.setAttribute("fill", k === who ? "#FFE7A8" : "#FFFFFF"); r.box.setAttribute("stroke-width", k === who ? 9 : 6); }); }
function showMedals() { Object.entries(rows).forEach(([k, r]) => { r.bar.setAttribute("width", 44 + 146 * Math.min(36, P[k].node) / 36); }); }

/* ---------- キャラ ---------- */
const CH = [];
function makeIn(kind, parent, x, base, s) { const c = makeChar(kind); parent.appendChild(c.root); place(c, x, base, s); c.walk = false; CH.push(c); return c; }
const PS = .24; // 盤の 上の コマの 大きさ
const piece = {};
Object.entries(TEAM).forEach(([who, kinds]) => kinds.forEach((kind, i) => { // コマは 4つ（hero0・hero1・gao0・gao1）
  const key = who + i, n = BASE[key], c = makeIn(kind, gPieces, n.x, n.y + 36, PS);
  piece[key] = { c, who, i, kind, x: new Spring(n.x, 240, 24), y: new Spring(n.y, 240, 24) };
}));
// メダルの 表の かお（ちいさい キャラ）
const scoreHero = makeIn("shima", rows.hero.face, 110, rows.hero.y + 150, .32), scoreGao = makeIn("gao", rows.gao.face, 110, rows.gao.y + 150, .3);
scoreHero.noFlip = scoreGao.noFlip = true;
function pieceOffset(who) { const same = P.hero.node === P.gao.node; return same ? (who === "hero" ? -24 : 24) : 0; }

/* ---------- カメラ（盤を うごく コマに あわせる） ---------- */
const cam = { x: new Spring(500, 60, 14), y: new Spring(1200, 60, 14), w: 1000, h: 1400 };
let camWho = "hero", camAll = false;
function camSize() {
  const r = board.getBoundingClientRect(), asp = (r.height || 1) / (r.width || 1);
  let w = camAll ? 1080 : 780, h = w * asp;
  if (camAll && h < 1480) { h = 1480; w = h / asp; }
  if (!camAll && h < 760) { h = 760; w = h / asp; }
  cam.w = w; cam.h = h;
}
function camUpdate(dt) {
  camSize();
  let tx, ty;
  if (camAll) { tx = 500; ty = 700; }
  else { const p = piece[camWho]; tx = p.x.v; ty = p.y.v - 60; }
  const hw = cam.w / 2, hh = cam.h / 2;
  tx = cam.w >= 1080 ? 500 : Math.max(-40 + hw, Math.min(1040 - hw, tx));
  ty = cam.h >= 1480 ? 700 : Math.max(-40 + hh, Math.min(1440 - hh, ty));
  cam.x.t = tx; cam.y.t = ty; cam.x.step(dt); cam.y.step(dt);
  board.setAttribute("viewBox", `${(cam.x.v - hw).toFixed(1)} ${(cam.y.v - hh).toFixed(1)} ${cam.w.toFixed(1)} ${cam.h.toFixed(1)}`);
}

/* ---------- 声 ---------- */
const AUD = {}; const BASEURL = "audio/";
async function loadAudio(k) {
  if (k in AUD) return AUD[k];
  AUD[k] = fetch(BASEURL + k + ".mp3").then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(b => new Promise((res, rej) => audio().decodeAudioData(b, res, rej))).catch(() => null);
  return AUD[k];
}
let speaker = null;
const bubP = document.getElementById("bubP"), bubA = document.getElementById("bubA"), nar = document.getElementById("nar");
async function speak(c, k, text, o = {}) {
  const bub = o.bub || null;
  if (bub) { bub.textContent = text; bub.classList.add("on"); bub.classList.toggle("whisper", !!o.whisper); bub.classList.toggle("hero", !!o.hero); }
  const buf = await loadAudio(k);
  speaker = c;
  if (buf && ctx && !FAST) {
    await new Promise(res => {
      const s = ctx.createBufferSource(); s.buffer = buf; s.connect(analyser); s.onended = res; s.start();
      setTimeout(res, buf.duration * 1000 + 800);
    });
  } else await sleep(Math.max(900, text.length * 110));
  speaker = null; if (c) c.speakingLevel = 0;
  if (bub && !o.keep) bub.classList.remove("on");
}
async function say(k, text = SCRIPT.pony[k]) { nar.textContent = text; nar.classList.add("on"); await speak(null, k, text); nar.classList.remove("on"); }
async function gaoSay(k) { const c = piece.gao0.c; nar.textContent = "がお「" + SCRIPT.gao[k] + "」"; nar.classList.add("on"); await speak(c, k, SCRIPT.gao[k]); nar.classList.remove("on"); }
function lipSync() {
  if (!speaker || !analyser) return;
  analyser.getFloatTimeDomainData(abuf); let s = 0; for (let i = 0; i < abuf.length; i += 4) s += abuf[i] * abuf[i];
  speaker.speakingLevel = Math.min(1, Math.sqrt(s / (abuf.length / 4)) * 7);
}

/* ---------- マイク（ことばのたね と おなじ：さいしょに あけて あけっぱなし。iPhone で 音が とぎれないように） ---------- */
const MIC = { stream: null };
async function micOpen() {
  if (MIC.stream || !(window.SpeechRecognition || window.webkitSpeechRecognition) || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return;
  try {
    if (navigator.audioSession) navigator.audioSession.type = "play-and-record";
    MIC.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true } });
  } catch (e) { MIC.stream = null; try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (x) { } }
}

/* ---------- 聞きとり（ことばのたね と おなじ ゆるさ。ひつような ことばが そろったら すぐ 正解） ---------- */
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
const hasG = (t, g) => g.some(v => norm(t).includes(norm(v)) || t.includes(v) || fuzzyIn(norm(t), norm(v)));
function listen(groups, ms = 7000) {
  if (AUTO) return sleep(700).then(() => "ok");
  if (!srUsable) return sleep(1500).then(() => "none");
  return new Promise(resolve => {
    let best = 0, heard = "", fin = false, soon = null, idle = null; const got = new Set();
    const need = groups.length >= 4 ? groups.length - 2 : groups.length >= 2 ? groups.length - 1 : 1;
    const verdict = () => best >= need ? "ok" : best > 0 ? "part" : "none";
    const end = r => { if (fin) return; fin = true; clearTimeout(soon); clearTimeout(idle); clearTimeout(tmr); h.stop(); listenOn(false); setTimeout(() => resolve(r), MIC.stream ? 250 : 1500); };
    listenOn(true);
    const h = hear(texts => {
      for (const t of texts) groups.forEach((g, i) => { if (hasG(t, g)) got.add(i); });
      heard = texts[0] || heard; best = got.size;
      if (best === groups.length) end("ok");
      else if (best >= need) { clearTimeout(soon); soon = setTimeout(() => end("ok"), 700); }
      else if (heard && !/^[えあうんーっとまそのおぇぁ]*$/.test(norm(heard))) { clearTimeout(idle); idle = setTimeout(() => end(verdict()), 2800); }
    }, ms);
    h.done.then(() => end(verdict()));
    const tmr = setTimeout(() => end(verdict()), ms + 400);
  });
}

/* ---------- 会話の 場面（背景は 場所ごと） ---------- */
const scene = document.getElementById("scene"), ss = document.getElementById("sceneSvg");
const bgG = el("g", {}, ss);
