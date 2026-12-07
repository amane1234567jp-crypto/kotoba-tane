/* ================= 場面（のっぺらぼう） 2026-12-08 ================= */
function shadeHead(p, hy) { const k = el("ellipse", { cx: 0, cy: hy + 4, rx: 58, ry: 56, fill: "#0E1020", opacity: 0 }, p.head.g); p.shade = { v: 0 }; TICK.add(() => k.setAttribute("opacity", p.shade.v.toFixed(3))); }
function nightBase(g, id) { sky(g, id, "#070A1C", "#1E2340"); starField(g, 60, 420); moonNight(g, 1290, 300); }
function reveal(st, P, x, y, word) { // のっぺらぼう：かげを はらって つるりの かお → ズーム・フラッシュ・ゆれ
  const C = st.cam; P.shade.v = 0; P.nf.v = 1; flash(st.top, .95); boom(); C.cx = x; C.cy = y; C.z = 1.9; C.shake = 1.2;
  popWord(st.top, x, Math.max(300, y - 260), word, "#B8C8FF", 120); blip(180, 60, .9, "sawtooth", .08); }
const SCENES13 = {
  n_saka(g0) { const g = el("g", {}, g0); nightBase(g, "nsG"); el("path", { d: "M-200 430 Q300 400 800 420 Q1300 400 1800 430 L1800 470 L-200 470 Z", fill: "#14182A" }, g); // つつみの しげみ
    ishigaki(g, 460, 650); el("rect", { x: -200, y: 650, width: 2000, height: 160, fill: "#141C34" }, g); // おほり
    const rip = el("g", {}, g); for (let i = 0; i < 9; i++) el("path", { d: `M${1210 + (i % 3) * 30 - 40} ${670 + i * 14} h${80 - i * 6}`, ...NOF, stroke: "#FFF3B8", "stroke-width": 4, opacity: .5 - i * .04 }, rip);
    TICK.add(() => rip.setAttribute("transform", `translate(${(Math.sin(now() * 1.3) * 10).toFixed(1)} 0)`));
    el("path", { d: "M-200 800 L1800 770 L1800 1200 L-200 1200 Z", fill: "#3A3228", ...SK(5) }, g); el("path", { d: "M-200 812 L1800 782", ...NOF, stroke: "#2A2420", "stroke-width": 10 }, g); // さかみち
    willow(g, 260, 820, 1.1); const dark = fadeRect(el("g", {}, g), "#05060F", .25);
    const w = pup(g, makeHaha, 1080, 905, 1.05, -1); w.root.setAttribute("opacity", 0); noFace(w, -206); shadeHead(w, -206); w.sp.lean.t = 14; w.sp.sq.t = .86; const sl = el("g", {}, w.head.g); el("path", { d: "M-46 -214 Q-10 -236 50 -206 Q58 -170 30 -156 Q-20 -150 -50 -170 Z", fill: "#A0704A", ...SK(4) }, sl); [[-20, -190], [20, -180]].forEach(([x, y]) => el("path", { d: `M${x - 7} ${y} l14 0 M${x} ${y - 7} l0 14`, stroke: "#E8D2B0", "stroke-width": 3 }, sl)); w.sleeve = sl;
    const m = pup(g, makeUra, -260, 1000, 1.1, 1); chochin(m); noFace(m, -206); m.walkSpd = 10;
    return { m, w, dark, ...wb(g0), cam: camera(g) }; },
  n_yatai(g0) { const g = el("g", {}, g0); nightBase(g, "nyG"); mountains(g, [[620, 50, "#141A30", 3]]); el("path", { d: "M-200 760 L1800 760 L1800 1200 L-200 1200 Z", fill: "#2E2A26", ...SK(5) }, g);
    const yt = yatai(g, 1150, 930, .95); const dark = fadeRect(el("g", {}, g), "#05060F", .2);
    const sb = pup(g, makeJii, 1000, 1000, 1.05, 1); noFace(sb, -208, 60, 84, "#F2C9A0", 24); shadeHead(sb, -208); backHead(sb, -208); sb.back.v = 1;
    const m = pup(g, makeUra, -260, 1000, 1.1, 1); chochin(m); m.walkSpd = 12;
    const mj = mujina(g, 1150, 1000); mj.root.setAttribute("opacity", 0); const black = fadeRect(el("g", {}, g0), "#020205", 0);
    return { yt, sb, m, mj, dark, black, ...wb(g0), cam: camera(g) }; },
};
const ACTS_N = [
  async st => { const C = st.cam; C.z = 1.25; C.cx = 300; C.cy = 700; await tw(C, "cx", 1100, 3, ease.io); popWord(st.top, 800, 380, "きのくにざか", "#B8C8FF", 84); blip(220, 160, .8, "sine", .05); },
  async st => { const C = st.cam; C.cx = 1100; C.z = 1.25; await tw(C, "z", 1, 1.4); await tw(st.dark, "v", .5, 1.2); popWord(st.top, 800, 420, "しーん……", "#8A96C8", 70); },
  async st => { const M = st.m; await M.walkTo(500, 2.2); M.sp.head.t = 6; popWord(st.top, 500, 520, "いそげ いそげ", "#FFD27A", 56); },
  async st => { const M = st.m, W = st.w; M.x = 500; await tw({ v: 0 }, "v", 1, .1); let o = { v: 0 }; TICK.add(() => { W.root.setAttribute("opacity", o.v.toFixed(2)); if (o.v >= 1) return false; }); await tw(o, "v", 1, 1.4);
    M.surprise(); popWord(st.top, 520, 520, "おや？", "#FFD27A", 70); },
  async st => { const W = st.w; for (let i = 0; i < 4; i++) { W.sp.headY.vel -= 60; tear(st.fx, 1050, 700); await wait(.45); } popWord(st.top, 1080, 560, "しくしく", "#8EC8F0", 64); },
  async st => { const M = st.m; await M.walkTo(800, 1.6); M.face = 1; talk(M, 1.4); popWord(st.top, 760, 520, "もし……", "#FFD27A", 64); },
  async st => { const W = st.w, M = st.m; for (let i = 0; i < 3; i++) { W.sp.headY.vel -= 60; await wait(.4); } M.sp.head.t = 14; sweat(st.fx, 860, 640); },
  async st => { const M = st.m; M.x = 800; M.sp.armR.t = -60; talk(M, 1.6); popWord(st.top, 800, 500, "なかないで", "#FFD27A", 60); await wait(1.4); M.sp.armR.t = -20; },
  async st => { const W = st.w, C = st.cam; W.sleeve.setAttribute("opacity", 0); W.sp.sq.t = 1; W.shade.v = 1; W.nf.v = 1; await wait(.4); W.sp.lean.t = 0; await wait(.6); W.face = -1; W.sp.head.t = -10; C.cx = 1000; C.cy = 750; await tw(C, "z", 1.35, 2); blip(140, 110, 1.2, "sine", .06); },
  async st => { const W = st.w; W.root.setAttribute("opacity", 1); reveal(st, W, 1080, 680, "つるり……"); st.m.bigSurprise(st.top, 800, 560); },
  async st => { const M = st.m, C = st.cam; tw(C, "z", 1, .6); popWord(st.top, 760, 480, "ぎゃあああっ！", "#FF6B5E", 110); C.shake = .8; M.walkSpd = 18; M.face = 1; await M.walkTo(1900, 1.6); },
  async st => { const M = st.m, W = st.w, C = st.cam; C.z = 1; W.root.setAttribute("opacity", 0); M.x = -260; st.dark.v = .65; M.walkSpd = 18; for (let k = 0; k < 2; k++) { M.x = -260; await M.walkTo(1900, 1.5); } popWord(st.top, 800, 520, "はあ、はあ……", "#FFD27A", 72); },
  // そばやの やたい
  async st => { const C = st.cam, Y = st.yt; C.cx = 1150; C.cy = 700; C.z = .8; Y.lamp.v = .6; st.m.x = -300; await tw(C, "z", 1, 2); popWord(st.top, 1100, 420, "ぽつん", "#FFD27A", 72); },
  async st => { const M = st.m; await M.walkTo(640, 2); M.face = 1; popWord(st.top, 640, 520, "た、たすかった……", "#FFD27A", 56); },
  async st => { const M = st.m; M.x = 640; M.sp.lean.t = 30; await tw(M, "y", 1060, .5); M.sp.armR.t = -70; talk(M, 1.6); popWord(st.top, 640, 520, "へなへな……", "#FFD27A", 64); },
  async st => { const S = st.sb; S.face = 1; talk(S, 2); popWord(st.top, 1000, 520, "どう しなすった", "#C9B8A0", 56); },
  async st => { const M = st.m; M.sp.lean.t = 0; M.y = 1000; M.sp.armR.t = -150; M.sp.armL.t = 80; talk(M, 2); sweat(st.fx, 700, 640); M.hop(.5); popWord(st.top, 640, 500, "でたんだ！", "#FF6B5E", 80); },
  async st => { const S = st.sb; talk(S, 1.2); S.sp.head.t = 10; await tw(st.dark, "v", .45, 1.6); blip(120, 90, 1.4, "sine", .06); },
  async st => { const S = st.sb, C = st.cam; talk(S, 1.4); await wait(1.2); S.back.v = 0; S.shade.v = 1; S.nf.v = 1; S.face = -1; C.cx = 1000; C.cy = 760; await tw(C, "z", 1.35, 1.4); },
  async st => { const S = st.sb; reveal(st, S, 1000, 700, "つるーん！"); st.m.bigSurprise(st.top, 640, 560); },
  async st => { const C = st.cam; tw(C, "z", 1, .4); await wait(.4); st.yt.lamp.v = 0; st.m.lamp.v = 0; popWord(st.top, 800, 480, "ふっ……", "#8A96C8", 90); await tw(st.black, "v", .93, .5); },
  async st => { const B = st.black, M = st.m, J = st.mj; B.v = .93; st.yt.root.setAttribute("opacity", 0); st.sb.root.setAttribute("opacity", 0); st.yt.lamp.v = 0; await wait(.3); await tw(B, "v", .35, 1.2);
    J.root.setAttribute("opacity", 1); J.x = 1000; J.face = 1; J.run = 1; popWord(st.top, 1100, 560, "ケケケッ", "#C9B8A0", 80); await tw(J, "x", 1900, 1.4, ease.lin); M.sp.head.t = 20; sweat(st.fx, 700, 640); },
];
