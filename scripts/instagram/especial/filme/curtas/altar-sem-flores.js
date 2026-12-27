// inclui: pecas-quaresma.js
const TITULO = "Quem tirou as flores do altar?";
const ROSA = "#e08fb0";
const vaso = (t, k = 0, u = 1, cs = ["#fff", "#ffd0dc", "#fff1a0"], cor = "#d9c4a0") => vezes(7, (i) => g((i - 3) * 20, -96, u * (1.15 + (i % 2) * 0.3), flor(t, i + k, cs[i % cs.length]), (i - 3) * 13)).toString() + `<path d="M-44 -100 H44 Q62 -40 30 0 H-30 Q-62 -40 -44 -100Z" fill="${cor}"/><path d="M-44 -100 H44 L46 -84 H-46Z" fill="#000" opacity=".1"/>`;
const arranjo = (t, u, cs) => [[120, 1230, 1.35], [300, 1290, 0.95], [780, 1290, 0.95], [1000, 1250, 1.2]].map(([x, y, s], i) => g(x, y, s, vaso(t, i * 3, u, cs))).join("");
const viola = (s, r = 0) => g(0, 0, s, `<path d="M-14 -110 H14 V-290 H-14Z" fill="#6b4426"/><rect x="-24" y="-336" width="48" height="56" rx="8" fill="#4a2c20"/><path d="M0 -130 Q62 -130 56 -74 Q44 -44 74 6 Q84 92 0 96 Q-84 92 -74 6 Q-44 -44 -56 -74 Q-62 -130 0 -130Z" fill="#c98545"/><circle cy="-14" r="24" fill="#3a2414"/><path d="M-6 -280 V54 M6 -280 V54" stroke="#f3e6c4" stroke-width="3"/><rect x="-34" y="50" width="68" height="14" rx="5" fill="#4a2c20"/>`, r);
const nota = (x, y, s, cor = "#fff") => g(x, y, s, `<ellipse cx="-14" cy="20" rx="20" ry="15" fill="${cor}"/><path d="M4 18 V-50 Q34 -40 34 -12" stroke="${cor}" stroke-width="10" fill="none" stroke-linecap="round"/>`);

