/* ================= ぜんたいの メニュー（ほんだな） =================
   お話は どんどん ふえる。SCRIPT.books の じゅんに ほんだなへ ならべる（1だん 3さつ × 2だん、ふえたら ◀ ▶ で ページを めくる。スクロールは しない）。
   ほんの ひょうしは COVERS[id]（なければ ふつうの ひょうし）。よんだ ことが ある ほんには ★と よんだ かいすう。 */
const COVERS = {
  pooh(g) { // ぜんぺん：ふうせんで ふわふわ
    el("rect", { x: 0, y: 0, width: 400, height: 300, fill: "#CFE8F2" }, g); el("rect", { x: 0, y: 240, width: 400, height: 60, fill: "#8FBF6E" }, g);
    const p = makePooh(); g.appendChild(p.root); place2(p, 200, 270, .62, 1); p.setMud(1); p.sp.armR.t = -160; p.happy = 1; p.swing = 0;
    const b = el("g", {}, g); balloon(el("g", { transform: "scale(.6)" }, b), "#5B8DD6"); g.appendChild(p.root); place2(p, 200, 295, .55, 1);
    TICK_MENU.add(() => { p.y = 292 + Math.sin(now() * 1.5) * 6; const [x, y] = handPos(p, p.armR, -160); b.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`); });
  },
  pooh2(g) { // ちゅうへん：あなに つっかえる
    el("rect", { x: 0, y: 0, width: 400, height: 300, fill: "#CFE8F2" }, g); el("path", { d: "M0 300 Q60 80 200 70 Q340 80 400 300 Z", fill: "#9CCB78" }, g);
    el("ellipse", { cx: 200, cy: 200, rx: 70, ry: 62, fill: "#2B2018" }, g);
    const p = makePooh(); g.appendChild(p.root); place2(p, 200, 280, .62, 1); p.fat = 1.4; p.sp.armL.t = 130; p.sp.armR.t = -130;
    el("path", { d: "M110 300 L110 232 Q200 220 290 232 L290 300 Z", fill: "#9CCB78" }, g);
  },
  pooh3(g) { // こうへん：イーヨーの たんじょうび
    el("rect", { x: 0, y: 0, width: 400, height: 300, fill: "#FBF3DD" }, g); el("rect", { x: 0, y: 240, width: 400, height: 60, fill: "#A6CF7E" }, g);
    const e = makeEeyore(); g.appendChild(e.root); place2(e, 250, 285, .9, -1); e.happy = 1; e.lids.setAttribute("opacity", 0);
    honeyPot(el("g", { transform: "translate(120 285) scale(.9)" }, g), true); el("path", { d: "M-30 0 Q-10 -26 10 -8 Q30 -20 34 2 Q10 10 -30 0 Z", fill: "#E5404F", stroke: "#3B2E2A", "stroke-width": 3, transform: "translate(120 228)" }, g);
  },
  kintaro(g) { // ぜんぺん：きんたろうと くまの すもう
    el("rect", { x: 0, y: 0, width: 400, height: 300, fill: "#CFE8F2" }, g); el("rect", { x: 0, y: 220, width: 400, height: 80, fill: "#9CCB78" }, g);
    const k = makeKin(), b = makeKuma(); g.appendChild(b.root); g.appendChild(k.root); place2(b, 280, 290, .78, -1); place2(k, 120, 290, .9, 1); k.happy = 1; k.sp.armR.t = -150;
    masakari(el("g", { transform: `translate(${k.armL.hx} ${k.armL.hy}) rotate(20)` }, k.armL.hand));
  },
  kintaro3(g) { // こうへん：おおえやまの おにたいじ
    el("rect", { x: 0, y: 0, width: 400, height: 300, fill: "#6A5A88" }, g); el("path", { d: "M0 230 L80 120 L150 190 L240 90 L330 180 L400 120 L400 300 L0 300 Z", fill: "#3B3550" }, g);
    const o = makeOni("#D9453E"), s = makeSamurai(true); g.appendChild(o.root); g.appendChild(s.root); place2(o, 290, 292, .62, -1); place2(s, 120, 292, .72, 1); s.happy = 1; s.sp.armR.t = -150; o.sad(1);
  },
  kintaro2(g) { // ちゅうへん：さかたの きんとき
    el("rect", { x: 0, y: 0, width: 400, height: 300, fill: "#FBEFE6" }, g); castle(g, 300, 230, .35); el("rect", { x: 0, y: 230, width: 400, height: 70, fill: "#E9DCC0" }, g);
    const s = makeSamurai(true); g.appendChild(s.root); place2(s, 150, 292, .82, 1); s.happy = 1; s.sp.armR.t = -150;
  },
  urashima(g) { // ぜんぺん：かめに のって うみの なかへ
    el("rect", { x: 0, y: 0, width: 400, height: 300, fill: gradL("cvU1", [[0, "#3FA4CF"], [1, "#1E4E86"]]) }, g);
    [[60, 260, 120], [350, 270, 90]].forEach(([x, y, h]) => seaweed(g, x, y, h));
    const k = makeKame(), u = makeUra(); g.appendChild(k.root); ride(k, u); place2(k, 190, 270, .72, 1); k.swim = 1; u.happy = 1;
    TICK_MENU.add(() => { k.y = 270 + Math.sin(now() * 1.6) * 8; });
  },
  urashima2(g) { // こうへん：たまてばこ
    el("rect", { x: 0, y: 0, width: 400, height: 300, fill: "#F2D28A" }, g); el("rect", { x: 0, y: 230, width: 400, height: 70, fill: "#C9453E" }, g);
    const u = makeUra(), b = tamatebako(el("g", { transform: "translate(290 250) scale(1.1)" }, g)); g.appendChild(u.root); place2(u, 140, 290, .82, 1); u.sp.armR.t = -40;
    TICK_MENU.add(() => { b.open = .2 + Math.sin(now() * 2) * .15; });
  },
  momotaro(g) { // その1：かわを ながれる もも（描いた 背景）
    el("rect", { x: 0, y: 0, width: 400, height: 300, fill: "#CFE8F2" }, g);
    el("image", { href: "img/m1_kawa.jpg", x: -100, y: -50, width: 600, height: 375, preserveAspectRatio: "xMidYMid slice" }, g);
    const p = makePeach(); g.appendChild(p.root); p.x = 200; p.y = 196; p.s = .72; TICK_MENU.add(() => { p.bob = Math.sin(now() * 2.2) * 6; p.rot = Math.sin(now() * 1.6) * 4; p.update(now()); });
  },
  momotaro2(g) { // こうへん：ももたろう と おに
    el("rect", { x: 0, y: 0, width: 400, height: 300, fill: "#E9C9B0" }, g);
    el("rect", { x: 0, y: 230, width: 400, height: 70, fill: "#8A808C" }, g);
    const o = makeOni("#E3584A"), m = makeMomo(); g.appendChild(o.root); g.appendChild(m.root);
    place2(o, 290, 290, .78, -1); place2(m, 120, 290, .88, 1); m.happy = 1; m.sp.armR.t = -150;
  },
};
let TICK_MENU = new Set();
const SHELF_COLS = w => Math.max(3, Math.floor(w / 140));
function shelfMore() { /* 下に まだ 本が あるか */
  const sh = document.getElementById("shelf"), box = document.getElementById("shelfBox");
  box.classList.toggle("end", sh.scrollTop + sh.clientHeight >= sh.scrollHeight - 6);
  box.classList.toggle("top", sh.scrollTop <= 4);
}
function buildMenu() {
  const shelf = document.getElementById("shelf"), keep = shelf.scrollTop; shelf.innerHTML = ""; TICK = TICK_MENU = new Set();
  const cols = SHELF_COLS(shelf.clientWidth || innerWidth * .9);
  let row = null;
  BOOKS.forEach((B, i) => {
    if (i % cols === 0) { row = document.createElement("div"); row.className = "srow"; row.style.gridTemplateColumns = `repeat(${cols}, minmax(0, 1fr))`; shelf.appendChild(row); }
    const card = document.createElement("button"); card.className = "book";
    const sv2 = document.createElementNS(NS, "svg"); sv2.setAttribute("viewBox", "0 0 400 300"); sv2.setAttribute("preserveAspectRatio", "xMidYMid slice"); card.appendChild(sv2);
    const g = el("g", {}, sv2); (COVERS[B.id] || (gg => { el("rect", { x: 0, y: 0, width: 400, height: 300, fill: "#F2E3C4" }, gg); }))(g);
    const reads = (SKY.reads || {})[B.id] || 0;
    card.insertAdjacentHTML("beforeend", `<div class="bt"><span class="series">${B.series}</span>${B.part ? `<span class="part">${B.part}</span>` : ""}</div>` + (reads ? `<div class="read">★${reads}</div>` : ""));
    card.addEventListener("click", () => begin(i));
    row.appendChild(card);
  });
  document.getElementById("menuCount").textContent = BOOKS.length;
  shelf.scrollTop = keep; requestAnimationFrame(shelfMore);
}
document.getElementById("shelf").addEventListener("scroll", shelfMore, { passive: true });
document.getElementById("shelfMore").addEventListener("click", () => { const sh = document.getElementById("shelf"); sh.scrollBy({ top: sh.clientHeight * .8, behavior: "smooth" }); blip(700, 900, .1, "sine", .05); });
addEventListener("resize", () => { if (document.getElementById("start").style.display !== "none") buildMenu(); });

Object.assign(COVERS, { // ゼンダじょうの とりこ
  zenda1(g) { el("rect", { x: 0, y: 0, width: 400, height: 300, fill: "#BFE1EE" }, g); el("rect", { x: 0, y: 230, width: 400, height: 70, fill: "#8FBF6E" }, g); const a = makeRudolf("tabi"), b = makeKing("king"); g.appendChild(a.root); g.appendChild(b.root); place2(a, 130, 292, .72, 1); place2(b, 270, 292, .72, -1); a.sp.armR.t = -150; b.sp.armR.t = -150; el("path", { d: "M200 80 V290", stroke: "#FFFFFF", "stroke-width": 5, "stroke-dasharray": "10 10" }, g); },
  zenda2(g) { el("rect", { x: 0, y: 0, width: 400, height: 300, fill: "#B07A4E" }, g); el("rect", { x: 40, y: 30, width: 90, height: 80, fill: "#1E2850", stroke: EI, "stroke-width": 4 }, g); const k = makeKing("king"); g.appendChild(k.root); place2(k, 180, 300, .75, 1); k.sp.lean.t = 40; k.sp.eye.t = .1; el("rect", { x: 60, y: 220, width: 300, height: 80, fill: "#F2EDE0", stroke: EI, "stroke-width": 4 }, g); wineBottle(g, 300, 222, .8); zzz(g, 210, 110); },
  zenda3(g) { el("rect", { x: 0, y: 0, width: 400, height: 300, fill: "#E9DFCC" }, g); stainedWin(g, 70, 210, .5); stainedWin(g, 330, 210, .5); const r = rays(g, 200, 120, 14); r.op = .45; const a = makeRudolf("king"); g.appendChild(a.root); place2(a, 200, 300, .82, 1); a.crown(1); a.happy = 1; },
  zenda4(g) { el("rect", { x: 0, y: 0, width: 400, height: 300, fill: "#F2B88A" }, g); castleZenda(g, 210, 200, .3); el("ellipse", { cx: 210, cy: 205, rx: 130, ry: 16, fill: "#5D9CC4" }, g); el("rect", { x: 0, y: 220, width: 400, height: 80, fill: "#8FA86E" }, g); },
  zenda5(g) { el("rect", { x: 0, y: 0, width: 400, height: 300, fill: "#F2E6F0" }, g); chandelier(g, 200, 110); const a = makeRudolf("king"), f = makeFlavia(); g.appendChild(a.root); g.appendChild(f.root); place2(a, 150, 300, .75, 1); place2(f, 250, 300, .75, -1); a.crown(1); a.happy = 1; f.happy = 1; a.sp.armR.t = -70; f.sp.armL.t = 70; },
  zenda6(g) { el("rect", { x: 0, y: 0, width: 400, height: 300, fill: "#5A4A6E" }, g); letterProp(g, 200, 150, 2); },
  zenda7(g) { el("rect", { x: 0, y: 0, width: 400, height: 300, fill: "#141B3D" }, g); el("rect", { x: 120, y: 30, width: 300, height: 170, fill: "#5A5E78" }, g); el("rect", { x: 250, y: 80, width: 40, height: 40, fill: "#FFE08A" }, g); el("rect", { x: 0, y: 200, width: 400, height: 100, fill: "#2B3C66" }, g); const r = makeRudolf("night"); g.appendChild(r.root); place2(r, 160, 300, .55, 1); el("rect", { x: 0, y: 230, width: 400, height: 70, fill: "#2B3C66", opacity: .93 }, g); },
  zenda8(g) { el("rect", { x: 0, y: 0, width: 400, height: 300, fill: "#4A4A58" }, g); const k = makeKing("ragged"), r = makeRudolf("night"); g.appendChild(k.root); g.appendChild(r.root); place2(k, 150, 295, .75, 1); place2(r, 260, 295, .75, -1); k.happy = 1; k.sp.armR.t = -100; r.sp.armL.t = 100; },
  zenda9(g) { el("rect", { x: 0, y: 0, width: 400, height: 300, fill: "#4A4A58" }, g); const p = makeRupert(), r = makeRudolf("night"); g.appendChild(p.root); g.appendChild(r.root); place2(p, 120, 295, .72, 1); place2(r, 280, 295, .72, -1); [p, r].forEach(c => { c.sp.armR.t = -90; rapier(c.armR.hand, c.armR.hx, c.armR.hy, 0, .9); }); },
  zenda10(g) { el("rect", { x: 0, y: 0, width: 400, height: 300, fill: "#F2C4A8" }, g); el("rect", { x: 0, y: 230, width: 400, height: 70, fill: "#C9BCA2" }, g); rose(g, 200, 260, 2.2); },
});

Object.assign(COVERS, { // あたらしい 2さつ
  engine(g) { el("rect", { x: 0, y: 0, width: 400, height: 300, fill: "#9FD3EE" }, g); el("path", { d: "M-10 300 L-10 260 L410 90 L410 300 Z", fill: "#7FA86A", ...SK(4) }, g); const t = el("g", { transform: "translate(200 200) rotate(-22)" }, g); const e = makeEngine({ col: "#4E86C9" }); t.appendChild(e.root); e.s = .5; e.mood = "effort"; e.v = .5; },
  sekai1(g) { el("rect", { x: 0, y: 0, width: 400, height: 300, fill: "#5E3A2E" }, g); el("circle", { cx: 280, cy: 130, r: 80, fill: "#7EC4E8", ...SK(4) }, g); el("path", { d: "M230 90 Q260 70 290 100 Q300 140 260 150 Q240 130 230 90 Z M300 160 Q330 150 340 180 Q320 200 300 190 Z", fill: "#7FB86A", ...SK(3) }, g); const p = makeFogg(); g.appendChild(p.root); place2(p, 120, 300, .75, 1); p.sp.armR.t = -100; },
  sekai2(g) { el("rect", { x: 0, y: 0, width: 400, height: 300, fill: "#5A2A3A" }, g); const p = makePass("tengu"); g.appendChild(p.root); place2(p, 200, 300, .8, 1); tenguMask(p); p.sp.armL.t = 140; p.sp.armR.t = -140; },
  noppera(g) { el("rect", { x: 0, y: 0, width: 400, height: 300, fill: "#0E1430" }, g); el("circle", { cx: 320, cy: 60, r: 26, fill: "#FFF3B8" }, g); el("rect", { x: 0, y: 230, width: 400, height: 70, fill: "#2E2A26" }, g);
    const w = pup(g, makeHaha, 250, 300, .9, -1); noFace(w, -206); w.nf.v = 1; w.update(0); const m = pup(g, makeUra, 110, 300, .8, 1); m.sp.eye.v = 1.4; m.update(0); el("text", { x: 260, y: 70, "font-size": 40, "font-family": "Mochiy Pop One, sans-serif", fill: "#B8C8FF", "text-anchor": "middle" }, g).textContent = "つるり…"; },
  peter1(g) { el("rect", { x: 0, y: 0, width: 400, height: 300, fill: "#1E2A50" }, g); for (let i = 0; i < 30; i++) el("circle", { cx: (i * 53) % 400, cy: (i * 37) % 200, r: 2, fill: "#FFF8D8" }, g); el("path", { d: "M300 40 l6 14 l14 2 l-10 10 l3 14 l-13 -7 l-13 7 l3 -14 l-10 -10 l14 -2 Z", fill: "#FFF6C8" }, g);
    londonRoofs(g, 300); [[makePeter, 150, 210, .38], [makeWendy, 230, 250, .36]].forEach(([mk, x, y, sc]) => { const p = pup(g, mk, x, y, sc, 1); p.sp.lean.v = 24; p.update(0); }); },
  peter2(g) { el("rect", { x: 0, y: 0, width: 400, height: 300, fill: "#6E4E34" }, g); el("circle", { cx: 200, cy: 130, r: 90, fill: gradR("cvTk", [[0, "#FFF6B0", .9], [1, "#FFE27A", 0]]) }, g); el("circle", { cx: 200, cy: 130, r: 14, fill: "#FFFBE0", ...SK(3) }, g);
    const p = pup(g, makePeter, 120, 300, .55, 1); p.sp.armR.v = -160; p.sp.armL.v = 160; p.update(0); },
  peter3(g) { el("rect", { x: 0, y: 0, width: 400, height: 300, fill: "#E8A06A" }, g); el("rect", { x: 0, y: 200, width: 400, height: 100, fill: "#24405E" }, g); pirateShip(g, 200, 230, .28); const h = pup(g, makeHook, 320, 300, .5, -1); h.update(0); },
  hana1(g) { el("rect", { x: 0, y: 0, width: 400, height: 300, fill: "#AE927C" }, g); for (let i = 0; i < 40; i++) el("path", { d: "M0 -12 Q14 0 0 12 Q-14 0 0 -12 Z", fill: i % 2 ? "#4E7E3A" : "#5E9A4E", transform: `translate(${(i * 97) % 400} ${(i * 53) % 260}) rotate(${i * 37})` }, g);
    el("path", { d: "M150 300 V160 Q200 110 250 160 V300 Z", fill: "#6E4A2E", ...SK(5) }, g); rustyKey(g, 300, 220, .9); const r = robin(g, 90, 250, 1.1); },
  hana2(g) { el("rect", { x: 0, y: 0, width: 400, height: 300, fill: "#9A8676" }, g); el("rect", { x: 0, y: 200, width: 400, height: 100, fill: "#8A8A6A" }, g); [80, 160, 240, 320].forEach(x => sprout(g, x, 240, 1.3)); const m = pup(g, makeMary, 200, 300, .5, 1); m.update(0); },
  hana3(g) { el("rect", { x: 0, y: 0, width: 400, height: 300, fill: "#9FD8F0" }, g); el("rect", { x: 0, y: 180, width: 400, height: 120, fill: "#8CC266" }, g); for (let i = 0; i < 14; i++) rose(g, (i * 31) % 400, 190 + (i * 17) % 90, .8, ["#E5607A", "#FFFFFF", "#F2C64E"][i % 3]);
    [[makeMary, 120, .45], [makeColin, 200, .44], [makeDickon, 280, .45]].forEach(([mk, x, sc]) => { const p = pup(g, mk, x, 300, sc, 1); p.happy = 1; p.update(0); }); },
  sekai3(g) { el("rect", { x: 0, y: 0, width: 400, height: 300, fill: "#5E3A2E" }, g); const c = wallClock(g, 200, 120, .9); c.hh = 8; c.mm = 45; },
});
const cvBg = (g, n) => el("image", { href: `img/cv_${n}.jpg`, x: 0, y: 0, width: 400, height: 300, preserveAspectRatio: "xMidYMid slice" }, g);
const cvP = (g, mk, x, y, s, f = 1, fn) => { const p = pup(g, mk, x, y, s, f); if (fn) fn(p); p.update(0); return p; };
Object.assign(COVERS, { // 描いた 背景の ひょうし（2026-12-24）
  engine(g) { cvBg(g, "engine"); const t = el("g", { transform: "translate(200 220) rotate(-18)" }, g); el("path", { d: "M-320 200 V8 H320 V200 Z", fill: "#6E9A4E", ...SK(4) }, t); rails(t, -320, 320, 0); const e = makeEngine({ col: "#4E86C9" }); t.appendChild(e.root); e.s = .55; e.mood = "effort"; e.v = .5; e.update && e.update(0); },
  sekai1(g) { cvBg(g, "sekai1"); const s = el("g", { transform: "translate(265 190) scale(.42)" }, g); steamer(s, 0, 0, 1); cvP(g, makeFogg, 95, 320, .8, 1, p => { p.sp.armR.v = p.sp.armR.t = -100; }); },
  sekai2(g) { cvBg(g, "sekai2"); cvP(g, () => makePass("tengu"), 200, 300, .8, 1, p => { tenguMask(p); p.sp.armL.v = p.sp.armL.t = 140; p.sp.armR.v = p.sp.armR.t = -140; }); },
  sekai3(g) { cvBg(g, "sekai3"); cvP(g, makePass, 90, 310, .68, 1); cvP(g, makeFogg, 200, 310, .74, 1); cvP(g, makeAouda, 305, 310, .68, -1); },
  noppera(g) { cvBg(g, "noppera"); cvP(g, makeUra, 110, 300, .75, 1, p => { p.sp.eye.v = p.sp.eye.t = 1.4; }); const w = cvP(g, makeHaha, 260, 305, .9, -1, p => { noFace(p, -206); p.nf.v = 1; p.head.g.lastElementChild.setAttribute("opacity", 1); }); },
  peter1(g) { cvBg(g, "peter1"); [[makePeter, 235, 175, .42], [makeWendy, 150, 205, .38], [makeJohn, 80, 235, .34]].forEach(([mk, x, y, s]) => cvP(g, mk, x, y, s, 1, p => { p.sp.lean.v = p.sp.lean.t = 26; })); },
  peter2(g) { cvBg(g, "peter2"); el("circle", { cx: 265, cy: 110, r: 80, fill: gradR("cvTk2", [[0, "#FFF6B0", .95], [1, "#FFE27A", 0]]) }, g); el("circle", { cx: 265, cy: 110, r: 11, fill: "#FFFBE0", ...SK(3) }, g); cvP(g, makePeter, 150, 300, .62, 1, p => { p.sp.armR.v = p.sp.armR.t = -150; }); },
  peter3(g) { cvBg(g, "peter3"); pirateShip(g, 130, 215, .2); cvP(g, makeHook, 290, 310, .72, -1); },
  hana1(g) { cvBg(g, "hana1"); const k = el("g", { transform: "translate(30 -40) scale(.36)" }, g); gardenDoor(k, 860, 620).lift = .9; cvP(g, makeMary, 130, 300, .5, 1); robin(g, 330, 285, 1); },
  hana2(g) { cvBg(g, "hana2"); [70, 250, 330].forEach((x, i) => sprout(g, x, 262 + (i % 2) * 14, 1.2)); cvP(g, makeMary, 165, 300, .56, 1, p => { p.happy = 1; }); },
  hana3(g) { cvBg(g, "hana3"); [[makeMary, 110, .52], [makeColin, 200, .5], [makeDickon, 290, .52]].forEach(([mk, x, s]) => cvP(g, mk, x, 300, s, 1, p => { p.happy = 1; })); },
});
Object.assign(COVERS, { // ちていりょこう
  chitei1(g) { el("rect", { x: 0, y: 0, width: 400, height: 300, fill: "#C9A27A" }, g); const p = makeProf(); g.appendChild(p.root); place2(p, 140, 300, .8, 1); p.sp.armR.t = -80; parchment(g, 280, 150, 1.4); },
  chitei2(g) { el("rect", { x: 0, y: 0, width: 400, height: 300, fill: "#C9D9E6" }, g); volcano(g, 230, 240, .4, "#7A6E80", 1); el("rect", { x: 0, y: 230, width: 400, height: 70, fill: "#7E9A6A" }, g); const p = pony(g, 160, 295, .8); const r = makeHans("hansG"); p.appendChild(r.root); place2(r, -10, -100, .8, 1); r.sp.legL.t = -70; r.sp.legR.t = -60; },
  chitei3(g) { el("rect", { x: 0, y: 0, width: 400, height: 300, fill: "#3A302E" }, g); el("path", { d: "M200 0 V300", stroke: "#C9A060", "stroke-width": 6 }, g); const a = makeAxel("axelG"); g.appendChild(a.root); place2(a, 200, 280, .7, 1); a.sp.armL.t = 160; a.sp.armR.t = -160; glowAt(g, 200, 150, 140); },
  chitei4(g) { el("rect", { x: 0, y: 0, width: 400, height: 300, fill: "#4A3E3C" }, g); el("path", { d: "M400 120 Q250 110 140 220 L140 240 Q250 140 400 150 Z", fill: "#9AD3E6" }, g); const h = makeHans("hansG"); g.appendChild(h.root); place2(h, 300, 300, .75, 1); h.happy = 1; },
  chitei5(g) { el("rect", { x: 0, y: 0, width: 400, height: 300, fill: "#141018" }, g); glowAt(g, 200, 180, 160); const a = makeAxel("axelG"); g.appendChild(a.root); place2(a, 200, 300, .75, 1); a.sp.armL.t = 120; a.sp.armR.t = -120; },
  chitei6(g) { el("rect", { x: 0, y: 0, width: 400, height: 300, fill: "#E8E2C0" }, g); el("rect", { x: 0, y: 180, width: 400, height: 120, fill: "#3E6E8A" }, g); mushroom(g, 320, 260, .5); el("rect", { x: 0, y: 250, width: 400, height: 50, fill: "#C9B89C" }, g); const a = makeAxel("axelG"); g.appendChild(a.root); place2(a, 140, 295, .62, 1); a.sp.armR.t = -150; },
  chitei7(g) { el("rect", { x: 0, y: 0, width: 400, height: 300, fill: "#E8E2C0" }, g); el("rect", { x: 0, y: 190, width: 400, height: 110, fill: "#3E6E8A" }, g); const r = raft(el("g", { transform: "translate(200 250) scale(.5)" }, g)); },
  chitei8(g) { el("rect", { x: 0, y: 0, width: 400, height: 300, fill: "#C9D8C2" }, g); el("rect", { x: 0, y: 200, width: 400, height: 100, fill: "#3E6E8A" }, g); const pl = makePlesio(g); pl.setAttribute("transform", "translate(150 240) scale(.4)"); const ic = makeIchthyo(g); ic.setAttribute("transform", "translate(290 200) scale(-.35 .35)"); },
  chitei9(g) { el("rect", { x: 0, y: 0, width: 400, height: 300, fill: "#C9D8C2" }, g); el("rect", { x: 0, y: 220, width: 400, height: 80, fill: "#7E9A5A" }, g); mastodon(g, 230, 270, .6); },
  chitei10(g) { el("rect", { x: 0, y: 0, width: 400, height: 300, fill: "#9CC8E6" }, g); volcano(g, 200, 290, .5, "#7A6A66", 0); el("path", { d: "M200 80 Q170 30 200 0 Q230 30 200 80 Z", fill: "#E5655A" }, g); el("circle", { cx: 160, cy: 50, r: 10, fill: "#F2C64E" }, g); el("circle", { cx: 245, cy: 40, r: 8, fill: "#F2C64E" }, g); },
});
