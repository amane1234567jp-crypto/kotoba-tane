// ことばのたね：ゲーム本体と 声の パック（app/kt/）を アプリの 中に 入れる（2026-12-04）
//   あまねさん：ウェブ版は アプリ公開と 同時に 閉じる。まねされない ように、公開ページ（GitHub Pages）に たよらない。
//   ・Android：本体は app の assets/kt/。パックは KT_PACKS=pack の とき「インストール時の アセットパック」（ktpacks）に
//     入れる（Google Play は ふつうの 形だと 200MB まで。コースは これからも ふえる）。テスト版の APK（KT_PACKS=base）は
//     アセットパックを 入れられないので、本体と おなじ assets/kt/packs/ に 入れる。どちらも WebView から
//     file:///android_asset/kt/… で よめる（インストール時の アセットパックは アプリの assets に まとめられる）。
//   ・iOS：アプリ本体の 中の kt/ フォルダ（フォルダの まま 入れる）。
const { withDangerousMod, withSettingsGradle, withAppBuildGradle, withXcodeProject, IOSConfig } = require("expo/config-plugins");
const fs = require("fs"), path = require("path");
const ktSrc = root => path.join(root, "kt");
const need = root => { const s = ktSrc(root); if (!fs.existsSync(path.join(s, "index.html"))) throw new Error("app/kt/index.html が ありません。先に node scripts/copy-web.js を うごかして ください"); return s; };

module.exports = function withKtAssets(config) {
  const mode = process.env.KT_PACKS === "pack" ? "pack" : "base";
  config = withDangerousMod(config, ["android", async c => {
    const src = need(c.modRequest.projectRoot), plat = c.modRequest.platformProjectRoot;
    const base = path.join(plat, "app/src/main/assets/kt");
    fs.rmSync(base, { recursive: true, force: true }); fs.mkdirSync(base, { recursive: true });
    fs.copyFileSync(path.join(src, "index.html"), path.join(base, "index.html"));
    const pk = path.join(plat, "ktpacks"); fs.rmSync(pk, { recursive: true, force: true });
    if (mode === "pack") {
      fs.mkdirSync(path.join(pk, "src/main/assets/kt"), { recursive: true });
      fs.cpSync(path.join(src, "packs"), path.join(pk, "src/main/assets/kt/packs"), { recursive: true });
      fs.writeFileSync(path.join(pk, "build.gradle"), `apply plugin: 'com.android.asset-pack'\n\nassetPack {\n    packName = "ktpacks"\n    dynamicDelivery {\n        deliveryType = "install-time"\n    }\n}\n`);
    } else fs.cpSync(path.join(src, "packs"), path.join(base, "packs"), { recursive: true });
    console.log(`[withKtAssets] android: packs → ${mode === "pack" ? "アセットパック ktpacks（install-time）" : "本体の assets"}`);
    return c; }]);
  if (mode === "pack") {
    config = withSettingsGradle(config, c => { if (!c.modResults.contents.includes("':ktpacks'")) c.modResults.contents += "\ninclude ':ktpacks'\n"; return c; });
    config = withAppBuildGradle(config, c => { if (!/assetPacks\s*=/.test(c.modResults.contents)) c.modResults.contents = c.modResults.contents.replace(/^android\s*\{/m, m => m + '\n    assetPacks = [":ktpacks"]'); return c; });
  }
  config = withDangerousMod(config, ["ios", async c => {
    const src = need(c.modRequest.projectRoot), name = IOSConfig.XcodeUtils.getProjectName(c.modRequest.projectRoot);
    const dst = path.join(c.modRequest.platformProjectRoot, name, "kt");
    fs.rmSync(dst, { recursive: true, force: true }); fs.cpSync(src, dst, { recursive: true });
    console.log("[withKtAssets] ios: kt → " + dst); return c; }]);
  config = withXcodeProject(config, c => {
    const project = c.modResults, name = IOSConfig.XcodeUtils.getProjectName(c.modRequest.projectRoot);
    const refs = project.pbxFileReferenceSection();
    const isKt = r => r && typeof r === "object" && /(^|\/)kt"?$/.test(String(r.path || "").replace(/^"/, ""));
    if (!Object.values(refs).some(isKt)) {
      IOSConfig.XcodeUtils.addResourceFileToGroup({ filepath: path.join(name, "kt"), groupName: name, project, isBuildFile: true, verbose: true });
    }
    for (const r of Object.values(project.pbxFileReferenceSection())) if (isKt(r)) { r.lastKnownFileType = "folder"; delete r.explicitFileType; delete r.fileEncoding; }
    if (false) {
    }
    return c; });
  return config;
};
