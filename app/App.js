// ことばのたね アプリ：ゲーム本体（index.html）を WebView で うごかし、ブラウザに ない ものを アプリ側で てつだう。
//   ・音声認識（ブラウザの SpeechRecognition の かわりに iOS / Android の 音声認識）
//   ・100円の「ぜんぶ ひらく」の 購入・復元
//   ・声の パック（packs/*.json）：アプリの 中に 入って いる（2026-12-04〜。公開ページからは とりよせない）
//   ・「おわる」ボタン（Android は アプリを とじる。iOS は とじない きまりなので「またね」の 画面）
import { useEffect, useRef, useState } from "react";
import { View, Text, ScrollView, Image, Pressable, BackHandler, Platform, StyleSheet, AppState } from "react-native";
import { StatusBar } from "expo-status-bar";
import { WebView } from "react-native-webview";
import * as FS from "expo-file-system/legacy";
import { activateKeepAwakeAsync } from "expo-keep-awake";
import * as SplashScreen from "expo-splash-screen";
import { ExpoSpeechRecognitionModule as SR } from "expo-speech-recognition";
import * as IAP from "expo-iap";

SplashScreen.preventAutoHideAsync().catch(() => {});
// iPhone：音は 下の スピーカーから。マナーモードでも 鳴らす（子どもが 声を 聞けない と すすめない ため）
// 2026-11-02：マイクの 許可が おりる まえは さわらない（許可の ない まま 録音できる 設定に すると、音が 出なく なる・許可の 確認が おくれる うたがい）
const DBG = { log: [], t0: Date.now(), on: false, set: null };
function dlog(s) { DBG.log.push(`${((Date.now() - DBG.t0) / 1000).toFixed(2)}s ${s}`); if (DBG.log.length > 60) DBG.log.shift(); if (DBG.set) DBG.set([...DBG.log]); }
let PERM_OK = false;
// 2026-11-03（ビルド10）：アプリ側では 音の 設定を さわらない（WebView が きめる）
function sessionOn(why = "") { dlog("(no-touch) " + why + " " + sessionInfo()); }
function sessionInfo() { try { const c = SR.getAudioSessionCategoryAndOptionsIOS(); return `${c.category}/${c.mode}/${(c.categoryOptions || []).join("+")}`; } catch (e) { return "?"; } }
// 2026-12-04：ゲーム本体と 声の パックは アプリの 中（plugins/withKtAssets.js が 入れる）。ウェブ版を 閉じても うごく
//   Android：assets/kt/（パックは インストール時の アセットパック）／iOS：アプリ本体の kt/ フォルダ
const KT = Platform.OS === "android" ? "file:///android_asset/kt/" : FS.bundleDirectory + "kt/";
const SKU = "kotoba_tane_all";

