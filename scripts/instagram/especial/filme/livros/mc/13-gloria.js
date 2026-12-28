// inclui: 13-pecas.js
const noite13 = (c, t, extra = "") => ret("#0b1030") + cam(c, ceu("breu"), 0.08) + cam(c, estrelas(t, 90, 1000), 0.12) + extra;
const solo = (cor, cor2 = "#000") => `<path d="M-1200 1110 Q500 1050 2300 1110 V2400 H-1200Z" fill="${cor}"/>`;
const galhoTenro = (t, u) => `<path d="M-900 760 Q-100 700 300 770 Q620 830 900 720" stroke="#8a6f52" stroke-width="34" fill="none" stroke-linecap="round"/><path d="M300 770 Q420 640 560 600 M620 800 Q760 700 860 560" stroke="#8a9a5a" stroke-width="22" fill="none" stroke-linecap="round"/>` + [[60, 735, -20], [210, 752, 24], [430, 680, -34], [560, 600, 20], [700, 750, 40], [860, 560, 10], [-120, 726, 14], [-300, 730, -16]].map(([x, y, r], i) => { const q = cl(u * 1.7 - i * 0.09); return q <= 0 ? "" : `<ellipse cx="${x}" cy="${y - 10}" rx="${n1(13 * (1 - q * 0.5))}" ry="${n1(24 * (1 - q * 0.4))}" fill="#a3c46a"/>` + (q > 0.35 ? g(x, y - 12, 1.35 * pop(q, 0.35, 0.6), folhaFigo(["#7dbb62", "#8fcb6e", "#6aa954"][i % 3], 1, r + S(t * 2.4 + i) * 6)) : ""); }).join("");
const passarinho = (t, cor = "#e8894a") => `<path d="M-6 -6 v16 M10 -6 v16" stroke="#8a5a2e" stroke-width="5"/><path d="M-70 -30 Q-20 -76 30 -50 Q50 -10 0 0 Q-34 4 -70 -30Z" fill="${cor}"/><path d="M-40 -34 Q-10 -56 10 -34 Q-6 -14 -40 -34Z" fill="#000" opacity=".12"/><circle cx="34" cy="-58" r="24" fill="${cor}"/><path d="M54 -64 l26 ${n1(4 - 6 * Math.abs(S(t * 9)))} l-26 10Z" fill="#f0b43a"/><circle cx="40" cy="-62" r="5" fill="${TINTA}"/>`;
const anjoLeva = (t, x, y, s, dir, [n, o], k) => g(x, y + S(t * 2.2 + k) * 14, 1, P("anjo", 0, 0, s, t, { dir, pose: "estende", cara: "riso", olhar: 0.5, k, voa: 0 }) + g(dir * 190 * s, 40 * s, 1, P(n, 0, 0, s * 0.95, t, { dir: -dir, pose: "estende", cara: "riso", olhar: 0.6, k: k + 2, ...(o ? { roupa: o } : {}) })));
const nuvensChao = (t, y, n = 9) => vezes(n, (i) => nuvem(-640 + i * 270 + S(t * 0.6 + i) * 16, y + (i % 2) * 46, 1.7, 1, i % 3 ? "#fff6dc" : "#ffeab8"));

