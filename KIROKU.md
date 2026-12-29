# このリポジトリ（公開）について

最終更新：2026-12-11

# ★2026-12-11 ことばのたね の 中身を 非公開へ うつした
- ことばのたね の ゲーム本体（tools/game の board など）・声の パック（packs/）・アプリの プログラム（app/）・作業記録は、**非公開リポジトリ amane1234567jp-crypto/kotoba-tane-app** に 履歴ごと うつし、このリポジトリの 全履歴から けした（git filter-repo）。
- **2026-12-11 より前の コミット番号は ぜんぶ かわった。** 古い クローンで 作業していたら、**merge しないで** clone し直すこと（古い 履歴を 押しもどすと ことばのたね の 中身が また 公開されて しまう）。
- ことばのたね の 開発（コース追加・アプリの 修正）は kotoba-tane-app で 行う。アプリの ビルドは ここの kt-build/BUILD_IOS・BUILD_ANDROID を 書きかえて push（.github/workflows/app-*-local.yml が 鍵 KT_SRC_KEY で 非公開側を 読む）。
- ここに のこして いるもの：
  - ウェブ版 終了の 案内（index.html・game.html）、ことばのたね の privacy.html・support.html（ストアから リンク）
  - 試作：ichinen/・tabi/・hashigo/・nakama/・meiro/・ehon/・listen/ ほか（ソースは tools/<名前>/）
  - 試作が つかう キャラの 部品 tools/game/rig/、声づくりの 道具 tools/aivis/・tools/vv/・tools/listen/
  - テレビ電話リバーシの 公開して よい もの（reversi/）

# ★2026-12-04 履歴を書きかえた（テレビ電話リバーシを 非公開へ）
- テレビ電話リバーシの ソース（reversi/）は 非公開リポジトリ **amane1234567jp-crypto/tv-reversi** に 履歴ごと うつし、このリポジトリの 全履歴から けした（git filter-repo）。
- **このリポジトリの コミット番号は 2026-12-04 より前の ものが ぜんぶ かわった。** 古い クローンで 作業していたら、**merge しないで** `git fetch` → `git reset --hard origin/main`（自分の 未 push の 変更が あれば 先に 退避）か、clone し直すこと。古い 履歴を 押しもどすと リバーシの ソースが また 公開されて しまう。
- app/web_commit.txt（アプリに 入れる ゲーム本体の 版）は 新しい 番号に 置きかえた（41e5ce7 → 5a5849b、中身は 同じ）。
- reversi/ に のこしたのは 公開して よい ものだけ：招待リンクの 案内（index.html・landing.html・app-dl/）、icons/、legal/（プライバシー・サポート）、sw.js（古い Web 版の 後かたづけ）、ota/latest.json（アプリの「新しく しよう」案内。ゲームの 荷物は もう 出さない）、play.html（Web 版の 終了案内）。
- .github/workflows/reversi-*.yml は 非公開の tv-reversi を 読んで ビルドする（シークレット RV_SRC_KEY）。手動（workflow_dispatch）で うごかす。


## 試作の 置き場所
| もの | 場所 |
|---|---|
| まるシマの いちねんせい | https://amane1234567jp-crypto.github.io/kotoba-tane/ichinen/ （記録は ichinen/KIROKU.md） |
| まるシマの たびすごろく | https://amane1234567jp-crypto.github.io/kotoba-tane/tabi/ |
| まるシマの はしごと すべりだい | https://amane1234567jp-crypto.github.io/kotoba-tane/hashigo/ |
| まるシマの なかまと かえろう | https://amane1234567jp-crypto.github.io/kotoba-tane/nakama/ |
| 声の聞き比べ | https://amane1234567jp-crypto.github.io/kotoba-tane/listen/ |

# ★2026-12-29 ことばすごろく の ウェブ版を ふたたび 公開（アプリへの 入り口）
- あまねさんの 指示：「とにかく 知られないと 意味ない」。中身は「アプリと 同じ 全部」を えらんだ（まねされる おそれは 承知）。
- 置き場：play/（https://amane1234567jp-crypto.github.io/kotoba-tane/play/）。中身は kotoba-tane-app の app-game ブランチの index.html と packs/ を コピー。
- ちがい：ウェブでは ぜんぶの コースが ひらく（PAY.on は KT_APP が ない とき いつも true）。メニュー右上に「アプリ版」ボタン（App Store・Google Play の 案内）。noindex を はずし OGP を 付けた。Service Worker は つかわない。
- 直下の index.html・game.html（おわりの 案内）に「ウェブで あそぶ」ボタンを 足した。
- 2026-12-29 たて画面の ためし版：play/tate.html（= play/index.html ＋ play/tate.js）。X の 中の ブラウザは 画面が 横に ならず「よこに してね」から すすめなかった ため。
  こうしゃ は たての 盤に かきなおし（tate.js の TT_KZ・TT_KN）。場面は まんなか 1000はばを 見せ、キャラを まんなかへ よせ、おだいカードは 下。ほかの コースは 横の 盤を はばいっぱい（ためし）。
  横バージョンの 保存：ブランチ web-yoko-2026-12-29。
- 2026-12-29 たて画面を 本番（play/index.html）に 入れた（tate.js。スマホを たてに した ときだけ はたらく。アプリ・横むきは これまでどおり）。
  こうしゃ 以外の 盤は、横の 盤の 絵を まとめて 左に 90度 まわし、文字と マスの 上の しるしだけ まっすぐに もどす（ttRotBoard）。マス（NODES）も まわすので、分かれ道の「うえ・した・みぎ・ひだり」は たての 画面で 正しく なる。
  tate.html は play/ への 転送だけ。
- 2026-12-29 たての 盤の かざり（木・お店・家・草など）も まっすぐに もどした（かさなる ものを ひとまとまりに して まわす）。上の はしの 空の 帯は たてでは けす。
- 2026-12-29 たての 分かれ道：やじるしの ボタンを 小さく（14vw）。分かれ道の 声（fork_ul など）は ぜんぶ そろって いる ことを 全コースで たしかめた。
- 2026-12-29 たての 直し（つづき）：
  ・かざりの 大きさ・位置は「まわす前の 盤の 座標」で はかる（transform の ある 家などが とんで いた）。背景の もようの 線（よこ いっぱいの ほそい 線）は けす。
  ・がっこう2 は たて 専用の 校舎の 絵（TT_BG）。おでかけ は 空の 帯の 山・おひさまを けす（TT_SKYALL）。
  ・場面：キャラや タッチする カードが はみでる ときは 見る まどを ひろげる。かぞえる・とけいの コース（TT_WIDE：sansu・tokei）は 1600はば ぜんぶ。
  ・ストップゲーム などの パネルは まどに あわせて ちぢめ、まわりの くらい 幕は 画面 ぜんたいに。
- 2026-12-29 たて：じどうで 全コースを あそばせて（音声認識を にせもので おきかえ）点検。直した こと：場面の まどが ひろがらない バグ（コメントの なかに 入って いた）、phTick が とまっても まどを あわせる、じゅんびちゅう の 表示、メニューの「おわる」が はみでる、かんがえてみよう の 左の ステップ表示が きれる、でんわ（むこうの へや）も 1600はば。
- 2026-12-29 夜 あまねさんの 指示で ウェブ版（play/）を ふたたび 非公開に もどした（play/ を けし、直下の 案内も「ウェブ版は おわりました」に もどした）。
  もう一度 出す ための 保存：非公開リポジトリ kotoba-tane-app の ブランチ web-play-save（web_play/：tate.js・アプリ案内・作り方）。