const planos = [
  { f: 0, t: "Quem tirou as flores do altar?", limpo: 1, som: [[1, "estouro"]], d: abertura("Quem tirou", "as flores?", (t, d) => {
    const c = zu(t, d, 1, 1.06, 540, 960), u = 1 - ease((t - 1) / 0.4);
    return capela(c, t) + cam(c, op(u, g(540, 1330, 1.7 * (0.3 + 0.7 * u), vaso(t)) + g(170, 1200, 1.2 * (0.3 + 0.7 * u), vaso(t, 2)) + g(960, 1200, 1.2 * (0.3 + 0.7 * u), vaso(t, 4))) + faiscas(540, 1180, t, 1.1, 14, 320) + P("menina", 270, 1610, 2.8, t, { cara: [[0, "feliz"], [1.2, "surpresa"]], olhar: 0.4, cima: 0.4, pose: [[0, "maos"], [1.4, "aponta"]] }) + P("idoso", 830, 1610, 2.3, t, { dir: -1, cara: [[0, "feliz"], [1.2, "surpresa"]], olhar: 0.4, cima: 0.4, pose: [[0, "maos"], [1.4, "procura"]], k: 4 }));
  }, "Você sabia? Em desenho") },
  Q(1, "Ninguém esqueceu de regar, não!", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return colinas(c, t, "dia") + cam(c, clarao(540, 860, 560, 0.7) + P("mulher", 270, 1240, 2.5, t, { cara: "riso", olhar: 0.6, cima: -0.1, pose: "oferece", mao: g(70, -56, 0.8, `<path d="M-60 -60 H60 V60 H-60Z" fill="#5f9ab8"/><path d="M60 -10 L150 -70" stroke="#5f9ab8" stroke-width="24" stroke-linecap="round"/><path d="M-60 -40 q-60 40 0 84" stroke="#4a7f9a" stroke-width="16" fill="none"/>`, 10 + S(t * 3) * 4) }) + vezes(7, (i) => { const v = (t * 1.2 + i / 7) % 1; return gota(850 + (i % 3) * 26 - 26, 830 + v * 170, 0.9, 1.2 - v); }) + g(860, 1245, 1.35, vaso(t)));
  }, { tr: "luz", som: [[0, "agua"], [0.8, "risada"]] }),
  Q(2, "Na Quaresma, o altar fica sem flores.", (t, d) => {
    const c = zu(t, d, 1, 1.14, 540, 800, 560, 860);
    return capela(c, t) + cam(c, clarao(540, 860, 620, 0.8) + casula(ROXO, 250, 1250, 2.4, t, { cara: "feliz", fala: 1, olhar: 0.6, cima: 0.1, pose: [[0, "maos"], [0.5, "aponta"]] }));
  }, { tr: "desliza", som: [[0.3, "coro"]] }),
  Q(3, "É tempo de penitência,", (t, d) => {
    const c = zu(t, d, 1, 1.14, 540, 820);
    return capela(c, t, { semAltar: 1 }) + cam(c, feixe(540, -300, 540, 1250, 70, 400, 0.6) + clarao(540, 860, 520, 0.7) + P("homem2", 330, 1250, 2.4, t, { cara: "reza", pose: "peito" }) + P("mulher", 740, 1250, 2.4, t, { dir: -1, cara: "reza", pose: "ora", k: 4 }));
  }, { som: [[0.1, "vento"]] }),
  Q(3, "e a igreja mais simples ajuda a rezar.", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return capela(c, t) + cam(c, clarao(540, 800, 620, 0.85) + [["idosa", 190, 2.1], ["menino", 400, 2.4]].map(([p, x, s], i) => P(p, x, 1290, s, t, { cara: [[0, "feliz"], [1, "reza"]], pose: "ora", olhar: 0.5, cima: 0.3, k: i * 3 })).join("") + P("homem", 740, 1290, 2.1, t, { dir: -1, cara: [[0, "feliz"], [1.2, "reza"]], pose: "ora", olhar: 0.5, cima: 0.3, k: 6 }));
  }, { tr: "funde", som: [[0.2, "coro"]] }),
  Q(4, "O olhar vai para o essencial:", (t, d) => {
    const c = zu(t, d, 1, 1.7, 540, 820, 860, 740);
    return capela(c, t) + cam(c, clarao(905, 860, 320, 0.8) + faiscas(905, 800, t, 0.5, 14, 260));
  }, { som: [[0.2, "vento"]] }),
  Q(4, "Jesus, que deu a vida por nós.", (t, d) => {
    const c = zu(t, d, 1, 1.14, 540, 760);
    return capela(c, t, { semAltar: 1 }) + clarao(540, 620, 860, 0.95) + raios(540, 620, 1200, t, 24, 0.4) + cam(c, g(540, 1180, 1.25, crucifixo(1, t, {})));
  }, { tr: "luz", som: [[0, "coro"]] }),
  Q(5, "Os instrumentos só acompanham o canto.", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return capela(c, t, { semAltar: 1 }) + cam(c, clarao(540, 780, 560, 0.7) + P("homem2", 290, 1245, 2.5, t, { cara: "feliz", olhar: 0.5, pose: "carrega" }) + g(330, 1050, 1.1, viola(0.95, 58)) + `<circle cx="${n1(345 + S(t * 9) * 16)}" cy="${n1(1040 + S(t * 9) * 12)}" r="34" fill="${PELE[2]}"/>` + [["mulher", 680, 2.2], ["menina2", 900, 2.5]].map(([p, x, s], i) => P(p, x, 1250 + i * 18, s, t, { dir: -1, fala: 1, cara: "feliz", cima: 0.3, olhar: 0.3, pose: "maos", k: i * 3 + 1 })).join("") + vezes(3, (i) => { const v = (t * 0.5 + i / 3) % 1; return op(S(v * PI), nota(480 + i * 190, 600 - 200 * v, 0.9)); }));
  }, { tr: "desliza", som: [[0.1, "coro"]] }),
  Q(6, "Mas há dias em que as flores voltam!", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return ret("#e9b9c9") + clarao(540, 760, 1000, 0.9) + raios(540, 760, 1300, t, 28, 0.5) + cam(c, g(540, 1200, 3.4 * pop(t, 0.1, 0.6), vaso(t)) + g(170, 1210, 2 * pop(t, 0.4, 0.5), vaso(t, 3)) + g(910, 1210, 2 * pop(t, 0.6, 0.5), vaso(t, 5)) + g(300 + t * 120, 560 + S(t * 5) * 40, 1.2, borboleta(t)) + faiscas(540, 800, t, 0.3, 18, 420));
  }, { tr: "luz", som: [[0.1, "estouro"], [0.4, "passaros"]] }),
  Q(6, "No quarto domingo, o da alegria,", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return capela(c, t, { cor: ROSA, luz: 0 }) + cam(c, clarao(540, 760, 620, 0.8) + arranjo(t, 1) + casula(ROSA, 540, 1250, 2.4, t, { cara: "riso", pose: "abre", cima: 0.2 }));
  }, { tr: "desliza", som: [[0.2, "coro"]] }),
  Q(6, "nas solenidades e nas festas,", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 800);
    return capela(c, t, { cor: ALVO, luz: 0, semAltar: 1 }) + cam(c, clarao(540, 700, 700, 0.95) + raios(540, 700, 1000, t, 22, 0.35) + `<rect x="360" y="1110" width="360" height="70" rx="12" fill="#e4d8c4"/><rect x="390" y="1060" width="300" height="56" rx="10" fill="#efe6d6"/>` + P("jose", 540, 1066, 2.2, 0, { pose: "peito", cara: "feliz" }) + g(200, 1230, 1.7, vaso(t, 1, 1, ["#fff", "#fff1a0"])) + g(880, 1230, 1.7, vaso(t, 4, 1, ["#fff", "#fff1a0"])) + faiscas(540, 700, t, 0.3, 14, 380));
  }, { som: [[0.1, "estouro"]] }),
  Q(6, "como a de São José, em 19 de março.", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return casaDentro(c, t) + cam(c, clarao(560, 640, 520, 0.8) + g(560, 610, 1.25 * pop(t, 0, 0.5), folhinha("19", "MARÇO", "#c9962f", 1, S(t * 3) * 3)) + P("homem", 190, 1250, 2.4, t, { cara: "riso", olhar: 0.6, cima: 0.4, pose: "aponta" }) + P("menina", 890, 1285, 2.6, t, { dir: -1, cara: "riso", olhar: 0.6, cima: 0.5, pose: "maos", k: 4 }));
  }, { tr: "funde", som: [[0.1, "estouro"]] }),
  Q(7, "Depois, tudo floresce na Páscoa!", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820), u = ease(t / 0.9);
    return capela(c, t, { cor: ALVO, luz: 0 }) + clarao(540, 600, 1000, 0.9) + raios(540, 600, 1300, t, 28, 0.45) + cam(c, arranjo(t, u) + vezes(12, (i) => g(-30 + i * 104, 1350 + (i % 2) * 18, 1.2 * pop(t, 0.2 + i * 0.06, 0.5), flor(t, i, ["#fff", "#fff1a0", "#ffd0dc"][i % 3]))));
  }, { tr: "luz", som: [[0, "coro"], [0.3, "passaros"]] }),
  Q(8, "Em casa, simplifique também:", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820), u = ease((t - 0.4) / 1);
    return casaDentro(c, t) + cam(c, clarao(600, 860, 560, 0.8) + g(660, 1130, 1.2, mesa(300)) + g(lerp(560, 640, u), 1042, 0.5, celular(1, "", 0)) + g(lerp(690, 850, u), 1070, 1, `<rect x="-60" y="-40" width="120" height="72" rx="10" fill="#d9583c"/><path d="M0 -40 V32 M-60 -6 H60" stroke="${OURO}" stroke-width="12"/>`) + P("mulher2", 230, 1245, 2.5, t, { cara: "feliz", olhar: 0.7, cima: -0.1, pose: [[0, "maos"], [0.4, "estende"]] }) + P("menino2", 930, 1290, 2.3, t, { dir: -1, cara: "riso", olhar: 0.6, pose: "maos", k: 4 }));
  }, { tr: "desliza", som: [[0.4, "passos"]] }),
  Q(8, "deixe uma cruz à vista e reze diante dela.", (t, d) => {
    const c = zu(t, d, 1, 1.14, 540, 820);
    return casaDentro(c, t) + cam(c, clarao(540, 700, 720, 0.95) + raios(540, 700, 900, t, 22, 0.3) + g(540, 1140, 1.1, mesa(230)) + g(540, 1112, 0.95, crucifixo(1, t, {})) + P("mulher2", 200, 1250, 2.4, t, { cara: "reza", pose: "ora", olhar: 0.4, cima: 0.3 }) + P("menino2", 870, 1290, 2.6, t, { dir: -1, cara: "reza", pose: "ora", olhar: 0.4, cima: 0.3, k: 4 }));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  { f: 9, ...fecho((t, d) => capela([540, 820, 1.06], t) + clarao(540, 800, 700, 0.85), "A Quaresma, dia a dia, no app."), t: "Senhor, preparai o nosso coração!" },
];
