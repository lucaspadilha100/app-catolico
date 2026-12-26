// inclui: pecas-quaresma.js
const TITULO = "Por que não comer carne na sexta?";
const bife = (s = 1) => g(0, 0, s, `<path d="M-120 10 Q-130 -70 -40 -84 Q60 -96 116 -50 Q140 10 70 44 Q-60 70 -120 10Z" fill="#a8483a"/><path d="M-96 4 Q-104 -52 -34 -64 Q50 -74 94 -38 Q110 6 56 28 Q-50 46 -96 4Z" fill="#c9604c"/><path d="M-60 -20 Q-20 -46 24 -30 M-30 8 Q14 -14 60 -6" stroke="#f0b8a4" stroke-width="9" fill="none" stroke-linecap="round"/><ellipse cx="78" cy="-30" rx="17" ry="13" fill="#fdf1e0"/>`);
const prato = (c = "", s = 1) => g(0, 0, s, `<ellipse cy="14" rx="190" ry="60" fill="#e4d8c4"/><ellipse rx="190" ry="58" fill="#fffaf2"/><ellipse rx="140" ry="40" fill="#f1e8da"/>${c}`);
const vapor = (x, y, t) => vezes(3, (i) => `<path d="M${n1(x - 60 + i * 60 + S(t * 3 + i) * 8)} ${y} q-24 -40 0 -80 t0 -80" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round" opacity="${(0.4 + 0.25 * S(t * 3 + i)).toFixed(2)}"/>`);
const arrozFeijao = `<path d="M-120 0 Q-110 -58 -46 -58 Q10 -56 8 2Z" fill="#fffdf6" stroke="#e4d8c4" stroke-width="5"/><path d="M-6 4 Q0 -46 58 -48 Q116 -40 116 4Z" fill="#7a3d24"/>${vezes(7, (i) => `<ellipse cx="${14 + (i % 4) * 26}" cy="${-12 - Math.floor(i / 4) * 18}" rx="11" ry="8" fill="#5a2a18"/>`)}<path d="M-20 -50 q-10 -46 34 -54 q10 40 -34 54Z M10 -50 q20 -40 58 -28 q-12 38 -58 28Z" fill="#6cbf5a"/>`;

