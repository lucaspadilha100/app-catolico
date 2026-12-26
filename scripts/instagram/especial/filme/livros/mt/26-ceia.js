// inclui: 26-pecas.js
const C14 = "14-ceia";
const planos = [
  M26("a", 24, "Melhor seria para esse homem não ter nascido.”", 0, { usa: [C14, "Melhor seria para esse homem não ter nascido.”"], tr: "funde", pausa: 0.7, som: [[0.4, "vento"]] }),
  M26("b", 26, "Enquanto ceavam, Jesus tomou o pão,", 0, { usa: [C14, "Enquanto comiam, Jesus tomou o pão,"], tr: "luz", musica: "sereno" }),
  M26("b", 26, "abençoou-o,", 0, { usa: [C14, "abençoou-o,"], tr: "funde", som: [[0.2, "coro"]] }),
  M26("b", 26, "partiu-o", 0, { usa: [C14, "partiu-o,"], tr: "funde" }),
  M26("b", 26, "e o deu aos seus discípulos, dizendo:", 0, { usa: [C14, "deu-o a eles e disse:"], tr: "funde" }),
  M26("c", 26, "“Tomai e comei: este é o meu corpo.”", 0, { usa: [C14, "“Tomai, este é o meu Corpo.”"], tr: "luz", silencio: 1.4, som: [[0.2, "coro"]] }),
  M26("d", 27, "Depois tomou o cálice,", 0, { usa: [C14, "Depois tomou o cálice,"], tr: "funde" }),
  M26("d", 27, "deu graças", 0, { usa: [C14, "deu graças"], tr: "funde", som: [[0.2, "coro"]] }),
  M26("d", 27, "e o deu a eles, dizendo:", 0, { usa: [C14, "e o deu a eles,"], tr: "funde" }),
  M26("d", 27, "“Bebei dele todos,", 0, { usa: [C14, "e todos beberam dele."], tr: "funde" }),
  M26("e", 28, "porque este é o meu sangue da nova aliança,", 0, { usa: [C14, "“Este é o meu sangue da nova aliança,"], tr: "luz", silencio: 0.9, som: [[0.2, "coro"]] }),
  M26("e", 28, "que será derramado por muitos", 0, { usa: ["quinta-ceia", "que será derramado por vós.”"], tr: "funde" }),
  // a luz da Cruz desfaz a sombra que pesa sobre cada um
  M26("e", 28, "para a remissão dos pecados.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = ease((t - 0.3) / 1.2), l = [["homem2", 180, 1, 2], ["idosa", 400, 1, 5], ["mulher2", 690, -1, 1], ["idoso", 900, -1, 7], ["menino", -90, 1, 4], ["menina", 1170, -1, 3]];
    return ret("#38305f") + clarao(540, 620, 1300, 0.45 + 0.55 * u) + raios(540, 600, 1500, t, 34, 0.45 * u) + cam(c, `<path d="M-900 1150 Q540 1060 2000 1150 V2500 H-900Z" fill="#6a4f7a"/>` + op(0.5 * u, `<path d="M-900 1150 Q540 1060 2000 1150 V2500 H-900Z" fill="#c9a06a"/>`) + g(540, 1090, 1.9, cruz()) + l.map(([n, x, e, k], i) => P(n, x, 1275 - (i % 2) * 20, i > 3 ? 1.7 : 1.9, t, { k, dir: e, ajoelha: 1, pose: "ora", cara: [[0, "triste"], [0.9 + i * 0.12, "reza"], [1.7 + i * 0.12, "feliz"]], olhar: 0.6, cima: 0.7 })).join("") + l.map(([, x], i) => { const v = cl((t - 0.4 - i * 0.1) / 1.4); return v >= 1 ? "" : op(0.8 * (1 - v), g(x, 880 - 240 * v, 1 + v * 0.8, `<ellipse cx="-34" rx="66" ry="42" fill="#1e1838"/><ellipse cx="38" cy="-16" rx="74" ry="50" fill="#1e1838"/><ellipse cx="6" cy="22" rx="84" ry="40" fill="#1e1838"/>`)); }).join("")) + poeira(t, 24);
  }, { tr: "luz", som: [[0.4, "coro"]], silencio: 0.9 }),
  M26("f", 29, "Mas eu vos digo: desta hora em diante", 0, { usa: [C14, "E Jesus lhes disse:"], tr: "funde" }),
  M26("f", 29, "não beberei mais deste fruto da videira,", 0, { usa: [C14, "deste fruto da videira"], tr: "funde" }),
  M26("f", 29, "até o dia em que o beber de novo convosco", (t, d) => {
    const u = t / d, c = [540, lerp(820, 740, u), 1.03], y = lerp(980, 700, u);
    return cam(c, ceu("madrugada"), 0.08) + op(ease(u * 1.2), cam(c, ceu("ouro"), 0.08)) + clarao(540, y, 1000, 1) + raios(540, y, 1300, t, 28, 0.5 * u) + cam(c, nuvens(t, 1000, 9, "#ffd9b0"), 0.7) + cam(c, J(540, 1200, 2.1, t, { pose: "acolhe", cara: "feliz", olhar: 0, cima: 0.2, roupa: { tunica: "#ffffff", manto: "#fffbea", faixa: "#ffe28a" } }) + nuvens(t, 1210));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  M26("f", 29, "no Reino de meu Pai.”", 0, { usa: [C14, "no Reino de Deus.”"], tr: "luz", som: [[0.3, "coro"]] }),
];
