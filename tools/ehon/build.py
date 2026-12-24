# おんどく えほんの ページを 1まいの ehon/index.html に まとめる：python3 tools/ehon/build.py
from pathlib import Path
H = Path(__file__).resolve().parent; R = H.parents[1]
js = "\n".join(p.read_text() for p in [H / "src/base.js", R / "tools/game/rig/part_chars.js", H / "src/art.js", H / "src/art2.js", H / "src/art3.js", H / "src/art4.js", H / "src/art5.js", H / "src/art6.js", H / "src/art7.js", H / "src/art8.js", H / "src/art9.js", H / "src/scenes.js", H / "src/scenes2.js", H / "src/scenes3.js", H / "src/scenes4.js", H / "src/scenes5.js", H / "src/scenes6.js", H / "src/scenes7.js", H / "src/scenes8.js", H / "src/scenes9.js", H / "src/scenes10.js", H / "src/scenes11.js", H / "src/scenes12.js", H / "src/scenes13.js", H / "src/scenes14.js", H / "src/scenes15.js", H / "src/paint.js", H / "src/paintcfg.js", H / "src/paint2.js", H / "src/cutin.js", H / "src/data.js", H / "src/sky.js", H / "src/menu.js", H / "src/main.js"])
(R / "ehon/index.html").write_text((H / "src/shell.html").read_text().replace("/*__JS__*/", js))
import subprocess, tempfile, os
tf = tempfile.NamedTemporaryFile("w", suffix=".js", delete=False); tf.write(js); tf.close()
r = subprocess.run(["node", "--check", tf.name], capture_output=True, text=True); os.unlink(tf.name)
assert r.returncode == 0, "JS の 文法エラー:\n" + r.stderr[:600]  # こわれた まま 出さない
print("ehon/index.html", len(js))