// WebView の 中で ページより 先に うごく しかけ
const BRIDGE = `(function(){
  var RN = window.ReactNativeWebView, cb = {}, n = 0;
  function post(o){ RN.postMessage(JSON.stringify(o)); }
  function call(t, a){ return new Promise(function(r){ var id = ++n; cb[id] = r; post({ t: t, id: id, a: a || null }); }); }
  window.__ktReply = function(id, v){ var f = cb[id]; delete cb[id]; if (f) f(v); };
  window.KT_APP = { platform: ${JSON.stringify(Platform.OS)}, buy: function(){ return call("buy"); }, restore: function(){ return call("restore"); }, owned: function(){ return call("owned"); }, price: function(){ return call("price"); }, exit: function(){ return call("exit"); }, audioReset: function(){ return call("audioReset"); }, dbg: function(){ return call("dbglog"); } };
  // おとなの かくにん用：タイトル「ことばのたね」を 5かい つづけて タップすると、音の 状態の 画面が ひらく
  var taps = 0, tapT = 0;
  document.addEventListener("pointerdown", function(e){ var el = e.target.closest && e.target.closest(".m3head, .mhero, .mtitle"); if (!el) { return; } var now = Date.now(); taps = now - tapT < 1500 ? taps + 1 : 1; tapT = now; if (taps >= 5) { taps = 0; post({ t: "debug" }); } }, true);
  window.__ktState = function(){ try { return JSON.stringify({ ctx: (typeof ctx !== "undefined" && ctx) ? ctx.state : null, bgm: (typeof BGM !== "undefined" && BGM.gain) ? +BGM.gain.gain.value.toFixed(2) : null, route: typeof ROUTE !== "undefined" ? ROUTE.out : null, stage: typeof curStage !== "undefined" ? curStage : null, hide: typeof HIDE !== "undefined" ? !!HIDE.off : null }); } catch(e) { return "err " + e.message; } };
  window.addEventListener("load", function(){ post({ t: "pageload" }); });
  // 声の パック：アプリが 保存した ファイルを よむ
  var f0 = window.fetch.bind(window);
  window.fetch = function(u, o){
    if (typeof u === "string") { var m = u.match(/^(?:\\.\\/)?packs\\/([\\w-]+)\\.json(?:\\?v=(\\w+))?/);
      if (m) return call("pack", { name: m[1], v: m[2] || "" }).then(function(p){
        if (!p) return new Response("", { status: 504 });
        return new Promise(function(res){ var x = new XMLHttpRequest(); x.open("GET", p); x.onload = function(){ res(new Response(x.responseText, { status: 200, headers: { "content-type": "application/json" } })); }; x.onerror = function(){ res(new Response("", { status: 504 })); }; x.send(); }); }); }
    return f0(u, o); };
  // Android：WebView に 音声認識が ないので、アプリの 音声認識を つかう
  if (${JSON.stringify(Platform.OS)} === "android") {
  // 音声認識：ブラウザの SpeechRecognition と おなじ つかいかた
  var sid = 0, live = {};
  function SRec(){ this.lang = "ja-JP"; this.interimResults = false; this.maxAlternatives = 1; this.continuous = false; }
  SRec.prototype.start = function(){ this.sid = ++sid; live[this.sid] = this; post({ t: "sr", a: { op: "start", sid: this.sid, lang: this.lang, interim: !!this.interimResults, maxAlt: this.maxAlternatives || 1, continuous: !!this.continuous } }); };
  SRec.prototype.stop = function(){ post({ t: "sr", a: { op: "stop", sid: this.sid } }); };
  SRec.prototype.abort = function(){ post({ t: "sr", a: { op: "abort", sid: this.sid } }); };
  window.__ktSR = function(s, ev, d){ var r = live[s]; if (!r) return;
    if (ev === "result") { var alts = (d.results || []).map(function(x){ return { transcript: x.transcript || "", confidence: x.confidence || 0 }; }); alts.isFinal = !!d.isFinal; if (r.onresult) r.onresult({ results: [alts], resultIndex: 0 }); }
    else if (ev === "error") { if (r.onerror) r.onerror({ error: d.error, message: d.message || "" }); }
    else if (ev === "start") { if (r.onstart) r.onstart(); }
    else if (ev === "end") { delete live[s]; if (r.onend) r.onend(); } };
  window.__KT_SREC = SRec; // ページの はじめに おいた 入口（copy-web.js）が これに つながる
  window.SpeechRecognition = window.webkitSpeechRecognition = SRec;
  // マイクは アプリ側の 音声認識が つかうので、ページからは ひらかない
  if (navigator.mediaDevices) navigator.mediaDevices.getUserMedia = function(){ return Promise.resolve(new MediaStream()); };
  }
  // 2026-11-03（ビルド10・方式D）：音声認識・マイク・音の 出口は、Safari と おなじく WebView（WebKit）に まかせる。
  //   アプリに うめこんだ 画面の 音は アプリとは べつの しくみで 鳴って いて、アプリ側で 音声認識を うごかすと
  //   ゲームの 音が 小さく なったり 止まったり した（ビルド3〜9）。ここでは なにも かえず、記録だけ とる。
  function st(why){ try { post({ t: "state", a: why + " " + window.__ktState() + " type=" + (navigator.audioSession ? navigator.audioSession.type : "-") }); } catch (e) {} }
  window.__ktLog = st;
  if (${JSON.stringify(Platform.OS)} === "ios") window.KT_IN_APP = false; // ゲーム本体も ウェブ版（Safari）と おなじ 音の 出し方に する
  try { var R = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (R) { var s0 = R.prototype.start; R.prototype.start = function(){ var me = this; if (!me.__kl && me.addEventListener) { me.__kl = 1;
        me.addEventListener("start", function(){ st("sr start"); }); me.addEventListener("end", function(){ st("sr end"); });
        me.addEventListener("error", function(e){ st("sr error " + e.error + " " + (e.message || "")); }); }
      return s0.apply(this, arguments); }; } else post({ t: "state", a: "SpeechRecognition なし" }); } catch (e) {}
  try { if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) { var g0 = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
      navigator.mediaDevices.getUserMedia = function(c){ return g0(c).then(function(m){ st("mic ok"); return m; }, function(e){ st("mic ng " + e.name); throw e; }); }; } else post({ t: "state", a: "getUserMedia なし" }); } catch (e) {}
  var hooked = null;
  setInterval(function(){ try { if (typeof ctx !== "undefined" && ctx && hooked !== ctx) { hooked = ctx; var c0 = ctx; st("ctx " + c0.state); c0.addEventListener("statechange", function(){ st("ctx→" + c0.state); }); } } catch (e) {} }, 1000);
  window.__KT_READY = true; // ページの はじめに おいた 入口（copy-web.js）が これを まって つながる
  true; })();`;

