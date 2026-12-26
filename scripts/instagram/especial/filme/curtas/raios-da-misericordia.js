// inclui: pecas-abril.js
const TITULO = "Os dois raios de Jesus";

const planos = [
  { f: 0, t: "O que são estes dois raios?", limpo: 1, som: [[0.2, "coro"]], d: abertura("Os dois raios", "de Jesus", (t, d) => {
    const c = zu(t, d, 1, 1.07, 540, 960);
    return casaDe(0)([c[0], c[1] - 160, c[2]], t) + cam(c, g(650, 1170, 1.2, quadroDaMisericordia(t)) + P("menina", 190, 1620, 2.9, t, { cara: "surpresa", olhar: 0.7, cima: 0.7, pose: "aponta", k: 3 }));
  }, AB) },
  K(1, "Um é claro. O outro é vermelho.", ceuLuz("ouro", 700, 900), (t) => misericordioso(540, 1240, 2.9, t, { claro: ease(t / 0.6), vermelho: ease((t - 1.1) / 0.6) }), { z: [1, 1.14, 540, 840], tr: "luz", som: [[0.1, "coro"]] }),
  K(2, "Santa Faustina, uma irmã da Polônia,", casaDe(1), (t) => clarao(540, 700, 600, 0.6) + faustina(540, 1250, 2.9, t, { olhar: 0.3, pose: "peito" }) + g(880, 800, 1, naParede(0, 0, 0.7, t)), { tr: "desliza" }),
  K(2, "contou que viu Jesus assim,", casaDe(1), (t) => faustina(262, 1250, 2.2, t, { cara: "reza", olhar: 0.6, cima: 0.4, pose: "ora" }) + misericordioso(770, 1200, 2.2, t), { tr: "funde", som: [[0.2, "coro"]] }),
  K(2, "e que ele mesmo explicou:", casaDe(1), (t) => misericordioso(540, 1240, 3, t, { olhar: -0.2 }), { z: [1.05, 1.22, 540, 760], tr: "funde" }),
  K(2, "são o sangue e a água.", ceuLuz("ouro", 760, 800), (t) => g(310, 780, 7.4 * pop(t, 0.9, 0.4), `<path d="M0 -20 Q16 4 0 12 Q-16 4 0 -20Z" fill="${RAIO_CLARO}" stroke="#8fc6e2" stroke-width="2.4"/>`) + g(770, 780, 7.4 * pop(t, 0.15, 0.4), `<path d="M0 -20 Q16 4 0 12 Q-16 4 0 -20Z" fill="${RAIO_VERMELHO}" stroke="#fff" stroke-width="2.4"/>`) + g(310, 1000, 1, txt(0, 0, 110 * pop(t, 1, 0.4), "água")) + g(770, 1000, 1, txt(0, 0, 110 * pop(t, 0.25, 0.4), "sangue")), { tr: "funde" }),
  K(3, "Isso está no Evangelho.", casaDe(0), (t) => clarao(540, 800, 520, 0.8) + g(540, 850, 1.35, livro(1, t, { cruz: 1 })) + P("menino2", 880, 1290, 2.3, t, { dir: -1, cara: "feliz", olhar: 0.6, cima: 0.5, pose: "peito" }), { tr: "desliza" }),
  K(3, "Na cruz, depois que Jesus morreu,", (c, t) => cam(c, ceu("tarde"), 0.08) + clarao(540, 620, 700, 0.6), (t) => monte(1140, 24, 1, "#7a4a58") + g(540, 1190, 1.45, cristoNaCruz(1, t)) + P("maria", 200, 1250, 1.8, t, { cara: "triste", olhar: 0.5, cima: 0.7, pose: "ora" }) + P("evangelista", 890, 1250, 1.8, t, { dir: -1, cara: "triste", olhar: 0.5, cima: 0.7, roupa: JOVEM16 }), { z: [1, 1.13, 540, 700], tr: "funde", som: [[0.1, "vento"]] }),
  K(3, "“imediatamente saiu sangue e água” do seu lado.", (c, t) => cam(c, ceu("tarde"), 0.08) + clarao(540, 700, 900, 0.8), (t) => monte(1140, 24, 1, "#7a4a58") + g(540, 1190, 1.45, cristoNaCruz(1, t)) + op(ease(t / 0.7), raioDe(540, 926, 2.1, -1, RAIO_CLARO, t) + raioDe(540, 926, 2.1, 1, RAIO_VERMELHO, t)), { z: [1.06, 1.26, 540, 760], tr: "funde", som: [[0.2, "coro"]] }),
  K(4, "O raio claro lembra a água do Batismo.", nave(ALVO), (t) => batiza(t), { tr: "luz", som: [[0.2, "agua"]] }),
  K(5, "O vermelho lembra a Eucaristia,", nave(ALVO, { semAltar: 0 }), (t) => eleva(t), { tr: "funde", som: [[0.2, "coro"]] }),
  K(5, "a vida que ele deu por nós.", ceuLuz("ouro", 700, 900), (t) => g(540, 1230, 1.5, crucifixo(1, t, {})) + povo(t, [["mulher2", 180, 2], ["idoso", 900, 2]], () => ({ cara: "reza", pose: "ora", olhar: 0.4 }), 1250), { z: [1, 1.13, 540, 720], tr: "funde" }),
  K(6, "Os dois saem do mesmo lugar:", ceuLuz("ouro", 760, 900), (t) => misericordioso(540, 1240, 3, t), { z: [1, 1.14, 540, 860], tr: "funde" }),
  K(6, "o coração de Jesus.", ceuLuz("ouro", 760, 900), (t) => clarao(540, 760, 560, 0.9) + coracao(540, 760, 4.2, t) + raios(540, 760, 700, t, 22, 0.4) + povo(t, [["menina", 210, 2.3], ["menino", 870, 2.3]], () => ({ cara: "riso", olhar: 0.5, cima: 0.7, pose: "peito" })), { tr: "luz", som: [[0.1, "coro"]] }),
  K(7, "Hoje é o Domingo da Misericórdia.", praca("dia", 820, 0.85), (t) => `<g transform="translate(${n1(t * 40)} 0)">` + povo(t, [["homem", 90, 2.1], ["mulher", 320, 2.1], ["menina2", 520, 2.4]], () => ({ dir: 1, anda: "anda", cara: "riso", olhar: 0.6, pose: "maos" })) + `</g>`, { tr: "desliza", som: [[0.2, "passos"], [0.9, "passos"]] }),
  K(7, "Pare diante dele e diga com calma:", casaDe(0), (t) => g(700, 720, 1.05, quadroDaMisericordia(t)) + P("menino", 230, 1290, 2.9, t, { cara: "reza", olhar: 0.6, cima: 0.6, pose: "ora" }), { tr: "funde" }),
  { f: 8, ...fecho((t, d) => ceuLuz("ouro", 700, 900)([540, 820, 1.06], t) + misericordioso(540, 1400, 3, t), "O Terço da Misericórdia no app."), t: "Jesus, eu confio em vós!" },
];
