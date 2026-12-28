// inclui: quarta-pecas.js
const sobradinho = (t, x, y, s, luz = 1) => g(x, y, s, `<rect x="-250" y="-620" width="500" height="630" fill="#e8cfa6"/><rect x="120" y="-620" width="130" height="630" fill="#000" opacity=".07"/><rect x="-266" y="-640" width="532" height="32" rx="9" fill="#a57b52"/><rect x="-256" y="-316" width="512" height="18" fill="#c9a874"/>${[-150, 0, 150].map((q) => `<path d="M${q - 44} -390 V-500 Q${q} -556 ${q + 44} -500 V-390Z" fill="${luz > 0.4 ? "#ffd98a" : "#3a3f66"}" stroke="#8a5a34" stroke-width="12"/>`).join("")}<path d="M-70 10 V-170 Q0 -240 70 -170 V10Z" fill="${luz > 0.4 ? "#ffcf78" : "#6b4426"}" stroke="#8a5a34" stroke-width="14"/><path d="M-190 -60 v-90 M190 -60 v-90" stroke="#5f8f4a" stroke-width="16" stroke-linecap="round"/><circle cx="-190" cy="-160" r="34" fill="#6fa85a"/><circle cx="190" cy="-160" r="34" fill="#6fa85a"/>`);
const cesto = (s = 1, c = "") => g(0, 0, s, c + `<path d="M-74 -8 H74 L56 50 H-56Z" fill="#c99a5c"/><path d="M-70 8 H70 M-64 28 H64 M-40 -8 L-34 50 M0 -8 V50 M40 -8 L34 50" stroke="#9a6f38" stroke-width="6"/><rect x="-80" y="-16" width="160" height="14" rx="7" fill="#dcb274"/>`);
const compras = `<path d="M-40 -12 q-14 -44 6 -66 q18 28 8 66Z M-14 -12 q-6 -52 14 -78 q20 34 6 78Z" fill="#6fa85a"/><circle cx="38" cy="-22" r="26" fill="#e8c188"/><circle cx="38" cy="-22" r="20" fill="#f8e6bd"/>`;

const planos = [
  Q(26, "Mt 26,17", "No primeiro dia dos pães sem fermento,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return casaDentro(c, t) + cam(c, clarao(540, 900, 560, 0.5) + P("mulher2", 760, 1200, 2.05, t, { dir: -1, pose: "amassa", cara: "riso", olhar: [[0, 0.5], [1, -0.4]], cima: -0.3 }) + P("idosa", 260, 1200, 1.95, t, { pose: "leva", cara: "feliz", olhar: 0.7, mao: g(10, -26, 0.62, azimo()) }) + P("menina", 980, 1215, 1.9, t, { dir: -1, pose: [[0, "maos"], [0.8, "alegria"]], cara: "riso", olhar: 0.7, cima: 0.3 }) + P("menino", 40, 1220, 1.9, t, { pose: "maos", cara: "riso", olhar: 0.7, cima: 0.4 }) + g(540, 1215, 1, mesa(440, vezes(7, (i) => g(-300 + i * 100, -34, pop(t, 0.1 + i * 0.13, 0.35), chato(0.9)))))) + poeira(t, 12, "#fff0c0");
  }, { tr: "luz", som: [[0.3, "passaros"]] }),
  Q(26, "Mt 26,17", "os discípulos foram até Jesus e perguntaram:", (t, d) => {
    const c = zum(t, d, 1, 1.07), u = ease(t / (d * 0.5));
    return jerusalem(c, t, "dia", { semArvore: 1 }) + cam(c, g(870, 1180, 3.1, oliveira(t, 2)) + clarao(770, 930, 420, 0.6) + J(770, 1200, 2.15, t, { ajoelha: 1, dir: -1, pose: [[0, "peito"], [d * 0.45, "maos"]], cara: "feliz", olhar: 0.7, cima: 0.2 }) + [["tadeu", -330, 1185, 1.7], ["andre", -170, 1190, 1.75], ["tiago", 20, 1200, 1.8], ["joao", 330, 1235, 2], ["pedro", 160, 1245, 2.05]].map(([n, x, y, s]) => ap(n, x - 170 * (1 - u), y, s, t, { anda: u < 0.95 ? "anda" : 0, pose: u < 0.95 ? undefined : "maos", cara: "feliz", olhar: 0.7, fala: n === "pedro" && u > 0.95 ? 1 : 0 })).join("") + judas(1210, 1200, 1.75, t, { dir: -1, pose: "esconde", olhar: 0.3, cima: -0.5 }));
  }, { tr: "funde", som: [[0.2, "passos"], [0.8, "passos"]] }),
  Q(28, "Mt 26,17", "“Onde queres que preparemos", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return jerusalem([540, 740, 1.2], t, "dia", { semArvore: 1 }) + cam(c, ap("tiago", 1010, 1320, 2.3, t, { dir: -1, pose: "maos", olhar: 0.7 }) + ap("tadeu", 70, 1320, 2.25, t, { pose: "maos", olhar: 0.7 }) + ap("andre", -190, 1290, 2.1, t, { pose: "peito", olhar: 0.7 }) + ap("filipe", 1270, 1290, 2.1, t, { dir: -1, pose: "peito", olhar: 0.7 }) + ap("pedro", 540, 1400, 2.85, t, { pose: [[0, "maos"], [0.4, "abre"]], fala: 1, cara: "feliz", olhar: [[0, 0.7], [0.8, -0.5], [1.4, 0.5]], cima: 0.2 }));
  }),
  Q(28, "Mt 26,17", "a ceia da Páscoa para ti?”", (t, d) => {
    const c = zum(t, d, 1.08, 1.02);
    return jerusalem([540, 740, 1.2], t, "dia", { semArvore: 1 }) + cam(c, clarao(540, 900, 560, 0.4) + ap("joao", 380, 1390, 2.8, t, { pose: "abraca", cara: "riso", fala: [[0, 1], [d - 0.3, 0]], olhar: [[0, 0.5], [1, 0.8]], cima: [[0, -0.3], [1, 0.3]] }) + g(530, 1100, 1.7, cesto(1, compras)) + P("menino", 850, 1360, 2.3, t, { dir: -1, pose: "carrega", cara: "riso", olhar: 0.6, cima: 0.4 }) + g(850, 1180, 1.05, ovelha(t * 0.5)));
  }),
  Q(30, "Mt 26,18", "Jesus respondeu: “Ide à cidade, à casa de um certo homem,", emDois(0.5, (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return jerusalem([600, 740, 1.12], t, "dia", { semArvore: 1 }) + cam(c, clarao(340, 880, 480, 0.6) + J(330, 1330, 2.6, t, { pose: [[0, "maos"], [0.9, "aponta"]], fala: [[0, 0], [0.8, 1]], cara: "feliz", olhar: 0.7, cima: 0.2 }) + ap("joao", 1000, 1300, 2.1, t, { dir: -1, pose: "maos", olhar: 0.7 }) + ap("pedro", 790, 1320, 2.2, t, { dir: -1, pose: "peito", olhar: 0.7 }));
  }, (t, d) => {
    const c = chaves(t, [[0, 540, 760, 1], [d, 540, 850, 1.14]]);
    return rua(c, t, "dia") + cam(c, sobradinho(t, 540, 1130, 1.2, ease(t / 0.6)) + clarao(540, 1010, 330, 0.75) + dono(540, 1165, 1.65, t, { pose: [[0, "maos"], [0.6, "acena"]], cara: "riso" }) + g(210, 1180, 1.2, ovelha(t)) + P("menina2", 900, 1210, 1.6, t, { dir: -1, pose: "acena", cara: "riso", olhar: 0.5 }));
  }), { tr: "luz", som: [[1.8, "porta"]] }),
  Q(30, "Mt 26,18", "e dizei: ‘O Mestre manda dizer: O meu tempo está próximo.", emDois(0.4, (t, d) => {
    const c = zum(t, d, 1.04, 1.1);
    return rua([540, 740, 1.2], t, "dia") + cam(c, ap("joao", 60, 1300, 2.2, t, { pose: "maos", olhar: 0.7 }) + ap("pedro", 320, 1340, 2.5, t, { pose: [[0, "peito"], [0.3, "oferece"]], fala: 1, cara: "feliz", olhar: 0.7 }) + dono(830, 1340, 2.45, t, { dir: -1, pose: "queixo", cara: "feliz", olhar: 0.7 }));
  }, (t, d) => cam([540, 740, 1.2], ceu("tarde"), 0.06) + clarao(830, lerp(560, 700, t / d), 760, 0.95) + `<circle cx="830" cy="${n1(lerp(560, 700, t / d))}" r="96" fill="#ffe9ae"/>` + cam([540, 740, 1.15], monte(1000, 40, 1.2, "#a8644a"), 0.4) + clarao(480, 800, 620, 0.5) + J(450, 1500, lerp(3.2, 3.4, ease(t / d)), t, { pose: "peito", fala: [[0, 1], [d - 0.4, 0]], cara: "triste", olhar: 0.7, cima: 0.3 })), { tr: "funde", som: [[2, "vento"]] }),
  Q(30, "Mt 26,18", "Em tua casa quero celebrar a Páscoa", (t, d) => {
    const u = ease((t - 0.2) / 0.9), c = zum(t, d, 1, 1.08);
    return cenaculo(c, t, { janela: "tarde", luz: 0.3 + 0.4 * u }) + clarao(540, 760, 700 * u, 0.7) + cam(c, dono(300, 1200, 2.1, t, { pose: [[0, "maos"], [0.3, "abre"]], cara: "riso", olhar: 0.6, cima: 0.2 }) + ap("joao", 1010, 1195, 1.9, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.6 }) + ap("pedro", 800, 1205, 2, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.6, cima: 0.4 }) + toalha(1090, ""));
  }, { tr: "luz", som: [[0.2, "porta"]] }),
  Q(30, "Mt 26,18", "com os meus discípulos.’”", (t, d) => {
    const c = zum(t, d, 1.1, 1.02);
    return jerusalem([540, 740, 1.12], t, "dia", { semArvore: 1 }) + cam(c, [["bartolomeu", -330, 1185, 1.65], ["simao", -150, 1195, 1.75], ["mateus", 30, 1185, 1.75], ["filipe", 900, 1185, 1.75], ["menor", 1080, 1195, 1.75], ["tome", 1260, 1185, 1.7]].map(([n, x, y, s], i) => ap(n, x, y, s, t, { dir: x < 540 ? 1 : -1, pose: "maos", cara: i % 2 ? "riso" : "feliz", olhar: 0.7 })).join("") + clarao(540, 880, 540, 0.75) + ap("andre", 235, 1270, 2.1, t, { pose: "peito", cara: "riso", olhar: 0.7 }) + judas(850, 1270, 2.1, t, { dir: -1, pose: "esconde", olhar: [[0, 0.6], [0.9, -0.2]], cima: [[0, 0], [0.9, -0.7]] }) + J(540, 1290, 2.4, t, { pose: "acolhe", fala: [[0, 1], [d - 0.3, 0]], cara: "feliz", olhar: [[0, -0.6], [0.8, 0.8]] }));
  }),
  Q(34, "Mt 26,19", "Os discípulos fizeram como Jesus lhes tinha ordenado", (t, d) => {
    const x = lerp(300, 560, t / d), c = [540, 780, 1.03];
    return rua([lerp(480, 620, t / d), 780, 1.03], t, "dia") + cam(c, sobradinho(t, 1330, 1130, 1.15, 0) + P("idoso", -60, 1190, 1.8, t, { pose: "acena", cara: "riso", olhar: 0.7 }) + g(x + 330, 1235 - Math.abs(S(t * 7)) * 16, 1, ovelha(t * 2)) + ap("joao", x + 120, 1230, 2, t, { anda: "anda", pose: "carrega", cara: "riso", olhar: 0.6 }) + g(x + 124, 1010 - Math.abs(S(t * 8.5 + 1)) * 8, 1, cesto(1, compras)) + ap("pedro", x - 140, 1235, 2.05, t, { anda: "anda", pose: "carrega", cara: "feliz", olhar: 0.6 }) + g(x - 136, 1030 - Math.abs(S(t * 8.5 + 1)) * 8, 0.95, jarro("#5f9fb0", 1.1)));
  }, { tr: "desliza", som: [[0.2, "passos"], [1, "passos"], [1.8, "passos"]] }),
  Q(34, "Mt 26,19", "e prepararam a Páscoa.", (t, d) => {
    const c = chaves(t, [[0, 540, 860, 1.14], [d, 540, 770, 1]]);
    return cenaculo(c, t, { janela: "tarde", semLampada: 1, luz: 0.4 }) + cam(c, [-100, 220, 540, 860, 1180].map((x, i) => { const u = pop(t, 0.3 + i * 0.28, 0.4); return clarao(x, 420, 250 * u, 0.8) + g(x, 430, 0.8, pendente(t, i)); }).join("") + ap("pedro", 250, 1190, 1.95, t, { pose: "oferece", cara: "feliz", olhar: 0.5, cima: -0.3 }) + ap("joao", 850, 1190, 1.9, t, { dir: -1, pose: "alto", cara: "riso", olhar: 0.3, cima: 0.7, mao: g(0, -8, 0.7, lamparina(t)) }) + toalha(1050, [[-330, () => chato()], [-200, () => copo()], [-60, () => prato(0.85)], [100, () => chato()], [400, () => copo(1)], [540, () => prato(1, vezes(5, (i) => `<path d="M${-44 + i * 20} -4 q-8 -26 4 -40 q12 16 4 40Z" fill="${i % 2 ? "#5f9f4f" : "#7fb85f"}"/>`))], [680, () => chato(1.1)], [990, () => copo()], [1130, () => prato(0.85)], [1270, () => chato()], [1390, () => copo()]].map(([x, f], i) => g(x, 1046, 1, f())).join("")));
  }, { tr: "funde", som: [[0.4, "coro"]] }),
];
