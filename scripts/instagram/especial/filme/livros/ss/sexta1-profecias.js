// inclui: sexta1-dia.js
const CHAO_T = `<path d="M-600 1040 Q540 1000 1700 1044 V1400 H-600Z" fill="#b39a6a"/>`;
const fardo1 = (s = 1) => g(0, 0, s, `<path d="M-62 34 Q-84 -22 -40 -52 Q6 -78 48 -46 Q86 -12 62 34 Q0 56 -62 34Z" fill="#4a3826"/><path d="M-40 -52 Q6 -78 48 -46 Q10 -34 -40 -52Z" fill="#7a6248"/><path d="M-66 -4 Q0 22 74 -8 M-6 -66 Q-14 0 6 46" stroke="#2a1c10" stroke-width="7" fill="none"/>`);
const CRUZ_T = (x, y, s, o = 1, r = 0) => `<g opacity="${cl(o).toFixed(2)}">${g(x, y, s, `<path d="M-34 0 V-700 H34 V0Z M-250 -540 H250 V-472 H-250Z" fill="#6b4a2c"/>`, r)}</g>`;
const trouxas = (t) => [[-300, 0.5], [-190, 0.42], [-80, 0.5]].map(([dx, k], i) => g(dx, 14 + S(t * 3 + i) * 3, k, `<path d="M0 -110 V-50" stroke="#5a4028" stroke-width="12"/>` + fardo1())).join("");
const levando = (x, y, s, t, o = {}) => { const b = Math.abs(S(t * 8.5 + 1)) * 5 * s; return emTinta(comMadeiro(x, y - b, s) + g(x - 60 * s, y - 175 * s - b, s, trouxas(t), -18)) + J(x, y, s, t, { anda: "anda", pose: "segura", tomba: 4, olhar: 0.4, cima: -0.2, ...o }); };
const riscos = (t, n, fim, o = 1) => vezes(n, (i) => { const u = (t * 0.9 + sem(i + 9)) % 1, x = -380 + (i * 1840) / n + sem(i) * 40, y = lerp(150, fim(x), u); return `<path d="M${n1(x)} ${n1(y)} l-16 74" stroke="#4a3826" stroke-width="11" stroke-linecap="round" opacity="${(o * (u > 0.92 ? (1 - u) * 12 : 1)).toFixed(2)}"/>`; });
const doAlto = (x, y, t, u = 1) => feixe(x, 120, x, y, 70 * u, 260 * u, 0.55 * u) + clarao(x, 230, 330 * u, 0.7 * u);


