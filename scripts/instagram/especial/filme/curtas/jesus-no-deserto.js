// inclui: pecas-quaresma.js
const TITULO = "Jesus no deserto";
const anjinho = (x, y, s, t, o = {}) => P("anjo", x, y - 26 - Math.abs(S(t * 2.6 + (o.k ?? 0))) * 22, s, t, o);
const BREU = ["#2f2a4a", "#3b3457", "#4a416a"];

const planos = [
  { f: 0, t: "Por que Jesus foi para o deserto?", limpo: 1, som: [[0.2, "vento"]], d: abertura("Quarenta dias", "no deserto", (t, d) => {
    const x = 400 + t * 60, c = [x + 130, 900, 1.02];
    return duna(c, t, "ouro", clarao(x + 200, 1050, 620, 0.8) + passadas(x, 1572) + P("jesus", x, 1565, 2.5, t, { anda: "anda", cara: "feliz", olhar: 0.6, cima: 0.2 }) + g(x - 270, 1600, 1, raposa(t))) + rajada(t, 4);
  }, "O Evangelho de hoje, em desenho") },
  Q(1, "Ele tinha acabado de ser batizado.", (t, d) => {
    const c = zu(t, d, 1.02, 1.12, 540, 800);
    return jordao(c, t, "dia") + clarao(600, 330, 720, 0.95) + raios(600, 330, 1100, t, 24, 0.4) + cam(c, P("jesus", 440, 1200, 2.4, t, { pose: "ora", cara: [[0, "reza"], [1.1, "feliz"]], cima: 0.3 }) + P("joao", 800, 1200, 2.2, t, { dir: -1, cara: "feliz", olhar: 0.6, pose: "peito", k: 4 })) + pombaVoa(620 + S(t * 2) * 16, 330 + S(t * 3) * 12, 1, t, -1);
  }, { tr: "luz", som: [[0.1, "agua"], [0.5, "coro"]] }),
  Q(1, "E o Espírito o levou para o deserto.", (t, d) => {
    const x = 330 + t * 160, c = [x + 180, 800, 1.04];
    return duna(c, t, "dia", passadas(x, 1212) + g(x + 640 - t * 40, 1190, [-1.05, 1.05], camelo(t)) + P("jesus", x, 1205, 2.4, t, { anda: "anda", cara: "feliz", olhar: 0.6, cima: 0.6 }) + clarao(x + 330, 560, 260, 0.8) + pombaVoa(x + 330, 560 + S(t * 4) * 26, 1, t)) + rajada(t, 4);
  }, { tr: "desliza", som: [[0, "vento"], [0.4, "passos"]] }),
  Q(2, "Ele ficou ali quarenta dias e quarenta noites", (t, d) => {
    const u = ease((t - d * 0.45) / 0.5), c = zu(t, d, 1.02, 1.12, 540, 800);
    return duna(c, t, "ouro", P("jesus", 540, 1220, 2.4, t, { ajoelha: 1, pose: "ora", cara: "reza", cima: 0.3 })) + op(u, duna(c, t, "noite", clarao(540, 1000, 420, 0.7) + P("jesus", 540, 1220, 2.4, t, { ajoelha: 1, pose: "ora", cara: "reza", cima: 0.3 }) + g(870, 1270, 1.2, raposa(t, { dorme: 1 })), ["#4a3f6b", "#57497a", "#6a5a8a"]) + g(lerp(120, 820, t / d), 420 - 90 * S((t / d) * PI), 1, `<circle r="74" fill="#fdf3cf"/><circle cx="32" cy="-14" r="64" fill="#1f2b5c"/>`));
  }, { tr: "funde", som: [[0.1, "passaros"], [1.4, "vento"]] }),
  Q(2, "e foi tentado por Satanás.", (t, d) => {
    const u = ease(t / d), c = zu(t, d, 1, 1.12, 540, 800);
    return duna(c, t, "breu", vulto(lerp(1250, 940, u), 1230, lerp(1.1, 1.75, u), t, 0.95) + clarao(360, 860, 460, 0.75) + P("jesus", 360, 1220, 2.6, t, { pose: "peito", cara: "serio", olhar: 0.7 }), BREU) + rajada(t, 9);
  }, { som: [[0, "sombra"], [0.4, "vento"]] }),
  Q(3, "Mas Jesus não caiu:", (t, d) => {
    const u = ease(t / (d * 0.7)), c = zu(t, d, 1.05, 1.15, 540, 820);
    return duna(c, t, "breu", vulto(880 + 500 * u, 1230, 1.6 - 0.7 * u, t, 0.95 * (1 - u)), BREU) + op(u, duna(c, t, "madrugada", "")) + clarao(420, 760, 420 + 500 * u, 0.95) + raios(420, 760, 1200 * u, t, 24, 0.4) + cam(c, P("jesus", 420, 1235, 2.7, t, { pose: [[0, "peito"], [0.4, "estende"]], cara: [[0, "serio"], [d * 0.6, "feliz"]], olhar: 0.4 }));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  Q(3, "ele venceu por nós!", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 800);
    return duna(c, t, "ouro", clarao(540, 760, 900, 0.95) + raios(540, 760, 1200, t, 26, 0.45) + P("jesus", 540, 1150, 2.5, t, { cara: "feliz", pose: "abre" }) + [["homem2", 150, 2], ["menina", 330, 2.3], ["menino2", 760, 2.3], ["mulher", 940, 2]].map(([p, x, s], i) => P(p, x, 1260, s, t, { dir: x < 540 ? 1 : -1, cara: "riso", olhar: 0.6, cima: 0.6, pose: i % 3 ? "maos" : "peito", k: i * 2 + 1 })).join(""));
  }, { som: [[0.1, "coro"]] }),
  Q(4, "São Marcos conta que ele vivia entre as feras", (t, d) => {
    const c = zu(t, d, 1.12, 1, 540, 830, 540, 790), e = (i) => sai((t - i * 0.25) / 0.6);
    return duna(c, t, "madrugada", clarao(540, 860, 620, 0.8) + g(lerp(1700, 960, e(1)), 1175, [-1.15, 1.15], camelo(t)) + g(lerp(-400, 170, e(0)), 1205, 1.4, leao(t)) + P("jesus", 520, 1225, 2.4, t, { cara: "feliz", olhar: [[0, -0.6], [1.3, 0.6]], cima: -0.2, pose: [[0, "maos"], [0.8, "peito"]] }) + g(760, 1290, 1.15 * (0.4 + 0.6 * e(2)), raposa(t)));
  }, { tr: "desliza", som: [[0.3, "passos"]] }),
  Q(4, "e que os anjos o serviam.", (t, d) => {
    const u = sai(t / 0.9), c = zu(t, d, 1, 1.12, 540, 800);
    return duna(c, t, "ouro", clarao(540, 800, 860, 0.9) + raios(540, 780, 1000 * u, t, 22, 0.4) + anjinho(lerp(-120, 170, u), lerp(700, 1220, u), 2, t, { pose: "ora", cara: "feliz", olhar: 0.7 }) + anjinho(lerp(1200, 910, u), lerp(640, 1220, u), 2, t, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.7, k: 2 }) + P("jesus", 540, 1220, 2.4, t, { pose: "peito", cara: "feliz", cima: 0.2 }));
  }, { som: [[0.1, "coro"]] }),
  Q(5, "Depois, ele foi para a Galileia e disse:", (t, d) => {
    const x = 300 + t * 120, c = [x + 220, 800, 1.03];
    return cam(c, ceu("dia"), 0.08) + nuvem(200 - t * 20, 330, 1) + cam(c, `<rect x="-900" y="930" width="3600" height="300" fill="#4a9ac4"/>${vezes(9, (i) => `<path d="M${n1(-300 + i * 220 + S(t * 2 + i) * 14)} ${980 + (i % 3) * 36} q30 -14 60 0 t60 0" stroke="#bfe4f2" stroke-width="7" fill="none" stroke-linecap="round"/>`)}`, 0.55) + cam(c, `<path d="M-900 1130 Q200 1080 1000 1120 Q1700 1150 2400 1100 V2400 H-900Z" fill="#8fc46a"/><path d="M-900 1180 Q540 1140 2400 1180 V1300 Q540 1270 -900 1310Z" fill="#efd9a0"/>` + g(x + 640, 1140, 1.4, arvore(t, 1)) + P("jesus", x, 1225, 2.4, t, { anda: "anda", cara: "feliz", olhar: 0.6 }));
  }, { tr: "luz", som: [[0, "passaros"], [0.4, "passos"]] }),
  Q(5, "“Fazei penitência e crede no Evangelho.”", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 800);
    return colinas(c, t, "ouro") + cam(c, clarao(540, 740, 700, 0.9) + raios(540, 740, 1100, t, 24, 0.35) + P("jesus", 540, 1130, 2.5, t, { fala: 1, cara: "feliz", pose: [[0, "abre"], [d * 0.6, "peito"]], olhar: S(t * 3) * 0.5 }) + [["andre", 120, 1250, 2], ["mulher", 310, 1290, 1.9], ["idoso", 790, 1290, 1.9], ["menino", 970, 1290, 2.3]].map(([p, x, y, s], i) => P(p, x, y, s, t, { dir: x < 540 ? 1 : -1, cara: "feliz", olhar: 0.6, cima: 0.5, pose: i % 2 ? "maos" : "peito", k: i * 2 + 1 })).join(""));
  }, { som: [[0.2, "coro"]] }),
  Q(6, "Nós também somos tentados.", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 60, 800), 0.15) + cam(c, monte(1140, 22, 2, "#3f3a68") + vulto(970, 1250, 1.5, t, 0.9) + vulto(80, 1250, 1.1, t + 3, 0.8) + clarao(500, 860, 340, 0.5) + P("homem2", 510, 1240, 2.6, t, { cara: "triste", olhar: S(t * 2.5) * 0.7, pose: "peito" }));
  }, { tr: "funde", som: [[0, "sombra"]] }),
  Q(6, "Mas não estamos sozinhos nessa hora:", (t, d) => {
    const u = ease(t / (d * 0.7)), c = zu(t, d, 1, 1.1, 540, 820);
    return cam(c, ceu("noite"), 0.08) + op(u, cam(c, ceu("madrugada"), 0.08)) + cam(c, monte(1140, 22, 2, "#5a4a7a") + vulto(1050 + 300 * u, 1250, 1.3, t, 0.8 * (1 - u)) + clarao(lerp(-100, 300, u), 760, 700, 0.95) + P("jesus", lerp(-160, 310, u), 1235, 2.6, t, { cara: "feliz", olhar: 0.6, anda: u < 0.98 ? "anda" : 0, pose: u < 0.98 ? undefined : "estende" }) + P("homem2", 740, 1240, 2.4, t, { dir: -1, cara: [[0, "triste"], [1.2, "feliz"]], olhar: 0.6, cima: 0.2, pose: "peito" }));
  }, { som: [[0.2, "passos"], [0.9, "coro"]] }),
  Q(6, "Jesus atravessa o deserto conosco.", (t, d) => {
    const x = 380 + t * 110, c = [x + 170, 800, 1.03];
    return duna(c, t, "ouro", clarao(x + 160, 780, 640, 0.8) + passadas(x, 1222) + P("jesus", x, 1215, 2.4, t, { anda: "anda", cara: "feliz", olhar: 0.5 }) + P("homem2", x + 260, 1225, 2.2, t, { anda: "anda", cara: "riso", olhar: -0.4, cima: 0.2, k: 3 }) + P("menina", x + 450, 1245, 2.3, t, { anda: "anda", cara: "riso", olhar: 0.4, k: 5 }));
  }, { tr: "luz", som: [[0, "passos"], [0.4, "passaros"]] }),
  Q(7, "Quando vier a tentação, reze na hora:", (t, d) => {
    const c = zu(t, d, 1, 1.14, 540, 820);
    return casaDentro(c, t, { noite: 1 }) + cam(c, naParede(270, 420, 0.95, t) + clarao(560, 860, 560, 0.8) + P("mulher2", 600, 1245, 2.7, t, { cara: [[0, "triste"], [0.9, "reza"]], pose: [[0, "peito"], [0.8, "ora"]], olhar: [[0, 0.5], [0.8, -0.2]] }));
  }, { tr: "desliza", som: [[0.7, "coro"]] }),
  Q(7, "Jesus, ficai comigo!", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return casaDentro(c, t, { noite: 1 }) + clarao(540, 560, 800, 1) + raios(540, 560, 1100, t, 24, 0.35) + cam(c, g(540, 960, 0.95, crucifixo(1, t, {})) + P("mulher2", 230, 1245, 2.4, t, { cara: "feliz", pose: "ora", olhar: 0.5, cima: 0.4 }) + P("menino", 540, 1310, 2.4, t, { cara: "reza", pose: "ora", k: 3 }) + P("homem2", 850, 1245, 2.4, t, { dir: -1, cara: "feliz", pose: "ora", olhar: 0.5, cima: 0.4, k: 5 }));
  }, { tr: "luz", som: [[0, "coro"]] }),
  { f: 8, ...fecho((t, d) => duna([540, 800, 1.05], t, "ouro", clarao(540, 780, 860, 0.9) + P("jesus", 540, 1240, 2.7, t, { cara: "feliz", pose: "abre" })), "O Evangelho de cada dia no app."), t: "E não nos deixeis cair em tentação!" },
];
