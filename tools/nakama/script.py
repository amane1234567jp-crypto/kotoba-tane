# まるシマの なかまと かえろう（ルドー型・しさく）の 台本。python3 script.py で 声の ジョブと ゲームの データを 作る。
#   nakama/voice/pony.json, nakama/voice/nk1/{lines,yomi,acc}.json, tools/nakama/src/data.js
# インドの パチーシ／ルドー を もとに した すごろく。まるシマチーム（まるシマ・ぴょん）と がおチーム（がお・がおにい）が
# こうえんを ひとまわりして、さきに ふたりとも おうちに かえった ほうが かち。
# 相手の コマに ぴったり とまると スタートに もどせる → その とき「ごめんね！」／もどされたら「もう〜！ でも つぎは まけないよ」。
# 決まり：見本は かならず ぽにーが まるごと いう。ぶつかった 場面だけは 盤の うえでも がおと おなじ マスなので、がおが 相手役に 出る。
#   ママの 場面は 入れない（うごく コマが まるシマ か ぴょん か で ママが かわるため）。
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]

PONY = {
    "p_intro": "なかまと かえろう！ こうえんを ひとまわりして、おうちに かえる きょうそうだよ。",
    "p_rule": "まるシマチームは、まるシマと ぴょん。がおチームより さきに、ふたりとも おうちに かえったら かち！ がおチームの こに ぴったり とまると、スタートに もどせるよ。",
    "p_you": "まるシマチームの ばん！ ルーレットを まわしてね。",
    "p_gao": "がおチームの ばんだよ。",
    "n1": "いち！", "n2": "に！", "n3": "さん！", "n4": "よん！", "n5": "ご！", "n6": "ろく！",
    "p_pick": "どっちを うごかす？ さわってね。",
    "p_mane": "まねして いってね。",
    "p_slow": "ゆっくり いうね。",
    "p_kugiri": "くぎって いうね。",
    "p_close": "おしい！",
    "p_good1": "いえたね！", "p_good2": "じょうず！", "p_good3": "ばっちり！",
    "p_bump": "あっ、ぶつかった！",
    "p_back_gao": "がおチームの こは スタートに もどったよ。",
    "p_back_you": "スタートに もどっちゃった。",
    "p_safe": "きの したは あんぜん！ もどされないよ。",
    "p_again": "もう いっかい まわせるよ！",
    "p_home_shima": "まるシマ、おうちに ついた！",
    "p_home_pyon": "ぴょん、おうちに ついた！",
    "p_home_gao": "がおチームが ひとり おうちに ついた。",
    "p_kachi": "ふたりとも おうちに ついた！ まるシマチームの かち！ おめでとう！",
    "p_lose": "がおチームの かち！ でも、たくさん おはなし できたね！",
}

GAO = {
    "g_intro": ("おれたち がおチームが、さきに かえるぞ！", "俺たち、がおチームが、先に帰るぞ！"),
    "g_turn1": ("おれたちの ばんだ！", "俺たちの番だ！"),
    "g_turn2": ("いくぞー！", "いくぞー！"),
    "g_again": ("もう いっかいだ！", "もう一回だ！"),
    "g_home": ("ひとり ついたぞ！", "一人、着いたぞ！"),
    "g_win": ("やったー！ おれたちの かち！ つぎも まけないぞ！", "やったー！ 俺たちの勝ち！ 次も、負けないぞ！"),
    "g_lose": ("くっそー！ つぎは まけないぞ！", "くっそー！ 次は、負けないぞ！"),
}

