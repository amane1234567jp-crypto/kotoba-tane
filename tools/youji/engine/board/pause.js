/* ================= iPad を とじた・ほかの アプリに うつった とき（2026-10-16） =================
   音を マナーモードでも ならすため「音楽の さいせい」あつかいに しているので、そのままだと とじても 音が ながれつづける。
   → 見えなく なったら 音（BGM・声・こうかおん）と マイクを とめる。もどったら つづきから。
   聞きとりの とちゅうで とじた ときは、もどってから その 問題を もう いちど 聞く。 */
const HIDE = { n: 0, sr: true, voices: new Set(), paused: [] };
{ const A = window.Audio; window.Audio = function (...a) { const x = new A(...a); HIDE.voices.add(x); x.addEventListener("ended", () => HIDE.voices.delete(x)); return x; }; window.Audio.prototype = A.prototype; }
function pauseAll() {
  if (HIDE.off) return; HIDE.off = true; HIDE.n++; HIDE.sr = srUsable;
  try { if (ctx && ctx.state === "running") ctx.suspend(); } catch (e) { }
  try { if (ROUTE.el) ROUTE.el.pause(); } catch (e) { }
  HIDE.paused = [...HIDE.voices].filter(a => !a.paused && !a.ended); HIDE.paused.forEach(a => { try { a.pause(); } catch (e) { } });
  try { if (typeof BGM !== "undefined" && BGM.el && !BGM.el.paused) { BGM.el.pause(); HIDE.bgmEl = true; } } catch (e) { }
}
/* 2026-11-01：⏸ボタンの ひとやすみでは、音の 出口（AudioContext・audio要素）は とめない。
   iPhone は マイクが ついた まま 出口を さいかいすると、通話の ような あつかいに なって 音が とても 小さく なる ことが あった。
   声・BGM だけ とめて（BGM は 音量 0）、出口は ながしっぱなしに する */
function pauseSoft() { if (HIDE.off) return; HIDE.off = true; HIDE.n++; HIDE.sr = srUsable; HIDE.soft = true;
  HIDE.paused = [...HIDE.voices].filter(a => !a.paused && !a.ended); HIDE.paused.forEach(a => { try { a.pause(); } catch (e) { } });
  try { if (BGM.gain && ctx) { HIDE.bgmV = BGM.gain.gain.value; BGM.gain.gain.setValueAtTime(0, ctx.currentTime); } } catch (e) { }
  try { if (typeof BGM !== "undefined" && BGM.el && !BGM.el.paused) { BGM.el.pause(); HIDE.bgmEl = true; } } catch (e) { } }
function resumeSoft() { if (!HIDE.off) return; HIDE.off = false; HIDE.soft = false;
  if (HIDE.sr && !srUsable) { srUsable = true; srStatus("idle"); }
  HIDE.paused.forEach(a => { try { a.play().catch(() => { }); } catch (e) { } }); HIDE.paused = [];
  try { if (BGM.gain && ctx && HIDE.bgmV != null) { BGM.gain.gain.setValueAtTime(HIDE.bgmV, ctx.currentTime); HIDE.bgmV = null; } } catch (e) { }
  try { if (HIDE.bgmEl) { BGM.el.play().catch(() => { }); HIDE.bgmEl = false; } } catch (e) { }
  try { if (ctx && ctx.state !== "running") ctx.resume(); } catch (e) { }
  // 2026-12-05：「再生中」と こたえて いても、タッチなしで 再開された ものは iPhone が 音を ださない（記録で 確認）→ かならず いったん とめて、この タッチで 再開しなおす
  try { if (ROUTE.el) { ROUTE.el.pause(); ROUTE.el.play().catch(() => { }); } } catch (e) { } }
