/* ================= ほしぞら（ごほうび） =================
   1ページ よむごとに ほしが 1つ。はなまる＝おおきな きんいろ・◎＝きいろ・○＝ちいさな しろ。
   はじめて 1さつ よみおえると、その おはなしの せいざ が できる（ももたろう ざ＝もも の かたち）。
   おなじ おはなしを なんど よんでも ほしは ふえる → よぞらが にぎやかに なる。
   おつきさまは ほし 10こごとに みちていく（80こで まんげつ）。100こで あまのがわ、150こで ながれぼし。
   セーブ：localStorage「ondoku-ehon-sky」 */
const SKY_KEY = "ondoku-ehon-sky";
const SEIZA = { // せいざ（おはなし ごとに 10この ほしの いち と つなぎかた）
  momotaro: { name: "ももたろう ざ", pts: [[570, 130], [625, 180], [642, 255], [612, 328], [545, 372], [478, 352], [438, 285], [450, 212], [502, 160], [625, 105]],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 0], [0, 9]] },
  momotaro2: { name: "おに ざ", pts: [[930, 230], [985, 200], [1050, 205], [1095, 245], [1090, 320], [1040, 370], [970, 370], [920, 315], [960, 100], [1078, 112]], // おにの かお と 2ほんの つの
    lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 0], [0, 8], [8, 1], [2, 9], [9, 3]] },
  urashima: { name: "かめ ざ", pts: [[150, 470], [200, 430], [280, 420], [340, 455], [330, 510], [260, 530], [180, 515], [395, 440], [335, 570], [160, 560]], // こうら・あたま・ひれ
    lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 0], [3, 7], [4, 8], [6, 9]] },
  urashima2: { name: "たまてばこ ざ", pts: [[1240, 500], [1400, 500], [1400, 590], [1240, 590], [1228, 468], [1412, 468], [1320, 468], [1285, 428], [1355, 428], [1320, 590]], // はこ・ふた・ひも
    lines: [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [4, 0], [5, 1], [6, 7], [6, 8], [6, 9]] },
  kintaro: { name: "まさかり ざ", pts: [[110, 340], [150, 300], [195, 255], [240, 210], [228, 150], [282, 112], [345, 130], [358, 195], [305, 240], [288, 175]], // え と は
    lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 3], [9, 5]] },
  kintaro2: { name: "くま ざ", pts: [[700, 500], [745, 458], [830, 458], [875, 500], [865, 570], [788, 602], [712, 570], [712, 432], [862, 432], [788, 540]], // かお・みみ・はな
    lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 0], [1, 7], [7, 0], [2, 8], [8, 3], [9, 5]] },
  kintaro3: { name: "かぶと ざ", pts: [[470, 590], [490, 520], [540, 480], [600, 480], [650, 520], [670, 590], [520, 560], [620, 560], [500, 440], [640, 440]], // かぶと と 2ほんの つの
    lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [0, 6], [6, 7], [7, 5], [2, 8], [3, 9]] },
  pooh: { name: "はちみつ ざ", pts: [[980, 430], [1120, 430], [995, 465], [1105, 465], [968, 535], [1132, 535], [1000, 605], [1100, 605], [1050, 620], [1050, 395]], // つぼ
    lines: [[0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 6], [5, 7], [6, 8], [8, 7], [0, 9], [9, 1]] },
  // ここから さきの せいざは、ほしが ふえて そらが ひろがった ところ（はじめの がめんの そと）に おく
  pooh2: { name: "ほん ざ", pts: [[1650, 330], [1760, 360], [1870, 330], [1870, 470], [1760, 500], [1650, 470], [1680, 385], [1735, 400], [1785, 400], [1840, 385]], // ひらいた ほん
    lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [1, 4], [6, 7], [8, 9]] },
  pooh3: { name: "ふうせん ざ", pts: [[785, 110], [835, 140], [850, 200], [830, 260], [785, 285], [740, 260], [720, 200], [735, 140], [785, 305], [770, 380]],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 0], [4, 8], [8, 9]] },
};

