/* ================= おんどく えほん（しさく）：すすめかた =================
   ページを ひらく → 場面の うごき → ぽにーが 読む（もじが こえに あわせて 色が かわる）
   → 「よんで みて！」→ こどもが 声に 出して 読む → 判定 → はなまる・したの まるシマが すすむ → つぎの ページ。
   言えなかったら：ゆっくり 読む → くぎって 読む（言えなくても さきへ すすむ。減点なし）。 */
const Q = new URLSearchParams(location.search);
const AUTO = Q.has("auto");            // テスト用：聞きとりを 自動で「よめた」に する
const STILL = Q.has("still") ? +Q.get("still") : null; // 絵の しらべ用：その ページの 絵だけ 出す
const sleep = ms => new Promise(r => setTimeout(r, ms));
/* 本の まとめかた：もとの「パート」（声・うごき・せいざの たんい）を いくつか つなげて 1さつに する */
const PARTS = SCRIPT.books, PART_BY = Object.fromEntries(PARTS.map(b => [b.id, b]));
const VOLS = [["momotaro", "momotaro2"], ["urashima", "urashima2"], ["kintaro", "kintaro2", "kintaro3"], ["pooh"], ["pooh2"], ["pooh3"],
  ["zenda1", "zenda2"], ["zenda3", "zenda4"], ["zenda5", "zenda6"], ["zenda7", "zenda8"], ["zenda9", "zenda10"],
  ["chitei1", "chitei2", "chitei3"], ["chitei4", "chitei5", "chitei6", "chitei7"], ["chitei8", "chitei9", "chitei10"], ["engine"], ["sekai1"], ["sekai2"], ["sekai3"], ["noppera"], ["peter1"], ["peter2"], ["peter3"], ["hana1"], ["hana2"], ["hana3"]];
const BOOKS = VOLS.map(ids => { const P = ids.map(id => PART_BY[id]), f = P[0], same = VOLS.filter(v => PART_BY[v[0]].series === f.series);
  return { ...f, part: same.length > 1 ? `その${same.indexOf(VOLS.find(v => v[0] === ids[0])) + 1}` : "", goal: P[P.length - 1].goal, parts: ids,
    pages: P.flatMap(b => b.pages.map((p, li) => ({ ...p, pid: b.id, prefix: b.prefix, li, fresh: li === 0 }))) }; });
let BOOK = BOOKS[Q.has("book") ? Math.max(0, +Q.get("book") - 1) : 0], PAGES = BOOK.pages; // 1さつめ＝ももたろう（まえ）、2さつめ＝（あと）
const ALL_SCENES = { ...SCENES, ...SCENES2, ...SCENES3, ...SCENES4, ...SCENES5, ...SCENES6, ...SCENES7, ...SCENES8, ...SCENES9, ...SCENES10, ...SCENES11, ...SCENES12, ...SCENES13, ...SCENES14, ...SCENES15 }, ALL_ACTS = { momotaro: ACT, momotaro2: ACTS2, urashima: ACTS_U1, urashima2: ACTS_U2, kintaro: ACTS_K1, kintaro2: ACTS_K2, kintaro3: ACTS_K3, pooh: ACTS_P1, pooh2: ACTS_P2, pooh3: ACTS_P3, zenda1: ACTS_Z1, zenda2: ACTS_Z2, zenda3: ACTS_Z3, zenda4: ACTS_Z4, zenda5: ACTS_Z5, zenda6: ACTS_Z6, zenda7: ACTS_Z7, zenda8: ACTS_Z8, zenda9: ACTS_Z9, zenda10: ACTS_Z10, chitei1: ACTS_T1, chitei2: ACTS_T2, chitei3: ACTS_T3, chitei4: ACTS_T4, chitei5: ACTS_T5, chitei6: ACTS_T6, chitei7: ACTS_T7, chitei8: ACTS_T8, chitei9: ACTS_T9, chitei10: ACTS_T10, engine: ACTS_E, sekai1: ACTS_S1, sekai2: ACTS_S2, sekai3: ACTS_S3, noppera: ACTS_N, peter1: ACTS_PP1, peter2: ACTS_PP2, peter3: ACTS_PP3, hana1: ACTS_HZ1, hana2: ACTS_HZ2, hana3: ACTS_HZ3 };
const PK = (i, k) => PAGES[i].prefix + k + PAGES[i].li; // ページの 声の なまえ（パートの prefix ＋ パートの なかの ばんごう）
const ACTOF = i => ALL_ACTS[PAGES[i].pid][PAGES[i].li]; // ページの うごき

/* ---------- 紙の しつかん（いちど だけ つくる） ---------- */
(function paper() {
  const c = document.createElement("canvas"); c.width = c.height = 256; const x = c.getContext("2d"), im = x.createImageData(256, 256);
  for (let i = 0; i < im.data.length; i += 4) { const v = 225 + Math.random() * 30; im.data[i] = v; im.data[i + 1] = v * .985; im.data[i + 2] = v * .95; im.data[i + 3] = 255; }
  x.putImageData(im, 0, 0); document.getElementById("paper").style.backgroundImage = `url(${c.toDataURL()})`;
})();

