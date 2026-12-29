// inclui: segunda-pecas.js
const planos = [
  cena("Jo 12,1", "jo1", "Seis dias antes da Páscoa, Jesus foi a Betânia,", (t, d) => {
    const x = 190 + t * 90, c = [lerp(500, 590, t / d), 770, 1.02];
    return colinas(c, t, "ouro") + cam(c, vezes(5, (i) => g(620 + i * 250, 1080, 1, casa(230, 240 + (i % 2) * 70, TONS.dia[i % 4], { luz: i % 2 ? 0.6 : 0 }))) + `<path d="M-900 1140 Q300 1100 2300 1140 V1290 Q1100 1270 -900 1300Z" fill="#efd9a0"/>` + g(420, 1110, 1.2, oliveira(t, 1)) + ap("tiago", x - 380, 1200, 1.6, t, { anda: "anda", olhar: 0.6 }) + ap("andre", x - 250, 1195, 1.6, t, { anda: "anda", olhar: 0.6 }) + ap("pedro", x - 130, 1215, 1.65, t, { anda: "anda", cara: "riso", olhar: 0.6 }) + ap("joao", x + 20, 1205, 1.6, t, { anda: "anda", cara: "riso", olhar: 0.6 }) + clarao(x + 200, 940, 380, 0.6) + J(x + 200, 1220, 1.95, t, { anda: "anda", cara: "riso", olhar: 0.6 }) + marta(1010, 1225, 1.85, t, { dir: -1, pose: "acena", cara: "riso", olhar: 0.7 })) + nome("Betânia", 540, 350, t);
  }, { tr: "luz", som: [[0.2, "passos"], [0.9, "passaros"]] }),
  cena("Jo 12,1", "jo1", "onde estava", (t, d) => {
    const c = zum(t, d, 1.1, 1.02);
    return lembranca(jardimDoTumulo(c, t, "tarde") + cam(c, g(-150, 1140, 1.6, oliveira(t, 1)) + g(1330, 1140, 1.6, oliveira(t, 3)) + sepulcro(640, 1150, 1.25, 0, t) + ela(180, 1240, 2.05, t, { pose: "peito", cara: "triste", lagrima: 1, olhar: 0.6, cima: -0.3, inclina: 6 }) + marta(340, 1255, 2.05, t, { dir: -1, pose: "poeOmbro", cara: "triste", lagrima: 1, olhar: 0.4 })), 0.6);
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  cena("Jo 12,1", "jo1", "Lázaro, que ele tinha ressuscitado dos mortos.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12), u = ease((t - 0.2) / 0.6);
    return lembranca(jardimDoTumulo(c, t) + cam(c, sepulcro(880, 1130, 0.95, 1, t, 0.5) + clarao(500, 860, 760, 0.9) + raios(500, 840, 1000, t, 24, 0.3) + ela(lerp(40, 235, u), 1240, 2, t, { pose: "ampara", cara: "riso", olhar: 0.7 }) + marta(lerp(940, 755, u), 1240, 2, t, { dir: -1, pose: "ampara", cara: "riso", olhar: 0.7 }) + lazaro(495, 1250, 2.3, t, { pose: "peito", cara: "riso", olhar: S(t * 2) * 0.6 })), 0.5);
  }, { tr: "luz", som: [[0.3, "coro"], [0.8, "risada"]] }),
  cena("Jo 11,25", "jo25", "“Eu sou a ressurreição e a vida.", (t, d) => lembranca(jardimDoTumulo([540, 760, 1.3], t) + clarao(540, 760, 1000, 1) + raios(540, 740, 1300, t, 28, 0.5) + J(540, 1450, lerp(3, 3.2, ease(t / d)), t, { pose: [[0, "maos"], [0.5, "peito"], [1.5, "acolhe"]], fala: 1, cara: "feliz", olhar: [[0, 0.5], [1, 0]] }), 0.5), { tr: "luz", som: [[0.4, "coro"]] }),
  cena("Jo 11,25", "jo25", "Quem crê em mim,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return lembranca(jardimDoTumulo([540, 780, 1.05], t, "tarde") + cam(c, sepulcro(1130, 1130, 0.85, 0, t) + clarao(400, 860, 560, 0.8) + ela(1040, 1255, 1.95, t, { dir: -1, pose: "ora", cara: "triste", olhar: 0.7, lagrima: 1 }) + marta(760, 1275, 2.2, t, { dir: -1, pose: "peito", cara: "triste", olhar: 0.7, cima: 0.3, lagrima: 1 }) + J(380, 1275, 2.45, t, { pose: [[0, "maos"], [0.3, "peito"]], fala: 1, cara: "feliz", olhar: 0.7 })), 0.5);
  }),
  cena("Jo 11,25", "jo25", "ainda que esteja morto, viverá.”", (t, d) => {
    const c = zum(t, d, 1.03, 1.12);
    return lembranca(jardimDoTumulo([540, 780, 1.1], t) + cam(c, g(930, 1130, 1, oliveira(t, 2)) + clarao(400, 860, 640, 0.85) + marta(800, 1290, 2.4, t, { dir: -1, pose: [[0, "peito"], [1.6, "ora"]], cara: [[0, "triste"], [1.7, "feliz"]], olhar: 0.7, cima: 0.3, lagrima: 1 }) + J(380, 1290, 2.6, t, { pose: [[0, "peito"], [0.5, "oferece"]], fala: 1, cara: "feliz", olhar: 0.7 }) + vezes(7, (i) => g(-160 + i * 230, 1330 - (i % 2) * 30, 1.5 * pop(t, 0.7 + i * 0.22, 0.45), flor(t, i, ["#fff", "#ffd98a", "#ffb9cb"][i % 3])))), 0.5);
  }, { som: [[0.8, "passaros"]] }),
  cena("Jo 11,43", "jo43", "“Lázaro, vem para fora!”", (t, d) => {
    const c = chaves(t, [[0, 400, 800, 1.2], [d, 620, 800, 1.02]]);
    return lembranca(jardimDoTumulo(c, t) + cam(c, sepulcro(960, 1140, 1.15, 1, t, 0.35) + clarao(300, 860, 620, 0.9) + J(300, 1280, 2.6, t, { pose: [[0, "maos"], [0.15, "estica"]], fala: 2, cara: "surpresa", olhar: 0.7 }) + ondas(470, 730, t * 2.2, 5, 1, "#fff6d0")), 0.45);
  }, { tr: "luz", som: [[0.1, "estouro"], [0.6, "coro"]] }),
  cena("Jo 11,44", "jo44", "No mesmo instante, aquele que tinha morrido saiu,", (t, d) => {
    const u = ease((t - 0.3) / (d - 0.5)), c = zum(t, d, 1, 1.12, 540, 880), pulinho = -Math.abs(S(t * 7)) * 14 * (u < 0.98 ? 1 : 0);
    return lembranca(jardimDoTumulo(c, t) + cam(c, sepulcro(520, 1150, 1.45, 1, t, 0.9) + g(0, 0, 1, enfaixado(500, lerp(1150, 1270, u) + pulinho, lerp(1.35, 2, u), t, { tomba: S(t * 7) * 3, olhar: 0 })) + [["idoso", -60, 1], ["mulher2", -260, 1], ["homem", 1200, -1], ["idosa", 1380, -1]].map(([n, x, l], i) => P(n, x, 1300, 2, t, { dir: l, pose: i % 2 ? "peito" : "maos", cara: "surpresa", olhar: 0.7, k: i * 2 })).join("")), 0.4);
  }, { som: [[0.2, "porta"], [0.8, "passos"]] }),
  cena("Jo 11,44", "jo44", "com os pés e as mãos amarrados com faixas", (t, d) => {
    const c = chaves(t, [[0, 540, 1000, 1.2], [d, 540, 880, 1.08]]);
    return lembranca(jardimDoTumulo([540, 820, 1.2], t) + clarao(540, 900, 800, 0.95) + cam(c, enfaixado(540, 1250, 2.35, t, { k: 2, tomba: S(t * 3) * 2, olhar: S(t * 2) * 0.4, cima: -0.6 }) + g(540, 1242, 2.35, `<path d="M-46 -6 Q0 12 46 -6 L48 -30 Q0 -12 -48 -30Z" fill="#fffaf0" stroke="${RISCO}" stroke-width="4"/>`)), 0.45);
  }, { som: [[0.4, "vento"]] }),
  cena("Jo 11,44", "jo44", "e o rosto envolvido num lenço.", (t, d) => lembranca(jardimDoTumulo([540, 760, 1.4], t) + clarao(540, 760, 900, 0.95) + enfaixado(540, 1530, lerp(3.4, 3.65, ease(t / d)), t, { k: 1.2, olhar: S(t * 2.2) * 0.35, cima: [[0, 0], [1, 0.2]] }), 0.45)),
  cena("Jo 11,44", "jo44b", "Jesus disse aos que estavam ali:", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return lembranca(jardimDoTumulo(c, t) + cam(c, clarao(540, 860, 620, 0.85) + [["idoso", 215, 1], ["mulher2", 870, -1], ["homem", 1080, -1], ["idosa", 10, 1]].map(([n, x, l], i) => P(n, x, 1235, 1.95, t, { dir: l, pose: i % 2 ? "peito" : "maos", cara: "surpresa", olhar: 0.7, k: i * 2 })).join("") + J(540, 1260, 2.45, t, { pose: [[0, "maos"], [0.5, "acolhe"]], fala: [[0, 0], [0.8, 1]], cara: "feliz", olhar: [[0, -0.6], [0.8, 0.6]] })), 0.4);
  }, { tr: "funde" }),
  cena("Jo 11,44", "jo44b", "“Desamarrai-o e deixai-o ir.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), h = d * 0.5, u = ease((t - h) / 0.6);
    return lembranca(jardimDoTumulo(c, t) + cam(c, sepulcro(1080, 1120, 0.9, 1, t, 0.4) + clarao(300, 860, 520, 0.8) + (u < 0.6 ? enfaixado(620, 1250, 2.2, t, { olhar: -0.3, tomba: S(t * 8) * 1.5 }) : lazaro(620, 1250, 2.2, t, { pose: "abre", cara: "riso", olhar: -0.6 }) + faiscas(620, 860, t, h + 0.3, 18, 330)) + ela(880, 1265, 2, t, { dir: -1, pose: "puxaFaixa", cara: "riso", olhar: 0.7 }) + (u < 1 ? `<path d="M${n1(lerp(690, 760, u))} 1010 Q740 ${n1(1060 + S(t * 8) * 20)} 790 ${n1(990 + 60 * u)}" stroke="${FAIXA}" stroke-width="24" fill="none" stroke-linecap="round"/>` : "") + J(270, 1250, 2.4, t, { pose: [[0, "maos"], [0.2, "oferece"]], fala: [[0, 1], [d - 0.6, 0]], cara: [[0, "feliz"], [h, "riso"]], olhar: 0.7 })), 0.4);
  }, { som: [[1.1, "coro"], [1.7, "risada"]] }),
];