function resumeAll() {
  if (HIDE.soft) return; // ひとやすみ中は「つづける」を おすまで そのまま
  if (!HIDE.off) return; HIDE.off = false;
  if (HIDE.sr && !srUsable) { srUsable = true; srStatus("idle"); } // とじた せいで とまった マイクは もとに もどす
  try { if (ctx && ctx.state !== "running") ctx.resume(); } catch (e) { }
  try { if (ROUTE.el) ROUTE.el.play().catch(() => { }); } catch (e) { }
  HIDE.paused.forEach(a => { try { a.play().catch(() => { }); } catch (e) { } }); HIDE.paused = [];
  try { if (HIDE.bgmEl) { BGM.el.play().catch(() => { }); HIDE.bgmEl = false; } } catch (e) { }
}
const whenShown = () => new Promise(r => { if (!HIDE.off) return r(); const t = setInterval(() => { if (!HIDE.off) { clearInterval(t); r(); } }, 200); });
/* 2026-12-04 あまねさん（案2）：ゲーム中に スリープ・ほかの アプリから もどったら「ひとやすみ」を だす。
   iPhone は タッチが ないと 音の 出口（マナーモード用の かくれた 再生）を 再開できず、無音の まま すすんで いた → 「つづける」の タッチで 音を もどす */
const inGame = () => typeof ctx !== "undefined" && !!ctx && !document.getElementById("startBox");
/* 2026-12-05 あまねさん（案B）：アプリで メニュー画面の ときに スリープ・ほかの アプリから もどると、タッチなしの 再開では iPhone が 音を ださない（無音だと こわれたと おもわれる）
   →「メニューに もどる」と おなじ ように、音の 出口を かたづけて メニューを よみなおす */
document.addEventListener("visibilitychange", () => { if (document.hidden) { pauseAll(); return; }
  if (window.KT_APP && typeof ctx !== "undefined" && ctx && document.getElementById("startBox") && !document.getElementById("pauseBox")) {
    try { localStorage.setItem("kotoba-tane-skipresume", "1"); } catch (e) { } audioTeardown().then(() => location.reload()); return; }
  if (HIDE.off && !HIDE.soft && inGame() && typeof window.showPauseBox === "function") { HIDE.soft = true; HIDE.fromHide = true; window.showPauseBox(); }
  // 2026-12-05：「ひとやすみ」が でて いる あいだに スリープ・きりかえが あった ときも、「つづける」で よみなおす（その場の 再開だと 音が 小さく なる ことが あった）
  else if (document.getElementById("pauseBox") && inGame()) HIDE.fromHide = true;
  else resumeAll(); });
/* 2026-10-31：iPhone を スリープ → もどすと 音が きえて いた（課題が でるまで もどらない）。
   iOS は スリープで AudioContext が "interrupted" に なり、さいせいの 再開には タッチが いる ことが ある。
   → もどった とき・フォーカス・タッチの たびに、とまって いたら もう いちど ならす。1びょう ごとにも みる */
function audioKick() { if (document.hidden || HIDE.off) return;
  try { if (ctx && ctx.state !== "running" && ctx.state !== "closed") ctx.resume().catch(() => { }); } catch (e) { }
  try { if (ROUTE.el && ROUTE.el.paused) ROUTE.el.play().catch(() => { }); } catch (e) { }
 }
["pointerdown", "touchend", "keydown"].forEach(ev => document.addEventListener(ev, audioKick, { capture: true, passive: true }));
window.addEventListener("focus", () => setTimeout(audioKick, 100));
document.addEventListener("visibilitychange", () => { if (!document.hidden) { setTimeout(audioKick, 300); setTimeout(audioKick, 1200); } });
setInterval(audioKick, 1000);
window.addEventListener("pagehide", pauseAll); window.addEventListener("pageshow", () => { if (!document.hidden) resumeAll(); });
// 聞きとりの とちゅうで とじたら、もどってから もう いちど
{ const ls = listen; listen = async function (groups, ms) {
    for (;;) { await whenShown(); const n = HIDE.n; const r = await ls(groups, ms); if (HIDE.n === n && !HIDE.off) return r; } }; }
{ const hr = hear; hear = function (onText, ms) {
    const h = hr(onText, ms), n = HIDE.n; const onHide = () => { if (document.hidden) h.stop(); };
    document.addEventListener("visibilitychange", onHide); h.done.then(() => document.removeEventListener("visibilitychange", onHide));
    return h; }; }
