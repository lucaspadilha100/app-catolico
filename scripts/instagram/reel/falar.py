import asyncio, os, subprocess, tempfile, time

VOZ_NEURAL = os.environ.get("VOZ_NEURAL", "pt-BR-AntonioNeural")
RITMO_NEURAL = "-6%"
ESPERAS = [3, 8, 20, 45, 90]


class SemVoz(RuntimeError):
    pass


async def baixar(texto, mp3):
    import edge_tts

    await edge_tts.Communicate(texto, VOZ_NEURAL, rate=RITMO_NEURAL, proxy=os.environ.get("HTTPS_PROXY") or None).save(mp3)


def sintetizar(texto, saida):
    with tempfile.TemporaryDirectory() as pasta:
        mp3 = os.path.join(pasta, "fala.mp3")
        for espera in [*ESPERAS, None]:
            try:
                asyncio.run(asyncio.wait_for(baixar(texto, mp3), 60))
                if os.path.getsize(mp3) == 0:
                    raise RuntimeError("áudio vazio")
                break
            except Exception as e:
                if espera is None:
                    raise SemVoz(f"a voz do Antonio não respondeu ({e})") from e
                time.sleep(espera)
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", mp3, "-ac", "1", "-ar", "24000", saida], check=True)