/* ---------- 場面の きりかえ ---------- */
const world = document.getElementById("world");
let curScene = null, st = null;
function buildScene(name) {
  TICK = new Set(); world.innerHTML = ""; curScene = name;
  const g = el("g", {}, world); st = (typeof PAINT_CFG !== "undefined" && PAINT_CFG[name]) ? paintScene(name, g) : ALL_SCENES[name](g);
}
const fadeEl = document.getElementById("fade");
async function turnTo(i) {
  const name = PAGES[i].scene;
  if (leaf) { // 読みおえて つぎへ：めくる 紙の したで つぎの ページを じゅんび
    if (name !== curScene || PAGES[i].fresh) buildScene(name);
    stamp.style.display = "none"; document.querySelectorAll(".thinkB").forEach(e => e.remove());
    setText(PAGES[i].text); textEl.classList.add("dim"); document.getElementById("pageNo").textContent = `${i + 1} / ${PAGES.length}`;
    await turnLeaf(); return;
  }
  if (name !== curScene || PAGES[i].fresh) { fadeEl.classList.add("on"); await sleep(480); buildScene(name); blip(380, 760, .25, "sine", .06); fadeEl.classList.remove("on"); await sleep(300); }
  document.getElementById("pageNo").textContent = `${i + 1} / ${PAGES.length}`;
}

/* ---------- もじ（ひともじ ずつ 色を かえられる ように） ---------- */
const textEl = document.getElementById("text");
let CH = [];  // ページの もじ（text の ならびと おなじ。くうはくは null）
function setText(t) {
  textEl.innerHTML = ""; CH = [];
  let w = null;
  [...t].forEach(ch => {
    if (ch === " ") { textEl.appendChild(document.createTextNode(" ")); w = null; CH.push(null); return; }
    if (!w && "」』）".includes(ch) && textEl.lastElementChild) w = textEl.lastElementChild; // とじかっこは まえの ことばに くっつける
    if (!w) { w = document.createElement("span"); w.className = "w"; textEl.appendChild(w); }
    const s = document.createElement("span"); s.className = "c"; s.textContent = ch; w.appendChild(s); CH.push(s);
    if ("、。！".includes(ch)) w = null; // 「、」の あとでも おりかえせる ように
  });
}
const SMALL = "ゃゅょぁぃぅぇぉ";
const weight = ch => ch == null ? 0 : "、，".includes(ch) ? 2.2 : "。！？".includes(ch) ? 1.2 : "「」".includes(ch) ? 0 : ch === "…" ? 1.5 : SMALL.includes(ch) ? .35 : 1;
function karaoke(text, from, to, dur, delay = .12) { // text[from,to) を dur 秒で 読む
  const ws = [...text].slice(from, to).map(weight), tot = ws.reduce((a, b) => a + b, 0) || 1;
  const t0 = performance.now() / 1000 + delay, span = Math.max(.3, dur - delay - .15), gen = NAVGEN;
  return new Promise(res => {
    const f = () => {
      if (gen !== NAVGEN) return res();
      const k = (performance.now() / 1000 - t0) / span; let acc = 0;
      ws.forEach((w, j) => { acc += w; const e = CH[from + j]; if (e) e.classList.toggle("on", acc / tot <= k + .02); });
      if (k < 1.05) requestAnimationFrame(f); else res();
    };
    requestAnimationFrame(f);
  });
}
const clearHi = () => CH.forEach(e => e && e.classList.remove("on"));

/* ---------- 声 ---------- */
const AUD = {}; const BASEURL = "audio/";
async function loadAudio(k) {
  if (k in AUD) return AUD[k];
  AUD[k] = fetch(BASEURL + k + ".mp3").then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(b => new Promise((res, rej) => audio().decodeAudioData(b, res, rej))).catch(() => null);
  return AUD[k];
}
let speaker = null;
async function speak(k, text, range) { // range＝[text, from, to]：もじの 色を あわせる
  const gen = NAVGEN, buf = await loadAudio(k); if (gen !== NAVGEN) return; speaker = PONY;
  const dur = buf ? buf.duration : Math.max(1, text.length * .16);
  const hi = range ? karaoke(range[0], range[1], range[2], dur) : null;
  if (buf && ctx) {
    if (ctx.state !== "running") { try { await Promise.race([ctx.resume(), sleep(1500)]); } catch (e) { } }
    // おわりは「じっさいに 音が 何秒 ながれたか」で きめる（iPhone で 鳴りはじめが おくれても 最後まで まつ）。音が すすまない ときの ための 安全時間つき
    await new Promise(res => { let done = false, iv = 0; const fin = () => { if (done) return; done = true; clearInterval(iv); res(); };
      const s = ctx.createBufferSource(); s.buffer = buf; s.connect(analyser); s.onended = fin; const t0 = ctx.currentTime, w0 = performance.now(); s.start(); curSrc = s;
      iv = setInterval(() => { if (ctx.currentTime - t0 > dur + .4 || performance.now() - w0 > (dur + 6) * 1000) fin(); }, 150); });
  } else await sleep(dur * 1000);
  curSrc = null; if (hi) await hi;
  speaker = null; PONY.speakingLevel = 0;
}
function lipSync() {
  if (!speaker || !analyser) return;
  analyser.getFloatTimeDomainData(abuf); let s = 0; for (let i = 0; i < abuf.length; i += 4) s += abuf[i] * abuf[i];
  speaker.speakingLevel = Math.min(1, Math.sqrt(s / (abuf.length / 4)) * 7);
}

