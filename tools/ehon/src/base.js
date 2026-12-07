/* ---------- キャラの 部品（tools/game/rig/part_chars.js）が つかう 共通の 道具 ---------- */
const NS = "http://www.w3.org/2000/svg", INK = "#2B2A33";
let motion = (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) ? 0.35 : 1;
class Spring {
  constructor(v = 0, k = 170, d = 13) { this.v = v; this.t = v; this.vel = 0; this.k = k; this.d = d; }
  step(dt) { const f = -this.k * (this.v - this.t) - this.d * this.vel; this.vel += f * dt; this.v += this.vel * dt; return this.v; }
}
const el = (tag, attrs = {}, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; };
const lerp = (a, b, t) => a + (b - a) * t;
const mixHex = (a, b, t) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b); return "#" + A.map((v, i) => Math.round(lerp(v, B[i], t)).toString(16).padStart(2, "0")).join(""); };
const rot = (deg, x, y) => `rotate(${deg.toFixed(2)} ${x} ${y})`;
const defs = document.getElementById("defs");
const charLayer = document.getElementById("charLayer");
const showEar = () => { };

/* ---------- 音 ---------- */
let ctx = null, analyser = null, abuf = null, MUTE = false; /* MUTE：ページを とばす ときの はやおくり中は 音を 出さない */
function audio() {
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    analyser = ctx.createAnalyser(); analyser.fftSize = 1024; analyser.connect(ctx.destination); abuf = new Float32Array(analyser.fftSize);
  }
  if (ctx.state !== "running" && ctx.state !== "closed") { try { ctx.resume(); } catch (e) { } }
  return ctx;
}
/* ---------- 音の出口（iPhone・iPad の マナーモード対策：すごろくと おなじ やりかた） ----------
   1) navigator.audioSession で「この画面の音はマナーモードでも鳴らす」と端末に伝える
   2) 作った音を ぜんぶ audio要素（音声ファイルの再生あつかい）を とおして 鳴らす。だめなら ふつうの 出口に もどす
   3) マイクは 本を ひらいた ときに 1回だけ 入れて 開けたままに する（録音もできる再生）。
      iPhone は マイクを 入れ・切りする たびに 音の 出しかたを 切りかえ、そのたびに 声の 頭が 欠けたり 鳴りはじめが おくれたり する */
const ROUTE = { session: "なし", out: "ふつう" }, MIC = { stream: null }; let micTrying = null;
function setSession(t) { try { if (navigator.audioSession) { navigator.audioSession.type = t; ROUTE.session = t; } } catch (e) { ROUTE.session = "設定できず"; } }
const audioBase = audio;
audio = function () {
  const first = !ctx;
  if (first && !MIC.stream && !micTrying) setSession("playback");
  audioBase(); if (first) routeThroughMedia();
  return ctx;
};
function routeThroughMedia() {
  const real = ctx.destination, master = ctx.createGain(); master.connect(real);
  Object.defineProperty(ctx, "destination", { value: master, configurable: true }); // 以後の 音は すべて master を とおる
  analyser.disconnect(); analyser.connect(master);
  const back = why => { try { master.disconnect(); } catch (e) { } master.connect(real); ROUTE.out = "ふつう（" + why + "）"; };
  try {
    if (!ctx.createMediaStreamDestination) { back("未対応"); return; }
    const dest = ctx.createMediaStreamDestination(), a = document.createElement("audio");
    a.setAttribute("playsinline", ""); a.srcObject = dest.stream; a.style.display = "none"; document.body.appendChild(a); ROUTE.el = a;
    master.disconnect(); master.connect(dest); ROUTE.out = "音声ファイル経由";
    const p = a.play(); if (p && p.catch) p.catch(() => back("再生できず"));
    setTimeout(() => { if (a.paused && ROUTE.out === "音声ファイル経由") back("止まっていた"); }, 1500);
  } catch (e) { back("エラー"); }
}
function micAlwaysOn() { if (!micTrying && !MIC.stream) micTrying = micOpen().finally(() => { micTrying = null; }); return micTrying; }
async function micOpen() {
  if (MIC.stream || !(window.SpeechRecognition || window.webkitSpeechRecognition) || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return;
  try { setSession("play-and-record"); MIC.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true } }); }
  catch (e) { MIC.stream = null; setSession("playback"); }
  if (ROUTE.el && ROUTE.el.paused) { const p = ROUTE.el.play(); if (p && p.catch) p.catch(() => { }); } // 切りかえで とまって いたら また ならす
  if (ctx && ctx.state !== "running") { try { ctx.resume(); } catch (e) { } }
}
function blip(f0, f1, dur, type = "sine", vol = .12) {
  if (!ctx || motion === 0 || MUTE) return;
  const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur);
  o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + dur + .02);
}
function chime() {
  if (!ctx || MUTE) return;
  [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
    const t = ctx.currentTime + i * .09, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "triangle"; o.frequency.value = f;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.14, t + .01); g.gain.exponentialRampToValueAtTime(.001, t + .5);
    o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + .55);
  });
}
