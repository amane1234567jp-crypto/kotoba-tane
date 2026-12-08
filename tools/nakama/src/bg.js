function floor(col = "#E8C79A") { el("rect", { x: 0, y: 860, width: 1600, height: 140, fill: col }, bgG); el("path", { d: "M0 860 H1600", ...S6(6) }, bgG); }
const BG = {
  park() { // こうえん：すべりだい・ブランコ・すなば
    if (!document.getElementById("psky")) { const g = el("linearGradient", { id: "psky", x1: 0, y1: 0, x2: 0, y2: 1 }, defs); el("stop", { offset: 0, "stop-color": "#9ED8F5" }, g); el("stop", { offset: 1, "stop-color": "#EAF8FF" }, g); }
    el("rect", { x: 0, y: 0, width: 1600, height: 1000, fill: "url(#psky)" }, bgG);
    cloud(bgG, 300, 140, 1.8); cloud(bgG, 1250, 110, 1.4);
    tree(bgG, 120, 640, 4); tree(bgG, 1500, 620, 4.4);
    // すべりだい
    el("path", { d: "M260 860 V430 M380 860 V430", ...S6(14) }, bgG);
    for (let y = 480; y < 860; y += 70) el("path", { d: `M260 ${y} H380`, ...S6(10) }, bgG);
    el("rect", { x: 240, y: 400, width: 160, height: 40, rx: 10, fill: "#FFB347", ...S6(7) }, bgG);
    el("path", { d: "M400 420 Q520 460 560 700 Q590 830 700 850", fill: "none", stroke: INK, "stroke-width": 70, "stroke-linecap": "round" }, bgG);
    el("path", { d: "M400 420 Q520 460 560 700 Q590 830 700 850", fill: "none", stroke: "#FF6F91", "stroke-width": 54, "stroke-linecap": "round" }, bgG);
    // ブランコ
    el("path", { d: "M1000 860 L1080 380 L1340 380 L1420 860", fill: "none", ...S6(14) }, bgG);
    [1150, 1270].forEach(x => { el("path", { d: `M${x} 384 V720`, ...S6(6) }, bgG); el("rect", { x: x - 40, y: 716, width: 80, height: 20, rx: 6, fill: "#6FC3F2", ...S6(6) }, bgG); });
    el("rect", { x: 0, y: 840, width: 1600, height: 160, fill: "#E8C79A" }, bgG); el("path", { d: "M0 840 H1600", ...S6(6) }, bgG);
  },
};
