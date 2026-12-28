// inclui: pecas-maio-1.js
const TITULO = "Como Maria pedia a Jesus";
const festa = (c, t) => cenaculo(c, t) + cam(c, festao(t));
const planos = [
  { f: 0, t: "Como Maria pedia as coisas a Jesus?", limpo: 1, som: [[0.2, "passaros"]], d: abertura("Como Maria", "pedia a Jesus", (t, d) => {
    const c = zu(t, d, 1, 1.07, 540, 960);
    return cenaculo([c[0], c[1] - 160, c[2]], t) + cam(c, clarao(540, 1200, 560, 0.8) + mariaDe(310, 1640, 2.6, t, { cara: "feliz", olhar: 0.6, fala: 1, pose: "maos" }) + P("jesus", 780, 1640, 2.6, t, { dir: -1, cara: "feliz", olhar: 0.6, pose: "peito" }));
  }, MM) },
  K(1, "Era um casamento, em Caná.", festa, (t) => noivos(540, 1230, 2.3, t) + povo(t, [["menino", 130, 2.2], ["menina", 950, 2.2]], () => ({ cara: "riso", cima: 0.5, pose: "alegria" }), 1290), { tr: "funde", som: [[0.2, "batida"]] }),
  K(1, "No meio da festa, o vinho acabou!", festa, (t) => P("homem2", 540, 1130, 2.4, t, { cara: "surpresa", cima: -0.4, pose: "peito" }) + g(540, 1190, 1.4, mesa(420)) + g(320, 1140, 1, jarro("#c9774a", 1), 84) + g(760, 1140, 1, jarro("#c9774a", 1), -84), { tr: "desliza" }),
  K(2, "Maria viu a falta e foi até Jesus.", festa, (t) => mariaDe(540, 1260, 2.8, t, { cara: "feliz", olhar: [[0, -0.7, 0], [0.9, 0.7, 0.4]], pose: "peito" }), { z: [1, 1.12, 540, 800], tr: "funde" }),
  K(2, "E disse só isto: “Eles não têm mais vinho.”", festa, (t) => clarao(540, 880, 460, 0.7) + mariaDe(320, 1250, 2.6, t, { cara: "feliz", olhar: 0.6, fala: 1, pose: "maos" }) + P("jesus", 780, 1250, 2.6, t, { dir: -1, cara: "feliz", olhar: 0.6, pose: "peito" }), { tr: "desliza" }),
  K(3, "Repare: ela não exigiu nada.", festa, (t) => mariaDe(540, 1260, 2.8, t, { cara: "feliz", cima: 0.3, pose: "maos" }), { z: [1, 1.12, 540, 800], tr: "funde" }),
  K(3, "Só contou a ele o que faltava,", festa, (t) => mariaDe(300, 1250, 2.4, t, { cara: "feliz", olhar: 0.6, pose: "ora" }) + P("jesus", 740, 1250, 2.7, t, { dir: -1, cara: "riso", olhar: 0.5, pose: "maos" }), { tr: "desliza" }),
  K(3, "e confiou no seu Filho!", ceuLuz("ouro", 700, 900), (t) => mariaDe(540, 1260, 2.8, t, { cara: "riso", cima: 0.6, pose: "ora" }) + faiscas(540, 760, t, 0.2, 16, 420), { tr: "luz", som: [[0.1, "coro"]] }),
  K(4, "Aos serventes, disse uma frase:", festa, (t) => mariaDe(330, 1250, 2.6, t, { cara: "feliz", olhar: 0.6, pose: [[0, "maos"], [0.8, "peito"]], fala: 1 }) + povo(t, [["homem", 700, 2.1], ["homem2", 940, 2]], () => ({ dir: -1, cara: "surpresa", olhar: 0.6, pose: "peito" })), { tr: "desliza" }),
  K(4, "“Fazei tudo o que ele vos disser.”", festa, (t) => P("jesus", 540, 1200, 2.7, t, { cara: "feliz", fala: 1, pose: "maos" }) + talhas(1290, 0, [120, 300, 780, 960], 0.95), { tr: "luz", som: [[0.1, "coro"]] }),
  K(4, "E a água virou o melhor vinho!", festa, (t) => clarao(540, 1100, 620, 1) + talhas(1230, t > 0.9 ? 1 : 0, [130, 294, 458, 622, 786, 950], 1.05) + faiscas(540, 1000, t, 0.8, 26, 520) + noivos(540, 1010, 1.5, t, { cara: "riso" }), { z: [1, 1.1, 540, 1000], tr: "funde", som: [[0.4, "agua"]] }),
  K(5, "Você pode rezar assim também.", casaDe(1), (t) => clarao(540, 880, 480, 0.8) + P("mulher2", 540, 1260, 2.8, t, { cara: "feliz", cima: 0.5, pose: "ora" }), { tr: "desliza" }),
  K(5, "Conte a Jesus o que está faltando.", casaDe(1), (t) => naParede(770, 560, 1, t) + P("mulher2", 400, 1260, 2.7, t, { cara: "feliz", olhar: 0.5, cima: 0.6, fala: 1, pose: "maos" }), { tr: "funde" }),
  K(5, "Depois, pergunte: o que eu faço?", ceuLuz("ouro", 700, 900), (t) => P("mulher2", 310, 1260, 2.4, t, { cara: "feliz", olhar: 0.6, cima: 0.3, pose: "peito" }) + P("jesus", 770, 1250, 2.7, t, { dir: -1, cara: "feliz", olhar: 0.5, pose: "maos" }), { tr: "luz", som: [[0.1, "coro"]] }),
  K(6, "E peça a Maria que reze com você.", casaDe(1), (t) => clarao(740, 780, 480, 0.9) + cantinho(750, 1230, 1.3, t) + P("mulher2", 280, 1270, 2.5, t, { cara: "riso", olhar: 0.5, cima: 0.3, pose: "ora" }), { tr: "funde" }),
  { f: 7, ...fecho((t, d) => ceuLuz("ouro", 700, 900)([540, 820, 1.06], t) + mariaDe(540, 1430, 3, t, { cara: "feliz", pose: "ora" }), "O Evangelho de cada dia, no app."), t: "Maria, contai a Jesus o que nos falta!" },
];
