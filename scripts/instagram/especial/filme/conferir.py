# python conferir.py <roteiro> <evangelhos.json | -> <pasta> [--ids 1,2] [--fr .35,.85]: narra, compara o texto com o da Bíblia, acusa plano longo ou parado e grava <pasta>/<roteiro>.jpg
import argparse, json, os, re, shutil, subprocess, sys, unicodedata
from PIL import Image, ImageChops, ImageDraw, ImageStat

AQUI = os.path.dirname(os.path.abspath(__file__))
a = argparse.ArgumentParser()
a.add_argument("roteiro"); a.add_argument("evangelhos"); a.add_argument("pasta"); a.add_argument("--ids"); a.add_argument("--fr", default=".35,.85")
a = a.parse_args()
R = os.path.join(AQUI, "curtas" if a.evangelhos == "-" else "roteiros", a.roteiro + ".js")
O = os.path.join(os.path.abspath(a.pasta), a.roteiro)
os.makedirs(O, exist_ok=True)
nome = lambda ref: re.sub(r"[^a-z0-9]+", "-", "".join(c for c in unicodedata.normalize("NFD", ref.lower()) if unicodedata.category(c) != "Mn")).strip("-")
node = ["node", os.path.join(AQUI, "quadros.cjs")]
subprocess.run([*node, "planos", R, O + "/planos.json"], check=True)
from sons import desconhecidos
if desconhecidos(json.load(open(O + "/planos.json"))):
    raise SystemExit(f"SOM QUE NÃO EXISTE: {desconhecidos(json.load(open(O + '/planos.json')))}")
subprocess.run([os.environ.get("PYTHON_VOZ", sys.executable), os.path.join(AQUI, "narrar.py"), O + "/planos.json", O], check=True)
P = json.load(open(O + "/tempos.json"))["planos"]
bom = True
dito = " ".join(p["t"] for p in P[1:-1])
if a.evangelhos == "-":
    certo = dito
else:
    ev = next((x for x in json.load(open(a.evangelhos)) if nome(x["ref"]) == a.roteiro), None)
    if not ev:
        raise SystemExit("não achei essa passagem na lista de Evangelhos")
    certo = " ".join(v["t"] for v in ev["vs"])
if certo != dito:
    k = next((i for i, (x, y) in enumerate(zip(certo, dito)) if x != y), min(len(certo), len(dito)))
    print(f"TEXTO DIFERENTE\n  bíblia:  …{certo[max(0, k - 30):k + 50]}\n  roteiro: …{dito[max(0, k - 30):k + 50]}")
    bom = False
for i, p in enumerate(P[1:-1], 1):
    if p["dur"] > 3.6:
        print(f"plano {i} longo demais ({p['dur']} s): {p['t']}"); bom = False
    if p["dur"] < 0.75:
        print(f"plano {i} curto demais ({p['dur']} s): {p['t']}"); bom = False
ids = [int(x) for x in a.ids.split(",")] if a.ids else list(range(len(P)))
fr = [float(x) for x in a.fr.split(",")]
todas = sorted(set(fr) | {0.4, 0.62, 0.9})
ts = {(i, f): round(P[i]["ini"] + P[i]["dur"] * f, 2) for i in ids for f in todas}
A = O + "/am"
shutil.rmtree(A, ignore_errors=True)
lista = sorted(set(ts.values()))
pr = [subprocess.Popen([*node, "quadros", R, O + "/tempos.json", A, "0", "1", *map(str, lista[k::3])]) for k in range(3) if lista[k::3]]
if any([p.wait() for p in pr]):
    raise SystemExit("erro ao desenhar")
arq = lambda i, f: A + "/a%06d.jpg" % round(ts[i, f] * 100)
for i in ids:
    if i in (0, len(P) - 1):
        continue
    q = [Image.open(arq(i, f)).convert("L").resize((108, 192)).crop((0, 0, 108, 122)) for f in (0.4, 0.62, 0.9)]
    mexe = [sum(ImageStat.Stat(ImageChops.difference(q[j], q[j + 1]).point(lambda v: 255 if v > 14 else 0)).mean) / 2.55 for j in (0, 1)]
    if min(mexe) < 4:
        print(f"plano {i} parado (muda {min(mexe):.1f}% da tela): {P[i]['t']}"); bom = False
w, h, c = 200, 356, 10
q = [(i, f) for i in ids for f in fr]
folha = Image.new("RGB", (w * c, h * ((len(q) + c - 1) // c)))
for j, (i, f) in enumerate(q):
    folha.paste(Image.open(arq(i, f)).resize((w, h)), ((j % c) * w, (j // c) * h))
    ImageDraw.Draw(folha).text(((j % c) * w + 5, (j // c) * h + 4), str(i), fill="red")
folha.save(f"{O}.jpg", quality=88)
print(f"{'OK' if bom else 'REVER'} {a.roteiro}: {len(P)} planos · folha em {O}.jpg")
