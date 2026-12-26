// inclui: pecas-maio-1.js
const TITULO = "Deus tem mãe?";
const planos = [
  { f: 0, t: "Deus tem mãe? Como assim?", limpo: 1, som: [[0.2, "coro"]], d: abertura("Deus tem mãe?", "Como assim?", (t, d) => {
    const c = zu(t, d, 1, 1.07, 540, 960);
    return ceuLuz("ouro", 900, 900)([c[0], c[1] - 160, c[2]], t) + cam(c, comBebe(540, 1660, 2.75, t, { cara: "feliz" }) + P("menino", 170, 1670, 2.2, t, { cara: "surpresa", olhar: 0.6, cima: 0.6, pose: "peito" }));
  }, MM) },
  K(1, "Deus existe desde sempre.", (c, t) => cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 110, 1200), 0.12), (t) => lampadaDoPai(540, 700, t, 1) + raios(540, 700, 900, t, 26, 0.5), { z: [1, 1.25, 540, 720], tr: "luz", som: [[0.1, "coro"]] }),
  K(1, "Foi ele quem criou Maria!", campo("dia"), (t) => lampadaDoPai(540, 210, t, 0.9) + mariaDe(540, 1250, 2.8, t, { cara: "riso", cima: 0.7, pose: "abre" }), { tr: "funde", som: [[0.2, "passaros"]] }),
  K(2, "Mas o Filho de Deus quis nascer", estabulo, (t) => clarao(540, 960, 560, 0.9) + mariaDe(250, 1220, 2.2, t, { cara: "feliz", olhar: 0.6, cima: -0.5, pose: "ora" }) + joseDe(840, 1220, 2.2, t, { dir: -1, olhar: 0.6, cima: -0.5, pose: "ora" }) + g(540, 1150, 1.5, cocho(t)), { tr: "funde", som: [[0.2, "coro"]] }),
  K(2, "e escolheu uma mãe.", estabulo, (t) => raios(540, 900, 620, t, 20, 0.35) + comBebe(540, 1280, 2.9, t, { cara: "riso" }), { z: [1, 1.14, 540, 860], tr: "luz" }),
  K(3, "O bebê dela não é metade Deus:", ceuLuz("ouro", 800, 900), (t) => clarao(540, 800, 620, 1) + raios(540, 800, 900, t * 2, 18, 0.5) + g(540, 840 + S(t * 2.2) * 22, 3.6, nenem(t, { santo: 1, acordado: 1 })), { z: [1, 1.34, 540, 820], tr: "funde" }),
  K(3, "é Deus de verdade e homem de verdade.", ceuLuz("ouro", 700, 900), (t) => vivo(540, 1250, 2.8, t, { pose: "abre" }), { tr: "luz", som: [[0.1, "coro"]] }),
  K(4, "E a mãe é mãe da pessoa inteira.", casaDe(0), (t) => clarao(540, 880, 460, 0.7) + P("mulher2", 540, 1270, 2.8, t, { cara: "riso", cima: -0.4, pose: "colo", colo: { acordado: 1 } }), { tr: "desliza" }),
  K(4, "Então Maria é a Mãe de Deus!", ceuLuz("ouro", 700, 1000), (t) => comBebe(540, 1260, 2.9, t, { cara: "riso" }) + junto("maria", 540, 1260, 2.9, t, { k: 2.3 }, g(0, -276, 0.86 * pop(t, 0.3, 0.5), coroaDela())) + faiscas(540, 700, t, 0.4, 24, 480), { tr: "luz", som: [[0.1, "coro"]] }),
  K(5, "Deus não começou nela.", (c, t) => cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 90, 1200), 0.12), (t) => lampadaDoPai(540, 330, t, 0.9) + maezinha(540, 1270, 2.7, t, { cara: "feliz", cima: 0.6, pose: "peito" }), { tr: "funde" }),
  K(5, "Foi nela que ele se fez homem.", casaDe(0), (t) => maezinha(540, 1290, 3, t, { cara: "feliz", cima: -0.5, pose: "peito" }) + raios(558, 1014, 230, t, 20, 0.45), { z: [1, 1.18, 550, 920], tr: "luz", som: [[0.1, "coro"]] }),
  K(6, "Isabel já dizia: “a mãe do meu Senhor”!", casaDeIsabel("ouro"), (t) => maezinha(310, 1270, 2.5, t, { cara: "feliz", olhar: 0.5, pose: "peito" }) + isabel(760, 1270, 2.5, t, { dir: -1, cara: "riso", fala: 1, olhar: 0.5, pose: "maos" }), { tr: "desliza" }),
  K(6, "Em quatrocentos e trinta e um, em Éfeso,", cenaculo, (t) => bispos(t, [[0, 150, 1210, 1.8], [1, 410, 1230, 1.9], [2, 670, 1230, 1.9], [3, 930, 1210, 1.8]], (k) => ({ olhar: k < 2 ? 0.5 : -0.5, fala: k === 1 ? 1 : 0, pose: k === 1 ? "prega" : "maos" })), { tr: "funde" }),
  K(6, "a Igreja disse isso a uma só voz.", ceuLuz("ouro", 620, 900), (t) => comBebe(540, 830, 2, t, { cara: "feliz" }) + nuvens(540, 830, 0.8) + bispos(t, [[0, 130, 1290, 1.45], [2, 390, 1310, 1.45], [3, 690, 1310, 1.45], [1, 950, 1290, 1.45]], () => ({ cara: "riso", cima: 0.6, pose: "ergue" })), { tr: "luz", som: [[0.1, "coro"]] }),
  K(7, "Hoje, na Ave-Maria, pare nesta parte:", casaDe(1), (t) => clarao(740, 780, 480, 0.8) + cantinho(750, 1230, 1.3, t) + P("menino2", 280, 1300, 2.9, t, { cara: "feliz", olhar: 0.5, cima: 0.3, pose: "ora" }), { tr: "funde" }),
  { f: 8, ...fecho((t, d) => ceuLuz("ouro", 700, 900)([540, 820, 1.06], t) + comBebe(540, 1430, 3, t, { cara: "feliz" }), "O mês de Maria, dia a dia, no app."), t: "Santa Maria, Mãe de Deus, rogai por nós!" },
];
