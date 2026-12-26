// inclui: 20-pecas.js
const po20 = (x, y, t) => vezes(5, (i) => { const v = (t * 2.2 + i / 5) % 1; return `<circle cx="${n1(x - 30 - v * 150)}" cy="${n1(y - 14 - v * 44 - (i % 2) * 16)}" r="${n1(16 + v * 26)}" fill="#e9dcef" opacity="${(0.6 * (1 - v)).toFixed(2)}"/>`; });
const comLuz = (x, y, s, t, o = {}) => clarao(x + 92 * s, y - 130 * s, 330, 0.9) + dama(0, x, y, s, t, { pose: "lampada", mao: g(0, 40, 0.72, lamparina(t)), cara: "triste", olhar: 0.6, ...o });

const planos = [
  N20("a", 1, "No primeiro dia da semana,", (t, d) => {
    const u = ease(t / d), c = [540, 780, lerp(1.06, 1, u)];
    return vila(c, t, "madrugada", 0.4) + noEscuro(0.55) + clarao(860, 1010, 420 * u, 0.6) + cam(c, op(0.9, g(770, 520, 1, estrelinha(0, 0, 3 + 0.4 * S(t * 3), t * 10, 1))) + comLuz(lerp(330, 470, u), 1235, 2, t, { anda: "anda" }) + P("menino", -300, 1240, 0.01, t));
  }, { tr: "luz", musica: "noite", som: [[0.3, "vento"], [0.9, "passos"]] }),
  N20("a", 1, "Maria Madalena foi ao sepulcro de manhã,", (t, d) => {
    const c = zum(t, d, 1.1, 1.2);
    return horto([540, 740, 1.25], t, "madrugada", { cruz: 60, flor: 0 }) + noEscuro(0.35) + cam(c, comLuz(500, 1350, 2.6, t, { anda: "anda", cima: -0.1 })) + letreiroP("Maria Madalena", 540, 345, t, 0.3, 104);
  }, { tr: "funde", som: [[0.4, "passos"], [1.1, "passos"]] }),
  N20("b", 1, "quando ainda estava escuro,", (t, d) => {
    const u = t / d, c = [lerp(460, 600, u), 780, 1.02], x = lerp(240, 470, u);
    return horto(c, t, "noite", { cruz: 830, flor: 0 }) + noEscuro(0.45) + cam(c, g(1190, 1165, 1.8, arvore(t, 2)) + g(-160, 1165, 1.7, arvore(t, 1)) + comLuz(x, 1230, 1.65, t, { anda: "anda" })) + `<circle cx="250" cy="370" r="58" fill="#fdf3cf"/>` + clarao(250, 370, 300, 0.4);
  }, { som: [[0.2, "vento"], [0.8, "passos"]] }),
  N20("b", 1, "e viu que a pedra tinha sido retirada do sepulcro.", (t, d) => {
    const k = d * 0.35, c = chaves(t, [[0, 360, 830, 1.2], [d * 0.7, 560, 790, 1.02], [d, 560, 790, 1.04]]);
    return horto(c, t, "madrugada", { tumulo: [780, 1150, 1.35, 1, 0.12], semCruz: 1 }) + noEscuro(0.25) + cam(c, comLuz(210, 1250, 2.15, t, { pose: "lampada", cara: [[0, "triste"], [k, "surpresa"]], olhar: 0.8, cima: 0.2 }));
  }, { tr: "funde", som: [[0.7, "sombra"]] }),
  N20("a", 2, "Correu, então,", (t, d) => {
    const x = 380 + t * 210, c = [500 + t * 150, 780, 1.05];
    return horto(c, t, "madrugada", { semCruz: 1 }) + noEscuro(0.15) + cam(c, po20(x - 90, 1240, t) + dama(0, x, 1240, 2.5, t, { anda: "corre", cara: "surpresa", lagrima: 1, olhar: 0.7 }));
  }, { tr: "desliza", musica: "caminho", som: [[0.1, "passos"], [0.6, "passos"]] }),
  N20("a", 2, "e foi ao encontro de Simão Pedro", (t, d) => {
    const u = sai(t / 1), c = zum(t, d, 1.02, 1.09);
    return cenaculoNoite(c, t, { escuro: 0.3 }) + cam(c, clarao(700, 900, 460, 0.6) + g(1090, 1240, 1.5, lamparina(t)) + dama(0, lerp(-260, 270, u), 1245, 2.25, t, { anda: u < 0.97 ? "corre" : 0, pose: u < 0.97 ? undefined : "maos", cara: "surpresa", olhar: 0.8 }) + D("pedro", 730, 1240, 2.35, t, { dir: -1, pose: [[0, "queixo"], [0.8, "peito"]], cara: [[0, "triste"], [0.8, "surpresa"]], olhar: 0.7 }));
  }, { tr: "funde", som: [[0, "porta"], [0.4, "passos"]] }),
  N20("a", 2, "e do outro discípulo, a quem Jesus amava,", (t, d) => {
    const c = chaves(t, [[0, 420, 800, 1.1], [d * 0.6, 640, 800, 1.1], [d, 650, 800, 1.13]]);
    return cenaculoNoite(c, t, { escuro: 0.3 }) + cam(c, clarao(780, 880, 460, 0.8) + D("pedro", 330, 1240, 2.25, t, { dir: -1, pose: "peito", cara: "surpresa", olhar: 0.7 }) + dama(0, 20, 1250, 2.1, t, { pose: "maos", cara: "surpresa", lagrima: 1, olhar: 0.7 }) + D("joao", 770, 1245, 2.4, t, { dir: -1, ajoelha: [[0.7, 1], [1.1, 0]], pose: "ora", cara: [[0, "triste"], [1.1, "surpresa"]], olhar: 0.6 }) + g(1080, 1240, 1.5, lamparina(t)));
  }),
  N20("b", 2, "e lhes disse: “Levaram o Senhor do sepulcro,", (t, d) => {
    const c = zum(t, d, 1.02, 1.09, 540, 770);
    return cenaculoNoite([540, 760, 1.2], t, { escuro: 0.25 }) + clarao(540, 820, 640, 0.6) + cam(c, D("pedro", -40, 1340, 2.45, t, { pose: "queixo", cara: "surpresa", olhar: 0.7 }) + D("joao", 1120, 1340, 2.45, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }) + dama(0, 540, 1400, 2.85, t, { pose: [[0, "maos"], [0.8, "ombros"]], cara: "triste", lagrima: 1, fala: [[0, 0], [0.7, 1]], olhar: [[0, -0.5], [1.1, 0.5]] }));
  }, { som: [[0.7, "batida"]] }),
  N20("b", 2, "e não sabemos onde o puseram.”", (t, d) => {
    const c = zum(t, d, 1, 1.08);
    return cenaculoNoite(c, t, { escuro: 0.3 }) + cam(c, clarao(540, 960, 520, 0.6) + dama(0, 540, 1250, 2.35, t, { pose: "nosOlhos", cara: "triste", lagrima: 1, fala: [[0, 1], [d - 0.6, 0]], cima: -0.3 }) + D("pedro", 200, 1245, 2.3, t, { pose: [[0, "peito"], [0.9, "leva"]], cara: "surpresa", olhar: [[0, 0.7], [0.9, 0.2]] }) + D("joao", 890, 1245, 2.25, t, { dir: -1, pose: "noPeito", cara: "surpresa", olhar: 0.7 }) + D("andre", -60, 1235, 2, t, { pose: "maos", cara: "surpresa", olhar: 0.7 }) + D("tiago", 1140, 1235, 2, t, { dir: -1, pose: "peito", cara: "surpresa", olhar: 0.7 }));
  }),
  N20("a", 3, "Pedro e o outro discípulo saíram, então,", (t, d) => {
    const u = ease(t / (d * 0.8)), c = [540, 780, 1.04];
    return vila(c, t, "madrugada", 0.4) + op(ease(t / d), vila(c, t, "ouro")) + cam(c, g(300, 1140, 1.9, casa(420, 440, "#d8c4b4")) + `<path d="M210 1140 V850 Q300 760 390 850 V1140Z" fill="#6b4426"/><path d="M222 1140 V858 Q300 780 378 858 V1140Z" fill="#ffd98a"/>` + dama(0, 80, 1225, 1.85, t, { pose: "leva", cara: "triste", lagrima: 1, olhar: 0.8 }) + D("joao", lerp(320, 860, u), 1230, 2.1, t, { anda: "corre", cara: "surpresa", olhar: 0.7 }) + D("pedro", lerp(300, 580, u), 1250, 2.15, t, { anda: "corre", cara: "surpresa", olhar: 0.7 }));
  }, { tr: "desliza", som: [[0, "porta"], [0.4, "passos"]] }),
  N20("a", 5, "Abaixando-se, viu os lençóis postos no chão,", (t, d) => {
    const c = chaves(t, [[0, 60, 860, 1.12], [d * 0.45, 60, 860, 1.12], [d, 460, 900, 1.05]]);
    return dentro(c, t, { semPanos: 1, luz: 0.7 }) + cam(c, feixe(300, 500, 700, 1200, 90, 330, 0.5) + clarao(700, 1140, 420, 0.8) + panosNoChao + D("joao", -190, 1235, 2.05, t, { pose: "agachado", inclina: 12, tomba: 9, cara: "surpresa", olhar: 0.8, cima: -0.4 }));
  }, { tr: "funde", som: [[0.5, "vento"]] }),
  N20("a", 5, "mas não entrou.", (t, d) => {
    const c = zum(t, d, 1.04, 1.1, 480, 800);
    return horto(c, t, "ouro", { tumulo: [780, 1155, 1.5, 1, 0.4], semCruz: 1 }) + cam(c, D("joao", lerp(520, 330, sai(t / 0.8)), 1245, 2.35, t, { pose: "noPeito", cara: "surpresa", olhar: [[0, 0.7], [0.9, -0.6]], cima: 0.1 }));
  }),
  N20("a", 7, "e o lenço que tinha estado sobre a cabeça de Jesus,", (t, d) => {
    const c = chaves(t, [[0, 640, 900, 1], [d, 900, 880, 1.16]]);
    return dentro(c, t, { semPanos: 1, luz: 0.8 }) + cam(c, feixe(860, 160, 1130, 1000, 70, 260, 0.6) + clarao(1130, 950, 360, 0.95) + panosNoChao + g(1130, 992, 1.35, lenco20()) + D("pedro", 470, 1300, 2.3, t, { pose: "leva", cara: "surpresa", olhar: 0.8, cima: 0.1 }));
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  N20("a", 7, "que não estava com os lençóis,", (t, d) => {
    const c = chaves(t, [[0, 640, 1010, 1.35], [d, 720, 1000, 1.3]]);
    return dentro(c, t, { semPanos: 1, luz: 0.9 }) + cam(c, clarao(700, 1130, 460, 0.95) + panosNoChao + vezes(9, (i) => { const v = (t * 0.25 + i / 9) % 1; return `<circle cx="${n1(500 + i * 52 + S(t + i) * 16)}" cy="${n1(1130 - v * 330)}" r="${n1(4 + sem(i) * 5)}" fill="#fff6d2" opacity="${(0.9 * S(v * PI)).toFixed(2)}"/>`; }));
  }),
  N20("a", 7, "mas dobrado num lugar à parte.", (t, d) => {
    const c = zum(t, d, 1.25, 1.45, 1120, 900);
    return dentro(c, t, { semPanos: 1, luz: 0.8 }) + cam(c, clarao(1120, 940, 480, 1) + raios(1120, 930, 560, t, 22, 0.35) + g(1120, 992, 1.9, lenco20()) + vezes(7, (i) => { const v = (t * 0.25 + i / 7) % 1; return `<circle cx="${n1(960 + i * 54 + S(t + i) * 16)}" cy="${n1(930 - v * 260)}" r="${n1(4 + sem(i) * 4)}" fill="#fff6d2" opacity="${(0.9 * S(v * PI)).toFixed(2)}"/>`; }));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  N20("a", 9, "Porque ainda não tinham compreendido a Escritura,", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return dentro([700, 780, 1.1], t, { semPanos: 1, semLeito: 1, luz: 0.7 }) + cam(c, clarao(540, 960, 620, 0.8) + D("pedro", 200, 1290, 2.45, t, { pose: "queixo", cara: "surpresa", olhar: 0.7, cima: -0.4 }) + D("joao", 880, 1290, 2.45, t, { dir: -1, pose: "noPeito", cara: "feliz", olhar: 0.6, cima: 0.5 }) + g(540, 940, 1.25, rolo(t, 1, ease(t / 0.8))));
  }, { tr: "funde", musica: "sereno" }),
  N20("a", 9, "segundo a qual ele devia ressuscitar dos mortos.", (t, d) => {
    const u = sai(t / 1.3), c = zum(t, d, 1.05, 1);
    return noiteAntiga(c, t, { semArvore: 1 }) + clarao(540, 760, 1000 * u, 0.95) + raios(540, 700, 1500 * u, t, 30, 0.55) + cam(c, sepulcro(540, 1200, 1.25, u, t, 0.9 * u) + op(u, jesus(520, lerp(1230, 1195, u), 2.1, t, { pose: "acolhe", cara: "feliz", cima: 0.3, luz: 0.8 })) + autor("isaias", -20, 1290, 2, t, { pose: "leva", cara: "sereno", fala: 1, olhar: 0.7 }) + autor("davi", 1100, 1290, 2, t, { dir: -1, pose: "noPeito", cara: "sereno", olhar: 0.7 }));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  N20("a", 10, "Os discípulos voltaram, então, para casa.", (t, d) => {
    const u = t / d, c = vai(t, d, 480, 600, 1.03), x = lerp(230, 480, u);
    return vila(c, t, "ouro") + cam(c, D("pedro", x, 1245, 2.2, t, { anda: "anda", pose: "queixo", cara: "surpresa", olhar: 0.4 }) + D("joao", x + 280, 1230, 2.15, t, { anda: "anda", pose: "noPeito", cara: "riso", olhar: [[0, 0.5], [1.2, -0.6]], cima: 0.4 }) + g(1010, 1250, 1, galinha(t, 0, { bica: 14 }))) + bando(260 + 300 * u, 390, t, 4, "#fff");
  }, { tr: "funde", som: [[0.2, "passos"], [0.9, "passaros"]] }),
];
