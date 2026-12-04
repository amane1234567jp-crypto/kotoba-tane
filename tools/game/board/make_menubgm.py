"""メニュー画面の BGM を つくる（2026-12-04）：明るい マリンバ風
  python3 board/make_menubgm.py   （tools/game で 実行）
  → board/sfx/menubgm.mp3（ゲームには sfx_menubgm として 入る。ループの 前後に 0.5びょうずつ つづきの 音）
  → board/menu_bgm_len.js（MENU_BGM_LEN：ループの ながさ）"""
import subprocess, wave, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from make_bgm import *

kw = dict(bpm=116, root=65, scale=MAJ, bars=8, lead=marimba, lead2=glock, drums=D_easy, comp="pluck", bass="tri", swing=.22, extra=X_birds,
   mel="1 - 3 5 1' - 5 - | 6 - 5 3 6 - - - | 4 - 6 1' 6 - 4 - | 3 - 2 - 5, - - - | 1 - 3 5 1' - 5 - | 6 5 6 1' 2' - 1' - | 7 - 6 - 5 - 7, - | 1 - - - . . . .",
   chords=[1, 6, 4, 5, 1, 4, 5, 1])
x, L = song("menu", **kw); x = norm(x)
tmp = G / "board/sfx/menubgm.wav"
with wave.open(str(tmp), "wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype(np.int16).tobytes())
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", str(tmp), "-ar", str(SR), "-ac", "1", "-b:a", "64k", str(G / "board/sfx/menubgm.mp3")], check=True); tmp.unlink()
(G / "board/menu_bgm_len.js").write_text(f"/* メニュー BGM の ループの ながさ（びょう）。make_menubgm.py が かく */\nconst MENU_BGM_LEN = {round(L, 5)};\n")
print("menubgm", round(L, 2), "s")
