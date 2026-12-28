# python conferir.py mc/1 <pasta>: narra, compara o capítulo com a Bíblia do app e monta <pasta>/<livro>-<cap>.jpg (em pé) e -deitado.jpg, um quadro por plano. --ids 3,7 faz só alguns; --so-texto não desenha
import glob, json, os, shutil, subprocess, sys
from PIL import Image, ImageDraw

AQUI = os.path.dirname(os.path.abspath(__file__))
FILME = os.path.dirname(AQUI)
RAIZ = os.path.abspath(os.path.join(AQUI, "../../../../.."))
LIVROS = {"mt": "MAT", "mc": "MRK", "lc": "LUK", "jo": "JHN", "at": "ACT", "gn": "GEN", "ex": "EXO"}
livro, cap = sys.argv[1].split("/")
ids = [int(x) for x in sys.argv[sys.argv.index("--ids") + 1].split(",")] if "--ids" in sys.argv else None
O = os.path.join(os.path.abspath(sys.argv[2]), f"{livro}-{cap}")
os.makedirs(O, exist_ok=True)
R = os.path.join(AQUI, livro, cap + ".js")
node = ["node", os.path.join(FILME, "quadros.cjs")]
subprocess.run([*node, "planos", R, O + "/planos.json"], check=True)
P = json.load(open(O + "/planos.json"))
sys.path.insert(0, FILME)
from sons import desconhecidos
if desconhecidos(P):
    raise SystemExit(f"SOM QUE NÃO EXISTE: {desconhecidos(P)}")
if livro == "ss":
    subprocess.run([sys.executable, os.path.join(AQUI, "ss", "conferir_textos.py")], check=True, stdout=subprocess.DEVNULL)
    dia = next(x for x in json.load(open(os.path.join(AQUI, "ss", "textos.json"))) if x["id"] == cap)
    certo = " ".join(" ".join(x["partes"]) for x in dia["trechos"])
else:
    estado = json.load(open(glob.glob(f"{RAIZ}/public/biblia/f1/{LIVROS[livro]}.*.json")[0]))["capitulos"]
    c = estado[int(cap) - 1] if isinstance(estado, list) else estado[cap]
    certo = " ".join(v for v in (c if isinstance(c, list) else c["versiculos"]) if v)
dito = " ".join(p["t"] for p in P[1:] if p["t"])
if certo != dito:
    k = next((i for i, (x, y) in enumerate(zip(certo, dito)) if x != y), min(len(certo), len(dito)))
    raise SystemExit(f"TEXTO DIFERENTE\n  bíblia:  …{certo[max(0, k - 60):k + 80]}\n  roteiro: …{dito[max(0, k - 60):k + 80]}")
print(f"texto igual ao da Bíblia: {len(certo.split())} palavras, {len(P)} planos")
subprocess.run([os.environ.get("PYTHON_VOZ", sys.executable), os.path.join(FILME, "narrar.py"), O + "/planos.json", O], check=True)
if "--so-texto" in sys.argv:
    raise SystemExit
P = json.load(open(O + "/tempos.json"))["planos"]
ids = ids or range(len(P))
for i in ids:
    if P[i]["dur"] > 4.2 and not P[i].get("mudo") and i:
        print(f"plano {i} longo ({P[i]['dur']} s): {P[i]['t']}")
ts = {i: round(P[i]["ini"] + P[i]["dur"] * (0.45 if i == len(P) - 1 else 0.62), 2) for i in ids}
for formato, (w, h, n) in {"": (200, 356, 10), "deitado": (480, 270, 4)}.items():
    A = O + "/am" + formato
    shutil.rmtree(A, ignore_errors=True)
    lista = sorted(set(ts.values()))
    pr = [subprocess.Popen([*node, "quadros", R, O + "/tempos.json", A, "0", "1", *map(str, lista[k::4])], env={**os.environ, "FORMATO": formato}) for k in range(4) if lista[k::4]]
    if any([p.wait() for p in pr]):
        raise SystemExit("erro ao desenhar")
    folha = Image.new("RGB", (w * n, h * ((len(ts) + n - 1) // n)))
    for j, (i, t) in enumerate(ts.items()):
        x, y = (j % n) * w, (j // n) * h
        folha.paste(Image.open(f"{A}/a{round(t * 100):06d}.jpg").resize((w, h)), (x, y))
        ImageDraw.Draw(folha).text((x + 5, y + 4), str(i), fill="red")
    folha.save(f"{O}{'-' + formato if formato else ''}.jpg", quality=86)
print("folhas em", O + ".jpg")