/* ---------- 聞きとり（ことばのたね・めいろ と おなじ ゆるさ） ---------- */
const SRC = window.SpeechRecognition || window.webkitSpeechRecognition;
let srUsable = !!SRC;
const kata2hira = s => s.replace(/[ァ-ヶ]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0x60));
const norm = s => kata2hira(s).replace(/[\s、。！？!?,.・「」…]/g, "");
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
      // スリープ・ほかの アプリ・iPhone の「audio-capture」（3かいまで）は いちじてきな ものと して あきらめない（すごろくと おなじ）
      rec.onerror = e => { if (e.error === "no-speech" || e.error === "aborted") return; if (document.hidden || (e.error === "audio-capture" && ++SR_CAP <= 3)) return; srUsable = false; };
      rec.onend = () => { rec = null; if (!stopped && srUsable && performance.now() < endAt - 700) go(); else finish(); };
      rec.start();
    } catch (err) { srUsable = false; finish(); }
  };
  go();
  return { done, stop() { if (stopped) return; stopped = true; try { rec && rec.abort(); } catch (e) { } resolveDone(); } };
}
const micEl = document.getElementById("mic");
function listenOn(on) { micEl.classList.toggle("on", on); textEl.classList.toggle("listen", on); RUN.listening = on; if (PONY) { PONY.headRot.t = on ? -8 : 0; } }
let yondeSaid = false, SR_CAP = 0;
function listen(groups, ms = 8000, got = new Set(), tlen = 0, onGot = null, head = null) {
  srUsable = !!SRC; // まえに エラーが でても、まいかい やりなおす
  if (AUTO) { listenOn(true); return sleep(900).then(() => { listenOn(false); return "ok"; }); }
  if (!srUsable) return sleep(1500).then(() => "none");
  return new Promise(resolve => {
    // すごろくと おなじ ゆるさ＋音読むけ：キーが 2つは 1つ、3つは 2つ、4〜5つは 2つ すくなく、6つ いじょうは 3つ すくなくて いい。
    // 1もじ ちがい（5もじ いじょう）も あう。1かいめで よめた ことばは 2かいめにも かぞえる（got）。
    // キーが すこし たりなくても、文の 半分くらいの ながさを よめて いれば「よめた」に する（はやくち・ききまちがい たいさく）
    let best = got.size, heard = "", hlen = 0, fin = false, soon = null, idle = null;
    const n = groups.length, need = n >= 6 ? n - 3 : n >= 4 ? n - 2 : n >= 2 ? n - 1 : 1;
    // 読みだしが はやすぎて 文の あたま（さいしょの くぎり）だけ きこえなかった ときは、うしろが ぜんぶ よめて いれば「よめた」に する
    const tailOk = () => { if (!head) return false; const tail = groups.map((g, i) => i).filter(i => !head.has(i)); return tail.length >= 2 && tail.every(i => got.has(i)); };
    const verdict = () => best >= need || tailOk() || (tlen && best >= need - 1 && best > 0 && hlen >= tlen * .45) ? "ok" : best > 0 ? "part" : "none";
    const end = r => { if (fin) return; fin = true; curListenEnd = null; clearTimeout(soon); clearTimeout(idle); clearTimeout(tmr); h.stop(); listenOn(false); setTimeout(() => resolve(r), MIC.stream ? 450 : 1200); }; // マイク ずっと オンなら みじかく
    listenOn(true); curListenEnd = end;
    const h = hear(texts => {
      for (const t of texts) groups.forEach((g, i) => { if (!got.has(i) && g.some(v => norm(t).includes(norm(v)) || t.includes(v) || fuzzyIn(norm(t), norm(v)))) { got.add(i); if (onGot) onGot(i); } });
      heard = texts[0] || heard; best = got.size; hlen = Math.max(hlen, ...texts.map(t => norm(t).length));
      if (best === groups.length) end("ok");
      else if (best >= need || tailOk()) { clearTimeout(soon); soon = setTimeout(() => end("ok"), 900); }
      else if (heard && !/^[えあうんーっとまそのおぇぁ]*$/.test(norm(heard))) { clearTimeout(idle); idle = setTimeout(() => end(verdict()), 4000); } // ゆっくり よむ 子も いるので すこし ながめに まつ
    }, ms);
    h.done.then(() => end(verdict()));
    const tmr = setTimeout(() => end(verdict()), ms + 400);
  });
}
const chunkKeys = (chunk, keys) => { const g = keys.filter(v => v.some(w => norm(chunk).includes(norm(w)))); return g.length ? g : [[...norm(chunk)].slice(0, 2).join("")]; };

/* ---------- まる（1かいめで よめたら はなまる・2かいめ ◎・3かいめは よめても よめなくても ○） ---------- */
const stamp = document.getElementById("stamp");
function drawIn(p, dur) { const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; p.style.transition = `stroke-dashoffset ${dur}s ease-out`; requestAnimationFrame(() => requestAnimationFrame(() => { p.style.strokeDashoffset = 0; })); }
function markStamp(kind) {
  stamp.innerHTML = ""; stamp.style.display = "block";
  const red = { fill: "none", stroke: "#E5404F", "stroke-width": 7, "stroke-linecap": "round", "stroke-linejoin": "round" };
  const circ = (r, rot = -100) => { const a0 = rot * Math.PI / 180; let d = ""; for (let i = 0; i <= 64; i++) { const a = a0 + i / 64 * Math.PI * 2.08; d += `${i ? "L" : "M"}${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r * .92).toFixed(1)} `; } return d; };
  if (kind === 1) { // はなまる：うずまき＋はなびら
    let d = "M0 -6"; for (let a = 0; a <= Math.PI * 2 * 2.6; a += .15) { const r = 4 + a * 3.1; d += ` L${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r * .9 - 6).toFixed(1)}`; }
    drawIn(el("path", { d, ...red }, stamp), .55);
    [0, 1, 2, 3, 4].forEach(i => { const a = i / 5 * Math.PI * 2 - Math.PI / 2, x = Math.cos(a) * 58, y = Math.sin(a) * 54 - 6; const e = el("ellipse", { cx: x, cy: y, rx: 13, ry: 8, fill: "#FF8FA3", stroke: "#E5404F", "stroke-width": 3, transform: `rotate(${a * 180 / Math.PI + 90} ${x} ${y})`, opacity: 0 }, stamp); setTimeout(() => e.setAttribute("opacity", 1), 450 + i * 60); });
  } else if (kind === 2) { // にじゅうまる
    drawIn(el("path", { d: circ(44), ...red }, stamp), .4); setTimeout(() => drawIn(el("path", { d: circ(24, -80), ...red }, stamp), .3), 380);
  } else { drawIn(el("path", { d: circ(40), ...red }, stamp), .45); } // まる
}

