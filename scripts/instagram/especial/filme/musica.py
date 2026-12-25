# trilha própria dos capítulos, composta por síntese: cada trecho tem um clima, e um passa para o outro sem corte
import wave
import numpy as np

SR = 44100
CLIMAS = {
    "sereno": {"acordes": [[50, 57, 62, 66], [47, 54, 59, 62], [43, 50, 59, 62], [45, 52, 57, 61]], "passo": 5.0, "arpejo": 0.10, "nota": 0.625, "voz": 0},
    "caminho": {"acordes": [[43, 55, 59, 62], [50, 54, 57, 62], [48, 55, 60, 64], [50, 57, 62, 66], [40, 55, 59, 64], [48, 55, 60, 64], [43, 55, 59, 62], [50, 54, 57, 62]], "passo": 3.2, "arpejo": 0.30, "nota": 0.4, "voz": 0},
    "gloria": {"acordes": [[43, 55, 62, 67], [48, 55, 64, 67], [50, 57, 62, 66], [43, 55, 59, 67]], "passo": 4.5, "arpejo": 0.13, "nota": 0.5625, "voz": 1},
    "tenso": {"acordes": [[40, 52, 55, 59], [40, 52, 57, 60], [36, 52, 55, 60], [35, 51, 54, 59]], "passo": 5.5, "arpejo": 0, "nota": 0.6875, "voz": 0},
    "noite": {"acordes": [[45, 57, 60, 64], [41, 57, 60, 65], [48, 55, 60, 64], [43, 55, 59, 62]], "passo": 6.0, "arpejo": 0.09, "nota": 1.0, "voz": 0},
}


def hz(n):
    return 440 * 2 ** ((n - 69) / 12)


def cordas(n, d, voz):
    t = np.arange(int(SR * (d + 1.8))) / SR
    env = np.minimum(1, t / 1.3) * np.minimum(1, np.maximum(0, (d + 1.8 - t) / 1.8))
    out = np.zeros((len(t), 2))
    for lado, det in ((0, 0.9988), (1, 1.0012)):
        f = hz(n) * det * (1 + 0.0022 * np.sin(2 * np.pi * 4.6 * t + n + lado))
        fase = 2 * np.pi * np.cumsum(f) / SR
        out[:, lado] = sum(a * np.sin(h * fase + h * n) for h, a in ((1, 1), (2, 0.38), (3, 0.17 + 0.18 * voz), (4, 0.07), (5, 0.05)))
    return out * env[:, None]


def harpa(n, forca):
    t = np.arange(int(SR * 1.7)) / SR
    x = sum(a * np.sin(2 * np.pi * hz(n) * h * t) * np.exp(-(2.6 + 1.7 * h) * t) for h, a in ((1, 1), (2, 0.4), (3, 0.14)))
    return forca * x * np.minimum(1, t / 0.012)


def por(out, em, x):
    a = int(SR * em)
    b = min(len(out), a + len(x))
    if b > a:
        out[a:b] += x[: b - a]


def trecho(clima, d):
    c = CLIMAS[clima]
    out = np.zeros((int(SR * d), 2))
    guardado, em, i = {}, 0.0, 0
    ordem = [0, 2, 3, 2, 1, 3, 2, 3]
    while em < d:
        ac = c["acordes"][i % len(c["acordes"])]
        for j, n in enumerate(ac):
            if n not in guardado:
                guardado[n] = cordas(n, c["passo"], c["voz"])
            por(out, em, guardado[n] * (0.16 if j == 0 else 0.095))
        if c["arpejo"]:
            for k in range(int(c["passo"] / c["nota"])):
                n = ac[ordem[k % 8]] + 12 * (ordem[k % 8] < 1)
                h = harpa(n, c["arpejo"] * (1 if k % 4 == 0 else 0.7))
                p = 0.5 + 0.28 * np.sin(k * 1.7)
                por(out, em + k * c["nota"], np.stack([h * (1 - p) * 1.4, h * p * 1.4], 1))
        em += c["passo"]
        i += 1
    return out


def compor(cortes, total, arquivo):
    FUSAO = 2.4
    out = np.zeros((int(SR * total) + SR, 2))
    cortes = [c for i, c in enumerate(cortes) if i == 0 or c[1] != cortes[i - 1][1]]
    cortes[0] = (0, cortes[0][1])
    for i, (ini, clima) in enumerate(cortes):
        fim = cortes[i + 1][0] if i + 1 < len(cortes) else total
        a = max(0, ini - FUSAO / 2)
        x = trecho(clima, fim + FUSAO / 2 - a)
        n = int(SR * FUSAO)
        if i:
            x[:n] *= np.sin(np.linspace(0, np.pi / 2, n))[:, None][: len(x)]
        x[-n:] *= np.cos(np.linspace(0, np.pi / 2, n))[:, None][-len(x):]
        por(out, a, x)
    rng = np.random.default_rng(7)
    cauda = np.exp(-np.arange(int(SR * 2.6)) / (SR * 0.7)) * rng.standard_normal(int(SR * 2.6))
    n = len(out) + len(cauda)
    for c in range(2):
        m = np.fft.irfft(np.fft.rfft(out[:, c], n) * np.fft.rfft(np.roll(cauda, c * 331), n), n)[: len(out)]
        out[:, c] = 0.6 * out[:, c] + 0.4 * m / (np.abs(m).max() + 1e-9) * np.abs(out[:, c]).max()
    out *= 0.5 / np.abs(out).max()
    with wave.open(arquivo, "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((out * 32767).astype("<i2").tobytes())
