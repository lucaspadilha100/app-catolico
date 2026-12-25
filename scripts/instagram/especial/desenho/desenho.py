# python desenho.py <roteiro.json> <pasta>: narra cada cena, calcula os tempos, desenha os quadros e monta <pasta>/desenho.mp4
import json, os, subprocess, sys
AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(AQUI, "../../reel"))
from falar import sintetizar
from montar import TRILHA, duracao

ANTES, DEPOIS = 0.4, 0.9
roteiro, pasta = sys.argv[1], sys.argv[2]
cenas = json.load(open(roteiro))
os.makedirs(pasta, exist_ok=True)
falas = []
for i, c in enumerate(cenas):
    w = None
    if c.get("fala"):
        w = os.path.join(pasta, f"fala{i}.wav")
        if not os.path.exists(w):
            sintetizar(c["fala"], w)
    falas.append(w)
    c["dur"] = round(max(c.get("min", 0), ANTES + (duracao(w) if w else 0) + DEPOIS), 3)
tempos = os.path.join(pasta, "tempos.json")
json.dump(cenas, open(tempos, "w"), ensure_ascii=False, indent=1)
if "--so-tempos" in sys.argv:
    sys.exit()
quadros = os.path.join(pasta, "quadros")
subprocess.run(["node", os.path.join(AQUI, "quadros.cjs"), tempos, quadros], check=True)
total = sum(c["dur"] for c in cenas)
args = ["ffmpeg", "-y", "-loglevel", "error", "-framerate", "25", "-i", os.path.join(quadros, "q%05d.jpg")]
fil, ent, ini = [], 1, 0.0
for c, w in zip(cenas, falas):
    if w:
        args += ["-i", w]
        ms = int((ini + ANTES) * 1000)
        fil.append(f"[{ent}:a]aresample=48000,adelay={ms}|{ms},apad[f{ent}]")
        ent += 1
    ini += c["dur"]
args += ["-stream_loop", "-1", "-i", TRILHA]
n = ent - 1
fil.append("".join(f"[f{i}]" for i in range(1, ent)) + f"amix=inputs={n}:normalize=0,atrim=0:{total:.3f}[voz]")
fil.append(f"[{ent}:a]aresample=48000,volume=0.22,atrim=0:{total:.3f},afade=t=in:d=1.5,afade=t=out:st={total - 2.5:.3f}:d=2.5[fundo]")
fil.append("[voz][fundo]amix=inputs=2:normalize=0,alimiter=limit=0.95[a]")
saida = os.path.join(pasta, "desenho.mp4")
args += ["-filter_complex", ";".join(fil), "-map", "0:v", "-map", "[a]", "-c:v", "libx264", "-profile:v", "high", "-preset", "medium", "-crf", "20",
         "-pix_fmt", "yuv420p", "-r", "30", "-c:a", "aac", "-b:a", "160k", "-ar", "48000", "-movflags", "+faststart", "-t", f"{total:.3f}", saida]
subprocess.run(args, check=True)
print(saida, round(total, 1))