const planos = [
  { f: 0, t: "Por que o católico não come carne na sexta?", limpo: 1, som: [[0.3, "estouro"]], d: abertura("Sexta sem carne:", "por quê?", (t, d) => {
    const c = zu(t, d, 1, 1.08, 540, 960);
    return casaDentro(c, t) + cam(c, clarao(540, 1150, 560, 0.8) + g(540, 1360, 1.15, mesa(420)) + g(540, 1290, 1.1, prato(g(0, -14, 1, bife(1)))) + vapor(540, 1200, t) + P("menino", 210, 1560, 2.7, t, { olhar: 0.6, cima: -0.2, cara: "surpresa", pose: "maos" }) + P("homem2", 890, 1580, 2.5, t, { dir: -1, olhar: 0.6, cima: -0.2, cara: [[0, "surpresa"], [1.4, "feliz"]], pose: [[0, "maos"], [0.8, "procura"]], k: 5 }));
  }, "Você sabia? Em desenho") },
  Q(1, "Não é porque a carne é ruim, não!", (t, d) => {
    const c = zu(t, d, 1, 1.14, 540, 800);
    return casaDentro(c, t) + cam(c, clarao(400, 760, 480, 0.8) + P("mulher2", 540, 1130, 2.4, t, { cara: "riso", olhar: S(t * 4) * 0.6, pose: "nega" }) + g(540, 1130, 1.1, mesa(420)) + g(540, 1070, 0.95, prato(g(0, -14, 1, bife(1)))));
  }, { som: [[0.3, "risada"]] }),
  Q(1, "Toda comida é presente de Deus.", (t, d) => {
    const c = zu(t, d, 1, 1.1, 540, 800);
    return colinas(c, t, "ouro") + clarao(540, 300, 760, 0.9) + raios(540, 300, 1200, t, 24, 0.4) + cam(c, g(540, 1130, 1.25, mesa(400)) + [[190, () => pao(1.6)], [380, () => peixe(1.4)], [560, () => g(0, 10, 0.8, cesto(vezes(5, (i) => `<circle cx="${-60 + i * 30}" cy="${-34 - (i % 2) * 18}" r="24" fill="${["#e2583e", "#f0a93a", "#7fb04a"][i % 3]}"/>`)))], [760, () => g(0, 6, 0.75, bife(1))], [920, () => `<path d="M-34 24 V-60 Q-34 -84 -12 -90 V-120 H12 V-90 Q34 -84 34 -60 V24Z" fill="#fff"/>`]].map(([x, f], i) => g(x, 1050 + salto(t, 0.1 + i * 0.16, 90, 0.5), pop(t, 0.1 + i * 0.16, 0.45), f())).join("") + faiscas(540, 900, t, 0.4, 16, 400));
  }, { tr: "luz", som: [[0.2, "estouro"], [0.5, "passaros"]] }),
  Q(2, "É que numa sexta-feira", (t, d) => {
    const c = zu(t, d, 1, 1.14, 540, 760);
    return cam(c, ceu("tarde"), 0.08) + multiplica("#6a5a8a", 0.35) + cam(c, monte(1100, 40, 1, "#6a4a6a"), 0.5) + cam(c, monte(1160, 14, 3, "#54405e") + clarao(540, 640, 420, 0.8) + g(540, 640, 1.3 * pop(t, 0, 0.45), folhinha("6ª", "SEXTA", RUBRO, 1, S(t * 3) * 3)));
  }, { tr: "funde", som: [[0.1, "batida"]] }),
  Q(2, "Jesus deu a vida por nós na cruz.", (t, d) => {
    const c = zu(t, d, 1, 1.14, 540, 760);
    return cam(c, ceu("tarde"), 0.08) + multiplica("#7a5a8a", 0.25) + cam(c, clarao(540, 640, 820, 0.9) + raios(540, 640, 1200, t, 24, 0.35), 0.5) + cam(c, `<path d="M-900 2400 Q-200 1150 540 1130 Q1300 1150 2000 2400Z" fill="#5f4a5a"/>` + g(540, 1150, 1.25, crucifixo(1, t, {})));
  }, { som: [[0, "coro"]] }),
  Q(3, "Por isso, sexta é dia de penitência.", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 800);
    return capela(c, t, { semAltar: 1 }) + cam(c, clarao(540, 680, 560, 0.8) + g(540, 1010, 0.95, crucifixo(1, t, {})) + P("mulher", 220, 1250, 2.4, t, { cara: "reza", pose: "ora", olhar: 0.4, cima: 0.3 }) + P("homem2", 860, 1250, 2.4, t, { dir: -1, cara: [[0, "feliz"], [1, "reza"]], pose: [[0, "peito"], [0.9, "ora"]], olhar: 0.4, cima: 0.3, k: 4 }));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  Q(4, "E não é só na Quaresma:", (t, d) => {
    const c = zu(t, d, 1, 1.1, 540, 780), n = Math.floor(t / 0.3);
    return ret("#6a4a7e") + clarao(540, 640, 900, 0.6) + raios(540, 640, 1300, t, 24, 0.25) + cam(c, g(540, 640, 1.25, folhinha("6ª", ["FEVEREIRO", "MAIO", "AGOSTO", "NOVEMBRO"][n % 4], [ROXO, "#c9962f", VERDE, VERDE][n % 4], 1, S(t * 9) * 5)) + P("menina2", 180, 1290, 2.5, t, { olhar: 0.6, cima: 0.7, cara: "surpresa", pose: "apontaAlto" }) + P("idoso", 890, 1250, 2.1, t, { dir: -1, olhar: 0.6, cima: 0.5, cara: "feliz", pose: "maos", k: 4 }));
  }, { tr: "desliza", som: [[0.2, "vento"], [0.8, "vento"]] }),
  Q(4, "vale nas sextas do ano inteiro,", (t, d) => {
    const c = zu(t, d, 1, 1.1, 540, 800), n = Math.floor(12 * cl(t / (d * 0.75)));
    return casaDentro(c, t) + cam(c, clarao(540, 560, 620, 0.8) + vezes(12, (i) => { const x = 270 + (i % 4) * 180, y = 350 + Math.floor(i / 4) * 170, k = i < n ? pop(t, d * 0.75 * (i + 1) / 12, 0.35) : 0; return `<rect x="${x - 72}" y="${y - 66}" width="144" height="132" rx="16" fill="#fffdf6"/><path d="M${x - 72} ${y - 30} V${y - 50} Q${x - 72} ${y - 66} ${x - 56} ${y - 66} H${x + 56} Q${x + 72} ${y - 66} ${x + 72} ${y - 50} V${y - 30}Z" fill="${[VERDE, ROXO, ROXO, OURO, OURO, VERDE, VERDE, VERDE, VERDE, VERDE, VERDE, ROXO][i]}"/>` + txt(x, y + 18, 54, "6ª") + (k ? g(x + 50, y + 44, k, `<circle r="28" fill="${ROXO}"/><path d="M0 -14 V16 M-10 -4 H10" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`) : ""); }) + P("mulher", 210, 1290, 2, t, { olhar: 0.5, cima: 0.7, cara: "feliz", pose: "maos" }) + P("homem", 880, 1290, 2, t, { dir: -1, olhar: 0.5, cima: 0.7, cara: "surpresa", pose: "maos", k: 4 }));
  }, { som: [[0.3, "batida"], [0.8, "batida"], [1.3, "batida"]] }),
  Q(4, "a partir dos catorze anos.", (t, d) => {
    const c = zu(t, d, 1, 1.1, 540, 800);
    return casaDentro(c, t) + cam(c, clarao(480, 640, 460, 0.8) + g(280, 450, 1.1 * pop(t, 0.3, 0.45), `<circle r="112" fill="${ROXO}"/><circle r="112" fill="none" stroke="${OURO}" stroke-width="12"/>` + txt(0, 2, 118, "14", "#fff")) + P("homem2", 270, 1240, 2.1, t, { cara: "riso", olhar: 0.4, pose: "maos", roupa: { tunica: "#5f9ab8", manto: "#5f9ab8", pele: 1, cabelo: "#3b2412" } }) + P("mulher", 580, 1235, 2.4, t, { cara: "feliz", olhar: -0.3, pose: "peito", k: 3 }) + P("idoso", 870, 1235, 2.35, t, { dir: -1, cara: "feliz", olhar: 0.4, pose: "maos", k: 5 }));
  }, { tr: "funde", som: [[0.3, "estouro"]] }),
  Q(5, "Aqui no Brasil, os bispos permitem trocar", (t, d) => {
    const c = zu(t, d, 1, 1.1, 540, 800);
    return capela(c, t, { semAltar: 1 }) + cam(c, clarao(540, 700, 640, 0.8) + [230, 540, 850].map((x, i) => casula(ROXO, x, 1235 + (i === 1 ? 20 : 0), i === 1 ? 2.35 : 2.1, t, { k: i * 2 + 1, cara: "feliz", fala: i === 1 ? 1 : 0, olhar: i === 1 ? 0 : (540 - x) / 900 * (i ? -1 : 1), dir: i === 2 ? -1 : 1, pose: i === 1 ? [[0, "maos"], [0.6, "peito"], [1.4, "maos"]] : "maos", roupa: { pele: [0, 2, 1][i], cabelo: ["#8d8076", "#2a1a10", "#4a4038"][i] } }) + junto("padre", x, 1235 + (i === 1 ? 20 : 0), i === 1 ? 2.35 : 2.1, t, { k: i * 2 + 1 }, g(0, -218, 1, mitra()))).join(""));
  }, { tr: "luz", som: [[0.1, "passos"]] }),
  Q(5, "por outra penitência, por uma oração", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 800);
    return casaDentro(c, t, { noite: 1 }) + cam(c, naParede(540, 470, 0.9, t) + clarao(540, 900, 520, 0.7) + P("mulher2", 330, 1245, 2.5, t, { cara: "reza", pose: "ora", mao: g(6, 30, 0.7, terco(1, S(t * 3) * 5)) }) + P("menino", 730, 1290, 2.7, t, { dir: -1, cara: "reza", pose: "ora", k: 4 }));
  }, { tr: "funde", som: [[0.1, "coro"]] }),
  Q(5, "ou por uma obra de caridade.", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 800);
    return casaDentro(c, t) + cam(c, clarao(560, 860, 560, 0.8) + g(760, 1190, 0.95, cama(g(70, -62, 1, ""))) + P("idosa", 860, 1130, 2, t, { dir: -1, cara: "riso", olhar: 0.5, pose: "maos", k: 2 }) + g(760, 1190, 0.95, `<path d="M-320 -60 H320 V30 H-320Z" fill="#7f9fd0"/><path d="M-320 -60 H320 V-34 H-320Z" fill="#fff"/>`) + P("homem", 330, 1245, 2.4, t, { cara: "riso", olhar: 0.6, pose: "oferece", mao: g(24, 0, 0.8, `<path d="M-60 -20 H60 Q54 40 0 42 Q-54 40 -60 -20Z" fill="#fffaf2"/><ellipse cy="-20" rx="60" ry="16" fill="#e0a24a"/>`) }) + vapor(640, 850, t));
  }, { som: [[0.2, "passos"]] }),
  Q(6, "Mas duas datas são de jejum e sem carne:", (t, d) => {
    const c = zu(t, d, 1, 1.1, 540, 800);
    return capela(c, t) + cam(c, clarao(540, 700, 560, 0.7) + casula(ROXO, 540, 1240, 2.5, t, { fala: 1, cara: "feliz", pose: "abre" }) + [[200, 0.3], [880, 0.8]].map(([x, q], i) => g(x, 480 + S(t * 3 + i) * 8, 1.1 * pop(t, q, 0.45), `<circle r="108" fill="#fff"/>` + txt(0, 0, 132, String(i + 1), ROXO))).join(""));
  }, { tr: "desliza", som: [[0.3, "estouro"], [0.8, "estouro"]] }),
  Q(6, "a Quarta-feira de Cinzas", (t, d) => {
    const c = zu(t, d, 1, 1.14, 540, 820), o = { k: 2, cara: "reza", pose: "ora" };
    return capela(c, t, { semAltar: 1 }) + cam(c, clarao(600, 800, 520, 0.8) + P("mulher", 380, 1240, 2.6, t, o) + naTesta("mulher", 380, 1240, 2.6, t, o, cruzCinza) + g(790, 1200, 1.15, bacia(1, cinza(1 + 0.03 * S(t * 4)))));
  }),
  Q(6, "e a Sexta-feira Santa.", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 760);
    return cam(c, ceu("breu"), 0.08) + cam(c, estrelas(t, 60, 800), 0.15) + clarao(540, 620, 760, 0.8) + cam(c, monte(1140, 20, 1, "#2f2745") + g(540, 1160, 1.2, crucifixo(1, t, {})) + P("maria", 210, 1240, 2.1, t, { cara: "triste", pose: "ora", olhar: 0.5, cima: 0.6 }) + P("evangelista", 880, 1240, 2.1, t, { dir: -1, cara: "triste", pose: "peito", olhar: 0.5, cima: 0.6, k: 4 }));
  }, { tr: "funde", som: [[0, "vento"]] }),
  Q(7, "Hoje, ofereça essa renúncia a Jesus", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 800);
    return casaDentro(c, t) + cam(c, naParede(250, 440, 0.85, t) + clarao(600, 860, 560, 0.8) + P("homem2", 560, 1130, 2.4, t, { cara: [[0, "feliz"], [0.8, "reza"]], pose: [[0, "maos"], [0.6, "ora"]] }) + g(600, 1130, 1.05, mesa(420)) + g(720, 1080, 0.85, prato(arrozFeijao)));
  }, { tr: "funde", som: [[0.4, "coro"]] }),
  Q(7, "e reparta o pão com quem tem fome.", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return colinas(c, t, "ouro") + cam(c, clarao(540, 880, 700, 0.8) + P("menina", 270, 1280, 3, t, { cara: "riso", olhar: 0.6, cima: 0.3, pose: "oferece", mao: g(20, -2, 0.62, cesto(g(-36, -36, 1, pao(1)) + g(30, -40, 1, pao(1)))) }) + P("homem", 800, 1235, 2.4, t, { dir: -1, cara: [[0, "surpresa"], [0.8, "riso"]], olhar: 0.6, cima: -0.3, pose: [[0, "maos"], [0.8, "peito"]], k: 4, roupa: { tunica: "#a59a82", manto: "#8a8f9c", faixa: "#6b6255" } }) + coracao(530, 520 + S(t * 3) * 8, 1.15 * pop(t, 0.6, 0.45), t));
  }, { som: [[0.6, "estouro"]] }),
  { f: 8, ...fecho((t, d) => cam([540, 780, 1.05], ceu("ouro")) + clarao(540, 700, 900, 0.95) + raios(540, 700, 1200, t, 26, 0.4) + monte(1160, 14, 3, "#8a6a7a") + g(540, 1170, 1.25, crucifixo(1, t, {})), "A Quaresma, dia a dia, no app."), t: "Jesus, obrigado por tanto amor!" },
];
