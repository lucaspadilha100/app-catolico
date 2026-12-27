import html, json, os, re, sys, time, urllib.parse, urllib.request

UA = "MinhaIgrejinhaImagens/1.2 python-urllib"
API = "https://commons.wikimedia.org/w/api.php"
BUSCAS = {
    "oracao": ["woman praying church", "man praying church kneeling", "praying hands catholic", "young people praying mass"],
    "vela": ["candlelight vigil catholic", "votive candles church", "Easter Vigil candles faithful"],
    "terco": ["rosary hands praying", "rosary beads hand"],
    "maria": ["Fatima candle procession sanctuary", "Lourdes grotto pilgrims", "Lourdes torchlight procession", "Our Lady of Aparecida statue"],
    "eucaristia": ["elevation of the host mass priest", "eucharistic adoration monstrance", "Corpus Christi procession monstrance", "holy communion priest giving"],
    "confissao": ["confession priest penitent", "confessional church priest"],
    "familia": ["mother and baby portrait", "family father mother children walking", "wedding hands rings church", "grandmother grandchild"],
    "jovens": ["World Youth Day Rio 2013 pilgrims", "World Youth Day Lisbon 2023 pilgrims", "World Youth Day Krakow pilgrims", "World Youth Day Copacabana"],
    "pobre": ["missionaries of charity", "holding hands elderly hospital", "homeless man street help"],
    "caminho": ["lonely man walking road sunset", "path light forest sunrise", "person silhouette sunset sky", "stormy sea waves dark"],
    "igreja": ["church interior light rays", "tabernacle sanctuary lamp", "crucifix church dark", "St Peter's Square crowd"],
    "semanasanta": ["Way of the Cross Good Friday procession", "washing of the feet Holy Thursday", "Palm Sunday procession palms", "Passion play Jesus cross"],
    "batismo": ["infant baptism water catholic", "adult baptism easter vigil"],
    "francisco": ["Pope Francis embrace sick", "Pope Francis children audience", "Pope Francis praying", "Pope Francis Fatima 2017", "Pope Francis crowd popemobile"],
    "joaopaulo": ["Papież Jan Paweł II pielgrzymka", "Papst Johannes Paul II 1980", "John Paul II visit crowd 1980s"],
    "leao": ["Pope Leo XIV", "Papa Leone XIV"],
    "bento": ["Pope Benedict XVI mass", "Pope Benedict XVI World Youth Day"],
}
saida = sys.argv[1]
so = open(os.path.join(os.path.dirname(__file__), "pedido.txt")).read().replace("\n", ",").split(",")
so = [n for n in so if n]
if so:
    BUSCAS = {}


def pedir(url):
    for n in range(6):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA}), timeout=60) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code not in (429, 503):
                raise
            time.sleep(min(int(e.headers.get("Retry-After") or 0) or 20 * (n + 1), 120))
    return None


def limpo(t):
    return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", html.unescape(t or ""))).strip()[:200]


lista = []
for quem, buscas in BUSCAS.items():
    os.makedirs(f"{saida}/{quem}", exist_ok=True)
    vistos = set()
    for b in buscas:
        q = urllib.parse.urlencode({"action": "query", "format": "json", "generator": "search", "gsrnamespace": "6", "gsrlimit": "9", "gsrsearch": f"{b} filetype:bitmap filew:>700 fileh:>700", "prop": "imageinfo", "iiprop": "url|size|extmetadata", "iiurlwidth": "1280"})
        dados = json.loads(pedir(f"{API}?{q}") or "{}")
        for p in dados.get("query", {}).get("pages", {}).values():
            i = p["imageinfo"][0]
            m = i.get("extmetadata", {})
            licenca = limpo(m.get("LicenseShortName", {}).get("value"))
            if p["title"] in vistos or not re.match(r"(CC|Public|PD)", licenca) or len(vistos) >= 34:
                continue
            vistos.add(p["title"])
            foto = pedir(i["thumburl"])
            if not foto:
                continue
            nome = f"{quem}/{len(vistos):02}.jpg"
            open(f"{saida}/{nome}", "wb").write(foto)
            lista.append({"arquivo": nome, "titulo": p["title"][5:], "autor": limpo(m.get("Artist", {}).get("value")), "licenca": licenca, "url": i["descriptionurl"], "data": limpo(m.get("DateTimeOriginal", {}).get("value")), "descricao": limpo(m.get("ImageDescription", {}).get("value"))})
            time.sleep(1.5)
    print(quem, len(vistos), flush=True)
for a in json.load(open(os.path.join(os.path.dirname(__file__), "obras.json"))):
    if so and a["nome"] not in so:
        continue
    f = a["pagina"].split("File:")[1]
    q = urllib.parse.urlencode({"action": "query", "format": "json", "titles": "File:" + urllib.parse.unquote(f), "prop": "imageinfo", "iiprop": "url|size", "iiurlwidth": "1280"})
    p = list(json.loads(pedir(f"{API}?{q}") or "{}").get("query", {}).get("pages", {}).values())
    foto = p and "imageinfo" in p[0] and pedir(p[0]["imageinfo"][0]["thumburl"])
    if foto:
        os.makedirs(f"{saida}/obras", exist_ok=True)
        open(f"{saida}/obras/{a['nome']}.jpg", "wb").write(foto)
    else:
        print("sem", a["nome"], flush=True)
    time.sleep(1.2)
json.dump(lista, open(f"{saida}/lista.json", "w"), ensure_ascii=False, indent=1)
