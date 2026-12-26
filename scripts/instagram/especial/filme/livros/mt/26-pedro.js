// inclui: ../mc/14-pedro.js
const N14 = "14-pedro";
const M26 = (f, v, t, d, o = {}) => ({ f, ref: `Mt 26,${v}`, t, d, ...o });
// a segunda criada é outra pessoa: véu rosado, pele clara
const CRIADA2 = { tunica: "#8fb3a4", manto: "#4f6f8a", veu: "#e3b7a8", faixa: "#4f6f8a", pele: 0, cabelo: "#5a3a1f" };
const outra26 = (x, y, s, t, o = {}) => P("mulher", x, y, s, t, { k: 7.1, ...o, roupa: CRIADA2 });
POSES.ouve26 = (t) => ({ d: [84, -214 + S(t * 5) * 3], e: [-60, -84], frente: 1 });
POSES.jura26 = (t) => ({ d: [92, -246 + S(t * 4) * 6], e: [-20, -120], frente: 1 });
const planos = [
  M26("a", 69, "Pedro, enquanto isso, estava sentado", 0, { usa: [N14, "Enquanto Pedro estava embaixo, no pátio,"], tr: "funde", som: [[0.3, "vento"]] }),
  M26("a", 69, "lá fora, no pátio.", 0, { usa: ["14-sinedrio", "e ali se aquecia."] }),
  M26("a", 69, "Uma criada se aproximou dele e disse:", 0, { usa: [N14, "chegou uma das criadas do sumo sacerdote."], som: [[0.1, "passos"], [0.7, "passos"]] }),
  M26("a", 69, "“Tu também estavas com Jesus, o Galileu.”", 0, { usa: [N14, "“Tu também estavas com Jesus Nazareno.”"] }),
  M26("b", 70, "Mas ele negou diante de todos, dizendo:", 0, { usa: [N14, "Mas ele negou, dizendo:"], tr: "funde" }),
  M26("b", 70, "“Não sei o que dizes.”", 0, { usa: [N14, "“Nem o conheço, nem sei o que dizes.”"] }),
  M26("c", 71, "Quando ele saía para a porta,", 0, { usa: [N14, "E saiu para a entrada do pátio."], tr: "funde", som: [[0.1, "passos"], [0.8, "passos"]] }),
  M26("c", 71, "outra criada o viu", (t, d) => {
    const c = zum(t, d, 1.03, 1.11), u = ease(t / 0.9);
    return portico(c, t, { lua: [560, 560, 60] }) + cam(c, ap("pedro", lerp(420, 300, u), 1250, 2.1, t, { dir: -1, anda: u < 0.95 ? "anda" : 0, pose: u < 0.95 ? undefined : "abraca", cara: "triste", olhar: [[0, 0.5], [1.1, -0.6]], cima: -0.3 }) + outra26(820, 1250, 2.15, t, { dir: -1, pose: [[0, "jarro"], [0.8, "queixo"]], cara: [[0, "feliz"], [0.6, "surpresa"]], olhar: 0.7 }));
  }, { som: [[0.2, "passos"]] }),
  M26("c", 71, "e disse aos que ali estavam:", (t, d) => {
    const c = zum(t, d, 1.04, 1.1);
    return portico([540, 740, 1.1], t, { semTocha: 1 }) + cam(c, brasa(t, 540, 1100, 0.4) + guarda(2, 100, 1240, 2, t, { pose: "peito", cara: "surpresa", olhar: 0.7 }) + guarda(3, 310, 1255, 2.05, t, { pose: "queixo", cara: "firme", olhar: 0.7 }) + P("idoso", 1010, 1240, 1.95, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7, k: 3 }) + outra26(660, 1255, 2.2, t, { dir: -1, pose: "acolhe", fala: 1, cara: "surpresa", olhar: [[0, 0.7], [1, -0.7]] }));
  }),
  M26("c", 71, "“Este também estava com Jesus Nazareno.”", (t, d) => {
    const c = zum(t, d, 1.05, 1.13);
    return portico([540, 740, 1.15], t, { semTocha: 1 }) + cam(c, clarao(800, 900, 460, 0.4) + outra26(260, 1310, 2.35, t, { dir: 1, pose: "estende", fala: 1, cara: "surpresa", olhar: 0.7 }) + ap("pedro", 830, 1310, 2.4, t, { dir: 1, pose: "abraca", cara: "surpresa", olhar: [[0, -0.7], [0.9, 0.3]], cima: [[0, 0], [0.9, -0.6]] }));
  }),
  M26("d", 72, "E ele negou pela segunda vez, com juramento:", 0, { usa: [N14, "Mas ele negou de novo."], tr: "funde", som: [[0.3, "sombra"]] }),
  M26("d", 72, "“Juro que não conheço esse homem.”", (t, d) => portico([540, 740, 1.35], t, { semTocha: 1, lua: [250, 430, 70] }) + multiplica("#5a5490", 0.3) + clarao(540, 820, 600, 0.45) + ap("pedro", 520, 1490, lerp(3.2, 3.35, ease(t / d)), t, { pose: [[0, "peito"], [0.3, "jura26"], [1.5, "abraca"]], fala: [[0, 1], [d - 0.4, 0]], cara: "triste", olhar: [[0, 0.5], [1, -0.5], [1.7, 0]], cima: [[0, 0], [1.6, -0.7]] }), {}),
  M26("e", 73, "Pouco depois, os que estavam ali", 0, { usa: [N14, "Pouco depois, os que estavam ali"], tr: "funde", som: [[0.2, "passos"], [0.8, "passos"]] }),
  M26("e", 73, "se aproximaram e disseram a Pedro:", 0, { usa: [N14, "disseram outra vez a Pedro:"] }),
  M26("e", 73, "“Certamente tu também és um deles,", 0, { usa: [N14, "“Na verdade, tu és um deles,"] }),
  M26("e", 73, "pois até o teu modo de falar te denuncia.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return patio([540, 740, 1.2], t) + brasa(t, 540, 1100, 0.4) + cam(c, ap("pedro", 300, 1370, 2.45, t, { dir: 1, pose: [[0, "maos"], [1, "boca"]], cara: "surpresa", fala: [[0, 1], [0.9, 0]], olhar: [[0, 0.6], [1.3, -0.4]] }) + (t < 1.2 ? op(1 - ease((t - 0.8) / 0.4), ondas(440, 860, t, 4, 1)) : "") + guarda(1, 850, 1370, 2.4, t, { dir: -1, pose: "ouve26", fala: [[0, 0], [0.3, 1]], cara: "firme", olhar: 0.7 }));
  }),
  M26("f", 74, "Então ele começou a rogar pragas", 0, { usa: [N14, "Ele começou então a rogar pragas contra si mesmo"], tr: "funde" }),
  M26("f", 74, "e a jurar que não conhecia esse homem.", 0, { usa: [N14, "e a jurar: “Não conheço esse homem de quem falais.”"], som: [[1.2, "sombra"]] }),
  M26("f", 74, "E imediatamente o galo cantou.", 0, { usa: [N14, "No mesmo instante o galo cantou pela segunda vez."], tr: "luz", som: [[0.5, "vento"], [0.9, "coro"]], silencio: 0.8 }),
  M26("g", 75, "Pedro se lembrou da palavra", 0, { usa: [N14, "Pedro se lembrou da palavra"], tr: "funde", musica: "sereno" }),
  M26("g", 75, "que Jesus lhe tinha dito:", 0, { usa: [N14, "que Jesus lhe tinha dito:"], tr: "luz" }),
  M26("g", 75, "“Antes que o galo cante,", 0, { usa: [N14, "“Antes que o galo cante duas vezes,"], tr: "funde" }),
  M26("g", 75, "tu me negarás três vezes.”", 0, { usa: [N14, "tu me negarás três vezes.”"], tr: "funde", som: [[0.8, "vento"]] }),
  M26("h", 75, "E, saindo dali,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), u = t / d;
    return portico(c, t, { ceu: "madrugada", lua: [540, 700, 1], semTocha: 1 }) + cam(c, clarao(540, 820, 460, 0.85) + ap("pedro", lerp(330, 530, u), lerp(1262, 1215, u), lerp(2.15, 1.85, u), t, { dir: 1, anda: "anda", pose: "cobre", cara: "triste", lagrima: 1, olhar: 0.3, cima: -0.7, inclina: 7 }));
  }, { tr: "funde", som: [[0.1, "passos"], [0.8, "passos"]] }),
  M26("h", 75, "chorou amargamente.", 0, { usa: [N14, "E começou a chorar."], tr: "funde", som: [[0.6, "coro"]] }),
];
