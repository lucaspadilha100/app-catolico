// inclui: pecas-abril-2.js
const TITULO = "Santo Expedito e o corvo";
const LEGIONARIO = { tunica: "#8d99a8", manto: "#a8352c", faixa: "#d9b060", pele: 1 };
const expedito = (x, y, s, t, o = {}) => P("soldado", x, y, s, t, { k: 2, cara: "feliz", ...o, roupa: { ...LEGIONARIO, aureola: o.semHalo ? 0 : 1, elmo: o.elmo ?? 1, cabelo: "#2e1d10" } });
const CRUZ_HOJE = g(6, 30, 0.62, `<path d="M0 90 V-150 M-78 -76 H78" stroke="#7d5230" stroke-width="42" stroke-linecap="round"/>` + txt(0, -76, 44, "HODIE", "#fff3cf"));
const RUA = (c, t) => cam(c, ceu("dia"), 0.08) + cam(c, monte(980, 40, 1.2, "#cdb27c"), 0.5) + cam(c, g(90, 1140, 1.2, casa(330, 480, "#e8cfa6")) + g(560, 1130, 1, casa(260, 340, "#dfc297")) + g(1010, 1140, 1.2, casa(330, 520, "#f1dcb8")) + `<rect x="-900" y="1130" width="2900" height="1300" fill="#dcc08c"/>`);
const planos = [
  { f: 0, t: "Por que Santo Expedito aparece com um corvo?", limpo: 1, som: [[0.2, "coro"]], d: abertura("Santo Expedito", "e o corvo", (t, d) => {
    const c = zu(t, d, 1, 1.07, 540, 960);
    return cam([c[0], c[1] - 160, c[2]], ceu("ouro"), 0.1) + colinas([c[0], c[1] - 160, c[2]], t, "ouro") + cam(c, expedito(400, 1590, 2.1, t, { olhar: 0.3, pose: "lampada", mao: CRUZ_HOJE }) + g(830, 1510, 1.4, corvo(t)));
  }, AB) },
  K(1, "O que sabemos dele de verdade é bem pouco.", (c, t) => cenaculo(c, t, { noite: 1 }), (t) => clarao(540, 880, 520, 0.85) + g(540, 880, 2, rolo(t, 1, 1)) + g(900, 1150, 1.6, vela(t)), { z: [1, 1.15, 540, 880], tr: "funde" }),
  K(1, "Ele foi um mártir, há muitos séculos.", ceuLuz("ouro", 700, 900), (t) => clarao(540, 700, 520, 0.8) + g(790, 1180, 1.5, palma(1, S(t * 2) * 3)) + expedito(500, 1245, 2.6, t, { elmo: 0, cima: 0.4, pose: "peito" }), { tr: "luz", som: [[0.1, "coro"]] }),
  K(2, "Muito depois, o povo contou uma história.", campo("tarde"), (t) => P("idoso", 290, 1250, 2.2, t, { cara: "feliz", olhar: 0.6, fala: 1, pose: "prega" }) + povo(t, [["menina2", 640, 2.2], ["menino2", 850, 2.1]], () => ({ cara: "surpresa", olhar: 0.7, cima: 0.4, pose: "peito" })), { tr: "desliza" }),
  K(2, "É uma lenda, mas ensina uma verdade.", campo("tarde"), (t) => povo(t, [["menino2", 300, 3], ["menina2", 770, 3]], () => ({ cara: "surpresa", olhar: 0.3, cima: 0.7, pose: "peito" })) + estrelinha(540, 560, 3, t * 40), { tr: "funde" }),
  K(3, "Um soldado queria seguir Jesus.", RUA, (t) => clarao(860, 700, 330, 0.9) + g(860, 1240, 0.95, `<path d="M0 0 V-480 M-120 -340 H120" stroke="#7d5230" stroke-width="40" stroke-linecap="round"/>`) + expedito(400, 1245, 2.6, t, { semHalo: 1, olhar: 0.6, cima: 0.3, pose: "peito" }), { tr: "funde", som: [[0.2, "coro"]] }),
  K(3, "Veio um corvo e gritou: cras!", RUA, (t) => expedito(360, 1245, 2.6, t, { semHalo: 1, cara: "surpresa", olhar: 0.7, cima: 0.5 }) + g(760 + S(t * 2) * 26, 860 + S(t * 3) * 20, [-1.7, 1.7], corvo(t)) + fala(760, 480, 1, txt(0, 0, 76, "Cras! Cras!"), -1), { tr: "desliza", som: [[0.2, "vento"]] }),
  K(3, "Em latim, é amanhã.", RUA, (t) => g(540, 960, [-2.5, 2.5], corvo(t)) + fala(500, 440, 1.25, txt(0, 0, 84, "Amanhã!")), { tr: "corte" }),
  K(4, "Mas ele disse: é hoje!", RUA, (t) => raios(540, 720, 900, t, 22, 0.45) + expedito(480, 1245, 2.6, t, { semHalo: 1, cara: "feliz", fala: 2, pose: "lampada", mao: CRUZ_HOJE }) + g(900 + t * 60, 520 - t * 90, 0.9, corvo(t)), { tr: "luz", som: [[0.1, "coro"]] }),
  K(5, "A Bíblia também diz: “Eis agora o tempo favorável,", campo("ouro"), (t) => clarao(540, 780, 560, 0.9) + g(540, 850, 1.85, livro(1, t)), { z: [1, 1.16, 540, 850], tr: "sobe" }),
  K(5, "eis agora o dia da salvação.”", campo("ouro"), (t) => raios(540, 420, 1300, t * 2, 26, 0.45) + `<circle cx="540" cy="420" r="120" fill="#fff6d2"/>` + povo(t, [["mulher2", 270, 2.1], ["menino", 540, 2.4], ["homem", 820, 2.1]], () => ({ cara: "riso", cima: 0.8, pose: "alegria" }), 1260), { tr: "luz", som: [[0.1, "coro"]] }),
  K(6, "A causa mais urgente é voltar para Jesus.", ceuLuz("ouro", 760, 900), (t) => P("jesus", 740, 1245, 2.6, t, { dir: -1, cara: "feliz", olhar: 0.5, pose: "estende" }) + P("homem2", 230 + Math.min(60, t * 40), 1250, 2.4, t, { cara: "feliz", olhar: 0.6, cima: 0.2, anda: t < 1.5 ? "anda" : undefined, pose: t < 1.5 ? undefined : "ora" }), { tr: "desliza", som: [[0.1, "coro"]] }),
  K(7, "O que você está deixando para amanhã?", casaDe(0), (t) => P("mulher2", 470, 1250, 2.8, t, { cara: "surpresa", olhar: [[0, 0.5], [1.3, -0.4]], cima: 0.3, pose: "peito" }) + g(850, 620, 0.9, folhinha("20", "ABRIL")), { tr: "funde" }),
  K(7, "A Confissão? O perdão?", casaDe(0), (t) => P("menina", 330, 1290, 2.7, t, { cara: "feliz", olhar: 0.6, cima: 0.4, pose: "abraca" }) + P("mulher", 730, 1250, 2.4, t, { dir: -1, cara: "riso", olhar: 0.6, cima: -0.2, pose: "abraca" }) + coracao(540, 480, 1.6, t), { tr: "desliza" }),
  K(7, "Faça hoje!", campo("ouro"), (t) => g(540, 700, 1.4 * pop(t, 0.05, 0.4), folhinha("19", "ABRIL", OURO, 1.1, S(t * 3) * 2)) + povo(t, [["menino", 215, 2.2], ["mulher2", 860, 1.8]], () => ({ cara: "riso", olhar: 0.6, cima: 0.6, pose: "peito" })), { tr: "sobe", som: [[0.1, "passaros"]] }),
  { f: 8, ...fecho((t, d) => ceuLuz("ouro", 700, 900)([540, 820, 1.06], t) + expedito(540, 1420, 2.7, t, { elmo: 0, cima: 0.3, pose: "ora" }), "O santo de cada dia no app."), t: "Santo Expedito, rogai por nós!" },
];
