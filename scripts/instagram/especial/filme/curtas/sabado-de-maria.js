// inclui: pecas-maio-1.js
const TITULO = "Sábado, dia de Maria";
const planos = [
  { f: 0, t: "Sábado é o dia de Maria. Sabia?", limpo: 1, som: [[0.2, "coro"]], d: abertura("Sábado,", "o dia de Maria", (t, d) => {
    const c = zu(t, d, 1, 1.07, 540, 960);
    return campo("ouro")([c[0], c[1] - 160, c[2]], t) + cam(c, clarao(400, 1200, 520, 0.8) + mariaDe(400, 1650, 2.7, t, { cara: "riso", olhar: 0.5, pose: "maos" }) + g(810, 1230, 1.05, folhinha("8", "sábado", "#3e72bd")));
  }, MM) },
  K(1, "O domingo é o dia do Senhor:", ceuLuz("ouro", 760, 900), (t) => raios(540, 820, 1000, t * 2, 18, 0.5) + clarao(540, 820, 520, 0.8) + semana(t, [0], { y: 820 }), { z: [1, 1.24, 540, 820], tr: "funde" }),
  K(1, "foi quando Jesus ressuscitou!", (c, t) => jardim(c, t, "ouro", { tumulo: [250, 1130, 0.8, 1], cruz: 1500 }), (t) => vivo(640, 1245, 2.5, t) + faiscas(640, 700, t, 0.2, 18, 360), { tr: "luz", som: [[0.1, "coro"]] }),
  K(2, "Já o sábado lembra Nossa Senhora.", ceuLuz("dia", 700, 900), (t) => semana(t, [6], { y: 470 }) + mariaDe(540, 1260, 2.3, t, { cara: "feliz", cima: 0.4, pose: "peito" }), { tr: "desliza" }),
  K(2, "Esse costume tem mais de mil anos!", nave(ALVO), (t) => P("padre", 540, 1220, 2.3, t, { cara: "feliz", pose: "ora", cima: 0.3, roupa: casula(ALVO) }) + povo(t, [["mulher", 170, 1.9], ["idoso", 910, 1.9]], () => ({ cara: "reza", olhar: 0.4, pose: "ora" }), 1290), { tr: "funde", som: [[0.2, "coro"]] }),
  K(3, "Ninguém sabe ao certo o motivo.", casaDe(0), (t) => P("menino2", 540, 1300, 3, t, { cara: "surpresa", cima: 0.6, olhar: S(t * 2.4) * 0.5, pose: "peito" }) + g(780, 640, 1.6 * pop(t, 0.2, 0.4), txt(0, 0, 200, "?", "#fff")), { tr: "desliza" }),
  K(3, "Mas a Igreja vê um sentido bonito.", nave(ALVO), (t) => clarao(540, 820, 520, 0.9) + g(540, 1210, 1.9, imagemDela(t)) + g(260, 1240, 1.6, lirios(t)) + g(820, 1240, 1.6, lirios(t)), { z: [1, 1.14, 540, 820], tr: "funde" }),
  K(4, "Depois da cruz, um grande sábado.", (c, t) => colinas(c, t, "tarde"), (t) => multiplica("#5a5a86", 0.45) + clarao(540, 700, 420, 0.5) + cruzes(540, 1150, 1.6, "#4a3a56"), { z: [1, 1.18, 540, 800], tr: "funde", som: [[0.2, "vento"]] }),
  K(4, "Jesus estava no sepulcro.", (c, t) => jardim(c, t, "noite", { tumulo: [540, 1130, 1.35, 0] }), (t) => clarao(540, 960, 380, 0.4), { z: [1, 1.2, 540, 960], tr: "funde" }),
  K(4, "E Maria esperava, com fé e esperança.", casaDe(1), (t) => clarao(480, 860, 480, 0.9) + mariaDe(500, 1260, 2.7, t, { cara: "feliz", olhar: 0.3, cima: 0.6, pose: "ora" }), { z: [1, 1.14, 500, 800], tr: "luz", som: [[0.1, "coro"]] }),
  K(5, "Tem dia em que a gente não vê saída.", campo("tarde"), (t) => multiplica("#5a5a86", 0.3) + nuvem(330 + t * 10, 420, 2.2, 1, "#8a8398") + P("mulher2", 540, 1260, 2.7, t, { cara: "triste", cima: -0.4, pose: "peito" }), { tr: "funde", som: [[0.2, "vento"]] }),
  K(5, "Ela nos ensina a esperar em Deus.", ceuLuz("ouro", 600, 900), (t) => mariaDe(330, 1250, 2.6, t, { cara: "riso", olhar: 0.6, pose: "maos" }) + P("mulher2", 770, 1270, 2.4, t, { dir: -1, cara: "feliz", olhar: 0.5, cima: 0.4, pose: "ora" }), { tr: "luz" }),
  K(6, "Hoje, reze a ela uma Ave-Maria.", casaDe(0), (t) => clarao(740, 780, 480, 0.8) + cantinho(750, 1230, 1.3, t) + P("menina", 280, 1300, 2.9, t, { cara: "reza", olhar: 0.5, pose: "ora" }), { tr: "desliza" }),
  K(6, "E amanhã, domingo, todos à missa!", campo("dia"), (t) => g(560, 1130, 1.05, igrejinha(t, 1, { luz: 1 })) + povo(t, [["homem", 160, 1.7], ["mulher", 390, 1.7], ["menino", 720, 2], ["menina", 930, 2]], () => ({ cara: "riso", anda: "anda", cima: 0.3, olhar: 0.3 }), 1290), { tr: "sobe", som: [[0.2, "coro"]] }),
  { f: 7, ...fecho((t, d) => ceuLuz("ouro", 700, 900)([540, 820, 1.06], t) + mariaDe(540, 1430, 3, t, { cara: "feliz", pose: "ora" }), "O mês de Maria, dia a dia, no app."), t: "Maria, mulher da esperança, rogai por nós!" },
];
