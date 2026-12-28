// inclui: 6-pecas.js
const inimigo6 = (x, y, s, t, o = {}) => P("homem2", x, y, s, t, { k: 6, ...o, roupa: { tunica: "#8a5a4a", manto: "#4a3f52", faixa: "#2e2834", pele: 1, cabelo: "#1d120a", barba: 1 } });
const bom6 = (x, y, s, t, o = {}) => quem("noe", x, y, s, t, o);
const abismo6 = (c, t, n, tabuas = 0, dentro = "") => colinas(c, t, n) + cam(c, g(0, -120, 1, `<path d="M-1200 1130 H330 L360 1240 L320 1400 L380 1700 V2900 H-1200Z" fill="#8a6a4a"/><path d="M2300 1130 H750 L720 1240 L760 1400 L700 1700 V2900 H2300Z" fill="#8a6a4a"/><path d="M-1200 1130 H330 L344 1180 H-1200Z M2300 1130 H750 L736 1180 H2300Z" fill="#7aa552"/><path d="M330 1130 H750 L720 1240 L760 1400 L700 1700 V2900 H380 V1700 L320 1400 L360 1240Z" fill="#2c2a40"/>${vezes(6, (i) => i < tabuas ? `<rect x="${326 + i * 72}" y="${n1(1122 + 10 * S(PI * (i + 0.5) / 6))}" width="62" height="28" rx="6" fill="${i % 2 ? "#d9a566" : "#c08a52"}" stroke="#6b4426" stroke-width="5"/>` : "")}${tabuas ? `<path d="M310 1076 Q540 1126 770 1076" stroke="#d9b98a" stroke-width="10" fill="none"/>` : ""}` + dentro));
const balcao6 = (c, t, dentro) => vila(c, t, "dia") + cam(c, `<path d="M-300 380 H1400 L1460 520 H-360Z" fill="#c9566a"/>${vezes(9, (i) => `<path d="M${-300 + i * 200} 380 h100 l${i < 4 ? -8 : 8} 140 h-104Z" fill="#fff1dc"/>`)}<path d="M-240 520 V1160 M1340 520 V1160" stroke="#7d5230" stroke-width="28"/>` + dentro);
const presente6 = (s, cor, fita) => g(0, 0, s, `<rect x="-60" y="-50" width="120" height="100" rx="8" fill="${cor}"/><path d="M0 -50 V50 M-60 0 H60" stroke="${fita}" stroke-width="16"/><path d="M0 -50 Q-50 -96 -44 -54 Q-30 -40 0 -50 Q50 -96 44 -54 Q30 -40 0 -50Z" fill="${fita}"/>`);

const planos = [
  L6("a", 27, "Mas a vós, que me ouvis, eu digo:", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return planicie6(c, t, "dia", quem("rute", 215, 1250, 2.15, t, { pose: "ouvido", cara: "feliz", olhar: 0.6 }) + quem("eli", 860, 1250, 2.15, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.6 }) + clarao(540, 760, 420, 0.5) + J(540, 1235, 2.4, t, { pose: "leva7", fala: 1, cara: "riso", olhar: S(t * 2) * 0.6 }) + alas(t, ["dan", "mara", "moco", "idosa"], 1240, 2, { pose: "peito", cara: "feliz" }));
  }, { tr: "luz", musica: "sereno", som: [[0.4, "passaros"]] }),
  L6("a", 27, "amai os vossos inimigos,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), u = ease((t - 0.3) / 0.8), n = Math.floor(6 * cl((t - 0.3) / 1.1));
    return abismo6(c, t, "ouro", n, bom6(190, 1135, 1.95, t, { pose: "oferece", cara: "riso", olhar: 0.7 }) + inimigo6(890, 1135, 1.95, t, { dir: -1, pose: "cruzados", cara: u > 0.6 ? "surpresa" : "serio", olhar: 0.7 })) + (u > 0 ? clarao(540, 640, 170, 0.7) + g(540, 640, 1.2 * pop(t, 0.6, 0.4), pao6(1)) : "");
  }, { tr: "funde", som: [[0.4, "batida"], [0.8, "batida"]] }),
  L6("a", 27, "fazei o bem aos que vos odeiam,", (t, d) => {
    const c = zum(t, d, 1.03, 1.09);
    return colinas(c, t, "dia") + cam(c, bom6(280, 1240, 2.3, t, { pose: "oferece", cara: "riso", olhar: 0.7, mao: g(20, -6, 0.6, cesto(1)) }) + inimigo6(810, 1240, 2.3, t, { dir: -1, pose: [[0, "cruzados"], [1.1, "maos"]], cara: [[0, "serio"], [1.1, "surpresa"]], olhar: 0.7 }) + vezes(14, (i) => `<rect x="${-560 + i * 170}" y="1130" width="30" height="170" rx="10" fill="#a5703f"/>`) + `<path d="M-700 1175 H1900 M-700 1245 H1900" stroke="#8a5a34" stroke-width="24"/>` + g(1210, 1200, 1.3, galinha(t, 1)) + g(-180, 1140, 1.3, arvore(t, 2)));
  }, { tr: "desliza", som: [[0.6, "passos"]] }),
  L6("b", 28, "bendizei os que vos amaldiçoam", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), b = pop(t, 0.1, 0.4), f = pop(t, 0.8, 0.5);
    return vila(c, t, "dia") + cam(c, inimigo6(840, 1250, 2.35, t, { dir: -1, pose: "aponta7", fala: 1, cara: "serio", olhar: 0.7 }) + bom6(255, 1250, 2.35, t, { pose: "bencao", cara: "riso", olhar: 0.7 }) + g(790, 470, 0.85 * b, balao(0, 0, 1, g(0, -36, 1, riscos6()))) + g(330, 450, 0.95 * f, `<g transform="scale(-1 1)">${balao(0, 0, 1, "")}</g>` + g(0, 40, 0.8, flor(t, 1, "#e8737a", 1.5)) + estrelinha(80, -70, 1.4, t * 50)));
  }, { tr: "funde", som: [[0.1, "sombra"], [0.8, "estouro"]] }),
  L6("b", 28, "e orai pelos que vos caluniam.", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return quartoM(c, t, "noite") + cam(c, bom6(300, 1240, 2.3, t, { ajoelha: 1, pose: "ora", cara: "reza", cima: 0.7 }) + g(560, 1190, 1.3, lamparina(t)) + quadro(780, 560, 0.9, `or6${Math.round(d * 100)}`, `<rect x="-300" y="-220" width="600" height="440" fill="#ffe2a0"/>` + clarao(0, 40, 260, 0.8) + inimigo6(0, 250, 1.35, t, { pose: "peito", cara: "feliz", olhar: 0 }))) + poeira(t, 14);
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  L6("a", 29, "A quem te bater numa face,", (t, d) => {
    const c = zum(t, d, 1.05, 1.14);
    return vila(c, t, "ouro") + multiplica("#8a7f9c", 0.25) + cam(c, inimigo6(880, 1250, 2.2, t, { dir: 1, pose: "ombrinhos", cara: "triste", cima: -0.5 }) + bom6(330, 1290, 2.7, t, { pose: "bocaL" in POSES ? "bocaL" : "queixo", cara: "triste", olhar: 0.5, cima: 0 }) + vezes(3, (i) => g(540 + i * 30, 650 - i * 36, pop(t, 0.1 + i * 0.12, 0.3) * 0.8, estrelinha(0, 0, 1.4, t * 80))));
  }, { tr: "funde", som: [[0.1, "batida"]] }),
  L6("a", 29, "oferece também a outra.", (t, d) => {
    const c = zum(t, d, 1.05, 1.12);
    return vila(c, t, "ouro") + clarao(400, 760, 520, 0.8) + cam(c, bom6(340, 1280, 2.6, t, { pose: "noPeito5", cara: "feliz", olhar: [[0, -0.8], [0.8, 0.8]] }) + inimigo6(830, 1260, 2.3, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.5, "vento"]] }),
  L6("a", 29, "E a quem te tirar o manto,", (t, d) => {
    const c = vai(t, d, 510, 570, 1.03), u = ease(t / d), x = 60 * u;
    return colinas(c, t, "dia") + cam(c, bom6(250, 1245, 2.3, t, { pose: "maos", cara: "surpresa", olhar: 0.7, roupa: { tunica: "#e9a05a", manto: "#e9a05a", pele: 2, cabelo: "#17100a", barba: 1 } }) + inimigo6(800 + x, 1245, 2.25, t, { dir: 1, anda: "anda", pose: "carrega", cara: "serio" }) + g(840 + x, 1000, 1, `<path d="M-130 -30 Q-60 -84 60 -60 Q150 -40 130 40 Q60 90 -60 70 Q-150 50 -130 -30Z" fill="#5a6f9a"/><path d="M-90 -20 Q0 10 100 -20 M-90 26 Q0 50 90 24" stroke="#465a80" stroke-width="10" fill="none"/>`));
  }, { tr: "desliza", som: [[0.3, "papel"], [0.8, "passos"]] }),
  L6("a", 29, "não impeças de levar também a túnica.", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return colinas(c, t, "ouro") + cam(c, bom6(280, 1250, 2.35, t, { pose: "oferece", cara: "riso", olhar: 0.7, roupa: { tunica: "#f1e6d0", manto: "#f1e6d0", pele: 2, cabelo: "#17100a", barba: 1 } }) + inimigo6(840, 1250, 2.3, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }) + g(lerp(470, 560, ease(t / d)), 985, 0.95, `<rect x="-92" y="-44" width="184" height="88" rx="16" fill="#e9a05a"/><path d="M-92 -6 H92 M-92 20 H92" stroke="#c98043" stroke-width="9"/><path d="M-30 -44 q30 26 60 0" stroke="#c98043" stroke-width="10" fill="none"/>`));
  }, { tr: "funde", som: [[0.4, "papel"]] }),
  L6("a", 30, "Dá a todo aquele que te pedir,", (t, d) => {
    const c = vai(t, d, 515, 565, 1.03);
    return balcao6(c, t, quem("rute", 270, 1200, 2.2, t, { pose: "oferece", cara: "riso", olhar: 0.7, mao: g(20, -8, 0.62, pao6(1)) }) + `<path d="M-200 1130 H480 V1280 H-200Z" fill="#a5703f"/><path d="M-230 1120 H500" stroke="#c08a52" stroke-width="30" stroke-linecap="round"/>` + vezes(5, (i) => g(-150 + i * 118, 1086, 0.8, pao6(1))) + quem("idoso", 650, 1250, 2.05, t, { dir: -1, pose: "oferece", cara: "riso", olhar: 0.6 }) + quem("menina2", 870, 1262, 2.05, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.6 }) + quem("moco", 1180, 1250, 2.05, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.6 }));
  }, { tr: "luz", musica: "caminho", som: [[0.4, "risada"]] }),
  L6("a", 30, "e não reclames de volta o que é teu a quem o tomar.", (t, d) => {
    const c = zum(t, d, 1.02, 1.07), u = 180 * t / d;
    return relva(c, t, "ouro") + cam(c, inimigo6(780 + u, 1200, 1.75, t, { anda: "anda", pose: "ombro", cara: "surpresa", olhar: -0.5, mao: g(0, -10, 0.8, saco(1, "#c9a15a")) }) + bom6(320, 1250, 2.4, t, { pose: "acena", cara: "riso", olhar: 0.7 }) + g(120, 1255, 1, cesto(0)) + g(-180, 1240, 1.2, ovelha(t)));
  }, { tr: "desliza", som: [[0.3, "passos"], [0.9, "vento"]] }),
  L6("b", 31, "Assim como quereis que os homens vos façam,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return colinas(c, t, "dia") + cam(c, quem("rapaz", 700, 1262, 2.35, t, { ajoelha: 0.7, pose: "oferece", dir: -1, cara: "triste", olhar: 0.7, cima: 0.6 }) + quem("menina", 300, 1255, 2.45, t, { pose: "oferece", cara: "riso", olhar: 0.7, cima: -0.4 }) + g(1010, 1240, 1.1, pedra(1)) + g(1200, 1240, 1.2, arvore(t, 3)));
  }, { tr: "funde", som: [[0.4, "passos"]] }),
  L6("b", 31, "fazei também vós a eles.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), p = Math.abs(S(t * 5)) * 16;
    return colinas(c, t, "ouro") + clarao(540, 800, 480, 0.6) + cam(c, quem("rapaz", 330, 1255 - p, 2.45, t, { pose: "oferece", cara: "riso", olhar: 0.7 }) + quem("menina", 740, 1262 - p, 2.35, t, { ajoelha: 0.4, dir: -1, pose: "oferece", cara: "riso", olhar: 0.7, cima: 0.5 }) + g(-140, 1240, 1.2, arvore(t, 3)) + g(1190, 1235, 1.2, ovelha(t)));
  }, { tr: "funde", som: [[0.3, "risada"]] }),
  L6("a", 32, "Se amais os que vos amam,", (t, d) => {
    const c = zum(t, d, 1.02, 1.07);
    return vila(c, t, "dia") + cam(c, quem("abraao", 290, 1240, 2.25, t, { pose: "abraco", cara: "riso", olhar: 0.6 }) + quem("mara", 620, 1240, 2.2, t, { dir: -1, pose: "abraco", cara: "riso", olhar: 0.6 }) + quem("menino", 445, 1265, 1.95, t, { pose: "alegria", cara: "riso" }) + quem("menina2", 890, 1262, 1.85, t, { dir: 1, pose: "ombrinhos", cara: "triste", olhar: -0.7 }) + quem("eli", -120, 1240, 2.1, t, { pose: "abraco", cara: "riso", olhar: 0.6 }));
  }, { tr: "desliza", som: [[0.3, "risada"]] }),
  L6("a", 32, "que mérito tereis?", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return planicie6(c, t, "dia", J(540, 1290, 2.8, t, { pose: "maos", fala: 1, cara: "feliz", olhar: S(t * 2) * 0.7 }));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  L6("a", 32, "Porque também os pecadores amam os que os amam.", (t, d) => {
    const c = zum(t, d, 1.02, 1.07);
    return salaZ(c, t, "noite") + cam(c, clarao(540, 900, 420, 0.7) + inimigo6(330, 1190, 2.3, t, { pose: "ombro5", cara: "riso", olhar: 0.7 }) + P("homem", 750, 1190, 2.25, t, { dir: -1, pose: "ombro5", cara: "riso", olhar: 0.7, k: 8, roupa: { tunica: "#7a6a4a", manto: "#8a4a3f", pele: 0, cabelo: "#5a3a1f", barba: 1 } }) + g(540, 1220, 1.5, mesa(300, g(-110, -34, 0.9, taca5(1)) + g(110, -34, 0.9, taca5(1)) + g(0, -30, 0.8, pao6(1)))));
  }, { tr: "funde", som: [[0.3, "risada"]] }),
  L6("a", 33, "Se fizerdes o bem aos que vos fazem o bem,", (t, d) => {
    const c = zum(t, d, 1.02, 1.07), u = ease((t % 1.6) / 1.1);
    return vila(c, t, "dia") + cam(c, quem("moco", 260, 1245, 2.3, t, { pose: "oferece", cara: "riso", olhar: 0.7 }) + quem("mulher2", 820, 1245, 2.3, t, { dir: -1, pose: "oferece", cara: "riso", olhar: 0.7 }) + g(lerp(420, 660, u), 930 - 70 * S(PI * u), 0.95, presente6(1, "#58b3a8", "#f6c95c")) + g(lerp(660, 420, u), 1070 + 40 * S(PI * u), 0.95, presente6(1, "#e8737a", "#fff1dc")));
  }, { tr: "desliza", som: [[0.4, "passos"]] }),
  L6("a", 33, "que mérito tereis?", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return planicie6(c, t, "dia", J(330, 1255, 2.45, t, { pose: "leva7", fala: 1, cara: "feliz", olhar: 0.7 }) + ap("filipe", 780, 1250, 2.3, t, { dir: -1, pose: "queixo", cara: "surpresa", olhar: 0.7 }) + ap("tome", 1190, 1245, 2.15, t, { dir: -1, pose: "queixo", cara: "surpresa", olhar: 0.7 }) + ap("andre", -110, 1245, 2.15, t, { pose: "queixo", cara: "surpresa", olhar: 0.7 }));
  }, { tr: "funde" }),
  L6("a", 33, "Porque também os pecadores fazem o mesmo.", (t, d) => {
    const c = zum(t, d, 1.03, 1.09), v = S(t * 2.4) * 7;
    return vila(c, t, "ouro") + cam(c, `<path d="M540 420 V1200 M430 1220 H650" stroke="#8a5a34" stroke-width="30" stroke-linecap="round"/><g transform="rotate(${n1(v)} 540 460)"><path d="M210 460 H870" stroke="#a5703f" stroke-width="26" stroke-linecap="round"/></g>${[-1, 1].map((k) => { const x = 540 + k * 320, y = 460 + k * v * 5.6; return `<path d="M${x - 120} ${n1(y + 250)} L${x} ${n1(y)} L${x + 120} ${n1(y + 250)}" stroke="#7d5230" stroke-width="9" fill="none"/>` + g(x, y + 215, 1.05, presente6(1, k < 0 ? "#58b3a8" : "#e8737a", k < 0 ? "#f6c95c" : "#fff1dc")) + `<path d="M${x - 140} ${n1(y + 250)} H${x + 140} Q${x + 100} ${n1(y + 320)} ${x} ${n1(y + 320)} Q${x - 100} ${n1(y + 320)} ${x - 140} ${n1(y + 250)}Z" fill="${OURO}"/>`; }).join("")}` + inimigo6(-190, 1245, 2.2, t, { pose: "queixo", cara: "feliz", olhar: 0.7 }) + quem("moco", 1270, 1245, 2.2, t, { dir: -1, pose: "queixo", cara: "feliz", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.3, "batida"]] }),
  L6("a", 34, "E se emprestardes àqueles de quem esperais receber,", (t, d) => {
    const c = zum(t, d, 1.03, 1.09);
    return balcao6(c, t, quem("moco", 290, 1200, 2.3, t, { pose: "oferece", cara: "feliz", olhar: 0.7 }) + rico6(820, 1200, 2.3, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }) + `<path d="M-200 1130 H1290 V1290 H-200Z" fill="#a5703f"/><path d="M-230 1120 H1320" stroke="#c08a52" stroke-width="30" stroke-linecap="round"/>` + g(540, 1096, 0.9, montinho(8)) + g(400, 1080, 1, `<path d="M-60 0 L-40 -120 H60 L40 0Z" fill="#fff6e0"/><path d="M-30 -92 h62 M-34 -66 h62 M-38 -40 h50" stroke="#8a7458" stroke-width="7"/>`));
  }, { tr: "desliza", som: [[0.4, "papel"], [0.9, "batida"]] }),
  L6("a", 34, "que mérito tereis?", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return planicie6(c, t, "ouro", g(-40, 1140, 1.4, arvore(t, 1)) + g(1130, 1140, 1.4, arvore(t, 4)) + clarao(540, 760, 460, 0.6) + J(540, 1280, 2.7, t, { pose: "bencao", fala: 1, cara: "feliz", olhar: [[0, 0.7], [d * 0.5, -0.7]] }));
  }, { tr: "funde" }),
  L6("a", 34, "Porque também os pecadores emprestam uns aos outros,", (t, d) => {
    const c = vai(t, d, 515, 565, 1.02), u = (t * 0.9) % 1;
    return vila(c, t, "noite", { luz: 1 }) + cam(c, clarao(540, 1000, 420, 0.7) + inimigo6(230, 1245, 2.2, t, { pose: "oferece", cara: "feliz", olhar: 0.7 }) + P("homem", 540, 1245, 2.15, t, { pose: "oferece", cara: "feliz", olhar: 0.7, k: 8, roupa: { tunica: "#7a6a4a", manto: "#8a4a3f", pele: 0, cabelo: "#5a3a1f", barba: 1 } }) + quem("moco", 850, 1245, 2.2, t, { dir: -1, pose: "oferece", cara: "feliz", olhar: 0.7 }) + [0, 1].map((i) => moeda11(lerp(370 + i * 310, 440 + i * 280, u), 960 - 60 * S(PI * u), 1.1, u * 180)).join(""));
  }, { tr: "funde", som: [[0.3, "batida"], [0.9, "batida"]] }),
  L6("a", 34, "para receberem outro tanto.", (t, d) => {
    const c = zum(t, d, 1.05, 1.12), n = Math.floor(cl(t / 1.1) * 9);
    return salaZ(c, t, "noite") + multiplica("#8a86a8", 0.2) + cam(c, `<path d="M-300 1030 H1400 V1090 H-300Z" fill="#a5703f"/><path d="M-300 1030 H1400" stroke="#c08a52" stroke-width="18"/>` + g(330, 1010, 1.5, torre6(9)) + g(750, 1010, 1.5, torre6(n)) + maozona(910, 1010 - n * 33 - 70, 200, 1.3, "#4a3f52", PELE[1]) + `<path d="M430 860 H650 M430 920 H650" stroke="#fff1dc" stroke-width="20" stroke-linecap="round" opacity="${n >= 9 ? 1 : 0.15}"/>`);
  }, { tr: "funde", som: [[0.2, "batida"], [0.6, "batida"], [1, "batida"]] }),
  L6("b", 35, "Amai, pois, os vossos inimigos,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return abismo6(c, t, "ouro", 6, clarao(540, 860, 460, 0.9) + bom6(400, 1130, 2, t, { pose: "abraco", cara: "riso", olhar: 0.7 }) + inimigo6(665, 1130, 2, t, { dir: -1, pose: "abraco", cara: "riso", olhar: 0.7 })) + faiscas(540, 700, t, 0.3, 14, 300);
  }, { tr: "luz", musica: "gloria", som: [[0.3, "coro"]] }),
  L6("b", 35, "fazei o bem e emprestai", (t, d) => {
    const u = 110 * t / d, c = [540, 780, 1.03];
    return relva(c, t, "dia") + cam(c, bom6(210, 1245, 2.25, t, { pose: "acena", cara: "riso", olhar: 0.7 }) + g(760 + u, 1235, 1.75, burrico(t, { anda: 1 })) + inimigo6(560 + u, 1250, 2.1, t, { anda: "anda", pose: "redea", cara: "riso", olhar: -0.6 }));
  }, { tr: "desliza", som: [[0.2, "passos"], [0.8, "passos"]] }),
  L6("b", 35, "sem esperar nada em troca.", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return cam(c, ceu("dia"), 0.1) + cam(c, nuvem(100 + t * 16, 420, 1.2) + nuvem(860 + t * 10, 560, 0.9), 0.3) + clarao(540, 800, 520, 0.9) + cam(c, maozona(lerp(470, 330, ease(t / 1.1)), 960, -10, 1.35, "#5f7fa8", PELE[2]) + g(1080, 0, [-1, 1], maozona(lerp(470, 330, ease(t / 1.1)), 960, -10, 1.35, "#e2934c", PELE[2])) + vezes(6, (i) => { const u = cl((t - 0.3 - i * 0.1) / 1.3); return u <= 0 ? "" : g(540 + (i - 2.5) * 150 * u, 880 - 460 * u * (0.7 + sem(i) * 0.5), 0.7, borboleta(t + i, ["#f6c95c", "#e8737a", "#8fd3f5"][i % 3])); }));
  }, { tr: "luz", som: [[0.3, "vento"]] }),
  L6("b", 35, "E a vossa recompensa será muito grande,", (t, d) => {
    const u = t / d, c = [540, lerp(820, 740, ease(u)), 1.03];
    return cam(c, ceu("ouro"), 0.08) + ceuDoPai(t, 0.9) + cam(c, vezes(12, (i) => { const w = 210 + i * 34, y = 640 + i * 52; return `<path d="M${540 - w} ${y} H${540 + w} L${540 + w + 14} ${y + 40} H${540 - w - 14}Z" fill="${i % 2 ? "#fff6dc" : "#ffe9b0"}"/>`; }) + g(540, 640, 0.55, cidadeSanta6(t)) + bom6(400, lerp(1230, 1080, u), lerp(2, 1.7, u), t, { anda: "anda", cara: "riso", cima: 0.8, olhar: 0.4 }) + inimigo6(690, lerp(1230, 1080, u), lerp(2, 1.7, u), t, { dir: -1, anda: "anda", cara: "riso", cima: 0.8, olhar: 0.4 }) + nuvens6(t, 1270, 11));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  L6("b", 35, "e sereis filhos do Altíssimo,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return colinas(c, t, "ouro") + feixe(540, -300, 540, 1260, 260, 900, 0.55) + clarao(540, 640, 620, 0.8) + cam(c, ["menina", "rapaz", "menino2"].map((n, i) => quem(n, 235 + i * 305, 1255, 2.35, t, { pose: i === 1 ? "alegria" : "ora", cara: "riso", cima: 0.8, olhar: (1 - i) * 0.4 })).join("") + quem("idosa", -110, 1240, 2.1, t, { pose: "ora", cara: "riso", cima: 0.7 }) + quem("eli", 1190, 1240, 2.1, t, { dir: -1, pose: "ora", cara: "riso", cima: 0.7 })) + poeira(t, 20);
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  L6("b", 35, "que faz o bem até aos ingratos e aos maus.", (t, d) => {
    const c = zum(t, d, 1, 1.06);
    return cam(c, ceu("dia"), 0.08) + clarao(540, 380, 420, 1) + cam(c, `<circle cx="540" cy="380" r="104" fill="#ffd45e"/>`, 0.3) + cam(c, nuvem(150, 430, 1.1) + nuvem(930, 430, 1.1), 0.5) + chuva(t, 40, 0.35) + cam(c, `<rect x="-1200" y="900" width="1716" height="1800" fill="#8cc063"/><rect x="564" y="900" width="1736" height="1800" fill="#8cc063"/><path d="M516 900 H564 L640 2600 H440Z" fill="#d9b98a"/>${espigas6(t, -500, 460, 1010, 0.8, 14)}${espigas6(t + 1, 620, 1580, 1010, 0.8, 14)}` + bom6(270, 1245, 2.2, t, { pose: "ora", cara: "riso", cima: 0.7 }) + inimigo6(820, 1245, 2.2, t, { dir: -1, pose: "cruzados", cara: "serio", olhar: -0.6 }) + vezes(8, (i) => g([-260, -60, 120, 440, 640, 990, 1160, 1340][i], 1290, pop(t, 0.3 + i * 0.1, 0.4) * 1.2, flor(t, i, ["#e8737a", "#fff", "#f6c95c"][i % 3]))));
  }, { tr: "luz", musica: "sereno", som: [[0.2, "agua"], [0.8, "passaros"]] }),
  L6("a", 36, "Sede, pois, misericordiosos,", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return deserto(c, t, "tarde") + cam(c, g(-150, 1220, 1.3, palmeira(t)) + bom6(330, 1240, 2.35, t, { ajoelha: 0.6, pose: "oferece", cara: "feliz", olhar: 0.7, cima: -0.4 }) + inimigo6(740, 1262, 2.2, t, { dir: -1, ajoelha: 1, pose: "maos", cara: "feliz", olhar: 0.7, mao: "" }) + `<path d="M664 806 Q740 770 822 800 L818 830 Q740 800 668 838Z" fill="#fff8ec" stroke="#d9c9a8" stroke-width="5"/>` + g(560, 1245, 0.9, vaso(1, "#c98a5a")) + g(960, 1230, 1, pedra(1)));
  }, { tr: "funde", som: [[0.3, "agua"]] }),
  L6("a", 36, "como também o vosso Pai é misericordioso.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = ease(t / d);
    return serra(c, t, "noite") + cam(c, `<path d="M-1200 1200 Q540 1080 2300 1200 V2700 H-1200Z" fill="#33405f"/>`) + feixe(540, -300, 540, 1200, 200, 700, 0.7) + clarao(540, lerp(500, 860, u), 560, 1) + cam(c, vezes(3, (i) => `<ellipse cx="540" cy="1120" rx="${n1(230 + i * 110 + 20 * S(t * 2 + i))}" ry="${n1(200 + i * 80)}" fill="none" stroke="#ffe9a8" stroke-width="16" opacity="${n1((0.7 - i * 0.2) * 10) / 10}"/>`) + g(540, 1220, 1.7, ovelha(t))) + poeira(t, 26);
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  L6("b", 37, "Não julgueis, e não sereis julgados.", (t, d) => {
    const c = zum(t, d, 1.03, 1.09), h = d * 0.5;
    return vila(c, t, "dia") + cam(c, quem("eli", 290, 1250, 2.4, t, { pose: [[0, "aponta7"], [h, "leva7"]], cara: [[0, "serio"], [h, "riso"]], olhar: 0.7 }) + quem("mara", 800, 1250, 2.3, t, { dir: -1, pose: [[0, "ombrinhos"], [h, "maos"]], cara: [[0, "triste"], [h, "riso"]], olhar: [[0, -0.5], [h, 0.7]], cima: [[0, -0.7], [h, 0]] }) + quem("rapaz", 1180, 1255, 2.1, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.2, "sombra"], [1.4, "estouro"]] }),
  L6("b", 37, "Não condeneis, e não sereis condenados.", (t, d) => {
    const c = zum(t, d, 1.04, 1.1), u = cl((t - 0.7) / 0.6), f = pop(t, 1.35, 0.5);
    return cam(c, ceu("dia"), 0.08) + cam(c, nuvem(160 + t * 12, 420, 1) + nuvem(860, 330, 0.9), 0.3) + cam(c, `<path d="M-1200 1120 Q540 1080 2300 1120 V2700 H-1200Z" fill="#8cc063"/>` + maozona(300, 620, u < 0.05 ? 20 : 10, 1.7, "#3f7cab", PELE[1]) + (f > 0 ? g(560, 1130, 1.9 * f, flor(t, 1, "#e8737a", 1.6)) : "") + g(lerp(440, 560, u), lerp(690, 1130, u * u), 0.85, pedra(1)) + (u >= 1 ? poeirao(560, 1140, t, 1.3) : ""));
  }, { tr: "funde", som: [[1.2, "batida"], [1.6, "estouro"]] }),
  L6("b", 37, "Perdoai, e sereis perdoados.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return colinas(c, t, "ouro") + clarao(540, 800, 620, 0.9) + cam(c, quem("dan", 400, 1255, 2.5, t, { pose: "abraco", cara: "riso", olhar: 0.7 }) + quem("ze", 690, 1255, 2.5, t, { dir: -1, pose: "abraco", cara: "reza", olhar: 0.6 }) + quem("idosa", -110, 1240, 2.1, t, { pose: "ora", cara: "riso", olhar: 0.6 }) + quem("menina", 1160, 1255, 2.2, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.6 })) + faiscas(540, 640, t, 0.3, 16, 340);
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  L6("b", 38, "Dai, e vos será dado:", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return trigal6(c, t, "dia", quem("eli", 235, 1250, 2.2, t, { pose: "oferece", cara: "riso", olhar: 0.7, mao: g(20, 10, 0.8, saco(1, "#c9a15a")) }) + quem("mulher2", 640, 1250, 2.15, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }) + quem("menino2", 875, 1262, 2.05, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.7 }), { yf: 1460 });
  }, { tr: "desliza", som: [[0.4, "risada"]] }),
  L6("b", 38, "porão na dobra do vosso manto", (t, d) => {
    const c = zum(t, d, 1.05, 1.14);
    return trigal6(c, t, "dia", quem("eli", 540, 1290, 2.8, t, { pose: "maos", cara: "riso", olhar: 0, cima: 0.7 }) + `<path d="M360 985 Q540 1120 720 985 L700 1130 Q540 1240 380 1130Z" fill="#5f8ab4"/><path d="M360 985 Q540 1090 720 985 Q540 1050 360 985Z" fill="#e2ae42"/>` + graos6(t, 880, 500, 650, 1010, 26, 50) + maozona(1000, 480, 200, 1.2, "#c98a4a", PELE[1]), { yf: 1500 });
  }, { tr: "funde", som: [[0.3, "papel"]] }),
  L6("b", 38, "uma boa medida, bem cheia,", (t, d) => {
    const c = zum(t, d, 1.03, 1.08), u = cl(t / (d * 0.85));
    return trigal6(c, t, "dia", g(540, 1210, 1.7, medida6(0.15 + 0.85 * u, t, { id: 1 })) + graos6(t, 800, 380, 600, lerp(1150, 840, u), 30, 50) + g(880, 420, 1.3, `<path d="M-120 -20 Q0 -80 110 -40 L60 60 Q-40 90 -120 -20Z" fill="#c9a15a"/><path d="M-120 -20 Q-90 20 -60 40" stroke="#a5803f" stroke-width="10" fill="none"/>`, -14), { frente: 0 });
  }, { tr: "funde", som: [[0.2, "papel"], [0.9, "papel"]] }),
  L6("b", 38, "bem calcada", (t, d) => {
    const c = zum(t, d, 1.05, 1.1), k = Math.abs(S(t * 5)) * 60;
    return trigal6(c, t, "dia", maozona(420, 640 + k, 80, 1.5, "#5f8ab4", PELE[2]) + maozona(680, 640 + k, 100, 1.5, "#5f8ab4", PELE[2]) + g(540, 1210, 1.7, medida6(1 - k / 700, t, { id: 2 })), { frente: 0 });
  }, { tr: "funde", som: [[0.3, "batida"], [0.9, "batida"]] }),
  L6("b", 38, "e transbordante.", (t, d) => {
    const c = zum(t, d, 1.08, 1), u = ease(t / 0.8);
    return trigal6(c, t, "ouro", clarao(540, 860, 520, 0.8) + g(540, 1210, 1.7, medida6(1 + u, t, { id: 3 })) + graos6(t, 330, 800, 200, 1240, 22, 90) + graos6(t + 0.5, 750, 800, 880, 1240, 22, 90) + `<ellipse cx="200" cy="1240" rx="${n1(170 * u)}" ry="30" fill="#e2ae42"/><ellipse cx="880" cy="1240" rx="${n1(170 * u)}" ry="30" fill="#e2ae42"/>` + g(150, 1262, 1.3, galinha(t, 1)) + g(1120, 1255, 1.1, galinha(t + 1, 1)), { frente: 0 });
  }, { tr: "luz", som: [[0.2, "coro"], [0.7, "risada"]] }),
  L6("b", 38, "Porque a medida que usardes para os outros", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return balcao6(c, t, quem("mulher2", 800, 1240, 2.25, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }) + quem("eli", 270, 1200, 2.3, t, { pose: "oferece", cara: "riso", olhar: 0.7 }) + `<path d="M-200 1130 H560 V1290 H-200Z" fill="#a5703f"/><path d="M-230 1120 H580" stroke="#c08a52" stroke-width="30" stroke-linecap="round"/>` + g(120, 1110, 0.62, medida6(1.6, t, { id: 4 })) + g(545, 1010, 0.62, medida6(1.8, t, { id: 5 })));
  }, { tr: "desliza", som: [[0.4, "papel"]] }),
  L6("b", 38, "será usada para vós.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return balcao6(c, t, clarao(540, 900, 520, 0.8) + J(300, 1240, 2.4, t, { pose: "oferece", cara: "riso", olhar: 0.7 }) + quem("eli", 830, 1240, 2.3, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }) + g(570, 1060, 0.66, medida6(2, t, { id: 6 })) + graos6(t, 500, 890, 470, 1230, 14, 40) + graos6(t + 0.4, 640, 890, 670, 1230, 14, 40));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
];
