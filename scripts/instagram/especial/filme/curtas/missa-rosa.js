// inclui: pecas-quaresma.js
const TITULO = "A missa pode ser rosa";
const ROSA = "#e08fb0";
const vaso = (t, k = 0, u = 1, cs = ["#fff", "#ffd0dc", "#fff1a0"], cor = "#d9c4a0") => vezes(7, (i) => g((i - 3) * 20, -96, u * (1.15 + (i % 2) * 0.3), flor(t, i + k, cs[i % cs.length]), (i - 3) * 13)).toString() + `<path d="M-44 -100 H44 Q62 -40 30 0 H-30 Q-62 -40 -44 -100Z" fill="${cor}"/><path d="M-44 -100 H44 L46 -84 H-46Z" fill="#000" opacity=".1"/>`;
const viola = (s, r = 0) => g(0, 0, s, `<path d="M-14 -110 H14 V-290 H-14Z" fill="#6b4426"/><rect x="-24" y="-336" width="48" height="56" rx="8" fill="#4a2c20"/><path d="M0 -130 Q62 -130 56 -74 Q44 -44 74 6 Q84 92 0 96 Q-84 92 -74 6 Q-44 -44 -56 -74 Q-62 -130 0 -130Z" fill="#c98545"/><circle cy="-14" r="24" fill="#3a2414"/><path d="M-6 -280 V54 M6 -280 V54" stroke="#f3e6c4" stroke-width="3"/><rect x="-34" y="50" width="68" height="14" rx="5" fill="#4a2c20"/>`, r);
const nota = (x, y, s, cor = "#fff") => g(x, y, s, `<ellipse cx="-14" cy="20" rx="20" ry="15" fill="${cor}"/><path d="M4 18 V-50 Q34 -40 34 -12" stroke="${cor}" stroke-width="10" fill="none" stroke-linecap="round"/>`);
const caminhada = (t) => [[500, 830, "3"], [700, 700, "2"], [890, 570, "1"]].map(([x, y, n], i) => g(x, y, pop(t, 0.3 + i * 0.4, 0.4), `<circle r="72" fill="${i ? ROXO : ROSA}" stroke="${OURO}" stroke-width="9"/>` + txt(0, 4, 96, n, "#fff"))).join("") + (t > 1.5 ? clarao(900, 370, 330 * pop(t, 1.5, 0.4), 1) + estrelinha(900, 370, 3 * pop(t, 1.5, 0.4), t * 20) : "");

