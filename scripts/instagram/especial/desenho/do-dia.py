# python do-dia.py <AAAA-MM-DD> <pasta-do-dia>: desenha o Evangelho do dia (roteiro próprio ou recorte de um capítulo já desenhado, em ../filme; roteiro de docs/marca/instagram/desenhos/<data>.json ou, sem ele, o automático) e põe o Reels no dia.json
import json, os, re, shutil, subprocess, sys, unicodedata

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.abspath(os.path.join(AQUI, "../../../.."))
SLOT = "novena"
VIDEO = "reel-desenho.mp4"


def sem_acento(t):
    return "".join(c for c in unicodedata.normalize("NFD", t.lower()) if unicodedata.category(c) != "Mn")


def tem(t, *palavras):
    return any(re.search(r"\b" + p, t) for p in palavras)


DISCIPULOS = [
    {"quem": "pedro", "dir": -1},
    {"quem": "discipulo", "dir": -1},
    {"quem": "discipulo", "cor": "#b5653f", "manto": "#6d8fb3", "dir": -1},
]


def cena_automatica(texto, antes):
    t = sem_acento(texto)
    palco = antes.get("palco", "estrada")
    for nome, chaves in [
        ("mar", ("barco", "barca", "mar\\b", "lago", "pescador", "rede", "ondas", "margem do mar")),
        ("monte", ("monte", "montanha")),
        ("templo", ("templo", "sinagoga")),
        ("casa", ("casa\\b", "mesa", "comer", "comia", "jantar", "ceia", "banquete", "quarto")),
        ("deserto", ("deserto",)),
        ("rio", ("jordao", "batiz", "\\brio\\b")),
        ("campo", ("campo", "semente", "semeador", "trigo", "vinha", "lavoura", "colheita", "figueira", "arvore", "joio")),
        ("cidade", ("cidade", "aldeia", "jerusalem", "belem", "nazare", "cafarnaum", "betania", "povoado")),
        ("estrada", ("caminho", "estrada", "passando", "seguiam", "seguiu")),
    ]:
        if tem(t, *chaves):
            palco = nome
            break
    hora = "noite" if tem(t, "noite", "madrugada", "trevas", "escuro") else ("tarde" if tem(t, "tarde", "entardecer", "anoitecer") else antes.get("hora", "dia"))
    mudou = palco != antes.get("palco")
    cura = tem(t, "cur", "tocou", "impos", "estendeu a mao", "purific", "levanta-te", "ficou limpo", "sarou")
    if tem(t, "orar", "orava", "rezar", "oracao"):
        acao = "ora"
    elif cura:
        acao = "cura"
    elif tem(t, "abencoou", "abencoe", "a paz"):
        acao = "abencoa"
    elif tem(t, "chamou", "segue-me", "vinde", "vem\\b"):
        acao = "chama"
    elif "“" in texto or tem(t, "disse", "dizia", "falou", "ensinava", "respondeu", "perguntou", "parabola", "declarou"):
        acao = "ensina"
    else:
        acao = "parado"
    atores, objetos = [], []
    no_mar = palco == "mar"
    y = 1110 if no_mar else 1200
    sobre_agua = no_mar and tem(t, "andando sobre", "caminhando sobre", "sobre o mar", "sobre as aguas")
    jesus = {"quem": "jesus", "x": 300, "y": 1060 if sobre_agua else y, "acao": acao}
    if mudou and not no_mar:
        jesus.update({"de": -160, "dur": 2.0, "acao": acao})
    atores.append(jesus)
    lado = []
    if tem(t, "discipul", "apostol", "pedro", "simao", "andre", "tiago", "doze", "felipe", "natanael"):
        lado += [dict(d) for d in DISCIPULOS[:2]]
    if tem(t, "cego", "leproso", "lepra", "paralitic", "doente", "enferm", "surdo", "mudo", "endemoninhad", "demonio", "espirito impuro", "febre", "hemorragia", "aleijad", "mao seca", "morta", "morto"):
        deitado = tem(t, "paralitic", "deitad", "leito", "cama", "febre", "morta", "morto")
        lado.insert(0, {"quem": "doente", "dir": -1, "acao": [[0, "deitado" if deitado else "ajoelha"], [3.2, "bracos"]] if cura else ("deitado" if deitado else "ajoelha")})
    if tem(t, "fariseu", "escriba", "saduceu", "doutores da lei", "chefes dos sacerdotes", "sumos sacerdotes", "anciaos", "mestres da lei"):
        lado.append({"quem": "fariseu", "dir": -1, "acao": "fala" if tem(t, "perguntar", "disseram", "murmura", "diziam") else "parado"})
    if tem(t, "mulher", "viuva", "marta", "samaritana", "filha", "maria madalena"):
        lado.append({"quem": "mulher", "dir": -1, "acao": "ora" if acao != "ensina" else "parado"})
    if tem(t, "crianca", "menina", "pequeninos", "criancinhas"):
        lado.append({"quem": "crianca", "dir": -1, "acao": "bracos"})
    if tem(t, "soldado", "centuriao", "guarda"):
        lado.append({"quem": "soldado", "dir": -1})
    if tem(t, "herodes", "pilatos", "\\brei\\b"):
        lado.append({"quem": "rei", "dir": -1})
    if tem(t, "joao batista", "batista"):
        lado.insert(0, {"quem": "joao", "dir": -1, "acao": "aponta"})
    if tem(t, "anjo"):
        lado.append({"quem": "anjo", "dir": -1, "voa": True, "y": 1080})
    if not lado and antes.get("_lado") and not mudou:
        lado = [{k: v for k, v in d.items() if k not in ("x", "y")} | {"acao": "parado"} for d in antes["_lado"] if d["quem"] != "doente" or not antes.get("_curou")]
    if not lado:
        lado = [dict(d) for d in DISCIPULOS[:2]] if no_mar else [dict(d, acao="senta") for d in DISCIPULOS[1:3]]
    lado = lado[:3]
    medo = tem(t, "medo", "gritar", "gritaram", "fantasma", "assustad", "espantad", "temor")
    for d in lado:
        if d["quem"] in ("pedro", "discipulo"):
            if medo:
                d["acao"] = "bracos"
            elif no_mar and tem(t, "remar", "remo"):
                d["acao"] = "rema"
    if sobre_agua:
        jesus.pop("de", None)
        jesus["mov"] = [[0, 90, 1060], [3.5, 300, 1060]]
    xs = {0: [], 1: [720], 2: [640, 860], 3: [590, 770, 950]}[len(lado)]
    for d, x in zip(lado, xs):
        d.setdefault("x", x)
        d.setdefault("y", y)
        atores.append(d)
    if tem(t, "multidao", "povo", "gente", "muitos", "todos", "turba"):
        objetos.append({"o": "multidao", "x": 540, "y": 1060 if not no_mar else 990, "n": 10, "esc": 0.6})
    if no_mar:
        objetos.append({"o": "barco", "x": 540, "y": 1170, "esc": 1.5})
        for d, x in zip(atores if not sobre_agua else atores[1:], [300, 470, 640, 640][: len(atores)]):
            d["x"], d["y"] = x, 1120
    if tem(t, "\\bpao", "\\bpaes", "peixe"):
        objetos.append({"o": "cesto", "x": 540, "y": 1260, "peixe": tem(t, "peixe") and not tem(t, "\\bpao", "\\bpaes"), "surge": 1.0})
    if tem(t, "ovelha", "pastor", "rebanho"):
        objetos += [{"o": "ovelha", "x": 160, "y": 1250, "esc": 0.8}, {"o": "ovelha", "x": 940, "y": 1260, "esc": 0.8}]
    if tem(t, "espirito santo", "pomba"):
        objetos.append({"o": "pomba", "x": 300, "y": 640, "surge": 1.2, "flutua": True})
    if tem(t, "voz do ceu", "nuvem", "ceus se abriram", "ceu se abriu"):
        objetos.append({"o": "nuvemLuz", "x": 540, "y": 380, "surge": 0.8})
    if tem(t, "\\bcruz"):
        objetos.append({"o": "cruz", "x": 900, "y": 1100, "esc": 0.8, "surge": 1.0})
    if tem(t, "\\bfogo"):
        objetos.append({"o": "fogo", "x": 540, "y": 1240, "esc": 0.8})
    if tem(t, "coracao", "\\bama\\b", "amor", "amai", "amou"):
        objetos.append({"o": "coracao", "x": 540, "y": 680, "surge": 1.6, "flutua": True})
    cena = {"palco": palco, "hora": hora, "atores": atores, "objetos": objetos, "_lado": lado, "_curou": cura}
    if tem(t, "tempestade", "vento", "agitado", "ventania"):
        cena["tempestade"] = True
    if tem(t, "luz", "gloria", "resplandec", "brilh"):
        cena["efeito"] = "brilho"
    return cena


