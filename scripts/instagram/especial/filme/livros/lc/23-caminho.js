// inclui: 23-monte-pecas.js
const planos = [
  L23(40, 26, "Enquanto levavam Jesus,", CAM("Carregando a sua cruz,"), { tr: "funde", musica: "caminho", som: [[0.2, "passos"], [1.1, "vento"]] }),
  L23(40, 26, "pegaram um homem de Cirene, chamado Simão,", CAM("Um homem de Cirene,"), { tr: "funde", som: [[0.2, "passos"]] }),
  L23(40, 26, "que vinha do campo.", CAM("vinha do campo e passava por ali."), { tr: "funde", som: [[0.1, "passaros"]] }),
  L23(41, 26, "Puseram a cruz sobre ele,", CAM("Eles o obrigaram a carregar"), { tr: "funde", som: [[0.2, "passos"]] }),
  L23(41, 26, "para que a carregasse atrás de Jesus.", CAM("a cruz de Jesus."), { tr: "luz", pausa: 0.9, som: [[0.2, "coro"], [1.3, "passos"]] }),
  L23(42, 27, "Uma grande multidão do povo seguia Jesus.", CAM("Uma grande multidão do povo seguia Jesus."), { tr: "funde", som: [[0.1, "passos"], [1.2, "passos"]] }),
  L23(42, 27, "Havia também mulheres que batiam no peito", CAM("Havia também mulheres que batiam no peito"), { som: [[0.3, "sombra"]] }),
  L23(42, 27, "e choravam por ele.", CAM("e choravam por ele."), { tr: "funde", pausa: 0.7, som: [[0.2, "vento"]] }),
  L23(43, 28, "Jesus se voltou para elas e disse:", CAM("Jesus se voltou para elas e disse:"), { tr: "funde" }),
  L23(43, 28, "“Filhas de Jerusalém, não choreis por mim.", CAM("“Filhas de Jerusalém, não choreis por mim."), { tr: "funde", som: [[0.2, "coro"]] }),
  L23(43, 28, "Chorai por vós mesmas", CAM("Chorai por vós mesmas"), { tr: "funde" }),
  L23(43, 28, "e pelos vossos filhos.", CAM("e pelos vossos filhos.”"), { tr: "funde", pausa: 0.8 }),
  L23(44, 29, "Pois virão dias em que se dirá:", (t, d) => {
    const u = ease(t / d), c = [lerp(600, 520, u), 790, 1.05];
    return LADEIRA(c, t, "tarde", { luz: [300, 520, 700], cidade: 330 }) + multiplica("#6a5a90", 0.4 * u) + cam(c, clarao(800, 800, 560, 0.8) + comMadeiro(800, 1250, 2.05) + jesus2(800, 1250, 2.05, t, { dir: -1, pose: "leva", fala: 1, cara: "triste", olhar: 0.7, cima: 0.1 }) + vulto(filha(0, 60, 1260, 1.9, t, { dir: -1, pose: "noPeito" }) + filha(2, -150, 1260, 1.85, t, { dir: -1, pose: "ora" }), "#5a3f58"));
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  L23(44, 29, "‘Felizes as mulheres que não podem ter filhos,", (t, d) => {
    const c = zoom2(t, d, 1.02, 1.09);
    return cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 60, 800), 0.1) + cam(c, monte(1000, 50, 1.2, "#3a3f70") + g(700, 1010, 0.9, cidade15("#4a4f80", "#3d4270", 0.6)), 0.4) + cam(c, `<path d="M-1200 1140 Q540 1100 2300 1140 V2400 H-1200Z" fill="#33305a"/>` + clarao(540, 880, 480, 0.6) + filha(0, 420, 1235, 2.4, t, { pose: "abraca", olhar: 0.5, cima: -0.2 }) + filha(3, 690, 1240, 2.35, t, { dir: -1, pose: "maoNoRosto", olhar: 0.4, cima: -0.4 }));
  }, { tr: "funde", musica: "noite", som: [[0.3, "vento"]] }),
  L23(44, 29, "os ventres que não geraram", (t, d) => {
    const c = zoom2(t, d, 1.02, 1.12);
    return quarto23(c, t, g(540, 1130, 1.5, berco23(t), S(t * 1.6) * 2));
  }, { tr: "funde" }),
  L23(44, 29, "e os seios que não amamentaram!’", (t, d) => {
    const c = zoom2(t, d, 1.03, 1.1);
    return quarto23(c, t, filha(1, 540, 1230, 2.6, t, { pose: "junto23", inclina: 6, olhar: 0, cima: -0.8, mao: g(-8, 14, 0.9, `<path d="M-62 -26 Q0 -44 62 -26 L70 26 Q0 44 -70 26Z" fill="#f3e6cc"/><path d="M-64 0 Q0 18 66 0" stroke="#d9c8a4" stroke-width="7" fill="none"/>`) }) + g(960, 1130, 1.05, lamparina(t)));
  }, { tr: "funde", pausa: 0.7 }),
  L23(45, 30, "Então os homens começarão a pedir às montanhas:", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1.16], [d, 540, 770, 1]]);
    return serra23(c, t) + cam(c, vulto([["mulher", 250, 1], ["homem", 380, 2], ["idoso", 690, 5], ["mulher2", 820, 7], ["homem2", -60, 9], ["mulher", 1130, 4]].map(([n, x, k], i) => P(n, x, 1190 + (i % 2) * 24, 1.15, t, { k, pose: i % 2 ? "apontaAlto" : "abre", dir: x > 540 ? -1 : 1 })).join(""), "#1f2338"));
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  L23(45, 30, "‘Caiam sobre nós!’,", (t, d) => {
    const c = chaves(t, [[0, 540, 760, 1.02], [d, 540, 640, 1.28]]), [a, b] = treme(t, 2);
    return `<g transform="translate(${n1(a)} ${n1(b)})">${serra23(c, t)}</g>` + multiplica("#4a4a70", 0.35) + poeira(t, 26);
  }, { som: [[0.1, "trovao"]] }),
  L23(45, 30, "e às colinas: ‘Cubram-nos!’", (t, d) => {
    const c = zoom2(t, d, 1.02, 1.09);
    return serra23(c, t) + cam(c, `<path d="M-300 1240 Q-260 560 300 500 Q900 470 1240 700 Q1420 860 1400 1240Z" fill="#4a4d66"/><path d="M-60 1240 Q0 720 540 690 Q1080 720 1130 1240Z" fill="#23253c"/><path d="M-200 700 Q100 540 420 520" stroke="#fff" stroke-opacity=".14" stroke-width="16" fill="none" stroke-linecap="round"/>` + clarao(540, 980, 420, 0.5) + gente23(1, 330, 1235, 1.95, t, { pose: "ora", inclina: 8, olhar: 0.4, cima: 0.5 }) + gente23(2, 560, 1245, 2.05, t, { pose: "abraca", inclina: 6, olhar: -0.3, cima: 0.6 }) + gente23(4, 790, 1240, 1.95, t, { dir: -1, pose: "ora", inclina: 8, olhar: 0.4, cima: 0.5 }));
  }, { tr: "funde", pausa: 0.6, som: [[0.2, "vento"]] }),
  L23(46, 31, "Pois, se fazem isto com a árvore verde,", (t, d) => {
    const u = ease(t / d), c = zoom2(t, d, 1.02, 1.08);
    return LADEIRA(c, t, "ouro", { luz: [540, 520, 1000], semCidade: 1 }) + cam(c, clarao(640, 700, 620, 0.8) + g(660, 1190, 2.9, oliveira15(t, 1, ["#6f9a4f", "#84b05f", "#a4cc7c"])) + `<g opacity="${n1(0.75 * u)}">${sombraDaCruz(330, 1560, 0.9, -14, 0.45)}</g>` + halo(275, 1205 - 226 * 1.7, 82 * 1.7, 0.9) + comMadeiro(270, 1205, 1.7) + jesus2(270, 1205, 1.7, t, { pose: "segura", cara: "triste", olhar: 0.5, roupa: { aureola: 0 } }));
  }, { tr: "luz" }),
  L23(46, 31, "o que vai acontecer com a árvore seca?”", (t, d) => {
    const c = zoom2(t, d, 1.02, 1.12);
    return cam(c, ceu("tarde"), 0.08) + cam(c, clarao(540, 700, 760, 0.8), 0.2) + cam(c, nuvens15(t * 1.6, "#8a5f80", 0.8), 0.2) + cam(c, monte(1040, 40, 1.4, "#a8644a"), 0.5) + cam(c, `<path d="M-1200 1160 Q540 1120 2300 1160 V2400 H-1200Z" fill="#8a5048"/>${vezes(9, (i) => `<path d="M${-700 + i * 260} ${1230 + (i % 2) * 40} l60 -16 l40 26 l70 -14" stroke="#5f3c44" stroke-width="7" fill="none" opacity=".6"/>`)}` + g(540, 1200, 1.35, seca23(t))) + rajada(t, 5);
  }, { tr: "funde", pausa: 1, som: [[0.2, "vento"]] }),
  L23(47, 32, "Levavam também dois malfeitores,", (t, d) => {
    const x = lerp(300, 420, t / d), c = [540, 800, lerp(1.12, 1.02, t / d)], y = (q) => 1075 - (q - 300) * 0.24, S0 = 1;
    return calvario(c, t, "tarde", { luz: [540, 660, 900], semCidade: 0 }) + cam(c, halo(x + 250, y(x + 250) - 226 * S0, 82 * S0) + vulto(P("jesus", x + 250, y(x + 250), S0, t, { anda: "anda", pose: "segura", tomba: 4, roupa: { aureola: 0 } }) + g(0, 0, 1, comMadeiro(x + 250, y(x + 250), S0, -6)) + P("homem", x - 40, y(x - 40) + 20, 0.95, t, { anda: "anda", pose: "segura", tomba: 4, k: 3 }) + g(0, 0, 1, comMadeiro(x - 40, y(x - 40) + 20, 0.9, -4)) + P("homem2", x - 330, y(x - 330) + 26, 0.95, t, { anda: "anda", pose: "segura", tomba: 4, k: 6 }) + g(0, 0, 1, comMadeiro(x - 330, y(x - 330) + 26, 0.9, -4)) + sold(1, x + 450, y(x + 450) + 8, 0.95, t, { anda: "anda" }) + sold(2, x - 640, y(x - 640) + 20, 0.95, t, { anda: "anda" }), "#3a2438"));
  }, { tr: "funde", som: [[0.1, "passos"], [1, "passos"]] }),
  L23(47, 32, "para serem mortos com Jesus.", (t, d) => {
    const x = t * 40, c = [540 + x, 790, 1.05], lad = (i, q, s, o) => P("homem", q, 1225, s, t, { k: i * 2.4 + 1, anda: "anda", cara: "triste", pose: "amarrado", mao: CORDA, ...o, roupa: LADRAO2[i] });
    return LADEIRA(c, t, "tarde", { luz: [860, 480, 760] }) + cam(c, sold(1, 130 + x, 1205, 1.7, t, { anda: "anda", olhar: 0.5 }) + lad(0, 380 + x, 2, { olhar: 0.5, cima: -0.6 }) + lad(1, 655 + x, 2, { olhar: 0.7, cima: 0.1 }) + sold(3, 905 + x, 1205, 1.7, t, { anda: "anda", olhar: 0.3 }));
  }, { tr: "funde", pausa: 0.9, som: [[0.1, "passos"]] }),
];
POSES.junto23 = (t) => ({ d: [34, -96 + S(t * 2) * 2], e: [-34, -96 + S(t * 2) * 2], frente: 1 });