// ゼンダじょうの とりこ（10さつ）：ほしが ふえて ひろがった そらの まわりに おく
const _sz = (name, cx, cy, pts, lines, k = 1) => ({ name, pts: pts.map(([x, y]) => [cx + x * k, cy + y * k]), lines });
Object.assign(SEIZA, {
  noppera: _sz("ちょうちん ざ", 1300, -1350, [[0, -90], [-50, -70], [-64, 0], [-50, 70], [0, 90], [50, 70], [64, 0], [50, -70], [0, -130], [0, 130]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 0], [8, 0], [4, 9]]),
  peter1: _sz("まど ざ", -300, -1300, [[-80, -80], [0, -80], [80, -80], [80, 0], [80, 80], [0, 80], [-80, 80], [-80, 0], [0, 0], [130, -130]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 0], [1, 8], [8, 5]]),
  peter2: _sz("ようせい ざ", 1750, -1550, [[0, 0], [-70, -60], [-110, 10], [-60, 40], [70, -60], [110, 10], [60, 40], [0, -40], [0, 60], [0, 110]], [[0, 1], [1, 2], [2, 3], [3, 0], [0, 4], [4, 5], [5, 6], [6, 0], [7, 0], [0, 8], [8, 9]]),
  peter3: _sz("かいぞくせん ざ", 3000, 150, [[-110, 40], [110, 40], [80, 90], [-80, 90], [-30, 40], [-30, -110], [40, 40], [40, -130], [80, -60], [-70, -40]], [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [6, 7], [7, 8], [5, 9]]),
  hana1: _sz("かぎ ざ", -1350, 120, [[-90, 0], [-60, -40], [-30, 0], [-60, 40], [0, 0], [40, 0], [80, 0], [110, 0], [80, 30], [110, 30]], [[0, 1], [1, 2], [2, 3], [3, 0], [2, 4], [4, 5], [5, 6], [6, 7], [6, 8], [7, 9]]),
  hana2: _sz("こまどり ざ", -1250, -800, [[-90, 0], [-40, -50], [20, -50], [60, -80], [90, -60], [70, -30], [60, 20], [0, 50], [-30, 90], [10, 90]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 0], [7, 8], [7, 9]]),
  hana3: _sz("はなぞの ざ", 2950, -700, [[0, 0], [0, -70], [60, -30], [40, 50], [-40, 50], [-60, -30], [0, 70], [0, 140], [-50, 110], [50, 110]], [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [6, 7], [7, 8], [7, 9]]),
  engine: _sz("きかんしゃ ざ", 1900, -420, [[-90, 40], [-90, -40], [-40, -40], [-40, -10], [40, -10], [60, -60], [80, -10], [90, 40], [-50, 60], [50, 60]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 0], [8, 9]]),
  sekai1: _sz("ちきゅう ざ", -700, -120, [[0, -90], [64, -64], [90, 0], [64, 64], [0, 90], [-64, 64], [-90, 0], [-64, -64], [0, 0], [40, -20]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 0], [8, 9]]),
  sekai2: _sz("ぞう ざ", 2350, 520, [[-80, 0], [-60, -60], [0, -80], [60, -60], [90, -20], [110, 40], [100, 90], [-60, 60], [-20, 60], [40, 60]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [0, 7], [3, 9]]),
  sekai3: _sz("とけい ざ", 800, -620, [[0, -90], [78, -45], [78, 45], [0, 90], [-78, 45], [-78, -45], [0, 0], [0, -55], [40, 0], [0, 30]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [6, 7], [6, 8]]),
  zenda1: _sz("かがみ ざ", -520, 220, [[-60, -80], [-60, -20], [-80, 60], [-40, 60], [60, -80], [60, -20], [40, 60], [80, 60], [-20, -40], [20, -40]], [[0, 1], [1, 2], [1, 3], [1, 8], [4, 5], [5, 6], [5, 7], [5, 9]]),
  zenda2: _sz("ワイン ざ", 2150, 180, [[-25, 80], [25, 80], [25, -10], [10, -40], [10, -90], [-10, -90], [-10, -40], [-25, -10], [0, -120], [0, 30]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 0], [5, 8], [8, 4], [7, 9], [9, 2]]),
  zenda3: _sz("かんむり ざ", 420, -320, [[-90, 40], [90, 40], [100, -50], [50, -5], [0, -70], [-50, -5], [-100, -50], [0, 40], [-50, 15], [50, 15]], [[0, 7], [7, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 0], [8, 9]]),
  zenda4: _sz("おしろ ざ", 1220, -320, [[-100, 60], [100, 60], [100, -40], [60, -40], [60, -100], [0, -140], [-60, -100], [-60, -40], [-100, -40], [0, -40]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 0], [3, 9], [9, 7]]),
  zenda5: _sz("ハート ざ", -330, -380, [[0, 80], [-70, 10], [-90, -40], [-60, -80], [-20, -70], [0, -40], [20, -70], [60, -80], [90, -40], [70, 10]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 0]]),
  zenda6: _sz("てがみ ざ", 1950, -380, [[-100, -60], [0, -60], [100, -60], [100, 60], [0, 60], [-100, 60], [0, 10], [-50, 35], [50, 35], [60, 40]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [0, 6], [6, 2], [7, 8]]),
  zenda7: _sz("ランプ ざ", -820, -120, [[-30, 60], [30, 60], [40, -10], [-40, -10], [0, -50], [-20, -30], [20, -30], [0, -90], [0, 20], [0, -10]], [[0, 1], [1, 2], [2, 3], [3, 0], [3, 5], [5, 4], [4, 6], [6, 2], [4, 7], [8, 9]]),
  zenda8: _sz("はしご ざ", 2450, -160, [[-30, -120], [-30, -40], [-30, 40], [-30, 120], [30, -120], [30, -40], [30, 40], [30, 120], [0, -170], [0, 170]], [[0, 1], [1, 2], [2, 3], [4, 5], [5, 6], [6, 7], [0, 4], [1, 5], [2, 6], [3, 7], [0, 8], [8, 4]]),
  zenda9: _sz("けん ざ", 820, -720, [[0, -150], [0, -90], [0, -30], [0, 30], [-50, 40], [50, 40], [0, 40], [0, 70], [0, 100], [0, -190]], [[9, 0], [0, 1], [1, 2], [2, 3], [3, 6], [4, 6], [6, 5], [6, 7], [7, 8]]),
  zenda10: _sz("ばら ざ", 1620, -820, [[0, -110], [-40, -80], [-40, -40], [0, -20], [40, -40], [40, -80], [0, 40], [0, 120], [-40, 60], [0, -70]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [3, 6], [6, 7], [6, 8], [9, 3]]),
});

