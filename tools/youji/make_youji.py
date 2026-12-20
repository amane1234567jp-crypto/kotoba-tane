"""ことばすごろく ようじばん：台本（script.py・stages.py）を ことばすごろく本体の 形式に かえる。
  python3 tools/youji/make_youji.py
つくる もの
  tools/youji/out/sits_youji.json … 場面（ことばすごろくの sits と おなじ 形。id は「y」＋もとの id）
  tools/youji/out/more_youji.json … 2おうふくめ（MORE と おなじ 形）
  tools/youji/voice/pony.json      … ぽにーの 声の ジョブ（sa_・sa2_・p_blk_・blk_・ev_）
  tools/youji/voice/yj/lines.json, yomi.json … どうぶつの 声の ジョブ（sq_・sr_・sg_・sx_・sq2_・rs_）
2026-12-20 あまねさんの きめ：すごろくの 構造・場面の しくみは ことばすごろくに よせる（本体を 写して 中身だけ さしかえ）。
  2おうふくの 会話は のこす（MORE）。ライバルは ステージごと。"""
import json, re, sys
from pathlib import Path
HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import script as SC  # noqa: E402  ようちえん の 場面・STAGES・KANA
OUT = HERE / "out"; OUT.mkdir(exist_ok=True)
VD = HERE.parents[1] / "youji" / "voice"; (VD / "yj").mkdir(parents=True, exist_ok=True)  # 声の ジョブ（youji-voice ワークフローが 読む）

STAGE_ID = {"youchien": "yj_youchien", "ouchi": "yj_ouchi", "kouen": "yj_kouen", "odekake": "yj_odekake"}
RIVAL = {"yj_youchien": "gao", "yj_ouchi": "pyon", "yj_kouen": "kon", "yj_odekake": "chu"}
MOM = {"pyon": "pyonmama", "gao": "gaomama", "mii": "miimama", "chu": "chumama"}
# 場所（部屋）の なまえ：もとの place → 盤と 部屋の なまえ
PLACE = {"genkan": "げんかん", "heya": "おへや", "niwa": "おにわ", "ima": "リビング", "daidokoro": "だいどころ", "furo": "おふろば",
         "shinshitsu": "しんしつ", "kouen": "ひろば", "suna": "すなば", "buranko": "ブランコ", "super": "スーパー", "densha": "でんしゃ", "michi": "みち"}
# 1日の ながれで おわりの ほうに くる 場面は べつの ばしょ名に（はじめの マスで「おやすみ」が でないように）
PLACE_ID = {"omukae": "おむかえ", "sayonara": "おむかえ", "oyasumi": "ねる まえ", "motto": "ゆうがた", "tanoshikatta": "ゆうがた"}
# とおせんぼ に なった 場面（盤の マスでは ださない）
AS_BLOCK = {"doite"}
# 助詞を かえても まちがいに ならない・いみが かわる だけの ものは いいまちがいに しない
NO_WRONG = {"kutsu", "denwa", "daijoubu", "namae", "hoshii"}


def wrong_of(a):
    """がおたちの いいまちがい：助詞を とりかえる（ことばすごろくと おなじ 考え方）。かえられない ときは None"""
    swaps = [("を ", "が "), ("が ", "を "), ("に ", "で "), ("で ", "に "), ("は ", "が ")]
    for x, y in swaps:
        i = a.find(x)
        if i > 0: return a[:i] + y + a[i + len(x):]
    return None


