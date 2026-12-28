// inclui: 23-monte-pecas.js
const planos = [
  L23(70, 44, "Era quase meio-dia,", MOR("Desde o meio-dia, toda a terra"), { tr: "funde", musica: "noite", som: [[0.3, "vento"]] }),
  L23(70, 44, "e toda a terra ficou coberta de trevas", MOR("ficou coberta de trevas até as três horas da tarde."), { tr: "funde", som: [[0.3, "sombra"]] }),
  L23(70, 44, "até as três horas da tarde.", MOR("Por volta das três horas da tarde,"), { tr: "funde", pausa: 0.6 }),
  L23(71, 45, "O sol escureceu,", (t, d) => {
    const u = ease(t / (d * 0.85)), c = [540, 780, lerp(1.02, 1.07, t / d)];
    return cam(c, ceu("tempestade"), 0.08) + op(u, cam(c, ceu("breu"), 0.08)) + cam(c, clarao(540, 560, lerp(700, 420, u), lerp(1, 0.7, u)) + `<circle cx="540" cy="560" r="130" fill="#fff1c4"/>` + `<circle cx="${n1(lerp(330, 540, u))}" cy="${n1(lerp(500, 560, u))}" r="131" fill="#141a34" opacity="${n1(0.3 + 0.7 * u)}"/><circle cx="540" cy="560" r="134" fill="none" stroke="#ffe9b0" stroke-width="6" opacity="${n1(u)}"/>`, 0.3) + cam(c, nuvens15(t, "#1a2244", 0.95, 380), 0.25) + cam(c, monte(1030, 50, 1.2, "#141a34") + g(1000, 1090, 0.85, cidade15("#1c2244", "#161b38")), 0.5) + cam(c, `<path d="M-1200 1180 Q540 1140 2300 1180 V2400 H-1200Z" fill="#0d1124"/>`);
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  L23(71, 45, "e o véu do templo", MOR("E eis que o véu do templo se rasgou em duas partes,"), { tr: "funde", som: [[0.6, "vento"]] }),
  L23(71, 45, "se rasgou ao meio.", MOR("de alto a baixo;"), { pausa: 0.8, som: [[0.2, "coro"]] }),
  L23(72, 46, "Jesus deu um grande grito e disse:", MOR("Jesus deu um grande grito e disse:"), { tr: "funde" }),
  L23(72, 46, "“Pai, nas tuas mãos entrego o meu espírito.”", MOR("“Pai, nas tuas mãos entrego o meu espírito.”"), { tr: "funde", pausa: 0.9, som: [[0.3, "coro"]] }),
  L23(72, 46, "E, dizendo isso, expirou.", MOR("E, dizendo isso, expirou."), { tr: "funde", pausa: 0.05 }),
  { ref: "Lc 23,46", f: "calado 46", t: "", mudo: 4.4, limpo: 1, usa: MOR("E, dizendo isso, expirou.", 1), d: 0 },
  L23(73, 47, "O centurião viu o que tinha acontecido", MOR("O centurião, que estava bem em frente dele,"), { tr: "funde", musica: "sereno", som: [[0.3, "vento"]] }),
  L23(73, 47, "e deu glória a Deus, dizendo:", (t, d) => {
    const u = ease((t - 0.2) / 0.9), c = zoom2(t, d, 1.02, 1.1);
    return calvario(c, t, "tarde", { luz: [780, 440, 900], semCidade: 1 }) + cam(c, clarao(760, 480, 640, 0.8) + cruz2(800, 975, 0.95, 0, { quieto: 1, cabeca: 17 }) + clarao(350, 900, 420, 0.5) + g(560, 1235, 1.5, elmo15(0.8), 24) + centuriao(340, 1235 + 26 * u, 2.3, t, { semElmo: 1, ajoelha: u > 0.4 ? 1 : 0, pose: [[0, "noPeito"], [0.9, "abre"]], fala: [[0, 0], [1.2, 1]], cara: "triste", olhar: 0.6, cima: 0.8 }));
  }, { tr: "luz", som: [[0.4, "coro"]] }),
  L23(74, 47, "“Na verdade,", MOR("“Verdadeiramente este homem"), { tr: "funde" }),
  L23(74, 47, "este homem era justo.”", MOR("era Filho de Deus.”"), { tr: "funde", pausa: 1 }),
  L23(75, 48, "E toda a multidão que estava ali", MOR("E toda a multidão que estava ali"), { tr: "funde" }),
  L23(75, 48, "e viu o que tinha acontecido", MOR("e viu o que tinha acontecido"), { tr: "funde" }),
  L23(75, 48, "ia embora batendo no peito.", MOR("ia embora batendo no peito."), { tr: "funde", pausa: 0.8, som: [[0.2, "passos"]] }),
  L23(76, 49, "Todos os conhecidos de Jesus estavam a distância, olhando essas coisas.", (t, d) => {
    const c = zoom2(t, d, 1.02, 1.07);
    return calvario([560, 760, 1.25], t, "tarde", { luz: [560, 440, 760], semCidade: 1 }) + cam(c, clarao(560, 880, 620, 0.5) + crucificado(545, 770, 0.34, 0, { quieto: 1, cabeca: 17 }) + [["homem2", 150, 1, { tunica: "#8fae72", manto: "#7a4a6a", barba: 1 }], ["homem", 390, 1, { tunica: "#c9a25a", manto: "#4f7f6a", pele: 1 }], ["idoso", 700, -1, { tunica: "#efe6d2", manto: "#8a7a5a" }], ["homem", 940, -1, { tunica: "#a86a8a", manto: "#e0c890", cabelo: "#6b4a2a", pele: 0 }], ["mulher2", 1310, -1, undefined], ["idosa", -190, 1, undefined]].map(([n, x, l, roupa], i) => P(n, x, 1245 + (i % 2) * 24, 1.85, t, { dir: l, k: i * 2 + 1, cara: "triste", lagrima: i % 3 === 0 ? 1 : 0, pose: ["noPeito", "maos", "ora"][i % 3], olhar: 0.6, cima: 0.6, ...(roupa ? { roupa } : {}) })).join(""));
  }, { tr: "funde" }),
  L23(76, 49, "Com eles estavam as mulheres", MO15("Elas seguiam Jesus quando ele estava na Galileia"), { tr: "luz" }),
  L23(76, 49, "que o tinham seguido desde a Galileia.", MO15("olhando de longe."), { tr: "funde", pausa: 1, som: [[0.3, "vento"]] }),
];
