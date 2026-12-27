// inclui: pecas-junho-1.js
const TITULO = "Por que dobramos o joelho?";
const dobra = (t, ini, dur = 0.8) => ease((t - ini) / dur);
const sacrarioAoLado = (t, x = 850, y = 1060, s = 0.95) => g(x, y, s, sacrarioFechado(t));
const planos = [
  { f: 0, t: "Por que a gente dobra o joelho na igreja?", limpo: 1, som: [[0.9, "passos"]], d: abertura("Por que dobramos", "o joelho?", (t, d) => {
    const c = zu(t, d, 1, 1.07, 540, 960);
    return nave(VERDE)([c[0], c[1] - 160, c[2]], t) + cam(c, umJoelho("homem2", 370, 1560, 2.5, t, dobra(t, 0.5), { cara: "feliz", olhar: 0.4, pose: "peito" }) + umJoelho("menina", 830, 1600, 2.8, t, dobra(t, 0.9), { cara: "feliz", olhar: 0.3, pose: "peito" }));
  }, AB) },
  K(1, "Na igreja, procure uma luzinha acesa.", nave(VERDE), (t) => luzinha(690, 560, t, 1.5) + P("menino", 300, 1290, 3.1, t, { cara: [[0, "feliz"], [1.2, "surpresa"]], olhar: [[0, -0.6, 0], [1, -0.6, 0], [1.5, 0.6, 0]], cima: 0.6, pose: [[0, "procura"], [1.3, "aponta"]] }), { z: [1, 1.12, 560, 800], tr: "funde", som: [[0.2, "passos"]] }),
  K(1, "Ela diz: Jesus está no sacrário!", nave(VERDE), (t) => luzinha(860, 520, t, 1.1) + clarao(500, 860, 520, 0.8) + g(480, 1070, 1.45, sacrarioFechado(t)), { z: [1, 1.2, 500, 860], tr: "desliza", som: [[0.3, "coro"]] }),
  K(2, "No começo, a Igreja guardava a Eucaristia", nave(ALVO), (t) => { const x = lerp(200, 330, ease(t / 2.2)); return g(790, 1070, 1.15, sacrarioFechado(t)) + casula(ALVO, x, 1240, 2.5, t, { anda: t < 2 ? "anda" : 0, cara: "reza", olhar: 0.4, pose: "carrega", mao: g(20, 34, 0.75, calice) }); }, { z: [1, 1.12, 540, 840], tr: "funde", som: [[0.2, "passos"]] }),
  K(2, "para levar aos doentes.", quartoClaro(), (t) => noLeito("idoso", 730, 1080, 2.1, t, { cara: "riso", olhar: -0.4, pose: "maos" }) + padreDaUncao(270, 1230, 2.5, t, { olhar: 0.5, pose: "oferece", mao: hostia(20) }), { z: [1, 1.12, 540, 840], tr: "desliza", som: [[0.3, "coro"]] }),
  K(3, "E, rezando em silêncio, foi entendendo melhor:", nave(ALVO), (t) => sacrarioAoLado(t, 760) + ajoelhado("mulher", 300, 1235, 2.5, t, { olhar: 0.4, cima: 0.3 }), { z: [1, 1.12, 520, 860], tr: "funde" }),
  K(3, "é ele mesmo ali, vivo, com a gente!", nave(ALVO), (t) => op(0.95, g(300, 1090, 0.85, sacrarioFechado(t))) + clarao(700, 760, 620 * ease(t / 0.8), 0.9) + op(ease((t - 0.1) / 0.7), P("jesus", 700, 1240, 2.8, t, { cara: "riso", pose: "abre", dir: -1 })), { z: [1, 1.12, 580, 820], tr: "luz", som: [[0, "coro"]] }),
  K(4, "Por isso, ao passar diante dele,", nave(VERDE), (t) => sacrarioAoLado(t, 800, 1050, 0.95) + `<g transform="translate(${n1(t * 80)} 0)">` + P("mulher2", 200, 1240, 2.5, t, { anda: "anda", cara: "feliz", olhar: 0.6 }) + `</g>`, { z: [1, 1.06, 520, 860], tr: "desliza", som: [[0.1, "passos"], [0.7, "passos"], [1.3, "passos"]] }),
  K(4, "o joelho direito vai até o chão.", nave(VERDE), (t) => umJoelho("mulher2", 500, 1190, 3.3, t, dobra(t, 0.3, 0.9), { cara: [[0, "feliz"], [1.2, "reza"]], olhar: 0.4, pose: "peito" }), { z: [1, 1.12, 520, 900], tr: "funde", som: [[1, "passos"]] }),
  K(5, "É o corpo que diz: eu vos adoro!", nave(VERDE), (t) => sacrarioAoLado(t, 830) + umJoelho("mulher2", 330, 1220, 2.6, t, 1, { cara: "reza", olhar: 0.4, cima: 0.3, pose: "ora" }) + coracao(590, 620, 1.7 + 0.2 * S(t * 5), t), { z: [1, 1.12, 540, 880], tr: "luz", som: [[0.1, "coro"]] }),
  K(5, "Assim a gente adora só a Deus.", ceuLuz("ouro", 480, 900), (t) => lampadaDoPai(540, 330, t, 1) + umJoelho("homem", 270, 1220, 2.2, t, 1, { cara: "reza", cima: 0.4, pose: "ora" }) + umJoelho("menino2", 690, 1240, 2.6, t, 1, { cara: "reza", cima: 0.4, pose: "ora" }), { z: [1, 1.12, 540, 820], tr: "funde" }),
  K(6, "Nada de correria nem de meio pulinho!", nave(VERDE), (t) => `<g transform="translate(${n1(-60 + t * 210)} ${n1(-Math.abs(S(t * 7)) * 46)})">` + P("menino", 250, 1290, 2.8, t, { anda: "corre", cara: "riso", olhar: 0.5 }) + `</g>`, { z: [1, 1.05, 540, 880], tr: "corte", som: [[0.1, "passos"], [0.5, "passos"], [0.9, "passos"], [1.3, "risada"]] }),
  K(6, "Quem não consegue se inclina com amor.", nave(VERDE), (t) => { const u = dobra(t, 0.8, 0.9); return sacrarioAoLado(t, 840, 1060, 0.9) + P("idoso", 350, 1240, 2.6, t, { cara: [[0, "feliz"], [1, "reza"]], olhar: 0.4, cima: -0.8 * u, inclina: 8 * u, tomba: 13 * u, pose: "peito" }); }, { z: [1, 1.12, 520, 860], tr: "desliza" }),
  K(7, "No domingo, dobre devagar e diga baixinho:", nave(VERDE), (t) => umJoelho("menina2", 540, 1230, 3.9, t, dobra(t, 0.4, 1), { cara: "feliz", olhar: 0.4, cima: 0.3, pose: "peito" }), { z: [1, 1.1, 540, 900], tr: "funde" }),
  { f: 7, ...fecho((t, d) => nave(ALVO)([540, 820, 1.06], t) + luzinha(860, 520, t, 1.1) + g(500, 1150, 1.5, sacrarioFechado(t)), "Missas perto de você no app."), t: "“Senhor meu e Deus meu!”" },
];
