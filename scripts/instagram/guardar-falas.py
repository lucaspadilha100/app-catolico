# python guardar-falas.py <falas.json> <repositório das imagens>/vozes/antonio [segundos]: grava com o Antonio cada fala que ainda não está guardada (falas.json sai de falas-dos-dias.mjs)
import json, os, shutil, subprocess, sys, tempfile, time
from concurrent.futures import ThreadPoolExecutor

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "reel"))
from falar import SemVoz, gravar, juntar, nome_da_fala

dias, pasta = json.load(open(sys.argv[1])), sys.argv[2]
fim = time.time() + float(sys.argv[3]) if len(sys.argv) > 3 else float("inf")
falas = [f for f in dict.fromkeys(f for d in sorted(dias) for f in dias[d]) if not os.path.exists(os.path.join(pasta, nome_da_fala(f)))]
print(f"{len(falas)} falas por gravar", flush=True)


def uma(fala):
    if time.time() > fim:
        return None
    destino = os.path.join(pasta, nome_da_fala(fala))
    os.makedirs(os.path.dirname(destino), exist_ok=True)
    with tempfile.TemporaryDirectory() as t:
        try:
            mp3s = gravar(fala, t)
        except SemVoz as e:
            print(f"FALTOU: {fala[:70]} ({e})", flush=True)
            return False
        pronto = mp3s[0]
        if len(mp3s) > 1:
            pronto = os.path.join(t, "junto.mp3")
            juntar(mp3s, pronto, "-b:a", "48k")
        dura = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", pronto]))
        if dura < len(fala) * 0.035:
            print(f"CURTA: {dura:.1f} s para {len(fala)} letras: {fala[:70]}", flush=True)
            return False
        shutil.copy(pronto, destino + ".tmp")
        os.replace(destino + ".tmp", destino)
    return True


with ThreadPoolExecutor(6) as grupo:
    feitas = []
    for r in grupo.map(uma, falas):
        feitas.append(r)
        if len(feitas) % 200 == 0:
            print(f"{len(feitas)} de {len(falas)}", flush=True)
print(f"{feitas.count(True)} gravadas, {feitas.count(False)} com falha, {feitas.count(None)} ficaram para depois")
sys.exit(1 if feitas.count(True) < len(falas) else 0)
