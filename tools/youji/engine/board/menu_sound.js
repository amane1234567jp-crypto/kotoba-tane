/* ================= メニュー画面の BGM と 操作音（2026-12-04） =================
   ・メニュー（#startBox）が 出て いる あいだ、明るい マリンバ風の 曲（sfx_menubgm）を ループで ながす。
   ・メニューの ボタンを おすと、ひかえめな「ポン」。
   ・ステージが はじまって メニューが きえたら、すっと 小さく して とめる（ステージの 曲に まかせる）。
   ・ゴールの あと「メニューへ」で もどった ときは、ステージの 曲を とめて メニューの 曲に する。
   ・ウェブ版は さいしょの タッチで 音が 出はじめる（ブラウザの きまり）。アプリでは タッチ なしでも ながす。 */
(function () {
  const VOL = .42, SE_VOL = .09;
  const MS = { src: null, gain: null, starting: false };
  const shown = () => { const b = document.getElementById("startBox"); return !!(b && b.getClientRects().length) && !document.getElementById("pauseBox") && !document.getElementById("ktLoad") && !document.hidden; };
  const live = () => ctx && ctx.state !== "closed";
  async function start() {
    if (!live() || MS.src || MS.starting) return; MS.starting = true;
    try {
      const buf = await voiceBuf("sfx_menubgm"); if (!buf || !shown() || MS.src || !live()) return;
      // ゴールの あとなど、ステージの 曲が なって いたら とめる（つぎの ステージで また かかる）
      if (BGM.src) { try { BGM.src.stop(ctx.currentTime + .3); } catch (e) { } BGM.src = null; BGM.key = null; }
      const t = ctx.currentTime, g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(BGM.on ? VOL : 0, t + 1.2); g.connect(ctx.destination);
      const s = ctx.createBufferSource(); s.buffer = buf; s.loop = true; let off = 0;
      if (typeof MENU_BGM_LEN === "number" && buf.duration > MENU_BGM_LEN + .9) { s.loopStart = .5; s.loopEnd = .5 + MENU_BGM_LEN; off = .5; }
      s.connect(g); s.start(0, off); MS.src = s; MS.gain = g;
    } catch (e) { } finally { MS.starting = false; }
  }
  function stop() {
    if (!MS.src) return; const s = MS.src, g = MS.gain; MS.src = null; MS.gain = null;
    try { const t = ctx.currentTime; g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(0, t + .5); s.stop(t + .55); } catch (e) { try { s.stop(); } catch (x) { } }
  }
  // ひかえめな「ポン」（マリンバの ような 音を その場で つくる）
  function pon(f) {
    if (!live() || motion === 0) return;
    const t = ctx.currentTime + .005, g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(SE_VOL, t + .004); g.gain.exponentialRampToValueAtTime(.0005, t + .28); g.connect(ctx.destination);
    [[f, 1], [f * 4, .25]].forEach(([fr, v]) => { const o = ctx.createOscillator(), og = ctx.createGain(); o.type = "sine"; o.frequency.value = fr; og.gain.value = v; o.connect(og).connect(g); o.start(t); o.stop(t + .3); });
  }
  // アプリでは、マイクの 準備が すんでから 音の 出口を つくる（先に つくると 音が 小さく なる ことが ある）
  let appWait = 0;
  function appAutostart() {
    if (ctx || !window.KT_APP || !shown()) return;
    if (typeof MIC !== "undefined" && micTrying && appWait++ < 8) return;
    try { audio(); } catch (e) { }
  }
  setInterval(() => {
    if (shown()) { appAutostart(); if (live() && ctx.state === "running") start(); }
    else stop();
  }, 300);
  // メニューの ボタンを おした とき：さいしょの タッチなら 音の 出口を つくって 曲を はじめる。ボタンなら「ポン」
  document.addEventListener("pointerdown", ev => {
    const box = document.getElementById("startBox"); if (!box || !box.contains(ev.target)) return;
    try { audio(); } catch (e) { }
    // 2026-12-05：さいしょの タッチで、音の 出口（かくれた 再生）を タッチつきで やりなおす（タッチなしの 再開では 音が でない ことが ある iPhone の 予備の 対策）
    if (!MS.kicked && typeof ROUTE !== "undefined" && ROUTE.el) { MS.kicked = true; try { ROUTE.el.pause(); ROUTE.el.play().catch(() => { }); } catch (e) { } }
    const btn = ev.target.closest("button, [role=button], .m2gi, .mst"); if (btn && !btn.disabled) pon(btn.matches(".mbig, .mst, .m2gi") ? 784 : 659);
    setTimeout(start, 50);
  }, { capture: true, passive: true });
  document.addEventListener("visibilitychange", () => { if (document.hidden) stop(); });
})();
