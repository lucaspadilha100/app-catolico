// inclui: 18-pecas.js
const montes18 = (n) => (c, t) => serra(c, t, n);
const planos = [
  M18("m", 12, "Que vos parece?", cena11(F11.relva("dia"), [1.1, 1.17], (t) => luz18(400, 800) + J(380, 1285, 2.6, t, { dir: 1, pose: "abre5", cara: "riso", fala: 1, olhar: 0.7, cima: -0.2 }) + crianca18(720, 1290, 2.1, t, { dir: -1, ajoelha: 1, pose: "maos", olhar: 0.6, cima: 0.5 }) + ap("joao", 980, 1280, 1.95, t, { dir: -1, ajoelha: 1, pose: "queixo", cara: "feliz", olhar: 0.7, cima: 0.4 })), { tr: "funde", musica: "caminho", som: [[0.3, "passaros"]] }),
  M18("m", 12, "Se um homem tem cem ovelhas", null, { usa: ["../lc/15-ovelha", "“Qual de vós, tendo cem ovelhas"], tr: "funde", som: [[0.2, "passaros"], [0.9, "passaros"]] }),
  M18("m", 12, "e uma delas se perde, o que ele faz?", cena11(montes18("tarde"), [470, 640, 1.04], (t, d) => rebanho15(t, -420, 380, 1090, 1300, 24, 1.2, 3) + g(lerp(620, 900, t / d), 1190 - 30 * (t / d) - Math.abs(S(t * 7)) * 14, 1.5, ovelha(t * 2, 5)) + g(980, 990, 1.1, borboleta(t, "#ffd95a"))), { som: [[0.3, "passos"], [1, "vento"]] }),
  M18("m", 12, "Deixa as noventa e nove nos montes", cena11(montes18("tarde"), [440, 620, 1.04], (t, d) => rebanho15(t, -420, 560, 1090, 1310, 36, 1.15, 7) + bom15(lerp(700, 880, t / d), 1240, 2.2, t, { dir: 1, anda: "anda", pose: "cajado", mao: cajado, cara: "serio", olhar: [[0, -0.7], [1.2, 0.6]], k: 4 })), { tr: "funde", som: [[0.2, "passaros"], [0.8, "passos"]] }),
  M18("m", 12, "e vai procurar a que se perdeu.", null, { usa: ["../lc/15-ovelha", "e vai atrás da que se perdeu,"], tr: "funde", som: [[0.1, "vento"], [0.8, "passos"]] }),
  M18("n", 13, "E se acontecer de encontrá-la,", null, { usa: ["../lc/15-ovelha", "até encontrá-la?"], tr: "funde", som: [[0.6, "coro"]] }),
  M18("n", 13, "em verdade vos digo:", cena11((c, t) => ermo(c, t, "madrugada"), [1.1, 1.18], (t) => luz18(560, 1000, 520, 0.9) + bom15(400, 1262, 2.4, t, { dir: 1, ajoelha: 1, pose: "abraco", cara: "riso", olhar: 0.5, cima: -0.4, k: 4 }) + g(660, 1270, [-1.9, 1.9], ovelha(t, 1))), { tr: "funde", som: [[0.3, "passaros"]] }),
  M18("n", 13, "ele se alegra mais por esta", null, { usa: ["../lc/15-ovelha", "cheio de alegria."], tr: "luz", som: [[0.2, "passaros"], [0.6, "passos"]] }),
  M18("n", 13, "do que pelas noventa e nove", cena11(montes18("ouro"), [480, 600, 1.04], (t) => rebanho15(t, -460, 330, 1080, 1300, 22, 1.25, 5) + rebanho15(t, 780, 1540, 1080, 1300, 22, 1.25, 9) + luz18(540, 900, 420, 0.8) + nosOmbros15(540, 1262, 2.1, t, { cara: "riso", olhar: S(t * 2) * 0.6 })), { tr: "funde", som: [[0.2, "passaros"], [0.7, "passaros"]] }),
  M18("n", 13, "que não se extraviaram.", null, { usa: ["../lc/15-ovelha", "que se havia perdido.’"], som: [[0.3, "passaros"]] }),
];
