# python conferir_textos.py: compara cada trecho de textos.json com a Bíblia do app e mostra palavras e minutos por dia
import glob, json, os, re, sys

AQUI = os.path.dirname(os.path.abspath(__file__))
BIBLIA = os.path.abspath(os.path.join(AQUI, "../../../../../../public/biblia/f1"))
DIAS = ["ramos", "segunda", "terca", "quarta", "quinta", "sexta", "sabado", "pascoa"]
MINUTOS = {"quinta": (7, 9), "sexta": (13, 14), "sabado": (2, 3), "pascoa": (5, 7)}
CLIMAS = {"sereno", "caminho", "gloria", "tenso", "noite"}
SIGLAS = {"EXO": "Ex", "PSA": "Sl", "WIS": "Sb", "ISA": "Is", "ZEC": "Zc", "MAT": "Mt", "MRK": "Mc", "LUK": "Lc", "JHN": "Jo", "1CO": "1Cor", "PHP": "Fl", "HEB": "Hb", "1PE": "1Pd"}
PALAVRAS_POR_SEGUNDO = 2.3
MAXIMO = 12
livros = {}


def versiculo(livro, cap, ver):
    if livro not in livros:
        livros[livro] = json.load(open(glob.glob(f"{BIBLIA}/{livro}.*.json")[0], encoding="utf-8"))["capitulos"]
    return livros[livro][cap - 1][ver - 1]


def sem_aspas(t):
    return re.sub("[“”‘’]", "", t)


def comeca_e_acaba_em_palavra(pedaco, inteiro):
    i = inteiro.find(pedaco)
    while i >= 0:
        fim = i + len(pedaco)
        if (i == 0 or inteiro[i - 1] in " (") and (fim == len(inteiro) or inteiro[fim] == " "):
            return True
        i = inteiro.find(pedaco, i + 1)
    return False


def conferir(dia):
    erros, avisos, aberta, usados = [], [], False, set()
    for t in dia["trechos"]:
        ref, partes = t["ref"], t["partes"]
        texto, inteiro = " ".join(partes), versiculo(t["livro"], t["cap"], t["ver"])
        if not comeca_e_acaba_em_palavra(sem_aspas(texto), sem_aspas(inteiro)):
            erros.append(f"{ref}: diferente da Bíblia\n    roteiro: {texto}\n    bíblia:  {inteiro}")
        salmo = f"({t['cap'] + 1})" if t["livro"] == "PSA" else ""
        if ref != f"{SIGLAS[t['livro']]} {t['cap']}{salmo},{t['ver']}":
            erros.append(f"{ref}: a referência não bate com {t['livro']} {t['cap']},{t['ver']}")
        if t.get("clima", "sereno") not in CLIMAS:
            erros.append(f"{ref}: clima desconhecido, {t['clima']}")
        if ref in usados:
            erros.append(f"{ref}: repetido no mesmo dia")
        usados.add(ref)
        for p in partes:
            if len(p.split()) > MAXIMO:
                avisos.append(f"{ref}: {len(p.split())} palavras em “{p}”")
            if p != " ".join(p.split()):
                erros.append(f"{ref}: espaço sobrando em “{p}”")
        for a in re.findall("[“”]", texto):
            if (a == "“") == aberta:
                erros.append(f"{ref}: aspas desencontradas")
            aberta = a == "“"
        if texto[-1] not in ".,;:!?”’)" and not re.search(r"[a-zà-ú]$", inteiro):
            erros.append(f"{ref}: corte no meio da frase")
    if aberta:
        erros.append("aspas abertas no fim do dia")
    return erros, avisos


dias = json.load(open(os.path.join(AQUI, "textos.json"), encoding="utf-8"))
falhas = 0
if [d["id"] for d in dias] != DIAS:
    print("os dias não são os oito da semana, na ordem")
    falhas += 1
vistos = {}
for dia in dias:
    erros, avisos = conferir(dia)
    for t in dia["trechos"]:
        vistos.setdefault(t["ref"], []).append(dia["id"])
    palavras = sum(len(p.split()) for t in dia["trechos"] for p in t["partes"])
    minutos = palavras / PALAVRAS_POR_SEGUNDO / 60
    menor, maior = MINUTOS.get(dia["id"], (3, 5))
    if not menor <= round(minutos, 1) <= maior:
        erros.append(f"{minutos:.1f} min fora do alvo de {menor} a {maior}")
    cenas = sum(len(t["partes"]) for t in dia["trechos"])
    print(f"{dia['id']:8} {len(dia['trechos']):3} trechos {cenas:4} cenas {palavras:5} palavras {minutos:5.1f} min  {'ok' if not erros else 'ERRO'}")
    for e in erros + avisos:
        print("  " + e)
    falhas += len(erros)
for ref, d in vistos.items():
    if len(d) > 1:
        print(f"{ref} aparece em mais de um dia: {', '.join(d)}")
print("tudo igual ao texto da Bíblia" if not falhas else f"{falhas} erro(s)")
sys.exit(1 if falhas else 0)