# kind: n（おはなし）、bump_do（まるシマチームが がおチームを もどした）、bump_got（がおチームに もどされた）
#   がおの ばんの こたえ（gans）は がおが いう。bump の 2つは いつも 子どもが いう（相手は がお）。
SCENES = [
    {"id": "bump_do", "kind": "bump_do", "who": "gao", "place": "park",
     "ask": ("うわっ！ もどされた〜！", "うわっ！ 戻された〜！"),
     "mihon": "ごめんね！ おさきに！", "chunks": ["ごめんね！", "おさきに！"],
     "keys": [["ごめん"], ["おさき", "お先"]],
     "reply": ("くっそー！ でも まけないぞ！", "くっそー！ でも、負けないぞ！")},
    {"id": "bump_got", "kind": "bump_got", "who": "gao", "place": "park",
     "ask": ("へへっ、ごめんな！ おさきに！", "へへっ、ごめんな！ お先に！"),
     "mihon": "もう〜！ でも つぎは まけないよ！", "chunks": ["もう〜！", "でも つぎは", "まけないよ！"],
     "keys": [["もう"], ["つぎ", "次"], ["まけない", "負けない"]],
     "reply": ("のぞむところだ！", "望むところだ！")},
    # ---- おはなし（ざつだん） ----
    {"id": "kinou", "kind": "n", "who": "doshin", "place": "park",
     "ask": ("ねえねえ、きのう なに した？", "ねえねえ、昨日、何した？"),
     "mihon": "こうえんで じてんしゃに のったよ。", "chunks": ["こうえんで", "じてんしゃに のったよ。"],
     "keys": [["こうえん", "公園"], ["じてんしゃ", "自転車"], ["のった", "乗った"]],
     "gans": ("こうえんで じてんしゃに のったぜ！", "公園で、自転車に乗ったぜ！"),
     "reply": ("いいな！ こんど いっしょに のろうね。", "いいな！ 今度、一緒に乗ろうね。")},
    {"id": "suki", "kind": "n", "who": "mii", "place": "park",
     "ask": ("ねえ、なんの どうぶつが すき？", "ねえ、何の動物が好き？"),
     "mihon": "うまが すき！ みいちゃんは？", "chunks": ["うまが すき！", "みいちゃんは？"],
     "keys": [["うま", "馬"], ["すき", "好き"], ["みい"]],
     "gans": ("ライオンが すきだ！ みいは？", "ライオンが好きだ！ みいは？"),
     "reply": ("わたしは うさぎが すき！", "私は、うさぎが好き！")},
    {"id": "kutsu", "kind": "n", "who": "chu", "place": "park",
     "ask": ("みて みて、あたらしい くつ！", "見て見て、新しい靴！"),
     "mihon": "わあ、かっこいいね！", "chunks": ["わあ、", "かっこいいね！"],
     "keys": [["かっこいい", "格好いい", "かっこい"]],
     "gans": ("おっ、かっこいいな！", "おっ、格好いいな！"),
     "reply": ("えへへ、ありがとう！", "えへへ、ありがとう！")},
    {"id": "tanoshi", "kind": "n", "who": "kamejii", "place": "park",
     "ask": ("おかえり。きょうは なにが たのしかったかね？", "おかえり。今日は、何が楽しかったかね？"),
     "mihon": "おにごっこが たのしかったよ。", "chunks": ["おにごっこが", "たのしかったよ。"],
     "keys": [["おにごっこ", "鬼ごっこ"], ["たのしかった", "楽しかった"]],
     "gans": ("おにごっこが たのしかったぜ！", "鬼ごっこが、楽しかったぜ！"),
     "reply": ("それは よかったのう。", "それは、よかったのう。")},
    {"id": "samui", "kind": "n", "who": "nobbo", "place": "park",
     "ask": ("さむく なって きたね。", "寒くなってきたね。"),
     "mihon": "うん、てが つめたいね。", "chunks": ["うん、", "てが つめたいね。"],
     "keys": [["て", "手"], ["つめたい", "冷たい"]],
     "gans": ("ほんとだ、てが つめたいな。", "本当だ、手が冷たいな。"),
     "reply": ("てぶくろを すると いいよ。", "手袋をすると、いいよ。")},
    {"id": "onaka", "kind": "n", "who": "doshin", "place": "park",
     "ask": ("おなか すいた〜。ぐうぐう なってる〜。", "お腹すいた〜。ぐうぐう鳴ってる〜。"),
     "mihon": "ぼくも おなか すいた！ はやく かえろう！", "chunks": ["ぼくも おなか すいた！", "はやく かえろう！"],
     "keys": [["おなか", "お腹"], ["すいた"], ["かえろう", "帰ろう"]],
     "gans": ("おれも はらぺこだ！ はやく かえろうぜ！", "俺も、腹ぺこだ！ 早く帰ろうぜ！"),
     "reply": ("きょうの ごはん、なにかなあ。", "今日のご飯、何かなあ。")},
    {"id": "ehon", "kind": "n", "who": "chu", "place": "park",
     "ask": ("この あいだの えほん、もう よんだ？", "この間の絵本、もう読んだ？"),
     "mihon": "まだ よんで ないよ。おもしろい？", "chunks": ["まだ よんで ないよ。", "おもしろい？"],
     "keys": [["まだ"], ["よんで", "読んで"], ["おもしろい", "面白い"]],
     "gans": ("まだ よんで ないぜ。おもしろいのか？", "まだ読んでないぜ。面白いのか？"),
     "reply": ("うん！ さいごが びっくりなんだ！", "うん！ 最後が、びっくりなんだ！")},
    {"id": "ashita", "kind": "n", "who": "mii", "place": "park",
     "ask": ("あした、いっしょに あそべる？", "明日、一緒に遊べる？"),
     "mihon": "うん、あそべるよ！ なにして あそぶ？", "chunks": ["うん、あそべるよ！", "なにして あそぶ？"],
     "keys": [["あそべる", "遊べる"], ["なに", "何"], ["あそぶ", "遊ぶ"]],
     "gans": ("おう、あそべるぜ！ なにして あそぶ？", "おう、遊べるぜ！ 何して遊ぶ？"),
     "reply": ("なわとび しようよ！", "縄跳び、しようよ！")},
    {"id": "kurai", "kind": "n", "who": "kon", "place": "park",
     "ask": ("この みち、ちょっと くらくて こわいね。", "この道、ちょっと暗くて、怖いね。"),
     "mihon": "てを つないで いこう。", "chunks": ["てを つないで", "いこう。"],
     "keys": [["て", "手"], ["つない", "繋い"], ["いこう", "行こう"]],
     "gans": ("てを つないで いこうぜ。", "手を繋いで、行こうぜ。"),
     "reply": ("うん！ これなら こわくないね。", "うん！ これなら、怖くないね。")},
]
KANA = {
    "p_gao": "ガ'オチイムノ、バ'ンダヨ",
    "p_back_gao": "ガ'オチイムノ、コ'ワ、ス'タアトニ、モドッタ'ヨ",
    "p_home_gao": "ガ'オチイムガ、_ヒト'リ、オ'ウチニ、ツ'イタ",
    "p_lose": "ガ'オチイムノ、カ'チ、デ'モ、タ_クサン'、オハナシ'、デキ'タネ",
    "n3": "サ'ン", "n6": "ロ'ク",
}
ACC = {}