// ちていりょこう（10さつ）：もっと そとがわの そら
Object.assign(SEIZA, {
  chitei1: _sz("あんごう ざ", -900, 420, [[-60, -40], [60, -40], [60, 40], [-60, 40], [-30, -10], [0, -20], [30, -10], [-30, 15], [0, 10], [30, 15]], [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [7, 8], [8, 9]]),
  chitei2: _sz("ふね ざ", 2550, 380, [[-100, 30], [100, 30], [80, 70], [-80, 70], [0, 30], [0, -120], [50, -40], [0, -40], [-40, 30], [40, 30]], [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7]]),
  chitei3: _sz("ロープ ざ", -100, -820, [[0, -120], [10, -80], [-10, -40], [10, 0], [-10, 40], [10, 80], [0, 120], [-30, 120], [30, 120], [0, -150]], [[9, 0], [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [7, 6], [6, 8]]),
  chitei4: _sz("しずく ざ", 2350, -650, [[0, -110], [-30, -50], [-55, 0], [-50, 50], [-20, 80], [20, 80], [50, 50], [55, 0], [30, -50], [0, 30]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 0]]),
  chitei5: _sz("ランタン ざ", -1050, -450, [[0, -100], [-40, -60], [40, -60], [-50, 30], [50, 30], [-40, 70], [40, 70], [0, -130], [0, -10], [0, 40]], [[7, 0], [0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 6], [5, 6], [8, 9]]),
  chitei6: _sz("きのこ ざ", 2700, -100, [[-110, -20], [-70, -80], [0, -110], [70, -80], [110, -20], [-25, -20], [25, -20], [-25, 100], [25, 100], [0, -60]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [5, 7], [6, 8], [7, 8]]),
  chitei7: _sz("いかだ ざ", 500, -1150, [[-100, 40], [100, 40], [100, 70], [-100, 70], [0, 40], [0, -120], [60, -60], [0, -50], [-60, 40], [60, 40]], [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7]]),
  chitei8: _sz("くびながりゅう ざ", 300, -1500, [[-120, 40], [-40, 70], [60, 60], [100, 20], [130, -40], [140, -110], [170, -130], [-150, 0], [-40, 10], [40, 10]], [[7, 0], [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [0, 8], [8, 9], [9, 3]]),
  chitei9: _sz("かみなり ざ", -700, -1000, [[20, -130], [-30, -50], [20, -50], [-40, 50], [10, 40], [-30, 130], [40, -130], [-10, -50], [30, -60], [-10, 40]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [0, 6]]),
  chitei10: _sz("かざん ざ", 2200, -1050, [[-150, 80], [150, 80], [40, -60], [-40, -60], [0, -60], [-30, -130], [0, -160], [30, -130], [-80, 10], [80, 10]], [[0, 8], [8, 3], [3, 4], [4, 2], [2, 9], [9, 1], [1, 0], [4, 5], [4, 6], [4, 7]]),
});
const inSeiza = (x, y) => Object.values(SEIZA).some(z => { const xs = z.pts.map(p => p[0]), ys = z.pts.map(p => p[1]); return x > Math.min(...xs) - 60 && x < Math.max(...xs) + 60 && y > Math.min(...ys) - 60 && y < Math.max(...ys) + 100; });
let STORY = "momotaro"; // いま よんで いる おはなし（setBook で かわる）
// ひきの 絵：ほし 30こ までは ちかくの 絵。そこから ふえる ほど ひいて、そらが ひろがる（すごろくの もり と おなじ）
const skyCam = n => n <= 30 ? 1 : Math.max(.3, 1 / Math.sqrt(1 + (n - 30) / 35));
let SKYZ = 1; // いまの カメラ（ほし・せんの 大きさを たもつ ため）
const toWorld = (x, y, z) => ({ x: 800 + (x - 800) / z, y: 1000 + (y - 1000) / z });
const toScreen = (x, y, z) => ({ x: 800 + (x - 800) * z, y: 1000 + (y - 1000) * z });
function loadSky() { try { const v = JSON.parse(localStorage.getItem(SKY_KEY)); if (v && v.stars) return v; } catch (e) { } return { total: 0, stars: [], seiza: {}, reads: {} }; }
function saveSky(v) { try { localStorage.setItem(SKY_KEY, JSON.stringify(v)); } catch (e) { } }
let SKY = loadSky();
const earned = []; // この かいで もらった ほし（kind）

