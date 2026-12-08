function floor(col = "#E8C79A") { el("rect", { x: 0, y: 860, width: 1600, height: 140, fill: col }, bgG); el("path", { d: "M0 860 H1600", ...S6(6) }, bgG); }
function skyG(id, a, b) { if (document.getElementById(id)) return; const g = el("linearGradient", { id, x1: 0, y1: 0, x2: 0, y2: 1 }, defs); el("stop", { offset: 0, "stop-color": a }, g); el("stop", { offset: 1, "stop-color": b }, g); }
function shopFront(x, w, col, roof, sign) { // まちの おみせ（背景用）
  el("rect", { x, y: 300, width: w, height: 560, fill: col, ...S6(7) }, bgG);
  el("path", { d: `M${x - 10} 300 H${x + w + 10} L${x + w - 10} 230 H${x + 10} Z`, fill: roof, ...S6(7) }, bgG);
  for (let i = 0; i < 6; i++) el("path", { d: `M${x + i * w / 6} 300 v40 a${w / 12} ${w / 12} 0 0 0 ${w / 6} 0 v-40`, fill: i % 2 ? "#FFFFFF" : roof, ...S6(4) }, bgG);
  el("rect", { x: x + w * .12, y: 420, width: w * .46, height: 260, rx: 10, fill: "#CFEFFF", ...S6(6) }, bgG);
  el("rect", { x: x + w * .64, y: 520, width: w * .26, height: 340, rx: 8, fill: "#9A6B43", ...S6(6) }, bgG);
  if (sign) sign(x + w * .35, 550);
}
const BG = {
  machi(rain) {
    skyG("msky", rain ? "#8FA3B8" : "#9ED8F5", rain ? "#C9D3DE" : "#EAF8FF");
    el("rect", { x: 0, y: 0, width: 1600, height: 1000, fill: "url(#msky)" }, bgG);
    if (!rain) { cloud(bgG, 260, 140, 1.8); cloud(bgG, 1300, 110, 1.4); }
    town(bgG, 160, 760, 3.4, "#FFD6A5", "#FF8A7A"); town(bgG, 1440, 760, 3.4, "#CDE7FF", "#6FA8FF");
    tree(bgG, 420, 720, 2.6); tree(bgG, 1180, 720, 2.4);
    el("rect", { x: 0, y: 840, width: 1600, height: 160, fill: "#B8BEC6" }, bgG); el("path", { d: "M0 840 H1600", ...S6(6) }, bgG);
    for (let x = 40; x < 1600; x += 160) el("rect", { x, y: 905, width: 90, height: 14, rx: 7, fill: "#FFFFFF", opacity: .9 }, bgG);
    if (rain) { const g = el("g", { opacity: .7 }, bgG); for (let i = 0; i < 90; i++) { const x = (i * 197) % 1600, y = (i * 113) % 840; el("path", { d: `M${x} ${y} l-14 40`, stroke: "#FFFFFF", "stroke-width": 5, "stroke-linecap": "round" }, g); } }
  },
  zoo() {
    skyG("zsky", "#9ED8F5", "#EAF8FF"); el("rect", { x: 0, y: 0, width: 1600, height: 1000, fill: "url(#zsky)" }, bgG);
    cloud(bgG, 300, 130, 1.6);
    el("path", { d: "M480 860 V420 Q800 180 1120 420 V860", fill: "none", stroke: INK, "stroke-width": 70 }, bgG);
    el("path", { d: "M480 860 V420 Q800 180 1120 420 V860", fill: "none", stroke: "#8BD46E", "stroke-width": 50 }, bgG);
    paw(bgG, 800, 330, 2.4);
    // きっぷうりば
    el("rect", { x: 1200, y: 480, width: 330, height: 380, fill: "#FFF1D6", ...S6(7) }, bgG); el("rect", { x: 1240, y: 540, width: 250, height: 150, rx: 10, fill: "#CFEFFF", ...S6(6) }, bgG);
    tree(bgG, 200, 700, 3); tree(bgG, 360, 760, 2.2);
    floor("#E8C79A");
  },
  aqua() {
    el("rect", { x: 0, y: 0, width: 1600, height: 1000, fill: "#16467A" }, bgG);
    el("rect", { x: 80, y: 80, width: 1440, height: 700, rx: 30, fill: "#2E86C1", ...S6(8) }, bgG);
    fish(bgG, 400, 300, 2.4, "#FFB347"); fish(bgG, 1000, 220, 1.8, "#FF8FA3"); fish(bgG, 1250, 480, 2.6, "#FFD25E"); fish(bgG, 650, 560, 1.6, "#8BD46E");
    for (let i = 0; i < 14; i++) el("circle", { cx: 150 + i * 100, cy: 700 - (i * 53) % 500, r: 10 + (i % 3) * 6, fill: "none", stroke: "#FFFFFF", "stroke-width": 4, opacity: .7 }, bgG);
    floor("#3B5B7A");
  },
  pan() {
    el("rect", { x: 0, y: 0, width: 1600, height: 1000, fill: "#FFF1D6" }, bgG);
    for (let r = 0; r < 3; r++) { el("rect", { x: 160, y: 200 + r * 200, width: 1280, height: 24, fill: "#C98A4B", ...S6(5) }, bgG); for (let k = 0; k < 8; k++) bread(bgG, 240 + k * 160, 170 + r * 200, 1.2 + (k % 2) * .2); }
    el("rect", { x: 0, y: 760, width: 1600, height: 100, fill: "#D9A066", ...S6(6) }, bgG);
    floor("#E8C79A");
  },
  lib() {
    el("rect", { x: 0, y: 0, width: 1600, height: 1000, fill: "#F3ECFF" }, bgG);
    const cols = ["#FF8FA3", "#6FA8FF", "#FFD25E", "#8BD46E", "#B68CF0", "#FFB347"];
    [[40, 560], [1000, 560]].forEach(([x0, w]) => {
      el("rect", { x: x0, y: 100, width: w, height: 760, fill: "#B07A45", ...S6(7) }, bgG);
      for (let r = 0; r < 4; r++) { const y = 130 + r * 180; el("rect", { x: x0 + 20, y, width: w - 40, height: 160, fill: "#8A5A2B" }, bgG);
        for (let k = 0, x = x0 + 26; x < x0 + w - 70; k++) { const bw = 30 + ((k * 37 + r * 11) % 24), bh = 110 + ((k * 23 + r) % 40); el("rect", { x, y: y + 160 - bh, width: bw, height: bh, rx: 4, fill: cols[(k + r) % 6], ...S6(4) }, bgG); x += bw + 4; } }
    });
    floor("#D6C2A8");
  },
  post() {
    el("rect", { x: 0, y: 0, width: 1600, height: 1000, fill: "#FFF7E8" }, bgG);
    el("rect", { x: 0, y: 560, width: 1600, height: 300, fill: "#E8473F", ...S6(6) }, bgG);
    el("rect", { x: 0, y: 540, width: 1600, height: 40, fill: "#F2F2F2", ...S6(5) }, bgG);
    [[220, 160], [620, 160], [1020, 160]].forEach(([x, y]) => { el("rect", { x, y, width: 320, height: 260, rx: 10, fill: "#CFEFFF", ...S6(7) }, bgG); });
    postbox(bgG, 1460, 700, 2.4);
    floor("#CFC6B8");
  },
  soba() {
    el("rect", { x: 0, y: 0, width: 1600, height: 1000, fill: "#F6E7C8" }, bgG);
    el("rect", { x: 300, y: 60, width: 1000, height: 180, fill: "#3D5A80", ...S6(7) }, bgG);
    for (let i = 0; i < 4; i++) el("path", { d: `M${300 + i * 250 + 125} 60 V240`, stroke: "#2B4462", "stroke-width": 6 }, bgG);
    bowl(bgG, 420, 470, 2.4); bowl(bgG, 1180, 470, 2.4);
    el("rect", { x: 0, y: 700, width: 1600, height: 160, fill: "#C98A4B", ...S6(6) }, bgG);
    floor("#B07A45");
  },
};