/* ---------- ぽにー と したの まるシマ ---------- */
const PONY = (() => { const c = makeChar("pony"); document.getElementById("ponySvg").appendChild(c.root); place(c, 200, 410, .92); return c; })();
const RUN = (() => { const c = makeChar("shima"); document.getElementById("runSvg").appendChild(c.root); place(c, 200, 405, .9); return c; })();
RUN.walkT = 0;
const runnerEl = document.getElementById("runner"), track = document.getElementById("track");
const posOf = i => 5 + (86 - 5) * i / PAGES.length; // ％（さいごは ゴールの はた）
function makeDots() { track.querySelectorAll(".dot").forEach(d => d.remove()); PAGES.forEach((_, i) => { const d = document.createElement("div"); d.className = "dot"; d.style.left = posOf(i + 1) + "%"; d.id = "dot" + i; if (i < PAGES.length - 1) track.insertBefore(d, runnerEl); }); }
makeDots();
function setBook(n) { BOOK = BOOKS[n]; PAGES = BOOK.pages; STORY = BOOK.id; makeDots(); runTo(0); }
function runTo(i) { runnerEl.style.left = posOf(i) + "%"; RUN.walkT = 1.4; const d = document.getElementById("dot" + (i - 1)); if (d) d.classList.add("done"); }
runTo(0);

/* ---------- はなび ---------- */
const fw = document.getElementById("fw"), fx = fw.getContext("2d"); let sparks = [], rockets = [];
function sizeFw() { fw.width = innerWidth * devicePixelRatio; fw.height = innerHeight * devicePixelRatio; } sizeFw(); addEventListener("resize", sizeFw);
function boom() { if (!ctx) return; const t = ctx.currentTime, n = ctx.createBufferSource(), b = ctx.createBuffer(1, ctx.sampleRate * .8, ctx.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3); n.buffer = b; const f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 600; const g = ctx.createGain(); g.gain.value = .5; n.connect(f).connect(g).connect(ctx.destination); n.start(t); }
function fireworks(n = 7) {
  const W = fw.width, H = fw.height, cols = ["#FFD25E", "#FF6F91", "#7FD3F0", "#B5E27A", "#FFFFFF", "#C9A0FF"];
  for (let i = 0; i < n; i++) setTimeout(() => { rockets.push({ x: W * (.15 + Math.random() * .7), y: H, vy: -H * (1.15 + Math.random() * .3), ty: H * (.15 + Math.random() * .3), col: cols[i % cols.length] }); blip(200, 900, .5, "sine", .04); }, i * 420);
}
function stepFw(dt) {
  if (!rockets.length && !sparks.length) { fx.clearRect(0, 0, fw.width, fw.height); return; }
  fx.globalCompositeOperation = "destination-out"; fx.fillStyle = "rgba(0,0,0,.25)"; fx.fillRect(0, 0, fw.width, fw.height); fx.globalCompositeOperation = "lighter";
  const R = devicePixelRatio;
  rockets = rockets.filter(r => { r.y += r.vy * dt; r.vy *= .985; fx.fillStyle = r.col; fx.beginPath(); fx.arc(r.x, r.y, 3 * R, 0, 7); fx.fill();
    if (r.y <= r.ty) { boom(); const n = 70; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, v = (180 + Math.random() * 160) * R; sparks.push({ x: r.x, y: r.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1.4 + Math.random() * .6, col: Math.random() < .2 ? "#FFFFFF" : r.col }); } return false; } return true; });
  sparks = sparks.filter(s => { s.life -= dt; s.vy += 160 * R * dt; s.vx *= .985; s.vy *= .985; s.x += s.vx * dt; s.y += s.vy * dt; fx.globalAlpha = Math.max(0, Math.min(1, s.life)); fx.fillStyle = s.col; fx.beginPath(); fx.arc(s.x, s.y, 2.6 * R, 0, 7); fx.fill(); fx.globalAlpha = 1; return s.life > 0; });
}

/* ---------- まいフレーム ---------- */
let last = performance.now(), simT = 0;
function stepWorld(dt) { simT += dt; _now = simT; if (window.__TQ) { const due = window.__TQ.filter(q => q.t <= simT); window.__TQ = window.__TQ.filter(q => q.t > simT); due.forEach(q => { try { q.f(); } catch (e) { } }); } TICK.forEach(f => { if (f(dt) === false) TICK.delete(f); }); }
function frame(t) {
  const dt = Math.min(.05, (t - last) / 1000); last = t;
  stepWorld(dt); lipSync(); stepFw(dt);
  [PONY, RUN].forEach(c => { if (c.walkT > 0) c.walkT -= dt; try { drawChar(c, dt, c.walkT > 0); } catch (e) { } });
  requestAnimationFrame(frame);
}

