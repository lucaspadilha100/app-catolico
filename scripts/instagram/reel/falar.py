import asyncio, os, re, subprocess, tempfile, time

VOZ_NEURAL = os.environ.get("VOZ_NEURAL", "pt-BR-AntonioNeural")
RITMO_NEURAL = "-6%"
ESPERAS = [3, 8, 20, 45, 90]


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


def sintetizar(texto, saida):
    with tempfile.TemporaryDirectory() as pasta:
        mp3s = [os.path.join(pasta, "fala.mp3")]
        partes = frases(texto)
        try:
            tentar(texto, mp3s[0], ESPERAS[:1] if len(partes) > 1 else ESPERAS)
        except SemVoz:
            if len(partes) == 1:
                raise
            # há texto que o serviço recusa sempre inteiro e aceita sempre frase por frase
            mp3s = [os.path.join(pasta, f"frase{i}.mp3") for i in range(len(partes))]
            for parte, mp3 in zip(partes, mp3s):
                tentar(parte, mp3, ESPERAS)
        entradas = [x for m in mp3s for x in ("-i", m)]
        junta = "".join(f"[{i}:a]" for i in range(len(mp3s))) + f"concat=n={len(mp3s)}:v=0:a=1[a]"
        subprocess.run(["ffmpeg", "-y", "-v", "error", *entradas, "-filter_complex", junta, "-map", "[a]", "-ac", "1", "-ar", "24000", saida], check=True)
