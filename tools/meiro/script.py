# めいろ（もり 1めん）の 台本。python3 script.py で 声の ジョブと ゲームの データを 作る。
#   meiro/voice/pony.json     … ぽにー（VOICEVOX 調整版）
#   meiro/voice/mz1/lines.json, yomi.json … どうぶつ（AivisSpeech）
#   tools/meiro/src/data.js   … ゲームが 読む 台本
# 決まり：課題では かならず ぽにーが 見本を まるごと 言う（どの レベルでも 減らさない）。
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]

# ぽにーの きまり文句
PONY = {
    "p_intro": "もりの めいろだよ。ゆびで みちを なぞって、ゴールまで いこう！",
    "p_meet": "だれか いるよ。おはなし してみよう。",
    "p_mane": "まねして いってね。",
    "p_slow": "ゆっくり いうね。",
    "p_kugiri": "くぎって いうね。",
    "p_close": "おしい！",
    "p_good1": "いえたね！",
    "p_good2": "じょうず！",
    "p_good3": "ばっちり！",
    "p_back": "いきどまりだね。もどって みよう。",
    "p_goal": "ゴール！ みんなと たくさん おはなし できたね！",
    "p_join_pyon": "ぴょんが なかまに なったよ！",
    "p_join_chu": "ちゅうが なかまに なったよ！",
    "p_join_doshin": "どしんが なかまに なったよ！",
}

# どうぶつ 3びき × 2おうふく。mihon＝ぽにーの 見本（まるごと）、chunks＝くぎって いう とき、keys＝聞きとりの 目じるし
MEETS = [
    {"id": "pyon", "name": "ぴょん", "turns": [
        {"ask": ("あ、まるシマくん！ こんにちは。どこに いくの？", "あ、まるシマくん！ こんにちは。どこに行くの？"),
         "mihon": "こんにちは！ もりの おくまで いくよ。ぴょんちゃんは？",
         "chunks": ["こんにちは！", "もりの おくまで いくよ。", "ぴょんちゃんは？"],
         "keys": [["こんにちは", "こんちは"], ["おく", "森", "もり"], ["ぴょん", "ちゃんは"]]},
        {"ask": ("わたしは にんじんを とりに いくの。まるシマくん、にんじん すき？", "わたしは、にんじんを取りに行くの。まるシマくん、にんじん好き？"),
         "mihon": "うん、すきだよ！ ぼくは りんごも すき。",
         "chunks": ["うん、すきだよ！", "ぼくは りんごも すき。"],
         "keys": [["すき", "好き"], ["りんご", "リンゴ", "林檎"]]},
    ], "bye": ("りんごも いいね！ わたしも いっしょに いく！", "りんごも、いいね！ わたしも一緒に行く！")},
    {"id": "chu", "name": "ちゅう", "turns": [
        {"ask": ("えーん。どんぐりを おとしちゃった…", "えーん。どんぐりを、落としちゃった…"),
         "mihon": "だいじょうぶ？ いっしょに さがそうか？",
         "chunks": ["だいじょうぶ？", "いっしょに さがそうか？"],
         "keys": [["だいじょうぶ", "大丈夫"], ["さがそう", "探そう", "いっしょ", "一緒"]]},
        {"ask": ("ありがとう！ あっ、あった！ まるシマくんは、どんぐり ひろった こと ある？", "ありがとう！ あっ、あった！ まるシマくんは、どんぐり拾ったこと、ある？"),
         "mihon": "あるよ！ こうえんで たくさん ひろったんだ。",
         "chunks": ["あるよ！", "こうえんで たくさん", "ひろったんだ。"],
         "keys": [["ある"], ["こうえん", "公園"], ["ひろった", "拾った", "たくさん"]]},
    ], "bye": ("すごーい！ ぼくも いっしょに いく！", "すごーい！ ぼくも一緒に行く！")},
    {"id": "doshin", "name": "どしん", "turns": [
        {"ask": ("ふわあ… よく ねた。あれ？ きみ、だれ？", "ふわあ… よく寝た。あれ？ きみ、誰？"),
         "mihon": "ぼく、まるシマ。ここを とおっても いい？",
         "chunks": ["ぼく、まるシマ。", "ここを とおっても いい？"],
         "keys": [["まるしま", "マルシマ", "まる"], ["とおって", "通って", "とおっても"]]},
        {"ask": ("いいよ。でも、なにしに いくの？", "いいよ。でも、何しに行くの？"),
         "mihon": "ゴールの たからものを みに いくんだ。どしんくんも いく？",
         "chunks": ["ゴールの たからものを", "みに いくんだ。", "どしんくんも いく？"],
         "keys": [["たからもの", "宝物"], ["みに", "見に"], ["どしん", "くんも"]]},
    ], "bye": ("いく いく！ みんなで いこう！", "いくいく！ みんなで行こう！")},
]