// 声の パック：アプリの 中の ファイルを そのまま よむ（ない ときは ページが 504 として あつかう）
const getPack = ({ name }) => /^[\w-]+$/.test(name) ? KT + "packs/" + name + ".json" : null;

// 購入
let iapReady = null;
const iapInit = () => iapReady || (iapReady = IAP.initConnection().catch(e => { iapReady = null; throw e; }));
async function owned() { try { await iapInit(); const ps = await IAP.getAvailablePurchases(); const p = ps.find(x => x.productId === SKU);
    if (p) { try { await IAP.finishTransaction({ purchase: p, isConsumable: false }); } catch (e) { } } return { ok: !!p }; } catch (e) { return { ok: false, err: String(e && e.message || e) }; } }
// 2026-12-06：購入画面に ストアの 値段を そのまま だす（公開記念価格 → 通常価格の きりかえを ストア側だけで できる ように）
async function price() { try { await iapInit(); const ps = await IAP.fetchProducts({ skus: [SKU], type: "in-app" }); const p = (ps || []).find(x => (x.id || x.productId) === SKU) || (ps || [])[0];
    if (!p) return { ok: false }; return { ok: true, display: p.displayPrice || "", value: typeof p.price === "number" ? p.price : Number(p.price) || null }; } catch (e) { return { ok: false, err: String(e && e.message || e) }; } }
async function buy() {
  try { await iapInit(); await IAP.fetchProducts({ skus: [SKU], type: "in-app" }); } catch (e) { return { ok: false, err: String(e && e.message || e) }; }
  return new Promise(res => { let done = false;
    const fin = v => { if (done) return; done = true; a.remove(); b.remove(); res(v); };
    const a = IAP.purchaseUpdatedListener(async p => { if (p.productId !== SKU) return; try { await IAP.finishTransaction({ purchase: p, isConsumable: false }); } catch (e) { } fin({ ok: true }); });
    const b = IAP.purchaseErrorListener(async e => { if (e && e.code === "already-owned") return fin(await owned()); fin({ ok: false, cancel: e && e.code === "user-cancelled", err: e && e.code }); });
    IAP.requestPurchase({ request: { apple: { sku: SKU }, google: { skus: [SKU] } }, type: "in-app" }).catch(e => fin({ ok: false, err: String(e && e.message || e) })); }); }

