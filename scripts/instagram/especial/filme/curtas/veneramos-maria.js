// inclui: pecas-maio-1.js
const TITULO = "Católico adora Maria?";
const planos = [
  { f: 0, t: "Católico adora Maria?", limpo: 1, som: [[0.2, "coro"]], d: abertura("Católico", "adora Maria?", (t, d) => {
    const c = zu(t, d, 1, 1.07, 540, 960);
    return nave(ALVO)([c[0], c[1] - 160, c[2]], t) + cam(c, clarao(640, 1200, 560, 0.9) + g(660, 1600, 2.6, imagemDela(t)) + P("mulher2", 240, 1660, 2.5, t, { cara: "feliz", olhar: 0.6, cima: 0.4, pose: "ora" }));
  }, MM) },
  K(1, "Não! Só a Deus.", nave(ALVO), (t) => g(540, 900, 1.6, sacrarioFechado(t)) + ajoelhado("homem", 270, 1290, 2.2, t, { cara: "reza", olhar: 0.5 }) + ajoelhado("menina", 850, 1290, 2.4, t, { dir: -1, cara: "reza", olhar: 0.5 }), { tr: "funde", som: [[0.2, "coro"]] }),
  K(1, "Maria também o adora!", ceuLuz("ouro", 460, 900), (t) => lampadaDoPai(540, 220, t, 1) + ajoelhado("maria", 540, 1270, 2.6, t, { cara: "reza", cima: 0.4 }), { tr: "luz", som: [[0.1, "coro"]] }),
  K(2, "Maria, nós veneramos.", campo("ouro"), (t) => mariaDe(540, 1220, 2.6, t, { cara: "feliz", pose: "peito" }) + povo(t, [["menina", 170, 2.3], ["menino2", 910, 2.3]], () => ({ cara: "riso", olhar: 0.6, cima: 0.5, pose: "oferece", mao: g(6, 40, 1, flor(t, 1, "#e8637a")) }), 1290), { tr: "desliza" }),
  K(2, "Venerar é honrar com muito amor", casaDe(0), (t) => P("mulher2", 350, 1250, 2.5, t, { cara: "riso", olhar: 0.6, pose: "maos" }) + P("idosa", 770, 1250, 2.4, t, { dir: -1, cara: "riso", olhar: 0.6, pose: "maos" }), { tr: "funde" }),
  K(2, "aquela que é a Mãe de Jesus.", ceuLuz("ouro", 760, 900), (t) => comBebe(540, 1270, 2.9, t, { cara: "riso" }), { z: [1, 1.14, 540, 860], tr: "luz" }),
  K(3, "A Bíblia conta que ela disse:", casaDeIsabel("ouro"), (t) => maezinha(330, 1260, 2.6, t, { cara: "riso", olhar: 0.4, fala: 1, pose: "peito" }) + isabel(770, 1260, 2.5, t, { dir: -1, cara: "riso", olhar: 0.5, pose: "maos" }), { tr: "desliza", som: [[0.2, "pagina"]] }),
  K(3, "“todas as gerações me chamarão bem-aventurada”.", ceuLuz("ouro", 640, 1000), (t) => mariaDe(540, 960, 2, t, { cara: "feliz", cima: 0.4, pose: "ora" }) + povo(t, [["idoso", 150, 1.8], ["mulher", 370, 1.8], ["homem2", 710, 1.8], ["menina2", 930, 2.1]], () => ({ cara: "riso", cima: 0.6, pose: "alegria" }), 1290), { tr: "funde", som: [[0.1, "coro"]] }),
  K(4, "E a imagem? É como a foto da mãe:", casaDe(0), (t) => g(700, 760, 1.35 * pop(t, 0.1, 0.4), moldura(300, 340, `<rect x="-150" y="-170" width="300" height="340" fill="#bfe0ee"/>` + P("idosa", 0, 330, 1.6, t, { cara: "riso", pose: "peito" }), "foto-da-mae")) + P("homem2", 270, 1260, 2.5, t, { cara: "feliz", olhar: 0.6, cima: 0.4, pose: "peito" }), { tr: "desliza" }),
  K(4, "você beija o papel, mas ama a pessoa.", casaDe(0), (t) => clarao(540, 900, 460, 0.7) + P("homem2", 480, 1260, 2.8, t, { cara: "reza", pose: "maos", mao: g(-44, 40, 0.3, moldura(300, 340, `<rect x="-150" y="-170" width="300" height="340" fill="#bfe0ee"/>` + P("idosa", 0, 330, 1.6, t, { cara: "riso", pose: "peito" }), "foto-na-mao")) }), { z: [1, 1.14, 480, 880], tr: "funde" }),
  K(5, "E quem ama a Mãe chega mais perto de Deus.", ceuLuz("ouro", 700, 900), (t) => mariaDe(250, 1250, 2.4, t, { cara: "riso", olhar: 0.6, pose: "maos" }) + P("menino", 520, 1300, 2.2, t, { cara: "riso", olhar: 0.6, cima: 0.7, pose: "alegria" }) + P("jesus", 800, 1250, 2.6, t, { dir: -1, cara: "riso", olhar: 0.5, cima: -0.3, pose: "maos" }), { tr: "luz", som: [[0.1, "coro"]] }),
  K(6, "Quando for à igreja, faça assim:", campo("dia"), (t) => g(560, 1140, 1.05, igrejinha(t, 1, { luz: 1 })) + P("mulher2", 250, 1280, 2.1, t, { cara: "riso", olhar: 0.6, anda: "anda" }), { tr: "desliza", som: [[0.2, "coro"]] }),
  K(6, "adore Jesus no sacrário, de joelhos.", nave(ALVO), (t) => g(690, 900, 1.5, sacrarioFechado(t)) + ajoelhado("mulher2", 330, 1290, 2.5, t, { cara: "reza", olhar: 0.6 }), { tr: "funde", som: [[0.2, "coro"]] }),
  K(6, "Diante dela, reze uma Ave-Maria.", nave(ALVO), (t) => clarao(720, 900, 480, 0.9) + g(730, 1200, 1.9, imagemDela(t)) + P("mulher2", 290, 1270, 2.5, t, { cara: "feliz", olhar: 0.6, cima: 0.4, pose: "ora" }), { tr: "desliza" }),
  { f: 7, ...fecho((t, d) => ceuLuz("ouro", 700, 900)([540, 820, 1.06], t) + mariaDe(540, 1430, 3, t, { cara: "feliz", pose: "ora" }), "O mês de Maria, dia a dia, no app."), t: "Maria, Mãe de Jesus, levai-nos a adorar a Deus!" },
];
