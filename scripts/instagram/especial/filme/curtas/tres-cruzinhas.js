// inclui: pecas-abril-2.js
const TITULO = "As três cruzinhas no Evangelho";

const planos = [
  { f: 0, t: "Viu as três cruzinhas antes do Evangelho?", limpo: 1, som: [[0.2, "coro"]], d: abertura("Três cruzinhas", "no Evangelho", (t, d) => {
    const c = zu(t, d, 1, 1.07, 540, 960);
    return nave(ALVO)([c[0], c[1] - 160, c[2]], t) + cam(c, persigna("menino", 230, 1620, 2.6, t, "boca", { cara: "feliz" }) + persigna("mulher2", 570, 1590, 2, t + 0.5, "testa", { cara: "feliz", k: 3 }) + persigna("homem", 870, 1590, 2.1, t + 1, "peito", { cara: "feliz", k: 5 }));
  }, AB) },
  K(1, "O padre vai ler o Evangelho.", nave(ALVO, { semAltar: 0 }), (t) => casula(ALVO, 400, 1130, 2, t, { cara: "feliz", olhar: 0.2, fala: 1, pose: "ora" }) + g(400, 1250, 1.15, ambao()), { tr: "funde" }),
  K(1, "Todos ficam de pé!", nave(ALVO), (t) => povo(t, [["idosa", 200, 1.9], ["menino2", 400, 2.4], ["homem2", 640, 2], ["menina", 865, 2.4]], () => ({ cara: "feliz", olhar: 0.2, cima: 0.4, pose: "ora" })), { tr: "sobe", som: [[0.1, "passos"]] }),
  K(1, "Porque é Jesus quem vai falar conosco.", ceuLuz("ouro", 700, 900), (t) => P("jesus", 540, 1240, 2.7, t, { cara: "feliz", fala: 1, pose: "abre" }), { tr: "luz", som: [[0.1, "coro"]] }),
  K(2, "Com o polegar, fazemos três cruzes:", nave(ALVO), (t) => clarao(540, 780, 480, 0.85) + [[250, 620], [540, 860], [830, 620]].map(([x, y], i) => g(0, 0, 1, op(cl((t - 0.2 - i * 0.45) / 0.3), cruzDeLuz(x, y, 3.4, t + i)))).join(""), { z: [1, 1.14, 540, 740], tr: "funde" }),
  K(3, "uma na testa,", nave(ALVO), (t) => persigna("mulher2", 540, 1230, 2.7, t, "testa", { cara: "feliz" }), { z: [1, 1.1, 540, 640], tr: "corte" }),
  K(3, "uma na boca", nave(ALVO), (t) => persigna("menino", 540, 1320, 4, t, "boca", { cara: "feliz" }), { z: [1, 1.1, 540, 800], tr: "corte" }),
  K(3, "e uma no peito.", nave(ALVO), (t) => persigna("homem", 540, 1270, 2.9, t, "peito", { cara: "reza" }), { z: [1, 1.12, 540, 800], tr: "corte" }),
  K(4, "Cada uma é um pedido. Na testa:", nave(ALVO), (t) => persigna("menina2", 540, 1310, 3.8, t, "testa", { cara: "feliz" }), { tr: "sobe" }),
  K(4, "que eu entenda a vossa Palavra.", ceuLuz("dia", 620, 900), (t) => P("menina2", 540, 1300, 3.4, t, { cara: "surpresa", cima: -0.4, pose: "maos" }) + g(540, 1150, 1.15, livro(1, t)) + estrelinha(300, 560, 2.4, t * 60) + estrelinha(790, 600, 2, -t * 50) + clarao(540, 560, 380, 0.7), { tr: "funde" }),
  K(5, "Na boca: que eu fale dela aos outros.", praca("dia", 540, 1), (t) => P("menino2", 330, 1290, 3, t, { cara: "feliz", olhar: 0.6, fala: 1, pose: "prega" }) + P("idosa", 760, 1250, 2.4, t, { dir: -1, cara: "riso", olhar: 0.6, cima: -0.2, pose: "peito" }), { tr: "desliza", som: [[0.2, "passaros"]] }),
  K(6, "No peito: que eu a guarde no coração,", ceuLuz("ouro", 760, 900), (t) => P("homem2", 540, 1250, 2.8, t, { cara: "reza", pose: "peito" }) + coracao(540, 940, 1.5, t), { tr: "funde" }),
  K(6, "como fazia Maria.", ceuLuz("ouro", 700, 900), (t) => clarao(540, 760, 560, 0.9) + P("maria", 540, 1245, 2.8, t, { cara: "reza", cima: -0.2, pose: "maos" }) + coracao(540, 915, 1.2, t), { tr: "luz", som: [[0.1, "coro"]] }),
  K(7, "O padre faz as três cruzes também,", nave(ALVO, { semAltar: 0 }), (t) => persigna("padre", 540, 1250, 2.6, t, "testa", { cara: "feliz", k: 3, roupa: { tunica: ALVO, manto: ALVO, estola: OURO, faixa: ALVO, pele: 2, cabelo: "#2a1a10" } }), { z: [1, 1.12, 540, 740], tr: "funde" }),
  K(7, "e mais uma sobre o livro.", nave(ALVO), (t) => clarao(540, 860, 480, 0.8) + g(540, 880, 1.8, livro(1, t)) + op(cl((t - 0.2) / 0.4), cruzDeLuz(320, 880, 2.6, t)), { z: [1, 1.18, 540, 860], tr: "sobe" }),
  K(8, "Na próxima Missa, faça bem devagar,", nave(ALVO), (t) => persigna("idoso", 320, 1250, 2.2, t, "testa", { cara: "reza" }) + persigna("menina", 810, 1300, 2.8, t + 0.4, "testa", { cara: "reza", k: 4 }), { tr: "desliza" }),
  K(8, "um pedido de cada vez.", nave(ALVO), (t) => povo(t, [["mulher", 230, 2.2], ["menino", 540, 2.7], ["homem2", 860, 2.2]], () => ({ cara: "feliz", cima: 0.4, pose: "ora" })) + clarao(540, 420, 420, 0.8), { tr: "luz", som: [[0.1, "coro"]] }),
  { f: 9, ...fecho((t, d) => ceuLuz("ouro", 700, 900)([540, 820, 1.06], t) + povo(t, [["menina2", 300, 3], ["homem", 740, 2.5]], () => ({ cara: "reza", cima: 0.4, pose: "ora" }), 1430), "O Evangelho da Missa no app."), t: "Senhor, que eu vos escute!" },
];
