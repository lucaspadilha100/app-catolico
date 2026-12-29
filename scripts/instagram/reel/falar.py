import asyncio, hashlib, os, re, subprocess, tempfile, time, urllib.error, urllib.request

VOZ_NEURAL = os.environ.get("VOZ_NEURAL", "pt-BR-AntonioNeural")
RITMO_NEURAL = "-6%"
ESPERAS = [1, 2, 5, 15, 45, 90]


GUARDADAS = os.environ.get("VOZES_GUARDADAS", "https://minha-igrejinha-imagens.pages.dev/vozes/antonio")


class SemVoz(RuntimeError):
    pass


async def baixar(texto, mp3):
    import edge_tts

    await edge_tts.Communicate(texto, VOZ_NEURAL, rate=RITMO_NEURAL, proxy=os.environ.get("HTTPS_PROXY") or None).save(mp3)


def tentar(texto, mp3, esperas):
    for espera in [*esperas, None]:
        try:
            asyncio.run(asyncio.wait_for(baixar(texto, mp3), 60))
            if os.path.getsize(mp3) == 0:
                raise RuntimeError("áudio vazio")
            return
        except Exception as e:
            if espera is None:
                raise SemVoz(f"a voz do Antonio não respondeu ({e})") from e
            time.sleep(espera)


def frases(texto):
    return [f for f in re.split(r"(?<=[.!?…])\s+|(?<=[.!?…][”’])\s+", texto.strip()) if f]


def nome_da_fala(texto):
    h = hashlib.sha1(texto.encode()).hexdigest()
    return f"{h[:2]}/{h}.mp3"


def da_guarda(texto, mp3):
    if not GUARDADAS or VOZ_NEURAL != "pt-BR-AntonioNeural":
        return False
    for espera in (2, 5, None):
        try:
            pedido = urllib.request.Request(f"{GUARDADAS}/{nome_da_fala(texto)}", headers={"User-Agent": "minha-igrejinha"})
            with urllib.request.urlopen(pedido, timeout=30) as r:
                dados = r.read()
                if not r.headers.get_content_type().startswith("audio/") or len(dados) < 2000:
                    return False
            with open(mp3, "wb") as f:
                f.write(dados)
            return True
        except urllib.error.HTTPError as e:
            if e.code == 404 or espera is None:
                return False
        except OSError:
            if espera is None:
                return False
        time.sleep(espera)


def gravar(texto, pasta):
    """Os mp3 que, em sequência, dizem o texto: inteiro ou, se o serviço o recusa assim, frase por frase."""
    inteiro, partes = os.path.join(pasta, "fala.mp3"), frases(texto)
    try:
        tentar(texto, inteiro, ESPERAS[:3] if len(partes) > 1 else ESPERAS)
        return [inteiro]
    except SemVoz:
        if len(partes) == 1:
            raise
    mp3s = [os.path.join(pasta, f"frase{i}.mp3") for i in range(len(partes))]
    for parte, mp3 in zip(partes, mp3s):
        tentar(parte, mp3, ESPERAS)
    return mp3s


def juntar(mp3s, saida, *formato):
    entradas = [x for m in mp3s for x in ("-i", m)]
    junta = "".join(f"[{i}:a]" for i in range(len(mp3s))) + f"concat=n={len(mp3s)}:v=0:a=1[a]"
    subprocess.run(["ffmpeg", "-y", "-v", "error", *entradas, "-filter_complex", junta, "-map", "[a]", "-ac", "1", "-ar", "24000", *formato, saida], check=True)


def sintetizar(texto, saida):
    with tempfile.TemporaryDirectory() as pasta:
        guardado = os.path.join(pasta, "guardado.mp3")
        juntar([guardado] if da_guarda(texto, guardado) else gravar(texto, pasta), saida)