/* ---------- スワイプで ページを 行き来（まえ・つぎ どちらも じゆう。ほしは ページ ごとに 1かいだけ） ---------- */
let NAVGEN = 0, starred = new Set(), curPage = 0, navTo = 0, reading = false, jumping = false, curSrc = null, curListenEnd = null, abortP = null, abortR = null;
const NAV = { nav: 1 };
function newAbort() { abortP = new Promise((_, rej) => abortR = rej); abortP.catch(() => { }); }
const G = p => Promise.race([p, abortP]);
function goPage(n) {
  if (!reading || jumping || n < 0 || n >= PAGES.length || n === curPage) { if (reading && !jumping) blip(300, 220, .12, "sine", .05); return; }
  jumping = true; navTo = n; NAVGEN++;
  try { curSrc && curSrc.stop(); } catch (e) { } curSrc = null; speaker = null; PONY.speakingLevel = 0;
  if (curListenEnd) curListenEnd("none");
  leaf = makeLeaf(n > curPage ? 1 : -1); pageSound(); abortR(NAV);
}
function flashArrow(t) { const d = document.getElementById("swArrow"); d.textContent = t; d.style.left = t === "▶" ? "" : "4vw"; d.style.right = t === "▶" ? "4vw" : ""; d.classList.remove("on"); void d.offsetWidth; d.classList.add("on"); }
/* ---------- 本を めくる（いまの ページを うつした 紙が めくれて、したから あたらしい ページが でる） ---------- */
let leaf = null;
function makeLeaf(dir) { // dir 1＝つぎへ（みぎ下の かどを もちあげて ひだりへ めくる）、-1＝まえへ（ひだり下から みぎへ）
  const pw = document.getElementById("picWrap"), bd = document.getElementById("band"), r1 = pw.getBoundingClientRect(), r2 = bd.getBoundingClientRect();
  const L = document.createElement("div"); L.className = "leaf"; L.dir_ = dir; L.W = r1.width; L.H = r2.bottom - r1.top;
  Object.assign(L.style, { left: r1.left + "px", top: r1.top + "px", width: r1.width + "px", height: L.H + "px" });
  const sh = document.createElement("div"); sh.className = "lsh"; // あたらしい ページに おちる かげ
  const front = document.createElement("div"); front.className = "lf"; const c1 = pw.cloneNode(true), c2 = bd.cloneNode(true);
  [[c1, r1], [c2, r2]].forEach(([c, r]) => { c.removeAttribute("id"); c.classList.add(c === c1 ? "cPic" : "cBand"); c.style.height = r.height + "px"; c.style.flex = "none"; });
  front.append(c1, c2); const dark = document.createElement("div"); dark.className = "ldark"; front.appendChild(dark);
  const fw = document.createElement("div"); fw.className = "lflapw"; const flap = document.createElement("div"); flap.className = "lflap"; fw.appendChild(flap); // めくれた 紙の うら
  const tex = document.getElementById("paper").style.backgroundImage; L.tex = tex;
  L.append(sh, front, fw); L.front = front; L.flap = flap; L.sh = sh; L.dark = dark;
  document.body.appendChild(L); return L;
}
/* めくりの きかがく：かど C を P へ うごかす。おりめ＝C と P の まんなかを とおる 垂直二等分線 */
const clipHalf = (poly, M, n) => { const out = []; for (let i = 0; i < poly.length; i++) { const a = poly[i], b = poly[(i + 1) % poly.length], da = (a[0] - M[0]) * n[0] + (a[1] - M[1]) * n[1], db = (b[0] - M[0]) * n[0] + (b[1] - M[1]) * n[1];
  if (da >= 0) out.push(a); if ((da >= 0) !== (db >= 0)) { const t = da / (da - db); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } } return out; };
