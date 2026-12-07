/* ================= 描いた 背景の わりあて（場面名 → 絵と くうきの うごき） =================
   f：ehon/img の 絵 / fx：clouds・smoke・beams・glints・grass・motes・leaves・tint・wash・vig / post：つくった あとの 手なおし */
const GRASS = ["#6FA34A", "#86B85A", "#9CC86A"], GRASS_N = ["#2F5A44", "#3B6A50", "#4A7A5C"], GRASS_EVE = ["#8FA84A", "#A7B85A", "#C2B862"];
const FX_SATO = { clouds: [[150, 150, 1.2, 9], [1000, 110, 1, 6], [1500, 210, .8, 12]], smoke: [1214, 268], beams: [240, -60, [[1.05, .05, 1300], [1.25, .04, 1300], [.85, .035, 1200]], "#FFF8D8", .2],
  grass: [[-40, 380, 965, 26, GRASS], [1180, 1660, 970, 30, GRASS]], motes: [22, [0, 300, 1600, 700]] };
const FX_IE = { beams: [800, 300, [[1.45, .12, 900], [1.7, .09, 900], [1.2, .08, 900]], "#FFF2C4", .28], motes: [26, [560, 260, 520, 700], "#FFF6D6", [2, 4.5]], tint: TINT_ROOM, vig: ["#2A1A0E", .4] };
Object.assign(PAINT_CFG, {
  sato2: { f: "m1_sato.jpg", fx: FX_SATO },
  kaeri: { f: "m1_sato.jpg", fx: { ...FX_SATO, beams: null } },
  yoru: { f: "m2_yoru.jpg", fx: { motes: [18, [0, 500, 1600, 500], "#E9F59A", [2, 4]], grass: [[-40, 400, 975, 24, GRASS_N], [1200, 1660, 980, 24, GRASS_N]], tint: "0.78 0 0 0 0  0 .84 0 0 .01  0 0 1.05 0 .04  0 0 0 1 0", vig: ["#0A1030", .45] } },
  ie2: { f: "m1_ie.jpg", fx: FX_IE },
  michi2: { f: "m2_michi.jpg", fx: { clouds: [[300, 120, 1, 8], [1100, 170, .8, 11]], leaves: 8, grass: [[-40, 1660, 1040, 50, GRASS]], motes: [14, [0, 300, 1600, 600]] } },
  umi: { f: "m2_umi.jpg", fx: { clouds: [[200, 160, .9, 14], [900, 120, .8, 10]], glints: [-40, 1660, 690, 980, 34], vig: ["#1A3A5A", .3] },
    post: g => { const w = [...g.children].filter(n => n.tagName === "path").pop(); if (w) { w.setAttribute("stroke", "none"); w.setAttribute("fill", "#3D7FB4"); w.setAttribute("opacity", ".9"); } } },
  shima: { f: "m2_shima.jpg", hideG: true, fx: { motes: [16, [0, 200, 1600, 800], "#FFB27A", [2, 4]], tint: "1 0 0 0 0  0 .92 0 0 0  0 0 .96 0 .02  0 0 0 1 0", vig: ["#2A1030", .42] } },
});
const FX_SEA = { motes: [26, [0, 100, 1600, 900], "#E6F7FF", [2, 6]], vig: ["#06203F", .4], tint: "0.88 0 0 0 0  0 .97 0 0 .02  0 0 1.05 0 .05  0 0 0 1 0" };
const FX_BEACH = { clouds: [[250, 120, .9, 9], [1000, 160, .8, 12]], glints: [-40, 1660, 540, 700, 26], grass: [], motes: [10, [0, 300, 1600, 500], "#FFFFFF", [2, 3]] };
Object.assign(PAINT_CFG, {
  hamabe: { f: "u_hamabe.jpg", fx: FX_BEACH },
  umiA: { f: "u_umi.jpg", fx: FX_SEA }, umiB: { f: "u_umi.jpg", fx: FX_SEA },
  ryugu: { f: "u_ryugu.jpg", fx: FX_SEA },
  hiroma: { f: "u_hiroma.jpg", fx: { motes: [18, [100, 100, 1400, 700], "#FFE9A8", [2, 5]], tint: TINT_ROOM, vig: ["#4A1010", .35] } },
  mura2: { f: "u_mura.jpg", fx: { ...FX_BEACH, glints: [-40, 1660, 440, 620, 20] } },
});
const FX_MT = { clouds: [[260, 120, 1, 8], [1150, 170, .8, 11]], grass: [[-40, 420, 975, 26, GRASS], [1180, 1660, 980, 26, GRASS]], motes: [16, [0, 300, 1600, 600]], leaves: 5 };
const FX_MIYAKO = { petals: 16, motes: [10, [0, 300, 1600, 500], "#FFFFFF", [2, 3]] };
const FX_ONI = { motes: [18, [0, 200, 1600, 800], "#FFB27A", [2, 4]], tint: "1 0 0 0 0  0 .9 0 0 0  0 0 1 0 .03  0 0 0 1 0", vig: ["#1E1030", .45] };
Object.assign(PAINT_CFG, {
  yamaie: { f: "k_yamaie.jpg", fx: FX_MT },
  harappa: { f: "k_harappa.jpg", fx: FX_MT },
  tani: { f: "k_tani.jpg", tex: ["bush"], fx: { ...FX_MT, grass: [[-40, 560, 985, 24, GRASS], [1120, 1660, 990, 22, GRASS]], glints: [720, 990, 880, 1060, 10] } },
  miyako: { f: "k_miyako.jpg", fx: FX_MIYAKO }, miyako2: { f: "k_miyako.jpg", fx: FX_MIYAKO },
  oeyama: { f: "k_oeyama.jpg", fx: FX_ONI },
  noboru: { f: "k_noboru.jpg", fx: { motes: [14, [0, 300, 1600, 600], "#FFE7B0", [2, 4]], tint: TINT_EVE, wash: ["#FF9A4A", .06], vig: ["#5A2A10", .35] } },
  yakata: { f: "k_yakata.jpg", fx: { ...FX_ONI, motes: [14, [100, 100, 1400, 600], "#FFB08A", [2, 4]], tint: "1 .05 0 0 .02  0 .86 0 0 0  0 0 .84 0 0  0 0 0 1 0", vig: ["#2A0A0A", .45] } },
});
const FX_WOOD = { clouds: [[260, 110, 1, 7], [1100, 150, .8, 10]], leaves: 6, grass: [[-40, 400, 990, 22, ["#7FA85A", "#94B868", "#A9C77A"]], [1200, 1660, 995, 22, ["#7FA85A", "#94B868", "#A9C77A"]]], motes: [16, [0, 300, 1600, 600], "#FFF8D8", [2, 4]], vig: ["#3B3A1A", .25] };
Object.assign(PAINT_CFG, {
  mori: { f: "p_mori.jpg", fx: FX_WOOD },
  taiki: { f: "p_taiki.jpg", tex: ["bigTree", "gorse"], keepIf: n => n.tagName === "ellipse" && n.getAttribute("fill") === "#7A5A3E", fx: FX_WOOD },
  oka: { f: "p_oka.jpg", kb: { z1: 1 }, hideH: [...HIDE_H, "rabbitHill"], keepIf: n => /^M640 (900|826)|^M-100 900 L1700/.test(n.getAttribute("d") || ""), fx: { ...FX_WOOD, grass: [[-40, 380, 1000, 20, ["#7FA85A", "#94B868", "#A9C77A"]], [1220, 1660, 1000, 20, ["#7FA85A", "#94B868", "#A9C77A"]]] },
    post: g => [...g.children].forEach(n => { const d = n.getAttribute && n.getAttribute("d") || ""; if (/^M640 826 Q/.test(d)) n.setAttribute("display", "none"); else if (/^M640 900|^M-100 900 L1700/.test(d)) { n.setAttribute("fill", paintPattern("p_oka.jpg")); n.setAttribute("stroke", "none"); } }) },
  usagiie: { f: "p_usagiie.jpg", keepIf: n => n.tagName === "rect" && ["#B5733C", "#8B5E34"].includes(n.getAttribute("fill")), fx: { motes: [18, [300, 150, 1000, 650], "#FFF1D0", [2, 4]], tint: TINT_ROOM, vig: ["#2A1A0E", .38] } },
  kawabe: { f: "p_kawabe.jpg", tex: ["thistle"], fx: { ...FX_WOOD, glints: [-40, 1660, 640, 770, 22] } },
  michi3: { f: "p_michi3.jpg", tex: ["rock"], fx: FX_WOOD },
});
/* ---- ゼンダじょうの とりこ ---- */
const texWrap = (R, n) => { const w = el("g", { filter: paperTex() }); R.after().after(w); w.appendChild(n); return w; };
const FX_EU = { clouds: [[300, 110, .9, 7], [1200, 160, .8, 10]], motes: [12, [0, 300, 1600, 600], "#FFFBE6", [2, 4]] };
const FX_IN = { motes: [16, [200, 150, 1200, 650], "#FFF1D0", [2, 4]], tint: TINT_ROOM, vig: ["#2A1A0E", .35] };
const FX_NIGHT = { motes: [10, [0, 200, 1600, 700], "#DDE6FF", [1.5, 3]], tint: "0.8 0 0 0 0  0 .85 0 0 .01  0 0 1.05 0 .04  0 0 0 1 0", vig: ["#060A24", .5] };
const ZBOX = { box: [-62, -122, 2099, 1312], z1: 1.02, cx: 1000, cy: 760 };
const rescueBridge = R => { const br = [...R.hid.children].find(n => n.tagName === "g" && n.firstElementChild && (n.firstElementChild.getAttribute("d") || "").startsWith("M-70 0 L70 0 L100 130")); if (br) texWrap(R, br); };
Object.assign(PAINT_CFG, {
  eikoku: { f: "z_eikoku.jpg", fx: { ...FX_EU, clouds: null } },
  kisha: { f: "z_kisha.jpg", fx: { ...FX_EU, grass: [[-40, 1660, 1010, 50, GRASS]] } },
  rmori: { f: "z_rmori.jpg", fx: { ...FX_EU, leaves: 6 } }, michi4: { f: "z_rmori.jpg", fx: { ...FX_EU, leaves: 6 } },
  lodge: { f: "z_lodge.jpg", tex: ["lodgeTable"], fx: FX_IN,
    rescue: R => { if (!R.st.day) return; const ni = el("image", { href: PAINT_DIR + "z_lodgeN.jpg", x: -48, y: -30, width: 1696, height: 1060, preserveAspectRatio: "xMidYMid slice" }, R.bgw);
      TICK.add(() => ni.setAttribute("opacity", (1 - (+R.st.day.getAttribute("opacity") || 0)).toFixed(3))); } },
  machi: { f: "z_machi.jpg", fx: { ...FX_EU, petals: 10 } },
  seido: { f: "z_seido.jpg", fx: { ...FX_IN, beams: [800, 100, [[1.4, .08, 1000], [1.75, .07, 1000]], "#FFF4D8", .25] } },
  ouma: { f: "z_ouma.jpg", fx: FX_IN }, oumaK: { f: "z_ouma.jpg", fx: FX_IN },
  butokai: { f: "z_butokai.jpg", fx: { ...FX_IN, motes: [26, [0, 50, 1600, 700], "#FFF4C0", [2, 5]] } },
  zenda: { f: "z_zenda.jpg", kb: ZBOX, rescue: rescueBridge, fx: { ...FX_EU, grass: [[-40, 1660, 1030, 50, GRASS]], glints: [-40, 1660, 780, 860, 18] } },
  zendaAsa: { f: "z_zenda.jpg", kb: ZBOX, rescue: rescueBridge, fx: { ...FX_EU, grass: [[-40, 1660, 1030, 50, GRASS]], glints: [-40, 1660, 780, 860, 18], wash: ["#FFE7B0", .08] } },
  zendaTooku: { f: "z_tooku.jpg", fx: { motes: [12, [0, 300, 1600, 600], "#FFE7B0", [2, 4]], tint: TINT_EVE, vig: ["#5A2A10", .3] } },
  heya: { f: "z_heya.jpg", fx: { ...FX_NIGHT, tint: "0.9 .04 0 0 .02  0 .86 0 0 .01  0 0 1 0 .03  0 0 0 1 0" } },
  hori: { f: "z_hori.jpg", fx: FX_NIGHT,
    rescue: R => { const inner = [...R.g.children].find(n => n.getAttribute && n.getAttribute("transform") === "translate(0 140)"); if (!inner) return;
      const hidI = PAINT_HID.get(inner); [...inner.children].forEach(n => { if (n.tagName === "rect" && n.getAttribute("y") === "-240") hidI.appendChild(n); });
      const kids = [...hidI.children], back = kids.find(n => n.tagName === "g" && n.querySelector("g g")), fr = kids.find(n => n.tagName === "rect" && n.getAttribute("y") === "760" && n.getAttribute("x") === "300"),
        wv = kids.find(n => n.tagName === "g" && n.getAttribute("stroke") === "#7F96C9"); const mid = fr && fr.previousElementSibling;
      let a = hidI; [back, mid].forEach(n => { if (n && n.tagName === "g") { a.after(n); a = n; } });
      if (fr) { fr.setAttribute("fill", paintPattern("z_hori.jpg", 140)); fr.setAttribute("opacity", ".92"); fr.setAttribute("x", "-100"); fr.setAttribute("width", "1800"); a.after(fr); a = fr; } if (wv) a.after(wv); } },
  chika: { f: "z_chika.jpg", fx: { ...FX_NIGHT, tint: "0.86 0 0 0 0  0 .88 0 0 .01  0 0 1 0 .03  0 0 0 1 0" },
    rescue: R => { const kids = [...R.hid.children], i = kids.findIndex(n => n.tagName === "rect" && n.getAttribute("x") === "140" && n.getAttribute("y") === "420");
      if (i >= 0) { const w = texWrap(R, kids[i]); w.appendChild(kids[i + 1]); } } },
  lodgeN: { f: "z_lodgeN.jpg", tex: ["lodgeTable"], fx: { ...FX_IN, tint: "0.9 .04 0 0 .02  0 .86 0 0 .01  0 0 .96 0 .03  0 0 0 1 0", vig: ["#120A06", .45] } },
  eki: { f: "z_eki.jpg", rescue: R => { const tg = R.st.tr && R.st.tr.g && R.st.tr.g.parentNode; if (tg && tg.parentNode === R.hid) { const w = el("g", { transform: "translate(0 95)", filter: paperTex() }); R.base.after(w); w.appendChild(tg); } }, fx: { motes: [12, [0, 300, 1600, 600], "#FFE7B0", [2, 4]], tint: TINT_EVE, wash: ["#FF9A4A", .05] } },
});
/* ---- ちていりょこう ---- */
const FX_CAVE = { motes: [18, [100, 200, 1400, 700], "#FFD9A0", [2, 4]], tint: "1 .04 0 0 .02  0 .9 0 0 0  0 0 .82 0 0  0 0 0 1 0", vig: ["#120806", .5] };
const FX_USEA = { motes: [20, [0, 150, 1600, 700], "#FFF6D0", [2, 4]], tint: "0.96 .03 0 0 .02  0 .95 0 0 .02  0 0 .9 0 .02  0 0 0 1 0", vig: ["#2A2A1A", .32] };
const keepDk = R => { if (R.st.dk) { R.st.dk.setAttribute("opacity", Math.min(.35, +R.st.dk.getAttribute("opacity") || 0)); R.after().after(R.st.dk); } };
const patRect = (file, test, box) => g => g.querySelectorAll("rect").forEach(r => { if (test(r)) { r.setAttribute("fill", paintPattern(file)); r.setAttribute("opacity", "1"); } });
const SEABOX = { box: [-302, -106, 2205, 1378], z1: 1.02 };
Object.assign(PAINT_CFG, {
  shosai: { f: "c_shosai.jpg", fx: FX_IN },
  minato: { f: "c_minato.jpg", fx: { ...FX_EU, glints: [-40, 1660, 700, 1050, 26] }, post: patRect("c_minato.jpg", r => ["#4E7E9E", "#3E6E8A"].includes(r.getAttribute("fill"))) },
  iceland: { f: "c_iceland.jpg", fx: { ...FX_EU, grass: [[-40, 1660, 1030, 40, ["#7E9A6A", "#93AE78", "#A9BE88"]]] } },
  kakou: { f: "c_kakou.jpg", fx: { motes: [12, [0, 300, 1600, 600], "#FFFFFF", [2, 3]], vig: ["#1E1830", .35] },
    rescue: R => { const P = [[515, 748], [788, 748], [1078, 748]]; (R.st.holes || []).forEach((h, i) => { h.x = P[i][0]; h.y = P[i][1]; }); } },
  tate: { f: "c_tate.jpg", fx: FX_CAVE, rescue: R => { const rp = [...R.hid.children].find(n => n.getAttribute("d") === "M800 -100 V1200"); if (rp) texWrap(R, rp); } },
  tonneru: { f: "c_tonneru.jpg", fx: FX_CAVE, rescue: keepDk }, dokutsu: { f: "c_tonneru.jpg", fx: FX_CAVE, rescue: keepDk },
  tsukiatari: { f: "c_tonneru.jpg", fx: FX_CAVE, rescue: keepDk, post: (g, st) => st.rk && st.rk.setAttribute("filter", paperTex()) },
  bakuha: { f: "c_tonneru.jpg", fx: FX_CAVE, rescue: keepDk, post: (g, st) => st.rk && st.rk.setAttribute("filter", paperTex()) },
  chiteiumi: { f: "c_umi.jpg", fx: { ...FX_USEA, glints: [-40, 1660, 540, 860, 24] } },
  kaigan: { f: "c_umi.jpg", fx: { ...FX_USEA, glints: [-40, 1660, 540, 860, 24] } },
  ikada: { f: "c_umi.jpg", kb: SEABOX, keepIf: n => n.tagName === "rect" && n.getAttribute("y") === "742", fx: { ...FX_USEA, glints: [-40, 1660, 640, 1080, 30] },
    post: patRect("c_umi.jpg", r => ["742", "990"].includes(r.getAttribute("y")), SEABOX) },
  kinoko: { f: "c_kinoko.jpg", hideG: true, fx: FX_USEA },
  arashi: { f: "c_arashi.jpg", fx: { vig: ["#060A1A", .45], tint: "0.82 0 0 0 0  0 .86 0 0 .01  0 0 1.02 0 .03  0 0 0 1 0" }, post: patRect("c_arashi.jpg", r => r.getAttribute("y") === "980") },
  mori3: { f: "c_mori.jpg", hideG: true, fx: { ...FX_USEA, leaves: 5 } },
  yogan: { f: "c_yogan.jpg", fx: { motes: [30, [300, 0, 1000, 1000], "#FFB040", [2, 5]], vig: ["#2A0600", .4] } },
  stromboli: { f: "c_stromboli.jpg", fx: { ...FX_EU, glints: [-40, 1660, 700, 1060, 24] },
    post: g => [...g.children].forEach(n => { const d = n.getAttribute && (n.getAttribute("d") || ""); if (/^M-200 900 Q300 860|^M40 910|^M640 905/.test(d) || (n.tagName === "ellipse" && n.getAttribute("fill") === "#8AA65E")) n.setAttribute("display", "none"); }) },
  hamburg: { f: "z_eikoku.jpg", tex: ["bunting"], fx: { ...FX_EU, clouds: null, petals: 8 } },
});
