// inclui: pecas-maio-2.js
const TITULO = "O Coração de Jesus";
const lago = (c, t) => colinas(c, t, "ouro") + cam(c, `<path d="M-900 1000 Q540 970 2000 1000 V1140 H-900Z" fill="#8cc3d8"/>${vezes(6, (i) => `<path d="M${n1(-100 + ((i * 263 + t * 40) % 1300))} ${1030 + (i % 3) * 30} q40 -12 80 0 t80 0" stroke="#fff" stroke-opacity=".6" stroke-width="7" fill="none"/>`)}<path d="M-900 1130 Q540 1110 2000 1130 V2400 H-900Z" fill="#e2c891"/>`);
const planos = [
  { f: 0, t: "Por que o Coração de Jesus tem fogo e espinhos?", limpo: 1, som: [[0.2, "coro"]], d: abertura("Por que fogo", "e espinhos?", (t, d) => {
    const c = zu(t, d, 1, 1.07, 540, 960);
    return ceuLuz("ouro", 1000, 900)([c[0], c[1] - 160, c[2]], t) + cam(c, g(540, 1230, 1.65, coracaoSagrado(t)) + P("menino", 180, 1690, 2.3, t, { cara: "surpresa", olhar: 0.5, cima: 0.8, pose: "maos" }) + P("menina2", 900, 1690, 2.3, t, { dir: -1, cara: "surpresa", olhar: 0.5, cima: 0.8, pose: "maos" }));
  }, AB) },
  K(1, "Junho é o mês do Sagrado Coração!", campo("ouro"), (t) => g(540, 700, 1.6 * pop(t, 0, 0.45), folhinha(1, "junho", "#c0392b", 1, S(t * 2) * 2)) + povo(t, [["menina", 200, 2.2], ["menino2", 880, 2.2]], () => ({ cara: "riso", olhar: 0.5, cima: 0.4, pose: "maos" })), { tr: "funde" }),
  K(1, "Esse desenho conta uma história de amor.", ceuLuz("ouro", 700, 900), (t) => jesusDoCoracao(540, 1255, 2.9, t, { dir: -1 }), { tr: "luz", som: [[0.1, "coro"]] }),
  K(2, "O coração diz: Jesus me ama!", campo("ouro"), (t) => clarao(540, 800, 520, 0.8) + P("jesus", 390, 1250, 2.7, t, { cara: "riso", olhar: 0.5, cima: -0.3, pose: "abraca" }) + P("menina", 730, 1300, 2.6, t, { dir: -1, cara: "riso", olhar: 0.5, cima: 0.4, pose: "abraca" }), { tr: "desliza" }),
  K(2, "O fogo é o amor que nunca se apaga.", ceuLuz("tarde", 700, 900), (t) => g(540, 860, 2.4, coracaoSagrado(t, 1, { leva: [ease(t / 0.8), 0, 0] })) + faiscas(540, 620, t, 0.3, 20, 380), { z: [1, 1.25, 540, 860], tr: "funde" }),
  K(2, "Os espinhos lembram o que ele sofreu", ceuLuz("tarde", 700, 900), (t) => g(540, 860, 2.4, coracaoSagrado(t, 1, { leva: [1, ease(t / 0.8), 0] })), { tr: "corte" }),
  K(2, "e a cruz, que ele deu a vida por nós.", campo("tarde"), (t) => multiplica("#7a5a78", 0.25) + clarao(540, 660, 500, 1) + g(540, 1190, 1.45, cristoNaCruz(1, t)), { tr: "funde", som: [[0.1, "vento"]] }),
  K(3, "Ele ressuscitou, e esse amor vive!", (c, t) => jardim(c, t, "ouro", { tumulo: [830, 1130, 0.9, 1], cruz: 1500 }), (t) => jesusDoCoracao(530, 1250, 2.5, t, { pose: "abre", cara: "riso" }), { tr: "luz", som: [[0.1, "coro"]] }),
  K(3, "Ele mesmo contou como é:", lago, (t) => P("jesus", 540, 1250, 2.9, t, { cara: "feliz", fala: 1, pose: "maos" }), { tr: "desliza" }),
  K(3, "“sou manso e humilde de coração”.", lago, (t) => jesusDoCoracao(540, 1250, 2.9, t, { pose: "abre" }), { tr: "funde" }),
  K(4, "A festa dele é nesta sexta-feira!", campo("ouro"), (t) => g(540, 700, 1.6 * pop(t, 0, 0.45), folhinha(4, "junho", "#c0392b", 1, S(t * 2) * 2)) + g(540, 1130, 0.7 * pop(t, 0.5, 0.5), coracaoSagrado(t)) + povo(t, [["idosa", 215, 1.7], ["homem", 865, 1.7]], () => ({ cara: "riso", olhar: 0.5, cima: 0.3, pose: "maos" })), { tr: "desliza" }),
  K(4, "E é também a primeira sexta do mês:", nave(ALVO), (t) => casula(ALVO, 540, 1255, 2.8, t, { cara: "riso", fala: 1, pose: "abre" }), { tr: "desliza" }),
  K(4, "muita gente vai à Missa e comunga.", nave(ALVO), (t) => casula(ALVO, 810, 1255, 2.5, t, { ...COMUNHAO, dir: -1 }) + P("idosa", 260, 1265, 2.2, t, { cara: "feliz", olhar: 0.4, cima: 0.2, pose: "ora" }), { ...LARGO, tr: "funde" }),
  K(5, "O seu coração está pesado hoje?", casaDe(1), (t) => P("menino", 540, 1300, 3.1, t, { cara: "triste", cima: -0.3, pose: "peito" }), { tr: "desliza" }),
  K(5, "Conte tudo para Jesus!", casaDe(1), (t) => clarao(660, 800, 520, 0.8) + P("jesus", 700, 1250, 2.6, t, { dir: -1, cara: "feliz", olhar: 0.5, cima: -0.3, pose: "abraca" }) + P("menino", 380, 1300, 2.6, t, { cara: "feliz", fala: 1, olhar: 0.5, cima: 0.4, pose: "peito" }), { tr: "luz", som: [[0.1, "coro"]] }),
  { f: 6, ...fecho((t, d) => ceuLuz("ouro", 700, 900)([540, 820, 1.06], t) + jesusDoCoracao(540, 1430, 2.9, t, { dir: -1 }), "Orações ao Sagrado Coração no app."), t: "Coração de Jesus, nós confiamos em vós!" },
];