def automatico(pasta):
    reel = json.load(open(os.path.join(pasta, "reel-evangelho.json")))
    dia = json.load(open(os.path.join(pasta, "dia.json")))
    ev = next(i for i in dia["itens"] if i["slot"] == "evangelho")
    ref = ev["nome"].replace("Evangelho ", "")
    falas = reel["falas"]
    blocos = falas[1:-1]
    cenas = [{"cena": "titulo", "rotulo": "EVANGELHO DO DIA", "titulo": "Em desenho", "referencia": ref, "fala": falas[0], "min": 4.5}]
    antes = {}
    for b in blocos:
        c = cena_automatica(b, antes)
        antes = c
        cenas.append({**c, "texto": b, "fala": b, "ref": ref})
    cenas[-1]["fala"] += " " + falas[-1] if falas[-1].startswith("Palavra") else ""
    cenas.append({"cena": "fim", "fala": "O Evangelho de cada dia está no app Minha Igrejinha.", "linha1": "O Evangelho de cada dia,", "linha2": "lido e narrado no app.", "min": 4})
    return cenas, ref


def recorte(ref, texto, trabalho):
    """O Evangelho do dia dentro de um capítulo já desenhado, ou None."""
    sys.path.insert(0, os.path.join(AQUI, "../filme"))
    try:
        from recorte import MAXIMO, recortar

        r = recortar(ref, texto, trabalho)
    except Exception as e:
        print(f"::notice::Sem recorte de capítulo ({e}); sai o desenho simples.")
        return None
    if r["segundos"] > MAXIMO:
        print(f"::notice::O recorte de {ref} teria {r['segundos'] / 60:.0f} minutos; sai o desenho simples.")
        return None
    print(f"Recorte de {' + '.join(r['fontes'])}: {r['planos']} planos, {r['segundos']} s.")
    return r


