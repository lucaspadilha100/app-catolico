// inclui: 10-pecas.js
const GOLA = { manto: "#4a5a78" };
const embrulhado = (n, x, y, s, t, o = {}) => P(n, x, y, s, t, { pose: "cruzados", balanca: 1, ...o }) + bafo(x + (o.dir === -1 ? -1 : 1) * 34 * s, y - 196 * s, t + (o.k ?? 0), o.dir === -1 ? -1 : 1);
const RODA = (t, f) => [[1, -150, 1.9], [4, 90, 1.95], [2, 985, 1.95], [0, 1230, 1.9]].map(([i, x, s], k) => chefe(i, x, 1235 + (k % 2) * 14, s, t, { dir: x < 540 ? 1 : -1, olhar: 0.7, ...f(k) })).join("");
const candelabro = (t, u = 1) => `<path d="M0 0 V-300 M-54 2 H54" stroke="${OURO}" stroke-width="20" stroke-linecap="round"/>${[50, 100, 150].map((r) => `<path d="M${-r} -300 Q${-r} ${-300 + r * 1.25} 0 ${-300 + r * 1.25} Q${r} ${-300 + r * 1.25} ${r} -300" stroke="${OURO}" stroke-width="15" fill="none"/>`).join("")}${vezes(7, (i) => { const p = cl(u * 7 - i); return `<ellipse cx="${-150 + i * 50}" cy="-304" rx="19" ry="8" fill="#b5822a"/>` + (p > 0 ? g(-150 + i * 50, -308, 0.55 * p, chama(t + i)) : ""); })}`;
const planos = [
  cena(22, "22", "Celebrava-se em Jerusalém a festa da Dedicação.", (t, d) => {
    const c = chaves(t, [[0, 540, 640, 1.12], [d, 540, 800, 1]]);
    return atrio(c, t, "noite") + cam(c, clarao(540, 780, 700, 0.55) + g(250, 1120, 1.15, candelabro(t, t / 1.2)) + g(840, 1120, 1.15, candelabro(t + 2, t / 1.2 - 0.15)) + clarao(250, 760, 300, 0.7) + clarao(840, 760, 300, 0.7) + [["mulher", 90, 1], ["menino", 390, 1], ["homem2", 660, -1], ["menina", 960, -1], ["idoso", -170, 1], ["mulher2", 1240, -1], ["homem", -390, 1], ["idosa", 1450, -1]].map(([n, x, e], i) => P(n, x, 1240 + (i % 2) * 24 - Math.abs(S(t * 4 + i)) * 14, n[0] === "m" && n[1] === "e" ? 2 : 1.85, t, { dir: e, pose: i % 3 === 0 ? "alegria" : "lampada", mao: i % 3 === 0 ? "" : g(0, 10, 0.75, lamparina(t + i, 0.8)), cara: "riso", cima: 0.6, k: i })).join(""));
  }, { tr: "luz", musica: "noite", som: [[0.3, "coro"]] }),
  cena(22, "22", "Era inverno.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return atrio(c, t, "dia") + multiplica("#a9b8da", 0.55) + cam(c, `<path d="M-1200 1130 Q540 1110 2300 1135 V1160 Q540 1140 -1200 1160Z" fill="#eef3fb" opacity=".75"/>` + embrulhado("idoso", 230, 1250, 2.2, t, { cara: "serio", olhar: 0.5, tomba: S(t * 30) * 0.9, k: 1 }) + embrulhado("mulher", 800, 1250, 2.15, t, { dir: -1, cara: "feliz", colo: { acordado: 0 }, pose: "junto", k: 3 }) + embrulhado("menino2", 520, 1275, 2.1, t, { cara: "surpresa", cima: 0.9, tomba: S(t * 32) * 1.2, k: 2 }) + embrulhado("homem", 1120, 1235, 2, t, { dir: -1, cara: "serio", k: 5 }) + embrulhado("homem2", -110, 1235, 2, t, { cara: "serio", k: 6 }) + `<g transform="translate(655 1262)">${pomba(t)}<circle cx="-22" cy="-32" r="30" fill="#fff"/></g>`) + rajada(t, 5) + flocos(t, 34, 0.7);
  }, { tr: "funde", som: [[0.1, "vento"], [1, "vento"]] }),
  cena(23, "23", "Jesus andava pelo Templo,", (t, d) => {
    const x = lerp(260, 640, t / d), c = [lerp(480, 580, t / d), 780, 1.04];
    return atrio(c, t, "dia") + multiplica("#b4c2de", 0.4) + cam(c, embrulhado("idosa", 930, 1190, 1.75, t, { dir: -1, cara: "riso", olhar: 0.6, k: 2 }) + P("homem", -40, 1190, 1.75, t, { pose: "cruzados", olhar: 0.6, k: 4 }) + P("mulher2", 1290, 1200, 1.8, t, { dir: -1, pose: "acena", cara: "riso", olhar: 0.6 }) + clarao(x, 860, 480, 0.7) + J(x, 1245, 2.3, t, { anda: "anda", cara: "feliz", olhar: 0.5 }) + bafo(x + 75, 800, t) + [250, 390, 830].map((q, i) => g(q + (x > q - 200 ? (x - q + 200) * 0.5 * (i % 2 ? 1 : -1) : 0), 1290, 0.95, pomba(t, i))).join("")) + flocos(t, 22, 0.6);
  }, { som: [[0.2, "passos"], [1, "passos"]] }),
  cena(23, "23", "na varanda de Salomão.", (t, d) => {
    const c = chaves(t, [[0, 700, 720, 1.12], [d, 480, 790, 1]]), x = lerp(760, 560, t / d);
    return alpendre(c, t) + cam(c, clarao(x, 880, 460, 0.65) + J(x, 1220, 2.1, t, { dir: -1, anda: "anda", cara: "feliz", olhar: 0.5 }) + ap("joao", x + 250, 1200, 1.75, t, { dir: -1, anda: "anda", olhar: 0.6 }) + ap("pedro", x + 450, 1220, 1.8, t, { dir: -1, anda: "anda", olhar: 0.6 }) + bafo(x - 65, 810, t, -1) + colunaT(110, 1330, 1100, 1.35));
  }, { tr: "desliza", som: [[0.3, "passos"], [0.9, "vento"]] }),
  cena(24, "24", "Os judeus o rodearam e lhe disseram:", (t, d) => {
    const c = zum(t, d, 1.02, 1.12), u = sai(t / 1.1);
    return alpendre(c, t) + cam(c, J(540, 1180, 2.05, t, { pose: "maos", cara: "feliz", olhar: [[0, -0.7], [0.9, 0.7]] }) + [[1, 60, 1235, 1.95, 1], [3, 1020, 1235, 1.95, -1], [4, 260, 1290, 2, 1], [2, 830, 1290, 2, -1], [0, -170, 1250, 1.9, 1], [1, 1260, 1250, 1.9, -1]].map(([i, x, y, s, e], k) => chefe(i, x - e * 380 * (1 - u), y, s, t, { dir: e, anda: u < 0.96 ? "anda" : 0, pose: u < 0.96 ? undefined : k % 2 ? "queixo" : "abre", cara: "serio", olhar: 0.7, cima: 0.3, fala: u > 0.96 && k % 2 === 0 ? 1 : 0, k })).join(""));
  }, { tr: "funde", musica: "tenso", som: [[0.1, "passos"], [0.6, "passos"]] }),
  cena(24, "24", "“Até quando vais nos deixar em dúvida?", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return alpendre([540, 770, 1.25], t) + cam(c, chefe(4, 60, 1300, 2.2, t, { pose: "ombros", cara: "surpresa", olhar: 0.7 }) + chefe(2, 1010, 1300, 2.2, t, { dir: -1, pose: "queixo", cara: "serio", olhar: 0.6 }) + chefe(0, 535, 1350, 2.75, t, { pose: [[0, "abre"], [d * 0.55, "queixo"], [d * 0.8, "abre"]], fala: 1, cara: "surpresa", olhar: [[0, 0.6], [1.2, 0.2]] })) + pergunta(260, 560, 120, t, 0.3) + pergunta(830, 560, 120, t, 0.7);
  }),
  cena(24, "24", "Se tu és o Cristo,", (t, d) => {
    const c = zum(t, d, 1.04, 1.16, 600, 800);
    return alpendre([600, 780, 1.15], t) + clarao(700, 800, 620, 0.85) + cam(c, J(720, 1290, 2.6, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.5 }) + chefe(3, 250, 1290, 2.3, t, { pose: "aponta", fala: 1, cara: "serio", olhar: 0.7 }) + P("menina", 1010, 1290, 2.1, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.8, cima: 0.8 }));
  }, { som: [[0.5, "coro"]] }),
  cena(24, "24", "dize-nos claramente.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), l = [[1, 170, 1, "ouvido"], [3, 540, 1, "maos"], [2, 910, -1, "ouvido"]];
    return alpendre([540, 770, 1.3], t) + cam(c, chefe(0, -190, 1350, 2.3, t, { pose: "ouvido", olhar: 0.7, cara: "serio" }) + chefe(4, 1280, 1350, 2.3, t, { dir: -1, pose: "ouvido", olhar: 0.7, cara: "serio" }) + l.map(([i, x, e, p]) => chefe(i, x, 1380, 2.55, t, { dir: e, pose: p, cara: "serio", inclina: 8 * ease(t / 0.8), fala: i === 3 ? [[0, 1], [d - 0.4, 0]] : 0, olhar: i === 3 ? 0 : 0.6 })).join(""));
  }),
  cena(25, "25a", "Jesus lhes respondeu: “Eu vos digo,", (t, d) => {
    const c = zum(t, d, 1.04, 1.14);
    return alpendre([540, 780, 1.2], t, { frio: 0.25 }) + clarao(540, 800, 720, 0.85) + cam(c, chefe(1, 90, 1280, 2.1, t, { pose: "queixo", cara: "serio", olhar: 0.7 }) + chefe(2, 990, 1280, 2.1, t, { dir: -1, pose: "cruzados", cara: "serio", olhar: 0.7 }) + J(540, 1310, 2.75, t, { pose: [[0, "maos"], [1.2, "acolhe"]], fala: [[0, 0], [0.9, 1]], cara: "feliz", olhar: [[0, -0.6], [1.6, 0.5]] }));
  }, { tr: "luz", musica: "sereno" }),
  cena(25, "25a", "e vós não acreditais.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return alpendre([540, 780, 1.3], t) + clarao(880, 780, 420, 0.5) + cam(c, J(900, 1200, 2, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.7 }) + chefe(4, -30, 1300, 2.2, t, { dir: -1, pose: "cruzados", cara: "serio", olhar: 0.6 }) + chefe(3, 430, 1360, 2.75, t, { dir: -1, pose: [[0, "queixo"], [0.6, "nega"]], cara: [[0, "surpresa"], [0.6, "serio"]], olhar: [[0, -0.6], [0.6, 0.7]] }));
  }),
  cena(25, "25b", "As obras que eu faço em nome de meu Pai", (t, d) => {
    const L = VISTA[0] !== 0, c = zum(t, d, 1, 1.06), q = (i) => pop(t, 0.15 + i * 0.45, 0.45), disco = (x, y, s, cor, dentro, id) => s <= 0.01 ? "" : g(x, y, s, `<circle r="196" fill="#fff"/><clipPath id="${id}"><circle r="180"/></clipPath><g clip-path="url(#${id})"><rect x="-200" y="-200" width="400" height="400" fill="${cor}"/>${dentro}</g>`);
    return pasto([540, 800, 1.2], t, "ouro") + clarao(540, 820, 1000, 0.8) + feixe(540, -300, 540, 1300, 130, 460, 0.45) + cam(c, J(540, 1290, 2.2, t, { pose: "acolhe", cara: "feliz", fala: 1, cima: 0.4 })
      + disco(...(L ? [-200, 640] : [200, 480]), q(0), "#f3dcae", `<rect x="-200" y="96" width="400" height="120" fill="#d9b478"/>${[-96, 0, 96].map((x) => g(x, 120, 0.82, talha())).join("")}`, "ob1")
      + disco(...(L ? [150, 550] : [540, 390]), q(1) * 0.92, "#bfe3c0", `<rect x="-200" y="110" width="400" height="120" fill="#7fb86a"/>${[[-46, -22], [46, -22], [0, -48]].map(([x, y]) => g(x, y, 0.62, pao())).join("")}${g(0, 130, 1, cestao)}`, "ob2")
      + disco(...(L ? [930, 550] : [880, 480]), q(2), "#c9dcf0", `<rect x="-200" y="120" width="400" height="120" fill="#a9b8c8"/>${paralitico(-10, 150, 1.05, t, { pose: "alegria", cara: "riso" })}${g(90, 40, 0.8, esteira(), 70)}`, "ob3") + (L ? disco(1280, 640, q(3), "#ffe7a6", curado(0, 210, 1.35, t, { pose: "alegria" }), "ob4") : ""));
  }, { tr: "luz", som: [[0.3, "coro"], [1.1, "coro"]] }),
  cena(25, "25b", "dão testemunho de mim.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return alpendre([540, 780, 1.15], t, { frio: 0.2 }) + clarao(540, 820, 700, 0.8) + cam(c, J(540, 1220, 2.3, t, { pose: "peito", cara: "feliz", olhar: S(t * 2) * 0.6 }) + paralitico(200, 1270, 2.15, t, { pose: "aponta", fala: [[0, 1], [1, 0]], olhar: 0.7 }) + curado(880, 1270, 2.15, t, { dir: -1, pose: "aponta", fala: [[0, 0], [0.8, 1]], olhar: 0.7 }) + P("menina2", 1130, 1270, 2, t, { dir: -1, pose: "alegria", cara: "riso" }) + P("mulher2", -60, 1255, 2.05, t, { pose: "alegria", cara: "riso", olhar: 0.7 }));
  }, { som: [[0.4, "coro"]] }),
  cena(26, "26", "Mas vós não acreditais,", (t, d) => {
    const c = zum(t, d, 1.04, 1.14);
    return alpendre([540, 780, 1.25], t) + clarao(540, 800, 600, 0.6) + cam(c, chefe(0, 60, 1290, 2.15, t, { dir: -1, pose: "cruzados", cara: "serio", olhar: 0.6 }) + chefe(3, 1020, 1290, 2.15, t, { pose: "cruzados", cara: "serio", olhar: 0.6 }) + J(540, 1330, 2.75, t, { pose: [[0, "maos"], [0.5, "estende"]], fala: [[0, 1], [d - 0.4, 0]], cara: "triste", olhar: [[0, -0.7], [0.8, 0.7]] }));
  }, { tr: "funde" }),
  cena(26, "26", "porque não sois das minhas ovelhas.", (t, d) => {
    const c = zum(t, d, 1.12, 1.02), u = t / d;
    return pasto(c, t, "tarde", { caminho: 1 }) + cam(c, clarao(850, 800, 420, 0.8) + J(870, 1130, 1.7, t, { dir: -1, pose: "estende", cara: "triste", olhar: 0.7 }) + rebanho(t, [["mel", 1050, 1150, 1.4, { dir: -1 }], ["canela", 1210, 1140, 1.4, { dir: -1 }], ["pingo", 745, 1170, 1.4, { dir: -1 }]], { cara: "triste", olhar: 0.7 }) + chefe(3, 440 - 140 * u, 1240, 2.1, t, { dir: -1, anda: "anda", cara: "serio" }) + chefe(1, 190 - 140 * u, 1250, 2.15, t, { dir: -1, anda: "anda", cara: "serio" }) + chefe(4, -60 - 140 * u, 1235, 2.05, t, { dir: -1, anda: "anda", cara: "serio" }));
  }, { tr: "funde", som: [[0.3, "passos"], [1.1, "passos"]] }),
  cena(27, "27", "As minhas ovelhas ouvem a minha voz.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12), q = (i) => 0.4 + i * 0.16;
    return pasto(c, t, "ouro") + clarao(230, 780, 560, 0.85) + cam(c, J(230, 1270, 2.5, t, { pose: "acolhe", fala: 1, cara: "riso", olhar: 0.7 }) + ondas(360, 800, t * 1.4, 5, 1.05, "#fffbe0") + [["canela", 700, 1130, 1.65], ["topete", 930, 1140, 1.7], ["mel", 640, 1240, 2], ["pingo", 850, 1275, 1.9], ["carvao", 1060, 1245, 1.95], ["vovo", 1290, 1210, 1.9]].map(([n, x, y, s], i) => ov(n, x, y + salto(t, q(i), 34, 0.35), s, t, { dir: -1, orelha: [[0, -0.2], [q(i), -0.2], [q(i) + 0.25, 1]], cara: [[0, "feliz"], [q(i) + 0.1, "riso"]], cima: 0.6, olhar: 0.7, k: i })).join(""));
  }, { tr: "luz", musica: "gloria", som: [[0.3, "coro"]] }),
  cena(27, "27", "Eu as conheço,", (t, d) => pasto([540, 800, 1.35], t, "ouro") + clarao(540, 850, 900, 0.9) + comCordeiro(520, lerp(1500, 1530, ease(t / d)), 3.3, t, { cara: "riso", olhar: 0.5, cima: -0.5 }, { cara: [[0, "feliz"], [0.6, "reza"]], olhar: -0.7, cima: 0.9 }) + ov("mel", 930, 1420, 2.3, t, { dir: -1, cara: "riso", cima: 0.9, olhar: 0.8 }) + ov("topete", 130, 1420, 2.3, t, { cara: "riso", cima: 0.9, olhar: 0.8 })),
  cena(27, "27", "e elas me seguem.", (t, d) => {
    const x = 640 + t * 60, c = [x - 100, 790, 1.03];
    return pasto(c, t, "ouro", { caminho: 1, riacho: 0 }) + cam(c, clarao(x, 860, 560, 0.75) + jp(x, 1240, 2.4, t, { anda: "anda", cara: "riso", olhar: [[0, 0.5], [0.8, -0.6]] }) + rebanho(t, [["mel", x - 260, 1230, 1.9], ["pingo", x - 170, 1290, 1.8], ["canela", x - 420, 1190, 1.7], ["vovo", x - 520, 1250, 1.85], ["topete", x - 680, 1200, 1.8], ["carvao", x - 790, 1260, 1.85]], { anda: "anda", cara: "riso", olhar: 0.7 }) + P("menino", x - 330, 1310, 1.8, t, { anda: "anda", cara: "riso", olhar: 0.7 }));
  }, { tr: "desliza", som: [[0.2, "passos"], [0.9, "passos"]] }),
  cena(28, "28", "Eu lhes dou a vida eterna.", (t, d) => {
    const c = chaves(t, [[0, 540, 860, 1.15], [d, 540, 760, 1]]), u = t / d;
    return cam(c, ceu("ouro"), 0.08) + clarao(540, 560, 1100, 1) + raios(540, 560, 1400, t, 30, 0.55) + cam(c, nuvem(-250, 1010, 1.6, 0.95, "#fff6dc") + nuvem(1050, 960, 1.6, 0.95, "#fff6dc"), 0.6) + cam(c, `<path d="M-900 1180 Q540 1060 2000 1180 V2400 H-900Z" fill="#a9cf7a"/><path d="M420 1330 Q560 1220 510 1120 L570 1120 Q700 1220 680 1330Z" fill="#fff3cf"/>` + J(540, 1170, 1.9, t, { pose: "abre", cara: "riso", cima: 0.2, roupa: { tunica: "#ffffff", manto: "#d8463f" } }) + [["mel", 300, 1], ["canela", 780, -1], ["topete", 120, 1], ["carvao", 960, -1], ["vovo", -120, 1], ["malha", 1200, -1]].map(([n, x, e], i) => ov(n, x + e * 40 * u, 1250 + (i % 2) * 26 - Math.abs(S(t * 5 + i)) * 26, 1.8, t, { dir: e, cara: "riso", olhar: 0.7, cima: 0.7, k: i })).join("") + vezes(10, (i) => g(-300 + i * 190, 1340 + (i % 2) * 34, 1.2, flor(t, i, ["#fff", "#ffd35c", "#ff9bb0"][i % 3])))) + petalas(t, 18, "#fff1c4") + bando(200 + t * 120, 420, t, 6, "#fff");
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  cena(28, "28", "Elas jamais perecerão,", (t, d) => {
    const c = zum(t, d, 1.03, 1.14, 540, 820), u = ease(t / (d * 0.6));
    return cam(c, ceu("tempestade"), 0.08) + cam(c, monte(900, 60, 1, "#4f5a6a"), 0.35) + cam(c, `<path d="M640 1260 Q800 1230 1000 1245 T2300 1235 V2400 H600Z" fill="#6f8a72"/>` + clarao(520, 900, 760, 1) + J(320, 940, 2, t, { ajoelha: 1, pose: [[0, "estende"], [d * 0.45, "abraco"]], cara: "feliz", olhar: 0.8, cima: -0.6, inclina: 14 }) + `<path d="M-1200 962 Q-300 940 420 962 L470 1010 L440 1130 L480 1280 L450 1500 V2400 H-1200Z" fill="#a08e78"/><path d="M-1200 962 Q-300 940 420 962 L468 1008 Q200 990 -1200 1014Z" fill="#9dbb72"/><path d="M200 1080 l60 70 l-30 90 M-160 1100 l80 60 M330 1200 l40 70" stroke="#87755f" stroke-width="9" fill="none" stroke-linecap="round"/>` + ov("pingo", lerp(760, 570, u), lerp(1240, 925, u), 1.75, t, { dir: -1, cara: [[0, "susto"], [d * 0.5, "riso"]], cima: 0.8, olhar: 0.8 })) + rajada(t, 5);
  }, { tr: "funde", som: [[0.1, "vento"]] }),
  cena(28, "28", "e ninguém vai arrancá-las da minha mão.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), manga = "#f4efe2", pele = "#f3c9a0", b = S(t * 2) * 8;
    return pasto([540, 780, 1.1], t, "ouro", { semArvore: 1 }) + clarao(540, 820, 900, 1) + raios(540, 820, 1100, t, 26, 0.35) + cam(c, `<g transform="translate(0 ${n1(b - (VISTA[0] ? 170 : 0))})"><path d="M-900 1150 Q-300 1230 60 1130" stroke="#c9372f" stroke-width="240" fill="none"/><path d="M-120 1160 Q40 1150 130 1120" stroke="${manga}" stroke-width="200" fill="none"/><path d="M60 1110 Q200 1060 330 1085 Q560 1110 760 1062 Q880 1026 930 1056 Q958 1090 900 1130 Q720 1240 470 1240 Q220 1240 90 1180Z" fill="${pele}"/><path d="M330 1120 Q560 1170 800 1110" stroke="#d9a479" stroke-width="9" fill="none" stroke-linecap="round"/>` + ov("mel", 330, 1090, 1.25, t, { cara: "riso", k: 1 }) + ov("pingo", 500, 1112, 1.35, t, { cara: "riso", cima: 0.6, k: 2 }) + ov("canela", 680, 1090, 1.25, t, { dir: -1, cara: "riso", k: 3 }) + `<path d="M250 1190 Q200 1000 262 940 Q300 920 312 960 Q320 1040 340 1130Z" fill="${pele}"/></g>`);
  }, { som: [[0.4, "coro"]] }),
  cena(29, "29", "O que meu Pai me deu", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = ease(t / 0.9);
    return pasto(c, t, "madrugada", { semArvore: 1 }) + feixe(540, -300, 540, 1300, 160, 560, 0.7 * u) + clarao(540, 220, 900, u) + raios(540, 200, 1100, t, 26, 0.4 * u) + cam(c, J(540, 1230, 2.35, t, { pose: "abre", fala: [[0, 1], [d - 0.4, 0]], cara: "feliz", cima: 0.8 }) + rebanho(t, [["mel", 240, 1270, 1.8], ["canela", 830, 1265, 1.8, { dir: -1 }], ["pingo", 400, 1300, 1.6], ["topete", 1040, 1250, 1.8, { dir: -1 }], ["vovo", 30, 1250, 1.8], ["carvao", 1270, 1260, 1.8, { dir: -1 }], ["malha", -190, 1260, 1.8]], { cara: "riso", cima: 0.9, olhar: 0.5 })) + poeira(t, 30, "#fff3c8");
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  cena(29, "29", "é maior do que todas as coisas,", (t, d) => {
    const c = chaves(t, [[0, 540, 1010, 1.7], [d, 540, 760, 0.86]]);
    return cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 130, 1100), 0.2) + clarao(540, lerp(520, 300, ease(t / d)), 1000, 0.95) + raios(540, lerp(520, 300, ease(t / d)), 1300, t, 28, 0.35) + cam(c, monte(980, 90, 0.8, "#4a4a86"), 0.45) + cam(c, monte(1080, 60, 2, "#3d5a7a"), 0.7) + cam(c, `<path d="M-1200 1200 Q540 1000 2300 1200 V2400 H-1200Z" fill="#4d7a62"/>` + clarao(540, 1090, 420, 0.7) + ["mel", "canela", "topete", "pingo", "vovo", "carvao", "malha"].map((n, i) => ov(n, 230 + i * 104, 1122 + (i % 2) * 34, 0.95, t, { dir: i < 3 ? 1 : -1, cara: "feliz", cima: 1, k: i })).join(""));
  }, { som: [[0.3, "coro"]] }),
  cena(29, "29", "e ninguém pode arrancá-las da mão de meu Pai.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), r = 470 + S(t * 2) * 14;
    return pasto(c, t, "tempestade", { semFlor: 1, semArvore: 1 }) + chuva(t, 60, 0.4) + cam(c, op(0.8, g(lerp(-60, -190, t / d), 1190, [-1.35, 1.35], recorte(lobo(t, 0, { manso: 1, anda: 1 }), "#1e2436"))) + `<radialGradient id="abrigo"><stop offset="0" stop-color="#fff6d2" stop-opacity=".98"/><stop offset=".72" stop-color="#ffe9a8" stop-opacity=".85"/><stop offset="1" stop-color="#ffd873" stop-opacity="0"/></radialGradient><circle cx="560" cy="960" r="${n1(r * 1.25)}" fill="url(#abrigo)"/><ellipse cx="560" cy="1210" rx="430" ry="70" fill="#a9c96a"/>` + rebanho(t, [["canela", 370, 1150, 1.6], ["topete", 700, 1150, 1.6, { dir: -1 }], ["mel", 330, 1225, 1.8], ["vovo", 800, 1225, 1.75, { dir: -1 }], ["pingo", 560, 1255, 1.8]], { cara: [[0, "feliz"], [d * 0.5, "reza"]], cima: 0.8 })) + feixe(560, -300, 560, 1100, 160, 420, 0.5) + poeira(t, 26, "#fff3c8");
  }, { som: [[0.2, "vento"], [1, "coro"]] }),
  cena(30, "30", "Eu e o Pai somos uma só coisa.”", (t, d) => {
    const u = ease(t / (d * 0.7));
    return ret("#f6c65e") + clarao(540, 700, 1500, 1) + raios(540, 660, 1700, t, 36, 0.5 + 0.2 * u) + clarao(540, lerp(120, 640, u), 700, 1) + J(540, lerp(1480, 1450, ease(t / d)), 3.1, t, { pose: [[0, "maos"], [0.7, "peito"]], fala: [[0, 1], [d - 0.7, 0]], cara: "feliz", olhar: 0, cima: 0.15 }) + clarao(540, 760, 900, 0.08 * u) + poeira(t, 46, "#fffbe6");
  }, { tr: "luz", pausa: 0.9, som: [[0.2, "coro"]] }),
];
