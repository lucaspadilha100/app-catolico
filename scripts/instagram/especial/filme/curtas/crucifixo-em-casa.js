// inclui: pecas-quaresma.js
const TITULO = "O crucifixo em casa";
const cristo = (x, y, s, t, o = {}) => clarao(x, y, 330 * s, 0.85) + g(x, y + 330 * s, 0.85 * s, crucifixo(1, t, { placa: 1, ...o }));
const bibelo = `<path d="M-40 0 Q-60 -70 0 -80 Q60 -70 40 0Z" fill="#4f9ac0"/><circle cy="-98" r="26" fill="#8fc4dc"/>`;
const CHAGAS = [[-164, -442], [164, -442], [-9, -98], [14, -98], [-24, -318]];

const planos = [
  { f: 0, t: "Tem um crucifixo na sua casa?", limpo: 1, som: [[0.3, "coro"]], d: abertura("Tem um crucifixo", "na sua casa?", (t, d) => {
    const c = zu(t, d, 1, 1.05, 540, 960);
    return casaDentro([c[0], c[1] - 160, c[2]], t) + cam(c, `<rect x="-900" y="1290" width="2900" height="1300" fill="#a9744a"/>` + cristo(540, 1090, 1, t) + P("menina2", 230, 1610, 2.7, t, { cara: "surpresa", olhar: 0.6, cima: 0.8, pose: "maos", k: 3 }) + P("mulher", 885, 1610, 2.4, t, { dir: -1, cara: "feliz", olhar: 0.5, cima: 0.5, pose: "peito" }));
  }, "Quaresma em desenho") },
  Q(1, "Ele não é enfeite de parede", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 760);
    return casaDentro(c, t, { noite: 1 }) + cam(c, cristo(540, 640, 1, t) + `<path d="M90 1120 H990" stroke="#7d5230" stroke-width="30" stroke-linecap="round"/>` + g(220, 1106, 1.2, bibelo) + g(860, 1106, 1.2, `<rect x="-50" y="-110" width="100" height="110" rx="10" fill="#d98a4a"/><path d="M-50 -70 H50 M-50 -40 H50" stroke="#fff" stroke-width="10" opacity=".6"/>`) + g(390, 1106, 0.9, bibelo));
  }, { tr: "funde", som: [[0.3, "sombra"]] }),
  Q(1, "nem amuleto para dar sorte.", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return casaDentro(c, t) + cam(c, cristo(330, 600, 0.72, t) + P("menino", 720, 1285, 3, t, { dir: -1, fala: 1, cara: "feliz", olhar: S(t * 7) * 0.8, pose: "nega", k: 5 }));
  }, { som: [[0.2, "estouro"]] }),
  Q(2, "É a imagem de Jesus, que nos amou até o fim.", (t, d) => {
    const c = zu(t, d, 1, 1.18, 540, 720);
    return cam(c, ceu("ouro"), 0.08) + clarao(540, 620, 900, 0.9) + raios(540, 600, 1100, t, 24, 0.35) + cam(c, monte(1150, 20, 1, "#8a6a4c") + g(540, 1180, 1.45, crucifixo(1, t, {})));
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  Q(3, "Quem olha com fé se lembra:", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return casaDentro(c, t, { noite: 1 }) + cam(c, cristo(600, 560, 0.85, t) + P("homem2", 260, 1245, 2.6, t, { cara: [[0, "triste"], [1, "feliz"]], olhar: 0.6, cima: 0.7, pose: [[0, "maos"], [0.8, "peito"]] }));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  Q(3, "é assim que Deus me ama!", (t, d) => {
    const c = zu(t, d, 1, 1.14, 540, 820);
    return casaDentro(c, t, { noite: 1 }) + clarao(540, 700, 900 * ease(t / 0.6), 0.9) + cam(c, P("homem2", 540, 1245, 2.9, t, { cara: "riso", cima: 0.6, pose: "peito" }) + vezes(5, (i) => { const u = (t * 0.5 + i / 5) % 1; return op(S(u * PI), coracao([140, 930, 220, 860, 170][i], 1000 - 620 * u, 0.9, t)); }));
  }, { som: [[0.2, "coro"], [0.5, "estouro"]] }),
  Q(4, "A gente não adora a madeira.", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return casaDentro(c, t) + cam(c, clarao(560, 860, 500, 0.7) + P("menina", 330, 1285, 2.9, t, { fala: 1, cara: "feliz", olhar: 0.6, pose: [[0, "maos"], [0.6, "oferece"]], k: 4 }) + P("idoso", 790, 1240, 2.5, t, { dir: -1, cara: "feliz", olhar: 0.5, cima: -0.4, pose: "carrega" }) + g(750, 1210, 0.55, crucifixo(1, t, { semCorpo: 1, placa: 0 })));
  }, { tr: "desliza" }),
  Q(4, "Adora Jesus!", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 760), u = ease((t + 0.1) / 0.6);
    return capela(c, t, { semAltar: 1 }) + clarao(540, 560, 1000 * u, 0.95) + raios(540, 560, 1200 * u, t, 24, 0.4) + cam(c, g(540, 1130, 1.15, crucifixo(1, t, {})) + P("idosa", 200, 1255, 2.2, t, { ajoelha: 1, cara: "reza", pose: "ora", olhar: 0.4 }) + P("menino2", 880, 1290, 2.4, t, { dir: -1, cara: "reza", pose: "ora", olhar: 0.4, k: 3 }));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  Q(5, "Escolha um lugar que todos vejam.", (t, d) => {
    const c = zu(t, d, 1, 1.05, 540, 820), u = ease(t / 0.9);
    return casaDentro(c, t) + cam(c, cristo(570, lerp(700, 560, u), 0.8, t) + P("homem", 230, 1245, 2.3, t, { cara: "feliz", olhar: 0.6, cima: 0.8, pose: [[0, "oferece"], [0.9, "peito"]] }) + P("mulher2", 860, 1245, 2.3, t, { dir: -1, cara: "riso", olhar: 0.6, cima: 0.6, pose: "maos" }) + P("menina", 550, 1295, 2.2, t, { cara: "riso", cima: 0.9, pose: "peito", k: 4 }));
  }, { tr: "desliza", som: [[0.8, "batida"]] }),
  Q(5, "Peça a um padre para abençoar.", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return capela(c, t, { semAltar: 1 }) + cam(c, alva(310, 1240, 2.5, t, { cara: "feliz", fala: 1, olhar: 0.6, cima: -0.2, pose: [[0, "maos"], [0.4, "estende"]] }) + P("mulher", 810, 1240, 2.4, t, { dir: -1, cara: "reza", pose: "carrega" }) + clarao(765, 1030, 300 * ease(t / 0.8), 0.95) + g(765, 1215, 0.52, crucifixo(1, t, { placa: 0 })) + faiscas(765, 1030, t, 0.8, 16, 240));
  }, { tr: "funde", som: [[0.4, "coro"]] }),
  Q(6, "E reze ali, junto com a família.", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return casaDentro(c, t, { noite: 1 }) + cam(c, cristo(545, 540, 0.8, t) + P("homem", 190, 1240, 2.2, t, { cara: "reza", pose: "ora", olhar: 0.3 }) + P("mulher2", 900, 1240, 2.2, t, { dir: -1, cara: "reza", pose: "ora", olhar: 0.3 }) + P("menina", 420, 1290, 2.2, t, { cara: "reza", pose: "ora", k: 4 }) + P("menino2", 670, 1290, 2.2, t, { dir: -1, cara: "reza", pose: "ora", k: 2 }));
  }, { tr: "funde", som: [[0.2, "coro"]] }),
  Q(7, "O Papa Francisco lembrou um jeito bonito:", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return adro(c, t, "dia", 760, 0.9) + cam(c, clarao(400, 860, 560, 0.7) + P("padre", 400, 1245, 2.7, t, { k: 2, fala: 1, cara: "feliz", olhar: [[0, -0.3], [1.4, 0.5]], pose: [[0, "peito"], [0.8, "oferece"]], roupa: { tunica: "#ffffff", manto: "#fbfaf4", faixa: "#fffdf6", estola: "#ffffff", pele: 0, cabelo: "#efece4", calvo: 1 } }) + junto("padre", 400, 1245, 2.7, t, { k: 2 }, g(0, -218, 1, `<path d="M-34 -52 Q-28 -76 0 -77 Q28 -76 34 -52 Q0 -62 -34 -52Z" fill="#ffffff" stroke="#ddd6c6" stroke-width="3"/>`)));
  }, { tr: "desliza", som: [[0.2, "passaros"]] }),
  Q(7, "um Pai-Nosso para cada uma das cinco chagas.", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 760);
    return cam(c, ceu("madrugada"), 0.08) + cam(c, estrelas(t, 60, 700), 0.12) + clarao(540, 620, 800, 0.8) + cam(c, monte(1160, 20, 1, "#5a4a78") + g(540, 1180, 1.6, crucifixo(1, t, {}) + CHAGAS.map(([x, y], i) => { const v = pop(t, 0.3 + i * 0.4, 0.4); return v > 0 ? clarao(x, y, 62 * v, 1) + estrelinha(x, y, 0.75 * v, t * 40) : ""; }).join("")));
  }, { tr: "funde", som: [[0.3, "coro"], [0.3, "estouro"], [0.7, "estouro"], [1.1, "estouro"], [1.5, "estouro"], [1.9, "estouro"]] }),
  Q(8, "Hoje é sexta-feira da Quaresma.", (t, d) => {
    const c = zu(t, d, 1, 1.1, 540, 820);
    return casaDentro(c, t) + cam(c, g(700, 840, 1.45 * pop(t, 0.1, 0.45), folhinha("5", "MARÇO", ROXO, 1, S(t * 3) * 3)) + P("menino", 280, 1285, 2.9, t, { cara: "riso", olhar: 0.6, cima: 0.4, pose: [[0, "maos"], [0.5, "estende"]], k: 5 }));
  }, { tr: "desliza", som: [[0.2, "estouro"]] }),
  Q(8, "Que tal rezar assim esta noite?", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return casaDentro(c, t, { noite: 1 }) + cam(c, cristo(590, 560, 0.85, t) + P("idosa", 260, 1245, 2.4, t, { ajoelha: 1, cara: [[0, "feliz"], [0.8, "reza"]], pose: "ora", olhar: 0.5, cima: 0.5 }) + P("menina2", 860, 1285, 2.6, t, { dir: -1, cara: [[0, "feliz"], [1, "reza"]], pose: "ora", olhar: 0.5, cima: 0.6, k: 3 }));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  { f: 9, ...fecho((t, d) => capela([540, 820, 1.06], t) + clarao(540, 800, 700, 0.85) + P("mulher2", 540, 1450, 3.3, t, { cara: "reza", pose: "ora" }), "A via-sacra e o terço no app."), t: "Jesus, obrigado por me amar tanto!" },
];
