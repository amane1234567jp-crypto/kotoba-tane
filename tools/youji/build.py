# ことばすごろく ようちえん の ページを 1まいの index.html に まとめる：python3 tools/youji/build.py
from pathlib import Path
H = Path(__file__).resolve().parent; R = H.parents[1]
js = "\n".join((p).read_text() for p in [H / "src/base.js", R / "tools/game/rig/part_chars.js", H / "src/data.js", H / "src/main.js"])
(R / "youji/index.html").write_text((H / "src/shell.html").read_text().replace("/*__JS__*/", js))
print("youji/index.html", len(js))
