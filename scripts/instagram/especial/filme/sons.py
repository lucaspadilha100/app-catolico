# efeitos sonoros próprios, feitos por síntese
import wave
import numpy as np

SR = 48000
rng = np.random.default_rng(7)


def eixo(d):
    return np.arange(int(SR * d)) / SR


def ruido(d, corte):
    x = rng.standard_normal(int(SR * d))
    n = max(1, int(SR / corte / 2))
    x = np.convolve(x, np.ones(n) / n, "same")
    return x / (np.abs(x).max() + 1e-9)


def nota(f, d, queda=4.0, h=(1, 0.35, 0.12)):
    t = eixo(d)
    return sum(a * np.sin(2 * np.pi * f * (i + 1) * t) for i, a in enumerate(h)) * np.exp(-queda * t) * np.minimum(1, t / 0.006)


def soma(partes, d):
    out = np.zeros(int(SR * d))
    for em, x in partes:
        a = int(SR * em)
        b = min(len(out), a + len(x))
        out[a:b] += x[: b - a]
    return out


def vento():
    t = eixo(0.55)
    return 0.5 * ruido(0.55, 2200) * np.sin(np.pi * t / 0.55) ** 2


def estouro():
    t = eixo(0.18)
    return 0.55 * np.sin(2 * np.pi * (380 + 900 * t) * t) * np.exp(-22 * t)


def explosao():
    t = eixo(1.8)
    grave = np.sin(2 * np.pi * (75 - 18 * t) * t) * np.exp(-2.6 * t)
    return 0.75 * grave + 0.22 * ruido(1.8, 1500) * np.exp(-4 * t)


def batida():
    t = eixo(0.16)
    um = (np.sin(2 * np.pi * 150 * t) + 0.5 * ruido(0.16, 900)) * np.exp(-34 * t)
    return 0.75 * soma([(0, um), (0.2, um), (0.4, um)], 0.65)


def porta():
    t = eixo(0.45)
    return 0.85 * (np.sin(2 * np.pi * 85 * t) + 0.7 * ruido(0.45, 700)) * np.exp(-12 * t)


def agua():
    t = eixo(0.9)
    gotas = soma([(0.1 + i * 0.09, 0.35 * nota(700 + 160 * ((i * 5) % 7), 0.16, 26, (1,))) for i in range(8)], 0.9)
    return 0.4 * ruido(0.9, 2600) * np.exp(-5 * t) + gotas


def trovao():
    t = eixo(1.7)
    return 0.8 * ruido(1.7, 170) * np.exp(-2.2 * t) * (1 + 0.5 * np.sin(2 * np.pi * 9 * t))


def passaros():
    def pio(f):
        t = eixo(0.11)
        return 0.22 * np.sin(2 * np.pi * (f + 5000 * t) * t) * np.sin(np.pi * t / 0.11)
    return soma([(0, pio(2600)), (0.14, pio(3000)), (0.5, pio(2700)), (0.63, pio(3200)), (0.76, pio(2900))], 1.0)


def coro():
    t = eixo(2.6)
    x = sum(np.sin(2 * np.pi * f * t + 2.2 * np.sin(2 * np.pi * 5 * t + i)) for i, f in enumerate([261.6, 329.6, 392, 523.3]))
    return 0.11 * x * np.sin(np.pi * t / 2.6) ** 1.3


def passos():
    t = eixo(0.09)
    um = ruido(0.09, 1300) * np.exp(-45 * t)
    return 0.3 * soma([(i * 0.3, um) for i in range(6)], 1.7)


def sombra():
    t = eixo(1.3)
    return 0.5 * np.sin(2 * np.pi * 58 * t + 3 * np.sin(2 * np.pi * 3 * t)) * np.sin(np.pi * t / 1.3) + 0.2 * ruido(1.3, 400) * np.sin(np.pi * t / 1.3)


def risada():
    t = eixo(0.1)
    um = np.sin(2 * np.pi * (620 - 1200 * t) * t) * np.sin(np.pi * t / 0.1)
    return 0.25 * soma([(i * 0.13, um) for i in range(4)], 0.6)


def papel():
    def folha(d):
        t = eixo(d)
        return ruido(d, 2400) * np.sin(np.pi * t / d) ** 2 * (0.7 + 0.3 * np.sin(2 * np.pi * 23 * t))
    return 0.22 * soma([(0, folha(0.2)), (0.17, folha(0.3))], 0.55)


def toque():
    t = eixo(0.14)
    return 0.8 * (np.sin(2 * np.pi * (210 - 500 * t) * t) + 0.35 * ruido(0.14, 1200)) * np.exp(-38 * t)


SONS = {f.__name__: f for f in (vento, estouro, explosao, batida, porta, agua, trovao, passaros, coro, passos, sombra, risada, papel, toque)}


def desconhecidos(planos):
    return sorted({nome for p in planos for _, nome in p.get("som") or [] if nome not in SONS})


def faixa(eventos, total, arquivo):
    out = np.zeros(int(SR * (total + 3)))
    for em, nome in eventos:
        if nome not in SONS:
            print(f"::warning::Som que não existe: {nome}")
            continue
        x = SONS[nome]()
        a = max(0, int(SR * em))
        b = min(len(out), a + len(x))
        out[a:b] += x[: b - a]
    out = np.clip(out[: int(SR * total)] * 0.5, -1, 1)
    with wave.open(arquivo, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((out * 32767).astype("<i2").tobytes())
