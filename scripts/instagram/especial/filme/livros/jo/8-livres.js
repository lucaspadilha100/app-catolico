// inclui: 8-pecas.js
const casaAcesa = (x, y, s, u = 1) => clarao(x, y - 200 * s, 700 * s * u, 0.9) + g(x, y, s, casa(420, 380, "#e8cfa6", { luz: 1 }));
const ceia = (c, t, n = "noite") => casaDentro(c, t, { noite: n === "noite" });
const pombaPousa = (x, y, s, t, u) => (u < 1 ? g(x - 500 * (1 - u), y - 420 * (1 - u), s, ave(t, "#fff")) : g(x, y, s, pomba(t)));
const estrela5 = (r, cor = "#fff6d0") => `<path d="${vezes(10, (i) => { const a = -PI / 2 + (i * PI) / 5, q = i % 2 ? r * 0.44 : r; return `${i ? "L" : "M"}${n1(C(a) * q)} ${n1(S(a) * q)} `; })}Z" fill="${cor}"/>`;
const jardim = (c, t, n = "dia") => colinas(c, t, n) + cam(c, vezes(9, (i) => g(-560 + i * 270, 1130 + (i % 2) * 20, 1.1, arvore(t, i))).toString());

const planos = [
  V(1, 31, "Jesus dizia, então, aos judeus que tinham crido nele:", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return patio(c, t, "ouro") + clarao(540, 720, 700, 0.6) + cam(c, G(t, [["avo", 60, 1130, 1.7, { cara: "riso" }], ["tia", 1010, 1130, 1.7, { cara: "riso" }], ["ze", -120, 1150, 1.75], ["moco", 1200, 1150, 1.75, { cara: "riso" }]]) + J(540, 1185, 2.35, t, { pose: "calmo", fala: 1, cara: "riso", olhar: S(t * 2) * 0.6, cima: -0.2 }) + creSentado("levita", 170, 1270, 1.8, t, { cara: "feliz", cima: 0.4, olhar: 0.6, pose: "maos" }) + creSentado("rute", 910, 1270, 1.8, t, { dir: -1, cara: "riso", cima: 0.4, olhar: 0.6, pose: "maos" }) + creSentado("avozinha", -110, 1275, 1.8, t, { cara: "feliz", cima: 0.4, olhar: 0.6 }) + baixo("menino", 1180, 1275, 1.8, t, { dir: -1, cara: "riso", cima: 0.4, olhar: 0.6 }));
  }, { tr: "funde", musica: "sereno", som: [[0.4, "passaros"]] }),
  V(1, 31, "“Se permanecerdes na minha palavra,", (t, d) => {
    const u = t / d, dia = u < 0.45 ? 1 : 0, c = zum(t, d, 1.04, 1.12), k = ease((u - 0.4) / 0.15), a = lerp(200, 1500, u);
    return colinas(c, t, "dia") + op(k, colinas(c, t, "noite")) + (k < 1 ? sol(lerp(700, 1500, u * 2), lerp(420, 900, u * 2), 70, t) : "") + op(k, clarao(lerp(-100, 380, u), 420, 300, 0.7) + `<circle cx="${n1(lerp(-100, 380, u))}" cy="420" r="62" fill="#fdf3cf"/>`) + cam(c, op(k, clarao(560, 1000, 520, 1)) + g(300, 1140, 1.9, oliveira(t, 1, k > 0.5 ? OLIVA.noite : undefined)) + creSentado("levita", 560, 1230, 2.3, t, { pose: "maos", cara: "feliz", cima: -0.5, olhar: 0 }) + g(560, 1165, 0.58, pergaminho(1, 1)) + g(860, 1235, k > 0.5 ? 1.5 : 1.3, k > 0.5 ? lamparina(t) : ovelha(t * 0.5)));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  V(1, 31, "sereis verdadeiramente meus discípulos,", (t, d) => {
    const x = lerp(560, 780, t / d), c = [540, 790, 1];
    return campo(c, t, "ouro") + cam(c, clarao(x, 850, 460, 0.7) + J(x, 1200, 2.2, t, { anda: "anda", dir: 1, olhar: [[0, 0.6], [d * 0.4, -0.6]], cara: "riso" }) + [["levita", 240, 1205, 2], ["rute", 430, 1185, 1.95], ["ze", 620, 1210, 2], ["avozinha", 800, 1190, 1.85], ["moco", 980, 1210, 2]].map(([n, q, y, s]) => cre(n, x - q, y, s, t, { anda: "anda", cara: "riso", olhar: 0.7 })).join("") + P("menina", x + 210, 1250, 1.9, t, { anda: "corre", cara: "riso" }));
  }, { som: [[0.2, "passos"], [0.8, "passos"], [1.2, "risada"]] }),
  V(2, 32, "e conhecereis a verdade,", (t, d) => {
    const u = ease(t / (d * 0.8)), c = zum(t, d, 1.02, 1.08);
    return campo(c, t, "ouro", { cidade: [720, 880, 0.8] }) + clarao(720, 640, 1100 * u, 0.9) + raios(720, 640, 1200 * u, t, 26, 0.4) + vezes(12, (i) => nuvem(-640 + (i % 6) * 330 + (i % 2 ? 1 : -1) * 900 * u, 760 + Math.floor(i / 6) * 200, 2, 0.92 * (1 - u * 0.7), "#eee6f0")) + cam(c, cre("rute", 250, 1210, 2.3, t, { pose: "cobre2", cara: [[0, "surpresa"], [0.9, "riso"]], olhar: 0.7, cima: 0.2 }) + cre("ze", -20, 1200, 2.1, t, { cara: "riso", olhar: 0.7 }));
  }, { tr: "luz", som: [[0.2, "vento"]] }),
  V(2, 32, "e a verdade vos libertará.”", (t, d) => {
    const u = cl((t - 0.45) / (d * 0.7)), c = zum(t, d, 1.08, 1);
    return colinas(c, t, "ouro") + clarao(540, 420, 900, 0.8) + cam(c, g(540, 1200, 1.7, gaiola(t, 0, cl(t / 0.45), 1)) + P("menina2", 270, 1240, 2.2, t, { pose: t < 0.6 ? "estende" : "alegria", cara: "riso", cima: 0.6, olhar: 0.5 }) + P("menino", 860, 1240, 2.2, t, { dir: -1, pose: t < 0.8 ? "maos" : "alegria", cara: "riso", cima: 0.6 }) + vezes(7, (i) => { const v = cl((t - 0.35 - i * 0.13) / 1.7); return v <= 0 ? "" : g(540 + (i - 3) * 170 * v + S(t * 5 + i) * 20, 980 - 720 * v - i * 12, 0.8 + 0.8 * v, vira(ave(t + i * 0.2, "#fff", i), i < 3 ? -1 : 1)); }));
  }, { tr: "luz", musica: "gloria", som: [[0.4, "passaros"], [1, "risada"]], pausa: 0.8 }),
  V(3, 33, "Eles lhe responderam:", (t, d) => {
    const c = zum(t, d, 1.05, 1.12);
    return portico(c, t) + cam(c, J(840, 1190, 2.2, t, { dir: -1, pose: "maos", olhar: 0.6 }) + ch(1, 330, 1210, 2.35, t, { pose: [[0, "maos"], [0.4, "peito"]], cara: "surpresa", fala: 1, olhar: 0.6, cima: 0.1 }) + ch(0, 90, 1190, 2.15, t, { olhar: 0.7, pose: "quadril" }) + ch(3, -150, 1200, 2.1, t, { olhar: 0.7 }) + G(t, [["ze", 1120, 1200, 2, {}]]));
  }, { tr: "desliza", musica: "caminho", som: [[0.3, "passos"]] }),
  V(3, 33, "“Nós somos descendentes de Abraão", (t, d) => {
    const c = [540, lerp(860, 760, ease(t / d)), 1.04];
    return acampamento(c, t, "noite", { x: 900, s: 1.25 }) + cam(c, clarao(400, 900, 420, 0.6) + abraao(380, 1200, 2.2, t, { pose: "ergue", cara: "riso", cima: 0.8 })) + vezes(16, (i) => g(540 + (sem(i) - 0.5) * 1900, 200 + sem(i + 9) * 420, pop(t, 0.1 + i * 0.09, 0.4) * (0.8 + sem(i + 2)), estrela5(17)));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  V(3, 33, "e nunca fomos escravos de ninguém.", (t, d) => {
    const c = [540, 790, 1.05], x = lerp(1500, 640, t / d);
    return porta(c, t) + cam(c, P("soldado", x + 230, 1150, 1.8, t, { dir: -1, anda: "anda", cara: "serio", olhar: 0.6 }) + P("soldado", x + 480, 1150, 1.8, t, { dir: -1, anda: "anda", cara: "serio", k: 2 }) + ch(1, 290, 1220, 2.4, t, { pose: "quadril", cara: [[0, "feliz"], [d * 0.72, "surpresa"]], fala: [[0, 1], [d * 0.72, 0]], olhar: [[0, -0.6], [d * 0.7, 0.9]], cima: [[0, 0.3], [d * 0.7, 0]] }) + P("menino", 520, 1262, 2, t, { dir: t > d * 0.35 ? 1 : -1, pose: t > d * 0.35 ? "aponta" : "puxa", cara: "surpresa", olhar: 0.7, cima: 0.2 }) + ch(0, 40, 1200, 2.2, t, { pose: "quadril", cara: "feliz", cima: 0.3 }) + ch(4, -200, 1200, 2.2, t, { pose: "cruzados", cara: "feliz", cima: 0.3 }));
  }, { tr: "funde", som: [[0.3, "passos"], [0.8, "passos"], [1.3, "passos"]] }),
  V(3, 33, "Como dizes tu que viremos a ser livres?”", (t, d) => portico([540, 760, 1.35], t) + ch(1, 540, 1510, 3.3, t, { pose: [[0, "ombros"], [d * 0.5, "mostra"]], cara: "surpresa", fala: 1, olhar: S(t * 3) * 0.5 }) + ch(3, -190, 1470, 2.8, t, { pose: "queixo", olhar: 0.7 }) + ch(0, 1290, 1470, 2.8, t, { dir: -1, pose: "ombrinhos", olhar: 0.7 })),
  V(4, 34, "Jesus lhes respondeu:", (t, d) => patio([540, 750, 1.35], t, "tarde") + clarao(540, 740, 700, 0.6) + J(540, 1490, lerp(3.3, 3.45, t / d), t, { pose: [[0, "maos"], [0.5, "calmo"]], fala: [[0, 0], [0.4, 1]], olhar: 0.3, cara: "serio" }) + ch(1, -230, 1460, 2.7, t, { olhar: 0.7 }) + G(t, [["levita", 1320, 1460, 2.7, {}]]), { tr: "funde" }),
  V(4, 34, "“Em verdade, em verdade vos digo:", (t, d) => {
    const c = chaves(t, [[0, 480, 790, 1.1], [d, 600, 790, 1.1]]);
    return patio(c, t, "tarde") + cam(c, plateia(t, 1040, 1075) + clarao(540, 820, 440, 0.6) + J(540, 1200, 2.45, t, { pose: [[0, "um"], [d * 0.5, "abre"]], fala: 1, cara: "serio", olhar: S(t * 2.4) * 0.5 }) + G(t, [[1, 140, 1200, 2, {}], ["tia", 940, 1200, 2, {}], [4, -90, 1210, 2, {}], ["avo", 1180, 1210, 2, {}]]));
  }),
  V(4, 34, "todo aquele que comete pecado", (t, d) => {
    const u = ease((t - 0.5) / 0.7), c = zum(t, d, 1.04, 1.16);
    return ceia(c, t, "noite") + cam(c, clarao(820, 960, 420, 0.7) + g(790, 1090, 1, mesa(300)) + g(920, 1032, 1.3, lamparina(t)) + P("homem2", lerp(230, 330, u), 1210, 2.4, t, { pose: [[0, "guarda"], [0.5, "estende"]], cara: "serio", olhar: [[0, -0.8], [0.5, 0.8]], cima: -0.2 }) + g(lerp(660, 640, u), 1066, 1.1, saco()) + multiplica("#6a5a9a", 0.18));
  }, { tr: "funde", musica: "tenso", som: [[0.6, "sombra"]] }),
  V(4, 34, "é escravo do pecado.", (t, d) => {
    const u = ease((t - 0.15) / 0.7), c = zum(t, d, 1.04, 1.14), y = 1180;
    return ret("#191536") + clarao(420, 780, 620, 0.35) + cam(c, `<path d="M-1300 1130 H2400 V2400 H-1300Z" fill="#2c2750"/>` + P("homem2", 400, 1200, 2.4, t, { pose: "maos", cara: "triste", olhar: 0.5, cima: -0.7, tomba: 5 * u }) + corrente(470, 960, 840, 1130, 26 + 8 * S(t * 3), 1.15 * u + 0.01) + g(462, 962, 1.4 * u, algema(1)) + g(850, 1185, 1.7, `<circle cy="-62" r="66" fill="#4a5168"/><path d="M-46 -84 Q-34 -118 0 -124" stroke="#8d97ab" stroke-width="10" fill="none" stroke-linecap="round"/>`));
  }, { som: [[0.3, "batida"]] }),
  V(5, 35, "Ora, o escravo não fica para sempre na casa;", (t, d) => {
    const u = t / d, c = [540, 790, 1.03];
    return aldeia(c, t, "tarde") + cam(c, casaAcesa(330, 1140, 1.35) + P("homem", lerp(560, 900, u), lerp(1200, 1235, u), 1.9, t, { anda: "anda", cara: "triste", olhar: 0.5, cima: -0.3, pose: "segura", mao: g(6, 10, 0.9, saco()), roupa: { tunica: "#c9b08a", manto: "#a98a66" } }) + g(1290, 1190, 1.7, oliveira(t, 2, OLIVA.tarde)) + g(150, 1240, 1.2, galinha(t, 1)));
  }, { tr: "funde", som: [[0.3, "passos"], [1, "passos"]] }),
  V(5, 35, "mas o Filho fica nela para sempre.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return ceia(c, t, "dia") + clarao(540, 740, 900, 0.8) + cam(c, J(540, 1130, 2.3, t, { pose: "abre", cara: "riso", olhar: S(t * 2) * 0.5 }) + G(t, [["rute", 130, 1130, 1.9, { cara: "riso" }], ["avo", 950, 1130, 1.9, { cara: "riso" }], ["ze", -110, 1140, 1.9], ["avozinha", 1190, 1140, 1.9, { cara: "riso" }]]) + g(540, 1070, 1, mesa(600)) + g(400, 1030, 1, pao(0.9)) + g(690, 1030, 1, pao(0.9)) + g(530, 1016, 1.1, lamparina(t)) + P("menina", 270, 1290, 1.7, t, { pose: "maos", cara: "riso", cima: 0.5, olhar: 0.5 }) + P("menino2", 830, 1290, 1.7, t, { dir: -1, pose: "maos", cara: "riso", cima: 0.5, olhar: 0.5 }));
  }, { tr: "luz", musica: "gloria", som: [[0.6, "risada"]] }),
  V(6, 36, "Portanto, se o Filho vos libertar,", (t, d) => {
    const q = 1.1, c = zum(t, d, 1.05, 1.16), a = t > q, u = ease((t - q) / 0.6);
    return ret("#191536") + op(ease(t / 1), ceu("ouro")) + clarao(620, 780, 1000, 0.85) + cam(c, `<path d="M-1300 1130 H2400 V2400 H-1300Z" fill="#8f6d62"/>` + J(760, 1200, 2.5, t, { dir: -1, pose: "daMao", cara: "feliz", olhar: 0.7, cima: -0.1 }) + P("homem2", 330, 1205, 2.2, t, { pose: "estende", cara: [[0, "triste"], [q, "surpresa"], [q + 0.4, "riso"]], olhar: 0.6, cima: [[0, -0.4], [q, 0.3]] }) + (a ? g(lerp(500, 440, u), lerp(930, 1230, u * u), 1.4, algema(1, -30 * u, 1)) + g(lerp(540, 600, u), lerp(930, 1235, u * u), 1.4, algema(1, 200 + 30 * u, 1)) + corrente(330, 1290, 130, 1300, 4, 1.1) + estouro(520, 930, t, q, 130) : g(520, 930, 1.4, algema(1)) + corrente(505, 960, 160, 1260, 20, 1.1)));
  }, { tr: "luz", som: [[1.1, "batida"]] }),
  V(6, 36, "sereis verdadeiramente livres.", (t, d) => {
    const x = lerp(300, 660, t / d), c = [lerp(480, 600, t / d), 790, 1.03];
    return colinas(c, t, "ouro") + clarao(860, 440, 900, 0.8) + cam(c, vezes(10, (i) => g(-420 + i * 230, 1300 - (i % 2) * 150, 1.4, flor(t, i, ["#fff", "#ff9bb0", "#ffd35c"][i % 3]))) + P("homem2", x, 1200 - Math.abs(S(t * 6)) * 60, 2.3, t, { pose: "ergue", cara: "riso", cima: 0.6, voa: 0 }) + P("menina2", x - 260, 1235, 2, t, { anda: "corre", pose: "alegria", cara: "riso" }) + cre("ze", x - 480, 1210, 2, t, { anda: "corre", pose: "alegria", cara: "riso" }) + P("menino", x + 270, 1240, 2, t, { anda: "corre", cara: "riso", olhar: -0.6 })) + bando(300 + t * 140, 420, t, 6, "#fff");
  }, { som: [[0.2, "passaros"], [0.7, "risada"]], pausa: 0.7 }),
  V(7, 37, "Eu sei bem que sois filhos de Abraão;", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return acampamento(c, t, "tarde", { x: 1000, s: 1.2 }) + cam(c, clarao(430, 880, 440, 0.6) + abraao(420, 1200, 2.4, t, { pose: "abraco", cara: "riso", olhar: 0.6 }) + P("menino", 680, 1240, 2, t, { dir: -1, pose: "maos", cara: "riso", cima: 0.4, olhar: 0.6, roupa: { tunica: "#e2b04a", manto: "#b8552f", pele: 1, cabelo: "#3b2412" } }) + P("idosa", 140, 1200, 2, t, { cara: "riso", olhar: 0.6 }) + g(-110, 1230, 1.4, ovelha(t * 0.5)) + g(1230, 1240, 1.3, ovelha(t * 0.6, 1)));
  }, { tr: "funde", musica: "sereno", som: [[0.6, "risada"]] }),
  V(7, 37, "mas procurais matar-me,", (t, d) => {
    const c = zum(t, d, 1.04, 1.16, 420, 850);
    return portico(c, t, "tarde") + multiplica("#6a5a9a", 0.22) + cam(c, J(960, 1170, 1.7, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.7 }) + ch(4, 540, 1210, 2.4, t, { dir: 1, pose: "maos", olhar: 0.8 }) + ch(1, 250, 1225, 2.6, t, { pose: "guardaAtras", olhar: 0.8 }) + ch(3, -60, 1210, 2.3, t, { olhar: 0.8, pose: "cochicha", fala: 1 }));
  }, { tr: "funde", musica: "tenso", som: [[0.3, "sombra"]] }),
  V(7, 37, "porque a minha palavra não encontra lugar em vós.", (t, d) => {
    const c = zum(t, d, 1.03, 1.12), f = ease((t - 0.8) / 0.4), v = cl((t - 0.1) / 0.9), w = cl((t - 1.3) / 1.4);
    return ceu("tarde") + cam(c, `<rect x="-1300" y="120" width="3700" height="1080" fill="#c98f66"/>${vezes(9, (i) => `<rect x="${-560 + i * 260 + (i % 2) * 60}" y="${260 + (i % 4) * 210}" width="96" height="34" rx="8" fill="#b57c56"/>`)}<rect x="330" y="420" width="420" height="560" rx="16" fill="#6b4426"/><rect x="366" y="456" width="348" height="488" fill="#241a35"/>` + `<g transform="translate(366 456) scale(${n1(100 * f) / 100} 1)"><rect width="174" height="488" fill="#a56d3f"/><path d="M58 0 V488 M116 0 V488" stroke="#7d5230" stroke-width="8"/></g><g transform="translate(714 456) scale(${n1(-100 * f) / 100} 1)"><rect width="174" height="488" fill="#a56d3f"/><path d="M58 0 V488 M116 0 V488" stroke="#7d5230" stroke-width="8"/></g><rect x="290" y="976" width="500" height="44" rx="10" fill="#8a5a34"/><path d="M-1300 1200 H2400 V2400 H-1300Z" fill="#a8744e"/>` + clarao(w > 0 ? lerp(540, 1600, w) : 540, w > 0 ? lerp(900, 380, w) : 900, 220, 0.8) + (w > 0 ? g(lerp(540, 1600, w), lerp(940, 420, w), 1.4, ave(t, "#fff")) : v < 1 ? g(lerp(-300, 540, v), lerp(460, 940, v), 1.4, ave(t, "#fff")) : g(540, 976, 1.7, pomba(t, 1))));
  }, { tr: "funde", som: [[0.2, "passaros"], [0.9, "porta"]] }),
  V(8, 38, "Eu falo o que vi junto de meu Pai,", (t, d) => ceu("ouro") + doAlto(t, 540, 1, 330, 430) + vezes(8, (i) => nuvem(-660 + i * 300 + S(t * 0.7 + i) * 18, 420 + (i % 2) * 60, 1.5, 0.9, "#fff6dc")) + monte(1130, 24, 1, "#c9b86a") + J(540, 1480, lerp(2.9, 3.05, t / d), t, { pose: "peito", fala: 1, cara: "feliz", cima: [[0, 0.7], [d * 0.55, 0]], olhar: 0 }), { tr: "luz", musica: "sereno", som: [[0.2, "coro"]] }),
  V(8, 38, "e vós fazeis o que vistes junto de vosso pai.”", (t, d) => {
    const u = ease(t / d), c = zum(t, d, 1.04, 1.1);
    return patio(c, t, "tarde") + cam(c, `<g opacity=".8">${[[250, 0], [820, 3]].map(([x], i) => `<path d="M${x - 90} 1200 Q${x - 40} 1180 ${x + 90} 1200 L${n1(x + 40 - 520 * u + i * 60)} ${n1(1420 + 300 * u)} L${n1(x - 260 - 520 * u + i * 60)} ${n1(1420 + 300 * u)}Z" fill="#2a1f3f" opacity=".55"/>`).join("")}</g>` + ch(1, 250, 1205, 2.3, t, { cara: "serio", olhar: 0.7, cima: 0.1, pose: "cruzados" }) + ch(3, 820, 1205, 2.3, t, { dir: -1, cara: [[0, "serio"], [1.4, "surpresa"]], olhar: [[0, 0.7], [1.4, 0.2]], cima: [[0, 0.1], [1.4, -0.9]] }) + ch(0, -80, 1200, 2.1, t, { pose: "quadril" }) + ch(4, 1150, 1200, 2.1, t, { dir: -1, pose: "queixo" })) + multiplica("#7a6aa0", 0.25 * u);
  }, { tr: "funde", som: [[0.5, "sombra"]] }),
  V(9, 39, "Eles lhe responderam: “Nosso pai é Abraão.”", (t, d) => {
    const c = zum(t, d, 1.05, 1.14);
    return patio(c, t, "tarde") + cam(c, [[0, 60], [1, 330], [3, 610]].map(([q, x], i) => ch(q, x, 1200 + (i % 2) * 20, 2.3, t, { pose: "peito", cara: "serio", fala: i === 1 ? 1 : i === 0 ? 2 : 0, cima: 0.4, olhar: 0.5 })).join("") + ch(2, -190, 1200, 2.2, t, { pose: "peito", cima: 0.4 }) + J(910, 1190, 2.2, t, { dir: -1, pose: "maos", olhar: 0.6 }) + G(t, [["levita", 1210, 1200, 2, {}]]));
  }, { tr: "desliza", som: [[0.3, "batida"]] }),
  V(9, 39, "Jesus lhes disse: “Se sois filhos de Abraão,", (t, d) => patio([540, 750, 1.35], t, "tarde") + clarao(760, 740, 760, 0.6) + J(720, 1490, lerp(3.1, 3.25, t / d), t, { dir: -1, pose: "abre", fala: 1, cara: "feliz", olhar: 0.5 }) + ch(1, 150, 1480, 2.8, t, { cara: "surpresa", olhar: 0.7 }) + ch(0, -240, 1460, 2.7, t, { olhar: 0.7 })),
  V(9, 39, "fazei as obras de Abraão.", (t, d) => {
    const c = chaves(t, [[0, 440, 800, 1.04], [d, 640, 800, 1.08]]), v = sem;
    return acampamento(c, t, "ouro", { x: 960, s: 1.3 }) + cam(c, g(-150, 1180, 2, arvore(t, 1)) + abraao(470, 1210, 2.4, t, { pose: "oferece", cara: "riso", olhar: 0.7, mao: g(6, 4, 0.5, cesto()) }) + [["homem2", 760, "#f0e2c6", "#6f8fa0"], ["homem", 920, "#ead9b4", "#8a6a4a"], ["homem2", 1120, "#f3ead2", "#7a8a5a"]].map(([n, x, a, b], i) => P(n, x, 1200 + (i % 2) * 16, 2, t, { dir: -1, pose: i === 0 ? "estende" : "maos", cara: "riso", olhar: 0.6, k: i * 2, roupa: { tunica: a, manto: b } })).join("") + P("idosa", 180, 1200, 2, t, { pose: "maos", cara: "riso", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.4, "passos"]] }),
  V(10, 40, "Mas agora procurais tirar-me a vida, a mim,", (t, d) => {
    const c = zum(t, d, 1.04, 1.14);
    return portico(c, t, "tarde") + multiplica("#6a5a9a", 0.15) + cam(c, [[4, 20, 1160], [0, 1060, 1160], [2, -190, 1200], [3, 1270, 1200]].map(([q, x, y], i) => ch(q, x, y, 2, t, { dir: x < 540 ? 1 : -1, olhar: 0.8, pose: ["cruzados", "maos"][i % 2] })).join("") + clarao(540, 860, 460, 0.75) + J(540, 1210, 2.5, t, { pose: "peito", fala: 1, cara: "triste", olhar: [[0, -0.6], [d * 0.5, 0.6]] }));
  }, { tr: "funde", musica: "tenso", som: [[0.4, "sombra"]] }),
  V(10, 40, "um homem que vos falei a verdade", (t, d) => {
    const c = chaves(t, [[0, 640, 800, 1.06], [d, 480, 800, 1.06]]);
    return rua(c, t) + cam(c, J(560, 1200, 2.4, t, { pose: "prega", fala: 1, cara: "feliz", olhar: S(t * 2) * 0.6 }) + G(t, [["avo", 230, 1200, 2, {}], ["rute", 880, 1200, 2, { cara: "riso" }], ["menino2", 380, 1260, 1.9, { cima: 0.5, cara: "riso" }], ["menina", 730, 1260, 1.9, { cima: 0.5, cara: "riso" }], [3, 0, 1200, 2, { pose: "queixo" }], ["ze", 1120, 1200, 2, {}]]));
  }, { tr: "funde", musica: "sereno" }),
  V(10, 40, "que ouvi de Deus.", (t, d) => ceu("ouro") + doAlto(t, 540, 1, 330, 380) + monte(1090, 40, 1, "#d6b264") + J(540, 1230, lerp(2.4, 2.6, t / d), t, { pose: "ouvido", cara: "feliz", cima: 0.7, olhar: 0.2 }) + g(140, 1160, 1.2, oliveira(t, 1, OLIVA.ouro)) + g(960, 1160, 1.2, oliveira(t, 2, OLIVA.ouro)) + g(-260, 1160, 1.2, oliveira(t, 3, OLIVA.ouro)) + g(1360, 1160, 1.2, oliveira(t, 4, OLIVA.ouro)), { tr: "luz", som: [[0.2, "coro"]] }),
  V(10, 40, "Isso Abraão nunca fez.", (t, d) => {
    const c = zum(t, d, 1.03, 1.12);
    return acampamento(c, t, "tarde", { x: 1050, s: 1.15 }) + cam(c, abraao(400, 1205, 2.5, t, { pose: "daMao", cara: "feliz", olhar: 0.7, cima: -0.2, tomba: 5 }) + baixo("homem", 740, 1235, 2.2, t, { dir: -1, pose: "estende", cara: "riso", cima: 0.3, olhar: 0.6, roupa: { tunica: "#b9a382", manto: "#8a7258" } }) + g(610, 905, 1, `<path d="M-30 -26 H30 Q34 24 0 30 Q-34 24 -30 -26Z" fill="#b8683c"/><ellipse cy="-26" rx="30" ry="9" fill="#6fc3e6"/>`) + g(20, 1240, 1.6, burrico(t, { mantas: ["#d9583c"] })) + g(1010, 1250, 1.2, vira(ovelha(t * 0.5))));
  }, { tr: "funde", som: [[0.5, "agua"]] }),
  V(11, 41, "Vós fazeis as obras de vosso pai.”", (t, d) => patio([540, 750, 1.35], t, "tarde") + clarao(540, 740, 640, 0.5) + J(540, 1490, lerp(3.2, 3.35, t / d), t, { pose: "nega", fala: 1, cara: "triste", olhar: 0.4 }) + ch(4, -230, 1460, 2.7, t, { olhar: 0.7 }) + ch(1, 1320, 1460, 2.7, t, { dir: -1, olhar: 0.7 }), { tr: "funde" }),
  V(11, 41, "Eles lhe disseram: “Nós não nascemos de uma união ilegítima;", (t, d) => {
    const c = zum(t, d, 1.05, 1.13);
    return portico(c, t, "tarde") + cam(c, ch(1, 370, 1210, 2.4, t, { pose: [[0, "peito"], [d * 0.5, "nega"]], cara: "bravo", fala: 1, olhar: 0.7 }) + ch(3, 660, 1200, 2.2, t, { pose: "peito", cara: "surpresa", olhar: 0.7 }) + ch(0, 110, 1195, 2.1, t, { pose: "nega", olhar: 0.7 }) + ch(4, -140, 1200, 2.1, t, { olhar: 0.7 }) + J(960, 1190, 2.1, t, { dir: -1, pose: "maos", cara: "serio", olhar: 0.6 }) + G(t, [["avozinha", 1230, 1200, 2, { cara: "triste" }]]));
  }, { som: [[0.3, "batida"]] }),
  V(11, 41, "temos um só pai, que é Deus.”", (t, d) => {
    const c = [540, lerp(800, 750, ease(t / d)), 1.08];
    return patio(c, t, "tarde") + clarao(540, 260, 900, 0.7) + raios(540, 240, 1100, t, 24, 0.35) + cam(c, [[0, 250, "ergue"], [1, 540, "um2"], [3, 830, "ergue"], [4, -50, "ora"], [2, 1130, "ora"]].map(([q, x, p], i) => ch(q, x, 1200 + (i % 2) * 20, 2.2, t, { dir: x > 540 ? -1 : 1, pose: p, cara: p === "ora" ? "reza" : "feliz", cima: 0.8, fala: i === 1 ? 1 : 0 })).join(""));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  V(12, 42, "Jesus lhes respondeu: “Se Deus fosse vosso pai,", (t, d) => {
    const c = zum(t, d, 1.05, 1.13);
    return patio(c, t, "ouro") + cam(c, clarao(480, 800, 520, 0.7) + J(480, 1200, 2.5, t, { pose: "calmo", fala: 1, cara: "feliz", olhar: 0.6, cima: [[0, 0], [d * 0.6, 0.5]] }) + ch(1, 870, 1200, 2.2, t, { dir: -1, olhar: 0.7 }) + ch(0, 1120, 1210, 2.1, t, { dir: -1, olhar: 0.7 }) + G(t, [["rute", 110, 1200, 2, {}], ["menino", -80, 1250, 2, { cara: "riso" }]]));
  }, { tr: "funde", musica: "sereno" }),
  V(12, 42, "certamente me amaríeis,", (t, d) => {
    const u = ease(t / 0.7), c = zum(t, d, 1.05, 1.15);
    return patio(c, t, "ouro") + clarao(540, 700, 800, 0.8) + cam(c, G(t, [["avozinha", 170, 1200, 2, { pose: "peito", cara: "riso" }], ["ze", 960, 1200, 2, { cara: "riso" }], ["tia", -70, 1210, 2, { pose: "aplaude", cara: "riso" }], [3, 1210, 1210, 2, { pose: "queixo", cara: "surpresa" }]]) + baixo("jesus", 540, 1220, 2.6, t, { pose: "abraco", cara: "riso", olhar: 0.5, cima: -0.2 }, 60) + P("menina2", lerp(1000, 745, u), 1245, 2, t, { dir: -1, anda: u < 0.95 ? "corre" : 0, pose: "abraco", cara: "riso", cima: 0.2 }) + P("menino2", lerp(60, 330, u), 1245, 2, t, { anda: u < 0.95 ? "corre" : 0, pose: "abraco", cara: "riso", cima: 0.2 }));
  }, { som: [[0.2, "passos"], [0.8, "risada"]] }),
  V(12, 42, "porque eu saí de Deus e vim;", (t, d) => {
    const u = ease(t / d), x = 640, y = lerp(260, 900, u);
    return ceu("noite") + estrelas(t, 110, 900) + clarao(x, y, 700, 1) + feixe(x, -80, x, y, 40, 90, 0.7) + monte(1010, 40, 1, "#26315e") + `<path d="M-1300 1120 Q540 1070 2400 1120 V2400 H-1300Z" fill="#2f3a68"/>` + vezes(9, (i) => (i === 4 ? "" : g(-420 + i * 235, 1130 + (i % 2) * 20, 0.85, casa(190, 150 + (i % 3) * 30, "#5f6394", { luz: 0.6 })))) + g(x, 1190, 1.15, `<path d="M-190 0 V-170 L0 -270 L190 -170 V0Z" fill="#8a6a4a"/><path d="M-130 0 V-150 L0 -216 L130 -150 V0Z" fill="#ffdf9a"/><path d="M-216 -160 L0 -280 L216 -160" stroke="#5f4630" stroke-width="24" fill="none" stroke-linecap="round"/><path d="M-50 0 L-34 -40 H34 L50 0 M-34 -40 L-50 -64 M34 -40 L50 -64" stroke="#7d5230" stroke-width="12" fill="none"/><ellipse cy="-46" rx="44" ry="13" fill="#fff"/>`) + clarao(x, 1110, 300 * u, 0.9) + g(200, 1260, 1.3, ovelha(t * 0.5)) + g(330, 1290, 1.2, ovelha(t * 0.5, 1)) + `<circle cx="${x}" cy="${n1(y)}" r="${n1(26 + 6 * S(t * 6))}" fill="#fffbe8"/>`;
  }, { tr: "luz", musica: "gloria", som: [[0.3, "coro"]] }),
  V(12, 42, "não vim por mim mesmo,", (t, d) => patio([540, 750, 1.35], t, "ouro") + clarao(540, 740, 800, 0.7) + J(540, 1490, lerp(3.2, 3.35, t / d), t, { pose: "ombrinhos", fala: 1, cara: "feliz", olhar: [[0, -0.4], [d * 0.5, 0.4]] }), { tr: "funde" }),
  V(12, 42, "mas foi ele quem me enviou.", (t, d) => {
    const u = ease(t / 0.8), c = zum(t, d, 1.03, 1.1);
    return campo(c, t, "ouro", { cidade: [240, 890, 0.5] }) + doAlto(t, 560, u, 320, 360) + cam(c, J(lerp(500, 620, t / d), 1210, 2.2, t, { anda: "anda", cara: "feliz", olhar: 0.4, cima: 0.3 }) + g(1080, 1170, 1.7, oliveira(t, 1, OLIVA.ouro)) + g(-160, 1170, 1.7, oliveira(t, 2, OLIVA.ouro)));
  }, { tr: "luz", som: [[0.3, "passos"]], pausa: 0.6 }),
  V(13, 43, "Por que não entendeis a minha linguagem?", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return portico(c, t, "ouro") + cam(c, J(290, 1200, 2.45, t, { pose: "oferece", fala: 1, cara: "triste", olhar: 0.7 }) + ch(3, 680, 1200, 2.2, t, { dir: -1, pose: "coca", cara: "surpresa", olhar: 0.6 }) + ch(1, 920, 1205, 2.2, t, { dir: -1, pose: "ombros", olhar: 0.6 }) + ch(4, 1180, 1200, 2.1, t, { dir: -1, pose: "queixo" }) + G(t, [["levita", -40, 1200, 2, { cara: "triste" }]]) + pergunta(800, 440, 150, t, 0.6));
  }, { tr: "funde", musica: "tenso", som: [[0.5, "sombra"]] }),
  V(13, 43, "É porque não podeis ouvir a minha palavra.", (t, d) => {
    const c = chaves(t, [[0, 440, 790, 1.12], [d, 640, 790, 1.12]]);
    return portico(c, t, "ouro") + cam(c, [[0, 100], [1, 380], [4, 660], [3, 940], [2, 1210], [3, -170]].map(([q, x], i) => { const u = t > 0.15 + (i % 5) * 0.22; return ch(q, x, 1200 + (i % 2) * 18, 2.25, t, { dir: i % 2 ? -1 : 1, pose: u ? "tapa" : "maos", cara: u ? "reza" : "serio", olhar: 0.4, inclina: u ? (i % 2 ? 6 : -6) : 0 }); }).join(""));
  }, { som: [[0.3, "batida"], [0.8, "batida"]] }),
  V(14, 44, "Vós sois filhos do diabo", (t, d) => patio([540, 750, 1.35], t, "noite") + clarao(540, 760, 620, 0.6) + J(540, 1490, lerp(3.4, 3.55, t / d), t, { pose: "peito", fala: 1, cara: "triste", olhar: 0.1, cima: -0.1 }), { tr: "funde", som: [[0.2, "vento"]], pausa: 0.5 }),
  V(14, 44, "e quereis fazer os desejos de vosso pai.", (t, d) => {
    const u = ease(t / d) * 0.62, c = zum(t, d, 1.02, 1.1);
    return patio(c, t, "noite") + cam(c, treva(u, t, 1130) + g(860, 1250, 1.6, pomba(t, 2)) + clarao(960, 1100, 460, 0.7) + g(990, 1240, 1.9, lamparina(t)));
  }, { tr: "funde", som: [[0.4, "sombra"]] }),
  V(15, 44, "Ele foi homicida desde o princípio", (t, d) => {
    const u = ease((t - 0.3) / (d * 0.7)), c = zum(t, d, 1, 1.1);
    return jardim(c, t, "ouro") + cam(c, g(540, 1190, 2.7, arvore(t, 2)) + vezes(6, (i) => `<circle cx="${430 + (i % 3) * 105}" cy="${730 + Math.floor(i / 3) * 95}" r="19" fill="#d9483c"/>`) + vezes(8, (i) => g(-360 + i * 240, 1290, 1.4, flor(t, i, ["#ff9bb0", "#fff", "#ffd35c"][i % 3])))) + op(0.75 * u, ret("#191231")) + op(u, `<path d="M-900 160 Q${n1(100 + 60 * S(t))} 330 ${n1(260 + 40 * S(t * 1.3))} 700 Q200 1100 -900 1300Z M2000 160 Q${n1(980 + 60 * S(t + 1))} 330 ${n1(820 + 40 * S(t * 1.2))} 700 Q880 1100 2000 1300Z" fill="#120c26" opacity=".6"/>`);
  }, { tr: "funde", som: [[0.3, "sombra"], [0.8, "trovao"]] }),
  V(15, 44, "e não permaneceu na verdade,", (t, d) => {
    const u = cl(t / (d * 0.9)), x = lerp(820, 200, u), y = lerp(260, 1050, u * u), l = 1 - 0.9 * u;
    return ret("#0b0d26") + estrelas(t, 130, 1300) + clarao(560, 160, 900, 0.6) + `<path d="M820 260 Q${n1(lerp(820, 640, u))} ${n1(lerp(260, 420, u))} ${n1(x)} ${n1(y)}" stroke="#bcd6ff" stroke-width="16" fill="none" stroke-linecap="round" opacity="${n1(0.5 * l)}"/>` + clarao(x, y, 260 * l, 0.9) + g(x, y, 2.4 * (0.4 + 0.6 * l), estrela5(24, u > 0.6 ? "#7a7f9f" : "#eef3ff"), t * 90) + monte(1160, 60, 1, "#141736") + monte(1250, 30, 3, "#0e102a");
  }, { tr: "funde", som: [[0.2, "sombra"], [1.4, "batida"]] }),
  V(15, 44, "porque nele não há verdade.", (t, d) => {
    const c = zum(t, d, 1.06, 1.3, 540, 900);
    return ret("#171430") + cam(c, `<rect x="-1300" y="-200" width="3700" height="1400" fill="#2a2450"/><path d="M-1300 1200 H2400 V2400 H-1300Z" fill="#1c1838"/><rect x="330" y="560" width="420" height="640" rx="18" fill="#6b4a80"/><rect x="368" y="600" width="344" height="600" fill="#05040d"/>` + `<g transform="translate(368 600) scale(${n1(100 - 78 * ease(t / 0.9)) / 100} 1)"><rect width="344" height="600" fill="#8a63a0"/><path d="M114 0 V600 M228 0 V600" stroke="#6b4a80" stroke-width="10"/><circle cx="296" cy="310" r="17" fill="${OURO}"/></g>`);
  }, { som: [[0.2, "porta"]] }),
  V(16, 44, "Quando diz a mentira,", (t, d) => {
    const u = ease((t - 0.7) / 0.7), c = zum(t, d, 1.04, 1.12);
    return ret("#1c1838") + clarao(540, 820, 700, 0.35) + cam(c, `<path d="M-1300 1150 H2400 V2400 H-1300Z" fill="#2c2750"/><ellipse cx="540" cy="1196" rx="260" ry="30" fill="#0f0c22" opacity=".6"/>` + g(540, 1190, 2.2, `<path d="M-90 -20 Q-150 -140 -60 -250 H60 Q150 -140 90 -20 Q0 14 -90 -20Z" fill="${u > 0.5 ? "#8a7a58" : "#e0ac3c"}"/><path d="M-70 -250 H70 L58 -286 H-58Z" fill="${u > 0.5 ? "#7a6a4a" : "#f7d271"}"/><path d="M-60 -170 Q-84 -110 -60 -50" stroke="#fff" stroke-opacity="${n1(0.6 * (1 - u))}" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M10 -250 L-14 -190 L26 -150 L-20 -96 L18 -40 M26 -150 L80 -130 M-20 -96 L-84 -90" pathLength="100" stroke-dasharray="${n1(100 * u)} 200" stroke="#241a35" stroke-width="9" fill="none" stroke-linejoin="round"/>`) + (t > 0.9 ? fumaca(560, 640, t, 0.5, 5) : ""));
  }, { tr: "funde", som: [[0.8, "batida"]] }),
  V(16, 44, "fala do que lhe é próprio,", (t, d) => {
    const u = t / d;
    return ret("#171430") + clarao(540, 700, 800, 0.25) + vezes(22, (i) => { const v = (t * 0.4 + i / 22) % 1, x = 540 + (sem(i * 5 + 2) - 0.5) * 1950; return g(x + S(t * 2 + i) * 30, 1250 - 950 * v, 0.7 + v, op(S(v * PI) * 0.8, `<circle r="70" fill="#5a4f8a" opacity=".5"/><circle r="70" fill="none" stroke="#9a8fc8" stroke-width="6"/><path d="M-40 -30 Q-20 -54 8 -54" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" opacity=".7"/>`)); });
  }, { som: [[0.3, "vento"]] }),
  V(16, 44, "porque é mentiroso e pai da mentira.", (t, d) => {
    const u = ease((t - d * 0.55) / (d * 0.45));
    return ret("#120c26") + clarao(540, 1330, 900 * u, 0.85) + raios(540, 1330, 1300 * u, t, 26, 0.3) + vezes(9, (i) => { const q = 0.35 + i * 0.22, x = 540 + (((i * 4) % 9) / 8 - 0.5) * 1700, y = 430 + ((i * 5) % 9) * 72; return t < q ? g(x + S(t * 2 + i) * 20, y, 1.1 + (i % 3) * 0.3, `<circle r="70" fill="#5a4f8a" opacity=".5"/><circle r="70" fill="none" stroke="#9a8fc8" stroke-width="6"/><path d="M-40 -30 Q-20 -54 8 -54" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" opacity=".7"/>`) : t < q + 0.3 ? vezes(8, (k) => { const a = (k * PI) / 4, r = 60 + 160 * (t - q) / 0.3; return `<circle cx="${n1(x + C(a) * r)}" cy="${n1(y + S(a) * r)}" r="7" fill="#9a8fc8" opacity="${n1(1 - (t - q) / 0.3)}"/>`; }) : ""; }) + `<path d="M-1300 1180 Q540 1120 2400 1180 V2400 H-1300Z" fill="#0c0820"/>`;
  }, { tr: "funde", som: [[0.4, "sombra"], [1.2, "vento"]], pausa: 0.8 }),
  V(17, 45, "Mas, embora eu vos diga a verdade,", (t, d) => {
    const c = zum(t, d, 1.05, 1.13);
    return patio(c, t, "ouro") + cam(c, clarao(400, 800, 540, 0.8) + J(400, 1200, 2.5, t, { pose: "oferece", fala: 1, cara: "feliz", olhar: 0.7 }) + ch(4, 780, 1200, 2.2, t, { dir: -1, pose: "maos", olhar: 0.7 }) + ch(1, 1010, 1205, 2.2, t, { dir: -1, pose: "cruzados", olhar: 0.7 }) + G(t, [["avo", 60, 1200, 2, {}], ["rute", -140, 1210, 2, {}]]));
  }, { tr: "luz", musica: "sereno" }),
  V(17, 45, "vós não me credes.", (t, d) => {
    const c = zum(t, d, 1.08, 1.02), n = -2.4;
    return portico(c, t, "ouro") + cam(c, J(230, 1200, 2.2, t, { pose: "soltos", cara: "triste", olhar: 0.7 }) + [[1, 560], [3, 790], [0, 1030], [4, 1260]].map(([q, x], i) => ch(q, x + 60 * t, 1200 + (i % 2) * 16, 2.15, t, { dir: 1, anda: i % 2 ? "anda" : 0, pose: "cruzados", olhar: i === 0 ? -0.7 : 0.5, cima: 0.3 })).join("") + G(t, [["levita", -80, 1200, 2, { cara: "triste" }]]));
  }, { som: [[0.3, "passos"]] }),
  V(18, 46, "Qual de vós me acusará de pecado?", (t, d) => {
    const c = chaves(t, [[0, 300, 800, 1.08], [d, 780, 800, 1.08]]);
    return patio(c, t, "ouro") + cam(c, [[2, -190], [0, 60], [3, 860], [1, 1090], [4, 1330]].map(([q, x], i) => ch(q, x, 1195 + (i % 2) * 20, 2.1, t, { dir: x < 440 ? 1 : -1, cara: "serio", pose: "maos", olhar: t > 0.5 + i * 0.25 ? -0.4 : 0.7, cima: t > 0.5 + i * 0.25 ? -0.8 : 0 })).join("") + clarao(430, 820, 460, 0.8) + J(430, 1200, 2.5, t, { pose: "abre", fala: 1, cara: "feliz", olhar: [[0, -0.6], [d * 0.45, 0.6]] }));
  }, { tr: "funde", som: [[0.4, "vento"]], pausa: 0.6 }),
  V(18, 46, "Se eu vos digo a verdade,", (t, d) => patio([540, 750, 1.35], t, "ouro") + clarao(540, 740, 800, 0.8) + J(540, 1490, lerp(3.3, 3.45, t / d), t, { pose: "peito", fala: 1, cara: "feliz", olhar: 0 }) + ch(3, 1330, 1460, 2.7, t, { dir: -1, olhar: 0.7, cima: -0.3 }) + G(t, [["rute", -240, 1460, 2.7, {}]])),
  V(18, 46, "por que não me credes?", (t, d) => patio([540, 760, 1.4], t, "ouro") + ch(3, 560, 1510, lerp(3.3, 3.5, t / d), t, { dir: -1, cara: [[0, "serio"], [0.9, "triste"]], pose: "queixo", olhar: [[0, 0.7], [0.9, 0]], cima: [[0, 0.1], [0.9, -0.7]] }) + ch(1, -180, 1470, 2.8, t, { olhar: -0.6 }) + ch(4, 1300, 1470, 2.8, t, { cara: "serio", olhar: 0.5 }), { pausa: 0.7 }),
  V(19, 47, "Quem é de Deus ouve as palavras de Deus.", (t, d) => {
    const c = zum(t, d, 1.04, 1.14);
    return ceia(c, t, "noite") + cam(c, clarao(540, 900, 700, 0.9) + cre("rute", 330, 1215, 2.3, t, { pose: "abraco", cara: "feliz", olhar: 0.6, cima: -0.2 }) + cre("avo", 780, 1215, 2.3, t, { dir: -1, pose: "maos", cara: "feliz", fala: 1, cima: -0.5, olhar: 0.2 }) + g(790, 1040, 0.55, pergaminho(1, 1)) + P("menino", 540, 1262, 2, t, { pose: "ouvido", cara: "riso", olhar: 0.6, cima: 0.4 }) + g(70, 1070, 1, mesa(130)) + g(60, 1008, 1.4, lamparina(t)) + G(t, [["ze", 1090, 1200, 2, { cara: "feliz" }], ["tia", -170, 1200, 2, { cara: "feliz" }]]) + g(560, 1310, 1.2, gato(t, 0, { dorme: 1 })));
  }, { tr: "funde", som: [[0.5, "vento"]] }),
  V(19, 47, "Por isso vós não as ouvis:", (t, d) => {
    const c = [lerp(480, 640, t / d), 790, 1.05];
    return portico(c, t, "tarde") + cam(c, J(150, 1195, 2.1, t, { pose: "estende", cara: "triste", fala: 1, olhar: 0.7 }) + ch(0, 560 + 70 * t, 1205, 2.2, t, { anda: "anda", pose: "tapa", olhar: 0.6 }) + ch(1, 810 + 70 * t, 1190, 2.2, t, { anda: "anda", olhar: 0.6 }) + ch(2, 1060 + 70 * t, 1210, 2.2, t, { anda: "anda", pose: "nega", olhar: 0.6 }) + G(t, [["menina", -80, 1250, 2, { cara: "triste" }]]));
  }, { tr: "funde", som: [[0.2, "passos"], [0.8, "passos"]] }),
  V(19, 47, "porque não sois de Deus.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 560, 830);
    return aldeia(c, t, "noite") + cam(c, `<rect x="-60" y="380" width="560" height="780" fill="#6b6fa0"/><rect x="-90" y="350" width="620" height="44" rx="8" fill="#4a4d7a"/><path d="M110 1160 V720 Q220 620 330 720 V1160Z" fill="#5a3a24"/><path d="M165 1160 V682 M220 1160 V662 M275 1160 V682" stroke="#43291a" stroke-width="8"/><circle cx="300" cy="920" r="14" fill="${OURO}"/>` + clarao(640, 860, 640, 0.95) + J(630, 1210, 2.4, t, { dir: -1, pose: [[0, "maos"], [0.4, "bateNaPorta"]], cara: "feliz", olhar: 0.7, mao: "" }) + g(880, 1210, 1.9, lanterna(t, 0.9)));
  }, { tr: "funde", som: [[0.6, "porta"], [1.1, "porta"]], pausa: 0.9 }),
];
POSES.cobre2 = (t) => ({ d: [70, -238 + S(t * 3) * 3], e: [-50, -90], frente: 1 });
POSES.guardaAtras = (t) => ({ d: [40, -100], e: [-84, -92 + S(t * 3) * 2] });
POSES.um2 = (t) => ({ d: [70, -290 + S(t * 4) * 4], e: [-50, -110] });
POSES.bateNaPorta = (t) => ({ d: [120 + S(t * 14) * 10, -180], e: [-58, -82] });
function aldeia(c, t, n) { return vila(c, t, n); }
function rua(c, t, n = "dia") { return vila(c, t, n); }
