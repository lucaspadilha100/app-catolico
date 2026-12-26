// inclui: 24-pecas.js
const planos = [
  L24(40, 28, "Quando chegaram perto da aldeia para onde iam,", EMA("Quando chegaram perto da aldeia para onde iam,"), { tr: "funde", musica: "caminho", som: [[0.2, "passos"], [1.1, "passos"]] }),
  L24(40, 28, "Jesus fez de conta que ia mais adiante.", EMA("Jesus fez de conta que ia mais adiante."), { pausa: 0.4, som: [[0.2, "passos"]] }),
  L24(41, 29, "Mas eles insistiram com ele, dizendo:", EMA("Mas eles insistiram com ele, dizendo:"), { tr: "funde", som: [[0.2, "passos"]] }),
  L24(41, 29, "“Fica conosco, porque já é tarde", EMA("“Fica conosco, porque já é tarde"), {}),
  L24(41, 29, "e o dia está terminando.”", EMA("e o dia está terminando.”"), { tr: "funde", pausa: 0.5 }),
  L24(42, 29, "E ele entrou com os dois.", EMA("E ele entrou com os dois."), { tr: "funde", pausa: 0.4, som: [[0.2, "porta"], [0.6, "passos"]] }),
  L24(43, 30, "Aconteceu que, estando com eles à mesa,", EMA("Aconteceu que, estando com eles à mesa,"), { tr: "funde", som: [[0.3, "vento"]] }),
  L24(43, 30, "tomou o pão, abençoou-o,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 800);
    return casaDentro([540, 720, 1.25], t, { noite: 1 }) + cam(c, doAlto(t, 540, ease((t - 0.8) / 0.8), 0.9) + clarao(540, 900, 620, 0.9) + peregrino(540, 1300, 3, t, { pose: [[0, "recebe"], [1, "ora"]], cara: "reza", cima: 0.6 }) + g(540, 1180, 1.5, mesaDePao(620, g(-320, -20, 1, vela15(t)) + g(320, -20, 1, vela15(t + 2)) + g(0, -54, 1.6, pao(1)))));
  }, { tr: "luz", som: [[0.4, "coro"]] }),
  L24(43, 30, "partiu-o e lhes deu.", EMA("tomou o pão, abençoou-o, partiu-o e lhes deu."), { tr: "funde", pausa: 0.6 }),
  L24(44, 31, "Nesse momento, os olhos deles se abriram", EMA("Nesse momento, os olhos deles se abriram"), { tr: "luz", musica: "gloria" }),
  L24(44, 31, "e o reconheceram.", EMA("e o reconheceram."), { tr: "luz", som: [[0.2, "coro"]], pausa: 0.6 }),
  L24(45, 31, "Mas ele desapareceu da vista deles.", EMA("Mas ele desapareceu da vista deles."), { tr: "funde", pausa: 0.6, som: [[0.4, "vento"]] }),
  L24(46, 32, "Então disseram um ao outro:", EMA("Então disseram um ao outro:"), { tr: "funde" }),
  L24(46, 32, "“Não é verdade que o nosso coração ardia dentro de nós", EMA("“Não é verdade que o nosso coração ardia dentro de nós")),
  L24(46, 32, "quando ele nos falava pelo caminho", EMA("quando ele nos falava pelo caminho"), { tr: "funde" }),
  L24(46, 32, "e nos explicava as Escrituras?”", EMA("e nos explicava as Escrituras?”"), { tr: "funde", pausa: 0.5 }),
  L24(47, 33, "Na mesma hora se levantaram e voltaram para Jerusalém,", EMA("Na mesma hora se levantaram e voltaram para Jerusalém,"), { tr: "funde", som: [[0.1, "passos"], [0.7, "passos"]] }),
  L24(47, 33, "onde encontraram reunidos os onze", EMA("onde encontraram reunidos os onze"), { tr: "funde", som: [[0, "porta"], [0.2, "passos"]] }),
  L24(47, 33, "e os que estavam com eles,", EMA("e os que estavam com eles,"), { pausa: 0.3 }),
  L24(48, 34, "que diziam: “O Senhor ressuscitou de verdade", EMA("que diziam: “O Senhor ressuscitou de verdade"), { tr: "luz" }),
  L24(48, 34, "e apareceu a Simão.”", EMA("e apareceu a Simão.”"), { tr: "luz", pausa: 0.5, som: [[0.2, "coro"]] }),
  L24(49, 35, "Os dois contaram também", (t, d) => {
    const c = zum(t, d, 1.02, 1.07);
    return cenaculoNoite(c, t, { escuro: 0.35 }) + cam(c, clarao(540, 880, 700, 0.8) + viajante(0, 330, 1290, 2.4, t, { pose: "abre", cara: "riso", fala: t % 1.2 < 0.7 ? 1 : 0, olhar: 0.3 }) + viajante(1, 760, 1290, 2.4, t, { dir: -1, pose: "prega", cara: "riso", fala: t % 1.2 < 0.7 ? 0 : 1, olhar: 0.3 }) + D("pedro", -140, 1265, 2.05, t, { pose: "queixo", cara: "feliz", olhar: 0.7 }) + D("joao", 1240, 1265, 2.05, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }));
  }, { tr: "funde", musica: "sereno" }),
  L24(49, 35, "o que lhes tinha acontecido no caminho", (t, d) => {
    const u = t / d, c = zum(t, d, 1, 1.06), x = lerp(380, 640, u);
    return lembra24(cam(c, ceu("tarde"), 0.08) + cam(c, clarao(760, 700, 760, 1) + `<circle cx="760" cy="720" r="86" fill="#fff0c4"/>`, 0.2) + cam(c, nuvens15(t, "#ffd9b0", 0.85, 280), 0.2) + cam(c, monte(980, 60, 1.3, "#c98a62"), 0.4) + cam(c, `<path d="M-1200 1110 Q540 1040 2300 1110 V2400 H-1200Z" fill="#8a5a48"/><path d="M-1200 1180 Q540 1110 2300 1180 V1290 Q540 1220 -1200 1290Z" fill="#e8b98a"/>` + g(-140, 1120, 1.6, oliveira15(t, 1, ["#6f7a58", "#828d66", "#9aa27a"])) + g(1220, 1120, 1.7, oliveira15(t, 3, ["#6f7a58", "#828d66", "#9aa27a"])) + clarao(x, 900, 420, 0.75) + vulto(viajante(0, x - 300, 1215, 1.7, t, { anda: "anda", olhar: 0.6 }) + peregrino(x, 1210, 1.95, t, { anda: "anda" }) + viajante(1, x + 300, 1215, 1.7, t, { anda: "anda", olhar: -0.6 }), "#4a2f3e")), 0.6);
  }, { tr: "funde", som: [[0.2, "passos"], [1, "passos"]] }),
  L24(49, 35, "e como o tinham reconhecido ao partir o pão.", (t, d) => {
    const u = ease((t - 0.5) / 0.9), c = zum(t, d, 1.02, 1.1, 540, 800), a = 90 + 70 * u;
    return casaDentro([540, 760, 1.4], t, { noite: 1 }) + clarao(540, 800, 900, 0.7) + cam(c, raios(540, 800, 900, t, 26, 0.45 * u) + clarao(540, 800, 460 * (0.5 + 0.5 * u), 1) + [-1, 1].map((l) => g(540 + l * a, 800, [l * 2.2, 2.2], `<path d="M78 20 L300 130 L250 330 L20 90Z" fill="#fffdf6" stroke="#e2d6bd" stroke-width="4"/>`)).join("") + paoPartido(540, 790, 2.5, 1.2 * u) + [-1, 1].map((l) => g(540 + l * a, 800, [l * 2.2, 2.2], `<path d="M36 6 Q30 -26 58 -34 Q96 -36 104 0 Q112 46 72 52 Q38 50 36 6Z" fill="${PELE[0]}"/><path d="M50 -20 Q20 -22 6 -14 M46 2 Q16 0 0 6 M50 22 Q24 24 10 26" stroke="${PELE[0]}" stroke-width="15" stroke-linecap="round" fill="none"/>`) + clarao(540 + l * (a + 150), 800, 60, 0.9)).join(""));
  }, { tr: "luz", pausa: 0.7, som: [[0.4, "coro"]] }),
];