def main():
    sits, more = [], {}
    pony, lines, yomi = [], [], {}
    def P(key, text, kana=None): pony.append([key, text, {}, kana])
    def A(key, who, text, y=None): lines.append({"key": key, "who": who, "text": text}); yomi[key] = y or text
    for s in SC.SCENES:
        if s["id"] in AS_BLOCK: continue
        st = STAGE_ID[s["stage"]]; rv = RIVAL[st]; sid = "y" + s["id"]
        if s["who"] == rv: raise SystemExit(f"{sid}: ライバル（{rv}）が 相手役に なっている")
        tiers = []
        for i, (a, keys) in enumerate(s["lv"]):
            t = {"a": a, "y": a, "keys": keys}
            if i == 2 and s["id"] not in NO_WRONG:
                w = wrong_of(a)
                if w: t["wrong"] = w; t["wy"] = w
            tiers.append(t)
        d = {"id": sid, "stage": st, "place": PLACE_ID.get(s["id"], PLACE[s["place"]]), "asker": s["who"], "intro": sid, "gaoOk": True,
             "q": s["ask"][0], "qy": s["ask"][1], "tiers": tiers, "res": s["reply"][0], "ry": s["reply"][1]}
        sits.append(d)
        more[sid] = {"turns": [{"q": s["ask2"][0], "a": s["m2"], "keys": s["keys2"]}], "res": s["reply"][0]}
        # ぽにーの お手本（段ごと・2おうふくめ）。アクセントの 手直しは script.py の KANA（もとの id_段）
        for i, t in enumerate(tiers): P(f"sa_{sid}_{i}", t["a"], SC.KANA.get(f"{s['id']}_{i}"))
        P(f"sa2_{sid}_0", s["m2"], SC.KANA.get(f"{s['id']}_3"))
        # あいての 声（ライバルの ばんで ママ・パパが かわる ときは その キャラでも）
        askers = [("", s["who"])]
        if s["who"] == "mama" and rv in MOM: askers.append(("_" + MOM[rv], MOM[rv]))
        for vk, who in askers:
            A(f"sq_{sid}{vk}", who, s["ask"][0], s["ask"][1]); A(f"sr_{sid}{vk}", who, s["reply"][0], s["reply"][1])
            A(f"sq2_{sid}_0{vk}", who, s["ask2"][0], s["ask2"][1]); A(f"sr_{sid}_m{vk}", who, s["reply"][0], s["reply"][1])
        for i, t in enumerate(tiers):  # ライバルの こたえ・いいまちがい
            A(f"sg_{sid}_{i}", rv, t["a"])
            if t.get("wrong"): A(f"sx_{sid}_{i}", rv, t["wrong"])
    # とおせんぼ と 盤の しかけ（youji.js の BLOCK_DEF・EVENTS と おなじ ことば）
    for st, b in BLOCKS.items():
        P(f"p_blk_{st}", b["intro"]); P(f"blk_{st}", b["say"]); A(f"rs_{st}", b["who"], b["res"], b.get("ry"))
    for st, evs in EVENTS.items():
        for node, (kind, n, key, text) in evs.items(): P(key, text)
    (OUT / "sits_youji.json").write_text(json.dumps(sits, ensure_ascii=False, indent=1))
    (OUT / "more_youji.json").write_text(json.dumps(more, ensure_ascii=False))
    (OUT / "stage_extra.json").write_text(json.dumps({"blocks": BLOCKS, "events": EVENTS, "rival": RIVAL}, ensure_ascii=False, indent=1))
    (VD / "pony.json").write_text(json.dumps(pony, ensure_ascii=False, indent=0))
    (VD / "yj/lines.json").write_text(json.dumps(lines, ensure_ascii=False, indent=0))
    (VD / "yj/yomi.json").write_text(json.dumps(yomi, ensure_ascii=False, indent=0))
    (VD / "yj/acc.json").write_text("{}")
    print(len(sits), "場面 /", len(pony), "ぽにー /", len(lines), "どうぶつ")
    for s in sits:
        for t in s["tiers"]:
            if t.get("wrong"): print("  いいまちがい", s["id"], t["wrong"])


# とおせんぼ（ことばすごろくの BLOCK_DEF と おなじ 形）。ようちえんは どしんが ねている（もとの「どいて」）
BLOCKS = {
    "yj_youchien": {"who": "doshin", "sleep": True, "intro": "どしんが ねていて とおれない！ こえを かけよう",
                    "say": "どいて ください", "keys": [["どいて", "退いて"], ["ください", "下さい"]],
                    "to": "どしんに いおう", "res": "あっ、ごめんね。どうぞ", "ry": "あっ、ごめんね。どうぞ"},
    "yj_ouchi": {"who": "kamejii", "sleep": False, "intro": "おじいちゃんが せんたくものを たくさん もって いるよ",
                 "say": "てつだうよ", "keys": [["てつだう", "手伝う", "てつだい", "手伝い"]],
                 "to": "おじいちゃんに いおう", "res": "ほっほ、ありがとう。たすかるよ", "ry": "ほっほ、ありがとう。助かるよ"},
    "yj_kouen": {"who": "doshin", "sleep": False, "intro": "どしんが おおきな ボールで あそんでいて とおれない！",
                 "say": "とおして ください", "keys": [["とおして", "通して"]],
                 "to": "どしんに いおう", "res": "あっ、ごめんね。どうぞ", "ry": "あっ、ごめんね。どうぞ"},
    "yj_odekake": {"who": "inukei", "sleep": False, "intro": "おまわりさんが いるよ。あいさつ しよう！",
                   "say": "こんにちは", "keys": [["こんにちは", "今日は"]],
                   "to": "おまわりさんに いおう", "res": "こんにちは。きを つけてね", "ry": "こんにちは。気をつけてね"},
}
# 盤の しかけ：a2＝すすむ、m2＝もどる、d1＝スタートへ（ことばすごろくと おなじ）
EVENTS = {
    "yj_youchien": {"a2": ["fwd", 2, "ev_yj1f", "せんせいに ほめられた！ 2マス すすむよ"], "m2": ["back", 2, "ev_yj1b", "くつを はきまちがえた！ 2マス もどるよ"],
                    "d1": ["home", 0, "ev_yj1h", "すいとうを わすれた！ スタートに もどるよ"]},
    "yj_ouchi": {"a2": ["fwd", 2, "ev_yj2f", "おてつだいで ほめられた！ 2マス すすむよ"], "m2": ["back", 2, "ev_yj2b", "おもちゃを ふんじゃった！ 2マス もどるよ"],
                 "d1": ["home", 0, "ev_yj2h", "パジャマが うらがえし！ スタートに もどるよ"]},
    "yj_kouen": {"a2": ["fwd", 2, "ev_yj3f", "すべりだいで しゅーっ！ 2マス すすむよ"], "m2": ["back", 2, "ev_yj3b", "ボールが ころがって いった！ 2マス もどるよ"],
                 "d1": ["home", 0, "ev_yj3h", "ぼうしが とんで いった！ スタートに もどるよ"]},
    "yj_odekake": {"a2": ["fwd", 2, "ev_yj4f", "あおしんごうが つづいた！ 2マス すすむよ"], "m2": ["back", 2, "ev_yj4b", "かいものメモを おとした！ 2マス もどるよ"],
                   "d1": ["home", 0, "ev_yj4h", "おさいふを わすれた！ スタートに もどるよ"]},
}

if __name__ == "__main__":
    main()
