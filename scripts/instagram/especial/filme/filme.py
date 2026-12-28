# python filme.py <roteiro.js> <pasta> [--so-som]: narra, desenha e monta <pasta>/filme.mp4 (um plano por frase, legenda palavra por palavra, efeitos sonoros)
# Primeiro plano com `dia` (recorte.cjs): a trilha muda com a cena, mas volume e tamanho são os do Reels do dia
# FORMATO=deitado desenha em 1920 x 1080 (filme-deitado.mp4). Capítulo com `musica` nos planos usa a trilha que muda com a cena e a qualidade alta
import json, os, re, shutil, subprocess, sys

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path[:0] = [AQUI, os.path.join(AQUI, "../../reel")]
from montar import TRILHA, compressao, reduzir
from sons import faixa


def espacar(cortes, minimo=8):
    """Tira a música que duraria menos de 8 segundos: o trecho fica com a de antes, e o do começo, com a de depois."""
    trechos = [[a[0], b[0], a[1]] for a, b in zip(cortes, cortes[1:])]
    i = 0
    while i < len(trechos):
        if i and trechos[i][2] == trechos[i - 1][2]:
            trechos[i - 1][1] = trechos.pop(i)[1]
            i -= 1
        elif trechos[i][1] - trechos[i][0] < minimo and len(trechos) > 1:
            if i:
                trechos[i - 1][1] = trechos.pop(i)[1]
                i -= 1
            else:
                ini = trechos.pop(0)[0]
                trechos[0][0] = ini
        else:
            i += 1
    return [[ini, clima] for ini, _, clima in trechos] + [cortes[-1]]


roteiro, pasta = os.path.abspath(sys.argv[1]), os.path.abspath(sys.argv[2])
os.makedirs(pasta, exist_ok=True)
nome = "filme-deitado" if os.environ.get("FORMATO") == "deitado" else "filme"
planos, tempos, quadros = (os.path.join(pasta, n) for n in ("planos.json", "tempos.json", "quadros-" + nome))
node = ["node", os.path.join(AQUI, "quadros.cjs")]
subprocess.run([*node, "planos", roteiro, planos], check=True)
subprocess.run([sys.executable, os.path.join(AQUI, "narrar.py"), planos, pasta, re.sub(r"([^/]+)\.js$", r"voz/\1.zip", roteiro)], check=True)
dados = json.load(open(tempos))
total = dados["total"]
faixa([(p["ini"] + em, nome) for p in dados["planos"] for em, nome in p.get("som", [])], total, os.path.join(pasta, "efeitos.wav"))
do_dia = bool(dados["planos"][0].get("dia"))
com_musica = any(p.get("musica") for p in dados["planos"])
longo = com_musica and not do_dia
trilha = TRILHA
if com_musica:
    from musica import compor
    trilha, guardada = os.path.join(pasta, "musica.wav"), os.path.join(pasta, "musica.json")
    cortes = [[p["ini"], p["musica"]] for p in dados["planos"] if p.get("musica")] + [[total, "fim"]]
    if do_dia:
        cortes = espacar(cortes)
    if not (os.path.exists(guardada) and json.load(open(guardada)) == cortes):
        compor([tuple(c) for c in cortes[:-1]], total, trilha)
        json.dump(cortes, open(guardada, "w"))
ALTA = ["-c:v", "libx264", "-profile:v", "high", "-preset", "medium", "-crf", "19", "-maxrate", "9000k", "-bufsize", "18000k", "-pix_fmt", "yuv420p", "-r", "30", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-movflags", "+faststart"]
if os.environ.get("MESTRE"):
    ALTA = ["-vf", "scale=in_range=pc:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709:flags=lanczos+accurate_rnd,format=yuv420p", "-color_range", "tv", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", *ALTA]
    ALTA[ALTA.index("-crf") + 1], ALTA[ALTA.index("-preset") + 1], ALTA[ALTA.index("-maxrate") + 1], ALTA[ALTA.index("-bufsize") + 1] = "12", "veryfast", "40000k", "80000k"
so_som = "--so-som" in sys.argv
anterior = os.path.join(pasta, "anterior.mp4")
if so_som:
    os.replace(os.path.join(pasta, nome + ".mp4"), anterior)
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
args += ["-i", os.path.join(pasta, "efeitos.wav"), "-stream_loop", "-1", "-i", trilha]
filtros.append("".join(f"[f{i}]" for i in range(1, n + 1)) + f"amix=inputs={n}:normalize=0,atrim=0:{total}{',pan=stereo|c0=c0|c1=c0' if longo else ''}[voz]")
filtros.append(f"[{n + 1}:a]volume=0.55{',pan=stereo|c0=c0|c1=c0' if longo else ''}[som]")
filtros.append(f"[{n + 2}:a]aresample=48000,volume={0.4 if longo else 0.13 if com_musica else 0.22},atrim=0:{total},afade=t=in:d=0.6,afade=t=out:st={total - 2}:d=2[{'baixa' if longo else 'fundo'}]")
if longo:
    filtros.append("[voz]asplit[narra][chave]")
    filtros.append("[baixa][chave]sidechaincompress=threshold=0.03:ratio=4:attack=80:release=900[fundo]")
filtros.append(f"[{'narra' if longo else 'voz'}][som][fundo]amix=inputs=3:normalize=0,alimiter=limit=0.95[a]")
saida = os.path.join(pasta, nome + ".mp4")
args += ["-filter_complex", ";".join(filtros), "-map", "0:v", "-map", "[a]", *(["-c:v", "copy", "-c:a", "aac", "-b:a", "192k" if longo else "128k", "-movflags", "+faststart"] if so_som else [*(ALTA if longo else [*(["-vf", "scale=720:1280"] if reduzir(total) else []), *compressao(total)])]), "-t", str(total), saida]
subprocess.run(args, check=True)
shutil.rmtree(quadros, ignore_errors=True)
print(saida, total)
