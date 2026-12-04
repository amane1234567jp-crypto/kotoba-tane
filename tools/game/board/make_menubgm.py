"""メニュー画面の BGM を つくる（2026-12-04）：明るい マリンバ風（版2：6/8拍子）
  python3 board/make_menubgm.py   （tools/game で 実行）
  → board/sfx/menubgm.mp3（ゲームには sfx_menubgm として 入る。ループの 前後に 0.5びょうずつ つづきの 音）
  → board/menu_bgm_len.js（MENU_BGM_LEN：ループの ながさ）"""
import subprocess, wave, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from make_bgm import *

# 2026-12-04 版2：ゲームの メイン曲（112BPM・4拍子・マリンバと シェイカー）と にないように、はずむ 6/8拍子（スキップの リズム）・ニ長調・ピアノの きざみ・ウッドブロック
def D_jig(put, t0, tim, b, pb):
    put("drum", t0, kick(), .45); put("drum", t0 + tim(3), kick(), .3)
    put("drum", t0 + tim(2), wood(), .35); put("drum", t0 + tim(5), wood(), .45)
    if b % 4 == 3: [put("drum", t0 + tim(3) + i * .09, tom(200 - i * 30), .35) for i in range(3)]
kw = dict(bpm=176, root=62, scale=MAJ, bars=16, per_bar=6, lead=marimba, lead2=glock, drums=D_jig, comp="piano", bass="sq",
   mel="5 3 5 1' - 5 | 6 - 4 2 - . | 3 1 3 5 - 3 | 4 - 2 5, - . | 5 3 5 1' - 5 | 6 1' 6 4 - 6 | 5 - 3 2 - 7, | 1 - - . . . | 1' - 7 6 - 5 | 4 - 6 1' - . | 7 - 6 5 - 3 | 2 - 3 5 - . | 1' - 7 6 - 5 | 4 6 1' 2' - 1' | 7 - 5 6 - 7 | 1' - - . . .",
   chords=[1, 4, 1, 5, 1, 4, 5, 1, 4, 4, 5, 5, 4, 4, 5, 1])
x, L = song("menu", **kw); x = norm(x)
tmp = G / "board/sfx/menubgm.wav"
with wave.open(str(tmp), "wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype(np.int16).tobytes())
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", str(tmp), "-ar", str(SR), "-ac", "1", "-b:a", "64k", str(G / "board/sfx/menubgm.mp3")], check=True); tmp.unlink()
(G / "board/menu_bgm_len.js").write_text(f"/* メニュー BGM の ループの ながさ（びょう）。make_menubgm.py が かく */\nconst MENU_BGM_LEN = {round(L, 5)};\n")
print("menubgm", round(L, 2), "s")
