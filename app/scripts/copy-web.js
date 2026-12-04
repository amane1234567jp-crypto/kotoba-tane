// ゲーム本体（../index.html）を アプリ用に assets/web/index.html へ うつす。
// ・Google Fonts は ネットが ないと よめないので、ゲームで つかう 文字が ふくまれる 分だけ フォントを html に うめこむ
// ・ウェブ版 だけの しくみ（service worker・manifest）は はずす
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "../.."), OUT = path.resolve(__dirname, "../assets/web");
// アプリに 入れる ゲーム本体は、あまねさんが OK した 版（app/web_commit.txt の コミット）に 固定する（2026-11-02）。
// 公開ページの 最新版を そのまま アプリに 入れない。新しい 版を 入れる ときは web_commit.txt を かきかえる。
// テスト版（app/BUILD が preview）だけ、音声認識の 記録を 開発用の データベースに 自動で おくる（2026-12-04）
const DIAG = (() => { try { return /preview/.test(fs.readFileSync(path.resolve(__dirname, "../BUILD"), "utf8").replace(/#.*/, "")); } catch (e) { return false; } })();
const pin = (() => { try { return fs.readFileSync(path.resolve(__dirname, "../web_commit.txt"), "utf8").trim(); } catch (e) { return ""; } })();
// 2026-11-04 から ゲーム本体は game.html（index.html は ウェブ版の ロードがめん）。古い 版は index.html が 本体
const gitShow = f => require("child_process").execSync(`git show ${pin}:${f}`, { cwd: ROOT, maxBuffer: 1 << 28, stdio: ["ignore", "pipe", "ignore"] }).toString("utf8");
let html = pin ? (() => { try { return gitShow("game.html"); } catch (e) { return gitShow("index.html"); } })()
  : fs.readFileSync(path.join(ROOT, fs.existsSync(path.join(ROOT, "game.html")) ? "game.html" : "index.html"), "utf8");
console.log("web:", pin || "(いまの index.html)");
const used = new Set([...html].map(c => c.codePointAt(0)));
function fontCss(pkg, family, weights) {
  const dir = path.dirname(require.resolve(`@fontsource/${pkg}/package.json`)); let css = "", n = 0, bytes = 0;
  for (const w of weights) {
    const src = fs.readFileSync(path.join(dir, `${w}.css`), "utf8");
    for (const block of src.match(/@font-face\s*{[^}]*}/g) || []) {
      const ur = (block.match(/unicode-range:\s*([^;]+);/) || [])[1]; const file = (block.match(/url\(\.\/files\/([^)]+\.woff2)\)/) || [])[1]; if (!file) continue;
      if (ur) { const hit = ur.split(",").some(r => { const m = r.trim().replace(/^U\+/i, "").split("-"); const a = parseInt(m[0].replace(/\?/g, "0"), 16), b = m[1] ? parseInt(m[1], 16) : parseInt(m[0].replace(/\?/g, "F"), 16);
        for (const c of used) if (c >= a && c <= b) return true; return false; }); if (!hit) continue; }
      const data = fs.readFileSync(path.join(dir, "files", file)); bytes += data.length; n++;
      css += `@font-face{font-family:'${family}';font-style:normal;font-display:swap;font-weight:${w};src:url(data:font/woff2;base64,${data.toString("base64")}) format('woff2');${ur ? `unicode-range:${ur};` : ""}}\n`;
    } }
  console.log(family, n, "files", (bytes / 1e6).toFixed(2), "MB"); return css; }
const css = fontCss("mochiy-pop-one", "Mochiy Pop One", [400]) + fontCss("zen-maru-gothic", "Zen Maru Gothic", [500, 700]);
const before = html.length;
html = html.replace(/<link[^>]*fonts\.googleapis\.com[^>]*>/g, "").replace(/<link[^>]*fonts\.gstatic\.com[^>]*>/g, "").replace(/<link rel="manifest"[^>]*>/, "");
html = html.replace("</head>", `<style>${css}</style>\n<script>window.KT_IN_APP = window.KT_IN_APP !== false;</script>\n</head>`);
// 2026-12-04：ゲーム本体を アプリの 中（file://）から よむと、よみこみが はやすぎて、アプリが さしこむ しくみ（音声認識・マイクの さしかえ）より
//   さきに ゲームが うごきだし、「音声認識なし」と きめて しまって いた（おとなが ボタンで 判定する 画面が でた）。
//   → ページの いちばん はじめで、Android なら 音声認識の 入口（あとで アプリの ものに つながる）と マイクの さしかえを して おく。
//   アプリの 窓口（KT_APP：買いもの・おわる など）と 声の パックの よみこみも、しくみが そろうまで まって から つなぐ（起動時の 購入確認が ぬけない ように）。
html = html.replace("<head>", `<head><script>(function(){var A=/Android/i.test(navigator.userAgent);window.KT_IN_APP=A;
var W=function(){return new Promise(function(r){(function c(){if(window.__KT_READY)r();else setTimeout(c,40);})();});};
if(!window.KT_APP){window.KT_APP={platform:A?"android":"ios"};["buy","restore","owned","exit","audioReset"].forEach(function(k){window.KT_APP[k]=function(){return W().then(function(){return window.KT_APP[k]();});};});}
var f0=window.fetch;window.fetch=function(u){if(!window.__KT_READY&&typeof u==="string"&&/(^|\\/)packs\\//.test(u)){var me=this,a=arguments;return W().then(function(){return window.fetch.apply(me,a);});}return f0.apply(this,arguments);};
var LG=[];var L=function(m){LG.push(new Date().toISOString().slice(11,19)+" "+m);if(LG.length>40)LG.shift();(function c(n){if(window.__ktLog)window.__ktLog(m);else if(n<100)setTimeout(function(){c(n+1);},100);})(0);};
addEventListener("load",function(){try{L("srinit SRC="+(typeof SRC==="function"?(SRC===window.__KT_SREC?"app":(SRC.toString().indexOf("__KT_SREC")>=0?"stub":"native")):typeof SRC)+" usable="+srUsable+" fail="+document.body.classList.contains("srfail"));
var s0=srStatus;srStatus=function(x){if(x==="off"){if(window.__ktDiagSend)setTimeout(function(){window.__ktDiagSend("音声認識が止まった");},0);}if(x==="off")L("srStatus off "+String(new Error().stack||"").split("\\n").slice(1,4).join(" | ").slice(0,300));return s0.apply(this,arguments);};}catch(e){L("srinit err "+e.message);}});
${DIAG ? `var DS={};window.__ktDiagSend=function(why){if(DS[why])return;DS[why]=1;setTimeout(function(){var go=function(nat){try{var pl=[];try{pl=JSON.parse(localStorage.getItem(LOG_KEY)||"[]").slice(-25);}catch(e){}
fetch("https://rlqeoyvevaglwngxtvrw.supabase.co/rest/v1/kt_reports",{method:"POST",headers:{"Content-Type":"application/json",apikey:"sb_publishable_y30RlP3UI_NVyH8RRfydHA_UFDIMaRv",Prefer:"return=minimal"},body:JSON.stringify({body:"[自動・テスト版] "+why,ctx:{auto:1,ua:navigator.userAgent.slice(0,200),stage:(typeof curStage!=="undefined"?curStage:""),srUsable:(typeof srUsable!=="undefined"?srUsable:null),fail:document.body.classList.contains("srfail"),page:LG,native:nat||null,log:pl,at:new Date().toISOString()}})}).catch(function(){});}catch(e){}};
W().then(function(){try{window.KT_APP.dbg().then(go,function(){go(null);});}catch(e){go(null);}});},why==="起動"?6000:1500);};
addEventListener("load",function(){window.__ktDiagSend("起動");});` : ""}
if(!A)return;
if(!window.__KT_SREC){var S=function(){var R=window.__KT_SREC;if(!R)throw new Error("sr not ready");return new R();};window.SpeechRecognition=window.webkitSpeechRecognition=S;}
if(navigator.mediaDevices)navigator.mediaDevices.getUserMedia=function(){return Promise.resolve(new MediaStream());};})();</script>`);
html = html.replace(/navigator\.serviceWorker\.register\([^)]*\)/g, "Promise.resolve()");
fs.mkdirSync(OUT, { recursive: true }); fs.writeFileSync(path.join(OUT, "index.html"), html);
// 版の しるし（アプリが 古い ゲーム本体を つかいつづけない ように）
const ver = require("crypto").createHash("sha1").update(html).digest("hex").slice(0, 12);
fs.writeFileSync(path.join(OUT, "version.json"), JSON.stringify({ ver }));
console.log("index.html", (before / 1e6).toFixed(1), "→", (html.length / 1e6).toFixed(1), "MB  ver", ver);
// 2026-12-04 あまねさん：ウェブ版は アプリ公開と 同時に 閉じる・ほかの 人に まねされない ように ぜんぶ アプリに 入れる。
// → ゲーム本体と 声の パックを app/kt/ に 出す。設定プラグイン（plugins/withKtAssets.js）が アプリの 中に 入れる
//   （Android は インストール時の アセットパック、iOS は アプリ本体）。パックも web_commit.txt の 版に そろえる。
const KT = path.resolve(__dirname, "../kt"); fs.rmSync(KT, { recursive: true, force: true }); fs.mkdirSync(path.join(KT, "packs"), { recursive: true });
fs.writeFileSync(path.join(KT, "index.html"), html);
const packNames = pin ? require("child_process").execSync(`git ls-tree --name-only ${pin} packs/`, { cwd: ROOT }).toString().split("\n").filter(f => f.endsWith(".json"))
  : fs.readdirSync(path.join(ROOT, "packs")).filter(f => f.endsWith(".json")).map(f => "packs/" + f);
let pb = 0; for (const f of packNames) { const b = pin ? require("child_process").execSync(`git show ${pin}:${f}`, { cwd: ROOT, maxBuffer: 1 << 30 }) : fs.readFileSync(path.join(ROOT, f));
  fs.writeFileSync(path.join(KT, f), b); pb += b.length; }
console.log("packs", packNames.length, "files", (pb / 1e6).toFixed(1), "MB → app/kt/packs");
