/* ================= ことばすごろく ようじばん（2026-12-20） =================
   ことばすごろく本体に のせる 幼稚園児むけの 4ステージ（ようちえん・おうち・こうえん・おでかけ）。
   ようじばんの ビルド（tools/youji/build.py）だけで 読みこむ。台本は tools/youji/（make_youji.py → sits_youji.json・more_youji.json）。
   すごろく（盤・サイコロ・とおせんぼ・＋−マス・ライバル）と 場面（アニメ → 問いかけ → お手本 → こたえる → 2おうふくめ → 返事）は ことばすごろくの まま。 */
const YJ = ["yj_youchien", "yj_ouchi", "yj_kouen", "yj_odekake"];
const YJ_X = (typeof YJ_EXTRA !== "undefined") ? YJ_EXTRA : { blocks: {}, events: {}, rival: {} }; // ビルドで 入れる（stage_extra.json）
Object.assign(RIVAL_OF, YJ_X.rival);
Object.assign(KID_S, { wanko: .9, papa: 1.0, mama: 1.0, kamejii: .86, meebaa: .86, tenin: .9, ekiin: .95, inukei: 1.0 });
PIECE_S.inukei = .24; PIECE_S.kamejii = PIECE_S.kamejii || .21;

(() => {
  /* ---------- 部屋の 絵（ばしょ） ---------- */
  const S = (w = 6) => S6(w);
  const flr = (L, col) => { el("rect", { x: 0, y: 760, width: 1600, height: 240, fill: col }, L); el("path", { d: "M0 760 H1600", ...S(6) }, L); };
  const wallC = (L, col) => el("rect", { x: 0, y: 0, width: 1600, height: 760, fill: col }, L);
  const skyG = L => { el("rect", { x: 0, y: 0, width: 1600, height: 1000, fill: "#CFEAFB" }, L); el("circle", { cx: 1460, cy: 110, r: 56, fill: "#FFE27A", ...S(5) }, L); };
  const cld = (L, x, y, s = 1) => [[0, 0, 46], [46, -16, 36], [84, 6, 32]].forEach(([dx, dy, r]) => el("circle", { cx: x + dx * s, cy: y + dy * s, r: r * s, fill: "#FFFFFF" }, L));
  const win = (L, x, y, w, h, sky = "#CFEFFF") => { el("rect", { x, y, width: w, height: h, rx: 14, fill: sky, ...S(7) }, L); el("path", { d: `M${x + w / 2} ${y} V${y + h} M${x} ${y + h / 2} H${x + w}`, ...S(6) }, L); };
  const curtain = (L, x, y, h) => el("path", { d: `M${x - 40} ${y} h80 q-30 ${h / 2} 0 ${h} h-80 q30 ${-h / 2} 0 ${-h} Z`, fill: "#FFB3C1", ...S(5) }, L);
  const tulip = (L, x, y, s = 1, col = "#FF6F91") => { el("path", { d: `M${x} ${y} V${y + 40 * s}`, stroke: "#4FA24B", "stroke-width": 6 * s, "stroke-linecap": "round" }, L);
    el("path", { d: `M${x - 16 * s} ${y - 18 * s} L${x - 8 * s} ${y - 4 * s} L${x} ${y - 20 * s} L${x + 8 * s} ${y - 4 * s} L${x + 16 * s} ${y - 18 * s} Q${x + 18 * s} ${y + 10 * s} ${x} ${y + 8 * s} Q${x - 18 * s} ${y + 10 * s} ${x - 16 * s} ${y - 18 * s} Z`, fill: col, ...S(4 * s) }, L); };
  const tree = (L, x, y, s = 1) => { el("rect", { x: x - 12 * s, y: y - 40 * s, width: 24 * s, height: 60 * s, fill: "#9A6B43", ...S(5) }, L);
    [[0, -80, 50], [-40, -50, 38], [40, -50, 38]].forEach(([dx, dy, r]) => el("circle", { cx: x + dx * s, cy: y + dy * s, r: r * s, fill: "#6DBB5E", ...S(5) }, L));
    [[0, -80, 46], [-40, -50, 34], [40, -50, 34]].forEach(([dx, dy, r]) => el("circle", { cx: x + dx * s, cy: y + dy * s, r: r * s, fill: "#6DBB5E" }, L)); };
  const slideA = (L, x, y, s = 1) => { el("path", { d: `M${x - 70 * s} ${y} V${y - 120 * s} M${x - 30 * s} ${y} V${y - 120 * s}`, ...S(7 * s) }, L);
    [0, 1, 2, 3].forEach(i => el("path", { d: `M${x - 70 * s} ${y - 20 * s - i * 28 * s} H${x - 30 * s}`, ...S(5 * s) }, L));
    el("path", { d: `M${x - 30 * s} ${y - 120 * s} Q${x + 30 * s} ${y - 110 * s} ${x + 70 * s} ${y - 10 * s} L${x + 90 * s} ${y - 10 * s} Q${x + 46 * s} ${y - 136 * s} ${x - 30 * s} ${y - 140 * s} Z`, fill: "#FF8FA3", ...S(5 * s) }, L);
    el("rect", { x: x - 78 * s, y: y - 146 * s, width: 56 * s, height: 22 * s, rx: 6, fill: "#FFD25E", ...S(4 * s) }, L); };
  const sandbox = (L, x, y, s = 1) => { el("rect", { x: x - 90 * s, y: y - 44 * s, width: 180 * s, height: 88 * s, rx: 14, fill: "#B07A45", ...S(5) }, L);
    el("rect", { x: x - 76 * s, y: y - 32 * s, width: 152 * s, height: 64 * s, rx: 10, fill: "#F3D9A4" }, L);
    el("path", { d: `M${x - 40 * s} ${y + 14 * s} Q${x - 10 * s} ${y - 40 * s} ${x + 20 * s} ${y + 14 * s} Z`, fill: "#E4BF7C", ...S(4 * s) }, L); };
  const swing = (L, x, y, s = 1) => { el("path", { d: `M${x - 110 * s} ${y} L${x - 80 * s} ${y - 170 * s} H${x + 80 * s} L${x + 110 * s} ${y}`, fill: "none", stroke: "#7FC8F8", "stroke-width": 14 * s, "stroke-linejoin": "round", "stroke-linecap": "round" }, L);
    el("path", { d: `M${x - 110 * s} ${y} L${x - 80 * s} ${y - 170 * s} H${x + 80 * s} L${x + 110 * s} ${y}`, fill: "none", ...S(4 * s) }, L);
    [-40, 40].forEach(dx => { el("path", { d: `M${x + (dx - 18) * s} ${y - 170 * s} V${y - 50 * s} M${x + (dx + 18) * s} ${y - 170 * s} V${y - 50 * s}`, ...S(3 * s) }, L); el("rect", { x: x + (dx - 24) * s, y: y - 52 * s, width: 48 * s, height: 12 * s, rx: 4, fill: "#FFD25E", ...S(3 * s) }, L); }); };
  const bench = (L, x, y, s = 1) => { el("rect", { x: x - 80 * s, y: y - 50 * s, width: 160 * s, height: 22 * s, rx: 6, fill: "#C98B5A", ...S(5) }, L); el("rect", { x: x - 80 * s, y: y - 90 * s, width: 160 * s, height: 22 * s, rx: 6, fill: "#C98B5A", ...S(5) }, L); el("path", { d: `M${x - 60 * s} ${y - 28 * s} V${y} M${x + 60 * s} ${y - 28 * s} V${y}`, ...S(8 * s) }, L); };
  const drawing = (L, x, y, col) => { el("rect", { x, y, width: 150, height: 120, rx: 6, fill: "#FFFFFF", ...S(5) }, L); el("circle", { cx: x + 50, cy: y + 50, r: 22, fill: col }, L); el("path", { d: `M${x + 20} ${y + 100} Q${x + 75} ${y + 60} ${x + 130} ${y + 100}`, fill: "none", stroke: "#8BD46E", "stroke-width": 8, "stroke-linecap": "round" }, L); };
  const starP = (x, y, R, r) => { let d = ""; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r : R; d += (i ? "L" : "M") + (x + Math.cos(a) * rr).toFixed(1) + " " + (y + Math.sin(a) * rr).toFixed(1); } return d + "Z"; };
  const kinder = (L, x, y, s = 1) => { const W = 300 * s, H = 150 * s;
    el("rect", { x: x - W / 2, y: y - H, width: W, height: H, rx: 14, fill: "#FFF3E0", ...S(6) }, L);
    let d = `M${x - W / 2 - 16 * s} ${y - H}`; for (let i = 0; i < 6; i++) d += ` L${x - W / 2 - 16 * s + (W + 32 * s) / 6 * (i + .5)} ${y - H - 46 * s} L${x - W / 2 - 16 * s + (W + 32 * s) / 6 * (i + 1)} ${y - H}`;
    el("path", { d: d + " Z", fill: "#7FC8F8", ...S(6) }, L);
    [["#FF8FA3", -95], ["#FFD25E", -35], ["#8BD46E", 95]].forEach(([c, dx]) => el("circle", { cx: x + dx * s, cy: y - H + 50 * s, r: 24 * s, fill: c, ...S(4) }, L));
    el("rect", { x: x + 8 * s, y: y - 74 * s, width: 56 * s, height: 74 * s, rx: 8, fill: "#FFB347", ...S(5) }, L);
    el("path", { d: starP(x, y - H - 70 * s, 26 * s, 11 * s), fill: "#FFD25E", ...S(4) }, L); };
  const bigHouse = (L, x, y, s = 1) => { el("rect", { x: x - 130 * s, y: y - 150 * s, width: 260 * s, height: 150 * s, rx: 10, fill: "#FFF3E0", ...S(6) }, L);
    el("path", { d: `M${x - 160 * s} ${y - 140 * s} L${x} ${y - 260 * s} L${x + 160 * s} ${y - 140 * s} Z`, fill: "#FF8A7A", ...S(6) }, L);
    el("rect", { x: x - 96 * s, y: y - 120 * s, width: 70 * s, height: 60 * s, rx: 6, fill: "#CFEFFF", ...S(5) }, L);
    el("rect", { x: x + 30 * s, y: y - 90 * s, width: 60 * s, height: 90 * s, rx: 8, fill: "#C98B5A", ...S(5) }, L); };
  const shop = (L, x, y, s = 1) => { el("rect", { x: x - 120 * s, y: y - 150 * s, width: 240 * s, height: 150 * s, fill: "#FFF3E0", ...S(6) }, L);
    for (let i = 0; i < 6; i++) el("path", { d: `M${x - 130 * s + i * 43 * s} ${y - 150 * s} h${43 * s} v${26 * s} a${21.5 * s} ${21.5 * s} 0 0 1 ${-43 * s} 0 Z`, fill: i % 2 ? "#FFFFFF" : "#FF6F91", ...S(4) }, L);
    el("rect", { x: x - 90 * s, y: y - 92 * s, width: 100 * s, height: 70 * s, rx: 6, fill: "#CFEFFF", ...S(4) }, L); el("rect", { x: x + 30 * s, y: y - 90 * s, width: 60 * s, height: 90 * s, fill: "#CFEFFF", ...S(4) }, L); };
  const train = (L, x, y, s = 1) => { el("path", { d: `M${x - 200 * s} ${y + 10 * s} H${x + 200 * s}`, ...S(8) }, L);
    el("rect", { x: x - 170 * s, y: y - 110 * s, width: 340 * s, height: 110 * s, rx: 30 * s, fill: "#8BD46E", ...S(6) }, L); el("rect", { x: x - 170 * s, y: y - 40 * s, width: 340 * s, height: 16 * s, fill: "#FFD25E" }, L);
    [-120, -50, 20, 90].forEach(dx => el("rect", { x: x + dx * s, y: y - 92 * s, width: 50 * s, height: 40 * s, rx: 8, fill: "#CFEFFF", ...S(4) }, L));
    [-110, 110].forEach(dx => el("circle", { cx: x + dx * s, cy: y + 2 * s, r: 18 * s, fill: "#666", ...S(4) }, L)); };
  const signal = (L, x, y, s = 1, red = true) => { el("path", { d: `M${x} ${y} V${y - 150 * s}`, ...S(8 * s) }, L); el("rect", { x: x - 26 * s, y: y - 250 * s, width: 52 * s, height: 110 * s, rx: 14, fill: "#555", ...S(5) }, L);
    el("circle", { cx: x, cy: y - 222 * s, r: 16 * s, fill: red ? "#FF4D4D" : "#5A2A2A" }, L); el("circle", { cx: x, cy: y - 168 * s, r: 16 * s, fill: red ? "#2F5A3A" : "#4FC36B" }, L); };
  const moon = (L, x, y) => el("path", { d: `M${x + 16} ${y - 52} A52 52 0 1 0 ${x + 44} ${y + 28} A40 40 0 1 1 ${x + 16} ${y - 52} Z`, fill: "#FFE27A", ...S(5) }, L);
  const night = () => CUR_S && CUR_S.place === "ねる まえ";
  const thunder = () => CUR_S && CUR_S.id === "ykowai";
  const ROOMS_Y = {
    おへや(L) { wallC(L, "#FFF1E6"); win(L, 560, 110, 480, 300, thunder() ? "#56607A" : "#CFEFFF");
      drawing(L, 130, 150, "#FF8FA3"); drawing(L, 320, 190, "#FFD25E"); drawing(L, 1120, 160, "#7FC8F8"); drawing(L, 1300, 200, "#B68CF0");
      el("path", { d: "M0 70 Q400 130 800 70 T1600 70", fill: "none", ...S(4) }, L);
      for (let i = 0; i < 14; i++) { const x = 60 + i * 110, y = 70 + Math.sin(i / 14 * Math.PI * 2) * 26 + 18; el("path", { d: `M${x - 22} ${y - 14} L${x + 22} ${y - 14} L${x} ${y + 26} Z`, fill: ["#FF8FA3", "#FFD25E", "#8BD46E", "#7FC8F8"][i % 4], ...S(3) }, L); }
      el("rect", { x: 80, y: 470, width: 420, height: 290, rx: 10, fill: "#D9A066", ...S(7) }, L); el("path", { d: "M80 610 H500", ...S(6) }, L);
      [[120, "#FF8FA3"], [200, "#7FC8F8"], [280, "#FFD25E"], [360, "#8BD46E"]].forEach(([x, c]) => el("rect", { x, y: 540, width: 60, height: 62, rx: 6, fill: c, ...S(4) }, L));
      flr(L, "#F2C98E"); },
    げんかん(L) { wallC(L, "#FFF7E8"); el("rect", { x: 560, y: 120, width: 480, height: 640, rx: 10, fill: "#BDE3F2", ...S(7) }, L); el("path", { d: "M800 120 V760", ...S(6) }, L);
      el("rect", { x: 60, y: 330, width: 440, height: 430, fill: "#D9A066", ...S(7) }, L);
      const cs = ["#FF8FA3", "#FFD25E", "#8BD46E", "#7FC8F8", "#B68CF0"];
      for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { el("rect", { x: 82 + c * 104, y: 352 + r * 134, width: 92, height: 118, rx: 6, fill: "#B07A45", ...S(4) }, L); el("circle", { cx: 128 + c * 104, cy: 372 + r * 134, r: 9, fill: cs[(r * 4 + c) % 5] }, L); }
      el("rect", { x: 1160, y: 580, width: 160, height: 180, rx: 12, fill: "#7FC8F8", ...S(6) }, L); flr(L, "#CFC6B8"); },
    おにわ(L) { skyG(L); cld(L, 200, 140); cld(L, 760, 100, .8); el("rect", { x: 0, y: 560, width: 1600, height: 440, fill: "#B8E28E" }, L); el("path", { d: "M0 560 H1600", ...S(6) }, L);
      for (let x = 20; x < 1600; x += 70) el("rect", { x, y: 450, width: 40, height: 120, rx: 16, fill: "#FFF3E0", ...S(5) }, L);
      tree(L, 1460, 600, 2); slideA(L, 260, 760, 2); sandbox(L, 1120, 820, 1.5); [[700, 700, "#FF6F91"], [790, 720, "#FFD25E"]].forEach(([x, y, c]) => tulip(L, x, y, 1.6, c)); },
    リビング(L) { wallC(L, "#FFF4DC"); win(L, 560, 110, 480, 300, night() ? "#2D3561" : "#CFEFFF"); curtain(L, 520, 90, 340); curtain(L, 1080, 90, 340);
      el("rect", { x: 80, y: 520, width: 420, height: 150, rx: 40, fill: "#7FC8F8", ...S(7) }, L); el("rect", { x: 60, y: 600, width: 460, height: 160, rx: 30, fill: "#6BB6E8", ...S(7) }, L);
      el("rect", { x: 1180, y: 430, width: 300, height: 200, rx: 16, fill: "#444", ...S(7) }, L); el("rect", { x: 1196, y: 446, width: 268, height: 168, rx: 10, fill: "#9ED8F5" }, L); el("rect", { x: 1220, y: 630, width: 220, height: 130, fill: "#D9A066", ...S(6) }, L);
      flr(L, "#E8C79A"); el("ellipse", { cx: 800, cy: 900, rx: 420, ry: 60, fill: "#FFD25E", opacity: .5 }, L); },
    だいどころ(L) { wallC(L, "#F4FBF2"); for (let x = 0; x < 1600; x += 80) for (let y = 260; y < 500; y += 80) el("rect", { x: x + 4, y: y + 4, width: 72, height: 72, fill: "#FFFFFF", stroke: "#D8EDD3", "stroke-width": 4 }, L);
      win(L, 600, 70, 400, 180); el("rect", { x: 60, y: 500, width: 700, height: 260, fill: "#FFE9C7", ...S(7) }, L); el("path", { d: "M60 540 H760", ...S(6) }, L);
      el("rect", { x: 160, y: 410, width: 200, height: 90, rx: 10, fill: "#FF8A7A", ...S(6) }, L);
      el("rect", { x: 1260, y: 200, width: 260, height: 560, rx: 20, fill: "#FFFFFF", ...S(7) }, L); el("path", { d: "M1260 400 H1520 M1290 270 v60 M1290 450 v80", ...S(6) }, L); flr(L, "#D9C3A0"); },
    おふろば(L) { wallC(L, "#E6F6FF"); for (let x = 0; x < 1600; x += 100) for (let y = 0; y < 760; y += 100) el("rect", { x: x + 4, y: y + 4, width: 92, height: 92, rx: 6, fill: "#F5FBFF", stroke: "#CFE9F5", "stroke-width": 4 }, L);
      el("rect", { x: 100, y: 400, width: 420, height: 360, rx: 20, fill: "#FFFFFF", ...S(7) }, L); el("rect", { x: 140, y: 100, width: 340, height: 270, rx: 135, fill: "#CFEFFF", ...S(7) }, L);
      el("path", { d: "M1050 560 h480 v120 a80 80 0 0 1 -80 80 h-320 a80 80 0 0 1 -80 -80 Z", fill: "#7FC8F8", ...S(7) }, L); [[1150, 540], [1260, 520], [1380, 545]].forEach(([x, y]) => el("circle", { cx: x, cy: y, r: 30, fill: "#FFFFFF", ...S(4) }, L)); flr(L, "#BFE3F2"); },
    しんしつ(L) { wallC(L, "#EDE6FF"); win(L, 600, 100, 400, 280, night() ? "#2D3561" : "#CFEFFF"); if (night()) moon(L, 900, 180); else el("circle", { cx: 900, cy: 180, r: 46, fill: "#FFD25E", ...S(5) }, L);
      el("rect", { x: 980, y: 580, width: 560, height: 180, rx: 20, fill: "#FFFFFF", ...S(7) }, L); el("rect", { x: 980, y: 480, width: 60, height: 280, rx: 10, fill: "#C98B5A", ...S(6) }, L);
      el("path", { d: "M1220 600 h320 v110 h-320 Z", fill: "#B68CF0", ...S(6) }, L); el("circle", { cx: 220, cy: 660, r: 70, fill: "#C98B5A", ...S(6) }, L); flr(L, "#D9C3A0"); },
    ひろば(L) { skyG(L); cld(L, 220, 140, 1.4); el("rect", { x: 0, y: 600, width: 1600, height: 400, fill: "#B8E28E" }, L); el("path", { d: "M0 600 H1600", ...S(6) }, L);
      tree(L, 200, 620, 2.2); tree(L, 1450, 620, 2); bench(L, 1150, 700, 1.4);
      el("ellipse", { cx: 700, cy: 680, rx: 170, ry: 40, fill: "#7FC8F8", ...S(6) }, L); el("path", { d: "M700 680 V590 M670 630 q30 -60 60 0", fill: "none", stroke: "#7FC8F8", "stroke-width": 14, "stroke-linecap": "round" }, L);
      [[420, 840, "#FF6F91"], [960, 860, "#FFD25E"]].forEach(([x, y, c]) => tulip(L, x, y, 1.6, c)); },
    すなば(L) { skyG(L); cld(L, 1100, 140, 1.4); el("rect", { x: 0, y: 560, width: 1600, height: 440, fill: "#B8E28E" }, L); el("path", { d: "M0 560 H1600", ...S(6) }, L); tree(L, 1460, 600, 2);
      el("rect", { x: 140, y: 700, width: 1320, height: 300, rx: 30, fill: "#B07A45", ...S(7) }, L); el("rect", { x: 170, y: 730, width: 1260, height: 280, rx: 20, fill: "#F3D9A4" }, L);
      el("path", { d: "M560 900 Q680 720 800 900 Z", fill: "#E4BF7C", ...S(6) }, L); },
    ブランコ(L) { skyG(L); cld(L, 260, 140, 1.4); el("rect", { x: 0, y: 620, width: 1600, height: 380, fill: "#B8E28E" }, L); el("path", { d: "M0 620 H1600", ...S(6) }, L); swing(L, 820, 860, 2.3);
      el("path", { d: "M1300 860 V420 M1420 860 V420 M1300 520 H1420 M1300 620 H1420 M1300 720 H1420 M1300 420 H1420", stroke: "#FF8FA3", "stroke-width": 14, "stroke-linecap": "round" }, L); },
    スーパー(L) { wallC(L, "#FFF8EC"); [[60, "#FF8FA3"], [560, "#8BD46E"], [1060, "#7FC8F8"]].forEach(([x, c]) => { el("rect", { x, y: 200, width: 460, height: 560, fill: "#FFFFFF", ...S(7) }, L);
        [330, 470, 610].forEach(y => { el("path", { d: `M${x} ${y} H${x + 460}`, ...S(6) }, L); for (let i = 0; i < 5; i++) el("rect", { x: x + 24 + i * 86, y: y - 70, width: 64, height: 66, rx: 8, fill: c, ...S(4) }, L); });
        el("rect", { x: x + 40, y: 110, width: 380, height: 70, rx: 35, fill: c, ...S(6) }, L); }); flr(L, "#E8E2D6"); },
    でんしゃ(L) { wallC(L, "#F2F2F2"); [[120, 140], [620, 140], [1120, 140]].forEach(([x, y]) => { el("rect", { x, y, width: 380, height: 250, rx: 24, fill: "#BDE3F2", ...S(7) }, L); el("path", { d: `M${x + 40} ${y + 190} q80 -60 160 -10 t160 -20`, fill: "none", stroke: "#8BD46E", "stroke-width": 16, "stroke-linecap": "round" }, L); });
      for (let i = 0; i < 7; i++) el("path", { d: `M${140 + i * 220} 20 v50 a26 26 0 1 0 1 0`, fill: "none", ...S(6) }, L);
      el("rect", { x: 0, y: 560, width: 1600, height: 200, rx: 30, fill: "#4F7BD9", ...S(7) }, L); el("rect", { x: 0, y: 480, width: 1600, height: 90, rx: 20, fill: "#6B95EA", ...S(7) }, L); flr(L, "#9C9C9C"); },
    みち(L) { skyG(L); cld(L, 1000, 130, 1.4); [[60, "#FFD6A5"], [420, "#CDE7B0"], [1180, "#FFC4D0"]].forEach(([x, c]) => { el("rect", { x, y: 200, width: 320, height: 420, fill: c, ...S(7) }, L); win(L, x + 50, 260, 220, 160); });
      el("rect", { x: 0, y: 620, width: 1600, height: 380, fill: "#9A9AA5" }, L); el("path", { d: "M0 620 H1600", ...S(6) }, L);
      for (let i = 0; i < 8; i++) el("rect", { x: 560 + i * 70, y: 700, width: 44, height: 300, fill: "#FFFFFF" }, L);
      signal(L, 1000, 620, 1.6, !(CUR_S && CUR_S.id === "ytsukareta")); },
  };
  ROOMS_Y["おむかえ"] = ROOMS_Y.げんかん; ROOMS_Y["ねる まえ"] = ROOMS_Y.しんしつ;
  ROOMS_Y["ゆうがた"] = L => { ROOMS_Y.ひろば(L); el("rect", { x: 0, y: 0, width: 1600, height: 600, fill: "#FF9E5E", opacity: .28 }, L); };
  const dr = drawRoom; drawRoom = function (place, noSign = false) {
    const R = YJ.includes(curStage) && ROOMS_Y[place]; if (!R) return dr(place, noSign);
    sceneLayer.innerHTML = ""; R(sceneLayer);
    if (!noSign) { const g = el("g", {}, sceneLayer); el("rect", { x: 620, y: 24, width: 360, height: 92, rx: 20, fill: "#FFFFFF", ...S6(6) }, g); txt(g, 800, 88, place, place.length > 6 ? 38 : 46, { "text-anchor": "middle" }); }
  };

  /* ---------- できごとの アニメ（場面の まえ） ----------
     o.hi / o.ai＝主人公・相手が 手に もつ 物、o.fl＝ゆかの 物 [種類, x, 大きさ]、o.h＝主人公の うごき、o.a＝相手の うごき */
  const pr = (k, x, y, s = .5, r = 0) => { try { return prop(k, x, y, s, r); } catch (e) { return null; } };
  const hp = (c, k, s = .4) => { const g = pr(k, 0, 0, s); if (g) hand(c, g, s, 0); return g; };
  const HA = {
    shiver: async h => { hold(h, "shiver", 2); markAbove(h, "drop"); await sleep(1300); },
    sad: async h => { playMove(h, "sad"); h.sadMouth = true; await sleep(1000); },
    think: async h => { playMove(h, "think"); markAbove(h, "q"); await sleep(1200); },
    look: async h => { playMove(h, "look"); await sleep(900); playMove(h, "think"); markAbove(h, "q"); await sleep(900); },
    joy: async h => { joy(h); markAbove(h, "sparkle"); await sleep(900); },
    tired: async h => { h.lean.t = 16; hold(h, "shiver", 1.4); markAbove(h, "drop"); await sleep(1300); h.lean.t = 0; },
    tears: async h => { playMove(h, "sad"); tears(h, 1.6); await sleep(1400); },
    ex: async h => { surprise(h); markAbove(h, "ex"); await sleep(800); },
    yawn: async h => { h.armL.t = -160; h.armR.t = 160; await sleep(900); h.armL.t = h.armR.t = 0; markAbove(h, "note"); await sleep(400); },
  };
  const AA = {
    wave: async a => { wave(a); await sleep(500); },
    nod: async a => { playMove(a, "nod"); await sleep(500); },
    point: async a => { playMove(a, "point"); await sleep(600); },
    run: async a => { hold(a, "run", 1.6); jump(a, .5); await sleep(1100); },
    fall: async a => { thud(); flop(a); a.sadMouth = true; tears(a, 1.6); await sleep(1200); },
    sleep: async a => { a.lean.t = -14; a.headRot.t = 18; a.tm.closed = 1e6; markAbove(a, "note"); await sleep(900); delete a.tm.closed; a.lean.t = 0; a.headRot.t = 0; },
    climb: async a => { a.lift.t = 220; await sleep(1000); },
  };
  const R = (o = {}) => async (h, a) => {
    (o.fl || []).forEach(([k, x, s]) => pr(k, x, 935, s || .5));
    if (o.hi) hp(h, o.hi, o.hs || .4);
    if (o.ai) hp(a, o.ai, o.as || .4);
    if (o.pre) await o.pre(h, a);
    enter(h); await sleep(1000);
    if (o.h) await HA[o.h](h, a);
    enter(a); await sleep(900);
    await AA[o.a || "wave"](a, h);
    await sleep(250);
  };
  const thunderPre = async () => { for (let i = 0; i < 2; i++) { const f = el("rect", { x: 0, y: 0, width: 1600, height: 1000, fill: "#FFFFFF", opacity: .8 }, propG); noise(.6, 200, .6); await sleep(140); f.remove(); await sleep(260); } };
  const ballIn = async (h, a) => { const b = pr("ball2", 1500, 900, .7); if (b) await tween(900, k => b.setAttribute("transform", `translate(${(1500 - 450 * k).toFixed(0)} ${(900 - 40 * Math.sin(k * Math.PI)).toFixed(0)}) rotate(${(-360 * k).toFixed(0)}) scale(.7)`)); };
  const spill = async h => { hp(h, "cupw", .35); await sleep(700); thud(); pr("milkpuddle", 760, 935, .7); surprise(h); markAbove(h, "ex"); await sleep(700); };
  const ON = {
    // ようちえん
    yohayou: R({ a: "wave" }), ysayonara: R({ a: "wave" }), yomukae: R({ a: "wave" }),
    ytoire: R({ h: "shiver", a: "nod" }), ykutsu: R({ fl: [["shoes", 760, .5]], h: "sad", a: "nod" }), yokawari: R({ ai: "cookies", a: "nod" }),
    yboushi: R({ h: "look", a: "nod" }), yitai: INTRO.fall, yirete: R({ a: "run" }), ymizu: R({ h: "tired", a: "nod" }),
    yjunban: R({ a: "run" }), ykashite: R({ ai: "blocks", a: "nod" }), yarigatou: R({ ai: "crayons", a: "nod" }),
    ygomen: R({ fl: [["castle", 900, .45]], pre: async (h) => { }, h: "ex", a: "fall" }), yoshiete: R({ hi: "origami", h: "think", a: "nod" }),
    ykowai: R({ pre: thunderPre, h: "shiver", a: "nod" }),
    // おうち
    yokiru: R({ h: "yawn", a: "wave" }), yitadaki: R({ fl: [["rice", 900, .5]], h: "joy", a: "nod" }), yofuro: R({ a: "point" }), yoyasumi: R({ h: "yawn", a: "nod" }),
    ydenwa: R({ hi: "phone", ai: "phone", h: "joy", a: "wave" }), ykoboshita: R({ pre: async h => { }, h: "ex", a: "nod" }),
    yhamigaki: R({ ai: "toothbrush", a: "point" }), yirasshai: R({ pre: async () => { if (typeof knock === "function") knock(); await sleep(500); }, a: "wave" }),
    ykatazuke: R({ fl: [["blocks", 820, .45], ["ball", 1000, .35]], a: "point" }), yehon: R({ ai: "ehon", a: "nod" }), ysamui: R({ h: "shiver", a: "nod" }),
    yonaka: R({ h: "sad", a: "nod" }), yatsui: R({ hi: "cupw", h: "ex", a: "run" }), yajimi: R({ ai: "ladle", a: "nod" }), yjuice: R({ h: "look", a: "nod" }), yyasai: R({ ai: "carrot", a: "nod" }),
    // こうえん
    ykonnichiwa: R({ a: "wave" }), yball: R({ pre: ballIn, a: "nod" }), ymotto: R({ h: "joy", a: "point" }), ytanoshikatta: R({ h: "joy", a: "nod" }),
    ytearai: R({ h: "look", a: "point" }), ychouchou: R({ fl: [["flowers", 900, .5]], h: "joy", a: "point" }), ydaijoubu: R({ a: "fall" }),
    ynamae: R({ a: "wave" }), ymazete: R({ fl: [["castle", 950, .45]], a: "nod" }), ymeni: R({ h: "tears", a: "run" }), yfumanaide: R({ fl: [["castle", 760, .45]], a: "run" }),
    ydouzo: R({ fl: [["shovel", 780, .45]], a: "nod" }), ykawatte: R({ a: "run" }), yoshite: R({ h: "joy", a: "nod" }), ytakai: R({ a: "climb" }), yyasumu: R({ a: "run", h: "tired" }),
    // おでかけ
    ykudasai: R({ fl: [["apple", 900, .5]], a: "nod" }), yshingou: R({ h: "ex", a: "point" }), ymaigo: R({ h: "tears", a: "nod" }), ytadaima: R({ a: "wave" }),
    yotsuri: R({ ai: "coin", a: "nod" }), ybutsukatta: INTRO.bump, ytsukareta: R({ h: "tired", a: "nod" }), yhoshii: R({ fl: [["toycar3", 820, .5]], h: "joy", a: "point" }),
    ygyuunyuu: R({ h: "look", a: "nod" }), ycart: R({ a: "point" }), yomoi: R({ hi: "fruitbag", hs: .45, h: "tired", a: "nod" }), yokashi: R({ fl: [["candy", 850, .5]], h: "joy", a: "nod" }),
    yyuzuru: R({ a: "nod" }), yshizuka: R({ a: "point" }), yorimasu: R({ a: "nod" }), ykippu: R({ hi: "ticket", a: "nod" }),
  };
  ON.ykoboshita = async (h, a) => { enter(h); await sleep(900); await spill(h); playMove(h, "sad"); enter(a); await sleep(900); };
  Object.assign(INTRO, ON);
  ["yitai", "ymeni", "ydaijoubu", "ymaigo", "ykowai", "yatsui", "ykoboshita", "ytoire", "ysamui", "ytsukareta", "ymizu", "ybutsukatta"].forEach(k => SOFT_INTRO.add(k));

  /* ---------- 盤（ことばすごろくの 形を つかう） ---------- */
  const sdef = (ground, sky, names, fills) => ({ ground, sky, names, fills });
  STAGE_DEF.yj_youchien = sdef("#FFF3D6", "#CFEAFB", ["げんかん", "げんかん", "おへや", "おへや", "おにわ", "おにわ", "おへや", "おにわ", "げんかん"], { げんかん: "#FFE3B3", おへや: "#FFD1D9", おにわ: "#DDF2D0", おむかえ: "#FFF1B8" });
  STAGE_DEF.yj_ouchi = sdef("#FFF3D6", "#CFEAFB", ["しんしつ", "だいどころ", "リビング", "リビング", "だいどころ", "おふろば", "リビング", "しんしつ", "しんしつ"], { しんしつ: "#ECE4FF", だいどころ: "#FFE9C7", リビング: "#FFE3B3", おふろば: "#D7ECFF", げんかん: "#FFF1B8", "ねる まえ": "#D9D2F5" });
  STAGE_DEF.yj_kouen = sdef("#DDF2D0", "#CFEAFB", ["ひろば", "ひろば", "すなば", "すなば", "ブランコ", "ブランコ", "ひろば", "ひろば", "ひろば"], { ひろば: "#DDF2D0", すなば: "#F6E2C8", ブランコ: "#D7ECFF", ゆうがた: "#FFD9B0" });
  STAGE_DEF.yj_odekake = sdef("#F6E2C8", "#CFEAFB", ["みち", "みち", "スーパー", "スーパー", "でんしゃ", "でんしゃ", "みち", "みち", "げんかん"], { みち: "#E9E4DA", スーパー: "#FFD1D9", でんしゃ: "#D7ECFF", げんかん: "#FFE3B3" });
  /* ようちえん：げんかん → おへや／おにわ（ちかみち）→ げんかん（おむかえ） */
  { const n = {}, pl = {}, nx = {};
    chain(["0", "1", "2", "3", "4", "f1"], [[200, 900], [400, 900], [600, 900], [800, 900], [1000, 900], [1200, 860]], "げんかん", n, pl); pl["3"] = pl["4"] = pl.f1 = "おへや";
    chain(["a1", "a2", "a3", "a4"], [[1400, 760], [1440, 600], [1300, 500], [1100, 470]], "おへや", n, pl);
    chain(["b1", "b2"], [[1100, 720], [920, 620]], "おにわ", n, pl);
    chain(["m1", "m2", "f2"], [[900, 470], [700, 500], [500, 480]], "おへや", n, pl);
    chain(["c1", "c2", "c3"], [[360, 380], [460, 250], [680, 220]], "おにわ", n, pl);
    chain(["d1"], [[700, 340]], "おにわ", n, pl);
    chain(["e1", "e2"], [[880, 240], [1080, 240]], "おむかえ", n, pl);
    n["15"] = [1290, 250, "goal"]; pl["15"] = "おむかえ"; n["0"].push("start"); n["4"].push("block");
    linkLine(nx, ["0", "1", "2", "3", "4", "f1", "a1", "a2", "a3", "a4", "m1", "m2", "f2", "c1", "c2", "c3", "e1", "e2", "15"]); linkLine(nx, ["f1", "b1", "b2", "m1"]); linkLine(nx, ["f2", "d1", "e1"]);
    BOARD.yj_youchien = { nodes: n, place: pl, next: nx, away: [1000, 760], style: (a, b) => ["b1", "b2", "d1"].includes(a) || ["b1", "d1"].includes(b) ? "park" : "classwood",
      labels: [["げんかん", 260, 990], ["おへや", 1460, 420], ["おにわ", 1000, 600], ["おにわ", 360, 160], ["おむかえ", 1080, 160]] }; }
  /* おうち：しんしつ（あさ）→ だいどころ → リビング → おふろば → しんしつ（よる） */
  { const n = {}, pl = {}, nx = {};
    chain(["0", "1", "2", "3", "4", "f1"], [[220, 880], [420, 900], [620, 900], [820, 900], [1020, 900], [1220, 880]], "しんしつ", n, pl); pl["2"] = pl["3"] = pl["4"] = pl.f1 = "だいどころ";
    chain(["a1", "a2", "a3"], [[1400, 760], [1420, 580], [1300, 420]], "だいどころ", n, pl);
    chain(["b1", "b2"], [[1120, 700], [1000, 560]], "リビング", n, pl);
    chain(["m1", "m2", "f2"], [[1100, 340], [880, 300], [660, 320]], "リビング", n, pl);
    chain(["c1", "c2", "c3"], [[440, 360], [300, 500], [380, 660]], "おふろば", n, pl); pl.c3 = "ねる まえ";
    chain(["d1"], [[620, 520]], "リビング", n, pl);
    n["15"] = [600, 700, "goal"]; pl["15"] = "ねる まえ"; n["0"].push("start"); n["4"].push("block");
    linkLine(nx, ["0", "1", "2", "3", "4", "f1", "a1", "a2", "a3", "m1", "m2", "f2", "c1", "c2", "c3", "15"]); linkLine(nx, ["f1", "b1", "b2", "m1"]); linkLine(nx, ["f2", "d1", "15"]);
    BOARD.yj_ouchi = { nodes: n, place: pl, next: nx, away: [1300, 760], style: (a, b) => ["b1", "b2", "d1"].includes(a) || ["b1", "d1"].includes(b) ? "mat" : "classwood",
      labels: [["しんしつ", 260, 990], ["だいどころ", 1470, 330], ["リビング", 880, 200], ["おふろば", 260, 300], ["ねる まえ", 430, 780]] }; }
  /* こうえん：ひろばを ぐるっと（とけいの まわりと おなじ 形）。すなばと ブランコの ちかみち */
  { const n = {}, pl = {}, nx = {}; const T = arcPts(800, 560, 600, 330, [150, 128, 106, 84, 62, 40, 18, -6]);
    chain(["0", "1", "2", "3", "4", "f1", "a1", "a2"], T, "ひろば", n, pl); pl["3"] = pl["4"] = pl.f1 = "すなば";
    chain(["a3", "a4", "a5"], arcPts(800, 560, 600, 330, [-30, -55, -80]), "ひろば", n, pl);
    chain(["b1", "b2"], [[1150, 600], [960, 560]], "すなば", n, pl);
    chain(["m1", "m2", "f2"], arcPts(800, 560, 600, 330, [-105, -130, -155]), "ブランコ", n, pl);
    chain(["c1", "c2"], arcPts(800, 560, 600, 330, [-180, -205]), "ゆうがた", n, pl);
    chain(["d1"], [[560, 420]], "ブランコ", n, pl);
    n["15"] = [800, 560, "goal"]; pl["15"] = "ゆうがた"; n["0"].push("start"); n["4"].push("block");
    linkLine(nx, ["0", "1", "2", "3", "4", "f1", "a1", "a2", "a3", "a4", "a5", "m1", "m2", "f2", "c1", "c2", "15"]); linkLine(nx, ["f1", "b1", "b2", "m1"]); linkLine(nx, ["f2", "d1", "15"]);
    BOARD.yj_kouen = { nodes: n, place: pl, next: nx, away: [300, 760], style: (a, b) => ["b1", "b2", "d1"].includes(a) || ["b1", "d1"].includes(b) ? "park" : "sidewalk",
      labels: [["ひろば", 300, 990], ["すなば", 900, 990], ["ひろば", 1480, 520], ["ブランコ", 800, 150], ["ゆうがた", 210, 500]] }; }
  /* おでかけ：いえ → みち → スーパー／でんしゃ → いえ（ただいま） */
  { const n = {}, pl = {}, nx = {};
    chain(["0", "1", "2", "3", "4", "f1"], [[200, 900], [400, 900], [600, 900], [800, 900], [1000, 900], [1200, 860]], "みち", n, pl); pl["3"] = pl["4"] = pl.f1 = "スーパー";
    chain(["a1", "a2", "a3", "a4"], [[1400, 760], [1440, 600], [1300, 500], [1100, 470]], "スーパー", n, pl);
    chain(["b1", "b2"], [[1100, 720], [920, 620]], "でんしゃ", n, pl);
    chain(["m1", "m2", "f2"], [[900, 470], [700, 500], [500, 480]], "でんしゃ", n, pl);
    chain(["c1", "c2", "c3"], [[360, 380], [460, 250], [680, 220]], "みち", n, pl);
    chain(["d1"], [[700, 340]], "でんしゃ", n, pl);
    chain(["e1", "e2"], [[880, 240], [1080, 240]], "げんかん", n, pl);
    n["15"] = [1290, 250, "goal"]; pl["15"] = "げんかん"; n["0"].push("start"); n["4"].push("block");
    linkLine(nx, ["0", "1", "2", "3", "4", "f1", "a1", "a2", "a3", "a4", "m1", "m2", "f2", "c1", "c2", "c3", "e1", "e2", "15"]); linkLine(nx, ["f1", "b1", "b2", "m1"]); linkLine(nx, ["f2", "d1", "e1"]);
    BOARD.yj_odekake = { nodes: n, place: pl, next: nx, away: [1000, 760], style: (a, b) => ["b1", "b2", "d1"].includes(a) || ["b1", "d1"].includes(b) ? "park" : (pl[a] === "みち" && pl[b] === "みち") ? "zebra" : "sidewalk",
      labels: [["いえ", 220, 990], ["スーパー", 1460, 420], ["でんしゃ", 1000, 600], ["みち", 360, 160], ["いえ", 1080, 160]] }; }
  Object.assign(BOARD_BG, {
    yj_youchien(L) { el("rect", { x: 0, y: 0, width: 1600, height: 1000, fill: "#E9F6DA" }, L); el("rect", { x: 0, y: 0, width: 1600, height: 140, fill: "#CFEAFB" }, L); cld(L, 260, 70); cld(L, 1300, 60, .8);
      kinder(L, 800, 760, .9); slideA(L, 1500, 380, .9); sandbox(L, 240, 640, .9); tree(L, 120, 900, .8); },
    yj_ouchi(L) { el("rect", { x: 0, y: 0, width: 1600, height: 1000, fill: "#FFF4DC" }, L); el("rect", { x: 140, y: 160, width: 1380, height: 820, rx: 40, fill: "#FFE9C7", ...S6(6) }, L);
      bigHouse(L, 800, 640, .8); txt(L, 800, 110, "まるシマの おうち", 44, { "text-anchor": "middle" }); },
    yj_kouen(L) { el("rect", { x: 0, y: 0, width: 1600, height: 1000, fill: "#DDF2D0" }, L); el("ellipse", { cx: 800, cy: 560, rx: 700, ry: 420, fill: "#CBEAB4", ...S6(6) }, L);
      sandbox(L, 800, 600, 1.2); swing(L, 1450, 300, .7); tree(L, 140, 220, .9); tree(L, 1500, 960, .8); },
    yj_odekake(L) { el("rect", { x: 0, y: 0, width: 1600, height: 1000, fill: "#F6E2C8" }, L); el("rect", { x: 0, y: 0, width: 1600, height: 140, fill: "#CFEAFB" }, L); cld(L, 300, 70);
      shop(L, 1300, 960, .8); train(L, 900, 760, .55); signal(L, 120, 760, .8); bigHouse(L, 1300, 140, .35); },
  });
  Object.entries(YJ_X.blocks).forEach(([st, b]) => { BLOCK_DEF[st] = { who: b.who, sleep: !!b.sleep, intro: ["p_blk_" + st, b.intro], say: ["blk_" + st, b.say], to: b.to, keys: b.keys, res: ["rs_" + st, b.res] }; SLEEPER_OF[st] = b.who; });
  Object.assign(EVENTS, YJ_X.events);

  /* ---------- メニュー：ようじばんの 4つだけ・ぜんぶ むりょう ---------- */
  STAGES.splice(0, STAGES.length,
    { id: "yj_youchien", name: "ようちえん", icon: "🏫", ready: true }, { id: "yj_ouchi", name: "おうち", icon: "🏠", ready: true },
    { id: "yj_kouen", name: "こうえん", icon: "🌳", ready: true }, { id: "yj_odekake", name: "おでかけ", icon: "🛒", ready: true });
  GENRES.splice(0, GENRES.length, ["youji", "🌱", "ようじばん", YJ.slice()]);
  YJ.forEach(id => PAY_FREE.add(id)); PAY.on = true; // むりょう（ぜんぶ ひらいた まま）
  Object.assign(BGM_LEN, { yj_youchien: BGM_LEN.asobiba, yj_ouchi: BGM_LEN.ouchi1, yj_kouen: BGM_LEN.kouen, yj_odekake: BGM_LEN.omise });
  if (typeof A2 !== "undefined") {
    A2.yj_youchien = (L, X) => { kinder(L, X(0), 250, .5); };
    A2.yj_ouchi = (L, X) => { bigHouse(L, X(0), 270, .55); };
    A2.yj_kouen = (L, X) => { swing(L, X(-.15), 270, .55); tree(L, X(.3), 270, .6); };
    A2.yj_odekake = (L, X) => { train(L, X(0), 250, .4); };
  }
  const st = document.createElement("style");
  st.textContent = `.start.menu .mlong,.start.menu .mmcard,.start.menu .mgenre,.start.menu .mgenres,.start.menu .mpay,.start.menu .mbuy,.start.menu #multiBtn,.start.menu .mmulti{display:none!important}
  .start.menu .m2back,.start.menu .m3pay{display:none!important}`;
  document.head.appendChild(st);
  // ジャンルは 1つ なので、メニューは はじめから 4つの コースを ならべる
  { const sm = showMenu; showMenu = function () { sm(); try { if (typeof m2Open === "function" && M2.home) m2Open("youji"); } catch (e) { } }; }
  try { if (document.getElementById("startBox")) showMenu(); } catch (e) { }
})();