def filme(pasta, trabalho):
    dia = json.load(open(os.path.join(pasta, "dia.json")))
    ref = next(i for i in dia["itens"] if i["slot"] == "evangelho")["nome"].replace("Evangelho ", "")
    nome = re.sub(r"[^a-z0-9]+", "-", sem_acento(ref)).strip("-")
    roteiro = os.path.join(AQUI, "../filme/roteiros", f"{nome}.js")
    falas = json.load(open(os.path.join(pasta, "reel-evangelho.json")))["falas"][1:-1]
    texto, trecho = " ".join(falas), None
    if not os.path.exists(roteiro):
        r = recorte(ref, texto, os.path.join(trabalho, "recorte"))
        if not r:
            return None
        roteiro, trecho = r["roteiro"], r["trecho"]
        texto = r["texto"] if trecho else texto
    letras = lambda t: re.sub(r"[^a-z0-9]", "", sem_acento(t))
    planos = os.path.join(trabalho, "conferir.json")
    subprocess.run(["node", os.path.join(AQUI, "../filme/quadros.cjs"), "planos", roteiro, planos], check=True)
    dito = letras(" ".join(p["t"] for p in json.load(open(planos))[1:-1]))
    if dito != letras(texto):
        print(f"::warning::O texto do roteiro {nome} não bate com o Evangelho do dia; sai o desenho simples.")
        return None
    subprocess.run([sys.executable, os.path.join(AQUI, "../filme/filme.py"), roteiro, trabalho], check=True, env={**os.environ, "PEDIDO": pedido(os.path.basename(pasta))})
    os.replace(os.path.join(trabalho, "filme.mp4"), os.path.join(trabalho, "desenho.mp4"))
    titulo = re.search(r'const TITULO = "([^"]+)"', open(roteiro, encoding="utf-8").read())
    return trecho or ref, titulo.group(1) if titulo else "", bool(trecho)



