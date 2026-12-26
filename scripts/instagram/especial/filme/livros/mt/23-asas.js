// inclui: 23-pecas.js
// a dor de Jesus por Jerusalém, e a esperança no fim
const J13 = "13-jerusalem";
const planos = [
  A23(37, "Jerusalém, Jerusalém,", [J13, "Jerusalém, Jerusalém,"], { tr: "funde", musica: "sereno", som: [[0.3, "vento"]] }),
  A23(37, "que matas os profetas", [J13, "que matas os profetas"], { som: [[0.4, "sombra"]] }),
  A23(37, "e apedrejas os que te são enviados!", [J13, "e apedrejas os que te são enviados!"], { som: [[0.4, "vento"]] }),
  A23(37, "Quantas vezes eu quis reunir os teus filhos,", [J13, "Quantas vezes eu quis reunir os teus filhos,"], { g: "37b", tr: "luz", som: [[0.2, "passaros"]] }),
  A23(37, "como a galinha recolhe os seus pintinhos", [J13, "como a ave recolhe os filhotes do seu ninho"], { g: "37b", som: [[0.2, "passaros"]] }),
  A23(37, "debaixo das asas,", [J13, "debaixo das asas,"], { g: "37b" }),
  A23(37, "e tu não quiseste!", [J13, "e tu não quiseste!"], { g: "37b", tr: "funde", som: [[0.2, "passos"], [0.8, "passos"]] }),
  A23(38, "Eis que a vossa casa vos ficará deserta.", [J13, "Eis que a vossa casa vos será deixada deserta."], { tr: "funde", som: [[0.1, "vento"], [1.2, "vento"]] }),
  A23(39, "Pois eu vos declaro: desde agora não me vereis mais,", [J13, "E eu vos digo que não me vereis"], { tr: "desliza", som: [[0.3, "passos"], [1, "passos"]] }),
  A23(39, "até que digais:", [J13, "até que chegue o tempo em que digais:"], { tr: "luz", musica: "gloria", som: [[0.4, "passaros"]] }),
  Q23(39, "‘Bendito o que vem em nome do Senhor.’”", (c, t) => campo(c, t, "ouro", { cidade: [540, 960, 1.6] }), [540, 800, 1.03], [540, 780, 1.12], (t) => clarao(540, 720, 860, 1) + raios(540, 720, 1000, t, 28, 0.45) + J(540, 1215, 2.4, t, { dir: 1, pose: "acolhe", cara: "riso", olhar: S(t * 1.6) * 0.5 }) + gente11(t, [bom23, 215, 1262, 2.1, "ergue7", "riso", { mao: g(0, 0, 0.62, ramo7(210, 1), -78 + S(t * 4 + 1) * 7), dir: -1, olhar: -0.7, cima: 0.3 }], [H23[1], 865, 1262, 2.1, "ergue7", "riso", { mao: g(0, 0, 0.62, ramo7(210, 2), -78 + S(t * 4 + 2) * 7), dir: 1, olhar: -0.7, cima: 0.3 }], ["rute", -40, 1268, 2.05, "ergue7", "riso", { mao: g(0, 0, 0.62, ramo7(210, 3), -78 + S(t * 4 + 3) * 7), dir: -1, olhar: -0.7 }], [H23[4], 1120, 1268, 2.05, "ergue7", "riso", { mao: g(0, 0, 0.62, ramo7(210, 4), -78 + S(t * 4 + 4) * 7), dir: 1, olhar: -0.7 }], ["menina", 370, 1305, 1.75, "maos", "riso", { dir: 1, cima: 0.5 }], ["menino2", 715, 1305, 1.75, "maos", "riso", { dir: -1, cima: 0.5 }], ["dan", -270, 1268, 2, "brado", "riso"], [enlutada20, 1350, 1268, 2, "maos", "riso"]), { som: [[0.1, "coro"], [0.8, "risada"]] }),
];
