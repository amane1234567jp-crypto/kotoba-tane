// ゲーム本体（../index.html）を アプリ用に assets/web/index.html へ うつす。
// ・Google Fonts は ネットが ないと よめないので、ゲームで つかう 文字が ふくまれる 分だけ フォントを html に うめこむ
// ・ウェブ版 だけの しくみ（service worker・manifest）は はずす
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "../.."), OUT = path.resolve(__dirname, "../assets/web");
// アプリに 入れる ゲーム本体は、あまねさんが OK した 版（app/web_commit.txt の コミット）に 固定する（2026-11-02）。
// 公開ページの 最新版を そのまま アプリに 入れない。新しい 版を 入れる ときは web_commit.txt を かきかえる。
// テスト版（app/BUILD が preview）だけ、音声認識の 記録を 開発用の データベースに 自動で おくる（2026-12-04）
// iOS の ビルドは KT_BUILD_FILE=BUILD_IOS。「preview」か「diag」と 書いて あれば くわしい 記録を おくる 版に なる
const DIAG = (() => { try { return /preview|\bdiag\b/.test(fs.readFileSync(path.resolve(__dirname, "..", process.env.KT_BUILD_FILE || "BUILD"), "utf8").replace(/#.*/, "")); } catch (e) { return false; } })();
// アプリの 版（自動の 不具合報告に そえる）
const VER = (() => { try { const e = JSON.parse(fs.readFileSync(path.resolve(__dirname, "../app.json"), "utf8")).expo; return `${e.version} a${(e.android || {}).versionCode} i${(e.ios || {}).buildNumber}`; } catch (x) { return ""; } })();
// 2026-12-04 あまねさん「本番版にも入れて」：本番は エラーが おきた ときだけ（エラーの 中身・コース・機種・版）を おくる。
//   テスト版と「開発者の 端末」（localStorage kt-dev=1。おとな用の 記録画面の ボタンで 切りかえ）は、くわしい 記録（ページ・アプリの 記録・遊んだ 記録）も おくる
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
if(FULL){var l0=listen,lc=0;listen=function(g){var t0=Date.now();L("listen start "+JSON.stringify(g).slice(0,80));return l0.apply(this,arguments).then(function(r){lc++;L("listen "+(r&&r.r)+" "+(Date.now()-t0)+"ms 「"+((r&&r.heard)||"")+"」");window.__ktReport("聞き取り "+(r&&r.r),"「"+((r&&r.heard)||"")+"」 "+(Date.now()-t0)+"ms #"+lc);return r;});};}var s0=srStatus;srStatus=function(x){if(x==="off"){var st=String(new Error().stack||"").split("\\n").slice(1,4).join(" | ").slice(0,300);L("srStatus off "+st);window.__ktReport("音声認識が止まった","srStatus off",st);}return s0.apply(this,arguments);};}catch(e){L("srinit err "+e.message);}});
var FULL=${DIAG ? "true" : "false"};try{if(localStorage.getItem("kt-dev")==="1")FULL=true;}catch(e){}
var SENT={},NS=0,VER=${JSON.stringify(VER)};
var PO=function(body,c){try{f0.call(window,"https://rlqeoyvevaglwngxtvrw.supabase.co/rest/v1/kt_reports",{method:"POST",headers:{"Content-Type":"application/json",apikey:"sb_publishable_y30RlP3UI_NVyH8RRfydHA_UFDIMaRv",Prefer:"return=minimal"},body:JSON.stringify({body:body,ctx:c})}).catch(function(){});}catch(e){}};
window.__ktReport=function(kind,msg,stack){var k=kind+"|"+String(msg||"").slice(0,120);if(SENT[k]||NS>=(FULL?25:6))return;SENT[k]=1;NS++;
setTimeout(function(){var c={auto:FULL?3:2,kind:kind,msg:String(msg||"").slice(0,300),stack:String(stack||"").slice(0,600),ua:navigator.userAgent.slice(0,200),ver:VER,stage:(typeof curStage!=="undefined"?curStage:""),at:new Date().toISOString()};
var lg=[];try{lg=JSON.parse(localStorage.getItem("kotoba-tane-log")||"[]");}catch(x){}
var se=lg.filter(function(x){return x&&x.type==="srerr";}).slice(-1)[0];if(se)c.srerr=se.error;
if(!FULL){PO("[自動] "+kind,c);return;}
c.srUsable=(typeof srUsable!=="undefined"?srUsable:null);c.fail=document.body.classList.contains("srfail");c.page=LG;c.log=lg.slice(-25);
var tag="[開発者の端末] "+kind;W().then(function(){try{window.KT_APP.dbg().then(function(n){c.native=n;PO(tag,c);},function(){PO(tag,c);});}catch(x){PO(tag,c);}});
},kind==="起動"?6000:1500);};
addEventListener("error",function(e){if(!e||!e.message)return;window.__ktReport("エラー",e.message,(e.error&&e.error.stack)||(e.filename+":"+e.lineno));});
addEventListener("unhandledrejection",function(e){var r=(e&&e.reason)||{};window.__ktReport("エラー（約束）",r.message||String(r),r.stack||"");});
if(FULL)addEventListener("load",function(){window.__ktReport("起動","");});
if(FULL){var AS=function(){try{var e=(typeof ROUTE!=="undefined")&&ROUTE.el;return "ctx="+((typeof ctx!=="undefined"&&ctx)?ctx.state:"-")+" el="+(e?(e.paused?"止":"再")+"/rs"+e.readyState+"/t"+Math.round(e.currentTime):"-")+" hide="+(typeof HIDE!=="undefined"?(HIDE.off?1:0)+(HIDE.soft?"s":""):"-")+" sess="+((navigator.audioSession&&navigator.audioSession.type)||"-")+" bgm="+((typeof BGM!=="undefined"&&BGM.key)||"-")+" vis="+(document.hidden?"隠":"見")+" pb="+(document.getElementById("pauseBox")?1:0);}catch(x){return "err "+x.message;}};
var lastS="";setInterval(function(){var a=AS(),k=a.replace(new RegExp("t[0-9]+ hide")," hide");if(k!==lastS){lastS=k;L("state "+a);}},1500);
document.addEventListener("visibilitychange",function(){L((document.hidden?"かくれた ":"もどった ")+AS());if(!document.hidden)setTimeout(function(){window.__ktReport("もどった",new Date().toISOString().slice(11,19)+" "+AS());},2500);});
document.addEventListener("pointerdown",function(ev){var t=ev.target&&ev.target.closest&&ev.target.closest("#pauseBox .pgo");if(!t)return;L("つづける タップ "+AS());setTimeout(function(){L("つづける+0.5s "+AS());},500);setTimeout(function(){window.__ktReport("つづける後",new Date().toISOString().slice(11,19)+" "+AS());},3000);},true);
window.__ktSendNow=function(){window.__ktReport("手動の記録",new Date().toISOString().slice(11,19)+" "+AS());};}
var RK=function(why){var n=0;(function k(){n++;try{var el=(typeof ROUTE!=="undefined")&&ROUTE.el;if(el&&!document.hidden){if(n===1||n===5)L("route "+why+" paused="+el.paused+" rs="+el.readyState+" ctx="+((typeof ctx!=="undefined"&&ctx)?ctx.state:"-"));
if(el.paused){if(n>=3){try{var st=el.srcObject;el.srcObject=null;el.srcObject=st;}catch(e){}}var p=el.play();if(p&&p.then)p.then(function(){L("route play ok #"+n);},function(e){L("route play ng #"+n+" "+(e&&e.name));});}else if(n>1)return;}}catch(e){}if(n<12)setTimeout(k,500);})();};
document.addEventListener("visibilitychange",function(){if(!document.hidden)setTimeout(function(){RK("visible");},200);});
document.addEventListener("pointerdown",function(){try{if(typeof ROUTE!=="undefined"&&ROUTE.el&&ROUTE.el.paused)ROUTE.el.play().catch(function(){});}catch(e){}},true);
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
