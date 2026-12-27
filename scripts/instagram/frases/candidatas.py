import html, json, os, re, sys, time, urllib.parse, urllib.request

UA = "MinhaIgrejinhaImagens/1.2 python-urllib"
API = "https://commons.wikimedia.org/w/api.php"
BUSCAS = {
    "francisco": ["intitle:\"Pope Francis Korea\"", "intitle:\"Papa Francisco\" intitle:2013", "intitle:\"Pope Francis\" intitle:cropped", "incategory:\"Pope Francis in 2014\"", "incategory:\"Portrait photographs of Pope Francis\"", "incategory:\"Pope Francis in Brazil\""],
    "bento": ["intitle:BentoXVI", "intitle:\"Benedict XVI\" intitle:cropped", "intitle:\"Benedykt XVI\"", "incategory:\"Portrait photographs of Pope Benedict XVI\""],
    "joaopaulo": ["intitle:\"Pope John Paul II\"", "intitle:\"John Paul II\" intitle:cropped", "intitle:\"Jan Paweł II\" intitle:1979", "incategory:\"Portrait photographs of Pope John Paul II\""],
}
saida = sys.argv[1]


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
        q = urllib.parse.urlencode({"action": "query", "format": "json", "generator": "search", "gsrnamespace": "6", "gsrlimit": "25", "gsrsearch": f"{b} filetype:bitmap filew:>700 fileh:>700", "prop": "imageinfo", "iiprop": "url|size|extmetadata", "iiurlwidth": "960"})
        dados = json.loads(pedir(f"{API}?{q}") or "{}")
        for p in dados.get("query", {}).get("pages", {}).values():
            i = p["imageinfo"][0]
            m = i.get("extmetadata", {})
            licenca = limpo(m.get("LicenseShortName", {}).get("value"))
            if p["title"] in vistos or not re.match(r"(CC|Public|PD)", licenca) or len(vistos) >= 45:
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
json.dump(lista, open(f"{saida}/lista.json", "w"), ensure_ascii=False, indent=1)
