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
