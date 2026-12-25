# python filme.py <roteiro.js> <pasta> [--so-som]: narra, desenha e monta <pasta>/filme.mp4 (um plano por frase, legenda palavra por palavra, efeitos sonoros)
import json, os, shutil, subprocess, sys

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path[:0] = [AQUI, os.path.join(AQUI, "../../reel")]
from montar import TRILHA, compressao, reduzir
from sons import faixa

roteiro, pasta = os.path.abspath(sys.argv[1]), os.path.abspath(sys.argv[2])
os.makedirs(pasta, exist_ok=True)
planos, tempos, quadros = (os.path.join(pasta, n) for n in ("planos.json", "tempos.json", "quadros"))
node = ["node", os.path.join(AQUI, "quadros.cjs")]
subprocess.run([*node, "planos", roteiro, planos], check=True)
subprocess.run([sys.executable, os.path.join(AQUI, "narrar.py"), planos, pasta], check=True)
dados = json.load(open(tempos))
total = dados["total"]
faixa([(p["ini"] + em, nome) for p in dados["planos"] for em, nome in p.get("som", [])], total, os.path.join(pasta, "efeitos.wav"))
so_som = "--so-som" in sys.argv
anterior = os.path.join(pasta, "anterior.mp4")
if so_som:
    os.replace(os.path.join(pasta, "filme.mp4"), anterior)
    args = ["ffmpeg", "-y", "-loglevel", "error", "-i", anterior]
else:
    shutil.rmtree(quadros, ignore_errors=True)
    partes = max(1, os.cpu_count() or 1)
    processos = [subprocess.Popen([*node, "quadros", roteiro, tempos, quadros, str(i), str(partes)]) for i in range(partes)]
    if any([p.wait() for p in processos]):
        raise SystemExit("os quadros não saíram")
    args = ["ffmpeg", "-y", "-loglevel", "error", "-framerate", "30", "-i", os.path.join(quadros, "q%05d.jpg")]
filtros = []
for i, f in enumerate(dados["falas"], 1):
    args += ["-i", f["wav"]]
    ms = int(f["em"] * 1000)
    filtros.append(f"[{i}:a]aresample=48000,adelay={ms}|{ms},apad[f{i}]")
n = len(dados["falas"])
args += ["-i", os.path.join(pasta, "efeitos.wav"), "-stream_loop", "-1", "-i", TRILHA]
filtros.append("".join(f"[f{i}]" for i in range(1, n + 1)) + f"amix=inputs={n}:normalize=0,atrim=0:{total}[voz]")
filtros.append(f"[{n + 1}:a]volume=0.55[som]")
filtros.append(f"[{n + 2}:a]aresample=48000,volume=0.22,atrim=0:{total},afade=t=in:d=0.6,afade=t=out:st={total - 2}:d=2[fundo]")
filtros.append("[voz][som][fundo]amix=inputs=3:normalize=0,alimiter=limit=0.95[a]")
saida = os.path.join(pasta, "filme.mp4")
args += ["-filter_complex", ";".join(filtros), "-map", "0:v", "-map", "[a]", *(["-c:v", "copy", "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart"] if so_som else [*(["-vf", "scale=720:1280"] if reduzir(total) else []), *compressao(total)]), "-t", str(total), saida]
subprocess.run(args, check=True)
shutil.rmtree(quadros, ignore_errors=True)
print(saida, total)
