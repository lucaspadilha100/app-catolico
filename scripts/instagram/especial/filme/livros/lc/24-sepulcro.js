// inclui: 24-pecas.js
const planos = [
  L24(1, 1, "No primeiro dia da semana, bem cedo,", MAN("No primeiro dia da semana, bem cedo,"), { tr: "luz", musica: "sereno", som: [[0.2, "passos"]] }),
  L24(1, 1, "as mulheres foram ao sepulcro,", MAN("as mulheres foram ao sepulcro,"), { som: [[0.2, "passos"], [1, "passos"]] }),
  L24(1, 1, "levando os perfumes que tinham preparado.", MAN("levando os perfumes que tinham preparado."), { tr: "funde", pausa: 0.4 }),
  L24(2, 2, "Viram que a pedra do sepulcro tinha sido removida.", MAN("Viram que a pedra do sepulcro tinha sido removida."), { tr: "funde", som: [[0.3, "vento"]] }),
  L24(3, 3, "Entraram,", MAN("Entraram,"), { tr: "funde", som: [[0.2, "passos"]] }),
  L24(3, 3, "mas não encontraram o corpo do Senhor Jesus.", MAN("mas não encontraram o corpo do Senhor Jesus."), { pausa: 0.5 }),
  L24(4, 4, "Elas não sabiam o que pensar disso,", MAN("Elas não sabiam o que pensar disso,"), { tr: "funde", musica: "noite" }),
  L24(4, 4, "quando apareceram ao seu lado", (t, d) => {
    const u = ease(t / (d * 0.8)), c = zum(t, d, 1.02, 1.07);
    return dentro([640, 760, 1.2], t, { semPanos: 1, semLeito: 1, luz: 0.5 + 0.5 * u }) + clarao(540, 420, 900 * (0.4 + 0.6 * u), 1) + raios(540, 420, 1500 * u, t, 30, 0.5 * u) + cam(c, dama(1, 205, 1370, 2.1, t, { pose: "maos", cara: "surpresa", olhar: 0.5, cima: 0.9 }) + dama(2, 875, 1370, 2.1, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.5, cima: 0.9 }) + dama(0, 540, 1430, 2.5, t, { pose: "peito", cara: "surpresa", olhar: 0, cima: 1 })) + poeira(t, 16, "#fff6d2");
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  L24(4, 4, "dois homens com roupas brilhantes.", MAN("quando apareceram ao seu lado dois homens com roupas brilhantes."), { tr: "funde", pausa: 0.4 }),
  L24(5, 5, "Cheias de medo,", MAN("Cheias de medo,"), { tr: "funde" }),
  L24(5, 5, "elas baixaram o rosto para o chão.", MAN("elas baixaram o rosto para o chão.")),
  L24(5, 5, "Mas eles disseram: “Por que procurais entre os mortos", MAN("Mas eles disseram: “Por que procurais entre os mortos"), { tr: "luz" }),
  L24(5, 5, "aquele que está vivo?", MAN("aquele que está vivo?"), { pausa: 0.5 }),
  L24(6, 6, "Ele não está aqui. Ressuscitou!", MAN("Ele não está aqui. Ressuscitou!”"), { tr: "luz", musica: "gloria", pausa: 0.6, som: [[0.2, "coro"], [0.6, "passaros"]] }),
  L24(7, 6, "Lembrai-vos do que ele vos disse,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return dentro(c, t, { semPanos: 1, luz: 1 }) + cam(c, homemDeLuz(0, 700, 1240, 2.35, t, { dir: -1, pose: [[0, "maos"], [0.5, "apontaAlto"]], fala: 1, olhar: 0.6 }) + dama(1, -130, 1270, 1.95, t, { pose: "maos", cara: "surpresa", olhar: 0.8, cima: 0.4 }) + dama(0, 200, 1295, 2.15, t, { pose: "ora", cara: "surpresa", olhar: 0.8, cima: 0.4 }) + dama(2, 1240, 1290, 2, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.8, cima: 0.4 }));
  }, { tr: "funde" }),
  L24(7, 6, "quando ainda estava na Galileia:", (t, d) => {
    const c = vai(t, d, 480, 600, 1.03);
    return lembra24(cam(c, ceu("dia"), 0.08) + cam(c, nuvens15(t, "#fff", 0.95, 280), 0.2) + cam(c, monte(960, 60, 1.4, "#a9c98c"), 0.4) + cam(c, `<rect x="-1300" y="980" width="3700" height="260" fill="#6fb6d9"/>${vezes(11, (i) => `<path d="M${-1100 + i * 300 + S(t + i) * 14} ${1020 + (i % 3) * 50} q36 -14 72 0" stroke="#fff" stroke-width="7" fill="none" opacity=".7" stroke-linecap="round"/>`)}` + g(900, 1060 + S(t * 1.6) * 5, 0.42, barco(t)) + `<path d="M-1300 1180 Q540 1130 2400 1190 V2400 H-1300Z" fill="#e6d29a"/>`) + cam(c, mestre(540, 1240, 2.35, t, { pose: "prega", fala: 1, olhar: S(t * 2) * 0.6 }) + dama(0, 180, 1290, 1.95, t, { pose: "maos", cara: "feliz", olhar: 0.7, cima: 0.4 }) + D("pedro", 900, 1290, 2, t, { dir: -1, pose: "peito", olhar: 0.7, cima: 0.4 }) + D("joao", 1280, 1280, 1.95, t, { dir: -1, pose: "maos", olhar: 0.7, cima: 0.4 }) + dama(1, -190, 1280, 1.95, t, { pose: "ora", cara: "feliz", olhar: 0.7, cima: 0.4 })));
  }, { tr: "luz" }),
  L24(8, 7, "‘É preciso que o Filho do Homem seja entregue", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return viela(c, t, "noite", { luz: 0.2 }) + multiplica("#5a5690", 0.3) + cam(c, clarao(540, 840, 560, 0.9) + preso(540, 1240, 2.3, t, { cara: "sereno", olhar: 0, cima: [[0, -0.3], [1.2, 0.4]] }));
  }, { tr: "funde", musica: "noite", som: [[0.3, "vento"]] }),
  L24(8, 7, "nas mãos dos pecadores,", (t, d) => {
    const u = ease(t / (d * 0.8)), c = zum(t, d, 1, 1.05);
    return cam(c, ceu("noite"), 0.08) + multiplica("#4a4680", 0.35) + cam(c, clarao(540, 540, 560, 0.95) + `<rect x="527" y="300" width="26" height="470" fill="#6b4426"/><rect x="400" y="410" width="280" height="26" fill="#6b4426"/>` + [[-60, -46, 0, "#5f7088"], [250, -22, 2, "#8a5a44"], [540, 0, 4, "#6a5f7a"], [830, 22, 1, "#5a7a5a"], [1140, 46, 3, "#9a6a4a"], [-330, -58, 3, "#7a4a5a"], [1410, 58, 0, "#4f6478"]].map(([x, a, p, cor], i) => g(x, 1330 - 330 * u + S(t * 1.4 + i) * 6, 1, `<path d="M-62 40 L-84 620 H84 L62 40Z" fill="${cor}"/><path d="M-50 50 Q-64 -30 -36 -44 H38 Q64 -30 50 50Z" fill="${PELE[p]}"/>${[-34, -11, 12, 34].map((q, k) => `<path d="M${q} -34 L${n1(q * 1.4)} ${[-98, -118, -114, -88][k]}" stroke="${PELE[p]}" stroke-width="23" stroke-linecap="round"/>`).join("")}<path d="M44 26 Q78 6 88 -28" stroke="${PELE[p]}" stroke-width="25" fill="none" stroke-linecap="round"/>`, -a * 0.6)).join(""));
  }, { tr: "funde" }),
  L24(8, 7, "seja crucificado", (t, d) => {
    const c = zum(t, d, 1, 1.07, 540, 720);
    return calvario(c, t, "tarde", { luz: [540, 560, 900] }) + cam(c, tresCruzes(540, 960, 0.72, t));
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  L24(8, 7, "e ressuscite no terceiro dia.’”", (t, d) => {
    const u = ease(t / (d * 0.7)), c = [540, 780, lerp(1.08, 1, u)];
    return horto(c, t, "ouro", { tumulo: [600, 1150, 1.35, u, 0.75 * u], semCruz: 1 }) + cam(c, op((t - 0.7) / 0.5, jesus(330, 1270, 2.2, t, { pose: "bencao", cara: "riso", olhar: 0.2, luz: 0.8 })) + florido(t, 1340, 12, 1.5)) + bando(160 + t * 150, 400, t, 5, "#fff");
  }, { tr: "luz", musica: "gloria", pausa: 0.5, som: [[0.2, "coro"]] }),
  L24(9, 8, "Então elas se lembraram das palavras de Jesus.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), v = (i) => [[0, "surpresa"], [0.5 + i * 0.4, "riso"]];
    return dentro([640, 760, 1.25], t, { semPanos: 1, semLeito: 1, luz: 1 }) + clarao(540, 820, 900, 0.7 * ease(t / d)) + dama(1, 170, 1370, 2.35, t, { pose: "maos", cara: v(1), olhar: 0.7 }) + dama(2, 910, 1370, 2.35, t, { dir: -1, pose: "maos", cara: v(2), olhar: 0.7 }) + dama(0, 540, 1440, 2.7, t, { pose: [[0, "queixo"], [0.8, "ora"]], cara: v(0), olhar: 0, cima: [[0, 0], [0.8, 0.7]] }) + poeira(t, 16, "#ffe9ae");
  }, { tr: "luz", pausa: 0.5 }),
  L24(10, 9, "Voltaram do sepulcro", MAN("Voltaram do sepulcro"), { tr: "funde", musica: "caminho", som: [[0.1, "passos"], [0.7, "passos"]] }),
  L24(10, 9, "e contaram tudo isso aos onze", MAN("e contaram tudo isso aos onze"), { tr: "funde", som: [[0, "porta"]] }),
  L24(10, 9, "e a todos os outros.", MAN("e a todos os outros."), { pausa: 0.4 }),
  L24(11, 10, "Eram Maria Madalena, Joana,", (t, d) => {
    const c = vai(t, d, 640, 480, 1.04);
    return cenaculo(c, t) + cam(c, clarao(300, 880, 620, 0.6) + dama(2, -140, 1235, 2, t, { pose: "maos", cara: "riso", olhar: 0.7 }) + dama(1, 130, 1255, 2.1, t, { pose: "prega", cara: "riso", fala: t % 1.6 > 0.8 ? 1 : 0, olhar: 0.7 }) + dama(0, 410, 1275, 2.2, t, { pose: "leva", cara: "riso", fala: t % 1.6 < 0.8 ? 1 : 0, olhar: 0.7 }) + D("pedro", 760, 1275, 2.2, t, { dir: -1, pose: "queixo", cara: "surpresa", olhar: 0.7 }) + D("joao", 1010, 1255, 2.05, t, { dir: -1, pose: "peito", cara: "surpresa", olhar: 0.7 }) + D("filipe", 1270, 1240, 2, t, { dir: -1, pose: "maos", cara: "sereno", olhar: 0.7 }));
  }, { tr: "funde" }),
  L24(11, 10, "Maria, mãe de Tiago,", (t, d) => {
    const c = zum(t, d, 1.02, 1.06);
    return cenaculo([540, 720, 1.35], t) + clarao(540, 800, 900, 0.7) + cam(c, dama(0, 300, 1380, 2.65, t, { pose: "noPeito", cara: "feliz", olhar: 0.2 }) + dama(1, 780, 1380, 2.65, t, { dir: -1, pose: [[0, "maos"], [0.9, "ora"]], cara: "feliz", olhar: 0.2 })) + letreiroP("Maria Madalena", 300, 520, t, 0, 58) + letreiroP("Joana", 790, 520, t, 0.45, 64);
  }, { tr: "funde" }),
  L24(11, 10, "e as outras que estavam com elas.", (t, d) => {
    const c = zum(t, d, 1.02, 1.07);
    return cenaculo([700, 720, 1.35], t) + clarao(540, 800, 900, 0.7) + cam(c, dama(2, 380, 1390, 2.75, t, { pose: "noPeito", cara: "feliz", olhar: 0.5 }) + D("menor", 850, 1370, 2.35, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.7 })) + letreiroP("Maria", 380, 490, t, 0.05, 74);
  }),
  L24(11, 10, "Elas contaram essas coisas aos apóstolos.", (t, d) => {
    const c = zum(t, d, 1.1, 1);
    return cenaculo(c, t) + cam(c, clarao(540, 860, 760, 0.6) + P("idosa", 170, 1240, 2, t, { pose: "maos", cara: "feliz", olhar: 0.5 }) + P("mulher", 420, 1260, 2.1, t, { pose: "ora", cara: "riso", olhar: 0.4, k: 2, roupa: { tunica: "#efe0c4", manto: "#b5714f", veu: "#b5714f", faixa: "#7d4a30", pele: 1 } }) + P("mulher2", 680, 1260, 2.1, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.4, k: 4 }) + P("mulher", 930, 1240, 2, t, { dir: -1, pose: "noPeito", cara: "riso", olhar: 0.5, k: 6, roupa: { tunica: "#e3dcef", manto: "#8a6a9a", veu: "#8a6a9a", faixa: "#5f4570", pele: 0 } }) + dama(0, -190, 1225, 1.95, t, { pose: "maos", cara: "feliz", olhar: 0.7 }) + dama(2, 1280, 1225, 1.95, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 }));
  }, { tr: "funde", pausa: 0.4 }),
  L24(12, 11, "Mas, para eles, o que as mulheres diziam parecia um delírio,", MAN("Mas, para eles, o que as mulheres diziam parecia um delírio,"), { tr: "funde" }),
  L24(12, 11, "e não acreditaram nelas.", MAN("e não acreditaram nelas."), { pausa: 0.5 }),
  L24(13, 12, "Pedro, porém,", (t, d) => {
    const u = sai((t - 0.3) / 0.6), c = [lerp(500, 560, t / d), 790, 1.05];
    return cenaculo(c, t) + cam(c, clarao(500, 860, 620, 0.6) + D("mateus", -170, 1230, 1.95, t, { pose: "maos", cara: "surpresa", olhar: 0.7 }) + D("tiago", 870, 1240, 2.05, t, { dir: -1, pose: "peito", cara: "surpresa", olhar: 0.7 }) + D("natanael", 1280, 1230, 1.95, t, { dir: -1, pose: "cruzados", cara: "sereno", olhar: 0.7 }) + `<rect x="300" y="1170" width="300" height="44" rx="14" fill="#8a5a34"/><path d="M330 1210 V1290 M570 1210 V1290" stroke="#6b4426" stroke-width="22"/>` + D("pedro", lerp(440, 500, u), 1270 - 0 + 40 * (1 - u), 2.4, t, { pose: [[0, "queixo"], [0.5, "noPeito"]], cara: [[0, "sereno"], [0.5, "surpresa"]], olhar: 0.7, cima: 0.3 }));
  }, { tr: "funde", som: [[0.3, "passos"]] }),
  L24(13, 12, "levantou-se e correu ao sepulcro.", (t, d) => {
    const x = lerp(120, 560, t / d), c = [lerp(460, 640, t / d), 780, 1.03];
    return horto(c, t, "ouro", { tumulo: [1130, 1150, 1.15, 1, 0.6], semCruz: 1 }) + cam(c, D("pedro", x, 1255, 2.3, t, { anda: "corre", cara: "surpresa", olhar: 0.8 }) + vezes(5, (i) => { const v = (t * 2.2 + i / 5) % 1; return `<circle cx="${n1(x - 70 - v * 150)}" cy="${n1(1246 - v * 44)}" r="${n1(16 + v * 26)}" fill="#fff3da" opacity="${(0.7 * (1 - v)).toFixed(2)}"/>`; }) + florido(t, 1360, 14, 1.4));
  }, { tr: "funde", som: [[0.1, "passos"], [0.6, "passos"], [1.1, "passos"]] }),
  L24(14, 12, "Inclinou-se e viu só os lençóis ali deixados.", COR("Viu os lençóis no chão"), { tr: "funde", som: [[0.3, "vento"]] }),
  L24(14, 12, "Depois voltou para casa, admirado com o que tinha acontecido.", (t, d) => {
    const x = lerp(620, 420, t / d), c = [lerp(600, 500, t / d), 780, 1.05];
    return horto(c, t, "ouro", { tumulo: [980, 1130, 1, 1, 0.8], semCruz: 1 }) + cam(c, D("pedro", x, 1280, 2.45, t, { dir: -1, anda: "anda", pose: "noPeito", cara: [[0, "surpresa"], [1.6, "feliz"]], olhar: [[0, -0.7], [1.6, 0.3]], cima: [[0, 0], [1.6, 0.7]] }) + florido(t, 1370, 14, 1.4)) + bando(700 - t * 90, 420, t, 4, "#fff");
  }, { tr: "funde", pausa: 0.6, som: [[0.2, "passos"], [1, "passaros"]] }),
];
