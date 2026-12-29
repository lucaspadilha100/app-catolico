# python guardar-vozes.py <roteiro.js ...>: narra e guarda em <pasta>/voz/<nome>.zip (se ele já existe, só o que mudou vai para <nome>.novas.zip, para o repositório não crescer), para o robô gravar sem depender do serviço de voz. Fala que o serviço recusar fica para a próxima vez. Sem argumentos: todos os de roteiros/ e os de curtas/ que têm data marcada
import asyncio, glob, json, os, re, subprocess, sys, tempfile, time, zipfile

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, AQUI)
from narrar import limpa, ouvir

DATAS = os.path.join(AQUI, "../../../../docs/marca/instagram/curiosidades")


def falas_do(planos):
    grupos, antes = [], None
    for p in planos:
        if p.get("mudo"):
            antes = None
            continue
        if p["f"] != antes:
            grupos.append([])
        grupos[-1].append(p["t"])
        antes = p["f"]
    return [" ".join(g) for g in grupos]


def narrada(texto, ritmo, mp3):
    for n in range(6):
        try:
            marcas = asyncio.run(ouvir(texto, mp3, ritmo))
            if limpa("".join(m[2] for m in marcas)) == limpa(texto) or n > 1 and marcas:
                return marcas
        except Exception as e:
            print(f"  tentativa {n + 1}: {type(e).__name__}", file=sys.stderr)
        time.sleep(min(60, 2 ** n))
    print(f"  a voz não respondeu: {texto[:60]}", file=sys.stderr)


def guardar(roteiro):
    destino = re.sub(r"([^/]+)\.js$", r"voz/\1.zip", roteiro)
    with tempfile.TemporaryDirectory() as pasta:
        lista = os.path.join(pasta, "planos.json")
        subprocess.run(["node", os.path.join(AQUI, "quadros.cjs"), "planos", roteiro, lista], check=True, stdout=subprocess.DEVNULL)
        planos = json.load(open(lista))
        textos, prontas = falas_do(planos), {}
        if os.path.exists(destino):
            with zipfile.ZipFile(destino) as z:
                textos = [t for t in textos if t not in json.loads(z.read("falas.json"))]
            destino = destino.replace(".zip", ".novas.zip")
        if not textos:
            if os.path.exists(destino):
                os.remove(destino)
            return
        if os.path.exists(destino):
            with zipfile.ZipFile(destino) as z:
                f = json.loads(z.read("falas.json"))
                prontas = {t: (z.read(f[t]["arquivo"]), f[t]["marcas"]) for t in textos if t in f}
            if len(prontas) == len(set(textos)) == len(f):
                return
        falas, antes = {}, len(prontas)
        for t in textos:
            if t not in prontas:
                mp3 = os.path.join(pasta, "fala.mp3")
                marcas = narrada(t, planos[0].get("ritmo"), mp3)
                if not marcas:
                    continue
                som = subprocess.run(["ffmpeg", "-v", "error", "-i", mp3, "-ac", "1", "-c:a", "libopus", "-b:a", "40k", "-f", "ogg", "pipe:1"], capture_output=True, check=True).stdout
                prontas[t] = (som, marcas)
        faltam = len(set(textos)) - len(prontas)
        if faltam and len(prontas) == antes:
            return faltam
        os.makedirs(os.path.dirname(destino), exist_ok=True)
        with zipfile.ZipFile(destino + ".tmp", "w", zipfile.ZIP_STORED) as z:
            for i, (t, (som, marcas)) in enumerate(prontas.items()):
                z.writestr(zipfile.ZipInfo(f"{i}.ogg"), som)
                falas[t] = {"arquivo": f"{i}.ogg", "marcas": marcas}
            z.writestr(zipfile.ZipInfo("falas.json"), json.dumps(falas, ensure_ascii=False))
        os.replace(destino + ".tmp", destino)
    print(os.path.relpath(destino, AQUI), len(falas), "falas", round(os.path.getsize(destino) / 1e3), "KB", f"faltam {faltam}" if faltam else "", flush=True)
    return faltam


def todos():
    hoje = time.strftime("%Y-%m-%d")
    for d in sorted(glob.glob(os.path.join(DATAS, "20*"))):
        n = os.path.basename(d)
        r = os.path.join(AQUI, "curtas", n[11:] + ".js")
        if n[:10] >= hoje and os.path.exists(r) and not glob.glob(os.path.join(d, "*.mp4")):
            yield r
    yield from sorted(glob.glob(os.path.join(AQUI, "roteiros", "*.js")))


faltou = []
for r in [os.path.abspath(x) for x in sys.argv[1:]] or list(todos()):
    try:
        if guardar(r):
            faltou.append(r)
    except subprocess.CalledProcessError as e:
        print(f"{r}: {e}", file=sys.stderr)
        faltou.append(r)
print(f"{len(faltou)} roteiros com fala por narrar")
sys.exit(1 if faltou else 0)