// カードを こえで えらぶ（だいぼうけん）も 同じ
{ const sc = sayChoice; sayChoice = async function (...a) {
    for (;;) { await whenShown(); const n = HIDE.n; const r = await sc(...a); if (HIDE.n === n && !HIDE.off) return r; } }; }

/* ================= ゴールの あとは はでで ハッピーな 曲に きりかえる（2026-10-17） ================= */
{ const en = ending; ending = async function (...a) { stageBgm("goal"); return en(...a); }; }
{ const em = endingMulti; endingMulti = async function (...a) { stageBgm("goal"); return em(...a); }; }

/* ================= とちゅうで やめる ボタン（2026-10-17） =================
   ゲーム中は 左上に「⏸」。おすと「つづける」「メニューに もどる」。もどる ときは セーブしない（ページを よみなおす）。 */
(function () {
  const st = document.getElementById("stage"); if (!st) return;
  const css = document.createElement("style");
  css.textContent = `#pauseBtn{position:absolute;left:1.2%;top:1.6%;z-index:30;width:clamp(40px,5vw,60px);height:clamp(40px,5vw,60px);border-radius:50%;border:4px solid #2B2A33;background:#FFFFFFE6;font-size:clamp(18px,2.4vw,28px);line-height:1;cursor:pointer;box-shadow:0 4px 0 #2B2A3355}
#pauseBox{position:absolute;inset:0;z-index:40;background:#2B2A3399;display:flex;align-items:center;justify-content:center}
#pauseBox .pcard{background:#FFF8E8;border:6px solid #2B2A33;border-radius:32px;padding:4% 6%;display:flex;flex-direction:column;gap:18px;align-items:center}
#pauseBox .pcard b{font-size:clamp(20px,3vw,34px)}#pauseBox button{font-size:clamp(18px,2.6vw,30px);padding:10px 40px;border-radius:999px;border:5px solid #2B2A33;cursor:pointer}`;
  document.head.appendChild(css);
  const b = document.createElement("button"); b.id = "pauseBtn"; b.type = "button"; b.textContent = "⏸"; b.setAttribute("aria-label", "とめる"); st.appendChild(b);
  setInterval(() => { b.style.display = document.getElementById("startBox") || document.getElementById("pauseBox") ? "none" : ""; }, 400);
  b.onclick = () => { if (document.getElementById("pauseBox")) return; pauseSoft(); window.showPauseBox(); };
  window.showPauseBox = () => {
    if (document.getElementById("pauseBox")) return;
    const box = document.createElement("div"); box.id = "pauseBox";
    box.innerHTML = '<div class="pcard"><b>ひとやすみ</b><button type="button" class="pgo" style="background:#7BD389">つづける</button><button type="button" class="pmenu" style="background:#FFD25E">メニューに もどる</button></div>';
    st.appendChild(box);
    box.querySelector(".pgo").onclick = () => {
      // 2026-12-05 あまねさん（案1）：アプリで スリープ・ほかの アプリから もどった ときは、ページを よみなおして 自動で つづきから（iPhone の 音を 確実に もどす）
      const fromHide = HIDE.fromHide; HIDE.fromHide = false;
      if (fromHide && window.KT_APP && MODE !== "multi") { try { snapshot(); } catch (e) { } } // まだ セーブが ない（1マスめ）ときも いまの 場所から つづけられる ように
      if (fromHide && window.KT_APP && MODE !== "multi" && SAVE.play && SAVE.play.stage === curStage) {
        const ld = ktLoadScreen(0); ld.to(35); try { localStorage.setItem(KT_AR, "1"); } catch (e) { }
        audioTeardown().then(() => { ld.to(45); setTimeout(() => location.reload(), 120); }); return; }
      box.remove(); resumeSoft(); };
    // 2026-12-06 あまねさん（案2）：自分で「メニューに もどる」を えらんだ ときは とちゅうの きろくを けす（つぎは はじめから）。
    //   アプリが きゅうに とじた・スリープの ときは のこるので、つづきから あそべる
    box.querySelector(".pmenu").onclick = () => { try { localStorage.setItem("kotoba-tane-skipresume", "1"); } catch (e) { } try { if (SAVE.play) { SAVE.play = null; saveNow(); } } catch (e) { } audioTeardown().then(() => location.reload()); };
  };
})();

