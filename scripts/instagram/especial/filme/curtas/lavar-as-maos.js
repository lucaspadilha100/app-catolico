// inclui: pecas-abril-2.js
const TITULO = "O padre lava as mãos";
const CIRILO = (x, y, s, t, o = {}) => bispo(x, y, s, t, { cara: "feliz", ...o, roupa: { pele: 1, cabelo: "#d9d5cc", barba: 2, aureola: 1 } });
const fio = (x, y1, y2, t) => `<path d="M${x} ${y1} Q${n1(x + S(t * 9) * 5)} ${(y1 + y2) / 2} ${x} ${y2}" stroke="#7fcdf0" stroke-width="16" fill="none" stroke-linecap="round" opacity=".9"/>` + vezes(6, (i) => { const u = (t * 1.3 + i / 6) % 1; return gota(x + (sem(i) - 0.5) * 70, lerp(y1, y2, u), 0.9, 1.2 - u); });
const LAVA = (y, t, s) => clarao(540, y - 300, 420, 0.7) + casula(ALVO, 290, y, s * 1.1, t, { cara: "reza", olhar: 0.4, cima: -0.3, pose: "oferece" }) + P("menino2", 840, y + 24, s * 1.25, t, { dir: -1, cara: "feliz", olhar: 0.6, pose: "alto", mao: g(-4, 4, 0.72, galheta(1, 72)), roupa: { tunica: "#fffdf8", manto: "#fffdf8", faixa: "#d9c9a8" } }) + g(560, y - 45 * s, 0.48 * s, bacia(1)) + fio(568, y - 176 * s, y - 112 * s, t);
const MAOS = (t) => clarao(540, 860, 520, 0.8) + g(690, 640, 2.3, galheta(1, -72)) + fio(470, 600, 1000, t) + fio(480, 640, 1000, t + 1) + g(490, 1240, 2, bacia(1)) + respingo(480, 850, (t * 1) % 1, 0, 6, 110);
const planos = [
  { f: 0, t: "Por que o padre lava as mãos no altar?", limpo: 1, som: [[0.3, "agua"]], d: abertura("O padre", "lava as mãos", (t, d) => {
    const c = zu(t, d, 1, 1.07, 540, 960);
    return nave(ALVO)([c[0], c[1] - 160, c[2]], t) + cam(c, LAVA(1590, t, 1.95));
  }, AB) },
  K(1, "Será que a mão dele estava suja?", nave(ALVO), (t) => P("menino", 540, 1310, 3.7, t, { cara: "surpresa", olhar: [[0, -0.5], [1.1, 0.5]], cima: 0.3, pose: "procura" }), { tr: "sobe" }),
  K(1, "Não é por isso, não!", nave(ALVO), (t) => casula(ALVO, 540, 1250, 2.7, t, { cara: "riso", olhar: 0.2, pose: "nega" }), { tr: "corte", som: [[0.1, "risada"]] }),
  K(2, "São Cirilo, bispo de Jerusalém,", (c, t) => cenaculo(c, t, {}), (t) => clarao(540, 760, 560, 0.8) + CIRILO(540, 1245, 2.2, t, { fala: 1, pose: "maos" }), { tr: "funde", som: [[0.2, "coro"]] }),
  K(2, "já explicou há mais de mil e seiscentos anos:", (c, t) => cenaculo(c, t, {}), (t) => CIRILO(320, 1240, 2.05, t, { olhar: 0.6, fala: 1, pose: "prega" }) + povo(t, [["menina2", 660, 2.1], ["homem2", 850, 1.85]], () => ({ dir: -1, cara: "feliz", olhar: 0.6, cima: 0.3, pose: "ora" })), { tr: "desliza" }),
  K(2, "é sinal de um coração limpo do pecado.", ceuLuz("ouro", 700, 900), (t) => raios(540, 700, 1100, t, 22, 0.4) + coracao(540, 720, 5, t) + respingo(540, 780, (t * 0.75) % 1, 0, 16, 420), { z: [1, 1.55, 540, 720], tr: "luz", som: [[0.1, "agua"]] }),
  K(3, "Acontece depois das ofertas,", nave(ALVO, { semAltar: 0 }), (t) => noAltar(t, { cara: "feliz", cima: 0.4, pose: "maos" }) + g(620, 994, 1, calice) + `<ellipse cx="460" cy="988" rx="62" ry="13" fill="${OURO}"/>`, { tr: "funde" }),
  K(3, "ao lado do altar.", nave(ALVO), (t) => LAVA(1240, t, 2.05), { tr: "desliza", som: [[0.1, "agua"]] }),
  K(3, "A água cai, e ele pede em voz baixa:", nave(ALVO), (t) => MAOS(t), { z: [1, 1.14, 540, 860], tr: "funde", som: [[0.1, "agua"]] }),
  K(3, "Senhor, lavai o meu pecado.", ceuLuz("ouro", 420, 1000), (t) => lampadaDoPai(540, 230, t, 0.8) + casula(ALVO, 540, 1250, 2.7, t, { cara: "reza", cima: 0.3, pose: "ora" }), { tr: "luz", som: [[0.1, "coro"]] }),
  K(4, "É como no salmo: “Lava-me mais e mais", campo("tarde"), (t) => P("rei", 420, 1250, 2.6, t, { cara: "reza", cima: 0.5, pose: "peito" }) + g(800, 1160, 1, rolo(t, 1, 1)), { tr: "sobe" }),
  K(4, "da minha iniquidade.”", campo("tarde"), (t) => feixe(540, -100, 540, 1100, 100, 330, 0.6) + P("rei", 540, 1250, 2.7, t, { cara: "reza", cima: 0.7, pose: "abre" }), { tr: "funde", som: [[0.1, "agua"]] }),
  K(5, "Nessa hora, faça o mesmo pedido.", nave(ALVO), (t) => povo(t, [["mulher", 245, 2], ["menino2", 540, 2.4], ["idoso", 835, 2]], () => ({ cara: "reza", cima: 0.2, pose: "peito" })), { tr: "desliza" }),
  K(5, "E Jesus nos espera na Confissão.", nave(ROXO), (t) => clarao(540, 700, 480, 0.8) + alva(330, 1245, 2.3, t, { cara: "feliz", olhar: 0.6, pose: "estende" }) + P("homem", 780, 1255, 2.2, t, { dir: -1, cara: "reza", cima: -0.3, pose: "ora" }), { tr: "luz", som: [[0.1, "coro"]] }),
  K(6, "Hoje, quando lavar as mãos em casa,", casaDe(0), (t) => P("menina", 330, 1290, 2.9, t, { cara: "feliz", olhar: 0.6, cima: -0.2, pose: "oferece" }) + g(735, 1270, 1.25, bacia(1)) + `<path d="M600 790 H700 Q730 790 730 830" stroke="#b9c4cc" stroke-width="30" fill="none" stroke-linecap="round"/><path d="M730 846 V1050" stroke="#7fcdf0" stroke-width="22" stroke-linecap="round" opacity=".85"/>` + vezes(6, (i) => { const u = (t * 1.3 + i / 6) % 1; return gota(730 + (sem(i) - 0.5) * 90, 860 + u * 190, 1.2, 1.2 - u); }), { tr: "sobe", som: [[0.1, "agua"]] }),
  K(6, "reze também por um coração limpo.", casaDe(0), (t) => P("menina", 540, 1300, 3.4, t, { cara: "reza", cima: 0.3, pose: "ora" }) + coracao(540, 500, 1.6, t), { tr: "luz", som: [[0.1, "coro"]] }),
  { f: 7, ...fecho((t, d) => ceuLuz("ouro", 420, 1000)([540, 820, 1.06], t) + povo(t, [["mulher2", 320, 2.5], ["menino", 760, 3]], () => ({ cara: "reza", cima: 0.4, pose: "peito" }), 1430), "O Evangelho da Missa no app."), t: "Senhor, lavai o meu coração!" },
];
