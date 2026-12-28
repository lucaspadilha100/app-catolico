# python narrar.py <planos.json> <pasta> [voz.zip]: narra cada fala, acha o tempo de cada palavra e grava <pasta>/tempos.json. Fala que está em voz.zip não é narrada de novo
import asyncio, json, os, re, subprocess, sys, time, zipfile

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(AQUI, "../../reel"))
from falar import RITMO_NEURAL, VOZ_NEURAL, piper
from montar import duracao

LETRAS = re.compile(r"[^0-9a-zà-úâêôãõç]", re.I)
ENTRE_FALAS = 0.28
ESPERAS = [2, 6, 15, 30]


def limpa(t):
    return LETRAS.sub("", t).lower()


async def ouvir(texto, mp3, ritmo=None):
    import edge_tts

    marcas = []
    c = edge_tts.Communicate(texto, VOZ_NEURAL, rate=ritmo or RITMO_NEURAL, boundary="WordBoundary", proxy=os.environ.get("HTTPS_PROXY") or None)
    with open(mp3, "wb") as f:
        async for x in c.stream():
            if x["type"] == "audio":
                f.write(x["data"])
            else:
                marcas.append((x["offset"] / 1e7, x["duration"] / 1e7, x["text"]))
    return marcas


def da_guarda(texto, wav):
    for guardadas in [*sys.argv[3:4], os.path.join(AQUI, "pedido.zip")]:
        if not os.path.exists(guardadas):
            continue
        with zipfile.ZipFile(guardadas) as z:
            f = json.loads(z.read("falas.json")).get(texto)
            if not f:
                continue
            subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", "pipe:0", "-ac", "1", "-ar", "24000", wav], input=z.read(f["arquivo"]), check=True)
            return f["marcas"]


def narrar(texto, wav, ritmo=None):
    global ESPERAS
    guardado = wav + ".json"
    if os.path.exists(wav) and os.path.exists(guardado):
        marcas = json.load(open(guardado))
        # o roteiro pode ter mudado: a fala de número igual só serve se disser as mesmas palavras
        if limpa("".join(m[2] for m in marcas)) == limpa(texto):
            return marcas
    marcas = da_guarda(texto, wav)
    if marcas is not None:
        json.dump(marcas, open(guardado, "w"), ensure_ascii=False)
        return marcas
    marcas = []
    for espera in [*ESPERAS, None]:
        try:
            mp3 = wav + ".mp3"
            marcas = asyncio.run(ouvir(texto, mp3, ritmo))
            subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", mp3, "-ac", "1", "-ar", "24000", wav], check=True)
            os.remove(mp3)
            break
        except Exception as e:
            if espera is not None:
                time.sleep(espera)
            else:
                ESPERAS = []
                print(f"::warning::A voz neural falhou ({e}); a narração sai na voz livre.", file=sys.stderr)
                piper(texto, wav)
                marcas = []
    json.dump(marcas, open(guardado, "w"), ensure_ascii=False)
    return marcas


def tempos_das_palavras(palavras, marcas, total):
    letras = [max(1, len(limpa(p))) for p in palavras]
    soma = sum(letras)
    if not marcas:
        out, acc = [], 0
        for n in letras:
            out.append(total * acc / soma)
            acc += n
        return out
    linha, acc = [], 0
    for ini, dur, txt in marcas:
        n = max(1, len(limpa(txt)))
        linha.append((acc, acc + n, ini, dur))
        acc += n
    out, pos = [], 0
    for n in letras:
        p = pos * acc / soma
        a, b, ini, dur = next((m for m in linha if m[0] <= p < m[1]), linha[-1])
        out.append(ini + dur * (p - a) / (b - a))
        pos += n
    return out


def main():
    planos, pasta = json.load(open(sys.argv[1])), sys.argv[2]
    os.makedirs(pasta, exist_ok=True)
    falas, agora = [], 0.15
    ritmo, respiro = planos[0].get("ritmo"), planos[0].get("respiro", ENTRE_FALAS)
    i = 0
    while i < len(planos):
        j = i
        while j < len(planos) and planos[j]["f"] == planos[i]["f"]:
            j += 1
        grupo = planos[i:j]
        if grupo[0].get("mudo"):
            for p in grupo:
                p["palavras"], p["ini"] = [], round(max(0, agora - 0.12), 3)
                agora += p["mudo"]
            i = j
            continue
        texto = " ".join(p["t"] for p in grupo)
        wav = os.path.join(pasta, f"fala{len(falas)}.wav")
        marcas = narrar(texto, wav, ritmo)
        fim = duracao(wav)
        if marcas:
            fim = min(fim, marcas[-1][0] + marcas[-1][1] + 0.25)
        palavras = [w for p in grupo for w in p["t"].split()]
        ts = tempos_das_palavras(palavras, marcas, fim)
        k = 0
        for p in grupo:
            n = len(p["t"].split())
            p["palavras"] = [[w, round(agora + t, 3)] for w, t in zip(palavras[k:k + n], ts[k:k + n])]
            k += n
        falas.append({"wav": wav, "em": round(agora, 3)})
        agora += fim + max(respiro, grupo[-1].get("pausa", 0))
        i = j
    for n, p in enumerate(planos):
        p["ini"] = 0 if n == 0 else p["ini"] if p.get("mudo") else round(max(0, p["palavras"][0][1] - 0.12), 3)
    total = round(agora + planos[-1].get("sobra", 2.0), 3)
    for n, p in enumerate(planos):
        p["dur"] = round((planos[n + 1]["ini"] if n + 1 < len(planos) else total) - p["ini"], 3)
    json.dump({"planos": planos, "falas": falas, "total": total}, open(os.path.join(pasta, "tempos.json"), "w"), ensure_ascii=False, indent=1)
    print(f"{len(planos)} planos, {total} s")


if __name__ == "__main__":
    main()
