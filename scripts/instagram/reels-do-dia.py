# python reels-do-dia.py <AAAA-MM-DD> <pasta-do-dia>: grava o Reels das 17h40 quando a pasta da data só tem o texto (o roteiro é ../especial/filme/curtas/<tema>.js)
import glob, json, os, shutil, subprocess, sys

AQUI = os.path.dirname(os.path.abspath(__file__))
FILME = os.path.join(AQUI, "especial/filme")
PASTAS = os.path.join(AQUI, "../../docs/marca/instagram/curiosidades")
VIDEO = "reel-curiosidade.mp4"


def trilhas(arquivo):
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "stream=codec_type:format=duration", "-of", "json", arquivo], capture_output=True, text=True, check=True)
    d = json.loads(r.stdout)
    return {s["codec_type"] for s in d["streams"]}, float(d["format"]["duration"])


def main():
    data, pasta = sys.argv[1], os.path.abspath(sys.argv[2])
    dia = next(iter(sorted(glob.glob(os.path.join(PASTAS, f"{data}-*")))), None)
    if not dia or os.path.exists(os.path.join(dia, "reel.mp4")) or glob.glob(os.path.join(dia, "[0-9]*.jpg")):
        return
    pronto = os.path.join(pasta, VIDEO)
    if os.path.exists(pronto):
        return
    roteiro = os.path.join(FILME, "curtas", os.path.basename(dia)[11:] + ".js")
    if not os.path.exists(roteiro):
        print(f"::warning::Sem vídeo nem roteiro para {os.path.basename(dia)}.")
        return
    trabalho = os.path.join(pasta, ".reels")
    shutil.rmtree(trabalho, ignore_errors=True)
    os.makedirs(trabalho)
    try:
        subprocess.run([sys.executable, os.path.join(FILME, "filme.py"), roteiro, trabalho], check=True)
        filme = os.path.join(trabalho, "filme.mp4")
        tipos, segundos = trilhas(filme)
        if tipos != {"video", "audio"} or not 15 < segundos < 180:
            sys.exit(f"Reels com defeito: {tipos}, {segundos:.0f} s")
        shutil.move(filme, pronto)
        print(f"Reels das 17h40 gravado: {os.path.basename(dia)}, {segundos:.0f} s.")
    finally:
        shutil.rmtree(trabalho, ignore_errors=True)


if __name__ == "__main__":
    main()