/* ---------- よみながら：ほしが とんで いく ---------- */
const starPill = document.getElementById("starPill"), starNum = document.getElementById("starNum");
function showCount(n) { starNum.textContent = n; }
showCount(SKY.total);
const STAR_D = "M0 -50 L14 -16 L50 -12 L22 12 L31 48 L0 28 L-31 48 L-22 12 L-50 -12 L-14 -16 Z";
const STAR_COL = { 1: "#FFD25E", 2: "#FFE89A", 3: "#FFFFFF" };
function giveStar(kind) {
  earned.push(kind); SKY.total++; SKY.stars.push(newStarPos(kind)); saveSky(SKY);
  const from = stamp.getBoundingClientRect(), to = starPill.getBoundingClientRect();
  const s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", "-60 -60 120 120"); s.classList.add("flyStar");
  el("path", { d: STAR_D, fill: STAR_COL[kind], stroke: "#3B2E2A", "stroke-width": 7, "stroke-linejoin": "round" }, s);
  const sz = kind === 1 ? 90 : kind === 2 ? 72 : 56;
  Object.assign(s.style, { left: (from.left + from.width / 2 - sz / 2) + "px", top: (from.top + from.height / 2 - sz / 2) + "px", width: sz + "px", height: sz + "px" });
  document.body.appendChild(s); blip(900, 1500, .25, "triangle", .06);
  requestAnimationFrame(() => requestAnimationFrame(() => { s.style.transform = `translate(${to.left + to.width * .22 - from.left - from.width / 2 + sz / 2}px, ${to.top + to.height / 2 - from.top - from.height / 2}px) scale(.35) rotate(360deg)`; }));
  setTimeout(() => { s.remove(); showCount(SKY.total); starPill.classList.remove("pop"); void starPill.offsetWidth; starPill.classList.add("pop"); blip(1200, 1800, .12, "sine", .07); }, 950);
}
function newStarPos(kind) { // あいて いる ところに ほしを おく（せいざ・おつきさまと かさならない）。ひろがった そら ぜんたいを つかう
  const z = skyCam(SKY.total); let best = null;
  for (let k = 0; k < 90; k++) { /* 30かいで 見つからなければ せいざの よけを やめる。それでも だめなら どこかに かならず おく */
    const p = toWorld(70 + Math.random() * 1460, 50 + Math.random() * 560, z), x = p.x, y = p.y;
    if (k >= 30 && best) break; // せいざを よけた ばしょが あれば それで きまり
    if (k < 30 && inSeiza(x, y)) continue; // せいざの ばしょ
    if (k >= 60) { best = { x, y, d: 0 }; break; }
    const q = toScreen(x, y, z); if (q.x > 1150 && q.y < 330) continue; // おつきさま（がめんに こてい）の ばしょ
    const d = Math.min(9999, ...SKY.stars.map(s => Math.hypot(s.x - x, s.y - y)));
    if (!best || d > best.d) best = { x, y, d };
  }
  return { x: Math.round(best.x), y: Math.round(best.y), k: kind };
}