def main():
    pony = [[k, t, {}, KANA.get(k)] for k, t in PONY.items()]
    lines, yomi = [], {}
    def L(key, who, t, y): lines.append({"key": key, "who": who, "text": t}); yomi[key] = y
    for k, (t, y) in GAO.items(): L(k, "gao", t, y)
    out = []
    for s in SCENES:
        i = s["id"]
        pony += [[f"m_{i}", s["mihon"], {}, KANA.get(i)], [f"s_{i}", s["mihon"], {"speed": .72}, KANA.get(i)]]
        for j, c in enumerate(s["chunks"]): pony.append([f"c_{i}_{j}", c, {"speed": .8}, KANA.get(f"{i}_{j}")])
        L(f"a_{i}", s["who"], *s["ask"]); L(f"r_{i}", s["who"], *s["reply"])
        if "gans" in s: L(f"g_{i}", "gao", *s["gans"])
        out.append({"id": i, "kind": s["kind"], "who": s["who"], "gwho": s["who"], "hasG": False, "place": s["place"],
                    "ask": s["ask"][0], "gask": s["ask"][0], "mihon": s["mihon"], "chunks": s["chunks"], "keys": s["keys"],
                    "gans": s.get("gans", ("", ""))[0], "reply": s["reply"][0]})
    vd = ROOT / "nakama/voice"; (vd / "nk1").mkdir(parents=True, exist_ok=True)
    (vd / "pony.json").write_text(json.dumps(pony, ensure_ascii=False, indent=0))
    (vd / "nk1/lines.json").write_text(json.dumps(lines, ensure_ascii=False, indent=0))
    (vd / "nk1/yomi.json").write_text(json.dumps(yomi, ensure_ascii=False, indent=0))
    (vd / "nk1/acc.json").write_text(json.dumps(ACC, ensure_ascii=False, indent=0))
    data = {"pony": PONY, "gao": {k: v[0] for k, v in GAO.items()}, "scenes": out}
    (HERE / "src").mkdir(exist_ok=True)
    (HERE / "src/data.js").write_text("const SCRIPT = " + json.dumps(data, ensure_ascii=False) + ";\n")
    print(len(pony), "pony /", len(lines), "aivis")


if __name__ == "__main__":
    main()