const reflP = (p, M, n) => { const d = (p[0] - M[0]) * n[0] + (p[1] - M[1]) * n[1]; return [p[0] - 2 * d * n[0], p[1] - 2 * d * n[1]]; };
const polyCss = pts => pts.length < 3 ? "polygon(0 0, 0 0, 0 0)" : "polygon(" + pts.map(q => q[0].toFixed(1) + "px " + q[1].toFixed(1) + "px").join(", ") + ")";
function gradCss(W, H, M, n, stops) { // おりめ M から n の むきへ d px の ところに 色を おく linear-gradient
  const ang = Math.atan2(n[0], -n[1]) * 180 / Math.PI, Lg = Math.abs(n[0]) * W + Math.abs(n[1]) * H, s0 = (M[0] - W / 2) * n[0] + (M[1] - H / 2) * n[1] + Lg / 2;
  return `linear-gradient(${ang.toFixed(2)}deg, ${stops.map(([d, c]) => `${c} ${(s0 + d).toFixed(1)}px`).join(", ")})`;
}
function pageSound() { // かみの「ぱらっ」
  if (!ctx || MUTE) return; const t = ctx.currentTime, n = ctx.createBufferSource(), b = ctx.createBuffer(1, ctx.sampleRate * .45, ctx.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) { const k = i / d.length; d[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * Math.min(1, k * 1.6)) * (1 - k) * (.6 + .4 * Math.random()); }
  n.buffer = b; const f = ctx.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 2600; f.Q.value = .7; const g = ctx.createGain(); g.gain.value = .35; n.connect(f).connect(g).connect(ctx.destination); n.start(t);
}
async function turnLeaf() {
  const L = leaf; leaf = null; if (!L) return; const dir = L.dir_, W = L.W, H = L.H, T = 950, S = Math.min(W, H);
  const mx = q => dir > 0 ? q : [W - q[0], q[1]], mn = v => dir > 0 ? v : [-v[0], v[1]];
  const rect = [[0, 0], [W, 0], [W, H], [0, H]];
  const put = t => {
    if (t < .002) { L.front.style.clipPath = "none"; L.flap.style.clipPath = polyCss([]); L.sh.style.clipPath = polyCss([]); return; }
    const C = [W, H], lift = Math.pow(Math.sin(Math.PI * Math.min(1, t * 1.15)), .9) * S * .42; // かどを すこし もちあげながら ひだりへ
    const P = [W - 2 * W * t - S * .1 * Math.sin(Math.PI * t), H - lift];
    let M = [(C[0] + P[0]) / 2, (C[1] + P[1]) / 2], v = [C[0] - P[0], C[1] - P[1]]; const ln = Math.hypot(v[0], v[1]) || 1; let n = [v[0] / ln, v[1] / ln];
    const front = clipHalf(rect, M, [-n[0], -n[1]]), cut = clipHalf(rect, M, n), flap = cut.map(q => reflP(q, M, n));
    const fwid = Math.max(1, ...flap.map(q => (M[0] - q[0]) * n[0] + (M[1] - q[1]) * n[1]));
    const Mm = mx(M), nm = mn(n), nb = [-nm[0], -nm[1]];
    L.front.style.clipPath = polyCss(front.map(mx)); L.flap.style.clipPath = polyCss(flap.map(mx)); L.sh.style.clipPath = polyCss(cut.map(mx));
    const k = Math.min(1, fwid / (W * .5)); // めくれた はば（まるみの つよさ）
    L.flap.style.backgroundImage = gradCss(W, H, Mm, nb, [[0, "#BFA57A"], [4, "#E4D3B0"], [10 + 14 * k, "#FFFDF4"], [fwid * .55, "#F7EED9"], [fwid, "#E2CFA8"]]) + (L.tex ? ", " + L.tex : "");
    L.sh.style.background = gradCss(W, H, Mm, nm, [[0, `rgba(40,25,10,${.5 * (1 - t * .6)})`], [10 + 50 * k, "rgba(40,25,10,0)"]]);
    L.dark.style.background = gradCss(W, H, Mm, nb, [[0, `rgba(60,40,20,${.32 * k})`], [30 + 90 * k, "rgba(60,40,20,0)"]]);
  };
  put(0);
  const ease = k => k * k * (3 - 2 * k); // ゆっくり もちあげて、まんなかで はやく、さいごに そっと
  await new Promise(res => { const t0 = performance.now(); const f = () => { const k = window.__leafK != null ? window.__leafK : Math.min(1, (performance.now() - t0) / T); /* __leafK：しらべ用に とめる */ put(ease(Math.min(1, Math.max(0, k)))); if (k < 1 || window.__leafK != null) requestAnimationFrame(f); else res(); }; requestAnimationFrame(f); });
  L.remove();
}
async function jumpPrep(n) { // その ページの 場面を、まえの ページの うごきを はやおくりして つくりなおす（めくる 紙の したで）
  stamp.style.display = "none"; PONY.happyOn = false; textEl.classList.remove("dim", "listen"); listenOn(false);
  if (!leaf) { fadeEl.classList.add("on"); await sleep(420); } else await sleep(30);
  const realST = window.setTimeout; MUTE = true; window.__TQ = [];
  window.setTimeout = (f, ms) => { window.__TQ.push({ t: simT + (ms || 0) / 1000, f }); return 0; };
  try {
    buildScene(PAGES[n].scene);
    let s0 = n; while (s0 > 0 && PAGES[s0 - 1].scene === PAGES[n].scene && !PAGES[s0].fresh) s0--;
    for (let k = s0; k < n; k++) {
      document.querySelectorAll(".thinkB").forEach(e => e.remove());
      let done = false; ACTOF(k)(st).then(() => done = true);
      for (let f = 0; f < 12 * 60 && !done; f++) { stepWorld(1 / 60); if (f % 20 === 0) await null; }
    }
    for (let f = 0; f < 90; f++) { stepWorld(1 / 60); if (f % 20 === 0) await null; }
    window.__TQ.forEach(q => { try { q.f(); } catch (e) { } });
  } finally { delete window.__TQ; window.setTimeout = realST; MUTE = false; }
  document.querySelectorAll(".thinkB").forEach(e => e.remove());
  runnerEl.style.left = posOf(n) + "%"; RUN.walkT = 1;
  setText(PAGES[n].text); textEl.classList.add("dim"); document.getElementById("pageNo").textContent = `${n + 1} / ${PAGES.length}`;
  if (leaf) await turnLeaf(); else { fadeEl.classList.remove("on"); await sleep(250); }
}
(() => { /* iPhone の Safari でも ひろえる ように、タッチ と ポインタの りょうほうで 見る（画面の どこでも） */
  let x0 = null, y0 = 0, t0 = 0, lastTouch = 0;
  const down = (x, y) => { x0 = x; y0 = y; t0 = performance.now(); };
  const up = (x, y) => {
    if (x0 == null) return; const dx = x - x0, dy = y - y0; x0 = null;
    if (Math.abs(dx) < Math.max(40, innerWidth * .07) || Math.abs(dy) > Math.abs(dx) * .8 || performance.now() - t0 > 1200) return;
    goPage(curPage + (dx < 0 ? 1 : -1)); // ひだりへ はらう＝つぎ、みぎへ＝まえ
  };
  const inBook = () => document.getElementById("start").style.display === "none" && reading;
  document.addEventListener("touchstart", e => { if (!inBook() || e.touches.length !== 1) return; lastTouch = performance.now(); down(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
  document.addEventListener("touchmove", e => { if (inBook() && x0 != null && e.cancelable) e.preventDefault(); }, { passive: false }); // Safari の よこ スクロールや もどる しぐさを おさえる
  document.addEventListener("touchend", e => { if (x0 == null) return; lastTouch = performance.now(); const t = e.changedTouches[0]; up(t.clientX, t.clientY); }, { passive: true });
  document.addEventListener("touchcancel", () => x0 = null);
  document.addEventListener("pointerdown", e => { if (e.pointerType === "touch" || performance.now() - lastTouch < 800 || !inBook()) return; down(e.clientX, e.clientY); });
  document.addEventListener("pointerup", e => { if (e.pointerType === "touch" || performance.now() - lastTouch < 800) return; up(e.clientX, e.clientY); });
  addEventListener("keydown", e => { if (e.key === "ArrowRight") goPage(curPage + 1); else if (e.key === "ArrowLeft") goPage(curPage - 1); });
})();

/* ---------- すすめかた ---------- */
let goodN = 0;
/* よめた ことばを みどりに（すごろくの「いえた」の いろ）。ぜんぶ よめたら 文ぜんたいが なみの ように みどりに なって わくが ひかる */
function headKeys(p) { // 文の さいしょの くぎり（chunks[0]）に ある キーの ばんごう
  const c0 = (p.chunks && p.chunks[0]) || "", end = p.text.indexOf(c0) >= 0 ? p.text.indexOf(c0) + c0.length : 0, h = new Set();
  if (!end || !p.chunks || p.chunks.length < 2) return h;
  p.keys.forEach((g, i) => { const pos = Math.min(...g.map(v => { const a = p.text.indexOf(v); return a < 0 ? 1e9 : a; })); if (pos < end) h.add(i); });
  return h; }
function litKey(p, g) { if (!g) return; for (const v of g) { let a = p.text.indexOf(v); if (a < 0) continue;
    CH.slice(a, a + v.length).forEach((e, k) => { if (!e || e.classList.contains("got")) return; e.classList.add("got"); setTimeout(() => { e.classList.remove("pop"); void e.offsetWidth; e.classList.add("pop"); }, k * 40); }); blip(700, 1100, .08, "triangle", .05); return; } }
function litAll() { CH.forEach((e, k) => { if (!e) return; setTimeout(() => { e.classList.add("got"); e.classList.remove("pop"); void e.offsetWidth; e.classList.add("pop"); }, k * 35); });
  textEl.classList.remove("done"); void textEl.offsetWidth; textEl.classList.add("done"); }
function confetti(n = 70) { // かみふぶき（すごろくの「いえた」と おなじ）
  const g = el("g", {}, world), cols = ["#FF6F91", "#FFD25E", "#7FCBF0", "#7CC36A", "#B9A8D9", "#FF9E5E"];
  for (let i = 0; i < n; i++) { const r = el(i % 3 ? "rect" : "circle", i % 3 ? { width: 22, height: 12, rx: 3, fill: cols[i % 6], stroke: "#3B2E2A", "stroke-width": 2 } : { r: 9, fill: cols[i % 6], stroke: "#3B2E2A", "stroke-width": 2 }, g);
    const side = i % 2, x0 = side ? 1620 : -20, vx = (side ? -1 : 1) * (380 + Math.random() * 620), vy = -700 - Math.random() * 600, sp = (Math.random() - .5) * 900; let t = 0;
    TICK.add(dt => { t += dt; const x = x0 + vx * t, y = 900 + vy * t + 900 * t * t; r.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(sp * t).toFixed(1)})`); if (t > 2.4) { r.remove(); return false; } }); }
  setTimeout(() => g.remove(), 2600); }
async function praise(kind) { // kind：1＝1かいめで よめた（はなまる）・2＝2かいめ（◎）・3＝くぎって よんだ（○）
  chime(); litAll(); confetti(kind === 1 ? 70 : 40); PONY.happyOn = true; jump(PONY, kind === 1 ? .6 : .35); setTimeout(() => jump(RUN, .5), 150);
  if (kind === 3) await speak("p_ganba", SCRIPT.pony.p_ganba);
  else { const n = kind === 2 ? 1 : (goodN++ % 3) + 1; await speak("p_good" + n, SCRIPT.pony["p_good" + n]); }
  PONY.happyOn = false; }
async function readPage(i) {
  const p = PAGES[i]; stamp.style.display = "none";
  await G(turnTo(i)); setText(p.text); textEl.classList.add("dim");
  document.querySelectorAll(".thinkB").forEach(e => e.remove()); // まえの ページの おもいだす ふうせんは けす
  const act = ACTOF(i)(st);
  await G(sleep(700));
  await G(speak(PK(i, "m"), p.text, [p.text, 0, p.text.length]));
  await G(act); await G(sleep(200));
  textEl.classList.remove("dim"); clearHi();
  if (!yondeSaid) { yondeSaid = true; await G(speak("p_yonde", SCRIPT.pony.p_yonde)); } // 「よんでみて」は さいしょの 1かいだけ
  const tlen = norm(p.text).length, got = new Set(); // 1かいめに よめた ことばは 2かいめにも もちこす
  const lit = i => litKey(p, p.keys[i]); got.forEach(lit);
  const head = headKeys(p);
  let r = await G(listen(p.keys, Math.max(8000, 2500 + tlen * 450), got, tlen, lit, head)), kind = 1;
  if (r !== "ok") { kind = 2;
    if (r === "part") await G(speak("p_close", SCRIPT.pony.p_close));
    await G(speak("p_slow", SCRIPT.pony.p_slow)); textEl.classList.add("dim");
    await G(speak(PK(i, "s"), p.text, [p.text, 0, p.text.length])); textEl.classList.remove("dim"); clearHi();
    got.forEach(lit); r = await G(listen(p.keys, Math.max(9000, 3000 + tlen * 500), got, tlen, lit, head));
  }
  if (r !== "ok") { // くぎって 読む
    kind = 3; await G(speak("p_kugiri", SCRIPT.pony.p_kugiri));
    let at = 0;
    for (let j = 0; j < p.chunks.length; j++) {
      const c = p.chunks[j], a = p.text.indexOf(c, at); at = a + c.length;
      textEl.classList.add("dim"); await G(speak(p.prefix + `c${p.li}_${j}`, c, [p.text, a, a + c.length])); textEl.classList.remove("dim"); clearHi();
      CH.slice(a, a + c.length).forEach(e => e && e.classList.add("on"));
      const ck = chunkKeys(c, p.keys); await G(listen(ck, Math.max(6000, 2500 + norm(c).length * 500), new Set(), 0, k => litKey(p, ck[k]))); clearHi();
    }
  }
  textEl.classList.remove("dim", "listen"); clearHi(); listenOn(false);
  await G(praise(kind)); if (!starred.has(i)) { giveStar(kind); starred.add(i); } runTo(i + 1); await G(sleep(1600)); // ほめことば → ほし → ひと呼吸 おいて めくる
}
async function begin(n) {
  setBook(n); document.getElementById("start").style.display = "none"; micAlwaysOn(); audio();
  preloadPaint([...new Set([...(PAINTED[BOOK.id] || []), ...PAGES.map(p => PAINT_CFG[p.scene] && PAINT_CFG[p.scene].f).filter(Boolean), ...PAGES.flatMap(p => paint2Files(p.scene)), ...(BOOK.id === "momotaro" ? CUT_FILES : [])])]);
  Object.keys(SCRIPT.pony).forEach(loadAudio); PAGES.forEach((_, i) => loadAudio(PK(i, "m")));
  const from = Q.has("page") ? +Q.get("page") : 0;
  starred = new Set(); newAbort(); reading = true; curPage = from - 1; let i0 = from; // あいさつの あいだは「0ページめ の まえ」：ひだりへ はらうと 1ページめへ
  try { await G(speak(BOOK.intro, SCRIPT.pony[BOOK.intro])); }
  catch (e) { if (e !== NAV) throw e; i0 = navTo; await jumpPrep(i0); newAbort(); jumping = false; }
  for (let i = i0; i < PAGES.length;) {
    if (i + 1 < PAGES.length) loadAudio(PK(i + 1, "m")); loadAudio(PK(i, "s")); curPage = i;
    try { await readPage(i); i++; if (i < PAGES.length) { leaf = makeLeaf(1); pageSound(); } }
    catch (e) { if (e !== NAV) throw e; i = navTo; await jumpPrep(i); newAbort(); jumping = false; }
  }
  reading = false;
  // ゴール！
  RUN.walkT = 2; jump(RUN, .9); PONY.happyOn = true; fireworks(8); chime();
  await speak(BOOK.goal, SCRIPT.pony[BOOK.goal]);
  await sleep(1800); await openSky(); // ほしぞらで ごほうびを 見る
  document.getElementById("nextBtn").style.display = BOOKS.indexOf(BOOK) < BOOKS.length - 1 ? "" : "none";
  document.getElementById("again").style.display = "grid";
}
document.getElementById("menuBtn").addEventListener("click", () => { location.href = location.pathname; });
document.getElementById("nextBtn").addEventListener("click", () => { // つぎの おはなしへ（その まま はじめる）
  document.getElementById("again").style.display = "none"; skyEl.classList.remove("on"); document.getElementById("skyClose").style.display = "none";
  earned.length = 0; curScene = null; stamp.style.display = "none"; PONY.happyOn = false; begin(BOOKS.indexOf(BOOK) + 1); });
document.getElementById("againBtn").addEventListener("click", () => location.reload());
document.getElementById("homeBtn").addEventListener("click", e => { e.stopPropagation(); location.reload(); }); // よんでいる とちゅうでも ほんだなへ
document.getElementById("skyClose").addEventListener("click", () => location.reload());

/* ---------- しらべ用（?still=ページ&t=秒）：その ページまでの うごきを はやおくりして 絵を 止める ---------- */
async function still(n, tSec) {
  document.getElementById("start").style.display = "none";
  window.__TQ = []; window.setTimeout = (f, ms) => { window.__TQ.push({ t: simT + (ms || 0) / 1000, f }); return 0; }; // しらべ用：タイマーも はやおくりの じかんで うごかす
  const ff = async (pr, max) => { let done = false; pr.then(() => done = true); for (let k = 0; k < max * 60 && !done; k++) { stepWorld(1 / 60); if (k % 10 === 0) await null; } };
  setBook(BOOKS.indexOf(BOOK));
  let s0 = n; while (s0 > 0 && PAGES[s0 - 1].scene === PAGES[n].scene && !PAGES[s0].fresh) s0--;
  buildScene(PAGES[n].scene);
  for (let i = s0; i <= n; i++) {
    document.querySelectorAll(".thinkB").forEach(e => e.remove());
    const pr = ACTOF(i)(st);
    if (i < n) await ff(pr, 12); else { let k = 0; while (k < tSec * 60) { stepWorld(1 / 60); k++; if (k % 10 === 0) await null; } }
  }
  setText(PAGES[n].text); document.getElementById("pageNo").textContent = `${n + 1} / ${PAGES.length}`; runTo(n);
  window.__ready = true;
}
if (STILL == null) buildMenu();
if (STILL != null) { still(STILL, +(Q.get("t") || 3)); last = performance.now(); requestAnimationFrame(t => { last = t; (function loop(t2) { lipSync(); stepFw(.016); [PONY, RUN].forEach(c => { try { drawChar(c, .016, false); } catch (e) { } }); requestAnimationFrame(loop); })(t); }); }
else requestAnimationFrame(frame);