/* ---------- ゴールの あと：よぞらを 見る ---------- */
const skyEl = document.getElementById("sky"), sv = document.getElementById("skySvg");
function drawMoon(g, total) {
  const ph = Math.min(8, Math.floor(total / 10)), R = 70 + Math.min(30, total / 5); // みちる ほど すこし おおきく
  const m = el("g", { transform: "translate(1330 170)" }, g);
  el("circle", { r: R + 40, fill: gradR("moonGlow", [[0, "#FFF6C8", .5], [1, "#FFF6C8", 0]]) }, m);
  el("circle", { r: R, fill: "#2A3560" }, m); // まだ ひかって いない ところ
  const cp = el("clipPath", { id: "moonClip" }, defs); el("circle", { r: R }, cp);
  const lit = el("g", { "clip-path": "url(#moonClip)" }, m);
  if (ph >= 8) el("circle", { r: R, fill: "#FFF3B8" }, lit);
  else { // みかづき → はんげつ → まんげつ（ひかる ぶぶんを えがく）
    const k = ph / 8; // 0〜1
    el("circle", { r: R, fill: "#FFF3B8" }, lit);
    el("ellipse", { cx: -R * (k * 2.2), cy: 0, rx: R * (1.02 + k * .2), ry: R * 1.05, fill: "#2A3560" }, lit);
    if (ph === 0) el("path", { d: `M${R * .55} ${-R * .8} Q${R * 1.05} 0 ${R * .55} ${R * .8} Q${R * .8} 0 ${R * .55} ${-R * .8} Z`, fill: "#FFF3B8" }, m);
  }
  [[-20, -14, 12], [18, 22, 9], [-8, 30, 6]].forEach(([x, y, r]) => el("circle", { cx: x * R / 70, cy: y * R / 70, r: r * R / 70, fill: "#000", opacity: .06 }, lit));
  el("circle", { r: R, fill: "none", stroke: "#F2E3A0", "stroke-width": 3, opacity: .8 }, m);
  return m;
}
function starShape(g, x, y, kind, big = 1) {
  const s = el("g", { transform: `translate(${x} ${y})` }, g), sc = (kind === 1 ? .34 : kind === 2 ? .26 : .18) * big;
  el("circle", { r: 60 * sc * 1.6, fill: gradR("starGlow" + kind, [[0, STAR_COL[kind], .55], [1, STAR_COL[kind], 0]]) }, s);
  const p = el("path", { d: STAR_D, fill: STAR_COL[kind], transform: `scale(${sc})` }, s);
  const ph = Math.random() * 6, glow = s.firstChild; TICK.add(dt => { const tw = 1 + Math.sin(now() * 2.4 + ph) * .14, keep = 1 / Math.pow(SKYZ, .65); // ひいても ほしが ちいさく なりすぎない
    p.setAttribute("transform", `scale(${(sc * tw * keep).toFixed(3)})`); glow.setAttribute("transform", `scale(${keep.toFixed(3)})`); });
  return s;
}
async function openSky(viewOnly = false) {
  // この かいで よんだ ほしの ばしょ：はじめて なら せいざ、2かいめ から は あいて いる ところ
  const first = !viewOnly && !SKY.seiza[STORY] && earned.length >= SEIZA[STORY].pts.length;
  if (!viewOnly) SKY.reads[STORY] = (SKY.reads[STORY] || 0) + 1;
  const newIdx = SKY.stars.length - earned.length;
  if (first) { SEIZA[STORY].pts.forEach(([x, y], i) => { if (SKY.stars[newIdx + i]) { SKY.stars[newIdx + i].x = x; SKY.stars[newIdx + i].y = y; SKY.stars[newIdx + i].z = STORY; } }); SKY.seiza[STORY] = true; }
  saveSky(SKY);
  TICK = new Set(); sv.innerHTML = ""; skyEl.classList.add("on"); speaker = null;
  const zEnd = skyCam(SKY.total), zOld = skyCam(newIdx); SKYZ = zEnd < 1 ? Math.min(1, zOld + .25) : 1; // ひろい そらは すこし ちかくから はじめて ひいていく
  const bg = el("g", {}, sv); // がめんに こてい：そらの いろ・あまのがわ・おつきさま
  el("rect", { x: -100, y: -100, width: 1800, height: 1200, fill: gradL("nightG", [[0, "#141B3D"], [.7, "#2B3C77"], [1, "#5A5A8E"]]) }, bg);
  if (SKY.total >= 100) el("path", { d: "M-100 700 Q400 300 900 260 Q1300 230 1700 -60 L1700 120 Q1300 380 900 420 Q400 460 -100 900 Z", fill: "#BFC8FF", opacity: .13 }, bg);
  const g = el("g", {}, sv); // せかい（カメラで ひく）
  TICK.add(() => { g.setAttribute("transform", `translate(800 1000) scale(${SKYZ.toFixed(4)}) translate(-800 -1000)`); });
  // むかしの ほし（もう ある ぶん）
  const old = el("g", {}, g), fresh = el("g", {}, g), lines = el("g", {}, g);
  for (let i = 0; i < newIdx; i++) { const s = SKY.stars[i]; starShape(old, s.x, s.y, s.k); }
  // できて いる せいざの せん（まえの かい まで）
  Object.keys(SKY.seiza).forEach(id => { if (id === STORY && first) return; const z = SEIZA[id]; z.lines.forEach(([a, b]) => el("path", { d: `M${z.pts[a][0]} ${z.pts[a][1]} L${z.pts[b][0]} ${z.pts[b][1]}`, stroke: "#CFE0FF", "stroke-width": 3, opacity: .35, "stroke-dasharray": "2 10", "stroke-linecap": "round", "vector-effect": "non-scaling-stroke" }, lines)); });
  // ひろい やまなみ と むら（ひくと いえの あかりが ふえて 見える）
  let d = "M-9000 3000 L-9000 760"; for (let x = -9000; x < 10600; x += 260) d += ` Q${x + 130} ${700 + ((x / 260) % 3) * 22} ${x + 260} ${760 - ((x / 260) % 2) * 20}`; d += " L10600 3000 Z";
  el("path", { d, fill: "#141A33" }, g);
  [[1150, 800, .32], [1900, 790, .3], [200, 800, .3], [2700, 800, .3], [-700, 790, .28], [3600, 800, .3], [-1700, 800, .3]].forEach(([x, y, s]) => { house(el("g", { opacity: .9 }, g), x, y, s); el("rect", { x: x - 15, y: y - 65, width: 30, height: 30, fill: "#FFD98A" }, g); });
  const moon = drawMoon(bg, newIdx);
  if (SKY.total >= 150) { const sh = el("path", { d: "M0 0 L-160 60", stroke: "#FFFFFF", "stroke-width": 4, "stroke-linecap": "round", opacity: 0 }, bg); let t = 0; TICK.add(dt => { t += dt; const k = (t % 5) / 1.2; sh.setAttribute("opacity", k < 1 ? (1 - k).toFixed(2) : 0); sh.setAttribute("transform", `translate(${1300 - k * 500} ${120 + k * 180})`); }); }
  const pony = makeChar("pony"); const pg = el("g", {}, sv); pg.appendChild(pony.root); place(pony, 230, 980, .62); pony.face = 1;
  const shima = makeChar("shima"); pg.appendChild(shima.root); place(shima, 420, 975, .6); shima.face = 1;
  TICK.add(dt => { if (speaker === PONY) pony.speakingLevel = PONY.speakingLevel; [pony, shima].forEach(c => { try { drawChar(c, dt, false); } catch (e) { } }); });
  if (SKYZ !== zEnd) { await sleep(400); const cam = { z: SKYZ }; let t = 0; await new Promise(res => TICK.add(dt => { t += dt; const kk = Math.min(1, t / 2.6); SKYZ = cam.z + (zEnd - cam.z) * ease.io(kk); if (kk >= 1) { res(); return false; } })); } // ゆっくり ひいて いく
  await sleep(600);
  // すごろくの たねまき と おなじ：まるシマが もらった ほしを ひとつずつ そらへ なげる（ドレミの おと）
  if (earned.length) {
    await speak("p_nageru", SCRIPT.pony.p_nageru);
    const PENTA = [523.25, 587.33, 659.25, 783.99, 880, 1046.5], iv = Math.max(220, 560 - earned.length * 20), flights = [];
    for (let i = 0; i < earned.length; i++) {
      const s = SKY.stars[newIdx + i], w0 = toWorld(470, 820, SKYZ), sx = w0.x, sy = w0.y;
      shima.armR.t = -150; shima.armL.t = 40; if (i % 2 === 0) jump(shima, .35); setTimeout(() => { shima.armR.t = 0; shima.armL.t = 0; }, 260);
      blip(500, 900, .1, "triangle", .05);
      const st2 = starShape(fresh, sx, sy, s.k, 1); st2.setAttribute("opacity", 0);
      flights.push(new Promise(res => { let t = 0; const dur = .8;
        TICK.add(dt => { t += dt; const kk = Math.min(1, t / dur), e = ease.out(kk);
          st2.setAttribute("opacity", 1); st2.setAttribute("transform", `translate(${(sx + (s.x - sx) * e).toFixed(1)} ${(sy + (s.y - sy) * e - Math.sin(kk * Math.PI) * 140 / SKYZ).toFixed(1)}) rotate(${(kk * 540).toFixed(0)}) scale(${(.5 + .5 * kk).toFixed(3)})`);
          if (kk >= 1) { st2.setAttribute("transform", `translate(${s.x} ${s.y}) scale(1.3)`); sparkleBurst(fresh, s.x, s.y, 6, ["#FFF1A8", "#FFFFFF"]); st2.setAttribute("transform", `translate(${s.x} ${s.y})`);
            const f = PENTA[i % 6] * (i >= 6 ? 2 : 1); blip(f, f * 1.01, .14, "triangle", .08); setTimeout(() => blip(f * 1.5, f * 1.5, .08, "sine", .05), 60); res(); return false; } }); }));
      await sleep(iv);
    }
    await Promise.all(flights);
  }
  await sleep(500);
  if (first) { // せいざが できる
    const z = SEIZA[STORY];
    for (const [a, b] of z.lines) { const p = el("path", { d: `M${z.pts[a][0]} ${z.pts[a][1]} L${z.pts[b][0]} ${z.pts[b][1]}`, stroke: "#FFF1A8", "stroke-width": 5, "stroke-linecap": "round", opacity: .85, "vector-effect": "non-scaling-stroke" }, lines); drawIn(p, .22); await sleep(150); }
    const xs = z.pts.map(p => p[0]), ys = z.pts.map(p => p[1]);
    const lab = el("text", { x: (Math.min(...xs) + Math.max(...xs)) / 2, y: Math.max(...ys) + 85, "text-anchor": "middle", "font-size": (54 / Math.pow(SKYZ, .7)).toFixed(0), "font-family": "Mochiy Pop One, sans-serif", fill: "#FFF1A8" }, g); lab.textContent = z.name;
    chime(); await speak("p_seiza", SCRIPT.pony.p_seiza);
  } else if (earned.length) await speak("p_hoshi", SCRIPT.pony.p_hoshi);
  // おつきさまが みちる
  const before = Math.min(8, Math.floor(newIdx / 10)), after = Math.min(8, Math.floor(SKY.total / 10));
  if (after > before) { await sleep(300); moon.remove(); const m2 = drawMoon(bg, SKY.total); let t = 0; TICK.add(dt => { t += dt; const s = ease.back(Math.min(1, t / .6)); m2.setAttribute("transform", `translate(1330 170) scale(${(.6 + .4 * s).toFixed(3)})`); if (t > .6) return false; }); chime(); await speak("p_tsuki", SCRIPT.pony.p_tsuki); }
  await sleep(800);
}
function viewSky() { earned.length = 0; return openSky(true).then(() => { document.getElementById("skyClose").style.display = "block"; }); }