const planos = [
  S1(1, 1, "Is 53,1", "Quem deu crédito ao que ouviu de nós?", profecia("isaias", (t, d) => {
    const v = t * 34;
    return [CHAO_T + g(760, 1030, 0.9, cidade15("#cdb88c", "#b39a6c")) + [[2, -300, 1], [0, -90, 1], [1, 90, 1], [5, 960, -1], [6, 1140, -1], [3, 1330, -1]].map(([i, x, l]) => um(i, x + v * l * -1, 1090, 1.7, t, { dir: -l, anda: "anda", cara: "sereno", olhar: 0.5 })).join(""), clarao(540, 800, 420, 0.8) + J(540, 1090, lerp(1.75, 1.9, t / d), t, { olhar: 0 })];
  }, { abre: 1 }), { tr: "funde", som: [[0.2, "vento"]] }),
  S1(2, 2, "Is 53,1", "E a quem foi revelado o braço do Senhor?", profecia("isaias", (t, d) => {
    const u = ease((t - 0.2) / 1.4);
    return [CHAO_T + um(0, 860, 1100, 2, t, { dir: 1, olhar: 0.7 }) + um(2, 1120, 1090, 1.95, t, { dir: 1, olhar: 0.7 }) + um(1, -130, 1090, 1.95, t, { dir: -1, olhar: 0.7 }) + op(1 - u, um(7, 270, 1130, 2, t, { dir: 1, olhar: 0.5, cima: 0.5 })), doAlto(560, 1090, t, u) + clarao(560, 760, 480 * u, 0.7) + J(560, 1100, 2.15, t, { dir: -1, pose: "leva", olhar: 0.5, cima: -0.3 }) + op(u, um(7, 270, 1130, 2, t, { olhar: 0.7, cima: 0.6, cara: "feliz" }))];
  }), { pausa: 0.9, som: [[0.5, "coro"]] }),

  S1(42, 42, "Is 50,6", "Não desviei o rosto", profecia("isaias", (t, d) => ["", clarao(560, 760, 560, 0.8) + preso(560, EM_PE ? 1420 : 1370, lerp(2.8, 2.95, t / d), t, { olhar: [[0, 0.5], [0.7, 0]], cima: 0 })], { abre: 1 }), { tr: "funde" }),
  S1(43, 42, "Is 50,6", "dos que me afrontavam e cuspiam em mim.", profecia("isaias", (t, d) => [
    CHAO_T + [[0, 130, 1, "aponta"], [3, -90, 1, "cruzados"], [5, -300, 1, "aponta"], [0, 950, -1, "aponta"], [3, 1160, -1, "cruzados"], [2, 1370, -1, "maos"]].map(([i, x, l, p], j) => um(i, x + l * 40 * ease(t / d), 1120, 2.1, t, { dir: l, pose: p, k: j * 2, olhar: 0.7, cara: "bravo" })).join(""),
    clarao(540, 780, 480, 0.9) + preso(540, 1130, lerp(2.2, 2.35, t / d), t, { olhar: 0, cima: 0.1 }),
  ]), { pausa: 0.9, som: [[0.4, "sombra"]] }),

  S1(82, 82, "Zc 11,13", "Tomei as trinta moedas de prata", profecia("zacarias", (t, d) => [
    CHAO_T + autor("zacarias", 250, 1150, 2.35, t, { pose: "leva", olhar: 0.8, cima: -0.4 }) + g(700, 1130, 1.6, mesa(230)),
    clarao(700, 940, 300, 0.45) + vezes(30, (i) => { const c = i % 6, l = Math.floor(i / 6), q = cl((t - 0.5 - i * 0.035) / 0.2); return q <= 0 ? "" : g(576 + c * 50, 1012 - l * 20 - 90 * (1 - q) * (1 - q), 1, `<ellipse rx="25" ry="11" cy="7" fill="#8f98a4"/><ellipse rx="25" ry="11" fill="#e3e7ec"/><ellipse rx="13" ry="5" fill="none" stroke="#8f98a4" stroke-width="3"/>`); }),
  ], { abre: 1 }), { tr: "funde", musica: "sereno" }),
  S1(83, 82, "Zc 11,13", "e as lancei na casa do Senhor,", profecia("zacarias", (t, d) => [
    CHAO_T + g(620, 1080, 1.9, `<rect x="-260" y="-60" width="520" height="66" fill="#c9ad7a"/><rect x="-150" y="-330" width="300" height="280" fill="#ead6a6"/><path d="M-170 -330 H170 V-362 H-170Z" fill="#8a6a34"/><path d="M-58 -50 V-200 Q0 -254 58 -200 V-50Z" fill="#4a3420"/>${[-120, -88, 88, 120].map((x) => `<rect x="${x - 9}" y="-320" width="18" height="270" fill="#b3966a"/>`).join("")}`),
    clarao(620, 900, 260, 0.7) + vezes(30, (i) => { const q = cl((t - i * 0.035) / 0.9); return q <= 0 ? "" : moeda(lerp(lerp(120, 300, sem(i)), 540 + sem(i + 3) * 170, q), lerp(1120, 1090 + sem(i + 8) * 60, q) - 330 * S(q * PI), 0.85, t * 260 * (1 - q) + i * 40); }),
  ]), { pausa: 0.9 }),

  S1(131, 131, "Is 53,4", "Verdadeiramente, foi ele quem tomou sobre si", profecia("isaias", (t, d) => [
    CHAO_T + um(2, 150, 1110, 2, t, { olhar: 0.7, cara: "triste", inclina: 8, pose: "oferece" }) + um(4, -140, 1100, 2, t, { olhar: 0.7, cara: "triste", pose: "cobre" }) + um(9, 950, 1110, 2, t, { dir: -1, olhar: 0.7, cara: "triste", pose: "oferece" }) + um(5, 1230, 1100, 2, t, { dir: -1, olhar: 0.7, cara: "triste", inclina: -8 }),
    clarao(540, 820, 440, 0.8) + J(540, 1130, 2.3, t, { pose: "acolhe1", olhar: [[0, -0.6], [1.3, 0.6]], cima: -0.3 }) + emTinta([[290, 1], [800, -1]].map(([x, l], i) => { const u = ease((t - 0.4 - i * 0.6) / 1); return g(lerp(x, 540 - l * 62, u), lerp(920, 905, u) - 40 * S(u * PI), 0.75, fardo1()); }).join("")),
  ], { abre: 1 }), { tr: "funde", musica: "sereno", som: [[0.2, "vento"]] }),
  S1(132, 131, "Is 53,4", "as nossas fraquezas e carregou as nossas dores.", profecia("isaias", (t, d) => {
    const x = lerp(560, 690, t / d);
    return [CHAO_T + g(1240, 1040, 1.1, `<path d="M-300 10 Q-60 -200 60 -210 Q200 -200 420 10Z" fill="#c2a670"/>`) + um(2, x - 530, 1115, 1.9, t, { anda: "anda", olhar: 0.7, cara: "feliz" }) + um(4, x - 760, 1105, 1.9, t, { anda: "anda", olhar: 0.7, cara: "feliz" }) + um(7, x + 330, 1125, 1.8, t, { anda: "anda", olhar: -0.5, cara: "feliz" }), clarao(x, 840, 400, 0.8) + levando(x, 1130, 1.95, t)];
  }), { pausa: 0.5 }),
  S1(134, 134, "Is 53,5", "Mas ele foi ferido por causa das nossas iniquidades,", profecia("isaias", (t, d) => [
    CHAO_T + um(1, 330, 1130, 1.6, t, { cara: "triste", olhar: 0.6, cima: 0.4, pose: "ora" }) + um(7, 470, 1150, 1.65, t, { cara: "triste", cima: 0.6 }) + um(2, 780, 1130, 1.6, t, { dir: -1, cara: "triste", olhar: 0.6, cima: 0.4, pose: "ora" }) + riscos(t, 26, (x) => (x > 250 && x < 880 ? 560 : 1010)),
    clarao(540, 760, 460, 0.7) + J(600, 1130, 2.5, t, { pose: "suspende", cara: "triste", cima: 0.3, olhar: 0 }) + um(8, 440, 1160, 1.55, t, { cara: "triste", olhar: 0.5, cima: 0.6, pose: "abraca" }),
  ]), { som: [[0.2, "vento"]] }),
  S1(135, 134, "Is 53,5", "foi esmagado por causa dos nossos crimes.", profecia("isaias", (t, d) => {
    const u = ease(t / d);
    return [CHAO_T + `<linearGradient id="peso" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2614" stop-opacity=".95"/><stop offset="1" stop-color="#3a2614" stop-opacity="0"/></linearGradient><rect x="-700" y="${n1(lerp(-700, -330, u))}" width="2500" height="1250" fill="url(#peso)"/>` + riscos(t, 26, () => 1010, 0.8), clarao(540, 920, 420, 1) + J(540, 1140, 2.4, t, { ajoelha: 1, pose: "maos", cara: "reza", inclina: 6 * u, cima: -0.7 })];
  }), { pausa: 0.6, som: [[0.5, "sombra"]] }),
  S1(136, 136, "Is 53,5", "O castigo que nos devia trazer a paz", profecia("isaias", (t, d) => {
    const u = ease((t - 0.3) / 1);
    return [CHAO_T + um(0, lerp(210, 360, u), 1120, 2.15, t, { dir: u < 0.2 ? -1 : 1, pose: u < 0.2 ? "cruzados" : "leva", cara: u < 0.2 ? "bravo" : "triste", olhar: 0.7 }) + um(5, lerp(870, 720, u), 1120, 2.15, t, { dir: u < 0.2 ? 1 : -1, pose: u < 0.2 ? "cruzados" : "leva", cara: u < 0.2 ? "bravo" : "triste", olhar: 0.7 }), clarao(540, 760, 300 * u, 0.7) + op(u, g(540, lerp(430, 520, u), 1.25, pomba15(t)))];
  })),
  S1(137, 136, "Is 53,5", "caiu sobre ele,", profecia("isaias", (t, d) => { const u = ease(t / 0.9); return [CHAO_T + CRUZ_T(560, 1080, 1.15, 0.75 * u), clarao(540, 860, 460, 0.8) + J(540, 1130, 2.2, t, { pose: "abre", cara: "triste", cima: 0.5, olhar: 0 })]; }), { som: [[0.3, "sombra"]] }),
  S1(138, 136, "Is 53,5", "e nós fomos curados pelas suas feridas.", profecia("isaias", (t, d) => {
    const L = [[2, 160, 1], [4, -110, 1], [9, 930, -1], [5, 1200, -1], [7, 330, 1], [8, 760, -1]], q = (i) => ease((t - 0.3 - i * 0.28) / 0.8), ps = (i, cara) => { const [k, x, l] = L[i]; return um(k, x, i > 3 ? 1165 : 1105, i > 3 ? 1.75 : 2, t, { dir: l, olhar: 0.7, cima: 0.2, cara, pose: "noPeito" }); };
    return [CHAO_T + L.map((_, i) => (q(i) < 1 ? op(1 - q(i), ps(i, "triste")) : "")).join(""), clarao(540, 780, 900 * ease(t / d), 0.75) + L.map((_, i) => (q(i) > 0 ? op(q(i), ps(i, "feliz")) : "")).join("") + J(540, 1110, 2.2, t, { pose: "acolhe1", olhar: S(t * 1.5) * 0.4 })];
  }), { pausa: 0.8, som: [[0.4, "coro"]] }),
  S1(139, 139, "Is 53,6", "Todos nós andávamos desgarrados como ovelhas;", profecia("isaias", (t, d) => [
    `<path d="M-600 760 Q200 640 700 740 T1800 700 V1400 H-600Z" fill="#c9b27e"/><path d="M-600 960 Q300 860 1000 950 T1800 920 V1400 H-600Z" fill="#b39a6a"/>` + [[430, 740, 0.8, -1], [760, 720, 0.75, 1], [240, 890, 1.1, -1], [900, 880, 1.05, 1], [560, 1060, 1.5, 1], [-160, 850, 1, -1], [1240, 860, 1, 1], [80, 1090, 1.4, -1], [1060, 1080, 1.4, 1]].map(([x, y, s, l], i) => g(x + l * t * (16 + i * 3), y, [s * l, s], ovelha(t * 0.7 + i, i))).join(""), "",
  ])),
  S1(140, 139, "Is 53,6", "cada um se desviou pelo seu caminho.", profecia("isaias", (t, d) => [
    `<path d="M-600 700 Q300 620 1000 690 T1800 660 V1400 H-600Z" fill="#b39a6a"/><path d="M500 1300 Q520 1000 200 820 T-300 660 M560 1300 Q560 980 560 660 M620 1300 Q620 1000 900 850 T1400 660" stroke="#efdcae" stroke-width="62" fill="none" stroke-linecap="round"/>` + g(lerp(330, 170, t / d), lerp(890, 810, t / d), [-1.9, 1.9], ovelha(t, 1)) + g(560, lerp(930, 790, t / d), 1.7, ovelha(t + 1, 2)) + g(lerp(790, 960, t / d), lerp(920, 850, t / d), 1.9, ovelha(t + 2, 3)), "",
  ]), { pausa: 0.5, som: [[0.3, "vento"]] }),
  S1(141, 141, "Is 53,6", "E o Senhor fez cair sobre ele", profecia("isaias", (t, d) => { const u = ease(t / d); return [CHAO_T + CRUZ_T(540, 1090, 1.2, 0.35 + 0.5 * u) + [[-60, 1], [170, 1], [920, -1], [1160, -1]].map(([x, l], i) => g(x, 1110, [1.5 * l, 1.5], ovelha(t * 0.4 + i, i))).join(""), doAlto(540, 1090, t, 1) + clarao(540, 880, 380, 0.7) + J(540, 1130, 2.1, t, { pose: "acolhe1", cara: "sereno", cima: 0.5, olhar: 0 })]; }), { som: [[0.3, "coro"]] }),
  S1(142, 141, "Is 53,6", "a iniquidade de todos nós.", profecia("isaias", (t, d) => {
    const x = lerp(590, 740, t / d);
    return [CHAO_T, clarao(x, 860, 460, 0.85) + levando(x, 1110, 1.95, t) + [170, 330, -350, -520].map((dx, i) => g(x - (dx > 0 ? dx * 1.35 + 90 : dx), 1120 + (i % 2) * 34, 1.3, ovelha(t + i * 0.4, i))).join("")];
  }), { pausa: 1 }),

  S1(154, 154, "Is 53,3", "Era objeto de desprezo e o último dos homens,", profecia("isaias", (t, d) => [
    CHAO_T + [[0, 200, -1], [1, -40, -1], [5, -270, -1], [3, 880, 1], [2, 1110, 1], [0, 1340, 1]].map(([i, x, l], j) => um(i, x + l * 50 * ease(t / d), 1110, 2.05, t, { dir: l, k: j * 2.2, pose: j % 2 ? "nosOlhos" : "cruzados", cara: "serio", olhar: 0.7 })).join(""),
    clarao(540, 800, 420, 0.85) + coroado(540, 1120, lerp(1.95, 2.05, t / d), t, { olhar: 0, cima: -0.4 }),
  ], { abre: 1 }), { tr: "funde", musica: "sereno" }),
  S1(155, 154, "Is 53,3", "um varão de dores, experimentado nos sofrimentos.", profecia("isaias", (t, d) => ["", clarao(560, 760, 620, 0.9) + coroado(560, lerp(1420, 1500, ease(t / d)) - (EM_PE ? 0 : 60), lerp(2.8, 3.1, ease(t / d)), t, { cara: "triste", lagrima: 1, olhar: [[0, -0.3], [1.4, 0]], cima: [[0, -0.6], [1.6, 0]] })]), { pausa: 1.1, som: [[0.8, "vento"]] }),
];
