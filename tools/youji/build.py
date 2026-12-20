"""ことばすごろく ようじばん を 組み立てる: python3 tools/youji/build.py [出力フォルダ]
ことばすごろく本体（tools/game/board/build.py）で ページを 作り、ようじばんの 中身（youji.js・場面・2おうふくめ）を 足す。
出力（既定は 公開リポジトリの youji/）：index.html と packs/yj_*.json（ステージごとの 声）。
声は tools/youji/audio/（youji-voice-out ブランチの pony/・yj/ を まとめて 置く）。"""
import base64, json, re, subprocess, sys
from pathlib import Path
Y = Path(__file__).resolve().parent; G = Y / "engine"; R = Y.parents[1]  # 本体は ようじばんに 要る 分だけ 写した もの（engine/）
OUT = Path(sys.argv[1]) if len(sys.argv) > 1 else R / "youji"
OUT.mkdir(parents=True, exist_ok=True); (OUT / "packs").mkdir(exist_ok=True)
subprocess.run(["python3", str(Y / "make_youji.py")], check=True)
subprocess.run(["python3", "board/build.py"], cwd=G, check=True)
page = (G / "board/board_demo.html").read_text(); (G / "board/board_demo.html").unlink(); (G / "board/check.js").unlink(missing_ok=True)
sits = (Y / "out/sits_youji.json").read_text(); more = (Y / "out/more_youji.json").read_text(); extra = (Y / "out/stage_extra.json").read_text()
add = ("\n/* ---- ようじばん ---- */\nconst YJ_EXTRA = " + extra + ";\nSITS.push(..." + sits + ");\nObject.assign(MORE, " + more + ");\n"
       + (G / "board/youji.js").read_text() + "\n")
i = page.rindex("</script>"); page = page[:i] + add + page[i:]
# セーブなどは ことばすごろくと べつに。なまえも ようじばんに
for a, b in [("kotoba-tane-save", "kotoba-youji-save"), ("kotoba-tane-genre", "kotoba-youji-genre"), ("kotoba-tane-unlock", "kotoba-youji-unlock"),
             ('"mtitle", "ことばのたね"', '"mtitle", "ことばすごろく ようじばん"'), ('[..."ことばのたね"]', '[..."ようじばん"]'),
             ('sec("ことばのたね", [h("p", "", "小学1年生くらいの子が', 'sec("ことばすごろく ようじばん", [h("p", "", "幼稚園くらいの子が')]:
    page = page.replace(a, b)
head = ('<!doctype html>\n<html lang="ja"><head><meta charset="utf-8">\n'
        '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n<meta name="robots" content="noindex">\n'
        '<meta name="apple-mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-title" content="ようじばん">\n'
        '<title>ことばすごろく ようじばん</title>\n<style>body{margin:0}</style>\n</head><body>\n')
(OUT / "index.html").write_text(head + page + "\n</body></html>\n")
# 声の パック
S = json.loads(sits); ST = {s["id"]: s["stage"] for s in S}; X = json.loads(extra)
AU = Y / "audio"; packs = {st: {} for st in ["yj_youchien", "yj_ouchi", "yj_kouen", "yj_odekake"]}
def stage_of(k):
    m = re.match(r"^(?:sq2|sa2|sq|sr|sa|sg|sx)_(y[a-z0-9]+)", k)
    if m and m.group(1) in ST: return ST[m.group(1)]
    m = re.match(r"^(?:p_blk|blk|rs)_(yj_[a-z]+)$", k)
    if m: return m.group(1)
    for st, evs in X["events"].items():
        if any(e[2] == k for e in evs.values()): return st
    return None
miss = 0
for p in sorted(AU.glob("*.mp3")):
    st = stage_of(p.stem)
    if st: packs[st][p.stem] = base64.b64encode(p.read_bytes()).decode()
    else: miss += 1
for st in packs:  # BGM（ことばすごろくの 曲を かりている：あそびば・おうち1・こうえん・おみせ）
    packs[st].update(json.loads((G / "bgm" / f"{st}.json").read_text()))
for st, d in packs.items(): (OUT / "packs" / f"{st}.json").write_text(json.dumps(d))
print(OUT / "index.html", round((OUT / "index.html").stat().st_size / 1e6, 1), "MB", {k: len(v) for k, v in packs.items()}, "ステージ外の 声", miss)
