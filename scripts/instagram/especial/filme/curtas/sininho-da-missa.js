// inclui: pecas-abril-2.js
const TITULO = "O sininho da Missa";
const ACOLITO = (x, y, s, t, o = {}) => P("menino", x, y, s, t, { ...o, roupa: { tunica: "#fffdf8", manto: "#fffdf8", faixa: "#d9c9a8" } });
const planos = [
  { f: 0, t: "Por que toca um sininho na Missa?", limpo: 1, som: [[0.2, "coro"]], d: abertura("O sininho", "da Missa", (t, d) => {
    const c = zu(t, d, 1, 1.07, 540, 960);
    return nave(ALVO)([c[0], c[1] - 160, c[2]], t) + cam(c, g(720, 1130, 2.6, sineta(t)) + ACOLITO(300, 1610, 2.7, t, { cara: "feliz", olhar: 0.6, cima: 0.1, pose: "peito" }));
  }, AB) },
  K(1, "Ele toca na hora mais santa da Missa.", nave(ALVO, { semAltar: 0 }), (t) => noAltar(t, { cara: "reza", pose: "abre" }) + clarao(540, 940, 380, 0.8), { tr: "luz", som: [[0.1, "coro"]] }),
  K(1, "É como se dissesse: preste atenção!", nave(ALVO), (t) => g(345, 700, 1.9, sineta(t)) + P("menino2", 760, 1300, 3.1, t, { dir: -1, cara: "surpresa", olhar: 0.6, cima: 0.4, pose: "peito" }), { tr: "desliza" }),
  K(2, "O padre estende as mãos sobre o pão e o vinho", nave(ALVO, { semAltar: 0 }), (t) => casula(ALVO, 540, 1130, 2, t, { cara: "reza", cima: -0.3, pose: "maos" }) + mesaDoAltar + g(620, 994, 1, calice) + `<ellipse cx="460" cy="988" rx="62" ry="13" fill="${OURO}"/>` + clarao(540, 960, 330, 0.6), { z: [1, 1.14, 540, 860], tr: "funde" }),
  K(2, "e pede ao Pai o Espírito Santo.", nave(ALVO, { semAltar: 0 }), (t) => feixe(540, 100, 540, 1000, 40, 300, 0.7) + g(540, 370 + S(t * 2) * 10, 1, espirito(t, 1.15)) + casula(ALVO, 540, 1130, 1.8, t, { cara: "reza", cima: 0.3, pose: "abre" }) + mesaDoAltar, { z: [1, 1.05, 540, 740], tr: "luz", som: [[0.1, "coro"]] }),
  K(3, "Ele repete o que Jesus disse na última Ceia:", (c, t) => cenaculo(c, t, { noite: 1 }), (t) => clarao(540, 820, 520, 0.8) + P("jesus", 540, 1240, 2.6, t, { cara: "feliz", fala: 1, pose: "maos" }) + g(540, 930, 1.3, pao(1)) + apostolo(0, 185, 1250, 1.8, t, { cara: "feliz", olhar: 0.6, cima: 0.2, pose: "ora" }) + apostolo(3, 895, 1250, 1.9, t, { dir: -1, cara: "feliz", olhar: 0.6, cima: 0.2, pose: "ora" }), { tr: "funde" }),
  K(3, "“Isto é o meu corpo,", nave(ALVO, { semAltar: 0 }), (t) => clarao(540, 800, 420, 0.8) + casula(ALVO, 540, 1130, 2, t, { cara: "reza", cima: -0.2, fala: 1, pose: "maos" }) + mesaDoAltar + g(540, 900, 1, hostia(30)), { z: [1, 1.18, 540, 840], tr: "luz", som: [[0.1, "coro"]] }),
  K(3, "que será entregue por vós.”", ceuLuz("ouro", 700, 900), (t) => raios(540, 720, 1300, t * 2, 22, 0.4) + g(540, 1230, 1.25, crucifixo(1, t, {})), { z: [1, 1.25, 540, 800], tr: "funde" }),
  K(4, "O pão se torna o Corpo de Jesus.", nave(ALVO, { semAltar: 0 }), (t) => eleva(t), { tr: "luz", som: [[0, "coro"]] }),
  K(4, "É ele mesmo, e está vivo!", ceuLuz("ouro", 700, 900), (t) => vivo(540, 1240, 2.6, t), { tr: "luz", som: [[0.1, "coro"]] }),
  K(5, "O padre mostra a hóstia, e ele toca.", nave(ALVO, { semAltar: 0 }), (t) => eleva(t) + ACOLITO(200, 1250, 2, t, { cara: "reza", pose: "maos", mao: sineta(t, 1, 0.62) }), { z: [1, 1.1, 540, 760], tr: "funde", som: [[0.1, "coro"]] }),
  K(5, "Depois mostra o cálice, e ele toca de novo.", nave(ALVO, { semAltar: 0 }), (t) => clarao(540, 480, 440, 0.95) + raios(540, 480, 620, t, 22, 0.4) + noAltar(t, { cara: "reza", cima: 0.6, pose: "ergue" }) + g(540, 520, 1.5, calice) + ACOLITO(200, 1250, 2, t, { cara: "reza", pose: "maos", mao: sineta(t, 1, 0.62) }), { z: [1, 1.1, 540, 760], tr: "funde" }),
  K(6, "Em algumas igrejas, ele não toca.", praca("dia", 540, 1), (t) => povo(t, [["menina", 280, 2.7], ["padre", 760, 2.2]], (i) => ({ cara: "riso", olhar: 0.6, cima: i ? -0.2 : 0.4, pose: "peito" })), { tr: "desliza", som: [[0.1, "passaros"]] }),
  K(6, "Tudo bem: Jesus vem do mesmo jeito!", campo("ouro"), (t) => P("jesus", 540, 1240, 2.7, t, { cara: "feliz", pose: "abre" }), { tr: "luz", som: [[0.1, "coro"]] }),
  K(7, "Quando o sininho tocar, olhe para Jesus", nave(ALVO, { semAltar: 0 }), (t) => eleva(t) + P("menina2", 195, 1290, 2.2, t, { cara: "feliz", olhar: 0.6, cima: 0.9, pose: "ora" }), { tr: "sobe" }),
  K(7, "e diga baixinho, como São Tomé:", nave(ALVO), (t) => P("menina2", 540, 1300, 3.6, t, { cara: "reza", cima: 0.2, fala: 1, pose: "ora" }), { tr: "funde" }),
  { f: 8, ...fecho((t, d) => ceuLuz("ouro", 700, 900)([540, 820, 1.06], t) + vivo(540, 1420, 2.6, t), "O Evangelho da Missa no app."), t: "“Meu Senhor e meu Deus!”" },
];
