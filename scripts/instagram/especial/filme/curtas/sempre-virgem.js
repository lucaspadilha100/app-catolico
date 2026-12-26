// inclui: pecas-maio-1.js
const TITULO = "Jesus tinha irmãos?";
const abrao = (x, y, s, t, o = {}) => P("idoso", x, y, s, t, { k: 1.4, cara: "feliz", ...o, roupa: { tunica: "#e9d3a4", manto: "#a86a3a", faixa: "#6b3f12", ...o.roupa } });
const lo = (x, y, s, t, o = {}) => P("homem2", x, y, s, t, { k: 3.6, cara: "feliz", ...o, roupa: { tunica: "#7fae7a", manto: "#4f7d4c", faixa: "#e6c98e", pele: 1, cabelo: "#3a2415", ...o.roupa } });
const parentes = (t, y, s, xs, o = {}) => fila(t, [4, 5, 7, 8].slice(0, xs.length), xs[0], xs[xs.length - 1], y, s, () => ({ cara: "feliz", ...o }));
const planos = [
  { f: 0, t: "Jesus tinha irmãos? Olha a Bíblia!", limpo: 1, som: [[0.2, "passaros"]], d: abertura("Jesus tinha", "irmãos?", (t, d) => {
    const c = zu(t, d, 1, 1.07, 540, 960);
    return nazare("ouro")([c[0], c[1] - 260, c[2]], t) + cam(c, `<rect x="-900" y="1290" width="2900" height="1300" fill="#d9c08a"/>` + clarao(540, 1200, 520, 0.7) + mariaDe(320, 1640, 2.6, t, { cara: "feliz", olhar: 0.5, pose: "peito" }) + P("jesus", 770, 1650, 2.6, t, { dir: -1, cara: "feliz", olhar: 0.4, pose: "maos" }));
  }, MM) },
  K(1, "O Evangelho fala dos “irmãos” dele.", sinagoga, (t) => clarao(540, 620, 460, 0.8) + g(540, 640, 1.3 * pop(t, 0, 0.4), livro(1, t)) + povo(t, [["homem", 260, 2.1], ["mulher", 820, 2.1]], () => ({ cara: "surpresa", olhar: 0.5, pose: "peito" })), { tr: "desliza", som: [[0.2, "pagina"]] }),
  K(1, "Na Bíblia, irmão também é parente.", campo("ouro"), (t) => povo(t, [["idoso", 190, 2.1], ["homem2", 540, 2.3], ["homem", 890, 2.2]], () => ({ cara: "riso", olhar: 0.3, pose: "maos" })), { tr: "funde" }),
  K(2, "Abraão disse a Ló: “somos irmãos”.", (c, t) => colinas(c, t, "ouro"), (t) => abrao(320, 1250, 2.6, t, { olhar: 0.6, fala: 1, cara: "feliz", pose: "maos" }) + lo(770, 1250, 2.5, t, { dir: -1, olhar: 0.6, pose: "peito" }), { tr: "desliza" }),
  K(2, "E Ló era sobrinho dele!", (c, t) => colinas(c, t, "ouro"), (t) => lo(540, 1260, 2.8, t, { cara: "riso", pose: "acena" }) + abrao(180, 1230, 1.9, t, { olhar: 0.6, pose: "ergue", cara: "riso" }), { z: [1, 1.12, 540, 800], tr: "funde", som: [[0.2, "batida"]] }),
  K(3, "Tiago e José, chamados irmãos de Jesus,", nazare("dia"), (t) => parentes(t, 1250, 2.5, [320, 770], { olhar: 0.3, pose: "maos" }), { tr: "desliza" }),
  K(3, "eram filhos de outra Maria.", campo("ouro"), (t) => P("idosa", 540, 1260, 2.5, t, { cara: "feliz", pose: "maos" }) + fila(t, [4, 5], 190, 890, 1240, 2.2, (i) => ({ cara: "feliz", olhar: i ? -0.5 : 0.5, pose: "peito" })), { tr: "funde" }),
  K(3, "Ela seguia Jesus e foi ao túmulo!", (c, t) => jardim(c, t, "madrugada", { tumulo: [780, 1130, 0.9, 1] }), (t) => P("idosa", 330, 1260, 2.4, t, { cara: "surpresa", olhar: 0.6, anda: "anda", pose: "jarro", mao: g(-40, 0, 1, jarro("#e6c98e", 0.6)) }) + clarao(780, 960, 300, 0.8), { tr: "desliza", som: [[0.2, "passos"]] }),
  K(4, "Jesus é o único filho de Maria.", ceuLuz("ouro", 760, 900), (t) => clarao(540, 900, 560, 0.8) + mariaDe(350, 1250, 2.7, t, { cara: "riso", olhar: 0.6, cima: -0.3, pose: "maos" }) + jesusPequeno(770, 1290, 2.9, t, { dir: -1, cara: "riso", olhar: 0.6, cima: 0.4, pose: "alegria" }), { tr: "luz", som: [[0.1, "coro"]] }),
  K(5, "Ele veio pelo Espírito Santo,", casaDe(0), (t) => raios(540, 400, 700, t, 22, 0.4) + g(540, 380, 1, espirito(t, 1.2)) + maezinha(540, 1280, 2.6, t, { cara: "feliz", cima: 0.8, pose: "peito" }), { tr: "funde", som: [[0.1, "coro"]] }),
  K(5, "e Maria foi virgem a vida inteira.", campo("ouro"), (t) => vezes(4, (i) => g([110, 260, 820, 970][i], 1240, 1.5, lirios(t))) + mariaDe(540, 1260, 2.9, t, { cara: "feliz", cima: 0.4, pose: "ora" }), { z: [1, 1.12, 540, 800], tr: "luz" }),
  K(6, "Porque ela se deu toda a Deus.", ceuLuz("dia", 500, 900), (t) => lampadaDoPai(540, 210, t, 0.9) + mariaDe(540, 1260, 2.8, t, { cara: "riso", cima: 0.7, pose: "abre" }), { tr: "funde" }),
  K(6, "É a fé que a Igreja sempre guardou.", pracaSaoPedro("dia"), (t) => papa(540, 1250, 2.4, t, { cara: "feliz", pose: "maos" }) + povo(t, [["mulher2", 170, 2], ["homem", 910, 2]], () => ({ cara: "riso", olhar: 0.5, pose: "peito" })), { tr: "desliza", som: [[0.2, "coro"]] }),
  K(7, "E nós também somos filhos dela!", campo("dia"), (t) => mariaDe(540, 1200, 2.6, t, { cara: "riso", pose: "abre" }) + povo(t, [["menino2", 170, 2.2], ["menina", 385, 2.2], ["menino", 700, 2.2], ["menina2", 915, 2.2]], () => ({ cara: "riso", pose: "alegria" }), 1300), { tr: "sobe", som: [[0.2, "coro"]] }),
  K(7, "Conte a ela hoje como foi o seu dia.", casaDe(1), (t) => clarao(740, 780, 480, 0.8) + cantinho(750, 1230, 1.3, t) + P("menino2", 280, 1300, 2.9, t, { cara: "feliz", olhar: 0.5, cima: 0.3, fala: 1, pose: "maos" }), { tr: "funde" }),
  { f: 8, ...fecho((t, d) => ceuLuz("ouro", 700, 900)([540, 820, 1.06], t) + mariaDe(540, 1430, 3, t, { cara: "feliz", pose: "abre" }), "O mês de Maria, dia a dia, no app."), t: "Virgem Maria, nossa Mãe, rogai por nós!" },
];