export default function App() {
  const web = useRef(null); const [uri, setUri] = useState(null);
  const js = s => web.current && web.current.injectJavaScript(s + ";true;");
  const reply = (id, v) => js(`window.__ktReply(${id},${JSON.stringify(v === undefined ? null : v)})`);
  // 音声認識：まえの きき取りが おわってから つぎを はじめる
  const sr = useRef({ cur: 0, busy: false, next: null, perm: null }).current;
  const srStart = async o => {
    if (sr.perm === null) await askPerm();
    if (!sr.perm) { js(`window.__ktSR(${o.sid},"error",{error:"not-allowed"});window.__ktSR(${o.sid},"end",{})`); return; }
    sr.cur = o.sid; sr.busy = true; dlog("sr start " + sessionInfo());
    // 2026-12-04：Android の 音声認識は はじまり・おわりに「ピコン」と なる。continuous（アプリが マイクを ひらいて わたす）に すると ならない（Android 13〜）。
    //   いままでと おなじ うごきに する ため、さいごまで 聞きとれたら（isFinal）とめる・8びょうで とめる。
    clearTimeout(sr.capT); sr.capT = setTimeout(() => { if (sr.busy && sr.cur === o.sid) { dlog("sr cap stop"); try { SR.stop(); } catch (e) { } } }, 8000);
    try { SR.start({ lang: o.lang || "ja-JP", interimResults: o.interim, maxAlternatives: o.maxAlt, continuous: true, iosTaskHint: "confirmation",
        androidIntentOptions: { EXTRA_LANGUAGE_MODEL: "web_search" } });
    } catch (e) { dlog("sr start err " + (e && e.message)); sr.busy = false; js(`window.__ktSR(${o.sid},"end",{})`); } };
  useEffect(() => {
    const L = [
      SR.addListener("start", () => { dlog("sr ev start"); js(`window.__ktSR(${sr.cur},"start",{})`); }),
      SR.addListener("result", e => { dlog("sr ev result " + ((e.results || [])[0] || {}).transcript + (e.isFinal ? " (final)" : "")); if (e.isFinal && sr.busy) { const c = sr.cur; setTimeout(() => { if (sr.busy && sr.cur === c) { try { SR.stop(); } catch (x) { } } }, 0); } }),
      SR.addListener("result", e => js(`window.__ktSR(${sr.cur},"result",${JSON.stringify({ results: (e.results || []).map(r => ({ transcript: r.transcript, confidence: r.confidence })), isFinal: e.isFinal })})`)),
      // 「きこえなかった」以外の まちがいで ゲームが 音声認識を あきらめない ように、こまかい ものは「no-speech」に まとめる
      SR.addListener("error", e => { dlog("sr ev error " + e.error + " " + (e.message || "")); const real = ["not-allowed", "service-not-allowed", "language-not-supported"].includes(e.error); js(`window.__ktSR(${sr.cur},"error",${JSON.stringify({ error: real ? e.error : (e.error === "aborted" ? "aborted" : "no-speech"), message: e.message })})`); }),
      SR.addListener("end", () => { dlog("sr ev end"); clearTimeout(sr.capT); const s = sr.cur; sr.busy = false; js(`window.__ktSR(${s},"end",{})`); if (sr.next) { const o = sr.next; sr.next = null; srStart(o); } else sessionOn("sr end"); }),
    ];
    return () => L.forEach(l => l.remove()); }, []);
  // 2026-11-02：ゲームの 音が うまれる まえに、マイクの 許可と 音の 出口（マナーモードでも 鳴る 設定）を きめて おく。
  // まだ 許可が ない ときは、さいしょに おとな むけの「はじめる」画面を 出し、ボタンを おした ときに 許可を きく（アプリが 前に ある ときに きくので すぐ 出る）。
  const [ready, setReady] = useState(false), [gate, setGate] = useState(false);
  useEffect(() => { dlog("mount " + sessionInfo()); setUri(KT + "index.html");
    FS.deleteAsync(FS.documentDirectory + "web/", { idempotent: true }).catch(() => {}); // まえの 版が 書きだした ゲーム本体と パック（300MBほど）を かたづける activateKeepAwakeAsync().catch(() => {});
    (async () => { let g = false; try { const r = await SR.getPermissionsAsync(); g = r.granted; dlog("perm now " + r.status); } catch (e) { dlog("perm check err " + e.message); }
      if (g) { sr.perm = true; sr.permP = Promise.resolve(true); PERM_OK = true; sessionOn("start"); setReady(true); } else { SplashScreen.hideAsync().catch(() => {}); setGate(true); } })(); }, []);
  const startGame = async () => { setGate(false); await askPerm(); setReady(true); };
  // マイク・音声認識の 許可は ゲームの とちゅうでは なく、起動して すぐに 聞く
  // ひとつの 約束（promise）に まとめて、なんど よばれても 確認は 1かいだけ
  const askPerm = () => sr.permP || (sr.permP = (async () => { dlog("perm ask"); try { const r = await SR.requestPermissionsAsync(); sr.perm = r.granted; dlog("perm " + r.status + " again=" + r.canAskAgain); } catch (e) { sr.perm = false; dlog("perm err " + e.message); } PERM_OK = !!sr.perm; sessionOn("after perm"); return sr.perm; })());
  useEffect(() => { const s = AppState.addEventListener("change", st => { dlog("appstate " + st); if (st === "active") sessionOn("active"); }); return () => s.remove(); }, []);
  const [dbg, setDbg] = useState(null); useEffect(() => { DBG.set = setDbg; return () => { DBG.set = null; }; }, []);
  // Android の もどるボタン：ゲームの 中では なにも しない（まちがって とじない ように）
  useEffect(() => { const s = BackHandler.addEventListener("hardwareBackPress", () => true); return () => s.remove(); }, []);

  const onMessage = async ev => { let m; try { m = JSON.parse(ev.nativeEvent.data); } catch (e) { return; }
    if (m.t === "pack") reply(m.id, await getPack(m.a));
    else if (m.t === "buy") reply(m.id, await buy());
    else if (m.t === "restore" || m.t === "owned") reply(m.id, await owned());
    else if (m.t === "price") reply(m.id, await price());
    else if (m.t === "pageload") { dlog("page load " + sessionInfo()); sessionOn("pageload"); }
    else if (m.t === "dbglog") reply(m.id, DBG.log.slice(-60));
    else if (m.t === "audioReset") { dlog("audioReset"); reply(m.id, true); }
    else if (m.t === "debug") { DBG.on = !DBG.on; setDbg([...DBG.log]); if (DBG.on) { web.current && web.current.injectJavaScript(`window.ReactNativeWebView.postMessage(JSON.stringify({t:"state",a:window.__ktState()}));true;`); } }
    else if (m.t === "state") { dlog("page " + m.a); }
    else if (m.t === "exit") { if (Platform.OS === "android") { reply(m.id, true); BackHandler.exitApp(); } else reply(m.id, false); }
    else if (m.t === "sr") { const a = m.a;
      if (a.op === "start") { if (sr.busy) { sr.next = a; try { SR.abort(); } catch (e) { } } else srStart(a); }
      else if (a.sid === sr.cur || a.op === "abort") { if (sr.next && sr.next.sid === a.sid) { sr.next = null; js(`window.__ktSR(${a.sid},"end",{})`); return; }
        if (sr.busy && a.sid === sr.cur) { try { a.op === "stop" ? SR.stop() : SR.abort(); } catch (e) { } } } } };

  return (
    <View style={S.root}>
      <StatusBar hidden />
      {gate && <View style={S.gate}><Image source={require("./assets/splash.png")} style={S.gateImg} resizeMode="contain" />
        <Text style={S.gateT}>ことばのたね は、お子さんが 言った ことばを 聞きとるために、マイクと 音声認識を つかいます。</Text>
        <Pressable onPress={startGame} style={S.gateBtn}><Text style={S.gateBtnT}>▶ はじめる</Text></Pressable></View>}
      {ready && uri && <WebView ref={web} source={{ uri }} originWhitelist={["*"]} style={S.root}
        allowFileAccess allowFileAccessFromFileURLs allowUniversalAccessFromFileURLs allowingReadAccessToURL={KT}
        javaScriptEnabled domStorageEnabled mediaPlaybackRequiresUserAction={false} allowsInlineMediaPlayback mediaCapturePermissionGrantType="grant"
        injectedJavaScriptBeforeContentLoaded={BRIDGE} onMessage={onMessage}
        bounces={false} overScrollMode="never" setSupportMultipleWindows={false} textZoom={100}
        allowsBackForwardNavigationGestures={false} allowsLinkPreview={false} webviewDebuggingEnabled={__DEV__}
        onLoadEnd={() => { SplashScreen.hideAsync().catch(() => {}); }}
        onContentProcessDidTerminate={() => web.current && web.current.reload()} onRenderProcessGone={() => web.current && web.current.reload()} />}
      {DBG.on && dbg && <View style={S.dbg} pointerEvents="box-none"><ScrollView style={S.dbgBox}><Text style={S.dbgT}>{`音の状態（おとな用）  perm=${PERM_OK} session=${sessionInfo()}\n` + dbg.slice(-40).reverse().join("\n")}</Text></ScrollView>
        <Text style={S.dbgBtn} onPress={() => { web.current && web.current.injectJavaScript(`window.ReactNativeWebView.postMessage(JSON.stringify({t:"state",a:window.__ktState()}));true;`); }}>いまの状態をとる</Text>
        <Text style={S.dbgBtn} onPress={() => { web.current && web.current.injectJavaScript(`(function(){if(window.__ktSendNow){window.__ktSendNow();window.ReactNativeWebView.postMessage(JSON.stringify({t:"state",a:"記録を おくった"}));}})();true;`); }}>いまの 記録を 開発者に おくる</Text>
        <Text style={S.dbgBtn} onPress={() => { web.current && web.current.injectJavaScript(`(function(){var on=localStorage.getItem("kt-dev")!=="1";localStorage.setItem("kt-dev",on?"1":"0");window.ReactNativeWebView.postMessage(JSON.stringify({t:"state",a:on?"開発者の端末：オン（つぎに ひらいた ときから くわしい 記録を おくる）":"開発者の端末：オフ"}));if(on&&window.__ktReport)window.__ktReport("開発者の端末に した","");})();true;`); }}>開発者の端末に する／やめる</Text>
        <Text style={S.dbgBtn} onPress={() => { DBG.on = false; setDbg(null); }}>とじる</Text></View>}
    </View>); }
const S = StyleSheet.create({ root: { flex: 1, backgroundColor: "#FFF8E8" },
  dbg: { position: "absolute", left: 8, right: 8, bottom: 8, maxHeight: "60%", backgroundColor: "#000000CC", borderRadius: 12, padding: 8 },
  gate: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24, backgroundColor: "#FFF8E8" },
  gateImg: { width: 160, height: 160, marginBottom: 12 }, gateT: { fontSize: 18, color: "#2B2A33", textAlign: "center", lineHeight: 28, maxWidth: 560, marginBottom: 20 },
  gateBtn: { backgroundColor: "#7BD389", borderColor: "#2B2A33", borderWidth: 4, borderRadius: 999, paddingVertical: 14, paddingHorizontal: 48 }, gateBtnT: { fontSize: 26, color: "#2B2A33", fontWeight: "700" },
  dbgBox: { maxHeight: 260 }, dbgT: { color: "#9FE870", fontSize: 11, fontFamily: Platform.OS === "ios" ? "Menlo" : "monospace" },
  dbgBtn: { color: "#FFFFFF", backgroundColor: "#444", padding: 8, marginTop: 6, borderRadius: 8, textAlign: "center", fontSize: 14 } });