/* 2026-11-02：メニューに もどる（ページを よみなおす）まえの 後かたづけ。
   iPad・iPhone は、マイクと 音を うごかした まま よみなおすと、つぎの ページの 音が「うごいて いる」ままで 鳴らない ことが ある。
   → マイクを とめ、音の 出口を とじ、マナーモードの 設定を もとに もどしてから よみなおす */
async function audioTeardown() {
  try { if (typeof MIC !== "undefined" && MIC.stream) { MIC.stream.getTracks().forEach(t => t.stop()); MIC.stream = null; } } catch (e) { }
  try { if (typeof BGM !== "undefined" && BGM.src) BGM.src.stop(); } catch (e) { }
  try { if (ROUTE.el) { ROUTE.el.pause(); ROUTE.el.srcObject = null; ROUTE.el.remove(); ROUTE.el = null; } } catch (e) { }
  try { if (navigator.audioSession) navigator.audioSession.type = "auto"; } catch (e) { }
  try { if (window.KT_APP && window.KT_APP.audioReset) window.KT_APP.audioReset(); } catch (e) { }
  try { if (ctx && ctx.state !== "closed") await Promise.race([ctx.close(), new Promise(r => setTimeout(r, 800))]); } catch (e) { }
  await new Promise(r => setTimeout(r, 150)); }
/* ================= れんだ しても 音が つぶれない ように（2026-10-17） =================
   こうかおんを みじかい あいだに たくさん ならすと、音が われたり 小さく なったり する。
   → 0.15びょうに 6つまで。さいごに リミッター（コンプレッサー）を はさむ。 */
{ const RL = []; const allow = () => { const t = performance.now(); while (RL.length && t - RL[0] > 150) RL.shift(); if (RL.length >= 6) return false; RL.push(t); return true; };
  const b0 = blip; blip = function (...a) { if (!allow()) return; return b0(...a); };
  if (typeof noise === "function") { const n0 = noise; noise = function (...a) { if (!allow()) return; return n0(...a); }; } }
{ const au = audio; audio = function () { const first = !ctx; const r = au(); if (first && ctx && !ctx.__lim) { try { const d = ctx.destination, c = ctx.createDynamicsCompressor(); c.threshold.value = -10; c.knee.value = 8; c.ratio.value = 6; c.attack.value = .003; c.release.value = .2; c.connect(d);
      Object.defineProperty(ctx, "destination", { value: c, configurable: true }); ctx.__lim = c; } catch (e) { } } return r; }; }

/* ================= スリープから もどった あとの 自動の つづきから（2026-12-05 あまねさん 案1） =================
   「つづける」で ページを よみなおし、さいごの セーブ（1マス ごと）から 自動で はじめる。
   待つ あいだは ロード画面（のこりが わかる バー）を だす。前の ページで 0→45%、この ページで 45→100%。 */
