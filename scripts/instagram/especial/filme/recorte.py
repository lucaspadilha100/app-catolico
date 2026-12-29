# python recorte.py "<Jo 5,17-30>" <texto.txt> <pasta>: corta o Evangelho do dia de dentro do capítulo já desenhado, com a voz que já está guardada, e grava <pasta>/recorte.js
import json, os, re, subprocess, sys, zipfile

AQUI = os.path.dirname(os.path.abspath(__file__))
COMUM = os.path.join(AQUI, "livros", "voz-comum.zip")  # "Evangelho de Jesus Cristo segundo São ..." e "Palavra da Salvação."
MAXIMO = 480  # segundos: acima disso o vídeo, que tem de caber em 17 MB, perde a nitidez


def limpa(t):
    return re.sub(r"[^0-9a-zà-úâêôãõç]", "", t.lower())


def falas_do_recorte(planos):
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


def juntar_voz(planos, fontes, saida):
    """Junta as falas já gravadas dos capítulos num zip com o texto do recorte (só as aspas podem mudar). Devolve as que faltam."""
    guardadas = {}
    for z in [COMUM, *(os.path.join(AQUI, "livros", os.path.dirname(f), "voz", os.path.basename(f) + fim) for f in fontes for fim in (".zip", ".novas.zip"))]:
        if os.path.exists(z):
            with zipfile.ZipFile(z) as zz:
                for texto, fala in json.loads(zz.read("falas.json")).items():
                    guardadas.setdefault(limpa(texto), (z, fala))
    falas, faltam = {}, []
    os.makedirs(os.path.dirname(saida), exist_ok=True)
    with zipfile.ZipFile(saida, "w", zipfile.ZIP_STORED) as z:
        for i, texto in enumerate(falas_do_recorte(planos)):
            if limpa(texto) not in guardadas:
                faltam.append(texto)
                continue
            origem, fala = guardadas[limpa(texto)]
            with zipfile.ZipFile(origem) as zz:
                z.writestr(f"{i}.mp3", zz.read(fala["arquivo"]))
            falas[texto] = {"arquivo": f"{i}.mp3", "marcas": fala["marcas"]}
        z.writestr("falas.json", json.dumps(falas, ensure_ascii=False))
    return faltam


def duracao_prevista(planos, voz):
    with zipfile.ZipFile(voz) as z:
        falas = json.loads(z.read("falas.json"))
    total, i = 0.15, 0
    while i < len(planos):
        j = i
        while j < len(planos) and planos[j]["f"] == planos[i]["f"]:
            j += 1
        grupo = planos[i:j]
        if grupo[0].get("mudo"):
            total += sum(p["mudo"] for p in grupo)
        else:
            texto = " ".join(p["t"] for p in grupo)
            m = falas.get(texto, {}).get("marcas")
            total += (m[-1][0] + m[-1][1] + 0.25 if m else len(texto) / 14.5) + max(0.28, grupo[-1].get("pausa", 0))
        i = j
    return round(total + planos[-1].get("sobra", 2.0), 1)


def recortar(ref, texto, pasta):
    os.makedirs(pasta, exist_ok=True)
    arq = os.path.join(pasta, "texto.txt")
    with open(arq, "w", encoding="utf-8") as f:
        f.write(texto)
    r = subprocess.run(["node", os.path.join(AQUI, "recorte.cjs"), ref, arq, pasta], capture_output=True, text=True)
    if r.returncode:
        raise ValueError((r.stderr or r.stdout).strip()[:600])
    roteiro, planos = os.path.join(pasta, "recorte.js"), os.path.join(pasta, "recorte-planos.json")
    subprocess.run(["node", os.path.join(AQUI, "quadros.cjs"), "planos", roteiro, planos], check=True)
    with open(planos, encoding="utf-8") as f:
        planos = json.load(f)
    with open(os.path.join(pasta, "recorte.json"), encoding="utf-8") as f:
        feito = json.load(f)
    voz = os.path.join(pasta, "voz", "recorte.zip")
    faltam = juntar_voz(planos, feito["fontes"], voz)
    return {"roteiro": roteiro, "fontes": feito["fontes"], "trecho": feito.get("trecho"), "texto": feito["texto"], "planos": len(planos), "segundos": duracao_prevista(planos, voz), "falas_novas": len(faltam)}


if __name__ == "__main__":
    with open(sys.argv[2], encoding="utf-8") as f:
        print(json.dumps(recortar(sys.argv[1], f.read(), os.path.abspath(sys.argv[3])), ensure_ascii=False))
