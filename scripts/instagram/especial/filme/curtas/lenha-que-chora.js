// inclui: pecas-dezembro-1.js
const TITULO = "A lenha chora antes de pegar fogo!";
const noFogo = (u, s = 1.25) => (t) => g(540, 1080, s, tora(u, t));
const planos = [
  { f: 0, t: "A lenha chora antes de pegar fogo!", limpo: 1, som: [[0.2, "agua"], [0.9, "vento"]], d: inicio("A lenha chora", "antes de pegar fogo!", lareira(() => "", { cruz: 0 }), (t) => g(500, 1205, 1.25, tora(0.1, t)) + g(500, 1285, 0.8, labaredas(t, 1, 0.5)) + P("menina2", 540, 1880, 2.5, t, { cara: "surpresa", cima: -0.6, olhar: 0.3 + S(t * 3) * 0.2, pose: "queixo" }), SD) },
  Z12(1, "Quem reparou nisso foi São João da Cruz.", lareira((t) => g(620, 1110, 0.9, labaredas(t))), (t) => joaoDaCruz(300, 1410, 3, t, { cara: "riso", olhar: 0.6, cima: 0.1, pose: "aponta" }), "funde", null, [1, 1.1, 540, 940]),
  Z12(1, "Põe a lenha verde no fogo...", lareira((t) => g(540, 1130, 0.8, labaredas(t, 1, 0.6)) + noFogo(0.1, 1.15)(t)), () => "", "corte", "batida", [1, 1.18, 540, 1000]),
  Z12(2, "Ela solta água: parece que chora!", lareira(() => ""), (t) => g(430, 1000, 2, tora(0.12, t)), "corte", "agua", [1, 1.16, 620, 980]),
  Z12(2, "Depois, fica preta e feia.", lareira((t) => g(540, 1130, 0.9, labaredas(t, 1, 0.6)) + noFogo(0.6, 1.3)(t) + fumacinha(540, 980, t, 8, 1.8)), () => "", "funde", "sombra", [1, 1.16, 540, 1000]),
  Z12(2, "E a gente pensa: estragou!", lareira((t) => g(540, 1110, 0.8, tora(0.6, t))), (t) => P("menino", 540, 1450, 3.7, t, { cara: "surpresa", olhar: 0.2, cima: -0.3, pose: "cobre" }), "corte"),
  Z12(3, "Mas o fogo não desistiu da lenha.", lareira((t) => g(540, 1130, 1.05, labaredas(t, 1, 0.8)) + noFogo(0.9, 1.3)(t)), () => "", "luz", "vento", [1, 1.16, 540, 1000]),
  Z12(3, "Ela vai esquentando, até virar fogo também!", lareira((t) => noFogo(1, 1.3)(t) + g(540, 1120, 1.25, labaredas(t, 1, 0.9 + 0.1 * S(t * 6)))), (t) => clarao(540, 960, 760, 0.7), "corte", "coro", [1, 1.18, 540, 960]),
  Z12(4, "É assim o amor de Deus na gente.", ceuLuz("ouro", 700, 1200), (t) => joaoDaCruz(540, 1430, 3.5, t, { cara: "feliz", cima: -0.4, pose: "peito" }) + g(545, 1130, 0.42, labaredas(t)), "luz", "coro"),
  Z12(5, "No começo, aparece o que estava escondido:", quartoDaNoite, (t) => P("homem2", 540, 1420, 3.5, t, { cara: "triste", olhar: S(t * 2) * 0.4, cima: 0.3, pose: "peito" }), "funde", "sombra"),
  Z12(5, "o orgulho, a impaciência, a preguiça.", quartoDaNoite, (t) => P("homem2", 540, 1420, 2.7, t, { cara: "triste", cima: -0.4, pose: "cobre" }) + [["orgulho", 300, 560, -5], ["impaciência", 750, 470, 5], ["preguiça", 430, 380, -3]].map(([n, x, y, r], i) => g(x, y, 0.82, cartazDeNome(n, 0, 0, t, i * 0.45, "#5a4a78"), r)).join(""), "corte", "batida", [1, 1.06, 540, 900]),
  Z12(5, "Você não piorou: é a lenha secando!", ceuLuz("madrugada", 560, 1100), (t) => joaoDaCruz(330, 1410, 3, t, { cara: "riso", fala: 1, olhar: 0.6, pose: "estende" }) + P("homem2", 780, 1410, 3, t, { dir: -1, cara: [[0, "triste"], [1.1, "riso"]], olhar: 0.5, pose: "peito" }), "luz", "coro"),
  Z12(6, "Ele escreveu poemas lindos dentro de uma prisão.", cela, (t) => joaoDaCruz(540, 1410, 3.3, t, { cara: "feliz", cima: 0.5, pose: "escreve" }) + g(540, 1230, 1.45, mesa(320, g(-40, -34, 0.5, `<g transform="scale(1 .42)">${folhaEscrita(t, 1.2, "#5a4632")}</g>`) + g(230, -26, 1.2, vela(t)))), "corte", "papel", [1, 1.12, 540, 900]),
  Z12(7, "Hoje, não desanime com os seus defeitos.", casaDe(0), (t) => P("mulher2", 540, 1430, 3.6, t, { cara: [[0, "serio"], [1, "riso"]], cima: -0.3, pose: "peito" }), "funde"),
  Z12(7, "Reze: Senhor, não desistais de mim.", quartoDaNoite, (t) => P("mulher2", 540, 1440, 3.6, t, { cara: "reza", pose: "ora" }) + clarao(540, 1120, 330, 0.9) + g(540, 1150, 0.3, labaredas(t)), "luz", "coro"),
  { f: 8, ...fecho((t) => ceuLuz("ouro", 760, 1000)([540, 820, 1.06], t) + joaoDaCruz(540, 1490, 3.3, t, { cara: "riso", pose: "ora" }) + petalas(t, 10), "O santo de cada dia, no app."), t: "São João da Cruz, rogai por nós!" },
];