const planos = [
  V13(24, 24, "Naqueles dias, depois daquela tribulação,", (t, d) => {
    const u = t / d, c = [540, 790, lerp(1.1, 1.02, u)];
    return cam(c, ceu("tarde"), 0.08) + cam(c, nuvem(-500 - 160 * u, 330, 2.4, 0.9, "#6d6078") + nuvem(900 + 160 * u, 300, 2.5, 0.9, "#5f5570"), 0.4) + clarao(540, 700, 700, 0.8) + `<circle cx="540" cy="640" r="96" fill="#ffe3a0"/>` + cam(c, monte(1000, 40, 1.2, "#8f6a5a"), 0.5) + cam(c, solo("#a87f5f") + [["mulher", 220, 1], ["homem", 420, 1], ["menino", 610, -1], ["idoso", 830, -1]].map(([n, x, e], i) => P(n, x, 1220 + (i % 2) * 24, TIPOS[n].crianca ? 2 : 1.85, t, { dir: e, pose: i % 2 ? "peito" : "maos", cara: "feliz", olhar: 0.4, cima: 0.7, k: i * 2 })).join(""));
  }, { tr: "funde", musica: "noite", som: [[0.2, "vento"]] }),
  V13(24, 24, "o sol vai escurecer,", (t, d) => {
    const u = ease(t / (d * 0.8)), c = [540, 790, lerp(1.02, 1.1, t / d)];
    return cam(c, ceu("tarde"), 0.08) + op(u * 0.92, ret("#0b1030") + cam(c, estrelas(t, 70, 900), 0.12)) + clarao(540, 560, 620 - 180 * u, 1) + `<circle cx="540" cy="560" r="150" fill="#ffd98a"/><circle cx="${n1(lerp(900, 540, u))}" cy="${n1(lerp(470, 560, u))}" r="146" fill="#141a3e"/>` + cam(c, solo("#5a4a5e") + g(210, 1160, 1.8, oliveira(t, 1, OLIVA.noite)) + g(780, 1200, 1.6, ovelha(t)) + g(930, 1230, 1.5, ovelha(t, 2))) + multiplica("#5a5a90", 0.4 * u);
  }, { som: [[0.5, "sombra"]] }),
  V13(24, 24, "e a lua não dará o seu brilho.", (t, d) => {
    const u = ease(t / (d * 0.8)), c = [540, 790, lerp(1.1, 1.02, t / d)];
    return noite13(c, t) + clarao(540, 540, 520 * (1 - u) + 60, 1 - u) + `<circle cx="540" cy="540" r="140" fill="#fdf3cf"/><circle cx="500" cy="500" r="24" fill="#e6d9a8"/><circle cx="590" cy="580" r="34" fill="#e6d9a8"/><circle cx="540" cy="540" r="142" fill="#1b2148" opacity="${(0.9 * u).toFixed(2)}"/>` + cam(c, solo("#262b52") + clarao(540, 1060, 420, 0.8) + g(540, 1150, 1.5, casa(240, 240, "#4a5080", { luz: 1 })) + g(250, 1190, 1.3, vira(cabra(t))) + g(840, 1200, 1.5, ovelha(t)));
  }, { som: [[0.4, "sombra"]] }),
  V13(25, 25, "As estrelas cairão do céu,", (t, d) => {
    const c = [540, 780, lerp(1, 1.08, t / d)];
    return noite13(c, t, vezes(13, (i) => { const u = (t * 0.42 + sem(i)) % 1, x = -380 + sem(i + 5) * 1900 - 260 * u, y = 60 + 1080 * u; return `<path d="M${n1(x)} ${n1(y)} l${n1(70)} -230" stroke="#fff1b8" stroke-width="7" stroke-linecap="round" opacity="${(0.5 * S(PI * u)).toFixed(2)}"/>` + estrelinha(x, y, 2.1 * S(PI * Math.min(1, u * 1.1)), t * 90 + i * 40); })) + cam(c, solo("#262b52") + clarao(540, 1080, 520, 0.6) + P("menina", 380, 1230, 2.1, t, { pose: "maos", cara: "surpresa", cima: 0.9, olhar: 0.3 }) + P("idoso", 640, 1220, 2.05, t, { dir: -1, pose: "abraco", cara: "feliz", cima: 0.8, olhar: 0.3 }));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  V13(25, 25, "e os poderes que estão nos céus serão abalados.", (t, d) => {
    const c = tremorLeve(t), q = ease(t / d);
    return noite13(c, t) + `<g transform="rotate(${n1(t * 7)} 540 560)">${[230, 350, 480, 620].map((r, i) => `<circle cx="540" cy="560" r="${r}" fill="none" stroke="#fff1b8" stroke-width="${7 - i}" stroke-dasharray="${40 + i * 26} ${26 + i * 12}" opacity="${0.55 - i * 0.08}" transform="rotate(${n1(S(t * 6 + i) * 5)} 540 560)"/>${vezes(4 + i, (j) => { const a = j / (4 + i) * 2 * PI + i; return estrelinha(540 + C(a) * r, 560 + S(a) * r, 1.5 + S(t * 5 + j) * 0.4, t * 60); })}`).join("")}</g>` + clarao(540, 560, 200 + 560 * q, 1) + cam(c, solo("#262b52") + povo(t, 1160, 1230, 2, 0.95, 1.2, { ...LADOS, boca: "a" }));
  }, { som: [[0.2, "trovao"], [1.2, "vento"]] }),
  V13(26, 26, "Então verão o Filho do Homem", (t, d) => {
    const u = ease(t / d), c = [540, 800, lerp(1.04, 1.14, u)];
    return noite13(c, t) + op(u, cam(c, ceu("ouro"), 0.08)) + clarao(540, 200, 400 + 900 * u, 1) + raios(540, 160, 600 + 1100 * u, t, 34, 0.75 * u) + cam(c, solo("#6b5a5e") + op(u, solo("#c9a062")) + clarao(540, 900, 700 * u, 0.7) + [["mulher", 110, 1], ["homem2", 330, 1], ["menina", 540, 1], ["idoso", 760, -1], ["mulher2", 980, -1]].map(([n, x, e], i) => P(n, x, 1225 + (i % 2) * 26, TIPOS[n].crianca ? 2.1 : 1.95, t, { dir: e, pose: [[0, "maos"], [0.7 + i * 0.12, i % 2 ? "ergue" : "ora"]], cara: [[0, "surpresa"], [0.9 + i * 0.12, "riso"]], cima: 1, olhar: 0.2, k: i * 2 })).join(""));
  }, { tr: "luz", musica: "gloria", som: [[0.2, "coro"]] }),
  V13(26, 26, "vindo sobre as nuvens,", (t, d) => {
    const u = sai(t / d), c = [540, 780, 1.02];
    return cam(c, ceu("ouro"), 0.08) + naGloria(540, lerp(640, 930, u), lerp(0.7, 1.75, u), t) + cam(c, vezes(9, (i) => nuvem(-660 + i * 270, 1130 + (i % 2) * 46, 1.7, 1, i % 3 ? "#fff6dc" : "#ffeab8")) + povo(t, 1290, 1320, 1, 1.1, 1.2, { ...LADOS, bracos: 1, pula: 10 }));
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  V13(26, 26, "com grande poder e majestade.", (t, d) => {
    const c = [540, 760, lerp(1, 1.08, t / d)];
    return cam(c, ceu("ouro"), 0.08) + raios(540, 600, 1800, t, 40, 0.6) + cam(c, naGloria(540, 1080, 2.5, t) + [[-260, 700, 1.2, 1], [-60, 560, 1.05, 1], [70, 1130, 1.3, 1], [1340, 700, 1.2, -1], [1140, 560, 1.05, -1], [1010, 1130, 1.3, -1]].map(([x, y, s, e], i) => anjo(x, y, s, t, { dir: e, k: i * 1.4, olhar: 0.6, pose: i % 2 ? "ora" : "ergue", cara: i % 2 ? "reza" : "riso", cima: 0.2 })).join("") + nuvensChao(t, 1230));
  }, { som: [[0.1, "coro"], [1.2, "coro"]] }),
  V13(27, 27, "Então ele enviará os seus anjos", (t, d) => {
    const u = ease((t - 0.2) / (d - 0.4)), c = [540, 780, 1.02];
    return cam(c, ceu("ouro"), 0.08) + cam(c, naGloria(540, 1000, 1.9, t, { pose: [[0, "abre"], [0.3, "ergue"]] }) + nuvensChao(t, 1210) + [[-1, -1], [1, -1], [-1, 0.5], [1, 0.5]].map(([a, b], i) => anjo(540 + a * (i > 1 ? 330 + 130 * u : 290 + 130 * u), i > 1 ? 1090 + 40 * u : 740 - 60 * u, 1.05 + 0.1 * u, t, { dir: a, pose: "aponta", cara: "riso", olhar: 0.6, k: i * 1.7 })).join(""));
  }, { tr: "funde", som: [[0.3, "vento"], [0.6, "coro"]] }),
  V13(27, 27, "e reunirá os seus eleitos dos quatro ventos,", (t, d) => {
    const u = sai(t / (d * 0.9)), c = [540, 800, lerp(1.08, 1, t / d)], q = (a) => a * (1 - u);
    return terra(c, t, "ouro", 1, { atras: clarao(540, 660, 900, 0.9) + raios(540, 660, 1300, t, 30, 0.45) }) + rajada(t, 5) + cam(c, clarao(540, 960, 520 * u, 1) + [[-620, -40, 130, 1180, "mulher2", 1], [620, -40, 950, 1180, "homem", -1], [-560, 120, 330, 1250, "menino2", 1], [560, 120, 750, 1250, "idosa", -1]].map(([a, b, x, y, n, e], i) => P(n, x + q(a), y + q(b) - 120 * S(PI * cl(t / (d * 0.9))) * (i % 2 ? 1 : 0.7), TIPOS[n].crianca ? 2.1 : 1.95, t, { dir: e, anda: u < 0.97 ? "corre" : 0, pose: u < 0.97 ? "abre" : "alegria", cara: "riso", olhar: 0.6, k: i * 2 })).join("") + anjo(540, 800, 1.4, t, { pose: "abre", cara: "riso", olhar: 0 }));
  }, { som: [[0.2, "vento"], [0.9, "risada"]] }),
  V13(27, 27, "da extremidade da terra", (t, d) => {
    const c = chaves(t, [[0, 340, 820, 1.12], [d, 680, 740, 1.04]]), x = lerp(180, 560, ease(t / d)), y = lerp(1010, 800, ease(t / d));
    return terra(c, t, "ouro", 1, { atras: clarao(1000, 330, 900, 1) + raios(1000, 330, 1200, t, 26, 0.5) }) + cam(c, anjoLeva(t, x, y, 1.7, 1, ["idosa"], 1));
  }, { som: [[0.2, "vento"], [0.8, "risada"]] }),
  V13(27, 27, "até a extremidade do céu.", (t, d) => {
    const c = [540, 780, lerp(1.1, 1, t / d)];
    return cam(c, ceu("ouro"), 0.08) + raios(540, 640, 1700, t, 40, 0.6) + cam(c, nuvensChao(t, 1040) + clarao(540, 820, 760, 1) + [["idoso", -210, 1090], ["mulher2", -20, 1110], ["homem", 1100, 1110], ["mulher", 1300, 1090]].map(([n, x, y], i) => P(n, x, y, 1.6, t, { dir: x < 540 ? 1 : -1, pose: "alegria", cara: "riso", olhar: 0.6, k: i * 2 })).join("") + P("jesus", 540, 1160, 2.35, t, { pose: "abre", cara: "riso", olhar: S(t * 1.8) * 0.5 }) + P("idosa", 130, 1180, 1.9, t, { pose: "maos", cara: "riso", olhar: 0.7 }) + P("menino2", 345, 1235, 1.9, t, { pose: "maos", cara: "riso", olhar: 0.7, cima: 0.5 }) + P("menina", 725, 1235, 1.9, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7, cima: 0.5 }) + P("homem2", 960, 1180, 1.9, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }) + vezes(7, (i) => nuvem(-520 + i * 330 + S(t * 0.7 + i) * 14, 1240 + (i % 2) * 40, 1.6, 1, i % 2 ? "#fff6dc" : "#fff")));
  }, { tr: "luz", som: [[0.1, "coro"], [0.8, "risada"]] }),
  V13(28, 28, "Aprendei com a comparação da figueira:", (t, d) => {
    const c = chaves(t, [[0, 420, 790, 1.1], [d, 620, 770, 1.04]]);
    return campo(c, t, "dia") + cam(c, g(820, 1190, 1.75, figueira(t, 0)) + clarao(330, 860, 460, 0.7) + ap("joao", 60, 1235, 1.9, t, { pose: "maos", cara: "feliz", olhar: 0.7, cima: 0.4 }) + P("jesus", 340, 1225, 2.35, t, { pose: [[0, "maos"], [0.4, "aponta"]], fala: 1, cara: "feliz", olhar: 0.7, cima: 0.3 }));
  }, { tr: "funde", musica: "sereno", som: [[0.3, "passaros"]] }),
  V13(28, 28, "quando os seus ramos ficam tenros", (t, d) => {
    const c = chaves(t, [[0, 420, 760, 1.12], [d, 600, 740, 1.04]]);
    return cam(c, ceu("dia"), 0.08) + nuvens11(c, t, "dia") + clarao(860, 300, 520, 0.9) + cam(c, monte(1120, 40, 1.2, "#b9cf96"), 0.5) + cam(c, galhoTenro(t, 0.2 * t / d) + g(300, 758, 1.5, passarinho(t)));
  }, { som: [[0.4, "passaros"]] }),
  V13(28, 28, "e as folhas brotam,", (t, d) => {
    const c = [560, 740, lerp(1.06, 1.14, t / d)];
    return cam(c, ceu("dia"), 0.08) + nuvens11(c, t, "dia") + clarao(860, 300, 620, 1) + raios(860, 300, 900, t, 22, 0.4) + cam(c, monte(1120, 40, 1.2, "#b9cf96"), 0.5) + cam(c, galhoTenro(t, 0.2 + 1.1 * sai(t / (d * 0.8))) + g(300, 758 + salto((t * 2) % 1, 0, 24, 1), 1.5, passarinho(t)));
  }, { som: [[0.3, "passaros"], [0.9, "coro"]] }),
  V13(28, 28, "sabeis que o verão está perto.", (t, d) => {
    const c = [540, 800, lerp(1.1, 1.02, t / d)];
    return campo(c, t, "dia") + clarao(860, 330, 620, 1) + raios(860, 330, 900, t, 22, 0.5) + cam(c, g(540, 1190, 1.8, figueira(t, 0)) + P("menino", 190, 1270, 2.2, t, { pose: "alegria", cara: "riso", olhar: 0.5, cima: 0.5 }) + P("menina2", 900, 1270, 2.2, t, { dir: -1, pose: "acena", cara: "riso", olhar: 0.5, cima: 0.4 }) + g(360, 1290, 1.4, cabra(t, 0, { come: 1 }))) + [0, 1].map((i) => g(250 + i * 560 + S(t * 2 + i) * 40, 560 + C(t * 2.6 + i) * 40, 1.1, borboleta(t + i, ["#ff9b54", "#7a9ae8"][i]))).join("");
  }, { som: [[0.3, "risada"]] }),
  V13(29, 29, "Assim também, quando virdes acontecer essas coisas,", (t, d) => {
    const c = [540, 800, lerp(1.04, 1.14, t / d)];
    return morro(c, t, "ouro", { s: 1.1, x: 860 }) + cam(c, clarao(540, 880, 540, 0.85) + sentado(540, 1215, 2.4, t, { pose: "lampada", fala: 1, olhar: S(t * 2) * 0.6, mao: "" }) + g(790, 850, 1.2, folhaFigo("#7dbb62", 1, 20 + S(t * 2.4) * 8)) + noChao("tiago", 130, 1290, 2, t) + noChao("andre", 1000, 1295, 2, t, { dir: -1 }));
  }, { tr: "funde" }),
  V13(29, 29, "sabei que o Filho do Homem está perto, já à porta.", (t, d) => {
    const c = [540, 790, lerp(1.02, 1.14, t / d)], h = d * 0.45, u = ease((t - h) / (d - h)) * 0.5;
    return ret("#5b4a6e") + cam(c, vezes(24, (i) => `<rect x="${-560 + (i % 6) * 380 + (Math.floor(i / 6) % 2) * 170}" y="${180 + Math.floor(i / 6) * 230}" width="250" height="96" rx="16" fill="#fff" opacity=".05"/>`) + `<rect x="-900" y="1120" width="2900" height="1300" fill="#483a5c"/><path d="M430 1130 V620 Q650 420 870 620 V1130Z" fill="#fff3c4"/>` + clarao(650, 860, 520 + 300 * u, 1) + raios(650, 860, 700 + 500 * u, t, 26, 0.5 + 0.5 * u) + `<path d="M430 1130 V620 Q540 514 ${n1(646 - 60 * u)} ${n1(520 + 8 * u)} V1130Z" fill="#8a5a34"/><path d="M870 1130 V620 Q760 514 ${n1(654 + 60 * u)} ${n1(520 + 8 * u)} V1130Z" fill="#7d5230"/><circle cx="${n1(616 - 60 * u)}" cy="880" r="12" fill="${OURO}"/><circle cx="${n1(684 + 60 * u)}" cy="880" r="12" fill="${OURO}"/>` + `<path d="M620 1120 L680 1120 L${n1(900 + 200 * u)} 1700 H${n1(400 - 200 * u)}Z" fill="#fff3c4" opacity=".4"/>` + P("mulher", 230, 1230, 2.15, t, { pose: "vela13", cara: [[0, "surpresa"], [h, "riso"]], olhar: 0.7, cima: 0.2, mao: g(-10, 0, 1, lamparina(t)) }) + P("menino", 990, 1260, 2.2, t, { dir: -1, pose: [[0, "maos"], [h, "alegria"]], cara: [[0, "surpresa"], [h, "riso"]], olhar: 0.7, cima: 0.2 }));
  }, { tr: "luz", som: [[0.3, "batida"], [0.6, "batida"], [1.2, "coro"]] }),
  V13(30, 30, "Em verdade vos digo:", (t, d) => morro([540, 760, 1.3], t, "ouro", { s: 1.1, x: 860 }) + clarao(540, 760, 720, 0.8) + P("jesus", 540, 1470, lerp(3, 3.2, t / d), t, { pose: [[0, "maos"], [0.3, "oferece"]], fala: 1, cara: "feliz", olhar: [[0, -0.4], [d * 0.6, 0.3]] }), { tr: "funde" }),
  V13(30, 30, "não passará esta geração", (t, d) => {
    const c = chaves(t, [[0, 380, 800, 1.1], [d, 680, 800, 1.04]]);
    return vila(c, t, "ouro") + cam(c, povo(t, 1090, 1120, 2, 0.85, 1, LADOS) + [["idosa", 60], ["homem", 240], ["menina2", 420], ["mulher2", 600], ["idoso", 790], ["menino", 960], ["homem2", 1140]].map(([n, x], i) => P(n, x, 1215 + (i % 2) * 34, TIPOS[n].crianca ? 2.1 : 1.95, t, { dir: i % 2 ? -1 : 1, pose: i % 3 ? "maos" : "acena", cara: i % 2 ? "feliz" : "riso", olhar: S(t * 1.5 + i) * 0.6, k: i * 2 })).join(""));
  }, { som: [[0.3, "risada"]] }),
  V13(30, 30, "sem que tudo isso se cumpra.", (t, d) => {
    const u = ease(t / d), c = [540, 790, lerp(1.02, 1.12, u)];
    return morro(c, t, "tarde", { s: 1.6, x: 640 }) + cam(c, clarao(250, 880, 460, 0.8) + sentado(250, 1220, 2.2, t, { olhar: 0.7, cima: 0.4, pose: "peito" }) + noChao("joao", 560, 1290, 1.9, t, { dir: 1, pose: "maos", olhar: 0.5, cima: 0.7 })) + bando(960 - 300 * u, 380, t, 5, "#5a3b3a");
  }, { som: [[0.3, "vento"]] }),
  V13(31, 31, "O céu e a terra passarão,", (t, d) => {
    const u = ease((t - 0.3) / (d - 0.4)), c = [540, 790, lerp(1.02, 1.1, t / d)];
    return ret("#fff3cf") + raios(540, 700, 1600, t, 34, 0.4) + op(1 - 0.94 * u, colinas(c, t, "dia")) + cam(c, vezes(16, (i) => { const v = cl(u * 1.6 - sem(i) * 0.6); return v <= 0 ? "" : `<circle cx="${n1(-300 + i * 110 + S(t * 2 + i) * 30)}" cy="${n1(1180 - 760 * v)}" r="${n1(14 + 12 * sem(i + 3))}" fill="${["#a3c987", "#f0c04a", "#9fd4ee"][i % 3]}" opacity="${(0.8 * (1 - v)).toFixed(2)}"/>`; }));
  }, { tr: "luz", musica: "gloria", som: [[0.2, "vento"]] }),
  V13(31, 31, "mas as minhas palavras não passarão.", (t, d) => {
    const c = [540, 790, lerp(1.04, 1.12, t / d)];
    return ret("#fff3cf") + cam(c, ceu("ouro"), 0.08) + raios(540, 640, 1700, t, 40, 0.65) + clarao(540, 640, 900, 1) + cam(c, P("jesus", 540, 1290, 2.9, t, { pose: "oferece", fala: 1, cara: "feliz", olhar: 0 }) + clarao(560, 1080, 420, 0.7) + g(560, 1105, 1.35, rolo(t * 1.6 + 0.3, 1, 1, 6)) + nuvensChao(t, 1330));
  }, { som: [[0.2, "coro"]] }),
  V13(32, 32, "Quanto àquele dia ou àquela hora,", (t, d) => {
    const c = [540, 800, lerp(1.04, 1.14, t / d)];
    return campo(c, t, "ouro") + clarao(540, 420, 600, 0.6) + cam(c, clarao(540, 980, 420, 0.6) + g(540, 1240, 1.75, relogioSol(0.3 + 0.12 * t)) + P("menina2", 140, 1265, 2.2, t, { pose: "aponta", cara: "surpresa", olhar: 0.7, cima: -0.1 }) + P("idoso", 950, 1235, 2.1, t, { dir: -1, pose: "queixo", cara: "serio", olhar: 0.7, cima: -0.2 }));
  }, { tr: "funde", musica: "sereno", som: [[0.4, "batida"], [1.2, "batida"]] }),
  V13(32, 32, "ninguém sabe quando será,", (t, d) => {
    const c = [540, 800, lerp(1.04, 1.12, t / d)], h = 0.4;
    return vila(c, t, "tarde") + cam(c, [["homem2", -60], ["mulher", 150], ["idoso", 370], ["menino2", 550], ["mulher2", 720], ["homem", 930], ["idosa", 1140]].map(([n, x], i) => P(n, x, 1220 + (i % 2) * 30 + salto(t, h + i * 0.06, 24, 0.35), TIPOS[n].crianca ? 2.1 : 2, t, { k: 2, pose: [[0, "maos"], [h + i * 0.06, "ombrinhos"]], cara: "surpresa", olhar: [[0, 0], [h + 0.5, i % 2 ? 0.6 : -0.6]] })).join("")) + pergunta(540, 420, 190, t, h);
  }, { som: [[0.45, "batida"], [1, "risada"]] }),
  V13(32, 32, "nem os anjos no céu,", (t, d) => {
    const c = [540, 780, lerp(1.02, 1.1, t / d)];
    return cam(c, ceu("ouro"), 0.08) + raios(540, 260, 1500, t, 34, 0.5) + clarao(540, 240, 800, 1) + cam(c, [[240, 1080, 1.65, 1], [840, 1080, 1.65, -1], [-330, 1000, 1.4, 1], [1410, 1000, 1.4, -1]].map(([x, y, s, e], i) => anjo(x, y, s, t, { dir: e, pose: i === 1 ? "peito" : "maos", cara: "feliz", olhar: i === 1 ? S(t * 2.4) * 0.7 : 0.7, k: i * 1.8 })).join("") + nuvensChao(t, 1170));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  V13(32, 32, "nem o Filho,", (t, d) => morro([540, 760, 1.3], t, "ouro", { s: 1.1, x: 860 }) + clarao(540, 760, 760, 0.9) + P("jesus", 540, 1470, lerp(3.05, 3.2, t / d), t, { pose: "peito", cara: "feliz", olhar: 0, cima: [[0, 0], [0.7, 0.6]] }), { tr: "funde" }),
  V13(32, 32, "mas somente o Pai.", (t, d) => {
    const u = ease(t / d), c = [540, 760, lerp(1.1, 1, u)];
    return campo(c, t, "ouro", { semEstrada: 1 }) + clarao(540, 260, 800 + 500 * u, 1) + raios(540, 200, 1100 + 800 * u, t, 40, 0.8) + feixe(540, -300, 540, 1320, 60, 460, 0.6) + cam(c, clarao(540, 1020, 420, 0.8) + P("jesus", 540, 1190, 1.7, t, { ajoelha: 1, pose: "ora", cara: "feliz", olhar: 0.1, cima: 1 }));
  }, { tr: "luz", som: [[0.1, "coro"]] }),
];
const tremorLeve = (t) => { const [a, b] = treme(t * 0.6, 5 * cl(t / 0.4)); return [540 + a, 790 + b, 1.06]; };
