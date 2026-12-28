// inclui: 20-pecas.js
const planos = [
  N20("a", 19, "Na tarde daquele mesmo dia,", (t, d) => {
    const u = ease(t / d), c = [540, 770, lerp(1, 1.08, u)];
    return vila(c, t, "tarde", u) + op(0.75 * u, ret("#1a2050")) + cam(c, clarao(320, 960, 260 * u, 0.9) + clarao(620, 940, 260 * u, 0.9)) + cam(c, P("homem2", lerp(980, 760, u), 1240, 1.8, t, { dir: -1, anda: "anda", pose: "lampada", mao: g(0, 40, 0.7, lamparina(t)), cara: "feliz", olhar: 0.6 })) + op(u, cam(c, estrelas(t, 60, 700), 0.1));
  }, { tr: "luz", musica: "noite", som: [[0.4, "vento"], [1, "passos"]] }),
  N20("a", 19, "o primeiro da semana,", (t, d) => {
    const c = zum(t, d, 1, 1.09, 560, 740);
    return horto(c, t, "noite", { tumulo: [560, 1150, 1.45, 1, 0.35], semCruz: 1 }) + noEscuro(0.12) + cam(c, vezes(5, (i) => lirio(40 + i * 260, 1290 + (i % 2) * 30, 1.5))) + bando(200 + 300 * (t / d), 420, t, 3, "#dfe5ff");
  }, { tr: "funde" }),
  N20("a", 19, "os discípulos estavam reunidos numa casa,", (t, d) => {
    const u = sai((t - 0.4) / 0.7), c = zum(t, d, 1.02, 1.12, 540, 800);
    return sala20(c, t, { tranca: u, escuro: 0.35 }) + cam(c, D("tiago", 150, 1240, 2.25, t, { pose: "fecha", cara: "surpresa", olhar: 0.7 }) + D("simao", 930, 1240, 2.25, t, { dir: -1, pose: "fecha", cara: "surpresa", olhar: 0.7 }));
  }, { tr: "funde", som: [[0, "porta"], [0.9, "batida"]] }),
  N20("a", 19, "com as portas fechadas,", (t, d) => {
    const c = chaves(t, [[0, 420, 800, 1.06], [d, 660, 800, 1.06]]);
    return sala20(c, t, { escuro: 0.35 }) + cam(c, clarao(540, 1010, 620, 0.8) + roda(t, FUNDO20, (n, i) => ({ pose: ["maos", "peito", "queixo"][i % 3], cara: ["triste", "surpresa"][i % 2], fala: i === 0 ? 1 : 0 })) + D("pedro", 380, 1275, 2.1, t, { ajoelha: 1, pose: "maos", cara: "surpresa", olhar: 0.6 }) + D("joao", 720, 1275, 2.1, t, { dir: -1, ajoelha: 1, pose: "noPeito", cara: "feliz", olhar: 0.6 }) + g(545, 1285, 1.4, lamparina(t)));
  }),
  N20("a", 19, "porque tinham medo dos judeus.", (t, d) => {
    const c = zum(t, d, 1.06, 1.14), q = S(t * 28) * 2;
    return sala20([540, 740, 1.2], t, { escuro: 0.45 }) + cam(c, clarao(540, 900, 520, 0.6) + D("filipe", 170 + q, 1310, 2.4, t, { pose: "abraca", cara: "surpresa", olhar: [[0, 0.7], [0.8, -0.5]] }) + D("andre", 540, 1330, 2.5, t, { pose: "queixo", cara: "surpresa", olhar: [[0, -0.5], [0.8, 0.5]] }) + D("tadeu", 910 - q, 1310, 2.4, t, { dir: -1, pose: "abraca", cara: "triste", olhar: 0.7 }) + D("menor", -130, 1290, 2.2, t, { pose: "maos", cara: "surpresa", olhar: 0.7 }) + D("mateus", 1210, 1290, 2.2, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }));
  }, { som: [[0.3, "batida"], [0.8, "sombra"]] }),
  N20("b", 19, "Jesus veio, pôs-se de pé no meio deles", (t, d) => {
    const k = 0.45, u = sai((t - k) / 0.8), c = chaves(t, [[0, 540, 810, 1.12], [d, 540, 780, 1]]);
    return sala20(c, t, { escuro: 0.4 * (1 - u) }) + clarao(540, 760, 1200 * u, 0.95) + raios(540, 740, 1300 * u, t, 28, 0.35) + cam(c, roda(t, FUNDO20.filter(([n]) => n !== "andre" && n !== "tiago"), () => ({ pose: [[0, "maos"], [k + 0.1, "abraca"]], cara: "surpresa" })) + op(cl(u * 1.7), jesus(540, 1210, 2.45, t, { pose: [[0, "maos"], [k + 0.7, "acolhe"]], cara: "feliz" })) + D("pedro", 210, 1290, 2.05, t, { pose: [[0, "maos"], [k + 0.1, "tapa"]], cara: "surpresa", olhar: 0.8, cima: 0.4 }) + D("joao", 870, 1290, 2.05, t, { dir: -1, pose: "noPeito", cara: [[0, "surpresa"], [k + 0.4, "riso"]], olhar: 0.8, cima: 0.4 }));
  }, { tr: "luz", musica: "gloria", som: [[0.4, "coro"]] }),
  N20("b", 19, "e lhes disse: “A paz esteja convosco.”", (t, d) => sala20([540, 700, 1.4], t) + clarao(540, 740, 1100, 0.8) + jesus(540, 1490, lerp(3.05, 3.25, ease(t / d)), t, { pose: [[0, "noPeito"], [0.8, "acolhe"]], cara: "riso", fala: [[0, 0], [0.7, 1], [d - 0.3, 0]], olhar: [[0, -0.4], [1.2, 0.3]], luz: 0.8 })),
  N20("a", 20, "Depois de dizer isso, mostrou-lhes as mãos", (t, d) => {
    const c = zum(t, d, 1, 1.07, 540, 800), u = sai(t / 0.7);
    return sala20([540, 640, 1.6], t) + clarao(540, 700, 1100, 0.8) + raios(540, 720, 1100, t, 26, 0.25) + cam(c, palmaLuz(250, lerp(900, 700, u), 1.8, -8, 1, t) + palmaLuz(830, lerp(900, 700, u), 1.8, 8, -1, t));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  N20("a", 20, "e o lado.", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return sala20(c, t) + clarao(540, 760, 900, 0.7) + cam(c, jesus(540, 1240, 2.6, t, { pose: "noLado", cara: "feliz", olhar: [[0, -0.5], [0.8, 0.4]], luz: 0.8 }) + chagas(540, 1240, 2.6, t, { maos: 0, lado: 1 }) + D("pedro", 110, 1290, 2.1, t, { ajoelha: 1, pose: "ora", cara: "surpresa", lagrima: 1, olhar: 0.7, cima: 0.5 }) + D("joao", 970, 1290, 2.1, t, { dir: -1, ajoelha: 1, pose: "ora", cara: "riso", olhar: 0.7, cima: 0.5 }) + roda(t, FUNDO20.slice(4), () => ({ pose: "peito", cara: "surpresa" })));
  }, { som: [[0.2, "coro"]] }),
  // a Confissão: entra no lugar da segunda cena do versículo 23
  { d: (t, d) => {
    const u = sai((t - 0.6) / 0.9), c = zum(t, d, 1.02, 1.1);
    return igreja20(c, t) + doAlto(t, 700, u, 1.1) + cam(c, clarao(700, 900, 520 * u, 0.9) + g(150, 1170, 1.4, vela15(t)) + P("padre", 340, 1240, 2.35, t, { pose: [[0, "maos"], [0.5, "absolve"]], cara: "feliz", fala: 1, olhar: 0.6, cima: -0.5, roupa: { manto: "#ffffff", estola: "#6b3f8f" } }) + P("homem", 730, 1270, 2.2, t, { dir: -1, ajoelha: 1, pose: "ora", cara: [[0, "triste"], [1.2, "riso"]], lagrima: 1, olhar: 0.4, cima: [[0, -0.6], [1.2, 0.3]], roupa: { tunica: "#8fb0c9", manto: "#8fb0c9", faixa: "#5f7f99" } }) + P("mulher", 1230, 1235, 1.9, t, { dir: -1, pose: "ora", cara: "reza", roupa: { veu: undefined, tunica: "#c98aa0", manto: "#c98aa0", cabelo: "#5c3a1f", longo: 1 } }) + P("idoso", -230, 1240, 1.9, t, { pose: "ora", cara: "reza" })) + faiscas(700, 760, t, 0.7, 18, 380);
  } },
];
