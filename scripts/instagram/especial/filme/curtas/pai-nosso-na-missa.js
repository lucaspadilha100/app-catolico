// inclui: pecas-abril.js
const TITULO = "O Pai-nosso na Missa";

const planos = [
  { f: 0, t: "Por que o Pai-nosso vem antes da Comunhão?", limpo: 1, som: [[0.2, "coro"]], d: abertura("O Pai-nosso", "na Missa", (t, d) => {
    const c = zu(t, d, 1, 1.07, 540, 960);
    return nave(ALVO)([c[0], c[1] - 160, c[2]], t) + cam(c, P("mulher", 230, 1590, 2.3, t, { cara: "feliz", olhar: 0.5, cima: -0.1, fala: 1, pose: "ora" }) + P("menina2", 540, 1620, 2.8, t, { cara: "feliz", cima: 0.5, fala: 1, pose: "ora" }) + P("homem2", 850, 1590, 2.3, t, { dir: -1, cara: "feliz", olhar: 0.5, fala: 1, pose: "ora" }));
  }, AB) },
  K(1, "Foi Jesus quem ensinou esta oração.", campo("ouro"), (t) => P("jesus", 540, 1240, 2.6, t, { cara: "feliz", fala: 1, cima: 0.2, pose: "abre" }) + apostolo(0, 140, 1270, 1.8, t, { cara: "feliz", olhar: 0.6, cima: 0.3, pose: "ora" }) + apostolo(2, 940, 1270, 1.8, t, { dir: -1, cara: "feliz", olhar: 0.6, cima: 0.3, pose: "ora" }), { tr: "luz", som: [[0.2, "passaros"]] }),
  K(1, "Na Missa, ela tem um lugar especial:", nave(ALVO, { semAltar: 0 }), (t) => casula(ALVO, 540, 1130, 2, t, { cara: "feliz", fala: 1, cima: 0.3, pose: "abre" }) + mesaDoAltar + clarao(540, 940, 330, 0.8), { tr: "funde", som: [[0.2, "coro"]] }),
  K(1, "pouco antes de recebermos Jesus.", nave(ALVO), (t) => casula(ALVO, 320, 1240, 2.4, t, COMUNHAO) + P("homem", 800, 1240, 2.3, t, { dir: -1, cara: "reza", pose: "ora" }), { tr: "funde" }),
  K(2, "Repare em dois pedidos:", nave(ALVO), (t) => P("menino", 540, 1300, 3.4, t, { cara: "surpresa", olhar: 0.3, cima: 0.4, pose: "peito" }), { tr: "sobe" }),
  K(3, "“O pão nosso de cada dia nos dai hoje.”", casaDe(0), (t) => clarao(540, 900, 460, 0.7) + povo(t, [["mulher2", 200, 2.1], ["homem", 890, 2.1]], () => ({ cara: "reza", pose: "ora", olhar: 0.5 })) + P("menina", 540, 1200, 2.3, t, { cara: "reza", pose: "ora" }) + g(540, 1190, 1.2, mesa(330)) + g(540, 1090, 1.5, pao(1)), { tr: "desliza" }),
  K(3, "É o pão da mesa de casa.", casaDe(0), (t) => clarao(540, 820, 520, 0.8) + g(540, 1140, 1.6, mesa(300)) + g(540, 1010, 3.1, cesto(g(-30, -30, 0.7, pao(1)) + g(40, -36, 0.7, pao(1)))), { z: [1, 1.18, 540, 900], tr: "funde" }),
  K(3, "E é também Jesus, o Pão da vida!", nave(ALVO, { semAltar: 0 }), (t) => eleva(t), { tr: "luz", som: [[0, "coro"]] }),
  K(4, "“Perdoai-nos as nossas ofensas.”", nave(ALVO), (t) => clarao(540, 800, 420, 0.6) + P("homem2", 540, 1250, 2.8, t, { cara: "reza", cima: -0.3, pose: "peito" }), { tr: "funde" }),
  K(4, "Quem vai comungar pede um coração limpo", nave(ALVO), (t) => clarao(540, 560, 480, 0.9) + coracao(540, 530, 2.9, t) + povo(t, [["mulher", 260, 2.2], ["menino2", 540, 2.5], ["idoso", 830, 2.2]], () => ({ cara: "reza", cima: 0.4, pose: "ora" })), { tr: "luz", som: [[0.2, "coro"]] }),
  K(4, "e faz as pazes com os irmãos.", nave(ALVO), (t) => P("mulher", 330, 1250, 2.4, t, { cara: "riso", olhar: 0.6, pose: "abraca" }) + P("idosa", 750, 1250, 2.4, t, { dir: -1, cara: "riso", olhar: 0.6, pose: "abraca" }), { tr: "funde" }),
  K(5, "Nós dizemos Pai nosso, e não Pai meu.", nave(ALVO), (t) => P("menino2", 540, 1300, 3.3, t, { cara: "riso", fala: 1, olhar: [[0, -0.4], [1.4, 0.5]], cima: 0.2, pose: [[0, "peito"], [1.5, "abre"]] }), { tr: "sobe" }),
  K(5, "Em volta do altar, somos uma só família.", nave(ALVO, { semAltar: 0 }), (t) => lampadaDoPai(540, 260, t, 0.7) + povo(t, [["idoso", 140, 1.9], ["menina", 340, 2.3], ["mulher2", 540, 1.9], ["menino", 740, 2.3], ["homem", 940, 1.9]], () => ({ cara: "feliz", cima: 0.6, pose: "ora" })), { tr: "luz", som: [[0.1, "coro"]] }),
  K(6, "Na próxima Missa, reze bem devagar,", nave(ALVO), (t) => P("mulher2", 540, 1250, 2.8, t, { cara: "reza", pose: "ora" }), { tr: "funde" }),
  K(6, "pensando em quem você vai receber.", ceuLuz("ouro", 760, 900), (t) => P("jesus", 540, 1245, 2.8, t, { cara: "feliz", pose: "peito" }) + povo(t, [["menina2", 150, 2.3], ["menino", 930, 2.3]], () => ({ cara: "feliz", olhar: 0.6, cima: 0.5, pose: "ora" }), 1270), { tr: "luz", som: [[0.1, "coro"]] }),
  { f: 7, ...fecho((t, d) => ceuLuz("ouro", 360, 1000)([540, 820, 1.06], t) + lampadaDoPai(540, 340, t, 1) + povo(t, [["menino2", 300, 3], ["mulher", 740, 2.5]], () => ({ cara: "reza", cima: 0.5, pose: "ora" }), 1430), "O Evangelho da Missa no app."), t: "Pai, dai-nos hoje o Pão da vida!" },
];
