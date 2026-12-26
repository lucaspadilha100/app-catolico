// inclui: pecas-abril.js
const TITULO = "O amém da Comunhão";
const AGOSTINHO = (x, y, s, t, o = {}) => bispo(x, y, s, t, { ...o, roupa: { pele: 2, cabelo: "#3a2a20", barba: 1, aureola: 1 } });
const planos = [
  { f: 0, t: "O que você diz na hora de comungar?", limpo: 1, som: [[0.2, "coro"]], d: abertura("O amém", "da Comunhão", (t, d) => {
    const c = zu(t, d, 1, 1.07, 540, 960);
    return nave(ALVO)([c[0], c[1] - 160, c[2]], t) + cam(c, casula(ALVO, 320, 1590, 2.4, t, COMUNHAO) + P("mulher2", 810, 1590, 2.3, t, { dir: -1, cara: "feliz", olhar: 0.5, pose: "ora" }));
  }, AB) },
  K(1, "O padre diz: “O Corpo de Cristo.”", nave(ALVO), (t) => casula(ALVO, 540, 1250, 2.8, t, { cara: "feliz", olhar: 0.2, fala: 1, pose: "maos" }) + g(540, 940, 1.5, hostia(30)), { z: [1, 1.16, 540, 860], tr: "funde", som: [[0.2, "coro"]] }),
  K(1, "E nós respondemos uma palavra só:", nave(ALVO), (t) => P("mulher2", 540, 1250, 2.8, t, { cara: "feliz", cima: 0.2, pose: "ora" }), { tr: "funde" }),
  K(1, "“Amém.”", ceuLuz("ouro", 760, 900), (t) => clarao(540, 760, 600, 0.9) + g(540, 760, pop(t, 0, 0.4), txt(0, 0, 230, "Amém", "#7a3a12")), { z: [1, 1.2, 540, 760], tr: "luz", som: [[0, "coro"]] }),
  K(2, "É uma palavra firme, que quer dizer:", campo("dia"), (t) => g(540, 1210, 1.5, `<path d="M-300 0 Q-320 -210 -150 -260 Q0 -340 170 -250 Q330 -180 300 0Z" fill="#9a938c"/><path d="M60 -286 Q330 -200 300 0 H120 Q210 -150 60 -286Z" fill="#000" opacity=".1"/><path d="M-170 -170 q60 -50 130 -20 M30 -110 q50 -40 120 -10" stroke="#7a736e" stroke-width="12" fill="none" stroke-linecap="round"/>`) + P("homem2", 540, 850, 1.75, t, { cara: "feliz", cima: 0.2, pose: "peito" }), { tr: "sobe" }),
  K(2, "sim, eu creio!", nave(ALVO), (t) => clarao(540, 760, 520, 0.7) + P("homem", 540, 1250, 2.9, t, { cara: "feliz", fala: 1, cima: 0.3, pose: "peito" }), { z: [1.02, 1.2, 540, 800], tr: "luz" }),
  K(2, "É Jesus, vivo, que eu recebo.", ceuLuz("ouro", 760, 900), (t) => vivo(540, 1245, 2.8, t), { tr: "funde", som: [[0, "coro"]] }),
  K(3, "Santo Agostinho ensinava mais uma coisa:", (c, t) => cenaculo(c, t, {}), (t) => clarao(540, 760, 560, 0.7) + AGOSTINHO(540, 1250, 2.4, t, { fala: 1, pose: "abre" }), { tr: "desliza" }),
  K(3, "quem comunga faz parte do Corpo de Cristo.", ceuLuz("ouro", 700, 900), (t) => P("jesus", 540, 1200, 2.5, t, { cara: "feliz", pose: "abre" }) + povo(t, [["menina", 130, 2.1], ["idoso", 320, 1.7], ["mulher", 760, 1.7], ["menino2", 950, 2.1]], () => ({ cara: "feliz", olhar: 0.5, cima: 0.4, pose: "peito" }), 1290), { tr: "luz", som: [[0.1, "coro"]] }),
  K(4, "Então, o amém continua fora da igreja:", praca("dia", 540, 0.95), (t) => povo(t, [["mulher2", 230, 2.2], ["menino", 860, 2.7]], () => ({ cara: "riso", olhar: 0.4, pose: "peito" })), { tr: "desliza", som: [[0.2, "passaros"]] }),
  K(4, "quando você perdoa,", casaDe(0), (t) => clarao(540, 900, 360, 0.7) + P("menina", 340, 1290, 2.9, t, { cara: "feliz", olhar: 0.6, pose: "abraca" }) + P("menino", 730, 1290, 2.9, t, { dir: -1, cara: "riso", olhar: 0.6, pose: "abraca" }), { tr: "funde" }),
  K(4, "divide o pão", praca("tarde", 820, 0.8), (t) => P("homem2", 310, 1250, 2.4, t, { cara: "feliz", olhar: 0.6, cima: -0.1, pose: "oferece" }) + g(570, 945, 1.3, pao(1)) + P("idosa", 790, 1250, 2.2, t, { dir: -1, cara: "feliz", olhar: 0.6, pose: "maos" }), { tr: "desliza" }),
  K(4, "e cuida de quem está doente.", casaDe(1), (t) => clarao(540, 900, 420, 0.7) + g(640, 1150, 1.45, cama(deitado("idoso", t, { cara: "feliz", olhar: -0.4, manta: "#8fb8d6" }))) + P("mulher", 230, 1250, 2.3, t, { cara: "feliz", olhar: 0.6, cima: -0.2, pose: "estende" }), { tr: "funde" }),
  K(5, "Na próxima Comunhão, sem pressa:", nave(ALVO), (t, d) => `<g transform="translate(${n1(-t * 26)} 0)">` + povo(t, [["homem", 420, 2.1], ["menina2", 660, 2.5], ["idosa", 900, 2.1]], () => ({ dir: -1, anda: "anda", cara: "reza", pose: "ora" })) + `</g>`, { tr: "desliza", som: [[0.3, "passos"], [1.2, "passos"]] }),
  K(5, "olhe, creia e diga o seu amém!", nave(ALVO), (t) => casula(ALVO, 310, 1240, 2.4, t, COMUNHAO) + P("homem", 800, 1240, 2.4, t, { dir: -1, cara: "feliz", fala: 1, olhar: 0.6, pose: "ora" }), { tr: "luz", som: [[0.1, "coro"]] }),
  { f: 6, ...fecho((t, d) => nave(ALVO, { semAltar: 0 })([540, 820, 1.06], t) + clarao(540, 900, 600, 0.8) + povo(t, [["mulher2", 300, 2.5], ["menino2", 760, 3]], () => ({ cara: "reza", pose: "ora", olhar: 0.3 }), 1430), "O Evangelho da Missa no app."), t: "Amém, Senhor. Eu creio!" },
];
