// inclui: pecas-maio-2.js
const TITULO = "O ponto mais alto do terço";
const planos = [
  { f: 0, t: "Qual é o ponto mais alto do terço?", limpo: 1, som: [[0.2, "coro"]], d: abertura("O ponto mais", "alto do terço", (t, d) => {
    const c = zu(t, d, 1, 1.07, 540, 960);
    return montanha("ouro")([c[0], c[1] - 260, c[2]], t) + cam(c, g(0, 330, 1, subida(t, Math.floor(t * 5))) + clarao(540, 860, 260, 0.9) + P("menino2", 210, 1700, 2.6, t, { cara: "surpresa", olhar: 0.5, cima: 0.8, pose: "aponta" }) + P("menina", 870, 1700, 2.6, t, { dir: -1, cara: "riso", olhar: 0.5, cima: 0.8, pose: "maos" }));
  }, MM) },
  K(1, "Depois de dez Ave-Marias, ele chega:", casaDe(0), (t) => contas(t, 11, Math.min(10, Math.floor(t * 4.6)), 330) + comTerco("mulher", 340, 1260, 2.5, t, { cara: "reza", olhar: 0.2 }) + comTerco("menino", 740, 1300, 2.7, t, { dir: -1, cara: "reza" }), { tr: "funde" }),
  K(1, "o Glória ao Pai!", ceuLuz("ouro", 700, 900), (t) => povo(t, [["idosa", 230, 1.8], ["menino2", 440, 2.1], ["menina", 640, 2.1], ["homem", 850, 1.8]], () => ({ cara: "riso", fala: 1, cima: 0.7, pose: "alegria" }), 1250), { z: [1, 1.05, 540, 900], tr: "luz", som: [[0.1, "coro"]] }),
  K(1, "Muita gente passa correndo por ele.", campo("dia"), (t) => P("homem", lerp(280, 660, t / 2.6), 1265, 2.7, t, { cara: "riso", anda: "corre", olhar: 0.6, roupa: { pele: 0, cabelo: "#7a4a26" } }), { tr: "desliza", som: [[0.1, "passos"]] }),
  K(1, "São João Paulo Segundo explicou:", pracaSaoPedro("dia"), (t) => jp2(540, 1255, 2.9, t, { fala: 1, pose: "abre" }), { tr: "desliza" }),
  K(1, "é ali que a gente chega ao alto!", montanha("ouro"), (t) => subida(t, 10) + clarao(545, 480, 330, 1) + raios(545, 480, 420, t, 24, 0.6) + `<circle cx="545" cy="480" r="46" fill="#fffdf0"/>`, { tr: "sobe", som: [[0.1, "coro"]] }),
  K(2, "Com Maria, a gente olhou para Jesus.", campo("ouro"), (t) => mariaDe(260, 1260, 2.4, t, { olhar: 0.6, pose: "maos" }) + P("menina2", 500, 1295, 2.3, t, { cara: "feliz", olhar: 0.6, cima: 0.6, pose: "ora" }) + P("jesus", 800, 1250, 2.5, t, { dir: -1, cara: "feliz", olhar: 0.4, pose: "maos" }), { ...LARGO, tr: "funde" }),
  K(2, "Ele nos leva ao Pai, no Espírito Santo.", ceuLuz("ouro", 500, 900), (t) => trindade(t, { y: 1220, s: 2.4 }), { tr: "luz", som: [[0.1, "coro"]] }),
  K(2, "Chegando lá em cima, só dá para louvar!", montanha("ouro"), (t) => clarao(540, 420, 420, 1) + raios(540, 420, 620, t, 26, 0.5) + povo(t, [["mulher2", 240, 1.9], ["menino", 540, 2.3], ["homem2", 840, 1.9]], () => ({ cara: "riso", cima: 0.8, pose: "alegria" }), 1250), { ...LARGO, tr: "desliza" }),
  K(3, "E hoje é o domingo da Santíssima Trindade:", nave(ALVO), (t) => casula(ALVO, 540, 1260, 2.8, t, { cara: "feliz", fala: 1, cima: 0.2, pose: "abre" }), { tr: "desliza" }),
  K(3, "três Pessoas, e um só Deus.", ceuLuz("ouro", 560, 900), (t) => trindade(t, { y: 1220, s: 2.4, jesus: { pose: "abre" } }), { z: [1.02, 1.14], tr: "luz", som: [[0.1, "coro"]] }),
  K(4, "Então, no Glória, sem pressa!", casaDe(0), (t) => comTerco("idosa", 330, 1260, 2.6, t, { cara: "feliz", fala: 1, olhar: 0.4 }) + P("menino2", 740, 1300, 2.9, t, { dir: -1, cara: "riso", olhar: 0.5, cima: 0.3, pose: "ora" }), { tr: "desliza" }),
  K(4, "Dá para abaixar a cabeça, com respeito,", casaDe(1), (t) => clarao(540, 820, 460, 0.6) + ["mulher", "menino"].map((p, i) => P(p, i ? 740 : 340, i ? 1300 : 1260, i ? 2.8 : 2.6, t, { dir: i ? -1 : 1, cara: "reza", pose: "ora", cima: lerp(0.3, -0.9, ease((t - 0.5) / 0.7)), inclina: lerp(0, 9, ease((t - 0.5) / 0.7)) })).join(""), { tr: "funde" }),
  K(4, "ou até cantar, todo mundo junto!", casaDe(0), (t) => povo(t, [["homem2", 200, 1.9], ["menina2", 430, 2.3], ["mulher2", 660, 1.9], ["menino", 880, 2.3]], (i) => ({ cara: "riso", fala: 1, cima: 0.5, olhar: S(t * 4 + i) * 0.3, pose: "maos" })) + vezes(4, (i) => { const u = (t * 0.4 + i / 4) % 1; return g(200 + i * 230, 620 - u * 200, 1.2, `<g opacity="${(S(u * PI) * 0.95).toFixed(2)}"><ellipse cx="-14" cy="30" rx="19" ry="14" fill="#fff6d8" stroke="#b5822a" stroke-width="5"/><path d="M3 26 V-42 Q30 -34 34 -8" stroke="#b5822a" stroke-width="8" fill="none" stroke-linecap="round"/></g>`); }), { ...LARGO, tr: "desliza", som: [[0.1, "coro"]] }),
  K(5, "Hoje, reze um Glória bem devagar.", campo("tarde"), (t) => comTerco("menina", 540, 1300, 3.4, t, { cara: "reza", cima: 0.3 }), { tr: "funde" }),
  { f: 6, ...fecho((t, d) => ceuLuz("ouro", 560, 900)([540, 820, 1.04], t) + trindade(t, { luz: 260, pomba: 420, y: 1430, s: 2.7 }), "O terço, passo a passo, no app."), t: "Trindade Santa, nós vos louvamos!" },
];
