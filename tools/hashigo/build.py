# まるシマの はしごと すべりだい の ページを 1まいの index.html に まとめる：python3 tools/hashigo/build.py
from pathlib import Path
H = Path(__file__).resolve().parent; R = H.parents[1]; S = H / "src"
parts = [S / "base.js", R / "tools/game/rig/part_chars.js", S / "data.js", S / "head.js", S / "mid1.js", S / "bg.js", S / "mid2.js", S / "tail.js"]
js = "\n".join(p.read_text() for p in parts)
(R / "hashigo/index.html").write_text((S / "shell.html").read_text().replace("/*__JS__*/", js))
print("hashigo/index.html", len(js))
