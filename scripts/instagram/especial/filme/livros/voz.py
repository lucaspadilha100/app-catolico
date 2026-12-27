# python voz.py mc/1 <pasta gravada>: guarda a narração do capítulo em <livro>/voz/<cap>.zip, para o robô gravar sem narrar de novo
import json, os, shutil, subprocess, sys, zipfile

AQUI = os.path.dirname(os.path.abspath(__file__))
livro, cap = sys.argv[1].split("/")
pasta = sys.argv[2]
planos = json.load(open(os.path.join(pasta, "planos.json")))
grupos, antes = [], None
for p in planos:
    if p.get("mudo"):
        antes = None
        continue
    if p["f"] != antes:
        grupos.append([])
    grupos[-1].append(p["t"])
    antes = p["f"]
destino = os.path.join(AQUI, livro, "voz", cap + ".zip")
os.makedirs(os.path.dirname(destino), exist_ok=True)
falas = {}
provisorio = os.path.join(pasta, "voz.zip")
with zipfile.ZipFile(provisorio, "w", zipfile.ZIP_STORED) as z:
    for i, g in enumerate(grupos):
        wav = os.path.join(pasta, f"fala{i}.wav")
        marcas = json.load(open(wav + ".json"))
        if not marcas:
            raise SystemExit(f"a fala {i} saiu na voz de reserva: narre de novo")
        z.writestr(zipfile.ZipInfo(f"{i}.mp3"), subprocess.run(["ffmpeg", "-v", "error", "-i", wav, "-b:a", "64k", "-f", "mp3", "pipe:1"], capture_output=True, check=True).stdout)
        falas[" ".join(g)] = {"arquivo": f"{i}.mp3", "marcas": marcas}
    z.writestr(zipfile.ZipInfo("falas.json"), json.dumps(falas, ensure_ascii=False))
shutil.copyfile(provisorio, destino + ".tmp")
os.replace(destino + ".tmp", destino)
os.remove(provisorio)
print(destino, len(falas), "falas", round(os.path.getsize(destino) / 1e6, 1), "MB")
