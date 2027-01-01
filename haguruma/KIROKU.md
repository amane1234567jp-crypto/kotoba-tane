# くるくる歯車 の記録
- 2027-01-01 ウェブ公開：https://amane1234567jp-crypto.github.io/kotoba-tane/haguruma/
- index.html は1枚で完結（外への通信なし。並べた歯車と音の設定は端末の中だけに残る）。アプリの殻も同じ1枚を使う（非公開 tv-reversi の haguruma-app 枝）。
- 決まったこと：見た目はプラスチック、音は「ポコ」、背景は白っぽく、風は葉っぱの動きだけで表す。
- 書体は M PLUS Rounded 1c（OFL）を使う字だけ埋め込み。文言に新しい字を足したら埋め込みを作り直す（tv-reversi の haguruma/tools/page.py）。
- 音は再生時のフィルターや圧縮を使わない（まれに異常な大音量になったため、計算済みの音を鳴らすだけにしてある）。
