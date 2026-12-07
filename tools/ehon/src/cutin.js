/* ================= 劇画カットイン =================
   人形劇の 人物の うしろに、ekaki で 描いた 劇画調の 顔アップの コマを ななめに さしこむ。
   cutIn(st, who, file, sfx, opt)
     who  … コマを うしろに いれたい パペット（配列も可。いちばん おくの パペットの うしろに はいる）
     file … img/ の 画像
     sfx  … 擬音（「ズギャーーーン！」など）
     opt  … x, y（コマの 中心）, w, h, skew, rot, from（-1 左から / 1 右から）, hold（びょう）,
             col（擬音の 色）, sx, sy（擬音の 位置）, sfxRot, dark（まわりを くらく するか）, tone（色合い） */
const CUT_FILES = ["m_cut_baa.jpg", "m_cut_jiibaa.jpg", "m_cut_oni.jpg", "m_cut_onicry.jpg", "m_cut_otomo.jpg"];
let _cutN = 0;
function cutIn(st, who, file, sfx, opt = {}) {
  const list = (Array.isArray(who) ? who : [who]).filter(p => p && p.root && p.root.parentNode);
  const host = list.length ? list[0].root.parentNode : st.fx;
  let first = null; // いちばん おくに いる パペット（DOM で さき）
  for (const c of host.children) if (list.some(p => p.root === c)) { first = c; break; }
  const x = opt.x ?? 800, y = opt.y ?? 490, w = opt.w ?? 660, h = opt.h ?? 400, sk = opt.skew ?? 70, from = opt.from ?? -1;
  const id = "cut" + (++_cutN);
  const g = el("g", { opacity: 0 });
  // 色合わせフィルターの かかった 層の 中に いれると 毎フレーム フィルター計算に なって おもい → 層の すぐ うしろに おく
  let lay = host, filt = null; for (let n = host; n && n !== st.top && n.tagName !== "svg"; n = n.parentNode) if (n.getAttribute && n.getAttribute("filter")) filt = n;
  if (filt) filt.parentNode.insertBefore(g, filt); else host.insertBefore(g, first);
  // まわりの 集中線（くろい とげ）
  const burst = el("g", { opacity: 0 }, g);
  for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2 + Math.random() * .05, r0 = 300 + Math.random() * 120, r1 = 1300, d = .016 + Math.random() * .022;
    el("path", { d: `M${(Math.cos(a) * r0).toFixed(1)} ${(Math.sin(a) * r0 * .7).toFixed(1)} L${(Math.cos(a - d) * r1).toFixed(1)} ${(Math.sin(a - d) * r1 * .7).toFixed(1)} L${(Math.cos(a + d) * r1).toFixed(1)} ${(Math.sin(a + d) * r1 * .7).toFixed(1)} Z`, fill: "#1C1512" }, burst); }
  // コマ（へいこうしへんけい）
  const panel = el("g", {}, g);
  const pts = [[-w / 2 + sk, -h / 2], [w / 2 + sk, -h / 2], [w / 2 - sk, h / 2], [-w / 2 - sk, h / 2]];
  const P = (o = 0) => pts.map(([px, py]) => `${px + Math.sign(px) * o},${py + Math.sign(py) * o}`).join(" ");
  el("polygon", { points: P(22), fill: "#1C1512", transform: "translate(14 16)", opacity: .45 }, panel); // かげ
  el("polygon", { points: P(16), fill: "#FFFFFF" }, panel);
  const cp = el("clipPath", { id }, panel); el("polygon", { points: P(0) }, cp);
  const imgG = el("g", { "clip-path": `url(#${id})` }, panel);
  el("rect", { x: -w / 2 - sk, y: -h / 2, width: w + sk * 2, height: h, fill: "#F3E6CF" }, imgG);
  const iw = w + sk * 2; el("image", { href: PAINT_DIR + file, x: -iw / 2 * 1.12, y: -iw / 2 * 1.12 + (opt.iy ?? 0), width: iw * 1.12, height: iw * 1.12, preserveAspectRatio: "xMidYMid slice" }, imgG);
  if (opt.tone) el("rect", { x: -iw, y: -iw, width: iw * 2, height: iw * 2, fill: opt.tone, opacity: .16, style: "mix-blend-mode:multiply" }, imgG);
  el("polygon", { points: P(0), fill: "none", stroke: "#1C1512", "stroke-width": 12, "stroke-linejoin": "miter" }, panel);
  // 擬音（コマより まえ、st.top に）
  const sx = opt.sx ?? x - from * 120, sy = opt.sy ?? y - h / 2 + 95;
  const sg = el("g", { opacity: 0 }, st.top || st.fx);
  const size = opt.size ?? 128, chars = [...sfx];
  const tx = el("text", { x: 0, y: 0, "text-anchor": "middle", "font-size": size, "font-family": "Mochiy Pop One, sans-serif", "font-weight": 900,
    fill: opt.col || "#FFE14D", stroke: "#1C1512", "stroke-width": 22, "paint-order": "stroke", "stroke-linejoin": "round", "letter-spacing": -8 }, sg);
  chars.forEach((ch, i) => { const s = el("tspan", { dy: i ? (i % 2 ? -10 : 10) : 0 }, tx); s.textContent = ch; });
  const k = { t: 0 }, hold = opt.hold ?? 2.3, rot = opt.rot ?? -4, srot = opt.sfxRot ?? -8;
  // おと・ひかり・ゆれ
  flash(st.top || st.fx, .7); if (st.cam) st.cam.shake = Math.max(st.cam.shake, .9);
  if (opt.sound !== false) { boom(); blip(1400, 200, .25, "square", .07); }
  burst.setAttribute("transform", `translate(${x} ${y})`); // 集中線は うごかさない
  const bop = opt.dark === false ? .35 : .55;
  TICK.add(dt => {
    k.t += dt; const t = k.t, out = Math.max(0, (t - hold) / .3);
    if (t > .62 && out === 0) return; // まんなかの あいだは なにも かきかえない（かるく）
    const a = Math.min(1, t / .22), e = ease.out(a);
    const ox = from * 900 * (1 - e) - from * out * 120, sc = (.7 + .3 * ease.back(a)) * (1 + out * .08);
    g.setAttribute("opacity", Math.max(0, 1 - out).toFixed(3));
    panel.setAttribute("transform", `translate(${(x + ox).toFixed(1)} ${y}) rotate(${rot}) scale(${sc.toFixed(3)})`);
    burst.setAttribute("opacity", (Math.min(1, t / .15) * bop * (1 - out)).toFixed(3));
    const sa = Math.min(1, Math.max(0, (t - .12) / .2)), ss = sa < 1 ? .4 + .6 * ease.back(sa) : 1, jit = t < .55 ? Math.sin(t * 50) * 3 : 0;
    sg.setAttribute("opacity", (sa * Math.max(0, 1 - out)).toFixed(3));
    sg.setAttribute("transform", `translate(${(sx + jit).toFixed(1)} ${(sy - jit).toFixed(1)}) rotate(${srot}) scale(${(ss * (1 + out * .2)).toFixed(3)})`);
    if (t > hold + .32) { g.remove(); sg.remove(); return false; }
  });
  return g;
}
