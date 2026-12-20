"""ぽにーの声（ようじばん用）: python3 pony_gen_y.py jobs.json outdir
pony_gen.py と おなじ だが、カナの 指定が ない せりふは、ことばすごろくで 手で なおした アクセント（fix_pony3.json・fix.json）を
ことばごと（アクセント句ごと）に あてはめて から 作る（2026-12-20 あまねさん「イントネーションが へん」→ 手直しの 流用）。
あてはめるのは、手直しの 中で おなじ ことばが 2回 以上 あり、その 8わり 以上が 同じ アクセントの ときだけ。"""
import collections, json, re, subprocess, sys
from pathlib import Path
raw = json.loads(Path(sys.argv[1]).resolve().read_text()); OUT = Path(sys.argv[2]).resolve()
jobs = raw["jobs"] if isinstance(raw, dict) else raw
sys.path.insert(0, str(Path(__file__).resolve().parent))
import gen_listen as g
OUT.mkdir(parents=True, exist_ok=True)
T = Path(__file__).resolve().parents[1]
src = []
for p in [T / "game/sit/fix_pony3.json", T / "sit/fix.json"]:
    if p.exists(): src += [v for v in json.loads(p.read_text()).values() if isinstance(v, str)]
plain = lambda ph: re.sub(r"['_？?]", "", ph)
D = collections.defaultdict(collections.Counter)
for v in src:
    for ph in re.split(r"[、/]", v):
        ph = ph.strip().replace("？", "")
        if ph and "'" in ph: D[plain(ph)][ph] += 1
BEST = {}
for k, c in D.items():
    (ph, n), tot = c.most_common(1)[0], sum(c.values())
    if n >= 2 and n / tot >= .8: BEST[k] = ph
# 公開リポジトリでは 手直しの もとの ファイルが ないので、ことばごとの 表（youji_accent.json）を つかう
AJ = Path(__file__).resolve().parent / "youji_accent.json"
if not BEST and AJ.exists(): BEST = json.loads(AJ.read_text())
st = g.BASE["metan"][0]
for key, text, ov, kana in jobs:
    note2 = ""
    if not kana:
        k0 = g.syn.create_audio_query(text, st).kana
        parts = re.split(r"([、/])", k0); ch = False
        last = max(i for i, ph in enumerate(parts) if ph not in ("、", "/", ""))
        for i, ph in enumerate(parts):
            if ph in ("、", "/") or not ph: continue
            if i == last and not ph.endswith("？"): continue  # 文の おわり（きく とき いがい）は もとの アクセントの まま
            q = ph.endswith("？"); base = ph.replace("？", "")
            b = BEST.get(plain(base))
            if b and b.replace("_", "") != base.replace("_", ""):
                parts[i] = b + ("？" if q else ""); ch = True
        if ch: kana = "".join(parts); note2 = f" [手直し流用 {k0} → {kana}]"
    w, t, k2, note = g.tuned(key, "metan", ov or {}, 24000, text=text, extra_fix=({key: kana} if kana else {}))
    tmp = OUT / f"{key}.wav"; tmp.write_bytes(w)
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", str(tmp), "-af", "loudnorm=I=-22:TP=-1.5:LRA=8", "-ar", "24000", "-ac", "1", "-b:a", "40k", str(OUT / f"{key}.mp3")], check=True)
    tmp.unlink(); print(key, t, "→", k2, note + note2, flush=True)
