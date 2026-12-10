# ことばのたね アプリの ビルド指示（公開側）
中身（ゲーム・声・アプリのプログラム）は 非公開リポジトリ amane1234567jp-crypto/kotoba-tane-app に ある。
ここの BUILD_IOS / BUILD_ANDROID を 書きかえて push すると、.github/workflows/app-*-local.yml が 非公開側を 読んで ビルドする。
番号（buildNumber・versionCode）や ゲームの 版は 非公開側の app/app.json・app/web_commit.txt で 決める。
