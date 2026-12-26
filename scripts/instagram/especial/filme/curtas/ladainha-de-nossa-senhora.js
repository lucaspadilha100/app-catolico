// inclui: pecas-maio-2.js
const TITULO = "A Ladainha de Nossa Senhora";
const medalha = (c) => `<circle r="104" fill="#000" opacity=".12" cx="5" cy="8"/><circle r="104" fill="#3e72bd"/><circle r="104" fill="none" stroke="#f6c95c" stroke-width="12"/>` + c;
const SINAIS_DELA = [
  (t) => g(0, 62, 0.92, rosa(t, 1)),
  (t) => clarao(0, 0, 90, 0.9) + estrelinha(0, 0, 2.7 + 0.2 * S(t * 4), S(t) * 8),
  (t) => clarao(0, 0, 80, 0.9) + `<path d="M-46 62 V-14 Q-46 -66 0 -66 Q46 -66 46 -14 V62Z" fill="#fff3b8" stroke="#f6c95c" stroke-width="9"/><path d="M0 -60 V62" stroke="#f6c95c" stroke-width="6"/>`,
  (t) => g(0, 0, 0.62, pombaVoa(0, 0, 1, t)),
  (t) => g(0, 30, 1, coroaDela()),
  (t) => `<path d="M0 54 C-74 6 -60 -56 0 -24 C60 -56 74 6 0 54Z" fill="#fff"/>`,
];
const trouxa = g(20, 6, 1, `<path d="M-50 0 Q-56 56 0 60 Q56 56 50 0 Q0 -26 -50 0Z" fill="#c9705a"/><path d="M-16 -10 L0 -34 L16 -10" stroke="#a84f3f" stroke-width="10" fill="none" stroke-linecap="round"/>`);
const estradaDeTarde = (c, t) => estrada(c, t, "tarde");
const planos = [
  { f: 0, t: "Por que Maria tem tantos nomes na Ladainha?", limpo: 1, som: [[0.2, "coro"]], d: abertura("A Ladainha de", "Nossa Senhora", (t, d) => {
    const c = zu(t, d, 1, 1.07, 540, 960);
    return ceuLuz("ouro", 1000, 900)([c[0], c[1] - 160, c[2]], t) + cam(c, rainhaMae(540, 1650, 2.8, t, { pose: "ora" }) + [[165, 950, 0], [915, 950, 1], [150, 1210, 2], [930, 1210, 3], [165, 1460, 4], [915, 1460, 5]].map(([x, y, i]) => g(x, y + S(t * 2 + i) * 12, 0.95 * pop(t, 0.1 + i * 0.08, 0.4), medalha(SINAIS_DELA[i](t)))).join(""));
  }, MM) },
  K(1, "Ladainha é uma oração de vai e vem:", nave(ALVO), (t) => P("mulher", 260, 1260, 2.4, t, { cara: "feliz", fala: t < 1.3 ? 1 : 0, olhar: 0.6, pose: "maos" }) + povo(t, [["menino", 590, 2.1], ["idosa", 750, 1.8], ["menina2", 905, 2]], () => ({ cara: "feliz", fala: t > 1.3 ? 1 : 0, olhar: 0.6, pose: "ora" })), { ...LARGO, tr: "desliza" }),
  K(1, "um diz o nome, e todos respondem:", casaDe(0), (t) => P("idoso", 280, 1260, 2.4, t, { cara: "feliz", fala: 1, olhar: 0.6, pose: "maos", mao: g(-44, 40, 0.6, terco(1, S(t * 2) * 5)) }) + povo(t, [["mulher2", 590, 2], ["menina", 800, 2.3]], () => ({ cara: "feliz", olhar: 0.6, pose: "ora" })), { tr: "funde" }),
  K(1, "rogai por nós!", ceuLuz("ouro", 700, 900), (t) => povo(t, [["idosa", 200, 1.9], ["menino2", 420, 2.3], ["menina", 660, 2.3], ["homem", 880, 1.9]], () => ({ cara: "riso", fala: 1, cima: 0.7, pose: "ora" }), 1250), { ...LARGO, tr: "luz", som: [[0.1, "coro"]] }),
  K(2, "Cada nome é uma flor para a mãe:", campo("dia"), (t) => mariaDe(540, 1255, 2.7, t, { cara: "riso", pose: "oferece", mao: g(4, 40, 0.62, flor(t, 1, "#e8637a") + g(-26, 4, 0.9, flor(t, 2, "#fff"), -14) + g(26, 4, 0.9, flor(t, 3, "#f6c95c"), 14)) }) + povo(t, [["menina2", 200, 2.2], ["menino", 850, 2.1]], () => ({ cara: "riso", olhar: 0.5, cima: 0.4, pose: "oferece", mao: g(6, 40, 1, flor(t, 4, "#f2a0b0")) })), { tr: "desliza" }),
  K(2, "Rosa mística, Estrela da manhã,", ceuLuz("ouro", 760, 900), (t) => [1, 0].map((i, k) => g(300 + k * 480, 600, 1.9 * pop(t, 0.1 + k * 0.7, 0.45), medalha(SINAIS_DELA[k](t)))).join("") + P("menina", 540, 1320, 2.5, t, { cara: "riso", cima: 0.8, pose: "maos" }), { tr: "sobe" }),
  K(2, "Porta do céu, Rainha da paz...", ceuLuz("dia", 760, 900), (t) => [2, 3].map((i, k) => g(300 + k * 480, 600, 1.9 * pop(t, 0.1 + k * 0.7, 0.45), medalha(SINAIS_DELA[i](t)))).join("") + P("menino2", 540, 1330, 2.5, t, { cara: "riso", cima: 0.8, pose: "maos" }), { tr: "sobe" }),
  K(3, "E tem um que combina com hoje:", campo("ouro"), (t) => g(540, 700, 1.7 * pop(t, 0, 0.45), folhinha(24, "maio", "#3e72bd", 1, S(t * 2) * 2)) + povo(t, [["menino", 200, 2.2], ["menina2", 880, 2.2]], () => ({ cara: "riso", olhar: 0.5, cima: 0.5, pose: "maos" })), { tr: "desliza" }),
  K(3, "Auxílio dos cristãos!", ceuLuz("ouro", 700, 1000), (t) => auxiliadora(540, 1260, 2.7, t), { z: [1, 1.12, 540, 800], tr: "luz", som: [[0.1, "coro"]] }),
  K(4, "A lista ainda cresce, sabia?", casaDe(0), (t) => P("menino2", 760, 1300, 2.9, t, { dir: -1, cara: "surpresa", olhar: 0.5, cima: 0.5, pose: "maos" }) + g(340, 760, 1.35, rolo(t, 1, 1, 6)), { tr: "desliza" }),
  K(4, "O Papa Francisco pôs mais três:", pracaSaoPedro("dia"), (t) => papa(540, 1255, 2.9, t, { cara: "riso", fala: 1, pose: "abre", k: 5 }), { tr: "desliza" }),
  K(4, "Mãe de misericórdia, Mãe da esperança", campo("ouro"), (t) => mariaDe(540, 1255, 2.7, t, { cara: "feliz", olhar: 0.2, pose: "abraca" }) + P("menino", 760, 1300, 2.3, t, { dir: -1, cara: "feliz", olhar: 0.5, cima: 0.4, pose: "peito" }) + P("idosa", 250, 1270, 2, t, { cara: "feliz", olhar: 0.5, pose: "ora" }), { tr: "funde" }),
  K(4, "e Conforto dos migrantes.", estradaDeTarde, (t) => mariaDe(250, 1255, 2.4, t, { cara: "feliz", olhar: 0.6, pose: "aponta" }) + P("homem", 560, 1265, 2.2, t, { cara: "feliz", olhar: 0.3, pose: "carrega", mao: trouxa }) + P("mulher2", 790, 1265, 2.1, t, { cara: "feliz", olhar: -0.4, pose: "maos" }) + P("menina2", 915, 1300, 1.9, t, { dir: -1, cara: "riso", olhar: 0.4, pose: "maos" }), { ...LARGO, tr: "desliza" }),
  K(5, "A ladainha começa e termina em Deus.", ceuLuz("ouro", 600, 900), (t) => clarao(540, 640, 480, 0.9) + g(540, 1200, 1.3, crucifixo(1, t)) + mariaDe(220, 1265, 2.1, t, { olhar: 0.6, cima: 0.5, pose: "ora" }) + P("menino", 860, 1300, 2.4, t, { dir: -1, cara: "reza", cima: 0.4, pose: "ora" }), { tr: "funde" }),
  K(5, "Maria pede por nós a Jesus.", ceuLuz("ouro", 700, 900), (t) => mariaDe(310, 1260, 2.5, t, { fala: 1, olhar: 0.6, cima: 0.2, pose: "ora" }) + P("jesus", 760, 1250, 2.7, t, { dir: -1, cara: "riso", olhar: 0.5, pose: "maos" }), { tr: "luz", som: [[0.1, "coro"]] }),
  K(6, "Escolha um nome e reze com ele hoje!", casaDe(1), (t) => clarao(540, 820, 460, 0.6) + comTerco("menina", 540, 1300, 3.3, t, { cara: "reza", cima: 0.2 }), { tr: "funde" }),
  { f: 7, ...fecho((t, d) => ceuLuz("ouro", 700, 900)([540, 820, 1.06], t) + mariaDe(540, 1430, 3, t, { cara: "feliz", pose: "ora" }), "A Ladainha está no app."), t: "Auxílio dos cristãos, rogai por nós!" },
];
