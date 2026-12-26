// inclui: pecas.js
const TITULO = "A água benta na entrada";
const Q = (f, t, d, o = {}) => ({ f, t, d, ...o });
const entrada = (c, t, porta = 1) => igreja(c, t) + cam(c, porta ? `<path d="M-120 1150 V560 Q60 400 240 560 V1150Z" fill="#bfe6f5"/>${g(60, 1150, 0.7, arvore(t))}<path d="M-120 1150 V560 Q60 400 240 560 V1150" fill="none" stroke="#8a5a34" stroke-width="32"/>${clarao(60, 880, 420, 0.6)}` : "", 0.95);

const planos = [
  { f: 0, t: "Por que tem água na porta da igreja?", limpo: 1, som: [[0.9, "agua"]], d: abertura("Por que tem água", "na porta da igreja?", (t, d) => {
    const c = chaves(t, [[0, 540, 960, 1], [d, 560, 1000, 1.07]]), x = lerp(-140, 300, sai(t / 0.9));
    return entrada(c, t) + cam(c, clarao(650, 1080, 420, 0.6) + P("menino2", x, 1500, 3.2, t, { anda: t < 0.85 ? "corre" : 0, pose: t < 0.85 ? undefined : "oferece", cara: [[0, "feliz"], [0.9, "surpresa"]], olhar: 0.6, cima: -0.3 }) + g(690, 1520, 1.35, pia(t)) + respingo(640, 1110, t, 0.95, 14, 260));
  }, "Você sabia? Em desenho") },
  Q(1, "Não é para lavar as mãos!", (t, d) => {
    const c = chaves(t, [[0, 540, 860, 1.02], [d, 520, 880, 1.14]]);
    return igreja(c, t) + cam(c, P("idosa", 850, 1240, 2.6, t, { dir: -1, cara: [[0, "surpresa"], [0.9, "riso"]], olhar: 0.7, cima: -0.3, pose: [[0, "grita"], [0.8, "nega"]], k: 4 }) + g(560, 1270, 1.05, pia(t)) + P("menino2", 270, 1290, 3, t, { cara: [[0, "riso"], [0.8, "surpresa"]], olhar: [[0, 0.5], [0.7, 0.8]], cima: [[0, -0.4], [0.8, 0.3]], pose: "oferece", tomba: S(t * 14) * 2 }) + [0, 1, 2, 3, 4].map((i) => `<circle cx="${n1(430 + i * 46 + S(t * 2 + i) * 14)}" cy="${n1(900 - ((t * 90 + i * 60) % 260))}" r="${16 + (i % 3) * 9}" fill="#dff4ff" fill-opacity=".55" stroke="#fff" stroke-width="5"/>`).join("") + respingo(500, 950, t, 0.1, 10, 200));
  }, { som: [[0, "agua"], [1, "risada"]] }),
  Q(2, "A água benta lembra o nosso Batismo:", (t, d) => {
    const c = chaves(t, [[0, 540, 900, 1], [d, 540, 920, 1.14]]);
    return igreja(c, t) + cam(c, clarao(540, 820, 700, 0.9) + raios(540, 860, 900, t, 24, 0.4) + casula(ALVO, 840, 1230, 2.6, t, { dir: -1, pose: "estende", olhar: 0.5, cima: -0.4, cara: "riso" }) + P("mulher", 220, 1230, 2.5, t, { cara: "riso", olhar: 0.5, cima: -0.4, pose: "maos", k: 6 }) + g(530, 1290, 1.35, pia(t)) + g(545, 850, 2.4, nenem(t, { acordado: 1, manta: "#ffffff" }), -4) + vezes(6, (i) => { const v = (t * 1.5 + i / 6) % 1; return gota(452 + S(i * 4) * 16, 660 + v * v * 150, 1.3, 1.3 - v); }));
  }, { tr: "luz", som: [[0.2, "agua"], [0.4, "coro"]] }),
  Q(2, "o dia em que Deus nos fez seus filhos!", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1.1], [d, 540, 820, 1]]);
    return colinas(c, t, "dia") + cam(c, feixe(540, -200, 540, 1300, 90, 480, 0.75) + clarao(540, 300, 520, 0.8) + g(540, 330 + S(t * 2) * 14, 1.3, ave(t)) + [["idoso", 110, 2], ["menina", 320, 2.5], ["mulher2", 540, 2.2], ["menino", 760, 2.5], ["homem2", 960, 2]].map(([p, x, s], i) => P(p, x, 1220 + (i % 2) * 22, s, t, { k: i * 1.5 + 1, cara: "riso", cima: [[0, 0], [0.5, 0.5]], pose: [[0, "peito"], [0.4 + i * 0.1, i % 2 ? "maos" : "ora"]] })).join(""));
  }, { som: [[0.3, "passaros"]] }),
  Q(3, "Por isso, quem chega molha os dedos", (t, d) => {
    const c = chaves(t, [[0, 540, 860, 1], [d, 600, 900, 1.18]]);
    return entrada(c, t) + cam(c, P("mulher2", lerp(120, 380, sai(t / 0.7)), 1240, 2.7, t, { anda: t < 0.65 ? "anda" : 0, pose: t < 0.65 ? undefined : "oferece", olhar: 0.5, cima: -0.4, cara: "feliz" }) + g(720, 1270, 1.15, pia(t)) + (t > 0.9 ? vezes(3, (i) => { const v = ((t - 0.9) * 0.9 + i / 3) % 1; return `<ellipse cx="690" cy="928" rx="${n1(20 + v * 90)}" ry="${n1(5 + v * 17)}" fill="none" stroke="#fff" stroke-width="5" opacity="${n1(1 - v)}"/>`; }) : "") + respingo(690, 920, t, 0.85, 8, 130));
  }, { tr: "desliza", som: [[0, "passos"], [0.8, "agua"]] }),
  Q(3, "e faz o sinal da cruz,", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1], [d, 540, 800, 1.12]]);
    return igreja(c, t) + cam(c, clarao(540, 760, 700, 0.75) + benze("mulher2", 540, 1500, 3.6, t, [0.3, 0.65, 1, 1.3, 1.65], { k: 1, cara: "reza" }));
  }),
  Q(3, "agradecendo a Deus por ser batizado.", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1.02], [d, 540, 780, 1.14]]);
    return igreja(c, t) + cam(c, altar(t) + feixe(540, -200, 540, 1300, 80, 420, 0.65) + P("mulher2", 330, 1240, 2.5, t, { pose: [[0, "ora"], [0.9, "ergue"]], cima: 0.5, cara: [[0, "reza"], [0.9, "riso"]] }) + P("menino2", 600, 1260, 2.8, t, { pose: [[0, "ora"], [1.1, "alegria"]], cima: 0.4, cara: "riso", k: 3 }) + P("idosa", 850, 1240, 2.3, t, { dir: -1, pose: "ora", cara: "reza", k: 5 }));
  }, { som: [[0.5, "coro"]] }),
  Q(4, "Às vezes, o padre asperge o povo na missa:", (t, d) => {
    const c = chaves(t, [[0, 480, 820, 1], [d, 600, 820, 1.08]]), b = S(t * 5);
    return igreja(c, t) + cam(c, casula(VERDE, lerp(180, 330, t / d), 1210, 2.6, t, { anda: "anda", olhar: 0.6, cara: "feliz", pose: b > 0 ? "apontaAlto" : "estende", mao: g(0, 0, 1, `<path d="M0 0 L70 -40" stroke="${OURO}" stroke-width="13" stroke-linecap="round"/><circle cx="82" cy="-47" r="20" fill="${OURO}"/>`) }) + multidao(t, [640, 810, 980], 1230, 2.1, ["menina", "homem", "mulher"], (i) => ({ dir: -1, olhar: 0.6, cima: 0.4, cara: "riso", pose: i ? "maos" : "alegria" })) + vezes(16, (i) => { const v = (t * 1.1 + i / 16) % 1; return gota(560 + v * (240 + sem(i) * 260), 680 - 200 * S(v * PI) + v * 60, 1 + sem(i) * 0.6, 1.15 - v); }));
  }, { tr: "funde", som: [[0.3, "agua"], [1.4, "agua"]] }),
  Q(4, "é a mesma lembrança!", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1], [d, 540, 840, 1.12]]);
    return igreja(c, t) + cam(c, clarao(560, 700, 500, 0.7) + vezes(12, (i) => { const v = (t * 0.9 + i / 12) % 1; return gota(80 + sem(i) * 920, 180 + v * 800, 1.2 + sem(i + 2), 1.2 - v); }) + P("menina", 420, 1370, 3.9, t, { cara: "riso", olhar: 0.3, cima: 0.4, pose: "alegria" }) + P("homem", 850, 1330, 2.9, t, { dir: -1, cara: "riso", olhar: 0.6, pose: "peito", k: 5 }));
  }, { som: [[0.2, "risada"]] }),
  Q(5, "Não é mágica: é um sinal sagrado,", (t, d) => {
    const c = chaves(t, [[0, 540, 860, 1.02], [d, 540, 900, 1.18]]);
    return igreja(c, t) + cam(c, clarao(540, 900, 640, 0.9) + raios(540, 900, 900, t, 22, 0.4) + casula(ALVO, 800, 1230, 2.7, t, { dir: -1, fala: 1, olhar: 0.5, cima: -0.3, pose: [[0, "nega"], [0.9, "estende"]] }) + g(420, 1290, 1.4, pia(t)));
  }),
  Q(5, "unido à oração da Igreja.", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1.14], [d, 540, 800, 1]]);
    return igreja(c, t) + cam(c, altar(t) + feixe(540, -200, 540, 1250, 90, 460, 0.7) + multidao(t, [110, 325, 755, 970], 1200, 2.1, ["homem2", "idosa", "mulher", "idoso"], () => ({ cara: "reza", pose: "ora" })) + casula(ALVO, 540, 1250, 2.6, t, { cara: "reza", pose: [[0, "maos"], [0.7, "ora"]], cima: 0.3 }));
  }, { som: [[0, "coro"]] }),
  Q(6, "Você pode ter um potinho dela em casa", (t, d) => {
    const c = chaves(t, [[0, 540, 840, 1], [d, 500, 830, 1.12]]);
    return casaDentro(c, t) + cam(c, clarao(370, 820, 360, 0.7) + g(370, 860, 1.4, `<path d="M0 -150 V-60 M-34 -118 H34" stroke="#8a5a34" stroke-width="20" stroke-linecap="round"/><path d="M-70 -30 H70 Q62 44 0 48 Q-62 44 -70 -30Z" fill="#fffaf0" stroke="#c9b28c" stroke-width="6"/><ellipse cy="-30" rx="66" ry="14" fill="#5fb4dc"/><path d="M${n1(-28 + S(t * 3) * 8)} -31 q16 -6 32 0" stroke="#fff" stroke-width="5" fill="none"/>`) + P("mulher", 890, 1250, 2.5, t, { dir: -1, cara: "riso", olhar: 0.6, pose: [[0, "maos"], [0.8, "aponta"]], k: 3 }) + P("menino", 150, 1300, 2.1, t, { cima: 0.6, cara: "surpresa", olhar: 0.5, pose: "maos", k: 5 }));
  }, { tr: "desliza" }),
  Q(6, "e se benzer ao sair e ao chegar.", (t, d) => {
    const c = chaves(t, [[0, 540, 840, 1.02], [d, 540, 840, 1.12]]);
    return casaDentro(c, t) + cam(c, `<path d="M700 1140 V620 Q840 500 980 620 V1140Z" fill="#bfe6f5"/>${clarao(840, 860, 420, 0.7)}${g(840, 1140, 0.55, arvore(t))}<path d="M700 1140 V620 Q840 500 980 620 V1140" fill="none" stroke="#6b4426" stroke-width="28"/>` + benze("homem", 520, 1240, 2.6, t, [0.4, 0.8, 1.2, 1.6, 2], { k: 2, cara: "feliz" }) + benze("menina", 250, 1280, 2.8, t, [0.55, 0.95, 1.35, 1.75, 2.1], { k: 5, cara: "riso" }));
  }),
  Q(7, "E você, sabe o dia do seu Batismo?", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1], [d, 540, 840, 1.14]]);
    return casaDentro(c, t) + cam(c, P("homem2", 340, 1300, 3, t, { cara: [[0, "feliz"], [0.7, "surpresa"]], olhar: 0.6, cima: 0.3, pose: "procura", inclina: S(t * 3) * 6 }) + g(780, 800, 1.15, folhinha("?", "BATISMO", "#2f6fb0", 1, S(t * 3) * 4)));
  }, { tr: "funde" }),
  Q(7, "Pergunte em casa e marque no calendário!", (t, d) => {
    const c = chaves(t, [[0, 540, 840, 1.12], [d, 540, 840, 1]]), u = pop(t, d * 0.6, 0.4);
    return casaDentro(c, t) + cam(c, P("idosa", 240, 1240, 2.6, t, { fala: 1, olhar: 0.5, pose: "estende", cara: "riso", k: 3 }) + g(560, 560, 1.05, folhinha("", "BATISMO", "#2f6fb0") + (u > 0 ? coracao(0, 50, 1.7 * u, t) : "")) + P("homem2", 850, 1240, 2.6, t, { dir: -1, cara: "riso", olhar: 0.4, cima: 0.2, pose: [[0, "maos"], [d * 0.5, "estende"]], k: 6 }) + faiscas(560, 600, t, d * 0.62, 14, 260));
  }, { som: [[1.3, "estouro"]] }),
  { f: 8, ...fecho((t, d) => igreja([540, 860, 1.05], t) + clarao(540, 900, 720, 0.9) + raios(540, 900, 900, t, 22, 0.4) + g(540, 1330, 1.6, pia(t)) + P("menina", 190, 1330, 2.8, t, { cara: "riso", olhar: 0.5, pose: "alegria" }) + P("menino2", 890, 1330, 2.8, t, { dir: -1, cara: "riso", olhar: 0.5, pose: "alegria", k: 4 }), "As orações de cada dia no app."), t: "Obrigado, Senhor, pelo meu Batismo!" },
];
