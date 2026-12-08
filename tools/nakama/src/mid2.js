(function ieDots() { const p = el("pattern", { id: "ieDots", width: 60, height: 60, patternUnits: "userSpaceOnUse" }, defs); el("circle", { cx: 30, cy: 30, r: 5, fill: "#FFC8A8" }, p); })();
const sceneChars = el("g", {}, ss);
const listenRing = el("ellipse", { cx: 520, cy: 980, rx: 210, ry: 34, fill: "none", stroke: "#FF6F91", "stroke-width": 10, "stroke-dasharray": "22 16", opacity: 0 }, ss);
let S_HERO = null, S_ANI = null, PONY_C = null;
function listenOn(on) { listenRing.setAttribute("opacity", on ? 1 : 0); if (S_HERO) { S_HERO.listening = on; S_HERO.headRot.t = on ? -8 : 0; } }
const SC = { pyon: .8, chu: .62, doshin: 1.0, mii: .8, nobbo: .9, mama: .9, gaomama: .88, kamejii: .8, gao: .82, shima: .78,
  ojisan: .88, okusan: .88, tenin: .88, meebaa: .8, kon: .82, sobaya: .88, inukei: .88, wanko: .72, tora: .9, piyoko: .7, biba: .82 };
function openScene(heroKind, partner, place, rain) {
  sceneChars.innerHTML = ""; bgG.innerHTML = ""; (BG[place] || BG.machi)(rain);
  for (let i = CH.length - 1; i >= 0; i--) if (CH[i].inScene) CH.splice(i, 1);
  const r = scene.getBoundingClientRect(); const W = Math.min(1600, 1000 * (r.width || 1600) / (r.height || 1000)), x0 = 800 - W / 2, k = Math.max(.82, Math.min(1, W / 1600));
  S_HERO = makeIn(heroKind, sceneChars, x0 + W * .36, 970, SC[heroKind] * k); S_HERO.inScene = true; S_HERO.face = 1;
  PONY_C = makeIn("pony", sceneChars, x0 + W * .14, 980, .6 * k); PONY_C.inScene = true; PONY_C.face = 1;
  S_ANI = makeIn(partner, sceneChars, x0 + W * .76, 970, (SC[partner] || .8) * k); S_ANI.inScene = true; S_ANI.face = -1;
  listenRing.setAttribute("cx", x0 + W * .36); listenRing.setAttribute("rx", 210 * k);
  scene.classList.add("on");
}
function closeScene() { scene.classList.remove("on"); bubP.classList.remove("on"); bubA.classList.remove("on"); }
async function whisper(k, text) { // ぽにーが 耳打ちして 見本を いう
  PONY_C.dx.t = 110; PONY_C.armR.t = -150; PONY_C.lean.t = 8; S_HERO.headRot.t = -10;
  await sleep(250);
  await speak(PONY_C, k, text, { bub: bubP, whisper: true, keep: true });
  PONY_C.dx.t = 0; PONY_C.armR.t = 0; PONY_C.lean.t = 0; S_HERO.headRot.t = 0;
}
let goodN = 0, maneSaid = false;
async function praise() { const n = (goodN++ % 3) + 1; joy(S_HERO); chime(); bubP.classList.remove("on"); await speak(PONY_C, "p_good" + n, SCRIPT.pony["p_good" + n], { bub: bubP }); }
function chunkKeys(chunk, keys) { const g = keys.filter(v => v.some(w => norm(chunk).includes(norm(w)))); return g.length ? g : [[...norm(chunk)].slice(0, 2).join("")]; }
const playMove = (c, id) => { if (id === "think") { c.headRot.t = 12; c.armR.t = -120; later(900, () => { c.headRot.t = 0; c.armR.t = 0; }); } };
async function heroScene(s) { // まるシマが こたえる
  openScene(s.heroKind || "shima", s.who, s.place, s.rain); await sleep(700);
  wave(S_ANI); await speak(S_ANI, "a_" + s.id, s.ask, { bub: bubA, keep: true });
  if (!maneSaid) { maneSaid = true; await speak(PONY_C, "p_mane", SCRIPT.pony.p_mane, { bub: bubP }); }
  await whisper("m_" + s.vk, s.mihon);
  let r = await listen(s.keys);
  if (r !== "ok") {
    playMove(S_HERO, "think");
    if (r === "part") await speak(PONY_C, "p_close", SCRIPT.pony.p_close, { bub: bubP });
    await speak(PONY_C, "p_slow", SCRIPT.pony.p_slow, { bub: bubP });
    await whisper("s_" + s.vk, s.mihon);
    r = await listen(s.keys, 8000);
    if (r !== "ok") { // くぎって いう（言えなくても さきへ すすむ）
      playMove(S_HERO, "think");
      await speak(PONY_C, "p_kugiri", SCRIPT.pony.p_kugiri, { bub: bubP });
      for (let j = 0; j < s.chunks.length; j++) { await whisper(`c_${s.vk}_${j}`, s.chunks[j]); await listen(chunkKeys(s.chunks[j], s.keys), 5000); }
    }
  }
  bubA.classList.remove("on"); await praise();
  (SPECIAL[s.who] || joy)(S_ANI); await speak(S_ANI, "r_" + s.id, s.reply, { bub: bubA });
  await sleep(200); closeScene(); await sleep(450);
}
async function gaoScene(s) { // がおが こたえる（あいては がおの ママ など）
  const partner = s.gwho; openScene("gao", partner, s.place, s.rain); await sleep(700);
  wave(S_ANI); await speak(S_ANI, (s.hasG ? "ga_" : "a_") + s.id, s.gask, { bub: bubA, keep: true });
  S_HERO.headRot.t = -6; await speak(S_HERO, "g_" + s.vk, s.gans, { bub: bubP, hero: true }); S_HERO.headRot.t = 0;
  bubA.classList.remove("on");
  (SPECIAL[partner] || joy)(S_ANI); await speak(S_ANI, (partner !== s.who ? "gr_" : "r_") + s.id, s.reply, { bub: bubA });
  await sleep(200); closeScene(); await sleep(450);
}

/* ---------- メダルの うごき ---------- */
function medalPop(who, n) {
  const p = piece[who], g = el("g", {}, gFx); const x0 = p.x.v, y0 = p.y.v - 110;
  medalIcon(g, 0, 0, 1.1);
  const t = el("text", { x: 34, y: 20, "font-size": 48, "font-family": "Mochiy Pop One, sans-serif", fill: n > 0 ? "#FFFFFF" : "#7FC8F8", stroke: INK, "stroke-width": 8, "paint-order": "stroke" }, g); t.textContent = (n > 0 ? "+" : "−") + Math.abs(n);
  const t0 = performance.now();
  const step = now => { const k = Math.min(1, (now - t0) / 1300); g.setAttribute("transform", `translate(${x0} ${y0 - k * 70}) scale(${(k < .15 ? k / .15 : 1).toFixed(2)})`); g.setAttribute("opacity", k > .75 ? (1 - k) / .25 : 1); if (k < 1) requestAnimationFrame(step); else g.remove(); };
  requestAnimationFrame(step);
}
async function addMedals(who, n, voice = true) {
  P[who].medals = Math.max(0, P[who].medals + n); medalPop(who, n); showMedals(); rows[who].bump = 1;
  if (n > 0) { chime(); if (voice) await say("get" + Math.min(6, n)); }
  else { blip(500, 200, .3, "triangle", .1); if (voice) await say("lose1"); }
}