def pedido(data):
    return "" if data in json.load(open(os.path.join(AQUI, "../filme/sem-pedido.json"))) else "dia"


def main():
    data, pasta = sys.argv[1], os.path.abspath(sys.argv[2])
    esp = os.path.join(RAIZ, "docs/marca/instagram/especiais", data, "especial.json")
    if os.path.exists(esp) and any("desenho" in (i.get("video") or "") for i in json.load(open(esp))):
        print("O dia especial já tem o desenho.")
        return
    dia_json = os.path.join(pasta, "dia.json")
    dia = json.load(open(dia_json))
    feito = next((i for i in dia["itens"] if i.get("video") == VIDEO), None)
    if feito and feito.get("filme"):
        print("O desenho do dia já está pronto.")
        return
    registro = os.path.join(pasta, "publicados.json")
    if feito and os.path.exists(registro) and any(k.split("#")[0] == SLOT for k in json.load(open(registro))):
        return
    trabalho = os.path.join(pasta, ".desenho")
    os.makedirs(trabalho, exist_ok=True)
    try:
        pronto = filme(pasta, trabalho)
    except Exception as e:
        print(f"::warning::O filme do Evangelho falhou ({e}); sai o desenho simples.")
        pronto = None
    if feito and not pronto:
        shutil.rmtree(trabalho, ignore_errors=True)
        return
    trecho = False
    if pronto:
        ref, titulo, trecho = pronto
    else:
        proprio = os.path.join(RAIZ, "docs/marca/instagram/desenhos", f"{data}.json")
        if os.path.exists(proprio):
            cenas = json.load(open(proprio))
            ref, titulo = cenas[0].get("referencia", ""), cenas[0].get("titulo", "")
        else:
            cenas, ref = automatico(pasta)
            titulo = ""
        roteiro = os.path.join(trabalho, "roteiro.json")
        json.dump(cenas, open(roteiro, "w"), ensure_ascii=False)
        subprocess.run([sys.executable, os.path.join(AQUI, "desenho.py"), roteiro, trabalho], check=True)
    shutil.move(os.path.join(trabalho, "desenho.mp4"), os.path.join(pasta, VIDEO))
    shutil.rmtree(trabalho, ignore_errors=True)
    legenda = "\n\n".join([
        f"O Evangelho do dia em desenho animado ({ref}){': ' + titulo if titulo and titulo != 'Em desenho' else ''}{'' if titulo.endswith(('?', '!')) else '.'}",
        "O texto é o da Bíblia, palavra por palavra, narrado do começo ao fim. Para ver com a família e com as crianças.",
        "Mande para quem tem crianças em casa.",
        "O link está no perfil.",
        "#evangelhododia #evangelho #catequese #criancas #igrejacatolica",
    ])
    if trecho:
        legenda = "\n\n".join([
            f"{titulo}, {ref}, em desenho.",
            "É um trecho da leitura de hoje. A leitura inteira está no app.",
            "O texto é o da Bíblia, palavra por palavra. Para rezar em silêncio, ou com a família.",
            "O link está no perfil.",
            "#evangelhododia #evangelho #semanasanta #paixaodecristo #igrejacatolica",
        ])
    item = {"slot": SLOT, "nome": "Evangelho em desenho", "feed": [], "stories": [], "video": VIDEO, "legenda": legenda, "filme": bool(pronto)}
    dia["itens"] = [i for i in dia["itens"] if i is not feito] + [item]
    json.dump(dia, open(dia_json, "w"), ensure_ascii=False, indent=1)
    print(f"Desenho do dia: {VIDEO}")


if __name__ == "__main__":
    main()