const planos = [
  { f: 0, t: "Amanhã o padre pode estar de rosa. Sabe por quê?", limpo: 1, som: [[0.3, "coro"], [1.2, "estouro"]], d: abertura("Por que o padre", "está de rosa?", (t, d) => {
    const c = zu(t, d, 1, 1.05, 540, 960);
    return capela([c[0], c[1] - 160, c[2]], t, { cor: ROSA }) + cam(c, `<rect x="-900" y="1390" width="2900" height="1300" fill="#a9744a"/>` + clarao(540, 1100, 560, 0.8) + casula(ROSA, 560, 1590, 2.7, t, { cara: "feliz", pose: [[0, "maos"], [0.8, "abre"]] }) + P("menina2", 170, 1625, 2.4, t, { cara: "surpresa", olhar: 0.7, cima: 0.6, pose: "maos", k: 4 }));
  }, "Quaresma em desenho") },
  Q(1, "Na Quaresma, a cor da missa é o roxo.", (t, d) => {
    const c = zu(t, d, 1, 1.1, 540, 820);
    return capela(c, t, { cor: ROXO }) + cam(c, clarao(500, 820, 560, 0.7) + casula(ROXO, 400, 1240, 2.6, t, { cara: "reza", pose: "ora" }));
  }, { tr: "luz" }),
  Q(1, "Mas o quarto domingo é especial.", (t, d) => {
    const c = zu(t, d, 1, 1.1, 540, 820), u = ease((t - 0.7) / 0.5);
    return casaDentro(c, t) + cam(c, clarao(690, 840, 460 * u, 0.9) + g(690, 840, 1.5, folhinha("7", "MARÇO", u > 0.5 ? ROSA : ROXO, 1, S(t * 3) * 3)) + (u > 0 ? faiscas(690, 820, t, 0.8, 18, 380) : "") + P("menina", 260, 1285, 2.8, t, { cara: [[0, "feliz"], [0.8, "riso"]], olhar: 0.6, cima: 0.4, pose: [[0, "maos"], [0.6, "estende"]], k: 3 }));
  }, { tr: "desliza", som: [[0.8, "estouro"]] }),
  Q(2, "O nome dele vem do latim:", (t, d) => {
    const c = zu(t, d, 1, 1.1, 540, 800);
    return capela(c, t, { cor: ROSA, semAltar: 1 }) + cam(c, clarao(540, 820, 620, 0.9) + g(540, 1130, 1.45, livro(1, t, { cruz: 1 })) + g(540, 590, 0.85 * pop(t, 0.3, 0.45), txt(0, 0, 200, "Laetare", "#c2618a")));
  }, { tr: "funde", som: [[0.4, "estouro"]] }),
  Q(2, "“Alegra-te!”", (t, d) => {
    const c = zu(t, d, 1, 1.14, 540, 820);
    return capela(c, t, { cor: ROSA, semAltar: 1 }) + clarao(540, 700, 900, 0.8) + cam(c, P("menina2", 540, 1285, 3.6, t, { cara: "riso", fala: 1, cima: 0.4, pose: "alegria", k: 4 })) + faiscas(540, 600, t, 0.1, 22, 520);
  }, { tr: "luz", som: [[0, "coro"], [0.2, "risada"]] }),
  Q(3, "É a primeira palavra do canto de entrada.", (t, d) => {
    const c = zu(t, d, 1, 1.08, 540, 820);
    return capela(c, t, { cor: ROSA, semAltar: 1 }) + cam(c, clarao(540, 820, 620, 0.7) + [["homem2", 190], ["mulher", 420], ["idoso", 660], ["mulher2", 890]].map(([p, x], i) => P(p, x, 1230 + (i % 2) * 24, 2.1, t, { fala: 1, cara: "riso", olhar: S(t * 2) * 0.4, cima: 0.3, pose: "carrega", k: i * 3, mao: g(0, 0, 0.27, livro(1, t)) })).join("") + vezes(6, (i) => { const u = (t * 0.45 + i / 6) % 1; return op(S(u * PI), nota(150 + i * 155 + S(t * 3 + i) * 20, 680 - 330 * u, 1.3, ["#c2618a", ROXO, OURO][i % 3])); }));
  }, { tr: "desliza", som: [[0.1, "coro"]] }),
  Q(4, "Alegria, no meio da Quaresma?", (t, d) => {
    const c = zu(t, d, 1, 1.14, 540, 820);
    return adro(c, t, "tarde", 540, 0.95) + cam(c, clarao(540, 820, 480, 0.6) + P("homem2", 540, 1245, 2.8, t, { fala: 1, cara: "surpresa", olhar: S(t * 2) * 0.6, pose: [[0, "maos"], [0.6, "oferece"]] }));
  }, { tr: "funde" }),
  Q(4, "Porque a Páscoa está chegando!", (t, d) => {
    const c = zu(t, d, 1, 1.1, 540, 800), u = ease(t / 1.6);
    return colinas(c, t, "madrugada") + op(u, colinas(c, t, "ouro")) + clarao(560, 760, 900 * u, 0.95) + raios(560, 760, 1200 * u, t, 24, 0.4) + cam(c, g(620, 1190, 1.9, cirio(t, 300)) + P("menino", 250, 1285, 2.8, t, { cara: "riso", olhar: 0.6, cima: 0.6, pose: [[0, "maos"], [0.6, "alegria"]], k: 5 }) + P("mulher2", 900, 1245, 2.3, t, { dir: -1, cara: "riso", olhar: 0.6, cima: 0.5, pose: "peito" }));
  }, { tr: "luz", som: [[0.2, "coro"], [0.8, "risada"]] }),
  Q(5, "E porque Jesus foi levantado na cruz", (t, d) => {
    const c = zu(t, d, 1, 1.14, 540, 740);
    return cam(c, ceu("tarde"), 0.08) + clarao(540, 620, 820, 0.85) + cam(c, monte(1160, 24, 1, "#7a4a5a") + g(540, 1185, 1.45, crucifixo(1, t, {})));
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  Q(5, "para nos dar a vida eterna.", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return colinas(c, t, "ouro") + clarao(540, 420, 1000 * ease(t / 0.8), 0.95) + raios(540, 380, 1200, t, 26, 0.4) + cam(c, [["idosa", 180, 2.1, 1240], ["homem", 420, 2.2, 1230], ["mulher", 690, 2.2, 1230], ["menino2", 920, 2.4, 1290]].map(([p, x, s, y], i) => P(p, x, y, s, t, { cara: "riso", cima: 0.8, pose: i % 2 ? "peito" : "maos", k: i * 3 })).join(""));
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  Q(6, "Nesse dia, pode até ter flor no altar!", (t, d) => {
    const c = zu(t, d, 1, 1.1, 540, 820);
    return capela(c, t, { cor: ROSA }) + cam(c, [[390, 1270, 1], [1010, 1270, 1]].map(([x, y, s], i) => { const v = pop(t, 0.4 + i * 0.35, 0.45); return v > 0 ? g(x, y, s * v, vaso(t, i * 3, 1, ["#fff", "#f7b6cd", "#ffe3ee"])) : ""; }).join("") + P("menina", 170, 1290, 2.4, t, { cara: "riso", olhar: 0.7, pose: [[0, "maos"], [0.8, "peito"]], k: 2 }));
  }, { tr: "desliza", som: [[0.5, "estouro"], [0.9, "estouro"]] }),
  Q(7, "Na sua igreja vai ser roxo?", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return adro(c, t, "dia", 760, 0.95) + cam(c, clarao(760, 960, 360, 0.7) + P("menina", 350, 1285, 3.1, t, { fala: 1, cara: "surpresa", olhar: [[0, 0.6], [1, -0.2]], cima: 0.2, pose: [[0, "maos"], [0.6, "oferece"]], k: 2 }));
  }, { tr: "funde", som: [[0.2, "passaros"]] }),
  Q(7, "Também está certo!", (t, d) => {
    const c = zu(t, d, 1, 1.1, 540, 820);
    return capela(c, t, { cor: ROXO, semAltar: 1 }) + cam(c, clarao(540, 820, 560, 0.8) + casula(ROXO, 340, 1240, 2.5, t, { cara: "riso", olhar: 0.6, cima: -0.2, pose: [[0, "maos"], [0.5, "peito"]] }) + P("menina", 780, 1285, 2.8, t, { dir: -1, cara: "riso", olhar: 0.6, cima: 0.5, pose: [[0, "maos"], [0.6, "alegria"]], k: 2 }));
  }, { tr: "luz", som: [[0.5, "risada"]] }),
  Q(8, "Faltam três semanas para a Páscoa.", (t, d) => {
    const c = zu(t, d, 1, 1.06, 540, 800);
    return colinas(c, t, "ouro") + cam(c, caminhada(t) + P("homem", 200, 1245, 2.4, t, { anda: "anda", cara: "feliz", olhar: 0.6, cima: 0.3, pose: "maos" }));
  }, { tr: "desliza", som: [[0.3, "estouro"], [0.7, "estouro"], [1.1, "estouro"]] }),
  Q(9, "Amanhã, leve à missa alguém que anda triste.", (t, d) => {
    const c = zu(t, d, 1, 1.08, 540, 820), x = lerp(0, 90, t / d);
    return adro(c, t, "dia", 780, 0.95) + cam(c, clarao(780, 960, 380, 0.8) + P("idosa", 200 + x, 1240, 2.3, t, { anda: "anda", cara: [[0, "triste"], [1.4, "feliz"]], olhar: 0.6 }) + P("mulher", 470 + x, 1245, 2.3, t, { anda: "anda", dir: 1, cara: "riso", olhar: -0.4, pose: "peito" }));
  }, { tr: "desliza", som: [[0.2, "passos"], [0.9, "passos"], [1.6, "passaros"]] }),
  { f: 10, ...fecho((t, d) => capela([540, 820, 1.06], t, { cor: ROSA }) + clarao(540, 800, 700, 0.85) + P("menina2", 540, 1450, 4.2, t, { cara: "reza", pose: "ora", k: 4 }), "Missas perto de você no app."), t: "Senhor, dai-me a vossa alegria!" },
];