const KT_AR = "kotoba-tane-autoresume";
function ktLoadScreen(p0) {
  let el = document.getElementById("ktLoad");
  if (!el) {
    const css = document.createElement("style");
    css.textContent = `#ktLoad{position:fixed;inset:0;z-index:9999;background:#FFF8E8;display:flex;align-items:center;justify-content:center}
#ktLoad .kl-c{display:flex;flex-direction:column;align-items:center;gap:2.4vh;width:min(70vw,640px)}
#ktLoad .kl-seed{font-size:clamp(48px,9vh,96px);animation:klhop .9s ease-in-out infinite}
#ktLoad .kl-t{font-size:clamp(22px,4vh,40px);font-weight:900;color:#2B2A33;letter-spacing:.1em}
#ktLoad .kl-bar{width:100%;height:clamp(20px,3.6vh,34px);border:5px solid #2B2A33;border-radius:999px;background:#fff;overflow:hidden}
#ktLoad .kl-bar i{display:block;height:100%;width:0;border-radius:999px;background:repeating-linear-gradient(-45deg,#7BD389 0 18px,#5CC072 18px 36px);background-size:51px 100%;animation:klrun 1s linear infinite}
@keyframes klhop{0%,100%{transform:translateY(0)}50%{transform:translateY(-12%)}}@keyframes klrun{to{background-position:51px 0}}`;
    document.head.appendChild(css);
    el = document.createElement("div"); el.id = "ktLoad";
    el.innerHTML = '<div class="kl-c"><div class="kl-seed">🌱</div><div class="kl-t">じゅんび ちゅう…</div><div class="kl-bar"><i></i></div></div>';
    document.body.appendChild(el);
  }
  const bar = el.querySelector(".kl-bar i"); let cur = p0, tgt = p0;
  const tick = () => { cur += (tgt - cur) * .12; if (tgt - cur < .3) cur = tgt; bar.style.width = cur + "%"; if (el.isConnected) requestAnimationFrame(tick); };
  tick();
  return { to(v) { tgt = Math.max(tgt, v); }, done() { tgt = 100; setTimeout(() => el.remove(), 500); } };
}
(function () {
  let ar = false; try { ar = localStorage.getItem(KT_AR) === "1"; localStorage.removeItem(KT_AR); } catch (e) { }
  if (!ar || !SAVE.play) return;
  const ld = ktLoadScreen(45); ld.to(60); let n = 0;
  const t = setInterval(() => { n++;
    const box = document.getElementById("startBox");
    if (!box && n < 100) return; clearInterval(t);
    if (!box || !SAVE.play) { ld.done(); return; }
    ld.to(75); boot(); box.remove(); newGame({ resume: true });
    let m = 0; const w = setInterval(() => { m++; ld.to(Math.min(95, 75 + m * 2));
      if ((m > 3 && !document.querySelector(".start.loading")) || m > 150) { clearInterval(w); ld.done(); } }, 100);
  }, 100);
})();

/* ================= ゲームの 中の たしかめ画面（2026-12-05 あまねさん） =================
   iPhone の 標準の 確認ダイアログ（confirm）は ゲームを とめ、とじた あとに「画面に もどった」しらせが くる →
   スリープ対策が はんのうして、メニューの よみなおしや「ひとやすみ」が でて いた。ゲームの 中の 画面に おきかえる */
function ktConfirm(msg, yes = "はい", no = "いいえ") {
  return new Promise(res => {
    if (!document.getElementById("ktAskCss")) { const c = document.createElement("style"); c.id = "ktAskCss";
      c.textContent = `#ktAsk{position:fixed;inset:0;z-index:10000;background:#2B2A3399;display:flex;align-items:center;justify-content:center}
#ktAsk .kcard{background:#FFF8E8;border:6px solid #2B2A33;border-radius:32px;padding:4% 6%;display:flex;flex-direction:column;gap:22px;align-items:center;max-width:80vw}
#ktAsk .kmsg{font-size:clamp(18px,2.8vw,32px);font-weight:900;color:#2B2A33;text-align:center;line-height:1.5}
#ktAsk .krow{display:flex;gap:24px}#ktAsk button{font-size:clamp(18px,2.6vw,30px);padding:10px 40px;border-radius:999px;border:5px solid #2B2A33;cursor:pointer;font-weight:900}`;
      document.head.appendChild(c); }
    const box = document.createElement("div"); box.id = "ktAsk";
    box.innerHTML = '<div class="kcard"><div class="kmsg"></div><div class="krow"><button type="button" class="kyes" style="background:#FF9A8A"></button><button type="button" class="kno" style="background:#7BD389"></button></div></div>';
    box.querySelector(".kmsg").textContent = msg; box.querySelector(".kyes").textContent = yes; box.querySelector(".kno").textContent = no;
    const end = v => { box.remove(); res(v); };
    box.querySelector(".kyes").onclick = () => end(true); box.querySelector(".kno").onclick = () => end(false);
    document.body.appendChild(box);
  });
}