# ぽにーの アクセントの 手直し（2026-11-29 イントネーション点検）。カナ全体で 指定する
KANA = {
    "p_good1": "イエタネ'",
    "p_join_pyon": "ピョ'ンガ、ナカ'マニ、ナ'ッタヨ", "p_join_chu": "チュ'ウガ、ナカ'マニ、ナ'ッタヨ", "p_join_doshin": "ドシ'ンガ、ナカ'マニ、ナ'ッタヨ",
    "pyon0": "コンニチワ'、モリノ'、オ'クマデ、イクヨ'、ピョ'ンチャンワ？", "pyon0_1": "モリノ'、オ'クマデ、イクヨ'",
    "chu0": "ダイジョ'オブ？、イッショニ'、サガソ'オカ？", "chu0_1": "イッショニ'、サガソ'オカ？",
    "chu1": "ア'ルヨ、コオエンデ'、タ_クサン'、ヒロッタ'ンダ", "chu1_2": "ヒロッタ'ンダ",
    "doshin1": "ゴ'オルノ、タカラモノオ'、ミ'ニ、イク'ンダ、ドシ'ンクンモ、イク'？", "doshin1_1": "ミ'ニ、イク'ンダ", "doshin1_2": "ドシ'ンクンモ、イク'？",
}


def main():
    pony = [[k, t, {}, KANA.get(k)] for k, t in PONY.items()]
    lines, yomi = [], {}
    for m in MEETS:
        for i, t in enumerate(m["turns"]):
            base = f"{m['id']}{i}"
            pony.append([f"m_{base}", t["mihon"], {}, KANA.get(base)])
            pony.append([f"s_{base}", t["mihon"], {"speed": .72}, KANA.get(base)])
            for j, c in enumerate(t["chunks"]):
                pony.append([f"c_{base}_{j}", c, {"speed": .8}, KANA.get(f"{base}_{j}")])
            lines.append({"key": f"a_{base}", "who": m["id"], "text": t["ask"][0]}); yomi[f"a_{base}"] = t["ask"][1]
        lines.append({"key": f"b_{m['id']}", "who": m["id"], "text": m["bye"][0]}); yomi[f"b_{m['id']}"] = m["bye"][1]
    vd = ROOT / "meiro/voice"; (vd / "mz1").mkdir(parents=True, exist_ok=True)
    (vd / "pony.json").write_text(json.dumps(pony, ensure_ascii=False, indent=0))
    (vd / "mz1/lines.json").write_text(json.dumps(lines, ensure_ascii=False, indent=0))
    (vd / "mz1/yomi.json").write_text(json.dumps(yomi, ensure_ascii=False, indent=0))
    data = {"pony": PONY, "meets": [{"id": m["id"], "name": m["name"], "bye": m["bye"][0],
            "turns": [{"ask": t["ask"][0], "mihon": t["mihon"], "chunks": t["chunks"], "keys": t["keys"]} for t in m["turns"]]} for m in MEETS]}
    (HERE / "src").mkdir(exist_ok=True)
    (HERE / "src/data.js").write_text("const SCRIPT = " + json.dumps(data, ensure_ascii=False) + ";\n")
    print(len(pony), "pony /", len(lines), "aivis")


if __name__ == "__main__":
    main()
