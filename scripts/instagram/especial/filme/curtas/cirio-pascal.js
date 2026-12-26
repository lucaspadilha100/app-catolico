// inclui: pecas-abril.js
const TITULO = "O que está escrito no círio?";

const planos = [
  { f: 0, t: "Já leu o que está escrito nesta vela?", limpo: 1, som: [[0.2, "coro"]], d: abertura("O que diz", "o círio?", (t, d) => {
    const c = zu(t, d, 1, 1.07, 540, 960);
    return nave(ALVO, { luz: 0 })([c[0], c[1] - 160, c[2]], t) + cam(c, g(680, 1640, 1, g(0, 0, 0.98, cirioDePerto(t))) + P("menina2", 250, 1620, 2.8, t, { cara: "surpresa", olhar: 0.7, cima: 0.6, pose: "aponta" }));
  }, AB) },
  K(1, "É o círio pascal, aceso na Páscoa.", (c, t) => capela(c, t, { cor: ALVO, semAltar: 1, luz: 0 }) + multiplica("#4a4a86", 0.75), (t) => clarao(560, 560, 700, 1) + casula(ALVO, 330, 1250, 2.4, t, { cara: "feliz", olhar: 0.5, cima: 0.4, pose: "leva" }) + cirioPascal(t, 480, 1, 1).replace(/^/, `<g transform="translate(640 1250)">`) + `</g>`, { tr: "funde", som: [[0.2, "coro"]] }),
  K(1, "Ele lembra Jesus ressuscitado, luz do mundo.", (c, t) => jardim(c, t, "ouro", { tumulo: [250, 1130, 0.8, 1], cruz: 1500 }), (t) => vivo(560, 1245, 2.6, t), { tr: "luz", som: [[0, "coro"]] }),
  K(2, "No meio, há uma cruz.", nave(ALVO), (t) => clarao(700, 760, 600, 0.8) + g(740, 1270, 1, cirioDePerto(t, { cruz: pop(t, 0.3, 0.5), letras: 0, ano: 0, graos: 0 })) + `<g transform="translate(${n1(Math.min(t, 1.4) * 90 - 90)} 0)">` + P("menino", 260, 1290, 2.7, t, { cara: "surpresa", olhar: 0.7, cima: 0.5, pose: "aponta", k: 3 }) + `</g>`, { z: [1, 1.18, 540, 820], tr: "funde", som: [[0.2, "passos"]] }),
  K(3, "Em cima e embaixo, duas letras gregas:", nave(ALVO), (t) => raios(540, 330, 1500, t * 2.5, 20, 0.5) + g(540, 1270, 1.05, cirioDePerto(t, { letras: pop(t, 0.5, 0.5), ano: 0, graos: 0 })), { z: [1, 1.22, 540, 820], tr: "corte" }),
  K(3, "Alfa e Ômega, a primeira e a última.", ceuLuz("ouro", 600, 900), (t) => g(300, 700, pop(t, 0.2, 0.5), txt(0, 0, 330, "Α", "#c23a34")) + g(780, 700, pop(t, 0.7, 0.5), txt(0, 0, 330, "Ω", "#c23a34")) + g(300, 930, pop(t, 0.4, 0.4), txt(0, 0, 84, "Alfa")) + g(780, 930, pop(t, 0.9, 0.4), txt(0, 0, 84, "Ômega")), { tr: "sobe" }),
  K(4, "Jesus diz: “Eu sou o Alfa e o Ômega,", ceuLuz("ouro", 700, 1000), (t) => vivo(540, 1245, 2.8, t, { fala: 1, cara: "feliz" }), { tr: "luz", som: [[0.1, "coro"]] }),
  K(4, "o primeiro e o último”.", (c, t) => cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 110, 1400), 0.12), (t) => clarao(540, 760, 640, 1) + raios(540, 760, 900, t, 26, 0.4) + P("jesus", 540, 1240, 2.6, t, { cara: "feliz", pose: "abre" }), { z: [1, 1.15, 540, 760], tr: "funde" }),
  K(5, "Em volta da cruz,", nave(ALVO), (t) => raios(540, 330, 1500, t * 2.5, 20, 0.5) + g(540, 1270, 1.05, cirioDePerto(t, { ano: 0, graos: 0 })), { z: [1, 1.2, 540, 820], tr: "funde" }),
  K(5, "o nosso ano: 2027.", nave(ALVO), (t) => raios(540, 330, 1500, t * 2.5, 20, 0.5) + g(540, 1270, 1.05, cirioDePerto(t, { ano: cl((t - 0.2) / 1.4), graos: 0 })), { z: [1.2, 1.45, 540, 800], tr: "corte" }),
  K(5, "Este ano também é dele!", casaDe(0), (t) => clarao(540, 660, 460, 0.8) + g(540, 640, 1.15, folhinha("9", "ABRIL", OURO, 1.1, S(t * 3) * 2)) + povo(t, [["mulher", 200, 2.2], ["menino", 850, 2.7]], () => ({ cara: "riso", olhar: 0.6, cima: 0.5, pose: "peito" })), { tr: "desliza" }),
  K(6, "E cinco grãos de incenso", ceuLuz("ouro", 500, 900), (t) => g(540, 1270, 1.05, cirioDePerto(t, { graos: cl((t - 0.2) / 1.2) })), { z: [1.1, 1.3, 540, 800], tr: "funde", som: [[0.4, "batida"]] }),
  K(6, "lembram as cinco chagas de Jesus.", ceuLuz("ouro", 760, 900), (t) => g(540, 1230, 1.5, crucifixo(1, t, {})) + clarao(540, 700, 500, 0.6) + povo(t, [["idosa", 180, 2], ["homem2", 900, 2]], () => ({ cara: "reza", pose: "ora", olhar: 0.4 }), 1260), { z: [1, 1.13, 540, 720], tr: "funde" }),
  K(7, "Ele brilha na Missa até Pentecostes.", nave(ALVO, { semAltar: 0 }), (t) => casula(ALVO, 560, 1130, 1.9, t, { cara: "feliz", pose: "abre" }) + mesaDoAltar + clarao(190, 560, 380, 0.9) + g(190, 1250, 1.05, cirioPascal(t, 440)), { tr: "luz", som: [[0.2, "coro"]] }),
  K(7, "Depois, acende a vela de cada batizado.", nave(ALVO), (t) => clarao(300, 560, 420, 0.9) + g(270, 1250, 1.05, cirioPascal(t, 440)) + P("homem", 580, 1250, 2.2, t, { dir: -1, cara: "feliz", olhar: 0.6, cima: 0.4, pose: "alto", mao: g(0, 16, 0.6, vela(t, ease((t - 0.5) / 0.5), 1.3)) }) + P("mulher", 870, 1270, 2, t, { cara: "feliz", olhar: 0.3, dir: -1, colo: { acordado: 1, manta: "#ffffff" }, k: 4 }), { tr: "funde", som: [[0.3, "coro"]] }),
  K(8, "Domingo, chegue bem perto e leia!", nave(ALVO), (t, d) => clarao(760, 480, 420, 0.9) + g(790, 1270, 0.92, cirioDePerto(t)) + `<g transform="translate(${n1(Math.min(t, 1.6) * 40)} 0)">` + P("menina", 200, 1290, 2.6, t, { dir: 1, cara: "riso", olhar: 0.7, cima: 0.7, pose: "aponta" }) + `</g>`, { tr: "desliza", som: [[0.2, "passos"]] }),
  { f: 9, ...fecho((t, d) => ceuLuz("ouro", 700, 900)([540, 820, 1.06], t) + g(540, 1500, 1.15, cirioDePerto(t)), "O Evangelho de cada dia no app."), t: "Jesus, sois o princípio e o fim!" },
];
