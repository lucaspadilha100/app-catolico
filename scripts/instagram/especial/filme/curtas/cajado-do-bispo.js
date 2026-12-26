// inclui: pecas-abril-2.js
const TITULO = "O cajado do bispo";

const planos = [
  { f: 0, t: "Por que o bispo usa um cajado?", limpo: 1, som: [[0.2, "coro"]], d: abertura("O cajado", "do bispo", (t, d) => {
    const c = zu(t, d, 1, 1.07, 540, 960);
    return nave(ALVO)([c[0], c[1] - 160, c[2]], t) + cam(c, bispoComBaculo(390, 1590, 1.62, t, { olhar: 0.4 }) + P("menino", 800, 1610, 2.5, t, { dir: -1, cara: "surpresa", olhar: 0.6, cima: 0.7, pose: "aponta" }));
  }, AB) },
  K(1, "O nome dele é báculo.", nave(ALVO), (t) => clarao(540, 760, 460, 0.8) + g(510, 840, 1.75, baculo, S(t * 1.6) * 3), { tr: "funde" }),
  K(1, "Não é bengala nem enfeite!", nave(ALVO), (t) => P("menina", 310, 1290, 2.9, t, { cara: "surpresa", olhar: 0.6, cima: 0.4, pose: "peito" }) + bispoComBaculo(740, 1240, 2.05, t, { dir: -1, cara: "riso", olhar: 0.5 }), { tr: "desliza" }),
  K(2, "Vem do cajado do pastor de ovelhas.", campo("dia"), (t) => P("pastor", 500, 1240, 2.5, t, { cara: "feliz", olhar: 0.3, pose: "lampada", mao: cajado }) + g(190, 1260, 1.5, ovelha(t)) + g(890, 1280, 1.5, ovelha(t, 2)) + g(330, 1330, 1.7, ovelha(t, 4)), { tr: "sobe", som: [[0.2, "passaros"]] }),
  K(2, "Com ele, o pastor guia o rebanho", campo("dia"), (t) => P("pastor", 640 + t * 26, 1230, 2.2, t, { anda: "anda", cara: "feliz", olhar: 0.3, pose: "lampada", mao: cajado }) + [130, 290, 440].map((x, i) => g(x + t * 26, 1250 + (i % 2) * 50, 1.6, ovelha(t * 1.6, i * 2))).join(""), { tr: "funde", som: [[0.2, "passos"]] }),
  K(2, "e vai buscar a ovelha perdida.", campo("tarde"), (t) => P("pastor", 420, 1240, 2.5, t, { cara: "riso", olhar: 0.6, cima: -0.3, pose: "estende" }) + g(840, 1250, 2, ovelha(t, 1)) + coracao(840, 960, 1.3, t), { tr: "desliza" }),
  K(3, "Jesus disse: “Eu sou o bom pastor.", campo("ouro"), (t) => P("jesus", 540, 1240, 2.6, t, { cara: "feliz", fala: 1, pose: "abre" }) + g(170, 1270, 1.7, ovelha(t)) + g(850, 1290, 1.5, ovelha(t, 3)), { tr: "luz", som: [[0.1, "coro"]] }),
  K(3, "O bom pastor dá a própria vida", ceuLuz("ouro", 700, 900), (t) => raios(540, 720, 1300, t * 2, 22, 0.4) + g(540, 1230, 1.25, crucifixo(1, t, {})) + g(220, 1290, 1.3, ovelha(t)) + g(830, 1290, 1.3, ovelha(t, 3)), { z: [1, 1.14, 540, 800], tr: "luz", som: [[0.1, "coro"]] }),
  K(3, "pelas suas ovelhas.”", campo("ouro"), (t) => P("jesus", 540, 1240, 2.6, t, { cara: "riso", olhar: 0.3, cima: -0.2, pose: "maos" }) + g(540, 1000, 1.15, ovelha(t)) + g(200, 1290, 1.4, ovelha(t, 2)), { tr: "funde" }),
  K(4, "Ele mandou os apóstolos cuidarem do rebanho.", campo("dia"), (t) => P("jesus", 330, 1240, 2.5, t, { cara: "feliz", olhar: 0.6, fala: 1, pose: "estende" }) + apostolo(0, 700, 1240, 2.2, t, { dir: -1, cara: "feliz", olhar: 0.6, pose: "peito" }) + apostolo(2, 905, 1230, 1.9, t, { dir: -1, cara: "feliz", olhar: 0.6, pose: "ora" }), { tr: "funde" }),
  K(4, "Os bispos continuam essa missão.", nave(ALVO), (t) => povo(t, [["mulher2", 215, 1.75], ["menina2", 850, 2.1]], () => ({ cara: "feliz", olhar: 0.5, cima: 0.4, pose: "ora" }), 1270) + bispoComBaculo(500, 1220, 2.05, t, { fala: 1 }), { tr: "desliza" }),
  K(5, "Quem vira bispo recebe três sinais:", nave(ALVO), (t) => bispoComBaculo(540, 1240, 2.1, t, { cara: "reza" }), { z: [1, 1.12, 540, 760], tr: "luz", som: [[0.1, "coro"]] }),
  K(5, "o anel, a mitra e o báculo.", nave(ALVO), (t) => clarao(540, 760, 520, 0.7) + g(190, 860, 1.25 * pop(t, 0.1), anelDeBispo()) + g(500, 740, 1.6 * pop(t, 0.7), MITRA_SO()) + g(820, 800, 1.6 * pop(t, 1.3), baculo), { z: [1, 1.08, 540, 780], tr: "sobe" }),
  K(6, "Mas o bispo não é dono das ovelhas.", campo("dia"), (t) => bispoComBaculo(400, 1240, 2.05, t, { cara: "feliz", olhar: 0.5, cima: -0.2 }) + g(760, 1260, 1.7, ovelha(t)) + g(930, 1330, 1.7, ovelha(t, 2)), { tr: "funde" }),
  K(6, "As ovelhas são de Jesus!", campo("ouro"), (t) => P("jesus", 540, 1240, 2.6, t, { cara: "feliz", olhar: 0.2, cima: -0.2, pose: "estende" }) + g(810, 1250, 1.8, ovelha(t)) + g(220, 1280, 1.8, ovelha(t, 2)) + coracao(540, 330, 1.3, t), { tr: "luz", som: [[0.1, "coro"]] }),
  K(7, "Você sabe o nome do seu bispo?", praca("dia", 540, 1), (t) => povo(t, [["mulher", 250, 2.3], ["menino", 540, 2.7], ["homem", 840, 2.3]], (i) => ({ cara: i === 1 ? "surpresa" : "feliz", olhar: i === 1 ? [[0, -0.6], [1, 0.6]] : 0.5, pose: i === 1 ? "procura" : "peito" })), { tr: "sobe" }),
  K(7, "Hoje, na Missa, reze por ele.", nave(ALVO), (t) => povo(t, [["menina2", 230, 2.3], ["idosa", 525, 2.05], ["homem2", 835, 2]], () => ({ cara: "reza", cima: 0.2, pose: "ora" })), { tr: "funde", som: [[0.2, "coro"]] }),
  { f: 8, ...fecho((t, d) => ceuLuz("ouro", 700, 900)([540, 820, 1.06], t) + P("jesus", 540, 1420, 2.8, t, { cara: "feliz", pose: "abre" }), "O Evangelho da Missa no app."), t: "Bom Pastor, guiai o nosso bispo!" },
];
