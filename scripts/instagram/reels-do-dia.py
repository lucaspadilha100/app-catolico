# python reels-do-dia.py <AAAA-MM-DD> <pasta-do-dia>: grava o Reels das 17h40 (o roteiro é ../especial/filme/curtas/<tema>.js); se já existe reel.mp4, só junta no fim o pedido para seguir
import glob, json, os, shutil, subprocess, sys

AQUI = os.path.dirname(os.path.abspath(__file__))
FILME = os.path.join(AQUI, "especial/filme")
PASTAS = os.path.join(AQUI, "../../docs/marca/instagram/curiosidades")
VIDEO = "reel-curiosidade.mp4"


def trilhas(arquivo):
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "stream=codec_type:format=duration", "-of", "json", arquivo], capture_output=True, text=True, check=True)
    d = json.loads(r.stdout)
    return {s["codec_type"] for s in d["streams"]}, float(d["format"]["duration"])



def juntar(video, fim, saida):
    medida = "scale=1080:1920:flags=lanczos,setsar=1,fps=30,format=yuv420p"
    som = "aresample=48000,aformat=channel_layouts=stereo"
    filtros = f"[0:v]{medida}[a];[1:v]{medida}[b];[0:a]{som}[c];[1:a]{som}[d];[a][c][b][d]concat=n=2:v=1:a=1[v][s]"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", video, "-i", fim, "-filter_complex", filtros, "-map", "[v]", "-map", "[s]", "-c:v", "libx264", "-profile:v", "high", "-preset", "medium", "-crf", "21", "-maxrate", "5000k", "-bufsize", "10000k", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", saida], check=True)
    return saida


def main():
    data, pasta = sys.argv[1], os.path.abspath(sys.argv[2])
    dia = next(iter(sorted(glob.glob(os.path.join(PASTAS, f"{data}-*")))), None)
    if not dia or glob.glob(os.path.join(dia, "[0-9]*.jpg")):
        return
    gravado = os.path.join(dia, "reel.mp4")
    pede = "" if data in json.load(open(os.path.join(FILME, "sem-pedido.json"))) else "dia"
    if os.path.exists(gravado) and not pede:
        return
    pronto = os.path.join(pasta, VIDEO)
    if os.path.exists(pronto):
        return
    roteiro = os.path.join(FILME, "curtas", os.path.basename(dia)[11:] + ".js")
    if not os.path.exists(gravado) and not os.path.exists(roteiro):
        print(f"::warning::Sem vídeo nem roteiro para {os.path.basename(dia)}.")
        return
    trabalho = os.path.join(pasta, ".reels")
    shutil.rmtree(trabalho, ignore_errors=True)
    os.makedirs(trabalho)
    try:
        junta = os.path.exists(gravado)
        subprocess.run([sys.executable, os.path.join(FILME, "filme.py"), os.path.join(FILME, "pedido-so.js") if junta else roteiro, trabalho], check=True, env={**os.environ, "PEDIDO": pede})
        filme = os.path.join(trabalho, "filme.mp4")
        if junta:
            filme = juntar(gravado, filme, os.path.join(trabalho, "junto.mp4"))
        tipos, segundos = trilhas(filme)
        if tipos != {"video", "audio"} or not 15 < segundos < 180:
            sys.exit(f"Reels com defeito: {tipos}, {segundos:.0f} s")
        shutil.move(filme, pronto)
        print(f"Reels das 17h40 gravado: {os.path.basename(dia)}, {segundos:.0f} s.")
    finally:
        shutil.rmtree(trabalho, ignore_errors=True)


if __name__ == "__main__":
    main()
