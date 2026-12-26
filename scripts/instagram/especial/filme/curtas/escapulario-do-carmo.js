// inclui: pecas-maio-2.js
const TITULO = "O escapulário do Carmo";
const ruaDaVila = casario("dia");
const planos = [
  { f: 0, t: "O escapulário dá sorte?", limpo: 1, som: [[0.2, "vento"]], d: abertura("O escapulário", "dá sorte?", (t, d) => {
    const c = zu(t, d, 1, 1.07, 540, 960);
    return ceuLuz("ouro", 1000, 900)([c[0], c[1] - 160, c[2]], t) + cam(c, g(540, 1290, 1.2, escapulario(t)) + P("menino", 170, 1720, 2, t, { cara: "surpresa", olhar: 0.5, cima: 0.8, pose: "maos" }) + P("menina", 910, 1720, 2, t, { dir: -1, cara: "surpresa", olhar: 0.5, cima: 0.8, pose: "maos" }));
  }, MM) },
  K(1, "Ele não é um amuleto, não!", casaDe(0), (t) => P("idosa", 540, 1260, 3, t, { cara: "feliz", fala: 1, olhar: S(t * 7) * 0.4, pose: "nega" }), { tr: "funde" }),
  K(1, "São dois pedacinhos de pano marrom", ceuLuz("ouro", 700, 900), (t) => g(540, 860, 1.9, escapulario(t)), { z: [1, 1.12, 540, 800], tr: "desliza" }),
  K(1, "que lembram a roupa dos carmelitas,", ladrilho(), (t) => carmelita("homem", 330, 1260, 2.5, t, { cara: "riso", olhar: 0.3, pose: "maos" }) + carmelita("mulher", 750, 1260, 2.5, t, { dir: -1, cara: "riso", olhar: 0.3, pose: "maos" }), { tr: "desliza" }),
  K(1, "a família de Nossa Senhora do Carmo.", ceuLuz("ouro", 700, 900), (t) => senhoraDoCarmo(540, 1245, 2.5, t) + carmelita("homem", 180, 1270, 1.8, t, { cara: "reza", olhar: 0.5, cima: 0.4, pose: "ora" }) + carmelita("mulher", 900, 1270, 1.8, t, { dir: -1, cara: "reza", olhar: 0.5, cima: 0.4, pose: "ora" }), { ...LARGO, tr: "luz", som: [[0.1, "coro"]] }),
  K(2, "Quem usa diz, mesmo sem falar:", ruaDaVila, (t) => comEscapulario("homem2", 540, 1265, 3, t, { cara: "feliz", olhar: 0.2 }), { tr: "desliza" }),
  K(2, "Maria, eu sou seu filho!", campo("ouro"), (t) => mariaDe(380, 1260, 2.7, t, { cara: "riso", olhar: 0.6, cima: -0.2, pose: "abraca" }) + comEscapulario("menino", 730, 1300, 2.7, t, { dir: -1, cara: "riso", olhar: 0.5, cima: 0.4 }), { tr: "funde", som: [[0.1, "risada"]] }),
  K(3, "Ele faz lembrar também o Batismo,", nave(ALVO), (t) => presbitero(1, 300, 1255, 2.4, t, { cara: "feliz", olhar: 0.6, pose: "maos" }) + g(560, 1240, 1.1, pia(t)) + P("mulher", 840, 1265, 2.2, t, { dir: -1, cara: "feliz", olhar: 0.5, pose: "colo", colo: { acordado: 1 } }), { ...LARGO, tr: "desliza", som: [[0.1, "agua"]] }),
  K(3, "quando a gente se vestiu de Cristo.", ceuLuz("ouro", 700, 900), (t) => clarao(540, 760, 520, 0.9) + P("jesus", 540, 1240, 2.8, t, { cara: "riso", cima: -0.3, pose: "abre" }) + [["menina2", 250], ["menino2", 830]].map(([p, x], i) => P(p, x, 1310, 2.3, t, { dir: i ? -1 : 1, cara: "riso", olhar: 0.4, cima: 0.4, pose: "ora", roupa: { tunica: "#fffdf4", manto: "#fffdf4", faixa: "#e8dcc0" } })).join(""), { tr: "luz", som: [[0.1, "coro"]] }),
  K(4, "Usar e não rezar não adianta.", casaDe(0), (t) => comEscapulario("homem", 540, 1265, 3, t, { cara: "surpresa", olhar: S(t * 4) * 0.6 }), { tr: "desliza" }),
  K(4, "É Jesus quem salva. O pano diz:", campo("ouro"), (t) => clarao(720, 640, 460, 0.9) + g(720, 1190, 1.3, cristoNaCruz(1, t)) + comEscapulario("mulher2", 290, 1265, 2.3, t, { cara: "feliz", olhar: 0.6, cima: 0.7 }), { ...LARGO, tr: "funde" }),
  K(4, "quero rezar, amar e seguir Jesus.", campo("dia"), (t) => P("jesus", 720 + t * 24, 1250, 2.6, t, { cara: "feliz", olhar: -0.4, anda: "anda" }) + comEscapulario("mulher2", 420 + t * 24, 1265, 2.2, t, { cara: "riso", olhar: 0.6, cima: 0.2 }) + comEscapulario("menino", 190 + t * 24, 1300, 2.3, t, { cara: "riso", olhar: 0.6, cima: 0.3 }), { ...LARGO, tr: "desliza", som: [[0.1, "passos"]] }),
  K(5, "Quer receber? Procure um padre:", nave(ALVO), (t) => alva(330, 1260, 2.6, t, { cara: "riso", olhar: 0.5, pose: "maos", roupa: { estola: OURO } }) + P("menina", 760, 1300, 2.6, t, { dir: -1, cara: "riso", olhar: 0.5, cima: 0.4, pose: "maos" }), { tr: "desliza" }),
  K(5, "ele explica, dá a bênção e coloca em você.", nave(ALVO), (t) => clarao(480, 760, 300, 0.7) + alva(740, 1260, 2.6, t, { cara: "feliz", olhar: -0.6, pose: "abencoa", roupa: { estola: OURO } }) + comEscapulario("menina", 290, 1300, 2.5, t, { cara: "feliz", olhar: 0.4, cima: 0.3 }), { tr: "funde" }),
  K(6, "Se já usa, reze a Maria todo dia.", casaDe(1), (t) => clarao(540, 820, 460, 0.6) + comEscapulario("menino", 540, 1300, 3.2, t, { cara: "reza", cima: 0.4, pose: "ora" }), { tr: "funde" }),
  { f: 7, ...fecho((t, d) => ceuLuz("ouro", 700, 900)([540, 820, 1.06], t) + senhoraDoCarmo(540, 1430, 2.8, t), "O mês de Maria, dia a dia, no app."), t: "Nossa Senhora do Carmo, rogai por nós!" },
];
